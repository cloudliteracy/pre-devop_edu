const { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, ListObjectsV2Command } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

class S3Service {
  constructor() {
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
      }
    });
    this.bucket = process.env.AWS_S3_BUCKET || 'cloudliteracy-statefiles';
  }

  async uploadStatefile(key, data) {
    try {
      const command = new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: JSON.stringify(data, null, 2),
        ContentType: 'application/json',
        ServerSideEncryption: 'AES256'
      });

      await this.s3Client.send(command);
      return {
        success: true,
        bucket: this.bucket,
        key: key,
        size: Buffer.byteLength(JSON.stringify(data))
      };
    } catch (error) {
      console.error('[S3] Upload failed:', error);
      throw new Error(`Failed to upload statefile to S3: ${error.message}`);
    }
  }

  async downloadStatefile(key) {
    try {
      const command = new GetObjectCommand({
        Bucket: this.bucket,
        Key: key
      });

      const response = await this.s3Client.send(command);
      const bodyContents = await this.streamToString(response.Body);
      return JSON.parse(bodyContents);
    } catch (error) {
      console.error('[S3] Download failed:', error);
      throw new Error(`Failed to download statefile from S3: ${error.message}`);
    }
  }

  async deleteStatefile(key) {
    try {
      const command = new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key
      });

      await this.s3Client.send(command);
      return { success: true };
    } catch (error) {
      console.error('[S3] Delete failed:', error);
      throw new Error(`Failed to delete statefile from S3: ${error.message}`);
    }
  }

  async getDownloadUrl(key, expiresIn = 3600) {
    try {
      const command = new GetObjectCommand({
        Bucket: this.bucket,
        Key: key
      });

      const url = await getSignedUrl(this.s3Client, command, { expiresIn });
      return url;
    } catch (error) {
      console.error('[S3] Get download URL failed:', error);
      throw new Error(`Failed to generate download URL: ${error.message}`);
    }
  }

  // ---------------------------------------------------------------------
  // Course videos (separate private bucket, optional CloudFront delivery)
  // ---------------------------------------------------------------------

  get videoBucket() {
    return process.env.AWS_VIDEO_BUCKET;
  }

  isVideoStorageConfigured() {
    const id = process.env.AWS_ACCESS_KEY_ID;
    return Boolean(
      this.videoBucket &&
      id && !id.startsWith('your') &&
      process.env.AWS_SECRET_ACCESS_KEY && !process.env.AWS_SECRET_ACCESS_KEY.startsWith('your')
    );
  }

  isCloudFrontConfigured() {
    return Boolean(
      process.env.CLOUDFRONT_DOMAIN &&
      process.env.CLOUDFRONT_KEY_PAIR_ID &&
      process.env.CLOUDFRONT_PRIVATE_KEY
    );
  }

  /** Presigned PUT so the browser uploads straight to S3 (bypasses our server). */
  async createVideoUploadUrl(key, contentType, expiresIn = 3600) {
    const command = new PutObjectCommand({
      Bucket: this.videoBucket,
      Key: key,
      ContentType: contentType
    });
    return getSignedUrl(this.s3Client, command, { expiresIn });
  }

  /**
   * Time-limited playback URL. Uses a signed CloudFront URL when CloudFront is
   * configured (cheaper egress, faster), otherwise a presigned S3 URL.
   */
  async getVideoPlaybackUrl(key, expiresIn = 6 * 3600) {
    if (this.isCloudFrontConfigured()) {
      const { getSignedUrl: cfSign } = require('@aws-sdk/cloudfront-signer');
      return cfSign({
        url: `https://${process.env.CLOUDFRONT_DOMAIN}/${key}`,
        keyPairId: process.env.CLOUDFRONT_KEY_PAIR_ID,
        privateKey: process.env.CLOUDFRONT_PRIVATE_KEY.replace(/\\n/g, '\n'),
        dateLessThan: new Date(Date.now() + expiresIn * 1000).toISOString()
      });
    }
    const command = new GetObjectCommand({ Bucket: this.videoBucket, Key: key });
    return getSignedUrl(this.s3Client, command, { expiresIn });
  }

  async deleteVideo(key) {
    await this.s3Client.send(new DeleteObjectCommand({ Bucket: this.videoBucket, Key: key }));
  }

  async streamToString(stream) {
    return new Promise((resolve, reject) => {
      const chunks = [];
      stream.on('data', (chunk) => chunks.push(chunk));
      stream.on('error', reject);
      stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
    });
  }
}

module.exports = new S3Service();

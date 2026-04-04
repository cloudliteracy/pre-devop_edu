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

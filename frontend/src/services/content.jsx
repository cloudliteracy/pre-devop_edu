import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const uploadVideo = async (moduleId, videoFile, onProgress) => {
  // Preferred path: upload directly to S3 with a presigned URL
  try {
    const { data } = await axios.post(
      `${API_URL}/content/${moduleId}/video/upload-url`,
      { contentType: videoFile.type, filename: videoFile.name },
      { headers: getAuthHeader() }
    );

    // Plain axios (no auth header) - the presigned URL carries its own signature
    await axios.put(data.uploadUrl, videoFile, {
      headers: { 'Content-Type': videoFile.type },
      onUploadProgress: (e) => {
        if (onProgress && e.total) onProgress(Math.round((e.loaded / e.total) * 100));
      }
    });

    const confirm = await axios.post(
      `${API_URL}/content/${moduleId}/video/confirm`,
      { key: data.key },
      { headers: getAuthHeader() }
    );
    return confirm.data;
  } catch (err) {
    // 501 = S3 not configured on the server -> use legacy local upload
    if (err.response?.status !== 501) throw err;
  }

  const formData = new FormData();
  formData.append('video', videoFile);

  const response = await axios.post(`${API_URL}/content/${moduleId}/video`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const uploadMarkdown = async (moduleId, markdownFile) => {
  const formData = new FormData();
  formData.append('markdown', markdownFile);

  const response = await axios.post(`${API_URL}/content/${moduleId}/markdown`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const uploadImages = async (moduleId, imageFiles) => {
  const formData = new FormData();
  imageFiles.forEach(file => {
    formData.append('images', file);
  });

  const response = await axios.post(`${API_URL}/content/${moduleId}/images`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const getModuleContent = async (moduleId) => {
  const response = await axios.get(`${API_URL}/content/${moduleId}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const toggleUploadAccess = async (adminId) => {
  const response = await axios.put(`${API_URL}/admin/admins/${adminId}/toggle-upload-access`, {}, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const markVideoComplete = async (moduleId) => {
  const response = await axios.post(`${API_URL}/progress/${moduleId}/video-complete`, {}, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const markMarkdownViewed = async (moduleId) => {
  const response = await axios.post(`${API_URL}/progress/${moduleId}/markdown-viewed`, {}, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const replaceMarkdownPaths = async (markdownContent, pathMapping) => {
  const response = await axios.post(`${API_URL}/content/replace-paths`, 
    { markdownContent, pathMapping },
    { headers: getAuthHeader() }
  );
  return response.data;
};

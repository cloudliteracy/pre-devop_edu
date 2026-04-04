import axios from 'axios';

const API_URL = 'http://localhost:5000/api/mfa';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const setupMFA = async () => {
  const response = await axios.post(`${API_URL}/setup`, {}, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const verifySetup = async (secret, token) => {
  const response = await axios.post(`${API_URL}/verify-setup`, 
    { secret, token },
    { headers: getAuthHeader() }
  );
  return response.data;
};

export const verifyLogin = async (userId, token, isBackupCode = false) => {
  const response = await axios.post(`${API_URL}/verify-login`, {
    userId,
    token,
    isBackupCode
  });
  return response.data;
};

export const completeMFALogin = async (userId) => {
  const response = await axios.post(`${API_URL}/complete-login`, { userId });
  return response.data;
};

export const disableMFA = async (password) => {
  const response = await axios.post(`${API_URL}/disable`, 
    { password },
    { headers: getAuthHeader() }
  );
  return response.data;
};

export const regenerateBackupCodes = async (password) => {
  const response = await axios.post(`${API_URL}/regenerate-backup-codes`, 
    { password },
    { headers: getAuthHeader() }
  );
  return response.data;
};

export const getMFAStatus = async () => {
  const response = await axios.get(`${API_URL}/status`, {
    headers: getAuthHeader()
  });
  return response.data;
};

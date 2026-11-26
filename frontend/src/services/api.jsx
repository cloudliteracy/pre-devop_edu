import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => api.post('/auth/login', data),
  partnerLogin: (data) => api.post('/auth/partner-login', data),
  updateProfilePhoto: (data) => {
    const token = localStorage.getItem('token');
    return axios.put(`${API_URL}/auth/profile-photo`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};

export const moduleAPI = {
  getAll: () => api.get('/modules'),
  getById: (id) => api.get(`/modules/${id}`)
};

export const paymentAPI = {
  initiate: (data) => api.post('/payments/initiate', data),
  verify: (paymentId) => api.get(`/payments/verify/${paymentId}`),
  checkMomoStatus: (referenceId) => api.get(`/payments/mtn-momo/status/${referenceId}`)
};

/**
 * Poll an MTN MoMo payment until it succeeds, fails, or times out.
 * Resolves with the final status payload ({ status: 'SUCCESSFUL' | 'FAILED' | 'TIMEOUT', ... }).
 */
export const pollMomoPayment = async (referenceId, { intervalMs = 3000, timeoutMs = 120000 } = {}) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, intervalMs));
    try {
      const { data } = await paymentAPI.checkMomoStatus(referenceId);
      if (data.status === 'SUCCESSFUL' || data.status === 'FAILED') return data;
    } catch (err) {
      // Transient errors: keep polling until the deadline
    }
  }
  return { status: 'TIMEOUT', message: 'Payment was not confirmed in time. If you approved it, refresh in a minute.' };
};

export const quizAPI = {
  get: (moduleId) => api.get(`/quiz/${moduleId}`),
  submit: (moduleId, answers) => api.post(`/quiz/${moduleId}/submit`, { answers })
};

export const ratingAPI = {
  submit: (rating) => api.post('/ratings', { rating }),
  getStats: () => api.get('/ratings/stats')
};

export default api;

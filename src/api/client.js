import axios from 'axios'
import { API_URL } from '../config/constants'
import useSessionStore from '../store/sessionStore'

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 120000,
})

apiClient.interceptors.request.use((config) => {
  const token = useSessionStore.getState().sessionToken
  if (token) config.headers['X-Session-Token'] = token
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const userMessage =
      error.response?.data?.user_message ||
      error.response?.data?.detail ||
      'Something went wrong. Please try again.'
    return Promise.reject({ ...error, userMessage })
  }
)

export const api = {
  validate: (formData) =>
    apiClient.post('/api/validate', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  buildPrompt: (data) => apiClient.post('/api/build-prompt', data),

  generate: (data) => apiClient.post('/api/generate', data),

  approve: (data) => apiClient.post('/api/approve', data),

  reject: (data) => apiClient.post('/api/reject', data),

  downloadConfirm: (data) => apiClient.post('/api/download-confirm', data),

  getRotationSuggestion: () => apiClient.get('/api/rotation/suggest'),

  getLog: (params) => apiClient.get('/api/log', { params }),

  getJobStatus: (jobId) =>
    apiClient.get(`/api/job/${jobId}`),

  exportLog: (params) =>
    apiClient.get('/api/log/export', { params, responseType: 'blob' }),

  health: () => apiClient.get('/api/health'),
}

export default apiClient

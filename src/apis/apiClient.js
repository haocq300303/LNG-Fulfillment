import axios from 'axios';

// Tạo một instance axios với cấu hình chung
const apiClient = axios.create({
  baseURL: 'https://api-fulfillment.lngmerch.co/', 
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')?.replace(/^"|"$/g, '');
    if (localStorage.getItem('accessToken')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
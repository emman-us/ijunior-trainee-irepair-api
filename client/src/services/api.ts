import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error.response?.status === 401;
    const isSessionCheck = error.config?.url === '/auth/me';
    const isLoginPage = window.location.pathname === '/login';

    // AuthContext handles a failed /auth/me check itself.
    // This condition avoids repeatedly reloading the login page.
    if (isUnauthorized && !isSessionCheck && !isLoginPage) {
      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);
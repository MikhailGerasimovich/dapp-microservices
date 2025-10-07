import axios from 'axios';

export const customAxios = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue: { resolve: (value: unknown) => void; reject: (reason?: unknown) => void }[] = [];

const processQueue = (error: unknown, token: unknown) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  
  failedQueue = [];
};

customAxios.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return config;
});

customAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => {
          const token = localStorage.getItem('accessToken');
          if (token) {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
          }
          return customAxios(originalRequest);
        }).catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_API_URL}/auth/refresh-token`,
          {},
          { 
            withCredentials: true
          }
        );

        const { accessToken } = response.data;
        
        localStorage.setItem('accessToken', accessToken);
        
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
        
        processQueue(null, accessToken);
        
        return customAxios(originalRequest);
        
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem('accessToken');
        
        try {
          await axios.post(
            `${import.meta.env.VITE_BASE_API_URL}/auth/logout`,
            {},
            { withCredentials: true }
          );
        } catch {
          // Ignore logout errors
        }
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const refreshAuthToken = async () => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_API_URL}/auth/refresh-token`,
      {},
      { 
        withCredentials: true
      }
    );

    const { token: newToken } = response.data;
    
    localStorage.setItem('accessToken', newToken);

    return newToken;
  } catch (error) {
    localStorage.removeItem('accessToken');
    
    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_API_URL}/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch {
      // Ignore logout errors
    }
    
    throw error;
  }
};

export const isTokenExpired = (token: string) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export const checkAndRefreshToken = async () => {
  const token = localStorage.getItem('accessToken');
  
  if (token && isTokenExpired(token)) {
    try {
      await refreshAuthToken();
    } catch {
      window.location.href = '/login';
    }
  }
};

export const logout = async () => {
  try {
    await axios.post(
      `${import.meta.env.VITE_BASE_API_URL}/auth/logout`,
      {},
      { withCredentials: true }
    );
  } catch {
    // Continue even if logout request fails
  } finally {
    localStorage.removeItem('accessToken');
    window.location.href = '/login';
  }
};
import axios from 'axios';

// Get base URL from env or fallback to localhost
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // IMPORTANT: Allows sending & receiving HttpOnly cookies securely map to FastApi CORS `allow_credentials=True`
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response Interceptor for Global Error Handling
api.interceptors.response.use(
  (response) => {
    return response; // Return full Axios response so `res.data.success` works across all components
  },
  (error) => {
    // Check if error is unauthorized (token expired or invalid)
    if (error.response && error.response.status === 401) {
      // Typically we would use our authStore to log the user out here
      // This will be connected once the store is created
      console.warn('Unauthorized access - please login again');
      
      // We can trigger a specific global event or call a local storage unsetter
      window.dispatchEvent(new Event('auth-unauthorized'));
    }
    
    // Format error nicely
    const errorMessage = error.response?.data?.detail || error.message || 'An unexpected error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

export default api;

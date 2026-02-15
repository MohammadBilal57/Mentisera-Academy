import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add the Firebase ID token to headers
api.interceptors.request.use(
    async (config) => {
        const user = auth?.currentUser;
        if (user) {
            const token = await user.getIdToken();
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            console.error('Network Error: Please check if the backend server is running.');
        } else if (error.response.status === 401) {
            console.error('Unauthorized access - potential session expiry');
        }
        return Promise.reject(error);
    }
);

export default api;

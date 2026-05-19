import axios, { AxiosError } from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach client-side token dynamically
api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// Standard backend error interface shape from NestJS
export interface ApiErrorResponse {
    statusCode: number;
    message: string | string[];
    error?: string;
}

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
        // Standardizing backend errors to pull out NestJS messages cleanly
        const fallbackError = error.message || 'An unexpected network error occurred';
        const serverMessage = error.response?.data?.message;

        const formattedError = Array.isArray(serverMessage)
            ? serverMessage.join(', ')
            : serverMessage || fallbackError;

        return Promise.reject(new Error(formattedError));
    }
);

export default api;
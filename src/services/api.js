import axios from 'axios';
import { Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Use 10.0.2.2 for Android Emulator, localhost for iOS/Web
const DEV_URL = 'https://chalobus-backend.onrender.com/api';


const api = axios.create({
    baseURL: DEV_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10s timeout
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Handle Network Errors
        if (!error.response) {
            if (error.code === 'ECONNABORTED') {
                Alert.alert('Connection Timeout', 'The server took too long to respond. Please try again.');
            } else {
                Alert.alert('Network Error', 'Please check your internet connection.');
            }
            return Promise.reject(error);
        }

        // Handle 401 Unauthorized (Token Expired)
        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            // Clear storage and simple alert for now. 
            // Ideally, we emit an event to AuthContext to trigger logout state.
            await AsyncStorage.multiRemove(['token', 'userInfo']);
            Alert.alert('Session Expired', 'Please log in again.');
            // We can't easily access navigation here without navigation ref service, 
            // but clearing storage will cause checkAuth in AuthContext to fail next time or requires manual logout trigger.
            // For now, let's allow the error to propagate so the UI can react or user manually logs out.
            return Promise.reject(error);
        }

        // Handle Server Errors (500)
        if (error.response.status >= 500) {
            Alert.alert('Server Error', 'Something went wrong on our end. Please try again later.');
        }

        return Promise.reject(error);
    }
);

export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

export default api;

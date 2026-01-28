import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAuthToken } from '../services/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check authentication status on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = await AsyncStorage.getItem('token');
                const userInfo = await AsyncStorage.getItem('userInfo');

                if (token && userInfo) {
                    setAuthToken(token);
                    setUser(JSON.parse(userInfo));
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.log('Auth check error:', error);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (userData, token) => {
        try {
            await AsyncStorage.multiSet([
                ['token', token],
                ['userInfo', JSON.stringify(userData)]
            ]);
            setAuthToken(token);
            setUser(userData);
            setIsAuthenticated(true);
        } catch (error) {
            console.log('Login storage error:', error);
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.multiRemove(['token', 'userInfo']);
            setAuthToken(null);
            setUser(null);
            setIsAuthenticated(false);
        } catch (error) {
            console.log('Logout error:', error);
        }
    };

    const updateUser = async (userData) => {
        try {
            await AsyncStorage.setItem('userInfo', JSON.stringify(userData));
            setUser(userData);
        } catch (error) {
            console.log('Update user error:', error);
        }
    };

    // Memoize the context value to prevent unnecessary re-renders in consumers
    const authContextValue = useMemo(() => ({
        user,
        isAuthenticated,
        loading,
        login,
        logout,
        updateUser,
    }), [user, isAuthenticated, loading]);

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export default AuthContext;

import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext({});

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load theme preference on mount
    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const savedTheme = await AsyncStorage.getItem('theme');
            if (savedTheme) {
                setIsDarkMode(savedTheme === 'dark');
            }
        } catch (error) {
            console.log('Load theme error:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleTheme = async () => {
        try {
            const newTheme = !isDarkMode;
            setIsDarkMode(newTheme);
            await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
        } catch (error) {
            console.log('Toggle theme error:', error);
        }
    };

    const theme = {
        dark: isDarkMode,
        colors: {
            primary: '#FF4757',
            secondary: '#2ED573',
            background: isDarkMode ? '#1a1a1a' : '#F8F9FA',
            surface: isDarkMode ? '#2d2d2d' : '#FFFFFF',
            text: isDarkMode ? '#FFFFFF' : '#2C3E50',
            textSecondary: isDarkMode ? '#B0B0B0' : '#7F8C8D',
            border: isDarkMode ? '#404040' : '#E1E8ED',
        },
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                isDarkMode,
                toggleTheme,
                loading,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export default ThemeContext;

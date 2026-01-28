import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import BusListScreen from '../screens/Bus/BusListScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

import SeatSelectionScreen from '../screens/Bus/SeatSelectionScreen';
import PassengerDetailsScreen from '../screens/Booking/PassengerDetailsScreen';
import PaymentScreen from '../screens/Booking/PaymentScreen';
import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
import TicketScreen from '../screens/Booking/TicketScreen';

const Stack = createNativeStackNavigator();

const AppContent = () => {
    const { isAuthenticated, loading } = useAuth();
    const { theme } = useTheme();

    // Show loading screen while checking authentication
    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" color="#FF4757" />
            </View>
        );
    }

    return (
        <Stack.Navigator
            initialRouteName={isAuthenticated ? 'Main' : 'Login'}
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: theme.colors.background },
                animation: 'slide_from_right',
            }}
        >
            {!isAuthenticated ? (
                // Auth Stack
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            ) : (
                // Main App Stack
                <>
                    <Stack.Screen name="Main" component={HomeScreen} />
                    <Stack.Screen name="BusList" component={BusListScreen} />
                    <Stack.Screen name="SeatSelection" component={SeatSelectionScreen} />
                    <Stack.Screen name="PassengerDetails" component={PassengerDetailsScreen} />
                    <Stack.Screen name="Payment" component={PaymentScreen} />
                    <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
                    <Stack.Screen name="Ticket" component={TicketScreen} />
                    <Stack.Screen name="Profile" component={ProfileScreen} />
                </>
            )}
        </Stack.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <NavigationContainer>
                    <AppContent />
                </NavigationContainer>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default AppNavigator;

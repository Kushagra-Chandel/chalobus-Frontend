import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar, Dimensions } from 'react-native';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import ScalePressable from '../../components/common/ScalePressable';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const { width } = Dimensions.get('window');
const SPACING_UNIT = SPACING.l; // 24px

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const { theme } = useTheme();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Invalid Email', 'Please enter a valid email address');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            await login(data, data.token);
        } catch (error) {
            console.log('Login Error: ', error.response?.data || error.message);
            // ... (keep basic alert but better styling preferred later)
            Alert.alert('Login Failed', error.response?.data?.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* Curved Hero Section */}
                    <View style={{ height: 320, overflow: 'hidden' }}>
                        <View style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 320,
                            backgroundColor: theme.colors.primary,
                            borderBottomLeftRadius: 60,
                            borderBottomRightRadius: 60,
                            alignItems: 'center',
                            justifyContent: 'center',
                            paddingBottom: 40,
                            ...SHADOWS.medium
                        }}>
                            {/* Decorative Circles */}
                            <View style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.1)' }} />
                            <View style={{ position: 'absolute', top: 50, left: -60, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.05)' }} />

                            <AnimatedView animation="scale" delay={100} duration={800} className="items-center">
                                <View style={{
                                    width: 100,
                                    height: 100,
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    borderRadius: RADIUS.xl,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: SPACING.m,
                                    backdropFilter: 'blur(10px)', // Valid on web, ignored on native but handled by rgba opacity logic usually or just opacity
                                    borderWidth: 1,
                                    borderColor: 'rgba(255,255,255,0.3)',
                                    transform: [{ rotate: '-10deg' }]
                                }}>
                                    <View style={{
                                        width: 70,
                                        height: 70,
                                        backgroundColor: '#fff',
                                        borderRadius: RADIUS.l,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        ...SHADOWS.light,
                                        transform: [{ rotate: '10deg' }]
                                    }}>
                                        <Text style={{ color: theme.colors.primary, fontSize: 40, fontWeight: '900' }}>C</Text>
                                    </View>
                                </View>
                                <Text style={{ fontSize: 36, fontWeight: '800', color: '#fff', letterSpacing: -1 }}>ChaloBus</Text>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: 'rgba(255,255,255,0.9)', marginTop: 4 }}>Premium Travel Experience</Text>
                            </AnimatedView>
                        </View>
                    </View>

                    {/* Content Card (Overlapping Hero) */}
                    <AnimatedView animation="fadeSlide" delay={300} style={{ paddingHorizontal: SPACING_UNIT, marginTop: -60 }}>
                        <View style={{
                            backgroundColor: theme.colors.surface,
                            borderRadius: RADIUS.xl,
                            padding: SPACING.xl,
                            paddingTop: SPACING.xl + 8,
                            ...SHADOWS.deep, // Deep shadow for depth
                            borderWidth: 1,
                            borderColor: isDarkMode => isDarkMode ? '#333' : '#f0f0f0'
                        }}>

                            <View style={{ marginBottom: SPACING.l }}>
                                <Text style={{ color: theme.colors.text, fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>Welcome Back</Text>
                            </View>

                            <View style={{ gap: SPACING.m }}>
                                <Input
                                    label="Email Address"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />

                                <Input
                                    label="Password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                            </View>

                            <ScalePressable
                                onPress={() => console.log('Forgot Password')} /* Placeholder logic */
                                style={{ alignSelf: 'flex-end', marginTop: SPACING.m, marginBottom: SPACING.xl }}
                            >
                                <Text style={{ color: theme.colors.primary, fontWeight: '600', fontSize: 14 }}>Forgot Password?</Text>
                            </ScalePressable>

                            <ScalePressable onPress={handleLogin} disabled={loading}>
                                <View style={{
                                    backgroundColor: theme.colors.primary,
                                    height: 56,
                                    borderRadius: RADIUS.l,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...SHADOWS.premium // Glow effect
                                }}>
                                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
                                        {loading ? 'Logging in...' : 'Log In'}
                                    </Text>
                                </View>
                            </ScalePressable>

                            {/* Divider */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: SPACING.xl }}>
                                <View style={{ flex: 1, height: 1, backgroundColor: theme.colors.border }} />
                                <Text style={{ color: theme.colors.textSecondary, marginHorizontal: SPACING.m, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Or continue with</Text>
                                <View style={{ flex: 1, height: 1, backgroundColor: theme.colors.border }} />
                            </View>

                            {/* Sign Up Area */}
                            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ color: theme.colors.textSecondary, fontSize: 15 }}>New to ChaloBus? </Text>
                                <ScalePressable onPress={() => navigation.navigate('Register')}>
                                    <Text style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: 15 }}>Create Account</Text>
                                </ScalePressable>
                            </View>
                        </View>
                    </AnimatedView>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

export default LoginScreen;

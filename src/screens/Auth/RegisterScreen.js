import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import Input from '../../components/common/Input';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import ScalePressable from '../../components/common/ScalePressable';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const { theme } = useTheme();

    const handleRegister = async () => {
        if (!name || !email || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password
            });
            await login(data, data.token);
        } catch (error) {
            console.log('Register Error: ', error.response?.data || error.message);
            Alert.alert('Registration Failed', error.response?.data?.message || 'Something went wrong');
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
                    {/* Header */}
                    <View style={{
                        backgroundColor: theme.colors.primary,
                        paddingTop: 60,
                        paddingBottom: 80,
                        paddingHorizontal: SPACING.l,
                        borderBottomLeftRadius: 50,
                        borderBottomRightRadius: 50,
                        ...SHADOWS.medium
                    }}>
                        <AnimatedView animation="slide" duration={500}>
                            <ScalePressable
                                onPress={() => navigation.goBack()}
                                style={{
                                    width: 44,
                                    height: 44,
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    borderRadius: RADIUS.full,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: SPACING.m
                                }}
                            >
                                <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>←</Text>
                            </ScalePressable>
                            <Text style={{ color: '#fff', fontSize: 32, fontWeight: '800' }}>Create Account</Text>
                            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, marginTop: 4 }}>Begin your journey today</Text>
                        </AnimatedView>
                    </View>

                    {/* Form Card */}
                    <AnimatedView animation="fadeSlide" delay={200} style={{ paddingHorizontal: SPACING.l, marginTop: -50 }}>
                        <View style={{
                            backgroundColor: theme.colors.surface,
                            borderRadius: RADIUS.xl,
                            padding: SPACING.l,
                            ...SHADOWS.deep
                        }}>
                            <View style={{ gap: SPACING.m }}>
                                <Input
                                    label="Full Name"
                                    placeholder="John Doe"
                                    value={name}
                                    onChangeText={setName}
                                />
                                <Input
                                    label="Email Address"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                                <Input
                                    label="Password"
                                    placeholder="At least 6 characters"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                                <Input
                                    label="Confirm Password"
                                    placeholder="Re-enter password"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry
                                />
                            </View>

                            <ScalePressable onPress={handleRegister} disabled={loading} style={{ marginTop: SPACING.xl }}>
                                <View style={{
                                    backgroundColor: theme.colors.primary,
                                    height: 56,
                                    borderRadius: RADIUS.l,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...SHADOWS.premium
                                }}>
                                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
                                        {loading ? 'Creating Account...' : 'Sign Up'}
                                    </Text>
                                </View>
                            </ScalePressable>

                            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: SPACING.l }}>
                                <Text style={{ color: theme.colors.textSecondary, fontSize: 15 }}>Already a member? </Text>
                                <ScalePressable onPress={() => navigation.navigate('Login')}>
                                    <Text style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: 15 }}>Log In</Text>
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

export default RegisterScreen;

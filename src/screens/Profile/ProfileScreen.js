import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, SafeAreaView, TouchableOpacity, RefreshControl, Switch, ScrollView, StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import ScalePressable from '../../components/common/ScalePressable';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const ProfileScreen = ({ navigation }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { user, logout } = useAuth();
    const { isDarkMode, toggleTheme, theme } = useTheme();

    const fetchBookings = async () => {
        try {
            const { data } = await api.get('/bookings/mybookings');
            setBookings(data || []); // Guard against null data
        } catch (error) {
            console.log('Fetch bookings error:', error);
            // Non-critical error, maybe just empty bookings
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchBookings();
        }, [])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchBookings();
    };

    const handleLogout = async () => {
        await logout();
    };

    const renderBooking = ({ item, index }) => {
        if (!item || !item.bus) return null; // Guard against malformed items

        return (
            <AnimatedView animation="slide" delay={index * 100} duration={600}>
                <View style={{
                    backgroundColor: theme.colors.surface,
                    padding: SPACING.m,
                    borderRadius: RADIUS.l,
                    marginBottom: SPACING.m,
                    marginHorizontal: SPACING.l,
                    ...SHADOWS.light,
                    borderLeftWidth: 4,
                    borderLeftColor: item.status === 'booked' ? theme.colors.primary : '#ccc'
                }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                        <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 16 }}>{item.bus.name}</Text>
                        <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>₹{item.totalPrice}</Text>
                    </View>
                    <View style={{ marginBottom: 4 }}>
                        {item.bus.departureTime && (
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>{new Date(item.bus.departureTime).toLocaleDateString()}</Text>
                        )}
                        <Text style={{ color: theme.colors.text, fontSize: 14 }}>{item.bus.source} → {item.bus.destination}</Text>
                    </View>
                    <View style={{ marginTop: 4, paddingVertical: 4, backgroundColor: theme.colors.background, borderRadius: 4, alignSelf: 'flex-start', paddingHorizontal: 8 }}>
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 11 }}>Seats: {item.seats ? item.seats.join(', ') : 'N/A'}</Text>
                    </View>
                </View>
            </AnimatedView>
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            <View style={{
                backgroundColor: theme.colors.primary,
                paddingTop: 60, paddingBottom: 80,
                borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
                ...SHADOWS.medium
            }}>
                <View style={{ alignItems: 'center' }}>
                    <AnimatedView animation="scale" delay={100}>
                        <View style={{
                            width: 100, height: 100,
                            backgroundColor: '#fff',
                            borderRadius: RADIUS.full,
                            justifyContent: 'center', alignItems: 'center',
                            borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)',
                            marginBottom: SPACING.m
                        }}>
                            <Text style={{ fontSize: 40 }}>👤</Text>
                        </View>
                    </AnimatedView>
                    {/* Guard against null user */}
                    <Text style={{ color: '#fff', fontSize: 24, fontWeight: '800' }}>{user?.name || 'Guest User'}</Text>
                    <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{user?.email || 'No Email'}</Text>
                </View>
            </View>

            <ScrollView style={{ marginTop: -40 }} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}>
                {/* Settings Card */}
                <AnimatedView animation="fadeSlide" delay={200} style={{ marginHorizontal: SPACING.l, marginBottom: SPACING.xl }}>
                    <View style={{
                        backgroundColor: theme.colors.surface,
                        borderRadius: RADIUS.xl,
                        ...SHADOWS.deep,
                        overflow: 'hidden'
                    }}>
                        <View style={{ padding: SPACING.l }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: SPACING.m }}>Settings</Text>

                            {/* Dark Mode */}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.l }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={{ width: 36, height: 36, backgroundColor: isDarkMode ? '#333' : '#FFF3E0', borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                                        <Text>{isDarkMode ? '🌙' : '☀️'}</Text>
                                    </View>
                                    <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '600' }}>Dark Mode</Text>
                                </View>
                                <Switch value={isDarkMode} onValueChange={toggleTheme} trackColor={{ true: theme.colors.primary }} />
                            </View>

                            {/* Logout */}
                            <ScalePressable onPress={handleLogout}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}>
                                    <View style={{ width: 36, height: 36, backgroundColor: '#FFEBEE', borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                                        <Text>🚪</Text>
                                    </View>
                                    <Text style={{ color: '#D32F2F', fontSize: 16, fontWeight: '600' }}>Sign Out</Text>
                                </View>
                            </ScalePressable>
                        </View>
                    </View>
                </AnimatedView>

                <View style={{ paddingHorizontal: SPACING.l, marginBottom: SPACING.m }}>
                    <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: '800' }}>My Trips</Text>
                </View>

                {loading ? (
                    <ActivityIndicator color={theme.colors.primary} style={{ marginTop: 20 }} />
                ) : bookings.length > 0 ? (
                    <FlatList
                        data={bookings}
                        renderItem={renderBooking}
                        keyExtractor={(item) => item._id || Math.random().toString()}
                        scrollEnabled={false}
                    />
                ) : (
                    <View style={{ padding: SPACING.l, alignItems: 'center' }}>
                        <Text style={{ color: theme.colors.textSecondary }}>No trips booked yet.</Text>
                    </View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

export default ProfileScreen;

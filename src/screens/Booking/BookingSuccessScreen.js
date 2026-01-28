import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import ScalePressable from '../../components/common/ScalePressable';
import api from '../../services/api';

const BookingSuccessScreen = ({ navigation, route }) => {
    const { theme } = useTheme();
    const { bookingId } = route.params || {};

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            if (!bookingId) {
                setLoading(false);
                return;
            }
            try {
                // In a real app we might have a specific endpoint or just use the passed details
                // For simulator, we might need to fetch the populated bus details
                // But let's check if we can just re-model the data or fetch "my bookings" and filter
                // Actually, let's just fetch "my bookings" to get the latest one fully populated
                const { data } = await api.get('/bookings/mybookings');
                // The API returns sorted by latest, so data[0] should be it
                const found = data.find(b => b._id === bookingId) || data[0];
                setBooking(found);
            } catch (e) {
                console.error("Fetch booking error", e);
            } finally {
                setLoading(false);
            }
        };
        fetchBooking();
    }, [bookingId]);

    // If param passed entire object (optional opt)
    // const { bookingDetails } = route.params || {};

    if (loading) {
        return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color={theme.colors.primary} /></View>;
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: SPACING.l }}>

                <AnimatedView animation="scale" duration={800} delay={100} style={{ marginBottom: SPACING.xl }}>
                    <View style={{
                        width: 120, height: 120,
                        backgroundColor: '#E8F5E9',
                        borderRadius: RADIUS.full,
                        justifyContent: 'center', alignItems: 'center',
                        borderWidth: 4, borderColor: '#C8E6C9',
                        ...SHADOWS.medium
                    }}>
                        <View style={{
                            width: 80, height: 80,
                            backgroundColor: '#4CAF50',
                            borderRadius: RADIUS.full,
                            justifyContent: 'center', alignItems: 'center',
                            ...SHADOWS.light
                        }}>
                            <Text style={{ fontSize: 40, color: '#fff', fontWeight: 'bold' }}>✓</Text>
                        </View>
                    </View>
                </AnimatedView>

                <AnimatedView animation="fadeSlide" delay={400} style={{ width: '100%', alignItems: 'center' }}>
                    <Text style={{ color: theme.colors.text, fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: SPACING.s }}>Booking Confirmed!</Text>
                    <Text style={{ color: theme.colors.textSecondary, textAlign: 'center', fontSize: 16, lineHeight: 24, marginBottom: SPACING.xxl }}>
                        Your journey is all set.{'\n'}Have a safe and pleasant trip!
                    </Text>

                    {bookingId && (
                        <View style={{ marginBottom: SPACING.l, padding: SPACING.m, backgroundColor: theme.colors.surface, borderRadius: RADIUS.m }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12, textAlign: 'center' }}>Booking ID</Text>
                            <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 16 }}>{bookingId}</Text>
                        </View>
                    )}

                    {/* View Ticket Action */}
                    {booking && booking.bus && (
                        <ScalePressable
                            onPress={() => navigation.navigate('Ticket', { booking, bus: booking.bus })}
                            style={{ width: '100%', marginBottom: SPACING.m }}
                        >
                            <View style={{
                                backgroundColor: theme.colors.surface,
                                height: 56,
                                borderRadius: RADIUS.l,
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderWidth: 1,
                                borderColor: theme.colors.primary
                            }}>
                                <Text style={{ color: theme.colors.primary, fontSize: 18, fontWeight: 'bold' }}>View Ticket</Text>
                            </View>
                        </ScalePressable>
                    )}

                    <ScalePressable
                        onPress={() => navigation.navigate('Main')} // Or 'Home' if Main is tab navigator
                        style={{ width: '100%' }}
                    >
                        <View style={{
                            backgroundColor: theme.colors.primary,
                            height: 56,
                            borderRadius: RADIUS.l,
                            justifyContent: 'center',
                            alignItems: 'center',
                            ...SHADOWS.premium
                        }}>
                            <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Back to Home</Text>
                        </View>
                    </ScalePressable>
                </AnimatedView>

            </View>
        </View>
    );
};

export default BookingSuccessScreen;

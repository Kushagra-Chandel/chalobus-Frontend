import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StatusBar } from 'react-native';
import api from '../../services/api';
import BusCard from '../../components/BusCard';
import Button from '../../components/common/Button';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import ScalePressable from '../../components/common/ScalePressable';

const BusListScreen = ({ navigation, route }) => {
    const { source, destination, date } = route.params;
    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const { theme } = useTheme();

    useEffect(() => {
        fetchBuses();
    }, []);

    const fetchBuses = async () => {
        setLoading(true);
        setError(false);
        try {
            const response = await api.get('/buses', {
                params: { source, destination, date }
            });

            // TASK 6: Fallback Mock Data Logic
            /*if (!response.data || response.data.length === 0) {
                const mockBuses = [
                    {
                        _id: 'mock_1',
                        name: 'Neeta Travels (Mock)',
                        source: source || 'Mumbai',
                        destination: destination || 'Pune',
                        departureTime: new Date().toISOString(),
                        arrivalTime: new Date(new Date().getTime() + 4 * 60 * 60 * 1000).toISOString(),
                        price: 550,
                        type: 'AC Seater',
                        rating: 4.5,
                        availableSeats: 25,
                        seats: Array.from({ length: 40 }, (_, i) => ({ number: `L${i + 1}`, isBooked: i < 15 })), // partial booked
                        amenities: ['Water', 'Charging Point']
                    },
                    {
                        _id: 'mock_2',
                        name: 'Purple Metrolink (Mock)',
                        source: source || 'Mumbai',
                        destination: destination || 'Pune',
                        departureTime: new Date(new Date().getTime() + 2 * 60 * 60 * 1000).toISOString(),
                        arrivalTime: new Date(new Date().getTime() + 6 * 60 * 60 * 1000).toISOString(),
                        price: 800,
                        type: 'Volvo AC',
                        rating: 4.8,
                        availableSeats: 12,
                        seats: Array.from({ length: 40 }, (_, i) => ({ number: `R${i + 1}`, isBooked: i < 28 })),
                        amenities: ['WiFi', 'Blanket']
                    },
                    {
                        _id: 'mock_3',
                        name: 'ZingBus (Mock)',
                        source: source || 'Mumbai',
                        destination: destination || 'Pune',
                        departureTime: new Date(new Date().getTime() + 5 * 60 * 60 * 1000).toISOString(),
                        arrivalTime: new Date(new Date().getTime() + 9 * 60 * 60 * 1000).toISOString(),
                        price: 650,
                        type: 'AC Sleeper',
                        rating: 4.2,
                        availableSeats: 30,
                        seats: Array.from({ length: 40 }, (_, i) => ({ number: `S${i + 1}`, isBooked: i < 10 })),
                        amenities: ['TV', 'Snacks']
                    }
                ];
                setBuses(mockBuses);
            } else {
                setBuses(response.data);
            }*/
           if (!response.data || response.data.length === 0) {
                setBuses([]);
            } else {
                setBuses(response.data);
            }
        } /*catch (error) {
            console.error('Fetch buses error:', error);
            // Even on error, show mock data for simulation robustness
            const mockBuses = [
                {
                    _id: 'mock_err_1',
                    name: 'System Simulated Bus',
                    source: source || 'Simulated',
                    destination: destination || 'Route',
                    departureTime: new Date().toISOString(),
                    arrivalTime: new Date(new Date().getTime() + 4 * 60 * 60 * 1000).toISOString(),
                    price: 500,
                    type: 'AC Seater',
                    rating: 4.0,
                    availableSeats: 20,
                    seats: Array.from({ length: 40 }, (_, i) => ({ number: `L${i + 1}`, isBooked: false })),
                    amenities: ['Water']
                }
            ];
            setBuses(mockBuses);
            // setError(true); // Don't show error state to keep flow moving for demo
        } */
       catch (error) {
         console.error("Fetch buses error:", error);
            setBuses([]);
        }

       finally {
            setLoading(false);
        }
    };

    // Memoize renderItem to prevent creating new function on every render
    const renderItem = useCallback(({ item, index }) => (
        <AnimatedView animation="slide" delay={index * 80} duration={500}>
            {/* BusCard is now memoized, so simple prop checks will skip re-render */}
            <BusCard
                bus={item}
                onPress={() => navigation.navigate('SeatSelection', { bus: item })}
            />
        </AnimatedView>
    ), [navigation]);

    const renderEmptyState = () => (
        <AnimatedView animation="scale" style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: SPACING.xl, marginTop: 60 }}>
            <View style={{
                width: 120, height: 120,
                backgroundColor: theme.colors.surface,
                borderRadius: RADIUS.full,
                justifyContent: 'center', alignItems: 'center',
                marginBottom: SPACING.l,
                ...SHADOWS.medium
            }}>
                <Text style={{ fontSize: 50, opacity: 0.8 }}>🚍</Text>
            </View>
            <Text style={{ color: theme.colors.text, fontSize: 24, fontWeight: '800', marginBottom: 8, textAlign: 'center' }}>No Buses Found</Text>
            <Text style={{ color: theme.colors.textSecondary, fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: SPACING.xl }}>
                All seats might be booked or the route is unavailable for {date}.
            </Text>

            <ScalePressable onPress={() => navigation.goBack()} style={{ width: '100%' }}>
                <View style={{ backgroundColor: theme.colors.primary, height: 50, borderRadius: RADIUS.l, justifyContent: 'center', alignItems: 'center', ...SHADOWS.light }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Change Search</Text>
                </View>
            </ScalePressable>
        </AnimatedView>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            {/* Compact Header */}
            <View style={{
                backgroundColor: theme.colors.primary,
                paddingTop: 60, paddingBottom: 20, paddingHorizontal: SPACING.m,
                borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
                ...SHADOWS.medium,
                zIndex: 10
            }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <ScalePressable
                        onPress={() => navigation.goBack()}
                        style={{
                            width: 40, height: 40,
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            borderRadius: RADIUS.full,
                            justifyContent: 'center', alignItems: 'center',
                            marginRight: SPACING.m
                        }}
                    >
                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>←</Text>
                    </ScalePressable>
                    <View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{source}</Text>
                            <Text style={{ color: 'rgba(255,255,255,0.6)', marginHorizontal: 8 }}>→</Text>
                            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{destination}</Text>
                        </View>
                        <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '500' }}>{date}</Text>
                    </View>
                </View>
            </View>

            {loading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={{ color: theme.colors.textSecondary, marginTop: SPACING.m, fontWeight: '600' }}>Finding premium rides...</Text>
                </View>
            ) : error ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.xl }}>
                    <ScalePressable onPress={fetchBuses}>
                        <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Tap to Retry</Text>
                    </ScalePressable>
                </View>
            ) : (
                <FlatList
                    data={buses}
                    renderItem={renderItem}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={{ paddingVertical: SPACING.l, paddingBottom: 40 }}
                    ListEmptyComponent={renderEmptyState}
                    showsVerticalScrollIndicator={false}
                    initialNumToRender={5}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                    removeClippedSubviews={true}
                />
            )}
        </View>
    );
};

export default BusListScreen;

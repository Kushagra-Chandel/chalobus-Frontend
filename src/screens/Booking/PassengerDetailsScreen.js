import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import ScalePressable from '../../components/common/ScalePressable';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const PassengerDetailsScreen = ({ navigation, route }) => {
    const { bus, selectedSeats, totalPrice } = route.params;
    const { theme } = useTheme();

    const [passengers, setPassengers] = useState(
        selectedSeats.map(seat => ({ seat, name: '', age: '', gender: 'Male' }))
    );

    const updatePassenger = (index, field, value) => {
        const updated = [...passengers];
        updated[index][field] = value;
        setPassengers(updated);
    };

    const handleProceedToPayment = () => {
        for (const p of passengers) {
            if (!p.name || !p.age) {
                Alert.alert("Missing Details", `Please fill details for Seat ${p.seat}`);
                return;
            }
        }

        // Navigate to Payment Screen instead of calling API directly
        navigation.navigate('Payment', {
            bus,
            selectedSeats,
            totalPrice,
            passengerDetails: passengers
        });
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            {/* Header */}
            <View style={{ backgroundColor: theme.colors.primary, paddingTop: 60, paddingBottom: 24, paddingHorizontal: SPACING.m, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, ...SHADOWS.medium }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <ScalePressable onPress={() => navigation.goBack()} style={{ width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.m }}>
                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>←</Text>
                    </ScalePressable>
                    <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>Passenger Details</Text>
                </View>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView style={{ flex: 1, padding: SPACING.m }} showsVerticalScrollIndicator={false}>
                    {passengers.map((passenger, index) => (
                        <AnimatedView
                            key={passenger.seat}
                            animation="fadeSlide"
                            delay={index * 150}
                            style={{ backgroundColor: theme.colors.surface, padding: SPACING.m, borderRadius: RADIUS.l, marginBottom: SPACING.m, ...SHADOWS.light }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.m }}>
                                <View style={{ backgroundColor: theme.colors.background, paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.full, marginRight: 12 }}>
                                    <Text style={{ fontSize: 12, fontWeight: 'bold', color: theme.colors.textSecondary }}>SEAT</Text>
                                </View>
                                <Text style={{ fontSize: 20, fontWeight: '900', color: theme.colors.primary }}>{passenger.seat}</Text>
                            </View>

                            <View style={{ gap: SPACING.m }}>
                                <Input
                                    label="Full Name"
                                    placeholder="Enter Name"
                                    value={passenger.name}
                                    onChangeText={(text) => updatePassenger(index, 'name', text)}
                                />
                                <View style={{ flexDirection: 'row', gap: SPACING.m }}>
                                    <View style={{ flex: 1 }}>
                                        <Input
                                            label="Age"
                                            placeholder="25"
                                            keyboardType="numeric"
                                            value={passenger.age}
                                            onChangeText={(text) => updatePassenger(index, 'age', text)}
                                        />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Input
                                            label="Gender"
                                            placeholder="M/F"
                                            value={passenger.gender}
                                            onChangeText={(text) => updatePassenger(index, 'gender', text)}
                                        />
                                    </View>
                                </View>
                            </View>
                        </AnimatedView>
                    ))}
                    <View style={{ height: 100 }} />
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Bottom Bar */}
            <AnimatedView animation="slide" delay={300} style={{ backgroundColor: theme.colors.surface, padding: SPACING.l, borderTopLeftRadius: RADIUS.xl, borderTopRightRadius: RADIUS.xl, ...SHADOWS.deep }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m }}>
                    <Text style={{ color: theme.colors.textSecondary, fontWeight: 'bold', fontSize: 16 }}>Total Amount</Text>
                    <Text style={{ color: theme.colors.primary, fontWeight: '900', fontSize: 24 }}>₹{totalPrice}</Text>
                </View>
                <ScalePressable onPress={handleProceedToPayment}>
                    <View style={{ backgroundColor: theme.colors.primary, height: 56, borderRadius: RADIUS.l, justifyContent: 'center', alignItems: 'center', ...SHADOWS.premium }}>
                        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Proceed to Pay</Text>
                    </View>
                </ScalePressable>
            </AnimatedView>
        </View>
    );
};

export default PassengerDetailsScreen;

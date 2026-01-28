import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StatusBar, Switch } from 'react-native';
import SeatLayout from '../../components/SeatLayout';
import Button from '../../components/common/Button';
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const SeatSelectionScreen = ({ navigation, route }) => {
    const { bus } = route.params;
    const [selectedSeats, setSelectedSeats] = useState([]);
    const { theme } = useTheme();

    // Simulation for strict gender validation
    const [userGender, setUserGender] = useState('Male'); // Default to Male to test restriction

    // Mock Ladies Seats (Simulating backend data)
    // Seats ending in '3' or '4' in first 3 rows are ladies seats
    const isLadiesSeat = (seatNum) => {
        const row = parseInt(seatNum.slice(1));
        const col = seatNum.slice(0, 1);
        // Logic: L1, L2, R1, R2... let's say L1-L4 are ladies if row < 4
        // Actually using the SeatLayout logic: endsWith 3 or 4 and <=4
        return (seatNum.includes('L') || seatNum.includes('R')) &&
            (seatNum.endsWith('3') || seatNum.endsWith('4')) &&
            parseInt(seatNum.slice(1)) <= 4;
    };

    const toggleSeat = (seatNumber) => {
        if (selectedSeats.includes(seatNumber)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
        } else {
            // Ladies Seat Validation
            if (isLadiesSeat(seatNumber) && userGender === 'Male') {
                Alert.alert("Restricted Seat", "This seat is reserved for female passengers only.");
                return;
            }

            if (selectedSeats.length >= 6) {
                Alert.alert("Limit Reached", "You can only book up to 6 seats");
                return;
            }
            setSelectedSeats([...selectedSeats, seatNumber]);
        }
    };

    const calculateTotal = () => {
        return selectedSeats.length * bus.price;
    };

    const handleProceed = () => {
        if (selectedSeats.length === 0) {
            Alert.alert('Selection Required', 'Please select at least one seat');
            return;
        }
        navigation.navigate('PassengerDetails', {
            bus,
            selectedSeats,
            totalPrice: calculateTotal()
        });
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            {/* Header */}
            <View style={{ backgroundColor: theme.colors.primary, paddingTop: 50, paddingBottom: 20, paddingHorizontal: SPACING.m, ...SHADOWS.medium, zIndex: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{ width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.m }}
                    >
                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>←</Text>
                    </TouchableOpacity>
                    <View>
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>{bus.name}</Text>
                        <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>{bus.type}</Text>
                    </View>
                </View>

                {/* Gender Toggle for Validation Demo */}
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.1)', padding: 8, borderRadius: RADIUS.m }}>
                    <Text style={{ color: '#fff', marginRight: 10, fontWeight: '600' }}>Viewing as:</Text>
                    <TouchableOpacity onPress={() => setUserGender('Male')} style={{ backgroundColor: userGender === 'Male' ? '#fff' : 'transparent', paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.s, marginRight: 8 }}>
                        <Text style={{ color: userGender === 'Male' ? theme.colors.primary : '#fff', fontWeight: 'bold' }}>Male</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setUserGender('Female')} style={{ backgroundColor: userGender === 'Female' ? '#fff' : 'transparent', paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.s }}>
                        <Text style={{ color: userGender === 'Female' ? '#E91E63' : '#fff', fontWeight: 'bold' }}>Female</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={{ flex: 1, padding: SPACING.m }}>
                <AnimatedView animation="scale" delay={100} style={{ flex: 1, backgroundColor: theme.colors.surface, borderRadius: RADIUS.xl, padding: SPACING.m, ...SHADOWS.light }}>
                    <View style={{ alignItems: 'center', marginBottom: SPACING.l, marginTop: SPACING.s }}>
                        <View style={{ width: 60, height: 4, backgroundColor: theme.colors.border, borderRadius: 2, marginBottom: 4 }} />
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>Front</Text>
                    </View>
                    <SeatLayout
                        seats={bus.seats}
                        selectedSeats={selectedSeats}
                        onSelectSeat={toggleSeat}
                    />
                </AnimatedView>
            </View>

            {/* Bottom Bar */}
            <AnimatedView animation="slide" delay={200} duration={600} style={{ backgroundColor: theme.colors.surface, padding: SPACING.l, borderTopLeftRadius: 30, borderTopRightRadius: 30, ...SHADOWS.deep }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m }}>
                    <View>
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' }}>Selected ({selectedSeats.length})</Text>
                        <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 18, marginTop: 4 }}>
                            {selectedSeats.length > 0 ? selectedSeats.join(', ') : '-'}
                        </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' }}>Total Price</Text>
                        <Text style={{ color: theme.colors.primary, fontWeight: '900', fontSize: 24, marginTop: 4 }}>
                            ₹{calculateTotal()}
                        </Text>
                    </View>
                </View>
                <Button
                    title={selectedSeats.length > 0 ? "Proceed to Passenger Details" : "Select Seats"}
                    onPress={handleProceed}
                    disabled={selectedSeats.length === 0}
                    // size="large"
                    style={{ shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                />
            </AnimatedView>
        </View>
    );
};

export default SeatSelectionScreen;

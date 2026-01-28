import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { SPACING, RADIUS } from '../constants/theme';

const SeatLayout = ({ seats, selectedSeats, onSelectSeat }) => {
    const { theme } = useTheme();

    // Mock "Ladies Seats" logic:
    // Any seat ending in '3' or '4' in first 2 rows (Just a simulation rule)
    const isLadiesSeat = (seatNum) => {
        // e.g., L3, L4, R3, R4
        return (seatNum.includes('L') || seatNum.includes('R')) &&
            (seatNum.endsWith('3') || seatNum.endsWith('4')) &&
            parseInt(seatNum.slice(1)) <= 4;
    };

    const handleSeatPress = (seatNumber) => {
        if (isLadiesSeat(seatNumber)) {
            Alert.alert(
                "Ladies Seat Selected",
                "This seat is reserved for female passengers. Please ensure the passenger is female.",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Confirm", onPress: () => onSelectSeat(seatNumber) }
                ]
            );
        } else {
            onSelectSeat(seatNumber);
        }
    };

    const renderSeat = (seat) => {
        const isSelected = selectedSeats.includes(seat.number);
        const isBooked = seat.isBooked;
        const isLadies = !isBooked && isLadiesSeat(seat.number);

        let bgColor = theme.colors.surface;
        let borderColor = theme.colors.border;
        let textColor = theme.colors.textSecondary;

        if (isBooked) {
            bgColor = '#E0E0E0';
            borderColor = '#E0E0E0';
            textColor = '#BDBDBD';
        } else if (isSelected) {
            bgColor = theme.colors.primary;
            borderColor = theme.colors.primary;
            textColor = '#fff';
        } else if (isLadies) {
            borderColor = '#FF69B4'; // Pink border check
            textColor = '#FF69B4';
            bgColor = '#FFF0F5'; // Lavender blush
        }

        return (
            <TouchableOpacity
                key={seat.number}
                onPress={() => !isBooked && handleSeatPress(seat.number)}
                disabled={isBooked}
                style={{
                    width: 48,
                    height: 48,
                    margin: 6,
                    borderRadius: RADIUS.s,
                    borderWidth: isLadies ? 2 : 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: bgColor,
                    borderColor: borderColor
                }}
            >
                <Text style={{ fontWeight: 'bold', color: textColor }}>{seat.number}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <ScrollView style={{ padding: SPACING.m }} contentContainerStyle={{ alignItems: 'center' }}>
            {/* Driver Icon */}
            <View style={{ width: '100%', alignItems: 'flex-end', marginBottom: SPACING.l, paddingRight: SPACING.l }}>
                <View style={{ width: 40, height: 40, borderRadius: RADIUS.full, borderWidth: 2, borderColor: theme.colors.textSecondary, justifyContent: 'center', alignItems: 'center', opacity: 0.5 }}>
                    <Text>☸️</Text>
                </View>
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: 280 }}>
                {seats.map(seat => renderSeat(seat))}
            </View>

            {/* Legend */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.xl, gap: SPACING.m, flexWrap: 'wrap' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 16, height: 16, borderRadius: 4, borderWidth: 1, borderColor: theme.colors.border, marginRight: 6, backgroundColor: theme.colors.surface }} />
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary }}>Available</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: theme.colors.primary, marginRight: 6 }} />
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary }}>Selected</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: '#E0E0E0', marginRight: 6 }} />
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary }}>Booked</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 16, height: 16, borderRadius: 4, borderWidth: 2, borderColor: '#FF69B4', backgroundColor: '#FFF0F5', marginRight: 6 }} />
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary }}>Ladies</Text>
                </View>
            </View>
        </ScrollView>
    );
};

export default SeatLayout;

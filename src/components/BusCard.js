import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import ScalePressable from './common/ScalePressable';

const BusCard = ({ bus, onPress }) => {
    const { theme } = useTheme();

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const getDuration = (start, end) => {
        const startTime = new Date(start);
        const endTime = new Date(end);
        const diffMs = endTime - startTime;
        const hours = Math.floor(diffMs / 3600000);
        const minutes = Math.floor((diffMs % 3600000) / 60000);
        return `${hours}h ${minutes}m`;
    };

    return (
        <ScalePressable
            onPress={onPress}
            style={{
                backgroundColor: theme.colors.surface,
                borderRadius: RADIUS.l,
                marginHorizontal: SPACING.l,
                marginBottom: SPACING.l,
                ...SHADOWS.light,
                borderWidth: 1,
                borderColor: 'rgba(0,0,0,0.03)',
                overflow: 'hidden'
            }}
        >
            {/* Top Section */}
            <View style={{ padding: SPACING.l, paddingBottom: 0 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                            <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '800' }}>{bus.name}</Text>
                            {/* Rating Badge */}
                            <View style={{ marginLeft: 8, backgroundColor: '#E0F2F1', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                                <Text style={{ color: '#00695C', fontSize: 10, fontWeight: 'bold' }}>★ {bus.rating}</Text>
                            </View>
                        </View>
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>{bus.type}</Text>
                    </View>
                    <Text style={{ color: theme.colors.primary, fontSize: 22, fontWeight: '900' }}>₹{bus.price}</Text>
                </View>
            </View>

            {/* Timeline Section */}
            <View style={{ padding: SPACING.l, flexDirection: 'row', alignItems: 'center' }}>
                <View>
                    <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '700' }}>{formatTime(bus.departureTime)}</Text>
                    <Text style={{ color: theme.colors.textSecondary, fontSize: 11, fontWeight: '600' }}>DEP</Text>
                </View>

                {/* Dashed Connector */}
                <View style={{ flex: 1, marginHorizontal: SPACING.m, alignItems: 'center' }}>
                    <Text style={{ color: theme.colors.textSecondary, fontSize: 10, marginBottom: 4 }}>{getDuration(bus.departureTime, bus.arrivalTime)}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.border }} />
                        <View style={{ flex: 1, height: 1.5, backgroundColor: theme.colors.border, borderStyle: 'dashed', marginHorizontal: 2 }} />
                        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.border }} />
                    </View>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '700' }}>{formatTime(bus.arrivalTime)}</Text>
                    <Text style={{ color: theme.colors.textSecondary, fontSize: 11, fontWeight: '600' }}>ARR</Text>
                </View>
            </View>

            {/* Ticket Footer / Amenities */}
            <View style={{
                backgroundColor: theme.colors.backgroundLight,
                padding: SPACING.m,
                paddingHorizontal: SPACING.l,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTopWidth: 1,
                borderTopColor: theme.colors.border,
                borderStyle: 'dashed'
            }}>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
                    <Text style={{ color: '#2ED573' }}>{bus.availableSeats} Seats</Text> available
                </Text>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                    {bus.amenities.slice(0, 2).map((a, i) => (
                        <View key={i} style={{ borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                            <Text style={{ fontSize: 10, color: theme.colors.textSecondary }}>{a}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* Punch Holes for Ticket Effect */}
            <View style={{ position: 'absolute', bottom: 42, left: -6, width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.background }} />
            <View style={{ position: 'absolute', bottom: 42, right: -6, width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.background }} />

        </ScalePressable>
    );
};

// Wrap with React.memo for performance
export default memo(BusCard);

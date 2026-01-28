import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, Platform, StatusBar } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button'; // Will replace uses with ScalePressable block
import { useTheme } from '../../context/ThemeContext';
import AnimatedView from '../../components/common/AnimatedView';
import ScalePressable from '../../components/common/ScalePressable';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const HomeScreen = ({ navigation }) => {
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const { theme } = useTheme();

    const handleSearch = () => {
        if (!source || !destination) {
            Alert.alert('Error', 'Please enter both source and destination cities');
            return;
        }
        const formattedDate = date.toISOString().split('T')[0];
        navigation.navigate('BusList', { source, destination, date: formattedDate });
    };

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const handleQuickRoute = (from, to) => {
        setSource(from);
        setDestination(to);
    };

    const formatDate = (date) => {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>

                {/* Header with Pattern */}
                <View style={{
                    backgroundColor: theme.colors.primary,
                    paddingHorizontal: SPACING.l,
                    paddingTop: 60,
                    paddingBottom: 100,
                    borderBottomLeftRadius: 40,
                    borderBottomRightRadius: 40,
                    ...SHADOWS.medium
                }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xl }}>
                        <AnimatedView animation="fadeSlide" delay={100} duration={600}>
                            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '600', letterSpacing: 1 }}>HELLO THERE 👋</Text>
                            <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 4 }}>Let's book your trip</Text>
                        </AnimatedView>
                        <AnimatedView animation="scale" delay={200}>
                            <ScalePressable
                                onPress={() => navigation.navigate('Profile')}
                                style={{
                                    width: 48,
                                    height: 48,
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    borderRadius: RADIUS.full,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: 'rgba(255,255,255,0.1)'
                                }}
                            >
                                <Text style={{ fontSize: 22 }}>👤</Text>
                            </ScalePressable>
                        </AnimatedView>
                    </View>
                </View>

                {/* Floating Search Card */}
                <AnimatedView animation="slide" delay={300} style={{ paddingHorizontal: SPACING.l, marginTop: -80 }}>
                    <View style={{
                        backgroundColor: theme.colors.surface,
                        borderRadius: RADIUS.xl,
                        padding: SPACING.l,
                        ...SHADOWS.deep
                    }}>
                        {/* Inputs Container */}
                        <View style={{ gap: SPACING.m, position: 'relative' }}>
                            <Input
                                label="From"
                                placeholder="City name"
                                value={source}
                                onChangeText={setSource}
                            />

                            {/* Floating Swap Button */}
                            <ScalePressable
                                onPress={() => {
                                    const temp = source;
                                    setSource(destination);
                                    setDestination(temp);
                                }}
                                style={{
                                    position: 'absolute',
                                    right: 20,
                                    top: 72, // Approximation depending on Input height
                                    zIndex: 10,
                                    width: 40,
                                    height: 40,
                                    backgroundColor: theme.colors.primary,
                                    borderRadius: RADIUS.full,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 3,
                                    borderColor: theme.colors.surface,
                                    ...SHADOWS.light
                                }}
                            >
                                <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>⇅</Text>
                            </ScalePressable>

                            <Input
                                label="To"
                                placeholder="City name"
                                value={destination}
                                onChangeText={setDestination}
                            />

                            {/* Date Picker Button */}
                            <View>
                                <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '600', marginBottom: 6, marginLeft: 2 }}>Travel Date</Text>
                                <ScalePressable
                                    onPress={() => setShowDatePicker(true)}
                                    style={{
                                        backgroundColor: theme.colors.surface,
                                        borderWidth: 1.5,
                                        borderColor: theme.colors.border,
                                        borderRadius: RADIUS.l,
                                        padding: 16,
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                >
                                    <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '500' }}>{formatDate(date)}</Text>
                                    <Text style={{ fontSize: 18, opacity: 0.5 }}>📅</Text>
                                </ScalePressable>
                            </View>

                            {/* Date Picker Modal */}
                            {showDatePicker && (
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    onChange={handleDateChange}
                                    minimumDate={new Date()}
                                />
                            )}

                            <ScalePressable onPress={handleSearch} style={{ marginTop: SPACING.s }}>
                                <View style={{
                                    backgroundColor: theme.colors.primary,
                                    height: 56,
                                    borderRadius: RADIUS.l,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    ...SHADOWS.premium
                                }}>
                                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Find Buses</Text>
                                </View>
                            </ScalePressable>
                        </View>
                    </View>
                </AnimatedView>

                {/* Popular Routes */}
                <View style={{ marginTop: SPACING.xl, paddingLeft: SPACING.l, marginBottom: SPACING.l }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m, paddingRight: SPACING.l }}>
                        <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: '800' }}>Popular Routes</Text>
                        <ScalePressable>
                            <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 14 }}>View All</Text>
                        </ScalePressable>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: SPACING.l }}>
                        <RouteCard
                            from="Mumbai" to="Pune" price="450" duration="3h 30m"
                            onPress={() => handleQuickRoute('Mumbai', 'Pune')} theme={theme}
                        />
                        <RouteCard
                            from="Delhi" to="Jaipur" price="600" duration="5h 15m"
                            onPress={() => handleQuickRoute('Delhi', 'Jaipur')} theme={theme}
                        />
                        <RouteCard
                            from="Mumbai" to="Goa" price="850" duration="8h 45m"
                            onPress={() => handleQuickRoute('Mumbai', 'Goa')} theme={theme}
                        />
                    </ScrollView>
                </View>

                {/* Features Grid */}
                <View style={{ paddingHorizontal: SPACING.l, marginBottom: SPACING.xl }}>
                    <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: '800', marginBottom: SPACING.m }}>Features</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                        <FeatureCard icon="🎫" title="Easy Booking" theme={theme} delay={0} />
                        <FeatureCard icon="💯" title="Best Prices" theme={theme} delay={100} />
                        <FeatureCard icon="🔒" title="Safe Travel" theme={theme} delay={200} />
                        <FeatureCard icon="⚡" title="Support" theme={theme} delay={300} />
                    </View>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

// Route Card
const RouteCard = ({ from, to, price, duration, onPress, theme }) => (
    <ScalePressable
        onPress={onPress}
        style={{
            backgroundColor: theme.colors.surface,
            marginRight: SPACING.m,
            width: 160,
            borderRadius: RADIUS.l,
            padding: SPACING.m,
            ...SHADOWS.light,
            borderWidth: 1,
            borderColor: 'rgba(0,0,0,0.05)'
        }}
    >
        <View style={{ marginBottom: SPACING.s }}>
            <View style={{ backgroundColor: theme.colors.background, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.s }}>
                <Text style={{ fontSize: 10, fontWeight: '700', color: theme.colors.textSecondary }}>{duration}</Text>
            </View>
        </View>
        <View style={{ marginBottom: SPACING.m }}>
            <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>{from}</Text>
            <Text style={{ color: theme.colors.primary, fontSize: 14 }}>↓</Text>
            <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>{to}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: theme.colors.textSecondary, fontSize: 12, marginRight: 4 }}>from</Text>
            <Text style={{ color: theme.colors.primary, fontSize: 18, fontWeight: '900' }}>₹{price}</Text>
        </View>
    </ScalePressable>
);

// Feature Card
const FeatureCard = ({ icon, title, theme, delay }) => (
    <AnimatedView
        animation="scale"
        delay={400 + delay}
        style={{
            backgroundColor: theme.colors.surface,
            width: '48%',
            marginBottom: SPACING.m,
            padding: SPACING.m,
            borderRadius: RADIUS.l,
            alignItems: 'center',
            ...SHADOWS.light,
            borderWidth: 1,
            borderColor: 'rgba(0,0,0,0.03)'
        }}
    >
        <Text style={{ fontSize: 24, marginBottom: 8 }}>{icon}</Text>
        <Text style={{ color: theme.colors.text, fontWeight: '600', fontSize: 13, textAlign: 'center' }}>{title}</Text>
    </AnimatedView>
);

export default HomeScreen;

import React, { useState } from 'react';
import { View, Text, Alert, StatusBar, ActivityIndicator } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import ScalePressable from '../../components/common/ScalePressable';
import AnimatedView from '../../components/common/AnimatedView';

const TicketScreen = ({ navigation, route }) => {
    const { booking, bus } = route.params;
    const { theme } = useTheme();

    // Bug Fix: State to prevent double-tap race condition
    const [isSharing, setIsSharing] = useState(false);

    const generateHtml = () => {
        return `
            <html>
              <head>
                <style>
                  body { font-family: 'Helvetica', sans-serif; padding: 20px; color: #333; }
                  .header { text-align: center; border-bottom: 2px solid #FF4757; padding-bottom: 10px; margin-bottom: 20px; }
                  .logo { font-size: 24px; font-weight: bold; color: #FF4757; }
                  .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
                  .label { font-size: 12px; color: #777; font-weight: bold; text-transform: uppercase; }
                  .value { font-size: 16px; font-weight: 600; }
                  .section { background: #f9f9f9; padding: 15px; border-radius: 8px; margin-bottom: 15px; }
                  .passengers { width: 100%; border-collapse: collapse; margin-top: 10px; }
                  .passengers th, .passengers td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                  .passengers th { background: #eee; }
                  .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #999; }
                </style>
              </head>
              <body>
                <div class="header">
                  <div class="logo">ChaloBus</div>
                  <div>E-Ticket</div>
                </div>

                <div class="row">
                    <div>
                        <div class="label">Booking ID</div>
                        <div class="value">${booking._id}</div>
                    </div>
                    <div>
                        <div class="label">Date</div>
                        <div class="value">${new Date().toLocaleDateString()}</div>
                    </div>
                </div>

                <div class="section">
                    <div class="row">
                        <div>
                            <div class="label">From</div>
                            <div class="value">${bus.source}</div>
                        </div>
                        <div>
                            <div class="label">To</div>
                            <div class="value">${bus.destination}</div>
                        </div>
                    </div>
                    <div class="row">
                         <div>
                            <div class="label">Departure</div>
                            <div class="value">${new Date(bus.departureTime).toLocaleString()}</div>
                        </div>
                         <div>
                            <div class="label">Bus Type</div>
                            <div class="value">${bus.type}</div>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="label">Passengers</div>
                    <table class="passengers">
                        <thead>
                            <tr><th>Seat</th><th>Name</th><th>Age/Gender</th></tr>
                        </thead>
                        <tbody>
                            ${booking.passengerDetails.map(p => `
                                <tr>
                                    <td>${p.seat}</td>
                                    <td>${p.name}</td>
                                    <td>${p.age} / ${p.gender}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="row" style="margin-top: 20px; border-top: 1px dashed #ccc; padding-top: 10px;">
                    <div class="label">Total Paid</div>
                    <div class="value" style="color: #FF4757; font-size: 20px;">₹${booking.totalPrice}</div>
                </div>

                 <div class="footer">
                    <p>Have a safe journey!</p>
                    <p>Contact Support: 1800-CHALO-BUS</p>
                </div>
              </body>
            </html>
        `;
    };

    const handleDownload = async () => {
        if (isSharing) return; // Prevent double trigger

        setIsSharing(true);
        try {
            const { uri } = await Print.printToFileAsync({ html: generateHtml() });
            await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Could not generate ticket PDF');
        } finally {
            setIsSharing(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />

            <View style={{ backgroundColor: theme.colors.primary, paddingTop: 60, paddingBottom: 24, paddingHorizontal: SPACING.m, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, ...SHADOWS.medium, alignItems: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>Your Ticket</Text>
            </View>

            <View style={{ flex: 1, padding: SPACING.l, justifyContent: 'center' }}>
                <AnimatedView animation="scale" style={{ backgroundColor: theme.colors.surface, borderRadius: RADIUS.l, padding: SPACING.l, ...SHADOWS.deep }}>

                    <View style={{ borderBottomWidth: 1, borderColor: theme.colors.border, borderStyle: 'dashed', paddingBottom: SPACING.m, marginBottom: SPACING.m }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View>
                                <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>FROM</Text>
                                <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: 'bold' }}>{bus.source}</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>TO</Text>
                                <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: 'bold' }}>{bus.destination}</Text>
                            </View>
                        </View>
                        <Text style={{ textAlign: 'center', color: theme.colors.primary, fontWeight: 'bold', marginVertical: SPACING.s }}>{bus.name}</Text>
                        <Text style={{ textAlign: 'center', color: theme.colors.textSecondary }}>{new Date(bus.departureTime).toLocaleString()}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.m }}>
                        <View>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>SEATS</Text>
                            <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>{booking.seats.join(', ')}</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>PNR</Text>
                            <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>{booking._id.slice(-6).toUpperCase()}</Text>
                        </View>
                    </View>

                    <View style={{ alignItems: 'center', marginTop: SPACING.s }}>
                        <Text style={{ color: theme.colors.primary, fontSize: 28, fontWeight: '900' }}>₹{booking.totalPrice}</Text>
                        <Text style={{ color: '#2ED573', fontWeight: 'bold', fontSize: 14 }}>PAID via {booking.paymentMethod || 'Online'}</Text>
                    </View>

                </AnimatedView>

                <View style={{ marginTop: SPACING.xl, gap: SPACING.m }}>
                    <ScalePressable onPress={handleDownload} disabled={isSharing}>
                        <View style={{
                            backgroundColor: isSharing ? theme.colors.border : theme.colors.primary,
                            height: 56,
                            borderRadius: RADIUS.l,
                            justifyContent: 'center',
                            alignItems: 'center',
                            ...SHADOWS.premium
                        }}>
                            {isSharing ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Download Ticket (PDF)</Text>
                            )}
                        </View>
                    </ScalePressable>

                    <ScalePressable onPress={() => navigation.navigate('Main')}>
                        <View style={{ height: 56, borderRadius: RADIUS.l, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 16, fontWeight: 'bold' }}>Back to Home</Text>
                        </View>
                    </ScalePressable>
                </View>

            </View>
        </View>
    );
};

export default TicketScreen;

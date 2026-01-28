import React, { useState } from 'react';
import { View, Text, ActivityIndicator, Alert, StatusBar, Modal, TouchableOpacity, SafeAreaView, StyleSheet, ScrollView, Image } from 'react-native';
import { WebView } from 'react-native-webview';
import { useTheme } from '../../context/ThemeContext';
import api from '../../services/api';
import AnimatedView from '../../components/common/AnimatedView';
import { SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import ScalePressable from '../../components/common/ScalePressable';
import { schedulePushNotification } from '../../services/notificationService';

const PaymentScreen = ({ navigation, route }) => {
    const { bus, selectedSeats, totalPrice, passengerDetails } = route.params;
    const { theme } = useTheme();
    const [processing, setProcessing] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState('UPI'); // UPI, CARD, NETBANKING

    // Razorpay Web Flow State
    const [showGateway, setShowGateway] = useState(false);

    // Fallback Mock HTML to simulate Razorpay without keys
    const razorpayMockHtml = `
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>
            body { font-family: -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; padding: 20px; text-align: center; background: #f4f6f8; }
            .card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-top: 50px; }
            .logo { color: #3399cc; font-size: 24px; font-weight: bold; margin-bottom: 20px; }
            .amount { font-size: 32px; font-weight: bold; margin-bottom: 30px; }
            .btn { display: block; width: 100%; padding: 15px; font-size: 16px; font-weight: bold; border-radius: 8px; border: none; cursor: pointer; margin-bottom: 10px; transition: 0.2s opacity; }
            .btn:active { opacity: 0.8; }
            .btn-primary { background: #3399cc; color: white; }
            .btn-outline { background: transparent; border: 1px solid #ccc; color: #555; }
            .loader { border: 4px solid #f3f3f3; border-top: 4px solid #3399cc; border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; margin: 20px auto; display: none; }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
          </style>
          <script>
            function pay(status) {
                document.getElementById('buttons').style.display = 'none';
                document.getElementById('loader').style.display = 'block';
                setTimeout(() => {
                    window.ReactNativeWebView.postMessage(status);
                }, 1500);
            }
          </script>
        </head>
        <body>
          <div class="card">
             <div class="logo">Razorpay Secure</div>
             <p style="color: #666; margin-bottom: 10px;">Paying to <strong>ChaloBus Inc.</strong></p>
             <div class="amount">₹${totalPrice}.00</div>
             
             <div id="loader" class="loader"></div>
             
             <div id="buttons">
                 <button class="btn btn-primary" onclick="pay('SUCCESS')">Pay Success</button>
                 <button class="btn btn-outline" onclick="pay('FAILURE')">Fail Transaction</button>
             </div>
             
             <p style="margin-top: 20px; font-size: 12px; color: #999;">Secured by 128-bit Encryption</p>
          </div>
        </body>
      </html>
    `;

    const handleInitialPayClick = () => {
        setShowGateway(true);
    };

    const handleGatewayMessage = async (event) => {
        const message = event.nativeEvent.data;
        setShowGateway(false);

        if (message === 'SUCCESS') {
            await finalizeBooking();
        } else {
            Alert.alert("Payment Cancelled", "The transaction was declined or cancelled.");
        }
    };

    const finalizeBooking = async () => {
        setProcessing(true);
        try {
            console.log("BUS RECEIVED:", bus);
            console.log("BUS ID:", bus?._id);
            if (!bus?._id || bus._id.startsWith("mock")) {
                Alert.alert(
                    "Demo Mode",
                    "Mock bus booking disabled. Please use real backend data."
                );
                setProcessing(false);
                return;
            }   
            const payload = {
                busId: bus._id,
                seats: selectedSeats,
                totalPrice,
                passengerDetails,
                paymentMethod: selectedMethod === 'UPI' ? 'UPI_RAZORPAY' : 'CARD_RAZORPAY'
            };

            const { data } = await api.post('/bookings', payload);

            // Trigger Local Notification
            await schedulePushNotification(
                "Booking Confirmed! 🎉",
                `Your trip to ${bus.destination} is set. Seats: ${selectedSeats.join(', ')}`
            );

            navigation.replace('BookingSuccess', {
                bookingId: data._id,
                bookingDetails: data
            });
        } catch (error) {
            console.error("Booking Error:", error);
            Alert.alert("Booking Failed", error.response?.data?.message || "Server error after payment.");
        } finally {
            setProcessing(false);
        }
    };

    const PaymentMethodCard = ({ id, title, subtitle, icon }) => (
        <ScalePressable onPress={() => setSelectedMethod(id)}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: SPACING.l,
                backgroundColor: theme.colors.surface,
                borderRadius: RADIUS.l,
                marginBottom: SPACING.m,
                borderWidth: 2,
                borderColor: selectedMethod === id ? theme.colors.primary : 'transparent',
                ...SHADOWS.light
            }}>
                <View style={{
                    width: 48, height: 48,
                    backgroundColor: selectedMethod === id ? '#FFF0F5' : '#F5F5F5',
                    borderRadius: RADIUS.full,
                    justifyContent: 'center', alignItems: 'center',
                    marginRight: SPACING.m
                }}>
                    <Text style={{ fontSize: 24 }}>{icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 16 }}>{title}</Text>
                    <Text style={{ color: theme.colors.textSecondary, fontSize: 13, marginTop: 2 }}>{subtitle}</Text>
                </View>
                <View style={{
                    width: 20, height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: selectedMethod === id ? theme.colors.primary : theme.colors.border,
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    {selectedMethod === id && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.colors.primary }} />}
                </View>
            </View>
        </ScalePressable>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />

            {/* Professional Light Header */}
            <SafeAreaView style={{ backgroundColor: '#fff', ...SHADOWS.light }}>
                <View style={{ paddingHorizontal: SPACING.l, paddingVertical: SPACING.m, flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 8, marginRight: 8 }}>
                        <Text style={{ fontSize: 24, fontWeight: 'bold', color: theme.colors.text }}>←</Text>
                    </TouchableOpacity>
                    <Text style={{ fontSize: 20, fontWeight: '800', color: theme.colors.text }}>Secure Checkout</Text>
                </View>
            </SafeAreaView>

            <ScrollView contentContainerStyle={{ padding: SPACING.l, paddingBottom: 100 }}>
                {processing ? (
                    <AnimatedView animation="scale" className="items-center mt-20">
                        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginBottom: SPACING.l }} />
                        <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: 'bold' }}>Finalizing Booking...</Text>
                        <Text style={{ color: theme.colors.textSecondary, marginTop: 8 }}>Please wait a moment</Text>
                    </AnimatedView>
                ) : (
                    <AnimatedView animation="fadeSlide" delay={100}>
                        {/* Order Summary */}
                        <View style={{ backgroundColor: theme.colors.surface, borderRadius: RADIUS.l, padding: SPACING.l, marginBottom: SPACING.xl, ...SHADOWS.light }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: SPACING.m }}>Order Summary</Text>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                                <Text style={{ color: theme.colors.text, fontSize: 16 }}>{bus.name}</Text>
                                <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>₹{totalPrice}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: '#eee', paddingTop: 12 }}>
                                <Text style={{ color: theme.colors.textSecondary }}>Seats ({selectedSeats.length})</Text>
                                <Text style={{ color: theme.colors.text }}>{selectedSeats.join(', ')}</Text>
                            </View>
                        </View>

                        <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '800', marginBottom: SPACING.m }}>Payment Method</Text>

                        <PaymentMethodCard
                            id="UPI"
                            title="UPI Apps"
                            subtitle="Google Pay, PhonePe, Paytm"
                            icon="⚡"
                        />
                        <PaymentMethodCard
                            id="CARD"
                            title="Credit / Debit Card"
                            subtitle="Visa, Mastercard, RuPay"
                            icon="💳"
                        />
                        <PaymentMethodCard
                            id="NETBANKING"
                            title="Net Banking"
                            subtitle="All Indian Banks Supported"
                            icon="🏦"
                        />

                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.l, marginBottom: SPACING.s }}>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>🔒 100% Safe & Secure Payments by Razorpay</Text>
                        </View>
                    </AnimatedView>
                )}
            </ScrollView>

            {/* Bottom Floating Action Button */}
            {!processing && (
                <AnimatedView animation="slide" delay={300} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: theme.colors.surface, padding: SPACING.l, borderTopWidth: 1, borderColor: '#eee', paddingBottom: 30 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m }}>
                        <View>
                            <Text style={{ color: theme.colors.textSecondary, fontSize: 14 }}>Total to Pay</Text>
                            <Text style={{ color: theme.colors.text, fontSize: 24, fontWeight: '900' }}>₹{totalPrice}</Text>
                        </View>
                        <ScalePressable onPress={handleInitialPayClick} style={{ flex: 1, marginLeft: SPACING.xl }}>
                            <View style={{ backgroundColor: '#2D3436', height: 56, borderRadius: RADIUS.l, justifyContent: 'center', alignItems: 'center', ...SHADOWS.medium }}>
                                <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Pay Securely</Text>
                            </View>
                        </ScalePressable>
                    </View>
                </AnimatedView>
            )}

            {/* Razorpay Webview Modal */}
            <Modal visible={showGateway} animationType="slide" onRequestClose={() => setShowGateway(false)}>
                <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: '#eee', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 18, fontWeight: '800', color: '#2D3436' }}>Razorpay</Text>
                        <TouchableOpacity onPress={() => setShowGateway(false)} style={{ padding: 8, backgroundColor: '#f1f1f1', borderRadius: 20 }}>
                            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#666' }}>CANCEL</Text>
                        </TouchableOpacity>
                    </View>
                    <WebView
                        originWhitelist={['*']}
                        source={{ html: razorpayMockHtml }}
                        onMessage={handleGatewayMessage}
                        style={{ flex: 1 }}
                        startInLoadingState
                        renderLoading={() => <ActivityIndicator size="large" color={theme.colors.primary} style={{ position: 'absolute', top: '50%', left: '50%' }} />}
                    />
                </SafeAreaView>
            </Modal>
        </View>
    );
};

export default PaymentScreen;

import React, { useEffect } from 'react';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing
} from 'react-native-reanimated';

const AnimatedView = ({
    children,
    delay = 0,
    duration = 500,
    style,
    animation = 'fadeSlide', // 'fade', 'slide', 'scale', 'fadeSlide'
    ...props
}) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(20);
    const scale = useSharedValue(0.95);

    useEffect(() => {
        opacity.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.quad) }));

        if (animation === 'slide' || animation === 'fadeSlide') {
            translateY.value = withDelay(delay, withTiming(0, { duration, easing: Easing.out(Easing.quad) }));
        }

        if (animation === 'scale') {
            scale.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.back(1.5)) }));
        }
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const styles = { opacity: opacity.value };

        if (animation === 'slide' || animation === 'fadeSlide') {
            styles.transform = [{ translateY: translateY.value }];
        }

        if (animation === 'scale') {
            styles.transform = [{ scale: scale.value }];
        }

        return styles;
    });

    return (
        <Animated.View style={[style, animatedStyle]} {...props}>
            {children}
        </Animated.View>
    );
};

export default AnimatedView;

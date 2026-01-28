import React from 'react';
import { Pressable } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ScalePressable = ({
    children,
    onPress,
    style,
    scaleTo = 0.96,
    disabled = false,
    className, // Support nativewind
    ...props
}) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    const onPressIn = () => {
        if (!disabled) {
            scale.value = withSpring(scaleTo, { damping: 10, stiffness: 300 });
        }
    };

    const onPressOut = () => {
        if (!disabled) {
            scale.value = withSpring(1, { damping: 10, stiffness: 300 });
        }
    };

    return (
        <AnimatedPressable
            onPress={onPress}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            disabled={disabled}
            style={[style, animatedStyle]}
            className={className}
            {...props}
        >
            {children}
        </AnimatedPressable>
    );
};

export default ScalePressable;

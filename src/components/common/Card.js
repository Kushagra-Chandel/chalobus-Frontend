import React from 'react';
import { View, TouchableOpacity } from 'react-native';

const Card = ({
    children,
    variant = 'elevated', // elevated, outlined, flat
    padding = 'medium', // small, medium, large
    onPress,
    className = '',
    style = {}
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'elevated':
                return 'bg-white shadow-md';
            case 'outlined':
                return 'bg-white border-2 border-gray-200';
            case 'flat':
                return 'bg-gray-50';
            default:
                return 'bg-white shadow-md';
        }
    };

    const getPaddingStyles = () => {
        switch (padding) {
            case 'small': return 'p-3';
            case 'large': return 'p-6';
            default: return 'p-4';
        }
    };

    const baseStyles = `rounded-2xl ${getVariantStyles()} ${getPaddingStyles()} ${className}`;

    if (onPress) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.7}
                className={baseStyles}
                style={style}
            >
                {children}
            </TouchableOpacity>
        );
    }

    return (
        <View className={baseStyles} style={style}>
            {children}
        </View>
    );
};

export default Card;

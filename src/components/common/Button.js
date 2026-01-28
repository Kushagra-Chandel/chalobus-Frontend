import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';

const Button = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    variant = 'primary', // primary, secondary, outline, ghost
    size = 'medium', // small, medium, large
    icon = null,
    iconPosition = 'left',
    className = ''
}) => {
    const getBgColor = () => {
        if (disabled) return 'bg-gray-300';

        switch (variant) {
            case 'primary': return 'bg-primary';
            case 'secondary': return 'bg-secondary';
            case 'outline': return 'bg-transparent border-2 border-primary';
            case 'ghost': return 'bg-transparent';
            default: return 'bg-primary';
        }
    };

    const getTextColor = () => {
        if (disabled) return 'text-gray-500';

        switch (variant) {
            case 'outline': return 'text-primary';
            case 'ghost': return 'text-primary';
            default: return 'text-white';
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'small': return 'py-2 px-4';
            case 'large': return 'py-5 px-6';
            default: return 'py-4 px-5';
        }
    };

    const getTextSize = () => {
        switch (size) {
            case 'small': return 'text-sm';
            case 'large': return 'text-lg';
            default: return 'text-base';
        }
    };

    const activeOpacity = variant === 'outline' || variant === 'ghost' ? 0.6 : 0.8;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={loading || disabled}
            activeOpacity={activeOpacity}
            className={`${getBgColor()} ${getSizeStyles()} w-full rounded-2xl flex-row justify-center items-center shadow-md ${className}`}
            style={disabled ? { opacity: 0.6 } : {}}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#FF4757' : '#FFF'} />
            ) : (
                <View className="flex-row items-center justify-center">
                    {icon && iconPosition === 'left' && (
                        <View className="mr-2">{icon}</View>
                    )}
                    <Text className={`${getTextColor()} font-bold ${getTextSize()} text-center`}>
                        {title}
                    </Text>
                    {icon && iconPosition === 'right' && (
                        <View className="ml-2">{icon}</View>
                    )}
                </View>
            )}
        </TouchableOpacity>
    );
};

export default Button;

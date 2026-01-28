import React, { useState } from 'react';
import { View, TextInput, Text, Animated } from 'react-native';

const Input = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    keyboardType = 'default',
    error,
    leftIcon,
    rightIcon,
    multiline = false,
    numberOfLines = 1,
    editable = true,
    className = ''
}) => {
    const [isFocused, setIsFocused] = useState(false);

    const getBorderColor = () => {
        if (error) return 'border-red-500';
        if (isFocused) return 'border-primary';
        return 'border-gray-200';
    };

    const getBgColor = () => {
        if (!editable) return 'bg-gray-100';
        return 'bg-white';
    };

    return (
        <View className={`mb-4 w-full ${className}`}>
            {label && (
                <Text className="text-gray-700 font-semibold mb-2 ml-1 text-sm">
                    {label}
                </Text>
            )}
            <View
                className={`${getBgColor()} border-2 ${getBorderColor()} rounded-2xl px-4 py-1 flex-row items-center transition-colors duration-200`}
                style={{ minHeight: multiline ? 80 : 52 }}
            >
                {leftIcon && (
                    <View className="mr-3">{leftIcon}</View>
                )}
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    editable={editable}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="flex-1 text-gray-800 text-base py-3"
                    placeholderTextColor="#95A5A6"
                    style={{ textAlignVertical: multiline ? 'top' : 'center' }}
                />
                {rightIcon && (
                    <View className="ml-3">{rightIcon}</View>
                )}
            </View>
            {error && (
                <View className="flex-row items-center mt-1 ml-1">
                    <Text className="text-red-500 text-xs">⚠ {error}</Text>
                </View>
            )}
        </View>
    );
};

export default Input;

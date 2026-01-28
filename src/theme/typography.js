// Typography System for ChaloBus
import { Platform } from 'react-native';

// Font families (can be customized with custom fonts)
export const fontFamily = {
    regular: Platform.select({
        ios: 'System',
        android: 'Roboto',
        default: 'System',
    }),
    medium: Platform.select({
        ios: 'System',
        android: 'Roboto-Medium',
        default: 'System',
    }),
    semibold: Platform.select({
        ios: 'System',
        android: 'Roboto-Medium',
        default: 'System',
    }),
    bold: Platform.select({
        ios: 'System',
        android: 'Roboto-Bold',
        default: 'System',
    }),
};

// Font sizes
export const fontSize = {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 32,
    hero: 40,
};

// Font weights
export const fontWeight = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
};

// Line heights (relative to font size)
export const lineHeight = {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
};

// Typography presets
export const typography = {
    // Display styles
    displayLarge: {
        fontSize: fontSize.hero,
        fontWeight: fontWeight.bold,
        lineHeight: fontSize.hero * lineHeight.tight,
    },
    display: {
        fontSize: fontSize.display,
        fontWeight: fontWeight.bold,
        lineHeight: fontSize.display * lineHeight.tight,
    },

    // Heading styles
    h1: {
        fontSize: fontSize.xxxl,
        fontWeight: fontWeight.bold,
        lineHeight: fontSize.xxxl * lineHeight.tight,
    },
    h2: {
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.semibold,
        lineHeight: fontSize.xxl * lineHeight.normal,
    },
    h3: {
        fontSize: fontSize.xl,
        fontWeight: fontWeight.semibold,
        lineHeight: fontSize.xl * lineHeight.normal,
    },
    h4: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        lineHeight: fontSize.lg * lineHeight.normal,
    },

    // Body styles
    bodyLarge: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.normal,
        lineHeight: fontSize.md * lineHeight.normal,
    },
    body: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.normal,
        lineHeight: fontSize.base * lineHeight.normal,
    },
    bodySmall: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.normal,
        lineHeight: fontSize.sm * lineHeight.normal,
    },

    // Special styles
    button: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.semibold,
        lineHeight: fontSize.md * lineHeight.tight,
    },
    caption: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.normal,
        lineHeight: fontSize.sm * lineHeight.normal,
    },
    overline: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        lineHeight: fontSize.xs * lineHeight.normal,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
};

export default typography;

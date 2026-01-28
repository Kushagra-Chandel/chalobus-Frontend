// Main theme export file - Updated with enhanced design system
import colors from './colors';
import spacing, { padding, margin, borderRadius } from './spacing';
import typography, { fontSize, fontWeight, lineHeight } from './typography';

// Enhanced shadow definitions
export const shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    soft: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 4,
    },
    strong: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.16,
        shadowRadius: 16,
        elevation: 8,
    },
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
};

// Animation timings
export const animation = {
    fast: 150,
    normal: 250,
    slow: 350,
};

// Export everything
export {
    colors,
    spacing,
    padding,
    margin,
    borderRadius,
    typography,
    fontSize,
    fontWeight,
    lineHeight,
};

// Default theme object
export default {
    colors,
    spacing,
    padding,
    margin,
    borderRadius,
    shadows,
    typography,
    fontSize,
    fontWeight,
    lineHeight,
    animation,
};

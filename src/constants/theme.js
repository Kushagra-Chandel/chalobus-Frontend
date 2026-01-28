export const SPACING = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
};

export const RADIUS = {
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
    full: 9999,
};

export const SHADOWS = {
    light: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 2,
    },
    medium: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.15,
        shadowRadius: 6.27,
        elevation: 6,
    },
    deep: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 12,
    },
    premium: { // Colored shadow glow effect (requires color prop override usually, but this is base)
        shadowColor: "#FF4757",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 16, // Android doesn't support colored shadow easily without native specific props, but elevation helps depth
    }
};

export const COLORS = {
    primary: '#FF4757',
    secondary: '#2ED573',
    backgroundLight: '#F8F9FA',
    backgroundDark: '#1a1a1a',
    surfaceLight: '#FFFFFF',
    surfaceDark: '#2d2d2d',
    textLight: '#2C3E50',
    textDark: '#FFFFFF',
    textSecondaryLight: '#7F8C8D',
    textSecondaryDark: '#B0B0B0',
    borderLight: '#E1E8ED',
    borderDark: '#404040',
};

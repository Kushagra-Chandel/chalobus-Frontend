// Consistent Spacing System
export const spacing = {
    // Base spacing units
    none: 0,
    xxs: 2,
    xs: 4,
    s: 8,
    m: 12,
    base: 16,
    l: 20,
    xl: 24,
    xxl: 32,
    xxxl: 40,
    huge: 48,
    massive: 64,
};

// Common padding presets
export const padding = {
    screen: spacing.base,
    card: spacing.base,
    section: spacing.xl,
    container: spacing.l,
};

// Common margin presets
export const margin = {
    section: spacing.xl,
    element: spacing.m,
    small: spacing.s,
};

// Border radius tokens
export const borderRadius = {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
};

export default spacing;

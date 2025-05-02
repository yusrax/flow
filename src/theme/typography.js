// typography.js

const fonts = {
    black: 'Lexend-Black',
    extraBold: 'Lexend-ExtraBold',
    bold: 'Lexend-Bold',
    semiBold: 'Lexend-SemiBold',
    medium: 'Lexend-Medium',
    regular: 'Lexend-Regular',
    light: 'Lexend-Light',
    extraLight: 'Lexend-ExtraLight',
    thin: 'Lexend-Thin',
    // Variable font (optional if you want)
    variable: 'Lexend-VariableFont_wght',
};

const typography = {
    heading1: {
        fontFamily: fonts.bold,
        fontSize: 32,
        lineHeight: 40,
        color: '#333',
    },
    heading2: {
        fontFamily: fonts.semiBold,
        fontSize: 24,
        lineHeight: 32,
        color: '#fffffe',
    },
    body: {
        fontFamily: fonts.regular,
        fontSize: 16,
        lineHeight: 24,
        color: '#fffffe',
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 20,
        color: '#555',
    },
    button: {
        fontFamily: fonts.bold,
        fontSize: 16,
        lineHeight: 24,
        color: '#FFFFFF',
    },
    caption: {
        fontFamily: fonts.light,
        fontSize: 12,
        lineHeight: 16,
        color: '#888',
    },
};

export { fonts, typography };

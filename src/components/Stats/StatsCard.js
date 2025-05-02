import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const StatsCard = () => {
    return (
        <View style={styles.outerGlowContainer}>
            <Animated.View style={styles.innerGlowContainer} />
            <LinearGradient
                colors={['#4F8EF7', '#0f0e17']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.cardContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    outerGlowContainer: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',  // ~20vmin approximation
        height: 150,
    },
    innerGlowContainer: {
        position: 'absolute',
        top: -5,
        left: -5,
        right: -5,
        bottom: -5,
        borderRadius: 16,
        zIndex: -2,
        backgroundColor: 'transparent',
        shadowColor: '#ff0056',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
    },
    cardContainer: {
        width: '100%',
        height: '100%',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#050505',
        shadowColor: '#4F8EF7',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 10,
    },
});

export default StatsCard;

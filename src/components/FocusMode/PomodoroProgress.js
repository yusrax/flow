import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const PomodoroProgress = ({ count }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Reset animations
        scaleAnim.setValue(1);
        rotateAnim.setValue(0);

        // Animate when count changes
        Animated.parallel([
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.2,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, [count]);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.View 
            style={[
                styles.progressCard,
                {
                    transform: [
                        { scale: scaleAnim },
                        { rotate: spin }
                    ]
                }
            ]}
        >
            <View style={styles.progressContent}>
                <FontAwesome name="check-circle" size={24} color={Colors.primary} />
                <Text style={styles.progressText}>{count} Pomodoros</Text>
            </View>
        </Animated.View>
    );
};

export default PomodoroProgress;

const styles = StyleSheet.create({
    progressCard: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 16,
        padding: 16,
        marginTop: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    progressContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginLeft: 10,
    },
});

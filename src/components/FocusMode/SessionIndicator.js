import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const SessionIndicator = ({ sessionType }) => {
    const isFocus = sessionType === 'focus';
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Reset animations
        scaleAnim.setValue(0.8);
        opacityAnim.setValue(0);

        // Animate in
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            })
        ]).start();
    }, [sessionType]);

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.indicatorBox,
                    {
                        backgroundColor: isFocus ? Colors.success : Colors.warning,
                        transform: [{ scale: scaleAnim }],
                        opacity: opacityAnim
                    }
                ]}
            >
                <FontAwesome
                    name={isFocus ? 'bolt' : 'coffee'}
                    size={20}
                    color={Colors.textOnPrimary}
                    style={styles.icon}
                />
                <Text style={styles.sessionText}>
                    {isFocus ? 'Focus Session' : 'Break Session'}
                </Text>
            </Animated.View>

            <Text style={styles.sessionDescription}>
                {isFocus
                    ? 'Time to focus on your task without distractions'
                    : 'Take a short break to recharge and refresh your mind'}
            </Text>
        </View>
    );
};

export default SessionIndicator;

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
        alignItems: 'center',
    },
    indicatorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 4,
    },
    sessionText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    icon: {
        marginRight: 10,
    },
    sessionDescription: {
        marginTop: 10,
        color: Colors.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        maxWidth: '80%',
    },
});

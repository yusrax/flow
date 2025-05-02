import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const FocusTimer = ({ secondsLeft, isRunning, setIsRunning, handleReset }) => {
    const formatTime = (secs) => {
        const minutes = Math.floor(secs / 60);
        const seconds = secs % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Animation values
    const progressAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    // Calculate progress percentage (assuming 25 minutes = 100%)
    const totalSeconds = 25 * 60; // 25 minutes in seconds
    const progress = 1 - (secondsLeft / totalSeconds);

    // Update progress animation when secondsLeft changes
    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: progress,
            duration: 1000,
            useNativeDriver: false,
            easing: Easing.linear,
        }).start();
    }, [secondsLeft, progress]);

    // Pulse animation when timer is running
    useEffect(() => {
        if (isRunning) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.05,
                        duration: 1000,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                ])
            ).start();
        } else {
            pulseAnim.setValue(1);
        }
    }, [isRunning]);

    // Calculate circle dimensions
    const size = 250;
    const strokeWidth = 15;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference * (1 - progress);

    return (
        <View style={styles.container}>
            {/* Circular Progress */}
            <View style={styles.timerContainer}>
                <Animated.View
                    style={[
                        styles.timerCircle,
                        {
                            width: size,
                            height: size,
                            transform: [{ scale: pulseAnim }]
                        }
                    ]}
                >
                    {/* Background Circle */}
                    <View
                        style={[
                            styles.progressCircle,
                            {
                                width: size,
                                height: size,
                                borderRadius: size / 2,
                                borderWidth: strokeWidth,
                                borderColor: Colors.border,
                            }
                        ]}
                    />

                    {/* Progress Circle - First Half */}
                    <Animated.View
                        style={[
                            styles.progressCircle,
                            {
                                width: size,
                                height: size,
                                borderRadius: size / 2,
                                borderWidth: strokeWidth,
                                borderColor: Colors.primary,
                                borderStyle: 'solid',
                                transform: [{ rotate: '-90deg' }],
                                position: 'absolute',
                                borderTopColor: 'transparent',
                                borderRightColor: 'transparent',
                                borderBottomColor: 'transparent',
                                borderLeftColor: Colors.primary,
                                clip: 'rect(0px, ' + size + 'px, ' + size + 'px, ' + (size / 2) + 'px)',
                                opacity: progressAnim.interpolate({
                                    inputRange: [0, 0.01, 0.5],
                                    outputRange: [0, 0, 1]
                                })
                            }
                        ]}
                    />

                    {/* Progress Circle - Second Half */}
                    <Animated.View
                        style={[
                            styles.progressCircle,
                            {
                                width: size,
                                height: size,
                                borderRadius: size / 2,
                                borderWidth: strokeWidth,
                                borderColor: Colors.primary,
                                borderStyle: 'solid',
                                transform: [{ rotate: '90deg' }],
                                position: 'absolute',
                                borderTopColor: 'transparent',
                                borderRightColor: 'transparent',
                                borderBottomColor: 'transparent',
                                borderLeftColor: Colors.primary,
                                clip: 'rect(0px, ' + size + 'px, ' + size + 'px, ' + (size / 2) + 'px)',
                                opacity: progressAnim.interpolate({
                                    inputRange: [0.5, 0.51, 1],
                                    outputRange: [0, 0, 1]
                                })
                            }
                        ]}
                    />

                    {/* Timer Text */}
                    <View style={styles.timerTextContainer}>
                        <Text style={styles.timer}>
                            {formatTime(secondsLeft)}
                        </Text>
                        <Text style={styles.timerLabel}>
                            {isRunning ? 'Focusing' : 'Paused'}
                        </Text>
                    </View>
                </Animated.View>
            </View>

            {/* Buttons */}
            <View style={styles.buttonRow}>
                {/* Start / Pause Button */}
                <TouchableOpacity
                    onPress={() => setIsRunning(!isRunning)}
                    style={[styles.button, isRunning ? styles.pauseButton : styles.startButton]}
                >
                    <FontAwesome
                        name={isRunning ? "pause" : "play"}
                        size={18}
                        color={Colors.textOnPrimary}
                        style={styles.icon}
                    />
                    <Text style={styles.buttonText}>
                        {isRunning ? 'Pause' : 'Start'}
                    </Text>
                </TouchableOpacity>

                {/* Reset Button */}
                <TouchableOpacity
                    onPress={handleReset}
                    style={[styles.button, styles.resetButton]}
                >
                    <FontAwesome
                        name="repeat"
                        size={18}
                        color={Colors.primary}
                        style={styles.icon}
                    />
                    <Text style={styles.resetButtonText}>Reset</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default FocusTimer;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 30,
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    timerCircle: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressCircle: {
        position: 'absolute',
    },
    timerTextContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    timer: {
        fontSize: 54,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    timerLabel: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: 5,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 15,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 4,
    },
    startButton: {
        backgroundColor: Colors.primary,
    },
    pauseButton: {
        backgroundColor: Colors.secondary,
    },
    resetButton: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    buttonText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    resetButtonText: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    icon: {
        marginRight: 8,
    },
});

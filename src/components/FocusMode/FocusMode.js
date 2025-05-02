import React, { useState, useRef, useEffect } from 'react';
import {View, Text, TouchableOpacity, StyleSheet, SafeAreaView, TextInput, Alert, AppState, Platform, Vibration, ScrollView, Modal} from 'react-native';
import FocusTimer from './FocusTimer';
import SessionIndicator from './SessionIndicator';
import PomodoroProgress from './PomodoroProgress';
import { saveFocusSession } from '../../services/focusSessionService';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const FocusMode = ({ task, onExit }) => {
    // Default timer durations (in seconds)
    const DEFAULT_FOCUS_TIME = 1500; // 25 min
    const DEFAULT_SHORT_BREAK_TIME = 300; // 5 min
    const DEFAULT_LONG_BREAK_TIME = 900; // 15 min

    const [sessionType, setSessionType] = useState('focus');
    const [pomodoroCount, setPomodoroCount] = useState(0);
    const [secondsLeft, setSecondsLeft] = useState(DEFAULT_FOCUS_TIME);
    const [isRunning, setIsRunning] = useState(false);
    const [totalFocusTime, setTotalFocusTime] = useState(0);
    const [sessionNotes, setSessionNotes] = useState('');
    const [isEditingTime, setIsEditingTime] = useState(false);
    const [customFocusTime, setCustomFocusTime] = useState(DEFAULT_FOCUS_TIME);
    const [customShortBreakTime, setCustomShortBreakTime] = useState(DEFAULT_SHORT_BREAK_TIME);
    const [customLongBreakTime, setCustomLongBreakTime] = useState(DEFAULT_LONG_BREAK_TIME);

    const sessionStartTime = useRef(null);
    const intervalRef = useRef(null);
    const appState = useRef(AppState.currentState);

    // Handle app state changes for background timer
    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
                // App has come to the foreground
                if (isRunning && sessionStartTime.current) {
                    const elapsedTime = Math.floor((new Date() - sessionStartTime.current) / 1000);
                    const newSecondsLeft = Math.max(0, secondsLeft - elapsedTime);
                    setSecondsLeft(newSecondsLeft);

                    if (newSecondsLeft === 0) {
                        handleSessionComplete();
                    }
                }
            }
            appState.current = nextAppState;
        });

        return () => {
            subscription.remove();
        };
    }, [isRunning, secondsLeft]);

    // Vibration patterns for different events
    const vibratePattern = (pattern) => {
        if (Platform.OS === 'ios') {
            // iOS doesn't support patterns, so we'll use a single vibration
            Vibration.vibrate(500);
        } else {
            // Android supports patterns
            Vibration.vibrate(pattern, false);
        }
    };

    const handleStart = () => {
        setIsRunning(true);
        if (sessionType === 'focus') {
            // Short vibration for focus start
            vibratePattern([0, 200]);
        } else {
            // Different pattern for break start
            vibratePattern([0, 100, 100, 100]);
        }
    };

    const handlePause = () => {
        setIsRunning(false);
        // Short vibration for pause
        vibratePattern([0, 100]);
    };

    const handleSessionComplete = () => {
        if (sessionType === 'focus') {
            // Longer vibration for focus complete
            vibratePattern([0, 500, 200, 500]);
            setPomodoroCount(prev => prev + 1);
            setSessionType('break');
            setSecondsLeft(pomodoroCount % 4 === 3 ? customLongBreakTime : customShortBreakTime);
        } else {
            // Different pattern for break complete
            vibratePattern([0, 300, 100, 300]);
            setSessionType('focus');
            setSecondsLeft(customFocusTime);
        }
        setIsRunning(false);
    };

    const handleBreakComplete = () => {
        // Vibration for break complete
        vibratePattern([0, 300, 100, 300]);
        setSessionType('focus');
        setSecondsLeft(customFocusTime);
        setIsRunning(false);
    };

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev === 1) {
                        clearInterval(intervalRef.current);
                        handleSessionComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRunning, sessionType, pomodoroCount]);

    useEffect(() => {
        if (isRunning && sessionType === 'focus') {
            const focusTimer = setInterval(() => {
                setTotalFocusTime((prev) => prev + 1);
            }, 1000);
            return () => clearInterval(focusTimer);
        }
    }, [isRunning, sessionType]);

    useEffect(() => {
        if (!sessionStartTime.current && isRunning) {
            sessionStartTime.current = new Date();
        }
    }, [isRunning]);

    const handleReset = () => {
        setIsRunning(false);
        setSessionType('focus');
        setSecondsLeft(customFocusTime);
        setPomodoroCount(0);
        setTotalFocusTime(0);
        sessionStartTime.current = null;
    };

    const handleExitFocusMode = async () => {
        const sessionEnd = new Date();
        if (sessionStartTime.current) {
            await saveFocusSession({
                taskId: task.id || null,
                taskTitle: task.title || "Focus Session",
                startedAt: sessionStartTime.current.toISOString(),
                endedAt: sessionEnd.toISOString(),
                totalFocusDuration: totalFocusTime,
                pomodoroCount: pomodoroCount,
                notes: sessionNotes,
            });
        }
        handleReset();
        onExit();
    };

    const handleEditTime = () => {
        setIsEditingTime(true);
    };

    const handleSaveTimeSettings = () => {
        setIsEditingTime(false);
        if (sessionType === 'focus') {
            setSecondsLeft(customFocusTime);
        } else if (sessionType === 'break') {
            setSecondsLeft(pomodoroCount % 4 === 0 ? customLongBreakTime : customShortBreakTime);
        }
    };

    const formatTimeInput = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        return `${minutes}`;
    };

    const parseTimeInput = (input) => {
        const minutes = parseInt(input) || 0;
        return minutes * 60;
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
                <View style={styles.header}>
                    <Text style={styles.title}>Focus Mode</Text>
                    <TouchableOpacity onPress={handleExitFocusMode} style={styles.closeButton}>
                        <FontAwesome name="times" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.taskInfo}>
                    <Text style={styles.taskTitle}>{task?.title || 'Focus Session'}</Text>
                    {task?.description && (
                        <Text style={styles.taskDescription}>{task.description}</Text>
                    )}
                </View>

                <FocusTimer
                    secondsLeft={secondsLeft}
                    isRunning={isRunning}
                    setIsRunning={setIsRunning}
                    handleReset={handleReset}
                />

                <SessionIndicator
                    sessionType={sessionType}
                    pomodoroCount={pomodoroCount}
                />

                <PomodoroProgress count={pomodoroCount} />

                <View style={styles.notesContainer}>
                    <Text style={styles.notesTitle}>Session Notes</Text>
                    <TextInput
                        style={styles.notesInput}
                        placeholder="Add notes about your focus session..."
                        value={sessionNotes}
                        onChangeText={setSessionNotes}
                        multiline
                        numberOfLines={4}
                    />
                </View>

                <TouchableOpacity
                    style={styles.completeButton}
                    onPress={handleSessionComplete}
                >
                    <Text style={styles.completeButtonText}>Complete Session</Text>
                </TouchableOpacity>

                {/* Timer Settings Modal */}
                <Modal
                    visible={isEditingTime}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setIsEditingTime(false)}
                >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Timer Settings</Text>

                            <View style={styles.settingRow}>
                                <Text style={styles.settingLabel}>Focus Time (minutes)</Text>
                                <TextInput
                                    style={styles.settingInput}
                                    value={formatTimeInput(customFocusTime)}
                                    onChangeText={(text) => setCustomFocusTime(parseTimeInput(text))}
                                    keyboardType="number-pad"
                                    maxLength={2}
                                />
                            </View>

                            <View style={styles.settingRow}>
                                <Text style={styles.settingLabel}>Short Break (minutes)</Text>
                                <TextInput
                                    style={styles.settingInput}
                                    value={formatTimeInput(customShortBreakTime)}
                                    onChangeText={(text) => setCustomShortBreakTime(parseTimeInput(text))}
                                    keyboardType="number-pad"
                                    maxLength={2}
                                />
                            </View>

                            <View style={styles.settingRow}>
                                <Text style={styles.settingLabel}>Long Break (minutes)</Text>
                                <TextInput
                                    style={styles.settingInput}
                                    value={formatTimeInput(customLongBreakTime)}
                                    onChangeText={(text) => setCustomLongBreakTime(parseTimeInput(text))}
                                    keyboardType="number-pad"
                                    maxLength={2}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleSaveTimeSettings}
                            >
                                <Text style={styles.saveButtonText}>Save Settings</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setIsEditingTime(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </SafeAreaView>
    );
};

export default FocusMode;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingTop: Platform.OS === 'ios' ? 10 : 0,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    closeButton: {
        padding: 8,
    },
    taskInfo: {
        marginBottom: 20,
    },
    taskTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    taskDescription: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    completeButton: {
        backgroundColor: Colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    completeButtonText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: Colors.cardBackground,
        padding: 20,
        borderRadius: 16,
        width: '80%',
        maxWidth: 400,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 15,
        textAlign: 'center',
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    settingLabel: {
        fontSize: 16,
        color: Colors.textPrimary,
    },
    settingInput: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 8,
        padding: 8,
        width: 80,
        textAlign: 'center',
        color: Colors.textPrimary,
    },
    saveButton: {
        backgroundColor: Colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    saveButtonText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    cancelButton: {
        backgroundColor: Colors.textSecondary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    cancelButtonText: {
        color: Colors.textPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    notesContainer: {
        marginTop: 20,
    },
    notesTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginBottom: 8,
    },
    notesInput: {
        backgroundColor: Colors.cardBackground,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        color: Colors.textPrimary,
        textAlignVertical: 'top',
        minHeight: 80,
    },
});



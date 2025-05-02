import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { toggleSubtaskCompletion } from '../../services/taskService';
import Colors from '../../theme/colors';

const SubtaskList = ({ taskId, subtasks, color }) => {
    const handleCompleteSubtask = async (subtask) => {
        console.log('Subtask clicked:', subtask.id, subtask.title);
        try {
            await toggleSubtaskCompletion(taskId, subtask.id, true);
            console.log('Subtask marked completed in Firestore:', subtask.id);
            // Firebase's onSnapshot will automatically update the UI
        } catch (error) {
            console.error('Error completing subtask:', error);
        }
    };

    return (
        <View style={styles.subtasksContainer}>
            {subtasks.map((subtask) => (
                <View key={subtask.id} style={styles.subtaskRow}>
                    <TouchableOpacity
                        style={[
                            styles.subtaskCircle,
                            { borderColor: color },
                        ]}
                        onPress={() => handleCompleteSubtask(subtask)}
                    >
                        <View style={styles.subtaskCircleInner} />
                    </TouchableOpacity>
                    <Text style={styles.subtaskText}>
                        {subtask.title}
                    </Text>
                </View>
            ))}
        </View>
    );
};

export default SubtaskList;

const styles = StyleSheet.create({
    subtasksContainer: {
        marginTop: 12,
        marginBottom: 8,
    },
    subtaskRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        paddingVertical: 2,
    },
    subtaskCircle: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.cardBackground,
    },
    subtaskCircleInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'transparent',
    },
    subtaskText: {
        fontSize: 14,
        color: Colors.textPrimary,
        fontWeight: '400',
    },
});

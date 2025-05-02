import React from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';
import Task from './Task';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const TaskList = ({ tasks, onCompleteTask, onOpenTaskDetails }) => {
    return (
        <ScrollView style={{ marginTop: 30 }}>
            {tasks.length > 0 ? (
                tasks.map((taskObj) => (
                    <Task
                        key={taskObj.id}
                        task={taskObj}
                        onComplete={() => onCompleteTask(taskObj.id)}
                        onPress={() => onOpenTaskDetails(taskObj)}
                    />
                ))
            ) : (
                <View style={styles.emptyContainer}>
                    <FontAwesome name="tasks" size={50} color={Colors.textSecondary} />
                    <Text style={styles.emptyTitle}>No tasks yet</Text>
                    <Text style={styles.emptyText}>Create a new task to get started</Text>
                </View>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 50,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginTop: 20,
        marginBottom: 10,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
});

export default TaskList;

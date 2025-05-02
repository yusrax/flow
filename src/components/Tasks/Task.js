import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SubtaskList from './SubtaskList';
import QuickAddSubtask from './QuickAddSubtask';
import Colors from '../../theme/colors';

const Task = ({ task, onComplete, onPress }) => {
    const [showSubtasks, setShowSubtasks] = useState(false);
    const [showAddSubtask, setShowAddSubtask] = useState(false);

    const getPriorityColor = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high':
                return Colors.priorityHigh;
            case 'medium':
                return Colors.priorityMedium;
            case 'low':
                return Colors.priorityLow;
            default:
                return Colors.priorityDefault;
        }
    };

    const formatDueDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();

        const isToday = date.toDateString() === now.toDateString();
        const isTomorrow = date.toDateString() === new Date(now.setDate(now.getDate() + 1)).toDateString();
        const isPast = date < new Date();

        const timeOptions = { hour: 'numeric', minute: 'numeric' };

        if (isToday) {
            return `Today, ${date.toLocaleTimeString([], timeOptions)}`;
        } else if (isTomorrow) {
            return `Tomorrow, ${date.toLocaleTimeString([], timeOptions)}`;
        } else if (isPast) {
            return `Overdue, ${date.toLocaleTimeString([], timeOptions)}`;
        } else {
            return `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${date.toLocaleTimeString([], timeOptions)}`;
        }
    };

    // Determine if task is completed
    const isCompleted = task.isCompleted;
    const priorityColor = getPriorityColor(task.priority);
    const hasSubtasks = task.subtasks && task.subtasks.filter(sub => !sub.isCompleted).length > 0;

    // Handle long press to show add subtask modal
    const handleLongPress = () => {
        if (!isCompleted) {
            setShowAddSubtask(true);
        }
    };

    return (
        <View style={styles.cardWrapper}>
            <View style={[styles.priorityStripe, { backgroundColor: priorityColor }]} />
            <View style={[
                styles.taskCard,
                isCompleted && styles.completedTaskCard
            ]}>
                <View style={styles.itemsContainer}>
                    <View style={styles.itemLeft}>
                        {!isCompleted ? (
                            <TouchableOpacity
                                style={[
                                    styles.circular,
                                    { borderColor: priorityColor }
                                ]}
                                onPress={onComplete}
                            >
                                {task.isCompleted && (
                                    <View style={[
                                        styles.priorityDot,
                                        { backgroundColor: priorityColor }
                                    ]} />
                                )}
                            </TouchableOpacity>
                        ) : (
                            <View
                                style={[
                                    styles.circular,
                                    { borderColor: priorityColor }
                                ]}
                            >
                                <View style={[
                                    styles.priorityDot,
                                    { backgroundColor: priorityColor }
                                ]} />
                            </View>
                        )}

                        {!isCompleted ? (
                            <TouchableOpacity 
                                onPress={onPress} 
                                onLongPress={handleLongPress}
                                style={styles.taskTitleContainer}
                            >
                                <Text style={styles.taskName} numberOfLines={1}>
                                    {task.title}
                                </Text>
                            </TouchableOpacity>
                        ) : (
                            <View style={styles.taskTitleContainer}>
                                <Text style={[styles.taskName, styles.completedTaskName]} numberOfLines={1}>
                                    {task.title}
                                </Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.rightSection}>
                        {task.course && (
                            <View style={styles.tag}>
                                <Text style={styles.tagText} numberOfLines={1}>
                                    {task.course.name}
                                </Text>
                            </View>
                        )}

                        {hasSubtasks && (
                            <TouchableOpacity
                                style={styles.arrowButton}
                                onPress={() => setShowSubtasks(!showSubtasks)}
                            >
                                <FontAwesome
                                    name={showSubtasks ? "chevron-up" : "chevron-down"}
                                    size={16}
                                    color={Colors.textSecondary}
                                />
                            </TouchableOpacity>
                        )}
                        
                        {!isCompleted && (
                            <TouchableOpacity
                                style={styles.addSubtaskButton}
                                onPress={() => setShowAddSubtask(true)}
                            >
                                <FontAwesome
                                    name="plus-circle"
                                    size={18}
                                    color={Colors.primary}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {task.dueDate && (
                    <View style={[
                        styles.dueDateRow,
                        isCompleted && styles.completedDueDateRow
                    ]}>
                        <FontAwesome 
                            name="clock-o" 
                            size={14} 
                            color={isCompleted ? Colors.textSecondary : Colors.primary} 
                        />
                        <Text style={[
                            styles.dueDateText,
                            isCompleted && styles.completedDueDateText
                        ]}>
                            {formatDueDate(task.dueDate)}
                        </Text>
                    </View>
                )}

                {showSubtasks && task.subtasks && task.subtasks.length > 0 && (
                    <View style={styles.subtasksContainer}>
                        <View style={styles.subtasksDivider} />
                        <SubtaskList
                            subtasks={task.subtasks.filter(sub => !sub.isCompleted)}
                            taskId={task.id}
                            color={priorityColor}
                        />
                    </View>
                )}
            </View>
            
            <QuickAddSubtask
                visible={showAddSubtask}
                onClose={() => setShowAddSubtask(false)}
                taskId={task.id}
                onSubtaskAdded={() => {
                    // Refresh subtasks if needed
                    if (!showSubtasks) {
                        setShowSubtasks(true);
                    }
                }}
            />
        </View>
    );
};

export default Task;

// 🧠 Styles
const styles = StyleSheet.create({
    cardWrapper: {
        flexDirection: 'row',
        marginBottom: 15,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    priorityStripe: {
        width: 12,
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    taskCard: {
        flex: 1,
        backgroundColor: Colors.cardBackground,
        padding: 16,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    completedTaskCard: {
        opacity: 0.75,
        backgroundColor: Colors.cardBackground + 'CC', // More transparency
    },
    itemsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        flexShrink: 1,
    },
    taskTitleContainer: {
        flexShrink: 1,
        marginRight: 8,
    },
    circular: {
        marginRight: 12,
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    priorityDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    taskName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    completedTaskName: {
        textDecorationLine: 'line-through',
        color: Colors.textSecondary,
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
    },
    tag: {
        backgroundColor: Colors.secondary + '20', // Add transparency
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginRight: 8,
        alignSelf: 'center',
        maxWidth: 100,
        borderWidth: 1,
        borderColor: Colors.secondary + '40',
    },
    tagText: {
        fontSize: 12,
        color: Colors.textPrimary,
        fontWeight: '500',
    },
    dueDateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginLeft: 34,
        backgroundColor: Colors.primary + '10',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    completedDueDateRow: {
        backgroundColor: Colors.textSecondary + '10',
    },
    dueDateText: {
        marginLeft: 6,
        fontSize: 13,
        color: Colors.textSecondary,
    },
    completedDueDateText: {
        textDecorationLine: 'line-through',
    },
    arrowButton: {
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    addSubtaskButton: {
        padding: 4,
        marginLeft: 8,
    },
    subtasksContainer: {
        marginTop: 15,
        marginLeft: 34,
        paddingLeft: 12,
    },
    subtasksDivider: {
        height: 1,
        backgroundColor: Colors.border + '40',
        marginBottom: 8,
        marginLeft: 0,
        marginRight: 0,
    },
});

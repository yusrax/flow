import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, FlatList, Platform } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const TaskPickerModal = ({ tasks, onSelect, onClose, visible }) => {
    // Format date to a readable string
    const formatDate = (date) => {
        if (!date) return 'No due date';
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    // Get priority color
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return Colors.priorityHigh;
            case 'medium': return Colors.priorityMedium;
            case 'low': return Colors.priorityLow;
            default: return Colors.priorityDefault;
        }
    };

    // Get priority label
    const getPriorityLabel = (priority) => {
        switch (priority) {
            case 'high': return 'High';
            case 'medium': return 'Medium';
            case 'low': return 'Low';
            default: return 'None';
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <TouchableOpacity 
                style={styles.overlay} 
                activeOpacity={1} 
                onPress={onClose}
            >
                <TouchableOpacity 
                    activeOpacity={1} 
                    onPress={(e) => e.stopPropagation()}
                >
                    <View style={styles.container}>
                        <View style={styles.header}>
                            <Text style={styles.title}>Focus Mode</Text>
                            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                <FontAwesome name="times" size={24} color={Colors.textPrimary} />
                            </TouchableOpacity>
                        </View>
                        
                        <Text style={styles.subtitle}>Select a task to focus on</Text>

                        {/* List tasks */}
                        <FlatList
                            data={tasks}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.taskItem}
                                    onPress={() => onSelect(item)}
                                >
                                    <View style={styles.taskContent}>
                                        <Text style={styles.taskTitle}>{item.title}</Text>
                                        
                                        <View style={styles.taskDetails}>
                                            {item.dueDate && (
                                                <View style={styles.detailItem}>
                                                    <FontAwesome name="calendar" size={14} color={Colors.textSecondary} />
                                                    <Text style={styles.detailText}>{formatDate(item.dueDate)}</Text>
                                                </View>
                                            )}
                                            
                                            <View style={styles.detailItem}>
                                                <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(item.priority) }]} />
                                                <Text style={styles.detailText}>{getPriorityLabel(item.priority)}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    
                                    <FontAwesome name="chevron-right" size={16} color={Colors.textSecondary} />
                                </TouchableOpacity>
                            )}
                            ListEmptyComponent={() => (
                                <View style={styles.emptyContainer}>
                                    <FontAwesome name="tasks" size={40} color={Colors.textSecondary} />
                                    <Text style={styles.emptyText}>No tasks available</Text>
                                    <Text style={styles.emptySubtext}>Create a task to start focusing</Text>
                                </View>
                            )}
                            contentContainerStyle={styles.listContent}
                        />
                    </View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
};

export default TaskPickerModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        width: '100%',
        backgroundColor: Colors.background,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: Platform.OS === 'ios' ? 20 : 0,
        paddingTop: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 20,
        paddingHorizontal: 20,
    },
    closeButton: {
        padding: 5,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.cardBackground,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginBottom: 6,
    },
    taskDetails: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    detailText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginLeft: 4,
    },
    priorityIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 4,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 8,
    },
});


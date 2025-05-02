import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import SubtaskCreationModal from './SubtaskCreationModal';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const CreateSubtask = ({ subtasks, setSubtasks }) => {
    const [modalVisible, setModalVisible] = useState(false);

    // 🧹 Filter only *active* (not completed) subtasks
    const activeSubtasks = subtasks.filter(sub => !sub.isCompleted);

    return (
        <View style={styles.container}>
            {/* Subtask List */}
            {activeSubtasks.length > 0 && (
                <View style={styles.subtaskListContainer}>
                    <ScrollView style={styles.subtaskScroll} nestedScrollEnabled>
                        {activeSubtasks.map((sub, index) => (
                            <View key={index} style={styles.subtaskItemRow}>
                                <View style={styles.itemLeft}>
                                    <TouchableOpacity
                                        onPress={() => {
                                            const updated = subtasks.filter((_, i) => i !== index);
                                            setSubtasks(updated);
                                        }}
                                    >
                                        <View style={styles.circular} />
                                    </TouchableOpacity>
                                    <Text style={styles.taskName}>{sub.title}</Text>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            )}

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButtonContainer}>
                <FontAwesome name="plus-circle" size={24} color="#4F8EF7" />
            </TouchableOpacity>

            <SubtaskCreationModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onCreate={(newSubtask) => setSubtasks([...subtasks, { ...newSubtask, isCompleted: false }])} // ✅ New subtasks start incomplete
            />
        </View>
    );
};

export default CreateSubtask;

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
    },
    addButtonContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#fff',
    },
    addButton: {
        marginLeft: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: '#e53170',
        borderRadius: 8,
    },
    addButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    subtaskList: {
        marginTop: 12,
    },
    subtaskHeader: {
        fontWeight: '600',
        marginBottom: 4,
    },
    subtaskListContainer: {
        marginTop: 12,
        marginBottom: 12,
        paddingLeft: 20,
        maxHeight: 150,
    },

    subtaskScroll: {
        paddingVertical: 4,
    },

    subtaskItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },

    subtaskItemText: {
        color: '#333',
        flex: 1,
        paddingRight: 8,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    taskName: {
        fontSize: 16,
        color: '#222',
    },
    circular: {
        marginRight: 10,
        width: 16,
        height: 16,
        borderRadius: 8,
        borderColor: 'grey',
        borderWidth: 2,
    },
});

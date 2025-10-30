import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { addSubtask } from '../../services/taskService';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../../theme/colors';

const QuickAddSubtask = ({ visible, onClose, taskId, onSubtaskAdded }) => {
    const [title, setTitle] = useState('');

    const handleAddSubtask = async () => {
        if (!title.trim()) return;

        try {
            await addSubtask(taskId, { title: title.trim() });
            setTitle('');
            onSubtaskAdded && onSubtaskAdded();
            onClose();
        } catch (error) {
            console.error('Error adding subtask:', error);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Add Subtask</Text>
                    
                    <TextInput
                        placeholder="Enter subtask title..."
                        value={title}
                        onChangeText={setTitle}
                        style={styles.input}
                        autoFocus
                        onSubmitEditing={handleAddSubtask}
                    />
                    
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            onPress={handleAddSubtask} 
                            style={[styles.addButton, !title.trim() && styles.disabledButton]}
                            disabled={!title.trim()}
                        >
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: Colors.textPrimary,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cancelButton: {
        flex: 1,
        padding: 12,
        alignItems: 'center',
        marginRight: 5,
    },
    cancelButtonText: {
        color: Colors.textSecondary,
        fontSize: 16,
    },
    addButton: {
        flex: 1,
        backgroundColor: Colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginLeft: 5,
    },
    disabledButton: {
        backgroundColor: Colors.border,
    },
    addButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default QuickAddSubtask; 
import React, { useState, useEffect } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import DatePickerModal from '../DatePickerModal';

const EditSubtaskModal = ({ visible, onClose, subtask, onSave }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState(null);
    const [showDateModal, setShowDateModal] = useState(false);

    useEffect(() => {
        if (subtask) {
            setTitle(subtask.title || '');
            setDescription(subtask.description || '');
            setDueDate(subtask.dueDate ? new Date(subtask.dueDate) : null);
        }
    }, [subtask]);

    const handleSave = () => {
        if (!title.trim()) return;

        onSave({
            ...subtask,
            title: title.trim(),
            description,
            dueDate,
        });

        onClose();
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>Edit Subtask</Text>

                    <TextInput
                        placeholder="Title"
                        value={title}
                        onChangeText={setTitle}
                        style={styles.input}
                    />

                    <TextInput
                        placeholder="Description (optional)"
                        value={description}
                        onChangeText={setDescription}
                        style={[styles.input, { height: 80 }]}
                        multiline
                    />

                    <TouchableOpacity
                        onPress={() => setShowDateModal(true)}
                        style={styles.input}
                    >
                        <Text>
                            🗓 {(dueDate || new Date()).toDateString() +
                            ' at ' +
                            (dueDate || new Date()).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </Text>
                    </TouchableOpacity>

                    <DatePickerModal
                        visible={showDateModal}
                        onClose={() => setShowDateModal(false)}
                        selectedDate={dueDate ? new Date(dueDate) : new Date()}
                        onDateSelected={(selected) => setDueDate(selected)}
                    />

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity onPress={onClose} style={styles.cancel}>
                            <Text style={{ marginTop: 10, color: '#555', textAlign: 'center' }}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSave} style={styles.createButton}>
                            <Text style={styles.createButtonText}>Save Changes</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default EditSubtaskModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cancel: {
        flex: 1,
    },
    createButton: {
        flex: 1,
        backgroundColor: '#4F8EF7',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    createButtonText: {
        fontWeight: 'bold',
        color: '#fff',
    },
});

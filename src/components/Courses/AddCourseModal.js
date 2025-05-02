import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../../theme/colors';

const AddCourseModal = ({
                            visible,
                            onClose,
                            newCourseName,
                            setNewCourseName,
                            description,
                            setDescription,
                            onAddCourse,
                        }) => {
    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Add New Course</Text>

                    <TextInput
                        placeholder="Course Name"
                        placeholderTextColor={Colors.textSecondary}
                        value={newCourseName}
                        onChangeText={setNewCourseName}
                        style={styles.input}
                    />

                    <TextInput
                        placeholder="Description (optional)"
                        placeholderTextColor={Colors.textSecondary}
                        value={description}
                        onChangeText={setDescription}
                        style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                        multiline
                        numberOfLines={3}
                    />

                    {/* ✨ Buttons Row */}
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.saveButton} onPress={onAddCourse}>
                            <Text style={styles.saveButtonText}>Save</Text>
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
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        padding: 20,
    },
    modalContainer: {
        width: '100%',
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        color: Colors.textPrimary,
        marginBottom: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    saveButton: {
        backgroundColor: Colors.primary,
        flex: 1,
        marginLeft: 8,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    saveButtonText: {
        color: Colors.cardBackground,
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButton: {
        backgroundColor: Colors.background,
        flex: 1,
        marginRight: 8,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: Colors.textSecondary,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default AddCourseModal;

// src/components/TaskOptionModal.js

import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../../theme/colors'; // Make sure to import your color constants
import modalStyles from '../../styles/modalStyles';

const TaskOptionModal = ({ visible, onClose, onQuickAdd, onFullAdd }) => {
    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View style={modalStyles.modalOverlay}>
                <View style={[modalStyles.modalContainer, styles.modalContainer]}>
                    <Text style={styles.modalTitle}>Add a New Task</Text>

                    <TouchableOpacity style={styles.quickAddButton} onPress={onQuickAdd}>
                        <Text style={styles.buttonText}>Quick Add</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.fullAddButton} onPress={onFullAdd}>
                        <Text style={styles.buttonText}>Full Add</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        width: '80%',
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 20,
    },
    quickAddButton: {
        backgroundColor: Colors.primary, // Calm dusty blue
        width: '100%',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    fullAddButton: {
        backgroundColor: Colors.secondary, // Sage green
        width: '100%',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: Colors.background,
        fontWeight: 'bold',
        fontSize: 16,
    },
    closeButton: {
        paddingVertical: 8,
    },
    closeButtonText: {
        color: Colors.textSecondary,
        fontSize: 14,
    },
});

export default TaskOptionModal;

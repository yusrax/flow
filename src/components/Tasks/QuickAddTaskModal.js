import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
} from 'react-native';
import Colors from '../../theme/colors';
import modalStyles from '../../styles/modalStyles'; // ✅ use shared modal styles
import TaskFormFields from '../TaskFormFields';     // ✅ reuse full form

const QuickAddTaskModal = ({ visible, onClose, onAddTask }) => {
    const [taskTitle, setTaskTitle] = useState('');
    const [expanded, setExpanded] = useState(false);

    const handleQuickAdd = () => {
        if (!taskTitle.trim()) return;
        onAddTask(taskTitle.trim());
        setTaskTitle('');
        onClose();
    };

    const handleFullAdd = () => {
        // You can expand this to collect more fields like description, dueDate, etc.
        onAddTask(taskTitle.trim());
        setTaskTitle('');
        onClose();
    };

    return (
        <Modal visible={visible} animationType="fade" transparent>
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={modalStyles.modalOverlay}>
                    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            style={modalStyles.modalContainer}
                        >
                            <Text style={modalStyles.modalTitle}>
                                {expanded ? 'Add Detailed Task' : 'Quick Add Task'}
                            </Text>

                            {/* Always show title input */}
                            <TextInput
                                placeholder="Enter task title..."
                                value={taskTitle}
                                onChangeText={setTaskTitle}
                                style={modalStyles.input}
                                onSubmitEditing={expanded ? handleFullAdd : handleQuickAdd}
                            />

                            {/* Expand to full form inside modal */}
                            {expanded && (
                                <>
                                    <TaskFormFields
                                        title={taskTitle}
                                        onChangeTitle={setTaskTitle}
                                        // Pass other fields like description, dueDate if needed
                                    />
                                </>
                            )}

                            {/* Buttons */}
                            <View style={modalStyles.buttonsContainer}>
                                <TouchableOpacity
                                    style={modalStyles.cancelButton}
                                    onPress={onClose}
                                >
                                    <Text style={modalStyles.cancelButtonText}>Cancel</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={modalStyles.saveButton}
                                    onPress={expanded ? handleFullAdd : handleQuickAdd}
                                >
                                    <Text style={modalStyles.saveButtonText}>
                                        {expanded ? 'Add Full Task' : 'Add'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            {/* Show minimal expand link ONLY if not expanded yet */}
                            {!expanded && (
                                <TouchableOpacity
                                    onPress={() => setExpanded(true)}
                                    style={modalStyles.expandButton}
                                >
                                    <Text style={modalStyles.expandText}>➔ Add detailed task</Text>
                                </TouchableOpacity>
                            )}

                        </KeyboardAvoidingView>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default QuickAddTaskModal;

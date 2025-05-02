import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';


import PrioritySelector from '../PrioritySelector';
import TaskFormFields from '../TaskFormFields';
import CourseSelector from '../CourseSelector';
import ReminderSelector from '../ReminderSelector';
import modalStyles from '../../styles/modalStyles';

const TaskDetailModal = ({
                             visible,
                             onClose,
                             courses,
                             editTaskForm,
                         }) => {
    const {
        editTitle,
        setEditTitle,
        editDescription,
        setEditDescription,
        editDueDate,
        setEditDueDate,
        editPriority,
        setEditPriority,
        editCourse,
        setEditCourse,
        editReminderTime,
        setEditReminderTime,
        editReminderStyle,
        setEditReminderStyle,
        editReminderInterval,
        setEditReminderInterval,
        isSaveEnabled,
        showDatePicker,
        setShowDatePicker,
        handleSaveEditTask,
    } = editTaskForm;

    const [reminderModalVisible, setReminderModalVisible] = useState(false);

    return (
        <Modal
            visible={visible}
            onRequestClose={onClose}
            animationType="slide"
            transparent={true}
        >
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View style={modalStyles.modalOverlay}>
                    <View style={[modalStyles.modalContainer, styles.modalContainer]}>
                        <FlatList
                            ListHeaderComponent={(
                                <View style={styles.formContainer}>
                                    {/* Same content */}
                                    <PrioritySelector value={editPriority} onChange={setEditPriority} />
                                    <TaskFormFields
                                        title={editTitle}
                                        onChangeTitle={setEditTitle}
                                        description={editDescription}
                                        onChangeDescription={setEditDescription}
                                        dueDate={editDueDate}
                                        onChangeDueDate={setEditDueDate}
                                        showDatePicker={showDatePicker}
                                        setShowDatePicker={setShowDatePicker}
                                    />
                                    
                                    {/* Reorder selectors and add proper z-index management */}
                                    <View style={styles.selectorContainer}>
                                        <CourseSelector
                                            courses={courses}
                                            selectedCourse={editCourse}
                                            onSelectCourse={setEditCourse}
                                        />
                                        
                                        <ReminderSelector
                                            reminderStyle={editReminderStyle}
                                            setReminderStyle={setEditReminderStyle}
                                            reminderTime={editReminderTime}
                                            setReminderTime={setEditReminderTime}
                                            reminderInterval={editReminderInterval}
                                            setReminderInterval={setEditReminderInterval}
                                            openReminderTimePicker={() => setReminderModalVisible(true)}
                                        />
                                    </View>
                                </View>
                            )}
                            data={[]}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={null}
                            showsVerticalScrollIndicator={true}
                            contentContainerStyle={styles.scrollContent}
                        />

                        <View style={modalStyles.buttonsContainer}>
                            <TouchableOpacity onPress={onClose} style={modalStyles.cancelButton}>
                                <Text style={modalStyles.cancelButtonText}>Close</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleSaveEditTask}
                                style={[
                                    modalStyles.saveButton,
                                    !isSaveEnabled && modalStyles.disabledButton,
                                ]}
                                disabled={!isSaveEnabled}
                            >
                                <Text style={modalStyles.saveButtonText}>Save Changes</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        paddingBottom: 20,
    },
    selectorContainer: {
        marginTop: 10,
    },
    modalContainer: {
        maxHeight: '90%',
    },
    scrollContent: {
        flexGrow: 1,
    },
});

export default TaskDetailModal;

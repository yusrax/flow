import React, { useState, useEffect } from 'react';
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
    ScrollView,
} from 'react-native';
import modalStyles from '../../styles/modalStyles';
import PrioritySelector from '../PrioritySelector';
import CourseSelector from '../CourseSelector';
import TaskFormFields from '../TaskFormFields';
import ReminderSelector from '../ReminderSelector';
import DatePickerModal from '../DatePickerModal';

const CreateTaskModal = ({
                             modalVisible,
                             setModalVisible,
                             courses,
                             addTaskForm,
                             defaultDate,
                         }) => {
    const {
        taskTitle,
        setTaskTitle,
        taskDescription,
        setTaskDescription,
        dueDate,
        setDueDate,
        showDatePicker,
        setShowDatePicker,
        selectedCourse,
        setSelectedCourse,
        priority,
        setPriority,
        reminderTime,
        setReminderTime,
        reminderInterval,
        setReminderInterval,
        reminderStyle,
        setReminderStyle,
        handleAddTask,
    } = addTaskForm;

    const [expanded, setExpanded] = useState(false);
    const [reminderModalVisible, setReminderModalVisible] = useState(false);

    useEffect(() => {
        if (defaultDate) {
            setDueDate(new Date(defaultDate)); // ✅ Set it when modal opens
        }
    }, [defaultDate, modalVisible]);

    useEffect(() => {
        if (!modalVisible) {
            setExpanded(false);
        }
    }, [modalVisible]);

    return (
        <Modal visible={modalVisible} animationType="slide" transparent>
            <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                <View style={modalStyles.modalOverlay}>
                    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            style={modalStyles.modalContainer}
                        >
                                {/* Title */}
                                <Text style={modalStyles.modalTitle}>
                                    Add Task
                                </Text>

                                {/* Minimal View (Quick Add) */}
                                {!expanded && (
                                    <>
                                        <TextInput
                                            placeholder="Enter task title..."
                                            value={taskTitle}
                                            onChangeText={setTaskTitle}
                                            style={modalStyles.input}
                                            onSubmitEditing={() => {
                                                handleAddTask(selectedCourse?.id, priority);
                                                setModalVisible(false);
                                            }}
                                        />

                                        <TouchableOpacity
                                            onPress={() => setExpanded(true)}
                                            style={modalStyles.expandButton}
                                        >
                                            <Text style={modalStyles.expandText}>➔ Add detailed task</Text>
                                        </TouchableOpacity>
                                    </>
                                )}

                                {/* Expanded Form */}
                                {expanded && (
                                    <>
                                        <PrioritySelector value={priority} onChange={setPriority} />

                                        <TaskFormFields
                                            title={taskTitle}
                                            onChangeTitle={setTaskTitle}
                                            description={taskDescription}
                                            onChangeDescription={setTaskDescription}
                                            dueDate={dueDate}
                                            onChangeDueDate={setDueDate}
                                            showDatePicker={showDatePicker}
                                            setShowDatePicker={setShowDatePicker}
                                        />

                                        <ReminderSelector
                                            reminderStyle={reminderStyle}
                                            setReminderStyle={setReminderStyle}
                                            reminderTime={reminderTime}
                                            setReminderTime={setReminderTime}
                                            reminderInterval={reminderInterval}
                                            setReminderInterval={setReminderInterval}
                                            openReminderTimePicker={() => setReminderModalVisible(true)}
                                        />

                                        <DatePickerModal
                                            visible={reminderModalVisible}
                                            onClose={() => setReminderModalVisible(false)}
                                            onDateSelected={(date) => setReminderTime(date)}
                                            selectedDate={reminderTime}
                                        />

                                        <CourseSelector
                                            courses={courses}
                                            selectedCourse={selectedCourse}
                                            onSelectCourse={setSelectedCourse}
                                        />
                                    </>
                                )}

                                {/* Buttons */}
                                <View style={modalStyles.buttonsContainer}>
                                    <TouchableOpacity
                                        style={modalStyles.cancelButton}
                                        onPress={() => setModalVisible(false)}
                                    >
                                        <Text style={modalStyles.cancelButtonText}>Cancel</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={modalStyles.saveButton}
                                        onPress={() => {
                                            handleAddTask(selectedCourse?.id, priority);
                                            setModalVisible(false);
                                        }}
                                    >
                                        <Text style={modalStyles.saveButtonText}>
                                            {expanded ? 'Add Task' : 'Quick Add'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                        </KeyboardAvoidingView>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default CreateTaskModal;

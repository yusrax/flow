import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    KeyboardAvoidingView,
    TouchableOpacity,
    Modal,
    StatusBar,
    ScrollView,
    Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import useTasks from '../hooks/useTasks';
import useCourses from '../hooks/useCourses';

import TaskList from '../components/Tasks/TaskList';
import CreateTaskModal from '../components/Tasks/CreateTaskModal';
import TaskDetailModal from '../components/Tasks/TaskDetailModal';
import FocusMode from '../components/FocusMode/FocusMode';
import TaskPickerModal from '../components/Tasks/TaskPickerModal';
import CourseList from '../components/Courses/CourseList';
import AddCourseModal from '../components/Courses/AddCourseModal';
import EditCourseModal from '../components/Courses/EditCourseModal';
import PillTabs from '../components/PillTabs';
import { styles } from '../styles/styles';
import Colors from '../theme/colors';

const Home = () => {
    const {
        tasks,
        selectedTask,
        modals,
        addTaskForm,
        editTaskForm,
    } = useTasks();

    const {
        courses,
        newCourseName,
        setNewCourseName,
        description,
        setDescription,
        addCourse,
        updateCourse,
    } = useCourses();

    const [focusModeVisible, setFocusModeVisible] = useState(false);
    const [taskPickerVisible, setTaskPickerVisible] = useState(false);
    const [focusedTask, setFocusedTask] = useState(null);
    const [selectedTab, setSelectedTab] = useState('Tasks');
    const [courseModalVisible, setCourseModalVisible] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const openTaskPicker = () => {
        setTaskPickerVisible(true);
    };

    const startFocusMode = (task) => {
        setFocusedTask(task);
        setTaskPickerVisible(false);
        setFocusModeVisible(true);
    };

    const openEditModal = (course) => {
        setSelectedCourse(course);
        setEditModalVisible(true);
    };

    const handleSaveCourse = async (updatedCourse) => {
        await updateCourse(updatedCourse.id, {
            name: updatedCourse.name,
            description: updatedCourse.description,
        });
    };

    const getDisplayedTasks = () => {
        if (!tasks) return [];

        switch (selectedTab) {
            case 'Tasks':
                return tasks.filter(task => 
                    !task.isCompleted && 
                    (!task.dueDate || new Date(task.dueDate) >= new Date())
                );
            case 'Overdue':
                return tasks.filter(task => 
                    !task.isCompleted && 
                    task.dueDate && 
                    new Date(task.dueDate) < new Date()
                );
            case 'Completed':
                return tasks.filter(task => task.isCompleted);
            default:
                return tasks;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
            
            <View style={styles.contentContainer}>
                {/* Tab Navigation */}
                <View style={styles.tabContainer}>
                    <PillTabs
                        tabs={['Tasks', 'Overdue', 'Completed']}
                        selected={selectedTab}
                        onSelect={(tab) => setSelectedTab(tab)}
                    />
                </View>

                {/* Main Content */}
                <ScrollView 
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                >
                    {selectedTab === 'Courses' ? (
                        <CourseList
                            courses={courses}
                            onPressCourse={openEditModal}
                        />
                    ) : (
                        <>
                            <TaskList
                                tasks={getDisplayedTasks()}
                                onCompleteTask={editTaskForm.handleCompleteTask}
                                onOpenTaskDetails={editTaskForm.openTaskDetails}
                            />
                            
                            {getDisplayedTasks().length === 0 && (
                                <View style={styles.emptyStateContainer}>
                                    <TouchableOpacity
                                        style={styles.createFirstTaskButton}
                                        onPress={() => modals.setAddTaskModalVisible(true)}
                                    >
                                        <FontAwesome name="plus" size={18} color="#FFFFFF" style={styles.buttonIcon} />
                                        <Text style={styles.createFirstTaskText}>Create Your First Task</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </>
                    )}
                </ScrollView>
            </View>

            {/* Floating Buttons */}
            <KeyboardAvoidingView 
                style={styles.floatingButtonsContainer}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                {selectedTab === 'Courses' ? (
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => setCourseModalVisible(true)}
                    >
                        <FontAwesome name="plus" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                ) : (
                    getDisplayedTasks().length > 0 && (
                        <>
                            <TouchableOpacity
                                style={styles.focusButton}
                                onPress={openTaskPicker}
                            >
                                <FontAwesome name="clock-o" size={18} color="#FFFFFF" style={styles.focusButtonIcon} />
                                <Text style={styles.focusButtonText}>Focus</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => modals.setAddTaskModalVisible(true)}
                            >
                                <FontAwesome name="plus" size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                        </>
                    )
                )}
            </KeyboardAvoidingView>

            {/* Task Picker Modal */}
            <TaskPickerModal
                tasks={tasks}
                onSelect={startFocusMode}
                onClose={() => setTaskPickerVisible(false)}
                visible={taskPickerVisible}
            />

            {/* Focus Mode Modal */}
            <Modal
                visible={focusModeVisible}
                animationType="slide"
                onRequestClose={() => setFocusModeVisible(false)}
            >
                <FocusMode
                    task={focusedTask || { title: "Focus Session" }}
                    onExit={() => setFocusModeVisible(false)}
                />
            </Modal>

            {/* Task Detail Modal */}
            <TaskDetailModal
                visible={modals.taskDetailModalVisible}
                onClose={() => modals.setTaskDetailModalVisible(false)}
                courses={courses}
                editTaskForm={editTaskForm}
            />

            {/* Create Task Modal */}
            <CreateTaskModal
                modalVisible={modals.addTaskModalVisible}
                setModalVisible={modals.setAddTaskModalVisible}
                courses={courses}
                addTaskForm={addTaskForm}
            />

            {/* Add Course Modal */}
            <AddCourseModal
                visible={courseModalVisible}
                onClose={() => setCourseModalVisible(false)}
                newCourseName={newCourseName}
                setNewCourseName={setNewCourseName}
                description={description}
                setDescription={setDescription}
                onAddCourse={async () => {
                    await addCourse();
                    setCourseModalVisible(false);
                }}
            />

            {/* Edit Course Modal */}
            <EditCourseModal
                visible={editModalVisible}
                onClose={() => setEditModalVisible(false)}
                course={selectedCourse}
                onSave={handleSaveCourse}
            />
        </SafeAreaView>
    );
};

export default Home;

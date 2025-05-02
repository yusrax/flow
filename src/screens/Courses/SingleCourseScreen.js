import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import useTasks from '../../hooks/useTasks';
import useCourses from '../../hooks/useCourses';
import Colors from '../../theme/colors';

import TaskList from '../../components/Tasks/TaskList';
import CreateTaskModal from '../../components/Tasks/CreateTaskModal';
import TaskDetailModal from '../../components/Tasks/TaskDetailModal';
import EditCourseModal from '../../components/Courses/EditCourseModal';

const SingleCourseScreen = ({ route }) => {
    const { courseId } = route.params;
    const navigation = useNavigation();

    const {
        tasks,
        selectedTask,
        modals,
        addTaskForm,
        editTaskForm,
    } = useTasks(courseId);

    const { courses, updateCourse, deleteCourse } = useCourses();
    const [editModalVisible, setEditModalVisible] = useState(false);

    const selectedCourse = courses.find((course) => course.id === courseId);

    const handleSaveCourse = async (updatedCourse) => {
        try {
            await updateCourse(updatedCourse.id, {
                name: updatedCourse.name,
                description: updatedCourse.description,
            });
            console.log('Updated course successfully!');
            setEditModalVisible(false);
        } catch (error) {
            console.error('Failed to update course:', error);
        }
    };

    const handleDeleteCourse = async () => {
        Alert.alert(
            "Delete Course",
            `Are you sure you want to delete "${selectedCourse?.name}"? This action cannot be undone.`,
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                { 
                    text: "Delete", 
                    onPress: async () => {
                        try {
                            await deleteCourse(courseId);
                            navigation.goBack();
                        } catch (error) {
                            console.error('Failed to delete course:', error);
                        }
                    },
                    style: "destructive"
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>

                <Text style={styles.title}>
                    {selectedCourse?.name || 'Course'}
                </Text>

                <View style={styles.headerButtons}>
                    <TouchableOpacity
                        onPress={() => setEditModalVisible(true)}
                        style={styles.iconButton}
                    >
                        <FontAwesome name="pencil" size={20} color={Colors.primary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleDeleteCourse}
                        style={styles.iconButton}
                    >
                        <FontAwesome name="trash" size={20} color={Colors.error} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Tasks */}
            <View style={styles.itemsContainer}>
                <TaskList
                    tasks={tasks}
                    onCompleteTask={editTaskForm.handleDeleteTask}
                    onOpenTaskDetails={editTaskForm.openTaskDetails}
                />
            </View>

            {/* Task Detail Modal */}
            {selectedTask && (
                <TaskDetailModal
                    modalVisible={modals.taskDetailModalVisible}
                    setModalVisible={modals.setTaskDetailModalVisible}
                    courses={courses}
                    editTaskForm={editTaskForm}
                />
            )}

            {/* Floating Add Task Button */}
            <TouchableOpacity
                style={styles.addButton}
                onPress={() => {
                    const course = courses.find((c) => c.id === courseId);
                    addTaskForm.setSelectedCourse(course);
                    addTaskForm.openAddTaskModal(true);
                }}
            >
                <Text style={styles.addButtonText}>＋</Text>
            </TouchableOpacity>

            {/* Create Task Modal */}
            <CreateTaskModal
                modalVisible={modals.addTaskModalVisible}
                setModalVisible={modals.setAddTaskModalVisible}
                courses={courses}
                addTaskForm={addTaskForm}
            />

            {/* Edit Course Modal */}
            {selectedCourse && (
                <EditCourseModal
                    visible={editModalVisible}
                    onClose={() => setEditModalVisible(false)}
                    course={selectedCourse}
                    onSave={handleSaveCourse}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 20,
        paddingTop: 80,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    backButton: {
        padding: 8,
        borderRadius: 8,
    },
    backButtonText: {
        fontSize: 20,
        color: Colors.primary,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        flex: 1,
        marginLeft: 10,
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: 10,
        marginLeft: 10,
        borderRadius: 8,
    },
    itemsContainer: {
        flex: 1,
    },
    addButton: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        backgroundColor: Colors.primary,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    addButtonText: {
        fontSize: 30,
        color: Colors.white,
    },
});

export default SingleCourseScreen;

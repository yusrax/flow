import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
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

const CourseDetailScreen = ({ route }) => {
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
    
    // Filter out completed tasks
    const incompleteTasks = tasks.filter(task => !task.completed);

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
            `Are you sure you want to delete "${selectedCourse?.name}" and its tasks? This action cannot be undone.`,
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

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <FontAwesome name="arrow-left" size={20} color={Colors.primary} />
            </TouchableOpacity>

            <View style={styles.titleContainer}>
                <Text style={styles.title}>{selectedCourse?.name || 'Course'}</Text>
                {selectedCourse?.description && (
                    <Text style={styles.description}>{selectedCourse.description}</Text>
                )}
            </View>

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
    );

    return (
        <SafeAreaView style={styles.container}>
            {renderHeader()}
            <ScrollView style={styles.scrollContainer}>
                <View style={styles.contentContainer}>
                    <TaskList
                        tasks={incompleteTasks}
                        onCompleteTask={editTaskForm.handleDeleteTask}
                        onOpenTaskDetails={editTaskForm.openTaskDetails}
                    />
                </View>
            </ScrollView>

            {/* Modals */}
            {selectedTask && (
                <TaskDetailModal
                    modalVisible={modals.taskDetailModalVisible}
                    setModalVisible={modals.setTaskDetailModalVisible}
                    courses={courses}
                    editTaskForm={editTaskForm}
                />
            )}

            <CreateTaskModal
                modalVisible={modals.addTaskModalVisible}
                setModalVisible={modals.setAddTaskModalVisible}
                courses={courses}
                addTaskForm={addTaskForm}
            />

            {selectedCourse && (
                <EditCourseModal
                    visible={editModalVisible}
                    onClose={() => setEditModalVisible(false)}
                    course={selectedCourse}
                    onSave={handleSaveCourse}
                />
            )}

            {/* Add Task Button */}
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
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: Colors.background,
    },
    backButton: {
        padding: 8,
    },
    titleContainer: {
        flex: 1,
        marginLeft: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    description: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: 8,
        marginLeft: 8,
    },
    scrollContainer: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
    },
    addButton: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    addButtonText: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default CourseDetailScreen; 
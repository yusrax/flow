import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Modal,
    TextInput,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useCourses from '../../hooks/useCourses'; //  import the hook
import Colors from '../../theme/colors'; //  optional if you have colors.js

const CoursesScreen = ({ navigation }) => {
    //  Use the custom hook for courses
    const { courses, coursesLoading, addCourse, fetchCourses } = useCourses();

    //  Local state only for the modal and form fields
    const [modalVisible, setModalVisible] = useState(false);
    const [newCourseName, setNewCourseName] = useState('');
    const [description, setDescription] = useState('');

    const handleAddCourse = async () => {
        if (!newCourseName.trim()) return;

        try {
            await addCourse({
                name: newCourseName,
                description: description,
                color: Colors.primary,
                emoji: '📚',
            });

            setModalVisible(false);
            setNewCourseName('');
            setDescription('');
        } catch (error) {
            console.error('Error adding course:', error);
        }
    };

    const renderCourseCard = ({ item }) => (
        <TouchableOpacity
            style={styles.cardWrapper}
            onPress={() =>
                navigation.navigate('CourseDetailScreen', {
                    courseId: item.id,
                    courseName: item.name,
                })
            }
        >
            <View style={[styles.priorityStripe, { backgroundColor: item.color || Colors.primary }]} />
            <View style={styles.courseCard}>
                <View style={styles.itemsContainer}>
                    <View style={styles.itemLeft}>
                        <View style={[styles.courseEmoji, { backgroundColor: item.color || Colors.primary }]}>
                            <Text style={styles.emojiText}>{item.emoji}</Text>
                        </View>
                        <View style={styles.courseInfo}>
                            <Text style={styles.courseName} numberOfLines={1}>
                                {item.name}
                            </Text>
                            <View style={styles.taskCountContainer}>
                                <FontAwesome name="tasks" size={12} color={Colors.textSecondary} />
                                <Text style={styles.taskCountText}>
                                    {item.taskCount || 0} {item.taskCount === 1 ? 'task' : 'tasks'}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <FontAwesome name="chevron-right" size={16} color={Colors.textSecondary} />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Courses</Text>
            </View>

            <FlatList
                data={courses}
                keyExtractor={(item) => item.id}
                renderItem={renderCourseCard}
                refreshing={coursesLoading}
                onRefresh={fetchCourses}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={!coursesLoading && (
                    <View style={styles.emptyContainer}>
                        <FontAwesome name="book" size={40} color={Colors.textSecondary} />
                        <Text style={styles.emptyMessage}>No courses yet. Add one!</Text>
                    </View>
                )}
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => setModalVisible(true)}
            >
                <FontAwesome name="plus" size={24} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Add Course Modal */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Add New Course</Text>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={styles.closeButton}
                            >
                                <FontAwesome name="times" size={20} color={Colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        <TextInput
                            placeholder="Course Name"
                            value={newCourseName}
                            onChangeText={setNewCourseName}
                            style={styles.input}
                            placeholderTextColor={Colors.textSecondary}
                        />

                        <TextInput
                            placeholder="Description (optional)"
                            value={description}
                            onChangeText={setDescription}
                            style={[styles.input, styles.textArea]}
                            multiline
                            numberOfLines={3}
                            placeholderTextColor={Colors.textSecondary}
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={styles.cancelButton}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.saveButton,
                                    !newCourseName.trim() && styles.disabledButton
                                ]}
                                onPress={handleAddCourse}
                                disabled={!newCourseName.trim()}
                            >
                                <Text style={styles.saveButtonText}>Add Course</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default CoursesScreen;

// Keep your styles clean and academic-friendly!
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.background,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 80,
    },
    cardWrapper: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    priorityStripe: {
        width: 15,
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    courseCard: {
        flex: 1,
        backgroundColor: Colors.cardBackground,
        padding: 15,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    itemsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    courseEmoji: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    emojiText: {
        fontSize: 18,
    },
    courseInfo: {
        flex: 1,
    },
    courseName: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    taskCountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    taskCountText: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 4,
    },
    addButton: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        backgroundColor: Colors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 6,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    modalContainer: {
        backgroundColor: Colors.cardBackground,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 30,
        maxHeight: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    closeButton: {
        padding: 8,
    },
    input: {
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        marginBottom: 15,
        backgroundColor: Colors.background,
        color: Colors.textPrimary,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    saveButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginLeft: 10,
    },
    disabledButton: {
        backgroundColor: Colors.disabled,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    cancelButton: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    emptyMessage: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginTop: 16,
        fontStyle: 'italic',
    },
});


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../theme/colors';

const CourseSelector = ({ courses, selectedCourse, onSelectCourse }) => {
    const [modalVisible, setModalVisible] = useState(false);
    
    // Add "None" as the first option
    const formattedCourses = [
        { id: 'none', name: 'None', emoji: '❌' },
        ...courses
    ];

    const handleSelectCourse = (course) => {
        if (course.id === 'none') {
            onSelectCourse(null);
        } else {
            onSelectCourse(course);
        }
        setModalVisible(false);
    };

    const renderCourseItem = ({ item }) => (
        <TouchableOpacity 
            style={[
                styles.courseItem,
                selectedCourse?.id === item.id && styles.selectedCourseItem
            ]}
            onPress={() => handleSelectCourse(item)}
        >
            <Text style={[
                styles.courseText,
                selectedCourse?.id === item.id && styles.selectedCourseText
            ]}>
                {item.emoji} {item.name}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Course</Text>
            <TouchableOpacity 
                style={styles.selector}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.selectorText}>
                    {selectedCourse 
                        ? `${selectedCourse.emoji} ${selectedCourse.name}` 
                        : '🎓 No Course Selected'}
                </Text>
                <FontAwesome name="chevron-down" size={16} color={Colors.textSecondary} />
            </TouchableOpacity>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Course</Text>
                            <TouchableOpacity 
                                onPress={() => setModalVisible(false)}
                                style={styles.closeButton}
                            >
                                <FontAwesome name="times" size={20} color={Colors.textPrimary} />
                            </TouchableOpacity>
                        </View>
                        
                        <FlatList
                            data={formattedCourses}
                            renderItem={renderCourseItem}
                            keyExtractor={item => item.id}
                            style={styles.courseList}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
    },
    label: {
        fontWeight: '500',
        marginBottom: 4,
        fontSize: 15,
    },
    selector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        backgroundColor: Colors.cardBackground,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 10,
    },
    selectorText: {
        fontSize: 15,
        color: Colors.textPrimary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Colors.background,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: '70%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    closeButton: {
        padding: 5,
    },
    courseList: {
        maxHeight: 400,
    },
    courseItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    selectedCourseItem: {
        backgroundColor: Colors.primary + '20',
    },
    courseText: {
        fontSize: 16,
        color: Colors.textPrimary,
    },
    selectedCourseText: {
        fontWeight: 'bold',
        color: Colors.primary,
    },
});

export default CourseSelector;



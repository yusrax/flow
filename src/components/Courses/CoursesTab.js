import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Colors from '../../theme/colors';

const CoursesTab = ({ courses }) => {
    console.log('Courses received:', courses);

    if (!courses || courses.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                    No courses yet. Tap ＋ to add one!
                </Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.scrollContent}>
            {courses.map((course) => (
                <View key={course.id} style={styles.courseCard}>
                    <Text style={styles.courseName}>
                        {course.emoji} {course.name}
                    </Text>
                </View>
            ))}
        </ScrollView>
    );
};

export default CoursesTab;

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1, // ✅ Full height
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    emptyText: {
        color: 'black',
        fontSize: 18,
    },
    scrollContent: {
        flexGrow: 1, // ✅ important for ScrollView to fill
        backgroundColor: Colors.background,
        padding: 20,
    },
    courseCard: {
        backgroundColor: 'lightgray',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
    },
    courseName: {
        fontSize: 18,
        color: 'black',
    },
});


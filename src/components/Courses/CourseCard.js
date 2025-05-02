import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Colors from '../../theme/colors';

const CourseCard = ({ course, onPress }) => {
    return (
        <TouchableOpacity onPress={() => onPress(course)} style={styles.cardWrapper}>
            <View style={[styles.colorStripe, { backgroundColor: course.color || Colors.secondary }]} />

            <View style={styles.courseCard}>
                <View style={styles.itemsContainer}>
                    <Text style={styles.courseName} numberOfLines={1}>
                        {course.emoji} {course.name}
                    </Text>
                </View>

                {course.description ? (
                    <Text style={styles.courseDescription} numberOfLines={2}>
                        {course.description}
                    </Text>
                ) : null}
            </View>
        </TouchableOpacity>
    );
};

export default CourseCard;

// same styles you already wrote ⬇️

const styles = StyleSheet.create({
    cardWrapper: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    colorStripe: {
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
        alignItems: 'center',
        marginBottom: 5,
    },
    courseName: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.textPrimary,
        flexShrink: 1,
    },
    courseDescription: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 4,
        marginLeft: 20,
    },
});

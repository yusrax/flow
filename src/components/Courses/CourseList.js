import React from 'react';
import { ScrollView, View } from 'react-native';
import CourseCard from './CourseCard';

const CourseList = ({ courses, onPressCourse }) => {
    return (
        <ScrollView style={{ marginTop: 30 }}>
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    course={course}
                    onPress={onPressCourse}
                />
            ))}
        </ScrollView>
    );
};

export default CourseList;

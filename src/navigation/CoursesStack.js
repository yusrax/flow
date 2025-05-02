import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CoursesScreen from '../screens/Courses/CoursesScreen';
import CourseDetailScreen from '../screens/Courses/CourseDetailScreen';

const Stack = createStackNavigator();

const CoursesStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false, // Hide the header for all screens
            }}
        >
            <Stack.Screen
                name="CoursesScreen"
                component={CoursesScreen}
            />
            <Stack.Screen
                name="CourseDetailScreen"
                component={CourseDetailScreen}
                options={({ route }) => ({
                    title: route.params.courseName || 'Course Details', // Dynamic title from params
                })}
            />
        </Stack.Navigator>
    );
};

export default CoursesStack;

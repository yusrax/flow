import { useState, useEffect } from 'react';
import { listenToCourses, addCourse as addCourseService, updateCourse as updateCourseService, deleteCourse as deleteCourseService } from '../services/courseService';

const useCourses = () => {
    const [courses, setCourses] = useState([]);
    const [coursesLoading, setCoursesLoading] = useState(true);
    const [error, setError] = useState(null);


    const [newCourseName, setNewCourseName] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        setCoursesLoading(true);
        const unsubscribe = listenToCourses(
            (snapshotCourses) => {
                // Ensure each course has a taskCount property
                const coursesWithTaskCount = snapshotCourses.map(course => ({
                    ...course,
                    taskCount: course.taskCount || 0
                }));
                setCourses(coursesWithTaskCount || []);
                setCoursesLoading(false);
            },
            (err) => {
                console.error('Error listening to courses:', err);
                setError(err);
                setCoursesLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const addCourse = async () => {
        if (!newCourseName.trim()) return;

        try {
            await addCourseService({
                name: newCourseName,
                description,
                color: '#4F8EF7', // or Colors.primary if you import it
                emoji: '📚',
            });

            // Reset form after adding
            setNewCourseName('');
            setDescription('');
        } catch (error) {
            console.error('Error adding course:', error);
            setError(error);
        }
    };

    const updateCourse = async (courseId, updatedData) => {
        try {
            await updateCourseService(courseId, updatedData);
        } catch (error) {
            console.error('Error updating course:', error);
            setError(error);
        }
    };

    const deleteCourse = async (courseId) => {
        try {
            await deleteCourseService(courseId);
        } catch (error) {
            console.error('Error deleting course:', error);
            setError(error);
        }
    };

    return {
        courses,
        coursesLoading,
        error,
        newCourseName,
        setNewCourseName,
        description,
        setDescription,
        addCourse,
        updateCourse,
        deleteCourse,
    };
};

export default useCourses;

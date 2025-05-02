// src/services/courseService.js
import { db, getUserId, userSubCollection, userSubDoc, timestamp } from '../../firebase';
import { addDoc, updateDoc, deleteDoc, getDocs, query, orderBy, where, collection } from '@react-native-firebase/firestore';

// Helpers
const getCoursesCollectionRef = (userId) => userSubCollection(userId, 'courses');
const getCourseDocRef = (userId, courseId) => userSubDoc(userId, 'courses', courseId);
const getTasksCollectionRef = (userId) => userSubCollection(userId, 'tasks');

// Get task count for a specific course
export const getTaskCountForCourse = async (userId, courseId) => {
    try {
        const tasksRef = getTasksCollectionRef(userId);
        const q = query(
            tasksRef,
            where('courseId', '==', courseId),
            where('isCompleted', '==', false)
        );
        const snapshot = await getDocs(q);
        return snapshot.size;
    } catch (error) {
        console.error('Error getting task count for course:', error);
        return 0;
    }
};

// Get task counts for all courses
export const getTaskCountsForAllCourses = async (userId) => {
    try {
        const tasksRef = getTasksCollectionRef(userId);
        const q = query(tasksRef, where('isCompleted', '==', false));
        const snapshot = await getDocs(q);
        
        const taskCounts = {};
        snapshot.docs.forEach(doc => {
            const task = doc.data();
            if (task.courseId) {
                taskCounts[task.courseId] = (taskCounts[task.courseId] || 0) + 1;
            }
        });
        
        return taskCounts;
    } catch (error) {
        console.error('Error getting task counts for all courses:', error);
        return {};
    }
};

export const listenToCourses = (onSuccess, onError) => {
    const userId = getUserId(); // ✅ make sure you have the userId
    
    // First, get all courses
    const coursesUnsubscribe = userSubCollection(userId, 'courses')
        .orderBy('createdAt', 'desc')
        .onSnapshot(
            async (snapshot) => {
                const courses = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                
                // Then, get task counts for all courses
                const taskCounts = await getTaskCountsForAllCourses(userId);
                
                // Add task counts to courses
                const coursesWithTaskCounts = courses.map(course => ({
                    ...course,
                    taskCount: taskCounts[course.id] || 0
                }));
                
                onSuccess(coursesWithTaskCounts);
            },
            (error) => {
                console.error('listenToCourses error:', error);
                if (onError) onError(error);
            }
        );
    
    // Also listen for changes in tasks to update course task counts
    const tasksUnsubscribe = userSubCollection(userId, 'tasks')
        .onSnapshot(
            async () => {
                // When tasks change, recalculate task counts for all courses
                const taskCounts = await getTaskCountsForAllCourses(userId);
                
                // Get current courses
                const coursesSnapshot = await getDocs(userSubCollection(userId, 'courses'));
                const courses = coursesSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                
                // Update courses with new task counts
                const coursesWithTaskCounts = courses.map(course => ({
                    ...course,
                    taskCount: taskCounts[course.id] || 0
                }));
                
                onSuccess(coursesWithTaskCounts);
            },
            (error) => {
                console.error('listenToTasks error in listenToCourses:', error);
            }
        );
    
    // Return a function that unsubscribes from both listeners
    return () => {
        coursesUnsubscribe();
        tasksUnsubscribe();
    };
};

// Add a new course
export const addCourse = async ({ name, description, color, emoji }) => {
    try {
        const userId = getUserId();
        const newCourse = {
            name: name.trim(),
            description: description?.trim() || '',
            color: color || '#4F8EF7',
            emoji: emoji || '📚',
            createdAt: timestamp(),
            taskCount: 0, // Initialize task count
        };

        const docRef = await addDoc(getCoursesCollectionRef(userId), newCourse);

        console.log('Course added with ID:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error adding course:', error);
        throw error;
    }
};

// Update a course
export const updateCourse = async (courseId, updatedData) => {
    try {
        const userId = getUserId();
        const courseDoc = getCourseDocRef(userId, courseId);
        await updateDoc(courseDoc, updatedData);

        console.log('Course updated:', courseId);
    } catch (error) {
        console.error('Error updating course:', error);
        throw error;
    }
};

// Get all courses
export const getCourses = async () => {
    try {
        const userId = getUserId();
        const q = query(getCoursesCollectionRef(userId), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        
        const courses = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));
        
        // Get task counts for all courses
        const taskCounts = await getTaskCountsForAllCourses(userId);
        
        // Add task counts to courses
        const coursesWithTaskCounts = courses.map(course => ({
            ...course,
            taskCount: taskCounts[course.id] || 0
        }));
        
        return coursesWithTaskCounts;
    } catch (error) {
        console.error('Error getting courses:', error);
        throw error;
    }
};

// Delete a course
export const deleteCourse = async (courseId) => {
    try {
        const userId = getUserId();
        const courseDoc = getCourseDocRef(userId, courseId);
        
        // First, delete all tasks associated with this course
        const tasksRef = getTasksCollectionRef(userId);
        const tasksQuery = query(
            tasksRef,
            where('courseId', '==', courseId)
        );
        
        const tasksSnapshot = await getDocs(tasksQuery);
        const deletePromises = tasksSnapshot.docs.map(taskDoc => 
            deleteDoc(taskDoc.ref)
        );
        
        // Wait for all tasks to be deleted
        await Promise.all(deletePromises);
        
        // Then delete the course
        await deleteDoc(courseDoc);
        console.log('Course and associated tasks deleted successfully');
    } catch (error) {
        console.error('Error deleting course:', error);
        throw error;
    }
};

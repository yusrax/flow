import {
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    onSnapshot,
    query,
    where,
    orderBy,
    getDoc
} from '@react-native-firebase/firestore';

import { db, getUserId, userSubCollection, userSubDoc, timestamp } from '../../firebase';

// Modular-friendly query for tasks collection
const tasksRef = () => userSubCollection(getUserId(), 'tasks');

// Add a new task
export const addTask = async ({
                                  title,
                                  description,
                                  dueDate,
                                  courseId = null,
                                  priority = 'medium',
                                  reminderTime = null,
                                  reminderStyle = null,
                                  reminderInterval = null,
                              }) => {
    try {
        const newTask = {
            title,
            description,
            dueDate,
            courseId,
            priority,
            isCompleted: false,
            reminderTime,
            reminderStyle,
            reminderInterval,
            createdAt: timestamp(),
        };

        const taskRef = await addDoc(tasksRef(), newTask);
        console.log('Task added:', taskRef.id);

        // Update course task count if a course is specified
        if (courseId) {
            try {
                const userId = getUserId();
                const courseDoc = userSubDoc(userId, 'courses', courseId);

                // Get current task count for this course
                const tasksRef = userSubCollection(userId, 'tasks');
                const q = query(
                    tasksRef,
                    where('courseId', '==', courseId),
                    where('isCompleted', '==', false)
                );
                const snapshot = await getDocs(q);
                const taskCount = snapshot.size;

                // Update the course with the new task count
                await updateDoc(courseDoc, { taskCount });
                console.log(`Updated course ${courseId} task count to ${taskCount}`);
            } catch (error) {
                console.error('Error updating course task count:', error);
                // Don't throw here, as the task was already added successfully
            }
        }

        return taskRef;
    } catch (error) {
        console.error('Error adding task:', error);
        throw error;
    }
};

// Add a subtask
export const addSubtask = async (taskId, { title, description = '', dueDate = null }) => {
    try {
        const subtaskRef = userSubCollection(getUserId(), `tasks/${taskId}/subtasks`);
        const subtask = {
            title,
            description,
            dueDate,
            isCompleted: false,
            createdAt: timestamp(),
        };

        await addDoc(subtaskRef, subtask);
        console.log(`Subtask added to task ${taskId}`);
    } catch (error) {
        console.error('Error adding subtask:', error);
        throw error;
    }
};

// Toggle subtask completion
export const toggleSubtaskCompletion = async (taskId, subtaskId, isCompleted) => {
    try {
        const path = `tasks/${taskId}/subtasks/${subtaskId}`;
        console.log('Updating subtask path:', path);

        const subtaskDoc = userSubDoc(getUserId(), `tasks/${taskId}/subtasks`, subtaskId);

        console.log('Subtask Doc:', subtaskDoc?.path || subtaskDoc);

        await updateDoc(subtaskDoc, { isCompleted });

        console.log(`Subtask ${subtaskId} marked ${isCompleted ? 'completed' : 'not completed'}`);
    } catch (error) {
        console.error('Error toggling subtask completion:', error);
        throw error;
    }
};


// Fetch subtasks
export const fetchSubtasks = async (taskId) => {
    try {
        const subtasksRef = userSubCollection(getUserId(), `tasks/${taskId}/subtasks`);

        const q = query(
            subtasksRef,
            where('isCompleted', '==', false),
            orderBy('createdAt', 'asc')
        );

        const snapshot = await getDocs(q, { source: 'server' });
        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error('Error fetching subtasks:', error);
        return [];
    }
};

export const listenToTasks = (callback, courseId = null) => {
    try {
        const baseRef = tasksRef();
        let q = query(baseRef, orderBy('createdAt', 'desc'));

        if (courseId) {
            q = query(baseRef, where('courseId', '==', courseId), orderBy('createdAt', 'desc'));
        }

        let currentTasks = [];
        const unsubscribes = [];

        const unsubscribeTasks = onSnapshot(
            q,
            (snapshot) => {
                if (!snapshot || snapshot.empty) {
                    console.warn('Snapshot empty or broken');
                    currentTasks = [];
                    callback([]);
                    return;
                }

                const tasks = snapshot.docs
                    .map(doc => {
                        const data = doc.data();

                        if (!data) {
                            console.warn(`Skipping empty task document: ${doc.id}`);
                            return null;
                        }

                        const requiredFields = ['title', 'description', 'dueDate', 'priority', 'isCompleted', 'createdAt'];
                        const missingFields = requiredFields.filter(field => !(field in data));

                        if (missingFields.length > 0) {
                            console.error(`Task ${doc.id} is missing fields:`, missingFields);
                        }

                        return {
                            id: doc.id,
                            ...data
                        };
                    })
                    .filter(Boolean); // Remove null/broken documents safely

                if (!Array.isArray(tasks) || tasks.length === 0) {
                    console.warn('No valid tasks found.');
                    currentTasks = [];
                    callback([]);
                    return;
                }

                // Include all tasks, not just active ones
                currentTasks = tasks.map(task => ({
                    ...task,
                    subtasks: [],
                }));

                console.log('[listenToTasks] All tasks loaded:', currentTasks);

                callback([...currentTasks]); // Always send fresh copy of array

                //  Clear previous subtasks listeners
                unsubscribes.forEach(unsub => unsub());
                unsubscribes.length = 0;

                // Only set up subtask listeners for active tasks
                const activeTasks = tasks.filter(task => !task.isCompleted);
                activeTasks.forEach((task) => {
                    const unsubSubtasks = listenToSubtasks(task.id, (subtasks) => {
                        console.log('[listenToSubtasks] Subtasks updated for task', task.title, subtasks);

                        if (!Array.isArray(currentTasks) || currentTasks.length === 0) {
                            console.warn('currentTasks empty when updating subtasks.');
                            return;
                        }

                        // 🛠 Update the subtasks in the currentTasks list
                        currentTasks = currentTasks.map(t =>
                            t.id === task.id ? { ...t, subtasks } : t
                        );

                        callback([...currentTasks]); //
                    });

                    unsubscribes.push(unsubSubtasks);
                });
            },
            (error) => {
                console.error('Error listening to tasks:', error);
            }
        );

        return () => {
            unsubscribeTasks();
            unsubscribes.forEach(unsub => unsub());
        };
    } catch (error) {
        console.error('Error setting up task listener:', error);
    }
};

export const listenToSubtasks = (taskId, callback) => {
    const subtasksRef = userSubCollection(getUserId(), `tasks/${taskId}/subtasks`);
    const q = query(subtasksRef, where('isCompleted', '==', false), orderBy('createdAt', 'asc'));

    const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
            if (!snapshot) {
                console.warn(`Subtasks snapshot for task ${taskId} is broken or empty`);
                callback([]);
                return;
            }

            const subtasks = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
            }));

            callback(subtasks);
        },
        (error) => {
            console.error(`Error listening to subtasks for task ${taskId}:`, error);
        }
    );

    return unsubscribe; // Return unsubscribe so parent can clean it up
};



// Update task
export const updateTask = async (taskId, updatedData) => {
    try {
        const taskDoc = userSubDoc(getUserId(), 'tasks', taskId);

        // Get the current task data to check if it's being marked as completed
        const currentTask = await getDoc(taskDoc);
        const currentData = currentTask.data();

        // If the task is being marked as completed and has a courseId
        if (updatedData.isCompleted && currentData.courseId) {
            try {
                const userId = getUserId();
                const courseDoc = userSubDoc(userId, 'courses', currentData.courseId);

                // Get current task count for this course
                const tasksRef = userSubCollection(userId, 'tasks');
                const q = query(
                    tasksRef,
                    where('courseId', '==', currentData.courseId),
                    where('isCompleted', '==', false)
                );
                const snapshot = await getDocs(q);

                // Calculate the new task count
                // If the task was already completed, don't subtract 1
                // If the task is being marked as completed now, subtract 1
                const wasCompleted = currentData.isCompleted;
                const taskCount = wasCompleted ? snapshot.size : snapshot.size - 1;

                // Update the course with the new task count
                await updateDoc(courseDoc, { taskCount });
                console.log(`Updated course ${currentData.courseId} task count to ${taskCount}`);
            } catch (error) {
                console.error('Error updating course task count:', error);
                // Don't throw here, as we still want to update the task
            }
        }

        // Update the task
        await updateDoc(taskDoc, updatedData);
        console.log('Task updated');
    } catch (error) {
        console.error('Error updating task:', error);
        throw error;
    }
};

// Delete task
export const deleteTask = async (taskId) => {
    try {
        const taskDoc = userSubDoc(getUserId(), 'tasks', taskId);
        await deleteDoc(taskDoc);
        console.log('Task deleted');
    } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
    }
};

// Delete subtask
export const deleteSubtask = async (taskId, subtaskId) => {
    try {
        const subtaskDoc = userSubDoc(getUserId(), `tasks/${taskId}/subtasks`, subtaskId);
        await deleteDoc(subtaskDoc);
        console.log(`Deleted subtask ${subtaskId}`);
    } catch (error) {
        console.error('Error deleting subtask:', error);
    }
};

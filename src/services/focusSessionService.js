// src/services/focusSessionService.js
import { db, getUserId, userSubCollection, timestamp } from '../../firebase';
import { addDoc, getDocs, query, orderBy, where } from '@react-native-firebase/firestore';

// Helpers
const focusSessionsRef = () => userSubCollection(getUserId(), 'focusSessions');

// Save a focus session
export const saveFocusSession = async (sessionData) => {
    try {
        await addDoc(focusSessionsRef(), {
            ...sessionData,
            completedAt: timestamp(),
        });
        console.log('Focus session saved!');
    } catch (error) {
        console.error('Error saving focus session:', error);
    }
};

// Fetch all focus sessions
export const fetchFocusSessions = async () => {
    try {
        const q = query(focusSessionsRef(), orderBy('completedAt', 'desc'));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error('Error fetching focus sessions:', error);
        return [];
    }
};

// Fetch focus sessions by task
export const fetchFocusSessionsByTask = async (taskId) => {
    try {
        const q = query(
            focusSessionsRef(),
            where('taskId', '==', taskId),
            orderBy('completedAt', 'desc')
        );
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error('Error fetching focus sessions for task:', error);
        return [];
    }
};

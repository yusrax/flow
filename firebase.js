// src/firebase.js

import { getAuth } from '@react-native-firebase/auth';
import { getFirestore, collection, doc, serverTimestamp } from '@react-native-firebase/firestore';

// Auth instance
export const auth = getAuth();

// Firestore instance
export const db = getFirestore();

// Server timestamp helper
export const timestamp = serverTimestamp;

// Get current authenticated user
export const getCurrentUser = () => {
    const user = auth.currentUser;
    if (!user) throw new Error('User not authenticated');
    return user;
};

// Get current user ID
export const getUserId = () => {
    return getCurrentUser().uid;
};

// Reusable Firestore collection and doc helpers
export const usersCollection = collection(db, 'users');
export const userDoc = (userId) => doc(usersCollection, userId);
export const userSubCollection = (userId, subPath) => collection(db, `users/${userId}/${subPath}`);
export const userSubDoc = (userId, subPath, docId) => doc(db, `users/${userId}/${subPath}/${docId}`);

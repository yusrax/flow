// src/services/userService.js
import { db, getUserId, usersCollection, userDoc, timestamp } from '../../firebase';
import { setDoc, getDoc, updateDoc, deleteDoc } from '@react-native-firebase/firestore';

// Create user profile
export const createUserProfile = async ({ name, email }) => {
    try {
        const userId = getUserId();
        const userProfile = {
            uid: userId,
            name,
            email,
            createdAt: timestamp(),
        };

        await setDoc(userDoc(userId), userProfile);
        console.log('User profile created');
    } catch (error) {
        console.error('Error creating user profile:', error);
        throw error;
    }
};

// Get user profile
export const getUserProfile = async () => {
    try {
        const docSnap = await getDoc(userDoc(getUserId()));
        if (docSnap.exists) {
            return docSnap.data();
        } else {
            throw new Error('User profile does not exist');
        }
    } catch (error) {
        console.error('Error fetching user profile:', error);
        throw error;
    }
};

// Update user profile
export const updateUserProfile = async (updatedData) => {
    try {
        await updateDoc(userDoc(getUserId()), updatedData);
        console.log('User profile updated');
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};

// Delete user profile
export const deleteUserProfile = async () => {
    try {
        await deleteDoc(userDoc(getUserId()));
        console.log('User profile deleted');
    } catch (error) {
        console.error('Error deleting user profile:', error);
        throw error;
    }
};

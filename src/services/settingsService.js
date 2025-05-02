// src/services/settingsService.js
import { db, getUserId, userSubCollection } from '../../firebase';
import { setDoc, doc } from '@react-native-firebase/firestore';

// Save reminder settings
export const saveReminderSettings = async (settings) => {
    try {
        const settingsDoc = doc(userSubCollection(getUserId(), 'settings'), 'reminders');
        await setDoc(settingsDoc, settings);
        console.log('Reminder settings saved successfully!');
    } catch (error) {
        console.error('Error saving reminder settings:', error);
    }
};

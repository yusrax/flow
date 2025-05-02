import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Profile from '../screens/Profile/Profile';
import ReminderSettingsScreen from '../screens/Profile/ReminderSettingsScreen';

const Stack = createStackNavigator();

const ProfileStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="ProfileScreen" component={Profile} options={{ headerShown: false }} />
            <Stack.Screen name="ReminderSettingsScreen" component={ReminderSettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
};

export default ProfileStack;

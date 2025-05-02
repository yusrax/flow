// src/screens/ReminderPreferencesScreen.js

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { getUserProfile, updateUserProfile } from '../../services/userService';
import Colors from '../../theme/colors';

const reminderStyles = [
    { id: 'motivational', title: '💪 Motivational', description: 'Encouraging reminders to boost your energy and focus.' },
    { id: 'gentle', title: '🌸 Gentle', description: 'Kind and soothing reminders to stay on track without pressure.' },
    { id: 'funny', title: '😂 Funny', description: 'Light-hearted reminders to make you smile while you work.' },
    { id: 'strict', title: '🚨 Strict', description: 'Firm reminders to keep you seriously focused and accountable.' },
];

const ReminderSettingsScreen = ({ navigation }) => {
    const [selectedStyle, setSelectedStyle] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await getUserProfile();
                if (profile?.reminderStyle) {
                    setSelectedStyle(profile.reminderStyle);
                }
            } catch (error) {
                console.error('Error loading reminder style:', error);
            }
        };
        fetchProfile();
    }, []);

    const handleSave = async () => {
        try {
            await updateUserProfile({ reminderStyle: selectedStyle });
            Alert.alert('Success', 'Reminder style updated!');
            navigation.goBack(); // ✅ Go back after saving
        } catch (error) {
            console.error('Error saving reminder style:', error);
            Alert.alert('Error', 'Could not save reminder style.');
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Choose your Reminder Style</Text>

            {reminderStyles.map((style) => (
                <TouchableOpacity
                    key={style.id}
                    style={[
                        styles.card,
                        selectedStyle === style.id && styles.selectedCard,
                    ]}
                    onPress={() => setSelectedStyle(style.id)}
                >
                    <Text style={[
                        styles.cardTitle,
                        selectedStyle === style.id && styles.selectedCardTitle
                    ]}>
                        {style.title}
                    </Text>
                    <Text style={[
                        styles.cardDescription,
                        selectedStyle === style.id && styles.selectedCardDescription
                    ]}>
                        {style.description}
                    </Text>
                </TouchableOpacity>
            ))}

            <TouchableOpacity
                style={[styles.saveButton, !selectedStyle && styles.disabledButton]}
                onPress={handleSave}
                disabled={!selectedStyle}
            >
                <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default ReminderSettingsScreen;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 80,
        backgroundColor: Colors.background,
        flexGrow: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: Colors.textPrimary,
    },
    card: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    selectedCard: {
        borderColor: Colors.primary,
        backgroundColor: Colors.info,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: Colors.textPrimary,
    },
    selectedCardTitle: {
        color: Colors.textPrimary,
    },
    cardDescription: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    selectedCardDescription: {
        color: Colors.textPrimary,
    },
    saveButton: {
        marginTop: 30,
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    disabledButton: {
        backgroundColor: Colors.disabled,
        opacity: 0.7,
    },
    saveButtonText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
});

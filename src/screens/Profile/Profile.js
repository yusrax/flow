import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch } from 'react-native';
import { auth } from '../../../firebase';
import { getUserProfile, updateUserProfile } from '../../services/userService';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import EditProfileModal from '../../components/Profile/EditProfileModal';
import ChangePasswordModal from '../../components/Profile/ChangePasswordModal';
import Colors from '../../theme/colors';

const Profile = ({ navigation }) => {
    const [user, setUser] = useState(null);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await getUserProfile();
                if (profile?.themePreference === 'dark') {
                    setIsDarkMode(true);
                }
                setUser(profile);
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };
        fetchProfile();
    }, []);

    const toggleTheme = async () => {
        try {
            const newTheme = isDarkMode ? 'light' : 'dark';
            setIsDarkMode((prev) => !prev);
            await updateUserProfile({ themePreference: newTheme });
            console.log('Theme updated to:', newTheme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    };

    const handleLogout = () => {
        auth.signOut().then(() => console.log('Logged out')).catch(console.error);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {/* Profile Info */}
            <View style={styles.profileInfo}>
                <Text style={styles.name}>{user?.name || 'No name set'}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Settings */}
            <View style={styles.settingsSection}>
                <Text style={styles.sectionTitle}>Settings</Text>

                <SettingItem title="Edit Profile" icon="user" onPress={() => setEditModalVisible(true)} />
                <SettingItem title="Change Password" icon="lock" onPress={() => setChangePasswordModalVisible(true)} />
                <SettingItem title="Reminder Preferences" icon="bell" onPress={() => navigation.navigate('ReminderSettingsScreen')} />

                {/* 🌙 Dark Mode Toggle */}
                <View style={styles.settingItem}>
                    <FontAwesome name="moon-o" size={20} color={Colors.primary} style={{ marginRight: 15 }} />
                    <Text style={styles.settingText}>Dark Mode</Text>
                    <View style={{ flex: 1 }} />
                    <Switch
                        value={isDarkMode}
                        onValueChange={toggleTheme}
                        thumbColor={isDarkMode ? Colors.primary : Colors.disabled}
                        trackColor={{ false: Colors.border, true: Colors.primary }}
                    />
                </View>

                <SettingItem title="Log Out" icon="sign-out" danger onPress={handleLogout} />
            </View>

            {/* Modals */}
            {user && (
                <EditProfileModal
                    visible={editModalVisible}
                    onClose={() => setEditModalVisible(false)}
                    user={user}
                    onSave={(updatedData) => {
                        updateUserProfile(updatedData);
                        setUser((prev) => ({ ...prev, ...updatedData }));
                    }}
                />
            )}
            {user && (
                <ChangePasswordModal
                    visible={changePasswordModalVisible}
                    onClose={() => setChangePasswordModalVisible(false)}
                />
            )}
        </ScrollView>
    );
};

export default Profile;

const SettingItem = ({ title, icon, onPress, danger }) => (
    <TouchableOpacity
        style={[styles.settingItem, danger && styles.dangerItem]}
        onPress={onPress}
    >
        <FontAwesome
            name={icon}
            size={20}
            color={danger ? Colors.error : Colors.primary}
            style={{ marginRight: 15 }}
        />
        <Text style={[styles.settingText, danger && styles.dangerText]}>
            {title}
        </Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 80,
        justifyContent: 'center',
        backgroundColor: Colors.background,
        flexGrow: 1,
    },
    profileInfo: {
        alignItems: 'center',
        marginBottom: 30,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.textPrimary,
        marginBottom: 5,
    },
    email: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 30,
    },
    settingsSection: {
        paddingHorizontal: 10,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
        color: Colors.textPrimary,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    settingText: {
        fontSize: 18,
        color: Colors.textPrimary,
    },
    dangerItem: {
        borderBottomColor: Colors.error,
    },
    dangerText: {
        color: Colors.error,
    },
});

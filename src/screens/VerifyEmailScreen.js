import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import {auth} from '../../firebase';
import Colors from '../theme/colors';


const VerifyEmailScreen = ({ navigation }) => {
    const [isSending, setIsSending] = useState(false);
    const [user, setUser] = useState(auth.currentUser);

    useEffect(() => {
        // Start auto-checking every 5 seconds
        const intervalId = setInterval(async () => {
            try {
                // Get a fresh reference to the current user
                const currentUser = auth.currentUser;
                if (!currentUser) {
                    clearInterval(intervalId);
                    navigation.navigate('Login');
                    return;
                }

                // Reload the user data to get the latest verification status
                await currentUser.reload();
                
                // Get the fresh user data after reload
                const refreshedUser = auth.currentUser;
                
                if (refreshedUser?.emailVerified) {
                    clearInterval(intervalId);
                    Alert.alert('Email Verified!', 'You can now log in.');
                    await auth.signOut();
                    navigation.navigate('Login');
                }
            } catch (error) {
                console.error('Error checking verification status:', error);
            }
        }, 5000);

        // Clean up the interval when component unmounts
        return () => clearInterval(intervalId);
    }, [navigation]);

    const handleResendEmail = async () => {
        if (!user) return;

        setIsSending(true);

        try {
            await user.sendEmailVerification();
            Alert.alert('Verification Email Sent', 'Please check your inbox.');
        } catch (error) {
            console.error('Error resending verification:', error);
            Alert.alert('Error', 'Failed to send verification email.');
        }

        setIsSending(false);
    };

    const handleManualCheck = async () => {
        try {
            // Get a fresh reference to the current user
            const currentUser = auth.currentUser;
            if (!currentUser) {
                navigation.navigate('Login');
                return;
            }

            // Reload the user data
            await currentUser.reload();
            
            // Get the fresh user data after reload
            const refreshedUser = auth.currentUser;

            if (refreshedUser?.emailVerified) {
                Alert.alert('Email Verified!', 'You can now log in.');
                await auth.signOut();
                navigation.navigate('Login');
            } else {
                Alert.alert('Not Verified Yet', 'Please verify your email and try again.');
            }
        } catch (error) {
            console.error('Error checking verification:', error);
            Alert.alert('Error', 'Failed to check verification status.');
        }
    };

    const handleCancel = async () => {
        await auth.signOut();
        navigation.navigate('Login');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Verify Your Email</Text>
            <Text style={styles.subtitle}>
                A verification link has been sent to:
            </Text>
            <Text style={styles.email}>{user?.email}</Text>

            <TouchableOpacity
                style={[styles.button, isSending && styles.buttonDisabled]}
                onPress={handleResendEmail}
                disabled={isSending}
            >
                <Text style={styles.buttonText}>
                    {isSending ? 'Sending...' : 'Resend Verification Email'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={handleManualCheck}
            >
                <Text style={styles.buttonText}>I Have Verified</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.buttonOutline]}
                onPress={handleCancel}
            >
                <Text style={styles.buttonOutlineText}>Cancel & Go Back</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: Colors.background,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 10,
    },
    email: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 40,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: 'center',
    },
    buttonText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    buttonDisabled: {
        backgroundColor: Colors.disabled,
    },
    buttonOutline: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    buttonOutlineText: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
});


export default VerifyEmailScreen;

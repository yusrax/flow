import React, { useState } from 'react';
import {
    Text,
    StyleSheet,
    View,
    KeyboardAvoidingView,
    TextInput,
    TouchableOpacity,
    Alert,
    Platform
} from 'react-native';
import { auth } from '../../firebase';
import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithCredential,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getFriendlyErrorMessage } from '../utils/firebaseErrorHandler';
import Colors from '../theme/colors';

const Login = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleGoogleSignIn = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const signInResponse = await GoogleSignin.signIn();
            const { idToken } = signInResponse.data;
            const googleCredential = GoogleAuthProvider.credential(idToken);
            await signInWithCredential(auth, googleCredential);
            Alert.alert('Success', 'Signed in with Google!');
        } catch (error) {
            console.error(error);
            Alert.alert('Google Sign-In Error', error.message);
        }
    };

    const handleLogin = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            if (!user.emailVerified) {
                Alert.alert('Email not verified', 'Please verify your email before logging in.');
                await auth.signOut();
                return;
            }

            Alert.alert('Success', 'Logged in!');
        } catch (error) {
            const message = getFriendlyErrorMessage(error);
            Alert.alert('Login Failed', message);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Text style={styles.heading}>Log In</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="Email"
                    placeholderTextColor={Colors.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <TextInput
                    placeholder="Password"
                    placeholderTextColor={Colors.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    style={styles.input}
                    secureTextEntry
                />
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={handleLogin} style={styles.button}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Signup')}
                    style={[styles.button, styles.outlineButton]}
                >
                    <Text style={styles.outlineButtonText}>Create Account</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleGoogleSignIn} style={[styles.button, styles.outlineButton]}>
                    <Text style={styles.outlineButtonText}>Sign in with Google</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 40,
    },
    inputContainer: {
        width: '100%',
    },
    input: {
        backgroundColor: Colors.cardBackground,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        fontSize: 16,
        marginBottom: 15,
        color: Colors.textPrimary,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 20,
        gap: 12,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: Colors.textOnPrimary,
        fontWeight: '600',
        fontSize: 16,
    },
    outlineButton: {
        backgroundColor: Colors.cardBackground,
        borderColor: Colors.primary,
        borderWidth: 1.5,
    },
    outlineButtonText: {
        color: Colors.primary,
        fontWeight: '600',
        fontSize: 16,
    },
});

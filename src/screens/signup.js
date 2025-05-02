import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    StyleSheet,
    Platform,
} from 'react-native';

import { useRegisterForm } from '../hooks/useRegisterForm';
import Colors from '../theme/colors';

const Register = ({ navigation }) => {
    const {
        name,
        setName,
        email,
        setEmail,
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
        nameError,
        emailError,
        passwordError,
        confirmPasswordError,
        submitError,
        isFormValid,
        handleRegister,
    } = useRegisterForm(navigation);

    return (
        <View
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Text style={styles.title}>Create an Account</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="Name"
                    placeholderTextColor={Colors.textSecondary}
                    value={name}
                    onChangeText={setName}
                    style={[styles.input, nameError && styles.inputError]}
                />
                {nameError && <Text style={styles.errorText}>{nameError}</Text>}

                <TextInput
                    placeholder="Email"
                    placeholderTextColor={Colors.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    style={[styles.input, emailError && styles.inputError]}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                {emailError && <Text style={styles.errorText}>{emailError}</Text>}

                <TextInput
                    placeholder="Password"
                    placeholderTextColor={Colors.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    style={[styles.input, passwordError && styles.inputError]}
                    secureTextEntry
                />
                {passwordError && <Text style={styles.errorText}>{passwordError}</Text>}

                <TextInput
                    placeholder="Confirm Password"
                    placeholderTextColor={Colors.textSecondary}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    style={[styles.input, confirmPasswordError && styles.inputError]}
                    secureTextEntry
                />
                {confirmPasswordError && <Text style={styles.errorText}>{confirmPasswordError}</Text>}
            </View>

            {submitError && <Text style={styles.errorText}>{submitError}</Text>}

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    onPress={handleRegister}
                    disabled={!isFormValid}
                    style={[styles.button, !isFormValid && styles.disabledButton]}
                >
                    <Text style={styles.buttonText}>Register</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}
                    style={[styles.button, styles.outlineButton]}
                >
                    <Text style={styles.outlineButtonText}>Already have an account?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Register;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 30,
    },
    inputContainer: {
        width: '100%',
    },
    input: {
        backgroundColor: Colors.cardBackground,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        fontSize: 16,
        color: Colors.textPrimary,
        marginBottom: 10,
    },
    inputError: {
        borderColor: Colors.error,
    },
    errorText: {
        color: Colors.error,
        fontSize: 14,
        marginBottom: 8,
        marginLeft: 5,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 30,
        gap: 14,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.5,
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

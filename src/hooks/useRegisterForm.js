import { useState, useEffect } from 'react';
import { createUserWithEmailAndPassword, sendEmailVerification } from '@react-native-firebase/auth';
import { auth } from '../../firebase';
import { createUserProfile } from '../services/userService';
import { getFriendlyErrorMessage } from '../utils/firebaseErrorHandler';
import { Alert } from 'react-native';

export const useRegisterForm = (navigation) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [submitError, setSubmitError] = useState('');

    // Validation Functions
    const validateName = (name) => name.trim().length > 0;

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => password.length >= 6;

    //  Real-time validations
    useEffect(() => {
        setNameError(name === '' ? '' : validateName(name) ? '' : 'Name is required.');
    }, [name]);

    useEffect(() => {
        setEmailError(email === '' ? '' : validateEmail(email) ? '' : 'Please enter a valid email address.');
    }, [email]);

    useEffect(() => {
        setPasswordError(password === '' ? '' : validatePassword(password) ? '' : 'Password must be at least 6 characters.');
    }, [password]);

    useEffect(() => {
        setConfirmPasswordError(confirmPassword === '' ? '' : password === confirmPassword ? '' : 'Passwords do not match.');
    }, [confirmPassword, password]);

    const isFormValid = validateName(name) && validateEmail(email) && validatePassword(password) && password === confirmPassword;

    const handleRegister = async () => {
        if (!isFormValid) return;

        try {
            // Create the user (this signs them in automatically)
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Send verification email
            await sendEmailVerification(userCredential.user);

            // Create user profile in Firestore
            await createUserProfile({ name, email });

            navigation.replace('VerifyEmail');
        } catch (error) {
            const message = getFriendlyErrorMessage(error);
            setSubmitError(message);
        }
    };


    return {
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
    };
};

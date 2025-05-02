// Example Firebase error mapper
export const getFriendlyErrorMessage = (error) => {
    if (!error) return 'An unknown error occurred. Please try again.';

    // You can log the raw error for debugging
    console.log('DEBUG [ErrorHandler]:', error);

    // Firebase Auth error codes
    switch (error.code) {
        case 'auth/invalid-credential':
            return 'Invalid Credentials';
        case 'auth/email-already-in-use':
            return 'This email is already in use.';
        case 'auth/invalid-email':
            return 'The email address is invalid.';
        case 'auth/user-not-found':
            return 'No user found with these credentials.';
        case 'auth/wrong-password':
            return 'Incorrect password.';
        case 'auth/network-request-failed':
            return 'Network error. Please check your internet connection.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Try again later.';
        case 'auth/popup-closed-by-user':
            return 'The sign-in popup was closed before completing the sign-in.';
        case 'auth/internal-error':
            return 'An internal error occurred. Please try again.';
        default:
            return 'Something went wrong. Please try again.';
    }
};

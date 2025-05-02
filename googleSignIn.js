import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
    webClientId: '688819866074-e4ppj4qs1nousnia1d9ah0560doqavt7.apps.googleusercontent.com', // Web Client ID for Firebase
    iosClientId: '688819866074-e14mltdj7rlqim12a711e7iot9c5s5a0.apps.googleusercontent.com', // iOS Client ID for native login flow
    scopes: ['profile', 'email'],
    offlineAccess: true, // optional but recommended
    forceCodeForRefreshToken: true, // optional (try enabling if offlineAccess is true)
});

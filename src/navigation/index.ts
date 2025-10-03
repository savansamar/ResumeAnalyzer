import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Initialize Google Sign-In
export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com', // From plist
    webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com', // Optional: needed for server verification
    offlineAccess: true, // to get refresh token if needed
    scopes: ['profile', 'email'],
  });
};

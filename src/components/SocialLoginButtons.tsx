import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
// import AppleAuthentication from '@invertase/react-native-apple-authentication';
// import axios from 'axios';

GoogleSignin.configure({ webClientId: 'YOUR_GOOGLE_CLIENT_ID' });

const SocialLoginButtons = ({ 
    // navigation 
}: any) => {
  const handleGoogleLogin = async () => {
    // try {
    // //   const userInfo = await GoogleSignin.signIn();
    // //   const res = await axios.post('http://localhost:5000/auth/google', {
    // //     token: userInfo.idToken,
    // //   });
    // //   navigation.replace('Dashboard');
    // } catch (err) {
    //   console.log(err);
    // }
    try {
      await GoogleSignin.hasPlayServices(); // iOS skips this but safe to include
      // const userInfo = await GoogleSignin.signIn();
      // const idToken = userInfo?.idToken;

      // Send token to backend
      // const user = await loginWithGoogle(idToken);
      // return user; // backend returns your user model
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('User cancelled the login');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Signin in progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log('Play services not available or outdated');
      } else {
        console.error(error);
      }
      // return null;
    }
  };

  const handleAppleLogin = async () => {
    if (Platform.OS !== 'ios') return;
    try {
    //   const credential = await AppleAuthentication.signInAsync({
    //     requestedScopes: ['EMAIL', 'FULL_NAME'],
    //   });
    //   const res = await axios.post('http://localhost:5000/auth/apple', {
    //     token: credential.identityToken,
    //   });
    //   navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleGoogleLogin}>
        <Text style={styles.text}>Continue with Google</Text>
      </TouchableOpacity>
      {Platform.OS === 'ios' && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#000' }]}
          onPress={handleAppleLogin}
        >
          <Text style={styles.text}>Continue with Apple</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', marginVertical: 10 },
  button: {
    backgroundColor: '#4285F4',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  text: { color: '#fff', fontWeight: 'bold' },
});

export default SocialLoginButtons;

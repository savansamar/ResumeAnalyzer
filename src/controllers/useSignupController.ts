import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  signupUser,
  loginWithGoogle,
  loginWithApple,
} from '@/services/api/auth';
import { Alert } from 'react-native';

export const useSignupController = (navigation: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const signup = async () => {
    if (!email || !password) return Alert.alert('Enter email and password');
    setLoading(true);
    try {
      const res = await signupUser(email, password);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const googleSignup = async (token: string) => {
    setLoading(true);
    try {
      const res = await loginWithGoogle(token);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Google signup failed');
    } finally {
      setLoading(false);
    }
  };

  const appleSignup = async (token: string) => {
    setLoading(true);
    try {
      const res = await loginWithApple(token);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Apple signup failed');
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    signup,
    googleSignup,
    appleSignup,
  };
};

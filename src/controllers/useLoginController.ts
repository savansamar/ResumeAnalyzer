import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  loginUser,
  loginWithGoogle,
  loginWithApple,
} from '@/services/api/auth';
import { Alert } from 'react-native';

export const useLoginController = (navigation: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) return Alert.alert('Enter email and password');
    setLoading(true);
    try {
      const res = await loginUser(email, password);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async (token: string) => {
    setLoading(true);
    try {
      const res = await loginWithGoogle(token);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const appleLogin = async (token: string) => {
    setLoading(true);
    try {
      const res = await loginWithApple(token);
      await AsyncStorage.setItem('token', res.token ?? '');
      navigation.replace('Dashboard');
    } catch (err) {
      console.log(err);
      Alert.alert('Apple login failed');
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
    login,
    googleLogin,
    appleLogin,
  };
};

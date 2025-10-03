import { User } from '@/models/UserModel';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const loginUser = async (
  email: string,
  password: string,
): Promise<User> => {
  const res = await axios.post(`${API_URL}/login`, { email, password });
  return res.data;
};

export const signupUser = async (
  email: string,
  password: string,
): Promise<User> => {
  const res = await axios.post(`${API_URL}/signup`, { email, password });
  return res.data;
};

export const loginWithGoogle = async (token: string): Promise<User> => {
  const res = await axios.post(`${API_URL}/auth/google`, { token });
  return res.data;
};

export const loginWithApple = async (token: string): Promise<User> => {
  const res = await axios.post(`${API_URL}/auth/apple`, { token });
  return res.data;
};

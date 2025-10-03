import { ColorSchemeName } from 'react-native';

export const lightColors = {
  background: '#ffffff',
  text: '#000000',
  primary: '#007AFF',
  card: '#f5f5f5',
  border: '#dcdcdc',
};

export const darkColors = {
  background: '#000000',
  text: '#ffffff',
  primary: '#0A84FF',
  card: '#121212',
  border: '#272727',
};

export const Colors = (scheme: ColorSchemeName) =>
  scheme === 'dark' ? darkColors : lightColors;

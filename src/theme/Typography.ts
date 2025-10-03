import { TextStyle } from 'react-native';

type TypographyStyle = TextStyle;
type Typography = { [key: string]: TypographyStyle }; 

export const Typography: Typography = {
  h1: { fontSize: 28, fontWeight: '700' },
  h2: { fontSize: 24, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  small: { fontSize: 12, fontWeight: '400' },
};

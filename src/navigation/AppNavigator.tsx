import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NotesScreen } from '@screens/notes/NotesScreen';
import { NoteDetailScreen } from '@screens/notes/NoteDetailScreen';

export type RootStackParamList = {
  Notes: undefined;
  NoteDetail: { noteId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => (
  <Stack.Navigator initialRouteName="Notes">
    <Stack.Screen name="Notes" component={NotesScreen} />
    <Stack.Screen name="NoteDetail" component={NoteDetailScreen} />
  </Stack.Navigator>
);

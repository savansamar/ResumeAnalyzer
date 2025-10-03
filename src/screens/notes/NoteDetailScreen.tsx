import React from 'react';
import { View, Text, Button, StyleSheet, useColorScheme } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNotesController } from '@controllers/useNotesController';
import { RootStackParamList } from '@navigation/AppNavigator';
import { Colors } from '@theme/Colors';
import { Typography } from '@theme/Typography';

type DetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'NoteDetail'
>;

export const NoteDetailScreen: React.FC<DetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { noteId } = route.params;
  const { getNoteById, removeNote } = useNotesController();
  const scheme = useColorScheme();
  const theme = Colors(scheme);

  const note = getNoteById(noteId);
  if (!note) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Note not found.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>{note.title}</Text>
      <Text style={[styles.content, { color: theme.text }]}>
        {note.content}
      </Text>
      <Button
        title="Delete Note"
        onPress={() => {
          removeNote(noteId);
          navigation.goBack();
        }}
        color={theme.primary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { ...Typography.h1 },
  content: { ...Typography.body, marginVertical: 12 },
});

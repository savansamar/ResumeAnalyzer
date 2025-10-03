import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { Note } from '@models/Note';
import { Colors } from '@theme/Colors';
import { Typography } from '@theme/Typography';

interface NoteItemProps {
  note: Note;
  onPress: () => void;
}

export const NoteItem = React.memo(({ note, onPress }: NoteItemProps) => {
  const scheme = useColorScheme();
  const theme = Colors(scheme);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.itemContainer, { backgroundColor: theme.card }]}
    >
      <Text style={[styles.title, { color: theme.text }]}>{note.title}</Text>
      <Text style={[styles.content, { color: theme.text }]}>
        {note.content}
      </Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  itemContainer: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  title: { ...Typography.h2  },
  content: { ...Typography.body, marginTop: 4 },
});

import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, useColorScheme } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNotesController } from '@controllers/useNotesController';
import { NoteItem } from '@components/NoteItem';
import { RootStackParamList } from '@navigation/AppNavigator';
import { Colors } from '@theme/Colors';

type NotesScreenProps = NativeStackScreenProps<RootStackParamList, 'Notes'>;

export const NotesScreen: React.FC<NotesScreenProps> = ({ navigation }) => {
  const { notes } = useNotesController();
  const scheme = useColorScheme();
  const theme = Colors(scheme);

  const renderItem = useCallback(
    ({ item }:any) => (
      <NoteItem
        note={item}
        onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
      />
    ),
    [navigation],
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={notes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        removeClippedSubviews
        initialNumToRender={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

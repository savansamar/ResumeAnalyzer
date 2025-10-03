import { useState, useCallback } from 'react';
import { Note } from '@models/Note';

export const useNotesController = () => {
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'First Note', content: 'Content of the first note.' },
    { id: '2', title: 'Second Note', content: 'Content of the second note.' },
    { id: '3', title: 'Third Note', content: 'Content of the third note.' },
  ]);

  const addNote = useCallback((title: string, content: string) => {
    setNotes(prev => [
      ...prev,
      { id: (prev.length + 1).toString(), title, content },
    ]);
  }, []);

  const removeNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }, []);

  const getNoteById = useCallback(
    (id: string) => {
      return notes.find(note => note.id === id);
    },
    [notes],
  );

  return {
    notes,
    addNote,
    removeNote,
    getNoteById,
  };
};

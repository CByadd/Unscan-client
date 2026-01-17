import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

type Note = {
  id: string;
  text: string;
  createdAt: string;
};

export default function TabTwoScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState('');

  const addNote = () => {
    if (!text.trim()) return;

    setNotes([
      {
        id: Date.now().toString(),
        text,
        createdAt: new Date().toLocaleString(),
      },
      ...notes,
    ]);
    setText('');
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F5F5F5', dark: '#1E1E1E' }}
      headerImage={
        <IconSymbol
          size={260}
          name="note.text"
          color="#9E9E9E"
          style={styles.headerIcon}
        />
      }>

      {/* Title */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{ fontFamily: Fonts.rounded }}>
          Notes
        </ThemedText>
      </ThemedView>

      {/* Input */}
      <ThemedView style={styles.inputCard}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Write a new note..."
          placeholderTextColor="#999"
          multiline
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={addNote}>
          <ThemedText style={styles.addText}>Save</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Notes List */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <ThemedView style={styles.noteCard}>
            <ThemedText style={styles.noteText}>{item.text}</ThemedText>
            <ThemedView style={styles.noteFooter}>
              <ThemedText style={styles.date}>{item.createdAt}</ThemedText>
              <TouchableOpacity onPress={() => deleteNote(item.id)}>
                <IconSymbol name="trash" size={18} color="#ff3b30" />
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        )}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIcon: {
    position: 'absolute',
    bottom: -70,
    left: -30,
  },
  titleContainer: {
    marginBottom: 16,
  },
  inputCard: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
    gap: 12,
  },
  input: {
    minHeight: 80,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  addButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#007AFF',
  },
  addText: {
    color: '#fff',
    fontSize: 14,
  },
  noteCard: {
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  noteText: {
    fontSize: 16,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
    opacity: 0.6,
  },
});


import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Switch, useWindowDimensions } from 'react-native';
import { useThemeContext } from '../utils/ThemeContext';
import { useRouter } from 'expo-router';

const MOCK_NOTES = [
  { id: '1', title: 'Cyberpunk Ideation', content: 'Design neon interface with glowing borders. Needs more glassmorphism.', date: 'May 12, 2026' },
  { id: '2', title: 'Groceries', content: 'Milk\nEggs\nBread\nEnergy drinks', date: 'May 11, 2026' },
  { id: '3', title: 'Meeting Notes', content: 'Discuss the implementation of React Native UI for the new project.', date: 'May 10, 2026' },
  { id: '4', title: 'React Native Study', content: 'useWindowDimensions, useColorScheme, KeyboardAvoidingView.', date: 'May 09, 2026' },
  { id: '5', title: 'Project Euler', content: 'Solve the first 10 problems in Python.', date: 'May 08, 2026' },
];

export default function NotesListScreen() {
  const { isDark, toggleTheme } = useThemeContext();
  const { width } = useWindowDimensions();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');

  // Neon theme configuration
  const theme = {
    bg: isDark ? '#050505' : '#FFFFFF',
    surface: isDark ? '#111111' : '#FAFAFA',
    text: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#AAAAAA' : '#666666',
    border: isDark ? '#222222' : '#E0E0E0',
    neonAccent: isDark ? '#FF00FF' : '#00E5FF', // Neon Magenta for Dark, Neon Cyan for Light
    neonGlow: isDark ? 'rgba(255, 0, 255, 0.4)' : 'rgba(0, 229, 255, 0.4)',
  };

  const filteredNotes = MOCK_NOTES.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const numColumns = width > 768 ? 2 : 1;

  const renderNote = ({ item }: { item: typeof MOCK_NOTES[0] }) => (
    <Pressable 
      style={({ pressed }) => StyleSheet.compose(
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          flex: 1,
          ...(pressed && { 
            borderColor: theme.neonAccent,
            shadowColor: theme.neonAccent,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 10,
          })
        }
      )}
      onPress={() => router.push({ pathname: '/editor', params: { id: item.id, title: item.title, content: item.content } })}
    >
      <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={1}>{item.title}</Text>
      <Text style={[styles.cardPreview, { color: theme.textSecondary }]} numberOfLines={2}>{item.content}</Text>
      <Text style={[styles.cardDate, { color: theme.neonAccent }]}>{item.date}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text, textShadowColor: theme.neonGlow, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 8 }]}>Notes</Text>
        <View style={styles.themeToggle}>
          <Text style={{ color: theme.textSecondary, marginRight: 8, fontWeight: '600' }}>{isDark ? 'Dark' : 'Light'}</Text>
          <Switch 
            value={isDark} 
            onValueChange={toggleTheme} 
            trackColor={{ false: '#E0E0E0', true: '#222222' }}
            thumbColor={theme.neonAccent}
          />
        </View>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, { 
            backgroundColor: theme.surface, 
            color: theme.text,
            borderColor: theme.border,
            shadowColor: theme.neonAccent,
          }]}
          placeholder="Search notes..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        key={numColumns} 
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={renderNote}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
      />

      <Pressable 
        style={({ pressed }) => StyleSheet.compose(
          styles.fab,
          { 
            backgroundColor: theme.neonAccent,
            shadowColor: theme.neonAccent,
            transform: [{ scale: pressed ? 0.9 : 1 }]
          }
        )}
        onPress={() => router.push('/editor')}
      >
        <Text style={[styles.fabText, { color: isDark ? '#FFFFFF' : '#000000' }]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 1,
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    height: 54,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    margin: 6,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  cardPreview: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  cardDate: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 'auto',
    letterSpacing: 0.5,
  },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  fabText: {
    fontSize: 32,
    fontWeight: '300',
    marginTop: -4,
  }
});

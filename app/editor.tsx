import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, KeyboardAvoidingView, Platform, ImageBackground, useWindowDimensions, ScrollView } from 'react-native';
import { useThemeContext } from '../utils/ThemeContext';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function NoteEditorScreen() {
  const { isDark } = useThemeContext();
  const { width } = useWindowDimensions();
  const router = useRouter();
  const params = useLocalSearchParams();

  const [title, setTitle] = useState(typeof params.title === 'string' ? params.title : '');
  const [content, setContent] = useState(typeof params.content === 'string' ? params.content : '');

  const theme = {
    bg: isDark ? '#050505' : '#FFFFFF',
    surface: isDark ? '#111111' : '#FAFAFA',
    text: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#AAAAAA' : '#666666',
    border: isDark ? '#222222' : '#E0E0E0',
    neonAccent: isDark ? '#FF00FF' : '#00E5FF',
    neonGlow: isDark ? 'rgba(255, 0, 255, 0.4)' : 'rgba(0, 229, 255, 0.4)',
  };

  const isTablet = width > 768;

  const headerImage = isDark 
    ? 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop'
    : 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2574&auto=format&fit=crop';

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={{ uri: headerImage }}
        style={styles.headerBg}
        imageStyle={{ opacity: 0.6 }}
      >
        <View style={[styles.headerOverlay, { backgroundColor: isDark ? 'rgba(5,5,5,0.7)' : 'rgba(255,255,255,0.7)' }]}>
          <Pressable 
            style={({ pressed }) => StyleSheet.flatten([
              styles.navButton,
              { backgroundColor: theme.surface, borderColor: theme.border },
              pressed && { borderColor: theme.neonAccent, shadowColor: theme.neonAccent, shadowOpacity: 0.8, shadowRadius: 8, shadowOffset: {width: 0, height:0}, elevation: 5 }
            ])}
            onPress={() => router.back()}
          >
            <Text style={{ color: theme.text, fontWeight: '700' }}>Back</Text>
          </Pressable>

          <Pressable 
            style={({ pressed }) => StyleSheet.flatten([
              styles.navButton,
              { backgroundColor: theme.neonAccent, borderColor: theme.neonAccent },
              pressed && { opacity: 0.8, transform: [{scale: 0.95}], shadowColor: theme.neonAccent, shadowOpacity: 0.8, shadowRadius: 10, shadowOffset: {width: 0, height:0}, elevation: 5 }
            ])}
            onPress={() => router.back()}
          >
            <Text style={{ color: isDark ? '#FFFFFF' : '#000000', fontWeight: '800' }}>Save</Text>
          </Pressable>
        </View>
      </ImageBackground>

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={[styles.editorContainer, isTablet && styles.editorContainerTablet]}
      >
        <TextInput
          style={[styles.titleInput, { color: theme.text, borderColor: theme.border }]}
          placeholder="Note Title"
          placeholderTextColor={theme.textSecondary}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.contentInput, { color: theme.text, borderColor: theme.border }]}
          placeholder="Start writing..."
          placeholderTextColor={theme.textSecondary}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBg: {
    height: 140,
    justifyContent: 'flex-end',
  },
  headerOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
    height: '100%',
  },
  navButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  editorContainer: {
    flexGrow: 1,
    padding: 24,
  },
  editorContainerTablet: {
    width: '70%',
    alignSelf: 'center',
  },
  titleInput: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  contentInput: {
    flex: 1,
    minHeight: 300,
    fontSize: 18,
    lineHeight: 28,
  }
});

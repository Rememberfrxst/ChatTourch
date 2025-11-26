import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Image, TextInput, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ChatListItem } from '@/components/ChatListItem';
import { HeaderTitle } from '@/components/HeaderTitle';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/hooks/useTheme';
import { useScreenInsets } from '@/hooks/useScreenInsets';
import { Spacing, Typography, BorderRadius } from '@/constants/theme';
import { Chat } from '@/types';

export default function ChatsListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { chats, contacts, isLoading, markChatAsRead } = useData();
  const { user } = useAuth();
  const { theme } = useTheme();
  const { paddingTop, paddingBottom } = useScreenInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: () => <HeaderTitle title="ChatVerse" />,
      headerRight: () => (
        <Pressable
          onPress={() => setShowSearch(!showSearch)}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Feather name="search" size={22} color={theme.primary} />
        </Pressable>
      ),
      headerStyle: {
        backgroundColor: theme.backgroundRoot,
      },
    });
  }, [navigation, theme, showSearch]);

  if (!user) {
    return (
      <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
        <View style={styles.emptyContainer}>
          <ThemedText>Please log in to view your chats</ThemedText>
        </View>
      </ThemedView>
    );
  }

  const filteredChats = chats.filter(chat => {
    if (!searchQuery) return true;
    const contact = contacts.find(c => c.id === chat.contactId);
    return contact?.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleChatPress = async (chat: Chat) => {
    const contact = contacts.find(c => c.id === chat.contactId);
    if (contact) {
      await markChatAsRead(chat.id);
      navigation.navigate('Chat', {
        contactId: contact.id,
        contactName: contact.name,
        contactAvatar: contact.avatar,
      });
    }
  };

  const renderChat = ({ item }: { item: Chat }) => {
    const contact = contacts.find(c => c.id === item.contactId);
    if (!contact) return null;

    return (
      <ChatListItem
        chat={item}
        contact={contact}
        onPress={() => handleChatPress(item)}
      />
    );
  };

  return (
    <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
      {showSearch ? (
        <View style={[styles.searchContainer, { backgroundColor: theme.backgroundDefault }]}>
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search chats..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearchQuery('')}>
              <Feather name="x" size={20} color={theme.textSecondary} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {filteredChats.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require('@/assets/images/empty-chats.png')}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <ThemedText style={styles.emptyTitle}>No chats yet</ThemedText>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Start a conversation by tapping the + button below
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={filteredChats}
          renderItem={renderChat}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerButton: {
    padding: Spacing.sm,
    marginRight: Spacing.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    paddingVertical: Spacing.xs,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.title,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  emptyText: {
    ...Typography.caption,
    textAlign: 'center',
  },
});

import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, TextInput, Pressable, KeyboardAvoidingView, Platform, ActionSheetIOS, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { MessageBubble } from '@/components/MessageBubble';
import { Avatar } from '@/components/Avatar';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Message } from '@/types';
import { ChatsStackParamList } from '@/navigation/ChatsStackNavigator';

type ChatScreenRouteProp = RouteProp<ChatsStackParamList, 'Chat'>;

export default function ChatScreen() {
  const route = useRoute<ChatScreenRouteProp>();
  const navigation = useNavigation();
  const { contactId, contactName, contactAvatar } = route.params;
  const { getMessages, sendMessage, deleteMessage, starMessage, getContactById } = useData();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const flatListRef = useRef<FlatList>(null);

  const contact = getContactById(contactId);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerLeft: () => (
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Feather name="arrow-left" size={24} color={theme.primary} />
        </Pressable>
      ),
      headerTitle: () => (
        <Pressable
          onPress={() => {}}
          style={styles.headerTitleContainer}
        >
          <Avatar source={contactAvatar} size={36} isOnline={contact?.isOnline} />
          <View style={styles.headerTitleText}>
            <ThemedText style={styles.headerName}>{contactName}</ThemedText>
            <ThemedText style={[styles.headerStatus, { color: theme.textSecondary }]}>
              {contact?.isOnline ? 'online' : 'offline'}
            </ThemedText>
          </View>
        </Pressable>
      ),
      headerRight: () => (
        <View style={styles.headerRight}>
          <Pressable
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="video" size={22} color={theme.primary} />
          </Pressable>
          <Pressable
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="phone" size={22} color={theme.primary} />
          </Pressable>
        </View>
      ),
      headerStyle: {
        backgroundColor: theme.backgroundRoot,
      },
    });
  }, [navigation, theme, contact]);

  useEffect(() => {
    loadMessages();
  }, [contactId]);

  const loadMessages = async () => {
    const chatMessages = await getMessages(contactId);
    setMessages(chatMessages);
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await sendMessage(contactId, contactId, inputText.trim());
    setInputText('');
    await loadMessages();
    
    setTimeout(() => {
      flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }, 100);
  };

  const handleImagePick = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await sendMessage(contactId, contactId, 'Photo', result.assets[0].uri);
      await loadMessages();
    }
  };

  const handleMessageLongPress = (message: Message) => {
    setSelectedMessage(message);
    
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Reply', 'Star', 'Delete'],
          destructiveButtonIndex: 3,
          cancelButtonIndex: 0,
        },
        async (buttonIndex) => {
          if (buttonIndex === 1) {
            setInputText(`Reply: ${message.text}\n\n`);
          } else if (buttonIndex === 2) {
            await starMessage(contactId, message.id);
            await loadMessages();
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          } else if (buttonIndex === 3) {
            await deleteMessage(contactId, message.id);
            await loadMessages();
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
        }
      );
    } else {
      Alert.alert(
        'Message Actions',
        'Choose an action',
        [
          { text: 'Reply', onPress: () => setInputText(`Reply: ${message.text}\n\n`) },
          {
            text: 'Star',
            onPress: async () => {
              await starMessage(contactId, message.id);
              await loadMessages();
            },
          },
          {
            text: 'Delete',
            onPress: async () => {
              await deleteMessage(contactId, message.id);
              await loadMessages();
            },
            style: 'destructive',
          },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <MessageBubble
      message={item}
      isSent={item.senderId === 'me'}
      onLongPress={() => handleMessageLongPress(item)}
    />
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ThemedView style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={[...messages].reverse()}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          inverted
          contentContainerStyle={[styles.messagesContainer, { paddingTop: Spacing.md }]}
        />

        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.backgroundRoot,
              paddingBottom: insets.bottom + Spacing.md,
            },
          ]}
        >
          <Pressable
            onPress={handleImagePick}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="image" size={24} color={theme.primary} />
          </Pressable>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundDefault,
                color: theme.text,
              },
            ]}
            placeholder="Type a message..."
            placeholderTextColor={theme.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
          />

          {inputText.trim() ? (
            <Pressable
              onPress={handleSend}
              style={({ pressed }) => [
                styles.sendButton,
                { backgroundColor: theme.primary },
                pressed && { opacity: 0.7 },
              ]}
            >
              <Feather name="send" size={20} color="#FFFFFF" />
            </Pressable>
          ) : null}
        </View>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerButton: {
    padding: Spacing.sm,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  headerTitleText: {
    justifyContent: 'center',
  },
  headerName: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerStatus: {
    fontSize: 12,
  },
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginRight: Spacing.sm,
  },
  messagesContainer: {
    paddingHorizontal: Spacing.xs,
    paddingBottom: Spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  iconButton: {
    padding: Spacing.sm,
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


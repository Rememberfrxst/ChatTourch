import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Contact, Message, Chat, Call } from '@/types';

const KEYS = {
  USER: '@chatverse/user',
  CONTACTS: '@chatverse/contacts',
  MESSAGES: '@chatverse/messages',
  CHATS: '@chatverse/chats',
  CALLS: '@chatverse/calls',
  THEME: '@chatverse/theme',
};

export const storage = {
  async getUser(): Promise<User | null> {
    try {
      const data = await AsyncStorage.getItem(KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async setUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error setting user:', error);
    }
  },

  async clearUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(KEYS.USER);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  },

  async getContacts(): Promise<Contact[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.CONTACTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting contacts:', error);
      return [];
    }
  },

  async setContacts(contacts: Contact[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.CONTACTS, JSON.stringify(contacts));
    } catch (error) {
      console.error('Error setting contacts:', error);
    }
  },

  async getMessages(chatId: string): Promise<Message[]> {
    try {
      const data = await AsyncStorage.getItem(`${KEYS.MESSAGES}_${chatId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting messages:', error);
      return [];
    }
  },

  async setMessages(chatId: string, messages: Message[]): Promise<void> {
    try {
      await AsyncStorage.setItem(`${KEYS.MESSAGES}_${chatId}`, JSON.stringify(messages));
    } catch (error) {
      console.error('Error setting messages:', error);
    }
  },

  async getChats(): Promise<Chat[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.CHATS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting chats:', error);
      return [];
    }
  },

  async setChats(chats: Chat[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.CHATS, JSON.stringify(chats));
    } catch (error) {
      console.error('Error setting chats:', error);
    }
  },

  async getCalls(): Promise<Call[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.CALLS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting calls:', error);
      return [];
    }
  },

  async setCalls(calls: Call[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.CALLS, JSON.stringify(calls));
    } catch (error) {
      console.error('Error setting calls:', error);
    }
  },

  async getTheme(): Promise<'light' | 'dark' | null> {
    try {
      const theme = await AsyncStorage.getItem(KEYS.THEME);
      return theme as 'light' | 'dark' | null;
    } catch (error) {
      console.error('Error getting theme:', error);
      return null;
    }
  },

  async setTheme(theme: 'light' | 'dark'): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.THEME, theme);
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};

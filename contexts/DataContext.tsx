import React, { createContext, useContext, useState, useEffect } from 'react';
import { Contact, Message, Chat, Call } from '@/types';
import { storage } from '@/utils/storage';
import { MOCK_CONTACTS, INITIAL_MESSAGES, INITIAL_CHATS, INITIAL_CALLS } from '@/utils/mockData';

interface DataContextType {
  contacts: Contact[];
  chats: Chat[];
  calls: Call[];
  isLoading: boolean;
  getMessages: (chatId: string) => Promise<Message[]>;
  sendMessage: (chatId: string, contactId: string, text: string, image?: string, replyTo?: string) => Promise<void>;
  updateMessageStatus: (chatId: string, messageId: string, status: 'sent' | 'delivered' | 'read') => Promise<void>;
  deleteMessage: (chatId: string, messageId: string) => Promise<void>;
  starMessage: (chatId: string, messageId: string) => Promise<void>;
  markChatAsRead: (chatId: string) => Promise<void>;
  addCall: (call: Call) => Promise<void>;
  getContactById: (id: string) => Contact | undefined;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [calls, setCalls] = useState<Call[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      let savedContacts = await storage.getContacts();
      if (savedContacts.length === 0) {
        savedContacts = MOCK_CONTACTS;
        await storage.setContacts(savedContacts);
      }
      setContacts(savedContacts);

      let savedChats = await storage.getChats();
      if (savedChats.length === 0) {
        savedChats = INITIAL_CHATS;
        await storage.setChats(savedChats);
        
        for (const chatId in INITIAL_MESSAGES) {
          await storage.setMessages(chatId, INITIAL_MESSAGES[chatId]);
        }
      }
      setChats(savedChats);

      let savedCalls = await storage.getCalls();
      if (savedCalls.length === 0) {
        savedCalls = INITIAL_CALLS;
        await storage.setCalls(savedCalls);
      }
      setCalls(savedCalls);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMessages = async (chatId: string): Promise<Message[]> => {
    return await storage.getMessages(chatId);
  };

  const sendMessage = async (chatId: string, contactId: string, text: string, image?: string, replyTo?: string) => {
    const messages = await storage.getMessages(chatId);
    const newMessage: Message = {
      id: Date.now().toString(),
      chatId,
      senderId: 'me',
      text,
      timestamp: Date.now(),
      status: 'sent',
      image,
      replyTo,
    };
    
    const updatedMessages = [...messages, newMessage];
    await storage.setMessages(chatId, updatedMessages);

    const existingChat = chats.find(c => c.id === chatId);
    if (existingChat) {
      const updatedChats = chats.map(c =>
        c.id === chatId
          ? { ...c, lastMessage: text, lastMessageTime: Date.now() }
          : c
      ).sort((a, b) => b.lastMessageTime - a.lastMessageTime);
      setChats(updatedChats);
      await storage.setChats(updatedChats);
    } else {
      const newChat: Chat = {
        id: chatId,
        contactId,
        lastMessage: text,
        lastMessageTime: Date.now(),
        unreadCount: 0,
      };
      const updatedChats = [newChat, ...chats];
      setChats(updatedChats);
      await storage.setChats(updatedChats);
    }

    setTimeout(async () => {
      await updateMessageStatus(chatId, newMessage.id, 'delivered');
    }, 1000);

    setTimeout(async () => {
      await updateMessageStatus(chatId, newMessage.id, 'read');
    }, 3000);
  };

  const updateMessageStatus = async (chatId: string, messageId: string, status: 'sent' | 'delivered' | 'read') => {
    const messages = await storage.getMessages(chatId);
    const updatedMessages = messages.map(m =>
      m.id === messageId ? { ...m, status } : m
    );
    await storage.setMessages(chatId, updatedMessages);
  };

  const deleteMessage = async (chatId: string, messageId: string) => {
    const messages = await storage.getMessages(chatId);
    const updatedMessages = messages.filter(m => m.id !== messageId);
    await storage.setMessages(chatId, updatedMessages);
  };

  const starMessage = async (chatId: string, messageId: string) => {
    const messages = await storage.getMessages(chatId);
    const updatedMessages = messages.map(m =>
      m.id === messageId ? { ...m, isStarred: !m.isStarred } : m
    );
    await storage.setMessages(chatId, updatedMessages);
  };

  const markChatAsRead = async (chatId: string) => {
    const updatedChats = chats.map(c =>
      c.id === chatId ? { ...c, unreadCount: 0 } : c
    );
    setChats(updatedChats);
    await storage.setChats(updatedChats);
  };

  const addCall = async (call: Call) => {
    const updatedCalls = [call, ...calls];
    setCalls(updatedCalls);
    await storage.setCalls(updatedCalls);
  };

  const getContactById = (id: string): Contact | undefined => {
    return contacts.find(c => c.id === id);
  };

  return (
    <DataContext.Provider
      value={{
        contacts,
        chats,
        calls,
        isLoading,
        getMessages,
        sendMessage,
        updateMessageStatus,
        deleteMessage,
        starMessage,
        markChatAsRead,
        addCall,
        getContactById,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

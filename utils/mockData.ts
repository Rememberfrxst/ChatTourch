import { Contact, Message, Chat, Call } from '@/types';

export const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    phone: '+1 (555) 123-4567',
    avatar: require('@/assets/images/avatars/avatar1.png'),
    status: 'Hey there! I am using ChatVerse',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Mike Johnson',
    phone: '+1 (555) 234-5678',
    avatar: require('@/assets/images/avatars/avatar2.png'),
    status: 'Busy at work',
    isOnline: false,
  },
  {
    id: '3',
    name: 'Emma Wilson',
    phone: '+1 (555) 345-6789',
    avatar: require('@/assets/images/avatars/avatar1.png'),
    status: 'Available',
    isOnline: true,
  },
  {
    id: '4',
    name: 'James Taylor',
    phone: '+1 (555) 456-7890',
    avatar: require('@/assets/images/avatars/avatar2.png'),
    status: 'On vacation',
    isOnline: false,
  },
  {
    id: '5',
    name: 'Olivia Brown',
    phone: '+1 (555) 567-8901',
    avatar: require('@/assets/images/avatars/avatar1.png'),
    status: 'Living my best life',
    isOnline: true,
  },
];

export const INITIAL_MESSAGES: { [chatId: string]: Message[] } = {
  '1': [
    {
      id: '1',
      chatId: '1',
      senderId: '1',
      text: 'Hey! How are you doing?',
      timestamp: Date.now() - 3600000,
      status: 'read',
    },
    {
      id: '2',
      chatId: '1',
      senderId: 'me',
      text: 'I\'m good! Just working on a new project.',
      timestamp: Date.now() - 3000000,
      status: 'read',
    },
    {
      id: '3',
      chatId: '1',
      senderId: '1',
      text: 'That sounds exciting! What kind of project?',
      timestamp: Date.now() - 2400000,
      status: 'read',
    },
    {
      id: '4',
      chatId: '1',
      senderId: 'me',
      text: 'A messaging app called ChatVerse. It has a beautiful cyan design!',
      timestamp: Date.now() - 1800000,
      status: 'read',
    },
    {
      id: '5',
      chatId: '1',
      senderId: '1',
      text: 'Wow, that sounds amazing! Can\'t wait to try it out.',
      timestamp: Date.now() - 600000,
      status: 'read',
    },
  ],
  '3': [
    {
      id: '6',
      chatId: '3',
      senderId: '3',
      text: 'Are we still on for coffee tomorrow?',
      timestamp: Date.now() - 7200000,
      status: 'delivered',
    },
    {
      id: '7',
      chatId: '3',
      senderId: 'me',
      text: 'Yes! See you at 10am at the usual place.',
      timestamp: Date.now() - 3600000,
      status: 'delivered',
    },
    {
      id: '8',
      chatId: '3',
      senderId: '3',
      text: 'Perfect! Looking forward to it.',
      timestamp: Date.now() - 1800000,
      status: 'sent',
    },
  ],
};

export const INITIAL_CHATS: Chat[] = [
  {
    id: '1',
    contactId: '1',
    lastMessage: 'Wow, that sounds amazing! Can\'t wait to try it out.',
    lastMessageTime: Date.now() - 600000,
    unreadCount: 2,
  },
  {
    id: '3',
    contactId: '3',
    lastMessage: 'Perfect! Looking forward to it.',
    lastMessageTime: Date.now() - 1800000,
    unreadCount: 0,
  },
  {
    id: '5',
    contactId: '5',
    lastMessage: 'Thanks for your help!',
    lastMessageTime: Date.now() - 86400000,
    unreadCount: 0,
  },
];

export const INITIAL_CALLS: Call[] = [
  {
    id: '1',
    contactId: '1',
    type: 'video',
    direction: 'incoming',
    timestamp: Date.now() - 3600000,
    duration: 1245,
    isMissed: false,
  },
  {
    id: '2',
    contactId: '3',
    type: 'voice',
    direction: 'outgoing',
    timestamp: Date.now() - 7200000,
    duration: 678,
    isMissed: false,
  },
  {
    id: '3',
    contactId: '2',
    type: 'voice',
    direction: 'incoming',
    timestamp: Date.now() - 14400000,
    duration: 0,
    isMissed: true,
  },
];

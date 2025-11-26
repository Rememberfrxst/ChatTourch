export interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  status: string;
  isOnline: boolean;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  status: string;
  isOnline: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: number;
  status: 'sent' | 'delivered' | 'read';
  image?: string;
  replyTo?: string;
  isStarred?: boolean;
}

export interface Chat {
  id: string;
  contactId: string;
  lastMessage: string;
  lastMessageTime: number;
  unreadCount: number;
  isPinned?: boolean;
}

export interface Call {
  id: string;
  contactId: string;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing';
  timestamp: number;
  duration: number;
  isMissed: boolean;
}

export interface Status {
  id: string;
  userId: string;
  mediaUrl: string;
  caption?: string;
  timestamp: number;
  expiresAt: number;
  views: string[];
}

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Message } from '@/types';
import { Spacing, Typography, Colors } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
  onLongPress: () => void;
}

export function MessageBubble({ message, isSent, onLongPress }: MessageBubbleProps) {
  const { theme } = useTheme();

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const getStatusIcon = () => {
    if (!isSent) return null;
    
    switch (message.status) {
      case 'sent':
        return <Feather name="check" size={14} color={theme.statusSent} />;
      case 'delivered':
        return (
          <View style={styles.doubleCheck}>
            <Feather name="check" size={14} color={theme.statusDelivered} />
            <Feather name="check" size={14} color={theme.statusDelivered} style={styles.secondCheck} />
          </View>
        );
      case 'read':
        return (
          <View style={styles.doubleCheck}>
            <Feather name="check" size={14} color={theme.statusRead} />
            <Feather name="check" size={14} color={theme.statusRead} style={styles.secondCheck} />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <Pressable
      onLongPress={onLongPress}
      style={[
        styles.container,
        isSent ? styles.sentContainer : styles.receivedContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isSent ? theme.messageSent : theme.messageReceived,
          },
        ]}
      >
        {message.isStarred ? (
          <Feather name="star" size={12} color={theme.primary} style={styles.starIcon} />
        ) : null}
        <Text
          style={[
            styles.text,
            { color: isSent ? '#FFFFFF' : theme.text },
          ]}
        >
          {message.text}
        </Text>
        <View style={styles.footer}>
          <Text
            style={[
              styles.time,
              { color: isSent ? 'rgba(255,255,255,0.7)' : theme.textSecondary },
            ]}
          >
            {formatTime(message.timestamp)}
          </Text>
          {getStatusIcon()}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  sentContainer: {
    alignItems: 'flex-end',
  },
  receivedContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.messageBubbleRadius,
    position: 'relative',
  },
  text: {
    ...Typography.body,
    marginBottom: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  time: {
    ...Typography.small,
  },
  doubleCheck: {
    flexDirection: 'row',
    marginLeft: -6,
  },
  secondCheck: {
    marginLeft: -10,
  },
  starIcon: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
  },
});

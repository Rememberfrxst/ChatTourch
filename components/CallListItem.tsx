import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Avatar } from '@/components/Avatar';
import { Contact, Call } from '@/types';
import { Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface CallListItemProps {
  call: Call;
  contact: Contact;
  onPress: () => void;
}

export function CallListItem({ call, contact, onPress }: CallListItemProps) {
  const { theme } = useTheme();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const date = new Date(timestamp);
    
    if (diff < 86400000) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diff < 604800000) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getCallIcon = () => {
    const iconName = call.type === 'video' ? 'video' : 'phone';
    const color = call.isMissed ? '#F44336' : theme.primary;
    return <Feather name={iconName} size={16} color={color} />;
  };

  const getCallDirection = () => {
    if (call.isMissed) return 'Missed';
    return call.direction === 'incoming' ? 'Incoming' : 'Outgoing';
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.backgroundRoot },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Avatar source={contact.avatar} size={50} />
      <View style={styles.content}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
          {contact.name}
        </Text>
        <View style={styles.detailsRow}>
          {getCallIcon()}
          <Text style={[styles.details, { color: call.isMissed ? '#F44336' : theme.textSecondary }]}>
            {getCallDirection()}
          </Text>
          {!call.isMissed ? (
            <>
              <Text style={[styles.details, { color: theme.textSecondary }]}>•</Text>
              <Text style={[styles.details, { color: theme.textSecondary }]}>
                {formatDuration(call.duration)}
              </Text>
            </>
          ) : null}
        </View>
      </View>
      <Text style={[styles.time, { color: theme.textSecondary }]}>
        {formatTime(call.timestamp)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.md,
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  name: {
    ...Typography.body,
    fontWeight: '600',
    marginBottom: Spacing.xs / 2,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  details: {
    ...Typography.caption,
  },
  time: {
    ...Typography.small,
  },
});

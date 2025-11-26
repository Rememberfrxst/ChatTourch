import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { CallListItem } from '@/components/CallListItem';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { useScreenInsets } from '@/hooks/useScreenInsets';
import { Spacing, Typography } from '@/constants/theme';
import { Call } from '@/types';
import * as Haptics from 'expo-haptics';

export default function CallsScreen() {
  const { calls, getContactById } = useData();
  const { theme } = useTheme();
  const { paddingTop, paddingBottom } = useScreenInsets();

  const handleCallPress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const renderCall = ({ item }: { item: Call }) => {
    const contact = getContactById(item.contactId);
    if (!contact) return null;

    return (
      <CallListItem
        call={item}
        contact={contact}
        onPress={handleCallPress}
      />
    );
  };

  return (
    <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
      {calls.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ThemedText style={styles.emptyTitle}>No calls yet</ThemedText>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Your call history will appear here
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={calls}
          renderItem={renderCall}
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
  listContent: {
    paddingBottom: Spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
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

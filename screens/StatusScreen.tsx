import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useScreenInsets } from '@/hooks/useScreenInsets';
import { Spacing, Typography } from '@/constants/theme';

export default function StatusScreen() {
  const { theme } = useTheme();
  const { paddingTop, paddingBottom } = useScreenInsets();

  return (
    <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
      <View style={styles.emptyContainer}>
        <ThemedText style={styles.emptyTitle}>No status updates</ThemedText>
        <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
          Share photos and videos that disappear after 24 hours
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

import React from 'react';
import { View, StyleSheet, Pressable, Switch, Alert, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Avatar } from '@/components/Avatar';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/hooks/useTheme';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useScreenInsets } from '@/hooks/useScreenInsets';
import { Spacing, Typography, BorderRadius } from '@/constants/theme';
import * as Haptics from 'expo-haptics';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { theme, isDark } = useTheme();
  const { colorScheme, setColorScheme } = useColorScheme();
  const { paddingTop, paddingBottom } = useScreenInsets();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            await logout();
          },
        },
      ]
    );
  };

  const handleThemeToggle = async (value: boolean) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setColorScheme(value ? 'dark' : 'light');
  };

  if (!user) {
    return (
      <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
        <View style={styles.emptyContainer}>
          <ThemedText>Please log in to view your profile</ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileSection}>
          <Avatar source={user.avatar} size={100} />
          <ThemedText style={styles.name}>{user.name}</ThemedText>
          <ThemedText style={[styles.status, { color: theme.textSecondary }]}>{user.status}</ThemedText>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            ACCOUNT
          </ThemedText>
          
          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundRoot },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="user" size={20} color={theme.primary} />
            <ThemedText style={styles.settingText}>Name</ThemedText>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
              {user.name}
            </ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundRoot },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="phone" size={20} color={theme.primary} />
            <ThemedText style={styles.settingText}>Phone</ThemedText>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
              {user.phone}
            </ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundRoot },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather name="info" size={20} color={theme.primary} />
            <ThemedText style={styles.settingText}>Status</ThemedText>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]} numberOfLines={1}>
              {user.status}
            </ThemedText>
          </Pressable>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            APPEARANCE
          </ThemedText>
          
          <View style={[styles.settingItem, { backgroundColor: theme.backgroundRoot }]}>
            <Feather name="moon" size={20} color={theme.primary} />
            <ThemedText style={styles.settingText}>Dark Mode</ThemedText>
            <Switch
              value={isDark}
              onValueChange={handleThemeToggle}
              trackColor={{ false: '#E0E0E0', true: theme.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            { backgroundColor: theme.backgroundDefault },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Feather name="log-out" size={20} color="#F44336" />
          <ThemedText style={styles.logoutText}>Logout</ThemedText>
        </Pressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  name: {
    ...Typography.header,
    fontWeight: '700',
    marginTop: Spacing.md,
  },
  status: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  section: {
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  sectionTitle: {
    ...Typography.small,
    fontWeight: '600',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  settingText: {
    ...Typography.body,
    flex: 1,
  },
  settingValue: {
    ...Typography.caption,
    maxWidth: 150,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
    marginTop: Spacing.lg,
  },
  logoutText: {
    ...Typography.body,
    fontWeight: '600',
    color: '#F44336',
  },
});

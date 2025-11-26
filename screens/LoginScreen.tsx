import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Image, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography, BorderRadius } from '@/constants/theme';
import * as Haptics from 'expo-haptics';

const AVATAR_OPTIONS = [
  require('@/assets/images/avatars/avatar1.png'),
  require('@/assets/images/avatars/avatar2.png'),
];

export default function LoginScreen() {
  const { login } = useAuth();
  const { theme } = useTheme();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [step, setStep] = useState(1);

  const handlePhoneSubmit = async () => {
    if (phone.trim().length < 10) {
      return;
    }
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStep(2);
  };

  const handleProfileSubmit = async () => {
    if (name.trim().length < 2) {
      return;
    }
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await login(phone, name, AVATAR_OPTIONS[selectedAvatar]);
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <ThemedText style={styles.title}>Welcome to ChatVerse</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {step === 1 ? 'Enter your phone number to get started' : 'Set up your profile'}
          </ThemedText>
        </View>

        {step === 1 ? (
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <ThemedText style={styles.label}>Phone Number</ThemedText>
              <View style={[styles.inputWrapper, { backgroundColor: theme.backgroundDefault }]}>
                <Feather name="phone" size={20} color={theme.textSecondary} />
                <TextInput
                  style={[styles.input, { color: theme.text }]}
                  placeholder="+1 (555) 123-4567"
                  placeholderTextColor={theme.textSecondary}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  autoFocus
                />
              </View>
            </View>

            <Pressable
              onPress={handlePhoneSubmit}
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: theme.primary },
                pressed && { opacity: 0.7 },
                phone.trim().length < 10 && { opacity: 0.5 },
              ]}
              disabled={phone.trim().length < 10}
            >
              <ThemedText style={styles.buttonText}>Continue</ThemedText>
            </Pressable>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.avatarSection}>
              <ThemedText style={styles.label}>Choose Your Avatar</ThemedText>
              <View style={styles.avatarContainer}>
                {AVATAR_OPTIONS.map((avatar, index) => (
                  <Pressable
                    key={index}
                    onPress={() => {
                      setSelectedAvatar(index);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                    style={({ pressed }) => [
                      styles.avatarOption,
                      selectedAvatar === index && {
                        borderColor: theme.primary,
                        borderWidth: 3,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <Image source={avatar} style={styles.avatarImage} />
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.inputContainer}>
              <ThemedText style={styles.label}>Your Name</ThemedText>
              <View style={[styles.inputWrapper, { backgroundColor: theme.backgroundDefault }]}>
                <Feather name="user" size={20} color={theme.textSecondary} />
                <TextInput
                  style={[styles.input, { color: theme.text }]}
                  placeholder="Enter your name"
                  placeholderTextColor={theme.textSecondary}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  autoFocus
                />
              </View>
            </View>

            <Pressable
              onPress={handleProfileSubmit}
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: theme.primary },
                pressed && { opacity: 0.7 },
                name.trim().length < 2 && { opacity: 0.5 },
              ]}
              disabled={name.trim().length < 2}
            >
              <ThemedText style={styles.buttonText}>Get Started</ThemedText>
            </Pressable>
          </View>
        )}
      </ScreenScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    justifyContent: 'center',
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['3xl'],
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.header,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.caption,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  label: {
    ...Typography.caption,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.md,
    ...Typography.body,
  },
  button: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  buttonText: {
    color: '#FFFFFF',
    ...Typography.body,
    fontWeight: '600',
  },
  avatarSection: {
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  avatarOption: {
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: Spacing.xs,
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
  },
});

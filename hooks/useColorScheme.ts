import { useColorScheme as useRNColorScheme } from "react-native";
import { useState, useEffect } from "react";
import { storage } from "@/utils/storage";

export function useColorScheme() {
  const systemColorScheme = useRNColorScheme();
  const [colorScheme, setColorSchemeState] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    loadColorScheme();
  }, []);

  const loadColorScheme = async () => {
    const savedScheme = await storage.getTheme();
    if (savedScheme) {
      setColorSchemeState(savedScheme);
    } else {
      setColorSchemeState(systemColorScheme === 'dark' ? 'dark' : 'light');
    }
  };

  const setColorScheme = async (scheme: 'light' | 'dark') => {
    setColorSchemeState(scheme);
    await storage.setTheme(scheme);
  };

  return {
    colorScheme: colorScheme || systemColorScheme || 'light',
    setColorScheme,
  };
}

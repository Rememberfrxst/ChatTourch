import { useEffect, useState } from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const systemColorScheme = useRNColorScheme();

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = hasHydrated ? (systemColorScheme || 'light') : 'light';

  const setColorScheme = (scheme: 'light' | 'dark') => {
    console.log('Theme switching not implemented on web');
  };

  return {
    colorScheme,
    setColorScheme,
  };
}

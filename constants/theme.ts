import { Platform } from "react-native";

const tintColorLight = "#00BCD4";
const tintColorDark = "#80DEEA";

export const Colors = {
  light: {
    text: "#212121",
    textSecondary: "#757575",
    buttonText: "#FFFFFF",
    tabIconDefault: "#607D8B",
    tabIconSelected: tintColorLight,
    link: "#00BCD4",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F5F5F5",
    backgroundSecondary: "#ECEFF1",
    backgroundTertiary: "#CFD8DC",
    primary: "#00BCD4",
    primaryDark: "#0097A7",
    primaryLight: "#80DEEA",
    secondary: "#607D8B",
    secondaryDark: "#455A64",
    messageSent: "#00BCD4",
    messageReceived: "#ECEFF1",
    online: "#4CAF50",
    statusSent: "#9E9E9E",
    statusDelivered: "#9E9E9E",
    statusRead: "#00BCD4",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    buttonText: "#FFFFFF",
    tabIconDefault: "#607D8B",
    tabIconSelected: tintColorDark,
    link: "#80DEEA",
    backgroundRoot: "#121212",
    backgroundDefault: "#1E1E1E",
    backgroundSecondary: "#2C2C2C",
    backgroundTertiary: "#3A3A3A",
    primary: "#80DEEA",
    primaryDark: "#00BCD4",
    primaryLight: "#B2EBF2",
    secondary: "#78909C",
    secondaryDark: "#546E7A",
    messageSent: "#00796B",
    messageReceived: "#2C2C2C",
    online: "#66BB6A",
    statusSent: "#9E9E9E",
    statusDelivered: "#9E9E9E",
    statusRead: "#80DEEA",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 40,
  "3xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
  messageBubbleRadius: 20,
  cardRadius: 12,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  header: {
    fontSize: 20,
    fontWeight: "700" as const,
  },
  title: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
};

export const Shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  fab: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 4,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

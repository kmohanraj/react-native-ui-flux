import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useColorScheme, type TextStyle, type ViewStyle } from "react-native";
import { palettes } from "./palettes";
export { palettes };
export type Preset = "classic" | "modern" | "ink";
export type Mode = "light" | "dark" | "system";
export type Labels = {
  loading: string;
  filters: string;
  clear: (label: string) => string;
  showPassword: string;
  hidePassword: string;
  select: string;
  close: string;
  dismiss: string;
  reason: string;
  customReason: string;
  required: string;
  previous: string;
  next: string;
  pageSize: string;
  selectDate: string;
  previousMonth: string;
  nextMonth: string;
};
type Colors = Omit<typeof palettes.classic, "dark" | "modern" | "signature"> & {
  warning: string;
  warningSurface: string;
  danger: string;
  dangerSurface: string;
  success: string;
  successSurface: string;
  overlay: string;
};
const typography = {
  regular: { fontWeight: "400" },
  medium: { fontWeight: "500" },
  semibold: { fontWeight: "600" },
  bold: { fontWeight: "700" },
  heavy: { fontWeight: "800" },
} satisfies Record<string, TextStyle>;
export interface Theme {
  colors: Colors;
  typography: Record<keyof typeof typography, TextStyle>;
  spacing: { page: number; card: number; gap: number; field: number };
  borders: { width: number };
  radius: { card: number; field: number; button: number; sheet: number };
  shadows: { card: ViewStyle["boxShadow"]; toast: ViewStyle["boxShadow"] };
  sizes: { inside: number; standard: number; compact: number; button: number };
  variants: {
    primary: ViewStyle;
    secondary: ViewStyle;
    destructive: ViewStyle;
    card: ViewStyle;
  };
}
export type ThemeOverrides = { [K in keyof Theme]?: Partial<Theme[K]> };
export function createTheme(
  preset: Preset = "classic",
  dark = false,
  overrides: ThemeOverrides = {},
) {
  const palette = palettes[dark ? (`${preset}Dark` as const) : preset];
  const { signature, modern, ...colors } = palette;
  const theme: Theme = {
    colors: {
      ...colors,
      warning: dark ? "#ffda94" : "#9a6200",
      warningSurface: dark ? "#44331b" : "#fff4d9",
      danger: palette.error,
      dangerSurface: dark ? "#482125" : "#fff0ed",
      success: palette.green,
      successSurface: palette.tint,
      overlay: "#12232866",
      ...overrides.colors,
    },
    typography: { ...typography, ...overrides.typography },
    spacing: { page: 20, card: 16, gap: 16, field: 6, ...overrides.spacing },
    borders: { width: 1, ...overrides.borders },
    radius: {
      card: modern || signature ? 16 : 22,
      field: 16,
      button: 14,
      sheet: 28,
      ...overrides.radius,
    },
    shadows: {
      card: modern || signature ? "0 3px 12px rgba(32,43,70,0.06)" : undefined,
      toast: "0px 3px 12px #153d3730",
      ...overrides.shadows,
    },
    sizes: {
      inside: 60,
      standard: 56,
      compact: 48,
      button: 46,
      ...overrides.sizes,
    },
    variants: {
      primary: {},
      secondary: {},
      destructive: {},
      card: {},
      ...overrides.variants,
    },
  };
  return { ...theme, colors: { ...theme.colors, dark, modern, signature } };
}
export const defaultTheme = createTheme();
const Context = createContext(defaultTheme);
const Copy = createContext<Labels | null>(null);
export type ThemeProviderProps = {
  children: ReactNode;
  labels: Labels;
  preset?: Preset;
  mode?: Mode;
  overrides?: ThemeOverrides;
  darkOverrides?: ThemeOverrides;
};
export function ThemeProvider({
  children,
  labels,
  preset = "classic",
  mode = "light",
  overrides,
  darkOverrides,
}: ThemeProviderProps) {
  const scheme = useColorScheme();
  const dark = mode === "system" ? scheme === "dark" : mode === "dark";
  const theme = useMemo(() => {
    const base = createTheme(preset, dark, overrides);
    if (dark && darkOverrides) {
      for (const k of Object.keys(darkOverrides) as (keyof Theme)[])
        Object.assign(base[k], darkOverrides[k]);
    }
    return base;
  }, [preset, dark, overrides, darkOverrides]);
  return (
    <Context.Provider value={theme}>
      <Copy.Provider value={labels}>{children}</Copy.Provider>
    </Context.Provider>
  );
}
export const useTheme = () => useContext(Context);
export const usePalette = () => useTheme().colors;
export function useLabels() {
  const labels = useContext(Copy);
  if (!labels) throw Error("ThemeProvider requires a labels dictionary");
  return labels;
}
export function themedStyles<T>(
  create: (colors: typeof defaultTheme.colors, theme: Theme) => T,
) {
  const sheets = new WeakMap<Theme, T>();
  return function useStyles() {
    const theme = useTheme();
    let sheet = sheets.get(theme);
    if (!sheet) {
      sheet = create(theme.colors, theme);
      sheets.set(theme, sheet);
    }
    return sheet;
  };
}

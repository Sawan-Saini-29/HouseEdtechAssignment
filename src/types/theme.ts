export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  background: string;
  surface: string;
  card: string;
  primary: string;
  accent: string;
  text: string;
  textSecondary: string;
  border: string;
  skeleton: string;
  error: string;
  success: string;
}

export interface AppTheme {
  mode: 'light' | 'dark';
  colors: ThemeColors;
}

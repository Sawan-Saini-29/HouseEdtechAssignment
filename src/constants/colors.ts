import type { ThemeColors } from '@/types';

export const DARK_COLORS: ThemeColors = {
  background: '#0F1014',
  surface: '#16181F',
  card: '#1A1D29',
  primary: '#1F80E0',
  accent: '#F43784',
  text: '#FFFFFF',
  textSecondary: '#8B8D97',
  border: '#2A2D3A',
  skeleton: '#2A2D3A',
  error: '#FF4444',
  success: '#4CAF50',
};

export const LIGHT_COLORS: ThemeColors = {
  background: '#F5F5F7',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  primary: '#1F80E0',
  accent: '#F43784',
  text: '#0F1014',
  textSecondary: '#6B6B6B',
  border: '#E0E0E0',
  skeleton: '#E8E8E8',
  error: '#D32F2F',
  success: '#388E3C',
};

export const GRADIENTS = {
  heroOverlay: ['transparent', 'rgba(15,16,20,0.6)', 'rgba(15,16,20,1)'] as const,
  cardOverlay: ['transparent', 'rgba(0,0,0,0.8)'] as const,
  premium: ['#F43784', '#FF6B35'] as const,
  tabBarDark: ['#1F80E0', '#5B3FD4', '#F43784'] as const,
  tabBarLight: ['#1F80E0', '#3B6FE8', '#6B4FD4'] as const,
  tabActiveDark: ['rgba(255,255,255,0.28)', 'rgba(255,255,255,0.12)'] as const,
  tabActiveLight: ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.75)'] as const,
  tabBarFadeDark: ['transparent', 'rgba(15,16,20,0.85)'] as const,
  tabBarFadeLight: ['transparent', 'rgba(245,245,247,0.9)'] as const,
};

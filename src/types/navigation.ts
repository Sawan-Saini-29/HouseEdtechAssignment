import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { contentId: string };
  CategoryListing: { categoryId: string; categoryTitle: string };
  EditProfile: undefined;
  ManageSubscription: undefined;
  Watchlist: undefined;
  Appearance: undefined;
  Notifications: undefined;
  Downloads: undefined;
  AppLanguage: undefined;
  HelpSupport: undefined;
  PrivacyPolicy: undefined;
};

export type DrawerParamList = {
  MainTabs: undefined;
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Sports: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

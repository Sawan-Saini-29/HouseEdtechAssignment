import { useCallback } from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';

export const useOpenDrawer = () => {
  const navigation = useNavigation();

  return useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);
};

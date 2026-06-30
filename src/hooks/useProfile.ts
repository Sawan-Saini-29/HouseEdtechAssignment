import { useCallback, useEffect, useState } from 'react';
import { fetchUserProfile, fetchProfileMenu } from '@/services/api';
import type { UserProfile, ProfileMenuSection, ApiState } from '@/types';

interface UseProfileReturn {
  profile: ApiState<UserProfile>;
  menu: ApiState<ProfileMenuSection[]>;
  refresh: () => Promise<void>;
}

export const useProfile = (): UseProfileReturn => {
  const [profile, setProfile] = useState<ApiState<UserProfile>>({
    data: null,
    status: 'idle',
    error: null,
  });
  const [menu, setMenu] = useState<ApiState<ProfileMenuSection[]>>({
    data: null,
    status: 'idle',
    error: null,
  });

  const load = useCallback(async () => {
    setProfile((prev) => ({ ...prev, status: 'loading' }));
    setMenu((prev) => ({ ...prev, status: 'loading' }));

    const [profileRes, menuRes] = await Promise.all([
      fetchUserProfile(),
      fetchProfileMenu(),
    ]);

    if (profileRes.success && profileRes.data) {
      setProfile({ data: profileRes.data, status: 'success', error: null });
    } else {
      setProfile({
        data: null,
        status: 'error',
        error: profileRes.error?.message ?? 'Failed to load profile',
      });
    }

    if (menuRes.success && menuRes.data) {
      setMenu({ data: menuRes.data, status: 'success', error: null });
    } else {
      setMenu({
        data: null,
        status: 'error',
        error: menuRes.error?.message ?? 'Failed to load menu',
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { profile, menu, refresh: load };
};

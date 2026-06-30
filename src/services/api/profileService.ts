import type { UserProfile, ProfileMenuSection, FetchOptions, ServiceResponse } from '@/types';
import { simulateNetworkRequest } from './httpClient';
import { MOCK_PROFILE, MOCK_PROFILE_MENU } from '../mock/profileData';

export const fetchUserProfile = async (
  options?: FetchOptions
): Promise<ServiceResponse<UserProfile>> => {
  return simulateNetworkRequest(MOCK_PROFILE, options);
};

export const fetchProfileMenu = async (
  options?: FetchOptions
): Promise<ServiceResponse<ProfileMenuSection[]>> => {
  return simulateNetworkRequest(MOCK_PROFILE_MENU, options);
};

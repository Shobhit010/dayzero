
import { Profile, Challenge } from './types';

export const INITIAL_PROFILE: Profile = {
  name: "Anonymous Builder",
  handle: "@dayzero_user",
  bio: "Building something awesome, one day at a time."
};

export const INITIAL_CHALLENGE: Challenge = {
  title: "30 Days of Shipping",
  startDate: new Date().toISOString(),
  targetDays: 30
};

export const LOCAL_STORAGE_KEYS = {
  LOGS: 'dayzero_logs',
  PROFILE: 'dayzero_profile',
  CHALLENGE: 'dayzero_challenge',
  PUBLIC_MODE: 'dayzero_public_active'
};

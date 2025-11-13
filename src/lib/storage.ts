import { UserData, TransportHistory } from '@/types/portal';
import { XP_PER_JUMP, XP_PER_LEVEL } from './constants';

const STORAGE_KEY = 'quantum_portal_user_data';

export const loadUserData = (): UserData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load user data:', error);
  }
  
  return {
    level: 1,
    xp: 0,
    totalJumps: 0,
    history: [],
  };
};

export const saveUserData = (data: UserData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save user data:', error);
  }
};

export const addTransportToHistory = (
  userData: UserData,
  destination: string
): UserData => {
  const xpGained = XP_PER_JUMP;
  const newXp = userData.xp + xpGained;
  const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
  
  const history: TransportHistory = {
    destination,
    timestamp: Date.now(),
    xpGained,
  };
  
  const updatedData: UserData = {
    level: newLevel,
    xp: newXp,
    totalJumps: userData.totalJumps + 1,
    history: [history, ...userData.history].slice(0, 10), // Keep last 10
  };
  
  saveUserData(updatedData);
  return updatedData;
};

export const calculateLevelProgress = (xp: number): number => {
  const currentLevelXp = xp % XP_PER_LEVEL;
  return (currentLevelXp / XP_PER_LEVEL) * 100;
};

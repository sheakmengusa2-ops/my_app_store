
import { AppInfo } from '../types';

const STORAGE_KEY = 'digitalAppStore_apps';
const ADMIN_KEY = 'digitalAppStore_isAdmin';


export const getApps = (): AppInfo[] | null => {
  try {
    const storedApps = localStorage.getItem(STORAGE_KEY);
    if (storedApps) {
      return JSON.parse(storedApps);
    }
    return null;
  } catch (error) {
    console.error("Error retrieving apps from localStorage:", error);
    return null;
  }
};

export const saveApps = (apps: AppInfo[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch (error) {
    console.error("Error saving apps to localStorage:", error);
  }
};

export const getAdminMode = (): boolean => {
  try {
    const storedAdminMode = localStorage.getItem(ADMIN_KEY);
    return storedAdminMode ? JSON.parse(storedAdminMode) : false;
  } catch (error) {
    console.error("Error retrieving admin mode from localStorage:", error);
    return false;
  }
};

export const saveAdminMode = (isAdmin: boolean): void => {
  try {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(isAdmin));
  } catch (error) {
    console.error("Error saving admin mode to localStorage:", error);
  }
};

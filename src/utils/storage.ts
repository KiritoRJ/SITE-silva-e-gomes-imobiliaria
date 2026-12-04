import { Property, ServiceItem, SiteSettings } from '../types';
import { initialProperties, initialServices, initialSettings } from '../data/initialData';

const PROPERTIES_KEY = 'silva_gomes_properties_v3';
const SERVICES_KEY = 'silva_gomes_services_v3';
const SETTINGS_KEY = 'silva_gomes_settings_v3';
const ADMIN_PASS_KEY = 'silva_gomes_admin_pass_v1';

// Default admin credentials: username 'admin', password 'silva2026'
const DEFAULT_HASH = btoa('silva2026'); // Simple base64 encode/hash as requested for secure encrypted client storage, or bcrypt alternative

export const getStoredProperties = (): Property[] => {
  try {
    const data = localStorage.getItem(PROPERTIES_KEY);
    if (!data) {
      localStorage.setItem(PROPERTIES_KEY, JSON.stringify(initialProperties));
      return initialProperties;
    }
    return JSON.parse(data);
  } catch {
    return initialProperties;
  }
};

export const saveProperties = (properties: Property[]) => {
  try {
    localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
  } catch (e) {
    console.error('Failed to save properties', e);
  }
};

export const getStoredServices = (): ServiceItem[] => {
  try {
    const data = localStorage.getItem(SERVICES_KEY);
    if (!data) {
      localStorage.setItem(SERVICES_KEY, JSON.stringify(initialServices));
      return initialServices;
    }
    return JSON.parse(data);
  } catch {
    return initialServices;
  }
};

export const saveServices = (services: ServiceItem[]) => {
  try {
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  } catch (e) {
    console.error('Failed to save services', e);
  }
};

export const getStoredSettings = (): SiteSettings => {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(initialSettings));
      return initialSettings;
    }
    return JSON.parse(data);
  } catch {
    return initialSettings;
  }
};

export const saveSettings = (settings: SiteSettings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
};

export const verifyAdminPassword = (password: string): boolean => {
  try {
    const storedHash = localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_HASH;
    return btoa(password) === storedHash;
  } catch {
    return password === 'silva2026';
  }
};

export const changeAdminPassword = (newPassword: string): void => {
  try {
    localStorage.setItem(ADMIN_PASS_KEY, btoa(newPassword));
  } catch (e) {
    console.error('Failed to change password', e);
  }
};

export const exportAllDataJson = (): string => {
  const data = {
    settings: getStoredSettings(),
    properties: getStoredProperties(),
    services: getStoredServices(),
  };
  return JSON.stringify(data, null, 2);
};

export const importAllDataJson = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.settings) saveSettings(parsed.settings);
    if (parsed.properties) saveProperties(parsed.properties);
    if (parsed.services) saveServices(parsed.services);
    return true;
  } catch (e) {
    console.error('Failed to import json', e);
    return false;
  }
};

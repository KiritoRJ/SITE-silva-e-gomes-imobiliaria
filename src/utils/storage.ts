import { Property, ServiceItem, SiteSettings } from '../types';
import { initialProperties, initialServices, initialSettings } from '../data/initialData';

const PROPERTIES_KEY = 'silva_gomes_properties_v3';
const SERVICES_KEY = 'silva_gomes_services_v3';
const SETTINGS_KEY = 'silva_gomes_settings_v3';
const ADMIN_PASS_KEY = 'silva_gomes_admin_pass_v1';

export const normalizeSettings = (raw?: Partial<SiteSettings> | null): SiteSettings => {
  const src = raw || {};
  return {
    ...initialSettings,
    ...src,
    phones: Array.isArray(src.phones) && src.phones.length > 0 ? src.phones : initialSettings.phones,
    portal: {
      ...initialSettings.portal!,
      ...(src.portal || {}),
    },
    imobiliariaContent: {
      ...initialSettings.imobiliariaContent!,
      ...(src.imobiliariaContent || {}),
      heroSlides: src.imobiliariaContent?.heroSlides ?? initialSettings.imobiliariaContent!.heroSlides,
      promoSlides: src.imobiliariaContent?.promoSlides ?? initialSettings.imobiliariaContent!.promoSlides,
    },
    contabilidadeContent: {
      ...initialSettings.contabilidadeContent!,
      ...(src.contabilidadeContent || {}),
      heroSlides: src.contabilidadeContent?.heroSlides ?? initialSettings.contabilidadeContent!.heroSlides,
      promoSlides: src.contabilidadeContent?.promoSlides ?? initialSettings.contabilidadeContent!.promoSlides,
      pjServices: src.contabilidadeContent?.pjServices ?? initialSettings.contabilidadeContent!.pjServices,
      pfServices: src.contabilidadeContent?.pfServices ?? initialSettings.contabilidadeContent!.pfServices,
      controleMei: {
        ...initialSettings.contabilidadeContent!.controleMei,
        ...(src.contabilidadeContent?.controleMei || {}),
        savings:
          src.contabilidadeContent?.controleMei?.savings ??
          initialSettings.contabilidadeContent!.controleMei.savings,
      },
      abrirEmpresa: {
        ...initialSettings.contabilidadeContent!.abrirEmpresa,
        ...(src.contabilidadeContent?.abrirEmpresa || {}),
        factors:
          src.contabilidadeContent?.abrirEmpresa?.factors ??
          initialSettings.contabilidadeContent!.abrirEmpresa.factors,
        comparisons:
          src.contabilidadeContent?.abrirEmpresa?.comparisons ??
          initialSettings.contabilidadeContent!.abrirEmpresa.comparisons,
      },
      pillars: src.contabilidadeContent?.pillars ?? initialSettings.contabilidadeContent!.pillars,
      whyChooseUs: src.contabilidadeContent?.whyChooseUs ?? initialSettings.contabilidadeContent!.whyChooseUs,
      founders: src.contabilidadeContent?.founders ?? initialSettings.contabilidadeContent!.founders,
      supportTeam: src.contabilidadeContent?.supportTeam ?? initialSettings.contabilidadeContent!.supportTeam,
    },
  };
};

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
      const normalized = normalizeSettings(initialSettings);
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalized));
      return normalized;
    }
    return normalizeSettings(JSON.parse(data) as Partial<SiteSettings>);
  } catch {
    return normalizeSettings(initialSettings);
  }
};

export const saveSettings = (settings: SiteSettings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(settings)));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
};

export const hasLocalAdminPassword = (): boolean => {
  try {
    return Boolean(localStorage.getItem(ADMIN_PASS_KEY));
  } catch {
    return false;
  }
};

export const verifyAdminPassword = (password: string): boolean => {
  try {
    const storedHash = localStorage.getItem(ADMIN_PASS_KEY);
    if (!storedHash) return false;
    return btoa(password) === storedHash;
  } catch {
    return false;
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

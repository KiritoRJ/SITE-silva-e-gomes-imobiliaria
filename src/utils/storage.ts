import { Property, ServiceItem, SiteSettings } from '../types';
import { initialProperties, initialServices, initialSettings } from '../data/initialData';

const PROPERTIES_KEY = 'silva_gomes_properties_v3';
const SERVICES_KEY = 'silva_gomes_services_v3';
const SETTINGS_KEY = 'silva_gomes_settings_v3';
const ADMIN_PASS_KEY = 'silva_gomes_admin_pass_v1';

const LEGACY_FOUNDER_NAMES = new Set(['Adriana Silva', 'Luiz Carlos Gomes']);
const LEGACY_SUPPORT_NAMES = new Set(['Fernando', 'Suany', 'Beatriz', 'Denis Beckman']);

export const normalizeServices = (rawServices?: ServiceItem[] | null): ServiceItem[] => {
  const list = Array.isArray(rawServices) && rawServices.length > 0 ? rawServices : initialServices;
  return list.map(service => {
    if (service.id !== 'serv-8') return service;
    return {
      ...service,
      features: service.features.map(f =>
        f.includes('R$ 125') ? f.replace(/R\$\s*125/g, 'R$ 99') : f
      ),
    };
  });
};

export const normalizeSettings = (raw?: Partial<SiteSettings> | null): SiteSettings => {
  const src = raw || {};
  const defContab = initialSettings.contabilidadeContent!;
  const rawContab = src.contabilidadeContent;

  const cleanAboutText =
    src.aboutText && (src.aboutText.includes('Adriana Silva') || src.aboutText.includes('Luiz Carlos Gomes'))
      ? initialSettings.aboutText
      : src.aboutText ?? initialSettings.aboutText;

  const cleanCnpj = rawContab?.cnpj === '17.937.283/0001-03' ? '' : (rawContab?.cnpj ?? defContab.cnpj);
  const cleanAccountingWhatsapp =
    rawContab?.accountingWhatsapp === '(91) 98161-3863'
      ? defContab.accountingWhatsapp
      : (rawContab?.accountingWhatsapp ?? defContab.accountingWhatsapp);
  const cleanAnanindeua =
    rawContab?.ananindeuaAddress?.includes('Mont Sinai')
      ? ''
      : (rawContab?.ananindeuaAddress ?? defContab.ananindeuaAddress);
  const cleanInstagram =
    rawContab?.instagramUrl?.includes('adrcontabilidadebel')
      ? ''
      : (rawContab?.instagramUrl ?? defContab.instagramUrl);
  const cleanFacebook =
    rawContab?.facebookUrl?.includes('Contabilidadeadr')
      ? ''
      : (rawContab?.facebookUrl ?? defContab.facebookUrl);

  const cleanFounders = (rawContab?.founders ?? defContab.founders).filter(
    f => !LEGACY_FOUNDER_NAMES.has(f.name.trim())
  );
  const cleanSupportTeam = (rawContab?.supportTeam ?? defContab.supportTeam).filter(
    m => !LEGACY_SUPPORT_NAMES.has(m.name.trim())
  );

  const isLegacyMei =
    rawContab?.controleMei?.promoPrice === 125 && rawContab?.controleMei?.regularPrice === 250;
  const cleanControleMei = isLegacyMei
    ? defContab.controleMei
    : {
        ...defContab.controleMei,
        ...(rawContab?.controleMei || {}),
        savings: rawContab?.controleMei?.savings ?? defContab.controleMei.savings,
      };

  const cleanHeroSlides = (rawContab?.heroSlides ?? defContab.heroSlides).map(slide => ({
    ...slide,
    subtitle: slide.subtitle.replace(/R\$\s*125\/mês/g, 'R$ 99/mês'),
    metricValue: slide.metricValue === 'R$ 125/mês' ? 'R$ 99/mês' : slide.metricValue,
    highlights: slide.highlights.map(h =>
      h.includes('Adriana Silva') || h.includes('Luiz Carlos Gomes')
        ? 'Atendimento consultivo direto por especialistas registrados no CRC-PA'
        : h
    ),
  }));

  const cleanPromoSlides = (rawContab?.promoSlides ?? defContab.promoSlides).map(promo => ({
    ...promo,
    title: promo.title.replace(/R\$\s*125\/mês/g, 'R$ 99/mês'),
    whatsappMsg: promo.whatsappMsg.replace(/R\$\s*125/g, 'R$ 99'),
  }));

  return {
    ...initialSettings,
    ...src,
    aboutText: cleanAboutText,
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
      ...defContab,
      ...(rawContab || {}),
      cnpj: cleanCnpj,
      accountingWhatsapp: cleanAccountingWhatsapp,
      ananindeuaAddress: cleanAnanindeua,
      instagramUrl: cleanInstagram,
      facebookUrl: cleanFacebook,
      heroSlides: cleanHeroSlides,
      promoSlides: cleanPromoSlides,
      pjServices: rawContab?.pjServices ?? defContab.pjServices,
      pfServices: rawContab?.pfServices ?? defContab.pfServices,
      controleMei: cleanControleMei,
      abrirEmpresa: {
        ...defContab.abrirEmpresa,
        ...(rawContab?.abrirEmpresa || {}),
        factors: rawContab?.abrirEmpresa?.factors ?? defContab.abrirEmpresa.factors,
        comparisons: rawContab?.abrirEmpresa?.comparisons ?? defContab.abrirEmpresa.comparisons,
      },
      pillars: rawContab?.pillars ?? defContab.pillars,
      whyChooseUs: rawContab?.whyChooseUs ?? defContab.whyChooseUs,
      founders: cleanFounders,
      supportTeam: cleanSupportTeam,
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
    return normalizeServices(JSON.parse(data) as ServiceItem[]);
  } catch {
    return initialServices;
  }
};

export const saveServices = (services: ServiceItem[]) => {
  try {
    localStorage.setItem(SERVICES_KEY, JSON.stringify(normalizeServices(services)));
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

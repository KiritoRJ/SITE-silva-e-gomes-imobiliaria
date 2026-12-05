import { useState, useEffect } from 'react';
import { Property, ServiceItem, SiteArea, SiteSettings } from './types';
import { getStoredProperties, saveProperties, getStoredServices, saveServices, getStoredSettings, saveSettings, normalizeSettings, normalizeServices } from './utils/storage';
import { cloudAdminLogout, fetchCloudSiteData, saveCloudSiteData } from './utils/cloudSync';
import AreaSelector from './components/AreaSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyList from './components/PropertyList';
import PropertyModal from './components/PropertyModal';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import AdminModal from './components/AdminModal';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<SiteArea | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(getStoredSettings());

  const [cloudEnabled, setCloudEnabled] = useState<boolean>(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [cloudSyncNotice, setCloudSyncNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Search filter state passed from Hero to PropertyList
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    setProperties(getStoredProperties());
    setServices(getStoredServices());
    setSettings(getStoredSettings());

    let cancelled = false;
    fetchCloudSiteData().then(cloud => {
      if (cancelled || !cloud.cloudEnabled) return;
      setCloudEnabled(true);
      if (Array.isArray(cloud.properties)) {
        setProperties(cloud.properties);
        saveProperties(cloud.properties);
      }
      if (Array.isArray(cloud.services)) {
        const cleanServs = normalizeServices(cloud.services);
        setServices(cleanServs);
        saveServices(cleanServs);
      }
      if (cloud.settings) {
        const merged = normalizeSettings(cloud.settings);
        setSettings(merged);
        saveSettings(merged);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const stateArea = event.state?.sgArea as SiteArea | null | undefined;
      if (stateArea === 'imobiliaria' || stateArea === 'contabilidade') {
        setSelectedArea(stateArea);
      } else if (stateArea === null || !window.location.hash) {
        setSelectedArea(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectArea = (area: SiteArea) => {
    setSelectedArea(area);
    setSelectedProperty(null);
    window.history.pushState({ sgArea: area }, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToSelector = () => {
    setSelectedArea(null);
    setSelectedProperty(null);
    window.history.pushState({ sgArea: null }, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const syncToCloud = async (payload: { properties?: Property[]; services?: ServiceItem[]; settings?: SiteSettings }) => {
    if (!cloudEnabled || !adminToken) return true;
    const result = await saveCloudSiteData(adminToken, payload);
    if (result.ok) {
      setCloudSyncNotice({
        type: 'success',
        text: 'Alterações salvas com sucesso! Todos os visitantes já veem os dados atualizados.',
      });
      return true;
    } else {
      setCloudSyncNotice({
        type: 'error',
        text: result.error || 'Erro ao salvar na nuvem. Faça login novamente no Painel Admin.',
      });
      return false;
    }
  };

  const handleUpdateProperties = (newProps: Property[]) => {
    setProperties(newProps);
    saveProperties(newProps);
    void syncToCloud({ properties: newProps });
  };

  const handleUpdateServices = (newServs: ServiceItem[]) => {
    setServices(newServs);
    saveServices(newServs);
    void syncToCloud({ services: newServs });
  };

  const handleUpdateSettings = (newSetts: SiteSettings) => {
    const normalized = normalizeSettings(newSetts);
    setSettings(normalized);
    saveSettings(normalized);
    void syncToCloud({ settings: normalized });
  };

  const handleImportAllData = async (data: {
    properties?: Property[];
    services?: ServiceItem[];
    settings?: SiteSettings;
  }): Promise<boolean> => {
    if (data.properties) {
      setProperties(data.properties);
      saveProperties(data.properties);
    }
    if (data.services) {
      setServices(data.services);
      saveServices(data.services);
    }
    if (data.settings) {
      setSettings(data.settings);
      saveSettings(data.settings);
    }
    return syncToCloud(data);
  };

  const handleSearchFilter = (type: string, status: string) => {
    setTypeFilter(type);
    setStatusFilter(status);
    const element = document.getElementById('imoveis');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAdminClick = () => {
    if (isAdmin) {
      setIsAdminDashboardOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = (token?: string) => {
    setIsAdmin(true);
    setAdminToken(token || null);
    setCloudSyncNotice(null);
    setIsAdminDashboardOpen(true);
  };

  const handleLogoutAdmin = () => {
    if (adminToken) {
      void cloudAdminLogout(adminToken);
    }
    setAdminToken(null);
    setIsAdmin(false);
    setIsAdminDashboardOpen(false);
    setCloudSyncNotice(null);
  };

  const realEstateServicesCount = services.filter(s => s.category === 'imobiliaria').length;
  const accountingServicesCount = services.filter(s => s.category === 'contabilidade').length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans'] overflow-x-clip">
      {selectedArea === null ? (
        <AreaSelector
          settings={settings}
          propertiesCount={properties.length}
          realEstateServicesCount={realEstateServicesCount}
          accountingServicesCount={accountingServicesCount}
          isAdmin={isAdmin}
          onSelectArea={handleSelectArea}
          onOpenAdmin={handleOpenAdminClick}
          onLogoutAdmin={handleLogoutAdmin}
        />
      ) : (
        <>
          <Navbar
            settings={settings}
            activeArea={selectedArea}
            isAdmin={isAdmin}
            onOpenAdmin={handleOpenAdminClick}
            onLogoutAdmin={handleLogoutAdmin}
            onBackToSelector={handleBackToSelector}
            onSelectArea={handleSelectArea}
          />

          <Hero
            settings={settings}
            area={selectedArea}
            onBackToSelector={handleBackToSelector}
            onSwitchArea={handleSelectArea}
            onSearchFilter={handleSearchFilter}
          />

          {selectedArea === 'imobiliaria' && (
            <PropertyList
              properties={properties}
              settings={settings}
              onSelectProperty={(prop) => setSelectedProperty(prop)}
              initialTypeFilter={typeFilter}
              initialStatusFilter={statusFilter}
            />
          )}

          <ServicesSection
            services={services}
            settings={settings}
            area={selectedArea}
          />

          <AboutSection
            settings={settings}
            area={selectedArea}
          />

          <ContactSection
            settings={settings}
            area={selectedArea}
          />

          <Footer
            settings={settings}
            area={selectedArea}
            onOpenAdmin={handleOpenAdminClick}
            isAdmin={isAdmin}
            onBackToSelector={handleBackToSelector}
            onSwitchArea={handleSelectArea}
          />
        </>
      )}

      {/* Floating WhatsApp (inside selected area so gateway cards stay clean) */}
      {selectedArea !== null && <WhatsAppFloating phone={settings.phones[0]} />}

      {/* Property Details Modal */}
      <PropertyModal
        property={selectedProperty}
        settings={settings}
        onClose={() => setSelectedProperty(null)}
      />

      {/* Admin Login Modal */}
      <AdminModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Admin Dashboard */}
      <AdminDashboard
        isOpen={isAdminDashboardOpen}
        onClose={() => setIsAdminDashboardOpen(false)}
        properties={properties}
        services={services}
        settings={settings}
        cloudEnabled={cloudEnabled}
        adminToken={adminToken}
        cloudSyncNotice={cloudSyncNotice}
        onUpdateProperties={handleUpdateProperties}
        onUpdateServices={handleUpdateServices}
        onUpdateSettings={handleUpdateSettings}
        onImportAllData={handleImportAllData}
      />
    </div>
  );
}

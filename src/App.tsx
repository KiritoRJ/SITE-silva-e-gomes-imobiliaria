import { useState, useEffect } from 'react';
import { Property, ServiceItem, SiteSettings } from './types';
import { getStoredProperties, saveProperties, getStoredServices, saveServices, getStoredSettings, saveSettings } from './utils/storage';
import { cloudAdminLogout, fetchCloudSiteData, saveCloudSiteData } from './utils/cloudSync';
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
        setServices(cloud.services);
        saveServices(cloud.services);
      }
      if (cloud.settings) {
        setSettings(cloud.settings);
        saveSettings(cloud.settings);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const syncToCloud = async (payload: { properties?: Property[]; services?: ServiceItem[]; settings?: SiteSettings }) => {
    if (!cloudEnabled || !adminToken) return true;
    const result = await saveCloudSiteData(adminToken, payload);
    if (result.ok) {
      setCloudSyncNotice({
        type: 'success',
        text: 'Alterações salvas na nuvem! Todos os visitantes já veem os dados atualizados.',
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
    setSettings(newSetts);
    saveSettings(newSetts);
    void syncToCloud({ settings: newSetts });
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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans'] overflow-x-clip">
      {/* Navbar */}
      <Navbar
        settings={settings}
        isAdmin={isAdmin}
        onOpenAdmin={handleOpenAdminClick}
        onLogoutAdmin={handleLogoutAdmin}
      />

      {/* Hero Section */}
      <Hero
        settings={settings}
        onSearchFilter={handleSearchFilter}
      />

      {/* Properties List */}
      <PropertyList
        properties={properties}
        settings={settings}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        initialTypeFilter={typeFilter}
        initialStatusFilter={statusFilter}
      />

      {/* Services Section (Imobiliária & Contabilidade) */}
      <ServicesSection
        services={services}
        settings={settings}
      />

      {/* About Section */}
      <AboutSection
        settings={settings}
      />

      {/* Contact Section */}
      <ContactSection
        settings={settings}
      />

      {/* Footer */}
      <Footer
        settings={settings}
        onOpenAdmin={handleOpenAdminClick}
        isAdmin={isAdmin}
      />

      {/* Floating WhatsApp */}
      <WhatsAppFloating phone={settings.phones[0]} />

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

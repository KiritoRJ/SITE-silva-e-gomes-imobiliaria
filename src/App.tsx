import { useState, useEffect } from 'react';
import { Property, ServiceItem, SiteSettings } from './types';
import { getStoredProperties, saveProperties, getStoredServices, saveServices, getStoredSettings, saveSettings } from './utils/storage';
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
  }, []);

  const handleUpdateProperties = (newProps: Property[]) => {
    setProperties(newProps);
    saveProperties(newProps);
  };

  const handleUpdateServices = (newServs: ServiceItem[]) => {
    setServices(newServs);
    saveServices(newServs);
  };

  const handleUpdateSettings = (newSetts: SiteSettings) => {
    setSettings(newSetts);
    saveSettings(newSetts);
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

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setIsAdminDashboardOpen(true);
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    setIsAdminDashboardOpen(false);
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
        onUpdateProperties={handleUpdateProperties}
        onUpdateServices={handleUpdateServices}
        onUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
}

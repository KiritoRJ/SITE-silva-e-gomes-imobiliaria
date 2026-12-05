export interface Property {
  id: string;
  code: string;
  title: string;
  type: 'Apartamento' | 'Casa' | 'Comercial' | 'Terreno';
  status: 'Venda' | 'Aluguel';
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number; // m²
  location: string;
  description: string;
  imageUrls: string[];
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  category: 'imobiliaria' | 'contabilidade';
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  phones: string[];
  email: string;
  address: string;
  aboutText: string;
  heroTitle: string;
  heroSubtitle: string;
  logoUrl: string;
}

export interface AdminAuthState {
  isAuthenticated: boolean;
  username: string;
}

export type SiteArea = 'imobiliaria' | 'contabilidade';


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

export interface RealEstateHeroSlide {
  id: string;
  tag: string;
  status: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  area: number;
  price: number;
  image: string;
}

export interface AccountingHeroSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
  whatsappMsg: string;
}

export interface PromoSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMsg: string;
  subnote: string;
}

export interface PortalContent {
  kicker: string;
  sloganPrefix: string;
  sloganHighlight: string;
  imobiliariaTitle: string;
  imobiliariaSubtitle: string;
  contabilidadeTitle: string;
  contabilidadeSubtitle: string;
}

export interface ImobiliariaContent {
  heroSlides: RealEstateHeroSlide[];
  promoSlides: PromoSlide[];
  servicesBadge: string;
  servicesHeading: string;
  servicesSubheading: string;
  aboutHeading: string;
  creciBadge: string;
  sidebarTag: string;
  sidebarTitle: string;
  sidebarText: string;
}

export interface ControleMeiContent {
  badge: string;
  title: string;
  description: string;
  promoLabel: string;
  promoPrice: number;
  regularPrice: number;
  savings: Array<{ item: string; refValue: number }>;
}

export interface AbrirEmpresaContent {
  kicker: string;
  heading: string;
  subheading: string;
  factors: Array<{ label: string; pct: string; desc: string }>;
  comparisons: Array<{ competitor: string; ours: string }>;
}

export interface FounderMember {
  name: string;
  roleTitle: string;
  crc: string;
  bio: string;
  credentials: string;
}

export interface ContabilidadeContent {
  cnpj: string;
  accountingWhatsapp: string;
  ananindeuaAddress: string;
  instagramUrl: string;
  facebookUrl: string;
  heroSlides: AccountingHeroSlide[];
  promoSlides: PromoSlide[];
  servicesBadge: string;
  servicesHeading: string;
  servicesSubheading: string;
  pjServices: string[];
  pfServices: string[];
  controleMei: ControleMeiContent;
  abrirEmpresa: AbrirEmpresaContent;
  aboutHeading: string;
  missionText: string;
  pillars: Array<{ title: string; desc: string }>;
  whyChooseUs: Array<{ title: string; desc: string }>;
  founders: FounderMember[];
  supportTeam: Array<{ name: string; role: string }>;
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
  portal?: PortalContent;
  imobiliariaContent?: ImobiliariaContent;
  contabilidadeContent?: ContabilidadeContent;
}

export interface AdminAuthState {
  isAuthenticated: boolean;
  username: string;
}

export type SiteArea = 'imobiliaria' | 'contabilidade';

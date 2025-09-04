// Navigation Types
export type Page = 'home' | 'products' | 'order' | 'campaigns';

// UI Component Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Navigation Menu Item
export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
}

// Contact Information
export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  workingHours: string;
}

// Social Media Links
export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'linkedin';
  url: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

// Service Item
export interface ServiceItem {
  title: string;
  description?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

// Company Information
export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  experience: string;
  warranty: string;
  logo: string;
}

// Pricing Types (from existing pricing.ts)
export interface PricingTier {
  cash: number;
  creditCard: number;
  online: number;
}

export interface FabricPricing {
  [key: string]: PricingTier;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject?: string;
}

export interface OrderFormData {
  fabric: string;
  area: number;
  paymentMethod: 'cash' | 'creditCard' | 'online';
  installationType: 'professional' | 'self';
  contactInfo: ContactFormData;
}

// Animation Types
export interface AnimationProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

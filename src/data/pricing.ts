// Fiyat Sistemi - Tüm fiyat bilgileri burada tutulur
export interface PricingTier {
  cash: number;
  creditCard: number;
  online: number;
}

export interface FabricPricing {
  [key: string]: PricingTier;
}

// Kumaş fiyatları (m² başına)
export const FABRIC_PRICING: FabricPricing = {
  rose: {
    cash: 420,
    creditCard: 452,
    online: 452
  },
  liva: {
    cash: 495,
    creditCard: 520,
    online: 520
  },
  silver: {
    cash: 495,
    creditCard: 520,
    online: 520
  },
  bakar: {
    cash: 495,
    creditCard: 520,
    online: 520
  },
  blackout: {
    cash: 1070,
    creditCard: 1120,
    online: 1120
  }
};

// Montaj fiyatları
export const INSTALLATION_PRICING = {
  professional: 150,
  self: 0
};

// Fiyat hesaplama fonksiyonu
export const calculatePrice = (
  fabric: string,
  area: number,
  paymentMethod: 'cash' | 'creditCard' | 'online',
  installationType: string
): number => {
  const fabricPrice = FABRIC_PRICING[fabric];
  if (!fabricPrice) return 0;

  const basePrice = area * fabricPrice[paymentMethod];
  const installationPrice = installationType === 'professional' ? INSTALLATION_PRICING.professional : 0;
  
  return Math.round(basePrice + installationPrice);
};

// Fiyat formatı
export const formatPrice = (price: number): string => {
  return `₺${price.toLocaleString()}`;
};
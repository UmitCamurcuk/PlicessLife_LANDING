import React, { useState } from 'react';
import { Send, Calculator, Package, User, Ruler, Palette, CheckCircle, Phone, Plus, Trash2, MapPin, Search, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { Button, Input, Select, Textarea, Card, Badge, CreditCardInput } from '../components/ui';
import type { SelectOption } from '../components/ui';
import type { CreditCardData } from '../components/ui';

// Fiyat sistemi - OrderPage içinde tanımlandı
interface PricingTier {
  cash: number;
  creditCard: number;
  online: number;
}

interface FabricPricing {
  [key: string]: PricingTier;
}

// Kumaş fiyatları (m² başına)
const FABRIC_PRICING: FabricPricing = {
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
  jakar: {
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
const INSTALLATION_PRICING = {
  professional: 150,
  self: 0
};

// Fiyat hesaplama fonksiyonu
const calculatePrice = (
  fabric: string,
  area: number,
  paymentMethod: 'cash' | 'creditCard' | 'online',
  installationType: string,
  pieceCount: number
): number => {
  const fabricPrice = FABRIC_PRICING[fabric];
  if (!fabricPrice) return 0;

  // Minimum 1 m² fiyatı alınır
  const effectiveArea = Math.max(area, 1);
  const basePrice = effectiveArea * fabricPrice[paymentMethod];
  
  // Montaj fiyatı parça başına hesaplanır
  const installationPrice = installationType === 'professional' 
    ? pieceCount * INSTALLATION_PRICING.professional 
    : 0;
  
  return Math.round(basePrice + installationPrice);
};

// Fiyat formatı
const formatPrice = (price: number): string => {
  return `₺${price.toLocaleString()}`;
};

interface Measurement {
  id: string;
  width: string;
  height: string;
  quantity: number;
  notes: string;
}

interface AddressSuggestion {
  place_id: string;
  description: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
}

const OrderPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    fabric: 'rose',
    color: 'Rose 1 Beyaz',
    frame: 'beyaz',
    installationType: 'professional',
    generalNotes: '',
    paymentMethod: 'cash'
  });

  const [measurements, setMeasurements] = useState<Measurement[]>([
    { id: '1', width: '', height: '', quantity: 1, notes: '' }
  ]);

  const [currentStep, setCurrentStep] = useState(1);
  const [addressQuery, setAddressQuery] = useState('');
  const [addressSuggestions, setAddressSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [creditCardData, setCreditCardData] = useState<CreditCardData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });

  const fabricOptions: SelectOption[] = [
    { value: 'rose', label: 'Rose Collection', subtitle: 'Romantik Zarafet' },
    { value: 'liva', label: 'Liva Collection', subtitle: 'Doğal Elegans' },
    { value: 'silver', label: 'Silver Collection', subtitle: 'Metalik Lüks' },
    { value: 'jakar', label: 'Jakar Collection', subtitle: 'Sıcak Metalik' },
    { value: 'blackout', label: 'Blackout Collection', subtitle: 'Tam Karartma' }
  ];

  const roseColors = [
    'Rose 1 Beyaz', 'Rose 2 Krem', 'Rose 3 Koyu Krem', 'Rose 4 Kiremit',
    'Rose 7 Siyah', 'Rose 8 Koyu Gri', 'Rose 9 Antrasit', 'Rose 10 Gri'
  ];

  const otherColors = [
    'Natural White', 'Warm Beige', 'Earth Brown', 'Pure Silver',
    'Platinum Shine', 'Copper Glow', 'Deep Black'
  ];

  const getColorOptions = (): SelectOption[] => {
    const colors = formData.fabric === 'rose' ? roseColors : otherColors;
    return colors.map(color => ({ value: color, label: color }));
  };

  const frameOptions: SelectOption[] = [
    { value: 'beyaz', label: 'Pure White' },
    { value: 'krem', label: 'Cream Elegance' },
    { value: 'kahverengi', label: 'Rich Brown' },
    { value: 'bronz', label: 'Bronze Luxury' },
    { value: 'siyah', label: 'Matte Black' },
    { value: 'antrasit', label: 'Anthracite Grey' }
  ];

  const installationOptions = [
    { value: 'professional', label: 'Profesyonel Montaj', price: '150 ₺', description: 'Uzman ekibimiz tarafından sadece Bolu ve Ankara içi montaj' },
    { value: 'self', label: 'Kendi Montajım', price: 'İndirim', description: 'Montaj kılavuzu ile birlikte ve Montaj için yönlendirmeli videomuz ile' }
  ];

  const paymentOptions = [
    { 
      value: 'online', 
      label: 'Havale/EFT', 
      icon: Smartphone,
      description: 'Banka havalesi veya EFT ile ödeme',
      discount: 'Nakit fiyatı'
    },
    { 
      value: 'cash', 
      label: 'Nakit Ödeme', 
      icon: Banknote,
      description: 'Montaj sırasında nakit ödeme',
      discount: 'Nakit fiyatı'
    },
    { 
      value: 'creditCard', 
      label: 'Kredi Kartı', 
      icon: CreditCard,
      description: 'Kredi kartı ile ödeme',
      discount: 'Taksit imkanı'
    }
  ];

  const addMeasurement = () => {
    const newId = (measurements.length + 1).toString();
    setMeasurements([...measurements, { id: newId, width: '', height: '', quantity: 1, notes: '' }]);
  };

  const removeMeasurement = (id: string) => {
    if (measurements.length > 1) {
      setMeasurements(measurements.filter(m => m.id !== id));
    }
  };

  const updateMeasurement = (id: string, field: keyof Measurement, value: string | number) => {
    setMeasurements(measurements.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  const calculateTotalArea = () => {
    return measurements.reduce((total, measurement) => {
      if (measurement.width && measurement.height) {
        const area = (parseInt(measurement.width) * parseInt(measurement.height)) / 10000;
        return total + (area * measurement.quantity);
      }
      return total;
    }, 0).toFixed(2);
  };

  const getTotalPieceCount = () => {
    return measurements.reduce((total, measurement) => {
      if (measurement.width && measurement.height) {
        return total + measurement.quantity;
      }
      return total;
    }, 0);
  };

  const calculateEstimatedPrice = () => {
    const totalArea = parseFloat(calculateTotalArea());
    const pieceCount = getTotalPieceCount();
    return calculatePrice(
      formData.fabric,
      totalArea,
      formData.paymentMethod === 'online' ? 'cash' : formData.paymentMethod as 'cash' | 'creditCard' | 'online',
      formData.installationType,
      pieceCount
    );
  };

  const getCurrentFabricPrice = () => {
    const paymentMethod = formData.paymentMethod === 'online' ? 'cash' : formData.paymentMethod as 'cash' | 'creditCard' | 'online';
    return FABRIC_PRICING[formData.fabric]?.[paymentMethod] || 0;
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedFabric = fabricOptions.find(f => f.value === formData.fabric);
    const selectedFrame = frameOptions.find(f => f.value === formData.frame);
    const selectedInstallation = installationOptions.find(i => i.value === formData.installationType);
    const selectedPayment = paymentOptions.find(p => p.value === formData.paymentMethod);
    
    const measurementDetails = measurements.map((m, index) => 
      `${index + 1}. ${m.width}cm x ${m.height}cm (${m.quantity} adet)${m.notes ? ` - Not: ${m.notes}` : ''}`
    ).join('\n');
    
    const message = `
🏠 *PLICESS LIFE SİPARİŞ FORMU*

👤 *Müşteri Bilgileri:*
• Ad Soyad: ${formData.name}
• Telefon: ${formData.phone}
• Email: ${formData.email}
• Adres: ${formData.address}

🎨 *Ürün Detayları:*
• Kumaş Koleksiyonu: ${selectedFabric?.label} (${selectedFabric?.subtitle})
• Renk: ${formData.color}
• Kasa Rengi: ${selectedFrame?.label}

📏 *Ölçüler:*
${measurementDetails}

📊 *Özet:*
• Toplam Alan: ${calculateTotalArea()} m²
• Tahmini Fiyat: ${formatPrice(calculateEstimatedPrice())}

💳 *Ödeme Tercihi:*
• ${selectedPayment?.label} - ${selectedPayment?.description}

🔧 *Montaj Tercihi:*
• ${selectedInstallation?.label} - ${selectedInstallation?.description}

📝 *Genel Notlar:*
${formData.generalNotes || 'Yok'}

${formData.paymentMethod === 'creditCard' && creditCardData.cardNumber ? `
💳 *Kart Bilgileri:*
• Kart: ${creditCardData.cardNumber}
• Sahibi: ${creditCardData.cardHolder}
• Son Kullanma: ${creditCardData.expiryDate}
` : ''}

---
Bu sipariş Plicess Life web sitesi üzerinden gönderilmiştir.
    `.trim();

    const whatsappUrl = `https://wa.me/905551234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'fabric') {
      const newColors = value === 'rose' ? roseColors : otherColors;
      setFormData(prev => ({
        ...prev,
        color: newColors[0]
      }));
    }
  };

  const steps = [
    { number: 1, title: 'Kişisel Bilgiler', icon: User },
    { number: 2, title: 'Ürün Seçimi & Ölçüler', icon: Palette },
    { number: 3, title: 'Montaj Tercihi', icon: Ruler },
    { number: 4, title: 'Ödeme Yöntemi', icon: CreditCard }
  ];

  return (
    <div className="pt-32 pb-24 bg-gradient-to-br from-primary-50 to-accent-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="lg" icon={<Package size={16} />} className="mb-6">
            Sipariş Süreci
          </Badge>
          
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-primary-900 mb-8 leading-tight">
            Sipariş <span className="text-accent-600">Formu</span>
          </h1>
          <p className="text-xl lg:text-2xl text-primary-600 max-w-4xl mx-auto leading-relaxed font-light">
            Size özel plisse perde çözümü için detaylarınızı paylaşın, 
            profesyonel ekibimiz en kısa sürede sizinle iletişime geçsin
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex justify-center">
              <Card variant="elevated" padding="sm">
                <div className="flex items-center space-x-2 lg:space-x-4">
                  {steps.map((step, index) => (
                    <React.Fragment key={step.number}>
                      <div className={`flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-300 ${
                        currentStep >= step.number 
                          ? 'bg-accent-500 text-white' 
                          : 'text-primary-600'
                      }`}>
                        <div className={`p-2 rounded-lg ${
                          currentStep >= step.number 
                            ? 'bg-white/20' 
                            : 'bg-primary-100'
                        }`}>
                          <step.icon size={16} className="lg:w-5 lg:h-5" />
                        </div>
                        <div className="hidden lg:block">
                          <div className="font-bold text-sm">{step.title}</div>
                        </div>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-4 lg:w-8 h-0.5 ${
                          currentStep > step.number ? 'bg-accent-500' : 'bg-gray-300'
                        } transition-colors duration-300`}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <Card variant="elevated" padding="none" className="overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Form */}
              <div className="lg:col-span-2 p-6 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Step 1: Customer Information */}
                  {currentStep >= 1 && (
                    <div className="space-y-6">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="bg-accent-500 p-3 rounded-xl">
                          <User className="text-white" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-primary-900">İletişim Bilgileri</h3>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <Input
                          label="Ad Soyad"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Adınızı ve soyadınızı girin"
                        />
                        <Input
                          label="Telefon"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="0555 123 45 67"
                        />
                        <Input
                          label="Email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="email@example.com"
                        />
                        <Input
                          label="Montaj Adresi"
                          name="address"
                          value={addressQuery}
                          onChange={(e) => {
                            setAddressQuery(e.target.value);
                            setShowSuggestions(true);
                          }}
                          required
                          placeholder="İlçe, İl ara..."
                          icon={<Search size={20} />}
                          iconPosition="right"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Product Selection */}
                  {currentStep >= 2 && (
                    <div className="space-y-6 pt-8 border-t border-gray-200">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="bg-accent-500 p-3 rounded-xl">
                          <Palette className="text-white" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-primary-900">Ürün Seçimi & Ölçüler</h3>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-6">
                        <Select
                          label="Kumaş Koleksiyonu"
                          name="fabric"
                          value={formData.fabric}
                          onChange={handleInputChange}
                          options={fabricOptions}
                          required
                        />
                        <Select
                          label="Renk Tercihi"
                          name="color"
                          value={formData.color}
                          onChange={handleInputChange}
                          options={getColorOptions()}
                          required
                        />
                        <Select
                          label="Alüminyum Kasa Rengi"
                          name="frame"
                          value={formData.frame}
                          onChange={handleInputChange}
                          options={frameOptions}
                          required
                        />
                      </div>
                      
                      {/* Measurements Section */}
                      <div className="space-y-6 pt-6 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="bg-accent-500 p-3 rounded-xl">
                              <Calculator className="text-white" size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-primary-900">Ölçüler</h4>
                          </div>
                          <Button
                            type="button"
                            onClick={addMeasurement}
                            variant="primary"
                            size="sm"
                            icon={<Plus size={16} />}
                          >
                            Ölçü Ekle
                          </Button>
                        </div>
                        
                        {/* Measurements List */}
                        <div className="space-y-4">
                          {measurements.map((measurement, index) => (
                            <div key={measurement.id} className="grid grid-cols-2 md:grid-cols-6 gap-4 items-end p-4 bg-gray-50 rounded-xl border border-gray-200">
                              <div>
                                <Input
                                  label="Genişlik (cm)"
                                  type="number"
                                  value={measurement.width}
                                  onChange={(e) => updateMeasurement(measurement.id, 'width', e.target.value)}
                                  required
                                  min="50"
                                  max="500"
                                  placeholder="150"
                                  fullWidth
                                />
                              </div>
                              <div>
                                <Input
                                  label="Yükseklik (cm)"
                                  type="number"
                                  value={measurement.height}
                                  onChange={(e) => updateMeasurement(measurement.id, 'height', e.target.value)}
                                  required
                                  min="50"
                                  max="400"
                                  placeholder="200"
                                  fullWidth
                                />
                              </div>
                              <div>
                                <Input
                                  label="Adet"
                                  type="number"
                                  value={measurement.quantity}
                                  onChange={(e) => updateMeasurement(measurement.id, 'quantity', parseInt(e.target.value))}
                                  min="1"
                                  max="20"
                                  required
                                  fullWidth
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-semibold text-primary-700 mb-3">
                                  Alan
                                </label>
                                <div className="px-4 py-4 bg-accent-50 border-2 border-accent-200 rounded-xl text-base font-bold text-accent-700">
                                  {measurement.width && measurement.height 
                                    ? `${((parseInt(measurement.width) * parseInt(measurement.height)) / 10000 * measurement.quantity).toFixed(2)} m²`
                                    : '0 m²'
                                  }
                                </div>
                              </div>
                              <div>
                                <Input
                                  label="Not"
                                  value={measurement.notes}
                                  onChange={(e) => updateMeasurement(measurement.id, 'notes', e.target.value)}
                                  placeholder="Oda adı..."
                                  fullWidth
                                />
                              </div>
                              <div className="flex items-end">
                                {measurements.length > 1 && (
                                  <Button
                                    type="button"
                                    onClick={() => removeMeasurement(measurement.id)}
                                    variant="outline"
                                    size="sm"
                                    className="text-red-600 border-red-300 hover:bg-red-50 hover:border-red-400"
                                  >
                                    <Trash2 size={16} />
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Total Calculation */}
                        {parseFloat(calculateTotalArea()) > 0 && (
                          <Card variant="glass" className="bg-gradient-to-r from-accent-50 to-accent-100 border-accent-200">
                            <div className="grid md:grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-2xl font-bold text-accent-700">{calculateTotalArea()} m²</div>
                                <div className="text-accent-600 font-medium">Toplam Alan</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-accent-700">{getTotalPieceCount()}</div>
                                <div className="text-accent-600 font-medium">Toplam Parça</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-accent-700">
                                  {formatPrice(getCurrentFabricPrice())}
                                </div>
                                <div className="text-accent-600 font-medium">m² Fiyatı</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-accent-700">2-3 Gün</div>
                                <div className="text-accent-600 font-medium">Üretim Süresi</div>
                              </div>
                            </div>
                          </Card>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Installation Type */}
                  {currentStep >= 3 && (
                    <div className="space-y-6 pt-8 border-t border-gray-200">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="bg-accent-500 p-3 rounded-xl">
                          <Ruler className="text-white" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-primary-900">Montaj Tercihi</h3>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {installationOptions.map((option) => (
                          <div
                            key={option.value}
                            className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                              formData.installationType === option.value
                                ? 'border-accent-500 bg-accent-50'
                                : 'border-gray-200 hover:border-accent-300'
                            }`}
                            onClick={() => setFormData(prev => ({ ...prev, installationType: option.value }))}
                          >
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-lg font-bold text-primary-900">{option.label}</h4>
                              <div className="text-accent-600 font-bold">{option.price}</div>
                            </div>
                            <p className="text-primary-600">{option.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Payment Method */}
                  {currentStep >= 4 && (
                    <div className="space-y-6 pt-8 border-t border-gray-200">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="bg-accent-500 p-3 rounded-xl">
                          <CreditCard className="text-white" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-primary-900">Ödeme Yöntemi</h3>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-6">
                        {paymentOptions.map((option) => (
                          <div
                            key={option.value}
                            className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                              formData.paymentMethod === option.value
                                ? 'border-accent-500 bg-accent-50'
                                : 'border-gray-200 hover:border-accent-300'
                            }`}
                            onClick={() => setFormData(prev => ({ ...prev, paymentMethod: option.value }))}
                          >
                            <div className="flex items-center justify-between mb-4">
                              <option.icon size={24} className="text-accent-600" />
                              <Badge variant="secondary" size="sm">{option.discount}</Badge>
                            </div>
                            <h4 className="text-lg font-bold text-primary-900 mb-2">{option.label}</h4>
                            <p className="text-primary-600 text-sm">{option.description}</p>
                          </div>
                        ))}
                      </div>

                      {formData.paymentMethod === 'creditCard' && (
                        <div className="mt-6">
                          <CreditCardInput
                            data={creditCardData}
                            onChange={setCreditCardData}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* General Notes */}
                  <div className="space-y-6 pt-8 border-t border-gray-200">
                    <Textarea
                      label="Genel Notlar"
                      name="generalNotes"
                      value={formData.generalNotes}
                      onChange={handleInputChange}
                      placeholder="Özel istekleriniz, montaj için önemli detaylar..."
                      rows={4}
                    />
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-8 border-t border-gray-200">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        onClick={() => setCurrentStep(currentStep - 1)}
                        variant="outline"
                        size="lg"
                      >
                        Önceki Adım
                      </Button>
                    )}
                    
                    {currentStep < 4 ? (
                      <Button
                        type="button"
                        onClick={() => setCurrentStep(currentStep + 1)}
                        variant="primary"
                        size="lg"
                        className="ml-auto"
                      >
                        Sonraki Adım
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        icon={<Send size={20} />}
                        className="ml-auto"
                      >
                        Sipariş Gönder
                      </Button>
                    )}
                  </div>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-6 lg:p-12">
                <div className="sticky top-8">
                  <h3 className="text-2xl font-bold text-primary-900 mb-8">Sipariş Özeti</h3>
                  
                  {/* Price Calculation */}
                  {parseFloat(calculateTotalArea()) > 0 && (
                    <Card variant="glass" className="mb-8">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-primary-700">Toplam Alan:</span>
                          <span className="font-bold text-primary-900">{calculateTotalArea()} m²</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-primary-700">Kumaş Fiyatı:</span>
                          <span className="font-bold text-primary-900">{formatPrice(getCurrentFabricPrice())}/m²</span>
                        </div>
                        {formData.installationType === 'professional' && (
                          <div className="flex justify-between items-center">
                            <span className="text-primary-700">Montaj ({getTotalPieceCount()} parça):</span>
                            <span className="font-bold text-primary-900">{formatPrice(getTotalPieceCount() * 150)}</span>
                          </div>
                        )}
                        <div className="border-t border-gray-200 pt-4">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-primary-900">Toplam:</span>
                            <span className="text-2xl font-bold text-accent-600">{formatPrice(calculateEstimatedPrice())}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Selected Options Summary */}
                  <div className="space-y-4">
                    {formData.fabric && (
                      <div className="flex items-center space-x-3 p-3 bg-white/50 rounded-lg">
                        <Palette size={20} className="text-accent-600" />
                        <div>
                          <div className="font-semibold text-primary-900">
                            {fabricOptions.find(f => f.value === formData.fabric)?.label}
                          </div>
                          <div className="text-sm text-primary-600">{formData.color}</div>
                        </div>
                      </div>
                    )}
                    
                    {formData.installationType && (
                      <div className="flex items-center space-x-3 p-3 bg-white/50 rounded-lg">
                        <Ruler size={20} className="text-accent-600" />
                        <div>
                          <div className="font-semibold text-primary-900">
                            {installationOptions.find(i => i.value === formData.installationType)?.label}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {formData.paymentMethod && (
                      <div className="flex items-center space-x-3 p-3 bg-white/50 rounded-lg">
                        <CreditCard size={20} className="text-accent-600" />
                        <div>
                          <div className="font-semibold text-primary-900">
                            {paymentOptions.find(p => p.value === formData.paymentMethod)?.label}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <Card variant="glass" className="mt-8">
                    <div className="text-center">
                      <Phone className="mx-auto mb-4 text-accent-600" size={32} />
                      <h4 className="font-bold text-primary-900 mb-2">Destek Hattı</h4>
                      <p className="text-primary-600 mb-4">Sorularınız için bizi arayın</p>
                      <a 
                        href="tel:+905551234567" 
                        className="text-accent-600 font-bold text-lg hover:text-accent-700 transition-colors"
                      >
                        0555 123 45 67
                      </a>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
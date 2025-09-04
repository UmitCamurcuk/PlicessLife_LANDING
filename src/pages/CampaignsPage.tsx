import React from 'react';
import { Gift, Clock, Star, Zap, Calendar, CheckCircle } from 'lucide-react';
import { Card, Badge, Button } from '../components/ui';

const CampaignsPage: React.FC = () => {
  const campaigns = [
    {
      id: 1,
      title: 'Yılbaşı Özel Kampanyası',
      subtitle: 'Yeni Yıla Özel %30 İndirim',
      description: 'Tüm Rose ve Liva koleksiyonlarında geçerli. Profesyonel montaj ücretsiz!',
      discount: '30%',
      validUntil: '31 Aralık 2024',
      image: 'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg',
      features: [
        'Tüm Rose Collection ürünlerinde %30 indirim',
        'Liva Collection ürünlerinde %30 indirim',
        'Ücretsiz profesyonel montaj',
        'Ücretsiz keşif ve ölçüm',
        '25 yıl garanti'
      ],
      isActive: true,
      isHot: true
    },
    {
      id: 2,
      title: 'Bahar Koleksiyonu',
      subtitle: 'Erken Rezervasyon Fırsatı',
      description: 'Mart ayında teslim edilecek siparişlerde özel indirim. Şimdi sipariş verin!',
      discount: '25%',
      validUntil: '15 Şubat 2025',
      image: 'https://images.pexels.com/photos/6969843/pexels-photo-6969843.jpeg',
      features: [
        'Mart ayı teslimatında %25 indirim',
        'Tüm koleksiyonlarda geçerli',
        'Erken rezervasyon avantajı',
        'Ücretsiz montaj dahil',
        'Özel renk seçenekleri'
      ],
      isActive: true,
      isHot: false
    },
    {
      id: 3,
      title: 'Premium Blackout Serisi',
      subtitle: 'Lüks Karartma Çözümleri',
      description: 'Blackout koleksiyonunda özel fiyatlar. Mükemmel uyku kalitesi için ideal.',
      discount: '20%',
      validUntil: '28 Şubat 2025',
      image: 'https://images.pexels.com/photos/6969842/pexels-photo-6969842.jpeg',
      features: [
        '%100 ışık engelleme garantisi',
        'Ses yalıtımı özelliği',
        'Premium kumaş kalitesi',
        'Özel montaj tekniği',
        'Yatak odası için ideal'
      ],
      isActive: true,
      isHot: false
    },
    {
      id: 4,
      title: 'Toplu Sipariş Avantajı',
      subtitle: 'Çoklu Oda İndirimi',
      description: '3 veya daha fazla oda için sipariş verenlere özel indirim fırsatı.',
      discount: '35%',
      validUntil: 'Süresiz',
      image: 'https://images.pexels.com/photos/6969841/pexels-photo-6969841.jpeg',
      features: [
        '3+ oda siparişinde %35 indirim',
        'Tüm koleksiyonlarda geçerli',
        'Tek seferde montaj',
        'Koordineli renk danışmanlığı',
        'Özel proje yönetimi'
      ],
      isActive: true,
      isHot: false
    }
  ];

  const upcomingCampaigns = [
    {
      title: 'Sevgililer Günü Özel',
      description: 'Romantik Rose koleksiyonunda özel indirimler',
      startDate: '10 Şubat 2025',
      discount: '40%'
    },
    {
      title: 'İlkbahar Yenileme',
      description: 'Tüm koleksiyonlarda büyük indirim fırsatı',
      startDate: '21 Mart 2025',
      discount: '45%'
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="lg" icon={<Gift size={16} />} className="mb-6">
            Özel Kampanyalar & Fırsatlar
          </Badge>
          
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-primary-900 mb-8 leading-tight">
            Kampanya <span className="text-accent-600">Fırsatları</span>
          </h1>
          <p className="text-xl lg:text-2xl text-primary-600 max-w-4xl mx-auto leading-relaxed font-light">
            Premium plisse perde sistemlerinde özel indirimler ve avantajlı fırsatlar. 
            Hayalinizdeki yaşam alanını uygun fiyatlarla gerçekleştirin.
          </p>
        </div>

        {/* Active Campaigns */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-12">
            <Zap className="text-accent-500" size={32} />
            <h2 className="text-4xl font-serif font-bold text-primary-900">
              Aktif Kampanyalar
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} variant="elevated" hover className="group relative overflow-hidden">
                {campaign.isHot && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="error" icon={<Zap size={14} />}>
                      HOT
                    </Badge>
                  </div>
                )}
                
                <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6">
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  
                  {/* Discount Badge */}
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-accent-500 text-white px-4 py-2 rounded-xl font-bold text-2xl">
                      %{campaign.discount.replace('%', '')} İNDİRİM
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary-900 mb-2">
                      {campaign.title}
                    </h3>
                    <p className="text-accent-600 font-semibold text-lg mb-3">
                      {campaign.subtitle}
                    </p>
                    <p className="text-primary-600 leading-relaxed">
                      {campaign.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="text-warning-500" size={16} />
                    <span className="text-warning-600 font-medium">
                      Son Tarih: {campaign.validUntil}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {campaign.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="text-success-500 flex-shrink-0" size={16} />
                        <span className="text-primary-700 text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <Button
                      variant="primary"
                      fullWidth
                      size="lg"
                      onClick={() => {
                        // Navigate to order page with campaign info
                        window.location.href = '/order';
                      }}
                    >
                      Bu Kampanyadan Yararlan
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Campaigns */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-12">
            <Calendar className="text-primary-500" size={32} />
            <h2 className="text-4xl font-serif font-bold text-primary-900">
              Yaklaşan Kampanyalar
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {upcomingCampaigns.map((campaign, index) => (
              <Card key={index} variant="outlined" className="bg-gradient-to-r from-primary-50 to-accent-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-primary-900">
                    {campaign.title}
                  </h3>
                  <Badge variant="warning" size="lg">
                    {campaign.discount} İndirim
                  </Badge>
                </div>
                
                <p className="text-primary-600 mb-4 leading-relaxed">
                  {campaign.description}
                </p>
                
                <div className="flex items-center space-x-2">
                  <Calendar className="text-accent-500" size={16} />
                  <span className="text-accent-600 font-semibold">
                    Başlangıç: {campaign.startDate}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Special Offers */}
        <Card variant="glass" className="bg-gradient-to-r from-primary-900 to-primary-800 text-white text-center">
          <div className="flex items-center justify-center mb-6">
            <Star className="text-accent-400" size={48} />
          </div>
          
          <h3 className="text-3xl lg:text-4xl font-serif font-bold mb-6 text-accent-300">
            Özel Müşteri Avantajları
          </h3>
          
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Plicess Life müşterilerine özel ayrıcalıklar ve sürekli avantajlar
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 mb-4">
                <Gift className="text-accent-400 mx-auto mb-3" size={32} />
                <h4 className="font-bold text-lg text-white mb-2">Sadakat Programı</h4>
                <p className="text-white/80 text-sm">Her siparişte puan kazanın, indirimlerle kullanın</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 mb-4">
                <Clock className="text-accent-400 mx-auto mb-3" size={32} />
                <h4 className="font-bold text-lg text-white mb-2">Erken Erişim</h4>
                <p className="text-white/80 text-sm">Yeni kampanyalara ilk siz ulaşın</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 rounded-2xl p-6 mb-4">
                <Star className="text-accent-400 mx-auto mb-3" size={32} />
                <h4 className="font-bold text-lg text-white mb-2">VIP Hizmet</h4>
                <p className="text-white/80 text-sm">Öncelikli destek ve özel danışmanlık</p>
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            size="xl"
            onClick={() => {
              window.location.href = '/order';
            }}
          >
            Hemen Sipariş Ver
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default CampaignsPage;
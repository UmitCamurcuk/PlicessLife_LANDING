import React from 'react';
import { Award, Shield, Wrench, Palette, CheckCircle, Star } from 'lucide-react';
import { Card, Badge } from '../ui';

const AluminumFrames: React.FC = () => {
  const frameOptions = [
    {
      name: 'Pure White',
      subtitle: 'Klasik Beyaz',
      color: '#FFFFFF',
      description: 'Temiz ve modern görünüm sunan klasik beyaz alüminyum kasa. Her dekorasyon tarzına uyum sağlar.',
      features: ['Korozyona Dayanıklı', 'UV Koruma', 'Kolay Montaj', 'Çizilme Direnci']
    },
    {
      name: 'Cream Elegance',
      subtitle: 'Zarif Krem',
      color: '#F5F5DC',
      description: 'Sıcak ve davetkar krem tonu ile mekanlarınıza zarif bir dokunuş katar.',
      features: ['Premium Finish', 'Çizilme Direnci', 'Uzun Ömür', 'Sıcak Ton']
    },
    {
      name: 'Rich Brown',
      subtitle: 'Zengin Kahve',
      color: '#8B4513',
      description: 'Doğal ahşap görünümü veren kahverengi ton, klasik ve modern dekorasyonlarda mükemmel uyum.',
      features: ['Doğal Görünüm', 'Sıcak Ton', 'Lüks Hiss', 'Dayanıklılık']
    },
    {
      name: 'Bronze Luxury',
      subtitle: 'Lüks Bronz',
      color: '#CD7F32',
      description: 'Metalik parlaklığı ile prestijli görünüm sunan bronz kasa, lüks mekanlar için ideal.',
      features: ['Metalik Parlaklık', 'Prestijli Görünüm', 'Dayanıklılık', 'Özel Finish']
    },
    {
      name: 'Matte Black',
      subtitle: 'Mat Siyah',
      color: '#2C2C2C',
      description: 'Modern ve şık mat siyah finish, çağdaş tasarım anlayışının vazgeçilmez rengi.',
      features: ['Modern Tasarım', 'Parmak İzi Direnci', 'Şık Görünüm', 'Mat Finish']
    },
    {
      name: 'Anthracite Grey',
      subtitle: 'Antrasit Gri',
      color: '#4A4A4A',
      description: 'Versatil antrasit gri rengi, her renk paleti ile uyumlu, çağdaş ve sofistike görünüm.',
      features: ['Çağdaş Stil', 'Versatil Renk', 'Premium Kalite', 'Uyumlu Tasarım']
    }
  ];

  const technicalFeatures = [
    {
      icon: Shield,
      title: 'Korozyon Direnci',
      description: 'Özel kaplama teknolojisi ile 25 yıl korozyon garantisi'
    },
    {
      icon: Award,
      title: 'Premium Kalite',
      description: 'Yüksek kaliteli alüminyum alaşım ve precision manufacturing'
    },
    {
      icon: Wrench,
      title: 'Kolay Montaj',
      description: 'Özel tasarım montaj sistemi ile hızlı ve güvenli kurulum'
    },
    {
      icon: Palette,
      title: 'Renk Seçenekleri',
      description: '6 farklı renk seçeneği ile her dekorasyon tarzına uyum'
    }
  ];

  return (
    <section id="frames" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="lg" icon={<Award size={16} />} className="mb-6">
            Premium Alüminyum Sistemler
          </Badge>
          
          <h2 className="text-5xl lg:text-7xl font-serif font-bold text-primary-900 mb-8 leading-tight">
            Alüminyum <span className="text-accent-600">Kasalar</span>
          </h2>
          <p className="text-xl lg:text-2xl text-primary-600 max-w-4xl mx-auto leading-relaxed font-light">
            Dayanıklılık ve estetiği bir araya getiren premium alüminyum kasa sistemleri. 
            25 yıl garanti ile desteklenen mükemmel işçilik.
          </p>
        </div>

        {/* Technical Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {technicalFeatures.map((feature, index) => (
            <Card key={index} variant="elevated" hover className="text-center group">
              <div className="bg-gradient-to-r from-accent-500 to-accent-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-primary-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Frame Options Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {frameOptions.map((frame, index) => (
            <Card key={index} variant="elevated" hover className="group">
              {/* Color Display */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <div
                    className="w-24 h-24 rounded-2xl shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: frame.color }}
                  ></div>
                  {frame.color === '#FFFFFF' && (
                    <div className="absolute inset-0 rounded-2xl border-2 border-gray-200"></div>
                  )}
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary-900 mb-2">
                  {frame.name}
                </h3>
                <p className="text-accent-600 font-semibold text-lg mb-4">
                  {frame.subtitle}
                </p>
                <p className="text-primary-600 leading-relaxed mb-6">
                  {frame.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {frame.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="text-success-500 flex-shrink-0" size={16} />
                      <span className="text-primary-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quality Assurance */}
        <Card variant="glass" className="bg-gradient-to-r from-primary-900 to-primary-800 text-white text-center">
          <div className="flex items-center justify-center mb-6">
            <Star className="text-accent-400" size={48} />
          </div>
          
          <h3 className="text-3xl lg:text-4xl font-serif font-bold mb-6 text-accent-300">
            Alüminyum Kasa Avantajları
          </h3>
          
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Premium alüminyum kasalarımız, uzun yıllar boyunca mükemmel performans ve 
            estetik görünüm sunar. Özel üretim teknolojimiz ile her detayda kalite.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">25 Yıl</div>
              <div className="text-white/80 font-medium">Korozyon Garantisi</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">6 Renk</div>
              <div className="text-white/80 font-medium">Premium Seçenek</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">%100</div>
              <div className="text-white/80 font-medium">Geri Dönüşüm</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-start space-x-3">
              <CheckCircle className="text-accent-300 mt-1" size={20} />
              <div className="text-left">
                <p className="text-accent-200 font-medium leading-relaxed">
                  Tüm alüminyum kasalarımız çevre dostu üretim süreçleri ile üretilir ve 
                  %100 geri dönüştürülebilir malzemelerden oluşur. Sürdürülebilir gelecek için 
                  sorumlu tercih.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AluminumFrames;
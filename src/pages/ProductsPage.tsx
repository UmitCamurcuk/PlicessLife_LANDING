import React from 'react';
import { Palette, Award, Shield, Sparkles } from 'lucide-react';
import { Card, Badge } from '../components/ui';

const ProductsPage: React.FC = () => {
  const productCategories = [
    {
      id: 'fabrics',
      title: 'Kumaş Koleksiyonları',
      description: 'Premium kalitede 5 farklı kumaş serisi',
      icon: Palette,
      products: [
        {
          name: 'Rose Collection',
          subtitle: 'Romantik Zarafet',
          colors: 8,
          features: ['UV Koruma', 'Antibakteriyel', 'Kolay Temizlik'],
          image: 'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg'
        },
        {
          name: 'Liva Collection',
          subtitle: 'Doğal Elegans',
          colors: 6,
          features: ['Ekolojik', 'Nefes Alabilir', 'Doğal Doku'],
          image: 'https://images.pexels.com/photos/6969843/pexels-photo-6969843.jpeg'
        },
        {
          name: 'Silver Collection',
          subtitle: 'Metalik Lüks',
          colors: 5,
          features: ['Işık Yansıtıcı', 'Korozyona Dayanıklı', 'Modern Tasarım'],
          image: 'https://images.pexels.com/photos/6969841/pexels-photo-6969841.jpeg'
        },
        {
          name: 'Bakar Collection',
          subtitle: 'Sıcak Metalik',
          colors: 4,
          features: ['Sıcak Tonlar', 'Lüks Görünüm', 'Dayanıklı Finish'],
          image: 'https://images.pexels.com/photos/6969840/pexels-photo-6969840.jpeg'
        },
        {
          name: 'Blackout Collection',
          subtitle: 'Tam Karartma',
          colors: 3,
          features: ['%100 Karartma', 'Ses Yalıtımı', 'Gizlilik'],
          image: 'https://images.pexels.com/photos/6969842/pexels-photo-6969842.jpeg'
        }
      ]
    },
    {
      id: 'frames',
      title: 'Alüminyum Kasalar',
      description: 'Dayanıklı ve şık alüminyum kasa seçenekleri',
      icon: Award,
      products: [
        {
          name: 'Pure White',
          subtitle: 'Klasik Beyaz',
          color: '#FFFFFF',
          features: ['Korozyona Dayanıklı', 'UV Koruma', 'Kolay Montaj']
        },
        {
          name: 'Cream Elegance',
          subtitle: 'Zarif Krem',
          color: '#F5F5DC',
          features: ['Premium Finish', 'Çizilme Direnci', 'Uzun Ömür']
        },
        {
          name: 'Rich Brown',
          subtitle: 'Zengin Kahve',
          color: '#8B4513',
          features: ['Doğal Görünüm', 'Sıcak Ton', 'Lüks Hiss']
        },
        {
          name: 'Bronze Luxury',
          subtitle: 'Lüks Bronz',
          color: '#CD7F32',
          features: ['Metalik Parlaklık', 'Prestijli Görünüm', 'Dayanıklılık']
        },
        {
          name: 'Matte Black',
          subtitle: 'Mat Siyah',
          color: '#2C2C2C',
          features: ['Modern Tasarım', 'Parmak İzi Direnci', 'Şık Görünüm']
        },
        {
          name: 'Anthracite Grey',
          subtitle: 'Antrasit Gri',
          color: '#4A4A4A',
          features: ['Çağdaş Stil', 'Versatil Renk', 'Premium Kalite']
        }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="lg" icon={<Sparkles size={16} />} className="mb-6">
            Premium Ürün Kataloğu
          </Badge>
          
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-primary-900 mb-8 leading-tight">
            Ürün <span className="text-accent-600">Koleksiyonlarımız</span>
          </h1>
          <p className="text-xl lg:text-2xl text-primary-600 max-w-4xl mx-auto leading-relaxed font-light">
            Her ihtiyaca uygun, premium kalitede plisse perde çözümleri. 
            Kumaştan kasaya kadar her detayda mükemmellik.
          </p>
        </div>

        {/* Product Categories */}
        {productCategories.map((category) => (
          <div key={category.id} className="mb-24">
            {/* Category Header */}
            <div className="flex items-center space-x-4 mb-12">
              <div className="bg-gradient-to-r from-accent-500 to-accent-600 p-4 rounded-2xl">
                <category.icon className="text-white" size={32} />
              </div>
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary-900 mb-2">
                  {category.title}
                </h2>
                <p className="text-xl text-primary-600 font-light">
                  {category.description}
                </p>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.products.map((product, index) => (
                <Card key={index} variant="elevated" hover className="group">
                  {product.image && (
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}
                  
                  {product.color && (
                    <div className="flex items-center justify-center mb-6">
                      <div
                        className="w-24 h-24 rounded-2xl shadow-lg border-4 border-white"
                        style={{ backgroundColor: product.color }}
                      ></div>
                    </div>
                  )}

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-primary-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-accent-600 font-medium text-lg mb-4">
                      {product.subtitle}
                    </p>
                    
                    {product.colors && (
                      <Badge variant="primary" className="mb-4">
                        {product.colors} Renk Seçeneği
                      </Badge>
                    )}

                    <div className="flex flex-wrap gap-2 justify-center">
                      {product.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="neutral" size="sm">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* Quality Assurance */}
        <Card variant="glass" className="text-center bg-gradient-to-r from-primary-900 to-primary-800 text-white">
          <div className="flex items-center justify-center mb-6">
            <Shield className="text-accent-400" size={48} />
          </div>
          <h3 className="text-3xl font-serif font-bold mb-4 text-accent-300">
            Kalite Garantimiz
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Tüm ürünlerimiz en yüksek kalite standartlarında üretilir ve 25 yıl garanti ile desteklenir. 
            Premium malzemeler, uzman işçilik ve titiz kalite kontrol süreçlerimiz ile 
            size en iyi plisse perde deneyimini sunuyoruz.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">25 Yıl</div>
              <div className="text-white/80">Ürün Garantisi</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">%100</div>
              <div className="text-white/80">Müşteri Memnuniyeti</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-300 mb-2">15 Yıl</div>
              <div className="text-white/80">Sektör Deneyimi</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProductsPage;
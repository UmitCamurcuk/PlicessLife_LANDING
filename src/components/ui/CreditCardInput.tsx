import React, { useState } from 'react';
import { CreditCard, Calendar, Lock } from 'lucide-react';
import Input from './Input';

export interface CreditCardData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface CreditCardInputProps {
  onCardDataChange: (data: CreditCardData) => void;
  className?: string;
}

const CreditCardInput: React.FC<CreditCardInputProps> = ({ onCardDataChange, className = '' }) => {
  const [cardData, setCardData] = useState<CreditCardData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleInputChange = (field: keyof CreditCardData, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/[^0-9]/g, '').substring(0, 3);
    }

    const newCardData = { ...cardData, [field]: formattedValue };
    setCardData(newCardData);
    onCardDataChange(newCardData);
  };

  const getCardType = (number: string) => {
    const num = number.replace(/\s/g, '');
    if (num.startsWith('4')) return 'Visa';
    if (num.startsWith('5')) return 'Mastercard';
    if (num.startsWith('3')) return 'American Express';
    return 'Kart';
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Card Preview */}
      <div className="bg-gradient-to-r from-primary-800 to-primary-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-4 right-4 opacity-20">
          <CreditCard size={48} />
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm font-medium opacity-80">
              {getCardType(cardData.cardNumber)}
            </div>
            <div className="w-8 h-6 bg-accent-400 rounded"></div>
          </div>
          
          <div className="text-2xl font-mono tracking-wider">
            {cardData.cardNumber || '•••• •••• •••• ••••'}
          </div>
          
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs opacity-60 mb-1">KART SAHİBİ</div>
              <div className="font-medium text-sm">
                {cardData.cardHolder || 'AD SOYAD'}
              </div>
            </div>
            <div>
              <div className="text-xs opacity-60 mb-1">SON KULLANMA</div>
              <div className="font-medium text-sm">
                {cardData.expiryDate || 'AA/YY'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Form */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Input
            label="Kart Numarası"
            value={cardData.cardNumber}
            onChange={(e) => handleInputChange('cardNumber', e.target.value)}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            icon={<CreditCard size={20} />}
            required
          />
        </div>
        
        <div className="md:col-span-2">
          <Input
            label="Kart Sahibi"
            value={cardData.cardHolder}
            onChange={(e) => handleInputChange('cardHolder', e.target.value.toUpperCase())}
            placeholder="AD SOYAD"
            required
          />
        </div>
        
        <div>
          <Input
            label="Son Kullanma Tarihi"
            value={cardData.expiryDate}
            onChange={(e) => handleInputChange('expiryDate', e.target.value)}
            placeholder="AA/YY"
            maxLength={5}
            icon={<Calendar size={20} />}
            required
          />
        </div>
        
        <div>
          <Input
            label="CVV"
            value={cardData.cvv}
            onChange={(e) => handleInputChange('cvv', e.target.value)}
            placeholder="123"
            maxLength={3}
            icon={<Lock size={20} />}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default CreditCardInput;
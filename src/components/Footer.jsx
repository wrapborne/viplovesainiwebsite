import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white pt-6">
      <div className="container mx-auto px-4 pt-8 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <img src="/vip1x1.png" alt="Viplove Saini LIC Logo" className="w-10 h-10 " />
              </div>
              <div>
                <span className="text-xl font-bold">{t('footer.title')}</span>
                <p className="text-sm text-gray-400">{t('footer.subtitle')}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{t('footer.description')}</p>
          </div>
          <div></div>
          <div>
            <span className="text-lg font-semibold mb-4 block">{t('footer.contactTitle')}</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-400" />
                <a href="tel:+918439712571" className="text-sm text-gray-400 hover:text-blue-400">+91 8439712571</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href="mailto:contact@viplovesaini.in" className="text-sm text-gray-400 hover:text-blue-400">contact@viplovesaini.in</a>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-4 h-4 text-blue-400" />
                <a href="https://wa.me/918439712571" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-blue-400">
                  {t('footer.whatsapp')}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-1" />
                <a href="https://www.google.com/maps/search/?api=1&query=LIC+Office,Civil+Lines,Roorkee,Uttarakhand" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-blue-400">
                  {t('footer.addressLine1')}<br />
                  {t('footer.addressLine2')}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center pb-4">
          <p className="text-sm text-gray-400">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
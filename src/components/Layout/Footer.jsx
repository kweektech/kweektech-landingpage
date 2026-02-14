import React from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../UI/Icon';
import logo from '../../assets/logo.png';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="relative border-t border-white/10 bg-black pt-16 pb-8 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-10 w-auto opacity-90" loading="lazy" />
            <span className="font-oswald font-bold text-2xl tracking-wide text-white">KWEEKTECH</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">{t('footer.home')}</a>
            <a href="#services" className="hover:text-white transition-colors">{t('footer.services')}</a>
            <a href="#contact" className="hover:text-white transition-colors">{t('footer.contact')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.legal')}</a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono text-center md:text-left">
          <p>{t('footer.rights')}</p>
          <div className="flex gap-4 mt-4 md:mt-0 justify-center">
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Twitter">
              <Icon name="twitter" size={16} />
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="LinkedIn">
              <Icon name="linkedin" size={16} />
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Instagram">
              <Icon name="instagram" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

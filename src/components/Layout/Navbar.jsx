import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import Icon from '../UI/Icon';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const setLanguage = (lang) => {
    i18n.changeLanguage(lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  };

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'fr').startsWith('en') ? 'en' : 'fr';

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('overflow-hidden');
  };

  const isHome = location.pathname === '/';
  const baseHref = isHome ? '' : '/';

  const navLinks = [
    { name: t('nav.solutions'), href: `${baseHref}#solutions` },
    { name: t('nav.stack'), href: `${baseHref}#stack` },
    { name: t('nav.industries'), href: `${baseHref}#industries` },
    { name: t('nav.methodology'), href: `${baseHref}#methodology` },
    { name: t('nav.contact'), href: `${baseHref}#contact` },
    { name: t('nav.cert'), href: '/certificat' },
    { name: t('nav.linktree'), href: '/linktree' },
    { name: 'Dynamique', href: '/dynamique' },
  ];

  return (
    <>
      <nav className="fixed w-full z-50 top-0 pt-4 md:pt-6 px-4">
        <div className="max-w-6xl mx-auto glass-panel rounded-full px-4 py-2 flex items-center justify-between shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" aria-label="Kweektech Home">
            <img src={logo} alt="Kweektech Logo" width="32" height="32" className="h-8 w-auto" />
            <span className="font-oswald font-bold text-xl tracking-wide text-white">KWEEKTECH</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-8 px-6 min-w-0">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center rounded-full border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  currentLang === 'fr' ? 'bg-white/15 text-white' : 'text-gray-300 hover:text-white'
                }`}
                aria-label="Français"
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  currentLang === 'en' ? 'bg-white/15 text-white' : 'text-gray-300 hover:text-white'
                }`}
                aria-label="English"
              >
                EN
              </button>
            </div>
            <Link
              to={`${baseHref}#contact`}
              className="hidden lg:flex group relative items-center justify-center overflow-hidden rounded-full bg-blue-600 px-6 py-2.5 transition-transform hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 transition-opacity group-hover:opacity-100"></span>
              <span className="relative text-xs font-bold uppercase tracking-wide text-white">{t('nav.start')}</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Menu"
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl transition-opacity duration-300 flex flex-col items-center justify-center space-y-8 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={closeMenu}
          className="absolute top-8 right-8 p-2 text-white/50 hover:text-white"
          aria-label="Fermer"
        >
          <Icon name="x" size={32} />
        </button>
        <div className="flex items-center rounded-full border border-white/10 bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setLanguage('fr')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              currentLang === 'fr' ? 'bg-white/15 text-white' : 'text-gray-300 hover:text-white'
            }`}
            aria-label="Français"
          >
            FR
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              currentLang === 'en' ? 'bg-white/15 text-white' : 'text-gray-300 hover:text-white'
            }`}
            aria-label="English"
          >
            EN
          </button>
        </div>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            onClick={closeMenu}
            className="text-3xl font-oswald font-light text-white hover:text-blue-500 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Navbar;

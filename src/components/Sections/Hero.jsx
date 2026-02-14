import React, { useEffect, useState } from 'react';
import UnicornScene from 'unicornstudio-react';
import { useTranslation } from 'react-i18next';
import Icon from '../UI/Icon';

const Hero = () => {
  const { t } = useTranslation();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
        setScale(window.innerWidth < 768 ? 0.5 : 1);
    };
    
    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="relative pt-32 md:pt-40 px-6 flex flex-col items-center justify-center min-h-screen overflow-visible ">
      
      {/* Unicorn Studio Background (Hero Only) */}
      <div className="absolute inset-0 z-0 w-full h-full saturate-150 brightness-75 overflow-hidden">
         <UnicornScene
            projectId="p7Ff6pfTrb5Gs59C7nLC"
            sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
            width="100%"
            height="100%"
            scale={scale}
            dpi={0.8}
            lazyLoad={true}
            production={true}
            altText="Kweektech Interactive Background"
            className="w-full h-full object-cover pointer-events-none"
         />
         {/* Smooth Fade Gradient to Black */}
         <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>


      {/* Badge */}
      <div className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm mb-8 hover:bg-white/10 transition-colors cursor-pointer" style={{ animationDelay: '0.2s' }}>
        <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-medium text-blue-400">{t('hero.badgeNew')}</span>
        <span className="text-xs font-medium text-gray-300">{t('hero.badgeText')}</span>
        <Icon name="sparkle" size={12} className="text-gray-500" />
      </div>

      {/* Headline */}
      <h1 className="animate-blur-in opacity-0 text-center text-5xl md:text-7xl font-oswald font-light tracking-tight text-white max-w-4xl mx-auto leading-tight mb-8" style={{ animationDelay: '0.3s' }}>
        {t('hero.headline1')} <br />
        <span className="text-gradient font-semibold">{t('hero.headlineBrand')}</span>
      </h1>

      {/* Subheadline */}
      <p className="animate-fade-in-up opacity-0 text-center text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mb-10" style={{ animationDelay: '0.4s' }}>
        {t('hero.subheadline')}
      </p>

      {/* Buttons */}
      <div className="animate-fade-in-up opacity-0 flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto" style={{ animationDelay: '0.5s' }}>
        <a href="#contact" className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-white px-8 font-medium text-black transition-all hover:bg-gray-200 hover:scale-105 w-full sm:w-auto">
          <span className="mr-2">{t('hero.ctaPrimary')}</span>
          <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
        <a href="#services" className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 font-medium text-white transition-all hover:bg-white/10 hover:scale-105 w-full sm:w-auto">
          <Icon name="layers" size={16} className="mr-2 text-gray-400" />
          {t('hero.ctaSecondary')}
        </a>
      </div>
         {/* Glow behind mockup */}
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 blur-3xl -z-10 rounded-[3rem]"></div>
    </main>
  );
};

export default Hero;

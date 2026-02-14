import React from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../UI/Icon';

const Industries = () => {
  const { t } = useTranslation();
  const industries = [
    {
      id: 'horeca',
      icon: <Icon name="coffee" size={32} className="text-amber-500" />,
      bg: 'bg-amber-500/5',
      border: 'group-hover:border-amber-500/30'
    },
    {
      id: 'fitness',
      icon: <Icon name="dumbbell" size={32} className="text-emerald-500" />,
      bg: 'bg-emerald-500/5',
      border: 'group-hover:border-emerald-500/30'
    },
    {
      id: 'retail',
      icon: <Icon name="basket" size={32} className="text-blue-500" />,
      bg: 'bg-blue-500/5',
      border: 'group-hover:border-blue-500/30'
    },
    {
      id: 'logistics',
      icon: <Icon name="box" size={32} className="text-purple-500" />,
      bg: 'bg-purple-500/5',
      border: 'group-hover:border-purple-500/30'
    },
    {
      id: 'custom',
      icon: <Icon name="plus" size={32} className="text-white" />,
      bg: 'bg-white/5',
      border: 'group-hover:border-white/30'
    }
  ];

  return (
    <section id="industries" className="py-24 md:py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="mb-8 md:mb-0 z-10">
            <span className="text-blue-500 font-medium tracking-wider text-sm uppercase">{t('industries.kicker')}</span>
            <h2 className="text-4xl md:text-5xl font-oswald font-bold mt-4 mb-4">{t('industries.title')}</h2>
            <p className="text-gray-400 font-serif text-lg max-w-xl">
              {t('industries.subtitle')}
            </p>
          </div>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {industries.map((ind, index) => (
            <div 
              key={index}
              className={`group glass-panel p-6 rounded-2xl border border-white/5 transition-all duration-300 hover:-translate-y-1 ${ind.bg} ${ind.border}`}
            >
              <div className="mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                {ind.icon}
              </div>
              <h3 className="text-xl font-oswald font-bold text-white mb-1">{t(`industries.items.${ind.id}.title`)}</h3>
              <p className="text-sm text-gray-400 mb-4">{t(`industries.items.${ind.id}.description`)}</p>
              
              <ul className="space-y-2">
                {t(`industries.items.${ind.id}.features`, { returnObjects: true }).map((feat, idx) => (
                  <li key={idx} className="text-xs text-gray-500 flex items-center">
                    <span className="w-1 h-1 bg-gray-500 rounded-full mr-2"></span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;

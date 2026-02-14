import React from 'react';
import Icon from '../UI/Icon';

const Solutions = () => {
  const projects = [
    {
      title: 'KweekServ',
      description: 'Solutions de commande rapide pour restaurants et cafés.',
      features: ['Commandes mobiles', 'Menus QR code', 'Analytique avancée'],
      benefits: 'Réduit le temps d\'attente, améliore l\'expérience client.',
      icon: <Icon name="smartphone" size={32} className="text-white" />,
      color: 'bg-blue-600/10 hover:bg-blue-600/20',
      borderColor: 'border-white/5 hover:border-blue-500/30',
      glow: 'bg-blue-500/20'
    },
    {
      title: 'KweekStock',
      description: 'Solution de gestion de stock avec une attention aux détails.',
      features: ['Suivi d\'inventaire', 'Alertes automatisées', 'Rapports détaillés'],
      benefits: 'Contrôle efficace des stocks, réduction du gaspillage.',
      icon: <Icon name="cart" size={32} className="text-white" />,
      color: 'bg-purple-600/10 hover:bg-purple-600/20',
      borderColor: 'border-white/5 hover:border-purple-500/30',
      glow: 'bg-purple-500/20'
    },
    {
      title: 'KweekLoyalty',
      description: 'Système de fidélité pour vos clients.',
      features: ['Système de points', 'Récompenses', 'Intégration application'],
      benefits: 'Augmente la fidélisation et l\'engagement client.',
      icon: <Icon name="users" size={32} className="text-white" />,
      color: 'bg-pink-600/10 hover:bg-pink-600/20',
      borderColor: 'border-white/5 hover:border-pink-500/30',
      glow: 'bg-pink-500/20'
    },
    {
      title: 'KweekStaff',
      description: 'Solution complète de gestion du personnel.',
      features: ['Planification', 'Suivi de présence', 'Rapports de performance'],
      benefits: 'Gestion efficace de la main-d\'œuvre.',
      icon: <Icon name="stopwatch" size={32} className="text-white" />,
      color: 'bg-emerald-600/10 hover:bg-emerald-600/20',
      borderColor: 'border-white/5 hover:border-emerald-500/30',
      glow: 'bg-emerald-500/20'
    },
    {
      title: 'KweekFit',
      description: 'Solution de gestion pour salles de sport.',
      features: ['Gestion des membres', 'Planning des cours', 'Suivi fitness'],
      benefits: 'Améliore l\'engagement client, simplifie la gestion.',
      icon: <Icon name="dumbbell" size={32} className="text-white" />,
      color: 'bg-orange-600/10 hover:bg-orange-600/20',
      borderColor: 'border-white/5 hover:border-orange-500/30',
      glow: 'bg-orange-500/20'
    }
  ];

  return (
    <section id="solutions" className="py-24 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-blue-500 font-medium tracking-wider text-sm uppercase">Nos Produits</span>
          <h2 className="text-4xl md:text-6xl font-oswald font-bold mt-4 mb-6">Solutions & Projets</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-serif">
            Des plateformes dédiées pour transformer votre industrie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group relative rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 border ${project.borderColor} ${project.color} backdrop-blur-md`}
            >
              {/* Subtle Light Glow Behind */}
              <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] transition-all duration-700 opacity-0 group-hover:opacity-100 ${project.glow}`}></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-6 bg-white/5 w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>

                <h3 className="text-2xl font-oswald font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-300 font-serif text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-4 mb-8 flex-grow">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Fonctionnalités</span>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-400">
                          <span className="w-1.5 h-1.5 bg-white/50 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Bénéfices</span>
                    <p className="text-sm text-gray-300 italic">{project.benefits}</p>
                  </div>
                </div>

                <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium transition-all flex items-center justify-center group-hover:border-white/30">
                  Démarrer
                  <Icon name="arrowRight" size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;

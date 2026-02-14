import React from 'react';
import Icon from '../UI/Icon';

const TechStack = () => {
  const categories = [
    {
      title: 'Frontend',
      description: 'Interfaces réactives et modernes.',
      icon: <Icon name="globe" size={24} className="text-blue-400" />,
      techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
    },
    {
      title: 'Backend',
      description: 'Logique serveur robuste et performante.',
      icon: <Icon name="storage" size={24} className="text-green-400" />,
      techs: ['Node.js', 'Python', 'Express', 'Django', 'FastAPI']
    },
    {
      title: 'AI & ML',
      description: 'Intelligence artificielle avancée.',
      icon: <Icon name="bolt" size={24} className="text-purple-400" />,
      techs: ['TensorFlow', 'PyTorch', 'OpenAI API', 'Scikit-learn']
    },
    {
      title: 'DevOps & Cloud',
      description: 'Infrastructure scalable et sécurisée.',
      icon: <Icon name="cloud" size={24} className="text-orange-400" />,
      techs: ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'CI/CD']
    },
    {
      title: 'Databases',
      description: 'Stockage de données optimisé.',
      icon: <Icon name="database" size={24} className="text-yellow-400" />,
      techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase']
    },
    {
      title: 'APIs & Tools',
      description: 'Connectivité et outils de développement.',
      icon: <Icon name="keyboard" size={24} className="text-pink-400" />,
      techs: ['GraphQL', 'REST', 'Git', 'Postman', 'Sentry']
    }
  ];

  return (
    <section id="stack" className="py-24 px-6 border-y border-white/5 bg-purple-500/5 backdrop-blur-md relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-16">
          <div className="md:w-2/3">
            <span className="text-purple-500 font-medium tracking-wider text-sm uppercase">Expertise Technique</span>
            <h2 className="text-4xl font-oswald font-bold mt-4 mb-6 text-white">Technologies & Capacités</h2>
            <p className="text-gray-400 font-serif text-lg leading-relaxed max-w-2xl">
              Nous maîtrisons une stack technologique complète pour livrer des solutions scalables, sécurisées et performantes. 
              Chaque outil est choisi pour maximiser la qualité et l'efficacité.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <div 
              key={index}
              className="glass-panel p-6 rounded-2xl hover:bg-white/[0.03] transition-colors border border-white/5 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl font-oswald font-medium text-white">{cat.title}</h3>
                  <p className="text-xs text-gray-500">{cat.description}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {cat.techs.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/5 hover:border-white/20 hover:text-white transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

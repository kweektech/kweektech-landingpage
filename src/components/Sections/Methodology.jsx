import React from 'react';
import BackgroundOrbs from '../UI/BackgroundOrbs';

const Methodology = () => {
  const steps = [
    { number: 1, title: 'Découverte', desc: 'Analyse approfondie de vos besoins et objectifs.', color: 'border-blue-500', text: 'text-blue-500', shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.5)]' },
    { number: 2, title: 'Design & Prototype', desc: 'Création de maquettes interactives pour valider l\'expérience utilisateur.', color: 'border-purple-500', text: 'text-purple-500', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.5)]' },
    { number: 3, title: 'Développement', desc: 'Codage robuste et scalable avec des technologies de pointe.', color: 'border-pink-500', text: 'text-pink-500', shadow: 'shadow-[0_0_20px_rgba(236,72,153,0.5)]' },
    { number: 4, title: 'Lancement & Suivi', desc: 'Déploiement sécurisé et maintenance continue.', color: 'border-green-500', text: 'text-green-500', shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.5)]' },
  ];

  return (
    <section id="methodology" className="py-24 md:py-32 px-6 relative overflow-visible  ">
      {/* Background Orbs confined to this section */}
      <div className="absolute inset-0 w-full h-full z-0">
          <BackgroundOrbs />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-purple-500 font-medium tracking-wider text-sm uppercase">Comment nous travaillons</span>
          <h2 className="text-4xl md:text-6xl font-oswald font-bold mt-4">Notre Méthodologie</h2>
        </div>

        <div className="relative">
          {/* Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent hidden md:block"></div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16">
                {/* Left Side (Text for Odd, Spacer for Even) */}
                <div className={`flex-1 ${index % 2 === 0 ? 'text-center md:text-right' : 'hidden md:block md:opacity-0'}`}>
                   {index % 2 === 0 && (
                     <>
                        <h3 className="text-2xl font-bold font-oswald mb-2 text-white">{step.number}. {step.title}</h3>
                        <p className="text-gray-400 font-serif">{step.desc}</p>
                     </>
                   )}
                </div>

                {/* Center Number */}
                <div className={`relative z-10 w-12 h-12 rounded-full bg-black border-2 flex items-center justify-center font-bold ${step.color} ${step.text} ${step.shadow}`}>
                  {step.number}
                </div>

                {/* Right Side (Spacer for Odd, Text for Even) */}
                <div className={`flex-1 ${index % 2 !== 0 ? 'text-center md:text-left' : 'hidden md:block md:opacity-0'}`}>
                    {index % 2 !== 0 && (
                     <>
                        <h3 className="text-2xl font-bold font-oswald mb-2 text-white">{step.number}. {step.title}</h3>
                        <p className="text-gray-400 font-serif">{step.desc}</p>
                     </>
                   )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;

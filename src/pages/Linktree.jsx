import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/UI/Icon'

const KWEEK_LINKS = {
  email: 'mailto:kweektechcontact@gmail.com',
  phone1: 'tel:+21629072208',
  phone2: 'tel:+21658805779',
  website: 'https://kweektech.com',
  linkedin: 'https://www.linkedin.com/company/kweektech/',
  github: 'https://github.com/KweekTech',
}

const PARTNER_LINKS = {
  title: 'Photo et Plus',
  email: 'mailto:partner@example.com',
  phone: 'tel:+21692260432',
  displayPhone: '+216 92 260 432 / 73 370 560',
  website: 'https://www.photoetplus.com',
  displayWebsite: 'photoetplus.com',
  instagram: 'https://www.instagram.com/photoetplus/',
}

const ContactItem = ({ icon, title, children, isPartner = false }) => (
  <div
    className={`group flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 border ${
      isPartner
        ? 'bg-black/20 border-white/5 hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]'
        : 'bg-white/5 border-white/10 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]'
    }`}
  >
    <div
      className={`p-3 rounded-xl border flex items-center justify-center h-12 w-12 shrink-0 transition-colors ${
        isPartner
          ? 'bg-white/5 border-white/10 text-white'
          : 'bg-blue-500/10 border-blue-500/20 text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300'
      }`}
    >
      <Icon name={icon} size={20} />
    </div>
    <div className="min-w-0 flex-1">
      <h3
        className={`text-sm font-medium mb-1 uppercase tracking-wider ${isPartner ? 'text-gray-400' : 'text-gray-500'}`}
      >
        {title}
      </h3>
      <div className={`text-sm md:text-base break-all ${isPartner ? 'text-white' : 'text-gray-200'}`}>{children}</div>
    </div>
  </div>
)

export default function Linktree() {
  const { t } = useTranslation()
  const [showCurrentPartner, setShowCurrentPartner] = useState(true)

  const activePartner = showCurrentPartner ? PARTNER_LINKS : FUTURE_PARTNER_LINKS

  return (
    <section className="pt-32 md:pt-40 px-6 pb-24 md:pb-32 relative overflow-visible">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a40] via-[#050510] to-black -z-20"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[100px] animate-float"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white font-sans tracking-tight">Contact</h1>
          <p className="text-gray-400 font-serif text-lg leading-relaxed max-w-2xl mx-auto">
            {t('linktree.subtitle')}
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column (KweekTech) */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/10 relative overflow-hidden flex flex-col gap-6">
            {/* Gradient glow for KweekTech */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <h3 className="text-2xl font-bold text-white mb-2">KweekTech</h3>

            <ContactItem icon="mail" title="Email">
              <a href={KWEEK_LINKS.email} className="hover:text-blue-400 transition-colors">
                kweektechcontact@gmail.com
              </a>
            </ContactItem>

            <ContactItem icon="phone" title="Phone">
              <div className="flex flex-col gap-1">
                <a href={KWEEK_LINKS.phone1} className="hover:text-blue-400 transition-colors">
                  +216 29072208
                </a>
                <a href={KWEEK_LINKS.phone2} className="hover:text-blue-400 transition-colors">
                  +216 58805779
                </a>
              </div>
            </ContactItem>

            <ContactItem icon="globe" title="Website">
              <a
                href={KWEEK_LINKS.website}
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                kweektech.com
              </a>
            </ContactItem>

            <ContactItem icon="users" title="Socials">
              <div className="flex flex-wrap gap-2 mt-1">
                <a
                  href={KWEEK_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-blue-500/20 hover:border-blue-500/30 transition-all flex items-center gap-2 text-gray-300 hover:text-white"
                >
                  <Icon name="linkedin" size={14} /> <span>LinkedIn</span>
                </a>
                <a
                  href={KWEEK_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-purple-500/20 hover:border-purple-500/30 transition-all flex items-center gap-2 text-gray-300 hover:text-white"
                >
                  <Icon name="code" size={14} /> <span>GitHub</span>
                </a>
              </div>
            </ContactItem>
          </div>

          {/* Right Column (Partner) */}
          <div className="rounded-3xl p-6 md:p-8 border border-white/10 relative overflow-hidden flex flex-col gap-6 bg-black/40 backdrop-blur-md transition-all duration-500">
            {/* Subtle monochrome glow */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-white">{activePartner.title}</h3>
              
              {/* Partner Toggle */}
              <div className="bg-white/5 p-1 rounded-full border border-white/10 flex items-center">
                <button
                  onClick={() => setShowCurrentPartner(true)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                    showCurrentPartner ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Partner
                </button>
                
              </div>
            </div>

            <div className="animate-fade-in-up">
                <ContactItem icon="phone" title="Phone" isPartner>
                <a href={activePartner.phone} className="hover:text-gray-300 transition-colors">
                    {activePartner.displayPhone}
                </a>
                </ContactItem>

                <ContactItem icon="globe" title="Website" isPartner>
                <a
                    href={activePartner.website}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-gray-300 transition-colors"
                >
                    {activePartner.displayWebsite}
                </a>
                </ContactItem>

                <ContactItem icon="users" title="Socials" isPartner>
                <div className="flex flex-wrap gap-2 mt-1">
                    <a
                    href={activePartner.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-sm hover:bg-white/20 transition-all flex items-center gap-2 text-gray-300 hover:text-white"
                    >
                    <Icon name="instagram" size={14} /> <span>Instagram</span>
                    </a>
                </div>
                </ContactItem>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

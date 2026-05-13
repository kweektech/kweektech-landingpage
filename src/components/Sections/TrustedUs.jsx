import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Icon from '../UI/Icon'

const trustedBusinesses = [
  { name: 'chichkhan', src: '/chichkhan.svg', url: 'https://chichkhan.kweektech.com' },
  { name: 'first class', src: '/first%20class.webp', url: 'http://firstclass-rentcar.com/' },
  { name: 'jci bennane', src: '/jci%20bennane.png', url: 'https://jcibennane.tn' },
  {
    name: 'makhlouf rent a car',
    src: '/makhlouf%20rent%20a%20car.png',
    url: 'https://www.tunisia-rent-car.tn/',
  },
  {
    name: 'makhlouf travel',
    src: '/makhlouf%20travel.png',
    url: 'https://www.makhlouftravel.kweektech.com/',
  },
  {
    name: 'nacir fredj photography',
    src: '/nacir%20fredj%20photography.png',
    url: 'https://nacirphotography.com',
  },
  { name: 'photo et plus', src: '/photo%20et%20plus.svg', url: 'https://photoetplus.com' },
  { name: 'portofino', src: '/portofino.png' },
  { name: 'the one', src: '/theone.png', url: 'https://theone.kweekserv.com' },
  { name: 'gravo print', src: '/GravoPrint.png' },
  { name: 'jm creation', src: '/JM%20creation.png' },
]

const marqueeBusinesses = [...trustedBusinesses, ...trustedBusinesses]

function TrustLogo({ business, t }) {
  const content = (
    <>
      <div className="flex h-16 sm:h-20 w-full items-center justify-center">
        <img
          src={business.src}
          alt={business.name}
          className="max-h-full max-w-full object-contain opacity-75 transition-all duration-300 hover:opacity-100 hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.18)]"
          loading="lazy"
        />
      </div>
      <span className="text-center text-[11px] uppercase tracking-[0.28em] text-gray-500 transition-colors hover:text-white/80">
        {business.name}
      </span>
    </>
  )

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      className="flex min-w-[10rem] sm:min-w-[11rem] flex-col items-center gap-3 px-3"
    >
      {business.url ? (
        <a
          href={business.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full flex-col items-center gap-3"
          aria-label={t('trustedUs.openWebsite', { name: business.name })}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </motion.div>
  )
}

const TrustedUs = () => {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()

  return (
    <section id="trusted-us" className="relative py-14 md:py-18 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="animate-fade-in-up opacity-0 text-center mb-8" style={{ animationDelay: '0.1s' }}>
          <span className="inline-flex items-center gap-2 text-blue-500 font-medium tracking-[0.28em] text-xs uppercase">
            <Icon name="sparkle" size={12} className="text-blue-500" />
            {t('trustedUs.kicker')}
          </span>
          <h2 className="text-3xl md:text-4xl font-oswald font-bold mt-4 mb-3">{t('trustedUs.title')}</h2>
          <p className="text-gray-400 font-serif text-base md:text-lg max-w-2xl mx-auto">
            {t('trustedUs.subtitle')}
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-black via-black/90 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-black via-black/90 to-transparent z-10" />

          <motion.div
            className="flex w-max items-center gap-8 md:gap-10 py-2"
            initial={{ x: '0%' }}
            animate={reduceMotion ? undefined : { x: '-50%' }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: 'linear', repeatType: 'loop' }
            }
          >
            {marqueeBusinesses.map((business, index) => (
              <TrustLogo key={`${business.name}-${index}`} business={business} t={t} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TrustedUs
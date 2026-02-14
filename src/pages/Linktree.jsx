import React from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/UI/Icon'

const LINKS = {
  email: 'mailto:kweektechcontact@gmail.com',
  phone1: 'tel:+21629072208',
  phone2: 'tel:+21658805779',
  website: 'https://kweektech.com',
  linkedin: 'https://www.linkedin.com/company/kweektech/',
  github: 'https://github.com/KweekTech',
}

export default function Linktree() {
  const { t } = useTranslation()

  return (
    <section className="pt-32 md:pt-40 px-6 pb-24 md:pb-32">
      <div className="max-w-2xl mx-auto">
        <div className="glass-panel rounded-3xl border border-white/10 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative">
            <h1 className="text-4xl md:text-5xl font-oswald font-bold text-white mb-3">
              {t('linktree.title')}
            </h1>
            <p className="text-gray-400 font-serif text-lg mb-10">{t('linktree.subtitle')}</p>

            <div className="space-y-4">
              <a
                href={LINKS.email}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                  <Icon name="mail" size={18} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-gray-500">{t('linktree.email')}</div>
                  <div className="text-sm md:text-base text-gray-200 break-all">kweektechcontact@gmail.com</div>
                </div>
              </a>

              <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                    <Icon name="phone" size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs uppercase tracking-wider text-gray-500">{t('linktree.phone')}</div>
                    <div className="flex flex-col gap-1">
                      <a className="text-sm md:text-base text-gray-200 hover:text-white" href={LINKS.phone1}>
                        +216 29072208
                      </a>
                      <a className="text-sm md:text-base text-gray-200 hover:text-white" href={LINKS.phone2}>
                        +216 58805779
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={LINKS.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                  <Icon name="globe" size={18} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-gray-500">{t('linktree.website')}</div>
                  <div className="text-sm md:text-base text-gray-200 break-all">kweektech.com</div>
                </div>
              </a>

              <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                    <Icon name="users" size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs uppercase tracking-wider text-gray-500">{t('linktree.socials')}</div>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={LINKS.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon name="linkedin" size={18} />
                          <span className="text-sm font-semibold truncate">{t('linktree.linkedin')}</span>
                        </span>
                        <span className="text-sm text-gray-300 truncate">KweekTech</span>
                      </a>

                      <a
                        href={LINKS.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon name="code" size={18} />
                          <span className="text-sm font-semibold truncate">{t('linktree.github')}</span>
                        </span>
                        <span className="text-sm text-gray-300 truncate">KweekTech</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

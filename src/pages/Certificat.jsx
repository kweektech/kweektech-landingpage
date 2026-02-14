import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Icon from '../components/UI/Icon'

import { certificationService } from '../services/certificationService'

function formatKey(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatValue(value) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return JSON.stringify(value, null, 2)
  return String(value)
}

export default function Certificat() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlId = (searchParams.get('id') || '').trim()

  const [inputValue, setInputValue] = useState(urlId)
  const [status, setStatus] = useState('idle')
  const [certification, setCertification] = useState(null)
  const [errorKey, setErrorKey] = useState(null)

  useEffect(() => {
    setInputValue(urlId)
  }, [urlId])

  useEffect(() => {
    let cancelled = false

    async function run() {
      if (!urlId) {
        setStatus('idle')
        setCertification(null)
        setErrorKey(null)
        return
      }

      setStatus('loading')
      setErrorKey(null)

      try {
        const result = await certificationService.getCertificationById(urlId)
        if (cancelled) return

        if (!result) {
          setStatus('notfound')
          setCertification(null)
          return
        }

        setCertification(result)
        setStatus('success')
      } catch (err) {
        if (cancelled) return
        const message = err instanceof Error ? err.message : String(err)
        setCertification(null)
        setStatus('error')
        setErrorKey(message === 'SUPABASE_NOT_CONFIGURED' ? 'cert.configMissing' : 'cert.error')
      }
    }

    run()

    return () => {
      cancelled = true
    }
  }, [urlId])

  const fields = useMemo(() => {
    if (!certification || typeof certification !== 'object') return []
    return Object.entries(certification).filter(([, v]) => v !== null && v !== undefined && v !== '')
  }, [certification])

  const onSubmit = (e) => {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    const trimmed = inputValue.trim()

    if (!trimmed) {
      next.delete('id')
      setSearchParams(next, { replace: true })
      return
    }

    next.set('id', trimmed)
    setSearchParams(next, { replace: true })
  }

  return (
    <section className="pt-32 md:pt-40 px-6 pb-24 md:pb-32">
      <div className="max-w-4xl mx-auto">
        <div className="glass-panel rounded-3xl border border-white/10 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative">
            <h1 className="text-4xl md:text-5xl font-oswald font-bold text-white mb-3">
              {t('cert.title')}
            </h1>
            <p className="text-gray-400 font-serif text-lg mb-8">{t('cert.subtitle')}</p>

            <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="sr-only" htmlFor="cert-id">
                  {t('cert.inputLabel')}
                </label>
                <input
                  id="cert-id"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  placeholder={t('cert.inputPlaceholder')}
                  inputMode="text"
                  autoComplete="off"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition-all hover:bg-gray-200 hover:scale-[1.01]"
              >
                <Icon name="search" size={18} />
                {t('cert.search')}
              </button>
            </form>

            <div className="mt-10">
              {status === 'idle' && (
                <div className="text-sm text-gray-500">{t('cert.helper')}</div>
              )}
              {status === 'loading' && (
                <div className="text-sm text-gray-400">{t('cert.loading')}</div>
              )}
              {status === 'notfound' && (
                <div className="text-sm text-red-300">{t('cert.notFound')}</div>
              )}
              {status === 'error' && (
                <div className="text-sm text-red-300">{t(errorKey || 'cert.error')}</div>
              )}
              {status === 'success' && certification && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <h2 className="text-2xl font-oswald font-bold text-white">
                      {t('cert.resultTitle')}
                    </h2>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500/15 text-green-300 border border-green-500/20">
                      {t('cert.verified')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fields.map(([key, value]) => (
                      <div key={key} className="rounded-xl border border-white/10 bg-black/30 p-4">
                        <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                          {formatKey(key)}
                        </div>
                        <div className="text-sm text-gray-200 whitespace-pre-wrap break-words">
                          {formatValue(value)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

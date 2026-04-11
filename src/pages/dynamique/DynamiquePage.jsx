import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import backgroundImage from './assets/background.png'
import logoImage from './assets/logo-kweektech.png'
import reviewsData from './reviews.json'

const STORAGE_KEY = 'dynamique_used_ids'
const PLACE_ID = 'ChIJwx6dy3dtAhMR48TxEmBgcvc'
const FALLBACK_REVIEW = {
  id: null,
  review_text: 'Service exceptionnel, agence tres professionnelle !',
}

const readUsedIds = () => {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY)
    if (!rawValue) return []

    const parsedValue = JSON.parse(rawValue)
    if (!Array.isArray(parsedValue)) return []

    return parsedValue.filter((id) => Number.isInteger(id))
  } catch {
    return []
  }
}

const writeUsedIds = (usedIds) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(usedIds))
  } catch {
  }
}

const pickNextReview = (excludeIds, usedIds) => {
  const availableReviews = reviewsData
    .filter((review) => review.status === 'unused')
    .filter((review) => !usedIds.includes(review.id))

  if (availableReviews.length === 0) {
    return FALLBACK_REVIEW
  }

  let selectionPool = availableReviews.filter((review) => !excludeIds.includes(review.id))
  if (selectionPool.length === 0) {
    selectionPool = availableReviews
  }

  return selectionPool.sort((a, b) => a.id - b.id)[0] ?? FALLBACK_REVIEW
}

export default function DynamiquePage() {
  const navigate = useNavigate()
  const [reviewText, setReviewText] = useState('Chargement de votre avis...')
  const [reviewId, setReviewId] = useState(null)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [seenIds, setSeenIds] = useState([])
  const [usedIds, setUsedIds] = useState([])

  const totalAvailableCount = useMemo(() => {
    return reviewsData.filter((review) => review.status === 'unused').length
  }, [])

  const remainingCount = useMemo(() => {
    const remainingReviews = reviewsData
      .filter((review) => review.status === 'unused')
      .filter((review) => !usedIds.includes(review.id))

    return remainingReviews.length
  }, [usedIds])

  const applyReview = useCallback((excludeIds, currentUsedIds) => {
    setReviewText('Recherche d\'un nouvel avis...')

    const nextReview = pickNextReview(excludeIds, currentUsedIds)
    setReviewText(nextReview.review_text)
    setReviewId(nextReview.id)

    if (nextReview.id && !excludeIds.includes(nextReview.id)) {
      setSeenIds([...excludeIds, nextReview.id])
      return
    }

    setSeenIds(excludeIds)
  }, [])

  useEffect(() => {
    const initialUsedIds = readUsedIds()
    setUsedIds(initialUsedIds)
    applyReview([], initialUsedIds)
  }, [applyReview])

  const handleNextReview = () => {
    applyReview(seenIds, usedIds)
  }

  const handleReset = () => {
    writeUsedIds([])
    setUsedIds([])
    applyReview([], [])
  }

  const handleReturn = () => {
    if (window.history.length > 1) {
      navigate(-1)
      return
    }

    navigate('/')
  }

  const handleAction = async () => {
    setIsRedirecting(true)

    if (reviewId) {
      const nextUsedIds = Array.from(new Set([...usedIds, reviewId]))
      writeUsedIds(nextUsedIds)
      setUsedIds(nextUsedIds)
    }

    try {
      await navigator.clipboard.writeText(reviewText)
    } catch {
    }

    window.location.href = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`
  }

  return (
    <section
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-28"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/65" />

      <button
        type="button"
        onClick={handleReturn}
        className="absolute left-4 top-6 z-20 rounded-full border border-white/40 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur transition-colors hover:bg-black/60"
      >
        Retour
      </button>

      <div className="relative z-10 mx-auto w-full max-w-sm rounded-[1.5rem] border border-gray-100 bg-white p-5 text-center text-gray-800 shadow-2xl sm:p-8">
        <div className="mb-3 text-3xl text-yellow-400">★★★★★</div>
        <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-gray-900">Modele Dynamique</h1>
        <p className="mb-4 text-xs font-semibold text-gray-500">
          {remainingCount} / {totalAvailableCount} avis disponibles
        </p>

        <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase text-blue-600">Votre avis</p>
            <button
              type="button"
              onClick={handleNextReview}
              disabled={isRedirecting}
              className="rounded bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Changer
            </button>
          </div>

          <div className="max-h-48 overflow-y-auto pr-1">
            <p className="break-words text-left text-sm italic leading-relaxed text-gray-700">
              "{reviewText}"
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAction}
          disabled={isRedirecting}
          className={`flex w-full flex-col items-center justify-center rounded-xl py-4 font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-80 ${
            isRedirecting ? 'bg-green-500' : 'bg-blue-600'
          }`}
        >
          {isRedirecting ? (
            <span className="text-lg">Redirection...</span>
          ) : (
            <>
              <span className="text-lg">1. Copier le texte</span>
              <span className="text-sm font-normal opacity-90">+ Ouvrir Google Maps</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={isRedirecting}
          className="mt-3 w-full rounded-xl border border-gray-300 py-2 text-xs font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Reinitialiser la demo
        </button>

        {isRedirecting && (
          <p className="mt-4 text-sm font-bold text-green-600">
            Maintenez appuye sur Google Maps puis collez le texte.
          </p>
        )}

        <div className="mt-7 flex flex-col items-center justify-center opacity-90 transition-opacity duration-300">
          <span className="mb-2 text-[11px] font-semibold text-gray-500">Powered by</span>
          <a
            href="https://kweektech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 flex items-center justify-center transition-transform hover:scale-105"
          >
            <img src={logoImage} alt="KweekTech" className="h-8" />
          </a>
          <div className="flex min-w-0 flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] font-semibold text-gray-600">
            <a href="tel:+21629072208" className="hover:text-blue-600">+216 29 072 208</a>
            <a href="tel:+21658805779" className="hover:text-blue-600">+216 58 805 779</a>
          </div>
        </div>
      </div>
    </section>
  )
}

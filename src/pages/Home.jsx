import React, { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import WelcomeScreen from '../components/UI/WelcomeScreen'
import Hero from '../components/Sections/Hero'
import TrustedUs from '../components/Sections/TrustedUs'
import Solutions from '../components/Sections/Solutions'
/* import Services from '../components/Sections/Services' */
import TechStack from '../components/Sections/TechStack'
import Industries from '../components/Sections/Industries'
import Methodology from '../components/Sections/Methodology'
import Contact from '../components/Sections/Contact'

export default function Home() {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return !window.sessionStorage.getItem('kweek_welcome_shown')
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!isLoading) return
    try {
      window.sessionStorage.setItem('kweek_welcome_shown', '1')
    } catch {
    }

    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 3500)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isLoading])

  return (
    <>
      <AnimatePresence>{isLoading && <WelcomeScreen />}</AnimatePresence>
      <Hero />
      <TrustedUs />
      <Solutions />
      {/* <Services /> */}
      <TechStack />
      <Industries />
      <Methodology />
      <Contact />
    </>
  )
}

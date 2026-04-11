import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import ScrollToHash from './components/UI/ScrollToHash'
import SubtleBackground from './components/UI/SubtleBackground'

import Home from './pages/Home'
import Certificat from './pages/Certificat'
import Linktree from './pages/Linktree'
import DynamiquePage from './pages/dynamique/DynamiquePage'

function AppContent() {
  const location = useLocation()
  const isDynamiqueRoute = location.pathname.startsWith('/dynamique')

  return (
    <div className="antialiased overflow-x-hidden selection:bg-black selection:text-white text-white font-sans">
      <SubtleBackground />
      <ScrollToHash />
      {!isDynamiqueRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/certificat" element={<Certificat />} />
        <Route path="/linktree" element={<Linktree />} />
        <Route path="/dynamique" element={<DynamiquePage />} />
      </Routes>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  )
}

export default App

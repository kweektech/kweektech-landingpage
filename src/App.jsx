import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import ScrollToHash from './components/UI/ScrollToHash'
import SubtleBackground from './components/UI/SubtleBackground'

import Home from './pages/Home'
import Certificat from './pages/Certificat'
import Linktree from './pages/Linktree'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="antialiased overflow-x-hidden selection:bg-black selection:text-white text-white font-sans">
        <SubtleBackground />
        <ScrollToHash />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/certificat" element={<Certificat />} />
          <Route path="/linktree" element={<Linktree />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App

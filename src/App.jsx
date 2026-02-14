import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import SubtleBackground from './components/UI/SubtleBackground'

import Home from './pages/Home'
import Certificat from './pages/Certificat'

function App() {
  return (
    <BrowserRouter>
      <div className="antialiased overflow-x-hidden selection:bg-black selection:text-white text-white font-sans">
        <SubtleBackground />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/certificat" element={<Certificat />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App

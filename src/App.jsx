import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Idols from './components/Idols'
import Menu from './components/Menu'
import Directory from './components/Directory'
import Footer from './components/Footer'
import DogDetail from './components/DogDetail'
import data from './data/data.json'
import translations from './translations'
import './App.css'

function App() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <Router>
      <div className="App">
        <Navigation lang={lang} setLang={setLang} t={t} />

        <Routes>
          <Route path="/" element={
            <div className="container">
              <section id="hero" className="hero-section fadeIn">
                <div className="hero-grid">
                  <div className="hero-content">
                    <h1 className="hero-title">{t.heroTitle}</h1>
                    <p className="hero-subtitle">{t.heroSubTitle}</p>
                    <p className="hero-info-bar">{t.heroInfo}</p>
                    
                    <div className="hero-main-categories">
                    </div>
                  </div>
                  <div className="hero-visual">
                     <div className="video-placeholder" aria-label="Video: Happy Dogs & Gelato">
                        <span className="play-icon">▶</span>
                        <img src="/greet.jpeg" alt="Happy dogs and gelato at YEPO" />
                     </div>
                  </div>
                </div>
              </section>

              <section id="about" className="about-section fadeIn">
                <h2>{t.sections.about}</h2>
                <p>{t.aboutText}</p>
              </section>

              <div className="divider-p1"></div>

              <div id="idols" className="fadeIn">
                <h2 className="section-title">{t.sections.idols}</h2>
                <Idols idols={data.idol} t={t} />
              </div>

              <div className="divider-s2"></div>

              <div id="menu" className="fadeIn">
                <h2 className="section-title">{t.sections.menu}</h2>
                <Menu menu={data.menu} t={t} lang={lang} />
              </div>
            </div>
          } />
          <Route path="/dogs/:dogName" element={<DogDetail />} />
        </Routes>

        <Footer lang={lang} t={t} />
      </div>
    </Router>
  )
}

export default App

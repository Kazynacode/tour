import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { useLang } from '../i18n';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop',
    title: 'Исландия',
  },
  {
    image: 'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?q=80&w=1200&auto=format&fit=crop',
    title: 'Будапешт, Венгрия',
  },
  {
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop',
    title: 'Исландия + Будапешт',
  },
  {
    image: 'https://images.unsplash.com/photo-1569700524396-635d13e2ce3c?q=80&w=1200&auto=format&fit=crop',
    title: 'Будапешт, Парламент',
  },
  {
    image: 'https://images.unsplash.com/photo-1520769669658-f07657f5a307?q=80&w=1200&auto=format&fit=crop',
    title: 'Исландия, Северное сияние',
  }
];

export default function Hero() {
  const { t } = useLang();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Background Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      {/* Background Ken Burns Slideshow */}
      <div className="hero-slider">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.image} alt={slide.title} className="hero-slide-img" />
          </div>
        ))}
      </div>

      <div className="floating-item item-1 animate-float-slow">✈️</div>
      <div className="floating-item item-2 animate-float">🧭</div>

      {/* Hero Content */}
      <div className="hero-content">
        <span className="hero-badge">{t.hero.badge}</span>
        <h1 className="hero-title">
          {t.hero.titlePre}<span>{t.hero.titleSpan}</span>{t.hero.titlePost}
        </h1>
        <p className="hero-desc">
          {t.hero.desc}
        </p>

        <div className="hero-ctas">
          <a href="#tours" className="glow-btn">
            <Compass size={18} />
            <span>{t.hero.chooseTour}</span>
          </a>
          <a href="https://wa.me/77781090066" target="_blank" rel="noreferrer" className="hero-secondary-btn">
            <span>{t.hero.freeConsult}</span>
          </a>
        </div>

      </div>
    </section>
  );
}

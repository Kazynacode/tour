import React, { useState } from 'react';
import { Calendar, Shield, CreditCard, ChevronRight, MessageCircle, MapPin } from 'lucide-react';
import { useLang } from '../i18n';

import featureImageUK from '../assets/WhatsApp Image 2026-07-15 at 15.32.07.jpeg';
import featureImageSA from '../assets/WhatsApp Image 2026-07-15 at 15.32.07 (1).jpeg';
import featureImageAfrica from '../assets/WhatsApp Image 2026-07-15 at 15.32.07 (2).jpeg';
import featureImageSwiss from '../assets/WhatsApp Image 2026-07-15 at 15.32.16.jpeg';
import featureImageSouthEurope from '../assets/R (2).jpg';
import featureImageEuroRiviera from '../assets/Снимок экрана 2026-07-24 000920.png';
import featureImageWestEurope from '../assets/Снимок экрана 2026-07-24 001407.png';

const TOURS_DATA = [
  {
    id: 'asia',
    priceMin: 1100000,
    priceMax: 1100000,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop',
    keywords: ['азия', 'бали', 'сингапур', 'куала-лумпур', 'индонезия', 'малайзия']
  },
  {
    id: 'iceland',
    priceMin: 1600000,
    priceMax: 1700000,
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=600&auto=format&fit=crop',
    keywords: ['исландия', 'рейкьявик', 'будапешт', 'венгрия', 'европа', 'еуропа', 'ледники']
  },
  {
    id: 'usa',
    priceMin: 3200000,
    priceMax: 3400000,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop',
    keywords: ['сша', 'ақш', 'америка', 'нью-йорк', 'вегас', 'лос-анджелес', 'сан-франциско', 'road trip']
  },
  {
    id: 'asia-east',
    priceMin: 1590000,
    priceMax: 1790000,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
    keywords: ['корея', 'япония', 'жапония', 'токио', 'сеул', 'киото', 'осака', 'пусан', 'сакура']
  },
  {
    id: 'uk',
    priceMin: 1600000,
    priceMax: 1800000,
    image: featureImageUK,
    keywords: ['великобритания', 'ұлыбритания', 'лондон', 'англия', 'шотландия', 'эдинбург', 'манчестер', 'ливерпуль', 'weeknd', 'ariana']
  },
  {
    id: 'south-america-autumn',
    priceMin: 2750000,
    priceMax: 3350000,
    image: featureImageSA,
    keywords: ['южная америка', 'рио', 'игуасу', 'патагония', 'бразилия', 'аргентина']
  },
  {
    id: 'south-america-newyear',
    priceMin: 2750000,
    priceMax: 3350000,
    image: featureImageSA,
    keywords: ['южная америка', 'рио', 'игуасу', 'патагония', 'бразилия', 'аргентина', 'новый год']
  },
  {
    id: 'africa-expedition',
    priceMin: 2700000,
    priceMax: 3400000,
    image: featureImageAfrica,
    keywords: ['африка', 'сафари', 'саванна', 'слоны', 'экспедиция']
  },
  {
    id: 'switzerland',
    priceMin: 1800000,
    priceMax: 1800000,
    image: featureImageSwiss,
    keywords: ['швейцария', 'альпы', 'европа', 'горы']
  },
  {
    id: 'south-europe',
    priceMin: 1500000,
    priceMax: 1700000,
    image: featureImageSouthEurope,
    keywords: ['южная европа', 'европа', 'гранд тур', 'италия', 'испания', 'франция']
  },
  {
    id: 'euro-riviera',
    priceMin: 1500000,
    priceMax: 1700000,
    image: featureImageEuroRiviera,
    keywords: ['евро ривьера', 'европа', 'ривьера', 'франция', 'италия', 'монако']
  },
  {
    id: 'west-europe',
    priceMin: 1500000,
    priceMax: 1700000,
    image: featureImageWestEurope,
    keywords: ['западная европа', 'европа', 'гранд тур', 'франция', 'париж', 'германия']
  }
];

export default function Tours({ onOpenKaspiPay }) {
  const { t } = useLang();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter logic based on Category selection
  const getFilteredTours = () => {
    let tours = TOURS_DATA;

    // Filter by Category tabs
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'europe') {
        tours = tours.filter(t => t.id === 'iceland' || t.id === 'uk' || t.id === 'switzerland' || t.id === 'south-europe' || t.id === 'euro-riviera' || t.id === 'west-europe');
      } else if (selectedCategory === 'asia') {
        tours = tours.filter(t => t.id === 'asia' || t.id === 'asia-east');
      } else if (selectedCategory === 'americas') {
        tours = tours.filter(t => t.id === 'usa' || t.id === 'south-america-autumn' || t.id === 'south-america-newyear');
      } else if (selectedCategory === 'africa') {
        tours = tours.filter(t => t.id === 'africa-expedition');
      }
    }

    return tours;
  };

  const filteredTours = getFilteredTours();

  const handleWhatsAppBooking = (tour) => {
    const info = t.tours.data[tour.id];
    const text = t.wa.booking(info.title, info.destinations, info.dates[0]);
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  return (
    <section id="tours" className="section-container">
      <div className="section-header reveal">
        <span className="section-subtitle">{t.tours.subtitle}</span>
        <h2 className="section-title">
          {t.tours.titlePre}<span>{t.tours.titleSpan}</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
          {t.tours.desc}
        </p>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginBottom: '3rem', flexWrap: 'wrap' }} className="reveal">
        {['all', 'europe', 'asia', 'americas', 'africa'].map((tabId) => (
          <button
            key={tabId}
            onClick={() => setSelectedCategory(tabId)}
            style={{
              padding: '0.6rem 1.4rem',
              borderRadius: '50px',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: selectedCategory === tabId ? 'var(--gradient-gold-teal)' : 'rgba(255,255,255,0.03)',
              color: selectedCategory === tabId ? 'var(--text-dark)' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: selectedCategory === tabId ? 'transparent' : 'var(--glass-border)'
            }}
          >
            {t.tours.tabs[tabId]}
          </button>
        ))}
      </div>

      {/* Tours Grid */}
      <div className="tours-grid reveal">
        {filteredTours.map((tour) => {
          const info = t.tours.data[tour.id];
          return (
            <div key={tour.id} className="tour-card glass-panel">
              <div
                className="tour-card-bg"
                style={{ backgroundImage: `url("${tour.image}")` }}
              />

              <div className="tour-card-content">
                <span className="tour-tag">{info.tag}</span>
                <h3 className="tour-title">{info.title}</h3>
                <p className="tour-destinations">{info.destinations}</p>

                <ul className="tour-details-list">
                  {info.details.map((detail, idx) => (
                    <li key={idx} className="tour-detail-item">
                      <Shield size={14} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="tour-footer">
                  <div className="tour-price-box">
                    <div>
                      <span className="price-label">{t.tours.booking}</span>
                      <span className="price-val">
                        {tour.priceMin === 0 && tour.priceMax === 0 ? (
                          t.tours.priceOnRequest
                        ) : tour.priceMin === tour.priceMax ? (
                          `${tour.priceMin.toLocaleString('ru-RU')} тг`
                        ) : (
                          `${t.tours.priceFrom} ${tour.priceMin.toLocaleString('ru-RU')} тг`
                        )}
                      </span>
                      {tour.id === 'switzerland' && t.tours.prepaymentNote && (
                        <span style={{ display: 'block', fontSize: '0.72rem', color: '#fca34d', marginTop: '0.2rem', fontWeight: '600' }}>
                          {t.tours.prepaymentNote}
                        </span>
                      )}
                    </div>
                    {tour.priceMin !== tour.priceMax && tour.priceMax !== 0 && (
                      <div style={{ textAlign: 'right' }}>
                        <span className="price-label">{t.tours.standard}</span>
                        <span className="price-val" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                          {tour.priceMax.toLocaleString('ru-RU')} тг
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="tour-actions">
                    <button
                      className="wa-book-btn"
                      onClick={() => handleWhatsAppBooking(tour)}
                    >
                      <MessageCircle size={14} />
                      <span>{t.tours.program}</span>
                    </button>

                    <button
                      className="kaspi-btn"
                      style={{ fontSize: '0.8rem', padding: '0.65rem 0.8rem' }}
                      onClick={() => onOpenKaspiPay(tour.id)}
                    >
                      <CreditCard size={14} fill="currentColor" />
                      <span>{t.tours.buy}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Map, PhoneCall } from 'lucide-react';
import { useLang } from '../i18n';
import featureImage1 from '../assets/WhatsApp Image 2026-07-14 at 23.45.30.jpeg';
import featureImage2 from '../assets/WhatsApp Image 2026-07-14 at 23.45.37.jpeg';
import featureImage3 from '../assets/WhatsApp Image 2026-07-14 at 23.45.44.jpeg';
import featureImage4 from '../assets/WhatsApp Image 2026-07-14 at 23.45.22.jpeg';

export default function Reviews() {
  const { t } = useLang();
  const [currentIdx, setCurrentIdx] = useState(0);

  const reviewsData = t.reviews.items;

  const imageMap = {
    'WhatsApp Image 2026-07-14 at 23.45.30.jpeg': featureImage1,
    'WhatsApp Image 2026-07-14 at 23.45.37.jpeg': featureImage2,
    'WhatsApp Image 2026-07-14 at 23.45.44.jpeg': featureImage3,
    'WhatsApp Image 2026-07-14 at 23.45.22.jpeg': featureImage4
  };

  const prevReview = () => {
    setCurrentIdx(prev => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const nextReview = () => {
    setCurrentIdx(prev => (prev + 1) % reviewsData.length);
  };

  const review = reviewsData[currentIdx];

  return (
    <section id="reviews" style={{ background: 'var(--bg-navy)' }}>
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-subtitle">{t.reviews.subtitle}</span>
          <h2 className="section-title">
            {t.reviews.titlePre}<span>{t.reviews.titleSpan}</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            {t.reviews.desc}
          </p>
        </div>

        <div className="reviews-slider-container reveal">
          <button className="review-nav-btn btn-prev" onClick={prevReview} aria-label="Previous review">
            <ChevronLeft size={20} />
          </button>

          <div className="review-card glass-panel">
            <div className="review-quote-icon">“</div>

            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>

            <p className="review-text">
              "{review.text}"
            </p>

            <div className="review-user-info">
              <img src={review.avatar} alt={review.name} className="review-avatar" />
              <div>
                <h4 className="review-name">{review.name}</h4>
                <p className="review-tour-name">{review.tour}</p>
              </div>
            </div>
          </div>

          <button className="review-nav-btn btn-next" onClick={nextReview} aria-label="Next review">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Online Services Section */}
        <div className="online-services-section reveal" style={{ marginTop: '5rem', marginBottom: '3rem' }}>
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <span className="section-subtitle">{t.onlineServices.subtitle}</span>
            <h3 className="section-title" style={{ fontSize: '2.2rem' }}>
              {t.onlineServices.titlePre}<span>{t.onlineServices.titleSpan}</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', maxWidth: '600px', margin: '0.75rem auto 0' }}>
              {t.onlineServices.desc}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {/* Route Creation Card */}
            <div className="glass-panel" style={{
              padding: '2.5rem',
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 242, 254, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
            }}>
              <div>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(0, 242, 254, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--secondary)',
                  marginBottom: '1.5rem'
                }}>
                  <Map size={30} />
                </div>
                <h4 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--text-light)' }}>
                  {t.onlineServices.route.title}
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {t.onlineServices.route.desc}
                </p>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '1.5rem',
                marginTop: '1rem'
              }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.tours.standard}</span>
                <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--primary)' }}>
                  {t.onlineServices.route.price}
                </span>
              </div>
            </div>

            {/* Online Support Card */}
            <div className="glass-panel" style={{
              padding: '2.5rem',
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(230, 173, 66, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
            }}>
              <div>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: 'rgba(230, 173, 66, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  marginBottom: '1.5rem'
                }}>
                  <PhoneCall size={30} />
                </div>
                <h4 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--text-light)' }}>
                  {t.onlineServices.support.title}
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {t.onlineServices.support.desc}
                </p>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '1.5rem',
                marginTop: '1rem'
              }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.tours.standard}</span>
                <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--primary)' }}>
                  {t.onlineServices.support.price}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Features Icons */}
        <div className="features-grid" style={{ marginTop: '6rem' }}>
          {t.reviews.features.map((feature, idx) => (
           <div key={idx} className="feature-card glass-panel reveal">
              {imageMap[feature.icon] ? (
                <img src={imageMap[feature.icon]} alt={feature.title} className="feature-image" />
              ) : (
                <div className="feature-icon">{feature.icon}</div>
              )}
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

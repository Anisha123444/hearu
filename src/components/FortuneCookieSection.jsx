import React, { useState } from 'react';
import { generateFortuneCookie } from '../lib/geminiApi';

const fortuneCategories = [
  { id: 'healing', label: 'Healing', icon: '🌊' },
  { id: 'love', label: 'Love & Union', icon: '💕' },
  { id: 'confidence', label: 'Confidence', icon: '☀️' },
  { id: 'motivation', label: 'Motivation', icon: '🍃' },
  { id: 'self-growth', label: 'Self-Growth', icon: '🌸' },
  { id: 'emotional guidance', label: 'Inner Peace', icon: '🌙' }
];

const FortuneCookieSection = ({ globalZodiac }) => {
  const [category, setCategory] = useState('self-growth');
  const [cookieState, setCookieState] = useState('intact'); // intact, shaking, cracked
  const [fortune, setFortune] = useState('');
  const [loading, setLoading] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [butterflies, setButterflies] = useState([]);

  const crackCookie = async () => {
    if (loading || cookieState !== 'intact') return;

    setCookieState('shaking');
    setLoading(true);
    setFortune('');
    setSparkles([]);
    setButterflies([]);

    // Get the personalized fortune from Gemini
    try {
      const zodiacName = globalZodiac?.name || 'Unknown';
      const fortunePromise = generateFortuneCookie(category, 'reflective', zodiacName);

      // Play shake animation for 0.8s, then trigger crack
      setTimeout(async () => {
        setCookieState('cracked');
        
        // Spawn golden spark explosion particles
        const newSparkles = Array.from({ length: 25 }, (_, i) => ({
          id: i,
          angle: Math.random() * 360,
          speed: 80 + Math.random() * 100,
          scale: 0.5 + Math.random() * 0.8,
          delay: Math.random() * 0.1
        }));
        setSparkles(newSparkles);

        // Spawn emergent butterflies
        const newButterflies = Array.from({ length: 4 }, (_, i) => ({
          id: i,
          pathId: (i % 3) + 1,
          color: ['#D4A843', '#FFCBA4', '#48D1CC', '#FFF8E7'][i],
          delay: 0.1 + i * 0.2,
          scale: 0.7 + Math.random() * 0.4
        }));
        setButterflies(newButterflies);

        const result = await fortunePromise;
        setFortune(result);
        setLoading(false);
      }, 900);

    } catch (e) {
      console.error(e);
      setFortune("Trust your timing. Today carries quiet magic.");
      setCookieState('cracked');
      setLoading(false);
    }
  };

  const resetCookie = () => {
    setCookieState('intact');
    setFortune('');
    setSparkles([]);
    setButterflies([]);
  };

  return (
    <section id="fortune-cookie" className="section fortune-cookie-section">
      <div className="section-divider" />
      <h2 className="section-title">Fortune Cookie</h2>
      <p className="section-sub">Crack open a dreamy golden cookie to discover the universe's whisper</p>

      <div className="fortune-layout">
        {/* Category Selector */}
        <div className="fortune-sidebar glass">
          <h3>Choose a Fortune Realm</h3>
          <p>Direct the golden dust toward a specific aspect of your journey:</p>
          <div className="fortune-category-grid">
            {fortuneCategories.map(cat => (
              <button 
                key={cat.id} 
                className={`fortune-cat-card ${category === cat.id ? 'active' : ''}`}
                onClick={() => {
                  if (cookieState === 'intact') setCategory(cat.id);
                }}
                disabled={cookieState !== 'intact'}
              >
                <span className="fc-icon">{cat.icon}</span>
                <span className="fc-label">{cat.label}</span>
              </button>
            ))}
          </div>
          {cookieState !== 'intact' && (
            <button className="btn btn-outline btn-sm reset-cookie-btn" onClick={resetCookie}>
              🥠 Crack Another Cookie
            </button>
          )}
        </div>

        {/* Fortune Cookie Interactive SVG and Particles */}
        <div className="fortune-interactive-area">
          <div className="cookie-visual-container">
            {/* Sparkles Explosion Overlay */}
            {sparkles.map(sp => (
              <div 
                key={sp.id} 
                className="golden-sparkle"
                style={{
                  '--angle': `${sp.angle}deg`,
                  '--speed': `${sp.speed}px`,
                  transform: `scale(${sp.scale})`,
                  animationDelay: `${sp.delay}s`
                }}
              />
            ))}

            {/* Flying Butterflies */}
            {butterflies.map(b => (
              <div 
                key={b.id} 
                className={`emergent-butterfly path-${b.pathId}`}
                style={{
                  animationDelay: `${b.delay}s`,
                  transform: `scale(${b.scale})`,
                  color: b.color
                }}
              >
                <div className="b-wings">
                  <div className="b-wing-left" style={{ backgroundColor: b.color }} />
                  <div className="b-wing-right" style={{ backgroundColor: b.color }} />
                </div>
                <div className="b-trail" style={{ color: b.color }} />
              </div>
            ))}

            {/* Cookie Graphics Wrapper */}
            <div 
              className={`fortune-cookie-graphic ${cookieState}`}
              onClick={crackCookie}
              style={{ cursor: cookieState === 'intact' ? 'pointer' : 'default' }}
            >
              {/* Left Half of Cookie */}
              <div className="cookie-half left">
                <svg viewBox="0 0 100 100" className="cookie-svg">
                  <defs>
                    <linearGradient id="cookieGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F9D976" />
                      <stop offset="60%" stopColor="#E9B646" />
                      <stop offset="100%" stopColor="#C49022" />
                    </linearGradient>
                  </defs>
                  {/* Left wing flap of fortune cookie */}
                  <path d="M50 30 C30 25, 10 40, 15 65 C18 78, 38 85, 50 70 Z" fill="url(#cookieGradLeft)" />
                  {/* Outer shade */}
                  <path d="M50 30 C45 35, 42 45, 50 70" stroke="#C49022" strokeWidth="2" fill="none" opacity="0.6" />
                </svg>
              </div>

              {/* Right Half of Cookie */}
              <div className="cookie-half right">
                <svg viewBox="0 0 100 100" className="cookie-svg">
                  <defs>
                    <linearGradient id="cookieGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFE082" />
                      <stop offset="60%" stopColor="#E9B646" />
                      <stop offset="100%" stopColor="#A07010" />
                    </linearGradient>
                  </defs>
                  {/* Right wing flap of fortune cookie */}
                  <path d="M50 30 C70 25, 90 40, 85 65 C82 78, 62 85, 50 70 Z" fill="url(#cookieGradRight)" />
                  {/* Inner crack crease details */}
                  <path d="M50 30 C55 35, 58 45, 50 70" stroke="#8A5A0A" strokeWidth="2.5" fill="none" opacity="0.8" />
                </svg>
              </div>

              {/* Dreamy Ambient Sunlight Glow around intact cookie */}
              {cookieState === 'intact' && (
                <div className="cookie-ambient-glow" />
              )}

              {/* Prompt Text */}
              {cookieState === 'intact' && (
                <div className="cookie-click-prompt">Click to Crack</div>
              )}
            </div>

            {/* Fortune Slip reveal (slides out behind cracked cookie halves) */}
            {cookieState === 'cracked' && (
              <div className="fortune-slip glass-gold glow-border reveal">
                <div className="fortune-slip-border" />
                <div className="fortune-slip-content">
                  <div className="fs-header">🥠 Cosmic Fortune slip</div>
                  {loading ? (
                    <div className="fs-loader">
                      <div className="spinner" />
                      <span>Reading Golden Dust...</span>
                    </div>
                  ) : (
                    <>
                      <p className="fs-text">"{fortune}"</p>
                      <div className="fs-lucky-numbers">
                        <span>Lucky Colors: Gold & Jade</span> · <span>Tide: Calm</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FortuneCookieSection;

import React, { useState, useEffect } from 'react';
import { generateCrystalBallGuidance } from '../lib/geminiApi';
import { zodiacSigns } from '../data/zodiacData';

const moods = [
  { emoji: '🌸', name: 'Peaceful' },
  { emoji: '🌊', name: 'Overwhelmed' },
  { emoji: '🍃', name: 'Growing' },
  { emoji: '🌙', name: 'Reflective' },
  { emoji: '☀️', name: 'Joyful' }
];

const categories = [
  { id: 'emotional guidance', label: 'Heart Guidance', icon: '💕' },
  { id: 'self-love messages', label: 'Self-Love', icon: '🌸' },
  { id: 'healing advice', label: 'Ocean Healing', icon: '🌊' },
  { id: 'motivation', label: 'Forest Motivation', icon: '🍃' },
  { id: 'reflection prompts', label: 'Deep Reflection', icon: '🌙' }
];

const CrystalBallSection = ({ globalZodiac, setGlobalZodiac }) => {
  const [mood, setMood] = useState('Reflective');
  const [zodiac, setZodiac] = useState(globalZodiac?.name || 'Pisces');
  const [category, setCategory] = useState('emotional guidance');
  
  const [isGlowing, setIsGlowing] = useState(false);
  const [guidance, setGuidance] = useState('');
  const [loading, setLoading] = useState(false);
  const [butterflies, setButterflies] = useState([]);
  const [sparkles, setSparkles] = useState([]);

  // Sync with global zodiac if it changes
  useEffect(() => {
    if (globalZodiac?.name) {
      setZodiac(globalZodiac.name);
    }
  }, [globalZodiac]);

  const handleTouchBall = async () => {
    if (loading || isGlowing) return;
    
    setIsGlowing(true);
    setLoading(true);
    setGuidance('');
    setButterflies([]);
    setSparkles([]);

    // 1. Slow glow starts
    // 2. Spawn initial particles around the ball
    const initialSparkles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: 0,
      y: 0,
      angle: (i * 360) / 15 + Math.random() * 20,
      distance: 50 + Math.random() * 50,
      delay: Math.random() * 0.3,
      size: 3 + Math.random() * 4
    }));
    setSparkles(initialSparkles);

    // Call Gemini API
    try {
      const result = await generateCrystalBallGuidance(mood, zodiac, 'Mindful Breathing', category);
      
      // 3. Butterflies emerge when the reading is ready
      setTimeout(() => {
        const activeButterflies = Array.from({ length: 6 }, (_, i) => ({
          id: i,
          pathId: (i % 3) + 1, // assign path 1, 2, or 3
          color: ['#48D1CC', '#FFCBA4', '#A8B5A0', '#D4A843', '#87CEEB', '#FFF8E7'][i],
          delay: i * 0.25,
          scale: 0.8 + Math.random() * 0.4
        }));
        
        setButterflies(activeButterflies);
        setGuidance(result);
        setLoading(false);
        
        // Glow resolves gently after some time
        setTimeout(() => {
          setIsGlowing(false);
        }, 3000);
      }, 1000); // Small delay to feel the magical buildup

    } catch (e) {
      console.error(e);
      setLoading(false);
      setIsGlowing(false);
    }
  };

  return (
    <section id="crystal-ball" className="section crystal-ball-section">
      <div className="section-divider" />
      <h2 className="section-title">Crystal Ball Guidance</h2>
      <p className="section-sub">Peer into the forest light and ocean mist for personalized clarity</p>

      <div className="crystal-grid">
        {/* Left Side: Custom Selection Panels */}
        <div className="crystal-controls glass">
          <h3>Personalize Your Guidance</h3>
          
          <div className="control-group">
            <label>How is your heart feeling today?</label>
            <div className="mood-selector">
              {moods.map(m => (
                <button 
                  key={m.name} 
                  className={`mood-pill ${mood === m.name ? 'active' : ''}`}
                  onClick={() => setMood(m.name)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-name">{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Select your Zodiac sign</label>
            <select 
              className="glass-input" 
              value={zodiac} 
              onChange={(e) => {
                setZodiac(e.target.value);
                const found = zodiacSigns.find(z => z.name === e.target.value);
                if (found && setGlobalZodiac) setGlobalZodiac(found);
              }}
            >
              {zodiacSigns.map(z => (
                <option key={z.id} value={z.name}>{z.symbol} {z.name}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>What guidance do you seek?</label>
            <div className="category-selector">
              {categories.map(cat => (
                <button 
                  key={cat.id} 
                  className={`category-pill-small ${category === cat.id ? 'active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Glowing Crystal Ball */}
        <div className="crystal-ball-display">
          <div className="crystal-ball-container">
            {/* Ambient Sunlight Rays & Ocean Mist */}
            <div className="crystal-sunrays" />
            <div className="crystal-mist" />

            {/* Glowing Particles Spawning on Touch */}
            {sparkles.map(sp => (
              <div 
                key={sp.id} 
                className="sparkle-particle"
                style={{
                  '--angle': `${sp.angle}deg`,
                  '--dist': `${sp.distance}px`,
                  animationDelay: `${sp.delay}s`,
                  width: `${sp.size}px`,
                  height: `${sp.size}px`
                }}
              />
            ))}

            {/* Glowing Butterflies Flying Around Screen */}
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
                {/* Trail Particles attached to butterfly */}
                <div className="b-trail" style={{ color: b.color }} />
              </div>
            ))}

            {/* Crystal Ball Shape */}
            <div 
              className={`crystal-ball-sphere ${isGlowing ? 'glowing' : ''} ${loading ? 'loading' : ''}`}
              onClick={handleTouchBall}
            >
              <div className="ball-inner-mist" />
              <div className="ball-inner-glow" />
              <div className="ball-reflection" />
              <div className="ball-touch-prompt">
                {loading ? 'Reading Tides...' : isGlowing ? 'Unfolding...' : 'Touch the Light'}
              </div>
            </div>

            {/* Crystal Ball Stand */}
            <div className="crystal-ball-stand">
              <div className="stand-top" />
              <div className="stand-base" />
            </div>
          </div>
        </div>
      </div>

      {/* Slide-in Message Card */}
      {guidance && (
        <div className="guidance-reveal-card glass glow-border">
          <div className="card-top-icon">🔮</div>
          <h3>Personalized Guidance</h3>
          <div className="guidance-text" style={{ whiteSpace: 'pre-wrap' }}>
            {guidance}
          </div>
          <div className="guidance-signature">
            🌿 *Hear You Sanctuary* · Cosmic Harmony
          </div>
        </div>
      )}
    </section>
  );
};

export default CrystalBallSection;

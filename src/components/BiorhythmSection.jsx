import React, { useState } from 'react';
import { calculateBiorhythm, getDaysLived } from '../lib/logic';
import { generateBiorhythmExplanation } from '../lib/geminiApi';

const BiorhythmSection = () => {
  const [birthDate, setBirthDate] = useState('');
  const [results, setResults] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    if (!birthDate) return;
    const days = getDaysLived(birthDate);
    const physical = Math.round((calculateBiorhythm(days, 23) + 1) / 2 * 100);
    const emotional = Math.round((calculateBiorhythm(days, 28) + 1) / 2 * 100);
    const intellectual = Math.round((calculateBiorhythm(days, 33) + 1) / 2 * 100);
    setResults({ physical, emotional, intellectual, days });

    setLoading(true);
    try {
      const result = await generateBiorhythmExplanation(physical, emotional, intellectual);
      setExplanation(result);
    } catch {
      setExplanation(`🌊 Your biorhythm cycles reveal your natural energy patterns today.\n\n💪 Physical (${physical}%): ${physical > 60 ? 'Your body radiates vitality.' : 'Rest and gentle movement will replenish your energy.'}\n\n💙 Emotional (${emotional}%): ${emotional > 60 ? 'Your emotional waters flow clearly.' : 'Be gentle with your feelings today.'}\n\n🧠 Intellectual (${intellectual}%): ${intellectual > 60 ? 'Your mind is sharp and clear.' : 'Let your mind rest in nature\'s rhythm.'}`);
    }
    setLoading(false);
  };

  // SVG wave graph
  const WaveGraph = () => {
    if (!results) return null;
    const w = 600, h = 200, days = results.days;
    const genPath = (cycle, color) => {
      let d = `M 0 ${h / 2}`;
      for (let x = 0; x <= w; x += 2) {
        const dayOffset = days - 15 + (x / w) * 30;
        const y = h / 2 - (Math.sin((2 * Math.PI * dayOffset) / cycle) * (h / 2 - 20));
        d += ` L ${x} ${y}`;
      }
      return <path d={d} fill="none" stroke={color} strokeWidth="2.5" opacity="0.8" key={cycle} />;
    };
    // Today marker
    const todayX = (15 / 30) * w;

    return (
      <div className="bio-graph">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="gridGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
            </linearGradient>
          </defs>
          <rect width={w} height={h} fill="url(#gridGrad)" rx="12" />
          {/* Grid lines */}
          <line x1="0" y1={h/2} x2={w} y2={h/2} stroke="rgba(255,255,255,0.1)" strokeDasharray="4" />
          <line x1="0" y1={h/4} x2={w} y2={h/4} stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
          <line x1="0" y1={h*3/4} x2={w} y2={h*3/4} stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
          {/* Today line */}
          <line x1={todayX} y1="0" x2={todayX} y2={h} stroke="rgba(212,168,67,0.4)" strokeDasharray="6" />
          <text x={todayX+4} y="14" fill="rgba(212,168,67,0.6)" fontSize="11">Today</text>
          {/* Wave paths */}
          {genPath(23, '#A8B5A0')}
          {genPath(28, '#87CEEB')}
          {genPath(33, '#D4A843')}
          {/* Legend */}
          <circle cx="20" cy={h-15} r="4" fill="#A8B5A0" />
          <text x="28" y={h-11} fill="rgba(255,248,231,0.6)" fontSize="10">Physical</text>
          <circle cx="110" cy={h-15} r="4" fill="#87CEEB" />
          <text x="118" y={h-11} fill="rgba(255,248,231,0.6)" fontSize="10">Emotional</text>
          <circle cx="210" cy={h-15} r="4" fill="#D4A843" />
          <text x="218" y={h-11} fill="rgba(255,248,231,0.6)" fontSize="10">Intellectual</text>
        </svg>
      </div>
    );
  };

  return (
    <section id="biorhythm" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Biorhythm</h2>
      <p className="section-sub">Your natural physical, emotional & intellectual cycles</p>

      <div className="bio-input">
        <div>
          <label style={{display:'block',color:'rgba(255,248,231,0.7)',fontSize:'0.85rem',marginBottom:'4px'}}>
            Your Birth Date
          </label>
          <input type="date" className="glass-input" value={birthDate}
            onChange={e => setBirthDate(e.target.value)} />
        </div>
        <button className="btn btn-gold" onClick={calculate}>🌊 Calculate</button>
      </div>

      {results && (
        <>
          <WaveGraph />

          <div className="bio-bars">
            <div className="bio-bar-card glass">
              <div className="bar-label">💪 Physical</div>
              <div className="bar-value">{results.physical}%</div>
              <div className="bar-track">
                <div className="bar-fill physical" style={{width:`${results.physical}%`}} />
              </div>
            </div>
            <div className="bio-bar-card glass">
              <div className="bar-label">💙 Emotional</div>
              <div className="bar-value">{results.emotional}%</div>
              <div className="bar-track">
                <div className="bar-fill emotional" style={{width:`${results.emotional}%`}} />
              </div>
            </div>
            <div className="bio-bar-card glass">
              <div className="bar-label">🧠 Intellectual</div>
              <div className="bar-value">{results.intellectual}%</div>
              <div className="bar-track">
                <div className="bar-fill intellectual" style={{width:`${results.intellectual}%`}} />
              </div>
            </div>
          </div>

          <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
            {loading ? <p className="ai-loading">Analyzing your cycles</p>
              : <p style={{whiteSpace:'pre-wrap'}}>{explanation}</p>}
          </div>
        </>
      )}
    </section>
  );
};

export default BiorhythmSection;

import { useState } from 'react';
import { zodiacSigns, planets, timeframes } from '../data/zodiacData';
import { generateZodiacReading } from '../lib/geminiApi';

const ZodiacPlanetarySection = ({ globalZodiac, setGlobalZodiac }) => {
  const [tab, setTab] = useState('Today');
  const [reading, setReading] = useState('');
  const [loading, setLoading] = useState(false);

  const selectSign = async (sign) => {
    if (setGlobalZodiac) {
      setGlobalZodiac(sign);
    }
    setReading('');
    setLoading(true);
    try {
      const result = await generateZodiacReading(sign, tab);
      setReading(result);
    } catch {
      setReading(`⭐ ${sign.name} — ${tab}\n\n🌙 Emotional Energy: The ${sign.element} energy flows through you, bringing balance and insight.\n\n💕 Relationship Energy: Open your heart to authentic connections today.\n\n⭐ Career Energy: Trust your ${sign.traits[0].toLowerCase()} nature to guide decisions.\n\n🌿 Guidance: Embrace your inner wisdom and let it illuminate your path.`);
    }
    setLoading(false);
  };

  const changeTab = async (t) => {
    setTab(t);
    if (globalZodiac) {
      setLoading(true);
      setReading('');
      try {
        const result = await generateZodiacReading(globalZodiac, t);
        setReading(result);
      } catch {
        setReading(`⭐ ${globalZodiac.name} — ${t}\n\nThe cosmic energies shift gently, guiding your ${globalZodiac.element} spirit toward growth and harmony.`);
      }
      setLoading(false);
    }
  };

  return (
    <section id="zodiac" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Zodiac & Planetary Shift</h2>
      <p className="section-sub">What the stars and planets mean for you</p>

      <div className="zodiac-grid">
        {zodiacSigns.map(z => (
          <button key={z.id} className={`zodiac-btn ${globalZodiac?.id === z.id ? 'active' : ''}`}
            onClick={() => selectSign(z)}>
            <span className="z-icon">{z.icon}</span>
            <span className="z-name">{z.name}</span>
          </button>
        ))}
      </div>

      {globalZodiac && (
        <>
          <div className="time-tabs">
            {timeframes.map(t => (
              <button key={t} className={`time-tab ${tab === t ? 'active' : ''}`}
                onClick={() => changeTab(t)}>{t}</button>
            ))}
          </div>

          <div className="planet-row">
            {planets.map(p => (
              <div key={p.name} className="planet-chip">
                {p.symbol} {p.name} · {p.domain}
              </div>
            ))}
          </div>

          <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
            {loading ? <p className="ai-loading">Reading the stars</p>
              : <p style={{whiteSpace:'pre-wrap'}}>{reading}</p>}
          </div>
        </>
      )}
    </section>
  );
};

export default ZodiacPlanetarySection;

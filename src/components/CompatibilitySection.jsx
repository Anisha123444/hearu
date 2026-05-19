import React, { useState } from 'react';
import { zodiacSigns } from '../data/zodiacData';
import { calculateCompatibility, getZodiacFromDate, getSignHash } from '../lib/logic';
import { generateCompatibilityGuidance } from '../lib/geminiApi';

const CompatibilitySection = () => {
  const [mode, setMode] = useState('zodiac'); // 'zodiac' or 'date'
  const [sign1, setSign1] = useState('');
  const [sign2, setSign2] = useState('');
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [results, setResults] = useState(null);
  const [guidance, setGuidance] = useState('');
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    let s1, s2;
    if (mode === 'zodiac') {
      s1 = sign1; s2 = sign2;
    } else {
      if (!date1 || !date2) return;
      s1 = getZodiacFromDate(new Date(date1));
      s2 = getZodiacFromDate(new Date(date2));
    }
    if (!s1 || !s2) return;

    const h1 = getSignHash(s1);
    const h2 = getSignHash(s2);
    const compat = calculateCompatibility(h1, h2);
    const soulmate = calculateCompatibility(h1 * 2, h2 * 3);
    const emotional = calculateCompatibility(h1 + 3, h2 + 5);

    const scores = { compatibility: compat, soulmate, emotional };
    setResults({ sign1: s1, sign2: s2, scores });

    setLoading(true);
    try {
      const result = await generateCompatibilityGuidance(s1, s2, scores);
      setGuidance(result);
    } catch {
      setGuidance(`💕 ${s1} & ${s2} share a beautiful cosmic connection. With a compatibility of ${compat}%, your energies complement each other in wonderful ways. Nurture this bond with patience and open hearts.`);
    }
    setLoading(false);
  };

  const CircleProgress = ({ value, label, color }) => {
    const r = 42; const c = 2 * Math.PI * r;
    const offset = c - (value / 100) * c;
    return (
      <div className="compat-stat glass">
        <div className="progress-ring">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle className="bg" cx="50" cy="50" r={r} />
            <circle className="fg" cx="50" cy="50" r={r}
              strokeDasharray={c} strokeDashoffset={offset}
              style={{ stroke: color }} />
          </svg>
          <div className="pct">{value}%</div>
        </div>
        <div className="stat-label">{label}</div>
      </div>
    );
  };

  return (
    <section id="compatibility" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Compatibility</h2>
      <p className="section-sub">Discover your cosmic connection</p>

      <div style={{display:'flex',gap:'8px',marginBottom:'1.5rem'}}>
        <button className={`btn btn-sm ${mode==='zodiac'?'btn-gold':'btn-outline'}`} onClick={()=>setMode('zodiac')}>By Zodiac</button>
        <button className={`btn btn-sm ${mode==='date'?'btn-gold':'btn-outline'}`} onClick={()=>setMode('date')}>By Birth Date</button>
      </div>

      <div className="compat-form">
        {mode === 'zodiac' ? (
          <>
            <div>
              <label>Your Sign</label>
              <select className="glass-input" value={sign1} onChange={e=>setSign1(e.target.value)}
                style={{cursor:'pointer'}}>
                <option value="">Select...</option>
                {zodiacSigns.map(z => <option key={z.id} value={z.name}>{z.icon} {z.name}</option>)}
              </select>
            </div>
            <div>
              <label>Partner's Sign</label>
              <select className="glass-input" value={sign2} onChange={e=>setSign2(e.target.value)}
                style={{cursor:'pointer'}}>
                <option value="">Select...</option>
                {zodiacSigns.map(z => <option key={z.id} value={z.name}>{z.icon} {z.name}</option>)}
              </select>
            </div>
          </>
        ) : (
          <>
            <div>
              <label>Your Birth Date</label>
              <input type="date" className="glass-input" value={date1} onChange={e=>setDate1(e.target.value)} />
            </div>
            <div>
              <label>Partner's Birth Date</label>
              <input type="date" className="glass-input" value={date2} onChange={e=>setDate2(e.target.value)} />
            </div>
          </>
        )}
        <button className="btn btn-gold" onClick={calculate}>💕 Calculate</button>
      </div>

      {results && (
        <>
          <div className="compat-results">
            <CircleProgress value={results.scores.compatibility} label="Compatibility" color="#D4A843" />
            <CircleProgress value={results.scores.soulmate} label="Soulmate Score" color="#48D1CC" />
            <CircleProgress value={results.scores.emotional} label="Emotional Bond" color="#fd79a8" />
          </div>
          <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
            {loading ? <p className="ai-loading">Reading your cosmic bond</p>
              : <p style={{whiteSpace:'pre-wrap'}}>{guidance}</p>}
          </div>
        </>
      )}
    </section>
  );
};

export default CompatibilitySection;

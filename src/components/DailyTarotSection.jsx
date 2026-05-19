import React, { useState, useEffect } from 'react';
import { allCards } from '../data/tarotData';
import { generateTarotInterpretation } from '../lib/geminiApi';

const DailyTarotSection = () => {
  const [flipped, setFlipped] = useState(false);
  const [card, setCard] = useState(null);
  const [interpretation, setInterpretation] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Generate a personal daily card for the user, stored in localStorage
    const todayStr = new Date().toDateString();
    let savedDaily = null;
    try {
      savedDaily = JSON.parse(localStorage.getItem('hy_daily_tarot'));
    } catch (e) {}

    let idx;
    if (savedDaily && savedDaily.date === todayStr) {
      idx = savedDaily.index;
    } else {
      idx = Math.floor(Math.random() * allCards.length);
      localStorage.setItem('hy_daily_tarot', JSON.stringify({ date: todayStr, index: idx }));
    }
    
    setCard(allCards[idx]);
  }, []);

  const handleFlip = async () => {
    if (flipped || !card) return;
    setFlipped(true);
    setLoading(true);
    try {
      const result = await generateTarotInterpretation(card);
      setInterpretation(result);
    } catch { setInterpretation(card.meaning); }
    setLoading(false);
  };

  if (!card) return null;

  return (
    <section id="daily-tarot" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Daily Tarot</h2>
      <p className="section-sub">Your one-card guidance for today</p>

      <div className="tarot-card-container" onClick={handleFlip} style={{margin:'0 auto 2rem'}}>
        <div className={`tarot-card-inner ${flipped ? 'flipped' : ''}`}>
          <div className="tarot-card-back">
            <div className="card-back-design">🌿</div>
            <div className="card-back-label">TAP TO REVEAL</div>
          </div>
          <div className={`tarot-card-front ${flipped ? 'tarot-glow' : ''}`}>
            <div className="card-symbol">{card.symbol}</div>
            <div className="card-name">{card.name}</div>
            <div className="card-numeral">{card.numeral}</div>
            <div className="card-keywords">
              {card.keywords.map((k,i) => <span key={i}>{k}</span>)}
            </div>
          </div>
        </div>
      </div>

      {flipped && (
        <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
          {loading ? (
            <p className="ai-loading">Channeling guidance</p>
          ) : (
            <p style={{whiteSpace:'pre-wrap'}}>{interpretation}</p>
          )}
        </div>
      )}
    </section>
  );
};

export default DailyTarotSection;

import React, { useState, useEffect, useCallback } from 'react';
import { quotes } from '../data/quotesData';

const ThoughtsSection = () => {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hy_saved_quotes') || '[]'); } catch { return []; }
  });

  const changeQuote = useCallback((newIdx) => {
    setFade(false);
    setTimeout(() => { setIdx(newIdx); setFade(true); }, 400);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      changeQuote((idx + 1) % quotes.length);
    }, 60000);
    return () => clearInterval(timer);
  }, [idx, changeQuote]);

  const next = () => changeQuote((idx + 1) % quotes.length);
  const prev = () => changeQuote((idx - 1 + quotes.length) % quotes.length);

  const toggleSave = () => {
    const q = quotes[idx];
    const key = `${q.text}-${q.author}`;
    let updated;
    if (saved.includes(key)) {
      updated = saved.filter(s => s !== key);
    } else {
      updated = [...saved, key];
    }
    setSaved(updated);
    localStorage.setItem('hy_saved_quotes', JSON.stringify(updated));
  };

  const share = async () => {
    const q = quotes[idx];
    const text = `"${q.text}" — ${q.author}\n\nFrom HEAR YOU 🌿`;
    if (navigator.share) {
      try { await navigator.share({ text }); } catch { /* share API canceled or failed */ }
    } else {
      await navigator.clipboard.writeText(text);
      alert('Quote copied to clipboard! 🌿');
    }
  };

  const q = quotes[idx];
  const isSaved = saved.includes(`${q.text}-${q.author}`);

  return (
    <section id="thoughts" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Thoughts of the Day</h2>
      <p className="section-sub">Words that nourish the soul</p>

      <div className={`quote-card glass glow-border ${fade ? 'fade-active' : 'fade-enter'}`}>
        <p className="quote-text">"{q.text}"</p>
        <p className="quote-author">— {q.author}</p>
        <div className="quote-actions">
          <button className="btn btn-sm btn-outline" onClick={toggleSave}>
            {isSaved ? '♥ Saved' : '♡ Save'}
          </button>
          <button className="btn btn-sm btn-outline" onClick={share}>
            ↗ Share
          </button>
        </div>
      </div>

      <div className="quote-nav">
        <button onClick={prev}>←</button>
        <button onClick={next}>→</button>
      </div>
    </section>
  );
};

export default ThoughtsSection;

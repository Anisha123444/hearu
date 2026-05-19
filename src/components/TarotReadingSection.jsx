import React, { useState } from 'react';
import { allCards, readingCategories } from '../data/tarotData';
import { generateThreeCardReading } from '../lib/geminiApi';

const TarotReadingSection = () => {
  const [category, setCategory] = useState(null);
  const [cards, setCards] = useState([null, null, null]);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [shuffling, setShuffling] = useState(false);
  const [reading, setReading] = useState('');
  const [loading, setLoading] = useState(false);
  const [drawn, setDrawn] = useState(false);

  const shuffle = () => {
    if (!category) return;
    setShuffling(true);
    setFlipped([false, false, false]);
    setReading('');
    setDrawn(false);
    setTimeout(() => {
      const shuffled = [...allCards].sort(() => Math.random() - 0.5);
      setCards([shuffled[0], shuffled[1], shuffled[2]]);
      setShuffling(false);
      setDrawn(true);
    }, 1200);
  };

  const flipCard = async (i) => {
    if (flipped[i] || !drawn) return;
    const newFlipped = [...flipped];
    newFlipped[i] = true;
    setFlipped(newFlipped);
    // When all 3 are flipped, get AI reading
    if (newFlipped.every(Boolean)) {
      setLoading(true);
      try {
        const result = await generateThreeCardReading(cards, category);
        setReading(result);
      } catch { setReading('Trust the cards drawn before you. Their combined energy speaks of growth, healing, and new possibilities on your path.'); }
      setLoading(false);
    }
  };

  return (
    <section id="tarot-reading" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Tarot Reading</h2>
      <p className="section-sub">Full 78-card · Three-card spread · Past, Present, Future</p>

      <div className="category-pills">
        {readingCategories.map(c => (
          <button key={c.id} className={`category-pill ${category === c.id ? 'active' : ''}`}
            onClick={() => { setCategory(c.id); setDrawn(false); setFlipped([false,false,false]); setReading(''); }}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {category && (
        <button className="btn btn-gold" onClick={shuffle} disabled={shuffling} style={{marginBottom:'2rem'}}>
          {shuffling ? '🌀 Shuffling...' : '🃏 Shuffle & Draw'}
        </button>
      )}

      {drawn && (
        <>
          <div className="tarot-spread">
            {['Past', 'Present', 'Future'].map((label, i) => (
              <div key={label} style={{textAlign:'center'}}>
                <div className={`tarot-card-container ${shuffling ? 'shuffling' : ''}`}
                  onClick={() => flipCard(i)} style={{animationDelay:`${i*0.15}s`}}>
                  <div className={`tarot-card-inner ${flipped[i] ? 'flipped' : ''}`}>
                    <div className="tarot-card-back">
                      <div className="card-back-design">🌿</div>
                      <div className="card-back-label">TAP</div>
                    </div>
                    {cards[i] && (
                      <div className={`tarot-card-front ${flipped[i] ? 'tarot-glow' : ''}`}>
                        <div className="card-symbol">{cards[i].symbol}</div>
                        <div className="card-name">{cards[i].name}</div>
                        <div className="card-numeral">{cards[i].numeral}</div>
                        <div className="card-keywords">
                          {cards[i].keywords.map((k,j) => <span key={j}>{k}</span>)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="spread-label">{label}</div>
              </div>
            ))}
          </div>

          {(loading || reading) && (
            <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
              {loading ? <p className="ai-loading">Weaving your reading</p>
                : <p style={{whiteSpace:'pre-wrap'}}>{reading}</p>}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default TarotReadingSection;

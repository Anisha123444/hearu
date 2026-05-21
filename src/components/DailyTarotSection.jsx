import React, { useState, useEffect } from 'react';
import { allCards } from '../data/tarotData';
import { generateTarotInterpretation } from '../lib/geminiApi';

const DailyTarotSection = () => {
  const [flipped, setFlipped] = useState(false);
  const [card, setCard] = useState(null);
  const [interpretation, setInterpretation] = useState('');
  const [loading, setLoading] = useState(false);

  // Initial card on page load
  useEffect(() => {
    getRandomCard();
  }, []);

  const getRandomCard = () => {
    const randomIndex = Math.floor(Math.random() * allCards.length);
    setCard(allCards[randomIndex]);
  };

  const handleFlip = async () => {
    setLoading(true);
    setFlipped(false);
    setInterpretation('');

    // Small delay for flip animation reset
    setTimeout(async () => {
      const randomIndex = Math.floor(Math.random() * allCards.length);
      const selectedCard = allCards[randomIndex];

      setCard(selectedCard);
      setFlipped(true);

      try {
        const result = await generateTarotInterpretation(selectedCard);
        setInterpretation(result);
      } catch {
        setInterpretation(selectedCard.meaning);
      }

      setLoading(false);
    }, 300);
  };

  if (!card) return null;

  return (
    <section id="daily-tarot" className="section">
      <div className="section-divider" />

      <h2 className="section-title">
        Daily Tarot
      </h2>

      <p className="section-sub">
        Tap the card for a new reading
      </p>

      <div
        className="tarot-card-container"
        onClick={handleFlip}
        style={{
          margin:'0 auto 2rem',
          cursor:'pointer'
        }}
      >
        <div className={`tarot-card-inner ${flipped ? 'flipped' : ''}`}>
          
          {/* BACK */}

          <div className="tarot-card-back">
            <div className="card-back-design">
              🌿
            </div>

            <div className="card-back-label">
              TAP TO REVEAL
            </div>
          </div>

          {/* FRONT */}

          <div className={`tarot-card-front ${flipped ? 'tarot-glow' : ''}`}>
            <div className="card-symbol">
              {card.symbol}
            </div>

            <div className="card-name">
              {card.name}
            </div>

            <div className="card-numeral">
              {card.numeral}
            </div>

            <div className="card-keywords">
              {card.keywords.map((k, i) => (
                <span key={i}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div
          className="ai-response glass"
          style={{
            animation:'fadeUp 0.6s ease'
          }}
        >
          <p className="ai-loading">
            Channeling guidance...
          </p>
        </div>
      )}

      {!loading && flipped && interpretation && (
        <div
          className="ai-response glass"
          style={{
            animation:'fadeUp 0.6s ease'
          }}
        >
          <p style={{whiteSpace:'pre-wrap'}}>
            {interpretation}
          </p>
        </div>
      )}
    </section>
  );
};

export default DailyTarotSection;
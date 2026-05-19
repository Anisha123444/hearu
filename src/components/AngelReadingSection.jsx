import React, { useState } from 'react';
import { angelCards } from '../data/angelData';
import { generateAngelGuidance } from '../lib/geminiApi';

const AngelReadingSection = () => {
  const [cards, setCards] = useState([null, null, null]);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [drawn, setDrawn] = useState(false);
  const [reading, setReading] = useState('');
  const [loading, setLoading] = useState(false);

  const draw = () => {
    setFlipped([false, false, false]);
    setReading('');
    const shuffled = [...angelCards].sort(() => Math.random() - 0.5);
    setCards([shuffled[0], shuffled[1], shuffled[2]]);
    setDrawn(true);
  };

  const flipCard = async (i) => {
    if (flipped[i]) return;
    const nf = [...flipped];
    nf[i] = true;
    setFlipped(nf);
    if (nf.every(Boolean)) {
      setLoading(true);
      try {
        const result = await generateAngelGuidance(cards);
        setReading(result);
      } catch { setReading(cards.map(c => `👼 ${c.name}: ${c.guidance}`).join('\n\n')); }
      setLoading(false);
    }
  };

  return (
    <section id="angel" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Angel Card Reading</h2>
      <p className="section-sub">Receive gentle guidance from your angels</p>

      <button className="btn btn-gold" onClick={draw} style={{marginBottom:'2rem'}}>
        👼 Draw Angel Cards
      </button>

      {drawn && (
        <>
          <div className="tarot-spread">
            {cards.map((card, i) => (
              <div key={i} style={{textAlign:'center'}}>
                <div className="tarot-card-container" onClick={() => flipCard(i)}>
                  <div className={`tarot-card-inner ${flipped[i] ? 'flipped' : ''}`}>
                    <div className="tarot-card-back" style={{background:'linear-gradient(135deg,#1a3a4a,#2d5a6d,#1a4a3a)',border:'2px solid rgba(255,255,255,0.3)'}}>
                      <div className="card-back-design">👼</div>
                      <div className="card-back-label">TAP</div>
                    </div>
                    {card && (
                      <div className={`tarot-card-front ${flipped[i] ? 'tarot-glow' : ''}`}
                        style={{background:'linear-gradient(135deg,#1a2e3a,#1a3a2a)',border:'2px solid rgba(255,255,255,0.3)'}}>
                        <div className="card-symbol" style={{fontSize:'2rem'}}>👼</div>
                        <div className="card-name" style={{color:'#87CEEB'}}>{card.name}</div>
                        <p style={{fontSize:'0.75rem',color:'rgba(255,248,231,0.7)',marginTop:'10px',lineHeight:1.4,padding:'0 4px'}}>
                          {card.message}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="spread-label" style={{color:'#87CEEB'}}>
                  {['Guidance','Support','Blessing'][i]}
                </div>
              </div>
            ))}
          </div>

          {(loading || reading) && (
            <div className="ai-response glass" style={{animation:'fadeUp 0.6s ease'}}>
              {loading ? <p className="ai-loading">Receiving angelic guidance</p>
                : <p style={{whiteSpace:'pre-wrap'}}>{reading}</p>}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default AngelReadingSection;

import { useState } from 'react';

const masterAffirmations = [
  "I deserve peace without needing to earn it.",
  "I trust myself and my journey.",
  "I am growing into someone I am proud of.",
  "I choose progress over perfection.",
  "I allow myself to bloom at my own pace.",
  "My sensitivity is a strength, not a weakness.",
  "I am worthy of love and understanding exactly as I am.",
  "I release the need to control the tide and trust my ability to swim.",
  "My heart is open to the quiet wonders of today.",
  "I am a gentle force of growth and resilience.",
  "Like the trees, I let go of what no longer serves me to prepare for new bloom.",
  "I am allowed to take up space and speak my truth softly.",
  "Every small step I take is a celebration of my courage.",
  "I choose to treat my mistakes with the same kindness I show to others.",
  "My mind is a sanctuary of calm thoughts, warmed by inner sunlight."
];

const AffirmationsSection = () => {
  const [currentAffirmations, setCurrentAffirmations] = useState(() => {
    const shuffled = [...masterAffirmations].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  });
  const [saved, setSaved] = useState(() => {
    try {
      const storedSaved = localStorage.getItem('hear_you_saved_affirmations');
      return storedSaved ? JSON.parse(storedSaved) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const shuffleAffirmations = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const shuffled = [...masterAffirmations].sort(() => 0.5 - Math.random());
      setCurrentAffirmations(shuffled.slice(0, 3));
      setIsRefreshing(false);
    }, 500); // Duration matches spin-out animation
  };

  const toggleSave = (text) => {
    let updated;
    if (saved.includes(text)) {
      updated = saved.filter(item => item !== text);
      showToast('Removed from your heart 🍃');
    } else {
      updated = [...saved, text];
      showToast('Saved to your heart 🌸');
    }
    setSaved(updated);
    localStorage.setItem('hear_you_saved_affirmations', JSON.stringify(updated));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast('Affirmation copied to share! ☀️');
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <section id="affirmations" className="section affirmations-section">
      <div className="section-divider" />
      <h2 className="section-title">Daily Affirmations</h2>
      <p className="section-sub">Original thoughts to nourish your spirit and ground your day</p>

      {/* Affirmation Cards */}
      <div className={`affirmation-cards-container ${isRefreshing ? 'refresh-exit' : 'refresh-enter'}`}>
        {currentAffirmations.map((aff, index) => {
          const isSaved = saved.includes(aff);
          return (
            <div 
              key={aff} 
              className="affirmation-card glass-gold glow-border"
              style={{ 
                animationDelay: `${index * 0.2}s`,
                transform: `translateY(${Math.sin(index) * 10}px)`
              }}
            >
              {/* Floral Decorative SVG Backdrop */}
              <div className="floral-overlay">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 15 C45 35, 15 45, 15 50 C15 55, 45 65, 50 85 C55 65, 85 55, 85 50 C85 45, 55 35, 50 15 Z" 
                    stroke="rgba(212,168,67,0.08)" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="8" fill="rgba(212,168,67,0.04)" />
                </svg>
              </div>

              <div className="card-sunlight-reflection" />
              
              <div className="aff-content">
                <p className="aff-text">"{aff}"</p>
              </div>

              <div className="aff-actions">
                <button 
                  className={`aff-action-btn ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleSave(aff)}
                  title={isSaved ? 'Unsave' : 'Save to heart'}
                >
                  {isSaved ? '❤️' : '🤍'}
                </button>
                <button 
                  className="aff-action-btn"
                  onClick={() => copyToClipboard(aff)}
                  title="Share Affirmation"
                >
                  🔗
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="affirmation-footer">
        <button className="btn btn-outline btn-sm" onClick={shuffleAffirmations}>
          ☀️ Refresh Affirmations
        </button>
      </div>

      {/* Saved Drawer Preview */}
      {saved.length > 0 && (
        <div className="saved-affirmations-drawer glass">
          <h4>Your Heart's Sanctuary ({saved.length})</h4>
          <div className="saved-list-scroll">
            {saved.map((item, idx) => (
              <div key={idx} className="saved-item">
                <span>🌸 "{item}"</span>
                <button className="remove-saved-btn" onClick={() => toggleSave(item)}>×</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div className="magical-toast glass glow-border">
          <span className="toast-sparkle">✨</span> {toast}
        </div>
      )}
    </section>
  );
};

export default AffirmationsSection;

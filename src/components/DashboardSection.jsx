import React from 'react';

const cards = [
  { id:'thoughts', icon:'💭', title:'Thoughts of the Day', desc:'Wisdom to inspire your soul' },
  { id:'daily-tarot', icon:'🌿', title:'Daily Tarot', desc:'Your one-card daily guidance' },
  { id:'tarot-reading', icon:'✨', title:'Tarot Reading', desc:'Full 78-card three-card spread' },
  { id:'angel', icon:'👼', title:'Angel Reading', desc:'Gentle angelic guidance' },
  { id:'zodiac', icon:'⭐', title:'Zodiac & Planets', desc:'Planetary shifts & horoscope' },
  { id:'compatibility', icon:'💕', title:'Compatibility', desc:'Soulmate & love connection' },
  { id:'biorhythm', icon:'🌊', title:'Biorhythm', desc:'Physical, emotional & mental cycles' },
  { id:'crystal-ball', icon:'🔮', title:'Crystal Ball', desc:'Magical forest & ocean guidance' },
  { id:'affirmations', icon:'🌸', title:'Daily Affirmations', desc:'Positive self-growth thoughts' },
  { id:'fortune-cookie', icon:'🥠', title:'Fortune Cookie', desc:'Crack open a whimsical fortune' },
];

const DashboardSection = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <section id="dashboard" className="section">
      <div className="section-divider" />
      <h2 className="section-title">Your Sanctuary</h2>
      <p className="section-sub">Choose your path of healing and discovery</p>
      <div className="dash-grid">
        {cards.map((c, i) => (
          <div key={c.id} className="dash-card glass glow-border" onClick={() => scrollTo(c.id)}
            style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DashboardSection;

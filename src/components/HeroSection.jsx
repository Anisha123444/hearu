import React from 'react';

const HeroSection = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <h1>HEAR YOU</h1>
        <p className="tagline">Pause. Breathe. Listen Within. Become Your Best Self.</p>
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollTo('dashboard')}>
            Begin Your Journey ✨
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('thoughts')}>
            Today's Wisdom 🍃
          </button>
        </div>
        <div className="breathing-circle" />
      </div>
    </section>
  );
};

export default HeroSection;

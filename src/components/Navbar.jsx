import React, { useState, useEffect } from 'react';

const sections = [
  { id:'hero', label:'Home', icon:'🏠' },
  { id:'thoughts', label:'Thoughts', icon:'💭' },
  { id:'daily-tarot', label:'Daily', icon:'🌿' },
  { id:'tarot-reading', label:'Tarot', icon:'✨' },
  { id:'angel', label:'Angel', icon:'👼' },
  { id:'zodiac', label:'Zodiac', icon:'⭐' },
  { id:'compatibility', label:'Love', icon:'💕' },
  { id:'biorhythm', label:'Bio', icon:'🌊' },
  { id:'crystal-ball', label:'Crystal', icon:'🔮' },
  { id:'affirmations', label:'Affirm', icon:'🌸' },
  { id:'fortune-cookie', label:'Cookie', icon:'🥠' },
];

const Navbar = () => {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const offsets = sections.map(s => {
        const el = document.getElementById(s.id);
        return { id: s.id, top: el ? el.offsetTop - 200 : 0 };
      });
      const current = offsets.filter(o => window.scrollY >= o.top).pop();
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar glass ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => scrollTo('hero')} style={{cursor:'pointer'}}>
          HEAR YOU
        </div>
        <ul className="nav-links">
          {sections.slice(1).map(s => (
            <li key={s.id}>
              <a className={active === s.id ? 'active' : ''} onClick={() => scrollTo(s.id)}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mobile-nav glass">
        {sections.filter((_,i) => [0,2,5,8,10].includes(i)).map(s => (
          <a key={s.id} className={active === s.id ? 'active' : ''} onClick={() => scrollTo(s.id)}>
            {s.icon}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;

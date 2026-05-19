import React, { useMemo } from 'react';

const AnimatedBackground = () => {
  const elements = useMemo(() => {
    const rays = Array.from({length:8}, (_,i) => ({
      id:i, left:`${10+i*11}%`, height:`${200+Math.random()*300}px`,
      top:`${Math.random()*30}%`, delay:`${i*1.2}s`, opacity:0.15+Math.random()*0.2
    }));
    const particles = Array.from({length:20}, (_,i) => ({
      id:i, left:`${Math.random()*100}%`, top:`${Math.random()*100}%`,
      delay:`${Math.random()*6}s`, size:2+Math.random()*4
    }));
    const leaves = Array.from({length:6}, (_,i) => ({
      id:i, left:`${Math.random()*100}%`, delay:`${i*3}s`,
      emoji:['🍃','🌿','🍂','🍃','🌱','🍃'][i]
    }));
    const clouds = Array.from({length:3}, (_,i) => ({
      id:i, top:`${10+i*20}%`, delay:`${i*12}s`, width:80+Math.random()*100
    }));
    const butterflies = Array.from({length:3}, (_,i) => ({
      id:i, left:`${20+i*25}%`, top:`${30+i*15}%`, delay:`${i*4}s`
    }));
    return {rays,particles,leaves,clouds,butterflies};
  }, []);

  return (
    <div className="bg-layer">
      {elements.rays.map(r => (
        <div key={`r${r.id}`} className="sunray" style={{left:r.left,top:r.top,height:r.height,animationDelay:r.delay,opacity:r.opacity}} />
      ))}
      {elements.particles.map(p => (
        <div key={`p${p.id}`} className="particle" style={{left:p.left,top:p.top,animationDelay:p.delay,width:p.size,height:p.size}} />
      ))}
      {elements.leaves.map(l => (
        <div key={`l${l.id}`} className="leaf" style={{left:l.left,animationDelay:l.delay}}>{l.emoji}</div>
      ))}
      {elements.clouds.map(c => (
        <div key={`c${c.id}`} className="cloud" style={{top:c.top,animationDelay:c.delay,width:c.width}} />
      ))}
      {elements.butterflies.map(b => (
        <div key={`b${b.id}`} className="butterfly" style={{left:b.left,top:b.top,animationDelay:b.delay}}>🦋</div>
      ))}
      <div className="wave-bottom" />
    </div>
  );
};

export default AnimatedBackground;

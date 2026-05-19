import React from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DashboardSection from './components/DashboardSection';
import ThoughtsSection from './components/ThoughtsSection';
import DailyTarotSection from './components/DailyTarotSection';
import TarotReadingSection from './components/TarotReadingSection';
import AngelReadingSection from './components/AngelReadingSection';
import ZodiacPlanetarySection from './components/ZodiacPlanetarySection';
import CompatibilitySection from './components/CompatibilitySection';
import BiorhythmSection from './components/BiorhythmSection';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="app-shell">
      <AnimatedBackground />
      <Navbar />
      <main className="main-scroll">
        <HeroSection />
        <DashboardSection />
        <ThoughtsSection />
        <DailyTarotSection />
        <TarotReadingSection />
        <AngelReadingSection />
        <ZodiacPlanetarySection />
        <CompatibilitySection />
        <BiorhythmSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

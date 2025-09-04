import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrainingSection from './components/TrainingSection';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import ClickEffect from './components/ClickEffect';
import Hero2 from './components/Hero2';
function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden relative">
      <ScrollProgress />
      <ClickEffect /> {/* 👈 now clicks spawn bursts */}
      <Header />
      <Hero />
      <Hero2 />
      <TrainingSection />
      <Footer />
      <CustomCursor /> {/* 🔥 Always visible animated cursor */}
    </div>
  );
}

export default App;

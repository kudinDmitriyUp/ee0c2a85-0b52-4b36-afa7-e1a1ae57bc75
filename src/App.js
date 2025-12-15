import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechLogos from './components/TechLogos';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import CTA from './components/CTA';
import PrivacyNotice from './components/PrivacyNotice';

function App() {
  return (
    <div className="App bg-brand-dark min-h-screen">
      <Header />
      <Hero />
      <TechLogos />
      <Services />
      <Portfolio />
      <CTA />
      <PrivacyNotice />
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { Banner } from './components/Banner';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Bonus } from './components/Bonus';
import { Pricing } from './components/Pricing';
import { SocialProof } from './components/SocialProof';
import { UpgradeModal } from './components/UpgradeModal';
import { Footer } from './components/Footer';
import { ModalType } from './types';
import { PLANS } from './constants';

const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.NONE);

  useEffect(() => {
    // Reveal animation on scroll observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectPlan = (planId: string) => {
    if (planId === 'basic') {
      setActiveModal(ModalType.UPGRADE);
    } else {
      const plan = PLANS.find(p => p.id === planId);
      if (plan) {
        window.location.href = plan.checkoutUrl;
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Banner />
      
      <main>
        <Hero />
        <Features />
        <Bonus />
        <Pricing onSelectPlan={handleSelectPlan} />
      </main>

      <Footer />

      <SocialProof />

      {activeModal === ModalType.UPGRADE && (
        <UpgradeModal onClose={() => setActiveModal(ModalType.NONE)} />
      )}
    </div>
  );
};

export default App;
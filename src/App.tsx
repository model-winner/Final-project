import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CafeSection } from './components/CafeSection';
import { AfternoonCurator } from './components/AfternoonCurator';
import { MenuSection } from './components/MenuSection';
import { BookstoreSection } from './components/BookstoreSection';
import { CommunitySection } from './components/CommunitySection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import {
  DriftIntensity,
  FallingCoffeeBeans,
} from './components/FallingCoffeeBeans';

export default function App() {
  const [driftIntensity, setDriftIntensity] =
    useState<DriftIntensity>('gentle');

  const handleToggleDrift = () => {
    setDriftIntensity((prev) => (prev === 'paused' ? 'gentle' : 'paused'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F4F0E7] text-[#25251F] selection:bg-[#233C30] selection:text-[#F4F0E7]">
        <FallingCoffeeBeans intensity={driftIntensity} />
        <Navbar />
        <main>
          <HeroSection
            driftIntensity={driftIntensity}
            onToggleDrift={handleToggleDrift}
          />
          <AboutSection />
          <CafeSection />
          <AfternoonCurator
            driftIntensity={driftIntensity}
            onChangeDrift={setDriftIntensity}
          />
          <MenuSection />
          <BookstoreSection />
          <CommunitySection />
          <GallerySection />
          <LocationSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

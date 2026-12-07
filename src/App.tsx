import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CafeSection } from './components/CafeSection';
import { MenuSection } from './components/MenuSection';
import { BookstoreSection } from './components/BookstoreSection';
import { CommunitySection } from './components/CommunitySection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F0E7] text-[#25251F] selection:bg-[#233C30] selection:text-[#F4F0E7]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <CafeSection />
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

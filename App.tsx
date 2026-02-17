import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import Marquee from './components/Marquee';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import BeyondVisualsSection from './components/BeyondVisualsSection';

// --- Local Image Imports ---
import img1 from './components/resources/img1.png';
import img2 from './components/resources/img2.jpg';
import img3 from './components/resources/img3.jpg';
import img4 from './components/resources/img4.jpg';
import img5 from './components/resources/img5.jpg';
import img6 from './components/resources/img6.jpg';

const App: React.FC = () => {
  // Set to true so preloader actually runs
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gsap) {
      (window as any).gsap.registerPlugin((window as any).ScrollTrigger);
    }
    // Your original loading timer logic
  }, []);

  return (
    <>
      {/* Fixed Navbar: Stable and Fade-only */}
      <Navbar show={!isLoading} /> 
      
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <img 
            src={selectedImage} 
            alt="Full view" 
            className="max-w-[90%] max-h-[90%] object-contain shadow-2xl" 
          />
          <button className="absolute top-10 right-10 text-white font-mono tracking-widest uppercase">CLOSE</button>
        </div>
      )}

      <main 
        className={`relative min-h-screen selection:bg-white selection:text-black bg-black transition-opacity duration-1000 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Pass start prop to fix the Hero title animation blink */}
        <Hero start={!isLoading} />
        
        <div className="py-20 md:py-32">
          <Marquee text="LATEST WORKS" speed={80} outline />
        </div>

        <ProjectSection 
          title="STATEMENT" 
          image={img1} 
          category="COMFORT" 
          year="I DON’T DESIGN FOR"
          description="Because comfort doesn’t create memory. Tension does. And tension is where design starts breathing."
          onViewImage={setSelectedImage}
        />
        
        <ProjectSection 
          title="NEON PULSE" 
          image={img2} 
          category="CHAOS IS HONEST." 
          year="ORDER IS BORING"
          description="Every element fights for attention on purpose — because real visuals aren’t polite, they’re unforgettable."
          onViewImage={setSelectedImage}
        />

        <ProjectSection 
          title="RAW" 
          image={img3} 
          category="IT TAKES IT." 
          year="DESIGN DOESN’T ASK FOR ATTENTION"
          description="Built with contrast, pressure, and controlled imbalance to force the eye where it doesn’t want to go."
          onViewImage={setSelectedImage}
        />

        <ProjectSection 
          title="FORCE" 
          image={img4} 
          category="I PRESSURE THEM." 
          year="I DON’T POLISH IDEAS."
          description="Until form cracks and something honest bleeds through."
          onViewImage={setSelectedImage}
        />

        <ProjectSection 
          title="FORM" 
          image={img5} 
          category="RULES LOSE CONTROL." 
          year="THIS IS WHAT HAPPENS WHEN"
          description="Typography breaks, structure bends, and meaning sharpens. Nothing here is accidental."
          onViewImage={setSelectedImage}
        />

        <ProjectSection 
          title="BOLD" 
          image={img6} 
          category="NOT IGNORABLE." 
          year="NOT PRETTY. NOT SAFE."
          description="This work lives in the space between intention and chaos — where real visual impact is born."
          onViewImage={setSelectedImage}
        />

        {/* This stays exactly as your original code had it */}
        <BeyondVisualsSection />

        <div className="py-10 md:py-20">
          <Marquee text="LET'S CONNECT" speed={70} outline />
        </div>

        <Footer />
      </main>
    </>
  );
};

export default App;
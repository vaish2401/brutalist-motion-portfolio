
import React, { useEffect, useRef } from 'react';

const BeyondVisualsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    const ctx = gsap.context(() => {
      // 1. SCROLL REVEAL: Cinematic entry
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", 
          end: "top 20%", 
          scrub: 1.8,
        }
      });

      entryTl.fromTo('.beyond-char', 
        { 
          z: -4000, 
          opacity: 0, 
          rotationX: -90, 
          rotationY: 45,
          scale: 0.1,
          filter: "blur(50px)"
        },
        { 
          z: 0, 
          opacity: 1, 
          rotationX: 0, 
          rotationY: 0,
          scale: 1,
          filter: "blur(0px)",
          stagger: {
            each: 0.08,
            from: "center"
          },
          ease: "power4.out"
        }
      );

      // 2. KINETIC SCROLL: Parallax movement
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%",
          end: "bottom top",
          scrub: 1.2,
        },
        skewX: -5,
        rotationZ: -2,
        y: -150,
        ease: "none"
      });

      // 3. MOUSE TRACKING: High-fidelity 3D Tilt
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2);

        gsap.to(textRef.current, {
          rotationY: x * 40,
          rotationX: -y * 40,
          x: x * 50,
          y: y * 50,
          duration: 2,
          ease: "power2.out"
        });

        gsap.to(bgTextRef.current, {
          x: -x * 80,
          y: -y * 80,
          duration: 2.5,
          ease: "power1.out"
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      // 4. NATURAL FLOATING IDLE
      gsap.to('.beyond-char', {
        y: "random(-15, 15)",
        x: "random(-5, 5)",
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.2, from: "random" }
      });

      // Infinite Background Stroke movement
      gsap.to('.bg-stroke-unit', {
        xPercent: -30,
        duration: 40,
        repeat: -1,
        ease: "none"
      });
    });

    return () => ctx.revert();
  }, []);

  const renderText = (word: string) => {
    return word.split('').map((char, i) => (
      <span key={i} className="beyond-char inline-block will-change-transform px-[0.02em]">
        {char}
      </span>
    ));
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-[150vh] bg-black overflow-hidden flex flex-col items-center justify-center perspective-2000"
      style={{ marginTop: "-20vh" }} 
    >
      {/* Background Kinetic Stroke Layer - Fixed clipping and layout */}
      <div 
        ref={bgTextRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-0 pointer-events-none select-none overflow-visible z-0 opacity-40 transform-style-3d py-0"
      >
        <div className="bg-stroke-unit flex text-[50vw] font-black uppercase leading-none tracking-tighter whitespace-nowrap -translate-x-[10%] mb-[-0.2em]"
             style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)', color: 'transparent' }}>
          BEYOND BEYOND BEYOND
        </div>
        <div className="bg-stroke-unit flex text-[50vw] font-black uppercase leading-none tracking-tighter whitespace-nowrap -translate-x-[40%] mb-[-0.2em]"
             style={{ WebkitTextStroke: '3px rgba(255,255,255,0.6)', color: 'transparent' }}>
          VISUALS VISUALS VISUALS
        </div>
        <div className="bg-stroke-unit flex text-[50vw] font-black uppercase leading-none tracking-tighter whitespace-nowrap -translate-x-[20%]"
             style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)', color: 'transparent' }}>
          LIMITS LIMITS LIMITS
        </div>
      </div>

      {/* Main Content - No Glow, Sharp White */}
      <div 
        ref={textRef}
        className="relative z-10 flex flex-col items-center justify-center text-white w-full max-w-[95vw] transform-style-3d"
      >
        <div className="text-[18vw] md:text-[15vw] font-black leading-[0.8] tracking-tighter uppercase italic flex flex-wrap justify-center">
          <div className="flex transform-style-3d">{renderText("BEYOND")}</div>
        </div>
        
        <div className="text-[18vw] md:text-[15vw] font-black leading-[0.8] tracking-tighter uppercase italic flex flex-wrap justify-center mt-[-0.05em]">
          <div className="flex transform-style-3d">{renderText("VISUALS")}</div>
        </div>
        
        <div className="mt-14 md:mt-20 overflow-hidden flex flex-col items-center">
          <div className="h-[2px] w-40 bg-white mb-12 animate-line-expand"></div>
          <p className="text-white font-mono text-[11px] md:text-base tracking-[2em] uppercase text-center max-w-2xl mx-auto leading-relaxed italic">
            DEFINING LOGIC <br/> 
            <span className="text-zinc-500 tracking-[1.4em]">IN A VIRTUAL VOID</span>
          </p>
        </div>
      </div>

      {/* Basic Background Gradient to Ensure Text Legibility over Strokes */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-black opacity-60" />
      
      <style dangerouslySetInnerHTML={{ __html: `
        .bg-radial-gradient {
          background: radial-gradient(circle at center, transparent 0%, black 100%);
        }
        .perspective-2000 {
          perspective: 2000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        @keyframes line-expand {
          from { width: 0; opacity: 0; transform: scaleX(0); }
          to { width: 10rem; opacity: 1; transform: scaleX(1); }
        }
        .animate-line-expand {
          animation: line-expand 3s cubic-bezier(0.19, 1, 0.22, 1) forwards;
        }
      `}} />
    </section>
  );
};

export default BeyondVisualsSection;

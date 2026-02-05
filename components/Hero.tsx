
import React, { useEffect, useRef } from 'react';
import TextScramble from './TextScramble';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const gsap = (window as any).gsap;
    if (!gsap || !titleRef.current) return;

    // Target the two line containers
    const lines = titleRef.current.querySelectorAll('.line');
    
    lines.forEach(line => {
      const text = (line as HTMLElement).innerText;
      (line as HTMLElement).innerHTML = text
        .split('')
        .map(char => `<span class="inline-block char will-change-transform">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');
    });

    const chars = titleRef.current.querySelectorAll('.char');

    // Powerful entry animation
    gsap.fromTo(chars, 
      { 
        y: 200, 
        opacity: 0,
        scaleY: 2,
        skewX: 20,
        filter: "blur(10px)"
      },
      { 
        y: 0, 
        opacity: 1, 
        scaleY: 1,
        skewX: 0,
        filter: "blur(0px)",
        duration: 1.5, 
        stagger: {
          each: 0.03,
          from: "start"
        },
        ease: "expo.out"
      }
    );

    // Mouse Tracking Tilt Effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 40;
      const yPos = (clientY / window.innerHeight - 0.5) * 40;

      gsap.to(titleRef.current, {
        x: xPos,
        y: yPos,
        rotateY: xPos * 0.5,
        rotateX: -yPos * 0.5,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Parallax background marquee
    gsap.to('.hero-bg-text', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5
      },
      x: -500,
      opacity: 0.03
    });

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-6 perspective-2000"
    >
      {/* Background Marquee Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] select-none pointer-events-none z-0">
        <h2 className="hero-bg-text text-[20vw] md:text-[15vw] leading-none whitespace-nowrap text-outline opacity-10 uppercase font-black tracking-tighter">
          UNCOMFORTABLE EXCELLENCE UNCOMFORTABLE EXCELLENCE
        </h2>
      </div>

      <div className="relative z-10 text-center w-full max-w-7xl">
        <h1 
          ref={titleRef}
          className="text-[10vw] md:text-[9vw] leading-[0.8] uppercase tracking-tighter font-black text-white italic drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)] flex flex-col items-center"
        >
          {/* Added padding-right (pr-[0.2em]) and whitespace-nowrap to prevent word splitting and italic clipping */}
          <div className="line block whitespace-nowrap pr-[0.2em] overflow-visible">UNCOMFORTABLE</div>
          <div className="line block whitespace-nowrap pr-[0.2em] overflow-visible">EXCELLENCE</div>
        </h1>
        
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-sm md:text-xl font-bold tracking-[0.5em] text-zinc-500 uppercase">
          <TextScramble text="PUSHING BOUNDARIES" />
          <span className="hidden md:inline text-zinc-800">•</span>
          <TextScramble text="RADICAL DESIGN" delay={1000} />
          <span className="hidden md:inline text-zinc-800">•</span>
          <TextScramble text="FLUID GEOMETRY" delay={2000} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-[0.6em] font-black text-zinc-600 mb-2">ENGAGE SCROLL</p>
      </div>
    </section>
  );
};

export default Hero;

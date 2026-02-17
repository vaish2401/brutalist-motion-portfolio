import React, { useEffect, useRef } from 'react';
import TextScramble from './TextScramble';

const Hero: React.FC<{ start: boolean }> = ({ start }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const gsap = (window as any).gsap;
    if (!gsap || !titleRef.current || !start) return;

    const lines = titleRef.current.querySelectorAll('.line');
    
    lines.forEach(line => {
      const text = (line as HTMLElement).innerText;
      (line as HTMLElement).innerHTML = text
        .split('')
        .map(char => `<span class="inline-block char opacity-0 will-change-transform">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');
    });

    const chars = titleRef.current.querySelectorAll('.char');

    gsap.fromTo(chars, 
      { 
        y: 150, 
        opacity: 0,
        scaleY: 1.5,
        skewX: 15,
        filter: "blur(15px)"
      },
      { 
        y: 0, 
        opacity: 1, 
        scaleY: 1,
        skewX: 0,
        filter: "blur(0px)",
        duration: 1.2, 
        stagger: 0.02,
        ease: "expo.out"
      }
    );

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;
      gsap.to(titleRef.current, { x: xPos, y: yPos, rotateY: xPos * 0.3, rotateX: -yPos * 0.3, duration: 0.8, ease: "power2.out" });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [start]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-6 perspective-2000">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] select-none pointer-events-none z-0">
        <h2 className="hero-bg-text text-[20vw] md:text-[15vw] leading-none whitespace-nowrap text-outline opacity-10 uppercase font-black tracking-tighter">
          UNCOMFORTABLE EXCELLENCE UNCOMFORTABLE EXCELLENCE
        </h2>
      </div>

      <div className="relative z-10 text-center w-full max-w-7xl">
        <h1 ref={titleRef} className="text-[10vw] md:text-[9vw] leading-[0.8] uppercase tracking-tighter font-black text-white italic flex flex-col items-center">
          <div className="line block whitespace-nowrap pr-[0.2em] overflow-visible">UNCOMFORTABLE</div>
          <div className="line block whitespace-nowrap pr-[0.2em] overflow-visible">EXCELLENCE</div>
        </h1>
        
        {/* Updated Scramble Section */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-sm md:text-xl font-bold tracking-[0.5em] text-zinc-500 uppercase">
          <TextScramble text="PUSHING BOUNDARIES" trigger={start} />
          <span className="hidden md:inline text-zinc-800">•</span>
          <TextScramble text="RADICAL DESIGN" delay={1000} trigger={start} />
          <span className="hidden md:inline text-zinc-800">•</span>
          <TextScramble text="FLUID GEOMETRY" delay={2000} trigger={start} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
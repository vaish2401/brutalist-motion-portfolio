
import React, { useEffect, useRef, useState } from 'react';

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const statusTextRef = useRef<HTMLParagraphElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const gsap = (window as any).gsap;
    if (!gsap || hasStarted.current) return;
    hasStarted.current = true;

    // Prepare text for animation
    if (statusTextRef.current) {
      const text = statusTextRef.current.innerText;
      statusTextRef.current.innerHTML = text
        .split('')
        .map(char => `<span class="status-char inline-block opacity-0">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });

      // Start with the background slats fully covering
      tl.set('.preloader-slat', { scaleY: 1 });

      // Animate the status text letters appearing
      tl.to('.status-char', {
        opacity: 1,
        y: -5,
        stagger: 0.02,
        duration: 0.4,
        ease: "power2.out"
      }, 0.2);

      // Increment counter
      tl.to({}, {
        duration: 2.2,
        onUpdate: function() {
          const progress = Math.round(this.progress() * 100);
          setCount(progress);
        },
        ease: "power4.inOut"
      }, 0);

      // Dramatic pause at 100%
      tl.to({}, { duration: 0.3 });

      // Animate counter and status text out aggressively
      tl.to([counterRef.current, statusTextRef.current], {
        y: -150,
        opacity: 0,
        rotateX: 45,
        duration: 0.6,
        ease: "expo.in",
        stagger: 0.05
      });

      // Brutalist curtain reveal: different directions or random stagger
      tl.to('.preloader-slat', {
        scaleY: 0,
        duration: 1.2,
        stagger: {
          each: 0.1,
          from: "random"
        },
        ease: "expo.inOut",
        transformOrigin: (i: number) => i % 2 === 0 ? "top" : "bottom"
      }, "-=0.2");

      tl.set(containerRef.current, { display: 'none' });
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden pointer-events-none"
    >
      {/* Background Slats for the reveal effect */}
      <div className="absolute inset-0 flex">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className="preloader-slat flex-1 h-full bg-white origin-top shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          />
        ))}
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 flex flex-col items-center max-w-xl w-full px-10">
        <div 
          ref={counterRef}
          className="flex flex-col items-center perspective-1000"
        >
          <span className="text-[30vw] md:text-[18vw] font-black text-black leading-none tracking-tighter tabular-nums select-none italic">
            {count.toString().padStart(2, '0')}
          </span>
          <div className="w-full h-1 bg-black/5 mt-2 overflow-hidden">
            <div 
              className="h-full bg-black" 
              style={{ width: `${count}%` }} 
            />
          </div>
        </div>
        
        <p 
          ref={statusTextRef}
          className="mt-12 font-mono text-black text-[10px] md:text-xs tracking-[0.8em] uppercase font-bold text-center"
        >
          ENFORCING NEW STANDARDS
        </p>
      </div>
    </div>
  );
};

export default Preloader;

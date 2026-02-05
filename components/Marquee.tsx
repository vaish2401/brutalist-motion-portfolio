
import React, { useEffect, useRef } from 'react';

interface MarqueeProps {
  text: string;
  speed?: number;
  outline?: boolean;
  reverse?: boolean;
}

const Marquee: React.FC<MarqueeProps> = ({ text, speed = 20, outline = false, reverse = false }) => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const gsap = (window as any).gsap;
    if (!gsap || !marqueeRef.current) return;

    const row = marqueeRef.current;
    const content = row.querySelector('.marquee-content');
    if (!content) return;

    // Duplicating content multiple times to ensure the viewport is always filled
    // for a truly seamless transition.
    const container = row.querySelector('.marquee-inner');
    if (container && container.children.length === 1) {
      for (let i = 0; i < 3; i++) {
        const clone = content.cloneNode(true);
        container.appendChild(clone);
      }
    }

    const duration = speed * (reverse ? 1 : 1);

    gsap.to(container, {
      xPercent: reverse ? 50 : -50,
      ease: "none",
      duration: duration,
      repeat: -1
    });
  }, [speed, reverse]);

  return (
    <div className="relative w-full overflow-hidden py-6 select-none border-y border-zinc-800">
      <div ref={marqueeRef} className="flex will-change-transform">
        <div className="marquee-inner flex whitespace-nowrap">
          <div className="marquee-content flex items-center shrink-0">
            {[...Array(4)].map((_, i) => (
              <span 
                key={i} 
                className={`text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter px-6 md:px-12 flex items-center ${
                  outline ? 'text-outline hover:text-white transition-colors duration-500' : 'text-white'
                }`}
              >
                {text}
                <span className="mx-6 md:mx-12 opacity-30 text-[4vw] md:text-[3vw]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .text-outline {
          -webkit-text-stroke: 1.5px #fff;
          color: transparent;
        }
      `}} />
    </div>
  );
};

export default Marquee;

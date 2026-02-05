import React, { useEffect, useRef } from 'react';

interface ProjectProps {
  title: string;
  image: string;
  category: string;
  year: string;
  description: string; // Added description prop
  onViewImage: (img: string) => void;
}

const ProjectSection: React.FC<ProjectProps> = ({ title, image, category, year, description, onViewImage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    const titleElements = titleContainerRef.current?.querySelectorAll('.project-title-text');
    titleElements?.forEach(el => {
      const text = el.textContent || "";
      el.innerHTML = text.split('').map(char => `<span class="char inline-block">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
    });

    const ctx = gsap.context(() => {
      const chars = titleContainerRef.current?.querySelectorAll('.char');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=110%", 
          pin: true,
          scrub: 0.8,
          anticipatePin: 1
        }
      });

      tl.fromTo(imgRef.current, 
        { scale: 1.4, filter: "blur(20px) brightness(0.2)", y: 60 },
        { scale: 1, filter: "blur(0px) brightness(1)", y: 0, ease: "power2.out", duration: 1 },
        0
      );

      tl.fromTo(glowRef.current,
        { opacity: 0, scale: 0.3, filter: "blur(20px)" },
        { 
          opacity: 0.7, 
          scale: 1.4, 
          filter: "blur(140px)", 
          ease: "power3.out", 
          duration: 1.5 
        },
        0.1
      );

      tl.fromTo(chars, 
        { opacity: 0, y: 80, scale: 0.8, filter: "blur(8px)" },
        { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", stagger: 0.015, ease: "expo.out", duration: 0.8 },
        0.05
      );

      tl.fromTo(infoRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, ease: "power2.out", duration: 0.6 },
        0.3
      );

      const exitStart = 1.0; 

      tl.to(contentRef.current, {
        scale: 4,
        rotation: 15,
        filter: "blur(30px)",
        opacity: 0,
        ease: "power2.in", 
        duration: 0.8
      }, exitStart);

      tl.to(glowRef.current, {
        opacity: 0,
        scale: 2.5,
        duration: 0.8
      }, exitStart);

      tl.to(titleContainerRef.current, {
        y: -150,
        scale: 0.8,
        ease: "none",
        duration: 0.8
      }, exitStart);

      tl.to(imgRef.current, {
        y: 150,
        scale: 1.3,
        ease: "none",
        duration: 0.8
      }, exitStart);
    });

    return () => ctx.revert();
  }, [title]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black z-10"
    >
      <div 
        ref={contentRef}
        className="relative w-full h-full flex items-center justify-center px-6 md:px-20 will-change-transform"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-7xl items-center">
          
          <div ref={infoRef} className="md:col-span-4 z-10 order-2 md:order-1">
            <div className="flex flex-col gap-2">
              <span className="text-zinc-500 uppercase tracking-widest font-bold text-sm">{year} — {category}</span>
              <div className="h-px w-20 bg-zinc-800 mb-4"></div>
              {/* Updated to use dynamic description */}
              <p className="text-lg md:text-xl text-zinc-400 max-w-xs font-['Archivo_Black'] leading-relaxed italic">
                {description}
              </p>
            </div>
          </div>

          <div className="md:col-span-8 relative group order-1 md:order-2">
            <div 
              ref={glowRef}
              className="absolute inset-0 -z-10 bg-white/40 rounded-full group-hover:bg-white/70 group-hover:scale-150 transition-all duration-1000 mix-blend-screen will-change-[filter,opacity,transform]"
            />

            <div className="relative overflow-hidden aspect-[4/3] md:aspect-video rounded-none bg-zinc-900 shadow-[0_0_100px_rgba(255,255,255,0.05)]">
              <img 
                ref={imgRef}
                src={image} 
                alt={title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000 grayscale group-hover:grayscale-0 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            </div>
            
            <div 
              ref={titleContainerRef}
              className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none overflow-hidden will-change-transform"
            >
              <div className="relative pointer-events-auto">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-[1.5vw] font-mono tracking-[1em] text-white opacity-0 group-hover:opacity-40 group-hover:-translate-y-[220%] transition-all duration-700 ease-expo uppercase">
                  PROJECT
                </span>

                <h3 className="project-title-text text-[10vw] md:text-[9vw] font-black uppercase tracking-tighter leading-none text-center font-['Archivo_Black'] text-outline opacity-30 group-hover:opacity-5 transition-opacity duration-700 italic">
                  {title}
                </h3>
                
                <h3 className="project-title-text absolute inset-0 text-[10vw] md:text-[9vw] font-black uppercase tracking-tighter leading-none text-center font-['Archivo_Black'] text-white clip-reveal group-hover:clip-reveal-full transition-all duration-1000 ease-expo italic pr-[0.1em]">
                  {title}
                </h3>
              </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
              .clip-reveal {
                clip-path: inset(100% 0 0 0);
              }
              .group:hover .clip-reveal-full {
                clip-path: inset(0 0 0 0);
              }
              .ease-expo {
                transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
              }
              .char {
                will-change: transform, opacity, filter;
              }
            `}} />

            <div className="absolute bottom-10 right-10 z-20">
              <button 
                onClick={() => onViewImage(image)}
                className="overflow-hidden group/btn"
              >
                <div className="flex items-center gap-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-100">
                   <div className="w-12 h-[2px] bg-white"></div>
                   <span className="text-white uppercase text-xs font-bold tracking-[0.4em]">
                    VIEW IMAGE
                  </span>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
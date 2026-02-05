
import React, { useEffect, useRef, useState } from 'react';

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isError, setIsError] = useState(false);
  const [statusMsg, setStatusMsg] = useState('SUBMIT INTENT');

  useEffect(() => {
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;
    if (!gsap || !ScrollTrigger || !titleRef.current) return;

    // Split footer heading into characters for staggered entry
    const lines = titleRef.current.querySelectorAll('.footer-line');
    lines.forEach(line => {
      const text = (line as HTMLElement).innerText;
      (line as HTMLElement).innerHTML = text
        .split('')
        .map(char => `<span class="inline-block footer-char will-change-transform">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');
    });

    const ctx = gsap.context(() => {
      // Reveal Title: Staggered with Blur-to-Clear effect
      gsap.from('.footer-char', {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
        y: 80,
        opacity: 0,
        rotateX: -60,
        scale: 0.9,
        filter: "blur(30px)",
        stagger: {
          each: 0.04,
          from: "start"
        },
        duration: 1.5,
        ease: "expo.out"
      });

      // Cinematic staggered reveal for form groups
      gsap.from('.form-input-group', {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        filter: "blur(40px)",
        stagger: 0.2,
        duration: 1.4,
        ease: "power4.out"
      });

      // Contact and Social Info reveal
      gsap.from('.footer-meta-item', {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        filter: "blur(10px)",
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out"
      });

      // Submit button reveal
      gsap.from('.submit-btn-wrapper', {
        scrollTrigger: {
          trigger: '.submit-btn-wrapper',
          start: "top 95%",
        },
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "expo.inOut"
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation Logic
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setIsError(true);
      setStatusMsg('MISSING DATA');
      
      const gsap = (window as any).gsap;
      if (gsap) {
        gsap.to('.submit-btn-inner', {
          x: [-10, 10, -10, 10, 0],
          duration: 0.4,
          ease: "power2.inOut"
        });
      }

      setTimeout(() => {
        setIsError(false);
        setStatusMsg('SUBMIT INTENT');
      }, 2000);
      return;
    }

    alert("INTENT SUBMITTED. STAND BY FOR TRANSMISSION.");
    setFormState({ name: '', email: '', message: '' });
    setStatusMsg('SUBMITTED');
    setTimeout(() => setStatusMsg('SUBMIT INTENT'), 3000);
  };

  const socialLinks = [
    { name: 'Instagram', url: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
    { name: 'Behance', url: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.228 15.01h-2.228v-2.013h2.228c.633 0 1.15.394 1.15 1.007s-.517 1.006-1.15 1.006zm-.339-5.99h-1.889v1.981h1.889c.572 0 1.04-.375 1.04-.99s-.468-.991-1.04-.991zm16.111 2.98c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10zm-13.431-1.503c.875-.546 1.341-1.353 1.341-2.438 0-2.035-1.527-3.049-3.491-3.049h-4.688v10h4.949c2.259 0 3.841-1.127 3.841-3.235 0-1.487-.743-2.485-1.952-3.278zm5.727-2.497h4.864v-.966h-4.864v.966zm5.244 5.011c0-2.585-1.391-4.001-3.691-4.001-2.228 0-3.661 1.441-3.661 4.001s1.378 4 3.708 4c1.808 0 3.03-.895 3.535-2.203h-1.635c-.29.505-.911.896-1.803.896-.944 0-1.583-.541-1.742-1.511h5.275c.007-.061.014-.492.014-.182zm-5.228-.62c.112-.904.757-1.48 1.644-1.48.887 0 1.503.576 1.63 1.48h-3.274z"/></svg> },
    { name: 'Dribbble', url: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 24c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12zm1.261-21.731c1.074.2 2.1.558 3.048 1.052-.392 1.026-.98 2.222-1.751 3.518-1.543-.538-3.187-.892-4.887-1.044.131-1.328.665-2.618 1.59-3.526zm-3.321.366c-.845.824-1.347 1.989-1.483 3.197-2.083.037-4.144.332-6.108.857.51-1.666 1.485-3.14 2.78-4.27 1.417-.678 3.018-1.034 4.811.216zm-7.616 5.894c1.884-.504 3.864-.813 5.864-.872.102.261.206.522.311.782-2.19 1.02-4.067 2.656-5.549 4.795-.494-1.504-.717-3.088-.626-4.705zm.937 6.456c1.37-1.947 3.111-3.418 5.161-4.329.582 1.472 1.088 3.024 1.493 4.609-2.551.815-4.814 2.13-6.628 3.844-.026-1.398-.026-2.73 0-4.124zm8.682 3.657c-.378-1.494-.848-2.955-1.397-4.341 1.665.342 3.264.872 4.757 1.574-.607 1.258-1.491 2.37-2.57 3.267-.25.32-.516.63-.79.9-.044-.02-.088-.04-.132-.06l-.234-.411-.234-.929zm5.954-4.524c-1.583-.755-3.295-1.332-5.086-1.705.698-1.226 1.253-2.392 1.649-3.412 1.636.721 3.064 1.789 4.161 3.102-.213.722-.446 1.341-.724 2.015zm-2.126-7.391c-.374.922-.9 1.996-1.543 3.114-1.52-.514-3.148-.868-4.843-1.034.123-1.127.534-2.181 1.196-3.037.844.202 1.652.528 2.398.957h2.792z"/></svg> },
    { name: 'X', url: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z"/></svg> },
    { name: 'LinkedIn', url: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> }
  ];

  return (
    <footer ref={footerRef} className="bg-white text-black pt-16 pb-8 px-0 overflow-hidden border-t-8 border-black perspective-2000">
      <div className="max-w-[95vw] mx-auto px-6 md:px-12 flex flex-col gap-12 lg:gap-16">
        
        {/* Main 50/50 Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-start">
          
          {/* Left Column */}
          <div className="flex flex-col gap-8 lg:pr-20">
            <div>
              <h2 
                ref={titleRef}
                className="footer-title text-[12vw] lg:text-[6.5vw] font-black leading-[0.8] uppercase tracking-tighter mb-6 overflow-visible italic"
              >
                <div className="footer-line block whitespace-nowrap">START A</div>
                <div className="footer-line block whitespace-nowrap">PROJECT</div>
              </h2>
              
              <div className="footer-meta-item space-y-2 mb-8">
                <p className="font-mono text-[9px] tracking-[0.5em] uppercase text-zinc-400">Transmission Node</p>
                <a 
                  href="mailto:hello@alexrivera.com" 
                  className="group relative text-xl md:text-2xl font-black inline-block uppercase tracking-tighter hover:italic transition-all duration-300"
                >
                  <span className="relative z-10">HELLO@ALEXRIVERA.COM</span>
                  <div className="absolute bottom-1 left-0 w-full h-[2px] bg-black scale-x-100 group-hover:scale-x-0 transition-transform duration-500 origin-right"></div>
                </a>
              </div>
            </div>

            <div className="footer-meta-item">
              <p className="font-mono text-[9px] tracking-[0.5em] uppercase text-zinc-400 mb-4">Social Grid</p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.url} 
                    title={link.name}
                    className="flex items-center justify-center p-2 border-2 border-black/5 hover:bg-black hover:text-white transition-all duration-300 hover:scale-110 active:scale-95"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Form) */}
          <div className="lg:pl-20 lg:border-l-2 lg:border-black/5">
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="form-input-group relative border-b-2 border-black/10 hover:border-black transition-colors pb-4 group">
                <label className="block font-mono text-[8px] tracking-[0.6em] uppercase font-bold text-zinc-400 mb-1 group-focus-within:text-black transition-colors">
                  01 // IDENTIFICATION
                </label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  placeholder="WHO ARE YOU?"
                  className="w-full bg-transparent text-lg md:text-xl font-black uppercase tracking-tighter outline-none placeholder:text-zinc-200"
                />
              </div>

              <div className="form-input-group relative border-b-2 border-black/10 hover:border-black transition-colors pb-4 group">
                <label className="block font-mono text-[8px] tracking-[0.6em] uppercase font-bold text-zinc-400 mb-1 group-focus-within:text-black transition-colors">
                  02 // FREQUENCY
                </label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  placeholder="WHERE TO REACH YOU?"
                  className="w-full bg-transparent text-lg md:text-xl font-black uppercase tracking-tighter outline-none placeholder:text-zinc-200"
                />
              </div>

              <div className="form-input-group relative border-b-2 border-black/10 hover:border-black transition-colors pb-4 group">
                <label className="block font-mono text-[8px] tracking-[0.6em] uppercase font-bold text-zinc-400 mb-1 group-focus-within:text-black transition-colors">
                  03 // OBJECTIVE
                </label>
                <textarea 
                  rows={1}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="TELL ME EVERYTHING..."
                  className="w-full bg-transparent text-lg md:text-xl font-black uppercase tracking-tighter outline-none placeholder:text-zinc-200 resize-none"
                />
              </div>

              {/* Smaller & Sleeker Submit Button */}
              <div className="submit-btn-wrapper pt-4 flex justify-start">
                <button 
                  onClick={handleSubmit}
                  className={`submit-btn-inner relative min-w-[280px] h-16 md:h-20 bg-black text-white px-8 overflow-hidden transition-all duration-500 flex items-center justify-between gap-6 group/btn ${isError ? 'bg-red-600' : 'hover:bg-zinc-900'}`}
                >
                  <div className="relative z-10 flex items-center justify-between w-full">
                     <span className={`text-xl md:text-2xl font-black uppercase italic leading-none tracking-tighter flex transition-colors duration-300 ${isError ? 'text-white' : ''}`}>
                        {statusMsg.split('').map((char, i) => (
                          <span 
                            key={i} 
                            className="flicker-char inline-block"
                            style={{ animationDelay: `${Math.random() * 0.5}s` }}
                          >
                            {char === ' ' ? '\u00A0' : char}
                          </span>
                        ))}
                     </span>
                     <svg 
                        className={`w-6 h-6 md:w-8 md:h-8 transform group-hover/btn:translate-x-2 transition-transform duration-500 ${isError ? 'animate-pulse' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M5 12h14M12 5l7 7-7 7" />
                     </svg>
                  </div>
                  
                  {/* Background Inversion Effect */}
                  <div className="absolute inset-0 bg-white transform translate-y-full group-hover/btn:translate-y-0 transition-transform duration-700 ease-expo mix-blend-difference"></div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Time Bar with Dynamic Font Glitch Effect */}
      <div className="max-w-[95vw] mx-auto px-6 md:px-12 mt-16 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-black/5 pt-8">
        <div className="text-center md:text-left">
          <p className="velocity-text-flicker text-black font-black uppercase text-xl md:text-2xl italic tracking-tighter leading-none cursor-default transition-all duration-300">
            VELOCITY OVER EVERYTHING
          </p>
        </div>
        <div className="flex items-center gap-8">
           <div className="text-right hidden sm:block">
              <p className="text-zinc-400 font-mono text-[8px] uppercase tracking-widest mb-1">LOCAL TIME</p>
              <p className="text-black font-black text-lg italic tracking-tighter">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} GMT
              </p>
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center animate-spin-slow">
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .ease-expo {
          transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        @keyframes char-flicker {
          0% { opacity: 1; filter: blur(0px); transform: scaleY(1); }
          2% { opacity: 0; filter: blur(10px); transform: scaleY(1.5); }
          4% { opacity: 1; filter: blur(0px); transform: scaleY(1); }
          50% { opacity: 1; }
          52% { opacity: 0.3; filter: brightness(2); }
          54% { opacity: 1; }
          100% { opacity: 1; }
        }
        .group:hover .flicker-char, .group\\/btn:hover .flicker-char {
          animation: char-flicker 0.4s infinite;
        }
        .footer-char {
          will-change: transform, opacity, filter;
        }

        /* Velocity Text Font Flicker */
        @keyframes font-flicker {
          0% { font-family: 'Archivo Black', sans-serif; }
          15% { font-family: 'Syncopate', sans-serif; letter-spacing: -0.05em; }
          30% { font-family: 'Anton', sans-serif; letter-spacing: 0.1em; }
          45% { font-family: 'Space Grotesk', sans-serif; font-weight: 800; }
          60% { font-family: 'Unbounded', sans-serif; letter-spacing: -0.1em; }
          75% { font-family: 'Bebas Neue', cursive; }
          90% { font-family: 'mono', monospace; letter-spacing: 0.2em; }
          100% { font-family: 'Archivo Black', sans-serif; }
        }
        .velocity-text-flicker:hover {
          animation: font-flicker 0.6s infinite steps(1);
          color: #000;
        }
      `}} />
    </footer>
  );
};

export default Footer;

import React from 'react';
import logo from './resources/logo.png';

const Navbar: React.FC<{ show: boolean }> = ({ show }) => {
  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[90] h-16 flex items-center justify-center transition-opacity duration-700 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md border-b border-white/10 shadow-2xl" />
      
      <div className="relative flex items-center justify-center w-full h-full">
        <img 
          src={logo} 
          alt="Logo" 
          className="nav-logo absolute object-contain block"
          style={{ 
            height: 'var(--logo-height, 220px)', 
            width: 'auto',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 100,
            transition: 'opacity 1s ease-in-out',
            opacity: show ? 1 : 0
          }}
        />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        :root { --logo-height: 220px; }
        @media (max-width: 768px) {
          :root { --logo-height: 120px; }
          .nav-logo {
            visibility: visible !important;
          }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
import React from 'react';
import logo from './resources/logo.png';

const Navbar: React.FC = () => {
  return (
    /* Glass bar remains sleek (h-16 = 64px) */
    <nav className="fixed top-0 left-0 w-full z-[90] h-16 flex items-center justify-center">
      
      {/* Liquid Glass Effect */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md border-b border-white/10 shadow-2xl" />
      
      {/* Centering Container */}
      <div className="relative flex items-center justify-center w-full h-full">
        <img 
          src={logo} 
          alt="Logo" 
          className="absolute object-contain"
          style={{ 
            height: '220px',      /* Increased from 180px to 220px */
            width: 'auto',
            maxHeight: 'none', 
            maxWidth: 'none',
            top: '50%',           /* Center point */
            transform: 'translateY(-50%)', /* Keeps it perfectly balanced */
            zIndex: 100
          }}
        />
      </div>
    </nav>
  );
};

export default Navbar;
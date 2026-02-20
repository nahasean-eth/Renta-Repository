
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const RobotIcon: React.FC<{ className?: string, color?: string }> = ({ className = "h-6", color = "#FF3131" }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill="none" 
    stroke={color} 
    strokeWidth="2.5" 
    strokeLinecap="square" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2V5M5 5V7M19 5V7" />
    <rect x="4" y="7" width="16" height="12" rx="1" />
    <path d="M9 11H9.01M15 11H15.01" strokeWidth="3" />
    <path d="M8 15H16" />
  </svg>
);

interface NavbarProps {
  isVisible: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isVisible }) => {
  const location = useLocation();
  const [access, setAccess] = useState<string | null>(localStorage.getItem('renta_access'));

  useEffect(() => {
    setAccess(localStorage.getItem('renta_access'));
  }, [location]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        
        window.history.pushState(null, '', `/#${targetId}`);
      }
    }
  };

  const getPortalLabel = () => {
    if (!access) return 'Access Portal';
    if (access === 'sovereign') return 'Admin Center';
    if (access === 'operator') return 'Operator Console';
    return 'User Console';
  };

  return (
    <nav 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-7xl transition-all duration-700 ease-in-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <div className="glass px-8 py-4 rounded-full flex items-center justify-between border border-white/10 shadow-2xl">
        {/* Empty space for persistent BrandHeader on the left */}
        <div className="w-32 hidden md:block"></div>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/#verified-marketplace" 
            onClick={(e) => handleNavClick(e, 'verified-marketplace')}
            className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${location.pathname === '/' && location.hash === '#verified-marketplace' ? 'text-white' : 'text-white/40 hover:text-white'}`}
          >
            Marketplace
          </Link>
          <Link to="/tasks" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${location.pathname === '/tasks' ? 'text-white' : 'text-white/40 hover:text-white'}`}>Contract Hub</Link>
          {access === 'sovereign' && (
            <Link to="/admin" className={`text-[11px] font-black uppercase tracking-[0.3em] transition-colors ${location.pathname === '/admin' ? 'text-[#FF3131]' : 'text-[#FF3131]/60 hover:text-[#FF3131]'}`}>
              Sovereign_Alpha
            </Link>
          )}
          <Link to="/pricing" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${location.pathname === '/pricing' ? 'text-white' : 'text-white/40 hover:text-white'}`}>Pricing</Link>
          <Link to="/whitepaper" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${location.pathname === '/whitepaper' ? 'text-white' : 'text-white/40 hover:text-white'}`}>Whitepaper</Link>
          <Link to="/about" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${location.pathname === '/about' ? 'text-white' : 'text-white/40 hover:text-white'}`}>About</Link>
        </div>

        <div className="flex items-center gap-8">
          <Link to={access ? "/dashboard" : "/auth"} className="bg-gradient-to-r from-[#FF3131] to-[#D70000] text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-[#FF3131]/20">
            {getPortalLabel()}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

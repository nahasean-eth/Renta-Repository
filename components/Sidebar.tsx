
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isVisible: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isVisible }) => {
  const location = useLocation();
  const access = localStorage.getItem('renta_access');

  const navItems = [
    { label: 'Marketplace', path: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { label: 'Contract Hub', path: '/tasks', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { label: 'Pricing', path: '/pricing', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Whitepaper', path: '/whitepaper', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { label: 'Documentation', path: '/docs', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { label: 'About', path: '/about', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Contact', path: '/contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  ];

  if (access) {
    navItems.push({ label: 'Ledger', path: '/dashboard', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' });
  }

  if (access === 'sovereign') {
    navItems.push({ label: 'Admin Control', path: '/admin', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' });
  }

  const perspective = (access || 'user') as 'user' | 'operator' | 'sovereign';
  const accentColor = perspective === 'operator' || perspective === 'sovereign' ? '#FF3131' : '#FFFFFF';

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col pt-40 pb-8 z-[120] transition-all duration-700 ease-in-out ${
        isVisible ? 'translate-x-0 opacity-100 w-20 lg:w-64' : '-translate-x-full opacity-0 w-0'
      }`}
    >
      <div className="px-6 mb-10 hidden lg:block overflow-hidden whitespace-nowrap">
        <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-2">Access Level</div>
        <div className="text-[12px] font-black uppercase tracking-widest flex items-center gap-2" style={{ color: accentColor }}>
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }}></div>
          {perspective === 'sovereign' ? 'Sovereign_Alpha' : `${perspective}_access`}
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 lg:px-6 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-sm transition-all group overflow-hidden ${
                isActive 
                  ? 'text-black shadow-lg' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
              style={{ 
                backgroundColor: isActive ? accentColor : 'transparent',
                boxShadow: isActive ? `0 0 20px ${accentColor}33` : 'none'
              }}
            >
              <svg className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-black' : 'text-gray-600 group-hover:text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
              </svg>
              <span className="hidden lg:block text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 pt-6 border-t border-white/5 hidden lg:block overflow-hidden whitespace-nowrap">
        <div className="text-[8px] font-bold text-gray-700 uppercase tracking-widest mb-2">Protocol Status</div>
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
           <span className="text-[9px] font-mono text-gray-500 uppercase">Synced_OK</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

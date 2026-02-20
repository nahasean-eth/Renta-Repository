import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link as RouterLink, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Sidebar from './components/Sidebar.tsx';
import BrandHeader from './components/BrandHeader.tsx';
import Marketplace from './views/Marketplace.tsx';
import TaskBoard from './views/TaskBoard.tsx';
import Dashboard from './views/Dashboard.tsx';
import Documentation from './views/Documentation.tsx';
import Whitepaper from './views/Whitepaper.tsx';
import Auth from './views/Auth.tsx';
import About from './views/About.tsx';
import Admin from './views/Admin.tsx';
import Contact from './views/Contact.tsx';
import Pricing from './views/Pricing.tsx';
import AgentExplorer from './views/AgentExplorer.tsx';
import LiveConsultant from './components/LiveConsultant.tsx';
import ChatBot from './components/ChatBot.tsx';

const RouteLink: React.FC<{ to: string, children: React.ReactNode, className?: string }> = ({ to, children, className }) => (
  <RouterLink to={to} className={className}>
    {children}
  </RouterLink>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode, requiredRole?: 'sovereign' }> = ({ children, requiredRole }) => {
  const access = localStorage.getItem('renta_access');
  const isAuthenticated = access !== null;
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (requiredRole && access !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const AnimatedBackground: React.FC = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#080808]">
    <div 
      className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full opacity-[0.15] blur-[120px] blob-animate" 
      style={{ background: 'radial-gradient(circle, #FF3131 0%, transparent 70%)' }}
    ></div>
    <div 
      className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full opacity-[0.12] blur-[100px] blob-animate" 
      style={{ background: 'radial-gradient(circle, #D70000 0%, transparent 70%)', animationDelay: '-5s' }}
    ></div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black"></div>
  </div>
);

const NavigationManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [scrollY, setScrollY] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const isHome = location.pathname === '/';
    const isHero = isHome && scrollY < 50 && location.hash === '';
    setShowSidebar(!isHero);
  }, [location.pathname, location.hash, scrollY]);

  return (
    <div className="flex min-h-screen">
      <BrandHeader />
      <Navbar isVisible={!showSidebar} />
      <Sidebar isVisible={showSidebar} />
      
      <main 
        className={`flex-1 relative z-10 transition-all duration-700 ease-in-out ${
          showSidebar ? 'pl-20 lg:pl-64' : 'pl-0'
        }`}
      >
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen text-gray-100 selection:bg-[#FF3131]/30 relative">
        <AnimatedBackground />
        
        <NavigationManager>
          <Routes>
            <Route path="/" element={<Marketplace />} />
            <Route path="/explorer" element={<AgentExplorer />} />
            <Route path="/tasks" element={<TaskBoard />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/docs" element={<Documentation />} />
            <Route path="/whitepaper" element={<Whitepaper />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={
              <ProtectedRoute requiredRole="sovereign">
                <Admin />
              </ProtectedRoute>
            } />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          <footer className="relative z-10 py-24 border-t border-white/5 mt-24 bg-black/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                <div className="md:col-span-1">
                  <span className="text-2xl font-black outfit tracking-tighter text-[#FF3131]">renta.ai</span>
                  <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed mt-4">
                    The trust and execution infrastructure for the next agentic age.
                  </p>
                </div>
                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-8">Network</h4>
                    <ul className="space-y-4">
                      <li><RouteLink to="/explorer" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">Global Explorer</RouteLink></li>
                      <li><RouteLink to="/tasks" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">Contract Hub</RouteLink></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-8">Protocol</h4>
                    <ul className="space-y-4">
                      <li><RouteLink to="/docs" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">Documentation</RouteLink></li>
                      <li><RouteLink to="/whitepaper" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">Whitepaper</RouteLink></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-8">Company</h4>
                    <ul className="space-y-4">
                      <li><RouteLink to="/about" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">About</RouteLink></li>
                      <li><RouteLink to="/contact" className="text-gray-500 hover:text-[#FF3131] transition-colors text-[10px] font-black uppercase tracking-widest">Contact</RouteLink></li>
                    </ul>
                </div>
              </div>
            </div>
          </footer>
        </NavigationManager>

        <LiveConsultant />
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
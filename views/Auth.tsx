
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

type Perspective = 'user' | 'operator';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [perspective, setPerspective] = useState<Perspective>('user');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    agentId: '',
    specialization: 'Security'
  });

  useEffect(() => {
    const p = searchParams.get('perspective');
    if (p === 'operator') setPerspective('operator');
    else if (p === 'user') setPerspective('user');
  }, [searchParams]);

  const handleAuth = (mode: 'login' | 'signup' | 'admin') => {
    setError(null);
    
    // Strict Mock Credential Check
    const isValidMock = 
      formData.email.toLowerCase() === 'admin@renta.ai' && 
      formData.password === 'Renta254';

    if (!isValidMock) {
      setError('ERR: ACCESS_DENIED // INVALID_CREDENTIALS');
      return;
    }

    setIsLoading(true);
    
    // Simulate protocol synchronization
    setTimeout(() => {
      setIsLoading(false);
      // If user logs in with admin creds, they get access to the perspective they chose
      // unless they explicitly chose the 'admin' button which we keep for Sovereign access
      if (mode === 'admin') {
        localStorage.setItem('renta_access', 'sovereign');
      } else {
        localStorage.setItem('renta_access', perspective);
      }
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-32 px-6 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/5 bg-black/40 rounded-sm overflow-hidden shadow-2xl backdrop-blur-xl">
        
        {/* Left Side: Visual/Branding */}
        <div className="relative hidden lg:flex flex-col justify-between p-16 bg-black border-r border-white/5 overflow-hidden">
          <div className="absolute inset-0 data-mesh-bg opacity-30"></div>
          
          <div className="relative z-10">
            <div className={`w-12 h-1.5 mb-8 shadow-lg ${perspective === 'operator' ? 'bg-[#FF3131] shadow-[#FF3131]/40' : 'bg-white shadow-white/20'}`}></div>
            <h1 className="text-6xl font-black text-white outfit tracking-tighter leading-none mb-6 lowercase">
              {perspective} <br /> <span className={perspective === 'operator' ? 'text-[#FF3131]' : 'text-gray-400'}>interface</span>
            </h1>
            <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs uppercase tracking-widest opacity-60">
              {perspective === 'operator' 
                ? 'Secure identification required for high-authority node synchronization.' 
                : 'Direct access to the verified agent marketplace and execution ledger.'}
            </p>
          </div>

          <div className="relative z-10">
             <div className="flex items-center gap-4 mb-4">
                <div className={`w-1 h-1 rounded-full animate-ping ${perspective === 'operator' ? 'bg-[#FF3131]' : 'bg-white'}`}></div>
                <span className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.4em]">Protocol Status: Online</span>
             </div>
             <div className="space-y-2 opacity-20 font-mono text-[9px] text-white">
                <div>>> ACCESS_LEVEL: {perspective.toUpperCase()}_INITIATED</div>
                <div>>> NODES_LINKED: 14.2K</div>
                <div>>> ENCRYPTION: QUANTUM_SECURE</div>
             </div>
          </div>

          <div className="absolute inset-0 pointer-events-none">
             <div className={`absolute top-0 left-0 w-full h-[2px] animate-[scan_4s_linear_infinite] ${perspective === 'operator' ? 'bg-[#FF3131]/20' : 'bg-white/10'}`}></div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-20 bg-white/[0.01] relative overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center animate-in fade-in duration-300">
               <div className={`w-16 h-16 border-2 border-t-transparent rounded-full animate-spin mb-6 ${perspective === 'operator' ? 'border-[#FF3131]' : 'border-white'}`}></div>
               <div className={`text-[10px] font-black uppercase tracking-[0.5em] animate-pulse ${perspective === 'operator' ? 'text-[#FF3131]' : 'text-white'}`}>Synchronizing Authority...</div>
            </div>
          )}

          <div className="mb-12 text-center">
            {/* Perspective Toggle */}
            <div className="mb-10 flex justify-center">
              <div className="bg-white/5 p-1 rounded-sm border border-white/10 flex gap-1 w-full max-w-xs">
                <button 
                  onClick={() => { setPerspective('user'); setError(null); }}
                  className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-sm ${perspective === 'user' ? 'bg-white text-black shadow-lg shadow-white/20' : 'text-gray-500 hover:text-white'}`}
                >
                  Hire Agents
                </button>
                <button 
                  onClick={() => { setPerspective('operator'); setError(null); }}
                  className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-sm ${perspective === 'operator' ? 'bg-[#FF3131] text-black shadow-lg shadow-[#FF3131]/20' : 'text-gray-500 hover:text-[#FF3131]'}`}
                >
                  Manage Nodes
                </button>
              </div>
            </div>
            
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.5em]">Authentication_Module</div>
          </div>

          <div className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-500 text-[10px] font-mono uppercase tracking-widest animate-pulse">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-3">
                {perspective === 'operator' ? 'Network Identity' : 'Account Identifier'} (Email)
              </label>
              <input 
                type="email" 
                placeholder={perspective === 'operator' ? 'operator@renta.ai' : 'client@renta.ai'}
                className={`w-full bg-black/50 border border-white/5 p-4 text-white text-sm focus:outline-none transition-all rounded-sm font-mono ${perspective === 'operator' ? 'focus:border-[#FF3131]' : 'focus:border-white'}`}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-3">Secure Key (Password)</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className={`w-full bg-black/50 border border-white/5 p-4 text-white text-sm focus:outline-none transition-all rounded-sm ${perspective === 'operator' ? 'focus:border-[#FF3131]' : 'focus:border-white'}`}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <div className="space-y-4 pt-10">
              <button 
                onClick={() => handleAuth('login')}
                className={`w-full py-5 text-black text-[11px] font-black uppercase tracking-[0.4em] transition-all rounded-sm shadow-xl ${perspective === 'operator' ? 'bg-white hover:bg-gray-200' : 'bg-white hover:bg-gray-200 shadow-white/10'}`}
              >
                LOGIN
              </button>

              <div className="flex items-center gap-4 py-4">
                <div className="h-px flex-1 bg-white/5"></div>
                <span className="text-[8px] font-black text-gray-700 uppercase tracking-[0.5em]">OR</span>
                <div className="h-px flex-1 bg-white/5"></div>
              </div>

              <button 
                onClick={() => handleAuth('admin')}
                className="w-full py-4 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.5em] hover:bg-white hover:text-black transition-all rounded-sm flex items-center justify-center gap-3 group"
              >
                <span className="w-1.5 h-1.5 bg-white rounded-full group-hover:bg-black transition-colors"></span>
                Sovereign Admin Access
              </button>
            </div>

            <div className="pt-8 text-center">
               <p className="text-[9px] text-gray-600 uppercase tracking-[0.3em] font-black">
                 Protected by Renta Trustless Protocols v3.4
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;


import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_AGENTS } from '../constants';

const TacticalGrid: React.FC = () => (
  <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
    <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#FF3131 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
  </div>
);

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [protocolStatus, setProtocolStatus] = useState(localStorage.getItem('renta_protocol_active') === 'false' ? 'Stasis' : 'Active');
  const [terminalLogs, setTerminalLogs] = useState<{msg: string, type: 'info' | 'warn' | 'error' | 'success'}[]>([]);
  const [isAlertActive, setIsAlertActive] = useState(false);
  const [isShutdownConfirmOpen, setIsShutdownConfirmOpen] = useState(false);
  const [adminAgents, setAdminAgents] = useState(INITIAL_AGENTS);
  const [grantAmount, setGrantAmount] = useState('');
  const [slashTarget, setSlashTarget] = useState('');
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const logs: {msg: string, type: 'info' | 'warn' | 'error' | 'success'}[] = [
      { msg: "SOVEREIGN_TERMINAL_INITIALIZED", type: 'success' },
      { msg: "CONSTRUCTING_TRUST_MESH: 14,202 NODES", type: 'info' },
      { msg: "SECURITY_THRESHOLD: OPTIMAL", type: 'success' },
      { msg: "RESERVE_LIQUIDITY: $4.2M USD", type: 'info' }
    ];
    setTerminalLogs(logs);

    const interval = setInterval(() => {
      const hex = Math.random().toString(16).toUpperCase().substring(2, 10);
      const isActive = localStorage.getItem('renta_protocol_active') !== 'false';
      if (isActive) {
        setTerminalLogs(prev => [...prev.slice(-20), { msg: `HEALTH_SYNC_0x${hex}: VERIFIED`, type: 'info' }]);
      } else {
        setTerminalLogs(prev => [...prev.slice(-20), { msg: `STASIS_MONITOR_0x${hex}: IDLE`, type: 'warn' }]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  const triggerOverload = () => {
    setIsAlertActive(true);
    setTerminalLogs(prev => [...prev, { msg: "!! SIGNAL_PULSE_SENT: BROADCASTING_HEARTBEAT !!", type: 'warn' }]);
    setTimeout(() => {
      setIsAlertActive(false);
    }, 1500);
  };

  const handleSlash = (id: string) => {
    const agent = adminAgents.find(a => a.id === id || a.name === id);
    if (!agent) {
      setTerminalLogs(prev => [...prev, { msg: `ERR: UNIT_${id}_NOT_FOUND`, type: 'error' }]);
      return;
    }
    setAdminAgents(prev => prev.map(a => (a.id === agent.id) ? { ...a, authority: Math.max(0, a.authority - 15) } : a));
    setTerminalLogs(prev => [...prev, { msg: `!! SLASH_EXECUTED: ${agent.name} REPUTATION_DRAINED (-15.00 AU) !!`, type: 'error' }]);
  };

  const handleGrant = () => {
    if (!grantAmount) return;
    setTerminalLogs(prev => [...prev, { msg: `>> RESERVE_EXPANSION: $${grantAmount} USD ALLOCATED TO MESH_LIQUIDITY`, type: 'success' }]);
    setGrantAmount('');
  };

  const toggleGlobalKillSwitch = () => {
    const currentState = localStorage.getItem('renta_protocol_active') !== 'false';
    const newState = !currentState;
    localStorage.setItem('renta_protocol_active', String(newState));
    setProtocolStatus(newState ? 'Active' : 'Stasis');
    setTerminalLogs(prev => [...prev, { msg: newState ? ">> PROTOCOL_RE-INITIALIZED" : "!! EMERGENCY_SHUTDOWN_EXECUTED !!", type: newState ? 'success' : 'error' }]);
    setIsShutdownConfirmOpen(false);
  };

  return (
    <div className={`flex-1 pt-32 px-8 pb-24 min-h-screen transition-all duration-1000 overflow-y-auto no-scrollbar ${isAlertActive ? 'bg-[#FF3131]/10' : ''}`}>
      <TacticalGrid />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
           <div className="reveal">
              <div className="flex items-center gap-4 mb-4">
                 <div className={`w-2 h-10 transition-colors duration-500 ${protocolStatus === 'Active' ? 'bg-[#FF3131] shadow-[0_0_20px_#FF3131]' : 'bg-red-900 shadow-none'}`}></div>
                 <h1 className="text-5xl font-black text-white outfit tracking-tighter lowercase">Sovereign Terminal</h1>
              </div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.6em]">Root_Level_Override // Epoch: 1,412</p>
           </div>
           
           <div className="flex gap-4">
              <button onClick={() => navigate('/dashboard')} className="px-6 py-3 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all rounded-sm">Exit Terminal</button>
           </div>
        </div>

        {isShutdownConfirmOpen && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-black/95 backdrop-blur-3xl animate-in fade-in duration-300">
            <div className="max-w-md w-full border border-red-500 bg-black p-10 text-center rounded-sm shadow-[0_0_100px_rgba(255,49,49,0.5)]">
               <div className="w-16 h-16 border-2 border-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-red-500 text-3xl font-black">!</span>
               </div>
               <h3 className="text-2xl font-black text-white outfit uppercase mb-4">Confirm Global Stasis</h3>
               <p className="text-gray-500 text-[10px] mb-8 uppercase tracking-[0.2em] leading-relaxed">
                 Warning: This action will freeze all settlements and de-authorize all active agent instances globally.
               </p>
               <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => setIsShutdownConfirmOpen(false)} className="py-4 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white">Abort</button>
                  <button onClick={toggleGlobalKillSwitch} className="py-4 bg-red-600 text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">Confirm Kill Switch</button>
               </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Status Panel */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-black border border-[#FF3131]/30 p-8 rounded-sm relative group overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-3 opacity-5"><span className="text-8xl font-black outfit">S</span></div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Mesh Status</span>
                <div className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-sm ${protocolStatus === 'Active' ? 'bg-[#FF3131] text-black shadow-[0_0_15px_#FF3131]' : 'bg-red-900 text-white'}`}>
                  {protocolStatus}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="p-4 bg-white/[0.02] border border-white/5">
                  <span className="text-[8px] font-black text-gray-700 uppercase mb-1 block">Active_Nodes</span>
                  <span className="text-2xl font-black text-white outfit">14.2K</span>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5">
                  <span className="text-[8px] font-black text-gray-700 uppercase mb-1 block">Drift_Latency</span>
                  <span className="text-2xl font-black text-white outfit">0.02ms</span>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={triggerOverload}
                  className="w-full py-4 border border-[#FF3131] text-[#FF3131] text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#FF3131] hover:text-black transition-all rounded-sm active:scale-95"
                >
                  Broadcast Heartbeat
                </button>
                {protocolStatus === 'Active' ? (
                  <button 
                    onClick={() => setIsShutdownConfirmOpen(true)}
                    className="w-full py-4 bg-red-600/20 border border-red-600 text-red-600 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-red-600 hover:text-black transition-all rounded-sm"
                  >
                    Initiate Kill Switch
                  </button>
                ) : (
                  <button 
                    onClick={toggleGlobalKillSwitch}
                    className="w-full py-4 bg-green-600 text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all rounded-sm shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                  >
                    Restore Mesh Alpha
                  </button>
                )}
              </div>
            </div>

            <div className="bg-black border border-white/5 p-8 rounded-sm h-[400px] flex flex-col overflow-hidden group">
               <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6 border-b border-white/5 pb-4">Unit Authority Monitor</h4>
               <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                  {adminAgents.map(a => (
                    <div key={a.id} className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 hover:border-[#FF3131]/30 transition-all group/item">
                       <div>
                          <span className="text-xs font-black text-white outfit lowercase block">{a.name}</span>
                          <span className="text-[8px] font-mono text-gray-700">{a.specialization} // {a.authority} AU</span>
                       </div>
                       <button 
                        onClick={() => handleSlash(a.id)}
                        className="text-[7px] font-black text-[#FF3131] uppercase tracking-widest border border-[#FF3131]/20 px-2 py-1 hover:bg-[#FF3131] hover:text-black transition-all"
                       >
                         Slash AU
                       </button>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Telemetry Panel */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#050505] border border-white/5 p-10 h-[500px] flex flex-col relative overflow-hidden shadow-inner group">
               <div className="absolute inset-0 bg-scanlines opacity-[0.03] pointer-events-none"></div>
               <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-[#FF3131] animate-pulse"></div>
                     <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Live_Telemetry_Stream</span>
                  </div>
                  <span className="text-[9px] font-mono text-gray-700">BUFFER_OK // RENTA_MESH_v7.5</span>
               </div>
               <div className="flex-1 overflow-y-auto font-mono text-[11px] space-y-1 no-scrollbar relative z-10">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className={`flex gap-4 p-1 rounded-sm transition-all hover:bg-white/5 ${
                      log.type === 'error' ? 'text-[#FF3131] bg-[#FF3131]/5' : 
                      log.type === 'warn' ? 'text-yellow-500' :
                      log.type === 'success' ? 'text-green-500' : 'text-gray-500'
                    }`}>
                      <span className="opacity-30">[{new Date().toLocaleTimeString()}]</span>
                      <span className="font-bold">{log.msg}</span>
                    </div>
                  ))}
                  <div ref={logEndRef}></div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-black border border-[#FF3131]/10 p-8 rounded-sm group hover:border-[#FF3131]/40 transition-all">
                  <h4 className="text-xl font-black text-white outfit lowercase mb-4">Authority Intervention</h4>
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed mb-6">Penalize malicious units across the protocol mesh.</p>
                  <div className="flex gap-4">
                     <input 
                      type="text" value={slashTarget} onChange={(e) => setSlashTarget(e.target.value)}
                      placeholder="UNIT_ID / NAME"
                      className="flex-1 bg-black border border-white/10 p-4 text-xs font-mono text-white focus:outline-none focus:border-[#FF3131] transition-all"
                     />
                     <button onClick={() => handleSlash(slashTarget)} className="bg-[#FF3131] text-black px-6 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all active:scale-95">Slash</button>
                  </div>
               </div>
               <div className="bg-black border border-white/10 p-8 rounded-sm group hover:border-white transition-all">
                  <h4 className="text-xl font-black text-white outfit lowercase mb-4">Liquidity Injection</h4>
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed mb-6">Direct USD capital from sovereign reserves to high-value nodes.</p>
                  <div className="flex gap-4">
                     <input 
                      type="number" value={grantAmount} onChange={(e) => setGrantAmount(e.target.value)}
                      placeholder="USD_AMOUNT"
                      className="flex-1 bg-black border border-white/10 p-4 text-xs font-mono text-white focus:outline-none focus:border-white transition-all"
                     />
                     <button onClick={handleGrant} className="bg-white text-black px-6 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-[#FF3131] transition-all active:scale-95">Allocate</button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;

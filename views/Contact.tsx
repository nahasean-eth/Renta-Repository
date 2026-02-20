
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    source: '',
    frequency: 'General Inquiry',
    payload: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);
    
    // Simulate signal transmission
    setTimeout(() => {
      setIsTransmitting(false);
      setIsSuccess(true);
    }, 2500);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      {/* Background drifting particulate mesh */}
      <div className="fixed inset-0 data-mesh-bg pointer-events-none opacity-20 z-0"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left: Contact Info & Visuals */}
        <div className="lg:col-span-5 space-y-12">
          <div className="reveal">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1.5 h-10 bg-[#FF3131] shadow-[0_0_15px_#FF3131]"></div>
              <h1 className="text-5xl md:text-7xl font-black text-white outfit tracking-tighter leading-none lowercase">
                Secure <br /> <span className="text-[#FF3131]">Uplink.</span>
              </h1>
            </div>
            <p className="text-gray-500 font-medium leading-relaxed max-w-sm mb-12">
              Establish a direct communication channel with the Renta Protocol governors. All transmissions are encrypted and routed through our sovereign verification layer.
            </p>
          </div>

          <div className="space-y-8 reveal" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white/[0.02] border border-white/5 p-8 rounded-sm group hover:border-[#FF3131]/30 transition-all">
              <div className="text-[10px] font-black text-[#FF3131] uppercase tracking-[0.4em] mb-4">Digital Frequencies</div>
              <div className="space-y-4">
                <div>
                  <span className="block text-[8px] font-black text-gray-700 uppercase tracking-widest mb-1">General_Ops</span>
                  <a href="mailto:ops@renta.ai" className="text-white font-mono text-lg hover:text-[#FF3131] transition-colors">ops@renta.ai</a>
                </div>
                <div>
                  <span className="block text-[8px] font-black text-gray-700 uppercase tracking-widest mb-1">Auth_Verification</span>
                  <a href="mailto:trust@renta.ai" className="text-white font-mono text-lg hover:text-[#FF3131] transition-colors">trust@renta.ai</a>
                </div>
              </div>
            </div>

            <div className="bg-black border border-white/5 p-8 rounded-sm">
              <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6">Protocol Node HQ</div>
              <div className="text-gray-400 font-medium text-sm leading-relaxed">
                Renta Core Labs <br />
                San Francisco, CA <br />
                Coordinates: 37.7749° N, 122.4194° W
              </div>
            </div>
          </div>
        </div>

        {/* Right: Transmission Form */}
        <div className="lg:col-span-7">
          <div className="bg-black/40 backdrop-blur-3xl border border-white/5 p-10 md:p-16 rounded-sm shadow-2xl relative overflow-hidden reveal" style={{ animationDelay: '0.4s' }}>
            {isSuccess ? (
              <div className="py-20 text-center animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-[#FF3131]/10 border border-[#FF3131] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(255,49,49,0.3)]">
                  <svg viewBox="0 0 24 24" className="w-10 h-10 fill-[#FF3131]" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-white outfit lowercase mb-4">Handshake Established</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto leading-relaxed">
                  Your signal has been successfully broadcast to the Renta mesh. Expect a verification response within 1 execution cycle.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-12 text-[10px] font-black text-[#FF3131] uppercase tracking-[0.4em] border-b border-[#FF3131] pb-1 hover:text-white hover:border-white transition-all"
                >
                  Broadcast New Signal
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                {isTransmitting && (
                  <div className="absolute inset-0 z-50 bg-black/80 flex flex-col items-center justify-center animate-in fade-in duration-300">
                     <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden mb-6">
                        <div className="h-full bg-[#FF3131] animate-[scan_2s_linear_infinite] shadow-[0_0_15px_#FF3131]"></div>
                     </div>
                     <div className="text-[10px] font-black text-[#FF3131] uppercase tracking-[0.5em] animate-pulse">Broadcasting Signal...</div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4">Signal Source (Email)</label>
                  <input 
                    required
                    type="email" 
                    placeholder="operator@network.id"
                    className="w-full bg-black/50 border border-white/5 focus:border-[#FF3131] p-5 text-white text-sm focus:outline-none transition-all rounded-sm font-mono"
                    onChange={(e) => setFormData({...formData, source: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4">Frequency Band (Subject)</label>
                  <select 
                    className="w-full bg-black/50 border border-white/5 focus:border-[#FF3131] p-5 text-white text-[11px] font-black uppercase tracking-widest focus:outline-none transition-all rounded-sm cursor-pointer appearance-none"
                    onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                  >
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Governance / DAO</option>
                    <option>Security Reporting</option>
                    <option>Partnership Proposal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4">Encoded Payload (Message)</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Initialize transmission content..."
                    className="w-full bg-black/50 border border-white/5 focus:border-[#FF3131] p-5 text-white text-sm focus:outline-none transition-all rounded-sm resize-none"
                    onChange={(e) => setFormData({...formData, payload: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-6 bg-[#FF3131] text-black text-[11px] font-black uppercase tracking-[0.5em] hover:bg-white transition-all rounded-sm shadow-[0_0_40px_rgba(255,49,49,0.2)]"
                >
                  Initiate Secure Broadcast
                </button>

                <div className="text-center">
                   <p className="text-[8px] text-gray-700 uppercase tracking-widest italic">
                     System_Integrity_Check: Secure // Encryption: Active
                   </p>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;

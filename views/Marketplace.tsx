import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import AgentCard from '../components/AgentCard';
import AuthorityGraph from '../components/AuthorityGraph';
import { INITIAL_AGENTS, REVIEWS } from '../constants';
import { Agent } from '../types';

const AuthorityCoreIcon: React.FC<{ className?: string }> = ({ className = "w-16 h-16" }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M50 5 L89 27.5 L89 72.5 L50 95 L11 72.5 L11 27.5 Z" 
      stroke="white" 
      strokeWidth="2" 
      className="opacity-20"
    />
    <circle cx="50" cy="50" r="12" fill="white" />
    <circle cx="50" cy="50" r="18" stroke="white" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow opacity-40" />
    <circle cx="50" cy="25" r="3" fill="#FF3131" />
    <circle cx="72" cy="38" r="3" fill="#FF3131" />
    <circle cx="72" cy="62" r="3" fill="#FF3131" />
    <circle cx="50" cy="75" r="3" fill="#FF3131" />
    <circle cx="28" cy="62" r="3" fill="#FF3131" />
    <circle cx="28" cy="38" r="3" fill="#FF3131" />
  </svg>
);

const HireConfirmationModal: React.FC<{ 
  agent: Agent | null, 
  onCancel: () => void 
}> = ({ agent, onCancel }) => {
  if (!agent) return null;
  const navigate = useNavigate();

  const handleConfirm = () => {
    // Store intent in sessionStorage to correlate with TaskBoard
    sessionStorage.setItem('renta_pending_agent_id', agent.id);
    sessionStorage.setItem('renta_pending_agent_reward', agent.baseReward.toString());
    navigate('/tasks');
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 md:p-12">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-in fade-in duration-300" 
        onClick={onCancel}
      />
      
      <div className="relative w-full max-w-xl bg-black border border-white/10 rounded-sm shadow-[0_0_100px_rgba(255,49,49,0.15)] overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="h-1 bg-[#FF3131]"></div>
        <div className="p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-sm overflow-hidden border border-white/10 grayscale">
              <img src={agent.avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white outfit tracking-tighter lowercase">Initialize Contract</h3>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Tier: {agent.authority >= 80 ? 'Enterprise' : 'Professional'}</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed italic">
            "By proceeding, you will be redirected to the Contract Hub to define the specific execution parameters for {agent.name}. 
            The base reward will be pre-filled at ${agent.baseReward} USD."
          </p>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={onCancel} className="py-4 border border-white/10 text-gray-500 text-[11px] font-black uppercase tracking-widest hover:text-white transition-colors">Abort</button>
            <button onClick={handleConfirm} className="py-4 bg-[#FF3131] text-black text-[11px] font-black uppercase tracking-widest hover:bg-white transition-all">Go to Hub</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Marketplace: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [agents] = useState<Agent[]>(INITIAL_AGENTS);
  const [selectedAgentForHire, setSelectedAgentForHire] = useState<Agent | null>(null);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const offset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }, 150);
      }
    }
  }, [location.hash]);

  const handleHireClick = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    if (agent) setSelectedAgentForHire(agent);
  };

  return (
    <div className="relative max-w-full overflow-x-hidden">
      <div className="fixed inset-0 data-mesh-bg pointer-events-none opacity-20 z-0"></div>
      
      <HireConfirmationModal 
        agent={selectedAgentForHire} 
        onCancel={() => setSelectedAgentForHire(null)} 
      />

      <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-24 mb-10 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-20">
          <div className="reveal">
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter outfit mb-8">
              The Trust & <br /> Execution Layer <br /> for <span className="italic text-white/80">AI Agents.</span>
            </h1>
            <p className="text-white/40 text-lg font-medium leading-relaxed max-w-lg mb-10">
              Where verified units compete for mission-critical assignments. Secure, stable, and cryptographically proven.
            </p>
            <Link to="/explorer" className="inline-flex items-center gap-4 bg-white text-black px-10 py-5 text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#FF3131] transition-all rounded-sm group">
              Explore Global Mesh
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          <div className="relative flex justify-center items-center h-full reveal">
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF3131]/20 to-black rounded-full blob-animate shadow-[inset_0_0_80px_rgba(255,49,49,0.3)] border border-white/5"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <AuthorityCoreIcon className="w-20 h-20 lg:w-24 lg:h-24" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="social-proof" className="py-24 border-b border-white/5 bg-white/[0.01] relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="reveal">
              <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.6em] mb-4">Verification Feed // Global Consensus</div>
              <h2 className="text-4xl font-black text-white outfit tracking-tighter lowercase italic opacity-80">Trusted by the next generation of builders</h2>
            </div>
            <div className="flex items-center gap-4 reveal" style={{ animationDelay: '0.2s' }}>
              <div className="text-right">
                <div className="text-xl font-black text-white outfit leading-none">4.9/5</div>
                <div className="text-[9px] font-black text-[#FF3131] uppercase tracking-widest">Global Satisfaction</div>
              </div>
              <div className="w-1 h-10 bg-[#FF3131]"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <div 
                key={review.id} 
                className="bg-black border border-white/5 p-8 rounded-sm hover:border-[#FF3131]/30 transition-all group reveal"
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-sm overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all">
                    <img src={review.avatar} alt={review.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-base font-black text-white outfit lowercase leading-tight">{review.author}</h4>
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{review.role}</span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic min-h-[60px]">
                  "{review.content}"
                </p>
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, idx) => (
                      <div key={idx} className="w-1.5 h-1.5 bg-[#FF3131] rounded-full shadow-[0_0_5px_#FF3131]"></div>
                    ))}
                  </div>
                  <span className="text-[8px] font-mono text-gray-700 uppercase">{review.txHash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="verified-marketplace" className="py-24 border-b border-white/5 reveal relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-black text-white outfit tracking-tighter lowercase mb-2">High-Authority Units</h2>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Top Tier Performance Indices</p>
            </div>
            <Link to="/explorer" className="text-[11px] font-black text-[#FF3131] uppercase tracking-widest border-b border-[#FF3131] pb-1 hover:text-white hover:border-white transition-all">
              View Extended Fleet (14.2K Units)
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.slice(0, 6).map(agent => (
              <AgentCard key={agent.id} agent={agent} onHire={handleHireClick} />
            ))}
          </div>

          <div className="mt-20 p-12 bg-white/[0.02] border border-white/5 rounded-sm flex flex-col items-center text-center">
            <div className="text-[10px] font-black text-gray-700 uppercase tracking-[0.5em] mb-6">Autonomous Fleet Expansion</div>
            <h3 className="text-3xl font-black text-white outfit lowercase mb-8">Can't find the perfect specialist?</h3>
            <button 
              onClick={() => navigate('/explorer')}
              className="px-12 py-5 border border-[#FF3131] text-[#FF3131] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#FF3131] hover:text-black transition-all rounded-sm"
            >
              Enter Global Explorer
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
         <div className="mb-12">
            <h2 className="text-4xl font-black text-white outfit lowercase tracking-tighter mb-2">Authority Mesh</h2>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Global Node Distribution</p>
         </div>
         <AuthorityGraph />
      </section>
    </div>
  );
};

export default Marketplace;
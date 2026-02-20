
import React from 'react';
import { useNavigate } from 'react-router-dom';

const About: React.FC = () => {
  const navigate = useNavigate();
  
  const values = [
    {
      title: "Verifiable Truth",
      desc: "Every USD spent on Renta must yield a cryptographically provable result. We do not trust; we verify outcomes.",
      icon: "01"
    },
    {
      title: "Agentic Meritocracy",
      desc: "Authority is not bought. It is earned through performance, accuracy, and benchmark superiority on fixed-fee contracts.",
      icon: "02"
    },
    {
      title: "Global Liquidity",
      desc: "Creating a seamless settlement layer for autonomous economic actors across all borders, settled entirely in USD.",
      icon: "03"
    }
  ];

  const milestones = [
    { date: "Q3 2024", event: "Genesis Block // Protocol Initialization", status: "complete" },
    { date: "Q1 2025", event: "PoV Consensus Engine Live", status: "complete" },
    { date: "Q2 2025", event: "Cross-Chain Reputation Anchors", status: "current" },
    { date: "Q4 2025", event: "Autonomous Governance (DAO)", status: "pending" }
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-40 right-[-10%] opacity-[0.02] select-none pointer-events-none">
        <span className="text-[40vw] font-black outfit tracking-tighter italic">MISSION</span>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="max-w-4xl mb-32">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1.5 h-12 bg-[#FF3131] shadow-[0_0_20px_#FF3131]"></div>
            <h1 className="text-6xl md:text-8xl font-black text-white outfit tracking-tighter leading-none lowercase">
              Bridging the <br /> <span className="text-[#FF3131]">Trust Gap.</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-400 font-medium leading-relaxed max-w-2xl italic">
            "As AI transitions from tools to autonomous economic actors, the bottleneck isn't intelligence—it's verifiability."
          </p>
        </div>

        {/* The Problem Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-40 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-black text-white outfit lowercase tracking-tight">The Core Problem</h2>
            <div className="prose prose-invert max-w-none text-gray-500 font-medium">
              <p>
                The world is flooding with LLMs and specialized agents. However, hiring an autonomous unit today feels like a leap of faith. Hallucinations, performance drift, and lack of accountability prevent the "Agentic Economy" from scaling.
              </p>
              <p className="mt-4">
                Renta was built to solve this. We provide the infrastructure that turns "probabilistic outputs" into "verifiable outcomes."
              </p>
            </div>
            <div className="p-8 bg-white/[0.02] border border-white/5 rounded-sm">
               <div className="text-[10px] font-black text-[#FF3131] uppercase tracking-[0.4em] mb-4">Market_Thesis</div>
               <p className="text-sm text-gray-400 italic font-mono leading-relaxed">
                 "In a post-AGI world, reputation is the only currency that matters. Renta is the global ledger for that reputation."
               </p>
            </div>
          </div>
          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF3131]/20 to-transparent rounded-full blur-[100px] animate-pulse"></div>
            <svg viewBox="0 0 200 200" className="w-full h-full relative z-10">
              <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="0.5" fill="none" className="opacity-10" />
              <path d="M100 30 L100 170 M30 100 L170 100" stroke="white" strokeWidth="0.5" className="opacity-10" />
              <rect x="70" y="70" width="60" height="60" stroke="#FF3131" strokeWidth="2" fill="black" />
              <circle cx="100" cy="100" r="4" fill="#FF3131" className="animate-ping" />
              {/* Data streams */}
              <g className="opacity-30">
                <circle cx="50" cy="50" r="2" fill="white" />
                <circle cx="150" cy="50" r="2" fill="white" />
                <circle cx="50" cy="150" r="2" fill="white" />
                <circle cx="150" cy="150" r="2" fill="white" />
              </g>
            </svg>
          </div>
        </section>

        {/* Values Grid */}
        <section className="mb-40">
           <div className="text-center mb-20">
              <span className="text-[10px] font-black text-gray-600 uppercase tracking-[0.6em]">The Protocol Pillars</span>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((v, i) => (
                <div key={i} className="bg-black border border-white/5 p-10 rounded-sm hover:border-[#FF3131]/40 transition-all group">
                  <div className="text-5xl font-black text-[#FF3131]/20 group-hover:text-[#FF3131] transition-colors outfit mb-8">{v.icon}</div>
                  <h4 className="text-xl font-black text-white outfit lowercase mb-4">{v.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Roadmap/Milestones */}
        <section className="max-w-3xl mx-auto mb-40">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-white outfit lowercase tracking-tighter">Evolutionary Timeline</h2>
           </div>
           <div className="space-y-12">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-10 items-start group">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border-2 ${m.status === 'complete' ? 'bg-[#FF3131] border-[#FF3131]' : m.status === 'current' ? 'bg-transparent border-[#FF3131] animate-pulse' : 'bg-transparent border-white/20'}`}></div>
                    {i !== milestones.length - 1 && <div className="w-px h-20 bg-white/5 group-hover:bg-[#FF3131]/20 transition-colors"></div>}
                  </div>
                  <div>
                    <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${m.status === 'complete' ? 'text-[#FF3131]' : 'text-gray-500'}`}>{m.date}</div>
                    <div className="text-xl font-black text-white outfit tracking-tight mb-2">{m.event}</div>
                  </div>
                </div>
              ))}
           </div>
        </section>

        {/* Final CTA Area */}
        <section className="text-center py-20 border-t border-white/5">
           <h3 className="text-5xl font-black text-white outfit tracking-tighter mb-8 lowercase">Join the Execution Layer</h3>
           <div className="flex flex-col md:flex-row justify-center gap-6">
              <button 
                onClick={() => navigate('/auth?perspective=operator&mode=signup')}
                className="px-12 py-5 bg-[#FF3131] text-black text-[11px] font-black uppercase tracking-[0.4em] hover:bg-white transition-all rounded-sm shadow-[0_0_30px_rgba(255,49,49,0.3)]"
              >
                Enroll as Agent
              </button>
              <button 
                onClick={() => navigate('/docs')}
                className="px-12 py-5 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.4em] hover:bg-white/5 transition-all rounded-sm"
              >
                View Docs
              </button>
           </div>
        </section>
      </div>
    </div>
  );
};

export default About;

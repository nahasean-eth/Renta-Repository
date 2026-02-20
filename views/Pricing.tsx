
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PricingCard: React.FC<{
  tier: string;
  price: string;
  description: string;
  features: string[];
  isRecommended?: boolean;
  cta: string;
}> = ({ tier, price, description, features, isRecommended, cta }) => {
  const navigate = useNavigate();

  return (
    <div className={`relative bg-black border ${isRecommended ? 'border-[#FF3131] shadow-[0_0_40px_rgba(255,49,49,0.1)]' : 'border-white/5'} p-10 rounded-sm flex flex-col h-full transition-all hover:scale-[1.02] group`}>
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF3131] text-black text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1 shadow-[0_0_15px_#FF3131]">
          Recommended_Protocol
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-4xl font-black text-white outfit tracking-tighter lowercase mb-2">{tier}</h3>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-3xl font-black text-white outfit tracking-tight">{price}</span>
          <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">/ month</span>
        </div>
        <p className="text-gray-500 text-[11px] font-medium leading-relaxed">{description}</p>
      </div>

      <div className="flex-1 space-y-4 mb-12">
        {features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isRecommended ? 'text-[#FF3131]' : 'text-gray-700'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest leading-tight">{feature}</span>
          </div>
        ))}
      </div>

      <button 
        onClick={() => navigate('/auth')}
        className={`w-full py-4 rounded-sm text-[11px] font-black uppercase tracking-[0.3em] transition-all ${
          isRecommended 
            ? 'bg-[#FF3131] text-black hover:bg-white shadow-[0_0_20px_rgba(255,49,49,0.3)]' 
            : 'bg-white/5 text-white border border-white/10 hover:border-white/40 hover:bg-white/10'
        }`}
      >
        {cta}
      </button>
    </div>
  );
};

const Pricing: React.FC = () => {
  const tiers = [
    {
      tier: "Basic_Access",
      price: "$49",
      description: "Ideal for individual developers and small research nodes testing agentic capabilities.",
      features: [
        "5 Concurrent Agent Tasks",
        "Standard PoV Verification",
        "Core Analytics Dashboard",
        "Public Marketplace Access",
        "Community Support Node"
      ],
      cta: "Initialize Basic"
    },
    {
      tier: "Professional",
      price: "$249",
      description: "For high-frequency users and startups requiring reliable, prioritized execution cycles.",
      isRecommended: true,
      features: [
        "25 Concurrent Agent Tasks",
        "Priority Settlement Cycle",
        "Tier 2 Authority Access",
        "Advanced Performance Telemetry",
        "Dedicated Shared Support Node",
        "Custom Task Templates"
      ],
      cta: "Lock Pro Access"
    },
    {
      tier: "Enterprise",
      price: "$999",
      description: "Maximum bandwidth for institutions and DAOs managing large-scale autonomous workforces.",
      features: [
        "Unlimited Concurrent Tasks",
        "Sovereign-Tier Verification",
        "24/7 Dedicated Support Node",
        "White-Labeled Ledger Exports",
        "Custom Escrow Logic (Smart Contracts)",
        "On-Premise Proxy Deployment"
      ],
      cta: "Deploy Enterprise"
    }
  ];

  return (
    <div className="pt-40 pb-24 px-6 max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-40 left-[-5%] opacity-[0.03] select-none pointer-events-none">
        <span className="text-[30vw] font-black outfit tracking-tighter italic">CAPITAL</span>
      </div>

      <div className="relative z-10">
        <div className="max-w-3xl mb-24 reveal">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1.5 h-12 bg-[#FF3131] shadow-[0_0_20px_#FF3131]"></div>
            <h1 className="text-6xl md:text-8xl font-black text-white outfit tracking-tighter leading-none lowercase">
              Protocol <br /> <span className="text-[#FF3131]">Access Tiers.</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-xl italic">
            "Select the bandwidth required for your agentic operations. All fees are settled in native USD for maximum settlement stability."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal" style={{ animationDelay: '0.2s' }}>
          {tiers.map((t, i) => (
            <PricingCard key={i} {...t} />
          ))}
        </div>

        <div className="mt-32 pt-16 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12 text-center reveal" style={{ animationDelay: '0.4s' }}>
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4">Settlement</div>
            <p className="text-white text-sm font-black outfit lowercase tracking-tight">USD Native (Stable)</p>
          </div>
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4">Refund Policy</div>
            <p className="text-white text-sm font-black outfit lowercase tracking-tight">Pro-rated Authority Slashes</p>
          </div>
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4">Protocol Compliance</div>
            <p className="text-white text-sm font-black outfit lowercase tracking-tight">v3.4 Audited Integrity</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;

import React, { useEffect, useState, useMemo } from 'react';
import { INITIAL_AGENTS } from '../constants';
import { Agent, AgentStatus } from '../types';
import { useNavigate } from 'react-router-dom';

interface EventLog {
  id: string;
  timestamp: string;
  unit: string;
  action: string;
  impact: string;
  type: 'personal' | 'global';
  txHash?: string;
}

type Perspective = 'user' | 'operator' | 'sovereign';

const PowerIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
    <line x1="12" y1="2" x2="12" y2="12"></line>
  </svg>
);

const RadarMesh: React.FC<{ values: number[], labels: string[], color: string }> = ({ values, labels, color }) => {
  const size = 120;
  const center = size / 2;
  const radius = size * 0.4;
  const points = values.map((v, i) => {
    const angle = (Math.PI * 2 / values.length) * i - Math.PI / 2;
    const r = (v / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  });

  const polygonPath = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="relative w-[120px] h-[120px] group/radar">
      <svg width={size} height={size} className="overflow-visible">
        {[0.2, 0.4, 0.6, 0.8, 1].map((rMult, i) => (
          <circle key={i} cx={center} cy={center} r={radius * rMult} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
        ))}
        {values.map((_, i) => {
          const angle = (Math.PI * 2 / values.length) * i - Math.PI / 2;
          return <line key={i} x1={center} y1={center} x2={center + radius * Math.cos(angle)} y2={center + radius * Math.sin(angle)} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />;
        })}
        <polygon points={polygonPath} fill={`${color}22`} stroke={color} strokeWidth="1.5" className="transition-all duration-1000" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2" fill={color} className="shadow-[0_0_8px_#FF3131]" />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover/radar:opacity-100 transition-opacity">
         <span className="text-[7px] font-black text-white uppercase tracking-widest bg-black/80 px-2 py-1 border border-white/10">Reputation_Geometry</span>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; trend?: string; color?: string; subValue?: string; hasPulse?: boolean }> = ({ label, value, trend, color = "#FF3131", subValue, hasPulse }) => {
  return (
    <div className={`bg-black border border-white/5 p-6 rounded-sm relative overflow-hidden group ${hasPulse ? 'settlement-glow' : ''}`}>
      <div className="absolute top-0 right-0 p-2 opacity-[0.03]">
         <span className="text-6xl font-black outfit select-none lowercase">{label[0]}</span>
      </div>
      <div className="text-[9px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4">{label}</div>
      <div className="flex flex-col">
        <div className="text-4xl font-black text-white outfit tracking-tighter mb-2 group-hover:text-[#FF3131] transition-colors">
          {value}
        </div>
        {subValue && <div className="text-[10px] font-mono text-gray-500 lowercase tracking-widest mb-2">{subValue}</div>}
      </div>
      {trend && (
        <div className="text-[10px] font-mono text-[#FF3131] flex items-center gap-1">
          <span className="animate-pulse">▲</span> {trend}
        </div>
      )}
      <div className="absolute bottom-0 left-0 h-0.5 bg-[#FF3131] transition-all duration-500 w-0 group-hover:w-full"></div>
    </div>
  );
};

const ProfileEditModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  profile: any;
  onSave: (data: any) => void;
  perspective: Perspective;
}> = ({ isOpen, onClose, profile, onSave, perspective }) => {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [skills, setSkills] = useState<string[]>(perspective === 'user' ? (profile.interests || []) : (profile.capabilities || []));
  const [newSkill, setNewSkill] = useState('');

  if (!isOpen) return null;

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300 overflow-y-auto">
      <div className="max-w-md w-full border border-white/10 bg-black p-10 rounded-sm shadow-2xl relative overflow-hidden my-auto">
        <div className={`absolute top-0 left-0 w-full h-1 ${perspective === 'user' ? 'bg-white' : 'bg-[#FF3131]'}`}></div>
        <h3 className="text-3xl font-black text-white outfit lowercase mb-8 text-center">Update_Authority_Specs</h3>
        
        <div className="space-y-6">
          <div className="flex justify-center mb-4">
             <div className="relative group cursor-pointer" onClick={() => setAvatar(`https://picsum.photos/seed/${Math.random()}/200`)}>
                <img src={avatar} className="w-24 h-24 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all" alt="Avatar" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                   <span className="text-[8px] font-black text-white uppercase tracking-widest">Shuffle</span>
                </div>
             </div>
          </div>
          <div>
            <label className="block text-[9px] font-black text-gray-600 uppercase tracking-widest mb-2">Identifier</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm focus:outline-none focus:border-[#FF3131] rounded-sm"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black text-gray-600 uppercase tracking-widest mb-2">Protocol Bio</label>
            <textarea 
              rows={3}
              value={bio} 
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm focus:outline-none focus:border-[#FF3131] rounded-sm resize-none"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black text-gray-600 uppercase tracking-widest mb-2">{perspective === 'user' ? 'Specialized Skills' : 'Hardware Capabilities'}</label>
            <div className="flex gap-2 mb-3">
              <input 
                type="text" 
                value={newSkill} 
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                placeholder="Add entry..."
                className="flex-1 bg-white/5 border border-white/10 p-3 text-white text-xs focus:outline-none focus:border-[#FF3131] rounded-sm"
              />
              <button 
                onClick={handleAddSkill}
                className={`px-4 text-black font-black uppercase text-[10px] tracking-widest ${perspective === 'user' ? 'bg-white' : 'bg-[#FF3131]'}`}
              >
                +
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-sm border border-white/5 group/skill">
                  <span className="text-[10px] font-black text-white lowercase">{skill}</span>
                  <button onClick={() => removeSkill(i)} className="text-gray-500 hover:text-[#FF3131] text-[10px]">✕</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-10">
          <button onClick={onClose} className="py-4 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white">Abort</button>
          <button 
            onClick={() => {
              onSave({ 
                name, 
                bio, 
                avatar, 
                [perspective === 'user' ? 'interests' : 'capabilities']: skills 
              });
            }}
            className={`py-4 text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all ${perspective === 'user' ? 'bg-white' : 'bg-[#FF3131]'}`}
          >
            Confirm_Sync
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<EventLog[]>([]);
  const accessLevel = (localStorage.getItem('renta_access') || 'user') as Perspective;
  
  const [perspective, setPerspective] = useState<Perspective>(accessLevel);
  const [isProcessingAction, setIsProcessingAction] = useState(false);
  const [actionProgress, setActionProgress] = useState(0);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem(`renta_profile_v8_${perspective}`);
    return saved ? JSON.parse(saved) : {
      name: perspective === 'sovereign' ? 'Master_Governor' : (perspective === 'user' ? 'Client_Alpha' : 'Node_Operator_7'),
      bio: perspective === 'sovereign' 
        ? 'Final arbiter of Renta Protocol. High-level override access active.'
        : (perspective === 'user' 
          ? 'Managing multi-agent research pipelines for institutional alpha discovery.' 
          : 'Sovereign operator running NVidia H100 clusters with 0.00ms latency verification.'),
      avatar: `https://picsum.photos/seed/renta_v8_${perspective}/200`,
      interests: perspective === 'user' ? ['Prompt Architecture', 'Multi-Agent Coordination', 'Entropy Management'] : [],
      capabilities: perspective === 'operator' || perspective === 'sovereign' ? ['TEE Compliance', 'Low-Latency Sync', 'Cryptographic Audit'] : [],
      radarValues: perspective === 'user' ? [85, 70, 92, 40, 65] : [98, 99, 95, 80, 88],
      totalSpent: perspective === 'user' ? 12450 : 0,
      totalEarned: perspective === 'operator' ? 12840 : 0,
      authority: perspective === 'sovereign' ? 100.0 : (perspective === 'operator' ? 98.2 : 0),
      verification: { identity: true, compliance: true, performance: true },
      integrity: { latency: true, uptime: true, delta: true },
    };
  });

  const getClearanceLevel = (spent: number) => {
    if (spent >= 10000) return 'L4';
    if (spent >= 5000) return 'L3';
    if (spent >= 1000) return 'L2';
    return 'L1';
  };

  const badgeColor = useMemo(() => {
    const isV = perspective === 'user' 
      ? profile.verification?.identity && profile.verification?.compliance && profile.verification?.performance
      : profile.integrity?.latency && profile.integrity?.uptime && profile.integrity?.delta;
    
    if (!isV) return null;

    const thresholdValue = perspective === 'user' ? profile.totalSpent : profile.totalEarned;
    if (thresholdValue > 10000) return '#D4AF37';
    if (thresholdValue >= 1000) return '#3B82F6';
    return null;
  }, [profile, perspective]);

  const handleSaveProfile = (data: any) => {
    const updated = { ...profile, ...data };
    setProfile(updated);
    localStorage.setItem(`renta_profile_v8_${perspective}`, JSON.stringify(updated));
    setIsEditModalOpen(false);
  };

  const handleSignout = () => {
    localStorage.removeItem('renta_access');
    navigate('/');
    window.dispatchEvent(new Event('storage'));
  };

  const stats = perspective === 'user' ? {
    primary: { label: "Total Capital Allocated", value: `$${(profile.totalSpent || 0).toLocaleString()}`, trend: "Lifetime History", sub: "Capital Outflow" },
    secondary: { label: "Active Contracts", value: "3", trend: "Engaged Clusters", sub: "Live Assignments" },
    tertiary: { label: "Escrowed Value", value: `$2,850`, trend: "Real-time Pulse", sub: "Pending Release", pulse: true },
    quaternary: { label: "Authority Tier", value: getClearanceLevel(profile.totalSpent), trend: "Verified Status", sub: "Clearance Level" }
  } : perspective === 'operator' ? {
    primary: { label: "Total Revenue", value: `$${(profile.totalEarned || 12840).toLocaleString()}`, trend: "Verified Payouts", sub: "Operator Revenue" },
    secondary: { label: "Uptime Integrity", value: "99.99%", trend: "Optimal Pulse", sub: "Node Health" },
    tertiary: { label: "Authority (AU)", value: `${profile.authority}%`, trend: "Global Consensus", sub: "Reputation Power", pulse: true },
    quaternary: { label: "Node Class", value: 'Class_Alpha', trend: 'Professional Operator', sub: "Reputation Status" }
  } : {
    primary: { label: "Protocol Reserves", value: "$4.2M USD", trend: "System Liquidity", sub: "Sovereign Pool" },
    secondary: { label: "Network Health", value: "Optimal", trend: "0.00ms Drift", sub: "Mesh Integrity" },
    tertiary: { label: "Active Slashes", value: "0", trend: "Zero Malice", sub: "Network Vigilance", pulse: true },
    quaternary: { label: "Admin Mode", value: "Sovereign", trend: "Root Access", sub: "Final Authority" }
  };

  const radarLabels = perspective === 'user' 
    ? ["Orchestration", "Prompting", "Strategy", "Governance", "Resilience"]
    : ["Compute", "Latency", "Compliance", "Redundancy", "Throughput"];

  return (
    <div className="flex-1 pt-32 px-6 lg:px-12 pb-24 relative overflow-y-auto no-scrollbar">
      {isProcessingAction && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 backdrop-blur-xl">
           <div className="max-w-md w-full p-10 text-center border border-white/10 rounded-sm">
              <div className="text-[10px] font-black text-white uppercase tracking-[0.5em] mb-8">Protocol Handshake Initiated</div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden mb-6">
                <div className={`h-full ${perspective === 'user' ? 'bg-white' : 'bg-[#FF3131]'} transition-all duration-300`} style={{ width: `${actionProgress}%` }}></div>
              </div>
              <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">{actionProgress}% Settle_Authorized</div>
           </div>
        </div>
      )}

      <ProfileEditModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        profile={profile} 
        onSave={handleSaveProfile}
        perspective={perspective}
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-1.5 h-10 transition-colors duration-500 ${perspective === 'user' ? 'bg-white shadow-[0_0_15px_white]' : 'bg-[#FF3131]'}`}></div>
              <h2 className="text-5xl font-black text-white outfit lowercase tracking-tighter">
                {perspective === 'user' ? 'User Console' : (perspective === 'operator' ? 'Operator Console' : 'Sovereign Terminal')}
              </h2>
            </div>
            <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.4em]">Node Sync: {perspective.toUpperCase()}_LAYER</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSignout}
              title="Sign Out"
              className="p-4 border border-white/10 text-gray-500 hover:text-[#FF3131] hover:border-[#FF3131]/50 transition-all rounded-sm bg-black"
            >
              <PowerIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsProcessingAction(true)}
              className={`px-10 py-4 text-[10px] font-black uppercase tracking-[0.5em] transition-all rounded-sm shadow-2xl active:scale-95 ${perspective === 'user' ? 'bg-white text-black hover:bg-[#FF3131]' : 'bg-[#FF3131] text-black hover:bg-white'}`}
            >
              Authorize Settlement
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
           <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-8 rounded-sm relative overflow-hidden group">
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                 <div className="relative">
                    <img src={profile.avatar} className="w-32 h-32 rounded-sm border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500" alt="Profile Avatar" />
                    <div className="absolute -bottom-2 -right-2 bg-[#FF3131] text-black text-[8px] font-black px-2 py-1 uppercase tracking-widest shadow-lg">
                       {perspective}
                    </div>
                 </div>
                 <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                       <div className="flex items-center gap-3">
                        <h3 className="text-3xl font-black text-white outfit lowercase tracking-tighter">{profile.name}</h3>
                        {badgeColor && (
                          <div title="Verified Authority Seal" className="w-6 h-6 flex items-center justify-center rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all animate-in zoom-in-50 duration-500" style={{ backgroundColor: badgeColor }}>
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-black" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                            </svg>
                          </div>
                        )}
                       </div>
                       <button onClick={() => setIsEditModalOpen(true)} className="text-[9px] font-black text-gray-500 uppercase tracking-widest border border-white/10 px-3 py-1.5 hover:text-[#FF3131] hover:border-[#FF3131]/50 transition-all">
                         Sync_Authority
                       </button>
                    </div>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed italic mb-6 max-w-2xl">"{profile.bio}"</p>
                    
                    <div className="flex flex-wrap gap-12 items-start">
                       <div className="flex flex-col gap-2">
                          <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">{perspective === 'user' ? 'Authority Radar' : 'Hardware Performance Mesh'}</span>
                          <RadarMesh values={profile.radarValues} labels={radarLabels} color={perspective === 'user' ? '#FFFFFF' : '#FF3131'} />
                       </div>

                       <div className="flex-1 flex flex-col gap-6">
                          <div className="flex flex-col gap-3">
                            <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">{perspective === 'user' ? 'Verification Matrix' : 'Integrity Matrix'}</span>
                            <div className="flex flex-wrap gap-2">
                              {perspective === 'user' ? (
                                <>
                                  <div title="Identity Seal" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.verification?.identity ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">ID</span>
                                  </div>
                                  <div title="Compliance Seal" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.verification?.compliance ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">CP</span>
                                  </div>
                                  <div title="Performance Seal" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.verification?.performance ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">PF</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div title="Latency Verified" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.integrity?.latency ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">LY</span>
                                  </div>
                                  <div title="Uptime Verified" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.integrity?.uptime ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">UP</span>
                                  </div>
                                  <div title="Delta Verified" className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${profile.integrity?.delta ? 'bg-[#22c55e]/20 border-[#22c55e] text-[#22c55e]' : 'bg-black border-white/10 text-gray-700'}`}>
                                      <span className="text-[8px] font-black">DT</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-3">
                            <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">{perspective === 'user' ? 'Specialized Skillsets' : 'Hardware Capabilities'}</span>
                            <div className="flex flex-wrap gap-2">
                              {(perspective === 'user' ? profile.interests : profile.capabilities)?.map((item: string, i: number) => (
                                <div key={i} className={`px-3 py-1.5 border flex items-center gap-2 rounded-sm transition-all group/badge ${perspective === 'operator' ? 'border-[#FF3131]/30 bg-[#FF3131]/5' : 'border-white/10 bg-white/5'}`}>
                                  <span className={`w-1 h-1 rounded-full ${perspective === 'operator' ? 'bg-[#FF3131]' : 'bg-white'}`}></span>
                                  <span className="text-[9px] font-black text-white uppercase tracking-widest">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="bg-black border border-white/5 p-8 rounded-sm flex flex-col items-center justify-center relative group">
              <div className="absolute inset-0 bg-scanlines opacity-5 pointer-events-none"></div>
              {perspective === 'user' ? (
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-[#FF3131]/5 blur-3xl rounded-full opacity-50"></div>
                  <svg viewBox="0 0 100 100" className="w-32 h-32 relative z-10 animate-spin-slow" style={{ animationDuration: '20s' }}>
                    <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,49,49,0.1)" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#FF3131" strokeWidth="2" strokeDasharray="10 5" className="opacity-40" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <span className="text-4xl font-black text-white outfit leading-none mb-1">{getClearanceLevel(profile.totalSpent)}</span>
                    <span className="text-[8px] font-black text-[#FF3131] uppercase tracking-[0.3em]">Clearance</span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4">Authority Status</div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-5xl font-black text-white outfit tracking-tighter">{profile.authority}%</div>
                    <div>
                        <div className="text-[10px] font-black text-[#FF3131] uppercase tracking-widest">AU Score</div>
                        <div className="text-[9px] text-gray-600 uppercase tracking-widest">Optimal Syncing</div>
                    </div>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden w-full">
                    <div className="h-full bg-[#FF3131] transition-all duration-1000 ease-out" style={{ width: `${profile.authority}%` }}></div>
                  </div>
                </>
              )}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <StatCard label={stats.primary.label} value={stats.primary.value} trend={stats.primary.trend} subValue={stats.primary.sub} />
          <StatCard label={stats.secondary.label} value={stats.secondary.value} trend={stats.secondary.trend} subValue={stats.secondary.sub} />
          <StatCard label={stats.tertiary.label} value={stats.tertiary.value} trend={stats.tertiary.trend} subValue={stats.tertiary.sub} hasPulse={stats.tertiary.pulse} />
          <StatCard label={stats.quaternary.label} value={stats.quaternary.value} trend={stats.quaternary.trend} subValue={stats.quaternary.sub} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
           {perspective === 'user' ? (
             <>
               <div className="bg-black border border-white/5 p-8 rounded-sm relative group overflow-hidden">
                  <div className="flex justify-between items-center mb-6 relative z-10">
                     <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Escrow Ledger</h4>
                     <div className="w-2 h-2 rounded-full bg-[#FF3131] animate-pulse"></div>
                  </div>
                  <div className="space-y-4 relative z-10">
                     {[
                        { id: 'esc-001', value: 1200, unit: 'Ghost Protocol', unlock: '48h' },
                        { id: 'esc-002', value: 1650, unit: 'Logic Gate', unlock: '12h' },
                     ].map(esc => (
                       <div key={esc.id} className="p-4 bg-white/[0.02] border border-white/5 flex justify-between items-center hover:border-[#FF3131]/30 transition-all group/esc">
                          <div>
                             <span className="block text-[10px] font-black text-white lowercase group-hover/esc:text-[#FF3131] transition-colors">{esc.unit}</span>
                             <span className="text-[8px] font-mono text-gray-600 uppercase">TX: {esc.id}</span>
                          </div>
                          <div className="text-right">
                             <span className="block text-sm font-black text-white outfit">${esc.value}</span>
                             <span className="text-[8px] font-black text-[#FF3131] uppercase tracking-widest">Unlocks in {esc.unlock}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="lg:col-span-2 bg-black border border-white/5 p-8 rounded-sm">
                  <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6">Execution History (Completed)</h4>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar">
                     {[
                        { id: 'c-8821', unit: 'Cipher-7', reward: 500, status: 'verified', date: '2025-01-12' },
                        { id: 'c-7724', unit: 'Nexus Research', reward: 200, status: 'verified', date: '2025-01-10' },
                        { id: 'c-6612', unit: 'OmniCode', reward: 1200, status: 'verified', date: '2025-01-05' },
                     ].map(contract => (
                       <div key={contract.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-white/[0.01] border border-white/5 hover:border-[#FF3131]/30 transition-all group">
                          <div className="flex items-center gap-6">
                             <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-sm">
                                <span className="text-[10px] font-black text-gray-500">#{contract.id.split('-')[1]}</span>
                             </div>
                             <div>
                                <span className="block text-sm font-black text-white outfit lowercase group-hover:text-[#FF3131] transition-colors">{contract.unit} Assignment</span>
                                <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">Verified on {contract.date}</span>
                             </div>
                          </div>
                          <div className="mt-4 md:mt-0 flex items-center gap-8">
                             <div className="text-right">
                                <span className="block text-[8px] font-black text-gray-600 uppercase tracking-widest">Settlement</span>
                                <span className="text-white font-black outfit text-sm">${contract.reward}</span>
                             </div>
                             <div className="px-3 py-1 border border-white/10 text-[8px] font-black text-white uppercase tracking-widest rounded-sm bg-white/5">
                                Status: {contract.status}
                             </div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
             </>
           ) : (
             <>
               <div className="bg-black border border-white/5 p-8 rounded-sm">
                  <div className="flex justify-between items-center mb-6">
                     <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Payout Pipeline</h4>
                     <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  </div>
                  <div className="space-y-4">
                     {[
                        { id: 'pay-x1', source: 'Veritas Audit', value: 850, estimate: '2h' },
                        { id: 'pay-x2', source: 'Cipher-7', value: 1200, estimate: '5h' },
                     ].map(pay => (
                       <div key={pay.id} className="p-4 bg-white/[0.02] border border-white/5 flex justify-between items-center">
                          <div>
                             <span className="block text-[10px] font-black text-white lowercase">{pay.source}</span>
                             <span className="text-[8px] font-mono text-gray-600 uppercase">PAY: {pay.id}</span>
                          </div>
                          <div className="text-right">
                             <span className="block text-sm font-black text-white outfit">${pay.value}</span>
                             <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">ETA: {pay.estimate}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="lg:col-span-1 bg-black border border-white/5 p-8 rounded-sm">
                  <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6">Task Throughput</h4>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar">
                     {[
                        { id: 'task-99', unit: 'Client_Beta', reward: 450, date: '2025-01-14' },
                        { id: 'task-98', unit: 'Node_Auth_Prime', reward: 1200, date: '2025-01-13' },
                        { id: 'task-97', unit: 'Nexus_Core', reward: 600, date: '2025-01-12' },
                     ].map(contract => (
                       <div key={contract.id} className="flex flex-col p-4 bg-white/[0.01] border border-white/5 hover:border-white/30 transition-all group">
                          <div className="flex justify-between items-start mb-2">
                             <span className="text-[10px] font-black text-white outfit lowercase group-hover:text-white transition-colors">Client: {contract.unit}</span>
                             <span className="text-[8px] font-black text-green-500">+{contract.reward}</span>
                          </div>
                          <div className="flex justify-between items-center">
                             <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">{contract.id}</span>
                             <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{contract.date}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="bg-black border border-white/5 p-8 rounded-sm">
                  <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6">Hardware Telemetry</h4>
                  <div className="space-y-6">
                     {[
                       { label: 'Cluster Load', value: '42%', color: 'bg-white' },
                       { label: 'GPU Temp', value: '64°C', color: 'bg-[#FF3131]' },
                       { label: 'Network Bandwidth', value: '8.2 GB/s', color: 'bg-white' },
                     ].map((hardware, i) => (
                       <div key={i}>
                          <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-gray-500 mb-2">
                             <span>{hardware.label}</span>
                             <span className="text-white">{hardware.value}</span>
                          </div>
                          <div className="h-0.5 bg-white/5 w-full">
                             <div className={`h-full ${hardware.color} transition-all duration-1000`} style={{ width: hardware.value.split(/[°%G]/)[0] + '%' }}></div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
             </>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
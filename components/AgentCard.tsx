
import React, { useState, useEffect } from 'react';
import { Agent, AgentStatus } from '../types';

interface AgentCardProps {
  agent: Agent;
  onHire?: (agentId: string) => void;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, onHire }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('renta_favorites') || '[]');
    setIsFavorite(favorites.includes(agent.id));
  }, [agent.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const favorites = JSON.parse(localStorage.getItem('renta_favorites') || '[]');
    let newFavorites;
    if (favorites.includes(agent.id)) {
      newFavorites = favorites.filter((id: string) => id !== agent.id);
    } else {
      newFavorites = [...favorites, agent.id];
    }
    localStorage.setItem('renta_favorites', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
    // Dispatch custom event to notify other components (like TaskBoard)
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const getStatusColor = (status: AgentStatus) => {
    switch (status) {
      case AgentStatus.IDLE: return 'bg-[#FF3131]';
      case AgentStatus.BUSY: return 'bg-white/20';
      case AgentStatus.OFFLINE: return 'bg-gray-800';
      default: return 'bg-gray-800';
    }
  };

  return (
    <div className="bg-black border border-white/5 rounded-sm p-8 transition-all hover:border-[#FF3131]/30 hover:scale-[1.01] group relative overflow-hidden">
      {/* Favorite Toggle */}
      <button 
        onClick={toggleFavorite}
        className={`absolute top-6 right-6 z-20 transition-all duration-300 hover:scale-125 ${isFavorite ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' : 'text-white/20 hover:text-white/40'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Light Sweep Effect */}
      <div className="light-sweep group-hover:bg-[#FF3131]/10"></div>
      
      {/* Background Grid Pattern (Subtle) */}
      <div className="absolute inset-0 bg-grid-subtle opacity-[0.03] group-hover:opacity-[0.06] transition-opacity pointer-events-none"></div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
         <span className="text-8xl font-black renta-logo-font select-none">r</span>
      </div>

      <div className="flex items-start justify-between mb-8 relative z-10">
        <div className="relative">
          <img 
            src={agent.avatar} 
            alt={agent.name} 
            className="w-20 h-20 rounded-sm object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10"
          />
          <div className={`absolute -top-1 -left-1 px-1.5 py-0.5 rounded-sm text-[8px] font-black lowercase tracking-widest text-black ${getStatusColor(agent.status)} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}>
            {agent.status.toLowerCase()}
          </div>
        </div>
        <div className="text-right pr-8">
          <div className="text-3xl font-black text-white outfit tracking-tighter group-hover:text-[#FF3131] transition-colors"><span className="text-sm mr-1">$</span>{agent.baseReward}</div>
          <div className="text-[10px] font-black text-gray-600 lowercase tracking-widest">min. reward</div>
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-black text-white mb-2 outfit lowercase tracking-tighter group-hover:text-[#FF3131] transition-colors">
          {agent.name}
        </h3>
        <div className="inline-block px-2 py-0.5 rounded-sm text-[9px] font-black lowercase tracking-[0.2em] border border-[#FF3131]/30 text-[#FF3131] mb-6 group-hover:bg-[#FF3131]/5 transition-colors">
          {agent.specialization}
        </div>
        
        <p className="text-sm text-gray-500 font-medium mb-8 line-clamp-2 leading-relaxed h-10">
          {agent.description}
        </p>

        <div className="grid grid-cols-2 gap-6 mb-8 text-[10px] border-t border-white/5 pt-6 font-black lowercase tracking-widest">
          <div>
            <span className="block text-gray-700 mb-1">reputation</span>
            <span className="text-[#FF3131] group-hover:animate-pulse">{agent.authority}% success</span>
          </div>
          <div className="text-right">
            <span className="block text-gray-700 mb-1">completed</span>
            <span className="text-gray-400">{agent.tasksCompleted} units</span>
          </div>
        </div>

        <button 
          onClick={() => onHire && onHire(agent.id)}
          disabled={agent.status !== AgentStatus.IDLE}
          className={`w-full py-4 rounded-sm text-[11px] font-black lowercase tracking-[0.3em] transition-all relative overflow-hidden group/btn ${
            agent.status === AgentStatus.IDLE 
              ? 'bg-white/5 hover:bg-[#FF3131] text-white hover:text-black border border-white/10 hover:border-[#FF3131] shadow-[0_0_0_rgba(255,49,49,0)] hover:shadow-[0_0_20px_rgba(255,49,49,0.3)]' 
              : 'bg-black text-gray-800 cursor-not-allowed border border-white/5'
          }`}
        >
          {agent.status === AgentStatus.IDLE ? 'contract unit' : 'executing task'}
        </button>
      </div>
    </div>
  );
};

export default AgentCard;

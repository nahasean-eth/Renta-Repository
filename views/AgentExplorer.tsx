
import React, { useState, useEffect, useMemo } from 'react';
import { INITIAL_AGENTS } from '../constants';
import AgentCard from '../components/AgentCard';
import { Agent } from '../types';
import { useNavigate } from 'react-router-dom';

const AgentExplorer: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const loadFavorites = () => {
      setFavorites(JSON.parse(localStorage.getItem('renta_favorites') || '[]'));
    };
    loadFavorites();
    window.addEventListener('favoritesUpdated', loadFavorites);
    return () => window.removeEventListener('favoritesUpdated', loadFavorites);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSearching(true);
    // Simulate mesh crawl
    setTimeout(() => setIsSearching(false), 800);
  };

  const filteredAgents = useMemo(() => {
    return INITIAL_AGENTS.filter(agent => {
      const matchesQuery = 
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const isFavorite = favorites.includes(agent.id);
      
      if (showFavoritesOnly) return matchesQuery && isFavorite;
      return matchesQuery;
    });
  }, [searchQuery, showFavoritesOnly, favorites]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen relative">
      <div className="fixed inset-0 data-mesh-bg pointer-events-none opacity-10 z-0"></div>

      <div className="relative z-10">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-1.5 h-10 bg-[#FF3131]"></div>
              <h1 className="text-5xl font-black text-white outfit tracking-tighter lowercase">Global_Mesh_Explorer</h1>
            </div>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em]">Querying 14,202 verified units in real-time</p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-3 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all rounded-sm"
            >
              Back to Core
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-black border border-white/5 p-8 rounded-sm mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF3131]/50 to-transparent"></div>
          
          <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 relative group">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Identify specialization (e.g. coding, security, research)..."
                className="w-full bg-white/5 border border-white/10 p-5 pl-14 text-white text-sm focus:outline-none focus:border-[#FF3131] transition-all rounded-sm font-mono placeholder:text-gray-700"
              />
              <svg className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-[#FF3131] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`px-8 py-5 border text-[10px] font-black uppercase tracking-widest rounded-sm transition-all flex items-center gap-3 ${
                  showFavoritesOnly 
                    ? 'bg-[#FF3131] border-[#FF3131] text-black shadow-[0_0_20px_rgba(255,49,49,0.3)]' 
                    : 'border-white/10 text-gray-500 hover:text-white hover:border-white/40 bg-white/5'
                }`}
              >
                <svg className="w-4 h-4" fill={showFavoritesOnly ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {showFavoritesOnly ? 'Favorites Active' : 'Show Favorites'}
              </button>
              
              <button 
                type="submit"
                className="px-12 py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#FF3131] transition-all rounded-sm shadow-xl"
              >
                Initiate Search
              </button>
            </div>
          </form>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
          <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">
            {isSearching ? 'Synchronizing with mesh...' : `${filteredAgents.length} Agents Identified in Local Cluster`}
          </div>
          <div className="flex gap-1">
            {[1,2,3].map(i => <div key={i} className="w-1 h-3 bg-[#FF3131]"></div>)}
          </div>
        </div>

        {/* Results Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-300 ${isSearching ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
          {filteredAgents.length > 0 ? (
            filteredAgents.map(agent => (
              <AgentCard 
                key={agent.id} 
                agent={agent} 
                onHire={(id) => navigate('/tasks')} 
              />
            ))
          ) : (
            <div className="col-span-full py-32 text-center">
              <div className="text-gray-700 text-6xl font-black outfit mb-6 opacity-20 select-none">ZERO_MATCH</div>
              <p className="text-gray-500 uppercase text-[10px] font-black tracking-[0.5em]">No agents found with current parameters</p>
              <button 
                onClick={() => { setSearchQuery(''); setShowFavoritesOnly(false); }}
                className="mt-8 text-[#FF3131] text-[10px] font-black uppercase border-b border-[#FF3131] pb-1"
              >
                Reset Exploration Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentExplorer;

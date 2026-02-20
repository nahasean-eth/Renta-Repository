
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Agent, AgentStatus } from '../types';
import { INITIAL_AGENTS } from '../constants';

interface Node extends Agent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  visible: boolean;
  pulsePhase: number;
  rotation: number;
  clusterTargetX?: number;
  clusterTargetY?: number;
}

interface ClusterState {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  count: number;
  avgAuthority: number;
  pulse: number;
}

const NodeTooltip: React.FC<{ node: Node }> = ({ node }) => {
  return (
    <div 
      className="absolute z-[150] pointer-events-none animate-in fade-in zoom-in-95 duration-200"
      style={{ 
        left: `${node.x + 20}px`, 
        top: `${node.y - 40}px` 
      }}
    >
      <div className="bg-black/95 border border-[#FF3131] px-4 py-3 rounded-sm shadow-[0_0_20px_rgba(255,49,49,0.2)] backdrop-blur-md min-w-[160px]">
        <div className="flex justify-between items-start mb-1">
          <span className="text-white font-black text-sm outfit lowercase leading-none">{node.name}</span>
          <span className="text-[#FF3131] font-mono text-[9px] font-black">{node.authority} AU</span>
        </div>
        <div className="text-gray-500 text-[9px] font-black uppercase tracking-widest border-t border-white/5 pt-1.5 mt-1.5">
          spec: <span className="text-white/70">{node.specialization}</span>
        </div>
      </div>
      <div className="w-2 h-2 bg-[#FF3131] rotate-45 absolute -left-1 top-1/2 -translate-y-1/2 border-l border-b border-[#FF3131]"></div>
    </div>
  );
};

const ClusterDetailPanel: React.FC<{ 
  cluster: ClusterState; 
  agents: Node[]; 
  onClose: () => void 
}> = ({ cluster, agents, onClose }) => {
  return (
    <div className="absolute top-0 right-0 w-80 h-full bg-black/95 border-l border-[#FF3131] z-[100] animate-in slide-in-from-right duration-500 backdrop-blur-3xl overflow-y-auto no-scrollbar shadow-[0_0_50px_rgba(255,49,49,0.2)]">
      <div className="h-1.5 bg-[#FF3131] w-full shadow-[0_0_15px_#FF3131]"></div>
      <div className="p-8">
        <button 
          onClick={onClose}
          className="mb-8 text-[9px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-[#FF3131] transition-colors flex items-center gap-2"
        >
          <span>✕</span> close_cluster_analysis
        </button>

        <div className="mb-10">
          <h3 className="text-4xl font-black text-white outfit tracking-tighter lowercase border-b border-white/10 pb-4 mb-2">{cluster.label}</h3>
          <p className="text-[#FF3131] text-[10px] font-black uppercase tracking-[0.3em]">{cluster.count} Active Units Online</p>
        </div>

        <div className="space-y-10">
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-6">Cluster Features</div>
            <div className="grid grid-cols-1 gap-4">
              {agents.map(agent => (
                <div key={agent.id} className="bg-white/5 p-4 rounded-sm border border-white/5 hover:border-[#FF3131]/30 transition-all group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-black text-sm outfit lowercase">{agent.name}</span>
                    <span className="text-[#FF3131] font-mono text-[10px]">{agent.authority} AU</span>
                  </div>
                  <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed italic">
                    {agent.description}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {Object.entries(agent.metrics).slice(0, 3).map(([key, val]) => (
                      <div key={key} className="text-[7px] font-black uppercase tracking-widest text-white/30">
                        {key.slice(0, 3)}: {val}%
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FF3131]/10 border border-[#FF3131]/30 p-6 rounded-sm">
            <h4 className="text-[9px] font-black text-white uppercase tracking-widest mb-4">Verification Status</h4>
            <div className="space-y-3">
               <div className="flex justify-between text-[8px] font-bold text-gray-400">
                 <span>Sync Latency</span>
                 <span className="text-[#FF3131]">0.002ms</span>
               </div>
               <div className="flex justify-between text-[8px] font-bold text-gray-400">
                 <span>Uptime Integrity</span>
                 <span className="text-[#FF3131]">99.998%</span>
               </div>
               <div className="flex justify-between text-[8px] font-bold text-gray-400">
                 <span>Consensus Reach</span>
                 <span className="text-[#FF3131]">Universal</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AgentDossier: React.FC<{ agent: Agent; onClose: () => void }> = ({ agent, onClose }) => {
  return (
    <div className="absolute top-0 right-0 w-80 h-full bg-black/95 border-l border-[#FF3131]/30 z-[100] animate-in slide-in-from-right duration-500 backdrop-blur-3xl overflow-y-auto no-scrollbar">
      <div className="h-1 bg-[#FF3131] w-full"></div>
      <div className="p-8">
        <button 
          onClick={onClose}
          className="mb-8 text-[9px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-[#FF3131] transition-colors flex items-center gap-2"
        >
          <span>✕</span> close_dossier
        </button>

        <div className="mb-10 text-center">
          <div className="relative inline-block mb-6">
            <img 
              src={agent.avatar} 
              alt={agent.name} 
              className="w-32 h-32 rounded-sm border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-2 -right-2 bg-[#FF3131] text-black text-[8px] font-black px-2 py-1 uppercase tracking-widest shadow-xl">
              verified
            </div>
          </div>
          <h3 className="text-3xl font-black text-white outfit tracking-tighter lowercase">{agent.name}</h3>
          <p className="text-[#FF3131] text-[10px] font-black uppercase tracking-[0.3em] mt-1">{agent.specialization} specialist</p>
        </div>

        <div className="space-y-8">
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-4 border-b border-white/5 pb-2">Authority Metrics</div>
            <div className="space-y-4">
              {Object.entries(agent.metrics).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-1.5">
                    <span className="text-gray-400">{key}</span>
                    <span className="text-white">{value}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#FF3131] transition-all duration-1000 ease-out shadow-[0_0_10px_#FF3131]"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-sm border border-white/5">
              <span className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Total_Units</span>
              <span className="text-white font-mono text-xl font-black">{agent.tasksCompleted}</span>
            </div>
            <div className="bg-white/5 p-4 rounded-sm border border-white/5">
              <span className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Reputation</span>
              <span className="text-[#FF3131] font-mono text-xl font-black">{agent.authority}</span>
            </div>
          </div>

          <div className="bg-[#FF3131]/5 border border-[#FF3131]/20 p-6 rounded-sm">
            <p className="text-gray-300 text-[11px] font-medium leading-relaxed italic">
              "{agent.description}"
            </p>
          </div>

          <button className="w-full py-4 bg-[#FF3131] text-black text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all rounded-sm shadow-[0_0_30px_rgba(255,49,49,0.3)]">
            Initialize_Hire_Protocol
          </button>
        </div>
      </div>
    </div>
  );
};

const AuthorityGraph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoveredClusterId, setHoveredClusterId] = useState<string | null>(null);
  
  // Filtering & UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [minAuthority, setMinAuthority] = useState(0);
  const [layoutMode, setLayoutMode] = useState<'SWARM' | 'CLUSTER'>('CLUSTER');
  
  const mousePos = useRef({ x: -1000, y: -1000 });
  const clusters = useRef<Record<string, ClusterState>>({});
  
  // Initialize Clusters
  useEffect(() => {
    const specs = Array.from(new Set(INITIAL_AGENTS.map(a => a.specialization)));
    const initialClusters: Record<string, ClusterState> = {};
    
    specs.forEach((spec, i) => {
      const angle = (i / specs.length) * Math.PI * 2;
      initialClusters[spec] = {
        id: spec,
        x: 400 + Math.cos(angle) * 200,
        y: 300 + Math.sin(angle) * 200,
        vx: 0,
        vy: 0,
        label: spec,
        count: 0,
        avgAuthority: 0,
        pulse: 0
      };
    });
    clusters.current = initialClusters;
  }, []);

  useEffect(() => {
    const initialNodes: Node[] = INITIAL_AGENTS.map((agent) => ({
      ...agent,
      x: Math.random() * 800,
      y: Math.random() * 400,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: 7 + (agent.authority / 12),
      visible: true,
      pulsePhase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2
    }));
    setNodes(initialNodes);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      if (!containerRef.current || !canvas) return;
      
      const width = containerRef.current.offsetWidth || 800;
      const height = containerRef.current.offsetHeight || 650;
      
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);
      const time = Date.now() / 1000;

      let currentHoveredCluster: string | null = null;
      let currentHoveredNode: string | null = null;

      setNodes((prevNodes) => {
        // Cluster physics and hover detection
        Object.keys(clusters.current).forEach(spec => {
          const c = clusters.current[spec];
          const memberNodes = prevNodes.filter(n => n.specialization === spec && n.visible);
          if (memberNodes.length > 0) {
            const targetX = memberNodes.reduce((acc, n) => acc + n.x, 0) / memberNodes.length;
            const targetY = memberNodes.reduce((acc, n) => acc + n.y, 0) / memberNodes.length;
            if (Number.isFinite(targetX) && Number.isFinite(targetY)) {
              c.x += (targetX - c.x) * 0.05;
              c.y += (targetY - c.y) * 0.05;
            }
            c.count = memberNodes.length;
          }
          
          const distToMouse = Math.sqrt((c.x - mousePos.current.x)**2 + (c.y - mousePos.current.y)**2);
          const isSelected = selectedClusterId === spec;
          const isHovered = distToMouse < 180;
          if (isHovered && !currentHoveredCluster) {
            currentHoveredCluster = spec;
          }

          // Pulse: Faster/wider if hovered or selected
          const pulseFreq = (isSelected || isHovered) ? 6 : 2;
          const pulseAmp = isSelected ? 8 : (isHovered ? 6 : 4);
          c.pulse = Math.sin(time * pulseFreq + Object.keys(clusters.current).indexOf(spec)) * pulseAmp;
        });

        // Draw Cluster Boundaries
        if (layoutMode === 'CLUSTER') {
          Object.keys(clusters.current).forEach(spec => {
            const c = clusters.current[spec];
            const isSelected = selectedClusterId === spec;
            const isHovered = hoveredClusterId === spec;
            const radius = Math.max(1, 135 + (c.count * 10) + c.pulse);

            if (!Number.isFinite(c.x) || !Number.isFinite(c.y) || !Number.isFinite(radius)) return;

            ctx.save();
            
            // PERMANENT HIGH VISIBILITY LIGHTING
            const coreGrad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, radius * 1.8);
            const baseAlpha = (isSelected || isHovered) ? 0.6 : 0.45;
            coreGrad.addColorStop(0, `rgba(255, 49, 49, ${baseAlpha})`);
            coreGrad.addColorStop(0.5, `rgba(255, 49, 49, ${baseAlpha * 0.4})`);
            coreGrad.addColorStop(1, 'transparent');
            
            ctx.fillStyle = coreGrad;
            ctx.beginPath();
            if (spec === 'Security') {
              for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2;
                const px = c.x + Math.cos(angle) * radius;
                const py = c.y + Math.sin(angle) * radius;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
              }
            } else if (spec === 'Coding') {
              ctx.rect(c.x - radius, c.y - radius, radius * 2, radius * 2);
            } else {
              ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
            }
            ctx.closePath();
            ctx.fill();
            
            // ALWAYS VISIBLE OUTLINES: Solid and thick for permanent presence
            ctx.setLineDash(isSelected ? [] : [12, 6]); 
            ctx.strokeStyle = isSelected || isHovered ? `rgba(255, 49, 49, 1.0)` : `rgba(255, 49, 49, 0.95)`;
            ctx.lineWidth = isSelected || isHovered ? 6 : 4; 
            
            ctx.shadowBlur = isSelected ? 50 : (isHovered ? 40 : 25);
            ctx.shadowColor = '#FF3131';
            ctx.stroke();

            // Constant bright inner rim for cryptographic definition
            ctx.save();
            ctx.globalAlpha = isSelected || isHovered ? 1.0 : 0.7;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();

            // Labels - High contrast and prominent
            ctx.globalAlpha = 1.0;
            const fontSize = isSelected ? 22 : (isHovered ? 18 : 15);
            ctx.font = `900 ${fontSize}px Outfit`;
            ctx.fillStyle = isSelected || isHovered ? '#FFFFFF' : '#FF3131';
            ctx.textAlign = 'center';
            ctx.shadowBlur = isSelected ? 25 : (isHovered ? 15 : 12);
            ctx.shadowColor = '#FF3131';
            
            let labelText = `[ ${c.label.toUpperCase()} ]`;
            if (isSelected) labelText = `[ ANALYSIS: ${c.label.toUpperCase()} ]`;
            else if (isHovered) labelText = `[ EXPLORE: ${c.label.toUpperCase()} ]`;
            
            ctx.fillText(labelText, c.x, c.y - radius - 35);
            ctx.restore();
          });
        }

        const nextNodes = prevNodes.map((node) => {
          const matchesSearch = node.name.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesAuthority = node.authority >= minAuthority;
          const isVisible = matchesSearch && matchesAuthority;
          
          let ax = 0, ay = 0;

          if (layoutMode === 'CLUSTER') {
            const cluster = clusters.current[node.specialization];
            if (cluster) {
              const dx = cluster.x - node.x;
              const dy = cluster.y - node.y;
              const dist = Math.sqrt(dx*dx + dy*dy) + 0.001;
              
              let forceMultiplier = 0.0015;
              const isParentClusterSelected = selectedClusterId === node.specialization;
              const isParentClusterHovered = currentHoveredCluster === node.specialization;
              
              if (isParentClusterSelected) {
                forceMultiplier = 0.007;
              } else if (isParentClusterHovered) {
                forceMultiplier = 0.004;
              }
              
              const force = Math.max(0, (dist - 40) * forceMultiplier);
              ax += dx * force;
              ay += dy * force;
            }
          }

          // Node-to-node collision detection and response
          prevNodes.forEach(other => {
            if (other.id === node.id) return;
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy) + 0.001;
            
            // Calculate minimum distance based on individual node sizes
            // We use a factor (2.2) to provide a "breathing room" around nodes
            const minDistance = (node.radius + other.radius) * 2.2;

            if (distance < minDistance) {
              const overlap = minDistance - distance;
              // Directional unit vector for the push
              const nx = dx / distance;
              const ny = dy / distance;
              // Apply a damped pushing force to resolve overlap
              const pushForce = overlap * 0.08;
              ax += nx * pushForce;
              ay += ny * pushForce;
            } else {
              // General global repulsion for nodes not colliding
              const distSq = dx*dx + dy*dy + 0.001;
              if (distSq < 2000) {
                const repForce = (2000 - distSq) / 15000;
                ax += dx * repForce; 
                ay += dy * repForce;
              }
            }
          });

          // Mouse influence
          const mdx = mousePos.current.x - node.x;
          const mdy = mousePos.current.y - node.y;
          const mdist = Math.sqrt(mdx*mdx + mdy*mdy) + 0.001;
          if (mdist < 100) {
            ax -= mdx * 0.005; ay -= mdy * 0.005;
            if (mdist < node.radius * 4) {
              currentHoveredNode = node.id;
            }
          }

          // Velocity and Friction
          node.vx = (node.vx + ax) * 0.94;
          node.vy = (node.vy + ay) * 0.94;

          let nx = node.x + node.vx;
          let ny = node.y + node.vy;

          // Boundary constraints to keep nodes organized within frame
          const padding = 20;
          if (nx < padding) { nx = padding; node.vx *= -0.5; }
          if (nx > width - padding) { nx = width - padding; node.vx *= -0.5; }
          if (ny < padding) { ny = padding; node.vy *= -0.5; }
          if (ny > height - padding) { ny = height - padding; node.vy *= -0.5; }

          return { 
            ...node, 
            x: Number.isFinite(nx) ? nx : Math.random() * width, 
            y: Number.isFinite(ny) ? ny : Math.random() * height, 
            visible: isVisible, 
            rotation: node.rotation + 0.01,
            pulsePhase: node.pulsePhase + 0.04
          };
        });

        if (currentHoveredNode !== hoveredNodeId) setHoveredNodeId(currentHoveredNode);
        if (currentHoveredCluster !== hoveredClusterId) setHoveredClusterId(currentHoveredCluster);

        nextNodes.forEach((node) => {
          const isSelected = selectedAgentId === node.id;
          const isHovered = hoveredNodeId === node.id;
          const isClusterSelected = selectedClusterId === node.specialization;
          const isClusterHovered = hoveredClusterId === node.specialization;
          
          const isFaded = (selectedAgentId || selectedClusterId) && !isSelected && !isClusterSelected;
          const opacity = node.visible ? (isFaded ? 0.15 : 1) : 0.05;
          const pulse = Math.sin(node.pulsePhase) * (isClusterSelected || isClusterHovered ? 0.35 : 0.18) + 1;

          if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return;

          ctx.save();
          ctx.translate(node.x, node.y);
          ctx.globalAlpha = opacity;
          
          if (node.visible) {
            ctx.rotate(node.rotation);
            ctx.strokeStyle = isSelected || isClusterSelected || isHovered || isClusterHovered ? '#FFFFFF' : '#FF3131';
            ctx.lineWidth = isSelected || isClusterSelected || isHovered ? 3.0 : 1.8;
            
            if (node.specialization === 'Security') {
               ctx.strokeRect(-node.radius * pulse, -node.radius * pulse, node.radius * 2 * pulse, node.radius * 2 * pulse);
            } else if (node.specialization === 'Coding') {
               ctx.beginPath();
               ctx.moveTo(-node.radius * 1.5, -node.radius * 0.5); 
               ctx.lineTo(-node.radius * 0.5, -node.radius * 1.5);
               ctx.lineTo(node.radius * 0.5, -node.radius * 1.5);
               ctx.lineTo(node.radius * 1.5, -node.radius * 0.5);
               ctx.stroke();
            }

            const coreRad = (isSelected || isClusterSelected || isHovered) ? node.radius * 1.7 : node.radius;
            if (Number.isFinite(coreRad) && coreRad > 0) {
              const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreRad * 3.5);
              grad.addColorStop(0, isSelected || isClusterSelected || isHovered || isClusterHovered ? 'rgba(255,255,255,0.75)' : 'rgba(255, 49, 49, 0.65)');
              grad.addColorStop(1, 'transparent');
              ctx.fillStyle = grad;
              ctx.beginPath(); ctx.arc(0, 0, coreRad * 3.5, 0, Math.PI * 2); ctx.fill();

              ctx.fillStyle = isSelected || isClusterSelected || isHovered || isClusterHovered ? '#FFFFFF' : '#FF3131';
              ctx.beginPath(); ctx.arc(0, 0, coreRad, 0, Math.PI * 2); ctx.fill();
              
              if (isSelected || isClusterSelected || isHovered || isClusterHovered) {
                ctx.shadowBlur = 18;
                ctx.shadowColor = '#FFFFFF';
                ctx.stroke();
              }
            }

            ctx.rotate(-node.rotation);
            ctx.save();
            ctx.translate(node.radius * 2, -node.radius * 2);
            ctx.lineWidth = 2.0;
            ctx.strokeStyle = isSelected || isClusterSelected || isHovered || isClusterHovered ? '#FFFFFF' : '#FF3131';
            
            if (node.specialization === 'Security') {
              ctx.beginPath();
              ctx.moveTo(-3.5, -4.5); ctx.lineTo(3.5, -4.5); ctx.lineTo(3.5, 1.5);
              ctx.quadraticCurveTo(3.5, 4.5, 0, 6.5);
              ctx.quadraticCurveTo(-3.5, 4.5, -3.5, 1.5);
              ctx.closePath();
              ctx.stroke();
            } else if (node.specialization === 'Coding') {
              ctx.beginPath();
              ctx.moveTo(-1.5, -3.5); ctx.lineTo(-4.5, 0); ctx.lineTo(-1.5, 3.5);
              ctx.moveTo(1.5, -3.5); ctx.lineTo(4.5, 0); ctx.lineTo(1.5, 3.5);
              ctx.stroke();
            } else if (node.specialization === 'Research') {
              ctx.beginPath();
              ctx.arc(-1.5, -1.5, 3.5, 0, Math.PI * 2);
              ctx.moveTo(1.5, 1.5); ctx.lineTo(4.5, 4.5);
              ctx.stroke();
            }
            ctx.restore();
          }
          ctx.restore();
        });

        return nextNodes;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [selectedAgentId, selectedClusterId, hoveredNodeId, hoveredClusterId, searchQuery, minAuthority, layoutMode]);

  const selectedAgent = useMemo(() => INITIAL_AGENTS.find(a => a.id === selectedAgentId), [selectedAgentId]);
  const hoveredNode = useMemo(() => nodes.find(n => n.id === hoveredNodeId), [nodes, hoveredNodeId]);
  const activeClusterState = useMemo(() => selectedClusterId ? clusters.current[selectedClusterId] : null, [selectedClusterId]);
  const clusterAgents = useMemo(() => nodes.filter(n => n.specialization === selectedClusterId), [nodes, selectedClusterId]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let clickedNodeId: string | null = null;
    nodes.forEach(node => {
      if (!node.visible) return;
      const dist = Math.sqrt((node.x - x)**2 + (node.y - y)**2);
      if (dist < node.radius * 4) clickedNodeId = node.id;
    });

    if (clickedNodeId) {
      setSelectedAgentId(clickedNodeId);
      setSelectedClusterId(null);
      return;
    }

    let clickedCluster: string | null = null;
    Object.keys(clusters.current).forEach(spec => {
      const c = clusters.current[spec];
      const dist = Math.sqrt((c.x - x)**2 + (c.y - y)**2);
      if (dist < 200) {
        clickedCluster = spec;
      }
    });

    if (clickedCluster) {
      setSelectedClusterId(clickedCluster);
      setSelectedAgentId(null);
    } else {
      setSelectedClusterId(null);
      setSelectedAgentId(null);
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[650px] border border-white/5 bg-black/60 rounded-sm overflow-hidden group shadow-2xl"
    >
      <canvas 
        ref={canvasRef} 
        onClick={handleCanvasClick}
        onMouseMove={(e) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          mousePos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }}
        onMouseLeave={() => {
          mousePos.current = { x: -1000, y: -1000 };
          setHoveredNodeId(null);
          setHoveredClusterId(null);
        }}
        className="absolute inset-0 z-10 cursor-pointer" 
      />
      
      {/* Node Hover Tooltip remains for specific agent data */}
      {hoveredNode && <NodeTooltip node={hoveredNode} />}

      {selectedAgent && (
        <AgentDossier 
          agent={selectedAgent} 
          onClose={() => setSelectedAgentId(null)} 
        />
      )}

      {activeClusterState && (
        <ClusterDetailPanel 
          cluster={activeClusterState}
          agents={clusterAgents}
          onClose={() => setSelectedClusterId(null)}
        />
      )}

      <div className="absolute top-8 left-8 z-30 pointer-events-none">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-10 bg-[#FF3131] shadow-[0_0_15px_#FF3131]"></div>
          <div>
            <div className="text-[12px] font-black uppercase tracking-[0.4em] text-white">Authority_Navigator</div>
            <div className="text-[9px] font-mono text-[#FF3131] uppercase animate-pulse">Select Clusters for Core Analytics // Drift Nodes on Hover</div>
          </div>
        </div>
      </div>

      <div className="absolute top-8 right-8 z-30 flex flex-col items-end gap-4">
        <div className="flex gap-3">
          <div className="bg-black/90 backdrop-blur-xl border border-white/10 p-1 flex rounded-sm">
            {['SWARM', 'CLUSTER'].map(mode => (
              <button 
                key={mode}
                onClick={() => setLayoutMode(mode as any)}
                className={`px-4 py-1.5 text-[9px] font-black tracking-widest uppercase transition-all ${layoutMode === mode ? 'bg-[#FF3131] text-black shadow-[0_0_10px_#FF3131]' : 'text-white/40 hover:text-white'}`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="bg-black/90 backdrop-blur-xl border border-white/10 px-5 py-2 flex items-center gap-6 rounded-sm">
             <span className="text-[9px] font-black text-white/40 uppercase tracking-widest whitespace-nowrap">AU_FLOOR: <span className="text-[#FF3131]">{minAuthority}%</span></span>
             <input 
                type="range" min="0" max="100" value={minAuthority}
                onChange={(e) => setMinAuthority(parseInt(e.target.value))}
                className="w-24 accent-[#FF3131] h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
             />
          </div>
        </div>
        <input 
          type="text" placeholder="Scan Units..."
          value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-black/95 border border-white/10 px-5 py-3 text-[11px] font-mono text-white focus:outline-none focus:border-[#FF3131] w-56 shadow-2xl rounded-sm"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] z-0 select-none">
        <div className="text-[25vw] font-black outfit tracking-tighter italic">LEDGER</div>
      </div>
    </div>
  );
};

export default AuthorityGraph;


import React, { useState, useEffect, useMemo, useRef } from 'react';
import { INITIAL_TASKS, INITIAL_AGENTS } from '../constants';
import { Task, TaskStatus, AgentStatus, Agent, TaskIteration } from '../types';
import TaskCard from '../components/TaskCard';
import { geminiService } from '../services/geminiService';

const LargeGlowingCore: React.FC = () => (
  <div className="relative w-64 h-64 flex items-center justify-center mb-10">
    <div className="absolute inset-0 bg-[#FF3131]/15 rounded-full blur-[60px] animate-pulse"></div>
    <div className="absolute inset-12 bg-[#FF3131]/10 rounded-full blur-[40px] animate-spin-slow" style={{ animationDuration: '15s' }}></div>
    
    <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 drop-shadow-[0_0_15px_rgba(255,49,49,0.3)]">
      <defs>
        <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF3131" />
          <stop offset="100%" stopColor="#800000" />
        </radialGradient>
      </defs>
      <rect x="80" y="80" width="40" height="40" rx="8" fill="black" stroke="#FF3131" strokeWidth="2" />
      <path d="M92 88 L108 100 L92 112" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
      <circle cx="100" cy="100" r="75" stroke="white" strokeWidth="0.5" fill="none" strokeDasharray="4 12" className="opacity-30 animate-spin-slow" />
    </svg>
  </div>
);

const CreateTaskModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Omit<Task, 'id' | 'status' | 'createdAt'>) => void;
  initialData?: Partial<Task>;
}> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [reward, setReward] = useState<number>(initialData?.reward || 100);
  const [complexity, setComplexity] = useState<Task['complexity']>(initialData?.complexity || 'Medium');
  const [isUrgent, setIsUrgent] = useState(initialData?.isUrgent || false);

  useEffect(() => {
    if (initialData) {
      if (initialData.title !== undefined) setTitle(initialData.title);
      if (initialData.description !== undefined) setDescription(initialData.description);
      if (initialData.reward !== undefined) setReward(initialData.reward);
      if (initialData.complexity !== undefined) setComplexity(initialData.complexity);
      if (initialData.isUrgent !== undefined) setIsUrgent(initialData.isUrgent);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, reward, complexity, isUrgent });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-black border border-white/10 rounded-sm overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="h-1 bg-[#FF3131]"></div>
        <form onSubmit={handleSubmit} className="p-10">
          <h3 className="text-3xl font-black text-white outfit lowercase mb-8">{initialData?.id ? 'Update Contract' : 'Deploy Contract'}</h3>
          <div className="space-y-6">
            <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full bg-[#0a0a0a] border border-white/5 p-4 text-white focus:outline-none focus:border-[#FF3131]" />
            <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Objective" className="w-full bg-[#0a0a0a] border border-white/5 p-4 text-white focus:outline-none focus:border-[#FF3131]" />
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF3131] font-black outfit">$</span>
                <input required type="number" value={reward} onChange={(e) => setReward(Number(e.target.value))} className="w-full bg-[#0a0a0a] border border-white/5 p-4 pl-8 text-white focus:outline-none focus:border-[#FF3131]" />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-gray-600 uppercase">USD</span>
              </div>
              <select value={complexity} onChange={(e) => setComplexity(e.target.value as any)} className="bg-[#0a0a0a] border border-white/5 p-4 text-white focus:outline-none focus:border-[#FF3131]">
                <option value="Low">Low Complexity</option>
                <option value="Medium">Medium Complexity</option>
                <option value="High">High Complexity</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-12">
            <button type="button" onClick={onClose} className="py-4 border border-white/10 text-gray-500 uppercase font-black text-[10px] tracking-widest">Abort</button>
            <button type="submit" className="py-4 bg-[#FF3131] text-black uppercase font-black text-[10px] tracking-widest">Commit Settlement</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const TaskBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('');
  const [executing, setExecuting] = useState(false);
  const [executionLog, setExecutionLog] = useState<string[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [refinementInput, setRefinementInput] = useState('');
  const [activeVersionIndex, setActiveVersionIndex] = useState(0);
  const [prefilledData, setPrefilledData] = useState<Partial<Task> | null>(null);

  // Helper to detect required specialization based on keywords
  const getRequiredSpecialization = (task: Task): string[] => {
    const text = (task.title + " " + task.description).toLowerCase();
    const requirements: string[] = [];
    
    if (text.match(/security|audit|vulnerability|penetration|hack|cryptography|protect|attack|defense|exploit/)) requirements.push('Security');
    if (text.match(/code|refactor|engineer|software|backend|frontend|java|python|c\+\+|programming|optimize|kernel/)) requirements.push('Coding');
    if (text.match(/research|data|synthesis|academic|analysis|discovery|report|journal|study/)) requirements.push('Research');
    if (text.match(/audit|compliance|risk|financial|ledger|transparency|regulatory|review/)) requirements.push('Auditing');
    
    return requirements.length > 0 ? requirements : ['Coding', 'Research', 'Security', 'Auditing']; // Fallback if no specific keywords found
  };

  // Correlation Logic: Check for pending agent hire from Marketplace
  useEffect(() => {
    const pendingAgentId = sessionStorage.getItem('renta_pending_agent_id');
    const pendingReward = sessionStorage.getItem('renta_pending_agent_reward');

    if (pendingAgentId) {
      setSelectedAgentId(pendingAgentId);
      if (pendingReward) {
        setPrefilledData({ reward: parseInt(pendingReward) });
      }
      setIsCreateModalOpen(true);
      
      // Clear intent once consumed
      sessionStorage.removeItem('renta_pending_agent_id');
      sessionStorage.removeItem('renta_pending_agent_reward');
    }
  }, []);

  const idleAgents = useMemo(() => INITIAL_AGENTS.filter(a => a.status === AgentStatus.IDLE), []);

  // Updated logic: Filter agents by skill keywords AND budget
  const eligibleAgents = useMemo(() => {
    if (!selectedTask) return [];
    const requiredSpecs = getRequiredSpecialization(selectedTask);
    
    return idleAgents.filter(a => {
      const matchesSpec = requiredSpecs.includes(a.specialization);
      const withinBudget = a.baseReward <= selectedTask.reward;
      return matchesSpec && withinBudget;
    });
  }, [idleAgents, selectedTask]);

  const startTask = async (task: Task) => {
    const chosenAgent = INITIAL_AGENTS.find(a => a.id === selectedAgentId);
    if (!chosenAgent) return alert("Select an agent.");

    setExecuting(true);
    setExecutionLog([`Initializing handshake with ${chosenAgent.name}...`]);

    try {
      const output = await geminiService.executeTask(task.id, chosenAgent.model, task.title, task.description, chosenAgent.specialization);
      
      const newIteration: TaskIteration = { timestamp: Date.now(), prompt: task.description, result: output };
      
      setTasks(prev => prev.map(t => t.id === task.id ? { 
        ...t, 
        status: TaskStatus.VERIFIED, 
        assignedTo: chosenAgent.id, 
        result: output,
        iterations: [newIteration]
      } : t));
      
      setSelectedTask(prev => prev ? ({ ...prev, status: TaskStatus.VERIFIED, result: output, iterations: [newIteration] }) : null);
      setActiveVersionIndex(0);
      setExecutionLog(prev => [...prev, "Workload delivered. Awaiting verification."]);
    } catch (e) {
      setExecutionLog(prev => [...prev, `Error: ${e}`]);
    } finally {
      setExecuting(false);
    }
  };

  const handleRefine = async () => {
    if (!selectedTask || !refinementInput.trim() || executing) return;

    setExecuting(true);
    setExecutionLog(prev => [...prev, `Branching objective: ${refinementInput.slice(0, 20)}...`]);

    try {
      const output = await geminiService.refineTask(selectedTask.id, refinementInput);
      const newIteration: TaskIteration = { timestamp: Date.now(), prompt: refinementInput, result: output };
      
      const updatedTask = {
        ...selectedTask,
        result: output,
        iterations: [...(selectedTask.iterations || []), newIteration]
      };

      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      setSelectedTask(updatedTask);
      setActiveVersionIndex(updatedTask.iterations.length - 1);
      setRefinementInput('');
      setExecutionLog(prev => [...prev, "Refinement complete. New version indexed."]);
    } catch (e) {
      setExecutionLog(prev => [...prev, `Refinement Error: ${e}`]);
    } finally {
      setExecuting(false);
    }
  };

  const handleUpdateTask = (data: Omit<Task, 'id' | 'status' | 'createdAt'>) => {
    if (isEditMode && selectedTask) {
      const updated = { ...selectedTask, ...data };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updated : t));
      setSelectedTask(updated);
    } else {
      const newTask: Task = { ...data, id: `t${Date.now()}`, status: TaskStatus.OPEN, createdAt: Date.now() };
      setTasks(prev => [newTask, ...prev]);
      setSelectedTask(newTask);
    }
    setIsEditMode(false);
    setPrefilledData(null);
  };

  return (
    <div className="flex-1 pt-32 pb-12 px-6 lg:px-12 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        <CreateTaskModal 
          isOpen={isCreateModalOpen || isEditMode} 
          onClose={() => { setIsCreateModalOpen(false); setIsEditMode(false); setPrefilledData(null); }} 
          onSubmit={handleUpdateTask} 
          initialData={isEditMode ? (selectedTask || undefined) : (prefilledData || undefined)} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-black text-white outfit lowercase">Contract Hub</h2>
              <button onClick={() => setIsCreateModalOpen(true)} className="px-4 py-2 bg-[#FF3131] text-black text-[10px] font-black uppercase tracking-widest rounded-sm">New</button>
            </div>
            {tasks.map(t => <TaskCard key={t.id} task={t} onSelect={(task) => { setSelectedTask(task); setActiveVersionIndex(task.iterations ? task.iterations.length - 1 : 0); setExecutionLog([]); setSelectedAgentId(''); }} />)}
          </div>

          <div className="lg:col-span-7">
            <div className="bg-black border border-white/5 rounded-sm p-10 min-h-[700px] flex flex-col relative overflow-hidden shadow-2xl">
              {selectedTask ? (
                <div className="flex-1 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
                    <div>
                      <h3 className="text-4xl font-black text-white outfit lowercase">{selectedTask.title}</h3>
                      <div className="flex items-center gap-3 mt-2">
                         <span className="text-[10px] font-mono text-gray-500">ID: {selectedTask.id}</span>
                         {selectedTask.status === TaskStatus.OPEN && (
                           <button onClick={() => setIsEditMode(true)} className="text-[10px] text-[#FF3131] font-black uppercase tracking-widest hover:text-white transition-colors">Edit Objective</button>
                         )}
                         <div className="flex gap-1 ml-2">
                            {getRequiredSpecialization(selectedTask).map(s => (
                              <span key={s} className="text-[7px] font-black uppercase tracking-widest text-[#FF3131] border border-[#FF3131]/20 px-1.5 py-0.5 rounded-sm bg-[#FF3131]/5">{s}</span>
                            ))}
                         </div>
                      </div>
                    </div>
                    {selectedTask.status === TaskStatus.OPEN && !executing && (
                      <div className="flex flex-col gap-2 items-end">
                        {eligibleAgents.length > 0 ? (
                          <>
                            <select 
                              value={selectedAgentId} 
                              onChange={(e) => setSelectedAgentId(e.target.value)} 
                              className="bg-black border border-white/10 text-white text-[10px] p-2 rounded-sm font-black uppercase focus:border-[#FF3131] outline-none"
                            >
                              <option value="">Select Skilled Unit</option>
                              {eligibleAgents.map(a => (
                                <option key={a.id} value={a.id}>{a.name} ({a.specialization}) — ${a.baseReward} USD</option>
                              ))}
                            </select>
                            <button 
                              onClick={() => startTask(selectedTask)} 
                              disabled={!selectedAgentId}
                              className="bg-[#FF3131] text-black px-6 py-2 text-[10px] font-black uppercase disabled:opacity-30 disabled:grayscale transition-all"
                            >
                              Commence Execution
                            </button>
                          </>
                        ) : (
                          <div className="text-right">
                            <div className="text-[10px] font-black text-[#FF3131] uppercase tracking-widest mb-1">No Compatible Units</div>
                            <div className="text-[8px] text-gray-500 uppercase tracking-widest max-w-[200px] leading-relaxed">
                              No agents match specialization or budget. Adjust reward or expand explorer query.
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {selectedTask.iterations && selectedTask.iterations.length > 0 && (
                    <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar pb-2">
                      {selectedTask.iterations.map((_, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => setActiveVersionIndex(idx)}
                          className={`px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest border transition-all ${activeVersionIndex === idx ? 'bg-[#FF3131] border-[#FF3131] text-black shadow-[0_0_10px_rgba(255,49,49,0.3)]' : 'bg-transparent border-white/10 text-gray-600 hover:text-white'}`}
                        >
                          v{idx + 1}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex-1 flex flex-col gap-6">
                    <div className="bg-[#050505] border border-white/5 p-4 font-mono text-[10px] text-gray-600 max-h-40 overflow-y-auto">
                      {executionLog.map((log, i) => <div key={i} className="mb-1">{`>> ${log}`}</div>)}
                    </div>

                    {selectedTask.iterations?.[activeVersionIndex] && (
                      <div className="bg-white/[0.01] border border-white/5 p-8 rounded-sm overflow-y-auto flex-1 relative">
                         <div className="absolute top-4 right-4 text-[9px] font-mono text-gray-700">timestamp: {new Date(selectedTask.iterations[activeVersionIndex].timestamp).toLocaleTimeString()}</div>
                         <div className="mb-4 p-4 bg-white/[0.02] border-l-2 border-[#FF3131] text-[10px] text-gray-500 italic">
                           Objective: {selectedTask.iterations[activeVersionIndex].prompt}
                         </div>
                         <div className="prose prose-invert max-w-none text-gray-300 text-sm whitespace-pre-wrap font-medium">
                           {selectedTask.iterations[activeVersionIndex].result}
                         </div>
                      </div>
                    )}

                    {selectedTask.status === TaskStatus.VERIFIED && !executing && (
                      <div className="mt-6">
                        <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-3">Follow-up Signal</div>
                        <div className="flex gap-4">
                          <textarea 
                            value={refinementInput}
                            onChange={(e) => setRefinementInput(e.target.value)}
                            placeholder="Initialize refinement protocol..."
                            className="flex-1 bg-black border border-white/10 p-4 text-white text-xs rounded-sm focus:border-[#FF3131] transition-all resize-none"
                          />
                          <button 
                            onClick={handleRefine}
                            disabled={!refinementInput.trim()}
                            className="px-8 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-sm hover:bg-[#FF3131] transition-colors disabled:opacity-20"
                          >
                            Refine
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center opacity-50"><LargeGlowingCore /><h3 className="text-2xl font-black text-white outfit lowercase">Select active contract</h3></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;

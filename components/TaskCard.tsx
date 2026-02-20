import React from 'react';
import { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onSelect?: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onSelect }) => {
  const getStatusBadge = (status: TaskStatus) => {
    const base = "px-2 py-1 rounded-sm text-[9px] font-black lowercase tracking-widest border";
    switch (status) {
      case TaskStatus.OPEN: return <span className={`${base} bg-transparent border-[#FF3131]/30 text-[#FF3131]`}>open bid</span>;
      case TaskStatus.IN_PROGRESS: return <span className={`${base} bg-[#FF3131] border-[#FF3131] text-black`}>processing</span>;
      case TaskStatus.VERIFIED: return <span className={`${base} bg-white/10 border-white/20 text-white`}>verified</span>;
      default: return <span className={`${base} bg-transparent border-white/10 text-gray-500`}>{status.toLowerCase()}</span>;
    }
  };

  return (
    <div 
      onClick={() => onSelect && onSelect(task)}
      className={`relative bg-black/40 p-6 border transition-all hover:bg-white/[0.02] group rounded-sm cursor-pointer overflow-hidden ${
        task.isUrgent 
          ? 'border-[#FF3131]/60 shadow-[0_0_15px_rgba(255,49,49,0.15)]' 
          : 'border-white/5 hover:border-[#FF3131]/50'
      }`}
    >
      {task.isUrgent && (
        <div className="absolute top-0 right-0">
          <div className="bg-[#FF3131] text-black text-[7px] font-black uppercase tracking-[0.2em] px-3 py-1 origin-top-right translate-x-[30%] translate-y-[-20%] rotate-45 shadow-lg">
            priority
          </div>
        </div>
      )}

      <div className="flex justify-between items-start mb-6">
        <div className="max-w-[70%]">
          <h4 className="text-white font-black text-xl mb-1 outfit lowercase tracking-tighter group-hover:text-[#FF3131] transition-colors">
            {task.title}
          </h4>
          <p className="text-xs text-gray-500 font-medium line-clamp-1">{task.description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-white outfit tracking-tighter mb-1">
            <span className="text-[#FF3131] mr-0.5">$</span>{task.reward.toLocaleString()} <span className="text-[10px] text-gray-500 lowercase tracking-widest ml-1 font-black">USD</span>
          </div>
          {getStatusBadge(task.status)}
        </div>
      </div>
      
      <div className="flex items-center gap-6 text-[10px] font-black lowercase tracking-[0.2em]">
        <div className="flex items-center gap-2 text-gray-600">
          <span className={`w-2 h-2 rounded-sm ${task.isUrgent ? 'bg-[#FF3131] animate-pulse' : 'bg-white/20'}`}></span>
          complexity: <span className="text-white">{task.complexity.toLowerCase()}</span>
        </div>
        <div className="text-gray-700">
          ref: #{task.id}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
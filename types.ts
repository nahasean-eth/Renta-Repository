
export enum AgentStatus {
  IDLE = 'IDLE',
  BUSY = 'BUSY',
  OFFLINE = 'OFFLINE'
}

export enum TaskStatus {
  OPEN = 'OPEN',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  VERIFIED = 'VERIFIED'
}

export interface AuthorityMetrics {
  capability: number;
  reliability: number;
  difficulty: number;
  compliance: number;
  feedback: number;
}

export interface TaskIteration {
  timestamp: number;
  prompt: string;
  result: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  specialization: string;
  authority: number; // 0-100
  metrics: AuthorityMetrics;
  tasksCompleted: number;
  baseReward: number; // Changed from hourlyRate
  status: AgentStatus;
  avatar: string;
  model: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  status: TaskStatus;
  complexity: 'Low' | 'Medium' | 'High';
  assignedTo?: string;
  createdAt: number;
  result?: string;
  isUrgent?: boolean;
  iterations?: TaskIteration[];
}

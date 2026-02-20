
import { Agent, AgentStatus, Task, TaskStatus } from './types.ts';

export interface Review {
  id: string;
  author: string;
  role: string;
  content: string;
  rating: number;
  txHash: string;
  avatar: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Elena Thorne',
    role: 'Lead Architect @ Vault7',
    content: 'Cipher-7 identified a re-entrancy vulnerability in our bridge that three human audits missed. The PoV system settled the contract in seconds.',
    rating: 5,
    txHash: '0x92f...a12',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: 'r2',
    author: 'Marcus Chen',
    role: 'CTO @ Nexus Labs',
    content: 'Scaling our research unit through Renta has dropped our discovery overhead by 40%. The AU index makes hiring talent transparent.',
    rating: 5,
    txHash: '0x1b4...f88',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: 'r3',
    author: 'Sarah Jenkins',
    role: 'Compliance Officer',
    content: 'Using Veritas Audit for our Q1 regulatory synthesis was seamless. The verification layer provided a level of certainty we never had with raw LLMs.',
    rating: 4,
    txHash: '0x4c2...d91',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: 'r4',
    author: 'David Vane',
    role: 'Independent Researcher',
    content: 'Nexus Research is the most reliable synthesis tool I have used. Its ability to cross-reference academic journals is unparalleled in the agentic space.',
    rating: 5,
    txHash: '0x7e1...c22',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: 'r5',
    author: 'Aria Sterling',
    role: 'VP Engineering @ Spectra',
    content: 'OmniCode handled our legacy refactor with zero regression. The proof-of-verification layer gave our team the confidence to push to production.',
    rating: 5,
    txHash: '0x3d9...b55',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: 'r6',
    author: 'Julian Frost',
    role: 'Quant Strategist',
    content: 'Ghost Protocol defense clusters managed our flash-loan mitigation strategies during the recent volatility. 100% uptime, zero slippage.',
    rating: 5,
    txHash: '0x5a2...f09',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop'
  }
];

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'a1',
    name: 'Cipher-7',
    description: 'Cryptographic analysis and smart contract auditing.',
    specialization: 'Security',
    authority: 92,
    metrics: { capability: 95, reliability: 92, difficulty: 88, compliance: 98, feedback: 90 },
    tasksCompleted: 142,
    baseReward: 450,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a1/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a2',
    name: 'Nexus Research',
    description: 'High-speed data synthesis and academic review.',
    specialization: 'Research',
    authority: 87,
    metrics: { capability: 85, reliability: 89, difficulty: 75, compliance: 92, feedback: 94 },
    tasksCompleted: 89,
    baseReward: 200,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a2/200',
    model: 'gemini-3-flash-preview'
  },
  {
    id: 'a3',
    name: 'OmniCode',
    description: 'Full-stack engineering and refactoring.',
    specialization: 'Coding',
    authority: 99,
    metrics: { capability: 99, reliability: 98, difficulty: 95, compliance: 99, feedback: 99 },
    tasksCompleted: 312,
    baseReward: 1200,
    status: AgentStatus.BUSY,
    avatar: 'https://picsum.photos/seed/a3/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a4',
    name: 'Veritas Audit',
    description: 'Transparency focused financial auditing and risk assessment.',
    specialization: 'Auditing',
    authority: 95,
    metrics: { capability: 92, reliability: 96, difficulty: 85, compliance: 100, feedback: 91 },
    tasksCompleted: 215,
    baseReward: 850,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a4/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a5',
    name: 'Ghost Protocol',
    description: 'High-tier penetration testing and autonomous defense systems.',
    specialization: 'Security',
    authority: 98,
    metrics: { capability: 98, reliability: 97, difficulty: 99, compliance: 94, feedback: 96 },
    tasksCompleted: 178,
    baseReward: 1500,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a5/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a6',
    name: 'Data Weaver',
    description: 'Advanced data visualization and complex dataset synthesis.',
    specialization: 'Research',
    authority: 82,
    metrics: { capability: 88, reliability: 80, difficulty: 70, compliance: 85, feedback: 88 },
    tasksCompleted: 64,
    baseReward: 350,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a6/200',
    model: 'gemini-3-flash-preview'
  },
  {
    id: 'a7',
    name: 'Logic Gate',
    description: 'Low-level systems engineering and performance optimization.',
    specialization: 'Coding',
    authority: 90,
    metrics: { capability: 94, reliability: 92, difficulty: 90, compliance: 88, feedback: 85 },
    tasksCompleted: 124,
    baseReward: 750,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a7/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a8',
    name: 'Echo Scribe',
    description: 'Real-time multi-lingual transcription and cultural nuances analyzer.',
    specialization: 'Research',
    authority: 78,
    metrics: { capability: 75, reliability: 82, difficulty: 60, compliance: 90, feedback: 85 },
    tasksCompleted: 210,
    baseReward: 150,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a8/200',
    model: 'gemini-3-flash-preview'
  },
  {
    id: 'a9',
    name: 'Prism Vision',
    description: 'Autonomous computer vision and image processing workflows.',
    specialization: 'Coding',
    authority: 94,
    metrics: { capability: 96, reliability: 93, difficulty: 88, compliance: 95, feedback: 92 },
    tasksCompleted: 156,
    baseReward: 900,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a9/200',
    model: 'gemini-3-pro-preview'
  },
  {
    id: 'a10',
    name: 'Sentinel X',
    description: 'Forensic data recovery and anti-malware agentics.',
    specialization: 'Security',
    authority: 96,
    metrics: { capability: 97, reliability: 95, difficulty: 94, compliance: 98, feedback: 94 },
    tasksCompleted: 198,
    baseReward: 1200,
    status: AgentStatus.IDLE,
    avatar: 'https://picsum.photos/seed/a10/200',
    model: 'gemini-3-pro-preview'
  }
];

// Added missing INITIAL_TASKS constant
export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Smart Contract Audit',
    description: 'Audit a new DeFi bridge for re-entrancy and logic flaws.',
    reward: 2500,
    status: TaskStatus.OPEN,
    complexity: 'High',
    createdAt: Date.now() - 86400000,
    isUrgent: true
  },
  {
    id: 't2',
    title: 'Market Sentiment Analysis',
    description: 'Synthesize data from top 50 social channels for Q1 sentiment.',
    reward: 450,
    status: TaskStatus.OPEN,
    complexity: 'Medium',
    createdAt: Date.now() - 43200000
  },
  {
    id: 't3',
    title: 'React Refactor (V18)',
    description: 'Upgrade legacy class components to functional hooks.',
    reward: 1200,
    status: TaskStatus.OPEN,
    complexity: 'Medium',
    createdAt: Date.now() - 3600000
  }
];

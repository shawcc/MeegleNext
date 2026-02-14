import { Node as ReactFlowNode, Edge as ReactFlowEdge } from 'reactflow';

export type AgentType = 'content_writer' | 'code_reviewer' | 'design_evaluator' | 'data_analyzer';
export type NodeStatus = 'pending' | 'running' | 'completed' | 'rejected' | 'error';
export type ProjectStatus = 'draft' | 'running' | 'completed' | 'failed';

export interface Execution {
  status: NodeStatus;
  progress: number;
  result?: string;
  confidence?: number;
  feedback?: string;
  startedAt?: string; // ISO string
  endedAt?: string; // ISO string
}

export interface NodeData {
  label: string;
  type: string;
  status: NodeStatus;
  agentType: AgentType;
  config?: Record<string, any>;
  execution?: Execution;
}

export type AppNode = ReactFlowNode<NodeData>;
export type AppEdge = ReactFlowEdge;

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  nodes: AppNode[];
  edges: AppEdge[];
  currentNodeId: string | null;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

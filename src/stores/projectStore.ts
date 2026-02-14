import { create } from 'zustand';
import { Project, AppNode, AppEdge, NodeStatus, Execution } from '../types';
import { projectTemplates } from '../data/projectTemplates';
import { simulateAIResponse, simulateExecutionProgress } from '../utils/simulation';

// Simple ID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  isLoading: boolean;
  
  // Actions
  createProject: (name: string, description: string) => Promise<string>;
  setCurrentProject: (id: string) => void;
  generateFlowWithAI: (prompt: string) => Promise<void>;
  startNodeExecution: (projectId: string, nodeId: string) => Promise<void>;
  confirmNodeExecution: (projectId: string, nodeId: string, approved: boolean, feedback?: string) => void;
  updateNodeStatus: (projectId: string, nodeId: string, status: NodeStatus) => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  currentProject: null,
  isLoading: false,

  createProject: async (name, description) => {
    const id = generateId();
    const newProject: Project = {
      id,
      name,
      description,
      status: 'draft',
      nodes: [],
      edges: [],
      currentNodeId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    set((state) => ({
      projects: [...state.projects, newProject],
      currentProject: newProject
    }));
    
    return id;
  },

  setCurrentProject: (id) => {
    const project = get().projects.find(p => p.id === id);
    set({ currentProject: project || null });
  },

  generateFlowWithAI: async (prompt) => {
    set({ isLoading: true });
    
    try {
      // Simulate AI thinking
      await simulateAIResponse(prompt);
      
      // Randomly pick a template for demo purposes
      const template = projectTemplates[Math.floor(Math.random() * projectTemplates.length)];
      
      set((state) => {
        if (!state.currentProject) return state;
        
        const updatedProject: Project = {
          ...state.currentProject,
          nodes: (template.nodes || []).map(n => ({ ...n, id: `node-${generateId()}` })) as AppNode[],
          edges: (template.edges || []) as AppEdge[], // In a real app we'd remap edge IDs
          status: 'running',
          updatedAt: new Date().toISOString(),
        };

        // Fix edges to match new node IDs? 
        // For simplicity in this demo, we might just use the template as is 
        // or ensure template IDs are consistent.
        // Let's use template directly for simplicity in this demo step
        updatedProject.nodes = template.nodes as AppNode[];
        updatedProject.edges = template.edges as AppEdge[];
        
        return {
          currentProject: updatedProject,
          projects: state.projects.map(p => p.id === updatedProject.id ? updatedProject : p)
        };
      });
    } finally {
      set({ isLoading: false });
    }
  },

  startNodeExecution: async (projectId, nodeId) => {
    const { updateNodeStatus } = get();
    updateNodeStatus(projectId, nodeId, 'running');
    
    // Simulate execution
    const result = await simulateExecutionProgress();
    
    set((state) => {
      const project = state.projects.find(p => p.id === projectId);
      if (!project) return state;
      
      const updatedNodes = project.nodes.map(node => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              execution: {
                progress: 100,
                ...node.data.execution,
                ...result,
                status: 'completed' as NodeStatus, // Wait for human confirmation actually? 
                // In requirement: "Need human to confirm". 
                // So status should probably be 'completed' (AI work done) but waiting for approval?
                // Or maybe a specific status like 'waiting_approval'.
                // For now let's say 'completed' means AI is done, but next node won't start until confirmed?
                // Let's stick to NodeStatus. 'completed' usually means fully done.
                // Maybe we use the execution status inside data.
              } as Execution,
              status: 'running' as NodeStatus // Node is still running until confirmed? Or use a custom status.
              // Let's use 'running' for node, but execution is 'completed' (waiting for review)
            }
          };
        }
        return node;
      });
      
      const updatedProject = { ...project, nodes: updatedNodes, updatedAt: new Date().toISOString() };
      
      return {
        projects: state.projects.map(p => p.id === projectId ? updatedProject : p),
        currentProject: state.currentProject?.id === projectId ? updatedProject : state.currentProject
      };
    });
  },

  confirmNodeExecution: (projectId, nodeId, approved, feedback) => {
    set((state) => {
      const project = state.projects.find(p => p.id === projectId);
      if (!project) return state;
      
      const updatedNodes = project.nodes.map(node => {
        if (node.id === nodeId) {
          const newStatus: NodeStatus = approved ? 'completed' : 'rejected';
          return {
            ...node,
            data: {
              ...node.data,
              status: newStatus,
              execution: {
                ...node.data.execution,
                status: newStatus,
                feedback,
                endedAt: new Date().toISOString()
              } as Execution
            }
          };
        }
        return node;
      });
      
      const updatedProject = { ...project, nodes: updatedNodes, updatedAt: new Date().toISOString() };
      
      return {
        projects: state.projects.map(p => p.id === projectId ? updatedProject : p),
        currentProject: state.currentProject?.id === projectId ? updatedProject : state.currentProject
      };
    });
  },

  updateNodeStatus: (projectId, nodeId, status) => {
    set((state) => {
      const project = state.projects.find(p => p.id === projectId);
      if (!project) return state;
      
      const updatedNodes = project.nodes.map(node => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: { ...node.data, status }
          };
        }
        return node;
      });
      
      const updatedProject = { ...project, nodes: updatedNodes, updatedAt: new Date().toISOString() };
      
      return {
        projects: state.projects.map(p => p.id === projectId ? updatedProject : p),
        currentProject: state.currentProject?.id === projectId ? updatedProject : state.currentProject
      };
    });
  }
}));

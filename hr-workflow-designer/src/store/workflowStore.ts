import { create } from 'zustand';
import type { WorkflowNode, WorkflowEdge, Workflow } from '../types';

interface WorkflowStore {
  workflow: Workflow | null;
  selectedNodeId: string | null;
  
  // Workflow management
  initializeWorkflow: (name: string, description: string) => void;
  setWorkflow: (workflow: Workflow) => void;
  
  // Node management
  addNode: (node: WorkflowNode) => void;
  updateNode: (id: string, data: Partial<WorkflowNode>) => void;
  deleteNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  
  // Edge management
  addEdge: (edge: WorkflowEdge) => void;
  deleteEdge: (id: string) => void;
  updateEdges: (edges: WorkflowEdge[]) => void;
  
  // Node position update
  updateNodePositions: (positions: Record<string, { x: number; y: number }>) => void;
  
  // Workflow operations
  exportWorkflow: () => Workflow | null;
  resetWorkflow: () => void;
}

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  workflow: null,
  selectedNodeId: null,

  initializeWorkflow: (name, description) => {
    set({
      workflow: {
        id: `workflow-${Date.now()}`,
        name,
        description,
        nodes: [],
        edges: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  },

  setWorkflow: (workflow) => {
    set({ workflow });
  },

  addNode: (node) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          nodes: [...state.workflow.nodes, node],
          updatedAt: new Date(),
        },
      };
    });
  },

  updateNode: (id, data) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          nodes: state.workflow.nodes.map((node) =>
            node.id === id ? { ...node, ...data } : node
          ),
          updatedAt: new Date(),
        },
      };
    });
  },

  deleteNode: (id) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          nodes: state.workflow.nodes.filter((node) => node.id !== id),
          edges: state.workflow.edges.filter(
            (edge) => edge.source !== id && edge.target !== id
          ),
          updatedAt: new Date(),
        },
        selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
      };
    });
  },

  selectNode: (id) => {
    set({ selectedNodeId: id });
  },

  addEdge: (edge) => {
    set((state) => {
      if (!state.workflow) return state;
      // Avoid duplicate edges
      const exists = state.workflow.edges.some(
        (e) => e.source === edge.source && e.target === edge.target && e.sourceHandle === edge.sourceHandle && e.targetHandle === edge.targetHandle
      );
      if (exists) return state;

      return {
        workflow: {
          ...state.workflow,
          edges: [...state.workflow.edges, edge],
          updatedAt: new Date(),
        },
      };
    });
  },

  deleteEdge: (id) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          edges: state.workflow.edges.filter((edge) => edge.id !== id),
          updatedAt: new Date(),
        },
      };
    });
  },

  updateEdges: (edges) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          edges,
          updatedAt: new Date(),
        },
      };
    });
  },

  updateNodePositions: (positions) => {
    set((state) => {
      if (!state.workflow) return state;
      return {
        workflow: {
          ...state.workflow,
          nodes: state.workflow.nodes.map((node) => {
            const pos = positions[node.id];
            return pos ? { ...node, position: pos } : node;
          }),
          updatedAt: new Date(),
        },
      };
    });
  },

  exportWorkflow: () => {
    const state = get();
    return state.workflow;
  },

  resetWorkflow: () => {
    set({
      workflow: null,
      selectedNodeId: null,
    });
  },
}));

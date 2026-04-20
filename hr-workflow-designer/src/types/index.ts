import type { Node, Edge } from '@xyflow/react';

export type NodeType = 'start' | 'approval' | 'notification' | 'parallel' | 'end' | 'task';

export interface WorkflowNode extends Node {
  type: NodeType;
  data: {
    label: string;
    nodeType: NodeType;
    description?: string;
    assignee?: string;
    conditions?: string[];
    properties?: Record<string, unknown>;
  };
}

export interface WorkflowEdge extends Edge {
  data?: {
    label?: string;
    condition?: string;
  };
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NodeConfig {
  type: NodeType;
  label: string;
  description?: string;
  color: string;
  icon: string;
}

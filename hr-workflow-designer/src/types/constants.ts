import type { NodeConfig } from './index';

export const NODE_CONFIGS: Record<string, NodeConfig> = {
  start: {
    type: 'start',
    label: 'Start',
    description: 'Begin workflow process',
    color: '#10b981',
    icon: 'Play',
  },
  end: {
    type: 'end',
    label: 'End',
    description: 'End workflow process',
    color: '#ef4444',
    icon: 'Square',
  },
  task: {
    type: 'task',
    label: 'Task',
    description: 'Execute a task',
    color: '#3b82f6',
    icon: 'CheckSquare',
  },
  approval: {
    type: 'approval',
    label: 'Approval',
    description: 'Requires manual approval',
    color: '#f59e0b',
    icon: 'CheckCircle',
  },
  notification: {
    type: 'notification',
    label: 'Notification',
    description: 'Send notification to user',
    color: '#8b5cf6',
    icon: 'Bell',
  },
  parallel: {
    type: 'parallel',
    label: 'Parallel',
    description: 'Execute tasks in parallel',
    color: '#06b6d4',
    icon: 'GitBranch',
  },
};

export const DRAG_TYPES = {
  NODE: 'workflow-node',
};

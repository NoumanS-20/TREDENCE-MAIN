import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { useWorkflowStore } from '../store/workflowStore';
import * as Icons from 'lucide-react';

export default function WorkflowNode(props: NodeProps) {
  const { data, id } = props;
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const isNodeSelected = selectedNodeId === id;

  const nodeType = (data as Record<string, unknown>).nodeType as string;
  const label = (data as Record<string, unknown>).label as string;
  const description = (data as Record<string, unknown>).description as string | undefined;
  
  const IconComponent = Icons[nodeType?.charAt(0).toUpperCase() + nodeType?.slice(1) as keyof typeof Icons] as React.ComponentType<any> || Icons.Square;

  const getNodeColor = () => {
    switch (nodeType) {
      case 'start':
        return 'bg-green-100 border-green-500';
      case 'end':
        return 'bg-red-100 border-red-500';
      case 'approval':
        return 'bg-amber-100 border-amber-500';
      case 'notification':
        return 'bg-purple-100 border-purple-500';
      case 'parallel':
        return 'bg-cyan-100 border-cyan-500';
      case 'task':
        return 'bg-blue-100 border-blue-500';
      default:
        return 'bg-gray-100 border-gray-500';
    }
  };

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 shadow-lg transition-all hover:shadow-xl hover:scale-105 active:scale-95 backdrop-blur-sm ${
        isNodeSelected ? 'ring-2 ring-offset-2 ring-blue-500 shadow-2xl scale-105' : ''
      } ${getNodeColor()}`}
    >
      <Handle type="target" position={Position.Top} />

      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-white/50">
          <IconComponent size={18} className="font-bold" />
        </div>
        <div className="font-semibold text-sm text-gray-900">{label}</div>
      </div>

      {description && (
        <div className="text-xs text-gray-700 mt-2 font-medium">{description}</div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

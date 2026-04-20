import React from 'react';
import * as Icons from 'lucide-react';
import { NODE_CONFIGS, DRAG_TYPES } from '../types/constants';
import type { NodeType } from '../types';

export default function NodePanel() {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, nodeType: NodeType) => {
    const nodeConfig = NODE_CONFIGS[nodeType];
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData(
      DRAG_TYPES.NODE,
      JSON.stringify(nodeConfig)
    );
  };

  const getIcon = (iconName: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons] as React.ComponentType<any>;
    return IconComponent ? <IconComponent size={20} /> : <Icons.Square size={20} />;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-5 overflow-y-auto shadow-lg">
      <h2 className="text-lg font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Node Types</h2>
      <p className="text-xs text-gray-500 mb-5 font-medium">Drag nodes to canvas</p>

      <div className="space-y-3">
        {Object.entries(NODE_CONFIGS).map(([key, config]) => (
          <div
            key={key}
            draggable
            onDragStart={(e) => handleDragStart(e, config.type)}
            className={`p-3 rounded-xl cursor-move transition-all hover:shadow-lg hover:scale-105 active:scale-95 border-2 group`}
            style={{
              backgroundColor: `${config.color}15`,
              borderColor: config.color,
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="p-2 rounded-lg transition-all group-hover:scale-110" 
                style={{ backgroundColor: `${config.color}30`, color: config.color }}
              >
                {getIcon(config.icon)}
              </div>
              <span className="font-semibold text-sm text-gray-800 group-hover:text-gray-900">
                {config.label}
              </span>
            </div>
            <p className="text-xs text-gray-600 group-hover:text-gray-700">{config.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl shadow-sm">
        <p className="text-xs text-blue-900 font-medium">
          💡 <strong>Tip:</strong> Drag nodes to the canvas and connect them to create your workflow.
        </p>
      </div>
    </div>
  );
}

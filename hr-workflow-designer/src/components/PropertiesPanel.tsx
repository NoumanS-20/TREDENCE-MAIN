import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWorkflowStore } from '../store/workflowStore';
import { Trash2, X } from 'lucide-react';

const nodePropertiesSchema = z.object({
  label: z.string().min(1, 'Label is required'),
  description: z.string().optional(),
  assignee: z.string().optional(),
  conditions: z.string().optional(),
});

type NodePropertiesFormData = z.infer<typeof nodePropertiesSchema>;

export default function PropertiesPanel() {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const workflow = useWorkflowStore((state) => state.workflow);
  const updateNode = useWorkflowStore((state) => state.updateNode);
  const deleteNode = useWorkflowStore((state) => state.deleteNode);
  const selectNode = useWorkflowStore((state) => state.selectNode);

  const selectedNode = workflow?.nodes.find((n) => n.id === selectedNodeId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NodePropertiesFormData>({
    resolver: zodResolver(nodePropertiesSchema),
    defaultValues: {
      label: selectedNode?.data.label || '',
      description: selectedNode?.data.description || '',
      assignee: selectedNode?.data.assignee || '',
      conditions: selectedNode?.data.conditions?.join('\n') || '',
    },
  });

  React.useEffect(() => {
    if (selectedNode) {
      const nodeData = selectedNode.data as Record<string, unknown>;
      reset({
        label: (nodeData.label as string) || '',
        description: (nodeData.description as string) || '',
        assignee: (nodeData.assignee as string) || '',
        conditions: ((nodeData.conditions as string[])?.join('\n')) || '',
      });
    }
  }, [selectedNode, reset]);

  const onSubmit = (data: NodePropertiesFormData) => {
    if (selectedNodeId) {
      const nodeData = selectedNode?.data as Record<string, unknown>;
      updateNode(selectedNodeId, {
        data: {
          ...(nodeData as any),
          label: data.label,
          description: data.description,
          assignee: data.assignee,
          conditions: data.conditions ? data.conditions.split('\n').filter((c) => c.trim()) : [],
        },
      });
    }
  };

  const handleDelete = () => {
    if (selectedNodeId) {
      deleteNode(selectedNodeId);
      selectNode(null);
    }
  };

  if (!selectedNode) {
    return (
      <div className="w-72 bg-white border-l border-gray-200 p-6 flex items-center justify-center">
        <p className="text-gray-500 text-center">Select a node to view and edit properties</p>
      </div>
    );
  }

  return (
    <div className="w-72 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Node Properties</h2>
        <button
          onClick={() => selectNode(null)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X size={20} className="text-gray-500" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Label
          </label>
          <input
            {...register('label')}
            type="text"
            placeholder="Node label"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          {errors.label && (
            <p className="text-xs text-red-500 mt-1">{errors.label.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Description
          </label>
          <textarea
            {...register('description')}
            placeholder="Node description"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Assignee
          </label>
          <input
            {...register('assignee')}
            type="text"
            placeholder="Who should handle this?"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Conditions (one per line)
          </label>
          <textarea
            {...register('conditions')}
            placeholder="Enter conditions"
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-xs"
          />
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Save Changes
          </button>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          className="w-full px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors font-semibold flex items-center justify-center gap-2"
        >
          <Trash2 size={18} />
          Delete Node
        </button>
      </form>

      <div className="mt-6 p-3 bg-gray-100 rounded-lg">
        <p className="text-xs text-gray-600">
          <strong>Node ID:</strong> {selectedNode.id}
        </p>
        <p className="text-xs text-gray-600 mt-1">
          <strong>Type:</strong> {String((selectedNode.data as Record<string, unknown>).nodeType)}
        </p>
      </div>
    </div>
  );
}

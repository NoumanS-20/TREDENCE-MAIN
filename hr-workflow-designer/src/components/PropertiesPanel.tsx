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
      <div className="w-72 bg-white border-l border-gray-200 p-6 flex items-center justify-center shadow-lg">
        <p className="text-gray-500 text-center font-medium">Select a node to view and edit properties</p>
      </div>
    );
  }

  return (
    <div className="w-72 bg-white border-l border-gray-200 p-5 overflow-y-auto shadow-lg">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Node Properties</h2>
        <button
          onClick={() => selectNode(null)}
          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} className="text-gray-500 hover:text-gray-700" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Label
          </label>
          <input
            {...register('label')}
            type="text"
            placeholder="Node label"
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none transition-all hover:border-gray-300"
          />
          {errors.label && (
            <p className="text-xs text-red-500 mt-1 font-medium">{errors.label.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            {...register('description')}
            placeholder="Node description"
            rows={3}
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none resize-none transition-all hover:border-gray-300"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Assignee
          </label>
          <input
            {...register('assignee')}
            type="text"
            placeholder="Who should handle this?"
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none transition-all hover:border-gray-300"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Conditions (one per line)
          </label>
          <textarea
            {...register('conditions')}
            placeholder="Enter conditions"
            rows={4}
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none resize-none font-mono text-xs transition-all hover:border-gray-300"
          />
        </div>

        <div className="pt-5 border-t-2 border-gray-100">
          <button
            type="submit"
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Save Changes
          </button>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2 mt-2"
        >
          <Trash2 size={18} />
          Delete Node
        </button>
      </form>

      <div className="mt-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 shadow-sm">
        <p className="text-xs text-gray-700 font-mono font-semibold">
          <strong>ID:</strong> {selectedNode.id.slice(0, 8)}...
        </p>
        <p className="text-xs text-gray-700 font-semibold mt-2 capitalize">
          <strong>Type:</strong> {String((selectedNode.data as Record<string, unknown>).nodeType)}
        </p>
      </div>
    </div>
  );
}

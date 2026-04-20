import React, { useState } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { AlertCircle } from 'lucide-react';

export default function WelcomeDialog() {
  const [workflowName, setWorkflowName] = useState('');
  const [workflowDescription, setWorkflowDescription] = useState('');
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});

  const initializeWorkflow = useWorkflowStore((state) => state.initializeWorkflow);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!workflowName.trim()) {
      newErrors.name = 'Workflow name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    initializeWorkflow(workflowName, workflowDescription);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 mb-3">
            HR Workflow Designer
          </h1>
          <p className="text-gray-600 font-medium font-medium">
            Create and manage HR workflows with ease
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Workflow Name
            </label>
            <input
              type="text"
              value={workflowName}
              onChange={(e) => {
                setWorkflowName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="e.g., Employee Onboarding"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none transition-all hover:border-gray-3002 outline-none transition-all hover:border-gray-300"
            />
            {errors.name && (
              <p className="flex items-center gap-1 text-red-600 text-sm mt-1">
                <AlertCircle size={16} />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description (optional)
            </label>
            <textarea
              value={workflowDescription}
              onChange={(e) => setWorkflowDescription(e.target.value)}
              placeholder="Describe what this workflow does..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-300 focus:border-2 outline-none resize-none transition-all hover:border-gray-300ne resize-none transition-all hover:border-gray-300"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white rounded-lg hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5tion-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Create Workflow
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>💡 Quick Tip:</strong> You can import existing workflows or create new ones using the toolbar.
          </p>
        </div>
      </div>
    </div>
  );
}

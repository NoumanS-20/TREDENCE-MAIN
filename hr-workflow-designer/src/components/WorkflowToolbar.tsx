import React, { useState } from 'react';
import { Save, Download, Upload, Plus, Settings } from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';

interface WorkflowToolbarProps {
  onShowSettings?: () => void;
}

export default function WorkflowToolbar({ onShowSettings }: WorkflowToolbarProps) {
  const workflow = useWorkflowStore((state) => state.workflow);
  const initializeWorkflow = useWorkflowStore((state) => state.initializeWorkflow);
  const [, setWorkflowName] = useState(workflow?.name || 'New Workflow');

  const handleExport = () => {
    if (!workflow) return;

    const dataStr = JSON.stringify(workflow, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${workflow.name || 'workflow'}-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        useWorkflowStore.setState({
          workflow: {
            ...imported,
            updatedAt: new Date(),
          },
        });
      } catch (error) {
        alert('Invalid workflow file');
      }
    };
    reader.readAsText(file);
  };

  const handleNewWorkflow = () => {
    const name = prompt('Enter workflow name:', 'New Workflow');
    if (name) {
      initializeWorkflow(name, '');
      setWorkflowName(name);
    }
  };

  const handleSave = () => {
    if (workflow) {
      // In a real app, this would save to a backend
      alert(`Workflow "${workflow.name}" saved successfully!`);
    }
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white px-6 py-5 shadow-2xl border-b border-blue-800/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">HR Workflow Designer</h1>
          {workflow && (
            <p className="text-blue-200 text-sm mt-1 font-medium">
              {workflow.name} • Updated: {new Date(workflow.updatedAt).toLocaleString()}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNewWorkflow}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all font-semibold border border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl"
            title="Create new workflow"
          >
            <Plus size={18} />
            New
          </button>

          <button
            onClick={handleSave}
            disabled={!workflow}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg transition-all font-semibold disabled:opacity-40 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            title="Save workflow"
          >
            <Save size={18} />
            Save
          </button>

          <button
            onClick={handleExport}
            disabled={!workflow}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg transition-all font-semibold disabled:opacity-40 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            title="Export workflow as JSON"
          >
            <Download size={18} />
            Export
          </button>

          <label className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 rounded-lg transition-all font-semibold cursor-pointer shadow-lg hover:shadow-xl">
            <Upload size={18} />
            Import
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>

          <button
            onClick={onShowSettings}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all font-semibold border border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl"
            title="Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

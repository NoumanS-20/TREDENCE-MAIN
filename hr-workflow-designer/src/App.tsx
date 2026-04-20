import { useState } from 'react'
import { useWorkflowStore } from './store/workflowStore'
import {
  WorkflowEditor,
  NodePanel,
  PropertiesPanel,
  WorkflowToolbar,
  WelcomeDialog,
} from './components'
import './App.css'

function App() {
  const workflow = useWorkflowStore((state) => state.workflow)
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <WorkflowToolbar onShowSettings={() => setShowSettings(!showSettings)} />

      {!workflow ? (
        <WelcomeDialog />
      ) : (
        <div className="flex flex-1 overflow-hidden bg-gradient-to-br from-slate-50 to-gray-100">
          <NodePanel />
          <div className="flex-1 bg-white dark:bg-slate-700 shadow-inner">
            <WorkflowEditor />
          </div>
          <PropertiesPanel />
        </div>
      )}

      {showSettings && workflow && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 border border-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Workflow Info</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-gray-700">Name</p>
                <p className="text-gray-600">{workflow.name}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">Description</p>
                <p className="text-gray-600">{workflow.description || 'No description'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">Nodes</p>
                <p className="text-gray-600">{workflow.nodes.length}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">Connections</p>
                <p className="text-gray-600">{workflow.edges.length}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">Last Updated</p>
                <p className="text-gray-600">
                  {new Date(workflow.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSettings(false)}
              className="mt-6 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all font-semibold shadow-lg hover:shadow-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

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
    <div className="flex flex-col h-screen bg-gray-100">
      <WorkflowToolbar onShowSettings={() => setShowSettings(!showSettings)} />

      {!workflow ? (
        <WelcomeDialog />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <NodePanel />
          <div className="flex-1 bg-gray-50">
            <WorkflowEditor />
          </div>
          <PropertiesPanel />
        </div>
      )}

      {showSettings && workflow && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Workflow Info</h2>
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
              className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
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

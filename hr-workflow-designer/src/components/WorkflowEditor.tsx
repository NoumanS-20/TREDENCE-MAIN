import React, { useCallback, useRef, useState } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, addEdge as xyAddEdge } from '@xyflow/react';
import type { Node, Edge, Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useWorkflowStore } from '../store/workflowStore';
import type { WorkflowNode as WorkflowNodeType, WorkflowEdge as WorkflowEdgeType } from '../types';
import WorkflowNode from './WorkflowNode';
import { DRAG_TYPES } from '../types/constants';

const nodeTypes = {
  workflow: WorkflowNode,
};

export default function WorkflowEditor() {
  const workflow = useWorkflowStore((state) => state.workflow);
  const addNode = useWorkflowStore((state) => state.addNode);
  const addEdge = useWorkflowStore((state) => state.addEdge);
  const deleteNode = useWorkflowStore((state) => state.deleteNode);
  const deleteEdge = useWorkflowStore((state) => state.deleteEdge);
  const selectNode = useWorkflowStore((state) => state.selectNode);

  const [nodes, setNodes, onNodesChange] = useNodesState(workflow?.nodes || []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflow?.edges || []);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  // Update nodes and edges when workflow changes
  React.useEffect(() => {
    if (workflow) {
      setNodes(workflow.nodes as any);
      setEdges(workflow.edges as any);
    }
  }, [workflow?.nodes, workflow?.edges, setNodes, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!workflow) return;

      const edge: WorkflowEdgeType = {
        id: `edge-${Date.now()}`,
        source: connection.source || '',
        target: connection.target || '',
        sourceHandle: connection.sourceHandle || '',
        targetHandle: connection.targetHandle || '',
      };

      addEdge(edge);
      setEdges((eds) => xyAddEdge(connection, eds as Edge[]));
    },
    [workflow, addEdge, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      if (!workflow || !reactFlowInstance) return;

      const data = event.dataTransfer.getData(DRAG_TYPES.NODE);
      if (!data) return;

      try {
        const nodeType = JSON.parse(data);
        const position = reactFlowInstance.screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });

        const newNode: Node = {
          id: `node-${Date.now()}`,
          type: 'workflow',
          position,
          data: {
            label: nodeType.label,
            nodeType: nodeType.type,
            description: nodeType.description,
          },
        };

        addNode(newNode as WorkflowNodeType);
        setNodes((nds) => [...nds, newNode] as any);
      } catch (error) {
        console.error('Error parsing dragged node:', error);
      }
    },
    [workflow, reactFlowInstance, addNode, setNodes]
  );

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  const handlePaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  const handleNodesDelete = useCallback(
    (nodesToDelete: Node[]) => {
      nodesToDelete.forEach((node) => {
        deleteNode(node.id);
      });
    },
    [deleteNode]
  );

  const handleEdgesDelete = useCallback(
    (edgesToDelete: Edge[]) => {
      edgesToDelete.forEach((edge) => {
        deleteEdge(edge.id);
      });
    },
    [deleteEdge]
  );

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onNodesDelete={handleNodesDelete}
        onEdgesDelete={handleEdgesDelete}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

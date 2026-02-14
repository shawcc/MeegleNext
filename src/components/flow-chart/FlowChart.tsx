import React, { useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useProjectStore } from '../../stores/projectStore';
import { useNavigate } from 'react-router-dom';
import { AppNode, NodeStatus } from '../../types';

interface FlowChartProps {
  nodes?: AppNode[];
  edges?: Edge[];
  readOnly?: boolean;
}

const statusColors: Record<NodeStatus, string> = {
  pending: '#94a3b8', // slate-400
  running: '#3b82f6', // blue-500
  completed: '#10b981', // green-500
  rejected: '#ef4444', // red-500
  error: '#ef4444',    // red-500
};

const FlowChart: React.FC<FlowChartProps> = ({ nodes: initialNodes, edges: initialEdges, readOnly = false }) => {
  const { currentProject } = useProjectStore();
  const navigate = useNavigate();
  
  // Use props or store data
  const nodesSource = initialNodes || currentProject?.nodes || [];
  const edgesSource = initialEdges || currentProject?.edges || [];

  // Map nodes to add styles based on status
  const styledNodes = nodesSource.map(node => ({
    ...node,
    style: {
      ...node.style,
      background: '#fff',
      border: `2px solid ${statusColors[node.data.status] || '#94a3b8'}`,
      borderRadius: '8px',
      padding: '10px',
      width: 180,
    }
  }));

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (!readOnly && currentProject) {
      navigate(`/project/${currentProject.id}/node/${node.id}`);
    }
  }, [readOnly, currentProject, navigate]);

  return (
    <div className="w-full h-full min-h-[500px] bg-slate-50 rounded-lg border border-slate-200 overflow-hidden">
      <ReactFlow
        nodes={styledNodes}
        edges={edgesSource}
        onNodeClick={onNodeClick}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#e2e8f0" gap={16} />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            return statusColors[node.data.status as NodeStatus] || '#94a3b8';
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default FlowChart;

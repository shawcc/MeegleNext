import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NodeExecution from '../components/node-execution/NodeExecution';
import { useProjectStore } from '../stores/projectStore';

const NodeExecutionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { setCurrentProject } = useProjectStore();

  useEffect(() => {
    if (id) {
      setCurrentProject(id);
    }
  }, [id, setCurrentProject]);

  return (
    <div className="container mx-auto max-w-5xl py-6">
      <NodeExecution />
    </div>
  );
};

export default NodeExecutionPage;

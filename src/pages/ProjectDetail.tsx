import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import FlowChart from '../components/flow-chart/FlowChart';
import { useProjectStore } from '../stores/projectStore';
import { Button } from '../components/ui/button';
import { ArrowLeft, Play } from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCurrentProject, currentProject } = useProjectStore();

  useEffect(() => {
    if (id) {
      setCurrentProject(id);
    }
  }, [id, setCurrentProject]);

  if (!currentProject) {
    return <div>Project not found</div>;
  }

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
      <div className="flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{currentProject.name}</h1>
            <p className="text-slate-500 text-sm">{currentProject.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
             {currentProject.status}
           </span>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden relative">
        <FlowChart />
        <div className="absolute top-4 right-4 bg-white/90 p-3 rounded-lg border border-slate-200 shadow-sm text-xs text-slate-500 max-w-xs backdrop-blur-sm">
          <p className="font-medium text-slate-900 mb-1">提示：</p>
          <p>点击流程图中的节点可以进入执行详情页面，查看AI执行进度并进行人工确认。</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;

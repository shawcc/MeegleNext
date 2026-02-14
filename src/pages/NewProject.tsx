import React, { useEffect, useState } from 'react';
import AIChat from '../components/ai-chat/AIChat';
import FlowChart from '../components/flow-chart/FlowChart';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useProjectStore } from '../stores/projectStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

const NewProject: React.FC = () => {
  const { createProject, currentProject } = useProjectStore();
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);

  // Initialize a draft project on mount
  useEffect(() => {
    createProject('未命名项目', '通过AI对话生成的项目流程');
  }, []); // Run once on mount

  const handleSave = () => {
    if (currentProject) {
      // Navigate to project detail view
      navigate(`/project/${currentProject.id}`);
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
      <div className="flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">新建项目流程</h1>
            <p className="text-slate-500 text-sm">与AI对话来定义您的项目流程</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={!currentProject?.nodes.length} className="bg-blue-600 hover:bg-blue-700">
          <Save className="mr-2" size={16} />
          保存并创建
        </Button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Left: AI Chat */}
        <div className="lg:col-span-1 h-full min-h-0">
          <AIChat />
        </div>

        {/* Right: Flow Chart Preview */}
        <div className="lg:col-span-2 h-full min-h-0 flex flex-col">
          <Card className="flex-1 flex flex-col overflow-hidden h-full">
            <div className="p-4 border-b border-slate-100 font-medium text-slate-700 bg-slate-50">
              流程预览
            </div>
            <div className="flex-1 bg-slate-50 relative">
              <FlowChart readOnly />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NewProject;

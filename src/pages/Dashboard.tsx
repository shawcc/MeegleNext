import React from 'react';
import ProjectList from '../components/project-list/ProjectList';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">项目列表</h1>
        <p className="text-slate-500 mt-1">管理和监控所有演示项目</p>
      </div>
      <ProjectList />
    </div>
  );
};

export default Dashboard;

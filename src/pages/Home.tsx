import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Activity, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ProjectList from '../components/project-list/ProjectList';
import { useProjectStore } from '../stores/projectStore';

const Home: React.FC = () => {
  const { projects } = useProjectStore();
  
  const stats = [
    { label: '总项目数', value: projects.length, icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: '进行中', value: projects.filter(p => p.status === 'running').length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: '已完成', value: projects.filter(p => p.status === 'completed').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">工作台</h1>
          <p className="text-slate-500 mt-1">欢迎回来，查看您的项目进展</p>
        </div>
        <Link 
          to="/project/new" 
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2"
        >
          <PlusCircle className="mr-2" size={16} />
          新建项目
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">最近项目</h2>
        <ProjectList />
      </div>
    </div>
  );
};

export default Home;

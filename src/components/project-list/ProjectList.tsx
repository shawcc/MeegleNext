import React from 'react';
import { useProjectStore } from '../../stores/projectStore';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { FileText, Clock, CheckCircle, AlertCircle, PlayCircle } from 'lucide-react';
import { ProjectStatus } from '../../types';

const ProjectList: React.FC = () => {
  const { projects } = useProjectStore();

  const getStatusBadge = (status: ProjectStatus) => {
    const styles = {
      draft: "bg-slate-100 text-slate-600",
      running: "bg-blue-100 text-blue-600",
      completed: "bg-green-100 text-green-600",
      failed: "bg-red-100 text-red-600",
    };
    
    const icons = {
      draft: FileText,
      running: PlayCircle,
      completed: CheckCircle,
      failed: AlertCircle,
    };

    const Icon = icons[status];

    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        <Icon size={14} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (projects.length === 0) {
    return (
      <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
        <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <FileText className="text-slate-400" />
        </div>
        <h3 className="text-lg font-medium text-slate-900">暂无项目</h3>
        <p className="text-slate-500 mt-1 mb-4">开始创建一个新的演示项目吧</p>
        <Link 
          to="/project/new" 
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2"
        >
          新建项目
        </Link>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>项目列表</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                  项目名称
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                  状态
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                  节点数
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                  创建时间
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b transition-colors hover:bg-slate-50/50 data-[state=selected]:bg-muted"
                >
                  <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0 font-medium">
                    {project.name}
                    <p className="text-xs text-slate-500 font-normal truncate max-w-[200px]">
                      {project.description}
                    </p>
                  </td>
                  <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                    {getStatusBadge(project.status)}
                  </td>
                  <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                    {project.nodes.length}
                  </td>
                  <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0 text-slate-500">
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                    <Link 
                      to={`/project/${project.id}`}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      查看详情
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectList;

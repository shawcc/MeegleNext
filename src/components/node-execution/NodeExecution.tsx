import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjectStore } from '../../stores/projectStore';
import { Button } from '../ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Play, CheckCircle, XCircle, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { NodeStatus } from '../../types';

const NodeExecution: React.FC = () => {
  const { id: projectId, nodeId } = useParams<{ id: string; nodeId: string }>();
  const navigate = useNavigate();
  const { currentProject, startNodeExecution, confirmNodeExecution } = useProjectStore();
  const [feedback, setFeedback] = useState('');

  const node = currentProject?.nodes.find(n => n.id === nodeId);
  
  if (!currentProject || !node) {
    return <div>Node not found</div>;
  }

  const status = node.data.status;
  const execution = node.data.execution;

  const handleStart = async () => {
    if (projectId && nodeId) {
      await startNodeExecution(projectId, nodeId);
    }
  };

  const handleConfirm = (approved: boolean) => {
    if (projectId && nodeId) {
      confirmNodeExecution(projectId, nodeId, approved, feedback);
      if (approved) {
        // Optional: navigate back or to next node
        // navigate(`/project/${projectId}`);
      }
    }
  };

  const getStatusBadge = (status: NodeStatus) => {
    const styles = {
      pending: "bg-slate-100 text-slate-600",
      running: "bg-blue-100 text-blue-600",
      completed: "bg-green-100 text-green-600",
      rejected: "bg-red-100 text-red-600",
      error: "bg-red-100 text-red-600",
    };
    
    const labels = {
      pending: "待执行",
      running: "执行中",
      completed: "已完成",
      rejected: "已驳回",
      error: "出错",
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(`/project/${projectId}`)}>
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            {node.data.label}
            {getStatusBadge(status)}
          </h2>
          <p className="text-slate-500">Agent Type: {node.data.agentType}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Execution Status & Output */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">执行输出</CardTitle>
            </CardHeader>
            <CardContent className="min-h-[300px]">
              {status === 'pending' && (
                <div className="flex flex-col items-center justify-center h-full py-12 text-slate-400">
                  <Play size={48} className="mb-4 opacity-50" />
                  <p>等待开始执行...</p>
                  <Button className="mt-4" onClick={handleStart}>
                    开始执行
                  </Button>
                </div>
              )}

              {status === 'running' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Loader2 className="animate-spin" />
                    <span>AI Agent 正在执行任务...</span>
                  </div>
                  <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm h-[200px] overflow-auto">
                    {">"} Initializing agent...<br/>
                    {">"} Loading context data...<br/>
                    {">"} Analyzing requirements...<br/>
                    <span className="animate-pulse">_</span>
                  </div>
                </div>
              )}

              {(status === 'completed' || status === 'rejected') && execution && (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 whitespace-pre-wrap font-mono text-sm">
                    {execution.result}
                  </div>
                  {execution.endedAt && (
                    <p className="text-xs text-slate-400 text-right">
                      执行结束时间: {new Date(execution.endedAt).toLocaleString()}
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Controls & Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">人工确认</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* If running, we simulate that it's just running, but in this demo 'running' node might have 'completed' execution waiting for approval 
                  Wait, my store logic sets node status to running but execution is completed? 
                  Ah, I need to check how I set it in store.
                  In startNodeExecution: 
                     status: 'running' 
                     execution: { status: 'completed' ... }
                  So if node is running and execution is completed, show approval buttons.
              */}
              
              {status === 'running' && execution?.status === 'completed' && (
                <>
                  <div className="p-3 bg-yellow-50 text-yellow-800 rounded-md text-sm flex gap-2">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p>AI已完成任务，请审核结果并确认。</p>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">反馈意见 (可选)</label>
                    <textarea 
                      className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      rows={3}
                      placeholder="输入反馈意见..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700" 
                      onClick={() => handleConfirm(true)}
                    >
                      <CheckCircle size={16} className="mr-2" />
                      通过
                    </Button>
                    <Button 
                      className="flex-1 bg-red-600 hover:bg-red-700" 
                      onClick={() => handleConfirm(false)}
                    >
                      <XCircle size={16} className="mr-2" />
                      驳回
                    </Button>
                  </div>
                </>
              )}

              {status === 'completed' && (
                <div className="text-center py-4 text-green-600">
                  <CheckCircle size={32} className="mx-auto mb-2" />
                  <p className="font-medium">节点已确认通过</p>
                </div>
              )}

              {status === 'rejected' && (
                <div className="text-center py-4 text-red-600">
                  <XCircle size={32} className="mx-auto mb-2" />
                  <p className="font-medium">节点已驳回</p>
                  <p className="text-sm text-slate-500 mt-2">反馈: {execution?.feedback}</p>
                  <Button className="mt-4" onClick={handleStart} variant="outline">
                    重新执行
                  </Button>
                </div>
              )}

              {status === 'pending' && (
                 <p className="text-sm text-slate-500 text-center">
                   请先开始执行任务
                 </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NodeExecution;

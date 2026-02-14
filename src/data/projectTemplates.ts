import { Project } from '../types';

export const projectTemplates: Partial<Project>[] = [
  {
    id: 'template-1',
    name: '内容创作流程',
    description: 'AI辅助的内容创作和审核流程',
    nodes: [
      {
        id: 'node-1',
        type: 'default',
        position: { x: 100, y: 100 },
        data: {
          label: '需求分析',
          type: 'analysis',
          status: 'pending',
          agentType: 'data_analyzer',
        },
      },
      {
        id: 'node-2',
        type: 'default',
        position: { x: 300, y: 100 },
        data: {
          label: '内容生成',
          type: 'generation',
          status: 'pending',
          agentType: 'content_writer',
        },
      },
      {
        id: 'node-3',
        type: 'default',
        position: { x: 500, y: 100 },
        data: {
          label: '质量审核',
          type: 'review',
          status: 'pending',
          agentType: 'code_reviewer',
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
      { id: 'e2-3', source: 'node-2', target: 'node-3', animated: true },
    ],
  },
  {
    id: 'template-2',
    name: '软件开发流程',
    description: '模拟软件需求分析、开发和测试流程',
    nodes: [
      {
        id: 'node-dev-1',
        type: 'default',
        position: { x: 100, y: 200 },
        data: {
          label: '需求澄清',
          type: 'analysis',
          status: 'pending',
          agentType: 'data_analyzer',
        },
      },
      {
        id: 'node-dev-2',
        type: 'default',
        position: { x: 300, y: 200 },
        data: {
          label: '代码实现',
          type: 'development',
          status: 'pending',
          agentType: 'content_writer', // Simulating code writing
        },
      },
      {
        id: 'node-dev-3',
        type: 'default',
        position: { x: 500, y: 200 },
        data: {
          label: '代码审查',
          type: 'review',
          status: 'pending',
          agentType: 'code_reviewer',
        },
      },
    ],
    edges: [
      { id: 'e-dev-1-2', source: 'node-dev-1', target: 'node-dev-2', animated: true },
      { id: 'e-dev-2-3', source: 'node-dev-2', target: 'node-dev-3', animated: true },
    ],
  },
];

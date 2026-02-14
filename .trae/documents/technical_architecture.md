## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端演示应用]
  B --> C[本地状态管理]
  B --> D[模拟数据文件]
  
  subgraph "前端演示层"
    B
    C
    D
  end
  
  subgraph "模拟功能"
    E[AI对话模拟]
    F[执行进度模拟]
    G[数据持久化模拟]
  end
  
  C --> E
  C --> F
  C --> G
```

## 2. 技术描述
- **前端**: React@18 + TailwindCSS@3 + Vite + ReactFlow
- **初始化工具**: vite-init
- **后端**: 无（纯前端演示）
- **数据库**: 无（使用本地状态和JSON文件模拟）
- **AI功能**: 模拟实现（setTimeout + 预设回复）
- **状态管理**: Zustand + React Context
- **UI组件库**: HeadlessUI + Radix UI
- **图表库**: ReactFlow（流程图） + Chart.js（统计图表）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页，演示项目列表和概览 |
| /project/new | 新建演示项目，模拟AI对话创建流程 |
| /project/:id | 演示项目详情，流程可视化 |
| /project/:id/node/:nodeId | 演示节点执行页面 |
| /dashboard | 演示项目监控面板 |

## 4. 模拟功能实现

### 4.1 AI对话模拟
```javascript
// 模拟AI回复函数
const simulateAIResponse = (userInput) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        "我理解您的项目需求，让我为您生成一个流程模板...",
        "基于您的描述，我建议按照以下步骤执行：",
        "好的，我已经为您创建了一个包含5个节点的流程。"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve(randomResponse);
    }, 1500 + Math.random() * 1000);
  });
};
```

### 4.2 执行进度模拟
```javascript
// 模拟节点执行进度
const simulateExecutionProgress = () => {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        clearInterval(interval);
        resolve({
          status: 'completed',
          result: 'AI执行完成，生成了预期结果',
          confidence: Math.random() * 0.3 + 0.7
        });
      }
    }, 500);
  });
};
```

## 5. 模拟数据结构

### 5.1 项目数据结构
```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'running' | 'completed' | 'failed';
  nodes: Node[];
  currentNodeId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Node {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'running' | 'completed' | 'rejected';
  agentType: 'content_writer' | 'code_reviewer' | 'design_evaluator' | 'data_analyzer';
  position: { x: number; y: number };
  config: Record<string, any>;
  execution?: Execution;
}

interface Execution {
  status: 'pending' | 'running' | 'completed' | 'rejected';
  progress: number;
  result?: string;
  confidence?: number;
  feedback?: string;
  startedAt?: Date;
  endedAt?: Date;
}
```

## 6. 模拟数据文件

### 6.1 预定义项目模板
```javascript
// src/data/projectTemplates.js
export const projectTemplates = [
  {
    id: 'template-1',
    name: '内容创作流程',
    description: 'AI辅助的内容创作和审核流程',
    nodes: [
      {
        id: 'node-1',
        name: '需求分析',
        type: 'analysis',
        agentType: 'data_analyzer',
        position: { x: 100, y: 100 }
      },
      {
        id: 'node-2', 
        name: '内容生成',
        type: 'generation',
        agentType: 'content_writer',
        position: { x: 300, y: 100 }
      },
      {
        id: 'node-3',
        name: '质量审核',
        type: 'review', 
        agentType: 'code_reviewer',
        position: { x: 500, y: 100 }
      }
    ]
  }
];
```

### 6.2 模拟AI回复库
```javascript
// src/data/aiResponses.js
export const aiResponses = {
  greetings: [
    "您好！我是AI项目助手，请描述您的项目需求。",
    "欢迎！请告诉我您想要创建什么样的项目流程。",
    "您好！我可以帮您创建项目管理流程，请开始描述您的需求。"
  ],
  
  templates: [
    "基于您的需求，我建议创建以下流程：1) 需求分析 2) 方案设计 3) 执行实施 4) 质量检查",
    "我理解您需要{projectType}类型的项目，让我为您生成相应的流程模板...",
    "好的！我将为您创建一个包含{nodeCount}个节点的标准流程。"
  ],
  
  executions: [
    "AI正在分析您的需求...",
    "正在生成最优方案...",
    "执行完成！请查看结果并提供反馈。"
  ]
};
```

## 7. 核心组件结构

### 7.1 状态管理架构
```javascript
// src/stores/projectStore.js
export const useProjectStore = create((set, get) => ({
  projects: [],
  currentProject: null,
  
  // 模拟创建项目
  createProject: async (name, description) => {
    const newProject = {
      id: `project-${Date.now()}`,
      name,
      description,
      status: 'draft',
      nodes: [],
      createdAt: new Date()
    };
    set(state => ({
      projects: [...state.projects, newProject],
      currentProject: newProject
    }));
  },
  
  // 模拟AI生成流程
  generateFlowWithAI: async (prompt) => {
    await simulateAIResponse(prompt);
    const template = getRandomTemplate();
    set(state => ({
      currentProject: {
        ...state.currentProject,
        nodes: template.nodes,
        status: 'running'
      }
    }));
  }
}));
```

### 7.2 主要组件结构
```
src/
├── components/
│   ├── ai-chat/          # AI对话组件
│   ├── flow-chart/       # ReactFlow流程图组件
│   ├── node-execution/   # 节点执行模拟组件
│   └── project-list/     # 项目列表组件
├── stores/               # Zustand状态管理
├── data/                 # 模拟数据文件
├── hooks/                # 自定义React Hooks
└── utils/                # 模拟函数和工具函数
```
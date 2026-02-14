import { aiResponses } from '../data/aiResponses';
import { Execution } from '../types';

export const simulateAIResponse = (userInput: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple logic to pick response type
      let responseList = aiResponses.greetings;
      if (userInput.length > 10) {
        responseList = aiResponses.templates;
      }
      
      const randomResponse = responseList[Math.floor(Math.random() * responseList.length)];
      resolve(randomResponse);
    }, 1500 + Math.random() * 1000);
  });
};

export const simulateExecutionProgress = (): Promise<Partial<Execution>> => {
  return new Promise((resolve) => {
    // In a real simulation we might yield progress updates, 
    // but here we just wait and return result
    setTimeout(() => {
      resolve({
        status: 'completed',
        result: 'AI执行完成，生成了预期结果。\n\n关键产出包括：\n1. 详细的需求分析文档\n2. 风险评估报告\n3. 资源规划建议',
        confidence: Math.random() * 0.2 + 0.8, // 0.8 - 1.0
        endedAt: new Date().toISOString(),
      });
    }, 3000 + Math.random() * 2000);
  });
};

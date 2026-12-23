export const profile = {
  name: 'Escapeeeeeeeee',
  headline: 'AI 应用与信息检索',
  introduction: '我喜欢把模型原理做成可以动手试的实验。最近，我在学习检索增强生成（RAG）和智能体开发。',
  about: '我习惯从一个小问题开始。两个人给同一部电影打了相同的分，背后的理由会一样吗？做毕业设计时，我试着把评分、评论和人之间的互动放进同一张图里，观察模型怎样处理这些差异。',
  learning: '现在我在学习 Python、FastAPI 和 SQL，也在探索如何让智能体检索资料，并把回答追溯到原文。',
  github: 'https://github.com/Escapeeeeeeeee',
  email: '',
  bilibili: '',
};
export const experiments = [
  { id: 'graph', title: '异构图构建', question: '哪些关系来自观测，哪些来自假设？', action: '分步建图' },
  { id: 'lab', title: '观点动力学', question: '两个人意见相近，就会连边吗？', action: '调节阈值' },
  { id: 'gnn', title: 'GNN 消息传递', question: '一条评论怎样经过两跳到达电影节点？', action: '追踪消息' },
  { id: 'paths', title: '路径注意力', question: '温度改变时，八条路径如何分配权重？', action: '调整温度' },
  { id: 'results', title: '预测误差', question: '平均误差相同，预测表现就一样吗？', action: '比较指标' },
];
export const statuses = {
  completed: '已完成', developing: '开发中', experimental: '实验中', archived: '已归档',
};

export const profile = {
  name: 'Escapeeeeeeeee',
  headline: '机器学习与软件工程',
  introduction: '我关注信息检索、自然语言处理和图学习。最近在做 PatentMind，一款能从专利比对结果回查原文的桌面工具。',
  about: '我喜欢把模型的判断过程做成可以检查的工具。在 PatentMind 中，可以从一条比对结果回到对应的权利要求。在电影口碑研究中，可以改变一条关系，观察它怎样影响图中的信息传递。',
  focus: '我也关注实验设计与软件测试。除了模型的预测表现，我会检查标签来自哪里、样本是否重复，以及系统在缺少必要信息时怎样回应。',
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

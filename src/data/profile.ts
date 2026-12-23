export const profile = {
  name: 'Escapeeeeeeeee',
  headline: '机器学习与软件工程',
  introduction: '我用图模型研究电影口碑，用语言模型分析中文社交文本。我关心预测背后的依据，也用交互可视化呈现模型的决策过程。',
  about: '我关注信息在人与系统之间如何传递。在电影口碑预测中，我研究一条影评沿哪些关系进入模型。在实时通信系统里，我处理消息如何到达不同客户端，以及连接中断后如何保持会话状态一致。',
  focus: '我的研究兴趣还包括信息检索与生成式 AI，尤其是如何让模型的回答能够追溯到具体的原始证据。',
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

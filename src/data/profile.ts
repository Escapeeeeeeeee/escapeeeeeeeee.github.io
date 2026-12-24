export const profile = {
  name: 'Escapeeeeeeeee',
  headline: 'AI 应用、智能体与机器学习',
  description: 'Escapeeeeeeeee 的个人技术作品集，收录 TicketFlow 电商售后工单系统、专利检索与智能分析 Agent、跨平台电影口碑预测、中文社交文本谣言识别和局域网加密通信系统。',
  motto: 'Stay curious. Think independently. Build what matters.',
  about: [
    '你好，我是 Escapeeeeeeeee，南京航空航天大学信息管理与信息系统专业 2026 届本科毕业生。我喜欢从现实问题出发，把一个模糊的想法逐渐做成能运行的系统，再用实验、数据和使用反馈检验自己的判断。',
    '我对模型如何做出判断很感兴趣。在本科毕业设计中，我将观点动力学与异质图神经网络结合起来，研究跨平台电影口碑预测与模型可解释性。开发专利分析智能体 PatentMind 时，我把同样的关注带到了检索和比对环节。读者可以沿着报告中的引用找到原文，亲自核实模型指出的差异。',
    '我用大语言模型、检索增强生成（RAG）和智能体工作流探索知识分析与业务自动化。在 TicketFlow 的电商售后场景里，我关注哪些工单值得让多个智能体协作，以及涉及退款时，怎样让每次操作都有明确的授权和可回查的记录。',
    '我希望通过人工智能拓展自己的能力边界，参与更多有探索价值的跨学科研究，做出真正能帮人解决问题的产品。',
  ],
  tags: ['Python', 'AI Agents', 'LLM', 'RAG', 'Deep Learning', 'Graph Neural Networks', 'Explainable AI', 'AI-Assisted Development'],
  github: 'https://github.com/Escapeeeeeeeee',
  email: '',
  bilibili: '',
};
export const experiments = [
  { id: 'graph', title: '异构图构建', question: '哪些关系来自观测，哪些来自假设？', action: '分步建图' },
  { id: 'lab', title: '观点动力学', question: '两个人意见相近，就会连边吗？', action: '调节阈值' },
  { id: 'gnn', title: 'GNN 消息传递', question: '一条评论怎样经过两跳到达电影节点？', action: '追踪消息' },
  { id: 'paths', title: '路径注意力', question: '温度改变时，八条路径如何分配权重？', action: '调整温度' },
];
export const statuses = {
  completed: '已完成', developing: '开发中', experimental: '实验中', archived: '已归档',
};

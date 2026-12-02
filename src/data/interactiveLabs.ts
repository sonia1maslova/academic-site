export const interactiveLabsHub = {
  hubUrl: 'https://sonia1maslova.github.io/interactive-labs/',
  repoUrl: 'https://github.com/sonia1maslova/interactive-labs',
} as const;

export const interactiveLabs = [
  {
    number: '01',
    id: 'mcmc',
    title: { en: 'Bayesian MCMC Atlas', zh: '贝叶斯 MCMC 采样器实验室' },
    description: {
      en: 'Trace a sampler through the posterior.',
      zh: '观察采样器如何探索后验分布。',
    },
    href: `${interactiveLabsHub.hubUrl}mcmc/`,
  },
  {
    number: '02',
    id: 'matrix',
    title: { en: 'Linear Algebra & Matrix Lab', zh: '矩阵与线性代数几何实验室' },
    description: {
      en: 'See how a matrix transforms space.',
      zh: '观察矩阵如何变换空间。',
    },
    href: `${interactiveLabsHub.hubUrl}matrix/`,
  },
  {
    number: '03',
    id: 'dependence',
    title: { en: 'Dependence & Pseudoreplication Atlas', zh: '非独立性与伪重复实验室' },
    description: {
      en: 'Which observations are independent?',
      zh: '判断哪些观测可以算作独立样本。',
    },
    href: `${interactiveLabsHub.hubUrl}dependence/`,
  },
  {
    number: '04',
    id: 'info-prior',
    title: { en: 'Information Theory & Prior Lab', zh: '信息论与贝叶斯先验沙盒' },
    description: {
      en: 'Explore how priors shape uncertainty.',
      zh: '探索先验分布如何影响不确定性。',
    },
    href: `${interactiveLabsHub.hubUrl}info-prior/`,
  },
  {
    number: '05',
    id: 'neural-signal',
    title: { en: 'Neural Signal & PAC/Granger Lab', zh: '神经信号处理与统计陷阱实验室' },
    description: {
      en: 'Spot pitfalls in PAC and Granger tests.',
      zh: '识别耦合与方向性分析中的陷阱。',
    },
    href: `${interactiveLabsHub.hubUrl}neural-signal/`,
  },
] as const;

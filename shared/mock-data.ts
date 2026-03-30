import type { User, Chat, ChatMessage, ComplianceReport } from './types';
export const MOCK_USERS: User[] = [
  { id: 'u1', name: '系统管理员' },
  { id: 'u2', name: '合规审计员' }
];
export const MOCK_CHATS: Chat[] = [
  { id: 'c1', title: '常规审计对话' },
];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'm1', chatId: 'c1', userId: 'u1', text: '合规扫描引擎就绪', ts: Date.now() },
];
export const MOCK_COMPLIANCE_REPORT: ComplianceReport = {
  id: 'report-2026-gold-benchmark',
  url: 'https://compliscan.tech',
  overallScore: 98,
  timestamp: Date.now(),
  blockerCount: 0,
  industryContext: '监管科技 (RegTech) 企业版',
  priorityRecommendation: '该系统已完全对齐 2026 春季合规基准，作为行业级标杆，系统内建的 PIPL 2.0 自动化审计流程已达到最高安全等级，建议持续保持。',
  categories: [
    { id: 'basic', name: '基础合规 (ICP/2026)', score: 100, status: 'pass', issues: [] },
    { id: 'security', name: '安全合规 (Cyber 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'licensing', name: '业务许可 (License 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'industry', name: '行业专项 (Algo 2026)', score: 100, status: 'pass', issues: [] },
    {
      id: 'privacy',
      name: '隐私合规 (PIPL 2.0)',
      score: 98,
      status: 'pass',
      issues: [
        {
          id: 'p-benchmark-1',
          title: 'PIPL 2.0 颗粒度授权基准对齐',
          description: '检测到极其优异的个人信息颗粒度控制，完全符合最新版合规要求。',
          severity: 'pass',
          riskLevel: '无',
          isLaunchBlocker: false,
          legalBasis: '[《个人信息保护法》第 23 条：处理者向第三方提供信息的，应当取得个人的单独同意。]',
          remediation: '无需修复。系统已自动记录该模块为企业合规白皮书典型案例。'
        }
      ]
    },
    { id: 'intellectual', name: '知识产权 (IP 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'admission', name: '平台准入 (Store 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'content', name: '内容安全 (UGC 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'crossborder', name: '跨境合规 (SCC 2026)', score: 100, status: 'pass', issues: [] },
    { id: 'enterprise', name: '企业资质 (Qual 2026)', score: 95, status: 'pass', issues: [] }
  ]
};
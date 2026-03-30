export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
/** 用户信息 */
export interface User {
  id: string;
  name: string;
}
/** 会话信息 */
export interface Chat {
  id: string;
  title: string;
}
/** 会话消息 */
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}
/** 合规状态 - 扩展为五级体系 */
export type ComplianceStatus = 'pass' | 'low' | 'medium' | 'high' | 'blocker';
/** 具体合规问题 - 增强深度字段 */
export interface ComplianceIssue {
  id: string;
  title: string;
  description: string;
  severity: ComplianceStatus;
  riskLevel: string; // 界面显示的汉字标签：低、中、高、阻塞
  isLaunchBlocker: boolean; // 是否属于上线必改项
  legalBasis: string; // 法律依据引用
  remediation: string;
}
/** 合规分类 */
export interface ComplianceCategory {
  id: string;
  name: string;
  score: number;
  status: ComplianceStatus;
  issues: ComplianceIssue[];
}
/** 完整合规报告 - 包含上线准备就绪度字段 */
export interface ComplianceReport {
  id: string;
  url: string;
  overallScore: number;
  categories: ComplianceCategory[];
  timestamp: number;
  blockerCount: number; // 上线必改项统计
  priorityRecommendation: string; // 专家优先级建议汇总
  industryContext: string; // 识别出的行业背景
}
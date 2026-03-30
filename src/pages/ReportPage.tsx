import React, { useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { ComplianceReport } from '@shared/types';
import { RadarChartHelper } from '@/components/RadarChartHelper';
import { CategoryCard } from '@/components/CategoryCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { generateReportPDF } from '@/lib/pdf-service';
import {
  AlertTriangle,
  ShieldCheck,
  Download,
  Rocket,
  Printer,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Info
} from 'lucide-react';
export function ReportPage() {
  const { id } = useParams();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const { data: report, isLoading, error } = useQuery({
    queryKey: ['report', id],
    queryFn: () => api<ComplianceReport>(`/api/reports/${id}`),
    retry: 1,
  });
  const handleDownloadPDF = async () => {
    if (!report || !reportRef.current || !id) return;
    setIsExporting(true);
    const toastId = toast.loading('正在生成权威合规审计报告 PDF...');
    try {
      await generateReportPDF(reportRef.current, id, report.url);
      toast.success('权威报告导出成功', { id: toastId });
    } catch (err) {
      console.error('PDF generation error:', err);
      toast.error('PDF 生成失败，请尝试系统打印', { id: toastId });
    } finally {
      setIsExporting(false);
    }
  };
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Skeleton className="h-40 w-full rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4"><Skeleton className="h-[400px] w-full rounded-lg" /></div>
          <div className="lg:col-span-8 space-y-4"><Skeleton className="h-[600px] w-full rounded-lg" /></div>
        </div>
      </div>
    );
  }
  if (error || !report) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">报告加载失败</h1>
        <Button asChild variant="outline"><Link to="/">返回首页</Link></Button>
      </div>
    );
  }
  // HARDENED LOGIC: Pass only if high score AND zero blockers
  const hasBlockers = (report.blockerCount ?? 0) > 0;
  const isPass = report.overallScore >= 80 && !hasBlockers;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-10 space-y-8" ref={reportRef}>
        {/* Breadcrumb & Top Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <Link to="/" className="hover:text-primary transition-colors">审计中心</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-900 font-bold">合规报告详情</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()} className="font-bold border-slate-300">
              <Printer className="h-4 w-4 mr-2" /> 系统打印
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleDownloadPDF}
              disabled={isExporting}
              className="font-bold bg-primary shadow-sm"
            >
              {isExporting ? <span className="flex items-center gap-2"><Clock className="h-4 w-4 animate-spin" /> 生成中</span> : <span className="flex items-center gap-2"><Download className="h-4 w-4" /> 导出权威 PDF</span>}
            </Button>
          </div>
        </div>
        {/* Enterprise Summary Header */}
        <div className="bg-white border rounded-lg shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-4">
          <div className="p-8 lg:col-span-3 border-b lg:border-b-0 lg:border-r space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-bold px-3">2026 修订版标准</Badge>
              <Badge variant="outline" className="text-slate-500 font-bold bg-slate-50">{report.industryContext}</Badge>
              {hasBlockers && (
                <Badge variant="destructive" className="font-black animate-pulse">
                  存在 {report.blockerCount} 项风险阻塞项
                </Badge>
              )}
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 mb-2 flex items-center gap-3">
                <FileText className="h-6 w-6 text-primary" />
                合规审计摘要报告
              </h1>
              <p className="text-slate-500 font-medium flex items-center gap-2">
                <ExternalLink className="h-3.5 w-3.5" />
                审计对象: <span className="text-slate-800 font-mono text-sm">{report.url}</span>
              </p>
            </div>
            <div className={cn(
              "p-4 rounded border-l-4 font-medium text-sm leading-relaxed",
              isPass ? "bg-emerald-50 border-l-emerald-500 text-emerald-800" : "bg-rose-50 border-l-rose-500 text-rose-800"
            )}>
              <div className="flex items-start gap-3">
                {isPass ? <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" /> : <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />}
                <p>{report.priorityRecommendation}</p>
              </div>
            </div>
          </div>
          <div className="p-8 flex flex-col items-center justify-center bg-slate-50/50">
            <div className={cn(
              "text-7xl font-black tracking-tighter mb-1",
              isPass ? "text-emerald-500" : hasBlockers ? "text-rose-500" : "text-amber-500"
            )}>
              {report.overallScore}
            </div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">综合审计评分</div>
            <div className="mt-4 flex flex-col items-center gap-1">
               <Badge className={isPass ? "bg-emerald-500" : "bg-rose-500"}>
                 {isPass ? "建议准入" : "风险阻塞"}
               </Badge>
               <span className="text-[10px] text-slate-400 font-bold">2026 版合规基准</span>
            </div>
          </div>
        </div>
        {/* Audit Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
          {[
            { label: '扫描维度', value: '10', icon: ShieldCheck, color: 'text-primary' },
            { label: '合规通过', value: report.categories.filter(c => c.status === 'pass').length, icon: ShieldCheck, color: 'text-emerald-500' },
            { label: '阻塞项', value: report.blockerCount || '0', icon: ShieldAlert, color: hasBlockers ? 'text-rose-500' : 'text-slate-300' },
            { label: '法律引用', value: '32+', icon: Info, color: 'text-slate-500' },
          ].map((stat, i) => (
            <Card key={i} className="bg-white border shadow-none">
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={cn("h-5 w-5", stat.color)} />
                <div>
                  <div className="text-xl font-black leading-none">{stat.value}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mt-1">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {/* Detailed Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Card className="shadow-sm border border-slate-200 sticky top-24">
              <CardHeader className="bg-slate-50 border-b py-4">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  10 维度防御矩阵图
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="aspect-square">
                  <RadarChartHelper categories={report.categories ?? []} />
                </div>
                <div className="mt-4 p-4 bg-primary/5 rounded border border-primary/10 text-[11px] text-primary font-medium italic">
                  * 矩阵展示了该系统在 10 个核心合规域的防御深度，得分越高代表对 2026 监管要求的对齐度越高。
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">审计项深度分析</h2>
              <span className="text-xs text-slate-400 font-medium">基准版本: CompliScan 2026.04</span>
            </div>
            <div className="space-y-4">
              {report.categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { api } from '@/lib/api-client';
import type { ComplianceReport } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowRight, ShieldAlert, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
export function RecentScans() {
  const { data, isLoading } = useQuery({
    queryKey: ['recent-reports'],
    queryFn: () => api<{ items: ComplianceReport[] }>('/api/reports?limit=10'),
  });
  const reports = data?.items ?? [];
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded" />
        ))}
      </div>
    );
  }
  if (reports.length === 0) {
    return (
      <div className="text-center py-20 border rounded-lg bg-slate-50/50">
        <ShieldAlert className="h-10 w-10 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500 font-medium">暂无审计记录数据</p>
      </div>
    );
  }
  return (
    <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[400px] font-bold text-slate-700">审计目标 URL</TableHead>
            <TableHead className="font-bold text-slate-700">行业背景</TableHead>
            <TableHead className="font-bold text-slate-700">合规指数</TableHead>
            <TableHead className="font-bold text-slate-700">扫描时间</TableHead>
            <TableHead className="text-right font-bold text-slate-700">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id} className="group hover:bg-slate-50/80">
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-slate-100 rounded text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <FileText className="h-4 w-4" />
                  </div>
                  <span className="truncate max-w-[320px]">{report.url}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-sm text-slate-600">{report.industryContext || '通用服务'}</span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                    <div 
                      className={`h-full ${report.overallScore >= 80 ? 'bg-emerald-500' : report.overallScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
                      style={{ width: `${report.overallScore}%` }}
                    />
                  </div>
                  <span className={`font-bold text-xs ${report.overallScore >= 80 ? 'text-emerald-600' : report.overallScore >= 60 ? 'text-amber-600' : 'text-rose-600'}`}>
                    {report.overallScore}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-slate-500 text-xs">
                {formatDistanceToNow(report.timestamp, { addSuffix: true, locale: zhCN })}
              </TableCell>
              <TableCell className="text-right">
                <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 font-bold">
                  <Link to={`/report/${report.id}`}>
                    报告详情
                    <ArrowRight className="h-3 w-3 ml-1.5" />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
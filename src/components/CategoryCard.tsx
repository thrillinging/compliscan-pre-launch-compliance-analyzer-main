import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { ComplianceCategory } from '@shared/types';
import { CheckCircle2, AlertTriangle, ShieldAlert, Gavel, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';
interface CategoryCardProps {
  category: ComplianceCategory;
}
export function CategoryCard({ category }: CategoryCardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      case 'blocker': return <ShieldAlert className="h-4 w-4 text-rose-600" />;
      default: return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case 'pass': return '已通过';
      case 'low': return '轻微缺陷';
      case 'medium': return '常规风险';
      case 'high': return '严重违规';
      case 'blocker': return '上线阻塞';
      default: return status;
    }
  };
  if (!category) return null;
  const isBlocker = category.status === 'blocker';
  return (
    <Accordion type="single" collapsible defaultValue={category.status !== 'pass' ? category.id : undefined} className="w-full">
      <AccordionItem
        value={category.id}
        className={cn(
          "border bg-white rounded overflow-hidden shadow-sm transition-all mb-3",
          isBlocker ? "border-rose-200 ring-1 ring-rose-50" : "border-slate-200"
        )}
      >
        <AccordionTrigger className="hover:no-underline px-5 py-4 bg-slate-50/50 hover:bg-slate-50 group">
          <div className="flex flex-1 items-center justify-between text-left pr-4">
            <div className="flex items-center gap-3">
              {getStatusIcon(category.status)}
              <span className={cn(
                "font-bold transition-colors",
                isBlocker ? "text-rose-700" : "text-slate-800"
              )}>{category.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase hidden sm:inline">Index: {category.score}</span>
              <Badge variant="outline" className={cn(
                "font-bold text-[10px] px-2 py-0 border-2",
                category.status === 'pass' ? "text-emerald-600 border-emerald-100" : "text-rose-600 border-rose-100 bg-rose-50"
              )}>
                {getStatusText(category.status)}
              </Badge>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="p-0 border-t bg-white">
          {category.issues && category.issues.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {category.issues.map((issue) => (
                <div key={issue.id} className="p-6 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 flex items-center gap-2">
                        {issue.title}
                        {issue.isLaunchBlocker && (
                          <span className="text-[10px] bg-rose-600 text-white px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">
                            Critical Blocker
                          </span>
                        )}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl font-medium">{issue.description}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px] font-black shrink-0 bg-slate-100 text-slate-600">
                      等级: {issue.riskLevel}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded border-2 border-slate-100 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <Gavel className="h-3 w-3" /> 2026 法律依据/合规基准
                      </div>
                      <div className="text-xs text-slate-600 leading-relaxed font-bold italic print-text">
                        {issue.legalBasis}
                      </div>
                    </div>
                    <div className="bg-primary/5 p-4 rounded border-2 border-primary/10 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                        <Scale className="h-3 w-3" /> 资深合规官修复建议
                      </div>
                      <div className="text-xs text-slate-800 leading-relaxed font-black print-text">
                        {issue.remediation}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center border-t border-dashed bg-emerald-50/20">
              <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-black text-emerald-700">审计项完全符合 2026 标准</p>
              <p className="text-xs text-slate-400 mt-1 font-medium tracking-tight">
                经深度分析，该维度未发现任何违反监管合规要求的潜在风险
              </p>
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
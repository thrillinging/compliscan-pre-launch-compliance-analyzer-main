<script setup lang="ts">
import type { ComplianceCategory } from '@shared/types';
const props = defineProps<{
  category: ComplianceCategory;
}>();
const getStatusColor = (status: string) => {
  switch (status) {
    case 'pass': return '#19be6b';
    case 'blocker': return '#ed4014';
    case 'high': return '#ff9900';
    default: return '#2db7f5';
  }
};
</script>
<template>
  <Collapse simple accordion>
    <Panel :name="category.id">
      <div class="flex items-center justify-between w-full pr-8">
        <div class="flex items-center gap-3">
          <Icon v-if="category.status === 'pass'" type="md-checkmark-circle" class="text-emerald-500" size="18" />
          <Icon v-else-if="category.status === 'blocker'" type="md-nuclear" class="text-rose-600" size="18" />
          <Icon v-else type="md-alert" class="text-amber-500" size="18" />
          <span class="font-bold text-slate-800">{{ category.name }}</span>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-[10px] text-slate-400 font-bold uppercase hidden sm:inline">SCORE: {{ category.score }}</span>
          <Tag :color="category.status === 'pass' ? 'success' : 'error'" class="font-bold uppercase text-[10px]">
            {{ category.status === 'pass' ? '已通过' : '风险项' }}
          </Tag>
        </div>
      </div>
      <template #content>
        <div v-if="category.issues.length > 0" class="space-y-6 py-4">
          <div v-for="issue in category.issues" :key="issue.id" class="space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-bold text-slate-900 flex items-center gap-2">
                  {{ issue.title }}
                  <Tag v-if="issue.isLaunchBlocker" color="error" size="small">CRITICAL BLOCKER</Tag>
                </h4>
                <p class="text-sm text-slate-600 mt-1">{{ issue.description }}</p>
              </div>
              <Badge :text="`等级: ${issue.riskLevel}`" type="normal" />
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div class="bg-slate-50 p-4 rounded border border-slate-100">
                <div class="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <Icon type="md-hammer" size="12" /> 法律依据与合规基准
                </div>
                <p class="text-xs text-slate-600 leading-relaxed italic font-medium">{{ issue.legalBasis }}</p>
              </div>
              <div class="bg-blue-50/50 p-4 rounded border border-blue-100">
                <div class="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest mb-2">
                  <Icon type="md-paper" size="12" /> 合规官修复建议
                </div>
                <p class="text-xs text-slate-800 leading-relaxed font-bold">{{ issue.remediation }}</p>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="py-8 text-center text-slate-400">
          <Icon type="md-checkmark-circle-outline" class="mx-auto mb-2 opacity-20" size="40" />
          <p class="text-sm font-bold">此维度完全符合 2026 合规基准</p>
        </div>
      </template>
    </Panel>
  </Collapse>
</template>
<style scoped>
:deep(.ivu-collapse-header) {
  padding: 12px 16px !important;
  background-color: #fff !important;
}
:deep(.ivu-collapse-item-active > .ivu-collapse-header) {
  background-color: #f8f9fa !important;
}
</style>
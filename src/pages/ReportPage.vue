<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useReportStore } from '@/stores/reportStore';
import AppLayout from '@/components/layout/AppLayout.vue';
import RadarChart from '@/components/RadarChart.vue';
import CategoryCard from '@/components/CategoryCard.vue';
import { generateReportPDF } from '@/lib/pdf-service';
import { Message } from 'view-ui-plus';
const route = useRoute();
const store = useReportStore();
const reportElement = ref<HTMLElement | null>(null);
const isExporting = ref(false);
const report = computed(() => store.currentReport);
const handleExport = async () => {
  if (!report.value || !reportElement.value) return;
  isExporting.value = true;
  try {
    await generateReportPDF(reportElement.value, report.value.id, report.value.url);
    Message.success('报告导出成功');
  } catch (e) {
    Message.error('导出失败，请重试');
  } finally {
    isExporting.value = false;
  }
};
onMounted(async () => {
  await store.fetchReport(route.params.id as string);
});
</script>
<template>
  <AppLayout>
    <div v-if="report" ref="reportElement" class="space-y-8 animate-fade-in">
      <!-- Header -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div class="flex items-center gap-3 mb-2">
            <h1 class="text-3xl font-bold text-slate-900">{{ report.url }}</h1>
            <Badge :color="report.blockerCount > 0 ? 'error' : 'success'" :text="report.blockerCount > 0 ? '风险阻断' : '准入通过'" />
          </div>
          <p class="text-slate-500 font-medium flex items-center gap-2">
            <Icon type="md-information-circle" size="14" /> 审计时间: {{ new Date(report.timestamp).toLocaleString() }} | 行业领域: {{ report.industryContext }}
          </p>
        </div>
        <div class="flex gap-2">
          <Button icon="md-share" @click="Message.info('链接已复制到剪贴板')">分享报告</Button>
          <Button type="primary" :loading="isExporting" icon="md-download" @click="handleExport">导出 PDF</Button>
        </div>
      </div>
      <!-- Summary Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card class="bg-primary text-white">
          <Statistic title="总体合规得分" :value="report.overallScore" :precision="0" suffix="分" title-class="text-white/80" value-class="text-white font-black text-4xl" />
        </Card>
        <Card>
          <Statistic title="阻塞项统计" :value="report.blockerCount" value-class="text-rose-600 font-black">
            <template #prefix><Icon type="md-alert" class="inline mr-2 text-rose-600" size="20" /></template>
          </Statistic>
        </Card>
        <Card>
          <div class="flex flex-col h-full justify-center">
            <span class="text-slate-400 text-xs font-bold uppercase mb-2">专家组建议</span>
            <p class="text-sm font-bold text-slate-700 leading-tight">{{ report.priorityRecommendation }}</p>
          </div>
        </Card>
      </div>
      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Visualization -->
        <div class="lg:col-span-5">
          <Card title="合规对齐度模型" icon="md-analytics" class="h-full">
            <RadarChart :categories="report.categories" />
            <div class="mt-4 p-4 bg-slate-50 rounded text-xs text-slate-500 italic">
              * 基于 2026 春季合规基准，模型覆盖隐私、安全、经营、跨境等 10 大核心维度。
            </div>
          </Card>
        </div>
        <!-- Details -->
        <div class="lg:col-span-7 space-y-4">
          <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
            审计维度详情 ({{ report.categories.length }})
          </h3>
          <div v-for="cat in report.categories" :key="cat.id">
            <CategoryCard :category="cat" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="py-20 text-center">
      <Spin size="large" fix />
    </div>
  </AppLayout>
</template>
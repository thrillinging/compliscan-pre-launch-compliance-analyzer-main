<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useReportStore } from '@/stores/reportStore';
import AppLayout from '@/components/layout/AppLayout.vue';
import RecentScans from '@/components/RecentScans.vue';
import gsap from 'gsap';
const router = useRouter();
const store = useReportStore();
const urlInput = ref('');
const isScanning = ref(false);
const scanProgress = ref(0);
const scanStep = ref('正在初始化审计引擎...');
const steps = [
  '正在初始化审计引擎...',
  '正在探测站点拓扑结构...',
  '正在进行 2026 PIPL 隐私协议审计...',
  '正在进行国密标准安全扫描...',
  '正在核验 ICP 备案及资质信息...',
  '正在生成深度合规报告...'
];
const handleAnalyze = async () => {
  if (!urlInput.value || !urlInput.value.trim()) return;
  isScanning.value = true;
  scanProgress.value = 0;
  // Simulated animation steps
  let currentStepIdx = 0;
  const interval = setInterval(() => {
    if (currentStepIdx < steps.length - 1) {
      currentStepIdx++;
      scanStep.value = steps[currentStepIdx];
      scanProgress.value += 15;
    }
  }, 800);
  try {
    const report = await store.startScan(urlInput.value);
    scanProgress.value = 100;
    setTimeout(() => {
      clearInterval(interval);
      router.push(`/report/${report.id}`);
    }, 500);
  } catch (error) {
    clearInterval(interval);
    isScanning.value = false;
  }
};
onMounted(() => {
  store.fetchRecentScans();
  gsap.from('.hero-content', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' });
});
</script>
<template>
  <AppLayout>
    <div v-if="!isScanning" class="hero-content space-y-12 py-12 md:py-20 text-center">
      <div class="space-y-6">
        <Badge status="processing" text="2026 春季合规标准已上线" class="mb-4" />
        <h1 class="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
          您的产品是否具备 <br/><span class="text-primary">上线准入资格？</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
          CompliScan 利用独有的 10 维审计引擎，深度分析您的站点是否存在法律合规、安全风险或监管障碍。
        </p>
      </div>
      <div class="max-w-3xl mx-auto">
        <div class="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-lg shadow-xl border border-slate-200">
          <Input
            v-model="urlInput"
            size="large"
            placeholder="输入产品 URL (如: https://example.com)"
            class="flex-1 border-none shadow-none focus:ring-0"
            @keyup.enter="handleAnalyze"
          >
            <template #prefix>
              <Icon type="ios-search" size="20" class="text-slate-400" />
            </template>
          </Input>
          <Button
            type="primary"
            size="large"
            class="px-8 font-bold"
            :loading="store.isScanning"
            @click="handleAnalyze"
          >
            立即深度审计
          </Button>
        </div>
        <p class="text-xs text-slate-400 mt-4 flex items-center justify-center gap-2">
          <Icon type="md-lock" size="12" /> 数据传输通过国密标准加密，审计结果仅您可见
        </p>
      </div>
      <div class="pt-20">
        <Divider plain><span class="text-slate-400 text-xs font-bold uppercase tracking-widest">最近扫描记录</span></Divider>
        <RecentScans />
      </div>
    </div>
    <div v-else class="min-h-[500px] flex flex-col items-center justify-center space-y-8 animate-fade-in">
      <div class="relative">
        <div class="w-32 h-32 rounded-full border-4 border-slate-100 flex items-center justify-center">
          <Icon type="md-pulse" size="48" class="text-primary animate-pulse" />
        </div>
        <div class="absolute inset-0 w-32 h-32 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
      <div class="text-center space-y-4 max-w-md w-full">
        <h2 class="text-2xl font-bold text-slate-800">{{ scanStep }}</h2>
        <Progress :percent="scanProgress" status="active" />
        <div class="grid grid-cols-2 gap-4 pt-8">
          <div class="flex items-center gap-2 text-xs font-bold text-slate-400">
            <Icon type="md-options" size="14" /> 算力分配: 中国-上海
          </div>
          <div class="flex items-center gap-2 text-xs font-bold text-slate-400">
            <Icon type="md-globe" size="14" /> 探测引擎: V3.24
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
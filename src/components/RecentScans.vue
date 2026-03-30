<script setup lang="ts">
import { h } from 'vue';
import { useRouter } from 'vue-router';
import { useReportStore } from '@/stores/reportStore';
import { Badge, Button, Tag } from 'view-ui-plus';
const router = useRouter();
const store = useReportStore();
const columns = [
  {
    title: '目标 URL',
    key: 'url',
    minWidth: 200,
    render: (row: any) => h('span', { class: 'font-bold text-slate-700' }, row.row.url)
  },
  {
    title: '所属行业',
    key: 'industryContext',
    width: 150,
    render: (row: any) => h(Tag, { color: 'blue' }, () => row.row.industryContext)
  },
  {
    title: '合规评分',
    key: 'overallScore',
    width: 120,
    align: 'center',
    render: (row: any) => {
      const score = row.row.overallScore;
      let color = 'success';
      if (score < 60) color = 'error';
      else if (score < 80) color = 'warning';
      return h(Badge, { count: score, overflowCount: 100, type: color });
    }
  },
  {
    title: '扫描时间',
    key: 'timestamp',
    width: 180,
    render: (row: any) => new Date(row.row.timestamp).toLocaleDateString()
  },
  {
    title: '操作',
    key: 'action',
    width: 120,
    align: 'right',
    render: (row: any) => h(Button, {
      type: 'text',
      size: 'small',
      class: 'font-bold text-primary',
      onClick: () => router.push(`/report/${row.row.id}`)
    }, () => '查看报告')
  }
];
</script>
<template>
  <div class="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
    <Table :columns="columns" :data="store.recentScans" :loading="store.recentScans.length === 0" stripe />
  </div>
</template>
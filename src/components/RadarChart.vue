<script setup lang="ts">
import { computed } from 'vue';
import type { ComplianceCategory } from '@shared/types';
const props = defineProps<{
  categories: ComplianceCategory[];
}>();
const option = computed(() => {
  const data = props.categories.map(c => ({
    name: c.name.split(' ')[0],
    value: c.score,
    max: 100
  }));
  return {
    radar: {
      indicator: data.map(d => ({ name: d.name, max: 100 })),
      splitArea: {
        areaStyle: {
          color: ['#fff', '#f8f9fa']
        }
      },
      axisLine: {
        lineStyle: {
          color: '#e2e8f0'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#e2e8f0'
        }
      }
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: data.map(d => d.value),
            name: '合规对齐度',
            itemStyle: {
              color: '#2d8cf0'
            },
            areaStyle: {
              opacity: 0.1
            },
            lineStyle: {
              width: 3
            }
          }
        ]
      }
    ],
    tooltip: {
      trigger: 'item'
    }
  };
});
</script>
<template>
  <div class="w-full h-[400px]">
    <v-chart class="chart" :option="option" autoresize />
  </div>
</template>
<style scoped>
.chart {
  height: 400px;
}
</style>
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { ComplianceReport } from '@shared/types';
import { api } from '@/lib/api-client';
export const useReportStore = defineStore('report', () => {
  const currentReport = ref<ComplianceReport | null>(null);
  const isScanning = ref(false);
  const recentScans = ref<ComplianceReport[]>([]);
  const fetchReport = async (id: string) => {
    try {
      const data = await api<ComplianceReport>(`/api/reports/${id}`);
      currentReport.value = data;
      return data;
    } catch (error) {
      console.error('Failed to fetch report:', error);
      throw error;
    }
  };
  const fetchRecentScans = async () => {
    try {
      const data = await api<{ items: ComplianceReport[] }>('/api/reports');
      recentScans.value = data.items;
    } catch (error) {
      console.error('Failed to fetch recent scans:', error);
    }
  };
  const startScan = async (url: string) => {
    isScanning.value = true;
    try {
      const data = await api<ComplianceReport>('/api/reports', {
        method: 'POST',
        body: JSON.stringify({ url }),
      });
      currentReport.value = data;
      return data;
    } finally {
      isScanning.value = false;
    }
  };
  return {
    currentReport,
    isScanning,
    recentScans,
    fetchReport,
    fetchRecentScans,
    startScan,
  };
});
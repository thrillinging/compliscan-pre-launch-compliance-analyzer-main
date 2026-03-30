import { createApp } from 'vue';
import { createPinia } from 'pinia';
import ViewUIPlus from 'view-ui-plus';
import router from './router';
import App from './App.vue';
// Styles
import 'view-ui-plus/dist/styles/viewuiplus.css';
import './index.css';
// ECharts setup
import { use as initECharts } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { RadarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
// Use initECharts to avoid React Hook linter false positives with 'use'
initECharts([
  CanvasRenderer,
  RadarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
]);
const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);
app.use(ViewUIPlus);
app.component('VChart', VChart);
app.mount('#root');
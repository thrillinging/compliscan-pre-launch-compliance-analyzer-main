<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();
const goHome = () => router.push('/');
</script>
<template>
  <Layout class="min-h-screen bg-[#f8f9fa]">
    <Header class="bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-50">
      <div class="flex items-center gap-2 cursor-pointer" @click="goHome">
        <div class="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
          <Icon type="md-shield-checkmark" size="20" />
        </div>
        <span class="text-xl font-bold tracking-tight text-slate-800">CompliScan</span>
      </div>
      <div class="flex items-center gap-4">
        <Button icon="md-help-circle" type="text">帮助文档</Button>
        <Avatar icon="ios-person" />
      </div>
    </Header>
    <Content class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
      <slot />
    </Content>
    <Footer class="text-center text-slate-400 py-10 border-t border-slate-200 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <p class="font-bold text-slate-600 mb-2">CompliScan™ 2026 企业版合规审计引擎</p>
        <p class="text-xs">由 Cloudflare Durable Objects 驱动的高级监管科技平台</p>
        <div class="mt-4 flex justify-center gap-6 text-xs font-medium">
          <a href="#" class="hover:text-primary">服务条款</a>
          <a href="#" class="hover:text-primary">隐私政策</a>
          <a href="#" class="hover:text-primary">联系专家</a>
        </div>
      </div>
    </Footer>
  </Layout>
</template>
<style scoped>
:deep(.ivu-layout-header) {
  height: 64px;
  line-height: 64px;
}
</style>
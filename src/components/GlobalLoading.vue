<template>
  <!--
    🌀 GlobalLoading — 全屏加载遮罩组件
    
    通过 Teleport 挂载到 <body> 根节点，
    无论在哪个深层页面调用 showLoading()，它都会毫无阻碍地覆盖在全屏最顶层。
    绝不受任何父级 CSS overflow/z-index 的影响！
  -->
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="uiStore.loading.visible" class="global-loading-mask">
        <div class="loading-content">
          <v-progress-circular
            indeterminate
            color="white"
            size="56"
            width="5"
          />
          <p class="loading-text mt-5">{{ uiStore.loading.text }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useUiStore } from '@/stores/useUiStore'

defineOptions({ name: 'GlobalLoading' })

// 直接从全局 UI Store 读取 loading 状态
const uiStore = useUiStore()
</script>

<style scoped>
/* 全屏半透明遮罩，z-index 写极大确保压在所有之上 */
.global-loading-mask {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loading-text {
  color: white;
  font-size: 1rem;
  letter-spacing: 0.05em;
}

/* 平滑的淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

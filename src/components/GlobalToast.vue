<template>
  <!--
    🔔 GlobalToast — 全局轻提示（Snackbar）

    固定在屏幕底部中央，自动在 duration 毫秒后消失。
    支持 success / error / warning / info 四种视觉风格。
    调用 useUiStore().showToast({ message, type }) 即可，无需任何 HTML。
  -->
  <Teleport to="body">
    <v-snackbar
      v-model="uiStore.toast.visible"
      :color="colorMap[uiStore.toast.type]"
      :timeout="uiStore.toast.duration"
      location="bottom center"
      rounded="pill"
      min-width="280"
      elevation="8"
    >
      <!-- 左侧图标 + 文字 -->
      <div class="d-flex align-center gap-3">
        <v-icon :icon="iconMap[uiStore.toast.type]" />
        <span class="font-weight-medium">{{ uiStore.toast.message }}</span>
      </div>

      <!-- 右侧手动关闭按钮 -->
      <template v-slot:actions>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          @click="uiStore.hideToast()"
        />
      </template>
    </v-snackbar>
  </Teleport>
</template>

<script setup lang="ts">
import { useUiStore } from '@/stores/useUiStore'

defineOptions({ name: 'GlobalToast' })

const uiStore = useUiStore()

const iconMap = {
  success: 'mdi-check-circle-outline',
  error: 'mdi-close-circle-outline',
  warning: 'mdi-alert-outline',
  info: 'mdi-information-outline'
}

const colorMap = {
  success: 'success',
  error: 'error',
  warning: 'warning',
  info: 'primary'
}
</script>

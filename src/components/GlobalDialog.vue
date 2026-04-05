<template>
  <!--
    💬 GlobalDialog — 全局确认弹窗组件

    支持 info / warning / danger 三种风格。
    调用方通过 useUiStore().showDialog({ ... }) 传入配置，
    包括标题、正文、按钮文案、以及点击确认后要执行的 onConfirm 回调函数。
  -->
  <Teleport to="body">
    <v-dialog v-model="uiStore.dialog.visible" max-width="480" persistent>
      <v-card rounded="xl" class="pa-2">
        
        <!-- 顶部图标 + 标题 -->
        <v-card-item class="pt-6">
          <template v-slot:prepend>
            <!-- 根据 type 动态切换图标和颜色 -->
            <v-icon :icon="iconMap[uiStore.dialog.type]" :color="colorMap[uiStore.dialog.type]" size="x-large" />
          </template>
          <v-card-title class="text-h6 font-weight-black">
            {{ uiStore.dialog.title }}
          </v-card-title>
        </v-card-item>

        <!-- 正文内容 -->
        <v-card-text class="text-body-1 text-grey-darken-2 pb-4" style="line-height: 1.7;">
          {{ uiStore.dialog.message }}
        </v-card-text>

        <!-- 操作按钮 -->
        <v-card-actions class="justify-end pb-4 pr-4 gap-2">
          <v-btn
            variant="text"
            color="grey-darken-1"
            class="font-weight-bold"
            @click="uiStore.hideDialog()"
          >
            {{ uiStore.dialog.cancelText }}
          </v-btn>
          <v-btn
            variant="elevated"
            :color="colorMap[uiStore.dialog.type]"
            class="px-6 font-weight-bold rounded-lg"
            @click="handleConfirm"
          >
            {{ uiStore.dialog.confirmText }}
          </v-btn>
        </v-card-actions>

      </v-card>
    </v-dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { useUiStore } from '@/stores/useUiStore'

defineOptions({ name: 'GlobalDialog' })

const uiStore = useUiStore()

// 图标映射表
const iconMap = {
  info: 'mdi-information-outline',
  warning: 'mdi-alert-outline',
  danger: 'mdi-alert-circle-outline'
}

// 颜色映射表
const colorMap = {
  info: 'primary',
  warning: 'warning',
  danger: 'error'
}

async function handleConfirm() {
  // 先关闭弹窗
  uiStore.hideDialog()
  // 再执行调用方传进来的回调（支持异步，比如发起删除接口请求）
  if (uiStore.dialog.onConfirm) {
    await uiStore.dialog.onConfirm()
  }
}
</script>

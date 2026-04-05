/**
 * 🌍 useUiStore — 全局 UI 状态大管家
 *
 * 这个 Store 统一管理整个应用中所有弹窗/交互 UI 的状态。
 * 任何页面任何组件，只需 useUiStore() 拿到实例，
 * 一行代码即可呼出 Loading、Dialog、Toast，无需在页面里写任何 HTML。
 */
import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

export const useUiStore = defineStore('ui', () => {

  // ─────────────────────────────────────────
  // 1. 全屏 Loading（接口等待、页面初始化时使用）
  // ─────────────────────────────────────────
  const loading = reactive({
    visible: false,
    text: '加载中...'
  })

  function showLoading(text = '加载中...') {
    loading.text = text
    loading.visible = true
  }

  function hideLoading() {
    loading.visible = false
  }


  // ─────────────────────────────────────────
  // 2. Dialog 确认弹窗（删除确认、警告提示等）
  // ─────────────────────────────────────────
  const dialog = reactive({
    visible: false,
    title: '',
    message: '',
    confirmText: '确定',
    cancelText: '取消',
    type: 'info' as 'info' | 'warning' | 'danger',
    // 点击确定后执行的回调函数，支持异步
    onConfirm: null as (() => void | Promise<void>) | null
  })

  function showDialog(options: {
    title: string
    message: string
    type?: 'info' | 'warning' | 'danger'
    confirmText?: string
    cancelText?: string
    onConfirm?: () => void | Promise<void>
  }) {
    Object.assign(dialog, {
      visible: true,
      title: options.title,
      message: options.message,
      type: options.type ?? 'info',
      confirmText: options.confirmText ?? '确定',
      cancelText: options.cancelText ?? '取消',
      onConfirm: options.onConfirm ?? null
    })
  }

  function hideDialog() {
    dialog.visible = false
  }


  // ─────────────────────────────────────────
  // 3. Toast 轻提示（操作成功/失败的角落通知）
  // ─────────────────────────────────────────
  const toast = reactive({
    visible: false,
    message: '',
    type: 'success' as 'success' | 'error' | 'warning' | 'info',
    duration: 3000
  })

  let toastTimer: ReturnType<typeof setTimeout> | null = null

  function showToast(options: {
    message: string
    type?: 'success' | 'error' | 'warning' | 'info'
    duration?: number
  }) {
    // 如果上一个 Toast 还没消失，先清除倒计时
    if (toastTimer) clearTimeout(toastTimer)

    Object.assign(toast, {
      visible: true,
      message: options.message,
      type: options.type ?? 'success',
      duration: options.duration ?? 3000
    })

    // 到时间自动消失
    toastTimer = setTimeout(() => {
      toast.visible = false
    }, toast.duration)
  }

  function hideToast() {
    toast.visible = false
  }


  return {
    // Loading
    loading, showLoading, hideLoading,
    // Dialog
    dialog, showDialog, hideDialog,
    // Toast
    toast, showToast, hideToast,
  }
})

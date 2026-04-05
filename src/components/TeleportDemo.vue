<template>
  <v-container class="pa-8">

    <!-- 标题 -->
    <div class="mb-8">
      <h1 class="text-h4 font-weight-black text-grey-darken-4 mb-2">🚪 Teleport 传送门 — 实战演示</h1>
      <p class="text-body-1 text-grey-darken-1">
        点击下面两张卡片里的按钮，<strong>观察弹窗渲染的位置</strong>。
        两张卡片内部都有一个 <code>overflow: hidden</code> 的"CSS 笼子"（蓝色虚线框）。
      </p>
    </div>

    <v-row>

      <!-- ─────────────────────────────────────────────
           左侧：❌ 不用 Teleport
      ───────────────────────────────────────────── -->
      <v-col cols="12" md="6">
        <v-card class="rounded-xl elevation-4" style="overflow: visible;">

          <div class="pa-4 bg-red-darken-1 d-flex align-center">
            <v-icon icon="mdi-close-circle" color="white" class="mr-2" />
            <span class="text-white font-weight-bold">❌ 不用 Teleport（会被裁切）</span>
          </div>

          <div class="pa-5">
            <!-- 按钮在笼子外面，始终可见 -->
            <v-btn
              color="error"
              variant="flat"
              prepend-icon="mdi-alert"
              class="mb-4"
              @click="showBrokenDialog = true"
            >
              点我触发弹窗
            </v-btn>

            <!-- 
              这是"CSS 笼子"：overflow:hidden + 固定高度
              弹窗 DOM 会被困在这里，超出部分被裁切
            -->
            <div
              class="cage-box"
              style="overflow: hidden; height: 120px; border: 2px dashed #ef5350; border-radius: 8px; position: relative; background: #fff8f8;"
            >
              <p class="text-caption text-red pa-2 ma-0">
                ⚠️ CSS 笼子（overflow: hidden）<br>
                弹窗 DOM 被困在这里，超出部分被截断
              </p>

              <!--
                ❌ 弹窗直接写在 overflow:hidden 的容器内部，没有逃脱。
                它会从上方撑出来但立刻被父容器裁切，只能看到一点残影。
              -->
              <div v-if="showBrokenDialog" class="broken-popup">
                <p class="font-weight-bold mb-1 text-error">😱 我被裁切了！</p>
                <p class="text-body-2">我的 DOM 被困在 overflow:hidden 笼子里...</p>
                <v-btn size="x-small" color="error" variant="flat" @click="showBrokenDialog = false" class="mt-1">关闭</v-btn>
              </div>
            </div>

            <p class="text-caption text-grey mt-3">
              F12 → Elements：弹窗 DOM 就在上面那个虚线框的 div 里面
            </p>
          </div>

        </v-card>
      </v-col>

      <!-- ─────────────────────────────────────────────
           右侧：✅ 用 Teleport
      ───────────────────────────────────────────── -->
      <v-col cols="12" md="6">
        <v-card class="rounded-xl elevation-4" style="overflow: visible;">

          <div class="pa-4 bg-green-darken-1 d-flex align-center">
            <v-icon icon="mdi-check-circle" color="white" class="mr-2" />
            <span class="text-white font-weight-bold">✅ 用 Teleport（完美逃脱）</span>
          </div>

          <div class="pa-5">
            <!-- 按钮同样在笼子外面 -->
            <v-btn
              color="success"
              variant="flat"
              prepend-icon="mdi-rocket-launch"
              class="mb-4"
              @click="showFixedDialog = true"
            >
              点我触发弹窗
            </v-btn>

            <!-- 同样的"CSS 笼子" -->
            <div
              class="cage-box"
              style="overflow: hidden; height: 120px; border: 2px dashed #66bb6a; border-radius: 8px; position: relative; background: #f8fff8;"
            >
              <p class="text-caption text-green-darken-2 pa-2 ma-0">
                ✅ 同样的 CSS 笼子（overflow: hidden）<br>
                但弹窗用了 Teleport，代码在这里，DOM 已逃到 body！
              </p>

              <!--
                ✅ Teleport 的魔法：
                代码写在这个受限容器"里面"（逻辑归属这里），
                但 <v-dialog> 的真实 DOM 节点会被 Vue 投送到 <body> 的直接子级。
                父级任何 CSS 都无法约束它！
              -->
              <Teleport to="body">
                <v-dialog v-model="showFixedDialog" max-width="460">
                  <v-card rounded="xl" class="pa-4">
                    <v-card-item>
                      <template v-slot:prepend>
                        <v-icon icon="mdi-rocket-launch" color="success" size="x-large" />
                      </template>
                      <v-card-title class="font-weight-black">我逃出来了！🚀</v-card-title>
                    </v-card-item>
                    <v-card-text class="text-body-1 text-grey-darken-2" style="line-height: 1.8;">
                      代码写在 <code>overflow:hidden</code> 的笼子里，
                      但通过 <strong>&lt;Teleport to="body"&gt;</strong>，
                      我的 DOM 直接挂在 <code>&lt;body&gt;</code> 子级。<br><br>
                      打开 F12 → Elements 验证：我在 &lt;body&gt; 下，不在那个笼子里！
                    </v-card-text>
                    <v-card-actions class="justify-end">
                      <v-btn color="success" variant="elevated" @click="showFixedDialog = false" class="px-6 rounded-lg">
                        关闭传送门
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </Teleport>
            </div>

            <p class="text-caption text-grey mt-3">
              F12 → Elements：弹窗 DOM 直接在 &lt;body&gt; 下，已逃出笼子！
            </p>
          </div>

        </v-card>
      </v-col>

    </v-row>

    <!-- 底部总结 -->
    <v-card class="pa-6 rounded-xl mt-8 bg-indigo-darken-3 elevation-4">
      <h3 class="text-h6 font-weight-black text-white mb-2">📌 一句话总结</h3>
      <p class="text-body-1 text-indigo-lighten-3 mb-0" style="line-height:1.8;">
        <strong class="text-white">代码写在哪（逻辑归属）</strong> 与
        <strong class="text-white">DOM 渲染在哪（物理位置）</strong> 被彻底解耦。
        深层嵌套的弹窗，靠 <code class="text-yellow-accent-2">&lt;Teleport to="body"&gt;</code>
        逃脱 <code class="text-yellow-accent-2">overflow:hidden</code> /
        <code class="text-yellow-accent-2">transform</code> /
        <code class="text-yellow-accent-2">z-index</code> 的一切束缚。
      </p>
    </v-card>

  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineOptions({ name: 'TeleportDemo' })

const showBrokenDialog = ref(false)
const showFixedDialog = ref(false)
</script>

<style scoped>
.broken-popup {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  background: white;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.25);
  border: 2px solid #ef5350;
  /* 注意：这个元素试图弹出，但被父级 overflow:hidden 截断 */
}
</style>

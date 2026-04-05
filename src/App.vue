<script setup lang="ts">
/**
 * App.vue 是应用的顶层主入口
 * 在 Vue 3 Composition API 中，我们使用 <script setup> 语法糖
 * 它让代码更简洁，变量和函数默认直接暴露给模板使用
 */
</script>

<template>
  <!-- v-app 是 Vuetify 的根容器，所有 Vuetify 组件必须包裹在其中以保证样式正确 -->
  <v-app>
    <!-- router-view 是路由占位符，不同的页面（如 Login, Dashboard）会根据 URL 动态替换显示在这里 -->
    <router-view />
  </v-app>
</template>

<style>
/* 全局样式设置 */
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 消除浏览器默认的边距 */
body {
  margin: 0;
  padding: 0;
}
</style>

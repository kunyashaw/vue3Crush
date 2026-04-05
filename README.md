# vue3Crush

一个基于 `Vue 3 + Vite + TypeScript + Pinia + Vuetify` 的企业看板示例项目，覆盖登录流转、路由守卫、状态管理、Composable、Teleport、Plop 脚手架和 Vitest 单元测试。

- GitHub 仓库：https://github.com/kunyashaw/vue3Crush
- 详细文档：[`vue3Crash.md`](./vue3Crash.md)

> 当前本地工程目录名是 `companyDashboard`，仓库名是 `vue3Crush`，两者是同一个项目。

## 项目亮点

- 从 `Splash -> Login -> Dashboard` 串起一个完整的后台控制台示例流程
- 使用 `Vue Router` 做登录拦截和页面跳转控制
- 使用 `Pinia` 管理登录态与全局 UI 状态
- 使用 `Composable` 抽离仪表盘业务数据逻辑
- 使用 `Teleport` 演示弹层脱离父容器限制的典型场景
- 使用 `Plop + hbs` 生成 `view / component / composable` 模板
- 使用 `Vitest + @vue/test-utils` 编写 Store、Composable、路由和组件测试

## 技术栈

- `Vue 3`
- `Vite`
- `TypeScript`
- `Vue Router`
- `Pinia`
- `Vuetify`
- `Vitest`
- `Plop`

## 目录结构

```text
companyDashboard
├── src
│   ├── App.vue
│   ├── main.ts
│   ├── router/index.ts
│   ├── views
│   │   ├── Splash/index.vue
│   │   ├── UserLogin/index.vue
│   │   └── Dashboard/index.vue
│   ├── components
│   │   ├── TeleportDemo.vue
│   │   ├── GlobalLoading.vue
│   │   ├── GlobalToast.vue
│   │   └── GlobalDialog.vue
│   ├── composables/useInfoList.ts
│   ├── stores
│   │   ├── useAuthStore.ts
│   │   ├── useUiStore.ts
│   │   └── counter.ts
│   └── __tests__
│       ├── router.spec.ts
│       ├── UserLogin.spec.ts
│       ├── useAuthStore.spec.ts
│       └── useInfoList.spec.ts
├── plop-templates
├── plopfile.js
└── vue3Crash.md
```

## 环境要求

- Node.js：`^20.19.0 || >=22.12.0`
- npm：建议使用与当前 Node 版本匹配的较新版本

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址通常为：

```text
http://localhost:5173
```

## 常用命令

```bash
# 启动开发环境
npm run dev

# 生产构建
npm run build

# 单元测试
npm run test:unit -- --run

# 代码检查
npm run lint

# 生成模板代码
npm run plop
```

## 文档说明

- [`vue3Crash.md`](./vue3Crash.md) 是这份项目的详细实战手册
- 文档内容已经按博客发布场景整理，更适合直接阅读和引用
- 除特别注明的“可选扩展”外，文中代码和目录都以当前仓库为准

## 适合谁看

- 想系统梳理 Vue 3 基础工程搭建的人
- 想把 `Pinia`、`Composable`、`Router Guard` 串起来实战的人
- 想给团队补一份 Vue 3 入门到项目化示例文档的人

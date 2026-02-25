# AI 海报生成器 H5 (面试 Demo) 开发方案

## 1. 架构方案评估 (是否需要 Python 后端？)

**结论：强烈建议采用 Next.js 前后端不分离架构，不需要单独的 Python 后端。**

**理由：**
1. **开发效率最高**：作为一个面试 Demo，核心在于展示前端交互逻辑、业务流程闭环以及对新技术的应用。Next.js 的 App Router 自带 API Routes（Route Handlers），完全可以承担后端职责。
2. **AI 接口调用的最佳实践**：为了保护 AI 服务（如 OpenAI、Replicate 等）的 API Key 不在前端泄露，我们可以直接在 Next.js 的服务端创建 API 路由（如 `/api/generate-poster`）来代理请求，这完全替代了单独部署一个 Python 后端的需求。
3. **部署极为便捷**：可以直接一键部署到 Vercel，省去了配置 Python 环境、跨域处理（CORS）以及前后端分别部署的繁琐流程。

## 2. 技术栈选型

- **框架**：Next.js (App Router) + React
- **样式**：Tailwind CSS + shadcn/ui (基础组件)
- **状态管理**：Zustand (基于现有的 `useAuthStore`)
- **多语言**：next-intl (基于现有的 `[locale]` 路由结构)
- **AI 绘图接口**：推荐使用 **OpenAI (DALL-E 3)** 或 **Replicate (Stable Diffusion)** 的第三方 API。
- **存储**：`localStorage` (用于本地缓存游客输入) + Zustand (模拟用户状态) + (可选) Supabase (如果需要演示真实的数据持久化，因为看到已有 `supabase.ts`)。

## 3. 核心业务流程与实现方案 (对应流程图)

### 阶段一：游客模式与海报生成 (Guest Mode)
1. **入口与表单填写**：
   - 提供两个入口：`Hiring (招聘)` 和 `Looking for Work (求职)`。
   - 根据选择渲染不同的表单（招聘需 Job Title/Pay Range；求职需 Name/Skills）。
   - **实现机制**：使用 React Hook Form 管理表单，输入内容实时存入 `localStorage` 以防刷新丢失。
2. **风格选择与生成**：
   - 提供 `Flat`, `Bold`, `Professional` 三种风格选项。
   - 点击 "Create My Poster" 时，展示全局 Loading 状态。
   - **API 调用链路**：前端提交数据 -> Next.js `/api/generate-poster` -> 构建 Prompt 拼接信息和风格 -> 调用第三方 AI 接口 -> 返回图像 URL。
   - **异常处理**：若超时或失败，展示 Toast 提示，不清除已填表单，提供 "Retry" 按钮。

### 阶段二：预览、水印与操作转换
1. **带水印预览**：
   - 拿到 AI 生成的图片 URL 后在页面展示。
   - **水印实现**：为了简单高效，面试 Demo 可以在前端通过 CSS 绝对定位叠加一个半透明的水印 PNG 遮罩层在图片上方，防止直接右键保存（或者通过 Canvas 在前端临时绘制水印）。
2. **操作选项**：
   - Share Link / Send to Email（可做简单的 UI 交互模拟）。
   - **下载高清无水印版**：点击此按钮，触发**拦截逻辑**，弹窗引导登录/注册。

### 阶段三：模拟登录与权限解锁 (Fake Login)
1. **模拟登录机制**：
   - 按照你的需求，实现一键“假登录”。
   - 点击登录弹窗的任何方式（如 Google/Email），直接调用 Zustand 的 `useAuthStore` 中的 `login` 方法，写入一个 Mock User 对象（包含头像、用户名、ID）。
   - 状态变更后，自动关闭弹窗。
2. **解锁无水印下载**：
   - 监听到 `useAuthStore` 中 `user` 存在时，原有的“下载高清无水印版”按钮变为可点击的直接下载行为。
   - **下载实现**：通过 JavaScript 动态创建一个 `<a>` 标签，利用图片的真实 URL 进行跨域下载（或通过 Next.js API 中转下载避免跨域问题）。
   - 同时将此次生成的图片 URL 和信息同步记录到本地（或 Zustand 的历史记录数组中）。

### 阶段四：个人中心 (User Center)
- 登录后，顶部导航栏展示用户头像。
- 提供“海报记录”页面，从 Store 或 localStorage 中读取已生成的历史数据并做网格状(Grid)展示。

## 4. 下一步落地代码计划

1. **清理与准备**：复用你当前根目录下的组件（如 UI 组件、Zustand store），清理不需要的旧页面。
2. **页面路由搭建**：
   - `/` (首页入口)
   - `/create` (海报生成流程页：表单 -> 风格 -> 预览)
   - `/profile` (个人中心：历史记录)
3. **开发“假登录”逻辑**：更新 `useAuthStore.ts` 适配本项目的 mock 逻辑。
4. **封装 Next.js AI 代理 API**：编写 `/api/generate` 接口（可以先用 `setTimeout` 模拟假接口，后续再接入真实 AI API）。
5. **开发 UI 交互**：完成表单、带水印图片的预览组件以及一键重试逻辑。

---
*注：本方案完全贴合面试 Demo 的要求，重展示、轻依赖，能最大化体现前端架构能力与产品交互的完整性。*
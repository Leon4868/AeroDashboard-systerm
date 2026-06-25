# AeroDashboard System

一个基于 React、TypeScript 与 Vite 构建的现代化后台管理系统示例。项目聚焦于清爽的管理台体验，包含登录鉴权、数据看板、用户管理、产品管理、系统设置、主题切换与 Toast 反馈等常见后台能力，适合作为中后台项目原型、前端练习项目或二次开发模板。

## 🤖 项目生成说明

本项目代码由自动化工作流辅助生成，整体过程以「需求任务 → 实施计划 → 编码实现」为主线，并结合 Gemini 模型完成页面设计、组件拆分、功能实现与交互细节补全。

工作流相关文档保存在 [`autoWorkFlow`](autoWorkFlow/) 目录中：

- [`task.md`](autoWorkFlow/task.md)：记录阶段性实施任务清单与完成状态
- [`implementation_plan.md`](autoWorkFlow/implementation_plan.md)：记录项目架构、页面规划、组件设计与验证方案

这些文档可以帮助你了解项目从需求拆解到代码落地的完整过程，也方便后续复盘、二次开发或继续扩展工作流能力。

## ✨ 功能亮点

- 🔐 登录鉴权：内置路由守卫，未登录用户自动跳转登录页
- 📊 数据看板：展示销售额、活跃用户、订单、响应时间等指标卡片
- 📈 可交互图表：使用 SVG 实现折线图、柱状图与悬浮提示
- 👥 用户管理：支持用户搜索、角色筛选、状态筛选、新增、编辑、删除与启用/禁用
- 🛍️ 产品管理：支持商品搜索、分类过滤、价格筛选、网格/列表视图切换及商品维护
- ⚙️ 系统设置：支持个人资料、系统选项、通知配置、账户安全等分区设置
- 🎨 主题能力：支持明暗主题切换与主题强调色自定义
- 🔔 全局提示：封装 Toast 反馈机制，统一处理成功、警告、错误、信息提示
- 🧭 响应式布局：侧边栏、顶部栏、内容区域组成完整管理后台骨架

## 🛠️ 技术栈

- React 19
- TypeScript
- Vite
- React Router
- Lucide React
- Oxlint
- CSS Variables

## 🚀 快速开始

### 环境要求

建议使用 Node.js 20 或更高版本。

### 安装依赖

```bash
npm install
```

### 启动开发环境

```bash
npm run dev
```

启动后根据终端提示访问本地开发地址，通常为：

```text
http://localhost:5173
```

### 构建生产版本

```bash
npm run build
```

### 本地预览构建产物

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 🔑 测试账号

```text
账号：admin
密码：admin
```

> 当前项目使用前端 Mock 登录与本地状态存储，适合演示和原型开发。如需用于生产环境，请接入真实后端认证、权限系统和数据接口。

## 📁 项目结构

```text
.
├── autoWorkFlow/           # 自动化工作流产物：任务清单与实施计划
│   ├── implementation_plan.md
│   └── task.md
├── public/                 # 静态资源
├── src/
│   ├── assets/             # 项目资源
│   ├── components/         # 通用布局与导航组件
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   └── Sidebar.tsx
│   ├── context/            # 全局状态与业务上下文
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── ToastContext.tsx
│   ├── pages/              # 页面模块
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Products.tsx
│   │   ├── Settings.tsx
│   │   └── Users.tsx
│   ├── App.tsx             # 路由与应用入口
│   ├── main.tsx            # React 挂载入口
│   ├── App.css             # 应用样式
│   └── index.css           # 全局样式与变量
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🧩 页面模块

| 页面 | 路由 | 说明 |
| --- | --- | --- |
| 登录页 | `/login` | 管理员登录、密码显示切换、错误动效提示 |
| 控制中心 | `/dashboard` | 指标卡片、趋势展示、销售与来源数据图表 |
| 用户管理 | `/users` | 用户增删改查、角色与状态过滤 |
| 产品管理 | `/products` | 商品目录维护、价格与分类筛选、视图切换 |
| 系统设置 | `/settings` | 资料、主题、通知、安全相关配置 |

## 🎯 适用场景

- 中后台管理系统 UI 原型
- React + TypeScript 项目练习
- Vite 前端项目模板
- 管理台布局、主题、路由守卫、Toast 机制参考
- 接入真实 API 前的静态演示版本

## 📝 开发说明

- 本项目由工作流 + Gemini 模型辅助完成，`autoWorkFlow` 中保留了计划与任务记录
- 当前数据主要保存在组件状态或 `localStorage` 中，刷新页面后部分配置会保留
- 登录、用户、商品等业务逻辑均为 Mock 实现
- 图表未依赖第三方图表库，主要通过 SVG 与 CSS 实现
- 样式使用 CSS Variables 管理主题色、背景色、文本色等设计变量

## 📄 License

This project is licensed under the [MIT License](LICENSE).

# 实施计划: Vite + React 高级后台管理系统 (AeroDashboard)

本计划概述了一个高品质、响应迅速的后台管理系统的设计、架构和实现细节。该系统将基于 Vite、React 19、TypeScript 构建，并结合自定义高级 Vanilla CSS 和常用工具库 (`react-router-dom`, `lucide-react`) 进行精美排版与样式定制。

## 用户评审要点

> [!IMPORTANT]
> - **样式策略**: 我们将在 `index.css` 中设计一套完善的 CSS 变量和实用类来构建定制的视觉体系（支持亮暗主题、基于 HSL 的配色系统），从而代替 Tailwind CSS。
> - **React 19 兼容性**: 针对 Vite 脚手架自带的 React 19，我们将安装支持 React 19 的 `react-router-dom` 和 `lucide-react` 版本。

## 拟议变更

我们将重构项目，建立清晰的文件夹层级：
- `src/components/`: 可复用组件 (Layout 布局, Sidebar 侧边栏, Header 顶栏, Modal 弹窗, Chart 图表, Toast 提示)。
- `src/context/`: ThemeContext 主题上下文，AuthContext 认证上下文。
- `src/pages/`: 页面组件 (Login 登录, Dashboard 控制台, Users 用户管理, Products 产品管理, Settings 系统设置)。
- `src/hooks/`: 自定义钩子 (如 useToast)。
- `src/index.css`: 设计系统配置（色彩、动画、排版、阴影等全局样式）。

---

### 第一阶段: 基础设施与全局配置

#### [修改] [package.json](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/package.json)
- 安装依赖库: `react-router-dom` 和 `lucide-react`。

#### [修改] [index.html](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/index.html)
- 引入 Google Fonts 字体 (Outfit & Inter) 以提供更现代、优美的文字显示。
- 修改页面标题为 "AeroDashboard - Premium Admin System"。

#### [修改] [index.css](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/index.css)
- 设定支持亮色与暗色模式的 CSS 自定义变量。
- 设计 HSL 色彩体系（主色使用 Indigo-Violet 靛蓝/紫罗兰、中性色使用 Slate/Zinc 石板/锌灰、成功色 Emerald 翡翠绿、错误色 Rose 玫瑰红）。
- 定义全局微动画样式（渐入 fade-in、上滑 slide-up、放大 hover scale-up、抖动 shake 错误提示）。

---

### 第二阶段: 上下文与路由配置

#### [新建] [ThemeContext.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/context/ThemeContext.tsx)
- 用于全局管理亮暗主题状态，并保存偏好至 `localStorage`。

#### [新建] [AuthContext.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/context/AuthContext.tsx)
- 用于管理模拟登录/登出状态，并保存 Token 至 `localStorage`。提供基本的用户角色分配。

#### [修改] [App.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/App.tsx)
- 配置主路由体系 (`/login`, `/dashboard`, `/users`, `/products`, `/settings`)。
- 使用 `AuthGuard` 对控制台下的页面进行路由守卫保护，未登录时重定向至 `/login`。

---

### 第三阶段: 高品质全局布局组件

#### [新建] [Sidebar.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/components/Sidebar.tsx)
- 现代化垂直侧边栏：支持高亮活动菜单、悬停动画、折叠/展开，使用 Lucide 精美图标。

#### [新建] [Header.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/components/Header.tsx)
- 顶部导航栏：包含面包屑、交互式通知中心、全局搜索、用户个人下拉菜单及主题快速切换开关。

#### [新建] [Layout.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/components/Layout.tsx)
- 全局主布局组件，包裹 Sidebar、Header、Footer 以及路由组件，带有流畅的渐变切换动画。

#### [新建] [Toast.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/components/Toast.tsx)
- 自定义全局 Toast 通知提示（成功、错误、警告），向用户提供优美的非侵入式反馈。

---

### 第四阶段: 核心页面开发

#### [新建] [Login.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/pages/Login.tsx)
- 登录页面：采用毛玻璃卡片（Glassmorphism）、浮动标签输入框、表单验证、色彩斑斓的渐变动画背景以及密码错误时的抖动（Shake）效果。

#### [新建] [Dashboard.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/pages/Dashboard.tsx)
- **数据指标卡片**: 鼠标悬浮微放大，支持升降趋势指标，附带轻量级迷你 SVG 趋势图。
- **自定义精美图表**: 通过原生的 SVG 绘制响应式折线图（销售额/收入）和柱状图（渠道用户），包含悬浮辅助网格线、交互式提示框（Tooltip）和精细的动画过渡。
- **动态表格**: 显示近期交易/操作日志以及热销商品排行。

#### [新建] [Users.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/pages/Users.tsx)
- 用户管理：提供支持角色筛选、即时搜索、分页、按状态排序的用户列表表格，并配备了弹窗（添加/编辑用户）与状态变更二次确认。

#### [新建] [Products.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/pages/Products.tsx)
- 产品管理：支持卡片网格与列表布局快速切换，带有价格区间滑块、品类筛选及库存警报指示器。包含创建/编辑产品表单弹窗。

#### [新建] [Settings.tsx](file:///Users/zhizhidemac/Documents/AI/leonWorkflow/AntigravityWorkFlow/src/pages/Settings.tsx)
- 系统设置：标签页式管理（个人资料、系统选项、通知配置、账户安全）。支持修改个人头像（有即时预览）、切换系统皮肤颜色，并且表单配置将在 `localStorage` 中自动持久化。

---

## 验证计划

### 自动化验证
- 验证 TypeScript 编译: `npm run build`。

### 手动与 Chrome 测试验证
- 使用 `npm run dev` 启动本地开发服务。
- 使用 Chrome 浏览器子代理测试以下流程并进行完整性检查：
  1. 登录验证流程（使用错误凭证和正确凭证 `admin` / `admin` 进行测试）。
  2. 侧边栏的页面切换和收缩/展开。
  3. 亮色/暗色主题无缝切换（确认刷新后状态保留）。
  4. 用户管理与商品管理页面的即时搜索、过滤。
  5. 增删改查交互（创建用户、编辑商品，确认全局 Toast 能够正确弹出）。
  6. 个人设置的修改与数据落库。
  7. 表单校验的边界情况。

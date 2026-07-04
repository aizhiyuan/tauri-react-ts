# tauri-react-ts

一个使用 Rust + Tauri + React + TypeScript 的桌面应用示例。当前界面是一个组件工作台，用于展示响应式布局、shadcn/ui 组件封装、状态交互，以及前端调用 Rust command 的 IPC 流程。

## 技术栈

- 桌面端：Tauri 2
- 后端：Rust
- 前端：React 19 + TypeScript + Vite
- 样式：TailwindCSS 4
- UI 组件：shadcn/ui（Base + Nova preset）
- 图标：lucide-react
- 包管理：pnpm

## 主要特性

- 全宽桌面布局：窗口最大化后内容铺满可视宽度，仅保留页面内边距。
- 响应式组件：桌面多列、窄屏自动折叠，移动端表格切换为卡片式信息行。
- shadcn/ui 封装：按钮、卡片、表单、标签页、表格、Badge、Alert、Slider、Switch 等组件已接入。
- 桌面专用组件已安装：Menubar、Context Menu、Dropdown Menu、Dialog、Sheet、Sidebar、Resizable、Scroll Area、Tooltip、Command、Popover。
- 组件拆分：页面、业务组件、静态数据已拆分，`App.tsx` 只负责挂载工作台页面。
- IPC 示例：前端通过 `@tauri-apps/api/core` 的 `invoke` 调用 Rust `greet` command。
- Windows 打包：已配置 `.ico` 图标，支持生成 MSI/NSIS 安装包。

## 快速开始

前提：

- Node.js
- pnpm
- Rust 工具链（rustup + cargo）
- Windows 推荐安装 Visual Studio Build Tools 和 WebView2 Runtime

安装依赖：

```powershell
pnpm install
```

启动前端开发服务器：

```powershell
pnpm dev
```

启动 Tauri 开发模式：

```powershell
pnpm tauri:dev
```

构建前端：

```powershell
pnpm build
```

打包桌面应用：

```powershell
pnpm tauri:build
```

## 常用脚本

- `pnpm dev`：启动 Vite 开发服务器
- `pnpm preview`：预览前端构建产物
- `pnpm build`：执行 `tsc && vite build`
- `pnpm tauri:dev`：启动 Tauri 开发模式
- `pnpm tauri:build`：发布构建并生成桌面安装包

## 项目结构

```text
src/
  App.tsx                         # 应用入口，只挂载 WorkbenchPage
  main.tsx                        # React 根节点挂载
  styles.css                      # TailwindCSS 与 shadcn 主题入口
  data/
    workbench.ts                  # 工作台静态数据与类型
  components/
    ui/                           # shadcn/ui 生成组件
    workbench/                    # 当前页面的业务组件封装
      workbench-page.tsx
      hero-section.tsx
      metric-card.tsx
      layout-showcase.tsx
      button-showcase.tsx
      form-showcase.tsx
      counter-panel.tsx
      task-panel.tsx
      tabs-panel.tsx
      status-panel.tsx
      data-table-panel.tsx
      rust-command-panel.tsx
src-tauri/
  src/
    lib.rs                        # Rust command 与 Tauri run 函数
    main.rs                       # 可执行入口
  icons/
    icon.ico                      # Windows 打包图标
  tauri.conf.json                 # Tauri 配置
components.json                   # shadcn/ui 配置
vite.config.ts                    # Vite、Tailwind、@ alias 配置
```

## shadcn/ui

当前已安装的基础组件包括：

`alert`, `badge`, `button`, `card`, `checkbox`, `input`, `label`, `progress`, `select`, `separator`, `slider`, `switch`, `table`, `tabs`, `textarea`, `tooltip`

当前已安装的桌面常用组件包括：

`command`, `context-menu`, `dialog`, `dropdown-menu`, `input-group`, `menubar`, `popover`, `resizable`, `scroll-area`, `sheet`, `sidebar`, `skeleton`

继续添加组件：

```powershell
npm exec --yes shadcn@latest -- add <component-name> --yes
```

## IPC 示例

前端：

```ts
import { invoke } from "@tauri-apps/api/core"

const result = await invoke<string>("greet", { name: "Tauri" })
```

后端：

```rust
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}
```

## 构建验证

当前已验证：

- `pnpm build` 通过
- 桌面宽度无横向溢出
- 手机宽度无横向溢出
- 最大化后根页面宽度铺满窗口

## 许可证

本项目使用 MIT License，详见 [LICENSE](LICENSE)。

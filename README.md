# tauri-react-ts

一个使用 Rust + Tauri + React + TypeScript 的示例桌面应用（示例项目）。

## 项目概览

- 前端：React 19 + TypeScript + Vite
- 后端：Rust（src-tauri）使用 Tauri 框架提供桌面原生壳与 IPC
- 目的：作为组件示例工作台，展示前端组件、状态管理以及前端调用 Rust 命令（invoke）的示例。

## 主要特性

- 可复用 UI 组件示例（计数器、任务列表、指标卡）
- 前端通过 Tauri IPC 调用 Rust 后端命令（示例命令：greet）
- 使用 Vite 开发与构建流水线

## 快速开始（开发环境）

前提：安装 Node.js（>=18）、Rust 工具链（rustup + cargo）、以及 Tauri 所需的本机依赖。

在 Windows 上，建议安装：
- Visual Studio Build Tools（含 C++ 编译工具）
- WebView2 运行时（若缺失，Tauri 会提示）

1. 克隆仓库：
   git clone <repo-url>
2. 安装前端依赖：
   npm ci
3. 启动开发模式（前端 + 后端）并打开桌面窗口：
   npm run tauri:dev
   （如果在 PowerShell 中遇到脚本策略限制，可用 cmd /c "npm run tauri:dev"）

## 常用脚本

- npm run dev       - 仅启动 Vite 开发服务器
- npm run tauri:dev - 启动 Vite + cargo run（Tauri 开发模式），打开桌面窗口
- npm run build     - 构建前端（tsc && vite build）
- npm run tauri:build - 进行打包构建（发布构建）

## 项目结构（重要文件）

- src/              - 前端代码（React + TSX）
  - main.tsx        - 应用入口
  - App.tsx         - 主页面与示例组件
  - styles.css      - 全局样式
- src-tauri/        - Tauri 后端（Rust）
  - src/lib.rs      - 后端命令定义与 run 函数
  - src/main.rs     - 可执行入口（调用库 run）
  - build.rs        - Tauri 构建脚本
- package.json      - npm 脚本与依赖
- tauri.conf.json   - Tauri 配置（若存在）

## IPC 示例（前端 -> 后端）

前端使用：
  import { invoke } from "@tauri-apps/api/core";
  const result = await invoke<string>("greet", { name: "Tauri" });

后端（Rust）定义命令：
  #[tauri::command]
  fn greet(name: &str) -> String { ... }

并在 Builder 中注册：
  .invoke_handler(tauri::generate_handler![greet])

## 调试与日志

- 开发期间使用 `npm run tauri:dev`，Vite 提供前端热更新，cargo 编译并运行 Rust 后端。
- 若在 PowerShell 遇到 `禁止运行脚本` 的错误，使用 cmd 或调整 ExecutionPolicy（注意安全）；示例命令：
  cmd /c "npm run tauri:dev"

## 打包与发布

- 运行 `npm run tauri:build` 将生成平台相应的可分发包（Windows：MSI/EXE、macOS：DMG 等，取决于 tauri 配置和平台）。
- 打包前确保 `npm run build` 成功并且 tauri.conf.json 设置正确。

## 贡献指南

1. Fork 并创建 feature 分支
2. 提交清晰的 commit，push 到远程后发起 PR
3. 在 PR 描述中说明变更、相关测试和复现步骤

## 许可证

该仓库没有附带明确许可证。若要发布，请在根目录添加 LICENSE 文件。

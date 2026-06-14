开发文档 - tauri-react-ts

概述

本文件详细记录项目的开发流程、架构、调试技巧与扩展指引，供新成员快速上手与开发参考。

一、技术栈与架构

- 前端：React 19 + TypeScript + Vite
- 后端：Rust + Tauri（src-tauri）
- 开发模式：Vite 提供前端 HMR；Tauri 使用 cargo 在本地构建并运行桌面壳。

二、开发环境准备

建议安装：
- Node.js（>=18）、npm 或 pnpm
- Rust（通过 rustup 安装）、cargo
- Windows 特有：Visual Studio Build Tools（含 MSVC）、WebView2 运行时
- Tauri CLI（全局可选）：npm i -g @tauri-apps/cli

三、常见命令

- npm ci                      # 安装依赖（CI 环境用）
- npm run dev                 # 仅启动前端开发服务器（Vite）
- npm run tauri:dev           # 启动前端 + 后端（开发模式），打开桌面应用
- npm run build               # 前端构建（生产）
- npm run tauri:build         # 进行打包构建（发布）

四、代码结构说明

- src/
  - main.tsx  - React 应用入口，负责挂载根组件
  - App.tsx   - 页面与示例组件集合
  - styles.css - 全局样式

- src-tauri/
  - src/lib.rs  - 定义 #[tauri::command] 命令并实现 run()
  - src/main.rs - 二进制入口，调用库的 run()
  - build.rs     - 构建阶段用于 tauri_build

五、如何新增后端命令（步骤）

1. 在 src-tauri/src/lib.rs 中添加函数并标注 #[tauri::command]
   例如：
   #[tauri::command]
   fn add(a: i32, b: i32) -> i32 { a + b }
2. 在 run() 的 invoke_handler 中注册：
   .invoke_handler(tauri::generate_handler![greet, add])
3. 在前端通过 invoke 调用：
   const sum = await invoke<number>("add", { a: 1, b: 2 });
4. 保存并重新运行 `npm run tauri:dev`（cargo 会重新编译后端）。

六、如何新增前端页面/组件（步骤）

1. 在 src/ 下创建新的 TSX 文件，例如 src/components/MyWidget.tsx
2. 使用函数式组件，传入明确定义的 props 类型
3. 在 App.tsx 或路由中引入组件并组合
4. 运行 `npm run dev` 查看效果

七、调试技巧与常见问题

- PowerShell 脚本策略：如果看到 `无法加载文件 C:\\Program Files\\nodejs\\npm.ps1，因为在此系统上禁止运行脚本`，可以：
  - 使用 cmd 而不是 PowerShell： `cmd /c "npm run tauri:dev"`
  - 或临时以管理员运行： `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`（注意安全风险）

- Rust 编译慢：首次构建或依赖变更会触发大量编译，耐心等待或使用 `cargo check` 做快速类型/借用检测。

- WebView2 问题（Windows）：确保已安装 WebView2 运行时，或在 tauri.conf.json 中启用相关容错配置。

- 前端热更新：修改前端文件时 Vite 会快速刷新。修改后端命令需等待 cargo 重编译。

八、测试与 CI 建议

- 在 CI 中分两步执行：
  1. 前端构建： npm ci && npm run build
  2. 后端构建： cargo build --release （或使用 tauri build 的 CI 模式）

- 可选添加 GitHub Actions 工作流：
  - 设置 matrix 为 windows-latest / ubuntu-latest / macos-latest
  - 在 Windows 上需安装 Visual Studio Build Tools

九、发布与打包

- 本地打包： npm run tauri:build（会调用前端构建并使用 Cargo 构建原生可执行文件）
- 生成的产物位于 src-tauri/target 或 tauri 指定的打包输出目录，依据 tauri.conf.json 配置

十、代码风格与提交规范

- 前端优先使用函���组件与 Hooks，TypeScript 请为导出组件与函数添加类型定义。
- Rust 代码遵循 rustfmt/Clippy 建议（可在 CI 中加入 rustfmt/clippy 检查）。

十一、附录：快速故障排查流程

1. 无法启动窗口：检查 `npm run tauri:dev` 输出，确认 Vite 成功启动且 cargo 编译成功。
2. PowerShell 权限错误：切换到 cmd 运行或调整 ExecutionPolicy。
3. IPC 错误：确认命令名与参数类型匹配，后端命令已在 invoke_handler 中注册。


如需我生成 CI/发布脚本或 ISSUE/PR 模板，请告知详细需求.
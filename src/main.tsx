// src/main.tsx - 应用入口（中文注释）
// 说明：该文件负责引导整个 React 应用并将根组件挂载到 HTML 的 #root 元素上。
// 使用 React 19 的 createRoot API 来创建根节点并渲染应用。

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

// 获取页面中 id 为 "root" 的元素并创建 React 根，然后渲染 <App />。
// 使用 <React.StrictMode> 在开发模式下启用额外的检查。
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

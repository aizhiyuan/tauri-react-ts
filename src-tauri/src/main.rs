// src-tauri/src/main.rs - 可执行程序的主入口（中文注释）
// 说明：main.rs 将启动逻辑委托给库 crate（lib.rs 中的 run 函数），便于在测试或不同平台复用运行逻辑。
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // 调用库中的 run 函数以启动 Tauri 应用
    tauri_react_ts_lib::run()
}

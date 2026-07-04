// src-tauri/src/lib.rs - 后端命令与运行入口（中文注释）
// 说明：此文件定义了可被前端通过 Tauri IPC 调用的命令，并封装了启动应用的 run 函数。

/// greet：一个被 #[tauri::command] 标注的命令，前端可以通过 invoke("greet", { name }) 调用。
/// 接收一个字符串引用 name，返回一个本地化的问候字符串。
#[tauri::command]
fn greet(name: &str) -> String {
    // 使用 format! 宏生成返回字符串
    format!("你好，{name}！这条消息来自 Rust 后端。")
}

/// run：应用的运行入口，负责构建 Tauri::Builder、注册命令处理器并运行应用。
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // 将 greet 注册为可被前端调用的命令
        .invoke_handler(tauri::generate_handler![greet])
        // 加载上下文（例如 tauri.conf.json）并启动应用
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

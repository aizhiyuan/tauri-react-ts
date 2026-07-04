// build.rs - Tauri 构建脚本（中文注释）
// 说明：该构建脚本在构建时由 Cargo 运行，调用 tauri_build 来完成与前端资源相关的生成工作。
fn main() {
    tauri_build::build()
}

export type Metric = {
  label: string
  value: string
  detail: string
  tone: "blue" | "green" | "amber" | "rose"
}

export type Task = {
  id: number
  title: string
  owner: string
  done: boolean
}

export type ReleaseRow = {
  module: string
  status: "已完成" | "进行中" | "待处理"
  owner: string
  updatedAt: string
}

export const metrics: Metric[] = [
  { label: "组件", value: "12", detail: "基础控件与业务块", tone: "blue" },
  { label: "状态", value: "4", detail: "加载、成功、警告、错误", tone: "green" },
  { label: "布局", value: "3", detail: "桌面、平板、手机", tone: "amber" },
  { label: "IPC", value: "1", detail: "Rust command 调用", tone: "rose" },
]

export const initialTasks: Task[] = [
  { id: 1, title: "拆分组件结构", owner: "前端", done: true },
  { id: 2, title: "表单控件联动", owner: "交互", done: true },
  { id: 3, title: "调用 Rust command", owner: "Tauri", done: false },
  { id: 4, title: "发布包检查", owner: "构建", done: false },
]

export const releaseRows: ReleaseRow[] = [
  { module: "Dashboard", status: "已完成", owner: "React", updatedAt: "2026-07-04" },
  { module: "Controls", status: "已完成", owner: "TypeScript", updatedAt: "2026-07-04" },
  { module: "IPC", status: "进行中", owner: "Rust", updatedAt: "2026-07-04" },
  { module: "Bundle", status: "待处理", owner: "Tauri", updatedAt: "2026-07-04" },
]

export const layoutItems = ["顶部导航", "侧边栏", "内容区域", "底部状态"]

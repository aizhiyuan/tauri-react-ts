import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/workbench/section-header"

const notices = [
  ["构建完成", "当前前端构建流程已通过。", "border-emerald-200 bg-emerald-50 text-emerald-800"],
  ["等待输入", "可继续接入更多桌面组件。", "border-blue-200 bg-blue-50 text-blue-800"],
  ["配置待检查", "发布前确认 Tauri 配置。", "border-amber-200 bg-amber-50 text-amber-800"],
  ["发布失败", "异常信息会显示在这里。", "border-rose-200 bg-rose-50 text-rose-800"],
] as const

export function StatusPanel() {
  return (
    <Card className="min-h-[260px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="Feedback" title="状态提示组件" />
        <div className="grid gap-2.5">
          {notices.map(([title, description, classes]) => (
            <Alert key={title} className={classes}>
              <AlertTitle>{title}</AlertTitle>
              <AlertDescription>{description}</AlertDescription>
            </Alert>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

import { useState } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { SectionHeader } from "@/components/workbench/section-header"

export function FormShowcase() {
  const [enabled, setEnabled] = useState(true)
  const [level, setLevel] = useState("标准")
  const [volume, setVolume] = useState(64)

  return (
    <Card className="min-h-[280px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="Inputs" title="表单组件" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-3.5">
          <div className="grid gap-2">
            <Label htmlFor="project-name">项目名称</Label>
            <Input id="project-name" className="min-h-11 bg-slate-50" defaultValue="Tauri React TS" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="run-level">运行级别</Label>
            <select
              id="run-level"
              className="min-h-11 w-full rounded-lg border border-input bg-slate-50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              <option>标准</option>
              <option>严格</option>
              <option>调试</option>
            </select>
          </div>

          <div className="flex min-h-11 items-end gap-3 self-end">
            <Switch checked={enabled} onCheckedChange={setEnabled} />
            <Label>启用桌面通知</Label>
          </div>

          <div className="grid gap-3">
            <Label>音量 {volume}%</Label>
            <Slider
              min={0}
              max={100}
              value={[volume]}
              onValueChange={(values) => setVolume(Array.isArray(values) ? (values[0] ?? 0) : values)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

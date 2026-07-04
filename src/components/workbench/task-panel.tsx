import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { initialTasks } from "@/data/workbench"
import { SectionHeader } from "@/components/workbench/section-header"

export function TaskPanel() {
  const [tasks, setTasks] = useState(initialTasks)
  const completed = useMemo(
    () => tasks.reduce((total, task) => total + Number(task.done), 0),
    [tasks],
  )

  function toggleTask(id: number, done: boolean) {
    setTasks((items) => items.map((task) => (task.id === id ? { ...task, done } : task)))
  }

  return (
    <Card className="min-h-[260px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <div className="flex items-start justify-between gap-4">
          <SectionHeader eyebrow="List" title="任务列表组件" />
          <Badge variant="secondary" className="min-h-8 min-w-14 px-2.5 py-2 text-center font-extrabold">
            {completed}/{tasks.length}
          </Badge>
        </div>
        <div className="grid gap-2.5">
          {tasks.map((task) => (
            <label
              key={task.id}
              className="grid min-h-12 grid-cols-[20px_minmax(0,1fr)_minmax(48px,auto)] items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 max-sm:grid-cols-[20px_minmax(0,1fr)]"
            >
              <Checkbox checked={task.done} onCheckedChange={(checked) => toggleTask(task.id, Boolean(checked))} />
              <span className={`min-w-0 [overflow-wrap:anywhere] ${task.done ? "text-slate-500 line-through" : ""}`}>
                {task.title}
              </span>
              <small className="font-bold text-slate-500 max-sm:col-start-2">{task.owner}</small>
            </label>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

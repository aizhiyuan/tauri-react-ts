import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/workbench/section-header"

export function CounterPanel() {
  const [count, setCount] = useState(0)

  return (
    <Card className="min-h-[260px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="State" title="计数器组件" />
        <div className="grid grid-cols-[52px_minmax(96px,1fr)_52px] items-center gap-3">
          <Button
            className="min-h-[52px] px-0 text-[22px] font-extrabold"
            aria-label="减少"
            onClick={() => setCount((value) => value - 1)}
          >
            -
          </Button>
          <output className="grid min-h-[86px] place-items-center rounded-lg bg-slate-100 text-[40px] font-black text-slate-900">
            {count}
          </output>
          <Button
            className="min-h-[52px] px-0 text-[22px] font-extrabold"
            aria-label="增加"
            onClick={() => setCount((value) => value + 1)}
          >
            +
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

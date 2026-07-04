import { RotateCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/workbench/section-header"

export function ButtonShowcase() {
  return (
    <Card className="min-h-[280px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="Actions" title="按钮组件" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,118px),1fr))] gap-3">
          <Button className="min-h-11 font-extrabold" type="button">
            保存
          </Button>
          <Button className="min-h-11 font-extrabold" variant="secondary" type="button">
            预览
          </Button>
          <Button className="min-h-11 font-extrabold" variant="destructive" type="button">
            删除
          </Button>
          <Button className="min-h-11 font-extrabold" variant="outline" size="icon" aria-label="刷新" type="button">
            <RotateCw />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

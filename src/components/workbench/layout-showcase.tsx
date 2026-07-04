import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { layoutItems } from "@/data/workbench"
import { SectionHeader } from "@/components/workbench/section-header"

export function LayoutShowcase() {
  return (
    <Card className="col-span-full rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <div className="flex items-start justify-between gap-4">
          <SectionHeader eyebrow="Layout" title="自适应布局组件" />
          <Badge variant="secondary" className="min-h-8 px-3 text-[13px] font-extrabold">
            Auto fit
          </Badge>
        </div>

        <div className="grid min-h-[280px] grid-cols-1 [grid-template-areas:'nav'_'side'_'main'_'foot'] gap-3 sm:grid-cols-[minmax(150px,0.32fr)_minmax(0,1fr)] sm:[grid-template-areas:'nav_nav'_'side_main'_'foot_foot']">
          <div className="flex min-h-14 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 [grid-area:nav]">
            <span className="block h-3 w-[86px] rounded-full bg-slate-900" />
            <span className="block h-3 w-[min(28vw,220px)] rounded-full bg-slate-300" />
            <span className="ml-auto block h-3 w-16 rounded-full bg-slate-300" />
          </div>

          <aside className="grid content-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 [grid-area:side] max-sm:grid-cols-[repeat(auto-fit,minmax(120px,1fr))]">
            {layoutItems.slice(0, 2).map((item) => (
              <span key={item} className="min-h-9 rounded-lg bg-slate-100 px-3 py-2.5 font-extrabold text-slate-600">
                {item}
              </span>
            ))}
          </aside>

          <div className="grid gap-3.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 [grid-area:main]">
            <div className="flex items-center justify-between gap-3">
              <strong>内容区域</strong>
              <Button className="min-w-[92px] font-extrabold" variant="secondary" type="button">
                筛选
              </Button>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-3">
              <span className="min-h-[118px] rounded-lg bg-linear-to-br from-blue-100 to-emerald-50" />
              <span className="min-h-[118px] rounded-lg bg-linear-to-br from-blue-100 to-emerald-50" />
              <span className="min-h-[118px] rounded-lg bg-linear-to-br from-blue-100 to-emerald-50" />
            </div>
          </div>

          <footer className="min-h-11 rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-extrabold text-slate-500 [grid-area:foot]">
            底部状态
          </footer>
        </div>
      </CardContent>
    </Card>
  )
}

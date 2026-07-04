import { Card, CardContent } from "@/components/ui/card"
import type { Metric } from "@/data/workbench"

const toneBorder: Record<Metric["tone"], string> = {
  blue: "border-t-blue-500",
  green: "border-t-emerald-600",
  amber: "border-t-amber-500",
  rose: "border-t-rose-500",
}

export function MetricCard({ label, value, detail, tone }: Metric) {
  return (
    <Card
      className={`min-h-[126px] rounded-lg border-t-4 shadow-[0_14px_30px_rgba(29,39,51,0.07)] ${toneBorder[tone]}`}
      aria-label={label}
    >
      <CardContent>
        <span className="mb-2.5 block text-sm text-slate-500">{label}</span>
        <strong className="mb-2.5 block text-3xl leading-none font-black text-slate-900">
          {value}
        </strong>
        <small className="block text-slate-500">{detail}</small>
      </CardContent>
    </Card>
  )
}

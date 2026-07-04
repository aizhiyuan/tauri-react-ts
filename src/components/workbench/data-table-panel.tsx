import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { releaseRows, type ReleaseRow } from "@/data/workbench"
import { SectionHeader } from "@/components/workbench/section-header"

const statusVariant: Record<ReleaseRow["status"], "default" | "secondary" | "outline"> = {
  已完成: "default",
  进行中: "secondary",
  待处理: "outline",
}

const mobileCellClass =
  "max-sm:flex max-sm:min-h-8 max-sm:items-center max-sm:justify-between max-sm:gap-4 max-sm:border-b-0 max-sm:px-0 max-sm:py-1.5 max-sm:text-right max-sm:whitespace-normal max-sm:break-words max-sm:before:text-left max-sm:before:text-[13px] max-sm:before:font-extrabold max-sm:before:text-slate-500 max-sm:before:content-[attr(data-label)]"

export function DataTablePanel() {
  return (
    <Card className="col-span-full rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="Table" title="数据表组件" />
        <Table className="max-sm:block">
          <TableHeader className="max-sm:absolute max-sm:h-px max-sm:w-px max-sm:overflow-hidden max-sm:[clip:rect(0_0_0_0)]">
            <TableRow className="max-sm:block">
              <TableHead>模块</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>负责人</TableHead>
              <TableHead>更新时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="max-sm:grid max-sm:gap-3">
            {releaseRows.map((row) => (
              <TableRow
                key={row.module}
                className="max-sm:block max-sm:rounded-lg max-sm:border max-sm:border-slate-200 max-sm:bg-slate-50 max-sm:p-3"
              >
                <TableCell className={mobileCellClass} data-label="模块">
                  {row.module}
                </TableCell>
                <TableCell className={mobileCellClass} data-label="状态">
                  <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                </TableCell>
                <TableCell className={mobileCellClass} data-label="负责人">
                  {row.owner}
                </TableCell>
                <TableCell className={mobileCellClass} data-label="更新时间">
                  {row.updatedAt}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

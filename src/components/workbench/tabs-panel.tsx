import { useState } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SectionHeader } from "@/components/workbench/section-header"

const tabs = ["概览", "构建", "发布"] as const

export function TabsPanel() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("概览")

  return (
    <Card className="min-h-[260px] rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="Tabs" title="标签页组件" />
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as (typeof tabs)[number])}>
          <TabsList className="grid h-auto w-full grid-cols-[repeat(auto-fit,minmax(88px,1fr))] gap-2">
            {tabs.map((tab) => (
              <TabsTrigger key={tab} value={tab} className="min-h-10 font-extrabold">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent
              key={tab}
              value={tab}
              className="mt-3 min-h-27 rounded-lg border border-slate-200 bg-slate-50 p-3.5"
            >
              <strong>{tab}</strong>
              <p className="mt-2 text-slate-500">
                {tab === "概览" ? "组件状态稳定。" : `${tab}流程等待下一次校验。`}
              </p>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}

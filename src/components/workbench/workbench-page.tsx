import { ButtonShowcase } from "@/components/workbench/button-showcase"
import { CounterPanel } from "@/components/workbench/counter-panel"
import { DataTablePanel } from "@/components/workbench/data-table-panel"
import { FormShowcase } from "@/components/workbench/form-showcase"
import { HeroSection } from "@/components/workbench/hero-section"
import { LayoutShowcase } from "@/components/workbench/layout-showcase"
import { MetricCard } from "@/components/workbench/metric-card"
import { RustCommandPanel } from "@/components/workbench/rust-command-panel"
import { StatusPanel } from "@/components/workbench/status-panel"
import { TabsPanel } from "@/components/workbench/tabs-panel"
import { TaskPanel } from "@/components/workbench/task-panel"
import { metrics } from "@/data/workbench"

export function WorkbenchPage() {
  return (
    <main className="w-full px-8 py-8 text-slate-900 max-sm:px-3 max-sm:py-6">
      <HeroSection />

      <section className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4" aria-label="技术栈概览">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-start gap-4">
        <LayoutShowcase />
        <ButtonShowcase />
        <FormShowcase />
        <CounterPanel />
        <TaskPanel />
        <TabsPanel />
        <StatusPanel />
        <DataTablePanel />
        <RustCommandPanel />
      </section>
    </main>
  )
}

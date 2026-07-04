import { useState } from "react"
import { invoke } from "@tauri-apps/api/core"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { SectionHeader } from "@/components/workbench/section-header"

export function RustCommandPanel() {
  const [name, setName] = useState("Tauri")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function greet(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }

    setIsLoading(true)
    setError("")
    try {
      const response = await invoke<string>("greet", { name: trimmedName })
      setMessage(response)
    } catch (unknownError) {
      setMessage("")
      setError(unknownError instanceof Error ? unknownError.message : String(unknownError))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="col-span-full rounded-lg shadow-[0_14px_30px_rgba(29,39,51,0.07)]">
      <CardContent>
        <SectionHeader eyebrow="IPC" title="React 调用 Rust" />
        <form className="grid grid-cols-[minmax(220px,1fr)_minmax(110px,140px)] gap-3 max-sm:grid-cols-1" onSubmit={greet}>
          <Input
            className="min-h-11 bg-slate-50"
            aria-label="名称"
            placeholder="输入名称"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Button className="min-h-11 font-extrabold" disabled={isLoading || !name.trim()} type="submit">
            {isLoading ? "调用中" : "调用"}
          </Button>
        </form>
        <p
          className={`mt-4 min-h-12 rounded-lg p-3.5 ${
            error ? "bg-rose-50 text-rose-800" : "bg-slate-100 text-slate-600"
          }`}
          role="status"
        >
          {error || message || "Rust command 尚未返回结果。"}
        </p>
      </CardContent>
    </Card>
  )
}

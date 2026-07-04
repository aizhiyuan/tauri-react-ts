export function HeroSection() {
  return (
    <header
      className="mb-[18px] grid min-h-[clamp(220px,34vh,340px)] items-end rounded-lg bg-cover bg-center p-[clamp(24px,5vw,44px)] text-white max-sm:min-h-[270px]"
      style={{
        backgroundImage:
          "linear-gradient(110deg, rgba(24,37,52,0.95), rgba(24,37,52,0.44)), url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      <div className="max-w-[720px]">
        <p className="m-0 text-[13px] font-extrabold uppercase tracking-normal text-white/90">
          Rust + Tauri + React + TypeScript
        </p>
        <h1 className="my-3 text-[clamp(36px,7vw,64px)] leading-none font-black tracking-normal">
          组件工作台
        </h1>
        <p className="m-0 leading-7 text-white/85">桌面端组件、表单状态、数据展示与 Tauri IPC 集成。</p>
      </div>
    </header>
  )
}

type SectionHeaderProps = {
  eyebrow: string
  title: string
}

export function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <div>
      <p className="m-0 text-[13px] font-extrabold uppercase tracking-normal text-orange-700">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 mb-[18px] text-[22px] leading-tight font-black tracking-normal text-slate-950">
        {title}
      </h2>
    </div>
  )
}

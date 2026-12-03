import { cn } from "cn"

export default function CardContainer({children, className}: {children: React.ReactNode, className?: string}) {
  return (
    <div className={cn("flex flex-col gap-2 bg-white border border-slate-100 shadow-sm p-4 rounded-md shadow-slate-100 text-xs justify-center", className)}>
        {children}
    </div>
  )
}

import type { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: string
  color?: string
}

export default function StatsCard({
  label,
  value,
  icon: Icon,
  description,
  trend,
  color = 'magenta',
}: StatsCardProps) {
  return (
    <div className="bg-white border border-border rounded-2xl p-5 shadow-sm hover:shadow-card-hover transition-all duration-200">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#71717A]">{label}</span>
        <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-extrabold text-[#18181B] tracking-tight">{value}</span>
        {trend && (
          <span className="text-[11px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
            {trend}
          </span>
        )}
      </div>

      {description && <p className="text-[11px] text-[#71717A] mt-1">{description}</p>}
    </div>
  )
}

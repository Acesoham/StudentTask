import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  count: number
  total: number
  icon: LucideIcon
  variant: "blue" | "orange" | "green"
}

export function StatCard({ title, count, total, icon: Icon, variant }: StatCardProps) {
  const variants = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`${variants[variant]} p-3 rounded-lg`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-gray-900 font-semibold text-lg">{title}</h3>
            <p className="text-gray-500 text-sm">{count} Tasks</p>
          </div>
        </div>
        <div className="text-3xl font-bold text-gray-900">{total}</div>
      </div>
    </div>
  )
}

import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  bgColor?: string;
}

export function StatCard({ title, value, icon: Icon, trend, bgColor = "bg-white" }: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl p-6 shadow-sm border border-gray-100`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm mb-2">{title}</p>
          <h3 className="text-2xl mb-1">{value}</h3>
          {trend && (
            <p className="text-green-600 text-xs">{trend}</p>
          )}
        </div>
        <div className={`${bgColor === "bg-white" ? "bg-[#FFF9E6]" : "bg-white/50"} p-3 rounded-xl`}>
          <Icon className="w-6 h-6 text-[#FFA726]" />
        </div>
      </div>
    </div>
  );
}

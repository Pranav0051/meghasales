import { Menu, Bell, User } from "lucide-react";

interface MobileHeaderProps {
  title: string;
  subtitle?: string;
  showNotifications?: boolean;
  notificationCount?: number;
}

export function MobileHeader({ 
  title, 
  subtitle, 
  showNotifications = true,
  notificationCount = 0 
}: MobileHeaderProps) {
  return (
    <div className="md:hidden bg-gradient-to-r from-[#FFA726] to-[#FFD54F] p-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <span className="text-2xl">🥚</span>
          </div>
          <div>
            <h3 className="text-white">{title}</h3>
            {subtitle && (
              <p className="text-white/80 text-xs">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showNotifications && (
            <button className="relative p-2 bg-white/20 rounded-xl">
              <Bell className="w-5 h-5 text-white" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>
          )}
          <button className="p-2 bg-white/20 rounded-xl">
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { Link, useLocation, useNavigate } from "react-router";
import { Home, DollarSign, Package, Users, LogOut, LayoutDashboard, ShoppingBag, Truck } from "lucide-react";

interface BottomNavProps {
  role: "admin" | "staff" | "distributor";
}

export function BottomNav({ role }: BottomNavProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const adminLinks = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/pricing", icon: DollarSign, label: "Pricing" },
    { to: "/admin/stock", icon: Package, label: "Stock" },
    { to: "/admin/payments", icon: DollarSign, label: "Payments" },
  ];

  const staffLinks = [
    { to: "/staff", icon: Home, label: "Orders" },
  ];

  const distributorLinks = [
    { to: "/distributor", icon: Truck, label: "Deliveries" },
  ];

  const links = role === "admin" ? adminLinks : role === "staff" ? staffLinks : distributorLinks;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <nav className="flex items-center justify-around px-2 py-2 safe-area-pb">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all flex-1 ${
                isActive 
                  ? "text-[#FFA726]" 
                  : "text-gray-600"
              }`}
            >
              <link.icon className="w-5 h-5" />
              <span className="text-xs">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

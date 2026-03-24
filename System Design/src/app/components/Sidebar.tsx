import { Link, useLocation, useNavigate } from "react-router";
import { Home, DollarSign, Package, Users, Settings, LogOut, LayoutDashboard, ShoppingBag, Truck } from "lucide-react";

interface SidebarProps {
  role: "admin" | "staff" | "distributor";
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const adminLinks = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/pricing", icon: DollarSign, label: "Pricing" },
    { to: "/admin/stock", icon: Package, label: "Stock" },
    { to: "/admin/payments", icon: DollarSign, label: "Payments" },
    { to: "/admin/staff", icon: Users, label: "Staff" },
    { to: "/admin/shops", icon: ShoppingBag, label: "Shops" },
  ];

  const staffLinks = [
    { to: "/staff", icon: Home, label: "Orders" },
  ];

  const distributorLinks = [
    { to: "/distributor", icon: Truck, label: "Deliveries" },
  ];

  const links = role === "admin" ? adminLinks : role === "staff" ? staffLinks : distributorLinks;

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="hidden md:flex md:flex-col md:w-64 bg-[#FAFAFA] border-r border-gray-200 h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200">
        <h1 className="flex items-center gap-2 text-[#FFA726]">
          <div className="w-8 h-8 bg-[#FFD54F] rounded-lg flex items-center justify-center">
            <span className="text-lg">🥚</span>
          </div>
          Megha Sales
        </h1>
        <p className="text-xs text-gray-500 mt-1 capitalize">{role} Panel</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? "bg-[#FFD54F] text-[#1a1a1a]" 
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <link.icon className="w-5 h-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 w-full transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { ShoppingBag, Plus, Edit2, Trash2, MapPin, User } from "lucide-react";

interface Shop {
  id: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  openingTime: string;
  closingTime: string;
  status: "open" | "closed";
  todaySales: number;
}

export function ManageShops() {
  const [shops, setShops] = useState<Shop[]>([
    {
      id: "SHP001",
      name: "Shop A - Main Market",
      location: "Main Market, Street 1",
      manager: "Rajesh Kumar",
      phone: "+91 98765 43210",
      openingTime: "06:00",
      closingTime: "20:00",
      status: "open",
      todaySales: 8500
    },
    {
      id: "SHP002",
      name: "Shop B - City Center",
      location: "City Center, Plaza Road",
      manager: "Priya Sharma",
      phone: "+91 98765 43211",
      openingTime: "07:00",
      closingTime: "21:00",
      status: "open",
      todaySales: 7200
    },
    {
      id: "SHP003",
      name: "Shop C - East Zone",
      location: "East Zone, Main Street",
      manager: "Amit Patel",
      phone: "+91 98765 43212",
      openingTime: "06:30",
      closingTime: "19:30",
      status: "open",
      todaySales: 6800
    },
    {
      id: "SHP004",
      name: "Shop D - West Area",
      location: "West Area, Market Road",
      manager: "Sneha Reddy",
      phone: "+91 98765 43213",
      openingTime: "07:00",
      closingTime: "20:00",
      status: "closed",
      todaySales: 0
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);

  const handleDeleteShop = (id: string) => {
    if (confirm("Are you sure you want to delete this shop?")) {
      setShops(shops.filter(shop => shop.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setShops(shops.map(shop =>
      shop.id === id
        ? { ...shop, status: shop.status === "open" ? "closed" : "open" }
        : shop
    ));
  };

  const totalShops = shops.length;
  const openShops = shops.filter(s => s.status === "open").length;
  const totalSales = shops.reduce((sum, shop) => sum + shop.todaySales, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h2>Manage Shops</h2>
              <p className="text-sm text-gray-600">Manage all shop locations and operations</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Shop
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Shops</span>
                <ShoppingBag className="w-5 h-5 text-[#FFA726]" />
              </div>
              <p className="text-2xl text-gray-900">{totalShops}</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 shadow-sm border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-700 text-sm">Open Shops</span>
                <ShoppingBag className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl text-green-900">{openShops}</p>
            </div>

            <div className="bg-[#FFF9E6] rounded-2xl p-6 shadow-sm border border-[#FFD54F]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 text-sm">Total Sales Today</span>
                <ShoppingBag className="w-5 h-5 text-[#FFA726]" />
              </div>
              <p className="text-2xl text-gray-900">₹{totalSales}</p>
            </div>
          </div>

          {/* Shops Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {shops.map((shop) => (
              <div key={shop.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-[#FFA726] transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      shop.status === "open" ? "bg-green-100" : "bg-gray-100"
                    }`}>
                      <ShoppingBag className={`w-6 h-6 ${
                        shop.status === "open" ? "text-green-600" : "text-gray-600"
                      }`} />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">{shop.name}</h4>
                      <p className="text-xs text-gray-500">{shop.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggleStatus(shop.id)}
                    className={`px-3 py-1 rounded-full text-xs ${
                      shop.status === "open"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {shop.status === "open" ? "Open" : "Closed"}
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {shop.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4 text-gray-400" />
                    {shop.manager} • {shop.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-gray-500">⏰</span>
                    {shop.openingTime} - {shop.closingTime}
                  </div>
                </div>

                <div className="bg-[#FFF9E6] rounded-xl p-4 mb-4">
                  <p className="text-xs text-gray-600 mb-1">Today's Sales</p>
                  <p className="text-xl text-[#FFA726]">₹{shop.todaySales}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => alert(`Edit shop: ${shop.name}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-[#FFA726] text-[#FFA726] rounded-xl hover:bg-[#FFF9E6] transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteShop(shop.id)}
                    className="px-4 py-2 border-2 border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Shop Performance */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
            <h3 className="mb-4">Shop Performance (Today)</h3>
            <div className="space-y-3">
              {shops
                .sort((a, b) => b.todaySales - a.todaySales)
                .map((shop, index) => (
                  <div key={shop.id} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      index === 0 ? "bg-yellow-100 text-yellow-700" :
                      index === 1 ? "bg-gray-100 text-gray-700" :
                      index === 2 ? "bg-orange-100 text-orange-700" :
                      "bg-gray-50 text-gray-600"
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 text-sm">{shop.name}</p>
                      <p className="text-xs text-gray-500">{shop.manager}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-900">₹{shop.todaySales}</p>
                      {shop.status === "closed" && (
                        <span className="text-xs text-gray-500">Closed</span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="admin" />

      {/* Add Shop Modal Placeholder */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="mb-4">Add New Shop</h3>
            <p className="text-sm text-gray-600 mb-4">This is a demo. In production, implement a full form here.</p>
            <button
              onClick={() => setShowAddModal(false)}
              className="w-full px-4 py-3 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

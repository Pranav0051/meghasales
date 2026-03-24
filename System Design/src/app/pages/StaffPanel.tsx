import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { StatCard } from "../components/StatCard";
import { DollarSign, TrendingUp, Plus, RotateCcw } from "lucide-react";

interface Order {
  id: string;
  customerName: string;
  eggType: string;
  subCategory: string;
  size: string;
  quantity: number;
  total: number;
  paid: number;
  remaining: number;
  time: string;
}

export function StaffPanel() {
  const [customerName, setCustomerName] = useState("");
  const [eggType, setEggType] = useState<"Deshi" | "Poultry">("Deshi");
  const [subCategory, setSubCategory] = useState("Single Yolk");
  const [size, setSize] = useState<"Small" | "Medium" | "Large">("Medium");
  const [quantity, setQuantity] = useState<number>(0);
  const [paidAmount, setPaidAmount] = useState<number>(0);

  const [todayOrders, setTodayOrders] = useState<Order[]>([
    {
      id: "ORD001",
      customerName: "Hotel Taj",
      eggType: "Poultry",
      subCategory: "Single Yolk",
      size: "Large",
      quantity: 100,
      total: 800,
      paid: 800,
      remaining: 0,
      time: "09:30 AM"
    },
    {
      id: "ORD002",
      customerName: "Bakery Sweet",
      eggType: "Deshi",
      subCategory: "Single Yolk",
      size: "Medium",
      quantity: 50,
      total: 600,
      paid: 300,
      remaining: 300,
      time: "10:15 AM"
    },
  ]);

  // Price calculation logic
  const pricePerEgg = (() => {
    if (eggType === "Deshi") {
      if (size === "Small") return 10;
      if (size === "Medium") return 12;
      return 14;
    } else {
      // Poultry
      if (subCategory === "Single Yolk") {
        if (size === "Small") return 6;
        if (size === "Medium") return 7;
        return 8;
      } else if (subCategory === "Double Yolk") {
        if (size === "Small") return 10;
        if (size === "Medium") return 12;
        return 14;
      } else {
        // Crack
        return 4;
      }
    }
  })();

  const totalAmount = pricePerEgg * quantity;
  const remainingAmount = totalAmount - paidAmount;

  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || quantity <= 0) return;

    const newOrder: Order = {
      id: `ORD${String(todayOrders.length + 1).padStart(3, '0')}`,
      customerName,
      eggType,
      subCategory,
      size,
      quantity,
      total: totalAmount,
      paid: paidAmount,
      remaining: remainingAmount,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setTodayOrders([newOrder, ...todayOrders]);
    handleReset();
  };

  const handleReset = () => {
    setCustomerName("");
    setEggType("Deshi");
    setSubCategory("Single Yolk");
    setSize("Medium");
    setQuantity(0);
    setPaidAmount(0);
  };

  const totalSales = todayOrders.reduce((sum, order) => sum + order.total, 0);
  const totalCollected = todayOrders.reduce((sum, order) => sum + order.paid, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="staff" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div>
            <h2>Shop Operations</h2>
            <p className="text-sm text-gray-600">Fast order entry for shop staff</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Quick Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <StatCard
              title="Today's Sales"
              value={`₹${totalSales}`}
              icon={DollarSign}
            />
            <StatCard
              title="Total Collected"
              value={`₹${totalCollected}`}
              icon={TrendingUp}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Order Entry Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#FFA726]" />
                New Order
              </h3>

              <form onSubmit={handleSaveOrder} className="space-y-5">
                {/* Customer Name */}
                <div>
                  <label className="block text-gray-700 mb-2">Customer Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                    required
                  />
                </div>

                {/* Egg Type */}
                <div>
                  <label className="block text-gray-700 mb-2">Egg Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Deshi", "Poultry"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEggType(type)}
                        className={`py-3 px-4 rounded-xl border-2 transition-all ${
                          eggType === type
                            ? "border-[#FFA726] bg-[#FFF9E6] text-[#FFA726]"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub Category (only for Poultry) */}
                {eggType === "Poultry" && (
                  <div>
                    <label className="block text-gray-700 mb-2">Sub Category</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Single Yolk", "Double Yolk", "Crack"].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSubCategory(cat)}
                          className={`py-3 px-2 rounded-xl border-2 transition-all text-sm ${
                            subCategory === cat
                              ? "border-[#FFA726] bg-[#FFF9E6] text-[#FFA726]"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size */}
                <div>
                  <label className="block text-gray-700 mb-2">Size</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["Small", "Medium", "Large"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`py-3 px-4 rounded-xl border-2 transition-all ${
                          size === s
                            ? "border-[#FFA726] bg-[#FFF9E6] text-[#FFA726]"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    value={quantity || ""}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    placeholder="Enter quantity"
                    min="0"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent text-lg"
                    required
                  />
                </div>

                {/* Auto Calculation */}
                <div className="bg-[#FFF9E6] rounded-xl p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Price per Egg:</span>
                    <span className="text-gray-900">₹{pricePerEgg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Total Amount:</span>
                    <span className="text-[#FFA726] text-lg">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Payment */}
                <div>
                  <label className="block text-gray-700 mb-2">Paid Amount</label>
                  <input
                    type="number"
                    value={paidAmount || ""}
                    onChange={(e) => setPaidAmount(Number(e.target.value))}
                    placeholder="Enter paid amount"
                    min="0"
                    max={totalAmount}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent text-lg"
                  />
                  {remainingAmount > 0 && (
                    <p className="mt-2 text-red-600 text-sm">Remaining: ₹{remainingAmount}</p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#FFA726] text-white py-4 rounded-xl hover:bg-[#FF9800] transition-colors"
                  >
                    Save Order
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <RotateCcw className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </form>
            </div>

            {/* Today's Orders List */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Today's Orders</h3>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {todayOrders.map((order) => (
                  <div key={order.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-gray-900">{order.customerName}</p>
                        <p className="text-xs text-gray-500">
                          {order.id} • {order.time}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        order.remaining === 0 
                          ? "bg-green-100 text-green-700" 
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.remaining === 0 ? "Paid" : "Pending"}
                      </span>
                    </div>
                    <div className="flex gap-2 text-xs text-gray-600 mb-2">
                      <span className="bg-gray-100 px-2 py-1 rounded">{order.eggType}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">{order.subCategory}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">{order.size}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">{order.quantity} eggs</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                      <span className="text-sm text-gray-700">Total: ₹{order.total}</span>
                      {order.remaining > 0 && (
                        <span className="text-sm text-red-600">Due: ₹{order.remaining}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="staff" />
    </div>
  );
}

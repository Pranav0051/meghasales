import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { StatCard } from "../components/StatCard";
import { Truck, DollarSign, AlertCircle, Plus } from "lucide-react";

interface Delivery {
  id: string;
  customerName: string;
  eggType: string;
  quantity: number;
  total: number;
  collected: number;
  remaining: number;
  time: string;
}

export function DistributorPanel() {
  const [customerName, setCustomerName] = useState("");
  const [eggType, setEggType] = useState("Deshi");
  const [quantity, setQuantity] = useState<number>(0);
  const [collectedAmount, setCollectedAmount] = useState<number>(0);

  const [todayDeliveries, setTodayDeliveries] = useState<Delivery[]>([
    {
      id: "DEL001",
      customerName: "Hotel Paradise",
      eggType: "Poultry",
      quantity: 200,
      total: 1600,
      collected: 1000,
      remaining: 600,
      time: "08:00 AM"
    },
    {
      id: "DEL002",
      customerName: "Bakery Fresh",
      eggType: "Deshi",
      quantity: 150,
      total: 1800,
      collected: 1800,
      remaining: 0,
      time: "09:30 AM"
    },
  ]);

  const pricePerEgg = eggType === "Deshi" ? 12 : 8;
  const totalAmount = pricePerEgg * quantity;
  const remainingAmount = totalAmount - collectedAmount;

  const handleSaveDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || quantity <= 0) return;

    const newDelivery: Delivery = {
      id: `DEL${String(todayDeliveries.length + 1).padStart(3, '0')}`,
      customerName,
      eggType,
      quantity,
      total: totalAmount,
      collected: collectedAmount,
      remaining: remainingAmount,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setTodayDeliveries([newDelivery, ...todayDeliveries]);
    handleReset();
  };

  const handleReset = () => {
    setCustomerName("");
    setEggType("Deshi");
    setQuantity(0);
    setCollectedAmount(0);
  };

  const totalDeliveries = todayDeliveries.reduce((sum, del) => sum + del.total, 0);
  const totalCollected = todayDeliveries.reduce((sum, del) => sum + del.collected, 0);
  const totalPending = todayDeliveries.reduce((sum, del) => sum + del.remaining, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="distributor" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div>
            <h2>Distributor Panel</h2>
            <p className="text-sm text-gray-600">Manage deliveries and collections</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Quick Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <StatCard
              title="Total Deliveries"
              value={`₹${totalDeliveries}`}
              icon={Truck}
            />
            <StatCard
              title="Collection Today"
              value={`₹${totalCollected}`}
              icon={DollarSign}
            />
            <StatCard
              title="Pending Collection"
              value={`₹${totalPending}`}
              icon={AlertCircle}
              bgColor="bg-yellow-50"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Delivery Entry Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#FFA726]" />
                New Delivery
              </h3>

              <form onSubmit={handleSaveDelivery} className="space-y-5">
                {/* Customer Name */}
                <div>
                  <label className="block text-gray-700 mb-2">Customer Name (Hotel/Bakery)</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                    required
                  />
                </div>

                {/* Egg Category */}
                <div>
                  <label className="block text-gray-700 mb-2">Egg Category</label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Deshi", "Poultry"].map((type) => (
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

                {/* Quantity */}
                <div>
                  <label className="block text-gray-700 mb-2">Quantity (Eggs)</label>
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

                {/* Payment Collection */}
                <div>
                  <label className="block text-gray-700 mb-2">Amount Collected</label>
                  <input
                    type="number"
                    value={collectedAmount || ""}
                    onChange={(e) => setCollectedAmount(Number(e.target.value))}
                    placeholder="Enter collected amount"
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
                    Save Delivery
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>

            {/* Today's Deliveries List */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Delivery List (Today)</h3>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {todayDeliveries.map((delivery) => (
                  <div key={delivery.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-gray-900">{delivery.customerName}</p>
                        <p className="text-xs text-gray-500">
                          {delivery.id} • {delivery.time}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        delivery.remaining === 0 
                          ? "bg-green-100 text-green-700" 
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {delivery.remaining === 0 ? "Collected" : "Pending"}
                      </span>
                    </div>
                    <div className="flex gap-2 text-xs text-gray-600 mb-2">
                      <span className="bg-gray-100 px-2 py-1 rounded">{delivery.eggType}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">{delivery.quantity} eggs</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                      <div className="text-sm">
                        <span className="text-gray-700">Total: ₹{delivery.total}</span>
                        {delivery.collected > 0 && (
                          <span className="text-green-600 ml-2">• Paid: ₹{delivery.collected}</span>
                        )}
                      </div>
                      {delivery.remaining > 0 && (
                        <span className="text-sm text-red-600">Due: ₹{delivery.remaining}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pending Payments Summary */}
              <div className="mt-6 p-4 bg-yellow-50 rounded-xl">
                <h4 className="text-sm mb-2">Pending Payments Summary</h4>
                <div className="space-y-1 text-sm">
                  {todayDeliveries
                    .filter(d => d.remaining > 0)
                    .map((delivery) => (
                      <div key={delivery.id} className="flex justify-between">
                        <span className="text-gray-700">{delivery.customerName}</span>
                        <span className="text-red-600">₹{delivery.remaining}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="distributor" />
    </div>
  );
}

import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { StatCard } from "../components/StatCard";
import { DollarSign, TrendingUp, AlertCircle, Egg, Users, ShoppingBag } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const salesByCategoryData = [
  { name: "Deshi", value: 12500, fill: "#FFD54F" },
  { name: "Poultry", value: 18300, fill: "#FFA726" },
];

const shopWiseSalesData = [
  { shop: "Shop A", sales: 8500 },
  { shop: "Shop B", sales: 7200 },
  { shop: "Shop C", sales: 6800 },
  { shop: "Shop D", sales: 5900 },
];

const dailyTrendData = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 5100 },
  { day: "Wed", sales: 4800 },
  { day: "Thu", sales: 6200 },
  { day: "Fri", sales: 5800 },
  { day: "Sat", sales: 7100 },
  { day: "Sun", sales: 6500 },
];

const recentOrders = [
  { id: "ORD001", customer: "Hotel Taj", amount: 2400, status: "Paid", shop: "Shop A" },
  { id: "ORD002", customer: "Bakery Sweet", amount: 1800, status: "Pending", shop: "Shop B" },
  { id: "ORD003", customer: "Cafe Morning", amount: 1200, status: "Paid", shop: "Shop C" },
  { id: "ORD004", customer: "Restaurant Park", amount: 3200, status: "Pending", shop: "Shop A" },
];

const pendingPaymentsList = [
  { customer: "Hotel Paradise", amount: 5400, date: "2026-03-20" },
  { customer: "Bakery Fresh", amount: 3200, date: "2026-03-21" },
  { customer: "Restaurant Star", amount: 2800, date: "2026-03-22" },
];

export function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h2>Admin Dashboard</h2>
              <p className="text-sm text-gray-600">Welcome back! Here's your overview</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right text-sm">
                <p className="text-gray-900">Admin User</p>
                <p className="text-gray-500 text-xs">Today: March 24, 2026</p>
              </div>
              <div className="w-10 h-10 bg-[#FFD54F] rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-gray-700" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="Total Sales Today"
              value="₹28,450"
              icon={DollarSign}
              trend="+12.5% from yesterday"
            />
            <StatCard
              title="Total Collection"
              icon={TrendingUp}
              value="₹24,200"
              trend="+8.2% from yesterday"
            />
            <StatCard
              title="Pending Payments"
              icon={AlertCircle}
              value="₹11,400"
              bgColor="bg-red-50"
            />
            <StatCard
              title="Total Eggs Sold"
              icon={Egg}
              value="2,847"
              trend="+156 from yesterday"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Sales by Category */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Sales by Category</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={salesByCategoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ₹${value}`}
                    outerRadius={90}
                    dataKey="value"
                  >
                    {salesByCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Shop-wise Sales */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Shop-wise Sales</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={shopWiseSalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="shop" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#FFA726" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Daily Trend Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <h3 className="mb-4">Daily Sales Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dailyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#FFA726" strokeWidth={3} dot={{ fill: "#FFA726", r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Tables Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 text-gray-600">Order ID</th>
                      <th className="text-left py-3 text-gray-600">Customer</th>
                      <th className="text-left py-3 text-gray-600">Amount</th>
                      <th className="text-left py-3 text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100">
                        <td className="py-3 text-gray-900">{order.id}</td>
                        <td className="py-3 text-gray-900">{order.customer}</td>
                        <td className="py-3 text-gray-900">₹{order.amount}</td>
                        <td className="py-3">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs ${
                            order.status === "Paid" 
                              ? "bg-green-100 text-green-700" 
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pending Payments */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Pending Payments</h3>
              <div className="space-y-3">
                {pendingPaymentsList.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                    <div>
                      <p className="text-gray-900">{payment.customer}</p>
                      <p className="text-xs text-gray-500">{payment.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-red-600">₹{payment.amount}</p>
                      <button className="text-xs text-[#FFA726] hover:underline mt-1">
                        Mark Paid
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="admin" />
    </div>
  );
}

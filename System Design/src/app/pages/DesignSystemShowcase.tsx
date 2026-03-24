import { useState } from "react";
import { 
  DollarSign, 
  Egg, 
  Users, 
  ShoppingBag, 
  Package, 
  Truck,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Edit2,
  Save,
  Plus,
  Minus
} from "lucide-react";

export function DesignSystemShowcase() {
  const [activeTab, setActiveTab] = useState<"colors" | "typography" | "components" | "icons">("colors");

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-3xl p-8 mb-8 shadow-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-[#FFD54F] rounded-2xl flex items-center justify-center">
              <span className="text-4xl">🥚</span>
            </div>
            <div>
              <h1 className="text-[#FFA726]">Megha Sales Design System</h1>
              <p className="text-gray-600">Complete UI Component Library</p>
            </div>
          </div>
          <p className="text-gray-700">
            A modern, clean, mobile-first design system for egg shop management with soft yellow accents, 
            rounded cards, and intuitive interfaces for non-technical users.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="mb-4">Explore the System</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href="/"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🔐</span>
              </div>
              <div>
                <p className="text-gray-900">Login</p>
                <p className="text-xs text-gray-500">Role-based login</p>
              </div>
            </a>

            <a
              href="/admin"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">📊</span>
              </div>
              <div>
                <p className="text-gray-900">Admin Dashboard</p>
                <p className="text-xs text-gray-500">Charts & analytics</p>
              </div>
            </a>

            <a
              href="/staff"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🛒</span>
              </div>
              <div>
                <p className="text-gray-900">Staff Panel</p>
                <p className="text-xs text-gray-500">Fast order entry</p>
              </div>
            </a>

            <a
              href="/distributor"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🚚</span>
              </div>
              <div>
                <p className="text-gray-900">Distributor</p>
                <p className="text-xs text-gray-500">Delivery management</p>
              </div>
            </a>

            <a
              href="/admin/pricing"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">💰</span>
              </div>
              <div>
                <p className="text-gray-900">Pricing</p>
                <p className="text-xs text-gray-500">Manage prices</p>
              </div>
            </a>

            <a
              href="/admin/stock"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <p className="text-gray-900">Stock</p>
                <p className="text-xs text-gray-500">Inventory tracking</p>
              </div>
            </a>

            <a
              href="/admin/payments"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">💳</span>
              </div>
              <div>
                <p className="text-gray-900">Payments</p>
                <p className="text-xs text-gray-500">Pending dues</p>
              </div>
            </a>

            <a
              href="/admin/staff"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <p className="text-gray-900">Staff</p>
                <p className="text-xs text-gray-500">Manage team</p>
              </div>
            </a>

            <a
              href="/admin/shops"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#FFA726] hover:bg-[#FFF9E6] transition-all group"
            >
              <div className="w-10 h-10 bg-[#FFD54F] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🏪</span>
              </div>
              <div>
                <p className="text-gray-900">Shops</p>
                <p className="text-xs text-gray-500">Manage locations</p>
              </div>
            </a>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl p-2 mb-8 shadow-sm border border-gray-100 flex gap-2 overflow-x-auto">
          {(["colors", "typography", "components", "icons"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl transition-all capitalize whitespace-nowrap ${
                activeTab === tab
                  ? "bg-[#FFD54F] text-[#1a1a1a]"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Colors */}
        {activeTab === "colors" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="mb-6">Color Palette</h2>
              
              <h3 className="text-base mb-4">Primary Colors</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="space-y-2">
                  <div className="h-24 bg-[#FFD54F] rounded-xl"></div>
                  <p className="text-sm text-gray-700">Egg Yellow</p>
                  <p className="text-xs text-gray-500">#FFD54F</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-[#FFA726] rounded-xl"></div>
                  <p className="text-sm text-gray-700">Egg Orange</p>
                  <p className="text-xs text-gray-500">#FFA726</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-[#FFF9E6] rounded-xl border border-gray-200"></div>
                  <p className="text-sm text-gray-700">Light Yellow</p>
                  <p className="text-xs text-gray-500">#FFF9E6</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-white rounded-xl border border-gray-200"></div>
                  <p className="text-sm text-gray-700">White</p>
                  <p className="text-xs text-gray-500">#FFFFFF</p>
                </div>
              </div>

              <h3 className="text-base mb-4">Semantic Colors</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="h-24 bg-green-500 rounded-xl"></div>
                  <p className="text-sm text-gray-700">Success Green</p>
                  <p className="text-xs text-gray-500">#4CAF50</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-red-600 rounded-xl"></div>
                  <p className="text-sm text-gray-700">Error Red</p>
                  <p className="text-xs text-gray-500">#DC2626</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-yellow-500 rounded-xl"></div>
                  <p className="text-sm text-gray-700">Warning Yellow</p>
                  <p className="text-xs text-gray-500">#EAB308</p>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-gray-500 rounded-xl"></div>
                  <p className="text-sm text-gray-700">Gray</p>
                  <p className="text-xs text-gray-500">#6B7280</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Typography */}
        {activeTab === "typography" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="mb-6">Typography</h2>
              
              <div className="space-y-6">
                <div>
                  <h1>Heading 1 - Main Title</h1>
                  <p className="text-sm text-gray-500 mt-2">Used for page titles and main headings</p>
                </div>
                
                <div>
                  <h2>Heading 2 - Section Title</h2>
                  <p className="text-sm text-gray-500 mt-2">Used for major sections</p>
                </div>
                
                <div>
                  <h3>Heading 3 - Subsection</h3>
                  <p className="text-sm text-gray-500 mt-2">Used for card titles and subsections</p>
                </div>
                
                <div>
                  <h4>Heading 4 - Small Heading</h4>
                  <p className="text-sm text-gray-500 mt-2">Used for small headings within cards</p>
                </div>
                
                <div>
                  <p>Body Text - Regular paragraph text used throughout the application for content and descriptions.</p>
                  <p className="text-sm text-gray-500 mt-2">Standard body text</p>
                </div>
                
                <div>
                  <p className="text-sm">Small Text - Used for secondary information and metadata</p>
                  <p className="text-sm text-gray-500 mt-2">Secondary text size</p>
                </div>
                
                <div>
                  <p className="text-xs">Extra Small Text - Used for labels and captions</p>
                  <p className="text-sm text-gray-500 mt-2">Smallest text size</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Components */}
        {activeTab === "components" && (
          <div className="space-y-6">
            {/* Buttons */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors">
                  Primary Button
                </button>
                <button className="px-6 py-3 border-2 border-[#FFA726] text-[#FFA726] rounded-xl hover:bg-[#FFF9E6] transition-colors">
                  Secondary Button
                </button>
                <button className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                  Success Button
                </button>
                <button className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  Neutral Button
                </button>
                <button className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                  Danger Button
                </button>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Stat Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm mb-2">Total Sales</p>
                      <h3 className="text-2xl mb-1">₹28,450</h3>
                      <p className="text-green-600 text-xs">+12.5%</p>
                    </div>
                    <div className="bg-[#FFF9E6] p-3 rounded-xl">
                      <DollarSign className="w-6 h-6 text-[#FFA726]" />
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-2xl p-6 shadow-sm border border-green-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-green-700 text-sm mb-2">Eggs Sold</p>
                      <h3 className="text-2xl mb-1">2,847</h3>
                      <p className="text-green-600 text-xs">+156 today</p>
                    </div>
                    <div className="bg-white/50 p-3 rounded-xl">
                      <Egg className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-2xl p-6 shadow-sm border border-red-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-red-700 text-sm mb-2">Pending</p>
                      <h3 className="text-2xl mb-1">₹11,400</h3>
                      <p className="text-red-600 text-xs">8 payments</p>
                    </div>
                    <div className="bg-white/50 p-3 rounded-xl">
                      <AlertCircle className="w-6 h-6 text-red-500" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFF9E6] rounded-2xl p-6 shadow-sm border border-[#FFD54F]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-gray-700 text-sm mb-2">Active Shops</p>
                      <h3 className="text-2xl mb-1">4</h3>
                      <p className="text-gray-600 text-xs">All open</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl">
                      <ShoppingBag className="w-6 h-6 text-[#FFA726]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Inputs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Form Inputs</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-gray-700 mb-2">Text Input</label>
                  <input
                    type="text"
                    placeholder="Enter text..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Number Input</label>
                  <input
                    type="number"
                    placeholder="Enter number..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Button Group</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="py-3 px-4 rounded-xl border-2 border-[#FFA726] bg-[#FFF9E6] text-[#FFA726]">
                      Small
                    </button>
                    <button className="py-3 px-4 rounded-xl border-2 border-gray-200 text-gray-600 hover:border-gray-300">
                      Medium
                    </button>
                    <button className="py-3 px-4 rounded-xl border-2 border-gray-200 text-gray-600 hover:border-gray-300">
                      Large
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badges */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Status Badges</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  Paid
                </span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                  Pending
                </span>
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                  Overdue
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  In Progress
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  Inactive
                </span>
              </div>
            </div>

            {/* Cards */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4">Card Styles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-xl p-4">
                  <h4 className="mb-2">Default Card</h4>
                  <p className="text-sm text-gray-600">Standard card with border</p>
                </div>
                
                <div className="bg-[#FFF9E6] border border-[#FFD54F] rounded-xl p-4">
                  <h4 className="mb-2">Highlighted Card</h4>
                  <p className="text-sm text-gray-600">Card with accent background</p>
                </div>
                
                <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-xl p-4 shadow-lg">
                  <h4 className="mb-2">Premium Card</h4>
                  <p className="text-sm text-gray-600">Card with gradient and shadow</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Icons */}
        {activeTab === "icons" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="mb-4">Icon Library (Lucide React)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                { icon: DollarSign, name: "Money" },
                { icon: Egg, name: "Egg" },
                { icon: Users, name: "Users" },
                { icon: ShoppingBag, name: "Shop" },
                { icon: Package, name: "Stock" },
                { icon: Truck, name: "Delivery" },
                { icon: TrendingUp, name: "Trending" },
                { icon: AlertCircle, name: "Alert" },
                { icon: CheckCircle, name: "Success" },
                { icon: Edit2, name: "Edit" },
                { icon: Save, name: "Save" },
                { icon: Plus, name: "Add" },
              ].map(({ icon: Icon, name }) => (
                <div key={name} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-[#FFF9E6] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#FFA726]" />
                  </div>
                  <p className="text-sm text-gray-600">{name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Design Principles */}
        <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-2xl p-8 shadow-xl border border-[#FFD54F]">
          <h2 className="mb-6">Design Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#FFA726] mb-2">🎯 Mobile-First</h4>
              <p className="text-sm text-gray-600">
                Designed for touch interactions with large buttons and clear tap targets for easy use on mobile devices.
              </p>
            </div>
            <div>
              <h4 className="text-[#FFA726] mb-2">⚡ Fast Entry</h4>
              <p className="text-sm text-gray-600">
                Optimized for speed with auto-calculations, button groups for quick selection, and minimal text input.
              </p>
            </div>
            <div>
              <h4 className="text-[#FFA726] mb-2">🎨 Clean & Simple</h4>
              <p className="text-sm text-gray-600">
                Minimal UI with clear typography, ample white space, and soft colors for a professional look.
              </p>
            </div>
            <div>
              <h4 className="text-[#FFA726] mb-2">♿ Accessible</h4>
              <p className="text-sm text-gray-600">
                Intuitive for non-technical users with clear labels, visual feedback, and logical information hierarchy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
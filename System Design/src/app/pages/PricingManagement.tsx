import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { DollarSign, Edit2, Save } from "lucide-react";

interface PricingData {
  deshi: {
    small: number;
    medium: number;
    large: number;
  };
  poultry: {
    singleYolk: {
      small: number;
      medium: number;
      large: number;
    };
    doubleYolk: {
      small: number;
      medium: number;
      large: number;
    };
    crack: number;
  };
}

export function PricingManagement() {
  const [pricing, setPricing] = useState<PricingData>({
    deshi: {
      small: 10,
      medium: 12,
      large: 14,
    },
    poultry: {
      singleYolk: {
        small: 6,
        medium: 7,
        large: 8,
      },
      doubleYolk: {
        small: 10,
        medium: 12,
        large: 14,
      },
      crack: 4,
    },
  });

  const [editMode, setEditMode] = useState(false);
  const [tempPricing, setTempPricing] = useState(pricing);

  const handleSave = () => {
    setPricing(tempPricing);
    setEditMode(false);
  };

  const handleCancel = () => {
    setTempPricing(pricing);
    setEditMode(false);
  };

  const updatePrice = (path: string[], value: number) => {
    const newPricing = { ...tempPricing };
    let current: any = newPricing;
    
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    
    current[path[path.length - 1]] = value;
    setTempPricing(newPricing);
  };

  const PriceInput = ({ label, value, path }: { label: string; value: number; path: string[] }) => (
    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl">
      <span className="text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-gray-500">₹</span>
        <input
          type="number"
          value={editMode ? value : pricing[path[0] as keyof PricingData][path[1] as any][path[2] as any] || pricing[path[0] as keyof PricingData][path[1] as any]}
          onChange={(e) => updatePrice(path, Number(e.target.value))}
          disabled={!editMode}
          min="0"
          step="0.5"
          className={`w-20 px-3 py-2 rounded-lg border text-right ${
            editMode 
              ? "bg-white border-[#FFA726] focus:outline-none focus:ring-2 focus:ring-[#FFA726]" 
              : "bg-transparent border-transparent"
          }`}
        />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h2>Pricing Management</h2>
              <p className="text-sm text-gray-600">Set prices for different egg categories</p>
            </div>
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Edit Prices
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Deshi Eggs Pricing */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#FFF9E6] rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FFA726]" />
                </div>
                <div>
                  <h3>Deshi Eggs</h3>
                  <p className="text-sm text-gray-600">Traditional eggs pricing</p>
                </div>
              </div>

              <div className="space-y-3">
                <PriceInput label="Small" value={tempPricing.deshi.small} path={["deshi", "small"]} />
                <PriceInput label="Medium" value={tempPricing.deshi.medium} path={["deshi", "medium"]} />
                <PriceInput label="Large" value={tempPricing.deshi.large} path={["deshi", "large"]} />
              </div>
            </div>

            {/* Poultry - Single Yolk */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#FFF9E6] rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FFA726]" />
                </div>
                <div>
                  <h3>Poultry - Single Yolk</h3>
                  <p className="text-sm text-gray-600">Single yolk eggs pricing</p>
                </div>
              </div>

              <div className="space-y-3">
                <PriceInput label="Small" value={tempPricing.poultry.singleYolk.small} path={["poultry", "singleYolk", "small"]} />
                <PriceInput label="Medium" value={tempPricing.poultry.singleYolk.medium} path={["poultry", "singleYolk", "medium"]} />
                <PriceInput label="Large" value={tempPricing.poultry.singleYolk.large} path={["poultry", "singleYolk", "large"]} />
              </div>
            </div>

            {/* Poultry - Double Yolk */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#FFF9E6] rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FFA726]" />
                </div>
                <div>
                  <h3>Poultry - Double Yolk</h3>
                  <p className="text-sm text-gray-600">Double yolk eggs pricing</p>
                </div>
              </div>

              <div className="space-y-3">
                <PriceInput label="Small" value={tempPricing.poultry.doubleYolk.small} path={["poultry", "doubleYolk", "small"]} />
                <PriceInput label="Medium" value={tempPricing.poultry.doubleYolk.medium} path={["poultry", "doubleYolk", "medium"]} />
                <PriceInput label="Large" value={tempPricing.poultry.doubleYolk.large} path={["poultry", "doubleYolk", "large"]} />
              </div>
            </div>

            {/* Poultry - Crack Eggs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#FFF9E6] rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FFA726]" />
                </div>
                <div>
                  <h3>Poultry - Crack Eggs</h3>
                  <p className="text-sm text-gray-600">Cracked eggs pricing (fixed price)</p>
                </div>
              </div>

              <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl">
                <span className="text-gray-700">Price per Egg</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">₹</span>
                  <input
                    type="number"
                    value={editMode ? tempPricing.poultry.crack : pricing.poultry.crack}
                    onChange={(e) => updatePrice(["poultry", "crack"], Number(e.target.value))}
                    disabled={!editMode}
                    min="0"
                    step="0.5"
                    className={`w-20 px-3 py-2 rounded-lg border text-right ${
                      editMode 
                        ? "bg-white border-[#FFA726] focus:outline-none focus:ring-2 focus:ring-[#FFA726]" 
                        : "bg-transparent border-transparent"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Price Comparison Table */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
            <h3 className="mb-4">Price Comparison Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 text-gray-600">Category</th>
                    <th className="text-center py-3 text-gray-600">Small</th>
                    <th className="text-center py-3 text-gray-600">Medium</th>
                    <th className="text-center py-3 text-gray-600">Large</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">Deshi</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.deshi.small}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.deshi.medium}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.deshi.large}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">Poultry - Single Yolk</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.singleYolk.small}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.singleYolk.medium}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.singleYolk.large}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">Poultry - Double Yolk</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.doubleYolk.small}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.doubleYolk.medium}</td>
                    <td className="py-4 text-center text-gray-900">₹{pricing.poultry.doubleYolk.large}</td>
                  </tr>
                  <tr>
                    <td className="py-4 text-gray-900">Poultry - Crack</td>
                    <td colSpan={3} className="py-4 text-center text-gray-900">₹{pricing.poultry.crack} (any size)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="admin" />
    </div>
  );
}

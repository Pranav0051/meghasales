import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { Package, Plus, Minus, TrendingDown } from "lucide-react";

interface StockItem {
  category: string;
  subCategory?: string;
  size: string;
  opening: number;
  sold: number;
  remaining: number;
}

export function StockManagement() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [stockData, setStockData] = useState<StockItem[]>([
    { category: "Deshi", size: "Small", opening: 500, sold: 180, remaining: 320 },
    { category: "Deshi", size: "Medium", opening: 800, sold: 320, remaining: 480 },
    { category: "Deshi", size: "Large", opening: 600, sold: 240, remaining: 360 },
    { category: "Poultry", subCategory: "Single Yolk", size: "Small", opening: 1000, sold: 450, remaining: 550 },
    { category: "Poultry", subCategory: "Single Yolk", size: "Medium", opening: 1200, sold: 580, remaining: 620 },
    { category: "Poultry", subCategory: "Single Yolk", size: "Large", opening: 900, sold: 390, remaining: 510 },
    { category: "Poultry", subCategory: "Double Yolk", size: "Small", opening: 400, sold: 150, remaining: 250 },
    { category: "Poultry", subCategory: "Double Yolk", size: "Medium", opening: 500, sold: 200, remaining: 300 },
    { category: "Poultry", subCategory: "Double Yolk", size: "Large", opening: 350, sold: 140, remaining: 210 },
    { category: "Poultry", subCategory: "Crack", size: "Any", opening: 300, sold: 280, remaining: 20 },
  ]);

  const [editMode, setEditMode] = useState(false);
  const [tempStockData, setTempStockData] = useState(stockData);

  const updateStock = (index: number, field: 'opening' | 'sold', value: number) => {
    const newStock = [...tempStockData];
    newStock[index][field] = value;
    newStock[index].remaining = newStock[index].opening - newStock[index].sold;
    setTempStockData(newStock);
  };

  const handleSave = () => {
    setStockData(tempStockData);
    setEditMode(false);
  };

  const handleCancel = () => {
    setTempStockData(stockData);
    setEditMode(false);
  };

  const totalOpening = stockData.reduce((sum, item) => sum + item.opening, 0);
  const totalSold = stockData.reduce((sum, item) => sum + item.sold, 0);
  const totalRemaining = stockData.reduce((sum, item) => sum + item.remaining, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2>Stock Management</h2>
              <p className="text-sm text-gray-600">Track daily opening stock and usage</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
              />
              {!editMode ? (
                <button
                  onClick={() => setEditMode(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors whitespace-nowrap"
                >
                  Update Stock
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
                    className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Opening Stock</span>
                <Plus className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-2xl text-gray-900">{totalOpening}</p>
              <p className="text-xs text-gray-500 mt-1">eggs</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Sold</span>
                <Minus className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl text-gray-900">{totalSold}</p>
              <p className="text-xs text-gray-500 mt-1">eggs</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Remaining Stock</span>
                <TrendingDown className="w-5 h-5 text-[#FFA726]" />
              </div>
              <p className="text-2xl text-gray-900">{totalRemaining}</p>
              <p className="text-xs text-gray-500 mt-1">eggs</p>
            </div>
          </div>

          {/* Stock Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-gray-700">Category</th>
                    <th className="text-left py-4 px-4 text-gray-700">Sub Category</th>
                    <th className="text-left py-4 px-4 text-gray-700">Size</th>
                    <th className="text-center py-4 px-4 text-gray-700">Opening Stock</th>
                    <th className="text-center py-4 px-4 text-gray-700">Sold</th>
                    <th className="text-center py-4 px-4 text-gray-700">Remaining</th>
                    <th className="text-center py-4 px-4 text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(editMode ? tempStockData : stockData).map((item, index) => {
                    const stockPercentage = (item.remaining / item.opening) * 100;
                    const isLowStock = stockPercentage < 20;
                    
                    return (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4 text-gray-900">{item.category}</td>
                        <td className="py-4 px-4 text-gray-600">{item.subCategory || "-"}</td>
                        <td className="py-4 px-4 text-gray-600">{item.size}</td>
                        <td className="py-4 px-4 text-center">
                          {editMode ? (
                            <input
                              type="number"
                              value={item.opening}
                              onChange={(e) => updateStock(index, 'opening', Number(e.target.value))}
                              min="0"
                              className="w-24 px-3 py-2 border border-[#FFA726] rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-[#FFA726]"
                            />
                          ) : (
                            <span className="text-gray-900">{item.opening}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {editMode ? (
                            <input
                              type="number"
                              value={item.sold}
                              onChange={(e) => updateStock(index, 'sold', Number(e.target.value))}
                              min="0"
                              max={item.opening}
                              className="w-24 px-3 py-2 border border-[#FFA726] rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-[#FFA726]"
                            />
                          ) : (
                            <span className="text-gray-900">{item.sold}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                            {item.remaining}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          {isLowStock ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                              <Package className="w-3 h-3" />
                              Low Stock
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                              <Package className="w-3 h-3" />
                              In Stock
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Low Stock Alert */}
          {stockData.filter(item => (item.remaining / item.opening) * 100 < 20).length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mt-6">
              <h3 className="text-red-900 mb-3">⚠️ Low Stock Alert</h3>
              <div className="space-y-2">
                {stockData
                  .filter(item => (item.remaining / item.opening) * 100 < 20)
                  .map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-red-700">
                        {item.category} {item.subCategory && `- ${item.subCategory}`} ({item.size})
                      </span>
                      <span className="text-red-900">Only {item.remaining} eggs left</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <BottomNav role="admin" />
    </div>
  );
}

import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { Users, Plus, Edit2, Trash2, Phone, Mail } from "lucide-react";

interface Staff {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  joinDate: string;
  status: "active" | "inactive";
}

export function ManageStaff() {
  const [staffList, setStaffList] = useState<Staff[]>([
    {
      id: "STF001",
      name: "Rajesh Kumar",
      role: "Shop Manager",
      phone: "+91 98765 43210",
      email: "rajesh@meghasales.com",
      joinDate: "2026-01-15",
      status: "active"
    },
    {
      id: "STF002",
      name: "Priya Sharma",
      role: "Sales Staff",
      phone: "+91 98765 43211",
      email: "priya@meghasales.com",
      joinDate: "2026-02-01",
      status: "active"
    },
    {
      id: "STF003",
      name: "Amit Patel",
      role: "Distributor",
      phone: "+91 98765 43212",
      email: "amit@meghasales.com",
      joinDate: "2026-01-20",
      status: "active"
    },
    {
      id: "STF004",
      name: "Sneha Reddy",
      role: "Sales Staff",
      phone: "+91 98765 43213",
      email: "sneha@meghasales.com",
      joinDate: "2026-03-01",
      status: "inactive"
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const handleDeleteStaff = (id: string) => {
    if (confirm("Are you sure you want to delete this staff member?")) {
      setStaffList(staffList.filter(staff => staff.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setStaffList(staffList.map(staff =>
      staff.id === id
        ? { ...staff, status: staff.status === "active" ? "inactive" : "active" }
        : staff
    ));
  };

  const activeStaff = staffList.filter(s => s.status === "active").length;
  const inactiveStaff = staffList.filter(s => s.status === "inactive").length;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h2>Manage Staff</h2>
              <p className="text-sm text-gray-600">Add, edit, and manage staff members</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#FFA726] text-white rounded-xl hover:bg-[#FF9800] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Staff
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Staff</span>
                <Users className="w-5 h-5 text-[#FFA726]" />
              </div>
              <p className="text-2xl text-gray-900">{staffList.length}</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 shadow-sm border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-700 text-sm">Active Staff</span>
                <Users className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl text-green-900">{activeStaff}</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 text-sm">Inactive Staff</span>
                <Users className="w-5 h-5 text-gray-500" />
              </div>
              <p className="text-2xl text-gray-900">{inactiveStaff}</p>
            </div>
          </div>

          {/* Staff List */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-gray-700">Staff ID</th>
                    <th className="text-left py-4 px-4 text-gray-700">Name</th>
                    <th className="text-left py-4 px-4 text-gray-700">Role</th>
                    <th className="text-left py-4 px-4 text-gray-700">Contact</th>
                    <th className="text-left py-4 px-4 text-gray-700">Join Date</th>
                    <th className="text-center py-4 px-4 text-gray-700">Status</th>
                    <th className="text-center py-4 px-4 text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {staffList.map((staff) => (
                    <tr key={staff.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-gray-900">{staff.id}</td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="text-gray-900">{staff.name}</p>
                          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                            <Mail className="w-3 h-3" />
                            {staff.email}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-900">{staff.role}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1 text-gray-900">
                          <Phone className="w-3 h-3 text-gray-500" />
                          {staff.phone}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {new Date(staff.joinDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => handleToggleStatus(staff.id)}
                          className={`inline-block px-3 py-1 rounded-full text-xs ${
                            staff.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {staff.status === "active" ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditingStaff(staff)}
                            className="p-2 text-[#FFA726] hover:bg-[#FFF9E6] rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteStaff(staff.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Role Distribution */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
            <h3 className="mb-4">Staff by Role</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Shop Manager", "Sales Staff", "Distributor"].map((role) => {
                const count = staffList.filter(s => s.role === role).length;
                return (
                  <div key={role} className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-gray-600 text-sm mb-1">{role}</p>
                    <p className="text-2xl text-gray-900">{count}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      <BottomNav role="admin" />

      {/* Add Staff Modal Placeholder */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="mb-4">Add New Staff</h3>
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

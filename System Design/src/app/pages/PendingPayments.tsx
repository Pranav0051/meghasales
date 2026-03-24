import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { AlertCircle, CheckCircle, Calendar, Search } from "lucide-react";

interface Payment {
  id: string;
  customerName: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  date: string;
  orderType: string;
  status: "pending" | "paid";
}

export function PendingPayments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "ORD001",
      customerName: "Hotel Paradise",
      totalAmount: 5400,
      paidAmount: 3000,
      remainingAmount: 2400,
      date: "2026-03-20",
      orderType: "Shop",
      status: "pending"
    },
    {
      id: "ORD002",
      customerName: "Bakery Fresh",
      totalAmount: 3200,
      paidAmount: 1500,
      remainingAmount: 1700,
      date: "2026-03-21",
      orderType: "Shop",
      status: "pending"
    },
    {
      id: "DEL001",
      customerName: "Restaurant Star",
      totalAmount: 2800,
      paidAmount: 1000,
      remainingAmount: 1800,
      date: "2026-03-22",
      orderType: "Delivery",
      status: "pending"
    },
    {
      id: "ORD003",
      customerName: "Cafe Morning",
      totalAmount: 1800,
      paidAmount: 800,
      remainingAmount: 1000,
      date: "2026-03-23",
      orderType: "Shop",
      status: "pending"
    },
    {
      id: "DEL002",
      customerName: "Hotel Grand",
      totalAmount: 4200,
      paidAmount: 2200,
      remainingAmount: 2000,
      date: "2026-03-23",
      orderType: "Delivery",
      status: "pending"
    },
  ]);

  const handleMarkAsPaid = (paymentId: string) => {
    setPayments(payments.map(payment => 
      payment.id === paymentId 
        ? { ...payment, status: "paid" as const, paidAmount: payment.totalAmount, remainingAmount: 0 }
        : payment
    ));
  };

  const handlePartialPayment = (paymentId: string, amount: number) => {
    setPayments(payments.map(payment => {
      if (payment.id === paymentId) {
        const newPaidAmount = payment.paidAmount + amount;
        const newRemainingAmount = payment.totalAmount - newPaidAmount;
        return {
          ...payment,
          paidAmount: newPaidAmount,
          remainingAmount: newRemainingAmount,
          status: newRemainingAmount <= 0 ? "paid" as const : "pending" as const
        };
      }
      return payment;
    }));
  };

  const filteredPayments = payments.filter(payment =>
    payment.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingPayments = filteredPayments.filter(p => p.status === "pending");
  const paidPayments = filteredPayments.filter(p => p.status === "paid");

  const totalPending = pendingPayments.reduce((sum, p) => sum + p.remainingAmount, 0);
  const totalPaid = paidPayments.reduce((sum, p) => sum + p.totalAmount, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 flex flex-col pb-20 md:pb-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-40">
          <div>
            <h2>Pending Payments</h2>
            <p className="text-sm text-gray-600">Track and manage customer payments</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-red-50 rounded-2xl p-6 shadow-sm border border-red-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-700 text-sm">Total Pending Amount</span>
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
              <p className="text-2xl text-red-900">₹{totalPending}</p>
              <p className="text-xs text-red-600 mt-1">{pendingPayments.length} pending payments</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 shadow-sm border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-700 text-sm">Collected Today</span>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl text-green-900">₹{totalPaid}</p>
              <p className="text-xs text-green-600 mt-1">{paidPayments.length} payments received</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by customer name or order ID..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
              />
            </div>
          </div>

          {/* Pending Payments */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Pending Payments
            </h3>
            
            {pendingPayments.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <p>All payments cleared! 🎉</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingPayments.map((payment) => (
                  <div key={payment.id} className="border border-gray-200 rounded-xl p-4 hover:border-[#FFA726] transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-gray-900">{payment.customerName}</h4>
                            <p className="text-xs text-gray-500">
                              {payment.id} • {payment.orderType}
                            </p>
                          </div>
                          <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            <Calendar className="w-3 h-3" />
                            {new Date(payment.date).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                          <div>
                            <span className="text-gray-600 block text-xs">Total</span>
                            <span className="text-gray-900">₹{payment.totalAmount}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 block text-xs">Paid</span>
                            <span className="text-green-600">₹{payment.paidAmount}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 block text-xs">Remaining</span>
                            <span className="text-red-600">₹{payment.remainingAmount}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => {
                            const amount = prompt(`Enter amount to collect (Max: ₹${payment.remainingAmount})`);
                            if (amount && Number(amount) > 0 && Number(amount) <= payment.remainingAmount) {
                              handlePartialPayment(payment.id, Number(amount));
                            }
                          }}
                          className="px-4 py-2 border-2 border-[#FFA726] text-[#FFA726] rounded-xl hover:bg-[#FFF9E6] transition-colors text-sm whitespace-nowrap"
                        >
                          Partial Payment
                        </button>
                        <button
                          onClick={() => handleMarkAsPaid(payment.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors text-sm whitespace-nowrap"
                        >
                          Mark as Paid
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recently Paid */}
          {paidPayments.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Recently Paid
              </h3>
              
              <div className="space-y-3">
                {paidPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                    <div>
                      <p className="text-gray-900">{payment.customerName}</p>
                      <p className="text-xs text-gray-500">{payment.id} • {new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-600">₹{payment.totalAmount}</p>
                      <span className="inline-block px-2 py-1 bg-green-200 text-green-800 rounded text-xs mt-1">
                        Paid ✓
                      </span>
                    </div>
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

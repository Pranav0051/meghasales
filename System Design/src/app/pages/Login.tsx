import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Lock } from "lucide-react";

export function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<"admin" | "staff" | "distributor">("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple navigation based on role
    if (selectedRole === "admin") {
      navigate("/admin");
    } else if (selectedRole === "staff") {
      navigate("/staff");
    } else {
      navigate("/distributor");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9E6] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD54F] rounded-2xl mb-4">
              <span className="text-4xl">🥚</span>
            </div>
            <h1 className="text-[#FFA726] mb-2">Megha Sales</h1>
            <p className="text-gray-600 text-sm">Egg Shop Management System</p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-3">Select Role</label>
            <div className="grid grid-cols-3 gap-2">
              {(["admin", "staff", "distributor"] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`py-3 px-2 rounded-xl border-2 transition-all capitalize text-sm ${
                    selectedRole === role
                      ? "border-[#FFA726] bg-[#FFF9E6] text-[#FFA726]"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFA726] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FFA726] text-white py-4 rounded-xl hover:bg-[#FF9800] transition-colors shadow-lg shadow-[#FFA726]/20"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 text-xs mt-6">
            Demo credentials: Any username/password
          </p>

          <div className="mt-4 text-center">
            <a
              href="/design-system"
              className="text-[#FFA726] text-sm hover:underline"
            >
              View Design System →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
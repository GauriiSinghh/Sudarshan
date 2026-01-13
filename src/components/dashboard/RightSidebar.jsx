import React from "react";
import { useNavigate } from "react-router-dom";
// import { supabase } from "../../services/Supabase.js";
import { toast } from "react-toastify";
import {
  ShieldAlert,
  FileText,
  History,
  ShieldCheck,
  Cpu,
  Database,
  Network,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.jsx";

const RightSidebar = ({ user }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const userDetails = {
    unit: "Cyber Command Unit",
  };

  const quickActions = [
    {
      label: "Emergency Report",
      icon: <ShieldAlert size={20} />,
      gradient: "from-red-600 to-red-800",
      hoverGradient: "from-red-700 to-red-900",
    },
    {
      label: "Quick Scan",
      icon: <FileText size={20} />,
      gradient: "from-blue-600 to-purple-700",
      hoverGradient: "from-blue-700 to-purple-800",
    },
    {
      label: "Check Status",
      icon: <History size={20} />,
      gradient: "from-green-600 to-green-800",
      hoverGradient: "from-green-700 to-green-900",
    },
  ];

  const systemStatus = [
    { service: "Threat Detection", status: "Active", color: "text-green-400" },
    { service: "AI Analysis", status: "Online", color: "text-green-400" },
    { service: "CERT Connection", status: "Secure", color: "text-green-400" },
    { service: "Database", status: "Degraded", color: "text-yellow-400" },
  ];

  const recentAlerts = [
    {
      message: "High severity threat detected",
      time: "2 hours ago",
      bg: "bg-red-900/30",
      border: "border-red-500",
      text: "text-red-300",
    },
    {
      message: "New security update available",
      time: "5 hours ago",
      bg: "bg-yellow-900/30",
      border: "border-yellow-500",
      text: "text-yellow-300",
    },
    {
      message: "System backup completed",
      time: "Yesterday",
      bg: "bg-blue-900/30",
      border: "border-blue-500",
      text: "text-blue-300",
    },
  ];

  return (
    <aside className="w-2/6 h-full border-l-2 border-l-white/20 backdrop-blur-md px-5 py-10 overflow-y-auto">
      <div className="flex justify-between items-center">
        <button
          onClick={logout}
          className="-translate-y-5 bg-red-700 px-5 py-3 rounded-xl font-semibold text-lg"
        >
          Logout
        </button>
        <div className="flex justify-end items-center gap-3 mb-8">
          <div className="flex flex-col text-right">
            <h3 className="font-grot font-bold text-2xl leading-6 bg-clip-text bg-gradient-to-r from-white via-[blue] to-white text-transparent">
              {user?.full_name}
            </h3>
            <p className="text-sm font-grot text-end leading-6 text-white">
              {user?.user_type}
            </p>
          </div>
          <div className="w-14 h-14 rounded-xl border-2 border-white flex justify-center items-center overflow-hidden font-grot text-2xl bg-gradient-to-r from-blue-600 to-purple-600">
            {user?.avatar_url ? (
              <img src={user?.avatar_url} alt="Profile" />
            ) : (
              <p>{user?.full_name[0].toUpperCase()}</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-xl font-michroma text-white mb-4">Quick Actions</h3>
        <div className="space-y-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className={`w-full bg-gradient-to-r ${action.gradient} text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 hover:bg-gradient-to-r ${action.hoverGradient} transition-all`}
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="mb-8">
        <h3 className="text-xl font-michroma text-white mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {recentAlerts.map((alert, index) => (
            <div
              key={index}
              className={`${alert.bg} ${alert.border} border p-3 rounded-lg`}
            >
              <p className="text-white text-sm font-grot">{alert.message}</p>
              <p className={`${alert.text} text-xs`}>{alert.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div>
        <h3 className="text-xl font-michroma text-white mb-4">System Status</h3>
        <div className="space-y-2">
          {systemStatus.map((status, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-white font-grot">{status.service}</span>
              <span className={`${status.color} font-grot`}>
                ● {status.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;

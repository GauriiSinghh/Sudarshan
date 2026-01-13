import React from "react";
import {
  LayoutDashboard,
  FileText,
  ShieldAlert,
  CheckCircle,
  Clock,
  History,
  Activity,
  PieChart,
  BarChart,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import BarChartComp from "../../charts/BarChart";
import PieChartComp from "../../charts/PieChart";
const DashboardView = () => {
  const { user } = useAuth();
  const official = user?.role === "OFFICIAL";

  const dashboardStats = [
    {
      label: official ? "Total Cases" : "Your Cases",
      value: "24",
      icon: <FileText className="text-blue-400" />,
      change: official ? "+12%" : null,
      trend: "up",
    },
    {
      label: official ? "Active Threats" : "Threats Detected",
      value: "8",
      icon: <ShieldAlert className="text-red-400" />,
      change: official ? "-3%" : null,
      trend: "down",
    },
    {
      label: "Resolved",
      value: "16",
      icon: <CheckCircle className="text-green-400" />,
      change: official ? "+8%" : null,
      trend: "up",
    },
  ];

  const systemStatus = [
    {
      service: "Threat Detection",
      status: "operational",
      icon: <CheckCircle className="text-green-400" />,
    },
    {
      service: "AI Analysis",
      status: "operational",
      icon: <Activity className="text-green-400" />,
    },
    {
      service: "Database",
      status: "degraded",
      icon: <FileText className="text-yellow-400" />,
    },
    {
      service: "Network",
      status: "operational",
      icon: <Activity className="text-green-400" />,
    },
  ];

  const recentActivities = [
    {
      action: "New threat detected",
      time: "2 mins ago",
      type: "alert",
      icon: <ShieldAlert className="text-red-400" />,
    },
    {
      action: "Case #C-2508 resolved",
      time: "1 hour ago",
      type: "success",
      icon: <CheckCircle className="text-green-400" />,
    },
    {
      action: "System backup completed",
      time: "3 hours ago",
      type: "info",
      icon: <FileText className="text-blue-400" />,
    },
    {
      action: "Security scan initiated",
      time: "5 hours ago",
      type: "info",
      icon: <Activity className="text-purple-400" />,
    },
  ];

  const userDetails = {
    role: "Cybersecurity Analyst",
    unit: "Cyber Command Unit",
    email: "user@defence.mil",
    joined: "January 2024",
    clearance: "Level 4",
  };

  return (
    <div className="space-y-8">
      <h3 className="text-4xl font-michroma text-center text-white mb-6 flex items-center justify-center gap-3">
        <LayoutDashboard size={36} /> {user?.role}
      </h3>

      {/* User Info Card */}
      <div className="p-8 rounded-xl shadow-xl bg-[#171717] border border-white/20 text-white max-w-4xl mx-auto flex flex-col md:flex-row justify-center items-center gap-8">
        {user?.avatar_url ? (
          <img
            src={user?.avatar_url}
            alt="User Profile"
            className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
          />
        ) : (
          <p className="w-28 h-28 rounded-full border-4 flex justify-center items-center text-6xl font-bold border-white shadow-lg">
            {user?.full_name[0].toUpperCase()}
          </p>
        )}

        <div className="flex-1">
          <h2 className="text-3xl font-grot font-bold">{user?.full_name}</h2>
          <p className="text-lg opacity-90 font-grot">
            {user?.user_type} {user?.unit}
          </p>
          <p className="text-sm opacity-80 font-grot">{user?.email}</p>
          <div className="flex gap-4 mt-2">
            <span className="text-sm opacity-80 font-grot">
              Joined: {userDetails.joined}
            </span>
            <span className="text-sm opacity-80 font-grot">
              Clearance: {userDetails.clearance}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {dashboardStats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#171717] border border-white/20 rounded-2xl p-6 text-white"
          >
            <div className="flex justify-between items-start mb-3">
              {stat.icon}
              <span
                className={`text-xs font-grot ${
                  stat.trend === "up" ? "text-green-400" : "text-red-400"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold font-grot">{stat.value}</p>
            <p className="text-white/60 text-sm font-grot">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts and System Status */}
      <div className="flex gap-4 justify-between flex-wrap">
        <div className="w-[350px] border border-white/20 h-[275px] bg-[#171717] rounded-2xl px-5 py-5">
          <div className="flex justify-between items-center">
            <p className="text-white/50 font-grot mb-1">Cases - 24</p>
            <p className="text-white/50 font-grot mb-1">
              Pending - 8 | Completed - 16
            </p>
          </div>
          <div className="flex justify-center items-center mt-2">
            <PieChartComp
              labels={["Completed", "Pending"]}
              showData={["16", "8"]}
            />
          </div>
        </div>

        <div className="w-[350px] border border-white/20 h-[275px] bg-[#171717] rounded-2xl px-5 py-5">
          <div className="flex justify-between items-center">
            <p className="text-white/50 font-grot mb-1">Threats - 12</p>
            <p className="text-white/50 font-grot mb-1">
              High Risk - 8 | Low Risk - 4
            </p>
          </div>
          <div className="flex justify-center items-center mt-4">
            <BarChartComp labels={["High Risk", "Low Risk"]} />
          </div>
        </div>

        {/* System Status */}
        {official && (
          <div className="flex-1 border border-white/20 bg-[#171717] rounded-2xl p-6">
            <h4 className="text-white font-michroma mb-4 flex items-center gap-2">
              <Activity size={20} /> System Status
            </h4>
            <div className="space-y-3">
              {systemStatus.map((service, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {service.icon}
                    <span className="text-white font-grot">
                      {service.service}
                    </span>
                  </div>
                  <span
                    className={`text-sm font-grot ${
                      service.status === "operational"
                        ? "text-green-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {service.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="border border-white/20 bg-[#171717] rounded-2xl p-6">
        <h4 className="text-white font-michroma mb-4 flex items-center gap-2">
          <History size={20} /> Recent Activity
        </h4>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg"
            >
              {activity.icon}
              <div className="flex-1">
                <p className="text-white font-grot text-sm">
                  {activity.action}
                </p>
                <p className="text-white/60 text-xs">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;

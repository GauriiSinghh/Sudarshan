import React from "react";
import {
  Bell,
  Search,
  Filter,
  RefreshCw,
  ShieldAlert,
  FileText,
  Server,
  BookOpen,
  AlertTriangle,
  CheckCircle,
  X,
} from "lucide-react";

const NotificationsView = () => {
  const notifications = [
    {
      id: 1,
      title: "New Threat Intelligence Update",
      message:
        "Latest threat signatures and IOCs have been updated in the system",
      time: "10 minutes ago",
      type: "security",
      read: false,
      icon: <ShieldAlert className="text-red-400" />,
    },
    {
      id: 2,
      title: "Case Status Update - C-2503",
      message:
        "Your complaint has been analyzed and assigned to CERT Team Gamma",
      time: "2 hours ago",
      type: "case",
      read: false,
      icon: <FileText className="text-blue-400" />,
    },
    {
      id: 3,
      title: "System Maintenance Scheduled",
      message:
        "Portal maintenance scheduled for tonight 02:00-04:00 AM. Minimal disruption expected.",
      time: "5 hours ago",
      type: "system",
      read: true,
      icon: <Server className="text-yellow-400" />,
    },
    {
      id: 4,
      title: "Security Training Available",
      message:
        "New advanced cybersecurity training module is now available in your dashboard",
      time: "1 day ago",
      type: "training",
      read: true,
      icon: <BookOpen className="text-green-400" />,
    },
    {
      id: 5,
      title: "Emergency Protocol Update",
      message:
        "Updated emergency response protocols have been published. Please review.",
      time: "2 days ago",
      type: "alert",
      read: true,
      icon: <AlertTriangle className="text-orange-400" />,
    },
  ];

  const typeColors = {
    security: "bg-red-600",
    case: "bg-blue-600",
    system: "bg-yellow-600",
    training: "bg-green-600",
    alert: "bg-orange-600",
  };

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <Bell size={36} /> Notifications
      </h3>

      {/* Notification Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Total</p>
          <p className="text-2xl font-bold text-white mt-1">48</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Unread</p>
          <p className="text-2xl font-bold text-red-400 mt-1">12</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Critical</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">5</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Today</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">8</p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-white text-xl font-grot">Alerts & Updates</p>
        <div className="flex gap-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-grot flex items-center gap-2 transition-all">
            <RefreshCw size={18} />
            Mark All Read
          </button>
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer">
            <Filter size={20} className="text-white" />
            <span className="text-white font-grot">Filter</span>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-5 rounded-xl shadow-lg text-white bg-[#171717] border border-white/10 hover:bg-white/5 transition-all ${
              !notification.read ? "border-l-4 border-l-yellow-500" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">{notification.icon}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold">{notification.title}</h4>
                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <span className="text-xs bg-yellow-600 px-2 py-1 rounded">
                        NEW
                      </span>
                    )}
                    <X
                      size={16}
                      className="text-white/50 cursor-pointer hover:text-white"
                    />
                  </div>
                </div>
                <p className="text-white/70 mb-3">{notification.message}</p>
                <div className="flex justify-between items-center">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      typeColors[notification.type]
                    }`}
                  >
                    {notification.type.toUpperCase()}
                  </span>
                  <span className="text-white/60 text-sm">
                    {notification.time}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Notification Settings */}
      <div className="mt-8 bg-[#171717] p-6 rounded-xl border border-white/10">
        <h4 className="text-white font-michroma mb-4">
          Notification Preferences
        </h4>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg">
              <div>
                <p className="text-white font-grot">Security Alerts</p>
                <p className="text-white/60 text-sm">
                  Critical threat notifications
                </p>
              </div>
              <div className="w-12 h-6 rounded-full bg-green-500 relative cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 right-1"></div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg">
              <div>
                <p className="text-white font-grot">Case Updates</p>
                <p className="text-white/60 text-sm">
                  Complaint status changes
                </p>
              </div>
              <div className="w-12 h-6 rounded-full bg-green-500 relative cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 right-1"></div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg">
              <div>
                <p className="text-white font-grot">System Notifications</p>
                <p className="text-white/60 text-sm">Maintenance & updates</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-gray-600 relative cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 left-1"></div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg">
              <div>
                <p className="text-white font-grot">Training Alerts</p>
                <p className="text-white/60 text-sm">New courses & deadlines</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-green-500 relative cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 right-1"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsView;

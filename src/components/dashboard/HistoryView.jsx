import React from "react";
import {
  History,
  Search,
  Filter,
  Lock,
  FileText,
  BarChart3,
  Download,
  CheckCircle,
} from "lucide-react";

const HistoryView = () => {
  const history = [
    {
      id: 1,
      activity: "Logged into secure portal",
      date: "2025-01-15 08:30 AM",
      details: "Successful authentication from registered device",
      icon: <Lock className="text-green-400" />,
      type: "login",
    },
    {
      id: 2,
      activity: "Filed new complaint #C-2507",
      date: "2025-01-15 10:15 AM",
      details: "Phishing attempt reported and submitted for analysis",
      icon: <FileText className="text-blue-400" />,
      type: "complaint",
    },
    {
      id: 3,
      activity: "Viewed threat intelligence report",
      date: "2025-01-15 11:45 AM",
      details: "Accessed latest threat landscape analysis",
      icon: <BarChart3 className="text-purple-400" />,
      type: "view",
    },
    {
      id: 4,
      activity: "Downloaded security guidelines",
      date: "2025-01-15 02:20 PM",
      details: "Updated OPSEC protocols downloaded",
      icon: <Download className="text-yellow-400" />,
      type: "download",
    },
    {
      id: 5,
      activity: "Completed security training module",
      date: "2025-01-14 04:15 PM",
      details: "Advanced threat detection course completed",
      icon: <CheckCircle className="text-green-400" />,
      type: "training",
    },
  ];

  const activityTypes = {
    login: "bg-green-600",
    complaint: "bg-blue-600",
    view: "bg-purple-600",
    download: "bg-yellow-600",
    training: "bg-green-600",
  };

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <History size={36} /> Activity History
      </h3>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#171717] p-5 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Total Activities</p>
          <p className="text-3xl font-bold text-white mt-2">156</p>
        </div>
        <div className="bg-[#171717] p-5 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">This Week</p>
          <p className="text-3xl font-bold text-white mt-2">24</p>
        </div>
        <div className="bg-[#171717] p-5 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Reports Filed</p>
          <p className="text-3xl font-bold text-white mt-2">12</p>
        </div>
        <div className="bg-[#171717] p-5 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Training Completed</p>
          <p className="text-3xl font-bold text-white mt-2">8</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-white text-xl font-grot">Recent Activities</p>
        <div className="flex gap-3">
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2">
            <Search size={20} className="text-white" />
            <input
              type="text"
              placeholder="Search history..."
              className="bg-transparent outline-none text-white font-grot"
            />
          </div>
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer">
            <Filter size={20} className="text-white" />
            <span className="text-white font-grot">Filter</span>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-xl shadow-lg text-white bg-[#171717] border border-white/10 hover:bg-white/5 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">{item.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    {item.activity}
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        activityTypes[item.type]
                      }`}
                    >
                      {item.type.toUpperCase()}
                    </span>
                  </h4>
                  <span className="text-white/60 text-sm">{item.date}</span>
                </div>
                <p className="text-white/70 text-sm">{item.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Export Options */}
      <div className="mt-8 bg-[#171717] p-5 rounded-xl border border-white/10">
        <h4 className="text-white font-michroma mb-4">Export History</h4>
        <div className="grid grid-cols-3 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <Download size={18} />
            Export as PDF
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <FileText size={18} />
            Export as CSV
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <BarChart3 size={18} />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;

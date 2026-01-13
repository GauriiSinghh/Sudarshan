import React from "react";
import {
  ShieldAlert,
  Shield,
  ShieldCheck,
  Search,
  Filter,
  AlertCircle,
} from "lucide-react";

const ThreatsView = () => {
  const threats = [
    {
      id: 1,
      type: "Advanced Persistent Threat",
      severity: "Critical",
      detected: "2025-01-15 14:30",
      caseNo: "C-2501",
      status: "Active",
      source: "External Network",
    },
    {
      id: 2,
      type: "Ransomware Attack",
      severity: "Critical",
      detected: "2025-01-15 10:15",
      caseNo: "C-2502",
      status: "Contained",
      source: "Email Attachment",
    },
    {
      id: 3,
      type: "DDoS Attack",
      severity: "High",
      detected: "2025-01-14 16:45",
      caseNo: "C-2503",
      status: "Mitigated",
      source: "Bot Network",
    },
    {
      id: 4,
      type: "Phishing Campaign",
      severity: "Medium",
      detected: "2025-01-14 09:20",
      caseNo: "C-2504",
      status: "Monitored",
      source: "Fake Domain",
    },
    {
      id: 5,
      type: "Insider Threat",
      severity: "High",
      detected: "2025-01-13 11:30",
      caseNo: "C-2505",
      status: "Investigating",
      source: "Internal User",
    },
    {
      id: 6,
      type: "Zero-Day Exploit",
      severity: "Critical",
      detected: "2025-01-13 08:15",
      caseNo: "C-2506",
      status: "Patched",
      source: "Vulnerability Scan",
    },
  ];

  const severityColors = {
    Critical: "from-red-600 via-red-700 to-red-900",
    High: "from-orange-600 via-orange-700 to-orange-900",
    Medium: "from-yellow-500 via-yellow-600 to-yellow-800",
    Low: "from-green-600 via-green-700 to-green-900",
  };

  const statusColors = {
    Active: "bg-red-600",
    Contained: "bg-yellow-600",
    Mitigated: "bg-green-600",
    Monitored: "bg-blue-600",
    Investigating: "bg-purple-600",
    Patched: "bg-green-700",
  };

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <ShieldAlert size={36} /> Threat Intelligence
      </h3>

      {/* Threat Overview Cards */}
      <div className="mb-8 w-full flex justify-between items-center gap-5">
        <div className="bg-[#171717] w-[300px] h-[175px] px-5 py-4 rounded-xl relative flex-1">
          <p className="text-white/70">Total Findings</p>
          <h3 className="text-5xl mt-1 text-white">20</h3>
          <p className="mt-1 text-white/50">After scanning all assets</p>
          <div className="absolute top-5 right-5">
            <Shield size={30} className="text-blue-400" />
          </div>
        </div>

        <div className="bg-[#171717] w-[300px] h-[175px] px-5 py-4 rounded-xl relative flex-1">
          <p className="text-white/70">Critical Issues</p>
          <h3 className="text-5xl mt-1 text-white">6</h3>
          <p className="mt-1 text-white/50">Require immediate action</p>
          <div className="absolute top-5 right-5">
            <ShieldAlert size={30} className="text-red-400" />
          </div>
        </div>

        <div className="bg-[#171717] w-[300px] h-[175px] px-5 py-4 rounded-xl relative flex-1">
          <p className="text-white/70">Resolved Threats</p>
          <h3 className="text-5xl mt-1 text-white">14</h3>
          <p className="mt-1 text-white/50">Successfully mitigated</p>
          <div className="absolute top-5 right-5">
            <ShieldCheck size={30} className="text-green-400" />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-white text-xl font-grot">Active Threats</p>
        <div className="flex gap-3">
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2">
            <Search size={20} className="text-white" />
            <input
              type="text"
              placeholder="Search threats..."
              className="bg-transparent outline-none text-white font-grot"
            />
          </div>
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer">
            <Filter size={20} className="text-white" />
            <span className="text-white font-grot">Filter</span>
          </div>
        </div>
      </div>

      {/* Threats Grid */}
      <div className="grid grid-cols-2 gap-5">
        {threats.map((threat) => (
          <div
            key={threat.id}
            className={`p-5 rounded-xl shadow-lg text-white bg-gradient-to-r ${
              severityColors[threat.severity] || "from-gray-500 to-gray-700"
            } border border-white/10 hover:scale-105 transition-transform duration-200`}
          >
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <AlertCircle size={20} />
                {threat.type}
              </h4>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  statusColors[threat.status]
                }`}
              >
                {threat.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white/80 text-sm">Case No:</span>
                <span className="font-semibold">{threat.caseNo}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80 text-sm">Severity:</span>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    threat.severity === "Critical"
                      ? "bg-red-600"
                      : threat.severity === "High"
                      ? "bg-orange-600"
                      : "bg-yellow-600"
                  }`}
                >
                  {threat.severity}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80 text-sm">Detected:</span>
                <span className="text-sm">{threat.detected}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80 text-sm">Source:</span>
                <span className="text-sm text-right">{threat.source}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-white/20">
              <button className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 rounded text-sm font-grot transition-all">
                Analyze
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-grot transition-all">
                Details
              </button>
              <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded text-sm font-grot transition-all">
                Escalate
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Threat Statistics */}
      <div className="mt-8 grid grid-cols-3 gap-5">
        <div className="bg-[#171717] p-5 rounded-xl border border-white/10">
          <h4 className="text-white font-michroma mb-3 flex items-center gap-2">
            <ShieldAlert size={20} /> Severity Distribution
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Critical</span>
              <span className="text-red-400 font-bold">3</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">High</span>
              <span className="text-orange-400 font-bold">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Medium</span>
              <span className="text-yellow-400 font-bold">1</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Low</span>
              <span className="text-green-400 font-bold">0</span>
            </div>
          </div>
        </div>

        <div className="bg-[#171717] p-5 rounded-xl border border-white/10">
          <h4 className="text-white font-michroma mb-3 flex items-center gap-2">
            <AlertCircle size={20} /> Status Overview
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Active</span>
              <span className="text-red-400 font-bold">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Contained</span>
              <span className="text-yellow-400 font-bold">1</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Mitigated</span>
              <span className="text-green-400 font-bold">3</span>
            </div>
          </div>
        </div>

        <div className="bg-[#171717] p-5 rounded-xl border border-white/10">
          <h4 className="text-white font-michroma mb-3 flex items-center gap-2">
            <ShieldCheck size={20} /> Response Metrics
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Avg. Response Time</span>
              <span className="text-blue-400 font-bold">2.4h</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Success Rate</span>
              <span className="text-green-400 font-bold">87%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">False Positives</span>
              <span className="text-yellow-400 font-bold">2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-[#171717] p-5 rounded-xl border border-white/10">
        <h4 className="text-white font-michroma mb-4">
          Threat Management Actions
        </h4>
        <div className="grid grid-cols-4 gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <ShieldAlert size={18} />
            Emergency Scan
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <Search size={18} />
            Deep Analysis
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <Filter size={18} />
            Export Report
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
            <ShieldCheck size={18} />
            Update Signatures
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThreatsView;

import React from "react";
import {
  Mail,
  Search,
  Filter,
  Star,
  Download,
  Reply,
  Archive,
  Trash2,
} from "lucide-react";

const InboxView = () => {
  const inboxMessages = [
    {
      id: 1,
      from: "CERT-Army Command",
      subject: "Case Resolution: C-2502 - Data Breach Attempt",
      preview:
        "Your reported incident has been successfully resolved. The threat has been contained and all systems are secure...",
      time: "2025-01-15 14:30",
      read: false,
      priority: "high",
      attachments: true,
    },
    {
      id: 2,
      from: "Security Team",
      subject: "Weekly Threat Report Available",
      preview:
        "The weekly threat intelligence report for your region is now available for download...",
      time: "2025-01-15 11:15",
      read: true,
      priority: "medium",
      attachments: true,
    },
    {
      id: 3,
      from: "Training Department",
      subject: "Advanced OPSEC Training Completion",
      preview:
        "Congratulations! You have successfully completed the Advanced Operational Security training module...",
      time: "2025-01-14 16:45",
      read: true,
      priority: "low",
      attachments: false,
    },
    {
      id: 4,
      from: "System Administrator",
      subject: "Portal Update Notification",
      preview:
        "New security features have been deployed to enhance your portal experience and protection...",
      time: "2025-01-14 09:20",
      read: true,
      priority: "medium",
      attachments: true,
    },
  ];

  const priorityColors = {
    high: "bg-red-600",
    medium: "bg-yellow-600",
    low: "bg-green-600",
  };

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <Mail size={36} /> Secure Inbox
      </h3>

      {/* Inbox Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Total Messages</p>
          <p className="text-2xl font-bold text-white mt-1">24</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">Unread</p>
          <p className="text-2xl font-bold text-red-400 mt-1">3</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">High Priority</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">5</p>
        </div>
        <div className="bg-[#171717] p-4 rounded-xl border border-white/10 text-center">
          <p className="text-white/70 text-sm">With Attachments</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">8</p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-grot flex items-center gap-2 transition-all">
            <Reply size={18} />
            Reply
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-grot flex items-center gap-2 transition-all">
            <Archive size={18} />
            Archive
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-grot flex items-center gap-2 transition-all">
            <Trash2 size={18} />
            Delete
          </button>
        </div>

        <div className="flex gap-3">
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2">
            <Search size={20} className="text-white" />
            <input
              type="text"
              placeholder="Search messages..."
              className="bg-transparent outline-none text-white font-grot"
            />
          </div>
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer">
            <Filter size={20} className="text-white" />
            <span className="text-white font-grot">Filter</span>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-3">
        {inboxMessages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-xl text-white bg-[#171717] border border-white/10 hover:bg-white/5 transition-all ${
              !message.read ? "border-l-4 border-l-blue-500" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <input type="checkbox" className="rounded" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <h4 className="font-bold text-lg flex items-center gap-2">
                      {message.from}
                      {message.priority === "high" && (
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            priorityColors[message.priority]
                          }`}
                        >
                          High Priority
                        </span>
                      )}
                    </h4>
                    {!message.read && (
                      <span className="text-xs bg-blue-600 px-2 py-1 rounded">
                        UNREAD
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {message.attachments && (
                      <Download size={16} className="text-blue-400" />
                    )}
                    <Star
                      size={16}
                      className="text-yellow-400 cursor-pointer"
                    />
                    <span className="text-white/60 text-sm">
                      {message.time}
                    </span>
                  </div>
                </div>

                <p className="text-white/80 font-semibold mb-1">
                  {message.subject}
                </p>
                <p className="text-white/70 text-sm">{message.preview}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-[#171717] p-5 rounded-xl border border-white/10">
        <h4 className="text-white font-michroma mb-4">Quick Actions</h4>
        <div className="grid grid-cols-4 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-grot transition-all">
            Compose New
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-grot transition-all">
            Mark All Read
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-grot transition-all">
            Export Inbox
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-grot transition-all">
            Empty Trash
          </button>
        </div>
      </div>
    </div>
  );
};

export default InboxView;


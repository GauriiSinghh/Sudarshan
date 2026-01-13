import React from "react";
import {
  Settings,
  Lock,
  Bell,
  Shield,
  User,
  Key,
  Download,
  Trash2,
} from "lucide-react";

const SettingsView = () => {
  const settingsSections = [
    {
      title: "Security Preferences",
      icon: <Lock className="text-blue-400" />,
      settings: [
        {
          name: "Two-Factor Authentication",
          enabled: true,
          description: "Require 2FA for all logins",
        },
        {
          name: "Session Timeout",
          value: "30 minutes",
          description: "Automatic logout after inactivity",
        },
        {
          name: "Login Notifications",
          enabled: true,
          description: "Alert on new device login",
        },
      ],
    },
    {
      title: "Notification Settings",
      icon: <Bell className="text-purple-400" />,
      settings: [
        {
          name: "Email Alerts",
          enabled: true,
          description: "Receive email notifications",
        },
        {
          name: "SMS Alerts",
          enabled: false,
          description: "Critical alerts via SMS",
        },
        {
          name: "Push Notifications",
          enabled: true,
          description: "Browser push notifications",
        },
      ],
    },
    {
      title: "Privacy & Data",
      icon: <Shield className="text-green-400" />,
      settings: [
        {
          name: "Data Retention",
          value: "2 years",
          description: "How long we keep your data",
        },
        {
          name: "Analytics",
          enabled: true,
          description: "Help improve our services",
        },
        {
          name: "Third-party Sharing",
          enabled: false,
          description: "Share data with partners",
        },
      ],
    },
  ];

  return (
    <div className="font-grot">
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <Settings size={36} /> Settings & Preferences
      </h3>

      <div className="max-w-4xl mx-auto space-y-6">
        {settingsSections.map((section, index) => (
          <div
            key={index}
            className="bg-[#171717] border border-white/10 rounded-2xl p-6"
          >
            <h4 className="text-2xl font-michroma text-white mb-4 flex items-center gap-3">
              {section.icon}
              {section.title}
            </h4>
            <div className="space-y-4">
              {section.settings.map((setting, settingIndex) => (
                <div
                  key={settingIndex}
                  className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg"
                >
                  <div>
                    <p className="text-white font-grot">{setting.name}</p>
                    <p className="text-white/60 text-sm">
                      {setting.description}
                    </p>
                  </div>
                  <div>
                    {typeof setting.enabled === "boolean" ? (
                      <div
                        className={`w-12 h-6 rounded-full relative cursor-pointer ${
                          setting.enabled ? "bg-green-500" : "bg-gray-600"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                            setting.enabled ? "right-1" : "left-1"
                          }`}
                        ></div>
                      </div>
                    ) : (
                      <span className="text-white font-grot bg-blue-600 px-3 py-1 rounded">
                        {setting.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Account Actions */}
        <div className="bg-[#171717] border border-white/10 rounded-2xl p-6">
          <h4 className="text-2xl font-michroma text-white mb-4 flex items-center gap-3">
            <User className="text-cyan-400" /> Account Actions
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
              <User size={18} />
              Update Profile
            </button>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
              <Key size={18} />
              Change Password
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
              <Download size={18} />
              Download Data
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-grot flex items-center justify-center gap-2 transition-all">
              <Trash2 size={18} />
              Delete Account
            </button>
          </div>
        </div>

        {/* System Information */}
        <div className="bg-[#171717] border border-white/10 rounded-2xl p-6">
          <h4 className="text-2xl font-michroma text-white mb-4">
            System Information
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-white/70">Portal Version</span>
                <span className="text-white">v2.4.1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Last Updated</span>
                <span className="text-white">2025-01-10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Security Level</span>
                <span className="text-green-400">Maximum</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-white/70">Data Center</span>
                <span className="text-white">DEF-CLOUD-04</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Encryption</span>
                <span className="text-green-400">AES-256</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Compliance</span>
                <span className="text-blue-400">ISO 27001</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;

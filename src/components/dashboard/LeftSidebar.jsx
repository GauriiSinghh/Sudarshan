import React from "react";
import { Link } from "react-router-dom";
import {
  House,
  LayoutDashboard,
  FileText,
  AlertCircle,
  History,
  HelpCircle,
  Mail,
  Bell,
  Settings,
} from "lucide-react";

const LeftSidebar = ({ activeLink, setActiveLink }) => {
  const mainLinks = [
    { name: "Home", icon: <House strokeWidth={1.5} />, link: "/" },
    { name: "Dashboard", icon: <LayoutDashboard strokeWidth={1.5} /> },
    { name: "Complaints", icon: <FileText strokeWidth={1.5} /> },
    { name: "Threats", icon: <AlertCircle strokeWidth={1.5} /> },
    { name: "History", icon: <History strokeWidth={1.5} /> },
    { name: "Get Help", icon: <HelpCircle strokeWidth={1.5} /> },
  ];

  const insightLinks = [
    { name: "Inbox", icon: <Mail strokeWidth={1.5} /> },
    { name: "Notifications", icon: <Bell strokeWidth={1.5} /> },
    { name: "Settings", icon: <Settings strokeWidth={1.5} /> },
  ];

  return (
    <aside className="w-1/6 h-full border-r-2 border-r-white/20 backdrop-blur-md px-5 py-10">
      <div className="text-3xl font-zen bg-gradient-to-r from-[white] via-[blue] to-[white] bg-clip-text text-transparent text-center mb-16">
        Sudarshan
      </div>

      <div className="overflow-y-auto max-h-[calc(100vh-150px)] flex flex-col">
        <div className="flex flex-col justify-center items-start">
          <h3 className="text-2xl font-grot mb-8 ml-5">Explore</h3>
          <div className="w-full flex flex-col gap-2">
            {mainLinks.map((item) => (
              <Link
                to={item.link || "#"}
                key={item.name}
                onClick={() => setActiveLink(item.name)}
                className={`flex justify-start items-center gap-2 cursor-pointer transition-all duration-200 ${
                  activeLink === item.name
                    ? "bg-gradient-to-r from-[#03023e] via-[#160078] to-[#7226ff]"
                    : "hover:bg-gradient-to-r hover:from-[#03023e] hover:via-[#160078] hover:to-[#7226ff]"
                } px-5 py-4 rounded-xl`}
              >
                {item.icon}
                <span className="font-grot text-xl">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <hr className="mt-5 opacity-50" />

        <div className="flex flex-col justify-center items-start mt-5">
          <h3 className="text-2xl font-grot mb-8 ml-5">Insights</h3>
          <div className="w-full flex flex-col gap-2">
            {insightLinks.map((item) => (
              <div
                key={item.name}
                onClick={() => setActiveLink(item.name)}
                className={`flex justify-start items-center gap-2 cursor-pointer transition-all duration-200 ${
                  activeLink === item.name
                    ? "bg-gradient-to-r from-[#03023e] via-[#160078] to-[#7226ff]"
                    : "hover:bg-gradient-to-r hover:from-[#03023e] hover:via-[#160078] hover:to-[#7226ff]"
                } px-5 py-4 rounded-xl`}
              >
                {item.icon}
                <span className="font-grot text-xl">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LeftSidebar;

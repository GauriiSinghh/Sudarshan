import React from "react";
import LeftSidebar from "../components/dashboard/LeftSidebar";
import RightSidebar from "../components/dashboard/RightSidebar";

const DashboardLayout = ({ children, activeLink, setActiveLink, user }) => {
  return (
    <div className="w-full h-[100vh] flex justify-between items-start">
      <LeftSidebar activeLink={activeLink} setActiveLink={setActiveLink} />

      <div className="w-3/6 h-full px-5 py-10 overflow-y-auto">{children}</div>

      <RightSidebar user={user} />
    </div>
  );
};

export default DashboardLayout;

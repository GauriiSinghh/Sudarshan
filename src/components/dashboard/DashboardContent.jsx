import React from "react";
import DashboardView from "./DashboardView";
import ComplaintsView from "./ComplaintsView";
import ThreatsView from "./ThreatsView";
import HistoryView from "./HistoryView";
import HelpView from "./HelpView";
import InboxView from "./InboxView";
import NotificationsView from "./NotificationsView";
import SettingsView from "./SettingsView";

const DashboardContent = ({ activeLink }) => {
  const renderContent = () => {
    switch (activeLink) {
      case "Dashboard":
        return <DashboardView />;
      case "Complaints":
        return <ComplaintsView />;
      case "Threats":
        return <ThreatsView />;
      case "History":
        return <HistoryView />;
      case "Get Help":
        return <HelpView />;
      case "Inbox":
        return <InboxView />;
      case "Notifications":
        return <NotificationsView />;
      case "Settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return <div>{renderContent()}</div>;
};

export default DashboardContent;

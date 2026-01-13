import React, { useState } from "react";
import GridBackground from "../components/GridBackground";
import { useAuth } from "../contexts/AuthContext";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardContent from "../components/dashboard/DashboardContent";

const DashboardPage = () => {
  const [activeLink, setActiveLink] = useState("Dashboard");
  const { user } = useAuth();

  return (
    <GridBackground>
      <DashboardLayout
        activeLink={activeLink}
        setActiveLink={setActiveLink}
        user={user}
      >
        <DashboardContent activeLink={activeLink} />
      </DashboardLayout>
    </GridBackground>
  );
};

export default DashboardPage;

import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import LoginPage from "./pages/Authentication/LoginPage";
import Navbar from "./components/Navbar";
import HomePage from "./pages/Home/HomePage";
import DashboardPage from "./pages/DashboardPage";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./pages/Authentication/ProtectedRoute";

const App = () => {
  const location = useLocation();
  const hideNavbarRoutes = ["/dashboard"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      <ToastContainer />
      {!shouldHideNavbar && <Navbar />}
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<HomePage />} />

        {/* Login Page bypassed, redirects to dashboard */}
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard accessible directly */}
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </>
  );
};

export default App;

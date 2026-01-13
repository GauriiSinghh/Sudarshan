import React, { useContext, useState } from "react";
import { House, Send, ShieldAlert, User, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/UseToast";

const Navbar = () => {
  const toast = useToast();
  const [activeLink, setActiveLink] = useState("Home");
  const { user } = useAuth();
  console.log(user);

  return (
    <div className="fixed top-0 left-0 w-full h-[100px] flex justify-between items-center px-10 z-50 backdrop-blur-md bg-transparent overflow-hidden">
      {/* 🔹 Gradient Glow Effects */}
      <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-gradient-to-br from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-gradient-to-bl from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      {/* 🔹 Logo */}
      <div className="text-3xl font-zen bg-gradient-to-r from-[white] via-[blue] to-[white] bg-clip-text text-transparent relative z-10">
        Sudarshan
      </div>

      {/* 🔹 Nav Links */}
      <div className="flex justify-center items-center bg-[#1e1a20] rounded-xl relative z-10">
        <div
          onClick={() => setActiveLink("Home")}
          className={`flex justify-center items-center gap-1 cursor-pointer ${
            activeLink === "Home" ? "border-white/20 border-2" : ""
          } px-5 py-4 rounded-xl`}
        >
          <House strokeWidth={1.5} />
          <span className="font-grot text-lg">Home</span>
        </div>
        <div
          onClick={() => {
            setActiveLink("File Complaint");
            toast.warning("This feature will be available soon...");
          }}
          className={`flex justify-center items-center gap-1 cursor-pointer ${
            activeLink === "File Complaint" ? "border-white/20 border-2" : ""
          } px-5 py-4 rounded-xl`}
        >
          <Send strokeWidth={1.5} />
          <span className="font-grot text-lg">File Complaint</span>
        </div>
        <div
          onClick={() => setActiveLink("Threats")}
          className={`flex justify-center items-center gap-1 cursor-pointer ${
            activeLink === "Threats" ? "border-white/20 border-2" : ""
          } px-5 py-4 rounded-xl`}
        >
          <ShieldAlert strokeWidth={1.5} />
          <span className="font-grot text-lg">Threats</span>
        </div>
        <div
          onClick={() => setActiveLink("Contact")}
          className={`flex justify-center items-center gap-1 cursor-pointer ${
            activeLink === "Contact" ? "border-white/20 border-2" : ""
          } px-5 py-4 rounded-xl`}
        >
          <User strokeWidth={1.5} />
          <span className="font-grot text-lg">Contact</span>
        </div>
      </div>

      {/* 🔹 Right Icons */}
      <div className="flex gap-5 justify-center items-center relative z-10">
        <div className="bg-[#1e1a20] w-14 h-14 rounded-full flex justify-center items-center border border-white/50">
          <Bell strokeWidth={1.5} />
        </div>
        {user ? (
          <Link
            to="/dashboard"
            className="bg-[#1e1a20] w-14 h-14 rounded-full flex justify-center items-center font-orbiton text-2xl cursor-pointer border border-white/50"
          >
            {user?.full_name[0].toUpperCase()}
          </Link>
        ) : (
          <Link
            to="/login"
            className="bg-[#1E1A20] px-5 py-4 text-lg font-grot rounded-xl"
          >
            Login/Register
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;

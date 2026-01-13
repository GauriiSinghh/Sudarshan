import React from "react";
import herobg from "../../../public/HeroBG.png";
import { MoveRight } from "lucide-react";

import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <div className="relative w-full h-[calc(100vh-100px)] flex justify-center items-center overflow-hidden bg-black">
      {/* 🔹 Gradient Glow Effects */}
      {/* Top Corners */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-bl from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>

      {/* Bottom Corners */}
      <div className="absolute -bottom-60 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px]  bg-gradient-to-tl from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-40"></div>

      {/* 🔹 Content Section */}
      <div className="w-3/5 h-full py-10 px-10 relative z-10">
        <div className="backdrop-blur-lg bg-[#1E1A20] justify-center items-center inline-flex py-3 px-5 rounded-xl font-grot">
          Sudarshan <MoveRight strokeWidth={1.5} className="mx-2" /> Your Shield
          in the Digital Domain
        </div>
        <h1 className="text-6xl font-michroma mt-3 leading-snug mb-2">
          The Digital{" "}
          <span className="bg-gradient-to-r from-[white] via-[blue] to-[white] bg-clip-text text-transparent">
            Shield
          </span>{" "}
          for Our Defence Family.
        </h1>
        <p className="text-xl font-grot text-white/75 mb-8">
          A secure, AI-powered portal exclusively for defence personnel,
          families, and veterans to report and mitigate cyber threats.
        </p>
        <div className="flex justify-start items-center gap-5">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gradient-to-r from-[#010030] via-[#160078] to-[#7226ff] px-5 py-4 border-2 border-white/20 rounded-xl font-grot text-xl hover:opacity-80">
            File Complaint
          </button>
          <button className="hover:bg-[#1E1A20] transition-all duration-150 px-5 py-4 border-2 border-white/20 rounded-xl font-grot text-xl">
            Know More
          </button>
        </div>
      </div>

      {/* 🔹 Right Side Image */}
      <div className="w-2/5 h-full bg-cover overflow-hidden z-10">
        <img src={herobg} alt="" className="w-full -translate-y-20" />
      </div>
    </div>
  );
};

export default Hero;

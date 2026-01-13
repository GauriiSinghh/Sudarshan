import React from "react";

const StepBanner = () => {
  return (
    <div className="w-full h-[160px] relative z-50 backdrop-blur-lg flex justify-between items-center px-20 border-y border-gray-600 -translate-y-20">
      {/* Step 1: Report - Red */}
      <div className="flex flex-col justify-center items-center text-center">
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-red-700 flex items-center justify-center border-2 border-red-400 mb-3">
            <span className="font-michroma text-lg text-white">1</span>
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white"></div>
        </div>
        <span className="font-michroma font-bold text-lg text-white uppercase tracking-wider">
          Report
        </span>
      </div>

      {/* Connector */}
      <div className="flex-1 h-0.5 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 mx-4"></div>

      {/* Step 2: Analyze - Yellow */}
      <div className="flex flex-col justify-center items-center text-center">
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-yellow-600 flex items-center justify-center border-2 border-yellow-300 mb-3">
            <span className="font-michroma text-lg text-white">2</span>
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full border-2 border-white"></div>
        </div>
        <span className="font-michroma font-bold text-lg text-white uppercase tracking-wider">
          Analyze
        </span>
      </div>

      {/* Connector */}
      <div className="flex-1 h-0.5 bg-gradient-to-r from-yellow-500 to-green-500 mx-4"></div>

      {/* Step 3: Resolve - Green */}
      <div className="flex flex-col justify-center items-center text-center">
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center border-2 border-green-400 mb-3">
            <span className="font-michroma text-lg text-white">3</span>
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
        </div>
        <span className="font-michroma text-lg font-bold text-white uppercase tracking-wider">
          Resolve
        </span>
      </div>
    </div>
  );
};

export default StepBanner;

// components/MacbookBrowser.jsx
import React from "react";
import {
  Search,
  Lock,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
  Check,
  Plus,
  Image,
  CornerDownRight,
} from "lucide-react";
import ComplaintFormBg from "../../public/ComplaintFormBg.png";
const MacbookBrowser = ({
  url = "https://sudarshan-tawny.vercel.app/dashboard",
  showTrafficLights = true,
  className = "",
  onClose,
  onRefresh,
}) => {
  return (
    <div>
      <div
        className={`w-full max-w-4xl   bg-[#171717] overflow-hidden shadow-2xl border-2 border-white/20 rounded-xl ${className}`}
      >
        {/* MacBook Top Bar with Traffic Lights */}
        <div className="bg-[#171717] px-6 py-3 flex items-center justify-between border-b border-gray-700/50">
          {/* Traffic Lights */}
          {showTrafficLights && (
            <div className="flex space-x-2">
              <div
                className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors cursor-pointer shadow-inner"
                onClick={onClose}
              ></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors cursor-pointer shadow-inner"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors cursor-pointer shadow-inner"></div>
            </div>
          )}

          {/* Browser Address Bar - Centered */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="bg-[#212121] backdrop-blur-sm rounded-full px-6 py-2.5 text-sm flex items-center justify-between border border-white/20 shadow-inner">
              <div className="flex items-center space-x-3 flex-1">
                {/* Security & Navigation Icons */}
                <div className="flex items-center space-x-2 text-gray-400">
                  <Lock className="w-4 h-4 text-green-500" />
                  <ChevronLeft className="w-4 h-4 hover:text-gray-300 transition-colors cursor-pointer" />
                  <ChevronRight className="w-4 h-4 hover:text-gray-300 transition-colors cursor-pointer" />
                  <RefreshCw
                    className="w-4 h-4 hover:text-gray-300 transition-colors cursor-pointer"
                    onClick={onRefresh}
                  />
                </div>

                {/* URL */}
                <div className="flex-1 flex items-center space-x-2 min-w-0">
                  <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span className="text-gray-300 truncate font-medium">
                    {url}
                  </span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="flex items-center space-x-2 ml-4 pl-4 border-l border-gray-700/50">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-400 font-medium">
                  Secure
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="oveflow-hidden w-full">
          <div className="flex flex-col items-center justify-start h-96  w-full overflow-hidden">
            <img src={ComplaintFormBg} alt="" className="w-max" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MacbookBrowser;

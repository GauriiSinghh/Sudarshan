import React, { useState } from "react";
import GridBackground from "../../components/GridBackground";
import {
  Lock,
  Mail,
  User,
  Shield,
  Eye,
  EyeOff,
  ArrowLeft,
  Building2,
  Users,
  Key,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../hooks/UseToast";

const LoginPage = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const {
    officialLogin,
    emailLogin,
    register,
    loading: authLoading,
  } = useAuth();
  const [step, setStep] = useState("select"); // select | user | official
  const [state, setState] = useState("Login"); // Login | Register
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    username: "",
    userType: "ACTIVE_DUTY",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      password: "",
      username: "",
      userType: "ACTIVE_DUTY",
    });
  };

  // Official login with Supabase Auth
  const handleOfficialLogin = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      toast.error("Please enter both username and password");
      return;
    }

    setLoading(true);
    try {
      const { error } = await officialLogin(
        formData.username,
        formData.password
      );

      if (error) {
        toast.error(error.message || "Invalid official credentials");
      } else {
        setTimeout(() => navigate("/"), 1000);
      }
    } catch (error) {
      console.error("Official login error:", error);
      toast.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Normal user login/register with Supabase Auth
  const handleUserAuth = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      toast.error("Please enter both email and password");
      return;
    }

    if (state === "Register" && !formData.fullName.trim()) {
      toast.error("Please enter your full name");
      return;
    }

    setLoading(true);
    try {
      if (state === "Register") {
        const { error } = await register(
          formData.email,
          formData.password,
          formData.fullName,
          formData.userType
        );

        if (error) {
          toast.error(error.message);
        } else {
          resetForm();
          setState("Login");
        }
      } else {
        const { error } = await emailLogin(formData.email, formData.password);

        if (error) {
          toast.error(error.message);
        } else {
          resetForm();
          setTimeout(() => navigate("/"), 1000);
        }
      }
    } catch (error) {
      console.error("User auth error:", error);
      toast.error("Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Password strength indicator for registration
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, text: "", color: "" };

    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    const strengths = [
      { text: "Very Weak", color: "bg-red-500" },
      { text: "Weak", color: "bg-orange-500" },
      { text: "Fair", color: "bg-yellow-500" },
      { text: "Good", color: "bg-blue-500" },
      { text: "Strong", color: "bg-green-500" },
    ];

    return strengths[strength] || strengths[0];
  };

  const passwordStrength =
    state === "Register" ? getPasswordStrength(formData.password) : null;
  const isLoading = loading || authLoading;

  return (
    <GridBackground>
      <div className="w-full min-h-screen py-10 flex justify-center items-center font-grot px-4">
        <div className="bg-[#171717]/95 backdrop-blur-sm border border-white/10 py-8 px-8 rounded-2xl w-full max-w-md shadow-2xl">
          {/* Header */}
          <div className="text-center mb-2">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Shield className="text-blue-400 w-8 h-8" />
              <h1 className="text-4xl font-michroma bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                Sudarshan
              </h1>
            </div>
            <p className="text-white/60 text-sm">Defence Cyber Safety Portal</p>
          </div>

          {/* Step 1: Select Login Type */}
          {step === "select" && (
            <div className="mt-8 space-y-4">
              <p className="text-center text-white text-lg font-semibold mb-6">
                Select Login Type
              </p>

              {/* User Card */}
              <div
                onClick={() => setStep("user")}
                className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-xl cursor-pointer hover:border-blue-500/50 hover:scale-105 transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-all">
                    <Users className="text-blue-400 w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-semibold text-lg">
                      Defence Community
                    </h3>
                    <p className="text-white/60 text-sm mt-1">
                      Personnel, Families & Veterans
                    </p>
                  </div>
                </div>
              </div>

              {/* Official Card */}
              <div
                onClick={() => setStep("official")}
                className="p-6 bg-gradient-to-br from-blue-900/50 to-blue-800/30 border border-blue-500/30 rounded-xl cursor-pointer hover:border-blue-400 hover:scale-105 transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/30 rounded-lg group-hover:bg-blue-400/40 transition-all">
                    <Key className="text-blue-300 w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-semibold text-lg">
                      Official Access
                    </h3>
                    <p className="text-white/60 text-sm mt-1">
                      CERT Teams & Leadership
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2a: User Login/Register */}
          {step === "user" && (
            <form onSubmit={handleUserAuth} className="mt-2">
              {/* Toggle between Login/Register */}
              <div className="flex bg-white/10 rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setState("Login");
                    resetForm();
                  }}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                    state === "Login"
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setState("Register");
                    resetForm();
                  }}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                    state === "Register"
                      ? "bg-green-600 text-white shadow-lg"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Register
                </button>
              </div>

              {state === "Register" && (
                <>
                  <div className="mb-4">
                    <label className="text-white text-sm font-medium mb-2 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                      <input
                        onChange={handleChange}
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-white text-sm font-medium mb-2 block">
                      User Type
                    </label>
                    <select
                      name="userType"
                      value={formData.userType}
                      onChange={handleChange}
                      className="w-full bg-[#2E2E2E] border border-white/20 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-blue-400 transition-all"
                      required
                    >
                      <option value="ACTIVE_DUTY">Active Duty</option>
                      <option value="FAMILY_MEMBER">Family Member</option>
                      <option value="VETERAN">Veteran</option>
                    </select>
                  </div>
                </>
              )}

              <div className="mb-4">
                <label className="text-white text-sm font-medium mb-2 block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                  <input
                    onChange={handleChange}
                    type="email"
                    name="email"
                    value={formData.email}
                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="text-white text-sm font-medium mb-2 block">
                  Password
                  {state === "Register" && formData.password && (
                    <span
                      className={`ml-2 text-xs ${passwordStrength.color.replace(
                        "bg-",
                        "text-"
                      )}`}
                    >
                      {passwordStrength.text}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                  <input
                    onChange={handleChange}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-12 text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all"
                    placeholder="Enter your password"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {state === "Register" && (
                  <div className="mt-2 flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i <= (passwordStrength?.strength || 0)
                            ? passwordStrength.color
                            : "bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                )}
                {state === "Register" && (
                  <p className="text-white/50 text-xs mt-2">
                    Password must be at least 8 characters with uppercase,
                    number, and special character
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg mb-4"
              >
                {isLoading
                  ? "Please wait..."
                  : state === "Login"
                  ? "Sign In"
                  : "Create Account"}
              </button>
              <div className="flex items-center justify-between mt-4">
                <button
                  type="button"
                  onClick={() => setStep("select")}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                {state === "Login" && (
                  <button
                    type="button"
                    className="text-white/50 hover:text-white text-xs transition-colors"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Step 2b: Official Login */}
          {step === "official" && (
            <form onSubmit={handleOfficialLogin} className="mt-2">
              <div className="text-center mb-6">
                <div className="p-3 bg-blue-500/20 rounded-full inline-flex mb-2">
                  <Building2 className="text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold text-lg">
                  Official Portal Access
                </h3>
                <p className="text-white/60 text-sm">
                  Secure access for authorized personnel
                </p>
              </div>

              <div className="mb-4">
                <label className="text-white text-sm font-medium mb-2 block">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all"
                    placeholder="Enter official username"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="text-white text-sm font-medium mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-12 text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all"
                    placeholder="Enter official password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isLoading ? "Verifying..." : "Access Secure Portal"}
              </button>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setStep("select")}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm mx-auto"
                >
                  <ArrowLeft size={16} />
                  Back to selection
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <p className="text-blue-300 text-sm text-center">
                  <strong>Note:</strong> Officials must be pre-registered in the
                  system
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </GridBackground>
  );
};

export default LoginPage;

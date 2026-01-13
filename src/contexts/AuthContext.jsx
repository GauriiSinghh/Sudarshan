import React, { createContext, useState, useContext, useEffect } from "react";
// import { supabase } from "../services/Supabase"; // Removed for UI-only mode
import { useToast } from "../hooks/UseToast";

const AuthContext = createContext();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const toast = useToast();

  // Mock User Data
  const mockUser = {
    id: "mock-user-id",
    email: "demo@sudarshan.com",
    full_name: "Demo Officer",
    username: "demouser",
    role: "OFFICIAL", // or "USER"
    is_official: true,
    official_position: "Senior Analyst",
    department: "Cyber Security",
    official_unit: "Unit 42",
    clearance_level: "Level 5",
    is_active: true,
    access_level: "High",
    permissions: ["read", "write", "admin"],
    last_login: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    avatar_url: null, // or a placeholder URL
    user_type: "Official",
  };

  const [user, setUser] = useState(mockUser); // Start partially logged in or use effect to set it
  const [loading, setLoading] = useState(false);
  const [supabaseSession, setSupabaseSession] = useState({ access_token: "mock-token" });

  // Complaint state management
  const [complaints, setComplaints] = useState([]);
  const [complaintsLoading, setComplaintsLoading] = useState(false);

  // ============ AUTHENTICATION METHODS (MOCKED) ============

  // Mock Login
  const emailLogin = async (email, password) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUser(mockUser);
      setSupabaseSession({ access_token: "mock-token" });
      toast.success(`Welcome back, ${mockUser.full_name}!`);
      setLoading(false);
    }, 500);
    return { data: mockUser };
  };

  // Official Login (using username - looks up email first)
  const officialLogin = async (username, password) => {
    setLoading(true);
    setTimeout(() => {
      setUser(mockUser);
      setSupabaseSession({ access_token: "mock-token" });
      toast.success(`Welcome ${mockUser.full_name}!`);
      setLoading(false);
    }, 500);
    return { data: mockUser };
  };


  // Mock Register
  const register = async (email, password, fullName, userType) => {
    setLoading(true);
    const newUser = { ...mockUser, email, full_name: fullName, user_type: userType };
    setTimeout(() => {
      setUser(newUser);
      setSupabaseSession({ access_token: "mock-token" });
      toast.success("Registration successful! Welcome.");
      setLoading(false);
    }, 500);
    return { data: newUser };
  };

  // Mock Logout
  const logout = async () => {
    setLoading(true);
    setTimeout(() => {
      setUser(null);
      setSupabaseSession(null);
      setComplaints([]);
      toast.success("Logged out successfully");
      setLoading(false);
    }, 500);
  };

  // ============ COMPLAINT METHODS (MOCKED) ============

  const fetchComplaints = async () => {
    setComplaintsLoading(true);
    // Mock complaints data
    const mockComplaints = [
      {
        id: 1,
        title: "Suspicious Activity Detected",
        description: "Observed unusual network traffic patterns.",
        status: "pending",
        created_at: new Date().toISOString(),
        case_number: "CASE-123456",
        user_id: user?.id
      },
      {
        id: 2,
        title: "Phishing Attempt",
        description: "Received a suspicious email requesting credentials.",
        status: "resolved",
        created_at: new Date(Date.now() - 86400000).toISOString(),
        case_number: "CASE-789012",
        user_id: user?.id
      }
    ];

    setTimeout(() => {
      setComplaints(mockComplaints);
      setComplaintsLoading(false);
      console.log("Fetched mock complaints:", mockComplaints);
    }, 500);
  };

  const createComplaint = async (complaintData) => {
    setComplaintsLoading(true);
    const newComplaint = {
      ...complaintData,
      id: Math.random(),
      user_id: user?.id || "mock-user-id",
      status: "pending",
      case_number: `CASE-${Date.now()}`,
      created_at: new Date().toISOString()
    };

    setTimeout(() => {
      setComplaints(prev => [newComplaint, ...prev]);
      toast.success("Complaint filed successfully!");
      setComplaintsLoading(false);
    }, 500);

    return { data: newComplaint };
  };

  const updateComplaintStatus = async (complaintId, newStatus) => {
    setComplaints(prev => prev.map(c => c.id === complaintId ? { ...c, status: newStatus } : c));
    toast.success("Status updated successfully");
    return { success: true };
  };

  const uploadComplaintFiles = async (complaintId, files) => {
    toast.success(`Mock upload: ${files.length} files`);
    return { success: true, data: [] };
  };

  const getFileDownloadUrl = async (filePath) => {
    return "http://example.com/mock-file";
  };

  const getFilePublicUrl = (filePath) => {
    return "http://example.com/mock-file-public";
  };

  // ============ EFFECTS ============

  // Set default user on mount
  useEffect(() => {
    setUser(mockUser);
    setSupabaseSession({ access_token: "mock-token" });
    setLoading(false);
  }, []);


  // Fetch complaints when user changes
  useEffect(() => {
    if (user) {
      fetchComplaints();
    } else {
      setComplaints([]);
    }
  }, [user]);

  const value = {
    // Auth state
    user,
    loading,
    supabaseSession,

    // Complaints state
    complaints,
    complaintsLoading,

    // Auth methods
    register,
    emailLogin,
    officialLogin,
    logout,

    // Complaint methods
    fetchComplaints,
    createComplaint,
    updateComplaintStatus,
    uploadComplaintFiles,
    getFileDownloadUrl,
    getFilePublicUrl,

    // Utility properties
    isAuthenticated: !!user,
    userRole: user?.role || "USER",
    isOfficial: user?.role === "OFFICIAL",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

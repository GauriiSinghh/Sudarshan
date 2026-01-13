// components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const ProtectedRoute = ({
  children,
  type = "protected", // "protected", "public", or "both"
}) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Route protection logic
  if (type === "protected" && !isAuthenticated) {
    // Lock protected routes when logged out
    return <Navigate to="/login" replace />;
  }

  if (type === "public" && isAuthenticated) {
    // Lock public routes when logged in
    return <Navigate to="/" replace />;
  }

  if (type === "both") {
    // Special case - redirect based on auth status
    if (isAuthenticated) {
      return <Navigate to="/" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;

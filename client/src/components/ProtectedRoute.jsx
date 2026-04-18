// ProtectedRoute.jsx - DevPulse Redesigned
import useAuth from "../hooks/useAuth";
import { Navigate } from "react-router-dom";
import { Zap, Shield } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-bg-secondary via-white to-primary/5">
        {/* Loading Container */}
        <div className="text-center">
          {/* Animated Pulse Logo */}
          <div className="relative inline-block mb-8">
            {/* Outer Pulse Rings */}
            <div className="absolute inset-0 -m-8">
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
              <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            {/* Main Circle */}
            <div className="relative w-24 h-24 bg-gradient-to-br from-primary to-accent-green rounded-full flex items-center justify-center shadow-lg">
              <Zap className="w-12 h-12 text-white fill-white animate-pulse" />
            </div>
            
            {/* Rotating Border */}
            <div className="absolute inset-0 -m-2">
              <div className="w-28 h-28 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin"></div>
            </div>
          </div>

          {/* Loading Text */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-text-primary">
              Dev<span className="text-primary">Pulse</span>
            </h2>
            <p className="text-text-muted animate-pulse">Authenticating...</p>
            
            {/* Loading Dots */}
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-8 w-64 h-1 bg-bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-accent-green animate-pulse"></div>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
              backgroundSize: "32px 32px",
              color: "var(--color-primary)",
            }}
          ></div>
        </div>
      </div>
    );

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
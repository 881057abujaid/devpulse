import useAuth from "../../hooks/useAuth";
import Notifications from "../Notifications";
import { LogOut, User, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
  const { logout, user } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return "Dashboard Overview";
    if (path.startsWith('/projects')) return "Project Explorer";
    if (path.startsWith('/tickets')) return "Issue Tracker";
    if (path.startsWith('/activity')) return "Recent Activity";
    if (path.startsWith('/profile')) return "User Profile";
    return "Dashboard";
  };

  return (
    <div className="h-16 bg-white/80 border-b border-border flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 backdrop-blur-md">
      {/* Left Section: Mobile Menu & Page Title */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Mobile Sidebar Toggle Button */}
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 hover:bg-bg-secondary rounded-lg text-text-muted hover:text-primary transition-colors active:scale-95"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Dynamic Title Indicator */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-1.5 h-8 bg-gradient-to-b from-primary to-accent-green rounded-full shadow-sm"></div>
          <h2 className="text-lg md:text-xl font-bold text-text-primary tracking-tight">
            {getPageTitle()}
          </h2>

        </div>
      </div>

      {/* Right Section: Activity Indicators & User Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Notifications and Tooltip placeholders */}
        <div className="p-1 px-1.5 hover:bg-bg-secondary rounded-lg transition-colors cursor-pointer">
            <Notifications />
        </div>

        {/* User Profile Dropdown System */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 md:gap-3 px-2 md:px-4 py-2 rounded-xl hover:bg-bg-secondary transition-all group border border-transparent hover:border-border/50"
          >
            {/* Minimal Avatar Component */}
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent-green rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-white/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            
            {/* Identity Info (Desktop Only) */}
            <div className="text-left hidden md:block">
              <p className="text-sm font-bold text-text-primary leading-tight">{user?.name}</p>
              <p className="text-[10px] uppercase font-bold text-text-muted tracking-wide">Developer</p>
            </div>
            
            <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
          </button>

          {/* Elegant Dropdown Transition Card */}
          {showDropdown && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-border overflow-hidden animate-in slide-in-from-top-2 duration-200">
              <div className="p-3">
                <Link 
                    to="/profile"
                    onClick={() => setShowDropdown(false)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-bg-secondary transition-colors text-left group"
                >
                  <div className="p-1.5 bg-primary/10 text-primary rounded-lg">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">Profile</span>
                </Link>
                
                <div className="my-2 h-px bg-border/50 mx-2"></div>
                
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-red-50 transition-colors text-left group"
                >
                  <div className="p-1.5 bg-red-100 text-red-500 rounded-lg">
                    <LogOut className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-text-secondary group-hover:text-red-500 transition-colors">Logout Securely</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
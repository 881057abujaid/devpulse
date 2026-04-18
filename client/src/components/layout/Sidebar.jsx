import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Ticket, 
  Settings, 
  Activity,
  Zap,
  X
} from "lucide-react";

const Sidebar = ({ mobileClose }) => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/projects", icon: FolderKanban, label: "Projects" },
    { path: "/tickets", icon: Ticket, label: "Tickets" },
    { path: "/activity", icon: Activity, label: "Activity" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 h-screen bg-white border-r border-border flex flex-col shadow-xl lg:shadow-none">
      {/* Logo Section & Mobile Close */}
      <div className="p-6 border-b border-border flex items-center justify-between">
        <Link to="/" onClick={mobileClose} className="flex items-center gap-3 group">
          {/* Logo Container */}
          <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
            <div className="absolute inset-0 bg-primary/10 rounded-xl blur-lg group-hover:bg-primary/20 transition-colors"></div>
            <div className="relative w-full h-full bg-white rounded-xl shadow-md border border-border flex items-center justify-center overflow-hidden p-1.5">
                <img src="/logo.png" alt="DevPulse Logo" className="w-full h-full object-contain scale-[2.2]" />
            </div>
          </div>
          {/* Logo Text */}
          <div>
            <h1 className="text-lg font-bold text-text-primary tracking-tight">
              Dev<span className="text-primary italic">Pulse</span>
            </h1>
            <p className="text-[9px] uppercase tracking-tighter font-bold text-text-muted">Activity Monitor</p>
          </div>
        </Link>
        
        {/* Mobile Close Button */}
        <button 
          onClick={mobileClose}
          className="lg:hidden p-2 text-text-muted hover:text-primary transition-colors hover:bg-bg-secondary rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5 mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={mobileClose}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200 group
                ${active 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                  : 'text-text-secondary hover:bg-bg-secondary hover:text-primary'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${active ? '' : 'group-hover:translate-x-1 transition-transform'}`} />
              <span className="font-bold text-sm tracking-tight">{item.label}</span>
              {active && (
                <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-sm"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section - Activity Pulse Indicator */}
      <div className="p-6 border-t border-border mt-auto">
        <div className="bg-gradient-to-br from-primary/5 to-accent-green/5 rounded-2xl p-4 border border-primary/10 relative overflow-hidden group/card shadow-inner">
          {/* Decorative background element */}
          <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-primary/10 rounded-full blur-xl group-hover/card:bg-primary/20 transition-colors duration-500"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-sm border-2 border-white"></div>
              <span className="text-[11px] font-bold text-text-primary uppercase tracking-wider">System Link Status</span>
            </div>
            <p className="text-[10px] text-text-muted font-medium leading-relaxed">
              Monitoring global bug activity. All nodes operational.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import useAuth from "../hooks/useAuth";
import useProjects from "../hooks/useProjects";
import { getAllTicketsAPI } from "../services/ticketService";
import { getGlobalActivitiesAPI } from "../services/activityService";
import { 
  LayoutDashboard, 
  Briefcase, 
  Ticket, 
  AlertCircle, 
  CheckCircle,
  TrendingUp,
  Clock,
  ArrowUpRight,
  User as UserIcon,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const { projects } = useProjects();
  const [tickets, setTickets] = useState([]);
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const [ticketsData, activitiesData] = await Promise.all([
          getAllTicketsAPI(),
          getGlobalActivitiesAPI()
        ]);
        setTickets(ticketsData || []);
        setActivities(activitiesData || []);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const totalTickets = tickets.length;
  const criticalBugs = tickets.filter(t => t.priority === 'critical' || t.priority === 'high').length;
  const resolvedTickets = tickets.filter(t => t.status === 'done').length;
  const resolvedPercentage = totalTickets > 0 ? Math.round((resolvedTickets / totalTickets) * 100) : 0;

  // Helper for trend calculation (Percentage of items created in last 7 days)
  const calculateTrend = (items) => {
    if (items.length === 0) return "0%";
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recent = items.filter(item => new Date(item.createdAt) > sevenDaysAgo).length;
    const percentage = Math.round((recent / items.length) * 100);
    return `+${percentage}%`;
  };

  const stats = [
    {
      title: "Active Projects",
      value: projects.length,
      icon: Briefcase,
      color: "text-blue-500",
      bg: "bg-blue-50",
      trend: calculateTrend(projects),
    },
    {
      title: "Total Tickets",
      value: totalTickets,
      icon: Ticket,
      color: "text-primary",
      bg: "bg-primary/10",
      trend: calculateTrend(tickets),
    },
    {
      title: "Critical/High",
      value: criticalBugs,
      icon: AlertCircle,
      color: "text-red-500",
      bg: "bg-red-50",
      trend: `${tickets.filter(t => (t.priority === 'critical' || t.priority === 'high') && t.status !== 'done').length}`,
    },
    {
      title: "Resolved Rate",
      value: `${resolvedPercentage}%`,
      icon: CheckCircle,
      color: "text-green-500",
      bg: "bg-green-50",
      trend: `+${Math.round(resolvedPercentage * 0.1)}%`, // Simple mock trend for rate
    },
  ];

  const getProjectProgress = (projId) => {
    const projectTickets = tickets.filter(t => (t.projectId?._id || t.projectId) === projId);
    if (projectTickets.length === 0) return 0;
    const done = projectTickets.filter(t => t.status === 'done').length;
    return Math.round((done / projectTickets.length) * 100);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 text-left">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              Welcome back, <span className="text-primary">{user?.name || "Developer"}!</span>
            </h1>
            <p className="text-text-muted mt-1">Here's what's happening with your projects today.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/activity" className="px-4 py-2 bg-white border border-border rounded-xl text-sm font-medium text-text-secondary hover:bg-bg-secondary transition-colors flex items-center gap-2">
              <Clock className="w-4 h-4" />
              History
            </Link>
            <Link to="/projects" className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-all shadow-md hover:shadow-lg flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Project
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${stat.bg} ${stat.color} rounded-xl`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend}
                  <TrendingUp className="w-3 h-3" />
                </div>
              </div>
              <h3 className="text-text-muted text-sm font-medium">{stat.title}</h3>
              <div className="flex items-end justify-between mt-1">
                <p className="text-2xl font-bold text-text-primary">{isLoading ? "---" : stat.value}</p>
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6 min-h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-primary" />
                  Recent Activity
                </h2>
                <Link to="/activity" className="text-sm text-primary hover:underline font-medium">View All</Link>
              </div>
              
              <div className="space-y-6">
                {activities.length > 0 ? (
                  activities.slice(0, 5).map((activity, i) => (
                    <div key={activity._id} className="flex gap-4 group cursor-pointer">
                      <div className="relative">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-border ${
                          activity.action.includes('created') ? 'bg-green-50' : 'bg-blue-50'
                        }`}>
                          {activity.action.includes('created') ? (
                            <Plus className="w-5 h-5 text-green-500" />
                          ) : (
                            <Clock className="w-5 h-5 text-blue-500" />
                          )}
                        </div>
                        {i !== activities.slice(0, 5).length - 1 && <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-border"></div>}
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                          <span className="font-bold">{activity.userId?.name || "Someone"}</span> {activity.action} in 
                          <span className="text-primary ml-1">#{activity.projectId?.title || "Project"}</span>
                        </p>
                        <p className="text-xs text-text-muted mt-1">{new Date(activity.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-text-muted">
                    <Clock className="w-12 h-12 opacity-10 mb-4" />
                    <p className="text-sm">No recent activity found.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Projects Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <h2 className="text-lg font-bold text-text-primary mb-4 text-left">Your Projects</h2>
              <div className="space-y-4">
                {projects.slice(0, 5).map((project) => {
                  const progress = getProjectProgress(project._id);
                  return (
                    <Link to={`/tickets/${project._id}`} key={project._id} className="block p-3 bg-bg-secondary rounded-xl border border-border/50 hover:border-primary/30 transition-colors cursor-pointer group">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-text-primary group-hover:text-primary truncate">{project.title}</span>
                        <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-bold">
                          {progress === 100 ? 'Completed' : 'Active'}
                        </span>
                      </div>
                      <div className="mt-2 w-full bg-border rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-1.5 rounded-full transition-all duration-500 ${progress === 100 ? 'bg-green-500' : 'bg-primary'}`} 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider">Progress</span>
                        <span className="text-[9px] text-text-primary font-bold">{progress}%</span>
                      </div>
                    </Link>
                  );
                })}
                {projects.length === 0 && (
                  <p className="text-sm text-text-muted text-center py-4">No projects found.</p>
                )}
                <Link to="/projects" className="block w-full text-center py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors mt-2">
                  Manage All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
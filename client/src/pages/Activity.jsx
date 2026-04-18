import { useEffect, useState } from "react";
import { 
  Activity as ActivityIcon, 
  Clock, 
  User, 
  FileText, 
  GitCommit, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle,
  Trash2,
  Edit3,
  Plus,
  Zap
} from "lucide-react";
import { useParams } from "react-router-dom";
import { API_URL } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

const Activity = () => {
  const { projectId } = useParams();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, today, week
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setLoading(true);
    const url = projectId 
        ? `${API_URL}/activity/project/${projectId}` 
        : `${API_URL}/activity`;

    fetch(url, {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setActivities(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user.token, projectId]);

  // Get icon based on activity type
  const getActivityIcon = (action) => {
    const lowerAction = action.toLowerCase();
    
    if (lowerAction.includes("created") || lowerAction.includes("added")) {
      return <Plus className="w-5 h-5 text-resolved" />;
    }
    if (lowerAction.includes("updated") || lowerAction.includes("edited")) {
      return <Edit3 className="w-5 h-5 text-primary" />;
    }
    if (lowerAction.includes("deleted") || lowerAction.includes("removed")) {
      return <Trash2 className="w-5 h-5 text-critical" />;
    }
    if (lowerAction.includes("completed") || lowerAction.includes("closed")) {
      return <CheckCircle className="w-5 h-5 text-resolved" />;
    }
    if (lowerAction.includes("commented")) {
      return <MessageSquare className="w-5 h-5 text-low" />;
    }
    if (lowerAction.includes("commit")) {
      return <GitCommit className="w-5 h-5 text-medium" />;
    }
    return <Zap className="w-5 h-5 text-primary" />;
  };

  // Get color for activity
  const getActivityColor = (action) => {
    const lowerAction = action.toLowerCase();
    
    if (lowerAction.includes("created") || lowerAction.includes("added")) {
      return "border-resolved/20 bg-resolved/5";
    }
    if (lowerAction.includes("updated") || lowerAction.includes("edited")) {
      return "border-primary/20 bg-primary/5";
    }
    if (lowerAction.includes("deleted") || lowerAction.includes("removed")) {
      return "border-critical/20 bg-critical/5";
    }
    if (lowerAction.includes("completed") || lowerAction.includes("closed")) {
      return "border-resolved/20 bg-resolved/5";
    }
    return "border-border bg-white";
  };

  // Format time ago
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };

    for (const [key, value] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / value);
      if (interval >= 1) {
        return `${interval} ${key}${interval !== 1 ? "s" : ""} ago`;
      }
    }
    return "Just now";
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-border p-8">
        <div className="flex items-center justify-center">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <Zap className="w-5 h-5 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout>
    <div className="bg-white rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border bg-gradient-to-r from-white to-bg-secondary">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ActivityIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                {projectId ? "Project Activity" : "Global Activity Feed"}
              </h2>
              <p className="text-sm text-text-muted">
                {projectId ? "Recent updates for this project" : "Recent updates across all your projects"}
              </p>
            </div>
          </div>

          {/* Activity Count Badge */}
          <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            {activities.length} {activities.length === 1 ? "event" : "events"}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {["all", "today", "week"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === tab
                  ? "bg-primary text-white shadow-md"
                  : "bg-bg-secondary text-text-secondary hover:bg-border"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Activity List */}
      <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
        {activities.length === 0 ? (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-bg-secondary rounded-full mb-4">
              <ActivityIcon className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No activity yet</h3>
            <p className="text-sm text-text-muted">
              Activity will appear here when team members interact with the project
            </p>
          </div>
        ) : (
          activities.map((activity, index) => (
            <div
              key={activity._id}
              className={`p-5 hover:bg-bg-secondary/50 transition-colors group relative ${
                index === 0 ? "bg-primary/5" : ""
              }`}
            >
              {/* Timeline Line */}
              {index !== activities.length - 1 && (
                <div className="absolute left-11 top-14 bottom-0 w-px bg-border group-hover:bg-primary/20 transition-colors"></div>
              )}

              <div className="flex gap-4">
                {/* Icon */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center ${getActivityColor(activity.action)}`}>
                  {getActivityIcon(activity.action)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <p className="text-sm font-medium text-text-primary leading-relaxed">
                      {activity.action}
                    </p>
                    
                    {index === 0 && (
                      <span className="px-2 py-0.5 bg-primary text-white text-xs font-semibold rounded-full whitespace-nowrap">
                        Latest
                      </span>
                    )}
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-3 text-xs text-text-muted mt-2">
                    {activity.userId?.name && (
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>{activity.userId.name}</span>
                      </div>
                    )}
                    
                    {activity.createdAt && (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{timeAgo(activity.createdAt)}</span>
                      </div>
                    )}

                    {activity.ticketId && (
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        <span className="text-primary font-medium">#{activity.ticketId}</span>
                      </div>
                    )}
                  </div>

                  {/* Additional Details */}
                  {activity.details && (
                    <div className="mt-2 p-3 bg-bg-secondary rounded-lg text-xs text-text-secondary">
                      {activity.details}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {activities.length > 0 && (
        <div className="p-4 border-t border-border bg-bg-secondary">
          <button className="w-full text-center text-sm text-primary hover:text-primary-dark font-medium transition-colors">
            Load more activity
          </button>
        </div>
      )}
    </div>
    </DashboardLayout>
  );
};

export default Activity;
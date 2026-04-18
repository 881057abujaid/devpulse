import { Bell, X, Check, AlertCircle, Info, CheckCircle } from "lucide-react";
import { 
    getNotificationsAPI, 
    markAsReadAPI, 
    deleteNotificationAPI 
} from "../services/notificationService";
import { useEffect, useState } from "react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchNotifications = async () => {
        const data = await getNotificationsAPI();
        if (Array.isArray(data)) {
            setNotifications(data);
            const unread = data.filter((n) => !n.read).length;
            setUnreadCount(unread);
        }
    };
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    await markAsReadAPI(id);
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const markAllAsRead = async () => {
    // We could add an API for this, for now we loop
    const unread = notifications.filter(n => !n.read);
    await Promise.all(unread.map(n => markAsReadAPI(n._id)));
    
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const deleteNotification = async (id) => {
    await deleteNotificationAPI(id);
    setNotifications((prev) => prev.filter((n) => n._id !== id));
    // update unread count if it was unread
    const notif = notifications.find(n => n._id === id);
    if (notif && !notif.read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-resolved" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-medium" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-critical" />;
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };

  const getNotificationBg = (type) => {
    switch (type) {
      case "success":
        return "bg-resolved/5 border-resolved/20";
      case "warning":
        return "bg-medium/5 border-medium/20";
      case "error":
        return "bg-critical/5 border-critical/20";
      default:
        return "bg-primary/5 border-primary/20";
    }
  };

  return (
    <div className="relative">
      {/* Notification Bell Button */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 hover:bg-bg-secondary rounded-lg transition-colors group"
      >
        <Bell className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-critical text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
        
        {/* Pulse Ring Animation */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-critical rounded-full animate-ping opacity-75"></span>
        )}
      </button>

      {/* Notifications Dropdown */}
      {showDropdown && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowDropdown(false)}
          ></div>

          {/* Dropdown Panel */}
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border border-border z-50 max-h-[32rem] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>
              
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-primary hover:text-primary-dark transition-colors font-medium"
                >
                  Mark all read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Bell className="w-8 h-8 text-text-muted" />
                  </div>
                  <p className="text-text-muted text-sm">No notifications yet</p>
                  <p className="text-text-muted text-xs mt-1">
                    We'll notify you when something important happens
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {notifications.map((n) => (
                    <div
                      key={n._id}
                      className={`p-4 hover:bg-bg-secondary transition-colors group ${
                        !n.read ? "bg-primary/5" : ""
                      }`}
                    >
                      <div className="flex gap-3">
                        {/* Icon */}
                        <div className="flex-shrink-0 mt-0.5">
                          {getNotificationIcon(n.type)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${!n.read ? "font-medium text-text-primary" : "text-text-secondary"}`}>
                            {n.message}
                          </p>
                          
                          {n.timestamp && (
                            <p className="text-xs text-text-muted mt-1">
                              {new Date(n.timestamp).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-start gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {!n.read && (
                            <button
                              onClick={() => markAsRead(n._id)}
                              className="p-1 hover:bg-primary/10 rounded transition-colors"
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4 text-primary" />
                            </button>
                          )}
                          
                          <button
                            onClick={() => deleteNotification(n._id)}
                            className="p-1 hover:bg-critical/10 rounded transition-colors"
                            title="Delete"
                          >
                            <X className="w-4 h-4 text-text-muted hover:text-critical" />
                          </button>
                        </div>
                      </div>

                      {/* Unread Indicator */}
                      {!n.read && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-3 border-t border-border">
                <button className="w-full text-center text-sm text-primary hover:text-primary-dark font-medium transition-colors">
                  View all notifications
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Notifications;
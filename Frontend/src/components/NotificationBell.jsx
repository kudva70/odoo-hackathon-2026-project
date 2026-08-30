import { useEffect, useRef, useState } from "react";
import { api } from "../services/api";
import "./NotificationBell.css";

function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function NotificationBell({ userId }) {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  async function loadUnreadCount() {
    if (!userId) return;
    try {
      const data = await api.notifications.getUnreadCount(userId);
      setUnreadCount(data.count);
    } catch {
      // Silently ignore — a failed badge count shouldn't disrupt the page.
    }
  }

  useEffect(() => {
    loadUnreadCount();
    const interval = setInterval(loadUnreadCount, 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleOpen() {
    setOpen((prev) => !prev);

    if (!open && userId) {
      setLoading(true);
      try {
        const data = await api.notifications.getByUser(userId);
        setNotifications(data);
      } finally {
        setLoading(false);
      }
    }
  }

  async function handleMarkAllRead() {
    if (!userId) return;
    await api.notifications.markAllRead(userId);
    setUnreadCount(0);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: 1 })));
  }

  async function handleItemClick(notification) {
    if (!notification.is_read) {
      await api.notifications.markRead(notification.id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notification.id ? { ...n, is_read: 1 } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  }

  return (
    <div className="notification-bell-container" ref={containerRef}>
      <button className="notification-bell" onClick={handleOpen} aria-label="Notifications">
        🔔
        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
      </button>

      {open && (
        <div className="notification-dropdown">
          <div className="notification-dropdown-header">
            <strong>Notifications</strong>
            {unreadCount > 0 && (
              <button className="mark-all-read" onClick={handleMarkAllRead}>
                Mark all read
              </button>
            )}
          </div>

          {loading && <p className="notification-empty">Loading…</p>}

          {!loading && notifications.length === 0 && (
            <p className="notification-empty">No notifications yet.</p>
          )}

          {!loading && notifications.map((n) => (
            <div
              key={n.id}
              className={`notification-item ${n.is_read ? "" : "unread"}`}
              onClick={() => handleItemClick(n)}
            >
              <div className="notification-title">{n.title}</div>
              <div className="notification-message">{n.message}</div>
              <div className="notification-time">{timeAgo(n.created_at)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
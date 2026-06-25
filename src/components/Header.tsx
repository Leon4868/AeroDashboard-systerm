import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  Settings, 
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
  type: 'info' | 'success' | 'warning';
}

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Notification items state
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: '1', title: '新增 1 位管理员注册请求', time: '5分钟前', unread: true, type: 'info' },
    { id: '2', title: '服务器 CPU 负载恢复正常', time: '12分钟前', unread: true, type: 'success' },
    { id: '3', title: '商品 "Wireless Mouse" 库存低于阈值', time: '1小时前', unread: false, type: 'warning' },
    { id: '4', title: '系统备份已顺利完成', time: '5小时前', unread: false, type: 'success' }
  ]);

  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    const breadcrumbMap: { [key: string]: string } = {
      dashboard: '控制台',
      users: '用户管理',
      products: '产品管理',
      settings: '系统设置'
    };

    return (
      <div className="breadcrumbs">
        <Link to="/dashboard" className="breadcrumb-link">主页</Link>
        {paths.map((path, idx) => {
          const isLast = idx === paths.length - 1;
          const label = breadcrumbMap[path] || path;
          return (
            <React.Fragment key={path}>
              <span className="breadcrumb-separator">/</span>
              {isLast ? (
                <span className="breadcrumb-current">{label}</span>
              ) : (
                <Link to={`/${path}`} className="breadcrumb-link">{label}</Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      showToast(`全局搜索: "${searchQuery}" (正在搜索中...)`, 'info');
    }
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast('已全部标记为已读', 'success');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    showToast('已清空所有通知', 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('您已成功退出登录', 'info');
    navigate('/login');
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="header glass">
      <div className="header-left">
        {getBreadcrumbs()}
      </div>

      <div className="header-right">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="header-search">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="搜索任何内容..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </form>

        {/* Theme Toggle */}
        <button 
          className="btn-icon header-btn" 
          onClick={toggleTheme} 
          title={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="dropdown-container" ref={notificationRef}>
          <button 
            className="btn-icon header-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
            title="通知中心"
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          {showNotifications && (
            <div className="dropdown-menu notification-dropdown anim-scale-up">
              <div className="dropdown-header flex-between">
                <h3>系统通知</h3>
                <div className="dropdown-header-actions">
                  <button onClick={handleMarkAllRead} className="action-text-btn">全部已读</button>
                  <span className="action-dot">•</span>
                  <button onClick={handleClearNotifications} className="action-text-btn">清空</button>
                </div>
              </div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="empty-state flex-center">
                    <span className="empty-text">当前暂无通知</span>
                  </div>
                ) : (
                  notifications.map(item => (
                    <div key={item.id} className={`notification-item ${item.unread ? 'unread' : ''}`}>
                      <div className="item-indicator" style={{ 
                        backgroundColor: item.type === 'success' ? 'var(--success)' : 
                                         item.type === 'warning' ? 'var(--warning)' : 
                                         'var(--primary)'
                      }} />
                      <div className="item-content">
                        <p className="item-title">{item.title}</p>
                        <span className="item-time">{item.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        {user && (
          <div className="dropdown-container" ref={profileRef}>
            <button 
              className="profile-trigger" 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <img src={user.avatar} alt={user.username} className="profile-trigger-avatar" />
              <span className="profile-trigger-name">{user.username}</span>
              <ChevronDown size={14} className={`profile-trigger-arrow ${showProfileMenu ? 'open' : ''}`} />
            </button>

            {showProfileMenu && (
              <div className="dropdown-menu profile-dropdown anim-scale-up">
                <div className="profile-dropdown-user">
                  <div className="profile-dropdown-user-name">{user.username}</div>
                  <div className="profile-dropdown-user-email">{user.email}</div>
                </div>
                <hr className="dropdown-divider" />
                <Link to="/settings" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                  <Settings size={14} />
                  <span>系统设置</span>
                </Link>
                <hr className="dropdown-divider" />
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <LogOut size={14} />
                  <span>退出登录</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          height: var(--header-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          z-index: 999;
          border-bottom: 1px solid var(--border-color);
        }
        
        /* Adjustment for sidebar width */
        .sidebar + .main-content .header {
          left: var(--sidebar-width);
          transition: left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .sidebar.collapsed + .main-content .header {
          left: var(--sidebar-collapsed-width);
        }

        .header-left {
          display: flex;
          align-items: center;
        }

        /* Breadcrumbs styling */
        .breadcrumbs {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
        }
        .breadcrumb-link {
          font-weight: 500;
          transition: color 0.2s;
        }
        .breadcrumb-link:hover {
          color: var(--primary);
        }
        .breadcrumb-separator {
          color: var(--text-muted);
        }
        .breadcrumb-current {
          color: var(--text-primary);
          font-weight: 600;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        /* Global Search Input styling */
        .header-search {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input {
          padding: 8px 16px 8px 36px;
          border-radius: 20px;
          border: 1px solid var(--input-border);
          background-color: var(--input-bg);
          color: var(--text-primary);
          font-size: 13px;
          width: 220px;
          transition: all 0.2s ease;
        }
        .search-input:focus {
          width: 280px;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .header-btn {
          border-radius: 50%;
        }

        /* Notification Badge */
        .notification-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--danger);
          color: white;
          font-size: 10px;
          font-weight: 700;
          min-width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          border: 2px solid var(--bg-card);
        }

        /* Dropdowns Container */
        .dropdown-container {
          position: relative;
        }
        .dropdown-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 12px);
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius);
          box-shadow: var(--shadow-lg);
          z-index: 1100;
          overflow: hidden;
        }

        /* Notification Dropdown */
        .notification-dropdown {
          width: 320px;
        }
        .dropdown-header {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .dropdown-header h3 {
          font-size: 14px;
          font-weight: 600;
        }
        .dropdown-header-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .action-text-btn {
          background: none;
          border: none;
          color: var(--primary);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
        }
        .action-text-btn:hover {
          text-decoration: underline;
        }
        .action-dot {
          color: var(--text-muted);
          font-size: 10px;
        }
        .notification-list {
          max-height: 280px;
          overflow-y: auto;
        }
        .notification-item {
          display: flex;
          gap: 12px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-color);
          position: relative;
          transition: background-color 0.2s;
        }
        .notification-item:hover {
          background-color: var(--secondary);
        }
        .notification-item.unread {
          background-color: var(--primary-light);
        }
        .item-indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }
        .item-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-title {
          font-size: 13px;
          line-height: 1.4;
          color: var(--text-primary);
        }
        .item-time {
          font-size: 11px;
          color: var(--text-muted);
        }
        .empty-state {
          padding: 32px 16px;
          color: var(--text-muted);
          font-size: 13px;
        }

        /* Profile Trigger */
        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 20px;
          transition: background-color 0.2s;
        }
        .profile-trigger:hover {
          background-color: var(--secondary);
        }
        .profile-trigger-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
          border: 1.5px solid var(--primary);
        }
        .profile-trigger-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          display: none;
        }
        @media (min-width: 768px) {
          .profile-trigger-name {
            display: inline;
          }
        }
        .profile-trigger-arrow {
          color: var(--text-secondary);
          transition: transform 0.2s ease;
        }
        .profile-trigger-arrow.open {
          transform: rotate(180deg);
        }

        /* Profile Dropdown */
        .profile-dropdown {
          width: 200px;
          padding: 6px 0;
        }
        .profile-dropdown-user {
          padding: 12px 16px 8px;
        }
        .profile-dropdown-user-name {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-primary);
        }
        .profile-dropdown-user-email {
          font-size: 11px;
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dropdown-divider {
          border: none;
          border-top: 1px solid var(--border-color);
          margin: 6px 0;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          font-size: 13px;
          color: var(--text-secondary);
          width: 100%;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s, color 0.2s;
        }
        .dropdown-item:hover {
          background-color: var(--secondary);
          color: var(--text-primary);
        }
        .logout-item:hover {
          color: var(--danger);
          background-color: var(--danger-light);
        }
      `}</style>
    </header>
  );
};

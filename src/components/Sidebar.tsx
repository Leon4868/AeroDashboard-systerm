import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('您已成功退出登录', 'info');
    navigate('/login');
  };

  const menuItems = [
    { name: '控制台', path: '/dashboard', icon: LayoutDashboard },
    { name: '用户管理', path: '/users', icon: Users },
    { name: '产品管理', path: '/products', icon: ShoppingBag },
    { name: '系统设置', path: '/settings', icon: Settings },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon flex-center">
            <ShieldAlert size={20} className="logo-svg" />
          </div>
          {!collapsed && <span className="logo-text">AeroAdmin</span>}
        </div>
        <button className="sidebar-toggle btn-icon" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="nav-item-icon flex-center">
                <Icon size={18} />
              </div>
              {!collapsed && <span className="nav-item-text">{item.name}</span>}
              {!collapsed && <span className="nav-item-tooltip">{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && user && (
          <div className="sidebar-user">
            <img src={user.avatar} alt={user.username} className="user-avatar" />
            <div className="user-info">
              <div className="user-name">{user.username}</div>
              <div className="user-role">{user.role}</div>
            </div>
          </div>
        )}
        <button className="nav-item logout-btn" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}>
          <div className="nav-item-icon flex-center" style={{ color: 'var(--danger)' }}>
            <LogOut size={18} />
          </div>
          {!collapsed && <span className="nav-item-text" style={{ color: 'var(--danger)' }}>退出登录</span>}
        </button>
      </div>

      <style>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          background-color: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          z-index: 1000;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .sidebar.collapsed {
          width: var(--sidebar-collapsed-width);
        }
        .sidebar-header {
          height: var(--header-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          overflow: hidden;
        }
        .logo-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--primary), hsl(var(--primary-h), var(--primary-s), 45%));
          color: white;
          flex-shrink: 0;
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
        }
        .sidebar-toggle {
          width: 28px;
          height: 28px;
          border-radius: 6px;
        }
        .sidebar-nav {
          flex: 1;
          padding: 24px 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 8px;
          color: var(--text-secondary);
          transition: all 0.2s ease;
          position: relative;
        }
        .nav-item-icon {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .nav-item-text {
          font-size: 14px;
          font-weight: 500;
          white-space: nowrap;
        }
        .nav-item:hover {
          color: var(--text-primary);
          background-color: var(--secondary);
        }
        .nav-item.active {
          color: var(--primary);
          background-color: var(--primary-light);
          font-weight: 600;
        }
        .sidebar.collapsed .nav-item {
          justify-content: center;
          padding: 10px 0;
        }
        .sidebar.collapsed .nav-item-text {
          display: none;
        }
        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 6px;
          background-color: var(--secondary);
          border-radius: 8px;
          overflow: hidden;
        }
        .user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }
        .user-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .user-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .user-role {
          font-size: 11px;
          color: var(--text-muted);
        }
        .logout-btn:hover {
          background-color: var(--danger-light) !important;
        }
      `}</style>
    </aside>
  );
};

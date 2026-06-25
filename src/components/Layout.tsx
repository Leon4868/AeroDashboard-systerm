import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('aero-sidebar-collapsed') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('aero-sidebar-collapsed', String(collapsed));
  }, [collapsed]);

  return (
    <div className="layout-container anim-fade-in">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <div className={`main-content ${collapsed ? 'collapsed' : ''}`}>
        <Header />
        
        <main className="page-container anim-slide-up">
          <Outlet />
        </main>
        
        <footer className="footer-layout">
          <div className="footer-content flex-between">
            <span>&copy; 2026 AeroDashboard. All rights reserved.</span>
            <div className="footer-links">
              <a href="#terms" className="footer-link">使用条款</a>
              <span className="footer-dot">•</span>
              <a href="#privacy" className="footer-link">隐私政策</a>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        .footer-layout {
          padding: 16px 28px;
          border-top: 1px solid var(--border-color);
          background-color: var(--bg-card);
          color: var(--text-muted);
          font-size: 12px;
          z-index: 10;
        }
        .footer-content {
          max-width: 100%;
        }
        .footer-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .footer-link {
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .footer-link:hover {
          color: var(--primary);
        }
        .footer-dot {
          color: var(--border-color);
        }
      `}</style>
    </div>
  );
};
export default Layout;

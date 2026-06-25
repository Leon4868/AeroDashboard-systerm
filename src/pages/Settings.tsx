import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  Sliders, 
  Bell, 
  ShieldCheck, 
  Check, 
  Camera,
  Globe,
  Key
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

interface ColorTheme {
  name: string;
  hue: number;
  saturation: number;
  lightness: number;
  class: string;
}

export const Settings: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'profile' | 'system' | 'notifications' | 'security'>('profile');

  // Form Profile State
  const [displayName, setDisplayName] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Form Notifications State
  const [notifyOrders, setNotifyOrders] = useState(true);
  const [notifyUsers, setNotifyUsers] = useState(false);
  const [notifySystem, setNotifySystem] = useState(true);

  // Form System State
  const [systemLang, setSystemLang] = useState('zh');
  const [sidebarDefaultCollapsed, setSidebarDefaultCollapsed] = useState(false);

  // Form Accent Color State
  const [currentHue, setCurrentHue] = useState<number>(() => {
    const saved = localStorage.getItem('aero-accent-hue');
    return saved ? Number(saved) : 250; // Default Indigo (250)
  });

  const accentColors: ColorTheme[] = [
    { name: '皇家靛蓝', hue: 250, saturation: 84, lightness: 60, class: 'color-indigo' },
    { name: '活力粉紫', hue: 285, saturation: 75, lightness: 55, class: 'color-purple' },
    { name: '极光翡翠', hue: 142, saturation: 70, lightness: 45, class: 'color-green' },
    { name: '深海湛蓝', hue: 200, saturation: 90, lightness: 48, class: 'color-blue' },
    { name: '炽热烈焰', hue: 10, saturation: 85, lightness: 58, class: 'color-red' },
    { name: '璀璨琥珀', hue: 38, saturation: 92, lightness: 50, class: 'color-amber' }
  ];

  // Dynamic Accent color application
  useEffect(() => {
    const root = document.documentElement;
    const color = accentColors.find(c => c.hue === currentHue);
    if (color) {
      root.style.setProperty('--primary-h', String(color.hue));
      root.style.setProperty('--primary-s', `${color.saturation}%`);
      root.style.setProperty('--primary-l', `${color.lightness}%`);
      localStorage.setItem('aero-accent-hue', String(color.hue));
    }
  }, [currentHue]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !email.trim()) {
      showToast('用户名和邮箱不能为空', 'warning');
      return;
    }

    updateUserProfile({
      username: displayName,
      email: email,
      avatar: avatar
    });
    showToast('个人资料已更新成功', 'success');
  };

  const handleAvatarChange = () => {
    const mockAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    ];
    // Random select another avatar
    const currentIdx = mockAvatars.indexOf(avatar);
    let nextIdx = Math.floor(Math.random() * mockAvatars.length);
    if (nextIdx === currentIdx) {
      nextIdx = (nextIdx + 1) % mockAvatars.length;
    }
    setAvatar(mockAvatars[nextIdx]);
    showToast('头像随机更换，点击保存后生效', 'info');
  };

  const handleNotificationsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('通知偏好设置已保存', 'success');
  };

  const handleSystemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('系统全局参数已更新', 'success');
  };

  return (
    <>
      <div>
        <h1 style={{ margin: 0, fontSize: '28px' }}>系统设置</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
          在此自定义配置您的管理账户、更换系统主题配色或调整通知偏好。
        </p>
      </div>

      <div className="settings-layout">
        {/* Left Side: Navigation Tabs */}
        <div className="card settings-tabs-card">
          <div className="settings-tabs-list">
            <button 
              className={`settings-tab-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <UserIcon size={16} />
              <span>个人资料</span>
            </button>
            <button 
              className={`settings-tab-item ${activeTab === 'system' ? 'active' : ''}`}
              onClick={() => setActiveTab('system')}
            >
              <Sliders size={16} />
              <span>系统选项</span>
            </button>
            <button 
              className={`settings-tab-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={16} />
              <span>通知配置</span>
            </button>
            <button 
              className={`settings-tab-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <ShieldCheck size={16} />
              <span>账户安全</span>
            </button>
          </div>
        </div>

        {/* Right Side: Tab Panel Content */}
        <div className="settings-panel-container">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="card settings-panel anim-fade-in">
              <h3>账户个人资料</h3>
              <p className="panel-desc">更新您的账户头像、显示名称和接收系统邮件的邮箱地址。</p>
              
              <form onSubmit={handleProfileSubmit}>
                <div className="avatar-upload-box flex-center">
                  <div className="avatar-preview-wrapper">
                    <img src={avatar} alt="Avatar Preview" className="avatar-preview-img" />
                    <button type="button" className="avatar-edit-overlay flex-center" onClick={handleAvatarChange} title="点击更换测试头像">
                      <Camera size={16} />
                    </button>
                  </div>
                  <div className="avatar-upload-info">
                    <h4>账户头像</h4>
                    <p>点击相册图标可循环预览推荐的系统预置头像。</p>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">管理员账号</label>
                  <input type="text" className="input-field" value="admin" disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                  <span className="input-helper">登录账号不可变更</span>
                </div>

                <div className="form-group">
                  <label className="form-label">显示名称</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="请输入显示昵称"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">安全邮箱</label>
                  <input 
                    type="email" 
                    className="input-field" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@aerodashboard.com"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>保存信息</button>
              </form>
            </div>
          )}

          {/* SYSTEM TAB */}
          {activeTab === 'system' && (
            <div className="card settings-panel anim-fade-in">
              <h3>系统全局配置</h3>
              <p className="panel-desc">调整主题色系、默认侧边栏状态以及全局本地化语言。</p>
              
              <form onSubmit={handleSystemSubmit}>
                {/* Accent Color Customizer */}
                <div className="settings-section">
                  <h4 style={{ marginBottom: '12px', fontSize: '14px' }}>系统主题强调色</h4>
                  <div className="accent-color-list">
                    {accentColors.map(color => (
                      <button
                        key={color.hue}
                        type="button"
                        className={`accent-color-bubble ${color.class} ${currentHue === color.hue ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentHue(color.hue);
                          showToast(`已更换主题强调色为 "${color.name}"`, 'success');
                        }}
                        title={color.name}
                      >
                        {currentHue === color.hue && <Check size={14} className="check-icon" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme Mode Toggle */}
                <div className="settings-section flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <h4 style={{ fontSize: '14px' }}>暗黑夜间模式</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>切换全局暗黑模式或明亮模式，保存偏好。</p>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-outline" 
                    onClick={toggleTheme}
                  >
                    {theme === 'dark' ? '已开启暗黑' : '已开启亮色'}
                  </button>
                </div>

                {/* Sidebar collapsed */}
                <div className="settings-section flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <h4 style={{ fontSize: '14px' }}>默认收缩侧边栏</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>进入后台管理系统后默认折叠左侧侧边栏。</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={sidebarDefaultCollapsed} 
                      onChange={(e) => setSidebarDefaultCollapsed(e.target.checked)}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                {/* Language Select */}
                <div className="form-group" style={{ marginTop: '20px' }}>
                  <label className="form-label">
                    <Globe size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                    <span>系统展示语言</span>
                  </label>
                  <select 
                    className="input-field" 
                    value={systemLang}
                    onChange={(e) => setSystemLang(e.target.value)}
                  >
                    <option value="zh">简体中文 (Simplified Chinese)</option>
                    <option value="en">English (US)</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary">保存参数</button>
              </form>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="card settings-panel anim-fade-in">
              <h3>通知中心配置</h3>
              <p className="panel-desc">配置哪些系统事件将触发顶部顶栏通知或者向管理员发送邮件提示。</p>
              
              <form onSubmit={handleNotificationsSubmit}>
                <div className="notification-toggle-item flex-between">
                  <div>
                    <h4>新订单提醒</h4>
                    <p>当有买家付款完成产生新订单时进行推送提示。</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifyOrders} onChange={(e) => setNotifyOrders(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="notification-toggle-item flex-between">
                  <div>
                    <h4>新用户注册申请审核</h4>
                    <p>外部注册或授权用户接入后台时发出弹窗确认请求。</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifyUsers} onChange={(e) => setNotifyUsers(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="notification-toggle-item flex-between">
                  <div>
                    <h4>服务器性能与警报</h4>
                    <p>CPU 负载过高、数据库连接异常或安全漏洞预警时发起强通知。</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifySystem} onChange={(e) => setNotifySystem(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '24px' }}>保存通知设置</button>
              </form>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div className="card settings-panel anim-fade-in">
              <h3>账户安全性</h3>
              <p className="panel-desc">修改当前管理员密码、启用双因子两步验证 (2FA) 并审核登录日志。</p>
              
              <div className="security-form">
                <div className="form-group">
                  <label className="form-label">当前账户密码</label>
                  <input type="password" placeholder="••••••••••••" className="input-field" />
                </div>

                <div className="form-group">
                  <label className="form-label">设置新密码</label>
                  <input type="password" placeholder="请输入高强度新密码" className="input-field" />
                </div>

                <button 
                  className="btn btn-outline"
                  onClick={() => showToast('演示环境不支持更改管理员核心凭证', 'warning')}
                  style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
                >
                  <Key size={14} />
                  <span>更新账户密码</span>
                </button>

                <hr className="dropdown-divider" style={{ margin: '24px 0' }} />

                <div className="flex-between">
                  <div>
                    <h4 style={{ fontSize: '14px' }}>双因子两步验证 (2FA)</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>除了密码之外，提供额外的手机谷歌验证码验证。</p>
                  </div>
                  <button className="btn btn-primary" onClick={() => showToast('已激活绑定申请，扫码进行绑定。', 'info')}>立即启用</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <style>{`
        .settings-layout {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        @media (min-width: 1024px) {
          .settings-layout {
            flex-direction: row;
            align-items: flex-start;
          }
        }

        .settings-tabs-card {
          width: 100%;
          padding: 12px;
        }
        @media (min-width: 1024px) {
          .settings-tabs-card {
            width: 240px;
            flex-shrink: 0;
          }
        }
        
        .settings-tabs-list {
          display: flex;
          flex-direction: row;
          gap: 4px;
          overflow-x: auto;
        }
        @media (min-width: 1024px) {
          .settings-tabs-list {
            flex-direction: column;
            overflow-x: visible;
          }
        }

        .settings-tab-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          border-radius: 8px;
          color: var(--text-secondary);
          background: none;
          border: none;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          text-align: left;
        }
        .settings-tab-item:hover {
          background-color: var(--secondary);
          color: var(--text-primary);
        }
        .settings-tab-item.active {
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 600;
        }
        @media (min-width: 1024px) {
          .settings-tab-item {
            width: 100%;
          }
        }

        .settings-panel-container {
          flex: 1;
          min-width: 0;
        }
        .settings-panel h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        .panel-desc {
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 24px;
        }

        /* Avatar styling */
        .avatar-upload-box {
          justify-content: flex-start;
          gap: 20px;
          margin-bottom: 24px;
          background-color: var(--secondary);
          padding: 16px;
          border-radius: 10px;
        }
        .avatar-preview-wrapper {
          position: relative;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          border: 2.5px solid var(--primary);
        }
        .avatar-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .avatar-edit-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0,0,0,0.5);
          color: white;
          border: none;
          opacity: 0;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .avatar-preview-wrapper:hover .avatar-edit-overlay {
          opacity: 1;
        }
        .avatar-upload-info h4 {
          font-size: 14px;
        }
        .avatar-upload-info p {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .input-helper {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        /* Accent Color Bubbles Customizer */
        .accent-color-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .accent-color-bubble {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          position: relative;
        }
        .accent-color-bubble.active {
          border-color: var(--text-primary);
          transform: scale(1.1);
        }
        .color-indigo { background-color: hsl(250, 84%, 60%); }
        .color-purple { background-color: hsl(285, 75%, 55%); }
        .color-green { background-color: hsl(142, 70%, 45%); }
        .color-blue { background-color: hsl(200, 90%, 48%); }
        .color-red { background-color: hsl(10, 85%, 58%); }
        .color-amber { background-color: hsl(38, 92%, 50%); }
        .check-icon {
          color: white;
        }

        /* Toggle switches */
        .switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
          flex-shrink: 0;
        }
        .switch input { 
          opacity: 0;
          width: 0;
          height: 0;
        }
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--border-color);
          transition: .3s;
        }
        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
        }
        input:checked + .slider {
          background-color: var(--primary);
        }
        input:checked + .slider:before {
          transform: translateX(20px);
        }
        .slider.round {
          border-radius: 34px;
        }
        .slider.round:before {
          border-radius: 50%;
        }

        .notification-toggle-item {
          padding: 16px 0;
          border-bottom: 1px solid var(--border-color);
        }
        .notification-toggle-item h4 {
          font-size: 14px;
        }
        .notification-toggle-item p {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 4px;
        }
      `}</style>
    </>
  );
};
export default Settings;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      showToast('请输入完整的账号和密码', 'warning');
      triggerShake();
      return;
    }

    setLoading(true);
    try {
      const success = await login(username, password);
      if (success) {
        showToast('登录成功！欢迎回来。', 'success');
        navigate('/dashboard');
      } else {
        showToast('账号或密码错误 (提示: admin / admin)', 'error');
        triggerShake();
      }
    } catch (err) {
      showToast('网络错误，请稍后再试', 'error');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="login-wrapper flex-center">
      <div className="login-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <div className={`login-card glass ${shake ? 'anim-shake' : ''}`}>
        <div className="login-header">
          <div className="login-logo flex-center">
            <ShieldAlert size={28} />
          </div>
          <h2>AeroDashboard</h2>
          <p>欢迎回来，请登录您的管理账户</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <span className="input-icon flex-center">
              <Mail size={18} />
            </span>
            <input
              type="text"
              className="input-field icon-padding"
              placeholder="请输入账号 (admin)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              autoComplete="username"
            />
          </div>

          <div className="form-group" style={{ marginBottom: '8px' }}>
            <span className="input-icon flex-center">
              <Lock size={18} />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              className="input-field icon-padding"
              placeholder="请输入密码 (admin)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle flex-center btn-icon"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="form-actions flex-between">
            <label className="checkbox-container">
              <input type="checkbox" defaultChecked />
              <span className="checkmark"></span>
              记住我
            </label>
            <a href="#forgot" className="forgot-link" onClick={() => showToast('请联系系统管理员重置密码', 'info')}>
              忘记密码？
            </a>
          </div>

          <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
            {loading ? (
              <span className="loading-spinner"></span>
            ) : (
              '立即登录'
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>测试账号: <code className="login-code">admin</code> / 密码: <code className="login-code">admin</code></p>
        </div>
      </div>

      <style>{`
        .login-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, rgba(0, 0, 0, 0) 40%),
                      radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.15) 0%, rgba(0, 0, 0, 0) 40%),
                      var(--bg-app);
          z-index: 2000;
          overflow: hidden;
        }

        .login-bg-shapes {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          mix-blend-mode: screen;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          background: var(--primary);
          top: 20%;
          left: 20%;
          animation: pulse 6s infinite alternate;
        }

        .shape-2 {
          width: 400px;
          height: 400px;
          background: hsl(270, 84%, 60%);
          bottom: 15%;
          right: 20%;
          animation: pulse 8s infinite alternate-reverse;
        }

        .login-card {
          width: 420px;
          max-width: 90%;
          border-radius: 16px;
          padding: 40px;
          box-shadow: var(--shadow-xl);
          z-index: 10;
          position: relative;
        }

        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-logo {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), hsl(var(--primary-h), var(--primary-s), 45%));
          color: white;
          margin: 0 auto 16px;
          box-shadow: 0 8px 16px rgba(99, 102, 241, 0.25);
        }

        .login-header h2 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .login-header p {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .login-form .form-group {
          position: relative;
          margin-bottom: 18px;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
          z-index: 2;
        }

        .icon-padding {
          padding-left: 44px !important;
        }

        .password-toggle {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          z-index: 2;
        }

        .form-actions {
          font-size: 13px;
          margin-bottom: 24px;
        }

        /* Custom Checkbox */
        .checkbox-container {
          display: flex;
          align-items: center;
          position: relative;
          padding-left: 24px;
          cursor: pointer;
          color: var(--text-secondary);
          user-select: none;
        }
        .checkbox-container input {
          position: absolute;
          opacity: 0;
          cursor: pointer;
          height: 0;
          width: 0;
        }
        .checkmark {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          height: 16px;
          width: 16px;
          background-color: var(--input-bg);
          border: 1px solid var(--input-border);
          border-radius: 4px;
          transition: all 0.2s;
        }
        .checkbox-container:hover input ~ .checkmark {
          border-color: var(--primary);
        }
        .checkbox-container input:checked ~ .checkmark {
          background-color: var(--primary);
          border-color: var(--primary);
        }
        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
        }
        .checkbox-container input:checked ~ .checkmark:after {
          display: block;
        }
        .checkbox-container .checkmark:after {
          left: 5px;
          top: 2px;
          width: 4px;
          height: 8px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }

        .forgot-link {
          color: var(--primary);
          font-weight: 500;
        }
        .forgot-link:hover {
          text-decoration: underline;
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          font-size: 15px;
          font-weight: 600;
          border-radius: 8px;
          margin-bottom: 20px;
        }

        .login-footer {
          text-align: center;
          font-size: 12px;
          color: var(--text-muted);
        }
        .login-code {
          background-color: var(--secondary);
          color: var(--text-primary);
          padding: 2px 4px;
          border-radius: 4px;
          font-family: monospace;
          font-size: 11px;
        }

        /* Loading Spinner */
        .loading-spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  UserPlus, 
  Edit, 
  Trash2, 
  UserCheck, 
  UserX,
  Filter,
  X
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'Editor' | 'Viewer';
  status: 'active' | 'suspended';
  avatar: string;
  createdDate: string;
}

export const Users: React.FC = () => {
  const { showToast } = useToast();
  
  // Initial Mock Users
  const [users, setUsers] = useState<UserItem[]>([
    { id: '1', name: '张伟', email: 'zhangwei@aerodashboard.com', role: 'Administrator', status: 'active', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80', createdDate: '2026-01-10' },
    { id: '2', name: '李娜', email: 'lina@aerodashboard.com', role: 'Editor', status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80', createdDate: '2026-02-14' },
    { id: '3', name: '王明', email: 'wangming@aerodashboard.com', role: 'Viewer', status: 'suspended', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=80&q=80', createdDate: '2026-03-01' },
    { id: '4', name: '刘洋', email: 'liuyang@aerodashboard.com', role: 'Editor', status: 'active', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=80&q=80', createdDate: '2026-04-18' },
    { id: '5', name: '陈芳', email: 'chenfang@aerodashboard.com', role: 'Viewer', status: 'active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80', createdDate: '2026-05-22' }
  ]);

  // Search, Filter & Pagination states
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<'Administrator' | 'Editor' | 'Viewer'>('Viewer');
  const [formStatus, setFormStatus] = useState<'active' | 'suspended'>('active');

  // Filtered Users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === 'all' || user.role === roleFilter;
      const matchStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Open Modal to Add User
  const handleOpenAdd = () => {
    setEditingUser(null);
    setFormName('');
    setFormEmail('');
    setFormRole('Viewer');
    setFormStatus('active');
    setModalOpen(true);
  };

  // Open Modal to Edit User
  const handleOpenEdit = (user: UserItem) => {
    setEditingUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormRole(user.role);
    setFormStatus(user.status);
    setModalOpen(true);
  };

  // Save Form (Add or Edit)
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) {
      showToast('请填写所有必填字段', 'warning');
      return;
    }
    // Simple email regex validation
    if (!/\S+@\S+\.\S+/.test(formEmail)) {
      showToast('请输入有效的邮箱地址', 'warning');
      return;
    }

    if (editingUser) {
      // Edit User
      setUsers(prev => prev.map(u => u.id === editingUser.id ? {
        ...u,
        name: formName,
        email: formEmail,
        role: formRole,
        status: formStatus
      } : u));
      showToast('用户信息已成功更新', 'success');
    } else {
      // Add User
      const newUser: UserItem = {
        id: Math.random().toString(36).substring(2, 9),
        name: formName,
        email: formEmail,
        role: formRole,
        status: formStatus,
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*999999)}?auto=format&fit=crop&w=80&q=80`,
        createdDate: new Date().toISOString().split('T')[0]
      };
      setUsers(prev => [...prev, newUser]);
      showToast(`用户 "${formName}" 创建成功`, 'success');
    }
    setModalOpen(false);
  };

  // Toggle user status active/suspended
  const toggleStatus = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        showToast(`已成功将用户状态切换为 ${nextStatus === 'active' ? '启用' : '禁用'}`, 'info');
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Confirm delete
  const handleDeleteClick = (id: string) => {
    setDeleteConfirmOpen(id);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmOpen) {
      const userToDelete = users.find(u => u.id === deleteConfirmOpen);
      setUsers(prev => prev.filter(u => u.id !== deleteConfirmOpen));
      showToast(`已成功删除用户 ${userToDelete?.name || ''}`, 'success');
      setDeleteConfirmOpen(null);
    }
  };

  return (
    <>
      <div className="users-header flex-between">
        <div>
          <h1 style={{ margin: 0, fontSize: '28px' }}>用户管理</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            管理 AeroDashboard 后台系统账户，包括增删改查及账户启用/禁用。
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <UserPlus size={16} />
          <span>添加用户</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="card filters-card flex-between">
        <div className="search-box">
          <Search size={16} className="search-box-icon" />
          <input 
            type="text" 
            placeholder="搜索用户名或邮箱..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box-input"
          />
        </div>

        <div className="filters-group">
          <div className="filter-select-wrapper">
            <Filter size={14} className="select-icon" />
            <select 
              value={roleFilter} 
              onChange={(e) => setRoleFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">所有角色</option>
              <option value="Administrator">超级管理员</option>
              <option value="Editor">运营编辑</option>
              <option value="Viewer">只读观察员</option>
            </select>
          </div>

          <div className="filter-select-wrapper">
            <Filter size={14} className="select-icon" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">所有状态</option>
              <option value="active">启用中</option>
              <option value="suspended">已禁用</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card table-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>用户详情</th>
                <th>邮箱</th>
                <th>所属角色</th>
                <th>状态</th>
                <th>注册日期</th>
                <th style={{ textAlign: 'right' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    没有找到符合条件的用户账户
                  </td>
                </tr>
              ) : (
                filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td className="user-profile-cell">
                      <img src={user.avatar} alt={user.name} className="table-user-avatar" />
                      <span className="table-user-name">{user.name}</span>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-tag role-${user.role.toLowerCase()}`}>
                        {user.role === 'Administrator' ? '超级管理员' : 
                         user.role === 'Editor' ? '运营编辑' : '只读观察员'}
                      </span>
                    </td>
                    <td>
                      <span 
                        className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-danger'}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => toggleStatus(user.id)}
                        title="点击快速切换启用/禁用状态"
                      >
                        {user.status === 'active' ? '启用中' : '已禁用'}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{user.createdDate}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="actions-cell">
                        <button 
                          className="btn-icon" 
                          onClick={() => toggleStatus(user.id)}
                          title={user.status === 'active' ? '禁用该用户' : '启用该用户'}
                        >
                          {user.status === 'active' ? <UserX size={14} /> : <UserCheck size={14} />}
                        </button>
                        <button 
                          className="btn-icon" 
                          onClick={() => handleOpenEdit(user)}
                          title="编辑用户信息"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          className="btn-icon delete-action-btn" 
                          onClick={() => handleDeleteClick(user.id)}
                          title="彻底删除该用户"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit/Add Modal overlay */}
      {modalOpen && (
        <div className="modal-overlay flex-center">
          <div className="modal-card anim-scale-up">
            <div className="modal-header flex-between">
              <h2>{editingUser ? '编辑用户信息' : '新增用户账户'}</h2>
              <button className="btn-icon close-modal-btn" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            
            <form onSubmit={handleSaveUser} className="modal-form">
              <div className="form-group">
                <label className="form-label">用户名 <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="请输入真实的用户名"
                />
              </div>

              <div className="form-group">
                <label className="form-label">电子邮箱 <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  type="email" 
                  className="input-field" 
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="example@aerodashboard.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">系统角色</label>
                <select 
                  className="input-field"
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as any)}
                >
                  <option value="Administrator">超级管理员 (Administrator)</option>
                  <option value="Editor">运营编辑 (Editor)</option>
                  <option value="Viewer">只读观察员 (Viewer)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">初始状态</label>
                <select 
                  className="input-field"
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as any)}
                >
                  <option value="active">启用 (Active)</option>
                  <option value="suspended">封禁 (Suspended)</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>取消</button>
                <button type="submit" className="btn btn-primary">保存数据</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmOpen && (
        <div className="modal-overlay flex-center">
          <div className="modal-card confirm-modal anim-scale-up">
            <h2 style={{ fontSize: '18px', color: 'var(--danger)' }}>确定要删除该用户账户吗？</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: '12px 0 24px' }}>
              此操作将永久移除该账户，并清空所有关联设置，且不可被恢复。
            </p>
            <div className="modal-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setDeleteConfirmOpen(null)}>取消</button>
              <button className="btn btn-primary" style={{ backgroundColor: 'var(--danger)' }} onClick={handleConfirmDelete}>
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .users-header {
          margin-bottom: 8px;
        }

        /* Filter block styling */
        .filters-card {
          flex-direction: column;
          gap: 16px;
          padding: 16px 20px;
        }
        @media (min-width: 768px) {
          .filters-card {
            flex-direction: row;
          }
        }

        .search-box {
          position: relative;
          width: 100%;
        }
        @media (min-width: 768px) {
          .search-box {
            width: 320px;
          }
        }
        .search-box-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-box-input {
          width: 100%;
          padding: 8px 16px 8px 36px;
          border-radius: 6px;
          border: 1px solid var(--input-border);
          background-color: var(--input-bg);
          color: var(--text-primary);
          font-size: 13px;
        }
        .search-box-input:focus {
          border-color: var(--primary);
        }

        .filters-group {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          justify-content: flex-end;
        }
        @media (min-width: 768px) {
          .filters-group {
            width: auto;
          }
        }

        .filter-select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        .select-icon {
          position: absolute;
          left: 10px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .filter-select {
          padding: 8px 12px 8px 30px;
          border: 1px solid var(--input-border);
          background-color: var(--input-bg);
          color: var(--text-secondary);
          border-radius: 6px;
          font-size: 13px;
          cursor: pointer;
        }

        /* User Table styles */
        .users-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }
        .users-table th {
          padding: 16px 20px;
          border-bottom: 2px solid var(--border-color);
          color: var(--text-secondary);
          font-weight: 600;
          background-color: var(--secondary);
        }
        .users-table td {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        
        .user-profile-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .table-user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          background-color: var(--border-color);
        }
        .table-user-name {
          font-weight: 600;
        }

        /* Role Badge colors */
        .role-tag {
          display: inline-flex;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
        }
        .role-administrator {
          background-color: hsla(250, 84%, 60%, 0.1);
          color: var(--primary);
        }
        .role-editor {
          background-color: var(--info-light);
          color: var(--info);
        }
        .role-viewer {
          background-color: var(--secondary);
          color: var(--text-secondary);
        }

        .actions-cell {
          display: flex;
          justify-content: flex-end;
          gap: 6px;
        }
        .delete-action-btn:hover {
          color: var(--danger) !important;
          background-color: var(--danger-light);
          border-color: var(--danger) !important;
        }

        /* Modals and Forms */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(4px);
          z-index: 3000;
        }
        .modal-card {
          width: 460px;
          max-width: 90%;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius);
          box-shadow: var(--shadow-xl);
          padding: 24px;
        }
        .confirm-modal {
          width: 380px;
        }
        .modal-header {
          margin-bottom: 20px;
        }
        .modal-header h2 {
          font-size: 18px;
        }
        .modal-form .form-group {
          margin-bottom: 16px;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 24px;
        }
      `}</style>
    </>
  );
};
export default Users;

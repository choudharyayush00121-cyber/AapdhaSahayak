import React, { useState, useEffect } from 'react';
import { api } from '../api';
import PopUpAlertModal from '../components/PopUpAlertModal';
import ThemeToggleBtn from '../components/ThemeToggleBtn';

export default function AdminDashboard({ user, onLogout, onSwitchToUserView }) {
  const [alerts, setAlerts] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loadingAlerts, setLoadingAlerts] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [activeTab, setActiveTab] = useState('alerts');
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Pop-Up Alert Preview State
  const [previewAlert, setPreviewAlert] = useState(null);
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);

  // Form State for creating new Weather Alert
  const [newAlert, setNewAlert] = useState({
    title: '',
    type: 'Heavy Rainfall',
    severity: 'Warning',
    location: '',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAlerts();
    fetchUsers();
  }, []);

  const fetchAlerts = async () => {
    setLoadingAlerts(true);
    try {
      const data = await api.getAlerts();
      setAlerts(data);
    } catch (err) {
      console.error('Failed to fetch alerts:', err);
    } finally {
      setLoadingAlerts(false);
    }
  };

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const data = await api.getAllUsers(user.token);
      setUsersList(data);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleCreateAlert = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAlertMsg({ type: '', text: '' });

    try {
      const created = await api.createAlert(newAlert, user.token);
      setAlerts([created, ...alerts]);
      setAlertMsg({ type: 'success', text: 'Weather Alert broadcasted & Pop-Up triggered successfully!' });
      setPreviewAlert(created);
      setIsPopUpOpen(true);
      setNewAlert({
        title: '',
        type: 'Heavy Rainfall',
        severity: 'Warning',
        location: '',
        description: ''
      });
    } catch (err) {
      setAlertMsg({ type: 'error', text: err.message || 'Failed to broadcast alert.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAlert = async (id) => {
    if (!window.confirm('Are you sure you want to delete this alert broadcast?')) return;
    try {
      await api.deleteAlert(id, user.token);
      setAlerts(alerts.filter(a => a._id !== id));
      setAlertMsg({ type: 'success', text: 'Alert removed successfully.' });
    } catch (err) {
      setAlertMsg({ type: 'error', text: 'Failed to delete alert.' });
    }
  };

  const criticalCount = alerts.filter(a => a.severity === 'Critical').length;

  return (
    <div className="dashboard-layout">
      {/* Top Navbar */}
      <header className="navbar glass-panel">
        <div className="navbar-brand">
          <span className="brand-logo">🛡️ AAPDHA SAHAYAK</span>
          <span className="badge admin-badge">Admin Command Center</span>
        </div>
        <div className="navbar-user">
          <ThemeToggleBtn />
          <button className="btn btn-outline" onClick={onSwitchToUserView}>
            👁️ Citizen View
          </button>
          <div className="user-profile">
            <span className="user-avatar admin-avatar">{user.name ? user.name[0].toUpperCase() : 'A'}</span>
            <div className="user-info">
              <span className="user-name">{user.name} (Admin)</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          <button className="btn btn-danger-outline" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {/* System Stats Overview */}
        <section className="stats-grid">
          <div className="stat-card glass-panel">
            <div className="stat-icon">👥</div>
            <div className="stat-details">
              <span className="stat-value">{usersList.length || 1}</span>
              <span className="stat-label">Registered Citizens</span>
            </div>
          </div>

          <div className="stat-card glass-panel">
            <div className="stat-icon">📢</div>
            <div className="stat-details">
              <span className="stat-value">{alerts.length}</span>
              <span className="stat-label">Active Alerts</span>
            </div>
          </div>

          <div className="stat-card glass-panel border-danger">
            <div className="stat-icon">🚨</div>
            <div className="stat-details">
              <span className="stat-value text-danger">{criticalCount}</span>
              <span className="stat-label">Critical Warnings</span>
            </div>
          </div>

          <div className="stat-card glass-panel">
            <div className="stat-icon">🌐</div>
            <div className="stat-details">
              <span className="stat-value text-success">ONLINE</span>
              <span className="stat-label">System Health</span>
            </div>
          </div>
        </section>

        {alertMsg.text && (
          <div className={`alert-box ${alertMsg.type === 'error' ? 'error-alert' : 'success-alert'}`}>
            <span>{alertMsg.type === 'error' ? '⚠️' : '✅'}</span> {alertMsg.text}
          </div>
        )}

        <div className="admin-grid">
          {/* Left Column: Create Alert Form */}
          <div className="admin-section glass-panel">
            <h3>📣 Broadcast New Weather Alert</h3>
            <p className="subtitle">Publish emergency advisories directly to citizens' dashboards</p>

            <form onSubmit={handleCreateAlert} className="admin-form">
              <div className="form-group">
                <label>Alert Title</label>
                <input
                  type="text"
                  placeholder="e.g. Flash Flood Advisory - Kangra Valley"
                  value={newAlert.title}
                  onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Disaster Type</label>
                  <select
                    value={newAlert.type}
                    onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                  >
                    <option value="Heavy Rainfall">Heavy Rainfall</option>
                    <option value="Flood Warning">Flood Warning</option>
                    <option value="Landslide Warning">Landslide Warning</option>
                    <option value="Cyclone Alert">Cyclone Alert</option>
                    <option value="Heatwave">Heatwave</option>
                    <option value="Thunderstorm">Thunderstorm</option>
                    <option value="General Advisory">General Advisory</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Severity Level</label>
                  <select
                    value={newAlert.severity}
                    onChange={(e) => setNewAlert({ ...newAlert, severity: e.target.value })}
                  >
                    <option value="Critical">🔴 Critical (Immediate Threat)</option>
                    <option value="Warning">🟡 Warning (Caution Advised)</option>
                    <option value="Info">🔵 Info (Advisory)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Target Location / Region</label>
                <input
                  type="text"
                  placeholder="e.g. Shimla & Manali Highways"
                  value={newAlert.location}
                  onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Detailed Description & Instructions</label>
                <textarea
                  rows="4"
                  placeholder="Describe weather threat, precautions, evacuation instructions..."
                  value={newAlert.description}
                  onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary full-width" disabled={submitting}>
                {submitting ? 'Publishing Broadcast...' : '🚀 Broadcast Alert to Citizens'}
              </button>
            </form>
          </div>

          {/* Right Column: Manage Broadcasts & Users Tabs */}
          <div className="admin-section glass-panel">
            <div className="admin-tabs">
              <button 
                className={`tab-btn ${activeTab === 'alerts' ? 'active' : ''}`}
                onClick={() => setActiveTab('alerts')}
              >
                📢 Active Broadcasts ({alerts.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                👥 User Directory ({usersList.length})
              </button>
            </div>

            {activeTab === 'alerts' && (
              <div className="admin-alerts-list">
                {loadingAlerts ? (
                  <div className="loading-spinner">Loading active broadcasts...</div>
                ) : alerts.length === 0 ? (
                  <p>No weather alerts broadcasted yet.</p>
                ) : (
                  alerts.map((a) => (
                    <div key={a._id} className="admin-alert-item glass-panel">
                      <div className="admin-alert-header">
                        <span className={`severity-badge badge-${(a.severity || 'warning').toLowerCase()}`}>
                          {a.severity}
                        </span>
                        <strong>{a.title}</strong>
                      </div>
                      <p className="admin-alert-meta">📍 {a.location} | 🏷️ {a.type}</p>
                      <p className="admin-alert-desc">{a.description}</p>
                      <div className="admin-alert-actions">
                        <span className="time-tag">
                          {a.createdAt ? new Date(a.createdAt).toLocaleDateString() : 'Active'}
                        </span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            className="btn btn-sm btn-outline" 
                            onClick={() => { setPreviewAlert(a); setIsPopUpOpen(true); }}
                          >
                            👁️ Pop-Up Preview
                          </button>
                          <button className="btn btn-sm btn-danger-outline" onClick={() => handleDeleteAlert(a._id)}>
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'users' && (
              <div className="user-table-container">
                {loadingUsers ? (
                  <div className="loading-spinner">Loading users...</div>
                ) : (
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usersList.map(u => (
                        <tr key={u._id}>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>
                            <span className={`badge ${u.role === 'admin' ? 'admin-badge' : 'user-badge'}`}>
                              {u.role || 'user'}
                            </span>
                          </td>
                          <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Pop-Up Alert Preview Modal */}
      <PopUpAlertModal
        isOpen={isPopUpOpen}
        alert={previewAlert}
        onClose={() => setIsPopUpOpen(false)}
        onViewCamps={() => {
          setIsPopUpOpen(false);
          if (onSwitchToUserView) onSwitchToUserView();
        }}
      />
    </div>
  );
}

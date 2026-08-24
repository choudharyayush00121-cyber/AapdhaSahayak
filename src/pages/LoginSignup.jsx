import React, { useState, useEffect } from 'react';
import { api } from '../api';
import ThemeToggleBtn from '../components/ThemeToggleBtn';
import Ticker from '../components/Ticker';
import WeatherModule from '../components/modules/WeatherModule';
import LocationsModule from '../components/modules/LocationsModule';
import LiveLocationModule from '../components/modules/LiveLocationModule';

export default function LoginSignup({ onLoginSuccess }) {
  // Public Portal Front Page Active View: 'weather', 'map', or 'auth'
  const [publicView, setPublicView] = useState('weather');
  const [isLogin, setIsLogin] = useState(true);
  const [alerts, setAlerts] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const data = await api.getAlerts();
      setAlerts(data || []);
    } catch (err) {
      console.error('Failed to load public alerts:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const fillAdminCredentials = () => {
    setPublicView('auth');
    setIsLogin(true);
    setFormData({
      name: 'ayush',
      email: 'choudharyayush00121@gmail.com',
      password: 'Ayush@123',
      role: 'admin'
    });
    setError('');
  };

  const fillCitizenCredentials = () => {
    setPublicView('auth');
    setIsLogin(true);
    setFormData({
      name: 'Citizen Demo',
      email: 'citizen@aapdha.gov.in',
      password: 'User@123',
      role: 'user'
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const cleanEmail = formData.email.trim();

    try {
      if (isLogin) {
        const data = await api.login({ email: cleanEmail, password: formData.password });
        onLoginSuccess(data);
      } else {
        const data = await api.register({ ...formData, email: cleanEmail });
        onLoginSuccess(data);
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Top Authority Header */}
      <div className="top-authority-bar">
        <span>🏛️ STATE DISASTER MANAGEMENT AUTHORITY (SDMA) | AAPDHA SAHAYAK PUBLIC HUB</span>
        <div className="top-links">
          <span>📞 Helpline: <strong>1078</strong></span>
          <span>•</span>
          <span>Emergency Room: <strong>1070</strong></span>
        </div>
      </div>

      {/* Main Public Header Navigation */}
      <header className="navbar glass-panel">
        <div className="navbar-brand">
          <span className="brand-logo">🛡️ AAPDHA SAHAYAK</span>
          <span className="badge user-badge">Public Access Portal</span>
        </div>

        {/* Public View Selection Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${publicView === 'weather' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setPublicView('weather')}
          >
            🌤️ Weather & Forecast
          </button>

          <button
            className={`btn btn-sm ${publicView === 'map' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setPublicView('map')}
          >
            📡 Live Location & Map
          </button>

          <button
            className={`btn btn-sm ${publicView === 'auth' ? 'btn-warning' : 'btn-outline'}`}
            onClick={() => setPublicView('auth')}
          >
            🔑 Login / Sign Up
          </button>
        </div>

        <div className="navbar-user">
          <ThemeToggleBtn />
          <button className="btn btn-primary btn-sm" onClick={() => setPublicView('auth')}>
            Lock / Sign In
          </button>
        </div>
      </header>

      {/* Live Breaking Alerts Ticker */}
      <div className="ticker-section">
        <Ticker alerts={alerts} />
      </div>

      {/* Main Content Area based on selected Public Front View */}
      <main className="dashboard-content">
        {/* PUBLIC WEATHER VIEW */}
        {publicView === 'weather' && (
          <div>
            <div className="alert-box success-alert" style={{ marginBottom: '20px' }}>
              <span>ℹ️</span> 
              <strong>Public Weather View:</strong> You are accessing real-time weather metrics & Doppler radar. 
              <button 
                className="link-btn" 
                style={{ marginLeft: '10px', color: '#047857', fontWeight: 700 }}
                onClick={() => setPublicView('auth')}
              >
                Sign In to broadcast emergency alerts →
              </button>
            </div>
            <WeatherModule />
          </div>
        )}

        {/* PUBLIC LIVE LOCATION & MAP VIEW */}
        {publicView === 'map' && (
          <div>
            <div className="alert-box success-alert" style={{ marginBottom: '20px' }}>
              <span>📡</span> 
              <strong>Public Live Location & Safe Camps Map:</strong> View active safe centers, regional shelters & live radar map. 
              <button 
                className="link-btn" 
                style={{ marginLeft: '10px', color: '#047857', fontWeight: 700 }}
                onClick={() => setPublicView('auth')}
              >
                Sign In to access Citizen Command Center →
              </button>
            </div>
            <LocationsModule />
            <div style={{ marginTop: '24px' }}>
              <LiveLocationModule user={null} />
            </div>
          </div>
        )}

        {/* AUTHENTICATION LOGIN / SIGNUP VIEW */}
        {publicView === 'auth' && (
          <div className="auth-container" style={{ minHeight: 'auto', padding: '10px 0' }}>
            <div className="auth-card glass-panel" style={{ margin: '0 auto' }}>
              <div className="auth-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div className="brand-badge" style={{ marginBottom: 0 }}>
                    <span className="shield-icon">🛡️</span> AAPDHA SAHAYAK
                  </div>
                  <ThemeToggleBtn />
                </div>
                <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                <p className="auth-subtitle">
                  {isLogin 
                    ? 'Sign in to access real-time weather & disaster alerts' 
                    : 'Register to receive emergency updates and safety alerts'}
                </p>
              </div>

              {/* Quick Demo Fill Credentials Header Bar */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button 
                  type="button" 
                  className="btn btn-sm btn-danger-outline" 
                  style={{ flex: 1, fontSize: '0.78rem' }}
                  onClick={fillAdminCredentials}
                >
                  ⚡ Fill Admin Login
                </button>
                <button 
                  type="button" 
                  className="btn btn-sm btn-outline" 
                  style={{ flex: 1, fontSize: '0.78rem' }}
                  onClick={fillCitizenCredentials}
                >
                  👤 Fill Citizen Demo
                </button>
              </div>

              <div className="tab-switcher">
                <button 
                  type="button"
                  className={`tab-btn ${isLogin ? 'active' : ''}`}
                  onClick={() => { setIsLogin(true); setError(''); }}
                >
                  Sign In
                </button>
                <button 
                  type="button"
                  className={`tab-btn ${!isLogin ? 'active' : ''}`}
                  onClick={() => { setIsLogin(false); setError(''); }}
                >
                  Register
                </button>
              </div>

              {error && (
                <div className="alert-box error-alert">
                  <span>⚠️</span> {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="auth-form">
                {!isLogin && (
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <label>Account Role</label>
                    <select name="role" value={formData.role} onChange={handleChange}>
                      <option value="user">Citizen / General User</option>
                      <option value="admin">Disaster Management Admin</option>
                    </select>
                  </div>
                )}

                <button type="submit" className="btn btn-primary full-width" disabled={loading}>
                  {loading ? 'Authenticating...' : isLogin ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <div className="auth-footer">
                <p>
                  {isLogin ? "Don't have an account? " : "Already registered? "}
                  <button 
                    type="button" 
                    className="link-btn" 
                    onClick={() => { setIsLogin(!isLogin); setError(''); }}
                  >
                    {isLogin ? 'Register now' : 'Sign in'}
                  </button>
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Official Footer */}
      <footer className="official-footer glass-panel">
        <div className="footer-content">
          <div className="footer-col">
            <h4>🛡️ AAPDHA SAHAYAK</h4>
            <p>Integrated Disaster Risk Reduction & Emergency Response Portal, Himachal Pradesh Sector.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Hotlines</h4>
            <p>National Helpline: 1078</p>
            <p>State Emergency: 1070</p>
            <p>Ambulance: 108</p>
            <p>NHAI Highway Help: 1033</p>
          </div>
          <div className="footer-col">
            <h4>Official Links</h4>
            <p>NDMA India</p>
            <p>Indian Meteorological Dept (IMD)</p>
            <p>State Disaster Management Authority</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aapdha Sahayak. Public Disaster Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

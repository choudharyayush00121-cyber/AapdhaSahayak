import React, { useState, useEffect } from 'react';
import { api } from '../api';
import Ticker from '../components/Ticker';
import IncidentReportModal from '../components/IncidentReportModal';
import PopUpAlertModal from '../components/PopUpAlertModal';
import ThemeToggleBtn from '../components/ThemeToggleBtn';

// Import 6 Citizen Portal Modules
import WeatherModule from '../components/modules/WeatherModule';
import LocationsModule from '../components/modules/LocationsModule';
import RoadAssistanceModule from '../components/modules/RoadAssistanceModule';
import TrafficModule from '../components/modules/TrafficModule';
import LiveLocationModule from '../components/modules/LiveLocationModule';
import DisasterHelpsModule from '../components/modules/DisasterHelpsModule';

export default function UserDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('weather'); // weather, locations, road, traffic, gps, helps
  const [alerts, setAlerts] = useState([]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isPopUpAlertOpen, setIsPopUpAlertOpen] = useState(false);
  const [activePopUpAlert, setActivePopUpAlert] = useState(null);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const data = await api.getAlerts();
      setAlerts(data);

      // Auto pop-up the most severe active alert on load if available
      if (data && data.length > 0) {
        const criticalAlert = data.find(a => a.severity === 'Critical') || data[0];
        setActivePopUpAlert(criticalAlert);
        // Auto trigger pop-up modal
        setIsPopUpAlertOpen(true);
      }
    } catch (err) {
      console.error('Failed to load alerts:', err);
    }
  };

  const handleOpenPopUpAlert = (customAlert = null) => {
    const targetAlert = customAlert || activePopUpAlert || (alerts.length > 0 ? alerts[0] : null);
    if (targetAlert) {
      setActivePopUpAlert(targetAlert);
      setIsPopUpAlertOpen(true);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Official Authority Header */}
      <div className="top-authority-bar">
        <span>🏛️ STATE DISASTER MANAGEMENT AUTHORITY (SDMA) | AAPDHA SAHAYAK PORTAL</span>
        <div className="top-links">
          <span>📞 Toll-Free Helpline: <strong>1078</strong></span>
          <span>•</span>
          <span>Emergency Control Room: <strong>1070</strong></span>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="navbar glass-panel">
        <div className="navbar-brand">
          <span className="brand-logo">🛡️ AAPDHA SAHAYAK</span>
          <span className="badge user-badge">Citizen Services Hub</span>
        </div>
        <div className="navbar-user">
          <ThemeToggleBtn />
          <button className="btn btn-danger pulse-btn" onClick={() => handleOpenPopUpAlert()}>
            🚨 Emergency Alert Pop-Up
          </button>
          <button className="btn btn-warning" onClick={() => setIsReportModalOpen(true)}>
            📢 Report Incident
          </button>
          <div className="user-profile">
            <span className="user-avatar">{user.name ? user.name[0].toUpperCase() : 'U'}</span>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          {user.role === 'admin' && (
            <button className="btn btn-outline" onClick={() => window.location.hash = '#admin'}>
              ⚙️ Admin Dashboard
            </button>
          )}
          <button className="btn btn-danger-outline" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Live Breaking News Ticker Marquee */}
      <div className="ticker-section">
        <Ticker alerts={alerts} />
      </div>

      {/* Dedicated Portal Section Navigation Bar */}
      <div className="portal-nav-bar glass-panel" style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
        <button 
          className={`portal-tab-btn ${activeTab === 'weather' ? 'active' : ''}`}
          onClick={() => setActiveTab('weather')}
        >
          🌤️ Weather & Forecast
        </button>
        <button 
          className={`portal-tab-btn ${activeTab === 'locations' ? 'active' : ''}`}
          onClick={() => setActiveTab('locations')}
        >
          📍 Safe Locations & Camps
        </button>
        <button 
          className={`portal-tab-btn ${activeTab === 'road' ? 'active' : ''}`}
          onClick={() => setActiveTab('road')}
        >
          🛠️ Road Assistance
        </button>
        <button 
          className={`portal-tab-btn ${activeTab === 'traffic' ? 'active' : ''}`}
          onClick={() => setActiveTab('traffic')}
        >
          🚗 Traffic & Blockages
        </button>
        <button 
          className={`portal-tab-btn ${activeTab === 'gps' ? 'active' : ''}`}
          onClick={() => setActiveTab('gps')}
        >
          📡 Live GPS Location
        </button>
        <button 
          className={`portal-tab-btn ${activeTab === 'helps' ? 'active' : ''}`}
          onClick={() => setActiveTab('helps')}
        >
          🆘 Disaster Helps & SOS
        </button>
      </div>

      {/* Main Dynamic View Content */}
      <main className="dashboard-content">
        {activeTab === 'weather' && <WeatherModule />}
        {activeTab === 'locations' && <LocationsModule />}
        {activeTab === 'road' && <RoadAssistanceModule />}
        {activeTab === 'traffic' && <TrafficModule />}
        {activeTab === 'gps' && <LiveLocationModule user={user} />}
        {activeTab === 'helps' && <DisasterHelpsModule />}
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
          <p>© {new Date().getFullYear()} Aapdha Sahayak. Developed & Maintained by <strong>Quantum Coders</strong>. All rights reserved.</p>
        </div>
      </footer>

      {/* Incident Report Modal */}
      <IncidentReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />

      {/* Emergency Pop-Up Alert Modal */}
      <PopUpAlertModal
        isOpen={isPopUpAlertOpen}
        alert={activePopUpAlert}
        onClose={() => setIsPopUpAlertOpen(false)}
        onViewCamps={() => {
          setIsPopUpAlertOpen(false);
          setActiveTab('locations');
        }}
      />
    </div>
  );
}

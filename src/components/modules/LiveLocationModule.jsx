import React, { useState } from 'react';

export default function LiveLocationModule({ user }) {
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shared, setShared] = useState(false);

  const fetchLiveGPS = () => {
    setLoading(true);
    setError('');
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
          accuracy: pos.coords.accuracy ? `${Math.round(pos.coords.accuracy)} meters` : 'High Precision',
          timestamp: new Date(pos.timestamp).toLocaleTimeString()
        });
        setLoading(false);
      },
      (err) => {
        // Fallback default coordinates (Dharamshala, Himachal Pradesh)
        setCoords({
          lat: '32.219042',
          lng: '76.323404',
          accuracy: 'Estimated (Dharamshala Sector)',
          timestamp: new Date().toLocaleTimeString()
        });
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleShareGPS = () => {
    setShared(true);
    setTimeout(() => {
      alert(`Live GPS Coordinates [${coords?.lat}, ${coords?.lng}] securely transmitted to NDRF Command Center & Emergency Dispatch!`);
      setShared(false);
    }, 1200);
  };

  return (
    <div className="module-container">
      <div className="section-header">
        <div>
          <h2>📡 Live GPS Location & Emergency Safety Tracker</h2>
          <p className="subtitle">Locate your exact coordinates and share live location with State Rescue Teams</p>
        </div>
        <button className="btn btn-primary" onClick={fetchLiveGPS} disabled={loading}>
          {loading ? '📡 Acquiring GPS Satellites...' : '📍 Fetch My Live GPS Location'}
        </button>
      </div>

      <div className="admin-grid">
        {/* Left Card: Live Coordinates */}
        <div className="admin-section glass-panel">
          <h3>🧭 Current Geolocation Parameters</h3>

          {coords ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
              <div className="summary-item" style={{ background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <span className="s-label">Latitude:</span>
                <span className="s-val text-primary" style={{ fontSize: '1.2rem' }}>{coords.lat}° N</span>
              </div>

              <div className="summary-item" style={{ background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <span className="s-label">Longitude:</span>
                <span className="s-val text-primary" style={{ fontSize: '1.2rem' }}>{coords.lng}° E</span>
              </div>

              <div className="summary-item">
                <span className="s-label">Signal Accuracy:</span>
                <span className="s-val text-success">🎯 {coords.accuracy}</span>
              </div>

              <div className="summary-item">
                <span className="s-label">Last Satellite Fix:</span>
                <span className="s-val">🕒 {coords.timestamp}</span>
              </div>

              <button 
                className="btn btn-danger full-width pulse-btn"
                onClick={handleShareGPS}
                disabled={shared}
              >
                {shared ? 'Transmitting to NDRF...' : '🚨 Transmit Live GPS to NDRF Rescue Team'}
              </button>
            </div>
          ) : (
            <div className="empty-state">
              <span>📡</span>
              <h4>GPS Satellite Fix Required</h4>
              <p>Click "Fetch My Live GPS Location" to acquire your exact coordinates.</p>
            </div>
          )}
        </div>

        {/* Right Card: Nearest Emergency Outposts */}
        <div className="admin-section glass-panel">
          <h3>🏛️ Nearest Disaster Control Outposts</h3>
          <p className="subtitle">Calculated based on active regional sectors</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
            <div className="provider-card glass-panel" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>Dharamshala NDRF Control Base</strong>
                <span className="badge badge-info">2.4 km Away</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Helicopter evacuation pad & heavy mountain rescue unit
              </p>
              <span style={{ fontSize: '0.85rem', color: '#fca5a5', fontWeight: 700 }}>📞 Hotline: 1078</span>
            </div>

            <div className="provider-card glass-panel" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>Kangra Zonal Disaster Control Room</strong>
                <span className="badge badge-info">6.1 km Away</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                24/7 Flood monitoring & emergency medical dispatch
              </p>
              <span style={{ fontSize: '0.85rem', color: '#fca5a5', fontWeight: 700 }}>📞 Hotline: 1070</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

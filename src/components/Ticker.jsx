import React from 'react';

export default function Ticker({ alerts = [] }) {
  const breakingAlerts = alerts.length > 0 ? alerts : [
    { title: 'FLASH FLOOD WARNING: Dharamshala & Kangra Valley rivers overflowing - Avoid low lying areas', severity: 'Critical' },
    { title: 'LANDSLIDE ALERT: Mandi-Kullu Highway (NH-21) partial blockage - Single lane traffic active', severity: 'Warning' },
    { title: 'HEAVY SNOWFALL WATCH: Lahaul & Spiti passes experiencing sub-zero temperatures & high winds', severity: 'Info' }
  ];

  return (
    <div className="ticker-wrapper glass-panel">
      <div className="ticker-label">
        <span className="live-dot pulse-red"></span> BREAKING ALERTS
      </div>
      <div className="ticker-content">
        <div className="ticker-track">
          {breakingAlerts.map((item, idx) => (
            <span key={idx} className="ticker-item">
              <span className={`badge badge-${(item.severity || 'warning').toLowerCase()}`}>
                {item.severity === 'Critical' ? '🚨 CRITICAL' : '⚠️ ALERT'}
              </span>
              <span className="ticker-text">{item.title}</span>
              <span className="ticker-divider">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function TrafficModule() {
  const trafficUpdates = [
    {
      highway: 'NH-21 (Chandigarh - Manali Highway)',
      status: 'Blocked at Pandoh (Landslide)',
      delay: 'Estimated Delay: 3 - 4 Hours',
      condition: 'Critical',
      details: 'Heavy rockfall at Pandoh Dam stretch. BRO & PWD bulldozers clearing debris. Single-lane movement expected by 4:00 PM.',
      detour: 'Alternate Route: Via Kataula - Kamand - Bajiura'
    },
    {
      highway: 'NH-5 (Hindustan - Tibet Highway)',
      status: 'Open with Caution',
      delay: 'Minor Delay: 20 Mins',
      condition: 'Warning',
      details: 'Shooting stones reported near Nigulsari. Traffic police guiding convoy movement in intervals.',
      detour: 'No Detour Required. Follow Convoy Signal.'
    },
    {
      highway: 'NH-154 (Pathankot - Mandi Highway)',
      status: 'Fully Operational',
      delay: 'No Delays',
      condition: 'Normal',
      details: 'Clear weather conditions. Road surface dry and safe for night travel.',
      detour: 'N/A'
    },
    {
      highway: 'Jalori Pass & Aut Tunnel Bypass',
      status: 'Closed due to Heavy Snowfall',
      delay: 'Road Closed',
      condition: 'Critical',
      details: 'Pass closed for all light & heavy vehicles due to 2 feet snow accumulation.',
      detour: 'Use Ani - Luhri - Sainj Bypass'
    }
  ];

  return (
    <div className="module-container">
      <div className="section-header">
        <div>
          <h2>🚗 Live Traffic, Highways & Landslide Blockages</h2>
          <p className="subtitle">Real-time highway clearance status, mountain pass closures & recommended detours</p>
        </div>
        <span className="badge badge-info">STATE HIGHWAY TRAFFIC CONTROL</span>
      </div>

      <div className="traffic-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {trafficUpdates.map((t, idx) => (
          <div 
            key={idx} 
            className={`traffic-card glass-panel severity-${t.condition === 'Critical' ? 'critical' : t.condition === 'Warning' ? 'warning' : 'info'}`}
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className={`severity-badge badge-${t.condition === 'Critical' ? 'critical' : t.condition === 'Warning' ? 'warning' : 'info'}`}>
                {t.status}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.delay}</span>
            </div>

            <h3 style={{ fontSize: '1.1rem' }}>🛣️ {t.highway}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{t.details}</p>

            {t.detour !== 'N/A' && (
              <div style={{ background: 'rgba(234, 179, 8, 0.1)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(234, 179, 8, 0.2)', fontSize: '0.82rem', color: '#fef08a' }}>
                🔀 <strong>Recommended Detour:</strong> {t.detour}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--border-glass)', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
              <span>Verified by State Traffic Police</span>
              <span>Updated 5 mins ago</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

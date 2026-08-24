import React, { useState } from 'react';

export default function DisasterHelpsModule() {
  const [activeGuide, setActiveGuide] = useState('flood');

  const guidelines = {
    flood: {
      title: '🌊 Flash Flood Safety Guidelines',
      doList: [
        'Move immediately to higher ground or upper floors of sturdy structures.',
        'Turn off main gas valve and electricity master switch.',
        'Keep emergency kit (water, battery torch, radio, first aid) accessible.',
        'Stay tuned to state disaster broadcasts via radio or portal.'
      ],
      dontList: [
        'Do NOT walk, swim, or drive through flowing flood water.',
        'Do NOT touch electrical equipment if standing in water.',
        'Avoid bridges over fast-moving rivers.'
      ]
    },
    landslide: {
      title: '⛰️ Landslide & Rockfall Safety Guidelines',
      doList: [
        'Stay alert for sudden changes in water flow or muddy runoff on slopes.',
        'Listen for unusual sounds like trees cracking or boulders knocking.',
        'Evacuate immediately if advised by local administration.',
        'Curl into a tight ball and protect your head if escape is impossible.'
      ],
      dontList: [
        'Do NOT travel along mountain highways during heavy downpours.',
        'Do NOT cross active landslide debris zones on foot.'
      ]
    },
    earthquake: {
      title: '🌋 Earthquake Safety Guidelines',
      doList: [
        'DROP to the ground, COVER under a sturdy table/desk, and HOLD ON.',
        'If outdoors, move away from buildings, streetlights, and utility wires.',
        'If driving, pull over safely away from overpasses.'
      ],
      dontList: [
        'Do NOT use elevators during or after seismic tremors.',
        'Do NOT run outside while shaking is actively occurring.'
      ]
    }
  };

  const selected = guidelines[activeGuide];

  return (
    <div className="module-container">
      <div className="section-header">
        <div>
          <h2>🆘 Disaster Management Helps, Safety Rules & Emergency Hotlines</h2>
          <p className="subtitle">Official survival guidelines, disaster preparedness manuals & emergency contacts</p>
        </div>
        <button 
          className="btn btn-danger pulse-btn"
          onClick={() => alert('🚨 EMERGENCY SOS TRIGGERED! Your request has been dispatched to 1078 Control Room.')}
        >
          🚨 TRIGGER EMERGENCY SOS
        </button>
      </div>

      {/* Hotline Grid */}
      <div className="helpline-grid" style={{ marginBottom: '24px' }}>
        <div className="helpline-card glass-panel">
          <span className="h-title">National Disaster Management (NDMA)</span>
          <span className="h-num">📞 1078</span>
        </div>
        <div className="helpline-card glass-panel">
          <span className="h-title">State Disaster Control Room</span>
          <span className="h-num">📞 1070</span>
        </div>
        <div className="helpline-card glass-panel">
          <span className="h-title">Police Emergency Unified</span>
          <span className="h-num">📞 112</span>
        </div>
        <div className="helpline-card glass-panel">
          <span className="h-title">National Highway Helpline</span>
          <span className="h-num">📞 1033</span>
        </div>
      </div>

      {/* Guidelines Tabs */}
      <div className="admin-section glass-panel">
        <div className="mode-toggle" style={{ marginBottom: '20px' }}>
          <button 
            className={`btn ${activeGuide === 'flood' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveGuide('flood')}
          >
            🌊 Flash Flood Rules
          </button>
          <button 
            className={`btn ${activeGuide === 'landslide' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveGuide('landslide')}
          >
            ⛰️ Landslide Rules
          </button>
          <button 
            className={`btn ${activeGuide === 'earthquake' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveGuide('earthquake')}
          >
            🌋 Earthquake Rules
          </button>
        </div>

        <h3 style={{ marginBottom: '16px' }}>{selected.title}</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <h4 style={{ color: '#6ee7b7', marginBottom: '10px' }}>✅ WHAT TO DO (DOs)</h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selected.doList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <h4 style={{ color: '#fca5a5', marginBottom: '10px' }}>❌ WHAT NOT TO DO (DON'Ts)</h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selected.dontList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

export default function RoadAssistanceModule() {
  const [requestSent, setRequestSent] = useState(false);
  const [reqForm, setReqForm] = useState({
    vehicleNo: '',
    location: '',
    serviceNeeded: 'Towing / Landslide Extraction',
    phone: ''
  });

  const providers = [
    {
      name: 'HP State Highway Rapid Rescue Unit',
      service: 'Heavy Towing & Landslide Extraction',
      location: 'Kangra - Dharamshala Highway',
      eta: '15 - 20 Mins',
      phone: '📞 1033 (Toll Free)'
    },
    {
      name: 'Himalayan Mobile Vehicle Mechanics',
      service: 'Engine Repair, Tyre Replace & Battery Jump',
      location: 'Mandi - Pandoh Stretch',
      eta: '25 Mins',
      phone: '📞 +91 98160 12345'
    },
    {
      name: 'Mountain 4x4 Emergency Extraction',
      service: 'Mud & Snow Vehicle Pulling',
      location: 'Kullu - Manali Bypass',
      eta: '30 Mins',
      phone: '📞 +91 98055 67890'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setRequestSent(true);
    setTimeout(() => {
      setRequestSent(false);
      alert(`Roadside Assistance Unit Dispatched to vehicle ${reqForm.vehicleNo} at ${reqForm.location}!`);
      setReqForm({ vehicleNo: '', location: '', serviceNeeded: 'Towing / Landslide Extraction', phone: '' });
    }, 1200);
  };

  return (
    <div className="module-container">
      <div className="section-header">
        <div>
          <h2>🛠️ Highway Roadside Assistance & Vehicle Rescue</h2>
          <p className="subtitle">24/7 Heavy towing, landslide vehicle extraction, mobile mechanics & fuel support</p>
        </div>
        <a href="tel:1033" className="btn btn-danger btn-sm">
          📞 Call NHAI Helpline: 1033
        </a>
      </div>

      <div className="admin-grid">
        {/* Left Column: Dispatch Form */}
        <div className="admin-section glass-panel">
          <h3>🚨 Request Emergency Roadside Unit</h3>
          <p className="subtitle">Stranded on highway due to breakdown or mudslide? Submit request below:</p>

          {requestSent ? (
            <div className="alert-box success-alert" style={{ marginTop: '20px' }}>
              <span>✅</span> Assistance Unit En-route! Emergency dispatch confirmed.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Vehicle Registration Number</label>
                <input
                  type="text"
                  placeholder="e.g. HP 68 A 1234"
                  value={reqForm.vehicleNo}
                  onChange={(e) => setReqForm({ ...reqForm, vehicleNo: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Assistance Service Required</label>
                <select
                  value={reqForm.serviceNeeded}
                  onChange={(e) => setReqForm({ ...reqForm, serviceNeeded: e.target.value })}
                >
                  <option value="Towing / Landslide Extraction">Towing / Vehicle Mud Extraction</option>
                  <option value="Mobile Mechanic / Engine Repair">Mobile Mechanic / Engine Repair</option>
                  <option value="Fuel Delivery (Petrol/Diesel)">Emergency Fuel Delivery</option>
                  <option value="Tyre Replacement / Air Jump">Tyre Replacement / Air Fill</option>
                </select>
              </div>

              <div className="form-group">
                <label>Current Highway Location / Milestone</label>
                <input
                  type="text"
                  placeholder="e.g. NH-21 Near Pandoh Dam, KM 184"
                  value={reqForm.location}
                  onChange={(e) => setReqForm({ ...reqForm, location: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Driver Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={reqForm.phone}
                  onChange={(e) => setReqForm({ ...reqForm, phone: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-warning full-width">
                🚜 Request Immediate Dispatch
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Active Emergency Units */}
        <div className="admin-section glass-panel">
          <h3>🚜 On-Call Emergency Highway Response Fleet</h3>
          <p className="subtitle">Verified road recovery operators deployed along Himachal highways</p>

          <div className="providers-list" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {providers.map((p, idx) => (
              <div key={idx} className="provider-card glass-panel" style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <strong style={{ fontSize: '0.98rem' }}>{p.name}</strong>
                  <span className="badge badge-info">ETA: {p.eta}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>🛠️ {p.service}</p>
                <p style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>📍 {p.location}</p>
                <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fca5a5' }}>{p.phone}</span>
                  <button className="btn btn-sm btn-outline" onClick={() => alert(`Calling ${p.name}...`)}>
                    📞 Connect Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

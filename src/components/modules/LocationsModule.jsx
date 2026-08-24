import React, { useState, useEffect, useRef } from 'react';

export default function LocationsModule() {
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [mapZoom, setMapZoom] = useState(1);
  const canvasRef = useRef(null);

  // Demo Safe Camps Data across Districts
  const locations = [
    {
      id: 1,
      name: 'Dharamshala Govt Senior Sec School Relief Camp',
      district: 'Kangra',
      type: 'Evacuation Shelter',
      distance: '1.2 km away',
      address: 'Govt Senior Sec School Grounds, Dharamshala Town, Kangra',
      lat: 32.2190,
      lng: 76.3234,
      mapX: 180,
      mapY: 120,
      occupiedBeds: 250,
      totalBeds: 300,
      status: 'Open & Operational',
      statusColor: '#10b981',
      services: ['Food & Clean Water', 'Medical First Aid', 'Warm Blankets', 'Satellite Comms', 'Solar Generators'],
      phone: '+91 1892 222123',
      officer: 'Inspector Rajesh Verma (SDMA Officer)',
      supplies: { food: 95, water: 98, medical: 85, power: 100 },
      routeEta: '4 mins drive (Clear Route via Civil Lines)'
    },
    {
      id: 2,
      name: 'Mandi Sub-Division Community Center Shelter',
      district: 'Mandi',
      type: 'Evacuation Shelter',
      distance: '14.5 km away',
      address: 'Near Old Bus Stand, Mandi Town Sector 2',
      lat: 31.7084,
      lng: 76.9319,
      mapX: 320,
      mapY: 210,
      occupiedBeds: 120,
      totalBeds: 200,
      status: 'Open & Operational',
      statusColor: '#10b981',
      services: ['Cooked Hot Meals', 'Power Generator Backup', 'Child & Infant Care', 'Clean Sanitation Vans'],
      phone: '+91 1905 223400',
      officer: 'Officer Suman Sharma (Relief In-Charge)',
      supplies: { food: 88, water: 90, medical: 75, power: 90 },
      routeEta: '22 mins drive (Caution: Landslide debris cleared)'
    },
    {
      id: 3,
      name: 'Kangra Regional Trauma & Emergency Center',
      district: 'Kangra',
      type: 'Medical Center',
      distance: '5.8 km away',
      address: 'Zonal Hospital Road, Kangra Highway Bypass',
      lat: 32.0998,
      lng: 76.2691,
      mapX: 150,
      mapY: 160,
      occupiedBeds: 45,
      totalBeds: 60,
      status: 'Emergency Ready',
      statusColor: '#3b82f6',
      services: ['24/7 Trauma Surgery Unit', 'ICU & Oxygen Plants', 'Ambulance Fleet (108)', 'Blood Bank'],
      phone: '+91 1892 224888',
      officer: 'Dr. Anil Kapoor (Chief Medical Officer)',
      supplies: { food: 80, water: 100, medical: 98, power: 100 },
      routeEta: '10 mins drive (Emergency Priority Corridor)'
    },
    {
      id: 4,
      name: 'NDRF Sector 4 Mountain Transit Base',
      district: 'Kullu',
      type: 'NDRF Base',
      distance: '18.2 km away',
      address: 'Kullu Valley Sector 4 Military Base Road',
      lat: 31.9579,
      lng: 77.1095,
      mapX: 380,
      mapY: 170,
      occupiedBeds: 80,
      totalBeds: 150,
      status: 'High Readiness',
      statusColor: '#f97316',
      services: ['Helicopter Air-Lift Pad', 'Inflatable Boat Rescue', 'K9 Sniffer Dog Squad', 'Satellite Comms'],
      phone: '+91 1902 225111',
      officer: 'Comm. Vikas Singh (NDRF Battalion 14)',
      supplies: { food: 92, water: 95, medical: 90, power: 100 },
      routeEta: '30 mins drive (High Altitude Clearance)'
    },
    {
      id: 5,
      name: 'Shimla Ridge Emergency Relief Complex',
      district: 'Shimla',
      type: 'Evacuation Shelter',
      distance: '22.4 km away',
      address: 'The Mall & Ridge Complex, Shimla Central',
      lat: 31.1048,
      lng: 77.1734,
      mapX: 410,
      mapY: 270,
      occupiedBeds: 310,
      totalBeds: 400,
      status: 'Open & Operational',
      statusColor: '#10b981',
      services: ['Heated Indoor Dormitories', 'Community Kitchen', 'Emergency Wireless Hub', 'Pharmacy'],
      phone: '+91 177 2658900',
      officer: 'Officer Meenakshi Thakur (SDMA Shimla)',
      supplies: { food: 94, water: 96, medical: 92, power: 95 },
      routeEta: '35 mins drive (NH-5 Open)'
    },
    {
      id: 6,
      name: 'Solan Bypass Stadium Relief Hub',
      district: 'Solan',
      type: 'Relief Distribution Hub',
      distance: '35.1 km away',
      address: 'Thodo Ground Stadium, Solan Bypass Road',
      lat: 30.9084,
      lng: 77.0999,
      mapX: 390,
      mapY: 310,
      occupiedBeds: 180,
      totalBeds: 250,
      status: 'Open & Operational',
      statusColor: '#10b981',
      services: ['Dry Ration Distribution', 'Water Tanker Refill', 'Mobile Charging Vans', 'First Aid Tent'],
      phone: '+91 1792 223800',
      officer: 'Inspector Ramesh Chander (District Control)',
      supplies: { food: 99, water: 95, medical: 85, power: 90 },
      routeEta: '45 mins drive (Solan Highway Clear)'
    },
    {
      id: 7,
      name: 'Manali Snow & Landslide Evacuation Hub',
      district: 'Kullu',
      type: 'Evacuation Shelter',
      distance: '42.0 km away',
      address: 'Club House Road, Old Manali Sector',
      lat: 32.2432,
      lng: 77.1892,
      mapX: 420,
      mapY: 100,
      occupiedBeds: 195,
      totalBeds: 200,
      status: 'High Capacity (Near Full)',
      statusColor: '#ef4444',
      services: ['Thermal Suits & Heavy Blankets', 'Snow Rescue Snowcat', 'Heated Emergency Tents', 'Hot Tea/Soup Kitchen'],
      phone: '+91 1902 252200',
      officer: 'Captain Rahul Katoch (Rescue Team Head)',
      supplies: { food: 78, water: 82, medical: 80, power: 85 },
      routeEta: '55 mins drive (Chain Tires Recommended)'
    },
    {
      id: 8,
      name: 'Chamba River Basin Evacuation Camp',
      district: 'Chamba',
      type: 'Evacuation Shelter',
      distance: '55.6 km away',
      address: 'Chowgan Ground Transit Area, Chamba Town',
      lat: 32.5534,
      lng: 76.1258,
      mapX: 110,
      mapY: 70,
      occupiedBeds: 90,
      totalBeds: 150,
      status: 'Open & Operational',
      statusColor: '#10b981',
      services: ['Flood Rescue Boats', 'Water Purification Unit', 'Mobile Field Kitchen', 'Paramedic Post'],
      phone: '+91 1899 222400',
      officer: 'Officer Sunil Guleria (SDMA Officer)',
      supplies: { food: 90, water: 94, medical: 88, power: 92 },
      routeEta: '1 hr 10 mins drive (River Level Monitored)'
    }
  ];

  // Draw Interactive Map Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame;
    let pulseAngle = 0;

    const renderMap = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Grid & Terrain styling
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Contour Terrain Mock Curves
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(200, 180, 140, 0, Math.PI * 2);
      ctx.arc(380, 220, 160, 0, Math.PI * 2);
      ctx.stroke();

      // Rivers Mock Path
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(40, 40);
      ctx.bezierCurveTo(150, 120, 220, 250, 480, 360);
      ctx.stroke();

      // Coordinates Label
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.font = '10px monospace';
      ctx.fillText('GIS LIVE RADAR MAP • SECTOR 32.2°N 76.3°E • HP DISASTER ZONE', 14, 20);

      pulseAngle += 0.05;

      // Draw Camps Pins
      filteredLocations.forEach(loc => {
        const scaleX = canvas.width / 520;
        const scaleY = canvas.height / 360;
        const x = loc.mapX * scaleX * mapZoom;
        const y = loc.mapY * scaleY * mapZoom;

        // Pulsing Ring for Selected or Critical Camp
        const isSelected = selectedCamp && selectedCamp.id === loc.id;
        const ringRadius = isSelected ? 18 + Math.sin(pulseAngle) * 4 : 10 + Math.sin(pulseAngle) * 2;

        ctx.beginPath();
        ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(239, 68, 68, 0.25)' : `${loc.statusColor}25`;
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#ef4444' : loc.statusColor;
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.stroke();

        // Pin Center Dot
        ctx.beginPath();
        ctx.arc(x, y, isSelected ? 7 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#ef4444' : loc.statusColor;
        ctx.fill();

        // Pin Text Label
        ctx.fillStyle = isSelected ? '#ffffff' : '#e2e8f0';
        ctx.font = isSelected ? 'bold 11px sans-serif' : '10px sans-serif';
        ctx.fillText(loc.name.split(' ')[0] + ' Camp', x + 12, y + 4);
      });

      animFrame = requestAnimationFrame(renderMap);
    };

    renderMap();
    return () => cancelAnimationFrame(animFrame);
  }, [filterType, selectedDistrict, searchQuery, selectedCamp, mapZoom]);

  // Filter Locations
  const filteredLocations = locations.filter(loc => {
    const matchesType = filterType === 'All' || loc.type === filterType;
    const matchesDistrict = selectedDistrict === 'All' || loc.district === selectedDistrict;
    const matchesSearch = searchQuery === '' || 
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesDistrict && matchesSearch;
  });

  return (
    <div className="module-container">
      {/* Top Banner Header */}
      <div className="section-header">
        <div>
          <h2>📍 Safe Locations & Emergency Relief Camps</h2>
          <p className="subtitle">
            Official safe evacuation havens, medical trauma centers & NDRF transit points equipped with live capacity & supplies data
          </p>
        </div>
        <div className="mode-toggle" style={{ gap: '8px', flexWrap: 'wrap' }}>
          <span className="badge badge-info" style={{ display: 'flex', alignItems: 'center' }}>
            🟢 Live Network: {filteredLocations.length} Camps Active
          </span>
          <a href="tel:1078" className="btn btn-sm btn-danger pulse-btn">
            📞 Helpline 1078
          </a>
        </div>
      </div>

      {/* Interactive Emergency GIS Map & Sector Navigator */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.2rem' }}>🗺️</span>
            <div>
              <strong style={{ fontSize: '1rem', color: '#fff' }}>Interactive Disaster Zone GIS Map</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Click any pin on the map to inspect live camp readiness & get turn-by-turn navigation
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className={`btn btn-sm ${mapZoom === 1 ? 'btn-primary' : 'btn-outline'}`} 
              onClick={() => setMapZoom(1)}
            >
              🔍 Normal View
            </button>
            <button 
              className={`btn btn-sm ${mapZoom === 1.15 ? 'btn-primary' : 'btn-outline'}`} 
              onClick={() => setMapZoom(1.15)}
            >
              🔎 Zoom Sector
            </button>
          </div>
        </div>

        {/* Map Canvas */}
        <div style={{ position: 'relative', width: '100%', height: '360px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-glass)' }}>
          <canvas 
            ref={canvasRef} 
            width={520} 
            height={360} 
            style={{ width: '100%', height: '100%', display: 'block', cursor: 'pointer' }} 
          />

          {/* Map Legend Overlay */}
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            padding: '8px 14px',
            borderRadius: '8px',
            border: '1px solid var(--border-glass)',
            fontSize: '0.75rem',
            display: 'flex',
            gap: '14px',
            color: '#cbd5e1'
          }}>
            <span>🟢 Open & Operational</span>
            <span>🟡 High Capacity</span>
            <span>🔵 Emergency Ready</span>
            <span>🔴 Priority Zone</span>
          </div>
        </div>
      </div>

      {/* Search & Multi-Filter Control Bar */}
      <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '10px', flex: 1, minWidth: '280px' }}>
          <input
            type="text"
            placeholder="🔍 Search camp name, landmark, or district..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-glass)', color: '#fff' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>District:</span>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-glass)', color: '#fff', fontSize: '0.85rem' }}
          >
            <option value="All">All Districts (Himachal)</option>
            <option value="Kangra">Kangra District</option>
            <option value="Mandi">Mandi District</option>
            <option value="Kullu">Kullu Valley</option>
            <option value="Shimla">Shimla Sector</option>
            <option value="Solan">Solan District</option>
            <option value="Chamba">Chamba Region</option>
          </select>

          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Type:</span>
          {['All', 'Evacuation Shelter', 'Medical Center', 'NDRF Base'].map(t => (
            <button
              key={t}
              className={`btn btn-sm ${filterType === t ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilterType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Locations Grid List */}
      <div className="camps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
        {filteredLocations.length === 0 ? (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', gridColumn: '1 / -1' }}>
            <span style={{ fontSize: '2.5rem' }}>⛺</span>
            <h3>No Safe Camps Found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Try resetting your search query or district filters.</p>
          </div>
        ) : (
          filteredLocations.map(loc => {
            const occupancyPct = Math.round((loc.occupiedBeds / loc.totalBeds) * 100);
            return (
              <div 
                key={loc.id} 
                className={`camp-card glass-panel ${selectedCamp?.id === loc.id ? 'border-critical' : ''}`}
                style={{ position: 'relative', transition: 'all 0.25s ease' }}
              >
                {/* Header */}
                <div className="camp-header">
                  <span className="badge" style={{ background: `${loc.statusColor}20`, color: loc.statusColor, border: `1px solid ${loc.statusColor}40` }}>
                    {loc.status}
                  </span>
                  <span className="loc-distance" style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 600 }}>
                    🧭 {loc.distance}
                  </span>
                </div>

                {/* Title & Address */}
                <h3 className="camp-title" style={{ marginTop: '8px', fontSize: '1.1rem' }}>{loc.name}</h3>
                <p className="camp-loc" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>📍 {loc.address}</p>

                {/* Live Occupancy Gauge */}
                <div style={{ margin: '10px 0', background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                    <span>🛏️ Bed Occupancy: <strong>{loc.occupiedBeds} / {loc.totalBeds} Beds</strong></span>
                    <strong style={{ color: occupancyPct > 90 ? '#ef4444' : occupancyPct > 70 ? '#f97316' : '#10b981' }}>
                      {occupancyPct}%
                    </strong>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${occupancyPct}%`, 
                      height: '100%', 
                      background: occupancyPct > 90 ? '#ef4444' : occupancyPct > 70 ? '#f97316' : '#10b981',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>

                {/* Services Pills */}
                <div className="camp-facilities" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                  {loc.services.map((fac, i) => (
                    <span key={i} className="facility-pill" style={{ fontSize: '0.72rem', background: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc', padding: '3px 8px', borderRadius: '4px' }}>
                      ✓ {fac}
                    </span>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="camp-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border-glass)' }}>
                  <a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} className="camp-contact" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fca5a5', textDecoration: 'none' }}>
                    📞 {loc.phone}
                  </a>
                  <button 
                    className="btn btn-sm btn-primary"
                    onClick={() => setSelectedCamp(loc)}
                  >
                    🗺️ Navigate & View Details
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Evacuation Route & Camp Details Modal */}
      {selectedCamp && (
        <div className="popup-overlay" onClick={() => setSelectedCamp(null)}>
          <div className="popup-modal glass-panel border-info" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
            <div className="popup-banner popup-banner-info">
              <div className="popup-banner-title">
                <span>🗺️</span>
                <span>SAFE EVACUATION ROUTE & CAMP DETAILS</span>
              </div>
              <button className="popup-close-btn" onClick={() => setSelectedCamp(null)}>✕</button>
            </div>

            <div className="popup-body">
              <div>
                <span className="badge badge-info">{selectedCamp.type}</span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '6px' }}>{selectedCamp.name}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>📍 {selectedCamp.address}</p>
              </div>

              {/* Coordinates Bar */}
              <div className="popup-location-bar">
                <span>🧭 <strong>GPS Coordinates:</strong> {selectedCamp.lat}° N, {selectedCamp.lng}° E</span>
                <span>📏 <strong>Distance:</strong> {selectedCamp.distance}</span>
              </div>

              {/* Live Supplies Level */}
              <div className="popup-description-box">
                <h4>📊 Live Shelter Relief Supplies Index</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px', marginTop: '8px' }}>
                  <div className="summary-item">
                    <span className="s-label">🍲 Food & Clean Water:</span>
                    <span className="s-val text-success">{selectedCamp.supplies.food}% Stocked</span>
                  </div>
                  <div className="summary-item">
                    <span className="s-label">🩺 Medical & Oxygen:</span>
                    <span className="s-val text-success">{selectedCamp.supplies.medical}% Ready</span>
                  </div>
                  <div className="summary-item">
                    <span className="s-label">⚡ Power Backup:</span>
                    <span className="s-val text-primary">{selectedCamp.supplies.power}% Operational</span>
                  </div>
                  <div className="summary-item">
                    <span className="s-label">🛏️ Available Beds:</span>
                    <span className="s-val text-warning">{selectedCamp.totalBeds - selectedCamp.occupiedBeds} Beds Free</span>
                  </div>
                </div>
              </div>

              {/* Route & Guidance */}
              <div className="popup-precautions-box">
                <h4>🚀 Evacuation Navigation Route Info:</h4>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', fontWeight: 600 }}>⏱️ {selectedCamp.routeEta}</p>
                <ul style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>🔹 Keep hazard warning lights ON when driving in convoy.</li>
                  <li>🔹 Show SDMA Citizen Portal E-Pass at emergency checkposts.</li>
                  <li>🔹 Emergency medical dispatch & warm drinking water available upon arrival.</li>
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <a href={`tel:${selectedCamp.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-danger full-width" style={{ textDecoration: 'none' }}>
                  📞 Call Camp Officer ({selectedCamp.officer.split(' ')[0]})
                </a>
                <button 
                  className="btn btn-primary full-width"
                  onClick={() => {
                    alert(`🛰️ GPS Navigation initialized for ${selectedCamp.name}! Turn-by-turn voice directions active.`);
                    setSelectedCamp(null);
                  }}
                >
                  📡 Start GPS Navigation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

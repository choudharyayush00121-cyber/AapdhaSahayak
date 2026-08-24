import React, { useEffect, useRef, useState } from 'react';

export default function WeatherRadar() {
  const canvasRef = useRef(null);
  const [selectedStation, setSelectedStation] = useState('Dharamshala Station (Radar #04)');
  const [radarMode, setRadarMode] = useState('precipitation'); // precipitation, wind, cloud

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame;
    let angle = 0;

    // Simulated storm cell coordinates
    const stormCells = [
      { x: 120, y: 90, radius: 40, intensity: 'high' },
      { x: 220, y: 160, radius: 55, intensity: 'extreme' },
      { x: 70, y: 180, radius: 30, intensity: 'medium' },
      { x: 280, y: 80, radius: 35, intensity: 'low' }
    ];

    const drawRadar = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(cx, cy) - 15;

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Radar Background Disk
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Range Rings
      [0.25, 0.5, 0.75, 1].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.stroke();

      // Draw Storm Cells
      stormCells.forEach((cell) => {
        const grad = ctx.createRadialGradient(cell.x, cell.y, 0, cell.x, cell.y, cell.radius);
        if (cell.intensity === 'extreme') {
          grad.addColorStop(0, 'rgba(239, 68, 68, 0.75)');
          grad.addColorStop(0.6, 'rgba(249, 115, 22, 0.5)');
          grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        } else if (cell.intensity === 'high') {
          grad.addColorStop(0, 'rgba(249, 115, 22, 0.7)');
          grad.addColorStop(0.7, 'rgba(234, 179, 8, 0.4)');
          grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        } else {
          grad.addColorStop(0, 'rgba(59, 130, 246, 0.6)');
          grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, cell.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Radar Rotating Sweep Line
      angle += 0.02;
      const endX = cx + Math.cos(angle) * radius;
      const endY = cy + Math.sin(angle) * radius;

      // Sweep Gradient Sector
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle - 0.35, angle);
      ctx.closePath();
      const sweepGrad = ctx.createConicGradient(angle - 0.35, cx, cy);
      sweepGrad.addColorStop(0, 'rgba(99, 102, 241, 0)');
      sweepGrad.addColorStop(1, 'rgba(99, 102, 241, 0.35)');
      ctx.fillStyle = sweepGrad;
      ctx.fill();
      ctx.restore();

      // Lead Line
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Center Point
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#6366f1';
      ctx.fill();

      animationFrame = requestAnimationFrame(drawRadar);
    };

    drawRadar();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="radar-container glass-panel">
      <div className="radar-header">
        <div>
          <h3>📡 Live Doppler Weather Radar (Himachal Sector)</h3>
          <p className="subtitle">Real-time precipitation density, storm trajectory & high-altitude cloud cover</p>
        </div>
        <div className="radar-controls">
          <select 
            value={selectedStation} 
            onChange={(e) => setSelectedStation(e.target.value)}
            className="radar-select"
          >
            <option value="Dharamshala Station (Radar #04)">📍 Dharamshala Radar</option>
            <option value="Shimla Doppler (Radar #01)">📍 Shimla Doppler</option>
            <option value="Mandi Valley Radar">📍 Mandi Station</option>
            <option value="Manali High-Altitude Radar">📍 Manali Station</option>
          </select>
          <div className="mode-toggle">
            <button 
              className={`btn btn-sm ${radarMode === 'precipitation' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setRadarMode('precipitation')}
            >
              🌧 Rain Radar
            </button>
            <button 
              className={`btn btn-sm ${radarMode === 'wind' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setRadarMode('wind')}
            >
              💨 Wind Vectors
            </button>
          </div>
        </div>
      </div>

      <div className="radar-body">
        <div className="radar-canvas-wrapper">
          <canvas ref={canvasRef} width={340} height={340} className="radar-canvas" />
          <div className="radar-live-badge">
            <span className="live-dot pulse-red"></span> LIVE DOPPLER SWEEP
          </div>
        </div>

        <div className="radar-side-panel">
          <div className="radar-station-info">
            <span className="station-name">{selectedStation}</span>
            <span className="station-status text-success">ONLINE (100% Signal)</span>
          </div>

          <div className="legend-box">
            <h4>Precipitation Intensity Index (dBZ)</h4>
            <div className="legend-gradient"></div>
            <div className="legend-labels">
              <span>Light (15)</span>
              <span>Moderate (35)</span>
              <span>Heavy (50)</span>
              <span>Severe (65+)</span>
            </div>
          </div>

          <div className="radar-alert-summary">
            <div className="summary-item">
              <span className="s-label">Active Storm Cells:</span>
              <span className="s-val text-warning">4 Cells Detected</span>
            </div>
            <div className="summary-item">
              <span className="s-label">Peak Rain Intensity:</span>
              <span className="s-val text-danger">68 mm/hr (Extreme)</span>
            </div>
            <div className="summary-item">
              <span className="s-label">Cloud Motion Vector:</span>
              <span className="s-val">North-East @ 34 km/h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

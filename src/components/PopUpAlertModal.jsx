import React, { useEffect, useState, useRef } from 'react';

export default function PopUpAlertModal({ isOpen, alert, onClose, onViewCamps }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef(null);
  const sirenIntervalRef = useRef(null);

  // Play siren sound using Web Audio API when Critical alert pops up
  useEffect(() => {
    if (!isOpen || !alert || !soundEnabled) {
      stopSiren();
      return;
    }

    if (alert.severity === 'Critical' || alert.severity === 'Warning') {
      startSiren();
    }

    return () => {
      stopSiren();
    };
  }, [isOpen, alert, soundEnabled]);

  const startSiren = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      let highFreq = true;

      const playTone = () => {
        if (!audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(highFreq ? 880 : 660, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.35);
        highFreq = !highFreq;
      };

      playTone();
      sirenIntervalRef.current = setInterval(playTone, 450);
    } catch (e) {
      console.warn('Web Audio API not allowed without user interaction:', e);
    }
  };

  const stopSiren = () => {
    if (sirenIntervalRef.current) {
      clearInterval(sirenIntervalRef.current);
      sirenIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch (e) {}
      audioCtxRef.current = null;
    }
  };

  if (!isOpen || !alert) return null;

  const getSeverityTheme = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical':
        return {
          icon: '🚨',
          label: 'CRITICAL EMERGENCY ALERT',
          bannerClass: 'popup-banner-critical',
          badgeClass: 'badge-critical',
          borderClass: 'border-critical'
        };
      case 'warning':
        return {
          icon: '⚠️',
          label: 'SEVERE DISASTER ADVISORY',
          bannerClass: 'popup-banner-warning',
          badgeClass: 'badge-warning',
          borderClass: 'border-warning'
        };
      default:
        return {
          icon: 'ℹ️',
          label: 'PUBLIC SAFETY INFORMATION',
          bannerClass: 'popup-banner-info',
          badgeClass: 'badge-info',
          borderClass: 'border-info'
        };
    }
  };

  const theme = getSeverityTheme(alert.severity);

  // Dynamic Safety Precautions based on disaster type
  const getPrecautions = (type) => {
    const typeLower = (type || '').toLowerCase();
    if (typeLower.includes('flood')) {
      return [
        'Move immediately to higher ground and stay away from riverbanks & drains.',
        'Do not attempt to cross flooded roads or seasonal streams.',
        'Keep emergency kit (water, torch, power bank, dry food) accessible.'
      ];
    } else if (typeLower.includes('landslide')) {
      return [
        'Avoid driving along steep mountain passes and loose cliff edges.',
        'Listen for unusual rumbling sounds or tumbling boulders.',
        'Evacuate immediately if your slope area shows fresh ground cracks.'
      ];
    } else if (typeLower.includes('snow') || typeLower.includes('cold')) {
      return [
        'Carry snow chains, extra blankets, and thermal clothing in vehicles.',
        'Avoid unplowed high-altitude highway stretches after dusk.',
        'Maintain emergency contacts with district control room (1077/1078).'
      ];
    }
    return [
      'Follow official advisories broadcasted by SDMA & District Emergency Cell.',
      'Keep mobile phones charged and save emergency numbers (1078 / 1070).',
      'Stay indoors during heavy storm activity unless ordered to evacuate.'
    ];
  };

  const precautions = getPrecautions(alert.type);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div 
        className={`popup-modal glass-panel ${theme.borderClass}`} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Emergency Banner */}
        <div className={`popup-banner ${theme.bannerClass}`}>
          <div className="popup-banner-title">
            <span className="popup-pulse-icon">{theme.icon}</span>
            <span>{theme.label}</span>
          </div>
          <div className="popup-banner-actions">
            <button 
              className="siren-toggle-btn"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Mute Siren" : "Unmute Siren"}
            >
              {soundEnabled ? '🔊 Siren On' : '🔇 Siren Off'}
            </button>
            <button className="popup-close-btn" onClick={onClose}>✕</button>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="popup-body">
          <div className="popup-header-info">
            <div className="popup-tags">
              <span className={`severity-badge ${theme.badgeClass}`}>
                {alert.severity || 'Warning'}
              </span>
              <span className="popup-type-tag">🏷️ {alert.type || 'Disaster Alert'}</span>
            </div>
            <h2 className="popup-alert-title">{alert.title}</h2>
            <div className="popup-location-bar">
              <span>📍 <strong>Target Location:</strong> {alert.location}</span>
              <span className="popup-time">
                ⏱️ {alert.createdAt ? new Date(alert.createdAt).toLocaleString() : 'Just Now'}
              </span>
            </div>
          </div>

          <div className="popup-description-box">
            <h4>📋 Emergency Description & Advisories</h4>
            <p>{alert.description}</p>
          </div>

          {/* Precautions Box */}
          <div className="popup-precautions-box">
            <h4>⚡ Immediate Safety Instructions:</h4>
            <ul>
              {precautions.map((prec, idx) => (
                <li key={idx}>🔹 {prec}</li>
              ))}
            </ul>
          </div>

          {/* Action Footer Buttons */}
          <div className="popup-actions">
            <a href="tel:1078" className="btn btn-danger popup-btn">
              📞 Call Helpline (1078)
            </a>
            <button 
              className="btn btn-warning popup-btn" 
              onClick={() => {
                if (onViewCamps) onViewCamps();
                else onClose();
              }}
            >
              🚨 View Safe Camps / Map
            </button>
            <button className="btn btn-primary popup-btn" onClick={onClose}>
              ✅ Acknowledge & Close
            </button>
          </div>

          <div className="popup-footer-note">
            🛡️ Official Alert Issued by <strong>{alert.createdBy || 'State Disaster Management Cell'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

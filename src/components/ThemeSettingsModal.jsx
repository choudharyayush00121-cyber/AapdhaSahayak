import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';

export default function ThemeSettingsModal() {
  const { config, appliedTheme, timeLeftStr, updateConfig, isModalOpen, closeModal } = useTheme();
  const [customMins, setCustomMins] = useState(15);

  if (!isModalOpen) return null;

  const handleModeChange = (newMode) => {
    updateConfig(prev => ({
      ...prev,
      mode: newMode
    }));
  };

  const handleScheduleChange = (key, val) => {
    updateConfig(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [key]: val
      }
    }));
  };

  const handleTargetModeChange = (targetMode) => {
    updateConfig(prev => ({
      ...prev,
      timer: {
        ...prev.timer,
        targetMode
      }
    }));
  };

  const handleStartTimer = (mins, targetMode) => {
    const endTime = Date.now() + mins * 60 * 1000;
    updateConfig(prev => ({
      ...prev,
      mode: 'timer',
      timer: {
        targetMode: targetMode || prev.timer.targetMode,
        durationMins: mins,
        endTime
      }
    }));
  };

  const handleCancelTimer = () => {
    updateConfig(prev => ({
      ...prev,
      mode: appliedTheme,
      timer: { ...prev.timer, endTime: null }
    }));
  };

  return (
    <div className="theme-modal-overlay" onClick={closeModal}>
      <div className="theme-modal glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="theme-modal-header">
          <div>
            <h3>🎨 Theme & Timer Control</h3>
            <p className="subtitle">Customize Light Mode, Dark Mode & Automated Timers</p>
          </div>
          <button className="close-btn" onClick={closeModal}>✕</button>
        </div>

        {/* Active Theme Banner */}
        <div className={`theme-active-banner ${appliedTheme === 'light' ? 'banner-light' : 'banner-dark'}`}>
          <span>{appliedTheme === 'light' ? '☀️ Currently Active: Light Mode' : '🌙 Currently Active: Dark Mode'}</span>
          {timeLeftStr && <div className="theme-timer-status">{timeLeftStr}</div>}
        </div>

        {/* Mode Selector Tabs */}
        <div className="theme-mode-grid">
          <button 
            className={`theme-mode-card ${config.mode === 'light' ? 'active' : ''}`}
            onClick={() => handleModeChange('light')}
          >
            <span className="theme-icon">☀️</span>
            <span className="theme-title">Light Mode</span>
            <span className="theme-desc">Bright & clear daytime interface</span>
          </button>

          <button 
            className={`theme-mode-card ${config.mode === 'dark' ? 'active' : ''}`}
            onClick={() => handleModeChange('dark')}
          >
            <span className="theme-icon">🌙</span>
            <span className="theme-title">Dark Mode</span>
            <span className="theme-desc">Comfortable high-contrast night look</span>
          </button>

          <button 
            className={`theme-mode-card ${config.mode === 'schedule' ? 'active' : ''}`}
            onClick={() => handleModeChange('schedule')}
          >
            <span className="theme-icon">📅</span>
            <span className="theme-title">Daily Schedule</span>
            <span className="theme-desc">Auto-switch based on time of day</span>
          </button>

          <button 
            className={`theme-mode-card ${config.mode === 'timer' ? 'active' : ''}`}
            onClick={() => handleModeChange('timer')}
          >
            <span className="theme-icon">⏱️</span>
            <span className="theme-title">Countdown Timer</span>
            <span className="theme-desc">Switch mode after set duration</span>
          </button>
        </div>

        {/* Schedule Settings Section */}
        {config.mode === 'schedule' && (
          <div className="theme-section-box">
            <h4>📅 Configure Daily Time Schedule</h4>
            <div className="form-row" style={{ marginTop: '10px' }}>
              <div className="form-group">
                <label>☀️ Start Light Mode (Day Time)</label>
                <input 
                  type="time" 
                  value={config.schedule?.lightStart || '06:00'} 
                  onChange={(e) => handleScheduleChange('lightStart', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>🌙 Start Dark Mode (Night Time)</label>
                <input 
                  type="time" 
                  value={config.schedule?.darkStart || '18:00'} 
                  onChange={(e) => handleScheduleChange('darkStart', e.target.value)}
                />
              </div>
            </div>
            <p className="theme-hint">System will automatically switch to Light Mode at {config.schedule?.lightStart} and Dark Mode at {config.schedule?.darkStart}.</p>
          </div>
        )}

        {/* Timer Settings Section */}
        {config.mode === 'timer' && (
          <div className="theme-section-box">
            <h4>⏱️ Set Theme Switch Timer</h4>
            <div className="form-group" style={{ marginTop: '10px' }}>
              <label>Target Theme to Switch To:</label>
              <select 
                value={config.timer?.targetMode || 'light'}
                onChange={(e) => handleTargetModeChange(e.target.value)}
              >
                <option value="light">☀️ Switch to Light Mode</option>
                <option value="dark">🌙 Switch to Dark Mode</option>
              </select>
            </div>

            <div className="timer-quick-options">
              <label>Select Duration:</label>
              <div className="timer-btn-row">
                {[1, 5, 15, 30, 60].map((m) => (
                  <button 
                    key={m} 
                    className={`btn btn-sm ${customMins === m ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setCustomMins(m)}
                  >
                    {m} Mins
                  </button>
                ))}
              </div>
            </div>

            <div className="theme-timer-actions">
              {config.timer?.endTime ? (
                <button className="btn btn-danger full-width" onClick={handleCancelTimer}>
                  🛑 Cancel Running Timer
                </button>
              ) : (
                <button 
                  className="btn btn-success full-width"
                  onClick={() => handleStartTimer(customMins, config.timer?.targetMode)}
                >
                  🚀 Start {customMins} Min Timer to {(config.timer?.targetMode || 'light').toUpperCase()} Mode
                </button>
              )}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="modal-actions" style={{ marginTop: '16px' }}>
          <button className="btn btn-outline full-width" onClick={closeModal}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

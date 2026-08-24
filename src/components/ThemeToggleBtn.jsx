import React from 'react';
import { useTheme } from '../ThemeContext';
import ThemeSettingsModal from './ThemeSettingsModal';

export default function ThemeToggleBtn({ showSettingsBtn = true }) {
  const { appliedTheme, toggleQuickTheme, openModal } = useTheme();

  return (
    <>
      <div className="theme-toggle-group">
        <button 
          className="theme-quick-btn" 
          onClick={toggleQuickTheme}
          title={`Click to switch to ${appliedTheme === 'light' ? 'Dark' : 'Light'} mode`}
        >
          {appliedTheme === 'light' ? '☀️ Light' : '🌙 Dark'}
        </button>

        {showSettingsBtn && (
          <button 
            className="theme-settings-btn"
            onClick={openModal}
            title="Configure Theme Schedule & Timers"
          >
            ⚙️ Timer & Schedule
          </button>
        )}
      </div>

      <ThemeSettingsModal />
    </>
  );
}

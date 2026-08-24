import React, { createContext, useContext, useState, useEffect } from 'react';

const DEFAULT_CONFIG = {
  mode: 'dark', // 'dark' | 'light' | 'schedule' | 'timer'
  schedule: {
    lightStart: '06:00',
    darkStart: '18:00'
  },
  timer: {
    targetMode: 'light',
    durationMins: 15,
    endTime: null
  }
};

export const getSavedThemeConfig = () => {
  try {
    const saved = localStorage.getItem('aapdha_theme_config');
    return saved ? { ...DEFAULT_CONFIG, ...JSON.parse(saved) } : DEFAULT_CONFIG;
  } catch (e) {
    return DEFAULT_CONFIG;
  }
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [config, setConfig] = useState(getSavedThemeConfig);
  const [appliedTheme, setAppliedTheme] = useState('dark');
  const [timeLeftStr, setTimeLeftStr] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Apply theme to document body and update active applied theme
  const applyTheme = (cfg) => {
    const now = new Date();
    let targetTheme = 'dark';
    let statusText = '';

    if (cfg.mode === 'light') {
      targetTheme = 'light';
      statusText = '';
    } else if (cfg.mode === 'dark') {
      targetTheme = 'dark';
      statusText = '';
    } else if (cfg.mode === 'schedule') {
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const [lHours, lMins] = (cfg.schedule?.lightStart || '06:00').split(':').map(Number);
      const [dHours, dMins] = (cfg.schedule?.darkStart || '18:00').split(':').map(Number);
      const lightMinutes = lHours * 60 + lMins;
      const darkMinutes = dHours * 60 + dMins;

      if (lightMinutes < darkMinutes) {
        targetTheme = currentMinutes >= lightMinutes && currentMinutes < darkMinutes ? 'light' : 'dark';
      } else {
        targetTheme = currentMinutes >= lightMinutes || currentMinutes < darkMinutes ? 'light' : 'dark';
      }
      statusText = `Scheduled: Light (${cfg.schedule.lightStart}) ➔ Dark (${cfg.schedule.darkStart})`;
    } else if (cfg.mode === 'timer') {
      if (cfg.timer?.endTime) {
        const remainingMs = cfg.timer.endTime - now.getTime();
        if (remainingMs <= 0) {
          // Timer expired -> switch mode permanently
          targetTheme = cfg.timer.targetMode;
          const newCfg = {
            ...cfg,
            mode: cfg.timer.targetMode,
            timer: { ...cfg.timer, endTime: null }
          };
          setConfig(newCfg);
          localStorage.setItem('aapdha_theme_config', JSON.stringify(newCfg));
          statusText = 'Timer finished!';
        } else {
          const totalSecs = Math.floor(remainingMs / 1000);
          const mins = Math.floor(totalSecs / 60);
          const secs = totalSecs % 60;
          statusText = `⏳ Switching to ${cfg.timer.targetMode.toUpperCase()} in ${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
          // Mode while waiting for timer
          targetTheme = cfg.timer.targetMode === 'light' ? 'dark' : 'light';
        }
      }
    }

    setAppliedTheme(targetTheme);
    setTimeLeftStr(statusText);

    // Apply class to body & attribute to documentElement
    if (targetTheme === 'light') {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  };

  // Re-eval on config change or interval
  useEffect(() => {
    localStorage.setItem('aapdha_theme_config', JSON.stringify(config));
    applyTheme(config);
  }, [config]);

  useEffect(() => {
    const interval = setInterval(() => {
      applyTheme(config);
    }, 1000);
    return () => clearInterval(interval);
  }, [config]);

  const updateConfig = (newCfg) => {
    const updated = typeof newCfg === 'function' ? newCfg(config) : newCfg;
    setConfig(updated);
    localStorage.setItem('aapdha_theme_config', JSON.stringify(updated));
  };

  const toggleQuickTheme = () => {
    const nextMode = appliedTheme === 'light' ? 'dark' : 'light';
    const updated = { ...config, mode: nextMode };
    updateConfig(updated);
  };

  return (
    <ThemeContext.Provider value={{
      config,
      appliedTheme,
      timeLeftStr,
      updateConfig,
      toggleQuickTheme,
      isModalOpen,
      openModal: () => setIsModalOpen(true),
      closeModal: () => setIsModalOpen(false)
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

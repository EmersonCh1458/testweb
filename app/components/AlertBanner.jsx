"use client";

import { useState, useEffect } from 'react';

export default function AlertBanner() {
  const [show, setShow] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(mediaQuery.matches);
    const handler = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      left: '20px',
      bottom: '120px', // 调整位置避免与底栏重叠
      background: isDarkMode ? '#424242' : '#fff3cd',
      border: `1px solid ${isDarkMode ? '#5a5a5a' : '#ffeeba'}`,
      color: isDarkMode ? '#ffffff' : '#000000',
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1000,
      transition: 'all 0.3s'
    }}>
      <span>欢迎使用本AI助手！</span>
      <button 
        onClick={() => setShow(false)}
        style={{
          marginLeft: '20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.2em',
          color: isDarkMode ? '#ffffff' : '#000000'
        }}
      >
        ×
      </button>
    </div>
  );
}
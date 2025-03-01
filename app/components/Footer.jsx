"use client";

import { useState, useEffect } from 'react';

export default function Footer() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(mediaQuery.matches);
    const handler = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return (
    <footer style={{
      position: 'fixed',
      left: 0,
      bottom: 0,
      width: '100%',
      padding: '12px 20px',
      borderTop: `1px solid ${isDarkMode ? '#424242' : '#e9ecef'}`,
      background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
      color: isDarkMode ? '#ffffff' : '#000000',
      textAlign: 'center',
      zIndex: 999,
      transition: 'all 0.3s'
    }}>
      <span>eamora/2025</span>
      <a 
        href="https://help.eamora.org" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          marginLeft: '15px',
          color: isDarkMode ? '#ffffff' : '#007bff',
          textDecoration: 'underline'
        }}
      >
        帮助文档
      </a>
    </footer>
  );
}
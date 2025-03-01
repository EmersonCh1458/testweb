"use client"; // 必须声明客户端组件 <button class="citation-flag" data-index="1"><button class="citation-flag" data-index="4">

import { useState } from 'react';

export default function AlertBanner() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      left: '20px',
      bottom: '80px',
      background: '#fff3cd',
      border: '1px solid #ffeeba',
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1000,
    }}>
      <span>欢迎使用本AI助手！</span>
      <button 
        onClick={() => setShow(false)}
        style={{
          marginLeft: '20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.2em'
        }}
      >
        ×
      </button>
    </div>
  );
}
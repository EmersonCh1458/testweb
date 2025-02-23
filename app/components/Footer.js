// components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#f0f0f0',
      padding: '10px',
      textAlign: 'center',
      position: 'sticky',
      bottom: 0,
      left: 0,
      width: '100%',
      zIndex: 1000, // 确保它在其他元素之上
    }}>
      <span>eamora/2025  </span>
      <span>AI可能生成不符合通用规范的内容，请注意鉴别</span>
      <a href="https://test.eamora.eu.org/aitoolhelp" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '20px' }}>
        使用帮助
      </a>
    </footer>
  );
};

export default Footer;

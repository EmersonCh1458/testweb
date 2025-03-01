"use client"; // 若无交互可删除此行 <button class="citation-flag" data-index="7">

export default function Footer() {
  return (
    <footer style={{
      position: 'fixed',
      left: 0,
      bottom: 0,
      width: '100%',
      background: '#f8f9fa',
      padding: '12px 20px',
      borderTop: '1px solid #e9ecef',
      textAlign: 'center',
      zIndex: 999,
    }}>
      <span>eamora/2025</span>
      <a 
        href="https://help.eamora.org" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          marginLeft: '15px',
          color: '#007bff',
          textDecoration: 'underline'
        }}
      >
        帮助文档
      </a>
    </footer>
  );
}
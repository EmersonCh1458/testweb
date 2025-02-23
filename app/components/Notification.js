// components/Notification.js
import React, { useState, useEffect } from 'react';

const Notification = () => {
  const [showNotification, setShowNotification] = useState(true);

  // 使用 useEffect 来控制提示框的显示和隐藏
  useEffect(() => {
    const hasSeenNotification = localStorage.getItem('hasSeenNotification');
    if (hasSeenNotification) {
      setShowNotification(false);
    }
  }, []);

  const handleClose = () => {
    setShowNotification(false);
    localStorage.setItem('hasSeenNotification', 'true');
  };

  if (!showNotification) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      backgroundColor: 'white',
      border: '1px solid #ccc',
      padding: '10px',
      borderRadius: '5px',
      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.2)',
      zIndex: 1000, // 确保它在其他元素之上
    }}>
      欢迎访问! 本站基于github@NextChat项目在vercel搭建。使用前还请了解如何合理使用AI工具。
      重要！：由于deepseek开放平台仍然未开放充值入口，deepseek api的余额已经见底🥲，将于2/27左右停止提供服务。
      我们将极力恢复相关功能，谢谢理解。
      <button onClick={handleClose} style={{ marginLeft: '10px' }}>
        关闭
      </button>
    </div>
  );
};

export default Notification;

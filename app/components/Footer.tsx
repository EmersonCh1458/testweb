"use client";
// components/Footer.tsx
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    // 使用 Fragment 包裹多个元素
    <>
      {/* 主内容占位 */}
      <main className="min-h-screen pb-16" />
      
      {/* 底部栏组件 */}
      <footer 
        className="fixed bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">
            Eamora/present
          </span>
          <Link
            href="/help"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm transition-colors duration-200"
          >
            帮助文档
          </Link>
        </div>
      </footer>
    </>
  );
};

export default Footer;

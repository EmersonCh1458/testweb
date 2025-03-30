"use client";

// components/Footer.tsx
import React from 'react';
import Link from 'next/link';

const ThemeAwareFooter = () => {
  return (
    <>
      {/* 内容容器 */}
      <main className="min-h-screen pb-16" />

      {/* 支持黑暗模式的底部栏 */}
      <footer className="fixed bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          {/* 品牌标识 - 适配黑暗模式文字颜色 */}
          <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">
            Eamora/present
          </span>

          {/* 帮助文档链接 - 黑暗模式适配 */}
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

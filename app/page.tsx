import { Analytics } from "@vercel/analytics/react";
import { Home } from "./components/home";
import { getServerSideConfig } from "./config/server";
import Footer from "./components/Footer"; // 导入底部组件

const serverConfig = getServerSideConfig();

export default async function App() {
  return (
    <div className="dark:bg-gray-900"> {/* 新增全局背景色 */}
      {/* 主内容容器 */}
      <div className="relative min-h-screen">
        {/* 内容区域添加底部padding */}
        <main className="pb-16"> {/* 与底部栏高度匹配 */}
          <Home />
        </main>

        {/* 固定在底部的栏 */}
        <Footer />
      </div>

      {/* 保持原有Analytics配置 */}
      {serverConfig?.isVercel && (
        <>
          <Analytics />
        </>
      )}
    </>
  );
}
import { Analytics } from "@vercel/analytics/react";
import { Home } from "./components/home";
import { getServerSideConfig } from "./config/server";
import Footer from "./components/Footer";

const serverConfig = getServerSideConfig();

export default async function App() {
  return (
    <>
      <div className="relative min-h-screen">
        <main className="pb-16">
          <Home />
        </main>
        <Footer />
       </div>

      {serverConfig?.isVercel && <Analytics />}
    </>
  );
}

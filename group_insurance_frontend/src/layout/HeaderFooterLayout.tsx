import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../components/common/ScrollToTop";

const HeaderFooterLayout: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <header className="fixed top-0 left-0 w-full z-50">
          <Header />
        </header>
        {/* Main content */}
        <main className="flex-1 w-full">
          <Outlet />
        </main>
        {/* Footer */}
        <footer className="w-full mt-auto">
          <Footer />
        </footer>
      </div>
    </>
  );
};

export default HeaderFooterLayout;

import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import ScrollToTop from "../components/common/ScrollToTop";
import { useEffect, useState } from "react";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const resize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Sidebar width
  const sidebarWidth = isDesktop ? (isExpanded || isHovered ? 290 : 90) : 280;

  // Main content margin (desktop only)
  const mainStyle = {
    marginLeft: isDesktop ? sidebarWidth : 0,
    transition: "margin-left 300ms ease-in-out",
  };

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen relative bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {/* Sidebar */}
        {/* <div
          className="fixed left-0 top-0 h-full z-40 transition-transform duration-300 bg-white dark:bg-gray-800"
          style={{
            width: sidebarWidth,
            transform: isDesktop || isMobileOpen ? "translateX(0)" : "translateX(-100%)",
          }}
        > */}
        <div
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
          } ${isMobileOpen ? "ml-0" : ""}`}
        >
          <AppSidebar />
        </div>

        {/* Backdrop (only on mobile when open) */}
        {!isDesktop && isMobileOpen && <Backdrop />}

        {/* Main Content */}
        <main style={mainStyle}>
          <AppHeader />
          <div className="p-4 mx-auto max-w-screen-2xl md:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

const AppLayout: React.FC = () => (
  <SidebarProvider>
    <LayoutContent />
  </SidebarProvider>
);

export default AppLayout;

import { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../images/logo/logo.png";

const Header: React.FC = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openMobileServices, setOpenMobileServices] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isServicePage = [
    "/services",
    "/health-insurance",
    "/life-insurance",
    "/accident-insurance",
    "/affinity-plans",
    "/custom-corporate-plans",
    "/wellness-employee-benefits",
  ].includes(location.pathname);

  // Handle hover open/close for desktop dropdown
  const handleMouseEnter = () => setOpenMenu(true);
  const handleMouseLeave = () => setOpenMenu(false);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  // Close sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setIsSidebarOpen(false);
      }
    };
    if (isSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSidebarOpen]);

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="w-full max-w-[1280px] px-4 py-3 mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link to="/">
            <img src={logo} alt="logo" className="h-full w-full max-h-12" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-6 font-medium text-gray-800 items-center">
            <Link
              to="/"
              className={
                location.pathname === "/"
                  ? "text-[#007f78]"
                  : "hover:text-[#113a5f]"
              }
            >
              Home
            </Link>
            <Link
              to="/about-us"
              className={
                location.pathname === "/about-us"
                  ? "text-[#007f78]"
                  : "hover:text-[#113a5f]"
              }
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => navigate("/services")}
                className={`flex items-center space-x-1 ${
                  isServicePage
                    ? "text-[#007f78]"
                    : "text-[#113a5f] hover:text-[#007f78]"
                }`}
              >
                <span>Services</span>
                <FaChevronDown size={12} />
              </button>

              <AnimatePresence>
                {openMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-8 left-0 bg-[#113a5f] text-white rounded-xl shadow-lg py-3 px-5 space-y-3 min-w-[250px]"
                  >
                    <Link
                      to="/health-insurance"
                      className="block hover:underline"
                    >
                      Group Health Insurance
                    </Link>
                    <Link
                      to="/life-insurance"
                      className="block hover:underline"
                    >
                      Group Life Insurance
                    </Link>
                    <Link
                      to="/accident-insurance"
                      className="block hover:underline"
                    >
                      Employee Accident Insurance
                    </Link>
                    <Link
                      to="/affinity-plans"
                      className="block hover:underline"
                    >
                      Affinity Plans
                    </Link>
                    <Link
                      to="/custom-corporate-plans"
                      className="block hover:underline"
                    >
                      Custom Corporate Plans
                    </Link>
                    <Link
                      to="/wellness-employee-benefits"
                      className="block hover:underline"
                    >
                      Wellness & Employee Benefits
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact-us"
              className={
                location.pathname === "/contact-us"
                  ? "text-[#007f78]"
                  : "hover:text-[#113a5f]"
              }
            >
              Contact Us
            </Link>
          </nav>

          {/* CTA Button */}
          <Link
            to="/signin"
            className="bg-[#317dac] hover:bg-[#113a5f] text-white font-semibold px-6 py-2 transition"
            style={{ borderRadius: "12px 12px 12px 0px" }}
          >
            Log In
          </Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setIsSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              ref={sidebarRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 w-3/4 sm:w-1/2 h-full bg-white z-50 shadow-lg rounded-l-xl overflow-y-auto"
            >
              <div className="p-4 flex justify-between">
                <img src={logo} alt="logo" className="h-10 md:h-12" />
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X size={28} />
                </button>
              </div>

              <div className="px-6 mt-6 space-y-4 text-gray-900 text-lg">
                <Link
                  to="/"
                  className="block px-4 py-2 rounded-lg hover:bg-[#05395c] hover:text-white"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/about-us"
                  className="block px-4 py-2 rounded-lg hover:bg-[#05395c] hover:text-white"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  About Us
                </Link>

                {/* Services inside sidebar */}
                <div className="px-4 py-2 rounded-lg bg-gray-100">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => setOpenMobileServices((prev) => !prev)}
                  >
                    <span
                      onClick={() => {
                        navigate("/services");
                        setIsSidebarOpen(false);
                      }}
                    >
                      Services
                    </span>
                    <FaChevronDown
                      className={`transform transition-transform duration-300 ${
                        openMobileServices ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openMobileServices && (
                    <div className="ml-4 mt-2 space-y-2">
                      <Link
                        to="/health-insurance"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Group Health Insurance
                      </Link>
                      <Link
                        to="/life-insurance"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Group Life Insurance
                      </Link>
                      <Link
                        to="/accident-insurance"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Employee Accident Insurance
                      </Link>
                      <Link
                        to="/affinity-plans"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Affinity Plans
                      </Link>
                      <Link
                        to="/custom-corporate-plans"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Custom Corporate Plans
                      </Link>
                      <Link
                        to="/wellness-employee-benefits"
                        className="block hover:underline"
                        onClick={() => setIsSidebarOpen(false)}
                      >
                        Wellness & Employee Benefits
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/contact-us"
                  className="block px-4 py-2 rounded-lg hover:bg-[#05395c] hover:text-white"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  Contact Us
                </Link>
                <Link
                  to="/signin"
                  className="block px-4 py-2 rounded-lg bg-[#317dac] text-white hover:bg-[#113a5f]"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  Log In
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

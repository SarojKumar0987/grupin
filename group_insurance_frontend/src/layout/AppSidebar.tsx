import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  UserCircleIcon,
} from "../icons";
import { useSidebar } from "../context/SidebarContext";
import groupin_logo from "../images/logo/logo.png";
import groupin_logo_white from "../images/logo/logo-fotr.png";
import groupin_only_logo from "../images/logo/group_ins_logo.png";
import groupin_only_logo_white from "../images/logo/only_logo-fotr.png";
import { getRoleTitle } from "../utils/CommonUtilityFunction";
import { matchPath } from "react-router";
import { FaFileInvoice, FaUserFriends, FaUsersCog } from "react-icons/fa";
import { RiOrganizationChart } from "react-icons/ri";
import {
  MdContactSupport,
  MdOutlineCardMembership,
  MdPolicy,
} from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();
  const roleTitle = getRoleTitle();

  type SubItem = {
    name: string;
    path: string;
    pro?: boolean;
    new?: boolean;
    match?: string | string[];
  };

  type NavItem = {
    name: string;
    icon: React.ReactNode;
    path?: string;
    subItems?: SubItem[];
  };

  const navItems: NavItem[] = [
    {
      icon: <GridIcon />,
      name: "Dashboard",
      path: "/app",
    },
    {
      icon: <UserCircleIcon />,
      name: "Profile",
      path: "/app/profile",
    },
    ...(roleTitle === "super_admin" || roleTitle === "support"
      ? [
          {
            name: "User Management",
            icon: <FaUsersCog />,
            subItems: [
              ...(roleTitle === "super_admin"
                ? [
                    {
                      name: "Support Executive",
                      path: "/app/support/support-executive",
                      match: [
                        "/app/support/support-executive/add",
                        "support/support-executive/update/:id",
                      ],
                    },
                  ]
                : []),
              ...(roleTitle === "super_admin" || roleTitle === "support"
                ? [
                    {
                      name: "Org. Admin",
                      path: "/app/organization-admin/org-list",
                      match: [
                        "/app/organization-admin/add",
                        "/app/organization-admin/update/:id",
                      ],
                    },
                  ]
                : []),
            ],
          },
        ]
      : []),
    ...(roleTitle === "super_admin"
      ? [
          {
            name: "Org. Management",
            icon: <RiOrganizationChart />,
            subItems: [
              {
                name: "Organization",
                path: "/app/organization/organization-list",
                match: [
                  "/app/organization/add-organization",
                  "/app/organization/add-organization/:id",
                ],
              },
            ],
          },
        ]
      : []),
    {
      name: "Policy",
      icon: <MdPolicy />,
      subItems: [
        {
          name: "Policy List",
          path: "/app/policy/policy-list",
          match: ["/app/policy/policy-add", "/app/policy/policy-update/:id"],
        },
        ...(roleTitle === "super_admin" || roleTitle === "support"
          ? [
              {
                name: "Upload E-Card",
                path: "/app/policy/ecard",
              },
            ]
          : []),
      ],
    },
    ...(roleTitle === "super_admin" ||
    roleTitle === "support" ||
    roleTitle === "org_admin"
      ? [
          {
            name: "Member Management",
            icon: <FaUserFriends />,
            subItems: [
              {
                name: "Member",
                path: "/app/member-master",
                match: ["/app/member-master/add-member"],
              },
            ],
          },
        ]
      : []),

    ...(roleTitle === "super_admin" || roleTitle === "org_admin"
      ? [
          {
            name: "Invoice Management",
            icon: <FaFileInvoice />,
            subItems: [
              {
                name: "Invoice List",
                path: "/app/invoice-management",
                match: ["/app/invoice-upload"],
              },
            ],
          },
        ]
      : []),
    ...(roleTitle === "employee"
      ? [
          {
            name: "E-card",
            icon: <MdOutlineCardMembership />,
            subItems: [{ name: "E-card", path: "/app/ecard-view" }],
          },
        ]
      : []),
    {
      name: "Support",
      icon: <MdContactSupport />,
      subItems: [
        {
          name: "Tickets",
          path: "/app/support/tickets",
          match: ["/app/support/tickets-form", "/app/chat"],
        },
        ...(roleTitle === "super_admin" || roleTitle === "support"
          ? [{ name: "Lead Enquiry", path: "/app/support/enquiry" }]
          : []),
        ...(roleTitle === "super_admin" || roleTitle === "support"
          ? [{ name: "Newsletter", path: "/app/newsletter-list" }]
          : []),
      ],
    },
    ...(roleTitle === "super_admin"
      ? [
          {
            name: "Notification",
            icon: <IoMdNotifications />,
            subItems: [{ name: "Notification", path: "/app/notification" }],
          },
        ]
      : []),
  ];

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // 🔑 isActive handles both path and match patterns
  const isActive = useCallback(
    (path: string, match?: string | string[]) => {
      if (location.pathname === path) return true;

      if (match) {
        const matchArray = Array.isArray(match) ? match : [match];
        return matchArray.some(
          (pattern) =>
            !!matchPath({ path: pattern, end: false }, location.pathname)
        );
      }

      return false;
    },
    [location.pathname]
  );

  // auto-open submenu if one of its subItems matches
  useEffect(() => {
    let submenuMatched = false;
    navItems.forEach((nav, index) => {
      if (nav.subItems) {
        nav.subItems.forEach((subItem) => {
          if (isActive(subItem.path, subItem.match)) {
            setOpenSubmenu({ type: "main", index });
            submenuMatched = true;
          }
        });
      }
    });
    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `main-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number) => {
    setOpenSubmenu((prev) =>
      prev && prev.index === index ? null : { type: "main", index }
    );
  };

  const renderMenuItems = (items: NavItem[]) => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            nav.subItems.length === 1 ? (
              // Single subItem -> render direct link
              <Link
                to={nav.subItems[0].path}
                className={`menu-item group ${
                  isActive(nav.subItems[0].path, nav.subItems[0].match)
                    ? "menu-item-active"
                    : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.subItems[0].path, nav.subItems[0].match)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            ) : (
              // Multiple subItems -> render dropdown button
              <button
                onClick={() => handleSubmenuToggle(index)}
                className={`menu-item group ${
                  openSubmenu?.index === index
                    ? "menu-item-active"
                    : "menu-item-inactive"
                } cursor-pointer ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "lg:justify-start"
                }`}
              >
                <span
                  className={`menu-item-icon-size  ${
                    openSubmenu?.index === index
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
                {(isExpanded || isHovered || isMobileOpen) && (
                  <ChevronDownIcon
                    className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                      openSubmenu?.index === index
                        ? "rotate-180 text-brand-500"
                        : ""
                    }`}
                  />
                )}
              </button>
            )
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}

          {/* Render dropdown only for multiple subItems */}
          {nav.subItems &&
            nav.subItems.length > 1 &&
            (isExpanded || isHovered || isMobileOpen) && (
              <div
                ref={(el) => {
                  subMenuRefs.current[`main-${index}`] = el;
                }}
                className="overflow-hidden transition-all duration-300"
                style={{
                  height:
                    openSubmenu?.index === index
                      ? `${subMenuHeight[`main-${index}`]}px`
                      : "0px",
                }}
              >
                <ul className="mt-2 space-y-1 ml-9">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        to={subItem.path}
                        className={`menu-dropdown-item ${
                          isActive(subItem.path, subItem.match)
                            ? "menu-dropdown-item-active"
                            : "menu-dropdown-item-inactive"
                        }`}
                      >
                        {subItem.name}
                        <span className="flex items-center gap-1 ml-auto">
                          {subItem.new && (
                            <span
                              className={`ml-auto ${
                                isActive(subItem.path, subItem.match)
                                  ? "menu-dropdown-badge-active"
                                  : "menu-dropdown-badge-inactive"
                              } menu-dropdown-badge`}
                            >
                              new
                            </span>
                          )}
                          {subItem.pro && (
                            <span
                              className={`ml-auto ${
                                isActive(subItem.path, subItem.match)
                                  ? "menu-dropdown-badge-active"
                                  : "menu-dropdown-badge-inactive"
                              } menu-dropdown-badge`}
                            >
                              pro
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Logo */}
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/app">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="dark:hidden"
                src={groupin_logo}
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src={groupin_logo_white}
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <>
              <img
                className="dark:hidden"
                src={groupin_only_logo}
                alt="Logo"
                width={32}
                height={32}
              />
              <img
                className="hidden dark:block"
                src={groupin_only_logo_white}
                alt="Logo"
                width={32}
                height={32}
              />
            </>
          )}
        </Link>
      </div>

      {/* Menu */}
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(navItems)}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;

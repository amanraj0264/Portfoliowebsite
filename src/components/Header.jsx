
import { useState, useEffect } from "react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaGlobe,
  FaGithub,
  FaFacebook,
} from "react-icons/fa";

import {
  HiMenuAlt3,
  HiX,
  HiChevronDown,
} from "react-icons/hi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Current page URL
  const currentPath = window.location.pathname;

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },

    // {
    //   name: "Services",
    //   link: "/services",
    //   dropdown: true,
    //   submenu: [
    //     { name: "WordPress Development", link: "/services/wordpress" },
    //     { name: "React Development", link: "/services/react" },
    //     { name: "Website Design", link: "/services/web-design" },
    //     { name: "Website Redesign", link: "/services/website-redesign" },
    //     { name: "Website Maintenance", link: "/services/maintenance" },
    //   ],
    // },

    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" },
  ];

  // Check active page and submenu
  const isActiveLink = (item) => {
    if (item.link === "/") {
      return currentPath === "/";
    }

    return (
      currentPath === item.link ||
      currentPath.startsWith(item.link + "/") ||
      item.submenu?.some((sub) => sub.link === currentPath)
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 z-[9999] w-full px-6 py-5 md:px-12 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0b0809]/95 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 text-white">
          <span className="text-4xl font-bold text-orange-500">
            A
          </span>

          <span className="text-2xl font-bold tracking-tight">
            Aman
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-xl">

          {navLinks.map((item) => {
            const isActive = isActiveLink(item);
            const isHovered = activeDropdown === item.name;
            const highlighted = isActive || isHovered;

            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  item.dropdown && setActiveDropdown(item.name)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >

                {/* Navigation Link */}
                <a
                  href={item.link}
                  className={`relative flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                    highlighted
                      ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-red-500/20"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}

                  {item.dropdown && (
                    <HiChevronDown
                      size={15}
                      className={`transition-transform duration-300 ${
                        isHovered ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div
                    className={`absolute left-0 top-full z-50 w-64 pt-3 transition-all duration-300 ${
                      isHovered
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b0b0d]/95 p-2 shadow-2xl backdrop-blur-xl">

                      {item.submenu.map((subItem) => {
                        const subActive =
                          currentPath === subItem.link;

                        return (
                          <a
                            key={subItem.name}
                            href={subItem.link}
                            className={`block rounded-xl px-4 py-3 text-sm transition-all duration-300 ${
                              subActive
                                ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                                : "text-white/70 hover:bg-white/10 hover:pl-6 hover:text-white"
                            }`}
                          >
                            {subItem.name}
                          </a>
                        );
                      })}

                    </div>
                  </div>
                )}

              </div>
            );
          })}

        </nav>

        {/* Social Icons + CTA */}
        <div className="hidden md:flex items-center gap-3">

          {/* Instagram */}
          <a
            href="https://www.instagram.com/mr__aman0264/"
            target="_blank"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:scale-110 hover:bg-white/10"
          >
            <FaInstagram size={17} />
          </a>

          {/* Website */}
          <a
            href="https://www.facebook.com/aman.kumar.91877"
            target="_blank"
            aria-label="Website"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:scale-110 hover:bg-white/10"
          >
            <FaFacebook size={17} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/aman-kumar-393a4a227/"
            target="_blank"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:scale-110 hover:bg-white/10"
          >
            <FaLinkedinIn size={17} />
          </a>

          {/* Let's Talk */}
          <a
            href="/contact"
            className="flex items-center gap-4 rounded-full bg-gradient-to-r from-orange-500 to-red-600 py-1.5 pl-6 pr-2 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/30"
          >
            Let's Talk

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20">
              <HiChevronDown
                size={19}
                className="-rotate-90"
              />
            </span>
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => {
            setMenuOpen(!menuOpen);
            setActiveDropdown(null);
          }}
          className="rounded-full bg-gradient-to-r from-orange-500 to-red-600 p-3 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <HiX size={22} />
          ) : (
            <HiMenuAlt3 size={22} />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="mt-5 flex flex-col gap-2 rounded-2xl border border-white/20 bg-[#1b0b0d]/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">

          {navLinks.map((item) => {
            const isActive = isActiveLink(item);
            const isExpanded = activeDropdown === item.name;

            return (
              <div key={item.name}>

                <div className="flex items-center justify-between">

                  <a
                    href={item.link}
                    onClick={() => setMenuOpen(false)}
                    className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>

                  {item.dropdown && (
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          isExpanded ? null : item.name
                        )
                      }
                      className="rounded-lg p-3 text-white/80 hover:bg-white/10"
                      aria-label={`Toggle ${item.name} submenu`}
                      aria-expanded={isExpanded}
                    >
                      <HiChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}

                </div>

                {/* Mobile Submenu */}
                {item.dropdown && (
                  <div
                    className={`grid transition-all duration-300 ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">

                      <div className="ml-4 mt-2 flex flex-col border-l border-white/20 pl-3">

                        {item.submenu.map((subItem) => {
                          const subActive =
                            currentPath === subItem.link;

                          return (
                            <a
                              key={subItem.name}
                              href={subItem.link}
                              onClick={() => setMenuOpen(false)}
                              className={`rounded-lg px-4 py-3 text-sm transition-all duration-300 ${
                                subActive
                                  ? "text-orange-400"
                                  : "text-white/60 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {subItem.name}
                            </a>
                          );
                        })}

                      </div>

                    </div>
                  </div>
                )}

              </div>
            );
          })}

          {/* Mobile CTA */}
          <a
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
          >
            Let's Talk
          </a>

        </nav>
      )}

    </header>
  );
};

export default Header;

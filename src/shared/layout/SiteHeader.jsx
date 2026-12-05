import { useEffect, useState } from "react";

export default function SiteHeader({ activePage, contactHref }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const links = [
    { href: "/home", title: "Home", page: "home" },
    { href: "/project", title: "Our Projects", page: "project" },
    { href: "/about", title: "About Us", page: "about" },
  ];

  function closeSidebar() {
    setSidebarOpen(false);
  }

  useEffect(() => {
    function closeSidebarOnDesktop() {
      if (window.innerWidth > 768) closeSidebar();
    }

    window.addEventListener("resize", closeSidebarOnDesktop);
    return () => window.removeEventListener("resize", closeSidebarOnDesktop);
  }, []);

  return (
    <>
      <nav>
        <a
          href="/home"
          className="logo"
          aria-label="Al-Noor Charity Organization home"
        >
          <img
            src="/pics/al-noor-logo.png"
            alt="Al-Noor Logo"
            className="nav-logo-img"
          />
          <div>
            AL-NOOR <span>CHARITY ORGANIZATION</span>
          </div>
        </a>

        <ul className="nav-links" id="navLinks">
          {links.map((link) => (
            <li key={link.page}>
              <a
                href={link.href}
                style={
                  activePage === link.page
                    ? { color: "var(--primary-blue)" }
                    : undefined
                }
              >
                {link.title}
              </a>
            </li>
          ))}
          <li>
            <a href={contactHref} className="btn-donate">
              Contact Us
            </a>
          </li>
        </ul>

        <button
          type="button"
          className={`hamburger-menu${sidebarOpen ? " active" : ""}`}
          id="hamburgerBtn"
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <aside
        className={`mobile-sidebar${sidebarOpen ? " active" : ""}`}
        id="mobileSidebar"
      >
        {links.map((link) => (
          <a
            href={link.href}
            className="sidebar-link"
            key={link.page}
            onClick={closeSidebar}
          >
            {link.title}
          </a>
        ))}
        <a
          href={contactHref}
          className="sidebar-link btn-donate"
          onClick={closeSidebar}
        >
          Contact Us
        </a>
      </aside>
      <div
        className={`sidebar-overlay${sidebarOpen ? " active" : ""}`}
        id="sidebarOverlay"
        onClick={closeSidebar}
        aria-hidden="true"
      />
    </>
  );
}

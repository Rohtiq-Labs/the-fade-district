"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Barbers" },
  { href: "#booking", label: "Contact" },
];

export const SiteNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  return (
    <nav id="mainNav">
      <a href="#" className="nav-logo" onClick={closeMenu}>
        The <span>Fade</span> District
      </a>

      <ul className="nav-links nav-desktop-only">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <a href="#booking" className="nav-cta nav-desktop-only">
        Book Now
      </a>

      <button
        type="button"
        className={`nav-toggle nav-mobile-only${menuOpen ? " open" : ""}`}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobileNavDrawer"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        id="mobileNavDrawer"
        className={`nav-drawer nav-mobile-only${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className="nav-drawer-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#booking" className="nav-drawer-cta" onClick={closeMenu}>
          Book Now
        </a>
      </div>
    </nav>
  );
};

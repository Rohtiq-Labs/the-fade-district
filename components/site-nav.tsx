"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Barbers" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Contact" },
];

export const SiteNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  const mobileMenu =
    mounted &&
    createPortal(
      <>
        <button
          type="button"
          className={`nav-backdrop nav-mobile-only${menuOpen ? " open" : ""}`}
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        />

        <div
          id="mobileNavDrawer"
          className={`nav-drawer nav-mobile-only${menuOpen ? " open" : ""}`}
          aria-hidden={!menuOpen}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="nav-drawer-texture" aria-hidden="true" />
          <div className="nav-drawer-glow" aria-hidden="true" />
          <div className="nav-drawer-ring" aria-hidden="true" />

          <div className="nav-drawer-inner">
            <p className="nav-drawer-eyebrow">Menu</p>

            <ul className="nav-drawer-links">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className="nav-drawer-item"
                  style={
                    { "--item-delay": `${index * 0.08}s` } as React.CSSProperties
                  }
                >
                  <a href={link.href} onClick={closeMenu}>
                    <span className="nav-drawer-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="nav-drawer-label">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-drawer-divider" aria-hidden="true" />

            <a
              href="#booking"
              className="nav-drawer-cta"
              onClick={closeMenu}
              style={{ "--item-delay": "0.36s" } as React.CSSProperties}
            >
              Book Appointment
            </a>

            <p className="nav-drawer-tagline">Where craft meets precision.</p>
          </div>
        </div>
      </>,
      document.body,
    );

  return (
    <>
      <nav id="mainNav" className={menuOpen ? "menu-open" : ""}>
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
          <span className="nav-toggle-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </nav>

      {mobileMenu}
    </>
  );
};

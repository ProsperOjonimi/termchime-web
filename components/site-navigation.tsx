"use client";

import { useEffect, useRef, useState } from "react";

export function SiteNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <div className="site-nav-shell">
      <button
        aria-controls="site-nav-links"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="site-nav__toggle"
        onClick={() => setIsOpen((open) => !open)}
        ref={toggleRef}
        type="button"
      >
        <span aria-hidden="true" className={`site-nav__icon${isOpen ? " site-nav__icon--open" : ""}`}>
          <i />
          <i />
        </span>
      </button>
      <nav
        aria-label="Main navigation"
        className={`site-nav${isOpen ? " site-nav--open" : ""}`}
        id="site-nav-links"
      >
        <a href="#how-it-works" onClick={closeMenu}>
          How it works
        </a>
        <a href="#principles" onClick={closeMenu}>
          Principles
        </a>
        <a href="#faq" onClick={closeMenu}>
          FAQ
        </a>
      </nav>
    </div>
  );
}

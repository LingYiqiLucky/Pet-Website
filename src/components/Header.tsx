import { useState } from "react";
import { NavLink } from "react-router";
import { assets } from "../config/assets";
import { siteConfig } from "../config/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand-link" to="/" aria-label="BOBOTale home">
          <img
            src={assets.logo.src}
            width={assets.logo.width}
            height={assets.logo.height}
            alt={assets.logo.alt}
          />
        </NavLink>
        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="menu-button-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
        </button>
        <nav
          id="primary-navigation"
          className={`primary-nav ${isOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {siteConfig.navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

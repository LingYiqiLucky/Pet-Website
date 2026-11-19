import { NavLink } from "react-router";
import { siteConfig } from "../config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{siteConfig.brandName}</p>
          <p className="footer-note">Original pet products &amp; accessories.</p>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <p>
            Business Email:{" "}
            <span className="footer-contact-value">
              {siteConfig.businessEmail ?? "[Add business email]"}
            </span>
          </p>
          <p>
            Company Address:{" "}
            <span className="footer-contact-value">
              {siteConfig.companyAddress ?? "[Add company address]"}
            </span>
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {siteConfig.navigation.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} BOBOTale. All rights reserved.
      </div>
    </footer>
  );
}

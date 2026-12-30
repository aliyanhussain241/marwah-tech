import WhatsAppIcon from "./WhatsAppIcon";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./ui/Button";
import "./Nav.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const WA_URL =
  "https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20would%20like%20to%20consult%20on%20a%20project.";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Escape key & focus trap while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const container = headerRef.current;
    if (!container) return;

    const getFocusable = () =>
      Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }

      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`nav-bar ${scrolled ? "nav-bar--scrolled" : ""}`}
    >
      <div className="container nav-inner">
        {/* Heading slot */}
        <Link
          to="/"
          className="nav-brand"
          onClick={() => setMenuOpen(false)}
          aria-label="MarwahTech Home"
        >
          <img
            src="/logo.webp"
            alt=""
            className="nav-brand__img"
            width={32}
            height={32}
          />
          <span className="nav-brand__name">MarwahTech</span>
        </Link>

        {/* Nav items slot */}
        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* End actions slot */}
        <div className="nav-actions">
          <Button
            as="a"
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="icon"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            id="nav-wa-cta"
          >
            <WhatsAppIcon />
          </Button>

          <Button as={Link} to="/contact" variant="primary" size="sm" id="nav-cta">
            Free Consultation
          </Button>
        </div>

        {/* Mobile hamburger */}
        <Button
          ref={hamburgerRef}
          type="button"
          variant="secondary"
          size="icon"
          className={`nav-hamburger ${menuOpen ? "nav-hamburger--open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          id="nav-hamburger"
        >
          <span className="nav-hamburger__lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </Button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div id="mobile-nav-panel" className="nav-mobile">
          <nav className="nav-mobile__links" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `nav-mobile__link ${isActive ? "nav-mobile__link--active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-mobile__actions">
            <Button
              as="a"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="sm"
              className="nav-mobile__cta"
              aria-label="Chat on WhatsApp"
              onClick={() => setMenuOpen(false)}
            >
              <WhatsAppIcon />
              <span>Chat on WhatsApp</span>
            </Button>
            <Button
              as={Link}
              to="/contact"
              variant="primary"
              size="sm"
              className="nav-mobile__cta"
              onClick={() => setMenuOpen(false)}
            >
              Free Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

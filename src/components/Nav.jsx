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

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.523 3.662 1.432 5.176L2 22l4.981-1.396A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2a8.17 8.17 0 01-4.228-1.173l-.303-.18-2.955.828.825-2.883-.198-.315A8.167 8.167 0 013.8 12c0-4.522 3.678-8.2 8.2-8.2s8.2 3.678 8.2 8.2-3.678 8.2-8.2 8.2z" />
    </svg>
  );
}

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

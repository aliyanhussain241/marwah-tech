import { MessageCircle, Mail, ArrowUp } from "lucide-react";
import Icon from "./ui/Icon";
import { Link, useLocation, matchPath } from "react-router-dom";
import { projects } from "../data/projects";
import "./CinematicFooter.css";

export default function CinematicFooter() {
  const { pathname } = useLocation();
  const detail = matchPath("/projects/:slug", pathname);
  const known = ["/", "/projects", "/about", "/contact"].some(path => matchPath(path, pathname))
    || (detail && projects.some(project => project.slug === detail.params.slug));

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(".nav-brand")?.focus({ preventScroll: true });
  }

  return (
    <div className={known ? "cf-wrapper cf-curtain" : "cf-wrapper"}>
      <footer className="cf-footer">
        {/* Center Content */}
        <div className="cf-center">
          <h2 className="cf-heading">
            Let&apos;s build your business software.
          </h2>

          <div className="cf-actions">
            {/* Primary Contact Pills */}
            <div className="cf-primary-pills">
              <a
                href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark btn-lg cf-pill cf-pill--primary"
              >
                <Icon icon={MessageCircle} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="mailto:info@marwahtech.io"
                className="btn btn-on-dark btn-lg cf-pill cf-pill--primary"
              >
                <Icon icon={Mail} />
                <span>Email Us</span>
              </a>
            </div>

            {/* Direct Phone / Email Line */}
            <div className="cf-contact-meta">
              <a href="tel:+923063005212">+92 306 3005212</a>
              <a href="mailto:info@marwahtech.io">info@marwahtech.io</a>
            </div>

            {/* Secondary Router Pills */}
            <nav className="cf-secondary-pills" aria-label="Footer navigation">
              <Link to="/" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">Home</Link>
              <Link to="/projects" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">Projects</Link>
              <Link to="/about" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">About</Link>
              <Link to="/contact" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">Contact</Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="cf-bottom">
          <p className="cf-copyright">© 2026 Marwah Tech. All rights reserved.</p>

          <Link to="/" className="cf-logo-link" aria-label="Marwah Tech Home">
            <img
              src="/logo.webp"
              alt="Marwah Tech"
              className="cf-logo-img"
              width={125}
              height={34}
              loading="lazy"
            />
          </Link>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-on-dark btn-icon cf-pill cf-back-top"
            aria-label="Back to top"
            title="Back to top"
          >
            <Icon icon={ArrowUp} />
          </button>
        </div>
      </footer>
    </div>
  );
}

import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CinematicFooter.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MARQUEE_ITEMS = [
  "Website Development",
  "Custom ERP Software",
  "Business Automation",
  "Inventory & Billing",
  "Built for Pakistani Businesses",
];

const MagneticButton = React.forwardRef(function MagneticButton(
  { className = "", children, as: Component = "button", ...props },
  forwardedRef
) {
  const localRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const element = localRef.current;
    if (!element) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        const handleMouseMove = (e) => {
          const rect = element.getBoundingClientRect();
          const cx = rect.width / 2;
          const cy = rect.height / 2;
          const x = e.clientX - rect.left - cx;
          const y = e.clientY - rect.top - cy;

          gsap.to(element, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: -y * 0.12,
            rotationY: x * 0.12,
            scale: 1.04,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.35)",
            duration: 1.1,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    );

    return () => mm.revert();
  }, []);

  const assignRef = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  return (
    <Component ref={assignRef} className={`cf-magnetic ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
});

function MarqueeTrack() {
  return (
    <div className="cf-marquee__group">
      {MARQUEE_ITEMS.map((item, idx) => (
        <span key={item} className="cf-marquee__item">
          <span>{item}</span>
          <span
            className={`cf-marquee__star ${
              idx % 2 === 0 ? "cf-marquee__star--blue" : "cf-marquee__star--cyan"
            }`}
            aria-hidden="true"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function CinematicFooter() {
  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          giantTextRef.current,
          { y: "10svh", scale: 0.85, opacity: 0 },
          {
            y: "0svh",
            scale: 1,
            opacity: 1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 85%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          [headingRef.current, linksRef.current],
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 55%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      },
      wrapperRef
    );

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <div ref={wrapperRef} className="cf-wrapper">
      <footer className="cf-footer">
        {/* Ambient Aurora & Grid */}
        <div className="cf-aurora" aria-hidden="true" />
        <div className="cf-grid" aria-hidden="true" />

        {/* Giant Background Text */}
        <div ref={giantTextRef} className="cf-giant-text" aria-hidden="true">
          MARWAH
        </div>

        {/* Diagonal Marquee */}
        <div className="cf-marquee" aria-hidden="true">
          <div className="cf-marquee__track">
            <MarqueeTrack />
            <MarqueeTrack />
          </div>
        </div>

        {/* Center Content */}
        <div className="cf-center">
          <h2 ref={headingRef} className="cf-heading">
            Let&apos;s build your business software.
          </h2>

          <div ref={linksRef} className="cf-actions">
            {/* Primary Contact Pills */}
            <div className="cf-primary-pills">
              <MagneticButton
                as="a"
                href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark btn-lg cf-pill cf-pill--primary"
              >
                <svg
                  className="cf-pill__icon"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href="mailto:info@marwahtech.io"
                className="btn btn-on-dark btn-lg cf-pill cf-pill--primary"
              >
                <svg
                  className="cf-pill__icon"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email Us</span>
              </MagneticButton>
            </div>

            {/* Direct Phone / Email Line */}
            <div className="cf-contact-meta">
              <a href="tel:+923063005212">+92 306 3005212</a>
              <span aria-hidden="true">•</span>
              <a href="mailto:info@marwahtech.io">info@marwahtech.io</a>
            </div>

            {/* Secondary Router Pills */}
            <nav className="cf-secondary-pills" aria-label="Footer navigation">
              <MagneticButton as={Link} to="/" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">
                Home
              </MagneticButton>
              <MagneticButton as={Link} to="/projects" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">
                Projects
              </MagneticButton>
              <MagneticButton as={Link} to="/about" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">
                About
              </MagneticButton>
              <MagneticButton as={Link} to="/contact" className="btn btn-on-dark btn-sm cf-pill cf-pill--secondary">
                Contact
              </MagneticButton>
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

          <MagneticButton
            as="button"
            type="button"
            onClick={scrollToTop}
            className="btn btn-on-dark btn-icon cf-pill cf-back-top"
            aria-label="Back to top"
            title="Back to top"
          >
            <svg
              className="cf-back-top__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </MagneticButton>
        </div>
      </footer>
    </div>
  );
}

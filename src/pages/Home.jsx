import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import ContainerScroll from "../components/ContainerScroll";
import ProvablyHero from "../components/ProvablyHero/ProvablyHero";
import Button from "../components/ui/Button";
import "./Home.css";

const ProjectsDealSection = lazy(() =>
  import("../components/ProjectsDealSection")
);

const services = [
  {
    id: "s1",
    icon: "🌐",
    num: "01",
    title: "Website Development",
    description:
      "Professional, responsive websites designed to establish your online presence, build customer trust and help your business grow.",
    features: ["Business Websites", "Corporate Websites", "Responsive Design", "Modern UI/UX", "Performance Optimization"],
    cta: "Explore Website Solutions →",
  },
  {
    id: "s2",
    icon: "🖥️",
    num: "02",
    title: "Custom ERP Software",
    description:
      "Powerful business management systems that bring inventory, sales, billing, purchases, customers and reports together in one place.",
    features: ["Inventory Management", "Sales & Billing", "Purchase Management", "Customer Management", "Business Reports"],
    cta: "Explore ERP Solutions →",
  },
  {
    id: "s3",
    icon: "⚙️",
    num: "03",
    title: "Business Automation",
    description:
      "Replace repetitive manual processes with smart digital workflows that save time, reduce errors and improve business efficiency.",
    features: ["Workflow Automation", "Digital Records", "Automated Reports", "Process Optimization", "Custom Business Tools"],
    cta: "Automate Your Business →",
  },
];

const whyCards = [
  { num: "01", title: "Built for Your Workflow", text: "Your software should work the way your business works, not force you to change your habits." },
  { num: "02", title: "Simple & Easy to Use", text: "Clean, intuitive interfaces designed for everyday business users and staff." },
  { num: "03", title: "Scalable Architecture", text: "Future-proof digital technology built to grow alongside your expanding operations." },
  { num: "04", title: "Long-Term Partnership", text: "Ongoing technical support and continuous enhancements to maximize your ROI." },
];

const beforeItems = ["Manual Paper Records", "Scattered Excel Sheets", "Billing & Calculation Errors", "Repetitive Daily Routine"];
const afterItems  = ["100% Centralized Cloud Data", "Automated Workflows & Invoicing", "Instant Real-Time Reports", "Total Operational Control"];

const steps = [
  { num: "01", title: "Discover", text: "We understand your specific business processes, current pain points and growth goals." },
  { num: "02", title: "Plan & Design", text: "We wireframe intuitive workflows and define the optimal technical architecture." },
  { num: "03", title: "Develop & Test", text: "We build, test and refine your web or software solution with modern precision." },
  { num: "04", title: "Deploy & Support", text: "We launch smoothly and provide full onboarding, training and long-term support." },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <ProvablyHero />

      {/* ===== TRUST / INTRO ===== */}
      <section className="section section-alt" id="intro">
        <div className="container">
          <div className="intro__layout">
            <div className="intro__text">
              <span className="eyebrow">Technology That Works for Your Business</span>
              <h2>We Build Digital Solutions Around the Way You Work</h2>
              <p style={{ marginTop: 16, lineHeight: 1.8 }}>
                Every business is different. That's why Marwah Tech builds practical
                digital solutions based on your actual workflow, challenges and goals —
                not one-size-fits-all software.
              </p>
              <div style={{ marginTop: 24 }}>
                <Button as={Link} to="/about" variant="secondary" size="md">
                  Learn More About Our Mission →
                </Button>
              </div>
            </div>
            <div className="intro__highlights">
              {[
                { icon: "🎯", title: "Custom Solutions", text: "Software tailored precisely around your existing staff and workflows." },
                { icon: "⚡", title: "Modern Technology", text: "Ultra-fast, secure and scalable cloud & desktop digital solutions." },
                { icon: "📈", title: "Business Focused", text: "Proven systems that cut overhead, reduce human error and boost revenue." },
              ].map((h) => (
                <div className="intro__highlight card" key={h.title}>
                  <span className="intro__highlight-icon">{h.icon}</span>
                  <div>
                    <h4 style={{ fontSize: 16, marginBottom: 4 }}>{h.title}</h4>
                    <p style={{ fontSize: 14 }}>{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">What We Do</span>
            <h2>Solutions Designed to Move Your Business Forward</h2>
            <p>From your first corporate website to a complete enterprise management system, we create technology that helps you operate more efficiently.</p>
          </div>
          <Reveal className="services__grid">
            {services.map((s) => (
              <div className="service-card card" key={s.id} id={`service-card-${s.id}`}>
                <div className="service-card__header">
                  <span className="service-card__num">{s.num}</span>
                  <span className="service-card__icon">{s.icon}</span>
                </div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.description}</p>
                <ul className="service-card__features">
                  {s.features.map((f) => (
                    <li key={f}>
                      <span className="service-card__check">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="service-card__cta">{s.cta}</Link>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== WHY MARWAH TECH ===== */}
      <section className="section section-alt" id="why">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Technology Built Around Your Business</h2>
            <p>We don't just build software. We understand the problem first, then create a practical digital solution around it.</p>
          </div>
          <Reveal className="grid-4">
            {whyCards.map((c) => (
              <div className="why-card card" key={c.num} id={`why-card-${c.num}`}>
                <span className="why-card__num">{c.num}</span>
                <h3 className="why-card__title">{c.title}</h3>
                <p className="why-card__text">{c.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== BEFORE / AFTER ===== */}
      <section className="section before-after" id="transformation">
        <div className="container">
          <div className="before-after__heading">
            <span className="eyebrow" style={{ color: "var(--cyan)", background: "rgba(0, 194, 255, 0.12)" }}>The Transformation</span>
            <h2 style={{ color: "white" }}>Still Managing Your Business Manually?</h2>
            <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 580, margin: "14px auto 0" }}>
              Spreadsheets, registers and disconnected tools make it hard to track profits and stock.
              Marwah Tech helps you bring your operations into one organized digital system.
            </p>
          </div>
          <div className="before-after__comparison">
            <div className="before-after__side before-after__side--before">
              <h4>Before Marwah Tech</h4>
              {beforeItems.map((item) => (
                <div className="before-after__item" key={item}>
                  <span className="before-after__x">✕</span> {item}
                </div>
              ))}
            </div>
            <div className="before-after__arrow">→</div>
            <div className="before-after__side before-after__side--after">
              <h4>After Marwah Tech</h4>
              {afterItems.map((item) => (
                <div className="before-after__item" key={item}>
                  <span className="before-after__check">✓</span> {item}
                </div>
              ))}
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 48, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Button as={Link} to="/contact" variant="on-dark" size="lg" id="automate-cta">
              Let&apos;s Automate Your Business
            </Button>
            <Button
              as="a"
              href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20want%20to%20digitize%20my%20business%20operations."
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
            >
              Discuss on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* ===== CONTAINER SCROLL SHOWCASE ===== */}
      <section className="cs-section" id="showcase">
        <div className="container">
          <ContainerScroll
            titleComponent={
              <>
                <span className="eyebrow">See it in action</span>
                <h2 className="cs-heading">
                  Software your team will{" "}
                  <span className="cs-heading-accent">actually enjoy using</span>
                </h2>
              </>
            }
          >
            <img
              src="/projects/pakerp.webp"
              alt="PakERP-Lite 2.0 custom ERP dashboard showing inventory, sales, and automated daily records"
              className="cs-screen__img"
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
            />
          </ContainerScroll>
          <div className="cs-cta">
            <Button as={Link} to="/projects" variant="primary" size="lg" id="showcase-projects-cta">
              Explore Our Projects
            </Button>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS CARD DEAL ===== */}
      <Suspense
        fallback={
          <section
            id="projects-preview"
            style={{ minHeight: "100svh", background: "var(--navy)" }}
            aria-busy="true"
          />
        }
      >
        <ProjectsDealSection />
      </Suspense>

      {/* ===== PROCESS ===== */}
      <section className="section section-alt" id="process">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">How We Work</span>
            <h2>From Idea to Digital Solution</h2>
          </div>
          <div className="process__steps">
            {steps.map((s, i) => (
              <div className="process__step" key={s.num} id={`process-step-${s.num}`}>
                <div className="process__step-num">{s.num}</div>
                {i < steps.length - 1 && <div className="process__connector" />}
                <div className="process__step-content">
                  <h3 className="process__step-title">{s.title}</h3>
                  <p className="process__step-text">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="section final-cta" id="final-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--cyan)", background: "rgba(0, 194, 255, 0.15)" }}>Get Started</span>
          <h2 style={{ color: "white", fontSize: "clamp(28px,4vw,46px)", marginTop: 10 }}>
            Have a Business Problem We Can Solve?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", maxWidth: 520, margin: "16px auto 36px", lineHeight: 1.8 }}>
            Let's turn your idea, manual process or business challenge into a
            practical, scalable digital solution.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Button as={Link} to="/contact" variant="on-dark" size="lg" id="final-cta-primary">
              Start a Conversation
            </Button>
            <Button
              as="a"
              href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20am%20ready%20to%20start%20a%20project."
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              id="final-cta-wa"
            >
              Chat on WhatsApp
            </Button>
            <Button as={Link} to="/projects" variant="on-dark" size="lg" id="final-cta-secondary">
              View Our Projects
            </Button>
          </div>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13.5, marginTop: 28, letterSpacing: "0.06em" }}>
            Web Development • ERP Software • Business Automation
          </p>
        </div>
      </section>
    </>
  );
}

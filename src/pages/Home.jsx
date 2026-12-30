import {
  ArrowRight, Boxes, Check, CodeXml, Globe, Handshake, Layers, MousePointerClick,
  PanelsTopLeft, Rocket, Search, SlidersHorizontal, TrendingUp, Workflow, X, Zap,
} from "lucide-react";
import Icon from "../components/ui/Icon";
import { Link } from "react-router-dom";
import ContainerScroll from "../components/ContainerScroll";
import ProvablyHero from "../components/ProvablyHero/ProvablyHero";
import Button from "../components/ui/Button";
import ProjectsDealSection from "../components/ProjectsDealSection";
import "./Home.css";

const services = [
  {
    id: "s1",
    service: "website",
    icon: Globe,
    num: "01",
    title: "Website Development",
    description:
      "Professional, responsive websites designed to establish your online presence, build customer trust and help your business grow.",
    features: ["Business Websites", "Corporate Websites", "Responsive Design", "Modern UI/UX", "Performance Optimization"],
    cta: "Explore Website Solutions",
  },
  {
    id: "s2",
    service: "erp",
    icon: Boxes,
    num: "02",
    title: "Custom ERP Software",
    description:
      "Powerful business management systems that bring inventory, sales, billing, purchases, customers and reports together in one place.",
    features: ["Inventory Management", "Sales & Billing", "Purchase Management", "Customer Management", "Business Reports"],
    cta: "Explore ERP Solutions",
  },
  {
    id: "s3",
    service: "automation",
    icon: Workflow,
    num: "03",
    title: "Business Automation",
    description:
      "Replace repetitive manual processes with smart digital workflows that save time, reduce errors and improve business efficiency.",
    features: ["Workflow Automation", "Digital Records", "Automated Reports", "Process Optimization", "Custom Business Tools"],
    cta: "Automate Your Business",
  },
];

const whyCards = [
  { icon: Workflow, num: "01", title: "Built for Your Workflow", text: "Your software should work the way your business works, not force you to change your habits." },
  { icon: MousePointerClick, num: "02", title: "Simple & Easy to Use", text: "Clean, intuitive interfaces designed for everyday business users and staff." },
  { icon: Layers, num: "03", title: "Scalable Architecture", text: "Future-proof digital technology built to grow alongside your expanding operations." },
  { icon: Handshake, num: "04", title: "Long-Term Partnership", text: "Ongoing technical support and continuous enhancements to maximize your ROI." },
];

const beforeItems = ["Manual Paper Records", "Scattered Excel Sheets", "Billing & Calculation Errors", "Repetitive Daily Routine"];
const afterItems  = ["100% Centralized Cloud Data", "Automated Workflows & Invoicing", "Instant Real-Time Reports", "Total Operational Control"];

const steps = [
  { icon: Search, num: "01", title: "Discover", text: "We understand your specific business processes, current pain points and growth goals." },
  { icon: PanelsTopLeft, num: "02", title: "Plan & Design", text: "We wireframe intuitive workflows and define the optimal technical architecture." },
  { icon: CodeXml, num: "03", title: "Develop & Test", text: "We build, test and refine your web or software solution with modern precision." },
  { icon: Rocket, num: "04", title: "Deploy & Support", text: "We launch smoothly and provide full onboarding, training and long-term support." },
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
                  Learn More About Our Mission <Icon icon={ArrowRight} />
                </Button>
              </div>
            </div>
            <div className="intro__highlights">
              {[
                { icon: SlidersHorizontal, title: "Custom Solutions", text: "Software tailored precisely around your existing staff and workflows." },
                { icon: Zap, title: "Modern Technology", text: "Ultra-fast, secure and scalable cloud & desktop digital solutions." },
                { icon: TrendingUp, title: "Business Focused", text: "Proven systems that cut overhead, reduce human error and boost revenue." },
              ].map((h) => (
                <div className="card card--feature" key={h.title}>
                  <Icon icon={h.icon} tile />
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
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
          <div className="services__grid">
            {services.map((s) => (
              <div className="card card--service" key={s.id} id={`service-card-${s.id}`}>
                <div className="card-head">
                  <Icon icon={s.icon} tile />
                  <span className="card-index">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul className="card-list">
                  {s.features.map((f) => (
                    <li key={f}>
                      <Icon icon={Check} /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={"/contact?service=" + s.service} className="card-action">
                  {s.cta} <Icon icon={ArrowRight} />
                </Link>
              </div>
            ))}
          </div>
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
          <div className="card-grid">
            {whyCards.map((c) => (
              <div className="card card--feature" key={c.num} id={`why-card-${c.num}`}>
                <Icon icon={c.icon} tile />
                <div>
                  <span className="card-index">{c.num}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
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
            <div className="card">
              <h3>Before Marwah Tech</h3>
              {beforeItems.map((item) => (
                <div className="before-after__item" key={item}>
                  <Icon icon={X} /> {item}
                </div>
              ))}
            </div>
            <div className="before-after__arrow"><Icon icon={ArrowRight} /></div>
            <div className="card">
              <h3>After Marwah Tech</h3>
              {afterItems.map((item) => (
                <div className="before-after__item" key={item}>
                  <Icon icon={Check} /> {item}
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
              width={1400}
              height={695}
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
      <ProjectsDealSection />

      {/* ===== PROCESS ===== */}
      <section className="section section-alt" id="process">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">How We Work</span>
            <h2>From Idea to Digital Solution</h2>
          </div>
          <div className="card-grid">
            {steps.map((s) => (
              <div className="card card--feature" key={s.num} id={`process-step-${s.num}`}>
                <Icon icon={s.icon} tile />
                <div>
                  <span className="card-index">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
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
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13.5, marginTop: 28, letterSpacing: "0.06em" }}>
            <span>Web Development</span>{" "}<span>ERP Software</span>{" "}<span>Business Automation</span>
          </p>
        </div>
      </section>
    </>
  );
}

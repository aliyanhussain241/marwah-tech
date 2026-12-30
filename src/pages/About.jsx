import {
  Building2, Factory, Feather, Handshake, Lightbulb, PackageCheck, ShieldCheck,
  Store, TrendingUp, Truck, Target, Eye,
} from "lucide-react";
import Icon from "../components/ui/Icon";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Button from "../components/ui/Button";
import "./About.css";

const beliefs = [
  { icon: Feather, title: "Simplicity", text: "Technology should make running your business easier, not more complicated." },
  { icon: ShieldCheck, title: "Engineering Quality", text: "Every website, database and software solution is built with obsessive attention to detail." },
  { icon: Lightbulb, title: "Practical Innovation", text: "We implement modern tech that actually solves day-to-day business bottlenecks." },
  { icon: Handshake, title: "Long-term Partnership", text: "We grow with you, providing ongoing enhancements and reliable technical support." },
];

const clients = [
  { icon: Store, label: "Retail Shops" },
  { icon: PackageCheck, label: "Traders" },
  { icon: Truck, label: "Distributors" },
  { icon: Factory, label: "Manufacturers" },
  { icon: Building2, label: "Offices" },
  { icon: TrendingUp, label: "Growing SMEs" },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="about-hero">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow">About Marwah Tech</span>
          <h1 className="about-hero__title">Technology With a Real Purpose</h1>
          <p className="about-hero__sub">
            Marwah Tech is a software and web development firm dedicated to helping modern businesses
            streamline operations, build digital trust, and automate manual routines.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section" id="our-story">
        <div className="container">
          <div className="about-story">
            <div className="about-story__content">
              <span className="eyebrow">Our Story</span>
              <h2>We Build Technology That Solves Real Everyday Problems</h2>
              <p>
                Businesses shouldn't have to change their entire operational structure just because their
                software isn't flexible enough. Marwah Tech was founded on a simple principle:
                technology should adapt to the business — not the other way around.
              </p>
              <p style={{ marginTop: 16 }}>
                From custom ERPs for traders and distributors to modern corporate websites and automated invoicing systems,
                we deliver practical, reliable digital software built for measurable results.
              </p>
            </div>
            <div className="about-story__cards">
              <div className="card card--feature" id="mission-card">
                  <Icon icon={Target} tile />
                  <div>
                    <h3>Our Mission</h3>
                    <p>
                      To make high-grade digital technology and custom ERP systems accessible and practical for
                      businesses of all sizes across Pakistan and worldwide.
                    </p>
                  </div>
                </div>
              <div className="card card--feature" id="vision-card">
                  <Icon icon={Eye} tile />
                  <div>
                    <h3>Our Vision</h3>
                    <p>
                      To become the most reliable technology partner for businesses looking to
                      modernize, automate operations and operate smarter.
                    </p>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="section section-alt" id="beliefs">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">Our Values</span>
            <h2>What Guides Our Work</h2>
          </div>
          <Reveal className="card-grid">
            {beliefs.map((b) => (
              <div className="card card--feature" key={b.title} id={`belief-${b.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <Icon icon={b.icon} tile />
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="section" id="who-we-serve">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">Who We Serve</span>
            <h2>Built for Businesses Like Yours</h2>
          </div>
          <div className="clients-grid">
            {clients.map((c) => (
              <div className="client-chip card" key={c.label} id={`client-${c.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <Icon icon={c.icon} tile />
                <h3>{c.label}</h3>
              </div>
            ))}
          </div>
          <p className="clients-desc">
            Whether you're managing thousands of inventory items, daily sales registers, employee commissions, or customer routes,
            Marwah Tech can help you transition from paper & spreadsheets to a seamless cloud system.
          </p>
        </div>
      </section>

      {/* About CTA */}
      <section className="section about-cta" id="about-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--cyan)", background: "rgba(0, 194, 255, 0.15)" }}>Let's Connect</span>
          <h2 style={{ color: "white", marginTop: 10 }}>Let's Build the Future of Your Business</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 480, margin: "14px auto 32px" }}>
            Have a workflow challenge, software requirement or website project in mind? We're ready to help.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Button as={Link} to="/contact" variant="on-dark" size="lg" id="about-cta-btn">
              Talk to Marwah Tech
            </Button>
            <Button
              as="a"
              href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

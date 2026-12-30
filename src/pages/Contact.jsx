import { ArrowRight, Check, Mail, MapPin, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import Icon from "../components/ui/Icon";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Button from "../components/ui/Button";
import "./Contact.css";

const services = new Map([
  ["website", "Website Development"],
  ["erp", "Custom ERP Software"],
  ["automation", "Business Workflow Automation"],
]);

const faqs = [
  {
    q: "What services does Marwah Tech provide?",
    a: "We specialize in professional website development, custom ERP software (inventory, billing, POS, order management), and business workflow automation.",
  },
  {
    q: "Can you build custom software tailored specifically to our business requirements?",
    a: "Absolutely! We do not believe in one-size-fits-all software. We study your exact daily operations and engineer the tool around how your team actually works.",
  },
  {
    q: "Do you build websites for small businesses, shops, and traders?",
    a: "Yes! We build sleek, responsive websites and web apps for shops, traders, distributors, manufacturers, service firms, and growing startups.",
  },
  {
    q: "How does the payment and project delivery work?",
    a: <>We work with clear milestones: Discovery & Scope <Icon icon={ArrowRight} /> Prototype / Design Approval <Icon icon={ArrowRight} /> Development & Testing <Icon icon={ArrowRight} /> Final Handover & Staff Training.</>,
  },
  {
    q: "Can we get support after the project is launched?",
    a: "Yes, we provide continuous long-term maintenance, security updates, server monitoring, and technical assistance.",
  },
  {
    q: "How fast can we start?",
    a: "Right away! Send us an inquiry or reach out directly on WhatsApp at +92 306 3005212 for immediate discussion.",
  },
];

export default function Contact() {
  const [params] = useSearchParams();
  const service = services.get(params.get("service")) ?? services.get("website");
  return <ContactContent key={service} initialService={service} />;
}

function ContactContent({ initialService }) {
  const [openFaq, setOpenFaq] = useState(0); // Open first FAQ by default
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    service: initialService,
    message: "",
    website: "", // Honeypot
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const getWhatsAppInquiryUrl = () => {
    const text = `*New Project Inquiry via Marwah Tech Portfolio*%0A%0A*Name:* ${form.name || "N/A"}%0A*Business:* ${form.business || "N/A"}%0A*Service:* ${form.service || "N/A"}%0A*Phone:* ${form.phone || "N/A"}%0A*Email:* ${form.email || "N/A"}%0A%0A*Project Details:*%0A${form.message || "I would like to discuss my requirements."}`;
    return `https://wa.me/923063005212?text=${text}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to send your message right now. Please try WhatsApp below."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err?.message || "Something went wrong while sending. Please reach out via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg("");
    setForm({
      name: "",
      email: "",
      phone: "",
      business: "",
      service: initialService,
      message: "",
      website: "",
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="contact-hero">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow">Get in Touch</span>
          <h1 className="contact-hero__title">Let's Build Something That Works for Your Business</h1>
          <p className="contact-hero__sub">
            Tell us about your business, project or the manual bottlenecks you're trying to eliminate.
            Our team will guide you to the right solution.
          </p>
        </div>
      </section>

      <section className="section" id="contact-main">
        <div className="container">
          <div className="contact-layout">

            {/* Form */}
            <div className="contact-form-wrap card">
              <div className="contact-form__header">
                <h2 className="contact-form__title">Start a Conversation</h2>
                <p className="contact-form__subtitle">
                  Fill in the details below or chat with us instantly on WhatsApp.
                </p>
              </div>

              {submitted ? (
                <div className="contact-success" id="contact-success">
                  <div className="contact-success__icon-wrap">
                    <Icon icon={Check} />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>
                    Thank you, <strong>{form.name}</strong>. We received your inquiry and will reply to <strong>{form.email}</strong> shortly. For an immediate response, you can also chat on WhatsApp.
                  </p>
                  <div className="contact-success__actions">
                    <Button
                      as="a"
                      href={getWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      id="wa-direct-send-inquiry"
                    >
                      <Icon icon={MessageCircle} />
                      Open in WhatsApp (Instant)
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleReset}
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
                  {/* Honeypot field for spam protection */}
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      value={form.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {errorMsg && (
                    <div className="contact-error" role="alert">
                      <p>{errorMsg}</p>
                      <a
                        href={getWhatsAppInquiryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-error__wa"
                      >
                        Send via WhatsApp instead <Icon icon={ArrowRight} />
                      </a>
                    </div>
                  )}

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Muhammad Ali"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+92 3XX XXXXXXX"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="business">Business / Organization Name</label>
                      <input
                        id="business"
                        name="business"
                        type="text"
                        placeholder="e.g. Al-Madina Traders"
                        value={form.business}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">What service do you need?</label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option>Website Development</option>
                      <option>Custom ERP Software</option>
                      <option>Inventory & Stock Management</option>
                      <option>Sales, Billing & POS Software</option>
                      <option>Business Workflow Automation</option>
                      <option>Other Custom Solution</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Tell us about your project or requirements *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Briefly describe what your business does and the software/website features you're looking for..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-form__buttons">
                    <Button
                      type="submit"
                      variant="primary"
                      className="contact-form__submit"
                      id="contact-submit"
                      disabled={submitting}
                    >
                      {submitting ? "Sending..." : <>Send Message <Icon icon={ArrowRight} /></>}
                    </Button>
                    <Button
                      as="a"
                      href={getWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      id="contact-quick-wa"
                    >
                      <Icon icon={MessageCircle} />
                      Quick WhatsApp Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Info Cards & FAQ */}
            <div className="contact-info">
              <h2 className="contact-info__title card-row"><Icon icon={MapPin} tile />Direct Channels</h2>
              <p className="contact-info__sub">
                Prefer to talk directly? Reach out through any of our channels below.
              </p>

              <div className="contact-info__cards">
                <a href="https://wa.me/923063005212" target="_blank" rel="noreferrer" className="card card--feature card--link" id="contact-wa-direct">
                  <Icon icon={MessageCircle} tile />
                  <div>
                    <h3>WhatsApp</h3>
                    <p className="contact-info__value">+92 306 3005212</p>
                  </div>
                </a>

                <a href="tel:+923063005212" className="card card--feature card--link" id="contact-phone">
                  <Icon icon={Phone} tile />
                  <div>
                    <h3>Direct Call</h3>
                    <p className="contact-info__value">+92 306 3005212</p>
                  </div>
                </a>

                <a href="mailto:info@marwahtech.io" className="card card--feature card--link" id="contact-email">
                  <Icon icon={Mail} tile />
                  <div>
                    <h3>Official Email</h3>
                    <p className="contact-info__value">info@marwahtech.io</p>
                  </div>
                </a>
              </div>

              {/* FAQ */}
              <div className="faq card" id="faq-section">
                <h3 className="faq__title">Frequently Asked Questions</h3>
                {faqs.map((f, i) => (
                  <div className={`faq__item ${openFaq === i ? "open" : ""}`} key={i} id={`faq-${i + 1}`}>
                    <button
                      className="faq__question"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                    >
                      <span>{f.q}</span>
                      <Icon icon={openFaq === i ? Minus : Plus} />
                    </button>
                    {openFaq === i && <p className="faq__answer">{f.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section contact-final-cta" id="contact-final-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--cyan)", background: "rgba(0, 194, 255, 0.15)" }}>
            Take the Next Step
          </span>
          <h2 style={{ color: "white", marginTop: 10 }}>Ready to Take Your Business Digital?</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "14px auto 32px" }}>
            Let's turn your business challenges into simple, scalable digital software.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              as="a"
              href="https://wa.me/923063005212?text=Hello%20Marwah%20Tech!%20I%20want%20to%20consult%20about%20a%20project."
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
            >
              Chat on WhatsApp (+92 306 3005212)
            </Button>
            <Button as={Link} to="/projects" variant="on-dark" size="lg">
              Explore Projects
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

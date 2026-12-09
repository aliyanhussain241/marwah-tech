import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import "./Contact.css";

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
    a: "We work with clear milestones: Discovery & Scope → Prototype / Design Approval → Development & Testing → Final Handover & Staff Training.",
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
  const [openFaq, setOpenFaq] = useState(0); // Open first FAQ by default
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    service: "Website Development",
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
      service: "Website Development",
      message: "",
      website: "",
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="contact-hero">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow fade-up">Get in Touch</span>
          <h1 className="contact-hero__title fade-up-1">Let's Build Something That Works for Your Business</h1>
          <p className="contact-hero__sub fade-up-2">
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
                    <span className="contact-success__icon">✓</span>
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
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
                      </svg>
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
                        Send via WhatsApp instead →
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
                      {submitting ? "Sending..." : "Send Message →"}
                    </Button>
                    <Button
                      as="a"
                      href={getWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      id="contact-quick-wa"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
                      </svg>
                      Quick WhatsApp Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Info Cards & FAQ */}
            <div className="contact-info">
              <h2 className="contact-info__title">Direct Channels</h2>
              <p className="contact-info__sub">
                Prefer to talk directly? Reach out through any of our channels below.
              </p>

              <div className="contact-info__cards">
                <a href="https://wa.me/923063005212" target="_blank" rel="noreferrer" className="contact-info__card card" id="contact-wa-direct">
                  <span className="contact-info__icon" style={{ background: "#E6FBF0", color: "#10B981" }}>💬</span>
                  <div>
                    <p className="contact-info__label">WhatsApp</p>
                    <p className="contact-info__value">+92 306 3005212</p>
                  </div>
                </a>

                <a href="tel:+923063005212" className="contact-info__card card" id="contact-phone">
                  <span className="contact-info__icon" style={{ background: "var(--blue-pale)", color: "var(--blue)" }}>📞</span>
                  <div>
                    <p className="contact-info__label">Direct Call</p>
                    <p className="contact-info__value">+92 306 3005212</p>
                  </div>
                </a>

                <a href="mailto:info@marwahtech.io" className="contact-info__card card" id="contact-email">
                  <span className="contact-info__icon" style={{ background: "#F5F3FF", color: "#8B5CF6" }}>✉️</span>
                  <div>
                    <p className="contact-info__label">Official Email</p>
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
                      <span className="faq__arrow">{openFaq === i ? "−" : "+"}</span>
                    </button>
                    {openFaq === i && <p className="faq__answer fade-up">{f.a}</p>}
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

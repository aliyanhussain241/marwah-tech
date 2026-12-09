import React, { useState, useEffect } from "react";
import Button from "./ui/Button";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a subtle invitation tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = "923063005212";
  const defaultMessage = encodeURIComponent(
    "Hello Marwah Tech! 👋 I would like to inquire about website development / custom software for my business."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <aside aria-label="WhatsApp quick chat" className="wa-widget-container">
      {/* Tooltip on initial arrival */}
      {showTooltip && !isOpen && (
        <div className="wa-tooltip fade-up">
          <span>Need quick answers? Chat with us on WhatsApp!</span>
          <Button
            variant="on-dark"
            size="icon"
            className="wa-tooltip__close"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            aria-label="Close tooltip"
          >
            ✕
          </Button>
        </div>
      )}

      {/* Mini Chat Card Popup */}
      {isOpen && (
        <div className="wa-card glass-card fade-up" id="wa-chat-popup">
          <div className="wa-card__header">
            <div className="wa-card__avatar">
              <img src="/logo.webp" alt="Marwah Tech" width={40} height={40} loading="lazy" />
              <span className="wa-card__online-dot" />
            </div>
            <div className="wa-card__header-info">
              <h4>Marwah Tech Support</h4>
              <p>Typically replies within a few minutes</p>
            </div>
            <Button
              variant="on-dark"
              size="icon"
              className="wa-card__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat popup"
            >
              ✕
            </Button>
          </div>

          <div className="wa-card__body">
            <div className="wa-card__bubble">
              <p>
                👋 Assalamu Alaikum! How can we assist your business today?
              </p>
              <span className="wa-card__time">Just now</span>
            </div>
          </div>

          <div className="wa-card__footer">
            <Button
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="sm"
              className="wa-card__send-btn"
              id="wa-direct-start-chat"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
              </svg>
              <span>Start Chat on WhatsApp</span>
            </Button>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <Button
        variant="whatsapp"
        size="icon"
        className={`wa-float-btn ${isOpen ? "wa-float-btn--active" : ""}`}
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        aria-label="Open WhatsApp Chat"
        id="wa-floating-toggle"
      >
        <span className="wa-float-btn__pulse" />
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          className="wa-icon"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.523 3.662 1.432 5.176L2 22l4.981-1.396A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2a8.17 8.17 0 01-4.228-1.173l-.303-.18-2.955.828.825-2.883-.198-.315A8.167 8.167 0 013.8 12c0-4.522 3.678-8.2 8.2-8.2s8.2 3.678 8.2 8.2-3.678 8.2-8.2 8.2z" />
        </svg>
      </Button>
    </aside>
  );
}

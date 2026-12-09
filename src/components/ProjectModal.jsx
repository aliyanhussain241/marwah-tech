import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import ProjectCover from "./ProjectCover";
import "./ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const waInquiryMsg = encodeURIComponent(
    `Hello Marwah Tech! 👋 I am interested in a project similar to "${project.title}" (${project.categoryLabel || project.category || "Custom Solution"}). Could we discuss this?`
  );
  const waUrl = `https://wa.me/923063005212?text=${waInquiryMsg}`;

  return (
    <div
      className="project-modal__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="project-modal__content glass-card fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          variant="secondary"
          size="icon"
          className="project-modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </Button>

        {/* Modal Top / Banner Preview */}
        <div className="project-modal__banner" style={{ background: project.gradient || "linear-gradient(135deg, #071A2F, #1769FF)" }}>
          <ProjectCover
            project={project}
            className="project-modal__img"
            width={1200}
            height={750}
            loading="eager"
          />
        </div>

        {/* Modal Body */}
        <div className="project-modal__body">
          <div className="project-modal__meta">
            <span className="eyebrow" style={{ margin: 0, fontSize: "11px" }}>
              {project.categoryLabel || project.category}
            </span>
            {project.status && (
              <span className={`project-modal__status project-modal__status--${project.status.toLowerCase().replace(/\s+/g, "-")}`}>
                ● {project.status}
              </span>
            )}
          </div>

          <h2 id="modal-project-title" className="project-modal__title">
            {project.title}
          </h2>

          <p className="project-modal__desc">{project.description}</p>

          {/* Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <div className="project-modal__section">
              <h4 className="project-modal__section-title">Technologies & Capabilities</h4>
              <div className="project-modal__tags">
                {project.tech.map((t) => (
                  <span key={t} className="project-modal__tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="project-modal__actions">
            {project.slug && (
              <Button
                as={Link}
                to={`/projects/${project.slug}`}
                onClick={onClose}
                variant="primary"
                size="sm"
              >
                Full Case Study →
              </Button>
            )}

            {project.liveUrl && !project.liveUrl.includes("localhost") && (
              <Button
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                Visit Live Site ↗
              </Button>
            )}

            <Button
              as="a"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="sm"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.353.101.173.449.741.964 1.2 1.002.894 1.341.97 1.531 1.058.19.088.301.073.414-.058.113-.13.483-.563.612-.756.13-.193.26-.162.433-.098.173.064 1.098.518 1.286.612.188.094.314.141.36.219.046.078.046.452-.098.857z" />
              </svg>
              Inquire via WhatsApp
            </Button>

            <Button
              as={Link}
              to="/contact"
              onClick={onClose}
              variant="ghost"
              size="sm"
            >
              Contact Us for Quote
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

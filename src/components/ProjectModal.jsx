import { ArrowRight, CircleCheck, Clock, MessageCircle, X } from "lucide-react";
import Icon from "./ui/Icon";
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
    `Hello Marwah Tech! I am interested in a project similar to "${project.title}" (${project.categoryLabel || project.category || "Custom Solution"}). Could we discuss this?`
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
        className="project-modal__content card"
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
          <Icon icon={X} />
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
                <Icon icon={project.status === "LIVE" ? CircleCheck : Clock} /> {project.status}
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
              <h3 className="project-modal__section-title">Technologies & Capabilities</h3>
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
                Full Case Study <Icon icon={ArrowRight} />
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
                Visit Live Site <Icon icon={ArrowRight} />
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
              <Icon icon={MessageCircle} />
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

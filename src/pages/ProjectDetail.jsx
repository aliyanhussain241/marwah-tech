import { ArrowLeft, ArrowRight, Check, CircleCheck, Clock, PanelsTopLeft } from "lucide-react";
import Icon from "../components/ui/Icon";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectCover from "../components/ProjectCover";
import Button from "../components/ui/Button";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) {
    return (
      <section className="section detail-not-found">
        <div className="container detail-not-found__inner">
          <span className="eyebrow">Project Not Found</span>
          <h1>We couldn't find that project</h1>
          <p>
            The project you're looking for may have been moved or does not exist.
          </p>
          <div className="detail-not-found__actions">
            <Button as={Link} to="/projects" variant="primary">
              Browse All Projects
            </Button>
            <Button as={Link} to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const waUrl = `https://wa.me/923063005212?text=${encodeURIComponent(
    `Hello Marwah Tech! I saw "${project.title}" and would like to discuss a similar project.`
  )}`;

  return (
    <section className="section project-detail">
      <div className="container">
        <Link to="/projects" className="back-link">
          <Icon icon={ArrowLeft} /> All Projects
        </Link>

        <div className="detail-head">
          <div className="detail-meta">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              {project.categoryLabel || project.category}
            </span>
            {project.status && (
              <span
                className={`detail-status detail-status--${project.status
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                <Icon icon={project.status === "LIVE" ? CircleCheck : Clock} />
                {project.status}
              </span>
            )}
            {project.version && <span className="detail-pill">{project.version}</span>}
            {project.year && <span className="detail-pill">{project.year}</span>}
          </div>
          <h1 className="detail-title">{project.title}</h1>
          {project.tagline && <p className="detail-tagline">{project.tagline}</p>}
        </div>

        <div className="detail-preview card">
          <div className="detail-browser-bar">
            <Icon icon={PanelsTopLeft} />
            <span className="detail-browser-url">
              {project.liveUrl || `marwahtech.com/projects/${project.slug}`}
            </span>
          </div>
          <div className="detail-media-wrap">
            <ProjectCover
              project={project}
              className="detail-media-img"
              width={1200}
              height={750}
              loading="eager"
            />
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-description">
            <h2 className="detail-heading">Project Overview</h2>
            <p>{project.description}</p>

            <div className="detail-cta-box card">
              <h3>Want something similar for your business?</h3>
              <p>
                We tailor every website, ERP, and automation workflow around your exact operations.
              </p>
              <div className="detail-cta-actions">
                <Button as={Link} to="/contact" variant="primary">
                  Start a Similar Project
                </Button>
                <Button
                  as="a"
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                >
                  Discuss on WhatsApp
                </Button>
              </div>
            </div>
          </div>

          <aside className="detail-sidebar card">
            <h3 className="detail-heading-sm">Technologies & Capabilities</h3>
            <ul className="stack-list">
              {project.tech.map((item) => (
                <li key={item}><Icon icon={Check} /> {item}</li>
              ))}
            </ul>
            {project.liveUrl && (
              <Button
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="detail-live-link"
              >
                Visit Live Site <Icon icon={ArrowRight} />
              </Button>
            )}
          </aside>
        </div>

        <nav className="detail-pagination" aria-label="Project navigation">
          <Link to={`/projects/${prevProject.slug}`} className="detail-page-card card card--link">
            <span className="detail-page-card__dir"><Icon icon={ArrowLeft} /> Previous Project</span>
            <h3>{prevProject.title}</h3>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="detail-page-card detail-page-card--next card card--link"
          >
            <span className="detail-page-card__dir">Next Project <Icon icon={ArrowRight} /></span>
            <h3>{nextProject.title}</h3>
          </Link>
        </nav>
      </div>
    </section>
  );
}

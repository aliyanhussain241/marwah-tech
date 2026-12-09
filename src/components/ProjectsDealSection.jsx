import { useMemo } from "react";
import { Link } from "react-router-dom";
import CardDeal from "./CardDeal";
import ProjectCover from "./ProjectCover";
import Button from "./ui/Button";
import { projects } from "../data/projects";

function ProjectCardFace({ project, isDuplicate = false }) {
  const isInProgress = project.status === "IN PROGRESS";

  return (
    <div className="cd-face-card">
      <div className="cd-face-card__media">
        <ProjectCover
          project={project}
          className="cd-face-card__img"
          width={800}
          height={500}
          loading="lazy"
          alt={isDuplicate ? "" : project.title}
        />
      </div>
      <div className="cd-face-card__body">
        <div className="cd-face-card__meta">
          <span className="cd-face-card__cat">
            {project.categoryLabel || project.category}
          </span>
          {project.status && (
            <span className="cd-face-card__status">
              <i
                className={`cd-face-card__dot ${
                  isInProgress ? "cd-face-card__dot--progress" : ""
                }`.trim()}
              />
              {project.status}
            </span>
          )}
        </div>
        <h3 className="cd-face-card__title">{project.title}</h3>
        <p className="cd-face-card__desc">
          {project.shortDesc || project.description}
        </p>
      </div>
    </div>
  );
}

export default function ProjectsDealSection() {
  const cards = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const chosen = (featured.length >= 6 ? featured : projects).slice(0, 6);

    return chosen.map((project) => ({
      slug: project.slug,
      label: `${project.title} — ${project.categoryLabel || project.category}`,
      content: <ProjectCardFace project={project} isDuplicate={false} />,
      duplicateContent: <ProjectCardFace project={project} isDuplicate />,
    }));
  }, []);

  return (
    <div id="projects-preview">
      <CardDeal
        cards={cards}
        columns={3}
        aspect={0.85}
        radius={20}
        length={3.2}
        tint="#1769FF"
        tintInk="#ffffff"
        curl={100}
      >
        <div className="cd-hero-copy">
          <h2 className="cd-hero-copy__title">Software We&apos;ve Shipped.</h2>
          <p className="cd-hero-copy__sub">Scroll to Explore Our Work.</p>
        </div>
      </CardDeal>

      <div className="cd-outro">
        <div className="container">
          <div className="cd-outro__actions">
            <Button
              as={Link}
              to="/projects"
              variant="primary"
              size="lg"
              id="view-all-projects-cta"
            >
              View All Projects
            </Button>
          </div>

          <div className="cd-outro__closing">
            <h3>Have a project in mind?</h3>
            <Button as={Link} to="/contact" variant="secondary" size="md">
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

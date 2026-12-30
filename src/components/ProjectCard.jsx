import { ArrowRight, CircleCheck, Clock } from "lucide-react";
import Icon from "./ui/Icon";
import { Link } from "react-router-dom";
import "./ProjectCard.css";


export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card card--link">
      <div className="project-card-image">
        {project.liveUrl ? (
          <div className="project-card-iframe-wrap">
            <iframe
              src={project.liveUrl}
              title={project.name}
              scrolling="no"
              tabIndex="-1"
            />
          </div>
        ) : (
          <div className="project-card-no-preview">
            <span className="mono">No preview available</span>
          </div>
        )}
        <div className="project-card-image-overlay" />
      </div>
      <div className="project-card-body">
        <div className="project-card-meta mono">
          <span>{project.version}</span>
          <span className="project-card-status">
            <Icon icon={project.status === "LIVE" ? CircleCheck : Clock} />
            {project.status}
          </span>
        </div>
        <h3 className="project-card-name">{project.name}</h3>
        <p className="project-card-tagline">{project.tagline}</p>
        <span className="project-card-arrow"><Icon icon={ArrowRight} /></span>
      </div>
    </Link>
  );
}

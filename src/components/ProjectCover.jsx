import { useEffect, useState } from "react";
import "./ProjectCover.css";

function getInitials(title = "") {
  const words = title
    .replace(/[^\w\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "MT";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function ProjectCover({
  project,
  className = "",
  width = 1200,
  height = 750,
  loading = "lazy",
  alt,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.image]);

  if (project?.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={alt !== undefined ? alt : project.title}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        onError={() => setImgFailed(true)}
      />
    );
  }

  const initials = getInitials(project?.title);

  return (
    <div
      className="project-cover-fallback"
      style={{
        background:
          project?.gradient || "linear-gradient(135deg, #071A2F, #1769FF)",
      }}
      role={alt === "" ? undefined : "img"}
      aria-hidden={alt === "" || undefined}
      aria-label={alt === "" ? undefined : project?.title || "Project"}
    >
      <div className="project-cover-fallback__monogram">{initials}</div>
      {(project?.categoryLabel || project?.category) && (
        <span className="project-cover-fallback__label">
          {project.categoryLabel || project.category}
        </span>
      )}
    </div>
  );
}

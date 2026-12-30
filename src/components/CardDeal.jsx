import { Link } from "react-router-dom";
import ProjectCover from "./ProjectCover";
import useDesktopMotion from "./useDesktopMotion";
import "./CardDeal.css";

const STRIPS = 6;

export default function CardDeal({ cards }) {
  const desktop = useDesktopMotion();
  const animated = desktop && CSS.supports("animation-timeline: view()");
  return (
    <section className={animated ? "cd-section cd-deal" : "cd-section"}>
      <div className="cd-panel container">
        <h2>Software we’ve shipped</h2>
        <div className="cd-grid">
          {cards.map((project, index) => (
            <Link key={project.slug} className="cd-card" to={"/projects/" + project.slug}
              style={{ "--start": index * 12 + "%" }}>
              <div className="cd-media">
                {animated && project.image ? Array.from({ length: STRIPS }, (_, strip) => (
                  <span key={strip} className="cd-strip" aria-hidden="true" style={{
                    backgroundImage: "url(" + project.image + ")",
                    backgroundPositionX: strip * 100 / (STRIPS - 1) + "%",
                    "--bend": (strip - 2.5) * 5 + "deg",
                  }} />
                )) : <ProjectCover project={project} width={1400} height={695} alt="" />}
              </div>
              <div className="cd-face-card">
                <span>{project.categoryLabel}</span>
                <h3>{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

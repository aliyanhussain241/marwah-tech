import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCover from "./ProjectCover";
import "./CaseStackScroll.css";

export default function CaseStackScroll({ cards }) {
  const wrapper = useRef(null);
  const [front, setFront] = useState(0);
  const [focused, setFocused] = useState(null);
  const shown = focused ?? front;

  useEffect(() => {
    const element = wrapper.current;
    function sync() {
      const rect = element.getBoundingClientRect();
      const panel = element.firstElementChild;
      const distance = Math.max(1, rect.height - panel.offsetHeight);
      const progress = (panel.getBoundingClientRect().top - rect.top) / distance;
      setFront(Math.round(Math.min(1, Math.max(0, progress)) * (cards.length - 1)));
    }
    const observer = new ResizeObserver(sync);
    observer.observe(element);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [cards.length]);

  return (
    <section ref={wrapper} className="cs-scroll-wrapper" aria-label="Project stack"
      style={{ "--travel": (cards.length - 1) * 12 + "svh" }}>
      <div className="case-panel container">
        <div className="case-index">
          {cards.map((project, index) => {
            const depth = (index - shown + cards.length) % cards.length;
            return (
              <Link key={project.slug} className="case-link" to={"/projects/" + project.slug}
                data-front={depth === 0}
                onFocus={event => { if (event.target.matches(":focus-visible")) setFocused(index); }}
                onBlur={() => setFocused(null)}>
                <span className="case-number">{String(index + 1).padStart(2, "0")}</span>
                {project.title}
                {depth < 3 && (
                  <span className="case-preview" aria-hidden="true"
                    style={{ "--depth": depth, zIndex: 3 - depth }}>
                    <span className="case-image">
                      <ProjectCover project={project} alt="" loading="eager" />
                    </span>
                    <span className="case-caption">{project.categoryLabel} · {index + 1} of {cards.length}</span>
                    <strong>{project.title} ↗</strong>
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

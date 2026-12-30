import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CaseStackScroll from "../components/CaseStackScroll";
import ProjectCover from "../components/ProjectCover";
import Button from "../components/ui/Button";
import useDesktopMotion from "../components/useDesktopMotion";
import { projects } from "../data/projects";
import "./Projects.css";

const filters = ["All", ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const category = params.get("cat");
  const active = filters.includes(category) ? category : "All";
  const results = active === "All" ? projects : projects.filter(p => p.category === active);
  const desktop = useDesktopMotion();
  const [choice, setChoice] = useState(null);
  const view = choice?.desktop === desktop && choice.category === active
    ? choice.view : desktop && active === "All" ? "Stack" : "Grid";

  function selectCategory(name) {
    const next = new URLSearchParams(params);
    if (name === "All") next.delete("cat");
    else next.set("cat", name);
    setChoice(null);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <>
      <section className="projects-header">
        <div className="container projects-header__inner">
          <span className="eyebrow">Our Work</span>
          <h1 className="projects-header__title">Projects &amp; Case Studies</h1>
          <p className="projects-header__sub">Websites, custom ERP and business automation systems.</p>
          <div className="projects-filters" role="group" aria-label="Filter projects by category">
            {filters.map(name => (
              <Button key={name} variant="chip" aria-pressed={name === active}
                onClick={() => selectCategory(name)}>{name}</Button>
            ))}
          </div>
        </div>
      </section>
      <div className="container projects-toolbar">
        <p role="status" aria-atomic="true">
          {results.length} {results.length === 1 ? "project" : "projects"} <span className="projects-category">{active}</span>
        </p>
        <div role="group" aria-label="Project view">
          {["Stack", "Grid"].map(name => (
            <Button key={name} variant="chip" aria-pressed={view === name}
              onClick={() => setChoice({ view: name, desktop, category: active })}>{name}</Button>
          ))}
        </div>
      </div>
      <div data-project-view={view}>
        {view === "Stack" && desktop ? (
          <CaseStackScroll key={active} cards={results} />
        ) : (
          <div className={"container projects-list projects-list--" + view}>
            {results.map(project => (
              <Link key={project.slug} className="card card--link projects-link" to={"/projects/" + project.slug}>
                <div className="projects-image"><ProjectCover project={project} width={1400} height={695} alt="" /></div>
                <div className="projects-label">
                  <span>{project.categoryLabel}</span>
                  <h3>{project.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

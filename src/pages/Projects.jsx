import { useMemo, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CaseStackScroll from "../components/CaseStackScroll";
import Button from "../components/ui/Button";
import { projects } from "../data/projects";
import "./Projects.css";

export default function Projects() {
  const navigate = useNavigate();
  const stackWrapRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...categories];
  }, []);

  const urlCat = searchParams.get("cat");
  const active = filters.includes(urlCat) ? urlCat : "All";

  const filtered = useMemo(() => {
    return active === "All"
      ? projects
      : projects.filter((p) => p.category === active);
  }, [active]);

  const stackCards = useMemo(() => {
    return filtered.map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.categoryLabel || p.category,
      project: p,
    }));
  }, [filtered]);

  const handleSelectCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("cat");
    } else {
      next.set("cat", cat);
    }
    setSearchParams(next, { replace: true });

    if (stackWrapRef.current) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const navH =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--nav-h")
        ) || 64;
      const top =
        stackWrapRef.current.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      {/* Compact Header & Category Chips */}
      <section className="projects-header">
        <div className="container projects-header__inner">
          <span className="eyebrow">Our Work</span>
          <h1 className="projects-header__title">Projects &amp; Case Studies</h1>
          <p className="projects-header__sub">
            Scroll through our websites, custom ERPs, and business automation systems.
          </p>

          <div
            className="projects-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((f) => (
              <Button
                key={f}
                type="button"
                variant="chip"
                id={`filter-${f.replace(/\s+/g, "-").toLowerCase()}`}
                className="projects-filter-btn"
                onClick={() => handleSelectCategory(f)}
                aria-pressed={active === f}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Stack Browser or Empty State */}
      <div ref={stackWrapRef} id="projects-stack">
        {stackCards.length === 0 ? (
          <section className="section">
            <div className="container">
              <div className="projects-empty card">
                <h2>No projects in this category</h2>
                <p>Select another category or view all projects.</p>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => handleSelectCategory("All")}
                >
                  Show All Projects
                </Button>
              </div>
            </div>
          </section>
        ) : (
          <CaseStackScroll
            key={active}
            cards={stackCards}
            tagline={[
              "Software, websites and automation.",
              "Built for your business.",
            ]}
            ctaLabel="Start Your Project"
            ctaHref="/contact"
            countLabel={stackCards.length === 1 ? "project" : "projects"}
            cursorLabel="View project"
            onSelect={(card) => navigate(`/projects/${card.slug}`)}
          />
        )}
      </div>
    </>
  );
}

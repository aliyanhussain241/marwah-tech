import { ArrowRight } from "lucide-react";
import Icon from "../ui/Icon";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import Button from "../ui/Button";
import ProjectCover from "../ProjectCover";
import { BuiltForIcon } from "./HeroIcons";
import "./ProvablyHero.css";

const cards = projects.filter(p => p.status === "LIVE").slice(0, 3);
const sectors = [
  ["retail", "Retail Shops"], ["traders", "Traders"],
  ["manufacturers", "Manufacturers"], ["offices", "Offices"],
];

function ProjectStack() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const dragged = useRef(false);
  const project = cards[index];
  const advance = step => setIndex(i => (i + step + cards.length) % cards.length);

  function onKeyDown(event) {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    advance(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <div className="pv-stack" onKeyDown={onKeyDown}>
      <Link className="pv-project" to={"/projects/" + project.slug}
        draggable={false} aria-keyshortcuts="ArrowLeft ArrowRight"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (!event.isPrimary || start.current === null) return;
          const delta = event.clientX - start.current;
          start.current = null;
          if (Math.abs(delta) > 42) {
            dragged.current = true;
            advance(delta < 0 ? 1 : -1);
          }
        }}
        onClick={event => {
          if (event.detail && dragged.current) event.preventDefault();
          dragged.current = false;
        }}>
        <ProjectCover project={project} width={1400} height={695} alt="" loading="eager" />
        <span aria-live="polite" aria-atomic="true">
          <small>{project.categoryLabel}</small>
          <strong>{project.title}</strong>
        </span>
      </Link>
      <Button variant="secondary" size="icon" aria-label="Next project" onClick={() => advance(1)}><Icon icon={ArrowRight} /></Button>
    </div>
  );
}

export default function ProvablyHero() {
  return (
    <section id="hero" className="pv-hero" aria-labelledby="pv-hero-title">
      <div className="pv-stage">
        <div className="pv-copy">
          <span className="eyebrow">Digital solutions for modern businesses</span>
          <h1 id="pv-hero-title">We take your business online.</h1>
          <p>We build websites, custom ERP software and automation for Pakistani businesses, from online orders to inventory and billing.</p>
          <div className="pv-actions">
            <Button as={Link} to="/contact" size="lg" id="hero-cta-primary">Start Your Project</Button>
            <Button as={Link} to="/projects" variant="secondary" size="lg" id="hero-cta-secondary">Explore Our Projects</Button>
          </div>
        </div>
        <div className="pv-stats"><strong>{projects.length}</strong>Portfolio projects</div>
        <ProjectStack />
      </div>
      <ul className="pv-sectors">
        {sectors.map(([kind, label]) => (
          <li key={kind}><BuiltForIcon kind={kind} />{label}</li>
        ))}
      </ul>
    </section>
  );
}

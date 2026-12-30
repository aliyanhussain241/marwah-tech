import { Link } from "react-router-dom";
import CardDeal from "./CardDeal";
import Button from "./ui/Button";
import { projects } from "../data/projects";

const live = projects.filter(project => project.status === "LIVE").slice(0, 4);

export default function ProjectsDealSection() {
  return (
    <div id="projects-preview">
      <CardDeal cards={live} />
      <div className="cd-outro">
        <Button as={Link} to="/projects" id="view-all-projects-cta">View All Projects</Button>
        <Button as={Link} to="/contact" variant="secondary">Start Your Project</Button>
      </div>
    </div>
  );
}

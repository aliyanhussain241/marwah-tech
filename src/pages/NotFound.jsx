import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="not-found section">
      <div className="container not-found__inner">
        <span className="eyebrow">404 — Page Not Found</span>
        <h1 className="not-found__code">404</h1>
        <h2 className="not-found__title">We couldn&apos;t find that page</h2>
        <p className="not-found__desc">
          The page you&apos;re looking for may have been moved, renamed, or does not exist.
        </p>
        <div className="not-found__actions">
          <Button as={Link} to="/" variant="primary">
            Back to Home
          </Button>
          <Button as={Link} to="/projects" variant="secondary">
            Explore Projects
          </Button>
          <Button as={Link} to="/contact" variant="ghost">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}

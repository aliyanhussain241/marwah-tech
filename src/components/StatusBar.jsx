import { projects } from "../data/projects";
import "./StatusBar.css";

const liveCount = projects.filter((p) => p.status === "LIVE").length;

export default function StatusBar() {
  return (
    <div className="status-bar mono" role="status" aria-label="Build status">
      <span className="status-dot" aria-hidden="true" />
      <span>{liveCount} products shipped</span>
      <span className="status-sep">·</span>
      <span>building since 2024</span>
    </div>
  );
}

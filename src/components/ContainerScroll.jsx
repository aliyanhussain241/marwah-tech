import { useEffect, useRef } from "react";
import "./ContainerScroll.css";

export default function ContainerScroll({ titleComponent, children }) {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = containerRef.current;
    const header = headerRef.current;
    const card = cardRef.current;
    if (!container || !header || !card) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    const applyStatic = () => {
      header.style.transform = "translate3d(0, 0, 0)";
      card.style.transform = "perspective(1000px) rotateX(0deg) scale(1)";
    };

    if (reducedMotionMq.matches) {
      applyStatic();
      return;
    }

    let rafId = 0;

    const updateTransforms = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh;
      const raw = (vh - rect.top) / total;
      const progress = Math.min(1, Math.max(0, raw * 1.35));

      const isMobile = mobileMq.matches;
      const rotate = 20 * (1 - progress);
      const scale = isMobile
        ? 0.7 + 0.2 * progress
        : 1.05 - 0.05 * progress;
      const translate = (isMobile ? -40 : -100) * progress;

      header.style.transform = `translate3d(0, ${translate.toFixed(2)}px, 0)`;
      card.style.transform = `perspective(1000px) rotateX(${rotate.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateTransforms);
    };

    const handleMotionChange = () => {
      if (reducedMotionMq.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        window.removeEventListener("scroll", scheduleUpdate);
        applyStatic();
      } else {
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        scheduleUpdate();
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    mobileMq.addEventListener("change", scheduleUpdate);
    reducedMotionMq.addEventListener("change", handleMotionChange);
    updateTransforms();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      mobileMq.removeEventListener("change", scheduleUpdate);
      reducedMotionMq.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div ref={containerRef} className="cs-outer">
      <div className="cs-stage">
        <div ref={headerRef} className="cs-header">
          {titleComponent}
        </div>
        <div ref={cardRef} className="cs-card">
          <div className="cs-screen">{children}</div>
        </div>
      </div>
    </div>
  );
}

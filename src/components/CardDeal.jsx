import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CardDeal.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SEG = 12;
const HALF = SEG / 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

function Face({ card, isPlain = false }) {
  const plainNode = isPlain
    ? card.content
    : card.duplicateContent || card.content;
  const filledNode = card.duplicateContent || card.content;

  return (
    <>
      <div className="cd-inset">{plainNode}</div>
      <div className="cd-inset cd-face-filled" aria-hidden="true">
        {filledNode}
      </div>
      <span className="cd-shade cd-shade--face" aria-hidden="true" />
      <span className="cd-shade cd-shade--edge-r" aria-hidden="true" />
      <span className="cd-shade cd-shade--edge-l" aria-hidden="true" />
    </>
  );
}

function Strip({ card, side, k }) {
  const a = side > 0 ? 0.5 + k / SEG : 0.5 - (k + 1) / SEG;
  const b = 1 - a - 1 / SEG;
  const pct = (v) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  const turn =
    side > 0
      ? `rotateY(calc(var(--r) * ${k === 0 ? 0.5 : 1}deg))`
      : `rotateY(calc(var(--l) * ${k === 0 ? -0.5 : -1}deg))`;

  return (
    <div
      className="cd-strip"
      style={{
        width: k === 0 ? `${100 / SEG}%` : "100%",
        ...(side > 0
          ? { left: k === 0 ? "50%" : "100%", transformOrigin: "0 50%" }
          : { right: k === 0 ? "50%" : "100%", transformOrigin: "100% 50%" }),
        transform: turn,
      }}
    >
      <div
        className="cd-strip-slice"
        style={{
          left: `${(-a * SEG * 100).toFixed(3)}%`,
          width: `${SEG * 100}%`,
          clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})`,
        }}
      >
        <Face card={card} isPlain={false} />
      </div>
      {k + 1 < HALF && (
        <div className="cd-inset cd-preserve-3d">
          <Strip card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

export default function CardDeal({
  cards,
  columns = 3,
  aspect = 0.85,
  radius = 20,
  length = 3.2,
  tint = "#1769FF",
  tintInk = "#ffffff",
  curl = 100,
  headroom = 0.16,
  footroom = 0.12,
  children,
  className = "",
}) {
  const dealCards = cards.slice(0, 6);
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const settingsRef = useRef({
    columns,
    aspect,
    length,
    curl,
    headroom,
    footroom,
  });

  useEffect(() => {
    settingsRef.current = {
      columns,
      aspect,
      length,
      curl,
      headroom,
      footroom,
    };
  });

  useEffect(() => {
    const sec = sectionRef.current;
    const pane = panelRef.current;
    if (!sec || !pane) return;

    const els = [...pane.querySelectorAll("[data-card]")];
    const light = pane.querySelector("[data-light]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;

    let raf = 0;
    let refreshTimer = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid = [];
    let overflow = 0;
    let side = [];
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };

    const scheduleScrollTriggerRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const s = settingsRef.current;
      const phone = W < 640;
      const cols = phone ? 1 : Math.min(s.columns, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.9, 1100);
      const availH = H * (1 - s.headroom - s.footroom);
      const w = phone
        ? Math.min(availW, 420)
        : Math.min(
            (availW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / s.aspect
          );

      size = { w, h: w * s.aspect };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * s.headroom + Math.max(0, (availH - totalH) / 2) - H / 2;

      side = els.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1
      );
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };

      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });

      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${s.length} * 100svh + ${Math.round(overflow * 1.6)}px)`;
      scheduleScrollTriggerRefresh();
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curl: currentCurl } = settingsRef.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 1
        : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      pane.style.setProperty("--p", P.toFixed(4));

      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp(
        (P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8))
      );
      const pan = overflow * smooth(pt);
      pane.style.setProperty("--pan", pan.toFixed(1));

      let landed = 0;
      els.forEach((el, i) => {
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const from = {
          x: g.x + s * W * 0.2,
          y: H / 2 + size.h * 0.75 + H * 0.08,
        };
        const via = { x: g.x + s * W * 0.03, y: g.y + H * 0.3 };
        const x = u * u * from.x + 2 * u * e * via.x + e * e * g.x;
        const y = u * u * from.y + 2 * u * e * via.y + e * e * g.y;
        const z = Math.sin(Math.PI * t) * 140;

        const v = (1 - t) ** 1.5;
        const rx = 28 * v;
        const ry = -s * 62 * v ** 1.3;
        const rz = -s * 58 * v ** 1.2;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2
        )}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.visibility = t <= 0 ? "hidden" : "visible";

        const bend = reduced ? 0 : currentCurl * (1 - t) ** 1.2;
        const inner = bend / HALF;
        const outer = (bend * 0.08) / HALF;
        const flat = bend < 0.25;

        const stripsEl = el.children[0];
        const flatEl = el.children[1];
        if (stripsEl) stripsEl.style.visibility = flat ? "hidden" : "";
        if (flatEl) flatEl.style.visibility = flat ? "" : "hidden";

        const isLanded = flat && t >= 0.96;
        el.dataset.landed = isLanded ? "true" : "false";
        el.style.pointerEvents = isLanded ? "auto" : "none";
        el.style.cursor = isLanded ? "pointer" : "default";
        el.classList.toggle("cd-card--landed", isLanded);

        el.style.setProperty("--r", (s < 0 ? inner : outer).toFixed(3));
        el.style.setProperty("--l", (s < 0 ? outer : inner).toFixed(3));

        const face =
          Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        el.style.setProperty("--sh", (0.35 * (1 - face * face)).toFixed(3));

        const edge = Math.min(0.32, bend / 320).toFixed(3);
        el.style.setProperty("--edge-r", s < 0 ? edge : "0");
        el.style.setProperty("--edge-l", s < 0 ? "0" : edge);

        el.style.setProperty(
          "--fill",
          (reduced
            ? 0
            : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)))
          ).toFixed(3)
        );
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });

      pane.style.setProperty("--form", landed.toFixed(3));

      const k = 1 - Math.exp(-dt * 6);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      if (light) {
        light.style.setProperty("--gx", `${(W / 2 + glow.x).toFixed(1)}px`);
        light.style.setProperty("--gy", `${(H / 2 + glow.y).toFixed(1)}px`);
      }

      const moving =
        Math.abs(target - P) > 1e-4 ||
        Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) {
        raf = window.requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = window.requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "100px" }
    );
    io.observe(sec);
    window.addEventListener("scroll", wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };

    onLeave();
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(refreshTimer);
      io.disconnect();
      window.removeEventListener("scroll", wake);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [dealCards.length]);

  return (
    <section
      ref={sectionRef}
      className={`cd-section ${className}`.trim()}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panelRef}
        className="cd-panel"
        style={{
          "--tint": tint,
          "--tint-ink": tintInk,
          "--shade": "#04101f",
          "--radius": `${radius}px`,
          "--p": 0,
          "--form": 0,
          "--pan": 0,
        }}
      >
        {children}

        {/* Ambient pointer-following light behind the grid */}
        <div data-light="" className="cd-light" aria-hidden="true" />

        {/* Dealt 3D Card Stack */}
        <div className="cd-stack">
          {dealCards.map((card, i) => (
            <div
              key={card.slug || i}
              data-card=""
              className="cd-card"
              style={{ visibility: "hidden" }}
              onClick={(e) => {
                if (e.currentTarget.dataset.landed === "true" && card.slug) {
                  navigate(`/projects/${card.slug}`);
                }
              }}
            >
              <div
                data-strips=""
                className="cd-inset cd-preserve-3d"
                aria-hidden="true"
              >
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div data-flat="" className="cd-flat">
                <Face card={card} isPlain />
              </div>
            </div>
          ))}
        </div>

        {/* Accessible keyboard links (visually hidden until focused) */}
        <nav className="cd-sr-nav" aria-label="Featured projects">
          {dealCards.map((card) => (
            <Link
              key={card.slug}
              to={`/projects/${card.slug}`}
              className="cd-sr-link"
            >
              {card.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCover from "./ProjectCover";
import Button from "./ui/Button";
import "./CaseStackScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FACE_W = 1280;
const FACE_H = 800;
const FALL = 1.6;

export function slotOf(k, roll, n) {
  if (n <= 1) return 0;
  const fall = n === 2 ? 0.6 : FALL;
  return ((((k - roll + fall) % n) + n) % n) - fall;
}

export function cardPose(k, roll, hover, lift, n) {
  const s = slotOf(k, roll, n);
  let y;
  let z;
  let rot;

  if (s >= 0) {
    y = -s * 0.15 - s * s * 0.003;
    z = -s * 0.15;
    rot = Math.min(s, 1) * 13;
  } else {
    y = -s * 0.75;
    z = -s * 0.04;
    rot = 0;
  }

  if (hover >= 0 && lift > 0) {
    if (k === hover) {
      rot *= 1 - lift;
      y -= lift * 0.1;
      z += lift * 0.08;
    } else if (s < slotOf(hover, roll, n)) {
      y += lift * 0.62;
    } else {
      y -= lift * 0.05;
    }
  }

  let opacity = 1;
  if (n <= 2) {
    opacity = s < -0.5 ? 0 : 1;
  } else {
    const back = Math.min(13, n - FALL);
    opacity =
      s < -1
        ? Math.max(0, (s + FALL) / 0.6)
        : s > back - 1.5
        ? Math.max(0, (back - s) / 1.5)
        : 1;
  }

  return { y, z, rot, opacity, slot: s };
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CaseStackScroll({
  cards,
  tagline = ["Software, websites and automation.", "Built for your business."],
  ctaLabel = "Start Your Project",
  ctaHref = "/contact",
  countLabel = "projects",
  cursorLabel = "View project",
  onSelect,
  className = "",
}) {
  const wrapperRef = useRef(null);
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const cursorRef = useRef(null);
  const state = useRef({
    roll: 0,
    target: 0,
    hover: -1,
    lifts: [],
    ch: 300,
    cw: 480,
    front: 0,
  });
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(-1);
  const n = cards.length;

  useIsoLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const root = rootRef.current;
    if (!wrapper || !root || n === 0) return;

    const st = state.current;
    st.roll = 0;
    st.target = 0;
    st.hover = -1;
    st.front = 0;
    st.lifts = cards.map(() => 0);
    setFront(0);
    setHover(-1);

    const size = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      const narrow = w < 720;
      st.cw = Math.min(
        narrow ? w * 0.84 : w * 0.46,
        (h * 0.62 * FACE_W) / FACE_H
      );
      st.ch = (st.cw * FACE_H) / FACE_W;
      root.style.setProperty("--cs-cw", `${st.cw}px`);
      root.style.setProperty("--cs-ch", `${st.ch}px`);
      root.style.setProperty("--cs-k", String(st.cw / FACE_W));
    };

    const syncScrollTarget = () => {
      if (n <= 1) {
        st.target = 0;
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const navH = parseFloat(getComputedStyle(root).top) || 64;
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, (navH - rect.top) / scrollable));
      st.target = Math.round(p * (n - 1));
    };

    const place = () => {
      for (let k = 0; k < n; k++) {
        const el = cardRefs.current[k];
        if (!el) continue;
        const p = cardPose(
          k,
          st.roll,
          st.hover,
          st.hover >= 0 ? st.lifts[st.hover] : 0,
          n
        );
        el.style.transform = `translate3d(-50%,${(p.y * st.ch).toFixed(
          2
        )}px,${(p.z * st.ch).toFixed(2)}px) rotateX(${(-p.rot).toFixed(
          2
        )}deg)`;
        el.style.opacity = p.opacity.toFixed(3);
        el.style.zIndex = String(Math.round(1000 - p.slot * 10));
        el.style.visibility = p.opacity <= 0 ? "hidden" : "visible";
        el.style.setProperty(
          "--cs-shade",
          Math.min(0.22, Math.max(0, (p.slot - 3) * 0.025)).toFixed(3)
        );
      }
    };

    const tick = () => {
      syncScrollTarget();
      const isReduced = reduced();
      const ease = isReduced ? 1 : 0.085;
      st.roll += (st.target - st.roll) * ease;
      if (Math.abs(st.target - st.roll) < 0.0005) st.roll = st.target;

      for (let k = 0; k < n; k++) {
        const goal = k === st.hover ? 1 : 0;
        st.lifts[k] += (goal - st.lifts[k]) * (isReduced ? 1 : 0.12);
      }

      const f = ((Math.round(st.roll) % n) + n) % n;
      if (f !== st.front) {
        st.front = f;
        setFront(f);
      }
      place();
    };

    size();
    syncScrollTarget();
    st.roll = st.target;
    place();

    const ro = new ResizeObserver(() => {
      size();
      place();
    });
    ro.observe(root);
    gsap.ticker.add(tick);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [n, cards]);

  useEffect(() => {
    const root = rootRef.current;
    const cur = cursorRef.current;
    if (!root || !cur) return;

    const dur = reduced() ? 0 : 0.35;
    const x = gsap.quickTo(cur, "x", { duration: dur, ease: "power3.out" });
    const y = gsap.quickTo(cur, "y", { duration: dur, ease: "power3.out" });

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };

    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  if (n === 0) return null;

  const setLift = (k) => {
    state.current.hover = k;
    setHover(k);
  };

  const stepPageScroll = (direction) => {
    const stepPx = window.innerHeight * 0.32 * direction;
    window.scrollBy({
      top: stepPx,
      behavior: reduced() ? "auto" : "smooth",
    });
  };

  const shown = hover >= 0 && hover < n ? hover : front;
  const card = cards[shown] || cards[0];
  const wrapperHeight =
    n > 1 ? `calc(100svh + ${(n - 1) * 32}svh)` : "100svh";

  return (
    <section
      ref={wrapperRef}
      className="cs-scroll-wrapper"
      style={{ height: wrapperHeight }}
    >
      <div
        ref={rootRef}
        className={
          "cs-root" +
          (hover >= 0 ? " cs-lifting" : "") +
          (className ? " " + className : "")
        }
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "PageDown") {
            e.preventDefault();
            stepPageScroll(1);
          } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            e.preventDefault();
            stepPageScroll(-1);
          }
        }}
      >
        <div className="cs-stage">
          {cards.map((c, k) => (
            <button
              key={c.slug || k}
              ref={(el) => {
                cardRefs.current[k] = el;
              }}
              type="button"
              className={"cs-card" + (k === hover ? " cs-on" : "")}
              aria-label={`${c.title}, ${c.category}`}
              tabIndex={k === front ? 0 : -1}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLift(k)}
              onPointerLeave={(e) =>
                e.pointerType === "mouse" &&
                state.current.hover === k &&
                setLift(-1)
              }
              onFocus={() => setLift(k)}
              onBlur={() => setLift(-1)}
              onClick={() => {
                if (hover !== k) {
                  setLift(k);
                  return;
                }
                onSelect?.(c, k);
              }}
            >
              <span className="cs-card-in">
                <ProjectCover
                  project={c.project}
                  className="cs-card-img"
                  width={FACE_W}
                  height={FACE_H}
                  loading={k < 3 ? "eager" : "lazy"}
                  alt=""
                />
              </span>
            </button>
          ))}
        </div>

        <div className="cs-label cs-left" aria-live="polite">
          <span className="cs-mono">
            {hover >= 0 ? card?.category : `${shown + 1}\\${n}`}
          </span>
          <span className="cs-big">
            {hover >= 0 ? card?.title : card?.category}
          </span>
        </div>

        <div className="cs-label cs-right">
          <span className="cs-big">
            {n} {countLabel}
          </span>
        </div>

        <div className="cs-mono cs-tag">
          {tagline[0]}
          <br />
          {tagline[1]}
        </div>

        <Button as={Link} variant="secondary" size="sm" className="cs-cta" to={ctaHref}>
          <span aria-hidden="true">↳</span> {ctaLabel}
        </Button>

        {/* Visually hidden accessible list of all projects in the current filter */}
        <ul className="cs-sr-list" aria-label="All filtered projects">
          {cards.map((c) => (
            <li key={c.slug}>
              <Link to={`/projects/${c.slug}`} className="cs-sr-list__link">
                {c.title} ({c.category})
              </Link>
            </li>
          ))}
        </ul>

        <div ref={cursorRef} className="cs-cursor" aria-hidden="true">
          <span>
            {cursorLabel}
            <svg viewBox="0 0 12 12" width="12" height="12">
              <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}

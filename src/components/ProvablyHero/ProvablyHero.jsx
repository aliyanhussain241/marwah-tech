import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  animate,
  m,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import { projects } from "../../data/projects";
import ProjectCover from "../ProjectCover";
import Button from "../ui/Button";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BuiltForIcon,
  ChartBarsIcon,
  CheckIcon,
  ConnectorArc,
  HintArrowIcon,
  PlayIcon,
  ToggleTick,
} from "./HeroIcons";
import "./ProvablyHero.css";

const loadMotionFeatures = () => import("./motionFeatures").then((mod) => mod.default);

const DEFAULT_WAVE = {
  expandDuration: 0.8,
  contractDuration: 0.55,
  expandDelay: 0.12,
  feather: 110,
  bandStrength: 0.09,
};
const DEFAULT_PULSES = {
  share: 1,
  length: 64,
  minDuration: 6,
  maxDuration: 11,
  startAfter: 1.6,
  opacity: 0.9,
};
const DEFAULT_AUTOPLAY = {
  verifyAfter: 1.2,
  cycleAfter: 3.8,
  cycleEvery: 2.8,
};
const DEFAULT_ENTRANCE = {
  eyebrow: 0.08,
  headline: 0.14,
  headlineStep: 0.08,
  grid: 0.3,
  toggle: 0.36,
  sideCards: 0.46,
  copy: 0.54,
  decor: 0.62,
  hint: 0.9,
};
const DEFAULT_FLOAT = {
  stats: { x: -552, y: 50 },
  certificate: { x: 365, y: 92 },
  arcLeft: { x: -357, y: 112 },
  arcRight: { x: 344, y: 262 },
};

const BUILT_FOR_ITEMS = [
  { kind: "retail", label: "Retail Shops" },
  { kind: "traders", label: "Traders" },
  { kind: "manufacturers", label: "Manufacturers" },
  { kind: "offices", label: "Offices" },
];

const CARD_ACCENTS = ["#1769FF", "#0095D9", "#0E4FD4"];

const ConfigContext = createContext(null);

function useConfig() {
  const config = useContext(ConfigContext);
  if (!config) throw new Error("ProvablyHero parts must be used inside ProvablyHero");
  return config;
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

const VerificationContext = createContext(null);

function VerificationProvider({ children, startColoured }) {
  const { WAVE, REDUCE } = useConfig();

  const [verified, setVerified] = useState(startColoured);
  const [interacted, setInteracted] = useState(startColoured);
  const [cardIndex, setCardIndex] = useState(0);

  const rootRef = useRef(null);
  const toggleRef = useRef(null);
  const layersRef = useRef(null);
  const geometry = useRef({ x: 0, y: 0, max: 0 });
  const verifiedRef = useRef(startColoured);
  const waveRef = useRef(null);
  const targetsRef = useRef(new Set());
  const paintedRef = useRef("");

  const progress = useMotionValue(startColoured ? 1 : 0);

  const paint = useCallback(
    (value) => {
      const layers = layersRef.current;
      if (!layers) return;

      const { x, y, max } = geometry.current;
      const key = `${value}|${x}|${y}|${max}`;
      if (key === paintedRef.current && layers.dataset.state) return;

      paintedRef.current = key;
      const radius = value * max;

      layers.style.setProperty("--pv-wx", `${x}px`);
      layers.style.setProperty("--pv-wy", `${y}px`);
      layers.style.setProperty("--pv-r0", `${Math.max(0, radius - WAVE.feather)}px`);
      layers.style.setProperty("--pv-r1", `${radius}px`);
      layers.style.setProperty(
        "--pv-band-o",
        `${Math.sin(Math.min(1, value) * Math.PI)}`
      );

      layers.dataset.state = value >= 1 ? "clear" : value <= 0 ? "mono" : "moving";
    },
    [WAVE.feather]
  );

  const updateWave = useCallback(
    (value, measuredRoot) => {
      const root = rootRef.current;
      const moving = value > 0 && value < 1;
      const { x, y, max } = geometry.current;
      const updates = [];

      if (!moving) {
        targetsRef.current.forEach((target) => {
          target.centre = undefined;
        });
      }

      let rootBox = measuredRoot ?? null;

      targetsRef.current.forEach((target) => {
        const el = target.ref.current;
        if (!el || !root) return;

        let reached = value >= 1;
        if (moving) {
          if (!target.centre || measuredRoot) {
            rootBox ??= root.getBoundingClientRect();
            const box = el.getBoundingClientRect();
            target.centre = {
              x: box.left + box.width / 2 - rootBox.left,
              y: box.top + box.height / 2 - rootBox.top,
            };
          }
          const distance = Math.hypot(target.centre.x - x, target.centre.y - y);
          reached = value * max - WAVE.feather / 2 >= distance;
        }

        if (reached !== target.reached) updates.push({ target, reached });
      });

      paint(value);
      updates.forEach(({ target, reached }) => {
        target.reached = reached;
        target.notify(reached);
      });
    },
    [paint, WAVE.feather]
  );

  const subscribeReach = useCallback(
    (ref, notify) => {
      const target = { ref, notify };
      targetsRef.current.add(target);
      updateWave(progress.get());
      return () => {
        targetsRef.current.delete(target);
      };
    },
    [progress, updateWave]
  );

  const measure = useCallback(() => {
    const root = rootRef.current;
    const toggleEl = toggleRef.current;
    if (!root || !toggleEl) return;

    const rootBox = root.getBoundingClientRect();
    const box = toggleEl.getBoundingClientRect();
    const x = box.left + box.width / 2 - rootBox.left;
    const y = box.top + box.height / 2 - rootBox.top;

    const farthest = Math.max(
      Math.hypot(x, y),
      Math.hypot(rootBox.width - x, y),
      Math.hypot(x, rootBox.height - y),
      Math.hypot(rootBox.width - x, rootBox.height - y)
    );

    geometry.current = { x, y, max: farthest + WAVE.feather };
    updateWave(progress.get(), rootBox);
  }, [updateWave, progress, WAVE.feather]);

  useMotionValueEvent(progress, "change", updateWave);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    document.fonts?.ready.then(measure);

    return () => observer.disconnect();
  }, [measure]);

  const settle = useCallback(
    (next) => {
      verifiedRef.current = next;
      setVerified(next);
      setInteracted(true);
      measure();
      waveRef.current?.stop();

      if (REDUCE) {
        progress.set(next ? 1 : 0);
        return;
      }

      const distance = Math.abs((next ? 1 : 0) - progress.get());
      const duration =
        (next ? WAVE.expandDuration : WAVE.contractDuration) *
        Math.max(0.3, distance);

      waveRef.current = animate(progress, next ? 1 : 0, {
        duration,
        delay: next && progress.get() === 0 ? WAVE.expandDelay : 0,
        ease: next ? [0.33, 0.05, 0.25, 1] : [0.55, 0, 0.3, 1],
      });
    },
    [measure, progress, WAVE, REDUCE]
  );

  const toggle = useCallback(() => settle(!verifiedRef.current), [settle]);

  const scrub = useCallback(
    (value) => {
      waveRef.current?.stop();
      setInteracted(true);
      progress.set(Math.min(1, Math.max(0, value)));
    },
    [progress]
  );

  const value = useMemo(
    () => ({
      verified,
      interacted,
      cardIndex,
      setCardIndex,
      toggle,
      scrub,
      release: settle,
      progress,
      rootRef,
      toggleRef,
      layersRef,
      subscribeReach,
    }),
    [verified, interacted, cardIndex, toggle, scrub, settle, progress, subscribeReach]
  );

  return (
    <VerificationContext.Provider value={value}>
      {children}
    </VerificationContext.Provider>
  );
}

function useVerification() {
  const ctx = useContext(VerificationContext);
  if (!ctx) throw new Error("useVerification must be used inside VerificationProvider");
  return ctx;
}

function useWaveReach(ref) {
  const { verified, subscribeReach } = useVerification();
  const [reached, setReached] = useState(verified);

  useEffect(() => subscribeReach(ref, setReached), [ref, subscribeReach]);

  return reached;
}

function KineticText({ text }) {
  const { REDUCE } = useConfig();
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px)");

    if (!root || !finePointer.matches || !wide.matches || REDUCE) return;

    const chars = [...root.querySelectorAll(".pv-char")];
    let centres = [];
    let frame = 0;
    let radius = 0;

    const readRadius = () => {
      radius = parseFloat(getComputedStyle(root).fontSize) * 1.15;
    };

    const lock = () => {
      root.dataset.locked = "false";
      chars.forEach((char) => {
        char.style.width = "";
      });
      const widths = chars.map((char) => char.getBoundingClientRect().width);
      chars.forEach((char, idx) => {
        char.style.width = `${widths[idx]}px`;
      });
      root.dataset.locked = "true";
      readRadius();
    };

    const measure = () => {
      centres = chars.map((char) => {
        const box = char.getBoundingClientRect();
        return [box.left + box.width / 2, box.top + box.height / 2];
      });
    };

    const handleMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!centres.length) measure();
        chars.forEach((char, idx) => {
          const [cx, cy] = centres[idx];
          const distance = Math.hypot(
            event.clientX - cx,
            (event.clientY - cy) * 0.6
          );
          const reach = Math.max(0, 1 - distance / radius);
          char.style.fontWeight = `${Math.round(700 + 100 * reach * reach)}`;
        });
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(frame);
      centres = [];
      chars.forEach((char) => {
        char.style.fontWeight = "";
      });
    };

    const observer = new ResizeObserver(() => {
      centres = [];
      lock();
    });

    readRadius();
    document.fonts?.ready.then(lock);
    observer.observe(root.parentElement ?? root);
    root.addEventListener("pointerenter", measure);
    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("pointerenter", measure);
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
    };
  }, [REDUCE]);

  return (
    <span ref={rootRef} className="pv-kinetic">
      <span className="pv-sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((char, idx) => (
          <span key={`${char}-${idx}`} className="pv-char">
            {char === " " ? " " : char}
          </span>
        ))}
      </span>
    </span>
  );
}

const KNOB_TRAVEL = 0.91;

function VerifyToggle() {
  const { AUTOPLAY, ENTRANCE, REDUCE } = useConfig();
  const dragRef = useRef(null);
  const dragEndedRef = useRef(false);
  const { verified, interacted, toggle, toggleRef, scrub, release, progress } =
    useVerification();

  useEffect(() => {
    if (interacted || !AUTOPLAY.verifyAfter || REDUCE) return;
    const timer = window.setTimeout(toggle, AUTOPLAY.verifyAfter * 1000);
    return () => window.clearTimeout(timer);
  }, [interacted, toggle, AUTOPLAY.verifyAfter, REDUCE]);

  useEffect(() => {
    const handleKey = (event) => {
      const target = event.target;
      if (
        event.key.toLowerCase() !== "v" ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      if (target?.closest?.('input, textarea, select, [contenteditable="true"]')) {
        return;
      }
      toggle();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [toggle]);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    dragRef.current = {
      x: event.clientX,
      from: progress.get(),
      moved: false,
      id: event.pointerId,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const button = event.currentTarget;
    if (!drag) return;

    const dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 5) return;
      drag.moved = true;
      button.setPointerCapture(drag.id);
      button.dataset.dragging = "true";
    }

    const travel = KNOB_TRAVEL * parseFloat(getComputedStyle(button).fontSize);
    const value = Math.min(1, Math.max(0, drag.from + dx / travel));
    button.style.setProperty("--pv-knob-x", `${value * KNOB_TRAVEL}em`);
    scrub(value);
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    const button = event.currentTarget;
    dragRef.current = null;
    if (!drag?.moved) return;

    dragEndedRef.current = true;
    delete button.dataset.dragging;
    button.style.removeProperty("--pv-knob-x");
    release(progress.get() > 0.5);
  };

  const handleClick = () => {
    if (dragEndedRef.current) {
      dragEndedRef.current = false;
      return;
    }
    toggle();
  };

  return (
    <m.span
      className="pv-toggle-wrap"
      initial={REDUCE ? false : { opacity: 0, transform: "scale(0.72)" }}
      animate={{ opacity: 1, transform: "scale(1)" }}
      transition={{
        opacity: { duration: 0.25, delay: ENTRANCE.toggle },
        transform: {
          type: "spring",
          stiffness: 320,
          damping: 17,
          delay: ENTRANCE.toggle,
        },
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        role="switch"
        aria-checked={verified}
        aria-label="Take your business online"
        aria-keyshortcuts="V"
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="pv-toggle"
      >
        <span className="pv-toggle-track" />
        <m.span
          className="pv-toggle-knob"
          initial={false}
          animate={{
            transform: interacted
              ? "translateX(0em)"
              : ["0em", "0em", "0.2em", "0em", "0.09em", "0em"].map(
                  (v) => `translateX(${v})`
                ),
          }}
          transition={
            interacted
              ? { duration: 0.2 }
              : {
                  duration: 1.3,
                  delay: ENTRANCE.hint + 0.35,
                  times: [0, 0.05, 0.3, 0.55, 0.75, 1],
                  ease: "easeInOut",
                }
          }
        >
          <m.span
            className="pv-toggle-knob-inner"
            animate={
              verified
                ? { transform: ["scale(1)", "scale(1.16)", "scale(1)"] }
                : { transform: "scale(1)" }
            }
            transition={{ duration: 0.42, ease: [0.3, 0, 0.3, 1] }}
          >
            <ToggleTick drawn={verified} className="pv-toggle-tick" />
          </m.span>
        </m.span>
      </button>

      <AnimatePresence>
        {!interacted && !REDUCE && (
          <m.span
            className="pv-hint-layer"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.45, delay: ENTRANCE.hint },
            }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            aria-hidden="true"
          >
            <span className="pv-hint">
              <span className="pv-hint-pointer">
                Click to go online <kbd className="pv-hint-key">V</kbd>
              </span>
              <span className="pv-hint-touch">Tap to go online</span>
              <HintArrowIcon delay={ENTRANCE.hint + 0.15} className="pv-hint-arrow" />
            </span>
          </m.span>
        )}
      </AnimatePresence>
    </m.span>
  );
}

const PULSE_TONES = ["pv-pulse--blue", "pv-pulse--cyan", "pv-pulse--deep"];

const seededRandom = (seed) => {
  const val = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return val - Math.floor(val);
};

function GridLines() {
  const { ENTRANCE, PULSES, REDUCE } = useConfig();
  const [lines, setLines] = useState([]);
  const [pulses, setPulses] = useState([]);
  const gridRef = useRef(null);
  const glintsRef = useRef(null);
  const pulsesRef = useRef(null);
  const geometry = useRef({ lines: [], step: 116 });
  const { rootRef } = useVerification();

  useEffect(() => {
    const grid = gridRef.current;
    const layer = pulsesRef.current;
    if (!grid || !layer) return;

    const place = () => {
      const step =
        parseFloat(getComputedStyle(grid).getPropertyValue("--pv-grid-step")) || 116;
      const { width, height } = grid.getBoundingClientRect();
      const centre = width / 2;
      const reach = Math.floor(centre / step);
      const xs = [];
      const next = [];

      layer.style.setProperty("--pv-pulse-travel", `${height + PULSES.length}px`);

      for (let i = -reach; i <= reach; i++) {
        const x = centre + i * step;
        if (x < 1 || x > width - 1) continue;
        xs.push(x);

        if (seededRandom(i + 50) > PULSES.share) continue;
        next.push({
          x,
          duration:
            PULSES.minDuration +
            seededRandom(i + 90) * (PULSES.maxDuration - PULSES.minDuration),
          delay:
            PULSES.startAfter + seededRandom(i + 130) * PULSES.maxDuration * 0.7,
          tone: PULSE_TONES[Math.floor(seededRandom(i + 170) * PULSE_TONES.length)],
        });
      }

      geometry.current = { lines: xs, step };
      setLines(xs);
      setPulses(next);
    };

    const observer = new ResizeObserver(place);
    observer.observe(grid);

    let isOnScreen = true;
    const sync = () => {
      layer.dataset.paused = String(!isOnScreen || document.hidden);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      sync();
    });

    visibility.observe(layer);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [PULSES]);

  useEffect(() => {
    const layer = glintsRef.current;
    const panel = layer?.parentElement;
    if (!layer || !panel || !rootRef.current) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px)");
    const state = {
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
      level: 0,
      target: 0,
      frame: 0,
      running: false,
    };

    const tick = () => {
      const { lines: xs, step } = geometry.current;
      const glints = layer.children;

      state.x += (state.tx - state.x) * 0.18;
      state.y += (state.ty - state.y) * 0.18;
      state.level += (state.target - state.level) * 0.12;
      layer.style.setProperty("--pv-gy", `${state.y}px`);

      for (let i = 0; i < glints.length; i++) {
        const glint = glints[i];
        const strength = Math.max(
          0,
          1 - Math.abs((xs[i] ?? -9999) - state.x) / (step * 0.85)
        );
        glint.style.opacity = (strength * strength * state.level).toFixed(3);
      }

      const settled =
        Math.abs(state.tx - state.x) < 0.5 &&
        Math.abs(state.target - state.level) < 0.01;
      if (settled) {
        state.running = false;
        return;
      }

      state.frame = requestAnimationFrame(tick);
    };

    const run = () => {
      if (state.running) return;
      state.running = true;
      state.frame = requestAnimationFrame(tick);
    };

    const handleMove = (event) => {
      if (!finePointer.matches || !wide.matches || REDUCE) return;
      const box = panel.getBoundingClientRect();
      state.tx = event.clientX - box.left;
      state.ty = event.clientY - box.top;
      if (state.level < 0.02) {
        state.x = state.tx;
        state.y = state.ty;
      }
      state.target = 1;
      run();
    };

    const handleLeave = () => {
      state.target = 0;
      run();
    };

    panel.addEventListener("pointermove", handleMove, { passive: true });
    panel.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(state.frame);
      panel.removeEventListener("pointermove", handleMove);
      panel.removeEventListener("pointerleave", handleLeave);
    };
  }, [rootRef, REDUCE]);

  return (
    <>
      <m.div
        ref={gridRef}
        className="pv-grid"
        initial={REDUCE ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: ENTRANCE.grid, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
      <div ref={glintsRef} className="pv-glints" aria-hidden="true">
        {lines.map((x) => (
          <span key={x} className="pv-glint" style={{ left: x }} />
        ))}
      </div>
      <div ref={pulsesRef} className="pv-pulses" aria-hidden="true">
        {pulses.map((pulse) => (
          <span
            key={pulse.x}
            className={`pv-pulse ${pulse.tone}`}
            style={{
              left: pulse.x,
              height: PULSES.length,
              opacity: PULSES.opacity,
              "--pv-pulse-duration": `${pulse.duration.toFixed(2)}s`,
              "--pv-pulse-delay": `${pulse.delay.toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

function WaveOverlay({ initialState }) {
  const { WAVE } = useConfig();
  const { layersRef } = useVerification();

  return (
    <div
      ref={layersRef}
      className="pv-wave"
      data-state={initialState}
      style={{ "--pv-band-strength": WAVE.bandStrength }}
      aria-hidden="true"
    >
      <div className="pv-wave-gray" />
      <div className="pv-wave-band" />
    </div>
  );
}

const formatCount = (val) => Math.round(val).toLocaleString("en-US");

function StatsCard() {
  const { ENTRANCE, FLOAT, STATS, REDUCE } = useConfig();
  const cardRef = useRef(null);
  const numberRef = useRef(null);
  const reached = useWaveReach(cardRef);
  const word = reached ? STATS.states.on : STATS.states.off;

  useEffect(() => {
    const el = numberRef.current;
    if (!el || REDUCE) return;

    el.textContent = formatCount(0);
    const controls = animate(0, STATS.value, {
      duration: 1.4,
      delay: ENTRANCE.sideCards + 0.12,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = formatCount(v);
      },
    });

    return () => controls.stop();
  }, [REDUCE, STATS.value, ENTRANCE.sideCards]);

  return (
    <m.div
      className="pv-float"
      style={{ "--x": FLOAT.stats.x, "--y": FLOAT.stats.y }}
      initial={REDUCE ? false : { opacity: 0, transform: "translateX(-20px)" }}
      animate={{ opacity: 1, transform: "translateX(0px)" }}
      transition={{ duration: 0.6, delay: ENTRANCE.sideCards, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={cardRef} data-active={reached} className="pv-stats-card">
        <span className="pv-stats-icon-box">
          <ChartBarsIcon active={reached} className="pv-stats-bars" />
        </span>
        <span className="pv-stats-body">
          <span className="pv-stats-head">
            <span>{STATS.word}</span>
            <span className="pv-stats-state-wrap">
              <AnimatePresence initial={false} mode="popLayout">
                <m.span
                  key={word}
                  className="pv-stats-state"
                  initial={REDUCE ? false : { transform: "translateY(105%)" }}
                  animate={{ transform: "translateY(0%)" }}
                  exit={{ transform: "translateY(-105%)" }}
                  transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
                >
                  {word}
                </m.span>
              </AnimatePresence>
            </span>
          </span>
          <span className="pv-stats-num">
            <span ref={numberRef}>{formatCount(STATS.value)}</span>
            {STATS.suffix}
          </span>
          <span className="pv-stats-note">
            <span className="pv-stats-note-inner">
              <span className="pv-stats-note-text">{STATS.note}</span>
            </span>
          </span>
        </span>
      </div>
    </m.div>
  );
}

const CARD_SHADOWS = {
  rest: "0 18px 36px -22px rgba(23, 105, 255, 0.28), 0 2px 6px rgba(7, 26, 47, 0.05)",
  verified: "0 26px 46px -22px rgba(23, 105, 255, 0.4), 0 2px 6px rgba(7, 26, 47, 0.06)",
  hover: "0 34px 54px -22px rgba(23, 105, 255, 0.48), 0 2px 6px rgba(7, 26, 47, 0.06)",
  back: "0 10px 24px -18px rgba(7, 26, 47, 0.28), 0 1px 3px rgba(7, 26, 47, 0.04)",
};

const CARD_SPRING = { type: "spring", stiffness: 170, damping: 19 };

function StackProjectCard({
  project,
  accent,
  isTop,
  reached,
  stampDelay,
  target,
  transition,
  shadow,
  triggerRef,
  draggedRef,
  reduce,
  onOpen,
  onHover,
  onThrow,
  onKey,
  onLanded,
}) {
  const x = useMotionValue(0);
  const lean = useTransform(x, [-240, 0, 240], [-10, 0, 10]);

  return (
    <m.button
      ref={isTop ? triggerRef : undefined}
      type="button"
      data-top={isTop ? "true" : "false"}
      inert={!isTop}
      tabIndex={isTop ? 0 : -1}
      aria-hidden={!isTop}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      aria-label={`${project.title}, ${project.categoryLabel || project.category}. Click to open project details or use arrow keys to cycle cards.`}
      onClick={onOpen}
      onKeyDown={onKey}
      onHoverStart={() => isTop && onHover(true)}
      onHoverEnd={() => onHover(false)}
      onFocus={(e) => onHover(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => onHover(false)}
      drag={isTop && !reduce ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.5}
      dragMomentum={false}
      onDragStart={() => {
        draggedRef.current = true;
        onHover(false);
      }}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) {
          onThrow(info.offset.x + info.velocity.x * 0.1 > 0 ? 1 : -1);
        }
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 0);
      }}
      className="pv-cert"
      style={{ x, rotateZ: lean }}
      initial={false}
      animate={{ ...target, boxShadow: shadow }}
      transition={{ ...transition, boxShadow: { duration: 0.35 } }}
      onAnimationComplete={onLanded}
    >
      <svg className="pv-cert-trace" aria-hidden="true">
        <m.rect
          x="0.75"
          y="0.75"
          rx="16.5"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          style={{ width: "calc(100% - 1.5px)", height: "calc(100% - 1.5px)" }}
          initial={false}
          animate={{ pathLength: reached ? 1 : 0, opacity: reached ? 0 : 1 }}
          transition={
            reached
              ? {
                  pathLength: { duration: 0.75, ease: [0.65, 0, 0.35, 1] },
                  opacity: { duration: 0.35, delay: 0.8 },
                }
              : { duration: 0 }
          }
        />
      </svg>

      <span className="pv-cert-media">
        <ProjectCover
          project={project}
          className="pv-cert-img"
          width={480}
          height={300}
          loading="eager"
          alt={isTop ? project.title : ""}
        />
        <AnimatePresence>
          {reached && (
            <m.span
              className="pv-cert-stamp"
              style={{
                background: "#ffffff",
                color: accent,
                border: `1px solid ${accent}`,
              }}
              initial={reduce ? false : { opacity: 0, transform: "scale(1.3) rotate(-10deg)" }}
              animate={{
                opacity: 1,
                transform: "scale(1) rotate(0deg)",
                transition: { delay: stampDelay, duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              Live
            </m.span>
          )}
        </AnimatePresence>
      </span>

      <span className="pv-cert-info">
        <span className="pv-cert-cat">
          {project.categoryLabel || project.category}
        </span>
        <span className="pv-cert-title-row">
          <span className="pv-cert-title">{project.title}</span>
          <ArrowUpRightIcon className="pv-cert-open-arrow" />
        </span>
      </span>
    </m.button>
  );
}

function ProjectCardStack({ cards }) {
  const { AUTOPLAY, ENTRANCE, FLOAT, REDUCE } = useConfig();
  const navigate = useNavigate();
  const count = cards.length;

  const stackPose = (place, tilt, unit) => ({
    x: -0.75 * unit * place,
    y: 0.6 * unit * place,
    rotate: tilt + 4 * place,
    scale: 1 - 0.035 * place,
    zIndex: count - place,
  });

  const [hovered, setHovered] = useState(false);
  const [flip, setFlip] = useState(null);
  const [unit, setUnit] = useState(16);

  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const draggedRef = useRef(false);
  const stoppedRef = useRef(false);
  const liveRef = useRef({ hovered: false, advance: () => {} });

  const { cardIndex, setCardIndex } = useVerification();
  const reached = useWaveReach(wrapRef);
  const tilt = reached ? 3.5 : 8;

  const topPose = useMemo(() => {
    if (hovered) return { ...stackPose(0, 0, unit), y: -0.45 * unit };
    if (reached) return { ...stackPose(0, 0, unit), rotate: [null, 0, 0, 3.5] };
    return stackPose(0, 8, unit);
  }, [hovered, reached, unit, count]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(() => {
      setUnit(parseFloat(getComputedStyle(wrap).fontSize) || 16);
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const cycle = useCallback(
    (step, direction = step) => {
      const leaving = cardIndex;
      setHovered(false);
      setCardIndex((cardIndex + step + count) % count);
      setFlip({
        card: step === 1 ? leaving : (cardIndex - 1 + count) % count,
        direction,
      });
    },
    [cardIndex, count, setCardIndex]
  );

  useEffect(() => {
    liveRef.current = { hovered, advance: () => cycle(1) };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !AUTOPLAY.cycleAfter || REDUCE || count <= 1) return;

    const every = AUTOPLAY.cycleEvery * 1000;
    let visible = true;
    let next = performance.now() + AUTOPLAY.cycleAfter * 1000;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    const tick = window.setInterval(() => {
      const { hovered: isHovered, advance } = liveRef.current;
      const now = performance.now();
      if (stoppedRef.current) return;

      if (
        isHovered ||
        draggedRef.current ||
        !visible ||
        document.hidden ||
        wrap.contains(document.activeElement)
      ) {
        next = Math.max(next, now + every);
        return;
      }

      if (now < next) return;
      advance();
      next = now + every;
    }, 200);

    observer.observe(wrap);
    return () => {
      window.clearInterval(tick);
      observer.disconnect();
    };
  }, [AUTOPLAY.cycleAfter, AUTOPLAY.cycleEvery, REDUCE, count]);

  if (count === 0) return null;

  return (
    <m.div
      className="pv-float"
      style={{ "--x": FLOAT.certificate.x, "--y": FLOAT.certificate.y }}
      initial={REDUCE ? false : { opacity: 0, transform: "translateX(20px)" }}
      animate={{ opacity: 1, transform: "translateX(0px)" }}
      transition={{
        duration: 0.6,
        delay: ENTRANCE.sideCards + 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div ref={wrapRef} className="pv-cert-wrap">
        {cards.map((project, index) => {
          const place = (index - cardIndex + count) % count;
          const isTop = place === 0;
          const flying = flip?.card === index;
          const back = stackPose(count - 1, tilt, unit);
          const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

          const target =
            flip && flying && !isTop
              ? {
                  x: [null, 10 * unit * flip.direction, back.x],
                  y: [null, -1.4 * unit, back.y],
                  rotate: [null, tilt + 16 * flip.direction, back.rotate],
                  scale: [null, 1.02, back.scale],
                  zIndex: [count + 1, count + 1, 1],
                }
              : flying && isTop
              ? {
                  x: [back.x, -10 * unit, 0],
                  y: [back.y, -1.4 * unit, 0],
                  rotate: [back.rotate, tilt - 14, tilt],
                  scale: [back.scale, 1.02, 1],
                  zIndex: [count + 1, count + 1, count],
                }
              : isTop
              ? topPose
              : stackPose(place, tilt, unit);

          const transition = flying
            ? { duration: 0.5, times: [0, 0.4, 1], ease: [0.33, 0, 0.2, 1] }
            : isTop && reached && !hovered
            ? {
                rotate: { duration: 1.1, times: [0, 0.28, 0.62, 1], ease: "easeInOut" },
                default: CARD_SPRING,
              }
            : CARD_SPRING;

          return (
            <StackProjectCard
              key={project.slug}
              project={project}
              accent={accent}
              isTop={isTop}
              reached={reached}
              stampDelay={0.22 + place * 0.12}
              target={target}
              transition={transition}
              shadow={
                !isTop
                  ? CARD_SHADOWS.back
                  : hovered
                  ? CARD_SHADOWS.hover
                  : reached
                  ? CARD_SHADOWS.verified
                  : CARD_SHADOWS.rest
              }
              triggerRef={triggerRef}
              draggedRef={draggedRef}
              reduce={REDUCE}
              onOpen={() => {
                if (draggedRef.current) return;
                stoppedRef.current = true;
                navigate(`/projects/${project.slug}`);
              }}
              onHover={setHovered}
              onThrow={(dir) => {
                stoppedRef.current = true;
                cycle(1, dir);
              }}
              onKey={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                stoppedRef.current = true;
                cycle(e.key === "ArrowRight" ? 1 : -1);
              }}
              onLanded={() => {
                if (flip?.card === index) setFlip(null);
              }}
            />
          );
        })}
      </div>
    </m.div>
  );
}

function HeroDecor() {
  const { ENTRANCE, FLOAT, REDUCE } = useConfig();
  if (REDUCE) return null;

  return (
    <>
      <ConnectorArc
        side="left"
        delay={ENTRANCE.decor}
        className="pv-float pv-arc"
        style={{ "--x": FLOAT.arcLeft.x, "--y": FLOAT.arcLeft.y }}
      />
      <ConnectorArc
        side="right"
        delay={ENTRANCE.decor + 0.1}
        className="pv-float pv-arc"
        style={{ "--x": FLOAT.arcRight.x, "--y": FLOAT.arcRight.y }}
      />
    </>
  );
}

const EASE = [0.22, 1, 0.36, 1];

function HeroCopy() {
  const { COPY, ENTRANCE, REDUCE } = useConfig();

  const lineAnim = (idx) =>
    REDUCE
      ? {}
      : {
          initial: { opacity: 0, transform: "translateY(0.28em)" },
          animate: { opacity: 1, transform: "translateY(0em)" },
          transition: {
            duration: 0.5,
            delay: ENTRANCE.headline + idx * ENTRANCE.headlineStep,
            ease: EASE,
          },
        };

  const fadeUp = (delay) =>
    REDUCE
      ? {}
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)" },
          transition: { duration: 0.5, delay, ease: EASE },
        };

  return (
    <div className="pv-container pv-copy-wrap">
      <div className="pv-copy-halo" aria-hidden="true" />
      <m.p className="pv-eyebrow" {...fadeUp(ENTRANCE.eyebrow)}>
        <span className="pv-eyebrow-badge" aria-hidden="true">
          <CheckIcon className="pv-eyebrow-tick" />
        </span>
        {COPY.eyebrow}
      </m.p>

      <h1 id="pv-hero-title" className="pv-headline">
        <m.span className="pv-headline-line" {...lineAnim(0)}>
          <KineticText text={COPY.lines[0]} />
        </m.span>
        <m.span className="pv-headline-line" {...lineAnim(1)}>
          <span className="pv-headline-anchor">
            <KineticText text={COPY.lines[1]} />
            <Button
              as={Link}
              to="/projects"
              variant="primary"
              size="icon"
              aria-label="Explore Our Projects"
              className="pv-arrow"
            >
              <ArrowUpRightIcon className="pv-sweep-arrow pv-sweep-arrow-up" />
            </Button>
          </span>
        </m.span>
        <m.span className="pv-headline-last" {...lineAnim(2)}>
          <span className="pv-sr-only">{COPY.lastWord}</span>
          <VerifyToggle />
          <span aria-hidden="true">{COPY.lastWord.slice(1)}</span>
        </m.span>
      </h1>

      <m.p className="pv-subtext" {...fadeUp(ENTRANCE.copy)}>
        {COPY.subtext}
      </m.p>

      <m.div className="pv-actions" {...fadeUp(ENTRANCE.copy + 0.12)}>
        <Button as={Link} to="/contact" variant="primary" size="lg" id="hero-cta-primary">
          <span className="pv-btn-label">Start Your Project</span>
          <ArrowRightIcon className="pv-sweep-arrow" />
        </Button>
        <Button as={Link} to="/projects" variant="secondary" size="lg" id="hero-cta-secondary">
          <PlayIcon className="pv-play-icon" />
          <span className="pv-btn-label">Explore Our Projects</span>
        </Button>
      </m.div>
    </div>
  );
}

function BuiltForStrip() {
  return (
    <div className="pv-built-for">
      <div className="pv-container pv-built-for__inner">
        <span className="pv-built-for__label">Built for</span>
        <ul className="pv-built-for__list">
          {BUILT_FOR_ITEMS.map((item) => (
            <li key={item.label} className="pv-built-for__chip">
              <BuiltForIcon kind={item.kind} className="pv-built-for__icon" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ProvablyHero() {
  const systemReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isNarrow = useMediaQuery("(max-width: 767.98px)");
  const startColoured = systemReduce || isNarrow;

  const stackProjects = useMemo(() => {
    const live = projects.filter((p) => p.status === "LIVE");
    const source = live.length >= 3 ? live : projects.filter((p) => p.featured);
    return source.slice(0, 3);
  }, []);

  const config = useMemo(
    () => ({
      COPY: {
        eyebrow: "Digital solutions for modern businesses",
        lines: ["We take your", "business"],
        lastWord: "online.",
        subtext:
          "Build smarter, work better, grow faster. Marwah Tech helps businesses transform the way they work with professional websites, custom ERP software and intelligent business automation solutions.",
      },
      STATS: {
        value: projects.length,
        suffix: "+",
        word: "Projects",
        states: { off: "planned", on: "delivered" },
        note: "Websites, ERP and automation",
      },
      WAVE: DEFAULT_WAVE,
      PULSES: DEFAULT_PULSES,
      AUTOPLAY: DEFAULT_AUTOPLAY,
      ENTRANCE: DEFAULT_ENTRANCE,
      FLOAT: DEFAULT_FLOAT,
      REDUCE: systemReduce,
    }),
    [systemReduce]
  );

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <ConfigContext.Provider value={config}>
        <MotionConfig reducedMotion="user">
          <VerificationProvider startColoured={startColoured}>
            <HeroShell
              stackProjects={stackProjects}
              initialState={startColoured ? "clear" : "mono"}
            />
          </VerificationProvider>
        </MotionConfig>
      </ConfigContext.Provider>
    </LazyMotion>
  );
}

function HeroShell({ stackProjects, initialState }) {
  const { rootRef } = useVerification();

  return (
    <div id="hero" ref={rootRef} data-slot="provably" className="pv-hero">
      <div className="pv-panel">
        <GridLines />
        <section aria-labelledby="pv-hero-title" className="pv-stage">
          <div className="pv-stage-inner">
            <HeroCopy />
            <div className="pv-floats pv-container">
              <StatsCard />
              <ProjectCardStack cards={stackProjects} />
              <HeroDecor />
            </div>
          </div>
        </section>
        <BuiltForStrip />
      </div>
      <WaveOverlay initialState={initialState} />
    </div>
  );
}

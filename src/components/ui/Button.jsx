import { forwardRef } from "react";

// One delegated pointermove listener on document for fine pointers (rAF-throttled)
if (typeof window !== "undefined") {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let rafId = 0;
  let lastEvent = null;
  let activeBtn = null;

  const updateGlow = () => {
    rafId = 0;
    const ev = lastEvent;
    if (!ev || !finePointer.matches || reducedMotion.matches) return;

    const btn = ev.target?.closest?.(".btn");
    if (activeBtn && activeBtn !== btn) {
      activeBtn.removeAttribute("data-glow");
    }

    if (!btn || btn.disabled || btn.getAttribute("aria-disabled") === "true") {
      activeBtn = null;
      return;
    }

    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--gx", `${(ev.clientX - rect.left).toFixed(1)}px`);
    btn.style.setProperty("--gy", `${(ev.clientY - rect.top).toFixed(1)}px`);
    btn.setAttribute("data-glow", "true");
    activeBtn = btn;
  };

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) {
        return;
      }
      lastEvent = e;
      if (!rafId) rafId = window.requestAnimationFrame(updateGlow);
    },
    { passive: true }
  );
}

const VARIANT_CLASS = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  whatsapp: "btn-whatsapp",
  "on-dark": "btn-on-dark",
  chip: "btn-chip",
};

const SIZE_CLASS = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
  icon: "btn-icon",
};

const Button = forwardRef(function Button(
  {
    as: Component = "button",
    variant = "primary",
    size = "md",
    icon,
    className = "",
    children,
    ...props
  },
  ref
) {
  const classes = [
    "btn",
    VARIANT_CLASS[variant] || VARIANT_CLASS.primary,
    SIZE_CLASS[size] || "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const finalProps =
    Component === "button" && !props.type ? { ...props, type: "button" } : props;

  return (
    <Component ref={ref} className={classes} {...finalProps}>
      {icon && <span className="btn__icon">{icon}</span>}
      {children}
    </Component>
  );
});

export default Button;

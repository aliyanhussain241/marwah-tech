import { forwardRef } from "react";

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

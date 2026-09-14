import React, { useEffect, useRef } from "react";

// One shared observer for every revealed element on the page
let observer;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
  }
  return observer;
}

/**
 * Fades content up (variant "up") or wipes an image frame open
 * (variant "frame") the first time it scrolls into view.
 */
export default function Reveal({ as: Tag = "div", variant = "up", delay = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return undefined;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const variantClass = variant === "frame" ? "reveal-frame" : "reveal";
  // While a frame is still wiping open, clicks land on this wrapper instead of the
  // clipped content; pass them on to the link or button inside.
  const forwardClick =
    variant === "frame"
      ? (e) => {
          if (e.target !== e.currentTarget) return;
          e.currentTarget.querySelector("a, button")?.click();
        }
      : undefined;
  return (
    <Tag ref={ref} className={`${variantClass} ${className}`} style={{ "--d": `${delay}ms`, ...style }} onClick={forwardClick} {...rest}>
      {children}
    </Tag>
  );
}

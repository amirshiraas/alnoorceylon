import { useEffect, useRef, useState } from "react";

const SPEED = 0.6; // pixels per frame
const RESUME_DELAY = 2500; // ms after a touch before auto-scroll resumes

// Auto-scrolls a horizontal row forever without jumping back to the start.
// Returns [ref, loop]: when `loop` is true the row overflows and the component
// should render its items twice (second copy aria-hidden). The hook then wraps
// the scroll position by exactly one copy's width, which is invisible because
// the two copies look the same.
export default function useAutoScroll() {
  const ref = useRef(null);
  const [loop, setLoop] = useState(false);

  // Decide whether the original items overflow the row.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const check = () => {
      const count = loop ? el.children.length / 2 : el.children.length;
      const first = el.children[0];
      const last = el.children[count - 1];
      if (!first || !last) return;
      const width = last.offsetLeft + last.offsetWidth - first.offsetLeft;
      setLoop(width > el.clientWidth);
    };

    check();
    if (!("ResizeObserver" in window)) return undefined;
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [loop]);

  // Animate while looping.
  useEffect(() => {
    const el = ref.current;
    if (!el || !loop) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame;
    let paused = false;
    let resumeTimer;
    let pos = el.scrollLeft;

    const period = () => {
      const half = el.children.length / 2;
      return el.children[half].offsetLeft - el.children[0].offsetLeft;
    };

    const animate = () => {
      const width = period();
      // Pick up any manual swipe.
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      if (!paused) pos += SPEED;
      if (width > 0) {
        if (pos >= width) pos -= width;
        else if (pos < 0) pos += width;
      }
      if (Math.abs(el.scrollLeft - pos) > 0.1) el.scrollLeft = pos;
      frame = window.requestAnimationFrame(animate);
    };

    const pause = () => {
      window.clearTimeout(resumeTimer);
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    const resumeLater = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(resume, RESUME_DELAY);
    };

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resumeLater);
    el.addEventListener("touchcancel", resumeLater);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resumeLater);
      el.removeEventListener("touchcancel", resumeLater);
    };
  }, [loop]);

  return [ref, loop];
}

import { useEffect, useRef, useState } from "react";

const SPEED = 0.6; // pixels per frame
const RESUME_DELAY = 2500; // ms after a swipe before auto-scroll resumes

// Auto-scrolls a horizontal row forever without jumping back to the start.
// Returns [ref, loop]: when `loop` is true the row overflows and the component
// should render its items twice (second copy aria-hidden).
//
// The row is moved with the CSS `translate` property on each item rather than
// by changing scrollLeft: a large scrollLeft jump makes iOS Safari repaint and
// flash blank, while a translate is composited on the GPU. Wrapping by exactly
// one copy's width is invisible because both copies look the same. `translate`
// is separate from `transform`, so hover effects on the cards keep working.
export default function useAutoScroll() {
  const ref = useRef(null);
  const [loop, setLoop] = useState(false);

  // Decide whether the original items overflow the row.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined; // leave the row as a normal swipeable list
    }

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

    el.classList.add("is-auto-looping");
    el.scrollLeft = 0;

    let frame;
    let offset = 0;
    let hovered = false;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let resumeAt = 0;

    const period = () => {
      const half = el.children.length / 2;
      return el.children[half].offsetLeft - el.children[0].offsetLeft;
    };

    const apply = () => {
      const width = period();
      if (width > 0) offset = ((offset % width) + width) % width;
      const value = `${-offset}px 0`;
      for (const child of el.children) child.style.translate = value;
    };

    const animate = (now) => {
      if (!hovered && !dragging && now >= resumeAt) {
        offset += SPEED;
        apply();
      }
      frame = window.requestAnimationFrame(animate);
    };

    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };

    // Finger / pen swipes move the row by hand.
    const onPointerDown = (event) => {
      if (event.pointerType === "mouse") return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
    };
    const onPointerMove = (event) => {
      if (!dragging || event.pointerId !== pointerId) return;
      offset -= event.clientX - lastX;
      lastX = event.clientX;
      apply();
    };
    const onPointerEnd = (event) => {
      if (event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      resumeAt = performance.now() + RESUME_DELAY;
    };

    // Trackpad horizontal scrolling on desktop.
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      offset += event.deltaX;
      apply();
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerEnd);
    el.addEventListener("pointercancel", onPointerEnd);
    el.addEventListener("wheel", onWheel, { passive: false });
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerEnd);
      el.removeEventListener("pointercancel", onPointerEnd);
      el.removeEventListener("wheel", onWheel);
      el.classList.remove("is-auto-looping");
      for (const child of el.children) child.style.translate = "";
    };
  }, [loop]);

  return [ref, loop];
}

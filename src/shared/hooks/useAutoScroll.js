import { useEffect, useRef, useState } from "react";

const SPEED = 40; // pixels per second
const RESUME_DELAY = 2500; // ms after a swipe before auto-scroll resumes

// Auto-scrolls a horizontal row forever without jumping back to the start.
//
// Returns [viewportRef, trackRef, loop]. The component renders
//   <viewport ref={viewportRef}><track ref={trackRef}>items</track></viewport>
// and, when `loop` is true, renders its items twice (second copy aria-hidden).
//
// How it moves: one requestAnimationFrame loop sets the same transform on
// every card in the same frame, using real elapsed time for a steady speed on
// 60 Hz and 120 Hz screens. Each card is its own small GPU layer.
// Earlier attempts and why they were replaced (all on iOS Safari):
//   - changing scrollLeft: a full-loop jump flashed the row blank;
//   - one Web Animation per card: the animations drifted apart (overlaps);
//   - one Web Animation on the whole track: the track is several thousand
//     pixels wide, and Safari left parts of such a wide layer unpainted.
// Wrapping by exactly one copy's width is invisible because both copies
// look the same.
export default function useAutoScroll() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [loop, setLoop] = useState(false);
  const [period, setPeriod] = useState(0);

  // Decide whether the original items overflow the row, and measure one copy.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined; // leave the row as a normal swipeable list
    }

    const measure = () => {
      const items = track.children;
      const count = loop ? items.length / 2 : items.length;
      const first = items[0];
      const last = items[count - 1];
      if (!first || !last) return;
      const style = getComputedStyle(viewport);
      const available =
        viewport.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      const contentWidth = last.offsetLeft + last.offsetWidth - first.offsetLeft;
      setLoop(contentWidth > available + 1);
      if (loop) {
        // Distance from the first item to its copy: exactly one loop.
        setPeriod(items[count].offsetLeft - first.offsetLeft);
      }
    };

    measure();
    if (!("ResizeObserver" in window)) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [loop]);

  // Animate while looping.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || !loop || period <= 0) return undefined;

    viewport.classList.add("is-auto-looping");
    viewport.scrollLeft = 0;

    const items = Array.from(track.children);
    let offset = 0;
    let last = null;
    let frame;
    let hovered = false;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let resumeAt = 0;

    const apply = () => {
      offset = ((offset % period) + period) % period;
      const value = `translate3d(${-offset}px, 0, 0)`;
      for (const item of items) item.style.transform = value;
    };

    const tick = (now) => {
      if (last !== null && !hovered && !dragging && now >= resumeAt) {
        // Cap the step so a background tab or a long frame never jumps far.
        offset += (SPEED * Math.min(now - last, 100)) / 1000;
        apply();
      }
      last = now;
      frame = window.requestAnimationFrame(tick);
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

    viewport.addEventListener("mouseenter", onEnter);
    viewport.addEventListener("mouseleave", onLeave);
    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerEnd);
    viewport.addEventListener("pointercancel", onPointerEnd);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      for (const item of items) item.style.transform = "";
      viewport.removeEventListener("mouseenter", onEnter);
      viewport.removeEventListener("mouseleave", onLeave);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerEnd);
      viewport.removeEventListener("pointercancel", onPointerEnd);
      viewport.removeEventListener("wheel", onWheel);
      viewport.classList.remove("is-auto-looping");
    };
  }, [loop, period]);

  return [viewportRef, trackRef, loop];
}

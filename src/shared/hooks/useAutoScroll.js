import { useEffect, useRef, useState } from "react";

const SPEED = 40; // pixels per second
const RESUME_DELAY = 2500; // ms after a swipe before auto-scroll resumes

// Auto-scrolls a horizontal row forever without jumping back to the start.
// Returns [ref, loop]: when `loop` is true the row overflows and the component
// should render its items twice (second copy aria-hidden).
//
// The row is moved with a Web Animation of the CSS `translate` property on
// each item rather than by changing scrollLeft: a large scrollLeft jump makes
// iOS Safari repaint and flash blank, while a translate animation runs on the
// GPU compositor. Wrapping by exactly
// one copy's width is invisible because both copies look the same. `translate`
// is separate from `transform`, so hover effects on the cards keep working.
export default function useAutoScroll() {
  const ref = useRef(null);
  const [loop, setLoop] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);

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
      setContentWidth(Math.round(width));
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

    const items = Array.from(el.children);
    const width = items[items.length / 2].offsetLeft - items[0].offsetLeft;
    if (width <= 0) return undefined;

    // One looping animation per item, all driven by the same clock. The
    // browser runs these on the compositor, so they stay smooth even when the
    // page is busy, and timing is based on real time, not frame count.
    const duration = (width / SPEED) * 1000;
    const animations = items.map((item) =>
      item.animate(
        [{ translate: "0 0" }, { translate: `${-width}px 0` }],
        { duration, iterations: Infinity, easing: "linear" },
      ),
    );

    let hovered = false;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let resumeTimer;

    const offset = () =>
      ((animations[0].currentTime ?? 0) / duration) * width;
    const setOffset = (px) => {
      const wrapped = ((px % width) + width) % width;
      const time = (wrapped / width) * duration;
      for (const animation of animations) animation.currentTime = time;
    };
    const pause = () => {
      window.clearTimeout(resumeTimer);
      for (const animation of animations) animation.pause();
    };
    const play = () => {
      if (hovered || dragging) return;
      const time = animations[0].currentTime;
      for (const animation of animations) {
        animation.play();
        animation.currentTime = time;
      }
    };

    const onEnter = () => {
      hovered = true;
      pause();
    };
    const onLeave = () => {
      hovered = false;
      play();
    };

    // Finger / pen swipes move the row by hand.
    const onPointerDown = (event) => {
      if (event.pointerType === "mouse") return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      pause();
    };
    const onPointerMove = (event) => {
      if (!dragging || event.pointerId !== pointerId) return;
      setOffset(offset() - (event.clientX - lastX));
      lastX = event.clientX;
    };
    const onPointerEnd = (event) => {
      if (event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      resumeTimer = window.setTimeout(play, RESUME_DELAY);
    };

    // Trackpad horizontal scrolling on desktop.
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      setOffset(offset() + event.deltaX);
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerEnd);
    el.addEventListener("pointercancel", onPointerEnd);
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.clearTimeout(resumeTimer);
      for (const animation of animations) animation.cancel();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerEnd);
      el.removeEventListener("pointercancel", onPointerEnd);
      el.removeEventListener("wheel", onWheel);
      el.classList.remove("is-auto-looping");
    };
  }, [loop, contentWidth]);

  return [ref, loop];
}

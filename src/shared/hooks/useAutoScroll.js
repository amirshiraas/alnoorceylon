import { useEffect, useRef, useState } from "react";

const SPEED = 40; // pixels per second
const RESUME_DELAY = 2500; // ms after a swipe before auto-scroll resumes

// Auto-scrolls a horizontal row forever without jumping back to the start.
//
// Returns [viewportRef, trackRef, loop]. The component renders
//   <viewport ref={viewportRef}><track ref={trackRef}>items</track></viewport>
// and, when `loop` is true, renders its items twice (second copy aria-hidden).
//
// Only the track moves, with ONE Web Animation of `transform`. The browser
// runs it on the compositor, so it stays smooth while the page is busy, and
// because there is a single moving layer nothing can drift out of step. (An
// earlier version animated every card separately; iOS Safari let those drift
// apart and sometimes stopped drawing them.) Wrapping by exactly one copy's
// width is invisible because both copies look the same.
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

    const duration = (period / SPEED) * 1000;
    const animation = track.animate(
      [
        { transform: "translate3d(0, 0, 0)" },
        { transform: `translate3d(${-period}px, 0, 0)` },
      ],
      { duration, iterations: Infinity, easing: "linear" },
    );

    let hovered = false;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let resumeTimer;

    const offset = () => ((animation.currentTime ?? 0) / duration) * period;
    const setOffset = (px) => {
      const wrapped = ((px % period) + period) % period;
      animation.currentTime = (wrapped / period) * duration;
    };
    const pause = () => {
      window.clearTimeout(resumeTimer);
      animation.pause();
    };
    const play = () => {
      if (hovered || dragging) return;
      animation.play();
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

    viewport.addEventListener("mouseenter", onEnter);
    viewport.addEventListener("mouseleave", onLeave);
    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerEnd);
    viewport.addEventListener("pointercancel", onPointerEnd);
    viewport.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.clearTimeout(resumeTimer);
      animation.cancel();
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

import { useEffect, useRef } from "react";

export default function useAutoScroll() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return undefined;

    let animationId;
    let paused = false;
    const animate = () => {
      if (!paused) {
        const end = slider.scrollWidth - slider.clientWidth - 1;
        slider.scrollLeft = end > 0 && slider.scrollLeft >= end
          ? 0
          : slider.scrollLeft + 0.6;
      }
      animationId = window.requestAnimationFrame(animate);
    };
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };

    slider.addEventListener("mouseenter", pause);
    slider.addEventListener("mouseleave", resume);
    animationId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationId);
      slider.removeEventListener("mouseenter", pause);
      slider.removeEventListener("mouseleave", resume);
    };
  }, []);

  return sliderRef;
}

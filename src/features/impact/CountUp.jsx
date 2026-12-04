import { useEffect, useRef, useState } from "react";

// Splits a display string like "2,000+" into its number and suffix.
function parseCount(value) {
  const match = String(value).match(/^([\d,]+)(.*)$/);
  if (!match) {
    return null;
  }
  return { target: Number(match[1].replace(/,/g, "")), suffix: match[2] };
}

const formatter = new Intl.NumberFormat("en-US");

// Counts from 0 up to the value the first time it scrolls into view.
export default function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const parsed = parseCount(value);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || !parsed) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setCurrent(parsed.target);
      return undefined;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(parsed.target * eased));
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          }
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [parsed?.target, duration]);

  if (!parsed) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {formatter.format(current)}
        {parsed.suffix}
      </span>
    </span>
  );
}

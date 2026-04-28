import { useEffect, useState } from "react";

function RotatingText({ items }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || items.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [items]);

  return <span className="rotating-text">{items[index]}</span>;
}

export default RotatingText;

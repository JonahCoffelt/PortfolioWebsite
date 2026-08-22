import { useEffect, useRef, useState } from "react";

// Adds the reveal class immediately and swaps in is-visible once the element
// scrolls into view. Stops observing after the first reveal so sections do not
// re-animate when scrolling back up.
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible ? "reveal is-visible" : "reveal"];
}

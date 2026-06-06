import { useEffect, useRef, useState } from "react";

// Scroll-reveal wrapper: applies .reveal then .reveal-visible when the element
// enters the viewport (CSS handles the fade + translateY transition).
export default function Reveal({ children, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={style}
      className={`reveal${visible ? " reveal-visible" : ""}${className ? " " + className : ""}`}
    >
      {children}
    </Tag>
  );
}

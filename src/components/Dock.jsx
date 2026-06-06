import { useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { User, BookOpen, GraduationCap, Mail } from "lucide-react";
import { useLang } from "../i18n.jsx";

const ITEMS = [
  { to: "/", label: { en: "About", zh: "关于" }, Icon: User },
  { to: "/research", label: { en: "Research", zh: "研究" }, Icon: BookOpen },
  { to: "/teaching", label: { en: "Teaching & Talks", zh: "教学与演讲" }, Icon: GraduationCap },
  { to: "/contacts", label: { en: "Contact", zh: "联系" }, Icon: Mail },
];

const BASE = 50;
const MAG = 70;
const DISTANCE = 150;

function DockItem({ label, Icon, mouseX, active, onClick }) {
  const ref = useRef(null);
  const { t } = useLang();

  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: BASE };
    return val - rect.x - rect.width / 2;
  });
  const sizeT = useTransform(distance, [-DISTANCE, 0, DISTANCE], [BASE, MAG, BASE]);
  const size = useSpring(sizeT, { mass: 0.1, stiffness: 170, damping: 14 });

  return (
    <motion.button
      ref={ref}
      type="button"
      className={`dock-item${active ? " active" : ""}`}
      style={{ width: size, height: size }}
      onClick={onClick}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <span className="dock-icon">
        <Icon className="dock-svg" />
      </span>
      <motion.span
        className="dock-label"
        variants={{
          rest: { opacity: 0, y: 10, visibility: "hidden" },
          hover: { opacity: 1, y: 0, visibility: "visible" },
        }}
        transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
      >
        {t(label)}
      </motion.span>
    </motion.button>
  );
}

export default function Dock() {
  const navigate = useNavigate();
  const location = useLocation();
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="dock-outer">
      <motion.div
        className="dock-panel"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {ITEMS.map((item) => (
          <DockItem
            key={item.to}
            {...item}
            mouseX={mouseX}
            active={location.pathname === item.to}
            onClick={() => navigate(item.to)}
          />
        ))}
      </motion.div>
    </div>
  );
}

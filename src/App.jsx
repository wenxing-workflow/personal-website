import { useEffect, useState } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LanguageToggle, useLang } from "./i18n.jsx";
import Home from "./pages/Home.jsx";
import Research from "./pages/Research.jsx";
import Teaching from "./pages/Teaching.jsx";
import Contacts from "./pages/Contacts.jsx";
import Honors from "./pages/Honors.jsx";
import { Menu, X } from "lucide-react";

// Subtle fade + slide between routes.
const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

function Page({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  // Start every page at the top (react-router keeps the prior scroll position
  // otherwise, which made Research open part-way down).
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [location.pathname]);

  // Freeze the skill marquees while the user is actively scrolling: an animating
  // compositor layer competes with scroll compositing and causes jank. Pausing
  // it during scroll (resume ~140ms after the last scroll event) keeps scrolling
  // smooth on the marquee-heavy Research page.
  useEffect(() => {
    let timer;
    const onScroll = () => {
      document.body.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => document.body.classList.remove("is-scrolling"), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      document.body.classList.remove("is-scrolling");
    };
  }, []);

  // Static paper backdrop (the original looped bg.mp4 stacked on the WebGL
  // lanyard caused hangs). Set USE_BG_VIDEO = true to restore the video.
  const USE_BG_VIDEO = false;

  return (
    <>
      {USE_BG_VIDEO ? (
        <video autoPlay muted loop playsInline style={{ position: "fixed", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: -1 }}>
          <source src="/bg.mp4" type="video/mp4" />
        </video>
      ) : (
        <div style={{ position: "fixed", inset: 0, zIndex: -1, background: "var(--bg-color)" }} />
      )}

      <header className="site-header">
        <div className="container site-nav">
          <Link className="site-brand" to="/"><span>WM</span><div>Wenxing Ma<small>Quantitative Marketing</small></div></Link>
          <button className="mobile-menu-button" aria-label={t({ en: "Toggle menu", zh: "打开或关闭菜单" })} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? "mobile-open" : ""} aria-label="Main navigation">
            <Link className={location.pathname === "/" ? "active" : ""} to="/">{t({ en: "About", zh: "关于" })}</Link>
            <Link className={location.pathname === "/research" ? "active" : ""} to="/research">{t({ en: "Research", zh: "研究" })}</Link>
            <Link className={location.pathname === "/teaching" ? "active" : ""} to="/teaching">{t({ en: "Teaching", zh: "教学" })}</Link>
            <Link className={location.pathname === "/honors" ? "active" : ""} to="/honors">{t({ en: "Honors", zh: "荣誉" })}</Link>
            <Link className={location.pathname === "/contacts" ? "active" : ""} to="/contacts">{t({ en: "Contact", zh: "联系" })}</Link>
          </nav>
          <LanguageToggle />
        </div>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/research" element={<Page><Research /></Page>} />
            <Route path="/teaching" element={<Page><Teaching /></Page>} />
            <Route path="/honors" element={<Page><Honors /></Page>} />
            <Route path="/contacts" element={<Page><Contacts /></Page>} />
            <Route path="*" element={<Page><Home /></Page>} />
          </Routes>
        </AnimatePresence>
      </main>

      <footer className="container" style={{ textAlign: "center", padding: "3rem 2rem 8rem" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          {t({ en: "© 2026 Wenxing Ma. All rights reserved.", zh: "© 2026 马文星. 保留所有权利。" })}
        </p>
      </footer>

    </>
  );
}

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { useLang } from "../i18n.jsx";

// Paper detail modal — mirrors the original DOM but carries academic fields:
// status badge, venue, authors, details list, "presented at", and links.
export default function Modal({ paper, onClose }) {
  const { t } = useLang();

  // Lock page scroll ONLY while a paper modal is actually open. (Previously this
  // ran on every mount/render and left body overflow:hidden, freezing the whole
  // page's scroll even with no modal open.)
  useEffect(() => {
    if (!paper) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [paper]);

  useEffect(() => {
    if (!paper) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [paper, onClose]);

  return (
    <AnimatePresence>
      {paper && (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header" style={{ height: 60 }}>
              <button className="modal-close" aria-label="Close" onClick={onClose}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              {paper.image && (
                <img className="modal-hero-img" src={paper.image} alt={paper.title} />
              )}
              {paper.jmp && <div className="jmp-badge">{t({ en: "Job Market Paper", zh: "求职论文" })}</div>}
              {!paper.jmp && paper.status && <div className="modal-tag">{t(paper.status)}</div>}
              <h3 className="modal-title">{paper.title}</h3>
              {paper.venue && <div className="modal-venue">{t(paper.venue)}</div>}
              {paper.authors && <div className="modal-authors">{paper.authors}</div>}
              {t(paper.details)?.length > 0 && (
                <div className="modal-details">
                  <ul>
                    {t(paper.details).map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
              {paper.presented && t(paper.presented)?.length > 0 && (
                <div className="modal-presented">
                  <strong>{t({ en: "Presented at:", zh: "已报告于：" })}</strong>
                  <ul>
                    {t(paper.presented).map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {paper.links?.length > 0 && (
                <div className="modal-footer">
                  <div className="project-links">
                    {paper.links.map((l, i) => (
                      <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="project-link">
                        <ExternalLink size={16} /> {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

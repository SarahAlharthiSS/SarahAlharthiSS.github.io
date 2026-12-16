import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHead from "./SectionHead";
import { shared } from "../content";
import { PlayIcon, CodeIcon, ExternalIcon, GitHubIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1];

const LABELS = {
  ltr: { details: "Details", hide: "Hide details", prev: "Previous project", next: "Next project" },
  rtl: { details: "التفاصيل", hide: "إخفاء التفاصيل", prev: "المشروع السابق", next: "المشروع التالي" },
};

function useIsPhone() {
  const query = "(max-width: 640px)";
  const [phone, setPhone] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

const Chevron = ({ open }) => (
  <motion.svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: open ? 180 : 0 }} aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </motion.svg>
);
const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* One project card: coloured side panel + details.
   On phones the bullet points stay folded until "Details" is tapped, so cards stay short. */
function StackCard({ t, p, i, phone, open, onToggle }) {
  const color = shared.projectColors[i];
  const fg = shared.projectFg[i];
  const link = shared.projectLinks[i];
  const L = LABELS[t.dir];
  const showPoints = !phone || open;

  const points = (
    <ul className="pcard__points">
      {p.points.map((pt, k) => (
        <motion.li
          key={pt}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: phone ? k * 0.05 : 0.3 + k * 0.08, ease }}
        >
          {pt}
        </motion.li>
      ))}
    </ul>
  );

  return (
    <div className="stack__slot" style={{ "--i": i }}>
      <motion.article
        className={`pcard ${fg === "#FFFFFF" ? "pcard--dark" : ""}`}
        style={{ "--pc": color, "--pfg": fg }}
        whileHover={phone ? undefined : { y: -6 }}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="pcard__side">
          <motion.span
            className="pcard__num"
            initial={{ opacity: 0, x: t.dir === "rtl" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
          >
            0{i + 1}
          </motion.span>
          <span className="pcard__kind">{p.kind}</span>
          <h3 className="pcard__title" dir="ltr">
            {shared.projectTitles[i]}
          </h3>
          <div className="pcard__tags">
            {shared.projectTags[i].map((tag, k) => (
              <motion.span
                key={tag}
                className="ptag"
                dir="ltr"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.35 + k * 0.06 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
          <span className="pcard__blob" aria-hidden="true" />
        </div>

        <div className="pcard__main">
          <p className="pcard__desc">{p.desc}</p>

          {phone ? (
            <AnimatePresence initial={false}>
              {showPoints && (
                <motion.div
                  key="pts"
                  className="pcard__fold"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  {points}
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            points
          )}

          <div className="pcard__actions">
            {phone && (
              <button type="button" className="pcard__more" onClick={onToggle} aria-expanded={open}>
                {open ? L.hide : L.details}
                <Chevron open={open} />
              </button>
            )}
            {link && (
              <motion.a href={link[0]} target="_blank" rel="noopener noreferrer" className="pcard__link" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
                {{ linkDemo: <PlayIcon />, linkNotebook: <CodeIcon />, linkGithub: <GitHubIcon /> }[link[1]]}
                {t[link[1]]}
                <span className="pcard__arrow" aria-hidden="true">
                  <ExternalIcon />
                </span>
              </motion.a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects({ t }) {
  const phone = useIsPhone();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(-1);
  const total = t.projects.length;
  const L = LABELS[t.dir];

  const step = () => {
    const el = trackRef.current;
    return el && el.firstElementChild ? el.firstElementChild.getBoundingClientRect().width + 16 : 0;
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (!phone || !el) return;
    const s = step();
    if (s) setActive(Math.min(total - 1, Math.round(Math.abs(el.scrollLeft) / s)));
  };
  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const n = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({ left: (t.dir === "rtl" ? -1 : 1) * n * step(), behavior: "smooth" });
    setActive(n);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead eyebrow={t.projEyebrow} title={t.projTitle} color="#FFD034" />
        <div className="stack" ref={trackRef} onScroll={onScroll}>
          {t.projects.map((p, i) => (
            <StackCard key={shared.projectTitles[i]} t={t} p={p} i={i} phone={phone} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>

        {phone && (
          <div className="pnav">
            <button type="button" className="pnav__btn pnav__btn--prev" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={L.prev}>
              <Arrow />
            </button>
            <div className="pnav__dots">
              {t.projects.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`pnav__dot ${active === i ? "is-active" : ""}`}
                  style={{ "--accent": shared.projectColors[i] }}
                  onClick={() => goTo(i)}
                  aria-label={`${i + 1} / ${total}`}
                  aria-current={active === i}
                />
              ))}
            </div>
            <button type="button" className="pnav__btn" onClick={() => goTo(active + 1)} disabled={active === total - 1} aria-label={L.next}>
              <Arrow />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

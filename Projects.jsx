import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import SectionHead from "./SectionHead";
import { shared } from "../content";
import { PlayIcon, CodeIcon, ExternalIcon, GitHubIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1];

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

/* One project card: coloured side panel + details */
function StackCard({ t, p, i }) {
  const color = shared.projectColors[i];
  const fg = shared.projectFg[i];
  const link = shared.projectLinks[i];

  return (
    <div className="stack__slot" style={{ "--i": i }}>
      <motion.article
        className={`pcard ${fg === "#FFFFFF" ? "pcard--dark" : ""}`}
        style={{ "--pc": color, "--pfg": fg }}
        whileHover={{ y: -6 }}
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
          <ul className="pcard__points">
            {p.points.map((pt, k) => (
              <motion.li
                key={pt}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + k * 0.08, ease }}
              >
                {pt}
              </motion.li>
            ))}
          </ul>
          {link && (
            <motion.a
              href={link[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="pcard__link"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              {{ linkDemo: <PlayIcon />, linkNotebook: <CodeIcon />, linkGithub: <GitHubIcon /> }[link[1]]}
              {t[link[1]]}
              <span className="pcard__arrow" aria-hidden="true">
                <ExternalIcon />
              </span>
            </motion.a>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects({ t }) {
  const stackRef = useRef(null);
  const phone = useIsPhone();
  const [active, setActive] = useState(0);

  // Phones: cards scroll sideways — track which one is in view for the dots
  const onScroll = () => {
    const el = stackRef.current;
    if (!phone || !el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 16;
    setActive(Math.min(t.projects.length - 1, Math.round(Math.abs(el.scrollLeft) / step)));
  };
  const goTo = (i) => {
    const el = stackRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 16;
    el.scrollTo({ left: (t.dir === "rtl" ? -1 : 1) * i * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead eyebrow={t.projEyebrow} title={t.projTitle} color="#FFD034" />
        <div className="stack" ref={stackRef} onScroll={onScroll}>
          {t.projects.map((p, i) => (
            <StackCard key={shared.projectTitles[i]} t={t} p={p} i={i} />
          ))}
        </div>
        <div className="projects__dots" role="tablist" aria-label={t.projTitle}>
          {t.projects.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`${i + 1} / ${t.projects.length}`}
              className={`projects__dot ${active === i ? "is-active" : ""}`}
              style={{ "--accent": shared.projectColors[i] }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

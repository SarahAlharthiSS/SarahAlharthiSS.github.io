import { motion } from "motion/react";
import { shared } from "../content";
import { ease } from "./motion";

// Colour per card
const SKILL_COLORS = ["#FFD034", "#1F9AFF", "#FF377A", "#A98BFF"];
// Solid colour for each card's hard shadow (a shadow can't be a gradient)
const SHADOW_COLORS = ["#FFD034", "#1F9AFF", "#FF377A", "#A98BFF"];

const container = (gap = 0.12, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});
const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const pill = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

// Soft light that follows the cursor inside each card
const onMove = (e) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function Skills({ t }) {
  return (
    <section id="skills" className="section section--ink">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
        >
          <h2 className="h2 display is-light">{t.skillsTitle}</h2>
          <motion.span
            className="skills__bar"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            aria-hidden="true"
          />
        </motion.div>

        <motion.div className="skills" variants={container(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
          {t.skillGroups.map((name, i) => {
            const color = SKILL_COLORS[i];
            return (
              <motion.div key={name} className="skill-group" style={{ "--sc": color, "--ss": SHADOW_COLORS[i] }} variants={card} onPointerMove={onMove}>
                <h3 className="skill-group__name display">{name}</h3>
                <motion.div className="skill-group__items" variants={container(0.05, 0.25)}>
                  {shared.skillItems[i].map((s) => (
                    <motion.span key={s} className="skill" dir="ltr" variants={pill}>
                      {s}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div className="soft" variants={container(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
          <motion.span className="soft__title" variants={pill}>
            {t.softTitle}
          </motion.span>
          {t.soft.map((s) => (
            <motion.span key={s} className="soft__item" variants={pill}>
              {s}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

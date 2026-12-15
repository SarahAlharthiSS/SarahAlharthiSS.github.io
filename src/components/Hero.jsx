import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { LINKS } from "../config";
import { LinkedInIcon, DownloadIcon } from "./Icons";
import { ease, fadeUp, stagger } from "./motion";

// Each word rises in from a soft blur, one after another
const word = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};
const Words = ({ text }) =>
  text.split(" ").map((w, i) => (
    <motion.span key={`${w}-${i}`} className="word" variants={word}>
      {w}{" "}
    </motion.span>
  ));

export default function Hero({ t }) {
  const ref = useRef(null);
  const mx = useMotionValue(30);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 70, damping: 20 });
  const sy = useSpring(my, { stiffness: 70, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${sx}% ${sy}%, rgba(31,154,255,0.16), transparent 65%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <section id="top" className="hero" ref={ref} onPointerMove={onMove}>
      <motion.div className="hero__spot" style={{ background: spotlight }} aria-hidden="true" />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container hero__inner">
        <motion.div className="hero__text" initial="hidden" animate="show" variants={stagger(0.12, 0.2)}>
          <motion.h1 className="hero__title display" variants={stagger(0.06)}>
            <span className="line">
              <Words text={t.h1a} />
            </span>
            <span className="line">
              <Words text={t.h1b} />
              <motion.span className="word hero__hl" variants={word}>
                {t.h1hl}
                <motion.span
                  className="hero__underline"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1.3, ease }}
                  aria-hidden="true"
                />
              </motion.span>{" "}
              <Words text={t.h1c} />
            </span>
          </motion.h1>

          <motion.p className="hero__desc" variants={fadeUp}>
            {t.heroDesc}
          </motion.p>

          <motion.div className="hero__ctas" variants={fadeUp}>
            <motion.a href="#projects" className="btn btn--yellow btn--lg btn--shine" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              {t.ctaProjects}
            </motion.a>
            <motion.a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--lg"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <LinkedInIcon size={20} /> LinkedIn
            </motion.a>
            <motion.a
              href={LINKS.cv}
              download
              className="btn btn--outline btn--lg"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <DownloadIcon size={20} /> {t.ctaCV}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a href="#about" className="hero__scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <span>{t.scroll}</span>
        <motion.span className="hero__mouse" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} aria-hidden="true" />
      </motion.a>
    </section>
  );
}

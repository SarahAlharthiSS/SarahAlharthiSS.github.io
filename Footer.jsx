import { motion } from "motion/react";
import { ArrowUpIcon } from "./Icons";

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="display footer__name">{t.name}</span>
        <div className="footer__end">
          <span>{t.footer}</span>
          <motion.a href="#top" className="footer__top" aria-label={t.backTop} whileHover={{ y: -4 }}>
            <ArrowUpIcon />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}

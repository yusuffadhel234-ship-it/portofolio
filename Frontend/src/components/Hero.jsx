import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiArrowDown } from "react-icons/fi";
import ProfilePhoto from "./ProfilePhoto";
import TerminalTyping from "./TerminalTyping";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
        <p className="hero-greeting"><span>$</span> Hello, World! I'm</p>
        <h1 className="glitch" data-text="Yusuf Fadheel Syahriansyah">Yusuf Fadheel<br />Syahriansyah</h1>
        <div className="hero-roles">
          <TerminalTyping items={["Informatics Engineering", "Web Developer", "Problem Solver"]} />
        </div>
        <p className="hero-location"><span>⌖</span> Pekalongan, Central Java</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">View Projects <span>→</span></a>
          <a className="btn btn-secondary" href="#contact">Contact Me</a>
        </div>
        <div className="social-links" aria-label="Tautan sosial">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
          <a href="mailto:yusuf@example.com" aria-label="Email"><FiMail /></a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <ProfilePhoto />
      </motion.div>
      <a className="scroll-cue" href="#about" aria-label="Geser ke bagian About"><FiArrowDown /></a>
    </section>
  );
}

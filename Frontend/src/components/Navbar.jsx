import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Contact", "contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Navigasi utama">
      <a className="nav-logo" href="#home" aria-label="Beranda Yusuf">
        <span>Y</span>FS<span className="logo-dot">_</span>
      </a>
      <button className="nav-toggle" type="button" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <span>0{links.findIndex((item) => item[1] === id) + 1}</span>{label}
          </a>
        ))}
      </div>
    </nav>
  );
}

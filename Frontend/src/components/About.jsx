import useScrollReveal from "../hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();
  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="section-heading"><span>01</span><h2>About Me</h2><div /></div>
      <div className="terminal-window">
        <div className="terminal-bar">
          <div><span className="dot red" /><span className="dot yellow" /><span className="dot green" /></div>
          <p>yusuffadhel234@gmail.com: ~</p>
        </div>
        <div className="terminal-body">
          <p><span className="prompt">$</span> whoami</p>
          <div className="terminal-answer">
            <p>Yusuf Fadheel Syahriansyah</p>
            <p>Mahasiswa Informatics Engineering universitas muhammadiyah yogyakarta dari kab Pekalongan, Jawa Tengah.</p>
            <p>Saya tertarik membangun pengalaman web yang elegan, cepat, dan berguna—mengubah masalah kompleks menjadi solusi digital yang mudah digunakan.</p>
          </div>
          <p><span className="prompt">$</span> cat interests.txt</p>
          <div className="tag-list">
            <span>Full-Stack Development</span><span>UI/UX Design</span><span>Problem Solving</span><span>Web Development</span><span>Analytics Data</span>
          </div>
          <p><span className="prompt">$</span> <span className="cursor">▌</span></p>
        </div>
      </div>
    </section>
  );
}
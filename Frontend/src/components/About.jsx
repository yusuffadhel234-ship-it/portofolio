import useScrollReveal from "../hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();
  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="section-heading"><span>01</span><h2>PROFILE SAYA</h2><div /></div>
      <div className="terminal-window">
        <div className="terminal-bar">
          <div><span className="dot red" /><span className="dot yellow" /><span className="dot green" /></div>
          <p>yusuffadhel234@gmail.com: ~</p>
        </div>
        <div className="terminal-body">
          <p><span className="prompt">$</span> Perkenalan singkat mengenai saya</p>
          <div className="terminal-answer">
            <p>Yusuf Fadheel Syahriansyah</p>
            <p> Hai, Perkenalkan nama saya Yusuf Fadheel Syahriansyah dan saya berasal dari Kab. Pekalongan dan saya Mahasiswa Informatic Engineering at University Muhammadiyah Yogyakrata berbidang di bagian Web. Development, UI/UX Design dan Software Engineering.</p>
            <p>saya tertarik dengan Software Engineering dan saya focus dengan dimana UI/UX Design dan Web.Development.</p>
          </div>
          <p><span className="prompt">$</span> bidang yang saya kuasai</p>
          <div className="tag-list">
            <span>Full-Stack Development</span><span>UI/UX Design</span><span>Problem Solving</span><span>Web Development</span><span>Analytics Data</span>
          </div>
          <p><span className="prompt">$</span> <span className="cursor">▌</span></p>
        </div>
      </div>
    </section>
  );
}
import { useEffect, useState } from "react";
import { FiCode, FiServer, FiTool, FiUsers } from "react-icons/fi";
import { getSkills } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

const icons = { Frontend: FiCode, Backend: FiServer, Tools: FiTool, "Soft Skills": FiUsers };

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    getSkills()
      .then((response) => setSkills(response.data))
      .catch(() => setSkills([
        { category: "Frontend", name: "HTML & CSS", level: 90 },
        { category: "Frontend", name: "JavaScript", level: 82 },
        { category: "Backend", name: "Node.js", level: 76 },
        { category: "Tools", name: "Git & GitHub", level: 85 },
        { category: "Soft Skills", name: "Communication", level: 88 },
      ]))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["Frontend", "Backend", "Tools", "Soft Skills"];
  return (
    <section className="section" id="skills" ref={ref}>
      <div className="section-heading"><span>02</span><h2>Technical Skills</h2><div /></div>
      {loading ? <p className="status-text">Memuat data skill...</p> : (
        <div className="skills-grid">
          {categories.map((category) => {
            const Icon = icons[category];
            const items = skills.filter((item) => item.category === category);
            return (
              <article className="skill-card" key={category}>
                <div className="skill-card-title"><Icon /><h3>{category}</h3></div>
                {items.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div><span>{skill.name}</span><span>{skill.level}%</span></div>
                    <div className="progress-track"><span style={{ "--level": `${skill.level}%` }} /></div>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

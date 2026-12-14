import { useMemo } from "react";

export default function ParticleBackground() {
  const symbols = useMemo(
    () => Array.from({ length: 24 }, (_, index) => ({
      id: index,
      left: `${(index * 37) % 100}%`,
      delay: `${(index % 8) * -1.3}s`,
      duration: `${12 + (index % 7)}s`,
      text: index % 3 === 0 ? "</>" : index % 2 === 0 ? "01" : "101"
    })),
    []
  );

  return (
    <div className="particle-background" aria-hidden="true">
      <div className="cyber-grid" />
      {symbols.map((item) => (
        <span
          key={item.id}
          className="code-particle"
          style={{ left: item.left, animationDelay: item.delay, animationDuration: item.duration }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}

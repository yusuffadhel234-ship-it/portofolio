import useTypewriter from "../hooks/useTypewriter";

export default function TerminalTyping({ items }) {
  const text = useTypewriter(items);
  return (
    <span className="terminal-type" aria-live="polite">
      {text}<span className="cursor" aria-hidden="true">|</span>
    </span>
  );
}

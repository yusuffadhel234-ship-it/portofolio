import { useEffect, useState } from "react";

export default function useTypewriter(words, speed = 70, pause = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const complete = text === word;
    const empty = text === "";
    const delay = complete ? pause : deleting ? speed / 2 : speed;
    const timer = window.setTimeout(() => {
      if (complete) setDeleting(true);
      else if (deleting && empty) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

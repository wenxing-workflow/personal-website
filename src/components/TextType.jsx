import { useEffect, useRef, useState } from "react";

// Typewriter effect (reactbits "TextType"). Types each string out character by
// character; with multiple strings it pauses, deletes, and moves to the next.
// Cursor blinks via the .text-type__cursor--hidden toggle.
export default function TextType({
  text,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseDuration = 1600,
  loop = false,
  cursorCharacter = "_",
  className = "",
  showCursor = true,
}) {
  const strings = Array.isArray(text) ? text : [text];
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);
  const timer = useRef();

  // Blinking cursor
  useEffect(() => {
    const b = setInterval(() => setBlink((v) => !v), 500);
    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    const current = strings[idx % strings.length];
    const done = display === current;
    const empty = display === "";

    let delay = deleting ? deletingSpeed : typingSpeed;

    if (!deleting && done) {
      // finished typing this string
      if (strings.length === 1 && !loop) return; // type once, stop
      timer.current = setTimeout(() => setDeleting(true), pauseDuration);
      return;
    }
    if (deleting && empty) {
      setDeleting(false);
      setIdx((i) => i + 1);
      return;
    }

    timer.current = setTimeout(() => {
      setDisplay((prev) =>
        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer.current);
  }, [display, deleting, idx]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span className={`text-type ${className}`}>
      {display}
      {showCursor && (
        <span className={`text-type__cursor${blink ? "" : " text-type__cursor--hidden"}`}>
          {cursorCharacter}
        </span>
      )}
    </span>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/** Characters on split-flap tiles; a tile flips when its character changes. */
export default function Flaps({ text }: { text: string }) {
  const prev = useRef(text);
  const [flip, setFlip] = useState<boolean[]>([]);
  useEffect(() => {
    const before = prev.current.padStart(text.length, " ");
    setFlip([...text].map((c, k) => c !== before[k]));
    prev.current = text;
    const t = setTimeout(() => setFlip([]), 420);
    return () => clearTimeout(t);
  }, [text]);
  return (
    <span className="flaps inline-flex gap-1">
      {[...text].map((c, k) => (
        <span key={`${k}-${text.length}`} className="flap" data-flip={flip[k] ? "true" : "false"}>{c}</span>
      ))}
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";

const words = [
  "an aspiring business analyst🎓",
  "a problem solver🤓",
  "a flutist🪈",
  "a travel enthusiast⛰️",
  "a cat person🐈"
];

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex];

  useEffect(() => {
    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1800;
    }

    const timeout = setTimeout(() => {
      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((previous) => (previous + 1) % words.length);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else {
        setCharIndex((previous) =>
          previous + (isDeleting ? -1 : 1)
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentWord]);

  return (
    <p className="text-xl font-medium sm:text-2xl">
      <span aria-hidden="true" className="motion-reduce:hidden">
        I&apos;m{" "}
        <span className="text-antique-gold">
          {currentWord.slice(0, charIndex)}
        </span>
        <span className="animate-pulse text-antique-gold">|</span>
      </span>

      <span className="sr-only motion-reduce:not-sr-only">
        I&apos;m a Business Analytics student.
      </span>
    </p>
  );
}
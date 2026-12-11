"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1800;
const PAUSE_MS = 300;

/**
 * Loops through roles with a typewriter effect: types the role, holds,
 * deletes it, then moves to the next. Reduced-motion users get the
 * first role statically. Screen readers get the full list once.
 */
export default function RoleRotator({ roles }: { roles: string[] }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (roles.length < 2) {
      setText(roles[0] ?? "");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      if (document.hidden) {
        timer = window.setTimeout(tick, 500);
        return;
      }
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer = window.setTimeout(tick, HOLD_MS);
        } else {
          timer = window.setTimeout(tick, TYPE_MS);
        }
        return;
      }
      charIndex -= 1;
      setText(current.slice(0, charIndex));
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timer = window.setTimeout(tick, PAUSE_MS);
      } else {
        timer = window.setTimeout(tick, DELETE_MS);
      }
    };

    timer = window.setTimeout(tick, PAUSE_MS);
    return () => clearTimeout(timer);
  }, [roles]);

  if (roles.length < 2) {
    return <span className="text-foreground">{roles[0]}</span>;
  }

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="text-foreground">
        {text}
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-foreground" />
      </span>
    </>
  );
}

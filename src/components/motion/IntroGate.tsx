"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const READINESS_TIMEOUT_MS = 400;

// The original loader's greetings, in order. Full cycle sets the pace:
// 8 × STEP_MS + END_PAUSE_MS, so the intro always plays out completely.
const GREETINGS = [
  "Hello", // English
  "آداب", // Urdu
  "Привет", // Russian
  "مرحبًا", // Arabic
  "Hola", // Spanish
  "हेलो", // Hindi
  "Bonjour", // French
  "Ciao", // Italian
];
const STEP_MS = 250;
const END_PAUSE_MS = 300;
const EXIT_MS = 600;

function timeout(ms: number): Promise<void> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, ms);
  return promise;
}

async function waitForReadiness(imageSelector: string): Promise<void> {
  const pending: Promise<unknown>[] = [];

  if (typeof document !== "undefined" && "fonts" in document) {
    pending.push(document.fonts.ready.catch(() => undefined));
  }

  const image = document.querySelector<HTMLImageElement>(imageSelector);
  if (image) {
    pending.push(image.decode().catch(() => undefined));
  }

  await Promise.race([Promise.all(pending), timeout(READINESS_TIMEOUT_MS)]);
}

interface IntroGateProps {
  children: ReactNode;
  imageSelector?: string;
}

export default function IntroGate({
  children,
  imageSelector = "[data-intro-image]",
}: IntroGateProps) {
  const [showIntro, setShowIntro] = useState(false);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  // Honest gating: the overlay mounts on load and only starts its exit
  // once the full greeting cycle has played AND the page is ready
  // (fonts + hero image, with a timeout cap). Reduced-motion users
  // skip it entirely. (Client-side navigation doesn't remount the
  // layout, so this fires only on real loads.)
  useEffect(() => {
    let cancelled = false;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      return;
    }

    setShowIntro(true);
    waitForReadiness(imageSelector).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [imageSelector]);

  useEffect(() => {
    if (!showIntro || leaving || index >= GREETINGS.length - 1) return;
    const t = setTimeout(() => setIndex((i) => i + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [showIntro, leaving, index]);

  useEffect(() => {
    if (!showIntro || leaving || index < GREETINGS.length - 1 || !ready) {
      return;
    }
    const t = setTimeout(() => setLeaving(true), END_PAUSE_MS);
    return () => clearTimeout(t);
  }, [showIntro, leaving, index, ready]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setGone(true), EXIT_MS + 100);
    return () => clearTimeout(t);
  }, [leaving]);

  return (
    <>
      {showIntro && !gone ? (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background"
          initial={{ y: "0%" }}
          animate={leaving ? { y: "-100%" } : { y: "0%" }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative flex h-[1.2em] w-full items-center justify-center overflow-hidden text-center text-5xl font-bold text-foreground md:text-6xl">
            <AnimatePresence initial={false}>
              <motion.p
                key={index}
                className="absolute inset-x-0"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.12, ease: "easeOut" }}
              >
                {GREETINGS[index]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
      {children}
    </>
  );
}

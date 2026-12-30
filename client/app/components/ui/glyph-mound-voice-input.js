
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export default function GlyphMoundVoiceInput({
  phrase = "Your invoices are ready. Start managing your business smarter.",
  autoPlay = true,
  height = 150,
  className = "",
  onTranscript,
}) {
  const words = useMemo(
    () => phrase.trim().split(/\s+/).filter(Boolean),
    [phrase]
  );

  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const startRef = useRef(0);

  const [visibleWords, setVisibleWords] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [seconds, setSeconds] = useState(0);

  const begin = useCallback(() => {
    startRef.current = performance.now();
    setVisibleWords(0);
    setSeconds(0);
    setPhase("listening");
  }, []);

  // Word-by-word text animation
  useEffect(() => {
    if (!autoPlay) return;

    begin();
  }, [autoPlay, begin, phrase]);

  useEffect(() => {
    let frame;
    let lastWord = -1;
    let reported = false;

    const animate = (now) => {
      const elapsed = (now - startRef.current) / 1000;

      const startDelay = 0.8;
      const wordInterval = 0.32;

      const currentWord = Math.min(
        words.length,
        Math.max(0, Math.floor((elapsed - startDelay) / wordInterval) + 1)
      );

      if (currentWord !== lastWord) {
        lastWord = currentWord;
        setVisibleWords(currentWord);
      }

      if (elapsed < 0.8 + words.length * wordInterval) {
        setPhase("listening");
        setSeconds(Math.floor(elapsed));
      } else if (elapsed < 0.8 + words.length * wordInterval + 2) {
        setPhase("thinking");
      } else {
        setPhase("done");

        if (!reported) {
          reported = true;
          onTranscript?.(phrase);
        }
      }

      if (autoPlay && elapsed > 0.8 + words.length * wordInterval + 5) {
        begin();
        lastWord = -1;
        reported = false;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [autoPlay, words.length, phrase, onTranscript, begin]);

  // Decorative glyph mound animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf;
    let width = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      width = container.clientWidth;
      h = height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = h * dpr;
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const characters =
      ".,:;~-=+*#%&8$BMW@JUYXCLQ0Zmwqpdbkhao";

    const draw = () => {
      raf = requestAnimationFrame(draw);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, h);

      const center = width / 2;
      const time = performance.now() / 1000;

      const rows = 10;
      const cols = Math.floor(width / 6);

      ctx.font = "8px monospace";
      ctx.textAlign = "center";

      for (let c = 0; c < cols; c++) {
        const x = c * 6 + 3;
        const distance = Math.abs(x - center) / (width * 0.34);

        const mound = Math.max(0, 1 - distance);

        const wave =
          Math.sin(time * 2 + c * 0.35) * 5;

        const moundHeight = mound * 65 + wave;

        for (let r = 0; r < rows; r++) {
          const y = h - 5 - r * 7;

          if (r * 7 > moundHeight) continue;

          if (Math.random() > 0.72) continue;

          const char =
            characters[
              Math.floor(Math.random() * characters.length)
            ];

          ctx.fillStyle = `rgba(255,255,255,${
            0.25 + Math.random() * 0.5
          })`;

          ctx.fillText(char, x, y);
        }
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [height]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        height,
        background: "transparent",
      }}
    >
      {/* Main animated sentence */}
      <div className="absolute left-0 right-0 top-1 z-10 flex flex-wrap justify-center gap-x-[5px] gap-y-1 px-3 text-center text-[15px] font-medium leading-7 text-white sm:text-base">
        {words.map((word, index) => (
          <span
            key={`${index}-${word}`}
            style={{
              opacity: index < visibleWords ? 1 : 0,
              transform:
                index < visibleWords
                  ? "translateY(0)"
                  : "translateY(13px)",
              transition:
                "opacity 450ms ease, transform 450ms cubic-bezier(.2,.8,.2,1)",
            }}
          >
            {word}
          </span>
        ))}
      </div>

      {/* Decorative glyph animation only */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
      />

      {/* Listening status beside mic */}
      <div className="absolute bottom-5 right-[65px] z-20 flex items-center gap-2 text-xs text-white/60">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            phase === "listening"
              ? "animate-pulse bg-white"
              : "bg-white/40"
          }`}
        />

        {phase === "listening"
          ? `Listening... 0:${String(seconds).padStart(2, "0")}`
          : phase === "thinking"
            ? "Processing..."
            : "Ready"}
      </div>

      {/* Microphone button */}
      <button
        type="button"
        onClick={begin}
        aria-label="Replay animation"
        className="absolute bottom-3 right-2 z-30 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        {phase === "listening" ? (
          <span className="h-3 w-3 rounded-[2px] bg-white" />
        ) : (
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="2" width="6" height="13" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0" />
            <path d="M12 18v4" />
          </svg>
        )}
      </button>
    </div>
  );
}

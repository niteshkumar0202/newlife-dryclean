"use client";

import { useEffect, useState } from "react";

const bubbles = [
  { left: "3%", size: 26, delay: "0s", duration: "12s" },
  { left: "10%", size: 44, delay: "1s", duration: "13s" },
  { left: "18%", size: 32, delay: "2s", duration: "11s" },
  { left: "27%", size: 60, delay: "0.5s", duration: "14s" },
  { left: "36%", size: 28, delay: "3s", duration: "10s" },
  { left: "45%", size: 74, delay: "1.5s", duration: "15s" },
  { left: "54%", size: 38, delay: "2.5s", duration: "12s" },
  { left: "63%", size: 52, delay: "0.8s", duration: "14s" },
  { left: "72%", size: 28, delay: "3.5s", duration: "11s" },
  { left: "81%", size: 64, delay: "1.2s", duration: "15s" },
  { left: "90%", size: 36, delay: "2.2s", duration: "12s" },
  { left: "96%", size: 24, delay: "4s", duration: "10s" },
];

const snowflakes = [
  { left: "4%", size: 13, delay: "0s", duration: "6.8s" },
  { left: "12%", size: 18, delay: "1.4s", duration: "7.4s" },
  { left: "21%", size: 11, delay: "2.2s", duration: "6.2s" },
  { left: "31%", size: 16, delay: "0.8s", duration: "7.8s" },
  { left: "42%", size: 12, delay: "3s", duration: "6.6s" },
  { left: "53%", size: 19, delay: "1.8s", duration: "7.2s" },
  { left: "64%", size: 13, delay: "2.8s", duration: "6.4s" },
  { left: "75%", size: 17, delay: "0.4s", duration: "7.6s" },
  { left: "86%", size: 12, delay: "2.4s", duration: "6.9s" },
  { left: "94%", size: 15, delay: "1s", duration: "7.1s" },
];

export default function BackgroundBubbles() {
  const [phase, setPhase] = useState<"snow" | "bubbles" | "done">("snow");

  useEffect(() => {
    const snowTimer = setTimeout(() => setPhase("bubbles"), 7000);
    const hideTimer = setTimeout(() => setPhase("done"), 17000);

    return () => {
      clearTimeout(snowTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {phase === "snow" && (
        <div className="snowfall-layer" aria-hidden="true">
          {snowflakes.map((flake, index) => (
            <span
              key={index}
              className="snowflake"
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      )}

      {phase === "bubbles" && (
        <>
          {bubbles.map((bubble, index) => (
            <span
              key={index}
              className="bubble-3d"
              style={{
                left: bubble.left,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
              }}
            >
              <span className="bubble-highlight" />
              <span className="bubble-glow" />
            </span>
          ))}
        </>
      )}

      <style jsx>{`
        .snowfall-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), transparent 65%);
        }

        .snowflake {
          position: absolute;
          top: -2rem;
          color: rgba(255, 255, 255, 0.92);
          line-height: 1;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.9), 0 2px 10px rgba(23, 63, 53, 0.24);
          animation-name: fallSnow;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }

        @keyframes fallSnow {
          0% {
            transform: translate3d(0, -8vh, 0) rotate(0deg);
            opacity: 0;
          }
          12% {
            opacity: 0.92;
          }
          50% {
            transform: translate3d(22px, 52vh, 0) rotate(180deg);
            opacity: 0.84;
          }
          100% {
            transform: translate3d(-18px, 112vh, 0) rotate(360deg);
            opacity: 0;
          }
        }

        .bubble-3d {
          position: absolute;
          bottom: -140px;
          border-radius: 50%;
          opacity: 0;

          background: radial-gradient(
            circle at 30% 25%,
            rgba(255, 255, 255, 0.98) 0%,
            rgba(255, 255, 255, 0.65) 10%,
            rgba(186, 230, 253, 0.55) 28%,
            rgba(125, 211, 252, 0.38) 50%,
            rgba(56, 189, 248, 0.25) 68%,
            rgba(14, 116, 144, 0.32) 88%,
            rgba(8, 47, 73, 0.42) 100%
          );

          border: 1.5px solid rgba(224, 242, 254, 0.95);

          box-shadow:
            inset 8px 8px 16px rgba(255, 255, 255, 0.8),
            inset -10px -12px 18px rgba(8, 47, 73, 0.28),
            inset 2px -2px 8px rgba(14, 165, 233, 0.28),
            0 6px 16px rgba(14, 165, 233, 0.22);

          backdrop-filter: blur(2px);
          overflow: hidden;

          animation-name: riseBubble3D;
          animation-timing-function: linear;
          animation-iteration-count: infinite;

          will-change: transform, opacity;
        }

        .bubble-highlight {
          position: absolute;
          top: 14%;
          left: 18%;
          width: 28%;
          height: 18%;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.95);
          filter: blur(1px);
          transform: rotate(-25deg);

          box-shadow:
            0 0 6px rgba(255, 255, 255, 0.8),
            0 0 12px rgba(255, 255, 255, 0.35);
        }

        .bubble-glow {
          position: absolute;
          bottom: 10%;
          right: 12%;
          width: 35%;
          height: 35%;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(56, 189, 248, 0.28) 0%,
            rgba(14, 165, 233, 0.12) 45%,
            transparent 75%
          );

          filter: blur(2px);
        }

        @keyframes riseBubble3D {
          0% {
            transform: translateY(0) translateX(0) scale(0.72) rotate(0deg);
            opacity: 0;
          }

          8% {
            opacity: 0.9;
          }

          25% {
            transform: translateY(-25vh) translateX(18px) scale(0.9)
              rotate(5deg);
            opacity: 0.95;
          }

          50% {
            transform: translateY(-52vh) translateX(-22px) scale(1)
              rotate(-4deg);
            opacity: 0.88;
          }

          75% {
            transform: translateY(-82vh) translateX(18px) scale(1.06)
              rotate(6deg);
            opacity: 0.75;
          }

          92% {
            opacity: 0.5;
          }

          100% {
            transform: translateY(-120vh) translateX(-14px) scale(1.12)
              rotate(10deg);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .snowfall-layer {
            display: none;
          }

          .bubble-3d {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

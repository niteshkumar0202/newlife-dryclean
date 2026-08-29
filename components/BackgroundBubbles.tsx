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

export default function BackgroundBubbles() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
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

      <style jsx>{`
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
          .bubble-3d {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
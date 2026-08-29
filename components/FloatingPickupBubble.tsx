"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function FloatingPickupBubble() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-32px)] max-w-sm -translate-x-1/2 md:left-auto md:right-6 md:w-auto md:translate-x-0">
      <div className="relative overflow-hidden rounded-3xl border border-[#C99A2E]/30 bg-[#173F35] px-5 py-4 text-white shadow-2xl animate-[bubbleUp_0.7s_ease-out]">
        <button
          onClick={() => setVisible(false)}
          aria-label="Close pickup message"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X size={15} />
        </button>

        <a
          href="https://wa.me/919507111333?text=Hi%20NewLife%20Dryclean%2C%20I%20would%20like%20to%20book%20a%20home%20pickup."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 pr-5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#16835F]">
            <MessageCircle size={24} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#EBCB77]">
              Doorstep Service
            </p>
            <p className="mt-1 text-base font-semibold leading-tight">
              Need Dry Cleaning?
            </p>
            <p className="mt-1 text-sm text-white/75">
              Book your home pickup on WhatsApp →
            </p>
          </div>
        </a>
      </div>

      <style jsx>{`
        @keyframes bubbleUp {
          0% {
            opacity: 0;
            transform: translateY(80px) scale(0.85);
          }
          70% {
            transform: translateY(-7px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
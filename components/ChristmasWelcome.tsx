"use client";

import Link from "next/link";
import { ArrowRight, Gift, Snowflake, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "newlife-christmas-welcome-seen";

export default function ChristmasWelcome() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Continue showing the greeting when storage is unavailable.
    }

    const timer = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function close() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // The modal can still be dismissed without storage access.
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#102F29]/75 px-4 py-6 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="christmas-welcome-title"
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#EBCB77]/45 bg-[#173F35] text-white shadow-[0_30px_100px_rgba(0,0,0,.35)]"
      >
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#B42318]/45 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#C99A2E]/30 blur-3xl" />

        <button
          type="button"
          onClick={close}
          aria-label="Close Christmas greeting"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-[#FFE9A8]"
        >
          <X size={18} />
        </button>

        <div className="relative px-7 pb-7 pt-10 text-center sm:px-12 sm:pb-10 sm:pt-12">
          <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#B42318] text-white shadow-xl ring-8 ring-[#FFE8E8]/20">
            <Gift size={38} strokeWidth={1.8} />
            <Snowflake size={18} strokeWidth={2.2} className="absolute -right-3 -top-3 text-[#FFE9A8]" />
            <Sparkles size={16} className="absolute -bottom-2 -left-3 text-[#FFE9A8]" />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[.24em] text-[#FFE9A8]">
            A Christmas wish from NewLife
          </p>
          <h2 id="christmas-welcome-title" className="mt-3 font-serif text-4xl font-semibold tracking-[-.03em] sm:text-5xl">
            Merry Christmas!
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-white/80 sm:text-lg">
            To all our customers and families: may your celebrations be filled
            with joy, warmth, and beautifully fresh moments.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#pickup"
              onClick={close}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B42318] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#8F1D16] focus:outline-none focus:ring-2 focus:ring-[#FFE9A8] focus:ring-offset-2 focus:ring-offset-[#173F35]"
            >
              Book festive care
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={close}
              className="rounded-full px-5 py-3 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#FFE9A8]"
            >
              Continue browsing
            </button>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-black/10 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[.16em] text-white/55">
          With love, NewLife Dryclean · Ranchi
        </div>
      </div>
    </div>
  );
}

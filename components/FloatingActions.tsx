"use client";

import { MessageCircle, Phone, ShoppingBag, Sparkles } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 grid grid-cols-3 gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl md:hidden">

      <a
        href="tel:+919507111333"
        className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#FFF7DF] px-2 py-3 text-xs font-semibold text-[#B42318] ring-1 ring-[#EBCB77]/45"
      >
        <span className="relative grid h-8 w-8 place-items-center rounded-full bg-[#B42318] text-white shadow-sm">
          <Phone size={17} />
          <Sparkles
            size={12}
            strokeWidth={2.5}
            className="absolute -right-2 -top-2 text-[#C99A2E]"
            aria-hidden="true"
          />
        </span>
        Call
      </a>

      <a
        href="https://wa.me/919507111333"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3 text-xs font-semibold text-gray-700"
      >
        <MessageCircle size={19} className="text-green-600" />
        WhatsApp
      </a>

      <a
        href="#pickup"
        className="flex flex-col items-center justify-center gap-1 rounded-xl bg-emerald-600 px-2 py-3 text-xs font-semibold text-white"
      >
        <ShoppingBag size={19} />
        Book Pickup
      </a>

    </div>
  );
}

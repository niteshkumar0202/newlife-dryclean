"use client";

import { useMemo, useState } from "react";

type PriceItem = {
  item: string;
  premium: string;
  basic: string;
  unit?: string;
};

const priceItems: PriceItem[] = [
  { item: "Shirt / T-Shirt / Top", premium: "110", basic: "70" },
  { item: "Pant", premium: "120", basic: "80" },
  { item: "Coat / Blazer", premium: "270", basic: "190" },
  { item: "Bundi (N. Coat / Waist Coat / H-Jacket)", premium: "250", basic: "170" },
  { item: "Gents Suit 2 Pc. (Coat & Pant)", premium: "390", basic: "270" },
  { item: "Gents Suit 3 Pc. (Coat + Pant & Bundi)", premium: "550", basic: "400" },
  { item: "Jacket / Sweatshirt", premium: "270", basic: "190" },
  { item: "Jacket (Rexin / Rubber / Leatherite)", premium: "400", basic: "400" },
  { item: "Jacket (Leather)", premium: "400", basic: "400" },
  { item: "Long Coat / Over Coat", premium: "380", basic: "380" },
  { item: "Half Sweater", premium: "150", basic: "150" },
  { item: "Full Sweater / Pullover / Cardigan / Shrug", premium: "160", basic: "160" },
  { item: "Shawl (Small / Medium)", premium: "150–170", basic: "150–170" },
  { item: "Shawl / Chaddar (Big)", premium: "180–200", basic: "180–200" },
  { item: "Blanket / Quilt / Duvet / Comforter – Single", premium: "450–600", basic: "350–500" },
  { item: "Blanket / Quilt / Duvet / Comforter – Double", premium: "600–900", basic: "500–700" },
  { item: "Muffler / Cap", premium: "100", basic: "100" },
  { item: "Saree (As Applicable)", premium: "180–500", basic: "130–350" },
  { item: "Blouse (As Applicable)", premium: "80–150", basic: "50–80" },
  { item: "Pyjama / Salwar / Track Pants / Chudidar", premium: "120", basic: "70" },
  { item: "Kurta", premium: "130–300", basic: "80–180" },
  { item: "Dupatta", premium: "70–200", basic: "50–150" },
  { item: "Ghaghra Suit 2 Pc", premium: "400–900", basic: "400–900" },
  { item: "Ghaghra Suit 3 Pc", premium: "600–2000", basic: "600–2000" },
  { item: "Bridal Gown", premium: "2000–2500", basic: "2000–2500" },
  { item: "Ladies Gown / Long Kurta", premium: "400–600", basic: "400–600" },
  { item: "Ladies Suit 2 Pc", premium: "200–500", basic: "140–350" },
  { item: "Ladies Suit 3 Pc", premium: "350–900", basic: "250–500" },
  { item: "Jumpsuit", premium: "250", basic: "250" },
  { item: "Kurti / Kameez", premium: "130–250", basic: "130–250" },
  { item: "Dhoti", premium: "180–250", basic: "180–250" },
  { item: "Towel", premium: "100–150", basic: "100–150" },
  { item: "Bedsheet (Single)", premium: "150–200", basic: "150–200" },
  { item: "Bedsheet (Double)", premium: "250–300", basic: "250–300" },
  { item: "Pillow", premium: "300–400", basic: "300–400" },
  { item: "Pillow Cover", premium: "100–150", basic: "100–150" },
  { item: "Tie / Bow / Scarf", premium: "60–100", basic: "60–100" },
  { item: "Hand Gloves", premium: "80", basic: "80" },
  { item: "Curtain", premium: "150–1000", basic: "150–1000" },
  { item: "Carpet", premium: "50", basic: "50", unit: "sq. ft." },
  { item: "Sherwani (Light / Medium / Heavy)", premium: "300–600", basic: "300–600" },
  { item: "Car Seat Cover (5–8 Seater)", premium: "600–1200", basic: "600–1200" },
  { item: "Soft Toys", premium: "250–500", basic: "250–500" },
  { item: "Shoes (Sports / Leather)", premium: "350–450", basic: "350–450" },
  { item: "Ladies Bag (Fabric / Leather)", premium: "450–600", basic: "450–600" },
  { item: "Hankerchief / Socks / Belt-Cotton", premium: "70", basic: "70" },
  { item: "Bath Robe", premium: "160", basic: "160" },
  { item: "Sofa Cover (1–2–3 Seater)", premium: "200–300", basic: "200–300" },
  { item: "Sofa Cushion Cover", premium: "90", basic: "90" },
  { item: "Wash & Fold", premium: "110", basic: "110", unit: "kg" },
  { item: "Wash & Steam Press", premium: "180", basic: "180", unit: "kg" },
];

function money(value: string, unit?: string) {
  return `₹${value}${unit ? ` / ${unit}` : ""}`;
}

export default function PricingEstimator() {
  const [selectedItem, setSelectedItem] = useState(priceItems[0].item);
  const selected = useMemo(
    () => priceItems.find((entry) => entry.item === selectedItem) ?? priceItems[0],
    [selectedItem]
  );

  const field =
    "w-full rounded-xl border border-[#173F35]/15 bg-white px-4 py-3 text-base text-[#172033] outline-none focus:border-[#16835F] focus:ring-4 focus:ring-[#16835F]/10";

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#173F35]/10 bg-[#FFFCF5] p-6 shadow-sm md:p-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">Transparent Pricing</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#173F35]">Check Our Prices</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#53657A]">
          Select an item to view NewLife Dryclean&apos;s Premium Dryclean and Basic Cleaning rates.
        </p>
      </div>

      <label className="mt-7 block text-sm font-semibold text-[#173F35]">
        Select item
        <select
          className={`${field} mt-2`}
          value={selectedItem}
          onChange={(e) => setSelectedItem(e.target.value)}
        >
          {priceItems.map((entry) => (
            <option key={entry.item} value={entry.item}>{entry.item}</option>
          ))}
        </select>
      </label>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#16835F]/20 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-[#53657A]">Premium Dryclean</p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#173F35]">
            {money(selected.premium, selected.unit)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#C9A868]/35 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-[#53657A]">Basic Cleaning</p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#173F35]">
            {money(selected.basic, selected.unit)}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-[#173F35] px-5 py-4 text-sm text-white">
        <strong>{selected.item}</strong>
        <span className="mt-1 block text-white/80">Same-day express service: +30% where available.</span>
      </div>

      <p className="mt-4 text-xs leading-5 text-[#53657A]">
        Prices are indicative and may vary based on fabric, design, size, condition and service requirements.
        Final pricing is confirmed by NewLife Dryclean. Home pickup is available for eligible orders; minimum order ₹1,000.
      </p>
    </div>
  );
}

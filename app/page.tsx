import HomeHeroCarousel from "@/components/HomeHeroCarousel";
import BackgroundBubbles from "@/components/BackgroundBubbles";
import FloatingPickupBubble from "@/components/FloatingPickupBubble";

import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Wind,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingActions from "@/components/FloatingActions";
import PickupForm from "@/components/PickupForm";
import BeforeAfter from "@/components/BeforeAfter";
import PricingEstimator from "@/components/PricingEstimator";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import ChristmasBadge, { ChristmasCelebrationMark } from "@/components/ChristmasBadge";
import ChristmasWelcome from "@/components/ChristmasWelcome";

import {
  GOOGLE_BUSINESS_URL,
  SITE_URL,
  branches,
} from "@/lib/site";

const services = [
  {
    icon: Sparkles,
    image: "/services/dry-cleaning.jpg",
    title: "Dry Cleaning",
    text: "Professional cleaning for delicate, premium and special-occasion garments.",
    href: "/dry-cleaning-ranchi",
  },
  {
    icon: Wind,
    image: "/services/steam-pressing.jpg",
    title: "Steam Press",
    text: "Crisp steam finishing for garments that are neat, fresh and ready to wear.",
    href: "/steam-press-ranchi",
  },
  {
    icon: ShieldCheck,
    image: "/services/garment-polish.jpg",
    title: "Garment Polish",
    text: "Finishing care to refresh selected garments and improve presentation.",
    href: "/garment-polish-ranchi",
  },
  {
    icon: Sparkles,
    image: "/services/darning-repair.jpg",
    title: "Darning & Repair",
    text: "Thoughtful mending for tears, snags and worn areas in clothes you value.",
    href: "/darning-ranchi",
  },
];

const steps = [
  {
    no: "01",
    title: "Booking",
    image: "/how-it-works/booking.png",
    alt: "Book a NewLife Dryclean pickup through the website or WhatsApp",
  },
  {
    no: "02",
    title: "Pickup",
    image: "/how-it-works/pickup.png",
    alt: "NewLife Dryclean pickup team collecting garments from a customer",
  },
  {
    no: "03",
    title: "Care",
    image: "/how-it-works/care.png",
    alt: "Professional garment cleaning and fabric care at NewLife Dryclean",
  },
  {
    no: "04",
    title: "Quality Check",
    image: "/how-it-works/quality-check.png",
    alt: "NewLife Dryclean team inspecting a finished garment before packing",
  },
  {
    no: "05",
    title: "Return",
    image: "/how-it-works/return.png",
    alt: "Clean garments being returned to a NewLife Dryclean customer",
  },
];

const faqs = [
  [
    "Do you offer pickup and delivery?",
    "Yes. Request home pickup through the booking form or WhatsApp. Availability and timing are confirmed by the NewLife team.",
  ],
  [
    "How long does dry cleaning usually take?",
    "Turnaround depends on garment type and service. Time-sensitive or express requirements should be confirmed with the branch before booking.",
  ],
  [
    "Can you handle bridal and designer wear?",
    "Yes. Bridal wear, lehengas, sarees and designer garments are part of NewLife's specialist garment-care offering.",
  ],
  [
    "Where are your branches?",
    "NewLife Dryclean operates at Old H.B. Road, Kanke and Kadru in Ranchi.",
  ],
  [
    "How is pricing decided?",
    "Pricing depends on garment type, service, fabric, embellishment and condition. The estimator gives only an approximate amount.",
  ],
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DryCleaningOrLaundry",
        "@id": `${SITE_URL}/#business`,
        name: "NewLife Dryclean",
        url: SITE_URL,
        telephone: "+91-9507111333",
        areaServed: {
          "@type": "City",
          name: "Ranchi",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: {
            "@type": "Answer",
            text: a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader />
      <ChristmasWelcome />

      {/* MOBILE HERO CAROUSEL */}
      <div className="sm:hidden">
        <HomeHeroCarousel />
      </div>

      <section
        aria-label="Christmas celebrations"
        className="border-y border-[#E8C98D] bg-gradient-to-r from-[#FFF7DF] via-[#FFFDF8] to-[#FFE8E8] px-6 py-4 sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ChristmasCelebrationMark />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#B42318]">
                  Christmas celebrations
                </p>
                <ChristmasBadge />
              </div>
              <p className="mt-1 text-sm text-[#173F35]/75">
                Fresh, festive care for every Christmas outfit.
              </p>
            </div>
          </div>
          <Link
            href="#pickup"
            className="inline-flex items-center gap-2 rounded-full bg-[#B42318] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#8F1D16]"
          >
            Book festive care
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <main className="relative z-10 text-[#172033]">
        {/* DESKTOP / TABLET HERO */}
        <section className="relative hidden min-h-[620px] overflow-hidden sm:flex sm:items-center">
          {/* BACKGROUND IMAGE */}
          <Image
            src="/hero/desktop-hero-background.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#173F35]/95 via-[#173F35]/78 to-[#173F35]/20" />

          {/* SUBTLE GOLD/GREEN LIGHT */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(201,154,46,.18),transparent_32%),radial-gradient(circle_at_15%_85%,rgba(22,131,95,.20),transparent_35%)]" />

          {/* HERO CONTENT */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-8 py-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#77D6C1]">
                Ranchi&apos;s Garment-Care Specialists
              </p>

              <h1 className="mt-5 font-serif text-6xl font-semibold leading-[1.02] tracking-[-.02em] text-white lg:text-7xl">
                We Clean,
                <br />
                You Relax.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
                Professional dry cleaning and garment care for the clothes you
                value most — from everyday wear to sarees, suits, bridal
                lehengas and designer outfits.
              </p>

              <p className="mt-5 text-sm font-semibold text-[#DDF7F2]">
                Sarees • Lehengas • Suits • Blazers • Bridal Wear • Designer
                Outfits
              </p>

              {/* CLICKABLE CTA BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#book-pickup"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16835F] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#087A63]"
                >
                  <Truck size={17} />
                  Book a Pickup
                </Link>

                <a
                  href="https://wa.me/919507111333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 bg-white/10 px-7 py-4 text-sm font-bold text-white shadow-lg backdrop-blur transition hover:bg-white hover:text-[#173F35]"
                >
                  <MessageCircle size={17} />
                  WhatsApp Us
                </a>
              </div>

              {/* TRUST STATS */}
              <div className="mt-10 flex flex-wrap gap-8 border-t border-white/20 pt-7">
                <div>
                  <strong className="block font-serif text-3xl text-white">
                    3
                  </strong>
                  <span className="text-xs text-white/70">
                    Ranchi Branches
                  </span>
                </div>

                <div>
                  <strong className="block font-serif text-3xl text-white">
                    4
                  </strong>
                  <span className="text-xs text-white/70">
                    Core Services
                  </span>
                </div>

                <div>
                  <strong className="block font-serif text-3xl text-white">
                    7
                  </strong>
                  <span className="text-xs text-white/70">
                    Days a Week*
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-white/60">
                *Confirm current branch hours before visiting.
              </p>
            </div>
          </div>
        </section>

        {/* QUICK TRUST STRIP */}
        <section className="border-b border-[#173F35]/10 bg-white px-5 py-6 sm:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DDF7F2] text-[#16835F]">
                <ShieldCheck size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#173F35]">
                  Expert Fabric Care
                </p>
                <p className="mt-0.5 text-xs text-[#53657A]">
                  Professional handling
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DDF7F2] text-[#16835F]">
                <Truck size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#173F35]">
                  Home Pickup
                </p>
                <p className="mt-0.5 text-xs text-[#53657A]">
                  Minimum order ₹1,000
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DDF7F2] text-[#16835F]">
                <Sparkles size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#173F35]">
                  4 Core Services
                </p>
                <p className="mt-0.5 text-xs text-[#53657A]">
                  Complete garment care
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DDF7F2] text-[#16835F]">
                <MapPin size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#173F35]">
                  3 Ranchi Branches
                </p>
                <p className="mt-0.5 text-xs text-[#53657A]">
                  Old H.B. Road • Kanke • Kadru
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
                Our Services
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
                Care designed around your garments.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, image, title, text, href }) => (
                <Link
                  href={href}
                  key={title}
                  className="group overflow-hidden rounded-3xl border border-[#173F35]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={image}
                      alt={`${title} at NewLife Dryclean`}
                      fill
                      sizes="(max-width:1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <div className="relative grid h-12 w-12 place-items-center rounded-full bg-[#DDF7F2] text-[#16835F]">
                      <Icon size={20} />
                      <ChristmasBadge compact className="absolute -right-3 -top-3" />
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#173F35]">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#53657A]">
                      {text}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-[#16835F]">
                      Know more
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {[
                "Sarees",
                "Lehengas",
                "Suits",
                "Blazers",
                "Jackets",
                "Bridal Wear",
                "Designer Wear",
                "Curtains",
                "Blankets",
              ].map((x) => (
                <span
                  key={x}
                  className="rounded-full bg-[#DDF7F2] px-4 py-2 text-xs font-semibold text-[#173F35]"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* BEFORE & AFTER */}
        <section
          id="results"
          className="bg-[#FFFCF5] px-6 py-20 sm:px-8"
        >
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
              Before & After
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
              See the difference.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#53657A]">
              Drag the slider to compare a visibly soiled shirt with a clean,
              finished result.
            </p>

            <div className="mt-10">
              <BeforeAfter />
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
              Pricing Preview
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
              Get a quick estimate.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#53657A]">
              Use this as a planning estimate; final pricing is confirmed by
              NewLife after garment assessment.
            </p>

            <PricingEstimator />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="process"
          className="bg-[#FFFCF5] px-6 py-20 sm:px-8"
        >
          <div className="mx-auto max-w-7xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
              How It Works
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
              From pickup to fresh return.
            </h2>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
              {steps.map((step, index) => (
                <div key={step.no} className="relative min-w-0">
                  <div className="group overflow-hidden rounded-2xl border border-[#173F35]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="relative aspect-[1.08/1] w-full overflow-hidden bg-white">
                      <Image
                        src={step.image}
                        alt={step.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-contain transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="pointer-events-none flex justify-center py-3 lg:absolute lg:-right-4 lg:top-1/2 lg:z-10 lg:-translate-y-1/2 lg:py-0">
                      <div className="grid h-8 w-8 place-items-center rounded-full border border-[#16835F]/20 bg-[#FFFCF5] text-[#16835F] shadow-sm">
                        <ArrowRight
                          size={17}
                          className="rotate-90 lg:rotate-0"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-[#53657A]">
              Book your pickup, hand over your garments, let our team care for
              them, complete a quality check, and receive them fresh and ready
              to wear.
            </p>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
                Garment Gallery
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
                Freshly cared for. Ready to wear.
              </h2>
            </div>

            <div className="mt-10 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                [
                  "/clean-garments-covered.jpg",
                  "Freshly cleaned garments in transparent protective covers",
                ],
                [
                  "/garment-protective-cover.jpg",
                  "Clean garment protected after finishing",
                ],
                [
                  "/shirt-after-clean.png",
                  "Clean white shirt after garment care",
                ],
                ["/newdrycleaner.jpg", "Professional dry cleaning presentation"],
                ["/drycleaner.png", "Garment care service"],
                ["/team-garment-care.webp", "Professional garment finishing"],
              ].map(([src, alt], idx) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-2xl shadow-sm ${
                    idx === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width:1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section
          id="reviews"
          className="bg-[#FFFCF5] px-6 py-20 sm:px-8"
        >
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
              Google Reviews
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
              Trust real customer feedback.
            </h2>

            <ReviewsCarousel googleUrl={GOOGLE_BUSINESS_URL} />
          </div>
        </section>

        {/* BRANCHES */}
        <section id="branches" className="px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
                Our Branches
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
                Three convenient Ranchi locations.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {branches.map((b) => (
                <div
                  key={b.slug}
                  className="rounded-3xl border border-[#173F35]/10 bg-white p-7 shadow-sm"
                >
                  <MapPin className="text-[#16835F]" size={24} />

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#173F35]">
                    {b.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#53657A]">
                    {b.address.join(", ")}
                  </p>

                  <Link
                    href={`/locations/${b.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#16835F]"
                  >
                    View location
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK PICKUP */}
        <section
          id="book-pickup"
          className="bg-[#173F35] px-6 py-20 sm:px-8"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#77D6C1]">
                Book Home Pickup
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-white">
                Your clothes. Our care.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#DDF7F2]">
                Share the essentials now and continue the booking with our team
                on WhatsApp.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-[#DDF7F2]">
                <li>— Doorstep pickup coordination</li>
                <li>— Service confirmation on WhatsApp</li>
                <li>— Minimum home-pickup order ₹1,000</li>
              </ul>
            </div>

            <PickupForm />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-[#FFFCF5] px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#16835F]">
                FAQs
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#173F35]">
                Good to know.
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {faqs.map(([q, a]) => (
                <details
                  key={q}
                  className="group rounded-2xl border border-[#173F35]/10 bg-white p-5"
                >
                  <summary className="cursor-pointer list-none font-semibold text-[#173F35]">
                    {q}
                  </summary>

                  <p className="mt-3 text-sm leading-7 text-[#53657A]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#16835F] px-6 py-16 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#DDF7F2]">
            Ready When You Are
          </p>

          <h2 className="mt-3 font-serif text-4xl font-semibold">
            Let&apos;s give your garments a fresh start.
          </h2>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#book-pickup"
              className="rounded-md bg-white px-7 py-3.5 text-sm font-bold text-[#173F35]"
            >
              Book a Pickup
            </Link>

            <a
              href="https://wa.me/919507111333"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/60 px-7 py-3.5 text-sm font-bold"
            >
              WhatsApp Us
            </a>
          </div>
        </section>

        <FloatingPickupBubble />
      </main>

      <BackgroundBubbles />

      <SiteFooter />

      <FloatingActions />
    </>
  );
}

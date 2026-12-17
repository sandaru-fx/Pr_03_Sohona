"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Quote, ShieldCheck, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type ReviewCategory = "all" | "elders" | "families" | "communities";

type ReviewItem = {
  id: string;
  category: Exclude<ReviewCategory, "all">;
  name: string;
  initials: string;
  role: string;
  horizon: string;
  image: string;
  imageAlt: string;
  highlight: string;
  quote: string;
};

const CATEGORIES: { id: ReviewCategory; label: string }[] = [
  { id: "all", label: "All Stories" },
  { id: "elders", label: "Elders" },
  { id: "families", label: "Families" },
  { id: "communities", label: "Communities" },
];

const REVIEWS: ReviewItem[] = [
  {
    id: "nihal-kusuma",
    category: "elders",
    name: "Nihal & Kusuma Perera",
    initials: "NP",
    role: "Parents & Grandparents · Colombo",
    horizon: "100-Year Horizon",
    image: "/feature-voice.jpg",
    imageAlt: "Warm light and preserved family voice memories",
    highlight: "Our grandchildren can hear our real voices decades from now.",
    quote:
      "We wanted our grandchildren to hear our real voices and read our life advice long after we are gone. Setting up the 6-digit PIN and recording our messages took less than twenty minutes, and knowing it stays private inside our family gives us real peace of mind.",
  },
  {
    id: "sanduni",
    category: "families",
    name: "Sanduni Jayawardena",
    initials: "SJ",
    role: "Daughter · Kandy",
    horizon: "50-Year Horizon",
    image: "/feature-family.jpg",
    imageAlt: "Family remembrance gathering",
    highlight: "A calm sanctuary instead of noisy public social feeds.",
    quote:
      "After my father passed, we didn't want his photos and stories lost in a public social media feed. Mathaka QR gave us a calm, respectful place where relatives can scan the plaque at home, listen to his voice, and leave thoughtful tributes.",
  },
  {
    id: "ven-dhammaratana",
    category: "communities",
    name: "Ven. Dhammaratana Thero",
    initials: "DT",
    role: "Community Coordinator · Galle",
    horizon: "Community Partner",
    image: "/feature-privacy.jpg",
    imageAlt: "Private vault lock symbolizing family data protection",
    highlight: "Families trust it because staff never see their private memories.",
    quote:
      "Families trust this because temple staff never see their private memories. We simply create the profile and hand over the setup link — the family keeps the PIN and full control.",
  },
  {
    id: "rohan-dilani",
    category: "families",
    name: "Rohan & Dilani Fernando",
    initials: "RF",
    role: "Family · Negombo",
    horizon: "25-Year Horizon",
    image: "/hero-photos.jpg",
    imageAlt: "Timeless lifetime family photographs",
    highlight: "400 words of wisdom and five cherished youth photographs.",
    quote:
      "My mother wrote 400 words of advice for our kids and uploaded five favorite photos from her youth. Whenever the children scan her QR frame, they feel connected to her story in a quiet, dignified way.",
  },
  {
    id: "chaminda",
    category: "families",
    name: "Chaminda Wijesinghe",
    initials: "CW",
    role: "Son · Kurunegala",
    horizon: "50-Year Horizon",
    image: "/feature-words.jpg",
    imageAlt: "Handwritten family notes and advice",
    highlight: "Simple for elders, with a lifetime manage link for updates.",
    quote:
      "Simple enough for elders, secure enough for the whole family. Being able to update photos later using the Secret Manage Link without needing email accounts or passwords is a huge relief.",
  },
  {
    id: "anoma",
    category: "elders",
    name: "Anoma Senanayake",
    initials: "AS",
    role: "Grandmother · Matara",
    horizon: "100-Year Horizon",
    image: "/hero-box.jpg",
    imageAlt: "Keepsake memorial box and heirloom memories",
    highlight: "A two-minute blessing recorded for my newborn granddaughter.",
    quote:
      "I recorded a two-minute blessing in my own voice for my newborn granddaughter to hear when she grows up. That single feature makes Mathaka QR priceless to our family.",
  },
];

export function ReviewsClient() {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 600], [0, 160]);
  const opacityHero = useTransform(scrollY, [0, 320], [1, 0]);

  const [selectedCategory, setSelectedCategory] = useState<ReviewCategory>("all");

  const filteredReviews =
    selectedCategory === "all"
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === selectedCategory);

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <main className="flex flex-1 flex-col overflow-hidden bg-[#0B0D0F] text-[#F5F1E8]">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[calc(100vh-6rem)] overflow-hidden border-b border-border">
        <motion.div style={{ y: yHero }} className="absolute inset-0 z-0">
          <Image
            src="/reviews-hero.jpg"
            alt="Sri Lankan grandparents and family smiling together over a photo album at golden hour"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-[center_35%] brightness-[1.08] contrast-[1.05]"
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,13,15,0.75)_100%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full max-w-3xl bg-gradient-to-r from-[#0B0D0F]/95 via-[#0B0D0F]/70 to-transparent sm:w-[60%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 bg-gradient-to-t from-[#0B0D0F] to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1600px] flex-col justify-center px-4 pt-20 pb-16 sm:px-6 lg:px-8 sm:pt-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold drop-shadow-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Family &amp; Elder Reflections
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-5 font-sans text-5xl font-semibold tracking-tight text-white sm:text-7xl sm:leading-[1.1] drop-shadow-xl"
            >
              Trusted across
              <br />
              <span className="text-gold">generations.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200 drop-shadow-lg sm:text-xl"
            >
              Real reflections from grandparents leaving wisdom behind, families
              honoring loved ones, and communities protecting private memories.
            </motion.p>

            {/* Quick satisfaction strip */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6"
            >
              <div>
                <div className="flex items-center gap-1.5 text-gold">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <span className="text-xl font-bold text-white sm:text-2xl">5.0</span>
                </div>
                <p className="mt-1 text-xs text-gray-300">Family Peace of Mind</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">100%</p>
                <p className="mt-1 text-xs text-gray-300">PIN-Controlled Privacy</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">25–100 yrs</p>
                <p className="mt-1 text-xs text-gray-300">Preservation Horizons</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div style={{ opacity: opacityHero }} className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex h-12 w-8 justify-center rounded-full border-2 border-white/20 pt-2"
          >
            <div className="h-2 w-2 rounded-full bg-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. FEATURED ELDER SPOTLIGHT */}
      <section className="relative border-b border-border bg-[#0B0D0F] py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid overflow-hidden rounded-[2.5rem] border border-gold/25 bg-gradient-to-br from-[#16191E] to-[#0D0F12] shadow-2xl lg:grid-cols-12"
          >
            <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-[420px]">
              <Image
                src="/hero-plaque-v8.jpg"
                alt="Mathaka QR memorial plaque with candle and family photograph"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#16191E]/90" />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-14">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                  Featured Reflection
                </span>
                <span className="text-xs text-gray-400">100-Year Horizon · Colombo</span>
              </div>

              <Quote className="mt-6 h-8 w-8 text-gold/50" />
              <blockquote className="mt-4 font-serif text-2xl leading-relaxed text-white sm:text-3xl">
                “When my grandchildren scan our plaque fifty years from now, I want them to hear my voice wishing them courage — and read the values that carried our family through hard times.”
              </blockquote>

              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/15 font-semibold text-gold">
                  NP
                </div>
                <div>
                  <p className="font-semibold text-white">Nihal &amp; Kusuma Perera</p>
                  <p className="text-sm text-gray-400">
                    Recorded 2m Voice Note · 5 Photos · 450 Words of Life Advice
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FILTERABLE REVIEWS GRID WITH CARD IMAGERY */}
      <section className="relative border-b border-border bg-[#0E1013] py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                Verified Reflections
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Stories from families &amp; elders
              </h2>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                      active
                        ? "border-gold bg-gold text-black shadow-lg shadow-gold/15"
                        : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-gold/40 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#14171B] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                {/* Card visual banner */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={review.image}
                    alt={review.imageAlt}
                    fill
                    className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171B] via-[#14171B]/35 to-transparent" />

                  <div className="absolute inset-x-6 top-5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-md">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/60 px-3 py-1 text-xs font-medium text-gold backdrop-blur-md">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {review.horizon}
                    </span>
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <h3 className="font-serif text-xl font-medium leading-snug text-white">
                      “{review.highlight}”
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
                      {review.quote}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-sm font-semibold text-gold">
                      {review.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{review.name}</p>
                      <p className="text-xs text-gray-400 sm:text-sm">{review.role}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="relative overflow-hidden bg-[#0B0D0F] py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent p-10 text-center shadow-2xl backdrop-blur-3xl sm:p-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Start Your Family Legacy
            </p>
            <h2 className="mt-4 font-sans text-3xl font-semibold text-white sm:text-5xl">
              Preserve your elder&apos;s wisdom before it fades
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-gray-300 sm:text-xl">
              Speak with us to create a dignified Mathaka QR memorial — private by PIN, built to endure for decades.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gold px-10 font-sans text-base font-semibold text-black transition-transform hover:scale-105"
              >
                Contact Us Today
              </Link>
              <Link
                href="/packages"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-8 font-sans text-base font-medium text-white transition-colors hover:border-gold hover:text-gold"
              >
                Explore Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

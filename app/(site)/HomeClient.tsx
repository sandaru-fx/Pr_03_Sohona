"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  HeartHandshake,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  Lock,
  MessageSquareHeart,
  Mic,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PackageLimits } from "@/lib/packages";

type PackageItem = {
  id: string;
  name: string;
  description?: string | null;
  retentionYears: number;
};

interface HomeClientProps {
  packages: PackageItem[];
  limits: PackageLimits;
}

const HORIZON_DESCRIPTIONS: Record<number, { subtitle: string; summary: string }> = {
  25: {
    subtitle: "Generational Bridge",
    summary:
      "Designed to carry an elder's voice, photographs, and life advice across a full generation of children and young grandchildren.",
  },
  50: {
    subtitle: "Multi-Generational Legacy",
    summary:
      "Built for two generations ahead — ensuring grandchildren who grow up years later can still hear their grandparents' stories.",
  },
  100: {
    subtitle: "Century Family Heritage",
    summary:
      "Our longest horizon — preserving family roots, elder wisdom, and priceless memories for great-grandchildren a century from now.",
  },
};

const FAQ_ITEMS = [
  {
    q: "Can an elder set up their memories and life advice while still alive?",
    a: "Yes. Many elders use Mathaka QR while they are living to record their voice, share favorite youth-to-elder photographs, and write life advice ('upades') for their children and future grandchildren. It can also be created by family members after a loved one has passed.",
  },
  {
    q: "Who can see the memorial when someone scans the QR code?",
    a: "The family decides. You can keep the QR page open for respectful visitors and relatives, or enable a 6-digit Family PIN gate so only people who know the PIN can open the photos, voice notes, video, and written advice.",
  },
  {
    q: "Can the organization or admin read our private stories or view our photos?",
    a: "No. Organization admins only create the name-only profile, assign the retention package, and hand over the one-time setup link and QR code. Private statements, photos, voice recordings, videos, and comments are completely hidden from admin accounts.",
  },
  {
    q: "Can we edit, add, or replace memories and advice later on?",
    a: "Yes. Once setup is completed, the family receives a private Secret Manage Link. Using that link together with the 6-digit PIN, the family can update written statements, replace photos/media, toggle the public PIN lock, or moderate comments anytime.",
  },
  {
    q: "How do the 25, 50, and 100-year packages differ?",
    a: "All packages include the exact same memory capacity — 5 photos, 1 minute of video, 2 minutes of audio, 500 words of story & life advice, and 10 family comment slots. Only the guaranteed retention horizon (25, 50, or 100 years) changes, starting from the day family setup is completed.",
  },
  {
    q: "What happens if someone tries to guess our 6-digit PIN?",
    a: "Every memorial is protected with Argon2id PIN hashing and rate limiting. After 5 incorrect PIN attempts, the profile automatically locks for 15 minutes to prevent unauthorized access.",
  },
];

export function HomeClient({ packages, limits }: HomeClientProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <main className="flex flex-1 flex-col overflow-hidden bg-[#0B0D0F]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-6rem)] overflow-hidden border-b border-border">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <Image
            src="/hero-plaque-v8.jpg"
            alt="Mathaka QR memorial plaque with candle, flowers, and sunset frame"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-[72%_45%] sm:object-[65%_45%]"
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0B0D0F]/95 via-[#0B0D0F]/70 to-[#0B0D0F]/15 sm:w-[65%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#0B0D0F] to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1600px] flex-col justify-center px-4 pt-20 pb-16 sm:px-6 lg:px-8 sm:pt-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-md sm:p-10 [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Living Legacy for Future Generations
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-5 font-sans text-5xl font-bold tracking-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl"
            >
              Mathaka <span className="text-gold">QR</span>
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-5 font-sans text-2xl font-medium leading-snug tracking-tight text-gray-100 sm:text-3xl md:text-4xl md:leading-snug"
            >
              An elder&apos;s memories &amp; wisdom.
              <br />
              Preserved privately for generations.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl font-sans text-base leading-7 text-gray-300 drop-shadow-md sm:text-lg sm:leading-8"
            >
              Give grandparents and elders a quiet digital home to leave behind
              cherished photographs, their real voice, video messages, and
              heartfelt life advice — accessible anytime when family scans
              their personal QR plaque.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-gold px-8 font-sans text-base font-semibold text-black transition-all hover:scale-105"
              >
                <span className="relative z-10">Create a Memorial</span>
                <div className="absolute inset-0 z-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
              <Link
                href="/packages"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 bg-black/40 px-8 font-sans text-base font-medium text-white backdrop-blur-md transition-all hover:border-gold hover:bg-white/10"
              >
                Explore Packages
              </Link>
              <Link
                href="/about"
                className="inline-flex h-14 items-center justify-center rounded-full border border-transparent px-4 font-sans text-base font-medium text-gray-300 transition-colors hover:text-gold"
              >
                Learn More →
              </Link>
            </motion.div>

            {/* Trust highlights bar */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 text-xs text-gray-300 sm:grid-cols-4 sm:text-sm"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                <span>25–100 Yr Horizons</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-gold" />
                <span>6-Digit Family PIN</span>
              </div>
              <div className="flex items-center gap-2">
                <Mic className="h-4 w-4 shrink-0 text-gold" />
                <span>Voice, Video &amp; Photos</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-gold" />
                <span>Wisdom &amp; Life Advice</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div style={{ opacity }} className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex h-12 w-8 justify-center rounded-full border-2 border-white/20 pt-2"
          >
            <div className="h-2 w-2 rounded-full bg-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. WHY LEAVE A LIVING LEGACY */}
      <section className="relative overflow-hidden border-b border-border bg-[#0B0D0F]">
        <div className="mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="lg:col-span-6"
            >
              <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                The Heart of Mathaka QR
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                So future generations never lose the voice and wisdom of their elders.
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-gray-300">
                Every elder carries decades of lessons, family history, quiet sacrifices, and values earned through a lifetime. Too often, those stories fade or get buried inside forgotten phones and noisy social feeds.
              </motion.p>
              <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-gray-400">
                Mathaka QR turns remembrance into an enduring family bridge. Whether prepared by an elder today or lovingly curated by their children, scanning a single QR code lets grandchildren and great-grandchildren see how they looked, hear their voice, and read the life advice they left behind.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Wisdom That Guides",
                    desc: "Up to 500 words of personal life advice, blessings, and family values for those still walking forward.",
                  },
                  {
                    title: "Zero Social Media Noise",
                    desc: "No public timelines, advertisements, algorithms, or follower counts — only quiet, dignified remembrance.",
                  },
                ].map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                  >
                    <h3 className="font-semibold text-gold">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">
                      {point.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="relative lg:col-span-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#121518] shadow-2xl">
                <Image
                  src="/feature-family.jpg"
                  alt="Generations remembering loved ones together"
                  fill
                  className="object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F] via-[#0B0D0F]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Generational Connection
                  </p>
                  <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                    “A grandparent&apos;s advice shouldn&apos;t disappear with time — it belongs with the children who come after.”
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (4 CLEAR STEPS) */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              How Mathaka QR works
            </motion.p>
            <motion.h2 variants={fadeUp} className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Four simple steps from today to generations ahead
            </motion.h2>
            <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
              No complicated logins or public social profiles. Everything works with a unique QR plaque, a private setup link, and a 6-digit family PIN.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: QrCode,
                title: "Create Profile & Unique QR",
                body: "Our team or partner organization creates a name-only memorial, selects a 25, 50, or 100-year horizon, and issues a one-time family setup link and unique QR code.",
              },
              {
                icon: BookOpen,
                title: "Add Memories & Life Advice",
                body: "The elder or family uploads up to 5 lifetime photos, a 1-minute video, a 2-minute voice recording, and up to 500 words of personal stories and guidance for future generations.",
              },
              {
                icon: KeyRound,
                title: "Lock with PIN & Keep Manage Key",
                body: "Set a 6-digit Argon2-protected PIN and receive a private Secret Manage Link. You decide whether visitors need the PIN to view the QR page, while edits always stay PIN-locked.",
              },
              {
                icon: HeartHandshake,
                title: "Scan & Remember Anytime",
                body: "Place the QR on a home plaque or memorial. Years later, children, grandchildren, and relatives simply scan with any phone camera to revisit memories and add tributes.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group relative flex flex-col rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/30 hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(201,164,92,0.1)]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-xl font-bold text-gold transition-colors group-hover:bg-gold group-hover:text-black">
                    {index + 1}
                  </div>
                  <item.icon className="h-6 w-6 text-gray-500 transition-colors group-hover:text-gold" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-400 group-hover:text-gray-300 sm:text-base">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. WHAT EVERY MATHAKA QR PRESERVES (5 PILLARS BENTO GRID) */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute top-1/2 right-0 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-900/10 blur-[150px]" />

        <div className="relative mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16 max-w-3xl"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Inside Every Memorial
            </motion.p>
            <motion.h2 variants={fadeUp} className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Five meaningful ways to hold a lifetime close
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-lg text-gray-400">
              Every Mathaka QR legacy brings together written advice, voice, video, photographs, and curated family tributes in one calm, ad-free sanctuary.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-6 md:grid-cols-6"
          >
            {/* Card 1: Voice */}
            <motion.div
              variants={fadeUp}
              className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#121518] md:col-span-3"
            >
              <Image
                src="/feature-voice.jpg"
                alt="Preserved voice recording"
                fill
                className="object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-10">
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-black/50 px-3 py-1 text-xs font-medium text-gold">
                  <Mic className="h-3.5 w-3.5" /> Up to {limits.maxAudioSeconds / 60} Minutes Audio
                </div>
                <h3 className="font-sans text-3xl font-semibold text-white">
                  Hear their real voice again.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-300">
                  Preserve an elder&apos;s blessings, laughter, or a personal message in their own voice — streamed privately via short-lived signed links rather than open public URLs.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Life Advice & Statements */}
            <motion.div
              variants={fadeUp}
              className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#121518] md:col-span-3"
            >
              <Image
                src="/feature-words.jpg"
                alt="Handwritten life advice and letters"
                fill
                className="object-cover opacity-45 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-10">
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-black/50 px-3 py-1 text-xs font-medium text-gold">
                  <BookOpen className="h-3.5 w-3.5" /> Up to {limits.maxStatementWords} Words
                </div>
                <h3 className="font-sans text-3xl font-semibold text-white">
                  Life advice &amp; wisdom for tomorrow.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-300">
                  Space in Sinhala or English to write life lessons, values, and personal letters to children and grandchildren — written with care, not for likes.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Photos */}
            <motion.div
              variants={fadeUp}
              className="group relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#121518] md:col-span-2"
            >
              <Image
                src="/hero-photos.jpg"
                alt="Cherished lifetime photographs"
                fill
                className="object-cover opacity-45 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-black/50 px-3 py-1 text-xs font-medium text-gold">
                  <ImageIcon className="h-3.5 w-3.5" /> Up to {limits.maxImages} Photos
                </div>
                <h3 className="font-sans text-2xl font-semibold text-white">
                  A lifetime in photographs.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                  From youth and wedding days to warm family moments — showcase up to {limits.maxImages} treasured photographs plus a dedicated memorial portrait.
                </p>
              </div>
            </motion.div>

            {/* Card 4: Video */}
            <motion.div
              variants={fadeUp}
              className="group relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#121518] md:col-span-2"
            >
              <Image
                src="/about-hero.jpg"
                alt="Heartfelt video moments"
                fill
                className="object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-black/50 px-3 py-1 text-xs font-medium text-gold">
                  <Video className="h-3.5 w-3.5" /> Up to {limits.maxVideoSeconds}s Video
                </div>
                <h3 className="font-sans text-2xl font-semibold text-white">
                  Moving moments preserved.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                  Include a {limits.maxVideoSeconds}-second video greeting, family blessing, or smiling memory so future descendants can see how they moved and spoke.
                </p>
              </div>
            </motion.div>

            {/* Card 5: Tributes + Privacy */}
            <motion.div
              variants={fadeUp}
              className="group relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#121518] md:col-span-2"
            >
              <Image
                src="/feature-privacy.jpg"
                alt="Private family lock and tributes"
                fill
                className="object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-black/50 px-3 py-1 text-xs font-medium text-gold">
                  <MessageSquareHeart className="h-3.5 w-3.5" /> Up to {limits.maxComments} Family Tributes
                </div>
                <h3 className="font-sans text-2xl font-semibold text-white">
                  Private &amp; family-moderated.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                  Relatives can leave up to {limits.maxComments} thoughtful tributes (100–150 words each), while your family keeps full control to moderate comments behind a PIN.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. WHO IS MATHAKA QR FOR */}
      <section className="relative overflow-hidden border-b border-border bg-[#0B0D0F]">
        <div className="mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Built for Real Families &amp; Elders
            </p>
            <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Who uses Mathaka QR?
            </h2>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: "Elders Preserving Their Own Legacy",
                body: "Grandparents and senior parents who want to record their voice, share favorite photographs from their youth, and leave clear life guidance for children and future grandchildren while they are still with us.",
              },
              {
                icon: Users,
                title: "Families Honoring Parents & Loved Ones",
                body: "Children and relatives creating a dignified digital remembrance space after a loved one's passing — keeping precious memories off chaotic social feeds and safely behind a family PIN.",
              },
              {
                icon: ShieldCheck,
                title: "Temples & Elder-Care Communities",
                body: "Community organizations, temples, and care homes offering a respectful, privacy-first memorial plaque service without ever having access to families' private photos, audio, or stories.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-gold/30"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-gray-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PACKAGES SECTION */}
      <section className="relative overflow-hidden border-b border-border bg-[#0B0D0F]">
        <div className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-gold/5 blur-[150px]" />
        <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-900/5 blur-[120px]" />

        <div className="relative mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Packages
            </motion.p>
            <motion.h2 variants={fadeUp} className="mt-4 font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Same full care. Choose your years of legacy.
            </motion.h2>
            <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
              Content limits stay identical across every tier — choose how many decades your elder&apos;s memories are preserved.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mt-16 grid gap-6 sm:grid-cols-3"
          >
            {packages.map((item) => {
              const horizon = HORIZON_DESCRIPTIONS[item.retentionYears];
              const isHighlighted = item.retentionYears === 100;

              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border p-10 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${
                    isHighlighted
                      ? "border-gold/40 bg-gradient-to-b from-gold/[0.08] to-white/[0.02] shadow-[0_20px_50px_rgba(201,164,92,0.12)]"
                      : "border-white/10 bg-white/[0.02] hover:border-gold/30 hover:bg-white/[0.04]"
                  }`}
                >
                  <p className="text-lg font-medium text-gray-400 transition-colors group-hover:text-gold">
                    {item.name}
                  </p>
                  {horizon && (
                    <span className="mt-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-300">
                      {horizon.subtitle}
                    </span>
                  )}
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-sans text-6xl font-bold tracking-tighter text-white">
                      {item.retentionYears}
                    </span>
                    <span className="text-xl font-medium text-gray-400">years</span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-gray-400">
                    Up to {limits.maxImages} photos · {limits.maxVideoSeconds}s video · {limits.maxAudioSeconds / 60}m audio
                    <br />
                    {limits.maxStatementWords} words story &amp; advice · {limits.maxComments} tributes
                  </p>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-14 flex justify-center"
          >
            <Link
              href="/packages"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-8 py-4 font-medium text-gold transition-all hover:bg-gold hover:text-black"
            >
              Compare full package specifications
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="relative overflow-hidden border-b border-border bg-[#0E1013]">
        <div className="mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                <HelpCircle className="h-3.5 w-3.5" /> Common Questions
              </div>
              <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Questions families &amp; elders often ask
              </h2>
            </div>

            <div className="mt-12 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#14171B]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-medium text-white sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/5 px-6 pb-5 pt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRE-FOOTER CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#0B0D0F]">
        <div className="mx-auto max-w-[1600px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent p-10 text-center shadow-2xl backdrop-blur-3xl sm:p-20"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Preserve What Matters Most
            </p>
            <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Begin an enduring family legacy today
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-gray-300 sm:text-xl">
              Speak with us about preserving an elder&apos;s photographs, real voice, and life advice in a dignified Mathaka QR memorial — made for the generations who follow.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gold px-10 font-sans text-lg font-semibold text-black transition-transform hover:scale-105"
              >
                Contact Us Today
              </Link>
              <Link
                href="/packages"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-8 font-sans text-base font-medium text-white transition-colors hover:border-gold hover:text-gold"
              >
                View 25 / 50 / 100 Year Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

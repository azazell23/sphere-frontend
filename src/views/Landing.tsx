"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Footer from "@/components/ui/Footer";
import {
  IoArrowForward,
  IoBanOutline,
  IoBookmarkOutline,
  IoChatbubbleOutline,
  IoChatbubblesOutline,
  IoCheckmark,
  IoCheckmarkCircle,
  IoCompassOutline,
  IoFlashOutline,
  IoHeartOutline,
  IoHomeOutline,
  IoImageOutline,
  IoNotificationsOutline,
  IoOptionsOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoPhonePortraitOutline,
  IoRepeatOutline,
  IoShareOutline,
  IoShieldCheckmarkOutline,
  IoSparklesOutline,
  IoStar,
  IoTimeOutline,
  IoTrendingUp,
} from "react-icons/io5";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const stats = [
  {
    value: "12M+",
    label: "Daily Active Users",
    note: "Engaged across 140+ countries",
  },
  {
    value: "85M+",
    label: "Posts Shared Weekly",
    note: "Stories, essays & video pulses",
  },
  {
    value: "99.4%",
    label: "Spam Shielded",
    note: "Zero tolerance AI verification",
  },
  {
    value: "4.9",
    label: "App Rating Average",
    note: "On App Store & Play Store",
    star: true,
  },
];

const testimonials = [
  {
    quote:
      "Sphere brought back the joy of early internet discussions. The timeline doesn't manipulate my attention or force outrage down my throat. It is pure signal and aesthetic clarity.",
    name: "Liam Thorne",
    handle: "@thorne_notes",
    followers: "120k followers",
    initials: "LT",
  },
  {
    quote:
      "The media renderer is unmatched. High-resolution imagery looks identical to my Lightroom exports with zero gross compression artifacts. My design community exploded here.",
    name: "Sofia Mendez",
    handle: "@mendez_visuals",
    followers: "85k followers",
    initials: "SM",
  },
  {
    quote:
      "Circles revolutionized how I communicate. I share deep technical drafts with my peer engineering team and broad project updates publicly without maintaining two platforms.",
    name: "Kevin O'Connor",
    handle: "@kevin_builds",
    followers: "210k followers",
    initials: "KO",
  },
];

const avatarTones = [
  "from-sky-400 to-blue-600",
  "from-blue-500 to-indigo-600",
  "from-indigo-500 to-violet-600",
  "from-cyan-500 to-blue-600",
  "from-slate-700 to-slate-900",
];

/* ------------------------------------------------------------------ */
/* Small helpers (pindahkan ke components/ nanti)                       */
/* ------------------------------------------------------------------ */

function Avatar({
  initials,
  tone = 0,
  className = "h-11 w-11 text-sm",
}: {
  initials: string;
  tone?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br font-semibold text-white ${avatarTones[tone % avatarTones.length]} ${className}`}
    >
      {initials}
    </div>
  );
}

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-primary/40 bg-primary/5 px-3 py-1 text-[0.7rem] font-semibold text-primary">
      {children}
    </span>
  );
}

function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
      <SectionBadge>{badge}</SectionBadge>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h2>
      <p className="text-slate-500 md:text-lg">{subtitle}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Landing() {
  const [feedMode, setFeedMode] = useState<"chrono" | "smart">("chrono");
  const [feedTab, setFeedTab] = useState("For You");

  return (
    <div className="overflow-x-hidden bg-white text-slate-900">
      {/* ============================ HERO ============================ */}
      <section className="bg-linear-to-b from-[#E3F3FF] to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14 lg:grid-cols-2 lg:gap-10 lg:pb-24 lg:pt-20">
          {/* Left: copy */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
              Connect with your world in{" "}
              <span className="bg-linear-to-r from-primary-dark to-primary bg-clip-text text-transparent">
                real-time
              </span>
              , uninterrupted.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              A vibrant modern network with algorithmic autonomy. Experience
              rich visual storytelling, zero algorithmic anger traps, and pure
              genuine community feeds engineered around people, not ads.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/register"
                text="Get Started Free"
                arrow
                size="lg"
                className="w-full sm:w-auto"
              />
              <Button
                href="#feed"
                text="Explore Trending Feeds"
                size="lg"
                className="w-full border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 sm:w-auto"
              />
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["MV", "LC", "DK", "SR"].map((initials, i) => (
                  <Avatar
                    key={initials}
                    initials={initials}
                    tone={i}
                    className="h-8 w-8 text-[0.6rem] ring-2 ring-white"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IoStar key={i} size={14} />
                  ))}
                </div>
                <span className="text-xs text-slate-600">
                  Loved by 45,000+ top creator circles
                </span>
              </div>
            </div>
          </div>

          {/* Right: floating post card */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Upvotes badge */}
            <div className="absolute -top-6 right-0 z-10 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg md:-right-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <IoFlashOutline size={18} />
              </span>
              <div className="flex flex-col">
                <span className="text-xs font-semibold">
                  +340 Community Upvotes
                </span>
                <span className="text-[0.7rem] text-slate-500">
                  Top of trending topics
                </span>
              </div>
            </div>

            {/* Post card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-blue-900/5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar initials="MV" />
                  <div className="flex flex-col">
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      Maya Vance <IoCheckmarkCircle className="text-primary" />
                    </span>
                    <span className="text-xs text-slate-500">
                      @mayacreative • 4m ago
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-primary/40 px-2.5 py-1 text-[0.65rem] font-semibold text-primary">
                  #DesignSystems
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700">
                We just released the brand-new kinetic flow system for Sphere.
                Fluid layouts with zero clutter, zero algorithmic fatigue. What
                do you think of this balance?
              </p>

              <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl bg-linear-to-br from-primary to-sky-400">
                <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-white/15" />
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[0.65rem] font-semibold text-white">
                  Pro 4K
                </span>
              </div>

              <div className="mt-4 flex gap-5 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <IoHeartOutline size={16} /> 1,420
                </span>
                <span className="flex items-center gap-1.5">
                  <IoChatbubbleOutline size={16} /> 384
                </span>
                <span className="flex items-center gap-1.5">
                  <IoRepeatOutline size={16} /> 291
                </span>
                <span className="flex items-center gap-1.5">
                  <IoBookmarkOutline size={16} /> 88
                </span>
              </div>
            </div>

            {/* Live room pill */}
            <div className="absolute -bottom-6 left-0 flex items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-lg md:-left-4">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold">
                  Live Room · 842 listening
                </span>
                <span className="text-[0.7rem] text-slate-300">
                  AI &amp; Future of UI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ STATS ============================ */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Over 12M+ active creators &amp; thinkers connecting daily
            </h2>
            <p className="mt-4 text-slate-300">
              Real momentum built on organic respect and transparent protocols.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6"
              >
                <div className="flex items-center gap-1.5 text-3xl font-bold md:text-4xl">
                  {s.value}
                  {s.star && <IoStar className="text-amber-400" size={22} />}
                </div>
                <div className="mt-2 font-semibold">{s.label}</div>
                <div className="mt-1 text-xs text-slate-400">{s.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ FEATURES ============================ */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            badge="Designed For Humans"
            title="A refreshing departure from stale social loops"
            subtitle="We stripped away the noise, predatory tracking, and bot rage to build a fluid sanctuary for real expression."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Circles */}
            <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <IoPeopleOutline size={22} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">
                Hyper-relevant Circles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Curate privacy with granular permissions. Separate close friend
                banter, industry masterminds, and public dispatches into
                distinct channels.
              </p>
              <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                <span className="text-[0.7rem] text-slate-500">
                  Audience Selector
                </span>
                <div className="mt-1 text-sm font-semibold text-primary">
                  Active: Close Circle
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
                    Inner Circle (14)
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600">
                    Founders
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600">
                    Public
                  </span>
                </div>
              </div>
            </div>

            {/* Rich media */}
            <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <IoImageOutline size={22} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">
                Rich Media Without Clutter
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Crisp uncompressed photography, silky 60fps video, and rich
                markdown formatting for essays and technical teardowns.
              </p>
              <div className="relative mt-6 min-h-32 flex-1 overflow-hidden rounded-2xl bg-linear-to-br from-primary to-sky-400">
                <div className="absolute -bottom-10 -right-6 h-36 w-36 rounded-full bg-white/15" />
                <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[0.65rem] font-semibold text-primary">
                  Ultra-Res Studio Feed Mode
                </span>
              </div>
            </div>

            {/* Algorithmic autonomy (interactive) */}
            <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 lg:col-span-1">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <IoOptionsOutline size={22} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">
                Algorithmic Autonomy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                You hold the remote. Switch with one tab swipe between pure
                chronological order, collaborative AI discovery, or friend-only
                streams.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {[
                  {
                    id: "chrono" as const,
                    label: "Pure Chronological",
                    icon: IoTimeOutline,
                  },
                  {
                    id: "smart" as const,
                    label: "Smart Discovery AI",
                    icon: IoSparklesOutline,
                  },
                ].map(({ id, label, icon: Icon }) => {
                  const active = feedMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFeedMode(id)}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        active
                          ? "border-primary bg-primary/5 font-medium text-primary"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="flex-1">{label}</span>
                      {active && <IoCheckmark size={16} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ FEED DEMO ============================ */}
      <section id="feed" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            badge="Live Stream Demo"
            title="Step into the Sphere Feed"
            subtitle="Clean typographic hierarchy, instantaneous interactions, and fluid micro-surfaces built to spotlight user ideas."
          />

          <div className="mt-12 grid gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-3 shadow-xl shadow-blue-900/5 md:p-5 lg:grid-cols-[200px_1fr_260px]">
            {/* Sidebar (desktop only) */}
            <aside className="hidden flex-col justify-between lg:flex">
              <nav className="flex flex-col gap-1 text-sm">
                {[
                  { label: "Feed Stream", icon: IoHomeOutline, active: true },
                  { label: "Explore Topics", icon: IoCompassOutline },
                  { label: "Alerts", icon: IoNotificationsOutline, badge: 4 },
                  { label: "Direct Spaces", icon: IoChatbubblesOutline },
                  { label: "Bookmarks", icon: IoBookmarkOutline },
                ].map(({ label, icon: Icon, active, badge }) => (
                  <span
                    key={label}
                    className={`flex items-center gap-3 rounded-full px-4 py-2.5 ${
                      active
                        ? "bg-primary font-medium text-white"
                        : "text-slate-600"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="flex-1">{label}</span>
                    {badge && (
                      <span className="rounded-full bg-sky-400 px-1.5 text-[0.65rem] font-semibold text-white">
                        {badge}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3">
                <Avatar initials="AR" className="h-8 w-8 text-[0.6rem]" />
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-xs font-semibold">
                    Alex Rivers
                  </span>
                  <span className="truncate text-[0.65rem] text-slate-500">
                    @alexrivers
                  </span>
                </div>
              </div>
            </aside>

            {/* Feed */}
            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex gap-1 overflow-x-auto rounded-full border border-slate-200 bg-white p-1">
                {["For You", "Following", "Design & AI"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFeedTab(tab)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                      feedTab === tab
                        ? "bg-primary text-white"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <article className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
                <div className="flex items-center gap-3">
                  <Avatar
                    initials="DC"
                    tone={3}
                    className="h-10 w-10 text-xs"
                  />
                  <div className="flex flex-col">
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      David Chen <IoCheckmarkCircle className="text-primary" />
                    </span>
                    <span className="text-xs text-slate-500">
                      @dchen_dev • 12m ago
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Autonomous agent workflows hit a brand-new milestone today. We
                  went from raw sketches to fully typed declarative architecture
                  in under 3 minutes.
                </p>
                <div className="mt-3 flex gap-5 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <IoHeartOutline size={15} /> 634
                  </span>
                  <span className="flex items-center gap-1.5">
                    <IoChatbubbleOutline size={15} /> 92
                  </span>
                  <span className="flex items-center gap-1.5">
                    <IoShareOutline size={15} /> 148
                  </span>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
                <div className="flex items-center gap-3">
                  <Avatar
                    initials="ER"
                    tone={2}
                    className="h-10 w-10 text-xs"
                  />
                  <div className="flex flex-col">
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      Elena Rostova{" "}
                      <IoCheckmarkCircle className="text-primary" />
                    </span>
                    <span className="text-xs text-slate-500">
                      @rostova • 42m ago
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Which visual styling paradigm represents the next decade of
                  web experiences?
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <div className="relative overflow-hidden rounded-xl border-2 border-primary px-4 py-2.5 text-sm font-medium text-primary">
                    <div className="absolute inset-y-0 left-0 w-[64%] bg-primary/10" />
                    <div className="relative flex justify-between">
                      <span>Fluid Bento + Kinetic Blur</span>
                      <span>64%</span>
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700">
                    <div className="absolute inset-y-0 left-0 w-[36%] bg-slate-100" />
                    <div className="relative flex justify-between">
                      <span>Pure Hyper-Minimal Editorial</span>
                      <span>36%</span>
                    </div>
                  </div>
                </div>
                <span className="mt-3 block text-xs text-slate-500">
                  1,892 votes • 3 hours left
                </span>
              </article>
            </div>

            {/* Right panel (desktop only) */}
            <aside className="hidden flex-col gap-3 lg:flex">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold">
                  <IoTrendingUp className="text-primary" /> Trending Topics
                </h4>
                <div className="mt-3 flex flex-col gap-3">
                  {[
                    ["Technology • Trending", "#TechSummit2025", "24.5k posts"],
                    ["Creative Arts", "#DesignCraft", "18.2k posts"],
                    ["Software • Emerging", "#IndieDev", "12.9k posts"],
                  ].map(([category, tag, count]) => (
                    <div key={tag} className="flex flex-col">
                      <span className="text-[0.65rem] text-slate-500">
                        {category}
                      </span>
                      <span className="text-sm font-semibold">{tag}</span>
                      <span className="text-[0.65rem] text-slate-500">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h4 className="text-sm font-semibold">Active Circles</h4>
                <div className="mt-3 flex flex-col gap-3">
                  {[
                    ["UX", "Founders Lab", "4.2k active", 0],
                    ["AI", "Neural Canvas", "8.9k active", 2],
                  ].map(([initials, name, active, tone]) => (
                    <div
                      key={name as string}
                      className="flex items-center gap-2"
                    >
                      <Avatar
                        initials={initials as string}
                        tone={tone as number}
                        className="h-8 w-8 text-[0.6rem]"
                      />
                      <div className="flex flex-1 flex-col">
                        <span className="text-xs font-semibold">{name}</span>
                        <span className="text-[0.65rem] text-slate-500">
                          {active}
                        </span>
                      </div>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        Join
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============================ TESTIMONIALS ============================ */}
      <section className="bg-linear-to-b from-white to-[#EEF6FF]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            badge="Voices Of The Network"
            title="Built by creators, for real conversations"
            subtitle="See why prominent thinkers and digital craft leaders shifted their default social home to Sphere."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={`flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm ${
                  i === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <IoStar key={s} size={16} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar
                    initials={t.initials}
                    tone={i}
                    className="h-10 w-10 text-xs"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{t.name}</span>
                    <span className="text-xs text-slate-500">
                      {t.handle} • {t.followers}
                    </span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary-dark via-primary to-sky-400 px-6 py-12 text-center text-white md:px-12 md:py-16">
            {/* decorative rings */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/20" />
            <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/20" />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Ready to experience social media made right?
              </h2>
              <p className="mt-4 text-white/85">
                Join Sphere today. Claim your unique handle, build genuine
                circles, and rediscover real-time conversation.
              </p>

              <form
                action="/register"
                className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <label className="relative flex-1">
                  <IoPersonOutline
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                  />
                  <input
                    name="handle"
                    placeholder="Claim your handle"
                    className="h-12 w-full rounded-full bg-white pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
                  />
                </label>
                <Button
                  type="submit"
                  text="Claim Handle"
                  arrow
                  size="lg"
                  className="h-12 bg-slate-900 py-0 text-sm hover:bg-slate-800"
                />
              </form>

              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/90">
                <span className="flex items-center gap-1.5">
                  <IoShieldCheckmarkOutline size={15} /> Instant verification
                </span>
                <span className="flex items-center gap-1.5">
                  <IoBanOutline size={15} /> 100% ad-free core
                </span>
                <span className="flex items-center gap-1.5">
                  <IoPhonePortraitOutline size={15} /> iOS &amp; Android
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

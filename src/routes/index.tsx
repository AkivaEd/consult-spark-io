import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useRef, useState, forwardRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  Brain,
  Bot,
  Workflow,
  Plus,
  Minus,
  Sparkles,
  Play,
  Mail,
  Send,
  MapPin,
  Cpu,
  Zap,
  Activity,
  Check,
  Lock,
  AlertCircle,
  Menu,
  X,
  Users,
} from "lucide-react";

import { LangProvider, useLang, t } from "@/lib/lang";
import { content, type Lang } from "@/lib/content";
import { FloatingBackground } from "@/components/FloatingBackground";
import { NeuralWeb } from "@/components/NeuralWeb";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";
import {
  getWaitlistStats,
  submitWaitlist,
  submitSchema,
  type WaitlistInput,
} from "@/lib/waitlist.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Consulting — Strategy, Agents, Deployment | SOVEREIGN/AI" },
      {
        name: "description",
        content:
          "Boutique AI consulting for ambitious teams worldwide. We design, deploy and orchestrate custom AI agents, copilots and automations. Private models. Measurable ROI.",
      },
      { property: "og:title", content: "SOVEREIGN/AI — AI Consulting that ships" },
      {
        property: "og:description",
        content:
          "Custom AI agents, RAG and automations for ambitious teams. Pilot in 2 weeks. Join the Q1 waitlist.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LangProvider>
      <Landing />
    </LangProvider>
  ),
});

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-border bg-surface/60 p-0.5 text-[11px] font-medium">
      {(["en", "ru"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`relative rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors ${
            lang === l ? "text-brand-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-brand shadow-[0_0_20px_var(--brand)]"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  );
}

function Landing() {
  const { lang } = useLang();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <div className="relative min-h-screen text-foreground">
      <FloatingBackground />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-60">
        <NeuralWeb density={18} />
      </div>

      {/* Nav */}
      <GlassNav />


      <main id="top" className="mx-auto max-w-6xl px-5">
        {/* HERO */}
        <motion.section
          ref={heroRef}
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative pt-20 pb-28 sm:pt-28"
        >
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-brand">
              <span className="relative inline-flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {t(content.hero.badge, lang)}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-[40px] font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {t({ en: content.hero.title.en[0], ru: content.hero.title.ru[0] }, lang)}
              <br />
              <span className="text-gradient">
                {t({ en: content.hero.title.en[1], ru: content.hero.title.ru[1] }, lang)}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(content.hero.sub, lang)}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#waitlist"
                onClick={() => trackEvent("cta_click", { location: "hero", label: "join_waitlist" })}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:shadow-[var(--shadow-glow-strong)] hover:-translate-y-0.5"
              >
                {t(content.hero.primary, lang)}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white/[0.03] px-6 py-4 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.06]"
              >
                {t(content.hero.secondary, lang)}
              </a>
            </div>
          </Reveal>

          {/* Floating AI dashboard visualization */}
          <Reveal delay={0.4}>
            <div className="relative mt-16 levitate">
              <div
                className="absolute -inset-8 rounded-[2rem] opacity-70 blur-3xl"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="relative overflow-hidden rounded-2xl border border-border glass floating-card p-5 shadow-2xl">
                <div className="sheen-overlay" />
                <NeuralWeb density={10} />
                <div className="relative mb-4 flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-400/70" />
                  <span className="size-2.5 rounded-full bg-yellow-400/70" />
                  <span className="size-2.5 rounded-full bg-green-400/70" />
                  <span className="ml-3 font-mono text-[10px] text-muted-foreground">
                    agent.sovereign.ai / orchestrator
                  </span>
                </div>
                <div className="relative grid grid-cols-3 gap-2.5">
                  {[
                    { label: { en: "Agents live", ru: "Агентов в работе" }, icon: Bot, value: "12" },
                    { label: { en: "Tokens / sec", ru: "Токенов / сек" }, icon: Zap, value: "8.4k" },
                    { label: { en: "Models routed", ru: "Моделей в роутинге" }, icon: Cpu, value: "5" },
                  ].map((it, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="rounded-xl border border-border bg-card/60 p-3"
                    >
                      <it.icon className="mb-2 size-4 text-brand" />
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {t(it.label, lang)}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-foreground">{it.value}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Live activity bars */}
                <div className="relative mt-4 rounded-xl border border-border bg-card/40 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
                      <Activity className="size-3 text-brand" />
                      {lang === "en" ? "Inference load" : "Нагрузка инференса"}
                    </span>
                    <span className="font-mono text-[10px] text-brand">healthy</span>
                  </div>
                  <div className="flex h-8 items-end gap-1">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <motion.span
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-brand/40 to-brand-glow"
                        initial={{ scaleY: 0.3 }}
                        animate={{ scaleY: [0.3, 0.4 + Math.random() * 0.6, 0.3] }}
                        transition={{
                          duration: 1.6 + (i % 5) * 0.2,
                          repeat: Infinity,
                          delay: i * 0.06,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: "bottom" }}
                      />
                    ))}
                  </div>
                </div>

                <div className="relative mt-3 flex items-center justify-between rounded-xl border border-border bg-card/40 p-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-green-400 pulse-dot" />
                    <span className="text-xs text-muted-foreground">
                      {lang === "en" ? "All agents on your infrastructure" : "Все агенты на вашей инфраструктуре"}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-brand">100%</span>
                </div>
              </div>
            </div>
          </Reveal>
        </motion.section>

        {/* VIDEO */}
        <section id="video" className="py-20 sm:py-24">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
              {t(content.video.eyebrow, lang)}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">
              {t(content.video.title, lang)}
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">{t(content.video.sub, lang)}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mt-10 levitate">
              <div
                className="absolute -inset-10 rounded-[2.5rem] opacity-70 blur-3xl"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="relative overflow-hidden rounded-3xl border border-border glass floating-card">
                <div className="sheen-overlay" />
                <div className="relative aspect-video w-full">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 30%, color-mix(in oklab, var(--brand) 55%, transparent), transparent 60%), radial-gradient(ellipse at 70% 70%, color-mix(in oklab, var(--brand-glow) 45%, transparent), transparent 60%), var(--surface)",
                    }}
                  />
                  <NeuralWeb density={16} />
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      aria-label="Play"
                      className="group relative inline-flex size-20 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all hover:scale-110 sm:size-24"
                    >
                      <span className="absolute inset-0 rounded-full pulse-dot" />
                      <span
                        className="absolute inset-0 rounded-full opacity-70 blur-xl"
                        style={{ background: "var(--brand)" }}
                      />
                      <Play className="relative ml-1 size-7 fill-white text-white sm:size-8" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/80">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-brand pulse-dot" />
                      {t(content.video.caption, lang)}
                    </span>
                    <span>00:90</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-border glass p-6 sm:p-8">
              <div className="sheen-overlay" />
              <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4">
                {content.underVideo.items.map((it, i) => {
                  const value = typeof it.v === "string" ? it.v : t(it.v, lang);
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {t(it.k, lang)}
                      </span>
                      <span className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                        {value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>

        {/* SERVICES */}
        <Section id="services" eyebrow={t(content.services.eyebrow, lang)} title={t(content.services.title, lang)}>
          <div className="grid gap-4 sm:grid-cols-3">
            {content.services.items.map((s, i) => {
              const Icon = s.icon === "brain" ? Brain : s.icon === "bot" ? Bot : Workflow;
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-brand/40">
                    <div
                      className="absolute -top-20 -right-20 size-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
                      style={{ background: "var(--brand)" }}
                    />
                    <div className="relative">
                      <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                        <Icon className="size-5 text-brand" />
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                        {t(s.title, lang)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {t(s.desc, lang)}
                      </p>
                      <div className="mt-5 h-px w-12 bg-brand/30 transition-all duration-500 group-hover:w-full" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Section>

        {/* WHY */}
        <Section id="why" eyebrow={t(content.why.eyebrow, lang)} title={t(content.why.title, lang)}>
          <div className="space-y-px overflow-hidden rounded-2xl border border-border bg-card/30">
            {content.why.items.map((it, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group grid grid-cols-[auto_1fr] gap-5 bg-card/40 p-6 transition-colors hover:bg-card/70 sm:grid-cols-[80px_1fr_auto] sm:items-center">
                  <span className="font-mono text-xs text-brand">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{t(it.title, lang)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t(it.desc, lang)}</p>
                  </div>
                  <ArrowRight className="hidden size-4 text-brand opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* RESULTS */}
        <Section id="results" eyebrow={t(content.results.eyebrow, lang)} title={t(content.results.title, lang)}>
          <div className="grid gap-4 sm:grid-cols-3">
            {content.results.items.map((it, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-6">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {lang === "en" ? "Before" : "Было"}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground line-through decoration-red-400/50">
                    {t(it.before, lang)}
                  </p>
                  <div className="my-4 flex items-center gap-2">
                    <div className="h-px flex-1 bg-border" />
                    <ArrowRight className="size-3.5 text-brand" />
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-brand">
                    {lang === "en" ? "After" : "Стало"}
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">{t(it.after, lang)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* PROCESS */}
        <Section id="process" eyebrow={t(content.process.eyebrow, lang)} title={t(content.process.title, lang)}>
          <div className="relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-brand/60 via-brand/20 to-transparent sm:hidden" />
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-5">
              {content.process.steps.map((s, i) => (
                <Reveal key={i} delay={i * 0.12}>
                  <div className="relative flex gap-5 sm:block">
                    <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-surface font-display text-sm font-bold text-brand shadow-[0_0_24px_color-mix(in_oklab,var(--brand)_40%,transparent)]">
                      0{i + 1}
                    </div>
                    <div className="sm:mt-5">
                      <h3 className="font-display text-lg font-semibold">{t(s.title, lang)}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{t(s.desc, lang)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" eyebrow={t(content.faq.eyebrow, lang)} title={t(content.faq.title, lang)}>
          <div className="overflow-hidden rounded-2xl border border-border bg-card/40">
            {content.faq.items.map((it, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <FaqRow q={t(it.q, lang)} a={t(it.a, lang)} last={i === content.faq.items.length - 1} />
              </Reveal>
            ))}
          </div>
        </Section>

        {/* WAITLIST */}
        <WaitlistSection />

        {/* FINAL CTA */}
        <section id="cta" className="py-20 sm:py-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand/30 p-8 sm:p-14">
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, color-mix(in oklab, var(--brand) 40%, transparent), transparent 60%), radial-gradient(ellipse at bottom right, color-mix(in oklab, var(--brand-glow) 35%, transparent), transparent 60%), var(--surface)",
                }}
              />
              <NeuralWeb density={14} />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                  {t(content.finalCta.eyebrow, lang)}
                </p>
                <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">
                  {t(content.finalCta.title, lang)}
                </h2>
                <p className="mt-4 max-w-lg text-base text-muted-foreground">
                  {t(content.finalCta.sub, lang)}
                </p>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    placeholder={t(content.finalCta.emailPlaceholder, lang)}
                    className="flex-1 rounded-xl border border-border bg-background/60 px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none"
                  />
                  <button className="rounded-xl bg-brand px-6 py-4 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-strong)]">
                    {t(content.finalCta.emailButton, lang)}
                  </button>
                </form>

                <div className="mt-4 text-xs text-muted-foreground">
                  {lang === "en" ? "Or " : "Или "}
                  <a href="#" className="text-brand underline-offset-4 hover:underline">
                    {t(content.finalCta.button, lang)}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative mt-10 border-t border-border">
        <div
          className="pointer-events-none absolute inset-x-0 -top-px h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, color-mix(in oklab, var(--brand) 60%, transparent), transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, color-mix(in oklab, var(--brand) 18%, transparent), transparent 50%), radial-gradient(ellipse at 80% 100%, color-mix(in oklab, var(--brand-glow) 18%, transparent), transparent 55%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <a href="#top" className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-glow shadow-[0_0_18px_var(--brand)]">
                  <Sparkles className="size-3.5 text-white" />
                </span>
                <span className="font-display text-base font-bold tracking-tight">
                  {t(content.brand, lang)}
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {t(content.footer.tagline, lang)}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1.5 text-[11px] text-muted-foreground">
                <MapPin className="size-3 text-brand" />
                {lang === "en" ? "Remote · Worldwide" : "Удалённо · По всему миру"}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                {t(content.footer.columns.product, lang)}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.services, lang)}</a></li>
                <li><a href="#process" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.process, lang)}</a></li>
                <li><a href="#results" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.results, lang)}</a></li>
                <li><a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.faq, lang)}</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                {t(content.footer.columns.company, lang)}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#why" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.about, lang)}</a></li>
                <li><a href="#video" className="text-muted-foreground transition-colors hover:text-foreground">{lang === "en" ? "Watch" : "Видео"}</a></li>
                <li><a href="#waitlist" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.nav.cta, lang)}</a></li>
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.privacy, lang)}</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                {t(content.footer.columns.contact, lang)}
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={`mailto:${content.footer.links.email}`} className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                    <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-card/60 text-brand transition-colors group-hover:border-brand/40">
                      <Mail className="size-3.5" />
                    </span>
                    {content.footer.links.email}
                  </a>
                </li>
                <li>
                  <a href="#" className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                    <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-card/60 text-brand transition-colors group-hover:border-brand/40">
                      <Send className="size-3.5" />
                    </span>
                    {content.footer.links.telegram}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              © 2026 {t(content.brand, lang)} · {t(content.footer.rights, lang)}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-green-400 pulse-dot" />
              {lang === "en" ? "All agents online" : "Все агенты в строю"}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function WaitlistSection() {
  const { lang } = useLang();
  const w = content.waitlist;
  const queryClient = useQueryClient();

  const fetchStats = useServerFn(getWaitlistStats);
  const submitFn = useServerFn(submitWaitlist);

  const { data: stats } = useQuery({
    queryKey: ["waitlist-stats"],
    queryFn: () => fetchStats(),
    refetchInterval: 15_000,
    staleTime: 10_000,
    initialData: {
      totalSlots: 6,
      slotsLeft: w.slots,
      onWaitlist: w.onWaitlistCount,
      isFull: false,
    },
  });

  const slotsLeft = stats.slotsLeft;
  const totalSlots = stats.totalSlots;
  const slotsTaken = totalSlots - slotsLeft;
  const isFull = stats.isFull;
  const onWaitlist = stats.onWaitlist;

  const [result, setResult] = useState<{ queueNumber: number; onWaitlist: number } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<WaitlistInput>({
    resolver: zodResolver(submitSchema),
    mode: "onBlur",
    defaultValues: { name: "", company: "", email: "", role: "" },
  });

  const mutation = useMutation({
    mutationFn: async (values: WaitlistInput) => submitFn({ data: values }),
    onSuccess: (res) => {
      setServerError(null);
      setResult({ queueNumber: res.queueNumber, onWaitlist: res.onWaitlist });
      trackEvent("waitlist_submit_success", {
        queue_number: res.queueNumber,
        on_waitlist: res.onWaitlist,
      });
      queryClient.invalidateQueries({ queryKey: ["waitlist-stats"] });
      reset();
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      const key: keyof typeof w.errors = msg.includes("WAITLIST_FULL")
        ? "full"
        : msg.includes("ALREADY_REGISTERED")
          ? "duplicate"
          : msg.includes("RATE_LIMITED")
            ? "rate_limited"
            : msg.includes("TOO_FAST")
              ? "too_fast"
              : "generic";
      setServerError(t(w.errors[key], lang));
      trackEvent("waitlist_submit_error", { reason: key });
    },
  });

  const onSubmit = (values: WaitlistInput) => {
    setServerError(null);
    trackEvent("waitlist_submit_attempt", { role: values.role, company: values.company });
    mutation.mutate(values);
  };

  const fieldError = (key: keyof WaitlistInput) =>
    errors[key] ? t(w.errors[key], lang) : undefined;

  return (
    <section id="waitlist" className="py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 floating-card">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 0% 0%, color-mix(in oklab, var(--brand-glow) 45%, transparent), transparent 55%), radial-gradient(ellipse at 100% 100%, color-mix(in oklab, var(--accent) 35%, transparent), transparent 60%), color-mix(in oklab, var(--surface) 90%, transparent)",
            }}
          />
          <NeuralWeb density={20} />
          <div className="sheen-overlay" />

          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:p-14">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                {t(w.eyebrow, lang)}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">
                {isFull ? t(w.full.title, lang) : t(w.title, lang)}
              </h2>
              <p className="mt-4 max-w-lg text-base text-muted-foreground">
                {isFull ? t(w.full.sub, lang) : t(w.sub, lang)}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md">
                <div className="rounded-2xl border border-border bg-card/50 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {t(w.slotsLabel, lang)}
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <motion.span
                      key={slotsLeft}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="font-display text-4xl font-bold text-gradient"
                    >
                      {slotsLeft}
                    </motion.span>
                    <span className="pb-1 text-xs text-muted-foreground">/ {totalSlots}</span>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: totalSlots }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${
                          i < slotsTaken
                            ? "bg-muted-foreground/30"
                            : "bg-brand shadow-[0_0_10px_var(--brand)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-card/50 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {t(w.onWaitlistLabel, lang)}
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <motion.span
                      key={onWaitlist}
                      initial={{ y: -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="font-display text-4xl font-bold text-gradient"
                    >
                      {onWaitlist}
                    </motion.span>
                    <span className="pb-1 text-xs text-brand">↑ live</span>
                  </div>
                  <div className="mt-3 flex -space-x-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="size-5 rounded-full border border-surface bg-gradient-to-br from-brand to-brand-glow"
                      />
                    ))}
                    <span className="ml-2 inline-flex items-center text-[11px] text-muted-foreground">
                      +{Math.max(0, onWaitlist - 5)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-md sm:p-7">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-4 py-6 text-center"
                    >
                      <div className="relative inline-flex size-16 items-center justify-center rounded-full bg-brand/15 ring-1 ring-brand/40">
                        <span className="absolute inset-0 rounded-full pulse-dot" />
                        <Check className="relative size-7 text-brand" />
                      </div>
                      <p className="font-display text-lg font-semibold">{t(w.success, lang)}</p>
                      <div className="rounded-xl border border-brand/30 bg-brand/5 px-4 py-3">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {t(w.successQueue, lang)}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-bold text-brand">
                          #{result.queueNumber}
                        </div>
                      </div>
                      <button
                        onClick={() => setResult(null)}
                        className="text-[11px] uppercase tracking-widest text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {lang === "en" ? "Submit another" : "Отправить ещё"}
                      </button>
                    </motion.div>
                  ) : isFull ? (
                    <motion.div
                      key="full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center gap-4 py-10 text-center"
                    >
                      <div className="inline-flex size-14 items-center justify-center rounded-full border border-border bg-card/60">
                        <Lock className="size-6 text-brand" />
                      </div>
                      <p className="font-display text-lg font-semibold">{t(w.full.title, lang)}</p>
                      <p className="max-w-xs text-sm text-muted-foreground">
                        {t(w.full.sub, lang)}
                      </p>
                      <Link
                        to="/queue"
                        onClick={() => trackEvent("cta_click", { location: "waitlist_full", label: "view_queue" })}
                        className="mt-2 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-strong)]"
                      >
                        <Users className="size-4" />
                        {t(w.viewQueue, lang)}
                      </Link>
                    </motion.div>

                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <Field
                          placeholder={t(w.fields.name, lang)}
                          type="text"
                          autoComplete="name"
                          error={fieldError("name")}
                          {...register("name")}
                        />
                        <Field
                          placeholder={t(w.fields.company, lang)}
                          type="text"
                          autoComplete="organization"
                          error={fieldError("company")}
                          {...register("company")}
                        />
                      </div>
                      <Field
                        placeholder={t(w.fields.email, lang)}
                        type="email"
                        autoComplete="email"
                        error={fieldError("email")}
                        {...register("email")}
                      />
                      <Field
                        placeholder={t(w.fields.role, lang)}
                        type="text"
                        autoComplete="organization-title"
                        error={fieldError("role")}
                        {...register("role")}
                      />

                      {serverError && (
                        <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-300">
                          <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting || mutation.isPending}
                        className="group relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand px-6 py-4 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-strong)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                      >
                        <span className="sheen-overlay" />
                        <span className="relative">
                          {mutation.isPending || isSubmitting
                            ? t(w.submitting, lang)
                            : t(w.submit, lang)}
                        </span>
                      </button>
                      <p className="text-center text-[11px] text-muted-foreground">
                        {t(w.privacy, lang)}
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const Field = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { error?: string }
>(({ error, className, ...props }, ref) => {
  return (
    <div className="space-y-1">
      <input
        ref={ref}
        {...props}
        aria-invalid={!!error}
        className={`w-full rounded-xl border bg-background/70 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30"
            : "border-border focus:border-brand focus:ring-brand/30"
        } ${className ?? ""}`}
      />
      {error && (
        <p className="flex items-center gap-1.5 px-1 text-[11px] text-red-300">
          <AlertCircle className="size-3" />
          {error}
        </p>
      )}
    </div>
  );
});
Field.displayName = "Field";

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}

function FaqRow({ q, a, last }: { q: string; a: string; last: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={last ? "" : "border-b border-border"}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-card/60"
      >
        <span className="font-display text-base font-semibold sm:text-lg">{q}</span>
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-brand">
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{a}</p>
      </motion.div>
    </div>
  );
}

function GlassNav() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);

  // Lock body scroll while menu open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#services", label: content.nav.services },
    { href: "#why", label: content.nav.why },
    { href: "#process", label: content.nav.process },
    { href: "#faq", label: content.nav.faq },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 glass">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-glow shadow-[0_0_18px_var(--brand)]">
              <Sparkles className="size-3.5 text-white" />
            </span>
            <span className="font-display text-base font-bold tracking-tight">
              {t(content.brand, lang)}
            </span>
          </a>
          <div className="hidden items-center gap-7 text-xs text-muted-foreground md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                {t(l.label, lang)}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#waitlist"
              onClick={() => trackEvent("cta_click", { location: "nav", label: "join_waitlist" })}
              className="hidden rounded-full bg-brand/15 px-3 py-1.5 text-[11px] font-medium text-brand ring-1 ring-brand/30 transition-all hover:bg-brand/25 md:inline-flex"
            >
              {t(content.nav.cta, lang)}
            </a>
            <LangSwitch />
            <button
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => {
                setOpen((o) => !o);
                trackEvent("nav_burger_toggle", { open: !open });
              }}
              className="relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-all hover:border-brand/50 hover:shadow-[0_0_18px_color-mix(in_oklab,var(--brand)_50%,transparent)] md:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                {open ? (
                  <motion.span
                    key="x"
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <X className="size-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="m"
                    initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <Menu className="size-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* Burger overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 20%, color-mix(in oklab, var(--brand) 30%, transparent), transparent 60%), radial-gradient(ellipse at 70% 80%, color-mix(in oklab, var(--brand-glow) 25%, transparent), transparent 60%), color-mix(in oklab, var(--background) 92%, transparent)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
              initial={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 36px) 36px)" }}
              exit={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              onClick={() => setOpen(false)}
            />

            <div className="pointer-events-none absolute inset-0 opacity-60">
              <NeuralWeb density={12} />
            </div>

            <motion.div
              className="relative z-10 mx-auto flex h-full max-w-6xl flex-col px-6 pt-24"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
                closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
              }}
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    open: { opacity: 1, y: 0, filter: "blur(0px)" },
                    closed: { opacity: 0, y: 20, filter: "blur(8px)" },
                  }}
                  transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  className="group flex items-center justify-between border-b border-border/60 py-5 font-display text-3xl font-bold tracking-tight text-foreground"
                >
                  <span className="bg-gradient-to-r from-foreground to-foreground bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                    {t(l.label, lang)}
                  </span>
                  <ArrowRight className="size-5 text-brand opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                </motion.a>
              ))}

              <motion.div
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 20 },
                }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="mt-8 flex flex-col gap-3"
              >
                <a
                  href="#waitlist"
                  onClick={() => {
                    trackEvent("cta_click", { location: "burger", label: "join_waitlist" });
                    setOpen(false);
                  }}
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-strong)]"
                >
                  {t(content.nav.cta, lang)}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  to="/queue"
                  onClick={() => {
                    trackEvent("cta_click", { location: "burger", label: "view_queue" });
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-white/[0.04] px-6 py-4 text-sm font-medium text-foreground transition-all hover:border-brand/40"
                >
                  <Users className="size-4" />
                  {t(content.waitlist.viewQueue, lang)}
                </Link>
              </motion.div>

              <motion.p
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 20 },
                }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-auto pb-10 pt-10 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
              >
                © 2026 {t(content.brand, lang)}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

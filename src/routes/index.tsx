import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight, Globe, Shield, FolderKanban, Plus, Minus, Sparkles, Play, Mail, Send, MapPin } from "lucide-react";

import { LangProvider, useLang, t } from "@/lib/lang";
import { content, type Lang } from "@/lib/content";
import { FloatingBackground } from "@/components/FloatingBackground";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Websites, security & CRM for small business — your own infrastructure" },
      {
        name: "description",
        content:
          "Self-hosted websites, private VPN and CRM for small business worldwide. Your data under your control. Free audit.",
      },
      { property: "og:title", content: "Websites, security & CRM — all on your own" },
      {
        property: "og:description",
        content:
          "Self-hosted websites, private VPN and CRM for small business worldwide. Free audit.",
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

      {/* Nav */}
      <nav className="sticky top-0 z-50 glass">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-glow shadow-[0_0_18px_var(--brand)]">
              <Sparkles className="size-3.5 text-white" />
            </span>
            <span className="font-display text-base font-bold tracking-tight">SOVEREIGN/CO</span>
          </a>
          <div className="hidden items-center gap-7 text-xs text-muted-foreground sm:flex">
            <a href="#services" className="hover:text-foreground transition-colors">
              {t(content.nav.services, lang)}
            </a>
            <a href="#why" className="hover:text-foreground transition-colors">
              {t(content.nav.why, lang)}
            </a>
            <a href="#process" className="hover:text-foreground transition-colors">
              {t(content.nav.process, lang)}
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              {t(content.nav.faq, lang)}
            </a>
          </div>
          <LangSwitch />
        </div>
      </nav>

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
                href="#cta"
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

          {/* Floating product visualization */}
          <Reveal delay={0.4}>
            <div className="relative mt-16 levitate">
              <div
                className="absolute -inset-8 rounded-[2rem] opacity-70 blur-3xl"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="relative overflow-hidden rounded-2xl border border-border glass floating-card p-5 shadow-2xl">
                <div className="sheen-overlay" />
                <div className="mb-4 flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-400/70" />
                  <span className="size-2.5 rounded-full bg-yellow-400/70" />
                  <span className="size-2.5 rounded-full bg-green-400/70" />
                  <span className="ml-3 text-[10px] font-mono text-muted-foreground">
                    your-domain.com
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Website", icon: Globe, value: "Live" },
                    { label: "VPN", icon: Shield, value: "Secure" },
                    { label: "CRM", icon: FolderKanban, value: "Synced" },
                  ].map((it, i) => (
                    <motion.div
                      key={it.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="rounded-xl border border-border bg-card/60 p-3"
                    >
                      <it.icon className="mb-2 size-4 text-brand" />
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {it.label}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-foreground">{it.value}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-card/40 p-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-green-400 pulse-dot" />
                    <span className="text-xs text-muted-foreground">
                      {lang === "en" ? "All systems on your servers" : "Все системы на ваших серверах"}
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
                  {/* Decorative video placeholder — drop a <video> here when ready */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 30%, color-mix(in oklab, var(--brand) 55%, transparent), transparent 60%), radial-gradient(ellipse at 70% 70%, color-mix(in oklab, var(--brand-glow) 45%, transparent), transparent 60%), var(--surface)",
                    }}
                  />
                  <div className="absolute inset-0 grid-bg opacity-60" />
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
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/80">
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

          {/* Under-video stats block */}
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
              const Icon = s.icon === "globe" ? Globe : s.icon === "shield" ? Shield : FolderKanban;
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
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#top" className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-glow shadow-[0_0_18px_var(--brand)]">
                  <Sparkles className="size-3.5 text-white" />
                </span>
                <span className="font-display text-base font-bold tracking-tight">SOVEREIGN/CO</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {t(content.footer.tagline, lang)}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1.5 text-[11px] text-muted-foreground">
                <MapPin className="size-3 text-brand" />
                {lang === "en" ? "Remote · Worldwide" : "Удалённо · По всему миру"}
              </div>
            </div>

            {/* Product */}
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

            {/* Company */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                {t(content.footer.columns.company, lang)}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#why" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.about, lang)}</a></li>
                <li><a href="#video" className="text-muted-foreground transition-colors hover:text-foreground">{lang === "en" ? "Watch" : "Видео"}</a></li>
                <li><a href="#cta" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.nav.cta, lang)}</a></li>
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-foreground">{t(content.footer.links.privacy, lang)}</a></li>
              </ul>
            </div>

            {/* Contact */}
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
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              © 2026 SOVEREIGN/CO · {t(content.footer.rights, lang)}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-green-400 pulse-dot" />
              {lang === "en" ? "All systems online" : "Все системы в строю"}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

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

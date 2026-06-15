import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { ArrowLeft, Lock, Sparkles, Users } from "lucide-react";

import { LangProvider, useLang, t } from "@/lib/lang";
import { content } from "@/lib/content";
import { FloatingBackground } from "@/components/FloatingBackground";
import { NeuralWeb } from "@/components/NeuralWeb";
import { Reveal } from "@/components/Reveal";
import { getWaitlistQueue } from "@/lib/waitlist.functions";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/queue")({
  head: () => ({
    meta: [
      { title: "Waitlist Queue — SOVEREIGN/AI" },
      {
        name: "description",
        content: "Live waitlist queue for SOVEREIGN/AI consulting cohorts.",
      },
      { property: "og:title", content: "Waitlist Queue — SOVEREIGN/AI" },
      {
        property: "og:description",
        content: "See live waitlist positions for the next AI consulting cohort.",
      },
    ],
  }),
  component: () => (
    <LangProvider>
      <QueuePage />
    </LangProvider>
  ),
});

function QueuePage() {
  const { lang } = useLang();
  const c = content.queue;
  const fetchQueue = useServerFn(getWaitlistQueue);

  const { data, isLoading } = useQuery({
    queryKey: ["waitlist-queue"],
    queryFn: () => fetchQueue(),
    refetchInterval: 10_000,
    staleTime: 5_000,
  });

  const entries = data?.entries ?? [];
  const totalOnList = data?.totalOnList ?? 0;
  const isFull = data?.isFull ?? false;

  return (
    <div className="relative min-h-screen text-foreground">
      <FloatingBackground />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-50">
        <NeuralWeb density={14} />
      </div>

      <nav className="sticky top-0 z-50 glass">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-glow shadow-[0_0_18px_var(--brand)]">
              <Sparkles className="size-3.5 text-white" />
            </span>
            <span className="font-display text-base font-bold tracking-tight">
              {t(content.brand, lang)}
            </span>
          </Link>
          <Link
            to="/"
            onClick={() => trackEvent("queue_back_home")}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {t(c.backHome, lang)}
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:pt-16">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-brand">
            <Lock className="size-3" />
            {isFull
              ? lang === "en"
                ? "Cohort Q1 · Full"
                : "Когорта Q1 · Закрыта"
              : lang === "en"
                ? "Live waitlist"
                : "Живой вэйтлист"}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
            {t(c.title, lang)}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">{t(c.sub, lang)}</p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/60 px-4 py-3">
              <Users className="size-4 text-brand" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {lang === "en" ? "On waitlist" : "В вэйтлисте"}
              </span>
              <span className="font-display text-xl font-bold text-gradient">{totalOnList}</span>
            </div>
            <Link
              to="/"
              hash="waitlist"
              onClick={() => trackEvent("cta_click", { location: "queue", label: "join_q2" })}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3 text-sm font-medium text-brand-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-strong)]"
            >
              {t(c.joinAgain, lang)}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur">
            <div className="grid grid-cols-[60px_1.2fr_1fr_1fr_90px] gap-4 border-b border-border bg-card/60 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>{t(c.headers.position, lang)}</span>
              <span>{t(c.headers.who, lang)}</span>
              <span className="hidden sm:block">{t(c.headers.company, lang)}</span>
              <span className="hidden sm:block">{t(c.headers.role, lang)}</span>
              <span className="text-right">{t(c.headers.joined, lang)}</span>
            </div>

            {isLoading && (
              <div className="px-5 py-10 text-center text-sm text-muted-foreground">…</div>
            )}

            {!isLoading && entries.length === 0 && (
              <div className="px-5 py-10 text-center text-sm text-muted-foreground">
                {t(c.emptyLive, lang)}
              </div>
            )}

            {entries.map((e, i) => (
              <motion.div
                key={e.queueNumber}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-[60px_1.2fr_1fr_1fr_90px] items-center gap-4 border-b border-border/60 px-5 py-3.5 text-sm last:border-b-0 hover:bg-card/40"
              >
                <span className="font-mono text-xs text-brand">#{e.queueNumber}</span>
                <span className="truncate font-medium text-foreground">{e.name}</span>
                <span className="hidden truncate text-muted-foreground sm:block">{e.company}</span>
                <span className="hidden truncate text-muted-foreground sm:block">{e.role}</span>
                <span className="text-right font-mono text-[11px] text-muted-foreground">
                  {timeAgo(e.createdAt, lang)}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.45}>
          <p className="mt-6 text-center text-xs text-muted-foreground">{t(c.placeholder, lang)}</p>
        </Reveal>
      </main>
    </div>
  );
}

function timeAgo(ts: number, lang: "en" | "ru") {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60_000);
  if (m < 1) return lang === "en" ? "just now" : "сейчас";
  if (m < 60) return lang === "en" ? `${m}m ago` : `${m}м назад`;
  const h = Math.floor(m / 60);
  if (h < 24) return lang === "en" ? `${h}h ago` : `${h}ч назад`;
  const d = Math.floor(h / 24);
  return lang === "en" ? `${d}d ago` : `${d}д назад`;
}

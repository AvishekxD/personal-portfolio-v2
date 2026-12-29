import { useEffect, useMemo, useRef, useState } from "react";
import { animate, m, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "../data/portfolio";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface CachedData {
  savedAt: number;
  payload: ContributionResponse;
}

const USERNAME = "AvishekxD";
const CACHE_KEY = `gh-contrib-${USERNAME}-last`;
const CACHE_TTL_MS = 30 * 60 * 1000;
const API_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;
const EASE = [0.22, 1, 0.36, 1] as const;

const MONO_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--gh-0)",
  1: "var(--gh-1)",
  2: "var(--gh-2)",
  3: "var(--gh-3)",
  4: "var(--gh-4)",
};

const GREEN_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--gh-g0)",
  1: "var(--gh-g1)",
  2: "var(--gh-g2)",
  3: "var(--gh-g3)",
  4: "var(--gh-g4)",
};

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string): string {
  return DATE_FORMATTER.format(new Date(`${iso}T00:00:00Z`));
}

function readCache(): ContributionResponse | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedData;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    if (!Array.isArray(parsed.payload?.contributions)) return null;
    return parsed.payload;
  } catch {
    return null;
  }
}

function writeCache(payload: ContributionResponse) {
  try {
    const entry: CachedData = { savedAt: Date.now(), payload };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {}
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 0.75,
      ease: EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function GithubGraph() {
  const [data, setData] = useState<ContributionResponse | null>(() => readCache());
  const [error, setError] = useState(false);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [tone, setTone] = useState<"green" | "mono">("green");
  const scrollRef = useRef<HTMLDivElement>(null);
  const palette = tone === "green" ? GREEN_COLORS : MONO_COLORS;

  useEffect(() => {
    if (data) return;
    const controller = new AbortController();

    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ContributionResponse>;
      })
      .then((json) => {
        if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
          throw new Error("Unexpected response");
        }
        writeCache(json);
        setData(json);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(true);
      });

    return () => controller.abort();
  }, [data]);

  const { weeks, monthLabels, totalCount, activeDays, bestStreak, peakDay } =
    useMemo(() => {
      if (!data?.contributions?.length) {
        return {
          weeks: [],
          monthLabels: [],
          totalCount: 0,
          activeDays: 0,
          bestStreak: 0,
          peakDay: null as ContributionDay | null,
        };
      }

      const days = data.contributions;
      const firstDate = new Date(`${days[0].date}T00:00:00Z`);
      const leadingEmpty = firstDate.getUTCDay();

      const padded: Array<ContributionDay | null> = [
        ...Array.from({ length: leadingEmpty }, () => null),
        ...days,
      ];

      const groupedWeeks: Array<Array<ContributionDay | null>> = [];
      for (let i = 0; i < padded.length; i += 7) {
        groupedWeeks.push(padded.slice(i, i + 7));
      }

      const labels: Array<{ weekIndex: number; label: string }> = [];
      let lastMonth = -1;

      groupedWeeks.forEach((week, weekIndex) => {
        const firstReal = week.find((d): d is ContributionDay => d !== null);
        if (!firstReal) return;
        const date = new Date(`${firstReal.date}T00:00:00Z`);
        const month = date.getUTCMonth();
        if (month !== lastMonth) {
          const label = MONTH_FORMATTER.format(date);
          if (
            labels.length === 0 ||
            weekIndex - labels[labels.length - 1].weekIndex >= 3
          ) {
            labels.push({ weekIndex, label });
            lastMonth = month;
          }
        }
      });

      let active = 0;
      let streak = 0;
      let maxStreak = 0;
      let busiest: ContributionDay | null = null;

      for (const d of days) {
        if (d.count > 0) {
          active += 1;
          streak += 1;
          if (streak > maxStreak) maxStreak = streak;
          if (!busiest || d.count >= busiest.count) busiest = d;
        } else {
          streak = 0;
        }
      }

      const total =
        typeof data.total?.lastYear === "number"
          ? data.total.lastYear
          : days.reduce((sum, d) => sum + d.count, 0);

      return {
        weeks: groupedWeeks,
        monthLabels: labels,
        totalCount: total,
        activeDays: active,
        bestStreak: maxStreak,
        peakDay: busiest,
      };
    }, [data]);

  // Show the most recent weeks by default on smaller screens.
  useEffect(() => {
    if (weeks.length > 0 && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [weeks.length]);

  const monthLabelMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const item of monthLabels) {
      map.set(item.weekIndex, item.label);
    }
    return map;
  }, [monthLabels]);

  return (
    <m.section
      id="activity"
      aria-labelledby="activity-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="activity-heading"
          className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
        >
          <span className="mr-2 opacity-50">05</span>GitHub Activity
        </h2>

        <a
          href={SITE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <span>@{USERNAME}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="rounded-xl border border-line bg-bg p-3.5 sm:p-4">
        {error ? (
          <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-ink-secondary">
            <span>Couldn't load the live contribution graph right now.</span>
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : weeks.length === 0 ? (
          <div
            className="h-[158px] animate-pulse rounded-md bg-surface"
            aria-label="Loading GitHub contribution graph"
          />
        ) : (
          <>
            {/* #1 Compact 3-stat strip with count-up */}
            <dl className="mb-3.5 grid grid-cols-3 gap-3 border-b border-line pb-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  Past year
                </dt>
                <dd className="mt-0.5 text-lg font-semibold tracking-tight text-ink">
                  <CountUp value={totalCount} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  Active days
                </dt>
                <dd className="mt-0.5 text-lg font-semibold tracking-tight text-ink">
                  <CountUp value={activeDays} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  Best streak
                </dt>
                <dd className="mt-0.5 text-lg font-semibold tracking-tight text-ink">
                  <CountUp value={bestStreak} suffix="d" />
                </dd>
              </div>
            </dl>

            <div
              ref={scrollRef}
              className="overflow-x-auto pb-1 [scrollbar-width:thin]"
            >
              <div className="inline-flex min-w-max flex-col gap-1.5">
                {/* Month labels */}
                <div className="flex gap-[2px] font-mono text-[10px] leading-none text-ink-muted">
                  {weeks.map((_, weekIndex) => (
                    <span
                      key={weekIndex}
                      className="w-[9px] shrink-0 overflow-visible whitespace-nowrap"
                    >
                      {monthLabelMap.get(weekIndex) ?? ""}
                    </span>
                  ))}
                </div>

                {/* Contribution grid with smooth palette cross-fade */}
                <div
                  className="flex gap-[2px]"
                  role="group"
                  aria-label={`${totalCount} GitHub contributions in the last year for ${USERNAME}`}
                  onMouseLeave={() => setSelectedDay(null)}
                >
                  {weeks.map((week, weekIndex) => (
                    <m.div
                      key={weekIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(weekIndex * 0.006, 0.32),
                        ease: EASE,
                      }}
                      className="flex flex-col gap-[2px]"
                    >
                      {week.map((day, dayIndex) => {
                        if (!day) {
                          return (
                            <span
                              key={`empty-${weekIndex}-${dayIndex}`}
                              className="h-[9px] w-[9px]"
                            />
                          );
                        }

                        const label = `${day.count} ${
                          day.count === 1 ? "contribution" : "contributions"
                        } on ${formatDate(day.date)}`;

                        return (
                          <button
                            key={day.date}
                            type="button"
                            aria-label={label}
                            onMouseEnter={() => setSelectedDay(day)}
                            onFocus={() => setSelectedDay(day)}
                            onBlur={() => setSelectedDay(null)}
                            style={{ backgroundColor: palette[day.level] }}
                            className="h-[9px] w-[9px] shrink-0 rounded-[2px] transition-[transform,background-color] duration-200 hover:scale-125 focus-visible:scale-125"
                          />
                        );
                      })}
                    </m.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
              {/* #3 Hover readout or busiest day summary */}
              <span aria-live="polite" className="tabular-nums">
                {selectedDay
                  ? `${selectedDay.count} ${
                      selectedDay.count === 1 ? "contribution" : "contributions"
                    } · ${formatDate(selectedDay.date)}`
                  : peakDay
                    ? `Peak: ${peakDay.count} on ${formatDate(peakDay.date)}`
                    : "Hover a square to inspect"}
              </span>

              <div className="flex items-center gap-3">
                {/* #2 Smooth segmented Green / Mono palette switch */}
                <div
                  role="group"
                  aria-label="Graph color palette"
                  className="inline-flex items-center rounded border border-line bg-surface/60 p-0.5 text-[10px]"
                >
                  {(["green", "mono"] as const).map((option) => {
                    const isActive = tone === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setTone(option)}
                        className={`relative cursor-pointer rounded-[3px] px-1.5 py-0.5 capitalize transition-colors ${
                          isActive
                            ? "text-ink"
                            : "text-ink-muted hover:text-ink-secondary"
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="gh-palette-pill"
                            transition={{
                              type: "spring",
                              stiffness: 460,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-[3px] bg-bg shadow-xs ring-1 ring-line"
                          />
                        )}
                        <span className="relative z-10">{option}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="mr-1">Less</span>
                  {([0, 1, 2, 3, 4] as const).map((level) => (
                    <span
                      key={level}
                      style={{ backgroundColor: palette[level] }}
                      className="h-[9px] w-[9px] rounded-[2px] transition-[background-color] duration-200"
                    />
                  ))}
                  <span className="ml-1">More</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </m.section>
  );
}

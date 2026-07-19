import React from "react";
import {
  Train,
  GraduationCap,
  Coins,
  UtensilsCrossed,
  Music,
  Home as HomeIcon,
  Compass,
  ArrowLeft,
} from "lucide-react";
import { CHAPTERS } from "../data/chapters";
import { Chapter, ChapterEyebrow } from "./Chapter";
import StatCounter from "./StatCounter";
import { FactRow, DailyCard, CompareRow } from "./Bits";
import { presetChipStyle } from "../styles/theme";

export default function Explore({ data, scrollRef, onScroll, progress, activeChapter, revealed, registerChapterRef, onReturn }) {
  return (
    <div style={{ position: "relative" }}>
      {/* Top bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.5rem",
          background: "rgba(11,13,20,0.9)",
          backdropFilter: "blur(6px)",
          borderBottom: "1px solid rgba(200,155,60,0.2)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Compass size={18} color="var(--brass)" />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.1rem" }}>TimeScope</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--brass)", marginLeft: 8 }}>
            {data.city} · {data.year}
          </span>
        </div>
        <button onClick={onReturn} style={{ ...presetChipStyle, display: "flex", alignItems: "center" }}>
          <ArrowLeft size={13} style={{ marginRight: 6 }} />
          Return to present
        </button>
      </div>

      {/* Time thread — desktop only */}
      <div className="hidden md:block" style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: 72, zIndex: 5 }}>
        <div style={{ position: "absolute", left: 35, top: "8%", bottom: "8%", width: 2, background: "rgba(200,155,60,0.25)" }} />
        {CHAPTERS.map((c, i) => {
          const top = 8 + (i / (CHAPTERS.length - 1)) * 84;
          return (
            <div
              key={c.key}
              style={{
                position: "absolute",
                left: 30,
                top: `${top}%`,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: activeChapter === i ? "var(--brass)" : "var(--void-soft)",
                border: "2px solid var(--brass-soft)",
                transition: "background .3s ease",
              }}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 26,
            top: `${8 + progress * 84}%`,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "var(--brass)",
            boxShadow: "0 0 12px rgba(200,155,60,0.7)",
            transition: "top .1s linear",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 54,
            top: `${8 + progress * 84}%`,
            transform: "translateY(-50%)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "var(--brass)",
            whiteSpace: "nowrap",
            writingMode: "vertical-rl",
          }}
        >
          {CHAPTERS[activeChapter]?.label}
        </div>
      </div>

      {/* Scrollable chapters */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="ts-scroll"
        style={{ height: "calc(100vh - 61px)", overflowY: "auto", padding: "2.5rem 1.5rem 4rem", marginLeft: 0 }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto 2rem" }} className="md:pl-16">
          {/* HERO */}
          <div ref={registerChapterRef} data-idx={0}>
            <Chapter idx={0} revealed={revealed.has(0)}>
              <ChapterEyebrow index={0} total={CHAPTERS.length} label={CHAPTERS[0].label} />
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 2.8rem)", margin: "0 0 8px" }}>
                {data.city}, {data.year}
              </h2>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.6, marginBottom: 20 }}>{data.heroNote}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
                <FactRow label="Country" value={data.country} />
                <FactRow label="Government" value={data.government} />
                <FactRow label="Major event" value={data.majorEvent} />
              </div>
            </Chapter>
          </div>

          {/* TIMELINE */}
          <div ref={registerChapterRef} data-idx={1}>
            <Chapter idx={1} revealed={revealed.has(1)} tone="dim">
              <ChapterEyebrow index={1} total={CHAPTERS.length} label={CHAPTERS[1].label} />
              <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 12 }}>
                {data.timeline.map((t) => (
                  <div key={t.year} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ember)", minWidth: 60 }}>{t.year}</div>
                    <div style={{ flex: 1, borderLeft: "2px solid var(--brass-soft)", paddingLeft: 14, paddingBottom: 6 }}>{t.note}</div>
                  </div>
                ))}
              </div>
            </Chapter>
          </div>

          {/* STATS */}
          <div ref={registerChapterRef} data-idx={2}>
            <Chapter idx={2} revealed={revealed.has(2)}>
              <ChapterEyebrow index={2} total={CHAPTERS.length} label={CHAPTERS[2].label} />
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12 }}>
                {data.stats.map((s) => (
                  <StatCounter key={s.label} stat={s} />
                ))}
              </div>
            </Chapter>
          </div>

          {/* EVENTS */}
          <div ref={registerChapterRef} data-idx={3}>
            <Chapter idx={3} revealed={revealed.has(3)} tone="dim">
              <ChapterEyebrow index={3} total={CHAPTERS.length} label={CHAPTERS[3].label} />
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 12 }}>
                {data.events.map((e) => (
                  <div key={e.title} style={{ padding: "1rem 1.2rem", background: "var(--parchment)", borderRadius: 6, borderLeft: "3px solid var(--ember)" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--ember)", marginBottom: 4 }}>{e.date}</div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.15rem", marginBottom: 6 }}>{e.title}</div>
                    <div style={{ fontSize: "0.95rem", lineHeight: 1.55 }}>{e.desc}</div>
                  </div>
                ))}
              </div>
            </Chapter>
          </div>

          {/* PEOPLE */}
          <div ref={registerChapterRef} data-idx={4}>
            <Chapter idx={4} revealed={revealed.has(4)}>
              <ChapterEyebrow index={4} total={CHAPTERS.length} label={CHAPTERS[4].label} />
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12 }}>
                {data.people.map((p) => (
                  <div key={p.name} style={{ flex: "1 1 220px", padding: "1.2rem", background: "var(--parchment-dim)", borderRadius: 6 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "var(--brass)",
                        color: "var(--void)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        marginBottom: 10,
                      }}
                    >
                      {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--ember)", margin: "2px 0 8px" }}>{p.role}</div>
                    <div style={{ fontSize: "0.9rem", lineHeight: 1.5 }}>{p.note}</div>
                  </div>
                ))}
              </div>
            </Chapter>
          </div>

          {/* DAILY LIFE */}
          <div ref={registerChapterRef} data-idx={5}>
            <Chapter idx={5} revealed={revealed.has(5)} tone="dim">
              <ChapterEyebrow index={5} total={CHAPTERS.length} label={CHAPTERS[5].label} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginTop: 12 }}>
                <DailyCard icon={Train} title="Transport" text={data.dailyLife.transport} />
                <DailyCard icon={GraduationCap} title="Education" text={data.dailyLife.education} />
                <DailyCard icon={Coins} title="Currency" text={data.dailyLife.currency} />
                <DailyCard icon={UtensilsCrossed} title="Food" text={data.dailyLife.food} />
                <DailyCard icon={Music} title="Entertainment" text={data.dailyLife.entertainment} />
                <DailyCard icon={HomeIcon} title="Housing" text={data.dailyLife.housing} />
              </div>
            </Chapter>
          </div>

          {/* NEWSPAPER */}
          <div ref={registerChapterRef} data-idx={6}>
            <Chapter idx={6} revealed={revealed.has(6)}>
              <ChapterEyebrow index={6} total={CHAPTERS.length} label={CHAPTERS[6].label} />
              <div style={{ border: "1px solid var(--paper-text)", padding: "1.5rem", background: "var(--parchment)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10, borderBottom: "1px solid var(--paper-text)", paddingBottom: 8 }}>
                  {data.newspaper.outlet}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.6rem", marginBottom: 10, lineHeight: 1.2 }}>
                  {data.newspaper.headline}
                </div>
                <div style={{ fontSize: "0.95rem", lineHeight: 1.6, fontStyle: "italic" }}>{data.newspaper.snippet}</div>
              </div>
            </Chapter>
          </div>

          {/* FUN FACTS */}
          <div ref={registerChapterRef} data-idx={7}>
            <Chapter idx={7} revealed={revealed.has(7)} tone="dim">
              <ChapterEyebrow index={7} total={CHAPTERS.length} label={CHAPTERS[7].label} />
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                {data.funFacts.map((f, i) => (
                  <div key={i} style={{ padding: "0.9rem 1.1rem", background: "var(--parchment)", borderRadius: 999, fontSize: "0.92rem" }}>
                    {f}
                  </div>
                ))}
              </div>
            </Chapter>
          </div>

          {/* COMPARE */}
          <div ref={registerChapterRef} data-idx={8}>
            <Chapter idx={8} revealed={revealed.has(8)}>
              <ChapterEyebrow index={8} total={CHAPTERS.length} label={CHAPTERS[8].label} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 12 }}>
                <div style={{ padding: "1.2rem", background: "var(--parchment-dim)", borderRadius: 6 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--ember)", marginBottom: 10 }}>{data.year}</div>
                  <CompareRow label="Population" value={data.compare.then.population} />
                  <CompareRow label="Skyline" value={data.compare.then.skyline} />
                  <CompareRow label="Transport" value={data.compare.then.transport} />
                </div>
                <div style={{ padding: "1.2rem", background: "var(--parchment)", borderRadius: 6 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--ember)", marginBottom: 10 }}>Today</div>
                  <CompareRow label="Population" value={data.compare.now.population} />
                  <CompareRow label="Skyline" value={data.compare.now.skyline} />
                  <CompareRow label="Transport" value={data.compare.now.transport} />
                </div>
              </div>
            </Chapter>
          </div>
        </div>
      </div>
    </div>
  );
}

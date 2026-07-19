"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { PRESETS } from "./data/presets";
import { buildYearSequence, matchPreset } from "./lib/time";
import { GLOBAL_STYLE } from "./styles/theme";
import Landing from "./components/Landing";
import Traveling from "./components/Traveling";
import Explore from "./components/Explore";

export default function TimeScope() {
  const [stage, setStage] = useState("landing"); // landing | traveling | explore
  const [cityInput, setCityInput] = useState("");
  const [yearInput, setYearInput] = useState("");
  const [notice, setNotice] = useState("");
  const [activeKey, setActiveKey] = useState(null);
  const [displayYear, setDisplayYear] = useState(2026);
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set());

  const scrollRef = useRef(null);
  const chapterRefs = useRef([]);
  chapterRefs.current = [];
  const registerChapterRef = (el) => el && chapterRefs.current.push(el);

  const data = activeKey ? PRESETS[activeKey] : null;

  const startTravel = (key) => {
    setActiveKey(key);
    setNotice("");
    setStage("traveling");
  };

  const handleExplore = () => {
    const key = matchPreset(cityInput);
    if (key) {
      startTravel(key);
    } else {
      setNotice("That chapter hasn't been written yet — try one of the destinations below.");
    }
  };

  const returnToPresent = () => {
    setStage("landing");
    setActiveKey(null);
    setProgress(0);
    setActiveChapter(0);
    setRevealed(new Set());
  };

  // Travel sequence
  useEffect(() => {
    if (stage !== "traveling" || !activeKey) return;
    const target = PRESETS[activeKey].year;
    const seq = buildYearSequence(target);
    let idx = 0;
    setDisplayYear(seq[0]);
    const interval = setInterval(() => {
      idx += 1;
      if (idx < seq.length) setDisplayYear(seq[idx]);
    }, 260);
    const finish = setTimeout(() => {
      clearInterval(interval);
      setStage("explore");
    }, 260 * seq.length + 700);
    return () => {
      clearInterval(interval);
      clearTimeout(finish);
    };
  }, [stage, activeKey]);

  // Scroll progress
  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const pct = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
    setProgress(Math.min(1, Math.max(0, pct)));
  }, []);

  // Chapter reveal + active-chapter tracking
  useEffect(() => {
    if (stage !== "explore") return;
    const root = scrollRef.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.idx);
          if (entry.isIntersecting) {
            setRevealed((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
          }
          if (entry.intersectionRatio > 0.5) setActiveChapter(idx);
        });
      },
      { root, threshold: [0.15, 0.5] }
    );
    chapterRefs.current.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [stage, activeKey]);

  return (
    <div className="ts-root" style={{ minHeight: "100vh", width: "100%" }}>
      <style>{GLOBAL_STYLE}</style>

      {stage === "landing" && (
        <Landing
          cityInput={cityInput}
          setCityInput={setCityInput}
          yearInput={yearInput}
          setYearInput={setYearInput}
          notice={notice}
          onExplore={handleExplore}
          onPreset={startTravel}
        />
      )}

      {stage === "traveling" && <Traveling displayYear={displayYear} city={activeKey ? PRESETS[activeKey].city : ""} />}

      {stage === "explore" && data && (
        <Explore
          data={data}
          scrollRef={scrollRef}
          onScroll={onScroll}
          progress={progress}
          activeChapter={activeChapter}
          revealed={revealed}
          registerChapterRef={registerChapterRef}
          onReturn={returnToPresent}
        />
      )}
    </div>
  );
}

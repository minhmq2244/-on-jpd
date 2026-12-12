// Ôn JPD133 Bài 1–11 — home page is the lesson roadmap: one card per Bài
// (1–11) plus the Trợ từ tổng hợp and the two chuyên sâu units, each with
// per-section counts and the learner's saved flashcard progress. Opening a
// card goes to that unit's own pages (Từ vựng / Động từ / Kanji / Ngữ pháp /
// Flashcard), rendered by review.tsx from the learner's own JPD133 files.

import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { api } from "./api";
import { FuriganaContext } from "./furigana";
import {
FuriganaToggle,
parseVoiceSettings,
usePlayer,
VoiceSettingsPanel,
VOICE_DEFAULTS,
type VoiceSettings,
} from "./components";
import { unlockSpeechOnFirstTap } from "./speech";
import {
REVIEW_UNITS,
ReviewUnitView,
reviewProgressHint,
type ReviewUnitMeta,
} from "./review";
import { REVIEW_DATA } from "./data/review-data";

const FURIGANA_KEY = "setting:furigana";

export function App() {
  const [currentUnitId, setCurrentUnitId] = useState<string | null>(null);

  const progressQuery = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.getProgress({}),
  });

  const saveMutation = useMutation({
    mutationFn: (args: { key: string; state: string }) =>
      api.setProgress(args),
  });

  const progressMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of progressQuery.data?.items ?? []) {
      map.set(item.key, item.state);
    }
    return map;
  }, [progressQuery.data]);

  const furiganaOn = progressMap.get(FURIGANA_KEY) !== "off";

  const save = (key: string, state: string) => {
    saveMutation.mutate({ key, state });
  };

  // Voice settings (setting:voice): recorded clips vs the device Japanese
  // voices picked the nihon-go repo's way. Adopted once from saved progress
  // when it loads, then kept in local state and saved on every change.
  const [voiceSettings, setVoiceSettings] =
    useState<VoiceSettings>(VOICE_DEFAULTS);
  const voiceAdoptedRef = useRef(false);
  useEffect(() => {
    if (voiceAdoptedRef.current) return;
    const raw = progressMap.get("setting:voice");
    if (raw !== undefined) {
      voiceAdoptedRef.current = true;
      setVoiceSettings(parseVoiceSettings(raw));
    }
  }, [progressMap]);

  const changeVoiceSettings = (patch: Partial<VoiceSettings>) => {
    voiceAdoptedRef.current = true;
    setVoiceSettings((prev) => {
      const next = { ...prev, ...patch };
      save("setting:voice", JSON.stringify(next));
      return next;
    });
  };

  const player = usePlayer(voiceSettings);

  // iOS Safari only allows device speech after a first tap (from the repo).
  useEffect(() => unlockSpeechOnFirstTap(), []);

  const toggleFurigana = () => {
    save(FURIGANA_KEY, furiganaOn ? "off" : "on");
  };

  const currentUnit: ReviewUnitMeta | undefined = currentUnitId
    ? REVIEW_UNITS.find((u) => u.id === currentUnitId)
    : undefined;

  // Totals are counted per bài (a word or grammar pattern taught in two
  // lessons counts in both), so the header always matches the sum of the
  // per-lesson cards below it.
  const totals = useMemo(() => {
    let words = 0;
    let known = 0;
    let grammar = 0;
    for (let n = 1; n <= 11; n++) {
      const lessonWords = REVIEW_DATA.vocab.filter((w) =>
        w.lessons.includes(n),
      );
      words += lessonWords.length;
      known += lessonWords.filter(
        (w) =>
          progressMap.get(`flashcard:on-tap-bai-${n}:${w.id}`) === "known",
      ).length;
      grammar += REVIEW_DATA.grammar.filter((g) =>
        g.lessons.includes(n),
      ).length;
    }
    return { words, known, grammar };
  }, [progressMap]);

  const openUnit = (unit: ReviewUnitMeta) => {
    player.stop();
    setCurrentUnitId(unit.id);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <FuriganaContext.Provider value={furiganaOn}>
      <div className="min-h-screen bg-[var(--bg)] font-display text-[var(--text)]">
        {currentUnit ? (
          <ReviewUnitView
            key={currentUnit.id}
            unit={currentUnit}
            player={player}
            progressMap={progressMap}
            onSave={save}
            onBackHome={() => {
              player.stop();
              setCurrentUnitId(null);
              window.scrollTo({ top: 0, behavior: "auto" });
            }}
            furiganaOn={furiganaOn}
            onToggleFurigana={toggleFurigana}
            voiceSettings={voiceSettings}
            onVoiceSettingsChange={changeVoiceSettings}
          />
        ) : (
          <>
            {/* Thanh chức năng ghim cố định ở trang chủ: bật/tắt furigana
                và tiến độ thuộc từ luôn thấy khi kéo xuống danh sách bài. */}
            <div className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
              <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-[var(--dim)]">
                    Ôn lại trọn kiến thức đã học ở trường, Bài 1 đến Bài 11.
                  </p>
                  <FuriganaToggle on={furiganaOn} onToggle={toggleFurigana} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-semibold ring-1 ring-[var(--border)]">
                    Đã nhớ {totals.known}/{totals.words} từ vựng
                  </span>
                  <span className="text-sm text-[var(--dim)]">
                    {totals.words} từ vựng · {REVIEW_DATA.verbs.length} động từ ·{" "}
                    {REVIEW_DATA.kanji.length} kanji · {totals.grammar} mẫu ngữ
                    pháp
                  </span>
                </div>
                <div
                  className="mt-3 h-2 max-w-md overflow-hidden rounded-full bg-[var(--surface)] ring-1 ring-[var(--border)]"
                  role="progressbar"
                  aria-valuenow={totals.known}
                  aria-valuemin={0}
                  aria-valuemax={totals.words}
                  aria-label="Tiến độ thuộc từ vựng Bài 1–11"
                >
                  <div
                    className="h-full rounded-full bg-[#3da35d] transition-all"
                    style={{
                      width: `${totals.words ? (totals.known / totals.words) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
            <header className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
              <div className="max-w-2xl">
                <VoiceSettingsPanel
                  player={player}
                  settings={voiceSettings}
                  onChange={changeVoiceSettings}
                  idPrefix="home"
                />
              </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {REVIEW_UNITS.map((unit) => {
                  const hint = reviewProgressHint(unit, progressMap);
                  const isLesson = unit.kind === "lesson";
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => openUnit(unit)}
                      aria-label={`Mở ${unit.nameVi}: ${unit.blurb}`}
                      className="group flex items-start gap-4 rounded-2xl bg-[var(--surface)] p-5 text-left ring-1 ring-[var(--border)] transition-colors hover:bg-[var(--space-surface-alt)]"
                    >
                      <span
                        className={`jp flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-bold ring-1 ${
                          isLesson
                            ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent"
                            : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-[var(--border)]"
                        }`}
                      >
                        {unit.badge}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-lg font-bold">
                            {unit.nameVi}
                          </span>
                          <span className="jp text-sm text-[var(--dim)]">
                            {unit.nameJp}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">
                          {unit.blurb}
                        </span>
                        {hint && (
                          <span className="mt-2 block text-xs font-semibold">
                            {hint}
                          </span>
                        )}
                      </span>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--dim)] transition-transform group-hover:translate-x-0.5" />
                    </button>
                  );
                })}
              </div>
            </main>
          </>
        )}
      </div>
    </FuriganaContext.Provider>
  );
}

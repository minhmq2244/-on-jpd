// Đọc hiểu cho Bài 1–11 — mỗi bài có 3 bài đọc viết để dùng hết các mẫu
// ngữ pháp của bài cùng phần lớn từ vựng / động từ của bài (đối chiếu ở
// cuối trang). Mỗi bài đọc có bản dịch Việt từng đoạn (bật/tắt được),
// nút nghe bằng giọng máy trên máy người học (không có file thu sẵn cho
// phần này), và 4 câu hỏi trắc nghiệm chấm ngay kèm giải thích — điểm
// cao nhất của từng bài đọc được lưu lại qua progress actions.

import { useMemo, useState } from "react";
import {
BookOpen,
Check,
Eye,
EyeOff,
MessagesSquare,
Play,
RotateCcw,
Square,
Trophy,
X,
} from "lucide-react";
import { Furi } from "./furigana";
import { stickyUnderNavStyle, type Player } from "./components";
import { REVIEW_DATA } from "./data/review-data";
import {
readingsForLesson,
type LessonReading,
} from "./data/reading-data";

const READING_KEY_PREFIX = "reading:";

export function parseReadingBest(
  raw: string | undefined,
): { best: number; total: number } | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { best?: number; total?: number };
    if (typeof parsed.best === "number" && typeof parsed.total === "number")
      return { best: parsed.best, total: parsed.total };
    return null;
  } catch {
    return null;
  }
}

function ReadingPlayer({
  reading,
  player,
  unitId,
  savedBest,
  onSaveBest,
}: {
  reading: LessonReading;
  player: Player;
  unitId: string;
  savedBest: { best: number; total: number } | null;
  onSaveBest: (best: number, total: number) => void;
}) {
  const [showVi, setShowVi] = useState(true);
  const [hideJp, setHideJp] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    reading.questions.map(() => null),
  );

  const fullText = useMemo(
    () => reading.paragraphs.map((p) => p.jp).join(" "),
    [reading],
  );
  const wholeId = `${unitId}-reading-${reading.id}-whole`;
  const playingWhole = player.playingId === wholeId;
  const canListen = player.ttsOk && player.voices.length > 0;

  const answeredCount = answers.filter((a) => a !== null).length;
  const correctCount = answers.filter(
    (a, i) => a !== null && a === reading.questions[i]?.answer,
  ).length;
  const finished = answeredCount === reading.questions.length;

  const pick = (qi: number, oi: number) => {
    setAnswers((prev) => {
      if (prev[qi] !== null) return prev;
      const next = [...prev];
      next[qi] = oi;
      const done = next.filter((a) => a !== null).length;
      if (done === reading.questions.length) {
        const score = next.filter(
          (a, i) => a === reading.questions[i]?.answer,
        ).length;
        if (!savedBest || score > savedBest.best) {
          onSaveBest(score, reading.questions.length);
        }
      }
      return next;
    });
  };

  const resetQuiz = () => setAnswers(reading.questions.map(() => null));

  const toggleWhole = () => {
    if (playingWhole) {
      player.stop();
      return;
    }
    player.speak(wholeId, fullText, { role: "a" });
  };

  return (
    <div>
      {/* Thanh công cụ đọc ghim cố định ngay dưới thanh mục lục của bài:
          kéo xuống các đoạn và câu hỏi phía dưới vẫn bấm Nghe toàn bài /
          Dịch Việt / Ẩn chữ được, không phải kéo ngược lên đầu. */}
      <div className="sticky z-10" style={stickyUnderNavStyle}>
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-3 shadow-sm ring-1 ring-[var(--border)]">
          <button
            type="button"
            onClick={toggleWhole}
            disabled={!canListen}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
              playingWhole
                ? "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                : "bg-[var(--accent)] text-[var(--on-accent)] disabled:opacity-50"
            }`}
          >
            {playingWhole ? (
              <Square className="h-4 w-4" fill="currentColor" />
            ) : (
              <Play className="h-4 w-4" fill="currentColor" />
            )}
            {playingWhole ? "Dừng nghe" : "Nghe toàn bài"}
          </button>
          <button
            type="button"
            onClick={() => setShowVi((v) => !v)}
            aria-pressed={showVi}
            className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)] transition-colors"
          >
            {showVi ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
            Dịch Việt
          </button>
          <button
            type="button"
            onClick={() => setHideJp((v) => !v)}
            aria-pressed={hideJp}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              hideJp
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--surface)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            {hideJp ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
            Ẩn chữ
          </button>
          {savedBest && (
            <span className="flex items-center gap-1.5 rounded-full bg-[var(--space-surface-alt)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]">
              <Trophy className="h-4 w-4 text-[var(--accent)]" />
              Điểm cao nhất: {savedBest.best}/{savedBest.total}
            </span>
          )}
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
        {canListen
            ? "Phần đọc hiểu nghe bằng giọng máy trên máy bạn (giọng đã chọn ở panel “Giọng đọc” tại Mục lục của bài, tốc độ dùng chung của web). Bấm loa ở từng đoạn để nghe riêng đoạn đó."
            : "Phần đọc hiểu chưa có file thu sẵn: muốn nghe, hãy cài giọng đọc tiếng Nhật cho máy (xem panel “Giọng đọc” ở Mục lục của bài) — khi máy có giọng Nhật, nút nghe sẽ hoạt động. Bạn vẫn đọc và làm câu hỏi bình thường."}
      </p>

      {/* Các đoạn văn */}
      <div className="mt-5 space-y-4">
        {reading.paragraphs.map((para, pi) => {
          const pid = `${unitId}-reading-${reading.id}-p${pi}`;
          const active = player.playingId === pid;
          return (
            <article
              key={pi}
              className={`rounded-2xl bg-[var(--surface)] p-5 ring-1 ${
                active ? "ring-[var(--accent)]" : "ring-[var(--border)]"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  {hideJp ? (
                    <p className="jp text-lg leading-loose tracking-[0.3em] text-[var(--dim)]">
                      ・・・・・・・・・・
                    </p>
                  ) : (
                    <p className="jp text-[17px] leading-loose text-[var(--text)]">
                      <Furi text={para.jp} />
                    </p>
                  )}
                  {showVi && (
                    <p className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-[15px] leading-relaxed text-[var(--dim)]">
                      {para.vi}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  disabled={!canListen}
                  onClick={() =>
                    active
                      ? player.stop()
                      : player.speak(pid, para.jp, { role: "a" })
                  }
                  aria-label={
                    active
                      ? `Dừng nghe đoạn ${pi + 1}`
                      : `Nghe đoạn ${pi + 1}: ${para.jp.slice(0, 24)}…`
                  }
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-40 ${
                    active
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "bg-[var(--space-surface-alt)] text-[var(--text)]"
                  }`}
                >
                  {active ? (
                    <Square className="h-4 w-4" fill="currentColor" />
                  ) : (
                    <Play className="h-4 w-4" fill="currentColor" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Câu hỏi luyện tập */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-xl font-bold text-[var(--text)]">
            Câu hỏi luyện tập
          </h3>
          <span
            className="rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
            role="status"
          >
            {finished
              ? `Hoàn thành: đúng ${correctCount}/${reading.questions.length} câu`
              : `Đã trả lời ${answeredCount}/${reading.questions.length} câu`}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetQuiz}
              className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)]"
            >
              <RotateCcw className="h-4 w-4" /> Làm lại
            </button>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">
          Chọn một đáp án cho mỗi câu — web chấm ngay và giải thích vì sao,
          giống cách ôn trắc nghiệm của bạn. Điểm cao nhất của bài đọc này
          được lưu lại.
        </p>

        <div className="mt-4 space-y-4">
          {reading.questions.map((q, qi) => {
            const picked = answers[qi] ?? null;
            const revealed = picked !== null;
            const isRight = picked === q.answer;
            return (
              <article
                key={qi}
                className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dim)]">
                  Câu {qi + 1}
                </p>
                <h4 className="jp mt-1.5 text-lg font-bold leading-relaxed text-[var(--text)]">
                  <Furi text={q.qJp} />
                </h4>
                <p className="mt-0.5 text-sm text-[var(--dim)]">{q.qVi}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oi) => {
                    const isAnswer = oi === q.answer;
                    const isPicked = picked === oi;
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={revealed}
                        onClick={() => pick(qi, oi)}
                        aria-label={`Chọn đáp án ${oi + 1} cho câu ${qi + 1}: ${opt.jp}`}
                        className={`rounded-2xl px-4 py-3 text-left ring-1 transition-colors ${
                          revealed && isAnswer
                            ? "bg-[#1e4634] text-[#7fe0ae] ring-transparent"
                            : revealed && isPicked
                              ? "bg-[#4a1f24] text-[#ff9aa0] ring-transparent"
                              : "bg-[var(--bg)]/40 text-[var(--text)] ring-[var(--border)] hover:bg-[var(--space-surface-alt)]"
                        }`}
                      >
                        <span className="jp block text-[15px] font-semibold leading-snug">
                          <Furi text={opt.jp} />
                        </span>
                        <span className="mt-0.5 block text-[13px] opacity-80">
                          {opt.vi}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {revealed && (
                  <div
                    role="status"
                    className={`mt-3 rounded-xl px-4 py-3 ring-1 ${
                      isRight
                        ? "bg-[#14301f] ring-[#2c6e50]"
                        : "bg-[#33191d] ring-[#7a3038]"
                    }`}
                  >
                    <p
                      className={`flex items-center gap-1.5 text-sm font-bold ${
                        isRight ? "text-[#7fe0ae]" : "text-[#ff9aa0]"
                      }`}
                    >
                      {isRight ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                      {isRight
                        ? "Đúng rồi!"
                        : `Chưa đúng — đáp án là: ${q.options[q.answer]?.jp ?? ""}`}
                    </p>
                    <p
                      className={`mt-1 text-sm leading-relaxed ${
                        isRight ? "text-[#cdeeda]" : "text-[#f3cdd1]"
                      }`}
                    >
                      {q.explain}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {finished && (
          <p
            className="mt-4 rounded-2xl bg-[var(--surface)] px-5 py-4 text-center text-[15px] font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
            role="status"
          >
            Bạn đúng {correctCount}/{reading.questions.length} câu ở bài đọc
            này.
            {savedBest && savedBest.best > correctCount
              ? ` Điểm cao nhất đã lưu: ${savedBest.best}/${savedBest.total}.`
              : " Điểm này đã được lưu làm điểm cao nhất."}{" "}
            Bấm “Làm lại” để luyện thêm lần nữa.
          </p>
        )}
      </div>
    </div>
  );
}

function ReadingCoveragePanel({ lesson }: { lesson: number }) {
  const readings = useMemo(() => readingsForLesson(lesson), [lesson]);
  const grammar = useMemo(
    () => REVIEW_DATA.grammar.filter((g) => g.lessons.includes(lesson)),
    [lesson],
  );
  const words = useMemo(
    () => REVIEW_DATA.vocab.filter((w) => w.lessons.includes(lesson)),
    [lesson],
  );
  const verbs = useMemo(
    () => REVIEW_DATA.verbs.filter((v) => v.lesson === lesson),
    [lesson],
  );
  const usedVocab = useMemo(() => {
    const set = new Set<string>();
    for (const r of readings) for (const id of r.vocabIds) set.add(id);
    return set;
  }, [readings]);
  const usedVerbs = useMemo(() => {
    const set = new Set<string>();
    for (const r of readings) for (const id of r.verbIds) set.add(id);
    return set;
  }, [readings]);
  const usedWords = words.filter((w) => usedVocab.has(w.id));
  const usedVerbList = verbs.filter((v) => usedVerbs.has(v.id));

  return (
    <div className="mt-10 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <h3 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text)]">
        <MessagesSquare className="h-5 w-5" />
        Kiến thức của Bài {lesson} trong các bài đọc này
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Đối chiếu trực tiếp với các mục Từ vựng, Động từ và Ngữ pháp của bài:{" "}
        {grammar.length}/{grammar.length} mẫu ngữ pháp · {usedWords.length}/
        {words.length} từ vựng · {usedVerbList.length}/{verbs.length} động từ
        đã xuất hiện trong các đoạn văn.
      </p>

      <h4 className="mt-5 text-sm font-bold text-[var(--text)]">
        Ngữ pháp ({grammar.length} mẫu)
      </h4>
      <ul className="mt-2 space-y-1.5">
        {grammar.map((g) => {
          const inReading = readings
            .map((r, ri) =>
              r.grammarTitles.includes(g.title) ? ri + 1 : null,
            )
            .filter((x): x is number => x !== null);
          return (
            <li key={g.id + g.title} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3da35d]" />
              <span className="min-w-0 flex-1 leading-relaxed text-[var(--text)]">
                {g.title}
              </span>
              <span className="shrink-0 text-xs font-semibold text-[var(--dim)]">
                Bài đọc {inReading.join(", ")}
              </span>
            </li>
          );
        })}
      </ul>

      <h4 className="mt-5 text-sm font-bold text-[var(--text)]">
        Từ vựng đã dùng ({usedWords.length}/{words.length} từ)
      </h4>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {usedWords.map((w) => (
          <span
            key={w.id}
            className="jp inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-1 text-[13px] font-medium text-[var(--text)]"
            title={w.vi}
          >
            {w.jp}
          </span>
        ))}
      </div>

      {verbs.length > 0 && (
        <>
          <h4 className="mt-5 text-sm font-bold text-[var(--text)]">
            Động từ đã dùng ({usedVerbList.length}/{verbs.length} động từ)
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {usedVerbList.map((v) => (
              <span
                key={v.id}
                className="jp inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-1 text-[13px] font-medium text-[var(--text)]"
              >
                {v.dict}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function LessonReadingsSection({
  lesson,
  player,
  unitId,
  progressMap,
  onSave,
}: {
  lesson: number;
  player: Player;
  unitId: string;
  progressMap: Map<string, string>;
  onSave: (key: string, state: string) => void;
}) {
  const readings = useMemo(() => readingsForLesson(lesson), [lesson]);
  const [activeId, setActiveId] = useState<string>(
    () => readings[0]?.id ?? "",
  );
  const active = readings.find((r) => r.id === activeId) ?? readings[0];

  if (!active) return null;

  const savedBest = parseReadingBest(
    progressMap.get(`${READING_KEY_PREFIX}${active.id}`),
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Chọn bài đọc hiểu"
      >
        {readings.map((r, i) => {
          const best = parseReadingBest(
            progressMap.get(`${READING_KEY_PREFIX}${r.id}`),
          );
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={r.id === active.id}
              onClick={() => {
                player.stop();
                setActiveId(r.id);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                r.id === active.id
                  ? "bg-[var(--accent)] text-[var(--on-accent)]"
                  : "bg-[var(--surface)] text-[var(--text)] ring-1 ring-[var(--border)]"
              }`}
            >
              Bài đọc {i + 1} · <span className="jp">{r.titleJp}</span>
              {best ? ` · ★ ${best.best}/${best.total}` : ""}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <h3 className="font-display flex items-center gap-2 text-xl font-bold text-[var(--text)]">
          <BookOpen className="h-5 w-5 shrink-0" />
          <span>
            <span className="jp">{active.titleJp}</span> — {active.titleVi}
          </span>
        </h3>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--dim)]">
          {active.intro} {active.paragraphs.length} đoạn ·{" "}
          {active.questions.length} câu hỏi.
        </p>
      </div>

      <div className="mt-4">
        <ReadingPlayer
          key={active.id}
          reading={active}
          player={player}
          unitId={unitId}
          savedBest={savedBest}
          onSaveBest={(best, total) =>
            onSave(
              `${READING_KEY_PREFIX}${active.id}`,
              JSON.stringify({ best, total }),
            )
          }
        />
      </div>

      <ReadingCoveragePanel lesson={lesson} />
    </div>
  );
}

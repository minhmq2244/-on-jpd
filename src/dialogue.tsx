// Hội thoại đầy đủ cho Bài 1–11 — mỗi bài có 3 đoạn hội thoại viết để dùng
// hết các mẫu ngữ pháp của bài cùng càng nhiều từ vựng / động từ của bài
// càng tốt. Mỗi câu có audio thu sẵn riêng (vai A giọng nữ, vai B giọng
// nam), nghe được từng câu hoặc nghe toàn bài, lọc theo vai để luyện đóng
// vai, chỉnh tốc độ và khoảng nghỉ giữa các câu, ẩn chữ / hiện dịch Việt.
// Cuối trang là bảng đối chiếu: mẫu ngữ pháp, từ vựng và động từ của bài
// đã xuất hiện trong hội thoại nào.

import { useEffect, useMemo, useRef, useState } from "react";
import {
Check,
Eye,
EyeOff,
MessagesSquare,
Play,
Square,
} from "lucide-react";
import { Furi } from "./furigana";
import {
PlayButton,
stickyUnderNavStyle,
type Player,
type VoiceSettings,
} from "./components";
import { REVIEW_DATA } from "./data/review-data";
import { DIALOGUE_AUDIO } from "./data/dialogue-audio-index";
import { dialoguesForLesson, type LessonDialogue } from "./data/dialogue-data";

const da = (key: string): string => DIALOGUE_AUDIO[key] ?? "";
const lineKey = (d: LessonDialogue, i: number) => `dlg-${d.id}-${i}`;
const linePlayId = (unitId: string, d: LessonDialogue, i: number) =>
  `${unitId}-dlg-${d.id}-${i}`;

type RoleMode = "both" | "a" | "b";

const RATES = [0.7, 0.85, 1, 1.2];
const GAPS = [0, 0.5, 1, 2];

function PillRow<T extends string | number>({
  label,
  value,
  options,
  onChange,
  format,
}: {
  label: string;
  value: T;
  options: T[];
  onChange: (v: T) => void;
  format: (v: T) => string;
}) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">
        {label}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o)}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
              value === o
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            {format(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

function DialoguePlayer({
  dialogue,
  player,
  unitId,
  voiceSettings,
  onVoiceSettingsChange,
}: {
  dialogue: LessonDialogue;
  player: Player;
  unitId: string;
  voiceSettings?: VoiceSettings;
  onVoiceSettingsChange?: (patch: Partial<VoiceSettings>) => void;
}) {
  const [showVi, setShowVi] = useState(true);
  const [hideJp, setHideJp] = useState(false);
  const [roleMode, setRoleMode] = useState<RoleMode>("both");
  // Tốc độ nghe là cài đặt dùng chung của cả web (panel “Giọng đọc”),
  // mặc định 0.90× như web Nihongo; localRate chỉ là dự phòng khi trang
  // được mở mà không có voiceSettings.
  const [localRate, setLocalRate] = useState(0.9);
  const rate = voiceSettings?.rate ?? localRate;
  const [gap, setGap] = useState(0.5);
  const [current, setCurrent] = useState<number | null>(null);
  const [playingAll, setPlayingAll] = useState(false);
  const chainRef = useRef<{ active: boolean; timer: number | undefined }>({
    active: false,
    timer: undefined,
  });
  const gapRef = useRef(gap);
  gapRef.current = gap;
  const roleRef = useRef(roleMode);
  roleRef.current = roleMode;

  const stopChain = () => {
    chainRef.current.active = false;
    if (chainRef.current.timer !== undefined) {
      window.clearTimeout(chainRef.current.timer);
      chainRef.current.timer = undefined;
    }
    setPlayingAll(false);
    setCurrent(null);
  };

  useEffect(() => {
    return () => {
      chainRef.current.active = false;
      if (chainRef.current.timer !== undefined)
        window.clearTimeout(chainRef.current.timer);
    };
  }, [dialogue.id]);

  const playFrom = (start: number) => {
    const lines = dialogue.lines;
    let idx = start;
    while (
      idx < lines.length &&
      roleRef.current !== "both" &&
      lines[idx]?.speaker !== roleRef.current
    ) {
      idx += 1;
    }
    if (idx >= lines.length || !chainRef.current.active) {
      stopChain();
      return;
    }
    const line = lines[idx];
    if (!line) return;
    setCurrent(idx);
    const onEnded = () => {
      if (!chainRef.current.active) return;
      chainRef.current.timer = window.setTimeout(
        () => playFrom(idx + 1),
        gapRef.current * 1000,
      );
    };
    const id = linePlayId(unitId, dialogue, idx);
    if (player.canTts) {
      player.speak(id, line.jp, { role: line.speaker, onEnded });
    } else {
      player.play(id, da(lineKey(dialogue, idx)), onEnded);
    }
  };

  const togglePlayAll = () => {
    if (playingAll) {
      stopChain();
      player.stop();
      return;
    }
    chainRef.current.active = true;
    setPlayingAll(true);
    playFrom(0);
  };

  const changeRate = (r: number) => {
    setLocalRate(r);
    player.setRate(r);
    onVoiceSettingsChange?.({ rate: r });
  };

  return (
    <div>
      {/* Thanh nghe chính ghim cố định ngay dưới thanh mục lục của bài:
          kéo xuống các câu phía dưới vẫn bấm Nghe toàn bài / Dịch Việt /
          Ẩn chữ được, không phải kéo ngược lên đầu. */}
      <div className="sticky z-10" style={stickyUnderNavStyle}>
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-3 shadow-sm ring-1 ring-[var(--border)]">
          <button
            type="button"
            onClick={togglePlayAll}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
              playingAll
                ? "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                : "bg-[var(--accent)] text-[var(--on-accent)]"
            }`}
          >
            {playingAll ? (
              <Square className="h-4 w-4" fill="currentColor" />
            ) : (
              <Play className="h-4 w-4" fill="currentColor" />
            )}
            {playingAll ? "Dừng nghe" : "Nghe toàn bài"}
          </button>
          <button
            type="button"
            onClick={() => setShowVi((v) => !v)}
            aria-pressed={showVi}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              showVi
                ? "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                : "bg-[var(--surface)] text-[var(--dim)] ring-1 ring-[var(--border)]"
            }`}
          >
            {showVi ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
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
            {hideJp ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            Ẩn chữ
          </button>
        </div>
      </div>
      {/* Panel cài đặt nghe: vai, tốc độ, khoảng nghỉ, nguồn âm thanh. */}
      <div className="mt-3 rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)] sm:p-5">
        <div
          className={`grid gap-4 sm:grid-cols-2 ${voiceSettings ? "xl:grid-cols-4" : "sm:grid-cols-3"}`}
        >
          <PillRow<RoleMode>
            label="Nghe theo vai"
            value={roleMode}
            options={["both", "a", "b"]}
            onChange={(v) => setRoleMode(v)}
            format={(v) =>
              v === "both"
                ? "Cả hai vai"
                : v === "a"
                  ? `Chỉ ${dialogue.speakers.a}`
                  : `Chỉ ${dialogue.speakers.b}`
            }
          />
          <PillRow<number>
            label={`Tốc độ nghe · đang ${rate.toFixed(2)}×`}
            value={rate}
            options={RATES}
            onChange={changeRate}
            format={(v) => `${v}x`}
          />
          <PillRow<number>
            label="Nghỉ giữa các câu"
            value={gap}
            options={GAPS}
            onChange={(v) => setGap(v)}
            format={(v) => (v === 0 ? "Không nghỉ" : `${v} giây`)}
          />
          {voiceSettings && onVoiceSettingsChange && (
            <PillRow<string>
              label="Nguồn âm thanh"
              value={voiceSettings.mode}
              options={["recorded", "tts"]}
              onChange={(v) =>
                onVoiceSettingsChange({
                  mode: v === "tts" ? "tts" : "recorded",
                })
              }
              format={(v) => (v === "tts" ? "Giọng máy" : "Thu sẵn")}
            />
          )}
        </div>
        {voiceSettings?.mode === "tts" && (
          <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
            {player.canTts
              ? `Đang đọc bằng giọng máy trên máy bạn: vai ${dialogue.speakers.a} dùng giọng vai A, vai ${dialogue.speakers.b} dùng giọng vai B (đổi giọng ở panel “Giọng đọc” tại Mục lục của bài).`
              : "Máy của bạn chưa có giọng đọc tiếng Nhật nên web tạm dùng file thu sẵn — xem panel “Giọng đọc” ở Mục lục của bài để biết cách cài giọng."}
          </p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
          Luyện đóng vai: chọn “Chỉ {dialogue.speakers.a}” hoặc “Chỉ{" "}
          {dialogue.speakers.b}” rồi bấm Nghe toàn bài — web chỉ phát tiếng của
          vai đó, vai còn lại bạn tự nói theo.
        </p>
      </div>

      {/* Các câu hội thoại */}
      <div className="mt-5 space-y-3">
        {dialogue.lines.map((line, i) => {
          const isA = line.speaker === "a";
          const name = isA ? dialogue.speakers.a : dialogue.speakers.b;
          const active =
            current === i || player.playingId === linePlayId(unitId, dialogue, i);
          const dimmed = roleMode !== "both" && roleMode !== line.speaker;
          return (
            <div
              key={i}
              className={`flex items-start gap-2.5 ${isA ? "" : "flex-row-reverse"} ${
                dimmed ? "opacity-45" : ""
              }`}
            >
              <span
                aria-hidden
                className={`jp flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold ring-1 ${
                  isA
                    ? "bg-[#f6d9c8] text-[#8a3b12] ring-[#e5bfa4]"
                    : "bg-[#d5e2f5] text-[#274a7c] ring-[#b3c8e8]"
                }`}
              >
                {name.slice(0, 1)}
              </span>
              <div
                className={`min-w-0 max-w-[85%] rounded-2xl px-4 py-3 ring-1 sm:max-w-[75%] ${
                  active
                    ? "bg-[var(--space-surface-alt)] ring-[var(--accent)]"
                    : "bg-[var(--surface)] ring-[var(--border)]"
                } ${isA ? "rounded-tl-md" : "rounded-tr-md"}`}
              >
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--dim)] ${
                    isA ? "" : "text-right"
                  }`}
                >
                  <span className="jp normal-case tracking-normal">{name}</span>
                </p>
                {hideJp ? (
                  <p className="jp mt-1 text-lg tracking-[0.3em] text-[var(--dim)]">
                    ・・・・・・
                  </p>
                ) : (
                  <p className="jp mt-1 text-[17px] leading-relaxed text-[var(--text)]">
                    <Furi text={line.jp} />
                  </p>
                )}
                {showVi && (
                  <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                    {line.vi}
                  </p>
                )}
                <div className={`mt-2 flex ${isA ? "" : "justify-end"}`}>
                  <PlayButton
                    id={linePlayId(unitId, dialogue, i)}
                    src={da(lineKey(dialogue, i))}
                    player={player}
                    label={`Nghe câu ${i + 1} của ${name}: ${line.jp}`}
                    small
                    text={line.jp}
                    role={line.speaker}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CoveragePanel({ lesson }: { lesson: number }) {
  const dialogues = useMemo(() => dialoguesForLesson(lesson), [lesson]);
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
    for (const d of dialogues) for (const id of d.vocabIds) set.add(id);
    return set;
  }, [dialogues]);
  const usedVerbs = useMemo(() => {
    const set = new Set<string>();
    for (const d of dialogues) for (const id of d.verbIds) set.add(id);
    return set;
  }, [dialogues]);
  const usedWords = words.filter((w) => usedVocab.has(w.id));
  const usedVerbList = verbs.filter((v) => usedVerbs.has(v.id));

  return (
    <div className="mt-10 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <h3 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text)]">
        <MessagesSquare className="h-5 w-5" />
        Kiến thức của Bài {lesson} trong các hội thoại này
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Đối chiếu trực tiếp với các mục Từ vựng, Động từ và Ngữ pháp của bài:{" "}
        {grammar.length}/{grammar.length} mẫu ngữ pháp · {usedWords.length}/
        {words.length} từ vựng · {usedVerbList.length}/{verbs.length} động từ
        đã xuất hiện trong lời thoại.
      </p>

      <h4 className="mt-5 text-sm font-bold text-[var(--text)]">
        Ngữ pháp ({grammar.length} mẫu)
      </h4>
      <ul className="mt-2 space-y-1.5">
        {grammar.map((g) => {
          const inDlg = dialogues
            .map((d, di) => (d.grammarTitles.includes(g.title) ? di + 1 : null))
            .filter((x): x is number => x !== null);
          return (
            <li key={g.id + g.title} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3da35d]" />
              <span className="min-w-0 flex-1 leading-relaxed text-[var(--text)]">
                {g.title}
              </span>
              <span className="shrink-0 text-xs font-semibold text-[var(--dim)]">
                Hội thoại {inDlg.join(", ")}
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

export function LessonDialoguesSection({
  lesson,
  player,
  unitId,
  voiceSettings,
  onVoiceSettingsChange,
}: {
  lesson: number;
  player: Player;
  unitId: string;
  voiceSettings?: VoiceSettings;
  onVoiceSettingsChange?: (patch: Partial<VoiceSettings>) => void;
}) {
  const dialogues = useMemo(() => dialoguesForLesson(lesson), [lesson]);
  const [activeId, setActiveId] = useState<string>(
    () => dialogues[0]?.id ?? "",
  );
  const active =
    dialogues.find((d) => d.id === activeId) ?? dialogues[0];

  if (!active) return null;

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Chọn đoạn hội thoại"
      >
        {dialogues.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === active.id}
            onClick={() => {
              player.stop();
              setActiveId(d.id);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              d.id === active.id
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--surface)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            Hội thoại {i + 1} · <span className="jp">{d.titleJp}</span>
          </button>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="font-display text-xl font-bold text-[var(--text)]">
          <span className="jp">{active.titleJp}</span> — {active.titleVi}
        </h3>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--dim)]">
          {active.scene} {active.speakers.a} (giọng nữ) và {active.speakers.b}{" "}
          (giọng nam) · {active.lines.length} câu.
        </p>
      </div>

      <div className="mt-4">
        <DialoguePlayer
          key={active.id}
          dialogue={active}
          player={player}
          unitId={unitId}
          voiceSettings={voiceSettings}
          onVoiceSettingsChange={onVoiceSettingsChange}
        />
      </div>

      <CoveragePanel lesson={lesson} />
    </div>
  );
}

// “Ôn tập bài cũ” — review of the lessons the learner already studied at
// school (JPD133, Bài 1–11), presented in exactly the same format as the
// daily-life topics: a home-page section, a Mục lục page per bài, and one
// page per section (Từ vựng / Động từ / Kanji / Ngữ pháp / Trợ từ /
// Flashcard), with the furigana toggle and saved flashcard progress.
//
// Content: client/src/data/review-data.ts, converted verbatim from the
// learner's own JPD133 files. Audio is pre-recorded Japanese speech,
// resolved from clip keys via review-audio-index.ts.

import {
useCallback,
useEffect,
useMemo,
useRef,
useState,
type CSSProperties,
} from "react";
import {
ArrowLeft,
ArrowRight,
Check,
ChevronLeft,
ChevronRight,
Home,
Layers,
LayoutGrid,
Shuffle,
SlidersHorizontal,
Volume2,
X,
} from "lucide-react";
import { Furi, useFurigana } from "./furigana";
import {
FuriganaToggle,
HideToggle,
LabeledPlayButton,
PlayButton,
stickyUnderNavStyle,
TableHead,
VoiceSettingsPanel,
type Player,
type VoiceSettings,
} from "./components";
import { REVIEW_DATA } from "./data/review-data";
import { REVIEW_AUDIO } from "./data/review-audio-index";
import { LessonDialoguesSection } from "./dialogue";
import { dialoguesForLesson } from "./data/dialogue-data";
import {
LessonReadingsSection,
parseReadingBest,
} from "./reading";
import { readingsForLesson } from "./data/reading-data";
import type {
ReviewBlock,
ReviewEntry,
ReviewKanji,
ReviewVerb,
ReviewWord,
} from "./data/review-types";

const ra = (key: string): string => REVIEW_AUDIO[key] ?? "";

/* ------------------------------- units ---------------------------------- */

export interface ReviewUnitMeta {
  id: string;
  kind: "lesson" | "tro-tu" | "toki" | "futsukei";
  lesson?: number;
  badge: string;
  nameVi: string;
  nameJp: string;
  blurb: string;
}

function lessonWords(n: number): ReviewWord[] {
  return REVIEW_DATA.vocab.filter((w) => w.lessons.includes(n));
}
function lessonVerbs(n: number): ReviewVerb[] {
  return REVIEW_DATA.verbs.filter((v) => v.lesson === n);
}
function lessonKanji(n: number): ReviewKanji[] {
  return REVIEW_DATA.kanji.filter((k) => k.lesson === n);
}
function lessonGrammar(n: number) {
  return REVIEW_DATA.grammar.filter((g) => g.lessons.includes(n));
}

export const REVIEW_UNITS: ReviewUnitMeta[] = [
  ...Array.from({ length: 11 }, (_, i) => {
    const n = i + 1;
    const titles = REVIEW_DATA.lessonTitles[String(n)] ?? { jp: "", vi: "" };
    return {
      id: `bai-${n}`,
      kind: "lesson" as const,
      lesson: n,
      badge: String(n),
      nameVi: `Bài ${n}`,
      nameJp: titles.jp,
      blurb: `${titles.vi} — ${lessonWords(n).length} từ vựng · ${lessonVerbs(n).length} động từ · ${lessonKanji(n).length} kanji · ${lessonGrammar(n).length} mẫu ngữ pháp · ${dialoguesForLesson(n).length} hội thoại · ${readingsForLesson(n).length} bài đọc hiểu.`,
    };
  }),
  {
    id: "tro-tu",
    kind: "tro-tu",
    badge: "助",
    nameVi: "Trợ từ tổng hợp",
    nameJp: "助詞",
    blurb:
      "20 trợ từ của Bài 1–11 theo vai trò của danh từ: 32 mục lý thuyết, các cặp dễ nhầm và 40 câu bài tập điền trợ từ có đáp án.",
  },
  {
    id: "toki",
    kind: "toki",
    badge: "時",
    nameVi: "Chuyên sâu · とき & は đối chiếu",
    nameJp: "とき・対比",
    blurb:
      "Đào sâu 2 chủ điểm: とき (khi, lúc) với nguyên tắc vàng Vる とき ⇄ Vた とき, và mẫu đối chiếu 〜は…が、〜は… — 16 mục.",
  },
  {
    id: "the-thuong",
    kind: "futsukei",
    badge: "ふ",
    nameVi: "Chuyên sâu · Thể thường",
    nameJp: "ふつう形",
    blurb:
      "NP11.3 — thể thường ふつう形 để nói chuyện thân mật: lý thuyết 8 mục và 10 bài tập có đáp án đầy đủ.",
  },
];

export function reviewProgressHint(
  unit: ReviewUnitMeta,
  progressMap: Map<string, string>,
): string | null {
  if (unit.kind !== "lesson" || !unit.lesson) return null;
  const words = lessonWords(unit.lesson);
  const known = words.filter(
    (w) => progressMap.get(`flashcard:on-tap-${unit.id}:${w.id}`) === "known",
  ).length;
  return known > 0 ? `Đã nhớ ${known}/${words.length} từ` : "Chưa bắt đầu";
}

/* ------------------------------ blocks ----------------------------------- */

function BlockTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-[var(--border)]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[var(--space-surface-alt)]/60">
            {head.map((h, i) => (
              <th
                key={i}
                className="px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className={ri > 0 ? "border-t border-[var(--border)]" : ""}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-3.5 py-2 align-top text-sm leading-relaxed text-[var(--text)] ${
                    ci === 0 ? "font-semibold" : ""
                  }`}
                >
                  <span className="jp">
                    <Furi text={cell} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExampleCard({
  id,
  jp,
  vi,
  audioKey,
  player,
}: {
  id: string;
  jp: string;
  vi: string;
  audioKey?: string;
  player: Player;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-[var(--space-surface-alt)]/60 px-3.5 py-3 ring-1 ring-[var(--border)]">
      <div className="min-w-0 flex-1">
        <p className="jp text-[15px] leading-relaxed text-[var(--text)]">
          <Furi text={jp} />
        </p>
        {vi && <p className="mt-0.5 text-sm text-[var(--dim)]">{vi}</p>}
      </div>
      <PlayButton
        id={id}
        src={audioKey ? ra(audioKey) : ""}
        player={player}
        label={`Nghe câu ví dụ: ${jp}`}
        small
        text={jp}
      />
    </div>
  );
}

export function ReviewBlocks({
  blocks,
  player,
  idPrefix,
}: {
  blocks: ReviewBlock[];
  player: Player;
  idPrefix: string;
}) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h":
            return (
              <h4
                key={i}
                className="pt-1 text-[15px] font-bold text-[var(--text)]"
              >
                <Furi text={b.text} />
              </h4>
            );
          case "p":
            return (
              <p
                key={i}
                className="text-[15px] leading-relaxed text-[var(--text)]"
              >
                <Furi text={b.text} />
              </p>
            );
          case "table":
            return <BlockTable key={i} head={b.head} rows={b.rows} />;
          case "examples":
            return (
              <div key={i} className="grid gap-3 sm:grid-cols-2">
                {b.items.map((ex, ei) => (
                  <ExampleCard
                    key={ei}
                    id={`${idPrefix}-ex-${i}-${ei}`}
                    jp={ex.jp}
                    vi={ex.vi}
                    audioKey={ex.audio}
                    player={player}
                  />
                ))}
              </div>
            );
          case "list":
            return (
              <ul key={i} className="space-y-1.5">
                {b.items.map((item, ii) => (
                  <li
                    key={ii}
                    className="flex gap-2 text-[15px] leading-relaxed text-[var(--text)]"
                  >
                    <span aria-hidden className="mt-0.5 text-[var(--dim)]">
                      •
                    </span>
                    <span className="min-w-0">
                      <Furi text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "note": {
            const styles =
              b.kind === "luu-y"
                ? "bg-[#33191d] ring-[#7a3038] text-[#ffb3b8]"
                : b.kind === "ghi-nho"
                  ? "bg-[#14301f] ring-[#2c6e50] text-[#a9d9bd]"
                  : "bg-[var(--space-surface-alt)]/60 ring-[var(--border)] text-[var(--text)]";
            return (
              <div key={i} className={`rounded-xl px-4 py-3 ring-1 ${styles}`}>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                  {b.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed">
                  <Furi text={b.text} />
                </p>
              </div>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}

/* ----------------------------- entry cards ------------------------------- */

/** Formula shown in the blue CÔNG THỨC box, derived from a grammar title
    like “Câu danh từ: N は N です” when the part after the colon is itself
    a Japanese pattern. */
function formulaFromTitle(title: string): string | null {
  const idx = title.indexOf(": ");
  if (idx < 0) return null;
  const rest = title.slice(idx + 2).trim();
  if (/[ぁ-んァ-ヶ㐀-鿿〜]/.test(rest)) return rest;
  return null;
}

function EntryCard({
  entry,
  player,
  idPrefix,
  headingLabel,
  formula,
}: {
  entry: ReviewEntry;
  player: Player;
  idPrefix: string;
  headingLabel: string;
  formula?: boolean;
}) {
  const derived = formula ? formulaFromTitle(entry.title) : null;
  return (
    <article className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dim)]">
        {entry.part}
      </p>
      <h3 className="font-display mt-1.5 text-xl font-bold leading-snug text-[var(--text)]">
        {headingLabel} {entry.num} · {entry.title}
      </h3>
      {derived && (
        <div className="mt-4 rounded-xl bg-[#1d2a4a] px-4 py-3 ring-1 ring-[#2b3a67]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#a9c2ff]">
            Công thức
          </p>
          <p className="jp mt-1 text-lg font-bold leading-relaxed text-[#dbe7ff]">
            <Furi text={derived} />
          </p>
        </div>
      )}
      <div className="mt-4">
        <ReviewBlocks
          blocks={entry.blocks}
          player={player}
          idPrefix={idPrefix}
        />
      </div>
    </article>
  );
}

function EntriesPage({
  entries,
  player,
  idPrefix,
  headingLabel,
  formula,
}: {
  entries: ReviewEntry[];
  player: Player;
  idPrefix: string;
  headingLabel: string;
  formula?: boolean;
}) {
  return (
    <div className="space-y-5">
      {entries.map((e) => (
        <EntryCard
          key={e.id + e.title}
          entry={e}
          player={player}
          idPrefix={`${idPrefix}-${e.id}`}
          headingLabel={headingLabel}
          formula={formula}
        />
      ))}
    </div>
  );
}

/* --------------------------------- vocab --------------------------------- */

interface VocabTier {
  label: string;
  sub: string;
  words: ReviewWord[];
}

function vocabTiers(words: ReviewWord[]): VocabTier[] {
  const tiers: VocabTier[] = [];
  const byKey = new Map<string, VocabTier>();
  for (const w of words) {
    const key = `${w.topic}||${w.group}`;
    let tier = byKey.get(key);
    if (!tier) {
      tier = { label: w.group, sub: w.topic, words: [] };
      byKey.set(key, tier);
      tiers.push(tier);
    }
    tier.words.push(w);
  }
  return tiers;
}

function ReviewVocabSection({
  words,
  player,
  unitId,
}: {
  words: ReviewWord[];
  player: Player;
  unitId: string;
}) {
  const furigana = useFurigana();
  const [hideJp, setHideJp] = useState(false);
  const [hideVi, setHideVi] = useState(false);
  const tiers = useMemo(() => vocabTiers(words), [words]);

  return (
    <div>
      {/* Thanh ẩn chữ / ẩn nghĩa ghim cố định ngay dưới thanh mục lục:
          kéo xuống bảng từ dài vẫn bật tắt tự kiểm tra được. */}
      <div
        className="sticky z-10 -mt-2 bg-[var(--bg)]/95 py-2 backdrop-blur"
        style={stickyUnderNavStyle}
      >
        <div className="flex flex-wrap gap-2">
          <HideToggle
            hidden={hideJp}
            onToggle={() => setHideJp((v) => !v)}
            label="Ẩn chữ Nhật"
          />
          <HideToggle
            hidden={hideVi}
            onToggle={() => setHideVi((v) => !v)}
            label="Ẩn nghĩa"
          />
        </div>
        {(hideJp || hideVi) && (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Đang ở chế độ tự kiểm tra: nhìn phần còn hiện, đoán phần bị ẩn,
            rồi tắt ẩn để đối chiếu.
          </p>
        )}
      </div>

      {tiers.map((tier) => (
        <div key={tier.label + tier.sub} className="mt-7">
          <h3 className="font-display text-lg font-bold text-[var(--text)]">
            {tier.label}
          </h3>
          <p className="text-sm text-[var(--dim)]">
            {tier.sub} · {tier.words.length} từ
          </p>
          <div className="mt-3 overflow-hidden rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
            <TableHead
              cols={["Từ vựng", "Nghĩa", "Bài"]}
              className="md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.45fr)]"
            />
            {tier.words.map((w, i) => (
              <div
                key={w.id}
                className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start gap-3 px-4 py-3.5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.45fr)] ${
                  i > 0 ? "border-t border-[var(--border)]" : ""
                }`}
              >
                <div className="min-w-0">
                  {hideJp ? (
                    <span className="text-lg tracking-widest text-[var(--dim)]">
                      ・・・・
                    </span>
                  ) : (
                    <span className="jp block text-xl font-bold leading-snug text-[var(--text)]">
                      <Furi text={w.jp} reading={w.reading} />
                      {!furigana && (
                        <span className="ml-2 align-middle text-sm font-normal text-[var(--dim)]">
                          {w.reading}
                        </span>
                      )}
                    </span>
                  )}
                  {!hideJp && (
                    <span className="mt-2 block">
                      <LabeledPlayButton
                        id={`${unitId}-vocab-audio-${w.id}`}
                        src={ra(w.audio)}
                        player={player}
                        label="Nghe từ"
                        text={w.reading || w.jp}
                      />
                    </span>
                  )}
                </div>
                <div className="min-w-0 pt-1">
                  {hideVi ? (
                    <span className="text-base tracking-widest text-[var(--dim)]">
                      ・・・
                    </span>
                  ) : (
                    <span className="text-base font-semibold text-[var(--text)]">
                      {w.vi}
                    </span>
                  )}
                </div>
                <div className="col-span-2 min-w-0 md:col-span-1 md:pt-1">
                  <span className="inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">
                    {w.lessons.map((n) => `B${n}`).join(" · ")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------- verbs --------------------------------- */

function ReviewVerbsSection({
  verbs,
  player,
  unitId,
}: {
  verbs: ReviewVerb[];
  player: Player;
  unitId: string;
}) {
  const furigana = useFurigana();
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <div className="overflow-hidden rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
      <TableHead
        cols={["Động từ", "Trợ từ & cấu trúc", "Câu đầy đủ", "Cấu trúc"]}
        className="md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.7fr)_6.5rem]"
      />
      {verbs.map((v, i) => {
        const open = openId === v.id;
        const firstPattern = v.patterns.split("|")[0]?.trim() ?? "";
        const firstExample = v.examples[0];
        return (
          <div
            key={v.id}
            className={i > 0 ? "border-t border-[var(--border)]" : ""}
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-4 py-3.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.7fr)_6.5rem]">
              <div className="min-w-0">
                <span className="jp block text-xl font-bold leading-snug text-[var(--text)]">
                  <Furi text={v.dict} reading={v.reading} />
                  {!furigana && (
                    <span className="ml-2 align-middle text-sm font-normal text-[var(--dim)]">
                      {v.reading}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-base font-medium text-[var(--text)]">
                  {v.meaning}
                </span>
                <span className="mt-1 flex flex-wrap gap-1.5">
                  {v.group && (
                    <span className="inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">
                      {v.group}
                    </span>
                  )}
                  {v.kind && (
                    <span className="inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">
                      {v.kind}
                    </span>
                  )}
                </span>
                <span className="mt-2.5 flex flex-wrap gap-1.5">
                  <LabeledPlayButton
                    id={`${unitId}-verb-audio-${v.id}`}
                    src={ra(v.audio)}
                    player={player}
                    label="Nghe từ"
                    text={v.reading || v.dict}
                  />
                </span>
              </div>
              <div className="order-3 col-span-2 min-w-0 md:order-2 md:col-span-1">
                {firstPattern && (
                  <span className="jp inline-block rounded-lg bg-[var(--space-surface-alt)] px-2.5 py-1 text-[15px] font-semibold text-[var(--text)]">
                    <Furi text={firstPattern} />
                  </span>
                )}
                {v.particles.length > 0 && (
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {v.particles.map((p) => (
                      <span
                        key={p.particle}
                        className="jp inline-block rounded-md bg-[#2b3a67] px-2 py-0.5 text-sm font-bold text-[#a9c2ff]"
                      >
                        <Furi text={p.particle} />
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <div className="order-4 col-span-2 min-w-0 md:order-3 md:col-span-1">
                {firstExample && (
                  <>
                    <p className="jp text-[15px] leading-relaxed text-[var(--text)]">
                      <Furi text={firstExample.jp} />
                    </p>
                    <p className="text-sm text-[var(--dim)]">
                      {firstExample.vi}
                    </p>
                    <span className="mt-2 block">
                      <LabeledPlayButton
                        id={`${unitId}-verb-example-audio-${v.id}`}
                        src={ra(firstExample.audio)}
                        player={player}
                        label="Nghe câu"
                      />
                    </span>
                  </>
                )}
              </div>
              <div className="order-2 md:order-4">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : v.id)}
                  aria-expanded={open}
                  aria-label={`${open ? "Đóng" : "Mở"} chi tiết cấu trúc của từ ${v.dict}`}
                  className={`w-full rounded-xl px-3 py-2.5 text-sm font-semibold ring-1 transition-colors ${
                    open
                      ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent"
                      : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-[var(--border)]"
                  }`}
                >
                  Cấu trúc
                </button>
              </div>
            </div>

            {open && (
              <div className="border-t border-[var(--border)] bg-[var(--bg)]/40 px-4 py-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="jp font-display text-2xl font-bold text-[var(--text)]">
                    <Furi text={v.dict} reading={v.reading} />
                  </span>
                  {v.group && (
                    <span className="rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-bold text-[var(--text)]">
                      {v.group}
                    </span>
                  )}
                  {v.kind && (
                    <span className="rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-bold text-[var(--text)]">
                      {v.kind}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-base font-semibold text-[var(--text)]">
                  {v.meaning}
                </p>

                {v.patterns && (
                  <div className="mt-4 rounded-xl bg-[var(--space-surface-alt)] px-4 py-3 ring-1 ring-[var(--border)]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dim)]">
                      Mẫu câu
                    </p>
                    {v.patterns.split("|").map((pat) => (
                      <p
                        key={pat}
                        className="jp mt-1.5 text-base font-bold leading-relaxed text-[var(--text)]"
                      >
                        <Furi text={pat.trim()} />
                      </p>
                    ))}
                  </div>
                )}

                {v.particles.length > 0 && (
                  <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-[var(--border)]">
                    <div className="grid grid-cols-[minmax(0,0.45fr)_minmax(0,1.55fr)] gap-3 bg-[var(--space-surface-alt)]/60 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">
                      <span>Trợ từ</span>
                      <span>Cách dùng</span>
                    </div>
                    {v.particles.map((p, pi) => (
                      <div
                        key={p.particle + pi}
                        className={`grid grid-cols-[minmax(0,0.45fr)_minmax(0,1.55fr)] items-start gap-3 px-3.5 py-2.5 ${
                          pi > 0 ? "border-t border-[var(--border)]" : ""
                        }`}
                      >
                        <span className="jp inline-block w-fit rounded-md bg-[#2b3a67] px-2 py-0.5 text-[15px] font-bold text-[#a9c2ff]">
                          <Furi text={p.particle} />
                        </span>
                        <span className="jp text-sm leading-relaxed text-[var(--text)]">
                          <Furi text={p.usage} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {v.conjRows.length > 0 && (
                  <div className="mt-5">
                    <h4 className="text-sm font-bold text-[var(--text)]">
                      Bảng chia
                    </h4>
                    {v.conjRows.map((row, ri) => (
                      <div
                        key={ri}
                        className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                      >
                        {v.conjHead.map((h, hi) => (
                          <div
                            key={h + hi}
                            className="rounded-xl bg-[var(--surface)] px-3 py-2 ring-1 ring-[var(--border)]"
                          >
                            <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--dim)]">
                              {h}
                            </span>
                            <span className="jp mt-0.5 block text-[15px] font-semibold text-[var(--text)]">
                              {row[hi] ?? ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {v.examples.length > 0 && (
                  <div className="mt-5">
                    <h4 className="text-sm font-bold text-[var(--text)]">
                      Ví dụ ({v.examples.length})
                    </h4>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      {v.examples.map((ex, ei) => (
                        <ExampleCard
                          key={ei}
                          id={`${unitId}-verb-panel-example-${v.id}-${ei}`}
                          jp={ex.jp}
                          vi={ex.vi}
                          audioKey={ex.audio}
                          player={player}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {v.notes.map((note, ni) => (
                  <p
                    key={ni}
                    className="mt-4 text-sm leading-relaxed text-[var(--dim)]"
                  >
                    <strong className="text-[var(--text)]">Lưu ý:</strong>{" "}
                    <Furi text={note} />
                  </p>
                ))}

                {v.traps.length > 0 && (
                  <div className="mt-4 rounded-xl bg-[#33191d] px-4 py-3 ring-1 ring-[#7a3038]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff9aa0]">
                      Lỗi hay gặp
                    </p>
                    {v.traps.map((t, ti) => (
                      <div key={ti} className={ti > 0 ? "mt-2.5" : "mt-1.5"}>
                        <p className="jp text-[15px] leading-relaxed text-[#ffb3b8]">
                          ✗ <Furi text={t.wrong} />
                        </p>
                        {t.correct && (
                          <p className="jp text-[15px] leading-relaxed text-[#7fe0ae]">
                            ✓ <Furi text={t.correct} />
                          </p>
                        )}
                        {t.note && (
                          <p className="mt-0.5 text-sm text-[#e8b4b8]">
                            {t.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {v.remember && (
                  <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
                    <strong className="text-[var(--text)]">Ghi nhớ:</strong>{" "}
                    <Furi text={v.remember} />
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------- kanji --------------------------------- */

function ReviewKanjiSection({ kanji }: { kanji: ReviewKanji[] }) {
  const furigana = useFurigana();
  const [hideMeaning, setHideMeaning] = useState(false);
  return (
    <div>
      {/* Nút ẩn nghĩa ghim cố định ngay dưới thanh mục lục: kéo xuống
          bảng kanji dài vẫn bật tắt tự kiểm tra được. */}
      <div
        className="sticky z-10 -mt-2 bg-[var(--bg)]/95 py-2 backdrop-blur"
        style={stickyUnderNavStyle}
      >
        <HideToggle
          hidden={hideMeaning}
          onToggle={() => setHideMeaning((v) => !v)}
          label="Ẩn nghĩa kanji"
        />
      </div>
      <div className="mt-2 overflow-hidden rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
        <TableHead
          cols={["Kanji", "Âm on · kun", "Mẹo nhớ", "Từ ghép"]}
          className="md:grid-cols-[minmax(0,0.55fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,1.3fr)]"
        />
        {kanji.map((k, i) => (
          <div
            key={k.id}
            className={`grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-1 px-4 py-3.5 md:grid-cols-[minmax(0,0.55fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] ${
              i > 0 ? "border-t border-[var(--border)]" : ""
            }`}
          >
            <div className="row-span-2 flex items-center gap-3 md:row-span-1">
              <span className="jp font-display text-4xl font-bold leading-none text-[var(--text)]">
                {k.char}
              </span>
              <span className="flex flex-col items-start gap-1">
                <span className="rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-bold tracking-wider text-[var(--text)]">
                  {k.hanViet}
                </span>
                {k.strokes && (
                  <span className="text-xs text-[var(--dim)]">
                    {k.strokes} nét
                  </span>
                )}
              </span>
            </div>
            <div className="min-w-0">
              <p className="jp text-sm leading-relaxed text-[var(--dim)]">
                On: {k.on}
                <span className="mx-1.5 text-[var(--border)]">·</span>
                Kun: {k.kun}
              </p>
              {k.components && (
                <p className="jp mt-1 text-sm leading-relaxed text-[var(--dim)]">
                  {k.components}
                </p>
              )}
            </div>
            <p className="col-start-2 text-sm leading-relaxed text-[var(--text)] md:col-start-auto">
              {k.mnemonic}
            </p>
            <div className="col-start-2 space-y-1.5 md:col-start-auto">
              {k.compounds.map((c, ci) => (
                <p key={ci} className="text-[15px] leading-snug">
                  <span className="jp font-semibold text-[var(--text)]">
                    <Furi text={c.jp} reading={c.reading || undefined} />
                    {!furigana && c.reading && (
                      <span className="ml-1.5 text-sm font-normal text-[var(--dim)]">
                        {c.reading}
                      </span>
                    )}
                  </span>{" "}
                  <span className="text-sm text-[var(--dim)]">
                    {hideMeaning ? "・・・" : `— ${c.vi}`}
                  </span>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- flashcards ------------------------------ */

type FlashMode = "flip" | "quiz" | "type";
type FlashFront = "vi" | "jp" | "reading" | "listen";
type FlashEffect = "flip-y" | "flip-x" | "slide" | "fade" | "zoom" | "none";
type FlashFilter = "all" | "unknown" | "known" | "fresh";

interface FlashSettings {
  mode: FlashMode;
  front: FlashFront;
  effect: FlashEffect;
  group: string;
  filter: FlashFilter;
  autoAudio: boolean;
  shuffleOn: boolean;
}

const FLASH_DEFAULTS: FlashSettings = {
  mode: "flip",
  front: "vi",
  effect: "flip-y",
  group: "all",
  filter: "all",
  autoAudio: false,
  shuffleOn: false,
};

function parseFlashSettings(raw: string | undefined): FlashSettings {
  if (!raw) return FLASH_DEFAULTS;
  try {
    const parsed = JSON.parse(raw) as Partial<FlashSettings>;
    return {
      mode: parsed.mode ?? FLASH_DEFAULTS.mode,
      front: parsed.front ?? FLASH_DEFAULTS.front,
      effect: parsed.effect ?? FLASH_DEFAULTS.effect,
      group: typeof parsed.group === "string" ? parsed.group : "all",
      filter: parsed.filter ?? FLASH_DEFAULTS.filter,
      autoAudio: parsed.autoAudio === true,
      shuffleOn: parsed.shuffleOn === true,
    };
  } catch {
    return FLASH_DEFAULTS;
  }
}

function shuffledIds(list: ReviewWord[]): string[] {
  const ids = list.map((w) => w.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = ids[i];
    ids[i] = ids[j] ?? "";
    ids[j] = tmp ?? "";
  }
  return ids;
}

function normalizeAnswer(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

function answerMatches(
  word: ReviewWord,
  front: FlashFront,
  input: string,
): boolean {
  const value = normalizeAnswer(input);
  if (!value) return false;
  if (front === "jp") return value === normalizeAnswer(word.vi);
  // Mặt trước là nghĩa / cách đọc / nghe: đáp án là từ tiếng Nhật hoặc cách đọc.
  return (
    value === normalizeAnswer(word.jp) ||
    value === normalizeAnswer(word.reading)
  );
}

function quizAnswerText(word: ReviewWord, front: FlashFront): string {
  return front === "jp" ? word.vi : word.jp;
}

/** One labelled row of selectable pills in the flashcard settings panel. */
function FlashOptionRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { v: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">
        {label}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.v}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
              value === o.v
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ReviewFlashcardsSection({
  words,
  player,
  unitId,
  cardStates,
  onMark,
  settingsRaw,
  onSaveSettings,
}: {
  words: ReviewWord[];
  player: Player;
  unitId: string;
  cardStates: Map<string, string>;
  onMark: (wordId: string, state: "known" | "unknown") => void;
  settingsRaw: string | undefined;
  onSaveSettings: (json: string) => void;
}) {
  const furigana = useFurigana();
  const [settings, setSettingsState] = useState<FlashSettings>(() =>
    parseFlashSettings(settingsRaw),
  );
  const adoptedRef = useRef(settingsRaw !== undefined);
  useEffect(() => {
    if (!adoptedRef.current && settingsRaw !== undefined) {
      adoptedRef.current = true;
      setSettingsState(parseFlashSettings(settingsRaw));
    }
  }, [settingsRaw]);

  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleIdsState, setShuffleIdsState] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [checkResult, setCheckResult] = useState<boolean | null>(null);

  const groups = useMemo(() => {
    const seen: string[] = [];
    for (const w of words) if (!seen.includes(w.group)) seen.push(w.group);
    return seen;
  }, [words]);

  const effectiveGroup = groups.includes(settings.group)
    ? settings.group
    : "all";

  const filteredWords = useMemo(
    () =>
      words.filter((w) => {
        if (effectiveGroup !== "all" && w.group !== effectiveGroup)
          return false;
        const st = cardStates.get(w.id);
        if (settings.filter === "known") return st === "known";
        if (settings.filter === "unknown") return st === "unknown";
        if (settings.filter === "fresh") return st === undefined;
        return true;
      }),
    [words, effectiveGroup, settings.filter, cardStates],
  );

  const deck = useMemo(() => {
    if (!settings.shuffleOn) return filteredWords;
    const rank = new Map(shuffleIdsState.map((id, i) => [id, i] as const));
    return [...filteredWords].sort(
      (a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999),
    );
  }, [filteredWords, settings.shuffleOn, shuffleIdsState]);

  const knownCount = words.filter(
    (w) => cardStates.get(w.id) === "known",
  ).length;

  const safePos = deck.length === 0 ? 0 : Math.min(pos, deck.length - 1);
  const word = deck[safePos];

  const go = useCallback(
    (next: number) => {
      setFlipped(false);
      setPos(next);
    },
    [],
  );

  const updateSettings = (patch: Partial<FlashSettings>) => {
    if (
      patch.group !== undefined ||
      patch.filter !== undefined ||
      patch.mode !== undefined ||
      patch.front !== undefined
    ) {
      go(0);
    }
    if (patch.shuffleOn === true) {
      setShuffleIdsState(shuffledIds(filteredWords));
    }
    setSettingsState((prev) => {
      const next = { ...prev, ...patch };
      onSaveSettings(JSON.stringify(next));
      return next;
    });
  };

  const reshuffle = () => {
    setShuffleIdsState(shuffledIds(filteredWords));
    if (!settings.shuffleOn) {
      setSettingsState((prev) => {
        const next = { ...prev, shuffleOn: true };
        onSaveSettings(JSON.stringify(next));
        return next;
      });
    }
    go(0);
  };

  const mark = (state: "known" | "unknown") => {
    if (!word) return;
    onMark(word.id, state);
    if (safePos < deck.length - 1) go(safePos + 1);
    else setFlipped(false);
  };

  /* Reset per-card interaction state whenever the shown card changes. */
  useEffect(() => {
    setFlipped(false);
    setPicked(null);
    setTyped("");
    setCheckResult(null);
  }, [word?.id, settings.mode, settings.front]);

  /* Phát âm một từ: giọng máy nếu đang bật và máy có giọng Nhật, ngược lại
     dùng file thu sẵn. */
  const playWordAudio = (w: ReviewWord, idSuffix: string) => {
    const id = `${unitId}-${idSuffix}-${w.id}`;
    if (player.canTts) player.speak(id, w.reading || w.jp);
    else player.play(id, ra(w.audio));
  };

  /* Nghe-đoán-từ: tự phát tiếng khi thẻ mới hiện ra. */
  useEffect(() => {
    if (settings.front === "listen" && word) {
      playWordAudio(word, "card-listen-auto");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.id, settings.front, player.canTts]);

  /* Tự phát âm khi lật sang mặt đáp án (nếu bật). */
  useEffect(() => {
    if (flipped && settings.autoAudio && word) {
      playWordAudio(word, "card-auto");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  /* Phím tắt ở chế độ lật thẻ: Space lật, ←/→ chuyển thẻ, 1 chưa nhớ, 2 đã nhớ. */
  useEffect(() => {
    if (settings.mode !== "flip") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      )
        return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === "ArrowRight") {
        go(Math.min(deck.length - 1, safePos + 1));
      } else if (e.key === "ArrowLeft") {
        go(Math.max(0, safePos - 1));
      } else if (e.key === "1") {
        mark("unknown");
      } else if (e.key === "2") {
        mark("known");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const quizOptions = useMemo(() => {
    if (!word || settings.mode !== "quiz") return [] as ReviewWord[];
    const pool = words.filter((w) => w.id !== word.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j] ?? word;
      pool[j] = tmp ?? word;
    }
    const picks = [word, ...pool.slice(0, 3)];
    for (let i = picks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = picks[i];
      picks[i] = picks[j] ?? word;
      picks[j] = tmp ?? word;
    }
    return picks;
    // safePos + word.id: bộ đáp án mới cho mỗi thẻ.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.id, settings.mode, settings.front, safePos, words]);

  const animClass =
    settings.effect === "slide"
      ? "fc-slide-in"
      : settings.effect === "fade" ||
          settings.effect === "flip-y" ||
          settings.effect === "flip-x"
        ? "fc-fade-in"
        : settings.effect === "zoom"
          ? "fc-zoom-in"
          : "";
  const isFlipEffect =
    settings.effect === "flip-y" || settings.effect === "flip-x";

  const frontContent = (w: ReviewWord, interactive: boolean) => {
    switch (settings.front) {
      case "jp":
        return (
          <>
            <span className="jp font-display text-center text-4xl font-bold leading-snug text-[var(--text)]">
              <Furi text={w.jp} reading={w.reading} />
            </span>
            {!furigana && (
              <span className="jp text-base text-[var(--dim)]">
                {w.reading}
              </span>
            )}
            <span className="text-lg font-semibold text-[var(--text)]">
              Từ này nghĩa là gì?
            </span>
          </>
        );
      case "reading":
        return (
          <>
            <span className="jp font-display text-center text-4xl font-bold leading-snug text-[var(--text)]">
              {w.reading}
            </span>
            <span className="text-lg font-semibold text-[var(--text)]">
              Kanji và nghĩa của từ này là gì?
            </span>
          </>
        );
      case "listen":
        return (
          <>
            {interactive ? (
              <PlayButton
                id={`${unitId}-card-listen-${w.id}`}
                src={ra(w.audio)}
                player={player}
                label={`Nghe lại từ cần đoán: ${w.jp}`}
                text={w.reading || w.jp}
              />
            ) : (
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--space-surface-alt)] text-[var(--text)]"
              >
                <Volume2 className="h-5 w-5" />
              </span>
            )}
            <span className="text-lg font-semibold text-[var(--text)]">
              Nghe và đoán từ này
            </span>
          </>
        );
      default:
        return (
          <>
            <span className="px-2 text-center text-2xl font-bold leading-snug text-[var(--text)]">
              {w.vi}
            </span>
            <span className="text-lg font-semibold text-[var(--text)]">
              Từ này tiếng Nhật là gì?
            </span>
          </>
        );
    }
  };

  const backContent = (w: ReviewWord) => (
    <>
      <span className="jp font-display text-center text-4xl font-bold leading-snug text-[var(--text)]">
        <Furi text={w.jp} reading={w.reading} />
      </span>
      {!furigana && (
        <span className="jp text-base text-[var(--dim)]">{w.reading}</span>
      )}
      <span className="text-center text-xl font-bold text-[var(--text)]">
        {w.vi}
      </span>
      <span className="mt-1 inline-block rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">
        {w.lessons.map((n) => `Bài ${n}`).join(" · ")} · {w.group}
      </span>
    </>
  );

  const markButtons = (
    <div className="mt-4 grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => mark("unknown")}
        className="flex items-center justify-center gap-2 rounded-2xl bg-[#4a1f24] px-4 py-3.5 font-semibold text-[#ff9aa0]"
      >
        <X className="h-5 w-5" /> Chưa nhớ
      </button>
      <button
        type="button"
        onClick={() => mark("known")}
        className="flex items-center justify-center gap-2 rounded-2xl bg-[#1e4634] px-4 py-3.5 font-semibold text-[#7fe0ae]"
      >
        <Check className="h-5 w-5" /> Đã nhớ
      </button>
    </div>
  );

  const navRow = word ? (
    <div className="mt-4 flex items-center justify-between">
      <button
        type="button"
        onClick={() => go(Math.max(0, safePos - 1))}
        disabled={safePos === 0}
        className="flex items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)] disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Trước
      </button>
      <span className="text-sm text-[var(--dim)]">
        Thẻ {deck.length === 0 ? 0 : safePos + 1}/{deck.length}
        {cardStates.get(word.id) === "known" && " · đã nhớ"}
        {cardStates.get(word.id) === "unknown" && " · chưa nhớ"}
      </span>
      <button
        type="button"
        onClick={() => go(Math.min(deck.length - 1, safePos + 1))}
        disabled={safePos >= deck.length - 1}
        className="flex items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)] disabled:opacity-40"
      >
        Sau <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  ) : null;

  return (
    <div>
      {/* Thanh tiến độ + Trộn thẻ ghim cố định ngay dưới thanh mục lục:
          kéo xuống vẫn thấy đã nhớ bao nhiêu từ và trộn thẻ được. */}
      <div
        className="sticky z-10 -mt-2 bg-[var(--bg)]/95 py-2 backdrop-blur"
        style={stickyUnderNavStyle}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]">
            Đã nhớ {knownCount}/{words.length} từ
          </span>
        <span className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--dim)] ring-1 ring-[var(--border)]">
          Đang ôn {deck.length} thẻ
        </span>
        <button
          type="button"
          onClick={reshuffle}
          className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)]"
        >
          <Shuffle className="h-4 w-4" /> Trộn thẻ
        </button>
      </div>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface)]"
        role="progressbar"
        aria-valuenow={knownCount}
        aria-valuemin={0}
        aria-valuemax={words.length}
          aria-label="Tiến độ thuộc từ"
        >
          <div
            className="h-full rounded-full bg-[#3da35d] transition-all"
            style={{
              width: `${words.length ? (knownCount / words.length) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      {/* Panel tùy chỉnh: kiểu thẻ, hiệu ứng, chế độ học, chọn từ. */}
      <div className="mt-4 rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)] sm:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          <SlidersHorizontal className="h-4 w-4" />
          Tùy chỉnh thẻ
          <span className="text-xs font-medium text-[var(--dim)]">
            — lựa chọn của bạn được lưu lại
          </span>
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <FlashOptionRow<FlashMode>
            label="Chế độ học"
            value={settings.mode}
            onChange={(v) => updateSettings({ mode: v })}
            options={[
              { v: "flip", label: "Lật thẻ" },
              { v: "quiz", label: "Trắc nghiệm" },
              { v: "type", label: "Gõ đáp án" },
            ]}
          />
          <FlashOptionRow<FlashFront>
            label="Mặt trước thẻ"
            value={settings.front}
            onChange={(v) => updateSettings({ front: v })}
            options={[
              { v: "vi", label: "Nghĩa → Nhật" },
              { v: "jp", label: "Nhật → Nghĩa" },
              { v: "reading", label: "Cách đọc → Kanji" },
              { v: "listen", label: "Nghe → Đoán từ" },
            ]}
          />
          <FlashOptionRow<FlashEffect>
            label="Hiệu ứng thẻ"
            value={settings.effect}
            onChange={(v) => updateSettings({ effect: v })}
            options={[
              { v: "flip-y", label: "Lật ngang 3D" },
              { v: "flip-x", label: "Lật dọc 3D" },
              { v: "slide", label: "Trượt" },
              { v: "fade", label: "Mờ dần" },
              { v: "zoom", label: "Phóng to" },
              { v: "none", label: "Không hiệu ứng" },
            ]}
          />
          <FlashOptionRow<FlashFilter>
            label="Chọn từ để ôn"
            value={settings.filter}
            onChange={(v) => updateSettings({ filter: v })}
            options={[
              { v: "all", label: "Tất cả" },
              { v: "unknown", label: "Chưa nhớ" },
              { v: "known", label: "Đã nhớ" },
              { v: "fresh", label: "Chưa học" },
            ]}
          />
          <div>
            <label
              htmlFor={`${unitId}-flash-group`}
              className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]"
            >
              Nhóm từ trong bài
            </label>
            <select
              id={`${unitId}-flash-group`}
              value={effectiveGroup}
              onChange={(e) => updateSettings({ group: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-[var(--space-surface-alt)] px-3 py-2 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
            >
              <option value="all">Tất cả nhóm ({words.length} từ)</option>
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g} ({words.filter((w) => w.group === g).length} từ)
                </option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">
              Tùy chọn khác
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={settings.autoAudio}
                onClick={() =>
                  updateSettings({ autoAudio: !settings.autoAudio })
                }
                className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                  settings.autoAudio
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                }`}
              >
                Tự phát âm khi xem đáp án
              </button>
              <button
                type="button"
                aria-pressed={settings.shuffleOn}
                onClick={() =>
                  updateSettings({ shuffleOn: !settings.shuffleOn })
                }
                className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                  settings.shuffleOn
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                }`}
              >
                Thứ tự ngẫu nhiên
              </button>
            </div>
          </div>
        </div>
      </div>

      {word ? (
        <div className="mx-auto mt-5 max-w-md">
          {settings.mode === "flip" && (
            <>
              {isFlipEffect ? (
                <div className="flip-scene">
                  <button
                    type="button"
                    onClick={() => setFlipped((v) => !v)}
                    aria-label={
                      flipped
                        ? `Mặt sau thẻ: ${word.jp} — ${word.vi}. Bấm để lật lại.`
                        : `Mặt trước thẻ. Bấm để lật xem đáp án.`
                    }
                    className="block w-full text-left"
                  >
                    <div
                      className={`relative h-64 ${
                        settings.effect === "flip-x"
                          ? "flip-inner-x"
                          : "flip-inner"
                      } ${flipped ? "flipped" : ""}`}
                    >
                      <div className="flip-face absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
                        {frontContent(word, false)}
                        <span className="text-sm text-[var(--dim)]">
                          Chạm để lật thẻ
                        </span>
                      </div>
                      <div
                        className={`flip-face absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)] ${
                          settings.effect === "flip-x"
                            ? "flip-back-x"
                            : "flip-back"
                        }`}
                      >
                        {backContent(word)}
                      </div>
                    </div>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  aria-label={
                    flipped
                      ? `Mặt sau thẻ: ${word.jp} — ${word.vi}. Bấm để lật lại.`
                      : `Mặt trước thẻ. Bấm để xem đáp án.`
                  }
                  className="block w-full text-left"
                >
                  <div
                    key={`${word.id}-${flipped ? "back" : "front"}`}
                    className={`flex h-64 flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)] ${animClass}`}
                  >
                    {flipped ? backContent(word) : frontContent(word, false)}
                    <span className="text-sm text-[var(--dim)]">
                      Chạm để lật thẻ
                    </span>
                  </div>
                </button>
              )}

              <div className="mt-3 flex items-center justify-center gap-2">
                <LabeledPlayButton
                  id={`${unitId}-card-audio-${word.id}`}
                  src={ra(word.audio)}
                  player={player}
                  label="Nghe từ"
                  text={word.reading || word.jp}
                />
              </div>

              {markButtons}
              {navRow}
              <p className="mt-3 hidden text-center text-xs text-[var(--dim)] sm:block">
                Phím tắt: Space = lật thẻ · ← → = chuyển thẻ · 1 = Chưa nhớ ·
                2 = Đã nhớ
              </p>
            </>
          )}

          {settings.mode === "quiz" && (
            <>
              <div
                key={word.id}
                className={`flex min-h-44 flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)] ${animClass}`}
              >
                {frontContent(word, true)}
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {quizOptions.map((opt) => {
                  const isAnswer = opt.id === word.id;
                  const isPicked = picked === opt.id;
                  const revealed = picked !== null;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => setPicked(opt.id)}
                      aria-label={`Chọn đáp án: ${quizAnswerText(opt, settings.front)}`}
                      className={`rounded-2xl px-4 py-3.5 text-left font-semibold ring-1 transition-colors ${
                        revealed && isAnswer
                          ? "bg-[#1e4634] text-[#7fe0ae] ring-transparent"
                          : revealed && isPicked
                            ? "bg-[#4a1f24] text-[#ff9aa0] ring-transparent"
                            : "bg-[var(--surface)] text-[var(--text)] ring-[var(--border)]"
                      } ${settings.front === "jp" ? "" : "jp"}`}
                    >
                      {settings.front === "jp" ? (
                        quizAnswerText(opt, settings.front)
                      ) : (
                        <Furi text={opt.jp} reading={opt.reading} />
                      )}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <p
                  className={`mt-3 text-center text-sm font-semibold ${
                    picked === word.id ? "text-[#3da35d]" : "text-[#e05656]"
                  }`}
                  role="status"
                >
                  {picked === word.id
                    ? "Đúng rồi!"
                    : `Chưa đúng — đáp án là: ${quizAnswerText(word, settings.front)}`}
                </p>
              )}
              <div className="mt-3 flex items-center justify-center gap-2">
                <LabeledPlayButton
                  id={`${unitId}-card-audio-${word.id}`}
                  src={ra(word.audio)}
                  player={player}
                  label="Nghe từ"
                  text={word.reading || word.jp}
                />
              </div>
              {markButtons}
              {navRow}
            </>
          )}

          {settings.mode === "type" && (
            <>
              <div
                key={word.id}
                className={`flex min-h-44 flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)] ${animClass}`}
              >
                {frontContent(word, true)}
              </div>
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (checkResult === null) {
                    setCheckResult(answerMatches(word, settings.front, typed));
                  }
                }}
              >
                <label className="sr-only" htmlFor={`${unitId}-flash-type`}>
                  Gõ đáp án của bạn
                </label>
                <input
                  id={`${unitId}-flash-type`}
                  value={typed}
                  onChange={(e) => {
                    setTyped(e.target.value);
                    setCheckResult(null);
                  }}
                  placeholder={
                    settings.front === "jp"
                      ? "Gõ nghĩa tiếng Việt…"
                      : "Gõ từ tiếng Nhật hoặc cách đọc…"
                  }
                  className="jp min-w-0 flex-1 rounded-2xl bg-[var(--surface)] px-4 py-3 text-base font-semibold text-[var(--text)] ring-1 ring-[var(--border)] outline-none placeholder:font-normal placeholder:text-[var(--dim)] focus:ring-[var(--accent)]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-2xl bg-[var(--accent)] px-4 py-3 font-semibold text-[var(--on-accent)]"
                >
                  Kiểm tra
                </button>
              </form>
              {checkResult !== null && (
                <p
                  className={`mt-3 text-center text-sm font-semibold ${
                    checkResult ? "text-[#3da35d]" : "text-[#e05656]"
                  }`}
                  role="status"
                >
                  {checkResult
                    ? "Đúng rồi!"
                    : `Chưa đúng — đáp án: ${word.jp} (${word.reading}) — ${word.vi}`}
                </p>
              )}
              <div className="mt-3 flex items-center justify-center gap-2">
                <LabeledPlayButton
                  id={`${unitId}-card-audio-${word.id}`}
                  src={ra(word.audio)}
                  player={player}
                  label="Nghe từ"
                  text={word.reading || word.jp}
                />
              </div>
              {markButtons}
              {navRow}
            </>
          )}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-[var(--surface)] p-6 text-center text-[var(--text)] ring-1 ring-[var(--border)]">
          Không có thẻ nào trong lựa chọn hiện tại. Thử đổi “Chọn từ để ôn”
          hoặc “Nhóm từ trong bài” ở panel Tùy chỉnh thẻ ở trên.
        </p>
      )}
    </div>
  );
}


/* ------------------------------- exercises ------------------------------- */

function ParticleExercisesPage() {
  const [openNums, setOpenNums] = useState<Set<number>>(new Set());
  const toggle = (num: number) =>
    setOpenNums((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  return (
    <div className="overflow-hidden rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
      <div className="border-b border-[var(--border)] bg-[var(--space-surface-alt)]/50 px-4 py-3">
        <p className="text-sm leading-relaxed text-[var(--dim)]">
          Điền trợ từ thích hợp vào （ ）. Tự nói đáp án trước, rồi bấm “Xem
          đáp án” để đối chiếu kèm lý do.
        </p>
      </div>
      {REVIEW_DATA.particleExercises.map((ex, i) => {
        const open = openNums.has(ex.num);
        return (
          <div
            key={ex.num}
            className={i > 0 ? "border-t border-[var(--border)]" : ""}
          >
            <div className="flex items-start gap-3 px-4 py-3.5">
              <span className="font-display mt-0.5 w-7 shrink-0 text-base font-extrabold text-[var(--dim)]">
                {ex.num}.
              </span>
              <div className="min-w-0 flex-1">
                <p className="jp text-lg leading-relaxed text-[var(--text)]">
                  <Furi text={ex.jp} />
                </p>
                {open && (
                  <p className="mt-2 text-[15px] leading-relaxed">
                    <span className="jp inline-block rounded-md bg-[#2b3a67] px-2 py-0.5 font-bold text-[#a9c2ff]">
                      {ex.answer}
                    </span>{" "}
                    <span className="text-[var(--dim)]">{ex.why}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggle(ex.num)}
                aria-expanded={open}
                aria-label={`${open ? "Ẩn" : "Xem"} đáp án câu ${ex.num}`}
                className={`shrink-0 rounded-xl px-3 py-2.5 text-sm font-semibold ring-1 transition-colors ${
                  open
                    ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent"
                    : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-[var(--border)]"
                }`}
              >
                {open ? "Ẩn đáp án" : "Xem đáp án"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FutsuExercisesPage({ player }: { player: Player }) {
  const [openNums, setOpenNums] = useState<Set<number>>(new Set());
  const toggle = (num: number) =>
    setOpenNums((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  return (
    <div className="space-y-5">
      {REVIEW_DATA.futsuExercises.map((ex) => {
        const open = openNums.has(ex.num);
        return (
          <article
            key={ex.id + ex.title}
            className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dim)]">
              Bài tập thể thường
            </p>
            <h3 className="font-display mt-1.5 text-xl font-bold leading-snug text-[var(--text)]">
              {ex.title}
            </h3>
            <div className="mt-4">
              <ReviewBlocks
                blocks={ex.blocks}
                player={player}
                idPrefix={`futsu-ex-${ex.num}`}
              />
            </div>
            {ex.answerBlocks.length > 0 && (
              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  onClick={() => toggle(ex.num)}
                  aria-expanded={open}
                  aria-label={`${open ? "Ẩn" : "Xem"} đáp án ${ex.title}`}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold ring-1 transition-colors ${
                    open
                      ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent"
                      : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-[var(--border)]"
                  }`}
                >
                  {open ? "Ẩn đáp án" : "Xem đáp án"}
                </button>
                {open && (
                  <div className="mt-4 rounded-xl bg-[var(--bg)]/40 px-4 py-4 ring-1 ring-[var(--border)]">
                    <ReviewBlocks
                      blocks={ex.answerBlocks}
                      player={player}
                      idPrefix={`futsu-ans-${ex.num}`}
                    />
                  </div>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------ unit view -------------------------------- */

interface ReviewSectionMeta {
  id: string;
  label: string;
  jp: string;
  title: string;
  desc: string;
  count: string;
}

function sectionsForUnit(unit: ReviewUnitMeta): ReviewSectionMeta[] {
  if (unit.kind === "lesson" && unit.lesson) {
    const n = unit.lesson;
    const words = lessonWords(n);
    const verbs = lessonVerbs(n);
    const kanji = lessonKanji(n);
    const grammar = lessonGrammar(n);
    const sections: ReviewSectionMeta[] = [];
    if (words.length)
      sections.push({
        id: "tu-vung",
        label: "Từ vựng",
        jp: "ことば",
        title: `1 · Từ vựng — Bài ${n}`,
        desc: "Toàn bộ từ vựng của bài theo tài liệu JPD133, gom theo chủ đề, có cách đọc, nghe từng từ và chế độ ẩn chữ / ẩn nghĩa để tự kiểm tra.",
        count: `${words.length} từ`,
      });
    if (verbs.length)
      sections.push({
        id: "dong-tu",
        label: "Động từ",
        jp: "どうし",
        title: `2 · Động từ — Bài ${n}`,
        desc: "Thẻ động từ đầy đủ của bài: bảng chia 8 thể, trợ từ đi kèm, mẫu câu, ví dụ và lỗi hay gặp. Bấm “Cấu trúc” để mở chi tiết.",
        count: `${verbs.length} động từ`,
      });
    if (kanji.length)
      sections.push({
        id: "kanji",
        label: "Kanji",
        jp: "かんじ",
        title: `3 · Kanji — Bài ${n}`,
        desc: "Kanji của bài với âm on/kun, Hán Việt, số nét, thành phần, mẹo nhớ và từ ghép.",
        count: `${kanji.length} kanji`,
      });
    if (grammar.length)
      sections.push({
        id: "ngu-phap",
        label: "Ngữ pháp",
        jp: "ぶんぽう",
        title: `4 · Ngữ pháp — Bài ${n}`,
        desc: "Các mẫu ngữ pháp đã học trong bài: công thức, bảng chia, ví dụ nghe được từng câu, lưu ý và mở rộng.",
        count: `${grammar.length} mẫu`,
      });
    const dialogues = dialoguesForLesson(n);
    if (dialogues.length)
      sections.push({
        id: "hoi-thoai",
        label: "Hội thoại",
        jp: "かいわ",
        title: `5 · Hội thoại — Bài ${n}`,
        desc: `${dialogues.length} đoạn hội thoại đầy đủ của bài, viết để dùng hết ${grammar.length} mẫu ngữ pháp cùng phần lớn từ vựng và động từ của bài: nghe từng câu hoặc toàn bài, nghe theo từng vai để luyện đóng vai, chỉnh tốc độ và khoảng nghỉ, ẩn chữ / hiện dịch Việt, kèm bảng đối chiếu kiến thức đã dùng.`,
        count: `${dialogues.length} hội thoại · ${dialogues.reduce((s, d) => s + d.lines.length, 0)} câu`,
      });
    const readings = readingsForLesson(n);
    if (readings.length)
      sections.push({
        id: "doc-hieu",
        label: "Đọc hiểu",
        jp: "どっかい",
        title: `6 · Đọc hiểu — Bài ${n}`,
        desc: `${readings.length} bài đọc viết để dùng hết ${grammar.length} mẫu ngữ pháp cùng phần lớn từ vựng và động từ của bài: đọc từng đoạn có dịch Việt, nghe bằng giọng máy, trả lời câu hỏi trắc nghiệm chấm ngay kèm giải thích, kèm bảng đối chiếu kiến thức đã dùng.`,
        count: `${readings.length} bài đọc · ${readings.reduce((s, r) => s + r.questions.length, 0)} câu hỏi`,
      });
    if (words.length)
      sections.push({
        id: "flashcard",
        label: "Flashcard",
        jp: "カード",
        title: "Ôn tập bằng flashcard",
        desc: `Ôn ${words.length} từ của Bài ${n} bằng flashcard: chọn kiểu thẻ (Nghĩa → Nhật, Nhật → Nghĩa, cách đọc, nghe đoán từ), hiệu ứng lật/trượt/mờ/phóng to, 3 chế độ học (lật thẻ, trắc nghiệm, gõ đáp án), lọc theo nhóm từ và mức nhớ.`,
        count: `${words.length} thẻ`,
      });
    return sections;
  }
  if (unit.kind === "tro-tu") {
    return [
      {
        id: "tro-tu",
        label: "Trợ từ",
        jp: "じょし",
        title: "1 · Trợ từ theo vai trò",
        desc: "32 mục trợ từ Bài 1–11: mỗi trợ từ có cách dùng, ví dụ, lưu ý và các cặp dễ nhầm.",
        count: `${REVIEW_DATA.particles.length} mục`,
      },
      {
        id: "bai-tap",
        label: "Bài tập",
        jp: "れんしゅう",
        title: "2 · Bài tập điền trợ từ",
        desc: "40 câu điền trợ từ từ tài liệu gốc, mỗi câu có đáp án và giải thích vì sao.",
        count: `${REVIEW_DATA.particleExercises.length} câu`,
      },
    ];
  }
  if (unit.kind === "toki") {
    const parts: string[] = [];
    for (const e of REVIEW_DATA.toki) {
      if (!parts.includes(e.part)) parts.push(e.part);
    }
    return parts.map((part, i) => {
      const count = REVIEW_DATA.toki.filter((e) => e.part === part).length;
      return {
        id: `phan-${i + 1}`,
        label: part.replace(/^Phần \d+ · /, "").split(" — ")[0] ?? part,
        jp: i === 0 ? "とき" : "たいひ",
        title: part,
        desc:
          i === 0
            ? "Cách dùng とき: thì của câu, nguyên tắc vàng Vる とき ⇄ Vた とき, các dạng động từ / tính từ / danh từ + とき và lỗi thường gặp."
            : "Mẫu đối chiếu 〜は…が、〜は…: cách đổi trợ từ sang は, ví dụ theo từng trợ từ, kết hợp với とき và lỗi thường gặp.",
        count: `${count} mục`,
      };
    });
  }
  return [
    {
      id: "ly-thuyet",
      label: "Lý thuyết",
      jp: "りろん",
      title: "1 · Lý thuyết thể thường",
      desc: "8 mục lý thuyết ふつう形: cách chia động từ, tính từ い, tính từ な & danh từ, câu hỏi thân mật và lỗi thường gặp.",
      count: `${REVIEW_DATA.futsuTheory.length} mục`,
    },
    {
      id: "bai-tap",
      label: "Bài tập",
      jp: "れんしゅう",
      title: "2 · Bài tập & đáp án",
      desc: "10 bài tập thể thường của NP11.3 — chia dạng, đổi thể, sửa lỗi, dịch, đọc hiểu tin nhắn, viết nhật ký — kèm đáp án đầy đủ.",
      count: `${REVIEW_DATA.futsuExercises.length} bài`,
    },
  ];
}

export function ReviewUnitView({
  unit,
  player,
  progressMap,
  onSave,
  onBackHome,
  furiganaOn,
  onToggleFurigana,
  voiceSettings,
  onVoiceSettingsChange,
}: {
  unit: ReviewUnitMeta;
  player: Player;
  progressMap: Map<string, string>;
  onSave: (key: string, state: string) => void;
  onBackHome: () => void;
  furiganaOn: boolean;
  onToggleFurigana: () => void;
  voiceSettings: VoiceSettings;
  onVoiceSettingsChange: (patch: Partial<VoiceSettings>) => void;
}) {
  const sections = useMemo(() => sectionsForUnit(unit), [unit]);
  const [page, setPage] = useState<string>("overview");

  const goToPage = useCallback(
    (next: string) => {
      player.stop();
      setPage(next);
    },
    [player],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page]);

  /* Chiều cao thật của thanh mục lục ghim trên cùng (nó cao thấp tùy bề
     ngang màn hình vì các nút xuống dòng): đo rồi công bố qua biến CSS
     --unit-nav-h để các thanh chức năng trong từng mục (ẩn chữ, thanh
     nghe hội thoại / đọc hiểu, thanh tiến độ flashcard) ghim ngay dưới
     nó, kéo xuống bao xa cũng vẫn thấy để bấm. */
  const navRef = useRef<HTMLElement | null>(null);
  const [navH, setNavH] = useState(52);
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const update = () => setNavH(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isLesson = unit.kind === "lesson" && unit.lesson !== undefined;
  const words = isLesson ? lessonWords(unit.lesson as number) : [];
  const kanji = isLesson ? lessonKanji(unit.lesson as number) : [];

  const cardStates = useMemo(() => {
    const map = new Map<string, string>();
    const prefix = `flashcard:on-tap-${unit.id}:`;
    for (const [key, state] of progressMap) {
      if (key.startsWith(prefix)) map.set(key.slice(prefix.length), state);
    }
    return map;
  }, [progressMap, unit.id]);

  const knownCount = words.filter(
    (w) => cardStates.get(w.id) === "known",
  ).length;

  const currentIndex =
    page === "overview" ? -1 : sections.findIndex((s) => s.id === page);
  const currentSection =
    currentIndex >= 0 ? sections[currentIndex] : undefined;
  const prevSection = currentIndex > 0 ? sections[currentIndex - 1] : undefined;
  const nextSection =
    currentIndex >= 0 && currentIndex < sections.length - 1
      ? sections[currentIndex + 1]
      : undefined;

  const progressHintFor = (id: string): string | null => {
    if (id === "flashcard") {
      if (knownCount > 0) return `Đã nhớ ${knownCount}/${words.length} từ`;
      return "Chưa bắt đầu";
    }
    if (id === "doc-hieu" && isLesson && unit.lesson) {
      const readings = readingsForLesson(unit.lesson);
      const done = readings.filter((r) =>
        parseReadingBest(progressMap.get(`reading:${r.id}`)),
      ).length;
      if (done > 0) return `Đã làm ${done}/${readings.length} bài đọc`;
      return "Chưa bắt đầu";
    }
    return null;
  };

  const renderSectionContent = (id: string) => {
    if (unit.kind === "lesson" && unit.lesson) {
      const n = unit.lesson;
      switch (id) {
        case "tu-vung":
          return (
            <ReviewVocabSection words={words} player={player} unitId={unit.id} />
          );
        case "dong-tu":
          return (
            <ReviewVerbsSection
              verbs={lessonVerbs(n)}
              player={player}
              unitId={unit.id}
            />
          );
        case "kanji":
          return <ReviewKanjiSection kanji={kanji} />;
        case "ngu-phap":
          return (
            <EntriesPage
              entries={lessonGrammar(n)}
              player={player}
              idPrefix={`${unit.id}-grammar`}
              headingLabel="Mẫu"
              formula
            />
          );
        case "hoi-thoai":
          return (
            <LessonDialoguesSection
              lesson={n}
              player={player}
              unitId={unit.id}
              voiceSettings={voiceSettings}
              onVoiceSettingsChange={onVoiceSettingsChange}
            />
          );
        case "doc-hieu":
          return (
            <LessonReadingsSection
              lesson={n}
              player={player}
              unitId={unit.id}
              progressMap={progressMap}
              onSave={onSave}
            />
          );
        case "flashcard":
          return (
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm text-[var(--dim)]">
                <Layers className="h-4 w-4" />
                Chọn kiểu thẻ, hiệu ứng và chế độ học trong panel “Tùy chỉnh
                thẻ” bên dưới — lựa chọn và tiến độ đều được lưu lại.
              </p>
              <ReviewFlashcardsSection
                words={words}
                player={player}
                unitId={unit.id}
                cardStates={cardStates}
                onMark={(wordId, state) =>
                  onSave(`flashcard:on-tap-${unit.id}:${wordId}`, state)
                }
                settingsRaw={progressMap.get("setting:flashcard")}
                onSaveSettings={(json) => onSave("setting:flashcard", json)}
              />
            </div>
          );
        default:
          return null;
      }
    }
    if (unit.kind === "tro-tu") {
      if (id === "bai-tap") return <ParticleExercisesPage />;
      return (
        <EntriesPage
          entries={REVIEW_DATA.particles}
          player={player}
          idPrefix="tro-tu"
          headingLabel="Mục"
        />
      );
    }
    if (unit.kind === "toki") {
      const parts: string[] = [];
      for (const e of REVIEW_DATA.toki) {
        if (!parts.includes(e.part)) parts.push(e.part);
      }
      const partIndex = Number(id.replace("phan-", "")) - 1;
      const part = parts[partIndex];
      const entries = REVIEW_DATA.toki.filter((e) => e.part === part);
      return (
        <EntriesPage
          entries={entries}
          player={player}
          idPrefix={`toki-${id}`}
          headingLabel="Mục"
        />
      );
    }
    if (id === "bai-tap") return <FutsuExercisesPage player={player} />;
    return (
      <EntriesPage
        entries={REVIEW_DATA.futsuTheory}
        player={player}
        idPrefix="futsu-theory"
        headingLabel="Mục"
      />
    );
  };

  const titles =
    isLesson && unit.lesson
      ? REVIEW_DATA.lessonTitles[String(unit.lesson)] ?? { jp: "", vi: "" }
      : null;

  return (
    <div style={{ "--unit-nav-h": `${navH}px` } as CSSProperties}>
      <nav
        ref={navRef}
        aria-label="Mục lục bài ôn tập"
        className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-1.5 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]"
          >
            <Home className="h-4 w-4" />
            Tất cả các bài
          </button>
          <button
            type="button"
            onClick={() => goToPage("overview")}
            aria-current={page === "overview" ? "page" : undefined}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              page === "overview"
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "text-[var(--text)] hover:bg-[var(--surface)]"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            Mục lục
          </button>
          {sections.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToPage(item.id)}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "text-[var(--text)] hover:bg-[var(--surface)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <FuriganaToggle on={furiganaOn} onToggle={onToggleFurigana} />
        </div>
      </nav>

      {page === "overview" ? (
        <>
          <header className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
            <p className="text-sm font-medium text-[var(--dim)]">
              Ôn tập bài cũ · JPD133 — tài liệu đã học ở trường
            </p>
            <h1 className="font-display mt-1 text-4xl font-extrabold text-[var(--text)]">
              {isLesson && titles
                ? `Bài ${unit.lesson} · ${titles.vi.split(" · ")[0]}`
                : unit.nameVi}{" "}
              <span className="jp text-3xl font-bold text-[var(--accent)]">
                {unit.nameJp}
              </span>
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
              {isLesson
                ? `Ôn lại trọn nội dung đã học ở trường trong ${unit.nameVi.toLowerCase()}, mỗi mục là một trang riêng, bấm vào thẻ bên dưới để mở.`
                : `${unit.blurb} Mỗi mục là một trang riêng, bấm vào thẻ bên dưới để mở.`}
            </p>
            <div className="mt-5 max-w-2xl">
              <VoiceSettingsPanel
                player={player}
                settings={voiceSettings}
                onChange={onVoiceSettingsChange}
                idPrefix={unit.id}
              />
            </div>
          </header>

          <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
            {isLesson && kanji.length > 0 && (
              <div className="pt-6">
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
                  {kanji.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => goToPage("kanji")}
                      aria-label={`Mở mục Kanji: chữ ${k.char} — ${k.hanViet}`}
                      className="group text-left"
                    >
                      <span className="jp flex h-14 w-full items-center justify-center rounded-xl bg-[var(--space-surface-alt)] px-1 text-center text-2xl font-bold leading-tight text-[var(--text)] ring-1 ring-[var(--border)] transition-transform group-active:scale-95 sm:h-16">
                        {k.char}
                      </span>
                      <span className="mt-1 block text-center text-xs leading-tight text-[var(--dim)]">
                        {k.hanViet}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-[var(--dim)]">
                  Chạm vào một chữ để mở trang Kanji của bài.
                </p>
              </div>
            )}

            <div className="mt-10">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                  Các mục trong bài
                </h2>
                <span className="jp text-base text-[var(--dim)]">もくじ</span>
              </div>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Chọn một mục để học riêng trang đó. Học xong bấm mục tiếp theo
                ở cuối trang, hoặc quay lại mục lục này bất cứ lúc nào.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {sections.map((sec, idx) => {
                  const hint = progressHintFor(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => goToPage(sec.id)}
                      aria-label={`Mở mục ${sec.label}: ${sec.desc}`}
                      className="group flex items-start gap-4 rounded-2xl bg-[var(--surface)] p-5 text-left ring-1 ring-[var(--border)] transition-colors hover:bg-[var(--space-surface-alt)]"
                    >
                      <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--space-surface-alt)] text-lg font-extrabold text-[var(--text)] ring-1 ring-[var(--border)] group-hover:bg-[var(--surface)]">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-lg font-bold text-[var(--text)]">
                            {sec.label}
                          </span>
                          <span className="jp text-sm text-[var(--dim)]">
                            {sec.jp}
                          </span>
                          <span className="ml-auto shrink-0 rounded-full bg-[var(--space-surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">
                            {sec.count}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">
                          {sec.desc}
                        </span>
                        {hint && (
                          <span className="mt-2 block text-xs font-semibold text-[var(--text)]">
                            {hint}
                          </span>
                        )}
                      </span>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--dim)] transition-transform group-hover:translate-x-0.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </main>
        </>
      ) : (
        <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="pt-5">
            <button
              type="button"
              onClick={() => goToPage("overview")}
              className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại mục lục
            </button>

            {currentSection && (
              <div className="mt-5 flex items-baseline gap-3">
                <h1 className="font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                  {currentSection.title}
                </h1>
                <span className="jp shrink-0 text-base whitespace-nowrap text-[var(--dim)]">
                  {currentSection.jp}
                </span>
              </div>
            )}
            {currentSection && (
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--dim)]">
                {currentSection.desc}
              </p>
            )}

            <div className="mt-6">{renderSectionContent(page)}</div>

            <div className="mt-12 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-[140px]">
                  {prevSection ? (
                    <button
                      type="button"
                      onClick={() => goToPage(prevSection.id)}
                      className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span className="text-left leading-tight">
                        <span className="block text-[11px] text-[var(--dim)]">
                          Mục trước
                        </span>
                        {prevSection.label}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToPage("overview")}
                      className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border)]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span className="text-left leading-tight">
                        <span className="block text-[11px] text-[var(--dim)]">
                          Mục trước
                        </span>
                        Mục lục
                      </span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => goToPage("overview")}
                  className="flex items-center gap-2 rounded-full bg-[var(--space-surface-alt)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
                >
                  <LayoutGrid className="h-4 w-4" />
                  Về mục lục
                </button>

                <div className="flex min-w-[140px] justify-end">
                  {nextSection ? (
                    <button
                      type="button"
                      onClick={() => goToPage(nextSection.id)}
                      className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)]"
                    >
                      <span className="text-left leading-tight">
                        <span className="block text-[11px] opacity-80">
                          Mục tiếp theo
                        </span>
                        {nextSection.label}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)]"
                    >
                      <span className="text-left leading-tight">
                        <span className="block text-[11px] opacity-80">
                          Đã hết bài
                        </span>
                        Tất cả các bài
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-[var(--dim)]">
                Mục {currentIndex + 1} / {sections.length} ·{" "}
                {currentSection?.label}
              </p>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

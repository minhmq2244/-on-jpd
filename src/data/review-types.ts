// Data model for the “Ôn tập bài cũ” (review of already-studied lessons)
// area. The content comes from the learner's own JPD133 lesson files
// (Bài 1–11) and is presented with the same page format as the topic
// lessons: a Mục lục page per bài, then one page per section.

export interface ReviewWord {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  /** Lessons (1–11) this word belongs to, from the source file's tag. */
  lessons: number[];
  /** Chủ đề heading in the source vocabulary file. */
  topic: string;
  /** Nhóm nhỏ heading in the source vocabulary file. */
  group: string;
  /** Audio clip key of the word itself (“Nghe từ”). */
  audio: string;
}

export interface ReviewVerbExample {
  jp: string;
  vi: string;
  audio: string;
}

export interface ReviewVerb {
  id: string;
  num: number;
  lesson: number;
  dict: string;
  reading: string;
  /** Nhóm I / II / III when the source states it. */
  group: string;
  /** Tự động từ / tha động từ / loại khác, as stated in the source. */
  kind: string;
  meaning: string;
  notes: string[];
  conjHead: string[];
  conjRows: string[][];
  particles: { particle: string; usage: string }[];
  /** Mẫu câu string, verbatim from the source card. */
  patterns: string;
  examples: ReviewVerbExample[];
  traps: { wrong: string; correct: string; note: string }[];
  remember: string;
  /** Audio clip key of the dictionary form (“Nghe từ”). */
  audio: string;
}

export interface ReviewKanji {
  id: string;
  num: number;
  lesson: number;
  char: string;
  hanViet: string;
  on: string;
  kun: string;
  strokes: string;
  components: string;
  mnemonic: string;
  compounds: { jp: string; reading: string; vi: string }[];
}

export type ReviewBlock =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | {
      t: "examples";
      items: { jp: string; vi: string; audio?: string }[];
    }
  | { t: "list"; items: string[] }
  | { t: "note"; kind: "luu-y" | "mo-rong" | "ghi-nho"; label: string; text: string };

export interface ReviewEntry {
  id: string;
  num: number;
  title: string;
  /** Phần heading the entry belongs to in its source file. */
  part: string;
  blocks: ReviewBlock[];
}

export interface ReviewGrammarEntry extends ReviewEntry {
  lessons: number[];
}

export interface ReviewParticleExercise {
  num: number;
  jp: string;
  answer: string;
  why: string;
}

export interface ReviewFutsuExercise extends ReviewEntry {
  answerBlocks: ReviewBlock[];
}

export interface ReviewData {
  vocab: ReviewWord[];
  verbs: ReviewVerb[];
  kanji: ReviewKanji[];
  grammar: ReviewGrammarEntry[];
  particles: ReviewEntry[];
  particleExercises: ReviewParticleExercise[];
  toki: ReviewEntry[];
  futsuTheory: ReviewEntry[];
  futsuExercises: ReviewFutsuExercise[];
  lessonTitles: Record<string, { jp: string; vi: string }>;
}

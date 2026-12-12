// Giọng đọc máy (Web Speech API) — mang về từ repo GitHub của chính người
// học (nihon-go, file src/lib/speech.ts) và áp dụng cho web Ôn JPD133.
//
// Repo không chứa file giọng nào: giọng là giọng có sẵn trên máy / trình
// duyệt của người học. Phần được mang về là cách chấm điểm và chọn giọng
// tiếng Nhật tốt nhất: ưu tiên giọng Natural/Neural, Nanami (nữ), Keita
// (nam), rồi Google 日本語, Kyoko, Otoya, và các giọng cũ (Haruka /
// Ayumi…) làm dự phòng; vai A lấy giọng điểm cao nhất, vai B lấy giọng
// cao thứ hai — đúng hàm pickVoice của repo. Văn bản trước khi đọc cũng
// qua speechFormText (bản tương đương toSpeechForm của repo, xem
// furigana.tsx): kanji dễ đọc sai được thay bằng cách đọc kana, còn lại
// giữ nguyên kanji để giọng giữ trọng âm tự nhiên. Tốc độ mặc định 0.9
// cũng theo repo (store settings của repo để rate: 0.9).

import { speechFormText } from "./furigana";

let voicesCache: SpeechSynthesisVoice[] = [];

export function voiceScore(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;
  // Natural / Neural online voices (Edge / Azure / Chrome Neural)
  if (/natural|neural/i.test(name)) score += 100;
  if (/online/i.test(name)) score += 80;
  // High quality Japanese voices
  if (/google\s*日本語/i.test(name)) score += 95;
  if (/nanami/i.test(name)) score += 90; // Microsoft Nanami is high quality female voice
  if (/keita/i.test(name)) score += 85; // Microsoft Keita is high quality male voice
  if (/kyoko/i.test(name)) score += 80; // Apple Kyoko
  if (/otoya/i.test(name)) score += 75; // Apple Otoya
  if (/ayumi|haruka|sayaka|ichir[oo]|naoki/i.test(name)) score += 70;
  if (/premium|enhanced/i.test(name)) score += 60;
  if (v.lang === "ja-JP" || v.lang === "ja_JP") score += 20;
  return score;
}

export function friendlyVoiceName(v: SpeechSynthesisVoice): string {
  const name = v.name;
  if (/nanami/i.test(name)) return "Nanami (Nữ · Tự nhiên ⭐)";
  if (/keita/i.test(name)) return "Keita (Nam · Tự nhiên ⭐)";
  if (/google\s*日本語/i.test(name)) return "Google 日本語 (Tự nhiên ⭐)";
  if (/haruka/i.test(name)) return "Haruka (Nữ)";
  if (/ayumi/i.test(name)) return "Ayumi (Nữ)";
  if (/sayaka/i.test(name)) return "Sayaka (Nữ)";
  if (/ichiro/i.test(name)) return "Ichiro (Nam)";
  if (/kyoko/i.test(name)) return "Kyoko (Nữ · Enhanced)";
  if (/otoya/i.test(name)) return "Otoya (Nam)";
  const clean = name.replace(/\s*\(Japan\)/i, "").replace(/Microsoft\s+/i, "");
  if (/natural|online/i.test(name)) return `${clean} (Tự nhiên ⭐)`;
  return clean;
}

export function japaneseVoices(): SpeechSynthesisVoice[] {
  if (typeof speechSynthesis === "undefined") return [];
  voicesCache = speechSynthesis
    .getVoices()
    .filter((v) => /^ja/i.test(v.lang));
  return voicesCache.sort((a, b) => voiceScore(b) - voiceScore(a));
}

export function onVoicesChanged(cb: () => void): () => void {
  if (typeof speechSynthesis === "undefined") return () => {};
  speechSynthesis.addEventListener("voiceschanged", cb);
  return () => speechSynthesis.removeEventListener("voiceschanged", cb);
}

export const ttsSupported = () =>
  typeof window !== "undefined" && typeof speechSynthesis !== "undefined";

/** How to get a Japanese voice on the device this page is open on. */
export function voiceHelp(): string {
  const ua = navigator.userAgent;
  if (
    /iPad|iPhone|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  )
    return "iPad/iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Nhật → tải Kyoko hoặc Otoya, rồi mở lại trình duyệt. Kiểm tra cả nút gạt im lặng và âm lượng.";
  if (/Android/.test(ua))
    return "Android: Cài đặt → Quản lý chung (Hệ thống) → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn Google → Cài đặt → Cài đặt dữ liệu giọng nói → tải Tiếng Nhật, rồi mở lại Chrome.";
  if (/Windows/.test(ua))
    return "Windows: Cài đặt → Thời gian & Ngôn ngữ → Giọng nói → thêm Japanese, hoặc dùng trình duyệt Edge để có giọng Nanami / Keita.";
  return "Hãy cài giọng đọc tiếng Nhật trong phần chuyển văn bản thành giọng nói của máy, rồi mở lại trình duyệt.";
}

/**
 * iPad/iPhone Safari only lets speech start inside a tap. Speak a silent
 * utterance on the first tap so later playback is allowed too.
 */
export function unlockSpeechOnFirstTap(): () => void {
  if (!ttsSupported()) return () => {};
  const events = ["touchend", "click"] as const;
  const unlock = () => {
    events.forEach((e) => document.removeEventListener(e, unlock));
    if (speechSynthesis.speaking || speechSynthesis.pending) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  };
  events.forEach((e) => document.addEventListener(e, unlock));
  return () => events.forEach((e) => document.removeEventListener(e, unlock));
}

/**
 * Pick the voice for a dialogue role, exactly the repo's pickVoice: the
 * learner's saved voiceURI first; otherwise role A takes the best-scored
 * Japanese voice and role B takes the second-best (falling back to the
 * best when the device has only one) — on Edge that pair is normally
 * Nanami then Keita, because the scoring ranks them first and second.
 */
export function pickVoiceForRole(
  voices: SpeechSynthesisVoice[],
  role: "a" | "b",
  savedURI: string,
): SpeechSynthesisVoice | undefined {
  if (savedURI) {
    const saved = voices.find((v) => v.voiceURI === savedURI);
    if (saved) return saved;
  }
  if (voices.length === 0) return undefined;
  return role === "b" ? (voices[1] ?? voices[0]) : voices[0];
}

/**
 * Normalize Japanese text before feeding it to SpeechSynthesis: strips
 * wakachigaki spaces between Japanese chars and cleans ellipsis /
 * duplicate punctuation. Runs after speechFormText (see furigana.tsx),
 * which plays the repo's toSpeechForm role for JPD133's plain text.
 */
export function speechText(text: string): string {
  return text
    .replace(/[\s　]+/g, " ")
    // Strip spaces touching Japanese chars, punctuation, or digits; preserve spaces between Latin words.
    .replace(/([぀-ヿ㐀-鿿＀-￯0-9、。！？…「」『』・〜～])\s+/g, "$1")
    .replace(/\s+([぀-ヿ㐀-鿿＀-￯0-9、。！？…「」『』・〜～])/g, "$1")
    .replace(/…+/g, "…")
    .replace(/\.{3,}/g, "…")
    .replace(/…。/g, "…")
    .replace(/([。！？])、+/g, "$1")
    .replace(/^、+/, "")
    .trim();
}

export interface SpeechChunk {
  text: string;
  pauseAfterMs: number;
}

const SPEAKABLE_CHAR = /[ぁ-ゖァ-ヺー一-鿿々〆ヶA-Za-z0-9０-９]/;

/**
 * Split long or multi-sentence Japanese text at top-level sentence
 * boundaries (ignoring punctuation inside quotation marks 「...」 / 『...』)
 * so TTS keeps natural breathing pauses and avoids browser cutoffs.
 */
export function splitSpeechChunks(spoken: string): SpeechChunk[] {
  const clean = spoken.trim();
  if (!clean) return [];

  const chunks: SpeechChunk[] = [];
  let buf = "";
  let quoteDepth = 0;

  const flush = (pauseAfterMs: number, replaceTrailingEllipsis = false) => {
    let text = buf.trim();
    buf = "";
    if (replaceTrailingEllipsis) {
      text = text.replace(/…+$/, "、").replace(/^、+/, "");
    }
    if (!text || !SPEAKABLE_CHAR.test(text)) return;
    chunks.push({ text, pauseAfterMs });
  };

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]!;
    buf += ch;

    if (ch === "「" || ch === "『" || ch === "（") {
      quoteDepth++;
      continue;
    }
    if (ch === "」" || ch === "』" || ch === "）") {
      if (quoteDepth > 0) quoteDepth--;
      // Only flush after a closing quote if followed by another top-level quote or end of string.
      const rest = clean.slice(i + 1).trimStart();
      const atBoundary =
        rest === "" || rest.startsWith("「") || rest.startsWith("『");
      if (quoteDepth === 0 && atBoundary && buf.length >= 2) {
        const prev = buf[buf.length - 2]!;
        if (prev === "？" || prev === "！" || prev === "!" || prev === "?")
          flush(300);
        else if (prev === "。") flush(240);
      }
      continue;
    }

    if (quoteDepth > 0) continue;

    if (ch === "…") {
      while (clean[i + 1] === "…") i++;
      flush(480, true);
      continue;
    }

    if (ch === "。" || ch === "！" || ch === "？" || ch === "!" || ch === "?") {
      // Consume consecutive terminators like ！？ or 。！ or closing quotes immediately attached.
      while (i + 1 < clean.length && /[。！？!?」』]/.test(clean[i + 1]!)) {
        const nextCh = clean[++i]!;
        buf += nextCh;
        if ((nextCh === "」" || nextCh === "』") && quoteDepth > 0)
          quoteDepth--;
      }
      const pause = /[？?！!]/.test(buf.slice(-3)) ? 300 : 240;
      flush(pause);
    }
  }

  if (buf.trim()) flush(0);
  if (chunks.length > 0) chunks[chunks.length - 1]!.pauseAfterMs = 0;
  return chunks;
}

let seq = 0;
let skipVoice = false; // the chosen voice failed on this device: let the browser pick its default Japanese voice
let lastCut = 0; // when playing speech was last cancelled

/** Cancel whatever is playing; true if speech was playing just now. */
function cut(): boolean {
  const busy = speechSynthesis.speaking || speechSynthesis.pending;
  if (busy) lastCut = Date.now();
  speechSynthesis.cancel();
  return busy || Date.now() - lastCut < 100;
}

export function stopSpeaking() {
  seq++;
  if (ttsSupported()) cut();
}

function speakUtterance(
  spoken: string,
  my: number,
  waitAfterCut: boolean,
  opts: { voiceURI?: string; rate: number },
): Promise<void> {
  return new Promise((resolve) => {
    if (my !== seq) return resolve();
    const u = new SpeechSynthesisUtterance(spoken);
    u.lang = "ja-JP";
    const voices = voicesCache.length ? voicesCache : japaneseVoices();
    const v = opts.voiceURI
      ? voices.find((x) => x.voiceURI === opts.voiceURI)
      : undefined;
    if (v && !skipVoice) u.voice = v;
    u.rate = opts.rate;
    u.pitch = 1.0;
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      resolve();
    };
    u.onend = done;
    u.onerror = (e) => {
      // Android can list a voice whose data is not installed: retry once with the default voice.
      if (
        u.voice &&
        my === seq &&
        !["interrupted", "canceled"].includes(e.error)
      ) {
        skipVoice = true;
        const again = new SpeechSynthesisUtterance(spoken);
        again.lang = "ja-JP";
        again.rate = u.rate;
        again.pitch = u.pitch;
        again.onend = again.onerror = done;
        speechSynthesis.speak(again);
      } else done();
    };
    // Some browsers never fire onend (background tabs, missing voices): don't block the caller forever.
    const guard = setTimeout(done, 2000 + (spoken.length * 350) / u.rate);
    // Chrome sometimes drops an utterance queued right after cancelling one that was playing, so wait a
    // moment then. Otherwise speak now: Safari on iPad only plays speech started inside the tap itself.
    if (waitAfterCut)
      setTimeout(() => (my === seq ? speechSynthesis.speak(u) : done()), 30);
    else speechSynthesis.speak(u);
  });
}

export interface SpeakOptions {
  /** Dialogue role: "a" = vai A (nữ), "b" = vai B (nam). */
  role?: "a" | "b";
  /** The learner's saved voiceURI for role A ("" = tự động). */
  voiceA?: string;
  /** The learner's saved voiceURI for role B ("" = tự động). */
  voiceB?: string;
  rate?: number;
}

/** Speak Japanese text with the repo's voice picking; resolves when done or cancelled. */
export async function speakJapanese(
  text: string,
  opts: SpeakOptions = {},
): Promise<void> {
  if (!ttsSupported()) return;
  const my = ++seq;
  const busy = cut();
  // iOS Safari can be left paused after a cancel and then stays silent.
  if (speechSynthesis.paused) speechSynthesis.resume();

  const spoken = speechText(speechFormText(text));
  if (!spoken) return;
  const chunks = splitSpeechChunks(spoken);
  const rate = opts.rate ?? 0.9;
  const pauseScale = Math.min(1.25, Math.max(0.75, rate));

  const voices = japaneseVoices();
  if (voices.length === 0) return; // no Japanese voice on this device
  const role = opts.role ?? "a";
  const savedURI = role === "b" ? (opts.voiceB ?? "") : (opts.voiceA ?? "");
  const voiceURI = pickVoiceForRole(voices, role, savedURI)?.voiceURI;

  for (let i = 0; i < chunks.length; i++) {
    if (my !== seq) return;
    const c = chunks[i]!;
    await speakUtterance(c.text, my, i === 0 && busy, { voiceURI, rate });
    if (my !== seq) return;
    if (c.pauseAfterMs > 0) {
      const waitMs = Math.round(c.pauseAfterMs / pauseScale);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

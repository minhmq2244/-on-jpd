// Shared playback + small UI pieces used by the lesson pages:
// a single-clip audio player (pre-recorded Japanese clips) that can also
// speak through the device Japanese voices picked the repo's way (see
// speech.ts), play buttons, hide toggles for self-checking, table headers
// and the furigana switch.

import {
useCallback,
useEffect,
useRef,
useState,
type CSSProperties,
} from "react";
import { Eye, EyeOff, Gauge, Play, Square, Volume2 } from "lucide-react";
import {
friendlyVoiceName,
japaneseVoices,
onVoicesChanged,
pickVoiceForRole,
speakJapanese,
stopSpeaking,
ttsSupported,
voiceHelp,
} from "./speech";

/* ---------------------------------- audio --------------------------------- */

export type AudioMode = "recorded" | "tts";
export type SpeakRole = "a" | "b";

/** The learner's voice choices, persisted as setting:voice. voiceA/voiceB
    hold a voiceURI, or "" to let the repo scoring pick automatically.
    rate is the one shared speech speed for the whole site, defaulting to
    0.9 — the default of the repo's settings store (its “1x” feel comes
    from listening at 0.9, so a raw utterance rate of 1.0 sounds fast). */
export interface VoiceSettings {
  mode: AudioMode;
  voiceA: string;
  voiceB: string;
  rate: number;
}

export const VOICE_DEFAULTS: VoiceSettings = {
  mode: "recorded",
  voiceA: "",
  voiceB: "",
  rate: 0.9,
};

export function parseVoiceSettings(
  raw: string | undefined,
): VoiceSettings {
  if (!raw) return VOICE_DEFAULTS;
  try {
    const parsed = JSON.parse(raw) as Partial<VoiceSettings>;
    return {
      mode: parsed.mode === "tts" ? "tts" : "recorded",
      voiceA: typeof parsed.voiceA === "string" ? parsed.voiceA : "",
      voiceB: typeof parsed.voiceB === "string" ? parsed.voiceB : "",
      rate:
        typeof parsed.rate === "number" &&
        parsed.rate >= 0.5 &&
        parsed.rate <= 1.5
          ? parsed.rate
          : VOICE_DEFAULTS.rate,
    };
  } catch {
    return VOICE_DEFAULTS;
  }
}

export interface Player {
  playingId: string | null;
  play: (id: string, src: string, onEnded?: () => void) => void;
  /** Speaks Japanese text with the device voice picked for the role. */
  speak: (
    id: string,
    text: string,
    opts?: { role?: SpeakRole; onEnded?: () => void },
  ) => void;
  stop: () => void;
  /** Sets the playback speed (0.5–1.5) applied to current and future clips. */
  setRate: (rate: number) => void;
  /** Current audio source: pre-recorded clips or the device voices. */
  audioMode: AudioMode;
  /** Japanese voices on this device, best first (repo scoring). */
  voices: SpeechSynthesisVoice[];
  ttsOk: boolean;
  /** True when “Giọng máy” mode can actually speak on this device. */
  canTts: boolean;
}

export function usePlayer(config: VoiceSettings): Player {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rateRef = useRef(config.rate);
  const speakSeqRef = useRef(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() =>
    japaneseVoices(),
  );
  const configRef = useRef(config);
  configRef.current = config;

  // The shared speech rate lives in the voice settings (like the repo's
  // settings store): keep the player's rate in step with it, including a
  // clip that is already playing.
  useEffect(() => {
    rateRef.current = config.rate;
    if (audioRef.current) audioRef.current.playbackRate = config.rate;
  }, [config.rate]);

  useEffect(() => {
    setVoices(japaneseVoices());
    return onVoicesChanged(() => setVoices(japaneseVoices()));
  }, []);

  const stop = useCallback(() => {
    speakSeqRef.current++;
    stopSpeaking();
    const a = audioRef.current;
    if (a) {
      a.onended = null;
      a.pause();
    }
    setPlayingId(null);
  }, []);

  const play = useCallback(
    (id: string, src: string, onEnded?: () => void) => {
      if (!src) return;
      if (playingId === id) {
        stop();
        return;
      }
      speakSeqRef.current++;
      stopSpeaking();
      if (!audioRef.current) audioRef.current = new Audio();
      const a = audioRef.current;
      a.src = src;
      a.playbackRate = rateRef.current;
      a.onended = () => {
        setPlayingId(null);
        onEnded?.();
      };
      a.onerror = () => setPlayingId(null);
      setPlayingId(id);
      void a.play().catch(() => setPlayingId(null));
    },
    [playingId, stop],
  );

  const speak = useCallback(
    (
      id: string,
      text: string,
      opts?: { role?: SpeakRole; onEnded?: () => void },
    ) => {
      if (!text.trim() || !ttsSupported()) return;
      if (playingId === id) {
        stop();
        return;
      }
      const a = audioRef.current;
      if (a) {
        a.onended = null;
        a.pause();
      }
      const my = ++speakSeqRef.current;
      setPlayingId(id);
      const cfg = configRef.current;
      void speakJapanese(text, {
        role: opts?.role ?? "a",
        voiceA: cfg.voiceA,
        voiceB: cfg.voiceB,
        rate: rateRef.current,
      }).then(() => {
        // A newer speak/play (or a stop) owns the state now: stay silent.
        if (speakSeqRef.current !== my) return;
        setPlayingId((cur) => (cur === id ? null : cur));
        opts?.onEnded?.();
      });
    },
    [playingId, stop],
  );

  const setRate = useCallback((rate: number) => {
    rateRef.current = rate;
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, []);

  return {
    playingId,
    play,
    speak,
    stop,
    setRate,
    audioMode: config.mode,
    voices,
    ttsOk: ttsSupported(),
    canTts: config.mode === "tts" && ttsSupported() && voices.length > 0,
  };
}

export function PlayButton({
  id,
  src,
  player,
  label,
  small,
  text,
  role,
}: {
  id: string;
  src: string;
  player: Player;
  label: string;
  small?: boolean;
  /** Japanese text spoken instead of the clip in “Giọng máy” mode. */
  text?: string;
  role?: SpeakRole;
}) {
  const useTts = player.canTts && !!text;
  if (!src && !useTts) return null;
  const active = player.playingId === id;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        if (useTts) player.speak(id, text, { role });
        else player.play(id, src);
      }}
      className={`flex shrink-0 items-center justify-center rounded-full transition-colors ${
        small ? "h-9 w-9" : "h-11 w-11"
      } ${
        active
          ? "bg-[var(--accent)] text-[var(--on-accent)]"
          : "bg-[var(--space-surface-alt)] text-[var(--text)] hover:bg-[var(--border)]"
      }`}
    >
      {active ? (
        <Square className="h-4 w-4" fill="currentColor" />
      ) : (
        <Volume2 className={small ? "h-4 w-4" : "h-5 w-5"} />
      )}
    </button>
  );
}

/** Play button with a visible text label — used where listening is split
    into “listen to the word” vs “listen to the example sentence”. */
export function LabeledPlayButton({
  id,
  src,
  player,
  label,
  text,
  role,
}: {
  id: string;
  src: string;
  player: Player;
  label: string;
  /** Japanese text spoken instead of the clip in “Giọng máy” mode. */
  text?: string;
  role?: SpeakRole;
}) {
  const useTts = player.canTts && !!text;
  if (!src && !useTts) return null;
  const active = player.playingId === id;
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={(e) => {
        e.stopPropagation();
        if (useTts) player.speak(id, text, { role });
        else player.play(id, src);
      }}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        active
          ? "bg-[var(--accent)] text-[var(--on-accent)]"
          : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)] hover:bg-[var(--border)]"
      }`}
    >
      {active ? (
        <Square className="h-3.5 w-3.5" fill="currentColor" />
      ) : (
        <Volume2 className="h-3.5 w-3.5" />
      )}
      {label}
    </button>
  );
}

/* --------------------------- sticky function bars --------------------------- */

/** Top offset for the in-page function bars (ẩn chữ / ẩn nghĩa, thanh nghe
    hội thoại và đọc hiểu, thanh tiến độ flashcard): they stay pinned right
    under the unit's sticky nav while the learner scrolls a long page.
    review.tsx measures the nav and publishes its height as --unit-nav-h on
    the unit wrapper; 52px is the fallback for a single-row nav. */
export const stickyUnderNavStyle: CSSProperties = {
  top: "var(--unit-nav-h, 52px)",
};

/* --------------------------------- layout --------------------------------- */

export function HideToggle({
  hidden,
  onToggle,
  label,
}: {
  hidden: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={hidden}
      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        hidden
          ? "bg-[var(--accent)] text-[var(--on-accent)]"
          : "bg-[var(--surface)] text-[var(--text)] ring-1 ring-[var(--border)]"
      }`}
    >
      {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      {label}
    </button>
  );
}

/** Column-header row for the lesson tables (hidden on phones, where the
    columns stack into a single readable column instead). */
export function TableHead({
  cols,
  className,
}: {
  cols: string[];
  className: string;
}) {
  return (
    <div
      aria-hidden
      className={`hidden gap-3 border-b border-[var(--border)] bg-[var(--space-surface-alt)]/50 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dim)] md:grid ${className}`}
    >
      {cols.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
  );
}

export function FuriganaToggle({
  on,
  onToggle,
}: {
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="ml-auto flex items-center gap-2.5 py-0.5 pl-3">
      <span className="text-sm font-medium text-[var(--text)]">
        Furigana <span className="jp text-[var(--dim)]">ふりがな</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Bật hoặc tắt furigana (chữ kana nhỏ trên kanji)"
        onClick={onToggle}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          on
            ? "bg-[var(--accent)]"
            : "bg-[var(--space-surface-alt)] ring-1 ring-[var(--border)]"
        }`}
      >
        <span
          aria-hidden
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
            on ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
      <span
        className={`w-8 text-sm font-semibold ${
          on ? "text-[var(--text)]" : "text-[var(--dim)]"
        }`}
      >
        {on ? "Bật" : "Tắt"}
      </span>
    </div>
  );
}

/* ----------------------------- voice settings ---------------------------- */

const TEST_LINE = "こんにちは。日本語の勉強をがんばりましょう。";

/** Quick-set speech speeds — the repo SpeedControl's presets. */
const RATE_PRESETS = [0.7, 0.85, 1, 1.2];

function VoiceSelect({
  id,
  label,
  value,
  voices,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  voices: SpeechSynthesisVoice[];
  onChange: (voiceURI: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl bg-[var(--space-surface-alt)] px-3 py-2 text-sm font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
      >
        <option value="">Tự động (giọng tốt nhất)</option>
        {voices.map((v) => (
          <option key={v.voiceURI} value={v.voiceURI}>
            {friendlyVoiceName(v)}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * “Giọng đọc” panel: switch between the pre-recorded clips and the device
 * Japanese voices, picked with the scoring brought over from the learner's
 * nihon-go repo (best-scored voice for vai A, second-best for vai B — on
 * Edge normally Nanami then Keita). The learner can also pin a specific
 * voice per role, and set the one shared speech speed (slider + presets,
 * the repo's SpeedControl; default 0.9 like the repo's settings store).
 */
export function VoiceSettingsPanel({
  player,
  settings,
  onChange,
  idPrefix,
}: {
  player: Player;
  settings: VoiceSettings;
  onChange: (patch: Partial<VoiceSettings>) => void;
  idPrefix: string;
}) {
  const testId = `${idPrefix}-voice-test`;
  const testing = player.playingId === testId;
  const autoA = pickVoiceForRole(player.voices, "a", settings.voiceA);
  const autoB = pickVoiceForRole(player.voices, "b", settings.voiceB);

  return (
    <div className="rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)] sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-bold text-[var(--text)]">
          Giọng đọc <span className="jp text-[var(--dim)]">おんせい</span>
        </p>
        <div
          className="ml-auto flex flex-wrap gap-1.5"
          role="group"
          aria-label="Chọn nguồn âm thanh"
        >
          <button
            type="button"
            aria-pressed={settings.mode === "recorded"}
            onClick={() => onChange({ mode: "recorded" })}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
              settings.mode === "recorded"
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            File thu sẵn
          </button>
          <button
            type="button"
            aria-pressed={settings.mode === "tts"}
            onClick={() => onChange({ mode: "tts" })}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
              settings.mode === "tts"
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
            }`}
          >
            Giọng máy của bạn
          </button>
        </div>
      </div>

      {settings.mode === "recorded" ? (
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Đang nghe bằng các file thu sẵn của web. Chuyển sang “Giọng máy của
          bạn” để nghe bằng giọng tiếng Nhật trên máy bạn, chọn đúng cách của
          web Nihongo: giọng điểm cao nhất cho vai A, cao thứ hai cho vai B
          (trên Edge thường là Nanami và Keita).
        </p>
      ) : !player.ttsOk ? (
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Trình duyệt này không hỗ trợ giọng đọc máy. Bạn vẫn nghe được bằng
          “File thu sẵn”.
        </p>
      ) : player.voices.length === 0 ? (
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Máy của bạn chưa có giọng đọc tiếng Nhật nào. {voiceHelp()} Trong
          lúc chưa có giọng máy, web tự dùng file thu sẵn.
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            Máy của bạn có {player.voices.length} giọng tiếng Nhật. Tự động
            chọn đúng cách repo Nihongo: vai A → giọng chấm điểm cao nhất,
            vai B → giọng cao thứ hai: vai A →{" "}
            <strong className="text-[var(--text)]">
              {autoA ? friendlyVoiceName(autoA) : "—"}
            </strong>{" "}
            · vai B →{" "}
            <strong className="text-[var(--text)]">
              {autoB ? friendlyVoiceName(autoB) : "—"}
            </strong>
            . Mọi nút nghe trên web sẽ đọc bằng hai giọng này.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <VoiceSelect
              id={`${idPrefix}-voice-a`}
              label="Vai A · giọng nữ"
              value={settings.voiceA}
              voices={player.voices}
              onChange={(voiceA) => onChange({ voiceA })}
            />
            <VoiceSelect
              id={`${idPrefix}-voice-b`}
              label="Vai B · giọng nam"
              value={settings.voiceB}
              voices={player.voices}
              onChange={(voiceB) => onChange({ voiceB })}
            />
          </div>
          <button
            type="button"
            onClick={() =>
              testing
                ? player.stop()
                : player.speak(testId, TEST_LINE, { role: "a" })
            }
            className={`mt-3 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              testing
                ? "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)]"
                : "bg-[var(--accent)] text-[var(--on-accent)]"
            }`}
          >
            {testing ? (
              <Square className="h-4 w-4" fill="currentColor" />
            ) : (
              <Play className="h-4 w-4" fill="currentColor" />
            )}
            {testing ? "Dừng nghe thử" : "Nghe thử giọng vai A"}
          </button>
        </>
      )}

      {/* Tốc độ đọc dùng chung — thanh trượt + nút đặt nhanh giống
          SpeedControl của repo Nihongo; mặc định 0.90× như repo. */}
      <div className="mt-4 border-t border-[var(--border)] pt-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text)]">
            <Gauge className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            Tốc độ đọc:
            <span className="min-w-[3.25rem] rounded-lg bg-[var(--space-surface-alt)] px-2 py-0.5 text-center text-xs font-bold text-[var(--text)] ring-1 ring-[var(--border)]">
              {settings.rate.toFixed(2)}×
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-[var(--dim)]">
              0.5×
            </span>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.05}
              value={settings.rate}
              onChange={(e) => onChange({ rate: Number(e.target.value) })}
              aria-label="Điều chỉnh tốc độ đọc nhanh chậm"
              className="h-2 w-28 cursor-pointer accent-[var(--accent)] sm:w-36"
            />
            <span className="text-[11px] font-medium text-[var(--dim)]">
              1.5×
            </span>
          </span>
          <span className="flex items-center gap-1" role="group" aria-label="Đặt nhanh tốc độ đọc">
            {RATE_PRESETS.map((p) => {
              const active = Math.abs(settings.rate - p) < 0.02;
              return (
                <button
                  key={p}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ rate: p })}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "bg-[var(--space-surface-alt)] text-[var(--text)] ring-1 ring-[var(--border)] hover:bg-[var(--border)]"
                  }`}
                >
                  {p}×
                </button>
              );
            })}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
          Áp dụng cho mọi nút nghe trên web và được lưu lại. Mặc định 0.90×
          như web Nihongo — để 1.00× giọng máy sẽ đọc nhanh hơn nhịp đó.
        </p>
      </div>
    </div>
  );
}

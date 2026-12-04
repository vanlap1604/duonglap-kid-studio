// Northern Vietnamese female expressive lecture narration engine.
// Priority:
//   1. Browser/Edge "Microsoft HoaiMy Online (Natural)" (Northern Vietnamese female neural)
//   2. Desktop Go backend POST /api/tts (Northern Vietnamese female MP3 with local offline cache)
//   3. Any genuine local Vietnamese (vi-VN) voice (prefers female)
//   4. Strict guard: NEVER falls back to an English or foreign voice.

export interface SpeakCallbacks {
  onLoading?: () => void;
  onStart?: (voiceLabel: string) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

/**
 * Converts mathematical expressions, Vietnamese units, and symbols into
 * natural spoken Vietnamese so lecture narration sounds smooth and accurate.
 */
export function formatVietnameseMathForSpeech(raw: string): string {
  let text = raw
    // Strip decorative emojis and bullet icons
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, ' ')
    .replace(/[•·]/g, ', ');

  // Compound speed / area / volume units first
  text = text
    .replace(/km\/giờ/gi, 'ki-lô-mét trên giờ')
    .replace(/km\/h\b/gi, 'ki-lô-mét trên giờ')
    .replace(/m\/phút/gi, 'mét trên phút')
    .replace(/m\/giây/gi, 'mét trên giây')
    .replace(/m\/s\b/gi, 'mét trên giây')
    .replace(/km²/gi, 'ki-lô-mét vuông')
    .replace(/dm²/gi, 'đề-xi-mét vuông')
    .replace(/cm²/gi, 'xăng-ti-mét vuông')
    .replace(/mm²/gi, 'mi-li-mét vuông')
    .replace(/(?<![a-zA-Z])m²/gi, 'mét vuông')
    .replace(/dm³/gi, 'đề-xi-mét khối')
    .replace(/cm³/gi, 'xăng-ti-mét khối')
    .replace(/(?<![a-zA-Z])m³/gi, 'mét khối');

  // Metric units when following numbers
  text = text
    .replace(/(\d)\s*km\b/gi, '$1 ki-lô-mét')
    .replace(/(\d)\s*dm\b/gi, '$1 đề-xi-mét')
    .replace(/(\d)\s*cm\b/gi, '$1 xăng-ti-mét')
    .replace(/(\d)\s*mm\b/gi, '$1 mi-li-mét')
    .replace(/(\d)\s*kg\b/gi, '$1 ki-lô-gam')
    .replace(/(\d)\s*hg\b/gi, '$1 héc-tô-gam')
    .replace(/(\d)\s*dag\b/gi, '$1 đề-ca-gam')
    .replace(/(\d)\s*ha\b/gi, '$1 héc-ta')
    .replace(/(\d)\s*m\b(?![a-zà-ỹ])/gi, '$1 mét')
    .replace(/(\d)\s*g\b(?![a-zà-ỹ])/gi, '$1 gam')
    .replace(/(\d)\s*l\b(?![a-zà-ỹ])/gi, '$1 lít');

  // Fractions (e.g. 3/4 -> "3 phần 4")
  text = text.replace(/(\d+)\s*\/\s*(\d+)/g, '$1 phần $2');

  // Decimal comma (e.g. 3,14 -> "3 phẩy 14")
  text = text.replace(/(\d+),(\d+)/g, '$1 phẩy $2');

  // Operators & comparison symbols
  text = text
    .replace(/→|⇒/g, ', suy ra ')
    .replace(/≥/g, ' lớn hơn hoặc bằng ')
    .replace(/≤/g, ' bé hơn hoặc bằng ')
    .replace(/≠/g, ' khác ')
    .replace(/>/g, ' lớn hơn ')
    .replace(/</g, ' bé hơn ')
    .replace(/=/g, ' bằng ')
    .replace(/×/g, ' nhân ')
    .replace(/÷/g, ' chia ')
    .replace(/(\d)\s+:\s+(\d)/g, '$1 chia $2')
    .replace(/\+/g, ' cộng ')
    .replace(/(\d)\s*[−–-]\s*(\d)/g, '$1 trừ $2')
    .replace(/%/g, ' phần trăm')
    .replace(/π/g, 'pi');

  // Clean whitespace and ensure gentle sentence punctuation
  return text
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim();
}

function scoreVietnameseVoice(v: SpeechSynthesisVoice): number {
  const lang = (v.lang || '').toLowerCase();
  const name = (v.name || '').toLowerCase();
  const isVi = lang.startsWith('vi') || name.includes('vietnam') || name.includes('tiếng việt');
  if (!isVi) return -1;

  let score = 20;
  if (name.includes('hoaimy') || name.includes('hoài my')) score += 80; // Northern female neural
  if (name.includes('natural') || name.includes('online')) score += 20;
  if (name.includes('google')) score += 45; // Northern female
  if (name.includes('linh') || name.includes('mai') || name.includes('lan') || name.includes('female') || name.includes('nữ')) {
    score += 30;
  }
  if (name.includes('namminh') || name.includes('nam minh') || name.includes('male')) {
    score -= 15;
  }
  return score;
}

async function waitForVoices(timeoutMs = 500): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const immediate = window.speechSynthesis.getVoices();
  if (immediate.length > 0) return immediate;

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.onvoiceschanged = finish;
    window.setTimeout(finish, timeoutMs);
  });
}

async function pickBestVietnameseVoice(): Promise<{
  voice: SpeechSynthesisVoice;
  score: number;
} | null> {
  const voices = await waitForVoices();
  let best: { voice: SpeechSynthesisVoice; score: number } | null = null;
  for (const v of voices) {
    const s = scoreVietnameseVoice(v);
    if (s > 0 && (!best || s > best.score)) {
      best = { voice: v, score: s };
    }
  }
  return best;
}

export class VietnameseLectureSpeaker {
  private audio: HTMLAudioElement | null = null;
  private audioUrl: string | null = null;
  private abortCtrl: AbortController | null = null;
  private sessionSeq = 0;

  stop(): void {
    this.sessionSeq += 1;
    if (this.abortCtrl) {
      this.abortCtrl.abort();
      this.abortCtrl = null;
    }
    if (this.audio) {
      this.audio.pause();
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.src = '';
      this.audio = null;
    }
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async speak(rawText: string, callbacks: SpeakCallbacks = {}): Promise<void> {
    this.stop();
    const mySeq = this.sessionSeq;
    const spokenText = formatVietnameseMathForSpeech(rawText);
    if (!spokenText) {
      callbacks.onEnd?.();
      return;
    }

    callbacks.onLoading?.();

    // 1. If Edge's Microsoft HoaiMy Online (Natural) is natively available, use it!
    const browserBest = await pickBestVietnameseVoice();
    if (mySeq !== this.sessionSeq) return;
    if (browserBest && browserBest.score >= 100) {
      this.speakWithBrowserVoice(spokenText, browserBest.voice, mySeq, callbacks);
      return;
    }

    // 2. Primary for Windows .exe: Go backend Northern Vietnamese female TTS (with local offline cache)
    const ac = new AbortController();
    this.abortCtrl = ac;
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText }),
        signal: ac.signal,
      });
      if (mySeq !== this.sessionSeq) return;

      if (res.ok && res.headers.get('content-type')?.includes('audio')) {
        const blob = await res.blob();
        if (mySeq !== this.sessionSeq) return;

        const url = URL.createObjectURL(blob);
        this.audioUrl = url;
        const audio = new Audio(url);
        audio.playbackRate = 0.96;
        if ('preservesPitch' in audio) {
          audio.preservesPitch = true;
        }
        this.audio = audio;

        audio.onended = () => {
          if (mySeq === this.sessionSeq) {
            this.stop();
            callbacks.onEnd?.();
          }
        };
        audio.onerror = () => {
          if (mySeq === this.sessionSeq) {
            this.stop();
            callbacks.onError?.('Không thể phát âm thanh bài giảng. Vui lòng thử lại nhé!');
          }
        };

        await audio.play();
        if (mySeq !== this.sessionSeq) return;
        callbacks.onStart?.('Giọng nữ miền Bắc');
        return;
      }
    } catch {
      if (mySeq !== this.sessionSeq) return;
      // Offline or running without Go backend — try genuine local Vietnamese voice next
    } finally {
      if (this.abortCtrl === ac) {
        this.abortCtrl = null;
      }
    }

    // 3. Fallback ONLY to a genuine Vietnamese voice installed on the device (NEVER English!)
    if (browserBest) {
      this.speakWithBrowserVoice(spokenText, browserBest.voice, mySeq, callbacks);
      return;
    }

    // 4. Honest Vietnamese notice instead of gibberish English speech
    callbacks.onError?.(
      'Chưa tải được giọng đọc nữ miền Bắc vì máy chưa kết nối Internet (và Windows chưa cài sẵn gói giọng Tiếng Việt). Hãy kết nối mạng 1 lần để nghe và lưu sẵn bài giảng vào phần mềm nhé!',
    );
  }

  private speakWithBrowserVoice(
    text: string,
    voice: SpeechSynthesisVoice,
    mySeq: number,
    callbacks: SpeakCallbacks,
  ): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      callbacks.onError?.('Trình duyệt hiện tại không hỗ trợ phát giọng nói.');
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.voice = voice;
    utter.lang = 'vi-VN';
    utter.rate = 0.93;
    utter.pitch = 1.03;

    utter.onstart = () => {
      if (mySeq === this.sessionSeq) {
        callbacks.onStart?.(
          voice.name.toLowerCase().includes('hoaimy') ? 'Cô Hoài My (Nữ miền Bắc)' : 'Giọng Tiếng Việt',
        );
      }
    };
    utter.onend = () => {
      if (mySeq === this.sessionSeq) {
        callbacks.onEnd?.();
      }
    };
    utter.onerror = () => {
      if (mySeq === this.sessionSeq) {
        callbacks.onEnd?.();
      }
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    // Some WebView implementations don't fire onstart immediately
    callbacks.onStart?.(
      voice.name.toLowerCase().includes('hoaimy') ? 'Cô Hoài My (Nữ miền Bắc)' : 'Giọng Tiếng Việt',
    );
  }
}

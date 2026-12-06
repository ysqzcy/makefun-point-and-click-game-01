// Sound: every effect is synthesised with WebAudio, so the game ships no
// audio files. A soft blip for a look, a chime for a pickup, a low click
// for a lock, a pour, and a warm swell when the lamp lights.

let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === 'suspended') void audioContext.resume();
  return audioContext;
}

function playTone(frequency, durationMs, type, gainValue, delayMs = 0) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delayMs / 1000;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationMs / 1000);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + durationMs / 1000 + 0.05);
}

export function playSound(kind) {
  try {
    switch (kind) {
      case 'talk':
        playTone(520, 90, 'sine', 0.08);
        playTone(660, 90, 'sine', 0.06, 90);
        break;
      case 'take':
        playTone(880, 110, 'triangle', 0.1);
        playTone(1170, 140, 'triangle', 0.08, 100);
        break;
      case 'look':
        playTone(440, 70, 'sine', 0.05);
        break;
      case 'unlock':
        playTone(300, 80, 'square', 0.06);
        playTone(520, 120, 'square', 0.06, 90);
        break;
      case 'pour':
        playTone(240, 320, 'sawtooth', 0.03);
        playTone(180, 320, 'sawtooth', 0.03, 160);
        break;
      case 'light':
        playTone(392, 200, 'sine', 0.1);
        playTone(523, 240, 'sine', 0.1, 160);
        playTone(784, 420, 'sine', 0.1, 320);
        break;
      case 'wrong':
        playTone(220, 140, 'sine', 0.06);
        break;
      case 'walk':
        playTone(180, 50, 'sine', 0.025);
        break;
      default:
        break;
    }
  } catch {
    // Sound is garnish: a browser that refuses audio never blocks the game.
  }
}

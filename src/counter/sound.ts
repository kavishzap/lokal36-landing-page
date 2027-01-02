/** Short sounds made in the browser, no files. Off until the visitor turns them on. */
const KEY = 'lokal360-sound'
let audio: AudioContext | null = null
let on = false

const start = () => {
  audio ??= new AudioContext()
  void audio.resume()
}
try {
  on = localStorage.getItem(KEY) === 'on'
} catch {
  // Storage can be blocked. Sound then starts off on every page.
}
// Browsers allow sound only after the first touch or key.
if (on) for (const type of ['pointerdown', 'keydown']) addEventListener(type, start, { once: true, capture: true })

const SPEAKER =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9H7L13 4V20L7 15H3Z" fill="currentColor"/><path class="waves" d="M16 9Q18.500 12 16 15M18.500 6Q23 12 18.500 18" /><path class="cross" d="M16.500 9L22 15M22 9L16.500 15"/></svg>'

/** Makes every [data-sound] button in root turn sound on and off. One with data-sound="text" also shows the words. */
export function soundButtons(root: HTMLElement, turnOn: string, turnOff: string) {
  const buttons = [...root.querySelectorAll<HTMLElement>('[data-sound]')]
  const show = () =>
    buttons.forEach((b) => {
      const words = on ? turnOff : turnOn
      b.innerHTML = SPEAKER + (b.dataset.sound === 'text' ? `<span>${words}</span>` : '')
      b.setAttribute('aria-label', words)
      b.title = words
      b.classList.toggle('on', on)
    })
  for (const b of buttons)
    b.onclick = () => {
      on = !on
      try {
        localStorage.setItem(KEY, on ? 'on' : 'off')
      } catch {
        // Not saved, it still works on this page.
      }
      if (on) {
        start()
        play('bell')
      }
      show()
    }
  show()
}

function noise(ctx: AudioContext, start: number, length: number, frequency: number, volume: number, q = 1) {
  const size = Math.floor(ctx.sampleRate * length)
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 2
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  source.buffer = buffer
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  filter.Q.value = q
  gain.gain.value = volume
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start(start)
}

function tone(ctx: AudioContext, start: number, length: number, frequency: number, volume: number, end?: number) {
  const source = ctx.createOscillator()
  const gain = ctx.createGain()
  source.frequency.setValueAtTime(frequency, start)
  if (end) source.frequency.exponentialRampToValueAtTime(end, start + length)
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  source.connect(gain).connect(ctx.destination)
  source.start(start)
  source.stop(start + length)
}

export function play(name: 'print' | 'stamp' | 'bell' | 'tear' | 'drawer' | 'write' | 'clip' | 'take' | 'put' | 'slide' | 'paper' | 'key') {
  if (!on || !audio) return
  const ctx = audio
  const now = ctx.currentTime + 0.01
  if (name === 'print') for (let i = 0; i < 9; i++) noise(ctx, now + i * 0.042, 0.035, 2600, 0.35, 3)
  if (name === 'tear') for (let i = 0; i < 12; i++) noise(ctx, now + i * 0.017, 0.03, 3200 + i * 130, 0.3, 1.5)
  if (name === 'bell') [2093, 4190, 5580].forEach((f, i) => tone(ctx, now, 1.3 - i * 0.35, f, 0.16 / (i + 1)))
  if (name === 'write') noise(ctx, now, 0.3, 3800, 0.09, 0.8)
  if (name === 'key') tone(ctx, now, 0.07, 1250, 0.1)
  if (name === 'paper') noise(ctx, now, 0.16, 2400, 0.22, 0.7)
  if (name === 'slide') noise(ctx, now, 0.38, 520, 0.4, 0.8)
  if (name === 'clip') {
    // a card snaps into its metal clip
    noise(ctx, now, 0.03, 4200, 0.4, 2)
    tone(ctx, now + 0.05, 0.05, 1900, 0.12, 1300)
    noise(ctx, now + 0.05, 0.05, 1500, 0.3)
  }
  if (name === 'take') {
    tone(ctx, now, 0.1, 210, 0.3, 320)
    noise(ctx, now, 0.05, 1100, 0.25)
  }
  if (name === 'put') {
    tone(ctx, now, 0.12, 190, 0.4, 85)
    noise(ctx, now, 0.05, 600, 0.3)
  }
  if (name === 'stamp') {
    tone(ctx, now, 0.16, 150, 0.7, 48)
    noise(ctx, now, 0.06, 700, 0.5)
  }
  if (name === 'drawer') {
    noise(ctx, now, 0.22, 420, 0.6)
    tone(ctx, now + 0.16, 0.12, 110, 0.4, 70)
    ;[3100, 3900, 3500].forEach((f, i) => tone(ctx, now + 0.2 + i * 0.05, 0.16, f, 0.06))
  }
}

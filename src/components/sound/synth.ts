// Key sounds made on the fly with Web Audio, so there are no sound files to
// download. Silent unless sound is switched on.
import { soundOn } from './store';

let ctx: AudioContext | undefined;

const audio = () => (ctx ??= new AudioContext());

/** A mechanical key: a filtered click on top of a short low thump. */
export function thock(pitch = 1) {
  if (!soundOn()) return;
  const ac = audio();
  const t = ac.currentTime;

  const len = Math.floor(ac.sampleRate * 0.035);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 4;
  const click = new AudioBufferSourceNode(ac, { buffer });
  const band = new BiquadFilterNode(ac, { type: 'bandpass', frequency: 2600 * pitch, Q: 0.8 });
  click.connect(band).connect(new GainNode(ac, { gain: 0.4 })).connect(ac.destination);

  const body = new OscillatorNode(ac, { type: 'sine', frequency: 210 * pitch });
  body.frequency.exponentialRampToValueAtTime(70 * pitch, t + 0.06);
  const fade = new GainNode(ac, { gain: 0.45 });
  fade.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  body.connect(fade).connect(ac.destination);

  click.start(t);
  body.start(t);
  body.stop(t + 0.09);
}

/** A checkout-scanner beep. */
export function beep(freq = 1760, ms = 110) {
  if (!soundOn()) return;
  const ac = audio();
  const t = ac.currentTime;
  const tone = new OscillatorNode(ac, { type: 'square', frequency: freq });
  const gain = new GainNode(ac, { gain: 0.06 });
  gain.gain.setValueAtTime(0.06, t + ms / 1000 - 0.01);
  gain.gain.linearRampToValueAtTime(0, t + ms / 1000);
  tone.connect(gain).connect(ac.destination);
  tone.start(t);
  tone.stop(t + ms / 1000);
}

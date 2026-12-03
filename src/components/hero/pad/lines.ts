// What the keypad's screen says. Plain data, shared by Pad.astro (which puts
// each key's line on the key) and pad.ts.
import type { Project } from '../../../data/projects';

export const HELLO = 'Hi. Press a key.';
export const K_LINE = 'K… now press 3.';
export const THREE_LINE = "3? That one's a secret.";
export const NEXT_LINE = 'Something new is cooking. No peeking.';
export const PARTY_LINE = 'K3! Party mode on.';
export const JUMP_HINT = 'Press again to jump there.';
export const LIGHTS = { dark: 'Lights off. Night shift.', light: 'Lights on. Morning!' };
export const SOUND_LINES = { on: 'Sound on. Click clack.', off: 'Sound off. Shh.' };

export const STUDIO_QUIPS = [
  'We answer our own email.',
  'All keys reserved.',
  'Built with stubbornness.',
  'Turn the sound on. Trust us.',
  'Psst: there is a secret word.',
];

export const appLine = (p: Project) => `${p.name}. ${p.tagline} ${p.status.label}. ${JUMP_HINT}`;

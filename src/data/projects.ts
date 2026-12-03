export type ProjectId = 'phonecando' | 'tarf' | 'cloudbird';

export interface Project {
  id: ProjectId;
  name: string;
  url: string;
  domain: string;
  /** The app's own brand colour and the text colour that reads on it. Used only inside its module and keys. */
  brand: { color: string; on: string };
  status: { label: string; live: boolean };
  tagline: string;
  blurb: string;
  points: string[];
  runs: string[];
  price?: string;
  cta: string;
  /** Lines the hero keypad's screen can show when you hit the space bar. */
  quips: string[];
}

export const projects: Project[] = [
  {
    id: 'phonecando',
    name: 'PhoneCanDo',
    url: 'https://phonecando.app',
    domain: 'phonecando.app',
    brand: { color: '#f02038', on: '#ffffff' },
    status: { label: 'Live · v1.2.1', live: true },
    tagline: 'AI that can use your phone.',
    blurb:
      'Real AI agents on your Android, one or a whole crew. They read the screen, tap through apps and work in a full Linux terminal. No PC, no cloud relay: your keys and your data stay on the phone.',
    points: [
      '13 coding agents, from Claude Code to Gemini CLI',
      'A sandboxed Linux machine for every agent, no root',
      'Local models on the phone with llama.cpp',
      'Schedules that work all night with the screen off',
      'Phone control ships locked behind your fingerprint',
    ],
    runs: ['Android 12+'],
    price: 'Free',
    cta: 'Get PhoneCanDo',
    quips: ['I can use your phone!', 'tap tap tap', 'screen off, still working', 'just ask, phonecando'],
  },
  {
    id: 'tarf',
    name: 'Tarf',
    url: 'https://tarf.app',
    domain: 'tarf.app',
    brand: { color: '#fdc50d', on: '#2b1a00' },
    status: { label: 'Early access', live: false },
    tagline: 'Track and Revoke Files.',
    blurb:
      'Share a file and it is usually gone for good. Tarf seals your images into encrypted .tarf files, shows you where they travel, and lets you take them back whenever you like.',
    points: [
      'Sealed with encryption on your device',
      'See who shared it with whom, and when',
      'Revoke one person, one branch or everyone, instantly',
      'View limits, one-time links and device locks',
      'Images today, more file types next',
    ],
    runs: ['Android', 'Web'],
    price: 'Free plan',
    cta: 'Visit Tarf',
    quips: ['revoked!', 'I know where that file went', 'tracked ✓', 'one view only'],
  },
  {
    id: 'cloudbird',
    name: 'Cloudbird',
    url: 'https://cloudbird.app',
    domain: 'cloudbird.app',
    brand: { color: '#9333ea', on: '#ffffff' },
    status: { label: 'Early access', live: false },
    tagline: 'The open, hybrid cloud.',
    blurb:
      'The cloud was never meant to be owned by the few. Cloudbird runs your apps on your own laptop or spare PC, even without a public IP, or on servers you rent from other people. All from one browser tab.',
    points: [
      'Virtual machines in seconds, 15+ operating systems',
      'A terminal in your browser, with an AI helper',
      'One-click databases and services',
      'Deploy straight from GitHub',
      'Rent out your idle hardware and earn',
    ],
    runs: ['Web', 'Windows', 'macOS', 'Linux'],
    cta: 'Visit Cloudbird',
    quips: ['tweet… I mean, deploy', 'flying on your hardware', 'no landlord clouds', 'up, up and away'],
  },
];

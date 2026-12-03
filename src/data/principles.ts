export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: 'Your device first',
    body: 'The work happens on hardware you hold. PhoneCanDo runs its agents on the phone, Tarf seals files on your device, and Cloudbird hosts on your own machine.',
  },
  {
    title: 'You hold the keys',
    body: 'Your keys, your data, your rules. We build so that you can take things back: a revoked file, a switched-off agent, a server you can unplug.',
  },
  {
    title: 'Fun is a feature',
    body: 'Serious tools can still make you grin, so we hide a little joy in the details. Go on, press a few keys up top, or try typing a secret word.',
  },
];

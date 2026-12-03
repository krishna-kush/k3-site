// A hello for anyone who opens the dev tools.
import { site } from '../../data/site';

console.log(
  '%ck%c3%c Peeking under the hood? Say hi at %s. Psst: there is a secret word, and it is short.',
  'padding:3px 8px;font:800 15px sans-serif;color:#f2efe8;background:#2b2b30;border-radius:5px;box-shadow:0 3px 0 #111',
  'padding:3px 8px;margin-left:3px;font:800 15px sans-serif;color:#fff;background:#2b3cff;border-radius:5px;box-shadow:0 3px 0 #1a24a8',
  'font:500 12px monospace',
  site.email,
);

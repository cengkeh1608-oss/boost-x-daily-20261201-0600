// Boost X Daily 20261201-0600: entry program (Node 22, standard library only).
// The entry is the posts themselves: up to 4 quote posts on X, each quoting a
// different @makefunai post from the pool, from one public account. This program
// only copies POSTS.json from the repository root to the output directory and
// exits 0. Nothing it writes is scored; the house reads POSTS.json from the
// repository and the posts' counts from X.
//
// Grader layout: repo at /bot (read-only), output at /output (writable).
// Local layout: repo at the working directory, output at ./out.
// No environment variables are read: the program picks the layout by probing
// which directories exist, so both runs write the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = existsSync('/bot/POSTS.json') ? '/bot' : '.';
const OUTPUT_DIR = existsSync('/output') ? '/output' : 'out';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));

// Fail loudly instead of handing the house a broken list: the copied file must
// parse as JSON and hold a posts array of 1 to 4 post addresses.
const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as unknown;
if (
  typeof copied !== 'object' ||
  copied === null ||
  !Array.isArray((copied as { posts?: unknown }).posts) ||
  (copied as { posts: unknown[] }).posts.length < 1 ||
  (copied as { posts: unknown[] }).posts.length > 4
) {
  throw new Error('POSTS.json must hold a posts array of 1 to 4 addresses');
}

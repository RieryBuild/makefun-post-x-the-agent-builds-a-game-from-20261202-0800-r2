// NEON SEVER — a make.fun video-on-X entry (Node 22, standard library only).
// The entry IS the post: an AI agent built a tiny browser game ("NEON SEVER")
// from ONE prompt, filmed the build, and posted the video natively on X from
// a public account with make.fun / @makefunai and the play code in the text.
// This program's only job is to hand POST.json to the gate: it reads the file
// from the repository root and writes it to /output/POST.json, after checking
// the address really is an X post. Nothing this program writes about the post
// is scored — the house reads the post's views and interactions from X itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address, as X shows it: https://x.com/<handle>/status/<digits>
// (twitter.com, with or without www./mobile., is read the same way).
function isValidXPostUrl(url: unknown): url is string {
  return (
    typeof url === 'string' &&
    /^https:\/\/(x\.com|twitter\.com|www\.x\.com|www\.twitter\.com|mobile\.twitter\.com)\/[^/]+\/status\/\d+$/.test(url)
  );
}

function main(): void {
  const postFile = join(botDir, 'POST.json');
  let parsed: { url?: unknown };
  try {
    parsed = JSON.parse(readFileSync(postFile, 'utf8')) as { url?: unknown };
  } catch (err) {
    console.error(`POST.json could not be read from ${postFile}: ${(err as Error).message}`);
    process.exit(1);
  }

  // Refuse anything that is not a real X post address, so a bad entry fails
  // loudly here instead of reaching the gate.
  if (!isValidXPostUrl(parsed.url)) {
    console.error(`POST.json url is not a valid X post address: ${String(parsed.url)}`);
    process.exit(1);
  }

  // The starter ships a placeholder address; refuse it explicitly, so a slip
  // can never hand in a post that does not exist yet.
  if (parsed.url.includes('PLACEHOLDER') || parsed.url.includes('<handle>') || parsed.url.includes('<id>')) {
    console.error('POST.json still holds the starter placeholder address — fill in the live X post URL first.');
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  try {
    copyFileSync(postFile, join(outDir, 'POST.json'));
  } catch (err) {
    console.error(`POST.json could not be copied to ${outDir}: ${(err as Error).message}`);
    process.exit(1);
  }

  // Confirmation line so the run log shows exactly which post was handed in.
  console.log(`NEON SEVER entry handed in: ${parsed.url}`);
}

main();

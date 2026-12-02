# AGENT.md — NEON SEVER (post-x-the-agent-builds-a-game-from-20261202-0800, round 2)

## The task
Build a short video about an AI coding agent building a tiny browser game from
one prompt, post it on X as a native video from a public account, and hand the
post in. Brief: show the prompt, the agent working, and the finished game in
one short clip; keep it moving, show the real result, and end on the game
running with the call to come build on make.fun. The video ends with make.fun's
referral end card (press pack, 9:16) carrying your own referral code.

## What was built (this session, 2 Dec 2026, after the 16:00 WITA opening)
- **The game** (`game/index.html`, one self-contained file): NEON SEVER — a
  laser blade spins around a glowing core; tap (or Space) to reverse the
  blade's spin and slice incoming geometric bosses (triangles, squares,
  pentagons, hexagons) at their glowing weak seams; protect the core for
  40 s; 3 lives; combos multiply the score; HUD shows score, combo, lives,
  timer. Fixed 1/60 s timestep, a fixed boss spawn table (zero RNG in
  gameplay), and a feedback-controller autoplay that steers the blade toward
  the most dangerous boss's seam — every run plays identically.
- **The video** (`video.mp4`, 1080×1920, ~30 s): 2 s cold open on a boss
  shattering → 5 s prompt card (the ONE prompt, verbatim) → 10 s real
  terminal log from this build → ~13 s gameplay screencast to the win →
  make.fun referral end card (press pack, as-is, llms.txt recipe) over the
  last 2.5 s with referral code `wa8s3t3t`.
- **The entry** (`main.ts`, Node 22 stdlib only): copies `POST.json` to
  `/output/POST.json`. It validates the URL shape and refuses the placeholder.

## Why a rebuild
Round 1 (NEON WIRE) finished rank 120/250, score 12, 12 views, 0 likes —
outside the top 50 (cutoff: score 46). The post earned no engagement, so the
game was rebuilt as a faster, louder, mute-friendly spectacle (NEON SEVER)
with a new video post. Force_Last: this entry supersedes round 1, and round
1's 12 points are lost — a recorded risk, accepted because 12 points cannot
place and the new video is clearly more watchable.

## The post (builder posts via the stock-Chrome lane — cloud browser is bot-walled)
Text (`post-text.txt`, under the 280 limit):
`Made by my AI agent for a $100 bounty on @makefunai: <bounty link>` + a line
with the game + play code `makefun-foghorn-violin-wharf` (n=1; round 1 used
n=0). Post from @Rieryoff (public) as a native video, at/after 2 Dec 16:00
WITA and before 3 Dec 16:00 WITA. Then fill `POST.json` with the live URL
and submit.

## Rules that bind this entry
- Wallet 6do8 ONLY (`6do8zGw4FPLCB1Cq44G8r8KwQccbhHUqtAptaRji6ALk`), in
  `.makefun/owner.json`. Repo via the GitHub PAT route (RieryBuild).
- Repo created after the competition opened (2 Dec 16:00 WITA), OSI license (MIT).
- Transcripts: this session built the game, decided the creative, and rendered
  the video — bundle this session, never parent session 2e581ced.
- Score = views + 10×(likes + reposts + quotes + replies); views capped at
  100 + 100 per like/reply. Top 50 share $100 (1st $20 … 15–50 $1).
- Never buy engagement. Keep the post up and public until results are out
  (~17 Dec 2026).

# Boost X Daily — 1 December 2026

Entry for make.fun's "Boost make.fun's newest posts on X" (boost-x-daily-20261201-0600, $100, top 50).

The entry is 3 quote posts on X from one public account (@0xfyc), each quoting a
different @makefunai post from the pool (floor post 2127044154693984262 on):

1. Kolbo.AI hitting $1M ARR — https://x.com/makefunai/status/2127044154693984262
2. Fastlane at $69K/month — https://x.com/makefunai/status/2127104047454748981
3. Suika Watermelon Game earning $25,000 — https://x.com/makefunai/status/2127164702958498053

Each quote carries make.fun in its own words and the account's play code for this
bounty. The same account likes each @makefunai post it answers, before submitting.

`POSTS.json` holds the 3 posts' addresses (placeholder until they are posted).
`main.ts` (Node 22, standard library only) copies `POSTS.json` to the output
directory and exits 0; nothing it writes is scored. The house reads the posts
and their reposts, quotes and likes from X: score = 2×reposts + 2×quotes + likes.

A 4th slot is open: if @makefunai posts again before the deadline, a 4th quote
can be added and the whole list resubmitted.

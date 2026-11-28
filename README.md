# The World in One Page — 28 November 2026

[![News Image 28](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/dian566/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/dian566/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of **Saturday, 28 November 2026**,
built for the [News Image 28](https://make.fun/bounty/news-image-20261128)
bounty on make.fun.

## The image

`entry.png` is a newspaper front page, 1024 by 1024 pixels: a masthead naming
the day, six stories across regions and beats, and an "also today" strip.
Every story was first reported on 28 November 2026.

- **Disaster** — Blast at a mining-explosives depot beside a middle school in
  Kunar, Afghanistan: 7 students killed, about 99 hurt.
- **War** — Russia says it downed 1,246 Ukrainian drones overnight, a record
  claim; Kyiv offers a Black Sea ceasefire.
- **Conflict** — Saudi defences intercept a Houthi cruise missile aimed at
  Riyadh, the third attack in 72 hours.
- **Politics** — Labor loses the Victoria state election after 12 years;
  Liberal Jess Wilson to be the state's first elected woman premier.
- **Vote** — Taiwan holds local elections and a nuclear-power referendum as
  China sends 33 warplanes and 8 warships around the island.
- **Aid** — An Israeli strike kills two Médecins Sans Frontières staff outside
  a Gaza City clinic; 17 MSF staff now dead in Gaza.

Also today: Spain votes Sunday in a snap election; Germany passes a record
€556bn budget; Kenya cult leader guilty of 123 deaths; Peru army helicopter
crash kills 8; Uganda begins Africa's first mRNA Ebola vaccine trial.

Sources: AP · Reuters · AFP.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), after checking the file
is a whole PNG of the size the bounty allows. It makes no network requests,
so two runs write byte-identical output.

## Verification

The entrypoint takes no arguments and needs no network: run it twice
into two different output directories and the two files it writes are
byte-identical. The poster is a fixed 1024 by 1024 PNG under one
mebibyte, so the only work the program does is copy it into place after
checking its header, its dimensions and its trailing chunk.

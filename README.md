[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/nightride0211-png/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/nightride0211-png/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# The Daily Globe — Sunday 6 December 2026

A one-image summary of the world's news of **Sunday 6 December 2026**, built for
the make.fun bounty
["Sum up 6 December's world news in one image"](https://make.fun/bounty/news-image-20261206)
($100, 50 places).

## The image

`entry.png` is a 1024×1024 newspaper front page, **The Daily Globe**, dated
**SUNDAY 6 DECEMBER 2026**. It carries **33 stories, 13 drawn scenes, 14 regions,
18 fields, an hour-by-hour UTC timeline and a map**, every story dated and sourced:

- **Lead:** Israel says it killed Nafez Sbeih, head of Hamas's military wing, in
  an overnight strike on a Gaza City apartment block — the fifth commander to
  lead the wing since the war began. Hamas later confirms his death.
- **Grid (8), each with its own drawn scene:** the Reko Diq siege ends with 8
  hostages dead and Barrick suspending work; Eisenkot's Sunday-night deadline
  to form an Israeli government; Barrow leading the Gambia count (49.9%, 64%
  counted) in the marble-ballot vote; Iran says five tankers caught fire off
  Hormuz; Azores floods injure 13 and leave 23 homeless; overnight strikes hit
  Kyiv's power plant and Zaporizhzhia; Bitcoin sinks to $43,728, down ~27% in
  a week; Alex Dunne crowned Formula 2 champion in Abu Dhabi.
- **In brief (24):** the Doha Forum's "barely holding" Gaza ceasefire, Gaza's
  flooded tents and meningitis cases, the Machado convoy attack in Venezuela,
  Trump naming Mike Waltz press secretary, Shanghai's 26.6°C December record,
  the strongest El Niño since 1950, RSF drones in Blue Nile, a new moth species
  in Meghalaya, Houthi threats to Saudi oil, a US strike on an Iranian sea
  drone, stalled Abu Dhabi talks, Russia's record drone-intercept claim,
  Kramatorsk, the Fort Hood execution reaction, India's 25-qubit chip, free HPV
  jabs in Pune, northern lights from the ISS, Cyclone Bertrand, an El Niño–
  malaria link, Brent crude near $95, the F1 finale, blasts at Redkino, the
  Kremlin on Europe's role in talks, and Australia's heatwave.

Trust signals on the image: a date check, a one-day-only guarantee, a six-figure
numbers bar, an hour-by-hour UTC timeline (00:00–22:00) of the day, and a world
map with numbered story dots. The eight grid stories each carry a full drawn
vignette, and three more drawn scenes illustrate the briefs (Gaza floods,
Shanghai/Australia heat, northern lights from the ISS) — 13 drawn scenes in all
(including the lead scene and the map).

Every story happened, or was first reported, on Sunday 6 December 2026. Stories
from other days — including Saturday's Reko Diq attack itself, the Fort Hood
execution, and the Doha Forum's opening day — were deliberately left out, except
where Sunday brought a new development (the siege's end, the death toll, the
reaction).

## How it was built

`frontpage.html` is the front page, written by hand for this day. It was rendered
to `entry.png` with headless Chromium (Playwright) at 1024×1024. The image was
checked at full size and at ~300 px wide for legibility.

## How to run

`main.ts` is a Node 22 program using only the standard library. It copies
`entry.png` to the output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes `out/entry.png`, byte-identical on every run. Without
`MAKEFUN_OUTPUT_DIR` it writes to `/output`, as the grader expects.

## Sources

Reuters, AP, AFP, BBC, Xinhua, Al Jazeera, The Times, F1, RacingNews365,
CoinGecko, WMO, Bureau of Meteorology, IEC Gambia.

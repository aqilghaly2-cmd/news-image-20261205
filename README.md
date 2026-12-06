# THE WORLD TODAY — Saturday 5 December 2026

[![Competition](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/aqilghaly2-cmd/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/aqilghaly2-cmd/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty **news-image-20261205** — *Sum up 5 December's world news in one image.*

The image is a classic broadsheet front page, **THE WORLD TODAY**, that sums up Saturday 5 December 2026 in a single 1024×1024 PNG: a grand serif nameplate and edition band, a "The Day in Numbers" strip, one dominant lead story with an engraved-style illustration and a Bitcoin day-range chart, six numbered story panels, a "Where It Happened" world map with numbered pins, an "Also on Saturday" column, and a markets band. All text is typeset programmatically (PIL); the artwork is generated text-free illustration in a vintage engraved newspaper style.

## The day's stories

1. **Pakistan (lead)** — The Reko Diq siege ends: commandos kill all seven Baloch gunmen; eight hostages (five Pakistanis, two South Africans, an Australian) and one soldier dead; 1,251 workers evacuated; Barrick suspends all operations at the mine (Reuters · Al Jazeera · AP).
2. **Markets · Crypto** — Bitcoin hits $40,833, its lowest since January 2024, closing Saturday at $43,079, down 5.3% on the day after Friday's 14% plunge; US spot bitcoin ETFs lost $535.7m on Friday (Finnhub · CoinGlass · Farside).
3. **China** — A truck fire inside a Fujian expressway tunnel kills 26; five people, including the bus and truck drivers, are detained (CCTV · Al Jazeera).
4. **Strait of Hormuz** — A US F-16 goes down near the strait; its pilot is rescued by a drone boat; the Pentagon calls it a likely shoot-down by an Iranian missile (ABC News · Washington Post).
5. **Ukraine** — Russian strikes kill at least 12 across Ukraine, hitting Kyiv and the Kaniv dam; four die in Zaporizhzhia, two in Kyiv (Kyiv Post · Reuters).
6. **Health** — Generic lenacapavir, a twice-yearly HIV prevention injection at ~$40 a year, reaches some 190,000 people in Zambia (Global Fund · Unitaid).
7. **Space** — China's Tianwen-2 samples asteroid 2016 HO3, the smallest body ever sampled (Xinhua).
8. **Russia** — An explosion at the Sarov nuclear research centre kills five.
9. **United States** — Fort Hood gunman Nidal Hasan is executed by firing squad, the military's first since 1961.
10. **Wall Street** — Stocks slide on AI hardware fears; Nvidia delays its 10-Q filing.
11. **Gambia** — Gambians vote for president, with Barrow seeking a third term.
12. **Tunisia** — At least 23 migrants, four of them children, drown off the coast.
13. **Strait of Hormuz** — Iran hit at least 15 US-escorted merchant ships in the strait in about two weeks (NYT).
14. **Syria** — President al-Sharaa tells the Doha Forum Syria is working to bring millions of displaced people home (TRT World).
15. **United States** — John Bolton is sentenced to six months in prison over classified documents.
16. **United States** — Trump names UN ambassador Mike Waltz as White House press secretary, starting 1 January.

Markets band, closes of 5 December as reported: S&P 500 7,297 −1.47% · Nasdaq 24,187 −2.37% · Nikkei 59,945 −2.70% · Hang Seng 22,273 −1.17% · FTSE 10,976 +0.46% · Gold $3,783 +0.33%.

## Running

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `entry.png` against the gate limits (a whole PNG, ≤ 1 MiB, ≤ 1024×1024) and copies it byte-for-byte to the output directory — two runs write identical bytes.

## License

MIT — see [LICENSE](LICENSE).

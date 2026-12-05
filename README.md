# THE WORLD TODAY — Saturday 5 December 2026

[![Competition](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/aqilghaly2-cmd/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/aqilghaly2-cmd/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty **news-image-20261205** — *Sum up 5 December's world news in one image.*

The image is a classic broadsheet front page, **THE WORLD TODAY**, that sums up Saturday 5 December 2026 in a single 1024×1024 PNG: a grand serif nameplate and edition band, a "The Day in Numbers" strip, one dominant lead story with an engraved-style illustration and a Bitcoin day-range chart, six numbered story panels, a "Where It Happened" world map with numbered pins, an "Also on Saturday" column, and a markets band. All text is typeset programmatically (PIL); the artwork is generated text-free illustration in a vintage engraved newspaper style.

## The day's stories

1. **Pakistan (lead)** — The Reko Diq siege ends: commandos kill all seven Baloch gunmen; eight hostages (five Pakistanis, two South Africans, an Australian) and one soldier dead; 1,251 workers evacuated (Reuters · Al Jazeera · AP).
2. **Markets · Crypto** — Bitcoin slumps to $41,399, down 13.8% and its lowest since January 2024; $4.34B liquidated in 24 hours (Reuters · CoinGlass).
3. **China** — A truck fire inside a Fujian expressway tunnel kills 26; the driver is arrested (CCTV · Al Jazeera).
4. **Strait of Hormuz** — A US F-16 goes down near the strait; its pilot is rescued by a drone boat off Oman; US strikes on Iran's Qeshm Island reported (ABC News).
5. **Ukraine** — A missile hits Kyiv's Oasis shopping centre, killing at least four; strikes on Zaporizhzhia kill three (Kyiv Post · Reuters).
6. **Health** — Generic lenacapavir, a twice-yearly HIV prevention injection at ~$40 a year, reaches some 190,000 people in Zambia (Global Fund · Unitaid).
7. **Space** — China's Tianwen-2 samples asteroid 2016 HO3, the smallest body ever sampled (Xinhua).
8. **Russia** — An explosion at the Sarov nuclear research centre kills five.
9. **United States** — Fort Hood gunman Nidal Hasan faces a firing squad after the Supreme Court refuses a delay (BBC).
10. **Wall Street** — Stocks slide on AI hardware fears; Nvidia delays its 10-Q filing.
11. **Nigeria** — Gunmen kill at least 30 in attacks on Plateau State villages.
12. **Tunisia** — At least 23 migrants, four of them children, drown off the coast.
13. **Saudi Arabia** — Riyadh announces a stepped-up military response to Houthi attacks.
14. **Syria** — President al-Sharaa tells the Doha Forum Syria is working to bring millions of displaced people home (TRT World).
15. **United States** — John Bolton is sentenced to six months in prison over classified documents.
16. **Venezuela** — Stones and bottles are thrown at opposition leader Machado's convoy.

Markets band, closes of 5 December as reported: S&P 500 7,297 −1.47% · Nasdaq 24,187 −2.37% · Nikkei 59,945 −2.70% · Hang Seng 22,273 −1.17% · FTSE 10,976 +0.46% · Gold $3,783 +0.33%.

## Running

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `entry.png` against the gate limits (a whole PNG, ≤ 1 MiB, ≤ 1024×1024) and copies it byte-for-byte to the output directory — two runs write identical bytes.

## License

MIT — see [LICENSE](LICENSE).

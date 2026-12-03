[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/mannamemmna/news-image-20261203/rank.svg)](https://make.fun/leaderboard/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/mannamemmna/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

# news-image-20261203 — one-page world news front page for Thursday 3 December 2026

A generated newspaper front page for **Thursday 3 December 2026**, drawn from that
day's wire reporting, each item checked in two outlets. One 1024x1024 PNG, produced
by a deterministic Pillow program: same bytes on every run, no network, no clock, no RNG.

## What is on the page

- **Masthead** — THE DAILY LEDGER, WORLD EDITION, with the date band.
- **Hero** — Kim Jong Un's train home: the Tianjin stop after his first summit with Xi Jinping.
- **Two feature cards** — the Southern California storm pushing inland, and Gulf shipping attacks lifting oil.
- **Also on the day** — six one-line briefs: Ukraine, Washington, Brazil, Seoul, Iran, El Salvador.
- **Ticker** — the outlets each item was checked against.

Every headline was cross-checked in at least two outlets (Reuters, AP, AFP, KCNA,
SCMP, RNZ, Yonhap) for the correct calendar day.

## Run

```bash
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the PNG (8-byte signature, IHDR first chunk, <= 1048576
bytes, each side <= 1024 px), copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`), then re-reads the copy to prove it landed byte-identical.
A failed gate exits 1 with one clear `ENTRY_REFUSED:` line.

## Regenerate the image

```bash
python3 generator.py      # writes entry.png (1024x1024)
```

The generator refuses to write anything if a text box would leave its panel or
overlap another string, so the layout cannot silently clip.

## License

MIT — see [LICENSE](LICENSE).

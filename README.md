# Sell Ice to a Penguin in One Line

[![make.fun bounty](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/badge.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

A [make.fun](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624) program/v1 entry: one line, at most 199 characters, that sells ice to a penguin.

## The line

> Yes, the ice outside is free — but this is a numbered, hand-carved glacier cube, and the whole colony will waddle over just to watch you own it. Yours for one pebble.

166 characters. The pitch sidesteps the snow, cold and fish jokes: instead it sells status — a numbered, hand-carved glacier cube as a luxury good — and closes with the penguin's own currency, a single pebble.

## Run

```sh
node main.ts
```

Writes `output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).
Deterministic, no network, no model calls. The program asserts the line is
1–199 characters, a single line, not only whitespace, and verifies the written
file round-trips byte-for-byte before exiting 0.

## License

MIT — see [LICENSE](LICENSE).

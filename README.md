# Password Forge

A single-page password generator that runs entirely in your browser. Six password types, cryptographic randomness, live strength scoring, and zero telemetry — nothing is sent to any server and nothing is ever stored.

## Features

- **6 password types** — random, PIN, passphrase, hex, pronounceable, and username-style
- **Cryptographically secure** — every character comes from the OS CSPRNG (`crypto.getRandomValues`)
- **Local-only** — passwords are generated, scored, and displayed on your device; no network calls, no history, no clipboard persistence
- **Live entropy scoring** — each result shows estimated entropy (bits) and a Weak / Fair / Good / Strong rating
- **Batch generation** — generate 1–20 at once, copy the list, or export to CSV
- **Masking** — hide generated values behind a toggle
- **Style toolkit** — excludes ambiguous/similar characters, custom separators, capitalization, and more

## Password types

| Type | Description | Key options |
|------|--------------|-------------|
| **Random** | Mixed uppercase, lowercase, digits, and symbols | Length (4–64), character-set toggles, exclude ambiguous (`I l 1 O 0 o`) or similar (`i l L 1 o O 0`) characters |
| **PIN** | Numeric code for locks and 2FA fallbacks | Length (4–24), allow leading zero, allow repeated digits |
| **Passphrase** | Multiple dictionary words joined by a separator | Word count (3–12), separator, capitalize words, append a digit |
| **Hex** | Raw hexadecimal key material | Length (4–64 bytes), uppercase output |
| **Pronounceable** | Syllable-built pseudo-words you can say aloud | Syllables (3–10), capitalize, insert a digit |
| **Username** | Human-style handles built from adjective/noun lists | Style: `adjective+noun+number`, `adjective+noun`, or `noun+number` |

## Strength scoring

Estimated entropy is `length × log₂(pool size)` where the pool is derived from the character classes actually present in the result:

| Entropy (bits) | Rating |
|---------------|--------|
| < 28    | Weak   |
| 28–59   | Fair   |
| 60–95   | Good   |
| ≥ 96    | Strong |

A 16-character random password with symbols scores ~104 bits and rates **Strong**.

## Tech stack

- **Vite 5** — dev server and build tooling
- **Vanilla JS + CSS** — no framework, no runtime dependencies
- **Node.js** — only for build/test tooling (Node `>=18` recommended)

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build
npm run preview

# Syntax-check the JS sources
npm run lint
```

## Project structure

```
.
├── index.html            # Single-page markup (sections, workbench, options)
├── vite.config.js        # Vite config (allowedHosts for preview domains)
├── src/
│   ├── generator.js      # All password logic: CSPRNG, 6 generators, entropy/strength
│   ├── main.js           # UI wiring: tabs, options, generate, copy, CSV export
│   └── style.css         # Dark navy/teal design system
└── public/
    └── images/           # Site imagery (hero, about, navbar background)
```

## How it works

`src/generator.js` is the pure logic core:

- `passwordOptions()` — per-type defaults used as the UI's initial state
- `generate*()` functions — one per password type, all backed by `randomUint()` which uses rejection sampling over `crypto.getRandomValues` for uniform, unbiased output
- `entropyBits()` / `strengthOf()` — estimate strength from character classes and length
- `types` map — lets the UI dispatch any type by name

`src/main.js` keeps the page stateless: it reads the active options panel, calls the core, and renders results. Because the core has no DOM dependencies, it can be tested in plain Node (`node --check` is wired into `npm run lint`, and the generators are runnable standalone).

## Security notes

- Uses the operating system's cryptographic random source — never `Math.random()`.
- Excluded-character options reduce the character pool, which lowers entropy; use them for human-readability, not for security-critical keys.
- Passwords exist only in page memory. Refresh or leave and they are gone.
- This tool is for generating credentials, not for storing them. Use a dedicated password manager for storage.

## License

Released under the MIT License. See the `LICENSE` file in the repository root.
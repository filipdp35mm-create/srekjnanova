# New Year Rose — a little game for two

A personal New Year gift that opens into a mysterious pass-and-play couples game. Two people share one phone: one player answers privately, passes the phone, and the other guesses. Roles alternate across ten questions, with a score reveal after each round and a personal closing message.

## Personalize it

- `src/content.ts` — all visible wording, player names, and the ten game questions.
- `src/styles.css` — colors, typography, atmosphere, and layout.
- `src/routes/index.tsx` — the gift and game flow.
- `public/img/rose-night.png` — transparent version of the rose artwork used on the dark game background.
- `public/img/rose.png` — original rose artwork, kept unchanged.

## Game flow

1. The existing New Year card and playful yes/no question appear first.
2. The first player selects an answer and locks it.
3. The phone is passed to the other player, who guesses.
4. The answer is revealed and the guesser earns a point if correct.
5. Roles alternate for ten rounds, followed by the final score and message.

The game runs entirely in the browser. It does not send or store answers on a server.

## Technology

TanStack Start, React, TypeScript and Tailwind CSS, hosted on Netlify.

## Run it locally

Use Node 22.13+ and pnpm:

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

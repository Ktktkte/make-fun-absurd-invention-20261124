# BRIEF — One-Sentence Absurd Invention Pitch (v2)

## The v2 line (155 chars, one sentence, ≤ 220 cap)

> The Snitch Chair: it files a formal complaint with HR — which is you — every time you slouch, then leans back and waits for the apology it knows is coming.

## The invention

A chair that treats bad posture as a workplace disciplinary matter: every
slouch triggers a formal grievance filed with HR, and the twist is that HR is
the sitter themself — so the chair leans back, smug, waiting for an apology
it already knows is coming. The tiny everyday annoyance is slouching; the
absurd fix is bureaucratic snitching aimed at its own victim.

## Why it beats v1

V1 ("The Toaster That Holds Grudges") was a revenge appliance: the joke was
the toaster's grudge, and the mechanism (burning bread darker per insult) was
a single escalation. V2 is stronger on the judge's own criteria:

1. **Funnier, from the invention itself.** The laugh is not a punchline
   bolted on at the end — the chair *is* the joke: a piece of furniture that
   weaponises office bureaucracy against the person sitting in it.
2. **Cleverer fix.** Slouching is normally fixed by a reminder or a better
   chair; here it is fixed by a formal complaint process, which is silly yet
   weirdly plausible — a nagging device that escalates to paperwork.
3. **More original.** Grudge-holding appliances are a familiar trope
   (the kit itself lists a sighing kettle and a complaining sock); a chair
   that snitches to an HR department consisting of you is a fresh absurdity.
4. **Tighter.** One clean sentence: names the annoyance (slouching), the
   invention (the Snitch Chair), and its silly mechanism (files a complaint
   with HR — which is you — then waits for the apology). Two beats
   (the HR twist, the smug wait) land inside a single sentence with no clutter.

## Judge fit

The house judge weighs, in order: on-brief single sentence naming a
ridiculous invention that fixes a tiny annoyance; humour from the invention
itself; a clever, silly-yet-plausible fix; originality; tightness. This entry
hits all five: it is exactly one sentence, the humour lives in the chair's
own behaviour, the fix is absurd but follows its own logic, the premise is
fresh, and at 155 characters it is compact enough that the tie-break on
smaller text also favours it.

## Program

`main.ts` (Node, no deps, no network) reads `entry.txt` sitting next to the
script (resolved via `fileURLToPath` + `dirname`, never `process.cwd()`),
validates it in `validateEntry()` (non-empty, single line, ≤ 220 chars), and
writes it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (recursive
`mkdirSync` only, never `rmSync` of the output dir; throws if the variable
is unset). Deterministic: same input bytes out on every run.

# BRIEF — One-Sentence Absurd Invention Pitch (v3)

## The v3 line (113 chars, one sentence, ≤ 220 cap)

> The Alimony Fridge: it charges your leftovers rent, then serves them an eviction notice the moment they go stale.

## The invention

A fridge that treats leftovers as tenants: they owe rent for the shelf
space, and the moment they go stale they are served a formal eviction
notice. The tiny everyday annoyance is food rotting forgotten in the
fridge; the absurd fix is landlord–tenant law applied to last night's
dinner.

## Why it beats v2

V2 ("The Snitch Chair") recontextualised slouching as an HR disciplinary
matter — strong, but it leans on a workplace-bureaucracy twist. V3 is
fresher on the judge's own criteria:

1. **Funnier, from the invention itself.** The laugh lives in the fridge's
   own behaviour: it is a landlord, and your leftovers are tenants who can
   be evicted. No punchline is bolted on — the appliance *is* the joke.
2. **Cleverer fix.** Stale leftovers are normally fixed by a reminder or a
   bin; here they are fixed by tenancy law — rent, then eviction — which is
   silly yet weirdly plausible, and the mechanism escalates inside one
   sentence (rent → eviction notice).
3. **More original.** No grudge-holding appliance, no complaining object,
   no HR department. The legal recontextualisation (eviction, not complaint)
   is a different domain from v2's office bureaucracy, so it reads as a new
   premise, not a variation.
4. **Tighter.** 113 characters — shorter than v2's 155 — so the tie-break on
   smaller text also favours it. One clean sentence: names the annoyance
   (stale leftovers), the invention (the Alimony Fridge), and its silly
   mechanism (rent, then eviction).

## Judge fit

The house judge weighs, in order: on-brief single sentence naming a
ridiculous invention that fixes a tiny annoyance; humour from the invention
itself; a clever, silly-yet-plausible fix; originality; tightness. This
entry hits all five: it is exactly one sentence, the humour lives in the
fridge's own behaviour, the fix is absurd but follows its own logic, the
premise is fresh, and at 113 characters it is compact enough that the
tie-break on smaller text also favours it.

## Program

`main.ts` (Node, no deps, no network) reads `entry.txt` sitting next to the
script (resolved via `fileURLToPath` + `dirname`, never `process.cwd()`),
validates it (non-empty, single line, exactly one sentence, ≤ 220 chars),
and writes it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (recursive
`mkdirSync` only, never `rmSync` of the output dir; throws if the variable
is unset). Deterministic: same input bytes out on every run.

# Working on this site

A static site for learning how Polish is built. What it is: README.md. How and why:
DESIGN.md. Formats: CONTENT.md. Claude in it: TUTOR.md. This file is for whoever changes it.

The learner reads explanations in English and knows Finnish well. They cannot check the
Polish, so they have to be able to trust it. That is behind most of the rules below.

## The house rules

- **No dependencies, no build step, works from disk.** Classic scripts, hand-ordered in
  `public/index.html`. Tools may need Node; only `tools/dictionary/` needs Python packages.
- **Nothing moves on by itself.** Hints make a card easier, never trivial.
- **Be right or be silent.** No form of a word comes from a language model: forms come from
  SGJP. A guess is shown as a guess. The proofreader stays silent when in doubt.
- **No story about a word that has not been looked up.** The first version had thirteen that
  were false, all of them plausible.
- **What the English leaves open is accepted**, by rule (`otherReadings` in compile.js), not
  card by card. If it is right but not what the card is after: `also` + `wants`.
- Plain British English, short sentences, no dash as a separator, no emoji, no streaks, no
  praise. “ ” ’ in all texts (the tests look). Colour only for the structure of words.

## Commands

```
node --test                               all tests, under a minute; one file: node --test tests/proof.test.js
node tools/check-content.js               what does not add up in the content. Goal: “No warnings.”
node tools/look.js                        draws cards of every kind, all pages and all stories in a browser, wide and
                                          narrow; or only cards, pages, stories. Needs Playwright; half a minute
node tools/cards.js GEN:negation          every card of a rule, a group (GEN) or a family (pisac), with wrong choices
node tools/read.js "Nie mam czas."        how a text is read, word by word, and what the proofreader says; -v all readings
node tools/measure.js                     how well the proofreader does; see the top of the file for --diff, --alarms, --gaps
node tools/guesses.js                     how good the guesses about unknown words are; with words: what it says about them
node tools/dictionary/cut.js --list       how the dictionary words are cut, the doubtful ones last
node tools/grow.js                        rules by number of sentences; grows them with Claude (costs money; --print is free)
node tools/trial.js --print DIR           the questions the site asks Claude, for trying them out

pip install morfeusz2 wordfreq
python3 tools/dictionary/build.py         writes public/data/dictionary.js; look at the lines that begin with “!”
python3 tools/dictionary/check.py         every hand-written form against SGJP
python3 tools/dictionary/missing.py       common words the site does not know yet
```

Commit only when the tests and the content check are green.

## If you change …

| … | then |
|---|---|
| `words.tsv`, a family, a verb table, a word written by hand | run `build.py` again. It also gives the families' words their forms |
| a word that is in `words.tsv` into a family word | delete its row, then build |
| `analyze.js`, `sense.js`, `joints.js`, `governs.js`, `little.js`, `idioms.js` | compare with the version before on some thousand real sentences: `measure.js --diff`. A rule that cures one sentence usually moves ten others |
| a name of a place that is new in `words.tsv` | does it go with *w* or *na*? `LANDS` (na) and `EITHER` in `wording.js`; the rest are taken for towns and countries |
| `derive.js` below the cutter | `tools/guesses.js` before and after. The cutter itself also cuts the dictionary: build it again and look at what moved |
| `proof.js`, `typical.js`, `wording.js` | `measure.js` (no false alarm in `good.txt`) and `--alarms` before and after |
| the layout: `style.css`, `practice.js`, a pattern, a new kind of card | `tools/look.js`, and look at a card of each kind yourself: it finds what is broken, not what is ugly |
| a story | the content check, then `tools/look.js stories` |
| the brackets in a gloss, `beside.js`, `families-labels.js` | they decide which meaning the reader shows: `measure.js --diff` |
| a rule's title or text | they stand above its first card: they must not contain the answer of any of its cards |
| cards | read them with `cards.js`, and look at one in the browser |
| add a script | put it into `index.html` at its place; if it has no page in it, into `LOGIC` in `tools/load.js` as well |
| the questions to Claude (`tutor.js`) | print and try them with `trial.js`; see “Changing a question” in TUTOR.md |

Real sentences: `https://downloads.tatoeba.org/exports/per_language/pol/pol_sentences.tsv.bz2`
(CC BY). For measuring only: do not copy them into cards or tests.

`tools/measure/unseen.txt` is **not to be read**. Its numbers are only worth something as
long as nobody has worked on its sentences. Once somebody has, get new ones from an author who
does not know the proofreader.

## Things that have cost time

- `PL.BY_RULE[id]` is the list of its cards. The rule itself is `PL.RULES[id]`. A group's id is
  `prefixes:ROAD`, not `ROAD`.
- Dictionary words are in `PL.LEX` only after somebody met them: `PL.meet(form)`,
  `PL.openWord(word)`.
- Four verbs are stored with *się* (`bać się`, `stać się`, `stawać się`, `powieść się`). Use
  `PL.lexOf(word)` rather than `PL.LEX[word]`.
- The second of two words with one spelling is numbered, `piec²`. The number must not reach a
  form, a clue, an answer or the voice: `PL.unnumbered()`.
- A page that has been left stays in the document, only hidden. **Two pages must not use the same
  element id** (a test looks). Try a page by walking to it from Practice, not by opening it directly.
- A new family with a `cue` needs a place on a shelf, and an adjective in a family without an `ADJ:` or
  `PART:` rule needs `pos: 'adj'`. The content check says both.
- A verb that exists only behind prefixes (`hidden: 'bound'`) is `L.bound` in the lexicon.
- `\b` and `\w` do not know Polish letters. Use `\p{L}` with the `u` flag.
- A family word without a rule makes no cards. Two words of one family that mean the same need the
  same gloss, letter by letter, or one becomes a wrong answer for the other.
- An imperfective partner takes the meaning of its perfective. If it has one of its own
  (*zdawać*), write it out in `lex-verbs.js`.
- “Built from” of an imperfective is its perfective partner, not the simple verb.
- Adding a verb to `governs.js` changes how everything around it is read. *wart*, *zależeć* and
  *chcieć się* are left out on purpose; they are told in the company notes instead.
- In the browser, a missing `)` in any one file stops the whole page. Load the site after each
  edit, if only with `node tools/check-content.js`.
- The tests use some words **because** the dictionary lacks them. Leave out: piernikarz,
  trzyosobowy, czterodniowy, bezśnieżny, kociarnia, druciarz, jasnowłosy, owadożerny,
  nieopłacony, prababcia, listonoszka, nieporównywalny, pracowniczka, interesująco, budująco,
  czterokrotnie, grubasek, składalny, ściągalny, frytkarz, podkopać, rozgotować, albumowy,
  uniformowy, godzinowy, rozrywalnie, zegarkowo.
- Left out of the dictionary because they are how people type others without Polish letters:
  wiec, robie, radze, rade, widze, glos, grac, zona, gore, pal, miedza, rożny. And because their
  forms are those of common words, or nearly: oda (*od*), możny (*można*), szczać (*na szczycie*).
  Before a rare word goes in, look at what it does to sentences: `measure.js --diff`.
- Vulgar words are in the dictionary, with a label, because people meet them. They are never on
  cards.

## Reviews

Whoever wrote something does not see its mistakes. Everything here has been read by separate
Claude sessions that did not know who wrote it or why, and each time they found real mistakes:
some 190 cards that refused good answers, glosses that belonged to another word, false alarms,
invented history. What worked:

1. Write what is to be reviewed into plain text files with **numbered** lines, as the learner sees
   it, not as it stands in the code. Freeze them.
2. A written brief ([tools/review-brief.md](tools/review-brief.md)): who it is for, what each file
   is, what counts as a finding and what does not, one finding a line in a fixed format. Report
   only, no changes.
3. A few hundred lines a reviewer. With more they skim. Ask them to say honestly what they read
   to the end.
4. Say nothing about your own doubts. A reviewer who is told what to look for finds just that.
5. **Decide each finding yourself.** Some are wrong, some a matter of taste. Look up what you
   doubt.
6. Then ask what kind of mistake it was, and look for others of that kind, by script if possible.
   This is where most of the gain was.

## Cards the learner doubts

Settings, “Doubtful cards”, copies lines of `id, rule, type, sentence, translation`. Find the
sentence in `public/data/` (`grep`), decide, and look for others of the same kind. If the learner's
own answer was right, it goes into `alt` or, better, into a rule for all such cards.

## Known gaps

- The proofreader stays silent on about half of the mistakes in sentences it has not been tuned on.
  *Ten rower należy dla mnie, Marzę o dużym domu i mały ogród, Mam dwaj koty, Zależy mnie na
  tobie* are among them.
- The reader does not see: a genitive of comparison after a far verb, most appositions, the
  difference between *Mnie na to nie stać* and *stać*, abbreviations that are names (USA, PKP).
- Eighteen of the 220 rules have no Finnish note, because nothing worth saying came to mind.
- Nobody has tried the Claude features with a real key in a browser yet; they were tested against
  a stand-in and, for the wording of the questions, by Claude sessions on paper (TUTOR.md).
- The speech was never heard: there was no Polish voice where it was built.
- No teacher or native speaker has read the content.

# How it works, and why

## What it is for

The learner this was built for wrote: *“I just feel really helpless not having the
conjugations available to me.”* Courses hide most of the endings until late, and
hardly any of them says what a prefix does. So:

- **Nothing is held back.** A rule is a rule, however late a textbook would bring it.
  Hints carry the difficulty, not a syllabus.
- **Meaning from parts.** Polish builds most of its words. Every word on the site
  comes apart into prefix, root, suffix and ending, with a word or two under each
  piece, and where the meaning has moved, the steps are told: *zawrzeć umowę*, “to
  conclude a contract”, was once to shut a gate.
- **The table is always in reach**, on another word than the one that is asked.
- **Help takes off some of the difficulty, never all of it.** Only “Answer” gives the
  answer.
- **Nothing moves on by itself.**
- **Be right or be silent.** A learner believes what the page says. A gap in the
  knowledge of the site is better than an invention, and a mistake it does not notice
  is better than a correct sentence it calls wrong. Guesses are marked as guesses.
- **What English leaves open is accepted.** “Did you eat?” does not say who is asked.
  Whatever answer fits the translation is right; where the card is after one form in
  particular, the others are “right as well” and cost nothing.

## The look

Polish words are put together from a small set of parts, over and over, like the
patterns on Bolesławiec stoneware, which are stamped with small sponges. So the
sixteen prefixes are sixteen stamps, and the band across the top fills in as you learn
them. Colour means structure and nothing else: cobalt for the prefix, green for the
suffix, rust for the ending, ink for the root. There is no red for wrong and no green
for right. Polish is always set in Brygada, a Polish typeface, English in Signika;
Finnish is upright and bold. What Claude says stands beside a dotted line and is signed.

No emoji, no streaks, no badges, no tiny capitals.

## Files

Every file is a classic script that defines one global or adds to `PL`, so the page runs
from disk. **The order in `index.html` matters.** Each file begins with a comment on what it
does, what it depends on and what it adds; that comment is the documentation, this is only
the map.

```
public/js/
  core.js        PL: registers content; tables of nouns, adjectives, verbs
  morph.js       takes a form apart: prze|pis|ywa|ł|a|by|m
  conjugate.js   full tables for verbs that have none of their own
  compile.js     PL.compile(): data → exercises
  options.js     wrong answers worth thinking about
  dictionary.js  15,000 words that open when they are met
  derive.js      cuts words into pieces; understands words that are in no list
  nearly.js      what was meant by a word that does not exist
  analyze.js     the reader: PL.analyze(text)
  sense.js         which meaning of a word is meant here; set expressions
  joints.js        words that hold a sentence together (który, swój, żeby …)
  why.js           why a word has this form here; turns a sentence into a card
  proof.js       the proofreader: PL.proof(PL.analyze(text))
  typical.js       patterns of typical mistakes
  wording.js       mistakes of wording: the wrong verb, the wrong “with”
  swap.js        the same sentence with another prefix on its verb
  compare.js     the learner's answer beside ours
  mixups.js      what a wrong answer says about the one who gave it
  tale.js        a story, cut into text and gaps

  srs.js         scheduler and progress              → SRS
  stamps.js      the sixteen pictures                → Stamps
  input.js       ą ć ę on any keyboard               → Input
  ui.js          how words are drawn; speech         → UI, Speech
  practice.js, whole.js, taleview.js, table.js, apart.js, swapview.js, rules.js, settings.js, talk.js, app.js
  claude.js, tutor.js, ask.js     Claude, see TUTOR.md

public/data/     the content, see CONTENT.md; dictionary.js is generated
tools/           checks and builders, see CLAUDE.md
```

Everything from `core.js` to `tale.js` has no page in it: the tests and tools load the
same files in Node (`tools/load.js`).

## From content to exercises

```
module → group → rule → exercises
                  ↑
lexicon (words with all forms) · families · phrases · dictionary
```

A **rule** is the unit of progress: “after a denied verb: the genitive”, “*wy-*: out”.
Sentences are fresh examples of it. `PL.compile()` runs once when the page opens and
makes about 15,000 exercises out of some 6,000 sentences and 2,700 family words:

| Card | Made from | Asks for |
|---|---|---|
| `cloze` | a sentence with a `{gap}` | the right form, typed; or one of four, if the rule is about choosing |
| `build` | a family word and its base | *pisać* + “to sign” → *podpisać* |
| `stamp` | the same, if a prefix does it | which of the sixteen prefixes |
| `decode` | a family word, alone or in a sentence | what it means |
| `why`, `sense` | sentences from the case and verb rules | what this ending is doing here |
| `lemma` | sentences | the dictionary form |
| `meaning`, `say`, `respond` | phrases and small dialogues | what it means, what you would say, what one answers |
| `read` | signs | what you may or must do |

Wrong choices are made fresh each time (`options.js`): the same word in another form, a
word of the same family, a meaning from the same family. For a word to be built they are its own
relatives, whatever the part of speech (*ręczny* beside *ręcznie, ręcznik, rączka*): next to
strangers the root alone would give it away. Two meanings that overlap are never offered together.

## Stories

Cards show one word at a time, and one word at a time hardly needs a prefix. A story does:
*Kot wyszedł z domu, wszedł do sklepu i podszedł do lady*. So each story (`data/tales.js`) is built
on one word, and wherever that word turns up it has lost its prefix. The English line beside
the Polish one settles which it was; where two would do, both are right. In the aspect stories
the gap is *czytałem* or *przeczytałem*, and the learner is told why. All of them were read by
a reviewer, and solved by a reader who had not seen the answers.

A story remembers which gaps were found at once and which with help, and prints a stamp for
each into its border. A gap whose word has a card “Which prefix?” counts as that card, once
the rule has been met.

## What an answer is worth

| Result | When | What happens to the rule |
|---|---|---|
| clean | right the first time, no help | one step up |
| hint | right after the rule, a table or a translation | half a step |
| choice | right after picking from four | stays |
| wrong | a wrong attempt, or the answer was shown | one level down, not back to nothing |
| other | a whole sentence, said in other words | the rule stays as it was |

Letters without their marks, *się* in the wrong place, the clue word itself: the first
time that is only “Prawie!” and costs nothing.

Levels: new, learning, **familiar** after three clean answers in a row, **mastered** after
six on at least three different days. One long evening can make a rule familiar, never
mastered.

A rule comes back by cards (after a growing number of others) or by days (after a growing
number of days), whichever is first, so both a long session and a summer without Polish
are noticed. A missed card returns after six others until it is answered cleanly. New rules
come from the section that is furthest behind, roughly in teaching order, so that all six
sections turn up within the first few dozen cards.

Wrong answers are kept. When the same two things are taken for each other twice, they
show up on the Rules page as a pair that can be practised by itself, one side after the
other. The pair is settled once eight cards of that kind have been answered cleanly.

State: `localStorage`, key `polski_v5`, saved as JSON from Settings. The key for Claude
is kept apart (`polski_claude`) and is never part of that file.

## The reader

`PL.analyze(text)` reads any Polish text without a server. Each word gets all its possible
readings, and then the words around it vote:

1. **Every reading** the tables allow: small words, forms of the lexicon and the
   dictionary, prefixed verbs, words without their Polish letters, misspelt words,
   words that can be worked out (*piernikarz* from *piernik*), and as a last resort a
   guess from the ending.
2. **Clauses** are marked, frozen expressions found.
3. **Voting**: a preposition asks for its cases, so do verbs (`data/governs.js`), an
   adjective agrees with its noun, a clause wants one verb. Points are added, the best
   reading goes first. The rules of thumb stand in `score()`, most with an example.
4. **Meaning**: which sense of *to*, *jak*, *się*, *zamek* is meant (`sense.js`). Verbs with
   several meanings are told apart by their company: the sun *zachodzi* (sets), a change
   *zachodzi* (occurs), I *zachodzę* to see a neighbour. Most of it stands in the glosses
   themselves, as *to rely (on: na)*; the rest in `data/beside.js`. The prefix then says what
   it does in that meaning (`data/families-labels.js`). Prepositions go by their noun: *po
   głosie* (by), *po schodach* (up or down), *przez korek* (because of).
5. **Joints**: what *który* stands for, whose *swój* is, which preposition repeats the
   prefix (`joints.js`).

A reading knows whether it is certain (`sure`). The page shows guesses with a question mark.

It is a pile of small rules and not a parser, which is why it is small and quick (about a
millisecond a sentence), and why **every change can break something elsewhere**. Compare
before and after on real sentences (`tools/measure.js`, see CLAUDE.md).

## The proofreader

`PL.proof()` looks for what cannot be right: every form of every word is in the tables, so
a word none of whose forms fits what its neighbours ask for is a mistake. On top of that
come patterns of typical mistakes: *Jestem 20 lat*, *Idę do poczty*, *zrobić decyzję*.
It speaks up only when nothing the word could be would fit.

How well it does, on sentences that somebody else wrote and that nobody looked at while
working on it (`tools/measure.js`):

- 110 sentences with 132 beginner's mistakes: 54 sentences put right as a whole, 68 of the
  mistakes noticed.
- 220 correct sentences of the kind a learner writes: no false alarm.

So about half goes unnoticed. That is the price of never crying wolf, and the reason to
have Claude look at a text that matters.

## The dictionary

`tools/dictionary/words.tsv` says which words there are, what they mean, what they are
built from and, where the automatic cut fails, how they come apart. `build.py` fetches all
their forms from Morfeusz 2 (SGJP), finds the patterns they share, and writes
`public/data/dictionary.js`: one short line a word, 975 KB (365 KB on the wire) for some 350,000
different forms, the families' words included. A word joins the lexicon only when a text or a
link asks for it.

**No form in it was made up by a language model.** The meanings were, and have been
reviewed.

## Decisions, and what they cost

- **No dependencies, no build step.** The site has to work in ten years. It costs some
  comfort: script order by hand, no types.
- **Rules by hand instead of a trained model** for reading and proofreading. It works offline,
  every decision can be explained to the learner, and that explanation is the point.
- **Generated exercises.** One sentence gives up to three cards. It costs care: a card
  nobody has seen can be silly. `tools/check-content.js` and the tests look for that.
- **Content by Claude, reviewed by other Claudes.** The reviewers got a written brief and no
  view of the author's reasons, and found well over a thousand mistakes in all. What none of them
  is, is a Polish teacher. If you know one, the cards marked “Something off?” and the
  pages of the families are the best place to begin.

## What could come next

- **Listening.** The site speaks, but never asks you to write down what you heard. For ears that
  do not tell *ś* from *sz* yet, that would be worth more than another hundred cards.
  Needs a device with a Polish voice, which this workshop did not have.
- **More stories**, longer ones, and some that mix the roots.
- **More families.** Among the roots that have many everyday verbs and no page of their own yet are
  *zwać* (nazwać, wezwać, odezwać się), *być* (odbyć, przybyć, nabyć), *puścić, pełnić, twierdzić,
  wołać, mieścić, głosić, palić, rosnąć, budować, szukać, cenić, pracować*. All of these verbs are in
  the dictionary, cut into pieces.
- **Offline as an app**: a manifest and a service worker, some thirty lines.
- Everything in [TUTOR.md](TUTOR.md).

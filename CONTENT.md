# Writing content

Everything the learner sees comes from `public/data/`. You write rules, sentences,
word families and phrases; `public/js/compile.js` makes exercises out of them. A sentence
becomes one to three exercises, a family word up to five.

After any change:

```
node tools/check-content.js            what does not add up; “No warnings.” is the goal
node tools/check-content.js --rules    also every rule with its number of exercises
node --test                            the tests
```

Neither can tell whether a sentence sounds natural or an explanation is true. For that
see “Before new content goes in”, at the end.

**Every data file begins with a comment on its format.** This guide has the parts they
share. A new file has to be added to `public/index.html`, among the others.

| File | |
|---|---|
| `cases.js`, `verbs.js`, `prefixes.js`, `building.js`, `sentences.js`, `smallwords.js` | the six sections: rules, sentences, phrases |
| `partners.js`, `numbers.js`, `reflexive.js`, `questions.js`, `building-more.js`, `international.js`, `stories.js`, `signs.js`, `roads.js`, `pairs.js`, `twists.js` | more rules for them, each with a theme of its own |
| `families.js`, `families-more.js`, `families-hands.js`, `families-senses.js`, `families-hidden.js`, `families-drift.js` | verb families: one root, every prefix |
| `families-labels.js` | what the prefix says in a word's other meanings (*zajść*: behind, for the sun; to a place, for a visit) |
| `tales.js` | the stories |
| `lex-nouns.js`, `lex-adjectives.js`, `lex-verbs.js` | words with all their forms, written by hand |
| `dictionary.js` | generated from `tools/dictionary/words.tsv`; never edit it |
| `little.js`, `governs.js`, `idioms.js`, `beside.js` | for the reader: small words, what verbs bring along, set expressions, which words go with which meaning of a verb |
| `finnish.js` | how Finnish does it, a note for each rule; words that both have from somewhere else |
| `alike.js` | words that Finnish builds the same way, or draws the same line around |
| `scenes.js` | where a conversation with Claude can take place |

## Style

Plain sentences in British English. No dash as a separator, no emoji, no praise.
Typographic quotes in all texts: “ ” ’. In explanations `*polski*` is Polish, `_suomi_`
Finnish, `**bold**` bold.

A translation settles what the Polish shows and English does not: `I was tired. (a woman
speaking)`, `Sit down! (to a friend)`. Without it the learner cannot know which form you
want.

## Rules

```js
PL.groups('cases', [{ id: 'GEN', t: 'Genitive', pl: 'dopełniacz', intro: '…', pattern: 'n-m-hard' }]);

PL.rules('cases', 'GEN', {
  'GEN:negation': { o: 3, f: 3, kind: 'GEN', t: 'Negation → genitive',
    x: 'After a denied verb the object goes into the genitive: *mam czas → nie mam czasu*.' },
});
```

The rule is what the learner makes progress in; every exercise belongs to exactly one.

| | |
|---|---|
| `t`, `x` | title and explanation. They are shown together with the first card, so **they must not contain the answer of a card of their own** |
| `f` | how common, 1 to 3 |
| `o` | place in the teaching order of its section (lower is earlier) |
| `kind` | the case (`GEN`) or tense (`pres past fut imp cond inf`) every answer must be in; the checker holds you to it |
| `pattern` | the table beside its cards, if the answer itself does not say which. A pattern can have `instead: { być: 'v-jest' }`, another table for the cards of a word that is itself its model |
| `q` | the question over its cards, if not “Which form fits?” |
| `wants` | said to an answer that is right too: “This card is after …” |
| `only` | a preference the rule hangs on (`'finnish'`) |

A group with `before: 'LEM'` is put in front of that group instead of at the end.

`PL.reasons({ rule: [why, gloss or [prepositions], [other rules], about?] })` lets the rule
take part in “What is this ending doing here?”: the reason, and three rules whose reasons are
tempting and wrong. `PL.finnish({ rule: '…' })` adds the Finnish note.

## Sentences

```js
PL.items('GEN:negation', [
  ['czas', 'Nie mam {czasu}.', 'I have no time.'],
  ['ty', 'Kocham {cię|ciebie}.', 'I love you.'],
  ['brat', 'Nie mam {brata}.', 'I haven’t got a brother.', { n: 'Said after the answer.' }],
]);
```

`[clue, sentence, translation, more]`. The clue is the dictionary form; the answer has to be
one of its forms. `{a|b}`: both are right, the first is shown.

| | |
|---|---|
| `n` | a note, shown with the answer |
| `alt` | more right answers |
| `also` | right as well, but not what the card is after: costs nothing, and the card goes on. Needs `wants`, here or on the rule |
| `o` | your own wrong choices. `['wrong', 'why not']` says something when it is picked or typed |
| `pick: true` | four to pick from, nothing to type |
| `lem` | the word the answer belongs to, where it is not the clue (`iść` → `wejść`; without *się*, which stands outside the braces); with an empty clue nothing is shown under the gap |
| `free: true` | do not check that the answer is a form of the clue |
| `q` | the question over this card |
| `c`, `cell`, `num` | the case, the exact form or the number, where it differs from the rule's |
| `sie`, `why: false`, `arguable` | about the card “what is *się* doing here?”; no “why” card from this sentence |

One sentence, one gap, one rule. No two cards with the same sentence, not even for
different rules.

**What English leaves open** is accepted without your doing: *pan/pani* and the plural for
“you”, a mixed group for “we”. For rules about the form itself (`PRES`, `PAST`, `FUT`, `IMP`,
`COND`, `PRON`, `VOC`) those answers are “right as well”. So is the second form where a verb has
two in one place of its table (*zniknęły, znikły*).

Other kinds of card, as objects in the same list:

```js
{ type: 'choice',  s: '— Gdzie jest Marek? — Nie wiem, {chyba} w domu.', t: '…', o: ['przecież', 'nawet', 'aż'] }
{ type: 'choice',  q: 'You want to pass. You say:', a: 'Przepraszam', t: '…', showTr: false, o: [ … ] }
{ type: 'respond', s: '— Dziękuję za pomoc!\n— {Nie ma za co}.', t: '…', o: [ … ] }
{ type: 'say',     q: 'Somebody sneezes. You say:', a: 'Na zdrowie', alt: [ … ], t: 'Bless you' }
{ type: 'read',    s: 'Zakaz wstępu', a: 'you must not go in', o: [['what it does not say', 'the Polish for that'], …] }
{ type: 'gov',     v: 'czekać', s: 'Czekam {na} autobus.', t: '…', o: 'za' }
```

Wrong choices have to be wrong **in this situation**, and look like the answer.

## Word families

```js
PL.nest({
  id: 'pisac', root: 'pis-', gloss: 'write', cue: 'pisać',
  roots: { pis: 'write', pisz: 'write' },
  intro: 'at the top of its page',
  m: [
    ['pisać', 'pis|-ać', 'to write', null, null],
    ['podpisać', 'pod-|pis|-ać', 'to sign', 'PFX:pod', 'pisać', {
      p: 'under', lit: 'write under', ipf: 'podpisywać',
      ex: [['{Podpisz} tutaj, proszę.', 'Sign here, please.']],
      n: 'What you put under a letter is a *podpis*.' }],
  ],
});
```

`[word, pieces, meaning, rule, built from, more]`. Pieces: `prefix-|root|-suffix`, `-o-` for the
vowel that joins two roots. They have to spell the word. The fields `p s lit via ipf pf asp
ex n gl` are described at the top of `families.js`. Besides those:

| | |
|---|---|
| `trap` | a wrong meaning that is offered first: the relative one confuses it with, the English word it looks like |
| `fm` | what the base means, if the base has no entry |
| `like` | a clue under the gap where there is no Polish word to start from |
| `alt` | more right answers to “build it” |
| `fi` | the Finnish word it shares (in `finnish.js`; for whole lists see “Words that Finnish builds alike”) |
| `pos`, `g` | `n v adj adv` where the rule does not say (without `ADJ:` or `PART:` an adjective would count as a noun); the gender of a noun (`m1` for a person) |
| `nobuild`, `nodecode`, `noroot` | leave this kind of card out |

`ex` is `[sentence, translation, cell]`: name the cell (`'sg.GEN'`) where one form stands in several. With
`{ cell, o: ['wrong', …] }` in its place you choose the wrong answers yourself.

Good to know:

- **A word without a rule gets no cards.** It stands in the table and has a page, that is all.
- A family with a `cue` is a row of the table. Put its id on one of the shelves at the top of `families.js`
  (`PL.shelves`): they are the groups of rows.
- Words that mean nearly the same need the **very same gloss**; otherwise one is offered as a
  wrong answer for the other.
- The clue for a gap is the plainest word the member is built from. Look at the cards
  (below) to see whether it gives too much away.
- `kind: 'pattern'` is a family by suffix (*piekarz, lekarz, malarz*), whose rows make the
  cards of a rule.
- A family word replaces its row in the dictionary: delete that row and build again.
- Bases that exist only with a prefix (*-jąć, -kładać*) are verbs with `hidden: 'bound'`.
  `lends: ['pp']` is for a form that only the prefixed ones have.

## Stories

```js
{ id: 'kot', t: 'Kot', en: 'The cat', root: 'iść', nest: 'isc', lines: [
  ['Rano kot {wy-szedł} z domu.', 'In the morning the cat left the house.'],
  ['Kiedy {nad-szedł|przy} wieczór, …', 'When evening came, …'],
] }
```

The gap is what stands before the hyphen. The whole format, with choices of aspect, names and
paragraphs, is described at the top of `tales.js`. What makes a good one:

- The English line settles the prefix. Read it alone: could another one be meant? Then it goes
  behind the `|`, or the line has to say more.
- Every word in a gap has the root of the story, and stands nowhere else in it.
- It is a story, with a beginning and an end, and not a list of sentences.
- The English is English. Reviewers found more to say about it than about the Polish.

`node tools/look.js stories` plays them all to the end.

## Words that Finnish builds alike

```js
PL.nest({
  id: 'alike', root: 'równowaga · tasapaino', gloss: '…', kind: 'pattern', only: 'finnish', rule: 'STORY:parts',
  build: 'Build the Polish word from the same parts',
  fi: [
    ['Over and under', {
      równowaga: 'tasa|paino',
      przystanek: 'pysäkki < pysähtyä',
      ostry: { fi: 'tulinen', set: 'hot', m: 'hot, spicy; sharp', n: 'Shown with the answer.', ex: [['Ten sos jest {ostry|pikantny}.', 'This sauce is hot.']] },
    }],
  ],
});
```

A nest with `only` is no family. Its words need neither pieces nor a meaning, for they stand in the site
already, in a family or in the dictionary. `|` divides the Finnish word where the Polish one is divided; after
`<` stands what it is made from.

| | |
|---|---|
| `m` | the meaning, if the one that the Finnish word has is not the first |
| `set` | words that English does not keep apart: they are each other’s wrong answers |
| `also`, `alt` | Polish words that are right too: *also* is “right as well, but …”, *alt* simply right |
| `not` | Finnish words that would be right too, and are therefore never offered as wrong answers |
| `build` | (of the nest) also a card that asks for the Polish word |

Look up the Finnish word and its origin before you write it down. Whoever reads this knows Finnish.

## Phrases

```js
PL.phrases('SW:polite', [
  ['Nie ma za co', 'You’re welcome', { lit: 'there’s nothing for which (to thank)', use: 'The answer to *dziękuję*.',
    say: 'Somebody thanks you for your help. You say:', alt: ['Proszę bardzo'] }],
]);
```

## Words with their forms

Most words come from the dictionary (next section). By hand, only what it cannot do:

```js
PL.noun('dom', { g: 'm3', m: 'house, home', cls: 'n-m-hard',
  sg: 'dom domu domowi dom domem domu domie', pl: 'domy domów domom domy domami domach domy' });
PL.adj('dobry', { m: 'good', vir: 'dobrzy', comp: 'lepszy', adv: 'dobrze' });
PL.verb('czytać', { m: 'to read', asp: 'impf', pair: 'przeczytać', cls: 'v-am',
  pres: 'czytam czytasz czyta czytamy czytacie czytają', past: 'czytał czytała czytało czytali czytały',
  imp: 'czytaj czytajmy czytajcie', vn: 'czytanie', pa: 'czytający', pp: 'czytany', ap: 'czytając' });
PL.verb('przepisać', { from: ['prze', 'pisać'], m: 'to copy out', asp: 'pf' });
```

Cases in the order NOM GEN DAT ACC INS LOC VOC; `a/b` for two forms in use, `-` for none; no
`pl` for a word without a plural. Gender: `m1` men, `m2` animals and what is declined like them,
`m3` things, `f`, `n`, `pt` plural only.

Two words with one spelling: the second one is numbered, `piec` (to bake) and `piec²` (a
stove). The number is never shown inside a form or an answer.

## The dictionary

`tools/dictionary/words.tsv`, one line a word, six columns with tabs between them:

```
word        kind      meaning              built from   partner      pieces
uwierzyć    verb pf   to believe           wierzyć      -            -
wodospad    noun m3   waterfall            woda         -            wod:water|-o-|spad:fall
```

- **kind**: `noun` with `m1 m2 m3 f n`, or `noun f plural only`, `noun f singular only` and the like (names of
  places have no plural anyway); `verb ipf`, `verb pf`,
  `verb both`; `adj`; `num`; anything else never changes (`adv`, `conj`, `part`, `interj`, `adj0` for
  *super*).
- **meaning**: the commonest first. `;` between senses, `(informal)`, `(formal)`, `(literary)`,
  `(vulgar)` … after them. For verbs with *się*: `to teach; (się) to learn`.
  The meanings with *się* of the other verbs stand together in `reflexive.js`, under `PL.sie({ with, without, people })`:
  `with` says what a verb means with *się*, `without` what one that is given with *się* means without it. A partner in the
  other aspect takes them over unless it has a line of its own. `people` lists the verbs whose *się* meaning only
  people can have: *Jak się obsługuje ten komputer?* is about anybody who uses it, since no computer serves itself.
- **built from**: the nearest word. For an imperfective: its perfective partner.
- **pieces**: `-` leaves it to the automatic cut, which is right most of the time. `!` never cuts.
  `:out` only says what the prefix does. Otherwise all of it by hand, `pod-:under|szy:sew|-wać:keep …ing`,
  if need be with the rule at the end, `~NOM:vn`, or `~-` for none.

```
pip install morfeusz2 wordfreq                 once; for this tool, not for the site
python3 tools/dictionary/build.py              fetches the forms, writes public/data/dictionary.js
node tools/dictionary/cut.js --list            all automatic cuts, the doubtful ones last
```

Lines that begin with `!` in the output of the build are things to look at. Build again after
any change to a family, a verb table or a word written by hand.

`BOTH`, `LIKE`, `SECOND`, `AS_THINGS` and their neighbours at the top of `build.py` settle which of two
homonyms or variants is meant. Each has a comment.

## For the reader

- **`governs.js`**: which case or preposition a word takes. The reader, the proofreader, the word pages
  and the preposition cards all use it, so an entry here changes how texts are read. Compare
  before and after (CLAUDE.md).
- **`idioms.js`**: expressions that mean more than their words. An entry with a literal meaning,
  `['in no time at all', 'in the blinking of an eye']`, also becomes a card.
- **The brackets in a gloss decide meanings.** *to rely (on: na)*, *to drop (prices, temperature)*,
  *to undress (somebody)*: the reader takes the meaning whose brackets fit the sentence. So write
  there what goes with this meaning and not with the others. Longer lists stand in **`beside.js`**.
- **`little.js`**: small words, frozen expressions, abbreviations, and the few adjectives that stand only after
  the verb (`PL.afterVerb`: *gotów, zdrów, pewien*).

## Before new content goes in

1. Checker and tests.
2. **Look at the cards.** `node tools/cards.js 'GEN:negation'` prints every card of a rule with its
   wrong choices. Is one of them right as well? That is the most common mistake there is.
3. **Have it reviewed by somebody who did not write it**, with a written brief. How that was done,
   and what it found, stands in CLAUDE.md.
4. Only facts you have looked up. A nice story about where a word comes from is remembered
   longer than anything else on the page, and most nice stories are wrong.

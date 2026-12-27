# Polski: roots, prefixes, endings

A static site for people who want to see how Polish is built. You practise the
rules (cases, verb forms, what a prefix does to a verb, how words are made from
other words, the small words of everyday speech), you put lost prefixes back into
short stories, and you can bring any Polish text and have every word of it taken apart.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no cookies, no
server. The fonts are bundled, and your progress stays in your browser.

## Running it

- Open `public/index.html` in a browser. It works from disk.
- Or serve `public/` with anything static. With Firebase: `firebase emulators:start`
  to try it, `firebase deploy` to publish. `firebase.json` holds the security headers.

## What is where

**Practice** shows one card at a time, and nothing moves on by itself. A wrong answer
stays on the card with a word on what it would have meant. Beside the card stands a
ladder of help, smallest step first: what the prefix adds, the rule, a table with
another word, four choices, the answer. Up to the choices, help costs half the credit;
the answer counts as a miss. When a card is done, the word comes apart where it stands.
Two choices above the card: what to practise, and whether to fill one gap or write
whole sentences.

**Stories** are short texts that send one word through all its prefixes: the cat *wyszedł,
wszedł, podszedł, obszedł, odszedł*. The prefixes are missing, and the story says which one
it has to be. In some of them you choose between two aspects instead.

**Table** shows what each prefix does to each root, with the words that exist in the
squares, and how the meaning of each got from its pieces to where it is today. Every
word family has a page.

**Take apart** reads any text: paste one, or write your own. Each word shows its
pieces, its form, and why it has that form here (“After *do* comes the genitive”). It
finds typical mistakes in what you wrote and first gives you a nudge, then the
correction. A sentence can be kept as a card. The same page looks words up, in Polish,
in any form, or in English.

**Rules** has every rule with how well you know it, and, once there is something to
tell, what you mix up with what.

**Settings**: how fast new rules come, which sections are mixed in, comparisons with
Finnish, your own cards, a copy of your progress. And, if you want it, a key for
Claude, which adds translation, corrections of anything you write, questions about a
card, text from a photo, and a conversation partner under **Talk**. See
[TUTOR.md](TUTOR.md) for what that does and costs. Everything else works without it.

| Key | |
|---|---|
| Enter | check, or the next card |
| 1 to 4 | pick a choice (in a story: the prefix is typed, then Enter) |
| ? | the next step of help |
| F1, F2, F3 | the table, the rule, the choices |
| Alt + a c e l n o s x z | ą ć ę ł ń ó ś ź ż (there are buttons, too) |

A card looks wrong to you? “Something off?” under the answer puts it on a list under
Settings.

## What is inside

220 rules with about 15,000 exercises, 174 word families, 27 stories, some 300 everyday
phrases, and a dictionary of 18,500 words with all their forms, most of them cut into pieces.
Of the words in everyday sentences it knows about 99 in 100.

All forms come from the Grammatical Dictionary of Polish (SGJP, through Morfeusz 2) or have
been checked against it. It has a BSD licence; the notice stands in `public/data/dictionary.js`. The fonts are Brygada 1918 and
Signika (OFL). Everything else, the sentences, glosses, explanations and word
histories, was written for this site by Claude and reviewed by further, independent
Claude sessions. **No Polish teacher has read it yet.** Histories of words were looked up.

## Working on it

```
node --test                      the tests (Node 22 or later, no packages)
node tools/check-content.js      compiles everything as the page does and warns about what does not add up
node tools/look.js               draws cards of every kind, every page and every story in a browser (needs Playwright)
```

- [CONTENT.md](CONTENT.md): how to write rules, sentences, families, phrases, and how to add a word
- [DESIGN.md](DESIGN.md): how it works and why it is the way it is
- [TUTOR.md](TUTOR.md): Claude as a tutor, and what could come next
- [CLAUDE.md](CLAUDE.md): notes for whoever works on it next, human or not

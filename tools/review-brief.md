# A brief for reviewers

The one that was used last, to be adapted. How it fits into the work: “Reviews” in CLAUDE.md.
The files it speaks of are text files made for the occasion, with numbered lines
(`node tools/cards.js RULE` is a good start for the cards).

---

A small website teaches Polish to one learner, who reads explanations in English and speaks
Finnish well. The point of the site is to show how the language is built: every word comes
apart into prefix, root, suffix and ending, with a word or two under each piece. It also reads
any text the learner brings and points out mistakes, by rules alone. Everything in these files
was written by one non-native author, or is printed by rules this author wrote, and nobody has
checked it. The learner trusts it, so wrong information is worse than missing information.

You are an independent reviewer: an educated native-level editor of Polish who writes good
English (and knows Finnish where a file has Finnish in it), not a cheerleader. Most lines will be
fine. Do not invent problems, and do not skim: read every line of your part.

Every entry has a number (`#12`) that counts from 1 in each file. `*…*` marks Polish inside
English text, `_…_` marks Finnish.

## Word families, dictionary words

`word | meaning | pieces | from | partner | the prefix here | literally … → … | rule | note`

- **meaning**: short, the commonest sense first. Would a small, honest dictionary say this? Is a
  clearly more common sense missing, or a label (vulgar, dated, informal, bookish)?
- **pieces**: what each piece does in this very word. A finding if a piece is cut in the wrong
  place, belongs to another root, or is glossed by something it does not do here. Under a root its
  literal sense may stand even where the word has moved on; that is wanted.
- **from**: the nearest step. **partner**: does it exist, is it the usual one?
- **literally … → …** and **note**: statements about Polish and its history. Are they true?

## Cards

`sentence with {answer|other accepted answer} | translation | wrong choices | note`. The learner sees
the sentence with a gap, the clue and the translation.

- Is the sentence natural, something somebody would really say? Does the translation fit?
- **Is one of the “wrong” choices right as well, in this sentence with this translation? Is there
  another right answer that is not accepted?** That is the worst finding.
- Is what the comment says about a wrong choice true, and does it explain why it does not fit here?
- Are rule texts, tables and notes true as general statements?

## What the site prints by rule

- The proofreader: is what it calls wrong really wrong in this sentence; is the correction good
  Polish; is the reason true and clear to a learner? **A false alarm is the worst finding.**
- The same sentence with another prefix on its verb: the scene may become odd, that is part of the
  game. A finding is a sentence that is ungrammatical or could not be said in any situation.
- What the site says holds a sentence together: is the tie real in this sentence?

## Kinds of finding

**meaning, label, kind** (gender or aspect), **base, partner, pieces, rule, form, unnatural, answer,
comment, alarm, correction, reason, missed, swap, tie, translation, claim, finnish.**
Skip matters of taste, wording preferences, and how much detail is given.

## Output

One finding a line, six fields separated by `^`, into the file named in your task:

    file#number^kind^old text^new text^SURE or UNSURE^why, in a few words

- **old text**: the exact words to be replaced, copied character for character.
- **new text**: what should stand there instead, in the same short style, with “ ” ’ and no dashes. If
  something should simply go, leave it empty and say so in the last field.
- Write findings as you go, not all at the end. End with one line for each part you have read from
  the first line to the last: `# read <file or part> completely`. Say so honestly if you did not.

Your final message: how many findings of each kind, and the five most important ones.

## Limits

Report only. Change nothing outside your own output file, do not run git, do not start other
agents. Work from your own knowledge first; look up only what you doubt (SJP PWN, WSJP,
Wiktionary, NKJP). Put nothing about this project or its owner into a query.

# Claude as a tutor

The site works without Claude and without a connection. This file is about the
part that uses it: what it is for, what it costs, what is checked before an
answer reaches the page, and what could come next.

## The idea

There are two kinds of knowledge on this site.

**What is finite and does not change** is written ahead of time, checked, and
shipped as plain files: the rules, the word families, the 11,500 exercises, a
dictionary with every form of 15,000 words, the reader that takes any text apart,
the proofreader for typical mistakes. It is free, instant, the same every day,
and has been read by more than one pair of eyes. A language model adds nothing to
a declension table except the chance that it is wrong today.

**What is open** cannot be written ahead of time: a sentence you made up, a
question about a card, a sign you photographed, a conversation. That is what
Claude is for. Its answers always stand beside a dotted line and are signed, with
the price under them, so that you can tell the two apart.

There is a third use, and it may be the best value for the tokens: Claude writes
new content ahead of time, the site's own rules sift it, Claude solves what is
left without seeing the answers, and a person reads the rest. What comes out is
the first kind of knowledge.

## What is there

Everything below appears once a key is saved under Settings.

| Where | What you do | What is checked before you see it |
|---|---|---|
| Take apart, any text | have it translated; words the site misread, and up to three things the pieces cannot show | numbers of words and sentences must exist; pieces must spell their word |
| Take apart, a photo | the Polish in it is copied out, and the site's own reader takes over | nothing but the text is taken from the picture |
| Take apart, an unknown word | a page about it: pieces, how the meaning came about, relatives, sentences | pieces must spell the word, or they are left out |
| Take apart, a verb | the sentence with every other prefix the verb can take, and what each one does | the site has to find the verb in the new sentence |
| Take apart, your own writing | each mistake first as a nudge, then the correction, the reason and the rule | corrections must fit the text; rules must exist |
| Under any correction | keep it as a card: your sentence, your mistake, practised until it is gone | the site must be able to read the sentence and find the form |
| Practice, after an answer | ask about the card | |
| Practice, whole sentences | “does my wording work?” | as for your own writing |
| Rules, one rule | more sentences for it, as cards of your own | see “Growing content” |
| Rules, what you mix up | what lies behind your latest forty mistakes | a habit must explain at least two of them; rules must exist |
| Take apart, a text to order | six to nine sentences using the rules and words you need | |
| Talk | a conversation in one of nine scenes, with your lines corrected beside it | as for your own writing |

The proofreader that needs no Claude runs first. In a conversation it shows what
it has found before anything is sent.

## Key, cost, privacy

- **The key** comes from the [Claude Console](https://platform.claude.com/keys/api-keys).
  It is kept in this browser, sent to `api.anthropic.com` and nowhere else, and
  is not part of the copy of your progress that Settings can save. Whoever else
  opens the site needs a key of their own; nobody can use yours. It is still
  wise to make a key only for this site and to give it a spending limit in the
  Console.
- **The model** is Claude Opus 5.6 unless you choose another one. Sonnet 5.6
  costs half. Haiku 5.5 costs next to nothing and made more mistakes in the trial
  below: good for a quick translation, less so for corrections.
- **The cost** stands under every answer, counted from what the API reports. My
  estimate for the default model is 2 to 5 cents a question, a cent or two more for
  the first one after a pause (the 12,000 characters that explain the site to
  Claude are cached for five minutes). A photo adds 1 to 2 cents.
- **The limit** is $5 a month until you change it. When it is reached, the site
  asks nothing more. Answers you have paid for are kept, so opening the same word
  again is free.
- **What is sent**: the text or card in question, and the site's own explanation
  of itself. For new sentences and texts also some words you met lately, for the
  question about your habits the latest forty wrong answers. Nothing about who
  you are.
- Anthropic keeps requests to Opus 5.6 for 30 days. An organization with zero data
  retention cannot use it; the older `claude-opus-5-5` would have to be added to
  the list in `public/js/claude.js`.
- When Claude's safety filters decline a question by mistake, the API passes it on
  to another model by itself (`fallbacks: 'default'` in `claude.js`). The answer
  is then signed by the model that wrote it. Haiku has no such stand-in.

There is no server in between and there should not be one: a key of yours behind a
public page would be anybody's key. There is no SDK either. The site has no
dependencies, and `claude.js` is one `fetch` with the errors spelled out.

## How good is it?

**Not tried yet: a real question with a real key.** I had none. What has been
tried is the refusal of a wrong key by the real API, everything else against a
stand-in, and the questions themselves in a blind trial: 21 questions of all kinds,
about texts with known mistakes and words with known pieces, answered by Claude
models that saw only the question as the site would send it.

- The large model found every planted mistake and invented none. It misunderstood
  one instruction, what to do with a line that is all in English. That question was
  reworded, and a second round of six had no fault.
- The small one overlooked a planted mistake (*zapomniałem o mleko*), did not notice
  that the learner was lost, and copied a letter wrongly from a photo.
- Two questions are newer than the trial: the sentence with other prefixes, and the
  English line under each correction.

To repeat it with your key, and to see what your questions really cost:

```
ANTHROPIC_API_KEY=… node tools/trial.js --live trial --limit 1
```

It asks, checks what can be checked, and writes everything out to be read. It
stops at the given number of dollars.

## Growing content

`tools/grow.js` brings new sentences for the rules.

1. Claude writes sentences for a rule. It sees the rule and the sentences the rule
   has, and must say of each whether it is certain.
2. The site checks each one: the answer has to be a form of its word in the
   tables, the reader has to see exactly that form there, the proofreader must
   have nothing against it, and it must not be a twin of one we have.
3. Claude solves them, without the answers. If it finds another form, would not
   say the sentence, or reads something else in it than the translation says, the
   sentence is out. A second form that is just as right is accepted from then on.
4. Somebody reads what is left and puts it into `public/data`.

The first run went over the core rules: 960 sentences written, 39 stopped by the
site, 2 or 3 marked down by the blind solver, some more thrown out in the reading,
about 915 kept. The core rules went from ten sentences each to twenty.

```
node tools/grow.js                      how many sentences each rule has, the poorest first
ANTHROPIC_API_KEY=… node tools/grow.js --live grown LOC GEN:negation --n 12 --limit 2
```

I estimate about ten cents a rule. “More sentences” on the Rules page does the same
for one rule in the browser, and keeps them as cards of your own.

If you would rather sign in than make a key for the command line:

```
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
ANTHROPIC_API_KEY=$(ant auth print-credentials --access-token) node tools/grow.js --live grown LOC
```

## What could come next

In the order in which I would do it.

1. **Use it for two weeks, then look at the numbers.** Which of the features above do
   you open twice? What does a week cost? Everything below depends on that.
2. **Sentences for one mix-up.** The site knows which two things you take for each
   other (“accusative or instrumental”, “*wy-* or *przy-*”). Claude could write
   eight sentences in which exactly these two compete. The path is there: it is
   `Tutor.sentences` with a pair in place of a rule, and the same checks.
3. **A letter a week.** The text to order already knows your rules and words. If you
   answered it in Polish, the correction and the cards from it would close the
   circle: read, write, practise what went wrong, meet it again next week.
4. **Second opinion on the content.** The reviews of this site were done by several
   independent Claude sessions with a written brief (see CLAUDE.md), and each found
   things the one before had missed. Cards you mark with “Something off?” are the
   best place to start the next one: Settings copies the list.
5. **More of the third kind.** Sentences for the word families are the thinnest
   part: most members have one. The checks of `grow.js` would work for them with
   small changes. At half the price through the Batch API, if there are many.

What I would not do:

- **Let Claude mark ordinary answers.** The tables do it at once, for nothing, and
  are right.
- **Make up cards while you practise.** A card without a check teaches a mistake
  sooner or later, and the wait would spoil the rhythm.
- **Ask it for word histories.** They sound best when they are invented. The
  question tells Claude to say so when it does not know, and the stories the site
  tells on its own were each looked up.
- **Hide the grammar behind it.** You wanted to see how the language is built. A
  tutor who always knows the answer is a fine way not to learn that.

## Changing a question

All questions stand in `public/js/tutor.js`, each with the shape of its answer and a
`clean()` that throws away what does not hold up. `public/js/ask.js` draws the
answers, `public/js/claude.js` talks to the API.

1. Change the question.
2. `node --test tests/claude.test.js` (runs against a stand-in, no key needed).
3. `node tools/trial.js --print DIR` writes the questions as text files. Read one as
   if you were Claude: is everything there that you would need to know?
4. `node tools/trial.js --live DIR` with a key, or put answers from elsewhere into
   `DIR` and use `--read DIR`.

The text at the top is the same for all questions, down to the byte. That is what
makes it cheap: change it rarely, and never put anything into it that differs from one
question to the next.

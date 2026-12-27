/* ═══════════════════════════════════════════════════════════════
   data/sentences.js — Module: Sentences (zdania)

   What holds a sentence together once the endings are right: how one
   sentence is hung onto another, who is to do what somebody wants,
   what would happen if, what is known already and what is news.

   Many of these cards are choices, because the choice is what there is
   to learn: swój or jego, nie wolno or nie trzeba, że or żeby. A "read"
   card asks what follows from a sentence, and each wrong answer brings
   the Polish that would have said it.

   A wrong choice may bring a comment: o: [['i', 'Why not *i*.'], 'ale'].
   Typed cards take the same list, for the mistakes one is bound to make.
   ═══════════════════════════════════════════════════════════════ */

PL.module('sentences', {
  t: 'Sentences', pl: 'Zdania',
  blurb: 'What holds them together: *który*, *żeby*, *gdyby*, *swój*, word order.',
  intro: 'The endings say what each word is doing. This section is about the next step: how one sentence is hung onto another, how to say what somebody else should do and what would happen if, whose things they are, and why the same words stand in another order tomorrow.',
});

PL.groups('sentences', [
  { id: 'JOIN', t: 'Joined sentences', pl: 'zdania złożone', intro: 'The words that tie two sentences into one. There is a comma before nearly all of them, and none of them can be left out, as English does in “the film I like” or “he said he was ill”.' },
  { id: 'WILL', t: 'Wishes and conditions', pl: 'życzenia i warunki', intro: 'What one has to do, what somebody else should do, and what would happen if. Here a form in *-ł* often has nothing to do with the past.' },
  { id: 'MEANT', t: 'What is meant', pl: 'szyk, „swój”, porównania', intro: 'Small signals that say what is news, whose it is, and what it is compared with. Miss them and you understand every word, but not the sentence.' },
  { id: 'SHORT', t: 'Said in fewer words', pl: 'imiesłowy i rzeczowniki odsłowne', intro: 'Ways to fold a whole sentence into one word: what was done, after doing it, while doing it. You meet them mostly in writing, on signs and in the news.' },
]);

/* ══ Rules ══ */

PL.rules('sentences', 'JOIN', {
  'SEN:and': { o: 1, f: 3, t: 'Two words for “and”, two for “but”: *i, a, ale, tylko*',
    x: '*i* adds one thing to another: *Ania śpiewa i tańczy*. *a* sets two things side by side because they differ: *Ania śpiewa, a Marek tańczy* (Ania sings and Marek dances). It is also the “and” of *a potem* (and then), *a nawet* (and even) and *a także* (and also). “But” is mostly *ale*. After a denial, where the right thing is put in place of the wrong one, it is mostly *tylko*, sometimes *ale*, in books also *lecz*: *To nie pies, tylko wilk* (not a dog but a wolf). The other way round it is *a nie*: *Kup chleb, a nie bułki*.' },
  'SEN:ktory': { o: 4, f: 3, pattern: 'adj', t: 'Who, which, that: *który, która, które*',
    x: '*który* hangs a second sentence onto a noun, and it looks both ways. Gender and number come from the noun before it: *film, który… · książka, która… · okno, które…* The case comes from its own job in its own sentence: *miasto, o którym śnię* (*śnić o* wants the locative), *miasto, którego nie znam* (the verb is denied). A preposition goes in front of it, there is always a comma, and it can never be left out as in “the film I like”. “Whose” is *którego*, *której* or *których* with the thing right after it: *sąsiad, którego pies szczeka*.' },
  'SEN:said': { o: 8, f: 3, t: '*Powiedział, że jest chory*: he said he was ill',
    x: 'What somebody said, knew or thought keeps the tense it had at the time. “I am ill,” he said: *Powiedział, że **jest** chory*. English moves it into the past, he said he *was* ill; Polish leaves it alone. In the same way *Obiecał, że zadzwoni* (he promised he would call: he said “I will call”). “Whether” is *czy*: *Zapytała, czy pada* (she asked if it was raining). And *że* is never left out.' },
  'SEN:to-ze': { o: 9, f: 2, t: 'A place held for a sentence: *o tym, że … od tego, czy …*',
    x: 'A preposition or a verb wants something in the right case. If a whole sentence follows, a small *to* stands in for it and takes the ending: *Nie wiem nic o tym, co się stało* (about that, what happened), *Decyzja zależy od tego, kto zapłaci* (on that, who will pay). *To, co…* is “what, the thing that”. After many verbs the *to* can go when *że* follows, and its preposition goes with it: *Cieszę się, że przyszliście* (I’m glad that you came), *Boję się, że nie zdążymy*. English mostly leaves the place empty. Which form it is, you read off the word before, as always: what case does it want?' },
  'SEN:when': { o: 11, f: 2, t: '*kiedy, zanim, aż, odkąd*: when, before, until, since',
    x: '*kiedy, gdy* when · *jak* when, if (in speech) · *zanim* before · *jak tylko, gdy tylko* as soon as · *odkąd* ever since · *dopóki* as long as · *aż* and *dopóki nie* until. The *nie* in *dopóki nie* denies nothing: *Poczekaj, dopóki nie wrócę* = wait until I’m back. What is still to come is in the future in both halves, where English has a present: *Kiedy wrócę, zjemy* = when I get back, we’ll eat.' },
  'SEN:pairs': { o: 13, f: 2, t: 'Words that come in pairs: *ani … ani, albo … albo*',
    x: '*i … i* both … and · *ani … ani* neither … nor, and the verb still gets its *nie*: *Nie mam ani czasu, ani ochoty* · *albo … albo* either … or · *nie tylko …, ale też* not only … but also · *raz … raz* one moment … the next · *co prawda …, ale* it’s true that …, but · *zarówno …, jak i* both … and, in writing. In a question that asks which of the two, “or” is *czy*: *Dziś czy jutro?*' },
});

PL.rules('sentences', 'WILL', {
  'SEN:trzeba': { o: 2, f: 3, t: '*trzeba, można, wolno*: nobody is the subject',
    x: 'These words have no subject, and an infinitive follows: *trzeba* one has to · *można* one can · *wolno* one is allowed to, *nie wolno* one must not · *warto* it is worth it · *da się* it can be done · *wypada* it is the proper thing. With *widać* and *słychać*, one can see and hear, it is a thing that follows: *Widać góry*. English says “you” or “we”: *Trzeba kupić mleko* = we need to buy milk. The past adds *było*, the future *będzie*: *Trzeba było zadzwonić* (you should have called). Only *da się* and *wypada* have forms of their own: *dało się, wypadało*. Mind the denial: *nie trzeba* is “you don’t have to”, not “you mustn’t”.' },
  'SEN:zeby': { o: 6, f: 3, pattern: 'zeby', t: 'Wanting somebody to do it: *Chcę, żebyś przyszedł*',
    x: 'If the one who wants is the one who does, the infinitive is enough: *Chcę przyjść* (I want to come). If somebody else is to do it, it takes *żeby* and the form in *-ł*: *Chcę, żebyś przyszedł* (I want you to come). The ending that says who sits on *żeby*, and nothing about it is past. It is the same after *prosić*, *ważne* and *mówić* (tell somebody to), and for a purpose: *Daj mi klucz, żebym mógł wejść* (so that I can get in). So *mówi, że* reports what is so, *mówi, żeby* what should be done.' },
  'SEN:niech': { o: 12, f: 2, t: '*niech*: let him, have her, may they',
    x: 'A command for somebody who is not “you” is *niech* and the ordinary “he, she” or “they” form: *Niech spróbuje* (let him try), *Niech sami za to zapłacą* (let them pay for it themselves). *pan* and *pani* go with the “he, she” form and *państwo* with “they”, so this is also how you ask strangers: *Niech pani spróbuje*. It makes wishes, *Niech wygra najlepszy!* (may the best one win), and with “I” it asks for a moment: *Niech pomyślę* (let me think).' },
  'SEN:gdyby': { o: 14, f: 2, pattern: 'zeby', t: 'What would be, and what may be: *gdyby, jeśli*',
    x: 'What is not so takes *gdyby*, and *by* again in the other half: *Gdybym znał jej adres, napisałbym do niej* (if I knew her address, I’d write to her, but I don’t). The ending that says who sits on *gdyby*; the verb beside it has only its *-ł*. “If I had” and “if I had had” are the same in Polish. What may well happen takes *jeśli*, in speech *jak*, with the ordinary tense, and that is the future if it is still to come: *Jeśli znajdę adres, napiszę do niej*. *jakby* is “as if”, and in speech also another *gdyby*: *Jakbyś miał czas, wpadnij*.' },
});

PL.rules('sentences', 'MEANT', {
  'SEN:order': { o: 3, f: 3, q: 'Which question does it answer?', t: 'What is new comes last: *Tort zjadł Marek*',
    x: 'The endings say who does what, so the order is free for something else. (Only where the two forms look alike does the first one count as the doer: *Autobus wyprzedził samochód*, the bus overtook the car.) A Polish sentence begins with what we are talking about anyway and ends with the news. *Marek zjadł tort* tells you about Marek: what did he eat? *Tort zjadł Marek* tells you about the cake: who ate it? It was Marek. English does this with its voice, “*Marek* ate the cake”, or turns the sentence round: “the cake was eaten by Marek”.' },
  'SEN:the': { o: 5, f: 2, t: '“a” and “the”: *Na stole leży książka*',
    x: 'Polish has no “a” and no “the”, but it is not lost for them. What is known comes early, what is new comes late: *Książka leży na stole* (the book is on the table), *Na stole leży książka* (there is a book on the table). When it has to be clear, *ten* points at a thing we know, and *jakiś* says “some … or other”: *Szuka cię jakaś pani* (some woman is looking for you).' },
  'SEN:swoj': { o: 7, f: 3, wants: 'a form of *swój*', t: '*swój*: one’s own, whoever that is',
    x: 'If a thing belongs to the subject of the sentence, then my, your, his, her, our and their are all *swój*: *Weź swój bilet, Kocha swoją pracę, Mają swoje problemy*. For I and you *mój* and *twój* will do as well. For he, she and they it matters: *Kocha jego żonę* is somebody else’s wife. *swój* takes the endings of *mój*. It looks back at the subject, or at the unnamed “one” of *trzeba* and *można*: *Trzeba znać swoje prawa*. So it cannot belong to the subject itself: *Ich dom jest duży*.' },
  'SEN:than': { o: 10, f: 2, pattern: 'than', t: 'Comparing: *niż, od, coraz, im … tym*',
    x: '“Than” is *niż*, and what follows stays in the case it would have by itself: *Kasia jest wyższa niż ja*. Or it is *od* with the genitive: *Kasia jest wyższa ode mnie*. Before a whole sentence only *niż* will do: *Było gorzej, niż mówili*. *coraz* means more and more (*coraz trudniej*), *im … tym* is the … the (*im trudniej, tym ciekawiej*), *jak naj-* as … as possible, and “much” before a comparative is *o wiele* or *dużo*.' },
});

PL.rules('sentences', 'SHORT', {
  'SEN:passive': { o: 15, f: 2, pattern: 'passive', t: 'Done to it: *został* or *jest*, and *-ny, -ty*',
    x: 'With *zostać* the participle tells what happened: *Okno zostało wybite* (the window was broken, somebody did that). With *być* it tells how things are: *Okno jest wybite* (the window is broken), or, from an imperfective verb, what is going on: *Most jest budowany* (is being built). The participle takes the endings of an adjective, and whoever did it comes after *przez* in the accusative: *wybite przez wiatr* (by the wind). In conversation Polish mostly does without: *Wybili okno*.' },
  'SEN:vn': { o: 16, f: 2, pattern: 'vn', t: 'A noun for a whole sentence: *przed spaniem*',
    x: 'For “after arriving, before sleeping, without asking” Polish has a preposition and the noun of the action: *po przyjeździe, przed spaniem, bez pytania*. The noun in *-nie, -cie* takes its endings like *mieszkanie*, and what the verb has in the accusative now stands in the genitive: *czytać gazetę*, but *czytanie gazety*. *do* with such a noun is often “to be done”: *coś do picia* (something to drink), *nie do wytrzymania* (unbearable, “not to be borne”).' },
  'SEN:ac': { o: 18, f: 1, pattern: 'ac', t: 'While doing it: *-ąc*',
    x: 'Add *-c* to the “they” form of an imperfective verb, *pływają → pływając*, and you get “while swimming” or “by swimming”. It never changes. With *nie* it is “without” or simply “not”: *nie pytając* (without asking), *nie znając* (not knowing). Both things have to be done by the same person: *Jedząc obiad, zadzwonił telefon* is a famous mistake, in which the telephone eats lunch. Only set phrases are free of that: *krótko mówiąc* (in short), *sądząc po* (judging by). For what came first, books have *-wszy* and *-łszy*: *napisawszy list* (having written the letter). That one you only need to recognise.' },
});

/* ══ Tables ══ */

PL.pattern('zeby', {
  t: 'The ending that says who sits on *żeby* and *gdyby*', kind: 'grid',
  head: ['who', '*żeby*: so that', '*gdyby*: if … did'],
  rules: [null, 'SEN:zeby', 'SEN:gdyby'],
  rows: [
    ['ja', 'I', 'żebym grał, żebym grała', 'gdybym grał, gdybym grała'],
    ['ty', 'you', 'żebyś grał, żebyś grała', 'gdybyś grał, gdybyś grała'],
    ['on, ona', 'he, she', 'żeby grał, żeby grała', 'gdyby grał, gdyby grała'],
    ['my', 'we', 'żebyśmy grali, żebyśmy grały', 'gdybyśmy grali, gdybyśmy grały'],
    ['wy', 'you, several', 'żebyście grali, żebyście grały', 'gdybyście grali, gdybyście grały'],
    ['oni, one', 'they', 'żeby grali, żeby grały', 'gdyby grali, gdyby grały'],
  ],
  note: 'If the same person wants it and does it, there is no ending and no *-ł*: *Chcę grać. Przyszedłem, żeby grać.*',
});

PL.pattern('than', {
  t: 'Ways of comparing', kind: 'list',
  rows: [
    ['niż', 'than: *Lubię psy bardziej niż koty*'],
    ['od', 'than, with the genitive: *szybszy od konia*'],
    ['tak … jak', 'as … as: *tak duży jak dom*'],
    ['coraz', 'more and more: *coraz dalej*'],
    ['im … tym', 'the … the: *im starszy, tym mądrzejszy*'],
    ['jak naj-', 'as … as possible: *jak najdalej*'],
    ['o wiele, dużo', 'much, before a comparative: *dużo dalej*'],
    ['ze wszystkich', 'of all: *najstarszy ze wszystkich*'],
  ],
});

PL.pattern('passive', {
  t: 'The participle, and its endings', kind: 'list', en: true,
  rows: [
    ['*-ać → -any*', '*wydać → wydany, sprzedać → sprzedany*'],
    ['*-ić, -yć → -ony*', '*kupić → kupiony, skończyć → skończony*, but *otworzyć → otwarty*'],
    ['*-ść, -źć → -ony*', '*przynieść → przyniesiony, znaleźć → znaleziony*'],
    ['*-nąć → -nięty*', '*wyciągnąć → wyciągnięty*'],
    ['*-ąć* and short verbs → *-ty*', '*zdjąć → zdjęty, umyć → umyty, wypić → wypity*'],
    ['he, she, it', '*kupiony, kupiona, kupione*'],
    ['they', '*kupione*, and with a man among them *wydani, kupieni, umyci*'],
  ],
});

PL.pattern('vn', {
  t: 'The noun of the action, and its endings', kind: 'list', en: true,
  rows: [
    ['*-ać → -anie*', '*pisać → pisanie, spać → spanie*'],
    ['*-ić, -yć, -eć → -enie*', '*palić → palenie, uczyć → uczenie, myśleć → myślenie*'],
    ['*-nąć, -ąć → -nięcie, -ęcie*', '*zamknąć → zamknięcie, zacząć → zaczęcie*'],
    ['short verbs → *-cie*', '*pić → picie, żyć → życie, myć → mycie*'],
    ['*-ść → -ście*', '*wyjść → wyjście, przejść → przejście*'],
    ['after *do, bez, od*', '*do pisania, bez spania, od palenia*'],
    ['after *przed, z*', '*przed pisaniem, z pisaniem*'],
    ['after *po, przy, w*', '*po pisaniu, przy myciu, w życiu*'],
  ],
});

PL.pattern('ac', {
  t: 'From “they” to *-ąc*', kind: 'list',
  rows: [
    ['robić', '*robią → robiąc*'],
    ['pisać', '*piszą → pisząc*'],
    ['brać', '*biorą → biorąc*'],
    ['jeść', '*jedzą → jedząc*'],
    ['pracować', '*pracują → pracując*'],
    ['myć się', '*myją się → myjąc się*'],
  ],
});

/* ══ i, a, ale, tylko ══ */

PL.items('SEN:and', [
  { type: 'choice', s: 'Ja piję kawę, {a} Marek herbatę.', t: 'I drink coffee and Marek tea.', o: [['i', '*i* only adds. Here the two are set against each other.'], 'tylko', 'więc'] },
  { type: 'choice', s: 'Kupiłam chleb {i} masło.', t: 'I bought bread and butter.', o: [['a', '*a* would set them against each other. Here one thing is added to the other.'], 'ale', 'tylko'] },
  { type: 'choice', s: 'To nie jest kot, {tylko} lis.', t: 'That’s not a cat but a fox.', o: ['i', 'ani', 'więc'] },
  { type: 'choice', s: 'Zupa jest tania, {ale} smaczna.', t: 'The soup is cheap but tasty.', o: [['tylko', '*tylko* puts the right thing in place of a wrong one, after a *nie*. Or it adds a drawback: *tania, tylko za słona* (too salty). Tasty is no drawback.'], 'ani', 'więc'] },
  { type: 'choice', s: '{A} ty? Skąd jesteś?', t: 'And you? Where are you from?', o: [['I', 'A question that is handed on to the other one opens with *A*.'], 'Ale', 'Tylko'] },
  { type: 'choice', s: 'Mam na imię Zofia, {a} nie Zosia.', t: 'My name is Zofia, not Zosia.', o: [['tylko', 'That needs the denial first: *nie Zosia, tylko Zofia*.'], 'i', 'ale'] },
  { type: 'choice', s: 'Umyj zęby {i} idź spać.', t: 'Brush your teeth and go to bed.', o: [['a', '*a* sets two things against each other. Here one simply follows the other.'], 'ale', 'tylko'] },
  { type: 'choice', s: 'Spotkanie nie jest w poniedziałek, {tylko} we wtorek.', t: 'The meeting isn’t on Monday but on Tuesday.', o: ['i', 'więc', 'ani'] },
  { type: 'choice', s: 'Ania ma pięć lat, {a} jej brat siedem.', t: 'Ania is five and her brother is seven.', o: [['i', 'Two people, two ages: they are set side by side, and that is *a*.'], 'tylko', 'więc'] },
  { type: 'choice', s: 'Nie jestem zmęczony, {tylko} głodny.', t: 'I’m not tired, I’m hungry. (a man)', o: ['i', 'więc', 'ani'] },
  { type: 'choice', s: 'Pada deszcz, {a} my nie mamy parasola.', t: 'It’s raining, and we haven’t got an umbrella.', o: [['i', '*i my* would be “we too”. The rain and the missing umbrella are set against each other.'], 'tylko', 'ani'] },
  { type: 'choice', s: 'Weź ciepły sweter {i} czapkę.', t: 'Take a warm sweater and a hat.', o: [['a', 'Nothing is set against anything here: take both.'], 'ale', 'tylko'] },
  { type: 'choice', s: 'Ten parasol jest mój, {a} tamten twój.', t: 'This umbrella is mine and that one is yours.', o: [['i', 'This one and that one, mine and yours: two things that differ take *a*.'], 'tylko', 'więc'] },
]);

/* ══ Who, which, that ══ */

PL.items('SEN:ktory', [
  ['który', 'To jest ta kobieta, {która} mieszka obok.', 'This is the woman who lives next door.'],
  ['który', 'Gdzie jest książka, {którą} czytałam?', 'Where’s the book I was reading?'],
  ['który', 'Kim jest ten człowiek, {który} tam stoi?', 'Who is that man standing over there?'],
  ['który', 'To jest film, o {którym} ci mówiłem.', 'This is the film I told you about.'],
  ['który', 'Ludzie, {którzy} tu mieszkają, są bardzo mili.', 'The people who live here are very nice.'],
  ['który', 'Mam przyjaciela, {którego} znam od dziecka.', 'I have a friend I’ve known since I was a child.'],
  ['który', 'To jest ten pies, {którego} się boję.', 'That’s the dog I’m afraid of.', { n: '*bać się* wants the genitive.' }],
  ['który', 'Dziewczyna, z {którą} rozmawiałeś, to moja siostra.', 'The girl you were talking to is my sister.'],
  ['który', 'Dzieci, {które} bawią się na podwórku, chodzą do naszej szkoły.', 'The children playing in the yard go to our school.'],
  ['który', 'To jest dom, w {którym} się urodziłem.', 'This is the house I was born in.'],
  ['który', 'Książki, {których} szukasz, stoją na półce.', 'The books you’re looking for are on the shelf.', { n: '*szukać* wants the genitive.' }],
  ['który', 'Kobieta, {której} pomogliśmy, przyniosła nam ciasto.', 'The woman we helped brought us a cake.', { n: '*pomóc* wants the dative.' }],
  ['który', 'Sąsiad, {którego} pies ciągle szczeka, wyjechał na urlop.', 'The neighbour whose dog is always barking has gone on holiday.', { n: '“Whose” is the genitive: *pies sąsiada*, the neighbour’s dog.' }],
  ['który', 'Kolega, {któremu} pożyczyłem rower, jeszcze go nie oddał.', 'The friend I lent my bike to hasn’t given it back yet.'],
  ['który', 'Gdzie jest nóż, {którym} kroiłaś chleb?', 'Where’s the knife you were cutting the bread with?'],
  ['który', 'Miasta, {które} zwiedziliśmy, były piękne.', 'The cities we visited were beautiful.'],
  ['który', 'To są przyjaciele, z {którymi} jeździmy w góry.', 'These are the friends we go to the mountains with.'],
  ['który', 'Lubię ludzi, na {których} można polegać.', 'I like people you can rely on.', { n: '*polegać na* wants the locative.' }],
  { type: 'read', q: 'Who lives in Gdańsk?', s: 'Siostra Marka, który mieszka w Gdańsku, jest lekarką.', a: 'Marek', o: [['his sister', 'Siostra Marka, która mieszka w Gdańsku, jest lekarką.'], ['both of them', 'Marek i jego siostra, którzy mieszkają w Gdańsku, są lekarzami.']], t: 'The sister of Marek, who lives in Gdańsk, is a doctor.' },
  { type: 'read', q: 'Who plays the violin?', s: 'Znam córkę sąsiada, która gra na skrzypcach.', a: 'the daughter', o: [['the neighbour', 'Znam córkę sąsiada, który gra na skrzypcach.'], ['both of them', 'Znam sąsiada i jego córkę, którzy grają na skrzypcach.']], t: 'I know the neighbour’s daughter who plays the violin.' },
  { type: 'read', q: 'What needs repairing?', s: 'Kupiliśmy krzesła i stół, który trzeba naprawić.', a: 'the table', o: [['the chairs', 'Kupiliśmy stół i krzesła, z których każde trzeba naprawić.'], ['the chairs and the table', 'Kupiliśmy krzesła i stół, które trzeba naprawić.']], t: 'We’ve bought some chairs, and a table that needs repairing.' },
]);

/* ══ He said he was ill ══ */

const AS_ENGLISH = 'That is how English would do it. Polish keeps what was said at the time';
PL.items('SEN:said', [
  ['być', 'Powiedziała, że {jest} zmęczona.', 'She said she was tired.', { n: 'What she said was *Jestem zmęczona*.', o: [['była', `${AS_ENGLISH}: *Jestem zmęczona*. With *była* she would have said “I was tired”.`], 'będzie', 'byłaby'] }],
  ['przyjść', 'Obiecała, że {przyjdzie}.', 'She promised she would come.', { n: 'What she said was *Przyjdę*.', o: [['przyszłaby', `${AS_ENGLISH}: *Przyjdę*.`], 'przyszła', 'przychodziła'] }],
  ['mieć', 'Nie wiedziałem, że {masz} psa.', 'I didn’t know you had a dog.', { o: [['miałeś', `${AS_ENGLISH}, and you still have the dog.`], 'miałbyś', 'miej'] }],
  ['być', 'Myślałam, że {jesteś} w domu.', 'I thought you were at home. (right then)', { o: [['byłeś', `${AS_ENGLISH}: I thought *Jest w domu*.`], ['byłaś', `${AS_ENGLISH}: I thought *Jest w domu*.`], 'byłabyś', 'bądź'] }],
  ['mówić', 'Zapytał, czy {mówię} po polsku.', 'He asked if I spoke Polish.', { n: 'What he said was *Czy mówisz po polsku?*', o: [['mówiłem', `${AS_ENGLISH}: *Czy mówisz po polsku?*`], ['mówiłam', `${AS_ENGLISH}: *Czy mówisz po polsku?*`], 'mówiłbym', 'mów'] }],
  ['wrócić', 'Nie powiedzieli, kiedy {wrócą}.', 'They didn’t say when they would be back.', { o: [['wróciliby', `${AS_ENGLISH}: *Wrócimy o …*`], 'wrócili', 'wracają'] }],
  ['płakać', 'Widziałem, że {płacze}.', 'I saw that she was crying.', { o: [['płakała', 'With *płakała* the tears are over already: I saw that she had been crying.'], 'płakałaby', 'płacz'] }],
  ['pomóc', 'Obiecali, że nam {pomogą}.', 'They promised they would help us.', { n: 'What they said was *Pomożemy wam*.', o: [['pomogliby', `${AS_ENGLISH}: *Pomożemy wam*.`], 'pomogli', 'pomagali'] }],
  ['uczyć się', 'Napisała, że {uczy się} fińskiego.', 'She wrote that she was learning Finnish.', { o: [['uczyła się', `${AS_ENGLISH}: *Uczę się fińskiego*.`], 'uczyłaby się', 'uczyć się'] }],
  ['sprzedać', 'Powiedzieli, że {sprzedali} dom.', 'They said they had sold the house.', { n: 'What they said was *Sprzedaliśmy dom*. What was past at the time stays past.', o: ['sprzedają', 'sprzedadzą', 'sprzedaliby'] }],
  ['mieszkać', 'Nie pamiętałem, gdzie {mieszkasz}.', 'I couldn’t remember where you lived. (and still do)', { o: [['mieszkałeś', `${AS_ENGLISH}, and you still live there.`], ['mieszkałaś', `${AS_ENGLISH}, and you still live there.`], 'mieszkałbyś', 'mieszkaj'] }],
  ['być', 'Dawniej ludzie myśleli, że Ziemia {jest} płaska.', 'People used to think the Earth was flat.', { n: 'What they thought was *Ziemia jest płaska*.', o: [['była', `${AS_ENGLISH}: *Ziemia jest płaska*.`], 'będzie', 'byłaby'] }],
  ['chcieć', 'Zapytaliśmy ją, czego {chce}.', 'We asked her what she wanted.', { o: [['chciała', `${AS_ENGLISH}: *Czego chcesz?*`], 'chciałaby', 'chciej'] }],
  ['czekać', 'Zadzwoniła, że już na nas {czeka}.', 'She called to say she was already waiting for us.', { o: [['czekała', `${AS_ENGLISH}: *Już na was czekam*.`], 'czekałaby', 'czekaj'] }],
  ['być', 'Mówiłam ci, że {będzie} padać!', 'I told you it was going to rain!', { o: [['było', `${AS_ENGLISH}: *Będzie padać*.`], 'jest', 'byłoby'] }],
  { type: 'read', q: 'What did he say?', s: 'Powiedział, że był chory.', a: '“I was ill.”', o: [['“I am ill.”', 'Powiedział, że jest chory.'], ['“I will be ill.”', 'Powiedział, że będzie chory.']], t: 'He said he had been ill.' },
  { type: 'read', q: 'What did she say?', s: 'Powiedziała, że wyjeżdża.', a: '“I’m leaving.”', o: [['“I’ve left.”', 'Powiedziała, że wyjechała.'], ['“I may leave.”', 'Powiedziała, że może wyjedzie.']], t: 'She said she was leaving.' },
]);

/* ══ A place held for a sentence ══ */

const FORMS_OF_TO = ['to', 'tego', 'temu', 'tym'];
PL.items('SEN:to-ze', [
  ['to', 'Opowiedz mi o {tym}, co widziałeś.', 'Tell me about what you saw.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Wszystko zależy od {tego}, czy zdążymy.', 'It all depends on whether we make it in time.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Chodzi o {to}, że nie mamy czasu.', 'The point is that we haven’t got the time.', { lem: 'ten', o: FORMS_OF_TO, n: '*chodzić o* wants the accusative: “it goes about that …”.' }],
  ['to', 'Nie zgadzam się z {tym}, co mówisz.', 'I don’t agree with what you’re saying.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Zacznijmy od {tego}, kto co lubi.', 'Let’s start with who likes what.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Dzięki {temu}, że wstaliśmy wcześnie, zobaczyliśmy wschód słońca.', 'Because we got up early, we saw the sunrise.', { lem: 'ten', o: FORMS_OF_TO, n: '“Thanks to that, that we got up early”.' }],
  ['to', 'Zależy mi na {tym}, żebyś był szczęśliwy.', 'It matters to me that you’re happy. (to a man)', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Boję się {tego}, co będzie.', 'I’m afraid of what will happen.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Nie mogę się przyzwyczaić do {tego}, że tak wcześnie robi się ciemno.', 'I can’t get used to it getting dark so early.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Myślę o {tym}, żeby zmienić pracę.', 'I’m thinking of changing jobs.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', '{To}, co mówisz, jest bardzo ciekawe.', 'What you’re saying is very interesting.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Problem polega na {tym}, że nikt nie ma klucza.', 'The problem is that nobody has a key.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Poza {tym}, że pada, wszystko jest w porządku.', 'Apart from the fact that it’s raining, everything is fine.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Dziękuję za {to}, że jesteś.', 'Thank you for being here.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Pamiętaj o {tym}, że jutro jest święto.', 'Remember that tomorrow is a holiday.', { lem: 'ten', o: FORMS_OF_TO }],
  ['to', 'Nie ma nic złego w {tym}, że pytasz.', 'There’s nothing wrong with asking.', { lem: 'ten', o: FORMS_OF_TO, n: '“… in that, that you ask”.' }],
]);

/* ══ When, before, until, since ══ */

PL.items('SEN:when', [
  ['znaleźć', 'Zadzwonię, kiedy {znajdę} klucze.', 'I’ll call when I find the keys.', { o: [['znajduję', 'English has a present here, but the keys are still lost: the future.'], 'znalazłem', 'znajdź'] }],
  ['wyjść', 'Zanim {wyjdziesz}, zgaś światło.', 'Turn off the light before you go out.', { o: [['wyjść', 'After *zanim* somebody has to do it, so the verb needs a person.'], ['wychodzisz', 'That is going out now, or every day. This time is still to come: the future.'], 'wyszedłeś'] }],
  ['dorosnąć', 'Kiedy {dorosnę}, będę lekarzem.', 'When I grow up, I’ll be a doctor.', { o: [['dorastam', 'That is being in the middle of growing up. What counts here is the day it is done, and that is still to come.'], 'dorosłem', 'dorosnąć'] }],
  ['przestać', 'Pójdziemy, jak tylko {przestanie} padać.', 'We’ll go as soon as it stops raining.', { o: [['przestaje', 'English has a present here, but it is still raining: the future.'], 'przestało', 'przestać'] }],
  ['dojechać', 'Napisz, jak {dojedziesz}.', 'Text me when you get there.', { o: [['dojechałeś', 'That would ask for a report: “write to me how you got there”.'], ['dojeżdżasz', 'You are not there yet: the future.'], 'dojedź'] }],
  ['skończyć', 'Poczekaj, aż {skończę}.', 'Wait until I’ve finished.', { o: [['skończyłem', 'English has a past here, but it isn’t done yet: the future.'], 'kończę', 'skończyć'] }],
  ['zapytać', 'Nikt ci nie powie, dopóki nie {zapytasz}.', 'Nobody will tell you until you ask.', { n: '“As long as you don’t ask”: that is where the *nie* comes from.', o: ['zapytałeś', 'zapytaj', 'zapytać'] }],
  ['przyjść', 'Gdy {przyjdzie} wiosna, pojedziemy nad morze.', 'When spring comes, we’ll go to the seaside.', { o: [['przychodzi', 'That goes with every spring there is: “whenever spring comes, we go”. This is one that is still to come.'], 'przyszła', 'przyjść'] }],
  ['wyschnąć', 'Nie wchodź, dopóki podłoga nie {wyschnie}.', 'Don’t come in until the floor is dry.'],
  ['zadzwonić', 'Zanim {zadzwoni} listonosz, pies już szczeka.', 'Before the postman even rings, the dog is already barking.'],
  ['otworzyć', 'Zamknij okno, zanim {otworzysz} klatkę.', 'Close the window before you open the cage.'],
  ['wysiąść', 'Załoga czeka, aż wszyscy {wysiądą}.', 'The crew waits until everyone has got off.'],
  ['przejść', 'Odkąd Józef {przeszedł} na emeryturę, ciągle łowi ryby.', 'Ever since Józef retired, he’s been fishing all the time.'],
  ['spadać', 'Kiedy {spada} ciśnienie, boli mnie głowa.', 'When the air pressure drops, I get a headache.'],
  ['dostać', 'Oddam ci, jak {dostanę} wypłatę.', 'I’ll pay you back when I get paid.'],
  ['przeprosić', 'Nie odezwę się do ciebie, dopóki mnie nie {przeprosisz}.', 'I won’t speak to you until you apologise.'],
  ['mieszkać', 'Dopóki {mieszkasz} z nami, zmywasz po sobie.', 'As long as you live with us, you wash up after yourself.'],
  ['usiąść', 'Gdy tylko {usiądę}, dzwoni telefon.', 'As soon as I sit down, the phone rings.'],
  ['zasnąć', 'Obejrzymy to, jak dzieci {zasną}.', 'We’ll watch it when the kids are asleep.'],
  ['zagotować', 'Wrzuć makaron, kiedy woda się {zagotuje}.', 'Put the pasta in when the water boils.'],
  { type: 'choice', s: 'Umyj ręce, {zanim} zaczniesz jeść.', t: 'Wash your hands before you start eating.', o: ['odkąd', 'dopóki', 'jak tylko'] },
  { type: 'choice', s: '{Odkąd} mieszkamy w Polsce, codziennie jemy zupę.', t: 'Ever since we moved to Poland, we’ve had soup every day.', o: ['Zanim', 'Jak tylko', 'Dopóki nie'] },
  { type: 'choice', s: '{Dopóki} jest ciepło, śpimy w namiocie.', t: 'As long as it’s warm, we sleep in the tent.', o: [['Odkąd', 'That is “ever since”.'], 'Zanim', 'Aż'] },
  { type: 'choice', s: '{Jak tylko} usłyszałem muzykę, zacząłem tańczyć.', t: 'As soon as I heard the music, I started dancing. (a man)', o: ['Zanim', 'Dopóki', 'Odkąd'] },
  { type: 'choice', s: 'Czekaliśmy, {aż} przyjdzie lekarz.', t: 'We waited for the doctor to come.', o: ['odkąd', 'zanim', 'jak tylko'], n: 'The waiting is past, but at the time the doctor was still to come: *przyjdzie*.' },
  { type: 'read', q: 'When may you go out?', s: 'Nie wychodź, dopóki nie przestanie padać.', a: 'once the rain has stopped', o: [['while it’s raining', 'Wyjdź, dopóki pada.'], ['before the rain starts', 'Wyjdź, zanim zacznie padać.']], t: 'Don’t go out until it stops raining.' },
  { type: 'read', q: 'When should you eat it?', s: 'Zjedz, zanim wystygnie.', a: 'while it’s still hot', o: [['when it has gone cold', 'Zjedz, jak wystygnie.'], ['as soon as you’re home', 'Zjedz, jak tylko wrócisz do domu.']], t: 'Eat it before it gets cold.' },
  { type: 'read', q: 'When may the child go and play?', s: 'Pójdziesz się bawić, jak odrobisz lekcje.', a: 'after the homework', o: [['before the homework', 'Możesz się pobawić, zanim odrobisz lekcje.'], ['instead of the homework', 'Możesz się pobawić, zamiast odrabiać lekcje.']], t: 'You can go and play when you’ve done your homework.' },
]);

/* ══ Pairs ══ */

PL.items('SEN:pairs', [
  { type: 'choice', s: 'Nie lubię {ani} kawy, ani herbaty.', t: 'I like neither coffee nor tea.', o: ['albo', 'i', 'czy'] },
  { type: 'choice', s: 'Albo idziesz z nami, {albo} zostajesz tutaj.', t: 'Either you come with us or you stay here.', o: ['ani', 'czy', 'i'] },
  { type: 'choice', s: 'Ona mówi nie tylko po polsku, {ale} też po fińsku.', t: 'She speaks not only Polish but also Finnish.', o: ['i', 'ani', 'czy'] },
  { type: 'choice', s: 'Zaprosiliśmy {i} Anię, i Marka.', t: 'We’ve invited both Ania and Marek.', o: ['ani', 'albo', 'czy'] },
  { type: 'choice', s: 'Raz się śmieje, {raz} płacze.', t: 'One moment she’s laughing, the next she’s crying.', o: ['ani', 'tym', 'ale'] },
  { type: 'choice', s: '{Co prawda} jest drogo, ale za to blisko.', t: 'It’s true that it’s expensive, but at least it’s close by.', o: ['Dlatego', 'Nie tylko', 'Albo'] },
  { type: 'choice', s: 'Zarówno dzieci, {jak i} dorośli lubią tę grę.', t: 'Both children and adults like this game.', o: ['albo', 'ani', 'ale'] },
  { type: 'choice', s: 'Czy to pies, {czy} wilk?', t: 'Is that a dog or a wolf?', o: [['albo', 'With *albo* it would be a yes-or-no question: is it one of the two?'], 'ani', 'ale'] },
  { type: 'choice', s: 'Chcesz kawę {czy} herbatę?', t: 'Which would you like, coffee or tea?', o: [['albo', 'With *albo* the answer could be a plain *tak*: do you want something to drink?'], 'ani', 'ale'] },
  { type: 'choice', s: 'Ani brat, ani siostra {nie zadzwonili}.', t: 'Neither my brother nor my sister called.', o: [['zadzwonili', '*ani* does not deny enough by itself: the verb needs its *nie* too.'], 'nie zadzwonić', 'zadzwonią'] },
  { type: 'choice', s: 'Nie {tylko} ty masz ten problem.', t: 'You’re not the only one with this problem.', o: ['albo', 'ani', 'raz'] },
  { type: 'read', q: 'What shall I bring?', s: 'Nie piję ani kawy, ani wina.', a: 'neither coffee nor wine', o: [['either, both are fine', 'Piję i kawę, i wino.'], ['coffee, but no wine', 'Piję kawę, ale nie piję wina.'], ['one of them, but not both', 'Piję albo kawę, albo wino.']], t: 'I drink neither coffee nor wine.' },
  { type: 'read', q: 'What do they do in summer?', s: 'Latem jeździmy albo nad morze, albo w góry.', a: 'They go to one of the two.', o: [['They go to both.', 'Latem jeździmy i nad morze, i w góry.'], ['They stay at home.', 'Latem nie jeździmy ani nad morze, ani w góry.']], t: 'In summer we go either to the seaside or to the mountains.' },
]);

/* ══ Nobody is the subject ══ */

PL.items('SEN:trzeba', [
  { type: 'choice', s: '{Trzeba} zadzwonić po lekarza.', t: 'We have to call a doctor.', o: ['Można', 'Wolno', 'Warto'] },
  { type: 'choice', s: 'Czy {można} tu usiąść?', t: 'Can I sit here?', o: ['trzeba', 'widać', 'warto'] },
  { type: 'choice', s: 'Tu nie {wolno} parkować.', t: 'You mustn’t park here.', o: [['trzeba', '*nie trzeba* only says that you don’t have to.'], ['warto', '*nie warto* is “it’s not worth it”.'], 'widać'] },
  { type: 'choice', s: 'Nie {trzeba} płacić, wstęp jest wolny.', t: 'You don’t have to pay, admission is free.', o: [['wolno', '*nie wolno* is “you mustn’t”.'], 'widać', 'można'] },
  { type: 'choice', s: '{Warto} zobaczyć to muzeum.', t: 'This museum is worth seeing.', o: ['Wolno', 'Trzeba', 'Słychać'] },
  { type: 'choice', s: 'Stąd {widać} morze.', t: 'You can see the sea from here.', o: [['słychać', 'That is for the ears.'], 'można', 'warto'] },
  { type: 'choice', s: 'Nic nie {słychać}, mów głośniej!', t: 'I can’t hear a thing, speak up!', o: [['widać', 'That is for the eyes.'], 'wolno', 'trzeba'] },
  { type: 'choice', s: 'Trzeba {było} wziąć parasol.', t: 'You should have taken an umbrella.', o: ['jest', 'będzie', 'być'] },
  { type: 'choice', s: 'Od jutra można {będzie} kupić bilety.', t: 'Tickets can be bought from tomorrow.', o: ['było', 'jest', 'być'] },
  { type: 'choice', s: 'Tego nie {da się} naprawić.', t: 'This can’t be repaired.', o: [['warto', '*nie warto* is “it’s not worth it”: perhaps it could be done.'], 'słychać', 'wypada'] },
  { type: 'choice', s: 'Nie {wypada} przychodzić z pustymi rękami.', t: 'It’s not done to come empty-handed.', o: [['da się', 'It can be done, but it would be bad manners.'], 'widać', 'słychać'] },
  { type: 'choice', s: 'Nie {wolno} mi pić kawy.', t: 'I’m not allowed to drink coffee.', o: [['można', '*można* never says who it is about, so *mi* cannot stand beside it.'], 'warto', 'widać'] },
  { type: 'read', q: 'What does the sign say?', s: 'Nie wolno karmić zwierząt.', a: 'Feeding the animals is forbidden.', o: [['You don’t have to feed the animals.', 'Nie trzeba karmić zwierząt.'], ['The animals need feeding.', 'Trzeba nakarmić zwierzęta.']], t: 'You must not feed the animals.' },
  { type: 'read', q: 'What about your shoes?', s: 'Nie trzeba zdejmować butów.', a: 'You can leave them on.', o: [['You have to leave them on.', 'Nie wolno zdejmować butów.'], ['You have to take them off.', 'Trzeba zdjąć buty.']], t: 'You don’t have to take your shoes off.' },
]);

/* ══ Wanting somebody to do it ══ */

PL.items('SEN:zeby', [
  ['zostać', 'Chcę, żebyś {został|została} z nami.', 'I want you to stay with us.', { o: [['zostać', 'That would be me: *Chcę zostać*. Here somebody else is to stay.'], ['zostaniesz', 'After *żeby* it is always the form in *-ł*.'], ['zostałeś', 'The ending that says “you” sits on *żebyś* already.'], 'zostań'] }],
  ['wyjść', 'Chcę już {wyjść}.', 'I want to leave now.', { o: [['wyszedłem', 'I want it and I do it, so the infinitive is enough.'], ['wyszłam', 'I want it and I do it, so the infinitive is enough.'], 'wyjdę', 'wyjdź'] }],
  ['posprzątać', 'Mama chce, żebym {posprzątał|posprzątała} pokój.', 'Mum wants me to tidy my room.', { o: [['posprzątać', 'Mum wants it, but I am to do it. That takes *żeby* and the form in *-ł*.'], 'posprzątam', 'posprzątałem', 'posprzątaj'] }],
  ['kupić', 'Powiedz mu, żeby {kupił} chleb.', 'Tell him to buy bread.', { o: [['kupić', 'He is to do it, not you: the form in *-ł*.'], 'kupi', 'kup'] }],
  ['mówić', 'Nauczycielka prosi, żebyśmy {mówili|mówiły} głośniej.', 'The teacher is asking us to speak louder.'],
  ['spóźnić', 'Nie chcę, żebyście się {spóźnili|spóźniły}.', 'I don’t want you to be late. (to several people)'],
  ['zapomnieć', 'Zapisz to, żebyś nie {zapomniał|zapomniała}.', 'Write it down so that you don’t forget.'],
  ['zdążyć', 'Wstałem wcześnie, żeby {zdążyć} na pociąg.', 'I got up early to catch the train. (a man)', { o: [['zdążył', 'That would be for somebody else to catch it. I got up and I catch it: the infinitive.'], 'zdążę', 'zdążyłem'] }],
  ['poczekać', 'Prosił, żebym na niego {poczekał|poczekała}.', 'He asked me to wait for him.'],
  ['wiedzieć', 'Nie chcę, żeby rodzice o tym {wiedzieli}.', 'I don’t want my parents to know about it.'],
  ['być', 'Ważne, żeby wszyscy {byli} zadowoleni.', 'What matters is that everybody is happy.'],
  ['być', 'Wolałbym, żeby to {była} niespodzianka.', 'I’d rather it was a surprise. (a man)', { n: '*niespodzianka* is feminine, and the verb goes with it.' }],
  ['zadzwonić', 'Poproś ją, żeby do mnie {zadzwoniła}.', 'Ask her to call me.', { o: [['zadzwonił', 'She is to call: *-ła*.'], ['zadzwonić', 'She is to do it, not you: the form in *-ł*.'], 'zadzwoni', 'zadzwoń'] }],
  ['padać', 'Żeby tylko nie {padało}!', 'I do hope it doesn’t rain!', { n: 'A wish, with the “I want” left out.' }],
  ['wymienić', 'Przypomnij mi, żebym {wymieniła} baterie.', 'Remind me to change the batteries. (a woman speaking)'],
  ['zacząć', 'Namawiam brata, żeby {zaczął} terapię.', 'I’m trying to persuade my brother to start therapy.'],
  ['anulować', 'Dzwonię, żeby {anulować} zamówienie.', 'I’m calling to cancel an order.'],
  ['psuć', 'Mama mówi, żebym nie {psuł} sobie wzroku.', 'Mum tells me not to ruin my eyesight. (a boy speaking)'],
  ['znaleźć', 'Schowaj prezent, żeby nikt go nie {znalazł}.', 'Hide the present so that nobody finds it.'],
  ['wziąć', 'Ciocia nalega, żebyśmy {wzięli} resztę sernika.', 'Auntie insists that we take the rest of the cheesecake. (a man and a woman speaking)'],
  ['zaśpiewać', 'Zależy mi, żebyś {zaśpiewała} na naszym ślubie.', 'It’s important to me that you sing at our wedding. (to a woman)'],
  ['obudzić', 'Mów ciszej, żeby nie {obudzić} dziecka.', 'Speak more quietly, so as not to wake the baby.'],
  ['jeść', 'Wolę, żeby dzieci {jadły} w kuchni.', 'I’d rather the children ate in the kitchen.'],
  ['obrażać', 'Nie pozwolę, żeby ktoś cię {obrażał}.', 'I won’t let anyone insult you.'],
  ['napisać', 'Szefowa chce, żebyście {napisali|napisały} wyjaśnienie.', 'The boss wants you to write an explanation. (to several people)'],
  ['zrobić', 'Jakiś Włoch prosi, żebyś {zrobiła} mu zdjęcie.', 'Some Italian man is asking you to take a photo of him. (to a woman)'],
  { type: 'choice', s: 'Babcia chce, {żebyśmy} przyjechali na święta.', t: 'Grandma wants us to come for Christmas.', o: [['żebyście', 'That would be “you”.'], ['żeby', 'That would be “them”.'], 'że'] },
  { type: 'choice', s: 'Mów głośniej, {żebym} cię słyszał.', t: 'Speak up so that I can hear you. (a man)', o: [['żebyś', 'That would be “so that you can”.'], ['żeby', 'That would be “so that he can”.'], 'że'] },
  { type: 'read', q: 'Who is to do it?', s: 'Chcę, żeby to zrobiła.', a: 'she is', o: [['I am', 'Chcę to zrobić.'], ['he is', 'Chcę, żeby to zrobił.'], ['they are', 'Chcę, żeby to zrobili.']], t: 'I want her to do it.' },
  { type: 'read', q: 'Who is not to smoke?', s: 'Prosili, żebyśmy nie palili.', a: 'we aren’t', o: [['you aren’t', 'Prosili, żebyście nie palili.'], ['he isn’t', 'Prosili, żeby nie palił.']], t: 'They asked us not to smoke.' },
  { type: 'read', q: 'What does he say?', s: 'Mówi, żebyś wrócił.', a: '“Come back!”', o: [['“You’re back.”', 'Mówi, że wróciłeś.'], ['“You’ll be back.”', 'Mówi, że wrócisz.']], t: 'He says you should come back.' },
]);

/* ══ Let him ══ */

PL.items('SEN:niech', [
  ['wejść', 'Ktoś puka? Niech {wejdzie}.', 'Is somebody knocking? Let them come in.', { n: '*ktoś* is a “he” in Polish: “let him come in”.', o: [['wejdź', 'That you say to the person: “Come in!” After *niech* comes the “he, she” form.'], 'wejść', 'wszedł'] }],
  ['usiąść', 'Niech pani {usiądzie}.', 'Please sit down. (to a woman)', { o: [['usiądź', 'That is for people you call *ty*. *pani* goes with the “he, she” form.'], 'usiąść', 'usiadła'] }],
  ['żyć', 'Niech {żyje} młoda para!', 'Long live the bride and groom!', { n: '*młoda para* is one couple, so the verb is singular.', o: ['żyją', 'żyj', 'żyć'] }],
  ['zadzwonić', 'Niech Anna do mnie {zadzwoni}.', 'Have Anna call me.', { o: ['zadzwoń', 'zadzwonić', 'zadzwoniła'] }],
  ['poczekać', 'Niech {poczekają} na korytarzu.', 'They should wait in the corridor.', { o: [['poczekajcie', 'That is said to the people themselves. This is about them.'], 'poczekać', 'poczekali'] }],
  ['zobaczyć', 'Niech {zobaczę}…', 'Let me see …', { o: [['zobacz', '“See!” is for somebody else. You are the one who wants to look.'], 'zobaczyć', 'zobaczyłem'] }],
  ['martwić', 'Niech się pan nie {martwi}.', 'Don’t worry. (to a man)', { o: [['martwisz', '*pan* goes with the “he, she” form.'], 'martw', 'martwić'] }],
  ['spoczywać', 'Niech {spoczywa} w pokoju.', 'May he rest in peace.', { o: [['spoczywaj', '*Spoczywaj w pokoju* is said too, but to the dead person and without *niech*.'], 'spoczywać', 'spoczywał'] }],
  ['bawić', 'Niech się dzieci {bawią}.', 'Let the children play.', { o: ['bawi', 'bawcie', 'bawić'] }],
  ['zrobić', 'Niech ktoś coś {zrobi}!', 'Somebody do something!', { o: ['zrób', 'zrobią', 'zrobić'] }],
  ['być', 'Niech ci {będzie}.', 'All right, have it your way.', { n: '“Let it be for you.”', o: ['bądź', 'jest', 'być'] }],
  ['mówić', 'Niech {mówią}, co chcą.', 'Let them say what they like.', { o: ['mówcie', 'mówili', 'mówić'] }],
  ['podpisać', 'Niech państwo tutaj {podpiszą|się podpiszą}.', 'Please sign here. (to a couple)', { o: [['podpiszcie', 'That is for people you would call *ty* one by one. *państwo* goes with “they”.'], 'podpisać', 'podpisali'] }],
  { type: 'read', q: 'Who is to do it?', s: 'Niech sami to zrobią.', a: 'they are', o: [['we are', 'Zróbmy to sami.'], ['you are', 'Zróbcie to sami.'], ['he is', 'Niech sam to zrobi.']], t: 'Let them do it themselves.' },
]);

/* ══ If ══ */

const STILL_TO_COME = 'It is still to come, so Polish takes the future.';
PL.items('SEN:gdyby', [
  ['mieć', 'Gdybym {miał} więcej pieniędzy, kupiłbym ten dom.', 'If I had more money, I’d buy this house. (a man)', { o: [['miałem', 'The ending that says “I” sits on *gdybym* already.'], 'mam', 'będę miał'] }],
  ['padać', 'Gdyby nie {padało}, poszlibyśmy na spacer.', 'If it weren’t raining, we’d go for a walk.'],
  ['zostać', 'Na twoim miejscu {zostałbym|zostałabym|bym został|bym została} w domu.', 'If I were you, I’d stay at home.', { n: 'The “if” can stay unsaid: “in your place”.' }],
  ['być', 'Jeśli jutro {będzie} padać, zostaniemy w domu.', 'If it rains tomorrow, we’ll stay at home.', { o: [['jest', STILL_TO_COME], 'było', 'byłoby'] }],
  ['zrobić', 'Co byś {zrobił|zrobiła}, gdyby ktoś dał ci milion?', 'What would you do if somebody gave you a million?', { o: [['zrobiłbyś', 'The *byś* stands before it already.'], 'zrobisz', 'zrób'] }],
  ['wyjść', 'Gdybyśmy {wyszli} wcześniej, zdążylibyśmy na pociąg.', 'If we had left earlier, we’d have caught the train.'],
  ['być', 'Gdyby to {była} prawda, wiedziałabym o tym.', 'If that were true, I’d know about it. (a woman)', { n: '*prawda* is a noun, “the truth”, so the verb is feminine.' }],
  ['być', 'Jeśli {będziesz|będziecie} czegoś potrzebować, zadzwoń.', 'If you need anything, call.', { o: [['jesteś', STILL_TO_COME], 'byłbyś', 'byłeś'] }],
  ['spać', 'Wygląda, jakby {spał}.', 'He looks as if he were asleep.'],
  ['zapytać', 'Gdybyś mnie {zapytał|zapytała}, powiedziałbym ci prawdę.', 'If you had asked me, I’d have told you the truth. (a man)'],
  ['wiedzieć', 'Gdybym {wiedziała}, nie przyszłabym.', 'If I had known, I wouldn’t have come. (a woman)'],
  ['móc', 'Gdyby ludzie {mogli} latać, nie budowaliby dróg.', 'If people could fly, they wouldn’t build roads.'],
  ['zdążyć', 'Jak {zdążę}, kupię coś na kolację.', 'If I have time, I’ll buy something for dinner.', { o: [['zdążyłbym', 'It may well happen, so nothing here is “would”: the plain future.'], 'zdążyłem', 'zdążyć'], n: 'In speech *jak* is the everyday “if”. *zdążyć* is to make it in time.' }],
  ['być', 'Zachowuje się, jakby {był} szefem.', 'He behaves as if he were the boss.'],
  ['pożyczyć', 'Gdybyś {pożyczył} mi śrubokręt, naprawiłabym to sama.', 'If you lent me a screwdriver, I’d fix it myself. (a woman speaking to a man)'],
  ['ugotować', 'Jeśli {ugotujesz} jajka, ja zrobię kanapki.', 'If you boil the eggs, I’ll make the sandwiches. (to a friend)'],
  ['trwać', 'Gdyby prezentacja {trwała} krócej, nikt by nie zasnął.', 'If the presentation had been shorter, nobody would have fallen asleep.'],
  ['ćwiczyć', 'Miałby świetną wymowę, gdyby więcej {ćwiczył}.', 'He’d have excellent pronunciation if he practised more.'],
  ['znaleźć', 'Gdyby {znalazł} się kupiec, sprzedalibyśmy działkę.', 'If a buyer turned up, we’d sell the plot.'],
  ['zadzwonić', 'Jak Franciszek {zadzwoni}, powiedz, że śpię.', 'If Franciszek calls, say I’m asleep.'],
  ['uprzedzić', 'Gdybyście {uprzedzili}, że przyjdziecie, upiekłabym ciasto.', 'If you’d let me know you were coming, I’d have baked a cake. (a woman speaking to a couple)'],
  ['uspokoić', 'Jeśli się nie {uspokoisz}, wychodzę.', 'If you don’t calm down, I’m leaving. (to one person)'],
  ['zgubić', 'Gdyby nie ty, {zgubiłabym} się w tym lesie.', 'If it weren’t for you, I’d have got lost in this forest. (a woman speaking)'],
  ['poznać', 'Co by było, gdybyśmy się nie {poznali}?', 'What would have happened if we’d never met? (a man and a woman speaking)'],
  ['znać', 'Patrzysz na mnie, jakbyś mnie nie {znała}.', 'You’re looking at me as if you didn’t know me. (to a woman)'],
  ['oblać', 'Jak {obleję} maturę, mama mnie zabije.', 'If I fail my school-leaving exams, Mum will kill me.'],
  { type: 'read', q: 'Has he got a car?', s: 'Gdybym miał samochód, pojechałbym z wami.', a: 'no', o: [['yes', 'Mam samochód, więc pojadę z wami.'], ['not yet, but perhaps soon', 'Jeśli będę miał samochód, pojadę z wami.']], t: 'If I had a car, I’d go with you.' },
  { type: 'read', q: 'Was he late?', s: 'Gdyby nie ty, spóźniłbym się.', a: 'no, thanks to you', o: [['yes, because of you', 'Przez ciebie się spóźniłem.'], ['it isn’t clear yet', 'Jeśli mi nie pomożesz, spóźnię się.']], t: 'If it hadn’t been for you, I’d have been late.' },
  { type: 'read', q: 'Are they coming?', s: 'Jeśli przyjdą, powiem im.', a: 'perhaps', o: [['no', 'Gdyby przyszli, powiedziałbym im.'], ['yes', 'Kiedy przyjdą, powiem im.']], t: 'If they come, I’ll tell them.' },
]);

/* ══ What is new comes last ══ */

PL.items('SEN:order', [
  { type: 'read', q: 'Which question does it answer?', s: 'Obiad ugotowała babcia.', a: 'Who cooked lunch?', o: [['What did Grandma cook?', 'Babcia ugotowała obiad.'], ['When did Grandma cook lunch?', 'Babcia ugotowała obiad rano.']], t: 'Grandma cooked lunch. (It was Grandma who did.)' },
  { type: 'read', q: 'Which question does it answer?', s: 'Do Krakowa jedziemy jutro.', a: 'When are you going to Kraków?', o: [['Where are you going tomorrow?', 'Jutro jedziemy do Krakowa.'], ['How are you getting to Kraków?', 'Do Krakowa jedziemy pociągiem.']], t: 'We’re going to Kraków tomorrow. (Tomorrow is the day.)' },
  { type: 'read', q: 'Which question does it answer?', s: 'Jutro jedziemy do Gdańska.', a: 'Where are you going tomorrow?', o: [['When are you going to Gdańsk?', 'Do Gdańska jedziemy jutro.'], ['Who is going to Gdańsk tomorrow?', 'Do Gdańska jutro jedziemy my.']], t: 'Tomorrow we’re going to Gdańsk.' },
  { type: 'read', q: 'Which question does it answer?', s: 'Ten obraz namalowała moja córka.', a: 'Who painted this picture?', o: [['What did your daughter paint?', 'Moja córka namalowała ten obraz.'], ['When did your daughter paint it?', 'Moja córka namalowała go wczoraj.']], t: 'This picture was painted by my daughter.' },
  { type: 'read', q: 'Which question does it answer?', s: 'Pieniądze pożyczył mi brat.', a: 'Who lent you the money?', o: [['What did your brother lend you?', 'Brat pożyczył mi pieniądze.'], ['Who did your brother lend the money to?', 'Brat pożyczył pieniądze mnie.']], t: 'It was my brother who lent me the money.' },
  { type: 'read', q: 'Which question does it answer?', s: 'W domu został tylko pies.', a: 'Who stayed at home?', o: [['Where did the dog stay?', 'Pies został w domu.'], ['What did the dog do at home?', 'Pies w domu spał.']], t: 'Only the dog stayed at home.' },
  { type: 'read', q: 'Which question does it answer?', s: 'Kawę piję bez cukru.', a: 'How do you take your coffee?', o: [['What do you drink without sugar?', 'Bez cukru piję kawę.'], ['Who drinks coffee without sugar?', 'Kawę bez cukru piję ja.']], t: 'I drink my coffee without sugar.' },
  { type: 'read', q: 'Which question does it answer?', s: 'Na kolację przyjdzie Ania.', a: 'Who is coming to dinner?', o: [['What is Ania coming for?', 'Ania przyjdzie na kolację.'], ['When is Ania coming?', 'Ania przyjdzie wieczorem.']], t: 'Ania is coming to dinner.' },
  { type: 'read', q: 'Who bit whom?', s: 'Psa ugryzł listonosz.', a: 'The postman bit the dog.', o: [['The dog bit the postman.', 'Listonosza ugryzł pies.'], ['Nobody can tell.', 'Ktoś kogoś ugryzł.']], t: 'It was the postman who bit the dog.', n: 'The order says what is news, the endings say who did it: *psa* is the object, wherever it stands.' },
  { type: 'read', q: 'Who loves whom?', s: 'Annę kocha Piotr.', a: 'Piotr loves Anna.', o: [['Anna loves Piotr.', 'Piotra kocha Anna.'], ['They love each other.', 'Anna i Piotr się kochają.']], t: 'It’s Piotr who loves Anna.' },
  { type: 'choice', q: 'Someone asks: *Kto zbił szybę?* Which answer needs no raised voice?', a: 'Szybę zbił Tomek.', o: [['Tomek zbił szybę.', 'That answers *Co zrobił Tomek?* To answer *Kto?* with it, you would have to stress *Tomek*.'], 'Szyba zbiła Tomka.'], t: '“Who broke the window?” “It was Tomek.”' },
  { type: 'choice', q: 'Someone asks: *Co robi Ola?* Which answer needs no raised voice?', a: 'Ola pisze list.', o: [['List pisze Ola.', 'That answers *Kto pisze list?*'], 'Pisze Olę list.'], t: '“What is Ola doing?” “She’s writing a letter.”' },
  { type: 'choice', q: 'Someone asks: *Gdzie jest mój telefon?* Which answer needs no raised voice?', a: 'Telefon leży na łóżku.', o: [['Na łóżku leży telefon.', 'That tells somebody who asks what there is on the bed.'], 'Łóżko leży na telefonie.'], t: '“Where’s my phone?” “It’s on the bed.”' },
]);

/* ══ a, the ══ */

PL.items('SEN:the', [
  { type: 'read', q: 'What does it say?', s: 'Pod domem stoi samochód.', a: 'There’s a car outside the house.', o: [['The car is outside the house.', 'Samochód stoi pod domem.'], ['That car belongs to the house.', 'Ten samochód należy do domu.']], t: 'There’s a car outside the house.' },
  { type: 'read', q: 'What does it say?', s: 'Pies śpi na kanapie.', a: 'The dog is asleep on the sofa.', o: [['There’s a dog asleep on the sofa.', 'Na kanapie śpi pies.'], ['Some dog is asleep somewhere.', 'Gdzieś śpi jakiś pies.']], t: 'The dog is asleep on the sofa.' },
  { type: 'read', q: 'What does it say?', s: 'Do pokoju weszła kobieta.', a: 'A woman came into the room.', o: [['The woman came into the room.', 'Kobieta weszła do pokoju.'], ['The woman came into another room.', 'Kobieta weszła do innego pokoju.']], t: 'A woman came into the room.' },
  { type: 'read', q: 'What does it say?', s: 'Kobieta weszła do pokoju.', a: 'The woman came into the room.', o: [['A woman came into the room.', 'Do pokoju weszła kobieta.'], ['Some woman or other was in the room.', 'W pokoju była jakaś kobieta.']], t: 'The woman came into the room.' },
  { type: 'read', q: 'What does it say?', s: 'Dzwonił jakiś pan.', a: 'Some man called.', o: [['That man called.', 'Dzwonił ten pan.'], ['Every man called.', 'Dzwonił każdy pan.']], t: 'Some man called.' },
  { type: 'read', q: 'What does it say?', s: 'W ogrodzie siedzi kot.', a: 'There’s a cat sitting in the garden.', o: [['The cat is sitting in the garden.', 'Kot siedzi w ogrodzie.'], ['The cat has a garden.', 'Kot ma ogród.']], t: 'There’s a cat sitting in the garden.' },
  { type: 'read', q: 'What does it say?', s: 'Klucze są w kuchni.', a: 'The keys are in the kitchen.', o: [['There are some keys in the kitchen.', 'W kuchni są klucze.'], ['These are the keys to the kitchen.', 'To są klucze do kuchni.']], t: 'The keys are in the kitchen.' },
  { type: 'choice', q: 'A stranger is at the door. You call to the others:', a: 'Przyszedł jakiś pan!', o: [['Ten pan przyszedł!', 'That man, the one we have been talking about.'], 'Pan przyszedł jakiś!'], t: 'There’s a man at the door!' },
  { type: 'choice', q: 'You have both been looking for the remote control. You find it under the sofa:', a: 'Pilot jest pod kanapą!', o: [['Pod kanapą jest pilot!', 'That is news about the sofa: guess what there is under it.'], 'Jest jakiś pilot pod kanapą!'], t: 'The remote is under the sofa!' },
  { type: 'choice', q: 'You tell a story, and a dog comes into it for the first time:', a: 'Nagle z lasu wybiegł pies.', o: [['Nagle pies wybiegł z lasu.', 'Then your listener would ask: which dog?'], 'Ten pies nagle wybiegł z lasu.'], t: 'Suddenly a dog ran out of the forest.' },
  { type: 'choice', s: 'Szukam {jakiegoś} hotelu, może być tani.', t: 'I’m looking for some hotel or other, a cheap one will do.', o: [['tego', 'Then it would be a certain one: that hotel.'], 'jego', 'żadnego'] },
  { type: 'choice', s: 'Gdzie jest {ten} pan, z którym rozmawiałaś?', t: 'Where’s the man you were talking to?', o: [['jakiś', 'But we both know which one is meant.'], 'taki', 'żaden'] },
]);

/* ══ One’s own ══ */

PL.items('SEN:swoj', [
  ['swój', 'Marek bardzo kocha {swoją} żonę.', 'Marek loves his wife very much.', { free: true, o: [['jego', 'Then it would be another man’s wife.'], 'swój', 'swoja'] }],
  ['swój', 'Anna mieszka ze {swoim} bratem.', 'Anna lives with her brother.', { o: [['jej', 'Then it would be another woman’s brother.'], 'swojego', 'swój'] }],
  ['swój', 'Weź {swój} parasol, nie mój.', 'Take your own umbrella, not mine.', { also: ['twój'] }],
  ['swój', 'Dzieci bawią się {swoimi} zabawkami.', 'The children are playing with their toys.', { o: [['ich', 'Then the toys would belong to other people.'], 'swoje', 'swoich'] }],
  ['swój', 'Każdy ma {swoje} zdanie.', 'Everybody has their own opinion.'],
  ['swój', 'Opowiedz nam o {swojej} pracy.', 'Tell us about your job.', { also: ['twojej'] }],
  ['swój', 'Zrobiła to na {swój} sposób.', 'She did it her own way.', { o: [['jej', 'Then it would be some other woman’s way.'], 'swoim', 'swojego'] }],
  ['swój', 'Nie mogę znaleźć {swoich} okularów.', 'I can’t find my glasses.', { also: ['moich'] }],
  ['swój', 'Oni sprzedali {swój} dom i wyjechali.', 'They sold their house and left.', { o: [['ich', 'Then it would be other people’s house.'], 'swojego', 'swoje'] }],
  ['swój', 'Pies czeka na {swojego} pana.', 'The dog is waiting for its master.', { o: [['jego', 'Then it would be somebody else’s master.'], 'swój', 'swoim'] }],
  ['swój', 'Zadzwoń do {swoich} rodziców.', 'Call your parents.', { also: ['twoich'] }],
  ['swój', 'Piotr przyszedł ze {swoją} nową dziewczyną.', 'Piotr came with his new girlfriend.', { o: [['jego', 'Then it would be another man’s girlfriend.'], 'swoja', 'swojej'] }],
  ['swój', 'Jerzy nie lubi mówić o {swoim} małżeństwie.', 'Jerzy doesn’t like talking about his marriage.', { o: [['jego', 'Then it would be another man’s marriage.'], 'swojego', 'swoje'] }],
  ['swój', 'Bez {swojego} adwokata nic nie powiem.', 'I won’t say anything without my lawyer.', { also: ['mojego'] }],
  ['swój', 'Powiedziałaś o tym {swojemu} szefowi?', 'Have you told your boss about it?', { also: ['twojemu'] }],
  ['swój', 'Znalazłam dziurę w {swojej} nowej sukience.', 'I’ve found a hole in my new dress.', { also: ['mojej'] }],
  ['swój', 'Zajmij się {swoimi} sprawami!', 'Mind your own business!', { also: ['twoimi'] }],
  ['swój', 'Pożyczysz mi {swój} korkociąg?', 'Will you lend me your corkscrew?', { also: ['twój'] }],
  ['swój', 'Oni nigdy nie dotrzymują {swoich} obietnic.', 'They never keep their promises.', { o: [['ich', 'Then the promises would be other people’s.'], 'swoje', 'swoimi'] }],
  ['swój', 'Zrobiłam już {swoją} część, teraz ty.', 'I’ve done my part, now it’s your turn.', { also: ['moją'] }],
  ['swój', 'Zabieraj {swoje} rzeczy i wynoś się!', 'Take your things and get out!', { also: ['twoje'] }],
  ['swój', 'Na wesele zaprosił {swoich} kolegów z Czech.', 'He invited his friends from the Czech Republic to the wedding.', { o: [['jego', 'Then it would be another man’s friends.'], 'swoje', 'swoi'] }],
  ['swój', 'Na starość spełnili {swoje} marzenie.', 'In their old age they made their dream come true.', { o: [['ich', 'Then it would be other people’s dream.'], 'swój', 'swojego'] }],
  ['swój', 'Jadę {swoim} samochodem, spotkamy się na miejscu.', 'I’m going in my own car, we’ll meet there.', { also: ['moim'] }],
  { type: 'choice', s: '{Jego} żona jest lekarką.', t: 'His wife is a doctor.', o: [['Swoja', '*swój* looks back at the subject, so it can’t be part of the subject itself.'], 'Jemu', 'On'] },
  { type: 'choice', s: 'Zuzia i {jej} brat chodzą do tej samej szkoły.', t: 'Zuzia and her brother go to the same school.', o: [['swój', 'The brother is part of the subject, so there is nothing for *swój* to look back at.'], 'jego', 'ona'] },
  { type: 'choice', s: 'Znam Marka i {jego} siostrę.', t: 'I know Marek and his sister.', o: [['swoją', 'Then it would be my own sister: the subject is “I”.'], 'jej', 'on'] },
  { type: 'read', q: 'Whose pictures were they?', s: 'Ewa pokazała Annie swoje zdjęcia.', a: 'Ewa’s', o: [['Anna’s', 'Ewa pokazała Annie jej zdjęcia.'], ['somebody or other’s', 'Ewa pokazała Annie czyjeś zdjęcia.']], t: 'Ewa showed Anna her pictures.' },
  { type: 'read', q: 'Whose wife did Marek dance with?', s: 'Marek tańczył z jego żoną.', a: 'another man’s', o: [['his own', 'Marek tańczył ze swoją żoną.'], ['yours', 'Marek tańczył z twoją żoną.']], t: 'Marek danced with his wife. (another man’s)' },
]);

/* ══ Comparing ══ */

PL.items('SEN:than', [
  ['brat', 'Marek jest starszy od {brata|swojego brata|swego brata}.', 'Marek is older than his brother.'],
  ['on', 'Znam to miasto lepiej od {niego}.', 'I know this city better than he does.'],
  ['ty', 'Nikt nie gotuje lepiej niż {ty}.', 'Nobody cooks better than you.', { o: [['ciebie', 'After *niż* the case stays as it is: *ty gotujesz*. The genitive goes with *od*: *lepiej od ciebie*.'], 'tobie', 'tobą'] }],
  ['lato', 'Wolę zimę od {lata}.', 'I prefer winter to summer.', { c: 'GEN' }],
  ['wszyscy', 'Ola biega szybciej od {wszystkich}.', 'Ola runs faster than everybody.'],
  ['mąż', 'Jestem o głowę niższa od {męża}.', 'I’m a head shorter than my husband.'],
  ['łazienka', 'To pomieszczenie jest mniejsze od naszej {łazienki}!', 'This room is smaller than our bathroom!'],
  ['siostra', 'Ufam ci bardziej niż własnej {siostrze}.', 'I trust you more than I trust my own sister.'],
  ['Szwed', 'W rankingu FIFA jesteśmy wyżej od {Szwedów}.', 'We’re above the Swedes in the FIFA ranking.'],
  ['fabuła', 'Dialogi w tym filmie są lepsze od {fabuły}.', 'The dialogue in this film is better than the plot.'],
  ['herbata', 'Częściej piję kawę niż {herbatę}.', 'I drink coffee more often than tea.'],
  ['piekło', 'Tu jest goręcej niż w {piekle}!', 'It’s hotter in here than in hell!'],
  ['obietnica', 'Czyny są ważniejsze od {obietnic}.', 'Actions matter more than promises.'],
  ['zimno', 'Robi się coraz {zimniej}, wracajmy do środka.', 'It’s getting colder and colder, let’s go back inside.', { free: true, o: [['zimniejszy', 'That describes a thing: *zimniejszy dzień*. Here it says how it is getting.'], ['najzimniej', '*coraz* goes with the comparative.'], 'zimno'] }],
  ['dużo', 'Remont kosztował {więcej}, niż planowaliśmy.', 'The renovation cost more than we’d planned.', { free: true, o: [['większy', 'That is “bigger”, said of a thing.'], ['najwięcej', '*niż* sets two against each other, so it goes with the comparative.'], 'dużo'] }],
  ['długo', 'Im {dłużej} czekam, tym bardziej się denerwuję.', 'The longer I wait, the more nervous I get.', { free: true, o: [['dłuższy', 'That describes a thing: *dłuższy film*. Here it says how long I wait.'], ['najdłużej', '*im … tym …* goes with two comparatives.'], 'długo'] }],
  ['szybko', 'Muszę jak {najszybciej} załatwić rejestrację samochodu.', 'I have to sort out the car registration as soon as possible.', { free: true, o: [['szybciej', 'With *jak* in front it is the superlative: as quickly as at all possible.'], ['najszybszy', 'That describes a thing: *najszybszy pociąg*.'], 'szybko'] }],
  { type: 'choice', s: 'Jest {coraz} cieplej.', t: 'It’s getting warmer and warmer.', o: ['tym', 'niż', 'jak'] },
  { type: 'choice', s: '{Im} więcej ćwiczysz, tym lepiej grasz.', t: 'The more you practise, the better you play.', o: ['Jak', 'Ile', 'Coraz'] },
  { type: 'choice', s: 'Im dłużej czekamy, {tym} będzie trudniej.', t: 'The longer we wait, the harder it will be.', o: ['coraz', 'niż', 'jak'] },
  { type: 'choice', s: 'To było trudniejsze, {niż} myślałem.', t: 'It was harder than I thought. (a man)', o: [['od', '*od* wants a noun in the genitive. Before a whole sentence it is *niż*.'], 'tym', 'coraz'] },
  { type: 'choice', s: 'Tomek jest tak samo wysoki {jak} ojciec.', t: 'Tomek is just as tall as his father.', o: [['niż', '*niż* goes with a comparative: *wyższy niż ojciec*.'], 'od', 'tym'] },
  { type: 'choice', s: 'Ten film jest {o wiele} lepszy od tamtego.', t: 'This film is much better than that one.', o: [['bardzo', '*bardzo* goes with the plain form: *bardzo dobry*.'], 'więcej', 'najbardziej'] },
  { type: 'choice', s: 'Przyjedź {jak} najszybciej.', t: 'Come as soon as you can.', o: ['tym', 'coraz', 'niż'] },
  { type: 'choice', s: 'To najlepsza zupa {ze} wszystkich.', t: 'It’s the best soup of all.', o: [['od', '*od* goes with a comparative: *lepsza od wszystkich*.'], 'niż', 'jak'] },
  { type: 'read', q: 'What is being compared?', s: 'Lubię ją bardziej niż ty.', a: 'how much I like her and how much you do', o: [['how much I like her and how much I like you', 'Lubię ją bardziej niż ciebie.'], ['how much I like her and how much she likes me', 'Lubię ją bardziej niż ona mnie.']], t: 'I like her more than you do.' },
  { type: 'read', q: 'Who has the most books?', s: 'Ola ma więcej książek niż Adam, ale mniej niż Ewa.', a: 'Ewa', o: [['Ola', 'Ola ma więcej książek niż Adam i Ewa.'], ['Adam', 'Adam ma więcej książek niż Ola i Ewa.']], t: 'Ola has more books than Adam, but fewer than Ewa.' },
]);

/* ══ Done to it ══ */

PL.items('SEN:passive', [
  ['zbudować', 'Ten most został {zbudowany} w 1910 roku.', 'This bridge was built in 1910.'],
  ['napisać', 'Ta książka została {napisana} po polsku.', 'This book was written in Polish.'],
  ['zamknąć', 'W niedzielę sklepy są {zamknięte}.', 'The shops are closed on Sundays.'],
  ['zjeść', 'Wszystko zostało {zjedzone}.', 'Everything has been eaten.'],
  ['zaprosić', 'Zostaliśmy {zaproszeni} na wesele.', 'We’ve been invited to a wedding.', { n: 'Before the *-i* for men an *o* becomes *e*: *-ony → -eni*.' }],
  ['złapać', 'Złodzieje zostali {złapani}.', 'The thieves have been caught.'],
  ['wybrać', 'Została {wybrana} na prezydenta.', 'She was elected president.'],
  ['otworzyć', 'Muzeum jest {otwarte} do szóstej.', 'The museum is open until six.'],
  ['ukraść', 'Mój rower został {ukradziony}.', 'My bike has been stolen.', { alt: ['skradziony'] }],
  ['kobieta', 'Ten list został napisany przez {kobietę}.', 'This letter was written by a woman.', { c: 'ACC' }],
  ['odwołać', 'Nasz lot do Rzymu został {odwołany}.', 'Our flight to Rome has been cancelled.'],
  ['zepsuć', 'Winda znowu jest {zepsuta}.', 'The lift is broken again.'],
  ['zrozumieć', 'Moja wypowiedź została źle {zrozumiana}.', 'My statement was misunderstood.'],
  ['umyć', 'Naczynia są już {umyte}, idź odpocząć.', 'The dishes are already washed, go and rest.'],
  ['zabronić', 'Kąpiel w zalewie jest {zabroniona}.', 'Swimming in the reservoir is forbidden.'],
  ['zwolnić', 'Wszyscy kierowcy zostali {zwolnieni}.', 'All the drivers have been fired.'],
  ['parafia', 'Festyn jest organizowany przez {parafię}.', 'The fair is organised by the parish.'],
  ['oszukać', 'Zostałyśmy {oszukane} przez własnego brata!', 'We were cheated by our own brother! (sisters speaking)'],
  ['postawić', 'Kiedy ten pomnik został {postawiony}?', 'When was this monument put up?'],
  ['remontować', 'Dworzec jest {remontowany} od roku.', 'The station has been under renovation for a year.'],
  ['zapłacić', 'Okup nigdy nie został {zapłacony}.', 'The ransom was never paid.'],
  { type: 'choice', s: 'Sklep {został} zamknięty w zeszłym roku.', t: 'The shop was closed down last year.', o: [['jest', 'That is how things are now. But something happened, last year.'], ['był', 'That would describe the whole of last year: it wasn’t open.'], 'zostało'] },
  { type: 'choice', s: 'Nie wejdziesz, sklep {jest} zamknięty.', t: 'You can’t get in, the shop is closed.', o: [['został', 'That tells what somebody did to it. Here it matters how things are.'], 'być', 'zostanie'] },
  { type: 'choice', s: 'Umowa {została} podpisana wczoraj.', t: 'The contract was signed yesterday.', o: [['jest', 'That is how things are. But it happened yesterday.'], 'został', 'zostało'] },
  { type: 'choice', s: 'Ten obraz został namalowany {przez} dziecko.', t: 'This picture was painted by a child.', o: ['z', 'od', 'za'] },
]);

/* ══ A noun for a whole sentence ══ */

PL.items('SEN:vn', [
  ['wyjście', 'Zgaś światło przed {wyjściem}.', 'Turn off the light before leaving.', { c: 'INS' }],
  ['jedzenie', 'Umyj ręce przed {jedzeniem}.', 'Wash your hands before eating.', { c: 'INS' }],
  ['powrót', 'Zadzwonię zaraz po {powrocie}.', 'I’ll call as soon as I get back.', { c: 'LOC' }],
  ['zrobić', 'Mam dziś dużo do {zrobienia}.', 'I have a lot to do today.'],
  ['przeczytać', 'Po {przeczytaniu} listu długo milczał.', 'After reading the letter he was silent for a long time.'],
  ['wynająć', 'Pokój do {wynajęcia}', 'Room to let', { n: 'You will see this on many a lamp post.' }],
  ['widzieć', 'Do {widzenia}!', 'Goodbye!', { n: '“Until the seeing”: *widzenie* is the noun of *widzieć*. *Do zobaczenia!* is made the same way.' }],
  ['czekać', 'Po godzinie {czekania} poszliśmy do domu.', 'After an hour of waiting we went home.'],
  ['gotować', 'Nie mam czasu na {gotowanie}.', 'I don’t have time for cooking.'],
  ['pójść', 'Przed {pójściem} spać zawsze czytam.', 'Before going to sleep I always read.'],
  ['zakończyć', 'Po {zakończeniu} wojny wrócili do Polski.', 'After the end of the war they returned to Poland.'],
  ['książka', 'Po przeczytaniu {książki} obejrzałam film.', 'After reading the book I watched the film. (a woman)', { c: 'GEN', num: 'sg', n: '*przeczytać książkę*, but *przeczytanie książki*: “the reading of the book”.' }],
  ['zupa', 'Gotowanie {zupy} trwa godzinę.', 'Cooking the soup takes an hour.', { c: 'GEN', num: 'sg' }],
  ['list', 'Pisanie {listów} to moje hobby.', 'Writing letters is my hobby.', { c: 'GEN', num: 'pl' }],
  ['czytać', 'Weź coś do {czytania} na drogę.', 'Take something to read for the journey.'],
  ['pukać', 'Nie wchodź do mnie bez {pukania}!', 'Don’t come into my room without knocking!'],
  ['wyjazd', 'Przed {wyjazdem} do Egiptu muszę wymienić pieniądze.', 'Before leaving for Egypt I have to change some money.'],
  ['mem', 'Wysyłanie {memów} szefowi to ryzykowna sprawa.', 'Sending memes to your boss is a risky business.'],
  ['poznać', 'W tej fryzurze jesteś nie do {poznania}!', 'You’re unrecognisable with that haircut!', { n: '“Not to be recognised.” The same way: *nie do zniesienia*, not to be borne.' }],
  ['oglądać', 'Mateusz zasnął podczas {oglądania} meczu.', 'Mateusz fell asleep while watching the match.'],
  ['palić', 'Rzuciłam {palenie} pięć lat temu.', 'I gave up smoking five years ago. (a woman speaking)'],
  ['zjeść', 'Boli mnie brzuch po {zjedzeniu} tylu pierogów.', 'My stomach hurts after eating so many pierogi.'],
  ['chleb', 'Kupowanie {chleba} na zapas to marnowanie pieniędzy.', 'Buying extra bread in advance is a waste of money.'],
  ['zamykać', 'Prosimy o {zamykanie} drzwi.', 'Please close the door. (a notice)'],
  ['powtórzyć', 'Po setnym {powtórzeniu} wreszcie zapamiętałam.', 'After the hundredth repetition I finally remembered it. (a woman speaking)'],
  ['parkować', 'Dostałem mandat za {parkowanie} na trawniku.', 'I got a fine for parking on the grass. (a man speaking)'],
]);

/* ══ While doing it ══ */

PL.items('SEN:ac', [
  ['patrzeć', 'Odpowiedziała, nie {patrząc} na mnie.', 'She answered without looking at me.'],
  ['wracać', '{Wracając} z pracy, kup chleb.', 'Buy some bread on your way home from work.'],
  ['słuchać', 'Zawsze sprzątam, {słuchając} radia.', 'I always listen to the radio while I tidy up.'],
  ['wiedzieć', 'Nie {wiedząc}, co powiedzieć, milczała.', 'Not knowing what to say, she kept silent.'],
  ['mówić', 'Szczerze {mówiąc}, nie lubię tej zupy.', 'To be honest, I don’t like this soup.', { n: '“Speaking honestly”.' }],
  ['uczyć', 'Dużo się nauczyłam, {ucząc} dzieci.', 'I’ve learned a lot by teaching children. (a woman)'],
  ['być', '{Będąc} w Krakowie, zawsze odwiedzam ciotkę.', 'Whenever I’m in Kraków, I visit my aunt.', { n: 'From *będą*, though it is about the present.' }],
  ['czekać', 'Zjedli wszystko, nie {czekając} na nas.', 'They ate everything without waiting for us.'],
  ['chcieć', 'Nie {chcąc} nikogo budzić, wyszedł po cichu.', 'Not wanting to wake anybody, he left quietly.'],
  ['siedzieć', '{Siedząc} na zwolnieniu, obejrzałam trzy seriale.', 'While I was off sick, I watched three series.'],
  ['powtarzać', '{Powtarzając} plotki, robisz ludziom krzywdę.', 'By repeating gossip, you do people harm.'],
  ['golić', 'Zaciąłem się w szyję, {goląc} się po ciemku.', 'I cut my neck while shaving in the dark.'],
  ['brać', '{Biorąc} kredyt we frankach, nikt o tym nie myślał.', 'Nobody thought about that when taking out a loan in francs.'],
  ['oglądać', 'Płakała, {oglądając} jakiś węgierski dramat.', 'She was crying while watching some Hungarian drama.'],
  ['wychowywać', 'Skończyła studia, {wychowując} dwójkę dzieci.', 'She finished university while bringing up two children.'],
  ['krzyczeć', '{Krzycząc}, niczego nie załatwisz.', 'You won’t get anywhere by shouting.'],
  ['żegnać', 'Wyszedł, nie {żegnając} się z nikim.', 'He left without saying goodbye to anyone.'],
  ['jechać', '{Jadąc} przez wieś, zwolnij.', 'Slow down when you’re driving through a village.'],
  ['szukać', 'Znalazłam stary pamiętnik, {szukając} kluczy.', 'I found an old diary while looking for my keys.'],
  ['płacić', '{Płacąc} kartą, dostaje pani rabat.', 'If you pay by card, you get a discount. (politely, to a woman)'],
  ['myśleć', 'Uśmiechnęła się, {myśląc} o wakacjach.', 'She smiled, thinking about the holidays.'],
  { type: 'choice', q: 'It was raining on your way home. How do you say that?', a: 'Kiedy szedłem do domu, padał deszcz.', o: [['Idąc do domu, padał deszcz.', 'Here the rain is walking home: *-ąc* always belongs to the subject.'], 'Padając do domu, szedł deszcz.'], t: 'When I was walking home, it was raining.' },
  { type: 'read', q: 'What came first?', s: 'Zjadłszy obiad, poszedł spać.', a: 'the lunch', o: [['the sleep', 'Wyspawszy się, zjadł obiad.'], ['neither, it was at the same time', 'Jedząc obiad, zasypiał.']], t: 'Having eaten lunch, he went to sleep.' },
]);

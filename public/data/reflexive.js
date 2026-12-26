/* ═══════════════════════════════════════════════════════════════
   data/reflexive.js — The word się, and the past without a person

   Six things się does, each a rule with sentences to fill in. The
   cue is the verb without się (uczyć, to teach) wherever there is
   one, so the card shows what się does to its meaning. Every
   sentence also becomes a card "What is się doing here?", which is
   why the subjects are chosen so that only one answer is true:
   singular where it is "themselves", feminine or plural things
   where "it just happens".

   The family at the end asks for the meanings of the pairs:
   nudzić się is to be bored, not to bore.
   ═══════════════════════════════════════════════════════════════ */

PL.groups('verbs', [
  { id: 'SIE', before: 'MOT', t: 'The word *się*', pl: 'czasowniki zwrotne', pattern: 'sie',
    intro: 'One of the commonest words in Polish, and English mostly has nothing for it. It never changes, whoever it is about, and it says that the action does not go out to somebody else: it stays with the one who does it (*myję się*), goes to and fro between two (*znamy się*), or has nobody behind it (*zepsuło się*). With it a verb often becomes another verb in English: *uczyć* is to teach, *uczyć się* to learn.' },
]);

PL.pattern('sie', {
  t: 'Without *się*, and with it', kind: 'list',
  rows: [
    ['uczyć', 'teach → *uczyć się* learn'],
    ['nazywać', 'call → *nazywać się* be called'],
    ['cieszyć', 'please → *cieszyć się* be glad'],
    ['nudzić', 'bore → *nudzić się* be bored'],
    ['zepsuć', 'break → *zepsuć się* break down'],
    ['spotkać', 'meet, run into → *spotkać się* meet up'],
    ['mówić', 'say → *mówi się* people say'],
  ],
  note: '*się* comes early in the sentence, but never first, and never straight after *nie*. It stands last only where no other word could carry it: *Jak się nazywasz?*, but *Uczę się* and *Nie martw się*.',
});

PL.rules('verbs', 'SIE', {
  'SIE:self': { o: 9.2, f: 3, wants: 'a form with *się*', t: 'Done to oneself: *uczyć → uczyć się*',
    x: '*Myję psa* is “I wash the dog”, *Myję się* is “I wash”. With *się* the action stays with the one who does it, and the word is the same for every person: *myję się, myjesz się, myją się*. English often has a different verb for this: *uczyć* teach → *uczyć się* learn, *nazywać* call → *nazywać się* be called, *położyć* put down → *położyć się* lie down.' },
  'SIE:always': { o: 9.3, f: 3, t: 'Never without it: *bać się, śmiać się*',
    x: 'Some verbs have no version without *się*, so learn the two words as one: *bać się* (be afraid), *śmiać się* (laugh), *starać się* (try), *spodziewać się* (expect), *podobać się* (please: *Podoba mi się*, I like it). In a dictionary they stand under the verb all the same. The *się* can be a few words away from its verb: *Czego się tak boisz?*' },
  'SIE:feel': { o: 9.4, f: 2, t: 'Feelings: *cieszyć → cieszyć się*',
    x: 'These verbs put a feeling into somebody: *Ten list mnie cieszy* (this letter pleases me). Turn them round with *się* and the one who has the feeling is the subject: *Cieszę się* (I’m glad). The same with *denerwować* annoy → *denerwować się* get annoyed, *nudzić* bore → *nudzić się* be bored, *dziwić* surprise → *dziwić się* be surprised, *obrazić* offend → *obrazić się* take offence.' },
  'SIE:itself': { o: 13.2, f: 2, t: 'It just happens: *Drzwi się otwierają*',
    x: '*Otwieram drzwi*: I open the door. *Drzwi się otwierają*: the door opens. English uses the same verb for both (open, end, change, stop, break), Polish adds *się* when nobody is doing it: *Film się kończy. Nic się nie zmieniło.* It is also the tactful way to own up: *Szklanka się stłukła* (the glass got broken).' },
  'SIE:each': { o: 15.2, f: 2, t: 'Each other: *Znamy się*',
    x: 'Where there are two sides, *się* is “each other”: *Znamy się od lat* (we’ve known each other for years), *Moi rodzice się kochają* (my parents love each other), *Spotkajmy się!* (let’s meet). If only one side is the subject, the other joins with *z*: *Spotykam się z Anią*.' },
  'SIE:one': { o: 18.5, f: 2, wants: 'a form with *się*', t: 'You, one, people: *Jak się to mówi?*',
    x: 'The “he, she” form with *się* and no subject is about people in general: *mówi się* (they say), *Jak się to pisze?* (how do you spell it?), *Tu się nie pali* (no smoking here). In the past it ends in *-ło*: *Dawniej pisało się listy* (people used to write letters). Add somebody in the dative and it is about how it goes for them: *Dobrze mi się tu pracuje* (I like working here, “it works well to me here”).' },
});

PL.rules('verbs', 'PAST', {
  'PAST:no': { o: 19.5, f: 2, pattern: 'v-no', q: 'Which form in *-no* or *-to* fits?', wants: 'the form in *-no* or *-to*', t: 'Somebody did it: *sprzedano, umyto*',
    x: 'Give the passive participle a last *-o* (*sprzedany → sprzedano, umyty → umyto*) and it says that somebody did it, without a word about who. It is always past, it never changes, and what it was done to stays an object: *Sprzedano fabrykę* (the factory has been sold). You will meet it in the news, on notices and in history books. In conversation people say “they” instead: *Sprzedali fabrykę*.' },
});

PL.pattern('v-no', {
  t: 'From the participle to *-no, -to*', kind: 'list', en: true,
  rows: [
    ['*-ty → -to*', '*umyty → umyto, zdjęty → zdjęto, przyjęty → przyjęto*'],
    ['*-ny → -no*', '*sprzedany → sprzedano, napisany → napisano, wydany → wydano*'],
    ['*-ony → -ono*', '*kupiony → kupiono, zmieniony → zmieniono, zaproszony → zaproszono*'],
    ['no participle', '*czekać → czekano, rozmawiać → rozmawiano*: it works for these too'],
  ],
});

/* The fourth part is the word the question is about. "They do it to themselves" is not offered where it could
   be argued for (Drzwi się otwierają), nor "it just happens" beside a verb that is never without się. */
PL.reasons({
  'SIE:self': ['whoever does it, does it to themselves', 'oneself', ['SIE:each', 'SIE:one', 'SIE:always', 'SIE:itself'], 'się'],
  'SIE:always': ['nothing by itself: this verb is never without it', '', ['SIE:self', 'SIE:each', 'SIE:one', 'SIE:feel'], 'się'],
  'SIE:feel': ['it turns “give somebody the feeling” into “have it”', 'oneself', ['SIE:each', 'SIE:one', 'SIE:always'], 'się'],
  'SIE:itself': ['it just happens, without anyone doing it', 'by itself', ['SIE:each', 'SIE:one', 'SIE:always', 'SIE:feel'], 'się'],
  'SIE:each': ['two sides do it to each other', 'each other', ['SIE:self', 'SIE:one', 'SIE:always', 'SIE:itself'], 'się'],
  'SIE:one': ['nobody in particular: people do it', 'one, people', ['SIE:self', 'SIE:each', 'SIE:always', 'SIE:feel'], 'się'],
});

/* ══ To oneself ══ */

PL.items('SIE:self', [
  ['uczyć', '{Uczę się} polskiego od roku.', 'I’ve been learning Polish for a year.', { n: '“I teach myself of Polish”: *uczyć się* takes the genitive.' }],
  ['uczyć', 'Kasia {uczy się} grać na skrzypcach.', 'Kasia is learning to play the violin.'],
  ['myć', 'Kot {myje się} po obiedzie.', 'The cat is having a wash after lunch.'],
  ['bawić', 'Dziecko {bawi się} w ogrodzie.', 'The child is playing in the garden.', { n: '*bawić* is to amuse somebody. Amusing yourself is playing, or, for grown-ups, having a good time: *Baw się dobrze!*' }],
  ['nazywać', 'Jak {się nazywasz}?', 'What’s your name?', { why: false, n: '“How do you call yourself?” It asks for the surname, or the whole name. For the first name it is *Jak masz na imię?*' }],
  ['ubierać', 'Ola zawsze {ubiera się} na czarno.', 'Ola always dresses in black.'],
  ['golić', 'Tata {goli się} codziennie rano.', 'Dad shaves every morning.'],
  ['czesać', 'Mama {czesze się} przed lustrem.', 'Mum is combing her hair in front of the mirror.'],
  ['przedstawić', 'Proszę {się przedstawić}.', 'Please introduce yourself.'],
  ['położyć', '{Połóż się} na chwilę.', 'Lie down for a moment.'],
  ['schować', 'Kot {schował się} pod łóżkiem.', 'The cat has hidden under the bed.'],
  ['przygotować', '{Przygotuj się} na najgorsze.', 'Prepare for the worst.'],
  ['rozebrać', 'Przed sauną trzeba {się rozebrać}.', 'You have to undress before the sauna.', { arguable: ['SIE:one'] }],
  ['skaleczyć', '{Skaleczyłem się} w palec.', 'I’ve cut my finger. (a man)'],
  ['zważyć', 'Muszę {się zważyć}.', 'I need to weigh myself.'],
  ['chwalić', 'On ciągle {się chwali}.', 'He’s always boasting.', { n: '*chwalić* is to praise: he keeps praising himself.' }],
  ['kąpać', 'Latem {kąpię się} w jeziorze.', 'In summer I bathe in the lake.'],
  ['oszukiwać', 'Nie {oszukuj się}.', 'Don’t fool yourself.', { also: ['oszukuj siebie', 'oszukujcie siebie', 'oszukuj samego siebie', 'oszukuj samej siebie'] }],
]);

/* ══ Never without it ══ */

PL.items('SIE:always', [
  ['bać się', '{Boję się} pająków.', 'I’m afraid of spiders.'],
  ['bać się', 'Czego {się boisz}?', 'What are you afraid of?'],
  ['śmiać się', 'Dlaczego {się śmiejesz}?', 'Why are you laughing?'],
  ['starać się', '{Staram się} mówić wolniej.', 'I’m trying to speak more slowly.'],
  ['dziać się', 'Co tu {się dzieje}?', 'What’s going on here?'],
  ['podobać się', 'Ten film bardzo mi {się podobał}.', 'I liked this film a lot.', { n: 'The film is the subject: it pleased *me*, in the dative.' }],
  ['spodziewać się', '{Spodziewamy się} gości.', 'We’re expecting guests.'],
  ['uśmiechać się', 'Ona zawsze {się uśmiecha}.', 'She’s always smiling.'],
  ['zdarzać się', 'Takie rzeczy {się zdarzają}.', 'Things like that happen.'],
  ['zdarzyć się', 'Wypadek {zdarzył się} w nocy.', 'The accident happened during the night.'],
  ['modlić się', 'Babcia {modli się} co wieczór.', 'Grandma prays every evening.'],
  ['opiekować się', 'Kto {opiekuje się} dzieckiem?', 'Who’s looking after the child?'],
  ['wstydzić się', 'Nie {wstydź się}!', 'Don’t be shy!'],
  ['wahać się', 'Długo {się wahałem}.', 'I hesitated for a long time. (a man)'],
  ['zgadzać się', '{Zgadzam się} z tobą.', 'I agree with you.'],
  ['przyglądać się', 'Kot {przygląda się} ptakom.', 'The cat is watching the birds.'],
  ['stać się', 'Kiedy to {się stało}?', 'When did it happen?', { n: '*stać* alone is to stand. *stać się*, to happen or become, is another verb, with the future *stanie się*.' }],
  ['stać się', 'Po tym filmie {stała się} sławna.', 'After that film she became famous.'],
]);

/* ══ Feelings ══ */

PL.items('SIE:feel', [
  ['cieszyć', '{Cieszę się}, że jesteś.', 'I’m glad you’re here.'],
  ['denerwować', 'Dlaczego {się denerwujesz}?', 'Why are you getting annoyed?'],
  ['martwić', 'Nie {martw się}, wszystko będzie dobrze.', 'Don’t worry, everything will be fine.'],
  ['nudzić', 'Na wykładach strasznie {się nudzę}.', 'I get terribly bored at lectures.'],
  ['interesować', 'Mój brat {interesuje się} historią.', 'My brother is interested in history.', { n: 'What the interest is “by” stands in the instrumental.' }],
  ['dziwić', '{Dziwię się}, że jeszcze pracujesz.', 'I’m surprised you’re still working.'],
  ['przestraszyć', 'Pies {przestraszył się} burzy.', 'The dog was frightened by the storm.'],
  ['obrazić', 'Mam nadzieję, że {się nie obraziłaś}.', 'I hope you’re not offended. (to a woman)'],
  ['zdenerwować', 'Szef bardzo {się zdenerwował}.', 'The boss got very annoyed.'],
  ['ucieszyć', 'Babcia {ucieszyła się} na nasz widok.', 'Grandma was pleased to see us.'],
  ['złościć', 'Nie {złość się} na mnie.', 'Don’t be angry with me.'],
  ['męczyć', 'W górach szybko {się męczę}.', 'In the mountains I get tired quickly.'],
  ['wzruszyć', 'Na tym filmie {wzruszyłam się} do łez.', 'That film moved me to tears. (a woman)'],
  ['uspokoić', '{Uspokój się}!', 'Calm down!'],
  ['zdziwić', 'Szef {się zdziwił}, kiedy zadzwoniłam.', 'The boss was surprised when I rang.'],
  ['stresować', 'Niepotrzebnie {się stresujesz}, masz jeszcze czas.', 'You’re getting stressed for nothing, you still have time.'],
  ['wkurzać', '{Wkurzam się}, kiedy on się tak popisuje.', 'I get mad when he shows off like that. (casual)'],
  ['przerazić', 'Mama {przeraziła się|się przeraziła}, kiedy zobaczyła rachunek.', 'Mum was horrified when she saw the bill.'],
  ['obrażać', 'Od razu {się obrażasz}, a ja tylko żartowałem.', 'You take offence straight away, and I was only joking. (to a friend)'],
  ['przejmować', 'Nie {przejmuj się} tym, co gadają ludzie.', 'Don’t worry about what people say. (to a friend)'],
  ['bawić', 'Dobrze {się bawiliście|bawiliście się} na weselu?', 'Did you have a good time at the wedding? (to a couple, your friends)'],
  ['zachwycać', 'Goście {zachwycali się|się zachwycali} twoim ciastem.', 'The guests were raving about your cake.'],
  ['rozczarować', 'Trochę {się rozczarowałam|rozczarowałam się} tym hotelem.', 'I was a bit disappointed with this hotel. (a woman speaking)'],
  ['krępować', 'Nie {krępuj się}, weź jeszcze kawałek.', 'Don’t be shy, have another piece.'],
  ['relaksować', 'Dziwne, ale {relaksuję się|się relaksuję}, gdy zmywam naczynia.', 'It’s odd, but I relax when I’m washing the dishes.'],
  ['irytować', 'Tata {irytuje się|się irytuje}, gdy komentuję mecz.', 'Dad gets irritated when I comment on the match.'],
  ['niepokoić', 'Rodzice {niepokoją się|się niepokoją}, że z nikim się nie przyjaźnię.', 'My parents are worried that I’m not friends with anybody.'],
]);

/* ══ It just happens ══ */

PL.items('SIE:itself', [
  ['otwierać', 'Te drzwi {otwierają się} same.', 'This door opens by itself.'],
  ['kończyć', 'Moja cierpliwość {się kończy}.', 'My patience is running out.'],
  ['zepsuć', 'Winda {zepsuła się} wczoraj.', 'The lift broke down yesterday.'],
  ['stłuc', 'Szklanka {stłukła się} w zmywarce.', 'A glass got broken in the dishwasher.'],
  ['zmieniać', 'Pogoda {zmienia się} co godzinę.', 'The weather changes every hour.'],
  ['zmienić', 'Nic {się nie zmieniło}.', 'Nothing has changed.'],
  ['gotować', 'Woda już {się gotuje}.', 'The water is already boiling.'],
  ['zgubić', 'Moje klucze gdzieś {się zgubiły}.', 'My keys have got lost somewhere.'],
  ['kręcić', 'Ziemia {kręci się} wokół Słońca.', 'The Earth goes round the Sun.'],
  ['zatrzymać', 'Winda nagle {się zatrzymała}.', 'Suddenly the lift stopped.'],
  ['palić', 'Patelnia {się pali}!', 'The frying pan is on fire!'],
  ['skończyć', 'Kawa {się skończyła}.', 'We’re out of coffee.', { n: '“The coffee has ended.”' }],
  ['obudzić', '{Obudziłam się} o szóstej.', 'I woke up at six. (a woman)', { n: '*obudzić* is to wake somebody else.' }],
  ['rozlać', 'Kawa {rozlała się} po całym stole.', 'The coffee has spilled all over the table.'],
  ['zacząć', 'Wojna {zaczęła się} we wrześniu.', 'The war began in September.'],
  ['rozładować', 'Nie dzwoniłam, bo telefon mi {się rozładował}.', 'I didn’t call because my phone died.'],
  ['wlewać', 'Ratunku, woda {wlewa się|się wlewa} do piwnicy!', 'Help, water’s pouring into the cellar!'],
  ['rozciągać', 'Ten sweter {rozciąga się|się rozciąga} w praniu.', 'This jumper stretches in the wash.'],
  ['zaciąć', 'Zamek {się zaciął|zaciął się}, nie mogę wyjść!', 'The lock has jammed, I can’t get out!'],
  ['przeciągnąć', 'Zebranie {przeciągnęło się|się przeciągnęło} o godzinę.', 'The meeting ran over by an hour.'],
  ['uruchomić', 'Alarm {uruchomił się|się uruchomił} w środku nocy.', 'The alarm went off in the middle of the night.'],
  ['urwać', 'Guzik mi {się urwał}, masz igłę?', 'My button’s come off, have you got a needle?'],
  ['toczyć', 'Życie {toczy się|się toczy} dalej.', 'Life goes on.'],
  ['ściemniać', '{Ściemnia się}, włącz światła!', 'It’s getting dark, put the headlights on!'],
  ['ujawnić', 'Choroba {ujawniła się|się ujawniła} dopiero po latach.', 'The illness only showed itself years later.'],
  ['przeziębić', 'Chyba {się przeziębiłam}, boli mnie gardło.', 'I think I’ve caught a cold, my throat hurts. (a woman speaking)'],
  ['powtórzyć', 'Boję się, że to {się powtórzy}.', 'I’m afraid it will happen again.'],
]);

/* ══ Each other ══ */

PL.items('SIE:each', [
  ['znać', '{Znamy się} od dziecka.', 'We’ve known each other since childhood.'],
  ['spotkać', 'Gdzie {się spotkamy}?', 'Where shall we meet?'],
  ['widzieć', '{Widzimy się} jutro!', 'See you tomorrow!', { n: '“We see each other tomorrow.”' }],
  ['widzieć', 'Dawno {się nie widzieliśmy}!', 'We haven’t seen each other for ages!'],
  ['kochać', 'Moi rodzice bardzo {się kochają}.', 'My parents love each other very much.'],
  ['kłócić', 'Sąsiedzi znowu {się kłócą}.', 'The neighbours are arguing again.', { arguable: ['SIE:always'] }],
  ['spotykać', '{Spotykamy się} w każdy piątek.', 'We meet every Friday.'],
  ['rozumieć', 'Siostry dobrze {się rozumieją}.', 'The sisters understand each other well.'],
  ['bić', 'Chłopcy {biją się} o piłkę.', 'The boys are fighting over a ball.'],
  ['poznać', '{Poznaliśmy się} na studiach.', 'We met at university.'],
  ['pożegnać', '{Pożegnaliśmy się} na dworcu.', 'We said goodbye at the station.'],
  ['całować', 'Zakochani {całują się} na ławce.', 'The lovers are kissing on a bench.'],
  ['lubić', 'Nie {lubimy się}, ale pracujemy razem.', 'We don’t like each other, but we work together.'],
  ['umówić', '{Umówmy się} na piątek.', 'Let’s arrange to meet on Friday.'],
  ['przywitać', 'Wszyscy {przywitali się} i usiedli.', 'They all greeted each other and sat down.'],
  ['pogodzić', 'Dzieci już {się pogodziły}.', 'The children have already made up.'],
  ['pobierać', '{Pobieramy się} w czerwcu!', 'We’re getting married in June!'],
  ['kopać', 'Czemu {się kopiecie|kopiecie się} pod stołem?', 'Why are you kicking each other under the table? (to children)'],
  ['minąć', '{Minęliśmy się|Minęłyśmy się} na schodach.', 'We passed each other on the stairs.'],
  ['zdzwonić', 'Nie usuwaj mojego numeru, jeszcze {się zdzwonimy}.', 'Don’t delete my number, we’ll give each other a ring.'],
  ['nienawidzić', 'Te dwa koty {się nienawidzą|nienawidzą się}.', 'These two cats hate each other.'],
  ['krytykować', 'W naszym zespole nie {krytykujemy się} przy klientach.', 'In our team we don’t criticise each other in front of clients.'],
  ['szukać', '{Szukaliśmy się|Szukałyśmy się} po całym dworcu.', 'We were looking for each other all over the station.'],
  ['blokować', 'Na parkingu auta {blokują się|się blokują} nawzajem.', 'The cars in the car park are blocking each other.'],
  ['widywać', '{Widujemy się} tylko na pogrzebach.', 'We only see each other at funerals.'],
  ['spotkać', '{Spotkajmy się} i zaplanujmy wakacje.', 'Let’s meet and plan the holidays.'],
  ['pokłócić', 'Znowu {pokłóciłem się|się pokłóciłem} z szefem.', 'I’ve quarrelled with my boss again. (a man speaking)'],
]);

/* ══ People in general ══ */

PL.items('SIE:one', [
  ['pisać', 'Jak {się pisze} to słowo?', 'How do you spell this word? (people in general)'],
  ['mówić', 'Jak {się mówi} po fińsku „dziękuję”?', 'How do you say “thank you” in Finnish?'],
  ['mówić', '{Mówi się}, że to będzie ostra zima.', 'They say it’s going to be a harsh winter.', { also: ['Mówią', 'Ludzie mówią'] }],
  ['palić', 'Tu {się nie pali}.', 'No smoking here.', { also: ['nie wolno palić', 'nie palimy'] }],
  ['mieszkać', 'Tutaj dobrze {się mieszka}.', 'It’s good living here.'],
  ['jeść', 'W Polsce {je się} dużo zup.', 'People eat a lot of soup in Poland.', { also: ['ludzie jedzą'] }],
  ['kupować', 'Gdzie {się kupuje} bilety?', 'Where do you buy tickets? (people in general)'],
  ['robić', 'Tego {się nie robi}.', 'That’s just not done.'],
  ['pracować', 'W niedzielę {się nie pracuje}.', 'You don’t work on Sundays. (people in general)'],
  ['pisać', 'Dawniej {pisało się} listy.', 'People used to write letters.', { also: ['pisano', 'ludzie pisali'] }],
  ['płacić', 'Tutaj {płaci się} tylko gotówką.', 'Here you pay in cash only. (people in general)'],
  ['siedzieć', 'Na tym krześle wygodnie {się siedzi}.', 'This chair is comfortable to sit on.'],
  ['spać', 'Dobrze ci {się spało}?', 'Did you sleep well?', { why: false, sie: 'it went', n: '“Did it sleep well to you?” The sleeper is in the dative, and nobody is the subject.' }],
  ['zdejmować', 'W polskim domu {zdejmuje się} buty.', 'In a Polish home you take your shoes off. (people in general)'],
  ['czekać', 'Długo {się czeka} na wizytę?', 'Is there a long wait for an appointment?'],
  ['prać', 'W jakiej temperaturze {pierze} się wełnę?', 'At what temperature do you wash wool? (people in general)'],
  ['żyć', 'Raz się {żyje}!', 'You only live once!'],
  ['łapać', 'Gdzie się tu {łapie} taksówkę?', 'Where do you catch a taxi around here? (people in general)'],
  ['rozmawiać', 'Świetnie mi się z tobą {rozmawia}.', 'I really enjoy talking to you.'],
  ['malować', 'Najpierw {maluje} się sufit, potem ściany.', 'First you paint the ceiling, then the walls. (people in general)'],
  ['stać', 'Za komuny godzinami {stało} się w kolejkach.', 'Under communism people stood in queues for hours.'],
  ['obiecywać', 'Łatwo się {obiecuje}, trudniej dotrzymać słowa.', 'It’s easy to make promises, harder to keep your word.'],
  ['jechać', 'Jak wam się {jechało}?', 'How was your journey? (to several people)'],
  ['przekraczać', 'Na tej drodze często {przekracza} się prędkość.', 'People often break the speed limit on this road.'],
  ['okłamywać', 'Przyjaciół się nie {okłamuje}.', 'You don’t lie to your friends. (people in general)'],
  ['reagować', 'Jak się {reaguje} na taką wiadomość?', 'How do you react to news like that? (people in general)'],
  ['czytać', 'Tę książkę naprawdę dobrze się {czyta}.', 'This book is a really good read.'],
]);

/* ══ Somebody did it ══ */

PL.items('PAST:no', [
  ['zamknąć', '{Zamknięto} drogę do Krakowa.', 'The road to Kraków has been closed.', { also: ['Zamknęli'] }],
  ['znaleźć', '{Znaleziono} czarny portfel.', 'A black wallet has been found.', { also: ['Został znaleziony', 'Znaleźli'] }],
  ['założyć', 'Uniwersytet w Krakowie {założono} w 1364 roku.', 'The university in Kraków was founded in 1364.', { also: ['został założony', 'założyli'] }],
  ['odbudować', 'Po wojnie {odbudowano} Stare Miasto.', 'After the war the Old Town was rebuilt.', { also: ['zostało odbudowane', 'odbudowali'] }],
  ['otworzyć', 'Na naszej ulicy {otwarto} nową księgarnię.', 'A new bookshop has opened in our street.', { also: ['otworzyli'] }],
  ['zorganizować', 'W szkole {zorganizowano} koncert.', 'A concert was organised at the school.', { also: ['został zorganizowany', 'zorganizowali'] }],
  ['skraść', 'Z muzeum {skradziono} trzy obrazy.', 'Three paintings have been stolen from the museum.', { also: ['zostały skradzione', 'skradli'] }],
  ['wierzyć', 'Dawniej {wierzono} w czarownice.', 'People used to believe in witches.', { also: ['wierzyło się', 'się wierzyło', 'ludzie wierzyli'] }],
  ['kręcić', 'Tutaj {kręcono} znany film.', 'A well-known film was shot here.', { also: ['kręcili', 'był kręcony'] }],
  ['odwołać', '{Odwołano} wszystkie pociągi.', 'All the trains have been cancelled.', { also: ['Odwołali', 'Zostały odwołane'] }],
  ['podać', '{Podano} do stołu!', 'Dinner is served!'],
  ['zjeść', 'Kolację {zjedzono} w milczeniu.', 'Supper was eaten in silence.', { also: ['zjedli'] }],
  ['mówić', 'W tym domu {mówiono} po polsku.', 'Polish was spoken in this house.', { also: ['mówiło się', 'się mówiło', 'mówili'] }],
  ['wybrać', '{Wybrano} nowego prezydenta.', 'A new president has been elected.', { also: ['Wybrali'] }],
  ['zbudować', 'Kościół {zbudowano} w XV wieku.', 'The church was built in the 15th century.', { also: ['został zbudowany', 'zbudowali'] }],
  ['zatrzymać', '{Zatrzymano} dwóch kierowców.', 'Two drivers have been detained.', { also: ['Zatrzymali'] }],
  ['popełnić', '{Popełniono} błąd.', 'A mistake was made.', { also: ['Został popełniony'], n: 'The classic: it happened, and nobody says who.' }],
  ['zapomnieć', 'O tej sprawie szybko {zapomniano}.', 'The matter was soon forgotten.', { also: ['się zapomniało', 'zapomnieli'] }],
]);

/* ══ What the pairs mean ══ */

PL.nest({
  id: 'się', root: 'się', gloss: 'oneself', kind: 'pattern',
  roots: { staw: 'put, stand', pal: 'burn', mów: 'speak' },
  intro: 'The same verb without *się* means something else, and mixing them up can be funny: *Nudzę* is “I’m boring you”.',
  m: [
    ['uczyć się', 'ucz|-yć', 'to learn, study', 'SIE:self', 'uczyć', { nobuild: true, noroot: true, trap: 'to teach' }],
    ['bawić się', 'baw|-ić', 'to play; to have fun', 'SIE:self', 'bawić', { nobuild: true, noroot: true, trap: 'to amuse (somebody)' }],
    ['nazywać się', 'na-|zyw|-ać', 'to be called (a name)', 'SIE:self', 'nazywać', { nobuild: true, noroot: true, trap: 'to call (somebody something)', gl: ['on', 'call', ''] }],
    ['przedstawić się', 'przed-|staw|-ić', 'to introduce oneself', 'SIE:self', 'przedstawić', { nobuild: true, noroot: true, trap: 'to present (a plan)' }],
    ['położyć się', 'po-|łoż|-yć', 'to lie down', 'SIE:self', 'położyć', { p: 'done', nobuild: true, noroot: true, trap: 'to put down' }],
    ['schować się', 's-|chow|-ać', 'to hide (oneself)', 'SIE:self', 'schować', { p: 'done', nobuild: true, noroot: true, trap: 'to put away, hide (something)' }],
    ['chwalić się', 'chwal|-ić', 'to boast, show off', 'SIE:self', 'chwalić', { nobuild: true, noroot: true, trap: 'to praise' }],
    ['kąpać się', 'kąp|-ać', 'to have a bath; to bathe', 'SIE:self', 'kąpać', { nobuild: true, noroot: true, trap: 'to give a bath to' }],
    ['cieszyć się', 'ciesz|-yć', 'to be glad', 'SIE:feel', 'cieszyć', { nobuild: true, noroot: true, trap: 'to please (somebody)' }],
    ['denerwować się', 'de-|nerw|-ować', 'to be nervous; to get annoyed', 'SIE:feel', 'denerwować', { nobuild: true, noroot: true, trap: 'to annoy (somebody)', gl: ['out of', 'nerve', '(verb)'] }],
    ['martwić się', 'martw|-ić', 'to worry', 'SIE:feel', 'martwić', { nobuild: true, noroot: true, trap: 'to upset (somebody)', gl: ['dead, worry', ''], n: 'The root is *martwy*, dead: a worry was once something that “deadens” you.' }],
    ['nudzić się', 'nudz|-ić', 'to be bored', 'SIE:feel', 'nudzić', { nobuild: true, noroot: true, trap: 'to bore (somebody)' }],
    ['dziwić się', 'dziw|-ić', 'to be surprised', 'SIE:feel', 'dziwić', { nobuild: true, noroot: true, trap: 'to surprise (somebody)' }],
    ['obrazić się', 'ob-|raz|-ić', 'to take offence', 'SIE:feel', 'obrazić', { nobuild: true, noroot: true, trap: 'to insult (somebody)', gl: ['at', 'strike', ''] }],
    ['męczyć się', 'męcz|-yć', 'to get tired; to struggle', 'SIE:feel', 'męczyć', { nobuild: true, noroot: true, trap: 'to torment (somebody)' }],
    ['zepsuć się', 'ze-|psu|-ć', 'to break down; to go off (food)', 'SIE:itself', 'zepsuć', { p: 'done', nobuild: true, noroot: true, trap: 'to break, spoil (something)' }],
    ['skończyć się', 's-|kończ|-yć', 'to end, run out', 'SIE:itself', 'skończyć', { p: 'done', nobuild: true, noroot: true, trap: 'to finish (something)' }],
    ['zgubić się', 'z-|gub|-ić', 'to get lost', 'SIE:itself', 'zgubić', { p: 'done', nobuild: true, noroot: true, trap: 'to lose (something)' }],
    ['obudzić się', 'o-|budz|-ić', 'to wake up', 'SIE:itself', 'obudzić', { p: 'done', nobuild: true, noroot: true, trap: 'to wake (somebody)' }],
    ['palić się', 'pal|-ić', 'to burn, be on fire; to be on (a light)', 'SIE:itself', 'palić', { nobuild: true, noroot: true, trap: 'to smoke' }],
    ['spotkać się', 's-|potk|-ać', 'to meet up', 'SIE:each', 'spotkać', { nobuild: true, noroot: true, trap: 'to run into (somebody)', gl: ['together', 'stumble', ''] }],
    ['pożegnać się', 'po-|żegn|-ać', 'to say goodbye (to each other)', 'SIE:each', 'pożegnać', { nobuild: true, noroot: true, trap: 'to see (somebody) off', gl: ['done', 'bless', ''] }],
    ['umówić się', 'u-|mów|-ić', 'to arrange to meet; to agree (on something)', 'SIE:each', 'umówić', { p: 'settled', nobuild: true, noroot: true, trap: 'to make an appointment for (somebody)' }],
    ['bić się', 'bi|-ć', 'to fight', 'SIE:each', 'bić', { nobuild: true, noroot: true, trap: 'to beat (somebody)' }],
  ],
});

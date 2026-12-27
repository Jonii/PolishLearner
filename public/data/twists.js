/* ═══════════════════════════════════════════════════════════════
   data/twists.js — A prefix and się

   najeść się, wyspać się, dogadać się: prefix and się come as a pair
   and say how the doer fared. All cards are of one kind:
     T('jeść', 'najeść', 'Dziękuję, już się {najadłam}.', 'Thank you, …',
       [['przejadłam', 'what that would be'], …])
   The clue is the plain verb. The wrong choices are the same verb with
   other prefixes, and each comes with a word on what it is really for:
   with one verb and five prefixes one sees what the prefix does.
   The families behind them are in families-senses.js.
   ═══════════════════════════════════════════════════════════════ */

(() => {
  const T = (cue, lem, s, t, o, more) => [cue, s, t, { lem, o, ...(more || {}) }];

  PL.groups('prefixes', [
    { id: 'TWIST', before: 'ASP', t: 'A prefix and *się*, two halves of one idea', pl: 'przedrostek i się',
      intro: 'Put a prefix before an ordinary verb and *się* beside it, and the two together say how it went for the one who does it. Take *gadać*, to chat. *Nagadać się* is to chat until you have had enough, *rozgadać się* to get talking, *zagadać się* to talk and forget the time, *wygadać się* to get it all off your chest, *dogadać się* to reach an understanding. Without *się* these words are either gone (there is no *najeść*) or mean something else: *wygadać tajemnicę* is to blurt out a secret.' },
  ]);

  const list = (id, t, rows, note) => PL.pattern(id, { t, kind: 'list', en: true, rows, ...(note ? { note } : {}) });
  list('twist-fill', 'More of the kind', [
    ['*nasiedzieć się w poczekalni*', 'to sit in a waiting room for ages'],
    ['*najeździć się po mieście*', 'to drive all over town, until you have had enough of it'],
    ['*nałykać się wody*', 'to swallow a lot of water'],
    ['*wyleżeć się*', 'to lie in bed for as long as you like'],
    ['*wygrzać się na słońcu*', 'to get warm through and through in the sun'],
    ['*wynudzić się*', 'to be bored to death'],
    ['*umęczyć się*', 'to wear yourself out'],
  ], 'With **na-** the thing there was so much of stands in the genitive: *wody*.');
  list('twist-start', 'More of the kind', [
    ['*rozkaszleć się*', 'to start coughing and not be able to stop'],
    ['*rozśpiewać się*', 'to get into singing'],
    ['*rozgrzać się*', 'to warm up'],
    ['*rozleniwić się*', 'to grow lazy'],
    ['*zagapić się*', 'to gape at something and miss the rest'],
    ['*zagalopować się*', 'to get carried away, “to gallop too far”'],
  ]);
  list('twist-mark', 'More of the kind', [
    ['*dopchać się do wyjścia*', 'to push your way through to the exit'],
    ['*dokopać się do wody*', 'to dig down to the water'],
    ['*doigrać się*', 'to ask for trouble until you get it'],
    ['*przeziębić się*', 'to catch a cold, “to get too cold”'],
    ['*przemęczyć się*', 'to overtire yourself'],
    ['*przejęzyczyć się*', 'to make a slip of the tongue'],
  ], 'What you get to in the end stands after *do*, or without it, but always in the genitive.');
  list('twist-close', 'More of the kind', [
    ['*przysunąć się do ognia*', 'to move closer to the fire'],
    ['*przyczepić się do rękawa*', 'to get stuck to the sleeve'],
    ['*przymilać się do babci*', 'to make up to Grandma'],
    ['*wtulić się w poduszkę*', 'to nestle into the pillow'],
    ['*wmieszać się w tłum*', 'to mingle with the crowd'],
    ['*wżyć się w rolę*', 'to get right inside a part'],
  ], '**przy-** goes with *do*, or with the dative when you look or listen. **w-** goes with *w* and the accusative, or with *do* when you break in or join in: *włamać się do sklepu*.');
  list('twist-crowd', 'More of the kind', [
    ['*skupić się*', 'to crowd together; to concentrate'],
    ['*zgromadzić się na rynku*', 'to gather in the market square'],
    ['*zderzyć się*', 'to collide'],
    ['*rozstać się*', 'to part'],
    ['*rozsypać się*', 'to spill, to go everywhere'],
    ['*rozpierzchnąć się*', 'to scatter'],
  ]);

  PL.rules('prefixes', 'TWIST', {
    'TWIST:fill': { o: 14.6, f: 2, pattern: 'twist-fill', q: 'Which prefix belongs here, beside *się*?', t: 'Enough, and plenty: *nasiedzieć się, wyleżeć się*',
      x: 'With *się* the prefix measures the one who does it: how full, how tired, how pleased. **na-** piles it up, until you have had your fill, or more than you wanted: *nasiedzieć się w poczekalni*, to sit in a waiting room for ages. What there was so much of is in the genitive: *nałykać się wody*, to swallow a lot of water. **wy-** goes on until it is all out and you need no more: *wyleżeć się*, to lie in bed for as long as you like. **u-** is for fun and for hard work, and says that there was a good deal of it: *umęczyć się*, to wear yourself out.' },
    'TWIST:start': { o: 14.7, f: 2, pattern: 'twist-start', q: 'Which prefix belongs here, beside *się*?', t: 'Getting going, and getting lost in it: *rozkaszleć się, zagapić się*',
      x: '**roz-** with *się* gets something going, and once it goes, it grows: *rozkaszleć się*, to start coughing and not be able to stop. Tears, laughter, illness and parties all begin that way. **za-** with *się* is what may come next: you are so deep in it that you forget the time and everything around you. *Zagapić się* is to gape at something and miss the rest. Mostly you didn’t decide on it. It has got hold of you, and that is what *się* is there for.' },
    'TWIST:mark': { o: 14.8, f: 2, pattern: 'twist-mark', q: 'Which prefix belongs here, beside *się*?', t: 'Up to the mark, and past it: *dopchać się, przeziębić się*',
      x: 'Both prefixes have a mark in mind. **do-** with *się* keeps at it until it gets there, often against the odds: *dopchać się do wyjścia*, to push your way through to the exit. **prze-** with *się* doesn’t stop at the mark. It goes too far: *przeziębić się*, to catch a cold, is to get too cold. Or it goes wide: *przejęzyczyć się* is a slip of the tongue (*język*).' },
    'TWIST:close': { o: 15.1, f: 1, pattern: 'twist-close', q: 'Which prefix belongs here, beside *się*?', t: 'Closer, and deeper in: *przysunąć się, wtulić się*',
      x: '**przy-** with *się* brings you close to something: *przysunąć się do ognia*, to move closer to the fire. With looking and listening it means paying attention, and then what you attend to stands in the dative. **w-** with *się* goes right inside: *wtulić się w poduszkę*, to nestle into the pillow. It takes *w* and the accusative, or *do* when you break in or join in: *włamać się do sklepu*, to break into a shop. With reading, listening and feeling, that is all the attention you have.' },
    'TWIST:crowd': { o: 15.2, f: 1, pattern: 'twist-crowd', q: 'Which prefix belongs here, beside *się*?', t: 'Together, and apart: *skupić się, rozstać się*',
      x: 'This takes more than one. **z-** (*s-*, *ze-*) with *się* brings them together from all sides: *skupić się*, to crowd together, and today mostly to concentrate, when it is your thoughts that do the crowding. **roz-** with *się* sends them off in all directions: *rozstać się*, to part. A single thing can do that as well, when its pieces part company.' },
  });

  /* ══ Enough, and plenty ══ */

  PL.items('TWIST:fill', [
    T('jeść', 'najeść', 'Dziękuję, już się {najadłam}.', 'Thank you, I’ve (f.) had enough to eat.',
      [['przejadłam', '*przejeść się* is to eat too much. She only says that she is full.'], ['objadłam', '*objeść się* is to stuff yourself, and with what stands in the instrumental: *ciastem*.'], ['dojadłam', '*dojeść* is to eat up what is left. Without *się*.']]),
    T('spać', 'wyspać', 'Jutro niedziela, wreszcie się {wyśpię|odeśpię|naśpię}.', 'It’s Sunday tomorrow, I’ll get a proper night’s sleep at last.',
      [['prześpię', '*przespać się* is to have a sleep. It doesn’t say whether it was enough.'], ['zaśpię', '*zaspać* is to sleep through the alarm clock. Without *się*.'], ['dośpię', '*dospać* is to go on sleeping, *do rana* for instance. Without *się*.']]),
    T('słuchać', 'nasłuchać', 'W pracy {nasłuchałem} się takich historii, że już nic mnie nie dziwi.', 'I’ve (m.) heard so many stories like that at work that nothing surprises me any more.',
      [['wsłuchałem', '*wsłuchać się* is to listen closely, *w* something.'], ['posłuchałem', '*posłuchać się* is to do as you are told.'], ['wysłuchałem', '*wysłuchać* is to listen to the end. Without *się*.']]),
    T('pracować', 'napracować', 'Siadaj, dość się dzisiaj {napracowałaś|spracowałaś|upracowałaś}.', 'Sit down, you’ve worked hard enough today. (to a woman you know well)',
      [['przepracowałaś', '*przepracować się* is to overwork, until you are ill with it.'], ['dopracowałaś', '*dopracować* is to give a piece of work its last polish. *Dopracować się* is to get somewhere by working: *dopracować się własnego stylu*.'], ['wypracowałaś', '*wypracować* is to work something out, a plan or a style. Without *się*.']]),
    T('płakać', 'wypłakać', 'Niech się {wypłacze|napłacze}, to jej ulży.', 'Let her have a good cry, she’ll feel better for it.',
      [['rozpłacze', '*rozpłakać się* is to burst into tears. She is past that, now it has to come out to the end.'], ['przepłacze', '*przepłakać* is to cry the time away: *przepłakać całą noc*. Without *się*.'], ['opłacze', '*opłakać* is to mourn for somebody. Without *się*.']]),
    T('śmiać', 'uśmiać', 'Ale się {uśmialiśmy|naśmialiśmy|pośmialiśmy|obśmialiśmy|wyśmialiśmy} na tym filmie!', 'That film really made us laugh!',
      [['roześmialiśmy', '*roześmiać się* is to burst out laughing. This went on for the whole film.'], ['zaśmialiśmy', '*zaśmiać się* is to give a laugh, and that’s that.'], ['uśmiechnęliśmy', '*uśmiechnąć się* is only to smile.']], { also: ['śmialiśmy'], wants: 'the prefix for a good deal of it' }),
    T('szaleć', 'wyszaleć', 'Po egzaminach musieli się {wyszaleć}.', 'After the exams they had to let off steam.',
      [['rozszaleć', '*rozszaleć się* is to start raging. A storm does that.'], ['oszaleć', '*oszaleć* is to go mad. Without *się*.'], ['zaszaleć', '*zaszaleć* is to let yourself go for once, in a shop for instance. Without *się*.']]),
    T('biegać', 'nabiegać', 'Dzieci {nabiegały|wybiegały} się na plaży i od razu zasnęły.', 'The children had run about on the beach to their hearts’ content, and fell asleep at once.',
      [['rozbiegały', '*rozbiegać się* is to run off in all directions.'], ['zbiegały', '*zbiegać się* is to come running from all sides.'], ['przebiegały', '*przebiegać* is to run through or across. Without *się*.']]),
    T('oglądać', 'naoglądać', '{Naoglądałeś} się horrorów i teraz boisz się własnego cienia.', 'You’ve watched too many horror films, and now you’re afraid of your own shadow. (to a man you know well)',
      [['Rozglądałeś', '*rozglądać się* is to look around you.'], ['Przyglądałeś', '*przyglądać się* is to watch closely, with the dative: *ludziom*.'], ['Wyglądałeś', '*wyglądać* is to look like something, or to look out. Without *się*.']]),
    T('czytać', 'naczytać', '{Naczytałam} się o tej wyspie i teraz chcę tam pojechać.', 'I’ve (f.) read so much about that island that now I want to go there.',
      [['Zaczytałam', '*zaczytać się* is to be lost in a book.'], ['Wczytałam', '*wczytać się* is to read closely, *w* something.'], ['Doczytałam', '*doczytać się* is to find something out by reading, if you try hard enough.']]),
    T('gadać', 'wygadać', 'Nie przerywaj jej, niech się {wygada|nagada}.', 'Don’t interrupt her, let her get it off her chest. (to a friend)',
      [['dogada', '*dogadać się* is to come to an understanding.'], ['zagada', '*zagadać się* is to talk and forget the time.'], ['zgada', '*zgadać się* is to find out, talking, what you have in common.']]),
    T('pić', 'napić', 'Nie pij z kałuży, w domu się {napijesz}.', 'Don’t drink from the puddle, you can have a drink at home. (to a dog)',
      [['upijesz', '*upić się* is to get drunk. On water that takes some doing.'], ['rozpijesz', '*rozpić się* is to take to drink.'], ['wypijesz', '*wypić* is to drink something up. Without *się*.']]),
    T('bawić', 'ubawić', 'Nieźle się {ubawiliśmy}, kiedy opowiadał o swojej podróży.', 'We had a good laugh when he told us about his trip.',
      [['nabawiliśmy', '*nabawić się* is mostly to get something nobody wants: *nabawić się kataru*, to catch a cold.'], ['pobawiliśmy', '*pobawić się* is to play for a while.'], ['zabawiliśmy', '*zabawić się* is to go out and enjoy yourself.']], { also: ['bawiliśmy'], wants: 'the prefix for a good deal of it' }),
    T('tańczyć', 'natańczyć', 'Na weselu {natańczyłam|wytańczyłam} się za wszystkie czasy.', 'I (f.) danced enough for a lifetime at the wedding.',
      [['roztańczyłam', '*roztańczyć się* is to get into the dancing.'], ['zatańczyłam', '*zatańczyć* is to dance a dance. Without *się*.'], ['przetańczyłam', '*przetańczyć* is to dance the time away: *przetańczyć całą noc*. Without *się*.']], { n: '*za wszystkie czasy*, “for all the times” you didn’t get to: to make up for it, and then some.' }),
    T('szukać', 'naszukać', 'Ale się {naszukałam} tych okularów, a miałam je na nosie!', 'I (f.) looked and looked for those glasses, and they were on my nose!',
      [['doszukałam', '*doszukać się* is to find something well hidden: *doszukać się błędu*.'], ['wyszukałam', '*wyszukać* is to look for something and pick it out. Without *się*.'], ['odszukałam', '*odszukać* is to track down. Without *się*.']]),
  ]);

  /* ══ Getting going, getting lost in it ══ */

  PL.items('TWIST:start', [
    T('płakać', 'rozpłakać', 'Kiedy zobaczyła stary dom, {rozpłakała|popłakała} się.', 'When she saw the old house, she burst into tears.',
      [['wypłakała', '*wypłakać się* is to cry until it is all out. Here the tears have only just begun.'], ['przepłakała', '*przepłakać* is to cry the time away: *przepłakać całą noc*. Without *się*.'], ['opłakała', '*opłakać* is to mourn for somebody. Without *się*.']]),
    T('śmiać', 'roześmiać', 'Spojrzeli na siebie i {roześmiali|zaśmiali} się.', 'They looked at each other and burst out laughing.',
      [['uśmiali', '*uśmiać się* is to have had a good laugh. This one is only beginning.'], ['pośmiali', '*pośmiać się* is to laugh for a while.'], ['wyśmiali', '*wyśmiać* is to make fun of somebody. *Wyśmiać się* is to laugh until you have had enough.']]),
    T('gadać', 'rozgadać', 'Przepraszam, {rozgadałem|zagadałem} się, a ty pewnie się spieszysz.', 'Sorry, I’ve (m.) been going on and on, and you must be in a hurry. (to a friend)',
      [['dogadałem', '*dogadać się* is to come to an understanding.'], ['wygadałem', '*wygadać się* is to let a secret slip, or to get it all off your chest.'], ['nagadałem', '*nagadać się* is to talk to your heart’s content.']]),
    T('czytać', 'zaczytać', 'Nie słyszała dzwonka, tak się {zaczytała|wczytała}.', 'She didn’t hear the bell, she was so deep in her book.',
      [['naczytała', '*naczytać się* is to have read a great deal of something.'], ['przeczytała', '*przeczytać* is to read something through to the end. Without *się*.'], ['doczytała', '*doczytać się* is to find something out by reading, if you try hard enough.']]),
    T('chorować', 'rozchorować', 'Wróciła z urlopu i od razu się {rozchorowała|pochorowała}.', 'She came back from her holiday and fell ill straight away.',
      [['zachorowała', '*zachorować* is to fall ill as well, but it has no *się*.'], ['przechorowała', '*przechorować* is to go through an illness. Without *się*.'], ['odchorowała', '*odchorować* is to be ill after something, to pay for it that way. Without *się*.']]),
    T('pisać', 'rozpisać', 'Miał być krótki list, ale się {rozpisałam}.', 'It was meant to be a short letter, but I (f.) got carried away.',
      [['zapisałam', '*zapisać się* is to sign up: *na kurs*.'], ['wypisałam', '*wypisać się* is to take your name off the list.'], ['podpisałam', '*podpisać się* is to sign your name.']]),
    T('kręcić', 'rozkręcić', 'Impreza {rozkręciła} się dopiero po północy.', 'The party didn’t get going until after midnight.',
      [['wykręciła', '*wykręcić się* is to wriggle out of something.'], ['zakręciła', '*zakręcić się* is to spin round, or to hang about near something.'], ['przekręciła', '*przekręcić się* is to turn over.']]),
    T('myśleć', 'zamyślić', 'Tak się {zamyślił}, że posolił herbatę.', 'He was so lost in thought that he put salt in his tea.',
      [['rozmyślił', '*rozmyślić się* is to change your mind.'], ['domyślił', '*domyślić się* is to guess, to work something out.'], ['namyślił', '*namyślić się* is to think it over and decide.']]),
    T('kochać', 'zakochać', 'Znowu się {zakochał|rozkochał}? W kim tym razem?', 'He’s in love again? Who with this time?',
      [['odkochał', '*odkochać się* is to fall out of love.'], ['pokochał', '*pokochać* is to come to love somebody. Without *się*.'], ['ukochał', '*ukochać* is a solemn word for loving dearly, and at home the word for a big hug. Without *się*.']]),
    T('dzwonić', 'rozdzwonić', 'Po tym ogłoszeniu {rozdzwoniły} się telefony.', 'After that advert the phones wouldn’t stop ringing.',
      [['dodzwoniły', '*dodzwonić się* is to get through to somebody.'], ['zadzwoniły', '*zadzwonić* is to ring once. Without *się*.'], ['oddzwoniły', '*oddzwonić* is to call back. Without *się*.']]),
    T('szaleć', 'rozszaleć', 'W nocy {rozszalała} się burza.', 'In the night a storm broke loose.',
      [['wyszalała', '*wyszaleć się* is to rage until you have had enough. That was towards morning.'], ['oszalała', '*oszaleć* is to go mad. Without *się*.'], ['zaszalała', '*zaszaleć* is to let yourself go for once, in a shop for instance. Without *się*.']]),
    T('pić', 'rozpić', 'Po rozwodzie się {rozpił}.', 'After the divorce he took to drink.',
      [['upił', '*upić się* is to get drunk, once.'], ['napił', '*napić się* is to have a drink, even if it’s only water.'], ['przepił', '*przepić* is to drink something away: *przepił całą pensję*. Without *się*.']]),
    T('patrzeć', 'zapatrzyć', '{Zapatrzyłem} się na nią i wpadłem na latarnię.', 'I (m.) was so busy looking at her that I walked into a lamp post.',
      [['Napatrzyłem', '*napatrzyć się* is to look until you have had enough.'], ['Przypatrzyłem', '*przypatrzyć się* is to take a close look, with the dative: *jej*.'], ['Wypatrzyłem', '*wypatrzyć* is to spot somebody or something. Without *się*.']], { also: ['Patrzyłem'], wants: 'the prefix for being lost in it' }),
  ]);

  /* ══ Up to the mark, past the mark ══ */

  PL.items('TWIST:mark', [
    T('dzwonić', 'dodzwonić', 'Od rana nie mogę się {dodzwonić} do urzędu.', 'I’ve been trying to get through to the office all morning.',
      [['zadzwonić', '*zadzwonić* is to ring somebody up, whether they answer or not. Without *się*.'], ['rozdzwonić', '*rozdzwonić się* is to start ringing and ringing. Phones do that.'], ['oddzwonić', '*oddzwonić* is to call back. Without *się*.']]),
    T('czekać', 'doczekać', 'Naczekałam się, ale w końcu się {doczekałam}.', 'I (f.) waited and waited, but in the end I got what I was waiting for.',
      [['przeczekałam', '*przeczekać* is to wait until something is over: *przeczekać burzę*. Without *się*.'], ['zaczekałam', '*zaczekać* is to wait for somebody. Without *się*.'], ['odczekałam', '*odczekać* is to wait for as long as one has to: *odczekać pięć minut*. Without *się*.']]),
    T('myśleć', 'domyślić', 'Nie mów, sam się {domyślę}.', 'Don’t tell me, I’ll (m.) work it out for myself. (to a friend)',
      [['rozmyślę', '*rozmyślić się* is to change your mind.'], ['zamyślę', '*zamyślić się* is to sink into thought.'], ['namyślę', '*namyślić się* is to think it over and decide.']]),
    T('budzić', 'dobudzić', 'Rano nie mogłam się go {dobudzić}.', 'In the morning I (f.) just couldn’t get him to wake up.',
      [['obudzić', 'Without *się* it would do: *nie mogłam go obudzić*. With *się* you wake up yourself.'], ['przebudzić', '*przebudzić się* is to wake up yourself.'], ['rozbudzić', '*rozbudzić się* is to wake up so fully that you can’t go back to sleep.']],
      { n: 'The one who wouldn’t wake up is in the genitive, *go*: that is how far you got, or didn’t.' }),
    T('prosić', 'doprosić', 'Nie mogę się {doprosić}, żeby wyniósł śmieci.', 'However often I ask, I can’t get him to take the rubbish out.',
      [['przeprosić', '*przeprosić się* is to make it up with somebody.'], ['zaprosić', '*zaprosić* is to invite. Without *się*.'], ['wyprosić', '*wyprosić* is to ask somebody to leave, or to get something by begging. Without *się*.']]),
    T('robić', 'dorobić', 'Na starych rowerach {dorobił} się majątku.', 'He made a fortune out of old bikes.',
      [['wyrobił', '*wyrobić się* is to get it done in time.'], ['zarobił', '*zarobić* is to earn. It has no *się* and takes the accusative: *zarobił majątek*.'], ['przerobił', '*przerobić* is to alter. *Przerobić się* is to turn into something else.']]),
    T('gadać', 'dogadać', 'Nie znam węgierskiego, ale jakoś się {dogadaliśmy}.', 'I don’t know any Hungarian, but we managed to understand each other somehow.',
      [['nagadaliśmy', '*nagadać się* is to talk to your heart’s content.'], ['zagadaliśmy', '*zagadać się* is to talk and forget the time.'], ['rozgadaliśmy', '*rozgadać się* is to get talking and not stop.']]),
    T('liczyć', 'doliczyć', 'Przy kolacji nie mogliśmy się {doliczyć} jednego dziecka.', 'At supper we were one child short, however often we counted.',
      [['przeliczyć', '*przeliczyć się* is to get your sums wrong.'], ['rozliczyć', '*rozliczyć się* is to settle up.'], ['policzyć', '*policzyć się* is to get even with somebody.']]),
    T('jeść', 'przejeść', 'W święta wszyscy się {przejedli|objedli}, nawet pies.', 'Everybody ate too much at Christmas, even the dog.',
      [['najedli', '*najeść się* is to eat your fill, just enough.'], ['zjedli', '*zjeść* is to eat something up. With *się* they would have eaten one another.'], ['dojedli', '*dojeść* is to eat up what is left. Without *się*.']]),
    T('pracować', 'przepracować', 'Lekarz mówi, że się {przepracowałem|zapracowałem} i muszę odpocząć.', 'The doctor says I’ve (m.) been overworking and need a rest.',
      [['napracowałem', '*napracować się* is to have worked hard. That is no illness.'], ['dopracowałem', '*dopracować* is to give a piece of work its last polish. *Dopracować się* is to get somewhere by working: *dopracować się własnego stylu*.'], ['popracowałem', '*popracować* is to work for a while. Without *się*.']]),
    T('słyszeć', 'przesłyszeć', 'Nie, {przesłyszałaś|przesłyszało ci} się, nikt nie pukał.', 'No, you’re hearing things, nobody knocked. (to a woman you know well)',
      [['dosłyszałaś', '*dosłyszeć* is to catch what was said. Without *się*.'], ['usłyszałaś', '*usłyszeć* is to hear. Without *się*.'], ['zasłyszałaś', '*zasłyszeć* is to pick something up by ear, one forgets where. Without *się*.']]),
    T('liczyć', 'przeliczyć', 'Myśleliśmy, że starczy pieniędzy, ale się {przeliczyliśmy}.', 'We thought the money would last, but we had got our sums wrong.',
      [['doliczyliśmy', '*doliczyć się* is to get to the right number.'], ['rozliczyliśmy', '*rozliczyć się* is to settle up.'], ['policzyliśmy', '*policzyć się* is to get even with somebody.']]),
    T('grzać', 'przegrzać', 'Silnik się {przegrzał|zagrzał} i stanęliśmy w szczerym polu.', 'The engine overheated and we came to a stop in the middle of nowhere.',
      [['rozgrzał', '*rozgrzać się* is to warm up. An engine is supposed to do that.'], ['ogrzał', '*ogrzać się* is to get warm again, by the fire for instance.'], ['podgrzał', '*podgrzać* is what you do to yesterday’s soup.']]),
    T('uczyć', 'przeuczyć', 'Idź już spać, bo się {przeuczysz}.', 'Go to bed now, you’re overdoing the studying. (to a friend)',
      [['nauczysz', '*nauczyć się* is to learn.'], ['oduczysz', '*oduczyć się* is to lose a habit.'], ['douczysz', '*douczyć się* is to learn what you still don’t know.']]),
  ]);

  /* ══ Closer, and deeper in ══ */

  PL.items('TWIST:close', [
    T('patrzeć', 'przypatrzyć', '{Przypatrz|Przyjrzyj} się temu zdjęciu: kto stoi za babcią?', 'Take a close look at this photo: who’s standing behind Grandma? (to a friend)',
      [['Zapatrz', '*zapatrzyć się* is to look and forget everything else, and goes with *na*: *na zdjęcie*.'], ['Rozejrzyj', '*rozejrzeć się* is to look around you.'], ['Obejrzyj', '*obejrzeć się* is to look back over your shoulder. Without *się* it would do: *obejrzyj to zdjęcie*.']],
      { n: '*Przyjrzyj się* says the same, and is heard even more often. It is no form of *patrzeć*: the *-jrz-* is that of *obejrzeć* and *spojrzeć*.' }),
    T('słuchać', 'przysłuchiwać', 'Dzieci {przysłuchiwały} się rozmowie dorosłych.', 'The children were listening to the grown-ups talking.',
      [['wsłuchiwały', '*wsłuchiwać się* is to listen hard, and goes with *w*: *w rozmowę*.'], ['podsłuchiwały', '*podsłuchiwać* is to eavesdrop. Without *się*, and with the accusative: *rozmowę*.'], ['przesłuchiwały', '*przesłuchiwać* is to question a witness. Without *się*.']]),
    T('słuchać', 'wsłuchać', '{Wsłuchaj} się w ten fragment, słychać drugi głos.', 'Listen closely to this bit, you can hear a second voice. (to a friend)',
      [['Przysłuchaj', '*przysłuchać się* takes the dative: *temu fragmentowi*.'], ['Posłuchaj', '*posłuchać się* is to do as you are told.'], ['Wysłuchaj', '*wysłuchać* is to listen to the end. Without *się*.']]),
    T('czytać', 'wczytać', '{Wczytaj} się w umowę, zanim ją podpiszesz.', 'Read the contract closely before you sign it. (to a friend)',
      [['Zaczytaj', '*zaczytać się* is to be lost in a book. Nobody does that with a contract.'], ['Naczytaj', '*naczytać się* is to read a great deal of something.'], ['Rozczytaj', '*rozczytać* is to make out somebody’s handwriting.']]),
    T('czuć', 'wczuć', 'Spróbuj {wczuć} się w jego sytuację.', 'Try to put yourself in his place. (to a friend)',
      [['poczuć', '*poczuć się* is to begin to feel: *poczuć się lepiej*, to feel better.'], ['odczuć', '*odczuć* is to feel the effects of something. Without *się*.'], ['przeczuć', '*przeczuć* is to sense what is coming. Without *się*.']]),
    T('patrzeć', 'wpatrywać', 'Kot od godziny {wpatruje} się w akwarium.', 'The cat’s been staring at the aquarium for an hour.',
      [['przypatruje', '*przypatrywać się* is to watch, and takes the dative: *rybkom*.'], ['rozpatruje', '*rozpatrywać* is to consider, an application for instance. Without *się*.'], ['opatruje', '*opatrywać* is to dress a wound. Without *się*.']], { also: ['patrzy'], wants: 'the prefix for all the attention there is' }),
    T('gryźć', 'wgryźć', 'Muszę się najpierw {wgryźć} w ten temat.', 'I need to get my teeth into this subject first.',
      [['przegryźć', '*przegryźć się* is to bite your way through: *przez umowę*.'], ['odgryźć', '*odgryźć się* is to bite back, to give as good as you get.'], ['pogryźć', '*pogryźć się* is to bite one another. Dogs do it, and people who fall out.']]),
    T('ciągnąć', 'wciągnąć', 'Na początku serial mnie nudził, ale potem się {wciągnęłam}.', 'At first the series bored me (f.), but then I got hooked.',
      [['zaciągnęłam', '*zaciągnąć się* is to join the army, or to inhale the smoke.'], ['przeciągnęłam', '*przeciągnąć się* is to stretch when you wake up.'], ['wyciągnęłam', '*wyciągnąć się* is to stretch out, on the sofa for instance.']]),
    T('tulić', 'przytulić', 'Dziecko {przytuliło} się do mamy i przestało płakać.', 'The child cuddled up to its mum and stopped crying.',
      [['wtuliło', '*wtulić się* is to nestle into: *w mamę*.'], ['otuliło', '*otulić się* is to wrap yourself up: *kocem*.'], ['utuliło', '*utulić* is to comfort somebody, or to lull them to sleep. Without *się*.']]),
    T('siąść', 'przysiąść', 'Możemy się do was {przysiąść|dosiąść|przesiąść}?', 'May we join you? (at a table, to friends)',
      [['zasiąść', '*zasiąść* is to take your seat, with some ceremony. Without *się*.'], ['rozsiąść', '*rozsiąść się* is to sit down and spread yourself out.'], ['usiąść', '*usiąść* is to sit down. Without *się*.']]),
    T('łączyć', 'przyłączyć', 'Jeśli śpiewacie, to się {przyłączę|dołączę|włączę|podłączę}.', 'If you’re singing, I’ll join in. (to friends)',
      [['rozłączę', '*rozłączyć się* is to hang up.'], ['odłączę', '*odłączyć się* is to leave the others: *od grupy*.'], ['połączę', '*połączyć się* is to unite, or to get a connection.']]),
    T('topić', 'wtopić', '{Wtopił} się w tłum i zniknął.', 'He blended into the crowd and was gone.',
      [['Utopił', '*utopić się* is to drown.'], ['Stopił', '*stopić się* is to melt, as ice does.'], ['Roztopił', '*roztopić się* is to melt away, as snow does in the sun.']]),
  ]);

  /* ══ Together, and apart ══ */

  PL.items('TWIST:crowd', [
    T('biec', 'zbiec', 'Na jej krzyk {zbiegli} się sąsiedzi.', 'The neighbours came running when she screamed.',
      [['rozbiegli', '*rozbiec się* is to run off in all directions.'], ['przybiegli', '*przybiec* is to come running as well, but it has no *się*.'], ['wybiegli', '*wybiec* is to run out. Without *się*.']]),
    T('jechać', 'zjechać', 'Na ślub {zjechała} się rodzina z całej Polski.', 'Family came to the wedding from all over Poland.',
      [['rozjechała', '*rozjechać się* is what they did when it was over.'], ['przyjechała', '*przyjechać* would do as well, but without *się*.'], ['dojechała', '*dojechać* is to get there. Without *się*.']]),
    T('jechać', 'rozjechać', 'Po świętach wszyscy się {rozjechali} i zrobiło się cicho.', 'After Christmas everybody went their separate ways, and it grew quiet.',
      [['zjechali', '*zjechać się* is what they did before Christmas.'], ['wyjechali', '*wyjechać* is to leave, and has no *się*.'], ['odjechali', '*odjechać* is to drive off. Without *się*.']]),
    T('iść', 'rozejść', 'Po koncercie ludzie powoli się {rozeszli}.', 'After the concert the people slowly drifted away.',
      [['zeszli', '*zejść się* is to come together.'], ['obeszli', '*obejść się* is to do without: *bez samochodu*.'], ['przeszli', '*przejść się* is to go for a little walk.']], { also: ['rozchodzili'], wants: 'the verb made with *iść*' }),
    T('iść', 'zejść', 'Pokłócili się, ale potem znowu się {zeszli}.', 'They had a row, but then they got back together. (a couple)',
      [['rozeszli', '*rozejść się* is to split up.'], ['przeszli', '*przejść się* is to go for a little walk.'], ['obeszli', '*obejść się* is to do without: *bez samochodu*.']]),
    T('lecieć', 'zlecieć', 'Gołębie się {zleciały}, gdy tylko wyjęłam kanapkę.', 'The pigeons came flocking as soon as I (f.) took out my sandwich.',
      [['rozleciały', '*rozlecieć się* is to fly off in all directions, or to fall to bits.'], ['przyleciały', '*przylecieć* would do as well, but without *się*.'], ['odleciały', '*odlecieć* is to fly away. Without *się*.']]),
    T('lecieć', 'rozlecieć', 'Stare krzesło {rozleciało} się pod wujkiem.', 'The old chair fell to bits under my uncle.',
      [['zleciało', '*zlecieć się* is to come flocking from all sides.'], ['wyleciało', '*wylecieć* is to fly out, or to get the sack. Without *się*.'], ['doleciało', '*dolecieć* is to fly as far as something. Without *się*.']]),
    T('żyć', 'zżyć', 'Po pięciu latach w jednym biurze bardzo się {zżyły}.', 'After five years in one office they’ve grown very close. (women)',
      [['wyżyły', '*wyżyć się* is to work off your feelings, often on somebody else.'], ['przeżyły', '*przeżyć* is to live through something. *Przeżyć się* is to go out of date.'], ['dożyły', '*dożyć* is to live to see. Without *się*.']]),
    T('rzucić', 'zrzucić', '{Zrzuciliśmy|Dorzuciliśmy} się na prezent dla szefowej.', 'We all chipped in for a present for the boss. (a woman)',
      [['Rzuciliśmy', 'Without the prefix you pounce on the present.'], ['Wyrzuciliśmy', '*wyrzucić* is to throw out. Without *się*.'], ['Porzuciliśmy', '*porzucić* is to abandon. Without *się*.']]),
    T('rosnąć', 'zrosnąć', 'Kość dobrze się {zrosła}, może pani już chodzić.', 'The bone has knitted well, you can walk again now. (a doctor to a woman)',
      [['rozrosła', '*rozrosnąć się* is to spread. A town does that, and so does ivy.'], ['wyrosła', '*wyrosnąć* is to grow up, or to grow out of something. Without *się*.'], ['odrosła', '*odrosnąć* is to grow back. Hair does that, without *się*.']]),
    T('wieść', 'rozwieść', 'Moi rodzice się {rozwiedli}, kiedy miałem pięć lat.', 'My parents got divorced when I (m.) was five.',
      [['zawiedli', '*zawieść się* is to be let down.'], ['uwiedli', '*uwieść* is to seduce. Without *się*.'], ['dowiedli', '*dowieść* is to prove. Without *się*.']]),
    T('mówić', 'zmówić', 'Wszyscy mówicie to samo. {Zmówiliście|Umówiliście|Namówiliście} się?', 'You’re all saying the same thing. Have you been plotting? (to friends)',
      [['Wymówiliście', '*wymówić się* is to get out of something with an excuse.'], ['Przymówiliście', '*przymówić się* is to drop a hint that you would like something.'], ['Odmówiliście', '*odmówić* is to refuse. Without *się*.']]),
    T('gadać', 'zgadać', '{Zgadaliśmy|Dogadaliśmy} się, że chodziliśmy do tej samej szkoły.', 'We got talking and found out that we had been to the same school.',
      [['Rozgadaliśmy', '*rozgadać się* is to get talking and not stop.'], ['Zagadaliśmy', '*zagadać się* is to talk and forget the time.'], ['Nagadaliśmy', '*nagadać się* is to talk to your heart’s content.']]),
    T('dzwonić', 'zdzwonić', 'To {zdzwonimy|zdzwaniamy} się jutro!', 'Right, we’ll talk on the phone tomorrow!',
      [['dodzwonimy', '*dodzwonić się* is to get through to somebody who is hard to reach.'], ['zadzwonimy', '*zadzwonić* is for one who rings the other. Without *się*.'], ['oddzwonimy', '*oddzwonić* is to call back. Without *się*.']]),
  ]);
})();

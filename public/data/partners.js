/* ═══════════════════════════════════════════════════════════════
   data/partners.js — Verbs with their own preposition (rekcja)

   czekać na, śmiać się z, zależeć od. Two kinds of card:
     G('czekać', 'Czekam {na} autobus.', 'I’m waiting for the bus.')
       → which preposition? (o: one that goes with the verb in another sense)
     ['Anna', 'Czekam na {Annę}.', 'I’m waiting for Anna.']
       → which form after it? An ordinary sentence card.
   Every verb + preposition + case used here must also stand in
   PL.governs (little.js): the reader works from that list, and
   tools/check-content.js compares the two.
   ═══════════════════════════════════════════════════════════════ */

(() => {
  const G = (v, s, t, more) => ({ type: 'gov', v, s, t, ...(more || {}) });

  PL.groups('cases', [
    { id: 'GOV', before: 'LEM', t: 'Verbs with their own preposition', pl: 'rekcja czasownika',
      intro: 'English waits *for*, laughs *at* and depends *on*. Polish verbs have a partner too, and it is rarely a translation of the English one: *czekać na* (wait “onto”), *śmiać się z* (laugh “out of”), *zależeć od* (depend “from”). The partner then decides the case. It keeps a little of its picture, so look at the picture before you learn the list.' },
  ]);

  PL.rules('cases', 'GOV', {
    'GOV:acc': { o: 19.5, f: 3, kind: 'ACC', t: 'Aimed at it: *czekać na, prosić o, dziękować za*',
      x: 'With the **accusative** the preposition points at a target. *na*: your attention lands on it (*czekać na* wait for, *patrzeć na* look at, *narzekać na* complain about, *odpowiadać na* answer). *o*: you want it, or worry about it (*prosić o* ask for, *pytać o* ask about, *dbać o* take care of, *martwić się o*). *za*: in exchange for it (*dziękować za* thank for, *płacić za* pay for, *przepraszać za* apologise for). *w*: into it (*wierzyć w* believe in, *grać w* play a game).' },
    'GOV:gen': { o: 21.5, f: 3, kind: 'GEN', t: 'From it, to it: *zależeć od, dzwonić do, śmiać się z*',
      x: 'With the **genitive** there is a movement, even if only in your head. *od*: away from it (*zależeć od* depend on, *zaczynać od* start with, *różnić się od* differ from). *do*: as far as it (*dzwonić do* phone, *należeć do* belong to, *przyzwyczaić się do* get used to). *z*: out of it (*śmiać się z* laugh at, *cieszyć się z* be glad about, *korzystać z* make use of, *rezygnować z* give up, *składać się z* consist of).' },
    'GOV:ins': { o: 22.5, f: 2, kind: 'INS', t: 'Beside it, over it: *rozmawiać z, pracować nad, tęsknić za*',
      x: 'With the **instrumental** you are standing next to it. *z*: together with (*rozmawiać z* talk to, *spotykać się z* meet, *zgadzać się z* agree with, *kłócić się z* quarrel with). *nad*: bent over it (*pracować nad* work on, *zastanawiać się nad* think over). *za*: it is ahead and you are behind, wishing to catch up (*tęsknić za* miss, *przepadać za* be very fond of). *przed*: it is in front of you, and it is a danger (*ostrzegać przed* warn of, *chronić przed* protect from, *uciekać przed* run away from).' },
    'GOV:loc': { o: 20.5, f: 3, kind: 'LOC', t: 'About it, resting on it: *myśleć o, polegać na*',
      x: 'With the **locative** nothing moves. *o*: it is the topic (*myśleć o* think about, *marzyć o* dream of, *zapomnieć o* forget, *pamiętać o* remember). *na*: it carries the weight (*polegać na* rely on, *skupić się na* concentrate on, *znać się na* know all about, *grać na* play an instrument). *w*: you are inside it (*zakochać się w* fall in love with, *uczestniczyć w* take part in, *pomagać w* help with).' },
    'GOV:pairs': { o: 29, f: 2, t: 'Another preposition, another meaning: *zależeć od / na*',
      x: 'The same verb can change partners, and its meaning with them. *zależeć od* = depend on, but *komuś zależy na* = someone cares about. *grać w* a game, *grać na* an instrument. *odpowiadać na* = answer, *odpowiadać za* = be responsible for. *uważać na* = watch out for, *uważać za* = regard as. *zgadzać się z* someone or an opinion = agree with, *zgadzać się na* something = agree to it. *dzwonić do* a person, *dzwonić po* a taxi. *iść na kawę* to drink it, *iść po kawę* to fetch it. Sometimes only the case changes: *oszczędzać na* + accusative = save up for, + locative = skimp on.' },
  });

  PL.reasons({
    'GOV:acc': ['the verb aims at it with *na, o, za* or *w*', ['na', 'o', 'za', 'w'], ['LOC:w-na', 'INS:place', 'NOM:subject', 'DAT:to-whom']],
    'GOV:gen': ['the verb brings *od, do* or *z* along: from it, to it', ['od', 'do', 'z', 'ze'], ['INS:z', 'LOC:w-na', 'NOM:subject', 'ACC:object']],
    'GOV:ins': ['the verb puts *z, nad, za* or *przed* beside it', ['z', 'ze', 'nad', 'za', 'przed'], ['GEN:do-z-od', 'ACC:prep', 'NOM:subject', 'DAT:to-whom']],
    'GOV:loc': ['the verb is about it, or rests on it: *o, na, w*', ['o', 'na', 'w', 'we'], ['ACC:motion', 'NOM:subject', 'DAT:to-whom', 'INS:means']],
  });

  /* ══ Aimed at it: accusative ══ */

  PL.items('GOV:acc', [
    G('czekać', 'Czekamy {na} autobus już pół godziny.', 'We’ve been waiting for the bus for half an hour.'),
    G('czekać', '{Na} co czekasz?', 'What are you waiting for?', { n: 'English can leave *for* dangling at the end. Polish never does: the preposition moves to the front with its question word.' }),
    G('prosić', '{O} co prosisz?', 'What are you asking for?'),
    G('pytać', 'Jakiś turysta pyta {o} drogę na dworzec.', 'Some tourist is asking the way to the station.'),
    G('dziękować', 'Dziękuję {za} zaproszenie.', 'Thank you for the invitation.'),
    G('przepraszać', 'Przepraszam {za} spóźnienie.', 'Sorry I’m late. (lit. for the lateness)'),
    G('płacić', 'Kto płaci {za} kolację?', 'Who’s paying for dinner?'),
    G('narzekać', 'Wszyscy narzekają {na} pogodę.', 'Everyone is complaining about the weather.'),
    G('wierzyć', 'Mój syn jeszcze wierzy {w} Świętego Mikołaja.', 'My son still believes in Father Christmas.'),
    G('dbać', 'Trzeba dbać {o} zęby.', 'You have to look after your teeth.'),
    G('martwić się', 'Mama martwi się {o} ciebie.', 'Mum is worried about you.'),
    G('chorować', 'Babcia choruje {na} serce.', 'Grandma has a heart condition. (lit. is ill “onto” the heart)'),
    G('głosować', '{Na} kogo głosowałeś?', 'Who did you vote for? (to a man)'),
    G('zamienić się', 'Woda zamieniła się {w} lód.', 'The water turned into ice.'),
    ['Anna', 'Czekam na {Annę}.', 'I’m waiting for Anna.'],
    ['pies', 'Popatrz na tego {psa}!', 'Look at that dog!'],
    ['praca', 'Marek ciągle narzeka na {pracę}.', 'Marek keeps complaining about his job.'],
    ['rada', 'Mogę cię prosić o {radę}?', 'Can I ask you for some advice?'],
    ['książka', 'Dziękuję za {książkę}!', 'Thank you for the book!'],
    ['duch', 'Wierzysz w {duchy}?', 'Do you believe in ghosts?', { num: 'pl' }],
    ['zdrowie', 'Dbaj o {zdrowie}!', 'Look after your health!'],
    ['matka', 'Martwię się o {matkę}.', 'I’m worried about my mother.'],
  ]);

  /* ══ From it, to it: genitive ══ */

  PL.items('GOV:gen', [
    G('zależeć', 'To zależy {od} pogody.', 'It depends on the weather.', { o: 'na' }),
    G('zadzwonić', 'Zadzwoń {do} mnie wieczorem.', 'Call me this evening.', { o: 'po' }),
    G('śmiać się', '{Z} czego się śmiejecie?', 'What are you all laughing at?'),
    G('należeć', '{Do} kogo należy ten pies?', 'Who does this dog belong to?'),
    G('skorzystać', 'Czy mogę skorzystać {z} toalety?', 'May I use the toilet?'),
    G('przyzwyczaić się', 'Przyzwyczaiłam się już {do} hałasu.', 'I (f.) have got used to the noise by now.'),
    G('zacząć', 'Zacznijmy {od} zupy.', 'Let’s start with the soup.'),
    G('różnić się', 'Czym się różni żaba {od} ropuchy?', 'What is the difference between a frog and a toad?'),
    G('cieszyć się', 'Cieszę się {z} nowej pracy.', 'I’m happy about my new job.'),
    G('zrezygnować', 'Zrezygnowałem {z} deseru.', 'I (m.) decided to skip dessert.'),
    G('składać się', '{Z} czego składa się ta sałatka?', 'What is this salad made of?'),
    G('przygotować się', 'Muszę się przygotować {do} egzaminu.', 'I have to prepare for the exam.'),
    G('pochodzić', '{Z} jakiego miasta pochodzisz?', 'What city are you from?'),
    ['szef', 'To zależy od {szefa}.', 'That’s up to the boss.'],
    ['brat', 'Często dzwonię do {brata}.', 'I often call my brother.'],
    ['telefon', 'Mogę skorzystać z twojego {telefonu}?', 'Can I use your phone?'],
    ['siostra', 'Nie śmiej się z {siostry}!', 'Don’t laugh at your sister!'],
    ['prezent', 'Dzieci cieszą się z {prezentów}.', 'The children are happy with their presents.', { num: 'pl' }],
    ['sąsiadka', 'Ten rower należy do naszej {sąsiadki}.', 'This bike belongs to our neighbour (a woman).'],
    ['podróż', 'Przygotowujemy się do {podróży}.', 'We’re getting ready for the journey.', { num: 'sg' }],
  ]);

  /* ══ Beside it, over it: instrumental ══ */

  PL.items('GOV:ins', [
    G('rozmawiać', '{Z} kim rozmawiałaś?', 'Who were you talking to? (to a woman)', { o: 'o' }),
    G('tęsknić', 'Tęsknię {za} tobą.', 'I miss you.'),
    G('zastanawiać się', 'Zastanawiam się {nad} zmianą pracy.', 'I’m thinking about changing jobs.'),
    G('spotykać się', 'Jutro spotykam się {z} Anną.', 'I’m meeting Anna tomorrow.'),
    G('zgadzać się', 'Nie zgadzam się {z} tobą.', 'I don’t agree with you.', { o: 'na' }),
    G('przepadać', 'Nie przepadam {za} rybami.', 'I’m not too fond of fish.', { n: '*przepadać* is to get lost: when you are mad about something you are lost, running after it. Mostly used with *nie*.' }),
    G('ostrzegać', 'Synoptycy ostrzegają {przed} burzami.', 'The forecasters are warning of storms.'),
    G('pracować', 'Pracujemy {nad} nowym projektem.', 'We’re working on a new project.'),
    G('pokłócić się', 'Pokłóciłem się {z} sąsiadem.', 'I (m.) had a row with the neighbour.', { o: 'o' }),
    G('ożenić się', 'Marek ożenił się {z} Polką.', 'Marek married a Polish woman.', { n: 'Only a man can *ożenić się* (*żona* = wife). A woman *wychodzi za mąż*, “goes out behind a husband”.' }),
    G('panować', 'Nie panował {nad} sobą.', 'He couldn’t control himself.'),
    G('chronić', 'Ten krem chroni skórę {przed} słońcem.', 'This cream protects your skin from the sun.'),
    ['pies', 'Dzieci uciekały przed {psem}.', 'The children were running away from the dog.'],
    ['dom', 'Tęsknię za {domem}.', 'I’m homesick. (lit. I long for home)'],
    ['książka', 'Autorka pracuje nad nową {książką}.', 'The author is working on a new book.'],
    ['kawa', 'Nie przepadam za {kawą}.', 'I’m not a big fan of coffee.'],
    ['lekarz', 'Musisz porozmawiać z {lekarzem}.', 'You have to talk to a doctor.'],
    ['przyjaciel', 'Spotykam się dziś z {przyjacielem}.', 'I’m meeting a friend today.'],
    ['ojciec', 'Pokłóciłam się z {ojcem}.', 'I (f.) had an argument with my father.'],
  ]);

  /* ══ About it, resting on it: locative ══ */

  PL.items('GOV:loc', [
    G('myśleć', '{O|Nad} czym myślisz?', 'What are you thinking about?'),
    G('polegać', 'Zawsze możesz {na} mnie polegać.', 'You can always rely on me.'),
    G('polegać', '{Na} czym polega ta gra?', 'How does this game work?', { n: '*polegać na* is to rest on something: to rely on a person, or, for a game or a joke, “to consist in”. *Na czym to polega?* = What is it about, how does it work?' }),
    G('zakochać się', 'Zakochała się {w} Krakowie.', 'She fell in love with Kraków.'),
    G('zapomnieć', 'Nie zapomnij {o} mleku!', 'Don’t forget the milk!'),
    G('znać się', 'Znasz się {na} samochodach?', 'Do you know anything about cars?'),
    G('marzyć', 'Marzę {o} długich wakacjach.', 'I’m dreaming of a long holiday.'),
    G('skupić się', 'Nie mogę się skupić {na} pracy.', 'I can’t concentrate on my work.'),
    G('grać', 'Moja siostra gra {na} skrzypcach.', 'My sister plays the violin.', { o: 'w' }),
    G('pomóc', 'Pomożesz mi {w|przy} przeprowadzce?', 'Will you help me with the move?'),
    G('uczestniczyć', 'Uczestniczyliśmy {w} warsztatach.', 'We took part in a workshop.'),
    G('słyszeć', 'Słyszałeś {o} wypadku?', 'Have you heard about the accident? (to a man)'),
    G('zarabiać', 'Ile można {na} tym zarobić?', 'How much can you make out of that?'),
    ['mama', 'Często myślę o {mamie}.', 'I often think about Mum.'],
    ['pianino', 'Uczę się grać na {pianinie}.', 'I’m learning to play the piano.'],
    ['Polska', 'Opowiedz mi o {Polsce}.', 'Tell me about Poland.'],
    ['muzyka', 'On naprawdę zna się na {muzyce}.', 'He really knows his music.'],
    ['sąsiadka', 'Zakochał się w {sąsiadce}.', 'He fell in love with the woman next door.'],
    ['pogoda', 'Ciągle rozmawiamy tylko o {pogodzie}.', 'All we ever talk about is the weather.'],
    ['klucz', 'Znowu zapomniałem o {kluczach}.', 'I (m.) forgot about the keys again.', { num: 'pl' }],
  ]);

  /* ══ Another preposition, another meaning ══ */

  PL.items('GOV:pairs', [
    G('zależeć', 'Zależy mi {na} tobie.', 'I care about you.', { o: 'od', c: 'LOC', n: '*zależy mi na* = “it lies, for me, on you”: it matters to me.' }),
    G('zależeć', 'Wszystko zależy {od} ciebie.', 'It’s all up to you.', { o: 'na', c: 'GEN' }),
    G('grać', 'Gramy {w} karty?', 'Shall we play cards?', { o: 'na', c: 'ACC' }),
    G('grać', 'Gra {na} perkusji w zespole rockowym.', 'He plays the drums in a rock band.', { o: 'w', c: 'LOC' }),
    G('odpowiadać', 'Kto odpowiada {za} ten bałagan?', 'Who is responsible for this mess?', { o: 'na', c: 'ACC' }),
    G('odpowiedzieć', 'Nie odpowiedziała {na} moje pytanie.', 'She didn’t answer my question.', { o: 'za', c: 'ACC' }),
    G('uważać', 'Uważaj {na} głowę!', 'Mind your head!', { o: 'za', c: 'ACC' }),
    G('uważać', 'Uważam go {za} przyjaciela.', 'I consider him a friend.', { o: 'na', c: 'ACC' }),
    G('zgadzać się', 'Nie zgadzam się {na} takie warunki.', 'I can’t accept terms like that.', { o: 'z', c: 'ACC' }),
    G('zgadzać się', 'Całkowicie się {z} panią zgadzam.', 'I completely agree with you. (to a woman, formal)', { o: 'na', c: 'INS' }),
    G('zadzwonić', 'Trzeba zadzwonić {po} karetkę!', 'We have to call an ambulance!', { o: 'do', c: 'ACC' }),
    G('zadzwonić', 'Zadzwoń {do} lekarza i umów się na wizytę.', 'Call the doctor and make an appointment.', { o: 'po', c: 'GEN' }),
    G('iść', 'Idę {po} kawę. Przynieść ci też?', 'I’m going to get a coffee. Shall I bring you one too?', { o: 'na', c: 'ACC' }),
    G('iść', 'Idziemy {na} kawę?', 'Shall we go for a coffee?', { o: 'po', c: 'ACC' }),
    G('mówić', 'Mówisz {do} mnie?', 'Are you talking to me?', { o: 'o', c: 'GEN' }),
    G('mówić', '{O} kim mówicie?', 'Who are you all talking about?', { o: 'do', c: 'LOC' }),
    G('bać się', 'Boję się {o} niego, jest bardzo chory.', 'I’m afraid for him, he’s very ill.', { c: 'ACC', n: 'Without a preposition you are afraid *of* it: *Boję się psów*.' }),
    G('czekać', 'Poczekajmy {z} obiadem na tatę.', 'Let’s hold lunch until Dad comes. (lit. wait with lunch for Dad)', { o: 'na', c: 'INS' }),
    ['samochód', 'Oszczędzam na nowy {samochód}.', 'I’m saving up for a new car.', { c: 'ACC' }],
    ['jedzenie', 'Nie warto oszczędzać na {jedzeniu}.', 'It isn’t worth skimping on food.', { c: 'LOC' }],
  ]);
})();

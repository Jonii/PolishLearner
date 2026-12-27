/* ═══════════════════════════════════════════════════════════════
   data/governs.js — What a word brings along

   Most verbs take an object in the accusative; those are not listed.
   Here are the others: verbs that want another case, and verbs, nouns
   and adjectives with a preposition of their own. With the preposition
   stands the English word that takes its place: czekać na, to wait FOR.

   PL.governs({
     GEN: 'szukać, bać się',                     a bare case
     'komuś czegoś': 'zazdrościć',               two at once: whom, what
     ACC: 'dotykać',                             listed elsewhere, but takes the accusative as well
     'na ACC': { for: 'czekać', usual: 'iść' }   usual: what the preposition means anyway;
   })                                            nothing: English has no word for it
   PL.companyNotes({ 'chcieć': 'when which' })

   Used by the reader (analyze.js), the proofreader (proof.js), the
   word pages (apart.js) and the cards about prepositions (options.js).
   ═══════════════════════════════════════════════════════════════ */

PL.governs({
  /* ── A case of their own ── */

  GEN: `szukać, poszukać, poszukiwać, słuchać, posłuchać, wysłuchać, wysłuchiwać, potrzebować, używać, użyć, nadużywać, nadużyć, pilnować, przypilnować, dopilnować, doglądać, strzec, bronić, unikać, uniknąć,
    uczyć się, nauczyć się, wyuczyć się, oduczyć się, oduczać się, bać się, obawiać się, przestraszyć się, wstydzić się, brzydzić się, spodziewać się, domyślać się, domyślić się, dowiadywać się, dowiedzieć się,
    domagać się, żądać, zażądać, wymagać, oczekiwać, doczekać, doczekać się, pragnąć, zapragnąć, pożądać, żałować, pożałować, nienawidzić, próbować, spróbować, skosztować, zasmakować,
    napić się, najeść się, najadać się, naczytać się, narobić, nabierać, nabrać, chcieć, zapominać, zapomnieć, dotyczyć, sięgać, sięgnąć, dobiegać,
    trzymać się, chwytać się, chwycić się, łapać się, złapać się, czepiać się, pozbyć się, pozbywać się, podjąć się, podejmować się, dopuścić się, dopuszczać się, dorobić się, dorabiać się,
    dotykać, dotknąć, dokonać, dokonywać, doznać, doznawać, doświadczyć, doświadczać, dożyć, dożywać, dotrzymać, dotrzymywać, dowieść, przestrzegać, zaprzestać, zaprzestawać,
    pełny, pełen, pewny, pewien, ciekawy, ciekaw, godny, wart, świadomy, świadom, winny, głodny, bliski`,

  DAT: `dziękować, podziękować, pomagać, pomóc, dopomóc, ufać, zaufać, wierzyć, uwierzyć, przeszkadzać, przeszkodzić, dokuczać, dokuczyć, szkodzić, zaszkodzić, ulżyć, zapobiegać, zapobiec, przeciwdziałać,
    towarzyszyć, sprzyjać, kibicować, współczuć, asystować, przewodniczyć, podlegać, ulegać, ulec, sprostać, dorównywać, dorównać, zaprzeczać, zaprzeczyć, przeczyć, kłamać, skłamać,
    kazać, pozwalać, pozwolić, zezwalać, zezwolić, odpowiadać, odpowiedzieć, zagrażać, dolegać, przysługiwać, pasować, smakować, zasmakować, podobać się, spodobać się, przydać się, przydawać się, udać się, udawać się,
    dziwić się, przyglądać się, przyjrzeć się, przypatrywać się, przysłuchiwać się, kłaniać się, ukłonić się, zwierzać się, zwierzyć się, oświadczać się, oświadczyć się,
    sprzeciwiać się, sprzeciwić się, przeciwstawiać się, przeciwstawić się, opierać się, oprzeć się, poddawać się, poddać się, podporządkować się, poświęcać się, poświęcić się, oddawać się, oddać się,
    należeć się, opłacać się, opłacić się, powodzić się, śnić się, przyśnić się, wydawać się, wydać się, zdarzać się, zdarzyć się, przydarzyć się, przytrafić się,
    wdzięczny, wierny, obcy, posłuszny, przychylny, przeciwny, potrzebny, znany, bliski, winny, winien`,

  /* ── Listed here as well, but the accusative is right too, mostly in another sense ── */

  ACC: `dotykać, dotknąć, przestrzegać, doświadczać, doświadczyć, odmawiać, odmówić, nabierać, nabrać, chcieć, zapominać, zapomnieć, próbować, spróbować, ustępować, ustąpić,
    kierować, pokierować, zarządzać, kręcić, ruszać, ruszyć, poruszać, poruszyć, wzruszać, wzruszyć, rzucać, rzucić, trzaskać, trzasnąć, płacić, zapłacić`,

  INS: `interesować się, zainteresować się, zajmować się, zająć się, opiekować się, zaopiekować się, bawić się, pobawić się, martwić się, zmartwić się, cieszyć się, ucieszyć się, przejmować się, przejąć się,
    niepokoić się, zaniepokoić się, denerwować się, zdenerwować się, smucić się, zasmucić się, zachwycać się, zachwycić się, fascynować się, zafascynować się, pasjonować się, delektować się, rozkoszować się, ekscytować się,
    wzruszać się, wzruszyć się, oburzać się, oburzyć się, przerazić się, zdziwić się, rozczarować się, nudzić się, znudzić się, męczyć się, zmęczyć się, brzydzić się, szczycić się, chwalić się, pochwalić się, popisywać się, popisać się,
    kierować, pokierować, rządzić, zarządzać, sterować, dowodzić, administrować, gospodarować, dysponować, władać, manipulować, handlować, trudnić się, posługiwać się, posłużyć się, kierować się,
    gardzić, pogardzać, pogardzić, wzgardzić, dzielić się, podzielić się, wymieniać się, wymienić się, zamieniać się, zamienić się, zadowalać się, zadowolić się, żywić się, odżywiać się, zarażać się, zarazić się, zatruć się,
    upijać się, upić się, tłumaczyć się, podpisywać się, podpisać się, różnić się, charakteryzować się, cechować się, wyróżniać się, wyróżnić się, odznaczać się, objawiać się, wykazywać się, wykazać się,
    kończyć się, skończyć się, zakończyć się, skutkować, stać się, stawać się, zostać, zostawać, okazać się, okazywać się, czuć się, poczuć się, pachnieć, śmierdzieć, oddychać, pluć, wybuchać, wybuchnąć,
    machnąć, kiwać, kiwnąć, potrząsać, potrząsnąć, wstrząsać, wstrząsnąć, kręcić, ruszać, ruszyć, poruszać, poruszyć, wzruszać, wzruszyć, rzucać, rzucić, trzaskać, trzasnąć, płacić, zapłacić,
    zainteresowany, zmęczony, znudzony, zachwycony, zdziwiony, rozczarowany, przerażony, zajęty`,

  /* ── Two at once ── */

  'kogoś czegoś': 'uczyć, nauczyć, nauczać, oduczyć, oduczać, pozbawiać, pozbawić',
  'komuś czegoś': `życzyć, zazdrościć, pozazdrościć, gratulować, pogratulować, udzielać, udzielić, odmawiać, odmówić, zabraniać, zabronić, zakazywać, zakazać, ustępować, ustąpić,
    brakować, zabraknąć, starczać, starczyć, wystarczać, wystarczyć`,
  'komuś coś': `dawać, dać, kupować, kupić, pożyczać, pożyczyć, oddawać, oddać, przynosić, przynieść, wysyłać, wysłać, podawać, podać, pokazywać, pokazać, mówić, powiedzieć, opowiadać, opowiedzieć, przypominać, przypomnieć,
    tłumaczyć, wytłumaczyć, wyjaśniać, wyjaśnić, obiecywać, obiecać, proponować, zaproponować, polecać, polecić, radzić, poradzić, doradzać, doradzić, odradzać, odradzić,
    wybaczać, wybaczyć, przebaczać, przebaczyć, nakazywać, nakazać, rozkazywać, rozkazać, zawdzięczać`,
  'komuś czymś': 'grozić, zagrozić, służyć, posłużyć, imponować, zaimponować, machać, pomachać',

  /* ── With a preposition ── */

  'na ACC': {
    for: `czekać, poczekać, zaczekać, oczekiwać, uważać, polować, głosować, zagłosować, zbierać, oszczędzać, zaoszczędzić, zarabiać, zarobić, przeznaczać, przeznaczyć, umawiać się, umówić się, zapisywać się, zapisać się,
      przygotowywać się, przygotować się, spóźniać się, spóźnić się, spieszyć się, zdążyć, nadawać się, zamieniać, zamienić, wymieniać, wymienić,
      ochota, czas, bilet, miejsce, pieniądze, pomysł, przepis, sposób, lekarstwo, lek, szansa, nadzieja, gotowy, gotów, za późno`,
    at: `patrzeć, popatrzeć, spojrzeć, spoglądać, zerkać, zerknąć, gapić się, krzyczeć, krzyknąć, wskazywać, wskazać, gniewać się, złościć się, zezłościć się, wściekać się, wściec się, obrażać się, obrazić się,
      denerwować się, zdenerwować się, zły, wściekły, obrażony, oburzony`,
    to: `odpowiadać, odpowiedzieć, odpisywać, odpisać, reagować, zareagować, zgadzać się, zgodzić się, godzić się, zapraszać, zaprosić, narażać, narazić, skazywać, skazać,
      zwracać, zwrócić, cieszyć się, powoływać się, powołać się, odpowiedź, reakcja, zgoda, zaproszenie, odporny, wrażliwy, uczulony`,
    on: 'liczyć, decydować się, zdecydować się, wpływać, wpłynąć, działać, naciskać, nacisnąć, wydawać, wydać, wybierać się, wybrać się, wpadać, wpaść, wpływ, atak',
    into: 'dzielić, podzielić, dzielić się, podzielić się, namawiać, namówić, zmieniać, zmienić, tłumaczyć, przetłumaczyć',
    about: 'narzekać, skarżyć się',
    with: 'chorować, zachorować, chory',
    from: 'cierpieć',
    of: 'umierać, umrzeć',
    like: 'wyglądać',
    upon: 'trafiać, trafić, natrafić',
    by: 'nabrać się',
    usual: `iść, pójść, chodzić, jechać, pojechać, jeździć, pływać, wychodzić, wyjść, wyjeżdżać, wyjechać, przychodzić, przyjść, siadać, usiąść, spadać, spaść, upadać, upaść`,
    nothing: 'zasługiwać, zasłużyć, napadać, napaść, odważyć się, pozwalać, pozwolić, zezwalać, zezwolić',
  },
  'na LOC': {
    about: 'zależeć, znać się',
    from: 'korzystać, skorzystać',
    by: 'tracić, stracić, zyskiwać, zyskać',
    in: 'kończyć się, skończyć się',
    usual: 'siadać, usiąść, polegać, opierać, oprzeć, opierać się, oprzeć się, skupiać się, skupić się, koncentrować się, skoncentrować się, zarabiać, zarobić, oszczędzać, zaoszczędzić, jeździć, pływać',
    nothing: 'grać, zagrać',
  },
  'o ACC': {
    for: `prosić, poprosić, błagać, modlić się, pomodlić się, apelować, zaapelować, wołać, walczyć, starać się, postarać się, ubiegać się, zabiegać, rywalizować, upominać się, zwracać się, zwrócić się, bać się,
      obwiniać, obwinić, prośba, walka`,
    nothing: 'zakładać się, założyć się',
    about: `pytać, zapytać, spytać, dowiadywać się, martwić się, niepokoić się, zaniepokoić się, troszczyć się, zatroszczyć się, kłócić się, pokłócić się, spierać się, obrażać się, obrazić się, chodzić, pytanie, kłótnia`,
    of: 'dbać, zadbać, oskarżać, oskarżyć, podejrzewać, podejrzany, zazdrosny',
    over: 'potykać się, potknąć się',
    on: 'zaczepić, zaczepiać, zahaczyć, zahaczać',
    against: 'opierać, oprzeć, opierać się, oprzeć się, uderzać, uderzyć',
  },
  'o LOC': {
    usual: `myśleć, pomyśleć, mówić, powiedzieć, rozmawiać, porozmawiać, gadać, pogadać, opowiadać, opowiedzieć, czytać, przeczytać, pisać, napisać, śpiewać, kłamać, skłamać, dyskutować, wiedzieć, słyszeć, usłyszeć,
      dowiadywać się, dowiedzieć się, uczyć się, zapominać, zapomnieć, pamiętać, przypominać, przypomnieć, decydować, zdecydować, zadecydować, śnić, wspominać, wspomnieć,
      książka, film, artykuł, rozmowa, opowieść, historia, informacja, wiadomość, myśl, piosenka, wiersz, prawda`,
    of: `marzyć, informować, poinformować, powiadamiać, powiadomić, zawiadamiać, zawiadomić, uprzedzać, uprzedzić, ostrzegać, ostrzec, zapewniać, zapewnić, przekonywać, przekonać, przekonać się, marzenie, przekonany`,
    to: 'świadczyć',
  },
  'za ACC': {
    for: `dziękować, podziękować, płacić, zapłacić, przepraszać, przeprosić, odpowiadać, odpowiedzieć, karać, ukarać, nagradzać, nagrodzić, chwalić, pochwalić, krytykować, skrytykować, kochać, lubić, cenić,
      wstydzić się, modlić się, umierać, umrzeć, kupować, kupić, sprzedawać, sprzedać, odpowiedzialny, wdzięczny, kara, nagroda, rachunek`,
    as: 'uważać, uznawać, uznać, przebierać się, przebrać się',
    by: 'trzymać, brać, wziąć, łapać, złapać, chwytać, chwycić, ciągnąć',
    to: 'wychodzić, wyjść',
  },
  'za INS': {
    for: 'tęsknić, zatęsknić, głosować, zagłosować, opowiadać się, opowiedzieć się, rozglądać się, rozejrzeć się, tęsknota',
    after: 'iść, pójść, chodzić, gonić',
    with: 'nadążać',
    about: 'szaleć',
    of: 'przepadać',
    usual: 'stać',
  },
  'z GEN': {
    at: 'śmiać się, zaśmiać się, kpić, zakpić, dobry',
    about: 'żartować, zażartować, cieszyć się, ucieszyć się',
    of: 'korzystać, skorzystać, składać się, umierać, umrzeć, dumny',
    with: 'zadowolony, niezadowolony',
    for: 'słynąć, znany, słynny',
    in: 'zdawać, zdać, egzamin, zajęcia, korepetycje, ocena',
    on: 'żyć, utrzymywać się',
    usual: `wynikać, wyniknąć, pochodzić, przychodzić, przyjść, przyjeżdżać, przyjechać, zwalniać, zwolnić, robić, zrobić, wysiadać, wysiąść, wracać, wrócić, wychodzić, wyjść, wyjeżdżać, wyjechać, wstawać, wstać, schodzić, zejść,
      wyjmować, wyjąć, wyciągać, wyciągnąć, powrót`,
    nothing: 'rezygnować, zrezygnować, wywiązać się',
  },
  'z INS': {
    to: 'witać się, przywitać się, żegnać się, pożegnać się, żenić się, ożenić się',
    against: 'wygrywać, wygrać, przegrywać, przegrać',
    usual: `rozmawiać, porozmawiać, gadać, pogadać, dyskutować, żartować, zażartować, śmiać się, spotykać się, spotkać się, umawiać się, umówić się, zgadzać się, zgodzić się, godzić się, pogodzić się, kłócić się, pokłócić się,
      rozstawać się, rozstać się, zrywać, zerwać, rozwodzić się, rozwieść się, przyjaźnić się, zaprzyjaźnić się, mieszkać, pracować, współpracować, bawić się, dzielić się, podzielić się,
      łączyć, połączyć, wiązać się, kojarzyć, skojarzyć, kojarzyć się, mylić, pomylić, porównywać, porównać, walczyć, rywalizować, konkurować, zmagać się, zderzać się, zderzyć się, graniczyć,
      kontaktować się, skontaktować się, konsultować się, skonsultować się, zapoznawać się, zapoznać się, czekać, poczekać, zaczekać, zwlekać, spieszyć się, radzić sobie, poradzić sobie, iść, pójść, jechać, pojechać,
      wracać, wrócić, przychodzić, przyjść, przyjeżdżać, przyjechać, wychodzić, wyjść, wyjeżdżać, wyjechać, grać, zagrać, tańczyć, zaprzyjaźniony, kłopot, problem, rozmowa, spotkanie, wywiad, związek`,
  },
  'dla GEN': {
    to: 'miły, dobry, uprzejmy',
    usual: 'prezent, ważny',
  },
  'do GEN': {
    for: 'służyć, uczyć się, pytanie, przygotowywać się, przygotować się, nadawać się, dążyć, tęsknić, zatęsknić, miłość, gotowy, potrzebny',
    into: 'zmuszać, zmusić, namawiać, namówić, wchodzić, wejść, wsiadać, wsiąść, zaglądać, zajrzeć',
    at: 'uśmiechać się, uśmiechnąć się, pukać, zapukać, strzelać, strzelić',
    with: 'pasować',
    usual: `iść, pójść, chodzić, jechać, pojechać, jeździć, lecieć, polecieć, przychodzić, przyjść, przyjeżdżać, przyjechać, wyjeżdżać, wyjechać, należeć, dzwonić, zadzwonić, telefonować, zatelefonować, przyzwyczajać się, przyzwyczaić się, zachęcać, zachęcić, przyznawać się, przyznać się, zapisywać się, zapisać się, docierać, dotrzeć, dochodzić, dojść,
      wracać, wrócić, prowadzić, doprowadzić, zapraszać, zaprosić, mówić, pisać, napisać, zbliżać się, zbliżyć się, modlić się, zwracać się, zwrócić się, dodawać, dodać, dołączać, dołączyć, przekonywać, przekonać,
      przyczyniać się, przyczynić się, ograniczać się, ograniczyć się, dostosować się, stosować się, odnosić się, przeprowadzać się, przeprowadzić się, porównywać, porównać, zabierać się, zabrać się, przywiązać się,
      podobny, zbliżony, przyzwyczajony, przywiązany, uprawniony, bilet, list, klucz, prawo, droga`,
  },
  'od GEN': {
    on: 'zależeć, uzależniać się, uzależnić się, zależny, uzależniony',
    with: 'zaczynać, zacząć, zaczynać się, zacząć się',
    of: 'wymagać, wolny',
    from: 'oczekiwać, żądać, zażądać',
    usual: `odpoczywać, odpocząć, różnić się, pożyczać, pożyczyć, dostawać, dostać, otrzymywać, otrzymać, uciekać, uciec, odchodzić, odejść, odróżniać, odróżnić, oddzielać, oddzielić, powstrzymywać się, powstrzymać się,
      uwalniać, uwolnić, odwracać się, odwrócić się, oddalać się, oddalony, różny, inny, list, prezent`,
  },
  'w ACC': {
    in: 'wierzyć, uwierzyć, angażować się, zaangażować się, inwestować, zainwestować, ubierać się, ubrać się, włączać się, włączyć się, ingerować, wiara, bogaty, ubrany',
    at: 'wygrywać, wygrać, przegrywać, przegrać, bawić się, pobawić się, wpatrywać się, strzelać, strzelić, dobry',
    on: 'uderzać, uderzyć, całować, pocałować, kopać, kopnąć, klikać, kliknąć',
    with: 'wyposażać, wyposażyć, zaopatrywać, zaopatrzyć, uzbrojony',
    usual: `zmieniać się, zmienić się, zamieniać się, zamienić się, zmieniać, zmienić, zamieniać, zamienić, przekształcać, przekształcić, przekształcać się, przekształcić się, rozwijać się, rozwinąć się, wprawiać, wprawić,
      skręcać, skręcić, wpadać, wpaść, popadać, popaść, zapadać, zapaść, wdawać się, wdać się, wcielać się, wcielić się, przebierać się, przebrać się, wbijać, wbić, wciągać, wciągnąć, wciskać, wcisnąć, patrzeć, popatrzeć, spojrzeć, pakować, spakować`,
    nothing: 'grać, zagrać, wątpić, zwątpić, trafiać, trafić',
  },
  'w LOC': {
    with: 'pomagać, pomóc, zakochiwać się, zakochać się, kochać się, zakochany',
    at: 'dobry',
    usual: 'uczestniczyć, przeszkadzać, przeszkodzić, specjalizować się, wyspecjalizować się, orientować się, występować, wystąpić, grać, zagrać, udział',
  },
  'nad ACC': { to: 'iść, pójść, jechać, pojechać, jeździć' },
  'nad INS': {
    on: 'pracować, popracować, praca',
    about: 'zastanawiać się, zastanowić się, myśleć, pomyśleć, dyskutować',
    of: 'opieka',
    usual: 'panować, zapanować, czuwać, dominować',
  },
  'pod ACC': {
    as: 'podszywać się, podszyć się',
  },
  'przed INS': {
    from: `bronić, bronić się, obronić, obronić się, chronić, ochronić, uchronić, ratować, uratować, ocalić, zabezpieczać, zabezpieczyć, uciekać, uciec, ukrywać, ukryć, ukrywać się, ukryć się, chować się, schować się, powstrzymywać się, powstrzymać się, ucieczka`,
    of: 'ostrzegać, ostrzec, przestrzegać, przestrzec, strach, lęk',
  },
  'przez ACC': {
    across: 'przechodzić, przejść, przejeżdżać, przejechać',
    on: 'rozmawiać, porozmawiać',
  },
  'po ACC': `iść, pójść, przyjść, przychodzić, chodzić, jechać, pojechać, jeździć, przyjeżdżać, przyjechać, wracać, wrócić, wychodzić, wyjść, wpadać, wpaść, wysyłać, wysłać, posłać, biec, pobiec, skoczyć, stać,
    dzwonić, zadzwonić, sięgać, sięgnąć`,
  'po LOC': {
    around: 'spacerować, chodzić, jeździć, podróżować, biegać, pływać, latać, wędrować, krążyć, rozglądać się',
    by: 'poznawać, poznać, rozpoznawać, rozpoznać',
    of: 'spodziewać się, oczekiwać',
    on: 'pisać, rysować, skakać',
    usual: 'iść, pójść, przyjść, przychodzić, dzwonić, zadzwonić, sprzątać, posprzątać',
  },
});

/* ── Which one when ── */

PL.companyNotes({
  'uczyć, nauczyć, nauczać, oduczyć, oduczać': 'Whom you teach stands in the accusative, what you teach in the genitive: *uczyć siostrę matematyki*.',
  'pozbawiać, pozbawić': 'Whom you leave without something stands in the accusative, the thing in the genitive: *pozbawić siostrę pracy*.',
  'dotykać, dotknąć': 'What you touch stands in the genitive. Whom a misfortune hits stands in the accusative: *Kryzys dotknął całą branżę*.',
  'odmawiać, odmówić': 'What you refuse stands in the genitive, whom you refuse it in the dative. Only a prayer you say stands in the accusative: *odmawiać modlitwę*.',
  przestrzegać: 'Rules you keep stand in the genitive. Somebody you warn stands in the accusative: *Przestrzegam siostrę przed nim*.',
  'doświadczać, doświadczyć': 'What you go through stands in the genitive. Whom fate tries stands in the accusative.',
  'nabierać, nabrać': 'Some of something stands in the genitive: *nabrać wody, nabrać sił*. Somebody you take in stands in the accusative.',
  'zapominać, zapomnieć': 'What you left behind stands in the genitive: *Zapomniałem kluczy*. What has gone out of your mind can stand in the accusative as well: *zapomnieć hasło*. What you did not think of takes *o* and the locative: *zapomnieć o spotkaniu*.',
  'próbować, spróbować': 'What you taste, or try your hand at, stands in the genitive: *spróbować zupy*. The accusative is for testing whether a thing works: *próbować hamulce*.',
  bronić: 'What you defend stands in the genitive: *bronić kraju, bronić pracy*. Whom a lawyer defends stands in the accusative, *bronić oskarżoną*, and so does the shot a goalkeeper stops, *bronić strzał*. The partner *obronić* always takes the accusative: *obronić pracę*.',
  zależeć: '*Zależeć od* and the genitive is to depend on something. *Zależy mi na tym* says that it matters to me: whom it matters to stands in the dative.',
  wart: 'Worth a price: the accusative, *wart milion*. Worthy of something: the genitive, *wart uwagi*.',
  'winny, winien': 'Owing somebody something takes the dative and the accusative: *Jestem ci winien sto złotych*. Guilty of something is the genitive, *winny kradzieży*, and to blame for something the dative: *Kto jest temu winny?*',
  'siadać, usiąść': 'Usually with the locative, as if you were there already: *usiąść na krześle*. The accusative is for what you get on to ride: *siadać na rower, siąść na konia*.',
  dobry: 'Good at a school subject is *dobry z matematyki* or *dobry w matematyce*, good at a game *dobry w szachach*, and in everyday speech *dobry w szachy*. Good to somebody is *dobry dla*.',
  chcieć: 'A thing you could point at stands in the accusative, *Chcę tę książkę*. Some of something, or a thing you cannot touch, stands in the genitive: *Chcę wody, chcę spokoju*. With *się* it is the mood one is in, and whose mood it is stands in the dative: *Chce mi się spać*.',
  'kierować, pokierować': 'What you drive or run stands in the instrumental, *kierować firmą*. What you direct somewhere stands in the accusative: *kierować prośbę do kogoś*.',
  zarządzać: 'Managing something takes the instrumental, *zarządzać firmą*. Ordering something takes the accusative: *zarządzać ewakuację*.',
  'kręcić, ruszać, ruszyć, poruszać, poruszyć, wzruszać, wzruszyć, trzaskać, trzasnąć': 'Parts of the body, and things you move to and fro, stand in the instrumental: *kręcić głową, wzruszyć ramionami, trzasnąć drzwiami*.',
  'rzucać, rzucić': 'Usually with the accusative: *rzucić piłkę, rzucić szkołę*. The instrumental makes the thing a tool: *rzucać kamieniami*.',
  'płacić, zapłacić': 'What you pay stands in the accusative, what you pay with in the instrumental: *zapłacić rachunek kartą*.',
  'czuć się, poczuć się': 'An adjective stays in the nominative: *Czuję się zmęczony*. A noun turns into the instrumental: *czuć się Polakiem*.',
  'okazać się, okazywać się, stać się, stawać się': 'A noun turns into the instrumental, *Okazał się oszustem*. An adjective mostly stays in the nominative: *Okazał się miły*.',
  'zostać, zostawać': 'The instrumental is for becoming: *zostać lekarzem*. Where the verb means staying, or makes a passive, the nominative stays: *Została sama. Został wybrany*.',
  'najeść się, najadać się': 'Also with the instrumental: *najeść się chleba* or *chlebem*.',
  'brzydzić się': 'Both the genitive and the instrumental are right.',
  'tęsknić, zatęsknić': '*tęsknić za domem* and *tęsknić do domu* mean the same.',
  'wracać, wrócić, wychodzić, wyjść': 'With *z* it is the genitive for the place and the instrumental for the company: *wrócić z pracy*, *wrócić z siostrą*.',
  'grać, zagrać': 'Games take *w* and the accusative, *grać w piłkę*. Instruments take *na* and the locative, *grać na gitarze*. Where you play is *w* and the locative: *grać w drużynie*.',
  'zarabiać, zarobić, oszczędzać, zaoszczędzić': 'With *na* the accusative says what the money is for, *na mieszkanie*, the locative where it comes from: *na handlu, na jedzeniu*.',
  'dowiadywać się': '*dowiadywać się o bilety* is to ask about them, *dowiadywać się o czymś* to learn of something.',
});

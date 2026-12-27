/* ═══════════════════════════════════════════════════════════════
   beside.js — What stands beside a verb when it means this

   Many verbs have several meanings, and it is the company that
   tells which: słońce zachodzi, a change zachodzi, and I zachodzę
   to see a neighbour. The reader (sense.js) takes most of it from
   the gloss itself: “to drop (prices, temperature)”, “to rely
   (on: na)”, “to undress (somebody)”. What the gloss does not name
   stands here.

     kinds    what a word in the brackets stands for: “to put on
              (clothes)” is said of a coat and of a hat.
     beside   verb → a meaning, as it begins in the gloss without
              “to” → the words that go with it. The first meaning
              is what a verb means without any of them; it needs
              a list only where another one would win.

              Three marks: “na:to” is the preposition with that word
              behind it (na:ACC with that case, do:WHO with a person),
              “-na” rules the meaning out. “że” is the że that begins
              the next clause: zakładam, że ….

              Where something is done says little about what is done:
              beside an object, a noun in the locative counts only
              with its preposition (w:galeria).

   An imperfective follows its perfective. Words that do not decide
   anything stay out: a wrong meaning is worse than the usual one.

   Depends on: PL (core.js)
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const DAYS = 'poniedziałek wtorek środa czwartek piątek sobota niedziela styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień święto wigilia urodziny imieniny';
  const TREE = 'drzewo dąb sosna brzoza świerk lipa las krzak krzew żywopłot jabłoń';

  PL.kinds({
    clothes: `ubranie but kurtka płaszcz sweter koszula koszulka spodnie dżinsy szorty sukienka spódnica bluzka bluza marynarka garnitur krawat czapka kapelusz szalik rękawiczka rękawiczki skarpetka skarpeta majtki rajstopy bielizna
      piżama szlafrok fartuch mundur strój kostium kask hełm kamizelka futro kozaki sandał kapcie kapeć okulary maska maseczka pierścionek obrączka kolczyk naszyjnik zegarek peruka plecak szminka`,
    food: 'jedzenie mięso mleko ryba owoc jajko ser szynka sałatka śmietana masło zupa obiad kolacja śniadanie deser danie potrawa ziemniak makaron ryż ciasto tort lody chleb',
    plants: `kwiat kwiatek roślina ${TREE} róża tulipan kaktus pomidor sadzonka krzaczek drzewko nasiono ziarno trawa marchewka sałata`,
    animals: 'zwierzę pies kot krowa koń świnia kura królik koza owca gołąb kaczka gęś chomik',
    money: 'pieniądz pieniądze złoty grosz euro dolar funt frank korona gotówka suma kwota',
    date: DAYS, trees: TREE, temperature: 'temperatura gorączka ciśnienie mróz', prices: 'cena kurs popyt sprzedaż liczba wartość bezrobocie zysk',
    exam: 'egzamin matura test klasówka sprawdzian poprawka', film: 'film serial scena odcinek teledysk reklama', 'loan': 'kredyt pożyczka dług hipoteka',
    'an illness': 'choroba grypa rak zapalenie', medicine: 'lek lekarstwo antybiotyk tabletka syrop maść', organisation: 'wojsko partia klasztor zakon organizacja związek klub unia armia harcerstwo stowarzyszenie',
    building: 'budynek dom kościół pomnik zamek mur wieża most szkoła świątynia blok pałac', car: 'samochód auto autobus ciężarówka taksówka pojazd motocykl tramwaj', business: 'firma sklep interes biznes restauracja gospodarstwo hotel kawiarnia działalność przedsiębiorstwo bar piekarnia',
  });

  PL.beside({
    // going and driving
    odejść: { 'come off': 'farba podeszwa lakier tynk tapeta skóra etykieta naklejka' },
    przejść: { cross: 'ulica jezdnia most granica rzeka tor droga skrzyżowanie pasy', 'go through': 'las park błoto tunel drzwi brama pole korytarz tłum piekło operacja kontrola zabieg szkolenie mur ściana dolina choroba grypa ospa odra żółtaczka zawał zapalenie', pass: 'ból gorączka katar kaszel burza kandydat ustawa eliminacje' },
    obejść: { 'get around': 'przepis prawo zakaz zasada regulamin zabezpieczenie ograniczenie blokada reguła' },
    obchodzić: { celebrate: 'urodziny święto imieniny rocznica jubileusz dzień wigilia sylwester wielkanoc' },
    wyjść: { 'come out': 'książka film płyta album numer powieść wydanie jaw prawda' },
    lecieć: { rush: 'musieć -samolot -do -na' },
    zajść: { set: 'słońce księżyc', occur: 'zmiana pomyłka nieporozumienie błąd sytuacja zjawisko proces okoliczność potrzeba wypadek zdarzenie reakcja konieczność obawa różnica podejrzenie co coś nic', 'go (too) far': 'daleko' },
    wzejść: { 'come up': 'nasiono trawa zboże rzodkiewka sałata marchewka ziarno pszenica żyto' },
    rozejść: { 'split up': 'małżeństwo para mąż żona rodzic rodzice' },
    ujść: { 'get away': 'sucho płazem bezkarnie' },
    jechać: { ride: 'rower motocykl motor koń hulajnoga deskorolka narty sanki łyżwy' },
    jeździć: { ride: 'rower motocykl motor koń hulajnoga deskorolka na:nartach na:sankach na:łyżwach' },
    wyjechać: { 'go abroad': 'zagranica granica' },
    przejechać: { 'run over': 'pies kot jeż zając wiewiórka kura człowiek kobieta dziecko' },
    zjechać: { 'turn off': 'autostrada pobocze trasa zjazd las parking stacja', 'drive down': 'góra schody winda stok' },
    objechać: { tour: 'świat europa kraj polska ameryka' },
    najechać: { invade: 'kraj wróg armia horda' },
    dochodzić: { 'be getting on for': 'północ południe pierwszy drugi trzeci czwarty piąty szósty siódmy ósmy dziewiąty dziesiąty jedenasty dwunasty', come: 'głos dźwięk odgłos hałas zapach krzyk śmiech muzyka' },

    // carrying
    nosić: { wear: 'broda wąsy wąs nazwisko imię żałoba warkocz rozmiar w:rozmiar makijaż' },
    wnieść: { 'carry up': 'schody po:schody piętro góra strych', 'bring in': 'wkład opłata kapitał składka radość' },
    odnieść: { achieve: 'sukces zwycięstwo triumf korzyść skutek', suffer: 'rana obrażenie kontuzja uraz porażka klęska' },
    podnieść: { raise: 'ręka głos podatek cena kwestia temat alarm poziom próg pensja stawka płaca jakość flaga toast kurtyna szlaban brew', rise: 'poziom cena temperatura ciśnienie woda kurtyna mgła' },
    znieść: { abolish: 'kara cło podatek ustawa zakaz niewolnictwo ograniczenie przepis prawo obowiązek monarchia wiza sankcja cenzura limit', 'carry down': 'strych schody piwnica dół', lay: 'jajko jajo kura' },
    donieść: { 'bring some more': 'krzesło talerz piwo drewno' },
    ponieść: { bear: 'koszt wina odpowiedzialność konsekwencja wydatek ryzyko' },
    nanieść: { mark: 'mapa plan poprawka szkic zmiana' },
    wznieść: { erect: 'budynek pomnik kościół zamek mur świątynia wieża budowla katedra gmach barykada' },

    // writing, giving
    zapisać: { save: 'plik dokument dysk komputer zmiana folder ustawienie', prescribe: 'lekarz antybiotyk lekarstwo lek recepta doktor tabletka syrop maść -kartka -notes' },
    przepisać: { prescribe: 'lekarz antybiotyk lekarstwo lek recepta doktor tabletka syrop maść' },
    wypisać: { discharge: 'szpital', 'run out': 'długopis pióro mazak' },
    przypisać: { assign: 'numer zadanie kod miejsce rola adres' },
    oddać: { 'hand in': 'praca wypracowanie projekt zadanie egzamin test klasówka broń bagaż głos', 'give away': 'krew nerka życie biedny miejsce' },
    podać: { serve: 'obiad kolacja śniadanie deser danie zupa potrawa kelner stół -mi -nam', 'give, state': 'numer adres powód nazwisko imię data godzina cena hasło przykład informacja wynik wiek źródło radio prasa media telewizja przyczyna nazwa liczba' },
    wydać: { publish: '-na książka płyta powieść album gazeta wiersz słownik wydawnictwo czasopismo encyklopedia', issue: 'paszport zezwolenie pozwolenie wyrok rozkaz dekret zakaz oświadczenie zaświadczenie polecenie instrukcja ostrzeżenie dokument wiza komunikat reszta', 'come out': 'tajemnica sekret prawda oszustwo kłamstwo' },
    zdać: { 'hand over': 'broń klucz sprzęt relacja sprawozdanie raport' },
    zadać: { ask: 'pytanie zagadka', inflict: 'cios ból rana cierpienie' },
    nadać: { broadcast: 'radio program audycja stacja komunikat telewizja', give: 'imię nazwa tytuł przydomek order obywatelstwo sens kształt pseudonim' },
    poddać: { surrender: 'miasto twierdza forteca zamek' },

    // putting
    włożyć: { 'put in': 'do w' },
    postawić: { buy: 'piwo kolejka drink wódka lody obiad kawa kolacja -na -do -przed -obok', 'put up': 'dom pomnik budynek płot namiot mur', 'put oneself': 'sytuacja miejsce skóra położenie' },
    przedstawić: { present: 'plan projekt wynik propozycja oferta dowód fakt raport problem sytuacja pomysł koncepcja argument program stanowisko dokument teoria' },
    wyłożyć: { line: 'płytka kafelek kafelki marmur dywan', lecture: 'uniwersytet fizyka matematyka historia uczelnia prawo filozofia profesor' },
    przełożyć: { postpone: `spotkanie wizyta termin lekcja egzamin wyjazd mecz tydzień później rozprawa koncert podróż operacja ślub ${DAYS}`, translate: 'język książka wiersz powieść polski angielski niemiecki francuski tłumacz tekst sztuka' },
    odłożyć: { 'put off': 'spotkanie wyjazd decyzja wizyta jutro później potem ślub podróż egzamin rozmowa operacja koncert lekcja', save: 'oszczędność emerytura tysiąc konto siebie' },
    złożyć: { submit: 'wniosek podanie dokument skarga reklamacja zeznanie pozew oferta zamówienie rezygnacja dymisja raport projekt deklaracja zażalenie petycja apelacja wypowiedzenie', offer: 'życzenie gratulacje gratulacja kondolencje hołd podziękowanie propozycja przysięga obietnica wizyta kwiat wieniec', assemble: 'mebel szafa rower silnik komputer model regał' },
    założyć: { 'set up': 'firma spółka miasto klub zespół organizacja rodzina konto fundacja partia szkoła -do stowarzyszenie blog strona uniwersytet restauracja gazeta przedsiębiorstwo kolonia klasztor', assume: 'że' },
    rozłożyć: { 'break down': 'substancja zwłoki bakteria plastik odpad' },
    ułożyć: { 'settle down': 'łóżko kanapa fotel sen hamak' },
    nałożyć: { impose: 'kara podatek sankcja grzywna cło embargo obowiązek mandat ograniczenie' },
    podłożyć: { plant: 'bomba ładunek materiał' },
    wypowiedzieć: { 'give notice': 'umowa mieszkanie najem praca lokal' },
    wymówić: { 'give notice': 'mieszkanie praca posada umowa' },

    // taking
    zabrać: { 'take along': 'parasol siebie spacer wycieczka kino wakacje plaża podróż kanapka lotnisko' },
    zebrać: { pick: 'jagoda grzyb kwiat kwiatek owoc truskawka malina jabłko wiśnia zioło plon grzybek borówka' },
    odebrać: { 'take away': 'prawo życie paszport władza obywatelstwo głos mowa nadzieja chęć wolność', answer: 'telefon' },
    przebrać: { 'pick over': 'fasola ryż soczewica groch', 'dress up': 'bal karnawał' },
    rozebrać: { 'take apart': 'silnik rower zegar zegarek mur budynek maszyna' },
    pobrać: { take: 'krew próbka', charge: 'opłata prowizja kaucja podatek zaliczka' },
    nabrać: { gain: 'siła ochota wprawa prędkość odwaga doświadczenie pewność przekonanie znaczenie kształt rozpęd masa apetyt podejrzenie nawyk tempo dystans kolor' },
    przybrać: { garnish: 'natka pietruszka sałatka tort danie cytryna oliwka' },
    obrać: { choose: 'kurs cel droga przywódca kierunek król strategia taktyka metoda papież' },
    przyjąć: { receive: 'gość lekarz pacjent szpital uchodźca klient', 'take root': 'roślina drzewko sadzonka drzewo' },
    zdjąć: { 'take down': 'ściana półka obraz firanka plakat zasłona flaga' },
    podjąć: { make: 'decyzja' },
    objąć: { cover: 'program ubezpieczenie ochrona zakres opieka umowa okres gwarancja' },
    ująć: { put: 'słowo krótko', capture: 'sprawca złodziej policja przestępca morderca' },
    wynająć: { hire: 'samochód detektyw ekipa prawnik adwokat opiekunka ochroniarz autokar' },

    // standing, becoming, covering
    powstać: { 'rise up': 'przeciw przeciwko powstaniec' },
    odkryć: { uncover: 'twarz głowa ramię' },
    nakryć: { catch: 'kradzież gorący złodziej' },
    pokryć: { 'cover (costs)': 'koszt strata szkoda wydatek opłata dług' },
    upić: { 'take a sip': 'łyk kawa herbata' },
    przeżyć: { 'live through': 'szok przygoda chwila rozczarowanie zawód załamanie kryzys wstrząs' },

    // beating
    pobić: { break: 'rekord' },
    wybić: { strike: 'zegar godzina północ południe pierwszy drugi trzeci czwarty piąty szósty siódmy ósmy dziewiąty dziesiąty jedenasty dwunasty' },
    rozbić: { pitch: 'namiot obóz obozowisko', crash: 'samolot samochód statek auto helikopter skała drzewo łódź okręt' },
    odbić: { reflect: 'światło lustro promień dźwięk', 'win back': 'zakładnik miasto więzień', 'be reflected': 'lustro woda światło księżyc obraz twarz tafla szyba' },
    przebić: { puncture: 'opona koło balon', outbid: 'oferta cena' },
    zbić: { break: 'szyba szklanka talerz wazon okno lustro kubek' },
    podbić: { 'push up': 'cena stawka licytacja' },
    obić: { upholster: 'fotel kanapa krzesło sofa tkanina' },
    nabić: { load: 'broń strzelba pistolet fajka karabin armata' },

    // leading, flowing, pulling
    prowadzić: { drive: 'kierowca pijany', run: 'pensjonat', conduct: 'rozmowa badanie śledztwo negocjacje wykład lekcja zajęcia program dziennik wojna korespondencja dyskusja zapisek dochodzenie', lead: 'droga drzwi schody ścieżka' },
    sprowadzić: { 'bring in': 'zagranica towar lekarz fachowiec hydraulik niemcy chiny japonia' },
    dowodzić: { argue: 'że teoria teza', command: 'armia wojsko oddział okręt generał' },
    podprowadzić: { 'lead up': 'do' },
    rozprowadzić: { distribute: 'ulotka bilet towar narkotyk gazeta' },
    uprowadzić: { hijack: 'samolot autobus statek' },
    przewodzić: { lead: 'partia ruch powstanie protest związek delegacja strajk organizacja' },
    popłynąć: { 'start to flow': 'łza krew woda prąd', go: 'prom statek' },
    wpłynąć: { 'flow in': 'port statek rzeka łódź okręt zatoka', 'come in': 'konto wniosek skarga oferta podanie przelew zgłoszenie' },
    wypłynąć: { 'come to': 'sprawa ciało powierzchnia afera temat' },
    odpłynąć: { drift: 'sen' },
    upłynąć: { expire: 'termin ważność kadencja' },
    ciągnąć: { 'go on': 'rozmowa zebranie lekcja czas sprawa film proces dzień tydzień godzina choroba wykład' },
    wyciągnąć: { stretch: 'ręka noga dłoń' },
    przeciągnąć: { 'drag out': 'spotkanie rozmowa wizyta negocjacje obrady', 'drag on': 'zebranie spotkanie rozmowa sprawa obrady proces choroba strajk konferencja godzina czas mecz wizyta dyskusja' },
    zaciągnąć: { 'drag (somewhere)': 'siła', enlist: 'wojsko armia marynarka' },
    wciągnąć: { get: 'książka film gra serial historia powieść lektura' },
    przyciągnąć: { pull: 'krzesło stół fotel', attract: 'klient turysta uwaga' },
    odciągnąć: { distract: 'uwaga praca nauka' },
    ściągnąć: { download: 'film plik muzyka internet aplikacja program gra piosenka sieć', copy: 'klasówka egzamin test sprawdzian matura' },
    podciągnąć: { improve: 'ocena matematyka stopień', 'catch up': 'matematyka szkoła nauka' },
    naciągnąć: { strain: 'mięsień ścięgno noga kostka plecy staw łydka', con: 'pieniądz pieniądze oszust klient złoty' },

    // reading, making, looking, buying, washing
    odczytać: { decipher: 'pismo szyfr kod' },
    przerobić: { 'go through': 'materiał temat lekcja podręcznik rozdział lektura' },
    dorobić: { 'earn extra': 'weekend emerytura pensja korepetycje wakacje emeryt student kelner sobota' },
    odrobić: { do: 'lekcja zadanie praca' },
    wyrobić: { knead: 'ciasto drożdże' },
    oglądać: { 'look at,': 'wystawa mieszkanie witryna paznokieć', 'look at oneself': 'lustro' },
    obejrzeć: { examine: 'lekarz rana mieszkanie szkoda gardło' },
    wyglądać: { 'look out': 'okno' },
    wykupić: { 'take out': 'ubezpieczenie abonament karnet' },
    zmyć: { do: 'naczynie naczynia talerz garnek' },
    rozmyć: { blur: 'obraz zdjęcie granica kontur' },

    // setting and seating
    przesiąść: { 'move to': 'miejsce krzesło fotel tył przód' },
    posadzić: { seat: 'krzesło kolano fotel kanapa' },
    wysadzić: { 'blow up': 'most budynek bomba mur sejf terrorysta tunel skała powietrze' },
    przesadzić: { repot: 'kwiat kwiatek roślina drzewo doniczka krzew kaktus pomidor' },
    osadzić: { put: 'areszt więzienie cela' },
    obsadzić: { plant: 'grządka kwiat tulipan balkon' },
    stawiać: { bet: 'koń ruletka zakład numer -przed', buy: 'piwo kolejka drink wódka lody obiad kawa kolacja -na -do -przed -obok' },
    wystawić: { exhibit: 'obraz w:galeria na:wystawa rzeźba w:muzeum dzieło', 'make out': 'faktura rachunek czek recepta zaświadczenie świadectwo zwolnienie paragon mandat', stage: 'sztuka teatr spektakl opera dramat' },
    nastawić: { 'put on': 'woda czajnik zupa ziemniak herbata' },
    podstawić: { substitute: 'wzór równanie zmienna' },
    odstawić: { 'give up': 'lek lekarstwo kawa cukier alkohol słodycze tabletka papieros antybiotyk narkotyk' },
    przestawić: { 'switch over': 'dieta tryb język produkcja system' },
    wstawić: { post: 'zdjęcie internet facebook film strona profil' },
    zastawić: { pawn: 'zegarek lombard pierścionek biżuteria', set: 'pułapka sidła' },
    zestawić: { compare: 'dane wynik liczba cena' },
    wystąpić: { occur: 'problem objaw błąd trudność zjawisko awaria gorączka powikłanie reakcja opóźnienie skutek opad burza choroba różnica komplikacja ryzyko' },
    nastąpić: { occur: 'wybuch zmiana eksplozja zgon śmierć poprawa przerwa katastrofa koniec awaria przełom pogorszenie wypadek' },
    wstąpić: { join: 'wojsko partia klasztor zakon organizacja związek unia armia klub harcerstwo', 'drop in': 'sklep po:ACC chwila kawiarnia sąsiad apteka piekarnia babcia dom bar poczta droga' },
    przystąpić: { sit: 'egzamin matura test', join: 'unia sojusz strajk pakt spółka konkurs' },
    ustąpić: { resign: 'stanowisko premier urząd funkcja dyrektor minister prezes prezydent tron', pass: 'ból gorączka kaszel objaw deszcz burza mgła mróz choroba opuchlizna', 'give way': 'miejsce pierwszeństwo' },
    odstąpić: { let: 'bilet' },

    // running, throwing, falling, turning
    wbiec: { 'run up': 'schody góra piętro wzgórze' },
    dobiec: { come: 'koniec kres', 'be heard': 'głos dźwięk odgłos hałas krzyk śmiech muzyka' },
    przebiec: { 'run (a distance)': 'kilometr maraton metr dystans mila', go: 'operacja wizyta spotkanie rozmowa zgodnie spokojnie pomyślnie sprawnie proces' },
    zbiec: { flee: 'więzienie sprawca więzień areszt wypadek przestępca', 'come running': 'sąsiad tłum krzyk', shrink: 'sweter spodnie pranie sukienka koszula skarpetka' },
    rzucić: { 'give up': 'palenie praca robota szkoła studia papieros nałóg picie alkohol' },
    wyrzucić: { fire: 'praca robota posada' },
    wrzucić: { upload: 'internet facebook sieć strona' },
    zarzucić: { 'throw over': 'ramię plecy szal kurtka plecak płaszcz' },
    narzucić: { impose: 'wola zdanie tempo zasada pogląd warunek opinia styl obowiązek' },
    podrzucić: { 'give a lift': 'dworzec dom lotnisko praca stacja szkoła przystanek centrum' },
    zrzucić: { shed: 'kilogram kilo waga skóra liść nadwaga' },
    spaść: { drop: 'popyt sprzedaż poziom zysk stopień akcja wartość produkcja' },
    wpaść: { 'drop by': 'kawa herbata herbatka obiad kolacja piwo na:chwila poczta wizyta do:WHO', 'hit upon': 'pomysł trop rozwiązanie na:to na:co -głowa', 'run into': 'na:siebie' },
    wypaść: { 'turn out': 'dobrze źle świetnie fatalnie egzamin lepiej najlepiej kiepsko słabo występ test', 'fall (on': DAYS },
    przypaść: { 'fall on': DAYS },
    odpaść: { 'be knocked': 'konkurs turniej eliminacje półfinał finał mistrzostwa runda zawody' },
    opaść: { subside: 'gorączka emocja napięcie woda poziom entuzjazm' },
    wywrócić: { 'turn inside': 'sweter kieszeń koszula rękaw' },

    // pouring
    wylać: { overflow: 'rzeka wisła odra potok strumień' },
    zalać: { 'pour over': 'wrzątek sos olej ocet mleko' },
    przelać: { transfer: 'konto pensja rachunek alimenty bank zaliczka' },
    rozlać: { 'pour out': 'kieliszek szklanka filiżanka miska' },
    oblać: { 'fail': 'prawo jazda', 'drink to': 'sukces awans dyplom zwycięstwo okazja' },
    odlać: { cast: 'dzwon brąz pomnik posąg metal żelazo gips armata' },
    polać: { 'pour (a round': 'kolejka wódka kieliszek' },

    // holding, breaking, cutting, tying
    trzymać: { keep: 'razem daleko blisko strona' },
    utrzymać: { 'support (a family)': 'dziecko dom żona', 'support oneself': 'pensja renta emerytura stypendium', last: 'pogoda' },
    wytrzymać: { 'hold out': 'chwila minuta koniec długo' },
    wstrzymać: { suspend: 'ruch produkcja wypłata płatność dostawa sprzedaż egzekucja pociąg lot' },
    przetrzymać: { 'keep too long': 'książka biblioteka' },
    przełamać: { 'break through': 'strach lęk opór bariera lód nieśmiałość kryzys niechęć wstyd stereotyp' },
    załamać: { wring: 'ręka', 'break down': 'nerwowo psychicznie' },
    wyciąć: { 'cut down': TREE },
    przeciąć: { 'cross': 'droga ulica rzeka linia szlak' },
    ściąć: { behead: 'król głowa kat królowa' },
    obciąć: { 'cut (a budget)': 'budżet wydatek pensja fundusz koszt etat dotacja' },
    zaciąć: { 'cut oneself': 'brzytwa maszynka żyletka' },
    podciąć: { trip: 'przeciwnik' },
    przyciąć: { catch: 'palec' },
    rozwiązać: { solve: 'problem zagadka zadanie sprawa krzyżówka równanie łamigłówka kwestia konflikt tajemnica test', terminate: 'umowa parlament kontrakt sejm małżeństwo spółka zespół', 'be solved': 'problem zagadka sprawa' },
    nawiązać: { establish: 'kontakt współpraca stosunek przyjaźń znajomość rozmowa', refer: 'do' },
    wywiązać: { develop: 'dyskusja walka rozmowa bójka kłótnia spór' },
    dołączyć: { attach: 'dokument plik list mail życiorys zdjęcie załącznik kopia instrukcja' },
    dzielić: { share: 'pokój mieszkanie los pasja biurko' },
    wydzielić: { 'give off': 'hormon pot smród gaz sok ciepło substancja dym' },
    rozdzielić: { distribute: 'zadanie żywność prezent środek rola' },

    // changing, weighing, knowing
    wymienić: { list: 'przykład powód nazwa nazwisko stolica kolejno państwo imię autor zaleta cecha rodzaj' },
    odmienić: { inflect: 'czasownik rzeczownik przymiotnik wyraz zaimek przypadek' },
    ważyć: { dare: 'nie' },
    wyważyć: { balance: 'koło opona' },
    poznać: { recognise: 'głos krok ledwo' },
    rozpoznać: { diagnose: 'choroba rak zapalenie nowotwór' },
    uznać: { decide: 'że za' },
    przyznać: { award: 'nagroda medal stypendium order kredyt odszkodowanie tytuł punkt dotacja grant renta azyl' },
    zaznaczyć: { 'point out': 'że' },
    odznaczyć: { decorate: 'medal order prezydent bohater żołnierz krzyż', untick: 'pole opcja okienko' },
    przypomnieć: { recall: 'siebie' },
    wspomnieć: { recall: 'dzieciństwo młodość wakacje' },
    poprawić: { correct: 'błąd tekst wypracowanie test literówka nauczyciel zdanie' },
    sprawdzić: { 'prove good': 'metoda pomysł rola sprzęt lek rozwiązanie pracownik' },
    wyprawić: { throw: 'przyjęcie urodziny impreza wesele imieniny bal uczta' },
    odprawić: { say: 'msza ksiądz nabożeństwo' },
    wprawić: { 'fit in': 'szyba ząb okno' },
    uprawiać: { practise: 'sport jogging seks hazard turystyka wspinaczka gimnastyka polityka żeglarstwo narciarstwo joga' },

    // pinning, pouring grains, sliding, turning
    rozkleić: { 'put up': 'plakat ogłoszenie ulotka' },
    przypiąć: { chain: 'rower pies łańcuch stojak' },
    dopiąć: { get: 'sprawa szczegół umowa transakcja plan' },
    sypać: { snow: 'śnieg' },
    zasypać: { 'fill in': 'dół dziura rów jama' },
    przesunąć: { reschedule: `spotkanie termin wizyta godzina data mecz egzamin zebranie później tydzień ${DAYS}` },
    wysunąć: { 'put forward': 'propozycja teoria kandydatura hipoteza argument żądanie oskarżenie kandydat teza', 'move ahead': 'prowadzenie czoło' },
    posunąć: { 'make progress': 'praca naprzód śledztwo robota' },
    podsunąć: { suggest: 'pomysł myśl rozwiązanie odpowiedź' },
    zsunąć: { 'push together': 'stół stolik ławka łóżko krzesło' },
    kręcić: { shoot: 'scena serial reżyser ujęcie teledysk' },
    nakręcić: { shoot: 'scena serial reżyser teledysk' },
    wykręcić: { 'wring out': 'ręcznik pranie ścierka szmata koszula' },
    przykręcić: { 'turn down': 'gaz ogrzewanie ogień kaloryfer kran' },
    odkręcić: { 'turn on': 'kran woda gaz kurek' },
    skręcić: { sprain: 'kostka noga staw kolano nadgarstek' },
    przekręcić: { 'twist, get wrong': 'nazwisko imię słowo sens nazwa fakt wypowiedź' },
    rozkręcić: { 'get going': 'interes biznes firma impreza' },
    pokręcić: { shake: 'głowa' },

    // sleeping, talking, counting
    przesłuchać: { 'listen to': 'nagranie płyta taśma piosenka album' },
    przegadać: { 'talk over': 'sprawa temat problem' },
    przeliczyć: { count: 'pieniądz pieniądze reszta banknot głos' },
    wyliczyć: { 'work out': 'koszt średnia wynik cena' },
    naliczyć: { charge: 'odsetki opłata kara podatek bank procent' },

    // the hidden families and those that have drifted
    razić: { jar: 'błąd zachowanie styl fałsz' },
    porazić: { paralyse: 'strach paraliż wirus nerw' },
    mierzyć: { aim: 'pistolet broń karabin rewolwer', 'try on': 'przymierzalnia' },
    wymierzyć: { 'mete out': 'kara policzek sprawiedliwość cios', aim: 'pistolet broń karabin' },
    zmierzać: { 'be driving': 'co' },
    ukończyć: { turn: 'lat lata życie -wiek -ciąg' },
    wykończyć: { 'finish off': 'mieszkanie dom łazienka' },
    darować: { 'let someone': 'życie kara wina dług', 'not to bother': 'siebie -móc' },
    świadczyć: { provide: 'usługa pomoc', testify: 'sąd proces świadek' },
    uświadomić: { realise: 'siebie' },
    zaprzeć: { 'take away': 'dech' },
    zatrzymać: { stay: 'hotel noc motel hostel pensjonat schronisko tydzień', keep: 'reszta siebie paragon pieniądz pieniądze' },
    stanąć: { '(go and) stand': 'na przed obok przy pod w' },
    zamknąć: { 'lock oneself': 'pokój łazienka klucz siebie' },
    wniknąć: { 'look closely': 'szczegół sprawa sedno' },
    odchylić: { deviate: 'kurs norma średnia' },
    uchylić: { lift: 'zakaz wyrok ustawa decyzja przepis' },
    zasłonić: { draw: 'okno zasłona roleta firanka' },
    zastrzec: { block: 'karta dowód bank numer' },
    wykreślić: { plot: 'wykres krzywa linia' },
    przekreślić: { ruin: 'szansa plan nadzieja możliwość kariera marzenie' },
    czepiać: { cling: 'gałąź ściana' },
    rwać: { 'pull (a tooth)': 'ząb', pick: 'kwiat kwiatek jabłko owoc' },
    przerwać: { 'break off': 'praca studia nauka terapia ciąża leczenie milczenie cisza negocjacje dostawa' },
    oderwać: { 'tear oneself': 'praca książka telewizor komputer' },
    urwać: { 'cut short': 'rozmowa zdanie' },
    porwać: { 'carry away': 'tłum prąd nurt wiatr muzyka fala publiczność', 'tear up': 'list papier kartka spodnie zdjęcie koszula rajstopy' },
    poderwać: { 'pull up': 'samolot', undermine: 'zaufanie autorytet wiara' },
    naderwać: { pull: 'mięsień ścięgno' },
    zepsuć: { 'go off': 'mięso mleko jedzenie ryba owoc jajko ser szynka sałatka śmietana masło' },
    palić: { 'burn': 'list dokument śmieć śmieci drewno węgiel papier liść czarownica stos świeca ogień ognisko', 'be on (': 'światło lampa lampka latarnia żarówka' },
    chować: { bury: 'cmentarz pogrzeb grób trumna', keep: 'królik kura świnia koza' },
    pochować: { 'put away': 'zabawka szafa ubranie talerz naczynie schowek' },
    poruszyć: { raise: 'temat kwestia sprawa problem zagadnienie' },
    naruszyć: { disturb: 'równowaga spokój struktura cisza' },
    sądzić: { judge: 'sąd sędzia pozory' },
    odlecieć: { 'take off': 'samolot' },
    zlecieć: { 'fly by': 'czas rok wakacje dzień weekend tydzień' },
    dolecieć: { reach: 'głos dźwięk piłka zapach' },
    rozlecieć: { scatter: 'ptak gołąb' },
    ulecieć: { slip: 'pamięć głowa' },
    skoczyć: { 'pop out': 'sklep po:ACC' },
    podskoczyć: { 'shoot up': 'cena ciśnienie temperatura kurs' },
    przeskoczyć: { skip: 'strona klasa rozdział piosenka' },
    wyskoczyć: { 'pop out': 'sklep piwo chwila po:ACC', 'pop up': 'okienko komunikat reklama pryszcz' },
    pędzić: { drive: 'bydło krowa stado owca' },
    napędzić: { give: 'strach' },
    rozwinąć: { unroll: 'dywan papier mapa papierek' },
    zawinąć: { 'roll up': 'rękaw nogawka' },
    zwinąć: { pinch: 'portfel telefon rower złodziej' },
    czuć: { smell: 'zapach dym gaz czosnek alkohol smród spalenizna' },
    ganiać: { chase: 'kot pies mysz za' },
    przegonić: { overtake: 'konkurencja rywal wyścig lider' },
    zagonić: { get: 'robota praca nauka sprzątanie lekcja' },
    trzeć: { grate: 'ser marchewka ziemniak chrzan jabłko tarka burak' },
    zetrzeć: { grate: 'ser marchewka ziemniak chrzan jabłko tarka burak', clash: 'armia wojsko' },
    przetrzeć: { 'wear through': 'łokieć rękaw' },
    otrzeć: { graze: 'kolano łokieć skóra naskórek' },
    utrzeć: { cream: 'masło żółtko cukier' },
    odtworzyć: { play: 'film nagranie muzyka utwór plik piosenka płyta' },
    gotować: { boil: 'woda jajko ziemniak makaron kapusta mleko kartofel ryż' },
    panować: { prevail: 'cisza pogoda opinia moda epidemia atmosfera mróz upał bałagan chaos głód spokój zwyczaj nastrój ciemność tłok porządek przekonanie susza grypa choroba zasada zima' },
    topić: { melt: 'ser lód masło śnieg czekolada metal' },
  });
})();

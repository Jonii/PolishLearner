/* ═══════════════════════════════════════════════════════════════
   finnish.js — How Finnish does it

   For a learner who knows Finnish. It is no relative of Polish, but a
   good part of what an English speaker has to swallow whole is old
   news to a Finn: cases, endings that say who, objects that change
   when the verb is denied. These notes stand under the rules, and can
   be switched off in Settings.

     PL.finnish({ 'RULE:id': 'text', … })
     PL.finnish({ 'RULE:id': { x: 'text', head: […], rows: [[…], …] } })
        _suomi_ is Finnish, *polski* Polish. A note never says the
        answer of the card it stands beside: practice.js leaves it out
        there (and tests/finnish.test.js looks after the rest).

   Below: words the two languages share, as cards of their own.
   A rule with only: 'finnish' is practised as long as the notes are on.
   ═══════════════════════════════════════════════════════════════ */

/* ── Cases ── */

PL.finnish({
  'NOM:subject': 'Here Finnish misleads: _Pöydällä on kirjoja_ has the partitive, *Na stole są książki* the nominative. Only when they are missing do the two agree: _Kirjoja ei ole_ *Nie ma książek*.',
  'ACC:object': 'Finnish chooses between _luen kirjan_ and _luen kirjaa_. Polish puts the object into the same case both times and lets the verb make the difference: *przeczytam książkę, czytam książkę*.',
  'ACC:anim': 'Finnish knows this too: in _näen koiran_ the object looks just like the genitive in _koiran häntä_. Polish does it only for men and animals: *widzę psa, ogon psa*.',
  'ACC:motion': 'Finnish has the same two pairs, one for insides and one for surfaces: _koulussa, kouluun_ is *w szkole, do szkoły*, and _torilla, torille_ is *na rynku, na rynek*. The two often agree on what is a surface (_asemalla_ *na dworcu*, _rannalla_ *na plaży*), but not always: _postissa_ is *na poczcie*, _konsertissa_ *na koncercie*.',
  'ACC:prep': 'What Polish puts in front, Finnish mostly puts behind: *przez park* is _puiston läpi_, *za tydzień* _viikon päästä_.',
  'ACC:time': 'Finnish has an ending for each of these: *w środę* is _keskiviikkona_, *na tydzień* _viikoksi_, and *(przez) tydzień* _viikon_.',

  'GEN:nie-ma': 'Finnish does the same: what is missing stands in the partitive. _Leipää ei ole_ is *Nie ma chleba*, _leipää ei ollut_ *Nie było chleba*. But Polish says it of a particular person or thing too: *Nie ma Marka, Nie ma kluczy*, where Finnish has _Marek ei ole täällä, Avaimet eivät ole täällä_.',
  'GEN:negation': 'You know this from Finnish: _ostin auton_, but _en ostanut autoa_. Polish has the same switch, with the genitive in the place of the partitive: *kupiłem samochód, nie kupiłem samochodu*.',
  'GEN:of': 'The same case as in Finnish, on the other side: _isän auto_ is *samochód ojca*.',
  'GEN:quantity': 'Finnish has the partitive here: _lasi vettä_ *szklanka wody*, _paljon ihmisiä_ *dużo ludzi*. After numbers mind the difference: _viisi kissaa_ is singular, *pięć kotów* plural.',
  'GEN:do-z-od': {
    x: 'Finnish has an ending for each of these, and in both languages they come in threes: the place, the way there and the way back.',
    head: ['where', 'where to', 'where from'],
    rows: [
      ['_autossa_ *w samochodzie*', '_autoon_ *do samochodu*', '_autosta_ *z samochodu*'],
      ['_pöydällä_ *na stole*', '_pöydälle_ *na stół*', '_pöydältä_ *ze stołu*'],
      ['_Annalla_ *u Anny*', '_Annalle_ *do Anny*', '_Annalta_ *od Anny*'],
    ],
  },
  'GEN:bez-dla': 'The same case as in Finnish, only that the small word stands in front: _talon vieressä_ *obok domu*, _elokuvan aikana_ *podczas filmu*, _sinun sijastasi_ *zamiast ciebie*. But *bez* is _ilman_, with the partitive and in front as well: _ilman sinua_ *bez ciebie*. And *dla* is _varten_, with the partitive again, or simply _-lle_: _sinua varten, sinulle_ *dla ciebie*.',
  'GEN:verbs': 'With these Finnish has the partitive: _etsiä, pelätä, kuunnella, käyttää, opiskella jotakin_ is *szukać, bać się, słuchać, używać, uczyć się czegoś*. It does not work the other way round: _katsoa televisiota_ is *oglądać telewizję*, with the accusative.',

  'DAT:to-whom': 'This is Finnish _-lle_: _annan äidille kukkia_ *daję mamie kwiaty*. But going to someone and calling someone need *do*: _menen Annalle_ is *idę do Anny*, _soitan Annalle_ *dzwonię do Anny*. And what is meant for someone needs *dla*: _lahja äidille_ is *prezent dla mamy*.',
  'DAT:verbs': '_auttaa, kiittää, häiritä jotakuta_ have the partitive in Finnish, *pomagać, dziękować, przeszkadzać komuś* the dative in Polish. _Kahvi maistuu minulle_ is closer: *kawa mi smakuje*.',
  'DAT:feel': 'In Finnish the one who feels is not the subject either: _minulla on kylmä_ *zimno mi*, _minua nukuttaa_ *chce mi się spać*, _minua janottaa_ *chce mi się pić*.',
  'DAT:prep': 'Finnish mostly puts its word behind: _sinun ansiostasi_ *dzięki tobie*, _sinua vastaan_ *przeciwko tobie*. One of the few that stand in front is _vastoin_: _vastoin odotuksia_ *wbrew oczekiwaniom*.',

  'INS:z': 'Finnish has two ways to say it, Polish only one: _ystävän kanssa_ *z przyjacielem*, _kahvi maidolla_ *kawa z mlekiem*.',
  'INS:place': {
    x: 'Finnish has three forms of one word here. Polish has one preposition with two cases, and for “from” it puts a *z* in front and takes the genitive.',
    head: ['where', 'where to', 'where from'],
    rows: [
      ['_pöydän alla_ *pod stołem*', '_pöydän alle_ *pod stół*', '_pöydän alta_ *spod stołu*'],
      ['_talon edessä_ *przed domem*', '_talon eteen_ *przed dom*', '_talon edestä_ *sprzed domu*'],
      ['_talon takana_ *za domem*', '_talon taakse_ *za dom*', '_talon takaa_ *zza domu*'],
      ['_katon yllä_ *nad dachem*', '_katon ylle_ *nad dach*', '_katon yltä_ *znad dachu*'],
    ],
  },
  'INS:byc': 'Finnish can say _hän on lääkärinä Oulussa_, with an ending for the role, but usually it is _hän on lääkäri_ without one. Polish has it every time: *Jest lekarzem*. And *zostać*, to stay and to become, is like _jäädä_ in _jäädä leskeksi_ *zostać wdową*.',
  'INS:means': 'Finnish has _-lla_ for exactly this: _bussilla_ *autobusem*, _kynällä_ *długopisem*, _kortilla_ *kartą*.',
  'INS:verbs': 'This is _rektio_: the verb decides the case, and the two are learned together. Sometimes even the ending agrees, _leikkiä nukeilla_ is *bawić się lalkami*, but _olla kiinnostunut musiikista_ is *interesować się muzyką*.',

  'LOC:w-na': 'In Finnish *w* is _-ssa_ and *na* is _-lla_: _autossa_ *w samochodzie*, _pöydällä_ *na stole*. The two often agree, also where English goes its own way: _asemalla_ *na dworcu*, _maalla_ *na wsi*. Not always: _postissa_ *na poczcie*.',
  'LOC:o': 'Finnish has _-sta_: _puhun työstä_ *mówię o pracy*, _kirja Puolasta_ *książka o Polsce*. But _ajattelen sinua_ is *myślę o tobie*.',
  'LOC:po-przy': 'Finnish puts its word behind the noun: _töiden jälkeen_ *po pracy*, _pöydän ääressä_ *przy stole*. For “all around” it has _pitkin_: _pitkin kaupunkia_ *po mieście*.',

  'PRON:short': 'Finnish needs two forms where Polish has one: _rakastan sinua_ and _näen sinut_ are *kocham cię* and *widzę cię*. *ci* is _sinulle_.',
  'PRON:sie': 'Finnish adds who it is each time: _ostin itselleni, ostit itsellesi_. Polish does not: it is *sobie* for everybody.',
  'ADJ:virile': 'Finnish splits “they” in two as well, _he_ for people and _ne_ for the rest. Polish cuts elsewhere: *oni* if there is a man in the group, *one* for everybody and everything else.',
  'ADJ:agree': 'Finnish does it through all the cases too: _uudessa talossa_ *w nowym domu*. What is new is gender: _uusi talo, uusi kirja_, but *nowy dom, nowa książka*.',
  'PL:gen': 'Finnish is no better: _omenien, omenoiden, omenoitten_ and the rare _omenojen_ are all correct. Polish mostly settles on one form for each word.',
  'LEM:noun': 'It is _astevaihtelu_ again: from _kaupan_ back to _kauppa_, from _käden_ to _käsi_. *ręce* back to *ręka* is the same kind of step.',

  'GOV:acc': 'Finnish has _rektio_, the case a verb wants. In Polish it is often a preposition and a case together: _odotan bussia_ *czekam na autobus*, _pyydän apua_ *proszę o pomoc*, _kiitän avusta_ *dziękuję za pomoc*.',
  'GOV:gen': 'Finnish mostly sees the same movement. From it: _riippua säästä_ *zależeć od pogody*, _erota jostakin_ *różnić się od czegoś*, _koostua jostakin_ *składać się z czegoś*. To it: _tottua johonkin_ *przyzwyczaić się do czegoś*, _kuulua johonkin_ *należeć do czegoś*. But _nauraa jollekin_ is *śmiać się z czegoś*.',
  'GOV:ins': 'With *z* think of Finnish _kanssa_: _riidellä jonkun kanssa_ *kłócić się z kimś*, _olla samaa mieltä jonkun kanssa_ *zgadzać się z kimś*. *tęsknić za* is _ikävöidä jotakuta_, with the picture of _haikailla jonkun perään_.',
  'GOV:loc': 'In Finnish this *o* is often _-sta_: _haaveilla jostakin_ *marzyć o czymś*. But _muistaa_ and _unohtaa_ have a plain object, where Polish says *pamiętać o czymś, zapomnieć o czymś*. To recall is plain in both: _muistan sinut_ *pamiętam cię*. So is what has slipped your mind or stayed at home, with the genitive in Polish: _unohdin salasanan_ *zapomniałem hasła*, _unohdin avaimet_ *zapomniałem kluczy*. And _rakastua johonkuhun_ is *zakochać się w kimś*.',
  'GOV:pairs': 'Finnish does it with cases: _vastata kysymykseen_ is *odpowiadać na pytanie*, _vastata lapsista_ *odpowiadać za dzieci*. For playing it has two verbs: _pelata jalkapalloa_ is *grać w piłkę*, _soittaa pianoa_ *grać na pianinie*.',

  'NUM:build': 'Finnish builds them in the same way: _kolmekymmentä_ is three tens, _kolmesataa_ three hundreds. Only the teens have another picture: _kolmetoista_ is three of the second ten, *trzynaście* three on top of ten.',
  'NUM:ord': '_toinen_ is *drugi*: both mean “second” and “the other”. In long numbers Finnish changes every part: _sadasviides_ is *sto piąty*.',
  'NUM:form': 'In Finnish the partitive starts at two and stays singular: _kaksi kissaa, viisi kissaa_. Polish waits until five, and then it is plural: *dwa koty, pięć kotów*.',
  'NUM:two': 'Finnish has a second “two” as well, _kahdet_, for things that exist only in the plural: _kahdet sakset_. Polish *dwoje* does that job with *drzwi* and *skrzypce*, but its real home is with children and couples: *dwoje dzieci*.',
  'NUM:verb': 'Finnish does this from two on: _kaksi lintua laulaa, viisi lintua laulaa_. In Polish it starts at five: *dwa ptaki śpiewają, pięć ptaków śpiewa*.',
  'NUM:hour': '_kuudelta_ is *o szóstej*, and half past looks ahead in both: _puoli kuusi_ is *wpół do szóstej*.',
  'NUM:date': '_toinen kesäkuuta_ is *drugi czerwca*, and _toisena kesäkuuta_ *drugiego czerwca*. Finnish has the month in the partitive, Polish in the genitive.',
  'NUM:case': 'Finnish numbers have cases too: _neljälle ihmiselle_ *czterem osobom*, _viidessä maassa_ *w pięciu krajach*. But there the noun stays singular.',
});

/* ── Verbs ── */

PL.finnish({
  'PRES:byc-miec': 'Finnish says _minulla on_ where Polish has a verb of its own, *mieć*. And Polish uses it for age as well: _olen 30-vuotias_ is *mam 30 lat*.',
  'PRES:am': 'As in Finnish the ending says who it is, so *ja* and *ty* can go: _luen, luet_ *czytam, czytasz*.',
  'PRES:uje': 'Finnish has verbs that swap a piece in the present too: _tarvita → tarvitsen_ is *potrzebować → potrzebuję*.',
  'PRES:modal': 'Finnish _minun täytyy mennä_ has no “I” in the verb, *muszę iść* has. The rest is alike: _haluan mennä_ *chcę iść*, _voin auttaa_ *mogę pomóc*.',
  'PRES:esz': 'Finnish verbs have two stems as well: _luen, luet_, but _lukee, lukevat_. In Polish the odd ones out are “I” and “they”: *biorę, biorą* against *bierzesz, bierze*.',
  'PRES:em': 'Finnish keeps apart what English mixes up: _osaan uida_ is *umiem pływać*, _voin uida_ *mogę pływać*; _tiedän_ is *wiem*, _tunnen_ *znam*.',
  'PRES:alt': 'Something like Finnish _lähden, lähtee_: one verb with two stems. In Finnish “he” and “they” go together, in Polish “I” and “they”.',
  'PAST:e-a': 'In Finnish, too, an _i_ in the ending changes the vowel before it: _annan → annoin_, *miał → mieli*.',
  'PAST:sg': 'The *-ł* is what _-nut_ is in Finnish _olen lukenut_: once a participle, and the *-em* behind it is what is left of *jeśm*, an older *jestem*. That is why it has gender, like an adjective.',
  'PAST:pl': 'The Finnish participle has a plural too: _olet lukenut, olette lukeneet_. Polish has two of them.',
  'PAST:no': 'This is the Finnish past passive: _tehdas myytiin_ *sprzedano fabrykę*, _avain löydettiin_ *znaleziono klucz*. Pronouns show that it is still an object: _hänet löydettiin_ *znaleziono go*.',
  'FUT:bede': 'Finnish has no future tense: _luen huomenna_. Polish has one, and a verb like *czytać* needs *będę* for it.',
  'FUT:pf': 'Finnish does this with the object: _luen kirjan_ looks ahead, _luen kirjaa_ is now. Polish does it with the verb: *przeczytam książkę, czytam książkę*.',
  'IMP:sg': 'In both you mostly just take the ending off: _kirjoitan → kirjoita!_ is *piszesz → pisz!*',
  'IMP:pl': '“Let’s” is one word in Finnish too: _Mennään!_ *Chodźmy!*',
  'COND:by': '*by* does what _-isi-_ does in Finnish: _haluaisin_ *chciałbym*, _voisitko?_ *mógłbyś?*, _jos minulla olisi aikaa_ *gdybym miał czas*.',
  'MOT:det': 'Finnish has two verbs for it as well: _menen kouluun_ is *idę do szkoły*, _käyn koulua_ *chodzę do szkoły*. Polish makes the difference for every way of moving.',
  'MOT:foot': 'Finnish _mennä_ leaves open how you get there. Polish makes you say whether you walk or ride.',
  'POL:pan': 'Finnish can do it too, if it wants to be very polite: _Mitä rouvalle saisi olla?_ is *Co dla pani?* In Polish it is the everyday way of speaking to a stranger.',
  'SIE:self': 'Finnish has an ending for this: _pestä, peseytyä_ *myć, myć się*; _pukea, pukeutua_ *ubierać, ubierać się*.',
  'SIE:feel': 'Finnish has such pairs too: _suututtaa, suuttua_ *zezłościć, zezłościć się*; _ilahduttaa, ilahtua_ *ucieszyć, ucieszyć się*; _pelästyttää, pelästyä_ *przestraszyć, przestraszyć się*.',
  'SIE:itself': 'This is Finnish _-utua, -ua_: _avata, avautua_ *otwierać, otwierać się*; _muuttaa, muuttua_ *zmieniać, zmieniać się*; _päättää, päättyä_ *kończyć, kończyć się*.',
  'SIE:each': 'Finnish says whose each time: _toisemme, toisenne, toisensa_. Polish has one *się*: _tunnemme toisemme_ is *znamy się*.',
  'SIE:one': 'Finnish has a form of its own for this: _täällä ei polteta_ *tu się nie pali*, _sanotaan_ *mówi się*, _miten tämä sanotaan puolaksi?_ *jak się to mówi po polsku?*',
  'LEM:verb': 'Finnish hides its infinitives too: _luen → lukea, annan → antaa_. *biorę → brać* is no stranger.',
});

/* ── Prefixes ── */

PL.finnish({
  'ASP:choice': 'Finnish shows it on the object: _luin kirjaa_ *czytałem książkę*, _luin kirjan_ *przeczytałem książkę*. Polish shows it on the verb, so it can make the difference also where Finnish has to leave it open: _en lukenut kirjaa_ is *nie czytałem książki* or *nie przeczytałem książki*.',
  'ASP:ipf': 'Finnish, too, makes a longer verb for doing it again and again: _heittää → heitellä_ is *rzucić → rzucać*. Polish uses that one also for what is going on right now.',
  'ASP:pf': 'Finnish has no partner verbs; the object does their work: _kirjoitan kirjettä_ *piszę list*, _kirjoitan kirjeen_ *napiszę list*.',
  'ASP:sie': 'Finnish needs a phrase where Polish has a prefix and *się*: _syödä kyllikseen_ *najeść się*, _nukkua tarpeeksi_ *wyspać się*, _purskahtaa itkuun_ *rozpłakać się*.',
  'TWIST:fill': 'Finnish does it with _itsensä_: _nauraa itsensä kipeäksi_, to laugh until it hurts, is *uśmiać się*. _Itsensä_ stands where *się* stands, and _-ksi_, what becomes of you, does the work of the prefix. Or else there is _kyllikseen_: _puhua kyllikseen_ *nagadać się*.',
  'TWIST:start': 'Twice Finnish has the very same pair, and one small _u_ makes it: _rakastaa, rakastua_ *kochać, zakochać się*, and _sairastaa, sairastua_ *chorować, rozchorować się*. And whoever is deep in a book has sunk into it: _uppoutua kirjaan_ *zaczytać się*.',
  'TWIST:mark': 'For *do-* Finnish has _päästä_ and _saada_: _päästä läpi_, to get through, is *dodzwonić się*, _saada hereille_, to get somebody awake, *dobudzić się*. Where Polish has one *prze-*, Finnish has two words: _yli-_ for too far, _ylikuumentua_ *przegrzać się*, and _väärin_ for wide of the mark, _kuulla väärin_ *przesłyszeć się*.',
  'TWIST:close': 'Finnish makes one word of it, and sometimes with the same picture: _elää_ is to live, _eläytyä rooliin_ *wżyć się w rolę*. _Syventyä_ and _liittyä_ go “into” something as well, with the case of _taloon_: *wczytać się w umowę, przyłączyć się do grupy*.',
  'TWIST:crowd': 'Finnish has one word for coming together, _kokoontua_, one for going apart, _hajaantua_, and _hajota_ for the chair that gives way. Polish takes whatever verb of moving there is and puts the direction in front: *zejść się, zjechać się, zlecieć się*.',
  'ROAD:go': 'Finnish mostly says the way once, with the case, _talosta_, _taloon_, or with a word after the noun, _tunnelin läpi_. When you say _juosta ulos talosta_, you say it twice, as Polish does: *wybiec z domu*. There it is the rule.',
  'ROAD:put': 'What you nail, tie or stick to something goes “into” it in Finnish as well: _naulata seinään_, _sitoa puuhun_. So where the Finnish word ends as _taloon_ does, Polish mostly has *do*: _kiinnittää kattoon_ *przymocować do sufitu*.',
  'ROAD:mind': 'Finnish keeps the picture too, in the case. _Tottua_, _kiintyä_, _sopeutua_ and _liittyä_ all go “into” something, _johtua_, _toipua_ and _erottaa_ come “out of” it. For the first kind Polish mostly has *do*, for the second *z* or *od*.',
  'PAIR:hand': 'Finnish has such pairs as well, and some show the same picture as in Polish: conclusions are pulled (_vetää johtopäätöksiä_), a vote is a voice that one gives away (_antaa äänensä_), and _ratkaista_, to solve, has the root of _ratketa_, to come apart at the seams. A contract is knotted (_solmia sopimus_), where Polish once shut it. But a decision is not made, as in _tehdä päätös_, nor a question presented, as in _esittää kysymys_.',
  'PAIR:hold': 'A dream is filled in Finnish too: _unelma täyttyy_. Whoever keeps their word just holds it (_pitää sanansa_), Polish adds how long. A speech is not held, as in _pitää puhe_. And for losing you have an ear already: a key is lost with _kadottaa_, *zgubić*, a job or your patience with _menettää_.',
  'PFX:w': 'Finnish has a word for this, _sisään_: _mennä sisään_ *wejść*, _tuoda sisään_ *wnieść*.',
  'PFX:wy': 'Finnish says _ulos_: _mennä ulos_ *wyjść*, _viedä ulos_ *wynieść*. For “to the end” it is _loppuun_: _juoda loppuun_ *wypić*.',
  'PFX:przy': 'Finnish has whole verbs for this: _tulla_ is *przyjść* and _tuoda_ *przynieść*, with _mennä_ and _viedä_ for the way there. So *przy-* is often the step from _mennä_ to _tulla_.',
  'PFX:od': 'Finnish has _pois_ for one half of this and _takaisin_ for the other: _mennä pois_ *odejść*, _antaa takaisin_ *oddać*, _soittaa takaisin_ *oddzwonić*.',
  'PFX:do': 'Finnish needs a word for each of these: _päästä perille_ *dojść*, _ostaa lisää_ *dokupić*, _lukea loppuun_ *doczytać*.',
  'PFX:prze': 'Finnish _yli_ is “across” and also “too much”: _mennä yli_ *przejść*, _yliarvioida_ *przecenić*. For “through” it is _läpi_, for “over again” _uudelleen_.',
  'PFX:z': '“Down” is _alas_ in Finnish, _mennä alas_ *zejść*, and “together” _kokoon_, _kerätä kokoon_ *zebrać*. “Done” is the Finnish object again: _tein sen_ *zrobiłem to*.',
  'PFX:za': 'What has just begun is often _-stua_ in Finnish: _sairastua_ *zachorować*, _rakastua_ *zakochać się*. And taking something there is _viedä_: *zanieść*.',
  'PFX:po': 'A while is an ending in Finnish: _lueskella_ *poczytać*, _istuskella_ *posiedzieć*.',
  'PFX:roz': 'Finnish needs a word for each of these: _lyödä rikki_ *rozbić*, _jakaa kaikille_ *rozdać*, _purkaa osiin_ *rozebrać*.',
  'PFX:pod': 'Finnish _allekirjoittaa_ is *podpisać* piece by piece: under-write.',
  'PFX:nad': 'Finnish _ylikirjoittaa_ is *nadpisać* piece by piece: over-write.',
  'PFX:o': 'Finnish has _ympäri_ for “around”: _purjehtia maailman ympäri_ *opłynąć świat*.',
  'PFX:na': '“Onto” is _päälle_ in Finnish: _panna päälle_ *nałożyć*. “One’s fill” is _kyllikseen_, as in *najeść się*.',
  'PFX:wz': 'It is Finnish _ylös_. And if *wschód*, the east, is where the sun goes up, _itä_ belongs to _itää_, to sprout.',
});

/* ── Word building ── */

PL.finnish({
  'NOM:vn': 'Finnish _-minen_ does exactly this: _lukeminen_ *czytanie*. What is read stands in the genitive in both: _kirjan lukeminen_ *czytanie książki*.',
  'NOM:zero': 'Finnish makes such short nouns too: _lähteä → lähtö_ is *odjechać → odjazd*, _tulla → tulo_ *przyjechać → przyjazd*.',
  'SFX:arz': 'The Finnish _-ri_ of _leipuri_ and _mylläri_ and the Polish *-arz* of *piekarz* and *młynarz* go back to the same Latin ending, *-arius*.',
  'SFX:nik': 'Finnish has it as a loan: the _-niekka_ of _runoniekka_, a poet, is the Slavic *-nik*.',
  'SFX:agent': 'This is Finnish _-ja_: _kuuntelija_ *słuchacz*, _myyjä_ *sprzedawca*, _opettaja_ *nauczyciel*. Polish has several endings for the one.',
  'SFX:fem': 'Finnish had _-tar_ for this, _laulajatar, opettajatar_, and has mostly given it up. The Polish *-ka* is alive: *nauczycielka* is the everyday word.',
  'SFX:inhab': 'Finnish has one word for both, _puolalainen_: *Polak*, the man, and *polski*, the adjective. And a woman is _puolalainen_ too: *Polka*.',
  'SFX:place': 'Finnish _-la_ and _-mo_ do this: _kahvila_ *kawiarnia*, _pesula_ *pralnia*, _uimala_ *pływalnia*, _leipomo_ *piekarnia*.',
  'SFX:isko': 'Where Polish has an ending, Finnish puts two words together: _lentokenttä_ *lotnisko*, _uimaranta_ *kąpielisko*.',
  'SFX:tool': 'Finnish has _-in_ for tools, and _-ri_: _tulostaa → tulostin_ *drukować → drukarka*, _ladata → laturi_ *ładować → ładowarka*.',
  'SFX:osc': 'It is Finnish _-us, -uus_: _nuoruus_ *młodość*, _vapaus_ *wolność*, _nopeus_ *szybkość*, _korkeus_ *wysokość*.',
  'SFX:stwo': 'Finnish _-kunta_ and _-us_ share this work: _kuningaskunta_ *królestwo*, _lapsuus_ *dzieciństwo*, _rikkaus_ *bogactwo*.',
  'SFX:ba': '_pyytää → pyyntö_ is *prosić → prośba*, _rukoilla → rukous_ *modlić się → modlitwa*.',
  'SFX:ina': 'Finnish says which animal it is, piece by piece: _sianliha_ *wieprzowina*, _naudanliha_ *wołowina*.',
  'SFX:owka': 'Finnish shortens in the same spirit: _olohuone → olkkari, roskalaatikko → roskis_. The Polish ones are less slangy, and some are the only word there is: *żarówka*.',
  'SFX:trait': 'Finnish has such words too: _laiskuri_ *leniuch*, _unikeko_ *śpioch*, _besserwisser_ *mądrala*.',
  'SFX:young': 'Finnish says _kissanpentu_, the young of a cat. Polish has endings for it: *kocię, kociątko, kociak*.',
  'DIM:m': 'Finnish _-nen_ once did this, as in _kirjanen, lapsonen_, but it is rare today. In Polish it is in every other sentence: *domek, chlebek, momencik*.',
  'DIM:fn': 'A little eye is a knitting stitch in both languages: _silmä → silmukka_ is *oko → oczko*.',
  'DIM:pet': 'Finnish names have such forms too: _Katariina → Kaisa, Kati; Johannes → Jussi, Juha_. In Polish nearly every name has them, and friends hardly use anything else.',
  'ADJ:owy': 'Where Finnish puts two nouns together, Polish makes the first one an adjective and mostly puts it behind: _appelsiinimehu_ *sok pomarańczowy*, _talvitakki_ *kurtka zimowa*.',
  'ADJ:ny': 'Often the first half of a Finnish compound: _maitotuote_ *produkt mleczny*, _käsijarru_ *hamulec ręczny*, _jalkapallo_ *piłka nożna*.',
  'ADJ:ski': 'Often a Finnish genitive: _suomen kieli_ *język fiński*, _kaupunginteatteri_ *teatr miejski*.',
  'ADJ:aty': 'Finnish has _-kas_ and _-inen_ for this: _parrakas_ *brodaty*, _siivekäs_ *skrzydlaty*, _hiekkainen_ *piaszczysty*, _sumuinen_ *mglisty*.',
  'ADJ:liwy': 'Finnish _-lias_ does it: _puhelias_ *gadatliwy*, _työteliäs_ *pracowity*. And _kärsiä → kärsivällinen_ is *cierpieć → cierpliwy* piece by piece: the patient one is the one who can suffer.',
  'ADJ:alny': 'What can be done is _-ttava_ or _-tava_ in Finnish: _syötävä_ *jadalny*, _kannettava_ *przenośny*, _siedettävä_ *znośny*.',
  'ADJ:neg': 'Finnish has both of these. *nie-* is _epä-_: _epämiellyttävä_ *nieprzyjemny*. *bez-* is _-ton_, only at the other end: _koditon_ *bezdomny*, _maksuton_ *bezpłatny*, _langaton_ *bezprzewodowy*.',
  'ADJ:comp': 'Two ways here as well: _vanhempi kuin sinä_ is *starszy niż ty*, and _sinua vanhempi_, with a case instead of _kuin_, *starszy od ciebie*.',
  'ADJ:dim': 'Finnish has _-hko_ for “somewhat”, _vihreähkö_ *zielonkawy*, _makeahko_ *słodkawy*, and _pikkuruinen_ for “tiny”: *malutki*.',
  'ADJ:animal': 'In Finnish the animal stands in the genitive: _koiran häntä_ *psi ogon*, _leijonanosa_ *lwia część*, _sudennälkä_ *wilczy apetyt*.',
  'ADV:o': 'This is Finnish _-sti_: _nopeasti_ *szybko*, _kauniisti_ *ładnie*. But for the weather Finnish has an adjective, _on kylmä_, and Polish the adverb: *jest zimno*.',
  'ADV:po': '_puolaksi_ is *po polsku*, and so is the plain object in _puhun puolaa_: *mówię po polsku*.',
  'ADV:comp': '_nopeasti, nopeammin_ is *szybko, szybciej*, and _mitä pikemmin, sitä parempi_ *im szybciej, tym lepiej*.',
  'VRB:eć': 'Finnish has several endings for becoming something: _punastua_ *czerwienieć*, _vanheta_ *starzeć się*, _laihtua_ *chudnąć*, _harmaantua_ *siwieć*.',
  'VRB:ić': 'Finnish does it with _-taa_ or _-ata_: _puhdas → puhdistaa_ *czysty → czyścić*, _kuiva → kuivata_ *suchy → suszyć*, _makea → makeuttaa_ *słodki → słodzić*. And _parempi → parantaa_ is *lepszy → ulepszyć*.',
  'VRB:ować': 'Finnish has _-oida_ for these words, _organisoida_ *organizować*, _analysoida_ *analizować*, and _-ata_ for the newest, _skannata_ *skanować*, _treenata_ *trenować*.',
  'VRB:once': 'Finnish _-ahtaa_ does this: _huutaa, huudahtaa_ *krzyczeć, krzyknąć*; _välkkyä, välähtää_ *błyskać, błysnąć*.',
  'VRB:often': 'Finnish comes close with verbs like _pelailla_ and _kirjoitella_: _pelailen joskus korttia_ is *grywam w karty*. And _käyn siellä usein_ is *bywam tam często*, but _kävin siellä eilen_, just once, *byłem tam wczoraj*. For *jadać* and *sypiać* it needs a word like _yleensä_.',
  'VRB:cause': 'Finnish has an ending for it: _upota, upottaa_ *tonąć, topić*; _riippua, ripustaa_ *wisieć, wieszać*. And both languages plant a tree by making it sit: _istua → istuttaa_, *siedzieć → sadzić*.',
  'PART:acy': 'This is Finnish _-va, -vä_: _nukkuva_ is *śpiący*, _lukeva_ *czytający*. When it brings more words along, Finnish puts it before the noun, Polish as a rule after it: _Krakovassa asuva ystävä_ *przyjaciel mieszkający w Krakowie*.',
  'PART:ny': 'This is Finnish _-ttu, -tu_: _suljettu_ *zamknięty*, _paistettu_ *smażony*, _keitetty_ *gotowany*.',
  'PART:ly': 'Finnish has _-nut_ for what has become something: _mädäntynyt omena_ *zgniłe jabłko*. And the *zeszły* in *zeszły rok*, last year, is _mennyt_: gone by.',
  'CMP:compound': 'Here Polish does for once what Finnish does all the time: _postinkantaja_ *listonosz*, _ruuvimeisseli_ *śrubokręt*, _korkkiruuvi_ *korkociąg*. Mostly it prefers an adjective: _talvitakki_ *kurtka zimowa*.',
  'CMP:calque': 'Finnish copied the same words: _maailmankatsomus_ *światopogląd*, _itsepalvelu_ *samoobsługa*, _pilvenpiirtäjä_ *drapacz chmur*.',
  'CMP:number': '_kaksivuotias_ is *dwuletni*, and _kertakäyttöinen_ *jednorazowy*.',
  'NPFX:time': '_ylihuomenna_ is *pojutrze*, _toissapäivänä_ *przedwczoraj*, and _aamupäivä, iltapäivä_ are *przedpołudnie, popołudnie*.',
  'NPFX:place': '_esikaupunki_ is *przedmieście* piece by piece, and _eteinen_, too, is what lies in front: *przedpokój*. _ulkomaat_ is *zagranica*.',
  'NPFX:degree': '_yhteistyö_ is *współpraca*, _vasta-aine_ *przeciwciało*, _ylipaino_ *nadwaga*.',
  'QW:that': 'In Finnish it is _m-_ that asks and _s-_ that answers: _milloin, silloin_ *kiedy, wtedy*. But for pointing it has a _t_ as well: _täällä, tuolla_ *tu, tam*.',
  'QW:some': 'Finnish has _jo-_, at the other end of the word: _kuka → joku_ *kto → ktoś*, _missä → jossakin_ *gdzie → gdzieś*. The case ending is inside in both: _jollekin_ *komuś*.',
  'QW:none': 'In Finnish, too, the verb has to say no: _kukaan ei tiedä_ *nikt nie wie*, _kukaan ei koskaan sano mitään_ *nikt nigdy nic nie mówi*.',
  'QW:any': 'Finnish adds a word: _kuka tahansa_ *ktokolwiek*, _mitä tahansa_ *cokolwiek*.',
  'QW:all': 'Finnish has one _kaikki_ where Polish has three: *wszystko* for things as a whole, *wszyscy* for people with a man among them, *wszystkie* for the rest. *każdy* is _jokainen_, and *co tydzień* _joka viikko_.',
  'INTL:cja': 'Finnish has _-tio, -sio, -ktio_: _traditio, visio, reaktio_ *tradycja, wizja, reakcja*.',
  'INTL:sound': 'Finnish does it too, in its own way: _sampoo_ *szampon*, _matsi_ *mecz*, _meili_ *mejl*.',
  'INTL:yczny': 'Finnish has plain _-inen_: _looginen, maaginen, traaginen_ *logiczny, magiczny, tragiczny*.',
  'INTL:alny': 'Finnish has _-aali_ and _-iivinen_: _normaali, passiivinen, aktiivinen_ *normalny, pasywny, aktywny*.',
  'INTL:ista': '_optimisti, optimismi_ is the same pair: *optymista, optymizm*.',
  'INTL:yka': '_logiikka_ is *logika*, _biologi_ *biolog*, and _fysiikka, fyysikko_ *fizyka, fizyk*.',
  'INTL:yjny': 'Finnish puts the two nouns together: _televisio-ohjelma_ *program telewizyjny*.',
  'INTL:false': {
    x: 'Finnish has traps of its own. These look the same:',
    head: ['', 'in Polish', 'in Finnish'],
    rows: [
      ['matka', 'mother', 'journey'], ['lato', 'summer', 'hay barn'], ['kapusta', 'cabbage', 'ladle'], ['osa', 'wasp', 'part'], ['sala', 'hall, ward', 'secret'],
      ['pora', 'time, season', 'drill'], ['kura', 'hen', 'mud'], ['kasa', 'till, checkout', 'heap'], ['lupa', 'magnifying glass', 'permission'], ['rata', 'instalment', 'track'],
      ['on', 'he', 'is'], ['tuli', 'hugs (he or she)', 'fire'], ['ale', 'but', 'a sale'], ['ja', 'I', 'and'],
    ],
  },
  'STORY:calendar': 'Finnish months have stories too: _heinäkuu_ is for the hay, _elokuu_ for the harvest, _lokakuu_ for the mud. And _keskiviikko_ is *środa*: the middle of the week, in both.',
  'STORY:borrowed': 'Finnish did the same with Swedish: _penkki, lasi_ and _tuoli_ have long looked Finnish. It has old Slavic loans too: _ikkuna, lusikka_ and _tavara_ are *okno, łyżka* and *towar*.',
  'ROOT:base': 'A Finnish ear is used to this: _vesi, veden, vetinen_ is one word in three coats, like *ręka, rąk, rączka*.',
});

/* ── Sentences ── */

PL.finnish({
  'SEN:and': '_mutta_ and _vaan_ are two words in Polish as well: _ei koira vaan susi_ is *nie pies, tylko wilk*. But _ja_ has two to choose from: *i* adds, *a* sets apart.',
  'SEN:trzeba': 'Finnish leaves the person out in the same way: _pitää ostaa maitoa_ *trzeba kupić mleko*, _täällä ei saa polttaa_ *tu nie wolno palić*, _ei tarvitse maksaa_ *nie trzeba płacić*, _kannattaa yrittää_ *warto spróbować*, _täältä näkee meren_ *stąd widać morze*.',
  'SEN:order': 'Finnish plays the same game: _Marek söi kakun_ is *Marek zjadł tort*, _kakun söi Marek_ *tort zjadł Marek*. What is new comes last in both.',
  'SEN:ktory': '_joka_ looks both ways too. The noun before it gives the number, its own half of the sentence the case: _mies, jonka tunnen_ *mężczyzna, którego znam*, _talo, jossa asun_ *dom, w którym mieszkam*. Polish wants the gender as well.',
  'SEN:the': 'Finnish has no articles either, and it gets by in the same way: _pöydällä on kirja_ *na stole leży książka*, _kirja on pöydällä_ *książka leży na stole*.',
  'SEN:zeby': 'The same switch as in Finnish: _haluan tulla_ *chcę przyjść*, but _haluan, että tulet_ *chcę, żebyś przyszedł*. And _ettet_ in _ettet unohda_ carries the person on the joining word, just like *żebyś nie zapomniał*.',
  'SEN:swoj': '_Hän rakastaa vaimoaan_ is his own wife, *kocha swoją żonę*, and _hän rakastaa hänen vaimoaan_ another man’s, *kocha jego żonę*. But *swój* goes with every person: _rakastan työtäni_ *kocham swoją pracę*.',
  'SEN:said': 'Finnish keeps the tense too: _hän sanoi, että hän on sairas_ is *powiedział, że jest chory*.',
  'SEN:to-ze': 'Finnish has a word that keeps the place as well, _se_: _kerro siitä, mitä näit_ *opowiedz o tym, co widziałeś*, _kaikki riippuu siitä, ehdimmekö_ *wszystko zależy od tego, czy zdążymy*.',
  'SEN:than': 'Two ways here too: _vanhempi kuin veli_ *starszy niż brat*, and with nothing but a case _veljeään vanhempi_ *starszy od brata*. _mitä … sitä_ is *im … tym*, and _mahdollisimman pian_ *jak najszybciej*.',
  'SEN:when': 'Here the two part ways. Finnish has the present, _kun palaan, soitan_, Polish the future in both halves: *kiedy wrócę, zadzwonię*.',
  'SEN:niech': 'Finnish has _-koon, -köön_ for it: _odottakoon_ *niech poczeka*, _eläköön!_ *niech żyje!* There it sounds solemn or curt. *niech* is quite ordinary, and with *pan* or *pani* it is polite.',
  'SEN:pairs': '_ei … eikä_, _joko … tai_ and _sekä … että_: _minulla ei ole aikaa eikä rahaa_ *nie mam ani czasu, ani pieniędzy*, _joko tänään tai huomenna_ *albo dzisiaj, albo jutro*.',
  'SEN:gdyby': '_-isi-_ stands in both halves, just as *by* does: _jos olisin tiennyt, en olisi tullut_ *gdybym wiedział, nie przyszedłbym*. Only that this *by* leaves the first verb and joins the “if”.',
  'SEN:passive': '_kauppa suljettiin_ tells what happened: *sklep został zamknięty*. _kauppa on suljettu_ tells how things are: *sklep jest zamknięty*. Who did it stands in front in Finnish, _lapsen maalaama kuva_, and after *przez* in Polish: *obraz namalowany przez dziecko*.',
  'SEN:vn': '_-minen_ does this in Finnish: _kirjan lukemisen jälkeen_ is *po przeczytaniu książki*, with the book in the genitive both times. _ennen lähtöä_ is *przed wyjściem*.',
  'SEN:ac': '_lukiessaan_ is *czytając*, and _odottamatta_ *nie czekając*. Finnish can put somebody else there, _Marekin lukiessa_. Polish can’t: both things are done by the same person.',
});

/* ── Small words ── */

PL.finnish({
  'SW:greet': '*Cześć* is used like _moi_, for hello and for goodbye. *Do widzenia* is _näkemiin_ piece by piece: until we see each other.',
  'SW:polite': 'Finnish has no word for “please”, and Polish has one for nearly everything: with something in your hand, *Proszę* is _ole hyvä_.',
  'SW:yes': 'As an answer *No* is _joo_, never the English “no”. At the start of a sentence it is Finnish _no_: *No nie wiem* is _No en tiedä_.',
  'SW:no': '*Chyba nie* is _ei kai_, *raczej nie* _tuskin_.',
  'SW:react': '*Szkoda!* is _Harmi!_, and *Trudno* _Minkäs teet_.',
  'SW:particles': 'Some of these are easier from Finnish than from English: *przecież* is _-han_ (_sinähän tiedät_ *przecież wiesz*), *właśnie* _juuri_, *chyba* _kai_, *nawet* _jopa_, *tylko* _vain_, *podobno* _kuulemma_.',
  'SW:when': 'Finnish divides time the same way: *już* _jo_, *jeszcze* _vielä_, *dopiero* _vasta_, *zaraz* _kohta_, *od razu* _heti_, *wreszcie* _vihdoin_. So _vasta huomenna_ is *dopiero jutro*, and _ei vielä_ *jeszcze nie*.',
  'SW:link': '*czyli* is _eli_, *więc* _joten_, *jednak* _kuitenkin_, *żeby* _jotta_.',
  'SW:ask': '*Co słychać?* is _Mitä kuuluu?_ word for word: what is to be heard? And *O co chodzi?* is _Mistä on kyse?_',
  'SW:wish': 'Finnish has the partitive here and Polish the genitive, both with “I wish” left out: _Hyvää ruokahalua!_ *Smacznego!*, _Hyvää matkaa!_ *Szczęśliwej podróży!*',
  'SW:shop': '*Na miejscu czy na wynos?* is _Tähän vai mukaan?_',
  'SW:casual': '*fajny* is _kiva_, the everyday word for anything you like.',
  'SW:phone': '*Do usłyszenia!* is _Kuulemiin!_ piece by piece.',
  'SW:feel': '*Nie chce mi się* is _ei huvita_, *Wszystko mi jedno* _ihan sama_, *Brakuje mi ciebie* _minulla on sinua ikävä_.',
  'SIGN:order': 'A Finnish door speaks to you: _Työnnä_, _Vedä_. A Polish one has the dictionary form of the verb: *Pchać*, *Ciągnąć*. And *Nie dotykać* is _Ei saa koskea_ without the _saa_.',
  'SIGN:ban': '_Tupakointi kielletty_ and *Palenie wzbronione* are built alike. The ban itself goes the other way round: in _pysäköintikielto_ it comes last, in *zakaz parkowania* first. And _Asiattomilta pääsy kielletty_ takes the entry away from people, while *Nieupoważnionym wstęp wzbroniony* says to whom it is denied.',
  'SIGN:way': 'Where Polish has a short prefix, Finnish has a whole word: _sisäänajo_ is *wjazd*, _ulosajo_ *wyjazd*, _läpiajo_ *przejazd*. The *-jazd* is the _ajo_ in all of them.',
  'SIGN:door': '_Vapaa_ and _Varattu_ are *Wolne* and *Zajęte*, and _Vasta maalattu_ is *Świeżo malowane*. *Nieczynne* does for two: a lift is _epäkunnossa_, a shop _suljettu_.',
  'SIGN:please': 'The *się* of these notices does what the passive does in Finnish: *uprasza się* is _pyydetään_, *zabrania się* _kielletään_, *nie uwzględnia się* _ei oteta huomioon_.',
});

/* ── Words the two languages share ──

   The rows are those of PL.nest, with one more thing: fi, the Finnish relative.
   It is the clue under the gap, and the answer of a card of its own. These words
   belong to no family: a nest with `only` is nothing but its cards.             */

PL.affixes({ 'STORY:finnish': '(noun)' });

PL.rules('building', 'STORY', {
  'STORY:finnish': { o: 25.3, f: 2, only: 'finnish', t: 'Old acquaintances: words that Finnish has too', wants: 'the relative of the Finnish word',
    x: 'Finnish and Polish are not related, but the two have had neighbours in common for a very long time. Many words Finnish took from the Slavs and made its own: one consonant at the beginning, no *b, d* or *g*, one _s_ for *s, sz, cz* and *ż*, often an _a_ for *o*, and a vowel at the end. That is how *sierp* (sickle) became _sirppi_ and *poganin* (heathen) _pakana_. Others both have from the Germanic peoples, like *pieniądz* and _penninki_ (later _penni_), or *mosiądz* (brass) and _messinki_: that *-ądz* is an old Germanic *-ing*. And a few are older still: there a Finnish _h_ often stands where Polish has *s, ś* or *z*, as in *tysiąc* and _tuhat_.' },
});

PL.nest({
  id: 'finnish', root: 'okno · ikkuna', gloss: 'words that Finnish has too', kind: 'pattern', only: 'finnish', pos: 'noun', others: 'Others that Finnish has too',
  intro: 'Some went from the Slavs to the Finns, some came to both from a third people. The oldest Polish inherited, and Finnish has them from the Balts or other early neighbours. The meanings have often moved apart since.',
  roots: { okn: 'window', łyż: 'spoon', pieróg: 'dumpling', targ: 'market', towar: 'goods', miar: 'measure', czyst: 'clean', żal: 'pity', bób: 'bean', kraj: 'land', wieśc: 'news', swobod: 'freedom', topór: 'axe', kisiel: 'kissel', win: 'wine', ław: 'bench', miejsc: 'place', towarz: 'goods', rozbój: 'robbery', san: 'sleigh', płót: 'linen', dłut: 'chisel', chlew: 'pigsty', wrzecion: 'spindle', bogat: 'rich', bud: 'booth', ogór: 'cucumber', sędzi: 'judge', chrzest: 'baptism', piec: 'stove',
    chleb: 'bread', ksiądz: 'priest', kup: 'buy', kocioł: 'cauldron', lek: 'medicine', śledź: 'herring', miecz: 'sword', cebul: 'onion', cerkiew: 'church', rynek: 'market', szpital: 'hospital', wart: 'worth',
    sian: 'hay', łosoś: 'salmon', siemi: 'seed', prosi: 'piglet', miód: 'honey', ząb: 'tooth', morz: 'sea', siostr: 'sister', gęś: 'goose', ziarn: 'grain', drzew: 'tree', wierzb: 'willow', cór: 'daughter', sto: 'hundred', złot: 'gold' },
  m: [
    // Finnish took them from the Slavs
    ['okno', 'okn|-o', 'window', 'STORY:finnish', null, { fi: 'ikkuna', n: 'The old Slavic word had a short *ŭ* in the middle, *okŭno*. Polish has lost it, Finnish has kept it.', ex: [['Zamknij {okno}, zimno mi.', 'Close the window, I’m cold.']] }],
    ['łyżka', 'łyż|-ka', 'spoon', 'STORY:finnish', null, { fi: 'lusikka', n: 'The old Slavic word was *lŭžĭka*, with a vowel after every consonant, the way Finnish likes it.', ex: [['Poproszę {łyżkę} do zupy.', 'A spoon for the soup, please.']] }],
    ['pieróg', 'pieróg', 'dumpling, filled pastry', 'STORY:finnish', null, { g: 'm3', fi: 'piirakka', n: 'A dumpling in Poland, a pie in Finland and in Russia, where the Finnish one comes from.', ex: [['Na Wigilię babcia lepi {pierogi} z kapustą.', 'For Christmas Eve Grandma makes pierogi with cabbage.']] }],
    ['targ', 'targ', 'market', 'STORY:finnish', null, { g: 'm3', fi: 'Turku', n: 'The city of _Turku_ is simply “the market place”. _tori_ is the same word once more, by way of Swedish *torg*, and _maailman turuilla ja toreilla_ has the two side by side.', ex: [['W soboty chodzimy na {targ|rynek|bazar}.', 'On Saturdays we go to the market.']] }],
    ['towar', 'towar', 'goods', 'STORY:finnish', null, { g: 'm3', fi: 'tavara', n: 'It came to the Slavs with trade, from the Turkic peoples of the steppe. With them it meant property, and cattle above all.', ex: [['Sklep dostał nowy {towar}.', 'The shop has got new goods in.']] }],
    ['miara', 'miar|-a', 'measure', 'STORY:finnish', null, { fi: 'määrä', n: 'In Finnish it says how much, in Polish how big.', ex: [['Krawiec wziął ze mnie {miarę}.', 'The tailor took my measurements.']] }],
    ['czysty', 'czyst|-y', 'clean', 'STORY:finnish', null, { pos: 'adj', fi: 'siisti', n: 'Clean in Polish, tidy in Finnish.', ex: [['Weź {czysty} talerz.', 'Take a clean plate.']] }],
    ['żal', 'żal', 'regret, grief; pity', 'STORY:finnish', null, { g: 'm3', fi: 'sääli', ex: [['{Żal|Szkoda} mi tego psa.', 'I feel sorry for that dog.']] }],
    ['bób', 'bób', 'broad beans', 'STORY:finnish', null, { g: 'm3', fi: 'papu', n: 'Finnish had no *b*, so each of the two became a _p_.', ex: [['Latem jemy młody {bób}.', 'In summer we eat fresh broad beans.']] }],
    ['kraj', 'kraj', 'country', 'STORY:finnish', null, { g: 'm3', fi: 'raja', n: 'At first *kraj* was an edge, and later the land inside it. Finnish has kept the edge: _raja_ is a border.', ex: [['W ilu {krajach} byłaś?', 'How many countries have you been to? (to a woman)']] }],
    ['wieść²', 'wieść', 'a piece of news, tidings', 'STORY:finnish', null, { fi: 'viesti', n: 'From the root of *wiedzieć*, to know: it is what lets you know. Mostly in the plural, *dobre wieści*, and a little bookish: the everyday word is *wiadomość*.', ex: [['Mam dobre {wieści|wiadomości|nowiny}.', 'I have good news.']] }],
    ['swobodny', 'swobod|-ny', 'free, relaxed', 'STORY:finnish', null, { pos: 'adj', gl: ['freedom', '(adjective)'], fi: 'vapaa', n: 'Of the two consonants at the beginning Finnish kept only the second. *swobodny* is said of manners and movements; a free country or a free evening is *wolny*.', ex: [['To była {swobodna|luźna} rozmowa.', 'It was a relaxed conversation.']] }],
    ['topór', 'topór', 'axe', 'STORY:finnish', null, { g: 'm3', fi: 'tappara', n: '_tappara_ is a battle-axe, and an ice hockey team from Tampere.', ex: [['Kat trzymał w ręku {topór}.', 'The executioner was holding an axe.']] }],
    ['kisiel', 'kisiel', 'kissel, a fruit jelly', 'STORY:finnish', null, { g: 'm3', fi: 'kiisseli', n: 'From the root of *kisnąć*, to turn sour: the first ones were made of fermented oats.', ex: [['Na deser jest {kisiel} żurawinowy.', 'There’s cranberry kissel for dessert.']] }],
    ['ławka', 'ław|-ka', 'bench', 'STORY:finnish', null, { fi: 'lafka', n: 'In Russian the trader’s bench became his shop, and that is how Finnish got to know it.', ex: [['Dziadek siedzi na {ławce} przed domem.', 'Grandpa is sitting on the bench in front of the house.']] }],
    ['miejsce', 'miejsc|-e', 'place, seat', 'STORY:finnish', null, { fi: 'mesta', like: 'Finnish slang _mesta_', n: 'The slang of Helsinki has it from Russian *mesto*.', ex: [['Czy to {miejsce} jest wolne?', 'Is this seat free?']] }],
    ['towarzysz', 'towarz|-ysz', 'companion; comrade', 'STORY:finnish', null, { g: 'm1', fi: 'toveri', n: 'It began with *towar*, goods: these were people who travelled and traded together.', ex: [['Pies to wierny {towarzysz|przyjaciel}.', 'A dog is a faithful companion.']] }],
    ['rozbój', 'rozbój', 'robbery', 'STORY:finnish', null, { g: 'm3', fi: 'rosvo', n: '_rosvo_ is the robber, *rozbój* is what he does.', ex: [['Dostał pięć lat za {rozbój}.', 'He got five years for robbery.']] }],
    ['sanie', 'san|-ie', 'sleigh', 'STORY:finnish', null, { fi: 'saani', ex: [['Dwa konie ciągnęły {sanie}.', 'Two horses were pulling a sleigh.']] }],
    ['płótno', 'płót|-no', 'linen, canvas', 'STORY:finnish', null, { fi: 'palttina', n: 'Finnish shows how the word began, with *polt-*. In Polish the vowel and the *l* have changed places since.', ex: [['Ta torba jest z {płótna}.', 'This bag is made of canvas.']] }],
    ['dłuto', 'dłut|-o', 'chisel', 'STORY:finnish', null, { fi: 'taltta', n: 'The old word began with *dolt-*. Finnish still has the vowel before the _l_; in Polish the two have changed places.', ex: [['Rzeźbiarz wziął młotek i {dłuto}.', 'The sculptor took a hammer and a chisel.']] }],
    ['chlew', 'chlew', 'pigsty', 'STORY:finnish', null, { g: 'm3', fi: 'läävä', n: 'For cows in Finnish, for pigs in Polish, and for an untidy room in both.', ex: [['Świnie są w {chlewie}.', 'The pigs are in the sty.']] }],
    ['wrzeciono', 'wrzecion|-o', 'spindle', 'STORY:finnish', null, { fi: 'värttinä', n: 'It is what turns. The root was *vert-*, as in Latin *vertere*, to turn. Finnish has kept that order of sounds; in Polish the vowel and the *r* have changed places.', ex: [['Królewna ukłuła się {wrzecionem}.', 'The princess pricked herself on a spindle.']] }],
    ['bogaty', 'bogat|-y', 'rich', 'STORY:finnish', null, { pos: 'adj', fi: 'pohatta', n: '_pohatta_ is a tycoon. Most linguists connect the word with *bóg*, god: the one who hands out the good things.', ex: [['Mój wujek jest {bogaty|zamożny}.', 'My uncle is rich.']] }],
    ['budka', 'bud|-ka', 'booth, kiosk', 'STORY:finnish', null, { fi: 'putka', n: 'The Russians had the word from Poland. With them the *budka* was also the guard’s, and in Finland it became the cell at the police station.', ex: [['Zadzwoniłem z {budki} telefonicznej.', 'I called from a phone box. (a man)']] }],
    ['ogórek', 'ogór|-ek', 'cucumber', 'STORY:finnish', null, { g: 'm3', fi: 'kurkku', n: 'It went from hand to hand: the Slavs have it from the Greeks, the Germans from the Poles (*Gurke*), the Swedes from the Germans and the Finns from the Swedes.', ex: [['Pokrój {ogórek|ogórka} w plasterki.', 'Slice the cucumber.']] }],
    ['sędzia', 'sędzi|-a', 'judge; referee', 'STORY:finnish', null, { g: 'm1', fi: 'suntio', n: 'A *sędzia* judges in court and on the football pitch, a _suntio_ looks after the church. The _n_ shows how old the loan is: Russian has long lost it (*sud’ja*), Polish still has it in the *ę*.', ex: [['{Sędzia} pokazał mu czerwoną kartkę.', 'The referee showed him a red card.']] }],
    ['chrzest', 'chrzest', 'baptism, christening', 'STORY:finnish', null, { g: 'm3', fi: 'risti', n: '_risti_ is the cross, *chrzest* the christening, and the party after it has its name from the word in both: *chrzciny* and _ristiäiset_. It all began with the name of Christ.', ex: [['Zaprosili nas na {chrzest|chrzciny} córki.', 'They’ve invited us to their daughter’s christening.']] }],
    ['piec²', 'piec', 'stove, furnace', 'STORY:finnish', null, { g: 'm3', fi: 'pätsi', n: 'In Finnish mostly the heat is left: _kuuma kuin pätsi_. In Polish a *piec* is an ordinary stove, and the verb *piec* is to bake.', ex: [['W rogu stoi stary {piec}.', 'There’s an old stove in the corner.']] }],

    // Both have them from the Germanic peoples, or from Latin through them
    ['wino', 'win|-o', 'wine', 'STORY:finnish', null, { fi: 'viina', n: 'Both go back to Latin *vinum*, the Finnish word by way of the Germanic peoples. In the old Finnish Bible _viina_ is still wine; later it got stronger, and for wine Finnish borrowed once more, _viini_, from Swedish.', ex: [['Do sera pasuje czerwone {wino}.', 'Red wine goes well with cheese.']] }],
    ['chleb', 'chleb', 'bread', 'STORY:finnish', null, { g: 'm3', fi: 'leipä', n: 'Both come from an old Germanic word, which in English is *loaf* today.', ex: [['Świeży {chleb} pachnie w całym domu.', 'The whole house smells of fresh bread.']] }],
    ['ksiądz', 'ksiądz', 'priest', 'STORY:finnish', null, { g: 'm1', fi: 'kuningas', n: 'Both come from an old Germanic word for a king, *kuningaz*, and *-ądz* is its *-ing*. Finnish has hardly touched the word. In Polish it was a prince first and then a priest; a prince is *książę* now.', ex: [['Nasz {ksiądz} ładnie śpiewa.', 'Our priest sings well.']] }],
    ['kupić', 'kup|-ić', 'to buy (pf.)', 'STORY:finnish', null, { pos: 'verb', fi: 'kauppa', n: '_kauppa_ is a shop, and trade. Both come from an old Germanic word, German *kaufen*, and behind that one is Latin *caupo*, an innkeeper.', ex: [['Gdzie mogę {kupić} bilet?', 'Where can I buy a ticket?']] }],
    ['kocioł', 'kocioł', 'cauldron, boiler', 'STORY:finnish', null, { g: 'm3', fi: 'kattila', n: 'Both come from an old Germanic word, English *kettle*, and that one from Latin *catillus*, a small bowl.', ex: [['Czarownica mieszała w {kotle}.', 'The witch was stirring her cauldron.']] }],
    ['lekarz', 'lek|-arz', 'doctor', 'STORY:finnish', null, { g: 'm1', gl: ['medicine', 'one who works with'], fi: 'lääkäri', n: 'The Slavs made it from *lek*, a medicine; Finnish took it whole from Swedish *läkare*. Behind both is, most linguists think, an old Germanic word for a healer, in English *leech*.', ex: [['Muszę iść do {lekarza}.', 'I have to go to the doctor.']] }],
    ['śledź', 'śledź', 'herring', 'STORY:finnish', null, { g: 'm2', fi: 'silli', n: 'The same Nordic word twice: the Slavs took it when it still ended in *-ld*, the Finns later from Swedish *sill*.', ex: [['Na Wigilię jemy {śledzie|śledzia}.', 'On Christmas Eve we eat herring.']] }],
    ['miecz', 'miecz', 'sword', 'STORY:finnish', null, { g: 'm3', fi: 'miekka', n: 'Finnish has it from the Germanic peoples; the Goths said *mēkeis*. The Slavic word is probably connected with it, but nobody knows quite how.', ex: [['Rycerz wyciągnął {miecz}.', 'The knight drew his sword.']] }],
    ['cebula', 'cebul|-a', 'onion', 'STORY:finnish', null, { fi: 'sipuli', n: 'Latin *cepulla*, a small onion, came to both by way of German.', ex: [['Pokrój {cebulę} w kostkę.', 'Dice the onion.']] }],
    ['cerkiew', 'cerkiew', 'Orthodox church', 'STORY:finnish', null, { fi: 'kirkko', n: 'Both go back to Greek *kyriakón*, the Lord’s house, as English *church* does. A Catholic church is *kościół*.', ex: [['W tej {cerkwi} są piękne ikony.', 'There are beautiful icons in this Orthodox church.']] }],
    ['rynek', 'rynek', 'market square; market', 'STORY:finnish', null, { g: 'm3', fi: 'rengas', n: 'At first it was a ring: Polish has it from German *Ring*. Finnish has the word twice, _rengas_ from the old Germanic peoples and _rinki_ from Swedish.', ex: [['Spotkajmy się na {rynku}, pod pomnikiem.', 'Let’s meet in the market square, by the monument.']] }],
    ['szpital', 'szpital', 'hospital', 'STORY:finnish', null, { g: 'm3', fi: 'spitaali', n: 'Both go back to Latin *hospitale*. The old hospitals of the North were above all for lepers, and so the house gave the illness its name: _spitaali_ is leprosy.', ex: [['Babcia leży w {szpitalu}.', 'Grandma is in hospital.']] }],
    ['warto', 'wart|-o', 'it is worth (doing)', 'STORY:finnish', null, { pos: 'adv', gl: ['worth', '(as an adverb)'], fi: 'väärti', n: 'Polish has it from German *wert*, Finnish from Swedish *värd*: *nie warto* is _ei ole vaivan väärti_. English *worth* belongs here too.', ex: [['{Warto} poczekać.', 'It’s worth waiting.']] }],

    // Older than that: Finnish has them from the Balts or other Indo-European neighbours, Polish has inherited them
    ['siano', 'sian|-o', 'hay', 'STORY:finnish', null, { fi: 'heinä', n: 'Finnish has it from the Balts. Their *š* has become _h_; in Polish it is *s* or *ś*.', ex: [['Konie jedzą {siano}.', 'The horses are eating hay.']] }],
    ['łosoś', 'łosoś', 'salmon', 'STORY:finnish', null, { g: 'm2', fi: 'lohi', n: 'Finnish _h_ for Polish *s* again. German *Lachs* is the same fish.', ex: [['Na kolację jest {łosoś} z ryżem.', 'There’s salmon with rice for supper.']] }],
    ['siemię', 'siemi|-ę', 'seed (flax, hemp)', 'STORY:finnish', null, { fi: 'siemen', n: 'Latin *semen* is the same word. In *siemienia* the *n* comes out in Polish as well.', ex: [['Dodaj do chleba łyżkę {siemienia} lnianego.', 'Add a spoonful of linseed to the bread.']] }],
    ['prosię', 'prosi|-ę', 'piglet', 'STORY:finnish', null, { fi: 'porsas', n: 'Latin *porcus* belongs here too, and with it English *pork*. In Polish the vowel and the *r* have changed places.', ex: [['Locha ma dziesięć {prosiąt|prosiaków|prosiaczków}.', 'The sow has ten piglets.']] }],
    ['miód', 'miód', 'honey; mead', 'STORY:finnish', null, { g: 'm3', fi: 'mesi', n: '_mesi_ is mostly nectar now, but the bear is still _mesikämmen_, honey-paw. English *mead* is the same word.', ex: [['Herbata z {miodem} jest dobra na gardło.', 'Tea with honey is good for the throat.']] }],
    ['ząb', 'ząb', 'tooth', 'STORY:finnish', null, { g: 'm3', fi: 'hammas', n: 'English *comb* is the same word, a row of teeth. So is Finnish _kampa_, which came later from the Scandinavians.', ex: [['Boli mnie {ząb}.', 'I have toothache.']] }],
    ['morze', 'morz|-e', 'sea', 'STORY:finnish', null, { fi: 'meri', n: 'Latin *mare* belongs here too.', ex: [['Latem jeździmy nad {morze}.', 'In summer we go to the seaside.']] }],
    ['siostra', 'siostr|-a', 'sister', 'STORY:finnish', null, { fi: 'sisar', n: 'English *sister* is the same word. Finnish has it from the Balts.', ex: [['Moja {siostra} mieszka w Krakowie.', 'My sister lives in Kraków.']] }],
    ['gęś', 'gęś', 'goose', 'STORY:finnish', null, { fi: 'hanhi', n: 'German *Gans* and English *goose* belong here too.', ex: [['Jesienią {gęsi} odlatują na południe.', 'In autumn the geese fly south.']] }],
    ['ziarno', 'ziarn|-o', 'grain', 'STORY:finnish', null, { fi: 'herne', n: '_herne_ is a pea. English *corn* and *grain* are the same word twice more.', ex: [['Kury dziobią {ziarno|ziarna}.', 'The hens are pecking at the grain.']] }],
    ['drzewo', 'drzew|-o', 'tree; wood', 'STORY:finnish', null, { fi: 'terva', n: '_terva_ is tar, and tar is made from trees. English *tree* and *tar* are just such a pair.', ex: [['Kot siedzi na {drzewie}.', 'The cat is sitting in the tree.']] }],
    ['wierzba', 'wierzb|-a', 'willow', 'STORY:finnish', null, { fi: 'virpi', n: '_virpi_ is a twig, *wierzba* the willow. On Palm Sunday Finnish children go round with willow twigs and _virpovat_; the Polish *palma* is made of them too.', ex: [['Nad rzeką rośnie stara {wierzba}.', 'An old willow grows by the river.']] }],
    ['córka', 'cór|-ka', 'daughter', 'STORY:finnish', null, { fi: 'tytär', n: 'Hard to see, but the same word, like English *daughter*. Finnish has it from the Balts (Lithuanian *duktė*), and the *c* of *córka* is all that is left of the old *dukt-*.', ex: [['Ich {córka} studiuje medycynę.', 'Their daughter is studying medicine.']] }],
    ['sto', 'sto', 'hundred', 'STORY:finnish', null, { pos: 'adj', fi: 'sata', n: 'The same number in both, and in Latin *centum* and English *hundred* too. Finnish has it from Indo-Iranian neighbours, thousands of years ago.', ex: [['Ten dom ma ponad {sto} lat.', 'This house is over a hundred years old.']] }],
    ['złoto', 'złot|-o', 'gold', 'STORY:finnish', null, { fi: 'kulta', n: 'Finnish has it from the Germanic peoples, English *gold*; Polish inherited it. The Polish currency, the *złoty*, is simply the golden one.', ex: [['Nie wszystko {złoto}, co się świeci.', 'All that glitters is not gold.']] }],
  ],
});

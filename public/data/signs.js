/* ═══════════════════════════════════════════════════════════════
   data/signs.js — Small words: on signs and doors (napisy i tabliczki)

   What a stranger reads first in Poland. A sign drops whatever can be
   dropped, and what is left is a handful of patterns:
     SIGN:order    Nie dotykać          an infinitive as an order
     SIGN:ban      Zakaz wstępu         a ban and its genitive; wzbroniony
     SIGN:way      Wjazd, objazd        the prefix shows the way
     SIGN:door     Nieczynne            neuter adjectives, participles
     SIGN:please   Uprasza się o ciszę  się, and nouns made from verbs

   Same formats as smallwords.js. A choice whose wrong answers bring a
   comment along ([sign, what it says]) shows it when one is picked.
   ═══════════════════════════════════════════════════════════════ */

PL.groups('small', [
  { id: 'SIGN', t: 'On signs and doors', pl: 'napisy i tabliczki', intro: 'A sign has room for three words, so it drops everything it can: who is speaking, to whom, often the verb. What is left is word building and a few patterns, and they cover nearly every sign you will meet.' },
]);

PL.rules('small', 'SIGN', {
  'SIGN:order': { o: 20, f: 2, t: '*Nie dotykać*: an infinitive as an order',
    x: 'A sign speaks to nobody in particular, so it gives its orders in the infinitive: *Pchać* (push), *Nie dotykać* (do not touch). With *nie* it is the imperfective, however short the act: *Nie parkować*. Without *nie*, what is to be done once is perfective (*Zapiąć pasy*), and what always holds, or is done by everybody who comes by, is mostly imperfective (*Przechowywać w lodówce*, *Pchać*). Said to a person the bare infinitive is a bark; there it is *Proszę nie dotykać*.' },
  'SIGN:ban': { o: 21, f: 2, wants: 'the noun made from the verb', t: '*Zakaz palenia*: a ban, and what is banned',
    x: '*zakaz* (a ban) takes the genitive, usually of a noun made from a verb: *palić → palenie → zakaz palenia*. Or the thing itself is declared forbidden, and the participle agrees with it: *palenie wzbronione*, *wstęp wzbroniony*. Whom it is meant for stands in the dative, often at the head: *Nieupoważnionym wstęp wzbroniony*. And two that look alike: *wstęp wzbroniony* keeps you out, *wstęp wolny* lets you in without a ticket.' },
  'SIGN:way': { o: 22, f: 2, t: '*Wjazd, objazd, przejście*: the prefix shows the way',
    x: 'Two roots do most of the work: *-jazd* for anything on wheels and *-jście* for feet. The prefix is the arrow: *w-* in, *wy-* out, *prze-* through or across, *ob-* round, *z-* down or off, *do-* as far as, *przy-* arriving, *od-* leaving. At the airport *-lot* (flight) joins them. So a sign you have never seen before explains itself.' },
  'SIGN:door': { o: 23, f: 2, wants: 'the way a notice on a door puts it', t: '*Nieczynne, Zaraz wracam*: on doors and counters',
    x: 'Often it is one word in the neuter, for nobody says what is closed or taken: *Zamknięte, Nieczynne, Zajęte*. If the thing is named, the word agrees with it: *Kasa nieczynna*, *Bilety wyprzedane*. What something is there for: *do* with the genitive (*Do wynajęcia*) or *na* with the accusative (*Na sprzedaż*). And *Uwaga* (attention) opens many a warning.' },
  'SIGN:please': { o: 24, f: 2, wants: 'the noun made from the verb, as notices have it', t: '*Uprasza się o ciszę*: polite notices',
    x: 'Nobody is seen to be asking. Either *się* hides the speaker (*Uprasza się o…*, *Zabrania się…*), or the whole house speaks as “we”: *Prosimy*, *Dziękujemy*, *Przepraszamy*. What they ask for is likely to be a noun made from a verb: *zachowanie ciszy* is keeping quiet. And *nie* grows onto such a noun: *niepalenie*, not smoking.' },
});

/* ══ Phrasebook ══ */

PL.phrases('SIGN:order', [
  ['Nie dotykać', 'Do not touch', { lit: 'not to touch' }],
  ['Pchać', 'Push (on a door)', { lit: 'to push', use: 'It takes everybody a while: *pchać* is the hand going away from you, *ciągnąć* the hand coming back.' }],
  ['Ciągnąć', 'Pull (on a door)', { lit: 'to pull' }],
  ['Nie deptać trawników', 'Keep off the grass', { lit: 'not to trample the lawns', use: '*nie* turns the object into the genitive, on signs as anywhere.' }],
  ['Nie opierać się o drzwi', 'Do not lean on the door', { lit: 'not to lean oneself against the door', use: 'In trams and on the metro.' }],
  ['Nie karmić zwierząt', 'Do not feed the animals', { lit: 'not to feed the animals' }],
  ['Nie zastawiać bramy', 'Keep the gate clear', { lit: 'not to stand things in front of the gate', use: '*za-* is what gets in front of something and blocks it, as in *zasłonić* (to cover).' }],
  ['Zapiąć pasy', 'Fasten your seat belts', { lit: 'to fasten the belts' }],
  ['Zachować ostrożność', 'Proceed with caution', { lit: 'to keep carefulness' }],
  ['Wstrząsnąć przed użyciem', 'Shake before use', { lit: 'to shake before the using' }],
  ['Przechowywać w lodówce', 'Keep refrigerated', { lit: 'to store in the fridge' }],
  ['Chronić przed dziećmi', 'Keep out of reach of children', { lit: 'to protect from children', use: 'On cleaning products, paint and the like. It sounds as if the bottle were the one in danger.' }],
  ['Prać ręcznie', 'Wash by hand', { lit: 'to wash by hand', use: 'On labels in clothes, next to *Nie prasować* (do not iron).' }],
  ['W razie pożaru zbić szybkę', 'In case of fire break the glass', { lit: 'in the event of a fire to break the little pane' }],
]);

PL.phrases('SIGN:ban', [
  ['Zakaz wstępu', 'No entry (on foot)', { lit: 'a ban on stepping in' }],
  ['Zakaz wjazdu', 'No entry for vehicles', { lit: 'a ban on driving in' }],
  ['Zakaz parkowania', 'No parking', { lit: 'a ban on parking' }],
  ['Zakaz kąpieli', 'No swimming', { lit: 'a ban on bathing' }],
  ['Zakaz fotografowania', 'No photography', { lit: 'a ban on taking photographs' }],
  ['Zakaz wyprzedzania', 'No overtaking', { lit: 'a ban on overtaking' }],
  ['Zakaz wprowadzania psów', 'No dogs', { lit: 'a ban on the bringing-in of dogs', use: 'Two genitives in a row: the ban is on bringing in, and what is brought in is dogs.' }],
  ['Zakaz gry w piłkę', 'No ball games', { lit: 'a ban on play at ball' }],
  ['Palenie wzbronione', 'No smoking', { lit: 'smoking (is) forbidden', use: '*wzbroniony* lives on signs. In speech it is *zabroniony*, or simply *nie wolno*.' }],
  ['Nieupoważnionym wstęp wzbroniony', 'Authorised persons only', { lit: 'to the unauthorised, entry (is) forbidden' }],
  ['Wstęp wolny', 'Admission free', { lit: 'entry (is) free', use: 'No ticket needed. Its opposite is *Wstęp płatny* (admission is charged).' }],
  ['Wstęp za okazaniem biletu', 'Entry on showing your ticket', { lit: 'entry for the showing of a ticket' }],
]);

PL.phrases('SIGN:way', [
  ['Wjazd', 'Way in (for cars)', { lit: 'a driving in' }],
  ['Wyjazd', 'Way out (for cars)', { lit: 'a driving out', use: 'Away from signs it is also a trip: *wyjazd służbowy* (a business trip).' }],
  ['Objazd', 'Diversion', { lit: 'a driving round' }],
  ['Zjazd', 'Exit (off a motorway)', { lit: 'a driving down or off' }],
  ['Droga bez przejazdu', 'No through road', { lit: 'a road without a driving-through' }],
  ['Przejazd kolejowy', 'Level crossing', { lit: 'a railway crossing' }],
  ['Przejście podziemne', 'Underpass', { lit: 'an underground way through' }],
  ['Przejście dla pieszych', 'Pedestrian crossing', { lit: 'a way across for those on foot' }],
  ['Wyjście ewakuacyjne', 'Emergency exit', { lit: 'a way out for evacuation' }],
  ['Wejście od podwórza', 'Entrance from the courtyard', { lit: 'a way in from the yard' }],
  ['Nie dotyczy dojazdu do posesji', 'Except for access', { lit: 'does not concern the driving up to a property', use: 'A small plate under a no-entry sign. *Nie dotyczy rowerów* lets bicycles through.' }],
  ['Odjazdy', 'Departures (of trains and buses)', { lit: 'drivings away' }],
  ['Przyjazdy', 'Arrivals (of trains and buses)', { lit: 'drivings up' }],
  ['Odloty', 'Departures (of planes)', { lit: 'flyings away' }],
  ['Przyloty', 'Arrivals (of planes)', { lit: 'flyings in' }],
]);

PL.phrases('SIGN:door', [
  ['Nieczynne do odwołania', 'Closed until further notice', { lit: 'not working until it is called off' }],
  ['Zaraz wracam', 'Back in a minute', { lit: 'I’m coming back at once', use: 'On the door of a kiosk or a small shop. How long a *zaraz* lasts is another matter.' }],
  ['Wolne', 'Vacant', { lit: 'free' }],
  ['Zajęte', 'Engaged', { lit: 'taken' }],
  ['Uwaga, zły pies', 'Beware of the dog', { lit: 'attention, angry dog' }],
  ['Uwaga, śliska podłoga', 'Caution, slippery floor', { lit: 'attention, slippery floor' }],
  ['Uwaga, stopień', 'Mind the step', { lit: 'attention, a step' }],
  ['Świeżo malowane', 'Wet paint', { lit: 'freshly painted' }],
  ['Do wynajęcia', 'To let', { lit: 'for the renting' }],
  ['Na sprzedaż', 'For sale', { lit: 'for a sale' }],
  ['Wyprzedaż', 'Sale', { lit: 'a selling out' }],
  ['Teren prywatny', 'Private property', { lit: 'private ground' }],
  ['Brak wolnych miejsc', 'Full, no vacancies', { lit: 'a lack of free places' }],
  ['Kasa nieczynna', 'This till is closed', { lit: 'the till (is) not working' }],
  ['Parking strzeżony', 'Guarded car park', { lit: 'a guarded car park' }],
]);

PL.phrases('SIGN:please', [
  ['Uprasza się o ciszę', 'Silence, please', { lit: 'it is asked for silence', use: '*upraszać* is hardly used for anything but notices.' }],
  ['Prosimy o wyłączenie telefonów', 'Please switch off your phones', { lit: 'we ask for the switching-off of telephones' }],
  ['Dziękujemy za niepalenie', 'Thank you for not smoking', { lit: 'we thank for the not-smoking' }],
  ['Przepraszamy za utrudnienia', 'We apologise for the inconvenience', { lit: 'we apologise for the difficulties' }],
  ['Prosimy nie dokarmiać gołębi', 'Please do not feed the pigeons', { lit: 'we ask not to feed the pigeons extra', use: '*do-* adds to what is there already: somebody thinks the pigeons get enough.' }],
  ['Zabrania się wnoszenia napojów', 'No drinks may be brought in', { lit: 'the carrying-in of drinks is forbidden' }],
  ['Prosimy zachować paragon', 'Please keep your receipt', { lit: 'we ask to keep the receipt' }],
  ['Zapraszamy ponownie', 'Please come again', { lit: 'we invite again' }],
  ['Prosimy trzymać się poręczy', 'Please hold the handrail', { lit: 'we ask to hold on to the handrail' }],
  ['Obowiązuje cisza nocna', 'No noise at night', { lit: 'night silence is binding' }],
  ['Za rzeczy pozostawione w szatni nie odpowiadamy', 'We are not responsible for things left in the cloakroom', { lit: 'for things left in the cloakroom we do not answer' }],
  ['Po odejściu od kasy reklamacji nie uwzględnia się', 'Check your change: no complaints afterwards', { lit: 'after the walking-away from the till complaints are not taken into account', use: 'A classic of Polish counters, with everything in it: a noun made from a verb, the genitive after *nie*, and *się* hiding whoever does not want to listen.' }],
]);

/* ══ Exercises ══ */

PL.items('SIGN:order', [
  ['dotknąć / dotykać', 'Prosimy nie {dotykać} szyby.', 'Please do not touch the glass.'],
  ['wrzucić / wrzucać', 'Nie {wrzucać} papieru do toalety.', 'Do not put paper down the toilet.'],
  ['otworzyć / otwierać', 'Nie {otwierać} okien, działa klimatyzacja.', 'Do not open the windows, the air conditioning is on.'],
  ['wejść / wchodzić', 'Nie {wchodzić} bez pukania!', 'Do not enter without knocking!'],
  ['pozostawić / pozostawiać', 'Nie {pozostawiać} bagażu bez opieki.', 'Do not leave luggage unattended.'],
  ['naciskać / nacisnąć', 'W razie awarii {nacisnąć} czerwony przycisk.', 'In case of a breakdown press the red button.', { n: 'One press will do: perfective.' }],
  ['opuszczać / opuścić', 'W razie pożaru natychmiast {opuścić} budynek.', 'In case of fire leave the building at once.'],
  ['wyłączać / wyłączyć', 'Przed otwarciem obudowy {wyłączyć} zasilanie.', 'Switch off the power before opening the casing.'],
  ['pies', 'Nie głaskać {psa}, jest w pracy.', 'Do not stroke the dog, it is at work.', { n: 'On the harness of the dog itself it is shorter, and the dog is speaking: *Nie głaskać, pracuję*.' }],
  ['butelka', 'Nie wnosić szklanych {butelek}.', 'No glass bottles inside.'],
  ['kwiat', 'Nie zrywać {kwiatów}.', 'Do not pick the flowers.'],
  { type: 'read', q: 'What does this label say about the shirt?', s: 'Prać ręcznie, nie wybielać.', a: 'wash it by hand and do not bleach it', o: [['wash it by hand and do not iron it', 'Prać ręcznie, nie prasować.'], ['do not wash it at all', 'Nie prać.'], ['wash it in the machine and do not bleach it', 'Prać w pralce, nie wybielać.']] },
  { type: 'read', q: 'How do you keep the medicine?', s: 'Przechowywać w suchym i ciemnym miejscu.', a: 'dry and out of the light', o: [['dry and cool', 'Przechowywać w suchym i chłodnym miejscu.'], ['in the fridge', 'Przechowywać w lodówce.'], ['away from heat', 'Przechowywać z dala od źródeł ciepła.']] },
]);

PL.items('SIGN:ban', [
  ['skakać', 'Zakaz {skakania} do wody.', 'No jumping into the water.', { also: ['skoków'] }],
  ['biegać', 'Zakaz {biegania} wokół basenu.', 'No running round the pool.'],
  ['naklejać', 'Zakaz {naklejania} ogłoszeń.', 'Stick no bills.'],
  ['wyprowadzać', 'Zakaz {wyprowadzania} psów.', 'No dog walking.'],
  ['zawracać', 'Zakaz {zawracania}.', 'No U-turns.'],
  ['postój', 'Zakaz {postoju} przed bramą.', 'No waiting in front of the gate.'],
  ['wzbroniony', 'Kąpiel {wzbroniona}!', 'No bathing!', { n: '*kąpiel* is feminine, though it ends in a consonant.' }],
  ['wzbroniony', 'Fotografowanie {wzbronione}.', 'No photography.'],
  ['wzbroniony', 'Wjazd {wzbroniony}, teren prywatny.', 'No entry for vehicles, private property.'],
  ['dziecko', '{Dzieciom} bez opieki wstęp wzbroniony.', 'No admission for unaccompanied children.', { n: 'Whom the ban is meant for: dative.' }],
  { type: 'choice', s: 'Wstęp {wolny}, bilety nie są potrzebne.', t: 'Admission is free, no tickets needed.', o: [['wzbroniony', 'That one keeps you out.'], ['płatny', 'That one costs money.'], ['zajęty', 'A seat can be *zajęty* (taken), but not an entrance.']] },
  { type: 'read', q: 'Which dogs may come in?', s: 'Wstęp z psem tylko na smyczy.', a: 'dogs on a lead', o: [['small dogs', 'Wstęp tylko dla małych psów.'], ['guide dogs', 'Wstęp tylko dla psów przewodników.'], ['none at all', 'Zakaz wprowadzania psów.']] },
  { type: 'read', q: 'Who may park here?', s: 'Parking tylko dla klientów.', a: 'customers', o: [['residents', 'Parking tylko dla mieszkańców.'], ['staff', 'Parking tylko dla pracowników.'], ['hotel guests', 'Parking tylko dla gości hotelowych.']] },
]);

PL.items('SIGN:way', [
  { type: 'choice', q: 'The road ahead is closed, but there is a way round. Which sign do you follow?', a: 'Objazd', t: 'Diversion', showTr: false, o: [['Wjazd', 'That is the way in.'], ['Zjazd', 'That is where you leave a motorway.'], ['Przejazd', 'That is a way through or across.']] },
  { type: 'choice', q: 'You are driving out of an underground car park. Which sign do you look for?', a: 'Wyjazd', t: 'Way out (for cars)', showTr: false, o: [['Wyjście', 'That is the way out on foot.'], ['Wjazd', 'That is the way in.'], ['Objazd', 'That is a diversion.']] },
  { type: 'choice', q: 'You are on the motorway, and the next town is yours. Which sign do you wait for?', a: 'Zjazd', t: 'Exit (off a motorway)', showTr: false, o: [['Objazd', 'That is a diversion.'], ['Dojazd', 'That is the access to a place.'], ['Przejazd', 'That is a way through or across.']] },
  { type: 'choice', q: 'The fire alarm is ringing. Which sign do you follow?', a: 'Wyjście ewakuacyjne', t: 'Emergency exit', showTr: false, o: [['Wyjazd z garażu', 'That is the way out for cars.'], ['Wejście służbowe', 'That is the staff entrance.'], ['Przejście podziemne', 'That is an underpass.']] },
  { type: 'choice', q: 'A friend is coming by train. Which board tells you when?', a: 'Przyjazdy', t: 'Arrivals (of trains and buses)', showTr: false, o: [['Odjazdy', 'Those are the trains that leave.'], ['Przyloty', 'Those are planes that arrive.'], ['Odloty', 'Those are planes that leave.']] },
  { type: 'choice', q: 'You are flying home. Which board do you look at?', a: 'Odloty', t: 'Departures (of planes)', showTr: false, o: [['Przyloty', 'Those are the planes that arrive.'], ['Odjazdy', 'Those are trains and buses that leave.'], ['Przyjazdy', 'Those are trains and buses that arrive.']] },
  { type: 'choice', q: 'Six lanes of traffic, and you are on foot. Which sign helps?', a: 'Przejście podziemne', t: 'Underpass', showTr: false, o: [['Przejazd kolejowy', 'That is a level crossing.'], ['Droga bez przejazdu', 'That is a road that leads nowhere.'], ['Wyjście ewakuacyjne', 'That is an emergency exit.']] },
  ['wyjazd', 'Nie zastawiać {wyjazdu}!', 'Keep the way out clear!'],
  ['objazd', 'Most zamknięty, jedziemy {objazdem}.', 'The bridge is closed, we’re taking the diversion.'],
  ['odjazd', 'Do {odjazdu} pociągu zostało pięć minut.', 'There are five minutes left until the train leaves.'],
  ['przylot', 'Hala {przylotów} jest na dole.', 'The arrivals hall is downstairs.'],
  ['przejście', 'Rowerzyści! Przez {przejście} przeprowadzamy rower.', 'Cyclists! Walk your bike across the crossing.'],
  { type: 'read', q: 'What does the plate under the sign say?', s: 'Nie dotyczy mieszkańców.', a: 'residents may drive in all the same', o: [['bicycles may go in all the same', 'Nie dotyczy rowerów.'], ['it holds for residents only', 'Dotyczy tylko mieszkańców.'], ['taxis may drive in all the same', 'Nie dotyczy taksówek.']] },
]);

PL.items('SIGN:door', [
  { type: 'choice', q: 'The man from the kiosk has stepped out for a moment. What does the note on the window say?', a: 'Zaraz wracam', t: 'Back in a minute', showTr: false, o: [['Na sprzedaż', 'That is what hangs there if the kiosk is for sale.'], ['Nieczynne do odwołania', 'That is closed until further notice.'], ['Brak wolnych miejsc', 'That is a hotel or a car park that is full.']] },
  { type: 'choice', q: 'You can smell why nobody is sitting on this bench. What does the note say?', a: 'Świeżo malowane', t: 'Wet paint', showTr: false, o: [['Do wynajęcia', 'That is to let.'], ['Zajęte', 'That is taken.'], ['Teren prywatny', 'That is private property.']] },
  { type: 'choice', q: 'Every room in the hotel is taken. What does the board say?', a: 'Brak wolnych miejsc', t: 'Full, no vacancies', showTr: false, o: [['Wstęp wolny', 'That is free admission.'], ['Kasa nieczynna', 'That is a closed till.'], ['Do wynajęcia', 'That is to let.']] },
  { type: 'choice', q: 'An empty flat is waiting for somebody to move in. What hangs in the window?', a: 'Do wynajęcia', t: 'To let', showTr: false, o: [['Do odwołania', 'That is until further notice.'], ['Na wynos', 'That is what you say about a coffee to go.'], ['Zajęte', 'That is taken.']] },
  ['nieczynny', 'Winda {nieczynna}.', 'The lift is out of order.'],
  ['nieczynny', 'Schody ruchome {nieczynne}.', 'The escalator is out of order.', { n: '*schody* has no singular.' }],
  ['nieczynny', 'Bankomat {nieczynny}.', 'The cash machine is out of order.'],
  ['czynny', 'Apteka {czynna} całą dobę.', 'The chemist’s is open round the clock.'],
  ['wyprzedać', 'Bilety na dzisiaj {wyprzedane}.', 'Sold out for today. (the tickets)', { also: ['wyprzedano'] }],
  ['zajęty', 'Przepraszam, to miejsce jest {zajęte}.', 'Excuse me, this seat is taken.'],
  { type: 'read', q: 'When is the pool closed?', s: 'Basen nieczynny w poniedziałki.', a: 'every Monday', o: [['this Monday', 'Basen nieczynny w poniedziałek.'], ['every Sunday', 'Basen nieczynny w niedziele.'], ['this Sunday', 'Basen nieczynny w niedzielę.']], n: 'One ending decides whether you stand there with your towel for nothing.' },
  { type: 'read', q: 'What is the matter with the machine?', s: 'Automat nie wydaje reszty.', a: 'it gives no change', o: [['it takes no notes', 'Automat nie przyjmuje banknotów.'], ['it is out of order', 'Automat nieczynny.'], ['it takes cards only', 'Płatność tylko kartą.']] },
]);

PL.items('SIGN:please', [
  ['zachować', 'Prosimy o {zachowanie} czystości.', 'Please keep this place clean.'],
  ['wyłączyć', 'Prosimy o {wyłączenie} silnika.', 'Please switch off your engine.'],
  ['palić', 'Zabrania się {palenia} w całym budynku.', 'Smoking is forbidden in the whole building.', { also: ['palić'] }],
  ['wnosić', 'Zabrania się {wnoszenia} szkła na plażę.', 'No glass may be taken onto the beach.', { o: [['wnosić', 'After the infinitive the glass would stand in the accusative: *Zabrania się wnosić szkło*'], 'wnoszenie', 'wnoszeniem'] }],
  ['utrudnienie', 'Przepraszamy za {utrudnienia} w ruchu.', 'We apologise for the disruption to traffic.', { alt: ['utrudnienie'] }],
  ['paragon', 'Zwrot towaru tylko z {paragonem}.', 'Goods can be returned only with a receipt.'],
  ['bilet', 'Kierowca nie sprzedaje {biletów}.', 'The driver does not sell tickets.'],
  ['poręcz', 'Proszę trzymać się {poręczy}.', 'Please hold the handrail.'],
  { type: 'choice', q: 'The library wants silence, but nobody wants to be seen asking for it. What does the notice say?', a: 'Uprasza się o ciszę', t: 'Silence, please', showTr: false, o: [['Prosimy o ciszę', 'That will do in any library, but here somebody is asking: we.'], ['Zapraszamy ponownie', 'That is what you read on your way out.'], ['Zabrania się czytania', 'That would be the end of the library.']] },
  { type: 'read', q: 'What do they ask at the station?', s: 'Prosimy nie zbliżać się do krawędzi peronu.', a: 'to keep away from the edge of the platform', o: [['not to leave luggage on the platform', 'Prosimy nie zostawiać bagażu na peronie.'], ['to go to another platform', 'Prosimy przejść na inny peron.'], ['not to smoke on the platform', 'Prosimy nie palić na peronie.']] },
  { type: 'read', q: 'What does the shop thank you for?', s: 'Dziękujemy za korzystanie z własnych toreb.', a: 'using your own bags', o: [['your purchase', 'Dziękujemy za zakupy.'], ['your visit', 'Dziękujemy za wizytę.'], ['not smoking', 'Dziękujemy za niepalenie.']] },
]);

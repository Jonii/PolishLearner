/* ═══════════════════════════════════════════════════════════════
   families-labels.js — What a prefix says in a word's other meanings

   A family word carries one label for its prefix, and it belongs to
   the meaning the word began with: zajść is “behind”, because that is
   where the sun goes. But whoever zaszedł do piekarni has dropped in
   there, and nothing is behind anything.

   So here, word by word: a meaning, as it begins in the word's gloss
   (without “to”), and what the prefix says in that one. The meanings
   that are not named keep the label of the word, and with it the
   literal way (lit) that is told beside it. “(faded)” is said where
   nobody feels the prefix any more. A label is there to help and no
   history: where it would have to be invented, it is “(faded)” too.

   An imperfective follows its perfective: zachodzić is as zajść.

   Depends on: PL (core.js)
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  PL.otherwise({
    // going, driving, carrying
    przejść: { 'go through': 'through', pass: 'past', 'go for a walk': 'a while' },
    zajść: { 'drop in': 'to a place', 'go (too) far': 'to a place', occur: '(faded)' },
    zejść: { 'come together': 'together' },
    obejść: { treat: '(faded)', 'do (without': '(faded)' },
    odejść: { 'come off': 'off' },
    przejechać: { 'run over': 'over', 'go for a ride': 'a while' },
    zjechać: { 'turn off': 'off', 'come together': 'together' },
    zjazd: { descent: 'down', reunion: 'together' },
    przejazd: { 'level crossing': 'across' },
    wnieść: { 'carry up': 'up' },
    odnieść: { achieve: 'off', suffer: 'off' },
    znieść: { bear: '(faded)', abolish: 'off', lay: '(faded)' },
    donieść: { 'bring some more': 'extra' },
    nanieść: { mark: 'onto' },
    zanieść: { 'burst out': '(faded)' },
    unieść: { rise: '(faded)' },
    wbiec: { 'run up': 'up' },
    przebiec: { 'run (a distance)': 'through', go: 'through' },
    zbiec: { flee: 'away', coincide: 'together', 'come running': 'together', shrink: 'together' },
    zlecieć: { 'fly by': '(faded)', 'come flocking': 'together' },

    // writing, giving, saying
    zapisać: { prescribe: '(faded)' },
    przepisać: { prescribe: 'beforehand' },
    wypisać: { 'run out': 'to the end' },
    spisać: { do: '(faded)' },
    oddać: { 'hand in': 'away', 'give away': 'away', 'devote oneself': 'away' },
    podać: { 'give, state': '(faded)' },
    udać: { go: 'away' },
    zadać: { mix: '(faded)' },
    nadać: { 'be suitable': '(faded)' },
    wyłożyć: { line: 'all over' },
    złożyć: { submit: 'down', offer: 'down' },
    założyć: { bet: 'as a pledge' },
    zakład: { bet: 'as a pledge' },
    przyłożyć: { 'apply oneself': 'to' },
    opowiedzieć: { 'declare oneself': '(faded)' },
    doczytać: { 'read up': 'extra' },
    pouczyć: { 'study for a while': 'a while' },

    // taking, holding, letting go
    zabrać: { 'get down': 'starting' },
    odebrać: { 'take away': 'away', answer: '(faded)' },
    pobrać: { download: 'done', charge: 'done', 'get married': 'done' },
    nabrać: { fool: '(faded)', 'be taken in': '(faded)' },
    obrać: { choose: '(faded)' },
    zatrzymać: { keep: 'for keeps', detain: 'for keeps' },
    przetrzymać: { 'keep too long': 'too much' },
    zająć: { 'deal with': 'starting' },
    zajęty: { taken: 'for keeps' },
    przejąć: { worry: 'through' },
    zachować: { behave: '(faded)' },
    pochować: { 'put away': 'one by one' },
    posiadać: { 'be beside oneself': '(faded)' },

    // beating, breaking, cutting, tearing
    pobić: { break: 'done', 'have a fight': 'done' },
    przebić: { outbid: 'over' },
    podbić: { 'push up': 'up' },
    nabić: { load: 'full' },
    przeciąć: { cross: 'across' },
    zaciąć: { nick: '(faded)', 'cut oneself': '(faded)' },
    przyciąć: { catch: 'against' },
    dociąć: { 'make a cutting remark': '(faded)' },
    zerwać: { 'jump up': '(faded)', 'spring up': '(faded)' },
    porwać: { 'tear up': 'to pieces' },
    poderwać: { undermine: 'under' },
    zetrzeć: { grate: 'done', clash: 'together' },
    przetrzeć: { 'wear through': 'through', 'wear thin': 'through', 'clear up': 'through' },
    otrzeć: { graze: 'against', rub: 'against' },

    // leading, pulling, pushing, throwing
    sprowadzić: { 'bring in': '(faded)', 'come to live': '(faded)' },
    dowodzić: { command: '(faded)' },
    podprowadzić: { 'lead up': 'up to' },
    zawód: { disappointment: 'astray' },
    przeciągnąć: { 'drag out': 'past', stretch: '(faded)', 'drag on': 'past' },
    zaciągnąć: { 'drag (somewhere)': 'to a place', 'take out': '(faded)', inhale: '(faded)', enlist: '(faded)' },
    ściągnąć: { download: 'down' },
    naciągnąć: { strain: '(faded)', con: '(faded)' },
    zsunąć: { 'push together': 'together' },
    zarzucić: { 'throw over': 'over' },
    podrzucić: { 'toss up': 'up' },
    zrzucić: { shed: 'off', 'chip in': 'together' },
    zapaść: { 'cave in': '(faded)' },
    popędzić: { hurry: 'along' },
    zapędzić: { 'get carried away': 'astray' },
    rozpędzić: { 'pick up speed': 'getting going' },
    przegonić: { overtake: 'past' },

    // setting, planting, turning, wrapping
    odstawić: { 'dress up': '(faded)' },
    zastawić: { pawn: 'as a pledge', set: '(faded)' },
    odstąpić: { let: 'away' },
    wysadzić: { 'blow up': 'up' },
    przesadzić: { repot: 'across' },
    zsiąść: { curdle: 'together' },
    przykręcić: { 'turn down': 'a little' },
    nakręcić: { shoot: 'done' },
    skręcić: { sprain: '(faded)' },
    skręt: { 'roll-up': 'together' },
    przekręcić: { 'twist, get wrong': 'wrongly' },
    rozkręcić: { 'get going': 'getting going' },
    zawinąć: { 'put in': 'to a place' },
    zwinąć: { pinch: '(faded)' },
    zaczepić: { accost: 'on someone' },

    // pouring, washing
    rozlać: { 'pour out (into glasses)': 'to many' },
    przelać: { overflow: 'over' },
    oblać: { fail: '(faded)' },
    odlać: { cast: 'after a model' },
    wymyć: { 'wash out': 'out' },
    posypać: { 'come thick and fast': 'one by one', 'fall to pieces': 'to pieces' },

    // making, playing, counting, weighing, marking, seeing
    przerobić: { 'go through': 'through' },
    dorobić: { 'make one’s money': 'as far as' },
    wyrobić: { knead: 'to the end', manage: 'to the end' },
    porobić: { form: 'done' },
    odegrać: { play: '(faded)' },
    zgrać: { coordinate: 'together', 'work well together': 'together' },
    przeliczyć: { convert: 'across', 'get one’s sums wrong': 'wrongly' },
    doliczyć: { 'get the count right': 'as far as' },
    wyważyć: { balance: 'to the end' },
    odznaczyć: { untick: 'un-', decorate: 'apart', 'stand out': 'apart' },
    oglądać: { 'look round': 'around' },
    obejrzeć: { 'look round': 'around' },
    okazać: { show: '(faded)' },

    // sleeping, listening
    przespać: { 'have a sleep': 'a while', 'sleep (with': 'a while' },
    posłuchać: { 'do as one is told': 'done' },
  });
})();

/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 6703 more common words, and tables for
   the 1051 family words that had none

   Written by tools/dictionary/build.py. Do not change it by hand:
   change tools/dictionary/words.tsv and build again.

   Forms: Grammatical Dictionary of Polish (SGJP) through Morfeusz 2,
   © Zygmunt Saloni, Włodzimierz Gruszczyński, Marcin Woliński,
   Robert Wołosz, Danuta Skowrońska, Zbigniew Bronk; BSD licence.

   patterns   what each kind of word adds to its stem
              (0 nothing, - no such form, / variants)
   words      word in pieces, pattern number, meaning, <built from
              =aspect partner ~rule of the site #what each piece means
              here (empty: as elsewhere); the commonest first
   families   word, pattern number; the meaning is in the family
   verbs      participles for the site's own verbs
   alone      verbs without a passive participle: nothing is done to anything
   little     words that never change, written the same way
   ═══════════════════════════════════════════════════════════════ */

PL.dictionary({
patterns: `
a|y i
nf|a|a i i ę ą i o|e i om e ami ach e
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
a|y i iejszy
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
a|ki cy
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nf|a|a y y ę ą y o|e 0 om e ami ach e
a|y y
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
nm1|0|0 a owi a em u u|e y om y ami ach e
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
a|y i szy
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|i i
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm3|0|0 u owi 0 em u u|e i om e ami ach e
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
a|ły li
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nn|um|um um um um um um um|a ów om a ami ach a
nn|o|o a u o iem u o|a 0 om a ami ach a
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
a|ty ci
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nn|e|e a u e em u e|a 0 om a ami ach a
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nf|0|0 y y 0 ą y y|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nf|a|a i i ę ą i o|e 0/i om e ami ach e
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
a|sty ści
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
npt|y||y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
a|ony eni
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
npt|y||y ów om y ami ach y
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
a|sty ści stszy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nn|e|e a u e em u e|a y om a ami ach a
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
a|zy i
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
nm1|0|0 a owi a em u u|e i om i ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
a|sny śni śniejszy
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
a|sny śni
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
a|ły li lejszy
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
a|ki cy szy
a|ły li lszy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|ty ci tszy
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
npt|e||e 0 om e ami ach e
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
npt|ki||ki ek kom ki kami kach ki
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
npt|e||e i om e ami ach e
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
nf|a|a y y ę ą y o|e y om e ami ach e
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nn|no|no na nu no nem nie no|na ien nom na nami nach na
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
q|o|o ga gu o giem gu o
nf|0|0 i i 0 ą i i|e i om e ami ach e
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
q|e|e ga gu e giem gu e
npt|e||e ów om e ami ach e
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nn|o|o a u o em ze o|a 0 om a ami ach a
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
a|y zy
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
a|i i iejszy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm2|0|0 a owi a em u u|e ów om e ami ach e
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
a|gi dzy
nm2|0|0 a owi a em u u|y ów om y ami ach y
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
nn|o|o a u o em zie o|a 0 om a ami ach a
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|0|0 y y 0 ą y y|y y om y ami ach y
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
a|y zi szy
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
nn|no|no na nu no nem nie no|na en nom na nami nach na
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
nf|a|a i i ę ą i u|e 0 om e ami ach e
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nf|ś|ś si si ś sią si si|si si siom si siami siach si
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
nm2|0|0 a owi a em u u|e i om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nn|o|o a u o em u o|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
npt|a||a 0 om a ami ach a
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
a|chy si chszy
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
npt|a||a ów om a ami ach a
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
npt|i||i ów om i ami ach i
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
a|sły śli ślejszy
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nf|sia|sia si si się sią si siu|sie ś/si siom sie siami siach sie
nm3|0|0 a/u owi 0 em u u|e y om e ami ach e
nf|ńka|ńka ńki ńce ńkę ńką ńce ńko|ńki niek ńkom ńki ńkami ńkach ńki
nf|ń|ń ni ni ń nią ni ni|ni/nie ni niom ni/nie niami niach ni/nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc|-|iono
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|estoki ychstoków ymstokom estoki ymistokami ychstokach estoki
a|y zi =bledszy
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
nm1|0|0 a u a em ie ie|i ów om ów ami ach i
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący
nn|oło|oło oła ołu oło ołem ele/ole oło|oła ół ołom oła ołami ołach oła
nm3|0|0 a/u owi 0 em ie ie|y ów om y ami ach y
a|ki cy =dalszy
nm3|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nm1|eł|eł ła łu ła łem le le|li/ły łów łom ły/łów łami łach li/ły
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|edzenie|edziony|-|-|odł
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|-|iący|iąc
vipf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|ący|ąc
q|a|a;t/ie;f/óch;v/aj;v/u;v óch/u u/óm/om a;t/ie;f/óch;v/u;v oma/u/iema;f óch/u a;t/ie;f/óch;v/aj;v/u;v
q|adzieścia|adzieścia;x/udziestu;v udziestu udziestu adzieścia;x/udziestu;v udziestu/udziestoma udziestu adzieścia;x/udziestu;v
q|ieście|ieście;x/ustu;v ustu ustu ieście;x/ustu;v ustu ustu ieście;x/ustu;v
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any|ejący
nm1|0|0 a owi a em zie u|owie ów om ów ami ach owie
a|ki cy kszy
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
nm3|ób|ób oba/obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
npt|y||y ów/0 om y ami ach y
a|ki cy =elegantszy
nm3|0|0 u/a owi 0 em u u|e i om e ami ach e
nf|ąź|ąź ęzi ęzi ąź ęzią ęzi ęzi|ęzie ęzi ęziom ęzie ęziami ęziach ęzie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie|-|snący
nf|ęba|ęba ęby ębie ębę ębą ębie ębo|ęby ęb/ąb ębom ęby ębami ębach ęby
nf|ąb|ąb ębi ębi ąb ębią ębi ębi|ębie ębi ębiom ębie ębiami ębiach ębie
a|ki cy =głębszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
nm2|ąb|ąb ębia ębiowi ębia ębiem ębiu ębiu|ębie ębi ębiom ębie ębiami ębiach ębie
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
nm3|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc|-|żono
vipf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony|zący|ząc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
nm3|t|t tu/ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
q|a|a;x/u;v u u a;x/u;v u/oma u a;x/u;v
q|adziesiąt|adziesiąt;x/udziesięciu;v udziesięciu udziesięciu adziesiąt;x/udziesięciu;v udziesięciu/udziesięcioma udziesięciu adziesiąt;x/udziesięciu;v
q|aset|aset;x/uset;v uset uset aset;x/uset;v uset uset aset;x/uset;v
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony|jący
nm3|0|0 a/u owi 0/a em ie ie|y ów om y ami ach y
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc|-|ono
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc|-|ano
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm3|0|0 a owi 0 em ie ie|e ów om e ami ach e
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm3|en|en nu nowi en nem nie nie|ny nów nom ny nami nach ny
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący
nm2|ew|ew wa wu wa wem wie wie|wy wów wom wy wami wach wy
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
nm3|0|0 u/a owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
a|zły źli
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
nn|e|e a u e em u e|a 0/y om a ami ach a
q|a|a;t/ie;f/u;v/aj;v/óch;v u/óch u/óm/om a;t/ie;f/u;v/óch;v u/oma/iema;f u/óch a;t/ie;f/u;v/aj;v/óch;v
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
nm2|zeł|zeł ła łowi/łu ła łem le le|ły łów łom ły łami łach ły
q|siem|siem;x/śmiu;v śmiu śmiu siem;x/śmiu;v śmiu/śmioma śmiu siem;x/śmiu;v
q|siemset|siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
nf|ca|ca cy cy cę cą cy co|ce iec com ce cami cach ce
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
q|ę|ę;x/u;v u u ę;x/u;v u/oma u ę;x/u;v
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|-|nący|nąc
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
nm2|óg|óg oga ogowi oga/óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|-|szcząc
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc|-|to
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|-|-|-|ano
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
npt|ła||ła eł łom ła łami łach ła
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|-|-|-|-|yto
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
q|a|a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm3|t|t tu/ta towi t tem cie cie|ty t tom ty tami tach ty
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
a|zny źni źniejszy
vipf|nić|nię nisz ni nimy nicie nią|ń nijmy nijcie|nił niła niło nili niły|-|-|-|niąc
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nm3|0|0 a owi 0/a em u u|e i om e ami ach e
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|-|iąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty|-|ąc
nm3|ł|ł ła łowi ł łem le le|ły łów łom ły łami łach ły
npt|nie||nie ń/ni niom nie niami niach nie
nf|na|na ny nie nę ną nie no|ny en/n nom ny nami nach ny
nm2|ta|ta ty cie tę tą cie to|ty tów tom ty tami tach ty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli nęły|nięcie|-|nący|-|ł
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm3|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|a|a ego emu/0 ego ą 0 o|owie ów om ów ami ach owie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
q|em|em;x/miu;v miu miu em;x/miu;v miu/mioma miu em;x/miu;v
q|emset|emset;x/miuset;v miuset miuset emset;x/miuset;v miuset miuset emset;x/miuset;v
nm1|iel|iel la lowi la lem lu lu|le li lom li lami lach le
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|-|czący|cząc|-|kano
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
npt|ce||ce iec com ce cami cach ce
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|-|-|-|-|żono
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|-|ący|ąc
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|-|cący
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący
vipf|tać|czę czesz cze/ce cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
a|ki cy =szerszy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc|-|ano
a|ły li =śmielszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
vipf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony|kący|kąc
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm1|0|0 a owi a em u u|e i om i/e ami ach e
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|-|-|to
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
a|gi dzy ższy
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy czcie|kł kła kło kli kły
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|-|-|-|ano
a|y i =ukochańszy
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
a|ony eni eńszy
vpf|yć|ę ysz y ymy ycie ą|yj yjmy yjcie|ył yła yło yli yły|enie
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
nm1|ier|ier ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
npt|ry||ry ier rom ry rami rzech ry
nm3|zeł|zeł zła złowi zeł złem źle źle|zły złów złom zły złami złach zły
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|-|ejący|ejąc|-|ano
nm3|atr|atr atru atrowi atr atrem etrze etrze|atry atrów atrom atry atrami atrach atry
npt|ły||ły eł łom ły łami łach ły
nm3|ór|ór oru/ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm3|eń|eń nia niowi eń niem niu niu|nie niów niom nie niami niach nie
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|iący|iąc
npt|0||0 0 om 0 ami ach 0
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc|-|niono
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|sły seł słom sły słami słach sły
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
npt|chy||chy ch chom chy chami szech chy
nm1|0|0 a owi a em u u|owie/e ów om ów ami ach owie/e
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|-|-|ywano
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło nęli/li ły|nięcie
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|leź leźmy leźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła ło nęli ły/nęły
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|ęty
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
vpf|ć|m sz 0 my cie dzą|j jmy jcie|ł ła ło li ły|nie|ny
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|wany|-|jąc
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chli chły|chnięcie|chnięty|-|-|chł
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|-|-|owano
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|żąc
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
nm3|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|-|-|ono
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|nięty
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|-|ąc
a|zny źni
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
a|smy śmi
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nm1|g|g ga gowi g/ga giem gu gu|dzy/gi gów gom gi/gów gami gach dzy/gi
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
nm2|er|er ra rowi ra rem rze rze|ry rów rom ry rami rach ry
nn|o|o o/a o o o o o|o/a o o o/a o o o/a
nm3|0|0 u/a owi 0/a em ie ie|y ów om y ami ach y
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e y om e ami ach e
npt|e||e ych ym e ymi ych e
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
nf|a|a y ie ę ą ie a|y 0 ym y ami ach y
npt|e||e ów om ów ami ach e
nm1|zec|zec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
nf|ia|ia i i ię ią i io|ie 0 iom ie iami iach ie
nm1|o|o a u o iem u o|a 0 om a ami ach a
nm1|a|a y ie ę ą ie o|owie ów om ów ami ach owie
nf|sia|sia si si się sią si siu|sie si/ś siom sie siami siach sie
nm1|ś|ś sia siowi sia siem siu siu|siowie siów siom siów siami siach siowie
nm3|at|at ata atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm1|0|0 a owi a em u u|y ów om y ami ach y
nm1|0|0 a owi a iem u u|i ów om i ami ach i
nf|ośba|ośba ośby ośbie ośbę ośbą ośbie ośbo|ośby óśb ośbom ośby ośbami ośbach ośby
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc|-|no
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
raz 664 time (as in three times), occasion; once
lato 546 summer
osoba 170 person
każdy 331 every, each; everyone
miejsce 64 place; seat; room (space)
cały 53 whole, all; unharmed
strona 6 side; page, website; party (to a deal)
dwa 475 two
tama 6 dam
lud 27 people, folk
wiele 211 many, much
Maja 558 a woman’s name
drugi 248 second; the other
kilka 523 a few, several
koniec 255 end
część 8 part, piece; some (of)
działać 66 to work, to function; to act =zadziałać
znaleźć 359 to find; (się) to turn up, to end up =znajdować
sposób 168 way, manner, method
grupa 6 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
żyto 104 rye
cel 55 goal, purpose; target
temat 9 subject, topic, theme
historia 1 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
trzy 299 three
mieść 566 to sweep (rare)
własny 130 own, one’s own
pewny 5 sure, certain; reliable
dziać 478 (się) to happen, to be going on
tył 35 back, rear
inform|-acja 1 information, piece of information <informować ~INTL:cja
tyle 211 so much, so many
system 4 system
ile 211 how much, how many
pot 9 sweat
różny 0 different, various
bóg 428 god; God
istnieć 327 to exist =zaistnieć
program 4 programme, schedule; computer program
należeć 216 to belong (to: do); (należy) one should
rząd 27 government; row, line
sytuacja 1 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 614 money (usually pieniądze), currency
chwila 71 moment, while
firma 6 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 1 (political) party; game (of chess); batch
nadzieja 193 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 11 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
rada 29 advice; council, board
władz|-a 25 power, authority; the authorities <władać
czuć 242 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 13 age; century
lista 214 list
typ 4 type, kind; guy (informal)
praw|-dz|-iwy 40 true, real, genuine <prawda #||(adjective)
badać 7 to study, to research; to examine =zbadać
brak 13 lack, shortage; there is no
siła 121 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 2 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 544 whore; as a curse: fuck! (vulgar)
wieko 59 lid (of a box or coffin)
dobr|-o 465 good, goodness; (plural) goods <dobry
prezydent 38 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 91 frequent, common
pełny 5 full; complete
wzgląd 234 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 6 girl; girlfriend
na-|zw|-a 6 name (of a thing or place) <nazwać ~NOM:zero
członek 65 member (of a group)
bada|-nie 2 examination, test; (plural) research <badać ~NOM:vn
stanowić 341 to be, to make up, to constitute
walka 20 fight, struggle, battle
zespół 204 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 247 to concern, to be about, to apply to
środek 22 middle, centre; means, measure; agent
wierz|-yć 143 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
społeczny 0 social, public, community
Ida 29 a woman’s name
klasa 6 class, year (at school); classroom
teren 4 area, ground, terrain
rodzic 88 parent <rodzić
akcja 1 action, campaign; share (in a company)
maj 181 May
artykuł 35 article; item, product
Europa 6 Europe
tworzyć 739 to create, to form =stworzyć
ruch 74 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 7 to look for, to search =poszukać
kultura 24 culture; good manners
bronić 169 to defend, to protect (from: przed) =obronić
s-|potka|-nie 2 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedz|-a 25 knowledge <wiedzieć
europej|-ski 12 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
granica 25 border, limit
serce 64 heart
źródło 120 source; spring (of water)
okres 4 period, time; (menstrual) period
jedn|-ać 34 to reconcile; to win over <jeden =pojednać #|(verb)
prób|-ować 11 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 86 text; lyrics
minuta 19 minute
rozwój 90 development, growth <rozwijać
potrafić 636 to be able to, to know how to
rzec 675 to say (literary)
forma 6 form, shape; mould
podobać 116 (się) to appeal to (podoba mi się: I like it) =spodobać
patrzyć 143 to look (at: na) =popatrzyć
wersja 1 version
medium 58 medium (of communication); psychic
ciało 295 body
centrum 58 centre, town centre
sąd 27 court (of law); judgement, opinion
podobny 5 similar (to: do), alike
święty 150 holy, sacred; saint
o-|chron|-a 6 protection; security (guards) <ochronić ~NOM:zero
para 24 pair, couple; steam
na-|zwać 101 to call, name <zwać =nazywać #onto
zaraz|-a 6 plague, pestilence, epidemic <zarazić
na-|zywać 7 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
oba 586 both
media 346 the media; utilities (gas, water)
autor 32 author
ogół 35 the whole; (w ogóle) at all; (na ogół) usually
sta|-ły 53 constant, permanent, regular; solid <stać #|…-ed
liczyć 78 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 713 chance, opportunity
minister 232 minister (in government)
za-|chować 33 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
komentarz 54 comment, commentary
warta 19 guard, guard duty
s-|tworzyć 184 to create, to make <tworzyć =tworzyć ~ASP:pf
cztery 299 four
cena 6 price
budyn|-ek 21 building <budować ~NOM:ek
twarz 68 face
obecny 0 present, current
tysiąc 741 thousand
postać 635 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 15 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 668 role, part; farmland, soil
starać 66 (się) to try; to apply (for: o) =postarać
pozwolić 380 to allow, to let =pozwalać
dziej|-e 206 history, the past <dziać
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
rana 6 wound, injury
rosyj|-ski 12 Russian <Rosja ~ADJ:ski
wykonać 33 to carry out, to perform, to make =wykonywać
marzec 345 March
walcz|-yć 143 to fight, to struggle <walka #|(verb)
ameryk|-ański 12 American <Ameryka ~ADJ:ski
cieszyć 107 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 84 to be enough, to suffice <starczyć =wystarczać #done
opinia 1 opinion; reputation
materiał 35 material; cloth, fabric
tytuł 35 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
wydarzyć 98 (się) to happen, to occur =wydarzać
prosty 91 simple, easy; straight
po-|jawić 149 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 40 possible <móc #|(adjective)
tłumacz|-yć 78 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
milion 51 million
konto 104 account (at a bank or online)
po-|trzeb|-a 6 need <trzeba #(faded)
studio 318 studio
broń 128 weapon, arms
wspólny 0 common, shared, joint
trwać 16 to last, to go on =potrwać
rama 6 frame
stopień 225 degree; step, stair; mark, grade
za-|kończ|-yć 15 to finish, to end, to complete <kończyć =kończyć #done
Rosja 1 Russia
suma 6 sum, total, amount
nagrod|-a 93 prize, award, reward <nagrodzić
szczęście 23 happiness; luck
warunek 21 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 55 style
z-|jednoczyć 15 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
niem|-iec|-ki 12 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
bliski 424 close, near; (plural) loved ones
jasny 127 bright, light, clear
błąd 234 mistake, error
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
premiera 24 premiere, first night; launch, release
wina 6 fault, guilt, blame
dziwny 5 strange, odd, weird
wymagać 7 to require, to demand, to need
głos|-ować 11 to vote (for: na) <głos =zagłosować ~VRB:ować
sieć 8 network, net, web; chain (of shops)
doświadczyć 15 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 32 prime minister
studium 58 study (of a subject); training college
chor|-oba 170 illness, disease <chory #|(noun)
piosen|-ka 3 song <pieśń ~DIM:fn
styczeń 711 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 77 half; middle <pół #|(noun)
złot|-y 62 gold, golden; zloty (the currency) <złoto
od-|być 166 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 1 production, output <produkować ~INTL:cja
reszta 19 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
wola 1 will, wish
ofiara 260 victim; sacrifice, offering
region 4 region
o-|siągnąć 108 to achieve, to reach, to attain <sięgnąć =osiągać #done
świetny 5 great, excellent, brilliant
gmina 6 commune, municipality (a local district)
szkoda 93 a pity, a shame (szkoda, że …); harm, damage
klub 4 club
atak 13 attack; fit (of illness, rage)
numer 28 number; issue (of a magazine)
zawierać 7 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 800 to depend (on: od); to matter (to someone)
bud|-owa 77 construction; building site; structure <budować #|(noun)
wydarz|-enie 2 event <wydarzyć ~NOM:vn
święt|-o 731 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
pozycja 1 position; item (on a list)
prywatny 5 private, personal
Francja 1 France
mielić 172 to grind, to mince =zmielić
moc 68 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 39 boss, head, chief
cela 71 cell (of a prison, a monastery)
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
po-|z-|o-|sta|-ły 53 remaining, other, the rest of <pozostać #||||…-ed
przekonać 33 to convince, to persuade; (się) to find out =przekonywać
zdobyć 166 to win, to gain, to get; to conquer =zdobywać
stosować 11 to use, to apply; (się) to comply (with: do) =zastosować
wieczór 761 evening
sukces 4 success
prze-|praszać 16 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
twierdzić 385 to claim, to say, to maintain
o-|kreślić 41 to define, to describe, to determine <kreślić =określać #around
sens 4 sense, meaning, point
krew 335 blood
kontrola 1 check, inspection; control
brzmieć 432 to sound; to read, to go (of a text) =zabrzmieć
szpital 129 hospital
za-|chod|-ni 46 western, west <zachód #||(adjective)
pięć 207 five
jedn|-ost|-ka 3 unit; individual <jedność ~DIM:fn
Jezus 515 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 459 far, distant
por 72 pore (in the skin); leek
średni 46 average, medium, middle; secondary (school)
piąć 613 (się) to climb (of plants, paths)
bank 13 bank
o-|bron|-a 6 defence <obronić ~NOM:zero
doświadcz|-enie 2 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 66 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 5 nice, great, cool
próba 6 attempt, try; test, trial; rehearsal
pozwalać 66 to allow, to let <pozwolić =pozwolić
jedz|-enie 2 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
boleć 427 to hurt, to ache =zaboleć
sil|-ny 5 strong, powerful <siła ~ADJ:ny
z-|gadzać 66 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
pora 254 time (of day); (pora roku) season
dzisiej|-szy 113 today’s, present-day <dzisiaj #|of …
ob-|raz|-a 6 insult, offence <obrazić ~NOM:zero
wspaniały 142 wonderful, magnificent, splendid
parę 608 a couple, a few
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
ogrom|-ny 5 huge, enormous <ogrom ~ADJ:ny
obszar 28 area, territory
koszt 283 cost, expense
dokument 9 document; documentary
wy-|korzyst|-ać 33 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
za-|chowa|-nie 2 behaviour <zachować ~NOM:vn #for keeps|keep
francu|-ski 12 French <Francuz ~ADJ:ski
ws-|chod|-ni 46 eastern, east <wschód #||(adjective)
z-|niszczyć 15 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
serial 48 TV series
światło 729 light
let|-ni 46 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 470 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 6 thesis, claim, argument
wy-|bor|-czy 26 electoral, election <wybory #||(adjective)
na-|zw|-isko 59 surname, last name <nazwa #||(noun)
armia 1 army
link 13 link (on the web)
żołnierz 31 soldier
konkurs 4 contest, competition
piękn|-o 14 beauty <piękny
po-|trzeb|-ny 5 needed, necessary <potrzeba ~ADJ:ny
dupa 6 arse, ass (vulgar)
stacja 1 station
o-|głos|-ić 95 to announce, to declare <głosić =ogłaszać #all around
facet 38 guy, bloke
treść 8 content, contents
zwykły 135 ordinary, usual, plain
okol|-ica 25 area, neighbourhood, surroundings <około #around|thing
wrażenie 2 impression, sensation
stos|-unek 21 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
scena 6 stage; scene
dawny 5 former, old, of long ago
witać 7 to welcome, to greet =powitać
prezes 61 chairman, president (of a company)
odpowied|-ni 233 suitable, appropriate, right <odpowiadać #|(adjective)
kończ|-yć 78 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 1 education <edukować ~INTL:cja
wes-|przeć 753 to support, to help <przeć =wspierać #up
za-|groz|-ić 100 to threaten, to endanger <grozić =zagrażać
po-|czuć 146 to feel, to sense; to smell <czuć =czuć ~ASP:pf
element 9 element, part
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
wyspa 6 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 7 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 51 a hair; hair (in the plural)
różn|-ica 25 difference <różny #|thing
obywatel 122 citizen
po-|z-|o-|sta|-ć 378 to remain, to stay, to be left <zostać =pozostawać #behind
u-|czu|-cie 23 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 57 to lose; to waste <tracić =tracić ~ASP:pf
s-|twierdzić 50 to state; to find, to establish <twierdzić =stwierdzać #done
wy-|korzyst|-ywać 56 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 531 turn (in a queue or game); railway
bohater 118 hero; main character
drużyna 6 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 86 height (of a person); growth, increase <wzrosnąć ~NOM:zero
trafić 45 to hit (a target); to get to, to end up =trafiać
kategoria 1 category
kolor 28 colour
o-|czek|-iwać 102 to expect, to await <czekać ~ASP:ipf #(faded)
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
metoda 29 method
traktować 11 to treat =potraktować
po-|jawiać 16 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 686 judge; referee <sądzić #judge|one who
chłop|-ak 17 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 23 use <użyć ~NOM:vn #(faded)|use
urząd 234 (government) office, authority; post
polecać 7 to recommend; to instruct, to order <polecić =polecić
koło 333 wheel; circle
po-|przed|-ni 46 previous, former <przed #(faded)||(adjective)
zastanawiać 66 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 626 field; area
kara 24 punishment, penalty, fine
drzewo 14 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 1 union
gwiazda 321 star
brak|-ować 196 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
marka 3 brand, make; mark (old currency)
krok 13 step, pace
energia 1 energy, power
płyta 19 record, disc, album; slab, panel
po-|przeć 185 to support, to back <przeć =popierać #along
Ukraina 6 Ukraine
wywiad 27 interview; intelligence (service)
życzyć 143 to wish (someone something)
portal 48 website, web portal
ból 289 pain, ache <boleć
dyrektor 32 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 33 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 5 normal; full-price (ticket) <norma ~INTL:alny
relacja 1 relationship; account, report
gospodar|-czy 26 economic <gospodarka #manager|(adjective)
ws-|par|-cie 23 support <wesprzeć ~NOM:vn #up
marzyć 107 to dream (of: o), daydream
służ|-yć 143 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 59 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 48 profile
dzien|-nik|-arz 31 journalist <dziennik ~SFX:arz
po-|dróż 68 journey, trip, travel <droga #along
za-|praszać 7 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 6 party; event
opozycja 1 opposition
model 48 model
u-|sunąć 115 to remove, to delete <sunąć =usuwać #away
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 21 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 1 function; post, role
sądz|-ić 119 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 260 faith, belief
baza 6 base, basis
ciężki 141 heavy; hard; serious (of an illness)
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
pełn|-ić 612 to perform (a duty), to hold (an office) <pełny ~VRB:ić
los 4 fate, lot; lottery ticket
kampania 1 campaign
ściana 6 wall
Ameryka 20 America
kasa 6 till, checkout, ticket office; money
przyczyna 6 cause, reason
o-|przeć 185 to lean, to base (on: na); (się) to resist <przeć =opierać #against
po-|wietrz|-e 99 air <wiatr #(faded)
klient 38 customer, client
kandydat 38 candidate, applicant
technologia 1 technology
gospodar|-ka 3 economy; management <gospodarz #manager|(activity)
wykon|-ywać 56 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 49 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 6 advertisement, advert; advertising
dokonać 33 to carry out, to make; to accomplish =dokonywać
teoria 1 theory
po-|równ|-ać 33 to compare <równać =porównywać #done
auto 104 car
trasa 6 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 30 surface; area <wierzch #along||(noun)
telewizja 1 television, TV
wynikać 116 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 21 result, effect, consequence
rosnąć 669 to grow, to rise, to increase =urosnąć
charakter 28 character, personality; nature
po-|święc|-ić 57 to devote, to sacrifice; to consecrate <święcić =poświęcać
dama 6 lady; queen (in cards)
tłumacz|-enie 2 translation; explanation <tłumaczyć ~NOM:vn
pasować 11 to fit, to suit, to match
Łódź 258 Łódź (city)
łódź 258 boat
test 86 test
spojrzeć 704 to look, to glance (at: na) =spoglądać
słaby 40 weak, poor
po-|czu|-cie 23 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
zwać 828 to call, to name
metr 72 metre
Poznań 106 Poznań (city)
opieka 20 care; custody, guardianship
z-|ginąć 189 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 6 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 6 play, fun, game; party <zabawić ~NOM:zero
mistrz 80 master, champion
obóz 218 camp
kanał 35 channel, canal; sewer
polegać 16 to rely (on: na); to consist (in: na)
liść 552 leaf
zdarzyć 98 (się) to happen, to occur =zdarzać
udo 281 thigh
mina 6 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 6 zone, area
za-|pewn|-ić 42 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 93 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 11 to organise, to arrange =zorganizować
Londyn 4 London
komputer 72 computer
piłka 3 ball; (piłka nożna) football
chuj 239 dick (vulgar)
medycz|-ny 0 medical <medycyna
robot 313 robot; (kitchen) food processor
kod 27 code
nieco 579 a little, somewhat, slightly <co
przestrzeń 128 space, expanse
osob|-isty 91 personal, private <osoba #|of …
gówno 195 shit, crap (vulgar)
religia 1 religion
có|-ż 449 well, oh well; what (emphatic) <co #what
dolar 158 dollar
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 64 tool, instrument
za-|groż|-enie 2 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 188 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 119 to govern, to rule, to be in charge <rząd #|(verb)
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 61 fan, admirer
papież 31 pope
zł|-o 824 evil, wrong, harm <zły
obiekt 9 object; building, facility
żart 9 joke
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
chronić 169 to protect (from: przed) =ochronić
u-|lubi|-ony 749 favourite <lubić ~PART:ny #done
s-|towarzysz|-enie 2 association, society <stowarzyszyć ~NOM:vn
Chiny 81 China
mapa 6 map
po-|par|-cie 23 support, backing <poprzeć ~NOM:vn
obcy 26 foreign, strange; a stranger
dzieło 309 work (of art), creation
mózg 13 brain
po-|twierdzić 50 to confirm <twierdzić =potwierdzać #done
cierpieć 447 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 6 platform
hasło 322 password; slogan; dictionary entry
akt 283 act; (birth) certificate; nude (in art)
rzeka 20 river
o-|puścić 79 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
produc|-ent 38 producer, manufacturer <produkować #|one who
ksiądz 541 (Catholic) priest
po-|szuk|-iwać 102 to search for, to seek <poszukać ~ASP:ipf
bawić 421 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 2 vote, voting <głosować ~NOM:vn
powod|-ować 11 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
o-|środek 22 centre (a place, an institution); resort <środek
skala 71 scale, extent
szczyt 9 peak, summit, top; rush hour
sala 71 hall, large room; (hospital) ward
wy-|jaśn|-ić 42 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
po-|z-|o-|stawać 379 to remain, to stay <pozostać =pozostać ~ASP:ipf
duch 249 spirit, ghost
dotrzeć 469 to reach, to get (to: do) =docierać
licz|-ny 5 numerous <liczyć ~ADJ:ny
Wrocław 268 Wrocław (a city in south-west Poland)
republika 20 republic
areszt|-ować 11 to arrest <areszt ~VRB:ować
kierować 11 to direct, to send; to manage; to drive =skierować
tradycja 1 tradition
blog 426 blog
sześć 207 six
piąt|-ka 3 a five (number, school mark); high five <piąty #|thing
powodzić 639 (się) to do well, to get on (in life) =powieść
opcja 1 option
dół 204 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
festiwal 48 festival
konferencja 1 conference
wyrok 13 sentence, verdict, judgement
gośc|-ić 499 to host, to entertain; to be a guest <gość =ugościć #|(verb)
z-|głos|-ić 95 to report, to submit; (się) to come forward <głosić =zgłaszać #done
czyn|-ić 169 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 12 Catholic <katolik ~ADJ:ski
palec 253 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
za-|rządzać 7 to manage, to run; to order <zarządzić
od-|bywać 7 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 2 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
martwić 209 to worry; (się) to be worried =zmartwić
niebo 14 sky, heaven
Paweł 611 a first name
album 4 album
w-|czes|-ny 127 early <czas ~ADJ:ny #in
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 90 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 5 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
peł|-nia 30 fullness; full moon <pełny ~SFX:place
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
po-|pierać 7 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
nie-|wielki 12 small, slight <wielki ~ADJ:neg
po-|równa|-nie 2 comparison <porównać ~NOM:vn
konkret|-ny 5 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
śmiać 724 (się) to laugh (at: z) =zaśmiać
palić 172 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
spółka 3 company, partnership
usta 325 mouth, lips
demokracja 1 democracy
ogień 225 fire; a light (for a cigarette)
masa 6 mass; lots, loads (of)
nienawidzić 119 to hate =znienawidzić
obserwować 11 to watch, observe; to follow (online) =zaobserwować
szeroki 719 wide, broad
Andrzej 88 a first name
za-|kończ|-enie 2 ending, conclusion <zakończyć ~NOM:vn
skóra 24 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 211 not much, not many, little <wiele
po-|w-|sta|-ły 53 that has arisen, formed, resulting <powstać #|||…-ed
u-|mieścić 79 to place, to put <mieścić =umieszczać #settled|place
liga 49 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
plac 55 square (in a town); yard, site
wy-|starczać 126 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
marz|-enie 2 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 816 to die, to pass away
plus 51 plus; advantage
u-|wierz|-yć 227 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
Hiszpania 1 Spain
wróg 774 enemy, foe
hotel 48 hotel
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
tło 120 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
wizyta 19 visit; appointment
siedem 688 seven
policj|-ant 38 policeman, police officer <policja #|one who
seks 4 sex (sexual activity)
miara 260 measure, measurement; extent
Żyd 395 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
cał|-ość 8 the whole, entirety <cały ~SFX:osc
za-|prosić 95 to invite <prosić =zapraszać #to a place
rozwijać 7 to develop; to unroll, to unfold <rozwinąć =rozwinąć
marsz 55 march
euro 60 euro
powodz|-enie 2 success; good luck! <powodzić ~NOM:vn
u-|rządz|-ić 50 to furnish, to arrange, to organise <rządzić =urządzać #into shape|order|(verb)
weekend 27 weekend
gaz 4 gas; accelerator (in a car)
Afryka 20 Africa
pacjent 38 patient
z-|woln|-ić 42 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make|free; slow
istot|-ny 5 essential, significant, relevant <istota ~ADJ:ny
dziedzina 6 field, area (of knowledge)
strach 74 fear, fright
pozytywny 5 positive
u-|wielbiać 263 to adore, to love <wielbić #(faded)
minąć 115 to pass, go by, be over =mijać
niesamowity 62 incredible, amazing; uncanny
moc|-ny 5 strong, powerful <moc ~ADJ:ny
skarb 4 treasure; (state) treasury
hala 71 large hall, sports hall; mountain pasture
śmiesz|-ny 5 funny, ridiculous <śmiech ~ADJ:ny
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
sejm 4 the Sejm (lower house of parliament)
parlament 9 parliament
transport 9 transport; shipment
typ|-owy 40 typical <typ ~ADJ:owy
stolica 25 capital (city)
ciąża 25 pregnancy
lider 32 leader
statek 21 ship
kawał|-ek 22 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 59 risk
maszyna 6 machine
komunik|-acja 1 communication; public transport <komunikować ~INTL:cja
Maria 1 a first name
strasz|-ny 5 terrible, awful; scary <strach ~ADJ:ny
gatunek 21 species; genre; kind, sort
emocja 1 emotion; excitement (in the plural)
przedsiębior|-stwo 14 company, business, enterprise <przedsiębiorca ~SFX:stwo
za-|trud|-n|-ić 42 to employ, to hire, to take on <trudnić =zatrudniać #done
funkcjon|-ować 37 to function, to work <funkcja ~VRB:ować
tweet 401 tweet
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
centr|-alny 0 central <centrum ~INTL:alny
s-|trat|-a 19 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 2 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 5 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 118 professor; secondary-school teacher
kariera 24 career
po-|stanowić 148 to decide, to resolve <stanowić =postanawiać #done|decide
prze-|rw|-a 6 break, pause, interval; gap <przerwać ~NOM:zero
idea 1 idea, concept
protest 86 protest
współ-|czes|-ny 127 contemporary, modern, present-day <czas ~ADJ:ny #together
dług 13 debt
powtarzać 7 to repeat; to revise (for a test) <powtórzyć =powtórzyć
właściwy 40 right, proper, appropriate
stopa 709 foot; rate (of interest, unemployment)
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 24 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 48 symbol
uderzyć 15 to hit, to strike =uderzać
z-|gromadz|-ić 50 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
lecz|-enie 2 treatment <leczyć ~NOM:vn
s-|potykać 7 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 6 analysis
u-|tworzyć 184 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 18 engine, motor <siła ~SFX:nik
istn|-ienie 2 existence <istnieć ~NOM:vn
powiat 337 county, district
bilet 9 ticket
flaga 49 flag
misja 1 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 127 modern <nowy ~CMP:compound #new||time
partner 32 partner
reforma 6 reform
warszaw|-ski 12 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
martwy 0 dead, lifeless
forum 58 forum
zadowolić 41 to satisfy, to please =zadowalać
prezent 9 present, gift
dziewczyn|-ka 3 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 1 publication <publikować ~INTL:cja
umierać 16 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 2 restriction, limit <ograniczyć ~NOM:vn
tracić 161 to lose; to waste =stracić
u-|sta|-l|-ić 41 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
koszt|-ować 37 to cost; to taste, try <koszt ~VRB:ować
biznes 4 business
prze-|wod|-nicz|-yć 107 to chair, to preside over <przewodnik #|||(verb)
kwiat 337 flower
dusza 25 soul
stop 4 stop, halt; alloy (of metals)
za-|interesowa|-nie 2 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 325 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 1 agency <agent #|(noun)
zbrodnia 30 serious crime, atrocity
etap 4 stage, phase
rak 70 cancer; crayfish
świadek 65 witness
struktura 24 structure
stal 200 steel
papier 28 paper
ślub 4 wedding, marriage; vow
za-|rząd 27 board, management <zarządzać ~NOM:zero
szczegół 35 detail
wy-|obraz|-ić 100 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
pas 51 belt; lane, strip; waist
biblioteka 20 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
kamień 106 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
start 9 start; take-off, launch
Włoch|-y 769 Italy <Włoch
złoto 104 gold
klimat 9 climate; atmosphere, mood
o-|siągnię|-cie 23 achievement <osiągnąć ~NOM:vn
standard 27 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cud 450 miracle, wonder
cecha 153 feature, trait, characteristic
szkol|-ić 721 to train, to instruct <szkoła =wyszkolić #|(verb)
u-|rządz|-enie 2 device, appliance <urządzić ~NOM:vn #into shape|order
rozum 4 reason, mind, intellect
decydować 109 to decide; (się) to make up one’s mind =zdecydować
administr|-acja 1 administration, management <administrować ~INTL:cja
sekunda 29 second (of time)
dum|-ny 5 proud (of: z) <duma ~ADJ:ny
gimnazjum 58 lower secondary school (until 2019)
proponować 11 to suggest, to propose, to offer =zaproponować
ciążyć 443 to weigh (on: na)
konflikt 9 conflict
ryba 6 fish
fundusz 69 fund, funds
japoń|-ski 12 Japanese <Japonia ~ADJ:ski
fund|-acja 1 foundation (an organisation) <fundować ~INTL:cja
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
galeria 1 gallery; shopping centre
za-|baw|-ny 5 funny, amusing <zabawa ~ADJ:ny
aplik|-acja 1 app, application; legal training <aplikować ~INTL:cja
chiń|-ski 12 Chinese <Chiny ~ADJ:ski
tren|-er 32 coach, trainer <trenować #|one who
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
liceum 58 secondary school (age 15 to 19)
twór|-ca 44 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 2 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 1 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 56 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
s-|pełn|-ić 42 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
mięso 14 meat
całk|-owity 62 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 1 consequence; consistency
kolej|-ka 3 queue; round (of games); small railway <kolej ~DIM:fn
dno 302 bottom (of the sea, a glass)
edyc|-ja 1 edition, round (of an event); editing <edytować #|(noun)
za-|skoczyć 15 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
instytut 9 institute
s-|pędzić 50 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 385 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
uczestnicz|-yć 107 to take part, to participate (in: w) <uczestnik #|(verb)
świadcz|-yć 78 to testify; to be a sign (of: o); to provide <świadek #|(verb)
doktor 32 doctor (medical or PhD)
przy-|być 366 to arrive, to come; to increase <być =przybywać #arriving
wiosna 391 spring (the season)
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 2 generation
katastrofa 6 disaster, catastrophe, crash
płeć 620 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
ton 4 tone, note
uchodź|-ca 44 refugee <uchodzić ~SFX:agent
reprezentować 11 to represent
cholera 24 damn!; cholera
fala 71 wave
chęć 8 wish, desire, willingness <chcieć
ramię 272 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 126 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 28 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
ćwiczyć 78 to practise, to exercise, to train =poćwiczyć
za-|mach 74 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
promować 11 to promote =wypromować
prowincja 1 province; the provinces
organ 4 organ (of the body); authority, body
tona 6 tonne, ton
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
wyrazić 100 to express =wyrażać
kryzys 4 crisis
czoło 457 forehead; front, head (of a line)
z-|godzić 822 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 40 thick, fat
następ|-ujący 26 following <następować ~PART:acy
inicjatywa 6 initiative
perspektywa 6 prospect, outlook; perspective
kość 334 bone; (plural) dice
oczywisty 91 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
wykona|-nie 2 performance, execution <wykonać ~NOM:vn
krzyczeć 540 to shout, scream =krzyknąć
s-|tworz|-enie 2 creature; creation <stworzyć ~NOM:vn
ekspert 38 expert
słodki 141 sweet; cute
odnaleźć 359 to find, to track down, to recover =odnajdywać
z-|musić 95 to force, to make (someone do something) <musieć =zmuszać #make
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
prze-|moc 68 violence, force <moc #over
równy 5 equal; even, level, flat
prezentować 11 to present, to show =zaprezentować
handel 508 trade, commerce
bez-|po-|średni 233 direct, immediate; straightforward <pośredni ~ADJ:neg
Tom 39 a man’s name
po-|bliż|-e 99 vicinity; (w pobliżu) nearby <bliski #by
spory 217 sizeable, considerable, fairly big
Adam 39 a first name
dbać 66 to take care (of: o), to care (about: o) =zadbać
wy-|miar 28 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 12 Spanish <Hiszpania ~ADJ:ski
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 86 context
zero 213 zero, nil
rejon 4 area, district, region
film|-owy 0 film-, cinematic <film ~ADJ:owy
za-|ufać 230 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
zamek 368 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 59 phenomenon <zjawić #||(noun)
u-|twór 75 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 7 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 48 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 19 offer; range (of goods, services)
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
tom 4 volume (a book in a set)
idiota 124 idiot
ruszyć 15 to set off, to start; to move, to touch =ruszać
za-|sług|-iwać 804 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 92 to disappear, to vanish <niknąć =znikać
osiem 601 eight
dach 74 roof
zamierzać 262 to intend, to be going to
spodziewać 7 (się) to expect
szkol|-enie 2 training (course) <szkolić ~NOM:vn
ucho 743 ear; handle (of a cup)
ofer|-ować 11 to offer <oferta =zaoferować ~VRB:ować
pokonać 33 to defeat, to beat, to overcome =pokonywać
wzór 75 pattern, design; model; formula
statystyka 20 statistics
niszczyć 78 to destroy, damage, ruin =zniszczyć
budżet 9 budget
demokrat|-yczny 5 democratic <demokracja ~INTL:yczny
status 4 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 50 to visit =odwiedzać
u-|ciec 744 to run away, to escape <ciec =uciekać #away
teatr 28 theatre
aktor 32 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadzać 66 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf
sto 708 a hundred
dziwić 483 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
temperatura 24 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
o-|ceniać 7 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf
bok 13 side
rośl|-ina 6 plant <rosnąć #|(noun)
procent 646 per cent, percentage; interest
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 129 Israel
wspóln|-ota 19 community, commonwealth <wspólny
zawrzeć 185 to conclude (a deal); to include =zawierać
wło|-ski 12 Italian <Włoch ~ADJ:ski
medal 48 medal
o-|kreśl|-enie 2 term, expression <określić ~NOM:vn
czyn|-nik 18 factor; (chemical) agent <czynny ~SFX:nik
ochota 19 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 645 to desire, to wish, to long for
planeta 19 planet
o-|świadcz|-yć 227 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
brytyj|-ski 12 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 12 Ukrainian <Ukraina ~ADJ:ski
lekki 547 light (not heavy), slight, mild
cykl 454 cycle; series
pozbawić 45 to deprive (of something) =pozbawiać
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
śląsk|-i 12 Silesian <Śląsk
mila 71 mile
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 66 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
literatura 24 literature
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 2 management <zarządzać ~NOM:vn
znacz|-ny 5 considerable, substantial <znak ~ADJ:ny
ostry 362 sharp; hot, spicy; severe, acute
jajo 251 egg; testicle (informal)
cud|-owny 5 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 51 nose
gej 88 gay man
krzyż 54 cross; lower back
po-|radz|-ić 304 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
ślad 27 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
myśl|-enie 2 thinking <myśleć ~NOM:vn
imigr|-ant 38 immigrant <imigrować #|one who
po-|siada|-nie 2 possession <posiadać ~NOM:vn
gorący 498 hot; ardent, heartfelt
zima 6 winter
rezultat 9 result, outcome
po-|ruszać 7 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf #done|move
skupić 45 to gather, to focus; (się) to concentrate =skupiać
Paryż 181 Paris
kontrol|-ować 11 to check, to control <kontrola =skontrolować ~VRB:ować
rewolucja 1 revolution
dłoń 464 hand, palm
kwota 19 amount, sum (of money); quota
przy-|gotowa|-nie 2 preparation <przygotować ~NOM:vn
wstyd 27 shame, embarrassment
przedsiębiorca 44 entrepreneur, business owner
sugerować 11 to suggest, to imply =zasugerować
plecy 87 back (of the body)
szczegól|-ny 5 special, particular <szczegół ~ADJ:ny
obywatel|-ski 12 civic, civil, citizen’s <obywatel ~ADJ:ski
prze-|rwać 101 to interrupt, to break off, to stop <rwać =przerywać #through
rocz|-n|-ica 25 anniversary <roczny #||thing
Jacek 65 a man’s name
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
ciemny 5 dark; (informal) dim, ignorant
tajemn|-ica 25 secret, mystery <tajemny #|thing
głęboki 492 deep, profound
różn|-ić 387 to make different; (się) to differ (from: od) <różny ~VRB:ić
pusty 91 empty, hollow
szereg 13 row, series; a number (of)
dział|-acz 31 activist; (party, sports) official <działać ~SFX:agent
polecić 57 to recommend; to instruct, to order =polecać
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 66 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
cud|-o 451 a marvel, a beauty <cud
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
humor 28 mood; humour (poczucie humoru: sense of humour)
wy-|kształc|-ić 57 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
norma 6 norm, standard
po-|lecieć 372 to fly, to go by plane; to rush off <lecieć =lecieć #off
port 9 port, harbour
towarzysz|-yć 107 to accompany, to go with <towarzysz #|(verb)
przekona|-nie 2 conviction, belief <przekonać ~NOM:vn
fotografia 1 photograph, photography
dziesięć 207 ten
korzyść 8 benefit, advantage
po-|zdrawiać 111 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf
Moskwa 6 Moscow
mur 28 wall (of brick or stone)
news 235 news item, piece of news
trybunał 35 tribunal, court
wy-|zwać 101 to challenge; to call names, to insult <zwać =wyzywać #out
szanować 11 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 55 tournament
ząb 810 tooth
płac|-a 25 pay, wages, salary <płacić
wy-|buch 74 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
ekipa 6 team, crew
wy-|wołać 33 to cause, to trigger; to call out <wołać =wywoływać #out
taniec 255 dance, dancing
populacja 1 population
za-|pewniać 7 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf
lew|-o 14 left (w lewo: to the left) <lewy
most 86 bridge
ekran 4 screen
przód 654 front
zdarz|-enie 2 incident, occurrence <zdarzyć ~NOM:vn
jezioro 213 lake
Śląsk 18 Silesia
wy-|zwa|-nie 2 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 26 air, flight, aviation <lotnik
metro 213 underground, metro
Ela 310 a woman’s name <Elżbieta
prze-|trwać 110 to survive, to last, to endure <trwać #through
olimpij|-ski 12 Olympic <olimpiada ~ADJ:ski
deszcz 69 rain
set|-ka 3 hundred, group of a hundred <sto #|thing
od-|wołać 33 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
z-|gromadz|-enie 2 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 35 signal; tone (on the phone)
prąd 27 electricity, current; trend
Michał 179 a first name
Azja 1 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
śmieć 726 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
nie-|zły 582 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
mylić 172 to confuse, mix up; (się) to be wrong =pomylić
kocha|-nie 2 darling, love <kochać ~NOM:vn
po-|szuk|-iwa|-nie 2 search <poszukiwać ~NOM:vn
obraz|-ek 22 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 5 necessary, essential
o-|głosz|-enie 2 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 7 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 68 guard, watch; (fire) brigade
wy-|brzeż|-e 99 coast, seaside, shore <brzeg #out
atmosfera 24 atmosphere
postępowa|-nie 2 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 55 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 159 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
pilot 38 pilot; tour guide; remote control
scenariusz 54 script, screenplay; scenario <scena
informować 11 to inform =poinformować
mail 287 email
kręcić 161 to turn, spin; to shoot (a film); (się) to spin, go round =zakręcić
atak|-ować 11 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 115 to develop; to unroll, to unfold =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
narzekać 66 to complain (about: na), moan
blok 13 block; block of flats; pad (of paper)
żądać 7 to demand =zażądać
za-|stosowa|-nie 2 application, use <zastosować ~NOM:vn
istota 19 essence; being, creature
groz|-ić 502 to threaten <groza =zagrozić #|(verb)
drobny 5 small, fine; minor
po-|rozumieć 633 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
prze-|bywać 16 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 2 trust <zaufać ~NOM:vn
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 229 a first name
po-|pełn|-ić 42 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 1 term of office
produk|-ować 11 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 38 agent; spy, secret agent
obawiać 262 (się) to be afraid, fear
kontynuować 11 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
środk|-owy 0 middle, central <środek ~ADJ:owy
argument 9 argument, reason (for or against)
współ-|prac|-ować 109 to cooperate, to work together <pracować #together
Dania 1 Denmark
u-|szkodz|-ić 50 to damage, to injure <szkodzić =uszkadzać #done
twierdza 25 fortress, stronghold
wizja 1 vision
kupa 6 heap, pile; poo
kojarzyć 78 to associate; to know, to recognise =skojarzyć
od-|zyskać 33 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 759 wind
życz|-enie 2 wish <życzyć ~NOM:vn
towar 28 goods, product, commodity
na-|uczać 7 to teach (formal) <nauczyć =nauczyć ~ASP:ipf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
u-|moż|-liw|-iać 16 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 31 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
realiz|-acja 1 carrying out, implementation, execution <realizować ~INTL:cja
kadra 24 staff, personnel; national team
kilkanaście 308 a dozen or so (11 to 19) <kilka
wy-|chować 33 to bring up, to raise <chować =wychowywać #to the end|rear
we-|zwać 101 to summon, to call <zwać =wzywać #up
po-|wieść 8 novel <powiedzieć
konstruk|-cja 1 construction, structure <konstruować ~INTL:cja
Janusz 88 a man’s name
koleś 532 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 55 palace
tłum 4 crowd
wideo 60 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
kapitan 39 captain
oficer 118 officer (military, police)
spokoj|-ny 5 calm, quiet, peaceful <spokój ~ADJ:ny
wy-|tłumacz|-yć 15 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
wyraz 4 word; expression <wyrazić
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 44 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 3 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 6 the press; (printing) press
Indie 178 India
poraż|-ka 3 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 3 T-shirt, sports shirt <koszula ~DIM:fn
Węgr|-y 756 Hungary <Węgier
ratować 11 to save, to rescue =uratować
Tomasz 80 a first name
Australia 1 Australia
ścieżka 3 path, track
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
s-|pędzać 7 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 754 coal; carbon
popul|-arn|-ość 8 popularity <popularny ~SFX:osc
Meksyk 13 Mexico; Mexico City
wyrażać 7 to express <wyrazić =wyrazić
wizerunek 21 image, likeness
Krzysztof 39 a first name
matematyka 20 mathematics, maths
późny 5 late
u-|do-|wod|-n|-ić 42 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 2 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
po-|wołać 33 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
o-|pierać 7 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 2 expectation <oczekiwać ~NOM:vn
kilometr 72 kilometre <metr
wątpić 209 to doubt, to have doubts (about: w) =zwątpić
Wisła 767 the Vistula (a river)
s-|palić 41 to burn, to burn down <palić =spalać #down|burn
wybaczyć 15 to forgive, to excuse =wybaczać
sektor 72 sector
mieszać 7 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 20 graphics, graphic art; print
terytorium 58 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 2 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 2 statement <oświadczyć ~NOM:vn
tablica 25 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
roz-|miar 28 size, dimension, extent <miara #(faded)
wy-|cofać 33 to withdraw, to pull out <cofać =wycofywać #out
wy-|bor|-ca 44 voter <wybory ~SFX:agent
po-|jedyn|-czy 26 single, individual; singular <jeden #one by one||(adjective)
s-|pełniać 7 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 32 public prosecutor
księżyc 181 moon
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
bram|-ka 3 goal (in sport); small gate <brama ~DIM:fn
po-|praw|-a 6 improvement <poprawić ~NOM:zero
po-|wiedz|-enie 2 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
śledz|-ić 119 to follow, to track, to spy on <ślad #|(verb)
żydow|-ski 12 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 21 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 676 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 44 winner, victor <zwyciężyć ~SFX:agent
generał 179 general (an army officer)
tor 28 track, lane; path, course
ode-|jś|-cie 23 departure <odejść ~NOM:vn
wy-|pełn|-ić 42 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
finał 35 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
cisz|-a 25 silence, quiet <cichy
twardy 294 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 1 England
akt|-ywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 119 to wake, to arouse; (się) to wake up =obudzić
u-|kończ|-yć 15 to finish, to complete <kończyć =kończyć #done
skutecz|-ny 5 effective <skutek ~ADJ:ny
Grecja 1 Greece
reprezent|-acja 1 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
z-|męcz|-yć 15 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
lin|-ka 3 thin rope, cable <lina ~DIM:fn
bajka 3 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 28 cup (a trophy), goblet
tragedia 1 tragedy
podziać 624 to mislay; (się) to get to, to vanish =podziewać
kłamać 306 to lie, tell lies =skłamać
organiz|-ator 32 organiser <organizować #|one who
Julia 1 a first name
bomba 6 bomb
Rosj|-anin 171 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 230 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 39 a man’s name
przerażać 126 to terrify, to scare, to horrify <przerazić =przerazić
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
za-|wiesić 95 to hang up; to suspend <wieszać =zawieszać #for keeps
komputer|-owy 0 computer- <komputer ~ADJ:owy
do-|wol|-ny 5 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
sekcja 1 section, department; post-mortem
spór 75 dispute, argument <spierać
Lech 80 a man’s name
kodeks 4 code (of laws or rules)
reguła 121 rule, principle
Szwecja 1 Sweden
procedura 24 procedure
finans|-ować 11 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 288 Belarus
o-|płat|-a 19 fee, charge <opłacić ~NOM:zero
u-|śmiech 74 smile <uśmiechnąć ~NOM:zero
dziki 480 wild, savage
zyskać 33 to gain, to win; to profit =zyskiwać
Berlin 51 Berlin
o-|pór 75 resistance, opposition <oprzeć ~NOM:zero
podlegać 16 to be subject to, to come under
lina 6 rope, cable
ob-|sług|-a 49 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 565 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 2 understanding <zrozumieć ~NOM:vn
przywódca 44 leader
z-|niszcz|-enie 2 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 2 exercise <ćwiczyć ~NOM:vn
żółty 150 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
ciepł|-o 120 warmth, heat <ciepły
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 19 debate
skrzydło 120 wing
zasób 168 resource, stock, supply
pacz|-ka 3 packet; parcel; group of friends <paka ~DIM:fn
o-|graniczać 7 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
sięgać 66 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciw|-ieństwo 14 opposite, contrast <przeciwny ~SFX:stwo
medycyna 6 medicine (the science)
za-|rejestr|-ować 10 to register, to record <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 14 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 51 Szczecin (a port city)
przy-|gotow|-ywać 56 to prepare, to get ready <przygotować =przygotować ~ASP:ipf
motyw 4 motive; motif, theme
muzułmanin 350 Muslim
rasa 6 race (of people); breed
wada 29 fault, defect, drawback
ruszać 7 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 2 teaching <nauczać ~NOM:vn
uniknąć 389 to avoid, to escape =unikać
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
głup|-ota 19 stupidity, foolishness <głupi
moda 93 fashion
wnętrze 64 interior, inside
izba 6 chamber, house (of parliament); room
wier|-ny 5 faithful, loyal <wiara ~ADJ:ny
zastanowić 805 to make (someone) think; (się) to think over =zastanawiać
ostatecz|-ny 5 final, ultimate <ostatek ~ADJ:ny #the last
na-|piąć 574 to tighten, tense <piąć =napinać #|stretch
obaw|-a 6 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 206 finance, finances
z-|bliżać 16 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf
realny 5 real, actual; realistic, feasible
spodnie 159 trousers
widz 80 viewer, spectator <widzieć
mucha 153 fly (an insect); bow tie
dostarczać 7 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 136 to catch, to grab <łapać =łapać ~ASP:pf
s-|podobać 117 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 24 pension, retirement <emeryt #|-ure
infra-|struktur|-a 24 infrastructure <struktura #below
fałsz|-ywy 40 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 32 editor, journalist <redagować #|one who
aborcja 1 abortion
aspekt 9 aspect
książę 542 prince, duke
Brazylia 1 Brazil
show 324 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
trening 13 training, practice, workout <trenować
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
cień 106 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 168 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 5 artificial, fake, false <sztuka ~ADJ:ny
do-|czekać 110 to live to see; (się) to wait and finally get <czekać #as far as
logo 60 logo
Holandia 1 the Netherlands, Holland
gorąc|-o 318 heat; hot (of weather), warmly <gorący
dostarczyć 15 to deliver, to supply, to provide =dostarczać
u-|trat|-a 19 loss <utracić ~NOM:zero
powyż|-szy 113 the above, given above <powyżej #|of …
gen 4 gene
burza 25 storm, thunderstorm
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 3 bathroom <łaźnia ~DIM:fn
kłopot 9 trouble, problem
słyn|-ny 5 famous, renowned <słynąć ~ADJ:ny
placówka 3 institution, facility; (diplomatic) post
info 60 info <informacja
Grzegorz 80 a man’s name
kontrakt 9 contract
Lublin 51 Lublin (a city in eastern Poland)
wiersz 54 poem, verse; line (of text)
pizza 25 pizza
Korea 1 Korea
filozofia 1 philosophy
publikować 11 to publish =opublikować
po-|roz-|mawi|-ać 110 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
roz-|szerz|-yć 15 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
Turcja 1 Turkey
danie 2 dish, course (of a meal)
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 24 letter (of the alphabet)
nie-|zwykły 53 unusual, extraordinary <zwykły ~ADJ:neg
kula 71 ball (sphere); bullet; crutch
nóż 585 knife
kryt|-yk 17 critic, reviewer <krytyka
kieszeń 128 pocket
szlak 13 trail, route
butelka 3 bottle
po-|mieścić 79 to hold, to accommodate, to fit <mieścić =mieścić #done
szczery 715 sincere, honest, frank
znacz|-ący 26 significant, meaningful <znaczyć ~PART:acy #mean
strój 90 outfit, dress, costume
trend 27 trend
jesień 128 autumn
dal 200 the distance; (skok w dal) long jump
bzdura 24 nonsense, rubbish
anioł 415 angel
branża 25 industry, line of business
faza 6 phase, stage
czyn 4 act, deed, action
baba 6 (often rude) woman, old woman
litera|-cki 12 literary <literat ~ADJ:ski
żal 55 regret, sorrow; grudge
biskup 61 bishop
koment|-ować 11 to comment on <komentarz =skomentować ~VRB:ować
modlić 571 (się) to pray =pomodlić
za-|chęcać 7 to encourage <zachęcić =zachęcić ~ASP:ipf
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
przyjazn|-y 655 friendly <przyjaźń
Marcin 39 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 6 gate, gateway
pan|-n|-a 160 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 19 mark, score; (diplomatic) note
potęż|-ny 5 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 7 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 3 princess <książę ~SFX:fem
arab|-ski 12 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
przyjaźń 128 friendship
ob-|rażać 7 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 109 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 53 constant, continuous <ciągnąć #|…-ed
Syria 1 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 1 collection
cytat 9 quotation, quote <cytować
po-|żar 28 fire, blaze <żar #all over
o-|tocz|-enie 2 surroundings <otoczyć ~NOM:vn
świeży 730 fresh, recent
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 21 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 21 meal <posilić ~NOM:ek
barwa 6 colour, shade; tone (of a voice)
ciasto 442 cake; dough, pastry
pasażer 118 passenger
prezyden|-cki 12 presidential <prezydent ~ADJ:ski
duma 6 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
wirus 138 virus
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
nastrój 90 mood, atmosphere <nastroić
królew|-ski 12 royal, king’s <król ~ADJ:ski
autor|-ka 3 author (a woman) <autor ~SFX:fem
gram 51 gram
departament 9 department (of a ministry)
odwiedzać 7 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 74 laughter, laugh <śmiać
przygoda 93 adventure
godny 5 worthy, dignified
kąt 145 corner; angle
propaganda 29 propaganda
szok 13 shock
legenda 29 legend; key (to a map)
przyjaźn|-ić 656 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
tempo 14 pace, speed, tempo
cal 129 inch
laska 3 walking stick, cane; babe (slang)
wy-|stąp|-ienie 2 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 2 education (what one has) <wykształcić ~NOM:vn
islam 4 Islam
Kanada 29 Canada
towarzysz 31 companion; comrade
gwałt 9 rape; violence
autor|-stwo 14 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 2 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 2 statement, assertion <stwierdzić ~NOM:vn
maska 3 mask; bonnet (of a car)
wy-|obrażać 7 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf
mają|-tek 21 property, estate, fortune <mieć ~NOM:ek
wy-|jaśniać 7 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić ~ASP:ipf
wy-|nagrodzić 50 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
kopia 1 copy
chłop 435 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 52 small town <miasto ~DIM:fn
wieża 25 tower; rook (in chess)
za-|mieszkać 33 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 2 employment <zatrudnić ~NOM:vn
trzeć 307 to rub, to grate =zetrzeć
szary 217 grey; drab, ordinary
pokład 27 deck; (na pokładzie) on board; (coal) seam
dziewięć 207 nine
sms 697 text message
pozwol|-enie 2 permission, permit <pozwolić ~NOM:vn
trafiać 16 to hit (a target); to get to, to end up <trafić =trafić
na-|pię|-cie 23 tension; voltage <napiąć ~NOM:vn #|stretch
defini|-cja 1 definition <definiować ~INTL:cja
ciśn|-ienie 2 pressure, blood pressure <cisnąć ~NOM:vn
okropny 5 terrible, awful, horrible
u-|ciecz|-ka 3 escape, flight <uciec ~NOM:ek
ekonomia 1 economics
u-|jawn|-ić 42 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 31 officer (of the police or a similar service) <funkcja
grzech 74 sin
Stanisław 39 a first name
powtórzyć 15 to repeat; to revise (for a test) =powtarzać
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 5 exact, precise; thorough
koncepcja 1 concept, idea, plan
unikać 7 to avoid <uniknąć =uniknąć
do-|rosnąć 468 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 12 Christian <chrześcijanin ~ADJ:ski
turysta 43 tourist
u-|bez-|piecz|-yć 15 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
dwór 75 manor house; court; (na dworze) outside
kompleks 4 complex
nie-|spodzi|-anka 3 surprise <spodziewać ~NOM:ek #not
strzał 35 shot <strzelić
załoga 180 crew, staff, workforce
po-|zbyć 641 (się) to get rid of <zbyć =pozbywać #done
Józef 39 a first name
prokurat|-ura 24 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 178 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 180 floor
klatka 3 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
ze-|trzeć 818 to wipe off, to rub out; to grate <trzeć =ścierać #off
emi|-sja 1 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 1 coalition
złodziej 825 thief
bateria 1 battery; mixer tap
wrog|-i 248 hostile, enemy <wróg
front 9 front, front line
wzrok 13 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
u-|czyn|-ić 94 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 403 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
Włoch 240 Italian (a man)
dążyć 143 to strive (for: do), to aim (at: do)
żreć 833 to scoff, to gobble; to eat (of animals) =zeżreć
wy-|jaśn|-ienie 2 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 14 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
honor 28 honour
u-|ruch|-om|-ić 45 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 21 thread, plot, strand
toczyć 78 to roll; to wage (war); (się) to go on =potoczyć
róg 228 corner; horn
krąg 536 circle, ring
temat|-yka 20 subject matter, themes <temat ~INTL:yka
terapia 1 therapy, treatment
miliard 348 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 171 a Christian
rekord 27 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 2 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 52 egg <jajo ~DIM:fn
piętro 125 floor, storey
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
depresja 1 depression
o-|kręg 13 district; (electoral) constituency <krąg #around
grec|-ki 12 Greek <Grecja ~ADJ:ski
Franciszek 65 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 72 television set, TV <telewizja #|thing that
kradz|-ież 68 theft, stealing <kraść #|(noun)
autor|-ski 12 author’s, copyright; original <autor ~ADJ:ski
pierś 314 breast, chest
kryt|-yk|-ować 11 to criticise <krytyka =skrytykować ~VRB:ować
metal 48 metal; heavy-metal fan (slang)
do-|wód|-ca 44 commander <dowodzić ~SFX:agent
ufać 66 to trust =zaufać
lokaliz|-acja 1 location, site; locating <lokalizować ~INTL:cja
msza 182 mass (in church)
nadzór 75 supervision, oversight
za-|pach 74 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
przeć 648 to push, to press (for: do)
prezent|-acja 1 presentation <prezentować ~INTL:cja
charakteryst|-yczny 5 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 24 final secondary-school exam
o-|garnąć 108 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around|gather
od-|nies|-ienie 2 reference <odnieść ~NOM:vn
kibic 88 fan, supporter (of a team)
prze-|wid|-ywać 56 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
gabinet 9 office, study; doctor’s surgery; cabinet
kopać 156 to dig; to kick =wykopać
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 524 several dozen (20 to 99) <kilka
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 81 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
zlecić 57 to commission, to assign, to order (work) =zlecać
targ 13 market; (in the plural) trade fair
kongres 4 congress, convention
obydwa 588 both <dwa
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 24 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 30 power station, power plant <elektryczny ~SFX:place
u-|praw|-n|-ić 42 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
bar 28 bar, snack bar
kapitał 35 capital (money)
za-|palić 41 to light, to switch on; to have a smoke <palić =zapalać #starting|burn
dol|-ina 6 valley <dół #|(noun)
adwokat 38 lawyer, barrister
rzeczyw|-isty 91 real, actual <rzecz #|(adjective)
inteligent|-ny 5 intelligent, clever <inteligencja ~ADJ:ny
runda 29 round (in sport, of talks)
blok|-ować 11 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 121 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 3 dress <suknia ~DIM:fn
dekada 29 decade
regul|-acja 1 regulation, adjustment <regulować ~INTL:cja
Jerzy 514 a first name
rejestr 28 register, record
komplet|-ny 5 complete, total <komplet ~ADJ:ny
obiet|-nica 25 promise <obiecać #|thing
po-|rwać 101 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 556 tear, teardrop
po-|mieszcz|-enie 2 room, space <pomieścić ~NOM:vn
cmentarz 54 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 1 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 1 substance
u-|bez-|piecz|-enie 2 insurance <ubezpieczyć ~NOM:vn
skupiać 66 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 56 to carry out, to make; to accomplish <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
piekło 270 hell
plik 13 (computer) file; bundle, wad
u-|suwać 7 to remove, to delete <usunąć =usunąć ~ASP:ipf
prać 644 to wash (clothes) =wyprać
rejestr|-acja 1 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 2 suffering <cierpieć ~NOM:vn
wz-|moc|-n|-ić 42 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
za-|pewn|-ienie 2 assurance <zapewnić ~NOM:vn
gdańsk|-i 12 of Gdańsk <Gdańsk
u-|woln|-ić 42 to free, to release <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 32 (film, theatre) director
sekretarz 31 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 7 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 42 to make available, to share <dostępny =udostępniać ~VRB:ić #make
prze-|kraczać 7 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf
wy-|bit|-ny 5 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 1 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 4 Rome
malować 11 to paint; (się) to put on make-up =namalować
willa 71 villa, detached house
z-|więk|-sz|-ać 7 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 6 layer; (social) class
łapać 156 to catch, to grab =złapać
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 1 licence
spojrz|-enie 2 look, glance <spojrzeć ~NOM:vn
parafia 1 parish
pas|-ek 22 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 476 twenty
morder|-ca 44 murderer, killer <mordować ~SFX:agent
u-|za-|sad|-n|-ić 42 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
obiec|-ywać 354 to promise <obiecać =obiecać ~ASP:ipf
urocz|-y 26 charming, lovely <urok
suchy 336 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 319 to congratulate =pogratulować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
o-|drob|-ina 6 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
z-|god|-ny 5 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 140 pig; swine (a person)
po-|łoż|-enie 2 location, position <położyć ~NOM:vn
kół|-ko 52 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
milczeć 216 to be silent, say nothing
reagować 37 to react, to respond (to: na) =zareagować
Mateusz 88 a first name
język|-owy 0 language-, linguistic <język ~ADJ:owy
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
mem 4 meme
Egipt 9 Egypt
brzuch 154 stomach, belly
zapas 4 supply, stock, reserve
walić 172 to bang, to hit; (się) to collapse =walnąć
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
cen|-ny 5 valuable, precious <cena ~ADJ:ny
technikum 58 technical secondary school
eksperyment 9 experiment
ulec 748 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
o-|cen|-ić 94 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 45 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
tył|-ek 22 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 29 counter (in a shop)
interpret|-acja 1 interpretation <interpretować ~INTL:cja
katolik 17 Catholic (a person)
zdolny 5 able, gifted; capable (of: do)
uderz|-enie 2 blow, hit, stroke <uderzyć ~NOM:vn
pod-|kreślić 41 to emphasise, to stress; to underline <kreślić =podkreślać #under
zdoby|-wać 7 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf #|keep …ing
prze-|słuchać 33 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
s-|tar|-cie 23 clash <zetrzeć ~NOM:vn #together
nastolatek 65 teenager
dramat 9 drama; tragedy
z-|woln|-ienie 2 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 65 uncle <wuj #|little, fondly
głód 63 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 684 senator <senat #|one who
łeb 555 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
płacz 55 crying, weeping <płakać
krzywda 29 harm, wrong, injustice
szyja 193 neck
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 3 two, number two; pair <dwa #|thing
węgier|-ski 12 Hungarian <Węgier ~ADJ:ski
u-|zbro|-ić 167 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
autostrada 29 motorway
frank 70 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
tłumić 139 to suppress, to stifle, to muffle =stłumić
plot|-ka 3 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 747 beloved, favourite <kochać ~PART:ny #done
s-|pytać 33 to ask <pytać =pytać #done
potencjał 35 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 2 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 110 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
żal|-ić 829 (się) to complain, to pour out one’s grief <żal #|(verb)
samot|-ny 5 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 11 to ignore =zignorować
tęsknić 387 to miss, to long (for: za) =zatęsknić
Czech 240 a Czech
zegar|-ek 22 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce <niski =obniżać ~VRB:ić #make|low
singiel 690 single person; single (record)
lis 320 fox; sly person
z-|głaszać 7 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf
oblicze 587 face (literary); (w obliczu) in the face of
słychać 34 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 26 children’s, child’s; childlike <dziecko
róża 25 rose
wilk 70 wolf
senat 9 senate, upper house of parliament
do-|ceniać 7 to appreciate, to value <docenić =docenić ~ASP:ipf
drewno 195 wood, timber
stres 4 stress
za-|burz|-enie 2 disorder <zaburzyć ~NOM:vn
mazowie|-cki 12 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 50 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 6 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 12 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 2 conscience
po-|starać 374 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 2 equipment <wyposażyć ~NOM:vn
remont 9 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 26 feminine, female, women’s <kobieta
kwalifik|-acja 1 qualification <kwalifikować ~INTL:cja
poeta 124 poet
dystans 194 distance; detachment, reserve
święt|-ować 11 to celebrate <święto ~VRB:ować
u-|rodz|-enie 2 birth <urodzić ~NOM:vn
obiecać 355 to promise =obiecywać
Wojciech 80 a first name
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
z-|dążyć 812 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 16 to beg, to implore
do-|jś|-cie 23 access, approach <dojść ~NOM:vn
u-|kry|-cie 23 hiding, concealment <ukryć ~NOM:vn
okręt 9 ship, warship
morda 29 muzzle, snout; gob (rude)
banda 29 gang, bunch
Mikołaj 330 a man’s name; Santa Claus
polować 109 to hunt (for: na) =upolować
federacja 1 federation
łapa 6 paw; hand, mitt (informal)
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 24 scandal, shady affair
akceptować 11 to accept, to approve =zaakceptować
Francuz 61 Frenchman <Francja
korzeń 106 root
po-|z-|o-|staw|-ić 45 to leave, to leave behind <zostawić =pozostawiać #behind
sól 701 salt
moralny 5 moral
lokal 48 premises; bar, restaurant
końc|-owy 0 final, closing <koniec ~ADJ:owy
oper|-ator 32 operator (of a machine, a camera, a network) <operować #|one who
postrzegać 7 to perceive, to see (as: jako) <postrzec =postrzec
u-|zależ|-n|-ić 42 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
terror|-ysta 43 terrorist <terror ~INTL:ista
u-|grup|-owanie 2 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 1 review (of a book, a film)
pasja 1 passion
u-|ży|-tek 21 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 2 requirement <wymagać ~NOM:vn
domagać 66 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
zwyczaj 55 habit, custom
sam|-o-|dziel|-ny 5 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 796 to run out, to be missing <braknąć =brakować
kolor|-owy 40 colourful, coloured <kolor ~ADJ:owy
dar 28 gift; talent
puścić 79 to let go, to release; to play (music) =puszczać
przy-|czyn|-ić 223 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 733 bag
Gdynia 30 Gdynia (a port city)
do-|tykać 7 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 2 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 172 to praise; (się) to boast, to show off =pochwalić
korporacja 1 corporation, large company
gol 316 goal (in sport)
ob-|razić 100 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
echo 251 echo
taśma 6 tape, band; (conveyor) belt
bad|-awczy 26 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 20 epoch, era, age
róż|-owy 40 pink <róża ~ADJ:owy
prze-|szkod|-a 93 obstacle, hindrance <przeszkodzić ~NOM:zero
wielkopols|-ki 12 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
kosmos 4 outer space, cosmos
akademi|-cki 12 academic, university <akademia ~ADJ:ski
na-|ruszyć 15 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przeciętny 5 average, ordinary, mediocre
wy-|różn|-ić 42 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
fabuła 121 plot, story (of a film or book)
referendum 58 referendum
inspir|-acja 1 inspiration <inspirować ~INTL:cja
Bydgoszcz 291 Bydgoszcz (a city in Poland)
magia 1 magic
wy-|woł|-ywać 56 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 7 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 374 to manage (to do something)
serwer 72 server (computer)
toler|-ancja 1 tolerance <tolerować ~INTL:cja
Białystok 422 Białystok (a city in eastern Poland)
biblia 1 the Bible
żałos|-ny 127 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 1 closing down, liquidation, removal <likwidować ~INTL:cja
lew 551 lion
za-|łoż|-yciel 122 founder <założyć ~SFX:agent
za-|prosz|-enie 2 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
olej 597 oil (for cooking, for an engine)
równ|-ość 8 equality <równy ~SFX:osc
elita 19 elite
z-|muszać 7 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
przed-|się|wziąć 649 to undertake <wziąć #before|self|take
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 65 marshal; speaker (of parliament)
ster|-ować 11 to steer, to control <ster ~VRB:ować
polec|-enie 2 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over|master
doba 170 24 hours, day and night; era
wy-|różniać 7 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf
za-|bez-|piecz|-enie 2 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 1 ideology
dieta 19 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
zbior|-nik 18 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 2 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 2 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 578 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 122 (insulting) moron, idiot
start|-ować 37 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 1 update, updating <aktualizować ~INTL:cja
nastolat|-ka 3 teenager (a girl) <nastolatek ~SFX:fem
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 83 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 23 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 7 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 16 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
od-|dych|-ać 16 to breathe <dech =odetchnąć #(faded)||(verb)
pra|-nie 2 laundry, washing <prać ~NOM:vn
zwyczaj|-ny 5 ordinary, usual, common <zwyczaj ~ADJ:ny
kiepski 12 lousy, poor, bad
Karol 80 a man’s name
przysięgać 36 to swear, to vow <przysiąc =przysiąc
delikatny 5 delicate, gentle
osobny 0 separate
u-|kraść 390 to steal <kraść =kraść ~ASP:pf
ze-|rwać 101 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
świąt|-ynia 140 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 7 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 25 the left (in politics) <lewy #|thing
gala 71 gala, awards ceremony
nud|-ny 5 boring, dull <nuda ~ADJ:ny
masło 322 butter
mit 9 myth
u-|stanowić 148 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
sam|-o-|rząd 27 local government, self-government <rząd ~CMP:compound #self||government
logika 20 logic
rocz|-ek 666 first birthday; a year old <rok ~DIM:m
miecz 54 sword
rol|-nicz|-y 26 agricultural, farming <rolnik
szkod|-liwy 40 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
kalendarz 54 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 30 imagination <wyobrazić #||(noun)
wstydz|-ić 259 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 19 rocket, missile; (tennis) racket
Aleksander 232 a man’s name
rock 18 rock (music)
interwen|-cja 1 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 3 entertainment, fun, pastime <rozrywać ~NOM:ek
nie-|bez-|piecz|-eństwo 14 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 7 to suspect
redak|-cja 1 editorial office, editors; editing <redagować ~INTL:cja
zatoka 20 bay, gulf; sinus
sława 6 fame; celebrity
imperium 58 empire
Donald 157 a man’s name
tajemn|-icz|-y 26 mysterious <tajemnica
ginąć 315 to perish, to be killed; to get lost =zginąć
radzie|-cki 12 Soviet <rada ~ADJ:ski #council
agresja 1 aggression
po-|mor|-ski 12 Pomeranian, of Pomerania <Pomorze ~ADJ:ski #along|sea
Toruń 106 Toruń (a city)
obchód 63 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 44 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 23 back (of a chair); support <oprzeć ~NOM:vn
z-|dziw|-ić 45 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
sol|-ić 700 to salt <sól =posolić #|(verb)
Aleksandra 284 a first name
cywilizacja 1 civilisation
transmi|-sja 1 broadcast, transmission <transmitować ~INTL:cja
kumpel 543 mate, pal
reprezent|-ant 38 representative; (national) team player <reprezentować #|one who
sław|-ny 5 famous <sława ~ADJ:ny
prze-|widzieć 653 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 6 alternative
współ-|czuć 242 to feel sorry for, to sympathise with <czuć #together
za-|baw|-ka 3 toy <zabawa #||thing
za-|twierdzić 50 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 24 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 31 farmer; host, landlord
minimum 58 minimum, at least
strzała 121 arrow
personel 48 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 2 demand <żądać ~NOM:vn
mijać 7 to pass, go by <minąć =minąć
szafa 6 wardrobe, cupboard
arena 6 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
od-|dal|-ić 41 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
pań|-ski 12 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 88 a first name
o-|siągać 7 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 2 report, account <sprawa ~CMP:compound #matter||give
do-|staw|-ca 44 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 19 a first name
ego 60 ego
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
prze-|słucha|-nie 2 interrogation, hearing; audition <przesłuchać ~NOM:vn
za-|skak|-iwać 102 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
o-|puszczać 7 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
era 24 era, age
u-|szkodz|-enie 2 damage <uszkodzić ~NOM:vn
kryterium 58 criterion
we-|zwa|-nie 2 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 56 to compare <porównać =porównać ~ASP:ipf
dusić 175 to strangle; to stew; (się) to choke =udusić
smak|-ować 37 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 80 a first name
architekt|-ura 24 architecture <architekt #|-ure
bój 90 battle, combat
papieros 89 cigarette <papier
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
wesel|-e 64 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 463 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 1 Ireland
tabletka 3 tablet, pill
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
sowiecki 12 Soviet (often disapproving)
motyw|-acja 1 motivation <motywować ~INTL:cja
chmura 24 cloud
gwarantować 11 to guarantee =zagwarantować
skandal 48 scandal, outrage
zamknię|-cie 23 closing, closure <zamknąć ~NOM:vn
po-|patrzyć 84 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
archiwum 58 archive, archives
dominować 37 to dominate, to prevail =zdominować
laptop 138 laptop
rzadki 141 rare; thin, runny, sparse
kraść 535 to steal =ukraść
za-|bronić 94 to forbid, to ban <bronić =zabraniać #shut
zaleta 19 advantage, virtue, good point
prawd|-o-|podob|-ny 5 probable, likely <prawda ~CMP:compound #truth||like
gardło 120 throat
pierścień 106 ring
prysznic 647 shower (in a bathroom)
poezja 1 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
nie-|poko|-ić 580 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
strzel|-ić 41 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 29 a woman’s name
lustro 125 mirror
po-|grzebać 136 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
inteligencja 1 intelligence; intelligentsia
awans 194 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 5 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 29 poverty; trouble
smutek 21 sadness, sorrow
kar|-ać 519 to punish <kara =ukarać #|(verb)
zł|-ośc|-ić 826 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
nie-|wol|-nik 17 slave <niewola ~SFX:nik
Tadeusz 88 a man’s name
trój|-ka 3 three, number three; group of three <trzy #|thing
mobilny 5 mobile
biologia 1 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
za-|ginąć 189 to go missing, to get lost <ginąć =ginąć #away
absolwent 38 graduate, former student
wy-|starcz|-ający 26 sufficient <wystarczać ~PART:acy
łaska 20 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sond|-aż 69 opinion poll, survey <sondować #|-age
zł|-ość 8 anger, spite <zły ~SFX:osc
za-|nie-|czyśc|-ić 79 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
z-|nikać 16 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 60 anime (Japanese animation)
sojusz 699 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 3 loan <pożyczyć ~NOM:ek
puszcza 25 primeval forest, wilderness
warzywo 14 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 178 negotiations, talks <negocjować #|-tion
indyj|-ski 12 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 5 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
za-|liczyć 15 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
pierwot|-ny 5 original, primary; primeval <pierwszy ~ADJ:ny
koszula 71 shirt
olbrzym|-i 46 huge, gigantic <olbrzym
kolumna 6 column; loudspeaker
szkodz|-ić 252 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 663 councillor <rada ~ADJ:ny #council
o-|strzec 246 to warn (of: przed) <strzec =ostrzegać #(faded)
po-|gadać 110 to have a chat <gadać =gadać #a while
szczegół|-owy 40 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 2 issue, question, problem
słuszny 5 right, fair, justified
transakcja 1 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
Portugalia 1 Portugal
wyraź|-ny 5 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 188 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 7 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 2 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 634 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 56 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 2 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
ląd|-ować 37 to land <ląd =wylądować ~VRB:ować
rudy 331 ginger, red-haired, reddish-brown
atrakc|-yjny 5 attractive <atrakcja ~INTL:yjny
ścigać 7 to chase, to pursue; (się) to race
skarga 49 complaint
dziesiąt|-ka 3 ten, number ten; (plural) dozens <dziesięć #|thing
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 12 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 3 cube; ankle; dice <kość ~DIM:fn
sfera 24 sphere, area
trag|-iczny 5 tragic <tragedia ~INTL:yczny
pieśń 617 song (solemn or traditional), hymn
grosz 54 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 2 study, paper; working out <opracować ~NOM:vn
Edward 157 a man’s name
sprawować 11 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
głos|-ić 175 to proclaim, to preach <głos #|(verb)
Smoleńsk 18 Smolensk (a city in Russia)
dyskutować 11 to discuss, to debate =przedyskutować
Stefan 39 a man’s name
wład|-ca 44 ruler, sovereign <władać ~SFX:agent
zlec|-enie 2 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 2 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 1 integration <integrować ~INTL:cja
Ukrain|-iec 212 Ukrainian (a man) <Ukraina ~SFX:inhab
o-|rzec 599 to rule, to pronounce (in court) <rzec =orzekać #done
z-|walczać 7 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf
kolonia 1 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 49 a woman’s name
męcz|-yć 78 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 2 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 45 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 1 orientation; sense of direction <orientować ~INTL:cja
centrala 71 headquarters, head office; switchboard
łańcuch 154 chain
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 1 pressure
Argentyna 6 Argentina
turyst|-yka 20 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 272 tribe
Rafał 179 a man’s name
sprzątać 7 to clean, to tidy up, to clear away =posprzątać
brzydki 141 ugly; nasty, bad
Iran 4 Iran
legia 1 legion (as in the French Foreign Legion)
u-|czc|-iwy 40 honest, fair <uczcić #||(adjective)
konwencja 1 convention
wy-|puścić 79 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 5 hungry <głód ~ADJ:ny
aktor|-ka 3 actress <aktor ~SFX:fem
ze-|psuć 147 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
kra|-ina 6 land, region <kraj #|(noun)
za-|silać 7 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf
pod-|sum|-owa|-nie 2 summary <podsumować ~NOM:vn
chwał|-a 121 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 7 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 1 discrimination <dyskryminować ~INTL:cja
z-|badać 33 to examine, to investigate, to test <badać =badać ~ASP:pf
prześladować 11 to persecute, to harass, to haunt
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 228 threshold, doorstep
Węgier 755 Hungarian (a man)
sport|-owiec 114 sportsman, athlete <sportowy ~SFX:agent
cytować 11 to quote, to cite =zacytować
legalny 5 legal, lawful
totalny 0 total, complete
liberal|-ny 5 liberal <liberał ~ADJ:ny
ambasador 413 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 54 corridor, hallway
skała 121 rock, crag
grzyb 320 mushroom, fungus
od-|czuwać 7 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 2 expression <wyrazić ~NOM:vn
brud|-ny 5 dirty <brud ~ADJ:ny
za-|tytuł|-ować 85 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 1 cola
do-|puścić 79 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 55 privilege
cen|-ić 434 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
gór|-ski 12 mountain-, of the mountains <góra ~ADJ:ski
po-|pełniać 7 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf
portret 9 portrait
junior 32 junior (in sport or a firm)
przy-|zwycza|-ić 261 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
kontynent 9 continent
Mariusz 88 a man’s name
instal|-acja 1 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
o-|płacać 7 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 3 a first name
za-|mieścić 79 to publish, to post, to place <mieścić =zamieszczać #to a place
paznokieć 339 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 5 lovely, pretty
kuzyn 61 cousin
za-|liczać 7 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 402 to punish <karać =karać ~ASP:pf
wykonaw|-ca 44 performer; contractor <wykonać ~SFX:agent
Antoni 416 a man’s name
ob-|sług|-iwać 102 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 22 sack, bag <wór ~DIM:m
na-|rusz|-enie 2 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 58 laboratory, lab
dot|-acja 1 subsidy, grant <dotować ~INTL:cja
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
waluta 19 currency
domena 6 domain, field; (internet) domain
gest 86 gesture
gust 506 taste (what one likes)
ropa 6 crude oil, petroleum; pus
po-|dziwiać 7 to admire <dziwić #(faded)|wonder
wóz|-ek 22 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
o-|cal|-ić 41 to save, rescue <cały =ocalać ~VRB:ić #make
komun|-ista 43 communist <komunizm ~INTL:ista
chęt|-ny 5 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 76 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 63 circumference; circuit; district <obwodzić ~NOM:zero
potwór 637 monster
kształc|-ić 161 to educate, train <kształt =wykształcić #|(verb)
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 19 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 23 takeover; excitement <przejąć ~NOM:vn
przed|-ni 46 front, at the front <przód #|(adjective)
zdrad|-a 29 betrayal, treason; infidelity <zdradzić
łódz|-ki 12 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 2 arrest <aresztować ~NOM:vn
wisieć 766 to hang
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
wz-|górz|-e 64 hill <góra #up
Litwa 6 Lithuania
od-|czuć 147 to feel, to sense <czuć =odczuwać #back
nerw 4 nerve
kult 9 cult, worship
van 89 van, people carrier
końc|-ówka 3 ending, final part; tip <końcowy
sprawiedliwy 40 just, fair
ankieta 19 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 19 fleet
docierać 16 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 210 Rzeszów (a city in Poland)
marynar|-ka 3 jacket (of a suit); navy <marynarz #|thing
pieszy 113 walking, on foot; pedestrian
intencja 1 intention
bieżący 26 current; running (water)
wygod|-ny 5 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 113 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 2 pollution <zanieczyścić ~NOM:vn
Katarzyna 6 a first name
mięsień 347 muscle <mięso
piln|-ować 11 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 119 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 2 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 1 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 266 Opole (a city)
czekolada 29 chocolate
naczynie 2 dish, vessel, container
u-|sta|-l|-enie 2 finding, arrangement <ustalić ~NOM:vn
makijaż 69 make-up
filtr 286 filter
zezwolić 380 to permit, to allow =zezwalać
skraj|-ny 5 extreme; outermost <skraj ~ADJ:ny
szykować 11 to prepare, to get ready =przyszykować
za-|pal|-enie 2 inflammation <zapalić ~NOM:vn #starting|burn
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Szwajcaria 1 Switzerland
spektakl 48 performance, show, play
nagły 135 sudden, urgent
za-|mieszać 33 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
trawa 6 grass
tendencja 1 tendency, trend
wy-|buchnąć 779 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 105 girl (literary); (plural) girls
przekon|-ywać 651 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
randka 3 date (a romantic meeting)
zazdrośc|-ić 809 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
wart|-ości|-owy 40 valuable <wartość ~ADJ:owy
orzeł 600 eagle; (orzeł czy reszka) heads
Zbigniew 39 a man’s name
świade|-ctwo 14 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 12 Mexican <Meksyk ~ADJ:ski
figura 24 figure, shape; statue; chess piece
Bruksela 1 Brussels
antena 6 aerial, antenna; (na antenie) on air
po-|z-|o-|stawiać 7 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf
toaleta 19 toilet
mokry 217 wet
nagi 248 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 40 raw; strict, severe, harsh
gubernator 32 governor
inwest|-or 32 investor <inwestować #|one who
rezygn|-acja 1 resignation, giving up <rezygnować ~INTL:cja
krawędź 256 edge, brink
puszczać 7 to let go, to release; to play (music) <puścić =puścić
praw|-ica 25 the right (in politics) <prawy #|thing
kancelaria 1 law firm, office; chancellery
ś-|cis|-ły 396 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 1 Norway
konsum|-ent 38 consumer <konsumować #|one who
pita 19 pitta bread
gwaranc|-ja 1 guarantee, warranty <gwarantować #|(noun)
równ|-ać 36 to level, to equate; (się) to equal <równy =zrównać #|(verb)
deska 3 board, plank
izrael|-ski 12 Israeli <Izrael ~ADJ:ski
stara|-nie 2 effort <starać ~NOM:vn
smok 70 dragon
z-|nies|-ienie 2 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
ambasada 29 embassy
Ryszard 157 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 25 town house, old block of flats <kamień #|thing
generacja 1 generation
polka 3 polka (the dance)
tabela 71 table (of data), chart
wy-|płat|-a 19 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 2 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
duch|-owy 0 spiritual <duch ~ADJ:owy
klinika 20 clinic, teaching hospital
Olsztyn 51 Olsztyn (a city in north-east Poland)
ulegać 16 to give in, to yield; to undergo <ulec =ulec
Kazimierz 330 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 48 appeal; assembly, roll call
o-|późn|-ić 42 to delay, to hold up <późny =opóźniać ~VRB:ić #make
piłk|-ar|-ski 12 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 2 treatment <traktować ~NOM:vn
miano 14 name, title (formal)
burz|-yć 78 to demolish; to stir up <burza =zburzyć #|(verb)
zupa 6 soup
o-|la|-ć 226 to ignore, to not bother with (slang) <lać =olewać #all over
za-|mieszk|-iwać 102 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 77 cow
transfer 28 transfer
kilkaset 525 several hundred <kilka
czu|-ły 142 tender; sensitive <czuć #|…-ed
Sara 24 a woman’s name
cenzura 24 censorship
radykalny 5 radical, drastic
lek|-ar|-ski 12 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 49 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
zabytek 21 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
promieni|-ować 37 to radiate <promień ~VRB:ować
lubel|-ski 12 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 39 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dyscyplina 6 discipline; branch (of sport, science)
prze-|nies|-ienie 2 transfer <przenieść ~NOM:vn
wy-|twarzać 7 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
zapobiegać 16 to prevent <zapobiec =zapobiec
wieści 764 news, tidings (plural of wieść, a piece of news)
suka 20 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 25 cellar, basement <piwo #|thing
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
dystrybu|-cja 1 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 40 disgusting, revolting <obrzydzić ~ADJ:liwy
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
ciekaw|-ost|-ka 3 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
osa 6 wasp
smoleńsk|-i 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 25 crowd, throng, masses; (Rzesza) Reich
Joanna 6 a first name
marketing 13 marketing
z-|włok|-a 20 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
komenda 29 command; police headquarters
Kijów 210 Kyiv
troska 20 care, concern, worry
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
po-|wiad|-om|-ić 45 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
okup|-acja 1 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 26 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 2 vocation, calling; call-up <powołać ~NOM:vn
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
ob-|alić 41 to overthrow, topple; to refute <walić =obalać #over|knock down
miękki 141 soft
Słowacja 1 Slovakia
śmierdzieć 727 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 6 window pane, sheet of glass
Małgorzata 19 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 5 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 31 genius
płuco 251 lung
pod-|wyż|-ka 3 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
od-|set|-ek 22 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
wyzwolić 792 to liberate, to free, to release =wyzwalać
bad|-acz 31 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 24 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 2 hunt, hunting <polować ~NOM:vn
tarcza 25 shield; target; dial, disc
Roman 39 a man’s name
czapka 3 cap, hat
koszmar 28 nightmare
etniczny 0 ethnic
ture|-cki 12 Turkish <Turek ~ADJ:ski
portfel 129 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 2 suspension <zawiesić ~NOM:vn
płaski 12 flat
marny 5 poor, meagre, miserable
kardynał 179 cardinal
notat|-ka 3 note, memo <notować ~NOM:ek
o-|strzeż|-enie 2 warning <ostrzec ~NOM:vn
kształt|-ować 11 to shape, form <kształt =ukształtować ~VRB:ować
raj 55 paradise
formuła 121 formula, set form of words
log|-iczny 5 logical <logika ~INTL:yczny
Austria 1 Austria
identyczny 0 identical
z-|mierz|-yć 15 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 150 excellent, superb, outstanding
wy-|wodz|-ić 119 to derive; (się) to come (from: z) <wodzić =wywieść #out
goły 53 naked, bare
tura 24 round (of voting, talks)
roz-|szerz|-enie 2 extension, widening <rozszerzyć ~NOM:vn
Belgia 1 Belgium
świadcz|-enie 2 benefit (payment), service <świadczyć ~NOM:vn #provide
kontynu|-acja 1 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 3 heroine; main character (a woman) <bohater ~SFX:fem
senior 32 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 2 radiation <promieniować ~NOM:vn
Serbia 1 Serbia
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
po-|żegn|-ać 33 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
czerpać 156 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 39 an Arab
Barcelona 6 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 204 minutes, official report; protocol
gol|-ić 317 to shave <goły =ogolić ~VRB:ić
projekt|-ować 11 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 60 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 23 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 7 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 1 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 12 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 12 student-, students’ <student ~ADJ:ski
pudeł|-ko 52 box, small box <pudło ~DIM:fn
wy-|pełniać 7 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf
toreb|-ka 3 handbag; small bag, packet <torba ~DIM:fn
o-|czyśc|-ić 79 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 35 original
półka 3 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 9 Madrid
mierz|-yć 78 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 3 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 2 query, inquiry <zapytać ~NOM:vn
ceremonia 1 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 21 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 214 revenge <zemścić #|avenge
pielęgn|-iar|-ka 3 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 1 manipulation <manipulować ~INTL:cja
szkło 270 glass (the material)
opona 6 tyre
od-|czu|-cie 23 feeling, sensation <odczuć ~NOM:vn
kosz 54 basket, bin; basketball (informal)
ciekaw|-ić 445 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
świecić 332 to shine, to glow =zaświecić
skromny 5 modest, humble
za-|trzyma|-nie 2 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 12 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 2 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 3 dose <dawać ~NOM:ek
rzym|-ski 12 Roman <Rzym ~ADJ:ski
krąż|-yć 107 to circle, circulate, go round <krąg #|(verb)
dochodz|-enie 2 investigation <dochodzić ~NOM:vn
smacz|-ny 5 tasty, delicious <smak ~ADJ:ny
uniwersalny 5 universal; all-purpose
za-|reagować 188 to react, to respond <reagować =reagować ~ASP:pf
Gabriel|-a 1 a woman’s name <Gabriel
robocz|-y 26 working, work; draft <robota
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
inspirować 11 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 157 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 65 ancestor, forefather <przód #|one who
kurtka 3 jacket
parking 13 car park
powiat|-owy 0 county, district <powiat ~ADJ:owy
Maryja 344 the Virgin Mary
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
za-|dbać 33 to take care (of: o), to see to <dbać =dbać ~ASP:pf
bez-|roboci|-e 64 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
ryj 181 snout (of a pig); mug, face (rude) <ryć
boles|-ny 127 painful, sore <ból ~ADJ:ny
tunel 48 tunnel
dzik 70 wild boar <dziki
za-|rob|-ek 21 earnings, pay <zarobić ~NOM:ek
witryna 6 website; shop window, display case
potęga 49 power, might
po-|godzić 625 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 29 advice, consultation <poradzić ~NOM:zero
na-|razić 100 to expose (to: na), put at risk <razić =narażać #|strike
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 2 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 5 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 12 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 39 guardian, carer, supervisor <opieka #|one who
Kamil|-a 517 a woman’s name <Kamil
kłócić 332 (się) to quarrel, argue =pokłócić
meta 19 finishing line, finish
tlen 4 oxygen
statystyk 17 statistician <statystyka
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 2 message (of a book, a film) <przesłać ~NOM:vn
jama 6 pit, den, burrow; cavity
wąż 752 snake; hose
głąb 491 depth, interior
moneta 19 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 257 bear
uderzać 7 to hit, to strike <uderzyć =uderzyć
s-|pełn|-ienie 2 fulfilment <spełnić ~NOM:vn
Gabriel 80 Gabriel
do-|rastać 16 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
nie-|pokój 581 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
tatu|-aż 69 tattoo <tatuować #|-age
rywal 122 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
za-|awans|-ować 10 to advance, to take further <awansować #done
z-|mniej|-sz|-ać 7 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 24 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 76 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 16 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 1 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 7 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 751 narrow, tight
Artur 118 a man’s name
blok|-ada 29 blockade, block; lock <blokować #|(noun)
korek 22 cork, stopper; traffic jam
o-|głaszać 7 to announce, to declare <ogłosić =ogłosić ~ASP:ipf
charakter|-yzować 11 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 43 homosexual, gay man <homoseksualny
Karol|-ina 6 a woman’s name <Karol #|(noun)
panel 48 panel; panel discussion; laminate floorboard
za-|skocz|-enie 2 surprise <zaskoczyć ~NOM:vn
po-|mylić 41 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 93 freedom, ease
słowa|-cki 12 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniew 4 anger, wrath
gniazdo 494 nest; electric socket
Kamil 88 Kamil
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
zdraj|-ca 44 traitor <zdradzić ~SFX:agent
trwa|-nie 2 duration <trwać ~NOM:vn
Adrian 39 a man’s name
ów|czes|-ny 130 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 77 rebuilding, reconstruction <odbudować #||(noun)
słuchaw|-ka 3 (phone) receiver, earphone, headphone <słuchać ~NOM:ek
u-|kończ|-enie 2 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 113 the following, given below <poniżej #|of …
ław|-ka 3 bench; (school) desk <ława ~DIM:fn
wrażliwy 40 sensitive (to: na)
s-|przeciw|-ić 149 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 3 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 205 both (a man and a woman)
minus 4 minus; drawback
z-|obo-|wiąza|-nie 2 commitment, obligation <zobowiązać ~NOM:vn
trząść 736 to shake; (się) to shiver, to tremble =zatrząść
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 165 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
po-|zdrow|-ić 148 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
Natalia 1 a woman’s name
po-|chwal|-ić 41 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 59 Congo
po-|mył|-ka 3 mistake; wrong number <pomylić ~NOM:ek
stypendium 58 scholarship, grant
tkwić 397 to be stuck, to stay; to lie (in: w)
błęd|-ny 5 wrong, mistaken <błąd ~ADJ:ny
skakać 691 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 54 copy (of a book), specimen
rura 24 pipe, tube
monitor|-ować 11 to monitor <monitor ~VRB:ować
ze-|chcieć 814 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 18 thumb
Laura 24 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 23 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 7 to hide, to put away; to bury; (się) to hide =schować
konfederacja 1 confederation, confederacy
broda 93 beard; chin
muzułmań|-ski 12 Muslim <muzułmanin ~ADJ:ski
Kielce 159 Kielce (a city)
fotel 486 armchair, seat
zakazić 100 to infect, to contaminate =zakażać
s-|krzyż|-owa|-nie 2 crossroads, junction <skrzyżować ~NOM:vn
mechanika 20 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 29 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 89 yuan (the Chinese currency)
za-|szkodz|-ić 219 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 3 contribution, premium, membership fee <składać ~NOM:ek #together|put
pysz|-ny 5 delicious; proud, haughty <pycha ~ADJ:ny
stado 281 herd, flock
dostrzec 246 to notice, to spot =dostrzegać
narracja 1 narration, narrative
pachnieć 607 to smell (of something), to smell nice
śmiert|-elny 5 fatal, deadly, mortal <śmierć ~ADJ:ny
o-|pak|-ować 10 to wrap up <pakować #all around
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 2 claim; theorem <twierdzić ~NOM:vn
zrozumia|-ły 142 understandable, clear <zrozumieć #|…-ed
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 2 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 1 ammunition
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
za-|działać 110 to work, to take effect; to act <działać =działać ~ASP:pf
miś 567 teddy bear, bear
po-|święc|-enie 2 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 108 to move or take back; (się) to step back <cofać =cofać
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
farba 6 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 41 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 2 permit, licence <zezwolić ~NOM:vn
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
sięgnąć 389 to reach (for: po; up to: do) =sięgać
śled|-czy 26 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 137 penis
ulga 49 relief; discount, (tax) allowance
korupcja 1 corruption
Kalifornia 1 California
strzel|-ec 342 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 3 vaccine <szczepić
ze-|staw|-ienie 2 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 1 mafia
kreatyw|-ny 5 creative <kreować ~ADJ:ny
szyć 215 to sew =uszyć
kształc|-enie 2 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 2 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
Henryk 163 a man’s name
wściek|-ły 135 furious, mad; rabid <wściec #|…-ed
o-|krąg|-ły 135 round <krąg #all around||…-ed
żeń|-ski 12 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 81 birth <narodzić #||(noun)
program|-ować 67 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 11 to waste <marny =zmarnować ~VRB:ować
ryż 55 rice
kola 1 cola
rozporządzenie 2 regulation, decree
seminarium 58 seminar; seminary (for priests)
Monika 20 a first name
po-|dążać 16 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 1 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 20 panic
gorącz|-ka 3 fever, temperature; frenzy <gorący #|thing
pust|-ynia 140 desert <pusty ~SFX:place #empty|place
brutalny 5 brutal, violent
ład|-unek 21 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 11 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
zmagać 16 (się) to struggle, to grapple (with: z)
groź|-ny 5 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 1 documentation, records <dokumentować ~INTL:cja
ubogi 742 poor
wołać 7 to call, to shout =zawołać
puszka 3 tin, can
solidny 5 solid, sturdy; reliable
u-|sta|-l|-ać 7 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 12 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 313 pound (money or weight)
model|-ka 3 model (a woman) <model ~SFX:fem
komedia 1 comedy
atrakcja 1 attraction
dokona|-nie 2 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 6 Częstochowa (a city in Poland)
asyst|-ent 38 assistant <asystować #|one who
po-|ran|-ek 632 morning <ranek #(faded)
podejrz|-enie 2 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 60 Tokyo
pozór 75 (false) appearance; (na pozór) seemingly
dostrzegać 7 to notice, to see <dostrzec =dostrzec
Mars 39 Mars
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 3 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
do-|cen|-ić 94 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 1 demonstration, protest <demonstrować ~INTL:cja
architekt 38 architect
u-|spoko|-ić 167 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
koncern 4 large corporation, group
namiot 9 tent
wątroba 170 liver
horror 28 horror film, horror
traktat 9 treaty; treatise
giełda 29 stock exchange
o-|strzegać 7 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
Radom 268 Radom (a city in Poland)
prze-|prosić 95 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 21 kiss <pocałować ~NOM:ek
płat|-ek 22 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 640 insurgent, fighter in an uprising <powstanie ~SFX:agent
mord 27 murder
zapobiec 802 to prevent =zapobiegać
surow|-iec 134 raw material <surowy #|thing
karmić 139 to feed; to breastfeed =nakarmić
fotka 3 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
gałąź 487 branch, bough
od-|dech 590 breath, breathing <oddychać ~NOM:zero
plec|-ak 18 rucksack, backpack <plecy #|thing
komisarz 31 commissioner; police inspector
ciężar 28 weight, load, burden <ciężki
porucznik 17 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 53 less than, not quite (a whole) <cały ~ADJ:neg
o-|minąć 115 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 308 twelve
ode-|zwać 591 (się) to speak up; to get in touch <zwać =odzywać #back
prze-|kształc|-ić 57 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
form|-alny 5 formal, official <forma ~INTL:alny
po-|woł|-ywać 56 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 32 sponsor
testament 9 will (the document), testament
australij|-ski 12 Australian <Australia ~ADJ:ski
s-|chować 33 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 104 mud
za-|gini|-ony 83 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
małopols|-ki 12 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
ob-|liczyć 15 to calculate, work out <liczyć =obliczać #all around
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 33 to cheat, to deceive, to trick =oszukiwać
o-|garniać 16 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 3 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 17 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 80 parish priest
inwestować 11 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 16 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 102 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 1 breeding, rearing, growing <hodować #|(noun)
Indiana 6 Indiana (a US state)
sprzecz|-ny 5 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 27 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 5 dark, gloomy <mrok ~ADJ:ny
starczyć 84 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 446 thin, fine; weak
charytatywny 0 charity, charitable
mebel 165 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
małpa 6 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
zasnąć 276 to fall asleep =zasypiać
irytować 144 to irritate; (się) to get annoyed =zirytować
Hanna 6 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 46 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 26 food, grocery <spożywać #|||(adjective)
podłoże 367 ground, base; substrate; underlying cause
ogóln|-o-|pol|-ski 12 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 3 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 102 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
komora 254 chamber
przy-|bywać 16 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 135 distant, remote
uraz 4 injury, trauma <urazić
sankcja 1 sanction, penalty
u-|pewn|-ić 264 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
trud 27 effort, toil, hardship
monitor 72 monitor, screen
bariera 24 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 24 a first name
karma 6 animal feed, pet food; karma
wariant 9 variant, option
incydent 9 incident
olbrzym 61 giant
pod-|sumow|-ywać 202 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 5 diverse, varied <różny ~CMP:compound #different||kind
filozof 39 philosopher <filozofia
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 2 reinforcement <wzmocnić ~NOM:vn
średn|-ica 25 diameter <średni #middle|thing
od-|różn|-ić 264 to distinguish, to tell apart <różnić =odróżniać #away
za-|braniać 66 to forbid, to ban <zabronić =zabronić ~ASP:ipf
wrocław|-ski 12 of Wrocław <Wrocław ~ADJ:ski
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
kat 522 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
Kolumbia 1 Colombia
po-|ruszyć 15 to move; to raise (a subject) <ruszyć =poruszać #done|move
inspektor 32 inspector
z-|łoż|-e 367 deposit (of ore, gas) <złożyć #together|lay
u-|zupełn|-ić 42 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
moderniz|-acja 1 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
po-|zew 642 lawsuit, writ <pozwać ~NOM:zero
zdradzić 50 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 52 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 6 lamp, light
reżim 4 regime
wahać 16 (się) to hesitate; to vary, to fluctuate =zawahać
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
nasienie 576 seed; semen
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 24 lodgings, quarters
otwór 75 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 55 ball (a formal dance)
rycerz 31 knight
ryzyk|-ować 97 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
pieprz 69 pepper (the spice)
woj 770 warrior (long ago)
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 28 measurement <mierzyć ~NOM:zero #done
półtora 643 one and a half <pół
demon 89 demon
prze-|mów|-ienie 2 speech <przemówić ~NOM:vn
Magdalena 6 a woman’s name
miss 312 beauty queen, Miss (as in Miss World)
klęska 20 defeat, disaster
klasyka 20 the classics
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
wół 772 ox
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 6 ruin
są-|sied|-ni 46 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 39 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 1 verification, check <weryfikować ~INTL:cja
nastroić 167 to tune; to put in a mood =nastrajać
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 5 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 200 bath, bathing <kąpać #|(noun)
kryminalny 0 criminal; crime (novel, film)
duń|-ski 12 Danish <Dania ~ADJ:ski
form|-acja 1 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 12 Czech <Czechy ~ADJ:ski
akcept|-acja 1 acceptance, approval <akceptować ~INTL:cja
lalka 3 doll
korzyst|-ny 5 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
sił|-ownia 30 gym, weights room <siła ~SFX:place
kompozy|-cja 1 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
bunt 9 rebellion, revolt, mutiny
ideał 35 ideal, perfect example
miód 63 honey; mead
ogon 51 tail
klasyk 17 classic author; a classic (film, book)
pasmo 609 band, strand; (mountain) range; series
bab|-ka 3 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 7 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 2 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 3 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 12 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 81 apology, apologies <przeprosić #||(noun)
Krystyna 6 a woman’s name
świe|-cki 12 secular, lay <świat ~ADJ:ski
Sofia 1 Sofia (the capital of Bulgaria)
promień 106 ray, beam; radius
luka 20 gap
klawiat|-ura 24 keyboard <klawisz #|-ure
przerazić 100 to terrify, to horrify =przerażać
kubek 22 mug, cup
ranga 49 rank, status, importance
aleja 193 avenue, tree-lined path
t|-amt|-ejszy 113 local, of that place <tam #||of …
klasyfik|-acja 1 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 3 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełniać 7 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf
Władysław 39 a man’s name
ob-|rad|-y 81 debates, proceedings <radzić #about|advise
identyfik|-acja 1 identification <identyfikować ~INTL:cja
szal|-eć 327 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
z-|u-|ży|-ć 147 to use up, to consume; to wear out <użyć =zużywać #done|(faded)|use
ikona 6 icon
trzydzieści 298 thirty
o-|późn|-ienie 2 delay <opóźnić ~NOM:vn
u-|względn|-ić 42 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 44 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 12 Swedish <Szwed ~ADJ:ski
dramat|-yczny 5 dramatic <dramat ~INTL:yczny
staż 69 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 11 to tolerate, to put up with
spisek 21 conspiracy, plot
u-|trudniać 7 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
strumień 106 stream
kapłan 61 priest
Afganistan 4 Afghanistan
okrutny 5 cruel
potomek 65 descendant
guma 6 rubber; chewing gum
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 11 to analyse <analiza =przeanalizować ~VRB:ować
awaria 1 breakdown, failure, outage
wiary|god|-ny 5 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 194 love affair; romance (novel)
po-|święcać 7 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf
etyka 20 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 6 visa
wóz 218 cart, wagon; car
baz|-ować 37 to be based (on: na), to rely (on: na) <baza ~VRB:ować
tyć 740 to put on weight =przytyć
refleksja 1 reflection, thought
politechnika 20 technical university
wydobyć 166 to extract, to get out; to mine =wydobywać
not|-ować 11 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 16 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 29 lift (in a building)
towarzy|-ski 12 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 28 monastery, convent
wkurzać 16 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 20 Greater Poland (the region around Poznań)
cioc|-ia 173 aunt, auntie <ciotka #|(noun)
efekt|-ywny 5 effective, efficient <efekt ~ADJ:ny
reportaż 69 feature, report, documentary
sonda 29 probe; quick opinion poll
bandyta 124 bandit, thug
kłót|-nia 30 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 399 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 3 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 52 desk <biuro ~DIM:fn
chata 19 cottage, hut; (slang) home
kontrowersja 1 controversy
podziękowa|-nie 2 thanks <podziękować ~NOM:vn
krw|-awy 40 bloody <krew #|full of …
trup 89 corpse, dead body
ciuch 154 (informal) garment; (plural) clothes
za-|sila|-nie 2 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 12 Latin <łacina ~ADJ:ski
kretyn 61 idiot, moron (an insult)
wy-|różn|-ienie 2 distinction, award <wyróżnić ~NOM:vn
dysponować 11 to have at one’s disposal
poduszka 3 pillow, cushion
pęknąć 267 to burst, to crack, to split =pękać
specjal|-izować 392 (się) to specialise (in: w) <specjalny =wyspecjalizować ~VRB:ować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 228 requirement <wymagać
strasz|-yć 78 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
rodzimy 0 native, home-grown, domestic
zgon 4 death (official)
wy-|kląć 405 to curse, to disown <kląć =wyklinać #out
trenować 11 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
wy-|ruszyć 227 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 56 to bring up, to raise <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 213 feather; fountain pen
owca 605 sheep
lord 157 lord
nacjonal|-ista 43 nationalist <nacjonalizm ~INTL:ista
certyfikat 9 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 3 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 21 duel; head-to-head contest <jeden #one by one||thing
przykry 362 unpleasant, upsetting, sad
zakaż|-enie 2 infection <zakazić ~NOM:vn
za-|miesza|-nie 2 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 130 love, romantic <miłość ~ADJ:ny
troll 734 troll
opiek|-ować 109 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 60 Chile
tk|-anka 3 tissue (in the body) <tkać ~NOM:ek
inwazja 1 invasion
u-|jawniać 7 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf
pod-|wyż|-sz|-yć 623 to raise, to increase <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 1 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 54 form (to fill in)
milcz|-enie 2 silence <milczeć ~NOM:vn
jaskinia 140 cave
obsesja 1 obsession
od-|puścić 79 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 262 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 138 banana
za-|grażać 16 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf
dąb 460 oak
kore|-ański 12 Korean <Korea ~ADJ:ski
wy-|rwać 101 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 24 orchestra, band
za-|strzec 246 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
śmiesz|-yć 728 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
psuć 242 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
zegar 72 clock
mord|-ować 11 to murder <mord =zamordować ~VRB:ować
o-|świat|-a 19 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 3 number one; the lowest school mark <jeden #|thing
Chorwacja 1 Croatia
siat|-ka 3 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 139 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić ~VRB:ić
oszus|-two 14 fraud, deception, cheating <oszust ~SFX:stwo
emitować 11 to emit; to broadcast; to issue (shares) =wyemitować
cyrk 13 circus
rozsądek 21 common sense, reason
srebro 125 silver (the metal)
prze-|sunąć 115 to move, to shift; to postpone <sunąć =przesuwać #across
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
opad 27 rainfall, snowfall, precipitation <opadać
piechota 19 infantry
Alan 39 a man’s name
po-|żądać 47 to desire, to lust after, to covet <żądać #(faded)
ustrój 90 (political) system
ironia 1 irony
zagłada 29 annihilation, extermination; the Holocaust
o-|skarżać 7 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
kanapa 6 sofa, couch
czwór|-ka 3 four, number four; group of four <cztery #|thing
ulot|-ka 3 leaflet, flyer <ulotny #|thing
Praga 49 Prague; also a district of Warsaw
zysk|-iwać 274 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
fascynować 144 to fascinate; (się) to be fascinated =zafascynować
do-|wiad|-ywać 174 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 11 to promote, to spread, to popularise =rozpropagować
litr 72 litre
mix 568 mix, mixture
za-|rządz|-ić 50 to order, to decree <rządzić =zarządzać #done
po-|kry|-cie 23 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 2 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 3 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 160 bath, bathtub
do-|rob|-ek 21 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 11 to load; to charge (a battery) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 12 Asian <Azja ~ADJ:ski
z-|łama|-nie 2 fracture, break <złamać ~NOM:vn
słodycz 68 sweetness; (in the plural) sweets <słodki
cywil 297 civilian
mundur 28 uniform (military, police)
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
prze-|myśl|-enie 2 reflection, thought <przemyśleć ~NOM:vn
Leszek 65 a man’s name
administr|-ator 32 administrator, manager <administrować #|one who
płaszcz 54 coat, overcoat, cloak
ląd|-owa|-nie 2 landing <lądować ~NOM:vn
ran|-ek 22 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 99 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 11 to test <test =przetestować ~VRB:ować
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
dwoje 205 two (children, or a man and a woman)
Miami 60 Miami
pak|-ować 11 to pack, to wrap <paka =spakować ~VRB:ować
stabilny 5 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 3 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
u-|miark|-ować 10 to moderate (umiarkowany: moderate) <miara ~VRB:ować #into shape
psychiatr|-a 660 psychiatrist <psychiatria
węzeł 757 knot; junction
laureat 38 prizewinner, laureate
wykon|-awczy 26 executive <wykonać #|(adjective)
podlas|-ki 12 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 39 a man’s name
set 685 set (in tennis, volleyball)
u-|sił|-ować 109 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 1 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 1 resignation, dismissal (from office)
płyt|-ka 3 tile, small plate <płyta ~DIM:fn #slab
łagodny 5 gentle, mild, soft
biedronka 3 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 14 management, leadership <kierownik ~SFX:stwo
rezerwa 6 reserve; reservation (coolness)
szaf|-ka 3 cupboard, cabinet, locker <szafa ~DIM:fn
głęb|-ia 30 depth, the deep <głęboki #|(noun)
z-|gub|-ić 45 to lose; (się) to get lost <gubić =gubić #done
liberał 179 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 64 mercy, compassion
ekonom|-ista 43 economist <ekonomia ~INTL:ista
patrol 48 patrol
farma 6 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
olimpiada 29 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 134 helicopter <śmigło
cebula 71 onion
wściec 778 (się) to get furious =wściekać
ode-|rwać 101 to tear off, to tear away <rwać =odrywać #off
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
wy-|słuchać 33 to listen to, to hear out <słuchać =wysłuchiwać #to the end
żołądek 22 stomach
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 166 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 2 marking, label <oznaczyć ~NOM:vn
kapelusz 54 hat (with a brim)
egip|-ski 12 Egyptian <Egipt ~ADJ:ski
tonąć 315 to drown; to sink (of a ship: zatonąć) =utonąć
za-|plecz|-e 99 back room; facilities; backing, support <plecy #behind
gleba 6 soil
trzy|-dziest|-y 73 thirtieth <trzydzieści
kurier 32 courier
ob-|raż|-enie 2 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 114 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 1 use, operation (of machines); exploitation <eksploatować ~INTL:cja
Watykan 4 the Vatican
kura 24 hen
z-|gwałcić 57 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 3 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 11 to print <druk =wydrukować ~VRB:ować
bydło 120 cattle; (insulting) rabble
od-|mow|-a 77 refusal <odmówić ~NOM:zero
z-|jednocz|-enie 2 unification <zjednoczyć ~NOM:vn
kilogram 51 kilogram <gram
błogosławić 139 to bless =pobłogosławić
osłon|-a 6 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
ob-|jawić 45 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
fantazja 1 fantasy, imagination; flair
opera 24 opera; opera house
chrzest 438 baptism, christening
cudzy 26 someone else’s, other people’s
taktyka 20 tactics
anim|-acja 1 animation <animować ~INTL:cja
druk 13 print, printing; printed form
ryć 215 to dig, to root; to carve
kabel 165 cable
ambicja 1 ambition
zwierzyć 98 (się) to confide (in somebody) =zwierzać
nie-|szczęście 23 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 77 buildings, development; built-in units <zabudować #||(noun)
prognoza 6 forecast, prediction
konsola 71 games console; control panel
Gruzja 1 Georgia (the country)
od-|po-|czyn|-ek 21 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 60 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 1 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 52 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 43 Nazi <nazizm ~INTL:ista
od-|dział|-ywać 222 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
szczepić 714 to vaccinate; to graft (a plant) =zaszczepić
mięs|-ny 130 meat, made of meat <mięso ~ADJ:ny
twór|-czy 26 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
u-|ży|-tk|-ować 11 to use, to make use of <użytek ~VRB:ować #(faded)|use
konsult|-acja 1 consultation <konsultować ~INTL:cja
męczen|-nik 17 martyr <męczyć ~SFX:nik
u-|świadom|-ić 45 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 24 dictatorship <dyktator #|-ure
gwałt|-owny 5 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 76 to fall ill (with: na) <chorować =chorować #starting
absurd 27 absurdity, nonsense
szacować 11 to estimate, to value =oszacować
prawidłowy 40 correct, proper
obserw|-ator 32 observer <obserwować #|one who
u-|względniać 7 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf
Wenezuela 1 Venezuela
beka 20 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 55 fat, grease <tłusty
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
pułapka 3 trap, snare
wyzwol|-enie 2 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 111 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 124 patriot
po-|zdrow|-ienie 2 greeting, regards <pozdrowić ~NOM:vn
żaba 6 frog
narc|-iar|-ski 12 ski, skiing <narciarz ~ADJ:ski
kawał 35 large piece; joke
Emma 6 a woman’s name
rajd 27 rally; group hike, trek; raid
po-|wiad|-om|-ienie 2 notification <powiadomić ~NOM:vn
kier|-ownica 25 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
zalecić 57 to recommend, to advise =zalecać
cesarz 31 emperor
komend|-ant 38 commander, chief (of police) <komenda #|one who
disco 60 disco (the music)
zoo 60 zoo
osiedlać 16 (się) to settle <osiedlić =osiedlić
nasiono 14 seed
holender|-ski 12 Dutch <Holender ~ADJ:ski
s-|króc|-ić 57 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 115 to leave out, to omit, to pass over <minąć =pomijać #over
generować 11 to generate, to produce =wygenerować
do-|wódz|-two 14 command; headquarters <dowódca ~SFX:stwo
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 1 captivity <wola ~ADJ:neg
dyspozy|-cja 1 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 3 kidney; bumbag
automat 9 vending machine, automatic machine
taksówka 3 taxi
kora 24 bark (of a tree); cortex
członkow|-ski 12 member (as in member state) <członek ~ADJ:ski
mont|-aż 69 assembly, fitting; (film) editing <montować #|-age
świec|-a 25 candle <świecić
kres 4 end, limit
Palestyna 6 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 738 Turk <Turcja
piosen|-k|-ar|-ka 3 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 33 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 11 to be promoted; to promote <awans ~VRB:ować
satelita 682 satellite
motocykl 129 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 23 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 830 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 455 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 9 export, exports
android 414 android (robot); Android (phone system)
Helena 6 a woman’s name
przy-|rod|-niczy 26 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 51 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 1 liking, fondness; sweetheart
motor 28 motorbike; motor, engine
czoł|-ówka 3 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 20 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
od-|woł|-ywać 56 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetlać 7 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf
Julian 39 a man’s name
wy-|skoczyć 98 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
powódź 258 flood
za-|przeczać 16 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 54 plate
kropla 538 drop (of liquid)
Bielsko 59 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 5 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 57 to lose <tracić =tracić #away
skrzynia 140 chest, crate; gearbox
Peru 60 Peru
mysz 291 mouse
Budapeszt 9 Budapest
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
u-|czc|-ić 357 to honour, to celebrate <czcić =czcić ~ASP:pf
garść 8 handful; cupped hand
po-|traw|-a 6 dish (food) <trawić #(faded)|digest
naiwny 5 naive
przy-|wieźć 224 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
s-|kojarzyć 15 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
pech 249 bad luck
klan 4 clan
od-|rzuc|-enie 2 rejection <odrzucić ~NOM:vn
na-|kręcić 57 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
specj|-aln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 7 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
garaż 69 garage
wy-|kończ|-yć 15 to finish off; to wear out <kończyć =wykańczać #to the end
wódz 771 chief, leader, commander
merytoryczny 0 substantive, concerning the content
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
poznań|-ski 12 of Poznań <Poznań ~ADJ:ski
postulat 9 demand, proposal
walizka 3 suitcase
ster|-owa|-nie 2 control <sterować ~NOM:vn
dowcip 4 joke; wit
stereotyp 4 stereotype
nie-|zależ|-n|-ość 8 independence <niezależny ~SFX:osc
budow|-la 1 building, structure <budować #|(noun)
sąd|-ownictwo 14 judiciary, the courts <sądowy ~SFX:stwo
tutej|-szy 113 local, from here <tutaj #|of …
nakład 27 print run; (plural) expenditure <nakładać
internauta 124 internet user <internet
partner|-ski 12 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
Zakopane 799 Zakopane (a town in the Tatras)
za-|chwycić 57 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
za-|baw|-ić 149 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
za-|prze-|sta|-ć 404 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 5 damn, bloody <cholera ~ADJ:ny
trumna 160 coffin
chór 28 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 39 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 19 a woman’s name
fantasy 312 fantasy (as a genre)
beton 4 concrete
o-|słab|-ić 45 to weaken <słaby =osłabiać ~VRB:ić #make
s-|twarzać 7 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 746 to see, to catch sight of
sanktuarium 58 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 365 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 116 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 94 to defend <bronić =bronić ~ASP:pf
skoczyć 98 to jump, to leap; to pop out (to a shop) =skakać
słoń 328 elephant
do-|finans|-ować 10 to subsidise <finansować #extra
gór|-nicz|-y 26 mining-, miners’ <górnik
reputacja 1 reputation
wy-|świetl|-ić 363 to display, to show, to project <światło =wyświetlać #out||(verb)
śn|-ić 397 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
czar|-ownic|-a 25 witch <czarownik
prowok|-acja 1 provocation; set-up, sting <prowokować ~INTL:cja
realia 346 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 27 homage, tribute
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 2 setting <ustawić ~NOM:vn
market 9 supermarket, large store
po-|witać 33 to welcome, to greet <witać =witać ~ASP:pf
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 7 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 1 illustration <ilustrować ~INTL:cja
smartfon 138 smartphone
nominować 67 to nominate
do-|nies|-ienie 2 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
inżynier|-ia 1 engineering <inżynier #|(noun)
innowacja 1 innovation
nudz|-ić 259 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 25 rainbow
brygada 29 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 20 power industry, energy sector <energia ~INTL:yka
ląd 27 land (not sea)
prześladowa|-nie 2 persecution <prześladować ~NOM:vn
pilny 5 urgent; diligent, hard-working
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
u-|przedz|-ić 50 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|woł|-ywać 354 to call (for: do), urge <wołać ~ASP:ipf #onto
szczur 158 rat
przy-|pomn|-ienie 2 reminder <przypomnieć ~NOM:vn
hipokryzja 1 hypocrisy
współ-|czu|-cie 23 compassion, sympathy <współczuć ~NOM:vn
imponować 144 to impress =zaimponować
rozległy 135 extensive, vast, wide-ranging
Auschwitz 55 Auschwitz (the Nazi German camp)
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 345 model, pattern, standard <wzór #|(noun)
opol|-ski 12 of Opole (a city and province) <Opole ~ADJ:ski
za-|wał 35 heart attack <zawalić ~NOM:zero
po-|sł|-anka 3 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 1 residence, mansion <rezydować ~INTL:cja
kijow|-ski 12 of Kyiv <Kijów ~ADJ:ski
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
wagon 4 (railway) carriage, wagon
po-|gonić 201 to chase off; to hurry (someone) along <gonić =poganiać
o-|grodzić 50 to fence, to fence in <grodzić =ogradzać #around
dystrykt 9 district
zderzyć 98 (się) to collide, to crash (with: z) =zderzać
karet|-ka 3 ambulance <kareta ~DIM:fn
terror 28 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 15 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 65 little son, sonny <syn ~DIM:m
detektyw 61 detective
oszczędzać 7 to save, to economise; to spare <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 12 racist <rasista ~ADJ:ski
wy-|start|-ować 76 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 18 Płock (a city in Poland)
semestr 28 semester, term
naz|-ist|-owski 12 Nazi <nazista ~ADJ:ski
z-|martw|-ić 45 to worry, to upset <martwić =martwić ~ASP:pf
pisowski 12 of PiS (the Law and Justice party)
o-|grzewać 7 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
trzęs|-ienie 2 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 2 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 24 hairstyle, haircut
projekt|-ant 38 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 7 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
urzęd|-owy 0 official <urząd ~ADJ:owy
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 102 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 75 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 2 concentration (of a substance)
satysfakcja 1 satisfaction
o-|chron|-iarz 31 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 98 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 163 grandson, grandchild
przy-|czyniać 16 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf
angażować 11 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
posterunek 21 police station; post (of a guard)
ambit|-ny 5 ambitious <ambicja ~ADJ:ny
kontuzja 1 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 5 absurd, ridiculous <absurd ~INTL:alny
w-|ciel|-ić 41 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
rościć 670 to claim, to lay claim (to: do)
petycja 1 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
parametr 28 parameter
roz-|walić 41 to wreck, to smash, to knock down; (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 5 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 3 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 1 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal) =wkurzać
prze-|bud|-owa 77 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 159 Gliwice (a city)
Petersburg 18 St Petersburg
zgadnąć 388 to guess =zgadywać
blizna 112 scar
do-|finans|-owa|-nie 2 subsidy, funding <dofinansować ~NOM:vn
biografia 1 biography
transform|-acja 1 transformation <transformować ~INTL:cja
saudyjski 12 Saudi, Saudi Arabian
feminist|-ka 3 feminist (a woman) <feminista ~SFX:fem
po-|sunąć 115 to move, to push along; (się) to advance <sunąć =posuwać #along
materia 1 matter, substance
nad-|u-|ży|-ć 146 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 4 algorithm
reporter 32 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 57 to encourage <chęć =zachęcać #starting||(verb)
molestować 176 to harass, molest
sarkazm 4 sarcasm
s-|późn|-ić 42 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
obszerny 5 extensive, spacious
Arabia 1 Arabia
o-|świetl|-ić 363 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
urok 13 charm; spell
czuwać 16 to keep watch (over: nad), to stay awake
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
gęba 490 (informal) mouth, mug
siać 687 to sow, to spread =posiać
ciotka 3 aunt
jedn|-o-|lit|-y 62 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 5 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 14 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 24 digit, figure
Islandia 1 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 9 horizon
czaszka 3 skull
Alicja 1 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
s-|chronić 223 (się) to take shelter, to take refuge <chronić =chronić #done
za-|skak|-ujący 26 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 72 helicopter
dekor|-acja 1 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 91 fatty, greasy, fat
nad-|u-|ży|-cie 23 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 48 football
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 86 pretext, excuse
weteran 61 veteran
narzeczony 83 fiancé; (narzeczona) fiancée
ciast|-eczko 52 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
brąz 4 brown (the colour); bronze
seks|-owny 5 sexy <seks ~ADJ:ny
jawić 513 (się) to appear (as)
perfumy 81 perfume
rezygnować 109 to give up, to resign (from: z) =zrezygnować
policzek 627 cheek; slap in the face
melodia 1 melody, tune
prostytutka 3 prostitute
bra|-ctwo 14 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 20 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 24 candidacy, nomination <kandydat #|-ure
bud|-ka 3 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 1 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 19 a woman’s name
pedofil 297 paedophile
wz-|mac|-n|-iać 7 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 70 rabbit <król #|little
organ|-iczny 0 organic <organ ~INTL:yczny
święc|-ić 161 to bless; to celebrate <święty =poświęcić ~VRB:ić
wy-|walić 41 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
za-|mieszczać 47 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 12 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 117 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 302 grain, seed, bean
do-|kończ|-yć 15 to finish, to complete <kończyć =dokańczać #to the end
Patryk 163 a man’s name
maraton 4 marathon
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
Nina 6 a woman’s name
epidemia 1 epidemic
pająk 70 spider
duet 9 duet, duo
wy-|musić 95 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 160 fine (penalty)
Hollywood 324 Hollywood
zalec|-enie 2 recommendation <zalecić ~NOM:vn
upał 35 heat, hot weather
o-|płacić 57 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 100 to infect; (się) to catch (an illness) =zarażać
grypa 6 flu, influenza
luź|-ny 5 loose; relaxed, casual <luz ~ADJ:ny
tortura 24 torture
koment|-ator 32 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 26 legal, law (studies, firm) <prawnik #law
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
definiować 11 to define =zdefiniować
Agata 19 a woman’s name
adapt|-acja 1 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
ołtarz 54 altar
u-|chwalić 41 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 31 volunteer
pis|-ar|-ka 3 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 2 idea, notion <wyobrazić ~NOM:vn
suknia 30 gown, (long) dress
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 28 charm, spell; (plural) magic
plastik 13 plastic
racjonalny 5 rational, reasonable
mgła 238 fog, mist
rad|-os|-ny 127 joyful, cheerful, happy <radość ~ADJ:ny
oszust 603 cheat, fraudster, con man
bluza 6 sweatshirt, hoodie
na-|ruszać 7 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 2 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 2 claim <rościć ~NOM:vn
na-|głów|-ek 22 headline, heading <głowa #on||thing
pysk 18 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 604 insect
chirurg 293 surgeon
pięćdziesiąt 177 fifty
rondo 281 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 6 cabin, cubicle, booth
dzielny 5 brave, courageous
zdradzać 7 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 1 explosion <eksplodować ~INTL:cja
u-|trudn|-ić 42 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
prze-|twarzać 7 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 37 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 35 ritual
o-|czyszczać 7 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf
cegła 238 brick
deklarować 11 to declare, to pledge =zadeklarować
mod|-ny 5 fashionable, trendy <moda ~ADJ:ny
kocioł 529 boiler, cauldron
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
śledź 257 herring
u-|sprawiedliw|-ić 45 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 145 sledgehammer
wy-|kluczać 7 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf
uroczysty 91 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 1 migration <migrować ~INTL:cja
mini|-ony 83 past, last, bygone <minąć ~PART:ny
dziewica 25 virgin
wy-|twór|-nia 30 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 32 instructor <instruować #|one who
rebeli|-ant 38 rebel, insurgent <rebelia #|one who
kibel 165 toilet, bog (informal)
pan|-owa|-nie 2 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 12 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 94 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 235 bonus
mnich 240 monk
komuna 6 communist regime (informal); commune
na-|pędzać 7 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 7 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 2 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
plama 6 stain, spot
Tarnów 210 Tarnów (a city)
gołąb 497 pigeon, dove
benzyna 6 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 158 mosquito
brzm|-ienie 2 sound, tone; wording <brzmieć ~NOM:vn
na-|lot 9 air raid, (police) raid; coating <lot
korekta 19 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 305 to allow, to permit (mostly: dozwolony) =dozwalać
za-|jś|-cie 23 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 786 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 56 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 238 needle
Pakistan 4 Pakistan
zjadać 7 to eat, to eat up <zjeść =zjeść
dąż|-enie 2 striving, pursuit <dążyć ~NOM:vn
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
elektronika 20 electronics
rob|-ot|-nicz|-y 26 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 55 rent
do-|gadać 33 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 61 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 9 ceiling
obojętny 5 indifferent; neutral
witamina 6 vitamin
s-|przeciwiać 16 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf
o-|mijać 7 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 77 extension, expansion, development <rozbudować #||(noun)
bestia 1 beast, monster
szerz|-yć 78 to spread, to propagate <szeroki ~VRB:ić
rozmaity 150 various, all sorts of
dam|-ski 12 women’s, ladies’ <dama ~ADJ:ski
frytka 3 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 2 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 79 to let in, to admit <puścić =wpuszczać #in
amator 32 amateur; lover, fan (of something)
frajer 32 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 417 a woman’s name (short for Joanna)
represja 1 repression, reprisal
kul|-ka 3 small ball, bullet <kula ~DIM:fn
po-|chować 33 to bury; to hide away <chować =chować #done
detal 48 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 11 to register, to record <rejestr =zarejestrować ~VRB:ować
marihuana 6 marijuana, cannabis
po-|służ|-yć 227 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 2 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 7 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
na-|ślad|-ować 11 to imitate, copy <ślad ~VRB:ować #onto
ob-|licz|-enie 2 calculation <obliczyć ~NOM:vn
Floryda 29 Florida
wy-|nalaz|-ek 21 invention <wynaleźć ~NOM:ek
po-|liczyć 15 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 88 a man’s name
ob-|winiać 7 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf
nacjonalizm 4 nationalism
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
u-|ży|-tk|-owa|-nie 2 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 1 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 423 pale
szum 4 noise, hum; hype
bańka 419 bubble; (informal) a million
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
kwestion|-ować 11 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
inter-|akcj|-a 1 interaction <akcja #between
len|-iwy 40 lazy <leń #|(adjective)
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 58 podium, platform
granat 9 grenade; navy blue; pomegranate
dyplomacja 1 diplomacy
rejon|-owy 0 district, local <rejon ~ADJ:owy
po-|siad|-acz 31 owner, holder <posiadać ~SFX:agent
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 38 pensioner, retired person
przy-|bliż|-yć 15 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 6 a woman’s name
Teresa 6 a woman’s name
wice-|minister 232 deputy minister <minister #deputy
arka 3 ark (as in Noah’s ark)
argentyń|-ski 12 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 68 clothing (formal) <odziać #|dress|(noun)
za-|kłócić 57 to disturb, to disrupt <kłócić =zakłócać #done
pącz|-ek 22 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 102 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 12 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 45 to condemn =potępiać
szał 35 frenzy, rage, craze
tenis 138 tennis
narząd 27 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 1 faction, group (within a party)
przysługiwać 659 to be due (to), to be someone’s right
o-|grodz|-enie 2 fence <ogrodzić ~NOM:vn
durny 5 (informal) stupid, dumb
sałat|-ka 3 salad <sałata ~DIM:fn
bluz|-ka 3 blouse, top <bluza ~DIM:fn
ewaku|-acja 1 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 3 female cat <kot ~SFX:fem
orzech 154 nut
kompromis 4 compromise
biznesmen 61 businessman <biznes
s-|chron|-ienie 2 shelter, refuge <schronić ~NOM:vn
resort 9 ministry, government department
z-|nudz|-ić 50 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 6 diagnosis
ucz|-en|-nica 25 pupil, student (a girl) <uczeń #||woman
ogród|-ek 22 small garden; beer garden <ogród ~DIM:m
Wiedeń 762 Vienna
kaplica 25 chapel
ze-|jś|-cie 23 descent, way down <zejść ~NOM:vn
dzwon|-ek 22 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
czepiać 36 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 2 farewell <pożegnać ~NOM:vn
partner|-ka 3 partner (a woman) <partner ~SFX:fem
wz-|budzić 50 to arouse, to inspire, to cause <budzić =wzbudzać #up
Sydney 60 Sydney
gęsty 91 dense, thick (of soup, fog or hair)
pompa 6 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 7 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
roz-|liczyć 15 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
z-|walniać 7 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 89 ram; (informal) idiot
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
kark 13 back of the neck, nape
wy-|przedz|-ić 50 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 15 to cure, to heal <leczyć =leczyć ~ASP:pf
syryj|-ski 12 Syrian <Syria ~ADJ:ski
prorok 17 prophet
emigr|-ant 38 emigrant <emigrować #|one who
demokrat|-a 124 democrat <demokracja
prze-|mieszczać 7 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf
modyfik|-acja 1 modification <modyfikować ~INTL:cja
gonić 169 to chase, to run after
orbita 19 orbit
Mazury 81 Masuria (the lake region)
miedź 256 copper
browar 431 brewery; (slang) beer
skraj 55 edge, brink, verge
katar 28 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 7 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 1 reduction, cut <redukować ~INTL:cja
Krym 4 Crimea
za-|miesz|-ki 162 riots <zamieszać #all over|mix
po-|zwać 101 to sue, to take to court <zwać =pozywać #done
drink 70 (alcoholic) drink, cocktail
smog 13 smog
szmata 19 rag, cloth
po-|cał|-ować 76 to kiss <całować =całować ~ASP:pf
cząst|-ka 3 particle, small part <część ~DIM:fn
saga 49 saga
garnitur 28 suit (for a man)
zazdrość 8 envy, jealousy
kiełbasa 6 sausage
płód 63 foetus
prefer|-encja 1 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 3 emptiness, void <pusty #|thing
rektor 32 rector, vice-chancellor (of a university)
s-|palać 7 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 1 grievance, resentment; claim
bilans 194 balance, balance sheet; overall result
jelito 104 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 50 to reward, give a prize to =nagradzać
zazdros|-ny 127 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 89 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 74 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
małżonek 65 husband, spouse (formal)
Maroko 59 Morocco
win|-ić 765 to blame <wina #|(verb)
wy-|marzyć 275 to dream of, to dream up <marzyć #out
wy-|głos|-ić 95 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 1 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 27 episode, incident; bit part
Igor 118 a man’s name
za-|decydować 188 to decide, to determine <decydować =decydować #done
proporcja 1 proportion, ratio
infekcja 1 infection
fortuna 6 fortune
szef|-owa 191 boss (a woman) <szef ~SFX:fem
grzeczny 5 polite, well-behaved
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Georgia 1 Georgia (the US state)
ham|-ulec 253 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
naklej|-ka 3 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 6 curtain, screen, cover <zasłonić
pył 35 dust, powder
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
małżeń|-ski 12 marital, marriage <małżeństwo ~ADJ:ski
guzik 18 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 18 sensor, detector <czuć ~SFX:nik
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
żon|-aty 62 married (of a man) <żona ~ADJ:aty #wife|having …
przysięg|-a 382 oath <przysięgać
pokrój 371 kind, sort, ilk (of person)
bagno 195 swamp, marsh; mess
od-|palić 41 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 106 core; (spinal) cord; root (of a word)
s-|po-|żyć 147 to consume, to eat (formal) <żyć =spożywać #done|(faded)
rejs 4 cruise, voyage; (scheduled) flight
tępy 40 blunt; dull; dim, stupid
manewr 28 manoeuvre
pirat 38 pirate
wice-|prezes 61 vice-president, deputy chairman <prezes #deputy
osob|-nik 17 individual, specimen <osobny ~SFX:nik
wierzch 74 top, upper side
klauzula 71 clause (in a contract)
lipa 6 lime tree; (slang) fake, dud
retoryka 20 rhetoric
po-|gotowi|-e 64 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 6 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 2 influence, interaction <oddziaływać ~NOM:vn
grill 311 barbecue, grill
zderz|-enie 2 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 2 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 30 cooperative, housing cooperative
sługa 695 servant
zgad|-ywać 174 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 6 curse <kląć
zapobiega|-nie 2 prevention <zapobiegać ~NOM:vn
lokat|-a 19 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
czterdzieści 298 forty
piosen|-k|-arz 31 singer <piosenka ~SFX:arz
domin|-acja 1 domination, dominance <dominować ~INTL:cja
Walia 1 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
manipulować 11 to manipulate =zmanipulować
konfront|-acja 1 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
procesor 72 processor (in a computer)
niniejszy 113 this, the present (in documents)
od-|zywać 36 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
obiekt|-ywny 5 objective <obiekt ~INTL:alny
za-|walić 41 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 15 to entrust <wierzyć =powierzać #over
przy-|rost 86 increase, growth <przyrosnąć ~NOM:zero
moduł 35 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 9 cabaret, comedy show
beczka 3 barrel, cask
po-|kochać 33 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 1 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
szczep|-ienie 2 vaccination <szczepić ~NOM:vn
kanadyj|-ski 12 Canadian <Kanada ~ADJ:ski
z-|równoważyć 15 to balance, to offset <równoważyć =równoważyć ~ASP:pf
fort 9 fort
deficyt 9 deficit, shortage
strzec 710 to guard, to protect; (się) to beware (of)
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 15 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 2 order, ordinance <zarządzić ~NOM:vn
Indonezja 1 Indonesia
jazz 4 jazz
ekologia 1 ecology, environmentalism
ob-|niżać 7 to lower, reduce <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 17 predecessor <poprzedni ~SFX:nik
koza 236 goat
z-|mieścić 377 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 125 nucleus, core; testicle
jeleń 328 stag, red deer; (informal) sucker
u-|przedz|-enie 2 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 23 consumption <spożyć ~NOM:vn
przeciw-|działać 16 to counteract, to prevent <działać #against
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
hejt 9 online hate, abuse
słowiań|-ski 12 Slavic, Slavonic <Słowianin ~ADJ:ski
o-|grzewa|-nie 2 heating <ogrzewać ~NOM:vn
wariat 38 madman, lunatic
po-|stanawiać 111 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 510 Spaniard <Hiszpania
Pacyfik 13 the Pacific
import 9 import, imports
uniwersyte|-cki 12 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 14 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 1 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 1 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 169 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 12 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 3 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 43 socialist <socjalizm ~INTL:ista #social
ignorancja 1 ignorance
rów 673 ditch
ekstra-|klas|-a 6 top division, premier league (in sport) <klasa #extra
zmaga|-nie 2 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 16 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 29 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 158 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 7 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 5 cool, chilly <chłód ~ADJ:ny
od-|now|-ić 148 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
patron 61 patron, patron saint
przyzwoity 150 decent, respectable
wy-|tworzyć 184 to produce, to make, to generate <tworzyć =wytwarzać #out
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 43 atheist <ateizm ~INTL:ista
nędza 25 poverty, misery
buda 29 shed, kennel; (informal) school
gapić 209 (się) to stare, to gape (at: na)
koncert|-owy 0 concert- <koncert ~ADJ:owy
wy-|pad 27 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
od-|sunąć 115 to move away, to push aside <sunąć =odsuwać #away
o-|cal|-eć 245 to survive, to be saved <cały #make||become
aukcja 1 auction
błękit|-ny 5 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 11 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 1 Macedonia
płomień 106 flame
wy-|równ|-ać 33 to level, to even out; to equalise <równać =wyrównywać #to the end
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 2 explanation <wytłumaczyć ~NOM:vn
koncentrować 109 to focus; (się) to concentrate (on: na) =skoncentrować
szczątek 22 remnant, fragment
Abraham 39 Abraham (in the Bible); a man’s name
wrak 13 wreck
zbawić 45 to save, to redeem =zbawiać
pół|finał 35 semi-final <finał ~CMP:compound #half|final
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
nie-|podleg|-ły 53 independent, sovereign <podległy ~ADJ:neg
wy-|czuć 146 to sense, to feel, to detect <czuć =wyczuwać #out
razić 279 to dazzle; to offend, to jar
reżyser|-ia 1 directing, direction (of a film) <reżyser #|(noun)
s-|pód 63 bottom, underside <pod #from|under
cover 28 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 462 demo (recording or version)
konsult|-ant 38 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 53 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 64 coalfield, mining region, basin
w-|cisnąć 183 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 5 susceptible, prone (to: na)
z-|u-|ży|-cie 23 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
o-|świecić 57 to enlighten; to light up <świecić =oświecać #all around
szczątki 394 remains, wreckage
ochot|-nik 17 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
jedenaście 131 eleven
Danka 3 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 148 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 36 to click =kliknąć
pieróg 615 filled dumpling (as in pierogi)
Bartosz 88 a man’s name
grup|-ka 3 small group <grupa ~DIM:fn
mocz 69 urine
porcja 1 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 3 bread roll
po-|gard|-a 29 contempt, scorn <pogardzić ~NOM:zero
gładki 141 smooth, even; plain (unpatterned)
śmiały 725 bold, daring
patologia 1 pathology; (social) dysfunction
skutk|-ować 144 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 6 directive
trop 4 trail, track; clue, lead
prosz|-ek 21 powder <proch ~DIM:m
rozproszyć 15 to scatter, to disperse; to distract =rozpraszać
diecezja 1 diocese
za-|wiad|-om|-ić 45 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
cesar|-ski 12 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 2 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 81 Athens
hamować 11 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 2 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 12 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 131 fifteen
prze-|wóz 218 transport, carriage <przewieźć ~NOM:zero
inform|-ator 32 informer, informant; guide (a booklet) <informować #|one who
dzwon 4 bell (big)
kurczyć 107 to shrink something; (się) to shrink =skurczyć
Tatry 81 the Tatra Mountains, the Tatras
szkic 55 sketch, draft, outline
po-|sprzątać 33 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 24 invoice; texture
kusić 175 to tempt =skusić
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
doktryna 6 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 81 visit, visiting <odwiedzić #|(noun)
roz-|czar|-owa|-nie 2 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 43 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 112 plane, surface; level <płaski
białorus|-ki 12 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 45 to marry, to wed <ślub =poślubiać #done||(verb)
hall 48 hall, lobby
pielgrzym|-ka 3 pilgrimage <pielgrzym #|(activity)
chudy 294 thin; lean, low-fat
Konrad 157 a man’s name
getto 104 ghetto
sowa 77 owl
Gorzów 210 Gorzów (a city)
lektor 32 voice-over reader; language teacher
po-|malować 10 to paint <malować =malować #done
żółw 832 tortoise, turtle
piramida 29 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 2 indication <wskazać ~NOM:vn
gośc|-in|-ny 5 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 2 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 37 to characterise, to mark <cecha ~VRB:ować
powol|-ny 5 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 41 to burn out; to smoke; to fire (a gun) <palić =wypalać #|burn
wid|-n|-ieć 343 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
Singapur 28 Singapore
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
deser 28 dessert
wędr|-ówka 3 hike, trek, wandering <wędrować #|(activity)
przy-|witać 33 to welcome, to greet; (się) to say hello <witać =witać #arriving
słup 51 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
premia 1 bonus (extra pay)
higiena 6 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
jacht 9 yacht
zastęp|-czy 26 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
statut 9 charter, articles of association
sweter 197 jumper, sweater
fajka 3 pipe (for smoking); (informal) cigarette
placek 22 flat cake, pancake
odporny 5 resistant, immune (to: na)
rozpowszechnić 42 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 3 thin pipe, tube; straw <rura ~DIM:fn
rysa 6 scratch, crack
kozak 18 boot (high)
spam 4 spam (junk email)
Szkocja 1 Scotland
u-|nie-|moż|-liw|-iać 16 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 1 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 1 consumption <konsumować ~INTL:cja
patriarcha 610 patriarch
Armenia 1 Armenia
s-|kojarz|-enie 2 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 74 dust; gunpowder
ojcz|-ysty 73 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 2 food, nourishment <żywić ~NOM:vn #(faded)
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
motyl 316 butterfly
za-|sił|-ek 21 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 745 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 75 shortage, deficiency
za-|gub|-ić 45 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
w-|liczać 47 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 138 drone
dyktator 32 dictator
szachy 87 chess
o-|świetl|-enie 2 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 472 wire; knitting needle
mazur|-ski 12 of Masuria (the lake region) <Mazury ~ADJ:ski
zbrodn|-iarz 31 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 3 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 229 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 23 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 69 luggage, baggage
rozpacz 68 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 6 hypothesis
interpretować 11 to interpret =zinterpretować
skłonić 94 to induce, to prompt, to persuade =skłaniać
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
wuj 80 uncle
koc 181 blanket
tecz|-ka 3 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 5 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 28 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 5 expensive, costly <koszt ~ADJ:ny
komp 89 computer (informal) <komputer
sporządzić 50 to draw up, to prepare, to make =sporządzać
pluć 619 to spit =plunąć
legion 4 legion
za-|bez-|pieczać 7 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf
komin 51 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 184 to recreate, to restore; to play back <tworzyć =odtwarzać #back
gigant 38 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 198 member (a woman) <członek ~SFX:fem
wice-|prezydent 38 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
za-|żądać 230 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 55 lunch
spowiedź 190 confession (in church) <spowiadać
wiać 758 to blow (of the wind) =powiać
apel|-ować 285 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 40 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 70 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
w-|nios|-k|-ować 109 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
Małopolska 20 Lesser Poland (the region around Kraków)
słup|-ek 22 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliwiać 7 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf
wid|-ownia 30 audience; auditorium <widz ~SFX:place
po-|bór 75 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 1 division (of an army)
susz|-a 182 drought <suchy
guz 137 bump, lump, tumour
krw|-aw|-ić 209 to bleed <krwawy ~VRB:ić
roz-|pad 27 break-up, disintegration, decay <rozpaść ~NOM:zero
od-|żywiać 7 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf
remis 4 draw, tie (in sport)
Szwed 395 Swede <Szwecja
za-|dłuż|-enie 2 debt <zadłużyć ~NOM:vn
delta 19 delta (river mouth or Greek letter)
rumuń|-ski 12 Romanian <Rumunia ~ADJ:ski
kreować 11 to create, shape =wykreować
rehabilit|-acja 1 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 1 immigration <imigrować ~INTL:cja
s-|krzywdzić 50 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
gruz 4 rubble, debris
komunikować 37 to communicate, to announce =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
Bośnia 30 Bosnia
gener|-ator 72 generator <generować #|thing that
wulkan 4 volcano
majtki 162 knickers, underpants
banknot 9 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|prośc|-ić 79 to simplify <prosty =upraszczać ~VRB:ić #make
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
wy-|czerpać 136 to exhaust, to use up <czerpać =wyczerpywać #to the end
supermarket 9 supermarket
tweet|-ować 97 to tweet <tweet =zatweetować ~VRB:ować
zakon|-nic|-a 25 nun <zakonnik
atom 4 atom
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 479 (rude) old man; beggar; grandfather
chwil|-ka 3 a moment, a second <chwila ~DIM:fn
hierarchia 1 hierarchy
skocz|-ek 65 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 109 to compete (with: z) <rywal ~VRB:ować
machać 16 to wave =machnąć
odsłonić 265 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
w-|pływ|-owy 40 influential <wpływ ~ADJ:owy
odzwierciedlać 7 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
rys 4 feature, trait; outline
tarnow|-ski 12 of Tarnów <Tarnów ~ADJ:ski
krat|-ka 3 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 5 ruthless; absolute <względny ~ADJ:neg
prom 4 ferry; (space) shuttle
błona 6 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 5 open, public, not secret
cera 24 complexion, skin (of the face)
pod-|palić 41 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 167 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 11 to prefer
trylogia 1 trilogy
pszczoła 661 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 19 instalment
motyw|-ować 11 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 24 prefecture
sam|-o-|bój|-czy 26 suicidal, suicide <samobójca #|||(adjective)
nuda 29 boredom; bore (a person)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 11 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 5 risky <ryzyko ~ADJ:ny
star|-ost|-a 707 district governor; class representative <stary #|-ness
swo|-isty 73 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 1 (electoral) law, (tax) code
londyń|-ski 12 London, of London <Londyn ~ADJ:ski
sedno 14 heart (of the matter), crux, essence
brew 430 eyebrow
gacie 159 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 2 tiredness <zmęczyć ~NOM:vn
tanc|-erz 31 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 23 city centre <miasto #in the middle of
los|-owy 0 random, chance <los ~ADJ:owy #chance
rzeź 256 slaughter, massacre
szwajcar|-ski 12 Swiss <Szwajcaria ~ADJ:ski
latarnia 30 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 1 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
za-|nie-|dbać 33 to neglect <dbać =zaniedbywać #(faded)|not
szambo 14 cesspit, septic tank
pułk 13 regiment
za-|łatwiać 7 to arrange, to deal with, to sort out <załatwić =załatwić ~ASP:ipf
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
wykroczenie 2 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 49 a woman’s name
ekscytować 208 to excite; (się) to get excited =podekscytować
bombard|-ować 11 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 2 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 338 to bloom, flower; to flourish =zakwitnąć
Madagaskar 28 Madagascar
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
obe-|jś|-cie 23 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 12 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
los|-ować 176 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
Oskar 118 a man’s name
kurator 32 guardian, probation officer; curator
przy-|tulić 41 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 43 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 2 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 12 a certain, one (before a name) <jaki #some
rzetelny 5 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 75 selection, choice <dobrać ~NOM:zero
na-|ciskać 7 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 107 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 245 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 2 extension <przedłużyć ~NOM:vn
radar 28 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 2 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 59 habitat, homestead ~SFX:isko #settle
Oświęcim 268 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 43 activist <aktywny ~INTL:ista
głow|-ica 25 warhead; head (of a machine) <głowa #|thing
na-|rażać 7 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf #|strike
sztywny 5 stiff, rigid
komfort 9 comfort
ob-|raź|-liwy 40 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 702 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
cofać 16 to move back, to reverse; (się) to step back =cofnąć
kombinować 67 to scheme, to wangle; to combine =skombinować
nadzor|-czy 26 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 7 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 409 zombie
zdobić 813 to decorate, to adorn =ozdobić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 1 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 59 tango
doświadczać 7 to experience, to undergo <doświadczyć =doświadczyć
biodro 125 hip
rozstrzygnąć 108 to settle, to decide, to resolve =rozstrzygać
sztandar 28 banner, flag
parodia 1 parody
s-|kraść 390 to steal <kraść =kraść #off
za-|oszczędzić 50 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 5 dynamic <dynamika ~INTL:yczny
pula 71 pool, pot (of money, prizes)
kwadrat 9 square
tablicz|-ka 3 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 26 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 2 taxation <opodatkować ~NOM:vn
Rita 19 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
obyczaj 55 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 20 psyche, mind
sekta 19 sect, cult
po-|więk|-sz|-ać 7 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 163 sorcerer, wizard
Damian 39 a man’s name
celebryta 124 celebrity
kurz 69 dust
sens|-owny 5 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 557 holder of a master’s degree
po-|ciągać 7 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 41 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 46 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 329 calibre
ryb|-ka 3 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
gryźć 503 to bite, to chew; (się) to clash (colours) =ugryźć
czerń 128 black, blackness <czarny
wał 35 embankment; shaft
Borys 39 a man’s name
kończ|-yna 6 limb <koniec #|(noun)
adopc|-ja 1 adoption <adoptować #|(noun)
dylemat 9 dilemma
czter|-dziest|-y 73 fortieth <czterdzieści
ze-|rwa|-nie 2 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 18 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzeniać 7 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf
kilo 60 kilo <kilogram
troje 205 three (children, or a mixed group)
za-|truć 147 to poison, to contaminate <truć =zatruwać #done
prymitywny 5 primitive, crude
koktajl 48 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 167 to worry, to alarm <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 2 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 19 punchline, point (of a story)
po-|szanowa|-nie 2 respect <szanować ~NOM:vn #done
kukurydza 182 maize, sweetcorn
za-|kłóc|-enie 2 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 290 beetroot; (insulting) yokel, lout
kanclerz 31 chancellor
talk 13 talc, talcum powder
równa|-nie 2 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 32 hairdresser, barber
monopol 48 monopoly
nadzor|-ować 11 to supervise, oversee <nadzór ~VRB:ować
zachwycać 66 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 2 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 496 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 16 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
wy-|przedzać 7 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf
wydaw|-niczy 26 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 349 pearl
fanatyk 17 fanatic
czosnek 21 garlic
maść 8 ointment
zioło 333 herb
osiedlić 221 (się) to settle =osiedlać
szczęka 20 jaw
autentyczny 5 authentic, genuine
szata 19 robe, garment
operować 11 to operate (on) =zoperować
dojrzeć 245 to ripen, to mature; to catch sight of =dojrzewać
buzia 30 (affectionate) face, mouth; kiss
odsłon|-a 6 new version; page view; scene (of a play) <odsłonić
pseudo 60 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 12 gay <gej ~ADJ:ski
drzeć 307 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 99 Zabrze (a city in Silesia)
subtelny 5 subtle, delicate
rozważa|-nie 2 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 47 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 3 carrot <marchew ~DIM:fn
wy-|czu|-cie 23 feel, sense, tact <wyczuć ~NOM:vn
turbo 60 turbo, turbocharger
norwe|-ski 12 Norwegian <Norwegia ~ADJ:ski
identyfikować 11 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 19 cassette, tape
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
o-|ciepl|-ić 221 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
menadżer 118 manager
blondyn|-ka 3 blonde, fair-haired woman <blondyn ~SFX:fem
rozum|-ować 97 to reason <rozum ~VRB:ować
po-|średni 46 indirect; intermediate <średni #(faded)|middle
nuta 19 note (in music); hint, touch
prze-|mow|-a 77 speech, address <przemówić #through|speak
oliwa 6 olive oil
symbol|-izować 392 to symbolise <symbol ~VRB:ować
studnia 30 well (for water)
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
nad-|miar 28 excess, surplus <miara #over
wy-|gnać 33 to banish, drive out <gnać =wyganiać #|drive, chase
koryto 104 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
pomoc|-nicz|-y 26 auxiliary, ancillary <pomocnik
systemat|-yczny 5 systematic, regular <system ~INTL:yczny
łyżka 3 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 12 victorious, winning <zwycięzca ~ADJ:ski
Nepal 48 Nepal
łąka 20 meadow
mis|-ka 3 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 452 a sweet, a piece of candy <cukier ~DIM:m
od-|różniać 16 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf
po-|lep|-sz|-yć 15 to improve <lepszy =polepszać ~VRB:ić #make
blacha 153 sheet metal; baking tray
wy-|chow|-awczy 26 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 3 pill
perfekc|-yjny 5 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 3 fan (a woman) <fan ~SFX:fem
o-|zdob|-ny 5 decorative, ornamental <ozdoba ~ADJ:ny
truć 215 to poison =otruć
przy-|kryw|-ka 3 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 2 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 7 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 1 bond (in finance)
skarpet|-ka 3 sock <skarpeta ~DIM:fn
ob-|rób|-ka 3 processing, treatment <obrobić ~NOM:ek #all around|do
alfabet 9 alphabet
o-|krąż|-yć 15 to circle, go round <krążyć =okrążać #around
elewacja 1 façade
ob-|liczać 7 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
belka 3 beam (of wood)
biżuteria 1 jewellery
doktor|-at 9 doctorate, PhD <doktor #|(noun)
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
dynamika 20 dynamics
reklam|-ować 11 to advertise; to complain about (goods) <reklama ~VRB:ować
wdowa 77 widow
autonomia 1 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
brud 27 dirt
zwierz|-ak 70 animal, pet <zwierzę #|(informal)
robak 70 worm, bug
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
walnąć 108 to hit, to bang, to whack <walić =walić
mąka 20 flour
narta 19 ski
stadium 58 stage (of an illness, a project)
o-|pracow|-ywać 56 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 11 to occupy
naleśnik 164 pancake, crêpe
na-|wyk 13 habit <nawyknąć #into the habit|used to
roz-|mieścić 79 to place, distribute <mieścić =rozmieszczać #around|place
w-|ciskać 7 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
dojrzewać 16 to ripen, to mature <dojrzeć =dojrzeć
s-|formuł|-owa|-nie 2 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 37 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
włókno 195 fibre
wilgot|-ny 5 damp, moist <wilgoć ~ADJ:ny
zupełny 5 complete, total
wy-|po-|wiedz|-enie 2 notice (ending a contract) <wypowiedzieć ~NOM:vn
kosz|-yk 18 basket <kosz ~DIM:m
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
cząst|-eczka 3 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 8 honesty <uczciwy ~SFX:osc
nie-|pewn|-ość 8 uncertainty <niepewny ~SFX:osc
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 2 counteraction <przeciwdziałać ~NOM:vn
ława 6 bench; coffee table
na-|po|-ić 575 to give a drink to, to water (animals) <poić =poić #full
pierścion|-ek 22 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 2 surprise, astonishment <zdziwić ~NOM:vn
mobiliz|-acja 1 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 2 warming; insulation <ocieplić ~NOM:vn
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
biuletyn 4 bulletin, newsletter
koordyn|-ator 32 coordinator <koordynować #|one who
portugal|-ski 12 Portuguese <Portugalia ~ADJ:ski
animować 152 to animate
fach|-owiec 114 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 19 envelope
s-|tocz|-nia 30 shipyard <toczyć ~SFX:place #down|roll
prze-|wozić 279 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 49 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 26 workers’, staff- <pracownik #|the … one
klon 528 maple (klonu); clone (klona)
pluton 4 platoon; Pluto; plutonium
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 94 to protect (from: przed) <chronić =chronić ~ASP:pf
zając 798 hare
form|-ować 11 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 1 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 7 to make fun of, to ridicule <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 24 row, scene
krzywdzić 119 to harm, to hurt, to wrong =skrzywdzić
sierota 19 orphan
krata 19 bars, grating; check (pattern)
centy-|metr 72 centimetre; tape measure <metr #hundredth
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
nić 334 thread
zaćmić 42 to eclipse, outshine =zaćmiewać
interfejs 4 interface
narzeka|-nie 2 complaining <narzekać ~NOM:vn
u-|biór 75 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 15 to measure out; to aim <mierzyć =wymierzać #out
oszczędzić 50 to save; to spare =oszczędzać
s-|płacić 57 to pay off, to repay <płacić =spłacać #down
elegancki 485 elegant, smart
roz-|patrzyć 15 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 218 frost, freezing weather
za-|brzmieć 407 to sound, to ring out <brzmieć =brzmieć #starting
luksus 4 luxury
rockowy 0 rock (music)
frustr|-acja 1 frustration <frustrować ~INTL:cja
los|-owa|-nie 2 draw (of lots, a lottery) <losować ~NOM:vn #lot
wygoda 93 comfort, convenience
prze-|sł|-anka 3 premise, indication <przesłać #ahead|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
prze-|suwać 7 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
ekspoz|-ycja 1 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 14 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 2 reasoning <rozumować ~NOM:vn
z|martwych|w-|stać 378 to rise from the dead <wstać #from|the dead|up|stand
anulować 11 to cancel, annul
z-|niż|-ka 3 discount, reduction <zniżyć ~NOM:ek #down|low
konwój 90 convoy
zamożny 5 wealthy, well-off
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 198 champion, master (woman) <mistrz ~SFX:fem
w-|drażać 7 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf
zaćm|-ienie 2 eclipse <zaćmić ~NOM:vn
bałty|-cki 12 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 275 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 3 neighbour (woman) <sąsiad ~SFX:fem
smród 63 stench <śmierdzieć
blisk|-ość 8 closeness <bliski ~SFX:osc
jutrz|-ejszy 113 tomorrow’s <jutro #|of …
patent 9 patent; (informal) clever trick
pudło 120 box; (at shooting) a miss
migrant 38 migrant
ołów|-ek 22 pencil <ołów #|thing
eliminować 11 to eliminate, to get rid of =wyeliminować
hańba 6 disgrace, shame
socjologia 1 sociology
wy-|kopać 136 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 7 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 224 to transport <wieźć =przewozić #across
garnek 22 pot, saucepan
antybiotyk 13 antibiotic
sztucz|-ka 3 trick <sztuka ~DIM:fn
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
mal|-eć 343 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 25 womb, uterus
kaloria 1 calorie
w-|kraczać 16 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 301 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
o-|zdobić 606 to decorate, to adorn <zdobić =zdobić ~ASP:pf
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 3 fight, brawl <bić ~NOM:ek
noweliz|-acja 1 amendment (of a law) <nowelizować ~INTL:cja
u-|sprawiedliw|-ienie 2 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 20 chronicle
partner|-stwo 14 partnership <partner ~SFX:stwo
po-|ciesz|-enie 2 consolation <pocieszyć ~NOM:vn
ws-|trząs 4 shock, tremor <wstrząsnąć
prze-|gapić 45 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 2 illusion <łudzić ~NOM:vn #done
harmonia 1 harmony; accordion
ssać 706 to suck
u-|spokajać 16 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf
kwartał 35 quarter (of a year)
ekspansja 1 expansion
głoś|-nik 18 loudspeaker <głośny ~SFX:nik
kolczyk 18 earring
drzew|-ko 52 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 1 privatisation <prywatyzować ~INTL:cja
zbaw|-ienie 2 salvation <zbawić ~NOM:vn
koncentr|-acja 1 concentration <koncentrować ~INTL:cja
wydoby|-wać 7 to extract, to get out; to mine <wydobyć =wydobyć ~ASP:ipf #|keep …ing
potom|-stwo 14 offspring <potomek ~SFX:stwo
hrabia 512 count (nobleman)
parter 28 ground floor
po-|ży|-tek 21 benefit, use <żyć ~NOM:ek #(faded)|live
o-|krąż|-enie 2 lap <okrążyć ~NOM:vn
stos|-owny 5 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 6 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 1 stability, stabilisation <stabilizować ~INTL:cja
motto 104 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 621 canvas, linen
karton 4 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
prze-|wod|-ni 46 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 182 orange (the fruit)
nie-|jasny 130 unclear <jasny ~ADJ:neg #not|clear
jad 27 venom, poison
piorun 51 thunderbolt, lightning
Zofia 1 a first name
Chopin 39 Chopin
łap|-ówka 3 bribe <łapa
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 6 fabric <tkać #|(noun)
po-|śpiech 74 hurry, haste <pospieszyć #(faded)|hurry
przy-|mierz|-e 99 alliance, covenant #to|peace
dwieście 477 two hundred
zbro|-ić 811 to arm <zbroja =uzbroić #arms, gear|(verb)
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 1 jungle
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
podły 135 mean, vile; foul, wretched
inger|-encja 1 interference, intervention <ingerować ~INTL:cja
truskawka 3 strawberry
kapusta 214 cabbage
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 14 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
kompozytor 32 composer <komponować
figur|-ka 3 figurine <figura ~DIM:fn
azyl 48 asylum
kontrast 86 contrast
bransolet|-ka 3 bracelet <bransoleta ~DIM:fn
pchać 7 to push =pchnąć
pośrednik 17 middleman, agent
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 6 mockery, a joke <kpić #|(noun)
historyj|-ka 3 short story, anecdote <historia ~DIM:fn #story
Mazowsze 99 Mazovia (the region around Warsaw)
sekretar|-ka 3 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
za-|wołać 33 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 274 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
wy-|ruszać 187 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
oblężenie 2 siege
Rzymianin 171 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 1 inspection
wice-|premier 32 deputy prime minister <premier #deputy
instancja 1 level (of a court or office), authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 20 eyelid <wieko #over|lid
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 131 thirteen
spryt|-ny 5 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 2 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 22 wrist <garść #above|cupped hand|thing
cytryna 6 lemon
skarż|-yć 78 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
s-|kręcać 7 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 9 instinct
potępiać 7 to condemn <potępić =potępić
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
spostrzec 705 to notice, spot =spostrzegać
baner 286 banner (advertising)
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 43 journalist, commentator
skłaniać 16 to induce, to prompt, to persuade <skłonić =skłonić
cnota 296 virtue
synonim 4 synonym
adoptować 11 to adopt (a child, an animal)
roz-|patr|-ywać 56 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerzać 7 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf
rekin 89 shark
lokomotywa 6 locomotive, engine
hokej 323 ice hockey
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 161 to rape =zgwałcić
brednia 30 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
szum|-ieć 722 to hum, to rustle <szum #|(verb)
s-|pak|-ować 10 to pack, to wrap <pakować =pakować ~ASP:pf
komplement 9 compliment
przestępczy 26 criminal
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 3 one-zloty coin, a zloty <złoty
od-|najd|-ywać 56 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 22 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 16 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
wiadro 125 bucket
biur|-o-|krac|-ja 1 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 7 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 22 glass (for wine, vodka) <kielich ~DIM:m
pękać 16 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 3 lens <soczewica ~DIM:fn
bliźni|-ak 17 twin <bliźni #near|the … one
konkurować 37 to compete
uprzejmy 5 polite, kind
wokalista 43 singer, vocalist
młyn 51 mill
skrzypce 693 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 16 to look, to glance (at: na) =spojrzeć #(faded)
prze-|kręt 9 (informal) scam, swindle <przekręcić #past|turn
wy-|cof|-ywać 56 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
u-|rosnąć 403 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 507 nail (for a hammer)
zadowol|-enie 2 satisfaction <zadowolić ~NOM:vn
iskra 326 spark
przebaczyć 15 to forgive =przebaczać
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
faszyzm 4 fascism
empatia 1 empathy
wąs 51 moustache (often plural: wąsy); whisker
fikcja 1 fiction
o-|słab|-ienie 2 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
krzak 539 bush
jedn|-o-|czes|-ny 130 simultaneous <czas ~CMP:compound #one||time
ster 28 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
u-|chronić 223 to protect, to save from <chronić #away
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
pod-|po-|wiadać 36 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 2 notice, notification <zawiadomić ~NOM:vn
prze-|czu|-cie 23 premonition, hunch <przeczuć ~NOM:vn
prze-|czuć 146 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|krój 90 cross-section <przekroić #through|cut
syrena 6 mermaid; siren
o-|brzeż|-e 99 edge, outskirts <brzeg
prze-|kształc|-enie 2 transformation <przekształcić ~NOM:vn
z-|rywać 7 to tear off; to pick; to break up (with: z) <zerwać =zerwać ~ASP:ipf
jezd|-nia 30 roadway, carriageway <jeździć ~SFX:place #drive
szkielet 9 skeleton
pięta 19 heel
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kolegium 58 college; panel, board
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
akadem|-ik 18 student hall of residence <akademia #|(noun)
wybaczać 16 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 658 to swear, to vow =przysięgać
żyw|-ot 145 life (literary) <żyć
malina 6 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
przy-|puścić 79 to suppose; to launch (an attack) <puścić =przypuszczać #to
alergia 1 allergy
lakier 28 varnish, lacquer; (do włosów) hairspray
ws-|pomóc 775 to support, to aid <pomóc =wspomagać #up
z-|mierzch 74 dusk, twilight <zmierzchać #done|dark
u-|walniać 7 to free, to release <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 134 tower block, high-rise <wieża
harmonogram 4 timetable, schedule
u-|świadamiać 7 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf
u-|ruch|-am|-iać 7 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
pień 225 trunk (of a tree)
po-|prac|-ować 96 to work for a while; to work on <pracować #a while
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 2 revelation <objawić ~NOM:vn
dynastia 1 dynasty
kibic|-ować 37 to support, to root for <kibic ~VRB:ować
wy-|przeda|-ż 68 sale, clearance <wyprzedać #to the end|sell|(noun)
nie-|u-|nik|-niony 83 inevitable <uniknąć #not|away|vanish
dziekan 61 dean
po-|wita|-nie 2 welcome, greeting <powitać ~NOM:vn
trofeum 58 trophy
chwyt 9 grip, hold; trick <chwycić
siat|-k|-arz 31 volleyball player <siatka ~SFX:arz #net
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
wójt 229 head of a rural commune
wędrować 37 to wander, to hike =powędrować
misjon|-arz 31 missionary <misja ~SFX:arz
handl|-ować 109 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 1 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 23 move <posunąć ~NOM:vn
roz-|licz|-enie 2 settlement (of accounts) <rozliczyć ~NOM:vn
wiatr|-ak 18 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
Słowianin 171 a Slav
masaż 69 massage
u-|rządzać 7 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf #into shape|order
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
sierżant 38 sergeant
traf|-ny 5 apt, accurate <trafić ~ADJ:ny
jagoda 93 bilberry, blueberry; berry
grawitacja 1 gravity
s-|kierowa|-nie 2 referral <skierować ~NOM:vn
nie-|s-|kończ|-ony 83 infinite, endless <skończyć ~PART:ny #not|done|end
stopni|-owy 0 gradual <stopień ~ADJ:owy
widel|-ec 253 fork <widły #|little
po-|ścig 13 chase, pursuit <ścigać #after|chase
drastyczny 5 drastic; graphic, shocking (of scenes)
manifest 86 manifesto
paka 20 crate; (slang) gang, jail
z-|wiast|-un 51 trailer (of a film); herald <zwiastować #(faded)|news|one who
paradoks 4 paradox
za-|kląć 405 to swear; to cast a spell on <kląć =kląć ~ASP:pf
prze-|strasz|-yć 15 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 16 to knock (at a door) =zapukać
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
róż|-aniec 255 rosary <róża #rose|thing
patelnia 30 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 404 to get out; (się) to get out <dostać =wydostawać #out
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
skór|-ka 3 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 236 birch
s-|treśc|-ić 79 to summarise <treść =streszczać #down||(verb)
ład 27 order, harmony
nie-|śmiały 53 shy <śmiały ~ADJ:neg
za-|chwyt 9 delight, admiration <zachwycić #|grasp
za-|tru|-cie 23 poisoning <zatruć ~NOM:vn
urazić 100 to offend, to hurt =urażać
przy-|zwyczaj|-enie 2 habit <przyzwyczaić ~NOM:vn
wid|-owisko 59 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 2 breathing <oddychać ~NOM:vn
wy-|szkol|-ić 41 to train, to instruct <szkolić =szkolić ~ASP:pf
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
u-|jś|-cie 23 mouth (of a river); outlet <ujść ~NOM:vn
u-|pokorz|-yć 15 to humiliate <pokora =upokarzać #make||(verb)
do-|wieść 471 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
łap|-ka 3 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 3 granddaughter <wnuk ~SFX:fem
harcerz 31 scout
pis|-ownia 30 spelling <pisać #|(noun)
prze-|budzić 50 to wake; (się) to wake up <budzić =przebudzać #done
za-|kłócać 7 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
przy-|chod|-nia 30 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
u-|ży|-tecz|-ny 5 useful <użytek ~ADJ:ny #(faded)|use
likwidować 11 to close down, to abolish, to get rid of =zlikwidować
Białorusin 61 a Belarusian <Białoruś
za-|pomn|-ienie 2 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 45 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 7 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
lizać 553 to lick
o-|żen|-ić 94 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
kaszel 520 cough
za-|przyjaźn|-ić 42 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
lojalny 5 loyal
kac 239 hangover
u-|rwać 101 to tear off; to break off; (się) to come off <rwać =urywać #off
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 28 stroke (medical) <uderzyć #(faded)|strike
garst|-ka 3 a handful <garść ~DIM:fn
precyz|-yjny 5 precise <precyzja ~INTL:yjny
chwytać 7 to grab <chwycić =chwycić
zabór 75 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 3 candle (small) <świeca ~DIM:fn #candle
stres|-ować 37 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 3 pin; stiletto heel
orientować 67 to orientate; (się) to know about, to find one’s way around =zorientować
siano 14 hay; (informal) money
u-|piec 393 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 17 leftie (disparaging) <lewy #|the … one
pielgrzym 61 pilgrim
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
słynąć 696 to be famous (for: z)
zastanow|-ienie 2 reflection, thought <zastanowić ~NOM:vn
loteria 1 lottery
ferie 178 winter holidays (from school)
grzać 504 to heat, to warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 2 convenience, help <ułatwić ~NOM:vn
pieczęć 364 seal, stamp
tworz|-ywo 14 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
druk|-arnia 30 printing house <drukować ~SFX:place
łacina 6 Latin
prze-|jawiać 7 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 76 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
wz-|ruszać 16 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
spostrzeż|-enie 2 observation <spostrzec ~NOM:vn
u-|chwycić 57 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 3 plug; plug-in <wtykać ~NOM:ek #in|stick
plaga 49 plague
gum|-ka 3 rubber, eraser; rubber band <guma ~DIM:fn
szesnaście 131 sixteen
roz-|różn|-ić 42 to distinguish, tell apart <różnić =rozróżniać #apart
kakao 60 cocoa
u-|nie-|waż|-n|-ić 42 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
do-|żywoci|-e 64 life sentence <żywot #to the end of|life
staj|-nia 30 stable (for horses) <stać ~SFX:place #stand
fontanna 6 fountain
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 3 ham
na-|cisnąć 183 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 1 collision, clash
gospod|-yni 198 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 2 difficulty, obstruction <utrudnić ~NOM:vn
s-|prost|-ać 110 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 3 little pig; mumps (the illness) <świnia ~DIM:fn
łono 14 womb, lap (literary)
bierny 5 passive
wy-|naleźć 780 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 7 to cover, to block (a view) <zasłonić =zasłonić
z-|bliż|-enie 2 close-up; rapprochement <zbliżyć ~NOM:vn
futro 125 fur, fur coat
odzwierciedlić 221 to reflect, to mirror =odzwierciedlać
metropolia 1 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
twór 75 creation, formation <tworzyć
interweniować 37 to intervene
klawisz 54 key (of a keyboard or piano)
równoległy 53 parallel
szampon 4 shampoo
wy-|muszać 7 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burzać 116 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf
sypać 156 to pour (dry things); to snow hard
gnój 90 dung, manure; (rude, of a man) bastard <gnić
smycz 68 lead, leash
prze-|kąs|-ka 3 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 3 purge <czysty #|thing
intelekt 9 intellect
cór|-eczka 3 little daughter, dear daughter <córka ~DIM:fn
dżem 4 jam
kumać 132 (slang) to get it, to understand
z|martwych|w-|sta|-nie 2 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 11 to negotiate =wynegocjować
puls 4 pulse
j|-eniec 212 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 2 essay, composition (school) <wypracować ~NOM:vn
po-|bawić 241 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kle|-ić 527 to glue, to stick <klej =skleić #|(verb)
Hawaje 206 Hawaii
alimenty 87 child support, alimony
wyniknąć 781 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 2 supposition, guess <przypuścić ~NOM:vn
sentyment 9 fondness, sentiment
po-|słusz|-eństwo 14 obedience <posłuszny ~SFX:stwo
prze-|szukać 33 to search (a place) <szukać =przeszukiwać #through
s-|pal|-iny 81 exhaust fumes <spalić #up|burn|(noun)
zbroj|-a 193 armour (a suit of) #gear, armour
u-|gryźć 369 to bite (once) <gryźć =gryźć #off
o-|zdob|-a 170 decoration <ozdobić ~NOM:zero
z-|grup|-owa|-nie 2 training camp; grouping <zgrupować ~NOM:vn
stoł|-ek 22 stool <stół ~DIM:m
żebro 125 rib
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
wy-|trzyma|-ły 142 tough, durable <wytrzymać #||…-ed
Podlasie 64 Podlasie (a region in the east)
łód|-ka 3 (small) boat <łódź ~DIM:fn
ewakuować 67 to evacuate
s-|kręcić 57 to turn (left, right); to twist <kręcić =skręcać #aside
fasola 1 beans
wy-|szukać 33 to find, to look up <szukać =wyszukiwać #out
egzystencja 1 existence
spoden|-ki 162 shorts <spodnie ~DIM:fn
u-|top|-ić 45 to drown, to sink <topić =topić ~ASP:pf
władać 16 to rule; to have command of (a language)
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
przy-|trafić 241 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
wy-|buchać 16 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
roz-|różniać 7 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf
roz-|liczać 7 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 7 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 191 mother-in-law <teść #|(noun)
od-|dalać 16 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf
wy-|żyw|-ić 149 to feed, to provide food for <żywić =żywić ~ASP:pf
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
na-|suwać 116 (się) to come to mind; to slide on, to pull (a cap) down <nasunąć =nasunąć ~ASP:ipf
ostrożny 5 careful
wróbel 773 sparrow
dziób 482 beak; (of a ship) bow
wz-|ruszyć 15 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 11 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 189 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 47 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
gmach 74 large building, edifice
delfin 89 dolphin
za-|rys 4 outline <rysować #starting|draw
koordyn|-acja 1 coordination <koordynować ~INTL:cja
traf|-ienie 2 hit <trafić ~NOM:vn
łokieć 339 elbow
kasza 25 groats, buckwheat, barley (cooked grain)
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
o-|świec|-enie 2 enlightenment; the Enlightenment <oświecić ~NOM:vn
po-|gor|-sz|-enie 2 worsening <pogorszyć ~NOM:vn
po-|czę|-cie 23 conception <począć ~NOM:vn
mrok 13 darkness, dusk
bawełna 6 cotton
skarpeta 19 sock
stanik 18 bra
taksówk|-arz 31 taxi driver <taksówka ~SFX:arz
tele-|komunik|-acja 1 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
od-|żywia|-nie 2 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 16 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
po-|głos|-ka 3 rumour <głosić #here and there|voice|thing
od-|palać 7 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
perkusja 1 drums, drum kit
przy-|tulać 7 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
przeczyć 107 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 23 disappearance <zaginąć ~NOM:vn
szeryf 39 sheriff
młot|-ek 22 hammer <młot ~DIM:m
szwagier 723 brother-in-law
anty-|koncep|-cja 1 contraception <koncepcja ~INTL:cja #against|conceive
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
chwycić 440 to grab =chwytać
prze-|szkodz|-ić 219 to get in the way, to prevent <szkodzić =przeszkadzać #across
gęś 314 goose
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
wy-|po-|czyn|-ek 21 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 23 shift <przesunąć ~NOM:vn
montować 11 to install, to fit, to mount =zamontować
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
rzęsa 6 eyelash
natężenie 2 intensity
wy-|płacić 57 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
s-|po-|czyn|-ek 21 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
cisnąć 448 to press, to pinch
prze-|budz|-enie 2 awakening <przebudzić ~NOM:vn
z-|różn|-ic|-owa|-nie 2 diversity <zróżnicować ~NOM:vn
szampan 137 champagne
grzebać 156 to rummage, to poke about; to bury =pogrzebać
po-|jedn|-ać 33 to reconcile; (się) to make peace <jednać =jednać #make
od-|now|-a 594 renewal, restoration <odnowić
kotlet 145 cutlet, chop
linij|-ka 3 ruler; line (of text) <linia ~DIM:fn
po-|rywać 7 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
mit|-o-|logia 1 mythology <mit ~CMP:compound #||study
imien|-iny 81 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 2 rescue, survival <ocalić ~NOM:vn
barykada 29 barricade
szuflada 29 drawer
śmietana 6 cream, sour cream
żenada 29 (informal) embarrassment, cringe
męka 563 torment
krewetka 3 prawn, shrimp
w-|ciel|-enie 2 incarnation <wcielić ~NOM:vn
przy-|sług|-a 49 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 2 summary <streścić ~NOM:vn
trawić 139 to digest =strawić
s-|pód|-nica 25 skirt <spód #||thing
iron|-iczny 0 ironic <ironia ~INTL:yczny
sznur 72 rope, string
za-|nie-|dba|-nie 2 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 2 approximation <przybliżyć ~NOM:vn
przy-|spieszać 7 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 67 to edit
po-|żąda|-nie 2 desire, lust <pożądać ~NOM:vn
hodować 11 to breed, to grow =wyhodować
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
ćwierć 8 quarter, one fourth
mrówka 3 ant
z-|mrok 13 nightfall <mrok #done
przebacz|-enie 2 forgiveness <przebaczyć ~NOM:vn
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
przeciw-|stawić 45 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
konkret 9 hard fact, specific detail
bó|-stwo 14 deity <bóg ~SFX:stwo
gęs|-i 46 goose, of a goose <gęś
dojrzewa|-nie 2 puberty; ripening <dojrzewać ~NOM:vn
po-|kroić 167 to cut up, to slice <kroić =kroić ~ASP:pf
gimnastyka 20 gymnastics, exercise
prze-|kształcać 7 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf
po-|da|-ż 68 supply (in economics) <podać #to||(noun)
cerkiew 292 Orthodox church
wiewiórka 3 squirrel
serdecz|-ny 5 warm, hearty <serce ~ADJ:ny
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 66 to permit, to allow <zezwolić =zezwolić
wy-|płacać 7 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 43 racist <rasa ~INTL:ista
kogut 530 cockerel, rooster
aktyw|-ować 11 to activate <aktywny ~VRB:ować
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
w-|skoczyć 98 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
o-|mów|-ienie 2 discussion <omówić ~NOM:vn
po-|cieszać 16 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf
królewna 160 princess, king’s daughter <król
przeziębić 42 (się) to catch a cold =przeziębiać
misa 6 large bowl, basin
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
za-|boleć 795 to hurt, to ache <boleć =boleć #starting
egzekwować 11 to enforce =wyegzekwować
Holender 511 Dutchman
pokora 254 humility
na-|głośn|-ić 42 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
s-|chud|-nąć 388 to lose weight <chudnąć =chudnąć ~ASP:pf
sosna 391 pine, pine tree
do-|stosow|-ywać 56 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
ekspresja 1 expression
szyld 27 shop sign, signboard
kelner 32 waiter
po-|szerzać 7 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf
gardzić 252 to despise =wzgardzić
dziedzic 88 heir; squire
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
separ|-acja 1 separation (of a couple) <separować ~INTL:cja
fach 74 trade, profession
prze-|wid|-ywa|-nie 2 prediction, forecast <przewidywać ~NOM:vn
jeż 203 hedgehog
za-|klę|-cie 23 spell <zakląć ~NOM:vn
lok|-ator 32 tenant, resident <lokować #|one who
peron 4 platform (at a station)
dreszcz 69 shiver
haker 32 hacker
za-|świadcz|-yć 98 to testify, certify <świadczyć =zaświadczać #done
utknąć 92 to get stuck
s-|kurcz 69 cramp; contraction <kurczyć ~NOM:zero
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
szal 129 shawl, scarf
chc|-iw|-ość 8 greed <chciwy ~SFX:osc
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
po-|jedna|-nie 2 reconciliation <pojednać ~NOM:vn
roz-|walać 16 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 158 poker (the card game)
po-|ślad|-ek 22 buttock <ślad #behind||thing
kroić 537 to cut, to slice =pokroić
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
prezenter 32 presenter (TV, radio)
czworo 199 four (children, or a mixed group)
ob-|jawiać 16 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
Hel 48 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
papryka 20 pepper (the vegetable); paprika
pędzić 119 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 2 bleeding <krwawić ~NOM:vn
próżny 5 vain; empty
od-|zysk|-iwać 102 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
prestiż 69 prestige
od-|lecieć 592 to fly away, to take off <lecieć =odlatywać
recepcja 1 reception (desk)
wy-|rywać 7 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 7 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 598 lead (the metal)
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
dynia 140 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
bliźn|-i 425 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 11 to qualify, to classify =zakwalifikować
do-|radz|-ić 304 to advise <radzić =doradzać #to someone
sznur|-ek 22 string, cord <sznur ~DIM:m
za-|pan|-ować 76 to set in, to begin to reign; to get under control <panować #start
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
syndrom 4 syndrome
drżeć 474 to tremble, to shiver =zadrżeć
za-|wieźć 224 to take, drive (to a place) <wieźć =zawozić #to a place
marynarz 31 sailor
o-|świadczać 187 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf
kruch|-y 336 fragile, brittle; crumbly, crisp <kruszyć
pedagogika 20 pedagogy
akwarium 58 aquarium, fish tank
bukiet 9 bouquet
prze-|lecieć 372 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 95 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 37 to manage, to run (a farm) <gospodarz ~VRB:ować
bocz|-ek 21 bacon <bok ~DIM:m
przy-|wiąza|-nie 2 attachment <przywiązać ~NOM:vn
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 2 exile, banishment <wygnać ~NOM:vn #|drive, chase
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 3 olive; baby oil <oliwa #olive|thing
u-|warunk|-ować 10 to condition, make dependent <warunek ~VRB:ować #make
drabina 6 ladder
uporać 230 (się) to deal with, to cope with
kosa 6 scythe; spit of sand
u-|za-|sad|-n|-iać 7 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
u-|proszcz|-enie 2 simplification <uprościć ~NOM:vn
relaks 4 relaxation
współ-|za-|łoż|-yciel 122 co-founder <założyciel
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 11 to document <dokument =udokumentować ~VRB:ować
z-|jawić 149 (się) to turn up, to appear <jawić =zjawiać #done
usprawnić 42 to improve, to make more efficient <sprawny =usprawniać
tęskn|-ota 19 longing, yearning (for: za) <tęsknić
dech 461 breath
ciec 444 to flow, to leak
za-|palać 7 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf #starting|burn
pion 4 vertical; department
pęknię|-cie 23 crack <pęknąć ~NOM:vn
smuc|-ić 698 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
grad 27 hail
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 2 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 84 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 2 acceleration <przyspieszyć ~NOM:vn
za-|świadcz|-enie 2 certificate <zaświadczyć ~NOM:vn
materac 560 mattress
łowić 341 to catch, hunt; (ryby) to fish =złowić
obydwoje 205 both (a man and a woman)
par|-ówka 3 frankfurter, thin sausage <para #steam
zwiedzić 50 to visit, to tour =zwiedzać
łazić 554 to traipse about; to climb, clamber
po-|więk|-sz|-enie 2 enlargement <powiększyć ~NOM:vn
pycha 153 pride, conceit; (food) yum!
o-|lewać 47 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
wrona 6 crow
zasypiać 36 to fall asleep <zasnąć =zasnąć
sam|-o-|bój|-ca 44 suicide (the person) <bić ~CMP:compound #self||killing
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
instalować 67 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
ś-|ciskać 7 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
wy-|miot|-y 87 vomiting <wymiotować #out|throw
ząb|-ek 22 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 102 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
prze-|jawić 149 to display, to manifest <jawić =przejawiać #through
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
za-|kwater|-owa|-nie 2 accommodation <zakwaterować ~NOM:vn
maksimum 58 maximum
za-|czekać 110 to wait (for: na) <czekać #done
osiemnaście 131 eighteen
roz-|mieszcz|-enie 2 distribution, layout <rozmieścić ~NOM:vn #around|place
ewidentny 0 evident, obvious
wy-|głaszać 7 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
dziur|-ka 3 a little hole <dziura ~DIM:fn
aglomeracja 1 conurbation, metropolitan area
s-|chorz|-enie 2 ailment, condition <chory #done||(noun)
marchew 335 carrot, carrots
za-|mroz|-ić 100 to freeze (something) <mrozić =zamrażać #all over
o-|calać 36 to save, rescue <ocalić =ocalić ~ASP:ipf
góral 122 highlander <góra
po-|gratulować 96 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 23 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 259 to grumble, whine; to dawdle
spacer|-ować 37 to stroll, go for a walk <spacer ~VRB:ować
nalegać 36 to insist, press
mentalny 0 mental
obrzydzić 50 to put (someone) off =obrzydzać
wał|-ek 22 roller; rolling pin <wał ~DIM:m #shaft, roller
do-|gonić 94 to catch up with <gonić =doganiać #as far as
przy-|bliżać 7 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf
z-|wariow|-ać 76 to go mad, go crazy <wariować =wariować #done
wróżyć 143 to tell fortunes; to bode =powróżyć
żar 28 glow, heat, embers
wy-|żyw|-ienie 2 board, food <wyżywić ~NOM:vn
s-|płacać 7 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 2 passion, fondness
klej 55 glue
o-|słabiać 7 to weaken <osłabić =osłabić ~ASP:ipf
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
szczekać 16 to bark =zaszczekać
wy-|daj|-ny 5 efficient, productive <wydać ~ADJ:ny
za-|budowa|-nie 2 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
za-|kręcić 57 to turn, to spin; to turn off (a tap) <kręcić =zakręcać #shut
z-|nie-|czul|-ić 41 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
wy-|czerp|-ywać 222 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
trzeźwy 5 sober; clear-headed
ananas 137 pineapple
darz|-yć 301 to hold in (trust, affection); literally to gift with <dar #|(verb)
precyzja 1 precision
gryz 89 bite (of food; informal) <gryźć
nie-|obecny 0 absent <obecny ~ADJ:neg
pod-|kreśl|-enie 2 underlining; emphasis <podkreślić ~NOM:vn
bocian 89 stork
kielich 154 goblet, chalice
syrop 4 syrup
dyskryminować 176 to discriminate against
rozstrzygać 7 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
roz-|przestrzen|-ić 94 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
po-|modlić 628 (się) to pray <modlić =modlić ~ASP:pf
festyn 4 fête, open-air party
fałsz 55 falsehood
łoś 340 elk, moose
na-|kręcać 47 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
plastyka 20 visual arts
nagradzać 7 to reward, give a prize to <nagrodzić =nagrodzić
izolować 11 to isolate; to insulate
numer|-ek 22 ticket with a number (in a queue) <numer ~DIM:m
baśń 420 fairy tale
ws-|trząs|-nąć 183 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 2 disgust <obrzydzić ~NOM:vn
brat|-anek 65 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 406 to come to hate <nienawidzić =nienawidzić ~ASP:pf
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
z-|nie-|czul|-enie 2 anaesthetic <znieczulić ~NOM:vn
wz-|nies|-ienie 2 hill, rise <wznieść ~NOM:vn
grusz|-ka 3 pear <grusza ~DIM:fn
ocet 589 vinegar
prze-|dłużać 7 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf
sześćdziesiąt 177 sixty
przebyć 166 to cover (a distance), to go through =przebywać
powtórz|-enie 2 repetition <powtórzyć ~NOM:vn
o-|szal|-eć 186 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 11 to update <aktualny =zaktualizować ~VRB:ować
skan 4 scan
rzeź|-b|-ić 677 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
ob-|ciążać 7 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
dziewięć|-dziesiąt|-y 62 ninetieth <dziewięćdziesiąt
przezięb|-ienie 2 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
za-|czerpnąć 108 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
czternaście 131 fourteen
po-|sypać 136 to sprinkle <sypać =posypywać #all over
rebelia 1 rebellion
siedemnaście 131 seventeen
lajk 290 like (on social media)
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
trzy|-na-|-st|-y 73 thirteenth <trzynaście
rozpraszać 7 to scatter, to disperse; to distract <rozproszyć =rozproszyć
szczot|-eczka 3 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 102 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 5 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 357 to baptise <chrzcić =chrzcić ~ASP:pf
s-|tłumić 45 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 45 to arouse interest <ciekawić =zaciekawiać
śliw|-ka 3 plum <śliwa ~DIM:fn
siostrz|-eniec 212 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 164 bruise <siny #blue|thing
u-|czu|-l|-ić 41 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
płat 273 slice, flake, lobe
nit|-ka 3 thread <nić ~DIM:fn
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 27 Grunwald (a village; the battle of 1410)
krąż|-enie 2 circulation <krążyć ~NOM:vn
plaster 197 sticking plaster; slice
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
ser|-nik 18 cheesecake <ser ~SFX:nik
zasłonić 265 to cover, to block (a view) =zasłaniać
stanowczy 26 firm, decisive
groza 236 horror, dread
s-|prost|-owa|-nie 2 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 100 to paralyse, to shock (electricity) =porażać
od-|kup|-ienie 2 redemption <odkupić ~NOM:vn
powikłanie 2 complication
za-|chwyc|-ony 83 delighted, thrilled <zachwycić ~PART:ny
za-|opiek|-ować 188 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
wy-|ciec 278 to leak out <ciec =wyciekać #out
kucyk 164 ponytail; pony
łabędź 257 swan
błyskaw|-ica 25 flash of lightning <błyskać #|thing
u-|zależ|-n|-iać 16 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
sekretariat 9 secretary’s office <sekretarz
po-|tocz|-ny 5 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
za-|szczepić 45 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
dolegliwość 8 ailment, complaint <dolegać
do-|radzać 66 to advise <doradzić =doradzić ~ASP:ipf
zięć 398 son-in-law
granicz|-yć 247 to border (on: z) <granica #|(verb)
koordynować 11 to coordinate
s-|frustrować 85 to frustrate <frustrować =frustrować ~ASP:pf
po-|z-|bywać 277 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 2 humiliation <upokorzyć ~NOM:vn
kałuża 25 puddle
kurs|-ować 37 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 2 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 84 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 96 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 46 previous, prior <przed #(faded)|before|(adjective)
psychiatria 1 psychiatry
czek 13 cheque
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 7 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 2 exhaustion <wyczerpać ~NOM:vn
rodzynka 3 raisin
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
o-|gol|-ić 596 to shave <golić =golić ~ASP:pf
zakon|-nik 17 monk <zakon ~SFX:nik
eksplodować 144 to explode
szal|-ik 18 scarf <szal ~DIM:m
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
strych 74 attic, loft
klamka 3 door handle
kasować 67 to validate (a ticket); to delete =skasować
podleg|-ły 53 subordinate <podlegać #|…-ed
odchylić 41 to tilt back; (się) to deviate =odchylać
klapek 22 flip-flop, slider
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
pchnąć 108 to push, to shove <pchać =pchać
jednoczyć 107 to unite, to unify =zjednoczyć
zwierz 239 beast, wild animal; game
s-|kusić 356 to tempt <kusić =kusić ~ASP:pf
od-|puszczać 36 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 364 damp, moisture
za-|licz|-enie 2 pass, credit (at university) <zaliczyć ~NOM:vn
po-|słusz|-ny 5 obedient <słuchać ~ADJ:ny #after|listen
majonez 4 mayonnaise
u-|dogodn|-ienie 2 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 244 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 16 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
ws-|trząsać 7 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
po-|być 366 to be, to stay (for a while) <być #a while
zrzeszenie 2 association
u-|stanawiać 7 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 2 delusion
Słowak 17 a Slovak
na-|dążać 36 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
z-|równ|-ać 33 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
sześć|-dziesiąt|-y 62 sixtieth <sześćdziesiąt
kleszcz 203 tick (the insect)
wy-|promować 10 to promote <promować =promować ~ASP:pf
pod-|po-|wiedzieć 622 to prompt, to suggest <powiedzieć =podpowiadać #secretly
zadowalać 16 to satisfy, to please <zadowolić =zadowolić
magnes 4 magnet
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
modyfikować 11 to modify =zmodyfikować
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 204 clear chicken soup
za-|tonąć 189 to sink, to go down <tonąć =tonąć #(faded)
baseball 287 baseball
trzysta 300 three hundred
dyskretny 5 discreet
wybacz|-enie 2 forgiveness <wybaczyć ~NOM:vn
po-|ćwiczyć 84 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
tłumacz|-ka 3 translator, interpreter (woman) <tłumacz ~SFX:fem
przy-|zwyczajać 82 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf
perfekcja 1 perfection
ob-|służ|-yć 15 to serve (customers) <służyć =obsługiwać #all around
prze-|tworzyć 184 to process, to convert <tworzyć =przetwarzać #over again
teść 398 father-in-law
parapet 9 windowsill
plansza 25 board (for a game); chart
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
s-|późniać 16 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf
roz-|różn|-ienie 2 distinction <rozróżnić ~NOM:vn
prze-|kroić 652 to cut through, to cut in two <kroić #through
edukować 11 to educate
pędzel 165 paintbrush
profesja 1 profession
dogodny 5 convenient, suitable
krzyż|-ówka 3 crossword; crossroads; cross (between breeds) <krzyż #cross
król|-icz|-ek 133 bunny, little rabbit <królik ~DIM:m
dmuchać 7 to blow =dmuchnąć
krocz|-yć 107 to stride <krok #|(verb)
skromn|-ość 8 modesty <skromny ~SFX:osc
wdzięk 13 charm, grace
komplikować 97 to complicate =skomplikować
demonstrować 11 to demonstrate =zademonstrować
sofa 6 sofa, couch
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
ingerować 37 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
weryfikować 11 to verify =zweryfikować
genet|-yka 20 genetics <gen ~INTL:yka
rozkosz 68 delight, bliss
swędzieć 712 to itch
transmitować 11 to broadcast, to transmit
łaźnia 30 public baths
filiżanka 3 cup (for tea, coffee)
widły 760 pitchfork
leń 549 lazy person
stówa 6 a hundred (informal), a hundred-zloty note <sto
farmaceuta 124 pharmacist
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
szczotka 3 brush
kwadrans 545 quarter of an hour
ob-|jaśn|-ić 42 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
drzem|-ka 3 nap <drzemać ~NOM:ek
wiśnia 30 (sour) cherry, cherry tree
pozbawiać 7 to deprive (of something) <pozbawić =pozbawić
kreda 29 chalk
klasyfikować 11 to classify =sklasyfikować
zaległy 53 overdue
konstruować 67 to construct =skonstruować
ze-|mścić 817 (się) to take revenge <mścić =mścić ~ASP:pf
gromada 29 group, bunch
łosoś 340 salmon
za-|o-|patr|-ywać 56 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
zoologiczny 0 zoological
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
gnić 495 to rot =zgnić
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
rzeź|-b|-iarz 31 sculptor <rzeźba ~SFX:arz
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
przeciw-|stawiać 7 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
wy-|sypać 136 to spill, to tip out <sypać =wysypywać #out
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
wy-|równ|-ywać 56 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
wyzwalać 7 to liberate, to free, to release <wyzwolić =wyzwolić
po-|lep|-sz|-enie 2 improvement <polepszyć ~NOM:vn
pożyczać 7 to lend; to borrow (from: od) <pożyczyć =pożyczyć
za-|wstydz|-ić 50 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
zbroj|-enie 2 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
na-|wróc|-enie 2 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 2 condition, conditioning <uwarunkować ~NOM:vn
brzydzić 237 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|cielać 7 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf
gąbka 3 sponge
kilkoro 199 a few (children, or a mixed group) <kilka
kołdra 284 duvet, quilt
prze-|mieśc|-ić 79 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 156 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 2 deviation <odchylić ~NOM:vn
kłódka 3 padlock
s-|kracać 7 to shorten, to cut short <skrócić =skrócić ~ASP:ipf
w-|ręczać 7 to hand over, to present <wręczyć =wręczyć ~ASP:ipf
puder 329 powder (for the face, the skin)
starczać 34 to be enough, to last <starczyć =starczyć
topór 400 axe
trampek 133 canvas shoe, trainer
na-|bywać 7 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
u-|tonąć 189 to drown <tonąć =tonąć #(faded)
o-|grzać 226 to warm, to heat <grzać =ogrzewać
dwukrotny 0 double, twofold
chłód 63 chill, coolness
gniazd|-ko 52 socket (for a plug); little nest <gniazdo ~DIM:fn
o-|kłam|-ywać 123 to lie to somebody <okłamać =okłamać ~ASP:ipf
tar|-cie 23 friction <trzeć ~NOM:vn
po-|żał|-ować 76 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 19 lettuce
godzin|-ka 3 an hour (said lightly) <godzina ~DIM:fn
solidarny 5 loyal to each other, showing solidarity
krawiec 114 tailor
pod-|grzewać 7 to heat up <podgrzać =podgrzać ~ASP:ipf
wy-|miot|-ować 97 to vomit <wymioty =zwymiotować ~VRB:ować
pieczeń 128 roast, roast meat <piec
wy-|schnąć 787 to dry up, to get dry <schnąć =schnąć #out
kłaniać 36 (się) to bow; to greet =ukłonić
spierać 277 (się) to argue
piżama 6 pyjamas
za-|spokajać 7 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf
prze-|ścier|-adło 120 sheet (on a bed) ~SFX:tool #over|spread
sprząt|-aczka 3 cleaner (woman) <sprzątać #|woman
prze-|szuka|-nie 2 search <przeszukać ~NOM:vn
piszczeć 216 to squeak, to squeal =pisnąć
u-|miark|-owa|-nie 2 moderation <umiarkować ~NOM:vn
sandał 679 sandal
redukować 11 to reduce =zredukować
u-|nie-|waż|-n|-ienie 2 annulment <unieważnić ~NOM:vn
pielęgnować 11 to nurse, to tend
sauna 6 sauna
przeciw-|ciało 295 antibody <ciało
kpić 533 to mock =zakpić
wy-|śmiać 226 to make fun of, to ridicule <śmiać =wyśmiewać #out
owinąć 115 to wrap =owijać
przezroczysty 91 transparent, see-through
nafta 19 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 162 scissors <nożyce #knife|little
przy-|chyl|-ny 5 favourable, well-disposed <przychylić ~ADJ:alny
w-|kręcić 57 to screw in; (informal) to wind up <kręcić =wkręcać #in
wy-|mieszać 33 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 186 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
musztarda 29 mustard
budyń 433 blancmange, custard-like pudding
tłuc 732 to break, to smash (glass); to pound =stłuc
kelner|-ka 3 waitress <kelner ~SFX:fem
komponować 11 to compose =skomponować
wy-|syp|-ka 3 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
szeptać 718 to whisper =szepnąć
za-|żal|-enie 2 complaint <żalić #(faded)|complain|…-ing
fach|-owy 0 professional, expert <fach ~ADJ:owy
eksponować 11 to display, to emphasise =wyeksponować
bandaż 418 bandage
bujać 7 to rock, to swing; to tell stories, to fib =pobujać
na-|chyl|-ić 41 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
fasol|-ka 3 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
gaz|-ować 152 to carbonate (a drink); to gas <gaz ~VRB:ować
sierp 51 sickle
kapeć 518 slipper
szpinak 13 spinach
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
w-|patr|-ywać 222 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
bliźniacz|-ka 3 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 2 disability, impairment
furtka 3 gate, garden gate
u-|pokarzać 7 to humiliate <upokorzyć =upokorzyć ~ASP:ipf
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
po-|rozumiewać 36 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
mech 562 moss
jabłoń 128 apple tree
śpieszyć 247 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
za-|pragnąć 155 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 2 explanation <objaśnić ~NOM:vn #make|clear
zbyt|-ni 46 excessive <zbyt #|(adjective)
jaszczurka 3 lizard
o-|truć 147 to poison <truć =truć ~ASP:pf
za-|sypać 136 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
gips 4 plaster (cast)
z-|wlekać 277 to put off, to delay (with: z) <wlec #(faded)
wy-|równa|-nie 2 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 21 abundance, comfort <dostać ~NOM:ek #enough|stand
panik|-ować 269 to panic <panika =spanikować ~VRB:ować
za-|pał|-ka 3 match (to light a fire) <zapalić ~NOM:ek #starting|burn
galaret|-ka 3 jelly <galareta ~DIM:fn
barszcz 69 beetroot soup, borscht
krępować 11 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
wieprz 203 hog
osłaniać 7 to shield <osłonić =osłonić
wy-|walać 36 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
roze-|rwać 101 to tear apart; (się) to have some fun <rwać =rozrywać #apart
sarna 681 roe deer
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
potknąć 92 (się) to stumble, to trip (over: o) =potykać
pier|-nik 18 gingerbread <pieprz #pepper|thing
od-|wieźć 224 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 484 jeans
wy-|palać 47 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 821 to go out (of a light, a fire) <gasnąć =gasnąć #done
wełna 6 wool
czar|-ować 37 to cast spells, to charm <czar =oczarować ~VRB:ować
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
konsekwentny 5 consistent
błękit 9 sky blue
ze-|mdl|-eć 186 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
cielesny 130 bodily, physical (kara cielesna, corporal punishment) <ciało
wierzba 6 willow
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
przełknąć 92 to swallow =przełykać
porcelana 6 porcelain, china
z-|jawiać 111 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
od-|suwać 47 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
kuchen|-ka 3 cooker, stove <kuchnia ~DIM:fn #kitchen
ketchup 4 ketchup
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 36 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 19 mint
siedem|-dziesiąt|-y 62 seventieth <siedemdziesiąt
pięćset 250 five hundred
anonim 4 anonymous letter
grosz|-ek 21 peas; polka dot <groch ~DIM:m
na-|karmić 45 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 140 peach
do-|dzwonić 201 (się) to get through (on the phone) <dzwonić #as far as
flak 18 gut; (plural) tripe
aplikować 11 to apply (for: o)
Ryga 49 Riga
karnacja 1 complexion
kopyto 104 hoof
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
za-|wieszać 7 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
wy-|prać 783 to wash (clothes) <prać =prać ~ASP:pf
ogólnoświatowy 0 worldwide, global <światowy
mop 137 mop
meldować 97 to report; to register (an address) =zameldować
rzeź|-nik 17 butcher <rzeź ~SFX:nik
zodiak 13 zodiac
z-|wątpić 149 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 95 to put out, to switch off (a light) <gasić =gasić #done
drapać 306 to scratch =podrapać
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
len 548 flax; linen
przy-|należeć 216 to belong, to be a member (of: do) <należeć
o-|parz|-enie 2 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 106 comb
sygnal|-izować 11 to signal <sygnał =zasygnalizować ~VRB:ować
hydraulik 17 plumber
gasnąć 489 to go out (of a light, a fire), to fade =zgasnąć
za-|licz|-ka 3 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 177 seventy
eksploatować 11 to exploit, to run (machines)
za-|gadać 117 to start talking to, chat up; (się) to lose oneself in conversation <gadać #starting
braknąć 429 to be lacking, to run out =zabraknąć
tajemny 5 secret, arcane
osiemdziesiąt 177 eighty
przy-|wozić 279 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 31 carpenter, joiner <stół ~SFX:arz
dokuczać 466 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
u-|przedzać 187 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
obłok 13 (small white) cloud
rog|-al 667 croissant, crescent roll <róg #|(noun)
wiercić 161 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
miel|-ony 83 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 67 to fund; to treat (someone to) =ufundować
hulaj|nog|-a 180 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
żubr 158 bison (European)
odsłaniać 7 to uncover, to reveal, to unveil <odsłonić =odsłonić
ze-|stres|-ować 85 to stress somebody out; (się) to get stressed <stresować =stresować #done
od-|nawiać 7 to renew, to renovate <odnowić =odnowić ~ASP:ipf
świerk 13 spruce
przy-|łączać 47 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf
wór 400 sack
miot|-ła 349 broom <mieść #sweep|thing for
wy-|po-|czą|-ć 782 to have a good rest =wypoczywać #to the end|(faded)|rest
krzyż|-ować 11 to cross <krzyż =skrzyżować ~VRB:ować
wielbić 763 to adore, to worship
za-|twierdzać 7 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 288 Rus (the old East Slavic lands)
suwerenny 0 sovereign
nożyce 159 shears, large scissors <nóż
lot|-nik 17 airman <lot ~SFX:nik
od-|notow|-ywać 593 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 8 passivity <bierny ~SFX:osc
teka 20 briefcase, portfolio
pieczarka 3 button mushroom
cwany 453 crafty, sly (informal)
za-|imponować 76 to impress <imponować =imponować ~ASP:pf
s-|kurczyć 15 to shrink something; (się) to shrink <kurczyć =kurczyć #done
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 185 to wipe, to dry <trzeć =wycierać #off
usprawn|-ienie 2 improvement (making something work better) <usprawnić ~NOM:vn
groch 74 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
żółt|-ko 52 (egg) yolk <żółty #|thing
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 7 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
locha 153 sow
płaz 89 amphibian
manifest|-ować 37 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
meld|-unek 21 report; registration (of address) <meldować ~NOM:ek
pępek 22 navel, belly button
spocząć 703 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
kos|-ić 175 to mow <kosa =skosić #|(verb)
sanie 680 sleigh, sledge
botaniczny 0 botanical
arbuz 51 watermelon
tulipan 138 tulip
szczypta 19 a pinch (of salt)
kasj|-er 32 cashier <kasa #|one who
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
rwać 674 to tear, to pluck =porwać
za-|apel|-ować 794 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
wy-|cier|-aczka 3 doormat; windscreen wiper <wycierać #off|rub|thing for
ukłon 4 bow (of the head or body); (in the plural) regards
osiem|-dziesiąt|-y 62 eightieth <osiemdziesiąt
po-|dążyć 98 to follow, to head (for) <dążyć =podążać #off|head for
szorty 87 shorts
rajstopy 81 tights
na-|trafić 577 to come across, to hit upon (na) <trafić =natrafiać #onto
na-|dążyć 84 to keep up (with: za) <dążyć =nadążać
za-|bawiać 16 to entertain <zabawić =zabawić ~ASP:ipf
w-|skak|-iwać 383 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
do-|równ|-ywać 202 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
u-|rywać 47 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
Helsinki 162 Helsinki
sygnaliz|-acja 1 signalling, signals; traffic lights <sygnalizować ~INTL:cja
gołąb|-ek 133 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
pasjon|-ować 208 to fascinate; (się) to be passionate about <pasja ~VRB:ować
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
ode-|tch|-nąć 92 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
brokuł 35 broccoli
archeologia 1 archaeology
za-|sil|-ić 41 to power, to supply, to feed <siła =zasilać #make||(verb)
łudzić 252 to delude; (się) to have illusions
po-|wierzać 7 to entrust <powierzyć =powierzyć ~ASP:ipf
za-|protest|-ować 96 to protest <protestować =protestować ~ASP:pf
takt 9 tact; beat, bar (in music)
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 572 (się) to take revenge =zemścić
morela 1 apricot
do-|równ|-ać 110 to equal, to match up to <równy =dorównywać #up to||(verb)
mrugać 16 to blink, to wink =mrugnąć
kichać 82 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
siostrz|-enica 25 niece (a sister’s daughter) <siostra #sister|daughter of
blondyn 61 blond man
za-|mraż|-arka 3 freezer <zamrażać ~SFX:tool
prze-|kręcić 57 to turn; to twist (words) <kręcić =przekręcać #past
drwal 122 woodcutter, lumberjack
wy-|kąp|-ać 361 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
liz|-ak 18 lollipop <lizać #|thing
do-|piln|-ować 76 to see to it, to make sure (it gets done) <pilnować #done
pasywny 5 passive
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
rozbój 90 robbery
u-|czu|-l|-enie 2 allergy <uczulić ~NOM:vn
po-|kłócić 370 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
mandarynka 3 mandarin, tangerine
strugać 82 to whittle; to peel
dyrygent 38 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
meteor 28 meteor
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
mal|-ec 342 little boy, small child <mały ~SFX:agent
gniew|-ać 34 to anger; (się) to be angry (with: na) <gniew #|(verb)
Andersen 39 Andersen (a surname)
s-|kłamać 692 to lie, tell lies <kłamać =kłamać ~ASP:pf
wejrzenie 2 look, glance (old word; od pierwszego wejrzenia: at first sight)
pod-|palać 47 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
stabil|-izować 11 to stabilise <stabilny =ustabilizować ~VRB:ować
żur|-ek 21 sour rye soup <żur ~DIM:m
wy-|ssać 101 to suck out <ssać =wysysać
po-|bieg|-ać 117 to run for a while, go for a run <biegać #for a while||(verb)
Himalaje 206 the Himalayas
wz-|rusz|-enie 2 emotion, being moved <wzruszyć ~NOM:vn
za-|nie-|db|-ywać 123 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 11 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 37 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 3 blueberry; lingonberry
reklam|-ówka 3 plastic carrier bag; advert <reklama
teraź|-n|-iejszy 113 present, current <teraz #||of …
jaskółka 3 swallow (bird)
prasować 67 to iron =wyprasować
za-|barw|-ienie 2 colouring, tint <barwa #slightly, over||(noun)
po-|myśl|-ny 5 favourable, successful <myśl ~ADJ:ny #according to|thought
wy-|kańczać 7 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf
syren|-ka 3 little mermaid <syrena ~DIM:fn
narc|-iarz 31 skier <narta ~SFX:arz
z-|wy-|miot|-ować 76 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 160 gutter (on a roof)
kiwi 60 kiwi fruit
konsultować 11 to consult =skonsultować
rozkosz|-ować 97 (się) to delight in, to revel in <rozkosz ~VRB:ować
literat 38 man of letters, writer
wy-|kreślić 41 to cross out; to plot <kreślić =wykreślać #out
wazon 4 vase
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 168 broad beans
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
po-|pytać 117 to ask around <pytać #one by one
roz-|dziel|-czy 26 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 7 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
melon 137 melon
chc|-iwy 40 greedy <chcieć #|(adjective)
rekrutować 11 to recruit =zrekrutować
pietruszka 3 parsley; parsley root
migdał 35 almond
gąsienica 25 caterpillar
żen|-ić 831 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 7 to commission, to assign, to order (work) <zlecić =zlecić
parz|-yć 78 to burn, to scald; to brew <para =oparzyć #steam|(verb)
dekorować 11 to decorate =udekorować
siedemset 689 seven hundred
kłuć 215 to prick, to sting; (się) to prick oneself =ukłuć
sporadyczny 0 sporadic, occasional
prze-|chować 33 to store, to keep <chować =przechowywać #through|keep
praw|-o-|sław|-ie 64 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
krasnoludek 534 dwarf (in fairy tales)
porażać 16 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 99 yard, courtyard <dwór #by
krów|-ka 3 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 84 to jump up <skoczyć =podskakiwać
wariow|-ać 381 to go crazy, act crazy <wariat =zwariować #|(verb)
przy-|cisnąć 183 to press (down, against) <cisnąć =przyciskać #onto
strzykaw|-ka 3 syringe <strzykać ~NOM:ek
z-|gnić 146 to rot <gnić =gnić #done
cappuccino 60 cappuccino
chrapać 436 to snore
o-|późniać 7 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf
remont|-ować 11 to renovate, redecorate <remont =wyremontować ~VRB:ować
tkać 132 to weave =utkać
chlew 235 pigsty; (figurative) mess
zarażać 16 to infect; (się) to catch (an illness) <zarazić =zarazić
dorsz 203 cod
osłonić 265 to shield =osłaniać
wy-|przedać 784 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 7 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szew|-c 720 shoemaker <szyć #sew|one who
przy-|tyć 146 to put on weight <tyć =tyć #on
relaks|-ować 144 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
żeber|-ko 52 spare rib; little rib <żebro ~DIM:fn
u-|praw|-n|-iać 116 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formuł|-ować 67 to formulate, to word <formuła =sformułować ~VRB:ować
lokować 11 to place, to invest =ulokować
mundur|-ek 22 school uniform <mundur ~DIM:m
dziewięćdziesiąt 177 ninety
tuńczyk 70 tuna
rekomendować 11 to recommend =zarekomendować
sześcioro 199 six (children, or a mixed group) <sześć
wy-|rzeź|-b|-ić 42 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
w-|liczyć 15 to include, to count in <liczyć =wliczać #in
od-|liczyć 15 to count off; to deduct <liczyć =odliczać #away
prze-|lat|-ywać 202 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
toast 86 toast (to somebody’s health)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 12 highlander’s, of the Polish highlands <góral ~ADJ:ski
po-|błogosławić 45 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 467 to help out, to lend a hand <pomóc #up to
od-|budow|-ywać 56 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
czesać 456 to comb; (się) to comb one’s hair =uczesać
kolej|-arz 31 railway worker <kolej ~SFX:arz
kisiel 289 thin fruit jelly, a starch dessert
wy-|w-|nios|-k|-ować 85 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
pleść 618 to weave, to braid; to babble =zapleść
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
czterysta 300 four hundred
roz-|czarow|-ywać 671 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 473 to doze =zdrzemnąć
ulżyć 750 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
u-|szkadzać 7 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf
tankować 11 to fill up with petrol =zatankować
szczękać 34 to clatter, clank; to chatter (of teeth)
łydka 3 calf (of the leg)
frustrować 208 to frustrate =sfrustrować
s-|krępować 10 to tie up; to hamper <krępować =krępować #done
u-|praszczać 16 to simplify <uprościć =uprościć ~ASP:ipf
surów|-ka 3 raw vegetable salad <surowy #|thing
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
cukinia 1 courgette, zucchini
o-|cieplać 263 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf
administrować 11 to administer, to manage
przeciekać 116 to leak =przeciec
szarlotka 3 apple cake
tknąć 399 to touch (at all)
dziewiętnaście 131 nineteen
ś-|cierać 7 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
stukać 16 to knock, to tap =stuknąć
po-|ręcz 68 handrail, banister <ręka #along|hand
do-|pasow|-ywać 56 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
wędkarz 31 angler
szes|-na-|-st|-y 73 sixteenth <szesnaście
rdza 182 rust
za-|pukać 117 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 393 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
o-|dzi|-ać 360 to clothe, to dress (formal) =odziewać #around|dress|(verb)
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 71 microwave <fala #tiny|wave
kręgle 178 ninepins, bowling
pięcioro 199 five (children, or a mixed group) <pięć
chylić 441 to bend, to bow (one’s head)
po-|lep|-sz|-ać 16 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 73 fourteenth <czternaście
pod-|grzać 226 to heat up <grzać =podgrzewać #up
spryt 9 cleverness, cunning
lepić 550 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
po-|rząd|-k|-ować 11 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
kufel 165 beer mug
różn|-ic|-ować 11 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
prze-|cen|-a 6 price cut, sale <przecenić #over again
owijać 7 to wrap <owinąć =owinąć
u-|chwalać 47 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
kiwać 66 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
u-|pewniać 36 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf
od-|rywać 7 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 379 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
po-|zazdrośc|-ić 377 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
u-|syp|-iać 7 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
plaster|-ek 22 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 3 cook (a woman) <kucharz ~SFX:fem
konserwatyzm 4 conservatism
o-|świetlać 7 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf
tulić 737 to cuddle =przytulić
cen|-nik 18 price list <cena ~SFX:nik
roz-|rywać 7 to tear apart <rozerwać =rozerwać ~ASP:ipf
fiolet 9 purple, violet
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 37 to wage war <woj ~VRB:ować
roz-|śmiesz|-yć 84 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
po-|płakać 631 to cry for a while; (się) to burst into tears <płakać
kromka 3 slice (of bread)
osiem|-na-|-st|-y 73 eighteenth <osiemnaście
zbyć 166 to brush off; to sell off =zbywać
ropucha 153 toad
amulet 9 amulet, charm
ćwiart|-ka 3 quarter <ćwierć ~DIM:fn
za-|śmiać 376 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 22 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 36 to glance, to peek =zerknąć
rżnąć 678 to saw, to cut; (vulgar) to screw
asystować 37 to assist
zwierzać 36 (się) to confide (in: DAT) <zwierzyć =zwierzyć
po-|zywać 47 to sue, to take to court <pozwać =pozwać ~ASP:ipf
po-|drapać 136 to scratch <drapać =drapać ~ASP:pf
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 7 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 155 (się) to have a nap <drzemać =drzemać
za-|troszcz|-yć 84 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
prze-|świetl|-ić 221 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
bransoleta 19 bracelet (large), bangle
za-|burzać 16 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf
roz-|budow|-ywać 56 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
żaluzja 1 blind (on a window)
u-|waż|-ny 5 attentive, careful <uwaga ~ADJ:ny
na-|głaśniać 7 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf
z-|łowić 148 to catch (a fish) <łowić =łowić #done
na-|jem|-ca 44 tenant <nająć ~SFX:agent
pod-|skak|-iwać 274 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wy-|pożyczać 47 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
trzaskać 16 to bang, to slam; to crack =trzasnąć
z-|mielić 41 to grind, to mince <mielić =mielić ~ASP:pf
ś-|ciemni|-ać 82 to darken; to fib, make things up (informal); (się) to get dark <ciemny =ściemnić #||(verb)
za-|truwać 7 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 11 to edit =zredagować
po-|skutk|-ować 96 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 31 bricklayer <mur ~SFX:arz
za-|mieść 408 to sweep up <mieść =zamiatać #all over
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
po-|rzecz|-ka 3 currant (red or black) <rzeka #along|river|thing
konduktor 32 ticket inspector, train guard
czub 51 crest, tuft
piecząt|-ka 3 rubber stamp, stamp <pieczęć ~DIM:fn
syn|-owa 191 daughter-in-law <syn #|(noun)
ś-|cisnąć 183 to squeeze <cisnąć =ściskać #together
żelaz|-ko 52 iron (for clothes) <żelazo ~DIM:fn
od-|lat|-ywać 202 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
czterdziest|-ka 3 forty; fortieth birthday <czterdzieści #forty|thing
na-|kreślić 41 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 369 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
s-|puchnąć 267 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 85 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
sum|-ować 11 to add up <suma =zsumować ~VRB:ować
wy-|tatuować 85 to tattoo <tatuować =tatuować ~ASP:pf
za-|miatać 36 to sweep <zamieść =zamieść ~ASP:ipf
równ|-o-|czes|-ny 130 simultaneous <czas ~CMP:compound #equal||time
wanilia 1 vanilla
s-|kle|-ić 261 to glue together <kleić =kleić #together
regał 35 shelving unit, bookcase
wy-|ciekać 116 to leak out <wyciec =wyciec ~ASP:ipf
za-|wiad|-am|-iać 16 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
s-|trawić 45 to digest <trawić =trawić ~ASP:pf
znoś|-ny 5 bearable, tolerable <znosić ~ADJ:alny
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
staran|-ny 5 careful, neat <starać ~ADJ:ny
prze-|kręcać 47 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
przedsiębiorczy 26 enterprising
kum 39 godfather of one’s child; crony
od-|separować 10 to separate <separować =separować #apart
wz-|nawiać 47 to resume, to renew <wznowić =wznowić ~ASP:ipf
ulotny 5 fleeting
mdły 53 bland, insipid; sickly
syty 150 full, not hungry any more
komoda 93 chest of drawers
wiert|-arka 3 drill <wiercić ~SFX:tool
częstować 97 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 83 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 78 to crumble, to crush =pokruszyć
czepek 22 cap (close-fitting, as for swimming), bonnet
noc|-nik 18 chamber pot, potty <noc ~SFX:nik
nienaganny 0 faultless, impeccable
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 147 to sew <szyć =szyć ~ASP:pf
z-|irytować 85 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 67 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
dolegać 34 to ail, to trouble (co ci dolega?: what’s wrong with you?)
po-|smak|-ować 76 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
żyt|-ni 46 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 7 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
seler 72 celeriac, celery
siedem|-na-|-st|-y 73 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
wełni|-any 0 woollen <wełna #|(adjective)
u-|bez-|pieczać 7 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf
konsumować 67 to consume =skonsumować
emigrować 144 to emigrate =wyemigrować
osiemset 602 eight hundred
o-|kłamać 361 to lie to somebody <kłamać =okłamywać #(faded)
wy-|sysać 7 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
w-|kręcać 132 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 220 to come into bloom <kwitnąć =zakwitać #starting
zombi 409 zombie
wy-|silać 111 (się) to make an effort <wysilić =wysilić ~ASP:ipf
po-|spieszyć 84 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 110 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 187 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
trud|-n|-ić 735 (się) to do for a living <trudny ~VRB:ić
mobilizować 11 to mobilise, to motivate =zmobilizować
przy-|wyk|-nąć 220 to get used to #to|used to|(verb)
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 73 nineteenth <dziewiętnaście
po-|nawiać 47 to renew, to repeat <ponowić =ponowić ~ASP:ipf
oszczędny 5 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 112 swelling <opuchnąć #all around|swell|(noun)
hoke|-ista 43 hockey player <hokej ~INTL:ista
czop|-ek 22 suppository; little plug <czop ~DIM:m
bakłażan 137 aubergine, eggplant
dotować 152 to subsidise
do-|ganiać 111 to catch up with <dogonić =dogonić ~ASP:ipf
za-|żart|-ować 96 to joke, to be kidding <żartować =żartować ~ASP:pf
prosi|-acz|-ek 133 (little) piglet <prosiak ~DIM:m
wy-|mierzać 7 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf
wy-|słuch|-iwać 789 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 3 shoelace <sznurować
s-|koszt|-ować 76 to taste, to try (food) <kosztować #done
słój 694 large jar; ring (in wood)
od-|dzwon|-ić 223 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 716 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 97 (się) to savour, to relish
po-|machać 117 to wave (for a moment) <machać #for a while
sześćset 250 six hundred
chrzc|-iny 81 christening party <chrzcić #|(noun)
migrować 37 to migrate
potykać 36 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
hostel 48 hostel
minut|-ka 3 a minute, a moment <minuta ~DIM:fn
usprawniać 16 to improve, to make more efficient <usprawnić =usprawnić
śmigło 270 propeller
wdow|-iec 114 widower <wdowa #|man
podł|-ość 8 meanness, a vile act <podły ~SFX:osc
herba|t|-nik 164 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
przy-|stosow|-ywać 56 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
mikrofalowy 0 microwave
żurawina 6 cranberry
głup|-stwo 14 silly thing, nonsense, trifle <głupi ~SFX:stwo
usnąć 271 to fall asleep =usypiać
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
żywopłot 9 hedge
po-|drzeć 185 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 2 X-ray <prześwietlić ~NOM:vn
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
definitywny 0 definitive
wyposażać 47 to equip, to fit out (with: w) <wyposażyć =wyposażyć
za-|syp|-ywać 123 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
schab 4 pork loin
kaszl|-eć 521 to cough <kaszel #|(verb)
po-|wędrować 96 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurzać 36 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf
brat|-anica 25 niece (a brother’s daughter) <brat #|daughter of
hałas|-ować 37 to make noise, be noisy <hałas ~VRB:ować
szczypać 717 to pinch; to sting =uszczypnąć
równoważyć 78 to balance, to offset =zrównoważyć
prze-|ceniać 47 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf
drap|-acz 54 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
skos 4 slant; (na skos) diagonally
za-|nie-|czyszczać 7 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf
czereśnia 30 sweet cherry
kożuch 154 sheepskin coat; skin (on milk)
przy-|tom|-ny 5 conscious, alert ~ADJ:ny #at|that
pieścić 616 to caress, to fondle =popieścić
prze-|cen|-ić 94 to mark down; to overestimate <cenić =przeceniać #over again; too much
w-|sypać 776 to pour in (flour, sugar) <sypać =wsypywać #in
od-|wilż 68 thaw <wilgoć #(faded)
wlec 768 to drag
za-|mrażać 7 to freeze (something) <zamrozić =zamrozić ~ASP:ipf
gośc|-ina 6 hospitality, staying as a guest <gość #|(noun)
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
ostatek 22 remnant, the last of
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 36 to lower <zniżyć =zniżyć ~ASP:ipf #down|low
mdl|-eć 561 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
o-|krążać 16 to circle, go round <okrążyć =okrążyć ~ASP:ipf
rzodkiew|-ka 3 radish <rzodkiew ~DIM:fn
wy-|stygnąć 220 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
grzmieć 505 to thunder =zagrzmieć
delegować 67 to delegate =oddelegować
firanka 3 net curtain
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
modernizować 570 to modernise =zmodernizować
ze-|żreć 820 to scoff, to gobble up <żreć =żreć ~ASP:pf
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
ze-|skan|-ować 10 to scan <skanować =skanować #done
puchnąć 662 to swell =spuchnąć
igrać 36 to toy (with), to trifle <grać
obrzydzać 34 to put (someone) off <obrzydzić =obrzydzić
za-|smak|-ować 96 to taste good to (somebody); to get a taste of <smakować #start
chleb|-ek 22 (little) loaf, bread <chleb ~DIM:m
przebaczać 16 to forgive <przebaczyć =przebaczyć
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 36 to hear confession; (się) to confess =wyspowiadać
przy-|śn|-ić 280 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 3 liver (as food) <wątroba ~DIM:fn
gnać 493 to race, rush; to drive (cattle)
kiwnąć 92 to nod (once), to beckon <kiwać =kiwać
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
adaptować 11 to adapt, to convert
twaróg 228 curd cheese, white cheese
za-|gotow|-ać 10 to bring to the boil <gotować =zagotowywać #starting
śliwa 6 plum tree
przy-|służ|-yć 84 (się) to do (someone) a service <służyć #to
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
za-|smuc|-ić 370 to sadden; (się) to become sad <smucić =smucić #done
u-|czesać 402 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
wy-|kładz|-ina 6 fitted carpet, floor covering <wykładać #all over|lay|thing
o-|panow|-ywać 174 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 32 tenor (singer)
stygnąć 338 to cool down, go cold =wystygnąć
dłuto 104 chisel
dystrybuować 176 to distribute
na-|pinać 7 to tighten, tense <napiąć =napiąć ~ASP:ipf #|stretch
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 6 margarine
po-|śpieszyć 84 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
my|-dl|-ić 573 to soap, to lather <mydło =namydlić #||(verb)
czop 458 plug, bung
kląć 526 to swear, to curse =zakląć
podwinąć 115 to roll up, tuck up =podwijać
przeźroczysty 91 transparent, see-through (another spelling of przezroczysty)
kopyt|-ko 52 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 788 (się) to make an effort <siła =wysilać #to the end||(verb)
przy-|trafiać 34 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 37 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
wściekać 82 (się) to get furious <wściec =wściec
prze-|chow|-alnia 30 left-luggage office <przechować ~SFX:place #through|keep
ob-|win|-ić 94 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
na-|ślad|-owa|-nie 353 imitation <naśladować ~NOM:vn
nie-|czu|-ły 53 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydzać 16 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf
za-|dłużać 36 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf
sunąć 365 to glide, to slide
konserwować 11 to preserve, to maintain =zakonserwować
u-|kłuć 146 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
pod-|wieczor|-ek 368 afternoon tea, a snack before evening <wieczór #towards|evening|thing
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
marz|-nąć 559 to be freezing cold, to freeze =zmarznąć #frost|(verb)
czołgać 16 (się) to crawl
rog|-al|-ik 164 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 827 to get cold, to freeze <marznąć =marznąć #done
soczewica 25 lentils
zderzać 16 (się) to collide, to crash (with: z) <zderzyć =zderzyć
prze-|noc|-ować 76 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 3 sister-in-law <szwagier ~SFX:fem
sytuować 11 to situate, to locate =usytuować
lokalizować 11 to locate, to pinpoint =zlokalizować
u-|czu|-l|-ony 83 allergic (to: na); sensitive <uczulić ~PART:ny
wydarzać 34 (się) to happen, to occur <wydarzyć =wydarzyć
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
hiacynt 509 hyacinth
odchylać 7 to tilt back; (się) to deviate <odchylić =odchylić
wilcz|-yca 25 she-wolf <wilk ~SFX:fem
kaleka 20 cripple (offensive), disabled person
prosi|-ak 70 piglet <prosię #|thing
za-|szok|-ować 85 to shock <szokować =szokować ~ASP:pf
po-|rysować 85 to scratch (a surface); to draw for a while <rysować #all over
pod-|po-|rządkow|-ywać 174 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
dziob|-ać 481 to peck <dziób #|(verb)
chrzcić 437 to baptise <chrzest =ochrzcić
Galia 1 Gaul
dziewięćset 250 nine hundred
szczenię 105 pup, puppy
po-|wiać 376 to blow (of the wind) <wiać =wiać ~ASP:pf
w-|kręt 145 screw (for wood) <wkręcić #in|turn
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 790 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
s-|kos|-ić 95 to mow <kosić =kosić #done
za-|świecić 806 to switch on (a light); to light up <świecić =zaświecać #starting
z-|bywać 263 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
niknąć 583 to fade, to disappear =zniknąć
prze-|czuwać 111 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
z-|nie-|czulać 116 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf
wy-|spowiadać 110 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
s-|panik|-ować 85 to panic <panikować =panikować #done
galareta 19 aspic, jelly
po-|gardzać 47 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 97 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 280 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 807 to shake <trząść =trząść ~ASP:pf
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
roz-|ładow|-ywać 386 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 47 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
tenis|-ówka 3 plimsoll, gym shoe <tenis
kalecz|-yć 516 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 47 to notice, spot <spostrzec =spostrzec
tytuł|-ować 67 to title, to give a title to <tytuł =zatytułować ~VRB:ować
wy-|kop|-ywać 123 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
przy-|chylić 373 to tilt towards; (się) to agree, to grant (a request) <chylić #towards
cielę 105 calf
za-|strzegać 111 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
wy-|przedawać 785 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 126 to burst out, to billow (of flames, smoke) =buchnąć
grejpfrut 500 grapefruit
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
u-|bó|-stwi|-ać 34 to adore, to worship <bóstwo #|||(verb)
po-|gardzić 219 to scorn <gardzić =pogardzać #done
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 5 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
o-|pustosz|-eć 186 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 148 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
na-|trafiać 111 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
rezydować 37 to reside
nakleić 261 to stick on =naklejać
przy-|ciskać 47 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
kareta 19 carriage, coach
z-|dążać 187 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
komplet|-ować 67 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
grusza 25 pear tree
w-|tyk|-ać 16 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
mleć 569 to grind, to mince (in everyday speech often mielić) =zemleć
prze-|budow|-ywać 123 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
pojemny 5 capacious, roomy
sprzeczać 34 (się) to bicker
humanistyka 20 the humanities
ziewać 36 to yawn =ziewnąć
s-|kalecz|-enie 2 cut, small wound <skaleczyć ~NOM:vn
ciskać 36 to hurl
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
młyn|-arz 31 miller <młyn ~SFX:arz
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|przyjaźniać 36 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 683 to get dry, to dry =wyschnąć
bagietka 3 baguette
chwiać 439 to shake, sway; (się) to wobble
lw|-ica 25 lioness <lew ~SFX:fem
koł|-acz 54 round cake for feast days <koło ~SFX:tool
przy-|darzać 34 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf
o-|puchnąć 267 to swell up <puchnąć =puchnąć #all around
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 276 to shake (once), to give a shake <trząść =potrząsać
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
ś-|cier|-ka 3 cloth, dishcloth <ścierać ~NOM:ek
hucz|-ny 5 grand, lively (of a party) <huk ~ADJ:ny #loud noise
s-|treszczać 36 to summarise <streścić =streścić ~ASP:ipf
kreślić 317 to draw, to sketch =nakreślić
kefir 28 kefir (a fermented milk drink)
po-|ganiać 82 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
po-|zmywać 355 to do the washing-up <zmywać =zmywać ~ASP:pf
do-|praw|-ić 303 to season (food) <prawić =doprawiać #extra|make right|(verb)
tró|-ja 344 a three at school, a C (informal) <trzy #|(noun)
o-|patr|-ywać 123 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
wrzeciono 14 spindle
mejl 129 e-mail
u-|nie-|waż|-n|-iać 36 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
u-|gośc|-ić 79 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 791 to derive; (się) to come (from: z) <wieść =wywodzić #out
za-|kwitać 116 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
za-|kręcać 36 to turn off (a tap), to screw shut; to turn, to bend <zakręcić =zakręcić ~ASP:ipf
konfrontować 67 to confront, to compare =skonfrontować
siemię 272 seed (flax, hemp)
roz-|głaszać 47 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf
wy-|pracow|-ywać 123 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 98 to lower <niski =zniżać ~VRB:ić #down|low
rekonstruować 67 to reconstruct =zrekonstruować
bieg|-acz|-ka 3 runner (woman) <biegacz ~SFX:fem
wnuczę 105 grandchild <wnuk
przy-|mus|-ić 95 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
naklejać 132 to stick on <nakleić =nakleić
za-|wozić 808 to take, drive (to a place) <wozić =zawieźć #to a place
mak|-owiec 134 poppy-seed cake <mak #|thing
u-|tkać 33 to weave <tkać =tkać ~ASP:pf
podziewać 34 (się) to get to, to be (where?) <podziać =podziać
rdz|-ewieć 384 to rust <rdza =zardzewieć #rust
po-|ślubiać 111 to marry, to wed <poślubić =poślubić ~ASP:ipf
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
błyskać 126 to flash =błysnąć
roz-|mieszczać 47 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
za-|drżeć 797 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|równ|-ywać 174 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
zbawiać 82 to save, to redeem <zbawić =zbawić
przełykać 36 to swallow =przełknąć
wy-|egzekwować 76 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
za-|walać 82 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
wy-|wiercić 57 to drill (a hole) <wiercić =wiercić #out
przy-|piln|-ować 76 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
z-|gryźć 823 to bite through, to crack (a nut) <gryźć
wz-|bronić 793 to forbid (formal) <bronić =wzbraniać #(faded)
skunks 89 skunk
przy-|muszać 132 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf
komercja 1 commercialism
po-|instruować 85 to instruct <instruować =instruować ~ASP:pf
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
jagnię 105 lamb (the animal)
od-|dzwan|-iać 34 to call back <dzwonić =oddzwonić #back|ring
na-|sunąć 352 (się) to come to mind; to slide on, to pull (a cap) down <sunąć =nasuwać #onto
za-|prze-|stawać 803 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
powidła 638 plum butter, thick plum jam
kąsać 82 to bite
na-|pędzić 219 to drive; to give (someone a fright) <pędzić =napędzać #|drive
od-|wozić 595 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
prze-|świetlać 132 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 186 to go rusty <rdzewieć =rdzewieć #over
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
cykoria 1 chicory
kiszony 83 sour, pickled in brine
wy-|najd|-ować 319 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
przy-|słuch|-iwać 383 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
u-|zbrajać 47 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
przy-|szykować 85 to prepare, to get ready <szykować =szykować ~ASP:pf
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 36 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 85 to amend (a law) <nowelizować =nowelizować ~ASP:pf
garnąć 488 (się) to cling (to), to be drawn (to)
grodzić 501 to fence =ogrodzić
za-|świadczać 126 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf
przestrzec 375 to warn (against: przed) =przestrzegać
feminista 43 feminist (a man)
we-|tk|-nąć 108 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
za-|tweet|-ować 96 to tweet <tweetować =tweetować ~ASP:pf
sond|-ować 97 to probe, to sound out <sonda =wysondować ~VRB:ować
skorek 133 earwig
pn|-iak 18 tree stump <pień #|thing
po-|kruszyć 275 to crumble, to crush <kruszyć =kruszyć ~ASP:pf
prze-|dłuż|-acz 54 extension lead <przedłużać ~SFX:tool #past|long
po-|syp|-ywać 244 to sprinkle <posypać =posypać ~ASP:ipf
falafel 311 falafel
tatuować 152 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
u-|lepić 303 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 141 quick
miauczeć 564 to miaow =zamiauczeć
agrest 86 gooseberry
wz-|broni|-ony 83 forbidden (on signs) <wzbronić ~PART:ny
sekund|-ka 3 a second, a moment <sekunda ~DIM:fn
widny 5 bright, well lit
uszczypnąć 92 to pinch <szczypać =szczypać
instruować 152 to instruct =poinstruować
wz-|gardzić 406 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 47 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
żur 28 sour rye soup
w-|syp|-ywać 777 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
prosię 105 piglet
pisnąć 271 to give a squeak <piszczeć =piszczeć
wy-|prasować 85 to iron <prasować =prasować ~ASP:pf
rzodkiew 292 radish, daikon
transformować 196 to transform
dokuczyć 98 to tease, to annoy; to give trouble =dokuczać
od-|żyw|-ić 45 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 100 to defrost, to thaw <mrozić =rozmrażać #un-
ceber 197 tub, wooden pail (old word)
o-|świecać 82 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
przy-|patrzyć 84 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 358 to advise against <radzić =odradzać #against
na-|boż|-ny 5 pious <bóg ~ADJ:ny #on|God
po-|sol|-ić 305 to salt <solić =solić ~ASP:pf
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:compound #two|thousand
firan|-a 6 net curtain (large) <firanka
wy-|syp|-ywać 222 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 34 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|kombinować 96 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
urażać 34 to offend, to hurt <urazić =urazić
przy-|patr|-ywać 243 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 629 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
lud|-ny 5 populous, crowded <lud ~ADJ:ny
za-|telefon|-ować 96 to telephone, to call <telefonować =telefonować #done
za-|po-|czątkow|-ywać 243 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
za-|mach|-nąć 155 (się) to swing (at) <machnąć #behind
kas|-ownik 18 ticket validator <kasować ~SFX:nik
na-|chylać 82 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf
prze-|ciec 278 to leak, to seep through <ciec =przeciekać #through
nastrajać 34 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 650 to have a bite, to snack <kąsać #a little
słon|-ica 25 female elephant <słoń ~SFX:fem
ś-|ciekać 126 to drip, to run down <ściec =ściec ~ASP:ipf
za-|gospodarow|-ywać 386 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
farmaceut|-ka 3 pharmacist (woman) <farmaceuta ~SFX:fem
z-|dzwonić 201 (się) to talk on the phone, give each other a ring <dzwonić #together
za-|manifest|-ować 76 to demonstrate, to show <manifestować =manifestować ~ASP:pf
ob-|wiesić 356 to hang (something) all round, to deck <wieszać =obwieszać
przy-|rastać 34 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
od-|cedzić 358 to strain, to drain (pasta) <cedzić =odcedzać #away
roz-|głos|-ić 672 to spread (news), to make public <głosić =rozgłaszać #to many
za-|kpić 280 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 126 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 36 to infect, to contaminate <zakazić =zakazić
po-|siać 360 to sow, to spread <siać =siać ~ASP:pf
po-|bujać 117 to rock for a while <bujać =bujać ~ASP:pf
pustoszeć 384 to empty, become deserted <pusty =opustoszeć
czepić 241 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 24 tempura
separować 176 to separate =odseparować
synoptyk 17 weather forecaster
ze-|mleć 815 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
po-|sil|-ić 373 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłonić 201 (się) to bow; to greet =kłaniać
za-|meldowa|-nie 353 registration of residence <zameldować ~NOM:vn
suwać 34 to slide, to shuffle
sznur|-ować 152 to lace up <sznur =zasznurować ~VRB:ować
roz-|mrażać 82 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf
buchnąć 155 to burst out, to billow (of flames, smoke) <buchać =buchać
nowelizować 584 to amend (a law) =znowelizować
rehabilitować 665 to rehabilitate =zrehabilitować
za-|grzmieć 407 to thunder (once), to boom <grzmieć =grzmieć #suddenly
za-|ciekawiać 34 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf
do-|kańczać 111 to finish, to complete <dokończyć =dokończyć ~ASP:ipf
samoobsługa 49 self-service <obsługa
za-|my|-dl|-ić 351 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
za-|szczekać 117 to bark, give a bark <szczekać =szczekać ~ASP:pf
dozwalać 34 to allow, to permit <dozwolić =dozwolić
ś-|ciemn|-ić 264 to darken; to fib (informal); (się) to get dark <ciemny =ściemniać ~VRB:ić
strzykać 34 to squirt; to twinge
ze-|złościć 819 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
plunąć 352 to spit <pluć =pluć
do-|prawiać 132 to season (food) <doprawić =doprawić ~ASP:ipf
za-|budow|-ywać 123 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
po-|pieścić 630 to caress <pieścić =pieścić ~ASP:pf
wryty 62 (jak wryty) rooted to the spot
za-|pleść 408 to braid, to weave <pleść =pleść ~ASP:pf
podwijać 34 to roll up, tuck up =podwinąć
po-|silać 34 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf
za-|skarżać 82 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf
na-|wyk|-nąć 220 to get used to =nawykać #into the habit|used to|(verb)
kociątko 52 little kitten <kot
od-|cedzać 82 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 85 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 243 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 244 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 269 to count, to reckon (old word)
imigrować 208 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sond|-ować 96 to probe, to sound out <sondować =sondować ~ASP:pf
wy-|klin|-ać 34 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
zmierzchać 34 (się) to get dark, at dusk
od-|działać 117 to affect, to have an effect (on: na) <działać =oddziaływać
prze-|gapiać 34 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 84 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 34 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 657 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
dżonka 3 junk (a Chinese boat)
o-|gradzać 82 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
zaćmiewać 34 to eclipse, outshine <zaćmić =zaćmić
o-|dzi|-ewać 34 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 96 to keep an eye on for a while <pilnować #a while
za-|gotow|-ywać 231 to bring to the boil <zagotować =zagotować ~ASP:ipf
cedzić 237 to strain; to drawl
na-|my|-dl|-ić 351 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|wykać 34 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wieszać 34 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 237 to lead round, to outline <wodzić #around
o-|sol|-ony 83 salted <sól #||(adjective)
postrzec 375 to perceive =postrzegać
prywat|-yzować 381 to privatise <prywatny =sprywatyzować ~VRB:ować
przeważny 0 predominant
przeziębiać 34 (się) to catch a cold <przeziębić =przeziębić
rzezać 34 to cut, to carve (old word)
ś-|ciec 278 to drip, to run down <ciec =ściekać
za-|czerp|-ywać 231 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 801 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|świecać 34 to switch on (a light) <zaświecić =zaświecić ~ASP:ipf
`,
families: `
trzeci 46
czwarty 62
piąty 62
szósty 73
siódmy 0
ósmy 834
dziewiąty 62
dziesiąty 62
jedenasty 73
dwunasty 73
piętnasty 73
dwudziesty 73
pięćdziesiąty 62
setny 0
tysięczny 0
rezerwacja 1
organizacja 1
propozycja 1
decyzja 1
dyskusja 1
reakcja 1
instrukcja 1
obserwacja 1
operacja 1
kolacja 1
pensja 1
kondycja 1
konkurencja 1
okazja 1
promocja 1
legitymacja 1
restauracja 1
reklamacja 1
frekwencja 1
rewizja 1
audycja 1
kaucja 1
delegacja 1
dyrekcja 1
rewelacja 1
artysta 43
dentysta 43
okulista 43
gitarzysta 43
pianista 43
rowerzysta 43
motocyklista 43
programista 43
specjalista 43
recepcjonista 43
hazardzista 43
służbista 43
optymista 43
egoista 43
optymizm 4
egoizm 4
alkoholizm 4
rasizm 4
organizm 4
patriotyzm 4
komunizm 4
fizyka 20
fizyk 17
polityka 20
polityk 17
muzyk 17
informatyka 20
informatyk 17
historyk 17
elektryk 17
mechanik 17
technika 20
fabryka 20
praktyka 20
krytyka 20
psychologia 1
psycholog 835
biolog 836
kardiolog 293
geografia 1
fotograf 39
praktyczny 5
polityczny 0
fizyczny 0
muzyczny 0
historyczny 0
klasyczny 5
romantyczny 5
elektryczny 0
chemiczny 0
ekologiczny 0
ekonomiczny 5
telefoniczny 0
kosmiczny 0
alergiczny 0
sympatyczny 5
patetyczny 5
specyficzny 0
energiczny 5
apetyczny 5
publiczny 0
fantastyczny 5
oryginalny 5
specjalny 0
lokalny 0
naturalny 5
nielegalny 0
idealny 5
oficjalny 0
kulturalny 5
genialny 5
aktualny 5
ewentualny 0
fatalny 5
popularny 5
regularny 5
ordynarny 5
legendarny 0
aktywny 5
agresywny 5
negatywny 0
intensywny 5
telewizyjny 0
policyjny 0
tradycyjny 0
rewolucyjny 0
okazyjny 0
informacyjny 0
promocyjny 0
wakacyjny 0
religijny 5
seryjny 0
awaryjny 0
egzaminacyjny 0
operacyjny 0
dyskusyjny 0
konstytucyjny 0
wtorek 21
czwartek 21
luty 837
kwiecień 838
czerwiec 134
lipiec 134
sierpień 225
wrzesień 347
październik 18
listopad 348
grudzień 839
wigilia 1
opłatek 22
kolęda 29
pasterka 3
choinka 3
sylwester 840
żyletka 3
adidasy 87
ksero 841
król 80
krawat 273
indyk 70
finka 3
japonki 162
węgierka 3
kajzerka 3
sylwetka 3
mecenas 61
judasz 323
pomidor 72
kalafior 72
szlafrok 18
wihajster 197
rynek 21
ratusz 54
burmistrz 80
kantor 28
dywan 4
parasol 129
szlachta 19
żegnać 7
obcas 51
warsztat 9
sztuka 20
ogórek 22
kanapka 3
lunatyk 17
karawan 4
paragon 4
prezerwatywa 6
lektura 24
dres 4
pasta 214
data 19
transparent 9
magazyn 4
recepta 19
angina 6
baton 842
kran 4
hazard 27
konfident 38
kamera 24
smoking 13
fart 401
but 145
post 86
wyjście 23
wejście 23
przejście 23
podejście 23
wschód 63
zachód 63
przychód 63
dochód 63
schody 87
obchody 87
chodnik 18
przechodzień 843
pochodzenie 2
wyjazd 103
przyjazd 103
odjazd 103
dojazd 103
przejazd 103
zjazd 103
wjazd 103
objazd 103
najazd 103
pojazd 103
jazda 321
zajazd 103
podjazd 103
wniosek 21
donos 4
przenośnia 30
przenośny 0
nosze 844
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 410
pisarz 31
pisemny 0
rękopis 4
czasopismo 410
popis 4
zadanie 2
zdanie 2
wydanie 2
podanie 2
dodatek 21
wydatek 21
sprzedaż 68
dane 845
sprzedawca 44
nadawca 44
podatek 21
wydawca 44
przydatny 5
układ 27
wykład 27
przekład 27
zakład 27
skład 27
rozkład 27
wkład 27
przykład 27
wykładowca 44
zakładka 3
okładka 3
odpowiedź 190
opowiadanie 2
rozmowa 77
zamówienie 2
wymowa 77
umowa 77
wypowiedź 190
zapowiedź 190
mowa 77
zmowa 77
wymówka 3
wybory 87
zbiór 75
odbiór 75
ubranie 2
przebranie 2
odbiorca 44
zebranie 2
powstanie 2
postój 411
stan 4
stanowisko 59
rozstanie 2
odkrycie 23
pokrywka 3
kryjówka 3
napój 90
picie 23
pijany 0
pijak 17
napiwek 21
przeżycie 23
żywy 40
żywność 8
użytkownik 17
odbicie 23
rozbitek 65
zabójca 44
boisko 59
przebój 90
podbój 90
nabój 411
wybój 90
dowód 63
przewód 63
przewodnik 17
bezprzewodowy 0
rozwód 63
zawód 63
powód 63
wprowadzenie 2
przeprowadzka 3
zawody 87
zawodnik 17
wojewoda 412
województwo 14
myśl 846
pomysł 151
wymysł 151
przemysł 151
domysł 151
namysł 151
zmysł 151
umysł 151
bezmyślny 0
przesyłka 3
wysyłka 3
poseł 847
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 30
płynny 5
wyciąg 13
ciąg 13
przeciąg 13
ściąga 49
czytanie 2
czytelnik 17
czytelnia 30
czytelny 5
nieczytelny 0
robota 296
robotnik 17
zarobki 394
wyrób 168
przeróbka 3
podróbka 3
wygląd 27
przegląd 27
przeglądarka 3
pogląd 27
światopogląd 27
wgląd 27
zakupy 87
wykup 4
kupiec 114
przekupny 0
okup 4
uczeń 848
nauka 20
naukowiec 114
uczelnia 30
nauczka 3
mydło 120
zmywarka 3
myjnia 30
umywalka 3
mycie 23
przesiadka 3
osiedle 266
posiedzenie 2
siedzenie 2
siedziba 6
posada 29
zasada 29
przesada 29
obsada 29
osada 29
osad 27
sad 27
postawa 6
wystawa 6
przedstawienie 2
przedstawiciel 122
ustawa 6
dostawa 6
nastawienie 2
podstawa 6
podstawowy 0
zestaw 4
przystawka 3
stawka 3
występ 4
następny 0
następca 44
wstęp 4
przystępny 5
zastępca 44
postęp 4
ustępstwo 14
odstęp 4
dostęp 4
dostępny 5
podstęp 4
podstępny 5
przestępca 44
przestępstwo 14
przestępny 0
bieg 13
przebieg 13
zbieg 163
zabieg 13
obieg 13
ubiegły 53
biegacz 31
biegły 135
biegun 51
biegunka 3
rzut 9
rzutnik 18
wyrzut 9
odrzutowiec 134
zarzut 9
narzuta 19
przerzutka 3
rozrzutny 5
zrzutka 3
wypadek 21
przypadek 22
przypadkowy 0
spadek 21
upadek 21
wpadka 3
napad 27
odpady 87
opady 87
spadochron 4
powrót 192
zwrot 9
zwrotka 3
zwrotnik 18
odwrót 192
odwrotny 0
przewrót 192
wywrotka 3
zawrót 192
obrót 192
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 3
nalewka 3
polewa 6
ulewa 6
lejek 22
utrzymanie 2
zajęcie 23
przyjęcie 23
przyjemny 5
przyjemność 8
wyjątek 21
pojęcie 23
pojemnik 18
ujemny 0
wynajem 849
pokaz 4
wskazówka 3
okaz 4
wykaz 4
przekaz 4
zakaz 4
nakaz 4
rozkaz 4
kazanie 2
przykazanie 2
ułamek 22
odłamek 22
przełom 4
załamanie 2
włamanie 2
włamywacz 31
odcinek 22
wycinek 22
przecinek 22
cięcie 23
związek 21
rozwiązanie 2
obowiązek 21
obowiązkowy 0
więzień 850
więzienie 2
więź 190
wiązanka 3
połączenie 2
włącznik 18
załącznik 18
łącznik 18
łącze 99
podział 35
oddział 35
wydział 35
rozdział 35
przedział 35
przydział 35
udział 35
dział 35
działka 3
dzielnica 25
zmiana 6
zmienny 5
zamiana 6
zamiennik 18
wymiana 6
odmiana 6
przemiana 6
waga 49
uwaga 49
odwaga 49
odważny 5
przewaga 49
powaga 49
poważny 5
równowaga 49
znany 0
nieznany 0
znajomy 0
znajomość 8
uznanie 2
wyznanie 2
zeznanie 2
znawca 44
znak 13
znaczenie 2
przeznaczenie 2
znaczek 22
odznaka 20
oznaka 20
jednoznaczny 0
wspomnienie 2
upominek 21
niezapomniany 0
pomnik 18
pamięć 8
pamiątka 3
pamiętnik 18
prawy 40
prawo 14
prawda 29
prawnik 17
poprawny 5
sprawny 5
poprawka 3
naprawa 6
sprawa 6
sprawca 44
wyprawa 6
przyprawa 6
odprawa 851
uprawa 6
oprawa 6
przeprawa 6
rozprawa 6
wprawa 6
ród 63
odrodzenie 2
rodzice 852
rodzina 6
rodzinny 0
rodzeństwo 14
rodzaj 55
naród 63
narodowy 0
przyroda 93
uroda 29
poród 63
rodak 17
gra 326
gracz 31
nagranie 2
wygrana 191
rozgrywka 3
dogrywka 3
początek 21
początkowy 0
początkujący 26
domek 21
domowy 0
domownik 17
bezdomny 0
domator 32
rączka 3
ręczny 0
ręcznik 18
rękaw 51
rękawiczka 3
nóżka 3
nożny 0
nogawka 3
głowa 77
główka 3
główny 5
łamigłówka 3
kawiarnia 30
kawka 3
kawowy 0
kawiarka 3
księga 382
książeczka 3
księgarnia 30
księgowy 0
księgowość 8
lód 63
lody 87
lodowisko 59
lodowaty 62
lodowiec 134
lodziarnia 30
wódka 3
wodny 0
wodnisty 73
podwodny 0
wodospad 27
piekarz 31
piekarnia 30
piekarnik 18
pieczywo 14
pieczony 83
lek 13
lekarstwo 14
młodość 8
młodzież 68
młodziutki 12
starość 8
starzec 853
staruszek 65
czysty 91
czystość 8
nieczysty 73
biel 200
białawy 0
białko 52
ziemia 854
ziemniak 164
ziemski 12
podziemny 0
cudzoziemiec 114
słońce 64
słoneczko 52
słoneczny 5
słonecznik 18
pracownik 17
pracownia 30
pracowity 150
pracodawca 44
bezrobotny 0
gotowanie 2
gotowany 0
gotówka 3
Polka 3
polszczyzna 112
kwiaciarnia 30
cukiernia 30
sypialnia 30
jadalnia 30
pralnia 30
poczekalnia 30
przebieralnia 30
wypożyczalnia 30
kopalnia 30
lotnisko 59
kąpielisko 59
targowisko 59
ognisko 59
schronisko 59
środowisko 59
psisko 59
kocisko 59
chłopisko 855
domisko 59
psina 6
pralka 3
drukarka 3
ładowarka 3
koparka 3
suszarka 3
wyszukiwarka 3
odkurzacz 54
otwieracz 54
zapalniczka 3
budzik 18
czajnik 18
kucharz 31
malarz 31
bramkarz 31
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 14
słuchacz 31
tłumacz 31
właściciel 122
kierowniczka 3
sprzedawczyni 198
koleżanka 3
przyjaciółka 3
królowa 191
Amerykanin 350
Amerykanka 3
Warszawiak 17
Krakowianin 171
Niemiec 114
mieszkaniec 212
Europejczyk 17
radość 8
wolność 8
szybkość 8
wysokość 8
ciemność 8
samotność 8
przeszłość 8
wiadomość 8
bogactwo 14
dzieciństwo 14
królestwo 14
małżeństwo 14
sąsiedztwo 14
lenistwo 14
kotek 133
piesek 133
stolik 18
kluczyk 18
kwiatek 22
okienko 52
piwko 52
kartka 3
łyżeczka 3
serduszko 52
jabłuszko 52
oczko 52
myszka 3
Janek 65
Gosia 173
Kuba 856
Bartek 65
Ola 310
Basia 173
Zosia 173
Wojtek 65
Ania 173
mamusia 857
tatuś 858
pomidorowa 282
ogórkowa 282
grzybowa 282
owocowy 0
zimowy 0
mleczny 0
miejski 12
wiejski 12
morski 12
nadmorski 12
męski 12
ludzki 12
niebieski 12
boski 12
krakowski 12
dzienny 0
nocny 0
roczny 0
miesięczny 0
brodaty 62
skrzydlaty 62
piaszczysty 73
mglisty 91
górzysty 91
gadatliwy 40
cierpliwy 40
płaczliwy 40
troskliwy 40
wątpliwy 40
jadalny 0
pitny 0
słyszalny 0
widoczny 5
niemożliwy 0
bezpieczny 5
niebezpieczny 5
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 26
latający 26
pracujący 26
interesujący 26
męczący 26
niepalący 26
wierzący 26
tonący 26
płaczący 26
zamknięty 62
otwarty 62
smażony 83
zepsuty 62
listonosz 31
śrubokręt 273
korkociąg 13
gwiazdozbiór 75
językoznawca 44
krwiodawca 44
Wielkanoc 68
wszechświat 859
popołudnie 64
przedpołudnie 64
przedwojenny 0
powojenny 0
przedszkole 266
przedpokój 371
przedmieście 23
podziemie 64
podręcznik 18
zagranica 25
zagraniczny 0
Pomorze 99
współpraca 25
współlokator 32
pradziadek 65
prawnuk 163
arcydzieło 309
nadwaga 49
nadgodziny 81
przeciwbólowy 0
mianownik 18
dopełniacz 54
celownik 18
biernik 18
narzędnik 18
miejscownik 18
wołacz 54
rzeczownik 18
czasownik 18
przymiotnik 18
przysłówek 22
zaimek 22
podmiot 9
przedmiot 9
taki 12
niektóry 217
nijaki 12
wszelki 12
wszechstronny 5
wszechmogący 26
powszechny 5
powszedni 233
jakość 8
ilość 8
bylejakość 8
nicość 8
tożsamość 8
nikczemny 5
podstawówka 3
komórka 3
ciężarówka 3
mikrofalówka 3
pocztówka 3
żarówka 3
drożdżówka 3
kablówka 3
siatkówka 3
koszykówka 3
pomidorówka 3
osiemnastka 3
parapetówka 3
śpioch 80
leniuch 80
łasuch 860
maluch 249
kłamczuch 80
pieszczoch 80
grubas 61
brudas 61
mądrala 1
gaduła 121
cwaniak 17
dzieciak 861
biedak 17
nudziarz 31
szczęściarz 31
pechowiec 114
prośba 862
groźba 863
służba 6
liczba 6
wróżba 6
rzeźba 6
modlitwa 6
bitwa 864
gonitwa 6
ratunek 21
kierunek 21
szacunek 21
pakunek 21
podarunek 21
poczęstunek 21
opatrunek 21
wołowina 6
wieprzowina 6
cielęcina 6
baranina 6
jagnięcina 6
dziczyzna 112
angielszczyzna 112
ojczyzna 112
drożyzna 112
starzyzna 112
bielizna 112
równina 6
nizina 6
kocię 105
kociak 70
szczeniak 70
kurczę 105
kurczak 70
kaczątko 52
lwiątko 52
słoniątko 52
niedźwiadek 133
pisklę 105
zwierzę 105
niemowlę 105
psi 46
koci 46
ptasi 46
wilczy 26
lwi 46
krowi 46
kozi 46
kurzy 26
rybi 46
lisi 46
koński 12
żółwi 46
boży 26
żartować 285
nocować 37
planować 11
kopiować 11
telefonować 37
parkować 37
głodować 196
skanować 11
lajkować 269
królować 196
panować 37
całować 11
żałować 97
darować 67
realizować 11
krzyknąć 155
kichnąć 92
mrugnąć 92
machnąć 92
kliknąć 92
kopnąć 108
stuknąć 108
ziewnąć 92
dmuchnąć 92
szepnąć 155
dotknąć 108
trzasnąć 276
zerknąć 92
błysnąć 271
bywać 36
miewać 34
jadać 132
sypiać 36
pijać 865
czytywać 231
widywać 123
chadzać 34
siadywać 231
wieszać 7
powiesić 95
sadzać 866
poić 867
topić 139
gasić 175
mrozić 868
uśpić 42
gubić 139
dorosły 396
zmarły 53
przyszły 53
zeszły 53
były 53
dojrzały 142
zgniły 53
zardzewiały 53
ocalały 53
trwały 142
upadły 53
doskonały 142
dwuletni 46
pięcioletni 46
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 145
dwukropek 22
półwysep 869
południe 64
północ 68
stulecie 64
tysiąclecie 64
stokrotka 3
stonoga 180
golibroda 412
dusigrosz 31
wiercipięta 19
włóczykij 88
obieżyświat 229
pędziwiatr 118
pasikonik 70
zawalidroga 180
czyścibut 38
mąciwoda 93
`,
verbs: `
mieszkać imps=mieszkano
pytać pp=pytany pa=pytający ap=pytając
czekać pp=czekany pa=czekający
słuchać pp=słuchany
znać vn=znanie pp=znany ap=znając
mieć vn=mienie pp=miany pa=mający ap=mając
grać pp=grany pa=grający ap=grając
kochać vn=kochanie pp=kochany pa=kochający ap=kochając
wracać vn=wracanie pa=wracający ap=wracając imps=wracano
latać vn=latanie ap=latając
biegać vn=bieganie pa=biegający ap=biegając
pływać pa=pływający ap=pływając
śpiewać vn=śpiewanie pp=śpiewany
oglądać vn=oglądanie pp=oglądany pa=oglądający
odpoczywać vn=odpoczywanie pa=odpoczywający ap=odpoczywając
zamykać vn=zamykanie pp=zamykany pa=zamykający ap=zamykając
otwierać vn=otwieranie pp=otwierany pa=otwierający ap=otwierając
zaczynać vn=zaczynanie pa=zaczynający ap=zaczynając imps=zaczynano
pomagać vn=pomaganie pa=pomagający ap=pomagając imps=pomagano
dać vn=danie pp=dany
umieć pa=umiejący ap=umiejąc imps=umiano
rozumieć vn=rozumienie pp=rozumiany pa=rozumiejący ap=rozumiejąc
jeść pp=jedzony
wiedzieć vn=wiedzenie pa=wiedzący ap=wiedząc imps=wiedziano
powiedzieć vn=powiedzenie pp=powiedziany
pracować vn=pracowanie imps=pracowano
kupować vn=kupowanie pp=kupowany ap=kupując
studiować vn=studiowanie pp=studiowany pa=studiujący ap=studiując
dziękować vn=dziękowanie pa=dziękujący ap=dziękując imps=dziękowano
gotować pa=gotujący ap=gotując
budować vn=budowanie pa=budujący ap=budując
podróżować vn=podróżowanie pa=podróżujący ap=podróżując imps=podróżowano
potrzebować vn=potrzebowanie pa=potrzebujący ap=potrzebując imps=potrzebowano
interesować vn=interesowanie pa=interesujący ap=interesując imps=interesowano
denerwować vn=denerwowanie pa=denerwujący ap=denerwując
rysować vn=rysowanie pp=rysowany pa=rysujący ap=rysując
pokazywać vn=pokazywanie pp=pokazywany pa=pokazujący ap=pokazując
dawać vn=dawanie pp=dawany pa=dający ap=dając
wstawać vn=wstawanie pa=wstający ap=wstając
sprzedawać vn=sprzedawanie pp=sprzedawany pa=sprzedający ap=sprzedając
dostawać vn=dostawanie pa=dostający ap=dostając
mówić vn=mówienie pp=mówiony
robić vn=robienie pp=robiony pa=robiący
lubić vn=lubienie pp=lubiany pa=lubiący ap=lubiąc
myśleć vn=myślenie pa=myślący ap=myśląc imps=myślano
widzieć vn=widzenie pp=widziany pa=widzący ap=widząc
słyszeć vn=słyszenie pp=słyszany pa=słyszący ap=słysząc
uczyć vn=uczenie pp=uczony pa=uczący ap=ucząc
tańczyć vn=tańczenie pp=tańczony pa=tańczący ap=tańcząc
leżeć vn=leżenie pa=leżący ap=leżąc
chodzić vn=chodzenie ap=chodząc imps=chodzono
jeździć vn=jeżdżenie pa=jeżdżący ap=jeżdżąc imps=jeżdżono
płacić vn=płacenie pp=płacony pa=płacący ap=płacąc
prosić vn=proszenie pp=proszony pa=proszący ap=prosząc
nosić vn=noszenie pp=noszony pa=noszący ap=nosząc
wozić vn=wożenie pp=wożony pa=wożący ap=wożąc
siedzieć vn=siedzenie pa=siedzący ap=siedząc
stać vn=stanie pa=stojący ap=stojąc imps=stano
stać_się imps=stano
stawać_się pa=stający ap=stając
bać_się vn=banie pa=bojący ap=bojąc imps=bano
spać vn=spanie pa=śpiący ap=śpiąc imps=spano
dzwonić vn=dzwonienie pa=dzwoniący ap=dzwoniąc imps=dzwoniono
lecieć vn=lecenie pa=lecący ap=lecąc
musieć ap=musząc imps=musiano
woleć ap=woląc
wrócić vn=wrócenie imps=wrócono
kupić vn=kupienie
zobaczyć vn=zobaczenie pp=zobaczony
otworzyć vn=otwarcie
położyć vn=położenie pp=położony
brać vn=branie pp=brany pa=biorący ap=biorąc
wziąć vn=wzięcie pp=wzięty
jechać vn=jechanie
pić pp=pity
móc pa=mogący ap=mogąc
chcieć vn=chcenie pp=chciany pa=chcący ap=chcąc
nieść vn=niesienie pp=niesiony pa=niosący ap=niosąc
wieźć vn=wiezienie pp=wieziony pa=wiozący ap=wioząc
żyć pa=żyjący ap=żyjąc imps=żyto
myć pp=myty pa=myjący ap=myjąc
kryć vn=krycie pp=kryty pa=kryjący ap=kryjąc
bić vn=bicie pp=bity pa=bijący ap=bijąc
płynąć vn=płynięcie pa=płynący ap=płynąc
biec vn=biegnięcie pa=biegnący ap=biegnąc
ciągnąć vn=ciągnięcie pp=ciągnięty pa=ciągnący ap=ciągnąc
kłaść vn=kładzenie pp=kładziony pa=kładący ap=kładąc
słać vn=słanie pp=słany ap=śląc
zacząć vn=zaczęcie pp=zaczęty
zamknąć vn=zamknięcie
wstać vn=wstanie
zostać vn=zostanie
dostać vn=dostanie pp=dostany
być vn=bycie pa=będący ap=będąc
zrobić vn=zrobienie
zjeść pp=zjedzony
zapłacić vn=zapłacenie pp=zapłacony
zapytać pp=zapytany
zbudować vn=zbudowanie
nauczyć vn=nauczenie pp=nauczony
zrozumieć vn=zrozumienie pp=zrozumiany
podziękować vn=podziękowanie imps=podziękowano
zagrać pp=zagrany
polubić vn=polubienie pp=polubiony
umówić vn=umówienie pp=umówiony
pomyśleć vn=pomyślenie pp=pomyślany
usłyszeć vn=usłyszenie pp=usłyszany
zadzwonić vn=zadzwonienie imps=zadzwoniono
zaśpiewać vn=zaśpiewanie pp=zaśpiewany
zatańczyć vn=zatańczenie
pojechać vn=pojechanie
pójść vn=pójście
poprosić vn=poproszenie pp=poproszony
pokazać vn=pokazanie pp=pokazany
sprzedać vn=sprzedanie pp=sprzedany
wieść vn=wiedzenie pp=wiedziony pa=wiodący ap=wiodąc
dowodzić pp=dowodzony
przewodzić pp=przewodzony
stanąć vn=stanięcie
łożyć vn=łożenie
pisywać ap=pisując
mawiać imps=mawiano
powiadać imps=powiadano
myślić vn=myślenie pa=myślący ap=myśląc
prowadzić vn=prowadzenie pp=prowadzony pa=prowadzący ap=prowadząc
patrzeć vn=patrzenie pa=patrzący ap=patrząc
rozmawiać vn=rozmawianie pa=rozmawiający ap=rozmawiając imps=rozmawiano
płakać vn=płakanie pa=płaczący ap=płacząc
gadać vn=gadanie pp=gadany pa=gadający ap=gadając
chorować vn=chorowanie pa=chorujący ap=chorując
wyjść vn=wyjście
wejść vn=wejście
przyjść vn=przyjście
odejść vn=odejście
dojść vn=dojście
przejść vn=przejście
zejść vn=zejście
podejść vn=podejście
nadejść vn=nadejście
obejść vn=obejście
najść vn=najście
wzejść vn=wzejście
rozejść vn=rozejście
ujść vn=ujście
zajść vn=zajście
przestać vn=przestanie imps=przestano
powstać vn=powstanie
zastać vn=zastanie pp=zastany
przystać vn=przystanie
rozstać vn=rozstanie
ustać vn=ustanie
nastać vn=nastanie
obchodzić vn=obchodzenie pp=obchodzony ap=obchodząc
uchodzić vn=uchodzenie ap=uchodząc
udawać vn=udawanie pp=udawany pa=udający ap=udając
wykładać vn=wykładanie pp=wykładany pa=wykładający ap=wykładając
rozjechać vn=rozjechanie pp=rozjechany
wyprowadzić vn=wyprowadzenie pp=wyprowadzony
przeprowadzić vn=przeprowadzenie pp=przeprowadzony
padać imps=padano
kazać imps=kazano
wychodzić vn=wychodzenie ap=wychodząc imps=wychodzono
wchodzić vn=wchodzenie ap=wchodząc imps=wchodzono
przychodzić vn=przychodzenie ap=przychodząc
odchodzić vn=odchodzenie ap=odchodząc
dochodzić vn=dochodzenie pp=dochodzony ap=dochodząc
przechodzić vn=przechodzenie ap=przechodząc imps=przechodzono
schodzić vn=schodzenie ap=schodząc
podchodzić vn=podchodzenie ap=podchodząc imps=podchodzono
zachodzić vn=zachodzenie ap=zachodząc
wschodzić vn=wschodzenie
rozchodzić vn=rozchodzenie ap=rozchodząc
nachodzić vn=nachodzenie ap=nachodząc
pochodzić vn=pochodzenie ap=pochodząc
wyjechać vn=wyjechanie
wyjeżdżać vn=wyjeżdżanie pa=wyjeżdżający ap=wyjeżdżając imps=wyjeżdżano
przyjechać vn=przyjechanie
przyjeżdżać vn=przyjeżdżanie pa=przyjeżdżający ap=przyjeżdżając
odjechać vn=odjechanie
odjeżdżać pa=odjeżdżający ap=odjeżdżając
dojechać vn=dojechanie
dojeżdżać vn=dojeżdżanie pa=dojeżdżający ap=dojeżdżając
przejechać vn=przejechanie pp=przejechany
przejeżdżać vn=przejeżdżanie pa=przejeżdżający ap=przejeżdżając
zjechać vn=zjechanie pp=zjechany
zjeżdżać vn=zjeżdżanie pa=zjeżdżający ap=zjeżdżając
wjechać vn=wjechanie
wjeżdżać vn=wjeżdżanie pa=wjeżdżający ap=wjeżdżając
objechać vn=objechanie
objeżdżać ap=objeżdżając
podjeżdżać pa=podjeżdżający ap=podjeżdżając
najechać vn=najechanie pp=najechany
najeżdżać pa=najeżdżający ap=najeżdżając
zajechać pp=zajechany
rozjeżdżać vn=rozjeżdżanie ap=rozjeżdżając
nadjeżdżać pa=nadjeżdżający
przynieść vn=przyniesienie pp=przyniesiony
przynosić vn=przynoszenie pp=przynoszony pa=przynoszący ap=przynosząc
wynieść vn=wyniesienie pp=wyniesiony
wynosić vn=wynoszenie pp=wynoszony pa=wynoszący ap=wynosząc
wnieść vn=wniesienie pp=wniesiony
wnosić vn=wnoszenie pp=wnoszony pa=wnoszący ap=wnosząc
odnieść vn=odniesienie pp=odniesiony
odnosić vn=odnoszenie pp=odnoszony pa=odnoszący ap=odnosząc
przenieść vn=przeniesienie pp=przeniesiony
przenosić vn=przenoszenie pp=przenoszony pa=przenoszący ap=przenosząc
podnieść vn=podniesienie pp=podniesiony
podnosić vn=podnoszenie pp=podnoszony pa=podnoszący ap=podnosząc
znieść vn=zniesienie pp=zniesiony
znosić vn=znoszenie pp=znoszony pa=znoszący ap=znosząc
donieść vn=doniesienie imps=doniesiono
donosić vn=donoszenie pp=donoszony pa=donoszący ap=donosząc
roznosić vn=roznoszenie pp=roznoszony pa=roznoszący ap=roznosząc
zanieść vn=zaniesienie pp=zaniesiony
zanosić vn=zanoszenie pp=zanoszony ap=zanosząc
ponieść vn=poniesienie pp=poniesiony
ponosić vn=ponoszenie pp=ponoszony pa=ponoszący ap=ponosząc
unieść vn=uniesienie pp=uniesiony
unosić vn=unoszenie pp=unoszony pa=unoszący ap=unosząc
nanieść vn=naniesienie pp=naniesiony
nanosić vn=nanoszenie pp=nanoszony ap=nanosząc
wznieść vn=wzniesienie pp=wzniesiony
wznosić vn=wznoszenie pp=wznoszony pa=wznoszący ap=wznosząc
zapisywać vn=zapisywanie pp=zapisywany pa=zapisujący ap=zapisując
wypisywać vn=wypisywanie pp=wypisywany pa=wypisujący ap=wypisując
przepisywać vn=przepisywanie pp=przepisywany pa=przepisujący ap=przepisując
opisywać vn=opisywanie pp=opisywany pa=opisujący ap=opisując
podpisywać vn=podpisywanie pp=podpisywany pa=podpisujący ap=podpisując
dopisywać vn=dopisywanie pp=dopisywany ap=dopisując
odpisywać vn=odpisywanie
wpisywać vn=wpisywanie pp=wpisywany pa=wpisujący ap=wpisując
spisywać vn=spisywanie pp=spisywany pa=spisujący ap=spisując
nadpisywać vn=nadpisywanie
przypisywać vn=przypisywanie pp=przypisywany pa=przypisujący ap=przypisując
popisywać vn=popisywanie ap=popisując
rozpisywać vn=rozpisywanie pp=rozpisywany ap=rozpisując
oddać vn=oddanie pp=oddany
oddawać vn=oddawanie pp=oddawany pa=oddający ap=oddając
podać vn=podanie pp=podany
podawać vn=podawanie pp=podawany pa=podający ap=podając
dodać vn=dodanie pp=dodany
dodawać vn=dodawanie pp=dodawany pa=dodający ap=dodając
wydać vn=wydanie pp=wydany
wydawać vn=wydawanie pp=wydawany pa=wydający ap=wydając
zdać vn=zdanie pp=zdany
zdawać vn=zdawanie pp=zdawany pa=zdający ap=zdając
zadać vn=zadanie pp=zadany
zadawać vn=zadawanie pp=zadawany pa=zadający ap=zadając
rozdać vn=rozdanie pp=rozdany
rozdawać vn=rozdawanie pp=rozdawany pa=rozdający ap=rozdając
nadać vn=nadanie pp=nadany
nadawać vn=nadawanie pp=nadawany pa=nadający ap=nadając
poddać vn=poddanie pp=poddany
poddawać vn=poddawanie pp=poddawany pa=poddający ap=poddając
udać vn=udanie pp=udany
wdać vn=wdanie
wdawać vn=wdawanie ap=wdając
przydać pp=przydany
przydawać ap=przydając
włożyć vn=włożenie pp=włożony
wkładać vn=wkładanie pp=wkładany ap=wkładając
wyłożyć vn=wyłożenie pp=wyłożony
przełożyć vn=przełożenie pp=przełożony
przekładać vn=przekładanie pp=przekładany pa=przekładający ap=przekładając
odłożyć vn=odłożenie pp=odłożony
odkładać vn=odkładanie pp=odkładany pa=odkładający ap=odkładając
złożyć vn=złożenie pp=złożony
składać vn=składanie pp=składany pa=składający ap=składając
założyć vn=założenie pp=założony
zakładać vn=zakładanie pp=zakładany pa=zakładający ap=zakładając
dołożyć vn=dołożenie pp=dołożony
dokładać vn=dokładanie pp=dokładany ap=dokładając
rozłożyć vn=rozłożenie pp=rozłożony
rozkładać vn=rozkładanie pp=rozkładany pa=rozkładający ap=rozkładając
ułożyć vn=ułożenie pp=ułożony
układać vn=układanie pp=układany pa=układający ap=układając
nałożyć vn=nałożenie pp=nałożony
nakładać vn=nakładanie pp=nakładany pa=nakładający ap=nakładając
przyłożyć vn=przyłożenie pp=przyłożony
przykładać vn=przykładanie pp=przykładany ap=przykładając
podłożyć vn=podłożenie pp=podłożony
podkładać vn=podkładanie pp=podkładany pa=podkładający ap=podkładając
obłożyć vn=obłożenie pp=obłożony
odpowiedzieć vn=odpowiedzenie imps=odpowiedziano
odpowiadać vn=odpowiadanie pa=odpowiadający ap=odpowiadając imps=odpowiadano
opowiedzieć vn=opowiedzenie pp=opowiedziany
opowiadać vn=opowiadanie pp=opowiadany pa=opowiadający ap=opowiadając
zapowiedzieć pp=zapowiedziany
zapowiadać vn=zapowiadanie pp=zapowiadany pa=zapowiadający ap=zapowiadając
wypowiedzieć vn=wypowiedzenie pp=wypowiedziany
wypowiadać vn=wypowiadanie pp=wypowiadany pa=wypowiadający ap=wypowiadając
przepowiedzieć pp=przepowiedziany
przepowiadać vn=przepowiadanie pp=przepowiadany pa=przepowiadający ap=przepowiadając
zamówić vn=zamówienie pp=zamówiony
zamawiać vn=zamawianie pp=zamawiany pa=zamawiający ap=zamawiając
umawiać vn=umawianie pa=umawiający ap=umawiając
odmówić vn=odmówienie pp=odmówiony
odmawiać vn=odmawianie pp=odmawiany pa=odmawiający ap=odmawiając
namówić vn=namówienie pp=namówiony
namawiać vn=namawianie pp=namawiany pa=namawiający ap=namawiając
wymówić vn=wymówienie pp=wymówiony
wymawiać vn=wymawianie pp=wymawiany ap=wymawiając
omówić vn=omówienie pp=omówiony
omawiać vn=omawianie pp=omawiany pa=omawiający ap=omawiając
wmówić vn=wmówienie imps=wmówiono
wmawiać vn=wmawianie ap=wmawiając imps=wmawiano
przemówić vn=przemówienie
przemawiać vn=przemawianie pa=przemawiający ap=przemawiając
zmówić vn=zmówienie
pomówić vn=pomówienie pp=pomówiony
zabrać vn=zabranie pp=zabrany
zabierać vn=zabieranie pp=zabierany pa=zabierający ap=zabierając
wybrać vn=wybranie pp=wybrany
wybierać vn=wybieranie pp=wybierany pa=wybierający ap=wybierając
zebrać vn=zebranie pp=zebrany
zbierać vn=zbieranie pp=zbierany pa=zbierający ap=zbierając
odebrać vn=odebranie pp=odebrany
odbierać vn=odbieranie pp=odbierany pa=odbierający ap=odbierając
przebrać vn=przebranie pp=przebrany
przebierać vn=przebieranie pa=przebierający ap=przebierając
ubrać vn=ubranie pp=ubrany
ubierać vn=ubieranie pp=ubierany pa=ubierający ap=ubierając
rozebrać vn=rozebranie pp=rozebrany
rozbierać vn=rozbieranie pp=rozbierany ap=rozbierając
dobrać vn=dobranie pp=dobrany
dobierać vn=dobieranie pp=dobierany ap=dobierając
pobrać vn=pobranie pp=pobrany
pobierać vn=pobieranie pp=pobierany pa=pobierający ap=pobierając
nabrać vn=nabranie pp=nabrany
nabierać vn=nabieranie pa=nabierający ap=nabierając
przybrać vn=przybranie pp=przybrany
przybierać vn=przybieranie pa=przybierający ap=przybierając
podbierać vn=podbieranie
obrać vn=obranie pp=obrany
obierać vn=obieranie pp=obierany ap=obierając
wezbrać vn=wezbranie pp=wezbrany
wzbierać pa=wzbierający
powstawać vn=powstawanie pa=powstający ap=powstając
ukryć vn=ukrycie pp=ukryty
ukrywać pp=ukrywany
odkryć vn=odkrycie pp=odkryty
odkrywać pp=odkrywany
zakryć vn=zakrycie pp=zakryty
zakrywać pp=zakrywany
przykryć vn=przykrycie pp=przykryty
przykrywać pp=przykrywany
nakryć vn=nakrycie pp=nakryty
wykryć vn=wykrycie pp=wykryty
wykrywać pp=wykrywany
pokryć vn=pokrycie pp=pokryty
pokrywać pp=pokrywany
skryć vn=skrycie pp=skryty
skrywać pp=skrywany
okryć vn=okrycie pp=okryty
popić pp=popity
upić pp=upity
przeżyć pp=przeżyty
przeżywać pp=przeżywany
użyć pp=użyty
używać pp=używany
zażyć pp=zażyty
zażywać pp=zażywany
zżyć pp=zżyty
zabić vn=zabicie pp=zabity
zabijać pp=zabijany
pobić vn=pobicie pp=pobity
wybić vn=wybicie pp=wybity
wybijać pp=wybijany
rozbić vn=rozbicie pp=rozbity
rozbijać pp=rozbijany
odbić vn=odbicie pp=odbity
odbijać pp=odbijany
przebić vn=przebicie pp=przebity
przebijać pp=przebijany
ubić vn=ubicie pp=ubity
ubijać pp=ubijany
zbić vn=zbicie pp=zbity
dobić vn=dobicie pp=dobity
dobijać imps=dobijano
wbić vn=wbicie pp=wbity
wbijać pp=wbijany
przybić vn=przybicie pp=przybity
przybijać pp=przybijany
podbić vn=podbicie pp=podbity
podbijać pp=podbijany
obić vn=obicie pp=obity
nabić vn=nabicie pp=nabity
nabijać pp=nabijany
wzbić vn=wzbicie
wprowadzić vn=wprowadzenie pp=wprowadzony
wprowadzać pp=wprowadzany
wyprowadzać pp=wyprowadzany
przeprowadzać pp=przeprowadzany
doprowadzić vn=doprowadzenie pp=doprowadzony
doprowadzać pp=doprowadzany
odprowadzić vn=odprowadzenie pp=odprowadzony
odprowadzać pp=odprowadzany
zaprowadzić vn=zaprowadzenie pp=zaprowadzony
sprowadzić vn=sprowadzenie pp=sprowadzony
sprowadzać pp=sprowadzany
przyprowadzić vn=przyprowadzenie pp=przyprowadzony
poprowadzić vn=poprowadzenie pp=poprowadzony
rozprowadzić vn=rozprowadzenie pp=rozprowadzony
rozprowadzać pp=rozprowadzany
naprowadzić vn=naprowadzenie
naprowadzać pp=naprowadzany
oprowadzić vn=oprowadzenie pp=oprowadzony
uprowadzić vn=uprowadzenie pp=uprowadzony
rozwieść pp=rozwiedziony
zawieść vn=zawiedzenie pp=zawiedziony
zmyślić vn=zmyślenie pp=zmyślony
rozmyślić vn=rozmyślenie
obmyślić vn=obmyślenie pp=obmyślony
obmyślać pp=obmyślany
wymyślić vn=wymyślenie pp=wymyślony
wymyślać pp=wymyślany
przemyśleć vn=przemyślenie pp=przemyślany
zamyślić vn=zamyślenie pp=zamyślony
wysłać vn=wysłanie pp=wysłany
wysyłać pp=wysyłany
przysłać vn=przysłanie pp=przysłany
przysyłać pp=przysyłany
przesłać vn=przesłanie pp=przesłany
przesyłać pp=przesyłany
odesłać vn=odesłanie pp=odesłany
odsyłać pp=odsyłany
rozesłać vn=rozesłanie pp=rozesłany
rozsyłać pp=rozsyłany
zesłać vn=zesłanie pp=zesłany
zsyłać pp=zsyłany
posłać vn=posłanie pp=posłany
posyłać imps=posyłano
podesłać vn=podesłanie pp=podesłany
nadesłać vn=nadesłanie pp=nadesłany
nadsyłać pp=nadsyłany
spłynąć vn=spłynięcie
spływać pa=spływający ap=spływając
popłynąć vn=popłynięcie
rozpłynąć vn=rozpłynięcie
rozpływać pa=rozpływający
podpływać ap=podpływając
opłynąć vn=opłynięcie
opływać pa=opływający ap=opływając
napływać pa=napływający
wpłynąć vn=wpłynięcie
wpływać pa=wpływający ap=wpływając
wypłynąć vn=wypłynięcie
wypływać pa=wypływający ap=wypływając
przepłynąć vn=przepłynięcie
przepływać pa=przepływający ap=przepływając
odpłynąć vn=odpłynięcie
odpływać pa=odpływający ap=odpływając
dopłynąć vn=dopłynięcie
dopływać pa=dopływający ap=dopływając
przypłynąć vn=przypłynięcie
przypływać pa=przypływający
upłynąć vn=upłynięcie
upływać pa=upływający
wyciągnąć vn=wyciągnięcie pp=wyciągnięty
wyciągać pp=wyciągany
przeciągnąć vn=przeciągnięcie pp=przeciągnięty
przeciągać pp=przeciągany
zaciągnąć vn=zaciągnięcie pp=zaciągnięty
zaciągać pp=zaciągany
pociągnąć vn=pociągnięcie pp=pociągnięty
rozciągnąć vn=rozciągnięcie pp=rozciągnięty
rozciągać pp=rozciągany
wciągnąć vn=wciągnięcie pp=wciągnięty
wciągać pp=wciągany
przyciągnąć vn=przyciągnięcie pp=przyciągnięty
przyciągać pp=przyciągany
odciągnąć vn=odciągnięcie pp=odciągnięty
ściągnąć vn=ściągnięcie pp=ściągnięty
ściągać pp=ściągany
podciągnąć vn=podciągnięcie pp=podciągnięty
naciągnąć vn=naciągnięcie pp=naciągnięty
naciągać pp=naciągany
odczytywać pp=odczytywany
wyczytywać pp=wyczytywany
wczytywać pp=wczytywany
zarobić vn=zarobienie pp=zarobiony
przerobić vn=przerobienie pp=przerobiony
przerabiać pp=przerabiany
dorobić vn=dorobienie pp=dorobiony
odrobić vn=odrobienie pp=odrobiony
narobić vn=narobienie
wyrobić vn=wyrobienie pp=wyrobiony
wyrabiać pp=wyrabiany
wrobić vn=wrobienie pp=wrobiony
wrabiać pp=wrabiany
podrobić vn=podrobienie pp=podrobiony
podrabiać pp=podrabiany
nadrobić vn=nadrobienie
obrobić vn=obrobienie pp=obrobiony
obrabiać pp=obrabiany
porobić pp=porobiony
obejrzeć vn=obejrzenie pp=obejrzany
wyglądać vn=wyglądanie pa=wyglądający ap=wyglądając
przeglądać vn=przeglądanie pp=przeglądany pa=przeglądający ap=przeglądając
przejrzeć vn=przejrzenie pp=przejrzany
zaglądać vn=zaglądanie pa=zaglądający ap=zaglądając
zajrzeć vn=zajrzenie
rozglądać vn=rozglądanie ap=rozglądając
rozejrzeć vn=rozejrzenie
przyglądać vn=przyglądanie pa=przyglądający ap=przyglądając
przyjrzeć vn=przyjrzenie
doglądać vn=doglądanie ap=doglądając
podglądać vn=podglądanie pp=podglądany pa=podglądający ap=podglądając
podejrzeć vn=podejrzenie pp=podejrzany
wykupić vn=wykupienie
wykupywać pp=wykupywany
odkupić vn=odkupienie
dokupić vn=dokupienie
przekupić vn=przekupienie
zakupić vn=zakupienie
wyuczyć vn=wyuczenie pp=wyuczony
przyuczyć vn=przyuczenie pp=przyuczony
pouczyć vn=pouczenie pp=pouczony
pouczać pp=pouczany
zmyć pp=zmyty
wymyć pp=wymyty
wymywać pp=wymywany
rozmyć pp=rozmyty
podmyć pp=podmyty
obmyć pp=obmyty
najeść pp=najedzony
wyspać vn=wyspanie pp=wyspany
zakochać vn=zakochanie pp=zakochany
zasiedzieć vn=zasiedzenie
wsiadać pa=wsiadający
wysiadać pa=wysiadający
przesiadać pa=przesiadający
dosiadać pp=dosiadany pa=dosiadający
zasiadać pa=zasiadający
posiadać pp=posiadany pa=posiadający
posiedzieć vn=posiedzenie
wsadzać imps=wsadzano
wysadzać pp=wysadzany
osadzać pp=osadzany
obsadzać pp=obsadzany
zostawiać pp=zostawiany
wystąpić imps=wystąpiono
przystąpić imps=przystąpiono
przystępować imps=przystępowano
zastąpić pp=zastąpiony
zastępować pp=zastępowany
postąpić imps=postąpiono
postępować imps=postępowano
odstąpić pp=odstąpiony
wybiegać vn=wybieganie pa=wybiegający ap=wybiegając
wbiec vn=wbiegnięcie
wbiegać vn=wbieganie pa=wbiegający ap=wbiegając
dobiec vn=dobiegnięcie
dobiegać pa=dobiegający ap=dobiegając
przebiec vn=przebiegnięcie pp=przebiegnięty
przebiegać pa=przebiegający ap=przebiegając
zbiec vn=zbiegnięcie
zbiegać vn=zbieganie pa=zbiegający ap=zbiegając
odbiegać vn=odbieganie pa=odbiegający ap=odbiegając
obiegać pa=obiegający
nadbiegać pa=nadbiegający
ubiegać vn=ubieganie pa=ubiegający ap=ubiegając
zabiegać vn=zabieganie pa=zabiegający ap=zabiegając imps=zabiegano
napaść pp=napadnięty
napadać pp=napadany
zapaść pp=zapadnięty
opaść pp=opadnięty
powrócić vn=powrócenie imps=powrócono
powracać vn=powracanie pa=powracający ap=powracając
zwrócić vn=zwrócenie pp=zwrócony
zwracać vn=zwracanie pp=zwracany pa=zwracający ap=zwracając
przywrócić vn=przywrócenie pp=przywrócony
przywracać vn=przywracanie pp=przywracany pa=przywracający ap=przywracając
odwrócić vn=odwrócenie pp=odwrócony
odwracać vn=odwracanie pp=odwracany pa=odwracający ap=odwracając
przewrócić vn=przewrócenie pp=przewrócony
przewracać vn=przewracanie pa=przewracający ap=przewracając
wywrócić vn=wywrócenie pp=wywrócony
wywracać vn=wywracanie ap=wywracając
zawrócić vn=zawrócenie pp=zawrócony
zawracać vn=zawracanie pp=zawracany ap=zawracając
nawrócić vn=nawrócenie pp=nawrócony
nawracać vn=nawracanie pa=nawracający ap=nawracając
obracać pp=obracany
nalewać pp=nalewany
wylewać pp=wylewany
wlewać imps=wlewano
zalewać pp=zalewany
przelewać pp=przelewany
rozlewać pp=rozlewany
oblewać pp=oblewany
podlewać pp=podlewany
odlewać pp=odlewany
polewać pp=polewany
zatrzymywać pp=zatrzymywany
otrzymywać pp=otrzymywany
utrzymywać pp=utrzymywany
dotrzymywać pp=dotrzymywany
przytrzymywać pp=przytrzymywany
podtrzymywać pp=podtrzymywany
wstrzymywać pp=wstrzymywany
powstrzymywać pp=powstrzymywany
przetrzymywać pp=przetrzymywany
zajmować pp=zajmowany
przyjmować pp=przyjmowany
wyjmować pp=wyjmowany
zdejmować pp=zdejmowany
podejmować pp=podejmowany
odejmować pp=odejmowany
obejmować pp=obejmowany
pojmować pp=pojmowany
przejmować pp=przejmowany
ujmować pp=ujmowany
wynajmować pp=wynajmowany
wskazać pp=wskazany
wskazywać pp=wskazywany
okazać pp=okazany
okazywać pp=okazywany
wykazać pp=wykazany
wykazywać pp=wykazywany
przekazać pp=przekazany
przekazywać pp=przekazywany
zakazać pp=zakazany
zakazywać pp=zakazywany
nakazać pp=nakazany
nakazywać imps=nakazywano
rozkazać imps=rozkazano
skazać pp=skazany
skazywać pp=skazywany
ukazać pp=ukazany
ukazywać pp=ukazywany
wycinać pp=wycinany
odcinać pp=odcinany
przecinać pp=przecinany
ścinać pp=ścinany
obcinać pp=obcinany
ucinać pp=ucinany
nacinać pp=nacinany
przycinać pp=przycinany
zawiązywać pp=zawiązywany
rozwiązywać pp=rozwiązywany
przywiązywać pp=przywiązywany
nawiązywać pp=nawiązywany
zobowiązywać ap=zobowiązując
włączać pp=włączany
wyłączać pp=wyłączany
przełączać pp=przełączany
dołączać pp=dołączany
załączać pp=załączany
odłączać pp=odłączany
podłączać pp=podłączany
rozłączać pp=rozłączany
oddzielać pp=oddzielany
wydzielać pp=wydzielany
rozdzielać pp=rozdzielany
przydzielać pp=przydzielany
udzielać pp=udzielany
zmieniać pp=zmieniany
zamieniać pp=zamieniany
wymieniać pp=wymieniany
odmieniać pp=odmieniany
rozważać pp=rozważany
poznać vn=poznanie pp=poznany
poznawać pp=poznawany
zapoznać vn=zapoznanie pp=zapoznany
rozpoznać vn=rozpoznanie pp=rozpoznany
rozpoznawać pp=rozpoznawany
uznać vn=uznanie pp=uznany
uznawać pp=uznawany
przyznać vn=przyznanie pp=przyznany
przyznawać pp=przyznawany
wyznać vn=wyznanie
wyznawać pp=wyznawany
zeznać vn=zeznanie
doznać vn=doznanie pp=doznany
doznawać pp=doznawany
oznaczać pp=oznaczany
zaznaczać pp=zaznaczany
wyznaczać pp=wyznaczany
przeznaczać pp=przeznaczany
odznaczać pp=odznaczany
zapominać pp=zapominany
przypominać pp=przypominany
wspominać pp=wspominany
wypominać imps=wypominano
zapamiętywać pp=zapamiętywany
poprawiać pp=poprawiany
naprawiać pp=naprawiany
sprawdzać pp=sprawdzany
wyprawiać pp=wyprawiany
przyprawiać pp=przyprawiany
odprawiać pp=odprawiany
oprawiać pp=oprawiany
wprawiać pp=wprawiany
odradzać pp=odradzany
wygrać pp=wygrany
wygrywać vn=wygrywanie pa=wygrywający ap=wygrywając
przegrać pp=przegrany
przegrywać vn=przegrywanie pa=przegrywający ap=przegrywając
nagrać pp=nagrany
nagrywać vn=nagrywanie pa=nagrywający ap=nagrywając
odegrać pp=odegrany
odgrywać vn=odgrywanie pa=odgrywający ap=odgrywając
rozegrać pp=rozegrany
rozgrywać vn=rozgrywanie pa=rozgrywający ap=rozgrywając
zgrać pp=zgrany
zgrywać vn=zgrywanie pa=zgrywający ap=zgrywając
ograć pp=ograny
ogrywać ap=ogrywając
dograć pp=dograny
dogrywać vn=dogrywanie
rozpoczynać pp=rozpoczynany
wszczynać pp=wszczynany
`,
alone: `
apelować bazować bać biec biegać bieleć boleć braknąć brzmieć buchać być błyskać chodzić chorować chrapać chudnąć ciec ciemnieć ciążyć czerwienieć
czołgać czuwać dbać delektować dobiec dobiegać dodzwonić dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolegać domagać domyślić dopomóc
dopłynąć dopływać dorastać dorównywać dotyczyć dowiadywać dowiedzieć dozwalać drzemać drżeć działać dziękować dzwonić dążyć eksplodować emigrować
funkcjonować gapić gasnąć ginąć gnić gospodarować graniczyć gratulować grozić grzmieć hałasować igrać imigrować imponować ingerować interweniować
istnieć iść jawić jechać jeździć kaszleć kazać kibicować kichać konkurować korespondować korzystać kpić kroczyć krzyczeć krążyć kursować kwitnąć
kłaniać latać lecieć leżeć lądować maleć marudzić marznąć mawiać mdleć miauczeć mieszkać migrować milczeć modlić mrugać musieć myśleć myślić móc
młodnieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najść nalegać należeć namyślać
namyślić napłynąć napływać narzekać nastawać nastać nastąpić następować natrafiać natrafić nawykać nawyknąć niknąć obawiać obejść ocaleć odbiec
odbiegać odchodzić oddychać oddziałać oddziaływać oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać
odpoczywać odpowiadać odpowiedzieć odpłynąć odpływać odzywać odżywać odżyć opiekować opustoszeć osiadać osiąść oszaleć ożywać ożyć pachnieć padać
panikować patrzeć patrzyć paść piszczeć piąć plunąć pluć pobiec pobiegać pobyć pochodzić poczekać podbiec podbiegać podchodzić podejść podjechać
podjeżdżać podlegać podobać podpadać podpłynąć podpływać podróżować podskakiwać podskoczyć podziękować podążać podążyć pogadać pogratulować pograć
pojawiać pojawić pojechać polecieć polegać polować pomachać pomagać pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować popłakać popłynąć
porozmawiać porozumiewać porozumieć posiedzieć poskutkować postarać postąpić postępować posługiwać posłużyć potknąć potrwać powiać powracać powrócić
powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić pracować promieniować przechodzić przeciekać
przeciwdziałać przeczyć przejść przemawiać przemówić przepadać przepaść przesiadać przesiąść przestać przeszkadzać przeszkodzić przewodniczyć przybiec
przybiegać przybywać przybyć przychodzić przydarzać przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przynależeć przypadać
przypatrywać przypatrzyć przypaść przypłynąć przypływać przyrastać przystanąć przystawać przystać przystąpić przystępować przysłuchiwać przysługiwać
przysłużyć przytrafiać przytrafić przytyć przywyknąć puchnąć pukać pustoszeć pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować
rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć rozejść rozglądać rozkazać rozkazywać rozmawiać rozpadać rozpływać rozstawać rozstać
rozumować rywalizować ryzykować schnąć schodzić schudnąć siadać siedzieć siwieć siąść sięgać sięgnąć skakać skoczyć skorzystać skutkować skłamać
spacerować spadać spać spaść spoczywać spocząć spodobać spoglądać spojrzeć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć
spływać stanąć starać starczać starczyć startować starzeć stawać stać strzykać stygnąć stąpać stąpić swędzieć szaleć szczekać szczękać szkodzić
szumieć służyć słynąć tkwić tonąć towarzyszyć troszczyć trudnić trwać tweetować twierdzić tyć tęsknić uchodzić uciec uciekać uczestniczyć ufać ujść
ukłonić ulec ulegać ulżyć umierać umieć umrzeć upadać upaść uporać upłynąć upływać usiąść usiłować usnąć ustawać ustać utknąć utonąć uwierzyć
uśmiechać walczyć wariować wbiec wbiegać wchodzić wejść wiać widnieć wierzyć wisieć wjechać wjeżdżać wkraczać wkroczyć wkupić wkupywać wojować woleć
wpadać wpłynąć wpływać wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować wstawać wstać wstąpić wstępować wybiec wybiegać wybuchać
wybuchnąć wychodzić wyciec wyciekać wydarzać wyemigrować wyjechać wyjść wylądować wymiotować wynikać wyniknąć wypadać wypaść wypłynąć wypływać
wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysypiać wzbierać wzejść wzrastać wzrosnąć wątpić
wędrować zaapelować zabiegać zaboleć zabraknąć zabrzmieć zachodzić zachorować zaczekać zadrżeć zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć
zagłosować zaimponować zaistnieć zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć zamiauczeć zaopiekować zapadać zapanować zapobiec
zapobiegać zaprzyjaźniać zapukać zardzewieć zareagować zaryzykować zasiadać zasiąść zasnąć zasypiać zaszczekać zaszkodzić zasługiwać zatelefonować
zatroszczyć zatweetować zaufać zawahać zaśmiać zażartować zbiec zbiegać zdołać zdrzemnąć zdzwonić zdążać zdążyć zejść zemdleć zemrzeć zerkać zezwalać
zezwolić zgadzać zgasnąć zginąć zgnić ziewać zjawiać zmaleć zmartwychwstać zmierzchać znikać zniknąć zostawać zostać zsiadać zwariować zżywać łazić
łysieć ściec ściekać śmiać śmierdzieć świecić żalić życzyć żyć
`,
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
aczkolwiek although, albeit (formal)
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agres|-ywn|-ie aggressively <agresywny ~ADV:o #|of …
aha aha, I see; oh yes
aktu|-aln|-ie currently, at present <aktualny ~ADV:o
akt|-ywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
anonim|-ow|-o anonymously <anonimowy ~ADV:o #anonymous person
apsik achoo!
art|-yst|-yczn|-ie artistically <artystyczny ~ADV:o
atrakc|-yjn|-ie attractively <atrakcyjny ~ADV:o
audio audio
autentyczn|-ie genuinely, really <autentyczny ~ADV:o
automat|-yczn|-ie automatically <automatyczny ~ADV:o #automatic machine
awar|-yjn|-ie in an emergency <awaryjny ~ADV:o
bad|-awcz|-o searchingly <badawczy ~ADV:o
bez-|kar|-n|-ie with impunity <bezkarny ~ADV:o
bez-|myśl|-n|-ie thoughtlessly <bezmyślny ~ADV:o
bez-|nadziej|-n|-ie hopelessly, awfully <beznadziejny ~ADV:o
bez-|piecz|-n|-ie safely, securely <bezpieczny ~ADV:o
bezpieczniej =com bezpiecznie
bezpośredniej =com bezpośrednio
bez-|po-|średni|-o directly, immediately <bezpośredni ~ADV:o #|(faded)|middle
bez-|płat|-n|-ie free of charge <bezpłatny ~ADV:o
bez-|sens|-own|-ie pointlessly, senselessly <bezsensowny ~ADV:o
bez-|względ|-n|-ie ruthlessly; absolutely <bezwzględny ~ADV:o
bieżąc|-o (na bieżąco) up to date, as things happen <bieżący ~ADV:o
biolog|-iczn|-ie biologically <biologiczny ~ADV:o
blad|-o pale; poorly <blady ~ADV:o
bliżej =com blisko
bodaj|-że if I’m not mistaken, probably #God grant
boleś|-n|-ie painfully <bolesny ~ADV:o
bo|-sk|-o divinely; (colloquially) gorgeously <boski ~ADV:o
bowiem for, because (formal)
brud|-n|-o (it’s) dirty <brudny ~ADV:o
brutaln|-ie brutally <brutalny ~ADV:o
brutto gross, before tax
brzydk|-o in an ugly way; badly <brzydki ~ADV:o
brąz|-ow|-o in brown; brown <brązowy ~ADV:o
byle as long as, if only; any old
bynajmniej not at all, by no means
błyskawicz|-n|-ie in a flash, instantly <błyskawiczny ~ADV:o
błęd|-n|-ie wrongly, incorrectly <błędny ~ADV:o
całk|-owic|-ie completely, entirely <całkowity ~ADV:o #|(adjective)
cel|-n|-ie accurately, on target <celny ~ADV:o #target
cel|-ow|-o on purpose, deliberately <celowy ~ADV:o
centr|-aln|-ie centrally <centralny ~ADV:o
charytatywn|-ie for charity <charytatywny ~ADV:o
chem|-iczn|-ie chemically <chemiczny ~ADV:o
chociażby even if; at least, for example <chociaż
choler|-n|-ie damn, bloody (as in bloody good) <cholerny ~ADV:o
chwil|-ow|-o for the moment, temporarily <chwilowy ~ADV:o
chętniej =com chętnie
chłodniej =com chłodno
chłod|-n|-o coolly; (it’s) chilly <chłodny ~ADV:o
cich|-utk|-o very quietly <cichutki ~ADV:o
ciekaw|-ie interestingly; with interest <ciekawy ~ADV:o
ciekawiej =com ciekawie
cienk|-o thinly <cienki ~ADV:o
cieplej =com ciepło
cierp|-liw|-ie patiently <cierpliwy ~ADV:o
ciszej =com cicho
ciężej =com ciężko
ciężk|-o hard; heavily; seriously (ill) <ciężki ~ADV:o
co|rocz|-n|-ie every year, annually <coroczny ~ADV:o #every|year
cud|-own|-ie wonderfully; miraculously <cudowny ~ADV:o
cyfr|-ow|-o digitally <cyfrowy ~ADV:o
czarn|-o in black; (na czarno) illegally <czarny ~ADV:o
czas|-ow|-o temporarily <czasowy ~ADV:o
czerwon|-o in red; red <czerwony ~ADV:o
czoł|-ow|-o head-on <czołowy ~ADV:o #front
czu|-l|-e tenderly, affectionately <czuły ~ADV:o
czu|-ł|-o affectionately <czuły ~ADV:o
czyn|-n|-ie actively <czynny ~ADV:o
czyt|-el|-n|-ie legibly, clearly <czytelny ~ADV:o
czy|-ż (emphatic) is it really so that …? <czy #whether
czyżby could it be that, really? <czy
częściej =com często
części|-ow|-o partly, partially <częściowy ~ADV:o
dalej =com daleko
darmo (za darmo) for free; (na darmo) in vain
dawniej =com dawno
definitywn|-ie definitively, for good <definitywny ~ADV:o
delikatn|-ie gently, delicately <delikatny ~ADV:o
demokrat|-yczn|-ie democratically <demokratyczny ~ADV:o
dobr|-o-|wol|-n|-ie voluntarily, of one’s own free will <dobrowolny ~ADV:o
do-|da|-tk|-ow|-o additionally, in addition <dodatkowy ~ADV:o
do-|jrza|-l|-e maturely <dojrzały ~ADV:o
dokładn|-ie exactly, precisely; thoroughly <dokładny ~ADV:o
dokładniej =com dokładnie
do-|skon|-al|-e perfectly, very well <doskonały ~ADV:o
do-|sta|-tecz|-n|-ie sufficiently <dostateczny ~ADV:o
do-|szczęt|-n|-ie completely (destroyed) <szczątek #to the end|scraps
do-|słow|-n|-ie literally, word for word <dosłowny ~ADV:o
do-|tych|czas so far, until now <czas #until|these|times
dotąd so far, until now; up to here
do-|wol|-n|-ie freely, as one likes <dowolny ~ADV:o
dramat|-yczn|-ie dramatically <dramatyczny ~ADV:o
drastyczn|-ie drastically <drastyczny ~ADV:o
drobn|-o finely, into small pieces <drobny ~ADV:o
drożej =com drogo
duch|-ow|-o spiritually <duchowy ~ADV:o
dum|-n|-ie proudly <dumny ~ADV:o
dwukrotn|-ie twice, twofold <dwukrotny ~ADV:o
dynam|-iczn|-ie dynamically <dynamiczny ~ADV:o
dyplomat|-yczn|-ie diplomatically <dyplomatyczny ~ADV:o
dyskretn|-ie discreetly <dyskretny ~ADV:o
dzieln|-ie bravely <dzielny ~ADV:o
dzien|-n|-ie a day, per day, daily <dzienny ~ADV:o
dzik|-o wildly <dziki ~ADV:o
dziwn|-ie strangely, oddly <dziwny ~ADV:o
dłużej =com długo
efekt|-ywn|-ie effectively, efficiently <efektywny ~ADV:o #|of …
ekolog|-iczn|-ie in an eco-friendly way <ekologiczny ~ADV:o
ekonom|-iczn|-ie economically <ekonomiczny ~ADV:o
ekstra extra; (slang) great
ekstremaln|-ie extremely <ekstremalny ~ADV:o
eleganck|-o elegantly <elegancki ~ADV:o
elektron|-iczn|-ie electronically <elektroniczny ~ADV:o
elektr|-yczn|-ie electrically <elektryczny ~ADV:o
emocjon|-aln|-ie emotionally <emocjonalny ~ADV:o
energet|-ycz|-n|-ie in terms of energy <energetyczny ~ADV:o
etniczn|-ie ethnically <etniczny ~ADV:o
ewentualnie possibly, if need be, or alternatively <ewentualny
ewidentn|-ie clearly, obviously <ewidentny ~ADV:o
fajn|-ie nicely, great, cool <fajny ~ADV:o
fajniej =com fajnie
fakt|-yczn|-ie actually, in fact, indeed <faktyczny ~ADV:o
fantast|-yczn|-ie fantastically, wonderfully <fantastyczny ~ADV:o
fat|-aln|-ie terribly, disastrously <fatalny ~ADV:o
fałsz|-yw|-ie falsely; out of tune <fałszywy ~ADV:o
filozof|-iczn|-ie philosophically <filozoficzny ~ADV:o
finans|-ow|-o financially <finansowy ~ADV:o
fiolet|-ow|-o in purple; purple <fioletowy ~ADV:o
fiz|-yczn|-ie physically <fizyczny ~ADV:o
form|-aln|-ie formally, officially <formalny ~ADV:o
gdyż because, since, as
gdzie|-kolwiek anywhere, wherever <gdzie
generaln|-ie generally, in general <generalny ~ADV:o
genet|-ycz|-n|-ie genetically <genetyczny ~ADV:o
geni|-aln|-ie brilliantly <genialny ~ADV:o
geo|-graf|-iczn|-ie geographically <geograficzny ~ADV:o
glob|-aln|-ie globally <globalny ~ADV:o
godn|-ie with dignity <godny ~ADV:o
goręcej hotter; more warmly <gorąco
gospodar|-cz|-o economically <gospodarczy ~ADV:o #manager
gośc|-in|-n|-ie as a guest; hospitably <gościnny ~ADV:o
graf|-iczn|-ie graphically <graficzny ~ADV:o
groź|-n|-ie dangerously, menacingly <groźny ~ADV:o
grub|-o thickly; (grubo ponad) well over <gruby ~ADV:o
grup|-ow|-o in a group <grupowy ~ADV:o
grzeczn|-ie politely, nicely <grzeczny ~ADV:o
gwałt|-own|-ie violently, suddenly, sharply <gwałtowny ~ADV:o #violence
gęst|-o densely, thickly <gęsty ~ADV:o
gładk|-o smoothly <gładki ~ADV:o
głośniej =com głośno
głupiej =com głupio
głupi|-o stupidly; awkwardly <głupi ~ADV:o
głębiej =com głęboko
głębok|-o deeply, deep <głęboki ~ADV:o
handl|-ow|-o commercially <handlowy ~ADV:o
histor|-yczn|-ie historically <historyczny ~ADV:o
honor|-ow|-o honourably; (as a blood donor) voluntarily <honorowy ~ADV:o
hucz|-n|-ie in grand style, with a big party <huczny ~ADV:o
ide|-aln|-ie perfectly, ideally <idealny ~ADV:o
identyczn|-ie identically <identyczny ~ADV:o
ideolog|-iczn|-ie ideologically <ideologiczny ~ADV:o
indywidualn|-ie individually <indywidualny ~ADV:o
indziej else (gdzie indziej: elsewhere)
intelekt|-ualn|-ie intellectually <intelektualny ~ADV:o
inteligent|-n|-ie intelligently <inteligentny ~ADV:o
intens|-ywn|-ie intensively, intensely <intensywny ~ADV:o
internet|-ow|-o online <internetowy ~ADV:o
iron|-iczn|-ie ironically <ironiczny ~ADV:o
istot|-n|-ie indeed; significantly <istotny ~ADV:o
jak|-kolwiek however, no matter how; although <jak
jakoby supposedly, allegedly
jak|-oś somehow <jak
jak|-że how, how very <jak
jasn|-o clearly, brightly <jasny ~ADV:o
jawn|-ie openly, in public <jawny ~ADV:o
jaśniej =com jasno
jednakże however, nevertheless <jednak
jedn|-o-|cześ|-n|-ie at the same time, simultaneously <jednoczesny ~ADV:o
jedn|-o-|głoś|-n|-ie unanimously <jednogłośny ~ADV:o
jedn|-o-|raz|-ow|-o on a single occasion, in one go <jednorazowy ~ADV:o
jedn|-o-|znacz|-n|-ie unambiguously, clearly <jednoznaczny ~ADV:o
jedynie only, merely <jedyny
język|-ow|-o linguistically <językowy ~ADV:o
kar|-n|-ie as a punishment; (odpowiadać karnie) under criminal law <karny ~ADV:o
kiedy|-kolwiek ever, at any time, whenever <kiedy
kiepsk|-o poorly, badly <kiepski ~ADV:o
kilk|-a-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
kilk|-u-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
klas|-yczn|-ie classically <klasyczny ~ADV:o
klin|-iczn|-ie clinically <kliniczny ~ADV:o
kobiec|-o in a feminine way <kobiecy ~ADV:o
kolej|-n|-o in turn, one after another <kolejny ~ADV:o
kolor|-ow|-o colourfully <kolorowy ~ADV:o
komerc|-yjn|-ie commercially <komercyjny ~ADV:o
komplet|-n|-ie completely, utterly <kompletny ~ADV:o
komputer|-ow|-o by computer <komputerowy ~ADV:o
koncert|-ow|-o in concert; brilliantly <koncertowy ~ADV:o
konieczn|-ie necessarily, by all means <konieczny ~ADV:o
konkret|-n|-ie specifically, to be precise <konkretny ~ADV:o
konkretniej =com konkretnie
konsekwentn|-ie consistently <konsekwentny ~ADV:o
konstytuc|-yjn|-ie constitutionally <konstytucyjny ~ADV:o
korzyst|-n|-ie favourably <korzystny ~ADV:o
kosm|-iczn|-ie (colloquially) insanely, out of this world <kosmiczny ~ADV:o
kreatyw|-n|-ie creatively <kreatywny ~ADV:o
krw|-aw|-o with bloodshed, bloodily <krwawy ~ADV:o #|full of …
kryt|-ycz|-n|-ie critically <krytyczny ~ADV:o
krócej =com krótko
krótk|-o briefly, for a short time <krótki ~ADV:o
kultur|-aln|-ie politely, in a civilised way; culturally <kulturalny ~ADV:o
kultur|-ow|-o culturally <kulturowy ~ADV:o
kurde damn, heck (mild swear word)
ledwie hardly, barely
ledwo barely, hardly, only just
legaln|-ie legally <legalny ~ADV:o
lekk|-o lightly, slightly <lekki ~ADV:o
len|-iw|-ie lazily <leniwy ~ADV:o
licz|-n|-ie in large numbers <liczny ~ADV:o
lini|-ow|-o linearly <liniowy ~ADV:o
log|-iczn|-ie logically <logiczny ~ADV:o
lok|-aln|-ie locally <lokalny ~ADV:o
los|-ow|-o at random <losowy ~ADV:o #chance
luź|-n|-o loosely; casually <luźny ~ADV:o
lżej =com lekko
mag|-iczn|-ie magically <magiczny ~ADV:o
maksym|-aln|-ie as much as possible; at most <maksymalny ~ADV:o
marn|-ie poorly, miserably <marny ~ADV:o
mas|-ow|-o on a mass scale, in large numbers <masowy ~ADV:o
matematycz|-n|-ie mathematically <matematyczny ~ADV:o
mater|-ialn|-ie materially, financially <materialny ~ADV:o
mechan|-iczn|-ie mechanically <mechaniczny ~ADV:o
med|-ialn|-ie in the media <medialny ~ADV:o
medycz|-n|-ie medically <medyczny ~ADV:o
mentaln|-ie mentally <mentalny ~ADV:o
merytoryczn|-ie in substance, factually <merytoryczny ~ADV:o
mianowicie namely, that is
miejsc|-ow|-o locally, in places <miejscowy ~ADV:o
miesięcz|-n|-ie monthly, per month <miesięczny ~ADV:o
mil|-e pleasantly; (mile widziany) welcome <miły ~ADV:o
milej =com mile
militarn|-ie militarily <militarny ~ADV:o
minim|-aln|-ie minimally, very slightly <minimalny ~ADV:o
między-|narod|-ow|-o internationally <międzynarodowy ~ADV:o
miękk|-o softly <miękki ~ADV:o
mił|-o nicely, pleasantly; (it is) nice <miły ~ADV:o
mocniej =com mocno
moc|-n|-o strongly, hard, firmly <mocny ~ADV:o
mod|-n|-ie fashionably <modny ~ADV:o
mokr|-o (it’s) wet; wet <mokry ~ADV:o
moraln|-ie morally <moralny ~ADV:o
moż|-liw|-ie as … as possible; (informal) tolerably <możliwy ~ADV:o #|(adjective)
muz|-yczn|-ie musically <muzyczny ~ADV:o
nadal still (as before)
nad-|mier|-n|-ie excessively, too much <nadmierny ~ADV:o
nad-|zwyczaj|-n|-ie extraordinarily <nadzwyczajny ~ADV:o
nag|-o naked, in the nude <nagi ~ADV:o
naiwn|-ie naively <naiwny ~ADV:o
najbliżej =sup blisko
najchętniej =sup chętnie
najczęściej =sup często
najdalej =sup daleko
najdłużej =sup długo
najgorzej =sup źle
najgłośniej =sup głośno
najlepiej =sup dobrze
naj-|mniej the least <mniej
najmocniej =sup mocno
najniżej =sup nisko
najpewniej =sup pewno
najprawdopodobniej =sup prawdopodobnie
najprościej =sup prosto
najpóźniej =sup późno
najszybciej =sup szybko
najtaniej =sup tanio
najtrudniej =sup trudno
najwcześniej =sup wcześnie
najwidoczniej =sup widocznie
najwięcej =sup dużo
najwyraźniej =sup wyraźnie
najwyżej =sup wysoce
najzwyczajniej =sup zwyczajnie
najłatwiej =sup łatwo
na-|przeciw opposite, towards <przeciw #on
na-|przód forward, ahead <przód #onto|front
nara see you (informal)
nareszcie at last, finally <reszta
na-|rod|-ow|-o nationally <narodowy ~ADV:o
na-|stęp|-n|-ie then, next, subsequently <następny ~ADV:o
następ|-ując|-o as follows <następujący ~ADV:o
natur|-aln|-ie naturally, of course <naturalny ~ADV:o
natychmiast|-ow|-o instantly <natychmiastowy ~ADV:o
na-|uk|-ow|-o scientifically, academically <naukowy ~ADV:o
nawzajem the same to you; each other, mutually
negat|-ywn|-ie negatively <negatywny ~ADV:o
nerw|-ow|-o nervously <nerwowy ~ADV:o
netto net, after tax
neutraln|-ie neutrally <neutralny ~ADV:o
ni nor, neither (in set phrases)
niby as if, as though; supposedly
niebawem soon, before long
nie-|bez-|piecz|-n|-ie dangerously; (it’s) dangerous <niebezpieczny ~ADV:o
niebie|-sk|-o in blue; blue <niebieski ~ADV:o
nie-|chęt|-n|-ie reluctantly <niechętny ~ADV:o
nie-|dawn|-o recently, not long ago <dawno
nie-|dobrz|-e badly, not well; (to feel) sick <dobrze ~ADJ:neg
nie-|gdy|-ś once, formerly <gdy #some|when
nie-|jak|-o as it were #some|how
niejednokrotn|-ie more than once, repeatedly <niejednokrotny ~ADV:o
nie-|kiedy sometimes, at times <kiedy #some
nie-|konieczn|-ie not necessarily <koniecznie ~ADJ:neg
nie-|leg|-aln|-ie illegally <nielegalny ~ADV:o
niemal almost, nearly
niemalże almost, nearly <niemal
niemniej nevertheless, even so <mniej
nie-|moż|-liw|-ie impossibly, terribly <niemożliwy ~ADV:o
nie-|oficj|-aln|-ie unofficially <nieoficjalny ~ADV:o
nie-|pewn|-ie uncertainly, hesitantly <niepewny ~ADV:o
nie-|po-|trzeb|-n|-ie unnecessarily, needlessly <niepotrzebny ~ADV:o
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
nie-|ruch|-om|-o motionlessly, without moving <nieruchomy ~ADV:o
nie-|rzadk|-o quite often, not seldom <rzadko
nie-|równ|-o unevenly <nierówny ~ADV:o
niesamowic|-ie incredibly, amazingly <niesamowity ~ADV:o
nie-|spodziew|-an|-ie unexpectedly <niespodziewany ~ADV:o
nie-|sprawiedliw|-ie unfairly, unjustly <niesprawiedliwy ~ADV:o
nie-|słuszn|-ie wrongly, unjustly <niesłuszny ~ADV:o
nie-|typ|-ow|-o unusually <nietypowy ~ADV:o
nieustann|-ie constantly, continually <nieustanny ~ADV:o
nie-|win|-n|-ie innocently <niewinny ~ADV:o
nie-|wygod|-n|-ie uncomfortably <niewygodny ~ADV:o
nie-|wątp|-liw|-ie undoubtedly <niewątpliwy ~ADV:o
nie-|właściw|-ie wrongly, improperly <niewłaściwy ~ADV:o
nie-|zależ|-n|-ie independently; regardless (of: od) <niezależny ~ADV:o
nie-|zbyt not very, not too <zbyt #not
nie-|z-|god|-n|-ie (z) contrary to, not in line with <niezgodny ~ADV:o
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o #|||-able
nie-|zwykl|-e extremely, unusually <niezwykły ~ADV:o
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nisk|-o low, low down <niski ~ADV:o #low
niżej =com nisko
norm|-aln|-ie normally, as usual <normalny ~ADV:o
now|-o newly <nowy ~ADV:o
now|-o-|cześ|-n|-ie in a modern way <nowoczesny ~ADV:o
nud|-n|-o boringly; (it’s) boring <nudny ~ADV:o
obc|-o strange, like a stranger <obcy ~ADV:o
obecn|-ie currently, at present <obecny ~ADV:o
obiekt|-ywn|-ie objectively <obiektywny ~ADV:o
obojętn|-ie indifferently; no matter (who, what) <obojętny ~ADV:o
obo-|wiąz|-k|-ow|-o obligatorily, without fail <obowiązkowy ~ADV:o #||thing
ob-|raź|-liw|-ie offensively <obraźliwy ~ADV:o #(faded)|strike
obrzyd|-liw|-ie disgustingly <obrzydliwy ~ADV:o
obszern|-ie at length, extensively <obszerny ~ADV:o
od-|dziel|-n|-ie separately <oddzielny ~ADV:o
odkąd since, ever since, since when
od-|mien|-n|-ie differently <odmienny ~ADV:o
odpowiedniej =com odpowiednio
odpowied|-ni|-o appropriately, accordingly; respectively <odpowiedni ~ADV:o
od-|po-|wiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
odrębn|-ie separately <odrębny ~ADV:o
od-|tąd from now on, since then #from|here
od-|waż|-n|-ie bravely, boldly <odważny ~ADV:o #|dare
od-|wrot|-n|-ie the other way round, conversely <odwrotny ~ADV:o
oficj|-aln|-ie officially <oficjalny ~ADV:o
ogrom|-n|-ie enormously, hugely, immensely <ogromny ~ADV:o
ogól|-n|-ie generally, in general <ogólny ~ADV:o
okej OK, fine
okropn|-ie terribly, awfully <okropny ~ADV:o
okrutn|-ie cruelly <okrutny ~ADV:o
o-|krąg|-ł|-o roundly; (na okrągło) round the clock <okrągły ~ADV:o
online online
operac|-yjn|-ie surgically; operationally <operacyjny ~ADV:o
organ|-iczn|-ie organically <organiczny ~ADV:o
organizac|-yjn|-ie in terms of organisation <organizacyjny ~ADV:o
orygin|-aln|-ie in an original way; originally <oryginalny ~ADV:o
osob|-iśc|-ie personally, in person <osobisty ~ADV:o #|of …
ostatecz|-n|-ie finally, in the end, ultimately <ostateczny ~ADV:o #the last
ostatni|-o recently, lately; last time <ostatni ~ADV:o
ostr|-o sharply, harshly <ostry ~ADV:o
ostrożn|-ie carefully <ostrożny ~ADV:o
oto here is, here are
otwar|-c|-ie openly, frankly; (noun) opening <otwarty ~ADV:o
otóż well, now, you see <oto
owszem yes, certainly, indeed
pa bye! (informal)
patriot|-yczn|-ie patriotically <patriotyczny ~ADV:o
perfekc|-yjn|-ie perfectly <perfekcyjny ~ADV:o
person|-aln|-ie personally, by name <personalny ~ADV:o
pewniej =com pewno
pewn|-o probably, no doubt; (na pewno) certainly <pewny ~ADV:o
pełn|-o plenty, lots (of); full <pełny ~ADV:o
pierwot|-n|-ie originally <pierwotny ~ADV:o
piesz|-o on foot <pieszy ~ADV:o
piln|-ie urgently; diligently <pilny ~ADV:o
pion|-ow|-o vertically <pionowy ~ADV:o
pis|-em|-n|-ie in writing <pisemny ~ADV:o
po-|czą|-t|-k|-ow|-o initially, at first <początkowy ~ADV:o
po-|czą|-wszy (od) starting (from) <począć #(faded)|begin|having …-ed
podobn|-ie similarly, likewise <podobny ~ADV:o
pod-|stęp|-n|-ie by trickery, slyly <podstępny ~ADV:o
po-|dwój|-n|-ie doubly, twice over <podwójny ~ADV:o
po-|jedyn|-cz|-o one at a time, singly <pojedynczy ~ADV:o
pokoj|-ow|-o peacefully <pokojowy ~ADV:o #peace
polit|-yczn|-ie politically <polityczny ~ADV:o
po-|myśl|-n|-ie successfully, favourably <pomyślny ~ADV:o
ponadto moreover, furthermore, besides <ponad
poniekąd in a way
po-|now|-n|-ie again, once more <ponowny ~ADV:o
ponoć supposedly, reportedly
po-|praw|-n|-ie correctly <poprawny ~ADV:o
po-|przed|-ni|-o previously, before <poprzedni ~ADV:o
popul|-arn|-ie popularly, commonly <popularny ~ADV:o
porno porn, pornographic
po-|rząd|-n|-ie properly, thoroughly; tidily <porządny ~ADV:o #along|row
po-|taj|-em|-n|-ie in secret <potajemny ~ADV:o #(faded)|secret
potencjal|-n|-ie potentially <potencjalny ~ADV:o
po-|tocz|-n|-ie colloquially <potoczny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej =com poważnie
po-|wszech|-n|-ie commonly, widely, universally <powszechny ~ADV:o
pozorn|-ie seemingly, apparently <pozorny ~ADV:o
pozytywn|-ie positively <pozytywny ~ADV:o
połu|dni|-ow|-o south- (as in south-eastern) <południowy ~ADV:o
po-|średni|-o indirectly <pośredni ~ADV:o #(faded)|middle
po-|środk|-u in the middle <środek #in|middle
prakt|-yczn|-ie practically, virtually; in practice <praktyczny ~ADV:o
prawd|-o-|podob|-n|-ie probably <prawdopodobny ~ADV:o
praw|-dz|-iw|-ie truly, genuinely <prawdziwy ~ADV:o
prawidłow|-o correctly, properly <prawidłowy ~ADV:o
praw|-n|-ie legally <prawny ~ADV:o #law
precyz|-yjn|-ie precisely <precyzyjny ~ADV:o
precz away!, be off!; (precz z) down with
procent|-ow|-o in percentage terms <procentowy ~ADV:o
profesjon|-aln|-ie professionally <profesjonalny ~ADV:o
program|-ow|-o as a matter of principle <programowy ~ADV:o
prościej =com prosto
prywatn|-ie privately, in private <prywatny ~ADV:o
przeciw|-n|-ie on the contrary; the opposite way <przeciwny ~ADV:o
przeciętn|-ie on average; in a mediocre way <przeciętny ~ADV:o
przed-|tem before, earlier, previously <przed #before|that
prze-|jś|-ci|-ow|-o temporarily, for a while <przejściowy ~ADV:o
prze-|mysł|-ow|-o industrially <przemysłowy ~ADV:o
prze-|piękn|-ie gorgeously, very beautifully <przepiękny ~ADV:o
przyjaźn|-ie in a friendly way <przyjazny ~ADV:o
przy-|jem|-n|-ie pleasantly, nicely <przyjemny ~ADV:o
przyjemniej =com przyjemnie
przykr|-o sad, sorry (przykro mi: I’m sorry) <przykry ~ADV:o
przy-|kład|-ow|-o for example, for instance <przykładowy ~ADV:o
przy-|mus|-ow|-o forcibly, under compulsion <przymusowy ~ADV:o #to|have to
przynajmniej at least <najmniej
przy-|pad|-k|-ow|-o by chance, accidentally <przypadkowy ~ADV:o #||thing
przy-|puszcz|-aln|-ie presumably <przypuszczalny ~ADV:o #to|let|-able
przyzwoic|-ie decently <przyzwoity ~ADV:o
prędk|-o quickly, fast, soon <prędki ~ADV:o
prędzej =com prędko
psych|-iczn|-ie mentally, psychologically <psychiczny ~ADV:o
psycho|-log|-iczn|-ie psychologically <psychologiczny ~ADV:o
publ|-iczn|-ie publicly, in public <publiczny ~ADV:o
pust|-o empty; (it’s) empty <pusty ~ADV:o
pysz|-n|-ie deliciously <pyszny ~ADV:o
póki as long as, while; (nie) until
pół|noc|-n|-o north- (as in north-eastern) <północny ~ADV:o
płask|-o flat <płaski ~ADV:o
płyn|-n|-ie fluently, smoothly <płynny ~ADV:o
racjonaln|-ie rationally <racjonalny ~ADV:o
rad|-oś|-n|-ie joyfully, happily <radosny ~ADV:o
radykaln|-ie radically <radykalny ~ADV:o
realn|-ie realistically; in real terms <realny ~ADV:o
region|-aln|-ie regionally <regionalny ~ADV:o
regul|-arn|-ie regularly <regularny ~ADV:o
relatywn|-ie relatively <relatywny ~ADV:o
relig|-ijn|-ie religiously <religijny ~ADV:o
rocz|-n|-ie yearly, annually, per year <roczny ~ADV:o
rodz|-in|-n|-ie as a family, with the family <rodzinny ~ADV:o
romant|-yczn|-ie romantically <romantyczny ~ADV:o
rozsąd|-n|-ie sensibly, reasonably <rozsądny ~ADV:o
rzadziej =com rzadko
rzeczyw|-iśc|-ie really, indeed, actually <rzeczywisty ~ADV:o #|(adjective)
rzek|-om|-o allegedly, supposedly <rzekomy ~ADV:o
rzeteln|-ie reliably, conscientiously <rzetelny ~ADV:o
równ|-ie equally, just as <równy ~ADV:o
równ|-o evenly, exactly <równy ~ADV:o
równ|-o-|cześ|-n|-ie at the same time, simultaneously <równoczesny ~ADV:o
równolegl|-e in parallel, side by side <równoległy ~ADV:o
różn|-ie differently, in various ways <różny ~ADV:o
róż|-ow|-o in pink; rosy <różowy ~ADV:o
sam|-o-|dziel|-n|-ie independently, on one’s own <samodzielny ~ADV:o
samot|-n|-ie alone, on one’s own <samotny ~ADV:o
seks|-own|-ie in a sexy way <seksowny ~ADV:o
seks|-ualn|-ie sexually <seksualny ~ADV:o
sens|-own|-ie sensibly <sensowny ~ADV:o
serdecz|-n|-ie warmly, cordially, heartily <serdeczny ~ADV:o
ser|-yjn|-ie in series, serially <seryjny ~ADV:o
siema (slang) hi <mieć
sil|-n|-ie strongly <silny ~ADV:o
silniej =com silnie
skoro since, given that; as soon as
skraj|-n|-ie extremely <skrajny ~ADV:o
skromn|-ie modestly <skromny ~ADV:o
skutecz|-n|-ie effectively, successfully <skuteczny ~ADV:o
skuteczniej =com skutecznie
s-|kąd|-ś from somewhere <skąd #from|where
smacz|-n|-ie deliciously; (smacznie spać) soundly <smaczny ~ADV:o
smutn|-o sad, sadly (smutno mi: I’m sad) <smutny ~ADV:o
solidarn|-ie in solidarity, all together <solidarny ~ADV:o
solidn|-ie solidly, soundly <solidny ~ADV:o
solo solo, alone
sorry sorry
specj|-aln|-ie specially, on purpose <specjalny ~ADV:o
specyf|-iczn|-ie in a peculiar way <specyficzny ~ADV:o
spoko cool, OK, no worries (informal) <spokojnie
spokoj|-n|-ie calmly, peacefully; take it easy <spokojny ~ADV:o
spokojniej =com spokojnie
sporadyczn|-ie occasionally, sporadically <sporadyczny ~ADV:o
spor|-o quite a lot, a good deal <spory ~ADV:o
sport|-ow|-o in a sporty way, casually <sportowy ~ADV:o
społeczn|-ie socially <społeczny ~ADV:o
sprawiedliw|-ie justly, fairly <sprawiedliwy ~ADV:o
s-|praw|-n|-ie efficiently, smoothly <sprawny ~ADV:o
stabiln|-ie stably, steadily <stabilny ~ADV:o
sta|-l|-e constantly, all the time <stały ~ADV:o
standard|-ow|-o as standard, usually <standardowy ~ADV:o
stanowcz|-o firmly, decidedly <stanowczy ~ADV:o
staran|-n|-ie carefully, neatly <staranny ~ADV:o
star|-o old (as in look old) <stary ~ADV:o
statystycz|-n|-ie statistically, on average <statystyczny ~ADV:o
stopni|-ow|-o gradually <stopniowy ~ADV:o
stosunk|-ow|-o relatively, comparatively <stosunek #relation|of …
strasz|-n|-ie terribly, awfully <straszny ~ADV:o
strateg|-iczn|-ie strategically <strategiczny ~ADV:o
subteln|-ie subtly <subtelny ~ADV:o
such|-o dryly; (it’s) dry <suchy ~ADV:o
super super, great (informal)
surow|-o severely, strictly <surowy ~ADV:o #strict
swobod|-n|-ie freely, at ease <swobodny ~ADV:o
symbol|-iczn|-ie symbolically <symboliczny ~ADV:o
sympat|-yczn|-ie pleasantly, nicely <sympatyczny ~ADV:o
systemat|-yczn|-ie systematically, regularly <systematyczny ~ADV:o
szar|-o in grey; grey <szary ~ADV:o
szczegól|-n|-ie especially, particularly <szczególny ~ADV:o
szczegół|-ow|-o in detail <szczegółowy ~ADV:o
szczerz|-e sincerely, honestly, frankly <szczery ~ADV:o
szczęśliw|-ie happily; luckily, safely <szczęśliwy ~ADV:o
szerok|-o wide, widely <szeroki ~ADV:o
szerzej =com szeroko
szlachet|-n|-ie nobly <szlachetny ~ADV:o
sztucz|-n|-ie artificially <sztuczny ~ADV:o
sztywn|-o stiffly <sztywny ~ADV:o
szybciej =com szybko
słabiej =com słabo
słab|-o poorly, not well; weakly <słaby ~ADV:o
słodk|-o sweetly <słodki ~ADV:o
słonecz|-n|-ie (it’s) sunny <słoneczny ~ADV:o
słuszn|-ie rightly, correctly <słuszny ~ADV:o
służ|-b|-ow|-o on business, officially <służbowy ~ADV:o #serve
tajemn|-icz|-o mysteriously <tajemniczy ~ADV:o
taniej =com tanio
tani|-o cheaply, cheap <tani ~ADV:o
techn|-iczn|-ie technically <techniczny ~ADV:o
technolog|-iczn|-ie technologically <technologiczny ~ADV:o
telefon|-iczn|-ie by phone <telefoniczny ~ADV:o
teoret|-yczn|-ie theoretically, in theory <teoretyczny ~ADV:o
terytori|-aln|-ie territorially <terytorialny ~ADV:o
totaln|-ie totally, completely <totalny ~ADV:o
towarzy|-sk|-o socially <towarzyski ~ADV:o
tradyc|-yjn|-ie traditionally, as usual <tradycyjny ~ADV:o
traf|-n|-ie aptly, accurately <trafny ~ADV:o
trag|-iczn|-ie tragically <tragiczny ~ADV:o
trudniej =com trudno
trudn|-o hard, difficult; too bad, never mind <trudny ~ADV:o
trwa|-l|-e permanently, durably <trwały ~ADV:o
trzeźw|-o soberly <trzeźwy ~ADV:o
trzy|krot|-n|-ie three times, threefold <trzy ~CMP:compound #three|times
turyst|-yczn|-ie as a tourist; in terms of tourism <turystyczny ~ADV:o
tu|-ż right, just (before, after, next to) <tu
tward|-o firmly, hard <twardy ~ADV:o
twór|-cz|-o creatively <twórczy ~ADV:o
tygodni|-ow|-o weekly, per week <tygodniowy ~ADV:o
tym|czas|-em meanwhile; but, yet <czas #this|time
tym|czas|-ow|-o temporarily, for the time being <tymczasowy ~ADV:o
typ|-ow|-o typically <typowy ~ADV:o
tędy this way
tęp|-o blankly, dully <tępy ~ADV:o #dull
u-|czc|-iw|-ie honestly, fairly <uczciwy ~ADV:o
u-|jem|-n|-ie negatively <ujemny ~ADV:o
umiejęt|-n|-ie skilfully <umiejętny ~ADV:o
u-|mysł|-ow|-o mentally, intellectually <umysłowy ~ADV:o
u-|przed|-ni|-o previously <uprzedni ~ADV:o
uprzejm|-ie kindly, politely <uprzejmy ~ADV:o
urocz|-o charmingly <uroczy ~ADV:o
uroczyśc|-ie solemnly, ceremonially <uroczysty ~ADV:o
urzęd|-ow|-o officially <urzędowy ~ADV:o
ust|-n|-ie orally, by word of mouth <ustny ~ADV:o
u-|waż|-n|-ie carefully, attentively <uważny ~ADV:o
video video
wcale (not) at all
wewnętrz|-n|-ie internally, inwardly <wewnętrzny ~ADV:o
wiadomo it is known (that), of course <wiadomy
wiary|god|-n|-ie credibly <wiarygodny ~ADV:o
widać can be seen; evidently <widzieć
widocz|-n|-ie apparently, evidently; visibly <widoczny ~ADV:o
wiecz|-n|-ie forever, eternally; constantly <wieczny ~ADV:o
wielc|-e greatly, highly <wielki ~ADV:o
wielokrotn|-ie repeatedly, many times <wielokrotny ~ADV:o
wier|-n|-ie faithfully, loyally <wierny ~ADV:o
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
wolniej =com wolno
wow wow
wprawdzie admittedly, it’s true that <prawda
w-|prost directly, straight; simply, downright <prosty #in|straight
w-|pół in half; half (wpół do ósmej: half past seven) <pół #in|half
wraz together (with z)
wrog|-o with hostility <wrogi ~ADV:o
wspanial|-e wonderfully, splendidly <wspaniały ~ADV:o
wspóln|-ie together, jointly <wspólny ~ADV:o
współ-|cześ|-n|-ie nowadays, in modern times <współczesny ~ADV:o
wstecz back, backwards
w-|stęp|-n|-ie provisionally, initially <wstępny ~ADV:o
wszak after all (formal)
wy-|bit|-n|-ie outstandingly, distinctly <wybitny ~ADV:o
wy-|daj|-n|-ie efficiently, productively <wydajny ~ADV:o
wygod|-n|-ie comfortably, conveniently <wygodny ~ADV:o
wygodniej =com wygodnie
wy-|ją|-t|-k|-ow|-o exceptionally, unusually <wyjątkowy ~ADV:o
wyraź|-n|-ie clearly, distinctly <wyraźny ~ADV:o
wyraźniej =com wyraźnie
wysoc|-e highly <wysoki ~ADV:o #high
wysok|-o high, highly <wysoki ~ADV:o #high
wy-|starcz|-ając|-o enough, sufficiently <wystarczający ~ADV:o
wyżej =com wysoce
wzajemn|-ie mutually, each other, one another <wzajemny ~ADV:o
względ|-n|-ie relatively; alternatively, or <względny ~ADV:o
w-|ów|czas then, at that time <czas #in|that|time
wąsk|-o narrowly <wąski ~ADV:o
własn|-o-|ręcz|-n|-ie with one’s own hands <własnoręczny ~ADV:o
właściw|-ie actually, in fact; properly <właściwy ~ADV:o
w-|łącz|-n|-ie inclusive; including (with: z) <włączyć #||of …
wściek|-l|-e furiously; terribly <wściekły ~ADV:o
za-|baw|-n|-ie in a funny way <zabawny ~ADV:o
zaledwie only, merely, barely; no sooner <ledwie
zależ|-n|-ie (od) depending on <zależny ~ADV:o
zapewne probably, no doubt <pewny
zarazem at the same time, also <razem
zarówno both … and … (with: jak i) <równo
za-|sad|-nicz|-o basically, in principle, generally <zasadniczy ~ADV:o
za-|skak|-ując|-o surprisingly <zaskakujący ~ADV:o
za-|wod|-ow|-o professionally, for a living <zawodowy ~ADV:o
za-|zwyczaj usually, generally <zwyczaj #(faded)
zaś whereas, while; and
z-|bior|-ow|-o collectively <zbiorowy ~ADV:o
zbroj|-n|-ie by force of arms <zbrojny ~ADV:o #arms, gear
zbyt|-ni|-o too much, excessively <zbytni ~ADV:o
z-|dal|-n|-ie remotely <zdalny ~ADV:o
zdrowiej =com zdrowo
zdrow|-o healthily, soundly <zdrowy ~ADV:o
zewnętrz|-n|-ie externally, outwardly <zewnętrzny ~ADV:o
z-|god|-n|-ie in accordance (with: z); in harmony <zgodny ~ADV:o
zielon|-o in green; green <zielony ~ADV:o
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o #mean
znaj|-om|-o familiarly <znajomy ~ADV:o
znakomic|-ie superbly, excellently <znakomity ~ADV:o
z-|ni-|kąd from nowhere #from|no|where
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
zwyczaj|-n|-ie simply, ordinarily <zwyczajny ~ADV:o
zwłaszcza especially, particularly
zł|-oś|-liw|-ie maliciously, spitefully <złośliwy ~ADV:o
ów|cześ|-n|-ie at that time <ówczesny ~ADV:o
ładniej =com ładnie
łagodn|-ie gently, mildly <łagodny ~ADV:o
łatwiej =com łatwo
ś-|ciś|-l|-e strictly, closely, precisely <ścisły ~ADV:o
ściślej =com ściśle
ślep|-o blindly <ślepy ~ADV:o
śliczn|-ie beautifully, prettily <śliczny ~ADV:o
śmiert|-eln|-ie fatally, deadly, mortally <śmiertelny ~ADV:o
śmiesz|-n|-ie comically, ridiculously <śmieszny ~ADV:o
średni|-o on average; moderately, so-so <średni ~ADV:o
świadom|-ie consciously, deliberately, knowingly <świadomy ~ADV:o
świetn|-ie excellently, very well; great <świetny ~ADV:o
świeżej =com świeżo
śwież|-o freshly, newly <świeży ~ADV:o
świątecz|-n|-ie festively <świąteczny ~ADV:o #holiday
święc|-ie firmly (as in firmly convinced) <święty ~ADV:o
żałoś|-n|-ie pitifully, pathetically <żałosny ~ADV:o
ży|-ci|-ow|-o in life, in practical matters <życiowy ~ADV:o
żyw|-o briskly, vividly; live (in: na żywo) <żywy ~ADV:o
żółt|-o in yellow; yellow <żółty ~ADV:o
`,
prepositions: {
  odnośnie: { GEN: "regarding, with regard (to: do)" },
  ponad: { ACC: "above, over; more than", INS: "above, over; more than" },
  poprzez: { ACC: "through, by means of" },
  pośród: { GEN: "among, amid" },
  prócz: { GEN: "besides, except, apart from" },
  spoza: { GEN: "from outside, from beyond" },
  via: { NOM: "via" },
  wskutek: { GEN: "as a result of, because of" },
  zewnątrz: { GEN: "outside (in: na zewnątrz, z zewnątrz)" },
},
});

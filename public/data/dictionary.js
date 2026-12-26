/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 6501 more common words, and tables for
   the 856 family words that had none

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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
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
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
a|y y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm1|0|0 a owi a em u u|e y om y ami ach e
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm1|a|a y y ę ą y o|y ów om ów ami ach y
a|y i szy
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm3|0|0 u owi 0 em u u|e i om e ami ach e
a|i i
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
a|ły li
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nn|um|um um um um um um um|a ów om a ami ach a
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|0|0 a owi 0 em u u|e y om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
a|ty ci
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nn|e|e a u e em u e|a 0 om a ami ach a
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nm2|0|0 a owi a iem u u|i ów om i ami ach i
a|sty ści
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nf|0|0 y y 0 ą y y|e y om e ami ach e
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
npt|y||y 0 om y ami ach y
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nm1|0|0 a owi a em u u|e ów om ów ami ach e
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
npt|y||y ów om y ami ach y
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
a|sty ści stszy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nn|e|e a u e em u e|a y om a ami ach a
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
a|ony eni
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
a|zy i
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
a|sny śni śniejszy
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
a|ki cy szy
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
a|ły li lszy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
nm1|0|0 a owi a em u u|e i om i ami ach e
a|sny śni
a|ły li lejszy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|ty ci tszy
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
npt|e||e 0 om e ami ach e
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
npt|ki||ki ek kom ki kami kach ki
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
a|o o
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nn|no|no na nu no nem nie no|na ien nom na nami nach na
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
q|o|o ga gu o giem gu o
nf|0|0 i i 0 ą i i|e i om e ami ach e
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
npt|e||e i om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nn|o|o a u o em ze o|a 0 om a ami ach a
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nf|a|a y y ę ą y o|e y om e ami ach e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
a|y zy
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
a|i i iejszy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm2|0|0 a owi a em u u|e ów om e ami ach e
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
a|gi dzy
nm2|0|0 a owi a em u u|y ów om y ami ach y
q|e|e ga gu e giem gu e
npt|e||e ów om e ami ach e
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
nn|o|o a u o em zie o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
nf|0|0 y y 0 ą y y|y y om y ami ach y
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
a|y zi szy
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
nn|no|no na nu no nem nie no|na en nom na nami nach na
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
nf|a|a i i ę ą i u|e 0 om e ami ach e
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
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
npt|a||a 0 om a ami ach a
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
npt|a||a ów om a ami ach a
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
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
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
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
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
nm1|0|0 a u a em ie ie|i ów om ów ami ach i
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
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
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący
nn|oło|oło oła ołu oło ołem ele/ole oło|oła ół ołom oła ołami ołach oła
a|ki cy =dalszy
nm3|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nm1|eł|eł ła łu ła łem le le|li/ły łów łom ły/łów łami łach li/ły
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|-|iący|iąc
q|a|a;t/ie;f/óch;v/aj;v/u;v óch/u u/óm/om a;t/ie;f/óch;v/u;v oma/u/iema;f óch/u a;t/ie;f/óch;v/aj;v/u;v
q|adzieścia|adzieścia;x/udziestu;v udziestu udziestu adzieścia;x/udziestu;v udziestu/udziestoma udziestu adzieścia;x/udziestu;v
q|ieście|ieście;x/ustu;v ustu ustu ieście;x/ustu;v ustu ustu ieście;x/ustu;v
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any|ejący
nm1|0|0 a owi a em zie u|owie ów om ów ami ach owie
a|ki cy kszy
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
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc|-|żono
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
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
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc|-|ano
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm3|0|0 a owi 0 em ie ie|e ów om e ami ach e
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
nm2|ew|ew wa wu wa wem wie wie|wy wów wom wy wami wach wy
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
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
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
a|j j
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
a|e e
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
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
nm2|0|0 a owi a/0 em ze ze|y ów om y ami ach y
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|-|-|-|ano
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|-|-|-|-|yto
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
q|a|a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm3|t|t tu/ta towi t tem cie cie|ty t tom ty tami tach ty
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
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
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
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
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|ł|ł ła łowi ł łem le le|ły łów łom ły łami łach ły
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
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|-|-|-|-|żono
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
a|chy si chszy
a|r r
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
vipf|tać|czę czesz cze/ce cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
a|ki cy =szerszy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc|-|ano
nm3|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
a|tenże ciż
vipf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony|kący|kąc
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm1|0|0 a owi a em u u|e i om i/e ami ach e
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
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
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc|-|niono
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|sły seł słom sły słami słach sły
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
npt|chy||chy ch chom chy chami szech chy
nm1|0|0 a owi a em u u|owie/e ów om ów ami ach owie/e
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|-|-|ywano
a|tek cy
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło nęli/li ły|nięcie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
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
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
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
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e y om e ami ach e
npt|e||e ych ym e ymi ych e
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nm2|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
nf|a|a y ie ę ą ie a|y 0 ym y ami ach y
npt|e||e ów om ów ami ach e
nm1|zec|zec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
nf|ia|ia i i ię ią i io|ie 0 iom ie iami iach ie
nm2|0|0 a owi 0 iem u u|i ów om i ami ach i
nm1|o|o a u o iem u o|a 0 om a ami ach a
nm2|a|a y ie ę ą ie o|y 0 om y ami ach y
nm2|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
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
wszystek 752 all, the whole
inny 0 other, another, different
raz 635 time (as in three times), occasion; once
lato 513 summer
ten|-że 703 the same, that very (formal) <ten
osoba 162 person
każdy 310 every, each; everyone
miejsce 64 place; seat; room (space)
cały 53 whole, all; unharmed
strona 7 side; page, website; party (to a deal)
dwa 443 two
tama 7 dam
lud 25 people, folk
wiele 200 many, much
Maja 524 a woman’s name
drugi 233 second; the other
kilka 490 a few, several
koniec 243 end
część 8 part, piece; some (of)
działać 66 to act; to work, to function =zadziałać
znaleźć 332 to find; (się) to turn up, to end up =znajdować
sposób 199 way, manner, method
grupa 7 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 51 goal, purpose; target
temat 9 subject, topic, theme
historia 1 history; story
da|-ny 0 given, the one in question <dać ~PART:ny
trzy 284 three
mieść 532 to sweep (rare)
własny 140 own, one’s own
pewny 5 sure, certain; reliable
dziać 446 (się) to happen, to be going on
tył 34 back, rear
inform|-acja 1 information, piece of information <informować
tyle 200 so much, so many
system 4 system
ile 200 how much, how many
pot 9 sweat
różny 0 different, various
bóg 399 god; God
istnieć 307 to exist =zaistnieć
program 4 programme, schedule; computer program
należeć 205 to belong (to: do); (należy) one should
rząd 25 government; row, line
sytuacja 1 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 581 money (usually pieniądze), currency
chwila 1 moment, while
firma 7 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 1 (political) party; game (of chess); batch
nadzieja 184 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 11 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
rada 28 advice; council, board
władz|-a 27 power, authority; the authorities <władać
czuć 229 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 13 age; century
lista 203 list
typ 4 type, kind; guy (informal)
praw|-dz|-iwy 38 true, real, genuine <prawda #||(adjective)
badać 6 to study, to research; to examine =zbadać
brak 13 lack, shortage; there is no
siła 115 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 2 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 510 whore; as a curse: fuck! (vulgar)
wieko 56 lid (of a box or coffin)
dobr|-o 435 good, goodness; (plural) goods <dobry
polityka 20 politics; policy
prezydent 35 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 86 frequent, common
pełny 5 full; complete
wzgląd 223 consideration, regard, respect
moment 9 moment
politycz|-ny 0 political <polityka ~ADJ:ny
punkt 9 point, spot; item (on a list)
dziewczyna 7 girl; girlfriend
na-|zw|-a 7 name (of a thing or place) <nazwać ~NOM:zero
członek 65 member (of a group)
bada|-nie 2 examination, test; (plural) research <badać ~NOM:vn
stanowić 677 to be, to make up, to constitute
walka 20 fight, struggle, battle
zespół 193 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 439 to concern, to be about, to apply to
środek 24 middle, centre; means, measure; agent
wierz|-yć 138 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
społeczny 0 social, public, community
Ida 28 a woman’s name
klasa 7 class, year (at school); classroom
organiz|-acja 1 organisation <organizować
publiczny 0 public
teren 4 area, ground, terrain
rodzic 81 parent <rodzić
akcja 1 action, campaign; share (in a company)
maj 176 May
artykuł 34 article; item, product
Europa 7 Europe
tworzyć 713 to create, to form =stworzyć
ruch 70 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 6 to look for, to search =poszukać
kultura 23 culture; good manners
bronić 160 to defend, to protect (from: przed) =obronić
s-|potka|-nie 2 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedz|-a 27 knowledge <wiedzieć
europej|-ski 12 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
granica 27 border, limit
serce 64 heart
źródło 114 source; spring (of water)
okres 4 period, time; (menstrual) period
jedn|-ać 43 to reconcile; to win over <jeden =pojednać #|(verb)
prób|-ować 11 to try, to attempt; to taste <próba =spróbować
tekst 80 text; lyrics
minuta 19 minute
rozwój 85 development, growth <rozwijać
potrafić 606 to be able to, to know how to
rzec 647 to say (literary)
decyz|-ja 1 decision <decydować #|(noun)
forma 7 form, shape; mould
podobać 107 (się) to appeal to (podoba mi się: I like it) =spodobać
patrzyć 138 to look (at: na) =popatrzyć
wersja 1 version
medium 55 medium (of communication); psychic
ciało 413 body
polityk 17 politician <polityka
centrum 55 centre, town centre
sąd 25 court (of law); judgement, opinion
podobny 5 similar (to: do), alike
święty 144 holy, sacred; saint
o-|chron|-a 7 protection; security (guards) <ochronić ~NOM:zero
para 23 pair, couple; steam
na-|zwać 108 to call, name <zwać =nazywać #onto
zaraz|-a 7 plague, pestilence, epidemic <zarazić
na-|zywać 6 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
oba 550 both
media 322 the media; utilities (gas, water)
autor 32 author
ogół 34 the whole; (w ogóle) at all; (na ogół) usually
sta|-ły 53 constant, permanent, regular; solid <stać #|…-ed
liczyć 78 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 687 chance, opportunity
okazja 1 opportunity, occasion; bargain
minister 221 minister (in government)
za-|chować 31 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
koment|-arz 57 comment, commentary <komentować #|(noun)
warta 19 guard, guard duty
s-|tworzyć 178 to create, to make <tworzyć =tworzyć ~ASP:pf
cztery 284 four
cena 7 price
budyn|-ek 21 building <budować ~NOM:ek
twarz 77 face
obecny 0 present, current
tysiąc 715 thousand
postać 605 character, figure; form
s-|kończ|-yć 15 to finish, to end <kończyć =kończyć ~ASP:pf
rola 640 role, part; farmland, soil
starać 66 (się) to try; to apply (for: o) =postarać
pozwolić 353 to allow, to let =pozwalać
dziej|-e 236 history, the past <dziać
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
rana 7 wound, injury
rosyj|-ski 12 Russian <Rosja ~ADJ:ski
wykonać 31 to carry out, to perform, to make =wykonywać
rynek 21 market; market square
marzec 321 March
walcz|-yć 138 to fight, to struggle <walka #|(verb)
ameryk|-ański 12 American <Ameryka ~ADJ:ski
cieszyć 102 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 109 to be enough, to suffice <starczyć =wystarczać #done
opinia 1 opinion; reputation
materiał 34 material; cloth, fabric
tytuł 34 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
wydarzyć 110 (się) to happen, to occur =wydarzać
prosty 86 simple, easy; straight
po-|jawić 143 (się) to appear, to turn up <jawić =pojawiać #done
sztuka 20 art; play (in a theatre); piece, item
moż|-liwy 38 possible <móc #|(adjective)
tłumacz|-yć 78 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
milion 50 million
konto 112 account (at a bank or online)
po-|trzeb|-a 7 need <trzeba #(faded)
wrzesień 323 September
studio 299 studio
broń 131 weapon, arms
wspólny 0 common, shared, joint
trwać 16 to last, to go on =potrwać
rama 7 frame
stopień 256 degree; step, stair; mark, grade
za-|kończ|-yć 15 to finish, to end, to complete <kończyć =kończyć #done
Rosja 1 Russia
suma 7 sum, total, amount
nagrod|-a 83 prize, award, reward <nagrodzić
szczęście 22 happiness; luck
warunek 21 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 51 style
z-|jednoczyć 15 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
niem|-iec|-ki 12 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
bliski 395 close, near; (plural) loved ones
post 80 (internet) post; fast, fasting
jasny 121 bright, light, clear
błąd 223 mistake, error
październik 18 October
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
premiera 23 premiere, first night; launch, release
wina 7 fault, guilt, blame
dziwny 5 strange, odd, weird
wymagać 6 to require, to demand, to need
głos|-ować 11 to vote (for: na) <głos =zagłosować
sieć 8 network, net, web; chain (of shops)
specjalny 0 special
czerwiec 136 June
doświadczyć 15 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 32 prime minister
studium 55 study (of a subject); training college
chor|-oba 162 illness, disease <chory #|(noun)
piosen|-ka 3 song <pieśń ~DIM:fn
styczeń 683 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 72 half; middle <pół #|(noun)
złot|-y 59 gold, golden; zloty (the currency) <złoto
od-|być 155 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
luty 519 February
produk|-cja 1 production, output <produkować
reszta 19 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
grudzień 470 December
wola 1 will, wish
ofiara 248 victim; sacrifice, offering
region 4 region
o-|siągnąć 96 to achieve, to reach, to attain <sięgnąć =osiągać #done
świetny 5 great, excellent, brilliant
gmina 7 commune, municipality (a local district)
szkoda 83 a pity, a shame (szkoda!); damage, harm
klub 4 club
atak 13 attack; fit (of illness, rage)
kwiecień 512 April <kwiat
numer 26 number; issue (of a magazine)
zawierać 6 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 776 to depend (on: od); to matter (to someone)
bud|-owa 72 construction; building site; structure <budować #|(noun)
wydarz|-enie 2 event <wydarzyć ~NOM:vn
święt|-o 702 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
pozycja 1 position; item (on a list)
prywatny 5 private, personal
super 685 super, great
Francja 1 France
mielić 164 to grind, to mince =zmielić
moc 77 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 44 boss, head, chief
cela 1 cell (of a prison, a monastery)
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
po-|z-|o-|sta|-ły 53 remaining, other, the rest of <pozostać #||||…-ed
przekonać 31 to convince, to persuade; (się) to find out =przekonywać
zdobyć 155 to win, to gain, to get; to conquer =zdobywać
stosować 11 to use, to apply; (się) to comply (with: do) =zastosować
wieczór 734 evening
sierpień 256 August <sierp
sukces 4 success
prze-|praszać 16 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
twierdzić 356 to claim, to say, to maintain
o-|kreślić 39 to define, to describe, to determine <kreślić =określać #around
list|-o-|pad 317 November <liść ~CMP:compound #leaf||fall
sens 4 sense, meaning, point
krew 314 blood
kontrola 1 check, inspection; control
brzmieć 403 to sound; to read, to go (of a text) =zabrzmieć
szpital 135 hospital
za-|chod|-ni 46 western, west <zachód #||(adjective)
pięć 195 five
jedn|-ost|-ka 3 unit; individual <jedność ~DIM:fn
Jezus 481 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 429 far, distant
por 74 pore (in the skin); leek
średni 46 average, medium, middle; secondary (school)
piąć 580 (się) to climb (of plants, paths)
bank 13 bank
o-|bron|-a 7 defence <obronić ~NOM:zero
doświadcz|-enie 2 experience; experiment <doświadczyć ~NOM:vn
król 73 king
korzyst|-ać 66 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 5 nice, great, cool
lokalny 0 local
lip|-iec 136 July <lipa #|the … one
próba 7 attempt, try; test, trial; rehearsal
pozwalać 66 to allow, to let <pozwolić =pozwolić
jedz|-enie 2 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
boleć 398 to hurt, to ache =zaboleć
sil|-ny 5 strong, powerful <siła ~ADJ:ny
z-|gadzać 66 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
pora 242 time (of day); (pora roku) season
dzisiej|-szy 105 today’s, present-day <dzisiaj #|of …
ob-|raz|-a 7 insult, offence <obrazić ~NOM:zero
wspaniały 137 wonderful, magnificent, splendid
parę 575 a couple, a few
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
ogrom|-ny 5 huge, enormous <ogrom ~ADJ:ny
obszar 26 area, territory
koszt 269 cost, expense
dokument 9 document; documentary
wy-|korzyst|-ać 31 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
za-|chowa|-nie 2 behaviour <zachować ~NOM:vn #for keeps|keep
francu|-ski 12 French <Francuz ~ADJ:ski
ws-|chod|-ni 46 eastern, east <wschód #||(adjective)
z-|niszczyć 15 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
serial 45 TV series
światło 700 light
let|-ni 46 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 440 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 7 thesis, claim, argument
dyskus|-ja 1 discussion, debate <dyskutować #|(noun)
wy-|bor|-czy 29 electoral, election <wybory #||(adjective)
na-|zw|-isko 56 surname, last name <nazwa #||(noun)
armia 1 army
link 13 link (on the web)
żołnierz 33 soldier
konkurs 4 contest, competition
piękn|-o 14 beauty <piękny
po-|trzeb|-ny 5 needed, necessary <potrzeba ~ADJ:ny
dupa 7 arse, ass (vulgar)
stacja 1 station
o-|głos|-ić 92 to announce, to declare <głosić =ogłaszać #all around
facet 35 guy, bloke
treść 8 content, contents
zwykły 141 ordinary, usual, plain
okol|-ica 27 area, neighbourhood, surroundings <około #around|thing
wrażenie 2 impression, sensation
stos|-unek 21 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
scena 7 stage; scene
dawny 5 former, old, of long ago
witać 6 to welcome, to greet =powitać
prezes 63 chairman, president (of a company)
odpowied|-ni 222 suitable, appropriate, right <odpowiadać #|(adjective)
kończ|-yć 78 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 1 education <edukować
wes-|przeć 726 to support, to help <przeć =wspierać #up
za-|groz|-ić 90 to threaten, to endanger <grozić =zagrażać
po-|czuć 156 to feel, to sense; to smell <czuć =czuć ~ASP:pf
element 9 element, part
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
wyspa 7 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 6 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 50 a hair; hair (in the plural)
różn|-ica 27 difference <różny #|thing
obywatel 139 citizen
po-|z-|o-|sta|-ć 351 to remain, to stay, to be left <zostać =pozostawać #behind
u-|czu|-cie 22 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 54 to lose; to waste <tracić =tracić ~ASP:pf
s-|twierdzić 47 to state; to find, to establish <twierdzić =stwierdzać #done
wy-|korzyst|-ywać 58 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 498 turn (in a queue or game); railway
bohater 111 hero; main character
drużyna 7 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 80 growth, increase; height (of a person) <wzrosnąć ~NOM:zero
trafić 42 to hit (a target); to get to, to end up =trafiać
kategoria 1 category
kolor 26 colour
o-|czek|-iwać 91 to expect, to await <czekać ~ASP:ipf #(faded)
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
metoda 28 method
traktować 11 to treat =potraktować
popularny 5 popular
po-|jawiać 16 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 656 judge; referee <sądzić #judge|one who
chłop|-ak 17 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 22 use <użyć ~NOM:vn #(faded)|use
urząd 223 (government) office, authority; post
polecać 6 to recommend; to instruct, to order <polecić =polecić
koło 312 wheel; circle
po-|przed|-ni 46 previous, former <przed #(faded)||(adjective)
zastanawiać 66 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 595 field; area
kara 23 punishment, penalty, fine
drzewo 14 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 1 union
gwiazda 302 star
ideal|-ny 5 ideal, perfect <ideał ~ADJ:ny
brak|-ować 188 to be missing, to be lacking <brak =zabraknąć
marka 3 brand, make; mark (old currency)
natur|-alny 5 natural <natura ~ADJ:ny
krok 13 step, pace
energia 1 energy, power
płyta 19 record, disc, album; slab, panel
po-|przeć 213 to support, to back <przeć =popierać #along
Ukraina 7 Ukraine
wywiad 25 interview; intelligence (service)
życzyć 138 to wish (someone something)
portal 45 website, web portal
ból 275 pain, ache <boleć
but 134 shoe, boot
dyrektor 32 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 31 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 5 normal; full-price (ticket) <norma ~ADJ:ny
relacja 1 relationship; account, report
gospodar|-czy 29 economic <gospodarka #manager|(adjective)
ws-|par|-cie 22 support <wesprzeć ~NOM:vn #up
marzyć 102 to dream (of: o), daydream
służ|-yć 138 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 56 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 45 profile
dzien|-nik|-arz 33 journalist <dziennik ~SFX:arz
po-|dróż 77 journey, trip, travel <droga #along
za-|praszać 6 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 7 party; event
opozycja 1 opposition
model 45 model
u-|sunąć 124 to remove, to delete <sunąć =usuwać #away
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 21 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 1 function; post, role
sądz|-ić 113 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 248 faith, belief
baza 7 base, basis
ciężki 133 heavy; hard; serious (of an illness)
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
pełn|-ić 579 to perform (a duty), to hold (an office) <pełny ~VRB:ić
los 4 fate, lot; lottery ticket
kampania 1 campaign
ściana 7 wall
oper|-acja 1 operation, surgery <operować
Ameryka 20 America
kasa 7 till, checkout, ticket office; money
przyczyna 7 cause, reason
o-|przeć 213 to lean, to base (on: na); (się) to resist <przeć =opierać #against
po-|wietrz|-e 89 air <wiatr #(faded)
klient 35 customer, client
oficjalny 0 official, formal
kandydat 35 candidate, applicant
technologia 1 technology
gospodar|-ka 3 economy; management <gospodarz #manager|(activity)
wykon|-ywać 58 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 49 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 7 advertisement, advert; advertising
dokonać 31 to accomplish, to carry out, to make =dokonywać
teoria 1 theory
po-|równ|-ać 31 to compare <równać =porównywać #done
auto 112 car
trasa 7 route; tour (of a band)
artysta 61 artist, performer
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 30 surface; area <wierzch #along||(noun)
telewizja 1 television, TV
wynikać 107 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 21 result, effect, consequence
rosnąć 641 to grow, to rise, to increase =urosnąć
charakter 26 character, personality; nature
po-|święc|-ić 54 to devote, to sacrifice; to consecrate <święcić =poświęcać
dama 7 lady; queen (in cards)
tłumacz|-enie 2 translation; explanation <tłumaczyć ~NOM:vn
pasować 11 to fit, to suit, to match
muzyk 17 musician <muzyka
Łódź 247 Łódź (city)
łódź 247 boat
test 80 test
spojrzeć 675 to look, to glance (at: na) =spoglądać
słaby 38 weak, poor
po-|czu|-cie 22 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
reak|-cja 1 reaction, response <reagować
zwać 802 to call, to name
metr 74 metre
Poznań 95 Poznań (city)
opieka 20 care; custody, guardianship
z-|ginąć 219 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 7 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 7 play, fun, game; party <zabawić ~NOM:zero
mistrz 73 master, champion
data 19 date (day, month, year)
obóz 207 camp
kanał 34 channel, canal; sewer
polegać 16 to rely (on: na); to consist (in: na)
liść 517 leaf
zdarzyć 110 (się) to happen, to occur =zdarzać
udo 266 thigh
mina 7 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 7 zone, area
za-|pewn|-ić 41 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 83 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 11 to organise, to arrange =zorganizować
Londyn 4 London
komputer 74 computer
histor|-yczny 0 historical, historic <historia ~ADJ:ny
piłka 3 ball; (piłka nożna) football
chuj 227 dick (vulgar)
medycz|-ny 0 medical <medycyna
robot 294 robot; (kitchen) food processor
kod 25 code
nieco 543 a little, somewhat, slightly <co
przestrzeń 131 space, expanse
osob|-isty 86 personal, private <osoba #|of …
gówno 187 shit, crap (vulgar)
religia 1 religion
có|-ż 421 well, oh well; what (emphatic) <co #what
dolar 166 dollar
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 64 tool, instrument
za-|groż|-enie 2 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 180 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 113 to govern, to rule, to be in charge <rząd #|(verb)
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 63 fan, admirer
papież 33 pope
zł|-o 798 evil, wrong, harm <zły
obiekt 9 object; building, facility
żart 9 joke
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
chronić 160 to protect (from: przed) =ochronić
u-|lubi|-ony 723 favourite <lubić ~PART:ny #done
s-|towarzysz|-enie 2 association, society <stowarzyszyć ~NOM:vn
Chiny 79 China
mapa 7 map
po-|par|-cie 22 support, backing <poprzeć ~NOM:vn
obcy 29 foreign, strange; a stranger
dzieło 291 work (of art), creation
mózg 13 brain
po-|twierdzić 47 to confirm <twierdzić =potwierdzać #done
cierpieć 419 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 7 platform
hasło 303 password; slogan; dictionary entry
akt 269 act; (birth) certificate; nude (in art)
religij|-ny 5 religious <religia ~ADJ:ny
rzeka 20 river
o-|puścić 76 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
produc|-ent 35 producer, manufacturer <produkować #|one who
ksiądz 507 (Catholic) priest
po-|szuk|-iwać 91 to search for, to seek <poszukać ~ASP:ipf
bawić 392 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 2 vote, voting <głosować ~NOM:vn
powod|-ować 11 to cause, to bring about <powód =spowodować #cause
raport 9 report
o-|środek 24 centre (a place, an institution); resort <środek
skala 1 scale, extent
szczyt 9 peak, summit, top; rush hour
praktyka 20 practice; internship, work placement
sala 1 hall, large room; (hospital) ward
wy-|jaśn|-ić 41 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
po-|z-|o-|stawać 352 to remain, to stay <pozostać =pozostać ~ASP:ipf
online 565 online
duch 234 spirit, ghost
dotrzeć 438 to reach, to get (to: do) =docierać
licz|-ny 5 numerous <liczyć ~ADJ:ny
Wrocław 260 Wrocław (a city in south-west Poland)
republika 20 republic
areszt|-ować 11 to arrest <areszt
kierować 11 to direct, to send; to manage; to drive =skierować
tradycja 1 tradition
blog 397 blog
sześć 195 six
piąt|-ka 3 a five (number, school mark); high five <piąty #|thing
powodzić 608 (się) to do well, to get on (in life) =powieść
opcja 1 option
dół 193 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
festiwal 45 festival
konferencja 1 conference
wyrok 13 sentence, verdict, judgement
gośc|-ić 465 to host, to entertain; to be a guest <gość =ugościć #|(verb)
z-|głos|-ić 92 to report, to submit; (się) to come forward <głosić =zgłaszać #done
czyn|-ić 160 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 12 Catholic <katolik ~ADJ:ski
palec 241 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
za-|rządzać 6 to manage, to run; to order <zarządzić
od-|bywać 6 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 2 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
martwić 197 to worry; (się) to be worried =zmartwić
niebo 14 sky, heaven
Paweł 578 a first name
ekonom|-iczny 5 economic, economical <ekonomia ~ADJ:ny
album 4 album
w-|czes|-ny 121 early <czas ~ADJ:ny #in
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 85 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 5 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~ADJ:ny
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
po-|pierać 6 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
nie-|wielki 12 small, slight <wielki ~ADJ:neg
po-|równa|-nie 2 comparison <porównać ~NOM:vn
konkret|-ny 5 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
śmiać 696 (się) to laugh (at: z) =zaśmiać
palić 164 to smoke; to burn =zapalić
spółka 3 company, partnership
usta 305 mouth, lips
demokracja 1 democracy
ogień 256 fire; a light (for a cigarette)
masa 7 mass; lots, loads (of)
nienawidzić 113 to hate =znienawidzić
obserwować 11 to watch, observe; to follow (online) =zaobserwować
szeroki 691 wide, broad
Andrzej 81 a first name
za-|kończ|-enie 2 ending, conclusion <zakończyć ~NOM:vn
skóra 23 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 200 not much, not many, little <wiele
po-|w-|sta|-ły 53 that has arisen, formed, resulting <powstać #|||…-ed
u-|mieścić 76 to place, to put <mieścić =umieszczać #settled|place
liga 49 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
plac 51 square (in a town); yard, site
wy-|starczać 120 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
marz|-enie 2 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 791 to die, to pass away
plus 50 plus; advantage
u-|wierz|-yć 215 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
Hiszpania 1 Spain
wróg 747 enemy, foe
hotel 45 hotel
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
tło 114 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
wizyta 19 visit; appointment
siedem 658 seven
policj|-ant 35 policeman, police officer <policja #|one who
seks 4 sex (sexual activity)
miara 248 measure, measurement; extent
propozy|-cja 1 suggestion, proposal, offer <proponować
Żyd 365 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
cał|-ość 8 the whole, entirety <cały ~SFX:osc
za-|prosić 92 to invite <prosić =zapraszać #to a place
rozwijać 6 to develop; to unroll, to unfold <rozwinąć =rozwinąć
marsz 51 march
euro 62 euro
powodz|-enie 2 success; good luck! <powodzić ~NOM:vn
u-|rządz|-ić 47 to furnish, to arrange, to organise <rządzić =urządzać #into shape|order|(verb)
weekend 25 weekend
gaz 4 gas; accelerator (in a car)
Afryka 20 Africa
pacjent 35 patient
z-|woln|-ić 41 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make|free; slow
istot|-ny 5 essential, significant, relevant <istota ~ADJ:ny
dziedzina 7 field, area (of knowledge)
strach 70 fear, fright
pozytywny 5 positive
u-|wielbiać 251 to adore, to love <wielbić #(faded)
minąć 124 to pass, go by, be over =mijać
niesamowity 59 incredible, amazing; uncanny
moc|-ny 5 strong, powerful <moc ~ADJ:ny
skarb 4 treasure; (state) treasury
hala 1 large hall, sports hall; mountain pasture
śmiesz|-ny 5 funny, ridiculous <śmiech ~ADJ:ny
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
sejm 4 the Sejm (lower house of parliament)
parlament 9 parliament
transport 9 transport; shipment
typ|-owy 38 typical <typ ~ADJ:owy
stolica 27 capital (city)
ciąża 27 pregnancy
lider 32 leader
statek 21 ship
kawał|-ek 24 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 56 risk
maszyna 7 machine
komunik|-acja 1 communication; public transport <komunikować
Maria 1 a first name
strasz|-ny 5 terrible, awful; scary <strach ~ADJ:ny
gatunek 21 species; genre; kind, sort
emocja 1 emotion; excitement (in the plural)
przedsiębior|-stwo 14 company, business, enterprise <przedsiębiorca ~SFX:stwo
za-|trud|-n|-ić 41 to employ, to hire, to take on <trudnić =zatrudniać #done
fizycz|-ny 0 physical; manual (of work) <fizyka ~ADJ:ny
funkcjon|-ować 36 to function, to work <funkcja
tweet 712 tweet
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
centr|-alny 0 central <centrum ~ADJ:ny
s-|trat|-a 19 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 2 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 5 responsible (for: za) <odpowiedzieć ~ADJ:alny
muzycz|-ny 0 musical, music <muzyka ~ADJ:ny
widok 13 view, sight <widzieć
profesor 111 professor; secondary-school teacher
kariera 23 career
po-|stanowić 158 to decide, to resolve <stanowić =postanawiać #done|decide
prze-|rw|-a 7 break, pause, interval; gap <przerwać ~NOM:zero
idea 1 idea, concept
protest 80 protest
współ-|czes|-ny 121 contemporary, modern, present-day <czas ~ADJ:ny #together
dług 13 debt
powtarzać 6 to repeat; to revise (for a test) <powtórzyć =powtórzyć
właściwy 38 right, proper, appropriate
stopa 680 foot; rate (of interest, unemployment)
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 23 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 45 symbol
uderzyć 15 to hit, to strike =uderzać
z-|gromadz|-ić 47 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
lecz|-enie 2 treatment <leczyć ~NOM:vn
s-|potykać 6 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 7 analysis
u-|tworzyć 178 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 18 engine, motor <siła ~SFX:nik
istn|-ienie 2 existence <istnieć ~NOM:vn
powiat 315 county, district
bilet 9 ticket
flaga 49 flag
misja 1 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 121 modern <nowy ~CMP:compound #new||time
partner 32 partner
reforma 7 reform
warszaw|-ski 12 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
martwy 0 dead, lifeless
forum 55 forum
zadowolić 39 to satisfy, to please =zadowalać
aktywny 5 active
prezent 9 present, gift
dziewczyn|-ka 3 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 1 publication <publikować
magazyn 4 warehouse, storeroom; magazine
tradyc|-yjny 0 traditional <tradycja ~ADJ:ny
umierać 16 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 2 restriction, limit <ograniczyć ~NOM:vn
tracić 152 to lose; to waste =stracić
u-|sta|-l|-ić 39 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
koszt|-ować 36 to cost; to taste, try <koszt
biznes 4 business
prze-|wod|-nicz|-yć 102 to chair, to preside over <przewodnik #|||(verb)
kwiat 315 flower
dusza 27 soul
stop 4 stop, halt; alloy (of metals)
za-|interesowa|-nie 2 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 305 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 1 agency <agent #|(noun)
zbrodnia 30 serious crime, atrocity
etap 4 stage, phase
rak 68 cancer; crayfish
świadek 65 witness
struktura 23 structure
stal 191 steel
papier 26 paper
ślub 4 wedding, marriage; vow
za-|rząd 25 board, management <zarządzać ~NOM:zero
szczegół 34 detail
wy-|obraz|-ić 90 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
pas 50 belt; lane, strip; waist
biblioteka 20 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
spoko 185 cool, OK, no worries (informal) <spokojnie
kamień 95 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
start 9 start; take-off, launch
Włoch|-y 741 Italy <Włoch
złoto 112 gold
klimat 9 climate; atmosphere, mood
o-|siągnię|-cie 22 achievement <osiągnąć ~NOM:vn
standard 25 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cud 422 miracle, wonder
cecha 159 feature, trait, characteristic
szkol|-ić 693 to train, to instruct <szkoła =wyszkolić #|(verb)
u-|rządz|-enie 2 device, appliance <urządzić ~NOM:vn #into shape|order
rozum 4 reason, mind, intellect
decydować 104 to decide; (się) to make up one’s mind =zdecydować
administr|-acja 1 administration, management <administrować
sekunda 28 second (of time)
dum|-ny 5 proud (of: z) <duma ~ADJ:ny
gimnazjum 55 lower secondary school (until 2019)
proponować 11 to suggest, to propose, to offer =zaproponować
ciążyć 415 to weigh (on: na)
konflikt 9 conflict
ryba 7 fish
fundusz 71 fund, funds
telewiz|-yjny 0 television-, TV- <telewizja ~ADJ:ny
japoń|-ski 12 Japanese <Japonia ~ADJ:ski
fund|-acja 1 foundation (an organisation) <fundować
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
galeria 1 gallery; shopping centre
za-|baw|-ny 5 funny, amusing <zabawa ~ADJ:ny
oryginal|-ny 5 original, authentic <oryginał ~ADJ:ny
aplik|-acja 1 app, application; legal training <aplikować
chiń|-ski 12 Chinese <Chiny ~ADJ:ski
tren|-er 32 coach, trainer <trenować #|one who
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~ADJ:ny
liceum 55 secondary school (age 15 to 19)
twór|-ca 37 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 2 running, managing; driving; the lead <prowadzić ~NOM:vn
inwesty|-cja 1 investment; building project <inwestować
za-|chow|-ywać 58 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
s-|pełn|-ić 41 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
mięso 14 meat
całk|-owity 59 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 1 consequence; consistency
kolej|-ka 3 queue; round (of games); small railway <kolej ~DIM:fn
dno 286 bottom (of the sea, a glass)
edyc|-ja 1 edition, round (of an event); editing <edytować #|(noun)
za-|skoczyć 15 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
instytut 9 institute
s-|pędzić 47 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 356 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
uczestnicz|-yć 102 to take part, to participate (in: w) <uczestnik #|(verb)
świadcz|-yć 78 to testify; to be a sign (of: o); to provide <świadek #|(verb)
doktor 32 doctor (medical or PhD)
przy-|być 342 to arrive, to come; to increase <być =przybywać #arriving
wiosna 361 spring (the season)
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 2 generation
katastrofa 7 disaster, catastrophe, crash
płeć 587 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
ton 4 tone, note
uchodź|-ca 37 refugee <uchodzić ~SFX:agent
reprezentować 11 to represent
cholera 23 damn!; cholera
fala 1 wave
chęć 8 wish, desire, willingness <chcieć
ramię 340 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 120 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 26 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
ćwiczyć 78 to practise, to exercise, to train =poćwiczyć
za-|mach 70 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
promować 11 to promote =wypromować
prowincja 1 province; the provinces
organ 4 organ (of the body); authority, body
kamera 23 video camera, film camera
tona 7 tonne, ton
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
wyrazić 90 to express =wyrażać
kryzys 4 crisis
czoło 428 forehead; front, head (of a line)
z-|godzić 797 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 38 thick, fat
następ|-ujący 29 following <następować ~PART:acy
inicjatywa 7 initiative
perspektywa 7 prospect, outlook; perspective
kość 313 bone; (plural) dice
oczywisty 86 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
wykona|-nie 2 performance, execution <wykonać ~NOM:vn
krzyczeć 506 to shout, scream =krzyknąć
s-|tworz|-enie 2 creature; creation <stworzyć ~NOM:vn
ekspert 35 expert
słodki 133 sweet; cute
odnaleźć 332 to find, to track down, to recover =odnajdywać
z-|musić 92 to force, to make (someone do something) <musieć =zmuszać #make
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
prze-|moc 77 violence, force <moc #over
równy 5 equal; even, level, flat
prezentować 11 to present, to show =zaprezentować
handel 475 trade, commerce
bez-|po-|średni 222 direct, immediate; straightforward <pośredni ~ADJ:neg
po-|bliż|-e 89 vicinity; (w pobliżu) nearby <bliski #by
spory 206 sizeable, considerable, fairly big
Adam 44 a first name
dbać 66 to take care (of: o), to care (about: o) =zadbać
wy-|miar 26 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 12 Spanish <Hiszpania ~ADJ:ski
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 80 context
zero 202 zero, nil
rejon 4 area, district, region
film|-owy 0 film-, cinematic <film ~ADJ:owy
za-|ufać 218 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
zamek 344 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 56 phenomenon <zjawić #||(noun)
u-|twór 75 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 6 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 45 alcohol
elektryczny 0 electric, electrical
technika 20 technology; technique
region|-alny 0 regional <region ~ADJ:ny
oferta 19 offer; range (of goods, services)
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
tom 4 volume (a book in a set)
krytyka 20 criticism, critique
idiota 129 idiot
ruszyć 15 to set off, to start; to move, to touch =ruszać
za-|sług|-iwać 780 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 118 to disappear, to vanish <niknąć =znikać
osiem 568 eight
dach 70 roof
zamierzać 250 to intend, to be going to
spodziewać 6 (się) to expect
szkol|-enie 2 training (course) <szkolić ~NOM:vn
ucho 717 ear; handle (of a cup)
oferować 11 to offer =zaoferować
pokonać 31 to defeat, to beat, to overcome =pokonywać
wzór 75 pattern, design; model; formula
statystyka 20 statistics
niszczyć 78 to destroy, damage, ruin =zniszczyć
budżet 9 budget
demokrat|-yczny 5 democratic <demokracja ~ADJ:ny
status 4 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 47 to visit =odwiedzać
u-|ciec 718 to run away, to escape <ciec =uciekać #away
teatr 26 theatre
aktor 32 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadzać 66 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf
sto 679 a hundred
restauracja 1 restaurant
dziwić 449 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
temperatura 23 temperature; fever
artyst|-yczny 0 artistic <artysta ~ADJ:ny
o-|ceniać 6 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf
bok 13 side
rośl|-ina 7 plant <rosnąć #|(noun)
procent 615 per cent, percentage; interest
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 135 Israel
wspóln|-ota 19 community, commonwealth <wspólny
zawrzeć 213 to conclude (a deal); to include =zawierać
wło|-ski 12 Italian <Włoch ~ADJ:ski
medal 45 medal
o-|kreśl|-enie 2 term, expression <określić ~NOM:vn
czyn|-nik 18 factor; (chemical) agent <czynny ~SFX:nik
ochota 19 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 614 to desire, to wish, to long for
planeta 19 planet
o-|świadcz|-yć 215 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
brytyj|-ski 12 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 12 Ukrainian <Ukraina ~ADJ:ski
lekki 514 light (not heavy), slight, mild
cykl 425 cycle; series
pozbawić 42 to deprive (of something) =pozbawiać
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
śląsk|-i 12 Silesian <Śląsk
mila 1 mile
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 66 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
literatura 23 literature
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 2 management <zarządzać ~NOM:vn
znacz|-ny 5 considerable, substantial <znak ~ADJ:ny
ostry 335 sharp; hot, spicy; severe, acute
jajo 238 egg; testicle (informal)
cud|-owny 5 wonderful, marvellous; miraculous <cud ~ADJ:ny
promo|-cja 1 special offer; promotion <promować
nos 50 nose
gej 81 gay man
krzyż 57 cross; lower back
po-|radz|-ić 287 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
ślad 25 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
myśl|-enie 2 thinking <myśleć ~NOM:vn
imigr|-ant 35 immigrant <imigrować #|one who
po-|siada|-nie 2 possession <posiadać ~NOM:vn
gorący 464 hot; ardent, heartfelt
zima 7 winter
rezultat 9 result, outcome
po-|ruszać 6 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf #done|move
skupić 42 to gather, to focus; (się) to concentrate =skupiać
Paryż 176 Paris
kontrol|-ować 11 to check, to control <kontrola =skontrolować
rewolucja 1 revolution
dłoń 434 hand, palm
kwota 19 amount, sum (of money); quota
przy-|gotowa|-nie 2 preparation <przygotować ~NOM:vn
wstyd 25 shame, embarrassment
przedsiębiorca 37 entrepreneur, business owner
sugerować 11 to suggest, to imply =zasugerować
plecy 84 back (of the body)
szczegól|-ny 5 special, particular <szczegół ~ADJ:ny
obywatel|-ski 12 civic, civil, citizen’s <obywatel ~ADJ:ski
prze-|rwać 108 to interrupt, to break off, to stop <rwać =przerywać #through
rocz|-n|-ica 27 anniversary <roczny #||thing
Jacek 65 a man’s name
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
fabryka 20 factory
ciemny 5 dark; (informal) dim, ignorant
tajemn|-ica 27 secret, mystery <tajemny #|thing
głęboki 458 deep, profound
różn|-ić 357 to make different; (się) to differ (from: od) <różny ~VRB:ić
pusty 86 empty, hollow
szereg 13 row, series; a number (of)
dział|-acz 33 activist; (party, sports) official <działać ~SFX:agent
polecić 54 to recommend; to instruct, to order =polecać
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 66 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
cud|-o 423 a marvel, a beauty <cud
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
humor 26 humour; mood
wy-|kształc|-ić 54 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
norma 7 norm, standard
po-|lecieć 346 to fly, to go by plane; to rush off <lecieć =lecieć #off
port 9 port, harbour
towarzysz|-yć 102 to accompany, to go with <towarzysz #|(verb)
przekona|-nie 2 conviction, belief <przekonać ~NOM:vn
fotografia 1 photograph, photography
dziesięć 195 ten
korzyść 8 benefit, advantage
po-|zdrawiać 117 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf
Moskwa 7 Moscow
mur 26 wall (of brick or stone)
news 274 news item, piece of news
trybunał 34 tribunal, court
wy-|zwać 108 to challenge; to call names, to insult <zwać =wyzywać #out
szanować 11 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 51 tournament
ząb 785 tooth
płac|-a 27 pay, wages, salary <płacić
wy-|buch 70 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
ekipa 7 team, crew
wy-|wołać 31 to cause, to trigger; to call out <wołać =wywoływać #out
taniec 243 dance, dancing
populacja 1 population
za-|pewniać 6 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf
lew|-o 14 left (w lewo: to the left) <lewy
most 80 bridge
ekran 4 screen
przód 624 front
zdarz|-enie 2 incident, occurrence <zdarzyć ~NOM:vn
jezioro 202 lake
Śląsk 18 Silesia
wy-|zwa|-nie 2 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 29 air, flight, aviation <lotnik
metro 202 underground, metro
Ela 292 a woman’s name <Elżbieta
prze-|trwać 116 to survive, to last, to endure <trwać #through
olimpij|-ski 12 Olympic <olimpiada ~ADJ:ski
deszcz 71 rain
set|-ka 3 hundred, group of a hundred <sto #|thing
od-|wołać 31 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
z-|gromadz|-enie 2 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 34 signal; tone (on the phone)
prąd 25 electricity, current; trend
Michał 170 a first name
Azja 1 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
śmieć 697 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
nie-|zły 546 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
mylić 164 to confuse, mix up; (się) to be wrong =pomylić
kocha|-nie 2 darling, love <kochać ~NOM:vn
po-|szuk|-iwa|-nie 2 search <poszukiwać ~NOM:vn
obraz|-ek 24 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 5 necessary, essential
o-|głosz|-enie 2 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 6 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 77 guard, watch; (fire) brigade
wy-|brzeż|-e 89 coast, seaside, shore <brzeg #out
atmosfera 23 atmosphere
postępowa|-nie 2 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 51 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 151 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
pilot 35 pilot; tour guide; remote control
scenariusz 57 script, screenplay; scenario <scena
informować 11 to inform =poinformować
mail 523 email
kręcić 152 to turn, spin; to shoot (a film) =zakręcić
atak|-ować 11 to attack <atak =zaatakować
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 124 to develop; to unroll, to unfold =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
narzekać 66 to complain (about: na), moan
aktualny 5 current, up to date, valid
blok 13 block; block of flats; pad (of paper)
żądać 6 to demand =zażądać
za-|stosowa|-nie 2 application, use <zastosować ~NOM:vn
istota 19 essence; being, creature
klasycz|-ny 5 classical, classic <klasyka ~ADJ:ny
groz|-ić 469 to threaten <groza =zagrozić #|(verb)
drobny 5 small, fine; minor
po-|rozumieć 602 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
prze-|bywać 16 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 2 trust <zaufać ~NOM:vn
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 217 a first name
po-|pełn|-ić 41 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 1 term of office
produkować 11 to produce, to make, to manufacture =wyprodukować
agent 35 agent; spy, secret agent
informac|-yjny 0 information-, news- <informacja ~ADJ:ny
obawiać 250 (się) to be afraid, fear
specjal|-ista 61 specialist, expert <specjalny
kontynuować 11 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
środk|-owy 0 middle, central <środek ~ADJ:owy
argument 9 argument, reason (for or against)
współ-|prac|-ować 104 to cooperate, to work together <pracować #together
Dania 1 Denmark
u-|szkodz|-ić 47 to damage, to injure <szkodzić =uszkadzać #done
twierdza 27 fortress, stronghold
wizja 1 vision
kupa 7 heap, pile; poo
kojarzyć 78 to associate; to know, to recognise =skojarzyć
negatywny 0 negative
od-|zyskać 31 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 732 wind
życz|-enie 2 wish <życzyć ~NOM:vn
towar 26 goods, product, commodity
na-|uczać 6 to teach (formal) <nauczyć =nauczyć ~ASP:ipf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
u-|moż|-liw|-iać 16 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 33 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
realiz|-acja 1 carrying out, implementation, execution <realizować
kadra 23 staff, personnel; national team
kilkanaście 290 a dozen or so (11 to 19) <kilka
wy-|chować 31 to bring up, to raise <chować =wychowywać #to the end|rear
we-|zwać 108 to summon, to call <zwać =wzywać #up
po-|wieść 8 novel <powiedzieć
konstruk|-cja 1 construction, structure <konstruować
Janusz 81 a man’s name
koleś 499 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 51 palace
tłum 4 crowd
wideo 62 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
video 185 video
kapitan 44 captain
oficer 111 officer (military, police)
spokoj|-ny 5 calm, quiet, peaceful <spokój ~ADJ:ny
wy-|tłumacz|-yć 15 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
wyraz 4 word; expression <wyrazić
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 37 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 3 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 7 the press; (printing) press
Indie 196 India
poraż|-ka 3 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 3 T-shirt, sports shirt <koszula ~DIM:fn
Węgr|-y 729 Hungary <Węgier
ratować 11 to save, to rescue =uratować
Tomasz 73 a first name
Australia 1 Australia
ścieżka 3 path, track
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
s-|pędzać 6 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 727 coal; carbon
popularn|-ość 8 popularity <popularny ~SFX:osc
Meksyk 13 Mexico; Mexico City
wyrażać 6 to express <wyrazić =wyrazić
wizerunek 21 image, likeness
Krzysztof 44 a first name
matematyka 20 mathematics, maths
późny 5 late
u-|do-|wod|-n|-ić 41 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 2 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
po-|wołać 31 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
o-|pierać 6 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 2 expectation <oczekiwać ~NOM:vn
kilometr 74 kilometre <metr
wątpić 197 to doubt, to have doubts (about: w) =zwątpić
Wisła 739 the Vistula (a river)
s-|palić 39 to burn, to burn down <palić =spalać #down|burn
wybaczyć 15 to forgive, to excuse =wybaczać
sektor 74 sector
mieszać 6 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 20 graphics, graphic art; print
terytorium 55 territory
komun|-ist|-yczny 0 communist <komunista ~ADJ:ny
wy-|korzysta|-nie 2 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 2 statement <oświadczyć ~NOM:vn
tablica 27 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
roz-|miar 26 size, dimension, extent <miara #(faded)
wy-|cofać 31 to withdraw, to pull out <cofać =wycofywać #out
wy-|bor|-ca 37 voter <wybory ~SFX:agent
konkuren|-cja 1 competition, rivals; event (in sport) <konkurować
po-|jedyn|-czy 29 single, individual; singular <jeden #one by one||(adjective)
s-|pełniać 6 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 32 public prosecutor
księżyc 176 moon
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
bram|-ka 3 goal (in sport); small gate <brama ~DIM:fn
po-|praw|-a 7 improvement <poprawić ~NOM:zero
po-|wiedz|-enie 2 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
śledz|-ić 113 to follow, to track, to spy on <ślad #|(verb)
żydow|-ski 12 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 21 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 648 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 37 winner, victor <zwyciężyć ~SFX:agent
generał 170 general (an army officer)
tor 26 track, lane; path, course
ode-|jś|-cie 22 departure <odejść ~NOM:vn
wy-|pełn|-ić 41 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
finał 34 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
cisz|-a 27 silence, quiet <cichy
twardy 278 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 1 England
aktywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 113 to wake, to arouse; (się) to wake up =obudzić
u-|kończ|-yć 15 to finish, to complete <kończyć =kończyć #done
skutecz|-ny 5 effective <skutek ~ADJ:ny
Grecja 1 Greece
reprezent|-acja 1 (national) team; representation <reprezentować
smak 13 taste, flavour
z-|męcz|-yć 15 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
lin|-ka 3 thin rope, cable <lina ~DIM:fn
czwart|-ek 21 Thursday <czwarty #|thing
bajka 3 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 26 cup (a trophy), goblet
tragedia 1 tragedy
podziać 591 to mislay; (się) to get to, to vanish =podziewać
kłamać 289 to lie, tell lies =skłamać
organiz|-ator 32 organiser <organizować #|one who
Julia 1 a first name
bomba 7 bomb
Rosj|-anin 163 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 218 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 44 a man’s name
przerażać 120 to terrify, to scare, to horrify <przerazić =przerazić
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
za-|wiesić 92 to hang up; to suspend <wieszać =zawieszać #for keeps
komputer|-owy 0 computer- <komputer ~ADJ:owy
do-|wol|-ny 5 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
sekcja 1 section, department; post-mortem
spór 75 dispute, argument <spierać
Lech 73 a man’s name
kodeks 4 code (of laws or rules)
reguła 115 rule, principle
Szwecja 1 Sweden
procedura 23 procedure
finans|-ować 11 to finance, to fund <finanse =sfinansować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 273 Belarus
o-|płat|-a 19 fee, charge <opłacić ~NOM:zero
u-|śmiech 70 smile <uśmiechnąć ~NOM:zero
dziki 448 wild, savage
zyskać 31 to gain, to win; to profit =zyskiwać
Berlin 50 Berlin
o-|pór 75 resistance, opposition <oprzeć ~NOM:zero
podlegać 16 to be subject to, to come under
lina 7 rope, cable
fizyka 20 physics
ob-|sług|-a 49 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 531 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 2 understanding <zrozumieć ~NOM:vn
przywódca 37 leader
z-|niszcz|-enie 2 destruction, damage <zniszczyć ~NOM:vn
mechanizm 4 mechanism
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 2 exercise <ćwiczyć ~NOM:vn
żółty 144 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
ciepł|-o 114 warmth, heat <ciepły
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 19 debate
skrzydło 114 wing
zasób 199 resource, stock, supply
pacz|-ka 3 parcel, packet; group of friends <paka ~DIM:fn
o-|graniczać 6 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf
nie-|legalny 0 illegal <legalny ~ADJ:neg
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
sięgać 66 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciw|-ieństwo 14 opposite, contrast <przeciwny ~SFX:stwo
medycyna 7 medicine (the science)
za-|rejestr|-ować 10 to register, to record <rejestrować =rejestrować ~ASP:pf
warsztat 9 workshop; (repair) garage
wydaw|-nictwo 14 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~ADJ:ny
Szczecin 50 Szczecin (a port city)
przy-|gotow|-ywać 58 to prepare, to get ready <przygotować =przygotować ~ASP:ipf
motyw 4 motive; motif, theme
muzułmanin 325 Muslim
rasa 7 race (of people); breed
wada 28 fault, defect, drawback
ruszać 6 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 2 teaching <nauczać ~NOM:vn
uniknąć 359 to avoid, to escape =unikać
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
burmistrz 73 mayor (of a town)
głup|-ota 19 stupidity, foolishness <głupi
moda 83 fashion
wnętrze 64 interior, inside
izba 7 chamber, house (of parliament); room
wier|-ny 5 faithful, loyal <wiara ~ADJ:ny
zastanowić 781 to make (someone) think; (się) to think over =zastanawiać
ostatecz|-ny 5 final, ultimate <ostatek ~ADJ:ny #the last
na-|piąć 539 to tighten, tense <piąć =napinać #|stretch
obaw|-a 7 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 236 finance, finances
z-|bliżać 16 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf
realny 5 real, actual; realistic, feasible
spodnie 151 trousers
widz 73 viewer, spectator <widzieć
mucha 159 fly (an insect); bow tie
dostarczać 6 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 126 to catch, to grab <łapać =łapać ~ASP:pf
s-|podobać 211 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 23 pension, retirement <emeryt #|-ure
infra-|struktur|-a 23 infrastructure <struktura #below
fałsz|-ywy 38 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 32 editor, journalist <redagować #|one who
aborcja 1 abortion
aspekt 9 aspect
książę 508 prince, duke
Brazylia 1 Brazil
show 304 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~ADJ:ny
trening 13 training, practice, workout <trenować
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
cień 95 shadow, shade
za-|blokować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
wtorek 21 Tuesday
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 199 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 5 artificial, fake, false <sztuka ~ADJ:ny
do-|czekać 116 to live to see; (się) to wait and finally get <czekać #as far as
logo 62 logo
Holandia 1 the Netherlands, Holland
gorąc|-o 299 heat; hot (of weather), warmly <gorący
dostarczyć 15 to deliver, to supply, to provide =dostarczać
u-|trat|-a 19 loss <utracić ~NOM:zero
powyż|-szy 105 the above, given above <powyżej #|of …
chem|-iczny 0 chemical <chemia ~ADJ:ny
gen 4 gene
burza 27 storm, thunderstorm
kultur|-alny 5 cultural; cultured, well-mannered <kultura ~ADJ:ny
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 3 bathroom <łaźnia ~DIM:fn
kłopot 9 trouble, problem
słyn|-ny 5 famous, renowned <słynąć ~ADJ:ny
placówka 3 institution, facility; (diplomatic) post
info 62 info <informacja
okej 562 OK, fine
Grzegorz 73 a man’s name
kontrakt 9 contract
Lublin 50 Lublin (a city in eastern Poland)
wiersz 57 poem, verse; line (of text)
pizza 27 pizza
Korea 1 Korea
filozofia 1 philosophy
publikować 11 to publish =opublikować
po-|roz-|mawi|-ać 116 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
roz-|szerz|-yć 15 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
Turcja 1 Turkey
danie 2 dish, course (of a meal)
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 23 letter (of the alphabet)
nie-|zwykły 53 unusual, extraordinary <zwykły ~ADJ:neg
kula 1 ball (sphere); bullet; crutch
nóż 549 knife
krytyk 17 critic, reviewer <krytyka
kieszeń 131 pocket
szlak 13 trail, route
butelka 3 bottle
po-|mieścić 76 to hold, to accommodate, to fit <mieścić =mieścić #done
szczery 689 sincere, honest, frank
znacz|-ący 29 significant, meaningful <znaczyć ~PART:acy #mean
strój 85 outfit, dress, costume
trend 25 trend
jesień 131 autumn
dal 191 the distance; (skok w dal) long jump
bzdura 23 nonsense, rubbish
anioł 386 angel
branża 27 industry, line of business
faza 7 phase, stage
czyn 4 act, deed, action
baba 7 (often rude) woman, old woman
litera|-cki 12 literary <literat ~ADJ:ski
żal 51 regret, sorrow; grudge
biskup 63 bishop
komentować 11 to comment on =skomentować
modlić 537 (się) to pray =pomodlić
za-|chęcać 6 to encourage <zachęcić =zachęcić ~ASP:ipf
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
przyjazn|-y 625 friendly <przyjaźń
Marcin 44 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~ADJ:ny
brama 7 gate, gateway
pan|-n|-a 172 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 19 mark, score; (diplomatic) note
potęż|-ny 5 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 6 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 3 princess <książę ~SFX:fem
arab|-ski 12 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
przyjaźń 131 friendship
ob-|rażać 6 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 104 to protest <protest =zaprotestować
ciąg|-ły 53 constant, continuous <ciągnąć #|…-ed
Syria 1 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 1 collection
cytat 9 quotation, quote <cytować
po-|żar 26 fire, blaze <żar #all over
o-|tocz|-enie 2 surroundings <otoczyć ~NOM:vn
świeży 701 fresh, recent
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 21 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 21 meal <posilić ~NOM:ek
barwa 7 colour, shade; tone (of a voice)
ciasto 414 cake; dough, pastry
pasażer 111 passenger
prezyden|-cki 12 presidential <prezydent ~ADJ:ski
duma 7 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
wirus 128 virus
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
nastrój 85 mood, atmosphere <nastroić
królew|-ski 12 royal, king’s <król ~ADJ:ski
autor|-ka 3 author (a woman) <autor ~SFX:fem
gram 50 gram
departament 9 department (of a ministry)
odwiedzać 6 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 70 laughter, laugh <śmiać
przygoda 83 adventure
godny 5 worthy, dignified
kąt 134 corner; angle
propaganda 28 propaganda
szok 13 shock
legenda 28 legend; key (to a map)
przyjaźn|-ić 626 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
tempo 14 pace, speed, tempo
cal 135 inch
laska 3 walking stick, cane; babe (slang)
wy-|stąp|-ienie 2 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 2 education (what one has) <wykształcić ~NOM:vn
islam 4 Islam
Kanada 28 Canada
towarzysz 33 companion; comrade
gwałt 9 rape; violence
autor|-stwo 14 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 2 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 2 statement, assertion <stwierdzić ~NOM:vn
maska 3 mask; bonnet (of a car)
wy-|obrażać 6 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf
mają|-tek 21 property, estate, fortune <mieć ~NOM:ek
wy-|jaśniać 6 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić ~ASP:ipf
obserw|-acja 1 observation <obserwować
wy-|nagrodzić 47 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
kopia 1 copy
chłop 407 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~ADJ:ny
glob|-alny 0 global, worldwide <glob ~ADJ:ny
miast|-eczko 52 small town <miasto ~DIM:fn
wieża 27 tower; rook (in chess)
za-|mieszkać 31 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 2 employment <zatrudnić ~NOM:vn
trzeć 709 to rub, to grate =zetrzeć
szary 206 grey; drab, ordinary
pokład 25 deck; (na pokładzie) on board; (coal) seam
dziewięć 195 nine
sms 669 text message
pozwol|-enie 2 permission, permit <pozwolić ~NOM:vn
trafiać 16 to hit (a target); to get to, to end up <trafić =trafić
na-|pię|-cie 22 tension; voltage <napiąć ~NOM:vn #|stretch
defini|-cja 1 definition <definiować
ciśn|-ienie 2 pressure, blood pressure <cisnąć ~NOM:vn
okropny 5 terrible, awful, horrible
u-|ciecz|-ka 3 escape, flight <uciec ~NOM:ek
ekonomia 1 economics
u-|jawn|-ić 41 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 33 officer (of the police or a similar service) <funkcja
grzech 70 sin
Stanisław 44 a first name
powtórzyć 15 to repeat; to revise (for a test) =powtarzać
fotograf 44 photographer <fotografia
elektron|-iczny 0 electronic <elektronika ~ADJ:ny
dokładny 5 exact, precise; thorough
koncepcja 1 concept, idea, plan
unikać 6 to avoid <uniknąć =uniknąć
do-|rosnąć 437 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 12 Christian <chrześcijanin ~ADJ:ski
turysta 61 tourist
u-|bez-|piecz|-yć 15 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
dwór 75 manor house; court; (na dworze) outside
kompleks 4 complex
nie-|spodzi|-anka 3 surprise <spodziewać ~NOM:ek #not
strzał 34 shot <strzelić
załoga 175 crew, staff, workforce
po-|zbyć 610 (się) to get rid of <zbyć =pozbywać #done
Józef 44 a first name
prokurat|-ura 23 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 196 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 175 floor
klatka 3 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
ze-|trzeć 793 to wipe off, to rub out; to grate <trzeć =ścierać #off
emis|-ja 1 emission; broadcast; issue (of shares) <emitować #|(noun)
koalicja 1 coalition
złodziej 799 thief
bateria 1 battery; mixer tap
wrog|-i 233 hostile, enemy <wróg
front 9 front, front line
wzrok 13 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
u-|czyn|-ić 87 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~ADJ:ny
wz-|rosnąć 372 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
Włoch 228 Italian (a man)
dążyć 138 to strive (for: do), to aim (at: do)
żreć 807 to scoff, to gobble; to eat (of animals) =zeżreć
wy-|jaśn|-ienie 2 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 14 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
honor 26 honour
u-|ruch|-om|-ić 42 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 21 thread, plot, strand
toczyć 78 to roll; to wage (war); (się) to go on =potoczyć
róg 216 corner; horn
krąg 503 circle, ring
temat|-yka 20 subject matter, themes <temat #|-ics
terapia 1 therapy, treatment
miliard 317 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 163 a Christian
rekord 25 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 2 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 52 egg <jajo ~DIM:fn
piętro 119 floor, storey
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
depresja 1 depression
o-|kręg 13 district; (electoral) constituency <krąg #around
grec|-ki 12 Greek <Grecja ~ADJ:ski
Franciszek 65 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 74 television set, TV <telewizja #|thing that
kradz|-ież 77 theft, stealing <kraść #|(noun)
autor|-ski 12 author’s, copyright; original <autor ~ADJ:ski
pierś 295 breast, chest
krytyk|-ować 11 to criticise <krytyka =skrytykować
metal 45 metal; heavy-metal fan (slang)
do-|wód|-ca 37 commander <dowodzić ~SFX:agent
ufać 66 to trust =zaufać
lokaliz|-acja 1 location, site; locating <lokalizować
msza 204 mass (in church)
nadzór 75 supervision, oversight
za-|pach 70 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
przeć 618 to push, to press (for: do)
lektura 23 reading; set book (at school)
prezent|-acja 1 presentation <prezentować
charakteryst|-yczny 5 characteristic, typical (of: dla) <charakter ~ADJ:ny
matura 23 final secondary-school exam
o-|garnąć 96 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around|gather
od-|nies|-ienie 2 reference <odnieść ~NOM:vn
kibic 81 fan, supporter (of a team)
prze-|wid|-ywać 58 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
gabinet 9 office, study; doctor’s surgery; cabinet
kopać 148 to dig; to kick =wykopać
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 491 several dozen (20 to 99) <kilka
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 79 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
zlecić 54 to commission, to assign, to order (work) =zlecać
targ 13 market; (in the plural) trade fair
kongres 4 congress, convention
obydwa 552 both <dwa
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 23 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 30 power station, power plant <elektryczny ~SFX:place
u-|praw|-n|-ić 41 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
bar 26 bar, snack bar
kapitał 34 capital (money)
za-|palić 39 to light, to switch on; to have a smoke <palić =zapalać #starting|burn
dol|-ina 7 valley <dół #|(noun)
kosm|-iczny 0 space, cosmic <kosmos ~ADJ:ny
adwokat 35 lawyer, barrister
rzeczyw|-isty 86 real, actual <rzecz #|(adjective)
inteligent|-ny 5 intelligent, clever <inteligencja ~ADJ:ny
runda 28 round (in sport, of talks)
blokować 11 to block, to obstruct =zablokować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 115 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 3 dress <suknia ~DIM:fn
dekada 28 decade
regul|-acja 1 regulation, adjustment <regulować
Jerzy 480 a first name
rejestr 26 register, record
komplet|-ny 5 complete, total <komplet ~ADJ:ny
obiet|-nica 27 promise <obiecać #|thing
po-|rwać 108 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 521 tear, teardrop
po-|mieszcz|-enie 2 room, space <pomieścić ~NOM:vn
cmentarz 57 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 1 nomination, appointment <nominować
edukac|-yjny 0 educational <edukacja ~ADJ:ny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 1 substance
u-|bez-|piecz|-enie 2 insurance <ubezpieczyć ~NOM:vn
skupiać 66 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 58 to accomplish, to carry out, to make <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
piekło 261 hell
plik 13 (computer) file; bundle, wad
u-|suwać 6 to remove, to delete <usunąć =usunąć ~ASP:ipf
prać 613 to wash (clothes) =wyprać
ekolog|-iczny 0 ecological, eco-friendly, organic <ekologia ~ADJ:ny
rejestr|-acja 1 registration; reception (at a clinic) <rejestrować
cierp|-ienie 2 suffering <cierpieć ~NOM:vn
wz-|moc|-n|-ić 41 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
za-|pewn|-ienie 2 assurance <zapewnić ~NOM:vn
gdańsk|-i 12 of Gdańsk <Gdańsk
u-|woln|-ić 41 to free, to release <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 32 (film, theatre) director
sekretarz 33 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 6 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 41 to make available, to share <dostępny =udostępniać ~VRB:ić #make
prze-|kraczać 6 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf
wy-|bit|-ny 5 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 1 declaration, statement; (tax) return <deklarować
Rzym 4 Rome
malować 11 to paint; (się) to put on make-up =namalować
willa 1 villa, detached house
z-|więk|-sz|-ać 6 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 7 layer; (social) class
łapać 148 to catch, to grab =złapać
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 1 licence
spojrz|-enie 2 look, glance <spojrzeć ~NOM:vn
parafia 1 parish
konstytuc|-yjny 0 constitutional <konstytucja ~ADJ:ny
pas|-ek 24 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~ADJ:ny
dwadzieścia 444 twenty
morder|-ca 37 murderer, killer <mordować ~SFX:agent
u-|za-|sad|-n|-ić 41 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
obiec|-ywać 328 to promise <obiecać =obiecać ~ASP:ipf
urocz|-y 29 charming, lovely <urok
suchy 684 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 300 to congratulate =pogratulować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
o-|drob|-ina 7 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
z-|god|-ny 5 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 132 pig; swine (a person)
po-|łoż|-enie 2 location, position <położyć ~NOM:vn
kół|-ko 52 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
milczeć 205 to be silent, say nothing
reagować 36 to react, to respond (to: na) =zareagować
Mateusz 81 a first name
język|-owy 0 language-, linguistic <język ~ADJ:owy
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
mem 4 meme
Egipt 9 Egypt
brzuch 147 stomach, belly
zapas 4 supply, stock, reserve
walić 164 to bang, to hit; (się) to collapse =walnąć
organ|-izm 4 organism, body <organ
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
cen|-ny 5 valuable, precious <cena ~ADJ:ny
technikum 55 technical secondary school
eksperyment 9 experiment
ulec 722 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
o-|cen|-ić 87 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 42 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
tył|-ek 24 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 28 counter (in a shop)
interpret|-acja 1 interpretation <interpretować
katolik 17 Catholic (a person)
zdolny 5 able, gifted; capable (of: do)
uderz|-enie 2 blow, hit, stroke <uderzyć ~NOM:vn
pod-|kreślić 39 to emphasise, to stress; to underline <kreślić =podkreślać #under
zdoby|-wać 6 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf #|keep …ing
prze-|słuchać 31 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
s-|tar|-cie 22 clash <zetrzeć ~NOM:vn #together
nastolatek 65 teenager
dramat 9 drama; tragedy
z-|woln|-ienie 2 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 65 uncle <wuj #|little, fondly
głód 60 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
operac|-yjny 0 operating, operational, surgical <operacja ~ADJ:ny
senat|-or 654 senator <senat #|one who
łeb 520 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
płacz 51 crying, weeping <płakać
krzywda 28 harm, wrong, injustice
szyja 184 neck
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 3 two, number two; pair <dwa #|thing
węgier|-ski 12 Hungarian <Węgier ~ADJ:ski
u-|zbro|-ić 157 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
autostrada 28 motorway
frank 68 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
tłumić 130 to suppress, to stifle, to muffle =stłumić
plot|-ka 3 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 721 beloved, favourite <kochać ~PART:ny #done
s-|pytać 31 to ask <pytać =pytać #done
potencjał 34 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 2 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 116 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
żal|-ić 803 (się) to complain, to pour out one’s grief <żal #|(verb)
samot|-ny 5 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 11 to ignore =zignorować
tęsknić 357 to miss, to long (for: za) =zatęsknić
Czech 228 a Czech
zegar|-ek 24 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce <niski =obniżać ~VRB:ić #make|low
singiel 660 single person; single (record)
lis 301 fox; sly person
z-|głaszać 6 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf
oblicze 551 face (literary); (w obliczu) in the face of
słychać 43 can be heard; (co słychać?) how are things? <słyszeć
geni|-alny 5 brilliant, of genius <geniusz ~ADJ:ny
dziecięc|-y 29 children’s, child’s; childlike <dziecko
róża 27 rose
wilk 68 wolf
senat 9 senate, upper house of parliament
do-|ceniać 6 to appreciate, to value <docenić =docenić ~ASP:ipf
drewno 187 wood, timber
stres 4 stress
za-|burz|-enie 2 disorder <zaburzyć ~NOM:vn
mazowie|-cki 12 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 47 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 7 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 12 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 2 conscience
po-|starać 347 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 2 equipment <wyposażyć ~NOM:vn
remont 9 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 29 feminine, female, women’s <kobieta
kwalifik|-acja 1 qualification <kwalifikować
poeta 129 poet
dystans 186 distance; detachment, reserve
święt|-ować 11 to celebrate <święto
u-|rodz|-enie 2 birth <urodzić ~NOM:vn
obiecać 330 to promise =obiecywać
Wojciech 73 a first name
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
z-|dążyć 787 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 16 to beg, to implore
do-|jś|-cie 22 access, approach <dojść ~NOM:vn
u-|kry|-cie 22 hiding, concealment <ukryć ~NOM:vn
okręt 9 ship, warship
morda 28 muzzle, snout; gob (rude)
banda 28 gang, bunch
Mikołaj 309 a man’s name; Santa Claus
polować 104 to hunt (for: na) =upolować
federacja 1 federation
łapa 7 paw; hand, mitt (informal)
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 23 scandal, shady affair
akceptować 11 to accept, to approve =zaakceptować
Francuz 63 Frenchman <Francja
korzeń 95 root
po-|z-|o-|staw|-ić 42 to leave, to leave behind <zostawić =pozostawiać #behind
sól 672 salt
moralny 5 moral
lokal 45 premises; bar, restaurant
końc|-owy 0 final, closing <koniec ~ADJ:owy
oper|-ator 32 operator (of a machine, a camera, a network) <operować #|one who
postrzegać 6 to perceive, to see (as: jako) <postrzec =postrzec
u-|zależ|-n|-ić 41 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
terror|-ysta 61 terrorist <terror
u-|grup|-owanie 2 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 1 review (of a book, a film)
pasja 1 passion
u-|ży|-tek 21 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 2 requirement <wymagać ~NOM:vn
domagać 66 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
zwyczaj 51 custom, habit
sam|-o-|dziel|-ny 5 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 772 to run out, to be missing <braknąć =brakować
kolor|-owy 38 colourful, coloured <kolor ~ADJ:owy
dar 26 gift; talent
puścić 76 to let go, to release; to play (music) =puszczać
przy-|czyn|-ić 212 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 705 bag
Gdynia 30 Gdynia (a port city)
do-|tykać 6 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 2 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 164 to praise; (się) to boast, to show off =pochwalić
korporacja 1 corporation, large company
gol 297 goal (in sport)
ob-|razić 90 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
echo 238 echo
taśma 7 tape, band; (conveyor) belt
bad|-awczy 29 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 20 epoch, era, age
róż|-owy 38 pink <róża ~ADJ:owy
prze-|szkod|-a 83 obstacle, hindrance <przeszkodzić ~NOM:zero
wielkopols|-ki 12 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
kosmos 4 outer space, cosmos
akademi|-cki 12 academic, university <akademia ~ADJ:ski
na-|ruszyć 15 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przeciętny 5 average, ordinary, mediocre
wy-|różn|-ić 41 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
fabuła 115 plot, story (of a film or book)
referendum 55 referendum
inspir|-acja 1 inspiration <inspirować
Bydgoszcz 276 Bydgoszcz (a city in Poland)
magia 1 magic
wy-|woł|-ywać 58 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 6 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 347 to manage (to do something)
serwer 74 server (computer)
toleran|-cja 1 tolerance <tolerować
Białystok 393 Białystok (a city in eastern Poland)
biblia 1 the Bible
żałos|-ny 121 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 1 closing down, liquidation, removal <likwidować
lew 516 lion
za-|łoż|-yciel 139 founder <założyć ~SFX:agent
za-|prosz|-enie 2 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
olej 563 oil (for cooking, for an engine)
równ|-ość 8 equality <równy ~SFX:osc
elita 19 elite
z-|muszać 6 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
przed-|się|wziąć 619 to undertake <wziąć #before|self|take
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 65 marshal; speaker (of parliament)
ster|-ować 11 to steer, to control <ster
polec|-enie 2 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over|master
doba 162 24 hours, day and night; era
wy-|różniać 6 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf
za-|bez-|piecz|-enie 2 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 1 ideology
dieta 19 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
zbior|-nik 18 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 2 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 2 accusation, charge <oskarżyć ~NOM:vn
publiczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 542 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 139 (insulting) moron, idiot
start|-ować 36 to start, to take off; to compete <start =wystartować
aktualiz|-acja 1 update, updating <aktualizować
nastolat|-ka 3 teenager (a girl) <nastolatek ~SFX:fem
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 97 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 22 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 6 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~ADJ:ny
zmierzać 16 to head (for: do), to aim
feder|-alny 0 federal <federacja ~ADJ:ny
od-|dych|-ać 16 to breathe <dech =odetchnąć #(faded)||(verb)
pra|-nie 2 laundry, washing <prać ~NOM:vn
zwyczaj|-ny 5 ordinary, usual, common <zwyczaj ~ADJ:ny
kiepski 12 lousy, poor, bad
Karol 73 a man’s name
przysięgać 40 to swear, to vow <przysiąc =przysiąc
delikatny 5 delicate, gentle
osobny 0 separate
u-|kraść 360 to steal <kraść =kraść ~ASP:pf
ze-|rwać 108 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
świąt|-ynia 132 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 6 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 27 the left (in politics) <lewy #|thing
gala 1 gala, awards ceremony
nud|-ny 5 boring, dull <nuda ~ADJ:ny
masło 303 butter
mit 9 myth
u-|stanowić 158 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
sam|-o-|rząd 25 local government, self-government <rząd ~CMP:compound #self||government
logika 20 logic
rocz|-ek 638 first birthday; a year old <rok ~DIM:m
miecz 57 sword
rol|-nicz|-y 29 agricultural, farming <rolnik
szkod|-liwy 38 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~ADJ:ny
komunikat 9 announcement, message <komunikować
kalendarz 57 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~ADJ:ny
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 30 imagination <wyobrazić #||(noun)
ras|-izm 4 racism <rasa
wstydz|-ić 329 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 19 rocket, missile; (tennis) racket
Aleksander 221 a man’s name
rock 18 rock (music)
interwen|-cja 1 intervention <interweniować
roz-|ryw|-ka 3 entertainment, fun, pastime <rozrywać ~NOM:ek
nie-|bez-|piecz|-eństwo 14 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
za-|oferować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 6 to suspect
redak|-cja 1 editorial office, editors; editing <redagować
zatoka 20 bay, gulf; sinus
sława 7 fame; celebrity
imperium 55 empire
Donald 149 a man’s name
tajemn|-icz|-y 29 mysterious <tajemnica
ginąć 296 to perish, to be killed; to get lost =zginąć
radzie|-cki 12 Soviet <rada ~ADJ:ski #council
agresja 1 aggression
kolacja 1 supper, evening meal
po-|mor|-ski 12 Pomeranian, of Pomerania <Pomorze ~ADJ:ski #along|sea
Toruń 95 Toruń (a city)
obchód 60 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 37 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 22 back (of a chair); support <oprzeć ~NOM:vn
z-|dziw|-ić 42 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
sol|-ić 671 to salt <sól =posolić #|(verb)
Aleksandra 270 a first name
cywilizacja 1 civilisation
transmis|-ja 1 broadcast, transmission <transmitować #|(noun)
kumpel 509 mate, pal
reprezent|-ant 35 representative; (national) team player <reprezentować #|one who
sław|-ny 5 famous <sława ~ADJ:ny
prze-|widzieć 623 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 7 alternative
współ-|czuć 229 to feel sorry for, to sympathise with <czuć #together
za-|baw|-ka 3 toy <zabawa #||thing
za-|twierdzić 47 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 23 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 33 farmer; host, landlord
minimum 55 minimum, at least
strzała 115 arrow
personel 45 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 2 demand <żądać ~NOM:vn
mijać 6 to pass, go by <minąć =minąć
szafa 7 wardrobe, cupboard
arena 7 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
od-|dal|-ić 39 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
pań|-ski 12 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 81 a first name
o-|siągać 6 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 2 report, account <sprawa ~CMP:compound #matter||give
do-|staw|-ca 37 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 19 a first name
ego 62 ego
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
prze-|słucha|-nie 2 interrogation, hearing; audition <przesłuchać ~NOM:vn
za-|skak|-iwać 91 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
o-|puszczać 6 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
era 23 era, age
u-|szkodz|-enie 2 damage <uszkodzić ~NOM:vn
kryterium 55 criterion
we-|zwa|-nie 2 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 58 to compare <porównać =porównać ~ASP:ipf
dusić 194 to strangle; to stew; (się) to choke =udusić
smak|-ować 36 to taste, to taste good <smak =posmakować
Maciej 73 a first name
architekt|-ura 23 architecture <architekt #|-ure
bój 85 battle, combat
papieros 99 cigarette <papier
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
wesel|-e 64 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 433 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 1 Ireland
tabletka 3 tablet, pill
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
sowiecki 12 Soviet (often disapproving)
motyw|-acja 1 motivation <motywować
chmura 23 cloud
gwarantować 11 to guarantee =zagwarantować
skandal 45 scandal, outrage
zamknię|-cie 22 closing, closure <zamknąć ~NOM:vn
po-|patrzyć 109 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
archiwum 55 archive, archives
dominować 36 to dominate, to prevail =zdominować
laptop 128 laptop
rzadki 133 rare; thin, runny, sparse
kraść 502 to steal =ukraść
pensja 1 salary, pay
za-|bronić 87 to forbid, to ban <bronić =zabraniać #shut
zaleta 19 advantage, virtue, good point
prawd|-o-|podob|-ny 5 probable, likely <prawda ~CMP:compound #truth||like
histor|-yk 17 historian <historia #|one who
gardło 114 throat
pierścień 95 ring
prysznic 616 shower (in a bathroom)
poezja 1 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
nie-|poko|-ić 544 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
strzel|-ić 39 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 28 a woman’s name
lustro 119 mirror
po-|grzebać 126 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
inteligencja 1 intelligence; intelligentsia
awans 186 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
krytycz|-ny 5 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 28 poverty; trouble
fantastyczny 5 fantastic, wonderful; imaginary
smutek 21 sadness, sorrow
kar|-ać 486 to punish <kara =ukarać #|(verb)
zł|-ośc|-ić 800 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
nie-|wol|-nik 17 slave <niewola ~SFX:nik
Tadeusz 81 a man’s name
trój|-ka 3 three, number three; group of three <trzy #|thing
mobilny 5 mobile
biologia 1 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
za-|ginąć 219 to go missing, to get lost <ginąć =ginąć #away
absolwent 35 graduate, former student
wy-|starcz|-ający 29 sufficient <wystarczać ~PART:acy
łaska 20 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sond|-aż 71 opinion poll, survey <sondować #|-age
zł|-ość 8 anger, spite <zły ~SFX:osc
za-|nie-|czyśc|-ić 76 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
z-|nikać 16 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 62 anime (Japanese animation)
sojusz 670 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 3 loan <pożyczyć ~NOM:ek
puszcza 27 primeval forest, wilderness
warzywo 14 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 196 negotiations, talks <negocjować #|-tion
indyj|-ski 12 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 5 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
za-|liczyć 15 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
pierwot|-ny 5 original, primary; primeval <pierwszy ~ADJ:ny
koszula 1 shirt
olbrzym|-i 46 huge, gigantic <olbrzym
kolumna 7 column; loudspeaker
szkodz|-ić 240 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 634 councillor <rada ~ADJ:ny #council
o-|strzec 232 to warn (of: przed) <strzec =ostrzegać #(faded)
po-|gadać 116 to have a chat <gadać =gadać #a while
szczegół|-owy 38 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 2 issue, question, problem
słuszny 5 right, fair, justified
transakcja 1 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
informatyka 20 computer science, IT
Portugalia 1 Portugal
wyraź|-ny 5 clear, distinct <wyrazić ~ADJ:ny
s-|kontaktować 180 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 6 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 2 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 604 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 58 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 2 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
ląd|-ować 36 to land <ląd =wylądować
rudy 310 ginger, red-haired, reddish-brown
atrakc|-yjny 5 attractive <atrakcja ~ADJ:ny
ścigać 6 to chase, to pursue; (się) to race
skarga 49 complaint
dziesiąt|-ka 3 ten, number ten; (plural) dozens <dziesięć #|thing
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produkować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 12 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 3 cube; ankle; dice <kość ~DIM:fn
sfera 23 sphere, area
trag|-iczny 5 tragic <tragedia ~ADJ:ny
pieśń 584 song (solemn or traditional), hymn
grosz 57 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 2 study, paper; working out <opracować ~NOM:vn
Edward 149 a man’s name
sprawować 11 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
głos|-ić 194 to proclaim, to preach <głos #|(verb)
Smoleńsk 18 Smolensk (a city in Russia)
dyskutować 11 to discuss, to debate =przedyskutować
Stefan 44 a man’s name
wład|-ca 37 ruler, sovereign <władać ~SFX:agent
zlec|-enie 2 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 2 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 1 integration <integrować
Ukrain|-iec 201 Ukrainian (a man) <Ukraina ~SFX:inhab
o-|rzec 566 to rule, to pronounce (in court) <rzec =orzekać #done
z-|walczać 6 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf
kolonia 1 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 49 a woman’s name
męcz|-yć 78 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 2 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 42 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 1 orientation; sense of direction <orientować
centrala 1 headquarters, head office; switchboard
łańcuch 147 chain
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 1 pressure
Argentyna 7 Argentina
turyst|-yka 20 tourism <turysta #|-ics
technolog|-iczny 0 technological <technologia ~ADJ:ny
plemię 340 tribe
Rafał 170 a man’s name
sprzątać 6 to clean, to tidy up, to clear away =posprzątać
brzydki 133 ugly; nasty, bad
Iran 4 Iran
legia 1 legion (as in the French Foreign Legion)
u-|czc|-iwy 38 honest, fair <uczcić #||(adjective)
konwencja 1 convention
wy-|puścić 76 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 5 hungry <głód ~ADJ:ny
aktor|-ka 3 actress <aktor ~SFX:fem
polic|-yjny 0 police (car, officer) <policja ~ADJ:ny
ze-|psuć 142 to break, to spoil, to ruin <psuć =psuć ~ASP:pf
kra|-ina 7 land, region <kraj #|(noun)
za-|silać 6 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf
pod-|sum|-owa|-nie 2 summary <podsumować ~NOM:vn
chwał|-a 115 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 6 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 1 discrimination <dyskryminować
z-|badać 31 to examine, to investigate, to test <badać =badać ~ASP:pf
prześladować 11 to persecute, to harass, to haunt
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 216 threshold, doorstep
Węgier 728 Hungarian (a man)
sport|-owiec 106 sportsman, athlete <sportowy ~SFX:agent
cytować 11 to quote, to cite =zacytować
legalny 5 legal, lawful
totalny 0 total, complete
liberal|-ny 5 liberal <liberał ~ADJ:ny
ambasador 384 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 57 corridor, hallway
skała 115 rock, crag
grzyb 301 mushroom, fungus
od-|czuwać 6 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 2 expression <wyrazić ~NOM:vn
brud|-ny 5 dirty <brud ~ADJ:ny
za-|tytułować 93 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 1 cola
do-|puścić 76 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 51 privilege
cen|-ić 405 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
gór|-ski 12 mountain-, of the mountains <góra ~ADJ:ski
po-|pełniać 6 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf
portret 9 portrait
junior 32 junior (in sport or a firm)
przy-|zwycza|-ić 249 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
kontynent 9 continent
Mariusz 81 a man’s name
psycholog 631 psychologist <psychologia
instal|-acja 1 installation; wiring, pipework <instalować
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
o-|płacać 6 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
agres|-ywny 5 aggressive <agresja ~ADJ:ny
Agnieszka 3 a first name
regul|-arny 5 regular <reguła ~ADJ:ny
za-|mieścić 76 to publish, to post, to place <mieścić =zamieszczać #to a place
paznokieć 318 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 5 lovely, pretty
kuzyn 63 cousin
za-|liczać 6 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 371 to punish <karać =karać ~ASP:pf
wykonaw|-ca 37 performer; contractor <wykonać ~SFX:agent
Antoni 387 a man’s name
ob-|sług|-iwać 91 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 24 sack, bag <wór ~DIM:m
na-|rusz|-enie 2 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 55 laboratory, lab
dot|-acja 1 subsidy, grant <dotować
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
waluta 19 currency
domena 7 domain, field; (internet) domain
gest 80 gesture
gust 473 taste (what one likes)
ropa 7 crude oil, petroleum; pus
po-|dziwiać 6 to admire <dziwić #(faded)|wonder
wóz|-ek 24 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~ADJ:ny
o-|cal|-ić 39 to save, rescue <cały =ocalać ~VRB:ić #make
komun|-ista 61 communist <komunizm
chęt|-ny 5 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 82 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 60 circumference; circuit; district <obwodzić ~NOM:zero
potwór 607 monster
kształc|-ić 152 to educate, train <kształt =wykształcić #|(verb)
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 19 a woman’s name
biolog|-iczny 0 biological <biologia ~ADJ:ny
prze-|ję|-cie 22 takeover; excitement <przejąć ~NOM:vn
przed|-ni 46 front, at the front <przód #|(adjective)
zdrad|-a 28 betrayal, treason; infidelity <zdradzić
łódz|-ki 12 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 2 arrest <aresztować ~NOM:vn
wisieć 738 to hang
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
wz-|górz|-e 64 hill <góra #up
Litwa 7 Lithuania
od-|czuć 142 to feel, to sense <czuć =odczuwać #back
nerw 4 nerve
kult 9 cult, worship
van 99 van, people carrier
końc|-ówka 3 ending, final part; tip <końcowy
sprawiedliwy 38 just, fair
ankieta 19 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 19 fleet
docierać 16 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 198 Rzeszów (a city in Poland)
marynar|-ka 3 jacket (of a suit); navy <marynarz #|thing
pieszy 105 walking, on foot; pedestrian
intencja 1 intention
bieżący 29 current; running (water)
wygod|-ny 5 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 105 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 2 pollution <zanieczyścić ~NOM:vn
Katarzyna 7 a first name
mięsień 323 muscle <mięso
piln|-ować 11 to guard, to watch over, to look after <pilny =przypilnować #diligent
gromadz|-ić 113 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 2 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 1 emigration, exile <emigrować
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 258 Opole (a city)
czekolada 28 chocolate
naczynie 2 dish, vessel, container
u-|sta|-l|-enie 2 finding, arrangement <ustalić ~NOM:vn
makijaż 71 make-up
filtr 272 filter
zezwolić 353 to permit, to allow =zezwalać
skraj|-ny 5 extreme; outermost <skraj ~ADJ:ny
szykować 11 to prepare, to get ready =przyszykować
za-|pal|-enie 2 inflammation <zapalić ~NOM:vn #starting|burn
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Szwajcaria 1 Switzerland
spektakl 45 performance, show, play
nagły 141 sudden, urgent
za-|mieszać 31 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
trawa 7 grass
tendencja 1 tendency, trend
wy-|buchnąć 754 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 101 girl (literary); (plural) girls
przekon|-ywać 621 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
randka 3 date (a romantic meeting)
zazdrośc|-ić 784 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
wart|-ości|-owy 38 valuable <wartość ~ADJ:owy
orzeł 567 eagle; (orzeł czy reszka) heads
Zbigniew 44 a man’s name
świade|-ctwo 14 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 12 Mexican <Meksyk ~ADJ:ski
figura 23 figure, shape; statue; chess piece
Bruksela 1 Brussels
antena 7 aerial, antenna; (na antenie) on air
po-|z-|o-|stawiać 6 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf
toaleta 19 toilet
mokry 206 wet
nagi 233 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 38 raw; strict, severe, harsh
gubernator 32 governor
praktycz|-ny 5 practical <praktyka ~ADJ:ny
inwest|-or 32 investor <inwestować #|one who
rezygn|-acja 1 resignation, giving up <rezygnować
krawędź 245 edge, brink
puszczać 6 to let go, to release; to play (music) <puścić =puścić
praw|-ica 27 the right (in politics) <prawy #|thing
kancelaria 1 law firm, office; chancellery
ś-|cis|-ły 366 strict, exact; close, tight <ścisnąć #||…-ed
intensywny 5 intensive, intense
Norwegia 1 Norway
konsum|-ent 35 consumer <konsumować #|one who
pita 19 pitta bread
gwaranc|-ja 1 guarantee, warranty <gwarantować #|(noun)
równ|-ać 40 to level, to equate; (się) to equal <równy =zrównać #|(verb)
deska 3 board, plank
izrael|-ski 12 Israeli <Izrael ~ADJ:ski
stara|-nie 2 effort <starać ~NOM:vn
smok 68 dragon
z-|nies|-ienie 2 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
ambasada 28 embassy
Ryszard 149 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 27 town house, old block of flats <kamień #|thing
generacja 1 generation
polka 3 polka (the dance)
tabela 1 table (of data), chart
wy-|płat|-a 19 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 2 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
duch|-owy 0 spiritual <duch ~ADJ:owy
klinika 20 clinic, teaching hospital
Olsztyn 50 Olsztyn (a city in north-east Poland)
ulegać 16 to give in, to yield; to undergo <ulec =ulec
Kazimierz 309 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 45 appeal; assembly, roll call
o-|późn|-ić 41 to delay, to hold up <późny =opóźniać ~VRB:ić #make
piłk|-ar|-ski 12 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
telefon|-iczny 0 telephone-, by phone <telefon ~ADJ:ny
traktowa|-nie 2 treatment <traktować ~NOM:vn
miano 14 name, title (formal)
burz|-yć 78 to demolish; to stir up <burza =zburzyć #|(verb)
zupa 7 soup
o-|la|-ć 257 to ignore, to not bother with (slang) <lać =olewać #all over
za-|mieszk|-iwać 91 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 72 cow
transfer 26 transfer
kilkaset 492 several hundred <kilka
czu|-ły 137 tender; sensitive <czuć #|…-ed
Sara 23 a woman’s name
cenzura 23 censorship
radykalny 5 radical, drastic
lek|-ar|-ski 12 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 49 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
zabytek 21 historic building, monument, relic
kanapka 3 sandwich
organizac|-yjny 0 organisational <organizacja ~ADJ:ny
promieni|-ować 36 to radiate <promień
lubel|-ski 12 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 44 a first name
instruk|-cja 1 instructions, manual <instruować
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dyscyplina 7 discipline; branch (of sport, science)
prze-|nies|-ienie 2 transfer <przenieść ~NOM:vn
wy-|twarzać 6 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
zapobiegać 16 to prevent <zapobiec =zapobiec
suka 20 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 27 cellar, basement <piwo #|thing
z-|różnicować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
dystrybu|-cja 1 distribution <dystrybuować
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 38 disgusting, revolting <obrzydzić ~ADJ:liwy
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
ciekaw|-ost|-ka 3 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
osa 7 wasp
smoleńsk|-i 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 27 crowd, throng, masses; (Rzesza) Reich
Joanna 7 a first name
marketing 13 marketing
z-|włok|-a 20 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
romantyczny 5 romantic
komenda 28 command; police headquarters
Kijów 198 Kyiv
troska 20 care, concern, worry
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
po-|wiad|-om|-ić 42 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
okup|-acja 1 occupation (by an army) <okupować
za-|sad|-niczy 29 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 2 vocation, calling; call-up <powołać ~NOM:vn
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
ob-|alić 39 to overthrow, topple; to refute <walić =obalać #over|knock down
miękki 133 soft
Słowacja 1 Slovakia
śmierdzieć 698 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 7 window pane, sheet of glass
Małgorzata 19 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 5 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 33 genius
płuco 238 lung
pod-|wyż|-ka 3 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
od-|set|-ek 24 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
wyzwolić 768 to liberate, to free, to release =wyzwalać
bad|-acz 33 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 23 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 2 hunt, hunting <polować ~NOM:vn
tarcza 27 shield; target; dial, disc
Roman 44 a man’s name
czapka 3 cap, hat
koszmar 26 nightmare
etniczny 0 ethnic
ture|-cki 12 Turkish <Turek ~ADJ:ski
portfel 135 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 2 suspension <zawiesić ~NOM:vn
płaski 12 flat
marny 5 poor, meagre, miserable
kardynał 170 cardinal
notat|-ka 3 note, memo <notować ~NOM:ek
o-|strzeż|-enie 2 warning <ostrzec ~NOM:vn
kształt|-ować 11 to shape, form <kształt =ukształtować
raj 51 paradise
formuła 115 formula, set form of words
log|-iczny 5 logical <logika ~ADJ:ny
Austria 1 Austria
identyczny 0 identical
z-|mierz|-yć 15 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 144 excellent, superb, outstanding
wy-|wodz|-ić 113 to derive; (się) to come (from: z) <wodzić =wywieść #out
goły 53 naked, bare
tura 23 round (of voting, talks)
roz-|szerz|-enie 2 extension, widening <rozszerzyć ~NOM:vn
Belgia 1 Belgium
świadcz|-enie 2 benefit (payment), service <świadczyć ~NOM:vn #provide
kontynu|-acja 1 continuation; sequel <kontynuować
bohater|-ka 3 heroine; main character (a woman) <bohater ~SFX:fem
senior 32 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~ADJ:ny
promieni|-owa|-nie 2 radiation <promieniować ~NOM:vn
Serbia 1 Serbia
unij|-ny 0 EU-, of the European Union <unia ~ADJ:ny
po-|żegnać 31 to say goodbye to <żegnać =żegnać ~ASP:pf
czerpać 148 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 44 an Arab
Barcelona 7 Barcelona
psycholog|-iczny 0 psychological <psychologia ~ADJ:ny
paszport 9 passport
protokół 193 minutes, official report; protocol
gol|-ić 298 to shave <goły =ogolić ~VRB:ić
projekt|-ować 11 to design, to plan <projekt =zaprojektować #design
akcent 9 accent; stress, emphasis
Chicago 62 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 22 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~ADJ:ny
specyficzny 0 peculiar, distinctive, specific
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 6 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 1 execution; enforcement (of a debt) <egzekwować
brazylij|-ski 12 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 12 student-, students’ <student ~ADJ:ski
pudeł|-ko 52 box, small box <pudło ~DIM:fn
wy-|pełniać 6 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf
toreb|-ka 3 handbag; small bag, packet <torba ~DIM:fn
o-|czyśc|-ić 76 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 34 original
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
ze-|mst|-a 203 revenge <zemścić #|avenge
pielęgn|-iar|-ka 3 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 1 manipulation <manipulować
szkło 261 glass (the material)
opona 7 tyre
od-|czu|-cie 22 feeling, sensation <odczuć ~NOM:vn
kosz 57 basket, bin; basketball (informal)
ciekaw|-ić 417 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
świecić 311 to shine, to glow =zaświecić
skromny 5 modest, humble
za-|trzyma|-nie 2 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 12 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~ADJ:ny
po-|stanow|-ienie 2 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 3 dose <dawać ~NOM:ek
rzym|-ski 12 Roman <Rzym ~ADJ:ski
krąż|-yć 102 to circle, circulate, go round <krąg #|(verb)
dochodz|-enie 2 investigation <dochodzić ~NOM:vn
smacz|-ny 5 tasty, delicious <smak ~ADJ:ny
uniwersalny 5 universal; all-purpose
za-|reagować 180 to react, to respond <reagować =reagować ~ASP:pf
Gabriel|-a 1 a woman’s name <Gabriel
robocz|-y 29 working, work; draft <robota
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
inspirować 11 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 149 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 65 ancestor, forefather <przód #|one who
kurtka 3 jacket
parking 13 car park
powiat|-owy 0 county, district <powiat ~ADJ:owy
Maryja 525 the Virgin Mary
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
za-|dbać 31 to take care (of: o), to see to <dbać =dbać ~ASP:pf
bez-|roboci|-e 64 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
ryj 176 snout (of a pig); mug, face (rude) <ryć
boles|-ny 121 painful, sore <ból ~ADJ:ny
tunel 45 tunnel
dzik 68 wild boar <dziki
za-|rob|-ek 21 earnings, pay <zarobić ~NOM:ek
witryna 7 website; shop window, display case
potęga 49 power, might
po-|godzić 592 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 28 advice, consultation <poradzić ~NOM:zero
na-|razić 90 to expose (to: na), put at risk <razić =narażać #|strike
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 2 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 5 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 12 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 44 guardian, carer, supervisor <opieka #|one who
Kamil|-a 484 a woman’s name <Kamil
kłócić 311 (się) to quarrel, argue =pokłócić
meta 19 finishing line, finish
tlen 4 oxygen
statystyk 17 statistician <statystyka
socjal|-ist|-yczny 0 socialist <socjalista ~ADJ:ny #social
prze-|sła|-nie 2 message (of a book, a film) <przesłać ~NOM:vn
jama 7 pit, den, burrow; cavity
wąż 725 snake; hose
głąb 457 depth, interior
moneta 19 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 246 bear
uderzać 6 to hit, to strike <uderzyć =uderzyć
s-|pełn|-ienie 2 fulfilment <spełnić ~NOM:vn
Gabriel 73 Gabriel
do-|rastać 16 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
nie-|pokój 545 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
tatu|-aż 71 tattoo <tatuować #|-age
rywal 139 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
za-|awans|-ować 10 to advance, to take further <awansować #done
z-|mniej|-sz|-ać 6 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 23 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 82 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 16 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~ADJ:ny
rywaliz|-acja 1 rivalry, competition <rywalizować
po-|mijać 6 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 724 narrow, tight
Artur 111 a man’s name
blok|-ada 28 blockade, block; lock <blokować #|(noun)
korek 24 cork, stopper; traffic jam
o-|głaszać 6 to announce, to declare <ogłosić =ogłosić ~ASP:ipf
charakter|-yzować 11 to characterise; (się) to be characterised by <charakter =scharakteryzować
hymn 4 anthem, hymn
homo|seksual|-ista 61 homosexual, gay man <homoseksualny
Karol|-ina 7 a woman’s name <Karol #|(noun)
panel 45 panel; panel discussion; laminate floorboard
za-|skocz|-enie 2 surprise <zaskoczyć ~NOM:vn
po-|mylić 39 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 83 freedom, ease
słowa|-cki 12 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~ADJ:ny
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniew 4 anger, wrath
gniazdo 460 nest; electric socket
Kamil 81 Kamil
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
zdraj|-ca 37 traitor <zdradzić ~SFX:agent
trwa|-nie 2 duration <trwać ~NOM:vn
Adrian 44 a man’s name
ów|czes|-ny 140 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 72 rebuilding, reconstruction <odbudować #||(noun)
ewentualny 0 possible, potential
słuchaw|-ka 3 (phone) receiver, earphone, headphone <słuchać ~NOM:ek
u-|kończ|-enie 2 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 105 the following, given below <poniżej #|of …
ław|-ka 3 bench; (school) desk <ława ~DIM:fn
wrażliwy 38 sensitive (to: na)
s-|przeciw|-ić 143 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 3 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 235 both (a man and a woman)
porno 185 porn, pornographic
minus 4 minus; drawback
z-|obo-|wiąza|-nie 2 commitment, obligation <zobowiązać ~NOM:vn
trząść 708 to shake; (się) to shiver, to tremble =zatrząść
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 154 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
po-|zdrow|-ić 158 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
Natalia 1 a woman’s name
po-|chwal|-ić 39 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 56 Congo
po-|mył|-ka 3 mistake; wrong number <pomylić ~NOM:ek
stypendium 55 scholarship, grant
tkwić 367 to be stuck, to stay; to lie (in: w)
błęd|-ny 5 wrong, mistaken <błąd ~ADJ:ny
skakać 661 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 57 copy (of a book), specimen
rura 23 pipe, tube
monitor|-ować 11 to monitor <monitor
ze-|chcieć 789 to want, to be willing, to care to <chcieć =chcieć #done
geografia 1 geography
kciuk 18 thumb
Laura 23 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~ADJ:ny
przy-|by|-cie 22 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 6 to hide, to put away; to bury =schować
konfederacja 1 confederation, confederacy
broda 83 beard; chin
muzułmań|-ski 12 Muslim <muzułmanin ~ADJ:ski
Kielce 151 Kielce (a city)
fotel 452 armchair, seat
zakazić 90 to infect, to contaminate =zakażać
s-|krzyż|-owa|-nie 2 crossroads, junction <skrzyżować ~NOM:vn
dywan 4 carpet, rug
mechanika 20 mechanics
strateg|-iczny 0 strategic <strategia ~ADJ:ny
nie-|praw|-da 28 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 99 yuan (the Chinese currency)
za-|szkodz|-ić 208 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 3 contribution, premium, membership fee <składać ~NOM:ek #together|put
pysz|-ny 5 delicious; proud, haughty <pycha ~ADJ:ny
stado 266 herd, flock
dostrzec 232 to notice, to spot =dostrzegać
narracja 1 narration, narrative
pachnieć 574 to smell (of something), to smell nice
śmiert|-elny 5 fatal, deadly, mortal <śmierć ~ADJ:ny
o-|pakować 10 to wrap up <pakować #all around
part|-yjny 0 party, of a political party <partia ~ADJ:ny
twierdz|-enie 2 claim; theorem <twierdzić ~NOM:vn
zrozumia|-ły 137 understandable, clear <zrozumieć #|…-ed
fakt|-yczny 0 actual, real <fakt ~ADJ:ny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 2 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 1 ammunition
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
za-|działać 116 to work, to take effect; to act <działać =działać ~ASP:pf
miś 533 teddy bear, bear
po-|święc|-enie 2 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 96 to move or take back; (się) to step back <cofać =cofać
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
psychologia 1 psychology
farba 7 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 39 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 2 permit, licence <zezwolić ~NOM:vn
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
sięgnąć 359 to reach (for: po; up to: do) =sięgać
śled|-czy 29 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 127 penis
ulga 49 relief; discount, (tax) allowance
korupcja 1 corruption
Kalifornia 1 California
strzel|-ec 682 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 3 vaccine <szczepić
ze-|staw|-ienie 2 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror
mafia 1 mafia
kreatyw|-ny 5 creative <kreować ~ADJ:ny
szyć 267 to sew =uszyć
kształc|-enie 2 education, training <kształcić ~NOM:vn
o-|pakowa|-nie 2 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
Henryk 153 a man’s name
wściek|-ły 141 furious, mad; rabid <wściec #|…-ed
o-|krąg|-ły 141 round <krąg #all around||…-ed
żeń|-ski 12 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 79 birth <narodzić #||(noun)
program|-ować 67 to program <program =zaprogramować
patriot|-yczny 0 patriotic <patriota ~ADJ:ny
marn|-ować 11 to waste <marny =zmarnować
ryż 51 rice
kola 1 cola
rozporządzenie 2 regulation, decree
seminarium 55 seminar; seminary (for priests)
Monika 20 a first name
po-|dążać 16 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 1 elimination; qualifiers (in the plural) <eliminować
panika 20 panic
gorącz|-ka 3 fever, temperature; frenzy <gorący #|thing
pust|-ynia 132 desert <pusty ~SFX:place #empty|place
brutalny 5 brutal, violent
ład|-unek 21 load, cargo; (electric) charge <ładować ~NOM:ek
regulować 11 to regulate, to adjust; to settle (a bill) =uregulować
zmagać 16 (się) to struggle, to grapple (with: z)
groź|-ny 5 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 1 documentation, records <dokumentować
ubogi 716 poor
wołać 6 to call, to shout =zawołać
puszka 3 tin, can
solidny 5 solid, sturdy; reliable
u-|sta|-l|-ać 6 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 12 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 294 pound (money or weight)
model|-ka 3 model (a woman) <model ~SFX:fem
komedia 1 comedy
atrakcja 1 attraction
dokona|-nie 2 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 7 Częstochowa (a city in Poland)
asyst|-ent 35 assistant <asystować #|one who
po-|ran|-ek 601 morning <ranek #(faded)
podejrz|-enie 2 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 62 Tokyo
pozór 75 (false) appearance; (na pozór) seemingly
dostrzegać 6 to notice, to see <dostrzec =dostrzec
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|notować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 3 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
do-|cen|-ić 87 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 1 demonstration, protest <demonstrować
architekt 35 architect
u-|spoko|-ić 157 to calm (down) <spokój =uspokajać #make||(verb)
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
koncern 4 large corporation, group
namiot 9 tent
wątroba 162 liver
horror 26 horror film, horror
traktat 9 treaty; treatise
giełda 28 stock exchange
o-|strzegać 6 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
Radom 260 Radom (a city in Poland)
prze-|prosić 92 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 21 kiss <pocałować ~NOM:ek
płat|-ek 24 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 609 insurgent, fighter in an uprising <powstanie ~SFX:agent
mord 25 murder
zapobiec 777 to prevent =zapobiegać
surow|-iec 136 raw material <surowy #|thing
karmić 130 to feed; to breastfeed =nakarmić
fotka 3 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
gałąź 453 branch, bough
od-|dech 555 breath, breathing <oddychać ~NOM:zero
plec|-ak 18 rucksack, backpack <plecy #|thing
komisarz 33 commissioner; police inspector
ciężar 26 weight, load, burden <ciężki
porucznik 17 lieutenant
terytori|-alny 0 territorial <terytorium ~ADJ:ny
nie-|cały 53 less than, not quite (a whole) <cały ~ADJ:neg
o-|minąć 124 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 290 twelve
ode-|zwać 556 (się) to speak up; to get in touch <zwać =odzywać #back
prze-|kształc|-ić 54 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
form|-alny 5 formal, official <forma ~ADJ:ny
po-|woł|-ywać 58 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 32 sponsor
testament 9 will (the document), testament
australij|-ski 12 Australian <Australia ~ADJ:ski
s-|chować 31 to hide, to put away <chować =chować ~ASP:pf
błoto 112 mud
za-|gini|-ony 97 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
małopols|-ki 12 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
ob-|liczyć 15 to calculate, work out <liczyć =obliczać #all around
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 31 to cheat, to deceive, to trick =oszukiwać
o-|garniać 16 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 3 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 17 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 73 parish priest
inwestować 11 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 16 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 91 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 1 breeding, rearing, growing <hodować #|(noun)
Indiana 7 Indiana (a US state)
sprzecz|-ny 5 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 25 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 5 dark, gloomy <mrok ~ADJ:ny
starczyć 109 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 418 thin, fine; weak
charytatywny 0 charity, charitable
mebel 154 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~ADJ:ny
małpa 7 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
zasnąć 379 to fall asleep =zasypiać
irytować 150 to irritate; (się) to get annoyed =zirytować
Hanna 7 a first name
automat|-yczny 0 automatic <automat ~ADJ:ny #automatic machine
wiel|-o-|let|-ni 46 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 29 food, grocery <spożywać #|||(adjective)
podłoże 343 ground, base; substrate; underlying cause
ogóln|-o-|pol|-ski 12 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 3 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 91 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
komora 242 chamber
przy-|bywać 16 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 141 distant, remote
uraz 4 injury, trauma <urazić
sankcja 1 sanction, penalty
u-|pewn|-ić 333 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
trud 25 effort, toil, hardship
monitor 74 monitor, screen
bariera 23 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 23 a first name
karma 7 animal feed, pet food; karma
wariant 9 variant, option
incydent 9 incident
olbrzym 63 giant
pod-|sumow|-ywać 253 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 5 diverse, varied <różny ~CMP:compound #different||kind
filozof 44 philosopher <filozofia
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 2 reinforcement <wzmocnić ~NOM:vn
średn|-ica 27 diameter <średni #middle|thing
od-|różn|-ić 333 to distinguish, to tell apart <różnić =odróżniać #away
za-|braniać 66 to forbid, to ban <zabronić =zabronić ~ASP:ipf
wrocław|-ski 12 of Wrocław <Wrocław ~ADJ:ski
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
kat 489 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
Kolumbia 1 Colombia
po-|ruszyć 15 to move; to raise (a subject) <ruszyć =poruszać #done|move
inspektor 32 inspector
z-|łoż|-e 343 deposit (of ore, gas) <złożyć #together|lay
u-|zupełn|-ić 41 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
moderniz|-acja 1 modernisation <modernizować
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
po-|zew 611 lawsuit, writ <pozwać ~NOM:zero
zdradzić 47 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 52 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 7 lamp, light
reżim 4 regime
wahać 16 (się) to hesitate; to vary, to fluctuate =zawahać
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
nasienie 541 seed; semen
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 23 lodgings, quarters
otwór 75 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~ADJ:ny
bal 51 ball (a formal dance)
rycerz 33 knight
ryzyk|-ować 103 to risk, to take a risk <ryzyko =zaryzykować
mechanik 17 mechanic <mechanika
pieprz 71 pepper (the spice)
woj 742 warrior (long ago)
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 26 measurement <mierzyć ~NOM:zero #done
półtora 612 one and a half <pół
demon 99 demon
prze-|mów|-ienie 2 speech <przemówić ~NOM:vn
Magdalena 7 a woman’s name
miss 293 beauty queen, Miss (as in Miss World)
klęska 20 defeat, disaster
klasyka 20 the classics
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
wół 744 ox
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geograf|-iczny 0 geographical <geografia ~ADJ:ny
ruina 7 ruin
są-|sied|-ni 46 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 44 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 1 verification, check <weryfikować
nastroić 157 to tune; to put in a mood =nastrajać
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~ADJ:ny
pseudonim 4 pseudonym, pen name, alias
przystojny 5 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 191 bath, bathing <kąpać #|(noun)
kryminalny 0 criminal; crime (novel, film)
duń|-ski 12 Danish <Dania ~ADJ:ski
form|-acja 1 formation; unit, group <formować
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 12 Czech <Czechy ~ADJ:ski
akcept|-acja 1 acceptance, approval <akceptować
lalka 3 doll
korzyst|-ny 5 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
program|-ista 61 computer programmer, software developer <program
sił|-ownia 30 gym, weights room <siła ~SFX:place
kompozy|-cja 1 composition <komponować
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~ADJ:ny
bunt 9 rebellion, revolt, mutiny
ideał 34 ideal, perfect example
miód 60 honey; mead
ogon 50 tail
klasyk 17 classic author; a classic (film, book)
pasmo 576 band, strand; (mountain) range; series
bab|-ka 3 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 6 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 2 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 3 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 12 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 79 apology, apologies <przeprosić #||(noun)
Krystyna 7 a woman’s name
świe|-cki 12 secular, lay <świat ~ADJ:ski
Sofia 1 Sofia (the capital of Bulgaria)
promień 95 ray, beam; radius
luka 20 gap
klawiat|-ura 23 keyboard <klawisz #|-ure
przerazić 90 to terrify, to horrify =przerażać
kubek 24 mug, cup
ranga 49 rank, status, importance
aleja 184 avenue, tree-lined path
t|-amt|-ejszy 105 local, of that place <tam #||of …
klasyfik|-acja 1 classification; ranking (in sport) <klasyfikować
artyst|-ka 3 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełniać 6 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf
Władysław 44 a man’s name
ob-|rad|-y 79 debates, proceedings <radzić #about|advise
identyfik|-acja 1 identification <identyfikować
szal|-eć 307 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
z-|u-|ży|-ć 142 to use up, to consume; to wear out <użyć =zużywać #done|(faded)|use
ikona 7 icon
trzydzieści 283 thirty
o-|późn|-ienie 2 delay <opóźnić ~NOM:vn
u-|względn|-ić 41 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 37 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 12 Swedish <Szwed ~ADJ:ski
dramat|-yczny 5 dramatic <dramat ~ADJ:ny
staż 71 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 11 to tolerate, to put up with
spisek 21 conspiracy, plot
u-|trudniać 6 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
strumień 95 stream
kapłan 63 priest
Afganistan 4 Afghanistan
okrutny 5 cruel
potomek 65 descendant
guma 7 rubber; chewing gum
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 11 to analyse <analiza =przeanalizować
awaria 1 breakdown, failure, outage
wiary|god|-ny 5 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 186 love affair; romance (novel)
po-|święcać 6 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf
etyka 20 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 7 visa
wóz 207 cart, wagon; car
baz|-ować 36 to be based (on: na), to rely (on: na) <baza
tyć 714 to put on weight =przytyć
refleksja 1 reflection, thought
politechnika 20 technical university
wydobyć 155 to extract, to get out; to mine =wydobywać
notować 11 to note down, take notes; to record =zanotować
u-|śmiechać 16 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 28 lift (in a building)
towarzy|-ski 12 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 26 monastery, convent
wkurzać 16 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 20 Greater Poland (the region around Poznań)
cioc|-ia 165 aunt, auntie <ciotka #|(noun)
efekt|-ywny 5 effective, efficient <efekt ~ADJ:ny
reportaż 71 feature, report, documentary
sonda 28 probe; quick opinion poll
bandyta 129 bandit, thug
kłót|-nia 30 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 369 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 3 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 52 desk <biuro ~DIM:fn
chata 19 cottage, hut; (slang) home
kontrowersja 1 controversy
podziękowa|-nie 2 thanks <podziękować ~NOM:vn
krw|-awy 38 bloody <krew #|full of …
trup 99 corpse, dead body
ciuch 147 (informal) garment; (plural) clothes
za-|sila|-nie 2 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 12 Latin <łacina ~ADJ:ski
kretyn 63 idiot, moron (an insult)
wy-|różn|-ienie 2 distinction, award <wyróżnić ~NOM:vn
dysponować 11 to have at one’s disposal
poduszka 3 pillow, cushion
pęknąć 259 to burst, to crack, to split =pękać
specjal|-izować 362 (się) to specialise (in: w) <specjalny =wyspecjalizować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 216 requirement <wymagać
frekwencja 1 attendance, turnout
strasz|-yć 78 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
rodzimy 0 native, home-grown, domestic
zgon 4 death (official)
wy-|kląć 374 to curse, to disown <kląć =wyklinać #out
trenować 11 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
wy-|ruszyć 215 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 58 to bring up, to raise <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~ADJ:ny
pióro 202 feather; fountain pen
owca 572 sheep
lord 149 lord
nacjonal|-ista 61 nationalist <nacjonalizm
certyfikat 9 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 3 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 21 duel; head-to-head contest <jeden #one by one||thing
przykry 335 unpleasant, upsetting, sad
zakaż|-enie 2 infection <zakazić ~NOM:vn
za-|miesza|-nie 2 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 140 love, romantic <miłość ~ADJ:ny
troll 706 troll
opiek|-ować 104 (się) to look after, to take care of <opieka =zaopiekować
Chile 62 Chile
tk|-anka 3 tissue (in the body) <tkać ~NOM:ek
inwazja 1 invasion
u-|jawniać 6 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf
pod-|wyż|-sz|-yć 590 to raise, to increase <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 1 Bulgaria
mater|-ialny 0 material, financial <materia ~ADJ:ny
formularz 57 form (to fill in)
milcz|-enie 2 silence <milczeć ~NOM:vn
jaskinia 132 cave
obsesja 1 obsession
od-|puścić 76 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 250 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
audycja 1 (radio) programme, broadcast
banan 128 banana
za-|grażać 16 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf
dąb 430 oak
kore|-ański 12 Korean <Korea ~ADJ:ski
wy-|rwać 108 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 23 orchestra, band
za-|strzec 232 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
śmiesz|-yć 699 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
psuć 229 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
s-|komentować 10 to comment on <komentować =komentować ~ASP:pf
zegar 74 clock
mord|-ować 11 to murder <mord =zamordować
o-|świat|-a 19 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 3 number one; the lowest school mark <jeden #|thing
Chorwacja 1 Croatia
siat|-ka 3 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 130 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić ~VRB:ić
oszus|-two 14 fraud, deception, cheating <oszust ~SFX:stwo
emitować 11 to emit; to broadcast; to issue (shares) =wyemitować
cyrk 13 circus
rozsądek 21 common sense, reason
srebro 119 silver (the metal)
prze-|sunąć 124 to move, to shift; to postpone <sunąć =przesuwać #across
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
opad 25 rainfall, snowfall, precipitation <opadać
Alan 44 a man’s name
po-|żądać 48 to desire, to lust after, to covet <żądać #(faded)
ustrój 85 (political) system
ironia 1 irony
zagłada 28 annihilation, extermination; the Holocaust
o-|skarżać 6 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
kanapa 7 sofa, couch
czwór|-ka 3 four, number four; group of four <cztery #|thing
ulot|-ka 3 leaflet, flyer <ulotny #|thing
Praga 49 Prague; also a district of Warsaw
zysk|-iwać 375 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
fascynować 150 to fascinate; (się) to be fascinated =zafascynować
do-|wiad|-ywać 167 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 11 to promote, to spread, to popularise =rozpropagować
litr 74 litre
mix 534 mix, mixture
za-|rządz|-ić 47 to order, to decree <rządzić =zarządzać #done
po-|kry|-cie 22 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 2 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 3 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 172 bath, bathtub
do-|rob|-ek 21 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 11 to load; to charge (a battery) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 12 Asian <Azja ~ADJ:ski
z-|łama|-nie 2 fracture, break <złamać ~NOM:vn
słodycz 77 sweetness; (in the plural) sweets <słodki
cywil 281 civilian
mundur 26 uniform (military, police)
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
prze-|myśl|-enie 2 reflection, thought <przemyśleć ~NOM:vn
Leszek 65 a man’s name
administr|-ator 32 administrator, manager <administrować #|one who
płaszcz 57 coat, overcoat, cloak
ląd|-owa|-nie 2 landing <lądować ~NOM:vn
ran|-ek 24 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 89 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 11 to test <test =przetestować
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
dwoje 235 two (children, or a man and a woman)
Miami 62 Miami
pakować 11 to pack, to wrap =spakować
stabilny 5 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~ADJ:ny
wzmianka 3 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
u-|miark|-ować 10 to moderate (umiarkowany: moderate) <miara #into shape
psychiatr|-a 630 psychiatrist <psychiatria
węzeł 730 knot; junction
laureat 35 prizewinner, laureate
wykon|-awczy 29 executive <wykonać #|(adjective)
podlas|-ki 12 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 44 a man’s name
set 655 set (in tennis, volleyball)
u-|sił|-ować 104 to try, to attempt <siła #(faded)
kombin|-acja 1 combination <kombinować #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 1 resignation, dismissal (from office)
płyt|-ka 3 tile, small plate <płyta ~DIM:fn #slab
łagodny 5 gentle, mild, soft
biedronka 3 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 14 management, leadership <kierownik ~SFX:stwo
rezerwa 7 reserve; reservation (coolness)
szaf|-ka 3 cupboard, cabinet, locker <szafa ~DIM:fn
głęb|-ia 30 depth, the deep <głęboki #|(noun)
z-|gub|-ić 42 to lose; (się) to get lost <gubić =gubić #done
liberał 170 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 64 mercy, compassion
ekonom|-ista 61 economist <ekonomia
komunizm 4 communism
patrol 45 patrol
farma 7 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
olimpiada 28 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 136 helicopter <śmigło
cebula 1 onion
wściec 753 (się) to get furious =wściekać
ode-|rwać 108 to tear off, to tear away <rwać =odrywać #off
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
wy-|słuchać 31 to listen to, to hear out <słuchać =wysłuchiwać #to the end
żołądek 24 stomach
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 155 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 2 marking, label <oznaczyć ~NOM:vn
kapelusz 57 hat (with a brim)
egip|-ski 12 Egyptian <Egipt ~ADJ:ski
tonąć 296 to sink; to drown =utonąć
za-|plecz|-e 89 back room; facilities; backing, support <plecy #behind
gleba 7 soil
trzy|-dziest|-y 69 thirtieth <trzydzieści
kurier 32 courier
ob-|raż|-enie 2 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 106 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 1 use, operation (of machines); exploitation <eksploatować
patriot|-yzm 4 patriotism <patriota
Watykan 4 the Vatican
pasta 203 paste (as in toothpaste), spread; polish
kura 23 hen
z-|gwałcić 54 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 3 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 11 to print <druk =wydrukować
bydło 114 cattle; (insulting) rabble
od-|mow|-a 72 refusal <odmówić ~NOM:zero
z-|jednocz|-enie 2 unification <zjednoczyć ~NOM:vn
kilogram 50 kilogram <gram
błogosławić 130 to bless =pobłogosławić
osłon|-a 7 cover, shield, protection <osłonić
niedziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
ob-|jawić 42 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
fantazja 1 fantasy, imagination; flair
opera 23 opera; opera house
chrzest 410 baptism, christening
cudzy 29 someone else’s, other people’s
taktyka 20 tactics
anim|-acja 1 animation <animować
druk 13 print, printing; printed form
ryć 267 to dig, to root; to carve
kabel 154 cable
ambicja 1 ambition
nie-|szczęście 22 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 72 buildings, development; built-in units <zabudować #||(noun)
prognoza 7 forecast, prediction
konsola 1 games console; control panel
Gruzja 1 Georgia (the country)
od-|po-|czyn|-ek 21 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 62 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 1 demonstration, rally <manifestować
po-|dwór|-ko 52 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 61 Nazi <nazizm
od-|dział|-ywać 252 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
szczepić 688 to vaccinate; to graft (a plant) =zaszczepić
mięs|-ny 140 meat, made of meat <mięso ~ADJ:ny
twór|-czy 29 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
u-|ży|-tk|-ować 11 to use, to make use of <użytek #(faded)|use
konsult|-acja 1 consultation <konsultować
męczen|-nik 17 martyr <męczyć ~SFX:nik
u-|świadom|-ić 42 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 23 dictatorship <dyktator #|-ure
gwałt|-owny 5 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 82 to fall ill (with: na) <chorować =chorować #starting
absurd 25 absurdity, nonsense
szacować 11 to estimate, to value =oszacować
prawidłowy 38 correct, proper
obserw|-ator 32 observer <obserwować #|one who
u-|względniać 6 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf
Wenezuela 1 Venezuela
beka 20 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 51 fat, grease <tłusty
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
pułapka 3 trap, snare
wyzwol|-enie 2 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 117 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 129 patriot
po-|zdrow|-ienie 2 greeting, regards <pozdrowić ~NOM:vn
żaba 7 frog
narc|-iar|-ski 12 ski, skiing <narciarz ~ADJ:ski
kawał 34 large piece; joke
Emma 7 a woman’s name
rajd 25 rally; group hike, trek; raid
po-|wiad|-om|-ienie 2 notification <powiadomić ~NOM:vn
kier|-ownica 27 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
zalecić 54 to recommend, to advise =zalecać
cesarz 33 emperor
komend|-ant 35 commander, chief (of police) <komenda #|one who
disco 62 disco (the music)
zoo 62 zoo
osiedlać 16 (się) to settle <osiedlić =osiedlić
nasiono 14 seed
holender|-ski 12 Dutch <Holender ~ADJ:ski
s-|króc|-ić 54 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 124 to leave out, to omit, to pass over <minąć =pomijać #over
generować 11 to generate, to produce =wygenerować
do-|wódz|-two 14 command; headquarters <dowódca ~SFX:stwo
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
okol|-iczny 0 local, nearby, neighbouring <okolica ~ADJ:ny #around
nie-|wola 1 captivity <wola ~ADJ:neg
dyspozy|-cja 1 disposal (as in at your disposal); order <dysponować
nerka 3 kidney; bumbag
automat 9 vending machine, automatic machine
taksówka 3 taxi
kora 23 bark (of a tree); cortex
członkow|-ski 12 member (as in member state) <członek ~ADJ:ski
mont|-aż 71 assembly, fitting; (film) editing <montować #|-age
świec|-a 27 candle <świecić
kres 4 end, limit
Palestyna 7 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 711 Turk <Turcja
piosen|-k|-ar|-ka 3 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 31 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 11 to be promoted; to promote <awans
satelita 652 satellite
motocykl 135 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~ADJ:ny
wydoby|-cie 22 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 804 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 426 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 9 export, exports
android 385 android (robot); Android (phone system)
Helena 7 a woman’s name
przy-|rod|-niczy 29 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 50 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 1 liking, fondness; sweetheart
motor 26 motorbike; motor, engine
czoł|-ówka 3 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~ADJ:ny
charakteryst|-yka 20 description, profile <charakter #|-ics
luz 4 slack, play; relaxed manner
od-|woł|-ywać 58 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetlać 6 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf
Julian 44 a man’s name
wy-|skoczyć 110 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
powódź 247 flood
za-|przeczać 16 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 57 plate
kropla 1 drop (of liquid)
Bielsko 56 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 5 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~ADJ:ny
u-|tracić 54 to lose <tracić =tracić #away
skrzynia 132 chest, crate; gearbox
Peru 62 Peru
mysz 276 mouse
Budapeszt 9 Budapest
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
u-|czc|-ić 331 to honour, to celebrate <czcić =czcić ~ASP:pf
garść 8 handful; cupped hand
po-|traw|-a 7 dish (food) <trawić #(faded)|digest
naiwny 5 naive
przy-|wieźć 255 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
s-|kojarzyć 15 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
pech 234 bad luck
klan 4 clan
od-|rzuc|-enie 2 rejection <odrzucić ~NOM:vn
na-|kręcić 54 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
specjaln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 6 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
garaż 71 garage
wy-|kończ|-yć 15 to finish off; to wear out <kończyć =wykańczać #to the end
wódz 743 chief, leader, commander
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
tutej|-szy 105 local, from here <tutaj #|of …
nakład 25 print run; (plural) expenditure <nakładać
internauta 129 internet user <internet
partner|-ski 12 partner, partnership; twin (town) <partner ~ADJ:ski
ratusz 57 town hall
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
Zakopane 775 Zakopane (a town in the Tatras)
za-|chwycić 54 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
za-|baw|-ić 143 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
za-|prze-|sta|-ć 373 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 5 damn, bloody <cholera ~ADJ:ny
trumna 172 coffin
chór 26 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
żegnać 6 to say goodbye (to), to see off =pożegnać
Szymon 44 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 19 a woman’s name
audio 185 audio
fantasy 293 fantasy (as a genre)
beton 4 concrete
o-|słab|-ić 42 to weaken <słaby =osłabiać ~VRB:ić #make
s-|twarzać 6 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 720 to see, to catch sight of
sanktuarium 55 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 341 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 107 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 87 to defend <bronić =bronić ~ASP:pf
skoczyć 110 to jump, to leap; to pop out (to a shop) =skakać
słoń 308 elephant
do-|finans|-ować 10 to subsidise <finansować #extra
gór|-nicz|-y 29 mining-, miners’ <górnik
reputacja 1 reputation
wy-|świetl|-ić 336 to display, to show, to project <światło =wyświetlać #out||(verb)
śn|-ić 367 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
czar|-ownic|-a 27 witch <czarownik
prowok|-acja 1 provocation; set-up, sting <prowokować
realia 322 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 25 homage, tribute
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 2 setting <ustawić ~NOM:vn
market 9 supermarket, large store
po-|witać 31 to welcome, to greet <witać =witać ~ASP:pf
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 6 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 1 illustration <ilustrować
smartfon 128 smartphone
nominować 67 to nominate
do-|nies|-ienie 2 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
inżynier|-ia 1 engineering <inżynier #|(noun)
innowacja 1 innovation
nudz|-ić 329 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 27 rainbow
brygada 28 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 20 power industry, energy sector <energia #|-ics
ląd 25 land (not sea)
prześladowa|-nie 2 persecution <prześladować ~NOM:vn
pilny 5 urgent; diligent, hard-working
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
u-|przedz|-ić 47 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|woł|-ywać 328 to call (for: do), urge <wołać ~ASP:ipf #onto
choinka 3 Christmas tree
szczur 166 rat
przy-|pomn|-ienie 2 reminder <przypomnieć ~NOM:vn
hipokryzja 1 hypocrisy
współ-|czu|-cie 22 compassion, sympathy <współczuć ~NOM:vn
imponować 150 to impress =zaimponować
informatyk 17 IT specialist, computer scientist <informatyka
rozległy 141 extensive, vast, wide-ranging
Auschwitz 51 Auschwitz (the Nazi German camp)
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 321 model, pattern, standard <wzór #|(noun)
opol|-ski 12 of Opole (a city and province) <Opole ~ADJ:ski
ogórek 280 cucumber, gherkin
za-|wał 34 heart attack <zawalić ~NOM:zero
po-|sł|-anka 3 member of parliament (a woman) <poseł ~SFX:fem
rezyden|-cja 1 residence, mansion <rezydować
kijow|-ski 12 of Kyiv <Kijów ~ADJ:ski
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
wagon 4 (railway) carriage, wagon
po-|gonić 593 to chase off; to hurry (someone) along <gonić =poganiać
o-|grodzić 47 to fence, to fence in <grodzić =ogradzać #around
dystrykt 9 district
zderzyć 110 (się) to collide, to crash (with: z) =zderzać
karet|-ka 3 ambulance <kareta ~DIM:fn
terror 26 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
recepta 19 prescription; recipe (for success)
w-|droż|-yć 15 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 65 little son, sonny <syn ~DIM:m
detektyw 63 detective
oszczędzać 6 to save, to economise; to spare <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 12 racist <rasista ~ADJ:ski
wy-|start|-ować 82 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 18 Płock (a city in Poland)
semestr 26 semester, term
naz|-ist|-owski 12 Nazi <nazista ~ADJ:ski
pomidor 597 tomato
z-|martw|-ić 42 to worry, to upset <martwić =martwić ~ASP:pf
pisowski 12 of PiS (the Law and Justice party)
o-|grzewać 6 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
trzęs|-ienie 2 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 2 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 23 hairstyle, haircut
projekt|-ant 35 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 6 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
urzęd|-owy 0 official <urząd ~ADJ:owy
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 91 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 75 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 2 concentration (of a substance)
satysfakcja 1 satisfaction
o-|chron|-iarz 33 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 110 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 153 grandson, grandchild
przy-|czyniać 16 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf
angażować 11 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
posterunek 21 police station; post (of a guard)
ambit|-ny 5 ambitious <ambicja ~ADJ:ny
kontuzja 1 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
sylwetka 3 figure, silhouette; profile
absurd|-alny 5 absurd, ridiculous <absurd ~ADJ:ny
w-|ciel|-ić 39 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
rościć 642 to claim, to lay claim (to: do)
petycja 1 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
parametr 26 parameter
roz-|walić 39 to wreck, to smash, to knock down <walić =rozwalać #apart
swobod|-ny 5 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
rewoluc|-yjny 0 revolutionary <rewolucja ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 3 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 1 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal) =wkurzać
prze-|bud|-owa 72 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 151 Gliwice (a city)
Petersburg 18 St Petersburg
zgadnąć 358 to guess =zgadywać
blizna 100 scar
do-|finans|-owa|-nie 2 subsidy, funding <dofinansować ~NOM:vn
biografia 1 biography
transform|-acja 1 transformation <transformować
saudyjski 12 Saudi, Saudi Arabian
feminist|-ka 3 feminist (a woman) <feminista ~SFX:fem
po-|sunąć 124 to move, to push along; (się) to advance <sunąć =posuwać #along
materia 1 matter, substance
nad-|u-|ży|-ć 156 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
emeryt|-alny 0 retirement-, pension- <emerytura ~ADJ:ny
algorytm 4 algorithm
reporter 32 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 54 to encourage <chęć =zachęcać #starting||(verb)
molestować 168 to harass, molest
sarkazm 4 sarcasm
s-|późn|-ić 41 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
obszerny 5 extensive, spacious
Arabia 1 Arabia
o-|świetl|-ić 336 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
urok 13 charm; spell
czuwać 16 to keep watch (over: nad), to stay awake
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
gęba 456 (informal) mouth, mug
siać 657 to sow, to spread =posiać
ciotka 3 aunt
jedn|-o-|lit|-y 59 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 5 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 14 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 23 digit, figure
Islandia 1 Iceland
teoret|-yczny 0 theoretical <teoria ~ADJ:ny
horyzont 9 horizon
czaszka 3 skull
Alicja 1 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
s-|chronić 212 (się) to take shelter, to take refuge <chronić =chronić #done
za-|skak|-ujący 29 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 74 helicopter
dekor|-acja 1 decoration; (stage) scenery <dekorować
tłusty 86 fatty, greasy, fat
nad-|u-|ży|-cie 22 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 45 football
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 80 pretext, excuse
weteran 63 veteran
narzeczony 97 fiancé; (narzeczona) fiancée
ciast|-eczko 52 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
brąz 4 brown (the colour); bronze
seks|-owny 5 sexy <seks ~ADJ:ny
jawić 479 (się) to appear (as)
perfumy 79 perfume
rezygnować 104 to give up, to resign (from: z) =zrezygnować
policzek 596 cheek; slap in the face
melodia 1 melody, tune
prostytutka 3 prostitute
bra|-ctwo 14 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 20 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 23 candidacy, nomination <kandydat #|-ure
bud|-ka 3 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 1 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~ADJ:ny
Elżbieta 19 a woman’s name
pedofil 281 paedophile
wz-|mac|-n|-iać 6 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 68 rabbit <król #|little
organ|-iczny 0 organic <organ ~ADJ:ny
święc|-ić 152 to bless; to celebrate <święty =poświęcić ~VRB:ić
wy-|walić 39 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
s-|formułować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
za-|mieszczać 48 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 12 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 211 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 286 grain, seed, bean
do-|kończ|-yć 15 to finish, to complete <kończyć =dokańczać #to the end
Patryk 153 a man’s name
maraton 4 marathon
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
Nina 7 a woman’s name
epidemia 1 epidemic
pająk 68 spider
duet 9 duet, duo
wy-|musić 92 to force, to extort <musieć =wymuszać #out
wizualny 0 visual
korpus 4 trunk (of the body); corps; corpus
grzywna 172 fine (penalty)
Hollywood 304 Hollywood
zalec|-enie 2 recommendation <zalecić ~NOM:vn
upał 34 heat, hot weather
o-|płacić 54 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 90 to infect; (się) to catch (an illness) =zarażać
grypa 7 flu, influenza
luź|-ny 5 loose; relaxed, casual <luz ~ADJ:ny
tortura 23 torture
koment|-ator 32 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 29 legal, law (studies, firm) <prawnik #law
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
definiować 11 to define =zdefiniować
deleg|-acja 1 delegation; business trip <delegować
Agata 19 a woman’s name
adapt|-acja 1 adaptation; conversion (of a building) <adaptować
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
ołtarz 57 altar
u-|chwalić 39 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 33 volunteer
pis|-ar|-ka 3 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 2 idea, notion <wyobrazić ~NOM:vn
suknia 30 gown, (long) dress
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 26 charm, spell; (plural) magic
plastik 13 plastic
racjonalny 5 rational, reasonable
mgła 226 fog, mist
rad|-os|-ny 121 joyful, cheerful, happy <radość ~ADJ:ny
oszust 570 cheat, fraudster, con man
bluza 7 sweatshirt, hoodie
na-|ruszać 6 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 2 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 2 claim <rościć ~NOM:vn
na-|głów|-ek 24 headline, heading <głowa #on||thing
pysk 18 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 571 insect
chirurg 406 surgeon
pięćdziesiąt 169 fifty
rondo 266 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 7 cabin, cubicle, booth
dzielny 5 brave, courageous
zdradzać 6 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksploz|-ja 1 explosion <eksplodować #|(noun)
u-|trudn|-ić 41 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
prze-|twarzać 6 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 36 to shock <szok =zaszokować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 34 ritual
o-|czyszczać 6 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf
cegła 226 brick
deklarować 11 to declare, to pledge =zadeklarować
mod|-ny 5 fashionable, trendy <moda ~ADJ:ny
kocioł 496 boiler, cauldron
opozyc|-yjny 0 opposition (party, politician) <opozycja ~ADJ:ny
śledź 246 herring
u-|sprawiedliw|-ić 42 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 134 sledgehammer
wy-|kluczać 6 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf
uroczysty 86 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 1 migration <migrować
mini|-ony 97 past, last, bygone <minąć ~PART:ny
dziewica 27 virgin
wy-|twór|-nia 30 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 32 instructor <instruować #|one who
rebeli|-ant 35 rebel, insurgent <rebelia #|one who
kibel 154 toilet, bog (informal)
pan|-owa|-nie 2 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 12 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 87 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 274 bonus
mnich 228 monk
komuna 7 communist regime (informal); commune
na-|pędzać 6 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 6 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 2 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
plama 7 stain, spot
Tarnów 198 Tarnów (a city)
gołąb 463 pigeon, dove
benzyna 7 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 166 mosquito
brzm|-ienie 2 sound, tone; wording <brzmieć ~NOM:vn
na-|lot 9 air raid, (police) raid; coating <lot
korekta 19 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 288 to allow, to permit (mostly: dozwolony) =dozwalać
za-|jś|-cie 22 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 762 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 58 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 226 needle
Pakistan 4 Pakistan
zjadać 6 to eat, to eat up <zjeść =zjeść
dąż|-enie 2 striving, pursuit <dążyć ~NOM:vn
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
elektronika 20 electronics
rob|-ot|-nicz|-y 29 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 51 rent
do-|gadać 31 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 63 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 9 ceiling
obojętny 5 indifferent; neutral
witamina 7 vitamin
s-|przeciwiać 16 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf
o-|mijać 6 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 72 extension, expansion, development <rozbudować #||(noun)
bestia 1 beast, monster
szerz|-yć 78 to spread, to propagate <szeroki ~VRB:ić
rozmaity 144 various, all sorts of
dam|-ski 12 women’s, ladies’ <dama ~ADJ:ski
frytka 3 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 2 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 76 to let in, to admit <puścić =wpuszczać #in
amator 32 amateur; lover, fan (of something)
frajer 32 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 388 a woman’s name (short for Joanna)
represja 1 repression, reprisal
kul|-ka 3 small ball, bullet <kula ~DIM:fn
po-|chować 31 to bury; to hide away <chować =chować #done
detal 45 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 11 to register, to record <rejestr =zarejestrować
marihuana 7 marijuana, cannabis
po-|służ|-yć 215 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 2 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 6 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
na-|ślad|-ować 11 to imitate, copy <ślad #onto
ob-|licz|-enie 2 calculation <obliczyć ~NOM:vn
Floryda 28 Florida
wy-|nalaz|-ek 21 invention <wynaleźć ~NOM:ek
po-|liczyć 15 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 81 a man’s name
ob-|winiać 6 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf
nacjonalizm 4 nationalism
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
u-|ży|-tk|-owa|-nie 2 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 1 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 394 pale
szum 4 noise, hum; hype
bańka 390 bubble; (informal) a million
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
kwestion|-ować 11 to question, challenge <kwestia =zakwestionować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
inter-|akcj|-a 1 interaction <akcja #between
len|-iwy 38 lazy <leń #|(adjective)
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 55 podium, platform
granat 9 grenade; navy blue; pomegranate
dyplomacja 1 diplomacy
rejon|-owy 0 district, local <rejon ~ADJ:owy
po-|siad|-acz 33 owner, holder <posiadać ~SFX:agent
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 35 pensioner, retired person
przy-|bliż|-yć 15 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 7 a woman’s name
Teresa 7 a woman’s name
wice-|minister 221 deputy minister <minister #deputy
arka 3 ark (as in Noah’s ark)
argentyń|-ski 12 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 77 clothing (formal) <odziać #|dress|(noun)
za-|kłócić 54 to disturb, to disrupt <kłócić =zakłócać #done
pącz|-ek 24 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 91 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 12 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 42 to condemn =potępiać
szał 34 frenzy, rage, craze
dentysta 61 dentist
tenis 128 tennis
narząd 25 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~ADJ:ny
frakcja 1 faction, group (within a party)
przysługiwać 629 to be due (to), to be someone’s right
o-|grodz|-enie 2 fence <ogrodzić ~NOM:vn
durny 5 (informal) stupid, dumb
sałat|-ka 3 salad <sałata ~DIM:fn
bluz|-ka 3 blouse, top <bluza ~DIM:fn
ewaku|-acja 1 evacuation <ewakuować
elektorat 9 electorate, voters
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 3 female cat <kot ~SFX:fem
orzech 147 nut
kompromis 4 compromise
ser|-yjny 0 serial; mass-produced <seria ~ADJ:ny
biznesmen 63 businessman <biznes
s-|chron|-ienie 2 shelter, refuge <schronić ~NOM:vn
resort 9 ministry, government department
z-|nudz|-ić 47 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 7 diagnosis
ucz|-en|-nica 27 pupil, student (a girl) <uczeń #||woman
ogród|-ek 24 small garden; beer garden <ogród ~DIM:m
Wiedeń 735 Vienna
kaplica 27 chapel
ze-|jś|-cie 22 descent, way down <zejść ~NOM:vn
dzwon|-ek 24 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
czepiać 40 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 2 farewell <pożegnać ~NOM:vn
partner|-ka 3 partner (a woman) <partner ~SFX:fem
wz-|budzić 47 to arouse, to inspire, to cause <budzić =wzbudzać #up
Sydney 62 Sydney
gęsty 86 dense, thick (of soup, fog or hair)
pompa 7 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 6 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
roz-|liczyć 15 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
autonom|-iczny 0 autonomous <autonomia ~ADJ:ny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
wigilia 1 Christmas Eve; eve (of)
z-|walniać 6 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 99 ram; (informal) idiot
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
kark 13 back of the neck, nape
wy-|przedz|-ić 47 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
legend|-arny 0 legendary <legenda ~ADJ:ny
wy-|lecz|-yć 15 to cure, to heal <leczyć =leczyć ~ASP:pf
syryj|-ski 12 Syrian <Syria ~ADJ:ski
prorok 17 prophet
emigr|-ant 35 emigrant <emigrować #|one who
demokrat|-a 129 democrat <demokracja
prze-|mieszczać 6 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf
modyfik|-acja 1 modification <modyfikować
gonić 160 to chase, to run after
orbita 19 orbit
Mazury 79 Masuria (the lake region)
miedź 245 copper
browar 402 brewery; (slang) beer
skraj 51 edge, brink, verge
katar 26 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 6 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 1 reduction, cut <redukować
Krym 4 Crimea
za-|miesz|-ki 173 riots <zamieszać #all over|mix
po-|zwać 108 to sue, to take to court <zwać =pozywać #done
drink 68 (alcoholic) drink, cocktail
smog 13 smog
szmata 19 rag, cloth
po-|cał|-ować 82 to kiss <całować =całować ~ASP:pf
cząst|-ka 3 particle, small part <część ~DIM:fn
saga 49 saga
garnitur 26 suit (for a man)
zazdrość 8 envy, jealousy
kiełbasa 7 sausage
płód 60 foetus
preferen|-cja 1 preference <preferować
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 3 emptiness, void <pusty #|thing
rektor 32 rector, vice-chancellor (of a university)
s-|palać 6 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 1 grievance, resentment; claim
bilans 186 balance, balance sheet; overall result
jelito 112 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~ADJ:ny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 47 to reward, give a prize to =nagradzać
zazdros|-ny 121 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 99 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 70 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
małżonek 65 husband, spouse (formal)
Maroko 56 Morocco
win|-ić 737 to blame <wina #|(verb)
wy-|marzyć 370 to dream of, to dream up <marzyć #out
wy-|głos|-ić 92 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 1 inflation
po-|dar|-ować 10 to give (as a present) <darować =darować ~ASP:pf
epizod 25 episode, incident; bit part
Igor 111 a man’s name
za-|decydować 180 to decide, to determine <decydować =decydować #done
proporcja 1 proportion, ratio
infekcja 1 infection
fortuna 7 fortune
szef|-owa 182 boss (a woman) <szef ~SFX:fem
grzeczny 5 polite, well-behaved
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Georgia 1 Georgia (the US state)
ham|-ulec 241 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
naklej|-ka 3 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 7 curtain, screen, cover <zasłonić
pył 34 dust, powder
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
małżeń|-ski 12 marital, marriage <małżeństwo ~ADJ:ski
guzik 18 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 18 sensor, detector <czuć ~SFX:nik
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać #put on|tax
żon|-aty 59 married (of a man) <żona ~ADJ:aty #wife|having …
przysięg|-a 354 oath <przysięgać
pokrój 345 kind, sort, ilk (of person)
bagno 187 swamp, marsh; mess
od-|palić 39 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 95 core; (spinal) cord; root (of a word)
s-|po-|żyć 142 to consume, to eat (formal) <żyć =spożywać #done|(faded)
rejs 4 cruise, voyage; (scheduled) flight
tępy 38 blunt; dull; dim, stupid
manewr 26 manoeuvre
pirat 35 pirate
wice-|prezes 63 vice-president, deputy chairman <prezes #deputy
osob|-nik 17 individual, specimen <osobny ~SFX:nik
wierzch 70 top, upper side
klauzula 1 clause (in a contract)
lipa 7 lime tree; (slang) fake, dud
retoryka 20 rhetoric
po-|gotowi|-e 64 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 7 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 2 influence, interaction <oddziaływać ~NOM:vn
grill 467 barbecue, grill
zderz|-enie 2 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 2 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 30 cooperative, housing cooperative
sługa 666 servant
zgad|-ywać 167 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 7 curse <kląć
zapobiega|-nie 2 prevention <zapobiegać ~NOM:vn
lokat|-a 19 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
czterdzieści 283 forty
piosen|-k|-arz 33 singer <piosenka ~SFX:arz
domin|-acja 1 domination, dominance <dominować
Walia 1 Wales
rynk|-owy 0 market <rynek ~ADJ:owy
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
manipulować 11 to manipulate =zmanipulować
konfront|-acja 1 confrontation <konfrontować
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
procesor 74 processor (in a computer)
niniejszy 105 this, the present (in documents)
od-|zywać 40 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
obiektywny 5 objective
za-|walić 39 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 15 to entrust <wierzyć =powierzać #over
przy-|rost 80 increase, growth <przyrosnąć ~NOM:zero
moduł 34 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 9 cabaret, comedy show
beczka 3 barrel, cask
po-|kochać 31 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 1 isolation; insulation <izolować
satelit|-arny 0 satellite <satelita ~ADJ:ny
szczep|-ienie 2 vaccination <szczepić ~NOM:vn
kanadyj|-ski 12 Canadian <Kanada ~ADJ:ski
z-|równoważyć 15 to balance, to offset <równoważyć =równoważyć ~ASP:pf
fort 9 fort
deficyt 9 deficit, shortage
strzec 681 to guard, to protect; (się) to beware (of)
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 15 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 2 order, ordinance <zarządzić ~NOM:vn
Indonezja 1 Indonesia
jazz 4 jazz
ekologia 1 ecology, environmentalism
ob-|niżać 6 to lower, reduce <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 17 predecessor <poprzedni ~SFX:nik
koza 224 goat
z-|mieścić 350 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 119 nucleus, core; testicle
jeleń 308 stag, red deer; (informal) sucker
u-|przedz|-enie 2 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 22 consumption <spożyć ~NOM:vn
przeciw-|działać 16 to counteract, to prevent <działać #against
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
hejt 9 online hate, abuse
słowiań|-ski 12 Slavic, Slavonic <Słowianin ~ADJ:ski
o-|grzewa|-nie 2 heating <ogrzewać ~NOM:vn
wariat 35 madman, lunatic
po-|stanawiać 117 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 476 Spaniard <Hiszpania
Pacyfik 13 the Pacific
import 9 import, imports
uniwersyte|-cki 12 university- <uniwersytet ~ADJ:ski
fatalny 5 awful, disastrous, ill-fated
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać #starting
lud|-o-|bój|-stwo 14 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~ADJ:ny
rekonstruk|-cja 1 reconstruction, re-enactment; reshuffle <rekonstruować
rekrut|-acja 1 recruitment, admissions <rekrutować
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 160 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 12 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 3 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 61 socialist <socjalizm #social
ignorancja 1 ignorance
rów 645 ditch
ekstra-|klas|-a 7 top division, premier league (in sport) <klasa #extra
zmaga|-nie 2 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 16 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 28 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 166 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 6 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 5 cool, chilly <chłód ~ADJ:ny
od-|now|-ić 158 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
patron 63 patron, patron saint
przyzwoity 144 decent, respectable
wy-|tworzyć 178 to produce, to make, to generate <tworzyć =wytwarzać #out
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 61 atheist <ateizm
nędza 27 poverty, misery
dyrekc|-ja 1 management, head office <dyrektor #|(noun)
buda 28 shed, kennel; (informal) school
gapić 197 (się) to stare, to gape (at: na)
koncert|-owy 0 concert- <koncert ~ADJ:owy
wy-|pad 25 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~ADJ:ny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
od-|sunąć 124 to move away, to push aside <sunąć =odsuwać #away
o-|cal|-eć 231 to survive, to be saved <cały #make||become
aukcja 1 auction
błękit|-ny 5 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 11 to appoint, name (to a post) <miano
Macedonia 1 Macedonia
płomień 95 flame
wy-|równ|-ać 31 to level, to even out; to equalise <równać =wyrównywać #to the end
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 2 explanation <wytłumaczyć ~NOM:vn
koncentrować 104 to focus; (się) to concentrate (on: na) =skoncentrować
szczątek 24 remnant, fragment
Abraham 44 Abraham (in the Bible); a man’s name
wrak 13 wreck
zbawić 42 to save, to redeem =zbawiać
pół|finał 34 semi-final <finał ~CMP:compound #half|final
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
nie-|podleg|-ły 53 independent, sovereign <podległy ~ADJ:neg
wy-|czuć 156 to sense, to feel, to detect <czuć =wyczuwać #out
razić 264 to dazzle; to offend, to jar
reżyser|-ia 1 directing, direction (of a film) <reżyser #|(noun)
s-|pód 60 bottom, underside <pod #from|under
cover 26 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 432 demo (recording or version)
konsult|-ant 35 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 53 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 64 coalfield, mining region, basin
w-|cisnąć 177 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 5 susceptible, prone (to: na)
z-|u-|ży|-cie 22 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
o-|świecić 54 to enlighten; to light up <świecić =oświecać #all around
szczątki 364 remains, wreckage
ochot|-nik 17 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
jedenaście 122 eleven
Danka 3 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 158 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 40 to click =kliknąć
pieróg 582 filled dumpling (as in pierogi)
Bartosz 81 a man’s name
grup|-ka 3 small group <grupa ~DIM:fn
mocz 71 urine
porcja 1 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 3 bread roll
po-|gard|-a 28 contempt, scorn <pogardzić ~NOM:zero
gładki 133 smooth, even; plain (unpatterned)
patologia 1 pathology; (social) dysfunction
awar|-yjny 0 emergency (as in exit), backup <awaria ~ADJ:ny
skutk|-ować 150 to result (in), to have an effect <skutek =poskutkować
dyrektywa 7 directive
trop 4 trail, track; clue, lead
prosz|-ek 21 powder <proch ~DIM:m
rozproszyć 15 to scatter, to disperse; to distract =rozpraszać
diecezja 1 diocese
za-|wiad|-om|-ić 42 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
cesar|-ski 12 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 2 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 79 Athens
hamować 11 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 2 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~ADJ:ny
lew|-a|-cki 12 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 122 fifteen
prze-|wóz 207 transport, carriage <przewieźć ~NOM:zero
inform|-ator 32 informer, informant; guide (a booklet) <informować #|one who
dzwon 4 bell (big)
Tatry 79 the Tatra Mountains, the Tatras
szkic 51 sketch, draft, outline
po-|sprzątać 31 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 23 invoice; texture
kusić 194 to tempt =skusić
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
doktryna 7 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 79 visit, visiting <odwiedzić #|(noun)
roz-|czar|-owa|-nie 2 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 61 conservative (a person) <konserwatyzm
płaszcz|-yzna 100 plane, surface; level <płaski
białorus|-ki 12 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 42 to marry, to wed <ślub =poślubiać #done||(verb)
hall 45 hall, lobby
pielgrzym|-ka 3 pilgrimage <pielgrzym #|(activity)
chudy 278 thin; lean, low-fat
Konrad 149 a man’s name
getto 112 ghetto
sowa 72 owl
Gorzów 198 Gorzów (a city)
lektor 32 voice-over reader; language teacher
po-|malować 10 to paint <malować =malować #done
żółw 806 tortoise, turtle
piramida 28 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 2 indication <wskazać ~NOM:vn
gośc|-in|-ny 5 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 2 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 36 to characterise, to mark <cecha
powol|-ny 5 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 39 to burn out; to smoke; to fire (a gun) <palić =wypalać #|burn
wid|-n|-ieć 320 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
Singapur 26 Singapore
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~ADJ:ny
deser 26 dessert
wędr|-ówka 3 hike, trek, wandering <wędrować #|(activity)
przy-|witać 31 to welcome, to greet; (się) to say hello <witać =witać #arriving
słup 50 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
premia 1 bonus (extra pay)
higiena 7 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
jacht 9 yacht
zastęp|-czy 29 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
statut 9 charter, articles of association
sweter 339 jumper, sweater
fajka 3 pipe (for smoking); (informal) cigarette
placek 24 flat cake, pancake
odporny 5 resistant, immune (to: na)
rozpowszechnić 41 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 3 thin pipe, tube; straw <rura ~DIM:fn
rysa 7 scratch, crack
kozak 18 boot (high)
spam 4 spam (junk email)
Szkocja 1 Scotland
u-|nie-|moż|-liw|-iać 16 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
koresponden|-cja 1 correspondence, letters <korespondować
filozof|-iczny 0 philosophical <filozofia ~ADJ:ny
konsump|-cja 1 consumption <konsumować
patriarcha 577 patriarch
Armenia 1 Armenia
s-|kojarz|-enie 2 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 70 dust; gunpowder
ojcz|-ysty 69 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 2 food, nourishment <żywić ~NOM:vn #(faded)
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
motyl 297 butterfly
za-|sił|-ek 21 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 719 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 75 shortage, deficiency
za-|gub|-ić 42 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
promoc|-yjny 0 promotional, special-offer <promocja ~ADJ:ny
w-|liczać 48 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 128 drone
dyktator 32 dictator
szachy 84 chess
o-|świetl|-enie 2 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 441 wire; knitting needle
mazur|-ski 12 of Masuria (the lake region) <Mazury ~ADJ:ski
zbrodn|-iarz 33 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 3 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 217 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 22 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 71 luggage, baggage
rozpacz 77 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 7 hypothesis
interpretować 11 to interpret =zinterpretować
skłonić 87 to induce, to prompt, to persuade =skłaniać
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
wuj 73 uncle
koc 176 blanket
tecz|-ka 3 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 5 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 26 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 5 expensive, costly <koszt ~ADJ:ny
komp 99 computer (informal) <komputer
sporządzić 47 to draw up, to prepare, to make =sporządzać
pluć 586 to spit =plunąć
legion 4 legion
za-|bez-|pieczać 6 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf
komin 50 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 178 to recreate, to restore; to play back <tworzyć =odtwarzać #back
gigant 35 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 189 member (a woman) <członek ~SFX:fem
wice-|prezydent 35 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
za-|żądać 218 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 51 lunch
spowiedź 181 confession (in church) <spowiadać
wiać 731 to blow (of the wind) =powiać
apel|-ować 271 to appeal (to: do, for: o) <apel =zaapelować
zł|-oś|-liwy 38 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 68 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
w-|nios|-k|-ować 104 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować
Małopolska 20 Lesser Poland (the region around Kraków)
słup|-ek 24 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliwiać 6 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf
wid|-ownia 30 audience; auditorium <widz ~SFX:place
po-|bór 75 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 1 division (of an army)
guz 127 bump, lump, tumour
krw|-aw|-ić 197 to bleed <krwawy ~VRB:ić
roz-|pad 25 break-up, disintegration, decay <rozpaść ~NOM:zero
od-|żywiać 6 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf
remis 4 draw, tie (in sport)
Szwed 365 Swede <Szwecja
za-|dłuż|-enie 2 debt <zadłużyć ~NOM:vn
delta 19 delta (river mouth or Greek letter)
rumuń|-ski 12 Romanian <Rumunia ~ADJ:ski
kreować 11 to create, shape =wykreować
rehabilit|-acja 1 rehabilitation, physiotherapy <rehabilitować
imigr|-acja 1 immigration <imigrować
s-|krzywdzić 47 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
gruz 4 rubble, debris
komunikować 36 to communicate, to announce =zakomunikować
za-|notować 10 to note down; to record <notować =notować ~ASP:pf
Bośnia 30 Bosnia
gener|-ator 74 generator <generować #|thing that
wulkan 4 volcano
majtki 173 knickers, underpants
banknot 9 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|prośc|-ić 76 to simplify <prosty =upraszczać ~VRB:ić #make
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
wy-|czerpać 126 to exhaust, to use up <czerpać =wyczerpywać #to the end
supermarket 9 supermarket
tweet|-ować 103 to tweet <tweet =zatweetować
zakon|-nic|-a 27 nun <zakonnik
atom 4 atom
psychiatr|-yczny 0 psychiatric <psychiatria ~ADJ:ny
dziad 447 (rude) old man; beggar; grandfather
chwil|-ka 3 a moment, a second <chwila ~DIM:fn
hierarchia 1 hierarchy
skocz|-ek 65 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 104 to compete (with: z) <rywal
machać 16 to wave =machnąć
odsłonić 254 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
w-|pływ|-owy 38 influential <wpływ ~ADJ:owy
odzwierciedlać 6 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
rys 4 feature, trait; outline
tarnow|-ski 12 of Tarnów <Tarnów ~ADJ:ski
krat|-ka 3 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 5 ruthless; absolute <względny ~ADJ:neg
prom 4 ferry; (space) shuttle
błona 7 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~ADJ:ny
jawny 5 open, public, not secret
cera 23 complexion, skin (of the face)
pod-|palić 39 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 157 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 11 to prefer
trylogia 1 trilogy
pszczoła 632 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 19 instalment
motyw|-ować 11 to motivate; to justify <motyw =zmotywować
prefektura 23 prefecture
sam|-o-|bój|-czy 29 suicidal, suicide <samobójca #|||(adjective)
nuda 28 boredom; bore (a person)
personalny 0 personal; personnel, staff
prowokować 11 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 5 risky <ryzyko ~ADJ:ny
star|-ost|-a 678 district governor; class representative <stary #|-ness
optymizm 4 optimism
swo|-isty 69 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 1 (electoral) law, (tax) code
londyń|-ski 12 London, of London <Londyn ~ADJ:ski
sedno 14 heart (of the matter), crux, essence
brew 401 eyebrow
gacie 151 (informal) underpants
informatycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 2 tiredness <zmęczyć ~NOM:vn
tanc|-erz 33 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 22 city centre <miasto #in the middle of
los|-owy 0 random, chance <los ~ADJ:owy #chance
rzeź 245 slaughter, massacre
szwajcar|-ski 12 Swiss <Szwajcaria ~ADJ:ski
latarnia 30 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 1 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~ADJ:ny
za-|nie-|dbać 31 to neglect <dbać =zaniedbywać #(faded)|not
szambo 14 cesspit, septic tank
pułk 13 regiment
za-|łatwiać 6 to arrange, to deal with, to sort out <załatwić =załatwić ~ASP:ipf
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
wykroczenie 2 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 49 a woman’s name
ekscytować 239 to excite; (się) to get excited =podekscytować
bombard|-ować 11 to bomb, to bombard <bomba =zbombardować
skup|-ienie 2 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 316 to bloom, flower; to flourish =zakwitnąć
sympat|-yczny 5 nice, likeable <sympatia ~ADJ:ny
Madagaskar 26 Madagascar
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
obe-|jś|-cie 22 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 12 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
los|-ować 168 to draw (lots), pick at random <los =wylosować #lot
Oskar 111 a man’s name
kurator 32 guardian, probation officer; curator
przy-|tulić 39 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 61 professional, expert <profesjonalny #professional
roz-|da|-nie 2 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 12 a certain, one (before a name) <jaki #some
rzetelny 5 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 75 selection, choice <dobrać ~NOM:zero
na-|ciskać 6 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 102 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 231 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 2 extension <przedłużyć ~NOM:vn
radar 26 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 2 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 56 habitat, homestead ~SFX:isko #settle
Oświęcim 260 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 61 activist <aktywny
głow|-ica 27 warhead; head (of a machine) <głowa #|thing
na-|rażać 6 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf #|strike
sztywny 5 stiff, rigid
komfort 9 comfort
ob-|raź|-liwy 38 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 673 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
cofać 16 to move back, to reverse; (się) to step back =cofnąć
kombinować 67 to scheme, to wangle; to combine =skombinować
nadzor|-czy 29 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 6 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 380 zombie
zdobić 788 to decorate, to adorn =ozdobić
architekton|-iczny 0 architectural <architektura ~ADJ:ny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 1 recommendation <rekomendować
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 56 tango
doświadczać 6 to experience, to undergo <doświadczyć =doświadczyć
biodro 119 hip
rozstrzygnąć 96 to settle, to decide, to resolve =rozstrzygać
sztandar 26 banner, flag
parodia 1 parody
s-|kraść 360 to steal <kraść =kraść #off
za-|oszczędzić 47 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 5 dynamic <dynamika ~ADJ:ny
pula 1 pool, pot (of money, prizes)
kwadrat 9 square
tablicz|-ka 3 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 29 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 2 taxation <opodatkować ~NOM:vn
Rita 19 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
obyczaj 51 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 20 psyche, mind
sekta 19 sect, cult
po-|więk|-sz|-ać 6 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 153 sorcerer, wizard
Damian 44 a man’s name
celebryta 129 celebrity
kurz 71 dust
sens|-owny 5 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 522 holder of a master’s degree
po-|ciągać 6 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 39 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 46 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 483 calibre
ryb|-ka 3 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
czerń 131 black, blackness <czarny
wał 34 embankment; shaft
Borys 44 a man’s name
szlachta 19 the nobility
kończ|-yna 7 limb <koniec #|(noun)
adopc|-ja 1 adoption <adoptować #|(noun)
dylemat 9 dilemma
czter|-dziest|-y 69 fortieth <czterdzieści
ze-|rwa|-nie 2 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 18 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~ADJ:ny #concentrate
roz-|przestrzeniać 6 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf
kilo 62 kilo <kilogram
troje 235 three (children, or a mixed group)
za-|truć 142 to poison, to contaminate <truć =zatruwać #done
prymitywny 5 primitive, crude
koktajl 45 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 157 to worry, to alarm <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 2 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~ADJ:ny
pointa 19 punchline, point (of a story)
po-|szanowa|-nie 2 respect <szanować ~NOM:vn #done
kukurydza 204 maize, sweetcorn
za-|kłóc|-enie 2 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 225 beetroot; (insulting) yokel, lout
kanclerz 33 chancellor
talk 13 talc, talcum powder
równa|-nie 2 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 32 hairdresser, barber
monopol 45 monopoly
nadzor|-ować 11 to supervise, oversee <nadzór
zachwycać 66 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 2 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 462 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 16 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~ADJ:ny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
wy-|przedzać 6 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf
wydaw|-niczy 29 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 324 pearl
fanatyk 17 fanatic
czosnek 21 garlic
maść 8 ointment
zioło 312 herb
osiedlić 210 (się) to settle =osiedlać
szczęka 20 jaw
autentyczny 5 authentic, genuine
szata 19 robe, garment
operować 11 to operate (on) =zoperować
dojrzeć 231 to ripen, to mature; to catch sight of =dojrzewać
buzia 30 (affectionate) face, mouth; kiss
odsłon|-a 7 new version; page view; scene (of a play) <odsłonić
pseudo 62 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 12 gay <gej ~ADJ:ski
nie-|oficjalny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 89 Zabrze (a city in Silesia)
subtelny 5 subtle, delicate
rozważa|-nie 2 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 48 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 3 carrot <marchew ~DIM:fn
wy-|czu|-cie 22 feel, sense, tact <wyczuć ~NOM:vn
turbo 62 turbo, turbocharger
norwe|-ski 12 Norwegian <Norwegia ~ADJ:ski
identyfikować 11 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 19 cassette, tape
za-|rezerwować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
o-|ciepl|-ić 210 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
menadżer 111 manager
blondyn|-ka 3 blonde, fair-haired woman <blondyn ~SFX:fem
rozum|-ować 103 to reason <rozum
po-|średni 46 indirect; intermediate <średni #(faded)|middle
nuta 19 note (in music); hint, touch
prze-|mow|-a 72 speech, address <przemówić #through|speak
oliwa 7 olive oil
symbol|-izować 362 to symbolise <symbol
studnia 30 well (for water)
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
nad-|miar 26 excess, surplus <miara #over
wy-|gnać 31 to banish, drive out <gnać =wyganiać #|drive, chase
koryto 112 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
pomoc|-nicz|-y 29 auxiliary, ancillary <pomocnik
systemat|-yczny 5 systematic, regular <system ~ADJ:ny
łyżka 3 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 12 victorious, winning <zwycięzca ~ADJ:ski
Nepal 45 Nepal
łąka 20 meadow
mis|-ka 3 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 280 a sweet, a piece of candy <cukier ~DIM:m
od-|różniać 16 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf
po-|lep|-sz|-yć 15 to improve <lepszy =polepszać ~VRB:ić #make
blacha 159 sheet metal; baking tray
wy-|chow|-awczy 29 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 3 pill
perfekc|-yjny 5 perfect, flawless <perfekcja ~ADJ:ny
fan|-ka 3 fan (a woman) <fan ~SFX:fem
o-|zdob|-ny 5 decorative, ornamental <ozdoba ~ADJ:ny
truć 267 to poison =otruć
przy-|kryw|-ka 3 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 2 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 6 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 1 bond (in finance)
skarpet|-ka 3 sock <skarpeta ~DIM:fn
ob-|rób|-ka 3 processing, treatment <obrobić ~NOM:ek #all around|do
alfabet 9 alphabet
o-|krąż|-yć 15 to circle, go round <krążyć =okrążać #around
elewacja 1 façade
ob-|liczać 6 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
belka 3 beam (of wood)
biżuteria 1 jewellery
doktor|-at 9 doctorate, PhD <doktor #|(noun)
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
dynamika 20 dynamics
reklam|-ować 11 to advertise; to complain about (goods) <reklama
wdowa 72 widow
autonomia 1 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
brud 25 dirt
zwierz|-ak 68 animal, pet <zwierzę #|(informal)
robak 68 worm, bug
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
walnąć 96 to hit, to bang, to whack <walić =walić
mąka 20 flour
narta 19 ski
kondycja 1 physical condition, fitness
stadium 55 stage (of an illness, a project)
o-|pracow|-ywać 58 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 11 to occupy
naleśnik 174 pancake, crêpe
na-|wyk 13 habit <nawyknąć #into the habit|used to
roz-|mieścić 76 to place, distribute <mieścić =rozmieszczać #around|place
w-|ciskać 6 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
dojrzewać 16 to ripen, to mature <dojrzeć =dojrzeć
s-|formułowa|-nie 2 wording, phrase <sformułować ~NOM:vn
kontaktować 36 to put in touch; (się) to get in touch =skontaktować
dyskus|-yjny 0 debatable; discussion- <dyskusja ~ADJ:ny
włókno 187 fibre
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
ława 7 bench; coffee table
na-|po|-ić 540 to give a drink to, to water (animals) <poić =poić #full
pierścion|-ek 24 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 2 surprise, astonishment <zdziwić ~NOM:vn
mobiliz|-acja 1 mobilisation <mobilizować
o-|ciepl|-enie 2 warming; insulation <ocieplić ~NOM:vn
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
biuletyn 4 bulletin, newsletter
koordyn|-ator 32 coordinator <koordynować #|one who
portugal|-ski 12 Portuguese <Portugalia ~ADJ:ski
animować 146 to animate
fach|-owiec 106 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 19 envelope
s-|tocz|-nia 30 shipyard <toczyć ~SFX:place #down|roll
prze-|wozić 264 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 49 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 29 workers’, staff- <pracownik #|the … one
klon 495 maple (klonu); clone (klona)
pluton 4 platoon; Pluto; plutonium
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 87 to protect (from: przed) <chronić =chronić ~ASP:pf
zając 774 hare
form|-ować 11 to form, to shape <forma =uformować
wielokrotny 0 multiple, repeated
konserw|-acja 1 maintenance, conservation <konserwować
temat|-yczny 0 thematic, themed <temat ~ADJ:ny
awantura 23 row, scene
krzywdzić 113 to harm, to hurt, to wrong =skrzywdzić
sierota 19 orphan
krata 19 bars, grating; check (pattern)
centy-|metr 74 centimetre; tape measure <metr #hundredth
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
nić 313 thread
zaćmić 41 to eclipse, outshine =zaćmiewać
interfejs 4 interface
narzeka|-nie 2 complaining <narzekać ~NOM:vn
u-|biór 75 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 15 to measure out; to aim <mierzyć =wymierzać #out
oszczędzić 47 to save; to spare =oszczędzać
s-|płacić 54 to pay off, to repay <płacić =spłacać #down
elegancki 451 elegant, smart
mróz 207 frost, freezing weather
za-|brzmieć 377 to sound, to ring out <brzmieć =brzmieć #starting
luksus 4 luxury
rockowy 0 rock (music)
frustr|-acja 1 frustration <frustrować
los|-owa|-nie 2 draw (of lots, a lottery) <losować ~NOM:vn #lot
wygoda 83 comfort, convenience
prze-|sł|-anka 3 premise, indication <przesłać #ahead|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
prze-|suwać 6 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
ekspoz|-ycja 1 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 14 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 2 reasoning <rozumować ~NOM:vn
z|martwych|w-|stać 351 to rise from the dead <wstać #from|the dead|up|stand
z-|niż|-ka 3 discount, reduction <zniżyć ~NOM:ek #down|low
konwój 85 convoy
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 189 champion, master (woman) <mistrz ~SFX:fem
w-|drażać 6 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf
zaćm|-ienie 2 eclipse <zaćmić ~NOM:vn
u-|ciesz|-yć 370 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 3 neighbour (woman) <sąsiad ~SFX:fem
smród 60 stench <śmierdzieć
blisk|-ość 8 closeness <bliski ~SFX:osc
prezerwatywa 7 condom
patent 9 patent; (informal) clever trick
pudło 114 box; (at shooting) a miss
migrant 35 migrant
ołów|-ek 24 pencil <ołów #|thing
eliminować 11 to eliminate, to get rid of =wyeliminować
hańba 7 disgrace, shame
socjologia 1 sociology
wy-|kopać 126 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 6 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 255 to transport <wieźć =przewozić #across
garnek 24 pot, saucepan
antybiotyk 13 antibiotic
sztucz|-ka 3 trick <sztuka ~DIM:fn
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
mal|-eć 320 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 27 womb, uterus
kaloria 1 calorie
w-|kraczać 16 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 668 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał
o-|zdobić 573 to decorate, to adorn <zdobić =zdobić ~ASP:pf
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 3 fight, brawl <bić ~NOM:ek
noweliz|-acja 1 amendment (of a law) <nowelizować
u-|sprawiedliw|-ienie 2 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 20 chronicle
partner|-stwo 14 partnership <partner ~SFX:stwo
po-|ciesz|-enie 2 consolation <pocieszyć ~NOM:vn
ws-|trząs 4 shock, tremor <wstrząsnąć
prze-|gapić 42 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 2 illusion <łudzić ~NOM:vn #done
harmonia 1 harmony; accordion
u-|spokajać 16 to calm (down) <uspokoić =uspokoić ~ASP:ipf
kwartał 34 quarter (of a year)
ekspansja 1 expansion
głoś|-nik 18 loudspeaker <głośny ~SFX:nik
kolczyk 18 earring
drzew|-ko 52 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 1 privatisation <prywatyzować
zbaw|-ienie 2 salvation <zbawić ~NOM:vn
koncentr|-acja 1 concentration <koncentrować
wydoby|-wać 6 to extract, to get out; to mine <wydobyć =wydobyć ~ASP:ipf #|keep …ing
potom|-stwo 14 offspring <potomek ~SFX:stwo
hrabia 478 count (nobleman)
parter 26 ground floor
po-|ży|-tek 21 benefit, use <żyć ~NOM:ek #(faded)|live
o-|krąż|-enie 2 lap <okrążyć ~NOM:vn
stos|-owny 5 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 7 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 1 stability, stabilisation <stabilizować
motto 112 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 588 canvas, linen
karton 4 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
prze-|wod|-ni 46 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 204 orange (the fruit)
nie-|jasny 140 unclear <jasny ~ADJ:neg #not|clear
jad 25 venom, poison
piorun 50 thunderbolt, lightning
Zofia 1 a first name
łap|-ówka 3 bribe <łapa
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 7 fabric <tkać #|(noun)
po-|śpiech 70 hurry, haste <pospieszyć #(faded)|hurry
przy-|mierz|-e 89 alliance, covenant #to|peace
dwieście 445 two hundred
zbro|-ić 786 to arm <zbroja =uzbroić #arms, gear|(verb)
s-|krytyk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 1 jungle
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
ingeren|-cja 1 interference, intervention <ingerować
truskawka 3 strawberry
kapusta 203 cabbage
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 14 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
figur|-ka 3 figurine <figura ~DIM:fn
azyl 45 asylum
kontrast 80 contrast
bransolet|-ka 3 bracelet <bransoleta ~DIM:fn
pchać 6 to push =pchnąć
pośrednik 17 middleman, agent
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 7 mockery, a joke <kpić #|(noun)
historyj|-ka 3 short story, anecdote <historia ~DIM:fn #story
parasol 135 umbrella, sunshade
Mazowsze 89 Mazovia (the region around Warsaw)
sekretar|-ka 3 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
za-|wołać 31 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 375 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
wy-|ruszać 179 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
oblężenie 2 siege
Rzymianin 163 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 1 inspection
wice-|premier 32 deputy prime minister <premier #deputy
instancja 1 level (of a court or office), authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 20 eyelid <wieko #over|lid
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 122 thirteen
spryt|-ny 5 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 2 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 24 wrist <garść #above|cupped hand|thing
cytryna 7 lemon
skarż|-yć 78 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
s-|kręcać 6 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 9 instinct
potępiać 6 to condemn <potępić =potępić
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
spostrzec 676 to notice, spot =spostrzegać
baner 272 banner (advertising)
katolic|-yzm 4 Catholicism <katolik
publicysta 61 journalist, commentator
skłaniać 16 to induce, to prompt, to persuade <skłonić =skłonić
cnota 279 virtue
synonim 4 synonym
adoptować 11 to adopt (a child, an animal)
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerzać 6 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf
lokomotywa 7 locomotive, engine
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 152 to rape =zgwałcić
brednia 30 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
szum|-ieć 694 to hum, to rustle <szum #|(verb)
s-|pakować 10 to pack, to wrap <pakować =pakować ~ASP:pf
komplement 9 compliment
przestępczy 29 criminal
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 3 one-zloty coin, a zloty <złoty
od-|najd|-ywać 58 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 24 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 16 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
wiadro 119 bucket
biur|-o-|krac|-ja 1 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 6 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 24 glass (for wine, vodka) <kielich ~DIM:m
pękać 16 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 3 lens <soczewica ~DIM:fn
bliźni|-ak 17 twin <bliźni #near|the … one
konkurować 36 to compete
uprzejmy 5 polite, kind
młyn 50 mill
skrzypce 663 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 16 to look, to glance (at: na) =spojrzeć #(faded)
prze-|kręt 9 (informal) scam, swindle <przekręcić #past|turn
wy-|cof|-ywać 58 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
u-|rosnąć 372 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 474 nail (for a hammer)
zadowol|-enie 2 satisfaction <zadowolić ~NOM:vn
iskra 306 spark
przebaczyć 15 to forgive =przebaczać
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
faszyzm 4 fascism
empatia 1 empathy
wąs 50 moustache (often plural: wąsy); whisker
fikcja 1 fiction
o-|słab|-ienie 2 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
krzak 505 bush
jedn|-o-|czes|-ny 140 simultaneous <czas ~CMP:compound #one||time
ster 26 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
u-|chronić 212 to protect, to save from <chronić #away
pod-|po-|wiadać 40 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 2 notice, notification <zawiadomić ~NOM:vn
prze-|czu|-cie 22 premonition, hunch <przeczuć ~NOM:vn
prze-|czuć 156 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|krój 85 cross-section <przekroić #through|cut
syrena 7 mermaid; siren
o-|brzeż|-e 89 edge, outskirts <brzeg
prze-|kształc|-enie 2 transformation <przekształcić ~NOM:vn
z-|rywać 6 to tear off; to pick; to break up (with: z) <zerwać =zerwać ~ASP:ipf
jezd|-nia 30 roadway, carriageway <jeździć ~SFX:place #drive
szkielet 9 skeleton
pięta 19 heel
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kolegium 55 college; panel, board
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
akadem|-ik 18 student hall of residence <akademia #|(noun)
wybaczać 16 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 628 to swear, to vow =przysięgać
żyw|-ot 134 life (literary) <żyć
malina 7 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
przy-|puścić 76 to suppose; to launch (an attack) <puścić =przypuszczać #to
alergia 1 allergy
lakier 26 varnish, lacquer; (do włosów) hairspray
ws-|pomóc 749 to support, to aid <pomóc =wspomagać #up
z-|mierzch 70 dusk, twilight <zmierzchać #done|dark
u-|walniać 6 to free, to release <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 136 tower block, high-rise <wieża
harmonogram 4 timetable, schedule
u-|świadamiać 6 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf
u-|ruch|-am|-iać 6 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
po-|prac|-ować 98 to work for a while; to work on <pracować #a while
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 2 revelation <objawić ~NOM:vn
dynastia 1 dynasty
wy-|przeda|-ż 77 sale, clearance <wyprzedać #to the end|sell|(noun)
nie-|u-|nik|-niony 97 inevitable <uniknąć #not|away|vanish
dziekan 63 dean
po-|wita|-nie 2 welcome, greeting <powitać ~NOM:vn
trofeum 55 trophy
chwyt 9 grip, hold; trick <chwycić
siat|-k|-arz 33 volleyball player <siatka ~SFX:arz #net
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
wójt 217 head of a rural commune
wędrować 36 to wander, to hike =powędrować
misjon|-arz 33 missionary <misja ~SFX:arz
chirurg|-ia 1 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 22 move <posunąć ~NOM:vn
roz-|licz|-enie 2 settlement (of accounts) <rozliczyć ~NOM:vn
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
Słowianin 163 a Slav
masaż 71 massage
u-|rządzać 6 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf #into shape|order
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
sierżant 35 sergeant
traf|-ny 5 apt, accurate <trafić ~ADJ:ny
jagoda 83 bilberry, blueberry; berry
grawitacja 1 gravity
s-|kierowa|-nie 2 referral <skierować ~NOM:vn
nie-|s-|kończ|-ony 97 infinite, endless <skończyć ~PART:ny #not|done|end
stopni|-owy 0 gradual <stopień ~ADJ:owy
widel|-ec 241 fork <widły #|little
po-|ścig 13 chase, pursuit <ścigać #after|chase
drastyczny 5 drastic; graphic, shocking (of scenes)
manifest 80 manifesto
paka 20 crate; (slang) gang, jail
z-|wiast|-un 50 trailer (of a film); herald <zwiastować #(faded)|news|one who
paradoks 4 paradox
za-|kląć 374 to swear; to cast a spell on <kląć =kląć ~ASP:pf
prze-|strasz|-yć 15 to frighten, to scare <straszyć =straszyć ~ASP:pf
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
róż|-aniec 243 rosary <róża #rose|thing
patelnia 30 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 373 to get out; (się) to get out <dostać =wydostawać #out
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
brzoza 224 birch
s-|treśc|-ić 76 to summarise <treść =streszczać #down||(verb)
ład 25 order, harmony
za-|chwyt 9 delight, admiration <zachwycić #|grasp
za-|tru|-cie 22 poisoning <zatruć ~NOM:vn
urazić 90 to offend, to hurt =urażać
przy-|zwyczaj|-enie 2 habit <przyzwyczaić ~NOM:vn
wid|-owisko 56 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 2 breathing <oddychać ~NOM:vn
wy-|szkol|-ić 39 to train, to instruct <szkolić =szkolić ~ASP:pf
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
u-|jś|-cie 22 mouth (of a river); outlet <ujść ~NOM:vn
u-|pokorz|-yć 15 to humiliate <pokora =upokarzać #make||(verb)
łap|-ka 3 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 3 granddaughter <wnuk ~SFX:fem
pis|-ownia 30 spelling <pisać #|(noun)
prze-|budzić 47 to wake; (się) to wake up <budzić =przebudzać #done
za-|kłócać 6 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
przy-|chod|-nia 30 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
u-|ży|-tecz|-ny 5 useful <użytek ~ADJ:ny #(faded)|use
likwidować 11 to close down, to abolish, to get rid of =zlikwidować
Białorusin 63 a Belarusian <Białoruś
za-|pomn|-ienie 2 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 42 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 6 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
lizać 518 to lick
o-|żen|-ić 87 (się) to get married (of a man) <żenić =żenić ~ASP:pf
kaucja 1 deposit (for a flat), bail
kaszel 487 cough
za-|przyjaźn|-ić 41 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
lojalny 5 loyal
kac 227 hangover
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 26 stroke (medical) <uderzyć #(faded)|strike
garst|-ka 3 a handful <garść ~DIM:fn
precyz|-yjny 5 precise <precyzja ~ADJ:ny
chwytać 6 to grab <chwycić =chwycić
świecz|-ka 3 candle (small) <świeca ~DIM:fn #candle
szpilka 3 pin; stiletto heel
orientować 67 to orientate; (się) to know about, to find one’s way around =zorientować
u-|piec 363 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 17 leftie (disparaging) <lewy #|the … one
pielgrzym 63 pilgrim
z-|grup|-ować 10 to group, bring together <grupa #together
słynąć 667 to be famous (for: z)
zastanow|-ienie 2 reflection, thought <zastanowić ~NOM:vn
loteria 1 lottery
ferie 196 winter holidays (from school)
grzać 471 to heat, to warm =ogrzać
u-|łatw|-ienie 2 convenience, help <ułatwić ~NOM:vn
pieczęć 337 seal, stamp
tworz|-ywo 14 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
druk|-arnia 30 printing house <drukować ~SFX:place
łacina 7 Latin
prze-|jawiać 6 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 82 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
wz-|ruszać 16 to move, to touch (somebody’s feelings); (się) to be moved <wzruszyć =wzruszyć ~ASP:ipf #up|move
spostrzeż|-enie 2 observation <spostrzec ~NOM:vn
u-|chwycić 54 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 3 plug; plug-in <wtykać ~NOM:ek #in|stick
plaga 49 plague
gum|-ka 3 rubber, eraser; rubber band <guma ~DIM:fn
szesnaście 122 sixteen
roz-|różn|-ić 41 to distinguish, tell apart <różnić =rozróżniać #apart
kakao 62 cocoa
u-|nie-|waż|-n|-ić 41 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
do-|żywoci|-e 64 life sentence <żywot #to the end of|life
staj|-nia 30 stable (for horses) <stać ~SFX:place #stand
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 3 ham
na-|cisnąć 177 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 1 collision, clash
gospod|-yni 189 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 2 difficulty, obstruction <utrudnić ~NOM:vn
s-|prost|-ać 116 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 3 little pig; mumps (the illness) <świnia ~DIM:fn
łono 14 womb, lap (literary)
wy-|naleźć 756 to invent <znaleźć =wynajdować #out
u-|regulować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 6 to cover, to block (a view) <zasłonić =zasłonić
z-|bliż|-enie 2 close-up; rapprochement <zbliżyć ~NOM:vn
futro 119 fur, fur coat
odzwierciedlić 210 to reflect, to mirror =odzwierciedlać
metropolia 1 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
twór 75 creation, formation <tworzyć
interweniować 36 to intervene
klawisz 57 key (of a keyboard or piano)
równoległy 53 parallel
szampon 4 shampoo
wy-|muszać 6 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burzać 107 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf
sypać 148 to pour (dry things); to snow hard
prze-|kąs|-ka 3 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 3 purge <czysty #|thing
intelekt 9 intellect
dżem 4 jam
kumać 123 (slang) to get it, to understand
z|martwych|w-|sta|-nie 2 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 11 to negotiate =wynegocjować
puls 4 pulse
j|-eniec 201 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 2 essay, composition (school) <wypracować ~NOM:vn
po-|bawić 282 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kle|-ić 494 to glue, to stick <klej =skleić #|(verb)
alimenty 84 child support, alimony
wyniknąć 757 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 2 supposition, guess <przypuścić ~NOM:vn
sentyment 9 fondness, sentiment
po-|słusz|-eństwo 14 obedience <posłuszny ~SFX:stwo
prze-|szukać 31 to search (a place) <szukać =przeszukiwać #through
s-|pal|-iny 79 exhaust fumes <spalić #up|burn|(noun)
zbroj|-a 184 armour (a suit of) #gear, armour
o-|zdob|-a 162 decoration <ozdobić ~NOM:zero
z-|grup|-owa|-nie 2 training camp; grouping <zgrupować ~NOM:vn
stoł|-ek 24 stool <stół ~DIM:m
żebro 119 rib
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
wy-|trzyma|-ły 137 tough, durable <wytrzymać #||…-ed
Podlasie 64 Podlasie (a region in the east)
łód|-ka 3 (small) boat <łódź ~DIM:fn
ewakuować 67 to evacuate
s-|kręcić 54 to turn (left, right); to twist <kręcić =skręcać #aside
fasola 1 beans
wy-|szukać 31 to find, to look up <szukać =wyszukiwać #out
egzystencja 1 existence
spoden|-ki 173 shorts <spodnie ~DIM:fn
u-|top|-ić 42 to drown, to sink <topić =topić ~ASP:pf
władać 16 to rule; to have command of (a language)
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
wy-|buchać 16 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
roz-|różniać 6 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf
roz-|liczać 6 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 6 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 182 mother-in-law <teść #|(noun)
od-|dalać 16 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf
wy-|żyw|-ić 143 to feed, to provide food for <żywić =żywić ~ASP:pf
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
na-|suwać 107 (się) to come to mind; to slide on, to pull (a cap) down <nasunąć =nasunąć ~ASP:ipf
ostrożny 5 careful
wróbel 746 sparrow
wz-|ruszyć 15 to move, to touch (somebody’s feelings); (się) to be moved <ruszyć =wzruszać #up|move
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 11 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 219 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 48 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
gmach 70 large building, edifice
delfin 99 dolphin
za-|rys 4 outline <rysować #starting|draw
koordyn|-acja 1 coordination <koordynować
traf|-ienie 2 hit <trafić ~NOM:vn
łokieć 318 elbow
kasza 27 groats, buckwheat, barley (cooked grain)
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
o-|świec|-enie 2 enlightenment; the Enlightenment <oświecić ~NOM:vn
po-|gor|-sz|-enie 2 worsening <pogorszyć ~NOM:vn
po-|czę|-cie 22 conception <począć ~NOM:vn
mrok 13 darkness, dusk
skarpeta 19 sock
stanik 18 bra
tele-|komunik|-acja 1 telecommunications <komunikacja #far|communicate
notes 4 notebook
od-|żywia|-nie 2 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 16 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
po-|głos|-ka 3 rumour <głosić #here and there|voice|thing
od-|palać 6 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
perkusja 1 drums, drum kit
przy-|tulać 6 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
przeczyć 102 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 22 disappearance <zaginąć ~NOM:vn
młot|-ek 24 hammer <młot ~DIM:m
szwagier 695 brother-in-law
anty-|koncep|-cja 1 contraception <koncepcja #against|conceive
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
chwycić 412 to grab =chwytać
prze-|szkodz|-ić 208 to get in the way, to prevent <szkodzić =przeszkadzać #across
gęś 295 goose
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
wy-|po-|czyn|-ek 21 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 22 shift <przesunąć ~NOM:vn
montować 11 to install, to fit, to mount =zamontować
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
elektryk 17 electrician
rzęsa 7 eyelash
natężenie 2 intensity
wy-|płacić 54 to pay out; to withdraw (cash) <płacić =wypłacać #out
s-|po-|czyn|-ek 21 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
cisnąć 420 to press, to pinch
prze-|budz|-enie 2 awakening <przebudzić ~NOM:vn
z-|różnicowa|-nie 2 diversity <zróżnicować ~NOM:vn
szampan 127 champagne
grzebać 148 to rummage, to poke about; to bury =pogrzebać
po-|jedn|-ać 31 to reconcile; (się) to make peace <jednać =jednać #make
od-|now|-a 559 renewal, restoration <odnowić
kotlet 134 cutlet, chop
linij|-ka 3 ruler; line (of text) <linia ~DIM:fn
po-|rywać 6 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
mit|-o-|logia 1 mythology <mit ~CMP:compound #||study
imien|-iny 79 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 2 rescue, survival <ocalić ~NOM:vn
barykada 28 barricade
szuflada 28 drawer
śmietana 7 cream, sour cream
żenada 28 (informal) embarrassment, cringe
męka 530 torment
krewetka 3 prawn, shrimp
w-|ciel|-enie 2 incarnation <wcielić ~NOM:vn
przy-|sług|-a 49 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 2 summary <streścić ~NOM:vn
trawić 130 to digest =strawić
s-|pód|-nica 27 skirt <spód #||thing
iron|-iczny 0 ironic <ironia ~ADJ:ny
sznur 74 rope, string
za-|nie-|dba|-nie 2 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 2 approximation <przybliżyć ~NOM:vn
przy-|spieszać 6 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 67 to edit
po-|żąda|-nie 2 desire, lust <pożądać ~NOM:vn
hodować 11 to breed, to grow =wyhodować
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
ćwierć 8 quarter, one fourth
mrówka 3 ant
z-|mrok 13 nightfall <mrok #done
przebacz|-enie 2 forgiveness <przebaczyć ~NOM:vn
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
konkret 9 hard fact, specific detail
dojrzewa|-nie 2 puberty; ripening <dojrzewać ~NOM:vn
po-|kroić 157 to cut up, to slice <kroić =kroić ~ASP:pf
prze-|kształcać 6 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf
po-|da|-ż 77 supply (in economics) <podać #to||(noun)
wiewiórka 3 squirrel
serdecz|-ny 5 warm, hearty <serce ~ADJ:ny
zezwalać 66 to permit, to allow <zezwolić =zezwolić
wy-|płacać 6 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 61 racist <rasa
kogut 497 cockerel, rooster
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
w-|skoczyć 110 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
o-|mów|-ienie 2 discussion <omówić ~NOM:vn
po-|cieszać 16 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf
przeziębić 41 (się) to catch a cold =przeziębiać
misa 7 large bowl, basin
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
za-|boleć 771 to hurt, to ache <boleć =boleć #starting
egzekwować 11 to enforce =wyegzekwować
Holender 477 Dutchman
pokora 242 humility
na-|głośn|-ić 41 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
s-|chud|-nąć 358 to lose weight <chudnąć =chudnąć ~ASP:pf
sosna 361 pine, pine tree
do-|stosow|-ywać 58 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
ekspresja 1 expression
szyld 25 shop sign, signboard
kelner 32 waiter
po-|szerzać 6 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf
gardzić 240 to despise =wzgardzić
dziedzic 81 heir; squire
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
separ|-acja 1 separation (of a couple) <separować
fach 70 trade, profession
prze-|wid|-ywa|-nie 2 prediction, forecast <przewidywać ~NOM:vn
jeż 192 hedgehog
za-|klę|-cie 22 spell <zakląć ~NOM:vn
lok|-ator 32 tenant, resident <lokować #|one who
peron 4 platform (at a station)
dreszcz 71 shiver
za-|świadcz|-yć 110 to testify, certify <świadczyć =zaświadczać #done
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
szal 135 shawl, scarf
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
po-|jedna|-nie 2 reconciliation <pojednać ~NOM:vn
roz-|walać 16 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
po-|ślad|-ek 24 buttock <ślad #behind||thing
kroić 504 to cut, to slice =pokroić
za-|kwater|-ować 10 to accommodate, put up <kwatera #to a place
prezenter 32 presenter (TV, radio)
czworo 190 four (children, or a mixed group)
ob-|jawiać 16 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
Hel 45 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
papryka 20 pepper (the vegetable); paprika
pędzić 113 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 2 bleeding <krwawić ~NOM:vn
próżny 5 vain; empty
od-|zysk|-iwać 91 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
prestiż 71 prestige
od-|lecieć 557 to fly away, to take off <lecieć =odlatywać
recepcja 1 reception (desk)
wy-|rywać 6 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 6 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 564 lead (the metal)
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
dynia 132 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
bliźn|-i 396 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 11 to qualify, to classify =zakwalifikować
do-|radz|-ić 287 to advise <radzić =doradzać #to someone
sznur|-ek 24 string, cord <sznur ~DIM:m
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
syndrom 4 syndrome
marynarz 33 sailor
o-|świadczać 179 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf
pedagogika 20 pedagogy
akwarium 55 aquarium, fish tank
bukiet 9 bouquet
prze-|lecieć 346 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 92 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 36 to manage, to run (a farm) <gospodarz
bocz|-ek 21 bacon <bok ~DIM:m
przy-|wiąza|-nie 2 attachment <przywiązać ~NOM:vn
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 2 exile, banishment <wygnać ~NOM:vn #|drive, chase
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 3 olive; baby oil <oliwa #olive|thing
u-|warunk|-ować 10 to condition, make dependent <warunek #make
drabina 7 ladder
uporać 218 (się) to deal with, to cope with
u-|za-|sad|-n|-iać 6 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
u-|proszcz|-enie 2 simplification <uprościć ~NOM:vn
współ-|za-|łoż|-yciel 139 co-founder <założyciel
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 11 to document <dokument =udokumentować
z-|jawić 143 (się) to turn up, to appear <jawić =zjawiać #done
dech 431 breath
ciec 416 to flow, to leak
za-|palać 6 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf #starting|burn
pion 4 vertical; department
pęknię|-cie 22 crack <pęknąć ~NOM:vn
roze-|jm 4 truce #|take
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
grad 25 hail
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 2 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|spiesz|-enie 2 acceleration <przyspieszyć ~NOM:vn
za-|świadcz|-enie 2 certificate <zaświadczyć ~NOM:vn
materac 527 mattress
par|-ówka 3 frankfurter, thin sausage <para #steam
zwiedzić 47 to visit, to tour =zwiedzać
po-|więk|-sz|-enie 2 enlargement <powiększyć ~NOM:vn
pycha 159 pride, conceit; (food) yum!
o-|lewać 48 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
wrona 7 crow
zasypiać 40 to fall asleep <zasnąć =zasnąć
sam|-o-|bój|-ca 37 suicide (the person) <bić ~CMP:compound #self||killing
s-|prost|-ować 10 to correct, put right <prosty #done|straight
instalować 67 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
ś-|ciskać 6 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
wy-|miot|-y 84 vomiting <wymiotować #out|throw
ząb|-ek 24 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 91 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
prze-|jawić 143 to display, to manifest <jawić =przejawiać #through
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
za-|kwater|-owa|-nie 2 accommodation <zakwaterować ~NOM:vn
maksimum 55 maximum
osiemnaście 122 eighteen
roz-|mieszcz|-enie 2 distribution, layout <rozmieścić ~NOM:vn #around|place
ewidentny 0 evident, obvious
wy-|głaszać 6 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
aglomeracja 1 conurbation, metropolitan area
s-|chorz|-enie 2 ailment, condition <chory #done||(noun)
marchew 314 carrot, carrots
za-|mroz|-ić 90 to freeze (something) <mrozić =zamrażać #all over
o-|calać 40 to save, rescue <ocalić =ocalić ~ASP:ipf
po-|gratulować 98 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 22 decision, outcome <rozstrzygnąć ~NOM:vn
spacer|-ować 36 to stroll, go for a walk <spacer
mentalny 0 mental
obrzydzić 47 to put (someone) off =obrzydzać
wał|-ek 24 roller; rolling pin <wał ~DIM:m #shaft, roller
przy-|bliżać 6 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf
wróżyć 138 to tell fortunes; to bode =powróżyć
żar 26 glow, heat, embers
wy-|żyw|-ienie 2 board, food <wyżywić ~NOM:vn
s-|płacać 6 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 2 passion, fondness
klej 51 glue
o-|słabiać 6 to weaken <osłabić =osłabić ~ASP:ipf
krawat 244 tie, necktie
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
wy-|daj|-ny 5 efficient, productive <wydać ~ADJ:ny
za-|budowa|-nie 2 building, farm building <zabudować ~NOM:vn
za-|kręcić 54 to turn, to spin; to turn off (a tap) <kręcić =zakręcać #shut
z-|nie-|czul|-ić 39 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
wy-|czerp|-ywać 252 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
trzeźwy 5 sober; clear-headed
ananas 127 pineapple
precyzja 1 precision
nie-|obecny 0 absent <obecny ~ADJ:neg
pod-|kreśl|-enie 2 underlining; emphasis <podkreślić ~NOM:vn
bocian 99 stork
kielich 147 goblet, chalice
syrop 4 syrup
dyskryminować 168 to discriminate against
rozstrzygać 6 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
roz-|przestrzen|-ić 87 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
po-|modlić 598 (się) to pray <modlić =modlić ~ASP:pf
fałsz 51 falsehood
łoś 319 elk, moose
na-|kręcać 48 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
plastyka 20 visual arts
nagradzać 6 to reward, give a prize to <nagrodzić =nagrodzić
izolować 11 to isolate; to insulate
numer|-ek 24 ticket with a number (in a queue) <numer ~DIM:m
baśń 391 fairy tale
ws-|trząs|-nąć 177 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 2 disgust <obrzydzić ~NOM:vn
brat|-anek 65 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 376 to come to hate <nienawidzić =nienawidzić ~ASP:pf
z-|nie-|czul|-enie 2 anaesthetic <znieczulić ~NOM:vn
wz-|nies|-ienie 2 hill, rise <wznieść ~NOM:vn
grusz|-ka 3 pear <grusza ~DIM:fn
ocet 553 vinegar
prze-|dłużać 6 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf
sześćdziesiąt 169 sixty
przebyć 155 to cover (a distance), to go through =przebywać
powtórz|-enie 2 repetition <powtórzyć ~NOM:vn
o-|szal|-eć 214 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 11 to update <aktualny =zaktualizować
skan 4 scan
ob-|ciążać 6 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
dziewięć|-dziesiąt|-y 59 ninetieth <dziewięćdziesiąt
przezięb|-ienie 2 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
za-|czerpnąć 96 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
czternaście 122 fourteen
po-|sypać 126 to sprinkle <sypać =posypywać #all over
rebelia 1 rebellion
siedemnaście 122 seventeen
lajk 225 like (on social media)
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
trzy|-na-|-st|-y 69 thirteenth <trzynaście
rozpraszać 6 to scatter, to disperse; to distract <rozproszyć =rozproszyć
szczot|-eczka 3 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 91 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 5 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 331 to baptise <chrzcić =chrzcić ~ASP:pf
s-|tłumić 42 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 42 to arouse interest <ciekawić =zaciekawiać
śliw|-ka 3 plum <śliwa ~DIM:fn
siostrz|-eniec 201 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 174 bruise <siny #blue|thing
u-|czu|-l|-ić 39 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
płat 244 slice, flake, lobe
nit|-ka 3 thread <nić ~DIM:fn
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 25 Grunwald (a village; the battle of 1410)
krąż|-enie 2 circulation <krążyć ~NOM:vn
plaster 339 sticking plaster; slice
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
ser|-nik 18 cheesecake <ser ~SFX:nik
zasłonić 254 to cover, to block (a view) =zasłaniać
stanowczy 29 firm, decisive
groza 224 horror, dread
s-|prost|-owa|-nie 2 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 90 to paralyse, to shock (electricity) =porażać
od-|kup|-ienie 2 redemption <odkupić ~NOM:vn
powikłanie 2 complication
za-|opiek|-ować 180 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
wy-|ciec 263 to leak out <ciec =wyciekać #out
kucyk 174 ponytail; pony
łabędź 246 swan
błyskaw|-ica 27 flash of lightning <błyskać #|thing
u-|zależ|-n|-iać 16 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|tocz|-ny 5 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
za-|szczepić 42 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
do-|radzać 66 to advise <doradzić =doradzić ~ASP:ipf
zięć 368 son-in-law
koordynować 11 to coordinate
s-|frustrować 93 to frustrate <frustrować =frustrować ~ASP:pf
po-|z-|bywać 262 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 2 humiliation <upokorzyć ~NOM:vn
kałuża 27 puddle
na-|głośn|-ienie 2 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 109 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 98 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 46 previous, prior <przed #(faded)|before|(adjective)
psychiatria 1 psychiatry
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 6 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 2 exhaustion <wyczerpać ~NOM:vn
rodzynka 3 raisin
o-|gol|-ić 561 to shave <golić =golić ~ASP:pf
zakon|-nik 17 monk <zakon ~SFX:nik
eksplodować 150 to explode
paragon 4 receipt (from a till)
szal|-ik 18 scarf <szal ~DIM:m
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
strych 70 attic, loft
klamka 3 door handle
kasować 67 to validate (a ticket); to delete =skasować
podleg|-ły 53 subordinate <podlegać #|…-ed
odchylić 39 to tilt back; (się) to deviate =odchylać
klapek 24 flip-flop, slider
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
pchnąć 96 to push, to shove <pchać =pchać
jednoczyć 102 to unite, to unify =zjednoczyć
zwierz 227 beast, wild animal; game
s-|kusić 664 to tempt <kusić =kusić ~ASP:pf
od-|puszczać 40 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 337 damp, moisture
za-|licz|-enie 2 pass, credit (at university) <zaliczyć ~NOM:vn
po-|słusz|-ny 5 obedient <słuchać ~ADJ:ny #after|listen
majonez 4 mayonnaise
u-|dogodn|-ienie 2 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 230 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 16 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
ws-|trząsać 6 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
po-|być 342 to be, to stay (for a while) <być #a while
zrzeszenie 2 association
u-|stanawiać 6 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 2 delusion
Słowak 17 a Slovak
z-|równ|-ać 31 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
sześć|-dziesiąt|-y 59 sixtieth <sześćdziesiąt
kleszcz 192 tick (the insect)
wy-|promować 10 to promote <promować =promować ~ASP:pf
pod-|po-|wiedzieć 589 to prompt, to suggest <powiedzieć =podpowiadać #secretly
zadowalać 16 to satisfy, to please <zadowolić =zadowolić
magnes 4 magnet
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
modyfikować 11 to modify =zmodyfikować
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 193 clear chicken soup
trzysta 285 three hundred
dyskretny 5 discreet
wybacz|-enie 2 forgiveness <wybaczyć ~NOM:vn
po-|ćwiczyć 109 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
przy-|zwyczajać 88 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf
perfekcja 1 perfection
ob-|służ|-yć 15 to serve (customers) <służyć =obsługiwać #all around
prze-|tworzyć 178 to process, to convert <tworzyć =przetwarzać #over again
teść 368 father-in-law
parapet 9 windowsill
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
s-|późniać 16 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf
roz-|różn|-ienie 2 distinction <rozróżnić ~NOM:vn
prze-|kroić 622 to cut through, to cut in two <kroić #through
edukować 11 to educate
pędzel 154 paintbrush
profesja 1 profession
dogodny 5 convenient, suitable
krzyż|-ówka 3 crossword; crossroads; cross (between breeds) <krzyż #cross
dmuchać 6 to blow =dmuchnąć
krocz|-yć 102 to stride <krok #|(verb)
kran 4 tap
wdzięk 13 charm, grace
komplikować 103 to complicate =skomplikować
demonstrować 11 to demonstrate =zademonstrować
indyk 68 turkey
sofa 7 sofa, couch
ingerować 36 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
weryfikować 11 to verify =zweryfikować
genet|-yka 20 genetics <gen #|-ics
swędzieć 686 to itch
transmitować 11 to broadcast, to transmit
łaźnia 30 public baths
filiżanka 3 cup (for tea, coffee)
widły 733 pitchfork
leń 515 lazy person
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
szczotka 3 brush
kwadrans 511 quarter of an hour
ob-|jaśn|-ić 41 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
drzem|-ka 3 nap <drzemać ~NOM:ek
wiśnia 30 (sour) cherry, cherry tree
pozbawiać 6 to deprive (of something) <pozbawić =pozbawić
kreda 28 chalk
klasyfikować 11 to classify =sklasyfikować
zaległy 53 overdue
konstruować 67 to construct =skonstruować
ze-|mścić 792 (się) to take revenge <mścić =mścić ~ASP:pf
gromada 28 group, bunch
łosoś 319 salmon
za-|o-|patr|-ywać 58 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
gnić 461 to rot =zgnić
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
wy-|sypać 126 to spill, to tip out <sypać =wysypywać #out
błyskaw|-iczny 0 lightning-fast, instant <błyskawica ~ADJ:ny
wy-|równ|-ywać 58 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
wyzwalać 6 to liberate, to free, to release <wyzwolić =wyzwolić
po-|lep|-sz|-enie 2 improvement <polepszyć ~NOM:vn
pożyczać 6 to lend; to borrow (from: od) <pożyczyć =pożyczyć
za-|wstydz|-ić 47 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
zbroj|-enie 2 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
na-|wróc|-enie 2 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 2 condition, conditioning <uwarunkować ~NOM:vn
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|cielać 6 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf
gąbka 3 sponge
kilkoro 190 a few (children, or a mixed group) <kilka
kołdra 270 duvet, quilt
prze-|mieśc|-ić 76 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 148 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 2 deviation <odchylić ~NOM:vn
kłódka 3 padlock
s-|kracać 6 to shorten, to cut short <skrócić =skrócić ~ASP:ipf
w-|ręczać 6 to hand over, to present <wręczyć =wręczyć ~ASP:ipf
starczać 43 to be enough, to last <starczyć =starczyć
trampek 171 canvas shoe, trainer
na-|bywać 6 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
u-|tonąć 219 to drown <tonąć =tonąć #(faded)
o-|grzać 257 to warm, to heat <grzać =ogrzewać
dwukrotny 0 double, twofold
chłód 60 chill, coolness
gniazd|-ko 52 socket (for a plug); little nest <gniazdo ~DIM:fn
tar|-cie 22 friction <trzeć ~NOM:vn
po-|żał|-ować 82 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 19 lettuce
solidarny 5 loyal to each other, showing solidarity
krawiec 106 tailor
pod-|grzewać 6 to heat up <podgrzać =podgrzać ~ASP:ipf
wymiotować 103 to vomit =zwymiotować
wy-|schnąć 763 to dry up, to get dry <schnąć =schnąć #out
spierać 262 (się) to argue
piżama 7 pyjamas
za-|spokajać 6 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf
prze-|ścier|-adło 114 sheet (on a bed) ~SFX:tool #over|spread
sprząt|-aczka 3 cleaner (woman) <sprzątać #|woman
prze-|szuka|-nie 2 search <przeszukać ~NOM:vn
piszczeć 205 to squeak, to squeal =pisnąć
u-|miark|-owa|-nie 2 moderation <umiarkować ~NOM:vn
sandał 650 sandal
redukować 11 to reduce =zredukować
u-|nie-|waż|-n|-ienie 2 annulment <unieważnić ~NOM:vn
pielęgnować 11 to nurse, to tend
sauna 7 sauna
kpić 500 to mock =zakpić
nafta 19 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 173 scissors <nożyce #knife|little
w-|kręcić 54 to screw in; (informal) to wind up <kręcić =wkręcać #in
wy-|mieszać 31 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 214 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
musztarda 28 mustard
budyń 404 blancmange, custard-like pudding
tłuc 704 to break, to smash (glass); to pound =stłuc
kelner|-ka 3 waitress <kelner ~SFX:fem
komponować 11 to compose =skomponować
wy-|syp|-ka 3 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
szeptać 690 to whisper =szepnąć
za-|żal|-enie 2 complaint <żalić #(faded)|complain|…-ing
fach|-owy 0 professional, expert <fach ~ADJ:owy
eksponować 11 to display, to emphasise =wyeksponować
bandaż 389 bandage
fasol|-ka 3 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
gaz|-ować 146 to carbonate (a drink); to gas <gaz
sierp 50 sickle
kapeć 485 slipper
szpinak 13 spinach
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
upośledzenie 2 disability, impairment
furtka 3 gate, garden gate
u-|pokarzać 6 to humiliate <upokorzyć =upokorzyć ~ASP:ipf
po-|rozumiewać 40 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
mech 529 moss
jabłoń 131 apple tree
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 2 explanation <objaśnić ~NOM:vn #make|clear
zbyt|-ni 46 excessive <zbyt #|(adjective)
jaszczurka 3 lizard
o-|truć 142 to poison <truć =truć ~ASP:pf
za-|sypać 126 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
gips 4 plaster (cast)
z-|wlekać 262 to put off, to delay (with: z) <wlec #(faded)
wy-|równa|-nie 2 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 21 abundance, comfort <dostać ~NOM:ek #enough|stand
za-|pał|-ka 3 match (to light a fire) <zapalić ~NOM:ek #starting|burn
galaret|-ka 3 jelly <galareta ~DIM:fn
barszcz 71 beetroot soup, borscht
wieprz 192 hog
osłaniać 6 to shield <osłonić =osłonić
wy-|walać 40 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
roze-|rwać 108 to tear apart; (się) to have some fun <rwać =rozrywać #apart
sarna 651 roe deer
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
pier|-nik 18 gingerbread <pieprz #pepper|thing
od-|wieźć 255 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 450 jeans
wy-|palać 48 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 796 to go out (of a light, a fire) <gasnąć =gasnąć #done
czar|-ować 36 to cast spells, to charm <czar =oczarować
konsekwentny 5 consistent
błękit 9 sky blue
ze-|mdl|-eć 214 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
wierzba 7 willow
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
z-|jawiać 117 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
od-|suwać 48 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
kuchen|-ka 3 cooker, stove <kuchnia ~DIM:fn #kitchen
ketchup 4 ketchup
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 40 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
siedem|-dziesiąt|-y 59 seventieth <siedemdziesiąt
pięćset 237 five hundred
anonim 4 anonymous letter
grosz|-ek 21 peas; polka dot <groch ~DIM:m
na-|karmić 42 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 132 peach
aplikować 11 to apply (for: o)
kopyto 112 hoof
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
za-|wieszać 6 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
wy-|prać 759 to wash (clothes) <prać =prać ~ASP:pf
mop 127 mop
meldować 103 to report; to register (an address) =zameldować
rzeź|-nik 17 butcher <rzeź ~SFX:nik
z-|wątpić 143 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 92 to put out, to switch off (a light) <gasić =gasić #done
drapać 289 to scratch =podrapać
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
przy-|należeć 205 to belong, to be a member (of: do) <należeć
o-|parz|-enie 2 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 95 comb
sygnal|-izować 11 to signal <sygnał =zasygnalizować
hydraulik 17 plumber
gasnąć 455 to go out (of a light, a fire), to fade =zgasnąć
za-|licz|-ka 3 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 169 seventy
eksploatować 11 to exploit, to run (machines)
braknąć 400 to be lacking, to run out =zabraknąć
tajemny 5 secret, arcane
osiemdziesiąt 169 eighty
przy-|wozić 264 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 33 carpenter, joiner <stół ~SFX:arz
u-|przedzać 179 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
rog|-al 639 croissant, crescent roll <róg #|(noun)
wiercić 152 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
miel|-ony 97 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 67 to fund; to treat (someone to) =ufundować
hulaj|nog|-a 175 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
żubr 166 bison (European)
odsłaniać 6 to uncover, to reveal, to unveil <odsłonić =odsłonić
od-|nawiać 6 to renew, to renovate <odnowić =odnowić ~ASP:ipf
reklam|-acja 1 complaint (about goods) <reklamować #complain
świerk 13 spruce
przy-|łączać 48 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf
wór 745 sack
miot|-ła 324 broom <mieść #sweep|thing for
wy-|po-|czą|-ć 758 to have a good rest =wypoczywać #to the end|(faded)|rest
krzyż|-ować 11 to cross <krzyż =skrzyżować
wielbić 736 to adore, to worship
za-|twierdzać 6 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 273 Rus (the old East Slavic lands)
suwerenny 0 sovereign
nożyce 151 shears, large scissors <nóż
lot|-nik 17 airman <lot ~SFX:nik
od-|notow|-ywać 558 to note, to record <odnotować =odnotować ~ASP:ipf
teka 20 briefcase, portfolio
pieczarka 3 button mushroom
cwany 424 crafty, sly (informal)
za-|imponować 82 to impress <imponować =imponować ~ASP:pf
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 213 to wipe, to dry <trzeć =wycierać #off
groch 70 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
żółt|-ko 52 (egg) yolk <żółty #|thing
ob-|alać 6 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
manifestować 36 to demonstrate, to show =zamanifestować
meld|-unek 21 report; registration (of address) <meldować ~NOM:ek
pępek 24 navel, belly button
spocząć 674 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
arbuz 50 watermelon
tulipan 128 tulip
szczypta 19 a pinch (of salt)
kasj|-er 32 cashier <kasa #|one who
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
rwać 646 to tear, to pluck =porwać
za-|apel|-ować 770 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
wy-|cier|-aczka 3 doormat; windscreen wiper <wycierać #off|rub|thing for
osiem|-dziesiąt|-y 59 eightieth <osiemdziesiąt
po-|dążyć 110 to follow, to head (for) <dążyć =podążać #off|head for
rajstopy 79 tights
za-|bawiać 16 to entertain <zabawić =zabawić ~ASP:ipf
w-|skak|-iwać 748 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
Helsinki 173 Helsinki
sygnaliz|-acja 1 signalling, signals; traffic lights <sygnalizować
gołąb|-ek 171 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
ode-|tch|-nąć 118 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
brokuł 34 broccoli
archeologia 1 archaeology
za-|sil|-ić 39 to power, to supply, to feed <siła =zasilać #make||(verb)
łudzić 240 to delude; (się) to have illusions
po-|wierzać 6 to entrust <powierzyć =powierzyć ~ASP:ipf
za-|protest|-ować 98 to protest <protestować =protestować ~ASP:pf
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 538 (się) to take revenge =zemścić
morela 1 apricot
mrugać 16 to blink, to wink =mrugnąć
kichać 88 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
siostrz|-enica 27 niece (a sister’s daughter) <siostra #sister|daughter of
blondyn 63 blond man
okulista 61 eye doctor
za-|mraż|-arka 3 freezer <zamrażać ~SFX:tool
prze-|kręcić 54 to turn; to twist (words) <kręcić =przekręcać #past
wy-|kąp|-ać 755 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
liz|-ak 18 lollipop <lizać #|thing
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
u-|czu|-l|-enie 2 allergy <uczulić ~NOM:vn
po-|kłócić 594 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
mandarynka 3 mandarin, tangerine
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
Andersen 44 Andersen (a surname)
s-|kłamać 662 to lie, tell lies <kłamać =kłamać ~ASP:pf
pod-|palać 48 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
stabil|-izować 11 to stabilise <stabilny =ustabilizować
żur|-ek 21 sour rye soup <żur ~DIM:m
Himalaje 236 the Himalayas
wz-|rusz|-enie 2 emotion, being moved <wzruszyć ~NOM:vn
za-|nie-|db|-ywać 125 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 11 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 36 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 3 blueberry; lingonberry
reklam|-ówka 3 plastic carrier bag; advert <reklama
teraź|-n|-iejszy 105 present, current <teraz #||of …
jaskółka 3 swallow (bird)
prasować 67 to iron =wyprasować
po-|myśl|-ny 5 favourable, successful <myśl ~ADJ:ny #according to|thought
wy-|kańczać 6 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf
syren|-ka 3 little mermaid <syrena ~DIM:fn
narc|-iarz 33 skier <narta ~SFX:arz
z-|wymiotować 82 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 172 gutter (on a roof)
kiwi 62 kiwi fruit
konsultować 11 to consult =skonsultować
literat 35 man of letters, writer
wy-|kreślić 39 to cross out; to plot <kreślić =wykreślać #out
wazon 4 vase
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
po-|pytać 211 to ask around <pytać #one by one
roz-|dziel|-czy 29 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 6 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
melon 127 melon
rekrutować 11 to recruit =zrekrutować
pietruszka 3 parsley; parsley root
migdał 34 almond
żen|-ić 805 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 6 to commission, to assign, to order (work) <zlecić =zlecić
parz|-yć 78 to burn, to scald; to brew <para =oparzyć #steam|(verb)
dekorować 11 to decorate =udekorować
siedemset 659 seven hundred
sporadyczny 0 sporadic, occasional
prze-|chować 31 to store, to keep <chować =przechowywać #through|keep
praw|-o-|sław|-ie 64 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
krasnoludek 501 dwarf (in fairy tales)
porażać 16 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 89 yard, courtyard <dwór #by
krów|-ka 3 little cow; a soft fudge <krowa ~DIM:fn
przy-|cisnąć 177 to press (down, against) <cisnąć =przyciskać #onto
strzykaw|-ka 3 syringe <strzykać ~NOM:ek
z-|gnić 156 to rot <gnić =gnić #done
kalafior 74 cauliflower
chrapać 408 to snore
o-|późniać 6 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf
tkać 123 to weave =utkać
zarażać 16 to infect; (się) to catch (an illness) <zarazić =zarazić
dorsz 192 cod
osłonić 254 to shield =osłaniać
wy-|przedać 760 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 6 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szew|-c 692 shoemaker <szyć #sew|one who
przy-|tyć 156 to put on weight <tyć =tyć #on
żeber|-ko 52 spare rib; little rib <żebro ~DIM:fn
u-|praw|-n|-iać 107 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formułować 67 to formulate, to word =sformułować
lokować 11 to place, to invest =ulokować
mundur|-ek 24 school uniform <mundur ~DIM:m
dziewięćdziesiąt 169 ninety
tuńczyk 68 tuna
rekomendować 11 to recommend =zarekomendować
sześcioro 190 six (children, or a mixed group) <sześć
w-|liczyć 15 to include, to count in <liczyć =wliczać #in
od-|liczyć 15 to count off; to deduct <liczyć =odliczać #away
prze-|lat|-ywać 253 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
toast 80 toast (to somebody’s health)
po-|błogosławić 42 to bless <błogosławić =błogosławić ~ASP:pf
od-|budow|-ywać 58 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
czesać 427 to comb; (się) to comb one’s hair =uczesać
kisiel 275 thin fruit jelly, a starch dessert
wy-|w-|nios|-k|-ować 93 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
pleść 585 to weave, to braid; to babble =zapleść
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
czterysta 285 four hundred
roz-|czarow|-ywać 643 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 442 to doze =zdrzemnąć
szlafrok 18 dressing gown
u-|szkadzać 6 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf
tankować 11 to fill up with petrol =zatankować
łydka 3 calf (of the leg)
frustrować 239 to frustrate =sfrustrować
u-|praszczać 16 to simplify <uprościć =uprościć ~ASP:ipf
surów|-ka 3 raw vegetable salad <surowy #|thing
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
cukinia 1 courgette, zucchini
o-|cieplać 251 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf
administrować 11 to administer, to manage
przeciekać 107 to leak =przeciec
szarlotka 3 apple cake
tknąć 369 to touch (at all)
dziewiętnaście 122 nineteen
ś-|cierać 6 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
stukać 16 to knock, to tap =stuknąć
po-|ręcz 77 handrail, banister <ręka #along|hand
do-|pasow|-ywać 58 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
szes|-na-|-st|-y 69 sixteenth <szesnaście
rdza 204 rust
s-|tłuc 363 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
o-|dzi|-ać 334 to clothe, to dress (formal) =odziewać #around|dress|(verb)
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 1 microwave <fala #tiny|wave
pięcioro 190 five (children, or a mixed group) <pięć
po-|lep|-sz|-ać 16 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 69 fourteenth <czternaście
pod-|grzać 257 to heat up <grzać =podgrzewać #up
spryt 9 cleverness, cunning
po-|rząd|-k|-ować 11 to tidy, to put in order <porządek =uporządkować #along|row|thing
kufel 154 beer mug
różnicować 11 to differentiate, to diversify =zróżnicować
prze-|cen|-a 7 price cut, sale <przecenić #over again
u-|chwalać 48 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
u-|pewniać 40 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf
od-|rywać 6 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 352 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
po-|zazdrośc|-ić 350 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
u-|syp|-iać 6 to put to sleep; to be falling asleep <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
plaster|-ek 24 thin slice; small plaster <plaster ~DIM:m #slice, plaster
konserwatyzm 4 conservatism
o-|świetlać 6 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf
tulić 710 to cuddle =przytulić
roz-|rywać 6 to tear apart <rozerwać =rozerwać ~ASP:ipf
fiolet 9 purple, violet
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 36 to wage war <woj
roz-|śmiesz|-yć 109 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
kromka 3 slice (of bread)
osiem|-na-|-st|-y 69 eighteenth <osiemnaście
zbyć 155 to brush off; to sell off =zbywać
ropucha 159 toad
za-|śmiać 349 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 24 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 40 to glance, to peek =zerknąć
asystować 36 to assist
po-|zywać 48 to sue, to take to court <pozwać =pozwać ~ASP:ipf
po-|drapać 126 to scratch <drapać =drapać ~ASP:pf
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 6 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 161 (się) to have a nap <drzemać =drzemać
za-|troszcz|-yć 109 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
prze-|świetl|-ić 210 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
bransoleta 19 bracelet (large), bangle
za-|burzać 16 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf
roz-|budow|-ywać 58 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
żaluzja 1 blind (on a window)
u-|waż|-ny 5 attentive, careful <uwaga ~ADJ:ny
na-|głaśniać 6 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf
na-|jem|-ca 37 tenant <nająć ~SFX:agent
wy-|pożyczać 48 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
trzaskać 16 to bang, to slam; to crack =trzasnąć
z-|mielić 39 to grind, to mince <mielić =mielić ~ASP:pf
za-|truwać 6 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 11 to edit =zredagować
po-|skutk|-ować 98 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 33 bricklayer <mur ~SFX:arz
za-|mieść 378 to sweep up <mieść =zamiatać #all over
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
po-|rzecz|-ka 3 currant (red or black) <rzeka #along|river|thing
konduktor 32 ticket inspector, train guard
czub 50 crest, tuft
piecząt|-ka 3 rubber stamp, stamp <pieczęć ~DIM:fn
syn|-owa 182 daughter-in-law <syn #|(noun)
ś-|cisnąć 177 to squeeze <cisnąć =ściskać #together
żelaz|-ko 52 iron (for clothes) <żelazo ~DIM:fn
od-|lat|-ywać 253 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
czterdziest|-ka 3 forty; fortieth birthday <czterdzieści #forty|thing
na-|kreślić 39 to sketch, to outline <kreślić =kreślić ~ASP:pf
s-|puchnąć 259 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 93 to offer (food, a drink) to <częstować =częstować #done
sum|-ować 11 to add up <suma =zsumować
wy-|tatuować 93 to tattoo <tatuować =tatuować ~ASP:pf
za-|miatać 40 to sweep <zamieść =zamieść ~ASP:ipf
równ|-o-|czes|-ny 140 simultaneous <czas ~CMP:compound #equal||time
s-|kle|-ić 249 to glue together <kleić =kleić #together
regał 34 shelving unit, bookcase
wy-|ciekać 107 to leak out <wyciec =wyciec ~ASP:ipf
za-|wiad|-am|-iać 16 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
s-|trawić 42 to digest <trawić =trawić ~ASP:pf
staran|-ny 5 careful, neat <starać ~ADJ:ny
prze-|kręcać 48 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
przedsiębiorczy 29 enterprising
kum 44 godfather of one’s child; crony
od-|separować 10 to separate <separować =separować #apart
wz-|nawiać 48 to resume, to renew <wznowić =wznowić ~ASP:ipf
ulotny 5 fleeting
mdły 53 bland, insipid; sickly
syty 144 full, not hungry any more
komoda 83 chest of drawers
wiert|-arka 3 drill <wiercić ~SFX:tool
częstować 103 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 97 one’s own (brother, mother: by birth) <rodzić ~PART:ny
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 142 to sew <szyć =szyć ~ASP:pf
z-|irytować 93 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerwować 67 to book, to reserve =zarezerwować
po-|smak|-ować 82 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
ob-|jaśniać 6 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
seler 74 celeriac, celery
siedem|-na-|-st|-y 69 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
u-|bez-|pieczać 6 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf
konsumować 67 to consume =skonsumować
emigrować 150 to emigrate =wyemigrować
osiemset 569 eight hundred
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
w-|kręcać 123 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 209 to come into bloom <kwitnąć =zakwitać #starting
zombi 380 zombie
wy-|silać 117 (się) to make an effort <wysilić =wysilić ~ASP:ipf
po-|spieszyć 109 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 116 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 179 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
trud|-n|-ić 707 (się) to do for a living <trudny ~VRB:ić
mobilizować 11 to mobilise, to motivate =zmobilizować
przy-|wyk|-nąć 209 to get used to #to|used to|(verb)
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 69 nineteenth <dziewiętnaście
po-|nawiać 48 to renew, to repeat <ponowić =ponowić ~ASP:ipf
oszczędny 5 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 100 swelling <opuchnąć #all around|swell|(noun)
bakłażan 127 aubergine, eggplant
dotować 146 to subsidise
za-|żart|-ować 98 to joke, to be kidding <żartować =żartować ~ASP:pf
wy-|mierzać 6 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf
wy-|słuch|-iwać 765 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 3 shoelace <sznurować
słój 665 large jar; ring (in wood)
od-|dzwon|-ić 212 to call back <dzwonić =oddzwaniać #back|ring|(verb)
sześćset 237 six hundred
chrzc|-iny 79 christening party <chrzcić #|(noun)
migrować 36 to migrate
śmigło 261 propeller
wdow|-iec 106 widower <wdowa #|man
herbat|-nik 174 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
przy-|stosow|-ywać 58 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
żywopłot 9 hedge
prze-|świetl|-enie 2 X-ray <prześwietlić ~NOM:vn
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
definitywny 0 definitive
wyposażać 48 to equip, to fit out (with: w) <wyposażyć =wyposażyć
za-|syp|-ywać 125 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
schab 4 pork loin
kaszl|-eć 488 to cough <kaszel #|(verb)
po-|wędrować 98 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurzać 40 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf
brat|-anica 27 niece (a brother’s daughter) <brat #|daughter of
równoważyć 78 to balance, to offset =zrównoważyć
prze-|ceniać 48 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf
za-|nie-|czyszczać 6 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf
czereśnia 30 sweet cherry
kożuch 147 sheepskin coat; skin (on milk)
przy-|tom|-ny 5 conscious, alert ~ADJ:ny #at|that
pieścić 583 to caress, to fondle =popieścić
prze-|cen|-ić 87 to mark down; to overestimate <cenić =przeceniać #over again; too much
w-|sypać 750 to pour in (flour, sugar) <sypać =wsypywać #in
od-|wilż 77 thaw <wilgoć #(faded)
wlec 740 to drag
za-|mrażać 6 to freeze (something) <zamrozić =zamrozić ~ASP:ipf
gośc|-ina 7 hospitality, staying as a guest <gość #|(noun)
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
ostatek 24 remnant, the last of
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 40 to lower <zniżyć =zniżyć ~ASP:ipf #down|low
mdl|-eć 528 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
o-|krążać 16 to circle, go round <okrążyć =okrążyć ~ASP:ipf
rzodkiew|-ka 3 radish <rzodkiew ~DIM:fn
wy-|stygnąć 209 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
grzmieć 472 to thunder =zagrzmieć
delegować 67 to delegate =oddelegować
firanka 3 net curtain
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
modernizować 536 to modernise =zmodernizować
ze-|żreć 795 to scoff, to gobble up <żreć =żreć ~ASP:pf
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
ze-|skan|-ować 10 to scan <skanować =skanować #done
puchnąć 633 to swell =spuchnąć
igrać 40 to toy (with), to trifle <grać
obrzydzać 43 to put (someone) off <obrzydzić =obrzydzić
przebaczać 16 to forgive <przebaczyć =przebaczyć
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 40 to hear confession; (się) to confess =wyspowiadać
przy-|śn|-ić 265 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 3 liver (as food) <wątroba ~DIM:fn
gnać 459 to race, rush; to drive (cattle)
adaptować 11 to adapt, to convert
twaróg 216 curd cheese, white cheese
za-|gotow|-ać 10 to bring to the boil <gotować =zagotowywać #starting
śliwa 7 plum tree
przy-|służ|-yć 109 (się) to do (someone) a service <służyć #to
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
u-|czesać 371 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
wy-|kładz|-ina 7 fitted carpet, floor covering <wykładać #all over|lay|thing
o-|panow|-ywać 167 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
stygnąć 316 to cool down, go cold =wystygnąć
dystrybuować 168 to distribute
na-|pinać 6 to tighten, tense <napiąć =napiąć ~ASP:ipf #|stretch
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 7 margarine
kląć 493 to swear, to curse =zakląć
kopyt|-ko 52 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 764 (się) to make an effort <siła =wysilać #to the end||(verb)
korespondować 36 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
wściekać 88 (się) to get furious <wściec =wściec
prze-|chow|-alnia 30 left-luggage office <przechować ~SFX:place #through|keep
ob-|win|-ić 87 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
na-|ślad|-owa|-nie 327 imitation <naśladować ~NOM:vn
nie-|czu|-ły 53 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydzać 16 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf
za-|dłużać 40 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf
sunąć 341 to glide, to slide
konserwować 11 to preserve, to maintain =zakonserwować
pod-|wieczor|-ek 344 afternoon tea, a snack before evening <wieczór #towards|evening|thing
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
angina 7 tonsillitis
marz|-nąć 526 to be freezing cold, to freeze <mróz =zmarznąć #frost|(verb)
czołgać 16 (się) to crawl
rog|-al|-ik 174 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 801 to get cold, to freeze <marznąć =marznąć #done
soczewica 27 lentils
zderzać 16 (się) to collide, to crash (with: z) <zderzyć =zderzyć
prze-|noc|-ować 82 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 3 sister-in-law <szwagier ~SFX:fem
sytuować 11 to situate, to locate =usytuować
lokalizować 11 to locate, to pinpoint =zlokalizować
wydarzać 43 (się) to happen, to occur <wydarzyć =wydarzyć
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
odchylać 6 to tilt back; (się) to deviate <odchylić =odchylić
kaleka 20 cripple (offensive), disabled person
za-|szok|-ować 93 to shock <szokować =szokować ~ASP:pf
pod-|po-|rządkow|-ywać 167 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 409 to baptise <chrzest =ochrzcić
Galia 1 Gaul
dziewięćset 237 nine hundred
szczenię 101 pup, puppy
po-|wiać 349 to blow (of the wind) <wiać =wiać ~ASP:pf
w-|kręt 134 screw (for wood) <wkręcić #in|turn
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 766 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
za-|świecić 782 to switch on (a light); to light up <świecić =zaświecać #starting
z-|bywać 251 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
niknąć 547 to fade, to disappear =zniknąć
prze-|czuwać 117 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
z-|nie-|czulać 107 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf
wy-|spowiadać 116 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
galareta 19 aspic, jelly
po-|gardzać 48 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 103 (się) to haggle, to bargain <targ
za-|tęsknić 265 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 783 to shake <trząść =trząść ~ASP:pf
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
kalecz|-yć 482 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 48 to notice, spot <spostrzec =spostrzec
tytułować 67 to title, to give a title to =zatytułować
wy-|kop|-ywać 125 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
cielę 101 calf
za-|strzegać 117 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
wy-|przedawać 761 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 120 to burst out, to billow (of flames, smoke) =buchnąć
grejpfrut 466 grapefruit
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
po-|gardzić 208 to scorn <gardzić =pogardzać #done
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 5 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
po-|now|-ić 158 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
rezydować 36 to reside
nakleić 249 to stick on =naklejać
przy-|ciskać 48 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
kareta 19 carriage, coach
z-|dążać 179 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
grusza 27 pear tree
w-|tyk|-ać 16 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
mleć 535 to grind, to mince (in everyday speech often mielić) =zemleć
prze-|budow|-ywać 125 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
pojemny 5 capacious, roomy
sprzeczać 43 (się) to bicker
humanistyka 20 the humanities
ziewać 40 to yawn =ziewnąć
s-|kalecz|-enie 2 cut, small wound <skaleczyć ~NOM:vn
ciskać 40 to hurl
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|przyjaźniać 40 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 653 to get dry, to dry =wyschnąć
bagietka 3 baguette
chwiać 411 to shake, sway; (się) to wobble
o-|puchnąć 259 to swell up <puchnąć =puchnąć #all around
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
ś-|cier|-ka 3 cloth, dishcloth <ścierać ~NOM:ek
hucz|-ny 5 grand, lively (of a party) <huk ~ADJ:ny #loud noise
s-|treszczać 40 to summarise <streścić =streścić ~ASP:ipf
kreślić 298 to draw, to sketch =nakreślić
kefir 26 kefir (a fermented milk drink)
po-|ganiać 88 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
po-|zmywać 330 to do the washing-up <zmywać =zmywać ~ASP:pf
do-|praw|-ić 436 to season (food) <prawić =doprawiać #extra|make right|(verb)
o-|patr|-ywać 125 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
u-|nie-|waż|-n|-iać 40 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
u-|gośc|-ić 76 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 767 to derive; (się) to come (from: z) <wieść =wywodzić #out
za-|kwitać 107 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
za-|kręcać 40 to turn off (a tap), to screw shut; to turn, to bend <zakręcić =zakręcić ~ASP:ipf
konfrontować 67 to confront, to compare =skonfrontować
roz-|głaszać 48 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf
wy-|pracow|-ywać 125 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 110 to lower <niski =zniżać ~VRB:ić #down|low
rekonstruować 67 to reconstruct =zrekonstruować
bieg|-acz|-ka 3 runner (woman) <biegacz ~SFX:fem
wnuczę 101 grandchild <wnuk
przy-|mus|-ić 92 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
naklejać 123 to stick on <nakleić =nakleić
mak|-owiec 136 poppy-seed cake <mak #|thing
u-|tkać 31 to weave <tkać =tkać ~ASP:pf
podziewać 43 (się) to get to, to be (where?) <podziać =podziać
rdz|-ewieć 636 to rust <rdza =zardzewieć #rust
po-|ślubiać 117 to marry, to wed <poślubić =poślubić ~ASP:ipf
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
błyskać 120 to flash =błysnąć
roz-|mieszczać 48 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
z-|równ|-ywać 167 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
zbawiać 88 to save, to redeem <zbawić =zbawić
wy-|egzekwować 82 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
za-|walać 88 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
wy-|wiercić 54 to drill (a hole) <wiercić =wiercić #out
przy-|piln|-ować 82 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
wz-|bronić 769 to forbid (formal) <bronić =wzbraniać #(faded)
przy-|muszać 123 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf
komercja 1 commercialism
po-|instruować 93 to instruct <instruować =instruować ~ASP:pf
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
jagnię 101 lamb (the animal)
od-|dzwan|-iać 43 to call back <dzwonić =oddzwonić #back|ring
na-|sunąć 326 (się) to come to mind; to slide on, to pull (a cap) down <sunąć =nasuwać #onto
za-|prze-|stawać 779 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
kąsać 88 to bite
na-|pędzić 208 to drive; to give (someone a fright) <pędzić =napędzać #|drive
od-|wozić 560 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
prze-|świetlać 123 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 214 to go rusty <rdzewieć =rdzewieć #over
wy-|najd|-ować 300 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
u-|zbrajać 48 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
przy-|szykować 93 to prepare, to get ready <szykować =szykować ~ASP:pf
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 40 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 93 to amend (a law) <nowelizować =nowelizować ~ASP:pf
garnąć 454 (się) to cling (to), to be drawn (to)
grodzić 468 to fence =ogrodzić
za-|świadczać 120 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf
przestrzec 348 to warn (against: przed) =przestrzegać
feminista 61 feminist (a man)
we-|tk|-nąć 96 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
za-|tweet|-ować 98 to tweet <tweetować =tweetować ~ASP:pf
sondować 103 to probe, to sound out =wysondować
prze-|dłuż|-acz 57 extension lead <przedłużać ~SFX:tool #past|long
po-|syp|-ywać 230 to sprinkle <posypać =posypać ~ASP:ipf
tatuować 146 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
prędki 133 quick
agrest 80 gooseberry
wz-|broni|-ony 97 forbidden (on signs) <wzbronić ~PART:ny
widny 5 bright, well lit
instruować 146 to instruct =poinstruować
wz-|gardzić 376 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 48 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
żur 26 sour rye soup
w-|syp|-ywać 751 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
pisnąć 338 to give a squeak <piszczeć =piszczeć
wy-|prasować 93 to iron <prasować =prasować ~ASP:pf
rzodkiew 649 radish, daikon
transformować 188 to transform
od-|żyw|-ić 42 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 90 to defrost, to thaw <mrozić =rozmrażać #un-
o-|świecać 88 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
na-|boż|-ny 5 pious <bóg ~ADJ:ny #on|God
po-|sol|-ić 288 to salt <solić =solić ~ASP:pf
firan|-a 7 net curtain (large) <firanka
wy-|syp|-ywać 252 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 43 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|kombinować 98 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
urażać 43 to offend, to hurt <urazić =urazić
po-|pędzić 599 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
lud|-ny 5 populous, crowded <lud ~ADJ:ny
za-|telefon|-ować 98 to telephone, to call <telefonować =telefonować #done
za-|po-|czątkow|-ywać 778 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
za-|mach|-nąć 161 (się) to swing (at) <machnąć #behind
kas|-ownik 18 ticket validator <kasować ~SFX:nik
prze-|ciec 263 to leak, to seep through <ciec =przeciekać #through
nastrajać 43 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 620 to have a bite, to snack <kąsać #a little
ś-|ciekać 120 to drip, to run down <ściec =ściec ~ASP:ipf
za-|gospodarow|-ywać 773 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
za-|manifestować 82 to demonstrate, to show <manifestować =manifestować ~ASP:pf
przy-|rastać 43 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
od-|cedzić 554 to strain, to drain (pasta) <cedzić =odcedzać #away
roz-|głos|-ić 644 to spread (news), to make public <głosić =rozgłaszać #to many
za-|kpić 265 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 120 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 40 to infect, to contaminate <zakazić =zakazić
po-|siać 334 to sow, to spread <siać =siać ~ASP:pf
czepić 282 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
separować 168 to separate =odseparować
synoptyk 17 weather forecaster
ze-|mleć 790 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
po-|sil|-ić 603 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
za-|meldowa|-nie 327 registration of residence <zameldować ~NOM:vn
suwać 43 to slide, to shuffle
sznur|-ować 146 to lace up <sznur =zasznurować
roz-|mrażać 88 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf
buchnąć 161 to burst out, to billow (of flames, smoke) <buchać =buchać
nowelizować 548 to amend (a law) =znowelizować
rehabilitować 637 to rehabilitate =zrehabilitować
za-|grzmieć 377 to thunder (once), to boom <grzmieć =grzmieć #suddenly
za-|ciekawiać 43 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf
do-|kańczać 117 to finish, to complete <dokończyć =dokończyć ~ASP:ipf
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
dozwalać 43 to allow, to permit <dozwolić =dozwolić
strzykać 43 to squirt; to twinge
ze-|złościć 794 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
plunąć 326 to spit <pluć =pluć
do-|prawiać 123 to season (food) <doprawić =doprawić ~ASP:ipf
za-|budow|-ywać 125 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
po-|pieścić 600 to caress <pieścić =pieścić ~ASP:pf
wryty 59 (jak wryty) rooted to the spot
za-|pleść 378 to braid, to weave <pleść =pleść ~ASP:pf
po-|silać 43 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf
za-|skarżać 88 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf
na-|wyk|-nąć 209 to get used to =nawykać #into the habit|used to|(verb)
od-|cedzać 88 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 93 to lace up <sznurować =sznurować ~ASP:pf
o-|podatkow|-ywać 230 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 355 to count, to reckon (old word)
imigrować 239 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sondować 98 to probe, to sound out <sondować =sondować ~ASP:pf
wy-|klin|-ać 43 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
zmierzchać 43 (się) to get dark, at dusk
od-|działać 211 to affect, to have an effect (on: na) <działać =oddziaływać
prze-|gapiać 43 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 109 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 43 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 627 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
o-|gradzać 88 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
zaćmiewać 43 to eclipse, outshine <zaćmić =zaćmić
o-|dzi|-ewać 43 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
za-|gotow|-ywać 220 to bring to the boil <zagotować =zagotować ~ASP:ipf
cedzić 277 to strain; to drawl
na-|wykać 43 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wodz|-ić 277 to lead round, to outline <wodzić #around
postrzec 348 to perceive =postrzegać
prywat|-yzować 617 to privatise <prywatny =sprywatyzować
przeważny 0 predominant
przeziębiać 43 (się) to catch a cold <przeziębić =przeziębić
rzezać 43 to cut, to carve (old word)
ś-|ciec 263 to drip, to run down <ciec =ściekać
za-|czerp|-ywać 220 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|świecać 43 to switch on (a light) <zaświecić =zaświecić ~ASP:ipf
`,
families: `
trzeci 46
czwarty 59
piąty 59
szósty 69
siódmy 0
ósmy 808
dziewiąty 59
dziesiąty 59
jedenasty 69
dwunasty 69
piętnasty 69
dwudziesty 69
pięćdziesiąty 59
setny 0
tysięczny 0
wyjście 22
wejście 22
przejście 22
podejście 22
wschód 60
zachód 60
przychód 60
dochód 60
schody 84
obchody 84
chodnik 18
przechodzień 809
pochodzenie 2
wyjazd 94
przyjazd 94
odjazd 94
dojazd 94
przejazd 94
zjazd 94
wjazd 94
objazd 94
najazd 94
pojazd 94
jazda 302
zajazd 94
podjazd 94
wniosek 21
donos 4
przenośnia 30
przenośny 0
nosze 810
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 381
pisarz 33
pisemny 0
rękopis 4
czasopismo 381
popis 4
zadanie 2
zdanie 2
wydanie 2
podanie 2
dodatek 21
wydatek 21
sprzedaż 77
dane 811
sprzedawca 37
nadawca 37
podatek 21
wydawca 37
przydatny 5
układ 25
wykład 25
przekład 25
zakład 25
skład 25
rozkład 25
wkład 25
przykład 25
wykładowca 37
zakładka 3
okładka 3
odpowiedź 181
opowiadanie 2
rozmowa 72
zamówienie 2
wymowa 72
umowa 72
wypowiedź 181
zapowiedź 181
mowa 72
zmowa 72
wymówka 3
wybory 84
zbiór 75
odbiór 75
ubranie 2
przebranie 2
odbiorca 37
zebranie 2
powstanie 2
postój 382
stan 4
stanowisko 56
rozstanie 2
odkrycie 22
pokrywka 3
kryjówka 3
napój 85
picie 22
pijany 0
pijak 17
napiwek 21
przeżycie 22
żywy 38
żywność 8
użytkownik 17
odbicie 22
rozbitek 65
zabójca 37
boisko 56
przebój 85
podbój 85
nabój 382
wybój 85
dowód 60
przewód 60
przewodnik 17
bezprzewodowy 0
rozwód 60
zawód 60
powód 60
wprowadzenie 2
przeprowadzka 3
zawody 84
zawodnik 17
wojewoda 383
województwo 14
myśl 812
pomysł 145
wymysł 145
przemysł 145
domysł 145
namysł 145
zmysł 145
umysł 145
bezmyślny 0
przesyłka 3
wysyłka 3
poseł 813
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
robota 279
robotnik 17
zarobki 364
wyrób 199
przeróbka 3
podróbka 3
wygląd 25
przegląd 25
przeglądarka 3
pogląd 25
światopogląd 25
wgląd 25
zakupy 84
wykup 4
kupiec 106
przekupny 0
okup 4
uczeń 814
nauka 20
naukowiec 106
uczelnia 30
nauczka 3
mydło 114
zmywarka 3
myjnia 30
umywalka 3
mycie 22
przesiadka 3
osiedle 258
posiedzenie 2
siedzenie 2
siedziba 7
posada 28
zasada 28
przesada 28
obsada 28
osada 28
osad 25
sad 25
postawa 7
wystawa 7
przedstawienie 2
przedstawiciel 139
ustawa 7
dostawa 7
nastawienie 2
podstawa 7
podstawowy 0
zestaw 4
przystawka 3
stawka 3
występ 4
następny 0
następca 37
wstęp 4
przystępny 5
zastępca 37
postęp 4
ustępstwo 14
odstęp 4
dostęp 4
dostępny 5
podstęp 4
podstępny 5
przestępca 37
przestępstwo 14
przestępny 0
bieg 13
przebieg 13
zbieg 153
zabieg 13
obieg 13
ubiegły 53
biegacz 33
biegły 141
biegun 50
biegunka 3
rzut 9
rzutnik 18
wyrzut 9
odrzutowiec 815
zarzut 9
narzuta 19
przerzutka 3
rozrzutny 5
zrzutka 3
wypadek 21
przypadek 24
przypadkowy 0
spadek 21
upadek 21
wpadka 3
napad 25
odpady 84
opady 84
spadochron 4
powrót 183
zwrot 9
zwrotka 3
zwrotnik 18
odwrót 183
odwrotny 0
przewrót 183
wywrotka 3
zawrót 183
obrót 183
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 3
nalewka 3
polewa 7
ulewa 7
lejek 24
utrzymanie 2
zajęcie 22
przyjęcie 22
przyjemny 5
przyjemność 8
wyjątek 21
pojęcie 22
pojemnik 18
ujemny 0
wynajem 816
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
ułamek 24
odłamek 24
przełom 4
załamanie 2
włamanie 2
włamywacz 33
odcinek 24
wycinek 24
przecinek 24
cięcie 22
związek 21
rozwiązanie 2
obowiązek 21
obowiązkowy 0
więzień 817
więzienie 2
więź 181
wiązanka 3
połączenie 2
włącznik 18
załącznik 18
łącznik 18
łącze 89
podział 34
oddział 34
wydział 34
rozdział 34
przedział 34
przydział 34
udział 34
dział 34
działka 3
dzielnica 27
zmiana 7
zmienny 5
zamiana 7
zamiennik 18
wymiana 7
odmiana 7
przemiana 7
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
znawca 37
znak 13
znaczenie 2
przeznaczenie 2
znaczek 24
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
prawy 38
prawo 14
prawda 28
prawnik 17
poprawny 5
sprawny 5
poprawka 3
naprawa 7
sprawa 7
sprawca 37
wyprawa 7
przyprawa 7
odprawa 818
uprawa 7
oprawa 7
przeprawa 7
rozprawa 7
wprawa 7
ród 60
odrodzenie 2
rodzice 819
rodzina 7
rodzinny 0
rodzeństwo 14
rodzaj 51
naród 60
narodowy 0
przyroda 83
uroda 28
poród 60
rodak 17
gra 306
gracz 33
nagranie 2
wygrana 182
rozgrywka 3
dogrywka 3
początek 21
początkowy 0
początkujący 29
domek 21
domowy 0
domownik 17
bezdomny 0
domator 32
rączka 3
ręczny 0
ręcznik 18
rękaw 50
rękawiczka 3
nóżka 3
nożny 0
nogawka 3
głowa 72
główka 3
główny 5
łamigłówka 3
kawiarnia 30
kawka 3
kawowy 0
kawiarka 3
księga 354
książeczka 3
księgarnia 30
księgowy 0
księgowość 8
lód 60
lody 84
lodowisko 56
lodowaty 59
lodowiec 136
lodziarnia 30
wódka 3
wodny 0
wodnisty 69
podwodny 0
wodospad 25
piekarz 33
piekarnia 30
piekarnik 18
pieczywo 14
pieczony 97
lek 68
lekarstwo 14
młodość 8
młodzież 77
młodziutki 12
starość 8
starzec 820
staruszek 65
czysty 86
czystość 8
nieczysty 69
biel 191
białawy 0
białko 52
ziemia 821
ziemniak 225
ziemski 12
podziemny 0
cudzoziemiec 106
słońce 64
słoneczko 52
słoneczny 5
słonecznik 822
pracownik 17
pracownia 30
pracowity 144
pracodawca 37
bezrobotny 0
gotowanie 2
gotowany 0
gotówka 3
Polka 3
polszczyzna 100
kwiaciarnia 30
cukiernia 30
sypialnia 30
jadalnia 30
pralnia 30
poczekalnia 30
przebieralnia 30
wypożyczalnia 30
kopalnia 30
lotnisko 56
kąpielisko 56
targowisko 56
ognisko 56
schronisko 56
środowisko 56
psisko 56
kocisko 56
chłopisko 823
domisko 56
psina 824
pralka 3
drukarka 3
ładowarka 3
koparka 3
suszarka 3
wyszukiwarka 3
odkurzacz 57
otwieracz 57
zapalniczka 3
budzik 18
czajnik 18
kucharz 33
malarz 33
bramkarz 33
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 14
słuchacz 33
tłumacz 33
właściciel 139
kierowniczka 3
sprzedawczyni 189
koleżanka 3
przyjaciółka 3
królowa 182
Amerykanin 325
Amerykanka 3
Warszawiak 17
Krakowianin 163
Niemiec 106
mieszkaniec 201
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
państwo 14
małżeństwo 14
sąsiedztwo 14
lenistwo 14
kotek 171
piesek 171
stolik 18
kluczyk 18
kwiatek 825
okienko 52
piwko 52
kartka 3
łyżeczka 3
serduszko 52
jabłuszko 52
oczko 52
myszka 3
Janek 65
Gosia 165
Kuba 7
Ola 292
Basia 165
Zosia 165
Wojtek 65
Ania 165
mamusia 826
tatuś 827
pomidorowa 268
ogórkowa 268
grzybowa 268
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
brodaty 59
skrzydlaty 59
piaszczysty 69
mglisty 86
górzysty 86
gadatliwy 38
cierpliwy 38
płaczliwy 38
troskliwy 38
wątpliwy 38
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
najlepszy 105
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 29
latający 29
pracujący 29
zamknięty 59
otwarty 59
smażony 97
zepsuty 59
listonosz 33
śrubokręt 244
korkociąg 13
gwiazdozbiór 75
językoznawca 37
krwiodawca 37
Wielkanoc 77
wszechświat 828
popołudnie 64
przedpołudnie 64
przedwojenny 0
powojenny 0
przedszkole 258
przedpokój 345
przedmieście 22
podziemie 64
podręcznik 18
zagranica 27
zagraniczny 0
Pomorze 89
współpraca 27
współlokator 32
pradziadek 65
prawnuk 153
arcydzieło 291
nadwaga 49
nadgodziny 79
przeciwbólowy 0
mianownik 18
dopełniacz 57
celownik 18
biernik 18
narzędnik 18
miejscownik 18
wołacz 57
rzeczownik 18
czasownik 18
przymiotnik 18
przysłówek 24
zaimek 24
podmiot 9
przedmiot 9
taki 12
niektóry 206
nijaki 12
wszelki 12
wszechstronny 5
wszechmogący 29
powszechny 5
powszedni 222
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
śpioch 73
leniuch 73
łasuch 829
maluch 234
kłamczuch 73
pieszczoch 73
grubas 63
brudas 63
mądrala 1
gaduła 115
cwaniak 17
dzieciak 830
biedak 17
nudziarz 33
szczęściarz 33
pechowiec 106
prośba 831
groźba 832
służba 7
liczba 7
wróżba 7
rzeźba 7
modlitwa 7
bitwa 833
gonitwa 7
ratunek 21
kierunek 21
szacunek 21
pakunek 21
podarunek 21
poczęstunek 21
opatrunek 21
wołowina 7
wieprzowina 7
cielęcina 7
baranina 7
jagnięcina 7
dziczyzna 100
angielszczyzna 100
ojczyzna 100
drożyzna 100
starzyzna 100
bielizna 100
równina 7
nizina 7
kocię 101
kociak 68
szczeniak 68
kurczę 101
kurczak 68
kaczątko 52
lwiątko 52
słoniątko 52
niedźwiadek 171
pisklę 101
zwierzę 101
niemowlę 101
psi 46
koci 46
ptasi 46
wilczy 29
lwi 46
krowi 46
kozi 46
kurzy 29
rybi 46
lisi 46
koński 12
żółwi 46
boży 29
żartować 271
nocować 36
planować 11
kopiować 11
telefonować 36
parkować 36
głodować 188
skanować 11
lajkować 355
królować 188
panować 36
całować 11
żałować 103
darować 67
realizować 11
krzyknąć 161
kichnąć 118
mrugnąć 118
machnąć 118
kliknąć 118
kopnąć 96
stuknąć 96
ziewnąć 118
dmuchnąć 118
szepnąć 161
dotknąć 96
trzasnąć 379
zerknąć 118
błysnąć 338
bywać 40
miewać 43
jadać 123
sypiać 40
pijać 834
czytywać 220
widywać 125
chadzać 43
siadywać 220
wieszać 6
powiesić 92
sadzać 835
poić 836
topić 130
gasić 194
mrozić 837
uśpić 41
gubić 130
dorosły 366
zmarły 53
przyszły 53
zeszły 53
były 53
dojrzały 137
zgniły 53
zardzewiały 53
ocalały 53
trwały 137
upadły 53
doskonały 137
dwuletni 46
pięcioletni 46
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 134
dwukropek 24
półwysep 838
południe 64
północ 77
stulecie 64
tysiąclecie 64
stokrotka 3
stonoga 175
golibroda 383
dusigrosz 33
wiercipięta 19
włóczykij 81
obieżyświat 217
pędziwiatr 111
pasikonik 68
zawalidroga 175
czyścibut 35
mąciwoda 83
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
umówić vn=umówienie pp=umówiony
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
czołgać czuwać dbać dobiec dobiegać dojechać dojeżdżać dojrzewać dojrzeć dojść domagać domyślić dopłynąć dopływać dorastać dotyczyć dowiadywać
dowiedzieć dozwalać drzemać działać dziękować dzwonić dążyć eksplodować emigrować funkcjonować gapić gasnąć ginąć gnić gospodarować gratulować grozić
grzmieć igrać imigrować imponować ingerować interweniować istnieć iść jawić jechać jeździć kaszleć kazać kichać konkurować korespondować korzystać
kpić kroczyć krzyczeć krążyć kwitnąć latać lecieć leżeć lądować maleć marznąć mawiać mdleć mieszkać migrować milczeć modlić mrugać musieć myśleć
myślić móc młodnieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać nadjeżdżać nadpłynąć nadpływać najadać najść należeć namyślać namyślić
napłynąć napływać narzekać nastawać nastać nastąpić następować nawykać nawyknąć niknąć obawiać obejść ocaleć odbiec odbiegać odchodzić oddychać
oddziałać oddziaływać oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć
odpłynąć odpływać odzywać odżywać odżyć opiekować osiadać osiąść oszaleć ożywać ożyć pachnieć padać patrzeć patrzyć paść piszczeć piąć plunąć pluć
pobiec pobyć pochodzić poczekać podbiec podbiegać podchodzić podejść podjechać podjeżdżać podlegać podobać podpadać podpłynąć podpływać podróżować
podziękować podążać podążyć pogadać pogratulować pograć pojawiać pojawić pojechać polecieć polegać polować pomagać pomodlić pomóc popadać popatrzeć
popatrzyć popisywać popracować popłynąć porozmawiać porozumiewać porozumieć posiedzieć poskutkować postarać postąpić postępować posługiwać posłużyć
potrwać powiać powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić pracować promieniować
przechodzić przeciekać przeciwdziałać przeczyć przejść przemawiać przemówić przepadać przepaść przesiadać przesiąść przestać przeszkadzać przeszkodzić
przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przynależeć przypadać
przypaść przypłynąć przypływać przyrastać przystanąć przystawać przystać przystąpić przystępować przysługiwać przysłużyć przytyć przywyknąć puchnąć
pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć rozejść rozglądać
rozkazać rozkazywać rozmawiać rozpadać rozpływać rozstawać rozstać rozumować rywalizować ryzykować schnąć schodzić schudnąć siadać siedzieć siwieć
siąść sięgać sięgnąć skakać skoczyć skorzystać skutkować skłamać spacerować spadać spać spaść spoczywać spocząć spodobać spoglądać spojrzeć sprostać
sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać stanąć starać starczać starczyć startować starzeć stawać stać strzykać
stygnąć stąpać stąpić swędzieć szaleć szkodzić szumieć służyć słynąć tkwić tonąć towarzyszyć troszczyć trudnić trwać tweetować twierdzić tyć tęsknić
uchodzić uciec uciekać uczestniczyć ufać ujść ulec ulegać umierać umieć umrzeć upadać upaść uporać upłynąć upływać usiąść usiłować ustawać ustać
utonąć uwierzyć uśmiechać walczyć wbiec wbiegać wchodzić wejść wiać widnieć wierzyć wisieć wjechać wjeżdżać wkraczać wkroczyć wkupić wkupywać wojować
woleć wpadać wpłynąć wpływać wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować wstawać wstać wstąpić wstępować wybiec wybiegać
wybuchać wybuchnąć wychodzić wyciec wyciekać wydarzać wyemigrować wyjechać wyjść wylądować wymiotować wynikać wyniknąć wypadać wypaść wypłynąć
wypływać wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysypiać wzbierać wzejść wzrastać
wzrosnąć wątpić wędrować zaapelować zabiegać zaboleć zabraknąć zabrzmieć zachodzić zachorować zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć
zagłosować zaimponować zaistnieć zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć zaopiekować zapadać zapobiec zapobiegać zaprzyjaźniać
zardzewieć zareagować zaryzykować zasiadać zasiąść zasnąć zasypiać zaszkodzić zasługiwać zatelefonować zatroszczyć zatweetować zaufać zawahać zaśmiać
zażartować zbiec zbiegać zdołać zdrzemnąć zdążać zdążyć zejść zemdleć zemrzeć zerkać zezwalać zezwolić zgadzać zgasnąć zginąć zgnić ziewać zjawiać
zmaleć zmartwychwstać zmierzchać znikać zniknąć zostawać zostać zsiadać zżywać łysieć ściec ściekać śmiać śmierdzieć świecić żalić życzyć żyć
`,
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
aczkolwiek although, albeit (formal)
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agres|-ywn|-ie aggressively <agresywny ~ADV:o #|of …
aha aha, I see; oh yes
aktualn|-ie currently, at present <aktualny ~ADV:o
aktywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
anonim|-ow|-o anonymously <anonimowy ~ADV:o #anonymous person
apsik achoo!
artyst|-yczn|-ie artistically <artystyczny ~ADV:o
atrakc|-yjn|-ie attractively <atrakcyjny ~ADV:o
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
błyskaw|-iczn|-ie in a flash, instantly <błyskawiczny ~ADV:o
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
elektryczn|-ie electrically <elektryczny ~ADV:o
emocjon|-aln|-ie emotionally <emocjonalny ~ADV:o
energet|-ycz|-n|-ie in terms of energy <energetyczny ~ADV:o
etniczn|-ie ethnically <etniczny ~ADV:o
ewentualnie possibly, if need be, or alternatively <ewentualny
ewidentn|-ie clearly, obviously <ewidentny ~ADV:o
fajn|-ie nicely, great, cool <fajny ~ADV:o
fajniej =com fajnie
fakt|-yczn|-ie actually, in fact, indeed <faktyczny ~ADV:o
fantastyczn|-ie fantastically, wonderfully <fantastyczny ~ADV:o
fataln|-ie terribly, disastrously <fatalny ~ADV:o
fałsz|-yw|-ie falsely; out of tune <fałszywy ~ADV:o
filozof|-iczn|-ie philosophically <filozoficzny ~ADV:o
finans|-ow|-o financially <finansowy ~ADV:o
fiolet|-ow|-o in purple; purple <fioletowy ~ADV:o
fizycz|-n|-ie physically <fizyczny ~ADV:o
form|-aln|-ie formally, officially <formalny ~ADV:o
gdyż because, since, as
gdzie|-kolwiek anywhere, wherever <gdzie
generaln|-ie generally, in general <generalny ~ADV:o
genet|-ycz|-n|-ie genetically <genetyczny ~ADV:o
geni|-aln|-ie brilliantly <genialny ~ADV:o
geograf|-iczn|-ie geographically <geograficzny ~ADV:o
glob|-aln|-ie globally <globalny ~ADV:o
godn|-ie with dignity <godny ~ADV:o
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
ideal|-n|-ie perfectly, ideally <idealny ~ADV:o
identyczn|-ie identically <identyczny ~ADV:o
ideolog|-iczn|-ie ideologically <ideologiczny ~ADV:o
indywidualn|-ie individually <indywidualny ~ADV:o
indziej else (gdzie indziej: elsewhere)
intelekt|-ualn|-ie intellectually <intelektualny ~ADV:o
inteligent|-n|-ie intelligently <inteligentny ~ADV:o
intensywn|-ie intensively, intensely <intensywny ~ADV:o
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
klasycz|-n|-ie classically <klasyczny ~ADV:o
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
krytycz|-n|-ie critically <krytyczny ~ADV:o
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
lokaln|-ie locally <lokalny ~ADV:o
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
muzycz|-n|-ie musically <muzyczny ~ADV:o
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
negatywn|-ie negatively <negatywny ~ADV:o
nerw|-ow|-o nervously <nerwowy ~ADV:o
netto net, after tax
neutraln|-ie neutrally <neutralny ~ADV:o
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
nie-|legaln|-ie illegally <nielegalny ~ADV:o
niemal almost, nearly
niemalże almost, nearly <niemal
niemniej nevertheless, even so <mniej
nie-|moż|-liw|-ie impossibly, terribly <niemożliwy ~ADV:o
nie-|oficjaln|-ie unofficially <nieoficjalny ~ADV:o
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
obiektywn|-ie objectively <obiektywny ~ADV:o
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
oficjaln|-ie officially <oficjalny ~ADV:o
ogrom|-n|-ie enormously, hugely, immensely <ogromny ~ADV:o
ogól|-n|-ie generally, in general <ogólny ~ADV:o
okropn|-ie terribly, awfully <okropny ~ADV:o
okrutn|-ie cruelly <okrutny ~ADV:o
o-|krąg|-ł|-o roundly; (na okrągło) round the clock <okrągły ~ADV:o
operac|-yjn|-ie surgically; operationally <operacyjny ~ADV:o
organ|-iczn|-ie organically <organiczny ~ADV:o
organizac|-yjn|-ie in terms of organisation <organizacyjny ~ADV:o
oryginal|-n|-ie in an original way; originally <oryginalny ~ADV:o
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
personaln|-ie personally, by name <personalny ~ADV:o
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
politycz|-n|-ie politically <polityczny ~ADV:o
po-|myśl|-n|-ie successfully, favourably <pomyślny ~ADV:o
ponadto moreover, furthermore, besides <ponad
poniekąd in a way
po-|now|-n|-ie again, once more <ponowny ~ADV:o
ponoć supposedly, reportedly
po-|praw|-n|-ie correctly <poprawny ~ADV:o
po-|przed|-ni|-o previously, before <poprzedni ~ADV:o
popularn|-ie popularly, commonly <popularny ~ADV:o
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
praktycz|-n|-ie practically, virtually; in practice <praktyczny ~ADV:o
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
psycholog|-iczn|-ie psychologically <psychologiczny ~ADV:o
publiczn|-ie publicly, in public <publiczny ~ADV:o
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
religij|-n|-ie religiously <religijny ~ADV:o
rocz|-n|-ie yearly, annually, per year <roczny ~ADV:o
rodz|-in|-n|-ie as a family, with the family <rodzinny ~ADV:o
romantyczn|-ie romantically <romantyczny ~ADV:o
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
specjaln|-ie specially, on purpose <specjalny ~ADV:o
specyficzn|-ie in a peculiar way <specyficzny ~ADV:o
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
wizualn|-ie visually <wizualny ~ADV:o
wolniej =com wolno
wow wow
wprawdzie admittedly, it’s true that <prawda
w-|prost directly, straight; simply, downright <prosty #in|straight
w-|pół halfway, half (past) <pół #in|half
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

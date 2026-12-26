/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 6466 more common words, and tables for
   the 659 family words that had none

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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
a|y y
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
a|y i szy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm1|0|0 a owi a em u u|e y om y ami ach e
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|0|0 u owi 0 em u u|e i om e ami ach e
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nn|um|um um um um um um um|a ów om a ami ach a
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|0|0 a owi 0 em u u|e y om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nn|e|e a u e em u e|a 0 om a ami ach a
a|ty ci
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
a|sty ści
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
nm2|0|0 a owi a iem u u|i ów om i ami ach i
a|ły li
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nf|0|0 y y 0 ą y y|e y om e ami ach e
npt|y||y 0 om y ami ach y
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
a|i i
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
a|sty ści stszy
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
npt|y||y ów om y ami ach y
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nn|e|e a u e em u e|a y om a ami ach a
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
a|ły li lszy
a|zy i
a|ony eni
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
a|sny śni śniejszy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
nm2|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
a|ły li lejszy
a|ty ci tszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
a|ki cy szy
q|ście|ście/stu stu stu ście/stu stu stu ście/stu
nm1|0|0 a owi a em u u|e i om i ami ach e
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nm2|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
a|sny śni
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
nm2|0|0 a owi 0 iem u u|i ów om i ami ach i
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
q|ąt|ąt/ęciu ęciu ęciu ąt/ęciu ęciu ęciu ąt/ęciu
npt|e||e 0 om e ami ach e
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
npt|ki||ki ek kom ki kami kach ki
nm2|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm2|0|0 a owi 0 em ie ie|y ów om y ami ach y
a|o o
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nn|no|no na nu no nem nie no|na ien nom na nami nach na
nm2|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
nf|0|0 i i 0 ą i i|e i om e ami ach e
nm2|0|0 a owi a em u u|e y om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
q|ć|ć/ciu ciu ciu ć/ciu ciu ciu ć/ciu
npt|e||e i om e ami ach e
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nn|o|o a u o em ze o|a 0 om a ami ach a
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
a|y zy
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
a|i i iejszy
nm2|0|0 u owi 0 iem u u|i ów om i ami ach i
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
a|gi dzy
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
q|e|e ga gu e giem gu e
npt|e||e ów om e ami ach e
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
q|e|e/u u u e/u u u e/u
nm2|0|0 a owi 0 em ze ze|y ów om y ami ach y
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
nf|a|a y y ę ą y o|e y om e ami ach e
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nm2|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
nn|o|o a u o em zie o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm2|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nm2|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nf|0|0 y y 0 ą y y|y y om y ami ach y
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
a|y zi szy
nm2|0|0 a owi a em u u|e ów om e ami ach e
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
q|ści|ści/stu stu stu ści/stu stu stu ści/stu
q|y|y/ech ech em y/ech ema ech y/ech
q|a|a/u u u a/u u u a/u
nn|no|no na nu no nem nie no|na en nom na nami nach na
a|sły śli ślejszy
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
nm2|0|0 a owi a em u u|y ów om y ami ach y
q|anaście|anaście/unastu unastu unastu anaście/unastu unastu unastu anaście/unastu
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
nf|a|a i i ę ą i u|e 0 om e ami ach e
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nf|ś|ś si si ś sią si si|si si siom si siami siach si
nm2|0|0 a owi a em u u|e i om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nn|o|o a u o em u o|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nm1|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
npt|a||a 0 om a ami ach a
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
nm2|0|0 a owi 0 em u u|y ów om y ami ach y
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
npt|a||a ów om a ami ach a
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
q|ćset|ćset/ciuset ciuset ciuset ćset/ciuset ciuset ciuset ćset/ciuset
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
a|ony eni eńszy
npt|i||i ów om i ami ach i
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nf|sia|sia si si się sią si siu|sie ś/si siom sie siami siach sie
nm3|0|0 a/u owi 0 em u u|e y om e ami ach e
nf|ńka|ńka ńki ńce ńkę ńką ńce ńko|ńki niek ńkom ńki ńkami ńkach ńki
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|estoki ychstoków ymstokom estoki ymistokami ychstokach estoki
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
a|y zi =bledszy
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
nm2|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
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
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
nn|oło|oło oła ołu oło ołem ele oło|oła ół ołom oła ołami ołach oła
q|o|o ga gu o giem gu o
a|ki cy =dalszy
nm2|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nm1|eł|eł ła łu ła łem le le|li/ły łów łom ły/łów łami łach li/ły
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|-|iący|iąc
q|a|a/óch/ie óch u/óm a/óch/ie oma/iema/u óch a/óch/ie
q|adzieścia|adzieścia/udziestu udziestu udziestu adzieścia/udziestu udziestu udziestu adzieścia/udziestu
q|ieście|ieście/ustu ustu ustu ieście/ustu ustu ustu ieście/ustu
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any|ejący
nm1|0|0 a owi a em zie u|owie ów om ów ami ach owie
nm1|0|0 a owi a iem u u|i ów om i ami ach i
q|ćset|ćset ciuset ciuset ćset ciuset ciuset ćset
q|ście|ście/stu stu stu ście/stu stu/stoma stu ście/stu
a|ki cy kszy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
npt|y||y ów/0 om y ami ach y
a|ki cy =elegantszy
nm3|0|0 u/a owi 0 em u u|e i om e ami ach e
nf|ąź|ąź ęzi ęzi ąź ęzią ęzi ęzi|ęzie ęzi ęziom ęzie ęziami ęziach ęzie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nf|ęba|ęba ęby ębie ębę ębą ębie ębo|ęby ęb/ąb ębom ęby ębami ębach ęby
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
nf|ąb|ąb ębi ębi ąb ębią ębi ębi|ębie ębi ębiom ębie ębiami ębiach ębie
a|ki cy =głębszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
nm2|ąb|ąb ębia ębiowi ębia ębiem ębiu ębiu|ębie ębi ębiom ębie ębiami ębiach ębie
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi 0 em u u|e i/ów om e ami ach e
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
nm2|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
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
nm2|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
q|a|a/u u u a/u u/oma u a/u
q|adziesiąt|adziesiąt/udziesięciu udziesięciu udziesięciu adziesiąt/udziesięciu udziesięciu udziesięciu adziesiąt/udziesięciu
q|aset|aset/uset uset uset aset/uset uset uset aset/uset
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony|jący
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
nm1|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nm2|0|0 a/u owi 0 em u u|e i om e ami ach e
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nf|a|a iej iej ą ą iej a|ie ich im ie imi ich ie
nm2|0|0 a owi 0 em u u|e ów/y om e ami ach e
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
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
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
nm2|0|0 a/u owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
a|ki cy =niewiększy
a|zły źli gorszy
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
q|a|u/ie/a/aj u u u/ie/a u u u/ie/a/aj
nn|e|e a u e em u e|a 0/y om a ami ach a
q|a|u/a/ie/aj u/óch u u/a/ie/óch u u/óch u/a/ie/aj
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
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
q|siem|siem/śmiu śmiu śmiu siem/śmiu śmiu śmiu siem/śmiu
q|siemset|siemset/śmiuset śmiuset śmiuset siemset/śmiuset śmiuset śmiuset siemset/śmiuset
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
nf|ca|ca cy cy cę cą cy co|ce iec com ce cami cach ce
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
a|smy śmi
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
nm2|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
q|ę|ę/u u u ę/u u u ę/u
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm2|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|-|nący|nąc
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
nm2|óg|óg oga ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
nm2|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
nm3|0|0 y y 0 ą y y|e y om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
nm2|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc
nm1|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
q|a|a/ej a/ej a/ej a/ej a/ej a/ej a/ej
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm2|t|t t towi t tem cie cie|t t tom t tami tach t
nm3|0|0 0/u 0 0 0/em 0/ie 0/ie|0/y 0/ów 0 0/y 0 0 0/y
nf|ośba|ośba ośby ośbie ośbę ośbą ośbie ośbo|ośby óśb ośbom ośby ośbami ośbach ośby
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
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
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
nm2|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm2|ł|ł ła łowi ł łem le le|ły łów łom ły łami łach ły
nf|na|na ny nie nę ną nie no|ny en/n nom ny nami nach ny
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm2|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|a|a ego emu/0 ego ą 0 o|owie ów om ów ami ach owie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
q|em|em/miu miu miu em/miu miu miu em/miu
q|emset|miuset/emset miuset miuset miuset/emset miuset miuset miuset/emset
nm1|iel|iel la lowi la lem lu lu|le li lom li lami lach le
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|-|czący|cząc
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
nm2|0|0 a -owi 0/a em ie ie|y ów -om y ami ach y
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
q|o|o/u u u o/u u u o/u
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
a|chy si chszy
a|r r
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
a|ki cy =szerszy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc
nm2|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
a|tenże ciż
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm2|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a owi a em u u|e i om i/e ami ach e
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm2|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
q|e|e u u e u u e
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
a|gi dzy ższy
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy czcie|kł kła kło kli kły
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
a|y i =ukochańszy
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
nm1|ier|ier ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
npt|ry||ry ier rom ry rami rzech ry
nm3|zeł|zeł zła złowi zeł złem źle źle|zły złów złom zły złami złach zły
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|-|ejący|ejąc
nm3|atr|atr atru atrowi atr atrem etrze etrze|atry atrów atrom atry atrami atrach atry
npt|ły||ły eł łom ły łami łach ły
nm3|ór|ór oru/ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm3|eń|eń nia niowi eń niem niu niu|nie niów niom nie niami niach nie
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|iący|iąc
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|sły seł słom sły słami słach sły
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
npt|chy||chy ch chom chy chami szech chy
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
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
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
nm2|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
a|zny źni
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e y om e ami ach e
npt|e||e ych ym e ymi ych e
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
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
nm2|a|a y ie ę ą ie o|y 0 om y ami ach y
nf|sia|sia si si się sią si siu|sie si/ś siom sie siami siach sie
nm1|ś|ś sia siowi sia siem siu siu|siowie siów siom siów siami siach siowie
nm3|at|at ata atowi at atem ecie ecie|aty atów atom aty atami atach aty
`,
words: `
wszystek 730 all, the whole
taki 12 such, like this; so
inny 0 other, another, different
raz 617 time (as in three times), occasion; once
lato 491 summer
by|-ły 75 former, ex- <być #|…-ed
ten|-że 680 the same, that very (formal) <ten
osoba 157 person
każdy 305 every, each; everyone
miejsce 59 place; seat; room (space)
cały 99 whole, all; unharmed
strona 7 side; page, website; party (to a deal)
dwa 424 two
tama 7 dam
lud 24 people, folk
wiele 228 many, much
Maja 502 a woman’s name
drugi 221 second; the other
kilka 473 a few, several
koniec 231 end
część 8 part, piece; some (of)
działać 14 to act; to work, to function =zadziałać
sposób 199 way, manner, method
znaleźć 327 to find; (się) to turn up, to end up =znajdować
grupa 7 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 54 goal, purpose; target
temat 9 subject, topic, theme
historia 1 history; story
da|-ny 0 given, the one in question <dać ~ADJ:ny
trzy 279 three
mieść 511 to sweep (rare)
własny 146 own, one’s own
pewny 5 sure, certain; reliable
dziać 427 (się) to happen, to be going on
tył 36 back, rear
inform|-acja 1 information, piece of information <informować
tyle 692 so much, so many
system 4 system
ile 228 how much, how many
pot 9 sweat
różny 5 different, various
bóg 381 god; God
istnieć 302 to exist =zaistnieć
program 4 programme, schedule; computer program
należeć 235 to belong (to: do); (należy) one should
rząd 24 government; row, line
sytuacja 1 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 562 money (usually pieniądze), currency
chwila 1 moment, while
firma 7 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 1 (political) party; game (of chess); batch
nadzieja 179 hope
nie-|który 204 some, certain <który ~ADJ:neg
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 11 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
rada 27 advice; council, board
władz|-a 26 power, authority; the authorities <władać
czuć 190 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 13 age; century
lista 202 list
typ 4 type, kind; guy (informal)
praw|-dz|-iwy 33 true, real, genuine <prawda #||(adjective)
badać 6 to study, to research; to examine =zbadać
brak 13 lack, shortage; there is no
siła 119 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 2 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 489 whore; as a curse: fuck! (vulgar)
wieko 50 lid (of a box or coffin)
licz|-ba 7 number, figure <liczyć #|(noun)
dobr|-o 416 good, goodness; (plural) goods <dobry
polityka 19 politics; policy
prezydent 39 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 83 frequent, common
pełny 5 full; complete
wzgląd 214 consideration, regard, respect
moment 9 moment
politycz|-ny 0 political <polityka ~ADJ:ny
punkt 9 point, spot; item (on a list)
dziewczyna 7 girl; girlfriend
na-|zw|-a 7 name (of a thing or place) <nazwać ~NOM:zero
członek 61 member (of a group)
bada|-nie 2 examination, test; (plural) research <badać ~NOM:vn
stanowić 654 to be, to make up, to constitute
walka 19 fight, struggle, battle
zespół 194 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 420 to concern, to be about, to apply to
środek 29 middle, centre; means, measure; agent
społeczny 0 social, public, community
wierz|-yć 76 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
Ida 27 a woman’s name
klasa 7 class, year (at school); classroom
organiz|-acja 1 organisation <organizować
publiczny 0 public
teren 4 area, ground, terrain
rodzic 67 parent <rodzić
akcja 1 action, campaign; share (in a company)
maj 203 May
artykuł 36 article; item, product
Europa 7 Europe
tworzyć 690 to create, to form =stworzyć
ruch 65 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 6 to look for, to search =poszukać
kultura 23 culture; good manners
bronić 156 to defend, to protect (from: przed) =obronić
spotka|-nie 2 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedz|-a 26 knowledge <wiedzieć
europej|-ski 12 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc
granica 26 border, limit
serce 59 heart
źródło 109 source; spring (of water)
okres 4 period, time; (menstrual) period
tekst 82 text; lyrics
minuta 18 minute
prób|-ować 11 to try, to attempt; to taste <próba =spróbować
rozwój 87 development, growth <rozwijać
potrafić 587 to be able to, to know how to
rzec 627 to say (literary)
decyz|-ja 1 decision <decydować #|(noun)
forma 7 form, shape; mould
podobać 113 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 1 version
patrzyć 76 to look (at: na) =popatrzyć
medium 49 medium (of communication); psychic
ciało 395 body
polityk 17 politician <polityka
centrum 49 centre, town centre
sąd 24 court (of law); judgement, opinion
podobny 5 similar (to: do), alike
święty 124 holy, sacred; saint
o-|chron|-a 7 protection; security (guards) <ochronić ~NOM:zero
para 23 pair, couple; steam
zaraz|-a 7 plague, pestilence, epidemic <zarazić
boż|-y 30 God’s, divine <bóg
oba 530 both
media 317 the media; utilities (gas, water)
autor 32 author
ogół 36 the whole; (w ogóle) at all; (na ogół) usually
sta|-ły 99 constant, permanent, regular; solid <stać #|…-ed
liczyć 73 to count; to rely (on: na); (się) to matter =policzyć
na-|zwać 102 to call, name <zwać =nazywać #onto
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 665 chance, opportunity
na-|zywać 6 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
okazja 1 opportunity, occasion; bargain
minister 210 minister (in government)
koment|-arz 51 comment, commentary <komentować #|(noun)
warta 18 guard, guard duty
za-|chować 31 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps
cztery 279 four
cena 7 price
budyn|-ek 21 building <budować ~NOM:ek
twarz 77 face
obecny 0 present, current
tysiąc 693 thousand
s-|tworzyć 175 to create, to make <tworzyć =tworzyć ~ASP:pf
postać 586 character, figure; form
s-|kończ|-yć 16 to finish, to end <kończyć =kończyć ~ASP:pf
rola 620 role, part; farmland, soil
starać 14 (się) to try; to apply (for: o) =postarać
dziej|-e 224 history, the past <dziać
pozwolić 343 to allow, to let =pozwalać
rana 7 wound, injury
rosyj|-ski 12 Russian <Rosja ~ADJ:ski
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
rynek 21 market; market square
marzec 316 March
ameryk|-ański 12 American <Ameryka ~ADJ:ski
cieszyć 76 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 104 to be enough, to suffice <starczyć =wystarczać #done
walcz|-yć 76 to fight, to struggle <walka #|(verb)
opinia 1 opinion; reputation
materiał 36 material; cloth, fabric
tytuł 36 title
między|narod|-owy 0 international <narodowy ~CMP:compound #between|nation
proces 597 process; trial, lawsuit
wydarzyć 81 (się) to happen, to occur =wydarzać
prosty 83 simple, easy; straight
po-|jawić 135 (się) to appear, to turn up <jawić =pojawiać #done
sztuka 19 art; play (in a theatre); piece, item
wykonać 31 to carry out, to perform, to make =wykonywać
moż|-liwy 33 possible <móc ~ADJ:liwy
milion 58 million
konto 105 account (at a bank or online)
tłumacz|-yć 73 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
po-|trzeb|-a 7 need <trzeba #(faded)
wrzesień 318 September
trzec|-i 80 third <trzy
studio 294 studio
broń 129 weapon, arms
wspólny 0 common, shared, joint
trwać 14 to last, to go on =potrwać
rama 7 frame
stopień 245 degree; step, stair; mark, grade
Rosja 1 Russia
za-|kończ|-yć 16 to finish, to end, to complete <kończyć =kończyć #done
suma 7 sum, total, amount
nagroda 88 prize, award, reward
szczęście 22 happiness; luck
warunek 21 condition
społecz|-eństwo 15 society <społeczny ~SFX:stwo
styl 54 style
z-|jednoczyć 16 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
niem|-iec|-ki 12 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
il|-ość 8 quantity, amount <ile ~SFX:osc
bliski 376 close, near; (plural) loved ones
post 585 (internet) post; fast, fasting
jasny 106 bright, light, clear
błąd 214 mistake, error
październik 20 October
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
premiera 23 premiere, first night; launch, release
wina 7 fault, guilt, blame
dziwny 5 strange, odd, weird
wymagać 6 to require, to demand, to need
głos|-ować 11 to vote (for: na) <głos =zagłosować
sieć 8 network, net, web; chain (of shops)
służ|-ba 7 service, duty; servants <służyć #|(noun)
specjalny 0 special
kier|-unek 21 direction; field of study <kierować ~NOM:ek
czerwiec 188 June
doświadczyć 16 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 32 prime minister
studium 49 study (of a subject); training college
chor|-oba 157 illness, disease <chory #|(noun)
piosen|-ka 3 song <pieśń ~DIM:fn
styczeń 660 January
bez-|piecz|-eństwo 15 safety, security <bezpieczny ~SFX:stwo
poł|-owa 69 half; middle <pół #|(noun)
złot|-y 60 gold, golden; zloty (the currency) <złoto
od-|być 149 to do, to serve (a term); (się) to take place <być =odbywać #off
luty 496 February
produk|-cja 1 production, output <produkować
reszta 18 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
grudzień 454 December
wola 1 will, wish
ofiara 240 victim; sacrifice, offering
region 4 region
świetny 5 great, excellent, brilliant
gmina 7 commune, municipality (a local district)
szkoda 88 damage, harm
o-|siągnąć 110 to achieve, to reach, to attain <sięgnąć =osiągać #done
klub 4 club
atak 13 attack; fit (of illness, rage)
kwiecień 490 April <kwiat
numer 25 number; issue (of a magazine)
zawierać 6 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 752 to depend (on: od); to matter (to someone)
bud|-owa 69 construction; building site; structure <budować #|(noun)
wydarz|-enie 2 event <wydarzyć ~NOM:vn
święt|-o 679 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
pozycja 1 position; item (on a list)
prywatny 5 private, personal
super 662 super, great
Francja 1 France
mielić 159 to grind, to mince =zmielić
moc 77 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 43 boss, head, chief
cela 1 cell (of a prison, a monastery)
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
po-|z-|o-|sta|-ły 75 remaining, other, the rest of <pozostać #||||…-ed
przekonać 31 to convince, to persuade; (się) to find out =przekonywać
zdobyć 149 to win, to gain, to get; to conquer =zdobywać
wieczór 714 evening
sierpień 245 August <sierp
sukces 4 success
prze-|praszać 14 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
twierdzić 166 to claim, to say, to maintain
stosować 11 to use, to apply; (się) to comply (with: do) =zastosować
list|-o-|pad 313 November <liść ~CMP:compound #leaf||fall
sens 4 sense, meaning, point
krew 310 blood
kontrola 1 check, inspection; control
brzmieć 385 to sound; to read, to go (of a text) =zabrzmieć
o-|kreślić 38 to define, to describe, to determine <kreślić =określać #around
szpital 115 hospital
za-|chod|-ni 80 western, west <zachód #||(adjective)
pięć 195 five
jedn|-ost|-ka 3 unit; individual <jeden #||thing
Jezus 464 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 410 far, distant
por 79 pore (in the skin); leek
średni 80 average, medium, middle; secondary (school)
piąć 561 (się) to climb (of plants, paths)
bank 13 bank
o-|bron|-a 7 defence <obronić ~NOM:zero
doświadcz|-enie 2 experience; experiment <doświadczyć ~NOM:vn
król 108 king
korzyst|-ać 14 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 5 nice, great, cool
lokalny 0 local
lip|-iec 188 July <lipa
próba 7 attempt, try; test, trial; rehearsal
pozwalać 14 to allow, to let <pozwolić =pozwolić
jedz|-enie 2 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
boleć 379 to hurt, to ache =zaboleć
sil|-ny 5 strong, powerful <siła ~ADJ:ny
z-|gadzać 14 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
pora 230 time (of day); (pora roku) season
dzisiej|-szy 100 today’s, present-day <dzisiaj #|of …
ob-|raz|-a 7 insult, offence <obrazić ~NOM:zero
wspaniały 99 wonderful, magnificent, splendid
parę 555 a couple, a few
ogrom|-ny 5 huge, enormous <ogrom ~ADJ:ny
obszar 25 area, territory
koszt 262 cost, expense
o-|granicz|-yć 16 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
dokument 9 document; documentary
za-|chowa|-nie 2 behaviour <zachować ~NOM:vn
francu|-ski 12 French <Francuz ~ADJ:ski
ws-|chod|-ni 80 eastern, east <wschód #||(adjective)
serial 45 TV series
światło 677 light
let|-ni 80 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 421 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 7 thesis, claim, argument
dyskus|-ja 1 discussion, debate <dyskutować #|(noun)
wy-|bor|-czy 30 electoral, election <wybory #||(adjective)
na-|zw|-isko 50 surname, last name <nazwa #||(noun)
armia 1 army
link 213 link (on the web)
żołnierz 35 soldier
konkurs 4 contest, competition
piękn|-o 15 beauty <piękny
po-|trzeb|-ny 5 needed, necessary <potrzeba ~ADJ:ny
z-|niszczyć 16 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
zwierzę 160 animal
dupa 7 arse, ass (vulgar)
stacja 1 station
facet 39 guy, bloke
treść 8 content, contents
zwykły 123 ordinary, usual, plain
okol|-ica 26 area, neighbourhood, surroundings <około #|thing
wrażenie 2 impression, sensation
stos|-unek 21 attitude, relation; ratio; intercourse <stosować ~NOM:ek
scena 7 stage; scene
dawny 5 former, old, of long ago
witać 6 to welcome, to greet =powitać
prezes 64 chairman, president (of a company)
wy-|korzyst|-ać 31 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
odpowied|-ni 212 suitable, appropriate, right <odpowiadać #|(adjective)
kończ|-yć 73 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 1 education <edukować
wes-|przeć 706 to support, to help <przeć =wspierać #up
za-|groz|-ić 91 to threaten, to endanger <grozić =zagrażać
po-|czuć 173 to feel, to sense; to smell <czuć =czuć ~ASP:pf
element 9 element, part
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
wyspa 7 island
finans|-owy 0 financial <finanse ~ADJ:owy
włos 58 a hair; hair (in the plural)
ws-|pierać 6 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
różn|-ica 26 difference <różny #|thing
obywatel 133 citizen
przy-|sz|-ły 75 future, next, coming <przyjść #||…-ed
po-|z-|o-|sta|-ć 341 to remain, to stay, to be left <zostać =pozostawać #behind
u-|czu|-cie 22 feeling, emotion <czuć ~NOM:vn #done
kolej 480 turn (in a queue or game); railway
bohater 114 hero; main character
drużyna 7 team; (scout) troop
produkt 9 product <produkować
wy-|korzyst|-ywać 52 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
praw|-ny 0 legal, of the law <prawo ~ADJ:ny
wz-|rost 82 growth, increase; height (of a person) <wzrosnąć ~NOM:zero
trafić 40 to hit (a target); to get to, to end up =trafiać
s-|tracić 48 to lose; to waste <tracić =tracić ~ASP:pf
kategoria 1 category
kolor 25 colour
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
o-|czek|-iwać 92 to expect, to await <czekać ~ASP:ipf #(faded)
metoda 27 method
popularny 5 popular
po-|jawiać 14 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 634 judge; referee <sąd #|(noun)
o-|głos|-ić 103 to announce, to declare <głosić =ogłaszać #all around
chłop|-ak 17 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 22 use <użyć ~NOM:vn
urząd 214 (government) office, authority; post
polecać 6 to recommend; to instruct, to order <polecić =polecić
traktować 11 to treat =potraktować
koło 308 wheel; circle
po-|przed|-ni 80 previous, former <przed #(faded)||(adjective)
pole 578 field; area
zastanawiać 14 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
kara 23 punishment, penalty, fine
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc
unia 1 union
gwiazda 297 star
ideal|-ny 5 ideal, perfect <ideał ~ADJ:ny
brak|-ować 267 to be missing, to be lacking <brak =zabraknąć
marka 3 brand, make; mark (old currency)
natur|-alny 5 natural <natura ~ADJ:ny
krok 13 step, pace
energia 1 energy, power
płyta 18 record, disc, album; slab, panel
wszelki 12 any, every, all possible
po-|przeć 208 to support, to back <przeć =popierać #along
Ukraina 7 Ukraine
wywiad 24 interview; intelligence (service)
życzyć 76 to wish (someone something)
portal 45 website, web portal
ból 266 pain, ache <boleć
but 270 shoe, boot
dyrektor 32 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
s-|twierdzić 44 to state; to find, to establish <twierdzić =stwierdzać #done
norm|-alny 5 normal; full-price (ticket) <norma ~ADJ:ny
relacja 1 relationship; account, report
gospodar|-czy 30 economic <gospodarka #|(adjective)
ws-|par|-cie 22 support <wesprzeć ~NOM:vn #up
u-|zyskać 31 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
marzyć 76 to dream (of: o), daydream
służ|-yć 76 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 50 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 45 profile
dzien|-nik|-arz 35 journalist <dziennik ~SFX:arz
po-|dróż 570 journey, trip, travel <droga #along
za-|praszać 6 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 7 party; event
opozycja 1 opposition
model 45 model
s-|po-|wod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf
po-|rząd|-ek 21 order, tidiness <rząd #along||thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 1 function; post, role
wiara 240 faith, belief
baza 7 base, basis
ciężki 131 heavy; hard; serious (of an illness)
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy
pełn|-ić 560 to perform (a duty), to hold (an office) <pełny ~VRB:ić
los 4 fate, lot; lottery ticket
plan|-ować 11 to plan <plan =zaplanować
sądz|-ić 107 to think; to judge, to try (in court) <sąd #|(verb)
kampania 1 campaign
ściana 7 wall
oper|-acja 1 operation, surgery <operować
Ameryka 19 America
kasa 7 till, checkout, ticket office; money
przyczyna 7 cause, reason
po-|wietrz|-e 90 air <wiatr #(faded)
klient 39 customer, client
oficjalny 0 official, formal
kandydat 39 candidate, applicant
technologia 1 technology
gospodar|-ka 3 economy; management <gospodarz #|(activity)
o-|przeć 208 to lean, to base (on: na); (się) to resist <przeć =opierać #against
u-|sług|-a 46 service <służyć ~NOM:zero #done
u-|sunąć 122 to remove, to delete <sunąć =usuwać #away
wykon|-ywać 52 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
zakres 4 range, scope, extent
reklama 7 advertisement, advert; advertising
teoria 1 theory
po-|równ|-ać 31 to compare <równać =porównywać #done
auto 105 car
jak|-ość 8 quality <jaki ~SFX:osc
trasa 7 route; tour (of a band)
artysta 56 artist, performer
wewnętrz|-ny 5 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 28 surface; area <wierzch #along||(noun)
telewizja 1 television, TV
wynikać 113 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 21 result, effect, consequence
rosnąć 621 to grow, to rise, to increase =urosnąć
szac|-unek 21 respect; estimate <szacować ~NOM:ek
charakter 25 character, personality; nature
dama 7 lady; queen (in cards)
tłumacz|-enie 2 translation; explanation <tłumaczyć ~NOM:vn
pasować 11 to fit, to suit, to match
muzyk 17 musician <muzyka
Łódź 238 Łódź (city)
łódź 238 boat
test 82 test
spojrzeć 652 to look, to glance (at: na) =spoglądać
słaby 33 weak, poor
po-|czu|-cie 22 feeling, sense (of) <poczuć ~NOM:vn
reak|-cja 1 reaction, response <reagować
zwać 774 to call, to name
metr 79 metre
Poznań 94 Poznań (city)
opieka 19 care; custody, guardianship
z-|ginąć 260 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
po-|święc|-ić 48 to devote, to sacrifice; to consecrate <święcić =poświęcać
o-|cen|-a 7 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 7 play, fun, game; party <zabawić ~NOM:zero
mistrz 108 master, champion
data 18 date (day, month, year)
dokonać 31 to accomplish, to carry out, to make =dokonywać
obóz 205 camp
kanał 36 channel, canal; sewer
polegać 14 to rely (on: na); to consist (in: na)
liść 494 leaf
zdarzyć 81 (się) to happen, to occur =zdarzać
udo 258 thigh
mina 7 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 7 zone, area
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 88 agreement, consent; harmony <zgodzić ~NOM:zero
Londyn 4 London
komputer 79 computer
histor|-yczny 0 historical, historic <historia ~ADJ:ny
piłka 3 ball; (piłka nożna) football
organizować 11 to organise, to arrange =zorganizować
chuj 274 dick (vulgar)
za-|pewn|-ić 42 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
medyczn|-y 0 medical <medycyna
robot 290 robot; (kitchen) food processor
kod 24 code
nieco 522 a little, somewhat, slightly <co
przestrzeń 129 space, expanse
osob|-isty 83 personal, private <osoba ~ADJ:aty
gówno 183 shit, crap (vulgar)
religia 1 religion
có|-ż 403 well, oh well; what (emphatic) <co #what
dolar 162 dollar
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 59 tool, instrument
za-|groż|-enie 2 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 66 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 107 to govern, to rule, to be in charge <rząd #|(verb)
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 64 fan, admirer
papież 35 pope
zł|-o 772 evil, wrong, harm <zły
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
obiekt 9 object; building, facility
żart 9 joke
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
s-|towarzysz|-yć 16 (się) to form an association <towarzysz #together||(verb)
chronić 156 to protect (from: przed) =ochronić
u-|lubi|-ony 350 favourite <lubić ~PART:ny #done
s-|towarzysz|-enie 2 association, society <stowarzyszyć ~NOM:vn
Chiny 78 China
mapa 7 map
po-|par|-cie 22 support, backing <poprzeć ~NOM:vn
obcy 30 foreign, strange; a stranger
dzieło 287 work (of art), creation
mózg 13 brain
cierpieć 401 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 7 platform
hasło 299 password; slogan; dictionary entry
akt 262 act; (birth) certificate; nude (in art)
religij|-ny 5 religious <religia ~ADJ:ny
rzeka 19 river
produc|-ent 39 producer, manufacturer <produkować #|one who
o-|puścić 72 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
ksiądz 486 (Catholic) priest
głos|-owa|-nie 2 vote, voting <głosować ~NOM:vn
po-|wod|-ować 11 to cause, to bring about <powód =spowodować
bawić 155 to amuse; (się) to play, to have fun =pobawić
raport 9 report
po-|szuk|-iwać 92 to search for, to seek <poszukać ~ASP:ipf
o-|środek 29 centre (a place, an institution); resort <środek
skala 1 scale, extent
szczyt 9 peak, summit, top; rush hour
praktyka 19 practice; internship, work placement
sala 1 hall, large room; (hospital) ward
po-|z-|o-|stawać 342 to remain, to stay <pozostać =pozostać ~ASP:ipf
online 543 online
duch 285 spirit, ghost
dotrzeć 419 to reach, to get (to: do) =docierać
licz|-ny 5 numerous <liczyć ~ADJ:ny
Wrocław 250 Wrocław (a city in south-west Poland)
wy-|jaśn|-ić 42 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
republika 19 republic
po-|twierdzić 44 to confirm <twierdzić =potwierdzać #done
kierować 11 to direct, to send; to manage; to drive =skierować
tradycja 1 tradition
blog 213 blog
sześć 195 six
piąt|-ka 3 a five (number, school mark); high five <piąty #|thing
powodzić 589 (się) to do well, to get on (in life) =powieść
opcja 1 option
dół 194 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <lud ~SFX:osc
festiwal 45 festival
konferencja 1 conference
wyrok 13 sentence, verdict, judgement
gośc|-ić 448 to host, to entertain; to be a guest <gość =ugościć #|(verb)
katoli|-cki 12 Catholic <katolik ~ADJ:ski
palec 554 finger; toe
minister|-stwo 15 ministry <minister ~SFX:stwo
za-|rządzać 6 to manage, to run; to order <zarządzić
czynić 156 to do, to make (formal) =uczynić
widz|-enie 2 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
martwić 155 to worry; (się) to be worried =zmartwić
od-|bywać 6 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
niebo 15 sky, heaven
Paweł 558 a first name
ekonom|-iczny 5 economic, economical <ekonomia ~ADJ:ny
album 4 album
w-|czes|-ny 106 early <czas ~ADJ:ny #in
połu|dni|-e 59 noon, midday; south <dzień ~CMP:compound #half|day
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 87 peace, calm, quiet
mistrz|-ostwo 15 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 5 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~ADJ:ny
po-|pierać 6 to support, to back <poprzeć =poprzeć ~ASP:ipf
z-|głos|-ić 103 to report, to submit; (się) to come forward <głosić =zgłaszać #done
kurs 4 course; exchange rate
nie-|wielki 525 small, slight <wielki ~ADJ:neg
po-|równa|-nie 2 comparison <porównać ~NOM:vn
konkret|-ny 5 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
areszt|-ować 11 to arrest <areszt
śmiać 673 (się) to laugh (at: z) =zaśmiać
spółka 3 company, partnership
palić 159 to smoke; to burn =zapalić
usta 300 mouth, lips
demokracja 1 democracy
ogień 245 fire; a light (for a cigarette)
masa 7 mass; lots, loads (of)
nienawidzić 107 to hate =znienawidzić
szeroki 668 wide, broad
Andrzej 67 a first name
za-|kończ|-enie 2 ending, conclusion <zakończyć ~NOM:vn
skóra 23 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 228 not much, not many, little <wiele
obserwować 11 to watch, observe; to follow (online) =zaobserwować
po-|w-|sta|-ły 75 that has arisen, formed, resulting <powstać #|||…-ed
liga 46 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
plac 54 square (in a town); yard, site
wy-|starczać 118 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
marz|-enie 2 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 767 to die, to pass away
plus 180 plus; advantage
Hiszpania 1 Spain
wróg 725 enemy, foe
u-|wierz|-yć 81 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
hotel 45 hotel
tło 109 background
zwycię|-stwo 15 victory, win <zwyciężyć ~SFX:stwo
wizyta 18 visit; appointment
siedem 636 seven
policj|-ant 39 policeman, police officer <policja #|one who
z-|więk|-sz|-yć 16 to increase <większy =zwiększać ~VRB:ić #make
marsz 504 march
seks 4 sex (sexual activity)
miara 240 measure, measurement; extent
propozy|-cja 1 suggestion, proposal, offer <proponować
Żyd 352 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
do-|ros|-ły 282 adult, grown-up <dorosnąć #||…-ed
cał|-ość 8 the whole, entirety <cały ~SFX:osc
rozwijać 6 to develop; to unroll, to unfold <rozwinąć =rozwinąć
euro 57 euro
powodz|-enie 2 success; good luck! <powodzić ~NOM:vn
weekend 24 weekend
gaz 4 gas; accelerator (in a car)
Afryka 19 Africa
pacjent 39 patient
u-|rządz|-ić 44 to furnish, to arrange, to organise <rządzić =urządzać #into shape
istot|-ny 5 essential, significant, relevant <istota ~ADJ:ny
dziedzina 7 field, area (of knowledge)
strach 65 fear, fright
pozytywny 5 positive
u-|wielbiać 242 to adore, to love <wielbić #(faded)
minąć 122 to pass, go by, be over =mijać
niesamowity 124 incredible, amazing; uncanny
moc|-ny 5 strong, powerful <moc ~ADJ:ny
skarb 4 treasure; (state) treasury
hala 1 large hall, sports hall; mountain pasture
śmiesz|-ny 5 funny, ridiculous <śmiech ~ADJ:ny
sejm 4 the Sejm (lower house of parliament)
za-|prosić 103 to invite <prosić =zapraszać #to a place
parlament 9 parliament
transport 9 transport; shipment
typ|-owy 33 typical <typ ~ADJ:owy
stolica 26 capital (city)
ciąża 26 pregnancy
lider 32 leader
statek 21 ship
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
kawał|-ek 29 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 50 risk
maszyna 7 machine
komunik|-acja 1 communication; public transport <komunikować
Maria 1 a first name
strasz|-ny 5 terrible, awful; scary <strach ~ADJ:ny
gatunek 21 species; genre; kind, sort
emocja 1 emotion; excitement (in the plural)
przedsiębior|-stwo 15 company, business, enterprise <przedsiębiorca ~SFX:stwo
z-|woln|-ić 42 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make
fizycz|-ny 0 physical; manual (of work) <fizyka ~ADJ:ny
funkcjon|-ować 34 to function, to work <funkcja
tweet 689 tweet
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
centr|-alny 0 central <centrum ~ADJ:ny
s-|trat|-a 18 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 2 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 5 responsible (for: za) <odpowiedzieć ~ADJ:alny
muzycz|-ny 0 musical, music <muzyka ~ADJ:ny
widok 13 view, sight <widzieć
profesor 114 professor; secondary-school teacher
kariera 23 career
u-|mieścić 72 to place, to put <mieścić =umieszczać #settled
za-|trud|-n|-ić 42 to employ, to hire, to take on <trudnić =zatrudniać #done
prze-|rw|-a 7 break, pause, interval; gap <przerwać ~NOM:zero
idea 1 idea, concept
protest 82 protest
współ-|czes|-ny 106 contemporary, modern, present-day <czas ~ADJ:ny #together
dług 13 debt
właściwy 33 right, proper, appropriate
stopa 657 foot; rate (of interest, unemployment)
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 23 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
powtarzać 6 to repeat; to revise (for a test) <powtórzyć =powtórzyć
adres 4 address
symbol 45 symbol
lecz|-enie 2 treatment <leczyć ~NOM:vn
uderzyć 16 to hit, to strike =uderzać
spotykać 6 to meet, to come across; (się) to meet up <spotkać =spotkać
analiza 7 analysis
sil|-nik 20 engine, motor <siła ~SFX:nik
istn|-ienie 2 existence <istnieć ~NOM:vn
powszechny 5 universal, general, widespread
z-|gromadz|-ić 44 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
powiat 311 county, district
bilet 9 ticket
pół|noc 77 north; midnight <noc ~CMP:compound #half
flaga 46 flag
misja 1 mission
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 106 modern <nowy ~CMP:compound #new||time
partner 32 partner
po-|stanowić 152 to decide, to resolve <stanowić =postanawiać #done
reforma 7 reform
warszaw|-ski 12 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
w-|ręcz|-yć 16 to hand over, to present <ręka =wręczać #in||(verb)
martwy 0 dead, lifeless
forum 49 forum
zadowolić 38 to satisfy, to please =zadowalać
aktywny 5 active
prezent 9 present, gift
dziewczyn|-ka 3 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 1 publication <publikować
magazyn 4 warehouse, storeroom; magazine
tradyc|-yjny 0 traditional <tradycja ~ADJ:ny
umierać 14 to die <umrzeć =umrzeć
wy-|ją|-tk|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 2 restriction, limit <ograniczyć ~NOM:vn
tracić 144 to lose; to waste =stracić
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
koszt|-ować 34 to cost; to taste, try <koszt
biznes 4 business
prze-|wod|-nicz|-yć 76 to chair, to preside over <przewodnik #|||(verb)
kwiat 311 flower
dusza 26 soul
stop 4 stop, halt; alloy (of metals)
za-|interesowa|-nie 2 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 300 games (as in the Olympic Games) <igrać ~SFX:isko
agenc|-ja 1 agency <agent #|(noun)
zbrodnia 28 serious crime, atrocity
etap 4 stage, phase
rak 74 cancer; crayfish
świadek 61 witness
struktura 23 structure
stal 191 steel
papier 25 paper
ślub 4 wedding, marriage; vow
za-|rząd 24 board, management <zarządzać ~NOM:zero
szczegół 36 detail
pas 58 belt; lane, strip; waist
wy-|obraz|-ić 91 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
biblioteka 19 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
spoko 181 cool, OK, no worries (informal) <spokojnie
kamień 94 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
start 9 start; take-off, launch
Włoch|-y 720 Italy <Włoch
złoto 105 gold
klimat 9 climate; atmosphere, mood
o-|siągnię|-cie 22 achievement <osiągnąć ~NOM:vn
standard 24 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cud 404 miracle, wonder
cecha 185 feature, trait, characteristic
u-|rządz|-enie 2 device, appliance <urządzić ~NOM:vn
rozum 4 reason, mind, intellect
szkol|-ić 670 to train, to instruct <szkoła =wyszkolić #|(verb)
decydować 34 to decide; (się) to make up one’s mind =zdecydować
administr|-acja 1 administration, management <administrować
sekunda 27 second (of time)
dum|-ny 5 proud (of: z) <duma ~ADJ:ny
gimnazjum 49 lower secondary school (until 2019)
ciążyć 397 to weigh (on: na)
u-|tworzyć 175 to form, to create, to set up <tworzyć =tworzyć #into shape
konflikt 9 conflict
ryba 7 fish
fundusz 68 fund, funds
proponować 11 to suggest, to propose, to offer =zaproponować
telewiz|-yjny 0 television-, TV- <telewizja ~ADJ:ny
japoń|-ski 12 Japanese <Japonia ~ADJ:ski
fund|-acja 1 foundation (an organisation) <fundować
galeria 1 gallery; shopping centre
za-|baw|-ny 5 funny, amusing <zabawa ~ADJ:ny
oryginal|-ny 5 original, authentic <oryginał ~ADJ:ny
aplik|-acja 1 app, application; legal training <aplikować
chiń|-ski 12 Chinese <Chiny ~ADJ:ski
tren|-er 32 coach, trainer <trenować #|one who
towarzy|-stwo 15 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~ADJ:ny
liceum 49 secondary school (age 15 to 19)
twór|-ca 37 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 2 running, managing; driving; the lead <prowadzić ~NOM:vn
inwesty|-cja 1 investment; building project <inwestować
za-|chow|-ywać 52 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf
mięso 15 meat
s-|pełn|-ić 42 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
całk|-owity 60 complete, total <cały ~ADJ:liwy
komitet 9 committee
konsekwencja 1 consequence; consistency
kolej|-ka 3 queue; round (of games); small railway <kolej ~DIM:fn
dno 281 bottom (of the sea, a glass)
edyc|-ja 1 edition, round (of an event); editing <edytować #|(noun)
za-|skoczyć 16 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
instytut 9 institute
u-|sta|-l|-ić 38 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
s-|pędzić 44 to spend (time) <pędzić =spędzać #(faded)
uczestnicz|-yć 76 to take part, to participate (in: w) <uczestnik #|(verb)
o-|skarż|-yć 16 to accuse (of: o), to charge <skarżyć =oskarżać #against
radz|-ić 166 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
świadcz|-yć 73 to testify; to be a sign (of: o); to provide <świadek #|(verb)
doktor 32 doctor (medical or PhD)
przy-|być 252 to arrive, to come; to increase <być =przybywać #arriving
wiosna 348 spring (the season)
komór|-ka 3 mobile phone; cell (in the body) <komora ~DIM:fn
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 2 generation
katastrofa 7 disaster, catastrophe, crash
płeć 567 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
ton 4 tone, note
uchodź|-ca 37 refugee <uchodzić ~SFX:agent
reprezentować 11 to represent
cholera 23 damn!; cholera
fala 1 wave
chęć 8 wish, desire, willingness <chcieć
ramię 333 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 118 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 25 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
ćwiczyć 73 to practise, to exercise, to train =poćwiczyć
za-|mach 65 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
prowincja 1 province; the provinces
promować 11 to promote =wypromować
organ 4 organ (of the body); authority, body
kamera 23 video camera, film camera
tona 7 tonne, ton
z-|mar|-ły 75 dead, deceased, late <zemrzeć #done||…-ed
kryzys 4 crisis
gruby 33 thick, fat
następ|-ujący 30 following <następować ~PART:acy
inicjatywa 7 initiative
z-|godzić 771 (się) to agree (to: na; with: z) <godzić =zgadzać #together
perspektywa 7 prospect, outlook; perspective
czwar|-ty 60 fourth <cztery #|-th
wyrazić 91 to express =wyrażać
kość 309 bone; (plural) dice
oczywisty 83 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
wykona|-nie 2 performance, execution <wykonać ~NOM:vn
s-|tworz|-enie 2 creature; creation <stworzyć ~NOM:vn
ekspert 39 expert
krzyczeć 235 to shout, scream =krzyknąć
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
słodki 131 sweet; cute
prze-|moc 77 violence, force <moc #over
równy 5 equal; even, level, flat
handel 458 trade, commerce
bez-|po-|średni 212 direct, immediate; straightforward <pośredni ~ADJ:neg
po-|bliż|-e 90 vicinity; (w pobliżu) nearby <bliski #by
prezentować 11 to present, to show =zaprezentować
spory 204 sizeable, considerable, fairly big
Adam 43 a first name
wy-|miar 25 dimension, size, measurement <wymierzyć ~NOM:zero
dbać 14 to take care (of: o), to care (about: o) =zadbać
hiszpań|-ski 12 Spanish <Hiszpania ~ADJ:ski
win|-ny 5 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 82 context
zero 201 zero, nil
rejon 4 area, district, region
z-|musić 103 to force, to make (someone do something) <musieć =zmuszać #make
film|-owy 0 film-, cinematic <film ~ADJ:owy
za-|ufać 84 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
zamek 29 castle; lock; zip <zamknąć
z-|jaw|-isko 50 phenomenon <zjawić #||(noun)
u-|twór 71 work, piece (of music or writing) <utworzyć ~NOM:zero
alkohol 45 alcohol
elektryczny 0 electric, electrical
technika 19 technology; technique
region|-alny 0 regional <region ~ADJ:ny
oferta 18 offer; range (of goods, services)
tom 4 volume (a book in a set)
o-|toczyć 16 to surround, to encircle <toczyć =otaczać #around
krytyka 19 criticism, critique
idiota 116 idiot
o-|kreślać 6 to define, to describe, to determine <określić =określić ~ASP:ipf
ruszyć 16 to set off, to start; to move, to touch =ruszać
za-|sług|-iwać 756 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 121 to disappear, to vanish <niknąć =znikać
wyposażyć 16 to equip, to fit out (with: w) =wyposażać
osiem 546 eight
dach 65 roof
szkol|-enie 2 training (course) <szkolić ~NOM:vn
zamierzać 125 to intend, to be going to
ucho 695 ear; handle (of a cup)
wzór 71 pattern, design; model; formula
statystyka 19 statistics
pokonać 31 to defeat, to beat, to overcome =pokonywać
budżet 9 budget
demokrat|-yczny 5 democratic <demokracja ~ADJ:ny
status 4 status
kłam|-stwo 15 lie, falsehood <kłamać ~SFX:stwo
u-|ciec 696 to run away, to escape <ciec =uciekać #away
odwiedzić 44 to visit =odwiedzać
niszczyć 73 to destroy, damage, ruin =zniszczyć
teatr 25 theatre
aktor 32 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadzać 14 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf
sto 656 a hundred
restauracja 1 restaurant
spodziewać 6 (się) to expect
dziwić 433 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
ofer|-ować 11 to offer <oferta =zaoferować
temperatura 23 temperature; fever
artyst|-yczny 0 artistic <artysta ~ADJ:ny
ze-|sz|-ły 75 last (week, year), past <zejść #||…-ed
bok 13 side
czoło 408 forehead; front, head (of a line)
rośl|-ina 7 plant <rosnąć #|(noun)
dziec|-iak 429 kid, child <dziecko #|(informal)
odnaleźć 327 to find, to track down, to recover =odnajdywać
procent 596 per cent, percentage; interest
dzien|-nik 20 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 115 Israel
wspóln|-ota 18 community, commonwealth <wspólny
wło|-ski 12 Italian <Włoch ~ADJ:ski
o-|ceniać 6 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf
medal 45 medal
o-|kreśl|-enie 2 term, expression <określić ~NOM:vn
czyn|-nik 20 factor; (chemical) agent <czynny ~SFX:nik
ochota 18 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 595 to desire, to wish, to long for
planeta 18 planet
brytyj|-ski 12 British <Brytania ~ADJ:ski
o-|świadcz|-yć 81 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 12 Ukrainian <Ukraina ~ADJ:ski
lekki 492 light (not heavy), slight, mild
cykl 406 cycle; series
śląsk|-i 12 Silesian <Śląsk
mila 1 mile
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
kształt 9 shape, form
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
zawrzeć 208 to conclude (a deal); to include =zawierać
literatura 23 literature
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~CMP:compound #every
pozbawić 40 to deprive (of something) =pozbawiać
za-|rządza|-nie 2 management <zarządzać ~NOM:vn
znacz|-ny 5 considerable, substantial <znak ~ADJ:ny
ostry 329 sharp; hot, spicy; severe, acute
jajo 225 egg; testicle (informal)
cud|-owny 5 wonderful, marvellous; miraculous <cud ~ADJ:ny
promo|-cja 1 special offer; promotion <promować
nos 58 nose
gej 67 gay man
pan|-ować 34 to rule, to reign; to prevail <pan
krzyż 51 cross; lower back
ślad 24 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
myśl|-enie 2 thinking <myśleć ~NOM:vn
po-|radz|-ić 142 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
imigr|-ant 39 immigrant <imigrować #|one who
po-|siada|-nie 2 possession <posiadać ~NOM:vn
gorący 447 hot; ardent, heartfelt
zima 7 winter
rezultat 9 result, outcome
Paryż 203 Paris
strzelać 14 to shoot, to fire <strzelić =strzelić
po-|ruszać 6 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf
kontrol|-ować 11 to check, to control <kontrola =skontrolować
rewolucja 1 revolution
skupić 40 to gather, to focus; (się) to concentrate =skupiać
dłoń 415 hand, palm
kwota 18 amount, sum (of money); quota
przy-|gotowa|-nie 2 preparation <przygotować ~NOM:vn
wstyd 24 shame, embarrassment
przedsiębiorca 37 entrepreneur, business owner
plecy 85 back (of the body)
szczegól|-ny 5 special, particular <szczegół ~ADJ:ny
obywatel|-ski 12 civic, civil, citizen’s <obywatel ~ADJ:ski
sugerować 11 to suggest, to imply =zasugerować
rocz|-n|-ica 26 anniversary <roczny #||thing
Jacek 61 a man’s name
kar|-ny 5 penal, criminal; penalty- (in football) <kara ~ADJ:ny
fabryka 19 factory
ciemny 5 dark; (informal) dim, ignorant
tajemn|-ica 26 secret, mystery <tajemny #|thing
głęboki 442 deep, profound
różn|-ić 345 to make different; (się) to differ (from: od) <różny ~VRB:ić
pusty 83 empty, hollow
szereg 13 row, series; a number (of)
prze-|rwać 102 to interrupt, to break off, to stop <rwać =przerywać #through
dział|-acz 35 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 14 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
cud|-o 405 a marvel, a beauty <cud
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
humor 25 humour; mood
polecić 48 to recommend; to instruct, to order =polecać
wy-|kształc|-ić 48 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
norma 7 norm, standard
po-|lecieć 337 to fly, to go by plane; to rush off <lecieć =lecieć #off
port 9 port, harbour
towarzysz|-yć 76 to accompany, to go with <towarzysz #|(verb)
przekona|-nie 2 conviction, belief <przekonać ~NOM:vn
fotografia 1 photograph, photography
dziesięć 195 ten
korzyść 8 benefit, advantage
po-|zdrawiać 111 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf
Moskwa 7 Moscow
mur 25 wall (of brick or stone)
news 180 news item, piece of news
trybunał 36 tribunal, court
wy-|zwać 102 to challenge; to call names, to insult <zwać =wyzywać #out
szanować 11 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 54 tournament
ząb 762 tooth
płac|-a 26 pay, wages, salary <płacić
wy-|buch 65 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
ekipa 7 team, crew
wy-|wołać 31 to cause, to trigger; to call out <wołać =wywoływać #out
bywać 41 to be (at times); to go often, to visit <być
taniec 231 dance, dancing
o-|pracować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
populacja 1 population
lew|-o 15 left (w lewo: to the left) <lewy
most 82 bridge
ekran 4 screen
za-|pewniać 6 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf
przód 606 front
zdarz|-enie 2 incident, occurrence <zdarzyć ~NOM:vn
jezioro 201 lake
Śląsk 20 Silesia
wy-|zwa|-nie 2 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 30 air, flight, aviation <lotnik
metro 201 underground, metro
Ela 288 a woman’s name <Elżbieta
prze-|trwać 84 to survive, to last, to endure <trwać #through
olimpij|-ski 12 Olympic <olimpiada ~ADJ:ski
deszcz 68 rain
set|-ka 3 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 2 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 36 signal; tone (on the phone)
prąd 24 electricity, current; trend
Michał 167 a first name
Azja 1 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
śmieć 674 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
nie-|zły 526 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
kocha|-nie 2 darling, love <kochać ~NOM:vn
mylić 159 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 2 search <poszukiwać ~NOM:vn
obraz|-ek 29 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 5 necessary, essential
o-|głosz|-enie 2 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 6 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 77 guard, watch; (fire) brigade
wy-|brzeż|-e 90 coast, seaside, shore <brzeg #out
atmosfera 23 atmosphere
postępowa|-nie 2 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 54 fruit
Katowice 165 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
pilot 39 pilot; tour guide; remote control
scenariusz 51 script, screenplay; scenario <scena
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
mail 501 email
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc
informować 11 to inform =poinformować
atak|-ować 11 to attack <atak =zaatakować
aktualny 5 current, up to date, valid
narzekać 14 to complain (about: na), moan
blok 13 block; block of flats; pad (of paper)
rozwinąć 122 to develop; to unroll, to unfold =rozwijać
kręcić 144 to turn, spin; to shoot (a film) =zakręcić
żądać 6 to demand =zażądać
za-|stosowa|-nie 2 application, use <zastosować ~NOM:vn
istota 18 essence; being, creature
klasycz|-ny 5 classical, classic <klasyka ~ADJ:ny
od-|wołać 31 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
drobny 5 small, fine; minor
przeb|-ywać 14 to stay, to be (in a place) <przebyć ~ASP:ipf
po-|rozumieć 582 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
za-|ufa|-nie 2 trust <zaufać ~NOM:vn
pal|-iwo 15 fuel <palić #|(noun)
ojcz|-yzna 138 homeland, native country <ojciec
Robert 257 a first name
kadencja 1 term of office
agent 39 agent; spy, secret agent
informac|-yjny 0 information-, news- <informacja ~ADJ:ny
specjal|-ista 56 specialist, expert <specjalny
skok 13 jump, leap; heist <skoczyć
środk|-owy 0 middle, central <środek ~ADJ:owy
argument 9 argument, reason (for or against)
groz|-ić 452 to threaten <groza =zagrozić #|(verb)
współ-|pracować 34 to cooperate, to work together <pracować #together
obawiać 125 (się) to be afraid, fear
Dania 1 Denmark
twierdza 26 fortress, stronghold
wizja 1 vision
kupa 7 heap, pile; poo
negatywny 0 negative
kontynuować 11 to continue, to carry on with
produkować 11 to produce, to make, to manufacture =wyprodukować
po-|pełn|-ić 42 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
u-|szkodz|-ić 44 to damage, to injure <szkodzić =uszkadzać #done
wiatr 712 wind
życz|-enie 2 wish <życzyć ~NOM:vn
towar 25 goods, product, commodity
lud|-owy 0 folk, people’s <lud ~ADJ:owy
kojarzyć 73 to associate; to know, to recognise =skojarzyć
na-|uczać 6 to teach (formal) <nauczyć =nauczyć ~ASP:ipf
u-|moż|-liw|-iać 14 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
od-|zyskać 31 to recover, to regain, to get back <zyskać =odzyskiwać #back
piłk|-arz 35 footballer <piłka ~SFX:arz
realiz|-acja 1 carrying out, implementation, execution <realizować
kadra 23 staff, personnel; national team
kilkanaście 286 a dozen or so (11 to 19) <kilka
po-|wieść 8 novel <powiedzieć
konstruk|-cja 1 construction, structure <konstruować
Janusz 67 a man’s name
koleś 481 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 54 palace
tłum 4 crowd
wideo 57 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
video 181 video
kapitan 43 captain
wy-|chować 31 to bring up, to raise <chować =wychowywać #to the end
oficer 114 officer (military, police)
spokoj|-ny 5 calm, quiet, peaceful <spokój ~ADJ:ny
wy-|tłumacz|-yć 16 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
wyraz 4 word; expression <wyrazić
morder|-stwo 15 murder <morderca ~SFX:stwo
o-|broń|-ca 37 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 3 (small) village <wieś ~DIM:fn
przeciw|-ny 5 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 7 the press; (printing) press
bi|-twa 374 battle <bić #|(noun)
Indie 196 India
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
poraż|-ka 3 defeat, failure <porazić ~NOM:ek
koszul|-ka 3 T-shirt, sports shirt <koszula ~DIM:fn
proś|-ba 598 request, plea <prosić #|(noun)
Węgr|-y 709 Hungary <Węgier
Tomasz 108 a first name
ratować 11 to save, to rescue =uratować
Australia 1 Australia
ścieżka 3 path, track
węgiel 707 coal; carbon
s-|pędzać 6 to spend (time) <spędzić =spędzić ~ASP:ipf
popularn|-ość 8 popularity <popularny ~SFX:osc
we-|zwać 102 to summon, to call <zwać =wzywać #up
Meksyk 13 Mexico; Mexico City
wizerunek 21 image, likeness
po-|informować 10 to inform <informować =informować ~ASP:pf
Krzysztof 43 a first name
wyrażać 6 to express <wyrazić =wyrazić
za-|bez-|piecz|-yć 16 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
matematyka 19 mathematics, maths
późny 5 late
po-|rozum|-ienie 2 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
o-|pierać 6 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć ~ASP:ipf
trwa|-ły 99 lasting, durable, permanent <trwać #|…-ed
o-|czek|-iwa|-nie 2 expectation <oczekiwać ~NOM:vn
kilometr 79 kilometre <metr
wątpić 155 to doubt, to have doubts (about: w) =zwątpić
Wisła 718 the Vistula (a river)
wybaczyć 16 to forgive, to excuse =wybaczać
sektor 79 sector
mieszać 6 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 19 graphics, graphic art; print
terytorium 49 territory
komun|-ist|-yczny 0 communist <komunista ~ADJ:ny
wy-|korzysta|-nie 2 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 2 statement <oświadczyć ~NOM:vn
tablica 26 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
roz-|miar 25 size, dimension, extent <miara #(faded)
wy-|bor|-ca 37 voter <wybory ~SFX:agent
konkuren|-cja 1 competition, rivals; event (in sport) <konkurować
po-|jedyn|-czy 30 single, individual; singular <jeden #one by one||(adjective)
s-|pełniać 6 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf
modli|-twa 7 prayer <modlić #|(noun)
prokurator 32 public prosecutor
księżyc 203 moon
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
bram|-ka 3 goal (in sport); small gate <brama ~DIM:fn
po-|praw|-a 7 improvement <poprawić ~NOM:zero
po-|wołać 31 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
po-|wiedz|-enie 2 saying <powiedzieć ~NOM:vn
ran|-ny 5 wounded, injured; morning <rana ~ADJ:ny
śledz|-ić 107 to follow, to track, to spy on <ślad #|(verb)
żydow|-ski 12 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
s-|palić 38 to burn, to burn down <palić =spalać #down
rys|-unek 21 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 628 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 37 winner, victor <zwyciężyć ~SFX:agent
generał 167 general (an army officer)
tor 25 track, lane; path, course
ode-|jś|-cie 22 departure <odejść ~NOM:vn
plakat 9 poster
finał 36 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
wy-|pełn|-ić 42 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
u-|do-|wod|-n|-ić 42 to prove <dowód =udowadniać #make||||(verb)
cisz|-a 26 silence, quiet <cichy
twardy 273 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 1 England
wy-|cofać 31 to withdraw, to pull out <cofać =wycofywać #out
aktywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 107 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 5 effective <skutek ~ADJ:ny
Grecja 1 Greece
reprezent|-acja 1 (national) team; representation <reprezentować
smak 13 taste, flavour
z-|męcz|-yć 16 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
lin|-ka 3 thin rope, cable <lina ~DIM:fn
czwar|-t|-ek 21 Thursday <czwarty #||thing
bajka 3 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 25 cup (a trophy), goblet
tragedia 1 tragedy
podziać 574 to mislay; (się) to get to, to vanish =podziewać
u-|kończ|-yć 16 to finish, to complete <kończyć =kończyć #done
kłamać 284 to lie, tell lies =skłamać
organiz|-ator 32 organiser <organizować #|one who
Julia 1 a first name
bomba 7 bomb
Rosj|-anin 158 Russian (a man) <Rosja ~SFX:inhab
Jarosław 43 a man’s name
przerażać 118 to terrify, to scare, to horrify <przerazić =przerazić
s-|korzyst|-ać 84 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
śledz|-two 15 investigation, inquiry <śledzić ~SFX:stwo
kolano 15 knee
komputer|-owy 0 computer- <komputer ~ADJ:owy
do-|wol|-ny 5 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
sekcja 1 section, department; post-mortem
spór 71 dispute, argument <spierać
Lech 108 a man’s name
kodeks 4 code (of laws or rules)
reguła 119 rule, principle
Szwecja 1 Sweden
procedura 23 procedure
za-|bój|-stwo 15 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 265 Belarus
o-|płat|-a 18 fee, charge <opłacić ~NOM:zero
finans|-ować 11 to finance, to fund <finanse =sfinansować
u-|śmiech 65 smile <uśmiechnąć ~NOM:zero
dziki 432 wild, savage
Berlin 58 Berlin
zyskać 31 to gain, to win; to profit =zyskiwać
o-|pór 71 resistance, opposition <oprzeć ~NOM:zero
podlegać 14 to be subject to, to come under
lina 7 rope, cable
fizyka 19 physics
ob-|sług|-a 46 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 510 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 2 understanding <zrozumieć ~NOM:vn
przywódca 37 leader
z-|niszcz|-enie 2 destruction, damage <zniszczyć ~NOM:vn
mechanizm 4 mechanism
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 5 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 2 exercise <ćwiczyć ~NOM:vn
żółty 124 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
ciepł|-o 109 warmth, heat <ciepły
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 18 debate
skrzydło 109 wing
zasób 199 resource, stock, supply
pacz|-ka 3 parcel, packet; group of friends <paka ~DIM:fn
nie-|legalny 5 illegal <legalny ~ADJ:neg
o-|graniczać 6 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
sięgać 14 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciw|-ieństwo 15 opposite, contrast <przeciwny ~SFX:stwo
medycyna 7 medicine (the science)
warsztat 9 workshop; (repair) garage
wydaw|-nictwo 15 publishing house, publisher <wydawać ~SFX:stwo
stadion 4 stadium
za-|wiesić 103 to hang up; to suspend <wieszać =zawieszać #for keeps
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~ADJ:ny
Szczecin 58 Szczecin (a port city)
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
motyw 4 motive; motif, theme
muzułmanin 320 Muslim
rasa 7 race (of people); breed
wada 27 fault, defect, drawback
przy-|gotow|-ywać 52 to prepare, to get ready <przygotować =przygotować ~ASP:ipf
ruszać 6 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 2 teaching <nauczać ~NOM:vn
sam|-o-|bój|-stwo 15 suicide <samobójca ~SFX:stwo
burmistrz 108 mayor (of a town)
uniknąć 121 to avoid, to escape =unikać
głup|-ota 18 stupidity, foolishness <głupi
moda 88 fashion
wnętrze 59 interior, inside
izba 7 chamber, house (of parliament); room
wier|-ny 5 faithful, loyal <wiara ~ADJ:ny
zastanowić 758 to make (someone) think; (się) to think over =zastanawiać
ostatecz|-ny 5 final, ultimate <ostatek ~ADJ:ny
na-|piąć 519 to tighten, tense <piąć =napinać #onto
obaw|-a 7 fear, concern <obawiać
finanse 224 finance, finances
z-|bliżać 14 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf
realny 5 real, actual; realistic, feasible
spodnie 165 trousers
widz 108 viewer, spectator <widzieć
mucha 185 fly (an insect); bow tie
s-|podobać 151 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 23 pension, retirement <emeryt #|-ure
infra-|struktur|-a 23 infrastructure <struktura #below
fałsz|-ywy 33 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
dostarczać 6 to deliver, to supply, to provide <dostarczyć =dostarczyć
redak|-tor 32 editor, journalist <redagować #|one who
aborcja 1 abortion
aspekt 9 aspect
książę 487 prince, duke
Brazylia 1 Brazil
show 211 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~ADJ:ny
z-|łapać 126 to catch, to grab <łapać =łapać ~ASP:pf
piąt|-y 60 fifth <pięć
żał|-ować 98 to regret, to be sorry (for); to begrudge <żal =pożałować
prze-|krocz|-yć 16 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
trening 13 training, practice, workout <trenować
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
cień 94 shadow, shade
wtorek 21 Tuesday
gór|-ny 5 upper, top <góra ~ADJ:ny
grób 199 grave, tomb
z-|bro|-j|-ny 0 armed, military <zbroja ~ADJ:ny
sztucz|-ny 5 artificial, fake, false <sztuka ~ADJ:ny
do-|czekać 84 to live to see; (się) to wait and finally get <czekać #as far as
logo 57 logo
Holandia 1 the Netherlands, Holland
gorąc|-o 294 heat; hot (of weather), warmly <gorący
toż|sam|-ość 8 identity <tożsamy ~SFX:osc
u-|trat|-a 18 loss <utracić ~NOM:zero
powyż|-szy 100 the above, given above <powyżej #|of …
chem|-iczny 0 chemical <chemia ~ADJ:ny
za-|blokować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gen 4 gene
burza 26 storm, thunderstorm
kultur|-alny 5 cultural; cultured, well-mannered <kultura ~ADJ:ny
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 3 bathroom <łaźnia ~DIM:fn
kłopot 9 trouble, problem
słyn|-ny 5 famous, renowned <słynąć ~ADJ:ny
placówka 3 institution, facility; (diplomatic) post
info 57 info <informacja
okej 540 OK, fine
Grzegorz 67 a man’s name
kontrakt 9 contract
Lublin 58 Lublin (a city in eastern Poland)
wiersz 51 poem, verse; line (of text)
za-|rejestr|-ować 10 to register, to record <rejestrować =rejestrować ~ASP:pf
pizza 26 pizza
Korea 1 Korea
filozofia 1 philosophy
po-|roz-|mawi|-ać 84 to talk, to have a talk <rozmawiać =rozmawiać #a while
publikować 11 to publish =opublikować
grunt 9 ground, land, soil
doskonały 99 perfect, excellent
Turcja 1 Turkey
danie 2 dish, course (of a meal)
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 23 letter (of the alphabet)
nie-|zwykły 123 unusual, extraordinary <zwykły ~ADJ:neg
kula 1 ball (sphere); bullet; crutch
nóż 529 knife
krytyk 17 critic, reviewer <krytyka
roz-|szerz|-yć 16 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
kieszeń 129 pocket
szlak 13 trail, route
butelka 3 bottle
szczery 667 sincere, honest, frank
po-|mieścić 72 to hold, to accommodate, to fit <mieścić =mieścić #done
znacz|-ący 30 significant, meaningful <znaczyć ~PART:acy
strój 87 outfit, dress, costume
trend 24 trend
jesień 129 autumn
dal 191 the distance; (skok w dal) long jump
bzdura 23 nonsense, rubbish
anioł 368 angel
branża 26 industry, line of business
faza 7 phase, stage
czyn 4 act, deed, action <czynić
baba 7 (often rude) woman, old woman
litera|-cki 12 literary <literatura ~ADJ:ski
żal 54 regret, sorrow; grudge
biskup 64 bishop
komentować 11 to comment on =skomentować
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
przyjazn|-y 607 friendly <przyjaźń
Marcin 43 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
dostarczyć 16 to deliver, to supply, to provide =dostarczać
modlić 516 (się) to pray =pomodlić
psych|-iczny 0 mental, psychological <psychika ~ADJ:ny
za-|chęcać 6 to encourage <zachęcić =zachęcić ~ASP:ipf
brama 7 gate, gateway
pann|-a 168 unmarried woman, Miss; (panna młoda) bride <pan
nota 18 mark, score; (diplomatic) note
potęż|-ny 5 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 5 essential, indispensable <zbędny ~ADJ:neg
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
księżnicz|-ka 3 princess <książę ~SFX:fem
arab|-ski 12 Arab, Arabic <Arab ~ADJ:ski
tajny 5 secret, classified
przyjaźń 129 friendship
ob-|rażać 6 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf
ciąg|-ły 75 constant, continuous <ciągnąć #|…-ed
protest|-ować 34 to protest <protest =zaprotestować
Syria 1 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
pod-|kreślać 6 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
kolekcja 1 collection
cytat 9 quotation, quote <cytować
po-|żar 25 fire, blaze <żar #all over
o-|tocz|-enie 2 surroundings <otoczyć ~NOM:vn
świeży 678 fresh, recent
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 21 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 21 meal <posilić ~NOM:ek
barwa 7 colour, shade; tone (of a voice)
ciasto 396 cake; dough, pastry
pasażer 114 passenger
prezyden|-cki 12 presidential <prezydent ~ADJ:ski
duma 7 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
wirus 127 virus
gospodar|-stwo 15 farm; household <gospodarz ~SFX:stwo
nastrój 87 mood, atmosphere <nastroić
królew|-ski 12 royal, king’s <król ~ADJ:ski
autor|-ka 3 author (a woman) <autor ~SFX:fem
topić 128 to drown, to sink; to melt =utopić
gram 58 gram
departament 9 department (of a ministry)
potencjal|-ny 0 potential <potencjał ~ADJ:ny
odwiedzać 6 to visit <odwiedzić =odwiedzić
śmiech 65 laughter, laugh <śmiać
przygoda 88 adventure
godny 5 worthy, dignified
kąt 171 corner; angle
propaganda 27 propaganda
szok 13 shock
legenda 27 legend; key (to a map)
przyjaźn|-ić 608 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
tempo 15 pace, speed, tempo
cal 115 inch
laska 3 walking stick, cane; babe (slang)
wy-|stąp|-ienie 2 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 2 education (what one has) <wykształcić ~NOM:vn
islam 4 Islam
Kanada 27 Canada
towarzysz 35 companion; comrade
gwałt 9 rape; violence
autor|-stwo 15 authorship <autor ~SFX:stwo
o-|program|-owanie 2 software <program #all around
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 2 statement, assertion <stwierdzić ~NOM:vn
maska 3 mask; bonnet (of a car)
wy-|obrażać 6 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf
mają|-tek 21 property, estate, fortune <mieć ~NOM:ek
obserw|-acja 1 observation <obserwować
wy-|jaśniać 6 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić ~ASP:ipf
wy-|nagrodz|-ić 44 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
kopia 1 copy
chłop 389 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~ADJ:ny
glob|-alny 0 global, worldwide <glob ~ADJ:ny
miast|-eczko 53 small town <miasto ~DIM:fn
wieża 26 tower; rook (in chess)
za-|mieszkać 31 to settle, to move in, to come to live <mieszkać =mieszkać #starting
za-|trud|-n|-ienie 2 employment <zatrudnić ~NOM:vn
trzeć 686 to rub, to grate =zetrzeć
szary 204 grey; drab, ordinary
pokład 24 deck; (na pokładzie) on board; (coal) seam
dziewięć 195 nine
sms 646 text message
pozwol|-enie 2 permission, permit <pozwolić ~NOM:vn
trafiać 14 to hit (a target); to get to, to end up <trafić =trafić
na-|pię|-cie 22 tension; voltage <napiąć ~NOM:vn
defini|-cja 1 definition <definiować
ciśn|-ienie 2 pressure, blood pressure <cisnąć ~NOM:vn
okropny 5 terrible, awful, horrible
u-|ciecz|-ka 3 escape, flight <uciec ~NOM:ek
ekonomia 1 economics
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
funkcjonariusz 35 officer (of the police or a similar service) <funkcja
grzech 65 sin
Stanisław 43 a first name
fotograf 43 photographer <fotografia
elektron|-iczny 0 electronic <elektronika ~ADJ:ny
powtórzyć 16 to repeat; to revise (for a test) =powtarzać
dokładny 5 exact, precise; thorough
koncepcja 1 concept, idea, plan
do-|rosnąć 418 to grow up, to become an adult <rosnąć =dorastać #as far as
unikać 6 to avoid <uniknąć =uniknąć
chrześcij|-ański 12 Christian <chrześcijanin ~ADJ:ski
turysta 56 tourist
dwór 71 manor house; court; (na dworze) outside
u-|bez-|piecz|-yć 16 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
kompleks 4 complex
nie-|spodzi|-anka 3 surprise <spodziewać ~NOM:ek #not
strzał 36 shot <strzelić
załoga 227 crew, staff, workforce
Józef 43 a first name
prokurat|-ura 23 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 196 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 227 floor
po-|zbyć 252 (się) to get rid of <zbyć =pozbywać #done
klatka 3 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
emis|-ja 1 emission; broadcast; issue (of shares) <emitować #|(noun)
ze-|trzeć 769 to wipe off, to rub out; to grate <trzeć =ścierać
koalicja 1 coalition
złodziej 773 thief
bateria 1 battery; mixer tap
wrog|-i 221 hostile, enemy <wróg
front 9 front, front line
wzrok 13 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
administrac|-yjny 0 administrative <administracja ~ADJ:ny
wz-|rosnąć 357 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
Włoch 217 Italian (a man)
żreć 777 to scoff, to gobble; to eat (of animals) =zeżreć
do-|tknąć 110 to touch; to affect, to hurt <tknąć =dotykać #as far as
wy-|jaśn|-ienie 2 explanation <wyjaśnić ~NOM:vn
dążyć 76 to strive (for: do), to aim (at: do)
pośredni|-ctwo 15 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
honor 25 honour
basen 4 swimming pool; basin (of a river)
wątek 21 thread, plot, strand
róg 209 corner; horn
krąg 483 circle, ring
temat|-yka 19 subject matter, themes <temat #|-ics
terapia 1 therapy, treatment
miliard 313 billion (a thousand million)
toczyć 73 to roll; to wage (war); (się) to go on =potoczyć
chrześcijanin 158 a Christian
rekord 24 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
u-|czynić 89 to make, to do (formal) <czynić =czynić ~ASP:pf
wy-|nagrodz|-enie 2 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 53 egg <jajo ~DIM:fn
piętro 117 floor, storey
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
depresja 1 depression
o-|kręg 13 district; (electoral) constituency <krąg #around
grec|-ki 12 Greek <Grecja ~ADJ:ski
Franciszek 61 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 79 television set, TV <telewizja #|thing that
kradzie|-ż 77 theft, stealing <kraść
autor|-ski 12 author’s, copyright; original <autor ~ADJ:ski
pierś 291 breast, chest
metal 45 metal; heavy-metal fan (slang)
do-|wód|-ca 37 commander <dowodzić ~SFX:agent
lokaliz|-acja 1 location, site; locating <lokalizować
ufać 14 to trust =zaufać
msza 236 mass (in church)
nadzór 71 supervision, oversight
za-|pach 65 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
przeć 601 to push, to press (for: do)
lektura 23 reading; set book (at school)
prezent|-acja 1 presentation <prezentować
charakteryst|-yczny 5 characteristic, typical (of: dla) <charakter ~ADJ:ny
matura 23 final secondary-school exam
o-|garnąć 110 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around
u-|jawn|-ić 42 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
od-|nies|-ienie 2 reference <odnieść ~NOM:vn
kibic 67 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 474 several dozen (20 to 99) <kilka
kopać 139 to dig; to kick =wykopać
krytyk|-ować 11 to criticise <krytyka =skrytykować
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 78 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
targ 13 market; (in the plural) trade fair
u-|ruch|-om|-ić 40 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
kongres 4 congress, convention
obydwa 532 both <dwa
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 23 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 28 power station, power plant <elektryczny ~SFX:place
u-|prawn|-ić 42 to entitle, to authorise <prawo =uprawniać #make||(verb)
bar 25 bar, snack bar
kapitał 36 capital (money)
dol|-ina 7 valley <dół #|(noun)
kosm|-iczny 0 space, cosmic <kosmos ~ADJ:ny
zlecić 48 to commission, to assign, to order (work) =zlecać
za-|palić 38 to light, to switch on; to have a smoke <palić =zapalać
adwokat 39 lawyer, barrister
real|-izować 11 to carry out, to implement, to fulfil <realny =zrealizować
rzeczyw|-isty 83 real, actual <rzecz ~ADJ:aty
inteligent|-ny 5 intelligent, clever <inteligencja ~ADJ:ny
runda 27 round (in sport, of talks)
drewni|-any 0 wooden <drewno #|(adjective)
blokować 11 to block, to obstruct =zablokować
u-|chwał|-a 119 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 3 dress <suknia ~DIM:fn
dekada 27 decade
regul|-acja 1 regulation, adjustment <regulować
Jerzy 463 a first name
rejestr 25 register, record
komplet|-ny 5 complete, total <komplet ~ADJ:ny
obiet|-nica 26 promise <obiecać #|thing
ws-|kaź|-nik 20 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 499 tear, teardrop
po-|mieszcz|-enie 2 room, space <pomieścić ~NOM:vn
cmentarz 51 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 1 nomination, appointment <nominować
edukac|-yjny 0 educational <edukacja ~ADJ:ny
dziedzic|-two 15 heritage, legacy, inheritance <dziedzic ~SFX:stwo
po-|rwać 102 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
prze-|wid|-ywać 52 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
substancja 1 substance
u-|bez-|piecz|-enie 2 insurance <ubezpieczyć ~NOM:vn
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
skupiać 14 to gather, to focus; (się) to concentrate <skupić =skupić
piekło 251 hell
plik 13 (computer) file; bundle, wad
ekolog|-iczny 0 ecological, eco-friendly, organic <ekologia ~ADJ:ny
prać 594 to wash (clothes) =wyprać
rejestr|-acja 1 registration; reception (at a clinic) <rejestrować
cierp|-ienie 2 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 2 assurance <zapewnić ~NOM:vn
gdańsk|-i 12 of Gdańsk <Gdańsk
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 32 (film, theatre) director
sekretarz 35 secretary (of an organisation, of state)
u-|suwać 6 to remove, to delete <usunąć =usunąć ~ASP:ipf
dialog 13 dialogue
lew 86 lion
prze-|kraczać 6 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf
wy-|bit|-ny 5 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 1 declaration, statement; (tax) return <deklarować
wz-|moc|-n|-ić 42 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
Rzym 4 Rome
willa 1 villa, detached house
przestrzegać 6 to obey, to observe (rules); to warn <przestrzec
z-|więk|-sz|-ać 6 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 7 layer; (social) class
dokon|-ywać 52 to accomplish, to carry out, to make <dokonać =dokonać ~ASP:ipf
łapać 139 to catch, to grab =złapać
licencja 1 licence
malować 11 to paint; (się) to put on make-up =namalować
spojrz|-enie 2 look, glance <spojrzeć ~NOM:vn
parafia 1 parish
konstytuc|-yjny 0 constitutional <konstytucja ~ADJ:ny
pas|-ek 29 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~ADJ:ny
dwadzieścia 425 twenty
morder|-ca 37 murderer, killer <mordować ~SFX:agent
urocz|-y 30 charming, lovely <urok
suchy 661 dry
u-|za-|sad|-n|-ić 42 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
gratulować 295 to congratulate =pogratulować
za-|burz|-yć 16 to disturb, upset <burzyć =zaburzać #done
o-|drob|-ina 7 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
obiec|-ywać 174 to promise <obiecać =obiecać ~ASP:ipf
z-|god|-ny 5 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 130 pig; swine (a person)
po-|łoż|-enie 2 location, position <położyć ~NOM:vn
kół|-ko 53 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 5 innocent <winny ~ADJ:neg
milczeć 235 to be silent, say nothing
reagować 34 to react, to respond (to: na) =zareagować
u-|woln|-ić 42 to free, to release <wolny =uwalniać ~VRB:ić #make
Mateusz 67 a first name
język|-owy 0 language-, linguistic <język ~ADJ:owy
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
mem 4 meme
Egipt 9 Egypt
brzuch 186 stomach, belly
zapas 4 supply, stock, reserve
walić 159 to bang, to hit; (się) to collapse =walnąć
organ|-izm 4 organism, body <organ
cen|-ny 5 valuable, precious <cena ~ADJ:ny
technikum 49 technical secondary school
eksperyment 9 experiment
ulec 701 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy
tył|-ek 29 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 27 counter (in a shop)
interpret|-acja 1 interpretation <interpretować
za-|łatw|-ić 40 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
katolik 17 Catholic (a person)
zdolny 5 able, gifted; capable (of: do)
uderz|-enie 2 blow, hit, stroke <uderzyć ~NOM:vn
s-|tar|-cie 22 clash <zetrzeć ~NOM:vn #together
zdob|-ywać 6 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf
nastolatek 61 teenager
dramat 9 drama; tragedy
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
z-|woln|-ienie 2 sick note; dismissal; exemption <zwolnić ~NOM:vn
brawo 15 bravo, well done; applause
wuj|-ek 61 uncle <wuj #|one who
głód 55 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc
operac|-yjny 0 operating, operational, surgical <operacja ~ADJ:ny
prze-|słuchać 31 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
senat|-or 632 senator <senat #|one who
łeb 497 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
płacz 54 crying, weeping <płakać
krzywda 27 harm, wrong, injustice
szyja 179 neck
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 3 two, number two; pair <dwa #|thing
węgier|-ski 12 Hungarian <Węgier ~ADJ:ski
autostrada 27 motorway
u-|z-|bro|-ić 150 to arm; to equip <zbroić =uzbrajać
u-|do-|stęp|-n|-ić 42 to make available, to share <dostępny =udostępniać ~VRB:ić #make
frank 74 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
tłumić 128 to suppress, to stifle, to muffle =stłumić
plot|-ka 3 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 700 beloved, favourite <kochać ~PART:ny #done
potencjał 36 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 2 upbringing <wychować ~NOM:vn
po-|szukać 84 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
s-|pytać 31 to ask <pytać =pytać #done
samot|-ny 5 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~CMP:compound #this|time
tęsknić 345 to miss, to long (for: za) =zatęsknić
Czech 217 a Czech
zegar|-ek 29 watch, wristwatch <zegar ~DIM:m
singiel 638 single person; single (record)
lis 296 fox; sly person
ignorować 11 to ignore =zignorować
oblicze 531 face (literary); (w obliczu) in the face of
słychać 63 can be heard; (co słychać?) how are things? <słyszeć
geni|-alny 5 brilliant, of genius <geniusz ~ADJ:ny
o-|cen|-ić 89 to assess, judge; to grade <cenić =oceniać #all around
dziecięc|-y 30 children’s, child’s; childlike <dziecko
róża 26 rose
z-|głaszać 6 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf
wilk 74 wolf
senat 9 senate, upper house of parliament
drewno 183 wood, timber
stres 4 stress
do-|ceniać 6 to appreciate, to value <docenić =docenić ~ASP:ipf
za-|burz|-enie 2 disorder <zaburzyć ~NOM:vn
mazowie|-cki 12 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
korona 7 crown; koruna, krona (currency)
o-|budzić 44 to wake; (się) to wake up <budzić =budzić ~ASP:pf
woj|-e-|wódz|-ki 12 provincial, of a province <wojewoda ~CMP:compound
pod-|kreślić 38 to emphasise, to stress; to underline <kreślić =podkreślać #under
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
ob-|niż|-yć 16 to lower, reduce <niski =obniżać ~VRB:ić #make
sumienie 2 conscience
po-|starać 151 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 2 equipment <wyposażyć ~NOM:vn
remont 9 renovation, repairs, redecorating
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
komiks 4 comic, comic book
kobiec|-y 30 feminine, female, women’s <kobieta
kwalifik|-acja 1 qualification <kwalifikować
poeta 116 poet
dystans 182 distance; detachment, reserve
u-|rodz|-enie 2 birth <urodzić ~NOM:vn
Wojciech 108 a first name
po-|grzeb 4 funeral <pogrzebać ~NOM:zero
błagać 14 to beg, to implore
do-|jś|-cie 22 access, approach <dojść ~NOM:vn
u-|kry|-cie 22 hiding, concealment <ukryć ~NOM:vn
z-|dążyć 104 to make it in time, to have time (to do) <dążyć =zdążać #done
okręt 9 ship, warship
morda 27 muzzle, snout; gob (rude)
banda 27 gang, bunch
święt|-ować 11 to celebrate <święto
Mikołaj 304 a man’s name; Santa Claus
federacja 1 federation
łapa 7 paw; hand, mitt (informal)
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 23 scandal, shady affair
akceptować 11 to accept, to approve =zaakceptować
Francuz 64 Frenchman <Francja
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
korzeń 94 root
polować 34 to hunt (for: na) =upolować
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
sól 649 salt
moralny 5 moral
lokal 45 premises; bar, restaurant
końc|-owy 0 final, closing <koniec ~ADJ:owy
oper|-ator 32 operator (of a machine, a camera, a network) <operować #|one who
terror|-ysta 56 terrorist <terror
u-|zależ|-n|-ić 42 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
u-|grup|-owanie 2 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 1 review (of a book, a film)
pasja 1 passion
u-|ży|-tek 21 use <użyć ~NOM:ek
wymaga|-nie 2 requirement <wymagać ~NOM:vn
postrzegać 6 to perceive, to see (as: jako) <postrzec =postrzec
grono 15 group, circle (of people); bunch of grapes
zwyczaj 54 custom, habit
sam|-o-|dziel|-ny 5 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 748 to run out, to be missing <braknąć =brakować
kolor|-owy 33 colourful, coloured <kolor ~ADJ:owy
dar 25 gift; talent
przy-|czynić 255 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 681 bag
Gdynia 28 Gdynia (a port city)
na-|rodz|-enie 2 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
do-|tykać 6 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
korporacja 1 corporation, large company
gol 292 goal (in sport)
echo 225 echo
taśma 7 tape, band; (conveyor) belt
chwalić 159 to praise; (się) to boast, to show off =pochwalić
bad|-awczy 30 research (as in team); searching (look) <badać #|(adjective)
obiecać 324 to promise =obiecywać
puścić 72 to let go, to release; to play (music) =puszczać
format 9 format, size
domagać 14 (się) to demand, to insist on
epoka 19 epoch, era, age
ob-|razić 91 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)
róż|-owy 33 pink <róża ~ADJ:owy
prze-|szkod|-a 88 obstacle, hindrance <przeszkodzić ~NOM:zero
wielkopols|-ki 12 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
kosmos 4 outer space, cosmos
akademi|-cki 12 academic, university <akademia ~ADJ:ski
po-|z-|o-|staw|-ić 40 to leave, to leave behind <zostawić =pozostawiać #behind
przeciętny 5 average, ordinary, mediocre
fabuła 119 plot, story (of a film or book)
referendum 49 referendum
inspir|-acja 1 inspiration <inspirować
Bydgoszcz 271 Bydgoszcz (a city in Poland)
magia 1 magic
wy-|woł|-ywać 52 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
serwer 79 server (computer)
toleran|-cja 1 tolerance <tolerować
Białystok 373 Białystok (a city in eastern Poland)
biblia 1 the Bible
na-|ruszyć 16 to violate, breach; to disturb <ruszyć =naruszać #onto
żałos|-ny 106 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 1 closing down, liquidation, removal <likwidować
s-|twierdzać 6 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
kliknąć 121 to click <klikać =klikać
za-|łoż|-yciel 133 founder <założyć ~SFX:agent
za-|prosz|-enie 2 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
olej 541 oil (for cooking, for an engine)
zdołać 151 to manage (to do something)
równ|-ość 8 equality <równy ~SFX:osc
elita 18 elite
przed-|się|wziąć 602 to undertake <wziąć ~CMP:compound #before|self|take
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 61 marshal; speaker (of parliament)
ster|-ować 11 to steer, to control <ster
polec|-enie 2 order, command; recommendation <polecić ~NOM:vn
doba 157 24 hours, day and night; era
wy-|różniać 6 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf
za-|bez-|piecz|-enie 2 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 1 ideology
dieta 18 diet; travel allowance
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy
limit 9 limit
z-|muszać 6 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
wy-|różn|-ić 42 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
zbior|-nik 20 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 2 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 2 accusation, charge <oskarżyć ~NOM:vn
publiczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 521 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 133 (insulting) moron, idiot
start|-ować 34 to start, to take off; to compete <start =wystartować
aktualiz|-acja 1 update, updating <aktualizować
nastolat|-ka 3 teenager (a girl) <nastolatek ~SFX:fem
za-|służ|-yć 16 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 350 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 22 undertaking, venture <przedsięwziąć ~NOM:vn
profesjon|-alny 0 professional <profesja ~ADJ:ny
zmierzać 14 to head (for: do), to aim
u-|do-|stęp|-n|-iać 6 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
feder|-alny 0 federal <federacja ~ADJ:ny
od-|dych|-ać 14 to breathe <dech =odetchnąć #(faded)||(verb)
pra|-nie 2 laundry, washing <prać ~NOM:vn
zwyczaj|-ny 5 ordinary, usual, common <zwyczaj ~ADJ:ny
kiepski 12 lousy, poor, bad
Karol 67 a man’s name
przysięgać 41 to swear, to vow <przysiąc =przysiąc
delikatny 5 delicate, gentle
osobny 0 separate
świąty|-nia 130 temple, shrine <święty ~SFX:place
lew|-ica 26 the left (in politics) <lewy #|thing
gala 1 gala, awards ceremony
nud|-ny 5 boring, dull <nuda ~ADJ:ny
masło 299 butter
mit 9 myth
sam|-o-|rząd 24 local government, self-government <rząd ~CMP:compound #self
logika 19 logic
rocz|-ek 619 first birthday; a year old <rok ~DIM:m
miecz 51 sword
rol|-nicz|-y 30 agricultural, farming <rolnik
szkod|-liwy 33 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~ADJ:ny
w-|zywać 6 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
komunikat 9 announcement, message <komunikować
kalendarz 51 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~ADJ:ny
ze-|rwać 102 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 28 imagination <wyobrazić #||(noun)
ras|-izm 4 racism <rasa
wstydz|-ić 323 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 18 rocket, missile; (tennis) racket
Aleksander 210 a man’s name
rock 74 rock (music)
interwen|-cja 1 intervention <interweniować
roz-|ryw|-ka 3 entertainment, fun, pastime <rozrywać ~NOM:ek
nie-|bez-|piecz|-eństwo 15 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
redak|-cja 1 editorial office, editors; editing <redagować
zatoka 19 bay, gulf; sinus
u-|kraść 347 to steal <kraść =kraść ~ASP:pf
sława 7 fame; celebrity
imperium 49 empire
Donald 140 a man’s name
tajemni|-czy 30 mysterious <tajemnica #|(adjective)
ginąć 440 to perish, to be killed; to get lost =zginąć
radzie|-cki 12 Soviet <rada ~ADJ:ski
agresja 1 aggression
kolacja 1 supper, evening meal
po-|mor|-ski 12 Pomeranian, of Pomerania <Pomorze ~ADJ:ski #along|sea
Toruń 94 Toruń (a city)
obchód 55 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 37 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 22 back (of a chair); support <oprzeć ~NOM:vn
z-|dziwić 40 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
sol|-ić 648 to salt <sól =posolić #|(verb)
Aleksandra 263 a first name
cywilizacja 1 civilisation
transmis|-ja 1 broadcast, transmission <transmitować #|(noun)
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
u-|stanowić 152 to establish; to set (a record) <stanowić =ustanawiać #settled
kumpel 488 mate, pal
reprezent|-ant 39 representative; (national) team player <reprezentować #|one who
sław|-ny 5 famous <sława ~ADJ:ny
alternatywa 7 alternative
współ-|czuć 190 to feel sorry for, to sympathise with <czuć #together
za-|baw|-ka 3 toy <zabawa ~DIM:fn
gitara 23 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 35 farmer; host, landlord
minimum 49 minimum, at least
strzała 119 arrow
personel 45 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 2 demand <żądać ~NOM:vn
mijać 6 to pass, go by <minąć =minąć
szafa 7 wardrobe, cupboard
arena 7 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
kurcz|-ak 74 chicken <kurczę #|thing
pań|-ski 12 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 67 a first name
o-|siągać 6 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 2 report, account <sprawa ~CMP:compound #matter||give|(noun)
od-|dal|-ić 38 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
podejrzewać 6 to suspect
do-|staw|-ca 37 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 18 a first name
ego 57 ego
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
prze-|słucha|-nie 2 interrogation, hearing; audition <przesłuchać ~NOM:vn
za-|skak|-iwać 92 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
o-|puszczać 6 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
era 23 era, age
u-|szkodz|-enie 2 damage <uszkodzić ~NOM:vn
kryterium 49 criterion
we-|zwa|-nie 2 call, summons <wezwać ~NOM:vn
smak|-ować 34 to taste, to taste good <smak =posmakować
dusić 222 to strangle; to stew; (się) to choke =udusić
Maciej 67 a first name
architekt|-ura 23 architecture <architekt #|-ure
bój 87 battle, combat
papieros 86 cigarette <papier
za-|twierdzić 44 to approve, to confirm <twierdzić =zatwierdzać #for keeps
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
wesel|-e 59 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 414 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
po-|równ|-ywać 52 to compare <porównać =porównać ~ASP:ipf
Irlandia 1 Ireland
tabletka 3 tablet, pill
z-|bliż|-yć 16 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
sowiecki 12 Soviet (often disapproving)
motyw|-acja 1 motivation <motywować
chmura 23 cloud
gwarantować 11 to guarantee =zagwarantować
skandal 45 scandal, outrage
zamknię|-cie 22 closing, closure <zamknąć ~NOM:vn
po-|patrzyć 104 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
archiwum 49 archive, archives
dominować 34 to dominate, to prevail =zdominować
laptop 127 laptop
rzadki 131 rare; thin, runny, sparse
pensja 1 salary, pay
kraść 482 to steal =ukraść
zaleta 18 advantage, virtue, good point
prawd|-o-|podob|-ny 5 probable, likely <prawda ~CMP:compound #truth||like
histor|-yk 17 historian <historia #|one who
gardło 109 throat
pierścień 94 ring
prysznic 599 shower (in a bathroom)
poezja 1 poetry
star|-o-|żyt|-ny 5 ancient <stary ~CMP:compound #old||live
nie-|poko|-ić 523 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #||(verb)
Ada 27 a woman’s name
lustro 117 mirror
strzel|-ić 38 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
inteligencja 1 intelligence; intelligentsia
awans 182 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
krytycz|-ny 5 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 27 poverty; trouble
fantastyczny 5 fantastic, wonderful; imaginary
smutek 21 sadness, sorrow
po-|grzebać 126 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf
nie-|wol|-nik 17 slave <niewola ~SFX:nik
Tadeusz 67 a man’s name
trój|-ka 3 three, number three; group of three <trzy #|thing
mobilny 5 mobile
biologia 1 biology
konserwatywny 0 conservative
za-|ginąć 260 to go missing, to get lost <ginąć =ginąć #away
absolwent 39 graduate, former student
wy-|starcz|-ający 30 sufficient <wystarczyć ~PART:acy
łaska 19 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sond|-aż 68 opinion poll, survey <sondować #|-age
przy-|łącz|-yć 16 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
zł|-ość 8 anger, spite <zły ~SFX:osc
za-|nie-|czyśc|-ić 72 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
z-|nikać 14 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 57 anime (Japanese animation)
sojusz 647 alliance
prze-|widzieć 605 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
kar|-ać 469 to punish <kara =ukarać #|(verb)
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 3 loan <pożyczyć ~NOM:ek
puszcza 26 primeval forest, wilderness
warzywo 15 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocjacj|-e 196 negotiations, talks <negocjować
indyj|-ski 12 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 5 grateful; graceful <wdzięk ~ADJ:ny
pierwot|-ny 5 original, primary; primeval <pierwszy ~ADJ:ny
koszula 1 shirt
olbrzym|-i 80 huge, gigantic <olbrzym
kolumna 7 column; loudspeaker
szkodz|-ić 166 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 616 councillor <rada ~ADJ:ny
po-|gadać 84 to have a chat <gadać =gadać #a while
o-|strzec 220 to warn (of: przed) <strzec =ostrzegać #(faded)
szczegół|-owy 33 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 2 issue, question, problem
słuszny 5 right, fair, justified
transakcja 1 transaction, deal
informatyka 19 computer science, IT
Portugalia 1 Portugal
wyraź|-ny 5 clear, distinct <wyrazić ~ADJ:ny
za-|liczyć 16 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny
s-|kontaktować 66 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
za-|bronić 89 to forbid, to ban <bronić =zabraniać #shut
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 2 confirmation <potwierdzić ~NOM:vn
o-|taczać 6 to surround <otoczyć =otoczyć ~ASP:ipf
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 2 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
po-|sług|-iwać 253 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
ląd|-ować 34 to land <ląd =wylądować
rudy 305 ginger, red-haired, reddish-brown
atrakc|-yjny 5 attractive <atrakcja ~ADJ:ny
skarga 46 complaint
dziesiąt|-ka 3 ten, number ten; (plural) dozens <dziesięć #|thing
słow|-nik 20 dictionary <słowo ~SFX:nik
prze-|chow|-ywać 52 to store, to keep <przechować =przechować ~ASP:ipf
rus|-ki 12 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 3 cube; ankle; dice <kość ~DIM:fn
sfera 23 sphere, area
trag|-iczny 5 tragic <tragedia ~ADJ:ny
pieśń 564 song (solemn or traditional), hymn
grosz 51 grosz (a hundredth of a zloty)
o-|pracowa|-nie 2 study, paper; working out <opracować ~NOM:vn
Edward 140 a man’s name
ścigać 6 to chase, to pursue; (się) to race
sprawować 11 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
Smoleńsk 20 Smolensk (a city in Russia)
głos|-ić 222 to proclaim, to preach <głos #|(verb)
Stefan 43 a man’s name
wład|-ca 37 ruler, sovereign <władać ~SFX:agent
zlec|-enie 2 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 2 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 1 integration <integrować
Ukrain|-iec 200 Ukrainian (a man) <Ukraina ~SFX:inhab
kolonia 1 colony; summer camp (in the plural)
żart|-ować 98 to joke, to be kidding <żart =zażartować
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
z-|walczać 6 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 46 a woman’s name
męcz|-yć 73 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|prawn|-ienie 2 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
szóst|-y 70 sixth <sześć
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 1 orientation; sense of direction <orientować
centrala 1 headquarters, head office; switchboard
łańcuch 186 chain
presja 1 pressure
Argentyna 7 Argentina
turyst|-yka 19 tourism <turysta #|-ics
technolog|-iczny 0 technological <technologia ~ADJ:ny
plemię 333 tribe
Rafał 167 a man’s name
brzydki 131 ugly; nasty, bad
Iran 4 Iran
sprzątać 6 to clean, to tidy up, to clear away =posprzątać
o-|rzec 544 to rule, to pronounce (in court) <rzec =orzekać #done
legia 1 legion (as in the French Foreign Legion)
u-|czc|-iwy 33 honest, fair <uczcić #||(adjective)
u-|moż|-liw|-ić 40 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
konwencja 1 convention
głod|-ny 5 hungry <głód ~ADJ:ny
bal 115 ball (a formal dance)
aktor|-ka 3 actress <aktor ~SFX:fem
polic|-yjny 0 police (car, officer) <policja ~ADJ:ny
ze-|psuć 134 to break, to spoil, to ruin <psuć =psuć ~ASP:pf
kra|-ina 7 land, region <kraj #|(noun)
za-|silać 6 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf
wy-|klucz|-yć 16 to exclude, to rule out <klucz =wykluczać #out||(verb)
pod-|sum|-owa|-nie 2 summary <podsumować ~NOM:vn
chwał|-a 119 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 20 equivalent, counterpart <odpowiedni ~SFX:nik
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 1 discrimination <dyskryminować
za-|trud|-n|-iać 6 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
dyskutować 11 to discuss, to debate =przedyskutować
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 209 threshold, doorstep
Węgier 708 Hungarian (a man)
prześladować 11 to persecute, to harass, to haunt
sport|-owiec 112 sportsman, athlete <sportowy ~SFX:nik
legalny 5 legal, lawful
cytować 11 to quote, to cite =zacytować
totalny 0 total, complete
liberal|-ny 5 liberal <liberał ~ADJ:ny
ambasador 366 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 51 corridor, hallway
skała 119 rock, crag
grzyb 296 mushroom, fungus
wyraż|-enie 2 expression <wyrazić ~NOM:vn
brud|-ny 5 dirty <brud ~ADJ:ny
od-|czuwać 6 to feel, to sense <odczuć =odczuć ~ASP:ipf
cola 1 cola
przywilej 54 privilege
za-|tytułować 97 to title, to give a title to <tytułować =tytułować ~ASP:pf
pop 4 pop (music)
gór|-ski 12 mountain-, of the mountains <góra ~ADJ:ski
portret 9 portrait
junior 32 junior (in sport or a firm)
po-|pełniać 6 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf
kontynent 9 continent
Mariusz 67 a man’s name
przy-|zwycza|-ić 241 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
psycholog 613 psychologist <psychologia
instal|-acja 1 installation; wiring, pipework <instalować
s-|kład|-nik 20 ingredient, component <skład ~SFX:nik
cen|-ić 387 to value, to think highly of <cena #|(verb)
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
z-|badać 31 to examine, to investigate, to test <badać =badać ~ASP:pf
agresyw|-ny 5 aggressive <agresja ~ADJ:ny
o-|płacać 6 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 3 a first name
regul|-arny 5 regular <reguła ~ADJ:ny
paznokieć 559 nail (on a finger or toe)
między|czas 4 (w międzyczasie) in the meantime <czas ~CMP:compound #between
priorytet 9 priority
śliczny 5 lovely, pretty
kuzyn 64 cousin
wykonaw|-ca 37 performer; contractor <wykonać ~SFX:agent
Antoni 369 a man’s name
za-|liczać 6 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
ob-|sług|-iwać 92 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 29 sack, bag <wór ~DIM:m
na-|rusz|-enie 2 violation <naruszyć ~NOM:vn
laboratorium 49 laboratory, lab
dot|-acja 1 subsidy, grant <dotować
rocz|-nik 20 year group, vintage; yearbook <roczny ~SFX:nik
waluta 18 currency
domena 7 domain, field; (internet) domain
gest 82 gesture
gust 456 taste (what one likes)
ropa 7 crude oil, petroleum; pus
wóz|-ek 29 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 15 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~ADJ:ny
po-|dziwiać 6 to admire <dziwić #(faded)
komun|-ista 56 communist <komunizm
chęt|-ny 5 willing, eager, keen <chęć ~ADJ:ny
wy-|budować 10 to build, to construct <budować =budować #done
o-|cal|-ić 38 to save, rescue <cały =ocalać ~VRB:ić #make
przepływ 4 flow <przepływać
za-|głos|-ować 66 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 55 circumference; circuit; district <obwodzić ~NOM:zero
potwór 588 monster
kształc|-ić 144 to educate, train <kształt =wykształcić #|(verb)
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 18 a woman’s name
wy-|puścić 72 to let out, to release; to drop <puścić =wypuszczać #out
biolog|-iczny 0 biological <biologia ~ADJ:ny
prze-|ję|-cie 22 takeover; excitement <przejąć ~NOM:vn
przed|-ni 212 front, at the front <przód #|(adjective)
zdrad|-a 27 betrayal, treason; infidelity <zdradzić
łódz|-ki 12 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 2 arrest <aresztować ~NOM:vn
wisieć 717 to hang
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
wz-|górz|-e 59 hill <góra #up
Litwa 7 Lithuania
od-|czuć 134 to feel, to sense <czuć =odczuwać #back
nerw 4 nerve
kult 9 cult, worship
van 86 van, people carrier
końc|-ówka 3 ending, final part; tip <końcowy #|thing
sprawiedliwy 33 just, fair
u-|kar|-ać 699 to punish <karać =karać ~ASP:pf
ankieta 18 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 18 fleet
docierać 14 to reach, to get (to: do) <dotrzeć =dotrzeć
stu|leci|-e 59 century; centenary <sto ~CMP:compound #hundred|years
Rzeszów 198 Rzeszów (a city in Poland)
marynar|-ka 3 jacket (of a suit); navy <marynarz #|thing
pieszy 100 walking, on foot; pedestrian
intencja 1 intention
bieżący 30 current; running (water)
wygod|-ny 5 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 100 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 2 pollution <zanieczyścić ~NOM:vn
Katarzyna 7 a first name
mięsień 318 muscle <mięso
piln|-ować 11 to guard, to watch over, to look after <pilny =przypilnować
gromadz|-ić 107 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 2 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 1 emigration, exile <emigrować
rol|-ny 0 agricultural, farm <rola ~ADJ:ny
Opole 247 Opole (a city)
czekolada 27 chocolate
naczynie 2 dish, vessel, container
wy-|produkować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
do-|puścić 72 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
u-|sta|-l|-enie 2 finding, arrangement <ustalić ~NOM:vn
makijaż 68 make-up
filtr 264 filter
skraj|-ny 5 extreme; outermost <skraj ~ADJ:ny
szykować 11 to prepare, to get ready =przyszykować
za-|pal|-enie 2 inflammation <zapalić ~NOM:vn
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Szwajcaria 1 Switzerland
spektakl 45 performance, show, play
nagły 123 sudden, urgent
za-|mieszać 31 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
trawa 7 grass
tendencja 1 tendency, trend
wy-|buchnąć 732 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 160 girl (literary); (plural) girls
randka 3 date (a romantic meeting)
zazdrośc|-ić 761 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
przekon|-ywać 604 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
wart|-ości|-owy 33 valuable <wartość ~ADJ:owy
orzeł 545 eagle; (orzeł czy reszka) heads
Zbigniew 43 a man’s name
świade|-ctwo 15 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 12 Mexican <Meksyk ~ADJ:ski
figura 23 figure, shape; statue; chess piece
Bruksela 1 Brussels
antena 7 aerial, antenna; (na antenie) on air
toaleta 18 toilet
mokry 204 wet
po-|z-|o-|stawiać 6 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf
nagi 221 naked, bare
obywatel|-stwo 15 citizenship <obywatel ~SFX:stwo
surowy 33 raw; strict, severe, harsh
gubernator 32 governor
praktycz|-ny 5 practical <praktyka ~ADJ:ny
inwest|-or 32 investor <inwestować #|one who
rezygn|-acja 1 resignation, giving up <rezygnować
krawędź 234 edge, brink
praw|-ica 26 the right (in politics) <prawy #|thing
kancelaria 1 law firm, office; chancellery
ś-|cis|-ły 282 strict, exact; close, tight <ścisnąć #||…-ed
intensywny 5 intensive, intense
Norwegia 1 Norway
konsum|-ent 39 consumer <konsumować #|one who
pita 18 pitta bread
gwaranc|-ja 1 guarantee, warranty <gwarantować #|(noun)
równ|-ać 41 to level, to equate; (się) to equal <równy =zrównać #|(verb)
deska 3 board, plank
izrael|-ski 12 Israeli <Izrael ~ADJ:ski
stara|-nie 2 effort <starać ~NOM:vn
smok 74 dragon
z-|nies|-ienie 2 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
ambasada 27 embassy
puszczać 6 to let go, to release; to play (music) <puścić =puścić
Ryszard 140 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 26 town house, old block of flats <kamień #|thing
generacja 1 generation
polka 3 polka (the dance)
tabela 1 table (of data), chart
wy-|płat|-a 18 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 2 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
duch|-owy 0 spiritual <duch ~ADJ:owy
klinika 19 clinic, teaching hospital
Olsztyn 58 Olsztyn (a city in north-east Poland)
ulegać 14 to give in, to yield; to undergo <ulec =ulec
Kazimierz 304 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 45 appeal; assembly, roll call
piłk|-ar|-ski 12 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
telefon|-iczny 0 telephone-, by phone <telefon ~ADJ:ny
traktowa|-nie 2 treatment <traktować ~NOM:vn
miano 15 name, title (formal)
o-|późn|-ić 42 to delay, to hold up <późny =opóźniać ~VRB:ić #make
zupa 7 soup
burz|-yć 73 to demolish; to stir up <burza =zburzyć #|(verb)
za-|mieszk|-iwać 92 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf
krowa 69 cow
o-|la|-ć 246 to ignore, to not bother with (slang) <lać =olewać #all over
transfer 25 transfer
zezwolić 343 to permit, to allow =zezwalać
kilkaset 475 several hundred <kilka
czu|-ły 99 tender; sensitive <czuć #|…-ed
Sara 23 a woman’s name
cenzura 23 censorship
radykalny 5 radical, drastic
lek|-ar|-ski 12 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 46 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy
tygod|-nik 20 weekly (magazine) <tydzień ~SFX:nik
zabytek 21 historic building, monument, relic
kanapka 3 sandwich
organizac|-yjny 0 organisational <organizacja ~ADJ:ny
promieni|-ować 34 to radiate <promień
lubel|-ski 12 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 43 a first name
instruk|-cja 1 instructions, manual <instruować
nie-|po-|trzeb|-ny 5 unnecessary, not needed <potrzebny ~ADJ:neg
dyscyplina 7 discipline; branch (of sport, science)
prze-|nies|-ienie 2 transfer <przenieść ~NOM:vn
za-|mieścić 72 to publish, to post, to place <mieścić =zamieszczać #to a place
zapobiegać 14 to prevent <zapobiec =zapobiec
suka 19 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 26 cellar, basement <piwo #|thing
z-|różnicować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
dystrybu|-cja 1 distribution <dystrybuować
nie-|dawny 5 recent <dawny ~ADJ:neg
obrzyd|-liwy 33 disgusting, revolting <obrzydzić ~ADJ:liwy
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
ciekaw|-ost|-ka 3 interesting fact, curiosity <ciekawy #||thing
wy-|twarzać 6 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
osa 7 wasp
smoleńsk|-i 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 26 crowd, throng, masses; (Rzesza) Reich
Joanna 7 a first name
marketing 13 marketing
z-|włok|-a 19 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
romantyczny 5 romantic
komenda 27 command; police headquarters
Kijów 198 Kyiv
troska 19 care, concern, worry
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
okup|-acja 1 occupation (by an army) <okupować
za-|sad|-niczy 30 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 2 vocation, calling; call-up <powołać ~NOM:vn
o-|burz|-yć 16 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
miękki 131 soft
Słowacja 1 Slovakia
śmierdzieć 675 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 7 window pane, sheet of glass
Małgorzata 18 a first name
nie-|licz|-ny 5 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 5 decent, respectable; tidy; proper <porządek ~ADJ:ny
geniusz 35 genius
płuco 225 lung
pod-|wyż|-ka 3 rise (in pay, in prices) <podwyższyć ~NOM:ek
po-|wiad|-om|-ić 40 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
od-|set|-ek 29 percentage, proportion <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
bad|-acz 35 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 23 cathedral; university department
czyn|-ny 5 active; open (of a shop) <czyn ~ADJ:ny
ob-|alić 38 to overthrow, topple; to refute <walić =obalać #over
polowa|-nie 2 hunt, hunting <polować ~NOM:vn
tarcza 26 shield; target; dial, disc
Roman 43 a man’s name
wyzwolić 745 to liberate, to free, to release =wyzwalać
czapka 3 cap, hat
koszmar 25 nightmare
etniczny 0 ethnic
ture|-cki 12 Turkish <Turek ~ADJ:ski
portfel 115 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 2 suspension <zawiesić ~NOM:vn
płaski 12 flat
marny 5 poor, meagre, miserable
kardynał 167 cardinal
notat|-ka 3 note, memo <notować ~NOM:ek
o-|strzeż|-enie 2 warning <ostrzec ~NOM:vn
raj 54 paradise
kształt|-ować 11 to shape, form <kształt =ukształtować
formuła 119 formula, set form of words
log|-iczny 5 logical <logika ~ADJ:ny
Austria 1 Austria
identyczny 0 identical
znakomity 124 excellent, superb, outstanding
wy-|wodz|-ić 107 to derive; (się) to come (from: z) <wodzić =wywieść #out
goły 75 naked, bare
tura 23 round (of voting, talks)
roz-|szerz|-enie 2 extension, widening <rozszerzyć ~NOM:vn
Belgia 1 Belgium
świadcz|-enie 2 benefit (payment), service <świadczyć ~NOM:vn
kontynu|-acja 1 continuation; sequel <kontynuować
bohater|-ka 3 heroine; main character (a woman) <bohater ~SFX:fem
senior 32 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~ADJ:ny
prze-|tłumacz|-yć 16 to translate <tłumaczyć =tłumaczyć #across
promieni|-owa|-nie 2 radiation <promieniować ~NOM:vn
Serbia 1 Serbia
z-|mierz|-yć 16 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
unij|-ny 0 EU-, of the European Union <unia ~ADJ:ny
Arab 43 an Arab
Barcelona 7 Barcelona
psycholog|-iczny 0 psychological <psychologia ~ADJ:ny
paszport 9 passport
protokół 194 minutes, official report; protocol
u-|więz|-ić 703 to imprison; to trap <więzić =więzić #done
gol|-ić 293 to shave <goły =ogolić ~VRB:ić
akcent 9 accent; stress, emphasis
czerpać 139 to draw, to get, to derive (from: z) =zaczerpnąć
Chicago 57 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 22 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~ADJ:ny
specyficzny 0 peculiar, distinctive, specific
krzyk 13 shout, scream, cry <krzyczeć
egzeku|-cja 1 execution; enforcement (of a debt) <egzekwować
brazylij|-ski 12 Brazilian <Brazylia ~ADJ:ski
projekt|-ować 11 to design, to plan <projekt =zaprojektować
team 4 team
studen|-cki 12 student-, students’ <student ~ADJ:ski
po-|żegnać 31 to say goodbye to <żegnać =żegnać ~ASP:pf
pudeł|-ko 53 box, small box <pudło ~DIM:fn
toreb|-ka 3 handbag; small bag, packet <torba ~DIM:fn
wy-|pełniać 6 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf
oryginał 36 original
półka 3 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 9 Madrid
z-|biór|-ka 3 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 2 query, inquiry <zapytać ~NOM:vn
ceremonia 1 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same
piasek 21 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 202 revenge <mścić #for|avenge
pielęgn|-iarka 3 nurse (a woman) <pielęgnować ~SFX:fem
manipul|-acja 1 manipulation <manipulować
mierz|-yć 73 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
szkło 251 glass (the material)
opona 7 tyre
u-|mieszczać 6 to place, to put <umieścić =umieścić ~ASP:ipf
od-|czu|-cie 22 feeling, sensation <odczuć ~NOM:vn
kosz 51 basket, bin; basketball (informal)
ciekaw|-ić 399 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić
świecić 307 to shine, to glow =zaświecić
skromny 5 modest, humble
o-|czyśc|-ić 72 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
za-|trzyma|-nie 2 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 12 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~ADJ:ny
po-|stanow|-ienie 2 decision, resolution <postanowić ~NOM:vn
daw|-ka 3 dose <dawać ~NOM:ek
rzym|-ski 12 Roman <Rzym ~ADJ:ski
krąż|-yć 76 to circle, circulate, go round <krąg #|(verb)
dochodz|-enie 2 investigation <dochodzić ~NOM:vn
smacz|-ny 5 tasty, delicious <smak ~ADJ:ny
uniwersalny 5 universal; all-purpose
Gabriel|-a 1 a woman’s name <Gabriel
robocz|-y 30 working, work; draft <robota
s-|krzyż|-ować 10 to cross <krzyż =krzyżować #together
za-|reagować 66 to react, to respond <reagować =reagować ~ASP:pf
inspirować 11 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 140 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 61 ancestor, forefather <przód #|one who
kurtka 3 jacket
parking 13 car park
powiat|-owy 0 county, district <powiat ~ADJ:owy
Maryja 505 the Virgin Mary
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
bez-|roboci|-e 59 unemployment <robota
gran|-iczny 0 border-, frontier- <granica ~ADJ:ny
ryj 626 snout (of a pig); mug, face (rude) <ryć
boles|-ny 106 painful, sore <ból ~ADJ:ny
tunel 45 tunnel
dzik 74 wild boar <dziki
za-|rob|-ek 21 earnings, pay <zarobić ~NOM:ek
Gabriel 67 Gabriel
witryna 7 website; shop window, display case
potęga 46 power, might
po-|godzić 575 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 27 advice, consultation <poradzić ~NOM:zero
na-|razić 91 to expose (to: na), put at risk <razić =narażać #onto
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 2 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 5 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 12 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 43 guardian, carer, supervisor <opieka
Kamil|-a 467 a woman’s name <Kamil
kłócić 307 (się) to quarrel, argue =pokłócić
meta 18 finishing line, finish
za-|dbać 31 to take care (of: o), to see to <dbać =dbać ~ASP:pf
tlen 4 oxygen
statystyk 17 statistician <statystyka
socjal|-ist|-yczny 0 socialist <socjalista ~ADJ:ny
prze-|sła|-nie 2 message (of a book, a film) <przesłać ~NOM:vn
jama 7 pit, den, burrow; cavity
wąż 705 snake; hose
głąb 441 depth, interior <głęboki
moneta 18 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 237 bear
s-|pełn|-ienie 2 fulfilment <spełnić ~NOM:vn
do-|rastać 14 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
uderzać 6 to hit, to strike <uderzyć =uderzyć
nie-|pokój 524 anxiety, concern; unrest <pokój ~ADJ:neg
tatu|-aż 68 tattoo <tatuować #|-age
rywal 133 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
za-|awans|-ować 10 to advance, to take further <awansować #done
z-|mniej|-szać 6 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 23 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 66 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 14 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~ADJ:ny
rywaliz|-acja 1 rivalry, competition <rywalizować
wąski 704 narrow, tight
Artur 114 a man’s name
blokad|-a 27 blockade, block; lock <blokować
korek 29 cork, stopper; traffic jam
po-|mijać 6 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
charakter|-yzować 11 to characterise; (się) to be characterised by <charakter =scharakteryzować
hymn 4 anthem, hymn
homo|seksual|-ista 56 homosexual, gay man <homoseksualny
Karol|-ina 7 a woman’s name <Karol #|(noun)
panel 45 panel; panel discussion; laminate floorboard
za-|skocz|-enie 2 surprise <zaskoczyć ~NOM:vn
całować 11 to kiss =pocałować
uczestni|-ctwo 15 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
o-|głaszać 6 to announce, to declare <ogłosić =ogłosić ~ASP:ipf
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 88 freedom, ease
słowa|-cki 12 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~ADJ:ny
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniew 4 anger, wrath
gniazdo 444 nest; electric socket
Kamil 67 Kamil
autorytet 9 authority; a respected figure, role model
zdraj|-ca 37 traitor <zdradzić ~SFX:agent
trwa|-nie 2 duration <trwać ~NOM:vn
Adrian 43 a man’s name
ów|czes|-ny 146 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 69 rebuilding, reconstruction <odbudować #||(noun)
po-|mylić 38 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
ewentualny 0 possible, potential
słuchaw|-ka 3 (phone) receiver, earphone, headphone <słuchać ~NOM:ek
u-|kończ|-enie 2 completion <ukończyć ~NOM:vn
szkol|-nictwo 15 education system, schools <szkolny ~SFX:stwo
poniż|-szy 100 the following, given below <poniżej #|of …
ław|-ka 3 bench; (school) desk <ława ~DIM:fn
wrażliwy 33 sensitive (to: na)
s-|przeciw|-ić 135 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
chrześcijań|-stwo 15 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 3 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 223 both (a man and a woman)
porno 181 porn, pornographic
minus 184 minus; drawback
z-|obo-|wiąza|-nie 2 commitment, obligation <zobowiązać ~NOM:vn
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
trząść 685 to shake; (się) to shiver, to tremble =zatrząść
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 147 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
po-|zdrow|-ić 152 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
Natalia 1 a woman’s name
Kongo 50 Congo
po-|mył|-ka 3 mistake; wrong number <pomylić ~NOM:ek
po-|chwalić 38 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
stypendium 49 scholarship, grant
tkwić 232 to be stuck, to stay; to lie (in: w)
błęd|-ny 5 wrong, mistaken <błąd ~ADJ:ny
egzemplarz 51 copy (of a book), specimen
rura 23 pipe, tube
ze-|chcieć 765 to want, to be willing, to care to <chcieć =chcieć #done
geografia 1 geography
skakać 639 to jump, to leap, to hop <skoczyć =skoczyć
monitor|-ować 11 to monitor <monitor
kciuk 148 thumb
Laura 23 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~ADJ:ny
przy-|by|-cie 22 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
konfederacja 1 confederation, confederacy
broda 88 beard; chin
muzułm|-ański 12 Muslim <muzułmanin ~ADJ:ski
Kielce 165 Kielce (a city)
fotel 436 armchair, seat
zakazić 91 to infect, to contaminate =zakażać
s-|krzyż|-owa|-nie 2 crossroads, junction <skrzyżować ~NOM:vn
dywan 4 carpet, rug
mechanika 19 mechanics
strateg|-iczny 0 strategic <strategia ~ADJ:ny
ciężar|-ówka 3 lorry, truck <ciężarowy #|thing
nie-|praw|-da 27 untruth, lie; (it is) not true <prawda ~ADJ:neg
juan 86 yuan (the Chinese currency)
chować 6 to hide, to put away; to bury =schować
za-|szkodz|-ić 142 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
skład|-ka 3 contribution, premium, membership fee <składać ~NOM:ek
pysz|-ny 5 delicious; proud, haughty <pycha ~ADJ:ny
stado 258 herd, flock
narracja 1 narration, narrative
pachnieć 553 to smell (of something), to smell nice
śmiert|-elny 5 fatal, deadly, mortal <śmierć ~ADJ:ny
o-|pakować 10 to wrap up <pakować #all around
part|-yjny 0 party, of a political party <partia ~ADJ:ny
twierdz|-enie 2 claim; theorem <twierdzić ~NOM:vn
zrozumia|-ły 99 understandable, clear <zrozumieć #|…-ed
fakt|-yczny 0 actual, real <fakt ~ADJ:ny
o-|rzecz|-enie 2 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 1 ammunition
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
ps|-i 80 dog’s, canine <pies
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
za-|działać 84 to work, to take effect; to act <działać =działać ~ASP:pf
groź|-ba 453 threat <grozić #|(noun)
miś 512 teddy bear, bear
po-|święc|-enie 2 sacrifice, dedication <poświęcić ~NOM:vn
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
psychologia 1 psychology
farba 7 paint, dye
prawd|-o-|podob|-ień|-stwo 15 probability, likelihood <prawdopodobny ~CMP:compound #truth||like
lęk 13 fear, anxiety
zezwol|-enie 2 permit, licence <zezwolić ~NOM:vn
dostrzec 220 to notice, to spot =dostrzegać
siódm|-y 0 seventh <siedem
śled|-czy 30 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 86 penis
ulga 46 relief; discount, (tax) allowance
korupcja 1 corruption
cofnąć 110 to move or take back; (się) to step back =cofać
Kalifornia 1 California
ósm|-y 552 eighth <osiem
strzel|-ec 659 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 3 vaccine <szczepić
ze-|staw|-ienie 2 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror
sięgnąć 121 to reach (for: po; up to: do) =sięgać
mafia 1 mafia
kreatyw|-ny 5 creative <kreować ~ADJ:ny
kształc|-enie 2 education, training <kształcić ~NOM:vn
o-|pakowa|-nie 2 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
Henryk 145 a man’s name
wściek|-ły 123 furious, mad; rabid <wściec #|…-ed
o-|krąg|-ły 123 round <krąg #all around||…-ed
szyć 259 to sew =uszyć
żeń|-ski 12 female, women’s; feminine <żona ~ADJ:ski
na-|rodz|-iny 78 birth <narodzić #||(noun)
program|-ować 62 to program <program =zaprogramować
patriot|-yczny 0 patriotic <patriota ~ADJ:ny
marn|-ować 11 to waste <marny =zmarnować
ryż 54 rice
kola 1 cola
rozporządzenie 2 regulation, decree
seminarium 49 seminar; seminary (for priests)
Monika 19 a first name
po-|dążać 14 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf
elimin|-acja 1 elimination; qualifiers (in the plural) <eliminować
panika 19 panic
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
prze-|dłuż|-yć 16 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
gorącz|-ka 3 fever, temperature; frenzy <gorący #|thing
pusty|-nia 130 desert <pusty ~SFX:place
brutalny 5 brutal, violent
ład|-unek 21 load, cargo; (electric) charge <ładować ~NOM:ek
regulować 11 to regulate, to adjust; to settle (a bill) =uregulować
zmagać 14 (się) to struggle, to grapple (with: z)
groź|-ny 5 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 1 documentation, records <dokumentować
ubogi 694 poor
puszka 3 tin, can
wołać 6 to call, to shout =zawołać
solidny 5 solid, sturdy; reliable
karabin 4 rifle, gun
po-|bliski 12 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 290 pound (money or weight)
model|-ka 3 model (a woman) <model ~SFX:fem
komedia 1 comedy
atrakcja 1 attraction
dokona|-nie 2 accomplishment <dokonać ~NOM:vn
u-|sta|-l|-ać 6 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 7 Częstochowa (a city in Poland)
asyst|-ent 39 assistant <asystować #|one who
po-|ran|-ek 581 morning <ranek #(faded)
podejrz|-enie 2 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 57 Tokyo
pozór 71 (false) appearance; (na pozór) seemingly
częstotliw|-ość 8 frequency <częsty ~SFX:osc
dyplom 4 diploma, degree certificate
dostrzegać 6 to notice, to see <dostrzec =dostrzec
kropka 3 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
demonstr|-acja 1 demonstration, protest <demonstrować
architekt 39 architect
u-|spoko|-ić 150 to calm (down) <spokój =uspokajać #make||(verb)
anonim|-owy 0 anonymous <anonim ~ADJ:owy
koncern 4 large corporation, group
namiot 9 tent
wątroba 157 liver
horror 25 horror film, horror
traktat 9 treaty; treatise
giełda 27 stock exchange
Radom 250 Radom (a city in Poland)
po-|cał|-unek 21 kiss <pocałować ~NOM:ek
płat|-ek 29 petal, flake; (płatki) cereal <płat ~DIM:m
prze-|prosić 103 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|w-|sta|-n|-iec 590 insurgent, fighter in an uprising <powstanie ~SFX:agent
mord 24 murder
zapobiec 753 to prevent =zapobiegać
sur|-owiec 188 raw material <surowy ~SFX:nik
fotka 3 photo, snap <fotografia
o-|strzegać 6 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
nie-|z-|god|-ny 5 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
gałąź 437 branch, bough
od-|dech 534 breath, breathing <oddychać ~NOM:zero
plec|-ak 20 rucksack, backpack <plecy #|thing
komisarz 35 commissioner; police inspector
ciężar 25 weight, load, burden <ciężki
karmić 128 to feed; to breastfeed =nakarmić
porucznik 17 lieutenant
terytori|-alny 0 territorial <terytorium ~ADJ:ny
do-|cen|-ić 89 to appreciate, to value <cenić =doceniać #as far as
nie-|cały 99 less than, not quite (a whole) <cały ~ADJ:neg
dwanaście 286 twelve
ode-|zwać 535 (się) to speak up; to get in touch <zwać =odzywać #back
o-|minąć 122 to go round, to avoid; to miss, to skip <minąć =omijać #around
form|-alny 5 formal, official <forma ~ADJ:ny
sponsor 32 sponsor
testament 9 will (the document), testament
australij|-ski 12 Australian <Australia ~ADJ:ski
błoto 105 mud
za-|gini|-ony 101 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
małopols|-ki 12 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
po-|woł|-ywać 52 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
s-|chować 31 to hide, to put away <chować =chować ~ASP:pf
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
o-|garniać 14 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć ~ASP:ipf
prób|-ka 3 sample, specimen <próba ~DIM:fn
na-|past|-nik 17 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 108 parish priest
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 14 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
hodow|-la 1 breeding, rearing, growing <hodować #|(noun)
wy-|szuk|-iwać 92 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
Indiana 7 Indiana (a US state)
inwestować 11 to invest =zainwestować
sprzecz|-ny 5 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny
prze-|kształc|-ić 48 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
na-|pęd 24 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 5 dark, gloomy <mrok ~ADJ:ny
starczyć 104 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 15 journalism <dziennikarz ~SFX:stwo
ob-|liczyć 16 to calculate, work out <liczyć =obliczać #all around
cienki 400 thin, fine; weak
charytatywny 0 charity, charitable
mebel 147 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~ADJ:ny
małpa 7 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
zasnąć 757 to fall asleep =zasypiać
irytować 143 to irritate; (się) to get annoyed =zirytować
Hanna 7 a first name
automat|-yczny 0 automatic <automat ~ADJ:ny
wiel|-o-|let|-ni 80 long-standing, of many years <wiele ~CMP:compound #many||years|(adjective)
s-|po-|żyw|-czy 30 food, grocery <spożywać #|||(adjective)
podłoże 335 ground, base; substrate; underlying cause
ogóln|-o-|pol|-ski 12 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc
zagadka 3 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 92 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
komora 230 chamber
przy-|bywać 14 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 123 distant, remote
uraz 4 injury, trauma <urazić
sankcja 1 sanction, penalty
u-|pewn|-ić 328 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
trud 24 effort, toil, hardship
monitor 79 monitor, screen
bariera 23 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 23 a first name
karm|-a 7 animal feed, pet food; karma <karmić
wariant 9 variant, option
incydent 9 incident
oszukać 31 to cheat, to deceive, to trick =oszukiwać
olbrzym 64 giant
pod-|sumow|-ywać 571 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 5 diverse, varied <różny ~CMP:compound #different||kind
filozof 43 philosopher <filozofia
plastycz|-ny 5 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 2 reinforcement <wzmocnić ~NOM:vn
średn|-ica 26 diameter <średni #|thing
od-|różn|-ić 328 to distinguish, to tell apart <różnić =odróżniać #away
wrocław|-ski 12 of Wrocław <Wrocław ~ADJ:ski
kat 472 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
za-|braniać 14 to forbid, to ban <zabronić =zabronić ~ASP:ipf
Kolumbia 1 Colombia
inspektor 32 inspector
z-|łoż|-e 335 deposit (of ore, gas) <złożyć #together|lay
moderniz|-acja 1 modernisation <modernizować
ob-|ciążyć 16 to load, burden; to charge <ciążyć =obciążać #all over
po-|zew 591 lawsuit, writ <pozwać ~NOM:zero
dym 4 smoke
ciast|-ko 53 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 7 lamp, light
reżim 4 regime
wahać 14 (się) to hesitate; to vary, to fluctuate =zawahać
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
nasienie 520 seed; semen
zdradzić 44 to betray; to cheat on; to reveal =zdradzać
za-|strzel|-ić 38 to shoot dead <strzelić #to death
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 23 lodgings, quarters
otwór 71 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~ADJ:ny
rycerz 35 knight
ryzyk|-ować 98 to risk, to take a risk <ryzyko =zaryzykować
mechanik 17 mechanic <mechanika
pieprz 68 pepper (the spice)
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 25 measurement <mierzyć ~NOM:zero #done
półtora 592 one and a half <pół
demon 86 demon
prze-|mów|-ienie 2 speech <przemówić ~NOM:vn
Magdalena 7 a woman’s name
miss 289 beauty queen, Miss (as in Miss World)
klęska 19 defeat, disaster
klasyka 19 the classics
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
wół 722 ox
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 5 defensive, defence <obrona ~ADJ:ny
geograf|-iczny 0 geographical <geografia ~ADJ:ny
ruina 7 ruin
są-|sied|-ni 80 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 43 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 1 verification, check <weryfikować
nastroić 150 to tune; to put in a mood =nastrajać
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~ADJ:ny
pseudonim 4 pseudonym, pen name, alias
przystojny 5 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc
kąp|-iel 191 bath, bathing <kąpać #|(noun)
u-|zupełn|-ić 42 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
kryminalny 0 criminal; crime (novel, film)
duń|-ski 12 Danish <Dania ~ADJ:ski
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
form|-acja 1 formation; unit, group <formować
nie-|właściwy 33 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 12 Czech <Czechy ~ADJ:ski
akcept|-acja 1 acceptance, approval <akceptować
lalka 3 doll
po-|ruszyć 16 to move; to raise (a subject) <ruszyć =poruszać #done
korzyst|-ny 5 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
program|-ista 56 computer programmer, software developer <program
sił|-ownia 28 gym, weights room <siła ~SFX:place
kompozy|-cja 1 composition <komponować
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~ADJ:ny
bunt 9 rebellion, revolt, mutiny
ideał 36 ideal, perfect example
miód 55 honey; mead
klasyk 17 classic author; a classic (film, book)
pasmo 556 band, strand; (mountain) range; series
bab|-ka 3 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
u-|za-|sad|-n|-ienie 2 justification, grounds <uzasadnić ~NOM:vn
zwiedzać 6 to visit, to tour, to see the sights <zwiedzić =zwiedzić
reszt|-ka 3 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 12 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 78 apology, apologies <przeprosić #||(noun)
Krystyna 7 a woman’s name
świe|-cki 12 secular, lay <świat ~ADJ:ski
Sofia 1 Sofia (the capital of Bulgaria)
promień 94 ray, beam; radius
luka 19 gap
klawiat|-ura 23 keyboard <klawisz #|-ure
przerazić 91 to terrify, to horrify =przerażać
kubek 29 mug, cup
ranga 46 rank, status, importance
aleja 179 avenue, tree-lined path
tamt|-ejszy 100 local, of that place <tam #|of …
klasyfik|-acja 1 classification; ranking (in sport) <klasyfikować
artyst|-ka 3 artist, performer (a woman) <artysta ~SFX:fem
Władysław 43 a man’s name
ob-|rad|-y 78 debates, proceedings <radzić #about|advise
identyfik|-acja 1 identification <identyfikować
szal|-eć 302 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 7 icon
u-|zupełniać 6 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf
pod-|staw|-ówka 3 primary school <podstawowy #||thing
trzydzieści 278 thirty
o-|późn|-ienie 2 delay <opóźnić ~NOM:vn
wyznaw|-ca 37 believer, follower <wyznawać ~SFX:agent
szwedz|-ki 12 Swedish <Szwed ~ADJ:ski
dramat|-yczny 5 dramatic <dramat ~ADJ:ny
staż 68 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
spisek 21 conspiracy, plot
prze-|targ 13 tender (call for bids), auction <targ #(faded)
u-|trudniać 6 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf
strumień 94 stream
kapłan 64 priest
Afganistan 4 Afghanistan
okrutny 5 cruel
potomek 61 descendant
guma 7 rubber; chewing gum
z-|u-|ży|-ć 134 to use up, to consume; to wear out <użyć =zużywać #done
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
tolerować 11 to tolerate, to put up with
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
rzeźba 7 sculpture, carving
awaria 1 breakdown, failure, outage
wiary|god|-ny 5 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 182 love affair; romance (novel)
etyka 19 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 7 visa
wóz 205 cart, wagon; car
baz|-ować 34 to be based (on: na), to rely (on: na) <baza
refleksja 1 reflection, thought
politechnika 19 technical university
u-|śmiechać 14 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 27 lift (in a building)
towarzy|-ski 12 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
analiz|-ować 11 to analyse <analiza =przeanalizować
zbędny 5 unnecessary, superfluous
klasztor 25 monastery, convent
wkurzać 14 to annoy, to wind up (informal) <wkurzyć =wkurzyć
tyć 691 to put on weight =przytyć
Wielkopolska 19 Greater Poland (the region around Poznań)
cioc|-ia 161 aunt, auntie <ciotka #|(noun)
po-|święcać 6 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf
efektyw|-ny 5 effective, efficient <efekt ~ADJ:ny
reportaż 68 feature, report, documentary
sonda 27 probe; quick opinion poll
bandyta 116 bandit, thug
kłót|-nia 28 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 355 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 3 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 53 desk <biuro ~DIM:fn
chata 18 cottage, hut; (slang) home
kontrowersja 1 controversy
podziękowa|-nie 2 thanks <podziękować ~NOM:vn
krw|-awy 33 bloody <krew
trup 86 corpse, dead body
ciuch 186 (informal) garment; (plural) clothes
za-|sila|-nie 2 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 12 Latin <łacina ~ADJ:ski
kretyn 64 idiot, moron (an insult)
wy-|różn|-ienie 2 distinction, award <wyróżnić ~NOM:vn
poduszka 3 pillow, cushion
pęknąć 248 to burst, to crack, to split =pękać
specjal|-izować 349 (się) to specialise (in: w) <specjalny =wyspecjalizować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 209 requirement <wymagać
dysponować 11 to have at one’s disposal
frekwencja 1 attendance, turnout
za-|instalować 10 to install <instalować =instalować ~ASP:pf
rodzimy 0 native, home-grown, domestic
zgon 4 death (official)
wy-|kląć 360 to curse, to disown <kląć =wyklinać #out
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
notować 11 to note down, take notes; to record =zanotować
wy-|ruszyć 81 to set off, to set out <ruszyć =wyruszać #out
mikrofon 4 microphone
trenować 11 to train, to practise; to coach =wytrenować
dyplomat|-yczny 0 diplomatic <dyplomacja ~ADJ:ny
pióro 201 feather; fountain pen
owca 550 sheep
lord 140 lord
wy-|chow|-ywać 52 to bring up, to raise <wychować =wychować ~ASP:ipf
nacjonal|-ista 56 nationalist <nacjonalizm
certyfikat 9 certificate
szkl|-an|-ka 3 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 21 duel; head-to-head contest <jeden #one by one||thing
przykry 329 unpleasant, upsetting, sad
zakaż|-enie 2 infection <zakazić ~NOM:vn
za-|miesza|-nie 2 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 146 love, romantic <miłość ~ADJ:ny
troll 683 troll
opiek|-ować 34 (się) to look after, to take care of <opieka =zaopiekować
Chile 57 Chile
wydobyć 149 to extract, to get out; to mine =wydobywać
tk|-anka 3 tissue (in the body) <tkać ~NOM:ek
strasz|-yć 73 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
inwazja 1 invasion
u-|jawniać 6 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf
Bułgaria 1 Bulgaria
mater|-ialny 0 material, financial <materia ~ADJ:ny
formularz 51 form (to fill in)
milcz|-enie 2 silence <milczeć ~NOM:vn
jaskinia 130 cave
obsesja 1 obsession
audycja 1 (radio) programme, broadcast
banan 127 banana
za-|grażać 14 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf
dąb 411 oak
od-|puścić 72 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
kore|-ański 12 Korean <Korea ~ADJ:ski
pod-|wyższ|-yć 573 to raise, to increase <wysoki =podwyższać ~VRB:ić #up
orkiestra 23 orchestra, band
śmiesz|-yć 676 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
psuć 190 to break, to spoil; (się) to break down =zepsuć
manga 46 manga (Japanese comics)
s-|komentować 10 to comment on <komentować =komentować ~ASP:pf
zegar 79 clock
o-|świat|-a 18 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 3 number one; the lowest school mark <jeden #|thing
wy-|rwać 102 to pull out, to tear out, to snatch <rwać =wyrywać #out
Chorwacja 1 Croatia
siat|-ka 3 net; carrier bag <sieć ~DIM:fn
za-|strzec 220 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
przy-|puszczać 125 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
żyw|-ić 128 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić ~VRB:ić
oszus|-two 15 fraud, deception, cheating <oszust ~SFX:stwo
cyrk 13 circus
rozsądek 21 common sense, reason
srebro 117 silver (the metal)
emitować 11 to emit; to broadcast; to issue (shares) =wyemitować
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 16 to win, to triumph, to defeat =zwyciężać
opad 24 rainfall, snowfall, precipitation <opadać
Alan 43 a man’s name
po-|żądać 47 to desire, to lust after, to covet <żądać #(faded)
ustrój 87 (political) system
ironia 1 irony
zagłada 27 annihilation, extermination; the Holocaust
bud|-ownictwo 15 construction (the industry), building <budować ~SFX:stwo
kanapa 7 sofa, couch
czwór|-ka 3 four, number four; group of four <cztery #|thing
ulot|-ka 3 leaflet, flyer <ulotny #|thing
Praga 46 Prague; also a district of Warsaw
zysk|-iwać 253 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
fascynować 143 to fascinate; (się) to be fascinated =zafascynować
do-|wiad|-ywać 193 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
litr 79 litre
mix 513 mix, mixture
po-|kry|-cie 22 cover, coating <pokryć ~NOM:vn
propagować 11 to promote, to spread, to popularise =rozpropagować
za-|potrzebowa|-nie 2 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 3 mixture, blend <mieszać ~NOM:ek
u-|względn|-ić 42 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
po-|rad|-nik 20 guide, handbook <porada ~SFX:nik
wanna 168 bath, bathtub
do-|rob|-ek 21 achievements, (life’s) work; possessions <dorobić ~NOM:ek
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 12 Asian <Azja ~ADJ:ski
mord|-ować 11 to murder <mord =zamordować
z-|łama|-nie 2 fracture, break <złamać ~NOM:vn
słodycz 77 sweetness; (in the plural) sweets <słodki
cywil 276 civilian
mundur 25 uniform (military, police)
kup|-no 15 purchase <kupić #|(noun)
ładować 11 to load; to charge (a battery) =naładować
podob|-ieństwo 15 similarity, resemblance <podobny ~SFX:stwo
prze-|myśl|-enie 2 reflection, thought <przemyśleć ~NOM:vn
Leszek 61 a man’s name
o-|skarżać 6 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf
administr|-ator 32 administrator, manager <administrować #|one who
płaszcz 51 coat, overcoat, cloak
prze-|sunąć 122 to move, to shift; to postpone <sunąć =przesuwać #across
ląd|-owa|-nie 2 landing <lądować ~NOM:vn
ran|-ek 29 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
powiesić 103 to hang, to hang up (a coat, a picture) =wieszać
średni|-o-|wiecz|-e 90 the Middle Ages <wiek ~CMP:compound #middle||age
dwoje 223 two (children, or a man and a woman)
Miami 57 Miami
stabilny 5 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~ADJ:ny
wzmianka 3 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
pakować 11 to pack, to wrap =spakować
u-|miark|-ować 10 to moderate (umiarkowany: moderate) <miara #into shape
psychiatr|-a 612 psychiatrist <psychiatria
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
węzeł 710 knot; junction
laureat 39 prizewinner, laureate
za-|o-|patrzyć 16 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
wykon|-awczy 30 executive <wykonać #|(adjective)
podlas|-ki 12 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 43 a man’s name
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
set 633 set (in tennis, volleyball)
kombin|-acja 1 combination <kombinować
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 1 resignation, dismissal (from office)
płyt|-ka 3 tile, small plate <płyta ~DIM:fn
łagodny 5 gentle, mild, soft
test|-ować 11 to test <test =przetestować
biedronka 3 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 15 management, leadership <kierownik ~SFX:stwo
rezerwa 7 reserve; reservation (coolness)
szaf|-ka 3 cupboard, cabinet, locker <szafa ~DIM:fn
głęb|-ia 28 depth, the deep <głęboki #|(noun)
liberał 167 liberal (a person)
ul|-iczny 0 street- <ulica ~ADJ:ny
miłosierdzie 59 mercy, compassion
ekonom|-ista 56 economist <ekonomia
u-|sił|-ować 34 to try, to attempt <siła #(faded)
z-|gubić 40 to lose; (się) to get lost <gubić =gubić #done
komunizm 4 communism
patrol 45 patrol
farma 7 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
olimpiada 27 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 239 helicopter <śmigło ~SFX:nik
cebula 1 onion
wściec 731 (się) to get furious =wściekać
za-|rządz|-ić 44 to order, to decree <rządzić =zarządzać #done
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
żołądek 29 stomach
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy
jądr|-owy 0 nuclear <jądro ~ADJ:owy
o-|znacz|-enie 2 marking, label <oznaczyć ~NOM:vn
kapelusz 51 hat (with a brim)
ode-|rwać 102 to tear off, to tear away <rwać =odrywać #off
na-|być 149 to acquire, purchase (formal) <być =nabywać #(faded)
egip|-ski 12 Egyptian <Egipt ~ADJ:ski
za-|plecz|-e 90 back room; facilities; backing, support <plecy #behind
gleba 7 soil
trzydziest|-y 70 thirtieth <trzydzieści
kurier 32 courier
ob-|raż|-enie 2 injury <obrazić ~NOM:vn
obc|-o-|kraj|-owiec 112 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 1 use, operation (of machines); exploitation <eksploatować
patriot|-yzm 4 patriotism <patriota
Watykan 4 the Vatican
pasta 202 paste (as in toothpaste), spread; polish
bielizna 138 underwear; (bed) linen
kura 23 hen
gwiazd|-ka 3 little star, asterisk; Christmas <gwiazda ~DIM:fn
wy-|słuchać 31 to listen to, to hear out <słuchać =wysłuchiwać #to the end
bydło 109 cattle; (insulting) rabble
od-|mow|-a 69 refusal <odmówić ~NOM:zero
z-|jednocz|-enie 2 unification <zjednoczyć ~NOM:vn
kilogram 58 kilogram <gram
błogosławić 128 to bless =pobłogosławić
osłon|-a 7 cover, shield, protection <osłonić
niedziel|-ny 5 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
ob-|jawić 40 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
fantazja 1 fantasy, imagination; flair
opera 23 opera; opera house
chrzest 392 baptism, christening <chrzcić
cudzy 30 someone else’s, other people’s
taktyka 19 tactics
anim|-acja 1 animation <animować
druk 13 print, printing; printed form
ryć 259 to dig, to root; to carve
kabel 147 cable
ambicja 1 ambition
druk|-ować 11 to print <druk =wydrukować
nie-|szczęście 22 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 69 buildings, development; built-in units <zabudować #||(noun)
prognoza 7 forecast, prediction
konsola 1 games console; control panel
Gruzja 1 Georgia (the country)
od-|po-|czyn|-ek 21 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 57 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
manifest|-acja 1 demonstration, rally <manifestować
po-|dwór|-ko 53 yard, courtyard <podwórze ~DIM:fn
tort 682 layer cake, birthday cake
naz|-ista 56 Nazi <nazizm
od-|dział|-ywać 174 to affect, to have an effect (on: na) <działać =oddziałać ~ASP:ipf #(faded)
szczepić 666 to vaccinate; to graft (a plant) =zaszczepić
mięs|-ny 146 meat, made of meat <mięso ~ADJ:ny
twór|-czy 30 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
konsult|-acja 1 consultation <konsultować
męczen|-nik 17 martyr <męczyć ~SFX:nik
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to
siat|-k|-ówka 3 volleyball; retina <siatka #||thing
u-|ży|-tk|-ować 11 to use, to make use of <użytek
dyktat|-ura 23 dictatorship <dyktator #|-ure
gwałt|-owny 5 violent, sudden, abrupt <gwałt ~ADJ:ny
za-|chorować 66 to fall ill (with: na) <chorować =chorować #starting
absurd 24 absurdity, nonsense
z-|gwałcić 48 to rape <gwałcić =gwałcić ~ASP:pf
u-|świadom|-ić 40 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dojrza|-ły 99 mature; ripe <dojrzeć #|…-ed
prawidłowy 33 correct, proper
obserw|-ator 32 observer <obserwować #|one who
Wenezuela 1 Venezuela
beka 19 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 54 fat, grease <tłusty
u-|względniać 6 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf
pułapka 3 trap, snare
wyzwol|-enie 2 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 111 to owe (something to someone) <wdzięczny #(faded)||(verb)
patriota 116 patriot
po-|zdrow|-ienie 2 greeting, regards <pozdrowić ~NOM:vn
przy-|spieszyć 16 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
żaba 7 frog
narc|-iar|-ski 12 ski, skiing <narciarz ~ADJ:ski
kawał 36 large piece; joke
Emma 7 a woman’s name
rajd 24 rally; group hike, trek; raid
po-|wiad|-om|-ienie 2 notification <powiadomić ~NOM:vn
kier|-ownica 26 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
cesarz 35 emperor
komend|-ant 39 commander, chief (of police) <komenda #|one who
disco 57 disco (the music)
zoo 57 zoo
szacować 11 to estimate, to value =oszacować
osiedlać 14 (się) to settle <osiedlić =osiedlić
nasiono 15 seed
holender|-ski 12 Dutch <Holender ~ADJ:ski
generować 11 to generate, to produce =wygenerować
do-|wódz|-two 15 command; headquarters <dowódca ~SFX:stwo
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
okol|-iczny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 1 captivity <wola ~ADJ:neg
dyspozy|-cja 1 disposal (as in at your disposal); order <dysponować
nerka 3 kidney; bumbag
zalecić 48 to recommend, to advise =zalecać
automat 9 vending machine, automatic machine
taksówka 3 taxi
kora 23 bark (of a tree); cortex
członkow|-ski 12 member (as in member state) <członek ~ADJ:ski
mont|-aż 68 assembly, fitting; (film) editing <montować #|-age
świec|-a 26 candle <świecić
kres 4 end, limit
Palestyna 7 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 688 Turk <Turcja
piosen|-k|-ar|-ka 3 singer (a woman) <piosenkarz ~SFX:fem
satelita 116 satellite
motocykl 115 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~ADJ:ny
wydoby|-cie 22 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 775 iron <żelazo ~ADJ:ny
debiut 9 debut
eksport 9 export, exports
android 367 android (robot); Android (phone system)
Helena 7 a woman’s name
przy-|rod|-niczy 30 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 58 spine, backbone <słup ~CMP:compound #ring
sympatia 1 liking, fondness; sweetheart
motor 25 motorbike; motor, engine
czoł|-ówka 3 the leaders, top group; opening credits <czołowy #|thing
produkc|-yjny 0 production, manufacturing <produkcja ~ADJ:ny
charakteryst|-yka 19 description, profile <charakter #|-ics
luz 4 slack, play; relaxed manner
Julian 43 a man’s name
wy-|skoczyć 81 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
powódź 238 flood
za-|przeczać 14 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 51 plate
kropla 1 drop (of liquid)
Bielsko 50 Bielsko (now part of Bielsko-Biała)
od-|woł|-ywać 52 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
awans|-ować 11 to be promoted; to promote <awans
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 5 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~ADJ:ny
skrzynia 130 chest, crate; gearbox
Peru 57 Peru
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
mysz 271 mouse
Budapeszt 9 Budapest
wy-|świetlać 6 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
czc|-ić 407 to honour, to celebrate <cześć =uczcić #|(verb)
garść 8 handful; cupped hand
po-|traw|-a 7 dish (food) <trawić #(faded)|digest
naiwny 5 naive
fundament 9 foundation (of a building), basis
dziesiąt|-y 60 tenth <dziesięć
pech 285 bad luck
klan 4 clan
od-|rzuc|-enie 2 rejection <odrzucić ~NOM:vn
specjaln|-ość 8 speciality, specialism <specjalny ~SFX:osc
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
u-|tracić 48 to lose <tracić =tracić #away
s-|kojarzyć 16 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
garaż 68 garage
wódz 721 chief, leader, commander
merytoryczny 0 substantive, concerning the content
poznań|-ski 12 of Poznań <Poznań ~ADJ:ski
po-|zyskać 31 to win over, to gain, to obtain <zyskać =pozyskiwać #done
postulat 9 demand, proposal
walizka 3 suitcase
ster|-owa|-nie 2 control <sterować ~NOM:vn
dowcip 4 joke; wit
stereotyp 4 stereotype
nie-|zależ|-n|-ość 8 independence <niezależny ~SFX:osc
budow|-la 1 building, structure <budować #|(noun)
sąd|-ownictwo 15 judiciary, the courts <sądowy ~SFX:stwo
tutej|-szy 100 local, from here <tutaj #|of …
do-|puszczać 6 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
nakład 24 print run; (plural) expenditure <nakładać
internauta 116 internet user <internet
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
partner|-ski 12 partner, partnership; twin (town) <partner ~ADJ:ski
ratusz 51 town hall
Zakopane 751 Zakopane (a town in the Tatras)
za-|chwycić 48 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
za-|bawić 135 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
choler|-ny 5 damn, bloody <cholera ~ADJ:ny
trumna 168 coffin
chór 25 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
Szymon 43 a man’s name
żegnać 6 to say goodbye (to), to see off =pożegnać
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 18 a woman’s name
audio 181 audio
fantasy 289 fantasy (as a genre)
beton 4 concrete
o-|słab|-ić 40 to weaken <słaby =osłabiać ~VRB:ić #make
trój|kąt 171 triangle <kąt ~CMP:compound #three
s-|twarzać 6 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
sanktuarium 49 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 334 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 113 to rest, to lie <spocząć =spocząć ~ASP:ipf
ujrzeć 698 to see, to catch sight of
o-|bronić 89 to defend <bronić =bronić ~ASP:pf
skoczyć 81 to jump, to leap; to pop out (to a shop) =skakać
słoń 303 elephant
gór|-nicz|-y 30 mining-, miners’ <górnik
reputacja 1 reputation
śn|-ić 232 to dream; (się) to appear in a dream <sen =przyśnić #|(verb)
do-|finans|-ować 10 to subsidise <finansować #extra
czar|-ownic|-a 26 witch <czarownik
prowok|-acja 1 provocation; set-up, sting <prowokować
realia 317 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 24 homage, tribute
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 2 setting <ustawić ~NOM:vn
market 9 supermarket, large store
wy-|kończ|-yć 16 to finish off; to wear out <kończyć =wykańczać #to the end
u-|czc|-ić 325 to honour, to celebrate <czcić =czcić ~ASP:pf
ilustr|-acja 1 illustration <ilustrować
ws-|pomagać 6 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
smartfon 137 smartphone
do-|nies|-ienie 2 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
inżynier|-ia 1 engineering <inżynier #|(noun)
innowacja 1 innovation
s-|króc|-ić 48 to shorten, to cut short <krótki =skracać ~VRB:ić #make
nudz|-ić 323 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 26 rainbow
brygada 27 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
na-|kręcić 48 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
energet|-yka 19 power industry, energy sector <energia #|-ics
ląd 24 land (not sea)
prześladowa|-nie 2 persecution <prześladować ~NOM:vn
pilny 5 urgent; diligent, hard-working
po-|minąć 122 to leave out, to omit, to pass over <minąć =pomijać #over
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
choinka 3 Christmas tree
nominować 62 to nominate
szczur 162 rat
na-|woł|-ywać 174 to call (for: do), urge <wołać ~ASP:ipf #onto
przy-|pomn|-ienie 2 reminder <przypomnieć ~NOM:vn
hipokryzja 1 hypocrisy
po-|witać 31 to welcome, to greet <witać =witać ~ASP:pf
współ-|czu|-cie 22 compassion, sympathy <współczuć ~NOM:vn
imponować 143 to impress =zaimponować
u-|przedz|-ić 44 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
informatyk 17 IT specialist, computer scientist <informatyka
rozległy 123 extensive, vast, wide-ranging
Auschwitz 211 Auschwitz (the Nazi German camp)
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
wzorz|-ec 316 model, pattern, standard <wzór
opol|-ski 12 of Opole (a city and province) <Opole ~ADJ:ski
ogórek 120 cucumber, gherkin
za-|przeczyć 16 to deny; to contradict <przeczyć =zaprzeczać
za-|wał 36 heart attack <zawalić ~NOM:zero
po-|sł|-anka 3 member of parliament (a woman) <poseł ~SFX:fem
rezyden|-cja 1 residence, mansion <rezydować
kijow|-ski 12 of Kyiv <Kijów ~ADJ:ski
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
wagon 4 (railway) carriage, wagon
po-|gonić 576 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 9 district
zderzyć 81 (się) to collide, to crash (with: z) =zderzać
karet|-ka 3 ambulance <kareta ~DIM:fn
terror 25 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
recepta 18 prescription; recipe (for success)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
o-|grodzić 44 to fence, to fence in <grodzić =ogradzać
wy-|świetl|-ić 330 to display, to show, to project <światło =wyświetlać #out||(verb)
syn|-ek 61 little son, sonny <syn ~DIM:m
detektyw 64 detective
zakon 4 religious order
rasistow|-ski 12 racist <rasista ~ADJ:ski
wy-|start|-ować 66 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 20 Płock (a city in Poland)
semestr 25 semester, term
nazistow|-ski 12 Nazi <nazista ~ADJ:ski
pomidor 229 tomato
z-|martwić 40 to worry, to upset <martwić =martwić ~ASP:pf
pisowski 12 of PiS (the Law and Justice party)
o-|grzewać 6 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
trzęs|-ienie 2 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 2 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 23 hairstyle, haircut
projekt|-ant 39 designer <projektować #|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 6 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
oszczędzać 6 to save, to economise; to spare <oszczędzić =oszczędzić
urzęd|-owy 0 official <urząd ~ADJ:owy
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
makaron 4 pasta
now|-o-|twór 71 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 2 concentration (of a substance)
satysfakcja 1 satisfaction
o-|chron|-iarz 35 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 81 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 145 grandson, grandchild
przy-|czyniać 14 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf
militarny 0 military
posterunek 21 police station; post (of a guard)
ambit|-ny 5 ambitious <ambicja ~ADJ:ny
angażować 11 to engage, to hire; (się) to get involved =zaangażować
kontuzja 1 injury (in sport)
u-|zysk|-iwać 92 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
sylwetka 3 figure, silhouette; profile
absurd|-alny 5 absurd, ridiculous <absurd ~ADJ:ny
rościć 622 to claim, to lay claim (to: do)
petycja 1 petition
szan|-owny 5 respected; Dear (in formal letters) <szanować ~ADJ:ny
parametr 25 parameter
swobod|-ny 5 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
rewoluc|-yjny 0 revolutionary <rewolucja ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 3 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 1 bacterium, (plural) bacteria
wkurzyć 16 to annoy, to wind up (informal) =wkurzać
roz-|walić 38 to wreck, to smash, to knock down <walić =rozwalać #apart
prze-|bud|-owa 69 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 165 Gliwice (a city)
Petersburg 20 St Petersburg
zgadnąć 346 to guess =zgadywać
blizna 138 scar
do-|finans|-owa|-nie 2 subsidy, funding <dofinansować ~NOM:vn
biografia 1 biography
w-|droż|-yć 16 to implement, to put into practice <droga =wdrażać #in||(verb)
transform|-acja 1 transformation <transformować
saudyjski 12 Saudi, Saudi Arabian
feminist|-ka 3 feminist (a woman) <feminista ~SFX:fem
materia 1 matter, substance
nad-|u-|ży|-ć 173 to abuse, misuse <użyć =nadużywać #too much
emeryt|-alny 0 retirement-, pension- <emerytura ~ADJ:ny
po-|sunąć 122 to move, to push along; (się) to advance <sunąć =posuwać #along
algorytm 4 algorithm
reporter 32 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
molestować 163 to harass, molest
za-|chęc|-ić 48 to encourage <chęć =zachęcać #starting||(verb)
rat|-unek 21 rescue, help <ratować ~NOM:ek
sarkazm 4 sarcasm
s-|późn|-ić 42 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
obszerny 5 extensive, spacious
w-|ciel|-ić 38 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
Arabia 1 Arabia
urok 13 charm; spell
czuwać 14 to keep watch (over: nad), to stay awake
o-|świetl|-ić 330 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
z-|denerwować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
gęba 439 (informal) mouth, mug
ciotka 3 aunt
jedn|-o-|lit|-y 60 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 5 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny
żelazo 15 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 23 digit, figure
Islandia 1 Iceland
teoret|-yczny 0 theoretical <teoria ~ADJ:ny
horyzont 9 horizon
czaszka 3 skull
Alicja 1 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
s-|chronić 255 (się) to take shelter, to take refuge <chronić =chronić #done
za-|skak|-ujący 30 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 79 helicopter
dekor|-acja 1 decoration; (stage) scenery <dekorować
tłusty 83 fatty, greasy, fat
nad-|u-|ży|-cie 22 abuse <nadużyć ~NOM:vn
za-|prze-|sta|-ć 359 to stop, to cease <przestać =zaprzestawać #done
futbol 45 football
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 82 pretext, excuse
weteran 64 veteran
narzeczony 101 fiancé; (narzeczona) fiancée
ciast|-eczko 53 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
brąz 4 brown (the colour); bronze
seks|-owny 5 sexy <seks ~ADJ:ny
jawić 462 (się) to appear (as)
perfumy 78 perfume
policzek 579 cheek; slap in the face
melodia 1 melody, tune
prostytutka 3 prostitute
rezygnować 34 to give up, to resign (from: z) =zrezygnować
bra|-ctwo 15 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 19 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 23 candidacy, nomination <kandydat #|-ure
bud|-ka 3 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 1 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~ADJ:ny
Elżbieta 18 a woman’s name
pedofil 276 paedophile
balkon 4 balcony
wz-|mac|-n|-iać 6 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
król|-ik 74 rabbit <król #|thing
organ|-iczny 0 organic <organ ~ADJ:ny
moskiew|-ski 12 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 151 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 281 grain, seed, bean
święc|-ić 144 to bless; to celebrate <święty =poświęcić ~VRB:ić
Patryk 145 a man’s name
maraton 4 marathon
po-|cieszyć 16 to comfort, to console, to cheer up <cieszyć =pocieszać #done
Nina 7 a woman’s name
epidemia 1 epidemic
pająk 74 spider
duet 9 duet, duo
wizualny 0 visual
korpus 4 trunk (of the body); corps; corpus
grzywna 168 fine (penalty)
Hollywood 211 Hollywood
do-|kończ|-yć 16 to finish, to complete <kończyć =dokańczać #to the end
wy-|walić 38 to chuck out; to sack; (się) to fall over <walić =wywalać #out
zalec|-enie 2 recommendation <zalecić ~NOM:vn
upał 36 heat, hot weather
wy-|pracować 10 to work out, to develop <pracować =wypracowywać #out
zarazić 91 to infect; (się) to catch (an illness) =zarażać
grypa 7 flu, influenza
luź|-ny 5 loose; relaxed, casual <luz ~ADJ:ny
tortura 23 torture
koment|-ator 32 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 30 legal, law (studies, firm) <prawnik
o-|płacić 48 to pay, to pay for; (się) to pay off <płacić =opłacać #done
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
deleg|-acja 1 delegation; business trip <delegować
Agata 18 a woman’s name
adapt|-acja 1 adaptation; conversion (of a building) <adaptować
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
definiować 11 to define =zdefiniować
za-|mieszczać 47 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
ołtarz 51 altar
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 35 volunteer
pis|-ar|-ka 3 writer (a woman) <pisarz ~SFX:fem
wy-|musić 103 to force, to extort <musieć =wymuszać #out
wy-|obraż|-enie 2 idea, notion <wyobrazić ~NOM:vn
suknia 28 gown, (long) dress
sieci|-owy 0 network, online <sieć ~ADJ:owy
s-|formułować 10 to formulate, to word <formułować =formułować ~ASP:pf
czar 25 charm, spell; (plural) magic
plastik 13 plastic
racjonalny 5 rational, reasonable
mgła 216 fog, mist
rad|-os|-ny 106 joyful, cheerful, happy <radość ~ADJ:ny
oszust 548 cheat, fraudster, con man
bluza 7 sweatshirt, hoodie
na-|ruszać 6 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf
o-|burz|-enie 2 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 2 claim <rościć ~NOM:vn
na-|głów|-ek 29 headline, heading <głowa #on||thing
pysk 20 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 20 coefficient, factor, rate <czynnik
owad 549 insect
chirurg 388 surgeon
pięćdziesiąt 164 fifty
rondo 258 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy
kabina 7 cabin, cubicle, booth
dzielny 5 brave, courageous
zdradzać 6 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksploz|-ja 1 explosion <eksplodować #|(noun)
szok|-ować 34 to shock <szok =zaszokować
błogosław|-ieństwo 15 blessing <błogosławić ~SFX:stwo
prze-|twarzać 6 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
rytuał 36 ritual
u-|trudn|-ić 42 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
cegła 216 brick
o-|czyszczać 6 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf
mod|-ny 5 fashionable, trendy <moda ~ADJ:ny
kocioł 478 boiler, cauldron
opozyc|-yjny 0 opposition (party, politician) <opozycja ~ADJ:ny
śledź 237 herring
deklarować 11 to declare, to pledge =zadeklarować
u-|sprawiedliw|-ić 40 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 20 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 171 sledgehammer
uroczysty 83 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 1 migration <migrować
mini|-ony 101 past, last, bygone <minąć ~PART:ny
dziewica 26 virgin
wy-|twór|-nia 28 factory; film studio, record label <wytworzyć ~SFX:place
przy-|wieźć 244 to bring (by car, train, plane) <wieźć =przywozić #arriving
wy-|kluczać 6 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf
instruk|-tor 32 instructor <instruować #|one who
rebeli|-ant 39 rebel, insurgent <rebelia #|one who
kibel 147 toilet, bog (informal)
pan|-owa|-nie 2 reign, rule <panować ~NOM:vn
doln|-o-|ślą|-ski 12 Lower Silesian <śląski ~CMP:compound #lower||Silesia
bonus 380 bonus
mnich 217 monk
komuna 7 communist regime (informal); commune
na-|pędzać 6 to drive, power, propel <napędzić =napędzić ~ASP:ipf
z-|ran|-ić 89 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
ob-|ciąż|-enie 2 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
plama 7 stain, spot
Tarnów 198 Tarnów (a city)
gołąb 446 pigeon, dove
benzyna 7 petrol
komar 162 mosquito
brzm|-ienie 2 sound, tone; wording <brzmieć ~NOM:vn
na-|lot 9 air raid, (police) raid; coating <lot
korekta 18 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
za-|jś|-cie 22 incident <zajść ~NOM:vn
wy-|rosnąć 740 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
zalecać 6 to recommend, to advise <zalecić =zalecić
pokon|-ywać 52 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
dozwolić 283 to allow, to permit (mostly: dozwolony) =dozwalać
igła 216 needle
Pakistan 4 Pakistan
dąż|-enie 2 striving, pursuit <dążyć ~NOM:vn
zjadać 6 to eat, to eat up <zjeść =zjeść
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
elektronika 19 electronics
rob|-ot|-nicz|-y 30 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 54 rent
do-|gadać 31 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 64 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 9 ceiling
obojętny 5 indifferent; neutral
witamina 7 vitamin
s-|przeciwiać 14 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf
roz-|bud|-owa 69 extension, expansion, development <rozbudować #||(noun)
bestia 1 beast, monster
szerz|-yć 73 to spread, to propagate <szeroki ~VRB:ić
o-|mijać 6 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
rozmaity 124 various, all sorts of
dam|-ski 12 women’s, ladies’ <dama ~ADJ:ski
frytka 3 chip, French fry
ras|-owy 33 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 2 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
amator 32 amateur; lover, fan (of something)
frajer 32 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 370 a woman’s name (short for Joanna)
represja 1 repression, reprisal
kul|-ka 3 small ball, bullet <kula ~DIM:fn
u-|chwalić 38 to pass, to adopt (a law) <chwalić =uchwalać #settled
detal 45 detail; retail
balon 184 balloon, hot-air balloon
marihuana 7 marijuana, cannabis
mie|-nie 2 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 6 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
na-|ślad|-ować 11 to imitate, copy <ślad #onto
ob-|licz|-enie 2 calculation <obliczyć ~NOM:vn
Floryda 27 Florida
wy-|nalaz|-ek 21 invention <wynaleźć ~NOM:ek
Dariusz 67 a man’s name
nacjonalizm 4 nationalism
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
u-|ży|-tk|-owa|-nie 2 use, usage <użytkować ~NOM:vn
bałagan 4 mess, disorder
Tajlandia 1 Thailand
rejestr|-ować 11 to register, to record <rejestr =zarejestrować
blady 375 pale
szum 4 noise, hum; hype
bańka 372 bubble; (informal) a million
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
nie-|sprawiedliwy 33 unfair, unjust <sprawiedliwy ~ADJ:neg
ob-|winiać 6 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf
inter-|akcj|-a 1 interaction <akcja #between
len|-iwy 33 lazy <leń #|(adjective)
po-|liczyć 16 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 49 podium, platform
granat 9 grenade; navy blue; pomegranate
kwestion|-ować 11 to question, challenge <kwestia =zakwestionować
dyplomacja 1 diplomacy
rejon|-owy 0 district, local <rejon ~ADJ:owy
po-|siad|-acz 35 owner, holder <posiadać ~SFX:agent
po-|służ|-yć 81 to serve (as: jako); (się) to use <służyć =posługiwać
emeryt 39 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
przy-|bliż|-yć 16 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
Diana 7 a woman’s name
Teresa 7 a woman’s name
wice-|minister 210 deputy minister <minister #deputy
arka 3 ark (as in Noah’s ark)
argentyń|-ski 12 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 77 clothing (formal) <dziać #around|dress|folk
za-|kłócić 48 to disturb, to disrupt <kłócić =zakłócać #done
pącz|-ek 120 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
święt|-o-|krzy|-ski 12 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
szał 36 frenzy, rage, craze
dentysta 56 dentist
tenis 127 tennis
narząd 24 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~ADJ:ny
frakcja 1 faction, group (within a party)
dziewiąt|-y 60 ninth <dziewięć
przysługiwać 611 to be due (to), to be someone’s right
o-|grodz|-enie 2 fence <ogrodzić ~NOM:vn
durny 5 (informal) stupid, dumb
sałat|-ka 3 salad <sałata ~DIM:fn
bluz|-ka 3 blouse, top <bluza ~DIM:fn
ewaku|-acja 1 evacuation <ewakuować
po-|zysk|-iwać 92 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
elektorat 9 electorate, voters
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
orzech 306 nut
kompromis 4 compromise
ser|-yjny 0 serial; mass-produced <seria ~ADJ:ny
biznesmen 64 businessman <biznes
s-|chron|-ienie 2 shelter, refuge <schronić ~NOM:vn
resort 9 ministry, government department
z-|nudz|-ić 44 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 7 diagnosis
ucz|-en|-nica 26 pupil, student (a girl) <uczeń #||thing
ogród|-ek 29 small garden; beer garden <ogród ~DIM:m
Wiedeń 715 Vienna
kaplica 26 chapel
ze-|jś|-cie 22 descent, way down <zejść ~NOM:vn
dzwon|-ek 29 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
w-|puścić 72 to let in, to admit <puścić =wpuszczać #in
czepiać 41 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 33 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 2 farewell <pożegnać ~NOM:vn
partner|-ka 3 partner (a woman) <partner ~SFX:fem
wz-|budzić 44 to arouse, to inspire, to cause <budzić =wzbudzać #up
Sydney 57 Sydney
gęsty 83 dense, thick (of soup, fog or hair)
pompa 7 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc
po-|siadł|-ość 8 estate, property <posiadać ~SFX:osc
z-|definiować 10 to define <definiować =definiować ~ASP:pf
autonom|-iczny 0 autonomous <autonomia ~ADJ:ny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
wigilia 1 Christmas Eve; eve (of)
baran 86 ram; (informal) idiot
roz-|liczyć 16 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
potępić 40 to condemn =potępiać
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy
kark 13 back of the neck, nape
wy-|przedz|-ić 44 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
prze-|rywać 6 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
legend|-arny 0 legendary <legenda ~ADJ:ny
syryj|-ski 12 Syrian <Syria ~ADJ:ski
prorok 17 prophet
emigr|-ant 39 emigrant <emigrować #|one who
demokrat|-a 116 democrat <demokracja
z-|walniać 6 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
prze-|mieszczać 6 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf
modyfik|-acja 1 modification <modyfikować
gonić 156 to chase, to run after =pogonić
orbita 18 orbit
siać 635 to sow, to spread =posiać
Mazury 78 Masuria (the lake region)
miedź 234 copper
browar 384 brewery; (slang) beer
skraj 54 edge, brink, verge
katar 25 runny nose, head cold
komisariat 9 police station <komisarz
wy-|lecz|-yć 16 to cure, to heal <leczyć =leczyć ~ASP:pf
reduk|-cja 1 reduction, cut <redukować
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
Krym 4 Crimea
za-|miesz|-ki 169 riots <zamieszać #all over|mix
po-|zwać 102 to sue, to take to court <zwać =pozywać #done
drink 74 (alcoholic) drink, cocktail
smog 13 smog
szmata 18 rag, cloth
po-|całować 66 to kiss <całować =całować ~ASP:pf
cząst|-ka 3 particle, small part <część ~DIM:fn
saga 46 saga
s-|po-|żywać 6 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
garnitur 25 suit (for a man)
zazdrość 8 envy, jealousy
kiełbasa 7 sausage
płód 55 foetus
preferen|-cja 1 preference <preferować
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 3 emptiness, void <pusty #|thing
rektor 32 rector, vice-chancellor (of a university)
kasyno 15 casino
pretensja 1 grievance, resentment; claim
bilans 182 balance, balance sheet; overall result
jelito 105 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~ADJ:ny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
s-|palać 6 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf
zazdros|-ny 106 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 86 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 65 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny
małżonek 61 husband, spouse (formal)
Maroko 50 Morocco
wy-|marzyć 356 to dream of, to dream up <marzyć #out
win|-ić 358 to blame <wina #|(verb)
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 1 inflation
epizod 24 episode, incident; bit part
Igor 114 a man’s name
proporcja 1 proportion, ratio
infekcja 1 infection
fortuna 7 fortune
szef|-owa 177 boss (a woman) <szef ~SFX:fem
grzeczny 5 polite, well-behaved
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
za-|dłuż|-yć 16 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Georgia 1 Georgia (the US state)
wy-|głos|-ić 103 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
hamul|-ec 298 brake <hamować
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
naklej|-ka 3 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
zasłon|-a 7 curtain, screen, cover <zasłonić
pył 36 dust, powder
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
małżeń|-ski 12 marital, marriage <małżeństwo ~ADJ:ski
guzik 20 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 20 sensor, detector <czuć ~SFX:nik
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać #put on|tax
żon|-aty 60 married (of a man) <żona ~ADJ:aty
przysięg|-a 344 oath <przysięgać
pokrój 336 kind, sort, ilk (of person)
bagno 183 swamp, marsh; mess
socjalizm 4 socialism
po-|dar|-ować 10 to give (as a present) <darować =darować ~ASP:pf
rdzeń 94 core; (spinal) cord; root (of a word)
s-|po-|żyć 134 to consume, to eat (formal) <żyć =spożywać #done|(faded)
rejs 4 cruise, voyage; (scheduled) flight
tępy 33 blunt; dull; dim, stupid
manewr 25 manoeuvre
pirat 39 pirate
wice-|prezes 64 vice-president, deputy chairman <prezes #deputy
osob|-nik 17 individual, specimen <osobny ~SFX:nik
wierzch 65 top, upper side
klauzula 1 clause (in a contract)
lipa 7 lime tree; (slang) fake, dud
retoryka 19 rhetoric
po-|gotowi|-e 59 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 7 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 2 influence, interaction <oddziaływać ~NOM:vn
grill 450 barbecue, grill
zderz|-enie 2 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 2 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 28 cooperative, housing cooperative
od-|palić 38 to start (an engine); to fire, to launch <palić =odpalać #off
sługa 643 servant
zgad|-ywać 193 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 7 curse <kląć #|(noun)
zapobiega|-nie 2 prevention <zapobiegać ~NOM:vn
lokat|-a 18 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 15 painting (the art) <malarz ~SFX:stwo
czterdzieści 278 forty
piosen|-k|-arz 35 singer <piosenka ~SFX:arz
domin|-acja 1 domination, dominance <dominować
Walia 1 Wales
rynk|-owy 0 market <rynek ~ADJ:owy
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
konfront|-acja 1 confrontation <konfrontować
ekstremalny 0 extreme
efektyw|-n|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
manipulować 11 to manipulate =zmanipulować
procesor 79 processor (in a computer)
niniejszy 100 this, the present (in documents)
od-|zywać 41 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
obiektywny 5 objective
za-|walić 38 to mess up, to fail; (się) to collapse <walić =zawalać #over
przy-|rost 82 increase, growth <przyrosnąć ~NOM:zero
moduł 36 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 9 cabaret, comedy show
beczka 3 barrel, cask
po-|kochać 31 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 1 isolation; insulation <izolować
nagrodz|-ić 44 to reward, give a prize to <nagroda =nagradzać #|(verb)
satelit|-arny 0 satellite <satelita ~ADJ:ny
szczep|-ienie 2 vaccination <szczepić ~NOM:vn
kanadyj|-ski 12 Canadian <Kanada ~ADJ:ski
z-|równoważyć 16 to balance, to offset <równoważyć =równoważyć ~ASP:pf
fort 9 fort
deficyt 9 deficit, shortage
nie-|przy-|jem|-ny 5 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
zaszczyt 9 honour, privilege
strzec 658 to guard, to protect; (się) to beware (of)
za-|rządz|-enie 2 order, ordinance <zarządzić ~NOM:vn
Indonezja 1 Indonesia
jazz 4 jazz
pożyczyć 16 to lend; to borrow (from: od) =pożyczać
ekologia 1 ecology, environmentalism
ob-|niżać 6 to lower, reduce <obniżyć =obniżyć ~ASP:ipf
po-|przed|-nik 17 predecessor <poprzedni ~SFX:nik
koza 215 goat
z-|mieścić 340 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 117 nucleus, core; testicle
jeleń 303 stag, red deer; (informal) sucker
u-|przedz|-enie 2 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 22 consumption <spożyć ~NOM:vn
przeciw-|działać 14 to counteract, to prevent <działać #against
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
hejt 9 online hate, abuse
słow|-iański 12 Slavic, Slavonic <Słowianin ~ADJ:ski
o-|grzewa|-nie 2 heating <ogrzewać ~NOM:vn
wariat 39 madman, lunatic
po-|stanawiać 111 to decide, to resolve <postanowić =postanowić ~ASP:ipf
Hiszpan 459 Spaniard <Hiszpania
Pacyfik 13 the Pacific
import 9 import, imports
uniwersyte|-cki 12 university- <uniwersytet ~ADJ:ski
fatalny 5 awful, disastrous, ill-fated
lud|-o-|bój|-stwo 15 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~ADJ:ny
rekonstruk|-cja 1 reconstruction, re-enactment; reshuffle <rekonstruować
rekrut|-acja 1 recruitment, admissions <rekrutować
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
litew|-ski 12 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 3 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 56 socialist <socjalizm
ignorancja 1 ignorance
rów 624 ditch
ekstra|klas|-a 7 top division, premier league (in sport) <klasa ~CMP:compound #extra
zmaga|-nie 2 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy
u-|do-|wad|-n|-iać 14 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 27 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 162 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc
chłod|-ny 5 cool, chilly <chłód ~ADJ:ny
patron 64 patron, patron saint
Małopolska 503 Lesser Poland (the region around Kraków)
przyzwoity 124 decent, respectable
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 56 atheist <ateizm
nędza 26 poverty, misery
dyrekc|-ja 1 management, head office <dyrektor #|(noun)
ran|-ić 156 to wound, to injure, to hurt <rana =zranić #|(verb)
buda 27 shed, kennel; (informal) school
gapić 155 (się) to stare, to gape (at: na)
koncert|-owy 0 concert- <koncert ~ADJ:owy
wy-|pad 24 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~ADJ:ny
za-|decydować 66 to decide, to determine <decydować =decydować #done
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
o-|cal|-eć 219 to survive, to be saved <cały #make||become
aukcja 1 auction
błękit|-ny 5 sky-blue, light blue <błękit ~ADJ:ny
Macedonia 1 Macedonia
płomień 94 flame
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 2 explanation <wytłumaczyć ~NOM:vn
roz-|powszechniać 6 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić ~ASP:ipf
szczątek 29 remnant, fragment
Abraham 43 Abraham (in the Bible); a man’s name
koncentrować 34 to focus; (się) to concentrate (on: na) =skoncentrować
wy-|równ|-ać 31 to level, to even out; to equalise <równać =wyrównywać #to the end
wrak 13 wreck
zbawić 40 to save, to redeem =zbawiać
pół|finał 36 semi-final <finał ~CMP:compound #half
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
nie-|podleg|-ły 75 independent, sovereign <podległy ~ADJ:neg
wy-|czuć 173 to sense, to feel, to detect <czuć =wyczuwać #out
razić 254 to dazzle; to offend, to jar
reżyser|-ia 1 directing, direction (of a film) <reżyser #|(noun)
s-|pód 55 bottom, underside <pod #from|under
cover 25 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 413 demo (recording or version)
konsult|-ant 39 consultant, adviser <konsultować #|one who
wy-|tworzyć 175 to produce, to make, to generate <tworzyć =wytwarzać #out
dług|-o-|trwał|-y 75 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 59 coalfield, mining region, basin
podatny 5 susceptible, prone (to: na)
z-|u-|ży|-cie 22 consumption; wear <zużyć ~NOM:vn
o-|świecić 48 to enlighten; to light up <świecić =oświecać #all around
szczątki 351 remains, wreckage
ochot|-nik 17 volunteer <ochota ~SFX:nik
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
jedenaście 132 eleven
w-|cisnąć 172 to press, to push in, to squeeze in <cisnąć =wciskać #in
Danka 3 a woman’s name (short for Danuta)
na-|stęp|-stwo 15 consequence, result <nastąpić ~SFX:stwo
klikać 41 to click =kliknąć
pieróg 563 filled dumpling (as in pierogi)
Bartosz 67 a man’s name
grup|-ka 3 small group <grupa ~DIM:fn
mocz 68 urine
od-|sunąć 122 to move away, to push aside <sunąć =odsuwać #away
na-|rysować 10 to draw <rysować =rysować #done
porcja 1 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 15 aviation; air force <lotnik ~SFX:stwo
bułka 3 bread roll
od-|now|-ić 152 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
po-|gard|-a 27 contempt, scorn <pogardzić ~NOM:zero
gładki 131 smooth, even; plain (unpatterned)
patologia 1 pathology; (social) dysfunction
awar|-yjny 0 emergency (as in exit), backup <awaria ~ADJ:ny
skutk|-ować 143 to result (in), to have an effect <skutek =poskutkować
dyrektywa 7 directive
trop 4 trail, track; clue, lead
prosz|-ek 21 powder <proch ~DIM:m
mian|-ować 11 to appoint, name (to a post) <miano
rozproszyć 16 to scatter, to disperse; to distract =rozpraszać
diecezja 1 diocese
cesar|-ski 12 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 2 misunderstanding <porozumienie ~ADJ:neg
Ateny 78 Athens
hamować 11 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 2 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~ADJ:ny
lew|-a|-cki 12 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 132 fifteen
prze-|wóz 205 transport, carriage <przewieźć ~NOM:zero
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać #starting
inform|-ator 32 informer, informant; guide (a booklet) <informować #|one who
dzwon 4 bell (big)
za-|wiad|-om|-ić 40 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
Tatry 78 the Tatra Mountains, the Tatras
szkic 54 sketch, draft, outline
faktura 23 invoice; texture
kusić 222 to tempt =skusić
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
doktryna 7 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 78 visit, visiting <odwiedzić #|(noun)
po-|sprzątać 31 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
roz-|czar|-owa|-nie 2 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 56 conservative (a person) <konserwatyzm
płaszcz|-yzna 138 plane, surface; level <płaski
białorus|-ki 12 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 40 to marry, to wed <ślub =poślubiać #done||(verb)
hall 45 hall, lobby
pielgrzym|-ka 3 pilgrimage <pielgrzym #|(activity)
chudy 273 thin; lean, low-fat
Konrad 140 a man’s name
getto 105 ghetto
sowa 69 owl
Gorzów 198 Gorzów (a city)
lektor 32 voice-over reader; language teacher
wz-|now|-ić 152 to resume, to renew <nowy =wznawiać ~VRB:ić #up
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
żółw 776 tortoise, turtle
piramida 27 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 2 indication <wskazać ~NOM:vn
gościn|-ny 5 hospitable; guest- (as in guest room) <gość ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 2 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 34 to characterise, to mark <cecha
powol|-ny 5 slow <powoli ~ADJ:ny
gadżet 9 gadget
wid|-nieć 315 to be visible, to appear <widny ~VRB:eć
słow|-nictwo 15 vocabulary <słowo ~SFX:stwo
Singapur 25 Singapore
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc
herb 4 coat of arms
wy-|palić 38 to burn out; to smoke; to fire (a gun) <palić =wypalać #out
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~ADJ:ny
deser 25 dessert
wędr|-ówka 3 hike, trek, wandering <wędrować #|thing
słup 58 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
premia 1 bonus (extra pay)
higiena 7 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
kopi|-ować 11 to copy <kopia =skopiować
jacht 9 yacht
po-|malować 10 to paint <malować =malować #done
zastęp|-czy 30 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 15 membership <członek ~SFX:stwo
statut 9 charter, articles of association
sweter 663 jumper, sweater
fajka 3 pipe (for smoking); (informal) cigarette
placek 120 flat cake, pancake
odporny 5 resistant, immune (to: na)
po-|chować 31 to bury; to hide away <chować =chować #done
rur|-ka 3 thin pipe, tube; straw <rura ~DIM:fn
przy-|witać 31 to welcome, to greet; (się) to say hello <witać =witać #arriving
roz-|powszechn|-ić 42 to spread, to popularise, to distribute <powszechny =rozpowszechniać ~VRB:ić #to many
rysa 7 scratch, crack
kozak 148 boot (high)
spam 4 spam (junk email)
Szkocja 1 Scotland
u-|nie-|moż|-liw|-iać 14 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
koresponden|-cja 1 correspondence, letters <korespondować
od-|notować 10 to note, to record <notować =odnotowywać #off
filozof|-iczny 0 philosophical <filozofia ~ADJ:ny
konsump|-cja 1 consumption <konsumować
patriarcha 557 patriarch
Armenia 1 Armenia
s-|kojarz|-enie 2 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 65 dust; gunpowder
ojcz|-ysty 70 native (land, language) <ojciec ~ADJ:aty
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 2 food, nourishment <żywić ~NOM:vn #(faded)
nie-|do-|stęp|-ny 5 inaccessible, unavailable <dostępny ~ADJ:neg
motyl 292 butterfly
za-|sił|-ek 21 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 697 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 71 shortage, deficiency
za-|gubić 40 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
promoc|-yjny 0 promotional, special-offer <promocja ~ADJ:ny
w-|liczać 47 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 127 drone
dyktator 32 dictator
szachy 85 chess
o-|świetl|-enie 2 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 422 wire; knitting needle
mazur|-ski 12 of Masuria (the lake region) <Mazury ~ADJ:ski
zbrodn|-iarz 35 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 3 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 257 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 22 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel|(noun)
bagaż 68 luggage, baggage
rozpacz 77 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 7 hypothesis
skłonić 89 to induce, to prompt, to persuade =skłaniać
pół|wysep 593 peninsula <wyspa ~CMP:compound #half
nie-|wol|-ni|-ctwo 15 slavery <niewolnik ~SFX:stwo
wuj 108 uncle
koc 203 blanket
tecz|-ka 3 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 5 inclined, willing, prone (to: do) <skłonić ~ADJ:ny
order 25 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 5 expensive, costly <koszt ~ADJ:ny
interpretować 11 to interpret =zinterpretować
komp 86 computer (informal) <komputer
legion 4 legion
komin 58 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
gigant 39 giant
członk|-ini 189 member (a woman) <członek ~SFX:fem
wice-|prezydent 39 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
lunch 54 lunch
spowiedź 176 confession (in church) <spowiadać
za-|bez-|pieczać 6 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf
zł|-oś|-liwy 33 malicious, spiteful; malignant <złość ~ADJ:liwy
dwudziest|-y 70 twentieth <dwadzieścia
byk 74 bull; (informal) spelling mistake
nie-|wygod|-ny 5 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
apel|-ować 98 to appeal (to: do, for: o) <apel =zaapelować
słup|-ek 29 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliwiać 6 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf
wid|-ownia 28 audience; auditorium <widz ~SFX:place
po-|bór 71 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
wy-|pożyczyć 16 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
w-|nios|-k|-ować 34 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować
dywizja 1 division (of an army)
guz 127 bump, lump, tumour
wiać 711 to blow (of the wind) =powiać
krwaw|-ić 155 to bleed <krew #|(verb)
roz-|pad 24 break-up, disintegration, decay <rozpaść ~NOM:zero
od-|żywiać 6 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf
remis 4 draw, tie (in sport)
Szwed 352 Swede <Szwecja
za-|dłuż|-enie 2 debt <zadłużyć ~NOM:vn
delta 18 delta (river mouth or Greek letter)
rumuń|-ski 12 Romanian <Rumunia ~ADJ:ski
kreować 11 to create, shape =wykreować
rehabilit|-acja 1 rehabilitation, physiotherapy <rehabilitować
imigr|-acja 1 immigration <imigrować
za-|żądać 84 to demand <żądać =żądać ~ASP:pf
gruz 4 rubble, debris
komunikować 34 to communicate, to announce =zakomunikować
Bośnia 28 Bosnia
gener|-ator 79 generator <generować #|thing that
od-|tworzyć 175 to recreate, to restore; to play back <tworzyć =odtwarzać #back
wulkan 4 volcano
majtki 169 knickers, underpants
banknot 9 banknote
s-|krzywdzić 44 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
impuls 4 impulse, stimulus
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
supermarket 9 supermarket
po-|wierz|-yć 16 to entrust <wierzyć =powierzać #over
tweet|-ować 98 to tweet <tweet =zatweetować
wy-|czerpać 126 to exhaust, to use up <czerpać =wyczerpywać #to the end
zakon|-nic|-a 26 nun <zakonnik
atom 4 atom
psychiatr|-yczny 0 psychiatric <psychiatria ~ADJ:ny
u-|prośc|-ić 72 to simplify <prosty =upraszczać ~VRB:ić #make
dziad 428 (rude) old man; beggar; grandfather
chwil|-ka 3 a moment, a second <chwila ~DIM:fn
hierarchia 1 hierarchy
skocz|-ek 61 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
machać 14 to wave =machnąć
grant 9 grant (money for research)
w-|pływ|-owy 33 influential <wpływ ~ADJ:owy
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
za-|spoko|-ić 150 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
trylogia 1 trilogy
pszczoła 614 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 18 instalment
motyw|-ować 11 to motivate; to justify <motyw =zmotywować
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
prefektura 23 prefecture
sam|-o-|bój|-czy 30 suicidal, suicide <samobójca #|||(adjective)
preferować 11 to prefer
nuda 27 boredom; bore (a person)
personalny 0 personal; personnel, staff
rywal|-izować 34 to compete (with: z) <rywal
prowokować 11 to provoke =sprowokować
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 5 risky <ryzyko ~ADJ:ny
star|-ost|-a 655 district governor; class representative <stary #|-ness
optymizm 4 optimism
swo|-isty 70 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 1 (electoral) law, (tax) code
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
londyń|-ski 12 London, of London <Londyn ~ADJ:ski
sedno 15 heart (of the matter), crux, essence
brew 383 eyebrow
gacie 165 (informal) underpants
informatycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 2 tiredness <zmęczyć ~NOM:vn
tanc|-erz 35 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieśc|-ie 22 city centre <miasto #in the middle of|town
los|-owy 0 random, chance <los ~ADJ:owy
rzeź 234 slaughter, massacre
szwajcar|-ski 12 Swiss <Szwajcaria ~ADJ:ski
latarnia 28 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 1 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~ADJ:ny
szambo 15 cesspit, septic tank
pułk 13 regiment
kosz|-yk|-ówka 3 basketball <koszyk #||thing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
wykroczenie 2 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 46 a woman’s name
ekscytować 226 to excite; (się) to get excited =podekscytować
skup|-ienie 2 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 312 to bloom, flower; to flourish =zakwitnąć
sympat|-yczny 5 nice, likeable <sympatia ~ADJ:ny
Madagaskar 25 Madagascar
za-|nie-|dbać 31 to neglect <dbać =zaniedbywać #(faded)|not
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
za-|łatwiać 6 to arrange, to deal with, to sort out <załatwić =załatwić ~ASP:ipf
obe-|jś|-cie 22 way round, workaround <obejść ~NOM:vn
bombard|-ować 11 to bomb, to bombard <bomba =zbombardować
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~CMP:compound #every
dzien|-nik|-ar|-ski 12 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
Oskar 114 a man’s name
kurator 32 guardian, probation officer; curator
przy-|tulić 38 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 56 professional, expert <profesjonalny
roz-|da|-nie 2 deal (of cards); award ceremony <rozdać ~NOM:vn
los|-ować 163 to draw (lots), pick at random <los =wylosować
nie-|jaki 12 a certain, one (before a name) <jaki ~ADJ:neg
rzetelny 5 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 71 selection, choice <dobrać ~NOM:zero
design 4 design (of objects, interiors)
troszcz|-yć 76 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 219 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 2 extension <przedłużyć ~NOM:vn
radar 25 radar
sporządzić 44 to draw up, to prepare, to make =sporządzać
na-|ciskać 6 to press; to put pressure on <cisnąć =nacisnąć #onto
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 2 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 50 habitat, homestead <siedzieć ~SFX:isko #sit
Oświęcim 250 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 56 activist <aktywny
pod-|palić 38 to set fire to, to set alight <palić =podpalać #under
głow|-ica 26 warhead; head (of a machine) <głowa #|thing
na-|rażać 6 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf
sztywny 5 stiff, rigid
komfort 9 comfort
ob-|raź|-liwy 33 offensive, insulting <obrazić ~ADJ:liwy
spieszyć 650 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
cofać 14 to move back, to reverse; (się) to step back <cofnąć =cofnąć
kombinować 62 to scheme, to wangle; to combine =skombinować
nadzor|-czy 30 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 6 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 363 zombie
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under
architekton|-iczny 0 architectural <architektura ~ADJ:ny
rekomend|-acja 1 recommendation <rekomendować
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 15 mining <górnik ~SFX:stwo
zdobić 764 to decorate, to adorn =ozdobić
tango 50 tango
doświadczać 6 to experience, to undergo <doświadczyć =doświadczyć
biodro 117 hip
sztandar 25 banner, flag
parodia 1 parody
dynam|-iczny 5 dynamic <dynamika ~ADJ:ny
pula 1 pool, pot (of money, prizes)
kwadrat 9 square
tablicz|-ka 3 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 30 caring, protective; welfare (state) <opiekun #||(adjective)
za-|oszczędzić 44 to save (money, time) <oszczędzić =oszczędzać #for keeps
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 2 taxation <opodatkować ~NOM:vn
Rita 18 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
obyczaj 54 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 19 psyche, mind
sekta 18 sect, cult
mag 145 sorcerer, wizard
Damian 43 a man’s name
celebryta 116 celebrity
kurz 68 dust
po-|więk|-szać 6 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #||keep …ing
sens|-owny 5 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 5 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 500 holder of a master’s degree
po-|ciągać 6 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf
sobot|-ni 80 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 466 calibre
ryb|-ka 3 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
czerń 129 black, blackness <czarny
po-|szerz|-yć 16 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
wał 36 embankment; shaft
Borys 43 a man’s name
szlachta 18 the nobility
kończ|-yna 7 limb <koniec #|(noun)
adopc|-ja 1 adoption <adoptować #|(noun)
dylemat 9 dilemma
czterdziest|-y 70 fortieth <czterdzieści
ze-|rwa|-nie 2 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 20 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~ADJ:ny
roz-|przestrzeniać 6 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf
kilo 57 kilo <kilogram
troje 223 three (children, or a mixed group)
prymitywny 5 primitive, crude
koktajl 45 cocktail; milkshake, smoothie
za-|truć 134 to poison, to contaminate <truć =zatruwać #done
za-|nie-|poko|-ić 150 to worry, to alarm <niepokoić =niepokoić ~ASP:pf
z-|martw|-ienie 2 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~ADJ:ny
pointa 18 punchline, point (of a story)
po-|szanowa|-nie 2 respect <szanować ~NOM:vn #done
kukurydza 236 maize, sweetcorn
za-|kłóc|-enie 2 disturbance, interference <zakłócić ~NOM:vn
burak 269 beetroot; (insulting) yokel, lout
kanclerz 35 chancellor
talk 13 talc, talcum powder
równa|-nie 2 equation <równać ~NOM:vn
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg
fryzjer 32 hairdresser, barber
monopol 45 monopoly
nadzor|-ować 11 to supervise, oversee <nadzór
odsłonić 243 to uncover, to reveal, to unveil =odsłaniać
u-|z-|broj|-enie 2 arms, armament <uzbroić ~NOM:vn
godzić 445 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-szać 14 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~ADJ:ny
zachwycać 14 to delight; (się) to rave about =zachwycić
ubó|-stwo 15 poverty <ubogi ~SFX:stwo
wy-|przedzać 6 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf
wydawnicz|-y 30 publishing, publisher’s <wydawnictwo
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long
perła 319 pearl
pluć 190 to spit =plunąć
fanatyk 17 fanatic
czosnek 21 garlic
maść 8 ointment
zioło 308 herb
szczęka 19 jaw
autentyczny 5 authentic, genuine
osiedlić 207 (się) to settle =osiedlać
rozstrzygnąć 110 to settle, to decide, to resolve =rozstrzygać
szata 18 robe, garment
dojrzeć 219 to ripen, to mature; to catch sight of =dojrzewać
buzia 28 (affectionate) face, mouth; kiss
odsłon|-a 7 new version; page view; scene (of a play) <odsłonić
pseudo 57 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 12 gay <gej ~ADJ:ski
nie-|oficjalny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 90 Zabrze (a city in Silesia)
subtelny 5 subtle, delicate
rozważa|-nie 2 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
wy-|czuwać 47 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 3 carrot <marchew ~DIM:fn
wy-|czu|-cie 22 feel, sense, tact <wyczuć ~NOM:vn
operować 11 to operate (on) =zoperować
turbo 57 turbo, turbocharger
jedn|-o-|raz|-owy 0 disposable, single-use; one-off <raz ~CMP:compound #one||time
norwe|-ski 12 Norwegian <Norwegia ~ADJ:ski
tak|-owy 0 such, such a one (formal) <taki ~ADJ:owy
kaseta 18 cassette, tape
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
menadżer 114 manager
blondyn|-ka 3 blonde, fair-haired woman <blondyn ~SFX:fem
identyfikować 11 to identify =zidentyfikować
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
rozum|-ować 98 to reason <rozum
po-|średni 80 indirect; intermediate <średni #(faded)
nuta 18 note (in music); hint, touch
o-|ciepl|-ić 207 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
prze-|mow|-a 69 speech, address <przemówić #through|speak
oliwa 7 olive oil
symbol|-izować 349 to symbolise <symbol
studnia 28 well (for water)
nie-|istot|-ny 5 unimportant, irrelevant <istotny ~ADJ:neg
nad-|miar 25 excess, surplus <miara #over
koryto 105 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
pomoc|-nicz|-y 30 auxiliary, ancillary <pomocnik
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
systemat|-yczny 5 systematic, regular <system ~ADJ:ny
łyżka 3 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 12 victorious, winning <zwycięzca ~ADJ:ski
Nepal 45 Nepal
łąka 19 meadow
mis|-ka 3 bowl <misa #bowl|thing
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 120 a sweet, a piece of candy <cukier ~DIM:m
od-|różniać 14 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf
po-|lep|-sz|-yć 16 to improve <lepszy =polepszać ~VRB:ić #make
blacha 185 sheet metal; baking tray
wy-|chow|-awczy 30 educational, of upbringing; childcare (leave) <wychować #||(adjective)
pigułka 3 pill
perfekc|-yjny 5 perfect, flawless <perfekcja ~ADJ:ny
fan|-ka 3 fan (a woman) <fan ~SFX:fem
o-|zdob|-ny 5 decorative, ornamental <ozdoba ~ADJ:ny
truć 259 to poison =otruć
przy-|kryw|-ka 3 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 2 hesitation; fluctuation <wahać ~NOM:vn
za-|rezerwować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
paragraf 4 section, paragraph (of a law)
od-|liczać 6 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 1 bond (in finance)
skarpet|-ka 3 sock <skarpeta ~DIM:fn
ob-|rób|-ka 3 processing, treatment <robić ~NOM:ek #all around|do
alfabet 9 alphabet
o-|krąż|-yć 16 to circle, go round <krążyć =okrążać #around
elewacja 1 façade
belka 3 beam (of wood)
biżuteria 1 jewellery
ob-|liczać 6 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
doktor|-at 9 doctorate, PhD <doktor #|(noun)
przy-|mus 4 compulsion <musieć ~NOM:zero #close
dynamika 19 dynamics
wdowa 69 widow
autonomia 1 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
brud 24 dirt
wy-|gnać 31 to banish, drive out <gnać =wyganiać #out
zwierz|-ak 74 animal, pet <zwierzę #|thing
robak 74 worm, bug
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
walnąć 110 to hit, to bang, to whack <walić =walić
mąka 19 flour
narta 18 ski
kondycja 1 physical condition, fitness
stadium 49 stage (of an illness, a project)
okupować 11 to occupy
naleśnik 170 pancake, crêpe
na-|wyk 13 habit <nawyknąć #into the habit|used to
reklam|-ować 11 to advertise; to complain about (goods) <reklama
dojrzewać 14 to ripen, to mature <dojrzeć =dojrzeć
s-|formułowa|-nie 2 wording, phrase <sformułować ~NOM:vn
kontaktować 34 to put in touch; (się) to get in touch =skontaktować
dyskus|-yjny 0 debatable; discussion- <dyskusja ~ADJ:ny
o-|pracow|-ywać 52 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
włókno 183 fibre
w-|ciskać 6 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
wilgot|-ny 5 damp, moist <wilgoć ~ADJ:ny
zupełny 5 complete, total
wy-|po-|wiedz|-enie 2 notice (ending a contract) <wypowiedzieć ~NOM:vn
kosz|-yk 20 basket <kosz ~DIM:m
cząst|-eczka 3 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 8 honesty <uczciwy ~SFX:osc
nie-|pewn|-ość 8 uncertainty <niepewny ~SFX:osc
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 2 counteraction <przeciwdziałać ~NOM:vn
ława 7 bench; coffee table
s-|kraść 347 to steal <kraść =kraść #off
pierścion|-ek 29 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 2 surprise, astonishment <zdziwić ~NOM:vn
mobiliz|-acja 1 mobilisation <mobilizować
o-|ciepl|-enie 2 warming; insulation <ocieplić ~NOM:vn
biuletyn 4 bulletin, newsletter
roz-|mieścić 72 to place, distribute <mieścić =rozmieszczać #around
koordyn|-ator 32 coordinator <koordynować #|one who
portugal|-ski 12 Portuguese <Portugalia ~ADJ:ski
animować 154 to animate
fach|-owiec 112 expert, tradesman <fachowy ~SFX:nik
nie-|praw|-dz|-iwy 33 untrue, false <prawdziwy ~ADJ:neg
koperta 18 envelope
s-|tocz|-nia 28 shipyard <toczyć ~SFX:place #down|roll
roz-|głos 4 publicity, fame <głos #outwards
warga 46 lip
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 30 workers’, staff- <pracownik
klon 184 maple; clone
pluton 4 platoon; Pluto; plutonium
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 89 to protect (from: przed) <chronić =chronić ~ASP:pf
zając 750 hare
wielokrotny 0 multiple, repeated
konserw|-acja 1 maintenance, conservation <konserwować
temat|-yczny 0 thematic, themed <temat ~ADJ:ny
awantura 23 row, scene
krzywdzić 107 to harm, to hurt, to wrong =skrzywdzić
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
sierota 18 orphan
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
form|-ować 11 to form, to shape <forma =uformować
krata 18 bars, grating; check (pattern)
centy-|metr 79 centimetre; tape measure <metr #hundredth
nić 309 thread
zaćmić 42 to eclipse, outshine =zaćmiewać
interfejs 184 interface
narzeka|-nie 2 complaining <narzekać ~NOM:vn
u-|biór 71 dress, clothing <ubrać #(faded)|take
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:ipf
elegancki 435 elegant, smart
mróz 205 frost, freezing weather
za-|brzmieć 749 to sound, to ring out <brzmieć =brzmieć #starting
luksus 4 luxury
frustr|-acja 1 frustration <frustrować
prze-|wozić 254 to transport <wozić =przewieźć #across
los|-owa|-nie 2 draw (of lots, a lottery) <losować ~NOM:vn
s-|płacić 48 to pay off, to repay <płacić =spłacać #down
wygoda 88 comfort, convenience
prze-|sł|-anka 3 premise, indication <przesłać #across|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
ekspoz|-ycja 1 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 15 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 2 reasoning <rozumować ~NOM:vn
z|martwych|w-|stać 341 to rise from the dead <wstać ~CMP:compound #from|the dead|up|stand
z-|niż|-ka 3 discount, reduction <zniżyć ~NOM:ek
konwój 87 convoy
prze-|suwać 6 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 189 champion, master (woman) <mistrz ~SFX:fem
wy-|mierz|-yć 16 to measure out; to aim <mierzyć =wymierzać #out
zaćm|-ienie 2 eclipse <zaćmić ~NOM:vn
u-|cieszyć 356 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 3 neighbour (woman) <sąsiad ~SFX:fem
smród 55 stench <śmierdzieć
nie-|mow|-lę 160 baby, infant <mówić #not|speak|young one
w-|drażać 6 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf
blisk|-ość 8 closeness <bliski ~SFX:osc
prezerwatywa 7 condom
patent 9 patent; (informal) clever trick
pudło 109 box; (at shooting) a miss
wy-|strzel|-ić 38 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
migrant 39 migrant
ołów|-ek 29 pencil <ołów ~DIM:m
hańba 7 disgrace, shame
socjologia 1 sociology
garnek 29 pot, saucepan
antybiotyk 13 antibiotic
sztucz|-ka 3 trick <sztuka ~DIM:fn
dojrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
od-|twarzać 6 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
eliminować 11 to eliminate, to get rid of =wyeliminować
oszczędzić 44 to save; to spare =oszczędzać
mal|-eć 315 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 26 womb, uterus
kaloria 1 calorie
w-|kraczać 14 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf
pogod|-owy 0 weather- <pogoda ~ADJ:owy
kurczę 160 chick, chicken <kura
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
kapital|-izm 4 capitalism <kapitał
smażyć 645 to fry =usmażyć
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 3 fight, brawl <bić ~NOM:ek
noweliz|-acja 1 amendment (of a law) <nowelizować
u-|sprawiedliw|-ienie 2 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 19 chronicle
partner|-stwo 15 partnership <partner ~SFX:stwo
po-|ciesz|-enie 2 consolation <pocieszyć ~NOM:vn
w-|strząs 4 shock, tremor <wstrząsnąć #up|shake
prze-|gapić 40 to miss, to overlook <gapić =przegapiać #past
z-|łudz|-enie 2 illusion <łudzić ~NOM:vn #done
harmonia 1 harmony; accordion
u-|spokajać 14 to calm (down) <uspokoić =uspokoić ~ASP:ipf
kwartał 36 quarter (of a year)
ekspansja 1 expansion
głoś|-nik 20 loudspeaker <głośny ~SFX:nik
kolczyk 20 earring
drzew|-ko 53 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 1 privatisation <prywatyzować
zbaw|-ienie 2 salvation <zbawić ~NOM:vn
koncentr|-acja 1 concentration <koncentrować
potom|-stwo 15 offspring <potomek ~SFX:stwo
hrabia 461 count (nobleman)
parter 25 ground floor
po-|ży|-tek 21 benefit, use <żyć ~NOM:ek #(faded)|live
o-|krąż|-enie 2 lap <okrążyć ~NOM:vn
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
stos|-owny 5 appropriate, suitable <stosować ~ADJ:alny
strzela|-nina 7 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
o-|zdobić 551 to decorate, to adorn <zdobić =zdobić ~ASP:pf
stabiliz|-acja 1 stability, stabilisation <stabilizować
motto 105 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #back|turn
płótno 568 canvas, linen
wy-|kopać 126 to dig up, to dig out <kopać =kopać ~ASP:pf
karton 4 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
prze-|wod|-ni 80 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 236 orange (the fruit)
nie-|jasny 106 unclear <jasny ~ADJ:neg
jad 24 venom, poison
piorun 58 thunderbolt, lightning
Zofia 1 a first name
łap|-ówka 3 bribe <łapa #|thing
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 7 fabric <tkać #|(noun)
po-|śpiech 65 hurry, haste <spieszyć #(faded)|hurry
przy-|mierz|-e 90 alliance, covenant #to|peace
dwieście 426 two hundred
z-|bro|-ić 763 to arm <broń =uzbroić #done||(verb)
dżungla 1 jungle
s-|krytyk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
wydob|-ywać 6 to extract, to get out; to mine <wydobyć =wydobyć ~ASP:ipf
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
ingeren|-cja 1 interference, intervention <ingerować
truskawka 3 strawberry
kapusta 202 cabbage
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 15 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
figur|-ka 3 figurine <figura ~DIM:fn
azyl 45 asylum
kontrast 82 contrast
bransolet|-ka 3 bracelet <bransoleta ~DIM:fn
o-|cal|-ały 75 surviving <ocaleć #(faded)|whole|…-ed
pchać 6 to push =pchnąć
pośrednik 17 middleman, agent
kp|-ina 7 mockery, a joke <kpić #|(noun)
historyj|-ka 3 short story, anecdote <historia ~DIM:fn
parasol 115 umbrella, sunshade
Mazowsze 90 Mazovia (the region around Warsaw)
sekretar|-ka 3 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
za-|wołać 31 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 253 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
wy-|ruszać 125 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
oblężenie 2 siege
Rzymianin 158 Roman
inspekcja 1 inspection
wice-|premier 32 deputy prime minister <premier #deputy
instancja 1 instance, authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 19 eyelid <wieko #over|lid
traw|-nik 20 lawn <trawa ~SFX:nik
trzynaście 132 thirteen
spryt|-ny 5 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 2 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 29 wrist <garść #above||thing
cytryna 7 lemon
s-|kręcać 6 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 9 instinct
na-|boż|-eństwo 15 church service <nabożny ~SFX:stwo #on|God
skarż|-yć 73 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
baner 264 banner (advertising)
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
katoli|-c|-yzm 4 Catholicism <katolicki
spostrzec 653 to notice, spot =spostrzegać
publicysta 56 journalist, commentator
skłaniać 14 to induce, to prompt, to persuade <skłonić =skłonić
cnota 275 virtue
synonim 4 synonym
potępiać 6 to condemn <potępić =potępić
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
lokomotywa 7 locomotive, engine
adoptować 11 to adopt (a child, an animal)
roz-|szerzać 6 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
brednia 28 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
szum|-ieć 671 to hum, to rustle <szum #|(verb)
komplement 9 compliment
dar|-ować 62 to give (as a present); to forgive <dar =podarować
przestępczy 30 criminal
nie-|wiary|god|-ny 5 unbelievable; unreliable <wiarygodny ~ADJ:neg
s-|pakować 10 to pack, to wrap <pakować =pakować ~ASP:pf
eko-|system 4 ecosystem <system #eco
złot|-ówka 3 one-zloty coin, a zloty <złoty #|thing
bagaż|-nik 20 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 29 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 14 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
gwałcić 144 to rape =zgwałcić
z-|burz|-yć 16 to demolish, to destroy <burzyć =burzyć ~ASP:pf
wiadro 117 bucket
biur|-o-|krac|-ja 1 bureaucracy <biuro ~CMP:compound #||rule|(noun)
nad-|u-|żywać 6 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf
kielisz|-ek 29 glass (for wine, vodka) <kielich ~DIM:m
pękać 14 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 3 lens <soczewica ~DIM:fn
bliźni|-ak 17 twin <bliźni #near|the … one
od-|najd|-ywać 52 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf
konkurować 34 to compete
uprzejmy 5 polite, kind
mły|-n 58 mill <mleć #grind
glob 4 globe, the Earth
s-|po-|gląda|-ć 14 to look, to glance (at: na) <oglądać =spojrzeć #(faded)
prze-|kręt 9 (informal) scam, swindle <przekręcić #past|turn
u-|rosnąć 357 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 457 nail (for a hammer)
zadowol|-enie 2 satisfaction <zadowolić ~NOM:vn
iskra 301 spark
przebaczyć 16 to forgive =przebaczać
na-|szyj|-nik 20 necklace <szyja ~SFX:nik #on|neck
wy-|cof|-ywać 52 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
faszyzm 4 fascism
empatia 1 empathy
wąs 180 moustache (often plural: wąsy); whisker
fikcja 1 fiction
prze-|wieźć 244 to transport <wieźć =przewozić #across
o-|słab|-ienie 2 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
krzak 485 bush
jedn|-o-|czes|-ny 146 simultaneous <czas ~CMP:compound #one||time
ster 25 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
u-|chronić 255 to protect, to save from <chronić #away
pod-|po-|wiadać 41 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 2 notice, notification <zawiadomić ~NOM:vn
prze-|czu|-cie 22 premonition, hunch <przeczuć ~NOM:vn
prze-|czuć 173 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|krój 87 cross-section <kroić #through|cut
ob-|rzeż|-e 90 edge, outskirts <brzeg #around|edge
prze-|kształc|-enie 2 transformation <przekształcić ~NOM:vn
jezd|-nia 28 roadway, carriageway <jeździć ~SFX:place #drive
szkielet 9 skeleton
pięta 18 heel
kolegium 49 college; panel, board
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
akadem|-ik 20 student hall of residence <akademia #|(noun)
wybaczać 14 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 610 to swear, to vow =przysięgać
z-|rywać 6 to tear off; to pick; to break up (with: z) <zerwać =zerwać ~ASP:ipf
żyw|-ot 171 life (literary) <żyć
malina 7 raspberry
sło|-ik 20 jar <słój ~DIM:m
przy-|puścić 72 to suppose; to launch (an attack) <puścić =przypuszczać #to
alergia 1 allergy
lakier 25 varnish, lacquer; (do włosów) hairspray
ws-|pomóc 727 to support, to aid <pomóc =wspomagać #up
z-|mierzch 65 dusk, twilight <mrok #done|dark
harmonogram 4 timetable, schedule
u-|świadamiać 6 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf
u-|walniać 6 to free, to release <uwolnić =uwolnić ~ASP:ipf
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =gospodarować ~ASP:pf
po-|pracować 96 to work for a while; to work on <pracować #a while
przy-|wódz|-two 15 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 2 revelation <objawić ~NOM:vn
dynastia 1 dynasty
u-|ruch|-am|-iać 6 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
wy-|przed|-aż 77 sale, clearance <wyprzedać #to the end|sell|-age
nie-|u-|nik|-niony 101 inevitable <uniknąć #not|away|vanish
dziekan 64 dean
po-|wita|-nie 2 welcome, greeting <powitać ~NOM:vn
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
trofeum 49 trophy
chwyt 9 grip, hold; trick <chwycić
siat|-k|-arz 35 volleyball player <siatka ~SFX:arz
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #around|take
nawias 4 bracket
wójt 257 head of a rural commune
wędrować 34 to wander, to hike =powędrować
misjon|-arz 35 missionary <misja ~SFX:arz
chirurg|-ia 1 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 22 move <posunąć ~NOM:vn
roz-|licz|-enie 2 settlement (of accounts) <rozliczyć ~NOM:vn
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
roz-|dziel|-czość 8 resolution (of a screen) <rozdzielić #apart|divide|-ness
huragan 4 hurricane
Słowianin 158 a Slav
masaż 68 massage
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
sierżant 39 sergeant
traf|-ny 5 apt, accurate <trafić ~ADJ:ny
jagoda 88 bilberry, blueberry; berry
grawitacja 1 gravity
s-|kierowa|-nie 2 referral <skierować ~NOM:vn
nie-|s-|kończ|-ony 101 infinite, endless <skończyć ~PART:ny #not|done|end
stopni|-owy 0 gradual <stopień ~ADJ:owy
widel|-ec 298 fork <widły
po-|ścig 13 chase, pursuit <ścigać #after|chase
drastyczny 5 drastic
manifest 82 manifesto
paka 19 crate; (slang) gang, jail
u-|rządzać 6 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf
gubić 128 to lose, to mislay; (się) to get lost =zagubić
z-|wiast|-un 58 trailer (of a film); herald <zwiastować #down|tell|one who
paradoks 4 paradox
za-|kląć 360 to swear; to cast a spell on <kląć =kląć ~ASP:pf
prze-|strasz|-yć 16 to frighten, to scare; to haunt <straszyć =straszyć ~ASP:pf
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
róż|-aniec 231 rosary <róża #rose|thing
patelnia 28 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 359 to get out; (się) to get out <dostać =wydostawać #out
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
brzoza 215 birch
s-|treśc|-ić 72 to summarise <treść =streszczać #down||(verb)
ład 24 order, harmony
za-|chwyt 9 delight, admiration <zachwycić #over|grasp
za-|tru|-cie 22 poisoning <zatruć ~NOM:vn
urazić 91 to offend, to hurt =urażać
przy-|zwyczaj|-enie 2 habit <przyzwyczaić ~NOM:vn
widow|-isko 50 spectacle, show <widzieć #see|(noun)
od-|dycha|-nie 2 breathing <oddychać ~NOM:vn
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
u-|jś|-cie 22 mouth (of a river); outlet <ujść ~NOM:vn
u-|pokorz|-yć 16 to humiliate <pokora =upokarzać #make||(verb)
wnucz|-ka 3 granddaughter <wnuk ~SFX:fem
pis|-ownia 28 spelling <pisać #|(noun)
prze-|budzić 44 to wake; (się) to wake up <budzić =budzić #done
za-|kłócać 6 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
przy-|chod|-nia 28 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
u-|ży|-tecz|-ny 5 useful <użytek ~ADJ:ny
Białorusin 64 a Belarusian <Białoruś
za-|pomn|-ienie 2 oblivion <zapomnieć ~NOM:vn
lizać 495 to lick
wy-|szkol|-ić 38 to train, to instruct <szkolić =szkolić ~ASP:pf
o-|żen|-ić 89 (się) to get married (of a man) <żenić =żenić ~ASP:pf
kaucja 1 deposit (for a flat), bail
kaszel 470 cough
za-|przyjaźn|-ić 42 (się) to make friends (with: z) <przyjaźnić =przyjaźnić ~ASP:pf
lojalny 5 loyal
kac 274 hangover
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 25 stroke (medical) <uderzyć #(faded)|strike
garst|-ka 3 a handful <garść ~DIM:fn
precyz|-yjny 5 precise <precyzja ~ADJ:ny
chwytać 6 to grab <chwycić =chwycić
świecz|-ka 3 candle (small) <świeca ~DIM:fn
szpilka 3 pin; stiletto heel
wy-|puszczać 6 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
orientować 62 to orientate; (się) to realise, to work out =zorientować
tysiąc|lec|-ie 59 millennium <tysiąc ~CMP:compound #thousand|year
lew|-ak 17 leftie (disparaging) <lewy #|the … one
u-|piec 702 to bake, to roast <piec =piec ~ASP:pf
pielgrzym 64 pilgrim
likwidować 11 to close down, to abolish, to get rid of =zlikwidować
słynąć 644 to be famous (for: z)
z-|grup|-ować 10 to group, bring together <grupa #together
parkować 34 to park =zaparkować
zastanow|-ienie 2 reflection, thought <zastanowić ~NOM:vn
loteria 1 lottery
ferie 196 winter holidays (from school)
grzać 455 to heat, to warm =ogrzać
u-|łatw|-ienie 2 convenience, help <ułatwić ~NOM:vn
pieczęć 331 seal, stamp
u-|nie-|moż|-liw|-ić 40 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
tworz|-ywo 15 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
druk|-arnia 28 printing house <drukować ~SFX:place
łacina 7 Latin
prze-|jawiać 6 to display, to manifest <jawić =przejawić #through
za-|ryzyk|-ować 66 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
spostrzeż|-enie 2 observation <spostrzec ~NOM:vn
w-|tycz|-ka 3 plug; plug-in <wtykać ~NOM:ek #in|stick
plaga 46 plague
gum|-ka 3 rubber, eraser; rubber band <guma ~DIM:fn
szesnaście 132 sixteen
roz-|różn|-ić 42 to distinguish, tell apart <różnić =rozróżniać #apart
kakao 57 cocoa
do-|żywoc|-ie 59 life sentence <żywot #to the end of|life
u-|chwycić 48 to grasp, to capture <chwycić #away
staj|-nia 28 stable (for horses) <stać ~SFX:place #stand
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg
szynka 3 ham
na-|cisnąć 172 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 1 collision, clash
gospod|-yni 189 housewife, hostess, landlady <gospodarz ~SFX:fem
u-|trudn|-ienie 2 difficulty, obstruction <utrudnić ~NOM:vn
s-|prost|-ać 84 to live up to, to cope with <prosty #(faded)||(verb)
łono 15 womb, lap (literary)
z-|bliż|-enie 2 close-up; rapprochement <zbliżyć ~NOM:vn
zasłaniać 6 to cover, to block (a view) <zasłonić =zasłonić
futro 117 fur, fur coat
odzwierciedlić 207 to reflect, to mirror =odzwierciedlać
metropolia 1 metropolis
człowiecz|-eństwo 15 humanity, being human <człowiek ~SFX:stwo
twór 71 creation, formation <tworzyć
interweniować 34 to intervene
klawisz 51 key (of a keyboard or piano)
równoległy 75 parallel
szampon 4 shampoo
u-|nie-|waż|-n|-ić 42 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
o-|burzać 113 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf
prze-|kąs|-ka 3 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 3 purge <czysty #|thing
wy-|muszać 6 to force, to extort <wymusić =wymusić ~ASP:ipf
sypać 139 to pour (dry things); to snow hard
intelekt 9 intellect
dżem 4 jam
kum|-ać 141 (slang) to get it, to understand <kum #|(verb)
z|martwych|w-|sta|-nie 2 resurrection <zmartwychwstać ~CMP:compound #from|the dead|up|stand
za-|notować 10 to note down; to record <notować =notować ~ASP:pf
puls 4 pulse
negocjować 11 to negotiate =wynegocjować
j|-eniec 200 prisoner of war <jąć #take|the … one
wy-|pracowa|-nie 2 essay, composition (school) <wypracować ~NOM:vn
po-|bawić 277 (się) to play (for a while) <bawić =bawić ~ASP:pf
kle|-ić 477 to glue, to stick <klej =skleić #|(verb)
alimenty 85 child support, alimony
wyniknąć 735 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 2 supposition, guess <przypuścić ~NOM:vn
sentyment 9 fondness, sentiment
u-|regulować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
po-|słusz|-eństwo 15 obedience <posłuszny ~SFX:stwo
s-|pal|-iny 78 exhaust fumes <spalić #up|burn|(noun)
z-|bro|-ja 179 armour (a suit of) <broń #done||(noun)
o-|zdob|-a 157 decoration <zdobić ~NOM:zero #all around
z-|grup|-owa|-nie 2 training camp; grouping <zgrupować ~NOM:vn
stoł|-ek 29 stool <stół ~DIM:m
żebro 117 rib
wy-|trzyma|-ły 99 tough, durable <wytrzymać #||…-ed
Podlasie 59 Podlasie (a region in the east)
łód|-ka 3 (small) boat <łódź ~DIM:fn
fasola 1 beans
wy-|szukać 31 to find, to look up <szukać =wyszukiwać #out
s-|kręcić 48 to turn (left, right); to twist <kręcić =skręcać #aside
egzystencja 1 existence
spoden|-ki 169 shorts <spodnie ~ADJ:ski
władać 14 to rule; to have command of (a language)
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
prze-|szukać 31 to search (a place) <szukać =przeszukiwać #through
wy-|buchać 14 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
roz-|liczać 6 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 6 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
u-|topić 40 to drown, to sink <topić =topić ~ASP:pf
teści|-owa 177 mother-in-law <teść #|(noun)
od-|dalać 14 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf
wy-|żyw|-ić 135 to feed, to provide food for <żywić =żywić ~ASP:pf
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
roz-|różniać 6 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf
na-|suwać 113 (się) to come to mind; to pull over <nasunąć =nasunąć ~ASP:ipf
ostrożny 5 careful
wróbel 724 sparrow
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 11 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 260 to burn, to blaze, to be on fire <płonąć =płonąć ~ASP:pf
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc
gmach 65 large building, edifice
delfin 86 dolphin
za-|rys 4 outline <rysować #starting|draw
koordyn|-acja 1 coordination <koordynować
traf|-ienie 2 hit <trafić ~NOM:vn
łokieć 498 elbow
kasza 26 groats, buckwheat, barley (cooked grain)
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
o-|świec|-enie 2 enlightenment; the Enlightenment <oświecić ~NOM:vn
po-|gorsz|-enie 2 worsening <pogorszyć ~NOM:vn
po-|czę|-cie 22 conception <począć ~NOM:vn
w-|puszczać 47 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
mrok 13 darkness, dusk
skarpeta 18 sock
stanik 20 bra
tele-|komunik|-acja 1 telecommunications <komunikacja #far|communicate
notes 4 notebook
od-|żywia|-nie 2 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 14 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
po-|głos|-ka 3 rumour <głos #here and there|voice|thing
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
przy-|tulać 6 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
od-|palać 6 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf
przeczyć 76 to deny, to contradict =zaprzeczyć
za-|ginię|-cie 22 disappearance <zaginąć ~NOM:vn
młot|-ek 29 hammer <młot ~DIM:m
szwagier 672 brother-in-law
anty-|koncep|-cja 1 contraception <koncepcja #against|conceive
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
chwycić 394 to grab =chwytać
prze-|szkodz|-ić 142 to get in the way, to prevent <szkodzić =przeszkadzać #across
gęś 291 goose
nie-|realny 5 unreal, unrealistic <realny ~ADJ:neg
wy-|po-|czyn|-ek 21 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 22 shift <przesunąć ~NOM:vn
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
elektryk 17 electrician
rzęsa 7 eyelash
natężenie 2 intensity
wy-|naleźć 734 to invent <znaleźć =wynajdować #out
s-|po-|czyn|-ek 21 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
cisnąć 402 to press, to pinch
prze-|budz|-enie 2 awakening <przebudzić ~NOM:vn
z-|różnicowa|-nie 2 diversity <zróżnicować ~NOM:vn
wieszać 6 to hang, to hang up (a coat, a picture) =powiesić
szampan 127 champagne
po-|jedn|-ać 31 to reconcile; (się) to make peace <jeden #make||(verb)
od-|now|-a 537 renewal, restoration <odnowić #back|new
kotlet 270 cutlet, chop
linij|-ka 3 ruler; line (of text) <linia ~DIM:fn
mit|-o-|logia 1 mythology <mit ~CMP:compound #||study
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:ipf
po-|rywać 6 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
imien|-iny 78 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 2 rescue, survival <ocalić ~NOM:vn
barykada 27 barricade
montować 11 to install, to fit, to mount =zamontować
szuflada 27 drawer
śmietana 7 cream, sour cream
żenada 27 (informal) embarrassment, cringe
męka 509 torment
krewetka 3 prawn, shrimp
w-|ciel|-enie 2 incarnation <wcielić ~NOM:vn
przy-|sług|-a 46 favour (something done for someone) <służyć #close|serve
s-|treszcz|-enie 2 summary <streścić ~NOM:vn
trawić 128 to digest =strawić
s-|pód|-nica 26 skirt <spód #||thing
iron|-iczny 0 ironic <ironia ~ADJ:ny
sznur 79 rope, string
za-|nie-|dba|-nie 2 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 2 approximation <przybliżyć ~NOM:vn
przy-|spieszać 6 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 62 to edit
po-|żąda|-nie 2 desire, lust <pożądać ~NOM:vn
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
mrówka 3 ant
z-|mrok 13 nightfall <mrok #done
przebacz|-enie 2 forgiveness <przebaczyć ~NOM:vn
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
grzebać 139 to rummage, to poke about; to bury =pogrzebać
konkret 9 hard fact, specific detail
ewakuować 62 to evacuate
żar|-ówka 3 light bulb <żar #|thing
dojrzewa|-nie 2 puberty; ripening <dojrzewać ~NOM:vn
po-|kroić 150 to cut up, to slice <kroić =kroić ~ASP:pf
prze-|kształcać 6 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf
po-|da|-ż 77 supply (in economics) <podać #to|give
hodować 11 to breed, to grow =wyhodować
wiewiórka 3 squirrel
serdecz|-ny 5 warm, hearty <serce ~ADJ:ny
ras|-ista 56 racist <rasa
kogut 479 cockerel, rooster
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
zezwalać 14 to permit, to allow <zezwolić =zezwolić
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
w-|skoczyć 81 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc
o-|mów|-ienie 2 discussion <omówić ~NOM:vn
po-|cieszać 14 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf
wy-|płacać 6 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
przeziębić 42 (się) to catch a cold =przeziębiać
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
za-|boleć 747 to hurt, to ache <boleć =boleć #starting
egzekwować 11 to enforce =wyegzekwować
Holender 460 Dutchman
pokora 230 humility
s-|chud|-nąć 346 to lose weight <chudnąć =chudnąć ~ASP:pf
sosna 348 pine, pine tree
do-|stosow|-ywać 52 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
na-|głośn|-ić 42 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
ekspresja 1 expression
szyld 24 shop sign, signboard
kelner 32 waiter
gardzić 166 to despise =wzgardzić
dziedzic 67 heir; squire
wy-|płacić 48 to pay out; to withdraw (cash) <płacić =wypłacać #out
po-|szerzać 6 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf
nie-|do-|rzecz|-ny 5 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
separ|-acja 1 separation (of a couple) <separować
fach 65 trade, profession
prze-|wid|-ywa|-nie 2 prediction, forecast <przewidywać ~NOM:vn
jeż 192 hedgehog
za-|klę|-cie 22 spell <zakląć ~NOM:vn
loka|-tor 32 tenant, resident <lokal #|one who
peron 4 platform (at a station)
dreszcz 68 shiver
za-|świadcz|-yć 81 to testify, certify <świadczyć =zaświadczać #done
nie-|prawd|-o-|podob|-ny 5 improbable, incredible <prawdopodobny ~ADJ:neg
szal 115 shawl, scarf
po-|jedna|-nie 2 reconciliation <pojednać ~NOM:vn
roz-|walać 14 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
po-|ślad|-ek 29 buttock <ślad #behind||thing
prezenter 32 presenter (TV, radio)
kroić 484 to cut, to slice =pokroić
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
czworo 409 four (children, or a mixed group)
ob-|jawiać 14 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
nazizm 4 Nazism
papryka 19 pepper (the vegetable); paprika
krwaw|-ienie 2 bleeding <krwawić ~NOM:vn
próżny 5 vain; empty
od-|zysk|-iwać 92 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
prestiż 68 prestige
za-|kwater|-ować 10 to accommodate, put up <kwatera #to a place
recepcja 1 reception (desk)
pędzić 107 to rush, to drive (cattle) =popędzić
ołów 542 lead (the metal)
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
z-|u-|żywać 6 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf
dynia 130 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
bliźn|-i 377 fellow man, neighbour (in the Bible) <bliski #near
sznur|-ek 29 string, cord <sznur ~DIM:m
kwalifikować 11 to qualify, to classify =zakwalifikować
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
syndrom 4 syndrome
wy-|rywać 6 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
do-|radz|-ić 142 to advise <radzić =doradzać #to someone
marynarz 35 sailor
o-|świadczać 125 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf
pedagogika 19 pedagogy
akwarium 49 aquarium, fish tank
bukiet 9 bouquet
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
prze-|lecieć 337 to fly over, to fly past <lecieć =przelatywać #across
gospodar|-ować 34 to manage, to run (a farm) <gospodarz =zagospodarować
bocz|-ek 21 bacon <bok ~DIM:m
przy-|wiąza|-nie 2 attachment <przywiązać ~NOM:vn
u-|dusić 103 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 2 exile, banishment <wygnać ~NOM:vn
nie-|równy 5 uneven, unequal <równy ~ADJ:neg
oliw|-ka 3 olive; baby oil <oliwa ~DIM:fn
u-|warunk|-ować 10 to condition, make dependent <warunek #make
drabina 7 ladder
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
uporać 84 (się) to deal with, to cope with
u-|proszcz|-enie 2 simplification <uprościć ~NOM:vn
współ-|za-|łoż|-yciel 133 co-founder <założyciel
względ|-ny 5 relative <wzgląd ~ADJ:ny
dokument|-ować 11 to document <dokument =udokumentować
z-|jawić 135 (się) to turn up, to appear <jawić =zjawiać #done
dech 412 breath
ciec 398 to flow, to leak
pion 4 vertical; department
pęknię|-cie 22 crack <pęknąć ~NOM:vn
roz-|ejm 4 truce #apart|take
krzyknąć 187 to shout, to cry out <krzyczeć =krzyczeć
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
za-|palać 6 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf
grad 24 hail
równ|-o-|u-|prawn|-ienie 2 equal rights <uprawnienie ~CMP:compound #equal|||right|(noun)
przy-|spiesz|-enie 2 acceleration <przyspieszyć ~NOM:vn
za-|świadcz|-enie 2 certificate <zaświadczyć ~NOM:vn
materac 506 mattress
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
u-|za-|sad|-n|-iać 6 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
par|-ówka 3 frankfurter, thin sausage <para #steam|thing
zwiedzić 44 to visit, to tour =zwiedzać
po-|większ|-enie 2 enlargement <powiększyć ~NOM:vn
pycha 185 pride, conceit; (food) yum!
o-|lewać 47 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
wrona 7 crow
zasypiać 41 to fall asleep <zasnąć =zasnąć
sam|-o-|bój|-ca 37 suicide (the person) <zabójca ~CMP:compound #self||killing
s-|prost|-ować 10 to correct, put right <prosty #make
ś-|ciskać 6 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
wy-|miot|-y 85 vomiting <wymiotować #out|throw
ząb|-ek 120 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|jawić 135 to display, to manifest <jawić =przejawiać #through
instalować 62 to install =zainstalować
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
za-|kwater|-owa|-nie 2 accommodation <zakwaterować ~NOM:vn
maksimum 49 maximum
osiemnaście 132 eighteen
roz-|mieszcz|-enie 2 distribution, layout <rozmieścić ~NOM:vn
ewidentny 0 evident, obvious
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
wy-|głaszać 6 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
aglomeracja 1 conurbation, metropolitan area
s-|chorz|-enie 2 ailment, condition <chory #done||(noun)
marchew 310 carrot, carrots
o-|calać 41 to save, rescue <ocalić =ocalić ~ASP:ipf
po-|gratulować 96 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 22 decision, outcome <rozstrzygnąć ~NOM:vn
spacer|-ować 34 to stroll, go for a walk <spacer
mentalny 0 mental
obrzydzić 44 to put (someone) off =obrzydzać
wał|-ek 29 roller; rolling pin <wał ~DIM:m
przy-|bliżać 6 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf
żar 25 glow, heat, embers
wy-|żyw|-ienie 2 board, food <wyżywić ~NOM:vn
s-|płacać 6 to pay off, to repay <spłacić =spłacić ~ASP:ipf
za-|mroz|-ić 91 to freeze (something) <mrozić =zamrażać #all over
zamiłowanie 2 passion, fondness
o-|patrzyć 16 to dress (a wound) <patrzeć =opatrywać #all around
klej 54 glue
o-|słabiać 6 to weaken <osłabić =osłabić ~ASP:ipf
krawat 233 tie, necktie
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
prze-|słuch|-iwać 92 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
wy-|daj|-ny 5 efficient, productive <wydać ~ADJ:ny
za-|budowa|-nie 2 building, farm building <zabudować ~NOM:vn
za-|kręcić 48 to turn, to spin; to turn off (a tap) <kręcić =kręcić ~ASP:pf
z-|nie-|czul|-ić 38 to anaesthetise, numb <czuły =znieczulać ~VRB:ić #make|not
wy-|czerp|-ywać 174 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
trzeźwy 5 sober; clear-headed
ananas 137 pineapple
precyzja 1 precision
nie-|obecny 0 absent <obecny ~ADJ:neg
pod-|kreśl|-enie 2 underlining; emphasis <podkreślić ~NOM:vn
bocian 86 stork
kielich 306 goblet, chalice
syrop 4 syrup
dyskryminować 163 to discriminate against
roz-|przestrzen|-ić 89 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
po-|modlić 580 (się) to pray <modlić =modlić ~ASP:pf
fałsz 54 falsehood
rozstrzygać 6 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
łoś 314 elk, moose
na-|kręcać 47 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 15 grape <wino ~CMP:compound #wine||cluster
plastyka 19 visual arts
numer|-ek 29 ticket with a number (in a queue) <numer ~DIM:m
izolować 11 to isolate; to insulate
w-|strząs|-nąć 172 to shake, to shock <trząść =wstrząsać #up|shake|(verb)
obrzydz|-enie 2 disgust <obrzydzić ~NOM:vn
brat|-anek 61 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 361 to hate <nienawidzić =nienawidzić ~ASP:pf
nagradzać 6 to reward, give a prize to <nagrodzić =nagrodzić
z-|nie-|czul|-enie 2 anaesthetic <znieczulić ~NOM:vn
wz-|nies|-ienie 2 hill, rise <wznieść ~NOM:vn
grusz|-ka 3 pear <grusza ~DIM:fn
ocet 533 vinegar
sześćdziesiąt 164 sixty
przebyć 149 to cover (a distance), to go through =przebywać
powtórz|-enie 2 repetition <powtórzyć ~NOM:vn
prze-|dłużać 6 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf
mroz|-ić 517 to freeze, to chill <mróz =zamrozić #|(verb)
o-|szal|-eć 249 to go wild, to rage; to be mad (about: za) <szaleć =szaleć ~ASP:pf
aktual|-izować 11 to update <aktualny =zaktualizować
ob-|ciążać 6 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
dwunast|-y 70 twelfth <dwanaście
dziewięćdziesiąt|-y 60 ninetieth <dziewięćdziesiąt
przezięb|-ienie 2 cold (the illness) <przeziębić ~NOM:vn
czternaście 132 fourteen
rebelia 1 rebellion
siedemnaście 132 seventeen
po-|sypać 126 to sprinkle <sypać =posypywać #all over
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc
wieprz|-ow|-ina 7 pork <wieprzowy #||(noun)
trzynast|-y 70 thirteenth <trzynaście
rozpraszać 6 to scatter, to disperse; to distract <rozproszyć =rozproszyć
szczot|-eczka 3 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
do-|słow|-ny 5 literal <słowo ~ADJ:ny #as far as
z-|walcz|-yć 16 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 40 to arouse interest <ciekawić =ciekawić ~ASP:pf
śliw|-ka 3 plum <śliwa ~DIM:fn
prze-|szuk|-iwać 92 to search (a place) <przeszukać =przeszukać ~ASP:ipf
s-|tłumić 40 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
siostrz|-eniec 200 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 170 bruise <siny #blue|thing
u-|czu|-l|-ić 38 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
płat 233 slice, flake, lobe
nit|-ka 3 thread <nić ~DIM:fn
nie-|prawidłowy 33 incorrect, irregular <prawidłowy ~ADJ:neg
krąż|-enie 2 circulation <krążyć ~NOM:vn
plaster 565 sticking plaster; slice
za-|czerpnąć 110 to draw, to scoop; to take (a breath) <czerpać =czerpać
nie-|czyn|-ny 5 closed, out of order <czynny ~ADJ:neg
ser|-nik 148 cheesecake <ser ~SFX:nik
stanowczy 30 firm, decisive
groza 215 horror, dread
s-|prost|-owa|-nie 2 correction (in print) <sprostować ~NOM:vn
porazić 91 to paralyse, to shock (electricity) =porażać
od-|kup|-ienie 2 redemption <odkupić ~NOM:vn
powikłanie 2 complication
zasłonić 243 to cover, to block (a view) =zasłaniać
wy-|ciec 353 to leak out <ciec =wyciekać #out
kucyk 170 ponytail; pony
łabędź 237 swan
błyskaw|-ica 26 flash of lightning <błyskać #|thing
o-|chrzcić 325 to baptise <chrzcić =chrzcić ~ASP:pf
za-|opiek|-ować 66 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
u-|zależ|-n|-iać 14 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|tocz|-ny 5 colloquial, everyday <toczyć ~ADJ:ny #along|roll
zięć 354 son-in-law
koordynować 11 to coordinate
s-|frustrować 97 to frustrate <frustrować =frustrować ~ASP:pf
do-|radzać 14 to advise <doradzić =doradzić ~ASP:ipf
u-|pokorz|-enie 2 humiliation <upokorzyć ~NOM:vn
kałuża 26 puddle
set|-ny 0 hundredth <sto ~ADJ:ny
po-|zb|-ywać 41 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf
na-|głośn|-ienie 2 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 104 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 96 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 80 previous, prior <przed #(faded)|before|(adjective)
psychiatria 1 psychiatry
wy-|czerpa|-nie 2 exhaustion <wyczerpać ~NOM:vn
rodzynka 3 raisin
za-|szczepić 40 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
zakon|-nik 17 monk <zakon ~SFX:nik
o-|gol|-ić 539 to shave <golić =golić ~ASP:pf
eksplodować 143 to explode
sporządzać 6 to draw up, to prepare, to make <sporządzić =sporządzić
paragon 4 receipt (from a till)
szal|-ik 20 scarf <szal ~DIM:m
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
strych 65 attic, loft
klamka 3 door handle
kasować 62 to validate (a ticket); to delete =skasować
podleg|-ły 75 subordinate <podlegać #|…-ed
odchylić 38 to tilt back; (się) to deviate =odchylać
klapek 120 flip-flop, slider
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
pchnąć 110 to push, to shove <pchać =pchać
jednoczyć 76 to unite, to unify =zjednoczyć
s-|kusić 641 to tempt <kusić =kusić ~ASP:pf
od-|puszczać 41 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 331 damp, moisture
za-|licz|-enie 2 pass, credit (at university) <zaliczyć ~NOM:vn
po-|słusz|-ny 5 obedient <słuchać ~ADJ:ny #after|listen
majonez 4 mayonnaise
u-|dogodn|-ienie 2 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 218 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 14 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
w-|strząsać 6 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
po-|być 252 to be, to stay (for a while) <być #a while
zrzeszenie 2 association
u-|stanawiać 6 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf
urojenie 2 delusion
Słowak 17 a Slovak
sześćdziesiąt|-y 60 sixtieth <sześćdziesiąt
woł|-ow|-ina 7 beef <wołowy #||(noun)
kleszcz 192 tick (the insect)
wy-|promować 10 to promote <promować =promować ~ASP:pf
pod-|po-|wiedz|-ieć 569 to prompt, to suggest <powiedzieć =podpowiadać #secretly
zadowalać 14 to satisfy, to please <zadowolić =zadowolić
z-|równ|-ać 31 to level, to equate; (się) to draw level (with: z) <równać =równać ~ASP:pf
magnes 4 magnet
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
rosół 194 clear chicken soup
trzysta 280 three hundred
modyfikować 11 to modify =zmodyfikować
dyskretny 5 discreet
wybacz|-enie 2 forgiveness <wybaczyć ~NOM:vn
po-|ćwiczyć 104 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf
przy-|zwyczajać 95 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
perfekcja 1 perfection
teść 354 father-in-law
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
prze-|tworzyć 175 to process, to convert <tworzyć =przetwarzać #over again
s-|późniać 14 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf
roz-|różn|-ienie 2 distinction <rozróżnić ~NOM:vn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
edukować 11 to educate
ob-|służ|-yć 16 to serve (customers) <służyć =obsługiwać #all around
pędzel 147 paintbrush
profesja 1 profession
dogodny 5 convenient, suitable
krocz|-yć 76 to stride <krok #|(verb)
kran 4 tap
wdzięk 13 charm, grace
komplikować 98 to complicate =skomplikować
indyk 74 turkey
sofa 7 sofa, couch
ingerować 34 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
demonstrować 11 to demonstrate =zademonstrować
jedenast|-y 70 eleventh <jedenaście
genet|-yka 19 genetics <gen #|-ics
weryfikować 11 to verify =zweryfikować
swędzieć 664 to itch
łaźnia 28 public baths
filiżanka 3 cup (for tea, coffee)
widły 713 pitchfork
leń 493 lazy person
transmitować 11 to broadcast, to transmit
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
szczotka 3 brush
ob-|jaśn|-ić 42 to explain, clarify <jasny =objaśniać ~VRB:ić #make
drzem|-ka 3 nap <drzemać ~NOM:ek
wiśnia 28 (sour) cherry, cherry tree
kreda 27 chalk
zaległy 75 overdue
ze-|mścić 768 (się) to take revenge <mścić =mścić ~ASP:pf
klasyfikować 11 to classify =sklasyfikować
gromada 27 group, bunch
łosoś 314 salmon
pozbawiać 6 to deprive (of something) <pozbawić =pozbawić
nie-|regul|-arny 5 irregular <regularny ~ADJ:neg
konstruować 62 to construct =skonstruować
za-|o-|patr|-ywać 52 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
błyskaw|-iczny 0 lightning-fast, instant <błyskawica ~ADJ:ny
za-|parkować 10 to park <parkować =parkować ~ASP:pf
wy-|równ|-ywać 52 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
wyzwalać 6 to liberate, to free, to release <wyzwolić =wyzwolić
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
po-|lep|-sz|-enie 2 improvement <polepszyć ~NOM:vn
wy-|sypać 126 to spill, to tip out <sypać =wysypywać #out
pożyczać 6 to lend; to borrow (from: od) <pożyczyć =pożyczyć
za-|wstydz|-ić 44 to put to shame; (się) to feel ashamed <wstydzić =wstydzić ~ASP:pf
z-|broj|-enie 2 arming; (plural) armaments <zbroić ~NOM:vn
na-|wróc|-enie 2 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 2 condition, conditioning <uwarunkować ~NOM:vn
gąbka 3 sponge
kołdra 263 duvet, quilt
w-|cielać 6 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf
kąpać 139 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 2 deviation <odchylić ~NOM:vn
kłódka 3 padlock
s-|kracać 6 to shorten, to cut short <skrócić =skrócić ~ASP:ipf
starczać 63 to be enough, to last <starczyć =starczyć
prze-|mieśc|-ić 72 to move, to shift <miejsce =przemieszczać #across||(verb)
trampek 197 canvas shoe, trainer
o-|grzać 246 to warm, to heat <grzać =ogrzewać
na-|bywać 6 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
dwukrotny 0 double, twofold
chłód 55 chill, coolness
gniazd|-ko 53 socket (for a plug); little nest <gniazdo ~DIM:fn
tar|-cie 22 friction <trzeć ~NOM:vn
po-|żał|-ować 66 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 18 lettuce
solidarny 5 loyal to each other, showing solidarity
krawiec 112 tailor
pod-|grzewać 6 to heat up <podgrzać =podgrzać ~ASP:ipf
wy-|miot|-ować 98 to vomit <wymioty =zwymiotować
piżama 7 pyjamas
za-|spokajać 6 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf
prze-|ście|r|-adło 109 sheet (on a bed) <ścierać ~CMP:compound #over|off|rub|thing for
sprząt|-aczka 3 cleaner (woman) <sprzątać #|woman
prze-|szuka|-nie 2 search <przeszukać ~NOM:vn
u-|miark|-owa|-nie 2 moderation <umiarkować ~NOM:vn
sandał 630 sandal
redukować 11 to reduce =zredukować
u-|nie-|waż|-n|-ienie 2 annulment <unieważnić ~NOM:vn
spierać 41 (się) to argue
kpić 232 to mock =zakpić
pielęgnować 11 to nurse, to tend
nafta 18 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 169 scissors <nóż #knife|little
w-|kręcić 48 to screw in; (informal) to wind up <kręcić =wkręcać #in
w-|ręczać 6 to hand over, to present <wręczyć =wręczyć ~ASP:ipf
wy-|mieszać 31 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 249 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
musztarda 27 mustard
budyń 386 blancmange, custard-like pudding
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
kelner|-ka 3 waitress <kelner ~SFX:fem
komponować 11 to compose =skomponować
wy-|syp|-ka 3 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
za-|żal|-enie 2 complaint <żal #(faded)||(noun)
fach|-owy 0 professional, expert <fach ~ADJ:owy
bandaż 371 bandage
fasol|-ka 3 beans (small), green beans <fasola ~DIM:fn
eksponować 11 to display, to emphasise =wyeksponować
sierp 58 sickle
kapeć 468 slipper
szpinak 13 spinach
upośledzenie 2 disability, impairment
furtka 3 gate, garden gate
po-|rozumiewać 41 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
mech 508 moss
u-|pokarzać 6 to humiliate <upokorzyć =upokorzyć ~ASP:ipf
jabłoń 129 apple tree <jabłko
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 2 explanation <objaśnić ~NOM:vn
zbyt|-ni 80 excessive <zbyt #|(adjective)
jaszczurka 3 lizard
gips 4 plaster (cast)
wy-|równa|-nie 2 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 21 abundance, comfort <dostać ~NOM:ek #enough|stand
za-|pał|-ka 3 match (to light a fire) <zapalić ~NOM:ek #starting|burn
z-|wlekać 41 to put off, to delay (with: z) <wlec #(faded)
galaret|-ka 3 jelly <galareta ~DIM:fn
barszcz 68 beetroot soup, borscht
o-|truć 134 to poison <truć =truć ~ASP:pf
wieprz 192 hog
osłaniać 6 to shield <osłonić =osłonić
wy-|walać 41 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf
sarna 631 roe deer
za-|sypać 126 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
pier|-nik 148 gingerbread <pieprz #pepper|thing
roze-|rwać 102 to tear apart; (się) to have some fun <rwać =rozrywać #apart
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
dżinsy 434 jeans
czar|-ować 34 to cast spells, to charm <czar =oczarować
konsekwentny 5 consistent
wy-|palać 47 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf
błękit 9 sky blue
ze-|mdl|-eć 249 to faint <mdleć =mdleć ~ASP:pf
o-|parz|-yć 16 to burn, to scald <parzyć =parzyć ~ASP:pf
od-|wieźć 244 to drive (someone) home or back <wieźć =odwozić #back
wierzba 7 willow
z-|jawiać 111 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
od-|suwać 47 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
kuchen|-ka 3 cooker, stove <kuchnia ~DIM:fn #kitchen
ketchup 4 ketchup
wy-|cierać 41 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
siedemdziesiąt|-y 60 seventieth <siedemdziesiąt
pięćset 332 five hundred
anonim 4 anonymous letter
grosz|-ek 21 peas; polka dot <groch ~DIM:m
brzoskwinia 130 peach
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
za-|program|-ować 10 to program <programować =programować ~ASP:pf
kopyto 105 hoof
na-|karmić 40 to feed; to breastfeed <karmić =karmić ~ASP:pf
aplikować 11 to apply (for: o)
mop 137 mop
za-|wieszać 6 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
meldować 98 to report; to register (an address) =zameldować
rzeź|-nik 17 butcher <rzeź ~SFX:nik
z-|wątpić 135 to doubt, to have doubts (about: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gaz
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
drapać 284 to scratch =podrapać
wy-|susz|-yć 16 to dry <suszyć =suszyć ~ASP:pf
wy-|prać 737 to wash (clothes) <prać =prać ~ASP:pf
o-|parz|-enie 2 burn, scald <oparzyć ~NOM:vn
grzebień 94 comb
hydraulik 17 plumber
za-|licz|-ka 3 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 164 seventy
sygnal|-izować 11 to signal <sygnał =zasygnalizować
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
braknąć 382 to be lacking, to run out =zabraknąć
tajemny 5 secret, arcane
osiemdziesiąt 164 eighty
stol|-arz 35 carpenter, joiner <stół ~SFX:arz
eksploatować 11 to exploit, to run (machines)
u-|przedzać 125 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf
wiercić 144 to drill; (się) to fidget =wywiercić
miel|-ony 101 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 62 to fund; to treat (someone to) =ufundować
hulaj|nog|-a 227 scooter, kick scooter <noga ~CMP:compound #run wild!
żubr 162 bison (European)
odsłaniać 6 to uncover, to reveal, to unveil <odsłonić =odsłonić
reklam|-acja 1 complaint (about goods) <reklamować
świerk 213 spruce
przy-|łączać 47 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf
wór 723 sack
miot|-ła 319 broom <mieść #sweep|thing for
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
przy-|wozić 254 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
od-|nawiać 6 to renew, to renovate <odnowić =odnowić ~ASP:ipf
wy-|po-|czą|-ć 736 to have a good rest =wypoczywać #to the end|(faded)|rest
wielbić 716 to adore, to worship
za-|twierdzać 6 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf
Ruś 265 Rus (the old East Slavic lands)
suwerenny 0 sovereign
lot|-nik 17 airman <lot ~SFX:nik
krzyż|-ować 11 to cross <krzyż =skrzyżować
teka 19 briefcase, portfolio
pieczarka 3 button mushroom
za-|imponować 66 to impress <imponować =imponować ~ASP:pf
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 208 to wipe, to dry <trzeć =wycierać #off
groch 65 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
żółt|-ko 53 (egg) yolk <żółty #|thing
od-|notow|-ywać 536 to note, to record <odnotować =odnotować ~ASP:ipf
manifestować 34 to demonstrate, to show =zamanifestować
mikro-|fal|-ówka 3 microwave oven <mikrofala #||thing
meld|-unek 21 report; registration (of address) <meldować ~NOM:ek
pępek 29 navel, belly button
ob-|alać 6 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf
spocząć 651 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
arbuz 180 watermelon
tulipan 137 tulip
szczypta 18 a pinch (of salt)
piętnast|-y 70 fifteenth <piętnaście
kasj|-er 32 cashier <kasa #|one who
rwać 625 to tear, to pluck =porwać
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
wy-|cier|-aczka 3 doormat; windscreen wiper <wycierać #off|rub|thing for
osiemdziesiąt|-y 60 eightieth <osiemdziesiąt
za-|apel|-ować 96 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
po-|dążyć 81 to follow, to head (for) <dążyć =podążać #off
rajstopy 78 tights
za-|bawiać 14 to entertain <zabawić =zabawić ~ASP:ipf
w-|skak|-iwać 726 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
Helsinki 169 Helsinki
sygnaliz|-acja 1 signalling, signals; traffic lights <sygnalizować
gołąb|-ek 197 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
ode-|tch|-nąć 121 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
brokuł 268 broccoli
archeologia 1 archaeology
za-|sil|-ić 38 to power, to supply, to feed <siła =zasilać #make||(verb)
łudzić 166 to delude; (się) to have illusions
za-|protest|-ować 96 to protest <protestować =protestować ~ASP:pf
mścić 518 (się) to take revenge =zemścić
morela 1 apricot
kichać 95 to sneeze =kichnąć
za-|skarż|-yć 16 to challenge (a ruling), to appeal against <skarżyć =skarżyć ~ASP:pf
po-|wierzać 6 to entrust <powierzyć =powierzyć ~ASP:ipf
siostrz|-enica 26 niece (a sister’s daughter) <siostra #sister|daughter of
blondyn 64 blond man
tysięcz|-ny 0 thousandth <tysiąc ~ADJ:ny
okulista 56 eye doctor
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
za-|mraż|-arka 3 freezer <zamrażać ~SFX:tool
wy-|kąpać 733 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
liz|-ak 148 lollipop <lizać #|thing
prze-|kręcić 48 to turn; to twist (words) <kręcić =przekręcać #past
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
u-|czu|-l|-enie 2 allergy <uczulić ~NOM:vn
po-|kłócić 577 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf
mandarynka 3 mandarin, tangerine
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
s-|kłamać 640 to lie, tell lies <kłamać =kłamać ~ASP:pf
stabil|-izować 11 to stabilise <stabilny =ustabilizować
żur|-ek 21 sour rye soup <żur ~DIM:m
Himalaje 224 the Himalayas
pod-|palać 47 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf
integrować 11 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 34 to herald, to announce #down|tell
borówka 3 blueberry; lingonberry
za-|nie-|db|-ywać 153 to neglect <zaniedbać =zaniedbać ~ASP:ipf
reklam|-ówka 3 plastic carrier bag; advert <reklama #|thing
teraź|-n|-iejszy 100 present, current <teraz #now
jaskółka 3 swallow (bird)
prasować 62 to iron =wyprasować
po-|myśl|-ny 5 favourable, successful <myśl ~ADJ:ny #according to|thought
wy-|kańczać 6 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf
narc|-iarz 35 skier <narta ~SFX:arz
z-|wy-|miot|-ować 66 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 168 gutter (on a roof)
kiwi 57 kiwi fruit
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
wazon 4 vase
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|chęt|-ny 5 reluctant, unwilling <chętny ~ADJ:neg
nie-|ruch|-omy 0 motionless <ruch #not||(adjective)
u-|smażyć 16 to fry <smażyć =smażyć ~ASP:pf
po-|pytać 151 to ask around <pytać #one by one
po-|wiad|-am|-iać 6 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
melon 137 melon
pietruszka 3 parsley; parsley root
migdał 268 almond
żen|-ić 358 (się) to get married (of a man) <żona =ożenić #|(verb)
konsultować 11 to consult =skonsultować
parz|-yć 73 to burn, to scald; to brew <para =oparzyć #|(verb)
rekrutować 11 to recruit =zrekrutować
zlecać 6 to commission, to assign, to order (work) <zlecić =zlecić
siedemset 637 seven hundred
dekorować 11 to decorate =udekorować
sporadyczny 0 sporadic, occasional
praw|-o-|sław|-ie 59 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory
prze-|chować 31 to store, to keep <chować =przechowywać #through
porażać 14 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 90 yard, courtyard <dwór #by
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
przy-|cisnąć 172 to press (down, against) <cisnąć =przyciskać #onto
strzykaw|-ka 3 syringe <strzykać ~NOM:ek
kalafior 229 cauliflower
chrapać 390 to snore
o-|późniać 6 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf
tkać 141 to weave =utkać
zarażać 14 to infect; (się) to catch (an illness) <zarazić =zarazić
dorsz 192 cod
pod-|wyższać 6 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf
osłonić 243 to shield =osłaniać
szew|-c 669 shoemaker <szyć #sew|one who
przy-|tyć 173 to put on weight <tyć =tyć #on
żeber|-ko 53 spare rib; little rib <żebro ~DIM:fn
u-|prawniać 113 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf
mundur|-ek 29 school uniform <mundur ~DIM:m
dziewięćdziesiąt 164 ninety
wy-|kreślić 38 to cross out; to plot <kreślić =wykreślać #out
tuńczyk 74 tuna
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formułować 62 to formulate, to word =sformułować
od-|liczyć 16 to count off; to deduct <liczyć =odliczać #away
wy-|przed|-ać 738 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell|(verb)
toast 82 toast (to somebody’s health)
rekomendować 11 to recommend =zarekomendować
lokować 11 to place, to invest =ulokować
po-|błogosławić 40 to bless <błogosławić =błogosławić ~ASP:pf
kisiel 266 thin fruit jelly, a starch dessert
od-|budow|-ywać 52 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
wy-|w-|nios|-k|-ować 97 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
pleść 566 to weave, to braid; to babble =zapleść
czterysta 280 four hundred
roz-|czarow|-ywać 623 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 423 to doze =zdrzemnąć
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
szlafrok 20 dressing gown
u-|szkadzać 6 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf
tankować 11 to fill up with petrol =zatankować
w-|liczyć 16 to include, to count in <liczyć =wliczać #in
łydka 3 calf (of the leg)
frustrować 226 to frustrate =sfrustrować
u-|praszczać 14 to simplify <uprościć =uprościć ~ASP:ipf
sur|-ówka 3 raw vegetable salad <surowy #|thing
do-|sta|-tecz|-ny 5 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
cukinia 1 courgette, zucchini
o-|cieplać 242 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf
administrować 11 to administer, to manage
przeciekać 113 to leak =przeciec
szarlotka 3 apple cake
tknąć 355 to touch (at all)
dziewiętnaście 431 nineteen
ś-|cierać 6 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
po-|ręcz 77 handrail, banister <ręka #along|hand
do-|pasow|-ywać 52 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
szesnast|-y 70 sixteenth <szesnaście
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 1 microwave <fala #tiny|wave
po-|lep|-sz|-ać 14 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czternast|-y 70 fourteenth <czternaście
pod-|grzać 246 to heat up <grzać =podgrzewać #up
spryt 9 cleverness, cunning
po-|rząd|-k|-ować 11 to tidy, to put in order <porządek =uporządkować
kufel 147 beer mug
różnicować 11 to differentiate, to diversify =zróżnicować
prze-|cen|-a 7 price cut, sale <cena #over again
u-|chwalać 47 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf
u-|pewniać 41 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf
od-|rywać 6 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 342 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
po-|zazdrośc|-ić 340 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
plaster|-ek 120 thin slice; small plaster <plaster ~DIM:m
konserwatyzm 4 conservatism
tulić 687 to cuddle =przytulić
fiolet 9 purple, violet
woj|-ować 34 to wage war <wojna
o-|świetlać 6 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf
roz-|śmiesz|-yć 104 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
kromka 3 slice (of bread)
roz-|rywać 6 to tear apart <rwać =rozerwać #apart
osiemnast|-y 70 eighteenth <osiemnaście
pięćdziesiąt|-y 60 fiftieth <pięćdziesiąt
zbyć 149 to brush off; to sell off =zbywać
za-|śmiać 339 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 29 bunch (of parsley, radishes) <pęk ~DIM:m
asystować 34 to assist
po-|zywać 47 to sue, to take to court <pozwać =pozwać ~ASP:ipf
po-|drapać 126 to scratch <drapać =drapać ~ASP:pf
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
wy-|nagradzać 6 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 187 (się) to have a nap <drzemać =drzemać
st|-o-|krot|-ka 3 daisy <sto ~CMP:compound #hundred||times|thing
za-|troszcz|-yć 104 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
bransoleta 18 bracelet (large), bangle
prze-|świetl|-ić 207 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
za-|burzać 14 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf
żaluzja 1 blind (on a window)
u-|waż|-ny 5 attentive, careful <uwaga ~ADJ:ny
na-|głaśniać 6 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf
na-|jem|-ca 37 tenant <nająć ~SFX:agent
z-|mielić 38 to grind, to mince <mielić =mielić ~ASP:pf
roz-|budow|-ywać 52 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
za-|truwać 6 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 11 to edit =zredagować
wy-|pożyczać 47 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
po-|skutk|-ować 96 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 35 bricklayer <mur ~SFX:arz
za-|mieść 362 to sweep up <mieść =zamiatać #all over
po-|rzecz|-ka 3 currant (red or black) <rzeka #along|river|thing
konduktor 32 ticket inspector, train guard
czub 58 crest, tuft
u-|polować 10 to hunt (for: na) <polować =polować ~ASP:pf
piecząt|-ka 3 rubber stamp, stamp <pieczęć ~DIM:fn
syn|-owa 177 daughter-in-law <syn #|(noun)
ś-|cisnąć 172 to squeeze <cisnąć =ściskać #together
żelaz|-ko 53 iron (for clothes) <żelazo ~DIM:fn
s-|puchnąć 248 to swell up <puchnąć =puchnąć ~ASP:pf
sum|-ować 11 to add up <suma =zsumować
wy-|tatuować 97 to tattoo <tatuować =tatuować ~ASP:pf
na-|kreślić 38 to sketch, to outline <kreślić =kreślić ~ASP:pf
za-|miatać 41 to sweep <zamieść =zamieść ~ASP:ipf
równ|-o-|czes|-ny 146 simultaneous <czas ~CMP:compound #equal||time
s-|kle|-ić 241 to glue together <kleić =kleić #together
regał 36 shelving unit, bookcase
machnąć 121 to wave <machać =machać
wy-|ciekać 113 to leak out <wyciec =wyciec ~ASP:ipf
za-|wiad|-am|-iać 14 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
s-|trawić 40 to digest <trawić =trawić ~ASP:pf
staran|-ny 5 careful, neat <starać ~ADJ:ny
prze-|kręcać 47 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
przedsiębiorczy 30 enterprising
kum 43 godfather of one’s child; crony
ulotny 5 fleeting
mdły 75 bland, insipid; sickly
syty 124 full, not hungry any more
komoda 88 chest of drawers
wiert|-arka 3 drill <wiercić ~SFX:tool
rodz|-ony 101 one’s own (brother, mother: by birth) <rodzić ~PART:ny
wz-|nawiać 47 to resume, to renew <wznowić =wznowić ~ASP:ipf
od-|separować 10 to separate <separować =separować #apart
z-|irytować 97 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
po-|smak|-ować 66 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
ob-|jaśniać 6 to explain, clarify <objaśnić =objaśnić ~ASP:ipf
rezerwować 62 to book, to reserve =zarezerwować
seler 229 celeriac, celery
siedemnast|-y 70 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
u-|bez-|pieczać 6 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf
u-|szyć 134 to sew <szyć =szyć ~ASP:pf
konsumować 62 to consume =skonsumować
emigrować 143 to emigrate =wyemigrować
osiemset 547 eight hundred
w-|kręcać 141 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 206 to come into bloom <kwitnąć =kwitnąć ~ASP:pf
zombi 363 zombie
wy-|silać 111 (się) to make an effort <wysilić =wysilić ~ASP:ipf
po-|spieszyć 104 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 84 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 125 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
trud|-n|-ić 684 (się) to do for a living <trud #||(verb)
mobilizować 11 to mobilise, to motivate =zmobilizować
przy-|wyk|-nąć 206 to get used to #to|used to|(verb)
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
pąk 20 bud (of a flower)
dziewiętnast|-y 70 nineteenth <dziewiętnaście
po-|nawiać 47 to renew, to repeat <ponowić =ponowić ~ASP:ipf
oszczędny 5 thrifty, economical
o-|puch|-lizna 138 swelling <opuchnąć #all around|swell|(noun)
bakłażan 137 aubergine, eggplant
dotować 154 to subsidise
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
za-|żart|-ować 96 to joke, to be kidding <żartować =żartować ~ASP:pf
wy-|słuch|-iwać 742 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 3 shoelace <sznurować #|thing
wy-|mierzać 6 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf
słój 642 large jar; ring (in wood)
sześćset 332 six hundred
chrzc|-iny 78 christening party <chrzcić #|(noun)
migrować 34 to migrate
śmigło 251 propeller
wdow|-iec 112 widower <wdowa #|man
herbat|-nik 170 plain biscuit (eaten with tea) <herbata ~SFX:nik
przy-|stosow|-ywać 52 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf
żywopłot 9 hedge
prze-|świetl|-enie 2 X-ray <prześwietlić ~NOM:vn
nie-|słuszny 5 wrong, unjustified <słuszny ~ADJ:neg
definitywny 0 definitive
schab 4 pork loin
kaszl|-eć 471 to cough <kaszel #|(verb)
po-|wędrować 96 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurzać 41 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf
brat|-anica 26 niece (a brother’s daughter) <brat #|daughter of
równoważyć 73 to balance, to offset =zrównoważyć
za-|syp|-ywać 153 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
prze-|ceniać 47 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf
za-|nie-|czyszczać 6 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf
czereśnia 28 sweet cherry
kożuch 186 sheepskin coat; skin (on milk)
przy-|tom|-ny 5 conscious, alert ~ADJ:ny #at|that
wyposażać 47 to equip, to fit out (with: w) <wyposażyć =wyposażyć
prze-|cen|-ić 89 to mark down; to overestimate <cenić =przeceniać #too much
w-|sypać 728 to pour in (flour, sugar) <sypać =wsypywać #in
od-|wilż 77 thaw <wilgoć #away|damp
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
za-|mrażać 6 to freeze (something) <zamrozić =zamrozić ~ASP:ipf
wlec 719 to drag
nie-|cierp|-liwy 33 impatient <cierpliwy ~ADJ:neg
ostatek 29 remnant, the last of
nie-|wątp|-liwy 33 undoubted <wątpliwy ~ADJ:neg
z-|niżać 41 to lower <zniżyć =zniżyć ~ASP:ipf
mdl|-eć 507 to faint, to feel faint <mdły =zemdleć ~VRB:eć
o-|krążać 14 to circle, go round <okrążyć =okrążyć ~ASP:ipf
rzodkiew|-ka 3 radish <rzodkiew ~DIM:fn
wy-|stygnąć 206 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
delegować 62 to delegate =oddelegować
firan|-ka 3 net curtain <firana ~DIM:fn
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy
ze-|żreć 770 to scoff, to gobble up <żreć =żreć ~ASP:pf
s-|kalecz|-yć 16 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
puchnąć 615 to swell =spuchnąć
igr|-ać 41 to toy (with), to trifle <gra #|(verb)
obrzydzać 63 to put (someone) off <obrzydzić =obrzydzić
przebaczać 14 to forgive <przebaczyć =przebaczyć
spowiadać 41 to hear confession; (się) to confess =wyspowiadać
przy-|śn|-ić 256 (się) to appear in a dream <śnić =śnić ~ASP:pf
wątrób|-ka 3 liver (as food) <wątroba ~DIM:fn
gnać 443 to race, rush; to drive (cattle)
twaróg 209 curd cheese, white cheese
za-|gotow|-ać 10 to bring to the boil <gotować =gotować #starting
śliwa 7 plum tree
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
modernizować 515 to modernise =zmodernizować
wy-|kład|-zina 7 fitted carpet, floor covering <wykładać #all over|lay|thing
o-|panow|-ywać 193 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf
adaptować 11 to adapt, to convert
stygnąć 312 to cool down, go cold =wystygnąć
dystrybuować 163 to distribute
na-|pinać 6 to tighten, tense <napiąć =napiąć ~ASP:ipf
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 7 margarine
kląć 476 to swear, to curse =zakląć
kopyt|-ko 53 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 741 (się) to make an effort <siła =wysilać #to the end||(verb)
korespondować 34 to correspond
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
wściekać 95 (się) to get furious <wściec =wściec
prze-|chow|-alnia 28 left-luggage office <przechować ~SFX:place #through|keep
na-|ślad|-owa|-nie 322 imitation <naśladować ~NOM:vn
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
za-|dłużać 41 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf
sunąć 334 to glide, to slide
pod-|wieczor|-ek 572 afternoon tea, a snack before evening <wieczór #towards|evening|thing
przy-|należ|-ny 0 belonging, due <należeć ~ADJ:ny #to
angina 7 tonsillitis
czołgać 14 (się) to crawl
konserwować 11 to preserve, to maintain =zakonserwować
rog|-al|-ik 170 croissant, crescent roll <róg ~DIM:m #horn|thing
soczewica 26 lentils
zderzać 14 (się) to collide, to crash (with: z) <zderzyć =zderzyć
szwagier|-ka 3 sister-in-law <szwagier ~SFX:fem
sytuować 11 to situate, to locate =usytuować
ob-|win|-ić 89 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
błysnąć 378 to flash <błyskać =błyskać
wydarzać 63 (się) to happen, to occur <wydarzyć =wydarzyć
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
lokalizować 11 to locate, to pinpoint =zlokalizować
odchylać 6 to tilt back; (się) to deviate <odchylić =odchylić
kaleka 19 cripple (offensive), disabled person
kichnąć 121 to sneeze <kichać =kichać
za-|szok|-ować 97 to shock <szokować =szokować ~ASP:pf
pod-|po-|rządkow|-ywać 193 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf
pęk 13 bundle, bunch
Galia 1 Gaul
dziewięćset 430 nine hundred
po-|wiać 339 to blow (of the wind) <wiać =wiać ~ASP:pf
w-|kręt 171 screw (for wood) <wkręcić #in|turn
wy-|strzel|-iwać 743 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
chrzcić 391 to baptise =ochrzcić
za-|świecić 759 to switch on (a light); to light up <świecić =świecić #starting
niknąć 527 to fade, to disappear =zniknąć
prze-|czuwać 111 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
z-|nie-|czulać 113 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|spowiadać 84 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
galareta 18 aspic, jelly
zb|-ywać 242 to brush off; to sell off <zbyć =zbyć ~ASP:ipf
za-|tęsknić 256 to start to miss (someone) <tęsknić =tęsknić ~ASP:pf
za-|trząść 760 to shake <trząść =trząść ~ASP:pf
po-|gardzać 47 to scorn <pogardzić =pogardzić ~ASP:ipf
prze-|waż|-yć 104 to tip the balance, to prevail <ważyć =przeważać #past
kalecz|-yć 465 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
spostrzegać 47 to notice, spot <spostrzec =spostrzec
cielę 160 calf
za-|strzegać 111 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
wy-|przedawać 739 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
tytułować 62 to title, to give a title to =zatytułować
buchać 118 to burst out, to belch <buchnąć =buchnąć
grejpfrut 449 grapefruit
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
po-|gardzić 142 to scorn <gardzić =pogardzać #done
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 5 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
rezydować 34 to reside
przy-|ciskać 47 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
kareta 18 carriage, coach
z-|dążać 125 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
nakleić 241 to stick on =naklejać
grusza 26 pear tree
w-|tyk|-ać 14 to stick in, to insert =wetknąć #in|stick|(verb)
po-|now|-ić 152 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
mleć 514 to grind (rare for mielić) =zemleć
pojemny 5 capacious, roomy
sprzeczać 63 (się) to bicker
humanistyka 19 the humanities
ziewać 41 to yawn =ziewnąć
s-|kalecz|-enie 2 cut, small wound <skaleczyć ~NOM:vn
ciskać 41 to hurl
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
od-|kurz|-yć 16 to vacuum, to dust <kurz =odkurzać #away||(verb)
cielęc|-ina 7 veal <cielę #|(noun)
bagietka 3 baguette
chwiać 393 to shake, sway; (się) to wobble
prze-|budow|-ywać 153 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
o-|puchnąć 248 to swell up <puchnąć =puchnąć #all around
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
ście|r|-ka 3 cloth, dishcloth <ścierać ~CMP:compound #off|rub
hucz|-ny 5 grand, lively (of a party) <huk ~ADJ:ny #loud noise
s-|treszczać 41 to summarise <streścić =streścić ~ASP:ipf
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
kreślić 293 to draw, to sketch =nakreślić
kefir 25 kefir (a fermented milk drink)
po-|ganiać 95 to chase off; to hurry (someone) along <pogonić =pogonić ~ASP:ipf
po-|zmywać 324 to do the washing-up <zmywać =zmywać ~ASP:pf
do-|praw|-ić 417 to season (food) <prawić =doprawiać #extra|make right|(verb)
o-|patr|-ywać 153 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
u-|nie-|waż|-n|-iać 41 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny #not|down|drag
u-|gośc|-ić 72 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 744 to derive; (się) to come (from: z) <wywodzić =wywodzić #out
konfrontować 62 to confront, to compare =skonfrontować
wy-|pracow|-ywać 153 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 81 to lower <niski =zniżać ~VRB:ić #down
rekonstruować 62 to reconstruct =zrekonstruować
bieg|-acz|-ka 3 runner (woman) <biegacz ~SFX:fem
naklejać 141 to stick on <nakleić =nakleić
mak|-owiec 239 poppy-seed cake <mak #|thing
podziewać 63 (się) to get to, to be (where?) <podziać =podziać
po-|ślubiać 111 to marry, to wed <poślubić =poślubić ~ASP:ipf
błyskać 118 to flash =błysnąć
roz-|mieszczać 47 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf
u-|tkać 31 to weave <tkać =tkać ~ASP:pf
zbawiać 95 to save, to redeem <zbawić =zbawić
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
wy-|egzekwować 66 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
za-|walać 95 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf
przy-|piln|-ować 66 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf
wz-|bronić 746 to forbid (formal) <bronić =wzbraniać #up
wy-|wiercić 48 to drill (a hole) <wiercić =wiercić #out
komercja 1 commercialism
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
na-|sunąć 321 (się) to come to mind; to pull over <sunąć =nasuwać #onto
po-|instruować 97 to instruct <instruować =instruować ~ASP:pf
za-|prze-|stawać 755 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 8 sorrow, grief
kąsać 95 to bite
na-|pędzić 142 to drive; to give (someone a fright) <pędzić =napędzać #onto
od-|wozić 538 to drive (someone) home or back <odwieźć =odwieźć ~ASP:ipf
prze-|świetlać 141 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
wy-|najd|-ować 295 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
u-|z-|brajać 47 to arm; to equip <uzbroić =uzbroić ~ASP:ipf
przy-|szykować 97 to prepare, to get ready <szykować =szykować ~ASP:pf
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 41 to banish, drive out <wygnać =wygnać ~ASP:ipf
garnąć 438 (się) to cling (to), to be drawn (to)
grodzić 451 to fence =ogrodzić
za-|świadczać 118 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf
przestrzec 338 to warn (against: przed) =przestrzegać
feminista 56 feminist (a man)
we-|tk|-nąć 110 to stick in, to insert <wtykać =wtykać #in|stick|(verb)
za-|tweet|-ować 96 to tweet <tweetować =tweetować ~ASP:pf
sondować 98 to probe, to sound out =wysondować
prze-|dłuż|-acz 51 extension lead <przedłużać ~SFX:tool #past|long
po-|syp|-ywać 218 to sprinkle <posypać =posypać ~ASP:ipf
z-|nowelizować 97 to amend (a law) <nowelizować =nowelizować ~ASP:pf
tatuować 154 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 handmade, handwritten <własny ~CMP:compound #own||hand
prędki 131 quick
agrest 82 gooseberry
wz-|broni|-ony 101 forbidden (on signs) <wzbronić ~PART:ny
widny 5 bright, well lit
instruować 154 to instruct =poinstruować
wz-|gardzić 361 to despise <gardzić =gardzić ~ASP:pf
wy-|kreślać 47 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
żur 25 sour rye soup
wy-|prasować 97 to iron <prasować =prasować ~ASP:pf
rzodkiew 629 radish, daikon
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
transformować 267 to transform
w-|syp|-ywać 729 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
od-|żyw|-ić 40 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 91 to defrost, to thaw <mrozić =rozmrażać #un-
o-|świecać 95 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
na-|boż|-ny 5 pious <bóg ~ADJ:ny #on|God
po-|sol|-ić 283 to salt <solić =solić ~ASP:pf
firana 7 curtain (long)
wy-|syp|-ywać 174 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 63 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|kombinować 96 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
urażać 63 to offend, to hurt <urazić =urazić
za-|po-|czątkow|-ywać 754 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
za-|machnąć 187 (się) to swing (at) <machać #behind
kas|-ownik 20 ticket validator <kasować ~SFX:nik
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
po-|pędzić 326 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf
nastrajać 63 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 603 to have a bite, to snack <kąsać #a little
ś-|ciekać 118 to drip, to run down <ciec =ściec #down
za-|manifestować 66 to demonstrate, to show <manifestować =manifestować ~ASP:pf
przy-|rastać 63 to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
od-|cedzić 326 to strain, to drain (pasta) <cedzić =odcedzać #away
za-|kpić 256 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 118 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 41 to infect, to contaminate <zakazić =zakazić
czepić 277 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <miara ~ADJ:ny #not||measure
separować 163 to separate =odseparować
po-|siać 583 to sow, to spread <siać =siać ~ASP:pf
ze-|mleć 766 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
po-|sil|-ić 584 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
za-|meldowa|-nie 322 registration of residence <zameldować ~NOM:vn
suwać 63 to slide, to shuffle <sunąć
sznur|-ować 154 to lace up <sznur =zasznurować
roz-|mrażać 95 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf
buchnąć 187 to burst out, to belch =buchać
nowelizować 528 to amend (a law) =znowelizować
rehabilitować 618 to rehabilitate =zrehabilitować
do-|kańczać 111 to finish, to complete <dokończyć =dokończyć ~ASP:ipf
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
dozwalać 63 to allow, to permit <dozwolić =dozwolić
strzykać 63 to squirt; to twinge
plunąć 321 to spit <pluć =pluć
do-|prawiać 141 to season (food) <doprawić =doprawić ~ASP:ipf
ziewnąć 121 to yawn <ziewać =ziewać
za-|budow|-ywać 153 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
wryty 60 (jak wryty) rooted to the spot
za-|pleść 362 to braid, to weave <pleść =pleść ~ASP:pf
po-|silać 63 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf
na-|wyk|-nąć 206 to get used to =nawykać #into the habit|used to|(verb)
od-|cedzać 95 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 97 to lace up <sznurować =sznurować ~ASP:pf
o-|podatkow|-ywać 218 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
imigrować 226 to immigrate
wy-|sondować 96 to probe, to sound out <sondować =sondować ~ASP:pf
wy-|klin|-ać 63 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
od-|działać 151 to affect, to have an effect (on: na) <oddziaływać =oddziaływać
prze-|gapiać 63 to miss, to overlook <przegapić =przegapić ~ASP:ipf
przy-|rosnąć 609 to grow onto, to stick <rosnąć =przyrastać #onto
o-|gradzać 95 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
zaćmiewać 63 to eclipse, outshine <zaćmić =zaćmić
cedzić 272 to strain; to drawl
na-|wykać 63 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wodz|-ić 272 to lead round, to outline <wodzić #around
postrzec 338 to perceive =postrzegać
prywat|-yzować 600 to privatise <prywatny =sprywatyzować
przeważny 0 predominant
przeziębiać 63 (się) to catch a cold <przeziębić =przeziębić
ś-|ciec 353 to drip, to run down <ściekać =ściekać
`,
families: `
wyjście 22
wejście 22
przejście 22
podejście 22
wschód 55
zachód 55
przychód 55
dochód 55
schody 85
obchody 85
chodnik 20
przechodzień 778
pochodzenie 2
wyjazd 93
przyjazd 93
odjazd 93
dojazd 93
przejazd 93
zjazd 93
wjazd 93
objazd 93
najazd 93
pojazd 93
jazda 297
zajazd 93
podjazd 93
wniosek 21
donos 4
przenośnia 28
przenośny 0
nosze 779
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 364
pisarz 35
pisemny 0
rękopis 4
czasopismo 364
popis 4
zadanie 2
zdanie 2
wydanie 2
podanie 2
dodatek 21
wydatek 21
sprzedaż 77
dane 780
sprzedawca 37
nadawca 37
podatek 21
wydawca 37
przydatny 5
układ 24
wykład 24
przekład 24
zakład 24
skład 24
rozkład 24
wkład 24
przykład 24
wykładowca 37
zakładka 3
okładka 3
odpowiedź 176
opowiadanie 2
rozmowa 69
zamówienie 2
wymowa 69
umowa 69
wypowiedź 176
zapowiedź 176
mowa 69
zmowa 69
wymówka 3
wybory 85
zbiór 71
odbiór 71
ubranie 2
przebranie 2
odbiorca 37
zebranie 2
powstanie 2
postój 365
stan 4
stanowisko 50
rozstanie 2
odkrycie 22
pokrywka 3
kryjówka 3
napój 87
picie 22
pijany 0
pijak 17
napiwek 21
przeżycie 22
żywy 33
żywność 8
użytkownik 17
odbicie 22
rozbitek 61
zabójca 37
boisko 50
przebój 87
podbój 87
nabój 365
wybój 87
dowód 55
przewód 55
przewodnik 17
bezprzewodowy 0
rozwód 55
zawód 55
powód 55
wprowadzenie 2
przeprowadzka 3
zawody 85
zawodnik 17
wojewoda 781
województwo 15
myśl 782
pomysł 136
wymysł 136
przemysł 136
domysł 136
namysł 136
zmysł 136
umysł 136
bezmyślny 0
przesyłka 3
wysyłka 3
poseł 783
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 28
płynny 5
wyciąg 13
ciąg 13
przeciąg 13
ściąga 46
czytanie 2
czytelnik 17
czytelnia 28
czytelny 5
nieczytelny 5
robota 275
robotnik 17
zarobki 351
wyrób 199
przeróbka 3
podróbka 3
wygląd 24
przegląd 24
przeglądarka 3
pogląd 24
światopogląd 24
wgląd 24
zakupy 85
wykup 4
kupiec 112
przekupny 0
okup 4
uczeń 784
nauka 19
naukowiec 112
uczelnia 28
nauczka 3
mydło 109
zmywarka 3
myjnia 28
umywalka 3
mycie 22
przesiadka 3
osiedle 247
posiedzenie 2
siedzenie 2
siedziba 7
posada 27
zasada 27
przesada 27
obsada 27
osada 27
osad 24
sad 24
postawa 7
wystawa 7
przedstawienie 2
przedstawiciel 133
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
ustępstwo 15
odstęp 4
dostęp 4
dostępny 5
podstęp 4
podstępny 5
przestępca 37
przestępstwo 15
przestępny 0
bieg 13
przebieg 13
zbieg 145
zabieg 13
obieg 13
ubiegły 75
biegacz 35
biegły 123
biegun 58
biegunka 3
rzut 9
rzutnik 20
wyrzut 9
odrzutowiec 239
zarzut 9
narzuta 18
przerzutka 3
rozrzutny 5
zrzutka 3
wypadek 21
przypadek 29
przypadkowy 0
spadek 21
upadek 21
wpadka 3
napad 24
odpady 85
opady 85
spadochron 4
powrót 178
zwrot 9
zwrotka 3
zwrotnik 20
odwrót 178
odwrotny 0
przewrót 178
wywrotka 3
zawrót 178
obrót 178
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 3
nalewka 3
polewa 7
ulewa 7
lejek 29
utrzymanie 2
zajęcie 22
przyjęcie 22
przyjemny 5
przyjemność 8
wyjątek 21
pojęcie 22
pojemnik 20
ujemny 0
wynajem 785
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
ułamek 29
odłamek 29
przełom 4
załamanie 2
włamanie 2
włamywacz 35
odcinek 29
wycinek 29
przecinek 29
cięcie 22
związek 21
rozwiązanie 2
obowiązek 21
obowiązkowy 0
więzień 786
więzienie 2
więź 176
wiązanka 3
połączenie 2
włącznik 20
załącznik 20
łącznik 20
łącze 90
podział 36
oddział 36
wydział 36
rozdział 36
przedział 36
przydział 36
udział 36
dział 36
działka 3
dzielnica 26
zmiana 7
zmienny 5
zamiana 7
zamiennik 20
wymiana 7
odmiana 7
przemiana 7
waga 46
uwaga 46
odwaga 46
odważny 5
przewaga 46
powaga 46
poważny 5
równowaga 46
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
znaczek 29
odznaka 19
oznaka 19
jednoznaczny 0
wspomnienie 2
upominek 21
niezapomniany 0
pomnik 20
pamięć 8
pamiątka 3
pamiętnik 20
prawy 33
prawo 15
prawda 27
prawnik 17
poprawny 5
sprawny 5
poprawka 3
naprawa 7
sprawa 7
sprawca 37
wyprawa 7
przyprawa 7
odprawa 787
uprawa 7
oprawa 7
przeprawa 7
rozprawa 7
wprawa 7
ród 55
odrodzenie 2
rodzice 788
rodzina 7
rodzinny 0
rodzeństwo 15
rodzaj 54
naród 55
narodowy 0
przyroda 88
uroda 27
poród 55
rodak 17
gra 301
gracz 35
nagranie 2
wygrana 177
rozgrywka 3
dogrywka 3
początek 21
początkowy 0
początkujący 30
domek 21
domowy 0
domownik 17
bezdomny 0
domator 32
rączka 3
ręczny 0
ręcznik 20
rękaw 58
rękawiczka 3
nóżka 3
nożny 0
nogawka 3
głowa 69
główka 3
główny 5
łamigłówka 3
kawiarnia 28
kawka 3
kawowy 0
kawiarka 3
księga 344
książeczka 3
księgarnia 28
księgowy 0
księgowość 8
lód 55
lody 85
lodowisko 50
lodowaty 60
lodowiec 188
lodziarnia 28
wódka 3
wodny 0
wodnisty 70
podwodny 0
wodospad 24
piekarz 35
piekarnia 28
piekarnik 20
pieczywo 15
pieczony 101
lek 74
lekarstwo 15
młodość 8
młodzież 77
młodziutki 12
starość 8
starzec 789
staruszek 61
czysty 83
czystość 8
nieczysty 83
biel 191
białawy 0
białko 53
ziemia 790
ziemniak 269
ziemski 12
podziemny 0
cudzoziemiec 112
słońce 59
słoneczko 53
słoneczny 5
słonecznik 148
pracownik 17
pracownia 28
pracowity 124
pracodawca 37
bezrobotny 0
gotowanie 2
gotowany 0
gotówka 3
Polka 3
polszczyzna 138
kwiaciarnia 28
cukiernia 28
sypialnia 28
jadalnia 28
pralnia 28
poczekalnia 28
przebieralnia 28
wypożyczalnia 28
kopalnia 28
lotnisko 50
kąpielisko 50
targowisko 50
ognisko 50
schronisko 50
środowisko 50
psisko 50
kocisko 50
chłopisko 791
domisko 50
psina 792
pralka 3
drukarka 3
ładowarka 3
koparka 3
suszarka 3
wyszukiwarka 3
odkurzacz 51
otwieracz 51
zapalniczka 3
budzik 20
czajnik 20
kucharz 35
malarz 35
bramkarz 35
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 15
słuchacz 35
tłumacz 35
właściciel 133
kierowniczka 3
sprzedawczyni 189
koleżanka 3
przyjaciółka 3
królowa 177
Amerykanin 320
Amerykanka 3
Warszawiak 17
Krakowianin 158
Niemiec 112
mieszkaniec 200
Europejczyk 17
radość 8
wolność 8
szybkość 8
wysokość 8
ciemność 8
samotność 8
przeszłość 8
wiadomość 8
bogactwo 15
dzieciństwo 15
królestwo 15
państwo 15
małżeństwo 15
sąsiedztwo 15
lenistwo 15
kotek 197
piesek 197
stolik 20
kluczyk 20
kwiatek 120
okienko 53
piwko 53
kartka 3
łyżeczka 3
serduszko 53
jabłuszko 53
oczko 53
myszka 3
Janek 61
Gosia 161
Kuba 7
Ola 288
Basia 161
Zosia 161
Wojtek 61
Ania 161
mamusia 793
tatuś 794
pomidorowa 261
ogórkowa 261
grzybowa 261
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
brodaty 60
skrzydlaty 60
piaszczysty 70
mglisty 83
górzysty 83
gadatliwy 33
cierpliwy 33
płaczliwy 33
troskliwy 33
wątpliwy 33
jadalny 0
pitny 0
słyszalny 0
widoczny 5
niemożliwy 33
bezpieczny 5
niebezpieczny 5
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
najlepszy 100
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 30
latający 30
pracujący 30
zamknięty 60
otwarty 60
smażony 101
zepsuty 60
listonosz 35
śrubokręt 233
korkociąg 13
gwiazdozbiór 71
językoznawca 37
krwiodawca 37
Wielkanoc 77
wszechświat 795
popołudnie 59
przedpołudnie 59
przedwojenny 0
powojenny 0
przedszkole 247
przedpokój 336
przedmieście 22
podziemie 59
podręcznik 20
zagranica 26
zagraniczny 0
Pomorze 90
współpraca 26
współlokator 32
pradziadek 61
prawnuk 145
arcydzieło 287
nadwaga 46
nadgodziny 78
przeciwbólowy 0
mianownik 20
dopełniacz 51
celownik 20
biernik 20
narzędnik 20
miejscownik 20
wołacz 51
rzeczownik 20
czasownik 20
przymiotnik 20
przysłówek 29
zaimek 29
podmiot 9
przedmiot 9
`,
verbs: `
pytać pp=pytany pa=pytający ap=pytając
czekać pp=czekany pa=czekający
słuchać pp=słuchany
znać vn=znanie pp=znany ap=znając
mieć vn=mienie pp=miany pa=mający ap=mając
grać pp=grany pa=grający ap=grając
kochać vn=kochanie pp=kochany pa=kochający ap=kochając
wracać vn=wracanie pa=wracający ap=wracając
latać vn=latanie ap=latając
biegać vn=bieganie pa=biegający ap=biegając
pływać pa=pływający ap=pływając
śpiewać vn=śpiewanie pp=śpiewany
oglądać vn=oglądanie pp=oglądany pa=oglądający
odpoczywać vn=odpoczywanie pa=odpoczywający ap=odpoczywając
zamykać vn=zamykanie pp=zamykany pa=zamykający ap=zamykając
otwierać vn=otwieranie pp=otwierany pa=otwierający ap=otwierając
zaczynać vn=zaczynanie pa=zaczynający ap=zaczynając
pomagać vn=pomaganie pa=pomagający ap=pomagając
dać vn=danie pp=dany
umieć pa=umiejący ap=umiejąc
rozumieć vn=rozumienie pp=rozumiany pa=rozumiejący ap=rozumiejąc
jeść pp=jedzony
wiedzieć vn=wiedzenie pa=wiedzący ap=wiedząc
powiedzieć vn=powiedzenie pp=powiedziany
pracować vn=pracowanie
kupować vn=kupowanie pp=kupowany ap=kupując
studiować vn=studiowanie pp=studiowany pa=studiujący ap=studiując
dziękować vn=dziękowanie pa=dziękujący ap=dziękując
gotować pa=gotujący ap=gotując
budować vn=budowanie pa=budujący ap=budując
podróżować vn=podróżowanie pa=podróżujący ap=podróżując
potrzebować vn=potrzebowanie pa=potrzebujący ap=potrzebując
interesować vn=interesowanie pa=interesujący ap=interesując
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
myśleć vn=myślenie pa=myślący ap=myśląc
widzieć vn=widzenie pp=widziany pa=widzący ap=widząc
słyszeć vn=słyszenie pp=słyszany pa=słyszący ap=słysząc
uczyć vn=uczenie pp=uczony pa=uczący ap=ucząc
tańczyć vn=tańczenie pp=tańczony pa=tańczący ap=tańcząc
leżeć vn=leżenie pa=leżący ap=leżąc
chodzić vn=chodzenie ap=chodząc
jeździć vn=jeżdżenie pa=jeżdżący ap=jeżdżąc
płacić vn=płacenie pp=płacony pa=płacący ap=płacąc
prosić vn=proszenie pp=proszony pa=proszący ap=prosząc
nosić vn=noszenie pp=noszony pa=noszący ap=nosząc
wozić vn=wożenie pp=wożony pa=wożący ap=wożąc
siedzieć vn=siedzenie pa=siedzący ap=siedząc
stać vn=stanie pa=stojący ap=stojąc
bać_się vn=banie pa=bojący ap=bojąc
spać vn=spanie pa=śpiący ap=śpiąc
dzwonić vn=dzwonienie pa=dzwoniący ap=dzwoniąc
lecieć vn=lecenie pa=lecący ap=lecąc
musieć ap=musząc
woleć ap=woląc
wrócić vn=wrócenie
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
żyć pa=żyjący ap=żyjąc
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
podziękować vn=podziękowanie
zagrać pp=zagrany
polubić vn=polubienie pp=polubiony
pomyśleć vn=pomyślenie pp=pomyślany
usłyszeć vn=usłyszenie pp=usłyszany
zadzwonić vn=zadzwonienie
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
myślić vn=myślenie pa=myślący ap=myśląc
prowadzić vn=prowadzenie pp=prowadzony pa=prowadzący ap=prowadząc
patrzeć vn=patrzenie pa=patrzący ap=patrząc
rozmawiać vn=rozmawianie pa=rozmawiający ap=rozmawiając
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
przestać vn=przestanie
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
wychodzić vn=wychodzenie ap=wychodząc
wchodzić vn=wchodzenie ap=wchodząc
przychodzić vn=przychodzenie ap=przychodząc
odchodzić vn=odchodzenie ap=odchodząc
dochodzić vn=dochodzenie pp=dochodzony ap=dochodząc
przechodzić vn=przechodzenie ap=przechodząc
schodzić vn=schodzenie ap=schodząc
podchodzić vn=podchodzenie ap=podchodząc
zachodzić vn=zachodzenie ap=zachodząc
wschodzić vn=wschodzenie
rozchodzić vn=rozchodzenie ap=rozchodząc
nachodzić vn=nachodzenie ap=nachodząc
pochodzić vn=pochodzenie ap=pochodząc
wyjechać vn=wyjechanie
wyjeżdżać vn=wyjeżdżanie pa=wyjeżdżający ap=wyjeżdżając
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
donieść vn=doniesienie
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
odpowiedzieć vn=odpowiedzenie
odpowiadać vn=odpowiadanie pa=odpowiadający ap=odpowiadając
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
umówić vn=umówienie pp=umówiony
umawiać vn=umawianie pa=umawiający ap=umawiając
odmówić vn=odmówienie pp=odmówiony
odmawiać vn=odmawianie pp=odmawiany pa=odmawiający ap=odmawiając
namówić vn=namówienie pp=namówiony
namawiać vn=namawianie pp=namawiany pa=namawiający ap=namawiając
wymówić vn=wymówienie pp=wymówiony
wymawiać vn=wymawianie pp=wymawiany ap=wymawiając
omówić vn=omówienie pp=omówiony
omawiać vn=omawianie pp=omawiany pa=omawiający ap=omawiając
wmówić vn=wmówienie
wmawiać vn=wmawianie ap=wmawiając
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
wysadzać pp=wysadzany
osadzać pp=osadzany
obsadzać pp=obsadzany
zostawiać pp=zostawiany
zastąpić pp=zastąpiony
zastępować pp=zastępowany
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
zabiegać vn=zabieganie pa=zabiegający ap=zabiegając
napaść pp=napadnięty
napadać pp=napadany
zapaść pp=zapadnięty
opaść pp=opadnięty
powrócić vn=powrócenie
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
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
aczkolwiek although, albeit (formal)
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agresyw|-n|-ie aggressively <agresywny ~ADV:o
aha aha, I see; oh yes
aktualn|-ie currently, at present <aktualny ~ADV:o
aktywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
anonim|-ow|-o anonymously <anonimowy ~ADV:o
artyst|-yczn|-ie artistically <artystyczny ~ADV:o
atrakc|-yjn|-ie attractively <atrakcyjny ~ADV:o
autentyczn|-ie genuinely, really <autentyczny ~ADV:o
automat|-yczn|-ie automatically <automatyczny ~ADV:o
awar|-yjn|-ie in an emergency <awaryjny ~ADV:o
bad|-awcz|-o searchingly <badawczy ~ADV:o
bez-|kar|-n|-ie with impunity <bezkarny ~ADV:o
bez-|myśl|-n|-ie thoughtlessly <bezmyślny ~ADV:o
bez-|nadziej|-n|-ie hopelessly, awfully <beznadziejny ~ADV:o
bez-|piecz|-n|-ie safely, securely <bezpieczny ~ADV:o
bezpieczniej more safely
bezpośredniej more directly
bez-|po-|średni|-o directly, immediately <bezpośredni ~ADV:o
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
całk|-owic|-ie completely, entirely <całkowity ~ADV:o
cel|-n|-ie accurately, on target <celny ~ADV:o
cel|-ow|-o on purpose, deliberately <celowy ~ADV:o
centr|-aln|-ie centrally <centralny ~ADV:o
charytatywn|-ie for charity <charytatywny ~ADV:o
chem|-iczn|-ie chemically <chemiczny ~ADV:o
chociażby even if; at least, for example <chociaż
choler|-n|-ie damn, bloody (as in bloody good) <cholerny ~ADV:o
chwil|-ow|-o for the moment, temporarily <chwilowy ~ADV:o
chętniej =com chętnie
chłodniej more coolly
chłod|-n|-o coolly; (it’s) chilly <chłodny ~ADV:o
cich|-utk|-o very quietly <cichutki ~ADV:o
ciekaw|-ie interestingly; with interest <ciekawy ~ADV:o
ciekawiej more interestingly
cienk|-o thinly <cienki ~ADV:o
cieplej =com ciepło
cierp|-liw|-ie patiently <cierpliwy ~ADV:o
ciszej =com cicho
ciężej more hard
ciężk|-o hard; heavily; seriously (ill) <ciężki ~ADV:o
co|rocz|-n|-ie every year, annually <coroczny ~ADV:o
cud|-own|-ie wonderfully; miraculously <cudowny ~ADV:o
cyfr|-ow|-o digitally <cyfrowy ~ADV:o
czarn|-o in black; (na czarno) illegally <czarny ~ADV:o
czas|-ow|-o temporarily <czasowy ~ADV:o
czerwon|-o in red; red <czerwony ~ADV:o
czoł|-ow|-o head-on <czołowy ~ADV:o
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
dojrza|-l|-e maturely <dojrzały ~ADV:o
dokładn|-ie exactly, precisely; thoroughly <dokładny ~ADV:o
dokładniej more exactly
doskonal|-e perfectly, very well <doskonały ~ADV:o
do-|sta|-tecz|-n|-ie sufficiently <dostateczny ~ADV:o
do-|szczęt|-n|-ie completely (destroyed) <szczątek #to the end|scraps
do-|słow|-n|-ie literally, word for word <dosłowny ~ADV:o
do-|tych|czas so far, until now <czas ~CMP:compound #until|these|times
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
efektyw|-n|-ie effectively, efficiently <efektywny ~ADV:o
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
fajniej more nicely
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
gospodar|-cz|-o economically <gospodarczy ~ADV:o
gościn|-n|-ie as a guest; hospitably <gościnny ~ADV:o
graf|-iczn|-ie graphically <graficzny ~ADV:o
groź|-n|-ie dangerously, menacingly <groźny ~ADV:o
grub|-o thickly; (grubo ponad) well over <gruby ~ADV:o
grup|-ow|-o in a group <grupowy ~ADV:o
grzeczn|-ie politely, nicely <grzeczny ~ADV:o
gwałt|-own|-ie violently, suddenly, sharply <gwałtowny ~ADV:o
gęst|-o densely, thickly <gęsty ~ADV:o
gładk|-o smoothly <gładki ~ADV:o
głośniej =com głośno
głupiej more stupidly
głupi|-o stupidly; awkwardly <głupi ~ADV:o
głębiej more deeply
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
jaśniej more clearly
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
konkretniej more specifically
konsekwentn|-ie consistently <konsekwentny ~ADV:o
konstytuc|-yjn|-ie constitutionally <konstytucyjny ~ADV:o
korzyst|-n|-ie favourably <korzystny ~ADV:o
kosm|-iczn|-ie (colloquially) insanely, out of this world <kosmiczny ~ADV:o
kreatyw|-n|-ie creatively <kreatywny ~ADV:o
krw|-aw|-o with bloodshed, bloodily <krwawy ~ADV:o
krytycz|-n|-ie critically <krytyczny ~ADV:o
krócej more briefly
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
los|-ow|-o at random <losowy ~ADV:o
luź|-n|-o loosely; casually <luźny ~ADV:o
lżej more lightly
mag|-iczn|-ie magically <magiczny ~ADV:o
maksym|-aln|-ie as much as possible; at most <maksymalny ~ADV:o
marn|-ie poorly, miserably <marny ~ADV:o
mas|-ow|-o on a mass scale, in large numbers <masowy ~ADV:o
matematycz|-n|-ie mathematically <matematyczny ~ADV:o
mater|-ialn|-ie materially, financially <materialny ~ADV:o
mechan|-iczn|-ie mechanically <mechaniczny ~ADV:o
med|-ialn|-ie in the media <medialny ~ADV:o
medyczn|-ie medically <medyczny ~ADV:o
mentaln|-ie mentally <mentalny ~ADV:o
merytoryczn|-ie in substance, factually <merytoryczny ~ADV:o
mianowicie namely, that is
miejsc|-ow|-o locally, in places <miejscowy ~ADV:o
miesięcz|-n|-ie monthly, per month <miesięczny ~ADV:o
mil|-e pleasantly; (mile widziany) welcome <miły ~ADV:o
milej more pleasantly
militarn|-ie militarily <militarny ~ADV:o
minim|-aln|-ie minimally, very slightly <minimalny ~ADV:o
między|narod|-ow|-o internationally <międzynarodowy ~ADV:o
miękk|-o softly <miękki ~ADV:o
mił|-o nicely, pleasantly; (it is) nice <miły ~ADV:o
mocniej more strongly
moc|-n|-o strongly, hard, firmly <mocny ~ADV:o
mod|-n|-ie fashionably <modny ~ADV:o
mokr|-o (it’s) wet; wet <mokry ~ADV:o
moraln|-ie morally <moralny ~ADV:o
moż|-liw|-ie as … as possible; possibly <możliwy ~ADV:o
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
naj-|mniej the least <mało
najmocniej most strongly
najniżej most low
najpewniej most surely
najprawdopodobniej most probably
najprościej =sup prosto
najpóźniej =sup późno
najszybciej =sup szybko
najtaniej most cheaply
najtrudniej most hard
najwcześniej =sup wcześnie
najwidoczniej most apparently
najwięcej =sup dużo
najwyraźniej most clearly
najwyżej most highly
najzwyczajniej most simply
najłatwiej =sup łatwo
na-|przeciw opposite, towards <przeciw #on
na-|przód forward, ahead <przód #onto|front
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
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o
nie-|zwykl|-e extremely, unusually <niezwykły ~ADV:o
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nisk|-o low, low down <niski ~ADV:o
niżej more low
norm|-aln|-ie normally, as usual <normalny ~ADV:o
now|-o newly <nowy ~ADV:o
now|-o-|cześ|-n|-ie in a modern way <nowoczesny ~ADV:o
nud|-n|-o boringly; (it’s) boring <nudny ~ADV:o
obc|-o strange, like a stranger <obcy ~ADV:o
obecn|-ie currently, at present <obecny ~ADV:o
obiektywn|-ie objectively <obiektywny ~ADV:o
obojętn|-ie indifferently; no matter (who, what) <obojętny ~ADV:o
obo-|wiąz|-k|-ow|-o obligatorily, without fail <obowiązkowy ~ADV:o
ob-|raź|-liw|-ie offensively <obraźliwy ~ADV:o
obrzyd|-liw|-ie disgustingly <obrzydliwy ~ADV:o
obszern|-ie at length, extensively <obszerny ~ADV:o
od-|dziel|-n|-ie separately <oddzielny ~ADV:o
odkąd since, ever since, since when
od-|mien|-n|-ie differently <odmienny ~ADV:o
odpowiedniej more appropriately
odpowied|-ni|-o appropriately, accordingly; respectively <odpowiedni ~ADV:o
od-|po-|wiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
odrębn|-ie separately <odrębny ~ADV:o
od-|tąd from now on, since then #from|here
od-|waż|-n|-ie bravely, boldly <odważny ~ADV:o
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
oryginal|-n|-ie originally <oryginalny ~ADV:o
osob|-iśc|-ie personally, in person <osobisty ~ADV:o
ostatecz|-n|-ie finally, in the end, ultimately <ostateczny ~ADV:o
ostatni|-o recently, lately; last time <ostatni ~ADV:o
ostr|-o sharply, harshly <ostry ~ADV:o
ostrożn|-ie carefully <ostrożny ~ADV:o
oto here is, here are
otwar|-c|-ie openly, frankly <otwarty ~ADV:o
otóż well, now, you see <oto
owszem yes, certainly, indeed
patriot|-yczn|-ie patriotically <patriotyczny ~ADV:o
perfekc|-yjn|-ie perfectly <perfekcyjny ~ADV:o
personaln|-ie personally, by name <personalny ~ADV:o
pewniej more surely
pewn|-o surely, no doubt; (na pewno) certainly <pewny ~ADV:o
pełn|-o plenty, lots (of); full <pełny ~ADV:o
pierwot|-n|-ie originally <pierwotny ~ADV:o
piesz|-o on foot <pieszy ~ADV:o
piln|-ie urgently; diligently <pilny ~ADV:o
pion|-ow|-o vertically <pionowy ~ADV:o
pis|-em|-n|-ie in writing <pisemny ~ADV:o
po-|czą|-tk|-ow|-o initially, at first <początkowy ~ADV:o
po-|czą|-wszy (od) starting (from) <począć #(faded)|begin|having …-ed
podobn|-ie similarly, likewise <podobny ~ADV:o
pod-|stęp|-n|-ie by trickery, slyly <podstępny ~ADV:o
po-|dwój|-n|-ie doubly, twice over <podwójny ~ADV:o
po-|jedyn|-cz|-o one at a time, singly <pojedynczy ~ADV:o
pokoj|-ow|-o peacefully <pokojowy ~ADV:o
politycz|-n|-ie politically <polityczny ~ADV:o
po-|myśl|-n|-ie successfully, favourably <pomyślny ~ADV:o
ponadto moreover, furthermore, besides <ponad
poniekąd in a way
po-|now|-n|-ie again, once more <ponowny ~ADV:o
ponoć supposedly, reportedly
po-|praw|-n|-ie correctly <poprawny ~ADV:o
po-|przed|-ni|-o previously, before <poprzedni ~ADV:o
popularn|-ie popularly, commonly <popularny ~ADV:o
po-|rząd|-n|-ie properly, thoroughly; tidily <porządny ~ADV:o
po-|taj|-em|-n|-ie in secret <tajemny ~ADV:o #(faded)|secret
potencjal|-n|-ie potentially <potencjalny ~ADV:o
po-|tocz|-n|-ie colloquially <potoczny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej more seriously
powszechn|-ie commonly, widely, universally <powszechny ~ADV:o
pozorn|-ie seemingly, apparently <pozorny ~ADV:o
pozytywn|-ie positively <pozytywny ~ADV:o
połu|dni|-ow|-o south- (as in south-eastern) <południowy ~ADV:o
po-|średni|-o indirectly <pośredni ~ADV:o
po-|środk|-u in the middle <środek #in|middle
praktycz|-n|-ie practically, virtually; in practice <praktyczny ~ADV:o
prawd|-o-|podob|-n|-ie probably <prawdopodobny ~ADV:o
praw|-dz|-iw|-ie truly, genuinely <prawdziwy ~ADV:o
prawidłow|-o correctly, properly <prawidłowy ~ADV:o
praw|-n|-ie legally <prawny ~ADV:o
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
przyjemniej more pleasantly
przykr|-o sad, sorry (przykro mi: I’m sorry) <przykry ~ADV:o
przy-|kład|-ow|-o for example, for instance <przykładowy ~ADV:o
przy-|mus|-ow|-o forcibly, under compulsion <przymusowy ~ADV:o
przynajmniej at least <najmniej
przy-|pad|-k|-ow|-o by chance, accidentally <przypadkowy ~ADV:o
przy-|puszcz|-aln|-ie presumably <przypuszczać #to|let|-able
przyzwoic|-ie decently <przyzwoity ~ADV:o
prędk|-o quickly, fast, soon <prędki ~ADV:o
prędzej more quickly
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
rzeczyw|-iśc|-ie really, indeed, actually <rzeczywisty ~ADV:o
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
silniej more strongly
skoro since, given that; as soon as
skraj|-n|-ie extremely <skrajny ~ADV:o
skromn|-ie modestly <skromny ~ADV:o
skutecz|-n|-ie effectively, successfully <skuteczny ~ADV:o
skuteczniej more effectively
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
spokojniej more calmly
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
stosunkow|-o relatively, comparatively <stosunek
strasz|-n|-ie terribly, awfully <straszny ~ADV:o
strateg|-iczn|-ie strategically <strategiczny ~ADV:o
subteln|-ie subtly <subtelny ~ADV:o
such|-o dryly; (it’s) dry <suchy ~ADV:o
surow|-o severely, strictly <surowy ~ADV:o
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
szerzej more wide
szlachet|-n|-ie nobly <szlachetny ~ADV:o
sztucz|-n|-ie artificially <sztuczny ~ADV:o
sztywn|-o stiffly <sztywny ~ADV:o
szybciej =com szybko
słabiej more poorly
słab|-o poorly, not well; weakly <słaby ~ADV:o
słodk|-o sweetly <słodki ~ADV:o
słonecz|-n|-ie (it’s) sunny <słoneczny ~ADV:o
słuszn|-ie rightly, correctly <słuszny ~ADV:o
służ|-b|-ow|-o on business, officially <służbowy ~ADV:o
tajemni|-cz|-o mysteriously <tajemniczy ~ADV:o
taniej more cheaply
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
trudniej more hard
trudn|-o hard, difficult; too bad, never mind <trudny ~ADV:o
trwa|-l|-e permanently, durably <trwały ~ADV:o
trzeźw|-o soberly <trzeźwy ~ADV:o
trzy|krot|-n|-ie three times, threefold <trzy ~CMP:compound #three|times
turyst|-yczn|-ie as a tourist; in terms of tourism <turystyczny ~ADV:o
tu|-ż right, just (before, after, next to) <tu
tward|-o firmly, hard <twardy ~ADV:o
twór|-cz|-o creatively <twórczy ~ADV:o
tygodni|-ow|-o weekly, per week <tygodniowy ~ADV:o
tym|czas|-em meanwhile; but, yet <czas ~CMP:compound #this|time
tym|czas|-ow|-o temporarily, for the time being <tymczasowy ~ADV:o
typ|-ow|-o typically <typowy ~ADV:o
tędy this way
tęp|-o blankly, dully <tępy ~ADV:o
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
wygodniej more comfortably
wy-|ją|-tk|-ow|-o exceptionally, unusually <wyjątkowy ~ADV:o
wyraź|-n|-ie clearly, distinctly <wyraźny ~ADV:o
wyraźniej more clearly
wysoc|-e highly <wysoki ~ADV:o
wysok|-o high, highly <wysoki ~ADV:o
wy-|starcz|-ając|-o enough, sufficiently <wystarczający ~ADV:o
wyżej more highly
wzajemn|-ie mutually, each other, one another <wzajemny ~ADV:o
względ|-n|-ie relatively; alternatively, or <względny ~ADV:o
wów|czas then, at that time <czas ~CMP:compound #that|time
wąsk|-o narrowly <wąski ~ADV:o
własn|-o-|ręcz|-n|-ie with one’s own hands <własnoręczny ~ADV:o
właściw|-ie actually, in fact; properly <właściwy ~ADV:o
w-|łączn|-ie inclusive; including (with: z) <włączyć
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
z-|bro|-j|-n|-ie by force of arms <zbrojny ~ADV:o
zbyt|-ni|-o too much, excessively <zbytni ~ADV:o
z-|dal|-n|-ie remotely <zdalny ~ADV:o
zdrowiej more healthily
zdrow|-o healthily, soundly <zdrowy ~ADV:o
zewnętrz|-n|-ie externally, outwardly <zewnętrzny ~ADV:o
z-|god|-n|-ie in accordance (with: z); in harmony <zgodny ~ADV:o
zielon|-o in green; green <zielony ~ADV:o
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o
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
ściślej more strictly
ślep|-o blindly <ślepy ~ADV:o
śliczn|-ie beautifully, prettily <śliczny ~ADV:o
śmiert|-eln|-ie fatally, deadly, mortally <śmiertelny ~ADV:o
śmiesz|-n|-ie comically, ridiculously <śmieszny ~ADV:o
średni|-o on average; moderately, so-so <średni ~ADV:o
świadom|-ie consciously, deliberately, knowingly <świadomy ~ADV:o
świetn|-ie excellently, very well; great <świetny ~ADV:o
świeżej more freshly
śwież|-o freshly, newly <świeży ~ADV:o
świątecz|-n|-ie festively <świąteczny ~ADV:o
święc|-ie firmly (as in firmly convinced) <święty ~ADV:o
żałoś|-n|-ie pitifully, pathetically <żałosny ~ADV:o
ży|-ci|-ow|-o in life, in practical matters <życiowy ~ADV:o
żyw|-o briskly, vividly; live (in: na żywo) <żywy ~ADV:o
żółt|-o in yellow; yellow <żółty ~ADV:o
`,
prepositions: {
  odnośnie: { GEN: "regarding, with regard (to: do)" },
  ponad: { ACC: "above, over; more than", INS: "above, over; more than" },
  poniżej: { GEN: "below, under" },
  poprzez: { ACC: "through, by means of" },
  powyżej: { GEN: "above, over" },
  pośród: { GEN: "among, amid" },
  prócz: { GEN: "besides, except, apart from" },
  spoza: { GEN: "from outside, from beyond" },
  via: { NOM: "via" },
  wskutek: { GEN: "as a result of, because of" },
  zewnątrz: { GEN: "outside (in: na zewnątrz, z zewnątrz)" },
},
});

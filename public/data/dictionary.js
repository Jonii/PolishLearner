/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 6044 more common words, and tables for
   the 444 family words that had none

   Written by tools/dictionary/build.py. Do not change it by hand:
   change tools/dictionary/words.tsv and build again.

   Forms: Grammatical Dictionary of Polish (SGJP) through Morfeusz 2,
   © Zygmunt Saloni, Włodzimierz Gruszczyński, Marcin Woliński,
   Robert Wołosz, Danuta Skowrońska, Zbigniew Bronk; BSD licence.

   patterns   what each kind of word adds to its stem
              (0 nothing, - no such form, / variants)
   words      word, pattern number, meaning, <base =aspect partner
              #pieces; the commonest first
   families   word, pattern number; the meaning is in the family
   verbs      participles for the site's own verbs
   little     words that never change
   ═══════════════════════════════════════════════════════════════ */

PL.dictionary({
patterns: `
a|y i
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nf|a|a i i ę ą i o|e i om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
a|y i iejszy
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
a|ki cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
a|y y
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
a|y i szy
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm1|0|0 a owi a em u u|e y om y ami ach e
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em u u|e i om e ami ach e
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nn|um|um um um um um um um|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|e|e a u e em u e|a 0 om a ami ach a
a|ty ci
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
a|sty ści
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
a|ły li
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm3|0|0 u owi 0 em u u|e y om e ami ach e
a|sty ści stszy
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
a|i i
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nf|0|0 y y 0 ą y y|e y om e ami ach e
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
a|ły li lszy
npt|y||y 0 om y ami ach y
a|zy i
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
nn|e|e a u e em u e|a y om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
a|sny śni śniejszy
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nm2|0|0 a owi a iem u u|i ów om i ami ach i
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
a|ty ci tszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
npt|y||y ów om y ami ach y
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
a|ki cy szy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
a|ły li lejszy
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
q|ście|ście/stu stu stu ście/stu stu stu ście/stu
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nm1|0|0 a owi a em u u|e i om i ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
a|ony eni
a|sny śni
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dnięcie
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|wany|jący|jąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
q|ąt|ąt/ęciu ęciu ęciu ąt/ęciu ęciu ęciu ąt/ęciu
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
a|o o
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
npt|e||e 0 om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
a|y zy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
q|ć|ć/ciu ciu ciu ć/ciu ciu ciu ć/ciu
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
a|i i iejszy
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nm2|0|0 u owi 0 iem u u|i ów om i ami ach i
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm2|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
nf|0|0 i i 0 ą i i|e i om e ami ach e
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
a|gi dzy
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
npt|e||e i om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nn|o|o a u o em ze o|a 0 om a ami ach a
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
nf|a|a y y ę ą y o|e y om e ami ach e
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
q|e|e/u u u e/u u u e/u
vpf|jąć|ejmę ejmiesz ejmie ejmiemy ejmiecie ejmą|ejmij ejmijmy ejmijcie|jął jęła jęło jęli jęły|jęcie|jęty
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
nn|e|e a u e em u e|a i om a ami ach a
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły
vpf|ieć|ę isz i imy icie ą|ij ijmy ijcie|iał iała iało ieli iały|ienie|iany
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
nn|o|o a u o em zie o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
q|e|e ga gu e giem gu e
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nm2|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|0|0 y y 0 ą y y|y y om y ami ach y
a|y zi szy
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nn|no|no na nu no nem nie no|na en nom na nami nach na
a|sły śli ślejszy
nn|no|no na nu no nem nie no|na ien nom na nami nach na
npt|e||e ów om e ami ach e
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
nf|a|a i i ę ą i u|e 0 om e ami ach e
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi a em u u|e i om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nn|o|o a u o em u o|a ów om a ami ach a
nm1|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nf|ś|ś si si ś sią si si|si si siom si siami siach si
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
npt|a||a 0 om a ami ach a
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm2|0|0 a owi a em u u|e y om e ami ach e
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
nm2|0|0 a owi 0 iem u u|i ów om i ami ach i
q|anaście|anaście/unastu unastu unastu anaście/unastu unastu unastu anaście/unastu
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
npt|a||a ów om a ami ach a
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nm2|0|0 a owi 0 em ie ie|y ów om y ami ach y
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm2|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
a|ony eni eńszy
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|ciąć|tnę tniesz tnie tniemy tniecie tną|tnij tnijmy tnijcie|ciął cięła cięło cięli cięły|cięcie|cięty
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dnięcie|dnięty
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
q|y|y/ech ech em y/ech ema ech y/ech
q|ści|ści/stu stu stu ści/stu stu stu ści/stu
q|a|a/u u u a/u u u a/u
q|ćset|ćset/ciuset ciuset ciuset ćset/ciuset ciuset ciuset ćset/ciuset
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nf|sia|sia si si się sią si siu|sie ś/si siom sie siami siach sie
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|estoki ychstoków ymstokom estoki ymistokami ychstokach estoki
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
a|y zi =bledszy
a|ki cy =bliższy
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
nm2|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm2|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a u a em ie ie|i ów om ów ami ach i
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
vipf|ciąć|tnę tniesz tnie tniemy tniecie tną|tnij tnijmy tnijcie|ciął cięła cięło cięli cięły|cięcie|cięty|tnący|tnąc
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
nn|oło|oło oła ołu oło ołem ele oło|oła ół ołom oła ołami ołach oła
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
a|ki cy =dalszy
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nm1|eł|eł ła łu ła łem le le|li/ły łów łom ły/łów łami łach li/ły
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
nm2|0|0 a owi a em u u|y ów om y ami ach y
nm1|0|0 a owi a em zie u|owie ów om ów ami ach owie
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any|ejący
nm1|0|0 a owi a iem u u|i ów om i ami ach i
a|ki cy kszy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
nm2|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm3|0|0 u/a owi 0 em u u|e i om e ami ach e
nf|ąź|ąź ęzi ęzi ąź ęzią ęzi ęzi|ęzie ęzi ęziom ęzie ęziami ęziach ęzie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
a|ki cy =głębszy
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
npt|ki||ki ek kom ki kami kach ki
nm2|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|-|żący|żąc
q|adziesiąt|adziesiąt/udziesięciu udziesięciu udziesięciu adziesiąt/udziesięciu udziesięciu udziesięciu adziesiąt/udziesięciu
q|aset|aset/uset uset uset aset/uset uset uset aset/uset
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
nm1|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nm2|0|0 a/u owi 0 em u u|e i om e ami ach e
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nm2|0|0 a owi 0 em u u|e ów/y om e ami ach e
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dnięty
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
nm2|0|0 a/u owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
a|ki cy =niewiększy
a|zły źli gorszy
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
nn|e|e a u e em u e|a 0/y om a ami ach a
q|a|u/a/ie/aj u/óch u u/a/ie/óch u u/óch u/a/ie/aj
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
vpf|ciąć|etnę etniesz etnie etniemy etniecie etną|etnij etnijmy etnijcie|ciął cięła cięło cięli cięły|cięcie|cięty
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
a|j j
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
a|e e
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
nf|ca|ca cy cy cę cą cy co|ce iec com ce cami cach ce
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
nm2|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm2|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
nm2|óg|óg oga ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
nm3|0|0 y y 0 ą y y|e y om e ami ach e
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
nm2|0|0 a owi 0 em ze ze|y ów om y ami ach y
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie
nm2|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc
nm1|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
nm2|t|t t towi t tem cie cie|t t tom t tami tach t
nm3|0|0 0/u 0 0 0/em 0/ie 0/ie|0/y 0/ów 0 0/y 0 0 0/y
nf|ośba|ośba ośby ośbie ośbę ośbą ośbie ośbo|ośby óśb ośbom ośby ośbami ośbach ośby
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
a|zny źni źniejszy
vipf|nić|nię nisz ni nimy nicie nią|ń nijmy nijcie|nił niła niło nili niły|-|-|-|niąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
q|a|a/ej a/ej a/ej a/ej a/ej a/ej a/ej
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
npt|e||e ów om ów ami ach e
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
nm2|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|-|ząc
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm2|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|iel|iel la lowi la lem lu lu|le li lom li lami lach le
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|-|czący|cząc
nm2|0|0 a -owi 0/a em ie ie|y ów -om y ami ach y
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
a|chy si chszy
a|r r
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
a|ki cy =szerszy
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
nm1|a|a ego emu/0 ego ą 0 o|owie ów om ów ami ach owie
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
a|tenże ciż
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm2|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a owi a em u u|e i om i/e ami ach e
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm2|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
a|gi dzy ższy
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy czcie|kł kła kło kli kły
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
a|y i =ukochańszy
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
nm3|atr|atr atru atrowi atr atrem etrze etrze|atry atrów atrom atry atrami atrach atry
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|-|ejący|ejąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|ór|ór oru/ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm3|eń|eń nia niowi eń niem niu niu|nie niów niom nie niami niach nie
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|sły seł słom sły słami słach sły
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony|-|żąc
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
a|tek cy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło nęli/li ły|nięcie
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
npt|ry||ry ier rom ry rami rzech ry
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
npt|chy||chy ch chom chy chami szech chy
vpf|nąć|- - nie - - -|- - -|- - ło - -
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
nm2|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
a|smy śmi
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
vpf|ściąć|zetnę zetniesz zetnie zetniemy zetniecie zetną|zetnij zetnijmy zetnijcie|ściął ścięła ścięło ścięli ścięły|ścięcie|ścięty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nm2|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
nm2|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
a|zny źni
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
q|a|a/óch/ie óch u/óm a/óch/ie oma/iema/u óch a/óch/ie
q|em|em/miu miu miu em/miu miu miu em/miu
q|siem|siem/śmiu śmiu śmiu siem/śmiu śmiu śmiu siem/śmiu
q|ście|ście/stu stu stu ście/stu stu/stoma stu ście/stu
q|adzieścia|adzieścia/udziestu udziestu udziestu adzieścia/udziestu udziestu udziestu adzieścia/udziestu
q|o|o/u u u o/u u u o/u
q|ieście|ieście/ustu ustu ustu ieście/ustu ustu ustu ieście/ustu
q|emset|miuset/emset miuset miuset miuset/emset miuset miuset miuset/emset
q|siemset|siemset/śmiuset śmiuset śmiuset siemset/śmiuset śmiuset śmiuset siemset/śmiuset
q|ćset|ćset ciuset ciuset ćset ciuset ciuset ćset
q|a|a/u u u a/u u/oma u a/u
q|ę|ę/u u u ę/u u u ę/u
q|e|e u u e u u e
q|a|u/ie/a/aj u u u/ie/a u u u/ie/a/aj
q|o|o ga gu o giem gu o
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
nm2|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm2|0|0 a owi a em u u|e ów om e ami ach e
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nm1|ier|ier ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
nf|a|a iej iej ą ą iej a|ie ich im ie imi ich ie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|-|nący|nąc
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|iący|iąc
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
npt|ły||ły eł łom ły łami łach ły
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|leź leźmy leźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vipf|nąć|- - nie - - -|- - -|- - ło - -
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|wany|-|jąc
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|gnięcie|gnięty
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła ło nęli ły/nęły
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|-|jąc
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł eżarła/żarła eżarło eżarli eżarły/żarły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e y om e ami ach e
npt|e||e ych ym e ymi ych e
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
npt|i||i ów om i ami ach i
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
nm1|zec|zec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
nf|ia|ia i i ię ią i io|ie 0 iom ie iami iach ie
nm1|o|o a u o iem u o|a 0 om a ami ach a
nm2|a|a y ie ę ą ie o|y 0 om y ami ach y
nf|sia|sia si si się sią si siu|sie si/ś siom sie siami siach sie
nm1|ś|ś sia siowi sia siem siu siu|siowie siów siom siów siami siach siowie
nm3|at|at ata atowi at atem ecie ecie|aty atów atom aty atami atach aty
`,
words: `
wszystek 578 all, the whole
taki 12 such, like this; so
inny 0 other, another, different
raz 514 time (as in three times), occasion; once
lato 428 summer
były 75 former, ex- <być
tenże 548 the same, that very (formal) <ten
osoba 148 person
każdy 274 every, each; everyone
miejsce 57 place; seat; room (space)
cały 100 whole, all; unharmed
strona 7 side; page, website; party (to a deal)
prawo 16 law; a right; (w prawo) to the right
dwa 626 two
tama 7 dam
lud 25 people, folk
wiele 215 many, much
sprawa 7 matter, issue, affair; (court) case
Maja 434 a woman’s name
drugi 198 second; the other
zdjąć 216 to take off, to take down =zdejmować
kilka 636 a few, several
koniec 277 end
część 11 part, piece; some (of)
działać 13 to act; to work, to function =zadziałać
sposób 175 way, manner, method
znaleźć 294 to find; (się) to turn up, to end up =znajdować
grupa 7 group
kolejny 0 next, another, successive <kolej
rodzina 7 family <ród
cel 61 goal, purpose; target
prawy 34 right, right-hand; upright, honest
temat 9 subject, topic, theme
historia 2 history; story
dany 0 given, the one in question <dać
gra 396 game; playing, acting <grać
trzy 326 three
własny 138 own, one’s own
pewny 4 sure, certain; reliable
znaczyć 59 to mean; to mark <znak
dziać 382 (się) to happen, to be going on
tył 41 back, rear
zmiana 7 change; shift (at work) <zmienić
informacja 2 information, piece of information <informować
prawda 31 truth; (prawda?) right?, isn’t it?
tyle 638 so much, so many
system 5 system
ile 215 how much, how many
pot 9 sweat
różny 4 different, various
bóg 355 god; God
istnieć 271 to exist
uwaga 50 attention; remark, comment <uważać
program 5 programme, schedule; computer program
należeć 211 to belong (to: do); (należy) one should
uważać 3 to think, to consider; to be careful
rząd 25 government; row, line
sytuacja 2 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 470 money (usually pieniądze), currency
chwila 2 moment, while
firma 7 firm, company
związek 23 relationship, connection; union; compound <związać
wynik 15 result, score, outcome <wynikać
śmierć 11 death
partia 2 (political) party; game (of chess); batch
nadzieja 166 hope
niektóry 178 some, certain <który
większość 11 majority, most <większy
znajdować 10 to find; (się) to be located <znaleźć =znaleźć
rada 31 advice; council, board
władza 30 power, authority; the authorities <władać
czuć 170 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 15 age; century
udział 41 participation, part; share <udzielić
zmienić 72 to change, to alter =zmieniać
lista 206 list
pamiętać 3 to remember <pamięć
typ 5 type, kind; guy (informal)
prawdziwy 34 true, real, genuine <prawda
początek 23 beginning, start <począć
badać 3 to study, to research; to examine =zbadać
brak 15 lack, shortage; there is no
siła 122 strength, force, power
jedyny 0 only, sole <jeden
działanie 1 action, activity; effect (of a medicine) <działać
kurwa 644 whore; as a curse: fuck! (vulgar)
liczba 7 number, figure <liczyć
dobro 374 good, goodness; (plural) goods <dobry
polityka 20 politics; policy
prezydent 44 president; mayor (of a large city)
głos 5 voice; vote
fakt 9 fact
częsty 80 frequent, common
pełny 4 full; complete
wzgląd 191 consideration, regard, respect
moment 9 moment
polityczny 0 political <polityka
punkt 9 point, spot; item (on a list)
dziewczyna 7 girl; girlfriend
nazwa 7 name (of a thing or place) <nazwać
członek 62 member (of a group)
badanie 1 examination, test; (plural) research <badać
stanowić 531 to be, to make up, to constitute
walka 20 fight, struggle, battle
zespół 172 team, group; band; syndrome
seria 2 series, batch
poziom 5 level, standard
dotyczyć 377 to concern, to be about, to apply to
narodowy 0 national <naród
środek 47 middle, centre; means, measure; agent
społeczny 0 social, public, community
wierzyć 67 to believe (in: w); to trust <wiara =uwierzyć
Ida 31 a woman’s name
zasada 31 principle, rule; base (in chemistry)
klasa 7 class, year (at school); classroom
organizacja 2 organisation <organizować
publiczny 0 public
teren 5 area, ground, terrain
rodzic 60 parent <rodzić
akcja 2 action, campaign; share (in a company)
ustawa 7 act (of parliament), law <ustawić
maj 176 May
artykuł 41 article; item, product
Europa 7 Europe
tworzyć 555 to create, to form =stworzyć
ruch 81 movement, motion; traffic; exercise <ruszać
policja 2 police
szukać 3 to look for, to search =poszukać
kultura 22 culture; good manners
bronić 147 to defend, to protect (from: przed) =obronić
spotkanie 1 meeting <spotkać
związać 77 to tie up, to bind; to connect <wiązać =wiązać
plan 5 plan; timetable; map (of a town)
posiadać 3 to possess, to own, to have
internet 9 internet
wiedza 30 knowledge <wiedzieć
rodzice 515 parents <rodzic
europejski 12 European <Europa
możliwość 11 possibility, opportunity, option <możliwy
granica 30 border, limit
serce 57 heart
źródło 111 source; spring (of water)
okres 5 period, time; (menstrual) period
zająć 117 to occupy, to take up; (się) to deal with =zajmować
rodzaj 61 kind, sort, type; gender
tekst 92 text; lyrics
minuta 19 minute
próbować 10 to try, to attempt; to taste <próba =spróbować
rozwój 94 development, growth <rozwijać
podstawa 7 basis, foundation; base <podstawić
potrafić 488 to be able to, to know how to
rzec 520 to say (literary)
decyzja 2 decision <decydować
forma 7 form, shape; mould
podobać 126 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
patrzyć 67 to look (at: na) =popatrzyć
medium 53 medium (of communication); psychic
ciało 362 body
polityk 17 politician <polityka
centrum 53 centre, town centre
poznać 18 to get to know, to meet; to recognise <znać =poznawać
oznaczać 3 to mean, to stand for; to mark <oznaczyć
sąd 25 court (of law); judgement, opinion
podobny 4 similar (to: do), alike
wygrać 18 to win <grać =wygrywać
święty 114 holy, sacred; saint
rozwiązać 77 to solve; to untie; to terminate (a contract) <wiązać =rozwiązywać
ochrona 7 protection; security (guards) <ochronić
para 22 pair, couple; steam
zaraza 7 plague, pestilence, epidemic <zarazić
boży 29 God’s, divine <bóg
oba 639 both
media 287 the media; utilities (gas, water)
autor 38 author
ogół 41 the whole; (w ogóle) at all; (na ogół) usually
stały 100 constant, permanent, regular; solid <stać
liczyć 59 to count; to rely (on: na); (się) to matter =policzyć
nazwać 95 to call, name <zwać =nazywać
internetowy 0 internet-, online, web- <internet
szansa 539 chance, opportunity
trzymać 3 to hold, to keep; (się) to hold on (to) =potrzymać
nazywać 3 to call, name; (się) to be called <nazwać =nazwać
okazja 2 opportunity, occasion; bargain
rozpocząć 180 to begin, to start =rozpoczynać
minister 184 minister (in government)
komentarz 49 comment, commentary <komentować
warta 19 guard, guard duty
zachować 18 to keep, to preserve; (się) to behave <chować =zachowywać
cztery 326 four
cena 7 price
budynek 23 building <budować
twarz 87 face
obecny 0 present, current
tysiąc 641 thousand
stworzyć 159 to create, to make <tworzyć =tworzyć
następny 0 next, following <nastąpić
postać 487 character, figure; form
skończyć 14 to finish, to end <kończyć =kończyć
rola 516 role, part; farmland, soil
starać 13 (się) to try; to apply (for: o) =postarać
dzieje 257 history, the past <dziać
przyjąć 117 to accept, to receive; to assume =przyjmować
pozwolić 305 to allow, to let =pozwalać
rana 7 wound, injury
rosyjski 12 Russian <Rosja
zdecydować 8 to decide; (się) to make up one’s mind <decydować =decydować
rynek 23 market; market square
marzec 286 March
amerykański 12 American <Ameryka
cieszyć 67 to please; (się) to be glad (about: z) =ucieszyć
wystarczyć 88 to be enough, to suffice <starczyć =wystarczać
walczyć 67 to fight, to struggle <walka
sprawić 27 to cause, to make, to give (joy, trouble) =sprawiać
opinia 2 opinion; reputation
materiał 41 material; cloth, fabric
tytuł 41 title
międzynarodowy 0 international <narodowy
proces 496 process; trial, lawsuit
wydarzyć 78 (się) to happen, to occur =wydarzać
zajmować 10 to occupy, to take up; (się) to deal with <zająć =zająć
prosty 80 simple, easy; straight
pojawić 83 (się) to appear, to turn up <jawić =pojawiać
sztuka 20 art; play (in a theatre); piece, item
wykonać 18 to carry out, to perform, to make =wykonywać
możliwy 34 possible <móc
milion 74 million
konto 130 account (at a bank or online)
tłumaczyć 59 to explain; to translate <tłumacz =wytłumaczyć
potrzeba 7 need <trzeba
wrzesień 288 September
trzeci 82 third <trzy
studio 264 studio
broń 157 weapon, arms
wspólny 0 common, shared, joint
trwać 13 to last, to go on =potrwać
rama 7 frame
stopień 219 degree; step, stair; mark, grade
Rosja 2 Russia
zakończyć 14 to finish, to end, to complete <kończyć =kończyć
suma 7 sum, total, amount
nagroda 89 prize, award, reward
szczęście 21 happiness; luck
warunek 23 condition
społeczeństwo 16 society <społeczny
styl 61 style
zjednoczyć 14 to unite, to unify <jednoczyć =jednoczyć
niemiecki 12 German <Niemiec
wartość 11 value, worth <wart
obraz 5 picture, painting, image
kwestia 2 question, issue, matter
znaczenie 1 meaning; importance <znaczyć
ilość 11 quantity, amount <ile
bliski 348 close, near; (plural) loved ones
post 486 (internet) post; fast, fasting
jasny 110 bright, light, clear
błąd 191 mistake, error
październik 26 October
sprawdzić 36 to check; (się) to come true, to work well <prawda =sprawdzać
działalność 11 activity, work; business <działać
połączyć 14 to join, to connect, to combine <łączyć =łączyć
premiera 22 premiere, first night; launch, release
wina 7 fault, guilt, blame
dziwny 4 strange, odd, weird
rozwiązanie 1 solution <rozwiązać
wymagać 3 to require, to demand, to need
wypadek 23 accident; case, event <wypaść
głosować 10 to vote (for: na) <głos =zagłosować
sieć 11 network, net, web; chain (of shops)
służba 7 service, duty; servants <służyć
specjalny 0 special
podstawowy 0 basic, fundamental; primary (school) <podstawa
kierunek 23 direction; field of study <kierować
czerwiec 169 June
doświadczyć 14 to experience, to undergo =doświadczać
racja 2 being right (mieć rację), reason; ration
premier 38 prime minister
studium 53 study (of a subject); training college
choroba 148 illness, disease <chory
okazać 77 to show; (się) to turn out, to prove =okazywać
piosenka 6 song <pieśń
styczeń 535 January
bezpieczeństwo 16 safety, security <bezpieczny
połowa 71 half; middle <pół
uznać 18 to recognise, to accept; to consider <znać =uznawać
złoty 58 gold, golden; zloty (the currency) <złoto
odbyć 139 to do, to serve (a term); (się) to take place <być =odbywać
luty 431 February
produkcja 2 production, output <produkować
reszta 19 the rest, remainder; change (money)
linia 2 line; (transport) route
sezon 5 season (for sport, tourism, TV)
grudzień 399 December
wola 2 will, wish
ofiara 213 victim; sacrifice, offering
region 5 region
otrzymać 18 to receive, to get, to obtain <trzymać =otrzymywać
świetny 4 great, excellent, brilliant
gmina 7 commune, municipality (a local district)
szkoda 89 damage, harm
osiągnąć 121 to achieve, to reach, to attain <sięgnąć =osiągać
klub 5 club
atak 15 attack; fit (of illness, rage)
kwiecień 426 April <kwiat
numer 24 number; issue (of a magazine)
zawierać 3 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 593 to depend (on: od); to matter (to someone)
budowa 71 construction; building site; structure <budować
wydarzenie 1 event <wydarzyć
święto 623 holiday, feast day, celebration <święty
komisja 2 commission, committee, board
dostęp 5 access (to: do)
zmieniać 3 to change, to alter <zmienić =zmienić
pozycja 2 position; item (on a list)
prywatny 4 private, personal
super 537 super, great
Francja 2 France
moc 87 power, strength
światowy 0 world, global, worldwide <świat
szef 46 boss, head, chief
cela 2 cell (of a prison, a monastery)
zainteresować 8 to interest; (się) to become interested <interesować =interesować
pozostały 75 remaining, other, the rest of <pozostać
wspomnieć 227 to mention; to recall, to remember =wspominać
przekonać 18 to convince, to persuade; (się) to find out =przekonywać
zdobyć 139 to win, to gain, to get; to conquer =zdobywać
więzić 575 to imprison, to hold captive =uwięzić
wieczór 568 evening
sierpień 219 August <sierp
sukces 5 success
przepraszać 13 to apologise, to say sorry <przeprosić =przeprosić
twierdzić 162 to claim, to say, to maintain
stosować 10 to use, to apply; (się) to comply (with: do) =zastosować
listopad 285 November <liść
sens 5 sense, meaning, point
krew 279 blood
kontrola 2 check, inspection; control
brzmieć 353 to sound; to read, to go (of a text) =zabrzmieć
określić 35 to define, to describe, to determine <kreślić =określać
szpital 108 hospital
zachodni 82 western, west <zachód
pięć 183 five
jednostka 6 unit; individual <jeden
Jezus 407 Jesus
państwowy 0 state, state-owned, national <państwo
daleki 371 far, distant
por 76 pore (in the skin); leek
średni 82 average, medium, middle; secondary (school)
naród 52 nation, people
piąć 660 (się) to climb (of plants, paths)
bank 15 bank
obrona 7 defence <obronić
doświadczenie 1 experience; experiment <doświadczyć
król 99 king
korzystać 13 to use, make use of, benefit from (z) <korzyść =skorzystać
efekt 9 effect, result
pojąć 117 to grasp, to comprehend =pojmować
południowy 0 southern, south; midday <południe
fajny 4 nice, great, cool
lokalny 0 local
lipiec 169 July <lipa
próba 7 attempt, try; test, trial; rehearsal
pozwalać 13 to allow, to let <pozwolić =pozwolić
przypominać 3 to remind, to resemble; (sobie) to recall <przypomnieć =przypomnieć
jedzenie 1 food; eating <jeść
kontakt 9 contact; electric socket (informal)
boleć 349 to hurt, to ache =zaboleć
silny 4 strong, powerful <siła
zgadzać 13 (się) to agree; to match, to be right <zgodzić =zgodzić
pora 208 time (of day); (pora roku) season
dzisiejszy 102 today’s, present-day <dzisiaj
obraza 7 insult, offence <obrazić
powrót 217 return <powrócić
wspaniały 100 wonderful, magnificent, splendid
parę 637 a couple, a few
ogromny 4 huge, enormous <ogrom
przedstawić 27 to present, to show, to introduce <stawiać =przedstawiać
obszar 24 area, territory
znak 15 sign, mark, signal
koszt 245 cost, expense
ograniczyć 14 to limit, to restrict, to reduce <granica =ograniczać
dokument 9 document; documentary
zachowanie 1 behaviour <zachować
francuski 12 French <Francuz
wschodni 82 eastern, east <wschód
serial 48 TV series
światło 621 light
letni 82 summer; lukewarm <lato
odcinek 47 episode; section, stretch <odcinać
dowiedzieć 378 (się) to find out, to learn <wiedzieć =dowiadywać
przyznać 18 to admit; to award, to grant; (się) to own up <znać =przyznawać
teza 7 thesis, claim, argument
dyskusja 2 discussion, debate <dyskutować
wyborczy 29 electoral, election <wybory
nazwisko 51 surname, last name <nazwa
armia 2 army
link 188 link (on the web)
żołnierz 39 soldier
konkurs 5 contest, competition
piękno 16 beauty <piękny
potrzebny 4 needed, necessary <potrzeba
zniszczyć 14 to destroy, to ruin <niszczyć =niszczyć
zwierzę 200 animal
dupa 7 arse, ass (vulgar)
stacja 2 station
facet 44 guy, bloke
treść 11 content, contents
zwykły 123 ordinary, usual, plain
okolica 30 area, neighbourhood, surroundings <około
znajomy 0 familiar; acquaintance, friend <znać
dostępny 4 available, accessible <dostęp
wrażenie 1 impression, sensation
stosunek 23 attitude, relation; ratio; intercourse <stosować
scena 7 stage; scene
dawny 4 former, old, of long ago
witać 3 to welcome, to greet =powitać
prezes 69 chairman, president (of a company)
wykorzystać 18 to use, to make use of; to exploit <korzystać =wykorzystywać
odpowiedni 186 suitable, appropriate, right <odpowiadać
pojęcie 21 concept, notion; idea <pojąć
więzienie 1 prison <więzić
kończyć 59 to finish; (się) to end, run out <koniec =skończyć
edukacja 2 education <edukować
wesprzeć 564 to support, to help <przeć =wspierać
zagrozić 93 to threaten, to endanger <grozić =zagrażać
zapomnieć 227 to forget =zapominać
poczuć 179 to feel, to sense; to smell <czuć =czuć
element 9 element, part
krajowy 0 domestic, national <kraj
wyspa 7 island
finansowy 0 financial <finanse
włos 74 a hair; hair (in the plural)
wspierać 3 to support, to back <wesprzeć =wesprzeć
różnica 30 difference <różny
obywatel 134 citizen
przyszły 75 future, next, coming <przyjść
pozostać 304 to remain, to stay, to be left <zostać =pozostawać
uczucie 21 feeling, emotion <czuć
kolej 418 turn (in a queue or game); railway
bohater 107 hero; main character
drużyna 7 team; (scout) troop
produkt 9 product <produkować
wykorzystywać 32 to use, to make use of; to exploit <wykorzystać =wykorzystać
prawny 0 legal, of the law <prawo
wzrost 92 growth, increase; height (of a person) <wzrosnąć
trafić 27 to hit (a target); to get to, to end up =trafiać
stracić 40 to lose; to waste <tracić =tracić
kategoria 2 category
kolor 24 colour
poważny 4 serious, grave <powaga
występować 28 to appear, to perform; to occur <wystąpić =wystąpić
pewność 11 certainty, confidence <pewny
oczekiwać 84 to expect, to await <czekać
metoda 31 method
popularny 4 popular
pojawiać 13 (się) to appear, to turn up <pojawić =pojawić
sędzia 545 judge; referee <sąd
ogłosić 96 to announce, to declare <głosić =ogłaszać
chłopak 17 boy, lad; boyfriend <chłop
użycie 21 use <użyć
urząd 191 (government) office, authority; post
polecać 3 to recommend; to instruct, to order <polecić =polecić
traktować 10 to treat =potraktować
koło 646 wheel; circle
poprzedni 82 previous, former <przed
pole 479 field; area
zastanawiać 13 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
kara 22 punishment, penalty, fine
drzewo 16 tree; wood
serwis 5 (repair) service; website; news bulletin
pamięć 11 memory
rzeczywistość 11 reality <rzeczywisty
unia 2 union
gwiazda 266 star
idealny 4 ideal, perfect <ideał
brakować 248 to be missing, to be lacking <brak =zabraknąć
marka 6 brand, make; mark (old currency)
naturalny 4 natural <natura
krok 15 step, pace
energia 2 energy, power
urodzić 36 to give birth to; (się) to be born <rodzić =rodzić
płyta 19 record, disc, album; slab, panel
wszelki 12 any, every, all possible
poprzeć 220 to support, to back <przeć =popierać
Ukraina 7 Ukraine
wywiad 25 interview; intelligence (service)
życzyć 67 to wish (someone something)
portal 48 website, web portal
nagrać 18 to record (sound, video) <grać =nagrywać
ból 356 pain, ache <boleć
but 354 shoe, boot
dyrektor 38 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
stwierdzić 36 to state; to find, to establish <twierdzić =stwierdzać
normalny 4 normal; full-price (ticket) <norma
relacja 2 relationship; account, report
gospodarczy 29 economic <gospodarka
wsparcie 21 support <wesprzeć
uzyskać 18 to obtain, to get, to gain <zyskać =uzyskiwać
podjąć 216 to take (a decision), to take up, to undertake =podejmować
marzyć 67 to dream (of: o), daydream
oddział 41 ward, branch, department; unit (of troops) <oddzielić
służyć 67 to serve; to be used (for: do) <sługa =posłużyć
wojsko 51 army, the military
wojskowy 0 military, army- <wojsko
uczestnik 17 participant
profil 48 profile
dziennikarz 39 journalist <dziennik
podróż 473 journey, trip, travel <droga
zapraszać 3 to invite <zaprosić =zaprosić
sprawiać 13 to cause, to make, to give (joy, trouble) <sprawić =sprawić
impreza 7 party; event
opozycja 2 opposition
model 48 model
spowodować 8 to cause, to bring about <powodować =powodować
porządek 23 order, tidiness <rząd
naukowy 0 scientific, academic <nauka
funkcja 2 function; post, role
wiara 213 faith, belief
łączyć 59 to join, to connect, to combine =połączyć
baza 7 base, basis
ciężki 120 heavy; hard; serious (of an illness)
zatrzymać 18 to stop; to keep; to detain, to arrest <trzymać =zatrzymywać
obowiązek 23 duty, obligation <obowiązywać
stanowy 0 state-, of a (US) state <stan
pełnić 469 to perform (a duty), to hold (an office) <pełny
los 5 fate, lot; lottery ticket
utrzymać 18 to keep, to maintain; to support <trzymać =utrzymywać
planować 10 to plan <plan =zaplanować
sądzić 90 to think; to judge, to try (in court) <sąd
kampania 2 campaign
ściana 7 wall
operacja 2 operation, surgery <operować
Ameryka 20 America
kasa 7 till, checkout, ticket office; money
przyczyna 7 cause, reason
przedstawiać 3 to present, to show, to introduce <przedstawić =przedstawić
powietrze 104 air <wiatr
klient 44 customer, client
oficjalny 0 official, formal
kandydat 44 candidate, applicant
technologia 2 technology
gospodarka 6 economy; management <gospodarz
oprzeć 220 to lean, to base (on: na); (się) to resist <przeć =opierać
usługa 50 service <służyć
usunąć 113 to remove, to delete <sunąć =usuwać
wykonywać 32 to carry out, to perform, to do <wykonać =wykonać
zakres 5 range, scope, extent
reklama 7 advertisement, advert; advertising
teoria 2 theory
porównać 18 to compare <równać =porównywać
auto 130 car
jakość 11 quality <jaki
trasa 7 route; tour (of a band)
artysta 55 artist, performer
wewnętrzny 4 internal, inner <wewnątrz
powierzchnia 33 surface; area <wierzch
telewizja 2 television, TV
wynikać 126 to result, to follow (from: z) <wyniknąć =wyniknąć
północny 0 northern, north <północ
dodatkowy 0 additional, extra <dodatek
skutek 23 result, effect, consequence
rosnąć 517 to grow, to rise, to increase =urosnąć
szacunek 23 respect; estimate <szacować
charakter 24 character, personality; nature
dama 7 lady; queen (in cards)
tłumaczenie 1 translation; explanation <tłumaczyć
pasować 10 to fit, to suit, to match
muzyk 17 musician <muzyka
łódź 238 boat
Łódź 238 Łódź (city)
test 92 test
spojrzeć 530 to look, to glance (at: na) =spoglądać
słaby 34 weak, poor
poczucie 21 feeling, sense (of) <poczuć
reakcja 2 reaction, response <reagować
zwać 607 to call, to name
metr 76 metre
Poznań 91 Poznań (city)
opieka 20 care; custody, guardianship
zginąć 237 to die, to be killed; to go missing <ginąć =ginąć
poświęcić 40 to devote, to sacrifice; to consecrate <święcić =poświęcać
ocena 7 mark, grade; assessment <ocenić
zabawa 7 play, fun, game; party <zabawić
połączenie 1 connection; call; combination <połączyć
przedstawiciel 134 representative <przedstawić
mistrz 99 master, champion
data 19 date (day, month, year)
dokonać 18 to accomplish, to carry out, to make =dokonywać
obóz 293 camp
kanał 41 channel, canal; sewer
polegać 13 to rely (on: na); to consist (in: na)
liść 430 leaf
zdarzyć 78 (się) to happen, to occur =zdarzać
udo 231 thigh
mina 7 expression, face; mine (explosive)
interes 5 business, deal; interest
strefa 7 zone, area
zawodowy 0 professional, vocational, occupational <zawód
zgoda 89 agreement, consent; harmony <zgodzić
Londyn 5 London
komputer 76 computer
historyczny 0 historical, historic <historia
piłka 6 ball; (piłka nożna) football
organizować 10 to organise, to arrange =zorganizować
chuj 645 dick (vulgar)
zapewnić 43 to assure; to provide, to ensure <pewny =zapewniać
medyczny 0 medical <medycyna
robot 261 robot; (kitchen) food processor
kod 25 code
nieco 444 a little, somewhat, slightly <co
przestrzeń 157 space, expanse
osobisty 80 personal, private <osoba
gówno 256 shit, crap (vulgar)
religia 2 religion
cóż 370 well, oh well; what (emphatic) <co
następować 28 to follow; to happen, occur <nastąpić =nastąpić
dolar 171 dollar
zakup 5 purchase; shopping (in the plural) <zakupić
narzędzie 57 tool, instrument
zostawić 27 to leave, to leave behind =zostawiać
przekazać 77 to pass on, to hand over, to convey =przekazywać
zagrożenie 1 threat, danger <zagrozić
spróbować 65 to try; to taste <próbować =próbować
rządzić 90 to govern, to rule, to be in charge <rząd
lewy 0 left; fake, dodgy (informal)
konstytucja 2 constitution
fan 69 fan, admirer
papież 39 pope
zło 609 evil, wrong, harm <zły
zorganizować 8 to organise, to arrange <organizować =organizować
obiekt 9 object; building, facility
żart 9 joke
szkolny 0 school- (as in school year) <szkoła
stowarzyszyć 14 (się) to form an association <towarzysz
chronić 147 to protect (from: przed) =ochronić
ulubiony 314 favourite <lubić
stowarzyszenie 1 association, society <stowarzyszyć
Chiny 101 China
mapa 7 map
poparcie 21 support, backing <poprzeć
obcy 29 foreign, strange; a stranger
dzieło 258 work (of art), creation
mózg 15 brain
cierpieć 364 to suffer (from: na); (nie cierpieć) to hate
instytucja 2 institution
platforma 7 platform
hasło 269 password; slogan; dictionary entry
zajęcie 21 occupation, activity; (plural) classes <zająć
akt 245 act; (birth) certificate; nude (in art)
religijny 4 religious <religia
zauważyć 14 to notice; to remark, to point out <uważać =zauważać
rzeka 20 river
producent 44 producer, manufacturer <produkować
opuścić 63 to leave, to abandon; to lower; to skip <puścić =opuszczać
ksiądz 423 (Catholic) priest
dzielić 150 to divide, to split; (się) to share =podzielić
przypomnieć 227 to remind; (sobie) to remember, to recall =przypominać
głosowanie 1 vote, voting <głosować
powodować 10 to cause, to bring about <powód =spowodować
bawić 145 to amuse; (się) to play, to have fun =pobawić
raport 9 report
poszukiwać 84 to search for, to seek <poszukać
zwrócić 40 to give back, to return; (się) to turn to <wrócić =zwracać
ośrodek 47 centre (a place, an institution); resort <środek
skala 2 scale, extent
szczyt 9 peak, summit, top; rush hour
praktyka 20 practice; internship, work placement
sala 2 hall, large room; (hospital) ward
pozostawać 303 to remain, to stay <pozostać =pozostać
online 459 online
duch 380 spirit, ghost
przeznaczyć 14 to allocate, to set aside (for: na) <znaczyć =przeznaczać
dotrzeć 376 to reach, to get (to: do) =docierać
liczny 4 numerous <liczyć
Wrocław 222 Wrocław (a city in south-west Poland)
wyjaśnić 43 to explain, to clarify, to clear up <jasny =wyjaśniać
republika 20 republic
potwierdzić 36 to confirm <twierdzić =potwierdzać
kierować 10 to direct, to send; to manage; to drive =skierować
wskazywać 32 to point to, to point out, to indicate <wskazać =wskazać
tradycja 2 tradition
blog 188 blog
sześć 183 six
piątka 6 a five (number, school mark); high five <piąty
powodzić 490 (się) to do well, to get on (in life) =powieść
stawiać 3 to put, to place, to build; to bet =postawić
opcja 2 option
dół 172 bottom; hole; (na dole) downstairs
ludność 11 population <lud
festiwal 48 festival
konferencja 2 conference
siedziba 7 headquarters, head office, seat <siedzieć
wyrok 15 sentence, verdict, judgement
wystąpić 83 to appear, to perform; to occur <stąpać =występować
gościć 395 to host, to entertain; to be a guest <gość =ugościć
katolicki 12 Catholic <katolik
palec 464 finger; toe
ministerstwo 16 ministry <minister
zarządzać 3 to manage, to run; to order <zarządzić
czynić 147 to do, to make (formal) =uczynić
widzenie 1 sight, vision (do widzenia: goodbye) <widzieć
martwić 145 to worry; (się) to be worried =zmartwić
odbywać 3 to do, to serve (a term); (się) to take place <odbyć =odbyć
niebo 16 sky, heaven
Paweł 467 a first name
ekonomiczny 4 economic, economical <ekonomia
album 5 album
wczesny 110 early <czas
południe 57 noon, midday; south <dzień
sprawiedliwość 11 justice, fairness <sprawiedliwy
podzielić 35 to divide, to share <dzielić =dzielić
spokój 94 peace, calm, quiet
mistrzostwo 16 championship; mastery <mistrz
ogólny 4 general, overall <ogół
techniczny 0 technical <technika
popierać 3 to support, to back <poprzeć =poprzeć
zgłosić 96 to report, to submit; (się) to come forward <głosić =zgłaszać
kurs 5 course; exchange rate
niewielki 447 small, slight <wielki
porównanie 1 comparison <porównać
konkretny 4 specific, definite, concrete <konkret
lot 9 flight <lecieć
aresztować 10 to arrest <areszt
śmiać 616 (się) to laugh (at: z) =zaśmiać
wydział 41 department, faculty <wydzielić
spółka 6 company, partnership
palić 150 to smoke; to burn =zapalić
usta 270 mouth, lips
demokracja 2 democracy
ogień 219 fire; a light (for a cigarette)
masa 7 mass; lots, loads (of)
nienawidzić 90 to hate =znienawidzić
szeroki 542 wide, broad
Andrzej 60 a first name
zakończenie 1 ending, conclusion <zakończyć
skóra 22 skin; leather, hide
odpowiedzialność 11 responsibility, liability <odpowiedzialny
niewiele 215 not much, not many, little <wiele
obserwować 10 to watch, observe; to follow (online) =zaobserwować
powstały 75 that has arisen, formed, resulting <powstać
liga 50 league
postawić 27 to put, to stand; to put up (a building) =stawiać
sportowy 0 sports, sporting; casual, sporty <sport
plac 61 square (in a town); yard, site
wystarczać 105 to be enough, to suffice <wystarczyć =wystarczyć
marzenie 1 dream, wish <marzyć
termin 5 deadline, date, appointment; term (word)
zemrzeć 602 to die, to pass away
plus 290 plus; advantage
Hiszpania 2 Spain
wróg 577 enemy, foe
uwierzyć 78 to believe, to come to believe <wierzyć =wierzyć
hotel 48 hotel
tło 111 background
zwycięstwo 16 victory, win <zwyciężyć
wizyta 19 visit; appointment
siedem 627 seven
policjant 44 policeman, police officer <policja
nagranie 1 recording <nagrać
zwiększyć 14 to increase <większy =zwiększać
marsz 435 march
seks 5 sex (sexual activity)
miara 213 measure, measurement; extent
propozycja 2 suggestion, proposal, offer <proponować
Żyd 317 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
przyjęcie 21 party, reception; acceptance <przyjąć
byt 9 existence, being; livelihood <być
dorosły 255 adult, grown-up <dorosnąć
przyjmować 10 to accept, to receive; to assume <przyjąć =przyjąć
całość 11 the whole, entirety <cały
rozwijać 3 to develop; to unroll, to unfold <rozwinąć =rozwinąć
euro 56 euro
powodzenie 1 success; good luck! <powodzić
weekend 25 weekend
gaz 5 gas; accelerator (in a car)
Afryka 20 Africa
pacjent 44 patient
urządzić 36 to furnish, to arrange, to organise <rządzić =urządzać
istotny 4 essential, significant, relevant <istota
dziedzina 7 field, area (of knowledge)
strach 81 fear, fright
pozytywny 4 positive
uwielbiać 235 to adore, to love <wielbić
minąć 113 to pass, go by, be over =mijać
niesamowity 114 incredible, amazing; uncanny
mocny 4 strong, powerful <moc
skarb 5 treasure; (state) treasury
hala 2 large hall, sports hall; mountain pasture
śmieszny 4 funny, ridiculous <śmiech
sejm 5 the Sejm (lower house of parliament)
kazać 413 to order, to tell (to do something)
zaprosić 96 to invite <prosić =zapraszać
parlament 9 parliament
transport 9 transport; shipment
typowy 34 typical <typ
stolica 30 capital (city)
ciąża 30 pregnancy
lider 38 leader
statek 23 ship
opublikować 8 to publish <publikować =publikować
kawałek 47 piece, bit; track (a song) <kawał
ryzyko 51 risk
maszyna 7 machine
dzielnica 30 district, part (of a city) <dzielić
komunikacja 2 communication; public transport <komunikować
Maria 2 a first name
obejmować 10 to hug; to include, cover <objąć =objąć
straszny 4 terrible, awful; scary <strach
gatunek 23 species; genre; kind, sort
emocja 2 emotion; excitement (in the plural)
przedsiębiorstwo 16 company, business, enterprise <przedsiębiorca
przejąć 117 to take over, to seize; (się) to get worried =przejmować
zwolnić 43 to slow down; to sack; to release, to free <wolny =zwalniać
zakaz 5 ban, prohibition <zakazać
fizyczny 0 physical; manual (of work) <fizyka
funkcjonować 28 to function, to work <funkcja
tweet 554 tweet
ustawić 27 to arrange, to set (up), to place <stawiać =ustawiać
handlowy 0 commercial, trade-, shopping- <handel
centralny 0 central <centrum
strata 19 loss; waste (of time) <stracić
założenie 1 assumption; foundation <założyć
odpowiedzialny 4 responsible (for: za) <odpowiedzieć
muzyczny 0 musical, music <muzyka
widok 15 view, sight <widzieć
profesor 107 professor; secondary-school teacher
kariera 22 career
umieścić 63 to place, to put <mieścić =umieszczać
zatrudnić 43 to employ, to hire, to take on <trudnić =zatrudniać
przerwa 7 break, pause, interval; gap <przerwać
idea 2 idea, concept
protest 92 protest
współczesny 110 contemporary, modern, present-day <czas
dług 15 debt
właściwy 34 right, proper, appropriate
stopa 532 foot; rate (of interest, unemployment)
niepodległość 11 independence (of a country) <niepodległy
natura 22 nature
sprzęt 9 equipment, gear
miejscowość 11 town, village, place <miejscowy
powtarzać 3 to repeat; to revise (for a test) <powtórzyć =powtórzyć
adres 5 address
symbol 48 symbol
leczenie 1 treatment <leczyć
uderzyć 14 to hit, to strike =uderzać
wspomnienie 1 memory <wspomnieć
spotykać 3 to meet, to come across; (się) to meet up <spotkać =spotkać
analiza 7 analysis
silnik 26 engine, motor <siła
istnienie 1 existence <istnieć
powszechny 4 universal, general, widespread
zgromadzić 36 to gather, to collect, to assemble <gromadzić =gromadzić
powiat 280 county, district
bilet 9 ticket
północ 87 north; midnight <noc
flaga 50 flag
misja 2 mission
własność 11 property, ownership <własny
nowoczesny 110 modern <nowy
partner 38 partner
postanowić 140 to decide, to resolve <stanowić =postanawiać
reforma 7 reform
warszawski 12 of Warsaw, Warsaw- <Warszawa
wręczyć 14 to hand over, to present <ręka =wręczać
martwy 0 dead, lifeless
forum 53 forum
przegrać 18 to lose (a game, a case, a war) <grać =przegrywać
zadowolić 35 to satisfy, to please =zadowalać
aktywny 4 active
prezent 9 present, gift
dziewczynka 6 little girl <dziewczyna
Jork 15 York (Nowy Jork: New York)
publikacja 2 publication <publikować
magazyn 5 warehouse, storeroom; magazine
tradycyjny 0 traditional <tradycja
umierać 13 to die <umrzeć =umrzeć
wyjątkowy 0 exceptional, unique, special <wyjątek
ograniczenie 1 restriction, limit <ograniczyć
tracić 158 to lose; to waste =stracić
zastosować 8 to apply, to use; (się) to comply (with: do) <stosować =stosować
kosztować 28 to cost; to taste, try <koszt
biznes 5 business
przewodniczyć 67 to chair, to preside over <przewodnik
kwiat 280 flower
dusza 30 soul
sprawdzać 3 to check; (się) to come true, to work well <sprawdzić =sprawdzić
stop 5 stop, halt; alloy (of metals)
zainteresowanie 1 interest <zainteresować
igrzyska 270 games (as in the Olympic Games) <igrać
agencja 2 agency <agent
zbrodnia 33 serious crime, atrocity
etap 5 stage, phase
rak 112 cancer; crayfish
świadek 62 witness
struktura 22 structure
stal 196 steel
papier 24 paper
ślub 5 wedding, marriage; vow
zarząd 25 board, management <zarządzać
szczegół 41 detail
postępować 28 to act, to behave; to progress <postąpić =postąpić
pas 74 belt; lane, strip; waist
wyobrazić 93 to imagine (with: sobie) <obraz =wyobrażać
biblioteka 20 library; bookcase
włączyć 14 to switch on, to turn on; to include <łączyć =włączać
indywidualny 0 individual
długość 11 length <długi
spoko 167 cool, OK, no worries (informal) <spokojnie
kamień 91 stone, rock
obecność 11 presence, attendance <obecny
start 9 start; take-off, launch
Włochy 589 Italy <Włoch
złoto 130 gold
klimat 9 climate; atmosphere, mood
osiągnięcie 21 achievement <osiągnąć
prawnik 17 lawyer <prawo
standard 25 standard, norm
niezależny 0 independent <zależny
cud 366 miracle, wonder
nastąpić 83 to follow; to happen, occur =następować
cecha 192 feature, trait, characteristic
urządzenie 1 device, appliance <urządzić
rozum 5 reason, mind, intellect
szkolić 543 to train, to instruct <szkoła =wyszkolić
podział 41 division, split <podzielić
decydować 28 to decide; (się) to make up one’s mind =zdecydować
administracja 2 administration, management <administrować
sekunda 31 second (of time)
dumny 4 proud (of: z) <duma
gimnazjum 53 lower secondary school (until 2019)
ciążyć 661 to weigh (on: na)
waga 50 weight; scales; importance
wyjątek 23 exception <wyjąć
utworzyć 159 to form, to create, to set up <tworzyć =tworzyć
konflikt 9 conflict
bieg 15 run; gear (of a car); course (of events) <biec
ryba 7 fish
fundusz 79 fund, funds
proponować 10 to suggest, to propose, to offer =zaproponować
telewizyjny 0 television-, TV- <telewizja
japoński 12 Japanese <Japonia
okazywać 32 to show; (się) to turn out, to prove <okazać =okazać
fundacja 2 foundation (an organisation) <fundować
galeria 2 gallery; shopping centre
dołączyć 14 to join; to attach, to add <łączyć =dołączać
zabawny 4 funny, amusing <zabawa
oryginalny 4 original, authentic <oryginał
aplikacja 2 app, application; legal training <aplikować
chiński 12 Chinese <Chiny
trener 38 coach, trainer <trenować
towarzystwo 16 company; society, association <towarzysz
seksualny 0 sexual <seks
liceum 53 secondary school (age 15 to 19)
twórca 42 creator, author, maker <tworzyć
prowadzenie 1 running, managing; driving; the lead <prowadzić
inwestycja 2 investment; building project <inwestować
zachowywać 32 to keep, to preserve; (się) to behave <zachować =zachować
mięso 16 meat
spełnić 43 to fulfil, to satisfy; (się) to come true <pełnić =spełniać
całkowity 58 complete, total <cały
komitet 9 committee
konsekwencja 2 consequence; consistency
kolejka 6 queue; round (of games); small railway <kolej
dno 254 bottom (of the sea, a glass)
edycja 2 edition, round (of an event); editing <edytować
wspominać 3 to recall, to reminisce about; to mention <wspomnieć =wspomnieć
zaskoczyć 14 to surprise, to take by surprise <skoczyć =zaskakiwać
uznawać 161 to recognise, to accept; to consider <uznać =uznać
instytut 9 institute
ustalić 35 to set, to agree on; to establish <stały =ustalać
spędzić 36 to spend (time) <pędzić =spędzać
uczestniczyć 67 to take part, to participate (in: w) <uczestnik
oskarżyć 14 to accuse (of: o), to charge <skarżyć =oskarżać
radzić 162 to advise; (sobie) to cope, to manage <rada =poradzić
świadczyć 59 to testify; to be a sign (of: o); to provide <świadek
doktor 38 doctor (medical or PhD)
przybyć 225 to arrive, to come; to increase <być =przybywać
wiosna 313 spring (the season)
komórka 6 mobile phone; cell (in the body) <komora
świadomość 11 awareness, consciousness <świadomy
pokolenie 1 generation
katastrofa 7 disaster, catastrophe, crash
wystawa 7 exhibition, show; shop window <wystawić
podejmować 10 to take (a decision), to take up, to undertake <podjąć =podjąć
płeć 512 sex, gender
wątpliwość 11 doubt <wątpliwy
ton 5 tone, note
uchodźca 42 refugee <uchodzić
reprezentować 10 to represent
cholera 22 damn!; cholera
fala 2 wave
chęć 11 wish, desire, willingness <chcieć
ramię 298 shoulder, arm
społeczność 11 community <społeczny
zdarzać 105 (się) to happen, to occur <zdarzyć =zdarzyć
darmowy 0 free, free of charge <darmo
Japonia 2 Japan
sesja 2 session; exam period; photo shoot
zamiar 24 intention, plan <zamierzać
umiejętność 11 skill, ability <umiejętny
ćwiczyć 59 to practise, to exercise, to train =poćwiczyć
zamach 81 attack, assassination attempt; coup <zamachnąć
przeciwnik 17 opponent, enemy <przeciwny
prowincja 2 province; the provinces
utrzymywać 32 to keep, to maintain; to support; to claim <utrzymać =utrzymać
promować 10 to promote =wypromować
organ 5 organ (of the body); authority, body
kamera 22 video camera, film camera
tona 7 tonne, ton
zmarły 75 dead, deceased, late <zemrzeć
wymiana 7 exchange, replacement, swap <wymienić
kryzys 5 crisis
gruby 34 thick, fat
następujący 29 following <następować
inicjatywa 7 initiative
zgodzić 605 (się) to agree (to: na; with: z) <godzić =zgadzać
perspektywa 7 prospect, outlook; perspective
czwarty 58 fourth <cztery
wyrazić 93 to express =wyrażać
kość 420 bone; (plural) dice
oczywisty 80 obvious, evident
filmik 15 short video, clip <film
wykonanie 1 performance, execution <wykonać
stworzenie 1 creature; creation <stworzyć
ekspert 44 expert
krzyczeć 211 to shout, scream =krzyknąć
skierować 8 to direct, to refer, to send <kierować =kierować
słodki 120 sweet; cute
poprawić 27 to correct, to improve, to adjust =poprawiać
przemoc 87 violence, force <moc
spaść 141 to fall, to drop, to go down <paść =spadać
równy 4 equal; even, level, flat
handel 402 trade, commerce
bezpośredni 186 direct, immediate; straightforward <pośredni
pobliże 104 vicinity; (w pobliżu) nearby <bliski
prezentować 10 to present, to show =zaprezentować
spory 178 sizeable, considerable, fairly big
Adam 46 a first name
wymiar 24 dimension, size, measurement <wymierzyć
dbać 13 to take care (of: o), to care (about: o) =zadbać
przestępstwo 16 crime, offence <przestępca
hiszpański 12 Spanish <Hiszpania
winny 4 guilty, to blame; owing (money) <wina
kontekst 92 context
rejon 5 area, district, region
zmusić 96 to force, to make (someone do something) <musieć =zmuszać
zwracać 3 to give back, to return; (się) to turn to <zwrócić =zwrócić
filmowy 0 film-, cinematic <film
zaufać 73 to trust, to put one’s trust in <ufać =ufać
zamek 47 castle; lock; zip <zamknąć
wymienić 72 to exchange, to replace; to list, to name =wymieniać
zjawisko 51 phenomenon <zjawić
utwór 68 work, piece (of music or writing) <utworzyć
alkohol 48 alcohol
elektryczny 0 electric, electrical
technika 20 technology; technique
regionalny 0 regional <region
oferta 19 offer; range (of goods, services)
tom 5 volume (a book in a set)
występ 5 performance, appearance; ledge <wystąpić
otoczyć 14 to surround, to encircle <toczyć =otaczać
krytyka 20 criticism, critique
idiota 109 idiot
określać 3 to define, to describe, to determine <określić =określić
ruszyć 14 to set off, to start; to move, to touch =ruszać
zasługiwać 598 to deserve (something: na) <zasłużyć =zasłużyć
zniknąć 136 to disappear, to vanish <niknąć =znikać
wyposażyć 14 to equip, to fit out (with: w) =wyposażać
osiem 628 eight
dach 81 roof
szkolenie 1 training (course) <szkolić
zamierzać 115 to intend, to be going to
ucho 557 ear; handle (of a cup)
wzór 68 pattern, design; model; formula
statystyka 20 statistics
pokonać 18 to defeat, to beat, to overcome =pokonywać
budżet 9 budget
demokratyczny 4 democratic <demokracja
wpaść 141 to fall in, to drop in; to run into <paść =wpadać
status 5 status
kłamstwo 16 lie, falsehood <kłamać
przejmować 10 to take over; (się) to worry, to care <przejąć =przejąć
uciec 558 to run away, to escape <ciec =uciekać
odwiedzić 36 to visit =odwiedzać
niszczyć 59 to destroy, damage, ruin =zniszczyć
teatr 24 theatre
aktor 38 actor
prędkość 11 speed, velocity <prędki
przeszkadzać 13 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić
sto 631 a hundred
restauracja 2 restaurant
spodziewać 3 (się) to expect
dziwić 385 to surprise; (się) to be surprised =zdziwić
Paula 2 a woman’s name
nienawiść 11 hatred, hate <nienawidzić
oferować 10 to offer <oferta =zaoferować
temperatura 22 temperature; fever
artystyczny 0 artistic <artysta
zeszły 75 last (week, year), past <zejść
bok 15 side
czoło 369 forehead; front, head (of a line)
roślina 7 plant <rosnąć
dzieciak 383 kid, child <dziecko
odnaleźć 294 to find, to track down, to recover =odnajdywać
procent 495 per cent, percentage; interest
dziennik 26 daily paper; diary; (school) register <dzień
Izrael 108 Israel
wspólnota 19 community, commonwealth <wspólny
włoski 12 Italian <Włoch
oceniać 3 to assess, judge; to grade <ocenić =ocenić
medal 48 medal
określenie 1 term, expression <określić
rzucić 40 to throw; to give up, to quit, to leave =rzucać
czynnik 26 factor; (chemical) agent <czynny
ochota 19 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 493 to desire, to wish, to long for
planeta 19 planet
brytyjski 12 British <Brytania
oświadczyć 78 to declare; (się) to propose marriage (to) <świadczyć =oświadczać
miejscowy 0 local <miejsce
wojenny 0 war-, wartime <wojna
ukraiński 12 Ukrainian <Ukraina
lekki 429 light (not heavy), slight, mild
cykl 368 cycle; series
śląski 12 Silesian <Śląsk
mila 2 mile
poszczególny 0 individual, particular <szczególny
kształt 9 shape, form
zaangażować 8 to involve, to engage; (się) to get involved <angażować =angażować
pomnik 26 monument
zawrzeć 220 to conclude (a deal); to include =zawierać
literatura 22 literature
egzamin 5 exam, examination
codzienny 0 daily, everyday <dzień
pozbawić 27 to deprive (of something) =pozbawiać
zarządzanie 1 management <zarządzać
znaczny 4 considerable, substantial <znak
ostry 296 sharp; hot, spicy; severe, acute
jajo 201 egg; testicle (informal)
cudowny 4 wonderful, marvellous; miraculous <cud
promocja 2 special offer; promotion <promować
nos 74 nose
gej 60 gay man
panować 28 to rule, to reign; to prevail <pan
krzyż 49 cross; lower back
ślad 25 trace, track, footprint
Brytania 2 Britain (Wielka Brytania: Great Britain)
myślenie 1 thinking <myśleć
poradzić 142 to advise; (sobie) to cope, to manage <radzić =radzić
imigrant 44 immigrant <imigrować
posiadanie 1 possession <posiadać
gorący 394 hot; ardent, heartfelt
rzucać 3 to throw; to give up, to quit, to leave <rzucić =rzucić
zima 7 winter
skazać 77 to sentence, to condemn (to: na) =skazywać
rezultat 9 result, outcome
Paryż 176 Paris
strzelać 13 to shoot, to fire <strzelić =strzelić
poruszać 3 to move; to raise (a subject) <poruszyć =poruszyć
kontrolować 10 to check, to control <kontrola =skontrolować
rewolucja 2 revolution
skupić 27 to gather, to focus; (się) to concentrate =skupiać
przyznawać 161 to admit; to award, to grant; (się) to own up <przyznać =przyznać
dłoń 387 hand, palm
kwota 19 amount, sum (of money); quota
przygotowanie 1 preparation <przygotować
wstyd 25 shame, embarrassment
przedsiębiorca 42 entrepreneur, business owner
plecy 116 back (of the body)
szczególny 4 special, particular <szczegół
obywatelski 12 civic, civil, citizen’s <obywatel
sugerować 10 to suggest, to imply =zasugerować
rocznica 30 anniversary <roczny
Jacek 62 a man’s name
karny 4 penal, criminal; penalty- (in football) <kara
fabryka 20 factory
gracz 39 player <grać
ciemny 4 dark; (informal) dim, ignorant
tajemnica 30 secret, mystery <tajemny
głęboki 401 deep, profound
różnić 310 to make different; (się) to differ (from: od) <różny
postawa 7 attitude, stance; posture <postawić
pusty 80 empty, hollow
szereg 15 row, series; a number (of)
przerwać 95 to interrupt, to break off, to stop <rwać =przerywać
działacz 39 activist; (party, sports) official <działać
zasięg 15 range, reach, coverage; (phone) signal <sięgać
dźwięk 15 sound
utrzymanie 1 maintenance, upkeep <utrzymać
wiązać 573 to tie, to bind; (się) to be linked (with: z) =związać
uciekać 13 to run away, to escape, to flee <uciec =uciec
cudo 367 a marvel, a beauty <cud
wielkość 11 size, magnitude; greatness <wielki
rządowy 0 government, governmental <rząd
humor 24 humour; mood
zarzut 9 charge, accusation, objection <zarzucić
polecić 40 to recommend; to instruct, to order =polecać
wykształcić 40 to educate, to train; to develop <kształcić =kształcić
norma 7 norm, standard
polecieć 480 to fly, to go by plane; to rush off <lecieć =lecieć
port 9 port, harbour
towarzyszyć 67 to accompany, to go with <towarzysz
przekonanie 1 conviction, belief <przekonać
fotografia 2 photograph, photography
powiązać 77 to link, to connect, to tie together <wiązać =wiązać
dziesięć 183 ten
przyjemność 11 pleasure <przyjemny
korzyść 11 benefit, advantage
pozdrawiać 97 to greet, to send regards to <pozdrowić =pozdrowić
Moskwa 7 Moscow
mur 24 wall (of brick or stone)
news 290 news item, piece of news
trybunał 41 tribunal, court
wyzwać 95 to challenge; to call names, to insult <zwać =wyzywać
szanować 10 to respect; to look after (things) =uszanować
otrzymywać 32 to receive, to get, to obtain <otrzymać =otrzymać
solidarność 11 solidarity; (Solidarność) the trade union <solidarny
zewnętrzny 0 external, outer, outside <zewnątrz
turniej 61 tournament
ząb 608 tooth
płaca 30 pay, wages, salary <płacić
wybuch 81 explosion, outbreak, eruption <wybuchnąć
ekipa 7 team, crew
wywołać 18 to cause, to trigger; to call out <wołać =wywoływać
bywać 45 to be (at times); to go often, to visit <być
taniec 277 dance, dancing
opracować 8 to work out, to develop, to draw up <pracować =opracowywać
populacja 2 population
upadek 23 fall, collapse, downfall <upaść
most 92 bridge
ekran 5 screen
zapewniać 3 to assure; to provide, to ensure <zapewnić =zapewnić
przód 505 front
zdarzenie 1 incident, occurrence <zdarzyć
jezioro 205 lake
Śląsk 26 Silesia
wyzwanie 1 challenge <wyzwać
lotniczy 29 air, flight, aviation <lotnik
metro 205 underground, metro
Ela 259 a woman’s name <Elżbieta
przetrwać 73 to survive, to last, to endure <trwać
olimpijski 12 Olympic <olimpiada
deszcz 79 rain
setka 6 hundred, group of a hundred <sto
zgromadzenie 1 assembly, gathering <zgromadzić
opowieść 11 story, tale <opowiedzieć
sygnał 41 signal; tone (on the phone)
prąd 25 electricity, current; trend
Michał 154 a first name
Azja 2 Asia
pobyt 9 stay, visit <pobyć
śmieć 619 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
niezły 448 not bad, pretty good <zły
kredyt 9 loan, credit
powstrzymać 18 to stop, to hold back, to restrain <wstrzymać =powstrzymywać
kochanie 1 darling, love <kochać
mylić 150 to confuse, mix up; (się) to be wrong =pomylić
poszukiwanie 1 search <poszukiwać
obrazek 47 small picture, illustration <obraz
cywilny 0 civil, civilian <cywil
konieczny 4 necessary, essential
ogłoszenie 1 announcement, advertisement <ogłosić
potwierdzać 3 to confirm <potwierdzić =potwierdzić
straż 87 guard, watch; (fire) brigade
wybrzeże 104 coast, seaside, shore <brzeg
atmosfera 22 atmosphere
postępowanie 1 conduct; (legal) proceedings <postępować
owoc 61 fruit
Katowice 173 Katowice (a city)
zdolność 11 ability, capacity, talent <zdolny
pilot 44 pilot; tour guide; remote control
scenariusz 49 script, screenplay; scenario <scena
uratować 8 to save, to rescue <ratować =ratować
mail 433 email
łamać 152 to break, to fracture; to violate =złamać
okoliczność 11 circumstance <okoliczny
informować 10 to inform =poinformować
rozdział 41 chapter; separation, division <rozdzielić
atakować 10 to attack <atak =zaatakować
aktualny 4 current, up to date, valid
narzekać 13 to complain (about: na), moan
blok 15 block; block of flats; pad (of paper)
rozwinąć 113 to develop; to unroll, to unfold =rozwijać
kręcić 158 to turn, spin; to shoot (a film) =zakręcić
żądać 3 to demand =zażądać
zastosowanie 1 application, use <zastosować
istota 19 essence; being, creature
klasyczny 4 classical, classic <klasyka
odwołać 18 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać
objąć 216 to hug; to include; to take over (a post) =obejmować
drobny 4 small, fine; minor
spadek 23 fall, drop; inheritance <spaść
przebywać 13 to stay, to be (in a place) <przebyć
porozumieć 484 (się) to reach an agreement, to communicate <rozumieć =porozumiewać
zaufanie 1 trust <zaufać
więzień 574 prisoner <więzić
złamać 127 to break, to fracture; to violate <łamać =łamać
paliwo 16 fuel <palić
ojczyzna 187 homeland, native country <ojciec
Robert 309 a first name
kadencja 2 term of office
agent 44 agent; spy, secret agent
informacyjny 0 information-, news- <informacja
specjalista 55 specialist, expert <specjalny
skok 15 jump, leap; heist <skoczyć
środkowy 0 middle, central <środek
argument 9 argument, reason (for or against)
grozić 397 to threaten <groza =zagrozić
współpracować 28 to cooperate, to work together <pracować
obawiać 115 (się) to be afraid, fear
Dania 2 Denmark
twierdza 30 fortress, stronghold
spadać 13 to fall, to drop, to go down <spaść =spaść
wizja 2 vision
kupa 7 heap, pile; poo
negatywny 0 negative
kontynuować 10 to continue, to carry on with
produkować 10 to produce, to make, to manufacture =wyprodukować
popełnić 43 to commit (a crime), to make (a mistake) <pełnić =popełniać
uszkodzić 36 to damage, to injure <szkodzić =uszkadzać
wiatr 565 wind
życzenie 1 wish <życzyć
towar 24 goods, product, commodity
ludowy 0 folk, people’s <lud
kojarzyć 59 to associate; to know, to recognise =skojarzyć
nauczać 3 to teach (formal) <nauczyć =nauczyć
umożliwiać 13 to enable, to make possible <umożliwić =umożliwić
odzyskać 18 to recover, to regain, to get back <zyskać =odzyskiwać
dział 41 department, section
piłkarz 39 footballer <piłka
realizacja 2 carrying out, implementation, execution <realizować
kadra 22 staff, personnel; national team
kilkanaście 276 a dozen or so (11 to 19) <kilka
powieść 11 novel <powiedzieć
konstrukcja 2 construction, structure <konstruować
Janusz 60 a man’s name
koleś 419 bloke, dude; mate <kolega
zysk 15 profit, gain <zyskać
pałac 61 palace
tłum 5 crowd
wideo 56 video
narkotyk 15 (illegal) drug, narcotic
szczególność 11 (w szczególności) in particular <szczególny
video 167 video
kapitan 46 captain
wychować 18 to bring up, to raise <chować =wychowywać
oficer 107 officer (military, police)
spokojny 4 calm, quiet, peaceful <spokój
wytłumaczyć 14 to explain, to account for <tłumaczyć =tłumaczyć
wyraz 5 word; expression <wyrazić
morderstwo 16 murder <morderca
obrońca 42 defender; defence lawyer <obronić
obowiązywać 292 to be in force, be binding, apply <wiązać
wioska 6 (small) village <wieś
przeciwny 4 opposite, contrary; opposed, against <przeciw
prasa 7 the press; (printing) press
bitwa 346 battle <bić
Indie 203 India
zaatakować 8 to attack <atakować =atakować
porażka 6 defeat, failure <porazić
koszulka 6 T-shirt, sports shirt <koszula
prośba 497 request, plea <prosić
Węgry 587 Hungary <Węgier
Tomasz 99 a first name
ratować 10 to save, to rescue =uratować
Australia 2 Australia
zestawić 27 to put together; to compare <stawiać =zestawiać
ścieżka 6 path, track
węgiel 586 coal; carbon
spędzać 3 to spend (time) <spędzić =spędzić
popularność 11 popularity <popularny
wezwać 95 to summon, to call <zwać =wzywać
Meksyk 15 Mexico; Mexico City
wizerunek 23 image, likeness
poinformować 8 to inform <informować =informować
Krzysztof 46 a first name
wyrażać 3 to express <wyrazić =wyrazić
zabezpieczyć 14 to protect, to secure, to safeguard <bezpieczny =zabezpieczać
matematyka 20 mathematics, maths
późny 4 late
porozumienie 1 agreement <porozumieć
odległość 11 distance <odległy
opierać 3 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć
zastąpić 27 to replace, to stand in for <stąpać =zastępować
trwały 100 lasting, durable, permanent <trwać
oczekiwanie 1 expectation <oczekiwać
kilometr 76 kilometre <metr
wątpić 145 to doubt, to have doubts (about: w) =zwątpić
Wisła 572 the Vistula (a river)
wybaczyć 14 to forgive, to excuse =wybaczać
przedstawienie 1 performance, show <przedstawić
sektor 76 sector
mieszać 3 to mix, stir; (się) to meddle (in: do) =wymieszać
wyłączyć 14 to switch off, to turn off; to exclude <łączyć =wyłączać
grafika 20 graphics, graphic art; print
terytorium 53 territory
komunistyczny 0 communist <komunista
wykorzystanie 1 use, exploitation <wykorzystać
oświadczenie 1 statement <oświadczyć
tablica 30 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
strategia 2 strategy
uprawiać 3 to grow (crops); to do (a sport)
przekazywać 32 to pass on, to hand over, to convey <przekazać =przekazać
rozmiar 24 size, dimension, extent <miara
wyborca 42 voter <wybory
konkurencja 2 competition, rivals; event (in sport) <konkurować
pojedynczy 29 single, individual; singular <jeden
zwrot 9 return, refund; turn; phrase <zwrócić
spełniać 3 to fulfil, to satisfy; (się) to come true <spełnić =spełnić
modlitwa 7 prayer <modlić
prokurator 38 public prosecutor
księżyc 176 moon
kluczowy 0 key, crucial <klucz
bramka 6 goal (in sport); small gate <brama
poprawa 7 improvement <poprawić
powołać 18 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać
powiedzenie 1 saying <powiedzieć
ranny 4 wounded, injured; morning <rana
zestaw 5 set, kit, combination <zestawić
śledzić 90 to follow, to track, to spy on <ślad
żydowski 12 Jewish <Żyd
masowy 0 mass, large-scale <masa
spalić 35 to burn, to burn down <palić =spalać
rysunek 23 drawing <rysować
rzeczpospolita 521 republic (mainly of Poland), commonwealth <rzecz
zwycięzca 42 winner, victor <zwyciężyć
generał 154 general (an army officer)
tor 24 track, lane; path, course
odejście 21 departure <odejść
ukazać 77 to show, to reveal; (się) to appear =ukazywać
plakat 9 poster
finał 41 final (in sport); finale, ending
tryb 5 mode, way, procedure; mood (in grammar)
wskazać 77 to point to, to point out, to indicate =wskazywać
wypełnić 43 to fill, to fill in; to fulfil <pełny =wypełniać
udowodnić 43 to prove <dowód =udowadniać
cisza 30 silence, quiet <cichy
twardy 251 hard, tough, firm
brzeg 15 edge; shore, (river) bank
Anglia 2 England
wycofać 18 to withdraw, to pull out <cofać =wycofywać
aktywność 11 activity, being active <aktywny
budzić 90 to wake, to arouse; (się) to wake up =obudzić
skuteczny 4 effective <skutek
Grecja 2 Greece
reprezentacja 2 (national) team; representation <reprezentować
smak 15 taste, flavour
zmęczyć 14 to tire; (się) to get tired <męczyć =męczyć
czwartek 23 Thursday <czwarty
bajka 6 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
podwójny 0 double, twofold <dwa
odrzucić 40 to reject, to turn down; to throw back <rzucić =odrzucać
talent 9 talent, gift
puchar 24 cup (a trophy), goblet
wygrywać 3 to win <wygrać =wygrać
rozkaz 5 order, command <rozkazać
tragedia 2 tragedy
podziać 475 to mislay; (się) to get to, to vanish =podziewać
ukończyć 14 to finish, to complete <kończyć =kończyć
kłamać 427 to lie, tell lies =skłamać
zapominać 37 to forget <zapomnieć =zapomnieć
organizator 38 organiser <organizować
zamiana 7 exchange, swap, conversion <zamienić
Julia 2 a first name
pokaz 5 show, display, demonstration <pokazać
bomba 7 bomb
Rosjanin 149 Russian (a man) <Rosja
Jarosław 46 a man’s name
przerażać 105 to terrify, to scare, to horrify <przerazić =przerazić
skorzystać 73 to use, to take advantage (of: z) <korzystać =korzystać
śledztwo 16 investigation, inquiry <śledzić
kolano 16 knee
udzielać 3 to give, to grant (advice, permission) <udzielić =udzielić
komputerowy 0 computer- <komputer
dowolny 4 any (you like), free, arbitrary <wola
sekcja 2 section, department; post-mortem
spór 68 dispute, argument <spierać
Lech 99 a man’s name
kodeks 5 code (of laws or rules)
reguła 122 rule, principle
Szwecja 2 Sweden
procedura 22 procedure
zabójstwo 16 murder, killing, homicide <zabójca
Białoruś 247 Belarus
opłata 19 fee, charge <opłacić
finansować 10 to finance, to fund <finanse =sfinansować
uśmiech 81 smile <uśmiechnąć
dziki 384 wild, savage
Berlin 74 Berlin
zyskać 18 to gain, to win; to profit =zyskiwać
opór 68 resistance, opposition <oprzeć
podlegać 13 to be subject to, to come under
lina 7 rope, cable
fizyka 20 physics
obsługa 50 service, staff; operation (of a machine) <obsługiwać
mieścić 437 to have room for; (się) to fit, be located =zmieścić
zrozumienie 1 understanding <zrozumieć
przywódca 42 leader
zniszczenie 1 destruction, damage <zniszczyć
mechanizm 5 mechanism
dolny 0 lower, bottom <dół
nieważny 4 unimportant; invalid <ważny
ćwiczenie 1 exercise <ćwiczyć
żółty 114 yellow
zależność 11 dependence, relationship <zależny
padać 13 to fall; to rain, to snow <paść =paść
ciepło 111 warmth, heat <ciepły
wyścig 15 race <ścigać
debata 19 debate
skrzydło 111 wing
zasób 175 resource, stock, supply
paczka 6 parcel, packet; group of friends <paka
nielegalny 4 illegal <legalny
ograniczać 3 to limit, to restrict, to reduce <ograniczyć =ograniczyć
sądowy 0 court-, judicial, legal <sąd
sięgać 13 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciwieństwo 16 opposite, contrast <przeciwny
medycyna 7 medicine (the science)
warsztat 9 workshop; (repair) garage
wydawnictwo 16 publishing house, publisher <wydawać
stadion 5 stadium
zawiesić 96 to hang up; to suspend <wieszać =zawieszać
cyfrowy 0 digital <cyfra
turystyczny 0 tourist-, for tourists <turysta
Szczecin 74 Szczecin (a port city)
zamordować 8 to murder <mordować =mordować
motyw 5 motive; motif, theme
wystawić 27 to put out; to exhibit, to stage; to issue <stawiać =wystawiać
muzułmanin 289 Muslim
rasa 7 race (of people); breed
wada 31 fault, defect, drawback
przygotowywać 32 to prepare, to get ready <przygotować =przygotować
ruszać 3 to set off, to start; to move, to touch <ruszyć =ruszyć
nauczanie 1 teaching <nauczać
samobójstwo 16 suicide <samobójca
burmistrz 99 mayor (of a town)
uniknąć 136 to avoid, to escape =unikać
głupota 19 stupidity, foolishness <głupi
moda 89 fashion
wnętrze 57 interior, inside
izba 7 chamber, house (of parliament); room
wierny 4 faithful, loyal <wiara
zastanowić 597 to make (someone) think; (się) to think over =zastanawiać
ostateczny 4 final, ultimate <ostatek
powrócić 302 to return, to come back <wrócić =powracać
napiąć 441 to tighten, tense <piąć =napinać
obawa 7 fear, concern <obawiać
przekaz 5 message, communication; money order <przekazać
finanse 257 finance, finances
zbliżać 13 to bring closer; (się) to approach <zbliżyć =zbliżyć
realny 4 real, actual; realistic, feasible
spodnie 173 trousers
odwaga 50 courage, bravery <odważyć
widz 99 viewer, spectator <widzieć
mucha 192 fly (an insect); bow tie
rozpoczynać 3 to begin, to start <rozpocząć =rozpocząć
uznanie 1 recognition, esteem <uznać
spodobać 143 (się) to appeal (to), to be liked <podobać =podobać
emerytura 22 pension, retirement <emeryt
infrastruktura 22 infrastructure <struktura
fałszywy 34 false, fake; insincere <fałsz
skomplikować 8 to complicate <komplikować =komplikować
dostarczać 3 to deliver, to supply, to provide <dostarczyć =dostarczyć
redaktor 38 editor, journalist <redagować
aborcja 2 abortion
aspekt 9 aspect
książę 424 prince, duke
Brazylia 2 Brazil
show 185 show, spectacle
minimalny 0 minimal, minimum <minimum
złapać 127 to catch, to grab <łapać =łapać
piąty 58 fifth <pięć
żałować 106 to regret, to be sorry (for); to begrudge <żal =pożałować
przekroczyć 14 to cross, to exceed, to go beyond <kroczyć =przekraczać
trening 15 training, practice, workout <trenować
kulturowy 0 cultural (heritage, differences) <kultura
mandat 9 fine, (parking) ticket; seat in parliament
cień 91 shadow, shade
wtorek 23 Tuesday
górny 4 upper, top <góra
grób 175 grave, tomb
zbrojny 0 armed, military <zbroja
sztuczny 4 artificial, fake, false <sztuka
paść 141 to fall, to drop; to be said, to be heard =padać
doczekać 73 to live to see; (się) to wait and finally get <czekać
logo 56 logo
rodzić 90 to give birth (to); (się) to be born =urodzić
Holandia 2 the Netherlands, Holland
gorąco 264 heat; hot (of weather), warmly <gorący
tożsamość 11 identity <tożsamy
utrata 19 loss <utracić
powyższy 102 the above, given above <powyżej
chemiczny 0 chemical <chemia
zablokować 8 to block, to jam, to lock <blokować =blokować
gen 5 gene
burza 30 storm, thunderstorm
kulturalny 4 cultural; cultured, well-mannered <kultura
zdrowotny 0 health, health-related <zdrowie
łazienka 6 bathroom <łaźnia
kłopot 9 trouble, problem
słynny 4 famous, renowned <słynąć
placówka 6 institution, facility; (diplomatic) post
info 56 info <informacja
okej 457 OK, fine
Grzegorz 60 a man’s name
kontrakt 9 contract
Lublin 74 Lublin (a city in eastern Poland)
wiersz 49 poem, verse; line (of text)
zarejestrować 8 to register, to record <rejestrować =rejestrować
pizza 30 pizza
Korea 2 Korea
filozofia 2 philosophy
porozmawiać 73 to talk, to have a talk <rozmawiać =rozmawiać
publikować 10 to publish =opublikować
osiedle 221 housing estate, settlement <osiedlić
grunt 9 ground, land, soil
doskonały 100 perfect, excellent
Turcja 2 Turkey
danie 1 dish, course (of a meal)
wieczny 0 eternal, everlasting <wiek
litera 22 letter (of the alphabet)
niezwykły 123 unusual, extraordinary <zwykły
kula 2 ball (sphere); bullet; crutch
nóż 449 knife
krytyk 17 critic, reviewer <krytyka
rozszerzyć 14 to widen, to extend, to expand <szerzyć =rozszerzać
kieszeń 157 pocket
szlak 15 trail, route
butelka 6 bottle
szczery 541 sincere, honest, frank
pomieścić 63 to hold, to accommodate, to fit <mieścić =mieścić
przebieg 15 course (of events); mileage (of a car) <przebiegać
znaczący 29 significant, meaningful <znaczyć
strój 94 outfit, dress, costume
trend 25 trend
jesień 157 autumn
dal 196 the distance; (skok w dal) long jump
bzdura 22 nonsense, rubbish
anioł 342 angel
branża 30 industry, line of business
faza 7 phase, stage
czyn 5 act, deed, action <czynić
baba 7 (often rude) woman, old woman
literacki 12 literary <literatura
żal 61 regret, sorrow; grudge
biskup 69 bishop
komentować 10 to comment on =skomentować
uroczystość 11 ceremony, celebration <uroczysty
przyjazny 502 friendly <przyjaźń
Marcin 46 a first name
skrót 9 abbreviation; short cut; summary <skrócić
dostarczyć 14 to deliver, to supply, to provide =dostarczać
modlić 439 (się) to pray =pomodlić
psychiczny 0 mental, psychological <psychika
zachęcać 3 to encourage <zachęcić =zachęcić
brama 7 gate, gateway
panna 223 unmarried woman, Miss; (panna młoda) bride <pan
nota 19 mark, score; (diplomatic) note
potężny 4 powerful, mighty; huge <potęga
niezbędny 4 essential, indispensable <zbędny
zaproponować 8 to suggest, to propose, to offer <proponować =proponować
księżniczka 6 princess <książę
arabski 12 Arab, Arabic <Arab
tajny 4 secret, classified
przyjaźń 157 friendship
obrażać 3 to offend; (się) to take offence (at: na) <obrazić =obrazić
ciągły 75 constant, continuous <ciągnąć
protestować 28 to protest <protest =zaprotestować
Syria 2 Syria
prasowy 0 press (conference, officer) <prasa
podkreślać 3 to emphasise, to stress; to underline <podkreślić =podkreślić
kolekcja 2 collection
cytat 9 quotation, quote <cytować
pożar 24 fire, blaze <żar
otoczenie 1 surroundings <otoczyć
świeży 622 fresh, recent
top 5 top (clothing); top (of a ranking)
wysiłek 23 effort, exertion <wysilić
posiłek 23 meal <posilić
barwa 7 colour, shade; tone (of a voice)
ciasto 361 cake; dough, pastry
pasażer 107 passenger
prezydencki 12 presidential <prezydent
duma 7 pride
konieczność 11 necessity, need <konieczny
wirus 131 virus
gospodarstwo 16 farm; household <gospodarz
nastrój 94 mood, atmosphere <nastroić
królewski 12 royal, king’s <król
autorka 6 author (a woman) <autor
topić 132 to drown, to sink; to melt =utopić
gram 74 gram
departament 9 department (of a ministry)
potencjalny 0 potential <potencjał
odwiedzać 3 to visit <odwiedzić =odwiedzić
śmiech 81 laughter, laugh <śmiać
przygoda 89 adventure
godny 4 worthy, dignified
kąt 282 corner; angle
propaganda 31 propaganda
szok 15 shock
legenda 31 legend; key (to a map)
przyjaźnić 503 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić
tempo 16 pace, speed, tempo
cal 108 inch
narodzić 36 (się) to be born, arise <rodzić =rodzić
laska 6 walking stick, cane; babe (slang)
wystąpienie 1 speech, appearance <wystąpić
wykształcenie 1 education (what one has) <wykształcić
islam 5 Islam
udzielić 35 to give, to grant (advice, permission) <dzielić =udzielać
Kanada 31 Canada
towarzysz 39 companion; comrade
gwałt 9 rape; violence
przewaga 50 advantage, lead, superiority <przeważyć
autorstwo 16 authorship <autor
oprogramowanie 1 software <program
przemysłowy 0 industrial <przemysł
stwierdzenie 1 statement, assertion <stwierdzić
znajomość 11 knowledge; acquaintance <znajomy
maska 6 mask; bonnet (of a car)
wyobrażać 3 to imagine (with: sobie); to depict <wyobrazić =wyobrazić
majątek 23 property, estate, fortune <mieć
obserwacja 2 observation <obserwować
wyjaśniać 3 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić
wykazać 77 to show, to demonstrate, to prove =wykazywać
wynagrodzić 36 to reward, to compensate, to make up for <nagrodzić =wynagradzać
kopia 2 copy
chłop 360 peasant; (informal) guy, bloke
magiczny 0 magic, magical <magia
globalny 0 global, worldwide <glob
miasteczko 70 small town <miasto
wieża 30 tower; rook (in chess)
zamieszkać 18 to settle, to move in, to come to live <mieszkać =mieszkać
zatrudnienie 1 employment <zatrudnić
trzeć 687 to rub, to grate =zetrzeć
szary 178 grey; drab, ordinary
pokład 25 deck; (na pokładzie) on board; (coal) seam
dziewięć 183 nine
sms 527 text message
pozwolenie 1 permission, permit <pozwolić
trafiać 13 to hit (a target); to get to, to end up <trafić =trafić
napięcie 21 tension; voltage <napiąć
definicja 2 definition <definiować
ciśnienie 1 pressure, blood pressure <cisnąć
okropny 4 terrible, awful, horrible
ucieczka 6 escape, flight <uciec
ekonomia 2 economics
zrezygnować 8 to give up, to resign (from: z) <rezygnować =rezygnować
funkcjonariusz 39 officer (of the police or a similar service) <funkcja
grzech 81 sin
Stanisław 46 a first name
fotograf 46 photographer <fotografia
elektroniczny 0 electronic <elektronika
postęp 5 progress, advance <postępować
powtórzyć 14 to repeat; to revise (for a test) =powtarzać
dokładny 4 exact, precise; thorough
koncepcja 2 concept, idea, plan
nastawić 27 to set, adjust; to put on (to cook) <stawiać =nastawiać
dorosnąć 375 to grow up, to become an adult <rosnąć =dorastać
unikać 3 to avoid <uniknąć =uniknąć
chrześcijański 12 Christian <chrześcijanin
turysta 55 tourist
wyrzucić 40 to throw out, to throw away; to sack <rzucić =wyrzucać
ująć 117 to grasp, to capture; to put (in words) =ujmować
dwór 68 manor house; court; (na dworze) outside
ubezpieczyć 14 to insure <bezpieczny =ubezpieczać
kompleks 5 complex
niespodzianka 6 surprise <spodziewać
strzał 41 shot <strzelić
załoga 300 crew, staff, workforce
odmiana 7 variety, kind; change; inflection <odmienić
Józef 46 a first name
prokuratura 22 public prosecutor’s office <prokurator
gratulacje 203 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 300 floor
pozbyć 225 (się) to get rid of <zbyć =pozbywać
klatka 6 cage; stairwell; frame (of a film)
rzut 9 throw, shot, (free, corner) kick <rzucić
podatkowy 0 tax, fiscal <podatek
emisja 2 emission; broadcast; issue (of shares) <emitować
zetrzeć 603 to wipe off, to rub out; to grate <trzeć =ścierać
koalicja 2 coalition
złodziej 610 thief
bateria 2 battery; mixer tap
wrogi 198 hostile, enemy <wróg
front 9 front, front line
wzrok 15 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
administracyjny 0 administrative <administracja
wzrosnąć 323 to grow, to increase, to rise <rosnąć =wzrastać
osobowy 0 personal; passenger (car, train) <osoba
Włoch 195 Italian (a man)
żreć 625 to scoff, to gobble; to eat (of animals) =zeżreć
dotknąć 121 to touch; to affect, to hurt <tknąć =dotykać
wyjaśnienie 1 explanation <wyjaśnić
dążyć 67 to strive (for: do), to aim (at: do)
stawka 6 rate (of pay or tax); stake <stawiać
pośrednictwo 16 mediation, agency; (za pośrednictwem) via <pośrednik
śnieg 15 snow
honor 24 honour
wyznać 73 to confess, to admit <znać =wyznawać
basen 5 swimming pool; basin (of a river)
wątek 23 thread, plot, strand
róg 229 corner; horn
krąg 422 circle, ring
tematyka 20 subject matter, themes <temat
terapia 2 therapy, treatment
miliard 285 billion (a thousand million)
toczyć 59 to roll; to wage (war); (się) to go on =potoczyć
chrześcijanin 149 a Christian
rekord 25 record (best result)
budowlany 0 building (as in building site) <budowla
uczynić 72 to make, to do (formal) <czynić =czynić
naprawić 27 to repair, mend, fix =naprawiać
wynagrodzenie 1 pay, remuneration <wynagrodzić
jajko 70 egg <jajo
piętro 146 floor, storey
objaw 5 symptom, sign <objawić
przywrócić 40 to restore, to bring back <wrócić =przywracać
depresja 2 depression
okręg 15 district; (electoral) constituency <krąg
grecki 12 Greek <Grecja
Franciszek 62 a man’s name
trudność 11 difficulty <trudny
wyprawa 7 expedition, trip <wyprawić
telewizor 76 television set, TV <telewizja
kradzież 87 theft, stealing <kraść
zostawiać 3 to leave, to leave behind <zostawić =zostawić
przyroda 89 nature, the natural world
autorski 12 author’s, copyright; original <autor
pierś 267 breast, chest
metal 48 metal; heavy-metal fan (slang)
odpady 116 waste, refuse <odpadać
dowódca 42 commander <dowodzić
lokalizacja 2 location, site; locating <lokalizować
ufać 13 to trust =zaufać
msza 212 mass (in church)
nadzór 68 supervision, oversight
zabieg 15 (medical) procedure, treatment; effort <zabiegać
zapach 81 smell, scent, fragrance <pachnieć
przeć 501 to push, to press (for: do)
wymieniać 3 to exchange, to replace; to list, to name <wymienić =wymienić
lektura 22 reading; set book (at school)
prezentacja 2 presentation <prezentować
charakterystyczny 4 characteristic, typical (of: dla) <charakter
matura 22 final secondary-school exam
dostawa 7 delivery, supply <dostawić
ogarnąć 121 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać
ujawnić 43 to reveal, to disclose <jawny =ujawniać
działka 6 plot of land, allotment <dział
odniesienie 1 reference <odnieść
kibic 60 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludzkość 11 humanity, mankind <ludzki
kilkadziesiąt 414 several dozen (20 to 99) <kilka
kopać 152 to dig; to kick =wykopać
krytykować 10 to criticise <krytyka =skrytykować
chemia 2 chemistry; chemicals; (informal) chemo
Czechy 101 the Czech Republic, Czechia; Bohemia
zobowiązać 77 to oblige, to commit; (się) to undertake =zobowiązywać
ocean 5 ocean
targ 15 market; (in the plural) trade fair
uruchomić 27 to start (up), to launch <ruchomy =uruchamiać
kongres 5 congress, convention
obydwa 452 both <dwa
drogowy 0 road (as in road sign), traffic <droga
dziura 22 hole
życiowy 0 life, of life; practical, down-to-earth <życie
elektrownia 33 power station, power plant <elektryczny
uprawnić 43 to entitle, to authorise <prawo =uprawniać
bar 24 bar, snack bar
kapitał 41 capital (money)
dolina 7 valley <dół
kosmiczny 0 space, cosmic <kosmos
zlecić 40 to commission, to assign, to order (work) =zlecać
zapalić 35 to light, to switch on; to have a smoke <palić =zapalać
adwokat 44 lawyer, barrister
realizować 10 to carry out, to implement, to fulfil <realny =zrealizować
rzeczywisty 80 real, actual <rzecz
inteligentny 4 intelligent, clever <inteligencja
runda 31 round (in sport, of talks)
oznaczyć 14 to mark, to label, to tag <znaczyć =oznaczać
drewniany 0 wooden <drewno
blokować 10 to block, to obstruct =zablokować
uchwała 122 resolution (a formal decision) <uchwalić
sukienka 6 dress <suknia
dekada 31 decade
regulacja 2 regulation, adjustment <regulować
Jerzy 406 a first name
rejestr 24 register, record
kompletny 4 complete, total <komplet
obietnica 30 promise <obiecać
wskaźnik 26 indicator, pointer; index, rate <wskazać
łza 614 tear, teardrop
pomieszczenie 1 room, space <pomieścić
cmentarz 49 cemetery, graveyard
ranking 15 ranking, league table
nominacja 2 nomination, appointment <nominować
edukacyjny 0 educational <edukacja
dziedzictwo 16 heritage, legacy, inheritance <dziedzic
porwać 95 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
przewidywać 32 to predict, to foresee; to provide for <przewidzieć =przewidzieć
substancja 2 substance
ubezpieczenie 1 insurance <ubezpieczyć
nacisk 15 pressure; emphasis, stress <naciskać
skupiać 13 to gather, to focus; (się) to concentrate <skupić =skupić
plik 15 (computer) file; bundle, wad
ekologiczny 0 ecological, eco-friendly, organic <ekologia
prać 494 to wash (clothes) =wyprać
rejestracja 2 registration; reception (at a clinic) <rejestrować
cierpienie 1 suffering <cierpieć
zapewnienie 1 assurance <zapewnić
gdański 12 of Gdańsk <Gdańsk
radiowy 0 radio <radio
reżyser 38 (film, theatre) director
sekretarz 39 secretary (of an organisation, of state)
usuwać 3 to remove, to delete <usunąć =usunąć
dialog 15 dialogue
lew 86 lion
przekraczać 3 to cross, to exceed, to go beyond <przekroczyć =przekroczyć
wybitny 4 outstanding, eminent, distinguished <wybić
deklaracja 2 declaration, statement; (tax) return <deklarować
wzmocnić 43 to strengthen, to reinforce <mocny =wzmacniać
Rzym 5 Rome
rozgrywka 6 game, contest; (rozgrywki) league matches <rozgrywać
willa 2 villa, detached house
przestrzegać 3 to obey, to observe (rules); to warn <przestrzec
zwiększać 3 to increase <zwiększyć =zwiększyć
warstwa 7 layer; (social) class
dokonywać 32 to accomplish, to carry out, to make <dokonać =dokonać
łapać 152 to catch, to grab =złapać
licencja 2 licence
malować 10 to paint; (się) to put on make-up =namalować
spojrzenie 1 look, glance <spojrzeć
parafia 2 parish
konstytucyjny 0 constitutional <konstytucja
pasek 47 belt, strap; stripe, strip <pas
parlamentarny 0 parliamentary <parlament
dwadzieścia 630 twenty
morderca 42 murderer, killer <mordować
uroczy 29 charming, lovely <urok
suchy 536 dry
uzasadnić 43 to justify, to give reasons for <zasada =uzasadniać
gratulować 204 to congratulate =pogratulować
zaburzyć 14 to disturb, upset <burzyć =zaburzać
odrobina 7 a little, a bit, a touch <drobny
socjalny 0 social, welfare
obiecywać 103 to promise <obiecać =obiecać
zgodny 4 consistent (with: z); harmonious, agreeable <zgoda
świnia 156 pig; swine (a person)
położenie 1 location, position <położyć
kółko 70 small circle; wheel; (hobby) club <koło
niewinny 4 innocent <winny
milczeć 211 to be silent, say nothing
reagować 28 to react, to respond (to: na) =zareagować
wytrzymać 73 to stand, to endure; to last, to hold out <trzymać =wytrzymywać
uwolnić 43 to free, to release <wolny =uwalniać
Mateusz 60 a first name
językowy 0 language-, linguistic <język
zaakceptować 8 to accept, to approve <akceptować =akceptować
samochodowy 0 car, motor, automotive <samochód
mem 5 meme
Egipt 9 Egypt
brzuch 190 stomach, belly
zapas 5 supply, stock, reserve
walić 150 to bang, to hit; (się) to collapse =walnąć
organizm 5 organism, body <organ
cenny 4 valuable, precious <cena
technikum 53 technical secondary school
eksperyment 9 experiment
ulec 234 to give in, to yield; to undergo =ulegać
brązowy 0 brown; bronze <brąz
pokojowy 0 peace, peaceful; room (temperature) <pokój
tyłek 47 bottom, bum <tył
czynność 11 activity, action, task <czynny
lada 31 counter (in a shop)
interpretacja 2 interpretation <interpretować
załatwić 27 to arrange, to deal with, to sort out <łatwy =załatwiać
katolik 17 Catholic (a person)
zdolny 4 able, gifted; capable (of: do)
uderzenie 1 blow, hit, stroke <uderzyć
starcie 21 clash <zetrzeć
zdobywać 3 to win, to gain, to get; to conquer <zdobyć =zdobyć
zakazać 77 to forbid, to ban <kazać =zakazywać
nastolatek 62 teenager
dramat 9 drama; tragedy
podsumować 8 to sum up, to summarise <sumować =podsumowywać
zwolnienie 1 sick note; dismissal; exemption <zwolnić
brawo 16 bravo, well done; applause
wujek 62 uncle <wuj
głód 52 hunger, famine
zawartość 11 contents, content <zawrzeć
operacyjny 0 operating, operational, surgical <operacja
przesłuchać 18 to question, to interrogate; to listen to <słuchać =przesłuchiwać
senator 523 senator <senat
łeb 612 head (of an animal); nut, head (informal)
twórczość 11 creative work, output <twórczy
zamienić 72 to exchange, to swap; to turn (into: w) =zamieniać
płacz 61 crying, weeping <płakać
ciąć 365 to cut =pociąć
krzywda 31 harm, wrong, injustice
szyja 166 neck
mniejszość 11 minority <mniejszy
dwójka 6 two, number two; pair <dwa
węgierski 12 Hungarian <Węgier
autostrada 31 motorway
uzbroić 163 to arm; to equip <zbroić =uzbrajać
udostępnić 43 to make available, to share <dostępny =udostępniać
frank 112 franc
godność 11 dignity; surname (formal) <godny
tłumić 132 to suppress, to stifle, to muffle =stłumić
nawiązywać 32 to refer (to: do); to establish (contact) <nawiązać =nawiązać
plotka 6 rumour, piece of gossip <pleść
wrzucić 40 to throw in, to drop in; to post online <rzucić =wrzucać
urlop 5 holiday, leave (from work)
ukochany 562 beloved, favourite <kochać
potencjał 41 potential
teledysk 15 music video
energetyczny 0 energy-, power- (as in energy crisis) <energetyka
wychowanie 1 upbringing <wychować
poszukać 73 to look for, to have a look for <szukać =szukać
osobowość 11 personality <osobowy
spytać 18 to ask <pytać =pytać
samotny 4 lonely, solitary, single <sam
tymczasowy 0 temporary, provisional <tymczasem
tęsknić 310 to miss, to long (for: za) =zatęsknić
Czech 195 a Czech
zegarek 47 watch, wristwatch <zegar
singiel 525 single person; single (record)
lis 265 fox; sly person
nagrywać 3 to record (sound, video) <nagrać =nagrać
ignorować 10 to ignore =zignorować
oblicze 451 face (literary); (w obliczu) in the face of
słychać 66 can be heard; (co słychać?) how are things? <słyszeć
genialny 4 brilliant, of genius <geniusz
ocenić 72 to assess, judge; to grade <cenić =oceniać
dziecięcy 29 children’s, child’s; childlike <dziecko
róża 30 rose
zgłaszać 3 to report, to submit; (się) to come forward <zgłosić =zgłosić
wilk 112 wolf
senat 9 senate, upper house of parliament
drewno 256 wood, timber
nawiązać 77 to establish (contact); to refer (to: do) <wiązać =nawiązywać
stres 5 stress
doceniać 3 to appreciate, to value <docenić =docenić
zaburzenie 1 disorder <zaburzyć
mazowiecki 12 of Mazovia (the Warsaw region) <Mazowsze
korona 7 crown; koruna, krona (currency)
obudzić 36 to wake; (się) to wake up <budzić =budzić
wojewódzki 12 provincial, of a province <wojewoda
podkreślić 35 to emphasise, to stress; to underline <kreślić =podkreślać
srebrny 0 silver, silvery <srebro
odwrócić 40 to turn away, to turn round; to reverse <wrócić =odwracać
obniżyć 14 to lower, reduce <niski =obniżać
sumienie 1 conscience
postarać 143 (się) to try, to make an effort <starać =starać
salon 5 living room, lounge; salon, showroom
wyposażenie 1 equipment <wyposażyć
remont 9 renovation, repairs, redecorating
zaprezentować 8 to present, to show <prezentować =prezentować
komiks 5 comic, comic book
kobiecy 29 feminine, female, women’s <kobieta
poeta 109 poet
dystans 168 distance; detachment, reserve
urodzenie 1 birth <urodzić
sprawca 42 perpetrator, culprit <sprawić
Wojciech 99 a first name
pogrzeb 5 funeral <pogrzebać
błagać 13 to beg, to implore
dojście 21 access, approach <dojść
ukrycie 21 hiding, concealment <ukryć
zdążyć 88 to make it in time, to have time (to do) <dążyć =zdążać
okręt 9 ship, warship
morda 31 muzzle, snout; gob (rude)
banda 31 gang, bunch
świętować 10 to celebrate <święto
Mikołaj 273 a man’s name; Santa Claus
federacja 2 federation
łapa 7 paw; hand, mitt (informal)
niepełnosprawny 0 disabled <pełnosprawny
afera 22 scandal, shady affair
akceptować 10 to accept, to approve =zaakceptować
Francuz 69 Frenchman <Francja
zrealizować 8 to carry out, to implement, to fulfil <realizować =realizować
korzeń 91 root
polować 28 to hunt (for: na) =upolować
zaplanować 8 to plan <planować =planować
sól 544 salt
moralny 4 moral
lokal 48 premises; bar, restaurant
końcowy 0 final, closing <koniec
operator 38 operator (of a machine, a camera, a network) <operować
terrorysta 55 terrorist <terror
uzależnić 43 to make dependent; (się) to get addicted <zależny =uzależniać
ugrupowanie 1 (political) group, party <grupa
dotychczasowy 0 previous, existing up to now <dotychczas
recenzja 2 review (of a book, a film)
pasja 2 passion
użytek 23 use <użyć
wymaganie 1 requirement <wymagać
postrzegać 3 to perceive, to see (as: jako) <postrzec =postrzec
grono 16 group, circle (of people); bunch of grapes
zwyczaj 61 custom, habit
samodzielny 4 independent, self-reliant <sam
zabraknąć 590 to run out, to be missing <braknąć =brakować
kolorowy 34 colourful, coloured <kolor
dar 24 gift; talent
przyczynić 306 (się) to contribute (to: do) <czynić =przyczyniać
torba 549 bag
Gdynia 33 Gdynia (a port city)
narodzenie 1 birth (Boże Narodzenie: Christmas) <narodzić
dotykać 3 to touch; to affect <dotknąć =dotknąć
korporacja 2 corporation, large company
gol 262 goal (in sport)
echo 201 echo
taśma 7 tape, band; (conveyor) belt
chwalić 150 to praise; (się) to boast, to show off =pochwalić
badawczy 29 research (as in team); searching (look) <badać
obiecać 450 to promise =obiecywać
puścić 63 to let go, to release; to play (music) =puszczać
format 9 format, size
domagać 13 (się) to demand, to insist on
epoka 20 epoch, era, age
obrazić 93 to offend; (się) to take offence (at: na) <razić =obrażać
różowy 34 pink <róża
przeszkoda 89 obstacle, hindrance <przeszkodzić
wielkopolski 12 of Greater Poland (Wielkopolska) <Wielkopolska
przyjemny 4 pleasant, nice, enjoyable
kosmos 5 outer space, cosmos
akademicki 12 academic, university <akademia
pozostawić 27 to leave, to leave behind <zostawić =pozostawiać
przeciętny 4 average, ordinary, mediocre
fabuła 122 plot, story (of a film or book)
wyznaczyć 14 to set, to mark out; to appoint <znaczyć =wyznaczać
referendum 53 referendum
inspiracja 2 inspiration <inspirować
Bydgoszcz 250 Bydgoszcz (a city in Poland)
magia 2 magic
wywoływać 32 to cause, to trigger; to call out <wywołać =wywołać
serwer 76 server (computer)
tolerancja 2 tolerance <tolerować
zaznaczyć 14 to mark, to highlight; to stress <znaczyć =zaznaczać
Białystok 345 Białystok (a city in eastern Poland)
biblia 2 the Bible
naruszyć 14 to violate, breach; to disturb <ruszyć =naruszać
żałosny 110 pitiful, pathetic; miserable <żałość
likwidacja 2 closing down, liquidation, removal <likwidować
stwierdzać 3 to state; to find, to establish <stwierdzić =stwierdzić
kliknąć 136 to click <klikać =klikać
założyciel 134 founder <założyć
zaproszenie 1 invitation <zaprosić
nieruchomość 11 property, real estate <nieruchomy
obowiązkowy 0 compulsory, obligatory <obowiązek
olej 458 oil (for cooking, for an engine)
zdołać 143 to manage (to do something)
równość 11 equality <równy
elita 19 elite
przedsięwziąć 648 to undertake <wziąć
strajk 15 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 62 marshal; speaker (of parliament)
sterować 10 to steer, to control <ster
polecenie 1 order, command; recommendation <polecić
doba 148 24 hours, day and night; era
wyróżniać 3 to distinguish; (się) to stand out <wyróżnić =wyróżnić
zabezpieczenie 1 protection, safeguard <zabezpieczyć
rozpoznać 18 to recognise, to identify; to diagnose <poznać =rozpoznawać
ideologia 2 ideology
dieta 19 diet; travel allowance
opanować 8 to bring under control; to master (a skill) <panować =opanowywać
kolejowy 0 railway-, rail- <kolej
limit 9 limit
zmuszać 3 to force, to make (someone do something) <zmusić =zmusić
wyróżnić 43 to single out, to honour; (się) to stand out <różnić =wyróżniać
zbiornik 26 tank, container, reservoir <zbierać
zaangażowanie 1 commitment, involvement <zaangażować
oskarżenie 1 accusation, charge <oskarżyć
publiczność 11 audience, spectators, the public <publiczny
przeznaczenie 1 destiny; purpose <przeznaczyć
nick 443 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 134 (insulting) moron, idiot
startować 28 to start, to take off; to compete <start =wystartować
aktualizacja 2 update, updating <aktualizować
nastolatka 6 teenager (a girl) <nastolatek
zasłużyć 14 to deserve, to earn (something: na) <służyć =zasługiwać
szalony 314 mad, crazy, wild <szaleć
przedsięwzięcie 21 undertaking, venture <przedsięwziąć
profesjonalny 0 professional <profesja
podstawić 27 to put under; to substitute <stawiać =podstawiać
zmierzać 13 to head (for: do), to aim
udostępniać 3 to make available, to share <udostępnić =udostępnić
federalny 0 federal <federacja
oddychać 13 to breathe <dech =odetchnąć
pranie 1 laundry, washing <prać
zwyczajny 4 ordinary, usual, common <zwyczaj
kiepski 12 lousy, poor, bad
Karol 60 a man’s name
przysięgać 45 to swear, to vow <przysiąc =przysiąc
delikatny 4 delicate, gentle
osobny 0 separate
świątynia 156 temple, shrine <święty
lewica 30 the left (in politics) <lewy
gala 2 gala, awards ceremony
nudny 4 boring, dull <nuda
masło 269 butter
mit 9 myth
samorząd 25 local government, self-government <rząd
logika 20 logic
miecz 49 sword
rolniczy 29 agricultural, farming <rolnik
szkodliwy 34 harmful <szkodzić
medialny 0 media, media-friendly <media
wzywać 3 to call, to summon; to urge <wezwać =wezwać
komunikat 9 announcement, message <komunikować
zastępca 42 deputy, substitute, stand-in <zastępować
kalendarz 49 calendar, diary
maksymalny 0 maximum, maximal <maksimum
zerwać 95 to tear off; to pick; to break up (with: z) <rwać =zrywać
tylny 0 back, rear <tył
wyobraźnia 33 imagination <wyobrazić
rasizm 5 racism <rasa
wstydzić 291 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić
rakieta 19 rocket, missile; (tennis) racket
Aleksander 184 a man’s name
rock 112 rock (music)
interwencja 2 intervention <interweniować
rozrywka 6 entertainment, fun, pastime <rozrywać
wstęp 5 introduction; entry, admission <wstąpić
niebezpieczeństwo 16 danger <niebezpieczny
sos 5 sauce, gravy, dressing
redakcja 2 editorial office, editors; editing <redagować
zatoka 20 bay, gulf; sinus
ukraść 311 to steal <kraść =kraść
sława 7 fame; celebrity
imperium 53 empire
Donald 133 a man’s name
tajemniczy 29 mysterious <tajemnica
ginąć 391 to perish, to be killed; to get lost =zginąć
radziecki 12 Soviet <rada
agresja 2 aggression
kolacja 2 supper, evening meal
pomorski 12 Pomeranian, of Pomerania <Pomorze
Toruń 91 Toruń (a city)
obchód 52 round (of a ward); (plural) celebrations <obchodzić
doradca 42 adviser, consultant <doradzić
oparcie 21 back (of a chair); support <oprzeć
zdziwić 27 to surprise; (się) to be surprised <dziwić =dziwić
Aleksandra 278 a first name
cywilizacja 2 civilisation
transmisja 2 broadcast, transmission <transmitować
zaprojektować 8 to design, to plan <projektować =projektować
zaoferować 8 to offer <oferować =oferować
ustanowić 140 to establish; to set (a record) <stanowić =ustanawiać
wyznanie 1 confession, declaration; (religious) denomination <wyznać
kumpel 425 mate, pal
reprezentant 44 representative; (national) team player <reprezentować
sławny 4 famous <sława
alternatywa 7 alternative
współczuć 170 to feel sorry for, to sympathise with <czuć
zabawka 6 toy <zabawa
gitara 22 guitar
wstępny 0 preliminary, initial, introductory <wstęp
upaść 226 to fall (down), to collapse <paść =upadać
gospodarz 39 farmer; host, landlord
minimum 53 minimum, at least
strzała 122 arrow
personel 48 staff, personnel
ponowny 0 renewed, repeated <ponowić
żądanie 1 demand <żądać
mijać 3 to pass, go by <minąć =minąć
ukazywać 32 to show, to reveal; (się) to appear <ukazać =ukazać
szafa 7 wardrobe, cupboard
arena 7 arena; (international) stage, scene
standardowy 0 standard, usual <standard
kurczak 112 chicken <kurczę
pański 12 your (polite, to a man); lordly <pan
Łukasz 60 a first name
osiągać 3 to achieve, to reach, to attain <osiągnąć =osiągnąć
instrument 9 instrument
sprawozdanie 1 report, account <sprawa
oddalić 35 to dismiss (a claim); (się) to move away <daleki =oddalać
podejrzewać 3 to suspect
uprawa 7 cultivation, growing; crop <uprawiać
dostawca 42 supplier, provider; delivery man <dostawa
Marta 19 a first name
ego 56 ego
kolejność 11 order, sequence <kolejny
przesłuchanie 1 interrogation, hearing; audition <przesłuchać
zaskakiwać 84 to surprise, to take by surprise <zaskoczyć =zaskoczyć
opuszczać 3 to leave, to abandon; to lower; to skip <opuścić =opuścić
era 22 era, age
uszkodzenie 1 damage <uszkodzić
kryterium 53 criterion
wezwanie 1 call, summons <wezwać
smakować 28 to taste, to taste good <smak =posmakować
dusić 199 to strangle; to stew; (się) to choke =udusić
Maciej 60 a first name
architektura 22 architecture <architekt
bój 94 battle, combat
poznawać 161 to get to know, to meet; to recognise <poznać =poznać
papieros 86 cigarette <papier
zatwierdzić 36 to approve, to confirm <twierdzić =zatwierdzać
sprzeciw 5 objection, opposition <sprzeciwić
wesele 57 wedding reception, wedding <wesoły
kwas 5 acid
diabeł 373 devil
zbiorowy 0 collective, group <zbiór
porównywać 32 to compare <porównać =porównać
Irlandia 2 Ireland
tabletka 6 tablet, pill
zbliżyć 14 to bring closer; (się) to approach <bliski =zbliżać
sowiecki 12 Soviet (often disapproving)
motywacja 2 motivation <motywować
chmura 22 cloud
gwarantować 10 to guarantee =zagwarantować
skandal 48 scandal, outrage
zamknięcie 21 closing, closure <zamknąć
popatrzyć 88 to look (at: na), to have a look <patrzyć =patrzyć
archiwum 53 archive, archives
dominować 28 to dominate, to prevail =zdominować
laptop 131 laptop
rzadki 120 rare; thin, runny, sparse
pensja 2 salary, pay
kraść 421 to steal =ukraść
zaleta 19 advantage, virtue, good point
prawdopodobny 4 probable, likely <prawda
począć 180 to begin; to conceive (a child) =poczynać
historyk 17 historian <historia
gardło 111 throat
pierścień 91 ring
prysznic 498 shower (in a bathroom)
poezja 2 poetry
starożytny 4 ancient <stary
niepokoić 445 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić
zeznać 73 to testify, to state <znać =zeznawać
Ada 31 a woman’s name
lustro 146 mirror
strzelić 35 to shoot, to fire; to score (a goal) <strzała =strzelać
inteligencja 2 intelligence; intelligentsia
awans 168 promotion, advancement
prawicowy 0 right-wing <prawica
krytyczny 4 critical <krytyka
lewicowy 0 left-wing <lewica
bieda 31 poverty; trouble
fantastyczny 4 fantastic, wonderful; imaginary
smutek 23 sadness, sorrow
pogrzebać 127 to bury; to poke about, to rummage <grzebać =grzebać
niewolnik 17 slave <niewola
Tadeusz 60 a man’s name
trójka 6 three, number three; group of three <trzy
wpadać 13 to fall in, to drop in; to run into <wpaść =wpaść
mobilny 4 mobile
biologia 2 biology
konserwatywny 0 conservative
wypadać 13 to fall out; to fall on (a day); to be proper <wypaść =wypaść
zaginąć 237 to go missing, to get lost <ginąć =ginąć
absolwent 44 graduate, former student
wystarczający 29 sufficient <wystarczyć
włączać 3 to switch on, to turn on; to include <włączyć =włączyć
łaska 20 grace, mercy, favour
łam 5 column (na łamach: in the pages of) <łamać
sondaż 79 opinion poll, survey <sondować
przyłączyć 14 to attach, to connect; (się) to join in <łączyć =przyłączać
złość 11 anger, spite <zły
posiedzieć 485 to sit for a while, to stay a while <siedzieć =siedzieć
zanieczyścić 63 to pollute, to contaminate <nieczysty =zanieczyszczać
znikać 13 to disappear, to vanish <zniknąć =zniknąć
anime 56 anime (Japanese animation)
sojusz 528 alliance
przewidzieć 500 to predict, to foresee; to provide for <widzieć =przewidywać
obrót 217 turn, rotation; turnover (of a firm) <obrócić
karać 410 to punish <kara =ukarać
kościelny 0 church, ecclesiastical <kościół
pożyczka 6 loan <pożyczyć
puszcza 30 primeval forest, wilderness
warzywo 16 vegetable
nowość 11 novelty, new product <nowy
negocjacje 203 negotiations, talks <negocjować
indyjski 12 Indian (of India) <Indie
wdzięczny 4 grateful; graceful <wdzięk
pierwotny 4 original, primary; primeval <pierwszy
koszula 2 shirt
olbrzymi 82 huge, gigantic <olbrzym
kolumna 7 column; loudspeaker
szkodzić 162 to harm, to be bad for <szkoda =zaszkodzić
radny 513 councillor <rada
pogadać 73 to have a chat <gadać =gadać
ostrzec 197 to warn (of: przed) <strzec =ostrzegać
szczegółowy 34 detailed <szczegół
gang 15 gang
zagadnienie 1 issue, question, problem
słuszny 4 right, fair, justified
transakcja 2 transaction, deal
informatyka 20 computer science, IT
Portugalia 2 Portugal
wyraźny 4 clear, distinct <wyrazić
zaliczyć 14 to pass (a course); to count (among: do) <liczyć =zaliczać
świąteczny 0 Christmas, holiday, festive <święto
skontaktować 65 to put in touch; (się) to get in touch <kontaktować =kontaktować
zabronić 72 to forbid, to ban <bronić =zabraniać
areszt 9 custody, arrest; detention centre
potwierdzenie 1 confirmation <potwierdzić
otaczać 3 to surround <otoczyć =otoczyć
czołg 15 tank (military) <czołgać
naprawa 7 repair <naprawić
odszkodowanie 1 compensation, damages <szkoda
młodzieżowy 0 youth, for young people <młodzież
posługiwać 224 (się) to use, to make use of <posłużyć =posłużyć
lądować 28 to land <ląd =wylądować
rudy 274 ginger, red-haired, reddish-brown
atrakcyjny 4 attractive <atrakcja
skarga 50 complaint
dziesiątka 6 ten, number ten; (plural) dozens <dziesięć
przemiana 7 transformation, change <przemienić
słownik 26 dictionary <słowo
przechowywać 32 to store, to keep <przechować =przechować
ruski 12 Russian (informal, often rude); Ruthenian <Ruś
kostka 6 cube; ankle; dice <kość
sfera 22 sphere, area
tragiczny 4 tragic <tragedia
pieśń 472 song (solemn or traditional), hymn
grosz 49 grosz (a hundredth of a zloty)
opracowanie 1 study, paper; working out <opracować
Edward 133 a man’s name
rozprawa 7 (court) hearing, trial; treatise
ścigać 3 to chase, to pursue; (się) to race
sprawować 10 to hold (power, office); (się) to behave
dysk 15 disk, hard drive; discus
kompetencja 2 competence, skill; powers (in the plural)
przestępca 42 criminal, offender <przestąpić
ubiegły 75 last, past <ubiec
Smoleńsk 26 Smolensk (a city in Russia)
głosić 199 to proclaim, to preach <głos
Stefan 46 a man’s name
władca 42 ruler, sovereign <władać
zlecenie 1 commission, order (for work) <zlecić
zgłoszenie 1 application, report <zgłosić
alternatywny 0 alternative <alternatywa
integracja 2 integration <integrować
Ukrainiec 320 Ukrainian (a man) <Ukraina
kolonia 2 colony; summer camp (in the plural)
żartować 106 to joke, to be kidding <żart =zażartować
komórkowy 0 mobile (of a phone); cellular, cell- <komórka
zwalczać 3 to fight, to combat <zwalczyć =zwalczyć
strażnik 17 guard, warden <straż
Kinga 50 a woman’s name
wskazówka 6 hint, tip, clue; hand (of a clock) <wskazać
męczyć 59 to tire, torment; (się) to get tired <męka =zmęczyć
uprawnienie 1 entitlement, right <uprawnić
pakiet 9 package, packet, bundle
szósty 64 sixth <sześć
pocisk 15 missile, shell, bullet <ciskać
orientacja 2 orientation; sense of direction <orientować
centrala 2 headquarters, head office; switchboard
łańcuch 190 chain
presja 2 pressure
Argentyna 7 Argentina
turystyka 20 tourism <turysta
technologiczny 0 technological <technologia
plemię 298 tribe
Rafał 154 a man’s name
brzydki 120 ugly; nasty, bad
Iran 5 Iran
sprzątać 3 to clean, to tidy up, to clear away =posprzątać
orzec 460 to rule, to pronounce (in court) <rzec =orzekać
legia 2 legion (as in the French Foreign Legion)
uczciwy 34 honest, fair <uczcić
zapamiętać 18 to remember, to memorise <pamiętać =zapamiętywać
poprawka 6 correction, amendment; resit (of an exam) <poprawić
umożliwić 27 to enable, to make possible <możliwy =umożliwiać
konwencja 2 convention
głodny 4 hungry <głód
bal 108 ball (a formal dance)
aktorka 6 actress <aktor
wykazywać 32 to show, to demonstrate, to prove <wykazać =wykazać
policyjny 0 police (car, officer) <policja
zepsuć 125 to break, to spoil, to ruin <psuć =psuć
kraina 7 land, region <kraj
zasilać 3 to power, to supply, to feed <zasilić =zasilić
wykluczyć 14 to exclude, to rule out <klucz =wykluczać
podsumowanie 1 summary <podsumować
odmienny 0 different, dissimilar <odmienić
wirtualny 0 virtual
odpowiednik 26 equivalent, counterpart <odpowiedni
leśny 0 forest, woodland <las
dyskryminacja 2 discrimination <dyskryminować
zatrudniać 3 to employ, to hire, to take on <zatrudnić =zatrudnić
dyskutować 10 to discuss, to debate =przedyskutować
powietrzny 0 air, aerial <powietrze
próg 229 threshold, doorstep
Węgier 647 Hungarian (a man)
prześladować 10 to persecute, to harass, to haunt
sportowiec 124 sportsman, athlete <sportowy
poprawiać 3 to correct, to improve, to adjust <poprawić =poprawić
legalny 4 legal, lawful
cytować 10 to quote, to cite =zacytować
totalny 0 total, complete
liberalny 4 liberal <liberał
zeznanie 1 testimony; (tax) return <zeznać
ambasador 340 ambassador
Irak 15 Iraq
obręb 5 area, bounds; (w obrębie) within
korytarz 49 corridor, hallway
skała 122 rock, crag
grzyb 265 mushroom, fungus
wyrażenie 1 expression <wyrazić
brudny 4 dirty <brud
odczuwać 3 to feel, to sense <odczuć =odczuć
cola 2 cola
przywilej 61 privilege
zatytułować 119 to title, to give a title to <tytułować =tytułować
pop 5 pop (music)
górski 12 mountain-, of the mountains <góra
portret 9 portrait
junior 38 junior (in sport or a firm)
popełniać 3 to commit (a crime), to make (a mistake) <popełnić =popełnić
kontynent 9 continent
Mariusz 60 a man’s name
przyzwyczaić 307 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać
psycholog 507 psychologist <psychologia
instalacja 2 installation; wiring, pipework <instalować
składnik 26 ingredient, component <skład
cenić 357 to value, to think highly of <cena
szerokość 11 width, breadth; latitude <szeroki
górnik 17 miner <góra
zbadać 18 to examine, to investigate, to test <badać =badać
agresywny 4 aggressive <agresja
opłacać 3 to pay, to pay for; (się) to be worth it <opłacić =opłacić
Agnieszka 6 a first name
regularny 4 regular <reguła
paznokieć 468 nail (on a finger or toe)
międzyczas 5 (w międzyczasie) in the meantime <czas
priorytet 9 priority
śliczny 4 lovely, pretty
kuzyn 69 cousin
wykonawca 42 performer; contractor <wykonać
Antoni 343 a man’s name
zaliczać 3 to count (among: do); to pass, to complete <zaliczyć =zaliczyć
obsługiwać 84 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć
worek 47 sack, bag <wór
naruszenie 1 violation <naruszyć
laboratorium 53 laboratory, lab
dotacja 2 subsidy, grant <dotować
rocznik 26 year group, vintage; yearbook <roczny
waluta 19 currency
domena 7 domain, field; (internet) domain
gest 92 gesture
gust 400 taste (what one likes)
ropa 7 crude oil, petroleum; pus
wózek 47 pram, pushchair; trolley; wheelchair <wóz
szaleństwo 16 madness, craze <szalony
tegoroczny 0 this year’s <rok
kontrowersyjny 0 controversial <kontrowersja
równowaga 50 balance, equilibrium <waga
podziwiać 3 to admire <dziwić
komunista 55 communist <komunizm
chętny 4 willing, eager, keen <chęć
wybudować 8 to build, to construct <budować =budować
ocalić 35 to save, rescue <cały =ocalać
przepływ 5 flow <przepływać
zagłosować 65 to vote <głosować =głosować
staw 5 pond; joint (in the body)
obwód 52 circumference; circuit; district <obwodzić
potwór 489 monster
zapoznać 18 to acquaint; (się) to get to know <poznać =zapoznawać
odważny 4 brave, courageous, bold <odwaga
kształcić 158 to educate, train <kształt =wykształcić
współpracownik 17 co-worker, associate, collaborator <pracownik
Beata 19 a woman’s name
wypuścić 63 to let out, to release; to drop <puścić =wypuszczać
biologiczny 0 biological <biologia
przejęcie 21 takeover; excitement <przejąć
przedni 186 front, at the front <przód
zdrada 31 betrayal, treason; infidelity <zdradzić
łódzki 12 of Łódź <Łódź
aresztowanie 1 arrest <aresztować
wisieć 571 to hang
biznesowy 0 business (as in business plan) <biznes
wzgórze 57 hill <góra
Litwa 7 Lithuania
odczuć 125 to feel, to sense <czuć =odczuwać
zauważać 37 to notice; to remark, to point out <zauważyć =zauważyć
nerw 5 nerve
lać 284 to pour; to beat, thrash (informal) =nalać
kult 9 cult, worship
van 86 van, people carrier
końcówka 6 ending, final part; tip <końcowy
sprawiedliwy 34 just, fair
ukarać 561 to punish <karać =karać
ankieta 19 survey, questionnaire
statystyczny 0 statistical; average <statystyka
flota 19 fleet
docierać 13 to reach, to get (to: do) <dotrzeć =dotrzeć
stulecie 57 century; centenary <sto
Rzeszów 174 Rzeszów (a city in Poland)
marynarka 6 jacket (of a suit); navy <marynarz
pieszy 102 walking, on foot; pedestrian
intencja 2 intention
bieżący 29 current; running (water)
wygodny 4 comfortable, convenient <wygoda
sok 15 juice; sap
wczorajszy 102 yesterday’s <wczoraj
zanieczyszczenie 1 pollution <zanieczyścić
Katarzyna 7 a first name
mięsień 288 muscle <mięso
pilnować 10 to guard, to watch over, to look after <pilny =przypilnować
gromadzić 90 to gather, to collect <gromada =zgromadzić
odwołanie 1 appeal; cancellation <odwołać
emigracja 2 emigration, exile <emigrować
rolny 0 agricultural, farm <rola
Opole 221 Opole (a city)
czekolada 31 chocolate
naczynie 1 dish, vessel, container
wyprodukować 8 to produce, to manufacture <produkować =produkować
dopuścić 63 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać
ustalenie 1 finding, arrangement <ustalić
makijaż 79 make-up
filtr 388 filter
skrajny 4 extreme; outermost <skraj
szykować 10 to prepare, to get ready =przyszykować
zapalenie 1 inflammation <zapalić
bankowy 0 bank (as in bank account), banking <bank
Szwajcaria 2 Switzerland
spektakl 48 performance, show, play
nagły 123 sudden, urgent
zamieszać 18 to stir, to mix; to involve (in: w) <mieszać =mieszać
trawa 7 grass
tendencja 2 tendency, trend
odciąć 454 to cut off <ciąć =odcinać
wybuchnąć 579 to explode, to erupt, to break out <buchnąć =wybuchać
dziewczę 200 girl (literary); (plural) girls
randka 6 date (a romantic meeting)
zazdrościć 599 to envy, to be jealous of <zazdrość =pozazdrościć
przekonywać 499 to persuade, to try to convince <przekonać =przekonać
wartościowy 34 valuable <wartość
Zbigniew 46 a man’s name
świadectwo 16 certificate, school report; testimony <świadek
meksykański 12 Mexican <Meksyk
figura 22 figure, shape; statue; chess piece
rozwiązywać 32 to solve; to untie; to terminate (a contract) <rozwiązać =rozwiązać
porzucić 40 to abandon, to give up, to dump <rzucić =porzucać
Bruksela 2 Brussels
antena 7 aerial, antenna; (na antenie) on air
siedzenie 1 seat <siedzieć
toaleta 19 toilet
mokry 178 wet
pozostawiać 3 to leave, to leave behind <pozostawić =pozostawić
rozważać 3 to consider, to think over <rozważyć =rozważyć
nagi 198 naked, bare
obywatelstwo 16 citizenship <obywatel
surowy 34 raw; strict, severe, harsh
gubernator 38 governor
praktyczny 4 practical <praktyka
inwestor 38 investor <inwestować
rezygnacja 2 resignation, giving up <rezygnować
krawędź 210 edge, brink
prawica 30 the right (in politics) <prawy
kancelaria 2 law firm, office; chancellery
ścisły 255 strict, exact; close, tight <ścisnąć
intensywny 4 intensive, intense
Norwegia 2 Norway
konsument 44 consumer <konsumować
pita 19 pitta bread
gwarancja 2 guarantee, warranty <gwarantować
równać 45 to level, to equate; (się) to equal <równy =zrównać
deska 6 board, plank
izraelski 12 Israeli <Izrael
staranie 1 effort <starać
zniesienie 1 abolition (nie do zniesienia: unbearable) <znieść
ambasada 31 embassy
puszczać 3 to let go, to release; to play (music) <puścić =puścić
Ryszard 133 a man’s name
tok 15 course, progress; (w toku) under way
kamienica 30 town house, old block of flats <kamień
generacja 2 generation
polka 6 polka (the dance)
tabela 2 table (of data), chart
wypłata 19 payment, pay; withdrawal <wypłacić
powiązanie 1 link, connection <powiązać
prywatność 11 privacy <prywatny
duchowy 0 spiritual <duch
klinika 20 clinic, teaching hospital
przypadkowy 0 accidental, chance, random <przypadek
Olsztyn 74 Olsztyn (a city in north-east Poland)
ulegać 13 to give in, to yield; to undergo <ulec =ulec
Kazimierz 273 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 48 appeal; assembly, roll call
piłkarski 12 football (match, club) <piłkarz
tron 5 throne
pojemność 11 capacity, volume <pojemny
telefoniczny 0 telephone-, by phone <telefon
traktowanie 1 treatment <traktować
miano 16 name, title (formal)
opóźnić 43 to delay, to hold up <późny =opóźniać
zupa 7 soup
burzyć 59 to demolish; to stir up <burza =zburzyć
zamieszkiwać 84 to inhabit, to live in <zamieszkać =zamieszkać
krowa 71 cow
olać 160 to ignore, to not bother with (slang) <lać =olewać
transfer 24 transfer
zezwolić 305 to permit, to allow =zezwalać
kilkaset 415 several hundred <kilka
czuły 100 tender; sensitive <czuć
Sara 22 a woman’s name
cenzura 22 censorship
radykalny 4 radical, drastic
lekarski 12 medical, doctor’s <lekarz
zasługa 50 merit, credit, service <zasłużyć
czołowy 0 leading, foremost; head-on <czoło
tygodnik 26 weekly (magazine) <tydzień
zabytek 23 historic building, monument, relic
kanapka 6 sandwich
organizacyjny 0 organisational <organizacja
promieniować 28 to radiate <promień
lubelski 12 Lublin, of Lublin <Lublin
Jakub 46 a first name
instrukcja 2 instructions, manual <instruować
niepotrzebny 4 unnecessary, not needed <potrzebny
dyscyplina 7 discipline; branch (of sport, science)
przeniesienie 1 transfer <przenieść
zamieścić 63 to publish, to post, to place <mieścić =zamieszczać
zapobiegać 13 to prevent <zapobiec =zapobiec
suka 20 female dog; bitch (an insult)
chaos 5 chaos
piwnica 30 cellar, basement <piwo
zróżnicować 8 to differentiate, to diversify <różnicować =różnicować
dystrybucja 2 distribution <dystrybuować
niedawny 4 recent <dawny
obrzydliwy 34 disgusting, revolting <obrzydzić
honorowy 0 honorary; honourable <honor
ciekawostka 6 interesting fact, curiosity <ciekawy
wytwarzać 3 to produce, to make, to generate <wytworzyć =wytworzyć
osa 7 wasp
smoleński 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 2 Romania
rzesza 30 crowd, throng, masses; (Rzesza) Reich
Joanna 7 a first name
marketing 15 marketing
zwłoka 20 delay <zwlekać
społecznościowy 0 community; social (media, networks) <społeczność
romantyczny 4 romantic
komenda 31 command; police headquarters
Kijów 174 Kyiv
ród 52 family line, clan, house
przesada 31 exaggeration, excess <przesadzić
troska 20 care, concern, worry
samorządowy 0 local-government, municipal <samorząd
okupacja 2 occupation (by an army) <okupować
zasadniczy 29 fundamental, basic, essential <zasada
powołanie 1 vocation, calling; call-up <powołać
oburzyć 14 to outrage; (się) to be outraged <burzyć =oburzać
miękki 120 soft
Słowacja 2 Slovakia
śmierdzieć 617 to stink, to smell bad
skuteczność 11 effectiveness <skuteczny
szyba 7 window pane, sheet of glass
Małgorzata 19 a first name
nieliczny 4 few, not many <liczny
porządny 4 decent, respectable; tidy; proper <porządek
geniusz 39 genius
płuco 201 lung
podwyżka 6 rise (in pay, in prices) <podwyższyć
rozgrywać 3 to play (a match); (się) to take place <rozegrać =rozegrać
powiadomić 27 to notify, to inform <wiadomy =powiadamiać
odsetek 47 percentage, proportion <sto
płatny 0 paid, payable, not free <płacić
badacz 39 researcher, scholar <badać
hit 9 hit, big success
katedra 22 cathedral; university department
czynny 4 active; open (of a shop) <czyn
obalić 35 to overthrow, topple; to refute <walić =obalać
polowanie 1 hunt, hunting <polować
tarcza 30 shield; target; dial, disc
Roman 46 a man’s name
wyzwolić 582 to liberate, to free, to release =wyzwalać
czapka 6 cap, hat
koszmar 24 nightmare
etniczny 0 ethnic
turecki 12 Turkish <Turek
portfel 108 wallet; portfolio
pistolet 9 pistol, gun
zawieszenie 1 suspension <zawiesić
płaski 12 flat
marny 4 poor, meagre, miserable
kardynał 154 cardinal
zatrzymywać 32 to stop; to keep; to detain, to arrest <zatrzymać =zatrzymać
notatka 6 note, memo <notować
ostrzeżenie 1 warning <ostrzec
kształtować 10 to shape, form <kształt =ukształtować
formuła 122 formula, set form of words
logiczny 4 logical <logika
Austria 2 Austria
identyczny 0 identical
znakomity 114 excellent, superb, outstanding
wywodzić 90 to derive; (się) to come (from: z) <wodzić =wywieść
goły 75 naked, bare
rozszerzenie 1 extension, widening <rozszerzyć
Belgia 2 Belgium
świadczenie 1 benefit (payment), service <świadczyć
kontynuacja 2 continuation; sequel <kontynuować
bohaterka 6 heroine; main character (a woman) <bohater
senior 38 senior citizen; senior, elder
emocjonalny 0 emotional <emocja
przetłumaczyć 14 to translate <tłumaczyć =tłumaczyć
promieniowanie 1 radiation <promieniować
Serbia 2 Serbia
zmierzyć 14 to measure; (się) to face, to take on <mierzyć =mierzyć
unijny 0 EU-, of the European Union <unia
Arab 46 an Arab
Barcelona 7 Barcelona
psychologiczny 0 psychological <psychologia
paszport 9 passport
protokół 172 minutes, official report; protocol
uwięzić 563 to imprison; to trap <więzić =więzić
golić 263 to shave <goły =ogolić
akcent 9 accent; stress, emphasis
czerpać 152 to draw, to get, to derive (from: z) =zaczerpnąć
Chicago 56 Chicago
okręgowy 0 district, regional <okręg
ujęcie 21 shot, take; approach; capture <ująć
klimatyczny 0 climate-, climatic; atmospheric <klimat
specyficzny 0 peculiar, distinctive, specific
krzyk 15 shout, scream, cry <krzyczeć
egzekucja 2 execution; enforcement (of a debt) <egzekwować
brazylijski 12 Brazilian <Brazylia
projektować 10 to design, to plan <projekt =zaprojektować
team 5 team
studencki 12 student-, students’ <student
cięcie 21 cut <ciąć
pożegnać 18 to say goodbye to <żegnać =żegnać
pudełko 70 box, small box <pudło
posiedzenie 1 sitting, session <posiedzieć
torebka 6 handbag; small bag, packet <torba
wypełniać 3 to fill, to fill in; to fulfil <wypełnić =wypełnić
oryginał 41 original
półka 6 shelf
oszczędność 11 saving, thrift; (oszczędności) savings <oszczędny
Madryt 9 Madrid
zbiórka 6 collection, fundraiser; assembly <zbierać
zapytanie 1 query, inquiry <zapytać
ceremonia 2 ceremony
tag 15 tag (on a web page)
homoseksualny 0 homosexual, gay <seksualny
cierpliwość 11 patience <cierpliwy
pielęgniarka 6 nurse (a woman) <pielęgnować
manipulacja 2 manipulation <manipulować
mierzyć 59 to measure; to try on; to aim (at: do) <miara =zmierzyć
szkło 316 glass (the material)
opona 7 tyre
umieszczać 3 to place, to put <umieścić =umieścić
odczucie 21 feeling, sensation <odczuć
kosz 49 basket, bin; basketball (informal)
świecić 283 to shine, to glow =zaświecić
skromny 4 modest, humble
poród 52 childbirth, labour, delivery <rodzić
oczyścić 63 to clean, to purify; to clear (of blame) <czyścić =oczyszczać
zatrzymanie 1 arrest, detention; stopping <zatrzymać
islamski 12 Islamic <islam
fotograficzny 0 photographic <fotografia
postanowienie 1 decision, resolution <postanowić
dawka 6 dose <dawać
rzymski 12 Roman <Rzym
krążyć 67 to circle, circulate, go round <krąg
przełom 5 breakthrough, turning point; turn (of a year) <przełamać
dochodzenie 1 investigation <dochodzić
smaczny 4 tasty, delicious <smak
uniwersalny 4 universal; all-purpose
Gabriela 2 a woman’s name <Gabriel
roboczy 29 working, work; draft <robota
skrzyżować 8 to cross <krzyż =krzyżować
zareagować 65 to react, to respond <reagować =reagować
inspirować 10 to inspire =zainspirować
ewolucja 2 evolution
alarm 5 alarm, alert
Dawid 133 a man’s name
nadzwyczajny 0 extraordinary, exceptional <zwyczajny
przodek 62 ancestor, forefather <przód
kurtka 6 jacket
parking 15 car park
powiatowy 0 county, district <powiat
Maryja 436 the Virgin Mary
mieszkalny 0 residential, for living in <mieszkać
bezrobocie 57 unemployment <robota
graniczny 0 border-, frontier- <granica
ryj 519 snout (of a pig); mug, face (rude) <ryć
bolesny 110 painful, sore <ból
wrzucać 3 to throw in, to drop in; to post online <wrzucić =wrzucić
tunel 48 tunnel
zarobek 23 earnings, pay <zarobić
Gabriel 60 Gabriel
witryna 7 website; shop window, display case
potęga 50 power, might
pogodzić 477 to reconcile; (się) to make up, to accept <godzić =godzić
porada 31 advice, consultation <poradzić
narazić 93 to expose (to: na), put at risk <razić =narażać
narodowość 11 nationality, ethnicity <narodowy
pragnienie 1 desire, wish; thirst <pragnąć
rozsądny 4 sensible, reasonable <rozsądek
serbski 12 Serbian <Serbia
duchowny 0 clergyman; clerical, of the clergy <duch
atomowy 0 atomic, nuclear <atom
opiekun 46 guardian, carer, supervisor <opieka
Kamila 409 a woman’s name <Kamil
kłócić 283 (się) to quarrel, argue =pokłócić
odgrywać 3 to play (a part), to act out <odegrać =odegrać
meta 19 finishing line, finish
wystawiać 3 to put out; to exhibit, to stage; to issue <wystawić =wystawić
zadbać 18 to take care (of: o), to see to <dbać =dbać
tlen 5 oxygen
statystyk 17 statistician <statystyka
socjalistyczny 0 socialist <socjalista
przesłanie 1 message (of a book, a film) <przesłać
jama 7 pit, den, burrow; cavity
wąż 585 snake; hose
wypaść 141 to fall out; to turn out; to crop up <paść =wypadać
moneta 19 coin
grupowy 0 group-, collective <grupa
niedźwiedź 214 bear
spełnienie 1 fulfilment <spełnić
dorastać 13 to grow up; to measure up (to: do) <dorosnąć =dorosnąć
krajobraz 5 landscape, scenery <obraz
uderzać 3 to hit, to strike <uderzyć =uderzyć
niepokój 446 anxiety, concern; unrest <pokój
tatuaż 79 tattoo <tatuować
rywal 134 rival
jedność 11 unity, oneness <jeden
zaawansować 8 to advance, to take further <awansować
zmniejszać 3 to reduce, to decrease <zmniejszyć =zmniejszyć
sztab 5 headquarters, (general) staff; team
masakra 22 massacre; disaster (informal)
zależny 0 dependent (on: od) <zależeć
nurt 9 current, stream; trend
wylądować 65 to land; to end up (somewhere) <lądować =lądować
sprzyjać 13 to favour, to be good for
teatralny 0 theatre-, theatrical <teatr
rywalizacja 2 rivalry, competition <rywalizować
wąski 584 narrow, tight
Artur 107 a man’s name
blokada 31 blockade, block; lock <blokować
korek 47 cork, stopper; traffic jam
pomijać 3 to leave out, to omit, to pass over <pominąć =pominąć
charakteryzować 10 to characterise; (się) to be characterised by <charakter =scharakteryzować
hymn 5 anthem, hymn
homoseksualista 55 homosexual, gay man <homoseksualny
Karolina 7 a woman’s name <Karol
panel 48 panel; panel discussion; laminate floorboard
zaskoczenie 1 surprise <zaskoczyć
całować 10 to kiss =pocałować
uczestnictwo 16 participation <uczestnik
regulamin 5 rules, regulations
ogłaszać 3 to announce, to declare <ogłosić =ogłosić
słabość 11 weakness <słaby
etat 9 permanent post, full-time job
swoboda 89 freedom, ease
słowacki 12 Slovak <Słowak
intelektualny 0 intellectual <intelekt
metalowy 0 metal, made of metal <metal
gniew 5 anger, wrath
gniazdo 392 nest; electric socket
Kamil 60 Kamil
autorytet 9 authority; a respected figure, role model
zdrajca 42 traitor <zdradzić
trwanie 1 duration <trwać
Adrian 46 a man’s name
ówczesny 138 of that time, the then <czas
odbudowa 71 rebuilding, reconstruction <odbudować
pomylić 35 to mix up; (się) to make a mistake <mylić =mylić
ewentualny 0 possible, potential
słuchawka 6 (phone) receiver, earphone, headphone <słuchać
ukończenie 1 completion <ukończyć
szkolnictwo 16 education system, schools <szkolny
poniższy 102 the following, given below <poniżej
ławka 6 bench; (school) desk <ława
wrażliwy 34 sensitive (to: na)
sprzeciwić 83 (się) to oppose, to object to <przeciw =sprzeciwiać
chrześcijaństwo 16 Christianity <chrześcijanin
skrzynka 6 box, crate; letterbox, inbox <skrzynia
porno 167 porn, pornographic
oboje 239 both (a man and a woman)
minus 246 minus; drawback
zobowiązanie 1 commitment, obligation <zobowiązać
dostosować 8 to adapt, to adjust (to: do) <stosować =dostosowywać
trząść 552 to shake; (się) to shiver, to tremble =zatrząść
pułkownik 17 colonel <pułk
szczebel 207 rung (of a ladder); level, rank
miłośnik 17 enthusiast, fan, lover (of something) <miłość
pozdrowić 140 to greet, to send regards to <zdrowy =pozdrawiać
Natalia 2 a woman’s name
Kongo 51 Congo
pomyłka 6 mistake; wrong number <pomylić
pochwalić 35 to praise; (się) to boast, to show off <chwalić =chwalić
stypendium 53 scholarship, grant
tkwić 318 to be stuck, to stay; to lie (in: w)
błędny 4 wrong, mistaken <błąd
egzemplarz 49 copy (of a book), specimen
rura 22 pipe, tube
zechcieć 601 to want, to be willing, to care to <chcieć =chcieć
geografia 2 geography
skakać 526 to jump, to leap, to hop <skoczyć =skoczyć
monitorować 10 to monitor <monitor
kciuk 275 thumb
Laura 22 a woman’s name
graficzny 0 graphic, graphics- <grafika
wyciąć 322 to cut out, to cut down <ciąć =wycinać
przybycie 21 arrival <przybyć
pocztowy 0 postal, post (office, van) <poczta
przebiegać 115 to go, to proceed; to run (through, across) <przebiec =przebiec
konfederacja 2 confederation, confederacy
ważyć 59 to weigh <waga =zważyć
broda 89 beard; chin
muzułmański 12 Muslim <muzułmanin
Kielce 173 Kielce (a city)
fotel 389 armchair, seat
zakazić 93 to infect, to contaminate =zakażać
skrzyżowanie 1 crossroads, junction <skrzyżować
dywan 5 carpet, rug
mechanika 20 mechanics
strategiczny 0 strategic <strategia
ciężarówka 6 lorry, truck <ciężarowy
nieprawda 31 untruth, lie; (it is) not true <prawda
juan 86 yuan (the Chinese currency)
chować 3 to hide, to put away; to bury =schować
zaszkodzić 142 to harm, to damage, to be bad for <szkodzić =szkodzić
nakaz 5 order, warrant <nakazać
składka 6 contribution, premium, membership fee <składać
pyszny 4 delicious; proud, haughty <pycha
stado 231 herd, flock
narracja 2 narration, narrative
pachnieć 463 to smell (of something), to smell nice
śmiertelny 4 fatal, deadly, mortal <śmierć
opakować 8 to wrap up <pakować
partyjny 0 party, of a political party <partia
twierdzenie 1 claim; theorem <twierdzić
zrozumiały 100 understandable, clear <zrozumieć
faktyczny 0 actual, real <fakt
orzeczenie 1 ruling; (grammar) predicate <orzec
amunicja 2 ammunition
rozwojowy 0 developmental, development <rozwój
psi 82 dog’s, canine <pies
rozczarować 8 to disappoint; (się) to be disappointed <czarować =rozczarowywać
zadziałać 73 to work, to take effect; to act <działać =działać
groźba 398 threat <grozić
poświęcenie 1 sacrifice, dedication <poświęcić
czasowy 0 temporary; time (as in time zone) <czas
psychologia 2 psychology
zmienny 4 changeable, variable <zmienić
farba 7 paint, dye
odwrót 217 retreat; (na odwrót) the other way round <odwrócić
prawdopodobieństwo 16 probability, likelihood <prawdopodobny
lęk 15 fear, anxiety
zezwolenie 1 permit, licence <zezwolić
dostrzec 197 to notice, to spot =dostrzegać
siódmy 0 seventh <siedem
śledczy 29 investigative; investigating officer <śledzić
absolutny 0 absolute, complete
penis 86 penis
ulga 50 relief; discount, (tax) allowance
korupcja 2 corruption
cofnąć 121 to move or take back; (się) to step back =cofać
Kalifornia 2 California
ósmy 611 eighth <osiem
strzelec 534 marksman, shooter; goalscorer <strzelać
szczepionka 6 vaccine <szczepić
zestawienie 1 list, comparison <zestawić
terroryzm 5 terrorism <terror
sięgnąć 136 to reach (for: po; up to: do) =sięgać
mafia 2 mafia
kreatywny 4 creative <kreować
kształcenie 1 education, training <kształcić
opakowanie 1 packaging, packet, wrapping <opakować
ślepy 0 blind
Henryk 155 a man’s name
wściekły 123 furious, mad; rabid <wściec
okrągły 123 round <krąg
szyć 232 to sew =uszyć
żeński 12 female, women’s; feminine <żona
narodziny 101 birth <narodzić
programować 54 to program <program =zaprogramować
patriotyczny 0 patriotic <patriota
marnować 10 to waste <marny =zmarnować
ryż 61 rice
kola 2 cola
rozporządzenie 1 regulation, decree
seminarium 53 seminar; seminary (for priests)
Monika 20 a first name
podążać 13 to follow, to head (for), to proceed <podążyć =podążyć
eliminacja 2 elimination; qualifiers (in the plural) <eliminować
panika 20 panic
zlokalizować 8 to locate, to pinpoint <lokalizować =lokalizować
przedłużyć 14 to extend, to prolong, to lengthen <długi =przedłużać
gorączka 6 fever, temperature; frenzy <gorący
pustynia 156 desert <pusty
brutalny 4 brutal, violent
ładunek 23 load, cargo; (electric) charge <ładować
regulować 10 to regulate, to adjust; to settle (a bill) =uregulować
zmagać 13 (się) to struggle, to grapple (with: z)
groźny 4 dangerous, threatening <groza
dokumentacja 2 documentation, records <dokumentować
pamiętnik 26 diary, memoirs <pamiętać
ubogi 556 poor
puszka 6 tin, can
wołać 3 to call, to shout =zawołać
solidny 4 solid, sturdy; reliable
karabin 5 rifle, gun
pobliski 12 nearby, neighbouring <bliski
mądrość 11 wisdom <mądry
funt 261 pound (money or weight)
modelka 6 model (a woman) <model
komedia 2 comedy
atrakcja 2 attraction
dokonanie 1 accomplishment <dokonać
ustalać 3 to set, to agree on; to establish <ustalić =ustalić
rowerowy 0 bicycle, cycling <rower
homoseksualizm 5 homosexuality <homoseksualny
wstawić 27 to put in, to insert <stawiać =wstawiać
Częstochowa 7 Częstochowa (a city in Poland)
asystent 44 assistant <asystować
rozegrać 18 to play (a match); (się) to take place <grać =rozgrywać
poranek 483 morning <ranek
podejrzenie 1 suspicion <podejrzeć
pomocny 0 helpful <pomoc
sekret 9 secret
Tokio 56 Tokyo
pozór 68 (false) appearance; (na pozór) seemingly
częstotliwość 11 frequency <częsty
poprawny 4 correct, proper <poprawić
początkowy 0 initial, early <początek
dyplom 5 diploma, degree certificate
dostrzegać 3 to notice, to see <dostrzec =dostrzec
kropka 6 dot, spot; full stop
rytm 5 rhythm
wojownik 17 warrior <wojować
nerwowy 0 nervous, tense <nerw
demonstracja 2 demonstration, protest <demonstrować
architekt 44 architect
uspokoić 163 to calm (down) <spokój =uspokajać
anonimowy 0 anonymous <anonim
koncern 5 large corporation, group
namiot 9 tent
wątroba 148 liver
horror 24 horror film, horror
traktat 9 treaty; treatise
rodak 17 fellow countryman, compatriot <ród
Radom 222 Radom (a city in Poland)
pocałunek 23 kiss <pocałować
płatek 47 petal, flake; (płatki) cereal <płat
przeprosić 96 to apologise, to say sorry <prosić =przepraszać
powstaniec 491 insurgent, fighter in an uprising <powstanie
mord 25 murder
zapobiec 594 to prevent =zapobiegać
surowiec 169 raw material <surowy
fotka 6 photo, snap <fotografia
ostrzegać 3 to warn (of: przed) <ostrzec =ostrzec
niezgodny 4 inconsistent, at odds (with: z) <zgodny
gałąź 390 branch, bough
oddech 455 breath, breathing <oddychać
plecak 26 rucksack, backpack <plecy
komisarz 39 commissioner; police inspector
ciężar 24 weight, load, burden <ciężki
karmić 132 to feed; to breastfeed =nakarmić
porucznik 17 lieutenant
terytorialny 0 territorial <terytorium
docenić 72 to appreciate, to value <cenić =doceniać
niecały 100 less than, not quite (a whole) <cały
dwanaście 276 twelve
odezwać 456 (się) to speak up; to get in touch <zwać =odzywać
ominąć 113 to go round, to avoid; to miss, to skip <minąć =omijać
formalny 4 formal, official <forma
sponsor 38 sponsor
testament 9 will (the document), testament
australijski 12 Australian <Australia
błoto 130 mud
zaginiony 137 missing, lost <zaginąć
Waszyngton 5 Washington
małopolski 12 of Lesser Poland (the Kraków region) <Małopolska
powoływać 32 to appoint, to set up; (się) to refer (to: na) <powołać =powołać
schować 18 to hide, to put away <chować =chować
boczny 0 side (as in side street) <bok
ogarniać 13 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć
próbka 6 sample, specimen <próba
napastnik 17 attacker; striker, forward (in sport) <napaść
proboszcz 99 parish priest
natychmiastowy 0 immediate, instant <natychmiast
wzrastać 13 to grow, to increase, to rise <wzrosnąć =wzrosnąć
hodowla 2 breeding, rearing, growing <hodować
wyszukiwać 84 to search for, to look up <wyszukać =wyszukać
Indiana 7 Indiana (a US state)
inwestować 10 to invest =zainwestować
sprzeczny 4 contradictory, contrary (to: z) <sprzeczać
przekształcić 40 to transform, to convert, to turn (into: w) <kształt =przekształcać
napęd 25 drive, propulsion <napędzać
mroczny 4 dark, gloomy <mrok
starczyć 88 to be enough, to last =starczać
dziennikarstwo 16 journalism <dziennikarz
obliczyć 14 to calculate, work out <liczyć =obliczać
cienki 363 thin, fine; weak
charytatywny 0 charity, charitable
mebel 207 piece of furniture
mechaniczny 0 mechanical <mechanika
małpa 7 monkey, ape; at sign (@)
pomarańczowy 0 orange (colour, juice) <pomarańcza
zasnąć 596 to fall asleep =zasypiać
irytować 135 to irritate; (się) to get annoyed =zirytować
Hanna 7 a first name
automatyczny 0 automatic <automat
wieloletni 82 long-standing, of many years <wiele
spożywczy 29 food, grocery <spożywać
podłoże 476 ground, base; substrate; underlying cause
ogólnopolski 12 nationwide, all-Poland <polski
ciekawość 11 curiosity <ciekawy
zagadka 6 riddle, puzzle, mystery
śpiew 5 singing, song <śpiewać
oszukiwać 84 to cheat, to deceive, to trick <oszukać =oszukać
komora 208 chamber
przybywać 13 to arrive, to come; to increase <przybyć =przybyć
odległy 123 distant, remote
uraz 5 injury, trauma <urazić
wstrzymać 18 to hold back, to suspend, to stop <trzymać =wstrzymywać
sankcja 2 sanction, penalty
upewnić 295 to assure; (się) to make sure <pewny =upewniać
trud 25 effort, toil, hardship
monitor 76 monitor, screen
bariera 22 barrier
łączny 0 total, combined, joint <łączyć
Barbara 22 a first name
karma 7 animal feed, pet food; karma <karmić
wariant 9 variant, option
incydent 9 incident
załamać 127 to break; (się) to break down, to collapse <łamać =załamywać
oszukać 18 to cheat, to deceive, to trick =oszukiwać
olbrzym 69 giant
podsumowywać 299 to sum up, to summarise <podsumować =podsumować
różnorodny 4 diverse, varied <różny
filozof 46 philosopher <filozofia
plastyczny 4 of visual art; malleable; plastic (surgery) <plastyka
wzmocnienie 1 reinforcement <wzmocnić
średnica 30 diameter <średni
odróżnić 295 to distinguish, to tell apart <różnić =odróżniać
wrocławski 12 of Wrocław <Wrocław
kat 412 executioner, torturer
krem 5 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
zabraniać 13 to forbid, to ban <zabronić =zabronić
Kolumbia 2 Colombia
inspektor 38 inspector
modernizacja 2 modernisation <modernizować
odrzucać 3 to reject, to turn down; to throw back <odrzucić =odrzucić
obciążyć 14 to load, burden; to charge <ciążyć =obciążać
pozew 492 lawsuit, writ <pozwać
dym 5 smoke
ciastko 70 (small) cake, pastry, biscuit <ciasto
lampa 7 lamp, light
reżim 5 regime
wahać 13 (się) to hesitate; to vary, to fluctuate =zawahać
ochronny 0 protective <ochrona
nasienie 442 seed; semen
zdradzić 36 to betray; to cheat on; to reveal =zdradzać
zastrzelić 35 to shoot dead <strzelić
schemat 9 diagram, outline, pattern
beznadziejny 0 hopeless, awful <nadzieja
kwatera 22 lodgings, quarters
otwór 68 opening, hole <otworzyć
terrorystyczny 0 terrorist-, of terrorism <terrorysta
powracać 13 to return, to come back <powrócić =powrócić
rycerz 39 knight
ryzykować 106 to risk, to take a risk <ryzyko =zaryzykować
mechanik 17 mechanic <mechanika
pieprz 79 pepper (the spice)
kamienny 0 stone-, stony <kamień
pomiar 24 measurement <mierzyć
półtora 509 one and a half <pół
demon 86 demon
przemówienie 1 speech <przemówić
Magdalena 7 a woman’s name
miss 260 beauty queen, Miss (as in Miss World)
klęska 20 defeat, disaster
klasyka 20 the classics
bojowy 0 combat, battle; ready to fight <bój
wół 681 ox
poranny 0 morning (coffee, train) <poranek
obronny 4 defensive, defence <obrona
geograficzny 0 geographical <geografia
ruina 7 ruin
sąsiedni 82 neighbouring, next, adjacent <sąsiad
Sebastian 46 a man’s name
przynależność 11 belonging, membership, affiliation <przynależny
nastawienie 1 attitude <nastawić
weryfikacja 2 verification, check <weryfikować
nastroić 163 to tune; to put in a mood =nastrajać
różnorodność 11 diversity, variety <różnorodny
Chińczyk 17 a Chinese man, a Chinese person <Chiny
komunikacyjny 0 transport-, traffic-; communication- <komunikacja
pseudonim 5 pseudonym, pen name, alias
przystojny 4 handsome, good-looking
właściwość 11 property, characteristic, feature <właściwy
uzupełnić 43 to complete, to supplement, to top up <zupełny =uzupełniać
kryminalny 0 criminal; crime (novel, film)
duński 12 Danish <Dania
wyeliminować 8 to eliminate, to get rid of <eliminować =eliminować
formacja 2 formation; unit, group <formować
niewłaściwy 34 wrong, inappropriate <właściwy
moralność 11 morality, morals <moralny
czeski 12 Czech <Czechy
następca 42 successor <nastąpić
akceptacja 2 acceptance, approval <akceptować
wyrzucać 3 to throw out, to throw away; to reproach <wyrzucić =wyrzucić
poruszyć 14 to move; to raise (a subject) <ruszyć =poruszać
korzystny 4 favourable, advantageous <korzyść
reklamowy 0 advertising, promotional <reklama
hałas 5 noise, din
programista 55 computer programmer, software developer <program
siłownia 33 gym, weights room <siła
kompozycja 2 composition <komponować
katalog 15 catalogue; folder (on a computer)
dokumentalny 0 documentary (as in film) <dokument
bunt 9 rebellion, revolt, mutiny
ideał 41 ideal, perfect example
miód 52 honey; mead
klasyk 17 classic author; a classic (film, book)
pasmo 465 band, strand; (mountain) range; series
uzasadnienie 1 justification, grounds <uzasadnić
zwiedzać 3 to visit, to tour, to see the sights <zwiedzić =zwiedzić
resztka 6 leftover, remnant, scrap <reszta
afrykański 12 African <Afryka
niechęć 11 reluctance, dislike, aversion <chęć
przeprosiny 101 apology, apologies <przeprosić
Krystyna 7 a woman’s name
świecki 12 secular, lay <świat
Sofia 2 Sofia (the capital of Bulgaria)
promień 91 ray, beam; radius
klawiatura 22 keyboard <klawisz
przerazić 93 to terrify, to horrify =przerażać
ranga 50 rank, status, importance
aleja 166 avenue, tree-lined path
tamtejszy 102 local, of that place <tam
klasyfikacja 2 classification; ranking (in sport) <klasyfikować
artystka 6 artist, performer (a woman) <artysta
Władysław 46 a man’s name
identyfikacja 2 identification <identyfikować
szaleć 271 to go wild, to rage; to be mad (about: za) <szał =oszaleć
ikona 7 icon
uzupełniać 3 to complete, to supplement, to top up <uzupełnić =uzupełnić
podstawówka 6 primary school <podstawowy
trzydzieści 327 thirty
opóźnienie 1 delay <opóźnić
wyznawca 42 believer, follower <wyznawać
oznaka 20 sign, symptom <oznaczać
szwedzki 12 Swedish <Szwed
dramatyczny 4 dramatic <dramat
staż 79 internship, placement; length of service
prawosławny 0 Orthodox (Christian) <prawosławie
spisek 23 conspiracy, plot
przetarg 15 tender (call for bids), auction <targ
utrudniać 3 to make difficult, to hinder <utrudnić =utrudnić
kapłan 69 priest
Afganistan 5 Afghanistan
okrutny 4 cruel
potomek 62 descendant
guma 7 rubber; chewing gum
zużyć 125 to use up, to consume; to wear out <użyć =zużywać
dopasować 8 to fit, to match, to adjust <pasować =dopasowywać
tolerować 10 to tolerate, to put up with
ratunkowy 0 rescue, emergency <ratunek
rzeźba 7 sculpture, carving
awaria 2 breakdown, failure, outage
wiarygodny 4 credible, reliable <wiara
wsadzić 36 to put in, to stick in; to put in prison <sadzić =wsadzać
romans 168 love affair; romance (novel)
etyka 20 ethics
Wietnam 5 Vietnam
łuk 15 bow (weapon); arch, arc, curve
wóz 293 cart, wagon; car
bazować 28 to be based (on: na), to rely (on: na) <baza
refleksja 2 reflection, thought
politechnika 20 technical university
uśmiechać 13 (się) to smile <uśmiechnąć =uśmiechnąć
winda 31 lift (in a building)
towarzyski 12 sociable, social; friendly (of a match) <towarzysz
analizować 10 to analyse <analiza =przeanalizować
zbędny 4 unnecessary, superfluous
klasztor 24 monastery, convent
wkurzać 13 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 20 Greater Poland (the region around Poznań)
ciocia 151 aunt, auntie <ciotka
poświęcać 3 to devote, to sacrifice; to consecrate <poświęcić =poświęcić
efektywny 4 effective, efficient <efekt
reportaż 79 feature, report, documentary
sonda 31 probe; quick opinion poll
bandyta 109 bandit, thug
kłótnia 33 quarrel, argument <kłócić
uśmiechnąć 321 (się) to smile <śmiech =uśmiechać
dziennikarka 6 journalist (a woman) <dziennikarz
biurko 70 desk <biuro
przedział 41 compartment (on a train); range, bracket <przedzielić
chata 19 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowanie 1 thanks <podziękować
krwawy 34 bloody <krew
trup 86 corpse, dead body
ciuch 190 (informal) garment; (plural) clothes
zasilanie 1 power supply <zasilać
kredytowy 0 credit, loan <kredyt
hajs 5 cash, dough (informal)
łaciński 12 Latin <łacina
kretyn 69 idiot, moron (an insult)
wyróżnienie 1 distinction, award <wyróżnić
poduszka 6 pillow, cushion
pęknąć 511 to burst, to crack, to split =pękać
specjalizować 529 (się) to specialise (in: w) <specjalny =wyspecjalizować
krewny 0 relative, relation <krew
wymóg 229 requirement <wymagać
dysponować 10 to have at one’s disposal
frekwencja 2 attendance, turnout
zainstalować 8 to install <instalować =instalować
rodzimy 0 native, home-grown, domestic
genetyczny 0 genetic <genetyka
notować 10 to note down, take notes; to record =zanotować
wyruszyć 78 to set off, to set out <ruszyć =wyruszać
zapaść 324 to fall (night, silence); (się) to cave in <paść =zapadać
mikrofon 5 microphone
trenować 10 to train, to practise; to coach =wytrenować
dyplomatyczny 0 diplomatic <dyplomacja
pióro 205 feather; fountain pen
owca 462 sheep
lord 133 lord
wychowywać 32 to bring up, to raise <wychować =wychować
nacjonalista 55 nationalist <nacjonalizm
certyfikat 9 certificate
szklanka 6 glass (for drinks), glassful <szklany
pojedynek 23 duel; head-to-head contest <jeden
przykry 296 unpleasant, upsetting, sad
zakażenie 1 infection <zakazić
zamieszanie 1 confusion, commotion <zamieszać
miłosny 138 love, romantic <miłość
troll 551 troll
opiekować 28 (się) to look after, to take care of <opieka =zaopiekować
Chile 56 Chile
wydobyć 139 to extract, to get out; to mine =wydobywać
tkanka 6 tissue (in the body) <tkać
straszyć 59 to frighten, to scare; to haunt <strach =przestraszyć
inwazja 2 invasion
wynająć 117 to rent, to hire; to rent out, to let <nająć =wynajmować
ujawniać 3 to reveal, to disclose <ujawnić =ujawnić
Bułgaria 2 Bulgaria
materialny 0 material, financial <materia
formularz 49 form (to fill in)
milczenie 1 silence <milczeć
jaskinia 156 cave
obsesja 2 obsession
audycja 2 (radio) programme, broadcast
banan 131 banana
zagrażać 13 to threaten, to endanger <zagrozić =zagrozić
dąb 386 oak
odpuścić 63 to let go, to give up; to forgive (sins) <puścić =odpuszczać
koreański 12 Korean <Korea
podwyższyć 474 to raise, to increase <wysoki =podwyższać
orkiestra 22 orchestra, band
śmieszyć 618 to amuse, to make (someone) laugh <śmiech =rozśmieszyć
psuć 170 to break, to spoil; (się) to break down =zepsuć
manga 50 manga (Japanese comics)
skomentować 8 to comment on <komentować =komentować
zegar 76 clock
oświata 19 education (as a public system) <oświecić
jedynka 6 number one; the lowest school mark <jeden
wyrwać 95 to pull out, to tear out, to snatch <rwać =wyrywać
Chorwacja 2 Croatia
siatka 6 net; carrier bag <sieć
rodzeństwo 16 siblings, brothers and sisters <rodzić
zastrzec 197 to reserve, to stipulate; to block (a card) <strzec =zastrzegać
przypuszczać 115 to suppose, to presume <przypuścić =przypuścić
żywić 132 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić
oszustwo 16 fraud, deception, cheating <oszust
napad 25 attack, assault; robbery <napaść
cyrk 15 circus
rozsądek 23 common sense, reason
srebro 146 silver (the metal)
emitować 10 to emit; to broadcast; to issue (shares) =wyemitować
strażak 17 firefighter <straż
zwyciężyć 14 to win, to triumph, to defeat =zwyciężać
opad 25 rainfall, snowfall, precipitation <opadać
Alan 46 a man’s name
pożądać 37 to desire, to lust after, to covet <żądać
ustrój 94 (political) system
ironia 2 irony
zagłada 31 annihilation, extermination; the Holocaust
budownictwo 16 construction (the industry), building <budować
kanapa 7 sofa, couch
czwórka 6 four, number four; group of four <cztery
ulotka 6 leaflet, flyer <ulotny
Praga 50 Prague; also a district of Warsaw
zyskiwać 224 to gain, to win; to profit <zyskać =zyskać
litość 11 pity, mercy
fascynować 135 to fascinate; (się) to be fascinated =zafascynować
dowiadywać 153 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć
cios 5 blow, punch
litr 76 litre
mix 438 mix, mixture
pokrycie 21 cover, coating <pokryć
propagować 10 to promote, to spread, to popularise =rozpropagować
zapotrzebowanie 1 demand, need <potrzebować
mieszanka 6 mixture, blend <mieszać
uwzględnić 43 to take into account, to allow for <wzgląd =uwzględniać
poradnik 26 guide, handbook <porada
wanna 223 bath, bathtub
mentalność 11 mentality, mindset <mentalny
azjatycki 12 Asian <Azja
mordować 10 to murder <mord =zamordować
złamanie 1 fracture, break <złamać
słodycz 87 sweetness; (in the plural) sweets <słodki
cywil 252 civilian
mundur 24 uniform (military, police)
ładować 10 to load; to charge (a battery) =naładować
podobieństwo 16 similarity, resemblance <podobny
przemyślenie 1 reflection, thought <przemyśleć
Leszek 62 a man’s name
oskarżać 3 to accuse (of: o), to charge <oskarżyć =oskarżyć
administrator 38 administrator, manager <administrować
płaszcz 49 coat, overcoat, cloak
ubiegać 13 (się) to apply (for: o), to seek <ubiec
przesunąć 113 to move, to shift; to postpone <sunąć =przesuwać
lądowanie 1 landing <lądować
przystąpić 83 to set about, to begin; to join =przystępować
ranek 47 morning, early morning <rano
przepiękny 0 gorgeous, very beautiful <piękny
powiesić 96 to hang, to hang up (a coat, a picture) =wieszać
średniowiecze 104 the Middle Ages <wiek
Miami 56 Miami
dwoje 239 two (children, or a man and a woman)
stabilny 4 stable, steady
symboliczny 0 symbolic, token <symbol
wzmianka 6 mention, reference
stalowy 0 steel, made of steel <stal
pakować 10 to pack, to wrap =spakować
umiarkować 8 to moderate (umiarkowany: moderate) <miara
psychiatra 506 psychiatrist <psychiatria
zlikwidować 8 to close down, to abolish, to get rid of <likwidować =likwidować
laureat 44 prizewinner, laureate
zaopatrzyć 14 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać
wykonawczy 29 executive <wykonać
podlaski 12 of Podlasie (a region in the north-east) <Podlasie
Marian 46 a man’s name
potraktować 8 to treat <traktować =traktować
set 524 set (in tennis, volleyball)
kombinacja 2 combination <kombinować
przycisk 15 button, push-button <przycisnąć
dymisja 2 resignation, dismissal (from office)
płytka 6 tile, small plate <płyta
łagodny 4 gentle, mild, soft
testować 10 to test <test =przetestować
biedronka 6 ladybird; (Biedronka) a supermarket chain
kierownictwo 16 management, leadership <kierownik
szafka 6 cupboard, cabinet, locker <szafa
przypadać 105 to fall (on: na), to fall to (someone) <przypaść =przypaść
liberał 154 liberal (a person)
uliczny 0 street- <ulica
miłosierdzie 57 mercy, compassion
ekonomista 55 economist <ekonomia
usiłować 28 to try, to attempt <siła
zgubić 27 to lose; (się) to get lost <gubić =gubić
komunizm 5 communism
patrol 48 patrol
farma 7 farm
pozarządowy 0 non-governmental <rządowy
olimpiada 31 Olympics; (school) subject competition
kosmetyk 15 cosmetic, beauty product
śmigłowiec 620 helicopter <śmigło
cebula 2 onion
wściec 684 (się) to get furious =wściekać
zarządzić 36 to order, to decree <rządzić =zarządzać
budżetowy 0 budget (as in budget cuts) <budżet
żołądek 47 stomach
naftowy 0 oil, petroleum <nafta
jądrowy 0 nuclear <jądro
oznaczenie 1 marking, label <oznaczyć
kapelusz 49 hat (with a brim)
oderwać 95 to tear off, to tear away <rwać =odrywać
nabyć 139 to acquire, purchase (formal) <być =nabywać
egipski 12 Egyptian <Egipt
zaplecze 104 back room; facilities; backing, support <plecy
trzydziesty 64 thirtieth <trzydzieści
kurier 38 courier
obrażenie 1 injury <obrazić
obcokrajowiec 124 foreigner <obcy
eksploatacja 2 use, operation (of machines); exploitation <eksploatować
patriotyzm 5 patriotism <patriota
Watykan 5 the Vatican
pasta 206 paste (as in toothpaste), spread; polish
bielizna 187 underwear; (bed) linen
kura 22 hen
gwiazdka 6 little star, asterisk; Christmas <gwiazda
wysłuchać 18 to listen to, to hear out <słuchać =wysłuchiwać
bydło 111 cattle; (insulting) rabble
odmowa 71 refusal <odmówić
zjednoczenie 1 unification <zjednoczyć
kilogram 74 kilogram <gram
błogosławić 132 to bless =pobłogosławić
osłona 7 cover, shield, protection <osłonić
niedzielny 4 Sunday (as in Sunday lunch) <niedziela
objawić 27 to reveal; (się) to appear, show itself <jawić =objawiać
fantazja 2 fantasy, imagination; flair
opera 22 opera; opera house
chrzest 359 baptism, christening <chrzcić
cudzy 29 someone else’s, other people’s
taktyka 20 tactics
animacja 2 animation <animować
druk 15 print, printing; printed form
ryć 232 to dig, to root; to carve
zalać 160 to flood, to drench; to pour over <lać =zalewać
ambicja 2 ambition
drukować 10 to print <druk =wydrukować
nieszczęście 21 misfortune, unhappiness <szczęście
zabudowa 71 buildings, development; built-in units <zabudować
prognoza 7 forecast, prediction
konsola 2 games console; control panel
Gruzja 2 Georgia (the country)
odpoczynek 23 rest <odpocząć
hobby 56 hobby
Brytyjczyk 17 a Briton, a British man <Brytania
prestiżowy 0 prestigious <prestiż
manifestacja 2 demonstration, rally <manifestować
podwórko 70 yard, courtyard <podwórze
tort 550 layer cake, birthday cake
nazista 55 Nazi <nazizm
oddziaływać 103 to affect, to have an effect (on: na) <działać =oddziałać
szczepić 540 to vaccinate; to graft (a plant) =zaszczepić
mięsny 138 meat, made of meat <mięso
twórczy 29 creative <twórca
jasność 11 brightness, clarity <jasny
konsultacja 2 consultation <konsultować
męczennik 17 martyr <męczyć
przystosować 8 to adapt, to adjust (to: do) <stosować =przystosowywać
siatkówka 6 volleyball; retina <siatka
użytkować 10 to use, to make use of <użytek
dyktatura 22 dictatorship <dyktator
gwałtowny 4 violent, sudden, abrupt <gwałt
zachorować 65 to fall ill (with: na) <chorować =chorować
absurd 25 absurdity, nonsense
zgwałcić 40 to rape <gwałcić =gwałcić
uświadomić 27 to make aware; (sobie) to realise <świadomy =uświadamiać
dojrzały 100 mature; ripe <dojrzeć
prawidłowy 34 correct, proper
obserwator 38 observer <obserwować
Wenezuela 2 Venezuela
beka 20 (slang) a laugh, something hilarious
sojusznik 17 ally <sojusz
uwzględniać 3 to take into account, to allow for <uwzględnić =uwzględnić
pułapka 6 trap, snare
wyzwolenie 1 liberation <wyzwolić
zawdzięczać 97 to owe (something to someone) <wdzięczny
patriota 109 patriot
pozdrowienie 1 greeting, regards <pozdrowić
przyspieszyć 14 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać
żaba 7 frog
narciarski 12 ski, skiing <narciarz
kawał 41 large piece; joke
Emma 7 a woman’s name
rajd 25 rally; group hike, trek; raid
powiadomienie 1 notification <powiadomić
kierownica 30 steering wheel; handlebars <kierować
gminny 0 commune-, municipal <gmina
świt 9 dawn, daybreak
wyjąć 117 to take out, to remove =wyjmować
cesarz 39 emperor
rozpoznawać 161 to recognise, to identify; to diagnose <rozpoznać =rozpoznać
komendant 44 commander, chief (of police) <komenda
disco 56 disco (the music)
zoo 56 zoo
szacować 10 to estimate, to value =oszacować
osiedlać 13 (się) to settle <osiedlić =osiedlić
nasiono 16 seed
holenderski 12 Dutch <Holender
generować 10 to generate, to produce =wygenerować
dowództwo 16 command; headquarters <dowódca
towarowy 0 goods-, freight-, trade- <towar
okoliczny 0 local, nearby, neighbouring <okolica
niewola 2 captivity <wola
dyspozycja 2 disposal (as in at your disposal); order <dysponować
przegrywać 13 to lose, to be losing <przegrać =przegrać
podłączyć 14 to connect, to plug in <łączyć =podłączać
zalecić 40 to recommend, to advise =zalecać
automat 9 vending machine, automatic machine
taksówka 6 taxi
kora 22 bark (of a tree); cortex
przesadzać 118 to exaggerate, to overdo it; to transplant <przesadzić =przesadzić
członkowski 12 member (as in member state) <członek
montaż 79 assembly, fitting; (film) editing <montować
kres 5 end, limit
Palestyna 7 Palestine
podatnik 17 taxpayer <podatek
naczelnik 17 head, chief (of an office) <naczelny
Turek 553 Turk <Turcja
piosenkarka 6 singer (a woman) <piosenkarz
satelita 109 satellite
motocykl 108 motorcycle, motorbike
innowacyjny 0 innovative <innowacja
wydobycie 21 extraction, mining <wydobyć
żelazny 624 iron <żelazo
debiut 9 debut
eksport 9 export, exports
android 341 android (robot); Android (phone system)
Helena 7 a woman’s name
przyrodniczy 29 nature, natural-science <przyroda
kręgosłup 74 spine, backbone <słup
sympatia 2 liking, fondness; sweetheart
motor 24 motorbike; motor, engine
czołówka 6 the leaders, top group; opening credits <czołowy
produkcyjny 0 production, manufacturing <produkcja
sprawny 4 efficient, fit, in working order
charakterystyka 20 description, profile <charakter
luz 5 slack, play; relaxed manner
Julian 46 a man’s name
wyskoczyć 78 to jump out, to pop out; to pop up <skoczyć =wyskakiwać
powódź 238 flood
zaprzeczać 13 to deny; to contradict <zaprzeczyć =zaprzeczyć
talerz 49 plate
kropla 2 drop (of liquid)
Bielsko 51 Bielsko (now part of Bielsko-Biała)
odwoływać 32 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać
awansować 10 to be promoted; to promote <awans
łączność 11 communication, contact, link <łączny
szlachetny 4 noble; precious (of metals, stones) <szlachta
komercyjny 0 commercial <komercja
skrzynia 156 chest, crate; gearbox
Peru 56 Peru
zidentyfikować 8 to identify <identyfikować =identyfikować
mysz 250 mouse
Budapeszt 9 Budapest
wyświetlać 3 to display, to show, to project <wyświetlić =wyświetlić
rezerwat 9 nature reserve; reservation
płciowy 0 sexual, sex, gender <płeć
czcić 708 to honour, to celebrate <cześć =uczcić
garść 11 handful; cupped hand
naiwny 4 naive
fundament 9 foundation (of a building), basis
dziesiąty 58 tenth <dziesięć
klan 5 clan
odrzucenie 1 rejection <odrzucić
specjalność 11 speciality, specialism <specjalny
rzekomy 0 alleged, supposed <rzec
utracić 40 to lose <tracić =tracić
skojarzyć 14 to associate, to connect, to link <kojarzyć =kojarzyć
garaż 79 garage
wódz 583 chief, leader, commander
merytoryczny 0 substantive, concerning the content
poznański 12 of Poznań <Poznań
pozyskać 18 to win over, to gain, to obtain <zyskać =pozyskiwać
postulat 9 demand, proposal
walizka 6 suitcase
sterowanie 1 control <sterować
dowcip 5 joke; wit
stereotyp 5 stereotype
ustawiać 3 to arrange, to set (up), to place <ustawić =ustawić
niezależność 11 independence <niezależny
budowla 2 building, structure <budować
sądownictwo 16 judiciary, the courts <sądowy
tutejszy 102 local, from here <tutaj
dopuszczać 3 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić
nakład 25 print run; (plural) expenditure <nakładać
wyznaczać 3 to set, to mark out; to appoint <wyznaczyć =wyznaczyć
internauta 109 internet user <internet
zagwarantować 8 to guarantee <gwarantować =gwarantować
partnerski 12 partner, partnership; twin (town) <partner
ratusz 49 town hall
Zakopane 592 Zakopane (a town in the Tatras)
zachwycić 40 to delight, to enchant, to thrill <chwycić =zachwycać
zabawić 83 to entertain; to stay (for a time) <bawić =zabawiać
cholerny 4 damn, bloody <cholera
trumna 223 coffin
chór 24 choir, chorus
szkoleniowy 0 training- <szkolenie
zorientować 8 to orientate; (się) to realise, to work out <orientować =orientować
Szymon 46 a man’s name
żegnać 3 to say goodbye (to), to see off =pożegnać
pożarny 0 fire (brigade, engine) <pożar
Zyta 19 a woman’s name
audio 167 audio
fantasy 260 fantasy (as a genre)
beton 5 concrete
osłabić 27 to weaken <słaby =osłabiać
trójkąt 282 triangle <kąt
stwarzać 3 to create, to give rise to <stworzyć =stworzyć
sanktuarium 53 shrine, sanctuary
Anglik 17 an Englishman <Anglia
płonąć 308 to burn, to blaze, to be on fire =spłonąć
spoczywać 126 to rest, to lie <spocząć =spocząć
ujrzeć 560 to see, to catch sight of
obronić 72 to defend <bronić =bronić
skoczyć 78 to jump, to leap; to pop out (to a shop) =skakać
słoń 546 elephant
górniczy 29 mining-, miners’ <górnik
reputacja 2 reputation
śnić 318 to dream; (się) to appear in a dream <sen =przyśnić
dofinansować 8 to subsidise <finansować
czarownica 30 witch <czarownik
prowokacja 2 provocation; set-up, sting <prowokować
realia 287 realities, real conditions
nieobecność 11 absence <nieobecny
hołd 25 homage, tribute
wiekowy 0 age- (as in age group); very old <wiek
utalentowany 0 talented, gifted <talent
ustawienie 1 setting <ustawić
market 9 supermarket, large store
zrzucić 40 to throw off, to drop, to shed <rzucić =zrzucać
wykończyć 14 to finish off; to wear out <kończyć =wykańczać
uczcić 319 to honour, to celebrate <czcić =czcić
ilustracja 2 illustration <ilustrować
wspomagać 3 to support, to assist, to aid <wspomóc =wspomóc
smartfon 312 smartphone
doniesienie 1 report <donieść
kit 9 putty; rubbish, lies (informal)
inżynieria 2 engineering <inżynier
innowacja 2 innovation
skrócić 40 to shorten, to cut short <krótki =skracać
nudzić 291 to bore; (się) to be bored <nuda =znudzić
tęcza 30 rainbow
brygada 31 brigade, squad, team
oddzielny 0 separate <oddzielić
nakręcić 40 to shoot (a film); to wind up (a clock) <kręcić =nakręcać
energetyka 20 power industry, energy sector <energia
ląd 25 land (not sea)
prześladowanie 1 persecution <prześladować
pilny 4 urgent; diligent, hard-working
pominąć 113 to leave out, to omit, to pass over <minąć =pomijać
wykres 5 graph, chart, diagram <wykreślić
mieszkaniowy 0 housing <mieszkanie
choinka 6 Christmas tree
nominować 54 to nominate
szczur 171 rat
obsada 31 cast (of a film); crew, staff <obsadzić
nawoływać 103 to call (for: do), urge <wołać
obieg 15 circulation, cycle <obiegać
przypomnienie 1 reminder <przypomnieć
hipokryzja 2 hypocrisy
powitać 18 to welcome, to greet <witać =witać
współczucie 21 compassion, sympathy <współczuć
imponować 135 to impress =zaimponować
uprzedzić 36 to warn (in advance); to forestall <przed =uprzedzać
informatyk 17 IT specialist, computer scientist <informatyka
rozległy 123 extensive, vast, wide-ranging
Auschwitz 185 Auschwitz (the Nazi German camp)
procentowy 0 percentage, in per cent <procent
wzorzec 286 model, pattern, standard <wzór
opolski 12 of Opole (a city and province) <Opole
ogórek 194 cucumber, gherkin
zaprzeczyć 14 to deny; to contradict <przeczyć =zaprzeczać
zawał 41 heart attack <zawalić
posłanka 6 member of parliament (a woman) <poseł
rezydencja 2 residence, mansion <rezydować
kijowski 12 of Kyiv <Kijów
gazowy 0 gas-, gaseous <gaz
wagon 5 (railway) carriage, wagon
pogonić 478 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 9 district
zderzyć 78 (się) to collide, to crash (with: z) =zderzać
karetka 6 ambulance <kareta
terror 24 terror
pozostałość 11 remnant, relic, residue <pozostały
recepta 19 prescription; recipe (for success)
matematyczny 0 mathematical <matematyka
ogrodzić 36 to fence, to fence in <grodzić =ogradzać
wyświetlić 297 to display, to show, to project <światło =wyświetlać
doznać 18 to experience, to suffer (an injury) <znać =doznawać
synek 62 little son, sonny <syn
detektyw 69 detective
zakon 5 religious order
rasistowski 12 racist <rasista
wystartować 65 to start, to take off, to launch <startować =startować
Płock 26 Płock (a city in Poland)
semestr 24 semester, term
nazistowski 12 Nazi <nazista
pomidor 482 tomato
zmartwić 27 to worry, to upset <martwić =martwić
pisowski 12 of PiS (the Law and Justice party)
ogrzewać 3 to heat, to warm <ogrzać =ogrzać
trzęsienie 1 shaking (trzęsienie ziemi: earthquake) <trząść
narzucać 3 to impose, force (on someone) <narzucić =narzucić
sanitarny 0 sanitary, health, hygiene
porwanie 1 kidnapping <porwać
margines 5 margin; fringe (of society)
fryzura 22 hairstyle, haircut
projektant 44 designer <projektować
pieniężny 0 financial, monetary, cash <pieniądz
wyzywać 3 to challenge; to call names, to insult <wyzwać =wyzwać
oszczędzać 3 to save, to economise; to spare <oszczędzić =oszczędzić
urzędowy 0 official <urząd
kontrolny 0 control- (as in control group), checking <kontrola
płatność 11 payment <płatny
makaron 5 pasta
nowotwór 68 tumour, cancer <twór
stężenie 1 concentration (of a substance)
satysfakcja 2 satisfaction
ochroniarz 39 bodyguard, security guard <ochrona
wkroczyć 78 to enter, to march in, to step in <kroczyć =wkraczać
wnuk 155 grandson, grandchild
przyczyniać 13 (się) to contribute (to: do) <przyczynić =przyczynić
militarny 0 military
posterunek 23 police station; post (of a guard)
ambitny 4 ambitious <ambicja
angażować 10 to engage, to hire; (się) to get involved =zaangażować
kontuzja 2 injury (in sport)
uzyskiwać 84 to obtain, to get, to gain <uzyskać =uzyskać
sylwetka 6 figure, silhouette; profile
absurdalny 4 absurd, ridiculous <absurd
rościć 518 to claim, to lay claim (to: do)
petycja 2 petition
szanowny 4 respected; Dear (in formal letters) <szanować
parametr 24 parameter
swobodny 4 free, unrestricted; relaxed, casual <swoboda
rewolucyjny 0 revolutionary <rewolucja
plastikowy 0 plastic, made of plastic <plastik
kazanie 1 sermon <kazać
kaczka 6 duck
gotowość 11 readiness, willingness <gotowy
bakteria 2 bacterium, (plural) bacteria
wkurzyć 14 to annoy, to wind up (informal) =wkurzać
rozwalić 35 to wreck, to smash, to knock down <walić =rozwalać
przebudowa 71 rebuilding, reconstruction, conversion <przebudować
Gliwice 173 Gliwice (a city)
Petersburg 26 St Petersburg
zgadnąć 604 to guess =zgadywać
dofinansowanie 1 subsidy, funding <dofinansować
biografia 2 biography
wdrożyć 14 to implement, to put into practice <droga =wdrażać
transformacja 2 transformation <transformować
saudyjski 12 Saudi, Saudi Arabian
feministka 6 feminist (a woman) <feminista
materia 2 matter, substance
nadużyć 179 to abuse, misuse <użyć =nadużywać
emerytalny 0 retirement-, pension- <emerytura
posunąć 113 to move, to push along; (się) to advance <sunąć =posuwać
algorytm 5 algorithm
reporter 38 reporter
papierowy 0 paper, made of paper <papier
zainwestować 8 to invest <inwestować =inwestować
molestować 177 to harass, molest
zachęcić 40 to encourage <chęć =zachęcać
ratunek 23 rescue, help <ratować
sarkazm 5 sarcasm
spóźnić 43 (się) to be late (for: na) <późny =spóźniać
obszerny 4 extensive, spacious
wcielić 35 to incorporate; (się) to play (a role) <ciało =wcielać
Arabia 2 Arabia
urok 15 charm; spell
czuwać 13 to keep watch (over: nad), to stay awake
oświetlić 297 to light, to light up, to illuminate <światło =oświetlać
zdenerwować 8 to annoy, to upset; (się) to get upset <denerwować =denerwować
wykaz 5 list, register <wykazać
ciotka 6 aunt
jednolity 58 uniform, homogeneous <jeden
przestępczość 11 crime, crime rate <przestępczy
celny 4 accurate, apt; customs (as in customs duty) <cel
żelazo 16 iron
zabytkowy 0 historic, antique <zabytek
cyfra 22 digit, figure
Islandia 2 Iceland
teoretyczny 0 theoretical <teoria
horyzont 9 horizon
czaszka 6 skull
Alicja 2 a woman’s name
odznaczyć 14 to decorate (with a medal); to untick (a box) <znaczyć =odznaczać
toksyczny 0 toxic
zamieniać 3 to exchange, to swap; to turn (into: w) <zamienić =zamienić
odrębny 0 separate, distinct
schronić 306 (się) to take shelter, to take refuge <chronić =chronić
wiarygodność 11 credibility, reliability <wiarygodny
helikopter 76 helicopter
dekoracja 2 decoration; (stage) scenery <dekorować
tłusty 80 fatty, greasy, fat
nadużycie 21 abuse <nadużyć
zaprzestać 595 to stop, to cease <przestać =zaprzestawać
futbol 48 football
pomocnik 17 helper, assistant; midfielder <pomoc
pretekst 92 pretext, excuse
weteran 69 veteran
narzeczony 137 fiancé; (narzeczona) fiancée
ciasteczko 70 biscuit, little cake; (web) cookie <ciastko
brąz 5 brown (the colour); bronze
seksowny 4 sexy <seks
jawić 662 (się) to appear (as)
policzek 481 cheek; slap in the face
melodia 2 melody, tune
prostytutka 6 prostitute
rezygnować 28 to give up, to resign (from: z) =zrezygnować
bractwo 16 brotherhood, fraternity <brat
galaktyka 20 galaxy
wiosenny 0 spring- (as in spring flowers) <wiosna
kandydatura 22 candidacy, nomination <kandydat
sugestia 2 suggestion, hint <sugerować
wydajność 11 efficiency, productivity, yield <wydajny
pedagogiczny 0 pedagogical, teaching, educational <pedagogika
Elżbieta 19 a woman’s name
pedofil 252 paedophile
balkon 5 balcony
wzmacniać 3 to strengthen, to reinforce <wzmocnić =wzmocnić
organiczny 0 organic <organ
moskiewski 12 Moscow, of Moscow <Moskwa
potrwać 143 to last, to take (time) <trwać =trwać
ziarno 254 grain, seed, bean
święcić 158 to bless; to celebrate <święty =poświęcić
Patryk 155 a man’s name
maraton 5 marathon
pocieszyć 14 to comfort, to console, to cheer up <cieszyć =pocieszać
Nina 7 a woman’s name
epidemia 2 epidemic
osadzić 36 to set, to fix in place; to put in prison <sadzić =osadzać
pająk 112 spider
duet 9 duet, duo
wizualny 0 visual
korpus 5 trunk (of the body); corps; corpus
Hollywood 185 Hollywood
dokończyć 14 to finish, to complete <kończyć =dokańczać
wywalić 35 to chuck out; to sack; (się) to fall over <walić =wywalać
zalecenie 1 recommendation <zalecić
upał 41 heat, hot weather
wypracować 8 to work out, to develop <pracować =wypracowywać
zarazić 93 to infect; (się) to catch (an illness) =zarażać
grypa 7 flu, influenza
luźny 4 loose; relaxed, casual <luz
tortura 22 torture
komentator 38 commentator <komentować
polowy 0 field (hospital, uniform) <pole
monitoring 15 CCTV, surveillance; monitoring
prawniczy 29 legal, law (studies, firm) <prawnik
opłacić 40 to pay, to pay for; (się) to pay off <płacić =opłacać
komunia 2 communion (in church)
kostium 5 costume; swimsuit; woman’s suit
delegacja 2 delegation; business trip <delegować
Agata 19 a woman’s name
adaptacja 2 adaptation; conversion (of a building) <adaptować
Japończyk 17 Japanese man <Japonia
definiować 10 to define =zdefiniować
zamieszczać 37 to publish, to post, to place <zamieścić =zamieścić
ołtarz 49 altar
węglowy 0 coal, carbon <węgiel
wolontariusz 39 volunteer
pisarka 6 writer (a woman) <pisarz
wymusić 96 to force, to extort <musieć =wymuszać
wyobrażenie 1 idea, notion <wyobrazić
suknia 33 gown, (long) dress
sieciowy 0 network, online <sieć
sformułować 8 to formulate, to word <formułować =formułować
czar 24 charm, spell; (plural) magic
plastik 15 plastic
racjonalny 4 rational, reasonable
mgła 193 fog, mist
wstąpić 83 to join, to enter; to drop in <stąpać =wstępować
radosny 110 joyful, cheerful, happy <radość
oszust 461 cheat, fraudster, con man
bluza 7 sweatshirt, hoodie
naruszać 3 to violate, breach; to disturb <naruszyć =naruszyć
oburzenie 1 outrage, indignation <oburzyć
przejaw 5 sign, manifestation, symptom <przejawiać
zastępować 10 to replace, to stand in for <zastąpić =zastąpić
roszczenie 1 claim <rościć
nagłówek 47 headline, heading <głowa
pysk 26 muzzle, snout; mouth, face (rude)
współczynnik 26 coefficient, factor, rate <czynnik
chirurg 358 surgeon
pięćdziesiąt 164 fifty
rondo 231 roundabout; brim (of a hat)
przymusowy 0 compulsory, forced <przymus
kabina 7 cabin, cubicle, booth
dzielny 4 brave, courageous
zdradzać 3 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplozja 2 explosion <eksplodować
szokować 28 to shock <szok =zaszokować
błogosławieństwo 16 blessing <błogosławić
przetwarzać 3 to process, to convert <przetworzyć =przetworzyć
rytuał 41 ritual
utrudnić 43 to make difficult, to hinder <trudny =utrudniać
cegła 193 brick
oczyszczać 3 to clean, to purify; to clear (of blame) <oczyścić =oczyścić
modny 4 fashionable, trendy <moda
kocioł 416 boiler, cauldron
opozycyjny 0 opposition (party, politician) <opozycja
śledź 214 herring
deklarować 10 to declare, to pledge =zadeklarować
usprawiedliwić 27 to justify, to excuse <sprawiedliwy =usprawiedliwiać
kwadratowy 0 square <kwadrat
śmietnik 26 rubbish bin, dustbin; dump <śmieć
uroczysty 80 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migracja 2 migration <migrować
miniony 137 past, last, bygone <minąć
dziewica 30 virgin
wytwórnia 33 factory; film studio, record label <wytworzyć
przywieźć 228 to bring (by car, train, plane) <wieźć =przywozić
wykluczać 3 to exclude, to rule out <wykluczyć =wykluczyć
odegrać 18 to play (a part); (się) to get one’s own back <grać =odgrywać
instruktor 38 instructor <instruować
rebeliant 44 rebel, insurgent <rebelia
kibel 207 toilet, bog (informal)
panowanie 1 reign, rule <panować
dolnośląski 12 Lower Silesian <śląski
bonus 350 bonus
mnich 195 monk
komuna 7 communist regime (informal); commune
napędzać 3 to drive, power, propel <napędzić =napędzić
zranić 72 to wound, to injure, to hurt <ranić =ranić
obciążenie 1 load, burden <obciążyć
Kazachstan 5 Kazakhstan
plama 7 stain, spot
odznaka 20 badge <odznaczyć
Tarnów 174 Tarnów (a city)
benzyna 7 petrol
komar 171 mosquito
brzmienie 1 sound, tone; wording <brzmieć
nalot 9 air raid, (police) raid; coating <lot
korekta 19 correction, adjustment; proofreading
nadmierny 0 excessive <nadmiar
zajście 21 incident <zajść
wyrosnąć 581 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać
zalecać 3 to recommend, to advise <zalecić =zalecić
pokonywać 32 to defeat, to beat, to overcome <pokonać =pokonać
ustąpić 83 to give way, to yield; to resign =ustępować
dozwolić 379 to allow, to permit (mostly: dozwolony) =dozwalać
igła 193 needle
Pakistan 5 Pakistan
dążenie 1 striving, pursuit <dążyć
zjadać 3 to eat, to eat up <zjeść =zjeść
programowy 0 programme, policy, curriculum <program
elektronika 20 electronics
robotniczy 29 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
przepadać 66 to be very fond (of: za); to be lost <przepaść
dogadać 18 (się) to reach an agreement, to get on <gadać =dogadywać
arcybiskup 69 archbishop <biskup
kompania 2 company (of soldiers or friends)
sufit 9 ceiling
obojętny 4 indifferent; neutral
witamina 7 vitamin
sprzeciwiać 13 (się) to oppose, to object to <sprzeciwić =sprzeciwić
rozbudowa 71 extension, expansion, development <rozbudować
bestia 2 beast, monster
szerzyć 59 to spread, to propagate <szeroki
omijać 3 to go round, to avoid; to miss, to skip <ominąć =ominąć
usytuować 8 to situate, to locate <sytuować =sytuować
rozmaity 114 various, all sorts of
damski 12 women’s, ladies’ <dama
frytka 6 chip, French fry
rozważyć 14 to consider, to weigh up <ważyć =rozważać
rasowy 34 racial; pedigree, purebred <rasa
uzależnienie 1 addiction <uzależnić
popyt 9 demand (for: na) <popytać
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
amator 38 amateur; lover, fan (of something)
frajer 38 sucker, mug (someone gullible)
nierówność 11 inequality; unevenness <nierówny
Asia 344 a woman’s name (short for Joanna)
represja 2 repression, reprisal
uchwalić 35 to pass, to adopt (a law) <chwalić =uchwalać
detal 48 detail; retail
balon 246 balloon, hot-air balloon
marihuana 7 marijuana, cannabis
mienie 1 property, possessions <mieć
komplet 9 set, full set; full house
wzbudzać 3 to arouse, to inspire, to cause <wzbudzić =wzbudzić
naśladować 10 to imitate, copy <ślad
obliczenie 1 calculation <obliczyć
Floryda 31 Florida
wynalazek 23 invention <wynaleźć
Dariusz 60 a man’s name
nakazać 77 to order, command <kazać =nakazywać
nacjonalizm 5 nationalism
wybuchowy 0 explosive; hot-tempered <wybuch
użytkowanie 1 use, usage <użytkować
bałagan 5 mess, disorder
Tajlandia 2 Thailand
rejestrować 10 to register, to record <rejestr =zarejestrować
blady 347 pale
przypaść 226 to fall (on: na); (do gustu) to appeal (to) <paść =przypadać
dźwiękowy 0 sound (as in sound effects), audio <dźwięk
niesprawiedliwy 34 unfair, unjust <sprawiedliwy
obwiniać 3 to blame, accuse (of: o) <obwinić =obwinić
interakcja 2 interaction <akcja
leniwy 34 lazy <leń
policzyć 14 to count, to calculate; to charge <liczyć =liczyć
zainspirować 8 to inspire <inspirować =inspirować
środowiskowy 0 environmental; community (nurse, work) <środowisko
podium 53 podium, platform
opadać 13 to fall, to drop, to subside <opaść =opaść
granat 9 grenade; navy blue; pomegranate
kwestionować 10 to question, challenge <kwestia =zakwestionować
dyplomacja 2 diplomacy
rejonowy 0 district, local <rejon
posiadacz 39 owner, holder <posiadać
posłużyć 78 to serve (as: jako); (się) to use <służyć =posługiwać
emeryt 44 pensioner, retired person
luksusowy 0 luxury, luxurious <luksus
przybliżyć 14 to bring closer; to explain, to outline <bliski =przybliżać
Diana 7 a woman’s name
Teresa 7 a woman’s name
wiceminister 184 deputy minister <minister
arka 6 ark (as in Noah’s ark)
wyłączać 3 to switch off, to turn off; to exclude <wyłączyć =wyłączyć
argentyński 12 Argentine, Argentinian <Argentyna
zakłócić 40 to disturb, to disrupt <kłócić =zakłócać
diament 9 diamond
świętokrzyski 12 of the Holy Cross (Świętokrzyskie) region <krzyż
szklany 0 glass-, made of glass <szkło
szał 41 frenzy, rage, craze
dentysta 55 dentist
tenis 131 tennis
narząd 25 organ (of the body)
odwracać 3 to turn away, to turn round; to reverse <odwrócić =odwrócić
gigantyczny 0 gigantic, enormous <gigant
frakcja 2 faction, group (within a party)
dziewiąty 58 ninth <dziewięć
przysługiwać 504 to be due (to), to be someone’s right
ogrodzenie 1 fence <ogrodzić
durny 4 (informal) stupid, dumb
sałatka 6 salad <sałata
bluzka 6 blouse, top <bluza
ewakuacja 2 evacuation <ewakuować
pozyskiwać 84 to win over, to gain, to obtain <pozyskać =pozyskać
elektorat 9 electorate, voters
humanistyczny 0 of the humanities, humanistic <humanistyka
kompromis 5 compromise
powstrzymywać 32 to stop, to hold back, to restrain <powstrzymać =powstrzymać
seryjny 0 serial; mass-produced <seria
biznesmen 69 businessman <biznes
schronienie 1 shelter, refuge <schronić
resort 9 ministry, government department
znudzić 36 to bore; (się) to get bored <nudzić =nudzić
diagnoza 7 diagnosis
uczennica 30 pupil, student (a girl) <uczeń
Wiedeń 569 Vienna
zejście 21 descent, way down <zejść
płot 9 fence
siadać 45 to sit down <siąść =usiąść
wpuścić 63 to let in, to admit <puścić =wpuszczać
czepiać 45 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nietypowy 34 unusual, atypical <typowy
pożegnanie 1 farewell <pożegnać
partnerka 6 partner (a woman) <partner
wzbudzić 36 to arouse, to inspire, to cause <budzić =wzbudzać
Sydney 56 Sydney
gęsty 80 dense, thick (of soup, fog or hair)
skłonność 11 tendency, inclination <skłonny
posiadłość 11 estate, property <posiadać
zdefiniować 8 to define <definiować =definiować
autonomiczny 0 autonomous <autonomia
odporność 11 resistance, immunity <odporny
wigilia 2 Christmas Eve; eve (of)
rozliczyć 14 to settle (accounts); (się) to settle up <liczyć =rozliczać
potępić 27 to condemn =potępiać
skarbowy 0 tax, treasury, revenue <skarb
kark 15 back of the neck, nape
wyprzedzić 36 to overtake, to get ahead of <przed =wyprzedzać
przerywać 3 to interrupt, to break off, to stop <przerwać =przerwać
legendarny 0 legendary <legenda
syryjski 12 Syrian <Syria
prorok 17 prophet
emigrant 44 emigrant <emigrować
demokrata 109 democrat <demokracja
zwalniać 3 to slow down; to sack; to release, to free <zwolnić =zwolnić
wydrukować 8 to print, to print out <drukować =drukować
przemieszczać 3 to move, to shift; (się) to travel about <przemieścić =przemieścić
modyfikacja 2 modification <modyfikować
gonić 147 to chase, to run after =pogonić
napaść 440 to attack, assault <paść =napadać
orbita 19 orbit
siać 284 to sow, to spread =posiać
Mazury 101 Masuria (the lake region)
miedź 210 copper
browar 352 brewery; (slang) beer
skraj 61 edge, brink, verge
katar 24 runny nose, head cold
komisariat 9 police station <komisarz
wyleczyć 14 to cure, to heal <leczyć =leczyć
redukcja 2 reduction, cut <redukować
przelew 5 bank transfer, money transfer <przelać
zaobserwować 8 to observe, to notice <obserwować =obserwować
Krym 5 Crimea
pozwać 95 to sue, to take to court <zwać =pozywać
drink 112 (alcoholic) drink, cocktail
smog 15 smog
szmata 19 rag, cloth
obracać 3 to turn, rotate; (się) to turn round <obrócić =obrócić
pocałować 65 to kiss <całować =całować
saga 50 saga
spożywać 3 to consume, to eat (formal) <spożyć =spożyć
garnitur 24 suit (for a man)
zazdrość 11 envy, jealousy
kiełbasa 7 sausage
płód 52 foetus
preferencja 2 preference <preferować
nuklearny 0 nuclear
Amsterdam 5 Amsterdam
pustka 6 emptiness, void <pusty
pretensja 2 grievance, resentment; claim
bilans 168 balance, balance sheet; overall result
jelito 130 intestine, bowel
ideologiczny 0 ideological <ideologia
tęczowy 0 rainbow-, rainbow-coloured <tęcza
spalać 3 to burn, to burn up (fuel, calories) <spalić =spalić
zazdrosny 110 jealous, envious <zazdrość
łatwość 11 ease, facility <łatwy
tygrys 86 tiger
ostrożność 11 caution, care <ostrożny
ustny 0 oral, spoken <usta
słuch 81 hearing; ear (for music) <słuchać
próbny 0 trial, test, mock, probationary <próba
małżonek 62 husband, spouse (formal)
Maroko 51 Morocco
wymarzyć 233 to dream of, to dream up <marzyć
winić 570 to blame <wina
głębokość 11 depth <głęboki
inflacja 2 inflation
epizod 25 episode, incident; bit part
Igor 107 a man’s name
proporcja 2 proportion, ratio
infekcja 2 infection
szefowa 315 boss (a woman) <szef
odwrotny 0 opposite, reverse <odwrót
grzeczny 4 polite, well-behaved
transportowy 0 transport-, haulage- <transport
zadłużyć 14 to put into debt; (się) to get into debt <dług =zadłużać
Georgia 2 Georgia (the US state)
wygłosić 96 to deliver (a speech), to give (a talk) <głosić =wygłaszać
hamulec 268 brake <hamować
ślubny 0 wedding, bridal <ślub
naklejka 6 sticker <nakleić
przedsiębiorczość 11 enterprise, entrepreneurship <przedsiębiorczy
zasłona 7 curtain, screen, cover <zasłonić
pył 41 dust, powder
odrodzić 36 (się) to be reborn, to revive <rodzić =odradzać
finałowy 0 final (of a match or round) <finał
małżeński 12 marital, marriage <małżeństwo
guzik 26 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 2 Zealand (Nowa Zelandia: New Zealand)
czujnik 26 sensor, detector <czuć
opodatkować 8 to tax, to impose a tax on <podatek =opodatkowywać
pokrój 301 kind, sort, ilk (of person)
wyznawać 161 to profess, to believe in; to confess <wyznać =wyznać
socjalizm 5 socialism
podarować 8 to give (as a present) <darować =darować
rdzeń 91 core; (spinal) cord; root (of a word)
spożyć 125 to consume, to eat (formal) <żyć =spożywać
rejs 5 cruise, voyage; (scheduled) flight
tępy 34 blunt; dull; dim, stupid
manewr 24 manoeuvre
pirat 44 pirate
wiceprezes 69 vice-president, deputy chairman <prezes
wierzch 81 top, upper side
klauzula 2 clause (in a contract)
lipa 7 lime tree; (slang) fake, dud
retoryka 20 rhetoric
pogotowie 57 ambulance service; standby, readiness <gotowy
samoobrona 7 self-defence <obrona
oddziaływanie 1 influence, interaction <oddziaływać
zderzenie 1 collision <zderzyć
rozpoznanie 1 diagnosis; recognition <rozpoznać
spółdzielnia 33 cooperative, housing cooperative
odpalić 35 to start (an engine); to fire, to launch <palić =odpalać
dołączać 3 to join; to attach, to enclose <dołączyć =dołączyć
sługa 547 servant
zgadywać 153 to guess <zgadnąć =zgadnąć
klątwa 7 curse <kląć
zapobieganie 1 prevention <zapobiegać
lokata 19 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
malarstwo 16 painting (the art) <malarz
czterdzieści 327 forty
piosenkarz 39 singer <piosenka
dominacja 2 domination, dominance <dominować
Walia 2 Wales
rynkowy 0 market <rynek
rozbudować 8 to extend, to expand, to develop <budować =rozbudowywać
konfrontacja 2 confrontation <konfrontować
ekstremalny 0 extreme
efektywność 11 effectiveness, efficiency <efektywny
zmarnować 8 to waste, to squander <marnować =marnować
lodowy 0 ice, icy; ice-cream <lód
manipulować 10 to manipulate =zmanipulować
procesor 76 processor (in a computer)
niniejszy 102 this, the present (in documents)
odzywać 45 (się) to speak, to speak up; to get in touch <odezwać =odezwać
obiektywny 4 objective
zawalić 35 to mess up, to fail; (się) to collapse <walić =zawalać
przyrost 92 increase, growth <przyrosnąć
moduł 41 module
bezsensowny 0 senseless, pointless <bezsens
kabaret 9 cabaret, comedy show
beczka 6 barrel, cask
pokochać 18 to come to love, to fall in love with <kochać =kochać
stabilność 11 stability <stabilny
izolacja 2 isolation; insulation <izolować
nagrodzić 36 to reward, give a prize to <nagroda =nagradzać
satelitarny 0 satellite <satelita
podtrzymywać 32 to hold up, to support; to maintain <podtrzymać =podtrzymać
szczepienie 1 vaccination <szczepić
kanadyjski 12 Canadian <Kanada
zrównoważyć 14 to balance, to offset <równoważyć =równoważyć
fort 9 fort
deficyt 9 deficit, shortage
przywiązać 77 to tie (to: do); (się) to become attached <wiązać =przywiązywać
nieprzyjemny 4 unpleasant <przyjemny
czekoladowy 0 chocolate (as in chocolate cake) <czekolada
ściek 15 drain, sewer; sewage (in the plural) <ściekać
zaszczyt 9 honour, privilege
strzec 533 to guard, to protect; (się) to beware (of)
zarządzenie 1 order, ordinance <zarządzić
Indonezja 2 Indonesia
jazz 5 jazz
pożyczyć 14 to lend; to borrow (from: od) =pożyczać
ekologia 2 ecology, environmentalism
obniżać 3 to lower, reduce <obniżyć =obniżyć
poprzednik 17 predecessor <poprzedni
koza 189 goat
zmieścić 325 to fit in, to find room for; (się) to fit <mieścić =mieścić
jądro 146 nucleus, core; testicle
uprzedzenie 1 prejudice; advance warning <uprzedzić
meczet 9 mosque
sadzić 522 to plant =posadzić
spożycie 21 consumption <spożyć
przeciwdziałać 13 to counteract, to prevent <działać
autobusowy 0 bus (as in bus stop) <autobus
hejt 9 online hate, abuse
przełamać 127 to break, to overcome, to break through <łamać =przełamywać
słowiański 12 Slavic, Slavonic <Słowianin
ogrzewanie 1 heating <ogrzewać
wariat 44 madman, lunatic
postanawiać 97 to decide, to resolve <postanowić =postanowić
Hiszpan 405 Spaniard <Hiszpania
Pacyfik 15 the Pacific
import 9 import, imports
uniwersytecki 12 university- <uniwersytet
znaczek 47 stamp; badge; small mark <znak
fatalny 4 awful, disastrous, ill-fated
ludobójstwo 16 genocide <lud
kliniczny 0 clinical <klinika
rekonstrukcja 2 reconstruction, re-enactment; reshuffle <rekonstruować
rekrutacja 2 recruitment, admissions <rekrutować
piersiowy 0 chest, breast; (klatka piersiowa) rib cage <pierś
litewski 12 Lithuanian <Litwa
powtórka 6 repeat, replay; revision (for a test) <powtórzyć
socjalista 55 socialist <socjalizm
ignorancja 2 ignorance
ekstraklasa 7 top division, premier league (in sport) <klasa
zmaganie 1 struggle <zmagać
służbowy 0 business-, work-, official <służba
udowadniać 13 to prove <udowodnić =udowodnić
Magda 31 a first name
częściowy 0 partial <część
dinozaur 171 dinosaur
wdzięczność 11 gratitude <wdzięczny
chłodny 4 cool, chilly <chłód
Małopolska 657 Lesser Poland (the region around Kraków)
przyzwoity 114 decent, respectable
jesienny 0 autumn-, autumnal <jesień
ateista 55 atheist <ateizm
dyrekcja 2 management, head office <dyrektor
ranić 147 to wound, to injure, to hurt <rana =zranić
gapić 145 (się) to stare, to gape (at: na)
koncertowy 0 concert- <koncert
wypad 25 short trip, outing; raid, sortie <wypaść
rozrywkowy 0 entertainment, light; fun-loving <rozrywka
magnetyczny 0 magnetic <magnes
zadecydować 65 to decide, to determine <decydować =decydować
startowy 0 starting, initial; launch- <start
wynajem 580 renting, hire, letting <wynająć
aukcja 2 auction
błękitny 4 sky-blue, light blue <błękit
Macedonia 2 Macedonia
płomień 91 flame
dopuszczalny 0 acceptable, permissible <dopuszczać
wytłumaczenie 1 explanation <wytłumaczyć
rozpowszechniać 3 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
Abraham 46 Abraham (in the Bible); a man’s name
koncentrować 28 to focus; (się) to concentrate (on: na) =skoncentrować
wyrównać 18 to level, to even out; to equalise <równać =wyrównywać
zbawić 27 to save, to redeem =zbawiać
półfinał 41 semi-final <finał
sejmowy 0 of the Sejm, parliamentary <sejm
niepodległy 75 independent, sovereign <podległy
wyczuć 179 to sense, to feel, to detect <czuć =wyczuwać
razić 230 to dazzle; to offend, to jar
reżyseria 2 directing, direction (of a film) <reżyser
spód 52 bottom, underside <pod
cover 24 cover (version of a song)
liniowy 0 linear; flat-rate (tax) <linia
demo 372 demo (recording or version)
konsultant 44 consultant, adviser <konsultować
wytworzyć 159 to produce, to make, to generate <tworzyć =wytwarzać
długotrwały 75 long-lasting, prolonged <trwały
zagłębie 57 coalfield, mining region, basin
podatny 4 susceptible, prone (to: na)
zużycie 21 consumption; wear <zużyć
oświecić 40 to enlighten; to light up <świecić =oświecać
ochotnik 17 volunteer <ochota
krzyżowy 0 cross, of the Cross; crusading <krzyż
jedenaście 128 eleven
wcisnąć 182 to press, to push in, to squeeze in <cisnąć =wciskać
Danka 6 a woman’s name (short for Danuta)
następstwo 16 consequence, result <nastąpić
klikać 45 to click =kliknąć
pieróg 471 filled dumpling (as in pierogi)
Bartosz 60 a man’s name
mocz 79 urine
odsunąć 113 to move away, to push aside <sunąć =odsuwać
narysować 8 to draw <rysować =rysować
porcja 2 portion, helping
rap 5 rap (music)
lotnictwo 16 aviation; air force <lotnik
odnowić 140 to renew, to renovate <nowy =odnawiać
pogarda 31 contempt, scorn <pogardzić
gładki 120 smooth, even; plain (unpatterned)
patologia 2 pathology; (social) dysfunction
awaryjny 0 emergency (as in exit), backup <awaria
skutkować 135 to result (in), to have an effect <skutek =poskutkować
dyrektywa 7 directive
trop 5 trail, track; clue, lead
proszek 23 powder <proch
mianować 10 to appoint, name (to a post) <miano
rozproszyć 14 to scatter, to disperse; to distract =rozpraszać
diecezja 2 diocese
oddzielić 35 to separate, to divide off <dzielić =oddzielać
cesarski 12 imperial, emperor’s; caesarean <cesarz
Ateny 101 Athens
hamować 10 to brake; to hold back, to inhibit =zahamować
zastrzeżenie 1 reservation, objection <zastrzec
nacjonalistyczny 0 nationalist, nationalistic <nacjonalista
lewacki 12 leftist, far-left (disparaging) <lewak
piętnaście 128 fifteen
zapoczątkować 8 to start, to initiate <początek =zapoczątkowywać
informator 38 informer, informant; guide (a booklet) <informować
zawiadomić 27 to inform, to notify <wiadomy =zawiadamiać
Tatry 101 the Tatra Mountains, the Tatras
szkic 61 sketch, draft, outline
faktura 22 invoice; texture
kusić 199 to tempt =skusić
dostępność 11 availability, accessibility <dostępny
doktryna 7 doctrine
sprawdzian 5 (school) test, check <sprawdzić
odwiedziny 101 visit, visiting <odwiedzić
posprzątać 18 to tidy up, to clean up <sprzątać =sprzątać
rozczarowanie 1 disappointment <rozczarować
konserwatysta 55 conservative (a person) <konserwatyzm
białoruski 12 Belarusian <Białoruś
poślubić 27 to marry, to wed <ślub =poślubiać
zarzucać 3 to accuse (of), to reproach; to throw over <zarzucić =zarzucić
hall 48 hall, lobby
chudy 251 thin; lean, low-fat
Konrad 133 a man’s name
getto 130 ghetto
sowa 71 owl
Gorzów 174 Gorzów (a city)
odpaść 141 to fall off, to come off; to drop out <paść =odpadać
wznowić 140 to resume, to renew <nowy =wznawiać
skoncentrować 8 to concentrate, to focus <koncentrować =koncentrować
piramida 31 pyramid
przewoźnik 17 carrier, transport company, haulier <przewozić
wskazanie 1 indication <wskazać
gościnny 4 hospitable; guest- (as in guest room) <gość
gwiezdny 0 star-, stellar, starry <gwiazda
zaopatrzenie 1 supply, provision <zaopatrzyć
podziw 5 admiration <podziwiać
cechować 28 to characterise, to mark <cecha
powolny 4 slow <powoli
gadżet 9 gadget
zaznaczać 3 to mark, to highlight; to stress <zaznaczyć =zaznaczyć
widnieć 567 to be visible, to appear <widny
słownictwo 16 vocabulary <słowo
Singapur 24 Singapore
sprzeczność 11 contradiction, conflict <sprzeczny
herb 5 coat of arms
wypalić 35 to burn out; to smoke; to fire (a gun) <palić =wypalać
spiskowy 0 conspiracy, conspiratorial <spisek
specjalistyczny 0 specialist, specialised <specjalista
deser 24 dessert
wędrówka 6 hike, trek, wandering <wędrować
słup 74 post, pillar
jednoznaczny 0 unambiguous, clear-cut <znaczyć
wieczorny 0 evening- <wieczór
premia 2 bonus (extra pay)
higiena 7 hygiene
świetlny 0 light (signal, year), of light <światło
uboczny 0 side- (as in side effect), secondary <bok
kopiować 10 to copy <kopia =skopiować
jacht 9 yacht
pomalować 8 to paint <malować =malować
zastępczy 29 substitute, replacement; foster (family) <zastępować
pięść 11 fist
członkostwo 16 membership <członek
statut 9 charter, articles of association
sweter 538 jumper, sweater
odporny 4 resistant, immune (to: na)
pochować 18 to bury; to hide away <chować =chować
przywitać 18 to welcome, to greet; (się) to say hello <witać =witać
rozpowszechnić 43 to spread, to popularise, to distribute <powszechny =rozpowszechniać
spam 5 spam (junk email)
Szkocja 2 Scotland
uniemożliwiać 13 to make impossible, to prevent <uniemożliwić =uniemożliwić
korespondencja 2 correspondence, letters <korespondować
odnotować 8 to note, to record <notować =odnotowywać
filozoficzny 0 philosophical <filozofia
konsumpcja 2 consumption <konsumować
patriarcha 466 patriarch
Armenia 2 Armenia
skojarzenie 1 association (of ideas) <skojarzyć
ruchomy 0 moving, movable, mobile <ruch
proch 81 dust; gunpowder
ojczysty 64 native (land, language) <ojciec
zapasowy 0 spare, reserve, backup <zapas
pożywienie 1 food, nourishment <żywić
niedostępny 4 inaccessible, unavailable <dostępny
motyl 262 butterfly
zasiłek 23 benefit, allowance (from the state) <zasilić
ucierpieć 559 to suffer, to be harmed <cierpieć =cierpieć
niedobór 68 shortage, deficiency
zagubić 27 to lose, to mislay; (się) to get lost <gubić =gubić
taneczny 0 dance-, dancing <taniec
ważność 11 importance; validity <ważny
promocyjny 0 promotional, special-offer <promocja
wliczać 37 to include, to count in <wliczyć =wliczyć
dron 131 drone
dyktator 38 dictator
oświetlenie 1 lighting <oświetlić
indeks 5 index; student’s record book
mazurski 12 of Masuria (the lake region) <Mazury
zbrodniarz 39 criminal (guilty of a serious crime) <zbrodnia
kuzynka 6 cousin (a woman) <kuzyn
Zygmunt 309 a man’s name
solowy 0 solo <solo
samopoczucie 21 mood, how one feels, well-being <poczucie
bagaż 79 luggage, baggage
rozpacz 87 despair
godzinny 0 hour-long, one-hour <godzina
stos 5 pile, heap, stack
hipoteza 7 hypothesis
skłonić 72 to induce, to prompt, to persuade =skłaniać
półwysep 510 peninsula <wyspa
niewolnictwo 16 slavery <niewolnik
wuj 99 uncle
włamać 588 (się) to break in, to hack into <łamać =włamywać
koc 176 blanket
teczka 6 briefcase; folder, file <teka
skłonny 4 inclined, willing, prone (to: do) <skłonić
order 24 medal, order (a decoration)
przejściowy 0 temporary, transitional <przejście
kosztowny 4 expensive, costly <koszt
interpretować 10 to interpret =zinterpretować
komp 86 computer (informal) <komputer
legion 5 legion
przestrzenny 0 spatial, three-dimensional <przestrzeń
gigant 44 giant
członkini 253 member (a woman) <członek
wiceprezydent 44 vice-president; deputy mayor <prezydent
dekret 9 decree
lunch 61 lunch
spowiedź 181 confession (in church) <spowiadać
zabezpieczać 3 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć
złośliwy 34 malicious, spiteful; malignant <złość
dwudziesty 64 twentieth <dwadzieścia
niewygodny 4 uncomfortable; inconvenient, awkward <wygodny
celowy 0 deliberate, intentional <cel
poczynać 45 to begin; to conceive (a child) <począć =począć
apelować 106 to appeal (to: do, for: o) <apel =zaapelować
usprawiedliwiać 3 to justify, to excuse <usprawiedliwić =usprawiedliwić
widownia 33 audience; auditorium <widz
pobór 68 conscription; collection (of tolls); intake <pobrać
łysy 0 bald
wypożyczyć 14 to borrow, to hire; to lend out <pożyczyć =wypożyczać
wnioskować 28 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować
dywizja 2 division (of an army)
rozdzielić 35 to separate, to split up; to hand out <dzielić =rozdzielać
guz 131 bump, lump, tumour
wiać 566 to blow (of the wind) =powiać
krwawić 145 to bleed <krew
rozpad 25 break-up, disintegration, decay <rozpaść
odżywiać 3 to nourish; (się) to eat (well, badly) <odżywić =odżywić
remis 5 draw, tie (in sport)
Szwed 317 Swede <Szwecja
zadłużenie 1 debt <zadłużyć
delta 19 delta (river mouth or Greek letter)
rumuński 12 Romanian <Rumunia
kreować 10 to create, shape =wykreować
rehabilitacja 2 rehabilitation, physiotherapy <rehabilitować
imigracja 2 immigration <imigrować
zażądać 73 to demand <żądać =żądać
gruz 5 rubble, debris
komunikować 28 to communicate, to announce =zakomunikować
Bośnia 33 Bosnia
generator 76 generator <generować
naprawiać 3 to repair, mend, fix <naprawić =naprawić
odtworzyć 159 to recreate, to restore; to play back <tworzyć =odtwarzać
wulkan 5 volcano
banknot 9 banknote
skrzywdzić 36 to harm, to hurt, to wrong <krzywdzić =krzywdzić
impuls 5 impulse, stimulus
odpadać 13 to fall off, to come off; to drop out <odpaść =odpaść
umysłowy 0 mental, intellectual <umysł
supermarket 9 supermarket
powierzyć 14 to entrust <wierzyć =powierzać
tweetować 106 to tweet <tweet =zatweetować
wyczerpać 127 to exhaust, to use up <czerpać =wyczerpywać
zakonnica 30 nun <zakonnik
atom 5 atom
psychiatryczny 0 psychiatric <psychiatria
uprościć 63 to simplify <prosty =upraszczać
dziad 381 (rude) old man; beggar; grandfather
chwilka 6 a moment, a second <chwila
hierarchia 2 hierarchy
machać 13 to wave =machnąć
wpływowy 34 influential <wpływ
odzwierciedlać 3 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pionowy 0 vertical, upright <pion
tarnowski 12 of Tarnów <Tarnów
kratka 6 check (pattern), grid; grating <krata
fioletowy 0 purple, violet <fiolet
bezwzględny 4 ruthless; absolute <względny
prom 5 ferry; (space) shuttle
błona 7 membrane, film
dochodowy 0 income (as in income tax); profitable <dochód
inwestycyjny 0 investment- <inwestycja
jawny 4 open, public, not secret
cera 22 complexion, skin (of the face)
zaspokoić 163 to satisfy, to meet (a need) <spokój =zaspokajać
trylogia 2 trilogy
pszczoła 508 bee
urodzinowy 0 birthday- <urodziny
rata 19 instalment
motywować 10 to motivate; to justify <motyw =zmotywować
zignorować 8 to ignore <ignorować =ignorować
prefektura 22 prefecture
samobójczy 29 suicidal, suicide <samobójca
preferować 10 to prefer
nuda 31 boredom; bore (a person)
personalny 0 personal; personnel, staff
rywalizować 28 to compete (with: z) <rywal
wszcząć 180 to start, to open (an inquiry) =wszczynać
prowokować 10 to provoke =sprowokować
grubość 11 thickness <gruby
ryzykowny 4 risky <ryzyko
optymizm 5 optimism
swoisty 64 distinctive, peculiar; a kind of <swój
ordynacja 2 (electoral) law, (tax) code
odbudować 8 to rebuild, to restore <budować =odbudowywać
londyński 12 London, of London <Londyn
sedno 16 heart (of the matter), crux, essence
brew 351 eyebrow
informatyczny 0 IT-, computing- <informatyka
klip 5 clip, music video
zmęczenie 1 tiredness <zmęczyć
tancerz 39 dancer <taniec
hormon 5 hormone
losowy 0 random, chance <los
rzeź 210 slaughter, massacre
szwajcarski 12 Swiss <Szwajcaria
latarnia 33 street lamp, lantern; lighthouse
gwardia 2 guard (a military unit)
parafialny 0 parish (church, priest) <parafia
szambo 16 cesspit, septic tank
pułk 15 regiment
koszykówka 6 basketball <koszyk
klasowy 0 class- (at school or in society) <klasa
wykroczenie 1 minor offence
zgodność 11 agreement, conformity, compatibility <zgodny
Jadwiga 50 a woman’s name
ekscytować 202 to excite; (się) to get excited =podekscytować
skupienie 1 concentration, focus <skupić
podekscytować 8 to excite <ekscytować =ekscytować
kwitnąć 281 to bloom, flower; to flourish =zakwitnąć
sympatyczny 4 nice, likeable <sympatia
Madagaskar 24 Madagascar
zaniedbać 18 to neglect <dbać =zaniedbywać
terenowy 0 off-road; field-, local <teren
załatwiać 3 to arrange, to deal with, to sort out <załatwić =załatwić
obejście 21 way round, workaround <obejść
bombardować 10 to bomb, to bombard <bomba =zbombardować
batalion 5 battalion
coroczny 0 annual, yearly <rok
dziennikarski 12 journalistic, journalist’s <dziennikarz
Bałtyk 15 the Baltic (Sea)
Oskar 107 a man’s name
kurator 38 guardian, probation officer; curator
przytulić 35 to hug, to cuddle, to hold close <tulić =przytulać
fenomen 5 phenomenon, marvel
profesjonalista 55 professional, expert <profesjonalny
rozdanie 1 deal (of cards); award ceremony <rozdać
losować 177 to draw (lots), pick at random <los =wylosować
niejaki 12 a certain, one (before a name) <jaki
rzetelny 4 reliable, conscientious, honest
wycinać 37 to cut out, to cut down <wyciąć =wyciąć
wpadka 6 slip-up, blunder <wpaść
kreatywność 11 creativity <kreatywny
dobór 68 selection, choice <dobrać
design 5 design (of objects, interiors)
troszczyć 67 (się) to care (for: o), to look after <troska =zatroszczyć
przedłużenie 1 extension <przedłużyć
radar 24 radar
sporządzić 36 to draw up, to prepare, to make =sporządzać
naciskać 3 to press; to put pressure on <cisnąć =nacisnąć
marketingowy 0 marketing <marketing
roślinny 0 plant, vegetable, plant-based <roślina
uzupełnienie 1 supplement, addition <uzupełnić
Oświęcim 222 Oświęcim (site of the Auschwitz camp)
wielkanocny 0 Easter- <Wielkanoc
aktywista 55 activist <aktywny
podpalić 35 to set fire to, to set alight <palić =podpalać
głowica 30 warhead; head (of a machine) <głowa
narażać 3 to expose (to: na), put at risk <narazić =narazić
sztywny 4 stiff, rigid
komfort 9 comfort
obraźliwy 34 offensive, insulting <obrazić
spieszyć 671 (się) to hurry <pieszy =pospieszyć
propagandowy 0 propaganda, propagandist <propaganda
cofać 13 to move back, to reverse; (się) to step back <cofnąć =cofnąć
kombinować 54 to scheme, to wangle; to combine =skombinować
nadzorczy 29 supervisory <nadzór
uczęszczać 3 to attend (a school, a course) <częsty
oprawa 7 binding (of a book), frame; setting <oprawić
podporządkować 8 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać
architektoniczny 0 architectural <architektura
rekomendacja 2 recommendation <rekomendować
wrażliwość 11 sensitivity <wrażliwy
górnictwo 16 mining <górnik
zdobić 600 to decorate, to adorn =ozdobić
tango 51 tango
doświadczać 3 to experience, to undergo <doświadczyć =doświadczyć
biodro 146 hip
sztandar 24 banner, flag
parodia 2 parody
dynamiczny 4 dynamic <dynamika
pula 2 pool, pot (of money, prizes)
kwadrat 9 square
tabliczka 6 plaque, small sign; bar (of chocolate) <tablica
opiekuńczy 29 caring, protective; welfare (state) <opiekun
zaoszczędzić 36 to save (money, time) <oszczędzić =oszczędzać
opodatkowanie 1 taxation <opodatkować
Rita 19 a woman’s name
odgłos 5 sound, noise <głos
pokarm 5 food, nourishment; breast milk <karmić
obyczaj 61 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 20 psyche, mind
mag 155 sorcerer, wizard
Damian 46 a man’s name
celebryta 109 celebrity
powiększać 3 to enlarge, to increase <powiększyć =powiększyć
sensowny 4 sensible, reasonable, meaningful <sens
przykładowy 0 sample, given as an example <przykład
rabat 9 discount
niepewny 4 uncertain, unsure <pewny
boks 5 boxing; stall, cubicle
magister 432 holder of a master’s degree
pociągać 3 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć
sobotni 82 Saturday <sobota
rozpaść 141 (się) to fall apart, to break up <paść =rozpadać
wspólnik 17 business partner; accomplice <wspólny
kaliber 408 calibre
ziemny 0 earth, ground; natural (gas) <ziemia
poszerzyć 14 to widen, to broaden, to expand <szeroki =poszerzać
Borys 46 a man’s name
szlachta 19 the nobility
kończyna 7 limb <koniec
adopcja 2 adoption <adoptować
dylemat 9 dilemma
czterdziesty 64 fortieth <czterdzieści
zerwanie 1 breaking off, break-up <zerwać
licznik 26 meter, counter; numerator <liczyć
załamanie 1 breakdown, collapse <załamać
koncentracyjny 0 concentration- (of a camp) <koncentracja
rozprzestrzeniać 3 to spread <rozprzestrzenić =rozprzestrzenić
kilo 56 kilo <kilogram
troje 239 three (children, or a mixed group)
nakazywać 103 to order, command <nakazać =nakazać
prymitywny 4 primitive, crude
koktajl 48 cocktail; milkshake, smoothie
zatruć 125 to poison, to contaminate <truć =zatruwać
zaniepokoić 163 to worry, to alarm <niepokoić =niepokoić
zmartwienie 1 worry <zmartwić
archeologiczny 0 archaeological <archeologia
pointa 19 punchline, point (of a story)
poszanowanie 1 respect <szanować
kukurydza 212 maize, sweetcorn
zakłócenie 1 disturbance, interference <zakłócić
burak 249 beetroot; (insulting) yokel, lout
talk 15 talc, talcum powder
równanie 1 equation <równać
namalować 8 to paint (a picture) <malować =malować
niewidzialny 0 invisible <widzialny
fryzjer 38 hairdresser, barber
monopol 48 monopoly
nadzorować 10 to supervise, oversee <nadzór
odsłonić 218 to uncover, to reveal, to unveil =odsłaniać
odrodzenie 1 revival; the Renaissance <odrodzić
uzbrojenie 1 arms, armament <uzbroić
godzić 393 to reconcile; (się) to agree (to: na) =pogodzić
pogarszać 13 to make worse; (się) to get worse <pogorszyć =pogorszyć
fikcyjny 0 fictional, fictitious <fikcja
zachwycać 13 to delight; (się) to rave about =zachwycić
ubóstwo 16 poverty <ubogi
wyprzedzać 3 to overtake; to be ahead of <wyprzedzić =wyprzedzić
wydawniczy 29 publishing, publisher’s <wydawnictwo
długoterminowy 0 long-term <termin
pluć 170 to spit =plunąć
fanatyk 17 fanatic
szczęka 20 jaw
autentyczny 4 authentic, genuine
pojemnik 26 container <pojemny
osiedlić 240 (się) to settle =osiedlać
przeważać 105 to predominate, to prevail <przeważyć =przeważyć
rozstrzygnąć 121 to settle, to decide, to resolve =rozstrzygać
szata 19 robe, garment
dojrzeć 653 to ripen, to mature; to catch sight of =dojrzewać
buzia 33 (affectionate) face, mouth; kiss
odsłona 7 new version; page view; scene (of a play) <odsłonić
pseudo 56 nickname, alias; pseudo-, sham <pseudonim
gejowski 12 gay <gej
nieoficjalny 0 unofficial, informal <oficjalny
analityk 17 analyst <analiza
anglojęzyczny 0 English-speaking, English-language <język
Zabrze 104 Zabrze (a city in Silesia)
subtelny 4 subtle, delicate
rozważanie 1 consideration <rozważać
odczyt 9 reading (of a meter); lecture, talk <odczytać
wyczuwać 37 to sense, to feel, to detect <wyczuć =wyczuć
wyczucie 21 feel, sense, tact <wyczuć
operować 10 to operate (on) =zoperować
turbo 56 turbo, turbocharger
jednorazowy 0 disposable, single-use; one-off <raz
norweski 12 Norwegian <Norwegia
takowy 0 such, such a one (formal) <taki
kaseta 19 cassette, tape
więzienny 0 prison- <więzienie
menadżer 107 manager
blondynka 6 blonde, fair-haired woman <blondyn
identyfikować 10 to identify =zidentyfikować
zmodyfikować 8 to modify <modyfikować =modyfikować
rozumować 106 to reason <rozum
pośredni 82 indirect; intermediate <średni
nuta 19 note (in music); hint, touch
ocieplić 240 to warm; to insulate <ciepły =ocieplać
studnia 33 well (for water)
nieistotny 4 unimportant, irrelevant <istotny
nadmiar 24 excess, surplus <miara
podróżnik 17 traveller, explorer <podróż
pomocniczy 29 auxiliary, ancillary <pomocnik
zweryfikować 8 to verify <weryfikować =weryfikować
systematyczny 4 systematic, regular <system
łyżka 6 spoon
wyciek 15 leak, spill <wyciec
zwycięski 12 victorious, winning <zwycięzca
Nepal 48 Nepal
rakietowy 0 rocket, missile <rakieta
cukierek 194 a sweet, a piece of candy <cukier
odróżniać 13 to distinguish, to tell apart <odróżnić =odróżnić
polepszyć 14 to improve <lepszy =polepszać
wynajmować 10 to rent, to hire; to rent out, to let <wynająć =wynająć
wychowawczy 29 educational, of upbringing; childcare (leave) <wychować
perfekcyjny 4 perfect, flawless <perfekcja
fanka 6 fan (a woman) <fan
ozdobny 4 decorative, ornamental <ozdoba
truć 232 to poison =otruć
wahanie 1 hesitation; fluctuation <wahać
zarezerwować 8 to book, to reserve <rezerwować =rezerwować
poprawność 11 correctness <poprawny
skarpetka 6 sock <skarpeta
przepaść 226 to be lost, to vanish =przepadać
okrążyć 14 to circle, go round <krążyć =okrążać
upadać 13 to fall (down), to collapse <upaść =upaść
obliczać 3 to calculate, work out <obliczyć =obliczyć
przymus 5 compulsion <musieć
dynamika 20 dynamics
autonomia 2 autonomy
brud 25 dirt
wygnać 18 to banish, drive out <gnać =wyganiać
walnąć 121 to hit, to bang, to whack <walić =walić
mąka 20 flour
narta 19 ski
okupować 10 to occupy
odmienić 72 to transform; to inflect <zmienić =odmieniać
dojrzewać 13 to ripen, to mature <dojrzeć =dojrzeć
sformułowanie 1 wording, phrase <sformułować
kontaktować 28 to put in touch; (się) to get in touch =skontaktować
opracowywać 32 to work out, to develop, to draw up <opracować =opracować
wciskać 3 to press, to push in, to squeeze in <wcisnąć =wcisnąć
zupełny 4 complete, total
wypowiedzenie 1 notice (ending a contract) <wypowiedzieć
koszyk 26 basket <kosz
zakazywać 32 to forbid, to ban <zakazać =zakazać
przeciwdziałanie 1 counteraction <przeciwdziałać
ława 7 bench; coffee table
skraść 311 to steal <kraść =kraść
ściąć 615 to cut down, to cut off; to behead <ciąć =ścinać
zdziwienie 1 surprise, astonishment <zdziwić
ocieplenie 1 warming; insulation <ocieplić
rozmieścić 63 to place, distribute <mieścić =rozmieszczać
portugalski 12 Portuguese <Portugalia
animować 165 to animate
przebiec 702 to run (through, across); to go, to proceed <biec =przebiegać
zabudować 8 to build on, to develop; to build in <budować =zabudowywać
zasugerować 8 to suggest, to hint <sugerować =sugerować
ochronić 72 to protect (from: przed) <chronić =chronić
zając 591 hare
wielokrotny 0 multiple, repeated
krzywdzić 90 to harm, to hurt, to wrong =skrzywdzić
ukształtować 8 to shape, form <kształtować =kształtować
zamontować 8 to install, to fit, to mount <montować =montować
formować 10 to form, to shape <forma =uformować
krata 19 bars, grating; check (pattern)
zaćmić 43 to eclipse, outshine =zaćmiewać
narzekanie 1 complaining <narzekać
zważyć 233 to weigh <ważyć =ważyć
zadeklarować 8 to declare, to pledge <deklarować =deklarować
zabrzmieć 692 to sound, to ring out <brzmieć =brzmieć
luksus 5 luxury
przewozić 230 to transport <wozić =przewieźć
losowanie 1 draw (of lots, a lottery) <losować
wygoda 89 comfort, convenience
rozumowanie 1 reasoning <rozumować
zmartwychwstać 304 to rise from the dead <wstać
zniżka 6 discount, reduction <zniżyć
narzucić 40 to impose; to throw on <rzucić =narzucać
przesuwać 3 to move, to shift; to postpone <przesunąć =przesunąć
wymierzyć 14 to measure out; to aim <mierzyć =wymierzać
zaćmienie 1 eclipse <zaćmić
ucieszyć 233 to please, to delight; (się) to be glad <cieszyć =cieszyć
sąsiadka 6 neighbour (woman) <sąsiad
wdrażać 3 to implement, to put into practice <wdrożyć =wdrożyć
pudło 111 box; (at shooting) a miss
wystrzelić 35 to fire, to shoot; to launch <strzelić =wystrzeliwać
garnek 47 pot, saucepan
odtwarzać 3 to recreate, to restore; to play back <odtworzyć =odtworzyć
eliminować 10 to eliminate, to get rid of =wyeliminować
oszczędzić 36 to save; to spare =oszczędzać
wkraczać 13 to enter, to march in, to step in <wkroczyć =wkroczyć
kurczę 200 chick, chicken <kura
zdominować 8 to dominate, to prevail <dominować =dominować
bójka 6 fight, brawl <bić
usprawiedliwienie 1 excuse; note (for school) <usprawiedliwić
pocieszenie 1 consolation <pocieszyć
przegapić 27 to miss, to overlook <gapić =przegapiać
złudzenie 1 illusion <łudzić
uspokajać 13 to calm (down) <uspokoić =uspokoić
zbawienie 1 salvation <zbawić
koncentracja 2 concentration <koncentrować
okrążenie 1 lap <okrążyć
udokumentować 8 to document <dokumentować =dokumentować
ozdobić 717 to decorate, to adorn <zdobić =zdobić
wykopać 127 to dig up, to dig out <kopać =kopać
pomarańcza 212 orange (the fruit)
Zofia 2 a first name
dwieście 632 two hundred
zbroić 678 to arm <broń =uzbroić
skrytykować 8 to criticise <krytykować =krytykować
wydobywać 3 to extract, to get out; to mine <wydobyć =wydobyć
truskawka 6 strawberry
kapusta 206 cabbage
skonstruować 8 to construct <konstruować =konstruować
pianino 16 (upright) piano
pośrednik 17 middleman, agent
parasol 108 umbrella, sunshade
Mazowsze 104 Mazovia (the region around Warsaw)
zawołać 18 to call, to shout <wołać =wołać
wyskakiwać 224 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć
wyruszać 115 to set off, to set out <wyruszyć =wyruszyć
oblężenie 1 siege
Rzymianin 149 Roman
trzynaście 128 thirteen
odznaczenie 1 decoration, medal <odznaczyć
nadgarstek 47 wrist <garść
cytryna 7 lemon
zarzucić 40 to accuse (of); to throw over; to give up <rzucić =zarzucać
skarżyć 59 to sue; (się) to complain <skarga =zaskarżyć
zintegrować 8 to integrate <integrować =integrować
spostrzec 649 to notice, spot =spostrzegać
skłaniać 13 to induce, to prompt, to persuade <skłonić =skłonić
potępiać 3 to condemn <potępić =potępić
nawrócić 40 to convert; (się) to be converted <wrócić =nawracać
adoptować 10 to adopt (a child, an animal)
rozszerzać 3 to widen, to extend, to expand <rozszerzyć =rozszerzyć
odcinać 3 to cut off <odciąć =odciąć
darować 54 to give (as a present); to forgive <dar =podarować
przestępczy 29 criminal
spakować 8 to pack, to wrap <pakować =pakować
wyrastać 13 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć
gwałcić 158 to rape =zgwałcić
zburzyć 14 to demolish, to destroy <burzyć =burzyć
nadużywać 3 to abuse, misuse <nadużyć =nadużyć
pękać 13 to burst, to crack, to split <pęknąć =pęknąć
odnajdywać 32 to find, to track down, to recover <odnaleźć =odnaleźć
konkurować 28 to compete
glob 5 globe, the Earth
spoglądać 13 to look, to glance (at: na) <oglądać =spojrzeć
urosnąć 323 to grow, to rise, to increase <rosnąć =rosnąć
gwóźdź 643 nail (for a hammer)
zadowolenie 1 satisfaction <zadowolić
wsiadać 13 to get in, to get on, to board <wsiąść =wsiąść
przebaczyć 14 to forgive =przebaczać
wycofywać 32 to withdraw, to pull out <wycofać =wycofać
fikcja 2 fiction
przewieźć 228 to transport <wieźć =przewozić
osłabienie 1 weakness, weakening <osłabić
jednoczesny 138 simultaneous <czas
ster 24 rudder, helm
zawiadomienie 1 notice, notification <zawiadomić
wstawiać 37 to put in, to insert <wstawić =wstawić
przeczuć 179 to sense, have a hunch <czuć =przeczuwać
przeczucie 21 premonition, hunch <przeczuć
wsiąść 236 to get in, to get on, to board <siąść =wsiadać
zalewać 3 to flood, to drench; to pour over <zalać =zalać
przekształcenie 1 transformation <przekształcić
wybaczać 13 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 703 to swear, to vow =przysięgać
zrywać 3 to tear off; to pick; to break up (with: z) <zerwać =zerwać
malina 7 raspberry
przypuścić 63 to suppose; to launch (an attack) <puścić =przypuszczać
wspomóc 709 to support, to aid <pomóc =wspomagać
uświadamiać 3 to make aware; (sobie) to realise <uświadomić =uświadomić
uwalniać 3 to free, to release <uwolnić =uwolnić
przydzielić 35 to assign, to allocate <dzielić =przydzielać
powaga 50 seriousness
objawienie 1 revelation <objawić
uruchamiać 3 to start (up), to launch <uruchomić =uruchomić
ujmować 10 to grasp, to capture; to put (in words) <ująć =ująć
powitanie 1 welcome, greeting <powitać
uporządkować 8 to tidy, to put in order <porządkować =porządkować
wędrować 28 to wander, to hike =powędrować
posunięcie 21 move <posunąć
rozliczenie 1 settlement (of accounts) <rozliczyć
zredukować 8 to reduce <redukować =redukować
Słowianin 149 a Slav
skierowanie 1 referral <skierować
stopniowy 0 gradual <stopień
widelec 268 fork <widły
paka 20 crate; (slang) gang, jail
urządzać 3 to furnish, to arrange, to organise <urządzić =urządzić
gubić 132 to lose, to mislay; (się) to get lost =zagubić
zakląć 180 to swear; to cast a spell on <kląć =kląć
przestraszyć 14 to frighten, to scare; to haunt <straszyć =straszyć
patelnia 33 frying pan
brzoza 189 birch
zrzucać 3 to throw off, to drop, to shed <zrzucić =zrzucić
streścić 63 to summarise <treść =streszczać
przesadzić 36 to exaggerate, to overdo it; to transplant <sadzić =przesadzać
zatrucie 21 poisoning <zatruć
urazić 93 to offend, to hurt =urażać
przyzwyczajenie 1 habit <przyzwyczaić
oddychanie 1 breathing <oddychać
ujście 21 mouth (of a river); outlet <ujść
upokorzyć 14 to humiliate <pokora =upokarzać
przebudzić 36 to wake; (się) to wake up <budzić =budzić
zakłócać 3 to disturb, to disrupt <zakłócić =zakłócić
Białorusin 69 a Belarusian <Białoruś
zapomnienie 1 oblivion <zapomnieć
wyszkolić 35 to train, to instruct <szkolić =szkolić
kaszel 411 cough
zaprzyjaźnić 43 (się) to make friends (with: z) <przyjaźnić =przyjaźnić
zaległość 11 something overdue; (plural) backlog <zaległy
chwytać 3 to grab <chwycić =chwycić
wypuszczać 3 to let out, to release; to drop <wypuścić =wypuścić
orientować 54 to orientate; (się) to realise, to work out =zorientować
lewak 17 leftie (disparaging) <lewy
likwidować 10 to close down, to abolish, to get rid of =zlikwidować
słynąć 675 to be famous (for: z)
zgrupować 8 to group, bring together <grupa
zastanowienie 1 reflection, thought <zastanowić
przywracać 3 to restore, to bring back <przywrócić =przywrócić
grzać 690 to heat, to warm =ogrzać
wydzielać 3 to secrete; to set apart <wydzielić =wydzielić
ułatwienie 1 convenience, help <ułatwić
uniemożliwić 27 to make impossible, to prevent <niemożliwy =uniemożliwiać
ogrom 5 enormity, vastness
łacina 7 Latin
przejawiać 3 to display, to manifest <jawić =przejawić
zaryzykować 65 to risk, to take a risk <ryzykować =ryzykować
jogurt 9 yoghurt
spostrzeżenie 1 observation <spostrzec
szesnaście 128 sixteen
rozróżnić 43 to distinguish, tell apart <różnić =rozróżniać
szynka 6 ham
nacisnąć 182 to press; to put pressure on <cisnąć =naciskać
utrudnienie 1 difficulty, obstruction <utrudnić
zdejmować 54 to take off, to take down <zdjąć =zdjąć
zbliżenie 1 close-up; rapprochement <zbliżyć
zasłaniać 3 to cover, to block (a view) <zasłonić =zasłonić
odzwierciedlić 240 to reflect, to mirror =odzwierciedlać
twór 68 creation, formation <tworzyć
interweniować 28 to intervene
klawisz 49 key (of a keyboard or piano)
równoległy 75 parallel
szampon 5 shampoo
unieważnić 43 to annul, cancel <nieważny =unieważniać
oburzać 126 to outrage; (się) to be outraged <oburzyć =oburzyć
obrócić 40 to turn; (się) to turn round =obracać
wymuszać 3 to force, to extort <wymusić =wymusić
intelekt 9 intellect
dżem 5 jam
zmartwychwstanie 1 resurrection <zmartwychwstać
zanotować 8 to note down; to record <notować =notować
negocjować 10 to negotiate =wynegocjować
wypracowanie 1 essay, composition (school) <wypracować
pobawić 241 (się) to play (for a while) <bawić =bawić
biegacz 39 runner <biegać
wyniknąć 710 to result, to follow (from: z) =wynikać
przypuszczenie 1 supposition, guess <przypuścić
uregulować 8 to regulate, to adjust; to settle (a bill) <regulować =regulować
zbroja 166 armour (a suit of) <broń
pojmować 10 to grasp, to comprehend <pojąć =pojąć
ozdoba 148 decoration <zdobić
zgrupowanie 1 training camp; grouping <zgrupować
Podlasie 57 Podlasie (a region in the east)
przykazanie 1 commandment <kazać
wyszukać 18 to find, to look up <szukać =wyszukiwać
władać 13 to rule; to have command of (a language)
przeszukać 18 to search (a place) <szukać =przeszukiwać
wybuchać 13 to explode, to erupt, to break out <wybuchnąć =wybuchnąć
rozliczać 3 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć
orzekać 3 to rule, to pronounce (in court) <orzec =orzec
utopić 27 to drown, to sink <topić =topić
oddalać 13 to dismiss (a claim); (się) to move away <oddalić =oddalić
wyżywić 83 to feed, to provide food for <żywić =żywić
rozróżniać 3 to distinguish, tell apart <rozróżnić =rozróżnić
przywiązywać 32 to tie (to: do); (się) to become attached <przywiązać =przywiązać
ostrożny 4 careful
wróbel 576 sparrow
ilustrować 10 to illustrate =zilustrować
spłonąć 237 to burn, to blaze, to be on fire <płonąć =płonąć
rozpadać 13 (się) to fall apart, to break up <rozpaść =rozpaść
delfin 86 dolphin
trafienie 1 hit <trafić
łokieć 613 elbow
zapadać 13 to fall (night, silence); (się) to cave in <zapaść =zapaść
sprowokować 8 to provoke <prowokować =prowokować
oświecenie 1 enlightenment; the Enlightenment <oświecić
pogorszenie 1 worsening <pogorszyć
poczęcie 21 conception <począć
wpuszczać 37 to let in, to admit <wpuścić =wpuścić
mrok 15 darkness, dusk
skarpeta 19 sock
posadzić 36 to plant <sadzić =sadzić
odżywianie 1 nutrition, diet <odżywiać
posuwać 13 to move, to push along; (się) to advance <posunąć =posunąć
przytulać 3 to hug, to cuddle, to hold close <przytulić =przytulić
odpalać 3 to start (an engine); to fire, to launch <odpalić =odpalić
przeczyć 67 to deny, to contradict =zaprzeczyć
zaginięcie 21 disappearance <zaginąć
chwycić 302 to grab =chwytać
przeszkodzić 142 to get in the way, to prevent <szkodzić =przeszkadzać
gęś 267 goose
przesunięcie 21 shift <przesunąć
dostawić 27 to add (a chair next to others) <stawiać =dostawiać
wyprawić 27 to send off; to throw (a party) =wyprawiać
sklepik 15 small shop; (school) tuck shop <sklep
opaść 324 to fall, to drop, to subside <paść =opadać
natężenie 1 intensity
wynaleźć 682 to invent <znaleźć =wynajdować
cisnąć 652 to press, to pinch
przebudzenie 1 awakening <przebudzić
zróżnicowanie 1 diversity <zróżnicować
wieszać 3 to hang, to hang up (a coat, a picture) =powiesić
pojednać 18 to reconcile; (się) to make peace <jeden
ustępować 28 to give way, to yield; to resign <ustąpić =ustąpić
oddzielać 3 to separate, to divide off <oddzielić =oddzielić
wyemitować 8 to emit; to broadcast; to issue (shares) <emitować =emitować
porywać 3 to kidnap, to hijack; to sweep away; to tear <porwać =porwać
ocalenie 1 rescue, survival <ocalić
montować 10 to install, to fit, to mount =zamontować
śmietana 7 cream, sour cream
włamanie 1 break-in, burglary <włamać
męka 659 torment
wcielenie 1 incarnation <wcielić
streszczenie 1 summary <streścić
spódnica 30 skirt <spód
sznur 76 rope, string
zaniedbanie 1 neglect <zaniedbać
przybliżenie 1 approximation <przybliżyć
wyprawiać 37 to send off; to throw (a party) <wyprawić =wyprawić
przyspieszać 3 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć
edytować 54 to edit
pożądanie 1 desire, lust <pożądać
mrówka 6 ant
przebaczenie 1 forgiveness <przebaczyć
skazywać 32 to sentence, to condemn (to: na) <skazać =skazać
przelać 160 to pour (across); to transfer (money) <lać =przelewać
grzebać 152 to rummage, to poke about; to bury =pogrzebać
konkret 9 hard fact, specific detail
ewakuować 54 to evacuate
żarówka 6 light bulb <żar
dojrzewanie 1 puberty; ripening <dojrzewać
przekształcać 3 to transform, to convert, to turn (into: w) <przekształcić =przekształcić
postąpić 83 to act, to behave <stąpać =postępować
hodować 10 to breed, to grow =wyhodować
wiewiórka 6 squirrel
serdeczny 4 warm, hearty <serce
rasista 55 racist <rasa
rozdzielać 3 to separate, to split up; to hand out <rozdzielić =rozdzielić
kogut 417 cockerel, rooster
oszacować 8 to estimate, to value <szacować =szacować
zezwalać 13 to permit, to allow <zezwolić =zezwolić
wskoczyć 78 to jump in, hop on <skoczyć =wskakiwać
nieustanny 0 incessant
omówienie 1 discussion <omówić
pocieszać 13 to comfort, to console, to cheer up <pocieszyć =pocieszyć
wypłacać 3 to pay out; to withdraw (cash) <wypłacić =wypłacić
przeziębić 43 (się) to catch a cold =przeziębiać
zaboleć 691 to hurt, to ache <boleć =boleć
egzekwować 10 to enforce =wyegzekwować
Holender 654 Dutchman
wydzielić 35 to secrete; to set apart <dzielić =wydzielać
pokora 208 humility
sosna 313 pine, pine tree
dostosowywać 32 to adapt, to adjust (to: do) <dostosować =dostosować
nagłośnić 43 to publicise; to amplify <głośny =nagłaśniać
gardzić 162 to despise =wzgardzić
dziedzic 60 heir; squire
wypłacić 40 to pay out; to withdraw (cash) <płacić =wypłacać
poszerzać 3 to widen, to broaden, to expand <poszerzyć =poszerzyć
przewidywanie 1 prediction, forecast <przewidywać
jeż 272 hedgehog
zaklęcie 21 spell <zakląć
odważyć 88 (się) to dare <ważyć =odważać
peron 5 platform (at a station)
zobowiązywać 299 to oblige, to commit; (się) to undertake <zobowiązać =zobowiązać
zaświadczyć 78 to testify, certify <świadczyć =zaświadczać
szal 108 shawl, scarf
pojednanie 1 reconciliation <pojednać
rozwalać 13 to wreck, to smash, to knock down <rozwalić =rozwalić
skopiować 8 to copy <kopiować =kopiować
czworo 640 four (children, or a mixed group)
objawiać 13 to reveal; (się) to appear, show itself <objawić =objawić
nazizm 5 Nazism
krwawienie 1 bleeding <krwawić
odzyskiwać 84 to recover, to regain, to get back <odzyskać =odzyskać
prestiż 79 prestige
zakwaterować 8 to accommodate, put up <kwatera
pędzić 90 to rush, to drive (cattle) =popędzić
obsadzić 36 to fill (a post), to cast; to plant <sadzić =obsadzać
wysiąść 236 to get off, to get out (of a bus, a car) <siąść =wysiadać
zużywać 3 to use up, to consume; to wear out <zużyć =zużyć
sznurek 47 string, cord <sznur
wyrywać 3 to pull out, to tear out, to snatch <wyrwać =wyrwać
doradzić 142 to advise <radzić =doradzać
marynarz 39 sailor
oświadczać 115 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć
pedagogika 20 pedagogy
przetestować 8 to test <testować =testować
przywiązanie 1 attachment <przywiązać
udusić 96 to strangle; (się) to suffocate <dusić =dusić
wiadomy 0 known, certain <wiedzieć
wygnanie 1 exile, banishment <wygnać
nierówny 4 uneven, unequal <równy
uwarunkować 8 to condition, make dependent <warunek
uszanować 8 to respect; to look after (things) <szanować =szanować
uproszczenie 1 simplification <uprościć
względny 4 relative <wzgląd
dokumentować 10 to document <dokument =udokumentować
zjawić 83 (się) to turn up, to appear <jawić =zjawiać
dech 664 breath
ciec 676 to flow, to leak
pion 5 vertical; department
pęknięcie 21 crack <pęknąć
krzyknąć 243 to shout, to cry out <krzyczeć =krzyczeć
naładować 8 to load; to charge (a battery) <ładować =ładować
zapalać 3 to light, to switch on; to have a smoke <zapalić =zapalić
równouprawnienie 1 equal rights <uprawnienie
przyspieszenie 1 acceleration <przyspieszyć
zaświadczenie 1 certificate <zaświadczyć
zacytować 8 to quote, to cite <cytować =cytować
uzasadniać 3 to justify, to give reasons for <uzasadnić =uzasadnić
zwiedzić 36 to visit, to tour =zwiedzać
powiększenie 1 enlargement <powiększyć
pycha 192 pride, conceit; (food) yum!
olewać 37 to ignore, to not bother with (slang) <olać =olać
wrona 7 crow
zasypiać 45 to fall asleep <zasnąć =zasnąć
samobójca 42 suicide (the person) <zabójca
sprostować 8 to correct, put right <prosty
ściskać 3 to squeeze, to hug <ścisnąć =ścisnąć
przejawić 83 to display, to manifest <jawić =przejawiać
instalować 54 to install =zainstalować
zmotywować 8 to motivate; to justify <motywować =motywować
zakwaterowanie 1 accommodation <zakwaterować
maksimum 53 maximum
osiemnaście 128 eighteen
rozmieszczenie 1 distribution, layout <rozmieścić
odznaczać 3 to decorate; (się) to stand out <odznaczyć =odznaczyć
ewidentny 0 evident, obvious
sfinansować 8 to finance, to fund <finansować =finansować
zabiegać 13 to strive (for: o) <biegać
wygłaszać 3 to deliver (a speech), to give (a talk) <wygłosić =wygłosić
przeanalizować 8 to analyse <analizować =analizować
schorzenie 1 ailment, condition <chory
marchew 279 carrot, carrots
ocalać 45 to save, rescue <ocalić =ocalić
pogratulować 98 to congratulate <gratulować =gratulować
rozstrzygnięcie 21 decision, outcome <rozstrzygnąć
spacerować 28 to stroll, go for a walk <spacer
mentalny 0 mental
obrzydzić 36 to put (someone) off =obrzydzać
przybliżać 3 to bring closer; to explain, to outline <przybliżyć =przybliżyć
żar 24 glow, heat, embers
wyżywienie 1 board, food <wyżywić
zamiłowanie 1 passion, fondness
opatrzyć 14 to dress (a wound) <patrzeć =opatrywać
osłabiać 3 to weaken <osłabić =osłabić
krawat 209 tie, necktie
odradzać 3 (się) to be reborn, to revive <odrodzić =odrodzić
przesłuchiwać 84 to question, to interrogate; to listen to <przesłuchać =przesłuchać
wydajny 4 efficient, productive <wydać
zabudowanie 1 building, farm building <zabudować
zakręcić 40 to turn, to spin; to turn off (a tap) <kręcić =kręcić
znieczulić 35 to anaesthetise, numb <czuły =znieczulać
wyczerpywać 103 to exhaust, to use up <wyczerpać =wyczerpać
wysiadać 13 to get off, get out (of a bus, a car) <siadać =wysiąść
nieobecny 0 absent <obecny
podkreślenie 1 underlining; emphasis <podkreślić
bocian 86 stork
dyskryminować 177 to discriminate against
rozprzestrzenić 72 to spread <przestrzeń =rozprzestrzeniać
pomodlić 698 (się) to pray <modlić =modlić
fałsz 61 falsehood
rozstrzygać 3 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
nakręcać 37 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić
winogrono 16 grape <wino
plastyka 20 visual arts
izolować 10 to isolate; to insulate
obrzydzenie 1 disgust <obrzydzić
znienawidzić 334 to hate <nienawidzić =nienawidzić
nagradzać 3 to reward, give a prize to <nagrodzić =nagrodzić
wytrzymywać 103 to stand, to endure; to last, to hold out <wytrzymać =wytrzymać
znieczulenie 1 anaesthetic <znieczulić
rozkazać 674 to order <kazać =rozkazywać
wzniesienie 1 hill, rise <wznieść
gruszka 6 pear <grusza
ocet 453 vinegar
podtrzymać 18 to hold up, to support; to keep up <trzymać =podtrzymywać
sześćdziesiąt 164 sixty
przebyć 139 to cover (a distance), to go through =przebywać
powtórzenie 1 repetition <powtórzyć
przedłużać 3 to extend, to prolong, to lengthen <przedłużyć =przedłużyć
oszaleć 706 to go wild, to rage; to be mad (about: za) <szaleć =szaleć
aktualizować 10 to update <aktualny =zaktualizować
obciążać 3 to load, burden; to charge <obciążyć =obciążyć
porzucać 3 to abandon, to give up, to dump <porzucić =porzucić
dwunasty 64 twelfth <dwanaście
dziewięćdziesiąty 58 ninetieth <dziewięćdziesiąt
przeziębienie 1 cold (the illness) <przeziębić
czternaście 128 fourteen
rebelia 2 rebellion
siedemnaście 128 seventeen
przeznaczać 37 to allocate, to set aside (for: na) <przeznaczyć =przeznaczyć
wieprzowina 7 pork <wieprzowy
trzynasty 64 thirteenth <trzynaście
rozpraszać 3 to scatter, to disperse; to distract <rozproszyć =rozproszyć
dosłowny 4 literal <słowo
pociąć 322 to cut up <ciąć =ciąć
zwalczyć 14 to overcome, to beat <walczyć =zwalczać
śliwka 6 plum <śliwa
przeszukiwać 84 to search (a place) <przeszukać =przeszukać
stłumić 27 to suppress, to stifle, to muffle <tłumić =tłumić
płat 209 slice, flake, lobe
krążenie 1 circulation <krążyć
zaczerpnąć 121 to draw, to scoop; to take (a breath) <czerpać =czerpać
wsadzać 45 to put in, to stick in; to put in prison <wsadzić =wsadzić
stanowczy 29 firm, decisive
przemienić 72 to transform <zmienić =przemieniać
groza 189 horror, dread
sprostowanie 1 correction (in print) <sprostować
porazić 93 to paralyse, to shock (electricity) =porażać
odkupienie 1 redemption <odkupić
powikłanie 1 complication
zasłonić 218 to cover, to block (a view) =zasłaniać
wyciec 332 to leak out <ciec =wyciekać
łabędź 214 swan
ochrzcić 319 to baptise <chrzcić =chrzcić
zaopiekować 65 (się) to look after, to take care of <opiekować =opiekować
uzależniać 13 to make dependent; (się) to get addicted <uzależnić =uzależnić
doradzać 13 to advise <doradzić =doradzić
upokorzenie 1 humiliation <upokorzyć
setny 0 hundredth <sto
pozbywać 45 (się) to get rid of <pozbyć =pozbyć
nagłośnienie 1 sound system; publicity <nagłośnić
potoczyć 88 (się) to roll; to go (of events) <toczyć =toczyć
wyemigrować 98 to emigrate <emigrować =emigrować
psychiatria 2 psychiatry
wyczerpanie 1 exhaustion <wyczerpać
zaszczepić 27 to vaccinate; to graft (a plant) <szczepić =szczepić
zakonnik 17 monk <zakon
ogolić 694 to shave <golić =golić
eksplodować 135 to explode
sporządzać 3 to draw up, to prepare, to make <sporządzić =sporządzić
paragon 5 receipt (from a till)
szalik 26 scarf <szal
czarownik 17 wizard, sorcerer <czar
strych 81 attic, loft
podległy 75 subordinate <podlegać
odchylić 35 to tilt back; (się) to deviate =odchylać
jednoczyć 67 to unite, to unify =zjednoczyć
skusić 695 to tempt <kusić =kusić
odpuszczać 45 to let go, to give up; to forgive (sins) <odpuścić =odpuścić
zaliczenie 1 pass, credit (at university) <zaliczyć
udogodnienie 1 amenity, convenience <dogodny
dogadywać 333 (się) to get on (with: z) <dogadać =dogadać
ufundować 8 to fund; to treat (someone to) <fundować =fundować
zwyciężać 13 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
wstrzymywać 32 to hold back, to suspend, to stop <wstrzymać =wstrzymać
pobyć 225 to be, to stay (for a while) <być
zrzeszenie 1 association
ustanawiać 3 to establish; to set (a record) <ustanowić =ustanowić
urojenie 1 delusion
Słowak 17 a Slovak
sześćdziesiąty 58 sixtieth <sześćdziesiąt
wołowina 7 beef <wołowy
wypromować 8 to promote <promować =promować
zadowalać 13 to satisfy, to please <zadowolić =zadowolić
zrównać 18 to level, to equate; (się) to draw level (with: z) <równać =równać
magnes 5 magnet
zafascynować 8 to fascinate; (się) to be fascinated <fascynować =fascynować
zahamować 8 to brake; to hold back, to inhibit <hamować =hamować
rosół 172 clear chicken soup
trzysta 328 three hundred
modyfikować 10 to modify =zmodyfikować
wybaczenie 1 forgiveness <wybaczyć
poćwiczyć 88 to practise, to exercise, to train <ćwiczyć =ćwiczyć
przyzwyczajać 118 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić
uformować 8 to form, to shape <formować =formować
perfekcja 2 perfection
przetworzyć 159 to process, to convert <tworzyć =przetwarzać
spóźniać 13 (się) to be late (for: na) <spóźnić =spóźnić
rozróżnienie 1 distinction <rozróżnić
przedyskutować 8 to discuss, to debate <dyskutować =dyskutować
edukować 10 to educate
obsłużyć 14 to serve (customers) <służyć =obsługiwać
profesja 2 profession
dogodny 4 convenient, suitable
kroczyć 67 to stride <krok
wdzięk 15 charm, grace
komplikować 106 to complicate =skomplikować
sofa 7 sofa, couch
demonstrować 10 to demonstrate =zademonstrować
jedenasty 64 eleventh <jedenaście
genetyka 20 genetics <gen
weryfikować 10 to verify =zweryfikować
łaźnia 33 public baths
widły 679 pitchfork
leń 656 lazy person
transmitować 10 to broadcast, to transmit
ciężarowy 0 for freight <ciężar
objaśnić 43 to explain, clarify <jasny =objaśniać
wiśnia 33 (sour) cherry, cherry tree
zaległy 75 overdue
klasyfikować 10 to classify =sklasyfikować
gromada 31 group, bunch
pozbawiać 3 to deprive (of something) <pozbawić =pozbawić
konstruować 54 to construct =skonstruować
zaopatrywać 32 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć
wyrównywać 32 to level, to even out; to equalise <wyrównać =wyrównać
wyzwalać 3 to liberate, to free, to release <wyzwolić =wyzwolić
skomponować 8 to compose <komponować =komponować
polepszenie 1 improvement <polepszyć
pożyczać 3 to lend; to borrow (from: od) <pożyczyć =pożyczyć
zawstydzić 36 to put to shame; (się) to feel ashamed <wstydzić =wstydzić
wyjmować 54 to take out, to remove <wyjąć =wyjąć
zbrojenie 1 arming; (plural) armaments <zbroić
nawrócenie 1 conversion (religious) <nawrócić
uwarunkowanie 1 condition, conditioning <uwarunkować
kołdra 278 duvet, quilt
wcielać 3 to incorporate; (się) to play (a role) <wcielić =wcielić
odchylenie 1 deviation <odchylić
skracać 3 to shorten, to cut short <skrócić =skrócić
starczać 66 to be enough, to last <starczyć =starczyć
przemieścić 63 to move, to shift <miejsce =przemieszczać
ogrzać 160 to warm, to heat <grzać =ogrzewać
nabywać 3 to acquire, purchase (formal) <nabyć =nabyć
dwukrotny 0 double, twofold
chłód 52 chill, coolness
tarcie 21 friction <trzeć
pożałować 65 to regret, to be sorry (for) <żałować =żałować
sałata 19 lettuce
solidarny 4 loyal to each other, showing solidarity
krawiec 124 tailor
zeznawać 303 to testify, to state <zeznać =zeznać
zaspokajać 3 to satisfy, to meet (a need) <zaspokoić =zaspokoić
przeszukanie 1 search <przeszukać
umiarkowanie 1 moderation <umiarkować
redukować 10 to reduce =zredukować
unieważnienie 1 annulment <unieważnić
spierać 45 (się) to argue
pielęgnować 10 to nurse, to tend
nafta 19 paraffin, kerosene
wyłączny 0 exclusive <wyłączyć
wręczać 3 to hand over, to present <wręczyć =wręczyć
wymieszać 18 to mix, to stir <mieszać =mieszać
siąść 236 to sit down =siadać
ulokować 8 to place, to invest <lokować =lokować
komponować 10 to compose =skomponować
ateizm 5 atheism
zażalenie 1 complaint <żal
rozkazywać 103 to order <rozkazać =rozkazać
sierp 74 sickle
upośledzenie 1 disability, impairment
porozumiewać 45 (się) to communicate (with: z) <porozumieć =porozumieć
upokarzać 3 to humiliate <upokorzyć =upokorzyć
wyspecjalizować 8 (się) to specialise (in: w) <specjalizować =specjalizować
objaśnienie 1 explanation <objaśnić
zbytni 82 excessive <zbyt
napadać 3 to attack, assault <napaść =napaść
wyrównanie 1 levelling; equaliser <wyrównać
zwlekać 45 to put off, to delay (with: z) <wlec
otruć 125 to poison <truć =truć
wieprz 272 hog
osłaniać 3 to shield <osłonić =osłonić
wywalać 45 to chuck out; to sack; (się) to fall over <wywalić =wywalić
rozerwać 95 to tear apart; (się) to have some fun <rwać =rozrywać
czarować 28 to cast spells, to charm <czar =oczarować
wypalać 37 to burn out; to smoke; to fire (a gun) <wypalić =wypalić
błękit 9 sky blue
odwieźć 228 to drive (someone) home or back <wieźć =odwozić
załamywać 103 to break; (się) to break down, to collapse <załamać =załamać
zjawiać 97 (się) to turn up, to appear <zjawić =zjawić
odsuwać 37 to move away, to push aside <odsunąć =odsunąć
zaktualizować 8 to update <aktualizować =aktualizować
zinterpretować 8 to interpret <interpretować =interpretować
siedemdziesiąty 58 seventieth <siedemdziesiąt
pięćset 329 five hundred
anonim 5 anonymous letter
zapamiętywać 144 to remember, to memorise <zapamiętać =zapamiętać
wykreować 8 to create, shape <kreować =kreować
zaprogramować 8 to program <programować =programować
nakarmić 27 to feed; to breastfeed <karmić =karmić
aplikować 10 to apply (for: o)
przelewać 3 to pour (across); to transfer (money) <przelać =przelać
wstępować 28 to join, to enter; to drop in <wstąpić =wstąpić
zawieszać 3 to hang up; to suspend <zawiesić =zawiesić
rzeźnik 17 butcher <rzeź
zwątpić 83 to doubt, to have doubts (about: w) <wątpić =wątpić
przebudować 8 to rebuild, to convert <budować =przebudowywać
wyprać 701 to wash (clothes) <prać =prać
grzebień 91 comb
siedemdziesiąt 164 seventy
sygnalizować 10 to signal <sygnał =zasygnalizować
wyhodować 8 to breed, to grow <hodować =hodować
braknąć 685 to be lacking, to run out =zabraknąć
tajemny 4 secret, arcane
osiemdziesiąt 164 eighty
eksploatować 10 to exploit, to run (machines)
uprzedzać 115 to warn (in advance); to forestall <uprzedzić =uprzedzić
potrzymać 73 to hold (for a while) <trzymać =trzymać
fundować 54 to fund; to treat (someone to) =ufundować
odsłaniać 3 to uncover, to reveal, to unveil <odsłonić =odsłonić
świerk 188 spruce
przyłączać 37 to attach, to connect; (się) to join in <przyłączyć =przyłączyć
wór 680 sack
zakwestionować 8 to question, challenge <kwestionować =kwestionować
zbombardować 8 to bomb, to bombard <bombardować =bombardować
przywozić 230 to bring (by car, train, plane) <przywieźć =przywieźć
odnawiać 3 to renew, to renovate <odnowić =odnowić
wielbić 677 to adore, to worship
zatwierdzać 3 to approve, to confirm <zatwierdzić =zatwierdzić
Ruś 247 Rus (the old East Slavic lands)
lotnik 17 airman <lot
doznawać 693 to experience, to suffer (an injury) <doznać =doznać
przystępować 28 to set about, to begin; to join <przystąpić =przystąpić
krzyżować 10 to cross <skrzyżować =skrzyżować
teka 20 briefcase, portfolio
zaimponować 65 to impress <imponować =imponować
wołowy 0 beef (made of) <wół
oczarować 8 to enchant, to charm <czarować =czarować
odnotowywać 699 to note, to record <odnotować =odnotować
manifestować 28 to demonstrate, to show =zamanifestować
obalać 3 to overthrow, topple; to refute <obalić =obalić
spocząć 705 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
tulipan 312 tulip
piętnasty 64 fifteenth <piętnaście
ścinać 3 to cut down, to cut off; to behead <ściąć =ściąć
rwać 665 to tear, to pluck =porwać
wygenerować 8 to generate, to produce <generować =generować
osiemdziesiąty 58 eightieth <osiemdziesiąt
zaapelować 98 to appeal (to: do, for: o) <apelować =apelować
podążyć 78 to follow, to head (for) <dążyć =podążać
zabawiać 13 to entertain <zabawić =zabawić
wskakiwać 720 to jump in, hop on <wskoczyć =wskoczyć
nawracać 13 to convert; (się) to be converted <nawrócić =nawrócić
Helsinki 403 Helsinki
sygnalizacja 2 signalling, signals; traffic lights <sygnalizować
odetchnąć 136 to take a breath; to breathe a sigh of relief <dech =oddychać
archeologia 2 archaeology
zasilić 35 to power, to supply, to feed <siła =zasilać
łudzić 162 to delude; (się) to have illusions
zaprotestować 98 to protest <protestować =protestować
odmieniać 722 to transform; to inflect <odmienić =odmienić
nastawiać 37 to set, adjust; to put on (to cook) <nastawić =nastawić
zaskarżyć 14 to challenge (a ruling), to appeal against <skarżyć =skarżyć
powierzać 3 to entrust <powierzyć =powierzyć
blondyn 69 blond man
tysięczny 0 thousandth <tysiąc
zmodernizować 8 to modernise <modernizować =modernizować
bezsens 5 nonsense, pointlessness <sens
sklasyfikować 8 to classify <klasyfikować =klasyfikować
pokłócić 697 (się) to quarrel, argue <kłócić =kłócić
wylosować 8 to draw (lots), pick at random <losować =losować
zmanipulować 8 to manipulate <manipulować =manipulować
skłamać 696 to lie, tell lies <kłamać =kłamać
podpalać 37 to set fire to, to set alight <podpalić =podpalić
integrować 10 to integrate =zintegrować
tożsamy 0 identical <sam
zaniedbywać 144 to neglect <zaniedbać =zaniedbać
wykańczać 3 to finish off; to wear out <wykończyć =wykończyć
narciarz 39 skier <narta
udekorować 8 to decorate <dekorować =dekorować
nieruchomy 0 motionless <ruch
popytać 143 to ask around <pytać
powiadamiać 3 to notify, to inform <powiadomić =powiadomić
konsultować 10 to consult =skonsultować
rekrutować 10 to recruit =zrekrutować
zlecać 3 to commission, to assign, to order (work) <zlecić =zlecić
siedemset 633 seven hundred
dekorować 10 to decorate =udekorować
prawosławie 57 Orthodoxy (Eastern Church) <sława
przechować 18 to store, to keep <chować =przechowywać
porażać 13 to paralyse, to shock (electricity) <porazić =porazić
podwórze 104 yard, courtyard <dwór
zademonstrować 8 to demonstrate <demonstrować =demonstrować
przycisnąć 182 to press (down, against) <cisnąć =przyciskać
przydzielać 37 to assign, to allocate <przydzielić =przydzielić
opóźniać 3 to delay, to hold up <opóźnić =opóźnić
tkać 242 to weave =utkać
zarażać 13 to infect; (się) to catch (an illness) <zarazić =zarazić
podwyższać 3 to raise, to increase <podwyższyć =podwyższyć
osłonić 218 to shield =osłaniać
uprawniać 126 to entitle, to authorise <uprawnić =uprawnić
mundurek 47 school uniform <mundur
dziewięćdziesiąt 164 ninety
wykreślić 35 to cross out; to plot <kreślić =wykreślać
skonsultować 8 to consult <konsultować =konsultować
formułować 54 to formulate, to word =sformułować
toast 92 toast (to somebody’s health)
rekomendować 10 to recommend =zarekomendować
lokować 10 to place, to invest =ulokować
pobłogosławić 27 to bless <błogosławić =błogosławić
odbudowywać 32 to rebuild, to restore <odbudować =odbudować
wywnioskować 119 to conclude, to infer <wnioskować =wnioskować
pleść 668 to weave, to braid; to babble =zapleść
nalać 160 to pour <lać =lać
czterysta 328 four hundred
rozczarowywać 292 to disappoint; (się) to be disappointed <rozczarować =rozczarować
wynegocjować 8 to negotiate <negocjować =negocjować
uszkadzać 3 to damage, to injure <uszkodzić =uszkodzić
wliczyć 14 to include, to count in <liczyć =wliczać
upraszczać 13 to simplify <uprościć =uprościć
ocieplać 235 to warm; to insulate <ocieplić =ocieplić
administrować 10 to administer, to manage
tknąć 321 to touch (at all)
dziewiętnaście 629 nineteen
ścierać 3 to wipe off, to rub out; to grate <zetrzeć =zetrzeć
podłączać 37 to connect, to plug in <podłączyć =podłączyć
dopasowywać 32 to fit, to match, to adjust <dopasować =dopasować
szesnasty 64 sixteenth <szesnaście
widzialny 0 visible <widzieć
polepszać 13 to improve <polepszyć =polepszyć
czternasty 64 fourteenth <czternaście
porządkować 10 to tidy, to put in order <porządek =uporządkować
różnicować 10 to differentiate, to diversify =zróżnicować
przemieniać 13 to transform <przemienić =przemienić
uchwalać 37 to pass, to adopt (a law) <uchwalić =uchwalić
upewniać 45 to assure; (się) to make sure <upewnić =upewnić
odrywać 3 to tear off, to tear away <oderwać =oderwać
pozazdrościć 325 to envy, to be jealous of <zazdrościć =zazdrościć
konserwatyzm 5 conservatism
tulić 672 to cuddle =przytulić
oprawić 27 to frame, to bind =oprawiać
fiolet 9 purple, violet
wojować 28 to wage war <wojna
oświetlać 3 to light, to light up, to illuminate <oświetlić =oświetlić
rozśmieszyć 88 to amuse, to make (someone) laugh <śmieszyć =śmieszyć
rozrywać 3 to tear apart <rwać =rozerwać
osiemnasty 64 eighteenth <osiemnaście
pięćdziesiąty 58 fiftieth <pięćdziesiąt
zbyć 139 to brush off; to sell off =zbywać
zaśmiać 336 (się) to laugh, to give a laugh <śmiać =śmiać
asystować 28 to assist
pozywać 37 to sue, to take to court <pozwać =pozwać
skonfrontować 8 to confront, to compare <konfrontować =konfrontować
zrekonstruować 8 to reconstruct <rekonstruować =rekonstruować
wynagradzać 3 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić
zatroszczyć 88 (się) to care (for: o), to look after <troszczyć =troszczyć
zaburzać 13 to disturb, upset <zaburzyć =zaburzyć
uważny 4 attentive, careful <uwaga
nagłaśniać 3 to publicise; to amplify <nagłośnić =nagłośnić
rozbudowywać 32 to extend, to expand, to develop <rozbudować =rozbudować
zatruwać 3 to poison, to contaminate <zatruć =zatruć
redagować 10 to edit =zredagować
wypożyczać 37 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć
poskutkować 98 to work, to have an effect <skutkować =skutkować
upolować 8 to hunt (for: na) <polować =polować
ścisnąć 182 to squeeze <cisnąć =ściskać
sumować 10 to add up <suma =zsumować
wytatuować 119 to tattoo <tatuować =tatuować
nakreślić 35 to sketch, to outline <kreślić =kreślić
równoczesny 138 simultaneous <czas
machnąć 136 to wave <machać =machać
osadzać 3 to set, to fix in place; to put in prison <osadzić =osadzić
wyciekać 126 to leak out <wyciec =wyciec
zawiadamiać 13 to inform, to notify <zawiadomić =zawiadomić
przedsiębiorczy 29 enterprising
ulotny 4 fleeting
syty 114 full, not hungry any more
rodzony 137 one’s own (brother, mother: by birth) <rodzić
wznawiać 37 to resume, to renew <wznowić =wznowić
obsadzać 3 to fill (a post), to cast; to plant <obsadzić =obsadzić
zirytować 119 to irritate; (się) to get annoyed <irytować =irytować
posmakować 65 to taste; to be to one’s liking <smakować =smakować
objaśniać 3 to explain, clarify <objaśnić =objaśnić
rezerwować 54 to book, to reserve =zarezerwować
siedemnasty 64 seventeenth <siedemnaście
wieprzowy 0 pork (made of) <wieprz
ubezpieczać 3 to insure <ubezpieczyć =ubezpieczyć
uszyć 125 to sew <szyć =szyć
konsumować 54 to consume =skonsumować
emigrować 135 to emigrate =wyemigrować
osiemset 634 eight hundred
zakwitnąć 330 to come into bloom <kwitnąć =kwitnąć
zombi 606 zombie
wysilać 97 (się) to make an effort <wysilić =wysilić
pospieszyć 88 (się) to hurry <spieszyć =spieszyć
zawahać 73 (się) to hesitate <wahać =wahać
stąpać 13 to tread, to step
trudnić 686 (się) to do for a living <trud
zestawiać 37 to put together; to compare <zestawić =zestawić
zilustrować 8 to illustrate <ilustrować =ilustrować
dziewiętnasty 64 nineteenth <dziewiętnaście
ponawiać 37 to renew, to repeat <ponowić =ponowić
oszczędny 4 thrifty, economical
dotować 165 to subsidise
skontrolować 8 to check, to control <kontrolować =kontrolować
zażartować 98 to joke, to be kidding <żartować =żartować
wysłuchiwać 712 to listen to, to hear out <wysłuchać =wysłuchać
sznurówka 6 shoelace <sznurować
wszczynać 3 to start, to open (an inquiry) <wszcząć =wszcząć
wymierzać 3 to measure out; to aim <wymierzyć =wymierzyć
przełamywać 103 to break, to overcome, to break through <przełamać =przełamać
sześćset 329 six hundred
migrować 28 to migrate
śmigło 316 propeller
herbatnik 404 plain biscuit (eaten with tea) <herbata
przystosowywać 32 to adapt, to adjust (to: do) <przystosować =przystosować
powędrować 98 to wander, to hike <wędrować =wędrować
równoważyć 59 to balance, to offset =zrównoważyć
zanieczyszczać 3 to pollute, to contaminate <zanieczyścić =zanieczyścić
wyposażać 37 to equip, to fit out (with: w) <wyposażyć =wyposażyć
wlec 689 to drag
ostatek 47 remnant, the last of
niewątpliwy 34 undoubted <wątpliwy
zniżać 45 to lower <zniżyć =zniżyć
okrążać 13 to circle, go round <okrążyć =okrążyć
wystygnąć 330 to cool down, go cold <stygnąć =stygnąć
delegować 54 to delegate =oddelegować
firanka 6 net curtain <firana
zeżreć 719 to scoff, to gobble up <żreć =żreć
igrać 45 to toy (with), to trifle <gra
obrzydzać 66 to put (someone) off <obrzydzić =obrzydzić
przebaczać 13 to forgive <przebaczyć =przebaczyć
spowiadać 45 to hear confession; (się) to confess =wyspowiadać
przyśnić 335 (się) to appear in a dream <śnić =śnić
gnać 650 to race, rush; to drive (cattle)
śliwa 7 plum tree
modernizować 658 to modernise =zmodernizować
obiec 234 to run round <biec =obiegać
opanowywać 153 to bring under control; to master (a skill) <opanować =opanować
adaptować 10 to adapt, to convert
stygnąć 281 to cool down, go cold =wystygnąć
dystrybuować 177 to distribute
napinać 3 to tighten, tense <napiąć =napiąć
ubiec 234 to beat (someone) to it; (time) to go by =ubiegać
kląć 655 to swear, to curse =zakląć
wysilić 683 (się) to make an effort <siła =wysilać
zapoznawać 715 to acquaint; (się) to get to know <zapoznać =zapoznać
korespondować 28 to correspond
oddelegować 8 to delegate, to second <delegować =delegować
wściekać 118 (się) to get furious <wściec =wściec
zredagować 8 to edit <redagować =redagować
zadłużać 45 to put into debt; (się) to get into debt <zadłużyć =zadłużyć
sunąć 308 to glide, to slide
przynależny 0 belonging, due <należeć
czołgać 13 (się) to crawl
zderzać 13 (się) to collide, to crash (with: z) <zderzyć =zderzyć
sytuować 10 to situate, to locate =usytuować
obwinić 72 to blame, to accuse (of: o) <wina =obwiniać
wydarzać 66 (się) to happen, to occur <wydarzyć =wydarzyć
lokalizować 10 to locate, to pinpoint =zlokalizować
odchylać 3 to tilt back; (się) to deviate <odchylić =odchylić
zaszokować 119 to shock <szokować =szokować
podporządkowywać 153 to subordinate; (się) to submit, to comply <podporządkować =podporządkować
Galia 2 Gaul
dziewięćset 635 nine hundred
powiać 336 to blow (of the wind) <wiać =wiać
wystrzeliwać 711 to fire, to shoot; to launch <wystrzelić =wystrzelić
chrzcić 651 to baptise =ochrzcić
zaświecić 718 to switch on (a light); to light up <świecić =świecić
niknąć 688 to fade, to disappear =zniknąć
przeczuwać 97 to sense, have a hunch <przeczuć =przeczuć
znieczulać 126 to anaesthetise, numb <znieczulić =znieczulić
scharakteryzować 8 to characterise; (się) to be characterised by <charakteryzować =charakteryzować
wyspowiadać 73 to hear confession; (się) to confess <spowiadać =spowiadać
zbywać 235 to brush off; to sell off <zbyć =zbyć
zatęsknić 335 to start to miss (someone) <tęsknić =tęsknić
zatrząść 707 to shake <trząść =trząść
pogardzać 37 to scorn <pogardzić =pogardzić
przeważyć 88 to tip the balance, to prevail <ważyć =przeważać
zakomunikować 8 to announce, to communicate <komunikować =komunikować
spostrzegać 37 to notice, spot <spostrzec =spostrzec
włamywać 153 (się) to break in, to hack into <włamać =włamać
zastrzegać 97 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec
tytułować 54 to title, to give a title to =zatytułować
buchać 105 to burst out, to belch <buchnąć =buchnąć
zsumować 8 to add up <sumować =sumować
pogardzić 142 to scorn <gardzić =pogardzać
wytrenować 8 to train, to practise; to coach <trenować =trenować
umiejętny 4 skilful <umieć
rezydować 28 to reside
przyciskać 37 to press (down, against) <przycisnąć =przycisnąć
kareta 19 carriage, coach
podstawiać 37 to put under; to substitute <podstawić =podstawić
zdążać 115 to head (for); to make it in time <zdążyć =zdążyć
nakleić 307 to stick on =naklejać
grusza 30 pear tree
ponowić 140 to renew, to repeat <nowy =ponawiać
pojemny 4 capacious, roomy
sprzeczać 66 (się) to bicker
humanistyka 20 the humanities
ciskać 45 to hurl
skonsumować 8 to consume <konsumować =konsumować
chwiać 642 to shake, sway; (się) to wobble
przebudowywać 144 to rebuild, to convert <przebudować =przebudować
streszczać 45 to summarise <streścić =streścić
zasygnalizować 8 to signal <sygnalizować =sygnalizować
kreślić 263 to draw, to sketch =nakreślić
poganiać 118 to chase off; to hurry (someone) along <pogonić =pogonić
opatrywać 144 to dress (a wound) <opatrzyć =opatrzyć
unieważniać 45 to annul, cancel <unieważnić =unieważnić
rozpropagować 8 to promote, to spread, to popularise <propagować =propagować
ugościć 63 to entertain (guests) <gościć =gościć
wywieść 713 to derive; (się) to come (from: z) <wywodzić =wywodzić
konfrontować 54 to confront, to compare =skonfrontować
wypracowywać 144 to work out, to develop <wypracować =wypracować
zniżyć 78 to lower <niski =zniżać
rekonstruować 54 to reconstruct =zrekonstruować
biegaczka 6 runner (woman) <biegacz
naklejać 242 to stick on <nakleić =nakleić
podziewać 66 (się) to get to, to be (where?) <podziać =podziać
poślubiać 97 to marry, to wed <poślubić =poślubić
rozmieszczać 37 to place, distribute <rozmieścić =rozmieścić
utkać 18 to weave <tkać =tkać
zbawiać 118 to save, to redeem <zbawić =zbawić
zarekomendować 8 to recommend <rekomendować =rekomendować
wyegzekwować 65 to enforce <egzekwować =egzekwować
zrehabilitować 8 to rehabilitate <rehabilitować =rehabilitować
zawalać 118 to mess up, to fail; (się) to collapse <zawalić =zawalić
przypilnować 65 to guard, to watch over, to look after <pilnować =pilnować
komercja 2 commercialism
poinstruować 119 to instruct <instruować =instruować
zaprzestawać 716 to stop, to cease <zaprzestać =zaprzestać
żałość 11 sorrow, grief
napędzić 142 to drive; to give (someone a fright) <pędzić =napędzać
nająć 117 to hire =najmować
odwozić 721 to drive (someone) home or back <odwieźć =odwieźć
wynajdować 204 to invent; to find <wynaleźć =wynaleźć
przedzielić 35 to divide, to separate <dzielić =przedzielać
uzbrajać 37 to arm; to equip <uzbroić =uzbroić
przyszykować 119 to prepare, to get ready <szykować =szykować
wyganiać 45 to banish, drive out <wygnać =wygnać
garnąć 666 (się) to cling (to), to be drawn (to)
grodzić 667 to fence =ogrodzić
zaświadczać 105 to testify, certify <zaświadczyć =zaświadczyć
przestrzec 331 to warn (against: przed) =przestrzegać
obiegać 105 to run round, to circulate <biegać =obiec
feminista 55 feminist (a man)
zatweetować 98 to tweet <tweetować =tweetować
sondować 106 to probe, to sound out =wysondować
tatuować 165 to tattoo =wytatuować
prędki 120 quick
widny 4 bright, well lit
instruować 165 to instruct =poinstruować
wzgardzić 334 to despise <gardzić =gardzić
wykreślać 37 to cross out; to plot <wykreślić =wykreślić
zoperować 8 to operate (on) <operować =operować
transformować 248 to transform
odżywić 27 to nourish <żywić =odżywiać
oświecać 118 to enlighten; to light up <oświecić =oświecić
firana 7 curtain (long)
skombinować 98 to wangle, to get hold of <kombinować =kombinować
urażać 66 to offend, to hurt <urazić =urazić
zapoczątkowywać 714 to start, to initiate <zapoczątkować =zapoczątkować
zamachnąć 243 (się) to swing (at) <machać
zrekrutować 8 to recruit <rekrutować =rekrutować
popędzić 724 to rush off; to hurry (someone) <pędzić =pędzić
nastrajać 66 to tune; to put in a mood <nastroić =nastroić
ściekać 105 to drip, to run down <ciec =ściec
oprawiać 242 to frame, to bind <oprawić =oprawić
zamanifestować 65 to demonstrate, to show <manifestować =manifestować
przyrastać 66 to grow onto, to stick <przyrosnąć =przyrosnąć
zakażać 45 to infect, to contaminate <zakazić =zakazić
czepić 241 (się) to latch on to, to cling (to) =czepiać
posiać 704 to sow, to spread <siać =siać
posilić 669 (się) to have a bite, to refresh oneself <siła =posilać
sznurować 165 to lace up <sznur =zasznurować
najmować 202 to hire <nająć =nająć
buchnąć 243 to burst out, to belch =buchać
rehabilitować 673 to rehabilitate =zrehabilitować
dokańczać 97 to finish, to complete <dokończyć =dokończyć
pełnosprawny 0 able-bodied <sprawny
odważać 66 (się) to dare <odważyć =odważyć
dozwalać 66 to allow, to permit <dozwolić =dozwolić
plunąć 700 to spit <pluć =pluć
dostawiać 97 to add (a chair next to others) <dostawić =dostawić
zabudowywać 144 to build on, to develop; to build in <zabudować =zabudować
zapleść 723 to braid, to weave <pleść =pleść
posilać 66 (się) to have a bite, to refresh oneself <posilić =posilić
zasznurować 119 to lace up <sznurować =sznurować
opodatkowywać 333 to tax, to impose a tax on <opodatkować =opodatkować
imigrować 202 to immigrate
wysondować 98 to probe, to sound out <sondować =sondować
przestąpić 241 to step over <stąpać =przestępować
oddziałać 143 to affect, to have an effect (on: na) <oddziaływać =oddziaływać
przegapiać 66 to miss, to overlook <przegapić =przegapić
przyrosnąć 670 to grow onto, to stick <rosnąć =przyrastać
przedzielać 66 to divide, to separate <przedzielić =przedzielić
ogradzać 118 to fence, to fence in <ogrodzić =ogrodzić
przestępować 204 to step over <przestąpić =przestąpić
zaćmiewać 66 to eclipse, outshine <zaćmić =zaćmić
niejednokrotny 0 repeated
obwodzić 663 to lead round, to outline <wodzić
przeważny 0 predominant
postrzec 331 to perceive =postrzegać
przeziębiać 66 (się) to catch a cold <przeziębić =przeziębić
ściec 332 to drip, to run down <ściekać =ściekać
`,
families: `
wyjście 21
wejście 21
przejście 21
podejście 21
wschód 52
zachód 52
przychód 52
dochód 52
schody 116
obchody 116
chodnik 26
przechodzień 725
pochodzenie 1
wyjazd 85
przyjazd 85
odjazd 85
dojazd 85
przejazd 85
zjazd 85
wjazd 85
objazd 85
najazd 85
pojazd 85
jazda 266
zajazd 85
podjazd 85
wniosek 23
donos 5
przenośnia 33
przenośny 0
nosze 726
podpis 5
opis 5
przepis 5
zapis 5
napis 5
wpis 5
spis 5
pismo 337
pisarz 39
pisemny 0
rękopis 5
czasopismo 337
popis 5
zadanie 1
zdanie 1
wydanie 1
podanie 1
dodatek 23
wydatek 23
sprzedaż 87
dane 727
sprzedawca 42
nadawca 42
podatek 23
wydawca 42
przydatny 4
układ 25
wykład 25
przekład 25
zakład 25
skład 25
rozkład 25
wkład 25
przykład 25
wykładowca 42
zakładka 6
okładka 6
odpowiedź 181
opowiadanie 1
rozmowa 71
zamówienie 1
wymowa 71
umowa 71
wypowiedź 181
zapowiedź 181
mowa 71
zmowa 71
wymówka 6
wybory 116
zbiór 68
odbiór 68
ubranie 1
przebranie 1
odbiorca 42
zebranie 1
powstanie 1
postój 338
stan 5
stanowisko 51
rozstanie 1
odkrycie 21
pokrywka 6
kryjówka 6
napój 94
picie 21
pijany 0
pijak 17
napiwek 23
przeżycie 21
żywy 34
żywność 11
użytkownik 17
odbicie 21
rozbitek 62
zabójca 42
boisko 51
przebój 94
podbój 94
nabój 338
wybój 94
dowód 52
przewód 52
przewodnik 17
bezprzewodowy 0
rozwód 52
zawód 52
powód 52
wprowadzenie 1
przeprowadzka 6
zawody 116
zawodnik 17
wojewoda 728
województwo 16
myśl 729
pomysł 129
wymysł 129
przemysł 129
domysł 129
namysł 129
zmysł 129
umysł 129
bezmyślny 0
przesyłka 6
wysyłka 6
poseł 730
płyn 5
wpływ 5
przypływ 5
odpływ 5
upływ 5
pływalnia 33
płynny 4
wyciąg 15
ciąg 15
przeciąg 15
ściąga 50
czytanie 1
czytelnik 17
czytelnia 33
czytelny 4
nieczytelny 4
robota 731
robotnik 17
zarobki 732
wyrób 175
przeróbka 6
podróbka 6
wygląd 25
przegląd 25
przeglądarka 6
pogląd 25
światopogląd 25
wgląd 25
zakupy 116
wykup 5
kupiec 124
przekupny 0
okup 5
uczeń 733
nauka 20
naukowiec 124
uczelnia 33
nauczka 6
mydło 111
zmywarka 6
myjnia 33
umywalka 6
mycie 21
domek 23
domowy 0
domownik 17
bezdomny 0
domator 38
rączka 6
ręczny 0
ręcznik 26
rękaw 74
rękawiczka 6
nóżka 6
nożny 0
nogawka 6
głowa 71
główka 6
główny 4
łamigłówka 6
kawiarnia 33
kawka 6
kawowy 0
kawiarka 6
księga 734
książeczka 6
księgarnia 33
księgowy 0
księgowość 11
lód 52
lody 116
lodowisko 51
lodowaty 58
lodowiec 169
lodziarnia 33
wódka 6
wodny 0
wodnisty 64
podwodny 0
wodospad 25
piekarz 39
piekarnia 33
piekarnik 26
pieczywo 16
pieczony 137
lek 112
lekarstwo 16
młodość 11
młodzież 87
młodziutki 12
starość 11
starzec 735
staruszek 62
czysty 80
czystość 11
nieczysty 80
biel 196
białawy 0
białko 70
ziemia 736
ziemniak 249
ziemski 12
podziemny 0
cudzoziemiec 124
słońce 57
słoneczko 70
słoneczny 4
słonecznik 275
pracownik 17
pracownia 33
pracowity 114
pracodawca 42
bezrobotny 0
gotowanie 1
gotowany 0
gotówka 6
Polka 6
polszczyzna 187
kwiaciarnia 33
cukiernia 33
sypialnia 33
jadalnia 33
pralnia 33
poczekalnia 33
przebieralnia 33
wypożyczalnia 33
kopalnia 33
lotnisko 51
kąpielisko 51
targowisko 51
ognisko 51
schronisko 51
środowisko 51
psisko 51
kocisko 51
chłopisko 737
domisko 51
psina 738
pralka 6
drukarka 6
ładowarka 6
koparka 6
suszarka 6
wyszukiwarka 6
odkurzacz 49
otwieracz 49
zapalniczka 6
budzik 26
czajnik 26
kucharz 39
malarz 39
bramkarz 39
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 16
słuchacz 39
tłumacz 39
właściciel 134
kierowniczka 6
sprzedawczyni 253
koleżanka 6
przyjaciółka 6
królowa 315
Amerykanin 289
Amerykanka 6
Warszawiak 17
Krakowianin 149
Niemiec 124
mieszkaniec 320
Europejczyk 17
radość 11
wolność 11
szybkość 11
wysokość 11
ciemność 11
samotność 11
przeszłość 11
wiadomość 11
bogactwo 16
dzieciństwo 16
królestwo 16
państwo 16
małżeństwo 16
sąsiedztwo 16
lenistwo 16
kotek 339
piesek 339
stolik 26
kluczyk 26
kwiatek 194
okienko 70
piwko 70
kartka 6
łyżeczka 6
serduszko 70
jabłuszko 70
oczko 70
myszka 6
Janek 62
Gosia 151
Kuba 7
Ola 259
Basia 151
Zosia 151
Wojtek 62
Ania 151
mamusia 739
tatuś 740
pomidorowa 244
ogórkowa 244
grzybowa 244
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
rodzinny 0
brodaty 58
skrzydlaty 58
piaszczysty 64
mglisty 80
górzysty 80
gadatliwy 34
cierpliwy 34
płaczliwy 34
troskliwy 34
wątpliwy 34
jadalny 0
pitny 0
słyszalny 0
widoczny 4
niemożliwy 34
bezpieczny 4
niebezpieczny 4
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
najlepszy 102
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 29
latający 29
pracujący 29
zamknięty 58
otwarty 58
smażony 137
znany 0
zepsuty 58
listonosz 39
śrubokręt 209
korkociąg 15
gwiazdozbiór 68
językoznawca 42
krwiodawca 42
Wielkanoc 87
wszechświat 741
popołudnie 57
przedpołudnie 57
przedwojenny 0
powojenny 0
przedszkole 221
przedpokój 301
przedmieście 21
podziemie 57
podręcznik 26
zagranica 30
zagraniczny 0
Pomorze 104
współpraca 30
współlokator 38
pradziadek 62
prawnuk 155
arcydzieło 258
nadwaga 50
nadgodziny 101
przeciwbólowy 0
przypadek 47
mianownik 26
dopełniacz 49
celownik 26
biernik 26
narzędnik 26
miejscownik 26
wołacz 49
rzeczownik 26
czasownik 26
przymiotnik 26
przysłówek 47
zaimek 47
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
`,
little: `
absolutnie absolutely, completely
aczkolwiek although, albeit (formal)
aha aha, I see; oh yes
aktualnie currently, at present
aktywnie actively
automatycznie automatically
bezpiecznie safely, securely
bezpieczniej more safely
bezpośredniej more directly
bezpośrednio directly, immediately
bieżąco (na bieżąco) up to date, as things happen
bliżej =com blisko
bowiem for, because (formal)
byle as long as, if only; any old
całkowicie completely, entirely
celowo on purpose, deliberately
chociażby even if; at least, for example
cholernie damn, bloody (as in bloody good)
chętniej =com chętnie
ciekawie interestingly; with interest
ciekawiej more interestingly
cieplej =com ciepło
ciszej =com cicho
ciężej more hard
ciężko hard; heavily; seriously (ill)
cudownie wonderfully; miraculously
czarno in black; (na czarno) illegally
czyżby could it be that, really?
częściej =com często
częściowo partly, partially
dalej =com daleko
darmo (za darmo) for free; (na darmo) in vain
dawniej =com dawno
delikatnie gently, delicately
dodatkowo additionally, in addition
dokładnie exactly, precisely; thoroughly
dokładniej more exactly
doskonale perfectly, very well
dosłownie literally, word for word
dotychczas so far, until now
dotąd so far, until now; up to here
drożej =com drogo
dwukrotnie twice, twofold
dziennie a day, per day, daily
dziwnie strangely, oddly
dłużej =com długo
emocjonalnie emotionally
ewentualnie possibly, if need be, or alternatively
ewidentnie clearly, obviously
fajnie nicely, great, cool
fajniej more nicely
faktycznie actually, in fact, indeed
finansowo financially
fizycznie physically
formalnie formally, officially
gdyż because, since, as
gdziekolwiek anywhere, wherever
generalnie generally, in general
głośniej =com głośno
głupiej more stupidly
głupio stupidly; awkwardly
głębiej more deeply
głęboko deeply, deep
idealnie perfectly, ideally
indywidualnie individually
indziej else (gdzie indziej: elsewhere)
intensywnie intensively, intensely
jakoś somehow
jakże how, how very
jasno clearly, brightly
jaśniej more clearly
jednakże however, nevertheless
jednocześnie at the same time, simultaneously
jednoznacznie unambiguously, clearly
jedynie only, merely
kiedykolwiek ever, at any time, whenever
kiepsko poorly, badly
kolejno in turn, one after another
kompletnie completely, utterly
koniecznie necessarily, by all means
konkretnie specifically, to be precise
konkretniej more specifically
krócej more briefly
krótko briefly, for a short time
kurde damn, heck (mild swear word)
ledwie hardly, barely
ledwo barely, hardly, only just
legalnie legally
lekko lightly, slightly
lżej more lightly
maksymalnie as much as possible; at most
mianowicie namely, that is
miesięcznie monthly, per month
milej more nicely
miło nicely, pleasantly; (it is) nice
mocniej more strongly
mocno strongly, hard, firmly
nadal still (as before)
najbliżej =sup blisko
najchętniej =sup chętnie
najczęściej =sup często
najdalej =sup daleko
najdłużej =sup długo
najgorzej =sup źle
najgłośniej =sup głośno
najlepiej =sup dobrze
najmniej the least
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
naprzód forward, ahead
nareszcie at last, finally
następnie then, next, subsequently
następująco as follows
naturalnie naturally, of course
naukowo scientifically, academically
nawzajem the same to you; each other, mutually
negatywnie negatively
niby as if, as though; supposedly
niebawem soon, before long
niedawno recently, not long ago
niedobrze badly, not well; (to feel) sick
niegdyś once, formerly
niejednokrotnie more than once, repeatedly
niekiedy sometimes, at times
niekoniecznie not necessarily
nielegalnie illegally
niemal almost, nearly
niemalże almost, nearly
niemniej nevertheless, even so
niepotrzebnie unnecessarily, needlessly
nieraz many a time, often
niesamowicie incredibly, amazingly
nieustannie constantly, continually
niewątpliwie undoubtedly
niezależnie independently; regardless (of: od)
niezbyt not very, not too
niezwykle extremely, unusually
nieźle not badly, quite well
nisko low, low down
niżej more low
normalnie normally, as usual
nowo newly
obecnie currently, at present
obojętnie indifferently; no matter (who, what)
odkąd since, ever since, since when
odpowiedniej more appropriately
odpowiednio appropriately, accordingly; respectively
odwrotnie the other way round, conversely
oficjalnie officially
ogromnie enormously, hugely, immensely
ogólnie generally, in general
okropnie terribly, awfully
osobiście personally, in person
ostatecznie finally, in the end, ultimately
ostatnio recently, lately; last time
ostro sharply, harshly
ostrożnie carefully
oto here is, here are
otóż well, now, you see
owszem yes, certainly, indeed
pewniej more surely
pewno surely, no doubt; (na pewno) certainly
pełno plenty, lots (of); full
pierwotnie originally
pieszo on foot
początkowo initially, at first
podobnie similarly, likewise
politycznie politically
ponadto moreover, furthermore, besides
ponownie again, once more
ponoć supposedly, reportedly
poprawnie correctly
poprzednio previously, before
porządnie properly, thoroughly; tidily
potencjalnie potentially
poważnie seriously
poważniej more seriously
powszechnie commonly, widely, universally
pozornie seemingly, apparently
pozytywnie positively
południowo south- (as in south-eastern)
praktycznie practically, virtually; in practice
prawdopodobnie probably
prawdziwie truly, genuinely
prawidłowo correctly, properly
precz away!, be off!; (precz z) down with
prościej =com prosto
prywatnie privately, in private
przeciwnie on the contrary; the opposite way
przedtem before, earlier, previously
przeważnie mostly, mainly, usually
przyjemnie pleasantly, nicely
przyjemniej more pleasantly
przykro sad, sorry (przykro mi: I’m sorry)
przykładowo for example, for instance
przynajmniej at least
przypadkowo by chance, accidentally
prędko quickly, fast, soon
prędzej more quickly
psychicznie mentally, psychologically
publicznie publicly, in public
póki as long as, while; (nie) until
północno north- (as in north-eastern)
regularnie regularly
rocznie yearly, annually, per year
rzadziej =com rzadko
rzeczywiście really, indeed, actually
rzekomo allegedly, supposedly
równo evenly, exactly
równocześnie at the same time, simultaneously
równolegle in parallel, side by side
różnie differently, in various ways
samodzielnie independently, on one’s own
serdecznie warmly, cordially, heartily
silnie strongly
silniej more strongly
skoro since, given that; as soon as
skutecznie effectively, successfully
skuteczniej more effectively
smutno sad, sadly (smutno mi: I’m sad)
solo solo, alone
specjalnie specially, on purpose
spokojnie calmly, peacefully; take it easy
spokojniej more calmly
sprawnie efficiently, smoothly
stanowczo firmly, decidedly
stopniowo gradually
stosunkowo relatively, comparatively
strasznie terribly, awfully
swobodnie freely, at ease
szczególnie especially, particularly
szczegółowo in detail
szczerze sincerely, honestly, frankly
szczęśliwie happily; luckily, safely
szeroko wide, widely
szerzej more wide
sztywno stiffly
szybciej =com szybko
słabiej more poorly
słabo poorly, not well; weakly
słodko sweetly
słusznie rightly, correctly
taniej more cheaply
tanio cheaply, cheap
technicznie technically
teoretycznie theoretically, in theory
totalnie totally, completely
tradycyjnie traditionally, as usual
trudniej more hard
trudno hard, difficult; too bad, never mind
tuż right, just (before, after, next to)
tymczasem meanwhile; but, yet
typowo typically
uważnie carefully, attentively
wcale (not) at all
wiadomo it is known (that), of course
widać can be seen; evidently
widocznie apparently, evidently; visibly
wiecznie forever, eternally; constantly
wielokrotnie repeatedly, many times
wolniej =com wolno
wow wow
wprawdzie admittedly, it’s true that
wprost directly, straight; simply, downright
wraz together (with z)
wspaniale wonderfully, splendidly
wspólnie together, jointly
wstecz back, backwards
wygodnie comfortably, conveniently
wygodniej more comfortably
wyjątkowo exceptionally, unusually
wyraźnie clearly, distinctly
wyraźniej more clearly
wysoce highly
wysoko high, highly
wystarczająco enough, sufficiently
wyłącznie only, solely, exclusively
wyżej more highly
wzajemnie mutually, each other, one another
względnie relatively; alternatively, or
wówczas then, at that time
właściwie actually, in fact; properly
włącznie inclusive; including (with: z)
zaledwie only, merely, barely; no sooner
zapewne probably, no doubt
zarazem at the same time, also
zarówno both … and … (with: jak i)
zasadniczo basically, in principle, generally
zawodowo professionally, for a living
zazwyczaj usually, generally
zaś whereas, while; and
zbytnio too much, excessively
zdrowiej more healthily
zdrowo healthily, soundly
zgodnie in accordance (with: z); in harmony
znacznie considerably, much, far
znacząco significantly, considerably
znowu again, once more
znów again, once more
zwyczajnie simply, ordinarily
zwłaszcza especially, particularly
ładniej =com ładnie
łatwiej =com łatwo
łącznie in total, altogether
ściśle strictly, closely, precisely
ściślej more strictly
śmiesznie comically, ridiculously
średnio on average; moderately, so-so
świadomie consciously, deliberately, knowingly
świetnie excellently, very well; great
świeżej more freshly
świeżo freshly, newly
żywo briskly, vividly; live (in: na żywo)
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

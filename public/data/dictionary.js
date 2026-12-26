/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 5619 more common words, and tables for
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
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
a|y i szy
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm1|0|0 a owi a em u u|e y om y ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nm1|a|a y y ę ą y o|y ów om ów ami ach y
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em u u|e i om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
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
a|sty ści
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
a|ły li
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
nm3|0|0 u owi 0 em u u|e y om e ami ach e
a|sty ści stszy
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
a|i i
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nf|0|0 y y 0 ą y y|e y om e ami ach e
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
npt|y||y 0 om y ami ach y
a|zy i
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
nn|e|e a u e em u e|a y om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
a|sny śni śniejszy
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
a|ły li lszy
nm2|0|0 a owi a iem u u|i ów om i ami ach i
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
a|ty ci tszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
npt|y||y ów om y ami ach y
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
a|ki cy szy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
a|ły li lejszy
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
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
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
q|ąt|ąt/ęciu ęciu ęciu ąt/ęciu ęciu ęciu ąt/ęciu
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
a|o o
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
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
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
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
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
q|e|e ga gu e giem gu e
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
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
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
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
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
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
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
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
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
taki 11 such, like this; so
inny 0 other, another, different
raz 514 time (as in three times), occasion; once
lato 427 summer
były 75 former, ex- <być
tenże 548 the same, that very (formal) <ten
osoba 147 person
każdy 270 every, each; everyone
miejsce 56 place; seat; room (space)
cały 109 whole, all; unharmed
strona 6 side; page, website; party (to a deal)
prawo 15 law; a right; (w prawo) to the right
dwa 626 two
tama 6 dam
lud 23 people, folk
wiele 213 many, much
sprawa 6 matter, issue, affair; (court) case
Maja 433 a woman’s name
drugi 197 second; the other
zdjąć 214 to take off, to take down =zdejmować
kilka 636 a few, several
koniec 274 end
część 10 part, piece; some (of)
działać 12 to act; to work, to function =zadziałać
sposób 174 way, manner, method
znaleźć 291 to find; (się) to turn up, to end up =znajdować
grupa 6 group
kolejny 0 next, another, successive <kolej
rodzina 6 family <ród
cel 60 goal, purpose; target
prawy 32 right, right-hand; upright, honest
temat 8 subject, topic, theme
historia 1 history; story
dany 0 given, the one in question <dać
gra 395 game; playing, acting <grać
trzy 324 three
własny 137 own, one’s own
pewny 3 sure, certain; reliable
znaczyć 58 to mean; to mark <znak
dziać 381 (się) to happen, to be going on
tył 39 back, rear
zmiana 6 change; shift (at work) <zmienić
informacja 1 information, piece of information <informować
prawda 29 truth; (prawda?) right?, isn’t it?
tyle 638 so much, so many
system 4 system
ile 213 how much, how many
pot 8 sweat
różny 3 different, various
bóg 354 god; God
istnieć 267 to exist
uwaga 49 attention; remark, comment <uważać
program 4 programme, schedule; computer program
należeć 209 to belong (to: do); (należy) one should
uważać 2 to think, to consider; to be careful
rząd 23 government; row, line
sytuacja 1 situation
projekt 8 project, plan, design; draft (of a law)
pieniądz 469 money (usually pieniądze), currency
chwila 1 moment, while
firma 6 firm, company
związek 21 relationship, connection; union; compound <związać
wynik 14 result, score, outcome <wynikać
śmierć 10 death
partia 1 (political) party; game (of chess); batch
nadzieja 164 hope
niektóry 177 some, certain <który
większość 10 majority, most <większy
znajdować 9 to find; (się) to be located <znaleźć =znaleźć
rada 29 advice; council, board
władza 28 power, authority; the authorities <władać
czuć 169 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 14 age; century
udział 39 participation, part; share <udzielić
zmienić 69 to change, to alter =zmieniać
lista 205 list
pamiętać 2 to remember <pamięć
typ 4 type, kind; guy (informal)
prawdziwy 32 true, real, genuine <prawda
początek 21 beginning, start <począć
badać 2 to study, to research; to examine =zbadać
brak 14 lack, shortage; there is no
siła 122 strength, force, power
jedyny 0 only, sole <jeden
kurwa 644 whore; as a curse: fuck! (vulgar)
liczba 6 number, figure <liczyć
dobro 373 good, goodness; (plural) goods <dobry
polityka 19 politics; policy
prezydent 42 president; mayor (of a large city)
głos 4 voice; vote
fakt 8 fact
częsty 79 frequent, common
pełny 3 full; complete
wzgląd 190 consideration, regard, respect
moment 8 moment
polityczny 0 political <polityka
punkt 8 point, spot; item (on a list)
dziewczyna 6 girl; girlfriend
nazwa 6 name (of a thing or place) <nazwać
członek 61 member (of a group)
stanowić 531 to be, to make up, to constitute
walka 19 fight, struggle, battle
zespół 171 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 376 to concern, to be about, to apply to
narodowy 0 national <naród
środek 44 middle, centre; means, measure; agent
społeczny 0 social, public, community
wierzyć 64 to believe (in: w); to trust <wiara =uwierzyć
Ida 29 a woman’s name
zasada 29 principle, rule; base (in chemistry)
klasa 6 class, year (at school); classroom
organizacja 1 organisation <organizować
publiczny 0 public
teren 4 area, ground, terrain
rodzic 59 parent <rodzić
akcja 1 action, campaign; share (in a company)
ustawa 6 act (of parliament), law <ustawić
maj 175 May
artykuł 39 article; item, product
Europa 6 Europe
tworzyć 555 to create, to form =stworzyć
ruch 80 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 2 to look for, to search =poszukać
kultura 20 culture; good manners
bronić 146 to defend, to protect (from: przed) =obronić
związać 77 to tie up, to bind; to connect <wiązać =wiązać
plan 4 plan; timetable; map (of a town)
posiadać 2 to possess, to own, to have
internet 8 internet
wiedza 28 knowledge <wiedzieć
rodzice 515 parents <rodzic
europejski 11 European <Europa
możliwość 10 possibility, opportunity, option <możliwy
granica 28 border, limit
serce 56 heart
źródło 108 source; spring (of water)
okres 4 period, time; (menstrual) period
zająć 115 to occupy, to take up; (się) to deal with =zajmować
rodzaj 60 kind, sort, type; gender
tekst 92 text; lyrics
minuta 18 minute
próbować 9 to try, to attempt; to taste <próba =spróbować
rozwój 94 development, growth <rozwijać
podstawa 6 basis, foundation; base <podstawić
potrafić 487 to be able to, to know how to
rzec 520 to say (literary)
decyzja 1 decision <decydować
forma 6 form, shape; mould
podobać 141 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 1 version
patrzyć 64 to look (at: na) =popatrzyć
medium 52 medium (of communication); psychic
ciało 361 body
polityk 16 politician <polityka
centrum 52 centre, town centre
poznać 17 to get to know, to meet; to recognise <znać =poznawać
oznaczać 2 to mean, to stand for; to mark <oznaczyć
sąd 23 court (of law); judgement, opinion
podobny 3 similar (to: do), alike
wygrać 17 to win <grać =wygrywać
święty 112 holy, sacred; saint
rozwiązać 77 to solve; to untie; to terminate (a contract) <wiązać =rozwiązywać
ochrona 6 protection; security (guards) <ochronić
para 20 pair, couple; steam
zaraza 6 plague, pestilence, epidemic <zarazić
boży 26 God’s, divine <bóg
oba 639 both
media 284 the media; utilities (gas, water)
autor 36 author
ogół 39 the whole; (w ogóle) at all; (na ogół) usually
stały 109 constant, permanent, regular; solid <stać
liczyć 58 to count; to rely (on: na); (się) to matter =policzyć
nazwać 95 to call, name <zwać =nazywać
internetowy 0 internet-, online, web- <internet
szansa 539 chance, opportunity
trzymać 2 to hold, to keep; (się) to hold on (to) =potrzymać
nazywać 2 to call, name; (się) to be called <nazwać =nazwać
okazja 1 opportunity, occasion; bargain
rozpocząć 178 to begin, to start =rozpoczynać
minister 183 minister (in government)
komentarz 48 comment, commentary <komentować
warta 18 guard, guard duty
zachować 17 to keep, to preserve; (się) to behave <chować =zachowywać
cztery 324 four
cena 6 price
budynek 21 building <budować
twarz 86 face
obecny 0 present, current
tysiąc 641 thousand
stworzyć 158 to create, to make <tworzyć =tworzyć
następny 0 next, following <nastąpić
postać 486 character, figure; form
skończyć 13 to finish, to end <kończyć =kończyć
rola 516 role, part; farmland, soil
starać 12 (się) to try; to apply (for: o) =postarać
dzieje 253 history, the past <dziać
przyjąć 115 to accept, to receive; to assume =przyjmować
pozwolić 302 to allow, to let =pozwalać
rana 6 wound, injury
rosyjski 11 Russian <Rosja
zdecydować 7 to decide; (się) to make up one’s mind <decydować =decydować
rynek 21 market; market square
marzec 283 March
amerykański 11 American <Ameryka
cieszyć 64 to please; (się) to be glad (about: z) =ucieszyć
wystarczyć 88 to be enough, to suffice <starczyć =wystarczać
walczyć 64 to fight, to struggle <walka
sprawić 25 to cause, to make, to give (joy, trouble) =sprawiać
opinia 1 opinion; reputation
materiał 39 material; cloth, fabric
tytuł 39 title
międzynarodowy 0 international <narodowy
proces 496 process; trial, lawsuit
wydarzyć 83 (się) to happen, to occur =wydarzać
zajmować 9 to occupy, to take up; (się) to deal with <zająć =zająć
prosty 79 simple, easy; straight
pojawić 82 (się) to appear, to turn up <jawić =pojawiać
sztuka 19 art; play (in a theatre); piece, item
wykonać 17 to carry out, to perform, to make =wykonywać
możliwy 32 possible <móc
milion 74 million
konto 129 account (at a bank or online)
tłumaczyć 58 to explain; to translate <tłumacz =wytłumaczyć
potrzeba 6 need <trzeba
wrzesień 285 September
trzeci 81 third <trzy
studio 260 studio
broń 156 weapon, arms
wspólny 0 common, shared, joint
trwać 12 to last, to go on =potrwać
rama 6 frame
stopień 217 degree; step, stair; mark, grade
Rosja 1 Russia
zakończyć 13 to finish, to end, to complete <kończyć =kończyć
suma 6 sum, total, amount
nagroda 89 prize, award, reward
szczęście 72 happiness; luck
warunek 21 condition
społeczeństwo 15 society <społeczny
styl 60 style
zjednoczyć 13 to unite, to unify <jednoczyć =jednoczyć
niemiecki 11 German <Niemiec
wartość 10 value, worth <wart
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
ilość 10 quantity, amount <ile
bliski 347 close, near; (plural) loved ones
post 485 (internet) post; fast, fasting
jasny 107 bright, light, clear
błąd 190 mistake, error
październik 24 October
sprawdzić 34 to check; (się) to come true, to work well <prawda =sprawdzać
działalność 10 activity, work; business <działać
połączyć 13 to join, to connect, to combine <łączyć =łączyć
premiera 20 premiere, first night; launch, release
wina 6 fault, guilt, blame
dziwny 3 strange, odd, weird
wymagać 2 to require, to demand, to need
wypadek 21 accident; case, event <wypaść
głosować 9 to vote (for: na) <głos =zagłosować
sieć 10 network, net, web; chain (of shops)
służba 6 service, duty; servants <służyć
specjalny 0 special
podstawowy 0 basic, fundamental; primary (school) <podstawa
kierunek 21 direction; field of study <kierować
czerwiec 168 June
doświadczyć 13 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 36 prime minister
studium 52 study (of a subject); training college
choroba 147 illness, disease <chory
okazać 77 to show; (się) to turn out, to prove =okazywać
piosenka 5 song <pieśń
styczeń 535 January
bezpieczeństwo 15 safety, security <bezpieczny
połowa 68 half; middle <pół
uznać 17 to recognise, to accept; to consider <znać =uznawać
złoty 57 gold, golden; zloty (the currency) <złoto
odbyć 138 to do, to serve (a term); (się) to take place <być =odbywać
luty 430 February
produkcja 1 production, output <produkować
reszta 18 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
grudzień 398 December
wola 1 will, wish
ofiara 211 victim; sacrifice, offering
region 4 region
otrzymać 17 to receive, to get, to obtain <trzymać =otrzymywać
świetny 3 great, excellent, brilliant
gmina 6 commune, municipality (a local district)
szkoda 89 damage, harm
osiągnąć 121 to achieve, to reach, to attain <sięgnąć =osiągać
klub 4 club
atak 14 attack; fit (of illness, rage)
kwiecień 425 April <kwiat
numer 22 number; issue (of a magazine)
zawierać 2 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 593 to depend (on: od); to matter (to someone)
budowa 68 construction; building site; structure <budować
święto 623 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
dostęp 4 access (to: do)
zmieniać 2 to change, to alter <zmienić =zmienić
pozycja 1 position; item (on a list)
prywatny 3 private, personal
super 537 super, great
Francja 1 France
moc 86 power, strength
światowy 0 world, global, worldwide <świat
szef 43 boss, head, chief
cela 1 cell (of a prison, a monastery)
zainteresować 7 to interest; (się) to become interested <interesować =interesować
pozostały 75 remaining, other, the rest of <pozostać
wspomnieć 225 to mention; to recall, to remember =wspominać
przekonać 17 to convince, to persuade; (się) to find out =przekonywać
zdobyć 138 to win, to gain, to get; to conquer =zdobywać
więzić 575 to imprison, to hold captive =uwięzić
wieczór 568 evening
sierpień 217 August <sierp
sukces 4 success
przepraszać 12 to apologise, to say sorry <przeprosić =przeprosić
twierdzić 179 to claim, to say, to maintain
stosować 9 to use, to apply; (się) to comply (with: do) =zastosować
listopad 282 November <liść
sens 4 sense, meaning, point
krew 276 blood
kontrola 1 check, inspection; control
brzmieć 352 to sound; to read, to go (of a text) =zabrzmieć
określić 35 to define, to describe, to determine <kreślić =określać
szpital 105 hospital
zachodni 81 western, west <zachód
pięć 182 five
jednostka 5 unit; individual <jeden
Jezus 406 Jesus
państwowy 0 state, state-owned, national <państwo
daleki 370 far, distant
por 76 pore (in the skin); leek
średni 81 average, medium, middle; secondary (school)
naród 51 nation, people
piąć 657 (się) to climb (of plants, paths)
bank 14 bank
obrona 6 defence <obronić
król 98 king
korzystać 12 to use, make use of, benefit from (z) <korzyść =skorzystać
efekt 8 effect, result
pojąć 115 to grasp, to comprehend =pojmować
południowy 0 southern, south; midday <południe
fajny 3 nice, great, cool
lokalny 0 local
lipiec 168 July <lipa
próba 6 attempt, try; test, trial; rehearsal
pozwalać 12 to allow, to let <pozwolić =pozwolić
przypominać 2 to remind, to resemble; (sobie) to recall <przypomnieć =przypomnieć
kontakt 8 contact; electric socket (informal)
boleć 348 to hurt, to ache =zaboleć
silny 3 strong, powerful <siła
zgadzać 12 (się) to agree; to match, to be right <zgodzić =zgodzić
pora 273 time (of day); (pora roku) season
dzisiejszy 100 today’s, present-day <dzisiaj
obraza 6 insult, offence <obrazić
powrót 215 return <powrócić
wspaniały 109 wonderful, magnificent, splendid
parę 637 a couple, a few
ogromny 3 huge, enormous <ogrom
przedstawić 25 to present, to show, to introduce <stawiać =przedstawiać
obszar 22 area, territory
znak 14 sign, mark, signal
koszt 241 cost, expense
ograniczyć 13 to limit, to restrict, to reduce <granica =ograniczać
dokument 8 document; documentary
francuski 11 French <Francuz
wschodni 81 eastern, east <wschód
serial 45 TV series
światło 621 light
letni 81 summer; lukewarm <lato
odcinek 44 episode; section, stretch <odcinać
dowiedzieć 377 (się) to find out, to learn <wiedzieć =dowiadywać
przyznać 17 to admit; to award, to grant; (się) to own up <znać =przyznawać
teza 6 thesis, claim, argument
dyskusja 1 discussion, debate <dyskutować
wyborczy 26 electoral, election <wybory
nazwisko 50 surname, last name <nazwa
armia 1 army
link 187 link (on the web)
żołnierz 37 soldier
konkurs 4 contest, competition
piękno 15 beauty <piękny
potrzebny 3 needed, necessary <potrzeba
zniszczyć 13 to destroy, to ruin <niszczyć =niszczyć
zwierzę 199 animal
dupa 6 arse, ass (vulgar)
stacja 1 station
facet 42 guy, bloke
treść 10 content, contents
zwykły 123 ordinary, usual, plain
okolica 28 area, neighbourhood, surroundings <około
znajomy 0 familiar; acquaintance, friend <znać
dostępny 3 available, accessible <dostęp
wrażenie 33 impression, sensation
stosunek 21 attitude, relation; ratio; intercourse <stosować
scena 6 stage; scene
dawny 3 former, old, of long ago
witać 2 to welcome, to greet =powitać
prezes 66 chairman, president (of a company)
wykorzystać 17 to use, to make use of; to exploit <korzystać =wykorzystywać
odpowiedni 185 suitable, appropriate, right <odpowiadać
więzienie 33 prison <więzić
kończyć 58 to finish; (się) to end, run out <koniec =skończyć
edukacja 1 education <edukować
wesprzeć 564 to support, to help <przeć =wspierać
zagrozić 93 to threaten, to endanger <grozić =zagrażać
zapomnieć 225 to forget =zapominać
poczuć 296 to feel, to sense; to smell <czuć =czuć
element 8 element, part
krajowy 0 domestic, national <kraj
wyspa 6 island
finansowy 0 financial <finanse
włos 74 a hair; hair (in the plural)
wspierać 2 to support, to back <wesprzeć =wesprzeć
różnica 28 difference <różny
obywatel 133 citizen
przyszły 75 future, next, coming <przyjść
pozostać 492 to remain, to stay, to be left <zostać =pozostawać
uczucie 72 feeling, emotion <czuć
kolej 417 turn (in a queue or game); railway
bohater 104 hero; main character
drużyna 6 team; (scout) troop
produkt 8 product <produkować
wykorzystywać 30 to use, to make use of; to exploit <wykorzystać =wykorzystać
prawny 0 legal, of the law <prawo
wzrost 92 growth, increase; height (of a person) <wzrosnąć
trafić 25 to hit (a target); to get to, to end up =trafiać
stracić 40 to lose; to waste <tracić =tracić
kategoria 1 category
kolor 22 colour
poważny 3 serious, grave <powaga
występować 27 to appear, to perform; to occur <wystąpić =wystąpić
pewność 10 certainty, confidence <pewny
oczekiwać 87 to expect, to await <czekać
metoda 29 method
popularny 3 popular
pojawiać 12 (się) to appear, to turn up <pojawić =pojawić
sędzia 545 judge; referee <sąd
ogłosić 96 to announce, to declare <głosić =ogłaszać
chłopak 16 boy, lad; boyfriend <chłop
urząd 190 (government) office, authority; post
polecać 2 to recommend; to instruct, to order <polecić =polecić
traktować 9 to treat =potraktować
koło 646 wheel; circle
poprzedni 81 previous, former <przed
pole 478 field; area
zastanawiać 12 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
kara 20 punishment, penalty, fine
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
pamięć 10 memory
rzeczywistość 10 reality <rzeczywisty
unia 1 union
gwiazda 262 star
idealny 3 ideal, perfect <ideał
brakować 244 to be missing, to be lacking <brak =zabraknąć
marka 5 brand, make; mark (old currency)
naturalny 3 natural <natura
krok 14 step, pace
energia 1 energy, power
urodzić 34 to give birth to; (się) to be born <rodzić =rodzić
płyta 18 record, disc, album; slab, panel
wszelki 11 any, every, all possible
poprzeć 218 to support, to back <przeć =popierać
Ukraina 6 Ukraine
wywiad 23 interview; intelligence (service)
życzyć 64 to wish (someone something)
portal 45 website, web portal
nagrać 17 to record (sound, video) <grać =nagrywać
ból 355 pain, ache <boleć
but 353 shoe, boot
dyrektor 36 director, manager; head (of a school)
trakt 8 (w trakcie) during; route, highway
stwierdzić 34 to state; to find, to establish <twierdzić =stwierdzać
normalny 3 normal; full-price (ticket) <norma
relacja 1 relationship; account, report
gospodarczy 26 economic <gospodarka
uzyskać 17 to obtain, to get, to gain <zyskać =uzyskiwać
podjąć 214 to take (a decision), to take up, to undertake =podejmować
marzyć 64 to dream (of: o), daydream
oddział 39 ward, branch, department; unit (of troops) <oddzielić
służyć 64 to serve; to be used (for: do) <sługa =posłużyć
wojsko 50 army, the military
wojskowy 0 military, army- <wojsko
uczestnik 16 participant
profil 45 profile
dziennikarz 37 journalist <dziennik
podróż 472 journey, trip, travel <droga
zapraszać 2 to invite <zaprosić =zaprosić
sprawiać 12 to cause, to make, to give (joy, trouble) <sprawić =sprawić
impreza 6 party; event
opozycja 1 opposition
model 45 model
spowodować 7 to cause, to bring about <powodować =powodować
porządek 21 order, tidiness <rząd
naukowy 0 scientific, academic <nauka
funkcja 1 function; post, role
wiara 211 faith, belief
łączyć 58 to join, to connect, to combine =połączyć
baza 6 base, basis
ciężki 120 heavy; hard; serious (of an illness)
zatrzymać 17 to stop; to keep; to detain, to arrest <trzymać =zatrzymywać
obowiązek 21 duty, obligation <obowiązywać
stanowy 0 state-, of a (US) state <stan
pełnić 468 to perform (a duty), to hold (an office) <pełny
los 4 fate, lot; lottery ticket
utrzymać 17 to keep, to maintain; to support <trzymać =utrzymywać
planować 9 to plan <plan =zaplanować
sądzić 90 to think; to judge, to try (in court) <sąd
kampania 1 campaign
ściana 6 wall
operacja 1 operation, surgery <operować
Ameryka 19 America
kasa 6 till, checkout, ticket office; money
przyczyna 6 cause, reason
przedstawiać 2 to present, to show, to introduce <przedstawić =przedstawić
powietrze 102 air <wiatr
klient 42 customer, client
oficjalny 0 official, formal
kandydat 42 candidate, applicant
technologia 1 technology
gospodarka 5 economy; management <gospodarz
oprzeć 218 to lean, to base (on: na); (się) to resist <przeć =opierać
usługa 49 service <służyć
usunąć 111 to remove, to delete <sunąć =usuwać
wykonywać 30 to carry out, to perform, to do <wykonać =wykonać
zakres 4 range, scope, extent
reklama 6 advertisement, advert; advertising
teoria 1 theory
porównać 17 to compare <równać =porównywać
auto 129 car
jakość 10 quality <jaki
trasa 6 route; tour (of a band)
artysta 54 artist, performer
wewnętrzny 3 internal, inner <wewnątrz
powierzchnia 31 surface; area <wierzch
telewizja 1 television, TV
wynikać 141 to result, to follow (from: z) <wyniknąć =wyniknąć
północny 0 northern, north <północ
dodatkowy 0 additional, extra <dodatek
skutek 21 result, effect, consequence
rosnąć 517 to grow, to rise, to increase =urosnąć
szacunek 21 respect; estimate <szacować
charakter 22 character, personality; nature
dama 6 lady; queen (in cards)
pasować 9 to fit, to suit, to match
muzyk 16 musician <muzyka
łódź 235 boat
Łódź 235 Łódź (city)
test 92 test
spojrzeć 530 to look, to glance (at: na) =spoglądać
słaby 32 weak, poor
poczucie 72 feeling, sense (of) <poczuć
reakcja 1 reaction, response <reagować
zwać 607 to call, to name
metr 76 metre
Poznań 91 Poznań (city)
opieka 19 care; custody, guardianship
zginąć 234 to die, to be killed; to go missing <ginąć =ginąć
poświęcić 40 to devote, to sacrifice; to consecrate <święcić =poświęcać
ocena 6 mark, grade; assessment <ocenić
zabawa 6 play, fun, game; party <zabawić
przedstawiciel 133 representative <przedstawić
mistrz 98 master, champion
data 18 date (day, month, year)
dokonać 17 to accomplish, to carry out, to make =dokonywać
obóz 290 camp
kanał 39 channel, canal; sewer
polegać 12 to rely (on: na); to consist (in: na)
liść 429 leaf
zdarzyć 83 (się) to happen, to occur =zdarzać
udo 229 thigh
mina 6 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 6 zone, area
zawodowy 0 professional, vocational, occupational <zawód
zgoda 89 agreement, consent; harmony <zgodzić
Londyn 4 London
komputer 76 computer
historyczny 0 historical, historic <historia
piłka 5 ball; (piłka nożna) football
organizować 9 to organise, to arrange =zorganizować
chuj 645 dick (vulgar)
zapewnić 47 to assure; to provide, to ensure <pewny =zapewniać
medyczny 0 medical <medycyna
robot 257 robot; (kitchen) food processor
kod 23 code
nieco 443 a little, somewhat, slightly <co
przestrzeń 156 space, expanse
osobisty 79 personal, private <osoba
gówno 252 shit, crap (vulgar)
religia 1 religion
cóż 369 well, oh well; what (emphatic) <co
następować 27 to follow; to happen, occur <nastąpić =nastąpić
dolar 170 dollar
zakup 4 purchase; shopping (in the plural) <zakupić
narzędzie 56 tool, instrument
zostawić 25 to leave, to leave behind =zostawiać
przekazać 77 to pass on, to hand over, to convey =przekazywać
spróbować 63 to try; to taste <próbować =próbować
rządzić 90 to govern, to rule, to be in charge <rząd
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 66 fan, admirer
papież 37 pope
zło 609 evil, wrong, harm <zły
zorganizować 7 to organise, to arrange <organizować =organizować
obiekt 8 object; building, facility
żart 8 joke
szkolny 0 school- (as in school year) <szkoła
stowarzyszyć 13 (się) to form an association <towarzysz
chronić 146 to protect (from: przed) =ochronić
ulubiony 311 favourite <lubić
stowarzyszenie 33 association, society <stowarzyszyć
Chiny 99 China
mapa 6 map
obcy 26 foreign, strange; a stranger
dzieło 254 work (of art), creation
mózg 14 brain
cierpieć 363 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 6 platform
hasło 265 password; slogan; dictionary entry
akt 241 act; (birth) certificate; nude (in art)
religijny 3 religious <religia
zauważyć 13 to notice; to remark, to point out <uważać =zauważać
rzeka 19 river
producent 42 producer, manufacturer <produkować
opuścić 71 to leave, to abandon; to lower; to skip <puścić =opuszczać
ksiądz 422 (Catholic) priest
dzielić 149 to divide, to split; (się) to share =podzielić
przypomnieć 225 to remind; (sobie) to remember, to recall =przypominać
powodować 9 to cause, to bring about <powód =spowodować
bawić 167 to amuse; (się) to play, to have fun =pobawić
raport 8 report
poszukiwać 87 to search for, to seek <poszukać
zwrócić 40 to give back, to return; (się) to turn to <wrócić =zwracać
ośrodek 44 centre (a place, an institution); resort <środek
skala 1 scale, extent
szczyt 8 peak, summit, top; rush hour
praktyka 19 practice; internship, work placement
sala 1 hall, large room; (hospital) ward
pozostawać 301 to remain, to stay <pozostać =pozostać
online 458 online
duch 379 spirit, ghost
przeznaczyć 13 to allocate, to set aside (for: na) <znaczyć =przeznaczać
dotrzeć 375 to reach, to get (to: do) =docierać
liczny 3 numerous <liczyć
Wrocław 220 Wrocław (a city in south-west Poland)
wyjaśnić 47 to explain, to clarify, to clear up <jasny =wyjaśniać
republika 19 republic
potwierdzić 34 to confirm <twierdzić =potwierdzać
kierować 9 to direct, to send; to manage; to drive =skierować
wskazywać 30 to point to, to point out, to indicate <wskazać =wskazać
tradycja 1 tradition
blog 187 blog
sześć 182 six
piątka 5 a five (number, school mark); high five <piąty
powodzić 489 (się) to do well, to get on (in life) =powieść
stawiać 2 to put, to place, to build; to bet =postawić
opcja 1 option
dół 171 bottom; hole; (na dole) downstairs
ludność 10 population <lud
festiwal 45 festival
konferencja 1 conference
siedziba 6 headquarters, head office, seat <siedzieć
wyrok 14 sentence, verdict, judgement
wystąpić 82 to appear, to perform; to occur <stąpać =występować
gościć 394 to host, to entertain; to be a guest <gość =ugościć
katolicki 11 Catholic <katolik
palec 463 finger; toe
ministerstwo 15 ministry <minister
zarządzać 2 to manage, to run; to order <zarządzić
czynić 146 to do, to make (formal) =uczynić
martwić 167 to worry; (się) to be worried =zmartwić
odbywać 2 to do, to serve (a term); (się) to take place <odbyć =odbyć
niebo 15 sky, heaven
Paweł 466 a first name
ekonomiczny 3 economic, economical <ekonomia
album 4 album
wczesny 107 early <czas
południe 56 noon, midday; south <dzień
sprawiedliwość 10 justice, fairness <sprawiedliwy
podzielić 35 to divide, to share <dzielić =dzielić
spokój 94 peace, calm, quiet
mistrzostwo 15 championship; mastery <mistrz
ogólny 3 general, overall <ogół
techniczny 0 technical <technika
popierać 2 to support, to back <poprzeć =poprzeć
zgłosić 96 to report, to submit; (się) to come forward <głosić =zgłaszać
kurs 4 course; exchange rate
niewielki 446 small, slight <wielki
konkretny 3 specific, definite, concrete <konkret
lot 8 flight <lecieć
aresztować 9 to arrest <areszt
śmiać 616 (się) to laugh (at: z) =zaśmiać
wydział 39 department, faculty <wydzielić
spółka 5 company, partnership
palić 149 to smoke; to burn =zapalić
usta 266 mouth, lips
demokracja 1 democracy
ogień 217 fire; a light (for a cigarette)
masa 6 mass; lots, loads (of)
nienawidzić 90 to hate =znienawidzić
szeroki 542 wide, broad
Andrzej 59 a first name
skóra 20 skin; leather, hide
odpowiedzialność 10 responsibility, liability <odpowiedzialny
niewiele 213 not much, not many, little <wiele
obserwować 9 to watch, observe; to follow (online) =zaobserwować
powstały 75 that has arisen, formed, resulting <powstać
liga 49 league
postawić 25 to put, to stand; to put up (a building) =stawiać
sportowy 0 sports, sporting; casual, sporty <sport
plac 60 square (in a town); yard, site
wystarczać 116 to be enough, to suffice <wystarczyć =wystarczyć
termin 4 deadline, date, appointment; term (word)
zemrzeć 602 to die, to pass away
plus 287 plus; advantage
Hiszpania 1 Spain
wróg 577 enemy, foe
uwierzyć 83 to believe, to come to believe <wierzyć =wierzyć
hotel 45 hotel
tło 108 background
zwycięstwo 15 victory, win <zwyciężyć
wizyta 18 visit; appointment
siedem 627 seven
policjant 42 policeman, police officer <policja
zwiększyć 13 to increase <większy =zwiększać
marsz 434 march
seks 4 sex (sexual activity)
miara 211 measure, measurement; extent
propozycja 1 suggestion, proposal, offer <proponować
Żyd 314 Jew (a member of the Jewish people)
fragment 8 part, fragment; excerpt
byt 8 existence, being; livelihood <być
dorosły 251 adult, grown-up <dorosnąć
przyjmować 9 to accept, to receive; to assume <przyjąć =przyjąć
całość 10 the whole, entirety <cały
rozwijać 2 to develop; to unroll, to unfold <rozwinąć =rozwinąć
euro 55 euro
weekend 23 weekend
gaz 4 gas; accelerator (in a car)
Afryka 19 Africa
pacjent 42 patient
urządzić 34 to furnish, to arrange, to organise <rządzić =urządzać
istotny 3 essential, significant, relevant <istota
dziedzina 6 field, area (of knowledge)
strach 80 fear, fright
pozytywny 3 positive
uwielbiać 318 to adore, to love <wielbić
minąć 111 to pass, go by, be over =mijać
niesamowity 112 incredible, amazing; uncanny
mocny 3 strong, powerful <moc
skarb 4 treasure; (state) treasury
hala 1 large hall, sports hall; mountain pasture
śmieszny 3 funny, ridiculous <śmiech
sejm 4 the Sejm (lower house of parliament)
kazać 412 to order, to tell (to do something)
zaprosić 96 to invite <prosić =zapraszać
parlament 8 parliament
transport 8 transport; shipment
typowy 32 typical <typ
stolica 28 capital (city)
ciąża 28 pregnancy
lider 36 leader
statek 21 ship
opublikować 7 to publish <publikować =publikować
kawałek 44 piece, bit; track (a song) <kawał
ryzyko 50 risk
maszyna 6 machine
dzielnica 28 district, part (of a city) <dzielić
komunikacja 1 communication; public transport <komunikować
Maria 1 a first name
obejmować 9 to hug; to include, cover <objąć =objąć
straszny 3 terrible, awful; scary <strach
gatunek 21 species; genre; kind, sort
emocja 1 emotion; excitement (in the plural)
przedsiębiorstwo 15 company, business, enterprise <przedsiębiorca
przejąć 115 to take over, to seize; (się) to get worried =przejmować
zwolnić 47 to slow down; to sack; to release, to free <wolny =zwalniać
zakaz 4 ban, prohibition <zakazać
fizyczny 0 physical; manual (of work) <fizyka
funkcjonować 27 to function, to work <funkcja
tweet 554 tweet
ustawić 25 to arrange, to set (up), to place <stawiać =ustawiać
handlowy 0 commercial, trade-, shopping- <handel
centralny 0 central <centrum
strata 18 loss; waste (of time) <stracić
odpowiedzialny 3 responsible (for: za) <odpowiedzieć
muzyczny 0 musical, music <muzyka
widok 14 view, sight <widzieć
profesor 104 professor; secondary-school teacher
kariera 20 career
umieścić 71 to place, to put <mieścić =umieszczać
zatrudnić 47 to employ, to hire, to take on <trudnić =zatrudniać
przerwa 6 break, pause, interval; gap <przerwać
idea 1 idea, concept
protest 92 protest
współczesny 107 contemporary, modern, present-day <czas
dług 14 debt
właściwy 32 right, proper, appropriate
stopa 532 foot; rate (of interest, unemployment)
niepodległość 10 independence (of a country) <niepodległy
natura 20 nature
sprzęt 8 equipment, gear
miejscowość 10 town, village, place <miejscowy
powtarzać 2 to repeat; to revise (for a test) <powtórzyć =powtórzyć
adres 4 address
symbol 45 symbol
uderzyć 13 to hit, to strike =uderzać
spotykać 2 to meet, to come across; (się) to meet up <spotkać =spotkać
analiza 6 analysis
silnik 24 engine, motor <siła
powszechny 3 universal, general, widespread
zgromadzić 34 to gather, to collect, to assemble <gromadzić =gromadzić
powiat 277 county, district
bilet 8 ticket
północ 86 north; midnight <noc
flaga 49 flag
misja 1 mission
własność 10 property, ownership <własny
nowoczesny 107 modern <nowy
partner 36 partner
postanowić 139 to decide, to resolve <stanowić =postanawiać
reforma 6 reform
warszawski 11 of Warsaw, Warsaw- <Warszawa
wręczyć 13 to hand over, to present <ręka =wręczać
martwy 0 dead, lifeless
forum 52 forum
przegrać 17 to lose (a game, a case, a war) <grać =przegrywać
zadowolić 35 to satisfy, to please =zadowalać
aktywny 3 active
prezent 8 present, gift
dziewczynka 5 little girl <dziewczyna
Jork 14 York (Nowy Jork: New York)
publikacja 1 publication <publikować
magazyn 4 warehouse, storeroom; magazine
tradycyjny 0 traditional <tradycja
umierać 12 to die <umrzeć =umrzeć
wyjątkowy 0 exceptional, unique, special <wyjątek
tracić 157 to lose; to waste =stracić
zastosować 7 to apply, to use; (się) to comply (with: do) <stosować =stosować
kosztować 27 to cost; to taste, try <koszt
biznes 4 business
przewodniczyć 64 to chair, to preside over <przewodnik
kwiat 277 flower
dusza 28 soul
sprawdzać 2 to check; (się) to come true, to work well <sprawdzić =sprawdzić
stop 4 stop, halt; alloy (of metals)
igrzyska 266 games (as in the Olympic Games) <igrać
agencja 1 agency <agent
zbrodnia 31 serious crime, atrocity
etap 4 stage, phase
rak 110 cancer; crayfish
świadek 61 witness
struktura 20 structure
stal 195 steel
papier 22 paper
ślub 4 wedding, marriage; vow
zarząd 23 board, management <zarządzać
szczegół 39 detail
postępować 27 to act, to behave; to progress <postąpić =postąpić
pas 74 belt; lane, strip; waist
wyobrazić 93 to imagine (with: sobie) <obraz =wyobrażać
biblioteka 19 library; bookcase
włączyć 13 to switch on, to turn on; to include <łączyć =włączać
indywidualny 0 individual
długość 10 length <długi
spoko 165 cool, OK, no worries (informal) <spokojnie
kamień 91 stone, rock
obecność 10 presence, attendance <obecny
start 8 start; take-off, launch
Włochy 589 Italy <Włoch
złoto 129 gold
klimat 8 climate; atmosphere, mood
prawnik 16 lawyer <prawo
standard 23 standard, norm
niezależny 0 independent <zależny
cud 365 miracle, wonder
nastąpić 82 to follow; to happen, occur =następować
cecha 191 feature, trait, characteristic
rozum 4 reason, mind, intellect
szkolić 543 to train, to instruct <szkoła =wyszkolić
podział 39 division, split <podzielić
decydować 27 to decide; (się) to make up one’s mind =zdecydować
administracja 1 administration, management <administrować
sekunda 29 second (of time)
dumny 3 proud (of: z) <duma
gimnazjum 52 lower secondary school (until 2019)
ciążyć 658 to weigh (on: na)
waga 49 weight; scales; importance
wyjątek 21 exception <wyjąć
utworzyć 158 to form, to create, to set up <tworzyć =tworzyć
konflikt 8 conflict
bieg 14 run; gear (of a car); course (of events) <biec
ryba 6 fish
fundusz 78 fund, funds
proponować 9 to suggest, to propose, to offer =zaproponować
telewizyjny 0 television-, TV- <telewizja
japoński 11 Japanese <Japonia
okazywać 30 to show; (się) to turn out, to prove <okazać =okazać
fundacja 1 foundation (an organisation) <fundować
galeria 1 gallery; shopping centre
dołączyć 13 to join; to attach, to add <łączyć =dołączać
zabawny 3 funny, amusing <zabawa
oryginalny 3 original, authentic <oryginał
aplikacja 1 app, application; legal training <aplikować
chiński 11 Chinese <Chiny
trener 36 coach, trainer <trenować
towarzystwo 15 company; society, association <towarzysz
seksualny 0 sexual <seks
liceum 52 secondary school (age 15 to 19)
twórca 41 creator, author, maker <tworzyć
inwestycja 1 investment; building project <inwestować
zachowywać 30 to keep, to preserve; (się) to behave <zachować =zachować
mięso 15 meat
spełnić 47 to fulfil, to satisfy; (się) to come true <pełnić =spełniać
całkowity 57 complete, total <cały
komitet 8 committee
konsekwencja 1 consequence; consistency
kolejka 5 queue; round (of games); small railway <kolej
dno 250 bottom (of the sea, a glass)
edycja 1 edition, round (of an event); editing <edytować
wspominać 2 to recall, to reminisce about; to mention <wspomnieć =wspomnieć
zaskoczyć 13 to surprise, to take by surprise <skoczyć =zaskakiwać
uznawać 160 to recognise, to accept; to consider <uznać =uznać
instytut 8 institute
ustalić 35 to set, to agree on; to establish <stały =ustalać
spędzić 34 to spend (time) <pędzić =spędzać
uczestniczyć 64 to take part, to participate (in: w) <uczestnik
oskarżyć 13 to accuse (of: o), to charge <skarżyć =oskarżać
radzić 179 to advise; (sobie) to cope, to manage <rada =poradzić
świadczyć 58 to testify; to be a sign (of: o); to provide <świadek
doktor 36 doctor (medical or PhD)
przybyć 223 to arrive, to come; to increase <być =przybywać
wiosna 310 spring (the season)
komórka 5 mobile phone; cell (in the body) <komora
świadomość 10 awareness, consciousness <świadomy
pokolenie 33 generation
katastrofa 6 disaster, catastrophe, crash
wystawa 6 exhibition, show; shop window <wystawić
podejmować 9 to take (a decision), to take up, to undertake <podjąć =podjąć
płeć 512 sex, gender
wątpliwość 10 doubt <wątpliwy
ton 4 tone, note
uchodźca 41 refugee <uchodzić
reprezentować 9 to represent
cholera 20 damn!; cholera
fala 1 wave
chęć 10 wish, desire, willingness <chcieć
ramię 295 shoulder, arm
społeczność 10 community <społeczny
zdarzać 116 (się) to happen, to occur <zdarzyć =zdarzyć
darmowy 0 free, free of charge <darmo
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 22 intention, plan <zamierzać
umiejętność 10 skill, ability <umiejętny
ćwiczyć 58 to practise, to exercise, to train =poćwiczyć
zamach 80 attack, assassination attempt; coup <zamachnąć
przeciwnik 16 opponent, enemy <przeciwny
prowincja 1 province; the provinces
utrzymywać 30 to keep, to maintain; to support; to claim <utrzymać =utrzymać
promować 9 to promote =wypromować
organ 4 organ (of the body); authority, body
kamera 20 video camera, film camera
tona 6 tonne, ton
zmarły 75 dead, deceased, late <zemrzeć
wymiana 6 exchange, replacement, swap <wymienić
kryzys 4 crisis
gruby 32 thick, fat
następujący 26 following <następować
inicjatywa 6 initiative
zgodzić 605 (się) to agree (to: na; with: z) <godzić =zgadzać
perspektywa 6 prospect, outlook; perspective
czwarty 57 fourth <cztery
wyrazić 93 to express =wyrażać
kość 419 bone; (plural) dice
oczywisty 79 obvious, evident
filmik 14 short video, clip <film
ekspert 42 expert
krzyczeć 209 to shout, scream =krzyknąć
skierować 7 to direct, to refer, to send <kierować =kierować
słodki 120 sweet; cute
poprawić 25 to correct, to improve, to adjust =poprawiać
przemoc 86 violence, force <moc
spaść 140 to fall, to drop, to go down <paść =spadać
równy 3 equal; even, level, flat
handel 401 trade, commerce
bezpośredni 185 direct, immediate; straightforward <pośredni
pobliże 102 vicinity; (w pobliżu) nearby <bliski
prezentować 9 to present, to show =zaprezentować
spory 177 sizeable, considerable, fairly big
Adam 43 a first name
wymiar 22 dimension, size, measurement <wymierzyć
dbać 12 to take care (of: o), to care (about: o) =zadbać
przestępstwo 15 crime, offence <przestępca
hiszpański 11 Spanish <Hiszpania
winny 3 guilty, to blame; owing (money) <wina
kontekst 92 context
rejon 4 area, district, region
zmusić 96 to force, to make (someone do something) <musieć =zmuszać
zwracać 2 to give back, to return; (się) to turn to <zwrócić =zwrócić
filmowy 0 film-, cinematic <film
zaufać 70 to trust, to put one’s trust in <ufać =ufać
zamek 44 castle; lock; zip <zamknąć
wymienić 69 to exchange, to replace; to list, to name =wymieniać
zjawisko 50 phenomenon <zjawić
utwór 65 work, piece (of music or writing) <utworzyć
alkohol 45 alcohol
elektryczny 0 electric, electrical
technika 19 technology; technique
regionalny 0 regional <region
oferta 18 offer; range (of goods, services)
tom 4 volume (a book in a set)
występ 4 performance, appearance; ledge <wystąpić
otoczyć 13 to surround, to encircle <toczyć =otaczać
krytyka 19 criticism, critique
idiota 106 idiot
określać 2 to define, to describe, to determine <określić =określić
ruszyć 13 to set off, to start; to move, to touch =ruszać
zasługiwać 598 to deserve (something: na) <zasłużyć =zasłużyć
zniknąć 135 to disappear, to vanish <niknąć =znikać
wyposażyć 13 to equip, to fit out (with: w) =wyposażać
osiem 628 eight
dach 80 roof
szkolenie 33 training (course) <szkolić
zamierzać 113 to intend, to be going to
ucho 557 ear; handle (of a cup)
wzór 65 pattern, design; model; formula
statystyka 19 statistics
pokonać 17 to defeat, to beat, to overcome =pokonywać
budżet 8 budget
demokratyczny 3 democratic <demokracja
wpaść 140 to fall in, to drop in; to run into <paść =wpadać
status 4 status
kłamstwo 15 lie, falsehood <kłamać
przejmować 9 to take over; (się) to worry, to care <przejąć =przejąć
uciec 558 to run away, to escape <ciec =uciekać
odwiedzić 34 to visit =odwiedzać
niszczyć 58 to destroy, damage, ruin =zniszczyć
teatr 22 theatre
aktor 36 actor
prędkość 10 speed, velocity <prędki
przeszkadzać 12 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić
sto 631 a hundred
restauracja 1 restaurant
spodziewać 2 (się) to expect
dziwić 384 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 10 hatred, hate <nienawidzić
oferować 9 to offer <oferta =zaoferować
temperatura 20 temperature; fever
artystyczny 0 artistic <artysta
zeszły 75 last (week, year), past <zejść
bok 14 side
czoło 368 forehead; front, head (of a line)
roślina 6 plant <rosnąć
dzieciak 382 kid, child <dziecko
odnaleźć 291 to find, to track down, to recover =odnajdywać
procent 495 per cent, percentage; interest
dziennik 24 daily paper; diary; (school) register <dzień
Izrael 105 Israel
wspólnota 18 community, commonwealth <wspólny
włoski 11 Italian <Włoch
oceniać 2 to assess, judge; to grade <ocenić =ocenić
medal 45 medal
rzucić 40 to throw; to give up, to quit, to leave =rzucać
czynnik 24 factor; (chemical) agent <czynny
ochota 18 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 493 to desire, to wish, to long for
planeta 18 planet
brytyjski 11 British <Brytania
oświadczyć 83 to declare; (się) to propose marriage (to) <świadczyć =oświadczać
miejscowy 0 local <miejsce
wojenny 0 war-, wartime <wojna
ukraiński 11 Ukrainian <Ukraina
lekki 428 light (not heavy), slight, mild
cykl 367 cycle; series
śląski 11 Silesian <Śląsk
mila 1 mile
poszczególny 0 individual, particular <szczególny
kształt 8 shape, form
zaangażować 7 to involve, to engage; (się) to get involved <angażować =angażować
pomnik 24 monument
zawrzeć 218 to conclude (a deal); to include =zawierać
literatura 20 literature
egzamin 4 exam, examination
codzienny 0 daily, everyday <dzień
pozbawić 25 to deprive (of something) =pozbawiać
znaczny 3 considerable, substantial <znak
ostry 293 sharp; hot, spicy; severe, acute
jajo 200 egg; testicle (informal)
cudowny 3 wonderful, marvellous; miraculous <cud
promocja 1 special offer; promotion <promować
nos 74 nose
gej 59 gay man
panować 27 to rule, to reign; to prevail <pan
krzyż 48 cross; lower back
ślad 23 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
poradzić 142 to advise; (sobie) to cope, to manage <radzić =radzić
imigrant 42 immigrant <imigrować
gorący 393 hot; ardent, heartfelt
rzucać 2 to throw; to give up, to quit, to leave <rzucić =rzucić
zima 6 winter
skazać 77 to sentence, to condemn (to: na) =skazywać
rezultat 8 result, outcome
Paryż 175 Paris
strzelać 12 to shoot, to fire <strzelić =strzelić
poruszać 2 to move; to raise (a subject) <poruszyć =poruszyć
kontrolować 9 to check, to control <kontrola =skontrolować
rewolucja 1 revolution
skupić 25 to gather, to focus; (się) to concentrate =skupiać
przyznawać 160 to admit; to award, to grant; (się) to own up <przyznać =przyznać
dłoń 386 hand, palm
kwota 18 amount, sum (of money); quota
wstyd 23 shame, embarrassment
przedsiębiorca 41 entrepreneur, business owner
plecy 114 back (of the body)
szczególny 3 special, particular <szczegół
obywatelski 11 civic, civil, citizen’s <obywatel
sugerować 9 to suggest, to imply =zasugerować
rocznica 28 anniversary <roczny
Jacek 61 a man’s name
karny 3 penal, criminal; penalty- (in football) <kara
fabryka 19 factory
gracz 37 player <grać
ciemny 3 dark; (informal) dim, ignorant
tajemnica 28 secret, mystery <tajemny
głęboki 400 deep, profound
różnić 307 to make different; (się) to differ (from: od) <różny
postawa 6 attitude, stance; posture <postawić
pusty 79 empty, hollow
szereg 14 row, series; a number (of)
przerwać 95 to interrupt, to break off, to stop <rwać =przerywać
działacz 37 activist; (party, sports) official <działać
zasięg 14 range, reach, coverage; (phone) signal <sięgać
dźwięk 14 sound
wiązać 573 to tie, to bind; (się) to be linked (with: z) =związać
uciekać 12 to run away, to escape, to flee <uciec =uciec
cudo 366 a marvel, a beauty <cud
wielkość 10 size, magnitude; greatness <wielki
rządowy 0 government, governmental <rząd
humor 22 humour; mood
zarzut 8 charge, accusation, objection <zarzucić
polecić 40 to recommend; to instruct, to order =polecać
wykształcić 40 to educate, to train; to develop <kształcić =kształcić
norma 6 norm, standard
polecieć 479 to fly, to go by plane; to rush off <lecieć =lecieć
port 8 port, harbour
towarzyszyć 64 to accompany, to go with <towarzysz
fotografia 1 photograph, photography
powiązać 77 to link, to connect, to tie together <wiązać =wiązać
dziesięć 182 ten
przyjemność 10 pleasure <przyjemny
korzyść 10 benefit, advantage
pozdrawiać 103 to greet, to send regards to <pozdrowić =pozdrowić
Moskwa 6 Moscow
mur 22 wall (of brick or stone)
news 287 news item, piece of news
trybunał 39 tribunal, court
wyzwać 95 to challenge; to call names, to insult <zwać =wyzywać
szanować 9 to respect; to look after (things) =uszanować
otrzymywać 30 to receive, to get, to obtain <otrzymać =otrzymać
solidarność 10 solidarity; (Solidarność) the trade union <solidarny
zewnętrzny 0 external, outer, outside <zewnątrz
turniej 60 tournament
ząb 608 tooth
płaca 28 pay, wages, salary <płacić
wybuch 80 explosion, outbreak, eruption <wybuchnąć
ekipa 6 team, crew
wywołać 17 to cause, to trigger; to call out <wołać =wywoływać
bywać 46 to be (at times); to go often, to visit <być
taniec 274 dance, dancing
opracować 7 to work out, to develop, to draw up <pracować =opracowywać
populacja 1 population
upadek 21 fall, collapse, downfall <upaść
most 92 bridge
ekran 4 screen
zapewniać 2 to assure; to provide, to ensure <zapewnić =zapewnić
przód 505 front
jezioro 204 lake
Śląsk 24 Silesia
wyzwanie 33 challenge <wyzwać
lotniczy 26 air, flight, aviation <lotnik
metro 204 underground, metro
Ela 255 a woman’s name <Elżbieta
przetrwać 70 to survive, to last, to endure <trwać
olimpijski 11 Olympic <olimpiada
deszcz 78 rain
setka 5 hundred, group of a hundred <sto
opowieść 10 story, tale <opowiedzieć
sygnał 39 signal; tone (on the phone)
prąd 23 electricity, current; trend
Michał 153 a first name
Azja 1 Asia
pobyt 8 stay, visit <pobyć
śmieć 619 piece of rubbish; scum (a person)
zwolennik 16 supporter, follower, advocate
niezły 447 not bad, pretty good <zły
kredyt 8 loan, credit
powstrzymać 17 to stop, to hold back, to restrain <wstrzymać =powstrzymywać
kochanie 33 darling, love <kochać
mylić 149 to confuse, mix up; (się) to be wrong =pomylić
obrazek 44 small picture, illustration <obraz
cywilny 0 civil, civilian <cywil
konieczny 3 necessary, essential
potwierdzać 2 to confirm <potwierdzić =potwierdzić
straż 86 guard, watch; (fire) brigade
wybrzeże 102 coast, seaside, shore <brzeg
atmosfera 20 atmosphere
owoc 60 fruit
Katowice 172 Katowice (a city)
zdolność 10 ability, capacity, talent <zdolny
pilot 42 pilot; tour guide; remote control
scenariusz 48 script, screenplay; scenario <scena
uratować 7 to save, to rescue <ratować =ratować
mail 432 email
łamać 151 to break, to fracture; to violate =złamać
okoliczność 10 circumstance <okoliczny
informować 9 to inform =poinformować
rozdział 39 chapter; separation, division <rozdzielić
atakować 9 to attack <atak =zaatakować
aktualny 3 current, up to date, valid
narzekać 12 to complain (about: na), moan
blok 14 block; block of flats; pad (of paper)
rozwinąć 111 to develop; to unroll, to unfold =rozwijać
kręcić 157 to turn, spin; to shoot (a film) =zakręcić
żądać 2 to demand =zażądać
istota 18 essence; being, creature
klasyczny 3 classical, classic <klasyka
odwołać 17 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać
objąć 214 to hug; to include; to take over (a post) =obejmować
drobny 3 small, fine; minor
spadek 21 fall, drop; inheritance <spaść
przebywać 12 to stay, to be (in a place) <przebyć
porozumieć 483 (się) to reach an agreement, to communicate <rozumieć =porozumiewać
więzień 574 prisoner <więzić
złamać 126 to break, to fracture; to violate <łamać =łamać
paliwo 15 fuel <palić
ojczyzna 186 homeland, native country <ojciec
Robert 306 a first name
kadencja 1 term of office
agent 42 agent; spy, secret agent
informacyjny 0 information-, news- <informacja
specjalista 54 specialist, expert <specjalny
skok 14 jump, leap; heist <skoczyć
środkowy 0 middle, central <środek
argument 8 argument, reason (for or against)
grozić 396 to threaten <groza =zagrozić
współpracować 27 to cooperate, to work together <pracować
obawiać 113 (się) to be afraid, fear
Dania 1 Denmark
twierdza 28 fortress, stronghold
spadać 12 to fall, to drop, to go down <spaść =spaść
wizja 1 vision
kupa 6 heap, pile; poo
negatywny 0 negative
kontynuować 9 to continue, to carry on with
produkować 9 to produce, to make, to manufacture =wyprodukować
popełnić 47 to commit (a crime), to make (a mistake) <pełnić =popełniać
uszkodzić 34 to damage, to injure <szkodzić =uszkadzać
wiatr 565 wind
towar 22 goods, product, commodity
ludowy 0 folk, people’s <lud
kojarzyć 58 to associate; to know, to recognise =skojarzyć
nauczać 2 to teach (formal) <nauczyć =nauczyć
umożliwiać 12 to enable, to make possible <umożliwić =umożliwić
odzyskać 17 to recover, to regain, to get back <zyskać =odzyskiwać
dział 39 department, section
piłkarz 37 footballer <piłka
realizacja 1 carrying out, implementation, execution <realizować
kadra 20 staff, personnel; national team
kilkanaście 272 a dozen or so (11 to 19) <kilka
powieść 10 novel <powiedzieć
konstrukcja 1 construction, structure <konstruować
Janusz 59 a man’s name
koleś 418 bloke, dude; mate <kolega
zysk 14 profit, gain <zyskać
pałac 60 palace
tłum 4 crowd
wideo 55 video
narkotyk 14 (illegal) drug, narcotic
szczególność 10 (w szczególności) in particular <szczególny
video 165 video
kapitan 43 captain
wychować 17 to bring up, to raise <chować =wychowywać
oficer 104 officer (military, police)
spokojny 3 calm, quiet, peaceful <spokój
wytłumaczyć 13 to explain, to account for <tłumaczyć =tłumaczyć
wyraz 4 word; expression <wyrazić
morderstwo 15 murder <morderca
obrońca 41 defender; defence lawyer <obronić
obowiązywać 289 to be in force, be binding, apply <wiązać
wioska 5 (small) village <wieś
przeciwny 3 opposite, contrary; opposed, against <przeciw
prasa 6 the press; (printing) press
bitwa 345 battle <bić
Indie 202 India
zaatakować 7 to attack <atakować =atakować
porażka 5 defeat, failure <porazić
koszulka 5 T-shirt, sports shirt <koszula
prośba 497 request, plea <prosić
Węgry 587 Hungary <Węgier
Tomasz 98 a first name
ratować 9 to save, to rescue =uratować
Australia 1 Australia
zestawić 25 to put together; to compare <stawiać =zestawiać
ścieżka 5 path, track
węgiel 586 coal; carbon
spędzać 2 to spend (time) <spędzić =spędzić
popularność 10 popularity <popularny
wezwać 95 to summon, to call <zwać =wzywać
Meksyk 14 Mexico; Mexico City
wizerunek 21 image, likeness
poinformować 7 to inform <informować =informować
Krzysztof 43 a first name
wyrażać 2 to express <wyrazić =wyrazić
zabezpieczyć 13 to protect, to secure, to safeguard <bezpieczny =zabezpieczać
matematyka 19 mathematics, maths
późny 3 late
odległość 10 distance <odległy
opierać 2 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć
zastąpić 25 to replace, to stand in for <stąpać =zastępować
trwały 109 lasting, durable, permanent <trwać
kilometr 76 kilometre <metr
wątpić 167 to doubt, to have doubts (about: w) =zwątpić
Wisła 572 the Vistula (a river)
wybaczyć 13 to forgive, to excuse =wybaczać
sektor 76 sector
mieszać 2 to mix, stir; (się) to meddle (in: do) =wymieszać
wyłączyć 13 to switch off, to turn off; to exclude <łączyć =wyłączać
grafika 19 graphics, graphic art; print
terytorium 52 territory
komunistyczny 0 communist <komunista
tablica 28 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
uprawiać 2 to grow (crops); to do (a sport)
przekazywać 30 to pass on, to hand over, to convey <przekazać =przekazać
rozmiar 22 size, dimension, extent <miara
wyborca 41 voter <wybory
konkurencja 1 competition, rivals; event (in sport) <konkurować
pojedynczy 26 single, individual; singular <jeden
zwrot 8 return, refund; turn; phrase <zwrócić
spełniać 2 to fulfil, to satisfy; (się) to come true <spełnić =spełnić
modlitwa 6 prayer <modlić
prokurator 36 public prosecutor
księżyc 175 moon
kluczowy 0 key, crucial <klucz
bramka 5 goal (in sport); small gate <brama
poprawa 6 improvement <poprawić
powołać 17 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać
ranny 3 wounded, injured; morning <rana
zestaw 4 set, kit, combination <zestawić
śledzić 90 to follow, to track, to spy on <ślad
żydowski 11 Jewish <Żyd
masowy 0 mass, large-scale <masa
spalić 35 to burn, to burn down <palić =spalać
rysunek 21 drawing <rysować
rzeczpospolita 521 republic (mainly of Poland), commonwealth <rzecz
zwycięzca 41 winner, victor <zwyciężyć
generał 153 general (an army officer)
tor 22 track, lane; path, course
ukazać 77 to show, to reveal; (się) to appear =ukazywać
plakat 8 poster
finał 39 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
wskazać 77 to point to, to point out, to indicate =wskazywać
wypełnić 47 to fill, to fill in; to fulfil <pełny =wypełniać
udowodnić 47 to prove <dowód =udowadniać
cisza 28 silence, quiet <cichy
twardy 247 hard, tough, firm
brzeg 14 edge; shore, (river) bank
Anglia 1 England
wycofać 17 to withdraw, to pull out <cofać =wycofywać
aktywność 10 activity, being active <aktywny
budzić 90 to wake, to arouse; (się) to wake up =obudzić
skuteczny 3 effective <skutek
Grecja 1 Greece
reprezentacja 1 (national) team; representation <reprezentować
smak 14 taste, flavour
zmęczyć 13 to tire; (się) to get tired <męczyć =męczyć
czwartek 21 Thursday <czwarty
bajka 5 fairy tale, fable; (children’s) cartoon
aparat 8 camera; apparatus; (dental) brace
podwójny 0 double, twofold <dwa
odrzucić 40 to reject, to turn down; to throw back <rzucić =odrzucać
talent 8 talent, gift
puchar 22 cup (a trophy), goblet
wygrywać 2 to win <wygrać =wygrać
rozkaz 4 order, command <rozkazać
tragedia 1 tragedy
podziać 474 to mislay; (się) to get to, to vanish =podziewać
ukończyć 13 to finish, to complete <kończyć =kończyć
kłamać 426 to lie, tell lies =skłamać
zapominać 38 to forget <zapomnieć =zapomnieć
organizator 36 organiser <organizować
zamiana 6 exchange, swap, conversion <zamienić
Julia 1 a first name
pokaz 4 show, display, demonstration <pokazać
bomba 6 bomb
Rosjanin 148 Russian (a man) <Rosja
Jarosław 43 a man’s name
przerażać 116 to terrify, to scare, to horrify <przerazić =przerazić
skorzystać 70 to use, to take advantage (of: z) <korzystać =korzystać
śledztwo 15 investigation, inquiry <śledzić
kolano 15 knee
udzielać 2 to give, to grant (advice, permission) <udzielić =udzielić
komputerowy 0 computer- <komputer
dowolny 3 any (you like), free, arbitrary <wola
sekcja 1 section, department; post-mortem
spór 65 dispute, argument <spierać
Lech 98 a man’s name
kodeks 4 code (of laws or rules)
reguła 122 rule, principle
Szwecja 1 Sweden
procedura 20 procedure
zabójstwo 15 murder, killing, homicide <zabójca
Białoruś 243 Belarus
opłata 18 fee, charge <opłacić
finansować 9 to finance, to fund <finanse =sfinansować
uśmiech 80 smile <uśmiechnąć
dziki 383 wild, savage
Berlin 74 Berlin
zyskać 17 to gain, to win; to profit =zyskiwać
opór 65 resistance, opposition <oprzeć
podlegać 12 to be subject to, to come under
lina 6 rope, cable
fizyka 19 physics
obsługa 49 service, staff; operation (of a machine) <obsługiwać
mieścić 436 to have room for; (się) to fit, be located =zmieścić
przywódca 41 leader
mechanizm 4 mechanism
dolny 0 lower, bottom <dół
nieważny 3 unimportant; invalid <ważny
żółty 112 yellow
zależność 10 dependence, relationship <zależny
padać 12 to fall; to rain, to snow <paść =paść
ciepło 108 warmth, heat <ciepły
wyścig 14 race <ścigać
debata 18 debate
skrzydło 108 wing
zasób 174 resource, stock, supply
paczka 5 parcel, packet; group of friends <paka
nielegalny 3 illegal <legalny
ograniczać 2 to limit, to restrict, to reduce <ograniczyć =ograniczyć
sądowy 0 court-, judicial, legal <sąd
sięgać 12 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciwieństwo 15 opposite, contrast <przeciwny
medycyna 6 medicine (the science)
warsztat 8 workshop; (repair) garage
wydawnictwo 15 publishing house, publisher <wydawać
stadion 4 stadium
zawiesić 96 to hang up; to suspend <wieszać =zawieszać
cyfrowy 0 digital <cyfra
turystyczny 0 tourist-, for tourists <turysta
Szczecin 74 Szczecin (a port city)
zamordować 7 to murder <mordować =mordować
motyw 4 motive; motif, theme
wystawić 25 to put out; to exhibit, to stage; to issue <stawiać =wystawiać
muzułmanin 286 Muslim
rasa 6 race (of people); breed
wada 29 fault, defect, drawback
przygotowywać 30 to prepare, to get ready <przygotować =przygotować
ruszać 2 to set off, to start; to move, to touch <ruszyć =ruszyć
samobójstwo 15 suicide <samobójca
burmistrz 98 mayor (of a town)
uniknąć 135 to avoid, to escape =unikać
głupota 18 stupidity, foolishness <głupi
moda 89 fashion
wnętrze 56 interior, inside
izba 6 chamber, house (of parliament); room
wierny 3 faithful, loyal <wiara
zastanowić 597 to make (someone) think; (się) to think over =zastanawiać
ostateczny 3 final, ultimate <ostatek
powrócić 300 to return, to come back <wrócić =powracać
napiąć 440 to tighten, tense <piąć =napinać
obawa 6 fear, concern <obawiać
przekaz 4 message, communication; money order <przekazać
finanse 253 finance, finances
zbliżać 12 to bring closer; (się) to approach <zbliżyć =zbliżyć
realny 3 real, actual; realistic, feasible
spodnie 172 trousers
odwaga 49 courage, bravery <odważyć
widz 98 viewer, spectator <widzieć
mucha 191 fly (an insect); bow tie
rozpoczynać 2 to begin, to start <rozpocząć =rozpocząć
spodobać 143 (się) to appeal (to), to be liked <podobać =podobać
emerytura 20 pension, retirement <emeryt
infrastruktura 20 infrastructure <struktura
fałszywy 32 false, fake; insincere <fałsz
skomplikować 7 to complicate <komplikować =komplikować
dostarczać 2 to deliver, to supply, to provide <dostarczyć =dostarczyć
redaktor 36 editor, journalist <redagować
aborcja 1 abortion
aspekt 8 aspect
książę 423 prince, duke
Brazylia 1 Brazil
show 184 show, spectacle
minimalny 0 minimal, minimum <minimum
złapać 126 to catch, to grab <łapać =łapać
piąty 57 fifth <pięć
żałować 119 to regret, to be sorry (for); to begrudge <żal =pożałować
przekroczyć 13 to cross, to exceed, to go beyond <kroczyć =przekraczać
trening 14 training, practice, workout <trenować
kulturowy 0 cultural (heritage, differences) <kultura
mandat 8 fine, (parking) ticket; seat in parliament
cień 91 shadow, shade
wtorek 21 Tuesday
górny 3 upper, top <góra
grób 174 grave, tomb
zbrojny 0 armed, military <zbroja
sztuczny 3 artificial, fake, false <sztuka
paść 140 to fall, to drop; to be said, to be heard =padać
doczekać 70 to live to see; (się) to wait and finally get <czekać
logo 55 logo
rodzić 90 to give birth (to); (się) to be born =urodzić
Holandia 1 the Netherlands, Holland
gorąco 260 heat; hot (of weather), warmly <gorący
tożsamość 10 identity <tożsamy
utrata 18 loss <utracić
powyższy 100 the above, given above <powyżej
chemiczny 0 chemical <chemia
zablokować 7 to block, to jam, to lock <blokować =blokować
gen 4 gene
burza 28 storm, thunderstorm
kulturalny 3 cultural; cultured, well-mannered <kultura
zdrowotny 0 health, health-related <zdrowie
łazienka 5 bathroom <łaźnia
kłopot 8 trouble, problem
słynny 3 famous, renowned <słynąć
placówka 5 institution, facility; (diplomatic) post
info 55 info <informacja
okej 456 OK, fine
Grzegorz 59 a man’s name
kontrakt 8 contract
Lublin 74 Lublin (a city in eastern Poland)
wiersz 48 poem, verse; line (of text)
zarejestrować 7 to register, to record <rejestrować =rejestrować
pizza 28 pizza
Korea 1 Korea
filozofia 1 philosophy
porozmawiać 70 to talk, to have a talk <rozmawiać =rozmawiać
publikować 9 to publish =opublikować
osiedle 219 housing estate, settlement <osiedlić
grunt 8 ground, land, soil
doskonały 109 perfect, excellent
Turcja 1 Turkey
danie 33 dish, course (of a meal)
wieczny 0 eternal, everlasting <wiek
litera 20 letter (of the alphabet)
niezwykły 123 unusual, extraordinary <zwykły
kula 1 ball (sphere); bullet; crutch
nóż 448 knife
krytyk 16 critic, reviewer <krytyka
rozszerzyć 13 to widen, to extend, to expand <szerzyć =rozszerzać
kieszeń 156 pocket
szlak 14 trail, route
butelka 5 bottle
szczery 541 sincere, honest, frank
pomieścić 71 to hold, to accommodate, to fit <mieścić =mieścić
przebieg 14 course (of events); mileage (of a car) <przebiegać
znaczący 26 significant, meaningful <znaczyć
strój 94 outfit, dress, costume
trend 23 trend
jesień 156 autumn
dal 195 the distance; (skok w dal) long jump
bzdura 20 nonsense, rubbish
anioł 341 angel
branża 28 industry, line of business
faza 6 phase, stage
czyn 4 act, deed, action <czynić
baba 6 (often rude) woman, old woman
literacki 11 literary <literatura
żal 60 regret, sorrow; grudge
biskup 66 bishop
komentować 9 to comment on =skomentować
uroczystość 10 ceremony, celebration <uroczysty
przyjazny 502 friendly <przyjaźń
Marcin 43 a first name
skrót 8 abbreviation; short cut; summary <skrócić
dostarczyć 13 to deliver, to supply, to provide =dostarczać
modlić 438 (się) to pray =pomodlić
psychiczny 0 mental, psychological <psychika
zachęcać 2 to encourage <zachęcić =zachęcić
brama 6 gate, gateway
panna 221 unmarried woman, Miss; (panna młoda) bride <pan
nota 18 mark, score; (diplomatic) note
potężny 3 powerful, mighty; huge <potęga
niezbędny 3 essential, indispensable <zbędny
zaproponować 7 to suggest, to propose, to offer <proponować =proponować
księżniczka 5 princess <książę
arabski 11 Arab, Arabic <Arab
tajny 3 secret, classified
przyjaźń 156 friendship
obrażać 2 to offend; (się) to take offence (at: na) <obrazić =obrazić
ciągły 75 constant, continuous <ciągnąć
protestować 27 to protest <protest =zaprotestować
Syria 1 Syria
prasowy 0 press (conference, officer) <prasa
podkreślać 2 to emphasise, to stress; to underline <podkreślić =podkreślić
kolekcja 1 collection
cytat 8 quotation, quote <cytować
pożar 22 fire, blaze <żar
świeży 622 fresh, recent
top 4 top (clothing); top (of a ranking)
wysiłek 21 effort, exertion <wysilić
posiłek 21 meal <posilić
barwa 6 colour, shade; tone (of a voice)
ciasto 360 cake; dough, pastry
pasażer 104 passenger
prezydencki 11 presidential <prezydent
duma 6 pride
konieczność 10 necessity, need <konieczny
wirus 130 virus
gospodarstwo 15 farm; household <gospodarz
nastrój 94 mood, atmosphere <nastroić
królewski 11 royal, king’s <król
autorka 5 author (a woman) <autor
topić 131 to drown, to sink; to melt =utopić
gram 74 gram
departament 8 department (of a ministry)
potencjalny 0 potential <potencjał
odwiedzać 2 to visit <odwiedzić =odwiedzić
śmiech 80 laughter, laugh <śmiać
przygoda 89 adventure
godny 3 worthy, dignified
kąt 279 corner; angle
propaganda 29 propaganda
szok 14 shock
legenda 29 legend; key (to a map)
przyjaźnić 503 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić
tempo 15 pace, speed, tempo
cal 105 inch
narodzić 34 (się) to be born, arise <rodzić =rodzić
laska 5 walking stick, cane; babe (slang)
islam 4 Islam
udzielić 35 to give, to grant (advice, permission) <dzielić =udzielać
Kanada 29 Canada
towarzysz 37 companion; comrade
gwałt 8 rape; violence
przewaga 49 advantage, lead, superiority <przeważyć
autorstwo 15 authorship <autor
oprogramowanie 33 software <program
przemysłowy 0 industrial <przemysł
znajomość 10 knowledge; acquaintance <znajomy
maska 5 mask; bonnet (of a car)
wyobrażać 2 to imagine (with: sobie); to depict <wyobrazić =wyobrazić
majątek 21 property, estate, fortune <mieć
obserwacja 1 observation <obserwować
wyjaśniać 2 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić
wykazać 77 to show, to demonstrate, to prove =wykazywać
wynagrodzić 34 to reward, to compensate, to make up for <nagrodzić =wynagradzać
kopia 1 copy
chłop 359 peasant; (informal) guy, bloke
magiczny 0 magic, magical <magia
globalny 0 global, worldwide <glob
miasteczko 67 small town <miasto
wieża 28 tower; rook (in chess)
zamieszkać 17 to settle, to move in, to come to live <mieszkać =mieszkać
trzeć 684 to rub, to grate =zetrzeć
szary 177 grey; drab, ordinary
pokład 23 deck; (na pokładzie) on board; (coal) seam
dziewięć 182 nine
sms 527 text message
trafiać 12 to hit (a target); to get to, to end up <trafić =trafić
definicja 1 definition <definiować
ciśnienie 33 pressure, blood pressure <cisnąć
okropny 3 terrible, awful, horrible
ucieczka 5 escape, flight <uciec
ekonomia 1 economics
zrezygnować 7 to give up, to resign (from: z) <rezygnować =rezygnować
funkcjonariusz 37 officer (of the police or a similar service) <funkcja
grzech 80 sin
Stanisław 43 a first name
fotograf 43 photographer <fotografia
elektroniczny 0 electronic <elektronika
postęp 4 progress, advance <postępować
powtórzyć 13 to repeat; to revise (for a test) =powtarzać
dokładny 3 exact, precise; thorough
koncepcja 1 concept, idea, plan
nastawić 25 to set, adjust; to put on (to cook) <stawiać =nastawiać
dorosnąć 374 to grow up, to become an adult <rosnąć =dorastać
unikać 2 to avoid <uniknąć =uniknąć
chrześcijański 11 Christian <chrześcijanin
turysta 54 tourist
wyrzucić 40 to throw out, to throw away; to sack <rzucić =wyrzucać
ująć 115 to grasp, to capture; to put (in words) =ujmować
dwór 65 manor house; court; (na dworze) outside
ubezpieczyć 13 to insure <bezpieczny =ubezpieczać
kompleks 4 complex
niespodzianka 5 surprise <spodziewać
strzał 39 shot <strzelić
załoga 298 crew, staff, workforce
odmiana 6 variety, kind; change; inflection <odmienić
Józef 43 a first name
prokuratura 20 public prosecutor’s office <prokurator
gratulacje 202 congratulations <gratulować
rzecznik 16 spokesperson; ombudsman, advocate
podłoga 298 floor
pozbyć 223 (się) to get rid of <zbyć =pozbywać
klatka 5 cage; stairwell; frame (of a film)
rzut 8 throw, shot, (free, corner) kick <rzucić
podatkowy 0 tax, fiscal <podatek
emisja 1 emission; broadcast; issue (of shares) <emitować
zetrzeć 603 to wipe off, to rub out; to grate <trzeć =ścierać
koalicja 1 coalition
złodziej 610 thief
bateria 1 battery; mixer tap
wrogi 197 hostile, enemy <wróg
front 8 front, front line
wzrok 14 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
administracyjny 0 administrative <administracja
wzrosnąć 321 to grow, to increase, to rise <rosnąć =wzrastać
osobowy 0 personal; passenger (car, train) <osoba
Włoch 194 Italian (a man)
żreć 625 to scoff, to gobble; to eat (of animals) =zeżreć
dotknąć 121 to touch; to affect, to hurt <tknąć =dotykać
dążyć 64 to strive (for: do), to aim (at: do)
stawka 5 rate (of pay or tax); stake <stawiać
pośrednictwo 15 mediation, agency; (za pośrednictwem) via <pośrednik
śnieg 14 snow
honor 22 honour
wyznać 70 to confess, to admit <znać =wyznawać
basen 4 swimming pool; basin (of a river)
wątek 21 thread, plot, strand
róg 227 corner; horn
krąg 421 circle, ring
tematyka 19 subject matter, themes <temat
terapia 1 therapy, treatment
miliard 282 billion (a thousand million)
toczyć 58 to roll; to wage (war); (się) to go on =potoczyć
chrześcijanin 148 a Christian
rekord 23 record (best result)
budowlany 0 building (as in building site) <budowla
uczynić 69 to make, to do (formal) <czynić =czynić
naprawić 25 to repair, mend, fix =naprawiać
jajko 67 egg <jajo
piętro 145 floor, storey
objaw 4 symptom, sign <objawić
przywrócić 40 to restore, to bring back <wrócić =przywracać
depresja 1 depression
okręg 14 district; (electoral) constituency <krąg
grecki 11 Greek <Grecja
Franciszek 61 a man’s name
trudność 10 difficulty <trudny
wyprawa 6 expedition, trip <wyprawić
telewizor 76 television set, TV <telewizja
kradzież 86 theft, stealing <kraść
zostawiać 2 to leave, to leave behind <zostawić =zostawić
przyroda 89 nature, the natural world
autorski 11 author’s, copyright; original <autor
pierś 263 breast, chest
metal 45 metal; heavy-metal fan (slang)
odpady 114 waste, refuse <odpadać
dowódca 41 commander <dowodzić
lokalizacja 1 location, site; locating <lokalizować
ufać 12 to trust =zaufać
msza 210 mass (in church)
nadzór 65 supervision, oversight
zabieg 14 (medical) procedure, treatment; effort <zabiegać
zapach 80 smell, scent, fragrance <pachnieć
przeć 501 to push, to press (for: do)
wymieniać 2 to exchange, to replace; to list, to name <wymienić =wymienić
lektura 20 reading; set book (at school)
prezentacja 1 presentation <prezentować
charakterystyczny 3 characteristic, typical (of: dla) <charakter
matura 20 final secondary-school exam
dostawa 6 delivery, supply <dostawić
ogarnąć 121 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać
ujawnić 47 to reveal, to disclose <jawny =ujawniać
działka 5 plot of land, allotment <dział
kibic 59 fan, supporter (of a team)
gabinet 8 office, study; doctor’s surgery; cabinet
ludzkość 10 humanity, mankind <ludzki
kilkadziesiąt 413 several dozen (20 to 99) <kilka
kopać 151 to dig; to kick =wykopać
krytykować 9 to criticise <krytyka =skrytykować
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 99 the Czech Republic, Czechia; Bohemia
zobowiązać 77 to oblige, to commit; (się) to undertake =zobowiązywać
ocean 4 ocean
targ 14 market; (in the plural) trade fair
uruchomić 25 to start (up), to launch <ruchomy =uruchamiać
kongres 4 congress, convention
obydwa 451 both <dwa
drogowy 0 road (as in road sign), traffic <droga
dziura 20 hole
życiowy 0 life, of life; practical, down-to-earth <życie
elektrownia 31 power station, power plant <elektryczny
uprawnić 47 to entitle, to authorise <prawo =uprawniać
bar 22 bar, snack bar
kapitał 39 capital (money)
dolina 6 valley <dół
kosmiczny 0 space, cosmic <kosmos
zlecić 40 to commission, to assign, to order (work) =zlecać
zapalić 35 to light, to switch on; to have a smoke <palić =zapalać
adwokat 42 lawyer, barrister
realizować 9 to carry out, to implement, to fulfil <realny =zrealizować
rzeczywisty 79 real, actual <rzecz
inteligentny 3 intelligent, clever <inteligencja
runda 29 round (in sport, of talks)
oznaczyć 13 to mark, to label, to tag <znaczyć =oznaczać
drewniany 0 wooden <drewno
blokować 9 to block, to obstruct =zablokować
uchwała 122 resolution (a formal decision) <uchwalić
sukienka 5 dress <suknia
dekada 29 decade
regulacja 1 regulation, adjustment <regulować
Jerzy 405 a first name
rejestr 22 register, record
kompletny 3 complete, total <komplet
obietnica 28 promise <obiecać
wskaźnik 24 indicator, pointer; index, rate <wskazać
łza 614 tear, teardrop
cmentarz 48 cemetery, graveyard
ranking 14 ranking, league table
nominacja 1 nomination, appointment <nominować
edukacyjny 0 educational <edukacja
dziedzictwo 15 heritage, legacy, inheritance <dziedzic
porwać 95 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
przewidywać 30 to predict, to foresee; to provide for <przewidzieć =przewidzieć
substancja 1 substance
nacisk 14 pressure; emphasis, stress <naciskać
skupiać 12 to gather, to focus; (się) to concentrate <skupić =skupić
plik 14 (computer) file; bundle, wad
ekologiczny 0 ecological, eco-friendly, organic <ekologia
prać 494 to wash (clothes) =wyprać
rejestracja 1 registration; reception (at a clinic) <rejestrować
gdański 11 of Gdańsk <Gdańsk
radiowy 0 radio <radio
reżyser 36 (film, theatre) director
sekretarz 37 secretary (of an organisation, of state)
usuwać 2 to remove, to delete <usunąć =usunąć
dialog 14 dialogue
lew 85 lion
przekraczać 2 to cross, to exceed, to go beyond <przekroczyć =przekroczyć
wybitny 3 outstanding, eminent, distinguished <wybić
deklaracja 1 declaration, statement; (tax) return <deklarować
wzmocnić 47 to strengthen, to reinforce <mocny =wzmacniać
Rzym 4 Rome
rozgrywka 5 game, contest; (rozgrywki) league matches <rozgrywać
willa 1 villa, detached house
przestrzegać 2 to obey, to observe (rules); to warn <przestrzec
zwiększać 2 to increase <zwiększyć =zwiększyć
warstwa 6 layer; (social) class
dokonywać 30 to accomplish, to carry out, to make <dokonać =dokonać
łapać 151 to catch, to grab =złapać
licencja 1 licence
malować 9 to paint; (się) to put on make-up =namalować
parafia 1 parish
konstytucyjny 0 constitutional <konstytucja
pasek 44 belt, strap; stripe, strip <pas
parlamentarny 0 parliamentary <parlament
dwadzieścia 630 twenty
morderca 41 murderer, killer <mordować
uroczy 26 charming, lovely <urok
suchy 536 dry
uzasadnić 47 to justify, to give reasons for <zasada =uzasadniać
gratulować 203 to congratulate =pogratulować
odrobina 6 a little, a bit, a touch <drobny
socjalny 0 social, welfare
obiecywać 101 to promise <obiecać =obiecać
zgodny 3 consistent (with: z); harmonious, agreeable <zgoda
świnia 155 pig; swine (a person)
kółko 67 small circle; wheel; (hobby) club <koło
niewinny 3 innocent <winny
milczeć 209 to be silent, say nothing
reagować 27 to react, to respond (to: na) =zareagować
wytrzymać 70 to stand, to endure; to last, to hold out <trzymać =wytrzymywać
uwolnić 47 to free, to release <wolny =uwalniać
Mateusz 59 a first name
językowy 0 language-, linguistic <język
zaakceptować 7 to accept, to approve <akceptować =akceptować
samochodowy 0 car, motor, automotive <samochód
mem 4 meme
Egipt 8 Egypt
brzuch 189 stomach, belly
zapas 4 supply, stock, reserve
walić 149 to bang, to hit; (się) to collapse =walnąć
organizm 4 organism, body <organ
cenny 3 valuable, precious <cena
technikum 52 technical secondary school
eksperyment 8 experiment
ulec 232 to give in, to yield; to undergo =ulegać
brązowy 0 brown; bronze <brąz
pokojowy 0 peace, peaceful; room (temperature) <pokój
tyłek 44 bottom, bum <tył
czynność 10 activity, action, task <czynny
lada 29 counter (in a shop)
interpretacja 1 interpretation <interpretować
załatwić 25 to arrange, to deal with, to sort out <łatwy =załatwiać
katolik 16 Catholic (a person)
zdolny 3 able, gifted; capable (of: do)
zdobywać 2 to win, to gain, to get; to conquer <zdobyć =zdobyć
zakazać 77 to forbid, to ban <kazać =zakazywać
nastolatek 61 teenager
dramat 8 drama; tragedy
podsumować 7 to sum up, to summarise <sumować =podsumowywać
brawo 15 bravo, well done; applause
wujek 61 uncle <wuj
głód 51 hunger, famine
zawartość 10 contents, content <zawrzeć
operacyjny 0 operating, operational, surgical <operacja
przesłuchać 17 to question, to interrogate; to listen to <słuchać =przesłuchiwać
senator 523 senator <senat
łeb 612 head (of an animal); nut, head (informal)
twórczość 10 creative work, output <twórczy
zamienić 69 to exchange, to swap; to turn (into: w) =zamieniać
płacz 60 crying, weeping <płakać
ciąć 364 to cut =pociąć
krzywda 29 harm, wrong, injustice
szyja 164 neck
mniejszość 10 minority <mniejszy
dwójka 5 two, number two; pair <dwa
węgierski 11 Hungarian <Węgier
autostrada 29 motorway
uzbroić 161 to arm; to equip <zbroić =uzbrajać
udostępnić 47 to make available, to share <dostępny =udostępniać
frank 110 franc
godność 10 dignity; surname (formal) <godny
tłumić 131 to suppress, to stifle, to muffle =stłumić
nawiązywać 30 to refer (to: do); to establish (contact) <nawiązać =nawiązać
plotka 5 rumour, piece of gossip <pleść
wrzucić 40 to throw in, to drop in; to post online <rzucić =wrzucać
urlop 4 holiday, leave (from work)
ukochany 562 beloved, favourite <kochać
potencjał 39 potential
teledysk 14 music video
energetyczny 0 energy-, power- (as in energy crisis) <energetyka
poszukać 70 to look for, to have a look for <szukać =szukać
osobowość 10 personality <osobowy
spytać 17 to ask <pytać =pytać
samotny 3 lonely, solitary, single <sam
tymczasowy 0 temporary, provisional <tymczasem
tęsknić 307 to miss, to long (for: za) =zatęsknić
Czech 194 a Czech
zegarek 44 watch, wristwatch <zegar
singiel 525 single person; single (record)
lis 261 fox; sly person
nagrywać 2 to record (sound, video) <nagrać =nagrać
ignorować 9 to ignore =zignorować
oblicze 450 face (literary); (w obliczu) in the face of
słychać 73 can be heard; (co słychać?) how are things? <słyszeć
genialny 3 brilliant, of genius <geniusz
ocenić 69 to assess, judge; to grade <cenić =oceniać
dziecięcy 26 children’s, child’s; childlike <dziecko
róża 28 rose
zgłaszać 2 to report, to submit; (się) to come forward <zgłosić =zgłosić
wilk 110 wolf
senat 8 senate, upper house of parliament
drewno 252 wood, timber
nawiązać 77 to establish (contact); to refer (to: do) <wiązać =nawiązywać
stres 4 stress
doceniać 2 to appreciate, to value <docenić =docenić
mazowiecki 11 of Mazovia (the Warsaw region) <Mazowsze
korona 6 crown; koruna, krona (currency)
obudzić 34 to wake; (się) to wake up <budzić =budzić
wojewódzki 11 provincial, of a province <wojewoda
podkreślić 35 to emphasise, to stress; to underline <kreślić =podkreślać
srebrny 0 silver, silvery <srebro
odwrócić 40 to turn away, to turn round; to reverse <wrócić =odwracać
obniżyć 13 to lower, reduce <niski =obniżać
sumienie 33 conscience
postarać 143 (się) to try, to make an effort <starać =starać
salon 4 living room, lounge; salon, showroom
remont 8 renovation, repairs, redecorating
zaprezentować 7 to present, to show <prezentować =prezentować
komiks 4 comic, comic book
kobiecy 26 feminine, female, women’s <kobieta
poeta 106 poet
dystans 166 distance; detachment, reserve
sprawca 41 perpetrator, culprit <sprawić
Wojciech 98 a first name
pogrzeb 4 funeral <pogrzebać
błagać 12 to beg, to implore
zdążyć 88 to make it in time, to have time (to do) <dążyć =zdążać
okręt 8 ship, warship
morda 29 muzzle, snout; gob (rude)
banda 29 gang, bunch
świętować 9 to celebrate <święto
Mikołaj 269 a man’s name; Santa Claus
federacja 1 federation
łapa 6 paw; hand, mitt (informal)
niepełnosprawny 0 disabled <pełnosprawny
afera 20 scandal, shady affair
akceptować 9 to accept, to approve =zaakceptować
Francuz 66 Frenchman <Francja
zrealizować 7 to carry out, to implement, to fulfil <realizować =realizować
korzeń 91 root
polować 27 to hunt (for: na) =upolować
zaplanować 7 to plan <planować =planować
sól 544 salt
moralny 3 moral
lokal 45 premises; bar, restaurant
końcowy 0 final, closing <koniec
operator 36 operator (of a machine, a camera, a network) <operować
terrorysta 54 terrorist <terror
uzależnić 47 to make dependent; (się) to get addicted <zależny =uzależniać
ugrupowanie 33 (political) group, party <grupa
dotychczasowy 0 previous, existing up to now <dotychczas
recenzja 1 review (of a book, a film)
pasja 1 passion
użytek 21 use <użyć
postrzegać 2 to perceive, to see (as: jako) <postrzec =postrzec
grono 15 group, circle (of people); bunch of grapes
zwyczaj 60 custom, habit
samodzielny 3 independent, self-reliant <sam
zabraknąć 590 to run out, to be missing <braknąć =brakować
kolorowy 32 colourful, coloured <kolor
dar 22 gift; talent
przyczynić 303 (się) to contribute (to: do) <czynić =przyczyniać
torba 549 bag
Gdynia 31 Gdynia (a port city)
dotykać 2 to touch; to affect <dotknąć =dotknąć
korporacja 1 corporation, large company
gol 258 goal (in sport)
echo 200 echo
taśma 6 tape, band; (conveyor) belt
chwalić 149 to praise; (się) to boast, to show off =pochwalić
badawczy 26 research (as in team); searching (look) <badać
obiecać 449 to promise =obiecywać
puścić 71 to let go, to release; to play (music) =puszczać
format 8 format, size
domagać 12 (się) to demand, to insist on
epoka 19 epoch, era, age
obrazić 93 to offend; (się) to take offence (at: na) <razić =obrażać
różowy 32 pink <róża
przeszkoda 89 obstacle, hindrance <przeszkodzić
wielkopolski 11 of Greater Poland (Wielkopolska) <Wielkopolska
przyjemny 3 pleasant, nice, enjoyable
kosmos 4 outer space, cosmos
akademicki 11 academic, university <akademia
pozostawić 25 to leave, to leave behind <zostawić =pozostawiać
przeciętny 3 average, ordinary, mediocre
fabuła 122 plot, story (of a film or book)
wyznaczyć 13 to set, to mark out; to appoint <znaczyć =wyznaczać
referendum 52 referendum
inspiracja 1 inspiration <inspirować
Bydgoszcz 246 Bydgoszcz (a city in Poland)
magia 1 magic
wywoływać 30 to cause, to trigger; to call out <wywołać =wywołać
serwer 76 server (computer)
tolerancja 1 tolerance <tolerować
zaznaczyć 13 to mark, to highlight; to stress <znaczyć =zaznaczać
Białystok 344 Białystok (a city in eastern Poland)
biblia 1 the Bible
naruszyć 13 to violate, breach; to disturb <ruszyć =naruszać
żałosny 107 pitiful, pathetic; miserable <żałość
likwidacja 1 closing down, liquidation, removal <likwidować
stwierdzać 2 to state; to find, to establish <stwierdzić =stwierdzić
kliknąć 135 to click <klikać =klikać
założyciel 133 founder <założyć
nieruchomość 10 property, real estate <nieruchomy
obowiązkowy 0 compulsory, obligatory <obowiązek
olej 457 oil (for cooking, for an engine)
zdołać 143 to manage (to do something)
równość 10 equality <równy
elita 18 elite
strajk 14 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 61 marshal; speaker (of parliament)
sterować 9 to steer, to control <ster
doba 147 24 hours, day and night; era
wyróżniać 2 to distinguish; (się) to stand out <wyróżnić =wyróżnić
rozpoznać 17 to recognise, to identify; to diagnose <poznać =rozpoznawać
ideologia 1 ideology
dieta 18 diet; travel allowance
opanować 7 to bring under control; to master (a skill) <panować =opanowywać
kolejowy 0 railway-, rail- <kolej
limit 8 limit
zmuszać 2 to force, to make (someone do something) <zmusić =zmusić
wyróżnić 47 to single out, to honour; (się) to stand out <różnić =wyróżniać
zbiornik 24 tank, container, reservoir <zbierać
publiczność 10 audience, spectators, the public <publiczny
nick 442 username, (online) nickname
grafik 16 graphic designer; rota, schedule (a thing) <grafika
debil 133 (insulting) moron, idiot
startować 27 to start, to take off; to compete <start =wystartować
aktualizacja 1 update, updating <aktualizować
nastolatka 5 teenager (a girl) <nastolatek
zasłużyć 13 to deserve, to earn (something: na) <służyć =zasługiwać
szalony 311 mad, crazy, wild <szaleć
profesjonalny 0 professional <profesja
podstawić 25 to put under; to substitute <stawiać =podstawiać
zmierzać 12 to head (for: do), to aim
udostępniać 2 to make available, to share <udostępnić =udostępnić
federalny 0 federal <federacja
oddychać 12 to breathe <dech =odetchnąć
zwyczajny 3 ordinary, usual, common <zwyczaj
kiepski 11 lousy, poor, bad
Karol 59 a man’s name
przysięgać 46 to swear, to vow <przysiąc =przysiąc
delikatny 3 delicate, gentle
osobny 0 separate
świątynia 155 temple, shrine <święty
lewica 28 the left (in politics) <lewy
gala 1 gala, awards ceremony
nudny 3 boring, dull <nuda
masło 265 butter
mit 8 myth
samorząd 23 local government, self-government <rząd
logika 19 logic
miecz 48 sword
rolniczy 26 agricultural, farming <rolnik
szkodliwy 32 harmful <szkodzić
medialny 0 media, media-friendly <media
wzywać 2 to call, to summon; to urge <wezwać =wezwać
komunikat 8 announcement, message <komunikować
zastępca 41 deputy, substitute, stand-in <zastępować
kalendarz 48 calendar, diary
maksymalny 0 maximum, maximal <maksimum
zerwać 95 to tear off; to pick; to break up (with: z) <rwać =zrywać
tylny 0 back, rear <tył
wyobraźnia 31 imagination <wyobrazić
rasizm 4 racism <rasa
wstydzić 288 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić
rakieta 18 rocket, missile; (tennis) racket
Aleksander 183 a man’s name
rock 110 rock (music)
interwencja 1 intervention <interweniować
rozrywka 5 entertainment, fun, pastime <rozrywać
wstęp 4 introduction; entry, admission <wstąpić
niebezpieczeństwo 15 danger <niebezpieczny
sos 4 sauce, gravy, dressing
redakcja 1 editorial office, editors; editing <redagować
zatoka 19 bay, gulf; sinus
ukraść 308 to steal <kraść =kraść
sława 6 fame; celebrity
imperium 52 empire
Donald 132 a man’s name
tajemniczy 26 mysterious <tajemnica
ginąć 390 to perish, to be killed; to get lost =zginąć
radziecki 11 Soviet <rada
agresja 1 aggression
kolacja 1 supper, evening meal
pomorski 11 Pomeranian, of Pomerania <Pomorze
Toruń 91 Toruń (a city)
obchód 51 round (of a ward); (plural) celebrations <obchodzić
doradca 41 adviser, consultant <doradzić
zdziwić 25 to surprise; (się) to be surprised <dziwić =dziwić
Aleksandra 275 a first name
cywilizacja 1 civilisation
transmisja 1 broadcast, transmission <transmitować
zaprojektować 7 to design, to plan <projektować =projektować
zaoferować 7 to offer <oferować =oferować
ustanowić 139 to establish; to set (a record) <stanowić =ustanawiać
kumpel 424 mate, pal
reprezentant 42 representative; (national) team player <reprezentować
sławny 3 famous <sława
alternatywa 6 alternative
współczuć 169 to feel sorry for, to sympathise with <czuć
zabawka 5 toy <zabawa
gitara 20 guitar
wstępny 0 preliminary, initial, introductory <wstęp
upaść 224 to fall (down), to collapse <paść =upadać
gospodarz 37 farmer; host, landlord
minimum 52 minimum, at least
strzała 122 arrow
personel 45 staff, personnel
ponowny 0 renewed, repeated <ponowić
mijać 2 to pass, go by <minąć =minąć
ukazywać 30 to show, to reveal; (się) to appear <ukazać =ukazać
szafa 6 wardrobe, cupboard
arena 6 arena; (international) stage, scene
standardowy 0 standard, usual <standard
kurczak 110 chicken <kurczę
pański 11 your (polite, to a man); lordly <pan
Łukasz 59 a first name
osiągać 2 to achieve, to reach, to attain <osiągnąć =osiągnąć
instrument 8 instrument
sprawozdanie 33 report, account <sprawa
oddalić 35 to dismiss (a claim); (się) to move away <daleki =oddalać
podejrzewać 2 to suspect
uprawa 6 cultivation, growing; crop <uprawiać
dostawca 41 supplier, provider; delivery man <dostawa
Marta 18 a first name
ego 55 ego
kolejność 10 order, sequence <kolejny
zaskakiwać 87 to surprise, to take by surprise <zaskoczyć =zaskoczyć
opuszczać 2 to leave, to abandon; to lower; to skip <opuścić =opuścić
era 20 era, age
kryterium 52 criterion
smakować 27 to taste, to taste good <smak =posmakować
dusić 198 to strangle; to stew; (się) to choke =udusić
Maciej 59 a first name
architektura 20 architecture <architekt
bój 94 battle, combat
poznawać 160 to get to know, to meet; to recognise <poznać =poznać
papieros 85 cigarette <papier
zatwierdzić 34 to approve, to confirm <twierdzić =zatwierdzać
sprzeciw 4 objection, opposition <sprzeciwić
wesele 56 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 372 devil
zbiorowy 0 collective, group <zbiór
porównywać 30 to compare <porównać =porównać
Irlandia 1 Ireland
tabletka 5 tablet, pill
zbliżyć 13 to bring closer; (się) to approach <bliski =zbliżać
sowiecki 11 Soviet (often disapproving)
motywacja 1 motivation <motywować
chmura 20 cloud
gwarantować 9 to guarantee =zagwarantować
skandal 45 scandal, outrage
popatrzyć 88 to look (at: na), to have a look <patrzyć =patrzyć
archiwum 52 archive, archives
dominować 27 to dominate, to prevail =zdominować
laptop 130 laptop
rzadki 120 rare; thin, runny, sparse
pensja 1 salary, pay
kraść 420 to steal =ukraść
zaleta 18 advantage, virtue, good point
prawdopodobny 3 probable, likely <prawda
począć 178 to begin; to conceive (a child) =poczynać
historyk 16 historian <historia
gardło 108 throat
pierścień 91 ring
prysznic 498 shower (in a bathroom)
poezja 1 poetry
starożytny 3 ancient <stary
niepokoić 444 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić
zeznać 70 to testify, to state <znać =zeznawać
Ada 29 a woman’s name
lustro 145 mirror
strzelić 35 to shoot, to fire; to score (a goal) <strzała =strzelać
inteligencja 1 intelligence; intelligentsia
awans 166 promotion, advancement
prawicowy 0 right-wing <prawica
krytyczny 3 critical <krytyka
lewicowy 0 left-wing <lewica
bieda 29 poverty; trouble
fantastyczny 3 fantastic, wonderful; imaginary
smutek 21 sadness, sorrow
pogrzebać 126 to bury; to poke about, to rummage <grzebać =grzebać
niewolnik 16 slave <niewola
Tadeusz 59 a man’s name
trójka 5 three, number three; group of three <trzy
wpadać 12 to fall in, to drop in; to run into <wpaść =wpaść
mobilny 3 mobile
biologia 1 biology
konserwatywny 0 conservative
wypadać 12 to fall out; to fall on (a day); to be proper <wypaść =wypaść
zaginąć 234 to go missing, to get lost <ginąć =ginąć
absolwent 42 graduate, former student
wystarczający 26 sufficient <wystarczyć
włączać 2 to switch on, to turn on; to include <włączyć =włączyć
łaska 19 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sondaż 78 opinion poll, survey <sondować
przyłączyć 13 to attach, to connect; (się) to join in <łączyć =przyłączać
złość 10 anger, spite <zły
posiedzieć 484 to sit for a while, to stay a while <siedzieć =siedzieć
zanieczyścić 71 to pollute, to contaminate <nieczysty =zanieczyszczać
znikać 12 to disappear, to vanish <zniknąć =zniknąć
anime 55 anime (Japanese animation)
sojusz 528 alliance
przewidzieć 500 to predict, to foresee; to provide for <widzieć =przewidywać
obrót 215 turn, rotation; turnover (of a firm) <obrócić
karać 409 to punish <kara =ukarać
kościelny 0 church, ecclesiastical <kościół
pożyczka 5 loan <pożyczyć
puszcza 28 primeval forest, wilderness
warzywo 15 vegetable
nowość 10 novelty, new product <nowy
negocjacje 202 negotiations, talks <negocjować
indyjski 11 Indian (of India) <Indie
wdzięczny 3 grateful; graceful <wdzięk
pierwotny 3 original, primary; primeval <pierwszy
koszula 1 shirt
olbrzymi 81 huge, gigantic <olbrzym
kolumna 6 column; loudspeaker
szkodzić 179 to harm, to be bad for <szkoda =zaszkodzić
radny 513 councillor <rada
pogadać 70 to have a chat <gadać =gadać
ostrzec 196 to warn (of: przed) <strzec =ostrzegać
szczegółowy 32 detailed <szczegół
gang 14 gang
zagadnienie 33 issue, question, problem
słuszny 3 right, fair, justified
transakcja 1 transaction, deal
informatyka 19 computer science, IT
Portugalia 1 Portugal
wyraźny 3 clear, distinct <wyrazić
zaliczyć 13 to pass (a course); to count (among: do) <liczyć =zaliczać
świąteczny 0 Christmas, holiday, festive <święto
skontaktować 63 to put in touch; (się) to get in touch <kontaktować =kontaktować
zabronić 69 to forbid, to ban <bronić =zabraniać
areszt 8 custody, arrest; detention centre
otaczać 2 to surround <otoczyć =otoczyć
czołg 14 tank (military) <czołgać
naprawa 6 repair <naprawić
odszkodowanie 33 compensation, damages <szkoda
młodzieżowy 0 youth, for young people <młodzież
posługiwać 222 (się) to use, to make use of <posłużyć =posłużyć
lądować 27 to land <ląd =wylądować
rudy 270 ginger, red-haired, reddish-brown
atrakcyjny 3 attractive <atrakcja
skarga 49 complaint
dziesiątka 5 ten, number ten; (plural) dozens <dziesięć
przemiana 6 transformation, change <przemienić
słownik 24 dictionary <słowo
przechowywać 30 to store, to keep <przechować =przechować
ruski 11 Russian (informal, often rude); Ruthenian <Ruś
kostka 5 cube; ankle; dice <kość
sfera 20 sphere, area
tragiczny 3 tragic <tragedia
pieśń 471 song (solemn or traditional), hymn
grosz 48 grosz (a hundredth of a zloty)
Edward 132 a man’s name
rozprawa 6 (court) hearing, trial; treatise
ścigać 2 to chase, to pursue; (się) to race
sprawować 9 to hold (power, office); (się) to behave
dysk 14 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
przestępca 41 criminal, offender <przestąpić
ubiegły 75 last, past <ubiec
Smoleńsk 24 Smolensk (a city in Russia)
głosić 198 to proclaim, to preach <głos
Stefan 43 a man’s name
władca 41 ruler, sovereign <władać
alternatywny 0 alternative <alternatywa
integracja 1 integration <integrować
Ukrainiec 317 Ukrainian (a man) <Ukraina
kolonia 1 colony; summer camp (in the plural)
żartować 119 to joke, to be kidding <żart =zażartować
komórkowy 0 mobile (of a phone); cellular, cell- <komórka
zwalczać 2 to fight, to combat <zwalczyć =zwalczyć
strażnik 16 guard, warden <straż
Kinga 49 a woman’s name
wskazówka 5 hint, tip, clue; hand (of a clock) <wskazać
męczyć 58 to tire, torment; (się) to get tired <męka =zmęczyć
pakiet 8 package, packet, bundle
szósty 62 sixth <sześć
pocisk 14 missile, shell, bullet <ciskać
orientacja 1 orientation; sense of direction <orientować
centrala 1 headquarters, head office; switchboard
łańcuch 189 chain
presja 1 pressure
Argentyna 6 Argentina
turystyka 19 tourism <turysta
technologiczny 0 technological <technologia
plemię 295 tribe
Rafał 153 a man’s name
brzydki 120 ugly; nasty, bad
Iran 4 Iran
sprzątać 2 to clean, to tidy up, to clear away =posprzątać
orzec 459 to rule, to pronounce (in court) <rzec =orzekać
legia 1 legion (as in the French Foreign Legion)
uczciwy 32 honest, fair <uczcić
zapamiętać 17 to remember, to memorise <pamiętać =zapamiętywać
poprawka 5 correction, amendment; resit (of an exam) <poprawić
umożliwić 25 to enable, to make possible <możliwy =umożliwiać
konwencja 1 convention
głodny 3 hungry <głód
bal 105 ball (a formal dance)
aktorka 5 actress <aktor
wykazywać 30 to show, to demonstrate, to prove <wykazać =wykazać
policyjny 0 police (car, officer) <policja
zepsuć 125 to break, to spoil, to ruin <psuć =psuć
kraina 6 land, region <kraj
zasilać 2 to power, to supply, to feed <zasilić =zasilić
wykluczyć 13 to exclude, to rule out <klucz =wykluczać
odmienny 0 different, dissimilar <odmienić
wirtualny 0 virtual
odpowiednik 24 equivalent, counterpart <odpowiedni
leśny 0 forest, woodland <las
dyskryminacja 1 discrimination <dyskryminować
zatrudniać 2 to employ, to hire, to take on <zatrudnić =zatrudnić
dyskutować 9 to discuss, to debate =przedyskutować
powietrzny 0 air, aerial <powietrze
próg 227 threshold, doorstep
Węgier 647 Hungarian (a man)
prześladować 9 to persecute, to harass, to haunt
sportowiec 124 sportsman, athlete <sportowy
poprawiać 2 to correct, to improve, to adjust <poprawić =poprawić
legalny 3 legal, lawful
cytować 9 to quote, to cite =zacytować
totalny 0 total, complete
liberalny 3 liberal <liberał
ambasador 339 ambassador
Irak 14 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 48 corridor, hallway
skała 122 rock, crag
grzyb 261 mushroom, fungus
brudny 3 dirty <brud
odczuwać 2 to feel, to sense <odczuć =odczuć
cola 1 cola
przywilej 60 privilege
zatytułować 118 to title, to give a title to <tytułować =tytułować
pop 4 pop (music)
górski 11 mountain-, of the mountains <góra
portret 8 portrait
junior 36 junior (in sport or a firm)
popełniać 2 to commit (a crime), to make (a mistake) <popełnić =popełnić
kontynent 8 continent
Mariusz 59 a man’s name
przyzwyczaić 304 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać
psycholog 507 psychologist <psychologia
instalacja 1 installation; wiring, pipework <instalować
składnik 24 ingredient, component <skład
cenić 356 to value, to think highly of <cena
szerokość 10 width, breadth; latitude <szeroki
górnik 16 miner <góra
zbadać 17 to examine, to investigate, to test <badać =badać
agresywny 3 aggressive <agresja
opłacać 2 to pay, to pay for; (się) to be worth it <opłacić =opłacić
Agnieszka 5 a first name
regularny 3 regular <reguła
paznokieć 467 nail (on a finger or toe)
międzyczas 4 (w międzyczasie) in the meantime <czas
priorytet 8 priority
śliczny 3 lovely, pretty
kuzyn 66 cousin
wykonawca 41 performer; contractor <wykonać
Antoni 342 a man’s name
zaliczać 2 to count (among: do); to pass, to complete <zaliczyć =zaliczyć
obsługiwać 87 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć
worek 44 sack, bag <wór
laboratorium 52 laboratory, lab
dotacja 1 subsidy, grant <dotować
rocznik 24 year group, vintage; yearbook <roczny
waluta 18 currency
domena 6 domain, field; (internet) domain
gest 92 gesture
gust 399 taste (what one likes)
ropa 6 crude oil, petroleum; pus
wózek 44 pram, pushchair; trolley; wheelchair <wóz
szaleństwo 15 madness, craze <szalony
tegoroczny 0 this year’s <rok
kontrowersyjny 0 controversial <kontrowersja
równowaga 49 balance, equilibrium <waga
podziwiać 2 to admire <dziwić
komunista 54 communist <komunizm
chętny 3 willing, eager, keen <chęć
wybudować 7 to build, to construct <budować =budować
ocalić 35 to save, rescue <cały =ocalać
przepływ 4 flow <przepływać
zagłosować 63 to vote <głosować =głosować
staw 4 pond; joint (in the body)
obwód 51 circumference; circuit; district <obwodzić
potwór 488 monster
zapoznać 17 to acquaint; (się) to get to know <poznać =zapoznawać
odważny 3 brave, courageous, bold <odwaga
kształcić 157 to educate, train <kształt =wykształcić
współpracownik 16 co-worker, associate, collaborator <pracownik
Beata 18 a woman’s name
wypuścić 71 to let out, to release; to drop <puścić =wypuszczać
biologiczny 0 biological <biologia
przedni 185 front, at the front <przód
zdrada 29 betrayal, treason; infidelity <zdradzić
łódzki 11 of Łódź <Łódź
wisieć 571 to hang
biznesowy 0 business (as in business plan) <biznes
wzgórze 56 hill <góra
Litwa 6 Lithuania
odczuć 125 to feel, to sense <czuć =odczuwać
zauważać 38 to notice; to remark, to point out <zauważyć =zauważyć
nerw 4 nerve
lać 281 to pour; to beat, thrash (informal) =nalać
kult 8 cult, worship
van 85 van, people carrier
końcówka 5 ending, final part; tip <końcowy
sprawiedliwy 32 just, fair
ukarać 561 to punish <karać =karać
ankieta 18 survey, questionnaire
statystyczny 0 statistical; average <statystyka
flota 18 fleet
docierać 12 to reach, to get (to: do) <dotrzeć =dotrzeć
stulecie 56 century; centenary <sto
Rzeszów 173 Rzeszów (a city in Poland)
marynarka 5 jacket (of a suit); navy <marynarz
pieszy 100 walking, on foot; pedestrian
intencja 1 intention
bieżący 26 current; running (water)
wygodny 3 comfortable, convenient <wygoda
sok 14 juice; sap
wczorajszy 100 yesterday’s <wczoraj
Katarzyna 6 a first name
mięsień 285 muscle <mięso
pilnować 9 to guard, to watch over, to look after <pilny =przypilnować
gromadzić 90 to gather, to collect <gromada =zgromadzić
emigracja 1 emigration, exile <emigrować
rolny 0 agricultural, farm <rola
Opole 219 Opole (a city)
czekolada 29 chocolate
naczynie 33 dish, vessel, container
wyprodukować 7 to produce, to manufacture <produkować =produkować
dopuścić 71 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać
makijaż 78 make-up
filtr 387 filter
skrajny 3 extreme; outermost <skraj
szykować 9 to prepare, to get ready =przyszykować
bankowy 0 bank (as in bank account), banking <bank
Szwajcaria 1 Switzerland
spektakl 45 performance, show, play
nagły 123 sudden, urgent
zamieszać 17 to stir, to mix; to involve (in: w) <mieszać =mieszać
trawa 6 grass
tendencja 1 tendency, trend
odciąć 453 to cut off <ciąć =odcinać
wybuchnąć 579 to explode, to erupt, to break out <buchnąć =wybuchać
dziewczę 199 girl (literary); (plural) girls
randka 5 date (a romantic meeting)
zazdrościć 599 to envy, to be jealous of <zazdrość =pozazdrościć
przekonywać 499 to persuade, to try to convince <przekonać =przekonać
wartościowy 32 valuable <wartość
Zbigniew 43 a man’s name
świadectwo 15 certificate, school report; testimony <świadek
meksykański 11 Mexican <Meksyk
figura 20 figure, shape; statue; chess piece
rozwiązywać 30 to solve; to untie; to terminate (a contract) <rozwiązać =rozwiązać
porzucić 40 to abandon, to give up, to dump <rzucić =porzucać
Bruksela 1 Brussels
antena 6 aerial, antenna; (na antenie) on air
toaleta 18 toilet
mokry 177 wet
pozostawiać 2 to leave, to leave behind <pozostawić =pozostawić
rozważać 2 to consider, to think over <rozważyć =rozważyć
nagi 197 naked, bare
obywatelstwo 15 citizenship <obywatel
surowy 32 raw; strict, severe, harsh
gubernator 36 governor
praktyczny 3 practical <praktyka
inwestor 36 investor <inwestować
rezygnacja 1 resignation, giving up <rezygnować
krawędź 208 edge, brink
prawica 28 the right (in politics) <prawy
kancelaria 1 law firm, office; chancellery
ścisły 251 strict, exact; close, tight <ścisnąć
intensywny 3 intensive, intense
Norwegia 1 Norway
konsument 42 consumer <konsumować
pita 18 pitta bread
gwarancja 1 guarantee, warranty <gwarantować
równać 46 to level, to equate; (się) to equal <równy =zrównać
deska 5 board, plank
izraelski 11 Israeli <Izrael
ambasada 29 embassy
puszczać 2 to let go, to release; to play (music) <puścić =puścić
Ryszard 132 a man’s name
tok 14 course, progress; (w toku) under way
kamienica 28 town house, old block of flats <kamień
generacja 1 generation
polka 5 polka (the dance)
tabela 1 table (of data), chart
wypłata 18 payment, pay; withdrawal <wypłacić
prywatność 10 privacy <prywatny
duchowy 0 spiritual <duch
klinika 19 clinic, teaching hospital
przypadkowy 0 accidental, chance, random <przypadek
Olsztyn 74 Olsztyn (a city in north-east Poland)
ulegać 12 to give in, to yield; to undergo <ulec =ulec
Kazimierz 269 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 45 appeal; assembly, roll call
piłkarski 11 football (match, club) <piłkarz
tron 4 throne
pojemność 10 capacity, volume <pojemny
telefoniczny 0 telephone-, by phone <telefon
miano 15 name, title (formal)
opóźnić 47 to delay, to hold up <późny =opóźniać
zupa 6 soup
burzyć 58 to demolish; to stir up <burza =zburzyć
zamieszkiwać 87 to inhabit, to live in <zamieszkać =zamieszkać
krowa 68 cow
olać 159 to ignore, to not bother with (slang) <lać =olewać
transfer 22 transfer
zezwolić 302 to permit, to allow =zezwalać
kilkaset 414 several hundred <kilka
Sara 20 a woman’s name
cenzura 20 censorship
radykalny 3 radical, drastic
lekarski 11 medical, doctor’s <lekarz
zasługa 49 merit, credit, service <zasłużyć
czołowy 0 leading, foremost; head-on <czoło
tygodnik 24 weekly (magazine) <tydzień
zabytek 21 historic building, monument, relic
kanapka 5 sandwich
organizacyjny 0 organisational <organizacja
lubelski 11 Lublin, of Lublin <Lublin
Jakub 43 a first name
instrukcja 1 instructions, manual <instruować
niepotrzebny 3 unnecessary, not needed <potrzebny
dyscyplina 6 discipline; branch (of sport, science)
zamieścić 71 to publish, to post, to place <mieścić =zamieszczać
zapobiegać 12 to prevent <zapobiec =zapobiec
suka 19 female dog; bitch (an insult)
chaos 4 chaos
piwnica 28 cellar, basement <piwo
zróżnicować 7 to differentiate, to diversify <różnicować =różnicować
dystrybucja 1 distribution <dystrybuować
niedawny 3 recent <dawny
obrzydliwy 32 disgusting, revolting <obrzydzić
honorowy 0 honorary; honourable <honor
ciekawostka 5 interesting fact, curiosity <ciekawy
wytwarzać 2 to produce, to make, to generate <wytworzyć =wytworzyć
osa 6 wasp
smoleński 11 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 28 crowd, throng, masses; (Rzesza) Reich
Joanna 6 a first name
marketing 14 marketing
zwłoka 19 delay <zwlekać
społecznościowy 0 community; social (media, networks) <społeczność
romantyczny 3 romantic
komenda 29 command; police headquarters
Kijów 173 Kyiv
ród 51 family line, clan, house
przesada 29 exaggeration, excess <przesadzić
troska 19 care, concern, worry
samorządowy 0 local-government, municipal <samorząd
okupacja 1 occupation (by an army) <okupować
zasadniczy 26 fundamental, basic, essential <zasada
oburzyć 13 to outrage; (się) to be outraged <burzyć =oburzać
miękki 120 soft
Słowacja 1 Slovakia
śmierdzieć 617 to stink, to smell bad
skuteczność 10 effectiveness <skuteczny
szyba 6 window pane, sheet of glass
Małgorzata 18 a first name
nieliczny 3 few, not many <liczny
porządny 3 decent, respectable; tidy; proper <porządek
geniusz 37 genius
płuco 200 lung
podwyżka 5 rise (in pay, in prices) <podwyższyć
rozgrywać 2 to play (a match); (się) to take place <rozegrać =rozegrać
powiadomić 25 to notify, to inform <wiadomy =powiadamiać
odsetek 44 percentage, proportion <sto
płatny 0 paid, payable, not free <płacić
badacz 37 researcher, scholar <badać
hit 8 hit, big success
katedra 20 cathedral; university department
czynny 3 active; open (of a shop) <czyn
obalić 35 to overthrow, topple; to refute <walić =obalać
tarcza 28 shield; target; dial, disc
Roman 43 a man’s name
wyzwolić 582 to liberate, to free, to release =wyzwalać
czapka 5 cap, hat
koszmar 22 nightmare
etniczny 0 ethnic
turecki 11 Turkish <Turek
portfel 105 wallet; portfolio
pistolet 8 pistol, gun
płaski 11 flat
marny 3 poor, meagre, miserable
kardynał 153 cardinal
zatrzymywać 30 to stop; to keep; to detain, to arrest <zatrzymać =zatrzymać
notatka 5 note, memo <notować
kształtować 9 to shape, form <kształt =ukształtować
formuła 122 formula, set form of words
logiczny 3 logical <logika
Austria 1 Austria
identyczny 0 identical
znakomity 112 excellent, superb, outstanding
wywodzić 90 to derive; (się) to come (from: z) <wodzić =wywieść
goły 75 naked, bare
Belgia 1 Belgium
kontynuacja 1 continuation; sequel <kontynuować
bohaterka 5 heroine; main character (a woman) <bohater
senior 36 senior citizen; senior, elder
emocjonalny 0 emotional <emocja
przetłumaczyć 13 to translate <tłumaczyć =tłumaczyć
Serbia 1 Serbia
zmierzyć 13 to measure; (się) to face, to take on <mierzyć =mierzyć
unijny 0 EU-, of the European Union <unia
Arab 43 an Arab
Barcelona 6 Barcelona
psychologiczny 0 psychological <psychologia
paszport 8 passport
protokół 171 minutes, official report; protocol
uwięzić 563 to imprison; to trap <więzić =więzić
golić 259 to shave <goły =ogolić
akcent 8 accent; stress, emphasis
czerpać 151 to draw, to get, to derive (from: z) =zaczerpnąć
Chicago 55 Chicago
okręgowy 0 district, regional <okręg
klimatyczny 0 climate-, climatic; atmospheric <klimat
specyficzny 0 peculiar, distinctive, specific
krzyk 14 shout, scream, cry <krzyczeć
egzekucja 1 execution; enforcement (of a debt) <egzekwować
brazylijski 11 Brazilian <Brazylia
projektować 9 to design, to plan <projekt =zaprojektować
team 4 team
studencki 11 student-, students’ <student
pożegnać 17 to say goodbye to <żegnać =żegnać
pudełko 67 box, small box <pudło
torebka 5 handbag; small bag, packet <torba
wypełniać 2 to fill, to fill in; to fulfil <wypełnić =wypełnić
oryginał 39 original
półka 5 shelf
oszczędność 10 saving, thrift; (oszczędności) savings <oszczędny
Madryt 8 Madrid
zbiórka 5 collection, fundraiser; assembly <zbierać
ceremonia 1 ceremony
tag 14 tag (on a web page)
homoseksualny 0 homosexual, gay <seksualny
cierpliwość 10 patience <cierpliwy
pielęgniarka 5 nurse (a woman) <pielęgnować
manipulacja 1 manipulation <manipulować
mierzyć 58 to measure; to try on; to aim (at: do) <miara =zmierzyć
szkło 313 glass (the material)
opona 6 tyre
umieszczać 2 to place, to put <umieścić =umieścić
kosz 48 basket, bin; basketball (informal)
świecić 280 to shine, to glow =zaświecić
skromny 3 modest, humble
poród 51 childbirth, labour, delivery <rodzić
oczyścić 71 to clean, to purify; to clear (of blame) <czyścić =oczyszczać
islamski 11 Islamic <islam
fotograficzny 0 photographic <fotografia
dawka 5 dose <dawać
rzymski 11 Roman <Rzym
krążyć 64 to circle, circulate, go round <krąg
przełom 4 breakthrough, turning point; turn (of a year) <przełamać
smaczny 3 tasty, delicious <smak
uniwersalny 3 universal; all-purpose
Gabriela 1 a woman’s name <Gabriel
roboczy 26 working, work; draft <robota
skrzyżować 7 to cross <krzyż =krzyżować
zareagować 63 to react, to respond <reagować =reagować
inspirować 9 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 132 a man’s name
nadzwyczajny 0 extraordinary, exceptional <zwyczajny
przodek 61 ancestor, forefather <przód
kurtka 5 jacket
parking 14 car park
powiatowy 0 county, district <powiat
Maryja 435 the Virgin Mary
mieszkalny 0 residential, for living in <mieszkać
bezrobocie 56 unemployment <robota
graniczny 0 border-, frontier- <granica
ryj 519 snout (of a pig); mug, face (rude) <ryć
bolesny 107 painful, sore <ból
wrzucać 2 to throw in, to drop in; to post online <wrzucić =wrzucić
tunel 45 tunnel
zarobek 21 earnings, pay <zarobić
Gabriel 59 Gabriel
witryna 6 website; shop window, display case
potęga 49 power, might
pogodzić 476 to reconcile; (się) to make up, to accept <godzić =godzić
porada 29 advice, consultation <poradzić
narazić 93 to expose (to: na), put at risk <razić =narażać
narodowość 10 nationality, ethnicity <narodowy
pragnienie 33 desire, wish; thirst <pragnąć
rozsądny 3 sensible, reasonable <rozsądek
serbski 11 Serbian <Serbia
duchowny 0 clergyman; clerical, of the clergy <duch
atomowy 0 atomic, nuclear <atom
opiekun 43 guardian, carer, supervisor <opieka
Kamila 408 a woman’s name <Kamil
kłócić 280 (się) to quarrel, argue =pokłócić
odgrywać 2 to play (a part), to act out <odegrać =odegrać
meta 18 finishing line, finish
wystawiać 2 to put out; to exhibit, to stage; to issue <wystawić =wystawić
zadbać 17 to take care (of: o), to see to <dbać =dbać
tlen 4 oxygen
statystyk 16 statistician <statystyka
socjalistyczny 0 socialist <socjalista
jama 6 pit, den, burrow; cavity
wąż 585 snake; hose
wypaść 140 to fall out; to turn out; to crop up <paść =wypadać
moneta 18 coin
grupowy 0 group-, collective <grupa
niedźwiedź 212 bear
dorastać 12 to grow up; to measure up (to: do) <dorosnąć =dorosnąć
krajobraz 4 landscape, scenery <obraz
uderzać 2 to hit, to strike <uderzyć =uderzyć
niepokój 445 anxiety, concern; unrest <pokój
tatuaż 78 tattoo <tatuować
rywal 133 rival
jedność 10 unity, oneness <jeden
zaawansować 7 to advance, to take further <awansować
zmniejszać 2 to reduce, to decrease <zmniejszyć =zmniejszyć
sztab 4 headquarters, (general) staff; team
masakra 20 massacre; disaster (informal)
zależny 0 dependent (on: od) <zależeć
nurt 8 current, stream; trend
wylądować 63 to land; to end up (somewhere) <lądować =lądować
sprzyjać 12 to favour, to be good for
teatralny 0 theatre-, theatrical <teatr
rywalizacja 1 rivalry, competition <rywalizować
wąski 584 narrow, tight
Artur 104 a man’s name
blokada 29 blockade, block; lock <blokować
korek 44 cork, stopper; traffic jam
pomijać 2 to leave out, to omit, to pass over <pominąć =pominąć
charakteryzować 9 to characterise; (się) to be characterised by <charakter =scharakteryzować
hymn 4 anthem, hymn
homoseksualista 54 homosexual, gay man <homoseksualny
Karolina 6 a woman’s name <Karol
panel 45 panel; panel discussion; laminate floorboard
całować 9 to kiss =pocałować
uczestnictwo 15 participation <uczestnik
regulamin 4 rules, regulations
ogłaszać 2 to announce, to declare <ogłosić =ogłosić
słabość 10 weakness <słaby
etat 8 permanent post, full-time job
swoboda 89 freedom, ease
słowacki 11 Slovak <Słowak
intelektualny 0 intellectual <intelekt
metalowy 0 metal, made of metal <metal
gniew 4 anger, wrath
gniazdo 391 nest; electric socket
Kamil 59 Kamil
autorytet 8 authority; a respected figure, role model
zdrajca 41 traitor <zdradzić
Adrian 43 a man’s name
ówczesny 137 of that time, the then <czas
odbudowa 68 rebuilding, reconstruction <odbudować
pomylić 35 to mix up; (się) to make a mistake <mylić =mylić
ewentualny 0 possible, potential
słuchawka 5 (phone) receiver, earphone, headphone <słuchać
szkolnictwo 15 education system, schools <szkolny
poniższy 100 the following, given below <poniżej
ławka 5 bench; (school) desk <ława
wrażliwy 32 sensitive (to: na)
sprzeciwić 82 (się) to oppose, to object to <przeciw =sprzeciwiać
chrześcijaństwo 15 Christianity <chrześcijanin
skrzynka 5 box, crate; letterbox, inbox <skrzynia
porno 165 porn, pornographic
oboje 236 both (a man and a woman)
minus 242 minus; drawback
dostosować 7 to adapt, to adjust (to: do) <stosować =dostosowywać
trząść 552 to shake; (się) to shiver, to tremble =zatrząść
pułkownik 16 colonel <pułk
szczebel 206 rung (of a ladder); level, rank
miłośnik 16 enthusiast, fan, lover (of something) <miłość
pozdrowić 139 to greet, to send regards to <zdrowy =pozdrawiać
Natalia 1 a woman’s name
Kongo 50 Congo
pomyłka 5 mistake; wrong number <pomylić
pochwalić 35 to praise; (się) to boast, to show off <chwalić =chwalić
stypendium 52 scholarship, grant
tkwić 315 to be stuck, to stay; to lie (in: w)
błędny 3 wrong, mistaken <błąd
egzemplarz 48 copy (of a book), specimen
rura 20 pipe, tube
zechcieć 601 to want, to be willing, to care to <chcieć =chcieć
geografia 1 geography
skakać 526 to jump, to leap, to hop <skoczyć =skoczyć
monitorować 9 to monitor <monitor
kciuk 271 thumb
Laura 20 a woman’s name
graficzny 0 graphic, graphics- <grafika
wyciąć 320 to cut out, to cut down <ciąć =wycinać
pocztowy 0 postal, post (office, van) <poczta
przebiegać 113 to go, to proceed; to run (through, across) <przebiec =przebiec
konfederacja 1 confederation, confederacy
ważyć 58 to weigh <waga =zważyć
broda 89 beard; chin
muzułmański 11 Muslim <muzułmanin
Kielce 172 Kielce (a city)
fotel 388 armchair, seat
zakazić 93 to infect, to contaminate =zakażać
skrzyżowanie 33 crossroads, junction <skrzyżować
dywan 4 carpet, rug
mechanika 19 mechanics
strategiczny 0 strategic <strategia
ciężarówka 5 lorry, truck <ciężarowy
nieprawda 29 untruth, lie; (it is) not true <prawda
juan 85 yuan (the Chinese currency)
chować 2 to hide, to put away; to bury =schować
zaszkodzić 142 to harm, to damage, to be bad for <szkodzić =szkodzić
nakaz 4 order, warrant <nakazać
składka 5 contribution, premium, membership fee <składać
pyszny 3 delicious; proud, haughty <pycha
stado 229 herd, flock
narracja 1 narration, narrative
pachnieć 462 to smell (of something), to smell nice
śmiertelny 3 fatal, deadly, mortal <śmierć
opakować 7 to wrap up <pakować
partyjny 0 party, of a political party <partia
zrozumiały 109 understandable, clear <zrozumieć
faktyczny 0 actual, real <fakt
amunicja 1 ammunition
rozwojowy 0 developmental, development <rozwój
psi 81 dog’s, canine <pies
rozczarować 7 to disappoint; (się) to be disappointed <czarować =rozczarowywać
zadziałać 70 to work, to take effect; to act <działać =działać
groźba 397 threat <grozić
czasowy 0 temporary; time (as in time zone) <czas
psychologia 1 psychology
zmienny 3 changeable, variable <zmienić
farba 6 paint, dye
odwrót 215 retreat; (na odwrót) the other way round <odwrócić
prawdopodobieństwo 15 probability, likelihood <prawdopodobny
lęk 14 fear, anxiety
dostrzec 196 to notice, to spot =dostrzegać
siódmy 0 seventh <siedem
śledczy 26 investigative; investigating officer <śledzić
absolutny 0 absolute, complete
penis 85 penis
ulga 49 relief; discount, (tax) allowance
korupcja 1 corruption
cofnąć 121 to move or take back; (się) to step back =cofać
Kalifornia 1 California
ósmy 611 eighth <osiem
strzelec 534 marksman, shooter; goalscorer <strzelać
szczepionka 5 vaccine <szczepić
terroryzm 4 terrorism <terror
sięgnąć 135 to reach (for: po; up to: do) =sięgać
mafia 1 mafia
kreatywny 3 creative <kreować
opakowanie 33 packaging, packet, wrapping <opakować
ślepy 0 blind
Henryk 154 a man’s name
wściekły 123 furious, mad; rabid <wściec
okrągły 123 round <krąg
szyć 230 to sew =uszyć
żeński 11 female, women’s; feminine <żona
narodziny 99 birth <narodzić
programować 53 to program <program =zaprogramować
patriotyczny 0 patriotic <patriota
marnować 9 to waste <marny =zmarnować
ryż 60 rice
kola 1 cola
seminarium 52 seminar; seminary (for priests)
Monika 19 a first name
podążać 12 to follow, to head (for), to proceed <podążyć =podążyć
eliminacja 1 elimination; qualifiers (in the plural) <eliminować
panika 19 panic
zlokalizować 7 to locate, to pinpoint <lokalizować =lokalizować
przedłużyć 13 to extend, to prolong, to lengthen <długi =przedłużać
gorączka 5 fever, temperature; frenzy <gorący
pustynia 155 desert <pusty
brutalny 3 brutal, violent
ładunek 21 load, cargo; (electric) charge <ładować
regulować 9 to regulate, to adjust; to settle (a bill) =uregulować
zmagać 12 (się) to struggle, to grapple (with: z)
groźny 3 dangerous, threatening <groza
dokumentacja 1 documentation, records <dokumentować
pamiętnik 24 diary, memoirs <pamiętać
ubogi 556 poor
puszka 5 tin, can
wołać 2 to call, to shout =zawołać
solidny 3 solid, sturdy; reliable
karabin 4 rifle, gun
pobliski 11 nearby, neighbouring <bliski
mądrość 10 wisdom <mądry
funt 257 pound (money or weight)
modelka 5 model (a woman) <model
komedia 1 comedy
atrakcja 1 attraction
ustalać 2 to set, to agree on; to establish <ustalić =ustalić
rowerowy 0 bicycle, cycling <rower
homoseksualizm 4 homosexuality <homoseksualny
wstawić 25 to put in, to insert <stawiać =wstawiać
Częstochowa 6 Częstochowa (a city in Poland)
asystent 42 assistant <asystować
rozegrać 17 to play (a match); (się) to take place <grać =rozgrywać
poranek 482 morning <ranek
pomocny 0 helpful <pomoc
sekret 8 secret
Tokio 55 Tokyo
pozór 65 (false) appearance; (na pozór) seemingly
częstotliwość 10 frequency <częsty
poprawny 3 correct, proper <poprawić
początkowy 0 initial, early <początek
dyplom 4 diploma, degree certificate
dostrzegać 2 to notice, to see <dostrzec =dostrzec
kropka 5 dot, spot; full stop
rytm 4 rhythm
wojownik 16 warrior <wojować
nerwowy 0 nervous, tense <nerw
demonstracja 1 demonstration, protest <demonstrować
architekt 42 architect
uspokoić 161 to calm (down) <spokój =uspokajać
anonimowy 0 anonymous <anonim
koncern 4 large corporation, group
namiot 8 tent
wątroba 147 liver
horror 22 horror film, horror
traktat 8 treaty; treatise
rodak 16 fellow countryman, compatriot <ród
Radom 220 Radom (a city in Poland)
pocałunek 21 kiss <pocałować
płatek 44 petal, flake; (płatki) cereal <płat
przeprosić 96 to apologise, to say sorry <prosić =przepraszać
powstaniec 490 insurgent, fighter in an uprising <powstanie
mord 23 murder
zapobiec 594 to prevent =zapobiegać
surowiec 168 raw material <surowy
fotka 5 photo, snap <fotografia
ostrzegać 2 to warn (of: przed) <ostrzec =ostrzec
niezgodny 3 inconsistent, at odds (with: z) <zgodny
gałąź 389 branch, bough
oddech 454 breath, breathing <oddychać
plecak 24 rucksack, backpack <plecy
komisarz 37 commissioner; police inspector
ciężar 22 weight, load, burden <ciężki
karmić 131 to feed; to breastfeed =nakarmić
porucznik 16 lieutenant
terytorialny 0 territorial <terytorium
docenić 69 to appreciate, to value <cenić =doceniać
niecały 109 less than, not quite (a whole) <cały
dwanaście 272 twelve
odezwać 455 (się) to speak up; to get in touch <zwać =odzywać
ominąć 111 to go round, to avoid; to miss, to skip <minąć =omijać
formalny 3 formal, official <forma
sponsor 36 sponsor
testament 8 will (the document), testament
australijski 11 Australian <Australia
błoto 129 mud
zaginiony 136 missing, lost <zaginąć
Waszyngton 4 Washington
małopolski 11 of Lesser Poland (the Kraków region) <Małopolska
powoływać 30 to appoint, to set up; (się) to refer (to: na) <powołać =powołać
schować 17 to hide, to put away <chować =chować
boczny 0 side (as in side street) <bok
ogarniać 12 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć
próbka 5 sample, specimen <próba
napastnik 16 attacker; striker, forward (in sport) <napaść
proboszcz 98 parish priest
natychmiastowy 0 immediate, instant <natychmiast
wzrastać 12 to grow, to increase, to rise <wzrosnąć =wzrosnąć
hodowla 1 breeding, rearing, growing <hodować
wyszukiwać 87 to search for, to look up <wyszukać =wyszukać
Indiana 6 Indiana (a US state)
inwestować 9 to invest =zainwestować
sprzeczny 3 contradictory, contrary (to: z) <sprzeczać
przekształcić 40 to transform, to convert, to turn (into: w) <kształt =przekształcać
napęd 23 drive, propulsion <napędzać
mroczny 3 dark, gloomy <mrok
starczyć 88 to be enough, to last =starczać
dziennikarstwo 15 journalism <dziennikarz
obliczyć 13 to calculate, work out <liczyć =obliczać
cienki 362 thin, fine; weak
charytatywny 0 charity, charitable
mebel 206 piece of furniture
mechaniczny 0 mechanical <mechanika
małpa 6 monkey, ape; at sign (@)
pomarańczowy 0 orange (colour, juice) <pomarańcza
zasnąć 596 to fall asleep =zasypiać
irytować 134 to irritate; (się) to get annoyed =zirytować
Hanna 6 a first name
automatyczny 0 automatic <automat
wieloletni 81 long-standing, of many years <wiele
spożywczy 26 food, grocery <spożywać
podłoże 475 ground, base; substrate; underlying cause
ogólnopolski 11 nationwide, all-Poland <polski
ciekawość 10 curiosity <ciekawy
zagadka 5 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszukiwać 87 to cheat, to deceive, to trick <oszukać =oszukać
komora 273 chamber
przybywać 12 to arrive, to come; to increase <przybyć =przybyć
odległy 123 distant, remote
uraz 4 injury, trauma <urazić
wstrzymać 17 to hold back, to suspend, to stop <trzymać =wstrzymywać
sankcja 1 sanction, penalty
upewnić 292 to assure; (się) to make sure <pewny =upewniać
trud 23 effort, toil, hardship
monitor 76 monitor, screen
bariera 20 barrier
łączny 0 total, combined, joint <łączyć
Barbara 20 a first name
karma 6 animal feed, pet food; karma <karmić
wariant 8 variant, option
incydent 8 incident
załamać 126 to break; (się) to break down, to collapse <łamać =załamywać
oszukać 17 to cheat, to deceive, to trick =oszukiwać
olbrzym 66 giant
podsumowywać 297 to sum up, to summarise <podsumować =podsumować
różnorodny 3 diverse, varied <różny
filozof 43 philosopher <filozofia
plastyczny 3 of visual art; malleable; plastic (surgery) <plastyka
średnica 28 diameter <średni
odróżnić 292 to distinguish, to tell apart <różnić =odróżniać
wrocławski 11 of Wrocław <Wrocław
kat 411 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 8 exercise book, notebook
zabraniać 12 to forbid, to ban <zabronić =zabronić
Kolumbia 1 Colombia
inspektor 36 inspector
modernizacja 1 modernisation <modernizować
odrzucać 2 to reject, to turn down; to throw back <odrzucić =odrzucić
obciążyć 13 to load, burden; to charge <ciążyć =obciążać
pozew 491 lawsuit, writ <pozwać
dym 4 smoke
ciastko 67 (small) cake, pastry, biscuit <ciasto
lampa 6 lamp, light
reżim 4 regime
wahać 12 (się) to hesitate; to vary, to fluctuate =zawahać
ochronny 0 protective <ochrona
nasienie 441 seed; semen
zdradzić 34 to betray; to cheat on; to reveal =zdradzać
zastrzelić 35 to shoot dead <strzelić
schemat 8 diagram, outline, pattern
beznadziejny 0 hopeless, awful <nadzieja
otwór 65 opening, hole <otworzyć
terrorystyczny 0 terrorist-, of terrorism <terrorysta
powracać 12 to return, to come back <powrócić =powrócić
rycerz 37 knight
ryzykować 119 to risk, to take a risk <ryzyko =zaryzykować
mechanik 16 mechanic <mechanika
pieprz 78 pepper (the spice)
kamienny 0 stone-, stony <kamień
pomiar 22 measurement <mierzyć
półtora 509 one and a half <pół
demon 85 demon
Magdalena 6 a woman’s name
miss 256 beauty queen, Miss (as in Miss World)
klęska 19 defeat, disaster
klasyka 19 the classics
bojowy 0 combat, battle; ready to fight <bój
wół 678 ox
poranny 0 morning (coffee, train) <poranek
obronny 3 defensive, defence <obrona
geograficzny 0 geographical <geografia
ruina 6 ruin
sąsiedni 81 neighbouring, next, adjacent <sąsiad
Sebastian 43 a man’s name
przynależność 10 belonging, membership, affiliation <przynależny
weryfikacja 1 verification, check <weryfikować
nastroić 161 to tune; to put in a mood =nastrajać
różnorodność 10 diversity, variety <różnorodny
Chińczyk 16 a Chinese man, a Chinese person <Chiny
komunikacyjny 0 transport-, traffic-; communication- <komunikacja
pseudonim 4 pseudonym, pen name, alias
przystojny 3 handsome, good-looking
właściwość 10 property, characteristic, feature <właściwy
uzupełnić 47 to complete, to supplement, to top up <zupełny =uzupełniać
kryminalny 0 criminal; crime (novel, film)
duński 11 Danish <Dania
wyeliminować 7 to eliminate, to get rid of <eliminować =eliminować
formacja 1 formation; unit, group <formować
niewłaściwy 32 wrong, inappropriate <właściwy
moralność 10 morality, morals <moralny
czeski 11 Czech <Czechy
następca 41 successor <nastąpić
akceptacja 1 acceptance, approval <akceptować
wyrzucać 2 to throw out, to throw away; to reproach <wyrzucić =wyrzucić
poruszyć 13 to move; to raise (a subject) <ruszyć =poruszać
korzystny 3 favourable, advantageous <korzyść
reklamowy 0 advertising, promotional <reklama
hałas 4 noise, din
programista 54 computer programmer, software developer <program
siłownia 31 gym, weights room <siła
kompozycja 1 composition <komponować
katalog 14 catalogue; folder (on a computer)
dokumentalny 0 documentary (as in film) <dokument
bunt 8 rebellion, revolt, mutiny
ideał 39 ideal, perfect example
miód 51 honey; mead
klasyk 16 classic author; a classic (film, book)
pasmo 464 band, strand; (mountain) range; series
zwiedzać 2 to visit, to tour, to see the sights <zwiedzić =zwiedzić
resztka 5 leftover, remnant, scrap <reszta
afrykański 11 African <Afryka
niechęć 10 reluctance, dislike, aversion <chęć
przeprosiny 99 apology, apologies <przeprosić
Krystyna 6 a woman’s name
świecki 11 secular, lay <świat
Sofia 1 Sofia (the capital of Bulgaria)
promień 91 ray, beam; radius
klawiatura 20 keyboard <klawisz
przerazić 93 to terrify, to horrify =przerażać
ranga 49 rank, status, importance
aleja 164 avenue, tree-lined path
tamtejszy 100 local, of that place <tam
klasyfikacja 1 classification; ranking (in sport) <klasyfikować
artystka 5 artist, performer (a woman) <artysta
Władysław 43 a man’s name
identyfikacja 1 identification <identyfikować
szaleć 267 to go wild, to rage; to be mad (about: za) <szał =oszaleć
ikona 6 icon
uzupełniać 2 to complete, to supplement, to top up <uzupełnić =uzupełnić
podstawówka 5 primary school <podstawowy
trzydzieści 325 thirty
wyznawca 41 believer, follower <wyznawać
oznaka 19 sign, symptom <oznaczać
szwedzki 11 Swedish <Szwed
dramatyczny 3 dramatic <dramat
staż 78 internship, placement; length of service
prawosławny 0 Orthodox (Christian) <prawosławie
spisek 21 conspiracy, plot
przetarg 14 tender (call for bids), auction <targ
utrudniać 2 to make difficult, to hinder <utrudnić =utrudnić
kapłan 66 priest
Afganistan 4 Afghanistan
okrutny 3 cruel
potomek 61 descendant
guma 6 rubber; chewing gum
zużyć 125 to use up, to consume; to wear out <użyć =zużywać
dopasować 7 to fit, to match, to adjust <pasować =dopasowywać
tolerować 9 to tolerate, to put up with
ratunkowy 0 rescue, emergency <ratunek
rzeźba 6 sculpture, carving
awaria 1 breakdown, failure, outage
wiarygodny 3 credible, reliable <wiara
wsadzić 34 to put in, to stick in; to put in prison <sadzić =wsadzać
romans 166 love affair; romance (novel)
etyka 19 ethics
Wietnam 4 Vietnam
łuk 14 bow (weapon); arch, arc, curve
wóz 290 cart, wagon; car
bazować 27 to be based (on: na), to rely (on: na) <baza
refleksja 1 reflection, thought
politechnika 19 technical university
uśmiechać 12 (się) to smile <uśmiechnąć =uśmiechnąć
winda 29 lift (in a building)
towarzyski 11 sociable, social; friendly (of a match) <towarzysz
analizować 9 to analyse <analiza =przeanalizować
zbędny 3 unnecessary, superfluous
klasztor 22 monastery, convent
wkurzać 12 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 19 Greater Poland (the region around Poznań)
ciocia 150 aunt, auntie <ciotka
poświęcać 2 to devote, to sacrifice; to consecrate <poświęcić =poświęcić
efektywny 3 effective, efficient <efekt
reportaż 78 feature, report, documentary
sonda 29 probe; quick opinion poll
bandyta 106 bandit, thug
kłótnia 31 quarrel, argument <kłócić
uśmiechnąć 319 (się) to smile <śmiech =uśmiechać
dziennikarka 5 journalist (a woman) <dziennikarz
biurko 67 desk <biuro
przedział 39 compartment (on a train); range, bracket <przedzielić
chata 18 cottage, hut; (slang) home
kontrowersja 1 controversy
krwawy 32 bloody <krew
trup 85 corpse, dead body
ciuch 189 (informal) garment; (plural) clothes
kredytowy 0 credit, loan <kredyt
hajs 4 cash, dough (informal)
łaciński 11 Latin <łacina
kretyn 66 idiot, moron (an insult)
poduszka 5 pillow, cushion
pęknąć 511 to burst, to crack, to split =pękać
specjalizować 529 (się) to specialise (in: w) <specjalny =wyspecjalizować
krewny 0 relative, relation <krew
wymóg 227 requirement <wymagać
dysponować 9 to have at one’s disposal
frekwencja 1 attendance, turnout
zainstalować 7 to install <instalować =instalować
rodzimy 0 native, home-grown, domestic
genetyczny 0 genetic <genetyka
notować 9 to note down, take notes; to record =zanotować
wyruszyć 83 to set off, to set out <ruszyć =wyruszać
zapaść 322 to fall (night, silence); (się) to cave in <paść =zapadać
mikrofon 4 microphone
trenować 9 to train, to practise; to coach =wytrenować
dyplomatyczny 0 diplomatic <dyplomacja
pióro 204 feather; fountain pen
owca 461 sheep
lord 132 lord
wychowywać 30 to bring up, to raise <wychować =wychować
nacjonalista 54 nationalist <nacjonalizm
certyfikat 8 certificate
szklanka 5 glass (for drinks), glassful <szklany
pojedynek 21 duel; head-to-head contest <jeden
przykry 293 unpleasant, upsetting, sad
miłosny 137 love, romantic <miłość
troll 551 troll
opiekować 27 (się) to look after, to take care of <opieka =zaopiekować
Chile 55 Chile
wydobyć 138 to extract, to get out; to mine =wydobywać
tkanka 5 tissue (in the body) <tkać
straszyć 58 to frighten, to scare; to haunt <strach =przestraszyć
inwazja 1 invasion
wynająć 115 to rent, to hire; to rent out, to let <nająć =wynajmować
ujawniać 2 to reveal, to disclose <ujawnić =ujawnić
Bułgaria 1 Bulgaria
materialny 0 material, financial <materia
formularz 48 form (to fill in)
jaskinia 155 cave
obsesja 1 obsession
audycja 1 (radio) programme, broadcast
banan 130 banana
zagrażać 12 to threaten, to endanger <zagrozić =zagrozić
dąb 385 oak
odpuścić 71 to let go, to give up; to forgive (sins) <puścić =odpuszczać
koreański 11 Korean <Korea
podwyższyć 473 to raise, to increase <wysoki =podwyższać
orkiestra 20 orchestra, band
śmieszyć 618 to amuse, to make (someone) laugh <śmiech =rozśmieszyć
psuć 169 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
skomentować 7 to comment on <komentować =komentować
zegar 76 clock
oświata 18 education (as a public system) <oświecić
jedynka 5 number one; the lowest school mark <jeden
wyrwać 95 to pull out, to tear out, to snatch <rwać =wyrywać
Chorwacja 1 Croatia
siatka 5 net; carrier bag <sieć
rodzeństwo 15 siblings, brothers and sisters <rodzić
zastrzec 196 to reserve, to stipulate; to block (a card) <strzec =zastrzegać
przypuszczać 113 to suppose, to presume <przypuścić =przypuścić
żywić 131 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić
oszustwo 15 fraud, deception, cheating <oszust
napad 23 attack, assault; robbery <napaść
cyrk 14 circus
rozsądek 21 common sense, reason
srebro 145 silver (the metal)
emitować 9 to emit; to broadcast; to issue (shares) =wyemitować
strażak 16 firefighter <straż
zwyciężyć 13 to win, to triumph, to defeat =zwyciężać
opad 23 rainfall, snowfall, precipitation <opadać
Alan 43 a man’s name
pożądać 38 to desire, to lust after, to covet <żądać
ustrój 94 (political) system
ironia 1 irony
zagłada 29 annihilation, extermination; the Holocaust
budownictwo 15 construction (the industry), building <budować
kanapa 6 sofa, couch
czwórka 5 four, number four; group of four <cztery
ulotka 5 leaflet, flyer <ulotny
Praga 49 Prague; also a district of Warsaw
zyskiwać 222 to gain, to win; to profit <zyskać =zyskać
litość 10 pity, mercy
fascynować 134 to fascinate; (się) to be fascinated =zafascynować
dowiadywać 152 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć
cios 4 blow, punch
litr 76 litre
mix 437 mix, mixture
propagować 9 to promote, to spread, to popularise =rozpropagować
mieszanka 5 mixture, blend <mieszać
uwzględnić 47 to take into account, to allow for <wzgląd =uwzględniać
poradnik 24 guide, handbook <porada
wanna 221 bath, bathtub
mentalność 10 mentality, mindset <mentalny
azjatycki 11 Asian <Azja
mordować 9 to murder <mord =zamordować
słodycz 86 sweetness; (in the plural) sweets <słodki
cywil 248 civilian
mundur 22 uniform (military, police)
ładować 9 to load; to charge (a battery) =naładować
podobieństwo 15 similarity, resemblance <podobny
Leszek 61 a man’s name
oskarżać 2 to accuse (of: o), to charge <oskarżyć =oskarżyć
administrator 36 administrator, manager <administrować
płaszcz 48 coat, overcoat, cloak
ubiegać 12 (się) to apply (for: o), to seek <ubiec
przesunąć 111 to move, to shift; to postpone <sunąć =przesuwać
przystąpić 82 to set about, to begin; to join =przystępować
ranek 44 morning, early morning <rano
przepiękny 0 gorgeous, very beautiful <piękny
powiesić 96 to hang, to hang up (a coat, a picture) =wieszać
średniowiecze 102 the Middle Ages <wiek
Miami 55 Miami
dwoje 236 two (children, or a man and a woman)
stabilny 3 stable, steady
symboliczny 0 symbolic, token <symbol
wzmianka 5 mention, reference
stalowy 0 steel, made of steel <stal
pakować 9 to pack, to wrap =spakować
umiarkować 7 to moderate (umiarkowany: moderate) <miara
psychiatra 506 psychiatrist <psychiatria
zlikwidować 7 to close down, to abolish, to get rid of <likwidować =likwidować
laureat 42 prizewinner, laureate
zaopatrzyć 13 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać
wykonawczy 26 executive <wykonać
podlaski 11 of Podlasie (a region in the north-east) <Podlasie
Marian 43 a man’s name
potraktować 7 to treat <traktować =traktować
set 524 set (in tennis, volleyball)
kombinacja 1 combination <kombinować
przycisk 14 button, push-button <przycisnąć
dymisja 1 resignation, dismissal (from office)
płytka 5 tile, small plate <płyta
łagodny 3 gentle, mild, soft
testować 9 to test <test =przetestować
biedronka 5 ladybird; (Biedronka) a supermarket chain
kierownictwo 15 management, leadership <kierownik
szafka 5 cupboard, cabinet, locker <szafa
przypadać 116 to fall (on: na), to fall to (someone) <przypaść =przypaść
liberał 153 liberal (a person)
uliczny 0 street- <ulica
miłosierdzie 56 mercy, compassion
ekonomista 54 economist <ekonomia
usiłować 27 to try, to attempt <siła
zgubić 25 to lose; (się) to get lost <gubić =gubić
komunizm 4 communism
patrol 45 patrol
farma 6 farm
pozarządowy 0 non-governmental <rządowy
olimpiada 29 Olympics; (school) subject competition
kosmetyk 14 cosmetic, beauty product
śmigłowiec 620 helicopter <śmigło
cebula 1 onion
wściec 681 (się) to get furious =wściekać
zarządzić 34 to order, to decree <rządzić =zarządzać
budżetowy 0 budget (as in budget cuts) <budżet
żołądek 44 stomach
naftowy 0 oil, petroleum <nafta
jądrowy 0 nuclear <jądro
kapelusz 48 hat (with a brim)
oderwać 95 to tear off, to tear away <rwać =odrywać
nabyć 138 to acquire, purchase (formal) <być =nabywać
egipski 11 Egyptian <Egipt
zaplecze 102 back room; facilities; backing, support <plecy
trzydziesty 62 thirtieth <trzydzieści
kurier 36 courier
obcokrajowiec 124 foreigner <obcy
eksploatacja 1 use, operation (of machines); exploitation <eksploatować
patriotyzm 4 patriotism <patriota
Watykan 4 the Vatican
pasta 205 paste (as in toothpaste), spread; polish
bielizna 186 underwear; (bed) linen
kura 20 hen
gwiazdka 5 little star, asterisk; Christmas <gwiazda
wysłuchać 17 to listen to, to hear out <słuchać =wysłuchiwać
bydło 108 cattle; (insulting) rabble
odmowa 68 refusal <odmówić
kilogram 74 kilogram <gram
błogosławić 131 to bless =pobłogosławić
osłona 6 cover, shield, protection <osłonić
niedzielny 3 Sunday (as in Sunday lunch) <niedziela
objawić 25 to reveal; (się) to appear, show itself <jawić =objawiać
fantazja 1 fantasy, imagination; flair
opera 20 opera; opera house
chrzest 358 baptism, christening <chrzcić
cudzy 26 someone else’s, other people’s
taktyka 19 tactics
animacja 1 animation <animować
druk 14 print, printing; printed form
ryć 230 to dig, to root; to carve
zalać 159 to flood, to drench; to pour over <lać =zalewać
ambicja 1 ambition
drukować 9 to print <druk =wydrukować
nieszczęście 72 misfortune, unhappiness <szczęście
zabudowa 68 buildings, development; built-in units <zabudować
prognoza 6 forecast, prediction
konsola 1 games console; control panel
Gruzja 1 Georgia (the country)
odpoczynek 21 rest <odpocząć
hobby 55 hobby
Brytyjczyk 16 a Briton, a British man <Brytania
prestiżowy 0 prestigious <prestiż
manifestacja 1 demonstration, rally <manifestować
podwórko 67 yard, courtyard <podwórze
tort 550 layer cake, birthday cake
nazista 54 Nazi <nazizm
oddziaływać 101 to affect, to have an effect (on: na) <działać =oddziałać
szczepić 540 to vaccinate; to graft (a plant) =zaszczepić
mięsny 137 meat, made of meat <mięso
twórczy 26 creative <twórca
jasność 10 brightness, clarity <jasny
konsultacja 1 consultation <konsultować
męczennik 16 martyr <męczyć
przystosować 7 to adapt, to adjust (to: do) <stosować =przystosowywać
siatkówka 5 volleyball; retina <siatka
użytkować 9 to use, to make use of <użytek
dyktatura 20 dictatorship <dyktator
gwałtowny 3 violent, sudden, abrupt <gwałt
zachorować 63 to fall ill (with: na) <chorować =chorować
absurd 23 absurdity, nonsense
zgwałcić 40 to rape <gwałcić =gwałcić
uświadomić 25 to make aware; (sobie) to realise <świadomy =uświadamiać
dojrzały 109 mature; ripe <dojrzeć
prawidłowy 32 correct, proper
obserwator 36 observer <obserwować
Wenezuela 1 Venezuela
beka 19 (slang) a laugh, something hilarious
sojusznik 16 ally <sojusz
uwzględniać 2 to take into account, to allow for <uwzględnić =uwzględnić
pułapka 5 trap, snare
zawdzięczać 103 to owe (something to someone) <wdzięczny
patriota 106 patriot
przyspieszyć 13 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać
żaba 6 frog
narciarski 11 ski, skiing <narciarz
kawał 39 large piece; joke
Emma 6 a woman’s name
rajd 23 rally; group hike, trek; raid
kierownica 28 steering wheel; handlebars <kierować
gminny 0 commune-, municipal <gmina
świt 8 dawn, daybreak
wyjąć 115 to take out, to remove =wyjmować
cesarz 37 emperor
rozpoznawać 160 to recognise, to identify; to diagnose <rozpoznać =rozpoznać
komendant 42 commander, chief (of police) <komenda
disco 55 disco (the music)
zoo 55 zoo
szacować 9 to estimate, to value =oszacować
osiedlać 12 (się) to settle <osiedlić =osiedlić
nasiono 15 seed
holenderski 11 Dutch <Holender
generować 9 to generate, to produce =wygenerować
dowództwo 15 command; headquarters <dowódca
towarowy 0 goods-, freight-, trade- <towar
okoliczny 0 local, nearby, neighbouring <okolica
niewola 1 captivity <wola
dyspozycja 1 disposal (as in at your disposal); order <dysponować
przegrywać 12 to lose, to be losing <przegrać =przegrać
podłączyć 13 to connect, to plug in <łączyć =podłączać
zalecić 40 to recommend, to advise =zalecać
automat 8 vending machine, automatic machine
taksówka 5 taxi
kora 20 bark (of a tree); cortex
przesadzać 117 to exaggerate, to overdo it; to transplant <przesadzić =przesadzić
członkowski 11 member (as in member state) <członek
montaż 78 assembly, fitting; (film) editing <montować
kres 4 end, limit
Palestyna 6 Palestine
podatnik 16 taxpayer <podatek
naczelnik 16 head, chief (of an office) <naczelny
Turek 553 Turk <Turcja
piosenkarka 5 singer (a woman) <piosenkarz
satelita 106 satellite
motocykl 105 motorcycle, motorbike
innowacyjny 0 innovative <innowacja
żelazny 624 iron <żelazo
debiut 8 debut
eksport 8 export, exports
android 340 android (robot); Android (phone system)
Helena 6 a woman’s name
przyrodniczy 26 nature, natural-science <przyroda
kręgosłup 74 spine, backbone <słup
sympatia 1 liking, fondness; sweetheart
motor 22 motorbike; motor, engine
czołówka 5 the leaders, top group; opening credits <czołowy
produkcyjny 0 production, manufacturing <produkcja
sprawny 3 efficient, fit, in working order
charakterystyka 19 description, profile <charakter
luz 4 slack, play; relaxed manner
Julian 43 a man’s name
wyskoczyć 83 to jump out, to pop out; to pop up <skoczyć =wyskakiwać
powódź 235 flood
zaprzeczać 12 to deny; to contradict <zaprzeczyć =zaprzeczyć
talerz 48 plate
kropla 1 drop (of liquid)
Bielsko 50 Bielsko (now part of Bielsko-Biała)
odwoływać 30 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać
awansować 9 to be promoted; to promote <awans
łączność 10 communication, contact, link <łączny
szlachetny 3 noble; precious (of metals, stones) <szlachta
komercyjny 0 commercial <komercja
skrzynia 155 chest, crate; gearbox
Peru 55 Peru
zidentyfikować 7 to identify <identyfikować =identyfikować
mysz 246 mouse
Budapeszt 8 Budapest
wyświetlać 2 to display, to show, to project <wyświetlić =wyświetlić
rezerwat 8 nature reserve; reservation
płciowy 0 sexual, sex, gender <płeć
czcić 705 to honour, to celebrate <cześć =uczcić
garść 10 handful; cupped hand
naiwny 3 naive
fundament 8 foundation (of a building), basis
dziesiąty 57 tenth <dziesięć
klan 4 clan
specjalność 10 speciality, specialism <specjalny
rzekomy 0 alleged, supposed <rzec
utracić 40 to lose <tracić =tracić
skojarzyć 13 to associate, to connect, to link <kojarzyć =kojarzyć
garaż 78 garage
wódz 583 chief, leader, commander
merytoryczny 0 substantive, concerning the content
poznański 11 of Poznań <Poznań
pozyskać 17 to win over, to gain, to obtain <zyskać =pozyskiwać
postulat 8 demand, proposal
walizka 5 suitcase
dowcip 4 joke; wit
stereotyp 4 stereotype
ustawiać 2 to arrange, to set (up), to place <ustawić =ustawić
niezależność 10 independence <niezależny
budowla 1 building, structure <budować
sądownictwo 15 judiciary, the courts <sądowy
tutejszy 100 local, from here <tutaj
dopuszczać 2 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić
nakład 23 print run; (plural) expenditure <nakładać
wyznaczać 2 to set, to mark out; to appoint <wyznaczyć =wyznaczyć
internauta 106 internet user <internet
zagwarantować 7 to guarantee <gwarantować =gwarantować
partnerski 11 partner, partnership; twin (town) <partner
ratusz 48 town hall
Zakopane 592 Zakopane (a town in the Tatras)
zachwycić 40 to delight, to enchant, to thrill <chwycić =zachwycać
zabawić 82 to entertain; to stay (for a time) <bawić =zabawiać
cholerny 3 damn, bloody <cholera
trumna 221 coffin
chór 22 choir, chorus
szkoleniowy 0 training- <szkolenie
zorientować 7 to orientate; (się) to realise, to work out <orientować =orientować
Szymon 43 a man’s name
żegnać 2 to say goodbye (to), to see off =pożegnać
pożarny 0 fire (brigade, engine) <pożar
Zyta 18 a woman’s name
audio 165 audio
fantasy 256 fantasy (as a genre)
beton 4 concrete
osłabić 25 to weaken <słaby =osłabiać
trójkąt 279 triangle <kąt
stwarzać 2 to create, to give rise to <stworzyć =stworzyć
sanktuarium 52 shrine, sanctuary
Anglik 16 an Englishman <Anglia
płonąć 305 to burn, to blaze, to be on fire =spłonąć
spoczywać 141 to rest, to lie <spocząć =spocząć
ujrzeć 560 to see, to catch sight of
obronić 69 to defend <bronić =bronić
skoczyć 83 to jump, to leap; to pop out (to a shop) =skakać
słoń 546 elephant
górniczy 26 mining-, miners’ <górnik
reputacja 1 reputation
śnić 315 to dream; (się) to appear in a dream <sen =przyśnić
czarownica 28 witch <czarownik
prowokacja 1 provocation; set-up, sting <prowokować
realia 284 realities, real conditions
nieobecność 10 absence <nieobecny
hołd 23 homage, tribute
wiekowy 0 age- (as in age group); very old <wiek
utalentowany 0 talented, gifted <talent
market 8 supermarket, large store
zrzucić 40 to throw off, to drop, to shed <rzucić =zrzucać
wykończyć 13 to finish off; to wear out <kończyć =wykańczać
uczcić 316 to honour, to celebrate <czcić =czcić
ilustracja 1 illustration <ilustrować
wspomagać 2 to support, to assist, to aid <wspomóc =wspomóc
smartfon 309 smartphone
kit 8 putty; rubbish, lies (informal)
inżynieria 1 engineering <inżynier
innowacja 1 innovation
skrócić 40 to shorten, to cut short <krótki =skracać
nudzić 288 to bore; (się) to be bored <nuda =znudzić
tęcza 28 rainbow
brygada 29 brigade, squad, team
oddzielny 0 separate <oddzielić
nakręcić 40 to shoot (a film); to wind up (a clock) <kręcić =nakręcać
energetyka 19 power industry, energy sector <energia
ląd 23 land (not sea)
pilny 3 urgent; diligent, hard-working
pominąć 111 to leave out, to omit, to pass over <minąć =pomijać
wykres 4 graph, chart, diagram <wykreślić
mieszkaniowy 0 housing <mieszkanie
choinka 5 Christmas tree
nominować 53 to nominate
szczur 170 rat
obsada 29 cast (of a film); crew, staff <obsadzić
nawoływać 101 to call (for: do), urge <wołać
obieg 14 circulation, cycle <obiegać
hipokryzja 1 hypocrisy
powitać 17 to welcome, to greet <witać =witać
imponować 134 to impress =zaimponować
uprzedzić 34 to warn (in advance); to forestall <przed =uprzedzać
informatyk 16 IT specialist, computer scientist <informatyka
rozległy 123 extensive, vast, wide-ranging
Auschwitz 184 Auschwitz (the Nazi German camp)
procentowy 0 percentage, in per cent <procent
wzorzec 283 model, pattern, standard <wzór
opolski 11 of Opole (a city and province) <Opole
ogórek 193 cucumber, gherkin
zaprzeczyć 13 to deny; to contradict <przeczyć =zaprzeczać
zawał 39 heart attack <zawalić
posłanka 5 member of parliament (a woman) <poseł
rezydencja 1 residence, mansion <rezydować
kijowski 11 of Kyiv <Kijów
gazowy 0 gas-, gaseous <gaz
wagon 4 (railway) carriage, wagon
pogonić 477 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 8 district
zderzyć 83 (się) to collide, to crash (with: z) =zderzać
karetka 5 ambulance <kareta
terror 22 terror
pozostałość 10 remnant, relic, residue <pozostały
recepta 18 prescription; recipe (for success)
matematyczny 0 mathematical <matematyka
ogrodzić 34 to fence, to fence in <grodzić =ogradzać
wyświetlić 294 to display, to show, to project <światło =wyświetlać
doznać 17 to experience, to suffer (an injury) <znać =doznawać
synek 61 little son, sonny <syn
detektyw 66 detective
zakon 4 religious order
rasistowski 11 racist <rasista
wystartować 63 to start, to take off, to launch <startować =startować
Płock 24 Płock (a city in Poland)
semestr 22 semester, term
nazistowski 11 Nazi <nazista
pomidor 481 tomato
zmartwić 25 to worry, to upset <martwić =martwić
pisowski 11 of PiS (the Law and Justice party)
ogrzewać 2 to heat, to warm <ogrzać =ogrzać
narzucać 2 to impose, force (on someone) <narzucić =narzucić
sanitarny 0 sanitary, health, hygiene
margines 4 margin; fringe (of society)
fryzura 20 hairstyle, haircut
projektant 42 designer <projektować
pieniężny 0 financial, monetary, cash <pieniądz
wyzywać 2 to challenge; to call names, to insult <wyzwać =wyzwać
oszczędzać 2 to save, to economise; to spare <oszczędzić =oszczędzić
urzędowy 0 official <urząd
kontrolny 0 control- (as in control group), checking <kontrola
płatność 10 payment <płatny
makaron 4 pasta
nowotwór 65 tumour, cancer <twór
satysfakcja 1 satisfaction
ochroniarz 37 bodyguard, security guard <ochrona
wkroczyć 83 to enter, to march in, to step in <kroczyć =wkraczać
wnuk 154 grandson, grandchild
przyczyniać 12 (się) to contribute (to: do) <przyczynić =przyczynić
militarny 0 military
posterunek 21 police station; post (of a guard)
ambitny 3 ambitious <ambicja
angażować 9 to engage, to hire; (się) to get involved =zaangażować
kontuzja 1 injury (in sport)
uzyskiwać 87 to obtain, to get, to gain <uzyskać =uzyskać
sylwetka 5 figure, silhouette; profile
absurdalny 3 absurd, ridiculous <absurd
rościć 518 to claim, to lay claim (to: do)
petycja 1 petition
szanowny 3 respected; Dear (in formal letters) <szanować
parametr 22 parameter
swobodny 3 free, unrestricted; relaxed, casual <swoboda
rewolucyjny 0 revolutionary <rewolucja
plastikowy 0 plastic, made of plastic <plastik
kaczka 5 duck
gotowość 10 readiness, willingness <gotowy
bakteria 1 bacterium, (plural) bacteria
wkurzyć 13 to annoy, to wind up (informal) =wkurzać
rozwalić 35 to wreck, to smash, to knock down <walić =rozwalać
przebudowa 68 rebuilding, reconstruction, conversion <przebudować
Gliwice 172 Gliwice (a city)
Petersburg 24 St Petersburg
zgadnąć 604 to guess =zgadywać
biografia 1 biography
wdrożyć 13 to implement, to put into practice <droga =wdrażać
transformacja 1 transformation <transformować
saudyjski 11 Saudi, Saudi Arabian
feministka 5 feminist (a woman) <feminista
materia 1 matter, substance
emerytalny 0 retirement-, pension- <emerytura
posunąć 111 to move, to push along; (się) to advance <sunąć =posuwać
algorytm 4 algorithm
reporter 36 reporter
papierowy 0 paper, made of paper <papier
zainwestować 7 to invest <inwestować =inwestować
molestować 176 to harass, molest
zachęcić 40 to encourage <chęć =zachęcać
ratunek 21 rescue, help <ratować
sarkazm 4 sarcasm
spóźnić 47 (się) to be late (for: na) <późny =spóźniać
obszerny 3 extensive, spacious
wcielić 35 to incorporate; (się) to play (a role) <ciało =wcielać
Arabia 1 Arabia
urok 14 charm; spell
czuwać 12 to keep watch (over: nad), to stay awake
oświetlić 294 to light, to light up, to illuminate <światło =oświetlać
zdenerwować 7 to annoy, to upset; (się) to get upset <denerwować =denerwować
wykaz 4 list, register <wykazać
ciotka 5 aunt
jednolity 57 uniform, homogeneous <jeden
przestępczość 10 crime, crime rate <przestępczy
celny 3 accurate, apt; customs (as in customs duty) <cel
żelazo 15 iron
zabytkowy 0 historic, antique <zabytek
cyfra 20 digit, figure
Islandia 1 Iceland
teoretyczny 0 theoretical <teoria
horyzont 8 horizon
czaszka 5 skull
Alicja 1 a woman’s name
odznaczyć 13 to decorate (with a medal); to untick (a box) <znaczyć =odznaczać
toksyczny 0 toxic
zamieniać 2 to exchange, to swap; to turn (into: w) <zamienić =zamienić
odrębny 0 separate, distinct
schronić 303 (się) to take shelter, to take refuge <chronić =chronić
wiarygodność 10 credibility, reliability <wiarygodny
helikopter 76 helicopter
dekoracja 1 decoration; (stage) scenery <dekorować
tłusty 79 fatty, greasy, fat
zaprzestać 595 to stop, to cease <przestać =zaprzestawać
futbol 45 football
pomocnik 16 helper, assistant; midfielder <pomoc
pretekst 92 pretext, excuse
weteran 66 veteran
narzeczony 136 fiancé; (narzeczona) fiancée
ciasteczko 67 biscuit, little cake; (web) cookie <ciastko
brąz 4 brown (the colour); bronze
seksowny 3 sexy <seks
jawić 659 (się) to appear (as)
policzek 480 cheek; slap in the face
melodia 1 melody, tune
prostytutka 5 prostitute
rezygnować 27 to give up, to resign (from: z) =zrezygnować
bractwo 15 brotherhood, fraternity <brat
galaktyka 19 galaxy
wiosenny 0 spring- (as in spring flowers) <wiosna
kandydatura 20 candidacy, nomination <kandydat
sugestia 1 suggestion, hint <sugerować
wydajność 10 efficiency, productivity, yield <wydajny
pedagogiczny 0 pedagogical, teaching, educational <pedagogika
Elżbieta 18 a woman’s name
pedofil 248 paedophile
balkon 4 balcony
wzmacniać 2 to strengthen, to reinforce <wzmocnić =wzmocnić
organiczny 0 organic <organ
moskiewski 11 Moscow, of Moscow <Moskwa
potrwać 143 to last, to take (time) <trwać =trwać
ziarno 250 grain, seed, bean
święcić 157 to bless; to celebrate <święty =poświęcić
Patryk 154 a man’s name
maraton 4 marathon
pocieszyć 13 to comfort, to console, to cheer up <cieszyć =pocieszać
Nina 6 a woman’s name
epidemia 1 epidemic
osadzić 34 to set, to fix in place; to put in prison <sadzić =osadzać
pająk 110 spider
duet 8 duet, duo
wizualny 0 visual
korpus 4 trunk (of the body); corps; corpus
Hollywood 184 Hollywood
dokończyć 13 to finish, to complete <kończyć =dokańczać
wywalić 35 to chuck out; to sack; (się) to fall over <walić =wywalać
upał 39 heat, hot weather
wypracować 7 to work out, to develop <pracować =wypracowywać
zarazić 93 to infect; (się) to catch (an illness) =zarażać
grypa 6 flu, influenza
luźny 3 loose; relaxed, casual <luz
tortura 20 torture
komentator 36 commentator <komentować
polowy 0 field (hospital, uniform) <pole
monitoring 14 CCTV, surveillance; monitoring
prawniczy 26 legal, law (studies, firm) <prawnik
opłacić 40 to pay, to pay for; (się) to pay off <płacić =opłacać
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
delegacja 1 delegation; business trip <delegować
Agata 18 a woman’s name
adaptacja 1 adaptation; conversion (of a building) <adaptować
Japończyk 16 Japanese man <Japonia
definiować 9 to define =zdefiniować
zamieszczać 38 to publish, to post, to place <zamieścić =zamieścić
ołtarz 48 altar
węglowy 0 coal, carbon <węgiel
wolontariusz 37 volunteer
pisarka 5 writer (a woman) <pisarz
wymusić 96 to force, to extort <musieć =wymuszać
suknia 31 gown, (long) dress
sieciowy 0 network, online <sieć
sformułować 7 to formulate, to word <formułować =formułować
czar 22 charm, spell; (plural) magic
plastik 14 plastic
racjonalny 3 rational, reasonable
mgła 192 fog, mist
wstąpić 82 to join, to enter; to drop in <stąpać =wstępować
radosny 107 joyful, cheerful, happy <radość
oszust 460 cheat, fraudster, con man
bluza 6 sweatshirt, hoodie
naruszać 2 to violate, breach; to disturb <naruszyć =naruszyć
przejaw 4 sign, manifestation, symptom <przejawiać
zastępować 9 to replace, to stand in for <zastąpić =zastąpić
nagłówek 44 headline, heading <głowa
pysk 24 muzzle, snout; mouth, face (rude)
współczynnik 24 coefficient, factor, rate <czynnik
chirurg 357 surgeon
pięćdziesiąt 162 fifty
rondo 229 roundabout; brim (of a hat)
przymusowy 0 compulsory, forced <przymus
kabina 6 cabin, cubicle, booth
dzielny 3 brave, courageous
zdradzać 2 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplozja 1 explosion <eksplodować
szokować 27 to shock <szok =zaszokować
błogosławieństwo 15 blessing <błogosławić
przetwarzać 2 to process, to convert <przetworzyć =przetworzyć
rytuał 39 ritual
utrudnić 47 to make difficult, to hinder <trudny =utrudniać
cegła 192 brick
oczyszczać 2 to clean, to purify; to clear (of blame) <oczyścić =oczyścić
modny 3 fashionable, trendy <moda
kocioł 415 boiler, cauldron
opozycyjny 0 opposition (party, politician) <opozycja
śledź 212 herring
deklarować 9 to declare, to pledge =zadeklarować
usprawiedliwić 25 to justify, to excuse <sprawiedliwy =usprawiedliwiać
kwadratowy 0 square <kwadrat
śmietnik 24 rubbish bin, dustbin; dump <śmieć
uroczysty 79 solemn, ceremonial, festive
apartament 8 luxury flat; (hotel) suite
migracja 1 migration <migrować
miniony 136 past, last, bygone <minąć
dziewica 28 virgin
wytwórnia 31 factory; film studio, record label <wytworzyć
przywieźć 226 to bring (by car, train, plane) <wieźć =przywozić
wykluczać 2 to exclude, to rule out <wykluczyć =wykluczyć
odegrać 17 to play (a part); (się) to get one’s own back <grać =odgrywać
instruktor 36 instructor <instruować
rebeliant 42 rebel, insurgent <rebelia
kibel 206 toilet, bog (informal)
dolnośląski 11 Lower Silesian <śląski
bonus 349 bonus
mnich 194 monk
komuna 6 communist regime (informal); commune
napędzać 2 to drive, power, propel <napędzić =napędzić
zranić 69 to wound, to injure, to hurt <ranić =ranić
Kazachstan 4 Kazakhstan
plama 6 stain, spot
odznaka 19 badge <odznaczyć
Tarnów 173 Tarnów (a city)
benzyna 6 petrol
komar 170 mosquito
nalot 8 air raid, (police) raid; coating <lot
korekta 18 correction, adjustment; proofreading
nadmierny 0 excessive <nadmiar
wyrosnąć 581 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać
zalecać 2 to recommend, to advise <zalecić =zalecić
pokonywać 30 to defeat, to beat, to overcome <pokonać =pokonać
ustąpić 82 to give way, to yield; to resign =ustępować
dozwolić 378 to allow, to permit (mostly: dozwolony) =dozwalać
igła 192 needle
Pakistan 4 Pakistan
zjadać 2 to eat, to eat up <zjeść =zjeść
programowy 0 programme, policy, curriculum <program
elektronika 19 electronics
robotniczy 26 workers’, working-class, labour <robotnik
spot 8 advert, (TV or radio) spot
przepadać 73 to be very fond (of: za); to be lost <przepaść
dogadać 17 (się) to reach an agreement, to get on <gadać =dogadywać
arcybiskup 66 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 8 ceiling
obojętny 3 indifferent; neutral
witamina 6 vitamin
sprzeciwiać 12 (się) to oppose, to object to <sprzeciwić =sprzeciwić
rozbudowa 68 extension, expansion, development <rozbudować
bestia 1 beast, monster
szerzyć 58 to spread, to propagate <szeroki
omijać 2 to go round, to avoid; to miss, to skip <ominąć =ominąć
usytuować 7 to situate, to locate <sytuować =sytuować
rozmaity 112 various, all sorts of
damski 11 women’s, ladies’ <dama
frytka 5 chip, French fry
rozważyć 13 to consider, to weigh up <ważyć =rozważać
rasowy 32 racial; pedigree, purebred <rasa
popyt 8 demand (for: na) <popytać
Sopot 8 Sopot (a seaside resort in Poland)
unikalny 0 unique
amator 36 amateur; lover, fan (of something)
frajer 36 sucker, mug (someone gullible)
nierówność 10 inequality; unevenness <nierówny
Asia 343 a woman’s name (short for Joanna)
represja 1 repression, reprisal
uchwalić 35 to pass, to adopt (a law) <chwalić =uchwalać
detal 45 detail; retail
balon 242 balloon, hot-air balloon
marihuana 6 marijuana, cannabis
komplet 8 set, full set; full house
wzbudzać 2 to arouse, to inspire, to cause <wzbudzić =wzbudzić
naśladować 9 to imitate, copy <ślad
Floryda 29 Florida
wynalazek 21 invention <wynaleźć
Dariusz 59 a man’s name
nakazać 77 to order, command <kazać =nakazywać
nacjonalizm 4 nationalism
wybuchowy 0 explosive; hot-tempered <wybuch
bałagan 4 mess, disorder
Tajlandia 1 Thailand
rejestrować 9 to register, to record <rejestr =zarejestrować
blady 346 pale
przypaść 224 to fall (on: na); (do gustu) to appeal (to) <paść =przypadać
dźwiękowy 0 sound (as in sound effects), audio <dźwięk
niesprawiedliwy 32 unfair, unjust <sprawiedliwy
obwiniać 2 to blame, accuse (of: o) <obwinić =obwinić
interakcja 1 interaction <akcja
leniwy 32 lazy <leń
policzyć 13 to count, to calculate; to charge <liczyć =liczyć
zainspirować 7 to inspire <inspirować =inspirować
środowiskowy 0 environmental; community (nurse, work) <środowisko
podium 52 podium, platform
opadać 12 to fall, to drop, to subside <opaść =opaść
granat 8 grenade; navy blue; pomegranate
kwestionować 9 to question, challenge <kwestia =zakwestionować
dyplomacja 1 diplomacy
rejonowy 0 district, local <rejon
posiadacz 37 owner, holder <posiadać
posłużyć 83 to serve (as: jako); (się) to use <służyć =posługiwać
emeryt 42 pensioner, retired person
luksusowy 0 luxury, luxurious <luksus
przybliżyć 13 to bring closer; to explain, to outline <bliski =przybliżać
Diana 6 a woman’s name
Teresa 6 a woman’s name
wiceminister 183 deputy minister <minister
arka 5 ark (as in Noah’s ark)
wyłączać 2 to switch off, to turn off; to exclude <wyłączyć =wyłączyć
argentyński 11 Argentine, Argentinian <Argentyna
zakłócić 40 to disturb, to disrupt <kłócić =zakłócać
diament 8 diamond
świętokrzyski 11 of the Holy Cross (Świętokrzyskie) region <krzyż
szklany 0 glass-, made of glass <szkło
szał 39 frenzy, rage, craze
dentysta 54 dentist
tenis 130 tennis
narząd 23 organ (of the body)
odwracać 2 to turn away, to turn round; to reverse <odwrócić =odwrócić
gigantyczny 0 gigantic, enormous <gigant
frakcja 1 faction, group (within a party)
dziewiąty 57 ninth <dziewięć
przysługiwać 504 to be due (to), to be someone’s right
durny 3 (informal) stupid, dumb
sałatka 5 salad <sałata
bluzka 5 blouse, top <bluza
ewakuacja 1 evacuation <ewakuować
pozyskiwać 87 to win over, to gain, to obtain <pozyskać =pozyskać
elektorat 8 electorate, voters
humanistyczny 0 of the humanities, humanistic <humanistyka
kompromis 4 compromise
powstrzymywać 30 to stop, to hold back, to restrain <powstrzymać =powstrzymać
seryjny 0 serial; mass-produced <seria
biznesmen 66 businessman <biznes
resort 8 ministry, government department
znudzić 34 to bore; (się) to get bored <nudzić =nudzić
diagnoza 6 diagnosis
uczennica 28 pupil, student (a girl) <uczeń
Wiedeń 569 Vienna
płot 8 fence
siadać 46 to sit down <siąść =usiąść
wpuścić 71 to let in, to admit <puścić =wpuszczać
czepiać 46 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nietypowy 32 unusual, atypical <typowy
partnerka 5 partner (a woman) <partner
wzbudzić 34 to arouse, to inspire, to cause <budzić =wzbudzać
Sydney 55 Sydney
gęsty 79 dense, thick (of soup, fog or hair)
skłonność 10 tendency, inclination <skłonny
posiadłość 10 estate, property <posiadać
zdefiniować 7 to define <definiować =definiować
autonomiczny 0 autonomous <autonomia
odporność 10 resistance, immunity <odporny
wigilia 1 Christmas Eve; eve (of)
rozliczyć 13 to settle (accounts); (się) to settle up <liczyć =rozliczać
potępić 25 to condemn =potępiać
skarbowy 0 tax, treasury, revenue <skarb
kark 14 back of the neck, nape
wyprzedzić 34 to overtake, to get ahead of <przed =wyprzedzać
przerywać 2 to interrupt, to break off, to stop <przerwać =przerwać
legendarny 0 legendary <legenda
syryjski 11 Syrian <Syria
prorok 16 prophet
emigrant 42 emigrant <emigrować
demokrata 106 democrat <demokracja
zwalniać 2 to slow down; to sack; to release, to free <zwolnić =zwolnić
wydrukować 7 to print, to print out <drukować =drukować
przemieszczać 2 to move, to shift; (się) to travel about <przemieścić =przemieścić
modyfikacja 1 modification <modyfikować
gonić 146 to chase, to run after =pogonić
napaść 439 to attack, assault <paść =napadać
orbita 18 orbit
siać 281 to sow, to spread =posiać
Mazury 99 Masuria (the lake region)
miedź 208 copper
browar 351 brewery; (slang) beer
skraj 60 edge, brink, verge
katar 22 runny nose, head cold
komisariat 8 police station <komisarz
wyleczyć 13 to cure, to heal <leczyć =leczyć
redukcja 1 reduction, cut <redukować
przelew 4 bank transfer, money transfer <przelać
zaobserwować 7 to observe, to notice <obserwować =obserwować
Krym 4 Crimea
pozwać 95 to sue, to take to court <zwać =pozywać
drink 110 (alcoholic) drink, cocktail
smog 14 smog
szmata 18 rag, cloth
obracać 2 to turn, rotate; (się) to turn round <obrócić =obrócić
pocałować 63 to kiss <całować =całować
saga 49 saga
spożywać 2 to consume, to eat (formal) <spożyć =spożyć
garnitur 22 suit (for a man)
zazdrość 10 envy, jealousy
kiełbasa 6 sausage
płód 51 foetus
preferencja 1 preference <preferować
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pustka 5 emptiness, void <pusty
pretensja 1 grievance, resentment; claim
bilans 166 balance, balance sheet; overall result
jelito 129 intestine, bowel
ideologiczny 0 ideological <ideologia
tęczowy 0 rainbow-, rainbow-coloured <tęcza
spalać 2 to burn, to burn up (fuel, calories) <spalić =spalić
zazdrosny 107 jealous, envious <zazdrość
łatwość 10 ease, facility <łatwy
tygrys 85 tiger
ostrożność 10 caution, care <ostrożny
ustny 0 oral, spoken <usta
słuch 80 hearing; ear (for music) <słuchać
próbny 0 trial, test, mock, probationary <próba
małżonek 61 husband, spouse (formal)
Maroko 50 Morocco
wymarzyć 231 to dream of, to dream up <marzyć
winić 570 to blame <wina
głębokość 10 depth <głęboki
inflacja 1 inflation
epizod 23 episode, incident; bit part
Igor 104 a man’s name
proporcja 1 proportion, ratio
infekcja 1 infection
szefowa 312 boss (a woman) <szef
odwrotny 0 opposite, reverse <odwrót
grzeczny 3 polite, well-behaved
transportowy 0 transport-, haulage- <transport
zadłużyć 13 to put into debt; (się) to get into debt <dług =zadłużać
Georgia 1 Georgia (the US state)
wygłosić 96 to deliver (a speech), to give (a talk) <głosić =wygłaszać
hamulec 264 brake <hamować
ślubny 0 wedding, bridal <ślub
naklejka 5 sticker <nakleić
przedsiębiorczość 10 enterprise, entrepreneurship <przedsiębiorczy
zasłona 6 curtain, screen, cover <zasłonić
pył 39 dust, powder
odrodzić 34 (się) to be reborn, to revive <rodzić =odradzać
finałowy 0 final (of a match or round) <finał
małżeński 11 marital, marriage <małżeństwo
guzik 24 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czujnik 24 sensor, detector <czuć
opodatkować 7 to tax, to impose a tax on <podatek =opodatkowywać
pokrój 299 kind, sort, ilk (of person)
wyznawać 160 to profess, to believe in; to confess <wyznać =wyznać
socjalizm 4 socialism
podarować 7 to give (as a present) <darować =darować
rdzeń 91 core; (spinal) cord; root (of a word)
spożyć 125 to consume, to eat (formal) <żyć =spożywać
rejs 4 cruise, voyage; (scheduled) flight
tępy 32 blunt; dull; dim, stupid
manewr 22 manoeuvre
pirat 42 pirate
wiceprezes 66 vice-president, deputy chairman <prezes
wierzch 80 top, upper side
klauzula 1 clause (in a contract)
lipa 6 lime tree; (slang) fake, dud
retoryka 19 rhetoric
pogotowie 56 ambulance service; standby, readiness <gotowy
samoobrona 6 self-defence <obrona
spółdzielnia 31 cooperative, housing cooperative
odpalić 35 to start (an engine); to fire, to launch <palić =odpalać
dołączać 2 to join; to attach, to enclose <dołączyć =dołączyć
sługa 547 servant
zgadywać 152 to guess <zgadnąć =zgadnąć
klątwa 6 curse <kląć
lokata 18 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
malarstwo 15 painting (the art) <malarz
czterdzieści 325 forty
piosenkarz 37 singer <piosenka
dominacja 1 domination, dominance <dominować
Walia 1 Wales
rynkowy 0 market <rynek
rozbudować 7 to extend, to expand, to develop <budować =rozbudowywać
konfrontacja 1 confrontation <konfrontować
ekstremalny 0 extreme
efektywność 10 effectiveness, efficiency <efektywny
zmarnować 7 to waste, to squander <marnować =marnować
lodowy 0 ice, icy; ice-cream <lód
manipulować 9 to manipulate =zmanipulować
procesor 76 processor (in a computer)
niniejszy 100 this, the present (in documents)
odzywać 46 (się) to speak, to speak up; to get in touch <odezwać =odezwać
obiektywny 3 objective
zawalić 35 to mess up, to fail; (się) to collapse <walić =zawalać
przyrost 92 increase, growth <przyrosnąć
moduł 39 module
bezsensowny 0 senseless, pointless <bezsens
kabaret 8 cabaret, comedy show
beczka 5 barrel, cask
pokochać 17 to come to love, to fall in love with <kochać =kochać
stabilność 10 stability <stabilny
izolacja 1 isolation; insulation <izolować
nagrodzić 34 to reward, give a prize to <nagroda =nagradzać
satelitarny 0 satellite <satelita
podtrzymywać 30 to hold up, to support; to maintain <podtrzymać =podtrzymać
kanadyjski 11 Canadian <Kanada
zrównoważyć 13 to balance, to offset <równoważyć =równoważyć
fort 8 fort
deficyt 8 deficit, shortage
przywiązać 77 to tie (to: do); (się) to become attached <wiązać =przywiązywać
nieprzyjemny 3 unpleasant <przyjemny
czekoladowy 0 chocolate (as in chocolate cake) <czekolada
ściek 14 drain, sewer; sewage (in the plural) <ściekać
zaszczyt 8 honour, privilege
strzec 533 to guard, to protect; (się) to beware (of)
Indonezja 1 Indonesia
jazz 4 jazz
pożyczyć 13 to lend; to borrow (from: od) =pożyczać
ekologia 1 ecology, environmentalism
obniżać 2 to lower, reduce <obniżyć =obniżyć
poprzednik 16 predecessor <poprzedni
koza 188 goat
zmieścić 323 to fit in, to find room for; (się) to fit <mieścić =mieścić
jądro 145 nucleus, core; testicle
meczet 8 mosque
sadzić 522 to plant =posadzić
przeciwdziałać 12 to counteract, to prevent <działać
autobusowy 0 bus (as in bus stop) <autobus
hejt 8 online hate, abuse
przełamać 126 to break, to overcome, to break through <łamać =przełamywać
słowiański 11 Slavic, Slavonic <Słowianin
wariat 42 madman, lunatic
postanawiać 103 to decide, to resolve <postanowić =postanowić
Hiszpan 404 Spaniard <Hiszpania
Pacyfik 14 the Pacific
import 8 import, imports
uniwersytecki 11 university- <uniwersytet
znaczek 44 stamp; badge; small mark <znak
fatalny 3 awful, disastrous, ill-fated
ludobójstwo 15 genocide <lud
kliniczny 0 clinical <klinika
rekonstrukcja 1 reconstruction, re-enactment; reshuffle <rekonstruować
rekrutacja 1 recruitment, admissions <rekrutować
piersiowy 0 chest, breast; (klatka piersiowa) rib cage <pierś
litewski 11 Lithuanian <Litwa
powtórka 5 repeat, replay; revision (for a test) <powtórzyć
socjalista 54 socialist <socjalizm
ignorancja 1 ignorance
ekstraklasa 6 top division, premier league (in sport) <klasa
służbowy 0 business-, work-, official <służba
udowadniać 12 to prove <udowodnić =udowodnić
Magda 29 a first name
częściowy 0 partial <część
dinozaur 170 dinosaur
wdzięczność 10 gratitude <wdzięczny
chłodny 3 cool, chilly <chłód
Małopolska 654 Lesser Poland (the region around Kraków)
przyzwoity 112 decent, respectable
jesienny 0 autumn-, autumnal <jesień
ateista 54 atheist <ateizm
dyrekcja 1 management, head office <dyrektor
ranić 146 to wound, to injure, to hurt <rana =zranić
gapić 167 (się) to stare, to gape (at: na)
koncertowy 0 concert- <koncert
wypad 23 short trip, outing; raid, sortie <wypaść
rozrywkowy 0 entertainment, light; fun-loving <rozrywka
magnetyczny 0 magnetic <magnes
zadecydować 63 to decide, to determine <decydować =decydować
startowy 0 starting, initial; launch- <start
wynajem 580 renting, hire, letting <wynająć
aukcja 1 auction
błękitny 3 sky-blue, light blue <błękit
Macedonia 1 Macedonia
płomień 91 flame
dopuszczalny 0 acceptable, permissible <dopuszczać
rozpowszechniać 2 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
Abraham 43 Abraham (in the Bible); a man’s name
koncentrować 27 to focus; (się) to concentrate (on: na) =skoncentrować
wyrównać 17 to level, to even out; to equalise <równać =wyrównywać
zbawić 25 to save, to redeem =zbawiać
półfinał 39 semi-final <finał
sejmowy 0 of the Sejm, parliamentary <sejm
niepodległy 75 independent, sovereign <podległy
wyczuć 296 to sense, to feel, to detect <czuć =wyczuwać
razić 228 to dazzle; to offend, to jar
reżyseria 1 directing, direction (of a film) <reżyser
spód 51 bottom, underside <pod
cover 22 cover (version of a song)
liniowy 0 linear; flat-rate (tax) <linia
demo 371 demo (recording or version)
konsultant 42 consultant, adviser <konsultować
wytworzyć 158 to produce, to make, to generate <tworzyć =wytwarzać
długotrwały 75 long-lasting, prolonged <trwały
zagłębie 56 coalfield, mining region, basin
podatny 3 susceptible, prone (to: na)
oświecić 40 to enlighten; to light up <świecić =oświecać
ochotnik 16 volunteer <ochota
krzyżowy 0 cross, of the Cross; crusading <krzyż
jedenaście 127 eleven
wcisnąć 181 to press, to push in, to squeeze in <cisnąć =wciskać
Danka 5 a woman’s name (short for Danuta)
następstwo 15 consequence, result <nastąpić
klikać 46 to click =kliknąć
pieróg 470 filled dumpling (as in pierogi)
Bartosz 59 a man’s name
mocz 78 urine
odsunąć 111 to move away, to push aside <sunąć =odsuwać
narysować 7 to draw <rysować =rysować
porcja 1 portion, helping
rap 4 rap (music)
lotnictwo 15 aviation; air force <lotnik
odnowić 139 to renew, to renovate <nowy =odnawiać
pogarda 29 contempt, scorn <pogardzić
gładki 120 smooth, even; plain (unpatterned)
patologia 1 pathology; (social) dysfunction
awaryjny 0 emergency (as in exit), backup <awaria
skutkować 134 to result (in), to have an effect <skutek =poskutkować
dyrektywa 6 directive
trop 4 trail, track; clue, lead
proszek 21 powder <proch
mianować 9 to appoint, name (to a post) <miano
rozproszyć 13 to scatter, to disperse; to distract =rozpraszać
diecezja 1 diocese
oddzielić 35 to separate, to divide off <dzielić =oddzielać
cesarski 11 imperial, emperor’s; caesarean <cesarz
Ateny 99 Athens
hamować 9 to brake; to hold back, to inhibit =zahamować
nacjonalistyczny 0 nationalist, nationalistic <nacjonalista
lewacki 11 leftist, far-left (disparaging) <lewak
piętnaście 127 fifteen
zapoczątkować 7 to start, to initiate <początek =zapoczątkowywać
informator 36 informer, informant; guide (a booklet) <informować
zawiadomić 25 to inform, to notify <wiadomy =zawiadamiać
Tatry 99 the Tatra Mountains, the Tatras
szkic 60 sketch, draft, outline
faktura 20 invoice; texture
kusić 198 to tempt =skusić
dostępność 10 availability, accessibility <dostępny
doktryna 6 doctrine
sprawdzian 4 (school) test, check <sprawdzić
odwiedziny 99 visit, visiting <odwiedzić
posprzątać 17 to tidy up, to clean up <sprzątać =sprzątać
konserwatysta 54 conservative (a person) <konserwatyzm
białoruski 11 Belarusian <Białoruś
poślubić 25 to marry, to wed <ślub =poślubiać
zarzucać 2 to accuse (of), to reproach; to throw over <zarzucić =zarzucić
hall 45 hall, lobby
chudy 247 thin; lean, low-fat
Konrad 132 a man’s name
getto 129 ghetto
sowa 68 owl
Gorzów 173 Gorzów (a city)
odpaść 140 to fall off, to come off; to drop out <paść =odpadać
wznowić 139 to resume, to renew <nowy =wznawiać
skoncentrować 7 to concentrate, to focus <koncentrować =koncentrować
piramida 29 pyramid
przewoźnik 16 carrier, transport company, haulier <przewozić
gościnny 3 hospitable; guest- (as in guest room) <gość
gwiezdny 0 star-, stellar, starry <gwiazda
podziw 4 admiration <podziwiać
cechować 27 to characterise, to mark <cecha
powolny 3 slow <powoli
gadżet 8 gadget
zaznaczać 2 to mark, to highlight; to stress <zaznaczyć =zaznaczyć
widnieć 567 to be visible, to appear <widny
słownictwo 15 vocabulary <słowo
Singapur 22 Singapore
sprzeczność 10 contradiction, conflict <sprzeczny
herb 4 coat of arms
wypalić 35 to burn out; to smoke; to fire (a gun) <palić =wypalać
spiskowy 0 conspiracy, conspiratorial <spisek
specjalistyczny 0 specialist, specialised <specjalista
deser 22 dessert
wędrówka 5 hike, trek, wandering <wędrować
słup 74 post, pillar
jednoznaczny 0 unambiguous, clear-cut <znaczyć
wieczorny 0 evening- <wieczór
premia 1 bonus (extra pay)
higiena 6 hygiene
świetlny 0 light (signal, year), of light <światło
uboczny 0 side- (as in side effect), secondary <bok
kopiować 9 to copy <kopia =skopiować
jacht 8 yacht
pomalować 7 to paint <malować =malować
zastępczy 26 substitute, replacement; foster (family) <zastępować
pięść 10 fist
członkostwo 15 membership <członek
statut 8 charter, articles of association
sweter 538 jumper, sweater
odporny 3 resistant, immune (to: na)
pochować 17 to bury; to hide away <chować =chować
przywitać 17 to welcome, to greet; (się) to say hello <witać =witać
rozpowszechnić 47 to spread, to popularise, to distribute <powszechny =rozpowszechniać
spam 4 spam (junk email)
Szkocja 1 Scotland
uniemożliwiać 12 to make impossible, to prevent <uniemożliwić =uniemożliwić
korespondencja 1 correspondence, letters <korespondować
odnotować 7 to note, to record <notować =odnotowywać
filozoficzny 0 philosophical <filozofia
konsumpcja 1 consumption <konsumować
patriarcha 465 patriarch
Armenia 1 Armenia
ruchomy 0 moving, movable, mobile <ruch
proch 80 dust; gunpowder
ojczysty 62 native (land, language) <ojciec
zapasowy 0 spare, reserve, backup <zapas
niedostępny 3 inaccessible, unavailable <dostępny
motyl 258 butterfly
zasiłek 21 benefit, allowance (from the state) <zasilić
ucierpieć 559 to suffer, to be harmed <cierpieć =cierpieć
niedobór 65 shortage, deficiency
zagubić 25 to lose, to mislay; (się) to get lost <gubić =gubić
taneczny 0 dance-, dancing <taniec
ważność 10 importance; validity <ważny
promocyjny 0 promotional, special-offer <promocja
wliczać 38 to include, to count in <wliczyć =wliczyć
dron 130 drone
dyktator 36 dictator
indeks 4 index; student’s record book
mazurski 11 of Masuria (the lake region) <Mazury
zbrodniarz 37 criminal (guilty of a serious crime) <zbrodnia
kuzynka 5 cousin (a woman) <kuzyn
Zygmunt 306 a man’s name
solowy 0 solo <solo
samopoczucie 72 mood, how one feels, well-being <poczucie
bagaż 78 luggage, baggage
rozpacz 86 despair
godzinny 0 hour-long, one-hour <godzina
stos 4 pile, heap, stack
hipoteza 6 hypothesis
skłonić 69 to induce, to prompt, to persuade =skłaniać
półwysep 510 peninsula <wyspa
niewolnictwo 15 slavery <niewolnik
wuj 98 uncle
włamać 588 (się) to break in, to hack into <łamać =włamywać
koc 175 blanket
teczka 5 briefcase; folder, file <teka
skłonny 3 inclined, willing, prone (to: do) <skłonić
order 22 medal, order (a decoration)
przejściowy 0 temporary, transitional <przejście
kosztowny 3 expensive, costly <koszt
interpretować 9 to interpret =zinterpretować
komp 85 computer (informal) <komputer
legion 4 legion
przestrzenny 0 spatial, three-dimensional <przestrzeń
gigant 42 giant
członkini 249 member (a woman) <członek
wiceprezydent 42 vice-president; deputy mayor <prezydent
dekret 8 decree
lunch 60 lunch
spowiedź 180 confession (in church) <spowiadać
zabezpieczać 2 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć
złośliwy 32 malicious, spiteful; malignant <złość
dwudziesty 62 twentieth <dwadzieścia
niewygodny 3 uncomfortable; inconvenient, awkward <wygodny
celowy 0 deliberate, intentional <cel
poczynać 46 to begin; to conceive (a child) <począć =począć
apelować 119 to appeal (to: do, for: o) <apel =zaapelować
usprawiedliwiać 2 to justify, to excuse <usprawiedliwić =usprawiedliwić
widownia 31 audience; auditorium <widz
pobór 65 conscription; collection (of tolls); intake <pobrać
łysy 0 bald
wypożyczyć 13 to borrow, to hire; to lend out <pożyczyć =wypożyczać
wnioskować 27 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować
dywizja 1 division (of an army)
rozdzielić 35 to separate, to split up; to hand out <dzielić =rozdzielać
guz 130 bump, lump, tumour
wiać 566 to blow (of the wind) =powiać
rozpad 23 break-up, disintegration, decay <rozpaść
odżywiać 2 to nourish; (się) to eat (well, badly) <odżywić =odżywić
remis 4 draw, tie (in sport)
Szwed 314 Swede <Szwecja
delta 18 delta (river mouth or Greek letter)
rumuński 11 Romanian <Rumunia
kreować 9 to create, shape =wykreować
rehabilitacja 1 rehabilitation, physiotherapy <rehabilitować
imigracja 1 immigration <imigrować
zażądać 70 to demand <żądać =żądać
gruz 4 rubble, debris
komunikować 27 to communicate, to announce =zakomunikować
Bośnia 31 Bosnia
generator 76 generator <generować
naprawiać 2 to repair, mend, fix <naprawić =naprawić
odtworzyć 158 to recreate, to restore; to play back <tworzyć =odtwarzać
wulkan 4 volcano
banknot 8 banknote
skrzywdzić 34 to harm, to hurt, to wrong <krzywdzić =krzywdzić
impuls 4 impulse, stimulus
odpadać 12 to fall off, to come off; to drop out <odpaść =odpaść
umysłowy 0 mental, intellectual <umysł
supermarket 8 supermarket
powierzyć 13 to entrust <wierzyć =powierzać
tweetować 119 to tweet <tweet =zatweetować
wyczerpać 126 to exhaust, to use up <czerpać =wyczerpywać
zakonnica 28 nun <zakonnik
atom 4 atom
psychiatryczny 0 psychiatric <psychiatria
uprościć 71 to simplify <prosty =upraszczać
dziad 380 (rude) old man; beggar; grandfather
chwilka 5 a moment, a second <chwila
hierarchia 1 hierarchy
machać 12 to wave =machnąć
wpływowy 32 influential <wpływ
odzwierciedlać 2 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pionowy 0 vertical, upright <pion
tarnowski 11 of Tarnów <Tarnów
kratka 5 check (pattern), grid; grating <krata
fioletowy 0 purple, violet <fiolet
bezwzględny 3 ruthless; absolute <względny
prom 4 ferry; (space) shuttle
błona 6 membrane, film
dochodowy 0 income (as in income tax); profitable <dochód
inwestycyjny 0 investment- <inwestycja
jawny 3 open, public, not secret
cera 20 complexion, skin (of the face)
zaspokoić 161 to satisfy, to meet (a need) <spokój =zaspokajać
trylogia 1 trilogy
pszczoła 508 bee
urodzinowy 0 birthday- <urodziny
rata 18 instalment
motywować 9 to motivate; to justify <motyw =zmotywować
zignorować 7 to ignore <ignorować =ignorować
prefektura 20 prefecture
samobójczy 26 suicidal, suicide <samobójca
preferować 9 to prefer
nuda 29 boredom; bore (a person)
personalny 0 personal; personnel, staff
rywalizować 27 to compete (with: z) <rywal
wszcząć 178 to start, to open (an inquiry) =wszczynać
prowokować 9 to provoke =sprowokować
grubość 10 thickness <gruby
ryzykowny 3 risky <ryzyko
optymizm 4 optimism
swoisty 62 distinctive, peculiar; a kind of <swój
ordynacja 1 (electoral) law, (tax) code
odbudować 7 to rebuild, to restore <budować =odbudowywać
londyński 11 London, of London <Londyn
sedno 15 heart (of the matter), crux, essence
brew 350 eyebrow
informatyczny 0 IT-, computing- <informatyka
klip 4 clip, music video
tancerz 37 dancer <taniec
hormon 4 hormone
losowy 0 random, chance <los
rzeź 208 slaughter, massacre
szwajcarski 11 Swiss <Szwajcaria
latarnia 31 street lamp, lantern; lighthouse
gwardia 1 guard (a military unit)
parafialny 0 parish (church, priest) <parafia
szambo 15 cesspit, septic tank
pułk 14 regiment
koszykówka 5 basketball <koszyk
klasowy 0 class- (at school or in society) <klasa
zgodność 10 agreement, conformity, compatibility <zgodny
Jadwiga 49 a woman’s name
ekscytować 201 to excite; (się) to get excited =podekscytować
podekscytować 7 to excite <ekscytować =ekscytować
kwitnąć 278 to bloom, flower; to flourish =zakwitnąć
sympatyczny 3 nice, likeable <sympatia
Madagaskar 22 Madagascar
zaniedbać 17 to neglect <dbać =zaniedbywać
terenowy 0 off-road; field-, local <teren
załatwiać 2 to arrange, to deal with, to sort out <załatwić =załatwić
bombardować 9 to bomb, to bombard <bomba =zbombardować
batalion 4 battalion
coroczny 0 annual, yearly <rok
dziennikarski 11 journalistic, journalist’s <dziennikarz
Bałtyk 14 the Baltic (Sea)
Oskar 104 a man’s name
kurator 36 guardian, probation officer; curator
przytulić 35 to hug, to cuddle, to hold close <tulić =przytulać
fenomen 4 phenomenon, marvel
profesjonalista 54 professional, expert <profesjonalny
losować 176 to draw (lots), pick at random <los =wylosować
niejaki 11 a certain, one (before a name) <jaki
rzetelny 3 reliable, conscientious, honest
wycinać 38 to cut out, to cut down <wyciąć =wyciąć
wpadka 5 slip-up, blunder <wpaść
kreatywność 10 creativity <kreatywny
dobór 65 selection, choice <dobrać
design 4 design (of objects, interiors)
troszczyć 64 (się) to care (for: o), to look after <troska =zatroszczyć
radar 22 radar
sporządzić 34 to draw up, to prepare, to make =sporządzać
naciskać 2 to press; to put pressure on <cisnąć =nacisnąć
marketingowy 0 marketing <marketing
roślinny 0 plant, vegetable, plant-based <roślina
Oświęcim 220 Oświęcim (site of the Auschwitz camp)
wielkanocny 0 Easter- <Wielkanoc
aktywista 54 activist <aktywny
podpalić 35 to set fire to, to set alight <palić =podpalać
głowica 28 warhead; head (of a machine) <głowa
narażać 2 to expose (to: na), put at risk <narazić =narazić
sztywny 3 stiff, rigid
komfort 8 comfort
obraźliwy 32 offensive, insulting <obrazić
spieszyć 668 (się) to hurry <pieszy =pospieszyć
propagandowy 0 propaganda, propagandist <propaganda
cofać 12 to move back, to reverse; (się) to step back <cofnąć =cofnąć
kombinować 53 to scheme, to wangle; to combine =skombinować
nadzorczy 26 supervisory <nadzór
uczęszczać 2 to attend (a school, a course) <częsty
oprawa 6 binding (of a book), frame; setting <oprawić
podporządkować 7 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać
architektoniczny 0 architectural <architektura
rekomendacja 1 recommendation <rekomendować
wrażliwość 10 sensitivity <wrażliwy
górnictwo 15 mining <górnik
zdobić 600 to decorate, to adorn =ozdobić
tango 50 tango
doświadczać 2 to experience, to undergo <doświadczyć =doświadczyć
biodro 145 hip
sztandar 22 banner, flag
parodia 1 parody
dynamiczny 3 dynamic <dynamika
pula 1 pool, pot (of money, prizes)
kwadrat 8 square
tabliczka 5 plaque, small sign; bar (of chocolate) <tablica
opiekuńczy 26 caring, protective; welfare (state) <opiekun
zaoszczędzić 34 to save (money, time) <oszczędzić =oszczędzać
Rita 18 a woman’s name
odgłos 4 sound, noise <głos
pokarm 4 food, nourishment; breast milk <karmić
obyczaj 60 custom, tradition; (plural) morals
segment 8 segment, section; wall unit
psychika 19 psyche, mind
mag 154 sorcerer, wizard
Damian 43 a man’s name
celebryta 106 celebrity
powiększać 2 to enlarge, to increase <powiększyć =powiększyć
sensowny 3 sensible, reasonable, meaningful <sens
przykładowy 0 sample, given as an example <przykład
rabat 8 discount
niepewny 3 uncertain, unsure <pewny
boks 4 boxing; stall, cubicle
magister 431 holder of a master’s degree
pociągać 2 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć
sobotni 81 Saturday <sobota
rozpaść 140 (się) to fall apart, to break up <paść =rozpadać
wspólnik 16 business partner; accomplice <wspólny
kaliber 407 calibre
ziemny 0 earth, ground; natural (gas) <ziemia
poszerzyć 13 to widen, to broaden, to expand <szeroki =poszerzać
Borys 43 a man’s name
szlachta 18 the nobility
kończyna 6 limb <koniec
adopcja 1 adoption <adoptować
dylemat 8 dilemma
czterdziesty 62 fortieth <czterdzieści
licznik 24 meter, counter; numerator <liczyć
koncentracyjny 0 concentration- (of a camp) <koncentracja
rozprzestrzeniać 2 to spread <rozprzestrzenić =rozprzestrzenić
kilo 55 kilo <kilogram
troje 236 three (children, or a mixed group)
nakazywać 101 to order, command <nakazać =nakazać
prymitywny 3 primitive, crude
koktajl 45 cocktail; milkshake, smoothie
zatruć 125 to poison, to contaminate <truć =zatruwać
zaniepokoić 161 to worry, to alarm <niepokoić =niepokoić
archeologiczny 0 archaeological <archeologia
pointa 18 punchline, point (of a story)
kukurydza 210 maize, sweetcorn
burak 245 beetroot; (insulting) yokel, lout
talk 14 talc, talcum powder
namalować 7 to paint (a picture) <malować =malować
niewidzialny 0 invisible <widzialny
fryzjer 36 hairdresser, barber
monopol 45 monopoly
nadzorować 9 to supervise, oversee <nadzór
odsłonić 216 to uncover, to reveal, to unveil =odsłaniać
godzić 392 to reconcile; (się) to agree (to: na) =pogodzić
pogarszać 12 to make worse; (się) to get worse <pogorszyć =pogorszyć
fikcyjny 0 fictional, fictitious <fikcja
zachwycać 12 to delight; (się) to rave about =zachwycić
ubóstwo 15 poverty <ubogi
wyprzedzać 2 to overtake; to be ahead of <wyprzedzić =wyprzedzić
wydawniczy 26 publishing, publisher’s <wydawnictwo
długoterminowy 0 long-term <termin
pluć 169 to spit =plunąć
fanatyk 16 fanatic
szczęka 19 jaw
autentyczny 3 authentic, genuine
pojemnik 24 container <pojemny
osiedlić 329 (się) to settle =osiedlać
przeważać 116 to predominate, to prevail <przeważyć =przeważyć
rozstrzygnąć 121 to settle, to decide, to resolve =rozstrzygać
szata 18 robe, garment
dojrzeć 650 to ripen, to mature; to catch sight of =dojrzewać
buzia 31 (affectionate) face, mouth; kiss
odsłona 6 new version; page view; scene (of a play) <odsłonić
pseudo 55 nickname, alias; pseudo-, sham <pseudonim
gejowski 11 gay <gej
nieoficjalny 0 unofficial, informal <oficjalny
analityk 16 analyst <analiza
anglojęzyczny 0 English-speaking, English-language <język
Zabrze 102 Zabrze (a city in Silesia)
subtelny 3 subtle, delicate
odczyt 8 reading (of a meter); lecture, talk <odczytać
wyczuwać 38 to sense, to feel, to detect <wyczuć =wyczuć
operować 9 to operate (on) =zoperować
turbo 55 turbo, turbocharger
jednorazowy 0 disposable, single-use; one-off <raz
norweski 11 Norwegian <Norwegia
takowy 0 such, such a one (formal) <taki
kaseta 18 cassette, tape
więzienny 0 prison- <więzienie
menadżer 104 manager
blondynka 5 blonde, fair-haired woman <blondyn
identyfikować 9 to identify =zidentyfikować
zmodyfikować 7 to modify <modyfikować =modyfikować
pośredni 81 indirect; intermediate <średni
nuta 18 note (in music); hint, touch
studnia 31 well (for water)
nieistotny 3 unimportant, irrelevant <istotny
nadmiar 22 excess, surplus <miara
podróżnik 16 traveller, explorer <podróż
pomocniczy 26 auxiliary, ancillary <pomocnik
zweryfikować 7 to verify <weryfikować =weryfikować
systematyczny 3 systematic, regular <system
łyżka 5 spoon
wyciek 14 leak, spill <wyciec
zwycięski 11 victorious, winning <zwycięzca
Nepal 45 Nepal
rakietowy 0 rocket, missile <rakieta
cukierek 193 a sweet, a piece of candy <cukier
odróżniać 12 to distinguish, to tell apart <odróżnić =odróżnić
wynajmować 9 to rent, to hire; to rent out, to let <wynająć =wynająć
wychowawczy 26 educational, of upbringing; childcare (leave) <wychować
perfekcyjny 3 perfect, flawless <perfekcja
fanka 5 fan (a woman) <fan
ozdobny 3 decorative, ornamental <ozdoba
truć 230 to poison =otruć
zarezerwować 7 to book, to reserve <rezerwować =rezerwować
poprawność 10 correctness <poprawny
skarpetka 5 sock <skarpeta
przepaść 224 to be lost, to vanish =przepadać
upadać 12 to fall (down), to collapse <upaść =upaść
obliczać 2 to calculate, work out <obliczyć =obliczyć
przymus 4 compulsion <musieć
dynamika 19 dynamics
autonomia 1 autonomy
brud 23 dirt
walnąć 121 to hit, to bang, to whack <walić =walić
mąka 19 flour
narta 18 ski
okupować 9 to occupy
odmienić 69 to transform; to inflect <zmienić =odmieniać
dojrzewać 12 to ripen, to mature <dojrzeć =dojrzeć
kontaktować 27 to put in touch; (się) to get in touch =skontaktować
opracowywać 30 to work out, to develop, to draw up <opracować =opracować
wciskać 2 to press, to push in, to squeeze in <wcisnąć =wcisnąć
zupełny 3 complete, total
koszyk 24 basket <kosz
zakazywać 30 to forbid, to ban <zakazać =zakazać
ława 6 bench; coffee table
skraść 308 to steal <kraść =kraść
ściąć 615 to cut down, to cut off; to behead <ciąć =ścinać
portugalski 11 Portuguese <Portugalia
animować 163 to animate
przebiec 699 to run (through, across); to go, to proceed <biec =przebiegać
zabudować 7 to build on, to develop; to build in <budować =zabudowywać
zasugerować 7 to suggest, to hint <sugerować =sugerować
ochronić 69 to protect (from: przed) <chronić =chronić
zając 591 hare
wielokrotny 0 multiple, repeated
krzywdzić 90 to harm, to hurt, to wrong =skrzywdzić
ukształtować 7 to shape, form <kształtować =kształtować
zamontować 7 to install, to fit, to mount <montować =montować
formować 9 to form, to shape <forma =uformować
krata 18 bars, grating; check (pattern)
zważyć 231 to weigh <ważyć =ważyć
zadeklarować 7 to declare, to pledge <deklarować =deklarować
zabrzmieć 689 to sound, to ring out <brzmieć =brzmieć
luksus 4 luxury
przewozić 228 to transport <wozić =przewieźć
wygoda 89 comfort, convenience
zniżka 5 discount, reduction <zniżyć
narzucić 40 to impose; to throw on <rzucić =narzucać
przesuwać 2 to move, to shift; to postpone <przesunąć =przesunąć
wymierzyć 13 to measure out; to aim <mierzyć =wymierzać
ucieszyć 231 to please, to delight; (się) to be glad <cieszyć =cieszyć
sąsiadka 5 neighbour (woman) <sąsiad
wdrażać 2 to implement, to put into practice <wdrożyć =wdrożyć
pudło 108 box; (at shooting) a miss
wystrzelić 35 to fire, to shoot; to launch <strzelić =wystrzeliwać
garnek 44 pot, saucepan
odtwarzać 2 to recreate, to restore; to play back <odtworzyć =odtworzyć
eliminować 9 to eliminate, to get rid of =wyeliminować
oszczędzić 34 to save; to spare =oszczędzać
wkraczać 12 to enter, to march in, to step in <wkroczyć =wkroczyć
kurczę 199 chick, chicken <kura
zdominować 7 to dominate, to prevail <dominować =dominować
bójka 5 fight, brawl <bić
przegapić 25 to miss, to overlook <gapić =przegapiać
uspokajać 12 to calm (down) <uspokoić =uspokoić
koncentracja 1 concentration <koncentrować
udokumentować 7 to document <dokumentować =dokumentować
ozdobić 714 to decorate, to adorn <zdobić =zdobić
wykopać 126 to dig up, to dig out <kopać =kopać
pomarańcza 210 orange (the fruit)
Zofia 1 a first name
dwieście 632 two hundred
zbroić 675 to arm <broń =uzbroić
skrytykować 7 to criticise <krytykować =krytykować
wydobywać 2 to extract, to get out; to mine <wydobyć =wydobyć
truskawka 5 strawberry
kapusta 205 cabbage
skonstruować 7 to construct <konstruować =konstruować
pianino 15 (upright) piano
pośrednik 16 middleman, agent
parasol 105 umbrella, sunshade
Mazowsze 102 Mazovia (the region around Warsaw)
zawołać 17 to call, to shout <wołać =wołać
wyskakiwać 222 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć
wyruszać 113 to set off, to set out <wyruszyć =wyruszyć
Rzymianin 148 Roman
trzynaście 127 thirteen
nadgarstek 44 wrist <garść
cytryna 6 lemon
zarzucić 40 to accuse (of); to throw over; to give up <rzucić =zarzucać
skarżyć 58 to sue; (się) to complain <skarga =zaskarżyć
zintegrować 7 to integrate <integrować =integrować
skłaniać 12 to induce, to prompt, to persuade <skłonić =skłonić
potępiać 2 to condemn <potępić =potępić
adoptować 9 to adopt (a child, an animal)
rozszerzać 2 to widen, to extend, to expand <rozszerzyć =rozszerzyć
odcinać 2 to cut off <odciąć =odciąć
darować 53 to give (as a present); to forgive <dar =podarować
przestępczy 26 criminal
spakować 7 to pack, to wrap <pakować =pakować
wyrastać 12 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć
gwałcić 157 to rape =zgwałcić
zburzyć 13 to demolish, to destroy <burzyć =burzyć
pękać 12 to burst, to crack, to split <pęknąć =pęknąć
odnajdywać 30 to find, to track down, to recover <odnaleźć =odnaleźć
konkurować 27 to compete
glob 4 globe, the Earth
spoglądać 12 to look, to glance (at: na) <oglądać =spojrzeć
urosnąć 321 to grow, to rise, to increase <rosnąć =rosnąć
gwóźdź 643 nail (for a hammer)
wsiadać 12 to get in, to get on, to board <wsiąść =wsiąść
wycofywać 30 to withdraw, to pull out <wycofać =wycofać
fikcja 1 fiction
przewieźć 226 to transport <wieźć =przewozić
jednoczesny 137 simultaneous <czas
ster 22 rudder, helm
wstawiać 38 to put in, to insert <wstawić =wstawić
wsiąść 233 to get in, to get on, to board <siąść =wsiadać
zalewać 2 to flood, to drench; to pour over <zalać =zalać
wybaczać 12 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 700 to swear, to vow =przysięgać
zrywać 2 to tear off; to pick; to break up (with: z) <zerwać =zerwać
malina 6 raspberry
przypuścić 71 to suppose; to launch (an attack) <puścić =przypuszczać
wspomóc 706 to support, to aid <pomóc =wspomagać
uświadamiać 2 to make aware; (sobie) to realise <uświadomić =uświadomić
uwalniać 2 to free, to release <uwolnić =uwolnić
przydzielić 35 to assign, to allocate <dzielić =przydzielać
powaga 49 seriousness
uruchamiać 2 to start (up), to launch <uruchomić =uruchomić
ujmować 9 to grasp, to capture; to put (in words) <ująć =ująć
uporządkować 7 to tidy, to put in order <porządkować =porządkować
wędrować 27 to wander, to hike =powędrować
zredukować 7 to reduce <redukować =redukować
Słowianin 148 a Slav
stopniowy 0 gradual <stopień
widelec 264 fork <widły
paka 19 crate; (slang) gang, jail
urządzać 2 to furnish, to arrange, to organise <urządzić =urządzić
gubić 131 to lose, to mislay; (się) to get lost =zagubić
zakląć 178 to swear; to cast a spell on <kląć =kląć
przestraszyć 13 to frighten, to scare; to haunt <straszyć =straszyć
patelnia 31 frying pan
brzoza 188 birch
zrzucać 2 to throw off, to drop, to shed <zrzucić =zrzucić
przesadzić 34 to exaggerate, to overdo it; to transplant <sadzić =przesadzać
urazić 93 to offend, to hurt =urażać
zakłócać 2 to disturb, to disrupt <zakłócić =zakłócić
Białorusin 66 a Belarusian <Białoruś
wyszkolić 35 to train, to instruct <szkolić =szkolić
kaszel 410 cough
zaprzyjaźnić 47 (się) to make friends (with: z) <przyjaźnić =przyjaźnić
zaległość 10 something overdue; (plural) backlog <zaległy
chwytać 2 to grab <chwycić =chwycić
wypuszczać 2 to let out, to release; to drop <wypuścić =wypuścić
orientować 53 to orientate; (się) to realise, to work out =zorientować
lewak 16 leftie (disparaging) <lewy
likwidować 9 to close down, to abolish, to get rid of =zlikwidować
słynąć 672 to be famous (for: z)
przywracać 2 to restore, to bring back <przywrócić =przywrócić
grzać 687 to heat, to warm =ogrzać
wydzielać 2 to secrete; to set apart <wydzielić =wydzielić
uniemożliwić 25 to make impossible, to prevent <niemożliwy =uniemożliwiać
ogrom 4 enormity, vastness
łacina 6 Latin
przejawiać 2 to display, to manifest <jawić =przejawić
zaryzykować 63 to risk, to take a risk <ryzykować =ryzykować
jogurt 8 yoghurt
szesnaście 127 sixteen
szynka 5 ham
nacisnąć 181 to press; to put pressure on <cisnąć =naciskać
zdejmować 53 to take off, to take down <zdjąć =zdjąć
zasłaniać 2 to cover, to block (a view) <zasłonić =zasłonić
odzwierciedlić 329 to reflect, to mirror =odzwierciedlać
twór 65 creation, formation <tworzyć
interweniować 27 to intervene
klawisz 48 key (of a keyboard or piano)
równoległy 75 parallel
szampon 4 shampoo
oburzać 141 to outrage; (się) to be outraged <oburzyć =oburzyć
obrócić 40 to turn; (się) to turn round =obracać
wymuszać 2 to force, to extort <wymusić =wymusić
intelekt 8 intellect
dżem 4 jam
zanotować 7 to note down; to record <notować =notować
negocjować 9 to negotiate =wynegocjować
pobawić 237 (się) to play (for a while) <bawić =bawić
biegacz 37 runner <biegać
wyniknąć 707 to result, to follow (from: z) =wynikać
uregulować 7 to regulate, to adjust; to settle (a bill) <regulować =regulować
zbroja 164 armour (a suit of) <broń
pojmować 9 to grasp, to comprehend <pojąć =pojąć
ozdoba 147 decoration <zdobić
Podlasie 56 Podlasie (a region in the east)
wyszukać 17 to find, to look up <szukać =wyszukiwać
władać 12 to rule; to have command of (a language)
wybuchać 12 to explode, to erupt, to break out <wybuchnąć =wybuchnąć
rozliczać 2 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć
orzekać 2 to rule, to pronounce (in court) <orzec =orzec
utopić 25 to drown, to sink <topić =topić
oddalać 12 to dismiss (a claim); (się) to move away <oddalić =oddalić
wyżywić 82 to feed, to provide food for <żywić =żywić
przywiązywać 30 to tie (to: do); (się) to become attached <przywiązać =przywiązać
ostrożny 3 careful
wróbel 576 sparrow
ilustrować 9 to illustrate =zilustrować
spłonąć 234 to burn, to blaze, to be on fire <płonąć =płonąć
rozpadać 12 (się) to fall apart, to break up <rozpaść =rozpaść
delfin 85 dolphin
łokieć 613 elbow
zapadać 12 to fall (night, silence); (się) to cave in <zapaść =zapaść
sprowokować 7 to provoke <prowokować =prowokować
wpuszczać 38 to let in, to admit <wpuścić =wpuścić
mrok 14 darkness, dusk
skarpeta 18 sock
posadzić 34 to plant <sadzić =sadzić
posuwać 12 to move, to push along; (się) to advance <posunąć =posunąć
przytulać 2 to hug, to cuddle, to hold close <przytulić =przytulić
odpalać 2 to start (an engine); to fire, to launch <odpalić =odpalić
przeczyć 64 to deny, to contradict =zaprzeczyć
chwycić 300 to grab =chwytać
przeszkodzić 142 to get in the way, to prevent <szkodzić =przeszkadzać
gęś 263 goose
dostawić 25 to add (a chair next to others) <stawiać =dostawiać
wyprawić 25 to send off; to throw (a party) =wyprawiać
sklepik 14 small shop; (school) tuck shop <sklep
opaść 322 to fall, to drop, to subside <paść =opadać
wynaleźć 679 to invent <znaleźć =wynajdować
cisnąć 649 to press, to pinch
wieszać 2 to hang, to hang up (a coat, a picture) =powiesić
ustępować 27 to give way, to yield; to resign <ustąpić =ustąpić
oddzielać 2 to separate, to divide off <oddzielić =oddzielić
wyemitować 7 to emit; to broadcast; to issue (shares) <emitować =emitować
porywać 2 to kidnap, to hijack; to sweep away; to tear <porwać =porwać
montować 9 to install, to fit, to mount =zamontować
śmietana 6 cream, sour cream
męka 656 torment
spódnica 28 skirt <spód
sznur 76 rope, string
wyprawiać 38 to send off; to throw (a party) <wyprawić =wyprawić
przyspieszać 2 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć
edytować 53 to edit
mrówka 5 ant
skazywać 30 to sentence, to condemn (to: na) <skazać =skazać
przelać 159 to pour (across); to transfer (money) <lać =przelewać
grzebać 151 to rummage, to poke about; to bury =pogrzebać
konkret 8 hard fact, specific detail
ewakuować 53 to evacuate
żarówka 5 light bulb <żar
przekształcać 2 to transform, to convert, to turn (into: w) <przekształcić =przekształcić
postąpić 82 to act, to behave <stąpać =postępować
hodować 9 to breed, to grow =wyhodować
wiewiórka 5 squirrel
serdeczny 3 warm, hearty <serce
rasista 54 racist <rasa
rozdzielać 2 to separate, to split up; to hand out <rozdzielić =rozdzielić
kogut 416 cockerel, rooster
oszacować 7 to estimate, to value <szacować =szacować
zezwalać 12 to permit, to allow <zezwolić =zezwolić
wskoczyć 83 to jump in, hop on <skoczyć =wskakiwać
nieustanny 0 incessant
pocieszać 12 to comfort, to console, to cheer up <pocieszyć =pocieszyć
wypłacać 2 to pay out; to withdraw (cash) <wypłacić =wypłacić
zaboleć 688 to hurt, to ache <boleć =boleć
egzekwować 9 to enforce =wyegzekwować
Holender 651 Dutchman
wydzielić 35 to secrete; to set apart <dzielić =wydzielać
sosna 310 pine, pine tree
dostosowywać 30 to adapt, to adjust (to: do) <dostosować =dostosować
gardzić 179 to despise =wzgardzić
dziedzic 59 heir; squire
wypłacić 40 to pay out; to withdraw (cash) <płacić =wypłacać
poszerzać 2 to widen, to broaden, to expand <poszerzyć =poszerzyć
jeż 268 hedgehog
odważyć 88 (się) to dare <ważyć =odważać
peron 4 platform (at a station)
zobowiązywać 297 to oblige, to commit; (się) to undertake <zobowiązać =zobowiązać
szal 105 shawl, scarf
rozwalać 12 to wreck, to smash, to knock down <rozwalić =rozwalić
skopiować 7 to copy <kopiować =kopiować
czworo 640 four (children, or a mixed group)
objawiać 12 to reveal; (się) to appear, show itself <objawić =objawić
nazizm 4 Nazism
odzyskiwać 87 to recover, to regain, to get back <odzyskać =odzyskać
prestiż 78 prestige
pędzić 90 to rush, to drive (cattle) =popędzić
obsadzić 34 to fill (a post), to cast; to plant <sadzić =obsadzać
wysiąść 233 to get off, to get out (of a bus, a car) <siąść =wysiadać
zużywać 2 to use up, to consume; to wear out <zużyć =zużyć
sznurek 44 string, cord <sznur
wyrywać 2 to pull out, to tear out, to snatch <wyrwać =wyrwać
doradzić 142 to advise <radzić =doradzać
marynarz 37 sailor
oświadczać 113 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć
pedagogika 19 pedagogy
przetestować 7 to test <testować =testować
udusić 96 to strangle; (się) to suffocate <dusić =dusić
wiadomy 0 known, certain <wiedzieć
nierówny 3 uneven, unequal <równy
uszanować 7 to respect; to look after (things) <szanować =szanować
względny 3 relative <wzgląd
dokumentować 9 to document <dokument =udokumentować
zjawić 82 (się) to turn up, to appear <jawić =zjawiać
dech 661 breath
ciec 673 to flow, to leak
pion 4 vertical; department
krzyknąć 239 to shout, to cry out <krzyczeć =krzyczeć
naładować 7 to load; to charge (a battery) <ładować =ładować
zapalać 2 to light, to switch on; to have a smoke <zapalić =zapalić
zacytować 7 to quote, to cite <cytować =cytować
uzasadniać 2 to justify, to give reasons for <uzasadnić =uzasadnić
zwiedzić 34 to visit, to tour =zwiedzać
pycha 191 pride, conceit; (food) yum!
olewać 38 to ignore, to not bother with (slang) <olać =olać
wrona 6 crow
zasypiać 46 to fall asleep <zasnąć =zasnąć
samobójca 41 suicide (the person) <zabójca
ściskać 2 to squeeze, to hug <ścisnąć =ścisnąć
przejawić 82 to display, to manifest <jawić =przejawiać
instalować 53 to install =zainstalować
zmotywować 7 to motivate; to justify <motywować =motywować
maksimum 52 maximum
osiemnaście 127 eighteen
odznaczać 2 to decorate; (się) to stand out <odznaczyć =odznaczyć
ewidentny 0 evident, obvious
sfinansować 7 to finance, to fund <finansować =finansować
zabiegać 12 to strive (for: o) <biegać
wygłaszać 2 to deliver (a speech), to give (a talk) <wygłosić =wygłosić
przeanalizować 7 to analyse <analizować =analizować
marchew 276 carrot, carrots
ocalać 46 to save, rescue <ocalić =ocalić
pogratulować 97 to congratulate <gratulować =gratulować
spacerować 27 to stroll, go for a walk <spacer
mentalny 0 mental
obrzydzić 34 to put (someone) off =obrzydzać
przybliżać 2 to bring closer; to explain, to outline <przybliżyć =przybliżyć
żar 22 glow, heat, embers
opatrzyć 13 to dress (a wound) <patrzeć =opatrywać
osłabiać 2 to weaken <osłabić =osłabić
krawat 207 tie, necktie
odradzać 2 (się) to be reborn, to revive <odrodzić =odrodzić
przesłuchiwać 87 to question, to interrogate; to listen to <przesłuchać =przesłuchać
wydajny 3 efficient, productive <wydać
zakręcić 40 to turn, to spin; to turn off (a tap) <kręcić =kręcić
wyczerpywać 101 to exhaust, to use up <wyczerpać =wyczerpać
wysiadać 12 to get off, get out (of a bus, a car) <siadać =wysiąść
nieobecny 0 absent <obecny
bocian 85 stork
dyskryminować 176 to discriminate against
rozprzestrzenić 69 to spread <przestrzeń =rozprzestrzeniać
pomodlić 695 (się) to pray <modlić =modlić
fałsz 60 falsehood
rozstrzygać 2 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
nakręcać 38 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić
winogrono 15 grape <wino
plastyka 19 visual arts
izolować 9 to isolate; to insulate
znienawidzić 333 to hate <nienawidzić =nienawidzić
nagradzać 2 to reward, give a prize to <nagrodzić =nagrodzić
wytrzymywać 101 to stand, to endure; to last, to hold out <wytrzymać =wytrzymać
rozkazać 671 to order <kazać =rozkazywać
gruszka 5 pear <grusza
ocet 452 vinegar
podtrzymać 17 to hold up, to support; to keep up <trzymać =podtrzymywać
sześćdziesiąt 162 sixty
przebyć 138 to cover (a distance), to go through =przebywać
przedłużać 2 to extend, to prolong, to lengthen <przedłużyć =przedłużyć
oszaleć 703 to go wild, to rage; to be mad (about: za) <szaleć =szaleć
aktualizować 9 to update <aktualny =zaktualizować
obciążać 2 to load, burden; to charge <obciążyć =obciążyć
porzucać 2 to abandon, to give up, to dump <porzucić =porzucić
dwunasty 62 twelfth <dwanaście
dziewięćdziesiąty 57 ninetieth <dziewięćdziesiąt
czternaście 127 fourteen
rebelia 1 rebellion
siedemnaście 127 seventeen
przeznaczać 38 to allocate, to set aside (for: na) <przeznaczyć =przeznaczyć
wieprzowina 6 pork <wieprzowy
trzynasty 62 thirteenth <trzynaście
rozpraszać 2 to scatter, to disperse; to distract <rozproszyć =rozproszyć
dosłowny 3 literal <słowo
pociąć 320 to cut up <ciąć =ciąć
zwalczyć 13 to overcome, to beat <walczyć =zwalczać
śliwka 5 plum <śliwa
stłumić 25 to suppress, to stifle, to muffle <tłumić =tłumić
płat 207 slice, flake, lobe
zaczerpnąć 121 to draw, to scoop; to take (a breath) <czerpać =czerpać
wsadzać 46 to put in, to stick in; to put in prison <wsadzić =wsadzić
stanowczy 26 firm, decisive
przemienić 69 to transform <zmienić =przemieniać
groza 188 horror, dread
porazić 93 to paralyse, to shock (electricity) =porażać
zasłonić 216 to cover, to block (a view) =zasłaniać
wyciec 331 to leak out <ciec =wyciekać
łabędź 212 swan
ochrzcić 316 to baptise <chrzcić =chrzcić
zaopiekować 63 (się) to look after, to take care of <opiekować =opiekować
uzależniać 12 to make dependent; (się) to get addicted <uzależnić =uzależnić
doradzać 12 to advise <doradzić =doradzić
setny 0 hundredth <sto
pozbywać 46 (się) to get rid of <pozbyć =pozbyć
potoczyć 88 (się) to roll; to go (of events) <toczyć =toczyć
wyemigrować 97 to emigrate <emigrować =emigrować
psychiatria 1 psychiatry
zaszczepić 25 to vaccinate; to graft (a plant) <szczepić =szczepić
zakonnik 16 monk <zakon
ogolić 691 to shave <golić =golić
eksplodować 134 to explode
sporządzać 2 to draw up, to prepare, to make <sporządzić =sporządzić
paragon 4 receipt (from a till)
szalik 24 scarf <szal
czarownik 16 wizard, sorcerer <czar
strych 80 attic, loft
podległy 75 subordinate <podlegać
jednoczyć 64 to unite, to unify =zjednoczyć
skusić 692 to tempt <kusić =kusić
odpuszczać 46 to let go, to give up; to forgive (sins) <odpuścić =odpuścić
dogadywać 332 (się) to get on (with: z) <dogadać =dogadać
ufundować 7 to fund; to treat (someone to) <fundować =fundować
zwyciężać 12 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
wstrzymywać 30 to hold back, to suspend, to stop <wstrzymać =wstrzymać
pobyć 223 to be, to stay (for a while) <być
ustanawiać 2 to establish; to set (a record) <ustanowić =ustanowić
Słowak 16 a Slovak
sześćdziesiąty 57 sixtieth <sześćdziesiąt
wołowina 6 beef <wołowy
wypromować 7 to promote <promować =promować
zadowalać 12 to satisfy, to please <zadowolić =zadowolić
zrównać 17 to level, to equate; (się) to draw level (with: z) <równać =równać
magnes 4 magnet
zafascynować 7 to fascinate; (się) to be fascinated <fascynować =fascynować
zahamować 7 to brake; to hold back, to inhibit <hamować =hamować
rosół 171 clear chicken soup
trzysta 326 three hundred
modyfikować 9 to modify =zmodyfikować
poćwiczyć 88 to practise, to exercise, to train <ćwiczyć =ćwiczyć
przyzwyczajać 117 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić
uformować 7 to form, to shape <formować =formować
perfekcja 1 perfection
przetworzyć 158 to process, to convert <tworzyć =przetwarzać
spóźniać 12 (się) to be late (for: na) <spóźnić =spóźnić
przedyskutować 7 to discuss, to debate <dyskutować =dyskutować
edukować 9 to educate
obsłużyć 13 to serve (customers) <służyć =obsługiwać
profesja 1 profession
kroczyć 64 to stride <krok
wdzięk 14 charm, grace
komplikować 119 to complicate =skomplikować
sofa 6 sofa, couch
demonstrować 9 to demonstrate =zademonstrować
jedenasty 62 eleventh <jedenaście
genetyka 19 genetics <gen
weryfikować 9 to verify =zweryfikować
łaźnia 31 public baths
widły 676 pitchfork
leń 653 lazy person
transmitować 9 to broadcast, to transmit
ciężarowy 0 for freight <ciężar
wiśnia 31 (sour) cherry, cherry tree
zaległy 75 overdue
klasyfikować 9 to classify =sklasyfikować
gromada 29 group, bunch
pozbawiać 2 to deprive (of something) <pozbawić =pozbawić
konstruować 53 to construct =skonstruować
zaopatrywać 30 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć
wyrównywać 30 to level, to even out; to equalise <wyrównać =wyrównać
wyzwalać 2 to liberate, to free, to release <wyzwolić =wyzwolić
skomponować 7 to compose <komponować =komponować
pożyczać 2 to lend; to borrow (from: od) <pożyczyć =pożyczyć
zawstydzić 34 to put to shame; (się) to feel ashamed <wstydzić =wstydzić
wyjmować 53 to take out, to remove <wyjąć =wyjąć
kołdra 275 duvet, quilt
wcielać 2 to incorporate; (się) to play (a role) <wcielić =wcielić
skracać 2 to shorten, to cut short <skrócić =skrócić
starczać 73 to be enough, to last <starczyć =starczyć
przemieścić 71 to move, to shift <miejsce =przemieszczać
ogrzać 159 to warm, to heat <grzać =ogrzewać
nabywać 2 to acquire, purchase (formal) <nabyć =nabyć
dwukrotny 0 double, twofold
chłód 51 chill, coolness
pożałować 63 to regret, to be sorry (for) <żałować =żałować
sałata 18 lettuce
solidarny 3 loyal to each other, showing solidarity
krawiec 124 tailor
zeznawać 301 to testify, to state <zeznać =zeznać
zaspokajać 2 to satisfy, to meet (a need) <zaspokoić =zaspokoić
redukować 9 to reduce =zredukować
spierać 46 (się) to argue
pielęgnować 9 to nurse, to tend
nafta 18 paraffin, kerosene
wyłączny 0 exclusive <wyłączyć
wręczać 2 to hand over, to present <wręczyć =wręczyć
wymieszać 17 to mix, to stir <mieszać =mieszać
siąść 233 to sit down =siadać
ulokować 7 to place, to invest <lokować =lokować
komponować 9 to compose =skomponować
ateizm 4 atheism
rozkazywać 101 to order <rozkazać =rozkazać
sierp 74 sickle
porozumiewać 46 (się) to communicate (with: z) <porozumieć =porozumieć
wyspecjalizować 7 (się) to specialise (in: w) <specjalizować =specjalizować
zbytni 81 excessive <zbyt
napadać 2 to attack, assault <napaść =napaść
zwlekać 46 to put off, to delay (with: z) <wlec
otruć 125 to poison <truć =truć
wieprz 268 hog
osłaniać 2 to shield <osłonić =osłonić
wywalać 46 to chuck out; to sack; (się) to fall over <wywalić =wywalić
rozerwać 95 to tear apart; (się) to have some fun <rwać =rozrywać
czarować 27 to cast spells, to charm <czar =oczarować
wypalać 38 to burn out; to smoke; to fire (a gun) <wypalić =wypalić
błękit 8 sky blue
odwieźć 226 to drive (someone) home or back <wieźć =odwozić
załamywać 101 to break; (się) to break down, to collapse <załamać =załamać
zjawiać 103 (się) to turn up, to appear <zjawić =zjawić
odsuwać 38 to move away, to push aside <odsunąć =odsunąć
zaktualizować 7 to update <aktualizować =aktualizować
zinterpretować 7 to interpret <interpretować =interpretować
siedemdziesiąty 57 seventieth <siedemdziesiąt
pięćset 327 five hundred
anonim 4 anonymous letter
zapamiętywać 144 to remember, to memorise <zapamiętać =zapamiętać
wykreować 7 to create, shape <kreować =kreować
zaprogramować 7 to program <programować =programować
nakarmić 25 to feed; to breastfeed <karmić =karmić
aplikować 9 to apply (for: o)
przelewać 2 to pour (across); to transfer (money) <przelać =przelać
wstępować 27 to join, to enter; to drop in <wstąpić =wstąpić
zawieszać 2 to hang up; to suspend <zawiesić =zawiesić
rzeźnik 16 butcher <rzeź
zwątpić 82 to doubt, to have doubts (about: w) <wątpić =wątpić
przebudować 7 to rebuild, to convert <budować =przebudowywać
wyprać 698 to wash (clothes) <prać =prać
grzebień 91 comb
siedemdziesiąt 162 seventy
sygnalizować 9 to signal <sygnał =zasygnalizować
wyhodować 7 to breed, to grow <hodować =hodować
braknąć 682 to be lacking, to run out =zabraknąć
tajemny 3 secret, arcane
osiemdziesiąt 162 eighty
eksploatować 9 to exploit, to run (machines)
uprzedzać 113 to warn (in advance); to forestall <uprzedzić =uprzedzić
potrzymać 70 to hold (for a while) <trzymać =trzymać
fundować 53 to fund; to treat (someone to) =ufundować
odsłaniać 2 to uncover, to reveal, to unveil <odsłonić =odsłonić
świerk 187 spruce
przyłączać 38 to attach, to connect; (się) to join in <przyłączyć =przyłączyć
wór 677 sack
zakwestionować 7 to question, challenge <kwestionować =kwestionować
zbombardować 7 to bomb, to bombard <bombardować =bombardować
przywozić 228 to bring (by car, train, plane) <przywieźć =przywieźć
odnawiać 2 to renew, to renovate <odnowić =odnowić
wielbić 674 to adore, to worship
zatwierdzać 2 to approve, to confirm <zatwierdzić =zatwierdzić
Ruś 243 Rus (the old East Slavic lands)
lotnik 16 airman <lot
doznawać 690 to experience, to suffer (an injury) <doznać =doznać
przystępować 27 to set about, to begin; to join <przystąpić =przystąpić
krzyżować 9 to cross <skrzyżować =skrzyżować
teka 19 briefcase, portfolio
zaimponować 63 to impress <imponować =imponować
wołowy 0 beef (made of) <wół
oczarować 7 to enchant, to charm <czarować =czarować
odnotowywać 696 to note, to record <odnotować =odnotować
manifestować 27 to demonstrate, to show =zamanifestować
obalać 2 to overthrow, topple; to refute <obalić =obalić
spocząć 702 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
tulipan 309 tulip
piętnasty 62 fifteenth <piętnaście
ścinać 2 to cut down, to cut off; to behead <ściąć =ściąć
rwać 662 to tear, to pluck =porwać
wygenerować 7 to generate, to produce <generować =generować
osiemdziesiąty 57 eightieth <osiemdziesiąt
zaapelować 97 to appeal (to: do, for: o) <apelować =apelować
podążyć 83 to follow, to head (for) <dążyć =podążać
zabawiać 12 to entertain <zabawić =zabawić
wskakiwać 717 to jump in, hop on <wskoczyć =wskoczyć
Helsinki 402 Helsinki
sygnalizacja 1 signalling, signals; traffic lights <sygnalizować
odetchnąć 135 to take a breath; to breathe a sigh of relief <dech =oddychać
archeologia 1 archaeology
zasilić 35 to power, to supply, to feed <siła =zasilać
zaprotestować 97 to protest <protestować =protestować
odmieniać 719 to transform; to inflect <odmienić =odmienić
nastawiać 38 to set, adjust; to put on (to cook) <nastawić =nastawić
zaskarżyć 13 to challenge (a ruling), to appeal against <skarżyć =skarżyć
powierzać 2 to entrust <powierzyć =powierzyć
blondyn 66 blond man
tysięczny 0 thousandth <tysiąc
zmodernizować 7 to modernise <modernizować =modernizować
bezsens 4 nonsense, pointlessness <sens
sklasyfikować 7 to classify <klasyfikować =klasyfikować
pokłócić 694 (się) to quarrel, argue <kłócić =kłócić
wylosować 7 to draw (lots), pick at random <losować =losować
zmanipulować 7 to manipulate <manipulować =manipulować
skłamać 693 to lie, tell lies <kłamać =kłamać
podpalać 38 to set fire to, to set alight <podpalić =podpalić
integrować 9 to integrate =zintegrować
tożsamy 0 identical <sam
zaniedbywać 144 to neglect <zaniedbać =zaniedbać
wykańczać 2 to finish off; to wear out <wykończyć =wykończyć
narciarz 37 skier <narta
udekorować 7 to decorate <dekorować =dekorować
nieruchomy 0 motionless <ruch
popytać 143 to ask around <pytać
powiadamiać 2 to notify, to inform <powiadomić =powiadomić
konsultować 9 to consult =skonsultować
rekrutować 9 to recruit =zrekrutować
zlecać 2 to commission, to assign, to order (work) <zlecić =zlecić
siedemset 633 seven hundred
dekorować 9 to decorate =udekorować
prawosławie 56 Orthodoxy (Eastern Church) <sława
przechować 17 to store, to keep <chować =przechowywać
porażać 12 to paralyse, to shock (electricity) <porazić =porazić
podwórze 102 yard, courtyard <dwór
zademonstrować 7 to demonstrate <demonstrować =demonstrować
przycisnąć 181 to press (down, against) <cisnąć =przyciskać
przydzielać 38 to assign, to allocate <przydzielić =przydzielić
opóźniać 2 to delay, to hold up <opóźnić =opóźnić
tkać 238 to weave =utkać
zarażać 12 to infect; (się) to catch (an illness) <zarazić =zarazić
podwyższać 2 to raise, to increase <podwyższyć =podwyższyć
osłonić 216 to shield =osłaniać
uprawniać 141 to entitle, to authorise <uprawnić =uprawnić
mundurek 44 school uniform <mundur
dziewięćdziesiąt 162 ninety
wykreślić 35 to cross out; to plot <kreślić =wykreślać
skonsultować 7 to consult <konsultować =konsultować
formułować 53 to formulate, to word =sformułować
toast 92 toast (to somebody’s health)
rekomendować 9 to recommend =zarekomendować
lokować 9 to place, to invest =ulokować
pobłogosławić 25 to bless <błogosławić =błogosławić
odbudowywać 30 to rebuild, to restore <odbudować =odbudować
wywnioskować 118 to conclude, to infer <wnioskować =wnioskować
pleść 665 to weave, to braid; to babble =zapleść
nalać 159 to pour <lać =lać
czterysta 326 four hundred
rozczarowywać 289 to disappoint; (się) to be disappointed <rozczarować =rozczarować
wynegocjować 7 to negotiate <negocjować =negocjować
uszkadzać 2 to damage, to injure <uszkodzić =uszkodzić
wliczyć 13 to include, to count in <liczyć =wliczać
upraszczać 12 to simplify <uprościć =uprościć
administrować 9 to administer, to manage
tknąć 319 to touch (at all)
dziewiętnaście 629 nineteen
ścierać 2 to wipe off, to rub out; to grate <zetrzeć =zetrzeć
podłączać 38 to connect, to plug in <podłączyć =podłączyć
dopasowywać 30 to fit, to match, to adjust <dopasować =dopasować
szesnasty 62 sixteenth <szesnaście
widzialny 0 visible <widzieć
czternasty 62 fourteenth <czternaście
porządkować 9 to tidy, to put in order <porządek =uporządkować
różnicować 9 to differentiate, to diversify =zróżnicować
przemieniać 12 to transform <przemienić =przemienić
uchwalać 38 to pass, to adopt (a law) <uchwalić =uchwalić
upewniać 46 to assure; (się) to make sure <upewnić =upewnić
odrywać 2 to tear off, to tear away <oderwać =oderwać
pozazdrościć 323 to envy, to be jealous of <zazdrościć =zazdrościć
konserwatyzm 4 conservatism
tulić 669 to cuddle =przytulić
oprawić 25 to frame, to bind =oprawiać
fiolet 8 purple, violet
wojować 27 to wage war <wojna
oświetlać 2 to light, to light up, to illuminate <oświetlić =oświetlić
rozśmieszyć 88 to amuse, to make (someone) laugh <śmieszyć =śmieszyć
rozrywać 2 to tear apart <rwać =rozerwać
osiemnasty 62 eighteenth <osiemnaście
pięćdziesiąty 57 fiftieth <pięćdziesiąt
zbyć 138 to brush off; to sell off =zbywać
zaśmiać 335 (się) to laugh, to give a laugh <śmiać =śmiać
asystować 27 to assist
pozywać 38 to sue, to take to court <pozwać =pozwać
skonfrontować 7 to confront, to compare <konfrontować =konfrontować
zrekonstruować 7 to reconstruct <rekonstruować =rekonstruować
wynagradzać 2 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić
zatroszczyć 88 (się) to care (for: o), to look after <troszczyć =troszczyć
uważny 3 attentive, careful <uwaga
rozbudowywać 30 to extend, to expand, to develop <rozbudować =rozbudować
zatruwać 2 to poison, to contaminate <zatruć =zatruć
redagować 9 to edit =zredagować
wypożyczać 38 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć
poskutkować 97 to work, to have an effect <skutkować =skutkować
upolować 7 to hunt (for: na) <polować =polować
ścisnąć 181 to squeeze <cisnąć =ściskać
sumować 9 to add up <suma =zsumować
wytatuować 118 to tattoo <tatuować =tatuować
nakreślić 35 to sketch, to outline <kreślić =kreślić
równoczesny 137 simultaneous <czas
machnąć 135 to wave <machać =machać
osadzać 2 to set, to fix in place; to put in prison <osadzić =osadzić
wyciekać 141 to leak out <wyciec =wyciec
zawiadamiać 12 to inform, to notify <zawiadomić =zawiadomić
przedsiębiorczy 26 enterprising
ulotny 3 fleeting
syty 112 full, not hungry any more
rodzony 136 one’s own (brother, mother: by birth) <rodzić
wznawiać 38 to resume, to renew <wznowić =wznowić
obsadzać 2 to fill (a post), to cast; to plant <obsadzić =obsadzić
zirytować 118 to irritate; (się) to get annoyed <irytować =irytować
posmakować 63 to taste; to be to one’s liking <smakować =smakować
rezerwować 53 to book, to reserve =zarezerwować
siedemnasty 62 seventeenth <siedemnaście
wieprzowy 0 pork (made of) <wieprz
ubezpieczać 2 to insure <ubezpieczyć =ubezpieczyć
uszyć 125 to sew <szyć =szyć
konsumować 53 to consume =skonsumować
emigrować 134 to emigrate =wyemigrować
osiemset 634 eight hundred
zakwitnąć 328 to come into bloom <kwitnąć =kwitnąć
zombi 606 zombie
wysilać 103 (się) to make an effort <wysilić =wysilić
pospieszyć 88 (się) to hurry <spieszyć =spieszyć
zawahać 70 (się) to hesitate <wahać =wahać
stąpać 12 to tread, to step
trudnić 683 (się) to do for a living <trud
zestawiać 38 to put together; to compare <zestawić =zestawić
zilustrować 7 to illustrate <ilustrować =ilustrować
dziewiętnasty 62 nineteenth <dziewiętnaście
ponawiać 38 to renew, to repeat <ponowić =ponowić
oszczędny 3 thrifty, economical
dotować 163 to subsidise
skontrolować 7 to check, to control <kontrolować =kontrolować
zażartować 97 to joke, to be kidding <żartować =żartować
wysłuchiwać 709 to listen to, to hear out <wysłuchać =wysłuchać
sznurówka 5 shoelace <sznurować
wszczynać 2 to start, to open (an inquiry) <wszcząć =wszcząć
wymierzać 2 to measure out; to aim <wymierzyć =wymierzyć
przełamywać 101 to break, to overcome, to break through <przełamać =przełamać
sześćset 327 six hundred
migrować 27 to migrate
śmigło 313 propeller
herbatnik 403 plain biscuit (eaten with tea) <herbata
przystosowywać 30 to adapt, to adjust (to: do) <przystosować =przystosować
powędrować 97 to wander, to hike <wędrować =wędrować
równoważyć 58 to balance, to offset =zrównoważyć
zanieczyszczać 2 to pollute, to contaminate <zanieczyścić =zanieczyścić
wyposażać 38 to equip, to fit out (with: w) <wyposażyć =wyposażyć
wlec 686 to drag
ostatek 44 remnant, the last of
niewątpliwy 32 undoubted <wątpliwy
zniżać 46 to lower <zniżyć =zniżyć
wystygnąć 328 to cool down, go cold <stygnąć =stygnąć
delegować 53 to delegate =oddelegować
firanka 5 net curtain <firana
zeżreć 716 to scoff, to gobble up <żreć =żreć
igrać 46 to toy (with), to trifle <gra
obrzydzać 73 to put (someone) off <obrzydzić =obrzydzić
spowiadać 46 to hear confession; (się) to confess =wyspowiadać
przyśnić 334 (się) to appear in a dream <śnić =śnić
śliwa 6 plum tree
modernizować 655 to modernise =zmodernizować
obiec 232 to run round <biec =obiegać
opanowywać 152 to bring under control; to master (a skill) <opanować =opanować
adaptować 9 to adapt, to convert
stygnąć 278 to cool down, go cold =wystygnąć
dystrybuować 176 to distribute
napinać 2 to tighten, tense <napiąć =napiąć
ubiec 232 to beat (someone) to it; (time) to go by =ubiegać
kląć 652 to swear, to curse =zakląć
wysilić 680 (się) to make an effort <siła =wysilać
zapoznawać 712 to acquaint; (się) to get to know <zapoznać =zapoznać
korespondować 27 to correspond
oddelegować 7 to delegate, to second <delegować =delegować
wściekać 117 (się) to get furious <wściec =wściec
zredagować 7 to edit <redagować =redagować
zadłużać 46 to put into debt; (się) to get into debt <zadłużyć =zadłużyć
sunąć 305 to glide, to slide
przynależny 0 belonging, due <należeć
czołgać 12 (się) to crawl
zderzać 12 (się) to collide, to crash (with: z) <zderzyć =zderzyć
sytuować 9 to situate, to locate =usytuować
obwinić 69 to blame, to accuse (of: o) <wina =obwiniać
wydarzać 73 (się) to happen, to occur <wydarzyć =wydarzyć
lokalizować 9 to locate, to pinpoint =zlokalizować
zaszokować 118 to shock <szokować =szokować
podporządkowywać 152 to subordinate; (się) to submit, to comply <podporządkować =podporządkować
Galia 1 Gaul
dziewięćset 635 nine hundred
powiać 335 to blow (of the wind) <wiać =wiać
wystrzeliwać 708 to fire, to shoot; to launch <wystrzelić =wystrzelić
chrzcić 648 to baptise =ochrzcić
zaświecić 715 to switch on (a light); to light up <świecić =świecić
niknąć 685 to fade, to disappear =zniknąć
scharakteryzować 7 to characterise; (się) to be characterised by <charakteryzować =charakteryzować
wyspowiadać 70 to hear confession; (się) to confess <spowiadać =spowiadać
zbywać 318 to brush off; to sell off <zbyć =zbyć
zatęsknić 334 to start to miss (someone) <tęsknić =tęsknić
zatrząść 704 to shake <trząść =trząść
pogardzać 38 to scorn <pogardzić =pogardzić
przeważyć 88 to tip the balance, to prevail <ważyć =przeważać
zakomunikować 7 to announce, to communicate <komunikować =komunikować
włamywać 152 (się) to break in, to hack into <włamać =włamać
zastrzegać 103 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec
tytułować 53 to title, to give a title to =zatytułować
buchać 116 to burst out, to belch <buchnąć =buchnąć
zsumować 7 to add up <sumować =sumować
pogardzić 142 to scorn <gardzić =pogardzać
wytrenować 7 to train, to practise; to coach <trenować =trenować
umiejętny 3 skilful <umieć
rezydować 27 to reside
przyciskać 38 to press (down, against) <przycisnąć =przycisnąć
kareta 18 carriage, coach
podstawiać 38 to put under; to substitute <podstawić =podstawić
zdążać 113 to head (for); to make it in time <zdążyć =zdążyć
nakleić 304 to stick on =naklejać
grusza 28 pear tree
ponowić 139 to renew, to repeat <nowy =ponawiać
pojemny 3 capacious, roomy
sprzeczać 73 (się) to bicker
humanistyka 19 the humanities
ciskać 46 to hurl
skonsumować 7 to consume <konsumować =konsumować
chwiać 642 to shake, sway; (się) to wobble
przebudowywać 144 to rebuild, to convert <przebudować =przebudować
zasygnalizować 7 to signal <sygnalizować =sygnalizować
kreślić 259 to draw, to sketch =nakreślić
poganiać 117 to chase off; to hurry (someone) along <pogonić =pogonić
opatrywać 144 to dress (a wound) <opatrzyć =opatrzyć
rozpropagować 7 to promote, to spread, to popularise <propagować =propagować
ugościć 71 to entertain (guests) <gościć =gościć
wywieść 710 to derive; (się) to come (from: z) <wywodzić =wywodzić
konfrontować 53 to confront, to compare =skonfrontować
wypracowywać 144 to work out, to develop <wypracować =wypracować
zniżyć 83 to lower <niski =zniżać
rekonstruować 53 to reconstruct =zrekonstruować
biegaczka 5 runner (woman) <biegacz
naklejać 238 to stick on <nakleić =nakleić
podziewać 73 (się) to get to, to be (where?) <podziać =podziać
poślubiać 103 to marry, to wed <poślubić =poślubić
utkać 17 to weave <tkać =tkać
zbawiać 117 to save, to redeem <zbawić =zbawić
zarekomendować 7 to recommend <rekomendować =rekomendować
wyegzekwować 63 to enforce <egzekwować =egzekwować
zrehabilitować 7 to rehabilitate <rehabilitować =rehabilitować
zawalać 117 to mess up, to fail; (się) to collapse <zawalić =zawalić
przypilnować 63 to guard, to watch over, to look after <pilnować =pilnować
komercja 1 commercialism
poinstruować 118 to instruct <instruować =instruować
zaprzestawać 713 to stop, to cease <zaprzestać =zaprzestać
żałość 10 sorrow, grief
napędzić 142 to drive; to give (someone a fright) <pędzić =napędzać
nająć 115 to hire =najmować
odwozić 718 to drive (someone) home or back <odwieźć =odwieźć
wynajdować 203 to invent; to find <wynaleźć =wynaleźć
przedzielić 35 to divide, to separate <dzielić =przedzielać
uzbrajać 38 to arm; to equip <uzbroić =uzbroić
przyszykować 118 to prepare, to get ready <szykować =szykować
garnąć 663 (się) to cling (to), to be drawn (to)
grodzić 664 to fence =ogrodzić
przestrzec 330 to warn (against: przed) =przestrzegać
obiegać 116 to run round, to circulate <biegać =obiec
feminista 54 feminist (a man)
zatweetować 97 to tweet <tweetować =tweetować
sondować 119 to probe, to sound out =wysondować
tatuować 163 to tattoo =wytatuować
prędki 120 quick
widny 3 bright, well lit
instruować 163 to instruct =poinstruować
wzgardzić 333 to despise <gardzić =gardzić
wykreślać 38 to cross out; to plot <wykreślić =wykreślić
zoperować 7 to operate (on) <operować =operować
transformować 244 to transform
odżywić 25 to nourish <żywić =odżywiać
oświecać 117 to enlighten; to light up <oświecić =oświecić
firana 6 curtain (long)
skombinować 97 to wangle, to get hold of <kombinować =kombinować
urażać 73 to offend, to hurt <urazić =urazić
zapoczątkowywać 711 to start, to initiate <zapoczątkować =zapoczątkować
zamachnąć 239 (się) to swing (at) <machać
zrekrutować 7 to recruit <rekrutować =rekrutować
popędzić 721 to rush off; to hurry (someone) <pędzić =pędzić
nastrajać 73 to tune; to put in a mood <nastroić =nastroić
ściekać 116 to drip, to run down <ciec =ściec
oprawiać 238 to frame, to bind <oprawić =oprawić
zamanifestować 63 to demonstrate, to show <manifestować =manifestować
przyrastać 73 to grow onto, to stick <przyrosnąć =przyrosnąć
zakażać 46 to infect, to contaminate <zakazić =zakazić
czepić 237 (się) to latch on to, to cling (to) =czepiać
posiać 701 to sow, to spread <siać =siać
posilić 666 (się) to have a bite, to refresh oneself <siła =posilać
sznurować 163 to lace up <sznur =zasznurować
najmować 201 to hire <nająć =nająć
buchnąć 239 to burst out, to belch =buchać
rehabilitować 670 to rehabilitate =zrehabilitować
dokańczać 103 to finish, to complete <dokończyć =dokończyć
pełnosprawny 0 able-bodied <sprawny
odważać 73 (się) to dare <odważyć =odważyć
dozwalać 73 to allow, to permit <dozwolić =dozwolić
plunąć 697 to spit <pluć =pluć
dostawiać 103 to add (a chair next to others) <dostawić =dostawić
zabudowywać 144 to build on, to develop; to build in <zabudować =zabudować
zapleść 720 to braid, to weave <pleść =pleść
posilać 73 (się) to have a bite, to refresh oneself <posilić =posilić
zasznurować 118 to lace up <sznurować =sznurować
opodatkowywać 332 to tax, to impose a tax on <opodatkować =opodatkować
imigrować 201 to immigrate
wysondować 97 to probe, to sound out <sondować =sondować
przestąpić 237 to step over <stąpać =przestępować
oddziałać 143 to affect, to have an effect (on: na) <oddziaływać =oddziaływać
przegapiać 73 to miss, to overlook <przegapić =przegapić
przyrosnąć 667 to grow onto, to stick <rosnąć =przyrastać
przedzielać 73 to divide, to separate <przedzielić =przedzielić
ogradzać 117 to fence, to fence in <ogrodzić =ogrodzić
przestępować 203 to step over <przestąpić =przestąpić
niejednokrotny 0 repeated
obwodzić 660 to lead round, to outline <wodzić
przeważny 0 predominant
postrzec 330 to perceive =postrzegać
ściec 331 to drip, to run down <ściekać =ściekać
`,
families: `
wyjście 72
wejście 72
przejście 72
podejście 72
wschód 51
zachód 51
przychód 51
dochód 51
schody 114
obchody 114
chodnik 24
przechodzień 722
pochodzenie 33
wyjazd 84
przyjazd 84
odjazd 84
dojazd 84
przejazd 84
zjazd 84
wjazd 84
objazd 84
najazd 84
pojazd 84
jazda 262
zajazd 84
podjazd 84
wniosek 21
donos 4
przenośnia 31
przenośny 0
nosze 723
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 336
pisarz 37
pisemny 0
rękopis 4
czasopismo 336
popis 4
zadanie 33
zdanie 33
wydanie 33
podanie 33
dodatek 21
wydatek 21
sprzedaż 86
dane 724
sprzedawca 41
nadawca 41
podatek 21
wydawca 41
przydatny 3
układ 23
wykład 23
przekład 23
zakład 23
skład 23
rozkład 23
wkład 23
przykład 23
wykładowca 41
zakładka 5
okładka 5
odpowiedź 180
opowiadanie 33
rozmowa 68
zamówienie 33
wymowa 68
umowa 68
wypowiedź 180
zapowiedź 180
mowa 68
zmowa 68
wymówka 5
wybory 114
zbiór 65
odbiór 65
ubranie 33
przebranie 33
odbiorca 41
zebranie 33
powstanie 33
postój 337
stan 4
stanowisko 50
rozstanie 33
odkrycie 72
pokrywka 5
kryjówka 5
napój 94
picie 72
pijany 0
pijak 16
napiwek 21
przeżycie 72
żywy 32
żywność 10
użytkownik 16
odbicie 72
rozbitek 61
zabójca 41
boisko 50
przebój 94
podbój 94
nabój 337
wybój 94
dowód 51
przewód 51
przewodnik 16
bezprzewodowy 0
rozwód 51
zawód 51
powód 51
wprowadzenie 33
przeprowadzka 5
zawody 114
zawodnik 16
wojewoda 725
województwo 15
myśl 726
pomysł 128
wymysł 128
przemysł 128
domysł 128
namysł 128
zmysł 128
umysł 128
bezmyślny 0
przesyłka 5
wysyłka 5
poseł 727
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 31
płynny 3
wyciąg 14
ciąg 14
przeciąg 14
ściąga 49
czytanie 33
czytelnik 16
czytelnia 31
czytelny 3
nieczytelny 3
robota 728
robotnik 16
zarobki 729
wyrób 174
przeróbka 5
podróbka 5
wygląd 23
przegląd 23
przeglądarka 5
pogląd 23
światopogląd 23
wgląd 23
zakupy 114
wykup 4
kupiec 124
przekupny 0
okup 4
uczeń 730
nauka 19
naukowiec 124
uczelnia 31
nauczka 5
mydło 108
zmywarka 5
myjnia 31
umywalka 5
mycie 72
domek 21
domowy 0
domownik 16
bezdomny 0
domator 36
rączka 5
ręczny 0
ręcznik 24
rękaw 74
rękawiczka 5
nóżka 5
nożny 0
nogawka 5
głowa 68
główka 5
główny 3
łamigłówka 5
kawiarnia 31
kawka 5
kawowy 0
kawiarka 5
księga 731
książeczka 5
księgarnia 31
księgowy 0
księgowość 10
lód 51
lody 114
lodowisko 50
lodowaty 57
lodowiec 168
lodziarnia 31
wódka 5
wodny 0
wodnisty 62
podwodny 0
wodospad 23
piekarz 37
piekarnia 31
piekarnik 24
pieczywo 15
pieczony 136
lek 110
lekarstwo 15
młodość 10
młodzież 86
młodziutki 11
starość 10
starzec 732
staruszek 61
czysty 79
czystość 10
nieczysty 79
biel 195
białawy 0
białko 67
ziemia 733
ziemniak 245
ziemski 11
podziemny 0
cudzoziemiec 124
słońce 56
słoneczko 67
słoneczny 3
słonecznik 271
pracownik 16
pracownia 31
pracowity 112
pracodawca 41
bezrobotny 0
gotowanie 33
gotowany 0
gotówka 5
Polka 5
polszczyzna 186
kwiaciarnia 31
cukiernia 31
sypialnia 31
jadalnia 31
pralnia 31
poczekalnia 31
przebieralnia 31
wypożyczalnia 31
kopalnia 31
lotnisko 50
kąpielisko 50
targowisko 50
ognisko 50
schronisko 50
środowisko 50
psisko 50
kocisko 50
chłopisko 734
domisko 50
psina 735
pralka 5
drukarka 5
ładowarka 5
koparka 5
suszarka 5
wyszukiwarka 5
odkurzacz 48
otwieracz 48
zapalniczka 5
budzik 24
czajnik 24
kucharz 37
malarz 37
bramkarz 37
ogrodnik 16
kierownik 16
urzędnik 16
rolnik 16
rolnictwo 15
słuchacz 37
tłumacz 37
właściciel 133
kierowniczka 5
sprzedawczyni 249
koleżanka 5
przyjaciółka 5
królowa 312
Amerykanin 286
Amerykanka 5
Warszawiak 16
Krakowianin 148
Niemiec 124
mieszkaniec 317
Europejczyk 16
radość 10
wolność 10
szybkość 10
wysokość 10
ciemność 10
samotność 10
przeszłość 10
wiadomość 10
bogactwo 15
dzieciństwo 15
królestwo 15
państwo 15
małżeństwo 15
sąsiedztwo 15
lenistwo 15
kotek 338
piesek 338
stolik 24
kluczyk 24
kwiatek 193
okienko 67
piwko 67
kartka 5
łyżeczka 5
serduszko 67
jabłuszko 67
oczko 67
myszka 5
Janek 61
Gosia 150
Kuba 6
Ola 255
Basia 150
Zosia 150
Wojtek 61
Ania 150
mamusia 736
tatuś 737
pomidorowa 240
ogórkowa 240
grzybowa 240
owocowy 0
zimowy 0
mleczny 0
miejski 11
wiejski 11
morski 11
nadmorski 11
męski 11
ludzki 11
niebieski 11
boski 11
krakowski 11
dzienny 0
nocny 0
roczny 0
miesięczny 0
rodzinny 0
brodaty 57
skrzydlaty 57
piaszczysty 62
mglisty 79
górzysty 79
gadatliwy 32
cierpliwy 32
płaczliwy 32
troskliwy 32
wątpliwy 32
jadalny 0
pitny 0
słyszalny 0
widoczny 3
niemożliwy 32
bezpieczny 3
niebezpieczny 3
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
najlepszy 100
malutki 11
cichutki 11
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 26
latający 26
pracujący 26
zamknięty 57
otwarty 57
smażony 136
znany 0
zepsuty 57
listonosz 37
śrubokręt 207
korkociąg 14
gwiazdozbiór 65
językoznawca 41
krwiodawca 41
Wielkanoc 86
wszechświat 738
popołudnie 56
przedpołudnie 56
przedwojenny 0
powojenny 0
przedszkole 219
przedpokój 299
przedmieście 72
podziemie 56
podręcznik 24
zagranica 28
zagraniczny 0
Pomorze 102
współpraca 28
współlokator 36
pradziadek 61
prawnuk 154
arcydzieło 254
nadwaga 49
nadgodziny 99
przeciwbólowy 0
przypadek 44
mianownik 24
dopełniacz 48
celownik 24
biernik 24
narzędnik 24
miejscownik 24
wołacz 48
rzeczownik 24
czasownik 24
przymiotnik 24
przysłówek 44
zaimek 44
podmiot 8
przedmiot 8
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

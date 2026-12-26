/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 5601 more common words, and tables for
   the 659 family words that had none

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
a|y i iejszy
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
a|ki cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
a|y y
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
a|y i szy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm1|0|0 a owi a em u u|e y om y ami ach e
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|0|0 u owi 0 em u u|e i om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nn|um|um um um um um um um|a ów om a ami ach a
a|ty ci
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|e|e a u e em u e|a 0 om a ami ach a
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
a|sty ści
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
a|ły li
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm3|0|0 u owi 0 em u u|e y om e ami ach e
a|sty ści stszy
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
a|i i
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nf|0|0 y y 0 ą y y|e y om e ami ach e
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
npt|y||y ów om y ami ach y
nn|e|e a u e em u e|a y om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
a|ły li lszy
npt|y||y 0 om y ami ach y
a|zy i
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
a|sny śni śniejszy
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nm2|0|0 a owi a iem u u|i ów om i ami ach i
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
a|ły li lejszy
a|ty ci tszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
a|ki cy szy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
q|ście|ście/stu stu stu ście/stu stu stu ście/stu
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nm1|0|0 a owi a em u u|e i om i ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
a|ony eni
a|sny śni
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
q|ąt|ąt/ęciu ęciu ęciu ąt/ęciu ęciu ęciu ąt/ęciu
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
a|o o
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
npt|e||e 0 om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
a|y zy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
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
npt|e||e ów om e ami ach e
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nn|o|o a u o em u o|a 0 om a ami ach a
npt|e||e i om e ami ach e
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
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
nn|o|o a u o em zie o|a 0 om a ami ach a
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
q|e|e ga gu e giem gu e
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
nn|e|e a u e em u e|a i om a ami ach a
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nm2|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nm2|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nf|0|0 y y 0 ą y y|y y om y ami ach y
a|y zi szy
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nn|no|no na nu no nem nie no|na en nom na nami nach na
a|sły śli ślejszy
nn|no|no na nu no nem nie no|na ien nom na nami nach na
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
nf|a|a i i ę ą i u|e 0 om e ami ach e
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi a em u u|e i om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nn|o|o a u o em u o|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nm1|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nf|ś|ś si si ś sią si si|si si siom si siami siach si
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
nm2|0|0 a owi 0/a iem u u|i ów om i ami ach i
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
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
npt|a||a ów om a ami ach a
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nm2|0|0 a owi 0 em ie ie|y ów om y ami ach y
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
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
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
nm2|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
q|y|y/ech ech em y/ech ema ech y/ech
q|ści|ści/stu stu stu ści/stu stu stu ści/stu
q|a|a/u u u a/u u u a/u
q|ćset|ćset/ciuset ciuset ciuset ćset/ciuset ciuset ciuset ćset/ciuset
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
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
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
a|ki cy =głębszy
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
npt|ki||ki ek kom ki kami kach ki
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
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
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
nm2|0|0 a owi 0 em ze ze|y ów om y ami ach y
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
nm2|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc
nm1|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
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
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
nm2|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm2|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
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
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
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
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
a|tek cy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło nęli/li ły|nięcie
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
npt|ry||ry ier rom ry rami rzech ry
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
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nm2|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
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
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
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
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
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
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł eżarła/żarła eżarło eżarli eżarły/żarły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|-|iący|iąc
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e y om e ami ach e
npt|e||e ych ym e ymi ych e
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
npt|i||i ów om i ami ach i
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
nf|a|a y ie ę ą ie a|y 0 ym y ami ach y
npt|e||e ów om ów ami ach e
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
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
wszystek 555 all, the whole
taki 12 such, like this; so
inny 0 other, another, different
raz 494 time (as in three times), occasion; once
lato 410 summer
były 72 former, ex- <być
tenże 527 the same, that very (formal) <ten
osoba 144 person
każdy 263 every, each; everyone
miejsce 56 place; seat; room (space)
cały 99 whole, all; unharmed
strona 7 side; page, website; party (to a deal)
dwa 599 two
tama 7 dam
lud 24 people, folk
wiele 209 many, much
Maja 416 a woman’s name
drugi 193 second; the other
kilka 609 a few, several
koniec 266 end
część 11 part, piece; some (of)
działać 13 to act; to work, to function =zadziałać
sposób 170 way, manner, method
znaleźć 281 to find; (się) to turn up, to end up =znajdować
grupa 7 group
kolejny 0 next, another, successive <kolej
cel 59 goal, purpose; target
temat 9 subject, topic, theme
historia 2 history; story
dany 0 given, the one in question <dać
trzy 311 three
własny 136 own, one’s own
pewny 3 sure, certain; reliable
dziać 367 (się) to happen, to be going on
tył 35 back, rear
informacja 2 information, piece of information <informować
tyle 611 so much, so many
system 4 system
ile 209 how much, how many
pot 9 sweat
różny 3 different, various
bóg 341 god; God
istnieć 260 to exist
program 4 programme, schedule; computer program
należeć 205 to belong (to: do); (należy) one should
rząd 24 government; row, line
sytuacja 2 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 450 money (usually pieniądze), currency
chwila 2 moment, while
firma 7 firm, company
wynik 14 result, score, outcome <wynikać
śmierć 11 death
partia 2 (political) party; game (of chess); batch
nadzieja 158 hope
niektóry 173 some, certain <który
większość 11 majority, most <większy
znajdować 10 to find; (się) to be located <znaleźć =znaleźć
rada 26 advice; council, board
władza 29 power, authority; the authorities <władać
czuć 164 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 14 age; century
lista 200 list
typ 4 type, kind; guy (informal)
prawdziwy 31 true, real, genuine <prawda
badać 5 to study, to research; to examine =zbadać
brak 14 lack, shortage; there is no
siła 117 strength, force, power
jedyny 0 only, sole <jeden
działanie 1 action, activity; effect (of a medicine) <działać
kurwa 617 whore; as a curse: fuck! (vulgar)
liczba 7 number, figure <liczyć
dobro 359 good, goodness; (plural) goods <dobry
polityka 19 politics; policy
prezydent 40 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 77 frequent, common
pełny 3 full; complete
wzgląd 186 consideration, regard, respect
moment 9 moment
polityczny 0 political <polityka
punkt 9 point, spot; item (on a list)
dziewczyna 7 girl; girlfriend
nazwa 7 name (of a thing or place) <nazwać
członek 60 member (of a group)
badanie 1 examination, test; (plural) research <badać
stanowić 510 to be, to make up, to constitute
walka 19 fight, struggle, battle
zespół 167 team, group; band; syndrome
seria 2 series, batch
poziom 4 level, standard
dotyczyć 362 to concern, to be about, to apply to
środek 36 middle, centre; means, measure; agent
społeczny 0 social, public, community
wierzyć 66 to believe (in: w); to trust <wiara =uwierzyć
Ida 26 a woman’s name
klasa 7 class, year (at school); classroom
organizacja 2 organisation <organizować
publiczny 0 public
teren 4 area, ground, terrain
rodzic 58 parent <rodzić
akcja 2 action, campaign; share (in a company)
maj 171 May
artykuł 35 article; item, product
Europa 7 Europe
tworzyć 534 to create, to form =stworzyć
ruch 78 movement, motion; traffic; exercise <ruszać
policja 2 police
szukać 5 to look for, to search =poszukać
kultura 21 culture; good manners
bronić 143 to defend, to protect (from: przed) =obronić
spotkanie 1 meeting <spotkać
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedza 29 knowledge <wiedzieć
europejski 12 European <Europa
możliwość 11 possibility, opportunity, option <możliwy
granica 29 border, limit
serce 56 heart
źródło 108 source; spring (of water)
okres 4 period, time; (menstrual) period
tekst 88 text; lyrics
minuta 18 minute
próbować 10 to try, to attempt; to taste <próba =spróbować
rozwój 90 development, growth <rozwijać
potrafić 467 to be able to, to know how to
rzec 499 to say (literary)
decyzja 2 decision <decydować
forma 7 form, shape; mould
podobać 113 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
patrzyć 66 to look (at: na) =popatrzyć
medium 52 medium (of communication); psychic
ciało 348 body
polityk 17 politician <polityka
centrum 52 centre, town centre
sąd 24 court (of law); judgement, opinion
podobny 3 similar (to: do), alike
święty 112 holy, sacred; saint
ochrona 7 protection; security (guards) <ochronić
para 21 pair, couple; steam
zaraza 7 plague, pestilence, epidemic <zarazić
boży 28 God’s, divine <bóg
oba 612 both
media 275 the media; utilities (gas, water)
autor 33 author
ogół 35 the whole; (w ogóle) at all; (na ogół) usually
stały 99 constant, permanent, regular; solid <stać
liczyć 71 to count; to rely (on: na); (się) to matter =policzyć
nazwać 91 to call, name <zwać =nazywać
internetowy 0 internet-, online, web- <internet
szansa 518 chance, opportunity
nazywać 5 to call, name; (się) to be called <nazwać =nazwać
okazja 2 opportunity, occasion; bargain
minister 179 minister (in government)
komentarz 48 comment, commentary <komentować
warta 18 guard, guard duty
zachować 27 to keep, to preserve; (się) to behave <chować =zachowywać
cztery 311 four
cena 7 price
budynek 23 building <budować
twarz 84 face
obecny 0 present, current
tysiąc 614 thousand
stworzyć 150 to create, to make <tworzyć =tworzyć
postać 466 character, figure; form
skończyć 16 to finish, to end <kończyć =kończyć
rola 495 role, part; farmland, soil
starać 13 (się) to try; to apply (for: o) =postarać
dzieje 195 history, the past <dziać
pozwolić 291 to allow, to let =pozwalać
rana 7 wound, injury
rosyjski 12 Russian <Rosja
zdecydować 8 to decide; (się) to make up one’s mind <decydować =decydować
rynek 23 market; market square
marzec 274 March
amerykański 12 American <Ameryka
cieszyć 66 to please; (się) to be glad (about: z) =ucieszyć
wystarczyć 95 to be enough, to suffice <starczyć =wystarczać
walczyć 66 to fight, to struggle <walka
opinia 2 opinion; reputation
materiał 35 material; cloth, fabric
tytuł 35 title
międzynarodowy 0 international <narodowy
proces 476 process; trial, lawsuit
wydarzyć 74 (się) to happen, to occur =wydarzać
prosty 77 simple, easy; straight
pojawić 121 (się) to appear, to turn up <jawić =pojawiać
sztuka 19 art; play (in a theatre); piece, item
wykonać 27 to carry out, to perform, to make =wykonywać
możliwy 31 possible <móc
milion 69 million
konto 125 account (at a bank or online)
tłumaczyć 71 to explain; to translate <tłumacz =wytłumaczyć
potrzeba 7 need <trzeba
wrzesień 276 September
trzeci 79 third <trzy
studio 251 studio
broń 133 weapon, arms
wspólny 0 common, shared, joint
trwać 13 to last, to go on =potrwać
rama 7 frame
stopień 211 degree; step, stair; mark, grade
Rosja 2 Russia
zakończyć 16 to finish, to end, to complete <kończyć =kończyć
suma 7 sum, total, amount
nagroda 85 prize, award, reward
szczęście 20 happiness; luck
warunek 23 condition
społeczeństwo 15 society <społeczny
styl 59 style
zjednoczyć 16 to unite, to unify <jednoczyć =jednoczyć
niemiecki 12 German <Niemiec
wartość 11 value, worth <wart
obraz 4 picture, painting, image
kwestia 2 question, issue, matter
ilość 11 quantity, amount <ile
bliski 335 close, near; (plural) loved ones
post 465 (internet) post; fast, fasting
jasny 107 bright, light, clear
błąd 186 mistake, error
październik 22 October
działalność 11 activity, work; business <działać
premiera 21 premiere, first night; launch, release
wina 7 fault, guilt, blame
dziwny 3 strange, odd, weird
wymagać 5 to require, to demand, to need
głosować 10 to vote (for: na) <głos =zagłosować
sieć 11 network, net, web; chain (of shops)
służba 7 service, duty; servants <służyć
specjalny 0 special
kierunek 23 direction; field of study <kierować
czerwiec 163 June
doświadczyć 16 to experience, to undergo =doświadczać
racja 2 being right (mieć rację), reason; ration
premier 33 prime minister
studium 52 study (of a subject); training college
choroba 144 illness, disease <chory
piosenka 6 song <pieśń
styczeń 514 January
bezpieczeństwo 15 safety, security <bezpieczny
połowa 70 half; middle <pół
złoty 53 gold, golden; zloty (the currency) <złoto
odbyć 137 to do, to serve (a term); (się) to take place <być =odbywać
luty 413 February
produkcja 2 production, output <produkować
reszta 18 the rest, remainder; change (money)
linia 2 line; (transport) route
sezon 4 season (for sport, tourism, TV)
grudzień 383 December
wola 2 will, wish
ofiara 207 victim; sacrifice, offering
region 4 region
świetny 3 great, excellent, brilliant
gmina 7 commune, municipality (a local district)
szkoda 85 damage, harm
osiągnąć 116 to achieve, to reach, to attain <sięgnąć =osiągać
klub 4 club
atak 14 attack; fit (of illness, rage)
kwiecień 408 April <kwiat
numer 25 number; issue (of a magazine)
zawierać 5 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 568 to depend (on: od); to matter (to someone)
budowa 70 construction; building site; structure <budować
wydarzenie 1 event <wydarzyć
święto 596 holiday, feast day, celebration <święty
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 3 private, personal
super 516 super, great
Francja 2 France
moc 84 power, strength
światowy 0 world, global, worldwide <świat
szef 42 boss, head, chief
cela 2 cell (of a prison, a monastery)
zainteresować 8 to interest; (się) to become interested <interesować =interesować
pozostały 72 remaining, other, the rest of <pozostać
przekonać 27 to convince, to persuade; (się) to find out =przekonywać
zdobyć 137 to win, to gain, to get; to conquer =zdobywać
wieczór 548 evening
sierpień 211 August <sierp
sukces 4 success
przepraszać 13 to apologise, to say sorry <przeprosić =przeprosić
twierdzić 151 to claim, to say, to maintain
stosować 10 to use, to apply; (się) to comply (with: do) =zastosować
listopad 273 November <liść
sens 4 sense, meaning, point
krew 268 blood
kontrola 2 check, inspection; control
brzmieć 340 to sound; to read, to go (of a text) =zabrzmieć
określić 38 to define, to describe, to determine <kreślić =określać
szpital 105 hospital
zachodni 79 western, west <zachód
pięć 178 five
jednostka 6 unit; individual <jeden
Jezus 390 Jesus
państwowy 0 state, state-owned, national <państwo
daleki 356 far, distant
por 73 pore (in the skin); leek
średni 79 average, medium, middle; secondary (school)
piąć 634 (się) to climb (of plants, paths)
bank 14 bank
obrona 7 defence <obronić
doświadczenie 1 experience; experiment <doświadczyć
król 98 king
korzystać 13 to use, make use of, benefit from (z) <korzyść =skorzystać
efekt 9 effect, result
południowy 0 southern, south; midday <południe
fajny 3 nice, great, cool
lokalny 0 local
lipiec 163 July <lipa
próba 7 attempt, try; test, trial; rehearsal
pozwalać 13 to allow, to let <pozwolić =pozwolić
jedzenie 1 food; eating <jeść
kontakt 9 contact; electric socket (informal)
boleć 336 to hurt, to ache =zaboleć
silny 3 strong, powerful <siła
zgadzać 13 (się) to agree; to match, to be right <zgodzić =zgodzić
pora 202 time (of day); (pora roku) season
dzisiejszy 101 today’s, present-day <dzisiaj
obraza 7 insult, offence <obrazić
wspaniały 99 wonderful, magnificent, splendid
parę 610 a couple, a few
ogromny 3 huge, enormous <ogrom
obszar 25 area, territory
koszt 231 cost, expense
ograniczyć 16 to limit, to restrict, to reduce <granica =ograniczać
dokument 9 document; documentary
zachowanie 1 behaviour <zachować
francuski 12 French <Francuz
wschodni 79 eastern, east <wschód
serial 44 TV series
światło 594 light
letni 79 summer; lukewarm <lato
dowiedzieć 363 (się) to find out, to learn <wiedzieć =dowiadywać
teza 7 thesis, claim, argument
dyskusja 2 discussion, debate <dyskutować
wyborczy 28 electoral, election <wybory
nazwisko 50 surname, last name <nazwa
armia 2 army
link 183 link (on the web)
żołnierz 34 soldier
konkurs 4 contest, competition
piękno 15 beauty <piękny
potrzebny 3 needed, necessary <potrzeba
zniszczyć 16 to destroy, to ruin <niszczyć =niszczyć
zwierzę 196 animal
dupa 7 arse, ass (vulgar)
stacja 2 station
facet 40 guy, bloke
treść 11 content, contents
zwykły 111 ordinary, usual, plain
okolica 29 area, neighbourhood, surroundings <około
wrażenie 1 impression, sensation
stosunek 23 attitude, relation; ratio; intercourse <stosować
scena 7 stage; scene
dawny 3 former, old, of long ago
witać 5 to welcome, to greet =powitać
prezes 68 chairman, president (of a company)
wykorzystać 27 to use, to make use of; to exploit <korzystać =wykorzystywać
odpowiedni 181 suitable, appropriate, right <odpowiadać
kończyć 71 to finish; (się) to end, run out <koniec =skończyć
edukacja 2 education <edukować
wesprzeć 544 to support, to help <przeć =wspierać
zagrozić 89 to threaten, to endanger <grozić =zagrażać
poczuć 175 to feel, to sense; to smell <czuć =czuć
element 9 element, part
krajowy 0 domestic, national <kraj
wyspa 7 island
finansowy 0 financial <finanse
włos 69 a hair; hair (in the plural)
wspierać 5 to support, to back <wesprzeć =wesprzeć
różnica 29 difference <różny
obywatel 130 citizen
przyszły 72 future, next, coming <przyjść
pozostać 290 to remain, to stay, to be left <zostać =pozostawać
uczucie 20 feeling, emotion <czuć
kolej 400 turn (in a queue or game); railway
bohater 104 hero; main character
drużyna 7 team; (scout) troop
produkt 9 product <produkować
wykorzystywać 46 to use, to make use of; to exploit <wykorzystać =wykorzystać
prawny 0 legal, of the law <prawo
wzrost 88 growth, increase; height (of a person) <wzrosnąć
trafić 41 to hit (a target); to get to, to end up =trafiać
stracić 57 to lose; to waste <tracić =tracić
kategoria 2 category
kolor 25 colour
pewność 11 certainty, confidence <pewny
oczekiwać 80 to expect, to await <czekać
metoda 26 method
popularny 3 popular
pojawiać 13 (się) to appear, to turn up <pojawić =pojawić
sędzia 524 judge; referee <sąd
ogłosić 92 to announce, to declare <głosić =ogłaszać
chłopak 17 boy, lad; boyfriend <chłop
użycie 20 use <użyć
urząd 186 (government) office, authority; post
polecać 5 to recommend; to instruct, to order <polecić =polecić
traktować 10 to treat =potraktować
koło 619 wheel; circle
poprzedni 79 previous, former <przed
pole 460 field; area
zastanawiać 13 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
kara 21 punishment, penalty, fine
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczywistość 11 reality <rzeczywisty
unia 2 union
gwiazda 254 star
idealny 3 ideal, perfect <ideał
brakować 234 to be missing, to be lacking <brak =zabraknąć
marka 6 brand, make; mark (old currency)
naturalny 3 natural <natura
krok 14 step, pace
energia 2 energy, power
płyta 18 record, disc, album; slab, panel
wszelki 12 any, every, all possible
poprzeć 212 to support, to back <przeć =popierać
Ukraina 7 Ukraine
wywiad 24 interview; intelligence (service)
życzyć 66 to wish (someone something)
portal 44 website, web portal
ból 342 pain, ache <boleć
but 236 shoe, boot
dyrektor 33 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
stwierdzić 43 to state; to find, to establish <twierdzić =stwierdzać
normalny 3 normal; full-price (ticket) <norma
relacja 2 relationship; account, report
gospodarczy 28 economic <gospodarka
wsparcie 20 support <wesprzeć
uzyskać 27 to obtain, to get, to gain <zyskać =uzyskiwać
marzyć 66 to dream (of: o), daydream
służyć 66 to serve; to be used (for: do) <sługa =posłużyć
wojsko 50 army, the military
wojskowy 0 military, army- <wojsko
uczestnik 17 participant
profil 44 profile
dziennikarz 34 journalist <dziennik
podróż 453 journey, trip, travel <droga
zapraszać 5 to invite <zaprosić =zaprosić
impreza 7 party; event
opozycja 2 opposition
model 44 model
spowodować 8 to cause, to bring about <powodować =powodować
porządek 23 order, tidiness <rząd
naukowy 0 scientific, academic <nauka
funkcja 2 function; post, role
wiara 207 faith, belief
baza 7 base, basis
ciężki 115 heavy; hard; serious (of an illness)
stanowy 0 state-, of a (US) state <stan
pełnić 449 to perform (a duty), to hold (an office) <pełny
los 4 fate, lot; lottery ticket
planować 10 to plan <plan =zaplanować
sądzić 97 to think; to judge, to try (in court) <sąd
kampania 2 campaign
ściana 7 wall
operacja 2 operation, surgery <operować
Ameryka 19 America
kasa 7 till, checkout, ticket office; money
przyczyna 7 cause, reason
powietrze 94 air <wiatr
klient 40 customer, client
oficjalny 0 official, formal
kandydat 40 candidate, applicant
technologia 2 technology
gospodarka 6 economy; management <gospodarz
oprzeć 212 to lean, to base (on: na); (się) to resist <przeć =opierać
usługa 49 service <służyć
usunąć 110 to remove, to delete <sunąć =usuwać
wykonywać 46 to carry out, to perform, to do <wykonać =wykonać
zakres 4 range, scope, extent
reklama 7 advertisement, advert; advertising
teoria 2 theory
porównać 27 to compare <równać =porównywać
auto 125 car
jakość 11 quality <jaki
trasa 7 route; tour (of a band)
artysta 54 artist, performer
wewnętrzny 3 internal, inner <wewnątrz
powierzchnia 30 surface; area <wierzch
telewizja 2 television, TV
wynikać 113 to result, to follow (from: z) <wyniknąć =wyniknąć
północny 0 northern, north <północ
dodatkowy 0 additional, extra <dodatek
skutek 23 result, effect, consequence
rosnąć 496 to grow, to rise, to increase =urosnąć
szacunek 23 respect; estimate <szacować
charakter 25 character, personality; nature
dama 7 lady; queen (in cards)
tłumaczenie 1 translation; explanation <tłumaczyć
pasować 10 to fit, to suit, to match
muzyk 17 musician <muzyka
łódź 225 boat
Łódź 225 Łódź (city)
test 88 test
spojrzeć 509 to look, to glance (at: na) =spoglądać
słaby 31 weak, poor
poczucie 20 feeling, sense (of) <poczuć
reakcja 2 reaction, response <reagować
zwać 582 to call, to name
metr 73 metre
Poznań 86 Poznań (city)
opieka 19 care; custody, guardianship
zginąć 224 to die, to be killed; to go missing <ginąć =ginąć
poświęcić 57 to devote, to sacrifice; to consecrate <święcić =poświęcać
ocena 7 mark, grade; assessment <ocenić
zabawa 7 play, fun, game; party <zabawić
mistrz 98 master, champion
data 18 date (day, month, year)
dokonać 27 to accomplish, to carry out, to make =dokonywać
obóz 280 camp
kanał 35 channel, canal; sewer
polegać 13 to rely (on: na); to consist (in: na)
liść 412 leaf
zdarzyć 74 (się) to happen, to occur =zdarzać
udo 220 thigh
mina 7 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 7 zone, area
zawodowy 0 professional, vocational, occupational <zawód
zgoda 85 agreement, consent; harmony <zgodzić
Londyn 4 London
komputer 73 computer
historyczny 0 historical, historic <historia
piłka 6 ball; (piłka nożna) football
organizować 10 to organise, to arrange =zorganizować
chuj 618 dick (vulgar)
zapewnić 39 to assure; to provide, to ensure <pewny =zapewniać
medyczny 0 medical <medycyna
robot 248 robot; (kitchen) food processor
kod 24 code
nieco 425 a little, somewhat, slightly <co
przestrzeń 133 space, expanse
osobisty 77 personal, private <osoba
gówno 243 shit, crap (vulgar)
religia 2 religion
cóż 355 well, oh well; what (emphatic) <co
dolar 165 dollar
zakup 4 purchase; shopping (in the plural) <zakupić
narzędzie 56 tool, instrument
zagrożenie 1 threat, danger <zagrozić
spróbować 64 to try; to taste <próbować =próbować
rządzić 97 to govern, to rule, to be in charge <rząd
lewy 0 left; fake, dodgy (informal)
konstytucja 2 constitution
fan 68 fan, admirer
papież 34 pope
zło 584 evil, wrong, harm <zły
zorganizować 8 to organise, to arrange <organizować =organizować
obiekt 9 object; building, facility
żart 9 joke
szkolny 0 school- (as in school year) <szkoła
stowarzyszyć 16 (się) to form an association <towarzysz
chronić 143 to protect (from: przed) =ochronić
ulubiony 300 favourite <lubić
stowarzyszenie 1 association, society <stowarzyszyć
Chiny 100 China
mapa 7 map
poparcie 20 support, backing <poprzeć
obcy 28 foreign, strange; a stranger
dzieło 244 work (of art), creation
mózg 14 brain
cierpieć 350 to suffer (from: na); (nie cierpieć) to hate
instytucja 2 institution
platforma 7 platform
hasło 257 password; slogan; dictionary entry
akt 231 act; (birth) certificate; nude (in art)
religijny 3 religious <religia
rzeka 19 river
producent 40 producer, manufacturer <produkować
opuścić 61 to leave, to abandon; to lower; to skip <puścić =opuszczać
ksiądz 405 (Catholic) priest
głosowanie 1 vote, voting <głosować
powodować 10 to cause, to bring about <powód =spowodować
bawić 142 to amuse; (się) to play, to have fun =pobawić
raport 9 report
poszukiwać 80 to search for, to seek <poszukać
ośrodek 36 centre (a place, an institution); resort <środek
skala 2 scale, extent
szczyt 9 peak, summit, top; rush hour
praktyka 19 practice; internship, work placement
sala 2 hall, large room; (hospital) ward
pozostawać 472 to remain, to stay <pozostać =pozostać
online 439 online
duch 365 spirit, ghost
dotrzeć 361 to reach, to get (to: do) =docierać
liczny 3 numerous <liczyć
Wrocław 213 Wrocław (a city in south-west Poland)
wyjaśnić 39 to explain, to clarify, to clear up <jasny =wyjaśniać
republika 19 republic
potwierdzić 43 to confirm <twierdzić =potwierdzać
kierować 10 to direct, to send; to manage; to drive =skierować
tradycja 2 tradition
blog 183 blog
sześć 178 six
piątka 6 a five (number, school mark); high five <piąty
powodzić 469 (się) to do well, to get on (in life) =powieść
opcja 2 option
dół 167 bottom; hole; (na dole) downstairs
ludność 11 population <lud
festiwal 44 festival
konferencja 2 conference
wyrok 14 sentence, verdict, judgement
gościć 380 to host, to entertain; to be a guest <gość =ugościć
katolicki 12 Catholic <katolik
palec 444 finger; toe
ministerstwo 15 ministry <minister
zarządzać 5 to manage, to run; to order <zarządzić
czynić 143 to do, to make (formal) =uczynić
widzenie 1 sight, vision (do widzenia: goodbye) <widzieć
martwić 142 to worry; (się) to be worried =zmartwić
odbywać 5 to do, to serve (a term); (się) to take place <odbyć =odbyć
niebo 15 sky, heaven
Paweł 447 a first name
ekonomiczny 3 economic, economical <ekonomia
album 4 album
wczesny 107 early <czas
południe 56 noon, midday; south <dzień
sprawiedliwość 11 justice, fairness <sprawiedliwy
spokój 90 peace, calm, quiet
mistrzostwo 15 championship; mastery <mistrz
ogólny 3 general, overall <ogół
techniczny 0 technical <technika
popierać 5 to support, to back <poprzeć =poprzeć
zgłosić 92 to report, to submit; (się) to come forward <głosić =zgłaszać
kurs 4 course; exchange rate
niewielki 428 small, slight <wielki
porównanie 1 comparison <porównać
konkretny 3 specific, definite, concrete <konkret
lot 9 flight <lecieć
aresztować 10 to arrest <areszt
śmiać 590 (się) to laugh (at: z) =zaśmiać
spółka 6 company, partnership
palić 161 to smoke; to burn =zapalić
usta 259 mouth, lips
demokracja 2 democracy
ogień 211 fire; a light (for a cigarette)
masa 7 mass; lots, loads (of)
nienawidzić 97 to hate =znienawidzić
szeroki 521 wide, broad
Andrzej 58 a first name
zakończenie 1 ending, conclusion <zakończyć
skóra 21 skin; leather, hide
odpowiedzialność 11 responsibility, liability <odpowiedzialny
niewiele 209 not much, not many, little <wiele
obserwować 10 to watch, observe; to follow (online) =zaobserwować
powstały 72 that has arisen, formed, resulting <powstać
liga 49 league
sportowy 0 sports, sporting; casual, sporty <sport
plac 59 square (in a town); yard, site
wystarczać 141 to be enough, to suffice <wystarczyć =wystarczyć
marzenie 1 dream, wish <marzyć
termin 4 deadline, date, appointment; term (word)
zemrzeć 577 to die, to pass away
plus 278 plus; advantage
Hiszpania 2 Spain
wróg 554 enemy, foe
uwierzyć 74 to believe, to come to believe <wierzyć =wierzyć
hotel 44 hotel
tło 108 background
zwycięstwo 15 victory, win <zwyciężyć
wizyta 18 visit; appointment
siedem 600 seven
policjant 40 policeman, police officer <policja
zwiększyć 16 to increase <większy =zwiększać
marsz 417 march
seks 4 sex (sexual activity)
miara 207 measure, measurement; extent
propozycja 2 suggestion, proposal, offer <proponować
Żyd 302 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
dorosły 242 adult, grown-up <dorosnąć
całość 11 the whole, entirety <cały
rozwijać 5 to develop; to unroll, to unfold <rozwinąć =rozwinąć
euro 55 euro
powodzenie 1 success; good luck! <powodzić
weekend 24 weekend
gaz 4 gas; accelerator (in a car)
Afryka 19 Africa
pacjent 40 patient
urządzić 43 to furnish, to arrange, to organise <rządzić =urządzać
istotny 3 essential, significant, relevant <istota
dziedzina 7 field, area (of knowledge)
strach 78 fear, fright
pozytywny 3 positive
uwielbiać 223 to adore, to love <wielbić
minąć 110 to pass, go by, be over =mijać
niesamowity 112 incredible, amazing; uncanny
mocny 3 strong, powerful <moc
skarb 4 treasure; (state) treasury
hala 2 large hall, sports hall; mountain pasture
śmieszny 3 funny, ridiculous <śmiech
sejm 4 the Sejm (lower house of parliament)
zaprosić 92 to invite <prosić =zapraszać
parlament 9 parliament
transport 9 transport; shipment
typowy 31 typical <typ
stolica 29 capital (city)
ciąża 29 pregnancy
lider 33 leader
statek 23 ship
opublikować 8 to publish <publikować =publikować
kawałek 36 piece, bit; track (a song) <kawał
ryzyko 50 risk
maszyna 7 machine
komunikacja 2 communication; public transport <komunikować
Maria 2 a first name
straszny 3 terrible, awful; scary <strach
gatunek 23 species; genre; kind, sort
emocja 2 emotion; excitement (in the plural)
przedsiębiorstwo 15 company, business, enterprise <przedsiębiorca
zwolnić 39 to slow down; to sack; to release, to free <wolny =zwalniać
fizyczny 0 physical; manual (of work) <fizyka
funkcjonować 32 to function, to work <funkcja
tweet 533 tweet
handlowy 0 commercial, trade-, shopping- <handel
centralny 0 central <centrum
strata 18 loss; waste (of time) <stracić
założenie 1 assumption; foundation <założyć
odpowiedzialny 3 responsible (for: za) <odpowiedzieć
muzyczny 0 musical, music <muzyka
widok 14 view, sight <widzieć
profesor 104 professor; secondary-school teacher
kariera 21 career
umieścić 61 to place, to put <mieścić =umieszczać
zatrudnić 39 to employ, to hire, to take on <trudnić =zatrudniać
przerwa 7 break, pause, interval; gap <przerwać
idea 2 idea, concept
protest 88 protest
współczesny 107 contemporary, modern, present-day <czas
dług 14 debt
właściwy 31 right, proper, appropriate
stopa 511 foot; rate (of interest, unemployment)
niepodległość 11 independence (of a country) <niepodległy
natura 21 nature
sprzęt 9 equipment, gear
miejscowość 11 town, village, place <miejscowy
powtarzać 5 to repeat; to revise (for a test) <powtórzyć =powtórzyć
adres 4 address
symbol 44 symbol
leczenie 1 treatment <leczyć
uderzyć 16 to hit, to strike =uderzać
spotykać 5 to meet, to come across; (się) to meet up <spotkać =spotkać
analiza 7 analysis
silnik 22 engine, motor <siła
istnienie 1 existence <istnieć
powszechny 3 universal, general, widespread
zgromadzić 43 to gather, to collect, to assemble <gromadzić =gromadzić
powiat 269 county, district
bilet 9 ticket
północ 84 north; midnight <noc
flaga 49 flag
misja 2 mission
własność 11 property, ownership <własny
nowoczesny 107 modern <nowy
partner 33 partner
postanowić 138 to decide, to resolve <stanowić =postanawiać
reforma 7 reform
warszawski 12 of Warsaw, Warsaw- <Warszawa
wręczyć 16 to hand over, to present <ręka =wręczać
martwy 0 dead, lifeless
forum 52 forum
zadowolić 38 to satisfy, to please =zadowalać
aktywny 3 active
prezent 9 present, gift
dziewczynka 6 little girl <dziewczyna
Jork 14 York (Nowy Jork: New York)
publikacja 2 publication <publikować
magazyn 4 warehouse, storeroom; magazine
tradycyjny 0 traditional <tradycja
umierać 13 to die <umrzeć =umrzeć
wyjątkowy 0 exceptional, unique, special <wyjątek
ograniczenie 1 restriction, limit <ograniczyć
tracić 149 to lose; to waste =stracić
zastosować 8 to apply, to use; (się) to comply (with: do) <stosować =stosować
kosztować 32 to cost; to taste, try <koszt
biznes 4 business
przewodniczyć 66 to chair, to preside over <przewodnik
kwiat 269 flower
dusza 29 soul
stop 4 stop, halt; alloy (of metals)
zainteresowanie 1 interest <zainteresować
igrzyska 259 games (as in the Olympic Games) <igrać
agencja 2 agency <agent
zbrodnia 30 serious crime, atrocity
etap 4 stage, phase
rak 109 cancer; crayfish
świadek 60 witness
struktura 21 structure
stal 191 steel
papier 25 paper
ślub 4 wedding, marriage; vow
zarząd 24 board, management <zarządzać
szczegół 35 detail
pas 69 belt; lane, strip; waist
wyobrazić 89 to imagine (with: sobie) <obraz =wyobrażać
biblioteka 19 library; bookcase
indywidualny 0 individual
długość 11 length <długi
spoko 159 cool, OK, no worries (informal) <spokojnie
kamień 86 stone, rock
obecność 11 presence, attendance <obecny
start 9 start; take-off, launch
Włochy 564 Italy <Włoch
złoto 125 gold
klimat 9 climate; atmosphere, mood
osiągnięcie 20 achievement <osiągnąć
standard 24 standard, norm
niezależny 0 independent <zależny
cud 351 miracle, wonder
cecha 187 feature, trait, characteristic
urządzenie 1 device, appliance <urządzić
rozum 4 reason, mind, intellect
szkolić 522 to train, to instruct <szkoła =wyszkolić
decydować 32 to decide; (się) to make up one’s mind =zdecydować
administracja 2 administration, management <administrować
sekunda 26 second (of time)
dumny 3 proud (of: z) <duma
gimnazjum 52 lower secondary school (until 2019)
ciążyć 635 to weigh (on: na)
utworzyć 150 to form, to create, to set up <tworzyć =tworzyć
konflikt 9 conflict
ryba 7 fish
fundusz 76 fund, funds
proponować 10 to suggest, to propose, to offer =zaproponować
telewizyjny 0 television-, TV- <telewizja
japoński 12 Japanese <Japonia
fundacja 2 foundation (an organisation) <fundować
galeria 2 gallery; shopping centre
zabawny 3 funny, amusing <zabawa
oryginalny 3 original, authentic <oryginał
aplikacja 2 app, application; legal training <aplikować
chiński 12 Chinese <Chiny
trener 33 coach, trainer <trenować
towarzystwo 15 company; society, association <towarzysz
seksualny 0 sexual <seks
liceum 52 secondary school (age 15 to 19)
twórca 37 creator, author, maker <tworzyć
prowadzenie 1 running, managing; driving; the lead <prowadzić
inwestycja 2 investment; building project <inwestować
zachowywać 46 to keep, to preserve; (się) to behave <zachować =zachować
mięso 15 meat
spełnić 39 to fulfil, to satisfy; (się) to come true <pełnić =spełniać
całkowity 53 complete, total <cały
komitet 9 committee
konsekwencja 2 consequence; consistency
kolejka 6 queue; round (of games); small railway <kolej
dno 241 bottom (of the sea, a glass)
edycja 2 edition, round (of an event); editing <edytować
zaskoczyć 16 to surprise, to take by surprise <skoczyć =zaskakiwać
instytut 9 institute
ustalić 38 to set, to agree on; to establish <stały =ustalać
spędzić 43 to spend (time) <pędzić =spędzać
uczestniczyć 66 to take part, to participate (in: w) <uczestnik
oskarżyć 16 to accuse (of: o), to charge <skarżyć =oskarżać
radzić 151 to advise; (sobie) to cope, to manage <rada =poradzić
świadczyć 71 to testify; to be a sign (of: o); to provide <świadek
doktor 33 doctor (medical or PhD)
przybyć 216 to arrive, to come; to increase <być =przybywać
wiosna 299 spring (the season)
komórka 6 mobile phone; cell (in the body) <komora
świadomość 11 awareness, consciousness <świadomy
pokolenie 1 generation
katastrofa 7 disaster, catastrophe, crash
płeć 492 sex, gender
wątpliwość 11 doubt <wątpliwy
ton 4 tone, note
uchodźca 37 refugee <uchodzić
reprezentować 10 to represent
cholera 21 damn!; cholera
fala 2 wave
chęć 11 wish, desire, willingness <chcieć
ramię 286 shoulder, arm
społeczność 11 community <społeczny
zdarzać 141 (się) to happen, to occur <zdarzyć =zdarzyć
darmowy 0 free, free of charge <darmo
Japonia 2 Japan
sesja 2 session; exam period; photo shoot
zamiar 25 intention, plan <zamierzać
umiejętność 11 skill, ability <umiejętny
ćwiczyć 71 to practise, to exercise, to train =poćwiczyć
zamach 78 attack, assassination attempt; coup <zamachnąć
przeciwnik 17 opponent, enemy <przeciwny
prowincja 2 province; the provinces
promować 10 to promote =wypromować
organ 4 organ (of the body); authority, body
kamera 21 video camera, film camera
tona 7 tonne, ton
zmarły 72 dead, deceased, late <zemrzeć
kryzys 4 crisis
gruby 31 thick, fat
następujący 28 following <następować
inicjatywa 7 initiative
zgodzić 580 (się) to agree (to: na; with: z) <godzić =zgadzać
perspektywa 7 prospect, outlook; perspective
czwarty 53 fourth <cztery
wyrazić 89 to express =wyrażać
kość 402 bone; (plural) dice
oczywisty 77 obvious, evident
filmik 14 short video, clip <film
wykonanie 1 performance, execution <wykonać
stworzenie 1 creature; creation <stworzyć
ekspert 40 expert
krzyczeć 205 to shout, scream =krzyknąć
skierować 8 to direct, to refer, to send <kierować =kierować
słodki 115 sweet; cute
przemoc 84 violence, force <moc
równy 3 equal; even, level, flat
handel 386 trade, commerce
bezpośredni 181 direct, immediate; straightforward <pośredni
pobliże 94 vicinity; (w pobliżu) nearby <bliski
prezentować 10 to present, to show =zaprezentować
spory 173 sizeable, considerable, fairly big
Adam 42 a first name
wymiar 25 dimension, size, measurement <wymierzyć
dbać 13 to take care (of: o), to care (about: o) =zadbać
hiszpański 12 Spanish <Hiszpania
winny 3 guilty, to blame; owing (money) <wina
kontekst 88 context
rejon 4 area, district, region
zmusić 92 to force, to make (someone do something) <musieć =zmuszać
filmowy 0 film-, cinematic <film
zaufać 83 to trust, to put one’s trust in <ufać =ufać
zamek 36 castle; lock; zip <zamknąć
zjawisko 50 phenomenon <zjawić
utwór 67 work, piece (of music or writing) <utworzyć
alkohol 44 alcohol
elektryczny 0 electric, electrical
technika 19 technology; technique
regionalny 0 regional <region
oferta 18 offer; range (of goods, services)
tom 4 volume (a book in a set)
otoczyć 16 to surround, to encircle <toczyć =otaczać
krytyka 19 criticism, critique
idiota 106 idiot
określać 5 to define, to describe, to determine <określić =określić
ruszyć 16 to set off, to start; to move, to touch =ruszać
zasługiwać 573 to deserve (something: na) <zasłużyć =zasłużyć
zniknąć 134 to disappear, to vanish <niknąć =znikać
wyposażyć 16 to equip, to fit out (with: w) =wyposażać
osiem 601 eight
dach 78 roof
szkolenie 1 training (course) <szkolić
zamierzać 118 to intend, to be going to
ucho 536 ear; handle (of a cup)
wzór 67 pattern, design; model; formula
statystyka 19 statistics
pokonać 27 to defeat, to beat, to overcome =pokonywać
budżet 9 budget
demokratyczny 3 democratic <demokracja
status 4 status
kłamstwo 15 lie, falsehood <kłamać
uciec 537 to run away, to escape <ciec =uciekać
odwiedzić 43 to visit =odwiedzać
niszczyć 71 to destroy, damage, ruin =zniszczyć
teatr 25 theatre
aktor 33 actor
prędkość 11 speed, velocity <prędki
przeszkadzać 13 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić
sto 604 a hundred
restauracja 2 restaurant
spodziewać 5 (się) to expect
dziwić 370 to surprise; (się) to be surprised =zdziwić
Paula 2 a woman’s name
nienawiść 11 hatred, hate <nienawidzić
oferować 10 to offer <oferta =zaoferować
temperatura 21 temperature; fever
artystyczny 0 artistic <artysta
zeszły 72 last (week, year), past <zejść
bok 14 side
czoło 354 forehead; front, head (of a line)
roślina 7 plant <rosnąć
dzieciak 368 kid, child <dziecko
odnaleźć 281 to find, to track down, to recover =odnajdywać
procent 475 per cent, percentage; interest
dziennik 22 daily paper; diary; (school) register <dzień
Izrael 105 Israel
wspólnota 18 community, commonwealth <wspólny
włoski 12 Italian <Włoch
oceniać 5 to assess, judge; to grade <ocenić =ocenić
medal 44 medal
określenie 1 term, expression <określić
czynnik 22 factor; (chemical) agent <czynny
ochota 18 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 473 to desire, to wish, to long for
planeta 18 planet
brytyjski 12 British <Brytania
oświadczyć 74 to declare; (się) to propose marriage (to) <świadczyć =oświadczać
miejscowy 0 local <miejsce
wojenny 0 war-, wartime <wojna
ukraiński 12 Ukrainian <Ukraina
lekki 411 light (not heavy), slight, mild
cykl 353 cycle; series
śląski 12 Silesian <Śląsk
mila 2 mile
poszczególny 0 individual, particular <szczególny
kształt 9 shape, form
zaangażować 8 to involve, to engage; (się) to get involved <angażować =angażować
zawrzeć 212 to conclude (a deal); to include =zawierać
literatura 21 literature
egzamin 4 exam, examination
codzienny 0 daily, everyday <dzień
pozbawić 41 to deprive (of something) =pozbawiać
zarządzanie 1 management <zarządzać
znaczny 3 considerable, substantial <znak
ostry 284 sharp; hot, spicy; severe, acute
jajo 197 egg; testicle (informal)
cudowny 3 wonderful, marvellous; miraculous <cud
promocja 2 special offer; promotion <promować
nos 69 nose
gej 58 gay man
panować 32 to rule, to reign; to prevail <pan
krzyż 48 cross; lower back
ślad 24 trace, track, footprint
Brytania 2 Britain (Wielka Brytania: Great Britain)
myślenie 1 thinking <myśleć
poradzić 139 to advise; (sobie) to cope, to manage <radzić =radzić
imigrant 40 immigrant <imigrować
posiadanie 1 possession <posiadać
gorący 379 hot; ardent, heartfelt
zima 7 winter
rezultat 9 result, outcome
Paryż 171 Paris
strzelać 13 to shoot, to fire <strzelić =strzelić
poruszać 5 to move; to raise (a subject) <poruszyć =poruszyć
kontrolować 10 to check, to control <kontrola =skontrolować
rewolucja 2 revolution
skupić 41 to gather, to focus; (się) to concentrate =skupiać
dłoń 372 hand, palm
kwota 18 amount, sum (of money); quota
przygotowanie 1 preparation <przygotować
wstyd 24 shame, embarrassment
przedsiębiorca 37 entrepreneur, business owner
plecy 93 back (of the body)
szczególny 3 special, particular <szczegół
obywatelski 12 civic, civil, citizen’s <obywatel
sugerować 10 to suggest, to imply =zasugerować
rocznica 29 anniversary <roczny
Jacek 60 a man’s name
karny 3 penal, criminal; penalty- (in football) <kara
fabryka 19 factory
ciemny 3 dark; (informal) dim, ignorant
tajemnica 29 secret, mystery <tajemny
głęboki 385 deep, profound
różnić 296 to make different; (się) to differ (from: od) <różny
pusty 77 empty, hollow
szereg 14 row, series; a number (of)
przerwać 91 to interrupt, to break off, to stop <rwać =przerywać
działacz 34 activist; (party, sports) official <działać
zasięg 14 range, reach, coverage; (phone) signal <sięgać
dźwięk 14 sound
uciekać 13 to run away, to escape, to flee <uciec =uciec
cudo 352 a marvel, a beauty <cud
wielkość 11 size, magnitude; greatness <wielki
rządowy 0 government, governmental <rząd
humor 25 humour; mood
polecić 57 to recommend; to instruct, to order =polecać
wykształcić 57 to educate, to train; to develop <kształcić =kształcić
norma 7 norm, standard
polecieć 289 to fly, to go by plane; to rush off <lecieć =lecieć
port 9 port, harbour
towarzyszyć 66 to accompany, to go with <towarzysz
przekonanie 1 conviction, belief <przekonać
fotografia 2 photograph, photography
dziesięć 178 ten
korzyść 11 benefit, advantage
pozdrawiać 102 to greet, to send regards to <pozdrowić =pozdrowić
Moskwa 7 Moscow
mur 25 wall (of brick or stone)
news 278 news item, piece of news
trybunał 35 tribunal, court
wyzwać 91 to challenge; to call names, to insult <zwać =wyzywać
szanować 10 to respect; to look after (things) =uszanować
solidarność 11 solidarity; (Solidarność) the trade union <solidarny
zewnętrzny 0 external, outer, outside <zewnątrz
turniej 59 tournament
ząb 583 tooth
płaca 29 pay, wages, salary <płacić
wybuch 78 explosion, outbreak, eruption <wybuchnąć
ekipa 7 team, crew
wywołać 27 to cause, to trigger; to call out <wołać =wywoływać
bywać 45 to be (at times); to go often, to visit <być
taniec 266 dance, dancing
opracować 8 to work out, to develop, to draw up <pracować =opracowywać
populacja 2 population
most 88 bridge
ekran 4 screen
zapewniać 5 to assure; to provide, to ensure <zapewnić =zapewnić
przód 485 front
zdarzenie 1 incident, occurrence <zdarzyć
jezioro 199 lake
Śląsk 22 Silesia
wyzwanie 1 challenge <wyzwać
lotniczy 28 air, flight, aviation <lotnik
metro 199 underground, metro
Ela 246 a woman’s name <Elżbieta
przetrwać 83 to survive, to last, to endure <trwać
olimpijski 12 Olympic <olimpiada
deszcz 76 rain
setka 6 hundred, group of a hundred <sto
zgromadzenie 1 assembly, gathering <zgromadzić
opowieść 11 story, tale <opowiedzieć
sygnał 35 signal; tone (on the phone)
prąd 24 electricity, current; trend
Michał 147 a first name
Azja 2 Asia
pobyt 9 stay, visit <pobyć
śmieć 593 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
niezły 429 not bad, pretty good <zły
kredyt 9 loan, credit
kochanie 1 darling, love <kochać
mylić 161 to confuse, mix up; (się) to be wrong =pomylić
poszukiwanie 1 search <poszukiwać
obrazek 36 small picture, illustration <obraz
cywilny 0 civil, civilian <cywil
konieczny 3 necessary, essential
ogłoszenie 1 announcement, advertisement <ogłosić
potwierdzać 5 to confirm <potwierdzić =potwierdzić
straż 84 guard, watch; (fire) brigade
wybrzeże 94 coast, seaside, shore <brzeg
atmosfera 21 atmosphere
postępowanie 1 conduct; (legal) proceedings <postępować
owoc 59 fruit
Katowice 168 Katowice (a city)
zdolność 11 ability, capacity, talent <zdolny
pilot 40 pilot; tour guide; remote control
scenariusz 48 script, screenplay; scenario <scena
uratować 8 to save, to rescue <ratować =ratować
mail 415 email
okoliczność 11 circumstance <okoliczny
informować 10 to inform =poinformować
atakować 10 to attack <atak =zaatakować
aktualny 3 current, up to date, valid
narzekać 13 to complain (about: na), moan
blok 14 block; block of flats; pad (of paper)
rozwinąć 110 to develop; to unroll, to unfold =rozwijać
kręcić 149 to turn, spin; to shoot (a film) =zakręcić
żądać 5 to demand =zażądać
zastosowanie 1 application, use <zastosować
istota 18 essence; being, creature
klasyczny 3 classical, classic <klasyka
odwołać 27 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać
drobny 3 small, fine; minor
przebywać 13 to stay, to be (in a place) <przebyć
porozumieć 464 (się) to reach an agreement, to communicate <rozumieć =porozumiewać
zaufanie 1 trust <zaufać
paliwo 15 fuel <palić
ojczyzna 182 homeland, native country <ojciec
Robert 295 a first name
kadencja 2 term of office
agent 40 agent; spy, secret agent
informacyjny 0 information-, news- <informacja
specjalista 54 specialist, expert <specjalny
skok 14 jump, leap; heist <skoczyć
środkowy 0 middle, central <środek
argument 9 argument, reason (for or against)
grozić 381 to threaten <groza =zagrozić
współpracować 32 to cooperate, to work together <pracować
obawiać 118 (się) to be afraid, fear
Dania 2 Denmark
twierdza 29 fortress, stronghold
wizja 2 vision
kupa 7 heap, pile; poo
negatywny 0 negative
kontynuować 10 to continue, to carry on with
produkować 10 to produce, to make, to manufacture =wyprodukować
popełnić 39 to commit (a crime), to make (a mistake) <pełnić =popełniać
uszkodzić 43 to damage, to injure <szkodzić =uszkadzać
wiatr 545 wind
życzenie 1 wish <życzyć
towar 25 goods, product, commodity
ludowy 0 folk, people’s <lud
kojarzyć 71 to associate; to know, to recognise =skojarzyć
nauczać 5 to teach (formal) <nauczyć =nauczyć
umożliwiać 13 to enable, to make possible <umożliwić =umożliwić
odzyskać 27 to recover, to regain, to get back <zyskać =odzyskiwać
piłkarz 34 footballer <piłka
realizacja 2 carrying out, implementation, execution <realizować
kadra 21 staff, personnel; national team
kilkanaście 265 a dozen or so (11 to 19) <kilka
powieść 11 novel <powiedzieć
konstrukcja 2 construction, structure <konstruować
Janusz 58 a man’s name
koleś 401 bloke, dude; mate <kolega
zysk 14 profit, gain <zyskać
pałac 59 palace
tłum 4 crowd
wideo 55 video
narkotyk 14 (illegal) drug, narcotic
szczególność 11 (w szczególności) in particular <szczególny
video 159 video
kapitan 42 captain
wychować 27 to bring up, to raise <chować =wychowywać
oficer 104 officer (military, police)
spokojny 3 calm, quiet, peaceful <spokój
wytłumaczyć 16 to explain, to account for <tłumaczyć =tłumaczyć
wyraz 4 word; expression <wyrazić
morderstwo 15 murder <morderca
obrońca 37 defender; defence lawyer <obronić
wioska 6 (small) village <wieś
przeciwny 3 opposite, contrary; opposed, against <przeciw
prasa 7 the press; (printing) press
bitwa 333 battle <bić
Indie 198 India
zaatakować 8 to attack <atakować =atakować
porażka 6 defeat, failure <porazić
koszulka 6 T-shirt, sports shirt <koszula
prośba 477 request, plea <prosić
Węgry 563 Hungary <Węgier
Tomasz 98 a first name
ratować 10 to save, to rescue =uratować
Australia 2 Australia
ścieżka 6 path, track
węgiel 562 coal; carbon
spędzać 5 to spend (time) <spędzić =spędzić
popularność 11 popularity <popularny
wezwać 91 to summon, to call <zwać =wzywać
Meksyk 14 Mexico; Mexico City
wizerunek 23 image, likeness
poinformować 8 to inform <informować =informować
Krzysztof 42 a first name
wyrażać 5 to express <wyrazić =wyrazić
zabezpieczyć 16 to protect, to secure, to safeguard <bezpieczny =zabezpieczać
matematyka 19 mathematics, maths
późny 3 late
porozumienie 1 agreement <porozumieć
odległość 11 distance <odległy
opierać 5 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć
trwały 99 lasting, durable, permanent <trwać
oczekiwanie 1 expectation <oczekiwać
kilometr 73 kilometre <metr
wątpić 142 to doubt, to have doubts (about: w) =zwątpić
Wisła 552 the Vistula (a river)
wybaczyć 16 to forgive, to excuse =wybaczać
sektor 73 sector
mieszać 5 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 19 graphics, graphic art; print
terytorium 52 territory
komunistyczny 0 communist <komunista
wykorzystanie 1 use, exploitation <wykorzystać
oświadczenie 1 statement <oświadczyć
tablica 29 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
strategia 2 strategy
rozmiar 25 size, dimension, extent <miara
wyborca 37 voter <wybory
konkurencja 2 competition, rivals; event (in sport) <konkurować
pojedynczy 28 single, individual; singular <jeden
spełniać 5 to fulfil, to satisfy; (się) to come true <spełnić =spełnić
modlitwa 7 prayer <modlić
prokurator 33 public prosecutor
księżyc 171 moon
kluczowy 0 key, crucial <klucz
bramka 6 goal (in sport); small gate <brama
poprawa 7 improvement <poprawić
powołać 27 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać
powiedzenie 1 saying <powiedzieć
ranny 3 wounded, injured; morning <rana
śledzić 97 to follow, to track, to spy on <ślad
żydowski 12 Jewish <Żyd
masowy 0 mass, large-scale <masa
spalić 38 to burn, to burn down <palić =spalać
rysunek 23 drawing <rysować
rzeczpospolita 500 republic (mainly of Poland), commonwealth <rzecz
zwycięzca 37 winner, victor <zwyciężyć
generał 147 general (an army officer)
tor 25 track, lane; path, course
odejście 20 departure <odejść
plakat 9 poster
finał 35 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
wypełnić 39 to fill, to fill in; to fulfil <pełny =wypełniać
udowodnić 39 to prove <dowód =udowadniać
cisza 29 silence, quiet <cichy
twardy 238 hard, tough, firm
brzeg 14 edge; shore, (river) bank
Anglia 2 England
wycofać 27 to withdraw, to pull out <cofać =wycofywać
aktywność 11 activity, being active <aktywny
budzić 97 to wake, to arouse; (się) to wake up =obudzić
skuteczny 3 effective <skutek
Grecja 2 Greece
reprezentacja 2 (national) team; representation <reprezentować
smak 14 taste, flavour
zmęczyć 16 to tire; (się) to get tired <męczyć =męczyć
czwartek 23 Thursday <czwarty
bajka 6 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
podwójny 0 double, twofold <dwa
talent 9 talent, gift
puchar 25 cup (a trophy), goblet
tragedia 2 tragedy
podziać 456 to mislay; (się) to get to, to vanish =podziewać
ukończyć 16 to finish, to complete <kończyć =kończyć
kłamać 409 to lie, tell lies =skłamać
organizator 33 organiser <organizować
Julia 2 a first name
bomba 7 bomb
Rosjanin 145 Russian (a man) <Rosja
Jarosław 42 a man’s name
przerażać 141 to terrify, to scare, to horrify <przerazić =przerazić
skorzystać 83 to use, to take advantage (of: z) <korzystać =korzystać
śledztwo 15 investigation, inquiry <śledzić
kolano 15 knee
komputerowy 0 computer- <komputer
dowolny 3 any (you like), free, arbitrary <wola
sekcja 2 section, department; post-mortem
spór 67 dispute, argument <spierać
Lech 98 a man’s name
kodeks 4 code (of laws or rules)
reguła 117 rule, principle
Szwecja 2 Sweden
procedura 21 procedure
zabójstwo 15 murder, killing, homicide <zabójca
Białoruś 233 Belarus
opłata 18 fee, charge <opłacić
finansować 10 to finance, to fund <finanse =sfinansować
uśmiech 78 smile <uśmiechnąć
dziki 369 wild, savage
Berlin 69 Berlin
zyskać 27 to gain, to win; to profit =zyskiwać
opór 67 resistance, opposition <oprzeć
podlegać 13 to be subject to, to come under
lina 7 rope, cable
fizyka 19 physics
obsługa 49 service, staff; operation (of a machine) <obsługiwać
mieścić 419 to have room for; (się) to fit, be located =zmieścić
zrozumienie 1 understanding <zrozumieć
przywódca 37 leader
zniszczenie 1 destruction, damage <zniszczyć
mechanizm 4 mechanism
dolny 0 lower, bottom <dół
nieważny 3 unimportant; invalid <ważny
ćwiczenie 1 exercise <ćwiczyć
żółty 112 yellow
zależność 11 dependence, relationship <zależny
ciepło 108 warmth, heat <ciepły
wyścig 14 race <ścigać
debata 18 debate
skrzydło 108 wing
zasób 170 resource, stock, supply
paczka 6 parcel, packet; group of friends <paka
nielegalny 3 illegal <legalny
ograniczać 5 to limit, to restrict, to reduce <ograniczyć =ograniczyć
sądowy 0 court-, judicial, legal <sąd
sięgać 13 to reach (for: po; up to: do) <sięgnąć =sięgnąć
przeciwieństwo 15 opposite, contrast <przeciwny
medycyna 7 medicine (the science)
warsztat 9 workshop; (repair) garage
wydawnictwo 15 publishing house, publisher <wydawać
stadion 4 stadium
zawiesić 92 to hang up; to suspend <wieszać =zawieszać
cyfrowy 0 digital <cyfra
turystyczny 0 tourist-, for tourists <turysta
Szczecin 69 Szczecin (a port city)
zamordować 8 to murder <mordować =mordować
motyw 4 motive; motif, theme
muzułmanin 277 Muslim
rasa 7 race (of people); breed
wada 26 fault, defect, drawback
przygotowywać 46 to prepare, to get ready <przygotować =przygotować
ruszać 5 to set off, to start; to move, to touch <ruszyć =ruszyć
nauczanie 1 teaching <nauczać
samobójstwo 15 suicide <samobójca
burmistrz 98 mayor (of a town)
uniknąć 134 to avoid, to escape =unikać
głupota 18 stupidity, foolishness <głupi
moda 85 fashion
wnętrze 56 interior, inside
izba 7 chamber, house (of parliament); room
wierny 3 faithful, loyal <wiara
zastanowić 572 to make (someone) think; (się) to think over =zastanawiać
ostateczny 3 final, ultimate <ostatek
napiąć 422 to tighten, tense <piąć =napinać
obawa 7 fear, concern <obawiać
finanse 195 finance, finances
zbliżać 13 to bring closer; (się) to approach <zbliżyć =zbliżyć
realny 3 real, actual; realistic, feasible
spodnie 168 trousers
widz 98 viewer, spectator <widzieć
mucha 187 fly (an insect); bow tie
spodobać 140 (się) to appeal (to), to be liked <podobać =podobać
emerytura 21 pension, retirement <emeryt
infrastruktura 21 infrastructure <struktura
fałszywy 31 false, fake; insincere <fałsz
skomplikować 8 to complicate <komplikować =komplikować
dostarczać 5 to deliver, to supply, to provide <dostarczyć =dostarczyć
redaktor 33 editor, journalist <redagować
aborcja 2 abortion
aspekt 9 aspect
książę 406 prince, duke
Brazylia 2 Brazil
show 180 show, spectacle
minimalny 0 minimal, minimum <minimum
złapać 176 to catch, to grab <łapać =łapać
piąty 53 fifth <pięć
żałować 103 to regret, to be sorry (for); to begrudge <żal =pożałować
przekroczyć 16 to cross, to exceed, to go beyond <kroczyć =przekraczać
trening 14 training, practice, workout <trenować
kulturowy 0 cultural (heritage, differences) <kultura
mandat 9 fine, (parking) ticket; seat in parliament
cień 86 shadow, shade
wtorek 23 Tuesday
górny 3 upper, top <góra
grób 170 grave, tomb
zbrojny 0 armed, military <zbroja
sztuczny 3 artificial, fake, false <sztuka
doczekać 83 to live to see; (się) to wait and finally get <czekać
logo 55 logo
Holandia 2 the Netherlands, Holland
gorąco 251 heat; hot (of weather), warmly <gorący
tożsamość 11 identity <tożsamy
utrata 18 loss <utracić
powyższy 101 the above, given above <powyżej
chemiczny 0 chemical <chemia
zablokować 8 to block, to jam, to lock <blokować =blokować
gen 4 gene
burza 29 storm, thunderstorm
kulturalny 3 cultural; cultured, well-mannered <kultura
zdrowotny 0 health, health-related <zdrowie
łazienka 6 bathroom <łaźnia
kłopot 9 trouble, problem
słynny 3 famous, renowned <słynąć
placówka 6 institution, facility; (diplomatic) post
info 55 info <informacja
okej 437 OK, fine
Grzegorz 58 a man’s name
kontrakt 9 contract
Lublin 69 Lublin (a city in eastern Poland)
wiersz 48 poem, verse; line (of text)
zarejestrować 8 to register, to record <rejestrować =rejestrować
pizza 29 pizza
Korea 2 Korea
filozofia 2 philosophy
porozmawiać 83 to talk, to have a talk <rozmawiać =rozmawiać
publikować 10 to publish =opublikować
grunt 9 ground, land, soil
doskonały 99 perfect, excellent
Turcja 2 Turkey
danie 1 dish, course (of a meal)
wieczny 0 eternal, everlasting <wiek
litera 21 letter (of the alphabet)
niezwykły 111 unusual, extraordinary <zwykły
kula 2 ball (sphere); bullet; crutch
nóż 430 knife
krytyk 17 critic, reviewer <krytyka
rozszerzyć 16 to widen, to extend, to expand <szerzyć =rozszerzać
kieszeń 133 pocket
szlak 14 trail, route
butelka 6 bottle
szczery 520 sincere, honest, frank
pomieścić 61 to hold, to accommodate, to fit <mieścić =mieścić
znaczący 28 significant, meaningful <znaczyć
strój 90 outfit, dress, costume
trend 24 trend
jesień 133 autumn
dal 191 the distance; (skok w dal) long jump
bzdura 21 nonsense, rubbish
anioł 329 angel
branża 29 industry, line of business
faza 7 phase, stage
czyn 4 act, deed, action <czynić
baba 7 (often rude) woman, old woman
literacki 12 literary <literatura
żal 59 regret, sorrow; grudge
biskup 68 bishop
komentować 10 to comment on =skomentować
uroczystość 11 ceremony, celebration <uroczysty
przyjazny 482 friendly <przyjaźń
Marcin 42 a first name
skrót 9 abbreviation; short cut; summary <skrócić
dostarczyć 16 to deliver, to supply, to provide =dostarczać
modlić 421 (się) to pray =pomodlić
psychiczny 0 mental, psychological <psychika
zachęcać 5 to encourage <zachęcić =zachęcić
brama 7 gate, gateway
panna 214 unmarried woman, Miss; (panna młoda) bride <pan
nota 18 mark, score; (diplomatic) note
potężny 3 powerful, mighty; huge <potęga
niezbędny 3 essential, indispensable <zbędny
zaproponować 8 to suggest, to propose, to offer <proponować =proponować
księżniczka 6 princess <książę
arabski 12 Arab, Arabic <Arab
tajny 3 secret, classified
przyjaźń 133 friendship
obrażać 5 to offend; (się) to take offence (at: na) <obrazić =obrazić
ciągły 72 constant, continuous <ciągnąć
protestować 32 to protest <protest =zaprotestować
Syria 2 Syria
prasowy 0 press (conference, officer) <prasa
podkreślać 5 to emphasise, to stress; to underline <podkreślić =podkreślić
kolekcja 2 collection
cytat 9 quotation, quote <cytować
pożar 25 fire, blaze <żar
otoczenie 1 surroundings <otoczyć
świeży 595 fresh, recent
top 4 top (clothing); top (of a ranking)
wysiłek 23 effort, exertion <wysilić
posiłek 23 meal <posilić
barwa 7 colour, shade; tone (of a voice)
ciasto 347 cake; dough, pastry
pasażer 104 passenger
prezydencki 12 presidential <prezydent
duma 7 pride
konieczność 11 necessity, need <konieczny
wirus 126 virus
gospodarstwo 15 farm; household <gospodarz
nastrój 90 mood, atmosphere <nastroić
królewski 12 royal, king’s <król
autorka 6 author (a woman) <autor
topić 128 to drown, to sink; to melt =utopić
gram 69 gram
departament 9 department (of a ministry)
potencjalny 0 potential <potencjał
odwiedzać 5 to visit <odwiedzić =odwiedzić
śmiech 78 laughter, laugh <śmiać
przygoda 85 adventure
godny 3 worthy, dignified
kąt 271 corner; angle
propaganda 26 propaganda
szok 14 shock
legenda 26 legend; key (to a map)
przyjaźnić 483 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić
tempo 15 pace, speed, tempo
cal 105 inch
laska 6 walking stick, cane; babe (slang)
wystąpienie 1 speech, appearance <wystąpić
wykształcenie 1 education (what one has) <wykształcić
islam 4 Islam
Kanada 26 Canada
towarzysz 34 companion; comrade
gwałt 9 rape; violence
autorstwo 15 authorship <autor
oprogramowanie 1 software <program
przemysłowy 0 industrial <przemysł
stwierdzenie 1 statement, assertion <stwierdzić
maska 6 mask; bonnet (of a car)
wyobrażać 5 to imagine (with: sobie); to depict <wyobrazić =wyobrazić
majątek 23 property, estate, fortune <mieć
obserwacja 2 observation <obserwować
wyjaśniać 5 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić
wynagrodzić 43 to reward, to compensate, to make up for <nagrodzić =wynagradzać
kopia 2 copy
chłop 346 peasant; (informal) guy, bloke
magiczny 0 magic, magical <magia
globalny 0 global, worldwide <glob
miasteczko 65 small town <miasto
wieża 29 tower; rook (in chess)
zamieszkać 27 to settle, to move in, to come to live <mieszkać =mieszkać
zatrudnienie 1 employment <zatrudnić
trzeć 661 to rub, to grate =zetrzeć
szary 173 grey; drab, ordinary
pokład 24 deck; (na pokładzie) on board; (coal) seam
dziewięć 178 nine
sms 506 text message
pozwolenie 1 permission, permit <pozwolić
trafiać 13 to hit (a target); to get to, to end up <trafić =trafić
napięcie 20 tension; voltage <napiąć
definicja 2 definition <definiować
ciśnienie 1 pressure, blood pressure <cisnąć
okropny 3 terrible, awful, horrible
ucieczka 6 escape, flight <uciec
ekonomia 2 economics
zrezygnować 8 to give up, to resign (from: z) <rezygnować =rezygnować
funkcjonariusz 34 officer (of the police or a similar service) <funkcja
grzech 78 sin
Stanisław 42 a first name
fotograf 42 photographer <fotografia
elektroniczny 0 electronic <elektronika
powtórzyć 16 to repeat; to revise (for a test) =powtarzać
dokładny 3 exact, precise; thorough
koncepcja 2 concept, idea, plan
dorosnąć 360 to grow up, to become an adult <rosnąć =dorastać
unikać 5 to avoid <uniknąć =uniknąć
chrześcijański 12 Christian <chrześcijanin
turysta 54 tourist
dwór 67 manor house; court; (na dworze) outside
ubezpieczyć 16 to insure <bezpieczny =ubezpieczać
kompleks 4 complex
niespodzianka 6 surprise <spodziewać
strzał 35 shot <strzelić
załoga 287 crew, staff, workforce
Józef 42 a first name
prokuratura 21 public prosecutor’s office <prokurator
gratulacje 198 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 287 floor
pozbyć 216 (się) to get rid of <zbyć =pozbywać
klatka 6 cage; stairwell; frame (of a film)
podatkowy 0 tax, fiscal <podatek
emisja 2 emission; broadcast; issue (of shares) <emitować
zetrzeć 578 to wipe off, to rub out; to grate <trzeć =ścierać
koalicja 2 coalition
złodziej 585 thief
bateria 2 battery; mixer tap
wrogi 193 hostile, enemy <wróg
front 9 front, front line
wzrok 14 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
administracyjny 0 administrative <administracja
wzrosnąć 308 to grow, to increase, to rise <rosnąć =wzrastać
osobowy 0 personal; passenger (car, train) <osoba
Włoch 190 Italian (a man)
żreć 598 to scoff, to gobble; to eat (of animals) =zeżreć
dotknąć 116 to touch; to affect, to hurt <tknąć =dotykać
wyjaśnienie 1 explanation <wyjaśnić
dążyć 66 to strive (for: do), to aim (at: do)
pośrednictwo 15 mediation, agency; (za pośrednictwem) via <pośrednik
śnieg 14 snow
honor 25 honour
basen 4 swimming pool; basin (of a river)
wątek 23 thread, plot, strand
róg 218 corner; horn
krąg 404 circle, ring
tematyka 19 subject matter, themes <temat
terapia 2 therapy, treatment
miliard 273 billion (a thousand million)
toczyć 71 to roll; to wage (war); (się) to go on =potoczyć
chrześcijanin 145 a Christian
rekord 24 record (best result)
budowlany 0 building (as in building site) <budowla
uczynić 87 to make, to do (formal) <czynić =czynić
wynagrodzenie 1 pay, remuneration <wynagrodzić
jajko 65 egg <jajo
piętro 127 floor, storey
objaw 4 symptom, sign <objawić
depresja 2 depression
okręg 14 district; (electoral) constituency <krąg
grecki 12 Greek <Grecja
Franciszek 60 a man’s name
trudność 11 difficulty <trudny
telewizor 73 television set, TV <telewizja
kradzież 84 theft, stealing <kraść
autorski 12 author’s, copyright; original <autor
pierś 255 breast, chest
metal 44 metal; heavy-metal fan (slang)
dowódca 37 commander <dowodzić
lokalizacja 2 location, site; locating <lokalizować
ufać 13 to trust =zaufać
msza 206 mass (in church)
nadzór 67 supervision, oversight
zapach 78 smell, scent, fragrance <pachnieć
przeć 481 to push, to press (for: do)
lektura 21 reading; set book (at school)
prezentacja 2 presentation <prezentować
charakterystyczny 3 characteristic, typical (of: dla) <charakter
matura 21 final secondary-school exam
ogarnąć 116 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać
ujawnić 39 to reveal, to disclose <jawny =ujawniać
odniesienie 1 reference <odnieść
kibic 58 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludzkość 11 humanity, mankind <ludzki
kilkadziesiąt 396 several dozen (20 to 99) <kilka
kopać 162 to dig; to kick =wykopać
krytykować 10 to criticise <krytyka =skrytykować
chemia 2 chemistry; chemicals; (informal) chemo
Czechy 100 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
targ 14 market; (in the plural) trade fair
uruchomić 41 to start (up), to launch <ruchomy =uruchamiać
kongres 4 congress, convention
obydwa 433 both <dwa
drogowy 0 road (as in road sign), traffic <droga
dziura 21 hole
życiowy 0 life, of life; practical, down-to-earth <życie
elektrownia 30 power station, power plant <elektryczny
uprawnić 39 to entitle, to authorise <prawo =uprawniać
bar 25 bar, snack bar
kapitał 35 capital (money)
dolina 7 valley <dół
kosmiczny 0 space, cosmic <kosmos
zlecić 57 to commission, to assign, to order (work) =zlecać
zapalić 38 to light, to switch on; to have a smoke <palić =zapalać
adwokat 40 lawyer, barrister
realizować 10 to carry out, to implement, to fulfil <realny =zrealizować
rzeczywisty 77 real, actual <rzecz
inteligentny 3 intelligent, clever <inteligencja
runda 26 round (in sport, of talks)
drewniany 0 wooden <drewno
blokować 10 to block, to obstruct =zablokować
uchwała 117 resolution (a formal decision) <uchwalić
sukienka 6 dress <suknia
dekada 26 decade
regulacja 2 regulation, adjustment <regulować
Jerzy 389 a first name
rejestr 25 register, record
kompletny 3 complete, total <komplet
obietnica 29 promise <obiecać
wskaźnik 22 indicator, pointer; index, rate <wskazać
łza 589 tear, teardrop
pomieszczenie 1 room, space <pomieścić
cmentarz 48 cemetery, graveyard
ranking 14 ranking, league table
nominacja 2 nomination, appointment <nominować
edukacyjny 0 educational <edukacja
dziedzictwo 15 heritage, legacy, inheritance <dziedzic
porwać 91 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
przewidywać 46 to predict, to foresee; to provide for <przewidzieć =przewidzieć
substancja 2 substance
ubezpieczenie 1 insurance <ubezpieczyć
nacisk 14 pressure; emphasis, stress <naciskać
skupiać 13 to gather, to focus; (się) to concentrate <skupić =skupić
plik 14 (computer) file; bundle, wad
ekologiczny 0 ecological, eco-friendly, organic <ekologia
prać 474 to wash (clothes) =wyprać
rejestracja 2 registration; reception (at a clinic) <rejestrować
cierpienie 1 suffering <cierpieć
zapewnienie 1 assurance <zapewnić
gdański 12 of Gdańsk <Gdańsk
radiowy 0 radio <radio
reżyser 33 (film, theatre) director
sekretarz 34 secretary (of an organisation, of state)
usuwać 5 to remove, to delete <usunąć =usunąć
dialog 14 dialogue
lew 82 lion
przekraczać 5 to cross, to exceed, to go beyond <przekroczyć =przekroczyć
wybitny 3 outstanding, eminent, distinguished <wybić
deklaracja 2 declaration, statement; (tax) return <deklarować
wzmocnić 39 to strengthen, to reinforce <mocny =wzmacniać
Rzym 4 Rome
willa 2 villa, detached house
przestrzegać 5 to obey, to observe (rules); to warn <przestrzec
zwiększać 5 to increase <zwiększyć =zwiększyć
warstwa 7 layer; (social) class
dokonywać 46 to accomplish, to carry out, to make <dokonać =dokonać
łapać 162 to catch, to grab =złapać
licencja 2 licence
malować 10 to paint; (się) to put on make-up =namalować
spojrzenie 1 look, glance <spojrzeć
parafia 2 parish
konstytucyjny 0 constitutional <konstytucja
pasek 36 belt, strap; stripe, strip <pas
parlamentarny 0 parliamentary <parlament
dwadzieścia 603 twenty
morderca 37 murderer, killer <mordować
uroczy 28 charming, lovely <urok
suchy 515 dry
uzasadnić 39 to justify, to give reasons for <zasada =uzasadniać
gratulować 252 to congratulate =pogratulować
zaburzyć 16 to disturb, upset <burzyć =zaburzać
odrobina 7 a little, a bit, a touch <drobny
socjalny 0 social, welfare
obiecywać 174 to promise <obiecać =obiecać
zgodny 3 consistent (with: z); harmonious, agreeable <zgoda
świnia 148 pig; swine (a person)
położenie 1 location, position <położyć
kółko 65 small circle; wheel; (hobby) club <koło
niewinny 3 innocent <winny
milczeć 205 to be silent, say nothing
reagować 32 to react, to respond (to: na) =zareagować
uwolnić 39 to free, to release <wolny =uwalniać
Mateusz 58 a first name
językowy 0 language-, linguistic <język
zaakceptować 8 to accept, to approve <akceptować =akceptować
samochodowy 0 car, motor, automotive <samochód
mem 4 meme
Egipt 9 Egypt
brzuch 185 stomach, belly
zapas 4 supply, stock, reserve
walić 161 to bang, to hit; (się) to collapse =walnąć
organizm 4 organism, body <organ
cenny 3 valuable, precious <cena
technikum 52 technical secondary school
eksperyment 9 experiment
ulec 542 to give in, to yield; to undergo =ulegać
brązowy 0 brown; bronze <brąz
pokojowy 0 peace, peaceful; room (temperature) <pokój
tyłek 36 bottom, bum <tył
czynność 11 activity, action, task <czynny
lada 26 counter (in a shop)
interpretacja 2 interpretation <interpretować
załatwić 41 to arrange, to deal with, to sort out <łatwy =załatwiać
katolik 17 Catholic (a person)
zdolny 3 able, gifted; capable (of: do)
uderzenie 1 blow, hit, stroke <uderzyć
starcie 20 clash <zetrzeć
zdobywać 5 to win, to gain, to get; to conquer <zdobyć =zdobyć
nastolatek 60 teenager
dramat 9 drama; tragedy
podsumować 8 to sum up, to summarise <sumować =podsumowywać
zwolnienie 1 sick note; dismissal; exemption <zwolnić
brawo 15 bravo, well done; applause
wujek 60 uncle <wuj
głód 51 hunger, famine
zawartość 11 contents, content <zawrzeć
operacyjny 0 operating, operational, surgical <operacja
przesłuchać 27 to question, to interrogate; to listen to <słuchać =przesłuchiwać
senator 501 senator <senat
łeb 587 head (of an animal); nut, head (informal)
twórczość 11 creative work, output <twórczy
płacz 59 crying, weeping <płakać
krzywda 26 harm, wrong, injustice
szyja 158 neck
mniejszość 11 minority <mniejszy
dwójka 6 two, number two; pair <dwa
węgierski 12 Hungarian <Węgier
autostrada 26 motorway
uzbroić 153 to arm; to equip <zbroić =uzbrajać
udostępnić 39 to make available, to share <dostępny =udostępniać
frank 109 franc
godność 11 dignity; surname (formal) <godny
tłumić 128 to suppress, to stifle, to muffle =stłumić
plotka 6 rumour, piece of gossip <pleść
urlop 4 holiday, leave (from work)
ukochany 541 beloved, favourite <kochać
potencjał 35 potential
teledysk 14 music video
energetyczny 0 energy-, power- (as in energy crisis) <energetyka
wychowanie 1 upbringing <wychować
poszukać 83 to look for, to have a look for <szukać =szukać
osobowość 11 personality <osobowy
spytać 27 to ask <pytać =pytać
samotny 3 lonely, solitary, single <sam
tymczasowy 0 temporary, provisional <tymczasem
tęsknić 296 to miss, to long (for: za) =zatęsknić
Czech 190 a Czech
zegarek 36 watch, wristwatch <zegar
singiel 504 single person; single (record)
lis 253 fox; sly person
ignorować 10 to ignore =zignorować
oblicze 432 face (literary); (w obliczu) in the face of
słychać 75 can be heard; (co słychać?) how are things? <słyszeć
genialny 3 brilliant, of genius <geniusz
ocenić 87 to assess, judge; to grade <cenić =oceniać
dziecięcy 28 children’s, child’s; childlike <dziecko
róża 29 rose
zgłaszać 5 to report, to submit; (się) to come forward <zgłosić =zgłosić
wilk 109 wolf
senat 9 senate, upper house of parliament
drewno 243 wood, timber
stres 4 stress
doceniać 5 to appreciate, to value <docenić =docenić
zaburzenie 1 disorder <zaburzyć
mazowiecki 12 of Mazovia (the Warsaw region) <Mazowsze
korona 7 crown; koruna, krona (currency)
obudzić 43 to wake; (się) to wake up <budzić =budzić
wojewódzki 12 provincial, of a province <wojewoda
podkreślić 38 to emphasise, to stress; to underline <kreślić =podkreślać
srebrny 0 silver, silvery <srebro
obniżyć 16 to lower, reduce <niski =obniżać
sumienie 1 conscience
postarać 140 (się) to try, to make an effort <starać =starać
salon 4 living room, lounge; salon, showroom
wyposażenie 1 equipment <wyposażyć
remont 9 renovation, repairs, redecorating
zaprezentować 8 to present, to show <prezentować =prezentować
komiks 4 comic, comic book
kobiecy 28 feminine, female, women’s <kobieta
poeta 106 poet
dystans 160 distance; detachment, reserve
urodzenie 1 birth <urodzić
Wojciech 98 a first name
pogrzeb 4 funeral <pogrzebać
błagać 13 to beg, to implore
dojście 20 access, approach <dojść
ukrycie 20 hiding, concealment <ukryć
zdążyć 95 to make it in time, to have time (to do) <dążyć =zdążać
okręt 9 ship, warship
morda 26 muzzle, snout; gob (rude)
banda 26 gang, bunch
świętować 10 to celebrate <święto
Mikołaj 262 a man’s name; Santa Claus
federacja 2 federation
łapa 7 paw; hand, mitt (informal)
niepełnosprawny 0 disabled <pełnosprawny
afera 21 scandal, shady affair
akceptować 10 to accept, to approve =zaakceptować
Francuz 68 Frenchman <Francja
zrealizować 8 to carry out, to implement, to fulfil <realizować =realizować
korzeń 86 root
polować 32 to hunt (for: na) =upolować
zaplanować 8 to plan <planować =planować
sól 523 salt
moralny 3 moral
lokal 44 premises; bar, restaurant
końcowy 0 final, closing <koniec
operator 33 operator (of a machine, a camera, a network) <operować
terrorysta 54 terrorist <terror
uzależnić 39 to make dependent; (się) to get addicted <zależny =uzależniać
ugrupowanie 1 (political) group, party <grupa
dotychczasowy 0 previous, existing up to now <dotychczas
recenzja 2 review (of a book, a film)
pasja 2 passion
użytek 23 use <użyć
wymaganie 1 requirement <wymagać
postrzegać 5 to perceive, to see (as: jako) <postrzec =postrzec
grono 15 group, circle (of people); bunch of grapes
zwyczaj 59 custom, habit
samodzielny 3 independent, self-reliant <sam
zabraknąć 565 to run out, to be missing <braknąć =brakować
kolorowy 31 colourful, coloured <kolor
dar 25 gift; talent
przyczynić 292 (się) to contribute (to: do) <czynić =przyczyniać
torba 528 bag
Gdynia 30 Gdynia (a port city)
narodzenie 1 birth (Boże Narodzenie: Christmas) <narodzić
dotykać 5 to touch; to affect <dotknąć =dotknąć
korporacja 2 corporation, large company
gol 249 goal (in sport)
echo 197 echo
taśma 7 tape, band; (conveyor) belt
chwalić 161 to praise; (się) to boast, to show off =pochwalić
badawczy 28 research (as in team); searching (look) <badać
obiecać 431 to promise =obiecywać
puścić 61 to let go, to release; to play (music) =puszczać
format 9 format, size
domagać 13 (się) to demand, to insist on
epoka 19 epoch, era, age
obrazić 89 to offend; (się) to take offence (at: na) <razić =obrażać
różowy 31 pink <róża
przeszkoda 85 obstacle, hindrance <przeszkodzić
wielkopolski 12 of Greater Poland (Wielkopolska) <Wielkopolska
kosmos 4 outer space, cosmos
akademicki 12 academic, university <akademia
pozostawić 41 to leave, to leave behind <zostawić =pozostawiać
przeciętny 3 average, ordinary, mediocre
fabuła 117 plot, story (of a film or book)
referendum 52 referendum
inspiracja 2 inspiration <inspirować
Bydgoszcz 237 Bydgoszcz (a city in Poland)
magia 2 magic
wywoływać 46 to cause, to trigger; to call out <wywołać =wywołać
serwer 73 server (computer)
tolerancja 2 tolerance <tolerować
Białystok 332 Białystok (a city in eastern Poland)
biblia 2 the Bible
naruszyć 16 to violate, breach; to disturb <ruszyć =naruszać
żałosny 107 pitiful, pathetic; miserable <żałość
likwidacja 2 closing down, liquidation, removal <likwidować
stwierdzać 5 to state; to find, to establish <stwierdzić =stwierdzić
kliknąć 134 to click <klikać =klikać
założyciel 130 founder <założyć
zaproszenie 1 invitation <zaprosić
nieruchomość 11 property, real estate <nieruchomy
olej 438 oil (for cooking, for an engine)
zdołać 140 to manage (to do something)
równość 11 equality <równy
elita 18 elite
przedsięwziąć 621 to undertake <wziąć
strajk 14 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 60 marshal; speaker (of parliament)
sterować 10 to steer, to control <ster
polecenie 1 order, command; recommendation <polecić
doba 144 24 hours, day and night; era
wyróżniać 5 to distinguish; (się) to stand out <wyróżnić =wyróżnić
zabezpieczenie 1 protection, safeguard <zabezpieczyć
ideologia 2 ideology
dieta 18 diet; travel allowance
opanować 8 to bring under control; to master (a skill) <panować =opanowywać
kolejowy 0 railway-, rail- <kolej
limit 9 limit
zmuszać 5 to force, to make (someone do something) <zmusić =zmusić
wyróżnić 39 to single out, to honour; (się) to stand out <różnić =wyróżniać
zbiornik 22 tank, container, reservoir <zbierać
zaangażowanie 1 commitment, involvement <zaangażować
oskarżenie 1 accusation, charge <oskarżyć
publiczność 11 audience, spectators, the public <publiczny
nick 424 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 130 (insulting) moron, idiot
startować 32 to start, to take off; to compete <start =wystartować
aktualizacja 2 update, updating <aktualizować
nastolatka 6 teenager (a girl) <nastolatek
zasłużyć 16 to deserve, to earn (something: na) <służyć =zasługiwać
szalony 300 mad, crazy, wild <szaleć
przedsięwzięcie 20 undertaking, venture <przedsięwziąć
profesjonalny 0 professional <profesja
zmierzać 13 to head (for: do), to aim
udostępniać 5 to make available, to share <udostępnić =udostępnić
federalny 0 federal <federacja
oddychać 13 to breathe <dech =odetchnąć
pranie 1 laundry, washing <prać
zwyczajny 3 ordinary, usual, common <zwyczaj
kiepski 12 lousy, poor, bad
Karol 58 a man’s name
przysięgać 45 to swear, to vow <przysiąc =przysiąc
delikatny 3 delicate, gentle
osobny 0 separate
świątynia 148 temple, shrine <święty
lewica 29 the left (in politics) <lewy
gala 2 gala, awards ceremony
nudny 3 boring, dull <nuda
masło 257 butter
mit 9 myth
samorząd 24 local government, self-government <rząd
logika 19 logic
miecz 48 sword
rolniczy 28 agricultural, farming <rolnik
szkodliwy 31 harmful <szkodzić
medialny 0 media, media-friendly <media
wzywać 5 to call, to summon; to urge <wezwać =wezwać
komunikat 9 announcement, message <komunikować
kalendarz 48 calendar, diary
maksymalny 0 maximum, maximal <maksimum
zerwać 91 to tear off; to pick; to break up (with: z) <rwać =zrywać
tylny 0 back, rear <tył
wyobraźnia 30 imagination <wyobrazić
rasizm 4 racism <rasa
wstydzić 279 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić
rakieta 18 rocket, missile; (tennis) racket
Aleksander 179 a man’s name
rock 109 rock (music)
interwencja 2 intervention <interweniować
rozrywka 6 entertainment, fun, pastime <rozrywać
niebezpieczeństwo 15 danger <niebezpieczny
sos 4 sauce, gravy, dressing
redakcja 2 editorial office, editors; editing <redagować
zatoka 19 bay, gulf; sinus
ukraść 297 to steal <kraść =kraść
sława 7 fame; celebrity
imperium 52 empire
Donald 129 a man’s name
tajemniczy 28 mysterious <tajemnica
ginąć 376 to perish, to be killed; to get lost =zginąć
radziecki 12 Soviet <rada
agresja 2 aggression
kolacja 2 supper, evening meal
pomorski 12 Pomeranian, of Pomerania <Pomorze
Toruń 86 Toruń (a city)
obchód 51 round (of a ward); (plural) celebrations <obchodzić
doradca 37 adviser, consultant <doradzić
oparcie 20 back (of a chair); support <oprzeć
zdziwić 41 to surprise; (się) to be surprised <dziwić =dziwić
Aleksandra 267 a first name
cywilizacja 2 civilisation
transmisja 2 broadcast, transmission <transmitować
zaprojektować 8 to design, to plan <projektować =projektować
zaoferować 8 to offer <oferować =oferować
ustanowić 138 to establish; to set (a record) <stanowić =ustanawiać
kumpel 407 mate, pal
reprezentant 40 representative; (national) team player <reprezentować
sławny 3 famous <sława
alternatywa 7 alternative
współczuć 164 to feel sorry for, to sympathise with <czuć
zabawka 6 toy <zabawa
gitara 21 guitar
wstępny 0 preliminary, initial, introductory <wstęp
gospodarz 34 farmer; host, landlord
minimum 52 minimum, at least
strzała 117 arrow
personel 44 staff, personnel
ponowny 0 renewed, repeated <ponowić
żądanie 1 demand <żądać
mijać 5 to pass, go by <minąć =minąć
szafa 7 wardrobe, cupboard
arena 7 arena; (international) stage, scene
standardowy 0 standard, usual <standard
kurczak 109 chicken <kurczę
pański 12 your (polite, to a man); lordly <pan
Łukasz 58 a first name
osiągać 5 to achieve, to reach, to attain <osiągnąć =osiągnąć
instrument 9 instrument
sprawozdanie 1 report, account <sprawa
oddalić 38 to dismiss (a claim); (się) to move away <daleki =oddalać
podejrzewać 5 to suspect
dostawca 37 supplier, provider; delivery man <dostawa
Marta 18 a first name
ego 55 ego
kolejność 11 order, sequence <kolejny
przesłuchanie 1 interrogation, hearing; audition <przesłuchać
zaskakiwać 80 to surprise, to take by surprise <zaskoczyć =zaskoczyć
opuszczać 5 to leave, to abandon; to lower; to skip <opuścić =opuścić
era 21 era, age
uszkodzenie 1 damage <uszkodzić
kryterium 52 criterion
wezwanie 1 call, summons <wezwać
smakować 32 to taste, to taste good <smak =posmakować
dusić 194 to strangle; to stew; (się) to choke =udusić
Maciej 58 a first name
architektura 21 architecture <architekt
bój 90 battle, combat
papieros 82 cigarette <papier
zatwierdzić 43 to approve, to confirm <twierdzić =zatwierdzać
sprzeciw 4 objection, opposition <sprzeciwić
wesele 56 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 358 devil
zbiorowy 0 collective, group <zbiór
porównywać 46 to compare <porównać =porównać
Irlandia 2 Ireland
tabletka 6 tablet, pill
zbliżyć 16 to bring closer; (się) to approach <bliski =zbliżać
sowiecki 12 Soviet (often disapproving)
motywacja 2 motivation <motywować
chmura 21 cloud
gwarantować 10 to guarantee =zagwarantować
skandal 44 scandal, outrage
zamknięcie 20 closing, closure <zamknąć
popatrzyć 95 to look (at: na), to have a look <patrzyć =patrzyć
archiwum 52 archive, archives
dominować 32 to dominate, to prevail =zdominować
laptop 126 laptop
rzadki 115 rare; thin, runny, sparse
pensja 2 salary, pay
kraść 403 to steal =ukraść
zaleta 18 advantage, virtue, good point
prawdopodobny 3 probable, likely <prawda
historyk 17 historian <historia
gardło 108 throat
pierścień 86 ring
prysznic 478 shower (in a bathroom)
poezja 2 poetry
starożytny 3 ancient <stary
niepokoić 426 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić
Ada 26 a woman’s name
lustro 127 mirror
strzelić 38 to shoot, to fire; to score (a goal) <strzała =strzelać
inteligencja 2 intelligence; intelligentsia
awans 160 promotion, advancement
prawicowy 0 right-wing <prawica
krytyczny 3 critical <krytyka
lewicowy 0 left-wing <lewica
bieda 26 poverty; trouble
fantastyczny 3 fantastic, wonderful; imaginary
smutek 23 sadness, sorrow
pogrzebać 176 to bury; to poke about, to rummage <grzebać =grzebać
niewolnik 17 slave <niewola
Tadeusz 58 a man’s name
trójka 6 three, number three; group of three <trzy
mobilny 3 mobile
biologia 2 biology
konserwatywny 0 conservative
zaginąć 224 to go missing, to get lost <ginąć =ginąć
absolwent 40 graduate, former student
wystarczający 28 sufficient <wystarczyć
łaska 19 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sondaż 76 opinion poll, survey <sondować
przyłączyć 16 to attach, to connect; (się) to join in <łączyć =przyłączać
złość 11 anger, spite <zły
zanieczyścić 61 to pollute, to contaminate <nieczysty =zanieczyszczać
znikać 13 to disappear, to vanish <zniknąć =zniknąć
anime 55 anime (Japanese animation)
sojusz 507 alliance
przewidzieć 480 to predict, to foresee; to provide for <widzieć =przewidywać
karać 393 to punish <kara =ukarać
kościelny 0 church, ecclesiastical <kościół
pożyczka 6 loan <pożyczyć
puszcza 29 primeval forest, wilderness
warzywo 15 vegetable
nowość 11 novelty, new product <nowy
negocjacje 198 negotiations, talks <negocjować
indyjski 12 Indian (of India) <Indie
wdzięczny 3 grateful; graceful <wdzięk
pierwotny 3 original, primary; primeval <pierwszy
koszula 2 shirt
olbrzymi 79 huge, gigantic <olbrzym
kolumna 7 column; loudspeaker
szkodzić 151 to harm, to be bad for <szkoda =zaszkodzić
radny 493 councillor <rada
pogadać 83 to have a chat <gadać =gadać
ostrzec 192 to warn (of: przed) <strzec =ostrzegać
szczegółowy 31 detailed <szczegół
gang 14 gang
zagadnienie 1 issue, question, problem
słuszny 3 right, fair, justified
transakcja 2 transaction, deal
informatyka 19 computer science, IT
Portugalia 2 Portugal
wyraźny 3 clear, distinct <wyrazić
zaliczyć 16 to pass (a course); to count (among: do) <liczyć =zaliczać
świąteczny 0 Christmas, holiday, festive <święto
skontaktować 64 to put in touch; (się) to get in touch <kontaktować =kontaktować
zabronić 87 to forbid, to ban <bronić =zabraniać
areszt 9 custody, arrest; detention centre
potwierdzenie 1 confirmation <potwierdzić
otaczać 5 to surround <otoczyć =otoczyć
czołg 14 tank (military) <czołgać
odszkodowanie 1 compensation, damages <szkoda
młodzieżowy 0 youth, for young people <młodzież
posługiwać 215 (się) to use, to make use of <posłużyć =posłużyć
lądować 32 to land <ląd =wylądować
rudy 263 ginger, red-haired, reddish-brown
atrakcyjny 3 attractive <atrakcja
skarga 49 complaint
dziesiątka 6 ten, number ten; (plural) dozens <dziesięć
słownik 22 dictionary <słowo
przechowywać 46 to store, to keep <przechować =przechować
ruski 12 Russian (informal, often rude); Ruthenian <Ruś
kostka 6 cube; ankle; dice <kość
sfera 21 sphere, area
tragiczny 3 tragic <tragedia
pieśń 452 song (solemn or traditional), hymn
grosz 48 grosz (a hundredth of a zloty)
opracowanie 1 study, paper; working out <opracować
Edward 129 a man’s name
ścigać 5 to chase, to pursue; (się) to race
sprawować 10 to hold (power, office); (się) to behave
dysk 14 disk, hard drive; discus
kompetencja 2 competence, skill; powers (in the plural)
Smoleńsk 22 Smolensk (a city in Russia)
głosić 194 to proclaim, to preach <głos
Stefan 42 a man’s name
władca 37 ruler, sovereign <władać
zlecenie 1 commission, order (for work) <zlecić
zgłoszenie 1 application, report <zgłosić
alternatywny 0 alternative <alternatywa
integracja 2 integration <integrować
Ukrainiec 306 Ukrainian (a man) <Ukraina
kolonia 2 colony; summer camp (in the plural)
żartować 103 to joke, to be kidding <żart =zażartować
komórkowy 0 mobile (of a phone); cellular, cell- <komórka
zwalczać 5 to fight, to combat <zwalczyć =zwalczyć
strażnik 17 guard, warden <straż
Kinga 49 a woman’s name
męczyć 71 to tire, torment; (się) to get tired <męka =zmęczyć
uprawnienie 1 entitlement, right <uprawnić
pakiet 9 package, packet, bundle
szósty 62 sixth <sześć
pocisk 14 missile, shell, bullet <ciskać
orientacja 2 orientation; sense of direction <orientować
centrala 2 headquarters, head office; switchboard
łańcuch 185 chain
presja 2 pressure
Argentyna 7 Argentina
turystyka 19 tourism <turysta
technologiczny 0 technological <technologia
plemię 286 tribe
Rafał 147 a man’s name
brzydki 115 ugly; nasty, bad
Iran 4 Iran
sprzątać 5 to clean, to tidy up, to clear away =posprzątać
orzec 440 to rule, to pronounce (in court) <rzec =orzekać
legia 2 legion (as in the French Foreign Legion)
uczciwy 31 honest, fair <uczcić
umożliwić 41 to enable, to make possible <możliwy =umożliwiać
konwencja 2 convention
głodny 3 hungry <głód
bal 105 ball (a formal dance)
aktorka 6 actress <aktor
policyjny 0 police (car, officer) <policja
zepsuć 120 to break, to spoil, to ruin <psuć =psuć
kraina 7 land, region <kraj
zasilać 5 to power, to supply, to feed <zasilić =zasilić
wykluczyć 16 to exclude, to rule out <klucz =wykluczać
podsumowanie 1 summary <podsumować
odmienny 0 different, dissimilar <odmienić
wirtualny 0 virtual
odpowiednik 22 equivalent, counterpart <odpowiedni
leśny 0 forest, woodland <las
dyskryminacja 2 discrimination <dyskryminować
zatrudniać 5 to employ, to hire, to take on <zatrudnić =zatrudnić
dyskutować 10 to discuss, to debate =przedyskutować
powietrzny 0 air, aerial <powietrze
próg 218 threshold, doorstep
Węgier 620 Hungarian (a man)
prześladować 10 to persecute, to harass, to haunt
sportowiec 119 sportsman, athlete <sportowy
legalny 3 legal, lawful
cytować 10 to quote, to cite =zacytować
totalny 0 total, complete
liberalny 3 liberal <liberał
ambasador 327 ambassador
Irak 14 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 48 corridor, hallway
skała 117 rock, crag
grzyb 253 mushroom, fungus
wyrażenie 1 expression <wyrazić
brudny 3 dirty <brud
odczuwać 5 to feel, to sense <odczuć =odczuć
cola 2 cola
przywilej 59 privilege
zatytułować 114 to title, to give a title to <tytułować =tytułować
pop 4 pop (music)
górski 12 mountain-, of the mountains <góra
portret 9 portrait
junior 33 junior (in sport or a firm)
popełniać 5 to commit (a crime), to make (a mistake) <popełnić =popełnić
kontynent 9 continent
Mariusz 58 a man’s name
przyzwyczaić 293 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać
psycholog 487 psychologist <psychologia
instalacja 2 installation; wiring, pipework <instalować
składnik 22 ingredient, component <skład
cenić 343 to value, to think highly of <cena
szerokość 11 width, breadth; latitude <szeroki
górnik 17 miner <góra
zbadać 27 to examine, to investigate, to test <badać =badać
agresywny 3 aggressive <agresja
opłacać 5 to pay, to pay for; (się) to be worth it <opłacić =opłacić
Agnieszka 6 a first name
regularny 3 regular <reguła
paznokieć 448 nail (on a finger or toe)
międzyczas 4 (w międzyczasie) in the meantime <czas
priorytet 9 priority
śliczny 3 lovely, pretty
kuzyn 68 cousin
wykonawca 37 performer; contractor <wykonać
Antoni 330 a man’s name
zaliczać 5 to count (among: do); to pass, to complete <zaliczyć =zaliczyć
obsługiwać 80 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć
worek 36 sack, bag <wór
naruszenie 1 violation <naruszyć
laboratorium 52 laboratory, lab
dotacja 2 subsidy, grant <dotować
rocznik 22 year group, vintage; yearbook <roczny
waluta 18 currency
domena 7 domain, field; (internet) domain
gest 88 gesture
gust 384 taste (what one likes)
ropa 7 crude oil, petroleum; pus
wózek 36 pram, pushchair; trolley; wheelchair <wóz
szaleństwo 15 madness, craze <szalony
tegoroczny 0 this year’s <rok
kontrowersyjny 0 controversial <kontrowersja
podziwiać 5 to admire <dziwić
komunista 54 communist <komunizm
chętny 3 willing, eager, keen <chęć
wybudować 8 to build, to construct <budować =budować
ocalić 38 to save, rescue <cały =ocalać
przepływ 4 flow <przepływać
zagłosować 64 to vote <głosować =głosować
staw 4 pond; joint (in the body)
obwód 51 circumference; circuit; district <obwodzić
potwór 468 monster
kształcić 149 to educate, train <kształt =wykształcić
współpracownik 17 co-worker, associate, collaborator <pracownik
Beata 18 a woman’s name
wypuścić 61 to let out, to release; to drop <puścić =wypuszczać
biologiczny 0 biological <biologia
przejęcie 20 takeover; excitement <przejąć
przedni 181 front, at the front <przód
zdrada 26 betrayal, treason; infidelity <zdradzić
łódzki 12 of Łódź <Łódź
aresztowanie 1 arrest <aresztować
wisieć 551 to hang
biznesowy 0 business (as in business plan) <biznes
wzgórze 56 hill <góra
Litwa 7 Lithuania
odczuć 120 to feel, to sense <czuć =odczuwać
nerw 4 nerve
kult 9 cult, worship
van 82 van, people carrier
końcówka 6 ending, final part; tip <końcowy
sprawiedliwy 31 just, fair
ukarać 540 to punish <karać =karać
ankieta 18 survey, questionnaire
statystyczny 0 statistical; average <statystyka
flota 18 fleet
docierać 13 to reach, to get (to: do) <dotrzeć =dotrzeć
stulecie 56 century; centenary <sto
Rzeszów 169 Rzeszów (a city in Poland)
marynarka 6 jacket (of a suit); navy <marynarz
pieszy 101 walking, on foot; pedestrian
intencja 2 intention
bieżący 28 current; running (water)
wygodny 3 comfortable, convenient <wygoda
sok 14 juice; sap
wczorajszy 101 yesterday’s <wczoraj
zanieczyszczenie 1 pollution <zanieczyścić
Katarzyna 7 a first name
mięsień 276 muscle <mięso
pilnować 10 to guard, to watch over, to look after <pilny =przypilnować
gromadzić 97 to gather, to collect <gromada =zgromadzić
odwołanie 1 appeal; cancellation <odwołać
emigracja 2 emigration, exile <emigrować
rolny 0 agricultural, farm <rola
Opole 228 Opole (a city)
czekolada 26 chocolate
naczynie 1 dish, vessel, container
wyprodukować 8 to produce, to manufacture <produkować =produkować
dopuścić 61 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać
ustalenie 1 finding, arrangement <ustalić
makijaż 76 make-up
filtr 373 filter
skrajny 3 extreme; outermost <skraj
szykować 10 to prepare, to get ready =przyszykować
zapalenie 1 inflammation <zapalić
bankowy 0 bank (as in bank account), banking <bank
Szwajcaria 2 Switzerland
spektakl 44 performance, show, play
nagły 111 sudden, urgent
zamieszać 27 to stir, to mix; to involve (in: w) <mieszać =mieszać
trawa 7 grass
tendencja 2 tendency, trend
wybuchnąć 556 to explode, to erupt, to break out <buchnąć =wybuchać
dziewczę 196 girl (literary); (plural) girls
randka 6 date (a romantic meeting)
zazdrościć 574 to envy, to be jealous of <zazdrość =pozazdrościć
przekonywać 479 to persuade, to try to convince <przekonać =przekonać
wartościowy 31 valuable <wartość
Zbigniew 42 a man’s name
świadectwo 15 certificate, school report; testimony <świadek
meksykański 12 Mexican <Meksyk
figura 21 figure, shape; statue; chess piece
Bruksela 2 Brussels
antena 7 aerial, antenna; (na antenie) on air
toaleta 18 toilet
mokry 173 wet
pozostawiać 5 to leave, to leave behind <pozostawić =pozostawić
nagi 193 naked, bare
obywatelstwo 15 citizenship <obywatel
surowy 31 raw; strict, severe, harsh
gubernator 33 governor
praktyczny 3 practical <praktyka
inwestor 33 investor <inwestować
rezygnacja 2 resignation, giving up <rezygnować
krawędź 204 edge, brink
prawica 29 the right (in politics) <prawy
kancelaria 2 law firm, office; chancellery
ścisły 242 strict, exact; close, tight <ścisnąć
intensywny 3 intensive, intense
Norwegia 2 Norway
konsument 40 consumer <konsumować
pita 18 pitta bread
gwarancja 2 guarantee, warranty <gwarantować
równać 45 to level, to equate; (się) to equal <równy =zrównać
deska 6 board, plank
izraelski 12 Israeli <Izrael
staranie 1 effort <starać
zniesienie 1 abolition (nie do zniesienia: unbearable) <znieść
ambasada 26 embassy
puszczać 5 to let go, to release; to play (music) <puścić =puścić
Ryszard 129 a man’s name
tok 14 course, progress; (w toku) under way
kamienica 29 town house, old block of flats <kamień
generacja 2 generation
polka 6 polka (the dance)
tabela 2 table (of data), chart
wypłata 18 payment, pay; withdrawal <wypłacić
powiązanie 1 link, connection <powiązać
prywatność 11 privacy <prywatny
duchowy 0 spiritual <duch
klinika 19 clinic, teaching hospital
Olsztyn 69 Olsztyn (a city in north-east Poland)
ulegać 13 to give in, to yield; to undergo <ulec =ulec
Kazimierz 262 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 44 appeal; assembly, roll call
piłkarski 12 football (match, club) <piłkarz
tron 4 throne
pojemność 11 capacity, volume <pojemny
telefoniczny 0 telephone-, by phone <telefon
traktowanie 1 treatment <traktować
miano 15 name, title (formal)
opóźnić 39 to delay, to hold up <późny =opóźniać
zupa 7 soup
burzyć 71 to demolish; to stir up <burza =zburzyć
zamieszkiwać 80 to inhabit, to live in <zamieszkać =zamieszkać
krowa 70 cow
olać 283 to ignore, to not bother with (slang) <lać =olewać
transfer 25 transfer
zezwolić 291 to permit, to allow =zezwalać
kilkaset 397 several hundred <kilka
czuły 99 tender; sensitive <czuć
Sara 21 a woman’s name
cenzura 21 censorship
radykalny 3 radical, drastic
lekarski 12 medical, doctor’s <lekarz
zasługa 49 merit, credit, service <zasłużyć
czołowy 0 leading, foremost; head-on <czoło
tygodnik 22 weekly (magazine) <tydzień
zabytek 23 historic building, monument, relic
kanapka 6 sandwich
organizacyjny 0 organisational <organizacja
promieniować 32 to radiate <promień
lubelski 12 Lublin, of Lublin <Lublin
Jakub 42 a first name
instrukcja 2 instructions, manual <instruować
niepotrzebny 3 unnecessary, not needed <potrzebny
dyscyplina 7 discipline; branch (of sport, science)
przeniesienie 1 transfer <przenieść
zamieścić 61 to publish, to post, to place <mieścić =zamieszczać
zapobiegać 13 to prevent <zapobiec =zapobiec
suka 19 female dog; bitch (an insult)
chaos 4 chaos
piwnica 29 cellar, basement <piwo
zróżnicować 8 to differentiate, to diversify <różnicować =różnicować
dystrybucja 2 distribution <dystrybuować
niedawny 3 recent <dawny
obrzydliwy 31 disgusting, revolting <obrzydzić
honorowy 0 honorary; honourable <honor
ciekawostka 6 interesting fact, curiosity <ciekawy
wytwarzać 5 to produce, to make, to generate <wytworzyć =wytworzyć
osa 7 wasp
smoleński 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 2 Romania
rzesza 29 crowd, throng, masses; (Rzesza) Reich
Joanna 7 a first name
marketing 14 marketing
zwłoka 19 delay <zwlekać
społecznościowy 0 community; social (media, networks) <społeczność
romantyczny 3 romantic
komenda 26 command; police headquarters
Kijów 169 Kyiv
troska 19 care, concern, worry
samorządowy 0 local-government, municipal <samorząd
okupacja 2 occupation (by an army) <okupować
zasadniczy 28 fundamental, basic, essential <zasada
powołanie 1 vocation, calling; call-up <powołać
oburzyć 16 to outrage; (się) to be outraged <burzyć =oburzać
miękki 115 soft
Słowacja 2 Slovakia
śmierdzieć 591 to stink, to smell bad
skuteczność 11 effectiveness <skuteczny
szyba 7 window pane, sheet of glass
Małgorzata 18 a first name
nieliczny 3 few, not many <liczny
porządny 3 decent, respectable; tidy; proper <porządek
geniusz 34 genius
płuco 197 lung
podwyżka 6 rise (in pay, in prices) <podwyższyć
powiadomić 41 to notify, to inform <wiadomy =powiadamiać
odsetek 36 percentage, proportion <sto
płatny 0 paid, payable, not free <płacić
badacz 34 researcher, scholar <badać
hit 9 hit, big success
katedra 21 cathedral; university department
czynny 3 active; open (of a shop) <czyn
obalić 38 to overthrow, topple; to refute <walić =obalać
polowanie 1 hunt, hunting <polować
tarcza 29 shield; target; dial, disc
Roman 42 a man’s name
wyzwolić 558 to liberate, to free, to release =wyzwalać
czapka 6 cap, hat
koszmar 25 nightmare
etniczny 0 ethnic
turecki 12 Turkish <Turek
portfel 105 wallet; portfolio
pistolet 9 pistol, gun
zawieszenie 1 suspension <zawiesić
płaski 12 flat
marny 3 poor, meagre, miserable
kardynał 147 cardinal
notatka 6 note, memo <notować
ostrzeżenie 1 warning <ostrzec
kształtować 10 to shape, form <kształt =ukształtować
formuła 117 formula, set form of words
logiczny 3 logical <logika
Austria 2 Austria
identyczny 0 identical
znakomity 112 excellent, superb, outstanding
wywodzić 97 to derive; (się) to come (from: z) <wodzić =wywieść
goły 72 naked, bare
rozszerzenie 1 extension, widening <rozszerzyć
Belgia 2 Belgium
świadczenie 1 benefit (payment), service <świadczyć
kontynuacja 2 continuation; sequel <kontynuować
bohaterka 6 heroine; main character (a woman) <bohater
senior 33 senior citizen; senior, elder
emocjonalny 0 emotional <emocja
przetłumaczyć 16 to translate <tłumaczyć =tłumaczyć
promieniowanie 1 radiation <promieniować
Serbia 2 Serbia
zmierzyć 16 to measure; (się) to face, to take on <mierzyć =mierzyć
unijny 0 EU-, of the European Union <unia
Arab 42 an Arab
Barcelona 7 Barcelona
psychologiczny 0 psychological <psychologia
paszport 9 passport
protokół 167 minutes, official report; protocol
uwięzić 543 to imprison; to trap <więzić =więzić
golić 250 to shave <goły =ogolić
akcent 9 accent; stress, emphasis
czerpać 162 to draw, to get, to derive (from: z) =zaczerpnąć
Chicago 55 Chicago
okręgowy 0 district, regional <okręg
ujęcie 20 shot, take; approach; capture <ująć
klimatyczny 0 climate-, climatic; atmospheric <klimat
specyficzny 0 peculiar, distinctive, specific
krzyk 14 shout, scream, cry <krzyczeć
egzekucja 2 execution; enforcement (of a debt) <egzekwować
brazylijski 12 Brazilian <Brazylia
projektować 10 to design, to plan <projekt =zaprojektować
team 4 team
studencki 12 student-, students’ <student
pożegnać 27 to say goodbye to <żegnać =żegnać
pudełko 65 box, small box <pudło
torebka 6 handbag; small bag, packet <torba
wypełniać 5 to fill, to fill in; to fulfil <wypełnić =wypełnić
oryginał 35 original
półka 6 shelf
oszczędność 11 saving, thrift; (oszczędności) savings <oszczędny
Madryt 9 Madrid
zbiórka 6 collection, fundraiser; assembly <zbierać
zapytanie 1 query, inquiry <zapytać
ceremonia 2 ceremony
tag 14 tag (on a web page)
homoseksualny 0 homosexual, gay <seksualny
cierpliwość 11 patience <cierpliwy
pielęgniarka 6 nurse (a woman) <pielęgnować
manipulacja 2 manipulation <manipulować
mierzyć 71 to measure; to try on; to aim (at: do) <miara =zmierzyć
szkło 301 glass (the material)
opona 7 tyre
umieszczać 5 to place, to put <umieścić =umieścić
odczucie 20 feeling, sensation <odczuć
kosz 48 basket, bin; basketball (informal)
świecić 272 to shine, to glow =zaświecić
skromny 3 modest, humble
oczyścić 61 to clean, to purify; to clear (of blame) <czyścić =oczyszczać
zatrzymanie 1 arrest, detention; stopping <zatrzymać
islamski 12 Islamic <islam
fotograficzny 0 photographic <fotografia
postanowienie 1 decision, resolution <postanowić
dawka 6 dose <dawać
rzymski 12 Roman <Rzym
krążyć 66 to circle, circulate, go round <krąg
dochodzenie 1 investigation <dochodzić
smaczny 3 tasty, delicious <smak
uniwersalny 3 universal; all-purpose
Gabriela 2 a woman’s name <Gabriel
roboczy 28 working, work; draft <robota
skrzyżować 8 to cross <krzyż =krzyżować
zareagować 64 to react, to respond <reagować =reagować
inspirować 10 to inspire =zainspirować
ewolucja 2 evolution
alarm 4 alarm, alert
Dawid 129 a man’s name
nadzwyczajny 0 extraordinary, exceptional <zwyczajny
przodek 60 ancestor, forefather <przód
kurtka 6 jacket
parking 14 car park
powiatowy 0 county, district <powiat
Maryja 418 the Virgin Mary
mieszkalny 0 residential, for living in <mieszkać
bezrobocie 56 unemployment <robota
graniczny 0 border-, frontier- <granica
ryj 498 snout (of a pig); mug, face (rude) <ryć
bolesny 107 painful, sore <ból
tunel 44 tunnel
zarobek 23 earnings, pay <zarobić
Gabriel 58 Gabriel
witryna 7 website; shop window, display case
potęga 49 power, might
pogodzić 458 to reconcile; (się) to make up, to accept <godzić =godzić
porada 26 advice, consultation <poradzić
narazić 89 to expose (to: na), put at risk <razić =narażać
narodowość 11 nationality, ethnicity <narodowy
pragnienie 1 desire, wish; thirst <pragnąć
rozsądny 3 sensible, reasonable <rozsądek
serbski 12 Serbian <Serbia
duchowny 0 clergyman; clerical, of the clergy <duch
atomowy 0 atomic, nuclear <atom
opiekun 42 guardian, carer, supervisor <opieka
Kamila 392 a woman’s name <Kamil
kłócić 272 (się) to quarrel, argue =pokłócić
meta 18 finishing line, finish
zadbać 27 to take care (of: o), to see to <dbać =dbać
tlen 4 oxygen
statystyk 17 statistician <statystyka
socjalistyczny 0 socialist <socjalista
przesłanie 1 message (of a book, a film) <przesłać
jama 7 pit, den, burrow; cavity
wąż 561 snake; hose
moneta 18 coin
grupowy 0 group-, collective <grupa
niedźwiedź 208 bear
spełnienie 1 fulfilment <spełnić
dorastać 13 to grow up; to measure up (to: do) <dorosnąć =dorosnąć
krajobraz 4 landscape, scenery <obraz
uderzać 5 to hit, to strike <uderzyć =uderzyć
niepokój 427 anxiety, concern; unrest <pokój
tatuaż 76 tattoo <tatuować
rywal 130 rival
jedność 11 unity, oneness <jeden
zaawansować 8 to advance, to take further <awansować
zmniejszać 5 to reduce, to decrease <zmniejszyć =zmniejszyć
sztab 4 headquarters, (general) staff; team
masakra 21 massacre; disaster (informal)
zależny 0 dependent (on: od) <zależeć
nurt 9 current, stream; trend
wylądować 64 to land; to end up (somewhere) <lądować =lądować
sprzyjać 13 to favour, to be good for
teatralny 0 theatre-, theatrical <teatr
rywalizacja 2 rivalry, competition <rywalizować
wąski 560 narrow, tight
Artur 104 a man’s name
blokada 26 blockade, block; lock <blokować
korek 36 cork, stopper; traffic jam
pomijać 5 to leave out, to omit, to pass over <pominąć =pominąć
charakteryzować 10 to characterise; (się) to be characterised by <charakter =scharakteryzować
hymn 4 anthem, hymn
homoseksualista 54 homosexual, gay man <homoseksualny
Karolina 7 a woman’s name <Karol
panel 44 panel; panel discussion; laminate floorboard
zaskoczenie 1 surprise <zaskoczyć
całować 10 to kiss =pocałować
uczestnictwo 15 participation <uczestnik
regulamin 4 rules, regulations
ogłaszać 5 to announce, to declare <ogłosić =ogłosić
słabość 11 weakness <słaby
etat 9 permanent post, full-time job
swoboda 85 freedom, ease
słowacki 12 Slovak <Słowak
intelektualny 0 intellectual <intelekt
metalowy 0 metal, made of metal <metal
gniew 4 anger, wrath
gniazdo 377 nest; electric socket
Kamil 58 Kamil
autorytet 9 authority; a respected figure, role model
zdrajca 37 traitor <zdradzić
trwanie 1 duration <trwać
Adrian 42 a man’s name
ówczesny 136 of that time, the then <czas
odbudowa 70 rebuilding, reconstruction <odbudować
pomylić 38 to mix up; (się) to make a mistake <mylić =mylić
ewentualny 0 possible, potential
słuchawka 6 (phone) receiver, earphone, headphone <słuchać
ukończenie 1 completion <ukończyć
szkolnictwo 15 education system, schools <szkolny
poniższy 101 the following, given below <poniżej
ławka 6 bench; (school) desk <ława
wrażliwy 31 sensitive (to: na)
sprzeciwić 121 (się) to oppose, to object to <przeciw =sprzeciwiać
chrześcijaństwo 15 Christianity <chrześcijanin
skrzynka 6 box, crate; letterbox, inbox <skrzynia
porno 159 porn, pornographic
oboje 226 both (a man and a woman)
minus 232 minus; drawback
zobowiązanie 1 commitment, obligation <zobowiązać
dostosować 8 to adapt, to adjust (to: do) <stosować =dostosowywać
trząść 531 to shake; (się) to shiver, to tremble =zatrząść
pułkownik 17 colonel <pułk
szczebel 201 rung (of a ladder); level, rank
miłośnik 17 enthusiast, fan, lover (of something) <miłość
pozdrowić 138 to greet, to send regards to <zdrowy =pozdrawiać
Natalia 2 a woman’s name
Kongo 50 Congo
pomyłka 6 mistake; wrong number <pomylić
pochwalić 38 to praise; (się) to boast, to show off <chwalić =chwalić
stypendium 52 scholarship, grant
tkwić 303 to be stuck, to stay; to lie (in: w)
błędny 3 wrong, mistaken <błąd
egzemplarz 48 copy (of a book), specimen
rura 21 pipe, tube
zechcieć 576 to want, to be willing, to care to <chcieć =chcieć
geografia 2 geography
skakać 505 to jump, to leap, to hop <skoczyć =skoczyć
monitorować 10 to monitor <monitor
kciuk 264 thumb
Laura 21 a woman’s name
graficzny 0 graphic, graphics- <grafika
przybycie 20 arrival <przybyć
pocztowy 0 postal, post (office, van) <poczta
konfederacja 2 confederation, confederacy
broda 85 beard; chin
muzułmański 12 Muslim <muzułmanin
Kielce 168 Kielce (a city)
fotel 374 armchair, seat
zakazić 89 to infect, to contaminate =zakażać
skrzyżowanie 1 crossroads, junction <skrzyżować
dywan 4 carpet, rug
mechanika 19 mechanics
strategiczny 0 strategic <strategia
ciężarówka 6 lorry, truck <ciężarowy
nieprawda 26 untruth, lie; (it is) not true <prawda
juan 82 yuan (the Chinese currency)
chować 5 to hide, to put away; to bury =schować
zaszkodzić 139 to harm, to damage, to be bad for <szkodzić =szkodzić
składka 6 contribution, premium, membership fee <składać
pyszny 3 delicious; proud, haughty <pycha
stado 220 herd, flock
narracja 2 narration, narrative
pachnieć 443 to smell (of something), to smell nice
śmiertelny 3 fatal, deadly, mortal <śmierć
opakować 8 to wrap up <pakować
partyjny 0 party, of a political party <partia
twierdzenie 1 claim; theorem <twierdzić
zrozumiały 99 understandable, clear <zrozumieć
faktyczny 0 actual, real <fakt
orzeczenie 1 ruling; (grammar) predicate <orzec
amunicja 2 ammunition
rozwojowy 0 developmental, development <rozwój
psi 79 dog’s, canine <pies
rozczarować 8 to disappoint; (się) to be disappointed <czarować =rozczarowywać
zadziałać 83 to work, to take effect; to act <działać =działać
groźba 382 threat <grozić
poświęcenie 1 sacrifice, dedication <poświęcić
czasowy 0 temporary; time (as in time zone) <czas
psychologia 2 psychology
farba 7 paint, dye
prawdopodobieństwo 15 probability, likelihood <prawdopodobny
lęk 14 fear, anxiety
zezwolenie 1 permit, licence <zezwolić
dostrzec 192 to notice, to spot =dostrzegać
siódmy 0 seventh <siedem
śledczy 28 investigative; investigating officer <śledzić
absolutny 0 absolute, complete
penis 82 penis
ulga 49 relief; discount, (tax) allowance
korupcja 2 corruption
cofnąć 116 to move or take back; (się) to step back =cofać
Kalifornia 2 California
ósmy 586 eighth <osiem
strzelec 513 marksman, shooter; goalscorer <strzelać
szczepionka 6 vaccine <szczepić
zestawienie 1 list, comparison <zestawić
terroryzm 4 terrorism <terror
sięgnąć 134 to reach (for: po; up to: do) =sięgać
mafia 2 mafia
kreatywny 3 creative <kreować
kształcenie 1 education, training <kształcić
opakowanie 1 packaging, packet, wrapping <opakować
ślepy 0 blind
Henryk 132 a man’s name
wściekły 111 furious, mad; rabid <wściec
okrągły 111 round <krąg
szyć 222 to sew =uszyć
żeński 12 female, women’s; feminine <żona
narodziny 100 birth <narodzić
programować 63 to program <program =zaprogramować
patriotyczny 0 patriotic <patriota
marnować 10 to waste <marny =zmarnować
ryż 59 rice
kola 2 cola
rozporządzenie 1 regulation, decree
seminarium 52 seminar; seminary (for priests)
Monika 19 a first name
podążać 13 to follow, to head (for), to proceed <podążyć =podążyć
eliminacja 2 elimination; qualifiers (in the plural) <eliminować
panika 19 panic
zlokalizować 8 to locate, to pinpoint <lokalizować =lokalizować
przedłużyć 16 to extend, to prolong, to lengthen <długi =przedłużać
gorączka 6 fever, temperature; frenzy <gorący
pustynia 148 desert <pusty
brutalny 3 brutal, violent
ładunek 23 load, cargo; (electric) charge <ładować
regulować 10 to regulate, to adjust; to settle (a bill) =uregulować
zmagać 13 (się) to struggle, to grapple (with: z)
groźny 3 dangerous, threatening <groza
dokumentacja 2 documentation, records <dokumentować
ubogi 535 poor
puszka 6 tin, can
wołać 5 to call, to shout =zawołać
solidny 3 solid, sturdy; reliable
karabin 4 rifle, gun
pobliski 12 nearby, neighbouring <bliski
mądrość 11 wisdom <mądry
funt 248 pound (money or weight)
modelka 6 model (a woman) <model
komedia 2 comedy
atrakcja 2 attraction
dokonanie 1 accomplishment <dokonać
ustalać 5 to set, to agree on; to establish <ustalić =ustalić
rowerowy 0 bicycle, cycling <rower
homoseksualizm 4 homosexuality <homoseksualny
Częstochowa 7 Częstochowa (a city in Poland)
asystent 40 assistant <asystować
poranek 463 morning <ranek
podejrzenie 1 suspicion <podejrzeć
pomocny 0 helpful <pomoc
sekret 9 secret
Tokio 55 Tokyo
pozór 67 (false) appearance; (na pozór) seemingly
częstotliwość 11 frequency <częsty
dyplom 4 diploma, degree certificate
dostrzegać 5 to notice, to see <dostrzec =dostrzec
kropka 6 dot, spot; full stop
rytm 4 rhythm
wojownik 17 warrior <wojować
nerwowy 0 nervous, tense <nerw
demonstracja 2 demonstration, protest <demonstrować
architekt 40 architect
uspokoić 153 to calm (down) <spokój =uspokajać
anonimowy 0 anonymous <anonim
koncern 4 large corporation, group
namiot 9 tent
wątroba 144 liver
horror 25 horror film, horror
traktat 9 treaty; treatise
Radom 213 Radom (a city in Poland)
pocałunek 23 kiss <pocałować
płatek 36 petal, flake; (płatki) cereal <płat
przeprosić 92 to apologise, to say sorry <prosić =przepraszać
powstaniec 470 insurgent, fighter in an uprising <powstanie
mord 24 murder
zapobiec 569 to prevent =zapobiegać
surowiec 163 raw material <surowy
fotka 6 photo, snap <fotografia
ostrzegać 5 to warn (of: przed) <ostrzec =ostrzec
niezgodny 3 inconsistent, at odds (with: z) <zgodny
gałąź 375 branch, bough
oddech 435 breath, breathing <oddychać
plecak 22 rucksack, backpack <plecy
komisarz 34 commissioner; police inspector
ciężar 25 weight, load, burden <ciężki
karmić 128 to feed; to breastfeed =nakarmić
porucznik 17 lieutenant
terytorialny 0 territorial <terytorium
docenić 87 to appreciate, to value <cenić =doceniać
niecały 99 less than, not quite (a whole) <cały
dwanaście 265 twelve
odezwać 436 (się) to speak up; to get in touch <zwać =odzywać
ominąć 110 to go round, to avoid; to miss, to skip <minąć =omijać
formalny 3 formal, official <forma
sponsor 33 sponsor
testament 9 will (the document), testament
australijski 12 Australian <Australia
błoto 125 mud
zaginiony 135 missing, lost <zaginąć
Waszyngton 4 Washington
małopolski 12 of Lesser Poland (the Kraków region) <Małopolska
powoływać 46 to appoint, to set up; (się) to refer (to: na) <powołać =powołać
schować 27 to hide, to put away <chować =chować
boczny 0 side (as in side street) <bok
ogarniać 13 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć
próbka 6 sample, specimen <próba
napastnik 17 attacker; striker, forward (in sport) <napaść
proboszcz 98 parish priest
natychmiastowy 0 immediate, instant <natychmiast
wzrastać 13 to grow, to increase, to rise <wzrosnąć =wzrosnąć
hodowla 2 breeding, rearing, growing <hodować
wyszukiwać 80 to search for, to look up <wyszukać =wyszukać
Indiana 7 Indiana (a US state)
inwestować 10 to invest =zainwestować
sprzeczny 3 contradictory, contrary (to: z) <sprzeczać
przekształcić 57 to transform, to convert, to turn (into: w) <kształt =przekształcać
napęd 24 drive, propulsion <napędzać
mroczny 3 dark, gloomy <mrok
starczyć 95 to be enough, to last =starczać
dziennikarstwo 15 journalism <dziennikarz
obliczyć 16 to calculate, work out <liczyć =obliczać
cienki 349 thin, fine; weak
charytatywny 0 charity, charitable
mebel 201 piece of furniture
mechaniczny 0 mechanical <mechanika
małpa 7 monkey, ape; at sign (@)
pomarańczowy 0 orange (colour, juice) <pomarańcza
zasnąć 571 to fall asleep =zasypiać
irytować 131 to irritate; (się) to get annoyed =zirytować
Hanna 7 a first name
automatyczny 0 automatic <automat
wieloletni 79 long-standing, of many years <wiele
spożywczy 28 food, grocery <spożywać
podłoże 457 ground, base; substrate; underlying cause
ogólnopolski 12 nationwide, all-Poland <polski
ciekawość 11 curiosity <ciekawy
zagadka 6 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszukiwać 80 to cheat, to deceive, to trick <oszukać =oszukać
komora 202 chamber
przybywać 13 to arrive, to come; to increase <przybyć =przybyć
odległy 111 distant, remote
uraz 4 injury, trauma <urazić
sankcja 2 sanction, penalty
upewnić 282 to assure; (się) to make sure <pewny =upewniać
trud 24 effort, toil, hardship
monitor 73 monitor, screen
bariera 21 barrier
łączny 0 total, combined, joint <łączyć
Barbara 21 a first name
karma 7 animal feed, pet food; karma <karmić
wariant 9 variant, option
incydent 9 incident
oszukać 27 to cheat, to deceive, to trick =oszukiwać
olbrzym 68 giant
podsumowywać 454 to sum up, to summarise <podsumować =podsumować
różnorodny 3 diverse, varied <różny
filozof 42 philosopher <filozofia
plastyczny 3 of visual art; malleable; plastic (surgery) <plastyka
wzmocnienie 1 reinforcement <wzmocnić
średnica 29 diameter <średni
odróżnić 282 to distinguish, to tell apart <różnić =odróżniać
wrocławski 12 of Wrocław <Wrocław
kat 395 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
zabraniać 13 to forbid, to ban <zabronić =zabronić
Kolumbia 2 Colombia
inspektor 33 inspector
modernizacja 2 modernisation <modernizować
obciążyć 16 to load, burden; to charge <ciążyć =obciążać
pozew 471 lawsuit, writ <pozwać
dym 4 smoke
ciastko 65 (small) cake, pastry, biscuit <ciasto
lampa 7 lamp, light
reżim 4 regime
wahać 13 (się) to hesitate; to vary, to fluctuate =zawahać
ochronny 0 protective <ochrona
nasienie 423 seed; semen
zdradzić 43 to betray; to cheat on; to reveal =zdradzać
zastrzelić 38 to shoot dead <strzelić
schemat 9 diagram, outline, pattern
beznadziejny 0 hopeless, awful <nadzieja
kwatera 21 lodgings, quarters
otwór 67 opening, hole <otworzyć
terrorystyczny 0 terrorist-, of terrorism <terrorysta
rycerz 34 knight
ryzykować 103 to risk, to take a risk <ryzyko =zaryzykować
mechanik 17 mechanic <mechanika
pieprz 76 pepper (the spice)
kamienny 0 stone-, stony <kamień
pomiar 25 measurement <mierzyć
półtora 489 one and a half <pół
demon 82 demon
przemówienie 1 speech <przemówić
Magdalena 7 a woman’s name
miss 247 beauty queen, Miss (as in Miss World)
klęska 19 defeat, disaster
klasyka 19 the classics
bojowy 0 combat, battle; ready to fight <bój
wół 654 ox
poranny 0 morning (coffee, train) <poranek
obronny 3 defensive, defence <obrona
geograficzny 0 geographical <geografia
ruina 7 ruin
sąsiedni 79 neighbouring, next, adjacent <sąsiad
Sebastian 42 a man’s name
przynależność 11 belonging, membership, affiliation <przynależny
weryfikacja 2 verification, check <weryfikować
nastroić 153 to tune; to put in a mood =nastrajać
różnorodność 11 diversity, variety <różnorodny
Chińczyk 17 a Chinese man, a Chinese person <Chiny
komunikacyjny 0 transport-, traffic-; communication- <komunikacja
pseudonim 4 pseudonym, pen name, alias
przystojny 3 handsome, good-looking
właściwość 11 property, characteristic, feature <właściwy
uzupełnić 39 to complete, to supplement, to top up <zupełny =uzupełniać
kryminalny 0 criminal; crime (novel, film)
duński 12 Danish <Dania
wyeliminować 8 to eliminate, to get rid of <eliminować =eliminować
formacja 2 formation; unit, group <formować
niewłaściwy 31 wrong, inappropriate <właściwy
moralność 11 morality, morals <moralny
czeski 12 Czech <Czechy
akceptacja 2 acceptance, approval <akceptować
poruszyć 16 to move; to raise (a subject) <ruszyć =poruszać
korzystny 3 favourable, advantageous <korzyść
reklamowy 0 advertising, promotional <reklama
hałas 4 noise, din
programista 54 computer programmer, software developer <program
siłownia 30 gym, weights room <siła
kompozycja 2 composition <komponować
katalog 14 catalogue; folder (on a computer)
dokumentalny 0 documentary (as in film) <dokument
bunt 9 rebellion, revolt, mutiny
ideał 35 ideal, perfect example
miód 51 honey; mead
klasyk 17 classic author; a classic (film, book)
pasmo 445 band, strand; (mountain) range; series
uzasadnienie 1 justification, grounds <uzasadnić
zwiedzać 5 to visit, to tour, to see the sights <zwiedzić =zwiedzić
resztka 6 leftover, remnant, scrap <reszta
afrykański 12 African <Afryka
niechęć 11 reluctance, dislike, aversion <chęć
przeprosiny 100 apology, apologies <przeprosić
Krystyna 7 a woman’s name
świecki 12 secular, lay <świat
Sofia 2 Sofia (the capital of Bulgaria)
promień 86 ray, beam; radius
klawiatura 21 keyboard <klawisz
przerazić 89 to terrify, to horrify =przerażać
ranga 49 rank, status, importance
aleja 158 avenue, tree-lined path
tamtejszy 101 local, of that place <tam
klasyfikacja 2 classification; ranking (in sport) <klasyfikować
artystka 6 artist, performer (a woman) <artysta
Władysław 42 a man’s name
identyfikacja 2 identification <identyfikować
szaleć 260 to go wild, to rage; to be mad (about: za) <szał =oszaleć
ikona 7 icon
uzupełniać 5 to complete, to supplement, to top up <uzupełnić =uzupełnić
podstawówka 6 primary school <podstawowy
trzydzieści 312 thirty
opóźnienie 1 delay <opóźnić
wyznawca 37 believer, follower <wyznawać
szwedzki 12 Swedish <Szwed
dramatyczny 3 dramatic <dramat
staż 76 internship, placement; length of service
prawosławny 0 Orthodox (Christian) <prawosławie
spisek 23 conspiracy, plot
przetarg 14 tender (call for bids), auction <targ
utrudniać 5 to make difficult, to hinder <utrudnić =utrudnić
kapłan 68 priest
Afganistan 4 Afghanistan
okrutny 3 cruel
potomek 60 descendant
guma 7 rubber; chewing gum
zużyć 120 to use up, to consume; to wear out <użyć =zużywać
dopasować 8 to fit, to match, to adjust <pasować =dopasowywać
tolerować 10 to tolerate, to put up with
ratunkowy 0 rescue, emergency <ratunek
rzeźba 7 sculpture, carving
awaria 2 breakdown, failure, outage
wiarygodny 3 credible, reliable <wiara
romans 160 love affair; romance (novel)
etyka 19 ethics
Wietnam 4 Vietnam
łuk 14 bow (weapon); arch, arc, curve
wóz 280 cart, wagon; car
bazować 32 to be based (on: na), to rely (on: na) <baza
refleksja 2 reflection, thought
politechnika 19 technical university
uśmiechać 13 (się) to smile <uśmiechnąć =uśmiechnąć
winda 26 lift (in a building)
towarzyski 12 sociable, social; friendly (of a match) <towarzysz
analizować 10 to analyse <analiza =przeanalizować
zbędny 3 unnecessary, superfluous
klasztor 25 monastery, convent
wkurzać 13 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 19 Greater Poland (the region around Poznań)
ciocia 146 aunt, auntie <ciotka
poświęcać 5 to devote, to sacrifice; to consecrate <poświęcić =poświęcić
efektywny 3 effective, efficient <efekt
reportaż 76 feature, report, documentary
sonda 26 probe; quick opinion poll
bandyta 106 bandit, thug
kłótnia 30 quarrel, argument <kłócić
uśmiechnąć 307 (się) to smile <śmiech =uśmiechać
dziennikarka 6 journalist (a woman) <dziennikarz
biurko 65 desk <biuro
chata 18 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowanie 1 thanks <podziękować
krwawy 31 bloody <krew
trup 82 corpse, dead body
ciuch 185 (informal) garment; (plural) clothes
zasilanie 1 power supply <zasilać
kredytowy 0 credit, loan <kredyt
hajs 4 cash, dough (informal)
łaciński 12 Latin <łacina
kretyn 68 idiot, moron (an insult)
wyróżnienie 1 distinction, award <wyróżnić
poduszka 6 pillow, cushion
pęknąć 491 to burst, to crack, to split =pękać
specjalizować 508 (się) to specialise (in: w) <specjalny =wyspecjalizować
krewny 0 relative, relation <krew
wymóg 218 requirement <wymagać
dysponować 10 to have at one’s disposal
frekwencja 2 attendance, turnout
zainstalować 8 to install <instalować =instalować
rodzimy 0 native, home-grown, domestic
genetyczny 0 genetic <genetyka
notować 10 to note down, take notes; to record =zanotować
wyruszyć 74 to set off, to set out <ruszyć =wyruszać
mikrofon 4 microphone
trenować 10 to train, to practise; to coach =wytrenować
dyplomatyczny 0 diplomatic <dyplomacja
pióro 199 feather; fountain pen
owca 442 sheep
lord 129 lord
wychowywać 46 to bring up, to raise <wychować =wychować
nacjonalista 54 nationalist <nacjonalizm
certyfikat 9 certificate
szklanka 6 glass (for drinks), glassful <szklany
pojedynek 23 duel; head-to-head contest <jeden
przykry 284 unpleasant, upsetting, sad
zakażenie 1 infection <zakazić
zamieszanie 1 confusion, commotion <zamieszać
miłosny 136 love, romantic <miłość
troll 530 troll
opiekować 32 (się) to look after, to take care of <opieka =zaopiekować
Chile 55 Chile
wydobyć 137 to extract, to get out; to mine =wydobywać
tkanka 6 tissue (in the body) <tkać
straszyć 71 to frighten, to scare; to haunt <strach =przestraszyć
inwazja 2 invasion
ujawniać 5 to reveal, to disclose <ujawnić =ujawnić
Bułgaria 2 Bulgaria
materialny 0 material, financial <materia
formularz 48 form (to fill in)
milczenie 1 silence <milczeć
jaskinia 148 cave
obsesja 2 obsession
audycja 2 (radio) programme, broadcast
banan 126 banana
zagrażać 13 to threaten, to endanger <zagrozić =zagrozić
dąb 371 oak
odpuścić 61 to let go, to give up; to forgive (sins) <puścić =odpuszczać
koreański 12 Korean <Korea
podwyższyć 455 to raise, to increase <wysoki =podwyższać
orkiestra 21 orchestra, band
śmieszyć 592 to amuse, to make (someone) laugh <śmiech =rozśmieszyć
psuć 164 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
skomentować 8 to comment on <komentować =komentować
zegar 73 clock
oświata 18 education (as a public system) <oświecić
jedynka 6 number one; the lowest school mark <jeden
wyrwać 91 to pull out, to tear out, to snatch <rwać =wyrywać
Chorwacja 2 Croatia
siatka 6 net; carrier bag <sieć
zastrzec 192 to reserve, to stipulate; to block (a card) <strzec =zastrzegać
przypuszczać 118 to suppose, to presume <przypuścić =przypuścić
żywić 128 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić
oszustwo 15 fraud, deception, cheating <oszust
cyrk 14 circus
rozsądek 23 common sense, reason
srebro 127 silver (the metal)
emitować 10 to emit; to broadcast; to issue (shares) =wyemitować
strażak 17 firefighter <straż
zwyciężyć 16 to win, to triumph, to defeat =zwyciężać
opad 24 rainfall, snowfall, precipitation <opadać
Alan 42 a man’s name
pożądać 47 to desire, to lust after, to covet <żądać
ustrój 90 (political) system
ironia 2 irony
zagłada 26 annihilation, extermination; the Holocaust
budownictwo 15 construction (the industry), building <budować
kanapa 7 sofa, couch
czwórka 6 four, number four; group of four <cztery
ulotka 6 leaflet, flyer <ulotny
Praga 49 Prague; also a district of Warsaw
zyskiwać 215 to gain, to win; to profit <zyskać =zyskać
litość 11 pity, mercy
fascynować 131 to fascinate; (się) to be fascinated =zafascynować
dowiadywać 166 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć
cios 4 blow, punch
litr 73 litre
mix 420 mix, mixture
pokrycie 20 cover, coating <pokryć
propagować 10 to promote, to spread, to popularise =rozpropagować
zapotrzebowanie 1 demand, need <potrzebować
mieszanka 6 mixture, blend <mieszać
uwzględnić 39 to take into account, to allow for <wzgląd =uwzględniać
poradnik 22 guide, handbook <porada
wanna 214 bath, bathtub
mentalność 11 mentality, mindset <mentalny
azjatycki 12 Asian <Azja
mordować 10 to murder <mord =zamordować
złamanie 1 fracture, break <złamać
słodycz 84 sweetness; (in the plural) sweets <słodki
cywil 239 civilian
mundur 25 uniform (military, police)
ładować 10 to load; to charge (a battery) =naładować
podobieństwo 15 similarity, resemblance <podobny
przemyślenie 1 reflection, thought <przemyśleć
Leszek 60 a man’s name
oskarżać 5 to accuse (of: o), to charge <oskarżyć =oskarżyć
administrator 33 administrator, manager <administrować
płaszcz 48 coat, overcoat, cloak
przesunąć 110 to move, to shift; to postpone <sunąć =przesuwać
lądowanie 1 landing <lądować
ranek 36 morning, early morning <rano
przepiękny 0 gorgeous, very beautiful <piękny
powiesić 92 to hang, to hang up (a coat, a picture) =wieszać
średniowiecze 94 the Middle Ages <wiek
Miami 55 Miami
dwoje 226 two (children, or a man and a woman)
stabilny 3 stable, steady
symboliczny 0 symbolic, token <symbol
wzmianka 6 mention, reference
stalowy 0 steel, made of steel <stal
pakować 10 to pack, to wrap =spakować
umiarkować 8 to moderate (umiarkowany: moderate) <miara
psychiatra 486 psychiatrist <psychiatria
zlikwidować 8 to close down, to abolish, to get rid of <likwidować =likwidować
laureat 40 prizewinner, laureate
zaopatrzyć 16 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać
wykonawczy 28 executive <wykonać
podlaski 12 of Podlasie (a region in the north-east) <Podlasie
Marian 42 a man’s name
potraktować 8 to treat <traktować =traktować
set 502 set (in tennis, volleyball)
kombinacja 2 combination <kombinować
przycisk 14 button, push-button <przycisnąć
dymisja 2 resignation, dismissal (from office)
płytka 6 tile, small plate <płyta
łagodny 3 gentle, mild, soft
testować 10 to test <test =przetestować
biedronka 6 ladybird; (Biedronka) a supermarket chain
kierownictwo 15 management, leadership <kierownik
szafka 6 cupboard, cabinet, locker <szafa
liberał 147 liberal (a person)
uliczny 0 street- <ulica
miłosierdzie 56 mercy, compassion
ekonomista 54 economist <ekonomia
usiłować 32 to try, to attempt <siła
zgubić 41 to lose; (się) to get lost <gubić =gubić
komunizm 4 communism
patrol 44 patrol
farma 7 farm
pozarządowy 0 non-governmental <rządowy
olimpiada 26 Olympics; (school) subject competition
kosmetyk 14 cosmetic, beauty product
śmigłowiec 310 helicopter <śmigło
cebula 2 onion
wściec 657 (się) to get furious =wściekać
zarządzić 43 to order, to decree <rządzić =zarządzać
budżetowy 0 budget (as in budget cuts) <budżet
żołądek 36 stomach
naftowy 0 oil, petroleum <nafta
jądrowy 0 nuclear <jądro
oznaczenie 1 marking, label <oznaczyć
kapelusz 48 hat (with a brim)
oderwać 91 to tear off, to tear away <rwać =odrywać
nabyć 137 to acquire, purchase (formal) <być =nabywać
egipski 12 Egyptian <Egipt
zaplecze 94 back room; facilities; backing, support <plecy
trzydziesty 62 thirtieth <trzydzieści
kurier 33 courier
obrażenie 1 injury <obrazić
obcokrajowiec 119 foreigner <obcy
eksploatacja 2 use, operation (of machines); exploitation <eksploatować
patriotyzm 4 patriotism <patriota
Watykan 4 the Vatican
pasta 200 paste (as in toothpaste), spread; polish
bielizna 182 underwear; (bed) linen
kura 21 hen
gwiazdka 6 little star, asterisk; Christmas <gwiazda
wysłuchać 27 to listen to, to hear out <słuchać =wysłuchiwać
bydło 108 cattle; (insulting) rabble
odmowa 70 refusal <odmówić
zjednoczenie 1 unification <zjednoczyć
kilogram 69 kilogram <gram
błogosławić 128 to bless =pobłogosławić
osłona 7 cover, shield, protection <osłonić
niedzielny 3 Sunday (as in Sunday lunch) <niedziela
objawić 41 to reveal; (się) to appear, show itself <jawić =objawiać
fantazja 2 fantasy, imagination; flair
opera 21 opera; opera house
chrzest 345 baptism, christening <chrzcić
cudzy 28 someone else’s, other people’s
taktyka 19 tactics
animacja 2 animation <animować
druk 14 print, printing; printed form
ryć 222 to dig, to root; to carve
ambicja 2 ambition
drukować 10 to print <druk =wydrukować
nieszczęście 20 misfortune, unhappiness <szczęście
zabudowa 70 buildings, development; built-in units <zabudować
prognoza 7 forecast, prediction
konsola 2 games console; control panel
Gruzja 2 Georgia (the country)
odpoczynek 23 rest <odpocząć
hobby 55 hobby
Brytyjczyk 17 a Briton, a British man <Brytania
prestiżowy 0 prestigious <prestiż
manifestacja 2 demonstration, rally <manifestować
podwórko 65 yard, courtyard <podwórze
tort 529 layer cake, birthday cake
nazista 54 Nazi <nazizm
oddziaływać 174 to affect, to have an effect (on: na) <działać =oddziałać
szczepić 519 to vaccinate; to graft (a plant) =zaszczepić
mięsny 136 meat, made of meat <mięso
twórczy 28 creative <twórca
jasność 11 brightness, clarity <jasny
konsultacja 2 consultation <konsultować
męczennik 17 martyr <męczyć
przystosować 8 to adapt, to adjust (to: do) <stosować =przystosowywać
siatkówka 6 volleyball; retina <siatka
użytkować 10 to use, to make use of <użytek
dyktatura 21 dictatorship <dyktator
gwałtowny 3 violent, sudden, abrupt <gwałt
zachorować 64 to fall ill (with: na) <chorować =chorować
absurd 24 absurdity, nonsense
zgwałcić 57 to rape <gwałcić =gwałcić
uświadomić 41 to make aware; (sobie) to realise <świadomy =uświadamiać
dojrzały 99 mature; ripe <dojrzeć
prawidłowy 31 correct, proper
obserwator 33 observer <obserwować
Wenezuela 2 Venezuela
beka 19 (slang) a laugh, something hilarious
sojusznik 17 ally <sojusz
uwzględniać 5 to take into account, to allow for <uwzględnić =uwzględnić
pułapka 6 trap, snare
wyzwolenie 1 liberation <wyzwolić
zawdzięczać 102 to owe (something to someone) <wdzięczny
patriota 106 patriot
pozdrowienie 1 greeting, regards <pozdrowić
przyspieszyć 16 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać
żaba 7 frog
narciarski 12 ski, skiing <narciarz
kawał 35 large piece; joke
Emma 7 a woman’s name
rajd 24 rally; group hike, trek; raid
powiadomienie 1 notification <powiadomić
kierownica 29 steering wheel; handlebars <kierować
gminny 0 commune-, municipal <gmina
świt 9 dawn, daybreak
cesarz 34 emperor
komendant 40 commander, chief (of police) <komenda
disco 55 disco (the music)
zoo 55 zoo
szacować 10 to estimate, to value =oszacować
osiedlać 13 (się) to settle <osiedlić =osiedlić
nasiono 15 seed
holenderski 12 Dutch <Holender
generować 10 to generate, to produce =wygenerować
dowództwo 15 command; headquarters <dowódca
towarowy 0 goods-, freight-, trade- <towar
okoliczny 0 local, nearby, neighbouring <okolica
niewola 2 captivity <wola
dyspozycja 2 disposal (as in at your disposal); order <dysponować
zalecić 57 to recommend, to advise =zalecać
automat 9 vending machine, automatic machine
taksówka 6 taxi
kora 21 bark (of a tree); cortex
członkowski 12 member (as in member state) <członek
montaż 76 assembly, fitting; (film) editing <montować
kres 4 end, limit
Palestyna 7 Palestine
podatnik 17 taxpayer <podatek
naczelnik 17 head, chief (of an office) <naczelny
Turek 532 Turk <Turcja
piosenkarka 6 singer (a woman) <piosenkarz
satelita 106 satellite
motocykl 105 motorcycle, motorbike
innowacyjny 0 innovative <innowacja
wydobycie 20 extraction, mining <wydobyć
żelazny 597 iron <żelazo
debiut 9 debut
eksport 9 export, exports
android 328 android (robot); Android (phone system)
Helena 7 a woman’s name
przyrodniczy 28 nature, natural-science <przyroda
kręgosłup 69 spine, backbone <słup
sympatia 2 liking, fondness; sweetheart
motor 25 motorbike; motor, engine
czołówka 6 the leaders, top group; opening credits <czołowy
produkcyjny 0 production, manufacturing <produkcja
charakterystyka 19 description, profile <charakter
luz 4 slack, play; relaxed manner
Julian 42 a man’s name
wyskoczyć 74 to jump out, to pop out; to pop up <skoczyć =wyskakiwać
powódź 225 flood
zaprzeczać 13 to deny; to contradict <zaprzeczyć =zaprzeczyć
talerz 48 plate
kropla 2 drop (of liquid)
Bielsko 50 Bielsko (now part of Bielsko-Biała)
odwoływać 46 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać
awansować 10 to be promoted; to promote <awans
łączność 11 communication, contact, link <łączny
szlachetny 3 noble; precious (of metals, stones) <szlachta
komercyjny 0 commercial <komercja
skrzynia 148 chest, crate; gearbox
Peru 55 Peru
zidentyfikować 8 to identify <identyfikować =identyfikować
mysz 237 mouse
Budapeszt 9 Budapest
wyświetlać 5 to display, to show, to project <wyświetlić =wyświetlić
rezerwat 9 nature reserve; reservation
płciowy 0 sexual, sex, gender <płeć
czcić 681 to honour, to celebrate <cześć =uczcić
garść 11 handful; cupped hand
naiwny 3 naive
fundament 9 foundation (of a building), basis
dziesiąty 53 tenth <dziesięć
klan 4 clan
odrzucenie 1 rejection <odrzucić
specjalność 11 speciality, specialism <specjalny
rzekomy 0 alleged, supposed <rzec
utracić 57 to lose <tracić =tracić
skojarzyć 16 to associate, to connect, to link <kojarzyć =kojarzyć
garaż 76 garage
wódz 559 chief, leader, commander
merytoryczny 0 substantive, concerning the content
poznański 12 of Poznań <Poznań
pozyskać 27 to win over, to gain, to obtain <zyskać =pozyskiwać
postulat 9 demand, proposal
walizka 6 suitcase
sterowanie 1 control <sterować
dowcip 4 joke; wit
stereotyp 4 stereotype
niezależność 11 independence <niezależny
budowla 2 building, structure <budować
sądownictwo 15 judiciary, the courts <sądowy
tutejszy 101 local, from here <tutaj
dopuszczać 5 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić
nakład 24 print run; (plural) expenditure <nakładać
internauta 106 internet user <internet
zagwarantować 8 to guarantee <gwarantować =gwarantować
partnerski 12 partner, partnership; twin (town) <partner
ratusz 48 town hall
Zakopane 567 Zakopane (a town in the Tatras)
zachwycić 57 to delight, to enchant, to thrill <chwycić =zachwycać
zabawić 121 to entertain; to stay (for a time) <bawić =zabawiać
cholerny 3 damn, bloody <cholera
trumna 214 coffin
chór 25 choir, chorus
szkoleniowy 0 training- <szkolenie
zorientować 8 to orientate; (się) to realise, to work out <orientować =orientować
Szymon 42 a man’s name
żegnać 5 to say goodbye (to), to see off =pożegnać
pożarny 0 fire (brigade, engine) <pożar
Zyta 18 a woman’s name
audio 159 audio
fantasy 247 fantasy (as a genre)
beton 4 concrete
osłabić 41 to weaken <słaby =osłabiać
trójkąt 271 triangle <kąt
stwarzać 5 to create, to give rise to <stworzyć =stworzyć
sanktuarium 52 shrine, sanctuary
Anglik 17 an Englishman <Anglia
płonąć 294 to burn, to blaze, to be on fire =spłonąć
spoczywać 113 to rest, to lie <spocząć =spocząć
ujrzeć 539 to see, to catch sight of
obronić 87 to defend <bronić =bronić
skoczyć 74 to jump, to leap; to pop out (to a shop) =skakać
słoń 525 elephant
górniczy 28 mining-, miners’ <górnik
reputacja 2 reputation
śnić 303 to dream; (się) to appear in a dream <sen =przyśnić
dofinansować 8 to subsidise <finansować
czarownica 29 witch <czarownik
prowokacja 2 provocation; set-up, sting <prowokować
realia 275 realities, real conditions
nieobecność 11 absence <nieobecny
hołd 24 homage, tribute
wiekowy 0 age- (as in age group); very old <wiek
utalentowany 0 talented, gifted <talent
ustawienie 1 setting <ustawić
market 9 supermarket, large store
wykończyć 16 to finish off; to wear out <kończyć =wykańczać
uczcić 305 to honour, to celebrate <czcić =czcić
ilustracja 2 illustration <ilustrować
wspomagać 5 to support, to assist, to aid <wspomóc =wspomóc
smartfon 298 smartphone
doniesienie 1 report <donieść
kit 9 putty; rubbish, lies (informal)
inżynieria 2 engineering <inżynier
innowacja 2 innovation
skrócić 57 to shorten, to cut short <krótki =skracać
nudzić 279 to bore; (się) to be bored <nuda =znudzić
tęcza 29 rainbow
brygada 26 brigade, squad, team
oddzielny 0 separate <oddzielić
nakręcić 57 to shoot (a film); to wind up (a clock) <kręcić =nakręcać
energetyka 19 power industry, energy sector <energia
ląd 24 land (not sea)
prześladowanie 1 persecution <prześladować
pilny 3 urgent; diligent, hard-working
pominąć 110 to leave out, to omit, to pass over <minąć =pomijać
wykres 4 graph, chart, diagram <wykreślić
mieszkaniowy 0 housing <mieszkanie
choinka 6 Christmas tree
nominować 63 to nominate
szczur 165 rat
nawoływać 174 to call (for: do), urge <wołać
przypomnienie 1 reminder <przypomnieć
hipokryzja 2 hypocrisy
powitać 27 to welcome, to greet <witać =witać
współczucie 20 compassion, sympathy <współczuć
imponować 131 to impress =zaimponować
uprzedzić 43 to warn (in advance); to forestall <przed =uprzedzać
informatyk 17 IT specialist, computer scientist <informatyka
rozległy 111 extensive, vast, wide-ranging
Auschwitz 180 Auschwitz (the Nazi German camp)
procentowy 0 percentage, in per cent <procent
wzorzec 274 model, pattern, standard <wzór
opolski 12 of Opole (a city and province) <Opole
ogórek 189 cucumber, gherkin
zaprzeczyć 16 to deny; to contradict <przeczyć =zaprzeczać
zawał 35 heart attack <zawalić
posłanka 6 member of parliament (a woman) <poseł
rezydencja 2 residence, mansion <rezydować
kijowski 12 of Kyiv <Kijów
gazowy 0 gas-, gaseous <gaz
wagon 4 (railway) carriage, wagon
pogonić 459 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 9 district
zderzyć 74 (się) to collide, to crash (with: z) =zderzać
karetka 6 ambulance <kareta
terror 25 terror
pozostałość 11 remnant, relic, residue <pozostały
recepta 18 prescription; recipe (for success)
matematyczny 0 mathematical <matematyka
ogrodzić 43 to fence, to fence in <grodzić =ogradzać
wyświetlić 285 to display, to show, to project <światło =wyświetlać
synek 60 little son, sonny <syn
detektyw 68 detective
zakon 4 religious order
rasistowski 12 racist <rasista
wystartować 64 to start, to take off, to launch <startować =startować
Płock 22 Płock (a city in Poland)
semestr 25 semester, term
nazistowski 12 Nazi <nazista
pomidor 462 tomato
zmartwić 41 to worry, to upset <martwić =martwić
pisowski 12 of PiS (the Law and Justice party)
ogrzewać 5 to heat, to warm <ogrzać =ogrzać
trzęsienie 1 shaking (trzęsienie ziemi: earthquake) <trząść
sanitarny 0 sanitary, health, hygiene
porwanie 1 kidnapping <porwać
margines 4 margin; fringe (of society)
fryzura 21 hairstyle, haircut
projektant 40 designer <projektować
pieniężny 0 financial, monetary, cash <pieniądz
wyzywać 5 to challenge; to call names, to insult <wyzwać =wyzwać
oszczędzać 5 to save, to economise; to spare <oszczędzić =oszczędzić
urzędowy 0 official <urząd
kontrolny 0 control- (as in control group), checking <kontrola
płatność 11 payment <płatny
makaron 4 pasta
nowotwór 67 tumour, cancer <twór
stężenie 1 concentration (of a substance)
satysfakcja 2 satisfaction
ochroniarz 34 bodyguard, security guard <ochrona
wkroczyć 74 to enter, to march in, to step in <kroczyć =wkraczać
wnuk 132 grandson, grandchild
przyczyniać 13 (się) to contribute (to: do) <przyczynić =przyczynić
militarny 0 military
posterunek 23 police station; post (of a guard)
ambitny 3 ambitious <ambicja
angażować 10 to engage, to hire; (się) to get involved =zaangażować
kontuzja 2 injury (in sport)
uzyskiwać 80 to obtain, to get, to gain <uzyskać =uzyskać
sylwetka 6 figure, silhouette; profile
absurdalny 3 absurd, ridiculous <absurd
rościć 497 to claim, to lay claim (to: do)
petycja 2 petition
szanowny 3 respected; Dear (in formal letters) <szanować
parametr 25 parameter
swobodny 3 free, unrestricted; relaxed, casual <swoboda
rewolucyjny 0 revolutionary <rewolucja
plastikowy 0 plastic, made of plastic <plastik
kaczka 6 duck
gotowość 11 readiness, willingness <gotowy
bakteria 2 bacterium, (plural) bacteria
wkurzyć 16 to annoy, to wind up (informal) =wkurzać
rozwalić 38 to wreck, to smash, to knock down <walić =rozwalać
przebudowa 70 rebuilding, reconstruction, conversion <przebudować
Gliwice 168 Gliwice (a city)
Petersburg 22 St Petersburg
zgadnąć 579 to guess =zgadywać
dofinansowanie 1 subsidy, funding <dofinansować
biografia 2 biography
wdrożyć 16 to implement, to put into practice <droga =wdrażać
transformacja 2 transformation <transformować
saudyjski 12 Saudi, Saudi Arabian
feministka 6 feminist (a woman) <feminista
materia 2 matter, substance
nadużyć 175 to abuse, misuse <użyć =nadużywać
emerytalny 0 retirement-, pension- <emerytura
posunąć 110 to move, to push along; (się) to advance <sunąć =posuwać
algorytm 4 algorithm
reporter 33 reporter
papierowy 0 paper, made of paper <papier
zainwestować 8 to invest <inwestować =inwestować
molestować 172 to harass, molest
zachęcić 57 to encourage <chęć =zachęcać
ratunek 23 rescue, help <ratować
sarkazm 4 sarcasm
spóźnić 39 (się) to be late (for: na) <późny =spóźniać
obszerny 3 extensive, spacious
wcielić 38 to incorporate; (się) to play (a role) <ciało =wcielać
Arabia 2 Arabia
urok 14 charm; spell
czuwać 13 to keep watch (over: nad), to stay awake
oświetlić 285 to light, to light up, to illuminate <światło =oświetlać
zdenerwować 8 to annoy, to upset; (się) to get upset <denerwować =denerwować
ciotka 6 aunt
jednolity 53 uniform, homogeneous <jeden
przestępczość 11 crime, crime rate <przestępczy
celny 3 accurate, apt; customs (as in customs duty) <cel
żelazo 15 iron
zabytkowy 0 historic, antique <zabytek
cyfra 21 digit, figure
Islandia 2 Iceland
teoretyczny 0 theoretical <teoria
horyzont 9 horizon
czaszka 6 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
schronić 292 (się) to take shelter, to take refuge <chronić =chronić
wiarygodność 11 credibility, reliability <wiarygodny
helikopter 73 helicopter
dekoracja 2 decoration; (stage) scenery <dekorować
tłusty 77 fatty, greasy, fat
nadużycie 20 abuse <nadużyć
zaprzestać 570 to stop, to cease <przestać =zaprzestawać
futbol 44 football
pomocnik 17 helper, assistant; midfielder <pomoc
pretekst 88 pretext, excuse
weteran 68 veteran
narzeczony 135 fiancé; (narzeczona) fiancée
ciasteczko 65 biscuit, little cake; (web) cookie <ciastko
brąz 4 brown (the colour); bronze
seksowny 3 sexy <seks
jawić 636 (się) to appear (as)
policzek 461 cheek; slap in the face
melodia 2 melody, tune
prostytutka 6 prostitute
rezygnować 32 to give up, to resign (from: z) =zrezygnować
bractwo 15 brotherhood, fraternity <brat
galaktyka 19 galaxy
wiosenny 0 spring- (as in spring flowers) <wiosna
kandydatura 21 candidacy, nomination <kandydat
sugestia 2 suggestion, hint <sugerować
wydajność 11 efficiency, productivity, yield <wydajny
pedagogiczny 0 pedagogical, teaching, educational <pedagogika
Elżbieta 18 a woman’s name
pedofil 239 paedophile
balkon 4 balcony
wzmacniać 5 to strengthen, to reinforce <wzmocnić =wzmocnić
organiczny 0 organic <organ
moskiewski 12 Moscow, of Moscow <Moskwa
potrwać 140 to last, to take (time) <trwać =trwać
ziarno 241 grain, seed, bean
święcić 149 to bless; to celebrate <święty =poświęcić
Patryk 132 a man’s name
maraton 4 marathon
pocieszyć 16 to comfort, to console, to cheer up <cieszyć =pocieszać
Nina 7 a woman’s name
epidemia 2 epidemic
pająk 109 spider
duet 9 duet, duo
wizualny 0 visual
korpus 4 trunk (of the body); corps; corpus
Hollywood 180 Hollywood
dokończyć 16 to finish, to complete <kończyć =dokańczać
wywalić 38 to chuck out; to sack; (się) to fall over <walić =wywalać
zalecenie 1 recommendation <zalecić
upał 35 heat, hot weather
wypracować 8 to work out, to develop <pracować =wypracowywać
zarazić 89 to infect; (się) to catch (an illness) =zarażać
grypa 7 flu, influenza
luźny 3 loose; relaxed, casual <luz
tortura 21 torture
komentator 33 commentator <komentować
polowy 0 field (hospital, uniform) <pole
monitoring 14 CCTV, surveillance; monitoring
prawniczy 28 legal, law (studies, firm) <prawnik
opłacić 57 to pay, to pay for; (się) to pay off <płacić =opłacać
komunia 2 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
delegacja 2 delegation; business trip <delegować
Agata 18 a woman’s name
adaptacja 2 adaptation; conversion (of a building) <adaptować
Japończyk 17 Japanese man <Japonia
definiować 10 to define =zdefiniować
zamieszczać 47 to publish, to post, to place <zamieścić =zamieścić
ołtarz 48 altar
węglowy 0 coal, carbon <węgiel
wolontariusz 34 volunteer
pisarka 6 writer (a woman) <pisarz
wymusić 92 to force, to extort <musieć =wymuszać
wyobrażenie 1 idea, notion <wyobrazić
suknia 30 gown, (long) dress
sieciowy 0 network, online <sieć
sformułować 8 to formulate, to word <formułować =formułować
czar 25 charm, spell; (plural) magic
plastik 14 plastic
racjonalny 3 rational, reasonable
mgła 188 fog, mist
radosny 107 joyful, cheerful, happy <radość
oszust 441 cheat, fraudster, con man
bluza 7 sweatshirt, hoodie
naruszać 5 to violate, breach; to disturb <naruszyć =naruszyć
oburzenie 1 outrage, indignation <oburzyć
przejaw 4 sign, manifestation, symptom <przejawiać
roszczenie 1 claim <rościć
nagłówek 36 headline, heading <głowa
pysk 22 muzzle, snout; mouth, face (rude)
współczynnik 22 coefficient, factor, rate <czynnik
chirurg 344 surgeon
pięćdziesiąt 154 fifty
rondo 220 roundabout; brim (of a hat)
przymusowy 0 compulsory, forced <przymus
kabina 7 cabin, cubicle, booth
dzielny 3 brave, courageous
zdradzać 5 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplozja 2 explosion <eksplodować
szokować 32 to shock <szok =zaszokować
błogosławieństwo 15 blessing <błogosławić
przetwarzać 5 to process, to convert <przetworzyć =przetworzyć
rytuał 35 ritual
utrudnić 39 to make difficult, to hinder <trudny =utrudniać
cegła 188 brick
oczyszczać 5 to clean, to purify; to clear (of blame) <oczyścić =oczyścić
modny 3 fashionable, trendy <moda
kocioł 398 boiler, cauldron
opozycyjny 0 opposition (party, politician) <opozycja
śledź 208 herring
deklarować 10 to declare, to pledge =zadeklarować
usprawiedliwić 41 to justify, to excuse <sprawiedliwy =usprawiedliwiać
kwadratowy 0 square <kwadrat
śmietnik 22 rubbish bin, dustbin; dump <śmieć
uroczysty 77 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migracja 2 migration <migrować
miniony 135 past, last, bygone <minąć
dziewica 29 virgin
wytwórnia 30 factory; film studio, record label <wytworzyć
przywieźć 217 to bring (by car, train, plane) <wieźć =przywozić
wykluczać 5 to exclude, to rule out <wykluczyć =wykluczyć
instruktor 33 instructor <instruować
rebeliant 40 rebel, insurgent <rebelia
kibel 201 toilet, bog (informal)
panowanie 1 reign, rule <panować
dolnośląski 12 Lower Silesian <śląski
bonus 337 bonus
mnich 190 monk
komuna 7 communist regime (informal); commune
napędzać 5 to drive, power, propel <napędzić =napędzić
zranić 87 to wound, to injure, to hurt <ranić =ranić
obciążenie 1 load, burden <obciążyć
Kazachstan 4 Kazakhstan
plama 7 stain, spot
Tarnów 169 Tarnów (a city)
benzyna 7 petrol
komar 165 mosquito
brzmienie 1 sound, tone; wording <brzmieć
nalot 9 air raid, (police) raid; coating <lot
korekta 18 correction, adjustment; proofreading
nadmierny 0 excessive <nadmiar
zajście 20 incident <zajść
wyrosnąć 557 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać
zalecać 5 to recommend, to advise <zalecić =zalecić
pokonywać 46 to defeat, to beat, to overcome <pokonać =pokonać
dozwolić 364 to allow, to permit (mostly: dozwolony) =dozwalać
igła 188 needle
Pakistan 4 Pakistan
dążenie 1 striving, pursuit <dążyć
zjadać 5 to eat, to eat up <zjeść =zjeść
programowy 0 programme, policy, curriculum <program
elektronika 19 electronics
robotniczy 28 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
dogadać 27 (się) to reach an agreement, to get on <gadać =dogadywać
arcybiskup 68 archbishop <biskup
kompania 2 company (of soldiers or friends)
sufit 9 ceiling
obojętny 3 indifferent; neutral
witamina 7 vitamin
sprzeciwiać 13 (się) to oppose, to object to <sprzeciwić =sprzeciwić
rozbudowa 70 extension, expansion, development <rozbudować
bestia 2 beast, monster
szerzyć 71 to spread, to propagate <szeroki
omijać 5 to go round, to avoid; to miss, to skip <ominąć =ominąć
usytuować 8 to situate, to locate <sytuować =sytuować
rozmaity 112 various, all sorts of
damski 12 women’s, ladies’ <dama
frytka 6 chip, French fry
rasowy 31 racial; pedigree, purebred <rasa
uzależnienie 1 addiction <uzależnić
popyt 9 demand (for: na) <popytać
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
amator 33 amateur; lover, fan (of something)
frajer 33 sucker, mug (someone gullible)
nierówność 11 inequality; unevenness <nierówny
Asia 331 a woman’s name (short for Joanna)
represja 2 repression, reprisal
uchwalić 38 to pass, to adopt (a law) <chwalić =uchwalać
detal 44 detail; retail
balon 232 balloon, hot-air balloon
marihuana 7 marijuana, cannabis
mienie 1 property, possessions <mieć
komplet 9 set, full set; full house
wzbudzać 5 to arouse, to inspire, to cause <wzbudzić =wzbudzić
naśladować 10 to imitate, copy <ślad
obliczenie 1 calculation <obliczyć
Floryda 26 Florida
wynalazek 23 invention <wynaleźć
Dariusz 58 a man’s name
nacjonalizm 4 nationalism
wybuchowy 0 explosive; hot-tempered <wybuch
użytkowanie 1 use, usage <użytkować
bałagan 4 mess, disorder
Tajlandia 2 Thailand
rejestrować 10 to register, to record <rejestr =zarejestrować
blady 334 pale
dźwiękowy 0 sound (as in sound effects), audio <dźwięk
niesprawiedliwy 31 unfair, unjust <sprawiedliwy
obwiniać 5 to blame, accuse (of: o) <obwinić =obwinić
interakcja 2 interaction <akcja
leniwy 31 lazy <leń
policzyć 16 to count, to calculate; to charge <liczyć =liczyć
zainspirować 8 to inspire <inspirować =inspirować
środowiskowy 0 environmental; community (nurse, work) <środowisko
podium 52 podium, platform
granat 9 grenade; navy blue; pomegranate
kwestionować 10 to question, challenge <kwestia =zakwestionować
dyplomacja 2 diplomacy
rejonowy 0 district, local <rejon
posiadacz 34 owner, holder <posiadać
posłużyć 74 to serve (as: jako); (się) to use <służyć =posługiwać
emeryt 40 pensioner, retired person
luksusowy 0 luxury, luxurious <luksus
przybliżyć 16 to bring closer; to explain, to outline <bliski =przybliżać
Diana 7 a woman’s name
Teresa 7 a woman’s name
wiceminister 179 deputy minister <minister
arka 6 ark (as in Noah’s ark)
argentyński 12 Argentine, Argentinian <Argentyna
zakłócić 57 to disturb, to disrupt <kłócić =zakłócać
diament 9 diamond
świętokrzyski 12 of the Holy Cross (Świętokrzyskie) region <krzyż
szklany 0 glass-, made of glass <szkło
szał 35 frenzy, rage, craze
dentysta 54 dentist
tenis 126 tennis
narząd 24 organ (of the body)
gigantyczny 0 gigantic, enormous <gigant
frakcja 2 faction, group (within a party)
dziewiąty 53 ninth <dziewięć
przysługiwać 484 to be due (to), to be someone’s right
ogrodzenie 1 fence <ogrodzić
durny 3 (informal) stupid, dumb
sałatka 6 salad <sałata
bluzka 6 blouse, top <bluza
ewakuacja 2 evacuation <ewakuować
pozyskiwać 80 to win over, to gain, to obtain <pozyskać =pozyskać
elektorat 9 electorate, voters
humanistyczny 0 of the humanities, humanistic <humanistyka
kompromis 4 compromise
seryjny 0 serial; mass-produced <seria
biznesmen 68 businessman <biznes
schronienie 1 shelter, refuge <schronić
resort 9 ministry, government department
znudzić 43 to bore; (się) to get bored <nudzić =nudzić
diagnoza 7 diagnosis
uczennica 29 pupil, student (a girl) <uczeń
Wiedeń 549 Vienna
zejście 20 descent, way down <zejść
płot 9 fence
wpuścić 61 to let in, to admit <puścić =wpuszczać
czepiać 45 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nietypowy 31 unusual, atypical <typowy
pożegnanie 1 farewell <pożegnać
partnerka 6 partner (a woman) <partner
wzbudzić 43 to arouse, to inspire, to cause <budzić =wzbudzać
Sydney 55 Sydney
gęsty 77 dense, thick (of soup, fog or hair)
skłonność 11 tendency, inclination <skłonny
posiadłość 11 estate, property <posiadać
zdefiniować 8 to define <definiować =definiować
autonomiczny 0 autonomous <autonomia
odporność 11 resistance, immunity <odporny
wigilia 2 Christmas Eve; eve (of)
rozliczyć 16 to settle (accounts); (się) to settle up <liczyć =rozliczać
potępić 41 to condemn =potępiać
skarbowy 0 tax, treasury, revenue <skarb
kark 14 back of the neck, nape
wyprzedzić 43 to overtake, to get ahead of <przed =wyprzedzać
przerywać 5 to interrupt, to break off, to stop <przerwać =przerwać
legendarny 0 legendary <legenda
syryjski 12 Syrian <Syria
prorok 17 prophet
emigrant 40 emigrant <emigrować
demokrata 106 democrat <demokracja
zwalniać 5 to slow down; to sack; to release, to free <zwolnić =zwolnić
wydrukować 8 to print, to print out <drukować =drukować
przemieszczać 5 to move, to shift; (się) to travel about <przemieścić =przemieścić
modyfikacja 2 modification <modyfikować
gonić 143 to chase, to run after =pogonić
orbita 18 orbit
siać 503 to sow, to spread =posiać
Mazury 100 Masuria (the lake region)
miedź 204 copper
browar 339 brewery; (slang) beer
skraj 59 edge, brink, verge
katar 25 runny nose, head cold
komisariat 9 police station <komisarz
wyleczyć 16 to cure, to heal <leczyć =leczyć
redukcja 2 reduction, cut <redukować
zaobserwować 8 to observe, to notice <obserwować =obserwować
Krym 4 Crimea
pozwać 91 to sue, to take to court <zwać =pozywać
drink 109 (alcoholic) drink, cocktail
smog 14 smog
szmata 18 rag, cloth
pocałować 64 to kiss <całować =całować
saga 49 saga
spożywać 5 to consume, to eat (formal) <spożyć =spożyć
garnitur 25 suit (for a man)
zazdrość 11 envy, jealousy
kiełbasa 7 sausage
płód 51 foetus
preferencja 2 preference <preferować
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pustka 6 emptiness, void <pusty
pretensja 2 grievance, resentment; claim
bilans 160 balance, balance sheet; overall result
jelito 125 intestine, bowel
ideologiczny 0 ideological <ideologia
tęczowy 0 rainbow-, rainbow-coloured <tęcza
spalać 5 to burn, to burn up (fuel, calories) <spalić =spalić
zazdrosny 107 jealous, envious <zazdrość
łatwość 11 ease, facility <łatwy
tygrys 82 tiger
ostrożność 11 caution, care <ostrożny
ustny 0 oral, spoken <usta
słuch 78 hearing; ear (for music) <słuchać
próbny 0 trial, test, mock, probationary <próba
małżonek 60 husband, spouse (formal)
Maroko 50 Morocco
wymarzyć 304 to dream of, to dream up <marzyć
winić 550 to blame <wina
głębokość 11 depth <głęboki
inflacja 2 inflation
epizod 24 episode, incident; bit part
Igor 104 a man’s name
proporcja 2 proportion, ratio
infekcja 2 infection
szefowa 221 boss (a woman) <szef
grzeczny 3 polite, well-behaved
transportowy 0 transport-, haulage- <transport
zadłużyć 16 to put into debt; (się) to get into debt <dług =zadłużać
Georgia 2 Georgia (the US state)
wygłosić 92 to deliver (a speech), to give (a talk) <głosić =wygłaszać
hamulec 256 brake <hamować
ślubny 0 wedding, bridal <ślub
naklejka 6 sticker <nakleić
przedsiębiorczość 11 enterprise, entrepreneurship <przedsiębiorczy
zasłona 7 curtain, screen, cover <zasłonić
pył 35 dust, powder
finałowy 0 final (of a match or round) <finał
małżeński 12 marital, marriage <małżeństwo
guzik 22 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 2 Zealand (Nowa Zelandia: New Zealand)
czujnik 22 sensor, detector <czuć
opodatkować 8 to tax, to impose a tax on <podatek =opodatkowywać
pokrój 288 kind, sort, ilk (of person)
socjalizm 4 socialism
podarować 8 to give (as a present) <darować =darować
rdzeń 86 core; (spinal) cord; root (of a word)
spożyć 120 to consume, to eat (formal) <żyć =spożywać
rejs 4 cruise, voyage; (scheduled) flight
tępy 31 blunt; dull; dim, stupid
manewr 25 manoeuvre
pirat 40 pirate
wiceprezes 68 vice-president, deputy chairman <prezes
wierzch 78 top, upper side
klauzula 2 clause (in a contract)
lipa 7 lime tree; (slang) fake, dud
retoryka 19 rhetoric
pogotowie 56 ambulance service; standby, readiness <gotowy
samoobrona 7 self-defence <obrona
oddziaływanie 1 influence, interaction <oddziaływać
zderzenie 1 collision <zderzyć
rozpoznanie 1 diagnosis; recognition <rozpoznać
spółdzielnia 30 cooperative, housing cooperative
odpalić 38 to start (an engine); to fire, to launch <palić =odpalać
sługa 526 servant
zgadywać 166 to guess <zgadnąć =zgadnąć
klątwa 7 curse <kląć
zapobieganie 1 prevention <zapobiegać
lokata 18 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
malarstwo 15 painting (the art) <malarz
czterdzieści 312 forty
piosenkarz 34 singer <piosenka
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
procesor 73 processor (in a computer)
niniejszy 101 this, the present (in documents)
odzywać 45 (się) to speak, to speak up; to get in touch <odezwać =odezwać
obiektywny 3 objective
zawalić 38 to mess up, to fail; (się) to collapse <walić =zawalać
przyrost 88 increase, growth <przyrosnąć
moduł 35 module
bezsensowny 0 senseless, pointless <bezsens
kabaret 9 cabaret, comedy show
beczka 6 barrel, cask
pokochać 27 to come to love, to fall in love with <kochać =kochać
stabilność 11 stability <stabilny
izolacja 2 isolation; insulation <izolować
nagrodzić 43 to reward, give a prize to <nagroda =nagradzać
satelitarny 0 satellite <satelita
szczepienie 1 vaccination <szczepić
kanadyjski 12 Canadian <Kanada
zrównoważyć 16 to balance, to offset <równoważyć =równoważyć
fort 9 fort
deficyt 9 deficit, shortage
nieprzyjemny 3 unpleasant <przyjemny
czekoladowy 0 chocolate (as in chocolate cake) <czekolada
ściek 14 drain, sewer; sewage (in the plural) <ściekać
zaszczyt 9 honour, privilege
strzec 512 to guard, to protect; (się) to beware (of)
zarządzenie 1 order, ordinance <zarządzić
Indonezja 2 Indonesia
jazz 4 jazz
pożyczyć 16 to lend; to borrow (from: od) =pożyczać
ekologia 2 ecology, environmentalism
obniżać 5 to lower, reduce <obniżyć =obniżyć
poprzednik 17 predecessor <poprzedni
koza 184 goat
zmieścić 309 to fit in, to find room for; (się) to fit <mieścić =mieścić
jądro 127 nucleus, core; testicle
uprzedzenie 1 prejudice; advance warning <uprzedzić
meczet 9 mosque
spożycie 20 consumption <spożyć
przeciwdziałać 13 to counteract, to prevent <działać
autobusowy 0 bus (as in bus stop) <autobus
hejt 9 online hate, abuse
słowiański 12 Slavic, Slavonic <Słowianin
ogrzewanie 1 heating <ogrzewać
wariat 40 madman, lunatic
postanawiać 102 to decide, to resolve <postanowić =postanowić
Hiszpan 388 Spaniard <Hiszpania
Pacyfik 14 the Pacific
import 9 import, imports
uniwersytecki 12 university- <uniwersytet
fatalny 3 awful, disastrous, ill-fated
ludobójstwo 15 genocide <lud
kliniczny 0 clinical <klinika
rekonstrukcja 2 reconstruction, re-enactment; reshuffle <rekonstruować
rekrutacja 2 recruitment, admissions <rekrutować
piersiowy 0 chest, breast; (klatka piersiowa) rib cage <pierś
litewski 12 Lithuanian <Litwa
powtórka 6 repeat, replay; revision (for a test) <powtórzyć
socjalista 54 socialist <socjalizm
ignorancja 2 ignorance
ekstraklasa 7 top division, premier league (in sport) <klasa
zmaganie 1 struggle <zmagać
służbowy 0 business-, work-, official <służba
udowadniać 13 to prove <udowodnić =udowodnić
Magda 26 a first name
częściowy 0 partial <część
dinozaur 165 dinosaur
wdzięczność 11 gratitude <wdzięczny
chłodny 3 cool, chilly <chłód
Małopolska 631 Lesser Poland (the region around Kraków)
przyzwoity 112 decent, respectable
jesienny 0 autumn-, autumnal <jesień
ateista 54 atheist <ateizm
dyrekcja 2 management, head office <dyrektor
ranić 143 to wound, to injure, to hurt <rana =zranić
gapić 142 (się) to stare, to gape (at: na)
koncertowy 0 concert- <koncert
wypad 24 short trip, outing; raid, sortie <wypaść
rozrywkowy 0 entertainment, light; fun-loving <rozrywka
magnetyczny 0 magnetic <magnes
zadecydować 64 to decide, to determine <decydować =decydować
startowy 0 starting, initial; launch- <start
aukcja 2 auction
błękitny 3 sky-blue, light blue <błękit
Macedonia 2 Macedonia
płomień 86 flame
dopuszczalny 0 acceptable, permissible <dopuszczać
wytłumaczenie 1 explanation <wytłumaczyć
rozpowszechniać 5 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
Abraham 42 Abraham (in the Bible); a man’s name
koncentrować 32 to focus; (się) to concentrate (on: na) =skoncentrować
wyrównać 27 to level, to even out; to equalise <równać =wyrównywać
zbawić 41 to save, to redeem =zbawiać
półfinał 35 semi-final <finał
sejmowy 0 of the Sejm, parliamentary <sejm
niepodległy 72 independent, sovereign <podległy
wyczuć 175 to sense, to feel, to detect <czuć =wyczuwać
razić 219 to dazzle; to offend, to jar
reżyseria 2 directing, direction (of a film) <reżyser
spód 51 bottom, underside <pod
cover 25 cover (version of a song)
liniowy 0 linear; flat-rate (tax) <linia
demo 357 demo (recording or version)
konsultant 40 consultant, adviser <konsultować
wytworzyć 150 to produce, to make, to generate <tworzyć =wytwarzać
długotrwały 72 long-lasting, prolonged <trwały
zagłębie 56 coalfield, mining region, basin
podatny 3 susceptible, prone (to: na)
zużycie 20 consumption; wear <zużyć
oświecić 57 to enlighten; to light up <świecić =oświecać
ochotnik 17 volunteer <ochota
krzyżowy 0 cross, of the Cross; crusading <krzyż
jedenaście 122 eleven
wcisnąć 177 to press, to push in, to squeeze in <cisnąć =wciskać
Danka 6 a woman’s name (short for Danuta)
następstwo 15 consequence, result <nastąpić
klikać 45 to click =kliknąć
pieróg 451 filled dumpling (as in pierogi)
Bartosz 58 a man’s name
mocz 76 urine
odsunąć 110 to move away, to push aside <sunąć =odsuwać
narysować 8 to draw <rysować =rysować
porcja 2 portion, helping
rap 4 rap (music)
lotnictwo 15 aviation; air force <lotnik
odnowić 138 to renew, to renovate <nowy =odnawiać
pogarda 26 contempt, scorn <pogardzić
gładki 115 smooth, even; plain (unpatterned)
patologia 2 pathology; (social) dysfunction
awaryjny 0 emergency (as in exit), backup <awaria
skutkować 131 to result (in), to have an effect <skutek =poskutkować
dyrektywa 7 directive
trop 4 trail, track; clue, lead
proszek 23 powder <proch
mianować 10 to appoint, name (to a post) <miano
rozproszyć 16 to scatter, to disperse; to distract =rozpraszać
diecezja 2 diocese
cesarski 12 imperial, emperor’s; caesarean <cesarz
Ateny 100 Athens
hamować 10 to brake; to hold back, to inhibit =zahamować
zastrzeżenie 1 reservation, objection <zastrzec
nacjonalistyczny 0 nationalist, nationalistic <nacjonalista
lewacki 12 leftist, far-left (disparaging) <lewak
piętnaście 122 fifteen
zapoczątkować 8 to start, to initiate <początek =zapoczątkowywać
informator 33 informer, informant; guide (a booklet) <informować
zawiadomić 41 to inform, to notify <wiadomy =zawiadamiać
Tatry 100 the Tatra Mountains, the Tatras
szkic 59 sketch, draft, outline
faktura 21 invoice; texture
kusić 194 to tempt =skusić
dostępność 11 availability, accessibility <dostępny
doktryna 7 doctrine
sprawdzian 4 (school) test, check <sprawdzić
odwiedziny 100 visit, visiting <odwiedzić
posprzątać 27 to tidy up, to clean up <sprzątać =sprzątać
rozczarowanie 1 disappointment <rozczarować
konserwatysta 54 conservative (a person) <konserwatyzm
białoruski 12 Belarusian <Białoruś
poślubić 41 to marry, to wed <ślub =poślubiać
hall 44 hall, lobby
chudy 238 thin; lean, low-fat
Konrad 129 a man’s name
getto 125 ghetto
sowa 70 owl
Gorzów 169 Gorzów (a city)
wznowić 138 to resume, to renew <nowy =wznawiać
skoncentrować 8 to concentrate, to focus <koncentrować =koncentrować
piramida 26 pyramid
przewoźnik 17 carrier, transport company, haulier <przewozić
wskazanie 1 indication <wskazać
gościnny 3 hospitable; guest- (as in guest room) <gość
gwiezdny 0 star-, stellar, starry <gwiazda
zaopatrzenie 1 supply, provision <zaopatrzyć
podziw 4 admiration <podziwiać
cechować 32 to characterise, to mark <cecha
powolny 3 slow <powoli
gadżet 9 gadget
widnieć 547 to be visible, to appear <widny
słownictwo 15 vocabulary <słowo
Singapur 25 Singapore
sprzeczność 11 contradiction, conflict <sprzeczny
herb 4 coat of arms
wypalić 38 to burn out; to smoke; to fire (a gun) <palić =wypalać
spiskowy 0 conspiracy, conspiratorial <spisek
specjalistyczny 0 specialist, specialised <specjalista
deser 25 dessert
wędrówka 6 hike, trek, wandering <wędrować
słup 69 post, pillar
wieczorny 0 evening- <wieczór
premia 2 bonus (extra pay)
higiena 7 hygiene
świetlny 0 light (signal, year), of light <światło
uboczny 0 side- (as in side effect), secondary <bok
kopiować 10 to copy <kopia =skopiować
jacht 9 yacht
pomalować 8 to paint <malować =malować
zastępczy 28 substitute, replacement; foster (family) <zastępować
pięść 11 fist
członkostwo 15 membership <członek
statut 9 charter, articles of association
sweter 517 jumper, sweater
odporny 3 resistant, immune (to: na)
pochować 27 to bury; to hide away <chować =chować
przywitać 27 to welcome, to greet; (się) to say hello <witać =witać
rozpowszechnić 39 to spread, to popularise, to distribute <powszechny =rozpowszechniać
spam 4 spam (junk email)
Szkocja 2 Scotland
uniemożliwiać 13 to make impossible, to prevent <uniemożliwić =uniemożliwić
korespondencja 2 correspondence, letters <korespondować
odnotować 8 to note, to record <notować =odnotowywać
filozoficzny 0 philosophical <filozofia
konsumpcja 2 consumption <konsumować
patriarcha 446 patriarch
Armenia 2 Armenia
skojarzenie 1 association (of ideas) <skojarzyć
ruchomy 0 moving, movable, mobile <ruch
proch 78 dust; gunpowder
ojczysty 62 native (land, language) <ojciec
zapasowy 0 spare, reserve, backup <zapas
pożywienie 1 food, nourishment <żywić
niedostępny 3 inaccessible, unavailable <dostępny
motyl 249 butterfly
zasiłek 23 benefit, allowance (from the state) <zasilić
ucierpieć 538 to suffer, to be harmed <cierpieć =cierpieć
niedobór 67 shortage, deficiency
zagubić 41 to lose, to mislay; (się) to get lost <gubić =gubić
taneczny 0 dance-, dancing <taniec
ważność 11 importance; validity <ważny
promocyjny 0 promotional, special-offer <promocja
wliczać 47 to include, to count in <wliczyć =wliczyć
dron 126 drone
dyktator 33 dictator
szachy 93 chess
oświetlenie 1 lighting <oświetlić
indeks 4 index; student’s record book
mazurski 12 of Masuria (the lake region) <Mazury
zbrodniarz 34 criminal (guilty of a serious crime) <zbrodnia
kuzynka 6 cousin (a woman) <kuzyn
Zygmunt 295 a man’s name
solowy 0 solo <solo
samopoczucie 20 mood, how one feels, well-being <poczucie
bagaż 76 luggage, baggage
rozpacz 84 despair
godzinny 0 hour-long, one-hour <godzina
stos 4 pile, heap, stack
hipoteza 7 hypothesis
skłonić 87 to induce, to prompt, to persuade =skłaniać
półwysep 490 peninsula <wyspa
niewolnictwo 15 slavery <niewolnik
wuj 98 uncle
koc 171 blanket
teczka 6 briefcase; folder, file <teka
skłonny 3 inclined, willing, prone (to: do) <skłonić
order 25 medal, order (a decoration)
przejściowy 0 temporary, transitional <przejście
kosztowny 3 expensive, costly <koszt
interpretować 10 to interpret =zinterpretować
komp 82 computer (informal) <komputer
legion 4 legion
przestrzenny 0 spatial, three-dimensional <przestrzeń
gigant 40 giant
członkini 240 member (a woman) <członek
wiceprezydent 40 vice-president; deputy mayor <prezydent
dekret 9 decree
lunch 59 lunch
spowiedź 152 confession (in church) <spowiadać
zabezpieczać 5 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć
złośliwy 31 malicious, spiteful; malignant <złość
dwudziesty 62 twentieth <dwadzieścia
niewygodny 3 uncomfortable; inconvenient, awkward <wygodny
celowy 0 deliberate, intentional <cel
apelować 103 to appeal (to: do, for: o) <apel =zaapelować
usprawiedliwiać 5 to justify, to excuse <usprawiedliwić =usprawiedliwić
widownia 30 audience; auditorium <widz
pobór 67 conscription; collection (of tolls); intake <pobrać
łysy 0 bald
wypożyczyć 16 to borrow, to hire; to lend out <pożyczyć =wypożyczać
wnioskować 32 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować
dywizja 2 division (of an army)
guz 126 bump, lump, tumour
wiać 546 to blow (of the wind) =powiać
krwawić 142 to bleed <krew
rozpad 24 break-up, disintegration, decay <rozpaść
odżywiać 5 to nourish; (się) to eat (well, badly) <odżywić =odżywić
remis 4 draw, tie (in sport)
Szwed 302 Swede <Szwecja
zadłużenie 1 debt <zadłużyć
delta 18 delta (river mouth or Greek letter)
rumuński 12 Romanian <Rumunia
kreować 10 to create, shape =wykreować
rehabilitacja 2 rehabilitation, physiotherapy <rehabilitować
imigracja 2 immigration <imigrować
zażądać 83 to demand <żądać =żądać
gruz 4 rubble, debris
komunikować 32 to communicate, to announce =zakomunikować
Bośnia 30 Bosnia
generator 73 generator <generować
odtworzyć 150 to recreate, to restore; to play back <tworzyć =odtwarzać
wulkan 4 volcano
banknot 9 banknote
skrzywdzić 43 to harm, to hurt, to wrong <krzywdzić =krzywdzić
impuls 4 impulse, stimulus
umysłowy 0 mental, intellectual <umysł
supermarket 9 supermarket
powierzyć 16 to entrust <wierzyć =powierzać
tweetować 103 to tweet <tweet =zatweetować
wyczerpać 176 to exhaust, to use up <czerpać =wyczerpywać
zakonnica 29 nun <zakonnik
atom 4 atom
psychiatryczny 0 psychiatric <psychiatria
uprościć 61 to simplify <prosty =upraszczać
dziad 366 (rude) old man; beggar; grandfather
chwilka 6 a moment, a second <chwila
hierarchia 2 hierarchy
machać 13 to wave =machnąć
wpływowy 31 influential <wpływ
odzwierciedlać 5 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pionowy 0 vertical, upright <pion
tarnowski 12 of Tarnów <Tarnów
kratka 6 check (pattern), grid; grating <krata
fioletowy 0 purple, violet <fiolet
bezwzględny 3 ruthless; absolute <względny
prom 4 ferry; (space) shuttle
błona 7 membrane, film
dochodowy 0 income (as in income tax); profitable <dochód
inwestycyjny 0 investment- <inwestycja
jawny 3 open, public, not secret
cera 21 complexion, skin (of the face)
zaspokoić 153 to satisfy, to meet (a need) <spokój =zaspokajać
trylogia 2 trilogy
pszczoła 488 bee
urodzinowy 0 birthday- <urodziny
rata 18 instalment
motywować 10 to motivate; to justify <motyw =zmotywować
zignorować 8 to ignore <ignorować =ignorować
prefektura 21 prefecture
samobójczy 28 suicidal, suicide <samobójca
preferować 10 to prefer
nuda 26 boredom; bore (a person)
personalny 0 personal; personnel, staff
rywalizować 32 to compete (with: z) <rywal
prowokować 10 to provoke =sprowokować
grubość 11 thickness <gruby
ryzykowny 3 risky <ryzyko
optymizm 4 optimism
swoisty 62 distinctive, peculiar; a kind of <swój
ordynacja 2 (electoral) law, (tax) code
odbudować 8 to rebuild, to restore <budować =odbudowywać
londyński 12 London, of London <Londyn
sedno 15 heart (of the matter), crux, essence
brew 338 eyebrow
informatyczny 0 IT-, computing- <informatyka
klip 4 clip, music video
zmęczenie 1 tiredness <zmęczyć
tancerz 34 dancer <taniec
hormon 4 hormone
losowy 0 random, chance <los
rzeź 204 slaughter, massacre
szwajcarski 12 Swiss <Szwajcaria
latarnia 30 street lamp, lantern; lighthouse
gwardia 2 guard (a military unit)
parafialny 0 parish (church, priest) <parafia
szambo 15 cesspit, septic tank
pułk 14 regiment
koszykówka 6 basketball <koszyk
klasowy 0 class- (at school or in society) <klasa
wykroczenie 1 minor offence
zgodność 11 agreement, conformity, compatibility <zgodny
Jadwiga 49 a woman’s name
ekscytować 245 to excite; (się) to get excited =podekscytować
skupienie 1 concentration, focus <skupić
podekscytować 8 to excite <ekscytować =ekscytować
kwitnąć 270 to bloom, flower; to flourish =zakwitnąć
sympatyczny 3 nice, likeable <sympatia
Madagaskar 25 Madagascar
zaniedbać 27 to neglect <dbać =zaniedbywać
terenowy 0 off-road; field-, local <teren
załatwiać 5 to arrange, to deal with, to sort out <załatwić =załatwić
obejście 20 way round, workaround <obejść
bombardować 10 to bomb, to bombard <bomba =zbombardować
batalion 4 battalion
coroczny 0 annual, yearly <rok
dziennikarski 12 journalistic, journalist’s <dziennikarz
kask 14 helmet
Bałtyk 14 the Baltic (Sea)
Oskar 104 a man’s name
kurator 33 guardian, probation officer; curator
przytulić 38 to hug, to cuddle, to hold close <tulić =przytulać
fenomen 4 phenomenon, marvel
profesjonalista 54 professional, expert <profesjonalny
rozdanie 1 deal (of cards); award ceremony <rozdać
losować 172 to draw (lots), pick at random <los =wylosować
niejaki 12 a certain, one (before a name) <jaki
rzetelny 3 reliable, conscientious, honest
kreatywność 11 creativity <kreatywny
dobór 67 selection, choice <dobrać
design 4 design (of objects, interiors)
troszczyć 66 (się) to care (for: o), to look after <troska =zatroszczyć
przedłużenie 1 extension <przedłużyć
radar 25 radar
sporządzić 43 to draw up, to prepare, to make =sporządzać
naciskać 5 to press; to put pressure on <cisnąć =nacisnąć
marketingowy 0 marketing <marketing
roślinny 0 plant, vegetable, plant-based <roślina
uzupełnienie 1 supplement, addition <uzupełnić
Oświęcim 213 Oświęcim (site of the Auschwitz camp)
wielkanocny 0 Easter- <Wielkanoc
aktywista 54 activist <aktywny
podpalić 38 to set fire to, to set alight <palić =podpalać
głowica 29 warhead; head (of a machine) <głowa
narażać 5 to expose (to: na), put at risk <narazić =narazić
sztywny 3 stiff, rigid
komfort 9 comfort
obraźliwy 31 offensive, insulting <obrazić
spieszyć 645 (się) to hurry <pieszy =pospieszyć
propagandowy 0 propaganda, propagandist <propaganda
cofać 13 to move back, to reverse; (się) to step back <cofnąć =cofnąć
kombinować 63 to scheme, to wangle; to combine =skombinować
nadzorczy 28 supervisory <nadzór
uczęszczać 5 to attend (a school, a course) <częsty
podporządkować 8 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać
architektoniczny 0 architectural <architektura
rekomendacja 2 recommendation <rekomendować
wrażliwość 11 sensitivity <wrażliwy
górnictwo 15 mining <górnik
zdobić 575 to decorate, to adorn =ozdobić
tango 50 tango
doświadczać 5 to experience, to undergo <doświadczyć =doświadczyć
biodro 127 hip
sztandar 25 banner, flag
parodia 2 parody
dynamiczny 3 dynamic <dynamika
pula 2 pool, pot (of money, prizes)
kwadrat 9 square
tabliczka 6 plaque, small sign; bar (of chocolate) <tablica
opiekuńczy 28 caring, protective; welfare (state) <opiekun
zaoszczędzić 43 to save (money, time) <oszczędzić =oszczędzać
opodatkowanie 1 taxation <opodatkować
Rita 18 a woman’s name
odgłos 4 sound, noise <głos
pokarm 4 food, nourishment; breast milk <karmić
obyczaj 59 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 19 psyche, mind
mag 132 sorcerer, wizard
Damian 42 a man’s name
celebryta 106 celebrity
powiększać 5 to enlarge, to increase <powiększyć =powiększyć
sensowny 3 sensible, reasonable, meaningful <sens
przykładowy 0 sample, given as an example <przykład
rabat 9 discount
niepewny 3 uncertain, unsure <pewny
boks 4 boxing; stall, cubicle
magister 414 holder of a master’s degree
pociągać 5 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć
sobotni 79 Saturday <sobota
wspólnik 17 business partner; accomplice <wspólny
kaliber 391 calibre
ziemny 0 earth, ground; natural (gas) <ziemia
poszerzyć 16 to widen, to broaden, to expand <szeroki =poszerzać
Borys 42 a man’s name
szlachta 18 the nobility
kończyna 7 limb <koniec
adopcja 2 adoption <adoptować
dylemat 9 dilemma
czterdziesty 62 fortieth <czterdzieści
zerwanie 1 breaking off, break-up <zerwać
licznik 22 meter, counter; numerator <liczyć
koncentracyjny 0 concentration- (of a camp) <koncentracja
rozprzestrzeniać 5 to spread <rozprzestrzenić =rozprzestrzenić
kilo 55 kilo <kilogram
troje 226 three (children, or a mixed group)
prymitywny 3 primitive, crude
koktajl 44 cocktail; milkshake, smoothie
zatruć 120 to poison, to contaminate <truć =zatruwać
zaniepokoić 153 to worry, to alarm <niepokoić =niepokoić
zmartwienie 1 worry <zmartwić
archeologiczny 0 archaeological <archeologia
pointa 18 punchline, point (of a story)
poszanowanie 1 respect <szanować
kukurydza 206 maize, sweetcorn
zakłócenie 1 disturbance, interference <zakłócić
burak 235 beetroot; (insulting) yokel, lout
talk 14 talc, talcum powder
równanie 1 equation <równać
namalować 8 to paint (a picture) <malować =malować
niewidzialny 0 invisible <widzialny
fryzjer 33 hairdresser, barber
monopol 44 monopoly
nadzorować 10 to supervise, oversee <nadzór
odsłonić 210 to uncover, to reveal, to unveil =odsłaniać
uzbrojenie 1 arms, armament <uzbroić
godzić 378 to reconcile; (się) to agree (to: na) =pogodzić
pogarszać 13 to make worse; (się) to get worse <pogorszyć =pogorszyć
fikcyjny 0 fictional, fictitious <fikcja
zachwycać 13 to delight; (się) to rave about =zachwycić
ubóstwo 15 poverty <ubogi
wyprzedzać 5 to overtake; to be ahead of <wyprzedzić =wyprzedzić
wydawniczy 28 publishing, publisher’s <wydawnictwo
długoterminowy 0 long-term <termin
pluć 164 to spit =plunąć
fanatyk 17 fanatic
szczęka 19 jaw
autentyczny 3 authentic, genuine
osiedlić 227 (się) to settle =osiedlać
rozstrzygnąć 116 to settle, to decide, to resolve =rozstrzygać
szata 18 robe, garment
dojrzeć 627 to ripen, to mature; to catch sight of =dojrzewać
buzia 30 (affectionate) face, mouth; kiss
odsłona 7 new version; page view; scene (of a play) <odsłonić
pseudo 55 nickname, alias; pseudo-, sham <pseudonim
gejowski 12 gay <gej
nieoficjalny 0 unofficial, informal <oficjalny
analityk 17 analyst <analiza
anglojęzyczny 0 English-speaking, English-language <język
Zabrze 94 Zabrze (a city in Silesia)
subtelny 3 subtle, delicate
rozważanie 1 consideration <rozważać
odczyt 9 reading (of a meter); lecture, talk <odczytać
wyczuwać 47 to sense, to feel, to detect <wyczuć =wyczuć
wyczucie 20 feel, sense, tact <wyczuć
operować 10 to operate (on) =zoperować
turbo 55 turbo, turbocharger
jednorazowy 0 disposable, single-use; one-off <raz
norweski 12 Norwegian <Norwegia
takowy 0 such, such a one (formal) <taki
kaseta 18 cassette, tape
więzienny 0 prison- <więzienie
menadżer 104 manager
blondynka 6 blonde, fair-haired woman <blondyn
identyfikować 10 to identify =zidentyfikować
zmodyfikować 8 to modify <modyfikować =modyfikować
rozumować 103 to reason <rozum
pośredni 79 indirect; intermediate <średni
nuta 18 note (in music); hint, touch
ocieplić 227 to warm; to insulate <ciepły =ocieplać
studnia 30 well (for water)
nieistotny 3 unimportant, irrelevant <istotny
nadmiar 25 excess, surplus <miara
podróżnik 17 traveller, explorer <podróż
pomocniczy 28 auxiliary, ancillary <pomocnik
zweryfikować 8 to verify <weryfikować =weryfikować
systematyczny 3 systematic, regular <system
łyżka 6 spoon
wyciek 14 leak, spill <wyciec
zwycięski 12 victorious, winning <zwycięzca
Nepal 44 Nepal
miska 6 bowl <misa
rakietowy 0 rocket, missile <rakieta
cukierek 189 a sweet, a piece of candy <cukier
odróżniać 13 to distinguish, to tell apart <odróżnić =odróżnić
polepszyć 16 to improve <lepszy =polepszać
wychowawczy 28 educational, of upbringing; childcare (leave) <wychować
perfekcyjny 3 perfect, flawless <perfekcja
fanka 6 fan (a woman) <fan
ozdobny 3 decorative, ornamental <ozdoba
truć 222 to poison =otruć
wahanie 1 hesitation; fluctuation <wahać
zarezerwować 8 to book, to reserve <rezerwować =rezerwować
poprawność 11 correctness <poprawny
skarpetka 6 sock <skarpeta
okrążyć 16 to circle, go round <krążyć =okrążać
obliczać 5 to calculate, work out <obliczyć =obliczyć
przymus 4 compulsion <musieć
dynamika 19 dynamics
autonomia 2 autonomy
brud 24 dirt
wygnać 27 to banish, drive out <gnać =wyganiać
walnąć 116 to hit, to bang, to whack <walić =walić
mąka 19 flour
narta 18 ski
okupować 10 to occupy
dojrzewać 13 to ripen, to mature <dojrzeć =dojrzeć
sformułowanie 1 wording, phrase <sformułować
kontaktować 32 to put in touch; (się) to get in touch =skontaktować
opracowywać 46 to work out, to develop, to draw up <opracować =opracować
wciskać 5 to press, to push in, to squeeze in <wcisnąć =wcisnąć
zupełny 3 complete, total
wypowiedzenie 1 notice (ending a contract) <wypowiedzieć
koszyk 22 basket <kosz
przeciwdziałanie 1 counteraction <przeciwdziałać
ława 7 bench; coffee table
skraść 297 to steal <kraść =kraść
zdziwienie 1 surprise, astonishment <zdziwić
ocieplenie 1 warming; insulation <ocieplić
rozmieścić 61 to place, distribute <mieścić =rozmieszczać
portugalski 12 Portuguese <Portugalia
animować 155 to animate
koperta 18 envelope
zabudować 8 to build on, to develop; to build in <budować =zabudowywać
zasugerować 8 to suggest, to hint <sugerować =sugerować
ochronić 87 to protect (from: przed) <chronić =chronić
zając 566 hare
wielokrotny 0 multiple, repeated
krzywdzić 97 to harm, to hurt, to wrong =skrzywdzić
ukształtować 8 to shape, form <kształtować =kształtować
zamontować 8 to install, to fit, to mount <montować =montować
formować 10 to form, to shape <forma =uformować
krata 18 bars, grating; check (pattern)
zaćmić 39 to eclipse, outshine =zaćmiewać
narzekanie 1 complaining <narzekać
zadeklarować 8 to declare, to pledge <deklarować =deklarować
zabrzmieć 666 to sound, to ring out <brzmieć =brzmieć
luksus 4 luxury
przewozić 219 to transport <wozić =przewieźć
losowanie 1 draw (of lots, a lottery) <losować
wygoda 85 comfort, convenience
rozumowanie 1 reasoning <rozumować
zmartwychwstać 290 to rise from the dead <wstać
zniżka 6 discount, reduction <zniżyć
przesuwać 5 to move, to shift; to postpone <przesunąć =przesunąć
wymierzyć 16 to measure out; to aim <mierzyć =wymierzać
zaćmienie 1 eclipse <zaćmić
ucieszyć 304 to please, to delight; (się) to be glad <cieszyć =cieszyć
sąsiadka 6 neighbour (woman) <sąsiad
wdrażać 5 to implement, to put into practice <wdrożyć =wdrożyć
pudło 108 box; (at shooting) a miss
wystrzelić 38 to fire, to shoot; to launch <strzelić =wystrzeliwać
garnek 36 pot, saucepan
odtwarzać 5 to recreate, to restore; to play back <odtworzyć =odtworzyć
eliminować 10 to eliminate, to get rid of =wyeliminować
oszczędzić 43 to save; to spare =oszczędzać
wkraczać 13 to enter, to march in, to step in <wkroczyć =wkroczyć
kurczę 196 chick, chicken <kura
zdominować 8 to dominate, to prevail <dominować =dominować
bójka 6 fight, brawl <bić
usprawiedliwienie 1 excuse; note (for school) <usprawiedliwić
pocieszenie 1 consolation <pocieszyć
przegapić 41 to miss, to overlook <gapić =przegapiać
złudzenie 1 illusion <łudzić
uspokajać 13 to calm (down) <uspokoić =uspokoić
zbawienie 1 salvation <zbawić
koncentracja 2 concentration <koncentrować
okrążenie 1 lap <okrążyć
udokumentować 8 to document <dokumentować =dokumentować
ozdobić 689 to decorate, to adorn <zdobić =zdobić
wykopać 176 to dig up, to dig out <kopać =kopać
pomarańcza 206 orange (the fruit)
Zofia 2 a first name
dwieście 605 two hundred
zbroić 651 to arm <broń =uzbroić
skrytykować 8 to criticise <krytykować =krytykować
wydobywać 5 to extract, to get out; to mine <wydobyć =wydobyć
truskawka 6 strawberry
kapusta 200 cabbage
skonstruować 8 to construct <konstruować =konstruować
pianino 15 (upright) piano
pośrednik 17 middleman, agent
parasol 105 umbrella, sunshade
Mazowsze 94 Mazovia (the region around Warsaw)
zawołać 27 to call, to shout <wołać =wołać
wyskakiwać 215 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć
wyruszać 118 to set off, to set out <wyruszyć =wyruszyć
oblężenie 1 siege
Rzymianin 145 Roman
trzynaście 122 thirteen
odznaczenie 1 decoration, medal <odznaczyć
nadgarstek 36 wrist <garść
cytryna 7 lemon
skarżyć 71 to sue; (się) to complain <skarga =zaskarżyć
zintegrować 8 to integrate <integrować =integrować
spostrzec 622 to notice, spot =spostrzegać
skłaniać 13 to induce, to prompt, to persuade <skłonić =skłonić
potępiać 5 to condemn <potępić =potępić
adoptować 10 to adopt (a child, an animal)
rozszerzać 5 to widen, to extend, to expand <rozszerzyć =rozszerzyć
darować 63 to give (as a present); to forgive <dar =podarować
przestępczy 28 criminal
spakować 8 to pack, to wrap <pakować =pakować
wyrastać 13 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć
gwałcić 149 to rape =zgwałcić
zburzyć 16 to demolish, to destroy <burzyć =burzyć
wiadro 127 bucket
nadużywać 5 to abuse, misuse <nadużyć =nadużyć
pękać 13 to burst, to crack, to split <pęknąć =pęknąć
odnajdywać 46 to find, to track down, to recover <odnaleźć =odnaleźć
konkurować 32 to compete
glob 4 globe, the Earth
spoglądać 13 to look, to glance (at: na) <oglądać =spojrzeć
urosnąć 308 to grow, to rise, to increase <rosnąć =rosnąć
gwóźdź 616 nail (for a hammer)
zadowolenie 1 satisfaction <zadowolić
przebaczyć 16 to forgive =przebaczać
wycofywać 46 to withdraw, to pull out <wycofać =wycofać
fikcja 2 fiction
przewieźć 217 to transport <wieźć =przewozić
osłabienie 1 weakness, weakening <osłabić
jednoczesny 136 simultaneous <czas
ster 25 rudder, helm
zawiadomienie 1 notice, notification <zawiadomić
przeczuć 175 to sense, have a hunch <czuć =przeczuwać
przeczucie 20 premonition, hunch <przeczuć
przekształcenie 1 transformation <przekształcić
wybaczać 13 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 675 to swear, to vow =przysięgać
zrywać 5 to tear off; to pick; to break up (with: z) <zerwać =zerwać
malina 7 raspberry
przypuścić 61 to suppose; to launch (an attack) <puścić =przypuszczać
wspomóc 682 to support, to aid <pomóc =wspomagać
uświadamiać 5 to make aware; (sobie) to realise <uświadomić =uświadomić
uwalniać 5 to free, to release <uwolnić =uwolnić
objawienie 1 revelation <objawić
uruchamiać 5 to start (up), to launch <uruchomić =uruchomić
powitanie 1 welcome, greeting <powitać
uporządkować 8 to tidy, to put in order <porządkować =porządkować
wędrować 32 to wander, to hike =powędrować
posunięcie 20 move <posunąć
rozliczenie 1 settlement (of accounts) <rozliczyć
zredukować 8 to reduce <redukować =redukować
Słowianin 145 a Slav
skierowanie 1 referral <skierować
stopniowy 0 gradual <stopień
widelec 256 fork <widły
paka 19 crate; (slang) gang, jail
urządzać 5 to furnish, to arrange, to organise <urządzić =urządzić
gubić 128 to lose, to mislay; (się) to get lost =zagubić
zakląć 694 to swear; to cast a spell on <kląć =kląć
przestraszyć 16 to frighten, to scare; to haunt <straszyć =straszyć
patelnia 30 frying pan
brzoza 184 birch
streścić 61 to summarise <treść =streszczać
zatrucie 20 poisoning <zatruć
urazić 89 to offend, to hurt =urażać
przyzwyczajenie 1 habit <przyzwyczaić
oddychanie 1 breathing <oddychać
ujście 20 mouth (of a river); outlet <ujść
upokorzyć 16 to humiliate <pokora =upokarzać
przebudzić 43 to wake; (się) to wake up <budzić =budzić
zakłócać 5 to disturb, to disrupt <zakłócić =zakłócić
Białorusin 68 a Belarusian <Białoruś
zapomnienie 1 oblivion <zapomnieć
wyszkolić 38 to train, to instruct <szkolić =szkolić
kaszel 394 cough
zaprzyjaźnić 39 (się) to make friends (with: z) <przyjaźnić =przyjaźnić
zaległość 11 something overdue; (plural) backlog <zaległy
chwytać 5 to grab <chwycić =chwycić
wypuszczać 5 to let out, to release; to drop <wypuścić =wypuścić
orientować 63 to orientate; (się) to realise, to work out =zorientować
lewak 17 leftie (disparaging) <lewy
likwidować 10 to close down, to abolish, to get rid of =zlikwidować
słynąć 648 to be famous (for: z)
zgrupować 8 to group, bring together <grupa
zastanowienie 1 reflection, thought <zastanowić
grzać 664 to heat, to warm =ogrzać
ułatwienie 1 convenience, help <ułatwić
uniemożliwić 41 to make impossible, to prevent <niemożliwy =uniemożliwiać
ogrom 4 enormity, vastness
łacina 7 Latin
przejawiać 5 to display, to manifest <jawić =przejawić
zaryzykować 64 to risk, to take a risk <ryzykować =ryzykować
jogurt 9 yoghurt
spostrzeżenie 1 observation <spostrzec
szesnaście 122 sixteen
rozróżnić 39 to distinguish, tell apart <różnić =rozróżniać
szynka 6 ham
nacisnąć 177 to press; to put pressure on <cisnąć =naciskać
utrudnienie 1 difficulty, obstruction <utrudnić
zbliżenie 1 close-up; rapprochement <zbliżyć
zasłaniać 5 to cover, to block (a view) <zasłonić =zasłonić
odzwierciedlić 227 to reflect, to mirror =odzwierciedlać
twór 67 creation, formation <tworzyć
interweniować 32 to intervene
klawisz 48 key (of a keyboard or piano)
równoległy 72 parallel
szampon 4 shampoo
unieważnić 39 to annul, cancel <nieważny =unieważniać
oburzać 113 to outrage; (się) to be outraged <oburzyć =oburzyć
wymuszać 5 to force, to extort <wymusić =wymusić
intelekt 9 intellect
dżem 4 jam
zmartwychwstanie 1 resurrection <zmartwychwstać
zanotować 8 to note down; to record <notować =notować
negocjować 10 to negotiate =wynegocjować
wypracowanie 1 essay, composition (school) <wypracować
pobawić 319 (się) to play (for a while) <bawić =bawić
wyniknąć 683 to result, to follow (from: z) =wynikać
przypuszczenie 1 supposition, guess <przypuścić
uregulować 8 to regulate, to adjust; to settle (a bill) <regulować =regulować
zbroja 158 armour (a suit of) <broń
ozdoba 144 decoration <zdobić
zgrupowanie 1 training camp; grouping <zgrupować
Podlasie 56 Podlasie (a region in the east)
łódka 6 (small) boat <łódź
wyszukać 27 to find, to look up <szukać =wyszukiwać
władać 13 to rule; to have command of (a language)
przeszukać 27 to search (a place) <szukać =przeszukiwać
wybuchać 13 to explode, to erupt, to break out <wybuchnąć =wybuchnąć
rozliczać 5 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć
orzekać 5 to rule, to pronounce (in court) <orzec =orzec
utopić 41 to drown, to sink <topić =topić
oddalać 13 to dismiss (a claim); (się) to move away <oddalić =oddalić
wyżywić 121 to feed, to provide food for <żywić =żywić
rozróżniać 5 to distinguish, tell apart <rozróżnić =rozróżnić
ostrożny 3 careful
wróbel 553 sparrow
ilustrować 10 to illustrate =zilustrować
spłonąć 224 to burn, to blaze, to be on fire <płonąć =płonąć
delfin 82 dolphin
trafienie 1 hit <trafić
łokieć 588 elbow
sprowokować 8 to provoke <prowokować =prowokować
oświecenie 1 enlightenment; the Enlightenment <oświecić
pogorszenie 1 worsening <pogorszyć
poczęcie 20 conception <począć
wpuszczać 47 to let in, to admit <wpuścić =wpuścić
mrok 14 darkness, dusk
skarpeta 18 sock
odżywianie 1 nutrition, diet <odżywiać
posuwać 13 to move, to push along; (się) to advance <posunąć =posunąć
przytulać 5 to hug, to cuddle, to hold close <przytulić =przytulić
odpalać 5 to start (an engine); to fire, to launch <odpalić =odpalić
przeczyć 66 to deny, to contradict =zaprzeczyć
zaginięcie 20 disappearance <zaginąć
chwycić 659 to grab =chwytać
przeszkodzić 139 to get in the way, to prevent <szkodzić =przeszkadzać
gęś 255 goose
przesunięcie 20 shift <przesunąć
sklepik 14 small shop; (school) tuck shop <sklep
natężenie 1 intensity
wynaleźć 655 to invent <znaleźć =wynajdować
cisnąć 626 to press, to pinch
przebudzenie 1 awakening <przebudzić
zróżnicowanie 1 diversity <zróżnicować
wieszać 5 to hang, to hang up (a coat, a picture) =powiesić
pojednać 27 to reconcile; (się) to make peace <jeden
kotlet 236 cutlet, chop
wyemitować 8 to emit; to broadcast; to issue (shares) <emitować =emitować
porywać 5 to kidnap, to hijack; to sweep away; to tear <porwać =porwać
ocalenie 1 rescue, survival <ocalić
montować 10 to install, to fit, to mount =zamontować
szuflada 26 drawer
śmietana 7 cream, sour cream
męka 633 torment
wcielenie 1 incarnation <wcielić
streszczenie 1 summary <streścić
spódnica 29 skirt <spód
sznur 73 rope, string
zaniedbanie 1 neglect <zaniedbać
przybliżenie 1 approximation <przybliżyć
przyspieszać 5 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć
edytować 63 to edit
pożądanie 1 desire, lust <pożądać
mrówka 6 ant
przebaczenie 1 forgiveness <przebaczyć
grzebać 162 to rummage, to poke about; to bury =pogrzebać
konkret 9 hard fact, specific detail
ewakuować 63 to evacuate
żarówka 6 light bulb <żar
dojrzewanie 1 puberty; ripening <dojrzewać
przekształcać 5 to transform, to convert, to turn (into: w) <przekształcić =przekształcić
hodować 10 to breed, to grow =wyhodować
wiewiórka 6 squirrel
serdeczny 3 warm, hearty <serce
rasista 54 racist <rasa
kogut 399 cockerel, rooster
oszacować 8 to estimate, to value <szacować =szacować
zezwalać 13 to permit, to allow <zezwolić =zezwolić
wskoczyć 74 to jump in, hop on <skoczyć =wskakiwać
nieustanny 0 incessant
omówienie 1 discussion <omówić
pocieszać 13 to comfort, to console, to cheer up <pocieszyć =pocieszyć
wypłacać 5 to pay out; to withdraw (cash) <wypłacić =wypłacić
przeziębić 39 (się) to catch a cold =przeziębiać
zaboleć 665 to hurt, to ache <boleć =boleć
egzekwować 10 to enforce =wyegzekwować
Holender 628 Dutchman
pokora 202 humility
sosna 299 pine, pine tree
dostosowywać 46 to adapt, to adjust (to: do) <dostosować =dostosować
nagłośnić 39 to publicise; to amplify <głośny =nagłaśniać
gardzić 151 to despise =wzgardzić
dziedzic 58 heir; squire
wypłacić 57 to pay out; to withdraw (cash) <płacić =wypłacać
poszerzać 5 to widen, to broaden, to expand <poszerzyć =poszerzyć
przewidywanie 1 prediction, forecast <przewidywać
jeż 261 hedgehog
zaklęcie 20 spell <zakląć
peron 4 platform (at a station)
zaświadczyć 74 to testify, certify <świadczyć =zaświadczać
szal 105 shawl, scarf
pojednanie 1 reconciliation <pojednać
rozwalać 13 to wreck, to smash, to knock down <rozwalić =rozwalić
skopiować 8 to copy <kopiować =kopiować
czworo 613 four (children, or a mixed group)
objawiać 13 to reveal; (się) to appear, show itself <objawić =objawić
nazizm 4 Nazism
krwawienie 1 bleeding <krwawić
odzyskiwać 80 to recover, to regain, to get back <odzyskać =odzyskać
prestiż 76 prestige
zakwaterować 8 to accommodate, put up <kwatera
recepcja 2 reception (desk)
pędzić 97 to rush, to drive (cattle) =popędzić
zużywać 5 to use up, to consume; to wear out <zużyć =zużyć
sznurek 36 string, cord <sznur
wyrywać 5 to pull out, to tear out, to snatch <wyrwać =wyrwać
doradzić 139 to advise <radzić =doradzać
marynarz 34 sailor
oświadczać 118 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć
pedagogika 19 pedagogy
przetestować 8 to test <testować =testować
przelecieć 289 to fly over, to fly past <lecieć =przelatywać
przywiązanie 1 attachment <przywiązać
udusić 92 to strangle; (się) to suffocate <dusić =dusić
wiadomy 0 known, certain <wiedzieć
wygnanie 1 exile, banishment <wygnać
nierówny 3 uneven, unequal <równy
uwarunkować 8 to condition, make dependent <warunek
drabina 7 ladder
uszanować 8 to respect; to look after (things) <szanować =szanować
uproszczenie 1 simplification <uprościć
względny 3 relative <wzgląd
dokumentować 10 to document <dokument =udokumentować
zjawić 121 (się) to turn up, to appear <jawić =zjawiać
dech 638 breath
ciec 649 to flow, to leak
pion 4 vertical; department
pęknięcie 20 crack <pęknąć
krzyknąć 229 to shout, to cry out <krzyczeć =krzyczeć
naładować 8 to load; to charge (a battery) <ładować =ładować
zapalać 5 to light, to switch on; to have a smoke <zapalić =zapalić
równouprawnienie 1 equal rights <uprawnienie
przyspieszenie 1 acceleration <przyspieszyć
zaświadczenie 1 certificate <zaświadczyć
zacytować 8 to quote, to cite <cytować =cytować
uzasadniać 5 to justify, to give reasons for <uzasadnić =uzasadnić
zwiedzić 43 to visit, to tour =zwiedzać
powiększenie 1 enlargement <powiększyć
pycha 187 pride, conceit; (food) yum!
olewać 47 to ignore, to not bother with (slang) <olać =olać
wrona 7 crow
zasypiać 45 to fall asleep <zasnąć =zasnąć
samobójca 37 suicide (the person) <zabójca
sprostować 8 to correct, put right <prosty
ściskać 5 to squeeze, to hug <ścisnąć =ścisnąć
przejawić 121 to display, to manifest <jawić =przejawiać
instalować 63 to install =zainstalować
zmotywować 8 to motivate; to justify <motywować =motywować
zakwaterowanie 1 accommodation <zakwaterować
maksimum 52 maximum
osiemnaście 122 eighteen
rozmieszczenie 1 distribution, layout <rozmieścić
ewidentny 0 evident, obvious
sfinansować 8 to finance, to fund <finansować =finansować
wygłaszać 5 to deliver (a speech), to give (a talk) <wygłosić =wygłosić
przeanalizować 8 to analyse <analizować =analizować
schorzenie 1 ailment, condition <chory
marchew 268 carrot, carrots
ocalać 45 to save, rescue <ocalić =ocalić
pogratulować 96 to congratulate <gratulować =gratulować
rozstrzygnięcie 20 decision, outcome <rozstrzygnąć
spacerować 32 to stroll, go for a walk <spacer
mentalny 0 mental
obrzydzić 43 to put (someone) off =obrzydzać
przybliżać 5 to bring closer; to explain, to outline <przybliżyć =przybliżyć
żar 25 glow, heat, embers
wyżywienie 1 board, food <wyżywić
zamiłowanie 1 passion, fondness
opatrzyć 16 to dress (a wound) <patrzeć =opatrywać
osłabiać 5 to weaken <osłabić =osłabić
krawat 203 tie, necktie
przesłuchiwać 80 to question, to interrogate; to listen to <przesłuchać =przesłuchać
wydajny 3 efficient, productive <wydać
zabudowanie 1 building, farm building <zabudować
zakręcić 57 to turn, to spin; to turn off (a tap) <kręcić =kręcić
znieczulić 38 to anaesthetise, numb <czuły =znieczulać
wyczerpywać 174 to exhaust, to use up <wyczerpać =wyczerpać
nieobecny 0 absent <obecny
podkreślenie 1 underlining; emphasis <podkreślić
bocian 82 stork
dyskryminować 172 to discriminate against
rozprzestrzenić 87 to spread <przestrzeń =rozprzestrzeniać
pomodlić 671 (się) to pray <modlić =modlić
fałsz 59 falsehood
rozstrzygać 5 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
nakręcać 47 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić
winogrono 15 grape <wino
plastyka 19 visual arts
izolować 10 to isolate; to insulate
obrzydzenie 1 disgust <obrzydzić
znienawidzić 321 to hate <nienawidzić =nienawidzić
nagradzać 5 to reward, give a prize to <nagrodzić =nagrodzić
znieczulenie 1 anaesthetic <znieczulić
wzniesienie 1 hill, rise <wznieść
gruszka 6 pear <grusza
ocet 434 vinegar
sześćdziesiąt 154 sixty
przebyć 137 to cover (a distance), to go through =przebywać
powtórzenie 1 repetition <powtórzyć
przedłużać 5 to extend, to prolong, to lengthen <przedłużyć =przedłużyć
oszaleć 679 to go wild, to rage; to be mad (about: za) <szaleć =szaleć
aktualizować 10 to update <aktualny =zaktualizować
obciążać 5 to load, burden; to charge <obciążyć =obciążyć
dwunasty 62 twelfth <dwanaście
dziewięćdziesiąty 53 ninetieth <dziewięćdziesiąt
przeziębienie 1 cold (the illness) <przeziębić
czternaście 122 fourteen
rebelia 2 rebellion
siedemnaście 122 seventeen
wieprzowina 7 pork <wieprzowy
trzynasty 62 thirteenth <trzynaście
rozpraszać 5 to scatter, to disperse; to distract <rozproszyć =rozproszyć
dosłowny 3 literal <słowo
zwalczyć 16 to overcome, to beat <walczyć =zwalczać
śliwka 6 plum <śliwa
przeszukiwać 80 to search (a place) <przeszukać =przeszukać
stłumić 41 to suppress, to stifle, to muffle <tłumić =tłumić
płat 203 slice, flake, lobe
krążenie 1 circulation <krążyć
zaczerpnąć 116 to draw, to scoop; to take (a breath) <czerpać =czerpać
stanowczy 28 firm, decisive
groza 184 horror, dread
sprostowanie 1 correction (in print) <sprostować
porazić 89 to paralyse, to shock (electricity) =porażać
odkupienie 1 redemption <odkupić
powikłanie 1 complication
zasłonić 210 to cover, to block (a view) =zasłaniać
wyciec 318 to leak out <ciec =wyciekać
kucyk 258 ponytail; pony
łabędź 208 swan
ochrzcić 305 to baptise <chrzcić =chrzcić
zaopiekować 64 (się) to look after, to take care of <opiekować =opiekować
uzależniać 13 to make dependent; (się) to get addicted <uzależnić =uzależnić
doradzać 13 to advise <doradzić =doradzić
upokorzenie 1 humiliation <upokorzyć
setny 0 hundredth <sto
pozbywać 45 (się) to get rid of <pozbyć =pozbyć
nagłośnienie 1 sound system; publicity <nagłośnić
potoczyć 95 (się) to roll; to go (of events) <toczyć =toczyć
wyemigrować 96 to emigrate <emigrować =emigrować
psychiatria 2 psychiatry
wyczerpanie 1 exhaustion <wyczerpać
zaszczepić 41 to vaccinate; to graft (a plant) <szczepić =szczepić
zakonnik 17 monk <zakon
ogolić 667 to shave <golić =golić
eksplodować 131 to explode
sporządzać 5 to draw up, to prepare, to make <sporządzić =sporządzić
paragon 4 receipt (from a till)
szalik 22 scarf <szal
czarownik 17 wizard, sorcerer <czar
strych 78 attic, loft
podległy 72 subordinate <podlegać
odchylić 38 to tilt back; (się) to deviate =odchylać
jednoczyć 66 to unite, to unify =zjednoczyć
skusić 668 to tempt <kusić =kusić
odpuszczać 45 to let go, to give up; to forgive (sins) <odpuścić =odpuścić
zaliczenie 1 pass, credit (at university) <zaliczyć
udogodnienie 1 amenity, convenience <dogodny
dogadywać 320 (się) to get on (with: z) <dogadać =dogadać
ufundować 8 to fund; to treat (someone to) <fundować =fundować
odlot 9 departure (of a plane), take-off <odlecieć
zwyciężać 13 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
pobyć 216 to be, to stay (for a while) <być
zrzeszenie 1 association
ustanawiać 5 to establish; to set (a record) <ustanowić =ustanowić
urojenie 1 delusion
Słowak 17 a Slovak
sześćdziesiąty 53 sixtieth <sześćdziesiąt
wołowina 7 beef <wołowy
wypromować 8 to promote <promować =promować
zadowalać 13 to satisfy, to please <zadowolić =zadowolić
zrównać 27 to level, to equate; (się) to draw level (with: z) <równać =równać
magnes 4 magnet
zafascynować 8 to fascinate; (się) to be fascinated <fascynować =fascynować
zahamować 8 to brake; to hold back, to inhibit <hamować =hamować
rosół 167 clear chicken soup
trzysta 313 three hundred
modyfikować 10 to modify =zmodyfikować
wybaczenie 1 forgiveness <wybaczyć
poćwiczyć 95 to practise, to exercise, to train <ćwiczyć =ćwiczyć
przyzwyczajać 123 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić
uformować 8 to form, to shape <formować =formować
perfekcja 2 perfection
przetworzyć 150 to process, to convert <tworzyć =przetwarzać
spóźniać 13 (się) to be late (for: na) <spóźnić =spóźnić
rozróżnienie 1 distinction <rozróżnić
przedyskutować 8 to discuss, to debate <dyskutować =dyskutować
edukować 10 to educate
obsłużyć 16 to serve (customers) <służyć =obsługiwać
profesja 2 profession
dogodny 3 convenient, suitable
kroczyć 66 to stride <krok
kran 4 tap
wdzięk 14 charm, grace
komplikować 103 to complicate =skomplikować
sofa 7 sofa, couch
demonstrować 10 to demonstrate =zademonstrować
jedenasty 62 eleventh <jedenaście
genetyka 19 genetics <gen
weryfikować 10 to verify =zweryfikować
łaźnia 30 public baths
widły 652 pitchfork
leń 630 lazy person
transmitować 10 to broadcast, to transmit
ciężarowy 0 for freight <ciężar
objaśnić 39 to explain, clarify <jasny =objaśniać
drzemka 6 nap <drzemać
wiśnia 30 (sour) cherry, cherry tree
zaległy 72 overdue
klasyfikować 10 to classify =sklasyfikować
gromada 26 group, bunch
pozbawiać 5 to deprive (of something) <pozbawić =pozbawić
nieregularny 3 irregular <regularny
konstruować 63 to construct =skonstruować
zaopatrywać 46 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć
wyrównywać 46 to level, to even out; to equalise <wyrównać =wyrównać
wyzwalać 5 to liberate, to free, to release <wyzwolić =wyzwolić
skomponować 8 to compose <komponować =komponować
polepszenie 1 improvement <polepszyć
pożyczać 5 to lend; to borrow (from: od) <pożyczyć =pożyczyć
zawstydzić 43 to put to shame; (się) to feel ashamed <wstydzić =wstydzić
zbrojenie 1 arming; (plural) armaments <zbroić
nawrócenie 1 conversion (religious) <nawrócić
uwarunkowanie 1 condition, conditioning <uwarunkować
kołdra 267 duvet, quilt
wcielać 5 to incorporate; (się) to play (a role) <wcielić =wcielić
odchylenie 1 deviation <odchylić
skracać 5 to shorten, to cut short <skrócić =skrócić
starczać 75 to be enough, to last <starczyć =starczyć
przemieścić 61 to move, to shift <miejsce =przemieszczać
ogrzać 283 to warm, to heat <grzać =ogrzewać
nabywać 5 to acquire, purchase (formal) <nabyć =nabyć
dwukrotny 0 double, twofold
chłód 51 chill, coolness
tarcie 20 friction <trzeć
pożałować 64 to regret, to be sorry (for) <żałować =żałować
sałata 18 lettuce
solidarny 3 loyal to each other, showing solidarity
krawiec 119 tailor
zaspokajać 5 to satisfy, to meet (a need) <zaspokoić =zaspokoić
przeszukanie 1 search <przeszukać
umiarkowanie 1 moderation <umiarkować
redukować 10 to reduce =zredukować
unieważnienie 1 annulment <unieważnić
spierać 45 (się) to argue
pielęgnować 10 to nurse, to tend
nafta 18 paraffin, kerosene
wyłączny 0 exclusive <wyłączyć
wręczać 5 to hand over, to present <wręczyć =wręczyć
wymieszać 27 to mix, to stir <mieszać =mieszać
ulokować 8 to place, to invest <lokować =lokować
komponować 10 to compose =skomponować
ateizm 4 atheism
zażalenie 1 complaint <żal
sierp 69 sickle
upośledzenie 1 disability, impairment
porozumiewać 45 (się) to communicate (with: z) <porozumieć =porozumieć
upokarzać 5 to humiliate <upokorzyć =upokorzyć
jabłoń 133 apple tree <jabłko
wyspecjalizować 8 (się) to specialise (in: w) <specjalizować =specjalizować
objaśnienie 1 explanation <objaśnić
zbytni 79 excessive <zbyt
wyrównanie 1 levelling; equaliser <wyrównać
zwlekać 45 to put off, to delay (with: z) <wlec
otruć 120 to poison <truć =truć
wieprz 261 hog
osłaniać 5 to shield <osłonić =osłonić
wywalać 45 to chuck out; to sack; (się) to fall over <wywalić =wywalić
rozerwać 91 to tear apart; (się) to have some fun <rwać =rozrywać
czarować 32 to cast spells, to charm <czar =oczarować
wypalać 47 to burn out; to smoke; to fire (a gun) <wypalić =wypalić
błękit 9 sky blue
odwieźć 217 to drive (someone) home or back <wieźć =odwozić
zjawiać 102 (się) to turn up, to appear <zjawić =zjawić
odsuwać 47 to move away, to push aside <odsunąć =odsunąć
zaktualizować 8 to update <aktualizować =aktualizować
zinterpretować 8 to interpret <interpretować =interpretować
siedemdziesiąty 53 seventieth <siedemdziesiąt
pięćset 314 five hundred
anonim 4 anonymous letter
wykreować 8 to create, shape <kreować =kreować
zaprogramować 8 to program <programować =programować
nakarmić 41 to feed; to breastfeed <karmić =karmić
aplikować 10 to apply (for: o)
zawieszać 5 to hang up; to suspend <zawiesić =zawiesić
rzeźnik 17 butcher <rzeź
zwątpić 121 to doubt, to have doubts (about: w) <wątpić =wątpić
przebudować 8 to rebuild, to convert <budować =przebudowywać
wyprać 674 to wash (clothes) <prać =prać
grzebień 86 comb
siedemdziesiąt 154 seventy
sygnalizować 10 to signal <sygnał =zasygnalizować
wyhodować 8 to breed, to grow <hodować =hodować
braknąć 658 to be lacking, to run out =zabraknąć
tajemny 3 secret, arcane
osiemdziesiąt 154 eighty
eksploatować 10 to exploit, to run (machines)
uprzedzać 118 to warn (in advance); to forestall <uprzedzić =uprzedzić
fundować 63 to fund; to treat (someone to) =ufundować
odsłaniać 5 to uncover, to reveal, to unveil <odsłonić =odsłonić
świerk 183 spruce
przyłączać 47 to attach, to connect; (się) to join in <przyłączyć =przyłączyć
wór 653 sack
zakwestionować 8 to question, challenge <kwestionować =kwestionować
zbombardować 8 to bomb, to bombard <bombardować =bombardować
przywozić 219 to bring (by car, train, plane) <przywieźć =przywieźć
odnawiać 5 to renew, to renovate <odnowić =odnowić
wielbić 650 to adore, to worship
zatwierdzać 5 to approve, to confirm <zatwierdzić =zatwierdzić
Ruś 233 Rus (the old East Slavic lands)
lotnik 17 airman <lot
krzyżować 10 to cross <skrzyżować =skrzyżować
teka 19 briefcase, portfolio
zaimponować 64 to impress <imponować =imponować
wołowy 0 beef (made of) <wół
oczarować 8 to enchant, to charm <czarować =czarować
żółtko 65 (egg) yolk <żółty
odnotowywać 672 to note, to record <odnotować =odnotować
manifestować 32 to demonstrate, to show =zamanifestować
obalać 5 to overthrow, topple; to refute <obalić =obalić
spocząć 678 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
tulipan 298 tulip
piętnasty 62 fifteenth <piętnaście
rwać 639 to tear, to pluck =porwać
wygenerować 8 to generate, to produce <generować =generować
osiemdziesiąty 53 eightieth <osiemdziesiąt
zaapelować 96 to appeal (to: do, for: o) <apelować =apelować
podążyć 74 to follow, to head (for) <dążyć =podążać
zabawiać 13 to entertain <zabawić =zabawić
wskakiwać 692 to jump in, hop on <wskoczyć =wskoczyć
Helsinki 387 Helsinki
sygnalizacja 2 signalling, signals; traffic lights <sygnalizować
odetchnąć 134 to take a breath; to breathe a sigh of relief <dech =oddychać
archeologia 2 archaeology
zasilić 38 to power, to supply, to feed <siła =zasilać
łudzić 151 to delude; (się) to have illusions
zaprotestować 96 to protest <protestować =protestować
zaskarżyć 16 to challenge (a ruling), to appeal against <skarżyć =skarżyć
powierzać 5 to entrust <powierzyć =powierzyć
blondyn 68 blond man
tysięczny 0 thousandth <tysiąc
zmodernizować 8 to modernise <modernizować =modernizować
bezsens 4 nonsense, pointlessness <sens
sklasyfikować 8 to classify <klasyfikować =klasyfikować
pokłócić 670 (się) to quarrel, argue <kłócić =kłócić
wylosować 8 to draw (lots), pick at random <losować =losować
zmanipulować 8 to manipulate <manipulować =manipulować
skłamać 669 to lie, tell lies <kłamać =kłamać
Himalaje 195 the Himalayas
podpalać 47 to set fire to, to set alight <podpalić =podpalić
integrować 10 to integrate =zintegrować
tożsamy 0 identical <sam
zaniedbywać 156 to neglect <zaniedbać =zaniedbać
wykańczać 5 to finish off; to wear out <wykończyć =wykończyć
narciarz 34 skier <narta
udekorować 8 to decorate <dekorować =dekorować
wazon 4 vase
nieruchomy 0 motionless <ruch
popytać 140 to ask around <pytać
powiadamiać 5 to notify, to inform <powiadomić =powiadomić
konsultować 10 to consult =skonsultować
rekrutować 10 to recruit =zrekrutować
zlecać 5 to commission, to assign, to order (work) <zlecić =zlecić
siedemset 606 seven hundred
dekorować 10 to decorate =udekorować
prawosławie 56 Orthodoxy (Eastern Church) <sława
przechować 27 to store, to keep <chować =przechowywać
porażać 13 to paralyse, to shock (electricity) <porazić =porazić
podwórze 94 yard, courtyard <dwór
zademonstrować 8 to demonstrate <demonstrować =demonstrować
przycisnąć 177 to press (down, against) <cisnąć =przyciskać
opóźniać 5 to delay, to hold up <opóźnić =opóźnić
tkać 317 to weave =utkać
zarażać 13 to infect; (się) to catch (an illness) <zarazić =zarazić
podwyższać 5 to raise, to increase <podwyższyć =podwyższyć
osłonić 210 to shield =osłaniać
uprawniać 113 to entitle, to authorise <uprawnić =uprawnić
mundurek 36 school uniform <mundur
dziewięćdziesiąt 154 ninety
wykreślić 38 to cross out; to plot <kreślić =wykreślać
skonsultować 8 to consult <konsultować =konsultować
formułować 63 to formulate, to word =sformułować
toast 88 toast (to somebody’s health)
rekomendować 10 to recommend =zarekomendować
lokować 10 to place, to invest =ulokować
pobłogosławić 41 to bless <błogosławić =błogosławić
odbudowywać 46 to rebuild, to restore <odbudować =odbudować
wywnioskować 114 to conclude, to infer <wnioskować =wnioskować
pleść 642 to weave, to braid; to babble =zapleść
czterysta 313 four hundred
rozczarowywać 676 to disappoint; (się) to be disappointed <rozczarować =rozczarować
drzemać 697 to doze =zdrzemnąć
wynegocjować 8 to negotiate <negocjować =negocjować
uszkadzać 5 to damage, to injure <uszkodzić =uszkodzić
wliczyć 16 to include, to count in <liczyć =wliczać
upraszczać 13 to simplify <uprościć =uprościć
ocieplać 223 to warm; to insulate <ocieplić =ocieplić
administrować 10 to administer, to manage
przeciekać 113 to leak =przeciec
tknąć 307 to touch (at all)
dziewiętnaście 602 nineteen
ścierać 5 to wipe off, to rub out; to grate <zetrzeć =zetrzeć
dopasowywać 46 to fit, to match, to adjust <dopasować =dopasować
szesnasty 62 sixteenth <szesnaście
widzialny 0 visible <widzieć
polepszać 13 to improve <polepszyć =polepszyć
czternasty 62 fourteenth <czternaście
porządkować 10 to tidy, to put in order <porządek =uporządkować
różnicować 10 to differentiate, to diversify =zróżnicować
uchwalać 47 to pass, to adopt (a law) <uchwalić =uchwalić
upewniać 45 to assure; (się) to make sure <upewnić =upewnić
odrywać 5 to tear off, to tear away <oderwać =oderwać
pozazdrościć 309 to envy, to be jealous of <zazdrościć =zazdrościć
konserwatyzm 4 conservatism
tulić 646 to cuddle =przytulić
fiolet 9 purple, violet
wojować 32 to wage war <wojna
oświetlać 5 to light, to light up, to illuminate <oświetlić =oświetlić
rozśmieszyć 95 to amuse, to make (someone) laugh <śmieszyć =śmieszyć
rozrywać 5 to tear apart <rwać =rozerwać
osiemnasty 62 eighteenth <osiemnaście
pięćdziesiąty 53 fiftieth <pięćdziesiąt
zbyć 137 to brush off; to sell off =zbywać
zaśmiać 323 (się) to laugh, to give a laugh <śmiać =śmiać
asystować 32 to assist
pozywać 47 to sue, to take to court <pozwać =pozwać
skonfrontować 8 to confront, to compare <konfrontować =konfrontować
zrekonstruować 8 to reconstruct <rekonstruować =rekonstruować
wynagradzać 5 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić
zatroszczyć 95 (się) to care (for: o), to look after <troszczyć =troszczyć
zaburzać 13 to disturb, upset <zaburzyć =zaburzyć
uważny 3 attentive, careful <uwaga
nagłaśniać 5 to publicise; to amplify <nagłośnić =nagłośnić
rozbudowywać 46 to extend, to expand, to develop <rozbudować =rozbudować
zatruwać 5 to poison, to contaminate <zatruć =zatruć
redagować 10 to edit =zredagować
wypożyczać 47 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć
poskutkować 96 to work, to have an effect <skutkować =skutkować
upolować 8 to hunt (for: na) <polować =polować
ścisnąć 177 to squeeze <cisnąć =ściskać
sumować 10 to add up <suma =zsumować
wytatuować 114 to tattoo <tatuować =tatuować
nakreślić 38 to sketch, to outline <kreślić =kreślić
równoczesny 136 simultaneous <czas
machnąć 134 to wave <machać =machać
wyciekać 113 to leak out <wyciec =wyciec
zawiadamiać 13 to inform, to notify <zawiadomić =zawiadomić
przedsiębiorczy 28 enterprising
ulotny 3 fleeting
syty 112 full, not hungry any more
rodzony 135 one’s own (brother, mother: by birth) <rodzić
wznawiać 47 to resume, to renew <wznowić =wznowić
zirytować 114 to irritate; (się) to get annoyed <irytować =irytować
posmakować 64 to taste; to be to one’s liking <smakować =smakować
objaśniać 5 to explain, clarify <objaśnić =objaśnić
rezerwować 63 to book, to reserve =zarezerwować
siedemnasty 62 seventeenth <siedemnaście
wieprzowy 0 pork (made of) <wieprz
ubezpieczać 5 to insure <ubezpieczyć =ubezpieczyć
uszyć 120 to sew <szyć =szyć
konsumować 63 to consume =skonsumować
emigrować 131 to emigrate =wyemigrować
osiemset 607 eight hundred
zakwitnąć 315 to come into bloom <kwitnąć =kwitnąć
zombi 581 zombie
wysilać 102 (się) to make an effort <wysilić =wysilić
pospieszyć 95 (się) to hurry <spieszyć =spieszyć
zawahać 83 (się) to hesitate <wahać =wahać
trudnić 660 (się) to do for a living <trud
zilustrować 8 to illustrate <ilustrować =ilustrować
dziewiętnasty 62 nineteenth <dziewiętnaście
ponawiać 47 to renew, to repeat <ponowić =ponowić
oszczędny 3 thrifty, economical
dotować 155 to subsidise
skontrolować 8 to check, to control <kontrolować =kontrolować
zażartować 96 to joke, to be kidding <żartować =żartować
wysłuchiwać 685 to listen to, to hear out <wysłuchać =wysłuchać
sznurówka 6 shoelace <sznurować
wymierzać 5 to measure out; to aim <wymierzyć =wymierzyć
sześćset 314 six hundred
migrować 32 to migrate
śmigło 301 propeller
herbatnik 258 plain biscuit (eaten with tea) <herbata
przystosowywać 46 to adapt, to adjust (to: do) <przystosować =przystosować
żywopłot 9 hedge
powędrować 96 to wander, to hike <wędrować =wędrować
równoważyć 71 to balance, to offset =zrównoważyć
zanieczyszczać 5 to pollute, to contaminate <zanieczyścić =zanieczyścić
wyposażać 47 to equip, to fit out (with: w) <wyposażyć =wyposażyć
wlec 663 to drag
ostatek 36 remnant, the last of
niewątpliwy 31 undoubted <wątpliwy
zniżać 45 to lower <zniżyć =zniżyć
okrążać 13 to circle, go round <okrążyć =okrążyć
wystygnąć 315 to cool down, go cold <stygnąć =stygnąć
delegować 63 to delegate =oddelegować
firanka 6 net curtain <firana
zeżreć 691 to scoff, to gobble up <żreć =żreć
igrać 45 to toy (with), to trifle <gra
obrzydzać 75 to put (someone) off <obrzydzić =obrzydzić
przebaczać 13 to forgive <przebaczyć =przebaczyć
spowiadać 45 to hear confession; (się) to confess =wyspowiadać
przyśnić 322 (się) to appear in a dream <śnić =śnić
gnać 623 to race, rush; to drive (cattle)
śliwa 7 plum tree
modernizować 632 to modernise =zmodernizować
opanowywać 166 to bring under control; to master (a skill) <opanować =opanować
adaptować 10 to adapt, to convert
stygnąć 270 to cool down, go cold =wystygnąć
dystrybuować 172 to distribute
napinać 5 to tighten, tense <napiąć =napiąć
kląć 629 to swear, to curse =zakląć
wysilić 656 (się) to make an effort <siła =wysilać
korespondować 32 to correspond
oddelegować 8 to delegate, to second <delegować =delegować
wściekać 123 (się) to get furious <wściec =wściec
naśladowanie 624 imitation <naśladować
zredagować 8 to edit <redagować =redagować
zadłużać 45 to put into debt; (się) to get into debt <zadłużyć =zadłużyć
sunąć 294 to glide, to slide
przynależny 0 belonging, due <należeć
czołgać 13 (się) to crawl
zderzać 13 (się) to collide, to crash (with: z) <zderzyć =zderzyć
sytuować 10 to situate, to locate =usytuować
obwinić 87 to blame, to accuse (of: o) <wina =obwiniać
wydarzać 75 (się) to happen, to occur <wydarzyć =wydarzyć
lokalizować 10 to locate, to pinpoint =zlokalizować
odchylać 5 to tilt back; (się) to deviate <odchylić =odchylić
zaszokować 114 to shock <szokować =szokować
podporządkowywać 166 to subordinate; (się) to submit, to comply <podporządkować =podporządkować
Galia 2 Gaul
dziewięćset 608 nine hundred
powiać 323 to blow (of the wind) <wiać =wiać
wystrzeliwać 684 to fire, to shoot; to launch <wystrzelić =wystrzelić
chrzcić 625 to baptise =ochrzcić
zaświecić 690 to switch on (a light); to light up <świecić =świecić
niknąć 662 to fade, to disappear =zniknąć
przeczuwać 102 to sense, have a hunch <przeczuć =przeczuć
znieczulać 113 to anaesthetise, numb <znieczulić =znieczulić
scharakteryzować 8 to characterise; (się) to be characterised by <charakteryzować =charakteryzować
wyspowiadać 83 to hear confession; (się) to confess <spowiadać =spowiadać
zbywać 223 to brush off; to sell off <zbyć =zbyć
zatęsknić 322 to start to miss (someone) <tęsknić =tęsknić
zatrząść 680 to shake <trząść =trząść
pogardzać 47 to scorn <pogardzić =pogardzić
przeważyć 95 to tip the balance, to prevail <ważyć =przeważać
zakomunikować 8 to announce, to communicate <komunikować =komunikować
spostrzegać 47 to notice, spot <spostrzec =spostrzec
zastrzegać 102 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec
tytułować 63 to title, to give a title to =zatytułować
buchać 141 to burst out, to belch <buchnąć =buchnąć
zsumować 8 to add up <sumować =sumować
pogardzić 139 to scorn <gardzić =pogardzać
wytrenować 8 to train, to practise; to coach <trenować =trenować
umiejętny 3 skilful <umieć
rezydować 32 to reside
przyciskać 47 to press (down, against) <przycisnąć =przycisnąć
kareta 18 carriage, coach
zdążać 118 to head (for); to make it in time <zdążyć =zdążyć
nakleić 293 to stick on =naklejać
grusza 29 pear tree
ponowić 138 to renew, to repeat <nowy =ponawiać
pojemny 3 capacious, roomy
sprzeczać 75 (się) to bicker
humanistyka 19 the humanities
ciskać 45 to hurl
skonsumować 8 to consume <konsumować =konsumować
chwiać 615 to shake, sway; (się) to wobble
przebudowywać 156 to rebuild, to convert <przebudować =przebudować
huczny 3 grand, lively (of a party) <huk
streszczać 45 to summarise <streścić =streścić
zasygnalizować 8 to signal <sygnalizować =sygnalizować
kreślić 250 to draw, to sketch =nakreślić
poganiać 123 to chase off; to hurry (someone) along <pogonić =pogonić
opatrywać 156 to dress (a wound) <opatrzyć =opatrzyć
unieważniać 45 to annul, cancel <unieważnić =unieważnić
rozpropagować 8 to promote, to spread, to popularise <propagować =propagować
ugościć 61 to entertain (guests) <gościć =gościć
wywieść 686 to derive; (się) to come (from: z) <wywodzić =wywodzić
konfrontować 63 to confront, to compare =skonfrontować
wypracowywać 156 to work out, to develop <wypracować =wypracować
zniżyć 74 to lower <niski =zniżać
rekonstruować 63 to reconstruct =zrekonstruować
biegaczka 6 runner (woman) <biegacz
naklejać 317 to stick on <nakleić =nakleić
podziewać 75 (się) to get to, to be (where?) <podziać =podziać
poślubiać 102 to marry, to wed <poślubić =poślubić
rozmieszczać 47 to place, distribute <rozmieścić =rozmieścić
utkać 27 to weave <tkać =tkać
zbawiać 123 to save, to redeem <zbawić =zbawić
zarekomendować 8 to recommend <rekomendować =rekomendować
wyegzekwować 64 to enforce <egzekwować =egzekwować
zrehabilitować 8 to rehabilitate <rehabilitować =rehabilitować
zawalać 123 to mess up, to fail; (się) to collapse <zawalić =zawalić
przypilnować 64 to guard, to watch over, to look after <pilnować =pilnować
komercja 2 commercialism
poinstruować 114 to instruct <instruować =instruować
zaprzestawać 688 to stop, to cease <zaprzestać =zaprzestać
żałość 11 sorrow, grief
napędzić 139 to drive; to give (someone a fright) <pędzić =napędzać
odwozić 693 to drive (someone) home or back <odwieźć =odwieźć
wynajdować 252 to invent; to find <wynaleźć =wynaleźć
uzbrajać 47 to arm; to equip <uzbroić =uzbroić
przyszykować 114 to prepare, to get ready <szykować =szykować
wyganiać 45 to banish, drive out <wygnać =wygnać
garnąć 640 (się) to cling (to), to be drawn (to)
grodzić 641 to fence =ogrodzić
zaświadczać 141 to testify, certify <zaświadczyć =zaświadczyć
przestrzec 316 to warn (against: przed) =przestrzegać
feminista 54 feminist (a man)
zatweetować 96 to tweet <tweetować =tweetować
sondować 103 to probe, to sound out =wysondować
tatuować 155 to tattoo =wytatuować
prędki 115 quick
widny 3 bright, well lit
instruować 155 to instruct =poinstruować
wzgardzić 321 to despise <gardzić =gardzić
wykreślać 47 to cross out; to plot <wykreślić =wykreślić
zoperować 8 to operate (on) <operować =operować
transformować 234 to transform
odżywić 41 to nourish <żywić =odżywiać
oświecać 123 to enlighten; to light up <oświecić =oświecić
firana 7 curtain (long)
skombinować 96 to wangle, to get hold of <kombinować =kombinować
urażać 75 to offend, to hurt <urazić =urazić
zapoczątkowywać 687 to start, to initiate <zapoczątkować =zapoczątkować
zamachnąć 229 (się) to swing (at) <machać
zrekrutować 8 to recruit <rekrutować =rekrutować
popędzić 696 to rush off; to hurry (someone) <pędzić =pędzić
nastrajać 75 to tune; to put in a mood <nastroić =nastroić
ściekać 141 to drip, to run down <ciec =ściec
zamanifestować 64 to demonstrate, to show <manifestować =manifestować
przyrastać 75 to grow onto, to stick <przyrosnąć =przyrosnąć
zakażać 45 to infect, to contaminate <zakazić =zakazić
czepić 319 (się) to latch on to, to cling (to) =czepiać
posiać 677 to sow, to spread <siać =siać
posilić 643 (się) to have a bite, to refresh oneself <siła =posilać
sznurować 155 to lace up <sznur =zasznurować
buchnąć 229 to burst out, to belch =buchać
rehabilitować 647 to rehabilitate =zrehabilitować
dokańczać 102 to finish, to complete <dokończyć =dokończyć
pełnosprawny 0 able-bodied <sprawny
dozwalać 75 to allow, to permit <dozwolić =dozwolić
plunąć 673 to spit <pluć =pluć
zabudowywać 156 to build on, to develop; to build in <zabudować =zabudować
wryty 53 (jak wryty) rooted to the spot
zapleść 695 to braid, to weave <pleść =pleść
posilać 75 (się) to have a bite, to refresh oneself <posilić =posilić
zasznurować 114 to lace up <sznurować =sznurować
opodatkowywać 320 to tax, to impose a tax on <opodatkować =opodatkować
imigrować 245 to immigrate
wysondować 96 to probe, to sound out <sondować =sondować
oddziałać 140 to affect, to have an effect (on: na) <oddziaływać =oddziaływać
przegapiać 75 to miss, to overlook <przegapić =przegapić
przyrosnąć 644 to grow onto, to stick <rosnąć =przyrastać
ogradzać 123 to fence, to fence in <ogrodzić =ogrodzić
zaćmiewać 75 to eclipse, outshine <zaćmić =zaćmić
niejednokrotny 0 repeated
obwodzić 637 to lead round, to outline <wodzić
przeważny 0 predominant
postrzec 316 to perceive =postrzegać
przeziębiać 75 (się) to catch a cold <przeziębić =przeziębić
ściec 318 to drip, to run down <ściekać =ściekać
`,
families: `
wyjście 20
wejście 20
przejście 20
podejście 20
wschód 51
zachód 51
przychód 51
dochód 51
schody 93
obchody 93
chodnik 22
przechodzień 698
pochodzenie 1
wyjazd 81
przyjazd 81
odjazd 81
dojazd 81
przejazd 81
zjazd 81
wjazd 81
objazd 81
najazd 81
pojazd 81
jazda 254
zajazd 81
podjazd 81
wniosek 23
donos 4
przenośnia 30
przenośny 0
nosze 699
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 324
pisarz 34
pisemny 0
rękopis 4
czasopismo 324
popis 4
zadanie 1
zdanie 1
wydanie 1
podanie 1
dodatek 23
wydatek 23
sprzedaż 84
dane 700
sprzedawca 37
nadawca 37
podatek 23
wydawca 37
przydatny 3
układ 24
wykład 24
przekład 24
zakład 24
skład 24
rozkład 24
wkład 24
przykład 24
wykładowca 37
zakładka 6
okładka 6
odpowiedź 152
opowiadanie 1
rozmowa 70
zamówienie 1
wymowa 70
umowa 70
wypowiedź 152
zapowiedź 152
mowa 70
zmowa 70
wymówka 6
wybory 93
zbiór 67
odbiór 67
ubranie 1
przebranie 1
odbiorca 37
zebranie 1
powstanie 1
postój 325
stan 4
stanowisko 50
rozstanie 1
odkrycie 20
pokrywka 6
kryjówka 6
napój 90
picie 20
pijany 0
pijak 17
napiwek 23
przeżycie 20
żywy 31
żywność 11
użytkownik 17
odbicie 20
rozbitek 60
zabójca 37
boisko 50
przebój 90
podbój 90
nabój 325
wybój 90
dowód 51
przewód 51
przewodnik 17
bezprzewodowy 0
rozwód 51
zawód 51
powód 51
wprowadzenie 1
przeprowadzka 6
zawody 93
zawodnik 17
wojewoda 701
województwo 15
myśl 702
pomysł 124
wymysł 124
przemysł 124
domysł 124
namysł 124
zmysł 124
umysł 124
bezmyślny 0
przesyłka 6
wysyłka 6
poseł 703
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 30
płynny 3
wyciąg 14
ciąg 14
przeciąg 14
ściąga 49
czytanie 1
czytelnik 17
czytelnia 30
czytelny 3
nieczytelny 3
robota 704
robotnik 17
zarobki 705
wyrób 170
przeróbka 6
podróbka 6
wygląd 24
przegląd 24
przeglądarka 6
pogląd 24
światopogląd 24
wgląd 24
zakupy 93
wykup 4
kupiec 119
przekupny 0
okup 4
uczeń 706
nauka 19
naukowiec 119
uczelnia 30
nauczka 6
mydło 108
zmywarka 6
myjnia 30
umywalka 6
mycie 20
przesiadka 6
osiedle 228
posiedzenie 1
siedzenie 1
siedziba 7
posada 26
zasada 26
przesada 26
obsada 26
osada 26
osad 24
sad 24
postawa 7
wystawa 7
przedstawienie 1
przedstawiciel 130
ustawa 7
dostawa 7
nastawienie 1
podstawa 7
podstawowy 0
zestaw 4
przystawka 6
stawka 6
występ 4
następny 0
następca 37
wstęp 4
przystępny 3
zastępca 37
postęp 4
ustępstwo 15
odstęp 4
dostęp 4
dostępny 3
podstęp 4
podstępny 3
przestępca 37
przestępstwo 15
przestępny 0
bieg 14
przebieg 14
zbieg 132
zabieg 14
obieg 14
ubiegły 72
biegacz 34
biegły 111
biegun 69
biegunka 6
rzut 9
rzutnik 22
wyrzut 9
odrzutowiec 310
zarzut 9
narzuta 18
przerzutka 6
rozrzutny 3
zrzutka 6
wypadek 23
przypadek 36
przypadkowy 0
spadek 23
upadek 23
wpadka 6
napad 24
odpady 93
opady 93
spadochron 4
powrót 157
zwrot 9
zwrotka 6
zwrotnik 22
odwrót 157
odwrotny 0
przewrót 157
wywrotka 6
zawrót 157
obrót 157
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 6
nalewka 6
polewa 7
ulewa 7
lejek 36
utrzymanie 1
zajęcie 20
przyjęcie 20
przyjemny 3
przyjemność 11
wyjątek 23
pojęcie 20
pojemnik 22
ujemny 0
wynajem 707
pokaz 4
wskazówka 6
okaz 4
wykaz 4
przekaz 4
zakaz 4
nakaz 4
rozkaz 4
kazanie 1
przykazanie 1
ułamek 36
odłamek 36
przełom 4
załamanie 1
włamanie 1
włamywacz 34
odcinek 36
wycinek 36
przecinek 36
cięcie 20
związek 23
rozwiązanie 1
obowiązek 23
obowiązkowy 0
więzień 708
więzienie 1
więź 152
wiązanka 6
połączenie 1
włącznik 22
załącznik 22
łącznik 22
łącze 94
podział 35
oddział 35
wydział 35
rozdział 35
przedział 35
przydział 35
udział 35
dział 35
działka 6
dzielnica 29
zmiana 7
zmienny 3
zamiana 7
zamiennik 22
wymiana 7
odmiana 7
przemiana 7
waga 49
uwaga 49
odwaga 49
odważny 3
przewaga 49
powaga 49
poważny 3
równowaga 49
znany 0
nieznany 0
znajomy 0
znajomość 11
uznanie 1
wyznanie 1
zeznanie 1
znawca 37
znak 14
znaczenie 1
przeznaczenie 1
znaczek 36
odznaka 19
oznaka 19
jednoznaczny 0
wspomnienie 1
upominek 23
niezapomniany 0
pomnik 22
pamięć 11
pamiątka 6
pamiętnik 22
prawy 31
prawo 15
prawda 26
prawnik 17
poprawny 3
sprawny 3
poprawka 6
naprawa 7
sprawa 7
sprawca 37
wyprawa 7
przyprawa 7
odprawa 709
uprawa 7
oprawa 7
przeprawa 7
rozprawa 7
wprawa 7
ród 51
odrodzenie 1
rodzice 710
rodzina 7
rodzinny 0
rodzeństwo 15
rodzaj 59
naród 51
narodowy 0
przyroda 85
uroda 26
poród 51
rodak 17
gra 711
gracz 34
nagranie 1
wygrana 221
rozgrywka 6
dogrywka 6
początek 23
początkowy 0
początkujący 28
domek 23
domowy 0
domownik 17
bezdomny 0
domator 33
rączka 6
ręczny 0
ręcznik 22
rękaw 69
rękawiczka 6
nóżka 6
nożny 0
nogawka 6
głowa 70
główka 6
główny 3
łamigłówka 6
kawiarnia 30
kawka 6
kawowy 0
kawiarka 6
księga 712
książeczka 6
księgarnia 30
księgowy 0
księgowość 11
lód 51
lody 93
lodowisko 50
lodowaty 53
lodowiec 163
lodziarnia 30
wódka 6
wodny 0
wodnisty 62
podwodny 0
wodospad 24
piekarz 34
piekarnia 30
piekarnik 22
pieczywo 15
pieczony 135
lek 109
lekarstwo 15
młodość 11
młodzież 84
młodziutki 12
starość 11
starzec 713
staruszek 60
czysty 77
czystość 11
nieczysty 77
biel 191
białawy 0
białko 65
ziemia 714
ziemniak 235
ziemski 12
podziemny 0
cudzoziemiec 119
słońce 56
słoneczko 65
słoneczny 3
słonecznik 264
pracownik 17
pracownia 30
pracowity 112
pracodawca 37
bezrobotny 0
gotowanie 1
gotowany 0
gotówka 6
Polka 6
polszczyzna 182
kwiaciarnia 30
cukiernia 30
sypialnia 30
jadalnia 30
pralnia 30
poczekalnia 30
przebieralnia 30
wypożyczalnia 30
kopalnia 30
lotnisko 50
kąpielisko 50
targowisko 50
ognisko 50
schronisko 50
środowisko 50
psisko 50
kocisko 50
chłopisko 715
domisko 50
psina 716
pralka 6
drukarka 6
ładowarka 6
koparka 6
suszarka 6
wyszukiwarka 6
odkurzacz 48
otwieracz 48
zapalniczka 6
budzik 22
czajnik 22
kucharz 34
malarz 34
bramkarz 34
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 15
słuchacz 34
tłumacz 34
właściciel 130
kierowniczka 6
sprzedawczyni 240
koleżanka 6
przyjaciółka 6
królowa 221
Amerykanin 277
Amerykanka 6
Warszawiak 17
Krakowianin 145
Niemiec 119
mieszkaniec 306
Europejczyk 17
radość 11
wolność 11
szybkość 11
wysokość 11
ciemność 11
samotność 11
przeszłość 11
wiadomość 11
bogactwo 15
dzieciństwo 15
królestwo 15
państwo 15
małżeństwo 15
sąsiedztwo 15
lenistwo 15
kotek 326
piesek 326
stolik 22
kluczyk 22
kwiatek 189
okienko 65
piwko 65
kartka 6
łyżeczka 6
serduszko 65
jabłuszko 65
oczko 65
myszka 6
Janek 60
Gosia 146
Kuba 7
Ola 246
Basia 146
Zosia 146
Wojtek 60
Ania 146
mamusia 717
tatuś 718
pomidorowa 230
ogórkowa 230
grzybowa 230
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
brodaty 53
skrzydlaty 53
piaszczysty 62
mglisty 77
górzysty 77
gadatliwy 31
cierpliwy 31
płaczliwy 31
troskliwy 31
wątpliwy 31
jadalny 0
pitny 0
słyszalny 0
widoczny 3
niemożliwy 31
bezpieczny 3
niebezpieczny 3
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
najlepszy 101
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 28
latający 28
pracujący 28
zamknięty 53
otwarty 53
smażony 135
zepsuty 53
listonosz 34
śrubokręt 203
korkociąg 14
gwiazdozbiór 67
językoznawca 37
krwiodawca 37
Wielkanoc 84
wszechświat 719
popołudnie 56
przedpołudnie 56
przedwojenny 0
powojenny 0
przedszkole 228
przedpokój 288
przedmieście 20
podziemie 56
podręcznik 22
zagranica 29
zagraniczny 0
Pomorze 94
współpraca 29
współlokator 33
pradziadek 60
prawnuk 132
arcydzieło 244
nadwaga 49
nadgodziny 100
przeciwbólowy 0
mianownik 22
dopełniacz 48
celownik 22
biernik 22
narzędnik 22
miejscownik 22
wołacz 48
rzeczownik 22
czasownik 22
przymiotnik 22
przysłówek 36
zaimek 36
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
znacząco significantly, considerably
znowu again, once more
znów again, once more
zwyczajnie simply, ordinarily
zwłaszcza especially, particularly
ładniej =com ładnie
łatwiej =com łatwo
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

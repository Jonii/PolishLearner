/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 6601 more common words, and tables for
   the 1052 family words that had none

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
a|y y
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm1|0|0 a owi a em u u|e y om y ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
a|y i szy
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|i i
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm3|0|0 u owi 0 em u u|e i om e ami ach e
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
a|ły li
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nn|um|um um um um um um um|a ów om a ami ach a
nn|o|o a u o iem u o|a 0 om a ami ach a
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
a|ty ci
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|e|e a u e em u e|a 0 om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nf|a|a i i ę ą i o|e 0/i om e ami ach e
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
a|sty ści
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nf|0|0 y y 0 ą y y|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
npt|y||y 0 om y ami ach y
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
a|sty ści stszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
a|ony eni
npt|y||y ów om y ami ach y
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nn|e|e a u e em u e|a y om a ami ach a
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
a|zy i
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
a|sny śni śniejszy
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
nm3|0|0 a owi 0 em u u|e i om e ami ach e
a|sny śni
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
nm1|0|0 a owi a em u u|e i om i ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
a|ły li lejszy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
a|ki cy szy
a|ły li lszy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|ty ci tszy
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
npt|e||e 0 om e ami ach e
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
npt|ki||ki ek kom ki kami kach ki
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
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
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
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
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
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
q|e|e ga gu e giem gu e
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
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
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
a|y zy zejszy
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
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
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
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
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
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
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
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
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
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
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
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
raz 659 time (as in three times), occasion; once
lato 540 summer
osoba 169 person
każdy 325 every, each; everyone
miejsce 64 place; seat; room (space)
cały 55 whole, all; unharmed
strona 6 side; page, website; party (to a deal)
dwa 468 two
tama 6 dam
lud 26 people, folk
wiele 207 many, much
Maja 551 a woman’s name
drugi 244 second; the other
kilka 517 a few, several
koniec 252 end
część 8 part, piece; some (of)
działać 65 to work, to function; to act =zadziałać
znaleźć 353 to find; (się) to turn up, to end up =znajdować
sposób 167 way, manner, method
grupa 6 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
żyto 103 rye
cel 54 goal, purpose; target
temat 9 subject, topic, theme
historia 1 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
trzy 294 three
mieść 559 to sweep (rare)
własny 127 own, one’s own
pewny 5 sure, certain; reliable
dziać 471 (się) to happen, to be going on
tył 34 back, rear
inform|-acja 1 information, piece of information <informować ~INTL:cja
tyle 207 so much, so many
system 4 system
ile 207 how much, how many
pot 9 sweat
różny 0 different, various
bóg 421 god; God
istnieć 321 to exist =zaistnieć
program 4 programme, schedule; computer program
należeć 212 to belong (to: do); (należy) one should
rząd 26 government; row, line
sytuacja 1 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 607 money (usually pieniądze), currency
chwila 69 moment, while
firma 6 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 1 (political) party; game (of chess); batch
nadzieja 190 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 11 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
rada 29 advice; council, board
władz|-a 28 power, authority; the authorities <władać
czuć 238 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 13 age; century
lista 210 list
typ 4 type, kind; guy (informal)
praw|-dz|-iwy 39 true, real, genuine <prawda #||(adjective)
badać 7 to study, to research; to examine =zbadać
brak 13 lack, shortage; there is no
siła 119 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 2 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 538 whore; as a curse: fuck! (vulgar)
wieko 59 lid (of a box or coffin)
dobr|-o 458 good, goodness; (plural) goods <dobry
prezydent 37 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 86 frequent, common
pełny 5 full; complete
wzgląd 230 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 6 girl; girlfriend
na-|zw|-a 6 name (of a thing or place) <nazwać ~NOM:zero
członek 67 member (of a group)
bada|-nie 2 examination, test; (plural) research <badać ~NOM:vn
stanowić 703 to be, to make up, to constitute
walka 20 fight, struggle, battle
zespół 200 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 243 to concern, to be about, to apply to
środek 22 middle, centre; means, measure; agent
wierz|-yć 143 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
społeczny 0 social, public, community
Ida 29 a woman’s name
klasa 6 class, year (at school); classroom
teren 4 area, ground, terrain
rodzic 84 parent <rodzić
akcja 1 action, campaign; share (in a company)
maj 180 May
artykuł 34 article; item, product
Europa 6 Europe
tworzyć 734 to create, to form =stworzyć
ruch 72 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 7 to look for, to search =poszukać
kultura 24 culture; good manners
bronić 168 to defend, to protect (from: przed) =obronić
s-|potka|-nie 2 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedz|-a 28 knowledge <wiedzieć
europej|-ski 12 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
granica 28 border, limit
serce 64 heart
źródło 118 source; spring (of water)
okres 4 period, time; (menstrual) period
jedn|-ać 35 to reconcile; to win over <jeden =pojednać #|(verb)
prób|-ować 11 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 83 text; lyrics
minuta 19 minute
rozwój 85 development, growth <rozwijać
potrafić 630 to be able to, to know how to
rzec 671 to say (literary)
forma 6 form, shape; mould
podobać 115 (się) to appeal to (podoba mi się: I like it) =spodobać
patrzyć 143 to look (at: na) =popatrzyć
wersja 1 version
medium 58 medium (of communication); psychic
ciało 290 body
centrum 58 centre, town centre
sąd 26 court (of law); judgement, opinion
podobny 5 similar (to: do), alike
święty 148 holy, sacred; saint
o-|chron|-a 6 protection; security (guards) <ochronić ~NOM:zero
para 24 pair, couple; steam
na-|zwać 109 to call, name <zwać =nazywać #onto
zaraz|-a 6 plague, pestilence, epidemic <zarazić
na-|zywać 7 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
oba 579 both
media 339 the media; utilities (gas, water)
autor 31 author
ogół 34 the whole; (w ogóle) at all; (na ogół) usually
sta|-ły 55 constant, permanent, regular; solid <stać #|…-ed
liczyć 77 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 710 chance, opportunity
minister 228 minister (in government)
za-|chować 33 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
komentarz 53 comment, commentary
warta 19 guard, guard duty
s-|tworzyć 183 to create, to make <tworzyć =tworzyć ~ASP:pf
cztery 294 four
cena 6 price
budyn|-ek 21 building <budować ~NOM:ek
twarz 74 face
obecny 0 present, current
tysiąc 736 thousand
postać 629 form, shape; character, figure
s-|kończ|-yć 15 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 664 role, part; farmland, soil
starać 65 (się) to try; to apply (for: o) =postarać
pozwolić 375 to allow, to let =pozwalać
dziej|-e 202 history, the past <dziać
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
rana 6 wound, injury
rosyj|-ski 12 Russian <Rosja ~ADJ:ski
wykonać 33 to carry out, to perform, to make =wykonywać
marzec 338 March
walcz|-yć 143 to fight, to struggle <walka #|(verb)
ameryk|-ański 12 American <Ameryka ~ADJ:ski
cieszyć 111 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 82 to be enough, to suffice <starczyć =wystarczać #done
opinia 1 opinion; reputation
materiał 34 material; cloth, fabric
tytuł 34 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
wydarzyć 94 (się) to happen, to occur =wydarzać
prosty 86 simple, easy; straight
po-|jawić 147 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 39 possible <móc #|(adjective)
tłumacz|-yć 77 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
milion 51 million
konto 103 account (at a bank or online)
po-|trzeb|-a 6 need <trzeba #(faded)
studio 312 studio
broń 125 weapon, arms
wspólny 0 common, shared, joint
trwać 16 to last, to go on =potrwać
rama 6 frame
stopień 220 degree; step, stair; mark, grade
za-|kończ|-yć 15 to finish, to end, to complete <kończyć =kończyć #done
Rosja 1 Russia
suma 6 sum, total, amount
nagrod|-a 91 prize, award, reward <nagrodzić
szczęście 23 happiness; luck
warunek 21 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 54 style
z-|jednoczyć 15 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
niem|-iec|-ki 12 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
bliski 417 close, near; (plural) loved ones
jasny 124 bright, light, clear
błąd 230 mistake, error
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
premiera 24 premiere, first night; launch, release
wina 6 fault, guilt, blame
dziwny 5 strange, odd, weird
wymagać 7 to require, to demand, to need
głos|-ować 11 to vote (for: na) <głos =zagłosować ~VRB:ować
sieć 8 network, net, web; chain (of shops)
doświadczyć 15 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 31 prime minister
studium 58 study (of a subject); training college
chor|-oba 169 illness, disease <chory #|(noun)
piosen|-ka 3 song <pieśń ~DIM:fn
styczeń 708 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 76 half; middle <pół #|(noun)
złot|-y 61 gold, golden; zloty (the currency) <złoto
od-|być 164 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 1 production, output <produkować ~INTL:cja
reszta 19 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
wola 1 will, wish
ofiara 256 victim; sacrifice, offering
region 4 region
o-|siągnąć 106 to achieve, to reach, to attain <sięgnąć =osiągać #done
świetny 5 great, excellent, brilliant
gmina 6 commune, municipality (a local district)
szkoda 91 harm, damage; a pity (szkoda!)
klub 4 club
atak 13 attack; fit (of illness, rage)
numer 27 number; issue (of a magazine)
zawierać 7 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 797 to depend (on: od); to matter (to someone)
bud|-owa 76 construction; building site; structure <budować #|(noun)
wydarz|-enie 2 event <wydarzyć ~NOM:vn
święt|-o 726 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
pozycja 1 position; item (on a list)
prywatny 5 private, personal
Francja 1 France
mielić 171 to grind, to mince =zmielić
moc 74 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 42 boss, head, chief
cela 69 cell (of a prison, a monastery)
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
po-|z-|o-|sta|-ły 55 remaining, other, the rest of <pozostać #||||…-ed
przekonać 33 to convince, to persuade; (się) to find out =przekonywać
zdobyć 164 to win, to gain, to get; to conquer =zdobywać
stosować 11 to use, to apply; (się) to comply (with: do) =zastosować
wieczór 756 evening
sukces 4 success
prze-|praszać 16 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
twierdzić 379 to claim, to say, to maintain
o-|kreślić 40 to define, to describe, to determine <kreślić =określać #around
sens 4 sense, meaning, point
krew 329 blood
kontrola 1 check, inspection; control
brzmieć 425 to sound; to read, to go (of a text) =zabrzmieć
szpital 126 hospital
za-|chod|-ni 46 western, west <zachód #||(adjective)
pięć 203 five
jedn|-ost|-ka 3 unit; individual <jedność ~DIM:fn
Jezus 509 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 452 far, distant
por 70 pore (in the skin); leek
średni 46 average, medium, middle; secondary (school)
piąć 606 (się) to climb (of plants, paths)
bank 13 bank
o-|bron|-a 6 defence <obronić ~NOM:zero
doświadcz|-enie 2 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 65 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 5 nice, great, cool
próba 6 attempt, try; test, trial; rehearsal
pozwalać 65 to allow, to let <pozwolić =pozwolić
jedz|-enie 2 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
boleć 420 to hurt, to ache =zaboleć
sil|-ny 5 strong, powerful <siła ~ADJ:ny
z-|gadzać 65 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
pora 251 time (of day); (pora roku) season
dzisiej|-szy 113 today’s, present-day <dzisiaj #|of …
ob-|raz|-a 6 insult, offence <obrazić ~NOM:zero
wspaniały 142 wonderful, magnificent, splendid
parę 601 a couple, a few
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
ogrom|-ny 5 huge, enormous <ogrom ~ADJ:ny
obszar 27 area, territory
koszt 278 cost, expense
dokument 9 document; documentary
wy-|korzyst|-ać 33 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
za-|chowa|-nie 2 behaviour <zachować ~NOM:vn #for keeps|keep
francu|-ski 12 French <Francuz ~ADJ:ski
ws-|chod|-ni 46 eastern, east <wschód #||(adjective)
z-|niszczyć 15 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
serial 49 TV series
światło 724 light
let|-ni 46 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 463 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 6 thesis, claim, argument
wy-|bor|-czy 25 electoral, election <wybory #||(adjective)
na-|zw|-isko 59 surname, last name <nazwa #||(noun)
armia 1 army
link 13 link (on the web)
żołnierz 32 soldier
konkurs 4 contest, competition
piękn|-o 14 beauty <piękny
po-|trzeb|-ny 5 needed, necessary <potrzeba ~ADJ:ny
dupa 6 arse, ass (vulgar)
stacja 1 station
o-|głos|-ić 99 to announce, to declare <głosić =ogłaszać #all around
facet 37 guy, bloke
treść 8 content, contents
zwykły 133 ordinary, usual, plain
okol|-ica 28 area, neighbourhood, surroundings <około #around|thing
wrażenie 2 impression, sensation
stos|-unek 21 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
scena 6 stage; scene
dawny 5 former, old, of long ago
witać 7 to welcome, to greet =powitać
prezes 60 chairman, president (of a company)
odpowied|-ni 229 suitable, appropriate, right <odpowiadać #|(adjective)
kończ|-yć 77 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 1 education <edukować ~INTL:cja
wes-|przeć 748 to support, to help <przeć =wspierać #up
za-|groz|-ić 97 to threaten, to endanger <grozić =zagrażać
po-|czuć 145 to feel, to sense; to smell <czuć =czuć ~ASP:pf
element 9 element, part
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
wyspa 6 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 7 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 51 a hair; hair (in the plural)
różn|-ica 28 difference <różny #|thing
obywatel 129 citizen
po-|z-|o-|sta|-ć 373 to remain, to stay, to be left <zostać =pozostawać #behind
u-|czu|-cie 23 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 57 to lose; to waste <tracić =tracić ~ASP:pf
s-|twierdzić 50 to state; to find, to establish <twierdzić =stwierdzać #done
wy-|korzyst|-ywać 56 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 525 turn (in a queue or game); railway
bohater 116 hero; main character
drużyna 6 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 83 height (of a person); growth, increase <wzrosnąć ~NOM:zero
trafić 45 to hit (a target); to get to, to end up =trafiać
kategoria 1 category
kolor 27 colour
o-|czek|-iwać 98 to expect, to await <czekać ~ASP:ipf #(faded)
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
metoda 29 method
traktować 11 to treat =potraktować
po-|jawiać 16 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 682 judge; referee <sądzić #judge|one who
chłop|-ak 17 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 23 use <użyć ~NOM:vn #(faded)|use
urząd 230 (government) office, authority; post
polecać 7 to recommend; to instruct, to order <polecić =polecić
koło 327 wheel; circle
po-|przed|-ni 46 previous, former <przed #(faded)||(adjective)
zastanawiać 65 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 620 field; area
kara 24 punishment, penalty, fine
drzewo 14 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 1 union
gwiazda 315 star
brak|-ować 193 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
marka 3 brand, make; mark (old currency)
krok 13 step, pace
energia 1 energy, power
płyta 19 record, disc, album; slab, panel
po-|przeć 184 to support, to back <przeć =popierać #along
Ukraina 6 Ukraine
wywiad 26 interview; intelligence (service)
życzyć 143 to wish (someone something)
portal 49 website, web portal
ból 284 pain, ache <boleć
dyrektor 31 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 33 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 5 normal; full-price (ticket) <norma ~INTL:alny
relacja 1 relationship; account, report
gospodar|-czy 25 economic <gospodarka #manager|(adjective)
ws-|par|-cie 23 support <wesprzeć ~NOM:vn #up
marzyć 111 to dream (of: o), daydream
służ|-yć 143 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 59 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 49 profile
dzien|-nik|-arz 32 journalist <dziennik ~SFX:arz
po-|dróż 74 journey, trip, travel <droga #along
za-|praszać 7 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 6 party; event
opozycja 1 opposition
model 49 model
u-|sunąć 120 to remove, to delete <sunąć =usuwać #away
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 21 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 1 function; post, role
sądz|-ić 117 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 256 faith, belief
baza 6 base, basis
ciężki 141 heavy; hard; serious (of an illness)
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
pełn|-ić 605 to perform (a duty), to hold (an office) <pełny ~VRB:ić
los 4 fate, lot; lottery ticket
kampania 1 campaign
ściana 6 wall
Ameryka 20 America
kasa 6 till, checkout, ticket office; money
przyczyna 6 cause, reason
o-|przeć 184 to lean, to base (on: na); (się) to resist <przeć =opierać #against
po-|wietrz|-e 96 air <wiatr #(faded)
klient 37 customer, client
kandydat 37 candidate, applicant
technologia 1 technology
gospodar|-ka 3 economy; management <gospodarz #manager|(activity)
wykon|-ywać 56 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 47 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 6 advertisement, advert; advertising
dokonać 33 to carry out, to make; to accomplish =dokonywać
teoria 1 theory
po-|równ|-ać 33 to compare <równać =porównywać #done
auto 103 car
trasa 6 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 30 surface; area <wierzch #along||(noun)
telewizja 1 television, TV
wynikać 115 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 21 result, effect, consequence
rosnąć 665 to grow, to rise, to increase =urosnąć
charakter 27 character, personality; nature
po-|święc|-ić 57 to devote, to sacrifice; to consecrate <święcić =poświęcać
dama 6 lady; queen (in cards)
tłumacz|-enie 2 translation; explanation <tłumaczyć ~NOM:vn
pasować 11 to fit, to suit, to match
Łódź 255 Łódź (city)
łódź 255 boat
test 83 test
spojrzeć 700 to look, to glance (at: na) =spoglądać
słaby 39 weak, poor
po-|czu|-cie 23 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
zwać 824 to call, to name
metr 70 metre
Poznań 105 Poznań (city)
opieka 20 care; custody, guardianship
z-|ginąć 226 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 6 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 6 play, fun, game; party <zabawić ~NOM:zero
mistrz 80 master, champion
obóz 214 camp
kanał 34 channel, canal; sewer
polegać 16 to rely (on: na); to consist (in: na)
liść 546 leaf
zdarzyć 94 (się) to happen, to occur =zdarzać
udo 276 thigh
mina 6 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 6 zone, area
za-|pewn|-ić 41 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 91 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 11 to organise, to arrange =zorganizować
Londyn 4 London
komputer 70 computer
piłka 3 ball; (piłka nożna) football
chuj 235 dick (vulgar)
medycz|-ny 0 medical <medycyna
robot 307 robot; (kitchen) food processor
kod 26 code
nieco 572 a little, somewhat, slightly <co
przestrzeń 125 space, expanse
osob|-isty 86 personal, private <osoba #|of …
gówno 192 shit, crap (vulgar)
religia 1 religion
có|-ż 442 well, oh well; what (emphatic) <co #what
dolar 173 dollar
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 64 tool, instrument
za-|groż|-enie 2 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 186 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 117 to govern, to rule, to be in charge <rząd #|(verb)
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 60 fan, admirer
papież 32 pope
zł|-o 820 evil, wrong, harm <zły
obiekt 9 object; building, facility
żart 9 joke
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
chronić 168 to protect (from: przed) =ochronić
u-|lubi|-ony 744 favourite <lubić ~PART:ny #done
s-|towarzysz|-enie 2 association, society <stowarzyszyć ~NOM:vn
Chiny 81 China
mapa 6 map
po-|par|-cie 23 support, backing <poprzeć ~NOM:vn
obcy 25 foreign, strange; a stranger
dzieło 304 work (of art), creation
mózg 13 brain
po-|twierdzić 50 to confirm <twierdzić =potwierdzać #done
cierpieć 440 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 6 platform
hasło 316 password; slogan; dictionary entry
akt 278 act; (birth) certificate; nude (in art)
rzeka 20 river
o-|puścić 79 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
produc|-ent 37 producer, manufacturer <produkować #|one who
ksiądz 535 (Catholic) priest
po-|szuk|-iwać 98 to search for, to seek <poszukać ~ASP:ipf
bawić 414 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 2 vote, voting <głosować ~NOM:vn
powod|-ować 11 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
o-|środek 22 centre (a place, an institution); resort <środek
skala 69 scale, extent
szczyt 9 peak, summit, top; rush hour
sala 69 hall, large room; (hospital) ward
wy-|jaśn|-ić 41 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
po-|z-|o-|stawać 374 to remain, to stay <pozostać =pozostać ~ASP:ipf
duch 245 spirit, ghost
dotrzeć 462 to reach, to get (to: do) =docierać
licz|-ny 5 numerous <liczyć ~ADJ:ny
Wrocław 265 Wrocław (a city in south-west Poland)
republika 20 republic
areszt|-ować 11 to arrest <areszt ~VRB:ować
kierować 11 to direct, to send; to manage; to drive =skierować
tradycja 1 tradition
blog 419 blog
sześć 203 six
piąt|-ka 3 a five (number, school mark); high five <piąty #|thing
powodzić 633 (się) to do well, to get on (in life) =powieść
opcja 1 option
dół 200 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
festiwal 49 festival
konferencja 1 conference
wyrok 13 sentence, verdict, judgement
gośc|-ić 492 to host, to entertain; to be a guest <gość =ugościć #|(verb)
z-|głos|-ić 99 to report, to submit; (się) to come forward <głosić =zgłaszać #done
czyn|-ić 168 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 12 Catholic <katolik ~ADJ:ski
palec 250 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
za-|rządzać 7 to manage, to run; to order <zarządzić
od-|bywać 7 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 2 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
martwić 205 to worry; (się) to be worried =zmartwić
niebo 14 sky, heaven
Paweł 604 a first name
album 4 album
w-|czes|-ny 124 early <czas ~ADJ:ny #in
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 85 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 5 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
po-|pierać 7 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
nie-|wielki 12 small, slight <wielki ~ADJ:neg
po-|równa|-nie 2 comparison <porównać ~NOM:vn
konkret|-ny 5 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
śmiać 720 (się) to laugh (at: z) =zaśmiać
palić 171 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
spółka 3 company, partnership
usta 319 mouth, lips
demokracja 1 democracy
ogień 220 fire; a light (for a cigarette)
masa 6 mass; lots, loads (of)
nienawidzić 117 to hate =znienawidzić
obserwować 11 to watch, observe; to follow (online) =zaobserwować
szeroki 715 wide, broad
Andrzej 84 a first name
za-|kończ|-enie 2 ending, conclusion <zakończyć ~NOM:vn
skóra 24 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 207 not much, not many, little <wiele
po-|w-|sta|-ły 55 that has arisen, formed, resulting <powstać #|||…-ed
u-|mieścić 79 to place, to put <mieścić =umieszczać #settled|place
liga 47 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
plac 54 square (in a town); yard, site
wy-|starczać 123 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
marz|-enie 2 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 812 to die, to pass away
plus 51 plus; advantage
u-|wierz|-yć 222 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
Hiszpania 1 Spain
wróg 769 enemy, foe
hotel 49 hotel
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
tło 118 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
wizyta 19 visit; appointment
siedem 684 seven
policj|-ant 37 policeman, police officer <policja #|one who
seks 4 sex (sexual activity)
miara 256 measure, measurement; extent
Żyd 388 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
cał|-ość 8 the whole, entirety <cały ~SFX:osc
za-|prosić 99 to invite <prosić =zapraszać #to a place
rozwijać 7 to develop; to unroll, to unfold <rozwinąć =rozwinąć
marsz 54 march
euro 63 euro
powodz|-enie 2 success; good luck! <powodzić ~NOM:vn
u-|rządz|-ić 50 to furnish, to arrange, to organise <rządzić =urządzać #into shape|order|(verb)
weekend 26 weekend
gaz 4 gas; accelerator (in a car)
Afryka 20 Africa
pacjent 37 patient
z-|woln|-ić 41 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make|free; slow
istot|-ny 5 essential, significant, relevant <istota ~ADJ:ny
dziedzina 6 field, area (of knowledge)
strach 72 fear, fright
pozytywny 5 positive
u-|wielbiać 259 to adore, to love <wielbić #(faded)
minąć 120 to pass, go by, be over =mijać
niesamowity 61 incredible, amazing; uncanny
moc|-ny 5 strong, powerful <moc ~ADJ:ny
skarb 4 treasure; (state) treasury
hala 69 large hall, sports hall; mountain pasture
śmiesz|-ny 5 funny, ridiculous <śmiech ~ADJ:ny
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
sejm 4 the Sejm (lower house of parliament)
parlament 9 parliament
transport 9 transport; shipment
typ|-owy 39 typical <typ ~ADJ:owy
stolica 28 capital (city)
ciąża 28 pregnancy
lider 31 leader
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
za-|trud|-n|-ić 41 to employ, to hire, to take on <trudnić =zatrudniać #done
funkcjon|-ować 38 to function, to work <funkcja ~VRB:ować
tweet 394 tweet
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
centr|-alny 0 central <centrum ~INTL:alny
s-|trat|-a 19 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 2 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 5 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 116 professor; secondary-school teacher
kariera 24 career
po-|stanowić 166 to decide, to resolve <stanowić =postanawiać #done|decide
prze-|rw|-a 6 break, pause, interval; gap <przerwać ~NOM:zero
idea 1 idea, concept
protest 83 protest
współ-|czes|-ny 124 contemporary, modern, present-day <czas ~ADJ:ny #together
dług 13 debt
powtarzać 7 to repeat; to revise (for a test) <powtórzyć =powtórzyć
właściwy 39 right, proper, appropriate
stopa 706 foot; rate (of interest, unemployment)
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 24 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 49 symbol
uderzyć 15 to hit, to strike =uderzać
z-|gromadz|-ić 50 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
lecz|-enie 2 treatment <leczyć ~NOM:vn
s-|potykać 7 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 6 analysis
u-|tworzyć 183 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 18 engine, motor <siła ~SFX:nik
istn|-ienie 2 existence <istnieć ~NOM:vn
powiat 331 county, district
bilet 9 ticket
flaga 47 flag
misja 1 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 124 modern <nowy ~CMP:compound #new||time
partner 31 partner
reforma 6 reform
warszaw|-ski 12 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
martwy 0 dead, lifeless
forum 58 forum
zadowolić 40 to satisfy, to please =zadowalać
prezent 9 present, gift
dziewczyn|-ka 3 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 1 publication <publikować ~INTL:cja
umierać 16 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 2 restriction, limit <ograniczyć ~NOM:vn
tracić 159 to lose; to waste =stracić
u-|sta|-l|-ić 40 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
koszt|-ować 38 to cost; to taste, try <koszt ~VRB:ować
biznes 4 business
prze-|wod|-nicz|-yć 111 to chair, to preside over <przewodnik #|||(verb)
kwiat 331 flower
dusza 28 soul
stop 4 stop, halt; alloy (of metals)
za-|interesowa|-nie 2 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 319 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 1 agency <agent #|(noun)
zbrodnia 30 serious crime, atrocity
etap 4 stage, phase
rak 68 cancer; crayfish
świadek 67 witness
struktura 24 structure
stal 197 steel
papier 27 paper
ślub 4 wedding, marriage; vow
za-|rząd 26 board, management <zarządzać ~NOM:zero
szczegół 34 detail
wy-|obraz|-ić 97 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
pas 51 belt; lane, strip; waist
biblioteka 20 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
kamień 105 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
start 9 start; take-off, launch
Włoch|-y 764 Italy <Włoch
złoto 103 gold
klimat 9 climate; atmosphere, mood
o-|siągnię|-cie 23 achievement <osiągnąć ~NOM:vn
standard 26 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cud 443 miracle, wonder
cecha 151 feature, trait, characteristic
szkol|-ić 717 to train, to instruct <szkoła =wyszkolić #|(verb)
u-|rządz|-enie 2 device, appliance <urządzić ~NOM:vn #into shape|order
rozum 4 reason, mind, intellect
decydować 107 to decide; (się) to make up one’s mind =zdecydować
administr|-acja 1 administration, management <administrować ~INTL:cja
sekunda 29 second (of time)
dum|-ny 5 proud (of: z) <duma ~ADJ:ny
gimnazjum 58 lower secondary school (until 2019)
proponować 11 to suggest, to propose, to offer =zaproponować
ciążyć 436 to weigh (on: na)
konflikt 9 conflict
ryba 6 fish
fundusz 75 fund, funds
japoń|-ski 12 Japanese <Japonia ~ADJ:ski
fund|-acja 1 foundation (an organisation) <fundować ~INTL:cja
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
galeria 1 gallery; shopping centre
za-|baw|-ny 5 funny, amusing <zabawa ~ADJ:ny
aplik|-acja 1 app, application; legal training <aplikować ~INTL:cja
chiń|-ski 12 Chinese <Chiny ~ADJ:ski
tren|-er 31 coach, trainer <trenować #|one who
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
liceum 58 secondary school (age 15 to 19)
twór|-ca 44 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 2 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 1 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 56 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
s-|pełn|-ić 41 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
mięso 14 meat
całk|-owity 61 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 1 consequence; consistency
kolej|-ka 3 queue; round (of games); small railway <kolej ~DIM:fn
dno 297 bottom (of the sea, a glass)
edyc|-ja 1 edition, round (of an event); editing <edytować #|(noun)
za-|skoczyć 15 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
instytut 9 institute
s-|pędzić 50 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 379 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
uczestnicz|-yć 111 to take part, to participate (in: w) <uczestnik #|(verb)
świadcz|-yć 77 to testify; to be a sign (of: o); to provide <świadek #|(verb)
doktor 31 doctor (medical or PhD)
przy-|być 361 to arrive, to come; to increase <być =przybywać #arriving
wiosna 384 spring (the season)
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 2 generation
katastrofa 6 disaster, catastrophe, crash
płeć 613 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
ton 4 tone, note
uchodź|-ca 44 refugee <uchodzić ~SFX:agent
reprezentować 11 to represent
cholera 24 damn!; cholera
fala 69 wave
chęć 8 wish, desire, willingness <chcieć
ramię 267 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 123 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 27 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
ćwiczyć 77 to practise, to exercise, to train =poćwiczyć
za-|mach 72 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
promować 11 to promote =wypromować
prowincja 1 province; the provinces
organ 4 organ (of the body); authority, body
tona 6 tonne, ton
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
wyrazić 97 to express =wyrażać
kryzys 4 crisis
czoło 450 forehead; front, head (of a line)
z-|godzić 818 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 39 thick, fat
następ|-ujący 25 following <następować ~PART:acy
inicjatywa 6 initiative
perspektywa 6 prospect, outlook; perspective
kość 328 bone; (plural) dice
oczywisty 86 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
wykona|-nie 2 performance, execution <wykonać ~NOM:vn
krzyczeć 534 to shout, scream =krzyknąć
s-|tworz|-enie 2 creature; creation <stworzyć ~NOM:vn
ekspert 37 expert
słodki 141 sweet; cute
odnaleźć 353 to find, to track down, to recover =odnajdywać
z-|musić 99 to force, to make (someone do something) <musieć =zmuszać #make
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
prze-|moc 74 violence, force <moc #over
równy 5 equal; even, level, flat
prezentować 11 to present, to show =zaprezentować
handel 502 trade, commerce
bez-|po-|średni 229 direct, immediate; straightforward <pośredni ~ADJ:neg
Tom 42 a man’s name
po-|bliż|-e 96 vicinity; (w pobliżu) nearby <bliski #by
spory 213 sizeable, considerable, fairly big
Adam 42 a first name
dbać 65 to take care (of: o), to care (about: o) =zadbać
wy-|miar 27 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 12 Spanish <Hiszpania ~ADJ:ski
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 83 context
zero 209 zero, nil
rejon 4 area, district, region
film|-owy 0 film-, cinematic <film ~ADJ:owy
za-|ufać 225 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
zamek 363 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 59 phenomenon <zjawić #||(noun)
u-|twór 73 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 7 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 49 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 19 offer; range (of goods, services)
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
tom 4 volume (a book in a set)
idiota 138 idiot
ruszyć 15 to set off, to start; to move, to touch =ruszać
za-|sług|-iwać 801 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 95 to disappear, to vanish <niknąć =znikać
osiem 594 eight
dach 72 roof
zamierzać 258 to intend, to be going to
spodziewać 7 (się) to expect
szkol|-enie 2 training (course) <szkolić ~NOM:vn
ucho 738 ear; handle (of a cup)
ofer|-ować 11 to offer <oferta =zaoferować ~VRB:ować
pokonać 33 to defeat, to beat, to overcome =pokonywać
wzór 73 pattern, design; model; formula
statystyka 20 statistics
niszczyć 77 to destroy, damage, ruin =zniszczyć
budżet 9 budget
demokrat|-yczny 5 democratic <demokracja ~INTL:yczny
status 4 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 50 to visit =odwiedzać
u-|ciec 739 to run away, to escape <ciec =uciekać #away
teatr 27 theatre
aktor 31 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadzać 65 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf
sto 705 a hundred
dziwić 476 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
temperatura 24 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
o-|ceniać 7 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf
bok 13 side
rośl|-ina 6 plant <rosnąć #|(noun)
procent 640 per cent, percentage; interest
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 126 Israel
wspóln|-ota 19 community, commonwealth <wspólny
zawrzeć 184 to conclude (a deal); to include =zawierać
wło|-ski 12 Italian <Włoch ~ADJ:ski
medal 49 medal
o-|kreśl|-enie 2 term, expression <określić ~NOM:vn
czyn|-nik 18 factor; (chemical) agent <czynny ~SFX:nik
ochota 19 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 639 to desire, to wish, to long for
planeta 19 planet
o-|świadcz|-yć 222 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
brytyj|-ski 12 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 12 Ukrainian <Ukraina ~ADJ:ski
lekki 541 light (not heavy), slight, mild
cykl 447 cycle; series
pozbawić 45 to deprive (of something) =pozbawiać
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
śląsk|-i 12 Silesian <Śląsk
mila 69 mile
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 65 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
literatura 24 literature
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 2 management <zarządzać ~NOM:vn
znacz|-ny 5 considerable, substantial <znak ~ADJ:ny
ostry 356 sharp; hot, spicy; severe, acute
jajo 248 egg; testicle (informal)
cud|-owny 5 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 51 nose
gej 84 gay man
krzyż 53 cross; lower back
po-|radz|-ić 299 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
ślad 26 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
myśl|-enie 2 thinking <myśleć ~NOM:vn
imigr|-ant 37 immigrant <imigrować #|one who
po-|siada|-nie 2 possession <posiadać ~NOM:vn
gorący 491 hot; ardent, heartfelt
zima 6 winter
rezultat 9 result, outcome
po-|ruszać 7 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf #done|move
skupić 45 to gather, to focus; (się) to concentrate =skupiać
Paryż 180 Paris
kontrol|-ować 11 to check, to control <kontrola =skontrolować ~VRB:ować
rewolucja 1 revolution
dłoń 457 hand, palm
kwota 19 amount, sum (of money); quota
przy-|gotowa|-nie 2 preparation <przygotować ~NOM:vn
wstyd 26 shame, embarrassment
przedsiębiorca 44 entrepreneur, business owner
sugerować 11 to suggest, to imply =zasugerować
plecy 89 back (of the body)
szczegól|-ny 5 special, particular <szczegół ~ADJ:ny
obywatel|-ski 12 civic, civil, citizen’s <obywatel ~ADJ:ski
prze-|rwać 109 to interrupt, to break off, to stop <rwać =przerywać #through
rocz|-n|-ica 28 anniversary <roczny #||thing
Jacek 67 a man’s name
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
ciemny 5 dark; (informal) dim, ignorant
tajemn|-ica 28 secret, mystery <tajemny #|thing
głęboki 485 deep, profound
różn|-ić 380 to make different; (się) to differ (from: od) <różny ~VRB:ić
pusty 86 empty, hollow
szereg 13 row, series; a number (of)
dział|-acz 32 activist; (party, sports) official <działać ~SFX:agent
polecić 57 to recommend; to instruct, to order =polecać
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 65 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
cud|-o 444 a marvel, a beauty <cud
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
humor 27 mood; humour
wy-|kształc|-ić 57 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
norma 6 norm, standard
po-|lecieć 367 to fly, to go by plane; to rush off <lecieć =lecieć #off
port 9 port, harbour
towarzysz|-yć 111 to accompany, to go with <towarzysz #|(verb)
przekona|-nie 2 conviction, belief <przekonać ~NOM:vn
fotografia 1 photograph, photography
dziesięć 203 ten
korzyść 8 benefit, advantage
po-|zdrawiać 112 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf
Moskwa 6 Moscow
mur 27 wall (of brick or stone)
news 231 news item, piece of news
trybunał 34 tribunal, court
wy-|zwać 109 to challenge; to call names, to insult <zwać =wyzywać #out
szanować 11 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 54 tournament
ząb 806 tooth
płac|-a 28 pay, wages, salary <płacić
wy-|buch 72 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
ekipa 6 team, crew
wy-|wołać 33 to cause, to trigger; to call out <wołać =wywoływać #out
taniec 252 dance, dancing
populacja 1 population
za-|pewniać 7 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf
lew|-o 14 left (w lewo: to the left) <lewy
most 83 bridge
ekran 4 screen
przód 649 front
zdarz|-enie 2 incident, occurrence <zdarzyć ~NOM:vn
jezioro 209 lake
Śląsk 18 Silesia
wy-|zwa|-nie 2 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 25 air, flight, aviation <lotnik
metro 209 underground, metro
Ela 305 a woman’s name <Elżbieta
prze-|trwać 108 to survive, to last, to endure <trwać #through
olimpij|-ski 12 Olympic <olimpiada ~ADJ:ski
deszcz 75 rain
set|-ka 3 hundred, group of a hundred <sto #|thing
od-|wołać 33 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
z-|gromadz|-enie 2 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 34 signal; tone (on the phone)
prąd 26 electricity, current; trend
Michał 178 a first name
Azja 1 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
śmieć 721 piece of rubbish; scum (a person)
zwolennik 17 supporter, follower, advocate
nie-|zły 575 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
mylić 171 to confuse, mix up; (się) to be wrong =pomylić
kocha|-nie 2 darling, love <kochać ~NOM:vn
po-|szuk|-iwa|-nie 2 search <poszukiwać ~NOM:vn
obraz|-ek 22 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 5 necessary, essential
o-|głosz|-enie 2 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 7 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 74 guard, watch; (fire) brigade
wy-|brzeż|-e 96 coast, seaside, shore <brzeg #out
atmosfera 24 atmosphere
postępowa|-nie 2 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 54 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 157 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
pilot 37 pilot; tour guide; remote control
scenariusz 53 script, screenplay; scenario <scena
informować 11 to inform =poinformować
mail 282 email
kręcić 159 to turn, spin; to shoot (a film); (się) to spin, go round =zakręcić
atak|-ować 11 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 120 to develop; to unroll, to unfold =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
narzekać 65 to complain (about: na), moan
blok 13 block; block of flats; pad (of paper)
żądać 7 to demand =zażądać
za-|stosowa|-nie 2 application, use <zastosować ~NOM:vn
istota 19 essence; being, creature
groz|-ić 496 to threaten <groza =zagrozić #|(verb)
drobny 5 small, fine; minor
po-|rozumieć 627 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
prze-|bywać 16 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 2 trust <zaufać ~NOM:vn
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 224 a first name
po-|pełn|-ić 41 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 1 term of office
produk|-ować 11 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 37 agent; spy, secret agent
obawiać 258 (się) to be afraid, fear
kontynuować 11 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
środk|-owy 0 middle, central <środek ~ADJ:owy
argument 9 argument, reason (for or against)
współ-|prac|-ować 107 to cooperate, to work together <pracować #together
Dania 1 Denmark
u-|szkodz|-ić 50 to damage, to injure <szkodzić =uszkadzać #done
twierdza 28 fortress, stronghold
wizja 1 vision
kupa 6 heap, pile; poo
kojarzyć 77 to associate; to know, to recognise =skojarzyć
od-|zyskać 33 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 754 wind
życz|-enie 2 wish <życzyć ~NOM:vn
towar 27 goods, product, commodity
na-|uczać 7 to teach (formal) <nauczyć =nauczyć ~ASP:ipf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
u-|moż|-liw|-iać 16 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 32 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
realiz|-acja 1 carrying out, implementation, execution <realizować ~INTL:cja
kadra 24 staff, personnel; national team
kilkanaście 303 a dozen or so (11 to 19) <kilka
wy-|chować 33 to bring up, to raise <chować =wychowywać #to the end|rear
we-|zwać 109 to summon, to call <zwać =wzywać #up
po-|wieść 8 novel <powiedzieć
konstruk|-cja 1 construction, structure <konstruować ~INTL:cja
Janusz 84 a man’s name
koleś 526 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 54 palace
tłum 4 crowd
wideo 63 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
kapitan 42 captain
oficer 116 officer (military, police)
spokoj|-ny 5 calm, quiet, peaceful <spokój ~ADJ:ny
wy-|tłumacz|-yć 15 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
wyraz 4 word; expression <wyrazić
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 44 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 3 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 6 the press; (printing) press
Indie 177 India
poraż|-ka 3 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 3 T-shirt, sports shirt <koszula ~DIM:fn
Węgr|-y 751 Hungary <Węgier
ratować 11 to save, to rescue =uratować
Tomasz 80 a first name
Australia 1 Australia
ścieżka 3 path, track
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
s-|pędzać 7 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 749 coal; carbon
popul|-arn|-ość 8 popularity <popularny ~SFX:osc
Meksyk 13 Mexico; Mexico City
wyrażać 7 to express <wyrazić =wyrazić
wizerunek 21 image, likeness
Krzysztof 42 a first name
matematyka 20 mathematics, maths
późny 5 late
u-|do-|wod|-n|-ić 41 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 2 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
po-|wołać 33 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
o-|pierać 7 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 2 expectation <oczekiwać ~NOM:vn
kilometr 70 kilometre <metr
wątpić 205 to doubt, to have doubts (about: w) =zwątpić
Wisła 762 the Vistula (a river)
s-|palić 40 to burn, to burn down <palić =spalać #down|burn
wybaczyć 15 to forgive, to excuse =wybaczać
sektor 70 sector
mieszać 7 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 20 graphics, graphic art; print
terytorium 58 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 2 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 2 statement <oświadczyć ~NOM:vn
tablica 28 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
roz-|miar 27 size, dimension, extent <miara #(faded)
wy-|cofać 33 to withdraw, to pull out <cofać =wycofywać #out
wy-|bor|-ca 44 voter <wybory ~SFX:agent
po-|jedyn|-czy 25 single, individual; singular <jeden #one by one||(adjective)
s-|pełniać 7 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 31 public prosecutor
księżyc 180 moon
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
bram|-ka 3 goal (in sport); small gate <brama ~DIM:fn
po-|praw|-a 6 improvement <poprawić ~NOM:zero
po-|wiedz|-enie 2 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
śledz|-ić 117 to follow, to track, to spy on <ślad #|(verb)
żydow|-ski 12 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 21 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 672 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 44 winner, victor <zwyciężyć ~SFX:agent
generał 178 general (an army officer)
tor 27 track, lane; path, course
ode-|jś|-cie 23 departure <odejść ~NOM:vn
wy-|pełn|-ić 41 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
finał 34 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
cisz|-a 28 silence, quiet <cichy
twardy 289 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 1 England
akt|-ywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 117 to wake, to arouse; (się) to wake up =obudzić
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
puchar 27 cup (a trophy), goblet
tragedia 1 tragedy
podziać 617 to mislay; (się) to get to, to vanish =podziewać
kłamać 301 to lie, tell lies =skłamać
organiz|-ator 31 organiser <organizować #|one who
Julia 1 a first name
bomba 6 bomb
Rosj|-anin 170 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 225 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 42 a man’s name
przerażać 123 to terrify, to scare, to horrify <przerazić =przerazić
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
za-|wiesić 99 to hang up; to suspend <wieszać =zawieszać #for keeps
komputer|-owy 0 computer- <komputer ~ADJ:owy
do-|wol|-ny 5 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
sekcja 1 section, department; post-mortem
spór 73 dispute, argument <spierać
Lech 80 a man’s name
kodeks 4 code (of laws or rules)
reguła 119 rule, principle
Szwecja 1 Sweden
procedura 24 procedure
finans|-ować 11 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 283 Belarus
o-|płat|-a 19 fee, charge <opłacić ~NOM:zero
u-|śmiech 72 smile <uśmiechnąć ~NOM:zero
dziki 473 wild, savage
zyskać 33 to gain, to win; to profit =zyskiwać
Berlin 51 Berlin
o-|pór 73 resistance, opposition <oprzeć ~NOM:zero
podlegać 16 to be subject to, to come under
lina 6 rope, cable
ob-|sług|-a 47 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 558 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 2 understanding <zrozumieć ~NOM:vn
przywódca 44 leader
z-|niszcz|-enie 2 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 2 exercise <ćwiczyć ~NOM:vn
żółty 148 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
ciepł|-o 118 warmth, heat <ciepły
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 19 debate
skrzydło 118 wing
zasób 167 resource, stock, supply
pacz|-ka 3 packet; parcel; group of friends <paka ~DIM:fn
o-|graniczać 7 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
sięgać 65 to reach (for: po; up to: do) <sięgnąć =sięgnąć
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
muzułmanin 343 Muslim
rasa 6 race (of people); breed
wada 29 fault, defect, drawback
ruszać 7 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 2 teaching <nauczać ~NOM:vn
uniknąć 382 to avoid, to escape =unikać
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
głup|-ota 19 stupidity, foolishness <głupi
moda 91 fashion
wnętrze 64 interior, inside
izba 6 chamber, house (of parliament); room
wier|-ny 5 faithful, loyal <wiara ~ADJ:ny
zastanowić 802 to make (someone) think; (się) to think over =zastanawiać
ostatecz|-ny 5 final, ultimate <ostatek ~ADJ:ny #the last
na-|piąć 567 to tighten, tense <piąć =napinać #|stretch
obaw|-a 6 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 202 finance, finances
z-|bliżać 16 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf
realny 5 real, actual; realistic, feasible
spodnie 157 trousers
widz 80 viewer, spectator <widzieć
mucha 151 fly (an insect); bow tie
dostarczać 7 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 135 to catch, to grab <łapać =łapać ~ASP:pf
s-|podobać 121 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 24 pension, retirement <emeryt #|-ure
infra-|struktur|-a 24 infrastructure <struktura #below
fałsz|-ywy 39 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 31 editor, journalist <redagować #|one who
aborcja 1 abortion
aspekt 9 aspect
książę 536 prince, duke
Brazylia 1 Brazil
show 318 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
trening 13 training, practice, workout <trenować
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
cień 105 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 167 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 5 artificial, fake, false <sztuka ~ADJ:ny
do-|czekać 108 to live to see; (się) to wait and finally get <czekać #as far as
logo 63 logo
Holandia 1 the Netherlands, Holland
gorąc|-o 312 heat; hot (of weather), warmly <gorący
dostarczyć 15 to deliver, to supply, to provide =dostarczać
u-|trat|-a 19 loss <utracić ~NOM:zero
powyż|-szy 113 the above, given above <powyżej #|of …
gen 4 gene
burza 28 storm, thunderstorm
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 3 bathroom <łaźnia ~DIM:fn
kłopot 9 trouble, problem
słyn|-ny 5 famous, renowned <słynąć ~ADJ:ny
placówka 3 institution, facility; (diplomatic) post
info 63 info <informacja
Grzegorz 80 a man’s name
kontrakt 9 contract
Lublin 51 Lublin (a city in eastern Poland)
wiersz 53 poem, verse; line (of text)
pizza 28 pizza
Korea 1 Korea
filozofia 1 philosophy
publikować 11 to publish =opublikować
po-|roz-|mawi|-ać 108 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
roz-|szerz|-yć 15 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
Turcja 1 Turkey
danie 2 dish, course (of a meal)
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 24 letter (of the alphabet)
nie-|zwykły 55 unusual, extraordinary <zwykły ~ADJ:neg
kula 69 ball (sphere); bullet; crutch
nóż 578 knife
kryt|-yk 17 critic, reviewer <krytyka
kieszeń 125 pocket
szlak 13 trail, route
butelka 3 bottle
po-|mieścić 79 to hold, to accommodate, to fit <mieścić =mieścić #done
szczery 712 sincere, honest, frank
znacz|-ący 25 significant, meaningful <znaczyć ~PART:acy #mean
strój 85 outfit, dress, costume
trend 26 trend
jesień 125 autumn
dal 197 the distance; (skok w dal) long jump
bzdura 24 nonsense, rubbish
anioł 408 angel
branża 28 industry, line of business
faza 6 phase, stage
czyn 4 act, deed, action
baba 6 (often rude) woman, old woman
litera|-cki 12 literary <literat ~ADJ:ski
żal 54 regret, sorrow; grudge
biskup 60 bishop
koment|-ować 11 to comment on <komentarz =skomentować ~VRB:ować
modlić 564 (się) to pray =pomodlić
za-|chęcać 7 to encourage <zachęcić =zachęcić ~ASP:ipf
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
przyjazn|-y 650 friendly <przyjaźń
Marcin 42 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 6 gate, gateway
pan|-n|-a 158 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 19 mark, score; (diplomatic) note
potęż|-ny 5 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 7 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 3 princess <książę ~SFX:fem
arab|-ski 12 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
przyjaźń 125 friendship
ob-|rażać 7 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 107 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 55 constant, continuous <ciągnąć #|…-ed
Syria 1 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 1 collection
cytat 9 quotation, quote <cytować
po-|żar 27 fire, blaze <żar #all over
o-|tocz|-enie 2 surroundings <otoczyć ~NOM:vn
świeży 725 fresh, recent
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 21 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 21 meal <posilić ~NOM:ek
barwa 6 colour, shade; tone (of a voice)
ciasto 435 cake; dough, pastry
pasażer 116 passenger
prezyden|-cki 12 presidential <prezydent ~ADJ:ski
duma 6 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
wirus 137 virus
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
nastrój 85 mood, atmosphere <nastroić
królew|-ski 12 royal, king’s <król ~ADJ:ski
autor|-ka 3 author (a woman) <autor ~SFX:fem
gram 51 gram
departament 9 department (of a ministry)
odwiedzać 7 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 72 laughter, laugh <śmiać
przygoda 91 adventure
godny 5 worthy, dignified
kąt 144 corner; angle
propaganda 29 propaganda
szok 13 shock
legenda 29 legend; key (to a map)
przyjaźn|-ić 651 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
tempo 14 pace, speed, tempo
cal 126 inch
laska 3 walking stick, cane; babe (slang)
wy-|stąp|-ienie 2 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 2 education (what one has) <wykształcić ~NOM:vn
islam 4 Islam
Kanada 29 Canada
towarzysz 32 companion; comrade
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
chłop 428 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 52 small town <miasto ~DIM:fn
wieża 28 tower; rook (in chess)
za-|mieszkać 33 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 2 employment <zatrudnić ~NOM:vn
trzeć 302 to rub, to grate =zetrzeć
szary 213 grey; drab, ordinary
pokład 26 deck; (na pokładzie) on board; (coal) seam
dziewięć 203 nine
sms 693 text message
pozwol|-enie 2 permission, permit <pozwolić ~NOM:vn
trafiać 16 to hit (a target); to get to, to end up <trafić =trafić
na-|pię|-cie 23 tension; voltage <napiąć ~NOM:vn #|stretch
defini|-cja 1 definition <definiować ~INTL:cja
ciśn|-ienie 2 pressure, blood pressure <cisnąć ~NOM:vn
okropny 5 terrible, awful, horrible
u-|ciecz|-ka 3 escape, flight <uciec ~NOM:ek
ekonomia 1 economics
u-|jawn|-ić 41 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 32 officer (of the police or a similar service) <funkcja
grzech 72 sin
Stanisław 42 a first name
powtórzyć 15 to repeat; to revise (for a test) =powtarzać
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 5 exact, precise; thorough
koncepcja 1 concept, idea, plan
unikać 7 to avoid <uniknąć =uniknąć
do-|rosnąć 461 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 12 Christian <chrześcijanin ~ADJ:ski
turysta 43 tourist
u-|bez-|piecz|-yć 15 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
dwór 73 manor house; court; (na dworze) outside
kompleks 4 complex
nie-|spodzi|-anka 3 surprise <spodziewać ~NOM:ek #not
strzał 34 shot <strzelić
załoga 179 crew, staff, workforce
po-|zbyć 635 (się) to get rid of <zbyć =pozbywać #done
Józef 42 a first name
prokurat|-ura 24 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 177 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 179 floor
klatka 3 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
ze-|trzeć 814 to wipe off, to rub out; to grate <trzeć =ścierać #off
emi|-sja 1 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 1 coalition
złodziej 821 thief
bateria 1 battery; mixer tap
wrog|-i 244 hostile, enemy <wróg
front 9 front, front line
wzrok 13 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
u-|czyn|-ić 93 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 396 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
Włoch 236 Italian (a man)
dążyć 143 to strive (for: do), to aim (at: do)
żreć 829 to scoff, to gobble; to eat (of animals) =zeżreć
wy-|jaśn|-ienie 2 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 14 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
honor 27 honour
u-|ruch|-om|-ić 45 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 21 thread, plot, strand
toczyć 77 to roll; to wage (war); (się) to go on =potoczyć
róg 223 corner; horn
krąg 530 circle, ring
temat|-yka 20 subject matter, themes <temat ~INTL:yka
terapia 1 therapy, treatment
miliard 341 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 170 a Christian
rekord 26 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 2 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 52 egg <jajo ~DIM:fn
piętro 122 floor, storey
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
depresja 1 depression
o-|kręg 13 district; (electoral) constituency <krąg #around
grec|-ki 12 Greek <Grecja ~ADJ:ski
Franciszek 67 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 70 television set, TV <telewizja #|thing that
kradz|-ież 74 theft, stealing <kraść #|(noun)
autor|-ski 12 author’s, copyright; original <autor ~ADJ:ski
pierś 308 breast, chest
kryt|-yk|-ować 11 to criticise <krytyka =skrytykować ~VRB:ować
metal 49 metal; heavy-metal fan (slang)
do-|wód|-ca 44 commander <dowodzić ~SFX:agent
ufać 65 to trust =zaufać
lokaliz|-acja 1 location, site; locating <lokalizować ~INTL:cja
msza 181 mass (in church)
nadzór 73 supervision, oversight
za-|pach 72 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
przeć 643 to push, to press (for: do)
prezent|-acja 1 presentation <prezentować ~INTL:cja
charakteryst|-yczny 5 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 24 final secondary-school exam
o-|garnąć 106 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around|gather
od-|nies|-ienie 2 reference <odnieść ~NOM:vn
kibic 84 fan, supporter (of a team)
prze-|wid|-ywać 56 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
gabinet 9 office, study; doctor’s surgery; cabinet
kopać 154 to dig; to kick =wykopać
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 518 several dozen (20 to 99) <kilka
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 81 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
zlecić 57 to commission, to assign, to order (work) =zlecać
targ 13 market; (in the plural) trade fair
kongres 4 congress, convention
obydwa 581 both <dwa
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 24 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 30 power station, power plant <elektryczny ~SFX:place
u-|praw|-n|-ić 41 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
bar 27 bar, snack bar
kapitał 34 capital (money)
za-|palić 40 to light, to switch on; to have a smoke <palić =zapalać #starting|burn
dol|-ina 6 valley <dół #|(noun)
adwokat 37 lawyer, barrister
rzeczyw|-isty 86 real, actual <rzecz #|(adjective)
inteligent|-ny 5 intelligent, clever <inteligencja ~ADJ:ny
runda 29 round (in sport, of talks)
blok|-ować 11 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 119 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 3 dress <suknia ~DIM:fn
dekada 29 decade
regul|-acja 1 regulation, adjustment <regulować ~INTL:cja
Jerzy 508 a first name
rejestr 27 register, record
komplet|-ny 5 complete, total <komplet ~ADJ:ny
obiet|-nica 28 promise <obiecać #|thing
po-|rwać 109 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 549 tear, teardrop
po-|mieszcz|-enie 2 room, space <pomieścić ~NOM:vn
cmentarz 53 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 1 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 1 substance
u-|bez-|piecz|-enie 2 insurance <ubezpieczyć ~NOM:vn
skupiać 65 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 56 to carry out, to make; to accomplish <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
piekło 266 hell
plik 13 (computer) file; bundle, wad
u-|suwać 7 to remove, to delete <usunąć =usunąć ~ASP:ipf
prać 638 to wash (clothes) =wyprać
rejestr|-acja 1 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 2 suffering <cierpieć ~NOM:vn
wz-|moc|-n|-ić 41 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
za-|pewn|-ienie 2 assurance <zapewnić ~NOM:vn
gdańsk|-i 12 of Gdańsk <Gdańsk
u-|woln|-ić 41 to free, to release <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 31 (film, theatre) director
sekretarz 32 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 7 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 41 to make available, to share <dostępny =udostępniać ~VRB:ić #make
prze-|kraczać 7 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf
wy-|bit|-ny 5 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 1 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 4 Rome
malować 11 to paint; (się) to put on make-up =namalować
willa 69 villa, detached house
z-|więk|-sz|-ać 7 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 6 layer; (social) class
łapać 154 to catch, to grab =złapać
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 1 licence
spojrz|-enie 2 look, glance <spojrzeć ~NOM:vn
parafia 1 parish
pas|-ek 22 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 469 twenty
morder|-ca 44 murderer, killer <mordować ~SFX:agent
u-|za-|sad|-n|-ić 41 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
obiec|-ywać 347 to promise <obiecać =obiecać ~ASP:ipf
urocz|-y 25 charming, lovely <urok
suchy 330 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 313 to congratulate =pogratulować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
o-|drob|-ina 6 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
z-|god|-ny 5 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 140 pig; swine (a person)
po-|łoż|-enie 2 location, position <położyć ~NOM:vn
kół|-ko 52 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
milczeć 212 to be silent, say nothing
reagować 38 to react, to respond (to: na) =zareagować
Mateusz 84 a first name
język|-owy 0 language-, linguistic <język ~ADJ:owy
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
mem 4 meme
Egipt 9 Egypt
brzuch 152 stomach, belly
zapas 4 supply, stock, reserve
walić 171 to bang, to hit; (się) to collapse =walnąć
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
cen|-ny 5 valuable, precious <cena ~ADJ:ny
technikum 58 technical secondary school
eksperyment 9 experiment
ulec 743 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
o-|cen|-ić 93 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 45 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
tył|-ek 22 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 29 counter (in a shop)
interpret|-acja 1 interpretation <interpretować ~INTL:cja
katolik 17 Catholic (a person)
zdolny 5 able, gifted; capable (of: do)
uderz|-enie 2 blow, hit, stroke <uderzyć ~NOM:vn
pod-|kreślić 40 to emphasise, to stress; to underline <kreślić =podkreślać #under
zdoby|-wać 7 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf #|keep …ing
prze-|słuchać 33 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
s-|tar|-cie 23 clash <zetrzeć ~NOM:vn #together
nastolatek 67 teenager
dramat 9 drama; tragedy
z-|woln|-ienie 2 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 67 uncle <wuj #|little, fondly
głód 62 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 680 senator <senat #|one who
łeb 548 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
płacz 54 crying, weeping <płakać
krzywda 29 harm, wrong, injustice
szyja 190 neck
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 3 two, number two; pair <dwa #|thing
węgier|-ski 12 Hungarian <Węgier ~ADJ:ski
u-|zbro|-ić 165 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
autostrada 29 motorway
frank 68 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
tłumić 139 to suppress, to stifle, to muffle =stłumić
plot|-ka 3 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 742 beloved, favourite <kochać ~PART:ny #done
s-|pytać 33 to ask <pytać =pytać #done
potencjał 34 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 2 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 108 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
żal|-ić 825 (się) to complain, to pour out one’s grief <żal #|(verb)
samot|-ny 5 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 11 to ignore =zignorować
tęsknić 380 to miss, to long (for: za) =zatęsknić
Czech 236 a Czech
zegar|-ek 22 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce <niski =obniżać ~VRB:ić #make|low
singiel 686 single person; single (record)
lis 314 fox; sly person
z-|głaszać 7 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf
oblicze 580 face (literary); (w obliczu) in the face of
słychać 35 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 25 children’s, child’s; childlike <dziecko
róża 28 rose
wilk 68 wolf
senat 9 senate, upper house of parliament
do-|ceniać 7 to appreciate, to value <docenić =docenić ~ASP:ipf
drewno 192 wood, timber
stres 4 stress
za-|burz|-enie 2 disorder <zaburzyć ~NOM:vn
mazowie|-cki 12 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 50 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 6 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 12 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 2 conscience
po-|starać 369 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 2 equipment <wyposażyć ~NOM:vn
remont 9 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 25 feminine, female, women’s <kobieta
kwalifik|-acja 1 qualification <kwalifikować ~INTL:cja
poeta 138 poet
dystans 191 distance; detachment, reserve
święt|-ować 11 to celebrate <święto ~VRB:ować
u-|rodz|-enie 2 birth <urodzić ~NOM:vn
obiecać 349 to promise =obiecywać
Wojciech 80 a first name
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
z-|dążyć 808 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 16 to beg, to implore
do-|jś|-cie 23 access, approach <dojść ~NOM:vn
u-|kry|-cie 23 hiding, concealment <ukryć ~NOM:vn
okręt 9 ship, warship
morda 29 muzzle, snout; gob (rude)
banda 29 gang, bunch
Mikołaj 324 a man’s name; Santa Claus
polować 107 to hunt (for: na) =upolować
federacja 1 federation
łapa 6 paw; hand, mitt (informal)
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 24 scandal, shady affair
akceptować 11 to accept, to approve =zaakceptować
Francuz 60 Frenchman <Francja
korzeń 105 root
po-|z-|o-|staw|-ić 45 to leave, to leave behind <zostawić =pozostawiać #behind
sól 697 salt
moralny 5 moral
lokal 49 premises; bar, restaurant
końc|-owy 0 final, closing <koniec ~ADJ:owy
oper|-ator 31 operator (of a machine, a camera, a network) <operować #|one who
postrzegać 7 to perceive, to see (as: jako) <postrzec =postrzec
u-|zależ|-n|-ić 41 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
terror|-ysta 43 terrorist <terror ~INTL:ista
u-|grup|-owanie 2 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 1 review (of a book, a film)
pasja 1 passion
u-|ży|-tek 21 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 2 requirement <wymagać ~NOM:vn
domagać 65 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
zwyczaj 54 habit, custom
sam|-o-|dziel|-ny 5 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 792 to run out, to be missing <braknąć =brakować
kolor|-owy 39 colourful, coloured <kolor ~ADJ:owy
dar 27 gift; talent
puścić 79 to let go, to release; to play (music) =puszczać
przy-|czyn|-ić 219 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 728 bag
Gdynia 30 Gdynia (a port city)
do-|tykać 7 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 2 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 171 to praise; (się) to boast, to show off =pochwalić
korporacja 1 corporation, large company
gol 310 goal (in sport)
ob-|razić 97 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
echo 248 echo
taśma 6 tape, band; (conveyor) belt
bad|-awczy 25 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 20 epoch, era, age
róż|-owy 39 pink <róża ~ADJ:owy
prze-|szkod|-a 91 obstacle, hindrance <przeszkodzić ~NOM:zero
wielkopols|-ki 12 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
kosmos 4 outer space, cosmos
akademi|-cki 12 academic, university <akademia ~ADJ:ski
na-|ruszyć 15 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przeciętny 5 average, ordinary, mediocre
wy-|różn|-ić 41 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
fabuła 119 plot, story (of a film or book)
referendum 58 referendum
inspir|-acja 1 inspiration <inspirować ~INTL:cja
Bydgoszcz 286 Bydgoszcz (a city in Poland)
magia 1 magic
wy-|woł|-ywać 56 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 7 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 369 to manage (to do something)
serwer 70 server (computer)
toler|-ancja 1 tolerance <tolerować ~INTL:cja
Białystok 415 Białystok (a city in eastern Poland)
biblia 1 the Bible
żałos|-ny 124 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 1 closing down, liquidation, removal <likwidować ~INTL:cja
lew 545 lion
za-|łoż|-yciel 129 founder <założyć ~SFX:agent
za-|prosz|-enie 2 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
olej 590 oil (for cooking, for an engine)
równ|-ość 8 equality <równy ~SFX:osc
elita 19 elite
z-|muszać 7 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
przed-|się|wziąć 644 to undertake <wziąć #before|self|take
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 67 marshal; speaker (of parliament)
ster|-ować 11 to steer, to control <ster ~VRB:ować
polec|-enie 2 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over|master
doba 169 24 hours, day and night; era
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
nick 571 username, (online) nickname
grafik 17 graphic designer; rota, schedule (a thing) <grafika
debil 129 (insulting) moron, idiot
start|-ować 38 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 1 update, updating <aktualizować ~INTL:cja
nastolat|-ka 3 teenager (a girl) <nastolatek ~SFX:fem
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 88 mad, crazy, wild <szaleć ~PART:ny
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
u-|kraść 383 to steal <kraść =kraść ~ASP:pf
ze-|rwać 109 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
świąt|-ynia 140 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 7 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 28 the left (in politics) <lewy #|thing
gala 69 gala, awards ceremony
nud|-ny 5 boring, dull <nuda ~ADJ:ny
masło 316 butter
mit 9 myth
u-|stanowić 166 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
sam|-o-|rząd 26 local government, self-government <rząd ~CMP:compound #self||government
logika 20 logic
rocz|-ek 662 first birthday; a year old <rok ~DIM:m
miecz 53 sword
rol|-nicz|-y 25 agricultural, farming <rolnik
szkod|-liwy 39 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
kalendarz 53 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 30 imagination <wyobrazić #||(noun)
wstydz|-ić 348 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 19 rocket, missile; (tennis) racket
Aleksander 228 a man’s name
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
Donald 155 a man’s name
tajemn|-icz|-y 25 mysterious <tajemnica
ginąć 309 to perish, to be killed; to get lost =zginąć
radzie|-cki 12 Soviet <rada ~ADJ:ski #council
agresja 1 aggression
po-|mor|-ski 12 Pomeranian, of Pomerania <Pomorze ~ADJ:ski #along|sea
Toruń 105 Toruń (a city)
obchód 62 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 44 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 23 back (of a chair); support <oprzeć ~NOM:vn
z-|dziw|-ić 45 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
sol|-ić 696 to salt <sól =posolić #|(verb)
Aleksandra 279 a first name
cywilizacja 1 civilisation
transmi|-sja 1 broadcast, transmission <transmitować ~INTL:cja
kumpel 537 mate, pal
reprezent|-ant 37 representative; (national) team player <reprezentować #|one who
sław|-ny 5 famous <sława ~ADJ:ny
prze-|widzieć 648 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 6 alternative
współ-|czuć 238 to feel sorry for, to sympathise with <czuć #together
za-|baw|-ka 3 toy <zabawa #||thing
za-|twierdzić 50 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 24 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 32 farmer; host, landlord
minimum 58 minimum, at least
strzała 119 arrow
personel 49 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 2 demand <żądać ~NOM:vn
mijać 7 to pass, go by <minąć =minąć
szafa 6 wardrobe, cupboard
arena 6 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
od-|dal|-ić 40 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
pań|-ski 12 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 84 a first name
o-|siągać 7 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 2 report, account <sprawa ~CMP:compound #matter||give
do-|staw|-ca 44 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 19 a first name
ego 63 ego
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
prze-|słucha|-nie 2 interrogation, hearing; audition <przesłuchać ~NOM:vn
za-|skak|-iwać 98 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
o-|puszczać 7 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
era 24 era, age
u-|szkodz|-enie 2 damage <uszkodzić ~NOM:vn
kryterium 58 criterion
we-|zwa|-nie 2 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 56 to compare <porównać =porównać ~ASP:ipf
dusić 201 to strangle; to stew; (się) to choke =udusić
smak|-ować 38 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 80 a first name
architekt|-ura 24 architecture <architekt #|-ure
bój 85 battle, combat
papieros 90 cigarette <papier
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
wesel|-e 64 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 456 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 1 Ireland
tabletka 3 tablet, pill
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
sowiecki 12 Soviet (often disapproving)
motyw|-acja 1 motivation <motywować ~INTL:cja
chmura 24 cloud
gwarantować 11 to guarantee =zagwarantować
skandal 49 scandal, outrage
zamknię|-cie 23 closing, closure <zamknąć ~NOM:vn
po-|patrzyć 82 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
archiwum 58 archive, archives
dominować 38 to dominate, to prevail =zdominować
laptop 137 laptop
rzadki 141 rare; thin, runny, sparse
kraść 529 to steal =ukraść
za-|bronić 93 to forbid, to ban <bronić =zabraniać #shut
zaleta 19 advantage, virtue, good point
prawd|-o-|podob|-ny 5 probable, likely <prawda ~CMP:compound #truth||like
gardło 118 throat
pierścień 105 ring
prysznic 641 shower (in a bathroom)
poezja 1 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
nie-|poko|-ić 573 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
strzel|-ić 40 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 29 a woman’s name
lustro 122 mirror
po-|grzebać 135 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
inteligencja 1 intelligence; intelligentsia
awans 191 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 5 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 29 poverty; trouble
smutek 21 sadness, sorrow
kar|-ać 513 to punish <kara =ukarać #|(verb)
zł|-ośc|-ić 822 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
nie-|wol|-nik 17 slave <niewola ~SFX:nik
Tadeusz 84 a man’s name
trój|-ka 3 three, number three; group of three <trzy #|thing
mobilny 5 mobile
biologia 1 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
za-|ginąć 226 to go missing, to get lost <ginąć =ginąć #away
absolwent 37 graduate, former student
wy-|starcz|-ający 25 sufficient <wystarczać ~PART:acy
łaska 20 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sond|-aż 75 opinion poll, survey <sondować #|-age
zł|-ość 8 anger, spite <zły ~SFX:osc
za-|nie-|czyśc|-ić 79 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
z-|nikać 16 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 63 anime (Japanese animation)
sojusz 695 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 3 loan <pożyczyć ~NOM:ek
puszcza 28 primeval forest, wilderness
warzywo 14 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 177 negotiations, talks <negocjować #|-tion
indyj|-ski 12 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 5 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
za-|liczyć 15 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
pierwot|-ny 5 original, primary; primeval <pierwszy ~ADJ:ny
koszula 69 shirt
olbrzym|-i 46 huge, gigantic <olbrzym
kolumna 6 column; loudspeaker
szkodz|-ić 249 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 658 councillor <rada ~ADJ:ny #council
o-|strzec 242 to warn (of: przed) <strzec =ostrzegać #(faded)
po-|gadać 108 to have a chat <gadać =gadać #a while
szczegół|-owy 39 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 2 issue, question, problem
słuszny 5 right, fair, justified
transakcja 1 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
Portugalia 1 Portugal
wyraź|-ny 5 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 186 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 7 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 2 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 628 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 56 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 2 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
ląd|-ować 38 to land <ląd =wylądować ~VRB:ować
rudy 325 ginger, red-haired, reddish-brown
atrakc|-yjny 5 attractive <atrakcja ~INTL:yjny
ścigać 7 to chase, to pursue; (się) to race
skarga 47 complaint
dziesiąt|-ka 3 ten, number ten; (plural) dozens <dziesięć #|thing
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 12 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 3 cube; ankle; dice <kość ~DIM:fn
sfera 24 sphere, area
trag|-iczny 5 tragic <tragedia ~INTL:yczny
pieśń 610 song (solemn or traditional), hymn
grosz 53 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 2 study, paper; working out <opracować ~NOM:vn
Edward 155 a man’s name
sprawować 11 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
głos|-ić 201 to proclaim, to preach <głos #|(verb)
Smoleńsk 18 Smolensk (a city in Russia)
dyskutować 11 to discuss, to debate =przedyskutować
Stefan 42 a man’s name
wład|-ca 44 ruler, sovereign <władać ~SFX:agent
zlec|-enie 2 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 2 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 1 integration <integrować ~INTL:cja
Ukrain|-iec 208 Ukrainian (a man) <Ukraina ~SFX:inhab
o-|rzec 592 to rule, to pronounce (in court) <rzec =orzekać #done
z-|walczać 7 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf
kolonia 1 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 47 a woman’s name
męcz|-yć 77 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 2 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 45 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 1 orientation; sense of direction <orientować ~INTL:cja
centrala 69 headquarters, head office; switchboard
łańcuch 152 chain
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 1 pressure
Argentyna 6 Argentina
turyst|-yka 20 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 267 tribe
Rafał 178 a man’s name
sprzątać 7 to clean, to tidy up, to clear away =posprzątać
brzydki 141 ugly; nasty, bad
Iran 4 Iran
legia 1 legion (as in the French Foreign Legion)
u-|czc|-iwy 39 honest, fair <uczcić #||(adjective)
konwencja 1 convention
wy-|puścić 79 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 5 hungry <głód ~ADJ:ny
aktor|-ka 3 actress <aktor ~SFX:fem
ze-|psuć 146 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
kra|-ina 6 land, region <kraj #|(noun)
za-|silać 7 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf
pod-|sum|-owa|-nie 2 summary <podsumować ~NOM:vn
chwał|-a 119 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 7 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 1 discrimination <dyskryminować ~INTL:cja
z-|badać 33 to examine, to investigate, to test <badać =badać ~ASP:pf
prześladować 11 to persecute, to harass, to haunt
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 223 threshold, doorstep
Węgier 750 Hungarian (a man)
sport|-owiec 114 sportsman, athlete <sportowy ~SFX:agent
cytować 11 to quote, to cite =zacytować
legalny 5 legal, lawful
totalny 0 total, complete
liberal|-ny 5 liberal <liberał ~ADJ:ny
ambasador 406 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 53 corridor, hallway
skała 119 rock, crag
grzyb 314 mushroom, fungus
od-|czuwać 7 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 2 expression <wyrazić ~NOM:vn
brud|-ny 5 dirty <brud ~ADJ:ny
za-|tytuł|-ować 100 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 1 cola
do-|puścić 79 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 54 privilege
cen|-ić 427 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
gór|-ski 12 mountain-, of the mountains <góra ~ADJ:ski
po-|pełniać 7 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf
portret 9 portrait
junior 31 junior (in sport or a firm)
przy-|zwycza|-ić 257 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
kontynent 9 continent
Mariusz 84 a man’s name
instal|-acja 1 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
o-|płacać 7 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 3 a first name
za-|mieścić 79 to publish, to post, to place <mieścić =zamieszczać #to a place
paznokieć 333 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 5 lovely, pretty
kuzyn 60 cousin
za-|liczać 7 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 395 to punish <karać =karać ~ASP:pf
wykonaw|-ca 44 performer; contractor <wykonać ~SFX:agent
Antoni 409 a man’s name
ob-|sług|-iwać 98 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 22 sack, bag <wór ~DIM:m
na-|rusz|-enie 2 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 58 laboratory, lab
dot|-acja 1 subsidy, grant <dotować ~INTL:cja
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
waluta 19 currency
domena 6 domain, field; (internet) domain
gest 83 gesture
gust 500 taste (what one likes)
ropa 6 crude oil, petroleum; pus
po-|dziwiać 7 to admire <dziwić #(faded)|wonder
wóz|-ek 22 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
o-|cal|-ić 40 to save, rescue <cały =ocalać ~VRB:ić #make
komun|-ista 43 communist <komunizm ~INTL:ista
chęt|-ny 5 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 78 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 62 circumference; circuit; district <obwodzić ~NOM:zero
potwór 631 monster
kształc|-ić 159 to educate, train <kształt =wykształcić #|(verb)
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 19 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 23 takeover; excitement <przejąć ~NOM:vn
przed|-ni 46 front, at the front <przód #|(adjective)
zdrad|-a 29 betrayal, treason; infidelity <zdradzić
łódz|-ki 12 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 2 arrest <aresztować ~NOM:vn
wisieć 761 to hang
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
wz-|górz|-e 64 hill <góra #up
Litwa 6 Lithuania
od-|czuć 146 to feel, to sense <czuć =odczuwać #back
nerw 4 nerve
kult 9 cult, worship
van 90 van, people carrier
końc|-ówka 3 ending, final part; tip <końcowy
sprawiedliwy 39 just, fair
ankieta 19 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 19 fleet
docierać 16 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 206 Rzeszów (a city in Poland)
marynar|-ka 3 jacket (of a suit); navy <marynarz #|thing
pieszy 113 walking, on foot; pedestrian
intencja 1 intention
bieżący 25 current; running (water)
wygod|-ny 5 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 113 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 2 pollution <zanieczyścić ~NOM:vn
Katarzyna 6 a first name
mięsień 340 muscle <mięso
piln|-ować 11 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 117 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 2 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 1 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 263 Opole (a city)
czekolada 29 chocolate
naczynie 2 dish, vessel, container
u-|sta|-l|-enie 2 finding, arrangement <ustalić ~NOM:vn
makijaż 75 make-up
filtr 281 filter
zezwolić 375 to permit, to allow =zezwalać
skraj|-ny 5 extreme; outermost <skraj ~ADJ:ny
szykować 11 to prepare, to get ready =przyszykować
za-|pal|-enie 2 inflammation <zapalić ~NOM:vn #starting|burn
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Szwajcaria 1 Switzerland
spektakl 49 performance, show, play
nagły 133 sudden, urgent
za-|mieszać 33 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
trawa 6 grass
tendencja 1 tendency, trend
wy-|buchnąć 774 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 104 girl (literary); (plural) girls
przekon|-ywać 646 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
randka 3 date (a romantic meeting)
zazdrośc|-ić 805 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
wart|-ości|-owy 39 valuable <wartość ~ADJ:owy
orzeł 593 eagle; (orzeł czy reszka) heads
Zbigniew 42 a man’s name
świade|-ctwo 14 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 12 Mexican <Meksyk ~ADJ:ski
figura 24 figure, shape; statue; chess piece
Bruksela 1 Brussels
antena 6 aerial, antenna; (na antenie) on air
po-|z-|o-|stawiać 7 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf
toaleta 19 toilet
mokry 213 wet
nagi 244 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 39 raw; strict, severe, harsh
gubernator 31 governor
inwest|-or 31 investor <inwestować #|one who
rezygn|-acja 1 resignation, giving up <rezygnować ~INTL:cja
krawędź 253 edge, brink
puszczać 7 to let go, to release; to play (music) <puścić =puścić
praw|-ica 28 the right (in politics) <prawy #|thing
kancelaria 1 law firm, office; chancellery
ś-|cis|-ły 389 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 1 Norway
konsum|-ent 37 consumer <konsumować #|one who
pita 19 pitta bread
gwaranc|-ja 1 guarantee, warranty <gwarantować #|(noun)
równ|-ać 36 to level, to equate; (się) to equal <równy =zrównać #|(verb)
deska 3 board, plank
izrael|-ski 12 Israeli <Izrael ~ADJ:ski
stara|-nie 2 effort <starać ~NOM:vn
smok 68 dragon
z-|nies|-ienie 2 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
ambasada 29 embassy
Ryszard 155 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 28 town house, old block of flats <kamień #|thing
generacja 1 generation
polka 3 polka (the dance)
tabela 69 table (of data), chart
wy-|płat|-a 19 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 2 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
duch|-owy 0 spiritual <duch ~ADJ:owy
klinika 20 clinic, teaching hospital
Olsztyn 51 Olsztyn (a city in north-east Poland)
ulegać 16 to give in, to yield; to undergo <ulec =ulec
Kazimierz 324 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 49 appeal; assembly, roll call
o-|późn|-ić 41 to delay, to hold up <późny =opóźniać ~VRB:ić #make
piłk|-ar|-ski 12 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 2 treatment <traktować ~NOM:vn
miano 14 name, title (formal)
burz|-yć 77 to demolish; to stir up <burza =zburzyć #|(verb)
zupa 6 soup
o-|la|-ć 262 to ignore, to not bother with (slang) <lać =olewać #all over
za-|mieszk|-iwać 98 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 76 cow
transfer 27 transfer
kilkaset 519 several hundred <kilka
czu|-ły 142 tender; sensitive <czuć #|…-ed
Sara 24 a woman’s name
cenzura 24 censorship
radykalny 5 radical, drastic
lek|-ar|-ski 12 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 47 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
zabytek 21 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
promieni|-ować 38 to radiate <promień ~VRB:ować
lubel|-ski 12 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 42 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dyscyplina 6 discipline; branch (of sport, science)
prze-|nies|-ienie 2 transfer <przenieść ~NOM:vn
wy-|twarzać 7 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
zapobiegać 16 to prevent <zapobiec =zapobiec
wieści 759 news, tidings
suka 20 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 28 cellar, basement <piwo #|thing
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
dystrybu|-cja 1 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 39 disgusting, revolting <obrzydzić ~ADJ:liwy
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
ciekaw|-ost|-ka 3 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
osa 6 wasp
smoleńsk|-i 12 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 28 crowd, throng, masses; (Rzesza) Reich
Joanna 6 a first name
marketing 13 marketing
z-|włok|-a 20 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
komenda 29 command; police headquarters
Kijów 206 Kyiv
troska 20 care, concern, worry
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
po-|wiad|-om|-ić 45 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
okup|-acja 1 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 25 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 2 vocation, calling; call-up <powołać ~NOM:vn
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
ob-|alić 40 to overthrow, topple; to refute <walić =obalać #over|knock down
miękki 141 soft
Słowacja 1 Slovakia
śmierdzieć 722 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 6 window pane, sheet of glass
Małgorzata 19 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 5 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 32 genius
płuco 248 lung
pod-|wyż|-ka 3 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
od-|set|-ek 22 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
wyzwolić 788 to liberate, to free, to release =wyzwalać
bad|-acz 32 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 24 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 2 hunt, hunting <polować ~NOM:vn
tarcza 28 shield; target; dial, disc
Roman 42 a man’s name
czapka 3 cap, hat
koszmar 27 nightmare
etniczny 0 ethnic
ture|-cki 12 Turkish <Turek ~ADJ:ski
portfel 126 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 2 suspension <zawiesić ~NOM:vn
płaski 12 flat
marny 5 poor, meagre, miserable
kardynał 178 cardinal
notat|-ka 3 note, memo <notować ~NOM:ek
o-|strzeż|-enie 2 warning <ostrzec ~NOM:vn
kształt|-ować 11 to shape, form <kształt =ukształtować ~VRB:ować
raj 54 paradise
formuła 119 formula, set form of words
log|-iczny 5 logical <logika ~INTL:yczny
Austria 1 Austria
identyczny 0 identical
z-|mierz|-yć 15 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 148 excellent, superb, outstanding
wy-|wodz|-ić 117 to derive; (się) to come (from: z) <wodzić =wywieść #out
goły 55 naked, bare
tura 24 round (of voting, talks)
roz-|szerz|-enie 2 extension, widening <rozszerzyć ~NOM:vn
Belgia 1 Belgium
świadcz|-enie 2 benefit (payment), service <świadczyć ~NOM:vn #provide
kontynu|-acja 1 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 3 heroine; main character (a woman) <bohater ~SFX:fem
senior 31 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 2 radiation <promieniować ~NOM:vn
Serbia 1 Serbia
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
po-|żegn|-ać 33 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
czerpać 154 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 42 an Arab
Barcelona 6 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 200 minutes, official report; protocol
gol|-ić 311 to shave <goły =ogolić ~VRB:ić
projekt|-ować 11 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 63 Chicago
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
oryginał 34 original
półka 3 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 9 Madrid
mierz|-yć 77 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 3 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 2 query, inquiry <zapytać ~NOM:vn
ceremonia 1 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 21 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 210 revenge <zemścić #|avenge
pielęgn|-iar|-ka 3 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 1 manipulation <manipulować ~INTL:cja
szkło 266 glass (the material)
opona 6 tyre
od-|czu|-cie 23 feeling, sensation <odczuć ~NOM:vn
kosz 53 basket, bin; basketball (informal)
ciekaw|-ić 438 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
świecić 326 to shine, to glow =zaświecić
skromny 5 modest, humble
za-|trzyma|-nie 2 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 12 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 2 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 3 dose <dawać ~NOM:ek
rzym|-ski 12 Roman <Rzym ~ADJ:ski
krąż|-yć 111 to circle, circulate, go round <krąg #|(verb)
dochodz|-enie 2 investigation <dochodzić ~NOM:vn
smacz|-ny 5 tasty, delicious <smak ~ADJ:ny
uniwersalny 5 universal; all-purpose
za-|reagować 186 to react, to respond <reagować =reagować ~ASP:pf
Gabriel|-a 1 a woman’s name <Gabriel
robocz|-y 25 working, work; draft <robota
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
inspirować 11 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 155 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 67 ancestor, forefather <przód #|one who
kurtka 3 jacket
parking 13 car park
powiat|-owy 0 county, district <powiat ~ADJ:owy
Maryja 337 the Virgin Mary
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
za-|dbać 33 to take care (of: o), to see to <dbać =dbać ~ASP:pf
bez-|roboci|-e 64 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
ryj 180 snout (of a pig); mug, face (rude) <ryć
boles|-ny 124 painful, sore <ból ~ADJ:ny
tunel 49 tunnel
dzik 68 wild boar <dziki
za-|rob|-ek 21 earnings, pay <zarobić ~NOM:ek
witryna 6 website; shop window, display case
potęga 47 power, might
po-|godzić 618 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 29 advice, consultation <poradzić ~NOM:zero
na-|razić 97 to expose (to: na), put at risk <razić =narażać #|strike
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 2 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 5 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 12 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 42 guardian, carer, supervisor <opieka #|one who
Kamil|-a 511 a woman’s name <Kamil
kłócić 326 (się) to quarrel, argue =pokłócić
meta 19 finishing line, finish
tlen 4 oxygen
statystyk 17 statistician <statystyka
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 2 message (of a book, a film) <przesłać ~NOM:vn
jama 6 pit, den, burrow; cavity
wąż 747 snake; hose
głąb 484 depth, interior
moneta 19 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 254 bear
uderzać 7 to hit, to strike <uderzyć =uderzyć
s-|pełn|-ienie 2 fulfilment <spełnić ~NOM:vn
Gabriel 80 Gabriel
do-|rastać 16 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
nie-|pokój 574 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
tatu|-aż 75 tattoo <tatuować #|-age
rywal 129 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
za-|awans|-ować 10 to advance, to take further <awansować #done
z-|mniej|-sz|-ać 7 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 24 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 78 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 16 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 1 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 7 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 746 narrow, tight
Artur 116 a man’s name
blok|-ada 29 blockade, block; lock <blokować #|(noun)
korek 22 cork, stopper; traffic jam
o-|głaszać 7 to announce, to declare <ogłosić =ogłosić ~ASP:ipf
charakter|-yzować 11 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 43 homosexual, gay man <homoseksualny
Karol|-ina 6 a woman’s name <Karol #|(noun)
panel 49 panel; panel discussion; laminate floorboard
za-|skocz|-enie 2 surprise <zaskoczyć ~NOM:vn
po-|mylić 40 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 91 freedom, ease
słowa|-cki 12 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniew 4 anger, wrath
gniazdo 487 nest; electric socket
Kamil 84 Kamil
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
zdraj|-ca 44 traitor <zdradzić ~SFX:agent
trwa|-nie 2 duration <trwać ~NOM:vn
Adrian 42 a man’s name
ów|czes|-ny 127 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 76 rebuilding, reconstruction <odbudować #||(noun)
słuchaw|-ka 3 (phone) receiver, earphone, headphone <słuchać ~NOM:ek
u-|kończ|-enie 2 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 113 the following, given below <poniżej #|of …
ław|-ka 3 bench; (school) desk <ława ~DIM:fn
wrażliwy 39 sensitive (to: na)
s-|przeciw|-ić 147 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 3 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 246 both (a man and a woman)
minus 4 minus; drawback
z-|obo-|wiąza|-nie 2 commitment, obligation <zobowiązać ~NOM:vn
trząść 731 to shake; (się) to shiver, to tremble =zatrząść
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 163 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
po-|zdrow|-ić 166 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
Natalia 1 a woman’s name
po-|chwal|-ić 40 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 59 Congo
po-|mył|-ka 3 mistake; wrong number <pomylić ~NOM:ek
stypendium 58 scholarship, grant
tkwić 390 to be stuck, to stay; to lie (in: w)
błęd|-ny 5 wrong, mistaken <błąd ~ADJ:ny
skakać 687 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 53 copy (of a book), specimen
rura 24 pipe, tube
monitor|-ować 11 to monitor <monitor ~VRB:ować
ze-|chcieć 810 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 18 thumb
Laura 24 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 23 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 7 to hide, to put away; to bury; (się) to hide =schować
konfederacja 1 confederation, confederacy
broda 91 beard; chin
muzułmań|-ski 12 Muslim <muzułmanin ~ADJ:ski
Kielce 157 Kielce (a city)
fotel 479 armchair, seat
zakazić 97 to infect, to contaminate =zakażać
s-|krzyż|-owa|-nie 2 crossroads, junction <skrzyżować ~NOM:vn
mechanika 20 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 29 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 90 yuan (the Chinese currency)
za-|szkodz|-ić 215 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 3 contribution, premium, membership fee <składać ~NOM:ek #together|put
pysz|-ny 5 delicious; proud, haughty <pycha ~ADJ:ny
stado 276 herd, flock
dostrzec 242 to notice, to spot =dostrzegać
narracja 1 narration, narrative
pachnieć 600 to smell (of something), to smell nice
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
za-|działać 108 to work, to take effect; to act <działać =działać ~ASP:pf
miś 560 teddy bear, bear
po-|święc|-enie 2 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 106 to move or take back; (się) to step back <cofać =cofać
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
farba 6 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 40 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 2 permit, licence <zezwolić ~NOM:vn
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
sięgnąć 382 to reach (for: po; up to: do) =sięgać
śled|-czy 25 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 136 penis
ulga 47 relief; discount, (tax) allowance
korupcja 1 corruption
Kalifornia 1 California
strzel|-ec 335 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 3 vaccine <szczepić
ze-|staw|-ienie 2 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 1 mafia
kreatyw|-ny 5 creative <kreować ~ADJ:ny
szyć 211 to sew =uszyć
kształc|-enie 2 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 2 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
Henryk 161 a man’s name
wściek|-ły 133 furious, mad; rabid <wściec #|…-ed
o-|krąg|-ły 133 round <krąg #all around||…-ed
żeń|-ski 12 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 81 birth <narodzić #||(noun)
program|-ować 66 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 11 to waste <marny =zmarnować ~VRB:ować
ryż 54 rice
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
ubogi 737 poor
wołać 7 to call, to shout =zawołać
puszka 3 tin, can
solidny 5 solid, sturdy; reliable
u-|sta|-l|-ać 7 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 12 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 307 pound (money or weight)
model|-ka 3 model (a woman) <model ~SFX:fem
komedia 1 comedy
atrakcja 1 attraction
dokona|-nie 2 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 6 Częstochowa (a city in Poland)
asyst|-ent 37 assistant <asystować #|one who
po-|ran|-ek 626 morning <ranek #(faded)
podejrz|-enie 2 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 63 Tokyo
pozór 73 (false) appearance; (na pozór) seemingly
dostrzegać 7 to notice, to see <dostrzec =dostrzec
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 3 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
do-|cen|-ić 93 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 1 demonstration, protest <demonstrować ~INTL:cja
architekt 37 architect
u-|spoko|-ić 165 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
koncern 4 large corporation, group
namiot 9 tent
wątroba 169 liver
horror 27 horror film, horror
traktat 9 treaty; treatise
giełda 29 stock exchange
o-|strzegać 7 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
Radom 265 Radom (a city in Poland)
prze-|prosić 99 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 21 kiss <pocałować ~NOM:ek
płat|-ek 22 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 634 insurgent, fighter in an uprising <powstanie ~SFX:agent
mord 26 murder
zapobiec 799 to prevent =zapobiegać
surow|-iec 132 raw material <surowy #|thing
karmić 139 to feed; to breastfeed =nakarmić
fotka 3 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
gałąź 480 branch, bough
od-|dech 583 breath, breathing <oddychać ~NOM:zero
plec|-ak 18 rucksack, backpack <plecy #|thing
komisarz 32 commissioner; police inspector
ciężar 27 weight, load, burden <ciężki
porucznik 17 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 55 less than, not quite (a whole) <cały ~ADJ:neg
o-|minąć 120 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 303 twelve
ode-|zwać 584 (się) to speak up; to get in touch <zwać =odzywać #back
prze-|kształc|-ić 57 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
form|-alny 5 formal, official <forma ~INTL:alny
po-|woł|-ywać 56 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 31 sponsor
testament 9 will (the document), testament
australij|-ski 12 Australian <Australia ~ADJ:ski
s-|chować 33 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 103 mud
za-|gini|-ony 88 missing, lost <zaginąć ~PART:ny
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
wy-|szuk|-iwać 98 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 1 breeding, rearing, growing <hodować #|(noun)
Indiana 6 Indiana (a US state)
sprzecz|-ny 5 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 26 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 5 dark, gloomy <mrok ~ADJ:ny
starczyć 82 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 439 thin, fine; weak
charytatywny 0 charity, charitable
mebel 163 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
małpa 6 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
zasnąć 271 to fall asleep =zasypiać
irytować 156 to irritate; (się) to get annoyed =zirytować
Hanna 6 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 46 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 25 food, grocery <spożywać #|||(adjective)
podłoże 362 ground, base; substrate; underlying cause
ogóln|-o-|pol|-ski 12 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 3 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 98 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
komora 251 chamber
przy-|bywać 16 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 133 distant, remote
uraz 4 injury, trauma <urazić
sankcja 1 sanction, penalty
u-|pewn|-ić 354 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
trud 26 effort, toil, hardship
monitor 70 monitor, screen
bariera 24 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 24 a first name
karma 6 animal feed, pet food; karma
wariant 9 variant, option
incydent 9 incident
olbrzym 60 giant
pod-|sumow|-ywać 198 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 5 diverse, varied <różny ~CMP:compound #different||kind
filozof 42 philosopher <filozofia
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 2 reinforcement <wzmocnić ~NOM:vn
średn|-ica 28 diameter <średni #middle|thing
od-|różn|-ić 354 to distinguish, to tell apart <różnić =odróżniać #away
za-|braniać 65 to forbid, to ban <zabronić =zabronić ~ASP:ipf
wrocław|-ski 12 of Wrocław <Wrocław ~ADJ:ski
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
kat 516 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
Kolumbia 1 Colombia
po-|ruszyć 15 to move; to raise (a subject) <ruszyć =poruszać #done|move
inspektor 31 inspector
z-|łoż|-e 362 deposit (of ore, gas) <złożyć #together|lay
u-|zupełn|-ić 41 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
moderniz|-acja 1 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
po-|zew 636 lawsuit, writ <pozwać ~NOM:zero
zdradzić 50 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 52 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 6 lamp, light
reżim 4 regime
wahać 16 (się) to hesitate; to vary, to fluctuate =zawahać
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
nasienie 569 seed; semen
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 24 lodgings, quarters
otwór 73 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 54 ball (a formal dance)
rycerz 32 knight
ryzyk|-ować 92 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
pieprz 75 pepper (the spice)
woj 765 warrior (long ago)
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 27 measurement <mierzyć ~NOM:zero #done
półtora 637 one and a half <pół
demon 90 demon
prze-|mów|-ienie 2 speech <przemówić ~NOM:vn
Magdalena 6 a woman’s name
miss 306 beauty queen, Miss (as in Miss World)
klęska 20 defeat, disaster
klasyka 20 the classics
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
wół 767 ox
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 6 ruin
są-|sied|-ni 46 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 42 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 1 verification, check <weryfikować ~INTL:cja
nastroić 165 to tune; to put in a mood =nastrajać
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 5 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 197 bath, bathing <kąpać #|(noun)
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
ideał 34 ideal, perfect example
miód 62 honey; mead
ogon 51 tail
klasyk 17 classic author; a classic (film, book)
pasmo 602 band, strand; (mountain) range; series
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
promień 105 ray, beam; radius
luka 20 gap
klawiat|-ura 24 keyboard <klawisz #|-ure
przerazić 97 to terrify, to horrify =przerażać
kubek 22 mug, cup
ranga 47 rank, status, importance
aleja 190 avenue, tree-lined path
t|-amt|-ejszy 113 local, of that place <tam #||of …
klasyfik|-acja 1 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 3 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełniać 7 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf
Władysław 42 a man’s name
ob-|rad|-y 81 debates, proceedings <radzić #about|advise
identyfik|-acja 1 identification <identyfikować ~INTL:cja
szal|-eć 321 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
z-|u-|ży|-ć 146 to use up, to consume; to wear out <użyć =zużywać #done|(faded)|use
ikona 6 icon
trzydzieści 293 thirty
o-|późn|-ienie 2 delay <opóźnić ~NOM:vn
u-|względn|-ić 41 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 44 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 12 Swedish <Szwed ~ADJ:ski
dramat|-yczny 5 dramatic <dramat ~INTL:yczny
staż 75 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 11 to tolerate, to put up with
spisek 21 conspiracy, plot
u-|trudniać 7 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
strumień 105 stream
kapłan 60 priest
Afganistan 4 Afghanistan
okrutny 5 cruel
potomek 67 descendant
guma 6 rubber; chewing gum
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 11 to analyse <analiza =przeanalizować ~VRB:ować
awaria 1 breakdown, failure, outage
wiary|god|-ny 5 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 191 love affair; romance (novel)
po-|święcać 7 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf
etyka 20 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 6 visa
wóz 214 cart, wagon; car
baz|-ować 38 to be based (on: na), to rely (on: na) <baza ~VRB:ować
tyć 735 to put on weight =przytyć
refleksja 1 reflection, thought
politechnika 20 technical university
wydobyć 164 to extract, to get out; to mine =wydobywać
not|-ować 11 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 16 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 29 lift (in a building)
towarzy|-ski 12 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 27 monastery, convent
wkurzać 16 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 20 Greater Poland (the region around Poznań)
cioc|-ia 172 aunt, auntie <ciotka #|(noun)
efekt|-ywny 5 effective, efficient <efekt ~ADJ:ny
reportaż 75 feature, report, documentary
sonda 29 probe; quick opinion poll
bandyta 138 bandit, thug
kłót|-nia 30 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 392 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 3 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 52 desk <biuro ~DIM:fn
chata 19 cottage, hut; (slang) home
kontrowersja 1 controversy
podziękowa|-nie 2 thanks <podziękować ~NOM:vn
krw|-awy 39 bloody <krew #|full of …
trup 90 corpse, dead body
ciuch 152 (informal) garment; (plural) clothes
za-|sila|-nie 2 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 12 Latin <łacina ~ADJ:ski
kretyn 60 idiot, moron (an insult)
wy-|różn|-ienie 2 distinction, award <wyróżnić ~NOM:vn
dysponować 11 to have at one’s disposal
poduszka 3 pillow, cushion
pęknąć 264 to burst, to crack, to split =pękać
specjal|-izować 385 (się) to specialise (in: w) <specjalny =wyspecjalizować ~VRB:ować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 223 requirement <wymagać
strasz|-yć 77 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
rodzimy 0 native, home-grown, domestic
zgon 4 death (official)
wy-|kląć 398 to curse, to disown <kląć =wyklinać #out
trenować 11 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
wy-|ruszyć 222 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 56 to bring up, to raise <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 209 feather; fountain pen
owca 598 sheep
lord 155 lord
nacjonal|-ista 43 nationalist <nacjonalizm ~INTL:ista
certyfikat 9 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 3 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 21 duel; head-to-head contest <jeden #one by one||thing
przykry 356 unpleasant, upsetting, sad
zakaż|-enie 2 infection <zakazić ~NOM:vn
za-|miesza|-nie 2 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 127 love, romantic <miłość ~ADJ:ny
troll 729 troll
opiek|-ować 107 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 63 Chile
tk|-anka 3 tissue (in the body) <tkać ~NOM:ek
inwazja 1 invasion
u-|jawniać 7 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf
pod-|wyż|-sz|-yć 616 to raise, to increase <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 1 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 53 form (to fill in)
milcz|-enie 2 silence <milczeć ~NOM:vn
jaskinia 140 cave
obsesja 1 obsession
od-|puścić 79 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 258 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 137 banana
za-|grażać 16 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf
dąb 453 oak
kore|-ański 12 Korean <Korea ~ADJ:ski
wy-|rwać 109 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 24 orchestra, band
za-|strzec 242 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
śmiesz|-yć 723 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
psuć 238 to break, to spoil; (się) to break down =zepsuć
manga 47 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
zegar 70 clock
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
srebro 122 silver (the metal)
prze-|sunąć 120 to move, to shift; to postpone <sunąć =przesuwać #across
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
opad 26 rainfall, snowfall, precipitation <opadać
piechota 19 infantry
Alan 42 a man’s name
po-|żądać 48 to desire, to lust after, to covet <żądać #(faded)
ustrój 85 (political) system
ironia 1 irony
zagłada 29 annihilation, extermination; the Holocaust
o-|skarżać 7 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
kanapa 6 sofa, couch
czwór|-ka 3 four, number four; group of four <cztery #|thing
ulot|-ka 3 leaflet, flyer <ulotny #|thing
Praga 47 Prague; also a district of Warsaw
zysk|-iwać 269 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
fascynować 156 to fascinate; (się) to be fascinated =zafascynować
do-|wiad|-ywać 174 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 11 to promote, to spread, to popularise =rozpropagować
litr 70 litre
mix 561 mix, mixture
za-|rządz|-ić 50 to order, to decree <rządzić =zarządzać #done
po-|kry|-cie 23 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 2 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 3 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 158 bath, bathtub
do-|rob|-ek 21 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 11 to load; to charge (a battery) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 12 Asian <Azja ~ADJ:ski
z-|łama|-nie 2 fracture, break <złamać ~NOM:vn
słodycz 74 sweetness; (in the plural) sweets <słodki
cywil 292 civilian
mundur 27 uniform (military, police)
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
prze-|myśl|-enie 2 reflection, thought <przemyśleć ~NOM:vn
Leszek 67 a man’s name
administr|-ator 31 administrator, manager <administrować #|one who
płaszcz 53 coat, overcoat, cloak
ląd|-owa|-nie 2 landing <lądować ~NOM:vn
ran|-ek 22 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 96 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 11 to test <test =przetestować ~VRB:ować
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
dwoje 246 two (children, or a man and a woman)
Miami 63 Miami
pak|-ować 11 to pack, to wrap <paka =spakować ~VRB:ować
stabilny 5 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 3 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
u-|miark|-ować 10 to moderate (umiarkowany: moderate) <miara ~VRB:ować #into shape
psychiatr|-a 655 psychiatrist <psychiatria
węzeł 752 knot; junction
laureat 37 prizewinner, laureate
wykon|-awczy 25 executive <wykonać #|(adjective)
podlas|-ki 12 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 42 a man’s name
set 681 set (in tennis, volleyball)
u-|sił|-ować 107 to try, to attempt <siła ~VRB:ować #(faded)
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
liberał 178 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 64 mercy, compassion
ekonom|-ista 43 economist <ekonomia ~INTL:ista
patrol 49 patrol
farma 6 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
olimpiada 29 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 132 helicopter <śmigło
cebula 69 onion
wściec 773 (się) to get furious =wściekać
ode-|rwać 109 to tear off, to tear away <rwać =odrywać #off
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
wy-|słuchać 33 to listen to, to hear out <słuchać =wysłuchiwać #to the end
żołądek 22 stomach
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 164 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 2 marking, label <oznaczyć ~NOM:vn
kapelusz 53 hat (with a brim)
egip|-ski 12 Egyptian <Egipt ~ADJ:ski
tonąć 309 to drown; to sink =utonąć
za-|plecz|-e 96 back room; facilities; backing, support <plecy #behind
gleba 6 soil
trzy|-dziest|-y 71 thirtieth <trzydzieści
kurier 31 courier
ob-|raż|-enie 2 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 114 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 1 use, operation (of machines); exploitation <eksploatować ~INTL:cja
Watykan 4 the Vatican
kura 24 hen
z-|gwałcić 57 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 3 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 11 to print <druk =wydrukować ~VRB:ować
bydło 118 cattle; (insulting) rabble
od-|mow|-a 76 refusal <odmówić ~NOM:zero
z-|jednocz|-enie 2 unification <zjednoczyć ~NOM:vn
kilogram 51 kilogram <gram
błogosławić 139 to bless =pobłogosławić
osłon|-a 6 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
ob-|jawić 45 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
fantazja 1 fantasy, imagination; flair
opera 24 opera; opera house
chrzest 431 baptism, christening
cudzy 25 someone else’s, other people’s
taktyka 20 tactics
anim|-acja 1 animation <animować ~INTL:cja
druk 13 print, printing; printed form
ryć 211 to dig, to root; to carve
kabel 163 cable
ambicja 1 ambition
zwierzyć 94 (się) to confide (in somebody) =zwierzać
nie-|szczęście 23 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 76 buildings, development; built-in units <zabudować #||(noun)
prognoza 6 forecast, prediction
konsola 69 games console; control panel
Gruzja 1 Georgia (the country)
od-|po-|czyn|-ek 21 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 63 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 1 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 52 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 43 Nazi <nazizm ~INTL:ista
od-|dział|-ywać 218 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
szczepić 711 to vaccinate; to graft (a plant) =zaszczepić
mięs|-ny 127 meat, made of meat <mięso ~ADJ:ny
twór|-czy 25 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
u-|ży|-tk|-ować 11 to use, to make use of <użytek ~VRB:ować #(faded)|use
konsult|-acja 1 consultation <konsultować ~INTL:cja
męczen|-nik 17 martyr <męczyć ~SFX:nik
u-|świadom|-ić 45 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 24 dictatorship <dyktator #|-ure
gwałt|-owny 5 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 78 to fall ill (with: na) <chorować =chorować #starting
absurd 26 absurdity, nonsense
szacować 11 to estimate, to value =oszacować
prawidłowy 39 correct, proper
obserw|-ator 31 observer <obserwować #|one who
u-|względniać 7 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf
Wenezuela 1 Venezuela
beka 20 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 54 fat, grease <tłusty
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
pułapka 3 trap, snare
wyzwol|-enie 2 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 112 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 138 patriot
po-|zdrow|-ienie 2 greeting, regards <pozdrowić ~NOM:vn
żaba 6 frog
narc|-iar|-ski 12 ski, skiing <narciarz ~ADJ:ski
kawał 34 large piece; joke
Emma 6 a woman’s name
rajd 26 rally; group hike, trek; raid
po-|wiad|-om|-ienie 2 notification <powiadomić ~NOM:vn
kier|-ownica 28 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
zalecić 57 to recommend, to advise =zalecać
cesarz 32 emperor
komend|-ant 37 commander, chief (of police) <komenda #|one who
disco 63 disco (the music)
zoo 63 zoo
osiedlać 16 (się) to settle <osiedlić =osiedlić
nasiono 14 seed
holender|-ski 12 Dutch <Holender ~ADJ:ski
s-|króc|-ić 57 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 120 to leave out, to omit, to pass over <minąć =pomijać #over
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
mont|-aż 75 assembly, fitting; (film) editing <montować #|-age
świec|-a 28 candle <świecić
kres 4 end, limit
Palestyna 6 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 733 Turk <Turcja
piosen|-k|-ar|-ka 3 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 33 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 11 to be promoted; to promote <awans ~VRB:ować
satelita 678 satellite
motocykl 126 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 23 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 826 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 448 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 9 export, exports
android 407 android (robot); Android (phone system)
Helena 6 a woman’s name
przy-|rod|-niczy 25 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 51 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 1 liking, fondness; sweetheart
motor 27 motorbike; motor, engine
czoł|-ówka 3 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 20 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
od-|woł|-ywać 56 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetlać 7 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf
Julian 42 a man’s name
wy-|skoczyć 94 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
powódź 255 flood
za-|przeczać 16 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 53 plate
kropla 532 drop (of liquid)
Bielsko 59 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 5 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 57 to lose <tracić =tracić #away
skrzynia 140 chest, crate; gearbox
Peru 63 Peru
mysz 286 mouse
Budapeszt 9 Budapest
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
u-|czc|-ić 351 to honour, to celebrate <czcić =czcić ~ASP:pf
garść 8 handful; cupped hand
po-|traw|-a 6 dish (food) <trawić #(faded)|digest
naiwny 5 naive
przy-|wieźć 261 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
s-|kojarzyć 15 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
pech 245 bad luck
klan 4 clan
od-|rzuc|-enie 2 rejection <odrzucić ~NOM:vn
na-|kręcić 57 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
specj|-aln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 7 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
garaż 75 garage
wy-|kończ|-yć 15 to finish off; to wear out <kończyć =wykańczać #to the end
wódz 766 chief, leader, commander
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
nakład 26 print run; (plural) expenditure <nakładać
internauta 138 internet user <internet
partner|-ski 12 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
Zakopane 796 Zakopane (a town in the Tatras)
za-|chwycić 57 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
za-|baw|-ić 147 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
za-|prze-|sta|-ć 397 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 5 damn, bloody <cholera ~ADJ:ny
trumna 158 coffin
chór 27 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 42 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 19 a woman’s name
fantasy 306 fantasy (as a genre)
beton 4 concrete
o-|słab|-ić 45 to weaken <słaby =osłabiać ~VRB:ić #make
s-|twarzać 7 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 741 to see, to catch sight of
sanktuarium 58 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 360 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 115 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 93 to defend <bronić =bronić ~ASP:pf
skoczyć 94 to jump, to leap; to pop out (to a shop) =skakać
słoń 322 elephant
do-|finans|-ować 10 to subsidise <finansować #extra
gór|-nicz|-y 25 mining-, miners’ <górnik
reputacja 1 reputation
wy-|świetl|-ić 357 to display, to show, to project <światło =wyświetlać #out||(verb)
śn|-ić 390 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
czar|-ownic|-a 28 witch <czarownik
prowok|-acja 1 provocation; set-up, sting <prowokować ~INTL:cja
realia 339 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 26 homage, tribute
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 2 setting <ustawić ~NOM:vn
market 9 supermarket, large store
po-|witać 33 to welcome, to greet <witać =witać ~ASP:pf
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 7 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 1 illustration <ilustrować ~INTL:cja
smartfon 137 smartphone
nominować 66 to nominate
do-|nies|-ienie 2 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
inżynier|-ia 1 engineering <inżynier #|(noun)
innowacja 1 innovation
nudz|-ić 348 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 28 rainbow
brygada 29 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 20 power industry, energy sector <energia ~INTL:yka
ląd 26 land (not sea)
prześladowa|-nie 2 persecution <prześladować ~NOM:vn
pilny 5 urgent; diligent, hard-working
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
u-|przedz|-ić 50 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|woł|-ywać 347 to call (for: do), urge <wołać ~ASP:ipf #onto
szczur 173 rat
przy-|pomn|-ienie 2 reminder <przypomnieć ~NOM:vn
hipokryzja 1 hypocrisy
współ-|czu|-cie 23 compassion, sympathy <współczuć ~NOM:vn
imponować 156 to impress =zaimponować
rozległy 133 extensive, vast, wide-ranging
Auschwitz 54 Auschwitz (the Nazi German camp)
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 338 model, pattern, standard <wzór #|(noun)
opol|-ski 12 of Opole (a city and province) <Opole ~ADJ:ski
za-|wał 34 heart attack <zawalić ~NOM:zero
po-|sł|-anka 3 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 1 residence, mansion <rezydować ~INTL:cja
kijow|-ski 12 of Kyiv <Kijów ~ADJ:ski
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
wagon 4 (railway) carriage, wagon
po-|gonić 364 to chase off; to hurry (someone) along <gonić =poganiać
o-|grodzić 50 to fence, to fence in <grodzić =ogradzać #around
dystrykt 9 district
zderzyć 94 (się) to collide, to crash (with: z) =zderzać
karet|-ka 3 ambulance <kareta ~DIM:fn
terror 27 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 15 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 67 little son, sonny <syn ~DIM:m
detektyw 60 detective
oszczędzać 7 to save, to economise; to spare <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 12 racist <rasista ~ADJ:ski
wy-|start|-ować 78 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 18 Płock (a city in Poland)
semestr 27 semester, term
naz|-ist|-owski 12 Nazi <nazista ~ADJ:ski
z-|martw|-ić 45 to worry, to upset <martwić =martwić ~ASP:pf
pisowski 12 of PiS (the Law and Justice party)
o-|grzewać 7 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
trzęs|-ienie 2 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 2 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 24 hairstyle, haircut
projekt|-ant 37 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 7 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
urzęd|-owy 0 official <urząd ~ADJ:owy
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 98 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 73 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 2 concentration (of a substance)
satysfakcja 1 satisfaction
o-|chron|-iarz 32 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 94 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 161 grandson, grandchild
przy-|czyniać 16 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf
angażować 11 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
posterunek 21 police station; post (of a guard)
ambit|-ny 5 ambitious <ambicja ~ADJ:ny
kontuzja 1 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 5 absurd, ridiculous <absurd ~INTL:alny
w-|ciel|-ić 40 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
rościć 666 to claim, to lay claim (to: do)
petycja 1 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
parametr 27 parameter
roz-|walić 40 to wreck, to smash, to knock down; (się) to fall apart; to sprawl <walić =rozwalać #apart
swobod|-ny 5 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 3 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 1 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal) =wkurzać
prze-|bud|-owa 76 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 157 Gliwice (a city)
Petersburg 18 St Petersburg
zgadnąć 381 to guess =zgadywać
blizna 110 scar
do-|finans|-owa|-nie 2 subsidy, funding <dofinansować ~NOM:vn
biografia 1 biography
transform|-acja 1 transformation <transformować ~INTL:cja
saudyjski 12 Saudi, Saudi Arabian
feminist|-ka 3 feminist (a woman) <feminista ~SFX:fem
po-|sunąć 120 to move, to push along; (się) to advance <sunąć =posuwać #along
materia 1 matter, substance
nad-|u-|ży|-ć 145 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 4 algorithm
reporter 31 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 57 to encourage <chęć =zachęcać #starting||(verb)
molestować 175 to harass, molest
sarkazm 4 sarcasm
s-|późn|-ić 41 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
obszerny 5 extensive, spacious
Arabia 1 Arabia
o-|świetl|-ić 357 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
urok 13 charm; spell
czuwać 16 to keep watch (over: nad), to stay awake
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
gęba 483 (informal) mouth, mug
siać 683 to sow, to spread =posiać
ciotka 3 aunt
jedn|-o-|lit|-y 61 uniform, homogeneous <jeden ~CMP:compound #one||cast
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
s-|chronić 219 (się) to take shelter, to take refuge <chronić =chronić #done
za-|skak|-ujący 25 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 70 helicopter
dekor|-acja 1 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 86 fatty, greasy, fat
nad-|u-|ży|-cie 23 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 49 football
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 83 pretext, excuse
weteran 60 veteran
narzeczony 88 fiancé; (narzeczona) fiancée
ciast|-eczko 52 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
brąz 4 brown (the colour); bronze
seks|-owny 5 sexy <seks ~ADJ:ny
jawić 507 (się) to appear (as)
perfumy 81 perfume
rezygnować 107 to give up, to resign (from: z) =zrezygnować
policzek 621 cheek; slap in the face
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
pedofil 292 paedophile
wz-|mac|-n|-iać 7 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 68 rabbit <król #|little
organ|-iczny 0 organic <organ ~INTL:yczny
święc|-ić 159 to bless; to celebrate <święty =poświęcić ~VRB:ić
wy-|walić 40 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
za-|mieszczać 48 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 12 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 121 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 297 grain, seed, bean
do-|kończ|-yć 15 to finish, to complete <kończyć =dokańczać #to the end
Patryk 161 a man’s name
maraton 4 marathon
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
Nina 6 a woman’s name
epidemia 1 epidemic
pająk 68 spider
duet 9 duet, duo
wy-|musić 99 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 158 fine (penalty)
Hollywood 318 Hollywood
zalec|-enie 2 recommendation <zalecić ~NOM:vn
upał 34 heat, hot weather
o-|płacić 57 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 97 to infect; (się) to catch (an illness) =zarażać
grypa 6 flu, influenza
luź|-ny 5 loose; relaxed, casual <luz ~ADJ:ny
tortura 24 torture
koment|-ator 31 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 25 legal, law (studies, firm) <prawnik #law
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
definiować 11 to define =zdefiniować
Agata 19 a woman’s name
adapt|-acja 1 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
ołtarz 53 altar
u-|chwalić 40 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 32 volunteer
pis|-ar|-ka 3 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 2 idea, notion <wyobrazić ~NOM:vn
suknia 30 gown, (long) dress
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 27 charm, spell; (plural) magic
plastik 13 plastic
racjonalny 5 rational, reasonable
mgła 234 fog, mist
rad|-os|-ny 124 joyful, cheerful, happy <radość ~ADJ:ny
oszust 596 cheat, fraudster, con man
bluza 6 sweatshirt, hoodie
na-|ruszać 7 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 2 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 2 claim <rościć ~NOM:vn
na-|głów|-ek 22 headline, heading <głowa #on||thing
pysk 18 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 597 insect
chirurg 288 surgeon
pięćdziesiąt 176 fifty
rondo 276 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 6 cabin, cubicle, booth
dzielny 5 brave, courageous
zdradzać 7 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 1 explosion <eksplodować ~INTL:cja
u-|trudn|-ić 41 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
prze-|twarzać 7 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 38 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 34 ritual
o-|czyszczać 7 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf
cegła 234 brick
deklarować 11 to declare, to pledge =zadeklarować
mod|-ny 5 fashionable, trendy <moda ~ADJ:ny
kocioł 523 boiler, cauldron
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
śledź 254 herring
u-|sprawiedliw|-ić 45 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 144 sledgehammer
wy-|kluczać 7 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf
uroczysty 86 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 1 migration <migrować ~INTL:cja
mini|-ony 88 past, last, bygone <minąć ~PART:ny
dziewica 28 virgin
wy-|twór|-nia 30 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 31 instructor <instruować #|one who
rebeli|-ant 37 rebel, insurgent <rebelia #|one who
kibel 163 toilet, bog (informal)
pan|-owa|-nie 2 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 12 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 93 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 231 bonus
mnich 236 monk
komuna 6 communist regime (informal); commune
na-|pędzać 7 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 7 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 2 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
plama 6 stain, spot
Tarnów 206 Tarnów (a city)
gołąb 490 pigeon, dove
benzyna 6 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 173 mosquito
brzm|-ienie 2 sound, tone; wording <brzmieć ~NOM:vn
na-|lot 9 air raid, (police) raid; coating <lot
korekta 19 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 300 to allow, to permit (mostly: dozwolony) =dozwalać
za-|jś|-cie 23 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 782 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 56 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 234 needle
Pakistan 4 Pakistan
zjadać 7 to eat, to eat up <zjeść =zjeść
dąż|-enie 2 striving, pursuit <dążyć ~NOM:vn
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
elektronika 20 electronics
rob|-ot|-nicz|-y 25 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 54 rent
do-|gadać 33 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 60 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 9 ceiling
obojętny 5 indifferent; neutral
witamina 6 vitamin
s-|przeciwiać 16 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf
o-|mijać 7 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 76 extension, expansion, development <rozbudować #||(noun)
bestia 1 beast, monster
szerz|-yć 77 to spread, to propagate <szeroki ~VRB:ić
rozmaity 148 various, all sorts of
dam|-ski 12 women’s, ladies’ <dama ~ADJ:ski
frytka 3 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 2 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 79 to let in, to admit <puścić =wpuszczać #in
amator 31 amateur; lover, fan (of something)
frajer 31 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 410 a woman’s name (short for Joanna)
represja 1 repression, reprisal
kul|-ka 3 small ball, bullet <kula ~DIM:fn
po-|chować 33 to bury; to hide away <chować =chować #done
detal 49 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 11 to register, to record <rejestr =zarejestrować ~VRB:ować
marihuana 6 marijuana, cannabis
po-|służ|-yć 222 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 2 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 7 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
na-|ślad|-ować 11 to imitate, copy <ślad ~VRB:ować #onto
ob-|licz|-enie 2 calculation <obliczyć ~NOM:vn
Floryda 29 Florida
wy-|nalaz|-ek 21 invention <wynaleźć ~NOM:ek
po-|liczyć 15 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 84 a man’s name
ob-|winiać 7 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf
nacjonalizm 4 nationalism
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
u-|ży|-tk|-owa|-nie 2 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 1 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 416 pale
szum 4 noise, hum; hype
bańka 412 bubble; (informal) a million
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
kwestion|-ować 11 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
inter-|akcj|-a 1 interaction <akcja #between
len|-iwy 39 lazy <leń #|(adjective)
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 58 podium, platform
granat 9 grenade; navy blue; pomegranate
dyplomacja 1 diplomacy
rejon|-owy 0 district, local <rejon ~ADJ:owy
po-|siad|-acz 32 owner, holder <posiadać ~SFX:agent
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 37 pensioner, retired person
przy-|bliż|-yć 15 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 6 a woman’s name
Teresa 6 a woman’s name
wice-|minister 228 deputy minister <minister #deputy
arka 3 ark (as in Noah’s ark)
argentyń|-ski 12 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 74 clothing (formal) <odziać #|dress|(noun)
za-|kłócić 57 to disturb, to disrupt <kłócić =zakłócać #done
pącz|-ek 22 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 98 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 12 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 45 to condemn =potępiać
szał 34 frenzy, rage, craze
tenis 137 tennis
narząd 26 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 1 faction, group (within a party)
przysługiwać 654 to be due (to), to be someone’s right
o-|grodz|-enie 2 fence <ogrodzić ~NOM:vn
durny 5 (informal) stupid, dumb
sałat|-ka 3 salad <sałata ~DIM:fn
bluz|-ka 3 blouse, top <bluza ~DIM:fn
ewaku|-acja 1 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 3 female cat <kot ~SFX:fem
orzech 152 nut
kompromis 4 compromise
biznesmen 60 businessman <biznes
s-|chron|-ienie 2 shelter, refuge <schronić ~NOM:vn
resort 9 ministry, government department
z-|nudz|-ić 50 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 6 diagnosis
ucz|-en|-nica 28 pupil, student (a girl) <uczeń #||woman
ogród|-ek 22 small garden; beer garden <ogród ~DIM:m
Wiedeń 757 Vienna
kaplica 28 chapel
ze-|jś|-cie 23 descent, way down <zejść ~NOM:vn
dzwon|-ek 22 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
czepiać 36 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 2 farewell <pożegnać ~NOM:vn
partner|-ka 3 partner (a woman) <partner ~SFX:fem
wz-|budzić 50 to arouse, to inspire, to cause <budzić =wzbudzać #up
Sydney 63 Sydney
gęsty 86 dense, thick (of soup, fog or hair)
pompa 6 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 7 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
roz-|liczyć 15 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
z-|walniać 7 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 90 ram; (informal) idiot
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
kark 13 back of the neck, nape
wy-|przedz|-ić 50 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 15 to cure, to heal <leczyć =leczyć ~ASP:pf
syryj|-ski 12 Syrian <Syria ~ADJ:ski
prorok 17 prophet
emigr|-ant 37 emigrant <emigrować #|one who
demokrat|-a 138 democrat <demokracja
prze-|mieszczać 7 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf
modyfik|-acja 1 modification <modyfikować ~INTL:cja
gonić 168 to chase, to run after
orbita 19 orbit
Mazury 81 Masuria (the lake region)
miedź 253 copper
browar 424 brewery; (slang) beer
skraj 54 edge, brink, verge
katar 27 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 7 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 1 reduction, cut <redukować ~INTL:cja
Krym 4 Crimea
za-|miesz|-ki 160 riots <zamieszać #all over|mix
po-|zwać 109 to sue, to take to court <zwać =pozywać #done
drink 68 (alcoholic) drink, cocktail
smog 13 smog
szmata 19 rag, cloth
po-|cał|-ować 78 to kiss <całować =całować ~ASP:pf
cząst|-ka 3 particle, small part <część ~DIM:fn
saga 47 saga
garnitur 27 suit (for a man)
zazdrość 8 envy, jealousy
kiełbasa 6 sausage
płód 62 foetus
prefer|-encja 1 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 3 emptiness, void <pusty #|thing
rektor 31 rector, vice-chancellor (of a university)
s-|palać 7 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 1 grievance, resentment; claim
bilans 191 balance, balance sheet; overall result
jelito 103 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 50 to reward, give a prize to =nagradzać
zazdros|-ny 124 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 90 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 72 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
małżonek 67 husband, spouse (formal)
Maroko 59 Morocco
win|-ić 760 to blame <wina #|(verb)
wy-|marzyć 270 to dream of, to dream up <marzyć #out
wy-|głos|-ić 99 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 1 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 26 episode, incident; bit part
Igor 116 a man’s name
za-|decydować 186 to decide, to determine <decydować =decydować #done
proporcja 1 proportion, ratio
infekcja 1 infection
fortuna 6 fortune
szef|-owa 188 boss (a woman) <szef ~SFX:fem
grzeczny 5 polite, well-behaved
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Georgia 1 Georgia (the US state)
ham|-ulec 250 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
naklej|-ka 3 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 6 curtain, screen, cover <zasłonić
pył 34 dust, powder
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
małżeń|-ski 12 marital, marriage <małżeństwo ~ADJ:ski
guzik 18 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 18 sensor, detector <czuć ~SFX:nik
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
żon|-aty 61 married (of a man) <żona ~ADJ:aty #wife|having …
przysięg|-a 376 oath <przysięgać
pokrój 366 kind, sort, ilk (of person)
bagno 192 swamp, marsh; mess
od-|palić 40 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 105 core; (spinal) cord; root (of a word)
s-|po-|żyć 146 to consume, to eat (formal) <żyć =spożywać #done|(faded)
rejs 4 cruise, voyage; (scheduled) flight
tępy 39 blunt; dull; dim, stupid
manewr 27 manoeuvre
pirat 37 pirate
wice-|prezes 60 vice-president, deputy chairman <prezes #deputy
osob|-nik 17 individual, specimen <osobny ~SFX:nik
wierzch 72 top, upper side
klauzula 69 clause (in a contract)
lipa 6 lime tree; (slang) fake, dud
retoryka 20 rhetoric
po-|gotowi|-e 64 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 6 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 2 influence, interaction <oddziaływać ~NOM:vn
grill 494 barbecue, grill
zderz|-enie 2 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 2 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 30 cooperative, housing cooperative
sługa 691 servant
zgad|-ywać 174 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 6 curse <kląć
zapobiega|-nie 2 prevention <zapobiegać ~NOM:vn
lokat|-a 19 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
czterdzieści 293 forty
piosen|-k|-arz 32 singer <piosenka ~SFX:arz
domin|-acja 1 domination, dominance <dominować ~INTL:cja
Walia 1 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
manipulować 11 to manipulate =zmanipulować
konfront|-acja 1 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
procesor 70 processor (in a computer)
niniejszy 113 this, the present (in documents)
od-|zywać 36 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
obiekt|-ywny 5 objective <obiekt ~INTL:alny
za-|walić 40 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 15 to entrust <wierzyć =powierzać #over
przy-|rost 83 increase, growth <przyrosnąć ~NOM:zero
moduł 34 module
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
strzec 707 to guard, to protect; (się) to beware (of)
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
koza 232 goat
z-|mieścić 372 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 122 nucleus, core; testicle
jeleń 322 stag, red deer; (informal) sucker
u-|przedz|-enie 2 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 23 consumption <spożyć ~NOM:vn
przeciw-|działać 16 to counteract, to prevent <działać #against
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
hejt 9 online hate, abuse
słowiań|-ski 12 Slavic, Slavonic <Słowianin ~ADJ:ski
o-|grzewa|-nie 2 heating <ogrzewać ~NOM:vn
wariat 37 madman, lunatic
po-|stanawiać 112 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 504 Spaniard <Hiszpania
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
ran|-ić 168 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 12 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 3 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 43 socialist <socjalizm ~INTL:ista #social
ignorancja 1 ignorance
rów 669 ditch
ekstra-|klas|-a 6 top division, premier league (in sport) <klasa #extra
zmaga|-nie 2 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 16 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 29 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 173 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 7 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 5 cool, chilly <chłód ~ADJ:ny
od-|now|-ić 166 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
patron 60 patron, patron saint
przyzwoity 148 decent, respectable
wy-|tworzyć 183 to produce, to make, to generate <tworzyć =wytwarzać #out
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 43 atheist <ateizm ~INTL:ista
nędza 28 poverty, misery
buda 29 shed, kennel; (informal) school
gapić 205 (się) to stare, to gape (at: na)
koncert|-owy 0 concert- <koncert ~ADJ:owy
wy-|pad 26 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
od-|sunąć 120 to move away, to push aside <sunąć =odsuwać #away
o-|cal|-eć 241 to survive, to be saved <cały #make||become
aukcja 1 auction
błękit|-ny 5 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 11 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 1 Macedonia
płomień 105 flame
wy-|równ|-ać 33 to level, to even out; to equalise <równać =wyrównywać #to the end
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 2 explanation <wytłumaczyć ~NOM:vn
koncentrować 107 to focus; (się) to concentrate (on: na) =skoncentrować
szczątek 22 remnant, fragment
Abraham 42 Abraham (in the Bible); a man’s name
wrak 13 wreck
zbawić 45 to save, to redeem =zbawiać
pół|finał 34 semi-final <finał ~CMP:compound #half|final
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
nie-|podleg|-ły 55 independent, sovereign <podległy ~ADJ:neg
wy-|czuć 145 to sense, to feel, to detect <czuć =wyczuwać #out
razić 274 to dazzle; to offend, to jar
reżyser|-ia 1 directing, direction (of a film) <reżyser #|(noun)
s-|pód 62 bottom, underside <pod #from|under
cover 27 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 455 demo (recording or version)
konsult|-ant 37 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 55 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 64 coalfield, mining region, basin
w-|cisnąć 182 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 5 susceptible, prone (to: na)
z-|u-|ży|-cie 23 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
o-|świecić 57 to enlighten; to light up <świecić =oświecać #all around
szczątki 387 remains, wreckage
ochot|-nik 17 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
jedenaście 128 eleven
Danka 3 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 166 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 36 to click =kliknąć
pieróg 608 filled dumpling (as in pierogi)
Bartosz 84 a man’s name
grup|-ka 3 small group <grupa ~DIM:fn
mocz 75 urine
porcja 1 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 3 bread roll
po-|gard|-a 29 contempt, scorn <pogardzić ~NOM:zero
gładki 141 smooth, even; plain (unpatterned)
patologia 1 pathology; (social) dysfunction
skutk|-ować 156 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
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
piętnaście 128 fifteen
prze-|wóz 214 transport, carriage <przewieźć ~NOM:zero
inform|-ator 31 informer, informant; guide (a booklet) <informować #|one who
dzwon 4 bell (big)
Tatry 81 the Tatra Mountains, the Tatras
szkic 54 sketch, draft, outline
po-|sprzątać 33 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 24 invoice; texture
kusić 201 to tempt =skusić
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
doktryna 6 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 81 visit, visiting <odwiedzić #|(noun)
roz-|czar|-owa|-nie 2 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 43 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 110 plane, surface; level <płaski
białorus|-ki 12 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 45 to marry, to wed <ślub =poślubiać #done||(verb)
hall 49 hall, lobby
pielgrzym|-ka 3 pilgrimage <pielgrzym #|(activity)
chudy 289 thin; lean, low-fat
Konrad 155 a man’s name
getto 103 ghetto
sowa 76 owl
Gorzów 206 Gorzów (a city)
lektor 31 voice-over reader; language teacher
po-|malować 10 to paint <malować =malować #done
żółw 828 tortoise, turtle
piramida 29 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 2 indication <wskazać ~NOM:vn
gośc|-in|-ny 5 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 2 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 38 to characterise, to mark <cecha ~VRB:ować
powol|-ny 5 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 40 to burn out; to smoke; to fire (a gun) <palić =wypalać #|burn
wid|-n|-ieć 336 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
Singapur 27 Singapore
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
deser 27 dessert
wędr|-ówka 3 hike, trek, wandering <wędrować #|(activity)
przy-|witać 33 to welcome, to greet; (się) to say hello <witać =witać #arriving
słup 51 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
premia 1 bonus (extra pay)
higiena 6 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
jacht 9 yacht
zastęp|-czy 25 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
statut 9 charter, articles of association
sweter 194 jumper, sweater
fajka 3 pipe (for smoking); (informal) cigarette
placek 22 flat cake, pancake
odporny 5 resistant, immune (to: na)
rozpowszechnić 41 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 3 thin pipe, tube; straw <rura ~DIM:fn
rysa 6 scratch, crack
kozak 18 boot (high)
spam 4 spam (junk email)
Szkocja 1 Scotland
u-|nie-|moż|-liw|-iać 16 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 1 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 1 consumption <konsumować ~INTL:cja
patriarcha 603 patriarch
Armenia 1 Armenia
s-|kojarz|-enie 2 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 72 dust; gunpowder
ojcz|-ysty 71 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 2 food, nourishment <żywić ~NOM:vn #(faded)
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
motyl 310 butterfly
za-|sił|-ek 21 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 740 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 73 shortage, deficiency
za-|gub|-ić 45 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
w-|liczać 48 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 137 drone
dyktator 31 dictator
szachy 89 chess
o-|świetl|-enie 2 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 465 wire; knitting needle
mazur|-ski 12 of Masuria (the lake region) <Mazury ~ADJ:ski
zbrodn|-iarz 32 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 3 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 224 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 23 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 75 luggage, baggage
rozpacz 74 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 6 hypothesis
interpretować 11 to interpret =zinterpretować
skłonić 93 to induce, to prompt, to persuade =skłaniać
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
wuj 80 uncle
koc 180 blanket
tecz|-ka 3 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 5 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 27 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 5 expensive, costly <koszt ~ADJ:ny
komp 90 computer (informal) <komputer
sporządzić 50 to draw up, to prepare, to make =sporządzać
pluć 612 to spit =plunąć
legion 4 legion
za-|bez-|pieczać 7 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf
komin 51 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 183 to recreate, to restore; to play back <tworzyć =odtwarzać #back
gigant 37 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 195 member (a woman) <członek ~SFX:fem
wice-|prezydent 37 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
za-|żądać 225 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 54 lunch
spowiedź 187 confession (in church) <spowiadać
wiać 753 to blow (of the wind) =powiać
apel|-ować 280 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 39 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 68 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
w-|nios|-k|-ować 107 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
Małopolska 20 Lesser Poland (the region around Kraków)
słup|-ek 22 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliwiać 7 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf
wid|-ownia 30 audience; auditorium <widz ~SFX:place
po-|bór 73 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 1 division (of an army)
susz|-a 181 drought <suchy
guz 136 bump, lump, tumour
krw|-aw|-ić 205 to bleed <krwawy ~VRB:ić
roz-|pad 26 break-up, disintegration, decay <rozpaść ~NOM:zero
od-|żywiać 7 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf
remis 4 draw, tie (in sport)
Szwed 388 Swede <Szwecja
za-|dłuż|-enie 2 debt <zadłużyć ~NOM:vn
delta 19 delta (river mouth or Greek letter)
rumuń|-ski 12 Romanian <Rumunia ~ADJ:ski
kreować 11 to create, shape =wykreować
rehabilit|-acja 1 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 1 immigration <imigrować ~INTL:cja
s-|krzywdzić 50 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
gruz 4 rubble, debris
komunikować 38 to communicate, to announce =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
Bośnia 30 Bosnia
gener|-ator 70 generator <generować #|thing that
wulkan 4 volcano
majtki 160 knickers, underpants
banknot 9 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|prośc|-ić 79 to simplify <prosty =upraszczać ~VRB:ić #make
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
wy-|czerpać 135 to exhaust, to use up <czerpać =wyczerpywać #to the end
supermarket 9 supermarket
tweet|-ować 92 to tweet <tweet =zatweetować ~VRB:ować
zakon|-nic|-a 28 nun <zakonnik
atom 4 atom
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 472 (rude) old man; beggar; grandfather
chwil|-ka 3 a moment, a second <chwila ~DIM:fn
hierarchia 1 hierarchy
skocz|-ek 67 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 107 to compete (with: z) <rywal ~VRB:ować
machać 16 to wave =machnąć
odsłonić 260 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
w-|pływ|-owy 39 influential <wpływ ~ADJ:owy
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
pod-|palić 40 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 165 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 11 to prefer
trylogia 1 trilogy
pszczoła 656 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 19 instalment
motyw|-ować 11 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 24 prefecture
sam|-o-|bój|-czy 25 suicidal, suicide <samobójca #|||(adjective)
nuda 29 boredom; bore (a person)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 11 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 5 risky <ryzyko ~ADJ:ny
star|-ost|-a 704 district governor; class representative <stary #|-ness
swo|-isty 71 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 1 (electoral) law, (tax) code
londyń|-ski 12 London, of London <Londyn ~ADJ:ski
sedno 14 heart (of the matter), crux, essence
brew 423 eyebrow
gacie 157 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 2 tiredness <zmęczyć ~NOM:vn
tanc|-erz 32 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 23 city centre <miasto #in the middle of
los|-owy 0 random, chance <los ~ADJ:owy #chance
rzeź 253 slaughter, massacre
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
Jadwiga 47 a woman’s name
ekscytować 204 to excite; (się) to get excited =podekscytować
bombard|-ować 11 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 2 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 332 to bloom, flower; to flourish =zakwitnąć
Madagaskar 27 Madagascar
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
obe-|jś|-cie 23 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 12 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
los|-ować 175 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
Oskar 116 a man’s name
kurator 31 guardian, probation officer; curator
przy-|tulić 40 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 43 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 2 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 12 a certain, one (before a name) <jaki #some
rzetelny 5 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 73 selection, choice <dobrać ~NOM:zero
na-|ciskać 7 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 111 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 241 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 2 extension <przedłużyć ~NOM:vn
radar 27 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 2 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 59 habitat, homestead ~SFX:isko #settle
Oświęcim 265 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 43 activist <aktywny ~INTL:ista
głow|-ica 28 warhead; head (of a machine) <głowa #|thing
na-|rażać 7 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf #|strike
sztywny 5 stiff, rigid
komfort 9 comfort
ob-|raź|-liwy 39 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 698 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
cofać 16 to move back, to reverse; (się) to step back =cofnąć
kombinować 66 to scheme, to wangle; to combine =skombinować
nadzor|-czy 25 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 7 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 402 zombie
zdobić 809 to decorate, to adorn =ozdobić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 1 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 59 tango
doświadczać 7 to experience, to undergo <doświadczyć =doświadczyć
biodro 122 hip
rozstrzygnąć 106 to settle, to decide, to resolve =rozstrzygać
sztandar 27 banner, flag
parodia 1 parody
s-|kraść 383 to steal <kraść =kraść #off
za-|oszczędzić 50 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 5 dynamic <dynamika ~INTL:yczny
pula 69 pool, pot (of money, prizes)
kwadrat 9 square
tablicz|-ka 3 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 25 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 2 taxation <opodatkować ~NOM:vn
Rita 19 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
obyczaj 54 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 20 psyche, mind
sekta 19 sect, cult
po-|więk|-sz|-ać 7 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 161 sorcerer, wizard
Damian 42 a man’s name
celebryta 138 celebrity
kurz 75 dust
sens|-owny 5 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 550 holder of a master’s degree
po-|ciągać 7 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 40 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 46 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 323 calibre
ryb|-ka 3 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
gryźć 497 to bite, to chew; (się) to clash (colours) =pogryźć
czerń 125 black, blackness <czarny
wał 34 embankment; shaft
Borys 42 a man’s name
kończ|-yna 6 limb <koniec #|(noun)
adopc|-ja 1 adoption <adoptować #|(noun)
dylemat 9 dilemma
czter|-dziest|-y 71 fortieth <czterdzieści
ze-|rwa|-nie 2 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 18 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzeniać 7 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf
kilo 63 kilo <kilogram
troje 246 three (children, or a mixed group)
za-|truć 146 to poison, to contaminate <truć =zatruwać #done
prymitywny 5 primitive, crude
koktajl 49 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 165 to worry, to alarm <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 2 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 19 punchline, point (of a story)
po-|szanowa|-nie 2 respect <szanować ~NOM:vn #done
kukurydza 181 maize, sweetcorn
za-|kłóc|-enie 2 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 285 beetroot; (insulting) yokel, lout
kanclerz 32 chancellor
talk 13 talc, talcum powder
równa|-nie 2 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 31 hairdresser, barber
monopol 49 monopoly
nadzor|-ować 11 to supervise, oversee <nadzór ~VRB:ować
zachwycać 65 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 2 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 489 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 16 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
wy-|przedzać 7 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf
wydaw|-niczy 25 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 342 pearl
fanatyk 17 fanatic
czosnek 21 garlic
maść 8 ointment
zioło 327 herb
osiedlić 217 (się) to settle =osiedlać
szczęka 20 jaw
autentyczny 5 authentic, genuine
szata 19 robe, garment
operować 11 to operate (on) =zoperować
dojrzeć 241 to ripen, to mature; to catch sight of =dojrzewać
buzia 30 (affectionate) face, mouth; kiss
odsłon|-a 6 new version; page view; scene (of a play) <odsłonić
pseudo 63 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 12 gay <gej ~ADJ:ski
drzeć 302 to tear =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 96 Zabrze (a city in Silesia)
subtelny 5 subtle, delicate
rozważa|-nie 2 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 48 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 3 carrot <marchew ~DIM:fn
wy-|czu|-cie 23 feel, sense, tact <wyczuć ~NOM:vn
turbo 63 turbo, turbocharger
norwe|-ski 12 Norwegian <Norwegia ~ADJ:ski
identyfikować 11 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 19 cassette, tape
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
o-|ciepl|-ić 217 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
menadżer 116 manager
blondyn|-ka 3 blonde, fair-haired woman <blondyn ~SFX:fem
rozum|-ować 92 to reason <rozum ~VRB:ować
po-|średni 46 indirect; intermediate <średni #(faded)|middle
nuta 19 note (in music); hint, touch
prze-|mow|-a 76 speech, address <przemówić #through|speak
oliwa 6 olive oil
symbol|-izować 385 to symbolise <symbol ~VRB:ować
studnia 30 well (for water)
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
nad-|miar 27 excess, surplus <miara #over
wy-|gnać 33 to banish, drive out <gnać =wyganiać #|drive, chase
koryto 103 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
pomoc|-nicz|-y 25 auxiliary, ancillary <pomocnik
systemat|-yczny 5 systematic, regular <system ~INTL:yczny
łyżka 3 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 12 victorious, winning <zwycięzca ~ADJ:ski
Nepal 49 Nepal
łąka 20 meadow
mis|-ka 3 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 445 a sweet, a piece of candy <cukier ~DIM:m
od-|różniać 16 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf
po-|lep|-sz|-yć 15 to improve <lepszy =polepszać ~VRB:ić #make
blacha 151 sheet metal; baking tray
wy-|chow|-awczy 25 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 3 pill
perfekc|-yjny 5 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 3 fan (a woman) <fan ~SFX:fem
o-|zdob|-ny 5 decorative, ornamental <ozdoba ~ADJ:ny
truć 211 to poison =otruć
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
wdowa 76 widow
autonomia 1 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
brud 26 dirt
zwierz|-ak 68 animal, pet <zwierzę #|(informal)
robak 68 worm, bug
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
walnąć 106 to hit, to bang, to whack <walić =walić
mąka 20 flour
narta 19 ski
stadium 58 stage (of an illness, a project)
o-|pracow|-ywać 56 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 11 to occupy
naleśnik 162 pancake, crêpe
na-|wyk 13 habit <nawyknąć #into the habit|used to
roz-|mieścić 79 to place, distribute <mieścić =rozmieszczać #around|place
w-|ciskać 7 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
dojrzewać 16 to ripen, to mature <dojrzeć =dojrzeć
s-|formuł|-owa|-nie 2 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 38 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
włókno 192 fibre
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
na-|po|-ić 568 to give a drink to, to water (animals) <poić =poić #full
pierścion|-ek 22 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 2 surprise, astonishment <zdziwić ~NOM:vn
mobiliz|-acja 1 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 2 warming; insulation <ocieplić ~NOM:vn
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
biuletyn 4 bulletin, newsletter
koordyn|-ator 31 coordinator <koordynować #|one who
portugal|-ski 12 Portuguese <Portugalia ~ADJ:ski
animować 150 to animate
fach|-owiec 114 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 19 envelope
s-|tocz|-nia 30 shipyard <toczyć ~SFX:place #down|roll
prze-|wozić 274 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 47 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 25 workers’, staff- <pracownik #|the … one
klon 522 maple (klonu); clone (klona)
pluton 4 platoon; Pluto; plutonium
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 93 to protect (from: przed) <chronić =chronić ~ASP:pf
zając 795 hare
form|-ować 11 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 1 maintenance, conservation <konserwować ~INTL:cja
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 24 row, scene
krzywdzić 117 to harm, to hurt, to wrong =skrzywdzić
sierota 19 orphan
krata 19 bars, grating; check (pattern)
centy-|metr 70 centimetre; tape measure <metr #hundredth
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
nić 328 thread
zaćmić 41 to eclipse, outshine =zaćmiewać
interfejs 4 interface
narzeka|-nie 2 complaining <narzekać ~NOM:vn
u-|biór 73 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 15 to measure out; to aim <mierzyć =wymierzać #out
oszczędzić 50 to save; to spare =oszczędzać
s-|płacić 57 to pay off, to repay <płacić =spłacać #down
elegancki 478 elegant, smart
roz-|patrzyć 15 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 214 frost, freezing weather
za-|brzmieć 400 to sound, to ring out <brzmieć =brzmieć #starting
luksus 4 luxury
rockowy 0 rock (music)
frustr|-acja 1 frustration <frustrować ~INTL:cja
los|-owa|-nie 2 draw (of lots, a lottery) <losować ~NOM:vn #lot
wygoda 91 comfort, convenience
prze-|sł|-anka 3 premise, indication <przesłać #ahead|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
prze-|suwać 7 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
ekspoz|-ycja 1 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 14 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 2 reasoning <rozumować ~NOM:vn
z|martwych|w-|stać 373 to rise from the dead <wstać #from|the dead|up|stand
z-|niż|-ka 3 discount, reduction <zniżyć ~NOM:ek #down|low
konwój 85 convoy
zamożny 5 wealthy, well-off
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 195 champion, master (woman) <mistrz ~SFX:fem
w-|drażać 7 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf
zaćm|-ienie 2 eclipse <zaćmić ~NOM:vn
bałty|-cki 12 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 270 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 3 neighbour (woman) <sąsiad ~SFX:fem
smród 62 stench <śmierdzieć
blisk|-ość 8 closeness <bliski ~SFX:osc
patent 9 patent; (informal) clever trick
pudło 118 box; (at shooting) a miss
migrant 37 migrant
ołów|-ek 22 pencil <ołów #|thing
eliminować 11 to eliminate, to get rid of =wyeliminować
hańba 6 disgrace, shame
socjologia 1 sociology
wy-|kopać 135 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 7 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 261 to transport <wieźć =przewozić #across
garnek 22 pot, saucepan
antybiotyk 13 antibiotic
sztucz|-ka 3 trick <sztuka ~DIM:fn
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
mal|-eć 336 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 28 womb, uterus
kaloria 1 calorie
w-|kraczać 16 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 296 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
o-|zdobić 599 to decorate, to adorn <zdobić =zdobić ~ASP:pf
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
ssać 702 to suck
u-|spokajać 16 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf
kwartał 34 quarter (of a year)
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
hrabia 506 count (nobleman)
parter 27 ground floor
po-|ży|-tek 21 benefit, use <żyć ~NOM:ek #(faded)|live
o-|krąż|-enie 2 lap <okrążyć ~NOM:vn
stos|-owny 5 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 6 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 1 stability, stabilisation <stabilizować ~INTL:cja
motto 103 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 614 canvas, linen
karton 4 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
prze-|wod|-ni 46 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 181 orange (the fruit)
nie-|jasny 127 unclear <jasny ~ADJ:neg #not|clear
jad 26 venom, poison
piorun 51 thunderbolt, lightning
Zofia 1 a first name
Chopin 42 Chopin
łap|-ówka 3 bribe <łapa
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 6 fabric <tkać #|(noun)
po-|śpiech 72 hurry, haste <pospieszyć #(faded)|hurry
przy-|mierz|-e 96 alliance, covenant #to|peace
dwieście 470 two hundred
zbro|-ić 807 to arm <zbroja =uzbroić #arms, gear|(verb)
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 1 jungle
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
podły 133 mean, vile; foul, wretched
inger|-encja 1 interference, intervention <ingerować ~INTL:cja
truskawka 3 strawberry
kapusta 210 cabbage
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 14 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
kompozytor 31 composer <komponować
figur|-ka 3 figurine <figura ~DIM:fn
azyl 49 asylum
kontrast 83 contrast
bransolet|-ka 3 bracelet <bransoleta ~DIM:fn
pchać 7 to push =pchnąć
pośrednik 17 middleman, agent
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 6 mockery, a joke <kpić #|(noun)
historyj|-ka 3 short story, anecdote <historia ~DIM:fn #story
Mazowsze 96 Mazovia (the region around Warsaw)
sekretar|-ka 3 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
za-|wołać 33 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 269 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
wy-|ruszać 185 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
oblężenie 2 siege
Rzymianin 170 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 1 inspection
wice-|premier 31 deputy prime minister <premier #deputy
instancja 1 level (of a court or office), authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 20 eyelid <wieko #over|lid
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 128 thirteen
spryt|-ny 5 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 2 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 22 wrist <garść #above|cupped hand|thing
cytryna 6 lemon
skarż|-yć 77 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
s-|kręcać 7 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 9 instinct
potępiać 7 to condemn <potępić =potępić
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
spostrzec 701 to notice, spot =spostrzegać
baner 281 banner (advertising)
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 43 journalist, commentator
skłaniać 16 to induce, to prompt, to persuade <skłonić =skłonić
cnota 291 virtue
synonim 4 synonym
adoptować 11 to adopt (a child, an animal)
roz-|patr|-ywać 56 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerzać 7 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf
rekin 90 shark
lokomotywa 6 locomotive, engine
hokej 317 ice hockey
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 159 to rape =zgwałcić
brednia 30 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
szum|-ieć 718 to hum, to rustle <szum #|(verb)
s-|pak|-ować 10 to pack, to wrap <pakować =pakować ~ASP:pf
komplement 9 compliment
przestępczy 25 criminal
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 3 one-zloty coin, a zloty <złoty
od-|najd|-ywać 56 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 22 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 16 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
wiadro 122 bucket
biur|-o-|krac|-ja 1 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 7 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 22 glass (for wine, vodka) <kielich ~DIM:m
pękać 16 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 3 lens <soczewica ~DIM:fn
bliźni|-ak 17 twin <bliźni #near|the … one
konkurować 38 to compete
uprzejmy 5 polite, kind
wokalista 43 singer, vocalist
młyn 51 mill
skrzypce 689 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 16 to look, to glance (at: na) =spojrzeć #(faded)
prze-|kręt 9 (informal) scam, swindle <przekręcić #past|turn
wy-|cof|-ywać 56 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
u-|rosnąć 396 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 501 nail (for a hammer)
zadowol|-enie 2 satisfaction <zadowolić ~NOM:vn
iskra 320 spark
przebaczyć 15 to forgive =przebaczać
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
faszyzm 4 fascism
empatia 1 empathy
wąs 51 moustache (often plural: wąsy); whisker
fikcja 1 fiction
o-|słab|-ienie 2 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
krzak 533 bush
jedn|-o-|czes|-ny 127 simultaneous <czas ~CMP:compound #one||time
ster 27 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
u-|chronić 219 to protect, to save from <chronić #away
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
pod-|po-|wiadać 36 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 2 notice, notification <zawiadomić ~NOM:vn
prze-|czu|-cie 23 premonition, hunch <przeczuć ~NOM:vn
prze-|czuć 145 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|krój 85 cross-section <przekroić #through|cut
syrena 6 mermaid; siren
o-|brzeż|-e 96 edge, outskirts <brzeg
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
przysiąc 653 to swear, to vow =przysięgać
żyw|-ot 144 life (literary) <żyć
malina 6 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
przy-|puścić 79 to suppose; to launch (an attack) <puścić =przypuszczać #to
alergia 1 allergy
lakier 27 varnish, lacquer; (do włosów) hairspray
ws-|pomóc 770 to support, to aid <pomóc =wspomagać #up
z-|mierzch 72 dusk, twilight <zmierzchać #done|dark
u-|walniać 7 to free, to release <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 132 tower block, high-rise <wieża
harmonogram 4 timetable, schedule
u-|świadamiać 7 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf
u-|ruch|-am|-iać 7 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
pień 220 trunk (of a tree)
po-|prac|-ować 101 to work for a while; to work on <pracować #a while
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 2 revelation <objawić ~NOM:vn
dynastia 1 dynasty
kibic|-ować 38 to support, to root for <kibic ~VRB:ować
wy-|przeda|-ż 74 sale, clearance <wyprzedać #to the end|sell|(noun)
nie-|u-|nik|-niony 88 inevitable <uniknąć #not|away|vanish
dziekan 60 dean
po-|wita|-nie 2 welcome, greeting <powitać ~NOM:vn
trofeum 58 trophy
chwyt 9 grip, hold; trick <chwycić
siat|-k|-arz 32 volleyball player <siatka ~SFX:arz #net
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
wójt 224 head of a rural commune
wędrować 38 to wander, to hike =powędrować
misjon|-arz 32 missionary <misja ~SFX:arz
handl|-ować 107 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 1 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 23 move <posunąć ~NOM:vn
roz-|licz|-enie 2 settlement (of accounts) <rozliczyć ~NOM:vn
wiatr|-ak 18 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
Słowianin 170 a Slav
masaż 75 massage
u-|rządzać 7 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf #into shape|order
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
sierżant 37 sergeant
traf|-ny 5 apt, accurate <trafić ~ADJ:ny
jagoda 91 bilberry, blueberry; berry
grawitacja 1 gravity
s-|kierowa|-nie 2 referral <skierować ~NOM:vn
nie-|s-|kończ|-ony 88 infinite, endless <skończyć ~PART:ny #not|done|end
stopni|-owy 0 gradual <stopień ~ADJ:owy
widel|-ec 250 fork <widły #|little
po-|ścig 13 chase, pursuit <ścigać #after|chase
drastyczny 5 drastic; graphic, shocking (of scenes)
manifest 83 manifesto
paka 20 crate; (slang) gang, jail
z-|wiast|-un 51 trailer (of a film); herald <zwiastować #(faded)|news|one who
paradoks 4 paradox
za-|kląć 398 to swear; to cast a spell on <kląć =kląć ~ASP:pf
prze-|strasz|-yć 15 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 16 to knock (at a door) =zapukać
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
róż|-aniec 252 rosary <róża #rose|thing
patelnia 30 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 397 to get out; (się) to get out <dostać =wydostawać #out
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
skór|-ka 3 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 232 birch
s-|treśc|-ić 79 to summarise <treść =streszczać #down||(verb)
ład 26 order, harmony
za-|chwyt 9 delight, admiration <zachwycić #|grasp
za-|tru|-cie 23 poisoning <zatruć ~NOM:vn
urazić 97 to offend, to hurt =urażać
przy-|zwyczaj|-enie 2 habit <przyzwyczaić ~NOM:vn
wid|-owisko 59 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 2 breathing <oddychać ~NOM:vn
wy-|szkol|-ić 40 to train, to instruct <szkolić =szkolić ~ASP:pf
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
u-|jś|-cie 23 mouth (of a river); outlet <ujść ~NOM:vn
u-|pokorz|-yć 15 to humiliate <pokora =upokarzać #make||(verb)
do-|wieść 464 to prove; to bring (as far as) <wieść =dowodzić #as far as
łap|-ka 3 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 3 granddaughter <wnuk ~SFX:fem
harcerz 32 scout
pis|-ownia 30 spelling <pisać #|(noun)
prze-|budzić 50 to wake; (się) to wake up <budzić =przebudzać #done
za-|kłócać 7 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
przy-|chod|-nia 30 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
u-|ży|-tecz|-ny 5 useful <użytek ~ADJ:ny #(faded)|use
likwidować 11 to close down, to abolish, to get rid of =zlikwidować
Białorusin 60 a Belarusian <Białoruś
za-|pomn|-ienie 2 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 45 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 7 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
lizać 547 to lick
o-|żen|-ić 93 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
kaszel 514 cough
za-|przyjaźn|-ić 41 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
lojalny 5 loyal
kac 235 hangover
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 27 stroke (medical) <uderzyć #(faded)|strike
garst|-ka 3 a handful <garść ~DIM:fn
precyz|-yjny 5 precise <precyzja ~INTL:yjny
chwytać 7 to grab <chwycić =chwycić
zabór 73 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 3 candle (small) <świeca ~DIM:fn #candle
szpilka 3 pin; stiletto heel
orientować 66 to orientate; (się) to know about, to find one’s way around =zorientować
siano 14 hay; (informal) money
u-|piec 386 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 17 leftie (disparaging) <lewy #|the … one
pielgrzym 60 pilgrim
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
słynąć 692 to be famous (for: z)
zastanow|-ienie 2 reflection, thought <zastanowić ~NOM:vn
loteria 1 lottery
ferie 177 winter holidays (from school)
grzać 498 to heat, to warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 2 convenience, help <ułatwić ~NOM:vn
pieczęć 358 seal, stamp
tworz|-ywo 14 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
druk|-arnia 30 printing house <drukować ~SFX:place
łacina 6 Latin
prze-|jawiać 7 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 78 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
wz-|ruszać 16 to move, to touch (somebody’s feelings); (się) to be moved <wzruszyć =wzruszyć ~ASP:ipf #up|move
spostrzeż|-enie 2 observation <spostrzec ~NOM:vn
u-|chwycić 57 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 3 plug; plug-in <wtykać ~NOM:ek #in|stick
plaga 47 plague
gum|-ka 3 rubber, eraser; rubber band <guma ~DIM:fn
szesnaście 128 sixteen
roz-|różn|-ić 41 to distinguish, tell apart <różnić =rozróżniać #apart
kakao 63 cocoa
u-|nie-|waż|-n|-ić 41 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
do-|żywoci|-e 64 life sentence <żywot #to the end of|life
staj|-nia 30 stable (for horses) <stać ~SFX:place #stand
fontanna 6 fountain
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 3 ham
na-|cisnąć 182 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 1 collision, clash
gospod|-yni 195 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 2 difficulty, obstruction <utrudnić ~NOM:vn
s-|prost|-ać 108 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 3 little pig; mumps (the illness) <świnia ~DIM:fn
łono 14 womb, lap (literary)
bierny 5 passive
wy-|naleźć 776 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 7 to cover, to block (a view) <zasłonić =zasłonić
z-|bliż|-enie 2 close-up; rapprochement <zbliżyć ~NOM:vn
futro 122 fur, fur coat
odzwierciedlić 217 to reflect, to mirror =odzwierciedlać
metropolia 1 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
twór 73 creation, formation <tworzyć
interweniować 38 to intervene
klawisz 53 key (of a keyboard or piano)
równoległy 55 parallel
szampon 4 shampoo
wy-|muszać 7 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burzać 115 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf
sypać 154 to pour (dry things); to snow hard
gnój 85 dung, manure <gnić
prze-|kąs|-ka 3 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 3 purge <czysty #|thing
intelekt 9 intellect
dżem 4 jam
kumać 130 (slang) to get it, to understand
z|martwych|w-|sta|-nie 2 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 11 to negotiate =wynegocjować
puls 4 pulse
j|-eniec 208 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 2 essay, composition (school) <wypracować ~NOM:vn
po-|bawić 237 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kle|-ić 521 to glue, to stick <klej =skleić #|(verb)
Hawaje 202 Hawaii
alimenty 89 child support, alimony
wyniknąć 777 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 2 supposition, guess <przypuścić ~NOM:vn
sentyment 9 fondness, sentiment
po-|słusz|-eństwo 14 obedience <posłuszny ~SFX:stwo
prze-|szukać 33 to search (a place) <szukać =przeszukiwać #through
s-|pal|-iny 81 exhaust fumes <spalić #up|burn|(noun)
zbroj|-a 190 armour (a suit of) #gear, armour
o-|zdob|-a 169 decoration <ozdobić ~NOM:zero
z-|grup|-owa|-nie 2 training camp; grouping <zgrupować ~NOM:vn
stoł|-ek 22 stool <stół ~DIM:m
żebro 122 rib
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
wy-|trzyma|-ły 142 tough, durable <wytrzymać #||…-ed
Podlasie 64 Podlasie (a region in the east)
łód|-ka 3 (small) boat <łódź ~DIM:fn
ewakuować 66 to evacuate
s-|kręcić 57 to turn (left, right); to twist <kręcić =skręcać #aside
fasola 1 beans
wy-|szukać 33 to find, to look up <szukać =wyszukiwać #out
egzystencja 1 existence
spoden|-ki 160 shorts <spodnie ~DIM:fn
u-|top|-ić 45 to drown, to sink <topić =topić ~ASP:pf
władać 16 to rule; to have command of (a language)
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
przy-|trafić 237 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
wy-|buchać 16 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
roz-|różniać 7 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf
roz-|liczać 7 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 7 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 188 mother-in-law <teść #|(noun)
od-|dalać 16 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf
wy-|żyw|-ić 147 to feed, to provide food for <żywić =żywić ~ASP:pf
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
na-|suwać 115 (się) to come to mind; to slide on, to pull (a cap) down <nasunąć =nasunąć ~ASP:ipf
ostrożny 5 careful
wróbel 768 sparrow
dziób 475 beak; (of a ship) bow
wz-|ruszyć 15 to move, to touch (somebody’s feelings); (się) to be moved <ruszyć =wzruszać #up|move
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 11 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 226 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 48 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
gmach 72 large building, edifice
delfin 90 dolphin
za-|rys 4 outline <rysować #starting|draw
koordyn|-acja 1 coordination <koordynować ~INTL:cja
traf|-ienie 2 hit <trafić ~NOM:vn
łokieć 333 elbow
kasza 28 groats, buckwheat, barley (cooked grain)
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
o-|świec|-enie 2 enlightenment; the Enlightenment <oświecić ~NOM:vn
po-|gor|-sz|-enie 2 worsening <pogorszyć ~NOM:vn
po-|czę|-cie 23 conception <począć ~NOM:vn
mrok 13 darkness, dusk
bawełna 6 cotton
skarpeta 19 sock
stanik 18 bra
tele-|komunik|-acja 1 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
od-|żywia|-nie 2 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 16 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
po-|głos|-ka 3 rumour <głosić #here and there|voice|thing
od-|palać 7 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
perkusja 1 drums, drum kit
przy-|tulać 7 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
przeczyć 111 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 23 disappearance <zaginąć ~NOM:vn
szeryf 42 sheriff
młot|-ek 22 hammer <młot ~DIM:m
szwagier 719 brother-in-law
anty-|koncep|-cja 1 contraception <koncepcja ~INTL:cja #against|conceive
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
chwycić 433 to grab =chwytać
prze-|szkodz|-ić 215 to get in the way, to prevent <szkodzić =przeszkadzać #across
gęś 308 goose
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
wy-|po-|czyn|-ek 21 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 23 shift <przesunąć ~NOM:vn
montować 11 to install, to fit, to mount =zamontować
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
rzęsa 6 eyelash
natężenie 2 intensity
wy-|płacić 57 to pay out; to withdraw (cash) <płacić =wypłacać #out
s-|po-|czyn|-ek 21 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
cisnąć 441 to press, to pinch
prze-|budz|-enie 2 awakening <przebudzić ~NOM:vn
z-|różn|-ic|-owa|-nie 2 diversity <zróżnicować ~NOM:vn
szampan 136 champagne
grzebać 154 to rummage, to poke about; to bury =pogrzebać
po-|jedn|-ać 33 to reconcile; (się) to make peace <jednać =jednać #make
od-|now|-a 587 renewal, restoration <odnowić
kotlet 144 cutlet, chop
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
męka 556 torment
krewetka 3 prawn, shrimp
w-|ciel|-enie 2 incarnation <wcielić ~NOM:vn
przy-|sług|-a 47 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 2 summary <streścić ~NOM:vn
trawić 139 to digest =strawić
s-|pód|-nica 28 skirt <spód #||thing
iron|-iczny 0 ironic <ironia ~INTL:yczny
sznur 70 rope, string
za-|nie-|dba|-nie 2 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 2 approximation <przybliżyć ~NOM:vn
przy-|spieszać 7 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 66 to edit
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
po-|kroić 165 to cut up, to slice <kroić =kroić ~ASP:pf
gimnastyka 20 gymnastics, exercise
prze-|kształcać 7 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf
po-|da|-ż 74 supply (in economics) <podać #to||(noun)
cerkiew 287 Orthodox church
wiewiórka 3 squirrel
serdecz|-ny 5 warm, hearty <serce ~ADJ:ny
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 65 to permit, to allow <zezwolić =zezwolić
wy-|płacać 7 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 43 racist <rasa ~INTL:ista
kogut 524 cockerel, rooster
aktyw|-ować 11 to activate <aktywny ~VRB:ować
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
w-|skoczyć 94 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
o-|mów|-ienie 2 discussion <omówić ~NOM:vn
po-|cieszać 16 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf
królewna 158 princess, king’s daughter <król
przeziębić 41 (się) to catch a cold =przeziębiać
misa 6 large bowl, basin
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
za-|boleć 791 to hurt, to ache <boleć =boleć #starting
egzekwować 11 to enforce =wyegzekwować
Holender 505 Dutchman
pokora 251 humility
na-|głośn|-ić 41 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
s-|chud|-nąć 381 to lose weight <chudnąć =chudnąć ~ASP:pf
sosna 384 pine, pine tree
do-|stosow|-ywać 56 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
ekspresja 1 expression
szyld 26 shop sign, signboard
kelner 31 waiter
po-|szerzać 7 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf
gardzić 249 to despise =wzgardzić
dziedzic 84 heir; squire
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
separ|-acja 1 separation (of a couple) <separować ~INTL:cja
fach 72 trade, profession
prze-|wid|-ywa|-nie 2 prediction, forecast <przewidywać ~NOM:vn
jeż 199 hedgehog
za-|klę|-cie 23 spell <zakląć ~NOM:vn
lok|-ator 31 tenant, resident <lokować #|one who
peron 4 platform (at a station)
dreszcz 75 shiver
haker 31 hacker
za-|świadcz|-yć 94 to testify, certify <świadczyć =zaświadczać #done
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
szal 126 shawl, scarf
chc|-iw|-ość 8 greed <chciwy ~SFX:osc
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
po-|jedna|-nie 2 reconciliation <pojednać ~NOM:vn
roz-|walać 16 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
po-|ślad|-ek 22 buttock <ślad #behind||thing
kroić 531 to cut, to slice =pokroić
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
prezenter 31 presenter (TV, radio)
czworo 196 four (children, or a mixed group)
ob-|jawiać 16 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
Hel 49 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
papryka 20 pepper (the vegetable); paprika
pędzić 117 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 2 bleeding <krwawić ~NOM:vn
próżny 5 vain; empty
od-|zysk|-iwać 98 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
prestiż 75 prestige
od-|lecieć 585 to fly away, to take off <lecieć =odlatywać
recepcja 1 reception (desk)
wy-|rywać 7 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 7 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 591 lead (the metal)
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
dynia 140 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
bliźn|-i 418 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 11 to qualify, to classify =zakwalifikować
do-|radz|-ić 299 to advise <radzić =doradzać #to someone
sznur|-ek 22 string, cord <sznur ~DIM:m
za-|pan|-ować 78 to set in, to begin to reign; to get under control <panować #start
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
syndrom 4 syndrome
drżeć 467 to tremble, to shiver =zadrżeć
marynarz 32 sailor
o-|świadczać 185 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf
kruch|-y 330 fragile, brittle; crumbly, crisp <kruszyć
pedagogika 20 pedagogy
akwarium 58 aquarium, fish tank
bukiet 9 bouquet
prze-|lecieć 367 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 99 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 38 to manage, to run (a farm) <gospodarz ~VRB:ować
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
uporać 225 (się) to deal with, to cope with
u-|za-|sad|-n|-iać 7 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
u-|proszcz|-enie 2 simplification <uprościć ~NOM:vn
współ-|za-|łoż|-yciel 129 co-founder <założyciel
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 11 to document <dokument =udokumentować ~VRB:ować
z-|jawić 147 (się) to turn up, to appear <jawić =zjawiać #done
usprawnić 41 to improve, to make more efficient <sprawny =usprawniać
tęskn|-ota 19 longing, yearning (for: za) <tęsknić
dech 454 breath
ciec 437 to flow, to leak
za-|palać 7 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf #starting|burn
pion 4 vertical; department
pęknię|-cie 23 crack <pęknąć ~NOM:vn
smuc|-ić 694 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
grad 26 hail
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 2 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 82 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 2 acceleration <przyspieszyć ~NOM:vn
za-|świadcz|-enie 2 certificate <zaświadczyć ~NOM:vn
materac 553 mattress
par|-ówka 3 frankfurter, thin sausage <para #steam
zwiedzić 50 to visit, to tour =zwiedzać
po-|więk|-sz|-enie 2 enlargement <powiększyć ~NOM:vn
pycha 151 pride, conceit; (food) yum!
o-|lewać 48 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
wrona 6 crow
zasypiać 36 to fall asleep <zasnąć =zasnąć
sam|-o-|bój|-ca 44 suicide (the person) <bić ~CMP:compound #self||killing
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
instalować 66 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
ś-|ciskać 7 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
wy-|miot|-y 89 vomiting <wymiotować #out|throw
ząb|-ek 22 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 98 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
prze-|jawić 147 to display, to manifest <jawić =przejawiać #through
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
za-|kwater|-owa|-nie 2 accommodation <zakwaterować ~NOM:vn
maksimum 58 maximum
za-|czekać 108 to wait (for: na) <czekać #done
osiemnaście 128 eighteen
roz-|mieszcz|-enie 2 distribution, layout <rozmieścić ~NOM:vn #around|place
ewidentny 0 evident, obvious
wy-|głaszać 7 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
aglomeracja 1 conurbation, metropolitan area
s-|chorz|-enie 2 ailment, condition <chory #done||(noun)
marchew 329 carrot, carrots
za-|mroz|-ić 97 to freeze (something) <mrozić =zamrażać #all over
o-|calać 36 to save, rescue <ocalić =ocalić ~ASP:ipf
po-|gratulować 101 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 23 decision, outcome <rozstrzygnąć ~NOM:vn
spacer|-ować 38 to stroll, go for a walk <spacer ~VRB:ować
mentalny 0 mental
obrzydzić 50 to put (someone) off =obrzydzać
wał|-ek 22 roller; rolling pin <wał ~DIM:m #shaft, roller
przy-|bliżać 7 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf
wróżyć 143 to tell fortunes; to bode =powróżyć
żar 27 glow, heat, embers
wy-|żyw|-ienie 2 board, food <wyżywić ~NOM:vn
s-|płacać 7 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 2 passion, fondness
klej 54 glue
o-|słabiać 7 to weaken <osłabić =osłabić ~ASP:ipf
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
szczekać 16 to bark =zaszczekać
wy-|daj|-ny 5 efficient, productive <wydać ~ADJ:ny
za-|budowa|-nie 2 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
za-|kręcić 57 to turn, to spin; to turn off (a tap) <kręcić =zakręcać #shut
z-|nie-|czul|-ić 40 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
wy-|czerp|-ywać 218 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
trzeźwy 5 sober; clear-headed
ananas 136 pineapple
darz|-yć 296 to hold in (trust, affection); literally to gift with <dar #|(verb)
precyzja 1 precision
nie-|obecny 0 absent <obecny ~ADJ:neg
pod-|kreśl|-enie 2 underlining; emphasis <podkreślić ~NOM:vn
bocian 90 stork
kielich 152 goblet, chalice
syrop 4 syrup
dyskryminować 175 to discriminate against
rozstrzygać 7 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
roz-|przestrzen|-ić 93 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
po-|modlić 622 (się) to pray <modlić =modlić ~ASP:pf
fałsz 54 falsehood
łoś 334 elk, moose
na-|kręcać 48 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
plastyka 20 visual arts
nagradzać 7 to reward, give a prize to <nagrodzić =nagrodzić
izolować 11 to isolate; to insulate
numer|-ek 22 ticket with a number (in a queue) <numer ~DIM:m
baśń 413 fairy tale
ws-|trząs|-nąć 182 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 2 disgust <obrzydzić ~NOM:vn
brat|-anek 67 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 399 to come to hate <nienawidzić =nienawidzić ~ASP:pf
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
z-|nie-|czul|-enie 2 anaesthetic <znieczulić ~NOM:vn
wz-|nies|-ienie 2 hill, rise <wznieść ~NOM:vn
grusz|-ka 3 pear <grusza ~DIM:fn
ocet 582 vinegar
prze-|dłużać 7 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf
sześćdziesiąt 176 sixty
przebyć 164 to cover (a distance), to go through =przebywać
powtórz|-enie 2 repetition <powtórzyć ~NOM:vn
o-|szal|-eć 221 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 11 to update <aktualny =zaktualizować ~VRB:ować
skan 4 scan
rzeź|-b|-ić 673 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
ob-|ciążać 7 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
dziewięć|-dziesiąt|-y 61 ninetieth <dziewięćdziesiąt
przezięb|-ienie 2 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
za-|czerpnąć 106 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
czternaście 128 fourteen
po-|sypać 135 to sprinkle <sypać =posypywać #all over
rebelia 1 rebellion
siedemnaście 128 seventeen
lajk 285 like (on social media)
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
trzy|-na-|-st|-y 71 thirteenth <trzynaście
rozpraszać 7 to scatter, to disperse; to distract <rozproszyć =rozproszyć
szczot|-eczka 3 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 98 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 5 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 351 to baptise <chrzcić =chrzcić ~ASP:pf
s-|tłumić 45 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 45 to arouse interest <ciekawić =zaciekawiać
śliw|-ka 3 plum <śliwa ~DIM:fn
siostrz|-eniec 208 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 162 bruise <siny #blue|thing
u-|czu|-l|-ić 40 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
płat 268 slice, flake, lobe
nit|-ka 3 thread <nić ~DIM:fn
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 26 Grunwald (a village; the battle of 1410)
krąż|-enie 2 circulation <krążyć ~NOM:vn
plaster 194 sticking plaster; slice
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
ser|-nik 18 cheesecake <ser ~SFX:nik
zasłonić 260 to cover, to block (a view) =zasłaniać
stanowczy 25 firm, decisive
groza 232 horror, dread
s-|prost|-owa|-nie 2 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 97 to paralyse, to shock (electricity) =porażać
od-|kup|-ienie 2 redemption <odkupić ~NOM:vn
powikłanie 2 complication
za-|opiek|-ować 186 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
wy-|ciec 273 to leak out <ciec =wyciekać #out
kucyk 162 ponytail; pony
łabędź 254 swan
gryz 4 bite (of food) <gryźć
błyskaw|-ica 28 flash of lightning <błyskać #|thing
u-|zależ|-n|-iać 16 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|tocz|-ny 5 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
za-|szczepić 45 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
dolegliwość 8 ailment, complaint <dolegać
do-|radzać 65 to advise <doradzić =doradzić ~ASP:ipf
zięć 391 son-in-law
granicz|-yć 243 to border (on: z) <granica #|(verb)
koordynować 11 to coordinate
s-|frustrować 100 to frustrate <frustrować =frustrować ~ASP:pf
po-|z-|bywać 272 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 2 humiliation <upokorzyć ~NOM:vn
kałuża 28 puddle
na-|głośn|-ienie 2 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 82 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 101 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 46 previous, prior <przed #(faded)|before|(adjective)
psychiatria 1 psychiatry
czek 13 cheque
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 7 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 2 exhaustion <wyczerpać ~NOM:vn
rodzynka 3 raisin
o-|gol|-ić 589 to shave <golić =golić ~ASP:pf
zakon|-nik 17 monk <zakon ~SFX:nik
eksplodować 156 to explode
szal|-ik 18 scarf <szal ~DIM:m
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
strych 72 attic, loft
klamka 3 door handle
kasować 66 to validate (a ticket); to delete =skasować
podleg|-ły 55 subordinate <podlegać #|…-ed
odchylić 40 to tilt back; (się) to deviate =odchylać
klapek 22 flip-flop, slider
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
pchnąć 106 to push, to shove <pchać =pchać
jednoczyć 111 to unite, to unify =zjednoczyć
zwierz 235 beast, wild animal; game
s-|kusić 350 to tempt <kusić =kusić ~ASP:pf
od-|puszczać 36 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 358 damp, moisture
za-|licz|-enie 2 pass, credit (at university) <zaliczyć ~NOM:vn
po-|słusz|-ny 5 obedient <słuchać ~ADJ:ny #after|listen
majonez 4 mayonnaise
u-|dogodn|-ienie 2 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 240 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 16 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
ws-|trząsać 7 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
po-|być 361 to be, to stay (for a while) <być #a while
zrzeszenie 2 association
u-|stanawiać 7 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 2 delusion
Słowak 17 a Slovak
na-|dążać 36 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
z-|równ|-ać 33 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
sześć|-dziesiąt|-y 61 sixtieth <sześćdziesiąt
kleszcz 199 tick (the insect)
wy-|promować 10 to promote <promować =promować ~ASP:pf
pod-|po-|wiedzieć 615 to prompt, to suggest <powiedzieć =podpowiadać #secretly
zadowalać 16 to satisfy, to please <zadowolić =zadowolić
magnes 4 magnet
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
modyfikować 11 to modify =zmodyfikować
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 200 clear chicken soup
baseball 282 baseball
trzysta 295 three hundred
dyskretny 5 discreet
wybacz|-enie 2 forgiveness <wybaczyć ~NOM:vn
po-|ćwiczyć 82 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
przy-|zwyczajać 87 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf
perfekcja 1 perfection
ob-|służ|-yć 15 to serve (customers) <służyć =obsługiwać #all around
prze-|tworzyć 183 to process, to convert <tworzyć =przetwarzać #over again
teść 391 father-in-law
parapet 9 windowsill
plansza 28 board (for a game); chart
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
s-|późniać 16 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf
roz-|różn|-ienie 2 distinction <rozróżnić ~NOM:vn
prze-|kroić 647 to cut through, to cut in two <kroić #through
edukować 11 to educate
pędzel 163 paintbrush
profesja 1 profession
dogodny 5 convenient, suitable
krzyż|-ówka 3 crossword; crossroads; cross (between breeds) <krzyż #cross
król|-icz|-ek 131 bunny, little rabbit <królik ~DIM:m
dmuchać 7 to blow =dmuchnąć
krocz|-yć 111 to stride <krok #|(verb)
skromn|-ość 8 modesty <skromny ~SFX:osc
wdzięk 13 charm, grace
komplikować 92 to complicate =skomplikować
demonstrować 11 to demonstrate =zademonstrować
sofa 6 sofa, couch
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
ingerować 38 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
weryfikować 11 to verify =zweryfikować
genet|-yka 20 genetics <gen ~INTL:yka
rozkosz 74 delight, bliss
swędzieć 709 to itch
transmitować 11 to broadcast, to transmit
łaźnia 30 public baths
filiżanka 3 cup (for tea, coffee)
widły 755 pitchfork
leń 543 lazy person
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
szczotka 3 brush
kwadrans 539 quarter of an hour
ob-|jaśn|-ić 41 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
drzem|-ka 3 nap <drzemać ~NOM:ek
wiśnia 30 (sour) cherry, cherry tree
pozbawiać 7 to deprive (of something) <pozbawić =pozbawić
kreda 29 chalk
klasyfikować 11 to classify =sklasyfikować
zaległy 55 overdue
konstruować 66 to construct =skonstruować
ze-|mścić 813 (się) to take revenge <mścić =mścić ~ASP:pf
gromada 29 group, bunch
łosoś 334 salmon
za-|o-|patr|-ywać 56 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
zoologiczny 0 zoological
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
gnić 488 to rot =zgnić
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
rzeź|-b|-iarz 32 sculptor <rzeźba ~SFX:arz
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
przeciw-|stawiać 7 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
wy-|sypać 135 to spill, to tip out <sypać =wysypywać #out
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
wy-|równ|-ywać 56 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
wyzwalać 7 to liberate, to free, to release <wyzwolić =wyzwolić
po-|lep|-sz|-enie 2 improvement <polepszyć ~NOM:vn
pożyczać 7 to lend; to borrow (from: od) <pożyczyć =pożyczyć
za-|wstydz|-ić 50 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
zbroj|-enie 2 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
na-|wróc|-enie 2 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 2 condition, conditioning <uwarunkować ~NOM:vn
brzydzić 233 (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|cielać 7 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf
gąbka 3 sponge
kilkoro 196 a few (children, or a mixed group) <kilka
kołdra 279 duvet, quilt
prze-|mieśc|-ić 79 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 154 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 2 deviation <odchylić ~NOM:vn
kłódka 3 padlock
s-|kracać 7 to shorten, to cut short <skrócić =skrócić ~ASP:ipf
w-|ręczać 7 to hand over, to present <wręczyć =wręczyć ~ASP:ipf
puder 323 powder
starczać 35 to be enough, to last <starczyć =starczyć
topór 393 axe
trampek 131 canvas shoe, trainer
na-|bywać 7 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
u-|tonąć 226 to drown <tonąć =tonąć #(faded)
o-|grzać 262 to warm, to heat <grzać =ogrzewać
dwukrotny 0 double, twofold
chłód 62 chill, coolness
gniazd|-ko 52 socket (for a plug); little nest <gniazdo ~DIM:fn
tar|-cie 23 friction <trzeć ~NOM:vn
po-|żał|-ować 78 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 19 lettuce
solidarny 5 loyal to each other, showing solidarity
krawiec 114 tailor
pod-|grzewać 7 to heat up <podgrzać =podgrzać ~ASP:ipf
wy-|miot|-ować 92 to vomit <wymioty =zwymiotować ~VRB:ować
pieczeń 125 roast, roast meat <piec
wy-|schnąć 783 to dry up, to get dry <schnąć =schnąć #out
kłaniać 36 (się) to bow; to greet =ukłonić
spierać 272 (się) to argue
piżama 6 pyjamas
za-|spokajać 7 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf
prze-|ścier|-adło 118 sheet (on a bed) ~SFX:tool #over|spread
sprząt|-aczka 3 cleaner (woman) <sprzątać #|woman
prze-|szuka|-nie 2 search <przeszukać ~NOM:vn
piszczeć 212 to squeak, to squeal =pisnąć
u-|miark|-owa|-nie 2 moderation <umiarkować ~NOM:vn
sandał 675 sandal
redukować 11 to reduce =zredukować
u-|nie-|waż|-n|-ienie 2 annulment <unieważnić ~NOM:vn
pielęgnować 11 to nurse, to tend
sauna 6 sauna
przeciw-|ciało 290 antibody <ciało
kpić 527 to mock =zakpić
owinąć 120 to wrap =owijać
przezroczysty 86 transparent, see-through
nafta 19 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 160 scissors <nożyce #knife|little
przy-|chyl|-ny 5 favourable, well-disposed <przychylić ~ADJ:alny
w-|kręcić 57 to screw in; (informal) to wind up <kręcić =wkręcać #in
wy-|mieszać 33 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 221 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
musztarda 29 mustard
budyń 426 blancmange, custard-like pudding
tłuc 727 to break, to smash (glass); to pound =stłuc
kelner|-ka 3 waitress <kelner ~SFX:fem
komponować 11 to compose =skomponować
wy-|syp|-ka 3 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
szeptać 714 to whisper =szepnąć
za-|żal|-enie 2 complaint <żalić #(faded)|complain|…-ing
fach|-owy 0 professional, expert <fach ~ADJ:owy
eksponować 11 to display, to emphasise =wyeksponować
bandaż 411 bandage
bujać 7 to rock, to swing; to tell stories, to fib =pobujać
na-|chyl|-ić 40 to bend over; (się) to lean over =nachylać #over|bend|(verb)
fasol|-ka 3 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
gaz|-ować 150 to carbonate (a drink); to gas <gaz ~VRB:ować
sierp 51 sickle
kapeć 512 slipper
szpinak 13 spinach
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
w-|patr|-ywać 218 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
bliźniacz|-ka 3 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 2 disability, impairment
furtka 3 gate, garden gate
u-|pokarzać 7 to humiliate <upokorzyć =upokorzyć ~ASP:ipf
po-|rozumiewać 36 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
mech 555 moss
jabłoń 125 apple tree
śpieszyć 243 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
za-|pragnąć 153 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 2 explanation <objaśnić ~NOM:vn #make|clear
zbyt|-ni 46 excessive <zbyt #|(adjective)
jaszczurka 3 lizard
o-|truć 146 to poison <truć =truć ~ASP:pf
za-|sypać 135 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
gips 4 plaster (cast)
z-|wlekać 272 to put off, to delay (with: z) <wlec #(faded)
wy-|równa|-nie 2 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 21 abundance, comfort <dostać ~NOM:ek #enough|stand
za-|pał|-ka 3 match (to light a fire) <zapalić ~NOM:ek #starting|burn
galaret|-ka 3 jelly <galareta ~DIM:fn
barszcz 75 beetroot soup, borscht
wieprz 199 hog
osłaniać 7 to shield <osłonić =osłonić
wy-|walać 36 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
roze-|rwać 109 to tear apart; (się) to have some fun <rwać =rozrywać #apart
sarna 677 roe deer
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
potknąć 95 (się) to stumble, to trip (over: o) =potykać
pier|-nik 18 gingerbread <pieprz #pepper|thing
od-|wieźć 261 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 477 jeans
wy-|palać 48 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 817 to go out (of a light, a fire) <gasnąć =gasnąć #done
czar|-ować 38 to cast spells, to charm <czar =oczarować ~VRB:ować
konsekwentny 5 consistent
błękit 9 sky blue
ze-|mdl|-eć 221 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
cielesny 127 bodily, physical (kara cielesna, corporal punishment) <ciało
wierzba 6 willow
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
przełknąć 95 to swallow =przełykać
porcelana 6 porcelain, china
z-|jawiać 112 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
od-|suwać 48 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
kuchen|-ka 3 cooker, stove <kuchnia ~DIM:fn #kitchen
ketchup 4 ketchup
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 36 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
siedem|-dziesiąt|-y 61 seventieth <siedemdziesiąt
pięćset 247 five hundred
anonim 4 anonymous letter
grosz|-ek 21 peas; polka dot <groch ~DIM:m
na-|karmić 45 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 140 peach
flak 18 gut; (plural) tripe
aplikować 11 to apply (for: o)
Ryga 47 Riga
karnacja 1 complexion
kopyto 103 hoof
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
za-|wieszać 7 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
wy-|prać 779 to wash (clothes) <prać =prać ~ASP:pf
ogólnoświatowy 0 worldwide, global <światowy
mop 136 mop
meldować 92 to report; to register (an address) =zameldować
rzeź|-nik 17 butcher <rzeź ~SFX:nik
z-|wątpić 147 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 99 to put out, to switch off (a light) <gasić =gasić #done
drapać 301 to scratch =podrapać
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
len 542 flax; linen
przy-|należeć 212 to belong, to be a member (of: do) <należeć
o-|parz|-enie 2 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 105 comb
sygnal|-izować 11 to signal <sygnał =zasygnalizować ~VRB:ować
hydraulik 17 plumber
gasnąć 482 to go out (of a light, a fire), to fade =zgasnąć
za-|licz|-ka 3 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 176 seventy
eksploatować 11 to exploit, to run (machines)
braknąć 422 to be lacking, to run out =zabraknąć
tajemny 5 secret, arcane
osiemdziesiąt 176 eighty
przy-|wozić 274 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 32 carpenter, joiner <stół ~SFX:arz
dokuczać 459 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
u-|przedzać 185 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
obłok 13 (small white) cloud
rog|-al 663 croissant, crescent roll <róg #|(noun)
wiercić 159 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
miel|-ony 88 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 66 to fund; to treat (someone to) =ufundować
hulaj|nog|-a 179 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
żubr 173 bison (European)
odsłaniać 7 to uncover, to reveal, to unveil <odsłonić =odsłonić
od-|nawiać 7 to renew, to renovate <odnowić =odnowić ~ASP:ipf
świerk 13 spruce
przy-|łączać 48 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf
wór 393 sack
miot|-ła 342 broom <mieść #sweep|thing for
wy-|po-|czą|-ć 778 to have a good rest =wypoczywać #to the end|(faded)|rest
krzyż|-ować 11 to cross <krzyż =skrzyżować ~VRB:ować
wielbić 758 to adore, to worship
za-|twierdzać 7 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 283 Rus (the old East Slavic lands)
suwerenny 0 sovereign
nożyce 157 shears, large scissors <nóż
lot|-nik 17 airman <lot ~SFX:nik
od-|notow|-ywać 586 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 8 passivity <bierny ~SFX:osc
teka 20 briefcase, portfolio
pieczarka 3 button mushroom
cwany 446 crafty, sly (informal)
za-|imponować 78 to impress <imponować =imponować ~ASP:pf
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 184 to wipe, to dry <trzeć =wycierać #off
usprawn|-ienie 2 improvement (making something work better) <usprawnić ~NOM:vn
groch 72 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
żółt|-ko 52 (egg) yolk <żółty #|thing
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 7 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
locha 151 sow
płaz 90 amphibian
manifest|-ować 38 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
meld|-unek 21 report; registration (of address) <meldować ~NOM:ek
pępek 22 navel, belly button
spocząć 699 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
sanie 676 sleigh, sledge
botaniczny 0 botanical
arbuz 51 watermelon
tulipan 137 tulip
szczypta 19 a pinch (of salt)
kasj|-er 31 cashier <kasa #|one who
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
rwać 670 to tear, to pluck =porwać
za-|apel|-ować 790 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
wy-|cier|-aczka 3 doormat; windscreen wiper <wycierać #off|rub|thing for
ukłon 4 bow (of the head or body); (in the plural) regards
osiem|-dziesiąt|-y 61 eightieth <osiemdziesiąt
po-|dążyć 94 to follow, to head (for) <dążyć =podążać #off|head for
rajstopy 81 tights
na-|trafić 570 to come across, to hit upon (na) <trafić =natrafiać #onto
na-|dążyć 82 to keep up (with: za) <dążyć =nadążać
za-|bawiać 16 to entertain <zabawić =zabawić ~ASP:ipf
w-|skak|-iwać 377 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
do-|równ|-ywać 198 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
Helsinki 160 Helsinki
sygnaliz|-acja 1 signalling, signals; traffic lights <sygnalizować ~INTL:cja
gołąb|-ek 131 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
pasjon|-ować 204 to fascinate; (się) to be passionate about <pasja ~VRB:ować
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
ode-|tch|-nąć 95 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
brokuł 34 broccoli
archeologia 1 archaeology
za-|sil|-ić 40 to power, to supply, to feed <siła =zasilać #make||(verb)
łudzić 249 to delude; (się) to have illusions
po-|wierzać 7 to entrust <powierzyć =powierzyć ~ASP:ipf
za-|protest|-ować 101 to protest <protestować =protestować ~ASP:pf
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 565 (się) to take revenge =zemścić
morela 1 apricot
do-|równ|-ać 108 to equal, to match up to <równy =dorównywać #up to||(verb)
mrugać 16 to blink, to wink =mrugnąć
kichać 87 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
siostrz|-enica 28 niece (a sister’s daughter) <siostra #sister|daughter of
blondyn 60 blond man
za-|mraż|-arka 3 freezer <zamrażać ~SFX:tool
prze-|kręcić 57 to turn; to twist (words) <kręcić =przekręcać #past
drwal 129 woodcutter, lumberjack
wy-|kąp|-ać 775 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
liz|-ak 18 lollipop <lizać #|thing
do-|piln|-ować 78 to see to it, to make sure (it gets done) <pilnować #done
pasywny 5 passive
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
rozbój 85 robbery
u-|czu|-l|-enie 2 allergy <uczulić ~NOM:vn
po-|kłócić 365 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
mandarynka 3 mandarin, tangerine
strugać 87 to whittle; to peel
dyrygent 37 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
meteor 27 meteor
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
mal|-ec 335 little boy, small child <mały ~SFX:agent
gniew|-ać 35 to anger; (się) to be angry (with: na) <gniew #|(verb)
Andersen 42 Andersen (a surname)
s-|kłamać 688 to lie, tell lies <kłamać =kłamać ~ASP:pf
wejrzenie 2 look, glance <spojrzenie
pod-|palać 48 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
stabil|-izować 11 to stabilise <stabilny =ustabilizować ~VRB:ować
żur|-ek 21 sour rye soup <żur ~DIM:m
wy-|ssać 109 to suck out <ssać =wysysać
po-|bieg|-ać 121 to run for a while, go for a run <biegać #for a while||(verb)
Himalaje 202 the Himalayas
wz-|rusz|-enie 2 emotion, being moved <wzruszyć ~NOM:vn
za-|nie-|db|-ywać 134 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 11 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 38 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 3 blueberry; lingonberry
reklam|-ówka 3 plastic carrier bag; advert <reklama
teraź|-n|-iejszy 113 present, current <teraz #||of …
jaskółka 3 swallow (bird)
prasować 66 to iron =wyprasować
za-|barw|-ienie 2 colouring, tint <barwa #slightly, over||(noun)
po-|myśl|-ny 5 favourable, successful <myśl ~ADJ:ny #according to|thought
wy-|kańczać 7 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf
syren|-ka 3 little mermaid <syrena ~DIM:fn
narc|-iarz 32 skier <narta ~SFX:arz
z-|wy-|miot|-ować 78 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 158 gutter (on a roof)
kiwi 63 kiwi fruit
konsultować 11 to consult =skonsultować
rozkosz|-ować 92 (się) to delight in, to revel in <rozkosz ~VRB:ować
literat 37 man of letters, writer
wy-|kreślić 40 to cross out; to plot <kreślić =wykreślać #out
wazon 4 vase
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 167 broad beans
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
po-|pytać 121 to ask around <pytać #one by one
roz-|dziel|-czy 25 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 7 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
melon 136 melon
chc|-iwy 39 greedy <chcieć #|(adjective)
rekrutować 11 to recruit =zrekrutować
pietruszka 3 parsley; parsley root
migdał 34 almond
gąsienica 28 caterpillar
żen|-ić 827 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 7 to commission, to assign, to order (work) <zlecić =zlecić
parz|-yć 77 to burn, to scald; to brew <para =oparzyć #steam|(verb)
dekorować 11 to decorate =udekorować
siedemset 685 seven hundred
kłuć 211 to prick, to sting; (się) to prick oneself =ukłuć
sporadyczny 0 sporadic, occasional
prze-|chować 33 to store, to keep <chować =przechowywać #through|keep
praw|-o-|sław|-ie 64 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
krasnoludek 528 dwarf (in fairy tales)
porażać 16 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 96 yard, courtyard <dwór #by
krów|-ka 3 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 82 to jump up <skoczyć =podskakiwać
przy-|cisnąć 182 to press (down, against) <cisnąć =przyciskać #onto
strzykaw|-ka 3 syringe <strzykać ~NOM:ek
z-|gnić 145 to rot <gnić =gnić #done
chrapać 429 to snore
o-|późniać 7 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf
tkać 130 to weave =utkać
chlew 231 pigsty; (figurative) mess
zarażać 16 to infect; (się) to catch (an illness) <zarazić =zarazić
dorsz 199 cod
osłonić 260 to shield =osłaniać
wy-|przedać 780 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 7 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szew|-c 716 shoemaker <szyć #sew|one who
przy-|tyć 145 to put on weight <tyć =tyć #on
żeber|-ko 52 spare rib; little rib <żebro ~DIM:fn
u-|praw|-n|-iać 115 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formuł|-ować 66 to formulate, to word <formuła =sformułować ~VRB:ować
lokować 11 to place, to invest =ulokować
mundur|-ek 22 school uniform <mundur ~DIM:m
dziewięćdziesiąt 176 ninety
tuńczyk 68 tuna
rekomendować 11 to recommend =zarekomendować
sześcioro 196 six (children, or a mixed group) <sześć
wy-|rzeź|-b|-ić 41 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
w-|liczyć 15 to include, to count in <liczyć =wliczać #in
od-|liczyć 15 to count off; to deduct <liczyć =odliczać #away
prze-|lat|-ywać 198 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
toast 83 toast (to somebody’s health)
po-|błogosławić 45 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 460 to help out, to lend a hand <pomóc #up to
od-|budow|-ywać 56 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
czesać 449 to comb; (się) to comb one’s hair =uczesać
kisiel 284 thin fruit jelly, a starch dessert
wy-|w-|nios|-k|-ować 100 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
pleść 611 to weave, to braid; to babble =zapleść
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
czterysta 295 four hundred
roz-|czarow|-ywać 667 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 466 to doze =zdrzemnąć
ulżyć 745 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
u-|szkadzać 7 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf
tankować 11 to fill up with petrol =zatankować
szczękać 35 to clatter, clank; to chatter (of teeth)
łydka 3 calf (of the leg)
frustrować 204 to frustrate =sfrustrować
u-|praszczać 16 to simplify <uprościć =uprościć ~ASP:ipf
surów|-ka 3 raw vegetable salad <surowy #|thing
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
cukinia 1 courgette, zucchini
o-|cieplać 259 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf
administrować 11 to administer, to manage
przeciekać 115 to leak =przeciec
szarlotka 3 apple cake
tknąć 392 to touch (at all)
dziewiętnaście 128 nineteen
ś-|cierać 7 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
stukać 16 to knock, to tap =stuknąć
po-|ręcz 74 handrail, banister <ręka #along|hand
do-|pasow|-ywać 56 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
wędkarz 32 angler
szes|-na-|-st|-y 71 sixteenth <szesnaście
rdza 181 rust
za-|pukać 121 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 386 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
o-|dzi|-ać 355 to clothe, to dress (formal) =odziewać #around|dress|(verb)
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 69 microwave <fala #tiny|wave
kręgle 177 ninepins, bowling
pięcioro 196 five (children, or a mixed group) <pięć
chylić 434 to bend, to bow (one’s head)
po-|lep|-sz|-ać 16 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 71 fourteenth <czternaście
pod-|grzać 262 to heat up <grzać =podgrzewać #up
spryt 9 cleverness, cunning
lepić 544 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
po-|rząd|-k|-ować 11 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
kufel 163 beer mug
różn|-ic|-ować 11 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
prze-|cen|-a 6 price cut, sale <przecenić #over again
owijać 7 to wrap <owinąć =owinąć
u-|chwalać 48 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
kiwać 65 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
u-|pewniać 36 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf
od-|rywać 7 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 374 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
po-|zazdrośc|-ić 372 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
u-|syp|-iać 7 to put to sleep; to be falling asleep <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
plaster|-ek 22 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 3 cook (a woman) <kucharz ~SFX:fem
konserwatyzm 4 conservatism
o-|świetlać 7 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf
tulić 732 to cuddle =przytulić
roz-|rywać 7 to tear apart <rozerwać =rozerwać ~ASP:ipf
fiolet 9 purple, violet
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 38 to wage war <woj ~VRB:ować
roz-|śmiesz|-yć 82 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
po-|płakać 625 to cry for a while <płakać
kromka 3 slice (of bread)
osiem|-na-|-st|-y 71 eighteenth <osiemnaście
zbyć 164 to brush off; to sell off =zbywać
ropucha 151 toad
ćwiart|-ka 3 quarter <ćwierć ~DIM:fn
za-|śmiać 371 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 22 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 36 to glance, to peek =zerknąć
rżnąć 674 to saw, to cut
asystować 38 to assist
zwierzać 36 (się) to confide (in: DAT) <zwierzyć =zwierzyć
po-|zywać 48 to sue, to take to court <pozwać =pozwać ~ASP:ipf
po-|drapać 135 to scratch <drapać =drapać ~ASP:pf
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 7 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 153 (się) to have a nap <drzemać =drzemać
za-|troszcz|-yć 82 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
prze-|świetl|-ić 217 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
bransoleta 19 bracelet (large), bangle
za-|burzać 16 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf
roz-|budow|-ywać 56 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
żaluzja 1 blind (on a window)
u-|waż|-ny 5 attentive, careful <uwaga ~ADJ:ny
na-|głaśniać 7 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf
na-|jem|-ca 44 tenant <nająć ~SFX:agent
pod-|skak|-iwać 269 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wy-|pożyczać 48 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
trzaskać 16 to bang, to slam; to crack =trzasnąć
z-|mielić 40 to grind, to mince <mielić =mielić ~ASP:pf
za-|truwać 7 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 11 to edit =zredagować
po-|skutk|-ować 101 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 32 bricklayer <mur ~SFX:arz
za-|mieść 401 to sweep up <mieść =zamiatać #all over
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
po-|rzecz|-ka 3 currant (red or black) <rzeka #along|river|thing
konduktor 31 ticket inspector, train guard
czub 51 crest, tuft
piecząt|-ka 3 rubber stamp, stamp <pieczęć ~DIM:fn
syn|-owa 188 daughter-in-law <syn #|(noun)
ś-|cisnąć 182 to squeeze <cisnąć =ściskać #together
żelaz|-ko 52 iron (for clothes) <żelazo ~DIM:fn
od-|lat|-ywać 198 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
czterdziest|-ka 3 forty; fortieth birthday <czterdzieści #forty|thing
na-|kreślić 40 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 619 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
s-|puchnąć 264 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 100 to offer (food, a drink) to <częstować =częstować #done
sum|-ować 11 to add up <suma =zsumować ~VRB:ować
wy-|tatuować 100 to tattoo <tatuować =tatuować ~ASP:pf
za-|miatać 36 to sweep <zamieść =zamieść ~ASP:ipf
równ|-o-|czes|-ny 127 simultaneous <czas ~CMP:compound #equal||time
wanilia 1 vanilla
s-|kle|-ić 257 to glue together <kleić =kleić #together
regał 34 shelving unit, bookcase
wy-|ciekać 115 to leak out <wyciec =wyciec ~ASP:ipf
za-|wiad|-am|-iać 16 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
s-|trawić 45 to digest <trawić =trawić ~ASP:pf
znoś|-ny 5 bearable, tolerable <znosić ~ADJ:alny
staran|-ny 5 careful, neat <starać ~ADJ:ny
prze-|kręcać 48 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
przedsiębiorczy 25 enterprising
kum 42 godfather of one’s child; crony
od-|separować 10 to separate <separować =separować #apart
wz-|nawiać 48 to resume, to renew <wznowić =wznowić ~ASP:ipf
ulotny 5 fleeting
mdły 55 bland, insipid; sickly
syty 148 full, not hungry any more
komoda 91 chest of drawers
wiert|-arka 3 drill <wiercić ~SFX:tool
częstować 92 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 88 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 77 to crumble, to crush =pokruszyć
czepek 22 cap (close-fitting, as for swimming), bonnet
noc|-nik 18 chamber pot, potty <noc ~SFX:nik
nienaganny 0 faultless, impeccable
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 146 to sew <szyć =szyć ~ASP:pf
z-|irytować 100 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 66 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
dolegać 35 to ail, to trouble (co ci dolega?: what’s wrong with you?)
po-|smak|-ować 78 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
żyt|-ni 46 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 7 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
seler 70 celeriac, celery
siedem|-na-|-st|-y 71 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
u-|bez-|pieczać 7 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf
konsumować 66 to consume =skonsumować
emigrować 156 to emigrate =wyemigrować
osiemset 595 eight hundred
wy-|sysać 7 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
w-|kręcać 130 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 216 to come into bloom <kwitnąć =zakwitać #starting
zombi 402 zombie
wy-|silać 112 (się) to make an effort <wysilić =wysilić ~ASP:ipf
po-|spieszyć 82 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 108 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 185 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
trud|-n|-ić 730 (się) to do for a living <trudny ~VRB:ić
mobilizować 11 to mobilise, to motivate =zmobilizować
przy-|wyk|-nąć 216 to get used to #to|used to|(verb)
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 71 nineteenth <dziewiętnaście
po-|nawiać 48 to renew, to repeat <ponowić =ponowić ~ASP:ipf
oszczędny 5 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 110 swelling <opuchnąć #all around|swell|(noun)
hoke|-ista 43 hockey player <hokej ~INTL:ista
czop|-ek 22 suppository; little plug <czop ~DIM:m
bakłażan 136 aubergine, eggplant
dotować 150 to subsidise
za-|żart|-ować 101 to joke, to be kidding <żartować =żartować ~ASP:pf
prosi|-acz|-ek 131 (little) piglet <prosiak ~DIM:m
wy-|mierzać 7 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf
wy-|słuch|-iwać 785 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 3 shoelace <sznurować
s-|koszt|-ować 78 to taste, to try (food) <kosztować #done
słój 690 large jar; ring (in wood)
od-|dzwon|-ić 219 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 713 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 92 (się) to savour, to relish
po-|machać 121 to wave (for a moment) <machać #for a while
sześćset 247 six hundred
chrzc|-iny 81 christening party <chrzcić #|(noun)
migrować 38 to migrate
potykać 36 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
usprawniać 16 to improve, to make more efficient <usprawnić =usprawnić
śmigło 266 propeller
wdow|-iec 114 widower <wdowa #|man
podł|-ość 8 meanness, a vile act <podły ~SFX:osc
herba|t|-nik 162 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
przy-|stosow|-ywać 56 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
mikrofalowy 0 microwave
żurawina 6 cranberry
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
żywopłot 9 hedge
po-|drzeć 184 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 2 X-ray <prześwietlić ~NOM:vn
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
definitywny 0 definitive
wyposażać 48 to equip, to fit out (with: w) <wyposażyć =wyposażyć
za-|syp|-ywać 134 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
schab 4 pork loin
kaszl|-eć 515 to cough <kaszel #|(verb)
po-|wędrować 101 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurzać 36 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf
brat|-anica 28 niece (a brother’s daughter) <brat #|daughter of
równoważyć 77 to balance, to offset =zrównoważyć
prze-|ceniać 48 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf
drap|-acz 53 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
za-|nie-|czyszczać 7 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf
czereśnia 30 sweet cherry
kożuch 152 sheepskin coat; skin (on milk)
przy-|tom|-ny 5 conscious, alert ~ADJ:ny #at|that
pieścić 609 to caress, to fondle =popieścić
prze-|cen|-ić 93 to mark down; to overestimate <cenić =przeceniać #over again; too much
w-|sypać 771 to pour in (flour, sugar) <sypać =wsypywać #in
od-|wilż 74 thaw <wilgoć #(faded)
wlec 763 to drag
za-|mrażać 7 to freeze (something) <zamrozić =zamrozić ~ASP:ipf
gośc|-ina 6 hospitality, staying as a guest <gość #|(noun)
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
ostatek 22 remnant, the last of
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 36 to lower <zniżyć =zniżyć ~ASP:ipf #down|low
mdl|-eć 554 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
o-|krążać 16 to circle, go round <okrążyć =okrążyć ~ASP:ipf
rzodkiew|-ka 3 radish <rzodkiew ~DIM:fn
wy-|stygnąć 216 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
grzmieć 499 to thunder =zagrzmieć
delegować 66 to delegate =oddelegować
firanka 3 net curtain
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
modernizować 563 to modernise =zmodernizować
ze-|żreć 816 to scoff, to gobble up <żreć =żreć ~ASP:pf
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
ze-|skan|-ować 10 to scan <skanować =skanować #done
puchnąć 657 to swell =spuchnąć
igrać 36 to toy (with), to trifle <grać
obrzydzać 35 to put (someone) off <obrzydzić =obrzydzić
za-|smak|-ować 101 to taste good to (somebody); to get a taste of <smakować #start
chleb|-ek 22 (little) loaf, bread <chleb ~DIM:m
przebaczać 16 to forgive <przebaczyć =przebaczyć
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 36 to hear confession; (się) to confess =wyspowiadać
przy-|śn|-ić 275 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 3 liver (as food) <wątroba ~DIM:fn
gnać 486 to race, rush; to drive (cattle)
kiwnąć 95 to nod (once), to beckon <kiwać =kiwać
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
adaptować 11 to adapt, to convert
twaróg 223 curd cheese, white cheese
za-|gotow|-ać 10 to bring to the boil <gotować =zagotowywać #starting
śliwa 6 plum tree
przy-|służ|-yć 82 (się) to do (someone) a service <służyć #to
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
za-|smuc|-ić 365 to sadden; (się) to become sad <smucić =smucić #done
u-|czesać 395 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
wy-|kładz|-ina 6 fitted carpet, floor covering <wykładać #all over|lay|thing
o-|panow|-ywać 174 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 31 tenor (singer)
stygnąć 332 to cool down, go cold =wystygnąć
dłuto 103 chisel
dystrybuować 175 to distribute
na-|pinać 7 to tighten, tense <napiąć =napiąć ~ASP:ipf #|stretch
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 6 margarine
po-|śpieszyć 82 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
my|-dl|-ić 566 to soap, to lather <mydło =namydlić #||(verb)
czop 451 plug, bung
kląć 520 to swear, to curse =zakląć
przeźroczysty 86 transparent, see-through (another spelling of przezroczysty)
kopyt|-ko 52 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 784 (się) to make an effort <siła =wysilać #to the end||(verb)
przy-|trafiać 35 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 38 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
wściekać 87 (się) to get furious <wściec =wściec
prze-|chow|-alnia 30 left-luggage office <przechować ~SFX:place #through|keep
ob-|win|-ić 93 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
na-|ślad|-owa|-nie 346 imitation <naśladować ~NOM:vn
nie-|czu|-ły 55 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydzać 16 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf
za-|dłużać 36 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf
sunąć 360 to glide, to slide
konserwować 11 to preserve, to maintain =zakonserwować
u-|kłuć 145 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
pod-|wieczor|-ek 363 afternoon tea, a snack before evening <wieczór #towards|evening|thing
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
marz|-nąć 552 to be freezing cold, to freeze <mróz =zmarznąć #frost|(verb)
czołgać 16 (się) to crawl
rog|-al|-ik 162 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 823 to get cold, to freeze <marznąć =marznąć #done
soczewica 28 lentils
zderzać 16 (się) to collide, to crash (with: z) <zderzyć =zderzyć
prze-|noc|-ować 78 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 3 sister-in-law <szwagier ~SFX:fem
sytuować 11 to situate, to locate =usytuować
lokalizować 11 to locate, to pinpoint =zlokalizować
u-|czu|-l|-ony 88 allergic (to: na); sensitive <uczulić ~PART:ny
wydarzać 35 (się) to happen, to occur <wydarzyć =wydarzyć
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
hiacynt 503 hyacinth
odchylać 7 to tilt back; (się) to deviate <odchylić =odchylić
kaleka 20 cripple (offensive), disabled person
prosi|-ak 68 piglet <prosię #|thing
za-|szok|-ować 100 to shock <szokować =szokować ~ASP:pf
pod-|po-|rządkow|-ywać 174 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
dziob|-ać 474 to peck <dziób #|(verb)
chrzcić 430 to baptise <chrzest =ochrzcić
Galia 1 Gaul
dziewięćset 247 nine hundred
szczenię 104 pup, puppy
po-|wiać 371 to blow (of the wind) <wiać =wiać ~ASP:pf
w-|kręt 144 screw (for wood) <wkręcić #in|turn
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 786 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
za-|świecić 803 to switch on (a light); to light up <świecić =zaświecać #starting
z-|bywać 259 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
niknąć 576 to fade, to disappear =zniknąć
prze-|czuwać 112 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
z-|nie-|czulać 115 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf
wy-|spowiadać 108 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
galareta 19 aspic, jelly
po-|gardzać 48 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 92 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 275 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 804 to shake <trząść =trząść ~ASP:pf
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
po-|trząsać 48 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
tenis|-ówka 3 plimsoll, gym shoe <tenis
kalecz|-yć 510 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 48 to notice, spot <spostrzec =spostrzec
tytuł|-ować 66 to title, to give a title to <tytuł =zatytułować ~VRB:ować
wy-|kop|-ywać 134 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
przy-|chylić 368 to tilt towards; (się) to agree, to grant (a request) <chylić #towards
cielę 104 calf
za-|strzegać 112 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
wy-|przedawać 781 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 123 to burst out, to billow (of flames, smoke) =buchnąć
grejpfrut 493 grapefruit
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
u-|bó|-stwi|-ać 35 to adore, to worship <bóstwo #|||(verb)
po-|gardzić 215 to scorn <gardzić =pogardzać #done
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 5 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
po-|now|-ić 166 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
na-|trafiać 112 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
rezydować 38 to reside
nakleić 257 to stick on =naklejać
przy-|ciskać 48 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
kareta 19 carriage, coach
z-|dążać 185 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
komplet|-ować 66 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
grusza 28 pear tree
w-|tyk|-ać 16 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
mleć 562 to grind, to mince (in everyday speech often mielić) =zemleć
prze-|budow|-ywać 134 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
pojemny 5 capacious, roomy
sprzeczać 35 (się) to bicker
humanistyka 20 the humanities
ziewać 36 to yawn =ziewnąć
s-|kalecz|-enie 2 cut, small wound <skaleczyć ~NOM:vn
ciskać 36 to hurl
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
młyn|-arz 32 miller <młyn ~SFX:arz
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|przyjaźniać 36 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 679 to get dry, to dry =wyschnąć
bagietka 3 baguette
chwiać 432 to shake, sway; (się) to wobble
koł|-acz 53 round cake for feast days <koło ~SFX:tool
przy-|darzać 35 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf
o-|puchnąć 264 to swell up <puchnąć =puchnąć #all around
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 271 to shake (once), to give a shake <trząść =potrząsać
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
ś-|cier|-ka 3 cloth, dishcloth <ścierać ~NOM:ek
hucz|-ny 5 grand, lively (of a party) <huk ~ADJ:ny #loud noise
s-|treszczać 36 to summarise <streścić =streścić ~ASP:ipf
kreślić 311 to draw, to sketch =nakreślić
kefir 27 kefir (a fermented milk drink)
po-|ganiać 87 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
po-|zmywać 349 to do the washing-up <zmywać =zmywać ~ASP:pf
do-|praw|-ić 298 to season (food) <prawić =doprawiać #extra|make right|(verb)
tró|-ja 337 a three at school (a C) <trzy #|(noun)
o-|patr|-ywać 134 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
wrzeciono 14 spindle
mejl 126 e-mail
u-|nie-|waż|-n|-iać 36 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
u-|gośc|-ić 79 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 787 to derive; (się) to come (from: z) <wieść =wywodzić #out
za-|kwitać 115 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
za-|kręcać 36 to turn off (a tap), to screw shut; to turn, to bend <zakręcić =zakręcić ~ASP:ipf
konfrontować 66 to confront, to compare =skonfrontować
siemię 267 seed (flax, hemp)
roz-|głaszać 48 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf
wy-|pracow|-ywać 134 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 94 to lower <niski =zniżać ~VRB:ić #down|low
rekonstruować 66 to reconstruct =zrekonstruować
bieg|-acz|-ka 3 runner (woman) <biegacz ~SFX:fem
wnuczę 104 grandchild <wnuk
przy-|mus|-ić 99 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
naklejać 130 to stick on <nakleić =nakleić
mak|-owiec 132 poppy-seed cake <mak #|thing
u-|tkać 33 to weave <tkać =tkać ~ASP:pf
podziewać 35 (się) to get to, to be (where?) <podziać =podziać
rdz|-ewieć 660 to rust <rdza =zardzewieć #rust
po-|ślubiać 112 to marry, to wed <poślubić =poślubić ~ASP:ipf
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
błyskać 123 to flash =błysnąć
roz-|mieszczać 48 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
za-|drżeć 793 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|równ|-ywać 174 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
zbawiać 87 to save, to redeem <zbawić =zbawić
przełykać 36 to swallow =przełknąć
wy-|egzekwować 78 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
za-|walać 87 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
wy-|wiercić 57 to drill (a hole) <wiercić =wiercić #out
przy-|piln|-ować 78 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
z-|gryźć 819 to bite through, to crack (a nut) <gryźć
wz-|bronić 789 to forbid (formal) <bronić =wzbraniać #(faded)
skunks 90 skunk
przy-|muszać 130 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf
komercja 1 commercialism
po-|instruować 100 to instruct <instruować =instruować ~ASP:pf
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
jagnię 104 lamb (the animal)
od-|dzwan|-iać 35 to call back <dzwonić =oddzwonić #back|ring
na-|sunąć 345 (się) to come to mind; to slide on, to pull (a cap) down <sunąć =nasuwać #onto
za-|prze-|stawać 800 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
powidła 632 plum butter, thick plum jam
kąsać 87 to bite
na-|pędzić 215 to drive; to give (someone a fright) <pędzić =napędzać #|drive
od-|wozić 588 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
prze-|świetlać 130 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 221 to go rusty <rdzewieć =rdzewieć #over
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
cykoria 1 chicory
kiszony 88 sour, pickled in brine
wy-|najd|-ować 313 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
przy-|słuch|-iwać 377 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
u-|zbrajać 48 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
przy-|szykować 100 to prepare, to get ready <szykować =szykować ~ASP:pf
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 36 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 100 to amend (a law) <nowelizować =nowelizować ~ASP:pf
garnąć 481 (się) to cling (to), to be drawn (to)
grodzić 495 to fence =ogrodzić
za-|świadczać 123 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf
przestrzec 370 to warn (against: przed) =przestrzegać
feminista 43 feminist (a man)
we-|tk|-nąć 106 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
za-|tweet|-ować 101 to tweet <tweetować =tweetować ~ASP:pf
sond|-ować 92 to probe, to sound out <sonda =wysondować ~VRB:ować
skorek 131 earwig
pn|-iak 18 tree stump <pień #|thing
po-|kruszyć 270 to crumble, to crush <kruszyć =kruszyć ~ASP:pf
prze-|dłuż|-acz 53 extension lead <przedłużać ~SFX:tool #past|long
po-|syp|-ywać 240 to sprinkle <posypać =posypać ~ASP:ipf
tatuować 150 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
u-|lepić 298 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 141 quick
miauczeć 557 to miaow =zamiauczeć
agrest 83 gooseberry
wz-|broni|-ony 88 forbidden (on signs) <wzbronić ~PART:ny
widny 5 bright, well lit
instruować 150 to instruct =poinstruować
wz-|gardzić 399 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 48 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
żur 27 sour rye soup
w-|syp|-ywać 772 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
prosię 104 piglet
pisnąć 359 to give a squeak <piszczeć =piszczeć
wy-|prasować 100 to iron <prasować =prasować ~ASP:pf
rzodkiew 287 radish, daikon
transformować 193 to transform
dokuczyć 94 to tease, to annoy; to give trouble =dokuczać
od-|żyw|-ić 45 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 97 to defrost, to thaw <mrozić =rozmrażać #un-
ceber 194 tub, wooden pail
o-|świecać 87 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
przy-|patrzyć 82 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 352 to advise against <radzić =odradzać #against
na-|boż|-ny 5 pious <bóg ~ADJ:ny #on|God
po-|sol|-ić 300 to salt <solić =solić ~ASP:pf
firan|-a 6 net curtain (large) <firanka
wy-|syp|-ywać 218 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 35 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|kombinować 101 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
urażać 35 to offend, to hurt <urazić =urazić
przy-|patr|-ywać 239 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 623 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
lud|-ny 5 populous, crowded <lud ~ADJ:ny
za-|telefon|-ować 101 to telephone, to call <telefonować =telefonować #done
za-|po-|czątkow|-ywać 239 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
za-|mach|-nąć 153 (się) to swing (at) <machnąć #behind
kas|-ownik 18 ticket validator <kasować ~SFX:nik
na-|chylać 87 to bend over; (się) to lean over <nachylić =nachylić ~ASP:ipf
prze-|ciec 273 to leak, to seep through <ciec =przeciekać #through
nastrajać 35 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 645 to have a bite, to snack <kąsać #a little
ś-|ciekać 123 to drip, to run down <ściec =ściec ~ASP:ipf
za-|gospodarow|-ywać 794 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
za-|manifest|-ować 78 to demonstrate, to show <manifestować =manifestować ~ASP:pf
ob-|wiesić 350 to hang (something) all round, to deck <wieszać =obwieszać
przy-|rastać 35 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
od-|cedzić 352 to strain, to drain (pasta) <cedzić =odcedzać #away
roz-|głos|-ić 668 to spread (news), to make public <głosić =rozgłaszać #to many
za-|kpić 275 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 123 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 36 to infect, to contaminate <zakazić =zakazić
po-|siać 355 to sow, to spread <siać =siać ~ASP:pf
po-|bujać 121 to rock for a while <bujać =bujać ~ASP:pf
czepić 237 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 24 tempura
separować 175 to separate =odseparować
synoptyk 17 weather forecaster
ze-|mleć 811 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
po-|sil|-ić 368 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłon|-ić 364 (się) to bow; to greet <ukłon =kłaniać #|(verb)
za-|meldowa|-nie 346 registration of residence <zameldować ~NOM:vn
suwać 35 to slide, to shuffle
sznur|-ować 150 to lace up <sznur =zasznurować ~VRB:ować
roz-|mrażać 87 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf
buchnąć 153 to burst out, to billow (of flames, smoke) <buchać =buchać
nowelizować 577 to amend (a law) =znowelizować
rehabilitować 661 to rehabilitate =zrehabilitować
za-|grzmieć 400 to thunder (once), to boom <grzmieć =grzmieć #suddenly
za-|ciekawiać 35 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf
do-|kańczać 112 to finish, to complete <dokończyć =dokończyć ~ASP:ipf
samoobsługa 47 self-service <obsługa
za-|my|-dl|-ić 344 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
za-|szczekać 121 to bark, give a bark <szczekać =szczekać ~ASP:pf
dozwalać 35 to allow, to permit <dozwolić =dozwolić
strzykać 35 to squirt; to twinge
ze-|złościć 815 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
plunąć 345 to spit <pluć =pluć
do-|prawiać 130 to season (food) <doprawić =doprawić ~ASP:ipf
za-|budow|-ywać 134 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
po-|pieścić 624 to caress <pieścić =pieścić ~ASP:pf
wryty 61 (jak wryty) rooted to the spot
za-|pleść 401 to braid, to weave <pleść =pleść ~ASP:pf
po-|silać 35 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf
za-|skarżać 87 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf
na-|wyk|-nąć 216 to get used to =nawykać #into the habit|used to|(verb)
kociątko 52 little kitten <kot
od-|cedzać 87 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 100 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 239 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 240 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 378 to count, to reckon (old word)
imigrować 204 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sond|-ować 101 to probe, to sound out <sondować =sondować ~ASP:pf
wy-|klin|-ać 35 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
zmierzchać 35 (się) to get dark, at dusk
od-|działać 121 to affect, to have an effect (on: na) <działać =oddziaływać
prze-|gapiać 35 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 82 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 35 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 652 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
dżonka 3 junk (a Chinese boat)
o-|gradzać 87 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
zaćmiewać 35 to eclipse, outshine <zaćmić =zaćmić
o-|dzi|-ewać 35 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
za-|gotow|-ywać 227 to bring to the boil <zagotować =zagotować ~ASP:ipf
cedzić 233 to strain; to drawl
na-|my|-dl|-ić 344 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|wykać 35 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wieszać 35 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 233 to lead round, to outline <wodzić #around
o-|sol|-ony 88 salted <sól #||(adjective)
postrzec 370 to perceive =postrzegać
prywat|-yzować 642 to privatise <prywatny =sprywatyzować ~VRB:ować
przeważny 0 predominant
przeziębiać 35 (się) to catch a cold <przeziębić =przeziębić
rzezać 35 to cut, to carve (old word)
ś-|ciec 273 to drip, to run down <ciec =ściekać
za-|czerp|-ywać 227 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 798 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|świecać 35 to switch on (a light) <zaświecić =zaświecić ~ASP:ipf
`,
families: `
trzeci 46
czwarty 61
piąty 61
szósty 71
siódmy 0
ósmy 830
dziewiąty 61
dziesiąty 61
jedenasty 71
dwunasty 71
piętnasty 71
dwudziesty 71
pięćdziesiąty 61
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
psycholog 831
biolog 832
kardiolog 288
geografia 1
fotograf 42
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
luty 833
kwiecień 834
czerwiec 132
lipiec 132
sierpień 220
wrzesień 340
październik 18
listopad 341
grudzień 835
wigilia 1
opłatek 22
kolęda 29
pasterka 3
choinka 3
sylwester 836
żyletka 3
adidasy 89
ksero 837
król 80
krawat 268
indyk 68
finka 3
japonki 160
węgierka 3
kajzerka 3
sylwetka 3
mecenas 60
judasz 317
pomidor 70
kalafior 70
szlafrok 18
wihajster 194
rynek 21
ratusz 53
burmistrz 80
kantor 27
dywan 4
parasol 126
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
pasta 210
data 19
transparent 9
magazyn 4
recepta 19
angina 6
baton 838
kran 4
hazard 26
konfident 37
kamera 24
smoking 13
fart 394
but 144
post 83
wyjście 23
wejście 23
przejście 23
podejście 23
wschód 62
zachód 62
przychód 62
dochód 62
schody 89
obchody 89
chodnik 18
przechodzień 839
pochodzenie 2
wyjazd 102
przyjazd 102
odjazd 102
dojazd 102
przejazd 102
zjazd 102
wjazd 102
objazd 102
najazd 102
pojazd 102
jazda 315
zajazd 102
podjazd 102
wniosek 21
donos 4
przenośnia 30
przenośny 0
nosze 840
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 403
pisarz 32
pisemny 0
rękopis 4
czasopismo 403
popis 4
zadanie 2
zdanie 2
wydanie 2
podanie 2
dodatek 21
wydatek 21
sprzedaż 74
dane 841
sprzedawca 44
nadawca 44
podatek 21
wydawca 44
przydatny 5
układ 26
wykład 26
przekład 26
zakład 26
skład 26
rozkład 26
wkład 26
przykład 26
wykładowca 44
zakładka 3
okładka 3
odpowiedź 187
opowiadanie 2
rozmowa 76
zamówienie 2
wymowa 76
umowa 76
wypowiedź 187
zapowiedź 187
mowa 76
zmowa 76
wymówka 3
wybory 89
zbiór 73
odbiór 73
ubranie 2
przebranie 2
odbiorca 44
zebranie 2
powstanie 2
postój 404
stan 4
stanowisko 59
rozstanie 2
odkrycie 23
pokrywka 3
kryjówka 3
napój 85
picie 23
pijany 0
pijak 17
napiwek 21
przeżycie 23
żywy 39
żywność 8
użytkownik 17
odbicie 23
rozbitek 67
zabójca 44
boisko 59
przebój 85
podbój 85
nabój 404
wybój 85
dowód 62
przewód 62
przewodnik 17
bezprzewodowy 0
rozwód 62
zawód 62
powód 62
wprowadzenie 2
przeprowadzka 3
zawody 89
zawodnik 17
wojewoda 405
województwo 14
myśl 842
pomysł 149
wymysł 149
przemysł 149
domysł 149
namysł 149
zmysł 149
umysł 149
bezmyślny 0
przesyłka 3
wysyłka 3
poseł 843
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
ściąga 47
czytanie 2
czytelnik 17
czytelnia 30
czytelny 5
nieczytelny 0
robota 291
robotnik 17
zarobki 387
wyrób 167
przeróbka 3
podróbka 3
wygląd 26
przegląd 26
przeglądarka 3
pogląd 26
światopogląd 26
wgląd 26
zakupy 89
wykup 4
kupiec 114
przekupny 0
okup 4
uczeń 844
nauka 20
naukowiec 114
uczelnia 30
nauczka 3
mydło 118
zmywarka 3
myjnia 30
umywalka 3
mycie 23
przesiadka 3
osiedle 263
posiedzenie 2
siedzenie 2
siedziba 6
posada 29
zasada 29
przesada 29
obsada 29
osada 29
osad 26
sad 26
postawa 6
wystawa 6
przedstawienie 2
przedstawiciel 129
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
zbieg 161
zabieg 13
obieg 13
ubiegły 55
biegacz 32
biegły 133
biegun 51
biegunka 3
rzut 9
rzutnik 18
wyrzut 9
odrzutowiec 132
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
napad 26
odpady 89
opady 89
spadochron 4
powrót 189
zwrot 9
zwrotka 3
zwrotnik 18
odwrót 189
odwrotny 0
przewrót 189
wywrotka 3
zawrót 189
obrót 189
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
wynajem 845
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
włamywacz 32
odcinek 22
wycinek 22
przecinek 22
cięcie 23
związek 21
rozwiązanie 2
obowiązek 21
obowiązkowy 0
więzień 846
więzienie 2
więź 187
wiązanka 3
połączenie 2
włącznik 18
załącznik 18
łącznik 18
łącze 96
podział 34
oddział 34
wydział 34
rozdział 34
przedział 34
przydział 34
udział 34
dział 34
działka 3
dzielnica 28
zmiana 6
zmienny 5
zamiana 6
zamiennik 18
wymiana 6
odmiana 6
przemiana 6
waga 47
uwaga 47
odwaga 47
odważny 5
przewaga 47
powaga 47
poważny 5
równowaga 47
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
prawy 39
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
odprawa 847
uprawa 6
oprawa 6
przeprawa 6
rozprawa 6
wprawa 6
ród 62
odrodzenie 2
rodzice 848
rodzina 6
rodzinny 0
rodzeństwo 14
rodzaj 54
naród 62
narodowy 0
przyroda 91
uroda 29
poród 62
rodak 17
gra 320
gracz 32
nagranie 2
wygrana 188
rozgrywka 3
dogrywka 3
początek 21
początkowy 0
początkujący 25
domek 21
domowy 0
domownik 17
bezdomny 0
domator 31
rączka 3
ręczny 0
ręcznik 18
rękaw 51
rękawiczka 3
nóżka 3
nożny 0
nogawka 3
głowa 76
główka 3
główny 5
łamigłówka 3
kawiarnia 30
kawka 3
kawowy 0
kawiarka 3
księga 376
książeczka 3
księgarnia 30
księgowy 0
księgowość 8
lód 62
lody 89
lodowisko 59
lodowaty 61
lodowiec 132
lodziarnia 30
wódka 3
wodny 0
wodnisty 71
podwodny 0
wodospad 26
piekarz 32
piekarnia 30
piekarnik 18
pieczywo 14
pieczony 88
lek 13
lekarstwo 14
młodość 8
młodzież 74
młodziutki 12
starość 8
starzec 849
staruszek 67
czysty 86
czystość 8
nieczysty 71
biel 197
białawy 0
białko 52
ziemia 850
ziemniak 162
ziemski 12
podziemny 0
cudzoziemiec 114
słońce 64
słoneczko 52
słoneczny 5
słonecznik 18
pracownik 17
pracownia 30
pracowity 148
pracodawca 44
bezrobotny 0
gotowanie 2
gotowany 0
gotówka 3
Polka 3
polszczyzna 110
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
chłopisko 851
domisko 59
psina 6
pralka 3
drukarka 3
ładowarka 3
koparka 3
suszarka 3
wyszukiwarka 3
odkurzacz 53
otwieracz 53
zapalniczka 3
budzik 18
czajnik 18
kucharz 32
malarz 32
bramkarz 32
ogrodnik 17
kierownik 17
urzędnik 17
rolnik 17
rolnictwo 14
słuchacz 32
tłumacz 32
właściciel 129
kierowniczka 3
sprzedawczyni 195
koleżanka 3
przyjaciółka 3
królowa 188
Amerykanin 343
Amerykanka 3
Warszawiak 17
Krakowianin 170
Niemiec 114
mieszkaniec 208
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
kotek 131
piesek 131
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
Janek 67
Gosia 172
Kuba 6
Ola 305
Basia 172
Zosia 172
Wojtek 67
Ania 172
mamusia 852
tatuś 853
pomidorowa 277
ogórkowa 277
grzybowa 277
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
brodaty 61
skrzydlaty 61
piaszczysty 71
mglisty 86
górzysty 86
gadatliwy 39
cierpliwy 39
płaczliwy 39
troskliwy 39
wątpliwy 39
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
najlepszy 113
malutki 12
cichutki 12
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 25
latający 25
pracujący 25
interesujący 25
męczący 25
niepalący 25
wierzący 25
tonący 25
płaczący 25
zamknięty 61
otwarty 61
smażony 88
zepsuty 61
listonosz 32
śrubokręt 268
korkociąg 13
gwiazdozbiór 73
językoznawca 44
krwiodawca 44
Wielkanoc 74
wszechświat 854
popołudnie 64
przedpołudnie 64
przedwojenny 0
powojenny 0
przedszkole 263
przedpokój 366
przedmieście 23
podziemie 64
podręcznik 18
zagranica 28
zagraniczny 0
Pomorze 96
współpraca 28
współlokator 31
pradziadek 67
prawnuk 161
arcydzieło 304
nadwaga 47
nadgodziny 81
przeciwbólowy 0
mianownik 18
dopełniacz 53
celownik 18
biernik 18
narzędnik 18
miejscownik 18
wołacz 53
rzeczownik 18
czasownik 18
przymiotnik 18
przysłówek 22
zaimek 22
podmiot 9
przedmiot 9
taki 12
niektóry 213
nijaki 12
wszelki 12
wszechstronny 5
wszechmogący 25
powszechny 5
powszedni 229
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
łasuch 855
maluch 245
kłamczuch 80
pieszczoch 80
grubas 60
brudas 60
mądrala 1
gaduła 119
cwaniak 17
dzieciak 856
biedak 17
nudziarz 32
szczęściarz 32
pechowiec 114
prośba 857
groźba 858
służba 6
liczba 6
wróżba 6
rzeźba 6
modlitwa 6
bitwa 859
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
dziczyzna 110
angielszczyzna 110
ojczyzna 110
drożyzna 110
starzyzna 110
bielizna 110
równina 6
nizina 6
kocię 104
kociak 68
szczeniak 68
kurczę 104
kurczak 68
kaczątko 52
lwiątko 52
słoniątko 52
niedźwiadek 131
pisklę 104
zwierzę 104
niemowlę 104
psi 46
koci 46
ptasi 46
wilczy 25
lwi 46
krowi 46
kozi 46
kurzy 25
rybi 46
lisi 46
koński 12
żółwi 46
boży 25
żartować 280
nocować 38
planować 11
kopiować 11
telefonować 38
parkować 38
głodować 193
skanować 11
lajkować 378
królować 193
panować 38
całować 11
żałować 92
darować 66
realizować 11
krzyknąć 153
kichnąć 95
mrugnąć 95
machnąć 95
kliknąć 95
kopnąć 106
stuknąć 106
ziewnąć 95
dmuchnąć 95
szepnąć 153
dotknąć 106
trzasnąć 271
zerknąć 95
błysnąć 359
bywać 36
miewać 35
jadać 130
sypiać 36
pijać 860
czytywać 227
widywać 134
chadzać 35
siadywać 227
wieszać 7
powiesić 99
sadzać 861
poić 862
topić 139
gasić 201
mrozić 863
uśpić 41
gubić 139
dorosły 389
zmarły 55
przyszły 55
zeszły 55
były 55
dojrzały 142
zgniły 55
zardzewiały 55
ocalały 55
trwały 142
upadły 55
doskonały 142
dwuletni 46
pięcioletni 46
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 144
dwukropek 22
półwysep 864
południe 64
północ 74
stulecie 64
tysiąclecie 64
stokrotka 3
stonoga 179
golibroda 405
dusigrosz 32
wiercipięta 19
włóczykij 84
obieżyświat 224
pędziwiatr 116
pasikonik 68
zawalidroga 179
czyścibut 37
mąciwoda 91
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
czołgać czuwać dbać delektować dobiec dobiegać dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolegać domagać domyślić dopomóc dopłynąć
dopływać dorastać dorównywać dotyczyć dowiadywać dowiedzieć dozwalać drzemać drżeć działać dziękować dzwonić dążyć eksplodować emigrować funkcjonować
gapić gasnąć ginąć gnić gospodarować graniczyć gratulować grozić grzmieć igrać imigrować imponować ingerować interweniować istnieć iść jawić jechać
jeździć kaszleć kazać kibicować kichać konkurować korespondować korzystać kpić kroczyć krzyczeć krążyć kwitnąć kłaniać latać lecieć leżeć lądować
maleć marznąć mawiać mdleć miauczeć mieszkać migrować milczeć modlić mrugać musieć myśleć myślić móc młodnieć naczekać nadbiec nadbiegać nadchodzić
nadejść nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najść należeć namyślać namyślić napłynąć napływać narzekać nastawać nastać
nastąpić następować natrafiać natrafić nawykać nawyknąć niknąć obawiać obejść ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać
oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć odpłynąć odpływać
odzywać odżywać odżyć opiekować osiadać osiąść oszaleć ożywać ożyć pachnieć padać patrzeć patrzyć paść piszczeć piąć plunąć pluć pobiec pobiegać pobyć
pochodzić poczekać podbiec podbiegać podchodzić podejść podjechać podjeżdżać podlegać podobać podpadać podpłynąć podpływać podróżować podskakiwać
podskoczyć podziękować podążać podążyć pogadać pogratulować pograć pojawiać pojawić pojechać polecieć polegać polować pomachać pomagać pomodlić pomóc
popadać popatrzeć popatrzyć popisywać popracować popłakać popłynąć porozmawiać porozumiewać porozumieć posiedzieć poskutkować postarać postąpić
postępować posługiwać posłużyć potknąć potrwać powiać powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać
pozwalać pozwolić pracować promieniować przechodzić przeciekać przeciwdziałać przeczyć przejść przemawiać przemówić przepadać przepaść przesiadać
przesiąść przestać przeszkadzać przeszkodzić przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przydarzać przydarzyć przyglądać
przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przynależeć przypadać przypatrywać przypatrzyć przypaść przypłynąć przypływać przyrastać
przystanąć przystawać przystać przystąpić przystępować przysłuchiwać przysługiwać przysłużyć przytrafiać przytrafić przytyć przywyknąć puchnąć pukać
pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć rozejść rozglądać
rozkazać rozkazywać rozmawiać rozpadać rozpływać rozstawać rozstać rozumować rywalizować ryzykować schnąć schodzić schudnąć siadać siedzieć siwieć
siąść sięgać sięgnąć skakać skoczyć skorzystać skutkować skłamać spacerować spadać spać spaść spoczywać spocząć spodobać spoglądać spojrzeć sprostać
sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać stanąć starać starczać starczyć startować starzeć stawać stać strzykać
stygnąć stąpać stąpić swędzieć szaleć szczekać szczękać szkodzić szumieć służyć słynąć tkwić tonąć towarzyszyć troszczyć trudnić trwać tweetować
twierdzić tyć tęsknić uchodzić uciec uciekać uczestniczyć ufać ujść ukłonić ulec ulegać ulżyć umierać umieć umrzeć upadać upaść uporać upłynąć upływać
usiąść usiłować ustawać ustać utonąć uwierzyć uśmiechać walczyć wbiec wbiegać wchodzić wejść wiać widnieć wierzyć wisieć wjechać wjeżdżać wkraczać
wkroczyć wkupić wkupywać wojować woleć wpadać wpłynąć wpływać wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować wstawać wstać
wstąpić wstępować wybiec wybiegać wybuchać wybuchnąć wychodzić wyciec wyciekać wydarzać wyemigrować wyjechać wyjść wylądować wymiotować wynikać
wyniknąć wypadać wypaść wypłynąć wypływać wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować
wysypiać wzbierać wzejść wzrastać wzrosnąć wątpić wędrować zaapelować zabiegać zaboleć zabraknąć zabrzmieć zachodzić zachorować zaczekać zadrżeć
zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć zagłosować zaimponować zaistnieć zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć
zamiauczeć zaopiekować zapadać zapanować zapobiec zapobiegać zaprzyjaźniać zapukać zardzewieć zareagować zaryzykować zasiadać zasiąść zasnąć zasypiać
zaszczekać zaszkodzić zasługiwać zatelefonować zatroszczyć zatweetować zaufać zawahać zaśmiać zażartować zbiec zbiegać zdołać zdrzemnąć zdążać zdążyć
zejść zemdleć zemrzeć zerkać zezwalać zezwolić zgadzać zgasnąć zginąć zgnić ziewać zjawiać zmaleć zmartwychwstać zmierzchać znikać zniknąć zostawać
zostać zsiadać zżywać łysieć ściec ściekać śmiać śmierdzieć świecić żalić życzyć żyć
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
ni nor, neither (in set phrases) <nie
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
super super, great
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

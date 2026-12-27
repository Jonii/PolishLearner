/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 13279 more common words, and tables for
   the 1110 family words that had none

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
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nf|a|a i i ę ą i o|e i om e ami ach e
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
a|y i iejszy
a|ki cy
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
a|y y
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|a|a y y ę ą y o|e 0 om e ami ach e
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
a|ony eni
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nm1|0|0 a owi a em u u|e y om y ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nf|a|a i i ę ą i o|
a|y i szy
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
a|ły li
nm2|0|0 a owi a iem u u|i ów om i ami ach i
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm3|0|0 a owi 0 em u u|e y om e ami ach e
a|i i
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nn|um|um um um um um um um|a ów om a ami ach a
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|0|0 u owi 0 em u u|e i om e ami ach e
a|ty ci
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nn|e|e a u e em u e|a 0 om a ami ach a
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
npt|y||y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
nf|a|a i i ę ą i o|e 0/i om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nm1|0|0 a owi a em u u|e i om i ami ach e
a|sty ści
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nf|0|0 y y 0 ą y y|e y om e ami ach e
npt|y||y 0 om y ami ach y
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nn|e|e a u e em u e|a y om a ami ach a
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
a|sty ści stszy
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
nm3|0|0 u owi 0 em ie ie|
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nf|a|a y ie ę ą ie o|
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
npt|ki||ki ek kom ki kami kach ki
a|ty ci tszy
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
a|y zy
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
a|ły li lszy
a|zy i
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
a|ły li lejszy
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
a|sny śni
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nf|a|a y y ę ą y o|e y om e ami ach e
npt|e||e i om e ami ach e
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
a|sny śni śniejszy
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|ony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
a|ki cy szy
nn|0|0 0 0 0 0 0 0|
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
npt|e||e 0 om e ami ach e
nm3|0|0 a owi 0 iem u u|
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nm3|t|t tu towi t tem cie cie|
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
npt|a||a ów om a ami ach a
nm3|0|0 u owi 0 iem u u|
nm3|0|0 u owi 0 em u u|
nm3|0|0 a owi 0 em ie ie|
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
a|gi dzy
nn|o|o a u o em zie o|a 0 om a ami ach a
npt|e||e ów om e ami ach e
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
nf|ka|ka ki ce kę ką ce ko|
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
nf|sia|sia si si się sią si siu|sie ś siom sie siami siach sie
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
nm2|0|0 a owi a em u u|e ów om e ami ach e
nn|o|o a u o em ze o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
nf|0|0 i i 0 ą i i|e i om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
nm2|0|0 a owi a em u u|y ów om y ami ach y
nm1|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ków kami kach ki/kowie
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
nn|o|o a u o em u o|a 0 om a ami ach a
nm2|0|0 a owi a em u u|e i om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
npt|a||a 0 om a ami ach a
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
nn|no|no na nu no nem nie no|na ien nom na nami nach na
nm3|0|0 u/a owi 0/a em ie ie|y ów om y ami ach y
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
q|o|o ga gu o giem gu o
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
q|e|e ga gu e giem gu e
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
nn|e|e a u e em u e|
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
nm3|0|0 ia iowi 0 iem iu iu|
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
a|i i iejszy
nn|o|o a u o iem u o|
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ki/ków kami kach ki/cy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
a|y zy zejszy
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący
a|y zi szy
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
nm3|0|0 u owi 0 em ze ze|
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|edzenie|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nf|nia|nia ni ni nię nią ni nio|nie ni/ń niom nie niami niach nie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|chy si chszy
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nm3|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm3|ek|ek ka kowi ek/ka kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|0|0 a owi 0 em u u|
nf|ga|ga gi dze gę gą dze go|
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nm1|0|0 a owi a em u u|e ów/y om ów/y ami ach e
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
nm1|g|g ga gowi ga giem gu gu|gowie/dzy gów gom gów gami gach gowie/dzy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
a|sły śli ślejszy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
npt|i||i ów om i ami ach i
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły
vpf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
nm3|0|0 u/a owi 0 iem u u|i ów om i ami ach i
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|iący|iąc
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm3|0|0 u owi 0 em zie zie|
nf|ś|ś si si ś sią si si|
nm3|0|0 a/u owi 0 em zie zie|y ów om y ami ach y
nm3|iec|iec ca cowi iec/ca cem cu cu|ce ców com ce cami cach ce
nf|a|a 0 0 ę ą 0 o|
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nm2|0|0 a owi a/0 em ze ze|y ów om y ami ach y
nm1|0|0 a owi a em ie ie|y/i ów om ów ami ach y/i
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ków kami kach ki/cy
nm3|0|0 u/a owi 0 em u u|e i om e ami ach e
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
nm1|j|j ja jowi ja jem ju ju|je jów/i jom jów/i jami jach je
nn|e|e ego emu e ym ym e|e ych ym e ymi ych e
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nn|no|no na nu no nem nie no|na en nom na nami nach na
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
nm2|ec|ec ca cowi ca cem cu cu|ce ców com ce cami cach ce
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|-|-|ono
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
a|ony eni eńszy
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
npt|e||e y om e ami ach e
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
nf|a|a i i ę ą i u|e 0 om e ami ach e
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
nf|a|a y zie ę ą zie o|
nf|ś|ś si si ś sią si si|si si siom si siami siach si
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm1|iec|iec ca cowi ca cem cu cze|cy ców com ców cami cach cy
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący
nm3|0|0 a owi 0/a em ze ze|y ów om y ami ach y
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|ojący
nm2|ąb|ąb ębia ębiowi ębia ębiem ębiu ębiu|ębie ębi ębiom ębie ębiami ębiach ębie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze/ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nm2|er|er ra rowi ra rem rze rze|ry rów rom ry rami rach ry
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nn|o|o a u o em ie o|
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
npt|0||0 0 om 0 ami ach 0
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
nf|nia|nia ni ni nię nią ni niu|nie ń niom nie niami niach nie
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|eprzeć|eprę eprzesz eprze eprzemy eprzecie eprą|eprzyj eprzyjmy eprzyjcie|parł parła parło parli parły|parcie|party
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|ć|m sz 0 my cie dzą|j jmy jcie|ł ła ło li ły|nie|ny
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|wany|-|jąc
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|-|kany
nm1|ony|ony onego onemu onego onym onym ony|eni onych onym onych onymi onych eni
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
nm3|ń|ń nia niowi ń niem niu niu|
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|jąc
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
nm1|y|y ego emu ego ym ym y|y ych ym ych ymi ych y
vpf|yć|ę ysz y ymy ycie ą|yj yjmy yjcie|ył yła yło yli yły|enie
a|zny źni źniejszy
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie|darty
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|-|arty
nm2|ś|ś sia siowi sia siem siu siu|sie si/siów siom sie siami siach sie
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|-|rany
a|gi dzy ższy
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc|-|no
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony
vpf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|-|-|owano
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|-|ując
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nn|e|e a u e em u e|a i om a ami ach a
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nm1|g|g ga gowi g/ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nm1|oł|oł oła ołowi oła ołem ele ele|ołowie/oły ołów ołom ołów/oły ołami ołach ołowie/oły
nm3|0|0 a/u owi 0 em u u|e y om e ami ach e
nf|ńka|ńka ńki ńce ńkę ńką ńce ńko|ńki niek ńkom ńki ńkami ńkach ńki
nm1|0|0 a owi a em ie ie|owie/i ów om ów ami ach owie/i
nf|ń|ń ni ni ń nią ni ni|ni/nie ni niom ni/nie niami niach ni/nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc|-|iono
vipf|tać|czę czesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm3|en|en na nowi en nem nie nie|ny nów nom ny nami nach ny
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|
nm3|0|0 a owi 0 em u u|e ów/y om e ami ach e
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
a|y zi =bledszy
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
nm1|zen|zen zna znowi zna znem źnie źnie|zny/źni znów znom znów znami znach zny/źni
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm2|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ki/ków kami kach ki/kowie
nm2|óbr|óbr obra obrowi obra obrem obrze obrze|obry obrów obrom obry obrami obrach obry
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|ąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm1|y|y ego emu ego ym ym y|y/owie ych ym ych ymi ych y/owie
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
nm3|ier|ier ra rowi ier rem rze rze|ry rów rom ry rami rach ry
nf|źka|źka źki źce źkę źką źce źko|źki ziek źkom źki źkami źkach źki
nf|0|0 y y 0 ą y y|
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|-|nąc
nm1|0|0 a u a em ie ie|i/y ów om ów ami ach i/y
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
nm1|a|a i i ę ą i o|e i om i ami ach e
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
nm2|0|0 a/u owi a/0 em zie zie|y ów om y ami ach y
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|-|jący
nf|a|a y ze ę ą ze o|
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący
nn|oło|oło oła ołu oło ołem ele/ole oło|oła ół ołom oła ołami ołach oła
nm3|0|0 a/u owi 0 em ie ie|y ów om y ami ach y
nm3|ciec|ciec ćca ćcowi ciec ćcem ćcu ćcu|ćce ćców ćcom ćce ćcami ćcach ćce
a|ki cy =dalszy
nm3|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vipf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
nm1|eł|eł ła łu ła łem le le|ły/li łów łom ły/łów łami łach ły/li
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując|-|ywano
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła/nęła ło/nęło nęli ły/nęły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując|-|iwano
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
nm3|ób|ób obiu obiowi ób obiem obiu obiu|obie obi obiom obie obiami obiach obie
npt|wa||wa ew wom wa wami wach wa
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|-|iący|iąc
vipf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|ący|ąc
nm1|eń|eń nia niowi nia niem niu niu|nie ni/niów niom ni/niów niami niach nie
q|a|a;t/ie;f/óch;v/aj;v/u;v óch/u u/óm/om a;t/ie;f/óch;v/u;v oma/u/iema;f óch/u a;t/ie;f/óch;v/aj;v/u;v
q|adzieścia|adzieścia;x/udziestu;v udziestu udziestu adzieścia;x/udziestu;v udziestu/udziestoma udziestu adzieścia;x/udziestu;v
q|ieście|ieście;x/ustu;v ustu ustu ieście;x/ustu;v ustu ustu ieście;x/ustu;v
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any|ejący
nm1|0|0 a owi a em zie u|y/owie ów om ów ami ach y/owie
a|ki cy kszy
nm3|ób|ób oba/obu obowi ób obem obie obie|oby obów obom oby obami obach oby
npt|y||y ów/0 om y ami ach y
nm1|g|g ga gowi g giem gu gu|dzy gów gom gów gami gach dzy
a|ki cy =elegantszy
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
nf|ka|ka ki ce kę ką ce ko|ki k/ek kom ki kami kach ki
nf|ąź|ąź ęzi ęzi ąź ęzią ęzi ęzi|ęzie ęzi ęziom ęzie ęziami ęziach ęzie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie|-|snący
nf|ęba|ęba ęby ębie ębę ębą ębie ębo|ęby ęb/ąb ębom ęby ębami ębach ęby
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
nm1|t|t ta towi ta tem cie cie|ci/ty tów tom tów tami tach ci/ty
vipf|kać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|kał kała kało kali kały|kanie|kany|-|zcząc
nf|ąb|ąb ębi ębi ąb ębią ębi ębi|ębie ębi ębiom ębie ębiami ębiach ębie
a|ki cy =głębszy
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|-|-|-|otł
nn|zno|zno zna znu zno znem źnie zno|
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc|-|iono
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|-|iąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc|-|żono
vipf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony|zący|ząc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
vipf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały|zdanie|-|żdżący|żdżąc
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|t|t tu/ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi a/0 em u u|e ów om e ami ach e
nm3|0|0 0 0 0 0 0 0|
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
q|eż|eż;x/uż;v uż uż eż;x/uż;v uż uż eż;x/uż;v
nm1|a|a y zie ę ą zie o|zi ów om ów ami ach zi
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm2|ec|ec ca cowi ca/ec cem cu cu|ce ców com ce cami cach ce
nm3|0|0 iu iowi 0 iem iu iu|ie i iom ie iami iach ie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm1|ziec|ziec źca źcowi źca źcem źcu źcu|źcy źców źcom źców źcami źcach źcy
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nf|ma|ma my mie mę mą mie mo|my m/em mom my mami mach my
nm2|zeł|zeł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|ać|ę esz e emy ecie ą|0 ajmy ajcie|ał ała ało ali ały|-|-|-|ąc
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
nm1|ja|ja i i ję ją i jo|je jów jom jów jami jach je
nm3|ieł|ieł ła łowi ieł łem le le|ły łów łom ły łami łach ły
q|a|a;x/u;v u u a;x/u;v u/oma u a;x/u;v
q|adziesiąt|adziesiąt;x/udziesięciu;v udziesięciu udziesięciu adziesiąt;x/udziesięciu;v udziesięciu/udziesięcioma udziesięciu adziesiąt;x/udziesięciu;v
q|aset|aset;x/uset;v uset uset aset;x/uset;v uset uset aset;x/uset;v
vipf|kać|zczę zczesz zcze zczemy kacie zczą|zcz kajmy zczcie|kał kała kało kali kały|kanie|-|-|zcząc
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
nm3|0|0 a/u owi 0/a em ie ie|y ów om y ami ach y
vipf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
a|y i =kochańszy
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|-|ojący
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|tać|czę tasz cze/ta tamy tacie tają|cz tajmy czcie|tał tała tało tali tały|tanie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący|ząc
nm3|0|0 a/u owi 0 em u u|e i om e ami ach e
nm2|zioł|zioł zła złowi zła złem źle źle|zły złów złom zły złami złach zły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc|-|ono
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie
nm2|0|0 a owi a em u u|e i om e/i ami ach e
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|-|-|sząc
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc|-|ano
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm3|eł|eł ła łowi eł łem le le|ły łów łom ły łami łach ły
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący|ejąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|ony|-|ąc
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nf|a|a i i ę ą i o|e 0 om e ami ach e
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm3|0|0 a owi 0 em ie ie|e ów om e ami ach e
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm3|en|en nu nowi en nem nie nie|ny nów nom ny nami nach ny
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący
nm2|ew|ew wa wu wa wem wie wie|wy wów wom wy wami wach wy
vipf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
nn|um|um um um um um um um|um/a um/ów um um/a um um um/a
nf|oża|oża oży oży ożę ożą oży ożo|oże óż ożom oże ożami ożach oże
nm2|0|0 a owi a iem u u|i ów om i/ów ami ach i
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|-|cząc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nm1|0|0 a owi a em u u|e y/ów om y/ów ami ach e
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nf|ta|ta ty cie tę tą cie to|
nf|ja|ja i i ję ją i jo|
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
nm1|ł|ł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nm1|zec|zec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
vipf|tać|czę cesz cze cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony|ożący|ożąc
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
nm2|ól|ól ola olowi ola olem olu olu|ole oli olom ole olami olach ole
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
nm2|ł|ł ła łowi ła łem le le|ły łów łom ły łami łach ły
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie
nf|0|0 y y 0 ą y y|y y om y ami ach y
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
nm3|0|0 u/a owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
a|ży zi
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
nm1|el|el ela elowi ela elem elu elu|ele ół ołom ół ółmi ołach ele
nm1|ób|ób oba obowi oba obem obie obie|oby/obi obów obom obów obami obach oby/obi
nf|asta|asta asty eście astę astą eście asto|asty ast astom asty astami astach asty
a|zły źli
nm3|iel|iel lu lowi iel lem lu lu|le li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli ły|-|-|nący
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|żarł żarła żarło żarli żarły
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|-|ziony
nm1|0|0 a owi a iem u u|i/owie ów om ów ami ach i/owie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący
nn|e|e a u e em u e|a 0/y om a ami ach a
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|-|-|sząc|-|szono
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|-|-|szczono
q|a|a;t/ie;f/u;v/aj;v/óch;v u/óch u/óm/om a;t/ie;f/u;v/óch;v u/oma/iema;f u/óch a;t/ie;f/u;v/aj;v/óch;v
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vpf|ieć|- - e - - -|- - -|- - iało - -
vipf|ć|- - 0 - - -|- - -|- - ło - -
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vpf|c|knę czesz cze czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|jący
vpf|ec|ekę eczesz ecze eczemy eczecie eką|ecz eczmy eczcie|ókł ekła ekło ekli ekły|-|-|-|-|okł
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vipf|ywać|uję ywasz uje ujemy ywacie ują|ywaj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dzenie|dziony
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
a|y i =opłakańszy
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
nm1|0|0 a owi a iem u u|i/owie ów om ów/i ami ach i/owie
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
nm2|zeł|zeł ła łowi/łu ła łem le le|ły łów łom ły łami łach ły
q|siem|siem;x/śmiu;v śmiu śmiu siem;x/śmiu;v śmiu/śmioma śmiu siem;x/śmiu;v
q|siemset|siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v
nm2|sioł|sioł sła słu sła słem śle śle|sły słów słom sły/słów słami słach sły
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|-|żony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nf|śka|śka śki śce śkę śką śce śko|śki siek śkom śki śkami śkach śki
nf|ca|ca cy cy cę cą cy co|ce iec com ce cami cach ce
nm3|ies|ies sa sowi ies sem sie sie|sy sów som sy sami sach sy
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
q|ę|ę;x/u;v u u ę;x/u;v u/oma u ę;x/u;v
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|-|niący
nm3|niek|niek ńka ńkowi niek ńkiem ńku ńku|ńki ńków ńkom ńki ńkami ńkach ńki
nm2|óg|óg oga ogowi oga/óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|-|szcząc
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
nf|zda|zda zdy ździe zdę zdą ździe zdo|zdy zd zdom zdy zdami zdach zdy
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc|-|to
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc|-|cono
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|-|ty
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|-|-|-|ozł
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|kać|kam kasz zcze kamy kacie kają|zcz kajmy kajcie|kał kała kało kali kały
vpf|ździć|żdżę ździsz ździ ździmy ździcie żdżą|ździj ździjmy ździjcie|ździł ździła ździło ździli ździły
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
nm2|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
nm3|ół|ół ołu ołowi ół ołem ele ele|oły ołów ołom oły ołami ołach oły
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|-|-|-|ano
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|szcząc
vpf|znąć|znę źniesz źnie źniemy źniecie zną|źnij źnijmy źnijcie|znął znęła znęło znęli znęły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
npt|ła||ła eł łom ła łami łach ła
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|-|-|-|-|yto
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
vpf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty
q|a|a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
nm1|t|t ta towi t/ta tem cie cie|ci tów tom tów tami tach ci
nm3|t|t tu/ta towi t tem cie cie|ty t tom ty tami tach ty
nm3|0|0 a owi 0 em u u|e 0/i om e ami ach e
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ąść|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ądł ędła ędło ędli ędły|ędzenie
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
nm3|dzień|dzień ednia edniowi dzień edniem edniu edniu|ednie edni edniom ednie edniami edniach ednie
nm1|0|0 a owi a iem u u|i ów om ów/i ami ach i
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły|edzenie|edzony
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|any
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła nęło nęli ły|-|nięty
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|spanie|spany
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|jony
vipf|nić|nię nisz ni nimy nicie nią|ń nijmy nijcie|nił niła niło nili niły|-|-|-|niąc
vpf|c|knę czesz cze czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
nn|owie|owie owia owiu owie owiem owiu owie|owia ów owiom owia owiami owiach owia
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nm3|0|0 a owi 0/a em u u|e i om e ami ach e
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
vpf|zić|zię zisz zi zimy zicie zią|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły
a|y i =rumieńszy
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nn|sło|sło sła słu sło słem śle sło|sła sł słom sła słami słach sła
nm3|0|0 ia/a iowi/owi 0/a iem/em iu/ie iu/ie|ie/y iów/ów iom/om ie/y iami/ami iach/ach ie/y
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|-|iąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty|-|ąc
nm2|iec|iec ca cowi ca cem cu cu|ce ców com ce cami cach ce
nm1|j|j ja jowi ja jem ju ju|je/jowie jów/i jom jów/i jami jach je/jowie
nm3|ł|ł ła łowi ł łem le le|ły łów łom ły łami łach ły
npt|nie||nie ń/ni niom nie niami niach nie
nf|na|na ny nie nę ną nie no|ny en/n nom ny nami nach ny
nm2|ta|ta ty cie tę tą cie to|ty tów tom ty tami tach ty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli nęły|nięcie|-|nący|-|ł
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm3|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|a|a ego emu/0 ego ą 0 o|owie ów om ów ami ach owie
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
q|em|em;x/miu;v miu miu em;x/miu;v miu/mioma miu em;x/miu;v
q|emset|emset;x/miuset;v miuset miuset emset;x/miuset;v miuset miuset emset;x/miuset;v
nm1|iel|iel la lowi la lem lu lu|le li lom li lami lach le
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|-|czący|cząc|-|kano
npt|ce||ce iec com ce cami cach ce
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący
nm1|0|0 a owi a em u u|y/i ów om ów ami ach y/i
a|y i =słońszy
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|-|-|-|-|żono
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|-|ący|ąc
nm3|ł|ł łu łowi ł łem le le|
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
nf|a|a y/i i ę ą i o|y i om y ami ach y
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|ony
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|niący|niąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
nn|o|o a u o em u o|a ów om a ami ach a
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory orami orach ory
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
nf|nia|nia ni ni nię nią ni nio|nie ni/ien niom nie niami niach nie
nm2|seł|seł sła słowi sła słem śle śle|sły słów słom sły słami słach sły
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
vipf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
nm1|0|0 a owi a em ie ie|i/y ów om ów/y ami ach i/y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc|-|zono
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|-|cący
npt|ce||ce iec/ców com ce cami cach ce
vipf|tać|czę czesz cze/ce cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
a|ki cy =szerszy
nm3|ew|ew wu/wa wowi ew wem wie wie|wy wów wom wy wami wach wy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|-|-|nąc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc|-|ano
a|ły li =śmielszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
nm1|0|0 a owi a em ze ze|y/owie ów om ów ami ach y/owie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|-|iąc
vipf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony|kący|kąc
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm3|st|st stu/sta stowi st/sta stem ście ście|sty stów stom sty stami stach sty
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony|iący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|-|-|iono
nm1|0|0 a owi a em u u|e i om i/e ami ach e
nn|asto|asto asta astu asto astem eście asto|
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
nm1|ec|ec ca cowi ca cem cu cze|cy ców com ców cami cach cy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm3|ów|ów owia owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|-|-|to
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
nm3|ń|ń niu niowi ń niem niu niu|nie ni niom nie niami niach nie
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy czcie|kł kła kło kli kły
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|-|-|-|ano
a|y i =ukochańszy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
nm1|ły|ły łego łemu łego łym łym ły|li łych łym łych łymi łych li
a|y i =umiarkowańszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący|jąc
vpf|c|knę czesz cze/knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły
nm1|0|0 a owi a em ze ze|y/zy ów om y/ów ami ach y/zy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|ciąć|etnę etniesz etnie etniemy etniecie etną|etnij etnijmy etnijcie|ciął cięła cięło cięli cięły|cięcie|cięty
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
nf|esz|esz szy szy esz szą szy szy|szy szy szom szy szami szach szy
nm1|iec|iec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
nm1|ier|ier ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
npt|ry||ry ier rom ry rami rzech ry
nm3|zeł|zeł zła złowi zeł złem źle źle|zły złów złom zły złami złach zły
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|-|ejący|ejąc|-|ano
nm3|atr|atr atru atrowi atr atrem etrze etrze|atry atrów atrom atry atrami atrach atry
npt|ły||ły eł łom ły łami łach ły
nm3|ór|ór oru/ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm3|eń|eń nia niowi eń niem niu niu|
vipf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|ędnięcie|-|ędnący
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc|-|niono
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|
nm3|0|0 u/a owi 0 em u u|e y om e ami ach e
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|-|żąc
npt|chy||chy ch chom chy chami szech chy
nm1|0|0 a owi a iem u u|i/owie ów om i/ów ami ach i/owie
nm1|0|0 a owi a em u u|owie/e ów om ów ami ach owie/e
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
npt|ota||ota ót otom ota otami otach ota
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vipf|zeć|zę zesz ze/e zemy zecie ą|zyj zyjmy zyjcie|zał zała zało zeli zały|zenie|-|zący
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|leź leźmy leźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|ęty
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
a|y i =wyrafinowańszy
vpf|c|knę kniesz knie czemy czecie kną|cz czmy knijcie|kł kła kło kli kły|czenie
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chli chły|chnięcie|chnięty|-|-|chł
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|ojony
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|ożony|-|-|ogł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął sła/snęła sło snęli snęły
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie
vpf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
nn|0|0 go mu 0 m m 0|
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący
vpf|sić|się sisz si simy sicie sią|ś śmy ście|sił siła siło sili siły|sienie|siony
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły|nięcie
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|-|spany
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
a|y i =zaufańszy
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|żąc
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
nm3|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nn|oże|oże oża ożu oże ożem ożu oże|oża óż ożom oża ożami ożach oża
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|-|tany
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|ony
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł/żarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|giąć|egnę egniesz egnie egniemy egniecie egną|egnij egnijmy egnijcie|giął gięła gięło gięli gięły|gięcie|gięty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie
nn|ele|ele ela elu ele elem elu ele|oła ół ołom oła ołami ołach oła
nm1|0|0 a owi a em ie ie|y/owie ów om ów ami ach y/owie
nm1|ś|ś sia siowi sia siem siu siu|sie siów siom siów siami siach sie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|nięty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|żony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął/ł nęła/ła nęło/ło nęli/li nęły/ły|nięcie
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
vpf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|-|ędnięty
a|zły źli źlejszy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|-|ząc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|-|ąc
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vipf|ać|am asz a amy acie zą|aj ajmy ajcie|ał ała ało ali ały|anie|-|zący|ząc
a|zny źni
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
a|smy śmi
nm1|g|g ga gowi g/ga giem gu gu|dzy/gi gów gom gi/gów gami gach dzy/gi
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
nn|o|o o/a o o o o o|o/a o o o/a o o o/a
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e ych ym e ymi ych e
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
nf|a|a y ie ę ą ie a|y 0 ym y ami ach y
npt|e||e ów om ów ami ach e
nm1|zec|zec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
nf|ia|ia i i ię ią i io|ie 0 iom ie iami iach ie
nm1|o|o a u o iem u o|a 0 om a ami ach a
nm1|a|a y ie ę ą ie o|owie ów om ów ami ach owie
nm1|ś|ś sia siowi sia siem siu siu|siowie siów siom siów siami siach siowie
nm3|at|at ata atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm1|0|0 a owi a em u u|y ów om y ami ach y
nm1|0|0 a owi a iem u u|i ów om i ami ach i
nf|ośba|ośba ośby ośbie ośbę ośbą ośbie ośbo|ośby óśb ośbom ośby ośbami ośbach ośby
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął/sł snęła snęło snęli snęły|śnięcie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
osoba 216 person
każdy 483 every, each; everyone
miejsce 73 place; seat; room (space)
cały 54 whole, all; unharmed
strona 5 side; page, website; party (to a deal)
raz 928 time (as in three times), occasion; once
dwa 671 two
wiele 307 many, much
drugi 242 second; the other
koniec 186 end
kilka 732 a few, several
część 8 part, piece; some (of)
znaleźć 522 to find; (się) to turn up, to end up =znajdować
sposób 259 way, manner, method
grupa 5 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 68 goal, purpose; target
temat 9 subject, topic, theme
historia 2 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
własny 159 own, one’s own
trzy 448 three
inform|-acja 2 information, piece of information <informować ~INTL:cja
system 4 system
tyle 307 so much, so many
ile 307 how much, how many
bóg 609 god; God
program 4 programme, schedule; computer program
należeć 146 to belong (to: do); (należy) one should; (się) to be due, to be deserved
sytuacja 2 situation
projekt 9 project, plan, design; draft (of a law)
różny 0 different, various
rząd 31 government; row, line
chwila 83 moment, while
firma 5 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 2 (political) party; game (of chess); batch
nadzieja 192 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
władz|-a 26 power, authority; the authorities <władać
wiek 13 age; century
działać 101 to work, to function; to act =zadziałać
czuć 266 to feel; to smell; (się) to feel (well, ill) =poczuć
istnieć 479 to exist =zaistnieć
typ 4 type, kind; guy (informal)
rada 32 advice; council, board
praw|-dz|-iwy 45 true, real, genuine <prawda #||(adjective)
brak 13 lack, shortage; there is no
siła 119 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 3 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 762 whore; as a curse: fuck! (vulgar)
prezydent 35 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
wzgląd 339 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 5 girl; girlfriend
członek 82 member (of a group)
bada|-nie 3 examination, test; (plural) research <badać ~NOM:vn
stanowić 496 to be, to make up, to constitute
walka 24 fight, struggle, battle
zespół 272 team, group; band; syndrome
poziom 4 level, standard
dotyczyć 302 to concern, to be about, to apply to
wierz|-yć 218 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
środek 20 middle, centre; means, measure; agent
społeczny 0 social, public, community
na-|zw|-a 5 name (of a thing or place) <nazwać ~NOM:zero
klasa 5 class, year (at school); classroom
lista 194 list
teren 4 area, ground, terrain
rodzic 106 parent <rodzić
akcja 2 action, campaign; share (in a company)
artykuł 48 article; item, product
Europa 122 Europe
tworzyć 566 to create, to form =stworzyć
policja 2 police
ruch 77 movement, motion; traffic; exercise <ruszać
szukać 10 to look for, to search =poszukać
kultura 28 culture; good manners
s-|potka|-nie 3 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
europej|-ski 7 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 26 border, limit
serce 73 heart
źródło 120 source; spring (of water)
okres 4 period, time; (menstrual) period
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 79 text; lyrics
minuta 21 minute
rozwój 111 development, growth <rozwijać
potrafić 895 to be able to, to know how to
forma 5 form, shape; mould
podobać 63 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
ciało 438 body
centrum 61 centre, town centre
podobny 6 similar (to: do), alike
sąd 31 court (of law); judgement, opinion
o-|chron|-a 5 protection; security (guards) <ochronić ~NOM:zero
na-|zywać 10 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
media 229 the media; utilities (gas, water)
autor 27 author
pewny 6 sure, certain; reliable
ogół 48 the whole; (w ogóle) at all; (na ogół) usually
liczyć 94 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 994 chance, opportunity
minister 331 minister (in government)
komentarz 57 comment, commentary
cena 5 price
budyn|-ek 25 building <budować ~NOM:ek
twarz 92 face
pełny 6 full; complete
obecny 0 present, current
tysiąc 1035 thousand
postać 892 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 15 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 931 role, part; farmland, soil
cztery 448 four
rosyj|-ski 7 Russian <Rosja ~ADJ:ski
marzec 500 March
walcz|-yć 218 to fight, to struggle <walka #|(verb)
ameryk|-ański 7 American <Ameryka ~ADJ:ski
cieszyć 140 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 71 to be enough, to suffice <starczyć =wystarczać #done
opinia 2 opinion; reputation
materiał 48 material; cloth, fabric
tytuł 48 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
prosty 113 simple, easy; straight
po-|jawić 176 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 45 possible <móc #|(adjective)
milion 72 million
konto 145 account (at a bank or online)
po-|trzeb|-a 5 need <trzeba #(faded)
wspólny 0 common, shared, joint
rama 5 frame
stopień 318 degree; step, stair; mark, grade
Rosja 44 Russia
suma 5 sum, total, amount
nagrod|-a 107 prize, award, reward <nagrodzić
szczęście 40 happiness; luck
warunek 25 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 68 style
oba 818 both
pieniądz 862 money (usually pieniądze), currency
niem|-iec|-ki 7 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
kwestia 2 question, issue, matter
studio 987 studio
bliski 602 close, near; (plural) loved ones
jasny 180 bright, light, clear
trwać 16 to last, to go on =potrwać
błąd 339 mistake, error
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
pozwolić 538 to allow, to let =pozwalać
dziwny 6 strange, odd, weird
dziać 674 (się) to happen, to be going on
sieć 8 network, net, web; chain (of shops)
racja 2 being right (mieć rację), reason; ration
chor|-oba 216 illness, disease <chory #|(noun)
piosen|-ka 1 song <pieśń ~DIM:fn
z-|jednoczyć 15 to unite, to unify; (się) to unite, to join forces <jednoczyć =jednoczyć ~ASP:pf
styczeń 989 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 112 half; middle <pół #|(noun)
maj 202 May
obraz 4 picture, painting, image
od-|być 224 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 2 production, output <produkować ~INTL:cja
reszta 21 the rest, remainder; change (money)
sezon 4 season (for sport, tourism, TV)
ofiara 383 victim; sacrifice, offering
region 4 region
świetny 6 great, excellent, brilliant
święty 130 holy, sacred; saint
gmina 5 commune, municipality (a local district)
linia 2 line; (transport) route
seria 2 series, batch
klub 4 club
atak 13 attack; fit (of illness, rage)
numer 29 number; issue (of a magazine)
za-|wier|-ać 10 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć ~ASP:ipf #shut|close|keep …ing
zależeć 1111 to depend (on: od); to matter (to someone)
bud|-owa 112 construction; building site; structure <budować #|(noun)
wydarz|-enie 3 event <wydarzyć ~NOM:vn
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 6 private, personal
starać 101 (się) to try; to apply (for: o) =postarać
Francja 44 France
moc 92 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 62 boss, head, chief
s-|tworzyć 250 to create, to make <tworzyć =tworzyć ~ASP:pf
wiedz|-a 26 knowledge <wiedzieć
zdobyć 224 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) =zdobywać
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
sukces 4 success
sens 4 sense, meaning, point
krew 490 blood
kontrola 2 check, inspection; control
szpital 149 hospital
za-|chod|-ni 58 western, west <zachód #||(adjective)
złot|-y 67 gold, golden; zloty (the currency) <złoto
jedn|-ost|-ka 1 unit; individual <jedność ~DIM:fn
Jezus 718 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 649 far, distant
średni 58 average, medium, middle; secondary (school)
pięć 305 five
bank 13 bank
o-|bron|-a 5 defence <obronić ~NOM:zero
doświadcz|-enie 3 experience; experiment <doświadczyć ~NOM:vn
bronić 260 to defend, to protect (from: przed) =obronić
korzyst|-ać 101 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 6 nice, great, cool
próba 5 attempt, try; test, trial; rehearsal
pozwalać 101 to allow, to let <pozwolić =pozwolić
wykonać 34 to carry out, to perform, to make =wykonywać
jedz|-enie 3 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
sil|-ny 6 strong, powerful <siła ~ADJ:ny
z-|gadzać 101 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
dzisiej|-szy 152 today’s, present-day <dzisiaj #|of …
wspaniały 151 wonderful, magnificent, splendid
ogrom|-ny 6 huge, enormous <ogrom ~ADJ:ny
obszar 29 area, territory
koszt 416 cost, expense
dokument 9 document; documentary
za-|chowa|-nie 3 behaviour <zachować ~NOM:vn #for keeps|keep
brzmieć 613 to sound; to read, to go (of a text) =zabrzmieć
francu|-ski 7 French <Francuz ~ADJ:ski
ws-|chod|-ni 58 eastern, east <wschód #||(adjective)
serial 66 TV series
światło 1014 light
let|-ni 58 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 665 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
po-|z-|o-|sta|-ły 54 remaining, other, the rest of <pozostać #||||…-ed
teza 5 thesis, claim, argument
wy-|bor|-czy 19 electoral, election <wybory #||(adjective)
na-|zw|-isko 65 surname, last name <nazwa #||(noun)
armia 2 army
święt|-o 1016 holiday, feast day, celebration <święty
żołnierz 33 soldier
konkurs 4 contest, competition
po-|trzeb|-ny 6 needed, necessary <potrzeba ~ADJ:ny
dupa 5 arse, ass (vulgar)
stacja 2 station
facet 35 guy, bloke
treść 8 content, contents
okol|-ica 26 area, neighbourhood, surroundings <około #around|thing
link 13 link (on the web)
wrażenie 3 impression, sensation
stos|-unek 25 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
para 28 pair, couple; steam
scena 5 stage; scene
dawny 6 former, old, of long ago
witać 10 to welcome, to greet; (się) to say hello (to: z) =powitać
prezes 49 chairman, president (of a company)
pora 207 time (of day); (pora roku) season
wola 2 will, wish
kończ|-yć 94 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 2 education <edukować ~INTL:cja
twierdzić 546 to claim, to say, to maintain
wymagać 10 to require, to demand, to need
element 9 element, part
wyspa 5 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 10 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 72 a hair; hair (in the plural)
różn|-ica 26 difference <różny #|thing
obywatel 87 citizen
u-|czu|-cie 40 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 69 to lose; to waste <tracić =tracić ~ASP:pf
wy-|korzyst|-ywać 84 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 742 turn (in a queue or game); railway
bohater 116 hero; main character
drużyna 5 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 79 height (of a person); growth, increase <wzrosnąć ~NOM:zero
kategoria 2 category
kolor 29 colour
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
parę 857 a couple, a few
metoda 32 method
po-|jawiać 16 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 953 judge; referee <sądzić #judge|one who
chłop|-ak 435 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 40 use <użyć ~NOM:vn #(faded)|use
polecać 10 to recommend; to instruct, to order <polecić =polecić
urząd 339 (government) office, authority; post
po-|przed|-ni 58 previous, former <przed #(faded)||(adjective)
zastanawiać 101 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 884 field; area
drzewo 14 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 2 union
trafić 42 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) =trafiać
premier 27 prime minister
gwiazda 478 star
brak|-ować 170 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
krok 13 step, pace
energia 2 energy, power
broń 123 weapon, arms
kara 28 punishment, penalty, fine
płyta 21 record, disc, album; slab, panel
Ukraina 122 Ukraine
wywiad 31 interview; intelligence (service)
portal 66 website, web portal
dyrektor 27 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 34 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 6 normal; full-price (ticket) <norma ~INTL:alny
relacja 2 relationship; account, report
gospodar|-czy 19 economic <gospodarka #manager|(adjective)
ws-|par|-cie 40 support <wesprzeć ~NOM:vn #up
ból 430 pain, ache <boleć
sta|-ły 54 constant, permanent, regular; solid <stać #|…-ed
Maja 783 a woman’s name
odpowied|-ni 336 suitable, appropriate, right <odpowiadać #|(adjective)
służ|-yć 218 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 65 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 66 profile
dzien|-nik|-arz 33 journalist <dziennik ~SFX:arz
po-|dróż 92 journey, trip, travel <droga #along
za-|praszać 10 to invite <zaprosić =zaprosić ~ASP:ipf
dziej|-e 244 history, the past <dziać
impreza 5 party; event
lato 764 summer
opozycja 2 opposition
model 66 model
s-|powod|-ować 11 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 25 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 2 function; post, role
sądz|-ić 147 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 383 faith, belief
baza 5 base, basis
ciężki 199 heavy; hard; serious (of an illness)
za-|kończ|-yć 15 to finish, to end, to complete <kończyć =kończyć #done
los 4 fate, lot; lottery ticket
kampania 2 campaign
ściana 5 wall
Ameryka 24 America
przyczyna 5 cause, reason
po-|wietrz|-e 103 air <wiatr #(faded)
klient 35 customer, client
kandydat 35 candidate, applicant
kasa 5 till, checkout, ticket office; money
na-|zwać 143 to call, name <zwać =nazywać #onto
technologia 2 technology
gospodar|-ka 1 economy; management <gospodarz #manager|(activity)
wykon|-ywać 84 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 59 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 5 advertisement, advert; advertising
teoria 2 theory
auto 145 car
trasa 5 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 36 surface; area <wierzch #along||(noun)
telewizja 2 television, TV
wynikać 63 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 25 result, effect, consequence
wina 5 fault, guilt, blame
rosnąć 932 to grow, to rise, to increase =urosnąć
traktować 12 to treat =potraktować
charakter 29 character, personality; nature
tłumacz|-enie 3 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
test 79 test
słaby 45 weak, poor
po-|czu|-cie 40 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 11 to organise, to arrange; (się) to get organised <organizować =organizować ~ASP:pf
zwać 1147 to call, to name
opieka 24 care; custody, guardianship
z-|ginąć 165 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 5 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 5 play, fun, game; party <zabawić ~NOM:zero
mistrz 100 master, champion
obóz 223 camp
kanał 48 channel, canal; sewer
polegać 16 to rely (on: na); to consist (in: na)
przekonać 34 to convince, to persuade; (się) to find out =przekonywać
interes 4 business, deal; interest
strefa 5 zone, area
po-|z-|o-|sta|-ć 406 to remain, to stay, to be left <zostać =pozostawać #behind
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 107 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange; (się) to get organised =zorganizować
Londyn 115 London
komputer 43 computer
piłka 1 ball; (piłka nożna) football
medycz|-ny 0 medical <medycyna
Łódź 779 Łódź (city)
robot 215 robot; (kitchen) food processor
chuj 264 dick (vulgar)
kod 31 code
nieco 806 a little, somewhat, slightly <co
przestrzeń 123 space, expanse
osob|-isty 113 personal, private <osoba #|of …
z-|niszczyć 15 to destroy, to ruin; (się) to get damaged, to wear out <niszczyć =niszczyć ~ASP:pf
gówno 295 shit, crap (vulgar)
religia 2 religion
có|-ż 636 well, oh well; what (emphatic) <co #what
dolar 136 dollar
narzędzie 73 tool, instrument
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
za-|groż|-enie 3 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 254 to try; to taste <próbować =próbować ~ASP:pf
pełn|-ić 860 to perform (a duty), to hold (an office) <pełny ~VRB:ić
rządz|-ić 147 to govern, to rule, to be in charge <rząd #|(verb)
konstytucja 2 constitution
fan 49 fan, admirer
papież 33 pope
obiekt 9 object; building, facility
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
chronić 260 to protect (from: przed); (się) to protect oneself, to take shelter (from: przed) =ochronić
o-|siągnąć 95 to achieve, to reach, to attain <sięgnąć =osiągać #done
żart 9 joke
u-|lubi|-ony 458 favourite <lubić ~PART:ny #done
tłumacz|-yć 94 to explain; to translate; (się) to explain oneself, to make excuses <tłumacz =wytłumaczyć #|(verb)
wy-|korzyst|-ać 34 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
s-|towarzysz|-enie 3 association, society <stowarzyszyć ~NOM:vn
Chiny 93 China
mapa 5 map
po-|par|-cie 40 support, backing <poprzeć ~NOM:vn
obcy 19 foreign, strange; a stranger
dzieło 464 work (of art), creation
mózg 13 brain
instytucja 2 institution
platforma 5 platform
hasło 276 password; slogan; dictionary entry
metr 43 metre
rzeka 24 river
o-|puścić 99 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <puścić =opuszczać #away
produc|-ent 35 producer, manufacturer <produkować #|one who
ksiądz 754 (Catholic) priest
s-|twierdzić 53 to state; to find, to establish <twierdzić =stwierdzać #done
bawić 595 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 3 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
o-|środek 20 centre (a place, an institution); resort <środek
sala 83 hall, large room; (hospital) ward
szczyt 9 peak, summit, top; rush hour
po-|z-|o-|stawać 327 to remain, to stay <pozostać =pozostać ~ASP:ipf
dokonać 34 to carry out, to make; to accomplish; (się) to take place, to come about =dokonywać
dotrzeć 664 to reach, to get (to: do) =docierać
skala 83 scale, extent
licz|-ny 6 numerous <liczyć ~ADJ:ny
duch 273 spirit, ghost
Wrocław 321 Wrocław (a city in south-west Poland)
republika 24 republic
kierować 12 to direct, to send; to manage; to drive; (się) to be guided (by: INS); to head (for: do, na) =skierować
tradycja 2 tradition
blog 604 blog
opcja 2 option
dół 272 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
lewy 0 left; fake, dodgy (informal)
sześć 305 six
festiwal 66 festival
konferencja 2 conference
taca 26 tray
wyrok 13 sentence, verdict, judgement
czyn|-ić 260 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 7 Catholic <katolik ~ADJ:ski
palec 283 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
od-|bywać 10 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 3 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
niebo 14 sky, heaven
po-|święc|-ić 69 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <święcić =poświęcać
Paweł 859 a first name
album 4 album
w-|czes|-ny 180 early <czas ~ADJ:ny #in
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 111 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 6 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
martwić 268 to worry; (się) to be worried =zmartwić
o-|publikować 11 to publish <publikować =publikować ~ASP:pf
po-|pierać 10 to support, to back <poprzeć =poprzeć ~ASP:ipf
Poznań 537 Poznań (city)
kurs 4 course; exchange rate
za-|interesować 11 to interest; (się) to become interested <interesować =interesować #done
nie-|wielki 7 small, slight <wielki ~ADJ:neg
po-|równa|-nie 3 comparison <porównać ~NOM:vn
konkret|-ny 6 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
o-|głos|-ić 114 to announce, to declare <głosić =ogłaszać #all around
o-|przeć 166 to lean, to base (on: na); (się) to lean (on, against); to resist <przeć =opierać #against
spółka 1 company, partnership
marka 1 brand, make; mark (old currency)
wieczór 1065 evening
z-|decydować 11 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
usta 292 mouth, lips
demokracja 2 democracy
ogień 318 fire; a light (for a cigarette)
masa 5 mass; lots, loads (of)
nienawidzić 147 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 1002 wide, broad
Andrzej 106 a first name
za-|kończ|-enie 3 ending, conclusion <zakończyć ~NOM:vn
skóra 28 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 307 not much, not many, little <wiele
u-|mieścić 99 to place, to put <mieścić =umieszczać #settled|place
liga 59 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
plac 68 square (in a town); yard, site
marz|-enie 3 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 1127 to die, to pass away
u-|wierz|-yć 320 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
palić 235 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
za-|chować 34 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
hotel 66 hotel
tło 120 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
wizyta 21 visit; appointment
siedem 956 seven
policj|-ant 35 policeman, police officer <policja #|one who
o-|czek|-iwać 127 to expect, to await <czekać ~ASP:ipf #(faded)
seks 4 sex (sexual activity)
miara 383 measure, measurement; extent
boleć 606 to hurt, to ache =zaboleć
Żyd 560 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
cał|-ość 8 the whole, entirety <cały ~SFX:osc
rozwijać 10 to develop; to unroll, to unfold; (się) to develop, to grow <rozwinąć =rozwinąć
marsz 68 march
euro 52 euro
wróg 1079 enemy, foe
weekend 31 weekend
Afryka 255 Africa
pacjent 35 patient
istot|-ny 6 essential, significant, relevant <istota ~ADJ:ny
gaz 4 gas; accelerator (in a car)
dziedzina 5 field, area (of knowledge)
strach 77 fear, fright
pozytywny 6 positive
u-|wielbiać 208 to adore, to love <wielbić #(faded)
niesamowity 67 incredible, amazing; uncanny
moc|-ny 6 strong, powerful <moc ~ADJ:ny
hala 83 large hall, sports hall; mountain pasture
śmiesz|-ny 6 funny, ridiculous <śmiech ~ADJ:ny
skarb 4 treasure; (state) treasury
parlament 9 parliament
Hiszpania 44 Spain
sejm 4 the Sejm (lower house of parliament)
transport 9 transport; shipment
stolica 26 capital (city)
lider 27 leader
statek 25 ship
typ|-owy 45 typical <typ ~ADJ:owy
kawał|-ek 20 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 65 risk
maszyna 5 machine
komunik|-acja 2 communication; public transport <komunikować ~INTL:cja
strasz|-ny 6 terrible, awful; scary <strach ~ADJ:ny
emocja 2 emotion; excitement (in the plural)
przedsiębior|-stwo 14 company, business, enterprise <przedsiębiorca ~SFX:stwo
gatunek 25 species; genre; kind, sort
funkcjon|-ować 47 to function, to work <funkcja ~VRB:ować
tweet 565 tweet
centr|-alny 0 central <centrum ~INTL:alny
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
s-|trat|-a 21 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 3 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 6 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 116 professor; secondary-school teacher
kariera 28 career
idea 2 idea, concept
protest 79 protest
współ-|czes|-ny 180 contemporary, modern, present-day <czas ~ADJ:ny #together
powtarzać 10 to repeat; to revise (for a test); (się) to happen again; to repeat oneself <powtórzyć =powtórzyć
właściwy 45 right, proper, appropriate
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 28 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 66 symbol
lecz|-enie 3 treatment <leczyć ~NOM:vn
dobr|-o 656 good, goodness; (plural) goods <dobry
s-|potykać 10 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 5 analysis
u-|tworzyć 250 to form, to create, to set up <tworzyć =tworzyć #into shape
istn|-ienie 3 existence <istnieć ~NOM:vn
sil|-nik 18 engine, motor <siła ~SFX:nik
bilet 9 ticket
flaga 59 flag
misja 2 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 180 modern <nowy ~CMP:compound #new||time
partner 27 partner
patrzyć 218 to look (at: na) =popatrzyć
reforma 5 reform
warszaw|-ski 7 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
forum 61 forum
prezent 9 present, gift
premiera 28 premiere, first night; launch, release
dziewczyn|-ka 1 little girl <dziewczyna ~DIM:fn
Jork 230 York (Nowy Jork: New York)
publik|-acja 2 publication <publikować ~INTL:cja
umierać 16 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 3 restriction, limit <ograniczyć ~NOM:vn
tracić 282 to lose; to waste =stracić
prze-|rw|-a 5 break, pause, interval; gap <przerwać ~NOM:zero
koszt|-ować 47 to cost; to taste, try <koszt ~VRB:ować
spojrzeć 974 to look, to glance (at: na) =spoglądać
kwiat 492 flower
biznes 4 business
za-|interesowa|-nie 3 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 292 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 2 agency <agent #|(noun)
zbrodnia 36 serious crime, atrocity
powiat 492 county, district
etap 4 stage, phase
rak 55 cancer; crayfish
świadek 82 witness
struktura 28 structure
papier 29 paper
ślub 4 wedding, marriage; vow
za-|rząd 31 board, management <zarządzać ~NOM:zero
szczegół 48 detail
biblioteka 24 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
ciąża 26 pregnancy
kamień 139 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
pas 72 belt; lane, strip; waist
klimat 9 climate; atmosphere, mood
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
życzyć 218 to wish (someone something)
o-|siągnię|-cie 40 achievement <osiągnąć ~NOM:vn
dusza 26 soul
standard 31 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cecha 137 feature, trait, characteristic
tył 48 back, rear
u-|rządz|-enie 3 device, appliance <urządzić ~NOM:vn #into shape|order
po-|twierdzić 53 to confirm <twierdzić =potwierdzać #done
administr|-acja 2 administration, management <administrować ~INTL:cja
sekunda 32 second (of time)
dum|-ny 6 proud (of: z) <duma ~ADJ:ny
gimnazjum 61 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
konflikt 9 conflict
ryba 5 fish
fundusz 81 fund, funds
japoń|-ski 7 Japanese <Japonia ~ADJ:ski
fund|-acja 2 foundation (an organisation) <fundować ~INTL:cja
galeria 2 gallery; shopping centre
za-|baw|-ny 6 funny, amusing <zabawa ~ADJ:ny
areszt|-ować 12 to arrest <areszt =zaaresztować ~VRB:ować
aplik|-acja 2 app, application; legal training <aplikować ~INTL:cja
Maria 2 a first name
chiń|-ski 7 Chinese <Chiny ~ADJ:ski
tren|-er 27 coach, trainer <trenować #|one who
rana 5 wound, injury
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
za-|pewn|-ić 37 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
liceum 61 secondary school (age 15 to 19)
twór|-ca 46 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 3 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 2 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 84 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
mięso 14 meat
całk|-owity 67 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 2 consequence; consistency
kolej|-ka 1 queue; round (of games); small railway <kolej ~DIM:fn
edyc|-ja 2 edition, round (of an event); editing <edytować #|(noun)
stopa 982 foot; rate (of interest, unemployment)
instytut 9 institute
s-|pędzić 53 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 546 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <rada =poradzić #|(verb)
uczestnicz|-yć 140 to take part, to participate (in: w) <uczestnik #|(verb)
doktor 27 doctor (medical or PhD)
minąć 164 to pass, go by, be over; (się) to pass each other, to just miss each other =mijać
wiosna 555 spring (the season)
Włoch|-y 1074 Italy <Włoch
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 3 generation
katastrofa 5 disaster, catastrophe, crash
płeć 872 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
uchodź|-ca 46 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 28 damn!; cholera
fala 83 wave
chęć 8 wish, desire, willingness <chcieć
ramię 261 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 85 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
sesja 2 session; exam period; photo shoot
Japonia 44 Japan
zamiar 29 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
za-|mach 77 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 2 province; the provinces
organ 4 organ (of the body); authority, body
jebać 715 to fuck (vulgar); (jebać to!) fuck it!
czoło 646 forehead; front, head (of a line)
kryzys 4 crisis
z-|godzić 1133 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 45 thick, fat
następ|-ujący 19 following <następować ~PART:acy
inicjatywa 5 initiative
perspektywa 5 prospect, outlook; perspective
kość 488 bone; (plural) dice
oczywisty 113 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
pierdolić 370 to fuck (vulgar); to talk crap (vulgar); (pierdolę to) I don’t give a fuck
wykona|-nie 3 performance, execution <wykonać ~NOM:vn
krzyczeć 753 to shout, scream =krzyknąć
s-|tworz|-enie 3 creature; creation <stworzyć ~NOM:vn
ekspert 35 expert
słodki 199 sweet; cute
odnaleźć 522 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet =odnajdywać
z-|musić 114 to force, to make (someone do something); (się) to force oneself (to: do) <musieć =zmuszać #make
z-|głos|-ić 114 to report, to submit; (się) to come forward <głosić =zgłaszać #done
prze-|moc 92 violence, force <moc #over
prezentować 12 to present, to show; (się) to look (good, smart) =zaprezentować
po-|bliż|-e 103 vicinity; (w pobliżu) nearby <bliski #by
Adam 62 a first name
dbać 101 to take care (of: o), to care (about: o) =zadbać
wy-|miar 29 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 7 Spanish <Hiszpania ~ADJ:ski
handel 421 trade, commerce
kontekst 79 context
zero 265 zero, nil
rejon 4 area, district, region
cierpieć 631 to suffer (from: na); (nie cierpieć) to hate
lud 31 people, folk
zamek 324 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 65 phenomenon <zjawić #||(noun)
u-|twór 74 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 10 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 66 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 21 offer; range (of goods, services)
idiota 98 idiot
ruszyć 15 to set off, to start; to move, to touch; (się) to move, to stir =ruszać
o-|kreśl|-ony 30 specific, certain, definite <określić ~PART:ny
za-|sług|-iwać 1114 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 1145 to disappear, to vanish <niknąć =znikać
osiem 846 eight
śmiać 1010 (się) to laugh (at: z) =zaśmiać
dach 77 roof
zamierzać 387 to intend, to be going to
spodziewać 10 (się) to expect
szkol|-enie 3 training (course) <szkolić ~NOM:vn
film|-owy 0 film-, cinematic <film ~ADJ:owy
ucho 1037 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
pokonać 34 to defeat, to beat, to overcome =pokonywać
równy 6 equal; even, level, flat
wzór 74 pattern, design; model; formula
niszczyć 94 to destroy, damage, ruin; (się) to get damaged, to wear out =zniszczyć
start 9 start; take-off, launch
budżet 9 budget
demokrat|-yczny 6 democratic <demokracja ~INTL:yczny
status 4 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 53 to visit =odwiedzać
u-|ciec 1038 to run away, to escape <ciec =uciekać #away
statystyka 24 statistics
teatr 29 theatre
aktor 27 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadz|-ać 101 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf #||keep …ing
sto 981 a hundred
Paula 2 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
temperatura 28 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 30 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|cen|-iać 10 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf #||keep …ing
bok 13 side
rośl|-ina 5 plant <rosnąć #|(noun)
wy-|obraz|-ić 131 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 375 Israel
procent 904 per cent, percentage; interest
wspóln|-ota 21 community, commonwealth <wspólny
za-|wrzeć 166 to conclude (a deal); to include =zawierać #shut|close
medal 66 medal
o-|kreśl|-enie 3 term, expression <określić ~NOM:vn
czyn|-nik 18 factor; (chemical) agent <czynny ~SFX:nik
ochota 21 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 506 to desire, to wish, to long for
planeta 21 planet
brytyj|-ski 7 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 7 Ukrainian <Ukraina ~ADJ:ski
lekki 765 light (not heavy), slight, mild
cykl 640 cycle; series
pozbawić 42 to deprive (of something) =pozbawiać
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 101 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
dziwić 465 to surprise; (się) to be surprised =zdziwić
literatura 28 literature
decydować 141 to decide; (się) to make up one’s mind =zdecydować
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
spory 148 sizeable, considerable, fairly big
wło|-ski 7 Italian <Włoch ~ADJ:ski
za-|rządza|-nie 3 management <zarządzać ~NOM:vn
znacz|-ny 6 considerable, substantial <znak ~ADJ:ny
jajo 278 egg; testicle (informal)
cud|-owny 6 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 72 nose
gej 106 gay man
s-|kierować 11 to direct, to refer, to send; (się) to head (for: do, na) <kierować =kierować ~ASP:pf
po-|radz|-ić 457 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <radzić =radzić ~ASP:pf
ślad 31 trace, track, footprint
myśl|-enie 3 thinking <myśleć ~NOM:vn
Brytania 44 Britain (Wielka Brytania: Great Britain)
krzyż 57 cross; lower back
imigr|-ant 35 immigrant <imigrować #|one who
ostry 343 sharp; hot, spicy; severe, acute
po-|siada|-nie 3 possession <posiadać ~NOM:vn
rezultat 9 result, outcome
po-|ruszać 10 to move; to raise (a subject); (się) to move, to move about <poruszyć =poruszyć ~ASP:ipf #done|move
Paryż 375 Paris
złoto 145 gold
kontrol|-ować 12 to check, to control; (się) to control oneself <kontrola =skontrolować ~VRB:ować
bez-|po-|średni 336 direct, immediate; straightforward <pośredni ~ADJ:neg
przewodniczący 541 chairman, chairperson
rewolucja 2 revolution
dłoń 655 hand, palm
kwota 21 amount, sum (of money); quota
przy-|gotowa|-nie 3 preparation <przygotować ~NOM:vn
wstyd 31 shame, embarrassment
wy-|jaśn|-ić 37 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <jasny =wyjaśniać ~VRB:ić #make
przedsiębiorca 46 entrepreneur, business owner
sugerować 12 to suggest, to imply =zasugerować
plecy 80 back (of the body)
szczegól|-ny 6 special, particular <szczegół ~ADJ:ny
gorący 697 hot; ardent, heartfelt
udo 243 thigh
obywatel|-ski 7 civic, civil, citizen’s <obywatel ~ADJ:ski
rocz|-n|-ica 26 anniversary <roczny #||thing
Jacek 82 a man’s name
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
po-|stanowić 174 to decide, to resolve <stanowić =postanawiać #done|decide
ciemny 6 dark; (informal) dim, ignorant
tajemn|-ica 26 secret, mystery <tajemny #|thing
głęboki 691 deep, profound
dział|-acz 33 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 101 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
szereg 13 row, series; a number (of)
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
humor 29 mood; humour (poczucie humoru: sense of humour)
norma 5 norm, standard
port 9 port, harbour
przekona|-nie 3 conviction, belief <przekonać ~NOM:vn
fotografia 2 photograph, photography
dziesięć 305 ten
korzyść 8 benefit, advantage
po-|zdraw|-iać 75 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf #||keep …ing
Moskwa 122 Moscow
mur 29 wall (of brick or stone)
news 258 news item, piece of news
trybunał 48 tribunal, court
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
z-|łoż|-ony 30 complex; made up (of: z) <złożyć ~PART:ny
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 68 tournament
ząb 1120 tooth
pusty 113 empty, hollow
ekipa 5 team, crew
wy-|wołać 34 to cause, to trigger; to call out <wołać =wywoływać #out
wy-|buch 77 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
taniec 186 dance, dancing
populacja 2 population
za-|pewn|-iać 10 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf #||keep …ing
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
most 79 bridge
ekran 4 screen
przód 918 front
zdarz|-enie 3 incident, occurrence <zdarzyć ~NOM:vn
jezioro 265 lake
wy-|zwa|-nie 3 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 19 air, flight, aviation <lotnik
akta 292 files, records
Ela 466 a woman’s name <Elżbieta
prze-|trwać 96 to survive, to last, to endure <trwać #through
olimpij|-ski 7 Olympic <olimpiada ~ADJ:ski
deszcz 81 rain
set|-ka 1 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 3 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 48 signal; tone (on the phone)
prąd 31 electricity, current; trend
Michał 191 a first name
Azja 44 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
dno 451 bottom (of the sea, a glass)
zwolennik 17 supporter, follower, advocate
nie-|zły 813 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
kocha|-nie 3 darling, love <kochać ~NOM:vn
śmieć 1012 piece of rubbish; scum (a person)
mylić 235 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 3 search <poszukiwać ~NOM:vn
obraz|-ek 20 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 6 necessary, essential
o-|głosz|-enie 3 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 10 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 92 guard, watch; (fire) brigade
wy-|brzeż|-e 103 coast, seaside, shore <brzeg #out
atmosfera 28 atmosphere
postępowa|-nie 3 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 68 fruit
u-|ratować 11 to save, to rescue <ratować =ratować ~ASP:pf
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
Katowice 205 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
scenariusz 57 script, screenplay; scenario <scena
informować 12 to inform =poinformować
mail 423 email
za-|prosić 114 to invite <prosić =zapraszać #to a place
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 164 to develop; to unroll, to unfold; (się) to develop, to grow =rozwijać
po-|informować 11 to inform <informować =informować ~ASP:pf
blok 13 block; block of flats; pad (of paper)
za-|stosowa|-nie 3 application, use <zastosować ~NOM:vn
istota 21 essence; being, creature
pilot 35 pilot; tour guide
groz|-ić 702 to threaten <groza =zagrozić #|(verb)
drobny 6 small, fine; minor
prze-|bywać 16 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 3 trust <zaufać ~NOM:vn
u-|sta|-l|-ić 50 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 329 a first name
zł|-o 1139 evil, wrong, harm <zły
po-|pełn|-ić 37 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 2 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 35 agent; spy, secret agent
obawiać 387 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
argument 9 argument, reason (for or against)
współ-|prac|-ować 141 to cooperate, to work together <pracować #together
środk|-owy 0 middle, central <środek ~ADJ:owy
wizja 2 vision
kojarzyć 94 to associate; to know, to recognise; (się) to be associated, to make one think (of: z) =skojarzyć
od-|zyskać 34 to recover, to regain, to get back <zyskać =odzyskiwać #back
życz|-enie 3 wish <życzyć ~NOM:vn
towar 29 goods, product, commodity
wiatr 1063 wind
u-|moż|-liw|-iać 16 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 33 footballer <piłka ~SFX:arz
za-|atak|-ować 11 to attack <atakować =atakować ~ASP:pf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
martwy 0 dead, lifeless
realiz|-acja 2 carrying out, implementation, execution <realizować ~INTL:cja
kadra 28 staff, personnel; national team
kilkanaście 463 a dozen or so (11 to 19) <kilka
konstruk|-cja 2 construction, structure <konstruować ~INTL:cja
Janusz 106 a man’s name
koleś 743 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 68 palace
wideo 52 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
tłum 4 crowd
kapitan 62 captain
oficer 116 officer (military, police)
spokoj|-ny 6 calm, quiet, peaceful <spokój ~ADJ:ny
wyraz 4 word; expression <wyrazić
towarzysz|-yć 140 to accompany, to go with <towarzysz #|(verb)
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 46 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 1 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 5 the press; (printing) press
skupić 42 to gather, to focus; (się) to concentrate =skupiać
Indie 162 India
poraż|-ka 1 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 1 T-shirt, sports shirt <koszula ~DIM:fn
zwyknąć 190 to be in the habit (zwykł mawiać: he would often say; bookish)
ratować 12 to save, to rescue =uratować
Tomasz 100 a first name
Australia 44 Australia
cud 637 miracle, wonder
stop 4 stop, halt; alloy (of metals)
ścieżka 1 path, track
z-|woln|-ić 37 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <wolny =zwalniać ~VRB:ić #make|free; slow
s-|pełn|-ić 37 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
s-|pędzać 10 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 1058 coal; carbon
za-|skoczyć 15 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
popul|-arn|-ość 8 popularity <popularny ~SFX:osc
przy-|być 395 to arrive, to come; to increase <być =przybywać #arriving
Meksyk 230 Mexico; Mexico City
wyrażać 10 to express; (się) to express oneself, to put it (well, badly) <wyrazić =wyrazić
Krzysztof 62 a first name
matematyka 24 mathematics, maths
późny 6 late
wizerunek 25 image, likeness
u-|do-|wod|-n|-ić 37 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 3 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
o-|pierać 10 to lean, to base (on: na); (się) to lean (on, against); to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 3 expectation <oczekiwać ~NOM:vn
zdarzyć 109 (się) to happen, to occur =zdarzać
kilometr 43 kilometre <metr
wątpić 268 to doubt, to have doubts (about: w) =zwątpić
różn|-ić 363 to make different; (się) to differ (from: od) <różny ~VRB:ić
Wisła 1070 the Vistula (a river)
śląsk|-i 7 Silesian <Śląsk
sektor 43 sector
mieszać 10 to mix, stir; (się) to meddle (in: do) =wymieszać
terytorium 61 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 3 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 3 statement <oświadczyć ~NOM:vn
tablica 26 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
świadcz|-yć 94 to testify; to be a sign (of: o); to provide <świadek #|(verb)
strategia 2 strategy
roz-|miar 29 size, dimension, extent <miara #(faded)
prac|-ownic|-a 26 employee (a woman) <pracownik
wy-|cofać 34 to withdraw, to pull out; (się) to pull out, to back out (of: z) <cofać =wycofywać #out
wy-|bor|-ca 46 voter <wybory ~SFX:agent
po-|jedyn|-czy 19 single, individual; singular <jeden #one by one||(adjective)
po-|wieść 8 novel <powiedzieć
s-|pełn|-iać 10 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf #||keep …ing
za-|mord|-ować 11 to murder <mordować =mordować ~ASP:pf
prokurator 27 public prosecutor
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
księżyc 202 moon
bram|-ka 1 goal (in sport); small gate <brama ~DIM:fn
tom 4 volume (a book in a set)
po-|wiedz|-enie 3 saying <powiedzieć ~NOM:vn
s-|palić 50 to burn, to burn down; (się) to burn down, to get burnt <palić =spalać #down|burn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
żydow|-ski 7 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 25 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 939 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 46 winner, victor <zwyciężyć ~SFX:agent
generał 191 general (an army officer)
tor 29 track, lane; path, course
ode-|jś|-cie 40 departure <odejść ~NOM:vn
wy-|pełn|-ić 37 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
tryb 4 mode, way, procedure; mood (in grammar)
finał 48 final (in sport); finale, ending
Węgr|-y 1060 Hungary <Węgier
po-|praw|-a 5 improvement <poprawić ~NOM:zero
cisz|-a 26 silence, quiet <cichy
twardy 348 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 44 England
akt|-ywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 147 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 6 effective <skutek ~ADJ:ny
Grecja 44 Greece
reprezent|-acja 2 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
bajka 1 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 29 cup (a trophy), goblet
tragedia 2 tragedy
kłamać 460 to lie, tell lies =skłamać
organiz|-ator 27 organiser <organizować #|one who
narzekać 101 to complain (about: na), moan
Julia 2 a first name
bomba 5 bomb
Rosj|-anin 150 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 330 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 62 a man’s name
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
uderzyć 15 to hit, to strike; (się) to bang oneself, to bump (against: o, w) =uderzać
do-|wol|-ny 6 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
komputer|-owy 0 computer- <komputer ~ADJ:owy
sekcja 2 section, department; post-mortem
Lech 100 a man’s name
kodeks 4 code (of laws or rules)
reguła 119 rule, principle
Szwecja 44 Sweden
wybaczyć 15 to forgive, to excuse =wybaczać
procedura 28 procedure
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 426 Belarus
o-|płat|-a 21 fee, charge <opłacić ~NOM:zero
śledz|-ić 147 to follow, to track, to spy on <ślad #|(verb)
u-|śmiech 77 smile <uśmiechnąć ~NOM:zero
zyskać 34 to gain, to win; to profit =zyskiwać
Berlin 232 Berlin
o-|pór 74 resistance, opposition <oprzeć ~NOM:zero
podlegać 16 to be subject to, to come under
ob-|sług|-a 59 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 792 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 3 understanding <zrozumieć ~NOM:vn
przywódca 46 leader
zima 5 winter
z-|niszcz|-enie 3 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 3 exercise <ćwiczyć ~NOM:vn
żółty 130 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
Śląsk 206 Silesia
debata 21 debate
skrzydło 120 wing
mata 21 mat
wy-|ścig 13 race <ścigać ~NOM:zero #out
zasób 259 resource, stock, supply
pacz|-ka 1 packet; parcel; group of friends <paka ~DIM:fn
o-|granicz|-ać 10 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf #||keep …ing
lew|-o 14 left (w lewo: to the left) <lewy
sięgać 101 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 739 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 14 opposite, contrast <przeciwny ~SFX:stwo
medycyna 5 medicine (the science)
za-|rejestr|-ować 11 to register, to record; (się) to register, to sign up <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 14 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
po-|w-|sta|-ły 54 that has arisen, formed, resulting <powstać #|||…-ed
Szczecin 232 Szczecin (a port city)
przy-|gotow|-ywać 84 to prepare, to get ready; (się) to get ready, to prepare (for: do, na) <przygotować =przygotować ~ASP:ipf
motyw 4 motive; motif, theme
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
muzułmanin 211 Muslim
rasa 5 race (of people); breed
wada 32 fault, defect, drawback
ruszać 10 to set off, to start; to move, to touch; (się) to move, to stir <ruszyć =ruszyć
na-|ucza|-nie 3 teaching <nauczać ~NOM:vn
piękn|-o 14 beauty <piękny
uniknąć 314 to avoid, to escape =unikać
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
głup|-ota 21 stupidity, foolishness <głupi
moda 107 fashion
wnętrze 73 interior, inside
izba 5 chamber, house (of parliament); room
wier|-ny 6 faithful, loyal <wiara ~ADJ:ny
ostatecz|-ny 6 final, ultimate <ostatek ~ADJ:ny #the last
obaw|-a 5 fear, concern <obawiać
za-|proponować 11 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 244 finance, finances
z-|bliż|-ać 16 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf #||keep …ing
realny 6 real, actual; realistic, feasible
spodnie 205 trousers
pieprz|-yć 94 to screw; to talk rubbish (both vulgar); to pepper <pieprz #|(verb)
widz 100 viewer, spectator <widzieć
mucha 137 fly (an insect); bow tie
dostarczać 10 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 135 to catch, to grab; (się) to grab hold (of: za); to get caught <łapać =łapać ~ASP:pf
s-|podobać 64 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 28 pension, retirement <emeryt #|-ure
infra-|struktur|-a 28 infrastructure <struktura #below
fałsz|-ywy 45 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 11 to complicate; (się) to get complicated <komplikować =komplikować ~ASP:pf
wydarzyć 109 (się) to happen, to occur =wydarzać
podziać 881 to mislay; (się) to get to, to vanish =podziewać
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 27 editor, journalist <redagować #|one who
aborcja 2 abortion
aspekt 9 aspect
książę 755 prince, duke
Brazylia 44 Brazil
show 954 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
wyrazić 131 to express; (się) to express oneself, to put it (well, badly) =wyrażać
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
trening 13 training, practice, workout <trenować
akt 416 act; (birth) certificate; nude (in art)
cień 139 shadow, shade
za-|blok|-ować 11 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 259 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 6 artificial, fake, false <sztuka ~ADJ:ny
grafika 24 graphics, graphic art; print
po-|szuk|-iwać 127 to search for, to seek <poszukać ~ASP:ipf
do-|czekać 96 to live to see; (się) to wait and finally get <czekać #as far as
Holandia 44 the Netherlands, Holland
za-|trud|-n|-ić 37 to employ, to hire, to take on; (się) to take a job <trudnić =zatrudniać #done
dostarczyć 15 to deliver, to supply, to provide =dostarczać
u-|trat|-a 21 loss <utracić ~NOM:zero
powyż|-szy 152 the above, given above <powyżej #|of …
gen 4 gene
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 1 bathroom <łaźnia ~DIM:fn
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
kłopot 9 trouble, problem
słyn|-ny 6 famous, renowned <słynąć ~ADJ:ny
placówka 1 institution, facility; (diplomatic) post
info 52 info <informacja
Grzegorz 100 a man’s name
kontrakt 9 contract
Lublin 232 Lublin (a city in eastern Poland)
wiersz 57 poem, verse; line (of text)
pizza 26 pizza
Korea 2 Korea
publikować 12 to publish =opublikować
filozofia 2 philosophy
po-|roz-|mawi|-ać 96 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 28 letter (of the alphabet)
dziki 676 wild, savage
nóż 816 knife
Turcja 44 Turkey
kryt|-yk 17 critic, reviewer <krytyka
kula 83 ball (sphere); bullet; crutch
kieszeń 123 pocket
szlak 13 trail, route
butelka 1 bottle
znacz|-ący 19 significant, meaningful <znaczyć ~PART:acy #mean
wy-|tłumacz|-yć 15 to explain, to account for; (się) to explain oneself, to make excuses <tłumaczyć =tłumaczyć ~ASP:pf
trend 31 trend
strój 111 outfit, dress, costume
jesień 123 autumn
bzdura 28 nonsense, rubbish
anioł 587 angel
ciepł|-o 120 warmth, heat <ciepły
branża 26 industry, line of business
faza 5 phase, stage
czyn 4 act, deed, action
baba 5 (often rude) woman, old woman
burza 26 storm, thunderstorm
litera|-cki 7 literary <literat ~ADJ:ski
biskup 49 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 798 (się) to pray =pomodlić
żal 68 regret, sorrow; grudge
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
Marcin 62 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 5 gate, gateway
pan|-n|-a 245 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 21 mark, score; (diplomatic) note
potęż|-ny 6 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
koło 486 wheel; circle
pod-|kreślać 10 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 1 princess <książę ~SFX:fem
arab|-ski 7 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
ob-|rażać 10 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 141 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 54 constant, continuous <ciągnąć #|…-ed
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
Syria 44 Syria
kolekcja 2 collection
cytat 9 quotation, quote <cytować
po-|żar 29 fire, blaze <żar #all over
o-|tocz|-enie 3 surroundings <otoczyć ~NOM:vn
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 25 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 25 meal <posilić ~NOM:ek
ciasto 627 cake; dough, pastry
barwa 5 colour, shade; tone (of a voice)
pasażer 116 passenger
prezyden|-cki 7 presidential <prezydent ~ADJ:ski
duma 5 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
królew|-ski 7 royal, king’s <król ~ADJ:ski #king|of …
nastrój 111 mood, atmosphere <nastroić
autor|-ka 1 author (a woman) <autor ~SFX:fem
departament 9 department (of a ministry)
odwiedzać 10 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 77 laughter, laugh <śmiać
przygoda 107 adventure
kąt 169 corner; angle
wirus 178 virus
propaganda 32 propaganda
szok 13 shock
legenda 32 legend; key (to a map)
tempo 14 pace, speed, tempo
laska 1 walking stick, cane; babe (slang)
wy-|stąp|-ienie 3 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 3 education (what one has) <wykształcić ~NOM:vn
dama 5 lady; queen (in cards)
badać 10 to study, to research; to examine =zbadać
islam 4 Islam
kupa 5 heap, pile; poo
Kanada 468 Canada
gwałt 9 rape; violence
autor|-stwo 14 authorship <autor ~SFX:stwo
z-|rezygnować 11 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 3 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 3 statement, assertion <stwierdzić ~NOM:vn
maska 1 mask; bonnet (of a car)
wy-|obraż|-ać 10 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf #||keep …ing
wy-|jaśn|-iać 10 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <wyjaśnić =wyjaśnić ~ASP:ipf #||keep …ing
mają|-tek 25 property, estate, fortune <mieć ~NOM:ek
chłop 622 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 51 small town <miasto ~DIM:fn
wieża 26 tower; rook (in chess)
za-|mieszkać 34 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 3 employment <zatrudnić ~NOM:vn
szary 148 grey; drab, ordinary
za-|chęc|-ać 10 to encourage <zachęcić =zachęcić ~ASP:ipf #||keep …ing
dziewięć 305 nine
pokład 31 deck; (na pokładzie) on board; (coal) seam
pozwol|-enie 3 permission, permit <pozwolić ~NOM:vn
trafiać 16 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) <trafić =trafić
świeży 1015 fresh, recent
godny 6 worthy, dignified
defini|-cja 2 definition <definiować ~INTL:cja
ciśn|-ienie 3 pressure, blood pressure <cisnąć ~NOM:vn
okropny 6 terrible, awful, horrible
u-|ciecz|-ka 1 escape, flight <uciec ~NOM:ek
ekonomia 2 economics
u-|jawn|-ić 37 to reveal, to disclose; (się) to come to light, to show itself <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 33 officer (of the police or a similar service) <funkcja
grzech 77 sin
Stanisław 62 a first name
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 6 exact, precise; thorough
koncepcja 2 concept, idea, plan
za-|groz|-ić 131 to threaten, to endanger <grozić =zagrażać
unikać 10 to avoid <uniknąć =uniknąć
do-|rosnąć 661 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 7 Christian <chrześcijanin ~ADJ:ski
turysta 41 tourist
ton 4 tone, note
szczery 997 sincere, honest, frank
dwór 74 manor house; court; (na dworze) outside
zastanowić 576 to make (someone) think; (się) to think over =zastanawiać
nie-|spodzi|-anka 1 surprise <spodziewać ~NOM:ek #not
załoga 246 crew, staff, workforce
kompleks 4 complex
po-|zbyć 898 (się) to get rid of <zbyć =pozbywać #done
Józef 62 a first name
prokurat|-ura 28 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 162 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 246 floor
klatka 1 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
emi|-sja 2 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 2 coalition
marzyć 140 to dream (of: o), daydream
złodziej 1140 thief
bateria 2 battery; mixer tap
wzrok 13 eyesight, sight; gaze
front 9 front, front line
u-|czyn|-ić 108 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 568 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
wy-|jaśn|-ienie 3 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 14 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
u-|ruch|-om|-ić 42 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 25 thread, plot, strand
toczyć 94 to roll; to wage (war); (się) to go on =potoczyć
róg 220 corner; horn
krąg 489 circle, ring
temat|-yka 24 subject matter, themes <temat ~INTL:yka
terapia 2 therapy, treatment
miliard 504 billion (a thousand million)
za-|plan|-ować 11 to plan <planować =planować ~ASP:pf
chrześcijanin 150 a Christian
podejrz|-any 0 suspicious, suspect <podejrzewać ~PART:ny
rekord 31 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 3 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 51 egg <jajo ~DIM:fn
piętro 197 floor, storey
depresja 2 depression
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
grec|-ki 7 Greek <Grecja ~ADJ:ski
Franciszek 82 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 43 television set, TV <telewizja #|thing that
kradz|-ież 92 theft, stealing <kraść #|(noun)
honor 29 honour
autor|-ski 7 author’s, copyright; original <autor ~ADJ:ski
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 469 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
do-|wód|-ca 46 commander <dowodzić ~SFX:agent
ufać 101 to trust =zaufać
lokaliz|-acja 2 location, site; locating <lokalizować ~INTL:cja
msza 161 mass (in church)
metal 66 metal; heavy-metal fan (slang)
nadzór 74 supervision, oversight
przeć 908 to push, to press (for: do)
za-|pach 77 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
prezent|-acja 2 presentation <prezentować ~INTL:cja
charakteryst|-yczny 6 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 28 final secondary-school exam
o-|garnąć 95 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <garnąć =ogarniać #all around|gather
od-|nies|-ienie 3 reference <odnieść ~NOM:vn
kibic 106 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 733 several dozen (20 to 99) <kilka
trzeć 462 to rub, to grate =zetrzeć
chemia 2 chemistry; chemicals; (informal) chemo
ocean 4 ocean
targ 13 market; (in the plural) trade fair
o-|kreślić 50 to define, to describe, to determine <kreślić =określać #around
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
kongres 4 congress, convention
dziura 28 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 36 power station, power plant <elektryczny ~SFX:place
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
bar 29 bar, snack bar
dol|-ina 5 valley <dół #|(noun)
szkoda 107 a pity, a shame (szkoda, że …); harm, damage
kapitał 48 capital (money)
adwokat 35 lawyer, barrister
płac|-a 26 pay, wages, salary <płacić
rzeczyw|-isty 113 real, actual <rzecz #|(adjective)
inteligent|-ny 6 intelligent, clever <inteligencja ~ADJ:ny
runda 32 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 119 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 1 dress <suknia ~DIM:fn
dekada 32 decade
regul|-acja 2 regulation, adjustment <regulować ~INTL:cja
Jerzy 437 a first name
rejestr 29 register, record
komplet|-ny 6 complete, total <komplet ~ADJ:ny
obiet|-nica 26 promise <obiecać #|thing
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 780 tear, teardrop
po-|mieszcz|-enie 3 room, space <pomieścić ~NOM:vn
cmentarz 57 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 2 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 2 substance
u-|bez-|piecz|-enie 3 insurance <ubezpieczyć ~NOM:vn
skupiać 101 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 84 to carry out, to make; to accomplish; (się) to take place, to come about <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
plik 13 (computer) file; bundle, wad
rejestr|-acja 2 registration; reception (at a clinic) <rejestrować ~INTL:cja
mila 83 mile
cierp|-ienie 3 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 3 assurance <zapewnić ~NOM:vn
u-|woln|-ić 37 to free, to release; (się) to free oneself, to get rid (of: od) <wolny =uwalniać ~VRB:ić #make|free
dług 13 debt
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 27 (film, theatre) director
sekretarz 33 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 10 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 37 to make available, to share <dostępny =udostępniać ~VRB:ić #make
powtórzyć 15 to repeat; to revise (for a test); (się) to happen again; to repeat oneself =powtarzać
prze-|kracz|-ać 10 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf #||keep …ing
wy-|bit|-ny 6 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 2 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 115 Rome
piekło 322 hell
malować 12 to paint; (się) to put on make-up; to show (on somebody’s face: na) =namalować
willa 83 villa, detached house
z-|więk|-sz|-ać 10 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 5 layer; (social) class
za-|prezentować 11 to present, to show <prezentować =prezentować ~ASP:pf
licencja 2 licence
spojrz|-enie 3 look, glance <spojrzeć ~NOM:vn
parafia 2 parish
pas|-ek 20 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 672 twenty
morder|-ca 46 murderer, killer <mordować ~SFX:agent
urocz|-y 19 charming, lovely <urok
suchy 369 dry
za-|akceptować 11 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 281 to congratulate =pogratulować
świadomy 0 aware, conscious; deliberate
o-|drob|-ina 5 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
o-|prac|-ować 11 to work out, to develop, to draw up <pracować =opracowywać #all around
z-|god|-ny 6 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 212 pig; swine (a person)
po-|łoż|-enie 3 location, position <położyć ~NOM:vn
kół|-ko 51 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
reagować 47 to react, to respond (to: na) =zareagować
Mateusz 106 a first name
Egipt 213 Egypt
brzuch 198 stomach, belly
danie 3 dish, course (of a meal)
zapas 4 supply, stock, reserve
walić 235 to bang, to hit; (się) to collapse =walnąć
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
cen|-ny 6 valuable, precious <cena ~ADJ:ny
technikum 61 technical secondary school
język|-owy 0 language-, linguistic <język ~ADJ:owy
eksperyment 9 experiment
ulec 310 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
o-|cen|-ić 108 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 42 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <łatwy =załatwiać ~VRB:ić #make
tył|-ek 20 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 32 counter (in a shop)
interpret|-acja 2 interpretation <interpretować ~INTL:cja
mem 4 meme
katolik 17 Catholic (a person)
zdolny 6 able, gifted; capable (of: do)
uderz|-enie 3 blow, hit, stroke <uderzyć ~NOM:vn
zdoby|-wać 10 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) <zdobyć =zdobyć ~ASP:ipf #|keep …ing
dramat 9 drama; tragedy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
z-|woln|-ienie 3 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 82 uncle <wuj #|little, fondly
głód 86 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 951 senator <senat #|one who
łeb 777 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
spór 74 dispute, argument <spierać
krzywda 32 harm, wrong, injustice
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 1 two, number two; pair <dwa #|thing
węgier|-ski 7 Hungarian <Węgier ~ADJ:ski
autostrada 32 motorway
za-|angażować 11 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
przyjaźń 123 friendship
frank 55 franc
strzał 48 shot <strzelić
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
prze-|rwać 143 to interrupt, to break off, to stop <rwać =przerywać #through
od-|wołać 34 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
plot|-ka 1 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 1040 beloved, favourite <kochać ~PART:ny #done
s-|pytać 34 to ask <pytać =pytać #done
potencjał 48 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 3 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 96 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 11 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
samot|-ny 6 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 12 to ignore =zignorować
tęsknić 363 to miss, to long (for: za) =zatęsknić
zegar|-ek 20 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce; (się) to fall, to go down <niski =obniżać ~VRB:ić #make|low
singiel 958 single person; single (record)
lis 365 fox; sly person
z-|głasz|-ać 10 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf #||keep …ing
słychać 23 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 19 children’s, child’s; childlike <dziecko
róża 26 rose
wilk 55 wolf
senat 9 senate, upper house of parliament
do-|cen|-iać 10 to appreciate, to value <docenić =docenić ~ASP:ipf #||keep …ing
drewno 295 wood, timber
stres 4 stress
za-|burz|-enie 3 disorder <zaburzyć ~NOM:vn
mazowie|-cki 7 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 53 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 5 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 7 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
cal 149 inch
sumienie 3 conscience
po-|starać 357 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 3 equipment <wyposażyć ~NOM:vn
komiks 4 comic, comic book
kobiec|-y 19 feminine, female, women’s <kobieta
remont 9 renovation, repairs, redecorating
kwalifik|-acja 2 qualification <kwalifikować ~INTL:cja
poeta 98 poet
dystans 177 distance; detachment, reserve
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 3 birth <urodzić ~NOM:vn
obiecać 133 to promise =obiecywać
Wojciech 100 a first name
oblicze 823 face (literary); (w obliczu) in the face of
z-|dążyć 455 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 16 to beg, to implore
do-|jś|-cie 40 access, approach <dojść ~NOM:vn
u-|kry|-cie 40 hiding, concealment <ukryć ~NOM:vn
okręt 9 ship, warship
banda 32 gang, bunch
Mikołaj 482 a man’s name; Santa Claus
federacja 2 federation
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 28 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Czechy 93 the Czech Republic, Czechia; Bohemia
Francuz 49 Frenchman <Francja
korzeń 139 root
po-|z-|o-|staw|-ić 42 to leave, to leave behind <zostawić =pozostawiać #behind
moralny 6 moral
lokal 66 premises; bar, restaurant
oper|-ator 27 operator (of a machine, a camera, a network) <operować #|one who
za-|rządz|-ać 10 to manage, to run; to order <zarządzić ~ASP:ipf #||keep …ing
postrzegać 10 to perceive, to see (as: jako) <postrzec =postrzec
terror|-ysta 41 terrorist <terror ~INTL:ista
u-|grup|-owanie 3 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 2 review (of a book, a film)
pasja 2 passion
u-|ży|-tek 25 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 3 requirement <wymagać ~NOM:vn
domagać 101 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
sam|-o-|dziel|-ny 6 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 1103 to run out, to be missing <braknąć =brakować
dar 29 gift; talent
przy-|czyn|-ić 225 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 1020 bag
Gdynia 429 Gdynia (a port city)
obydwa 826 both <dwa
do-|tykać 10 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 3 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 235 to praise; (się) to boast, to show off =pochwalić
korporacja 2 corporation, large company
echo 278 echo
kolor|-owy 45 colourful, coloured <kolor ~ADJ:owy
taśma 5 tape, band; (conveyor) belt
prze-|wid|-ywać 84 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
bad|-awczy 19 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 24 epoch, era, age
róż|-owy 45 pink <róża ~ADJ:owy
prze-|szkod|-a 107 obstacle, hindrance <przeszkodzić ~NOM:zero
kosmos 4 outer space, cosmos
akademi|-cki 7 academic, university <akademia ~ADJ:ski
przeciętny 6 average, ordinary, mediocre
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
fabuła 119 plot, story (of a film or book)
referendum 61 referendum
inspir|-acja 2 inspiration <inspirować ~INTL:cja
Bydgoszcz 618 Bydgoszcz (a city in Poland)
magia 2 magic
wy-|woł|-ywać 84 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 10 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 357 to manage (to do something)
serwer 43 server (computer)
toler|-ancja 2 tolerance <tolerować ~INTL:cja
Białystok 598 Białystok (a city in eastern Poland)
biblia 2 the Bible
żałos|-ny 180 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 2 closing down, liquidation, removal <likwidować ~INTL:cja
końc|-owy 0 final, closing <koniec ~ADJ:owy
sól 970 salt
za-|łoż|-yciel 87 founder <założyć ~SFX:agent
za-|prosz|-enie 3 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 11 to design, to plan <projektować =projektować ~ASP:pf
szyja 192 neck
równ|-ość 8 equality <równy ~SFX:osc
elita 21 elite
z-|muszać 10 to force, to make (someone do something); (się) to force oneself (to: do) <zmusić =zmusić ~ASP:ipf
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 82 marshal; speaker (of parliament)
polec|-enie 3 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
doba 216 24 hours, day and night; era
po-|czuć 154 to feel, to sense; to smell; (się) to feel, to start to feel (well, tired) <czuć =czuć ~ASP:pf
wy-|różn|-iać 10 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-enie 3 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 2 ideology
dieta 21 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
zbior|-nik 18 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 3 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 3 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 805 username, (online) nickname
olej 839 oil (for cooking, for an engine)
debil 87 (insulting) moron, idiot
start|-ować 47 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 2 update, updating <aktualizować ~INTL:cja
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 30 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 40 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 10 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 16 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
częsty 113 frequent, common
pra|-nie 3 laundry, washing <prać ~NOM:vn
kiepski 7 lousy, poor, bad
Karol 100 a man’s name
delikatny 6 delicate, gentle
osobny 0 separate
u-|kraść 553 to steal <kraść =kraść ~ASP:pf
świąt|-ynia 212 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 10 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 26 the left (in politics) <lewy #|thing
gala 83 gala, awards ceremony
nud|-ny 6 boring, dull <nuda ~ADJ:ny
masło 276 butter
mit 9 myth
u-|stanowić 174 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
logika 24 logic
rocz|-ek 929 first birthday; a year old <rok ~DIM:m
miecz 57 sword
rol|-nicz|-y 19 agricultural, farming <rolnik
szkod|-liwy 45 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
kalendarz 57 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
mina 5 expression, face; mine (explosive)
sam|-o-|rząd 31 local government, self-government <rząd ~CMP:compound #self||government
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 36 imagination <wyobrazić #||(noun)
wstydz|-ić 381 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
przysięgać 22 to swear, to vow <przysiąc =przysiąc
rakieta 21 rocket, missile; (tennis) racket
interwen|-cja 2 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 1 entertainment, fun, pastime <rozrywać ~NOM:ek
za-|stosować 11 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
rock 18 rock (music)
nie-|bez-|piecz|-eństwo 14 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
za-|ofer|-ować 11 to offer <oferować =oferować ~ASP:pf
podejrzewać 10 to suspect
redak|-cja 2 editorial office, editors; editing <redagować ~INTL:cja
zatoka 24 bay, gulf; sinus
sława 5 fame; celebrity
imperium 61 empire
Donald 195 a man’s name
pod-|kreślić 50 to emphasise, to stress; to underline <kreślić =podkreślać #under
tajemn|-icz|-y 19 mysterious <tajemnica
radzie|-cki 7 Soviet <rada ~ADJ:ski #council
agresja 2 aggression
po-|mor|-ski 7 of Pomerania, Pomeranian <Pomorze ~ADJ:ski #along|sea
Toruń 537 Toruń (a city)
morda 32 muzzle, snout; gob (rude)
obchód 86 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 46 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 40 back (of a chair); support <oprzeć ~NOM:vn
o-|kręg 13 district; (electoral) constituency <krąg #around
ginąć 470 to perish, to be killed; to get lost =zginąć
cywilizacja 2 civilisation
transmi|-sja 2 broadcast, transmission <transmitować ~INTL:cja
reprezent|-ant 35 representative; (national) team player <reprezentować #|one who
sław|-ny 6 famous <sława ~ADJ:ny
obiec|-ywać 513 to promise <obiecać =obiecać ~ASP:ipf
prze-|widzieć 916 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 5 alternative
za-|baw|-ka 1 toy <zabawa #||thing
kumpel 760 mate, pal
zajebisty 88 fucking great (vulgar, very common in slang)
za-|twierdzić 53 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 28 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 33 farmer; host, landlord
minimum 61 minimum, at least
personel 66 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 3 demand <żądać ~NOM:vn
mijać 10 to pass, go by; (się) to pass each other, to just miss each other <minąć =minąć
kopia 2 copy
szafa 5 wardrobe, cupboard
arena 5 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
pań|-ski 7 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 106 a first name
o-|siągać 10 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 3 report, account <sprawa ~CMP:compound #matter||give
po-|wołać 34 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
do-|staw|-ca 46 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 21 a first name
ego 52 ego
Hitler 116 Hitler
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
po-|przeć 166 to support, to back <przeć =popierać #along
prze-|słucha|-nie 3 interrogation, hearing; audition <przesłuchać ~NOM:vn
o-|puszczać 10 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <opuścić =opuścić ~ASP:ipf
nastolatek 274 teenager
era 28 era, age
u-|szkodz|-enie 3 damage <uszkodzić ~NOM:vn
kryterium 61 criterion
we-|zwa|-nie 3 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 84 to compare <porównać =porównać ~ASP:ipf
smak|-ować 47 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 100 a first name
architekt|-ura 28 architecture <architekt #|-ure
papieros 70 cigarette <papier
por 43 pore (in the skin); leek
wesel|-e 73 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 654 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 44 Ireland
tabletka 1 tablet, pill
sowiecki 7 Soviet (often disapproving)
motyw|-acja 2 motivation <motywować ~INTL:cja
chmura 28 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 66 scandal, outrage
zamknię|-cie 40 closing, closure <zamknąć ~NOM:vn
archiwum 61 archive, archives
dominować 47 to dominate, to prevail =zdominować
laptop 178 laptop
rzadki 199 rare; thin, runny, sparse
kraść 751 to steal =ukraść
cud|-o 638 a marvel, a beauty <cud
za-|bronić 108 to forbid, to ban <bronić =zabraniać #shut
zaleta 21 advantage, virtue, good point
prawd|-o-|podob|-ny 6 probable, likely <prawda ~CMP:compound #truth||like
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
gardło 120 throat
o-|skarż|-ony 526 the accused, defendant <oskarżyć ~PART:ny
pierścień 139 ring
prysznic 906 shower (in a bathroom)
poezja 2 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
strzel|-ić 50 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 32 a woman’s name
lustro 197 mirror
inteligencja 2 intelligence; intelligentsia
awans 177 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 6 critical <krytyka ~ADJ:ny
u-|kończ|-yć 15 to finish, to complete <kończyć =kończyć #done
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 32 poverty; trouble
smutek 25 sadness, sorrow
Tadeusz 106 a man’s name
łapać 217 to catch, to grab; (się) to grab hold (of: za); to get caught =złapać
mobilny 6 mobile
biologia 2 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
studium 61 study (of a subject); training college
absolwent 35 graduate, former student
wy-|starcz|-ający 19 sufficient <wystarczać ~PART:acy
łaska 24 grace, mercy, favour
sond|-aż 81 opinion poll, survey <sondować #|-age
z-|nikać 16 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 52 anime (Japanese animation)
sojusz 480 alliance
s-|tar|-cie 40 clash <zetrzeć ~NOM:vn #together
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny #church|of …
pożycz|-ka 1 loan <pożyczyć ~NOM:ek
warzywo 14 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 162 negotiations, talks <negocjować #|-tion
indyj|-ski 7 Indian (of India) <Indie ~ADJ:ski
ob-|raz|-a 5 insult, offence <obrazić ~NOM:zero
wdzięcz|-ny 6 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
pierwot|-ny 6 original, primary; primeval <pierwszy ~ADJ:ny
koszula 83 shirt
nie-|wol|-nik 17 slave <niewola ~SFX:nik
przeraż|-ający 19 terrifying <przerażać ~PART:acy
kolumna 5 column; loudspeaker
szkodz|-ić 233 to harm, to be bad for <szkoda =zaszkodzić #harm|(verb)
rad|-ny 193 councillor <rada ~ADJ:ny #council
po-|gadać 96 to have a chat <gadać =gadać #a while
szczegół|-owy 45 detailed <szczegół ~ADJ:owy
gang 13 gang
zł|-ość 8 anger, spite <zły ~SFX:osc
zagadnienie 3 issue, question, problem
słuszny 6 right, fair, justified
transakcja 2 transaction, deal
wy-|budować 11 to build, to construct <budować =budować #done
Portugalia 44 Portugal
wyraź|-ny 6 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 254 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 10 to surround <otoczyć =otoczyć ~ASP:ipf
trój|-ka 1 three, number three; group of three <trzy #|thing
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 3 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 891 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 84 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 3 compensation, damages <szkoda #un-|harm
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
żądać 10 to demand =zażądać
liść 770 leaf
atrakc|-yjny 6 attractive <atrakcja ~INTL:yjny
ścigać 10 to chase, to pursue; (się) to race
skarga 59 complaint
dziesiąt|-ka 1 ten, number ten; (plural) dozens <dziesięć #|thing
chuj|-owy 0 shitty, crap (vulgar) <chuj ~ADJ:owy
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produk|-ować 11 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 7 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 1 cube; ankle; dice <kość ~DIM:fn
sfera 28 sphere, area
trag|-iczny 6 tragic <tragedia ~INTL:yczny
pieśń 867 song (solemn or traditional), hymn
grosz 57 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 3 study, paper; working out <opracować ~NOM:vn
Edward 195 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 2 competence, skill; powers (in the plural)
głos|-ić 275 to proclaim, to preach <głos #|(verb)
olbrzym|-i 58 huge, gigantic <olbrzym
dyskutować 12 to discuss, to debate =przedyskutować
wielkopols|-ki 7 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
Stefan 62 a man’s name
towarzysz 33 companion; comrade
wład|-ca 46 ruler, sovereign <władać ~SFX:agent
zlec|-enie 3 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 3 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 2 integration <integrować ~INTL:cja
Ukrain|-iec 153 Ukrainian (a man) <Ukraina ~SFX:inhab
z-|walcz|-ać 10 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf #||keep …ing
kolonia 2 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 59 a woman’s name
gol 279 goal (in sport)
męcz|-yć 94 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 3 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 42 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 2 orientation; sense of direction <orientować ~INTL:cja
centrala 83 headquarters, head office; switchboard
łańcuch 198 chain
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 2 pressure
Argentyna 122 Argentina
turyst|-yka 24 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 261 tribe
Rafał 191 a man’s name
sprzątać 10 to clean, to tidy up, to clear away =posprzątać
brzydki 199 ugly; nasty, bad
Iran 115 Iran
legia 2 legion (as in the French Foreign Legion)
u-|czc|-iwy 45 honest, fair <uczcić #||(adjective)
konwencja 2 convention
wy-|puścić 99 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 6 hungry <głód ~ADJ:ny
aktor|-ka 1 actress <aktor ~SFX:fem
u-|szkodz|-ić 53 to damage, to injure <szkodzić =uszkadzać #done
ze-|psuć 104 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
pod-|sum|-owa|-nie 3 summary <podsumować ~NOM:vn
dążyć 218 to strive (for: do), to aim (at: do)
chwał|-a 119 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
rozum 4 reason, mind, intellect
za-|trud|-n|-iać 10 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 2 discrimination <dyskryminować ~INTL:cja
z-|badać 34 to examine, to investigate, to test <badać =badać ~ASP:pf
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 220 threshold, doorstep
sport|-owiec 102 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
legalny 6 legal, lawful
totalny 0 total, complete
liberal|-ny 6 liberal <liberał ~ADJ:ny
ambasador 417 ambassador
Dania 44 Denmark
Irak 230 Iraq
obręb 4 area, bounds; (w obrębie) within
metro 265 underground, metro
korytarz 57 corridor, hallway
grzyb 365 mushroom, fungus
od-|czuwać 10 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 3 expression <wyrazić ~NOM:vn
brud|-ny 6 dirty <brud ~ADJ:ny
za-|tytuł|-ować 56 to title, to give a title to <tytułować =tytułować ~ASP:pf
bój 111 battle, combat
cola 2 cola
do-|puścić 99 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 68 privilege
cen|-ić 619 to value, to think highly of <cena #|(verb)
gór|-ski 7 mountain-, of the mountains <góra ~ADJ:ski
pop 4 pop (music)
za-|wiesić 114 to hang up; to suspend; (się) to freeze, to hang (of a computer) <wieszać =zawieszać #for keeps
po-|pełn|-iać 10 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf #||keep …ing
portret 9 portrait
we-|zwać 143 to summon, to call <zwać =wzywać #up
junior 27 junior (in sport or a firm)
kontynent 9 continent
Mariusz 106 a man’s name
Tom 62 a man’s name
instal|-acja 2 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
puścić 99 to let go, to release; to play (music) =puszczać
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
o-|płacać 10 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 1 a first name
paznokieć 494 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 6 lovely, pretty
kuzyn 49 cousin
za-|mieścić 99 to publish, to post, to place <mieścić =zamieszczać #to a place
za-|liczać 10 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 414 to punish <karać =karać ~ASP:pf
wykonaw|-ca 46 performer; contractor <wykonać ~SFX:agent
Antoni 588 a man’s name
po-|równ|-ać 34 to compare <równać =porównywać #done
ob-|sług|-iwać 127 to serve (customers); to operate (a machine); (się) to serve oneself, to help oneself <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 20 sack, bag <wór ~DIM:m
na-|rusz|-enie 3 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 61 laboratory, lab
dot|-acja 2 subsidy, grant <dotować ~INTL:cja
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
waluta 21 currency
Ida 32 a woman’s name
domena 5 domain, field; (internet) domain
gest 79 gesture
oś 851 axis; axle
gust 706 taste (what one likes)
ropa 5 crude oil, petroleum; pus
po-|dziwiać 10 to admire <dziwić #(faded)|wonder
wóz|-ek 20 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
komun|-ista 41 communist <komunizm ~INTL:ista
o-|pan|-ować 11 to bring under control; to master (a skill); (się) to control oneself, to calm down <panować =opanowywać #all over|master
chęt|-ny 6 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 89 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
potwór 896 monster
ob-|wód 86 circumference; circuit; district <obwodzić ~NOM:zero
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 21 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 40 takeover; excitement <przejąć ~NOM:vn
przed|-ni 58 front, at the front <przód #|(adjective)
zdrad|-a 32 betrayal, treason; infidelity <zdradzić
łódz|-ki 7 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 3 arrest <aresztować ~NOM:vn
wisieć 1069 to hang
wz-|górz|-e 73 hill <góra #up
Litwa 122 Lithuania
u-|zbro|-ić 142 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
van 70 van, people carrier
końc|-ówka 1 ending, final part; tip <końcowy
sprawiedliwy 45 just, fair
ankieta 21 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 21 fleet
docierać 16 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 280 Rzeszów (a city in Poland)
marynar|-ka 1 jacket (of a suit); navy <marynarz #|thing
nerw 4 nerve
pieszy 152 walking, on foot; pedestrian
kult 9 cult, worship
intencja 2 intention
bieżący 19 current; running (water)
wygod|-ny 6 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 152 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 3 pollution <zanieczyścić ~NOM:vn
Katarzyna 5 a first name
warta 21 guard, guard duty
piln|-ować 12 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 147 to gather, to collect; (się) to gather; to pile up <gromada =zgromadzić #|(verb)
od-|woła|-nie 3 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 2 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 311 Opole (a city)
kopać 217 to dig; to kick =wykopać
czekolada 32 chocolate
naczynie 3 dish, vessel, container
po-|lecieć 401 to fly, to go by plane; to rush off <lecieć =lecieć #off
u-|sta|-l|-enie 3 finding, arrangement <ustalić ~NOM:vn
makijaż 81 make-up
z-|gromadz|-ić 53 to gather, to collect, to assemble; (się) to gather, to assemble; to pile up <gromadzić =gromadzić ~ASP:pf
filtr 297 filter
s-|kraj|-ny 6 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready; (się) to get (oneself) ready =przyszykować
za-|pal|-enie 3 inflammation <zapalić ~NOM:vn #starting|burn
Szwajcaria 44 Switzerland
spektakl 66 performance, show, play
nagły 155 sudden, urgent
tendencja 2 tendency, trend
wy-|buchnąć 1083 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 138 girl (literary); (plural) girls
trawa 5 grass
randka 1 date (a romantic meeting)
wart|-ości|-owy 45 valuable <wartość ~ADJ:owy
orzeł 845 eagle; (orzeł czy reszka) heads
Zbigniew 62 a man’s name
świade|-ctwo 14 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 7 Mexican <Meksyk ~ADJ:ski
figura 28 figure, shape; statue; chess piece
ćwiczyć 94 to practise, to exercise, to train =poćwiczyć
mięsień 503 muscle <mięso
Bruksela 44 Brussels
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
antena 5 aerial, antenna; (na antenie) on air
po-|z-|o-|staw|-iać 10 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf #||||keep …ing
toaleta 21 toilet
mokry 148 wet
nagi 242 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 45 raw; strict, severe, harsh
łapa 5 paw; hand, mitt (informal)
gubernator 27 governor
inwest|-or 27 investor <inwestować #|one who
rezygn|-acja 2 resignation, giving up <rezygnować ~INTL:cja
krawędź 377 edge, brink
praw|-ica 26 the right (in politics) <prawy #|thing
kancelaria 2 law firm, office; chancellery
za-|liczyć 15 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
ś-|cis|-ły 388 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 44 Norway
konsum|-ent 35 consumer <konsumować #|one who
gwaranc|-ja 2 guarantee, warranty <gwarantować #|(noun)
deska 1 board, plank
izrael|-ski 7 Israeli <Izrael ~ADJ:ski
stara|-nie 3 effort <starać ~NOM:vn
smok 55 dragon
z-|nies|-ienie 3 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
od-|dych|-ać 16 to breathe <dech =odetchnąć #(faded)||(verb)
ambasada 32 embassy
Ryszard 195 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 26 town house, old block of flats <kamień #|thing
generacja 2 generation
polka 1 polka (the dance)
tabela 83 table (of data), chart
wy-|płat|-a 21 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 3 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
kij 202 stick, pole
klinika 24 clinic, teaching hospital
Olsztyn 232 Olsztyn (a city in north-east Poland)
ulegać 16 to give in, to yield; to undergo <ulec =ulec
Kazimierz 482 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 66 appeal; assembly, roll call
piłk|-ar|-ski 7 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
Aleksander 331 a man’s name
traktowa|-nie 3 treatment <traktować ~NOM:vn
zupa 5 soup
za-|mieszk|-iwać 127 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 112 cow
duch|-owy 0 spiritual <duch ~ADJ:owy
transfer 29 transfer
kilkaset 734 several hundred <kilka
Sara 28 a woman’s name
cenzura 28 censorship
radykalny 6 radical, drastic
lek|-ar|-ski 7 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 59 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
zabytek 25 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
lubel|-ski 7 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 62 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dziwka 1 whore (vulgar)
dyscyplina 5 discipline; branch (of sport, science)
prze-|nies|-ienie 3 transfer <przenieść ~NOM:vn
wy-|twarzać 10 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
suka 24 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 26 cellar, basement <piwo #|thing
dystrybu|-cja 2 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 45 disgusting, revolting <obrzydzić ~ADJ:liwy
ciekaw|-ost|-ka 1 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
rzesza 26 crowd, throng, masses; (Rzesza) Reich
Joanna 5 a first name
z-|włok|-a 24 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
marketing 13 marketing
komenda 32 command; police headquarters
troska 24 care, concern, worry
okup|-acja 2 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 19 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 3 vocation, calling; call-up <powołać ~NOM:vn
ob-|alić 50 to overthrow, topple; to refute <walić =obalać #over|knock down
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
Rumunia 44 Romania
miękki 199 soft
lew 768 lion
Słowacja 44 Slovakia
śmierdzieć 1013 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 5 window pane, sheet of glass
Małgorzata 21 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 6 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 33 genius
płuco 278 lung
pod-|wyż|-ka 1 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
po-|rwać 143 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
od-|set|-ek 20 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
polecić 69 to recommend; to instruct, to order =polecać
bad|-acz 33 researcher, scholar <badać ~SFX:agent
płacz 68 crying, weeping <płakać
hit 9 hit, big success
katedra 28 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 3 hunt, hunting <polować ~NOM:vn
tarcza 26 shield; target; dial, disc
przyjazn|-y 543 friendly <przyjaźń
Roman 62 a man’s name
czapka 1 cap, hat
koszmar 29 nightmare
etniczny 0 ethnic
ture|-cki 7 Turkish <Turek ~ADJ:ski
portfel 149 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 3 suspension <zawiesić ~NOM:vn
płaski 7 flat
marny 6 poor, meagre, miserable
kardynał 191 cardinal
notat|-ka 1 note, memo <notować ~NOM:ek
o-|strzeż|-enie 3 warning <ostrzec ~NOM:vn
stal 267 steel
kształt|-ować 12 to shape, form; (się) to take shape, to form <kształt =ukształtować ~VRB:ować
raj 68 paradise
formuła 119 formula, set form of words
log|-iczny 6 logical <logika ~INTL:yczny
osa 5 wasp
Austria 44 Austria
identyczny 0 identical
z-|mierz|-yć 15 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 130 excellent, superb, outstanding
wy-|wodz|-ić 147 to derive; (się) to come (from: z) <wodzić =wywieść #out
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
tura 28 round (of voting, talks)
roz-|szerz|-enie 3 extension, widening <rozszerzyć ~NOM:vn
świadcz|-enie 3 benefit (payment), service <świadczyć ~NOM:vn #provide
Belgia 44 Belgium
kontynu|-acja 2 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 1 heroine; main character (a woman) <bohater ~SFX:fem
senior 27 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 3 radiation <promieniować ~NOM:vn
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
Serbia 44 Serbia
czerpać 217 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 62 an Arab
Barcelona 122 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 272 minutes, official report; protocol
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 200 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
Smoleńsk 206 Smolensk (a city in Russia)
u-|ję|-cie 40 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 10 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 2 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 7 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 7 student-, students’ <student ~ADJ:ski
Kijów 280 Kyiv
pudeł|-ko 51 box, small box <pudło ~DIM:fn
wy-|pełn|-iać 10 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
od-|d|-any 0 devoted <oddać ~PART:ny #away|give
toreb|-ka 1 handbag; small bag, packet <torba ~DIM:fn
za-|ginąć 165 to go missing, to get lost <ginąć =ginąć #away
o-|czyśc|-ić 99 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 48 original
półka 1 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 213 Madrid
mierz|-yć 94 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 1 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 3 query, inquiry <zapytać ~NOM:vn
ceremonia 2 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 25 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 194 revenge <zemścić #|avenge
pielęgn|-iar|-ka 1 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 2 manipulation <manipulować ~INTL:cja
szkło 322 glass (the material)
od-|czu|-cie 40 feeling, sensation <odczuć ~NOM:vn
kosz 57 basket, bin; basketball (informal)
puszcza 26 primeval forest, wilderness
skromny 6 modest, humble
za-|trzyma|-nie 3 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 7 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 3 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 1 dose <dawać ~NOM:ek
rzym|-ski 7 Roman <Rzym ~ADJ:ski
dochodz|-enie 3 investigation <dochodzić ~NOM:vn
smacz|-ny 6 tasty, delicious <smak ~ADJ:ny
uniwersalny 6 universal; all-purpose
za-|reagować 254 to react, to respond <reagować =reagować ~ASP:pf
robocz|-y 19 working, work; draft <robota
inspirować 12 to inspire =zainspirować
ewolucja 2 evolution
alarm 4 alarm, alert
Dawid 195 a man’s name
przod|-ek 82 ancestor, forefather <przód #|one who
kurtka 1 jacket
parking 13 car park
twierdza 26 fortress, stronghold
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
bez-|roboci|-e 73 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
powiat|-owy 0 county, district <powiat ~ADJ:owy
boles|-ny 180 painful, sore <ból ~ADJ:ny
tunel 66 tunnel
za-|rob|-ek 25 earnings, pay <zarobić ~NOM:ek
witryna 5 website; shop window, display case
potęga 59 power, might
roz-|szerz|-yć 15 to widen, to extend, to expand; (się) to widen, to spread <szerzyć =rozszerzać #outwards
po-|godzić 530 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 32 advice, consultation <poradzić ~NOM:zero
na-|razić 131 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <razić =narażać #|strike
Maryja 785 the Virgin Mary
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 3 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 6 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 7 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 62 guardian, carer, supervisor <opieka #|one who
kłócić 340 (się) to quarrel, argue =pokłócić
meta 21 finishing line, finish
tlen 4 oxygen
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 3 message (of a book, a film) <przesłać ~NOM:vn
jama 5 pit, den, burrow; cavity
wąż 1051 snake; hose
ze-|rwać 143 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <rwać =zrywać #off
ryj 202 snout (of a pig); mug, face (rude) <ryć
z-|dziw|-ić 42 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
moneta 21 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 380 bear
s-|pełn|-ienie 3 fulfilment <spełnić ~NOM:vn
do-|rastać 16 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
prze-|praszać 16 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
tatu|-aż 81 tattoo <tatuować #|-age
rywal 87 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
z-|mniej|-sz|-ać 10 to reduce, to decrease; (się) to decrease, to get smaller <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 28 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 89 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 16 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 2 rivalry, competition <rywalizować ~INTL:cja
lina 5 rope, cable
po-|mijać 10 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 1050 narrow, tight
wy-|chować 34 to bring up, to raise; (się) to grow up, to be brought up <chować =wychowywać #to the end|rear
Artur 116 a man’s name
od-|dal|-ić 50 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
blok|-ada 32 blockade, block; lock <blokować #|(noun)
korek 20 cork, stopper; traffic jam
o-|głasz|-ać 10 to announce, to declare <ogłosić =ogłosić ~ASP:ipf #||keep …ing
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 41 homosexual, gay man <homoseksualny
Karol|-ina 5 a woman’s name <Karol #|(noun)
skała 119 rock, crag
panel 66 panel; panel discussion; laminate floorboard
za-|skocz|-enie 3 surprise <zaskoczyć ~NOM:vn
po-|mylić 50 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 107 freedom, ease
słowa|-cki 7 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
gniew 4 anger, wrath
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniazdo 693 nest; electric socket
autorytet 9 authority; a respected figure, role model
do-|stosować 11 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <stosować =dostosowywać #to fit
zdraj|-ca 46 traitor <zdradzić ~SFX:agent
trwa|-nie 3 duration <trwać ~NOM:vn
Adrian 62 a man’s name
ów|czes|-ny 159 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 112 rebuilding, reconstruction <odbudować #||(noun)
słuch|-awka 1 (phone) receiver, earphone, headphone <słuchać ~SFX:tool #hear|thing for
u-|kończ|-enie 3 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 152 the following, given below <poniżej #|of …
ław|-ka 1 bench; (school) desk <ława ~DIM:fn
wrażliwy 45 sensitive (to: na)
świecić 340 to shine, to glow; (się) to be on (of a light); to gleam =zaświecić
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 1 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 304 both (a man and a woman)
z-|obo-|wiąza|-nie 3 commitment, obligation <zobowiązać ~NOM:vn
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 163 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
Natalia 2 a woman’s name
po-|chwal|-ić 50 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
po-|mył|-ka 1 mistake; wrong number <pomylić ~NOM:ek
stypendium 61 scholarship, grant
tkwić 303 to be stuck, to stay; to lie (in: w)
błęd|-ny 6 wrong, mistaken <błąd ~ADJ:ny
skakać 959 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 57 copy (of a book), specimen
rura 28 pipe, tube
obo-|wiąz|-ujący 19 in force, binding <obowiązywać ~PART:acy
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 579 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 18 thumb
Laura 28 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 40 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 10 to hide, to put away; to bury; (się) to hide =schować
konfederacja 2 confederation, confederacy
broda 107 beard; chin
muzułmań|-ski 7 Muslim <muzułmanin ~ADJ:ski
Kielce 205 Kielce (a city)
przekon|-ywać 912 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
fotel 436 armchair, seat
s-|krzyż|-owa|-nie 3 crossroads, junction <skrzyżować ~NOM:vn
mechanika 24 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 32 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 70 yuan (the Chinese currency)
rud|-a 32 ore; a red-haired woman <rudy
za-|szkodz|-ić 189 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 1 contribution, premium, membership fee <składać ~NOM:ek #together|put
w-|kurw|-iać 63 to piss off, to make furious (vulgar) <wkurwić =wkurwić ~ASP:ipf #||keep …ing
pysz|-ny 6 delicious; proud, haughty <pycha ~ADJ:ny
stado 243 herd, flock
dostrzec 356 to notice, to spot =dostrzegać
narracja 2 narration, narrative
pachnieć 856 to smell (of something), to smell nice
śmiert|-elny 6 fatal, deadly, mortal <śmierć ~ADJ:ny
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 3 claim; theorem <twierdzić ~NOM:vn
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
nie-|poko|-ić 808 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
z-|lokalizować 11 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 3 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 2 ammunition
za-|działać 96 to work, to take effect; to act <działać =działać ~ASP:pf
po-|święc|-enie 3 sacrifice, dedication <poświęcić ~NOM:vn
żyła 119 vein
cofnąć 95 to move or take back; (się) to step back <cofać =cofać
za-|koch|-any 0 in love (with: w) <zakochać ~PART:ny #lost in it|love
farba 5 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 50 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 3 permit, licence <zezwolić ~NOM:vn
sięgnąć 314 to reach (for: po; up to: do) =sięgać
Gabriel 100 Gabriel
śled|-czy 19 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 167 penis
miś 505 teddy bear, bear
kar|-ać 722 to punish <kara =ukarać #|(verb)
ulga 59 relief; discount, (tax) allowance
korupcja 2 corruption
u-|zależ|-n|-ić 37 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
Kalifornia 44 California
strzel|-ec 498 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 1 vaccine <szczepić
ze-|staw|-ienie 3 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 2 mafia
kreatyw|-ny 6 creative <kreować ~ADJ:ny
kop|-alny 0 fossil (as in fossil fuels) <kopać ~INTL:alny
za-|dbać 34 to take care (of: o), to see to <dbać =dbać ~ASP:pf
kształc|-enie 3 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 3 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
Henryk 196 a man’s name
o-|krąg|-ły 155 round <krąg #all around||…-ed
żeń|-ski 7 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 93 birth <narodzić #||(noun)
program|-ować 60 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste; (się) to go to waste <marny =zmarnować ~VRB:ować
ryż 68 rice
rozporządzenie 3 regulation, decree
seminarium 61 seminar; seminary (for priests)
Monika 24 a first name
zaawansowany 0 advanced
po-|dążać 16 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 2 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 24 panic
gorącz|-ka 1 fever, temperature; frenzy <gorący #|thing
pust|-ynia 212 desert <pusty ~SFX:place #empty|place
brutalny 6 brutal, violent
ład|-unek 25 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
wściek|-ły 155 furious, mad; rabid <wściec #|…-ed
groź|-ny 6 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 2 documentation, records <dokumentować ~INTL:cja
puszczać 10 to let go, to release; to play (music) <puścić =puścić
ubogi 559 poor
puszka 1 tin, can
solidny 6 solid, sturdy; reliable
u-|sta|-l|-ać 10 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 7 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
piąt|-ka 1 a five (number, school mark); high five <piąty #|thing
funt 215 pound (money or weight)
model|-ka 1 model (a woman) <model ~SFX:fem
o-|cal|-ić 50 to save, rescue <cały =ocalać ~VRB:ić #make
komedia 2 comedy
atrakcja 2 attraction
dokona|-nie 3 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy #bicycle|of …
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 122 Częstochowa (a city in Poland)
asyst|-ent 35 assistant <asystować #|one who
Mars 70 Mars
po-|ran|-ek 300 morning <ranek #(faded)
podejrz|-enie 3 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 200 Tokyo
pozór 74 (false) appearance; (na pozór) seemingly
dostrzegać 10 to notice, to see <dostrzec =dostrzec
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|not|-ować 11 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
Kamil 106 Kamil
kropka 1 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
do-|cen|-ić 108 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 2 demonstration, protest <demonstrować ~INTL:cja
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
architekt 35 architect
u-|spoko|-ić 142 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
koncern 4 large corporation, group
namiot 9 tent
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
wątroba 216 liver
horror 29 horror film, horror
traktat 9 treaty; treatise
giełda 32 stock exchange
o-|strzegać 10 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
prze-|prosić 114 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 25 kiss <pocałować ~NOM:ek
płat|-ek 20 petal, flake; (płatki) cereal <płat ~DIM:m
zapobiec 1113 to prevent =zapobiegać
surow|-iec 118 raw material <surowy #|thing
fotka 1 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
uderzać 10 to hit, to strike; (się) to bang oneself, to bump (against: o, w) <uderzyć =uderzyć
gałąź 683 branch, bough
plec|-ak 18 rucksack, backpack <plecy #|thing
od-|dech 827 breath, breathing <oddychać ~NOM:zero
komisarz 33 commissioner; police inspector
porucznik 17 lieutenant
wołać 10 to call, to shout =zawołać
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 54 less than, not quite (a whole) <cały ~ADJ:neg
ciężar 29 weight, load, burden <ciężki
o-|minąć 164 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 463 twelve
ode-|zwać 355 (się) to speak up; to get in touch <zwać =odzywać #back
form|-alny 6 formal, official <forma ~INTL:alny
po-|woł|-ywać 84 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 27 sponsor
testament 9 will (the document), testament
australij|-ski 7 Australian <Australia ~ADJ:ski
s-|chować 34 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 145 mud
za-|gini|-ony 30 missing, lost <zaginąć ~PART:ny
Waszyngton 115 Washington
przerażać 85 to terrify, to scare, to horrify; (się) to be terrified <przerazić =przerazić
Radom 321 Radom (a city in Poland)
karmić 179 to feed; to breastfeed =nakarmić
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 34 to cheat, to deceive, to trick =oszukiwać
o-|garniać 16 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 1 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 17 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 100 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 16 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 127 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 2 breeding, rearing, growing <hodować #|(noun)
sprzecz|-ny 6 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
mrocz|-ny 6 dark, gloomy <mrok ~ADJ:ny
starczyć 71 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 630 thin, fine; weak
pierdoła 323 (rude) useless person; (rude) trifle
charytatywny 0 charity, charitable
mebel 163 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
na-|pęd 31 drive, propulsion <napędzać ~NOM:zero
małpa 5 monkey, ape; at sign (@)
po-|w-|sta|-n|-iec 507 insurgent, fighter in an uprising <powstanie ~SFX:agent
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
milczeć 146 to be silent, say nothing
zasnąć 288 to fall asleep =zasypiać
Hanna 5 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 58 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 19 food, grocery <spożywać #|||(adjective)
ogóln|-o-|pol|-ski 7 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 1 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 127 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 32 parade
komora 207 chamber
przy-|bywać 16 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 155 distant, remote
uraz 4 injury, trauma <urazić
sankcja 2 sanction, penalty
pedał 48 pedal; (very offensive) a gay man
u-|pewn|-ić 249 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
podłoże 529 ground, base; substrate; underlying cause
trud 31 effort, toil, hardship
monitor 43 monitor, screen
bariera 28 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 28 a first name
wariant 9 variant, option
incydent 9 incident
pod-|sumow|-ywać 241 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 6 diverse, varied <różny ~CMP:compound #different||kind
karma 5 animal feed, pet food; karma
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 3 reinforcement <wzmocnić ~NOM:vn
średn|-ica 26 diameter <średni #middle|thing
od-|różn|-ić 249 to distinguish, to tell apart <różnić =odróżniać #away
głąb 690 depth, interior
wrocław|-ski 7 of Wrocław <Wrocław ~ADJ:ski
kat 729 executioner, torturer
zeszyt 9 exercise book, notebook
krem 4 cream (for the skin or in cakes)
po-|ruszyć 15 to move; to raise (a subject); (się) to move, to move about <ruszyć =poruszać #done|move
szatan 995 Satan
inspektor 27 inspector
moderniz|-acja 2 modernisation <modernizować ~INTL:cja
wy-|eliminować 11 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
zdradzić 53 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
Kolumbia 44 Colombia
ciast|-ko 51 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 5 lamp, light
reżim 4 regime
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 28 lodgings, quarters
otwór 74 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 68 ball (a formal dance)
rycerz 33 knight
ryzyk|-ować 105 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
półtora 901 one and a half <pół
demon 70 demon
prze-|mów|-ienie 3 speech <przemówić ~NOM:vn
Magdalena 5 a woman’s name
miss 366 beauty queen, Miss (as in Miss World)
po-|miar 29 measurement <mierzyć ~NOM:zero #done
klęska 24 defeat, disaster
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 5 ruin
są-|sied|-ni 58 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 62 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
smoleńsk|-i 7 of Smolensk (often of the 2010 air crash) <Smoleńsk
weryfik|-acja 2 verification, check <weryfikować ~INTL:cja
filozof 62 philosopher <filozofia
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 11 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 6 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 267 bath, bathing <kąpać #|(noun)
wy-|jebać 135 to throw out, to chuck out (vulgar); (mieć wyjebane) not to give a damn (vulgar) <jebać #out
kryminalny 0 criminal; crime (novel, film)
duń|-ski 7 Danish <Dania ~ADJ:ski
form|-acja 2 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 7 Czech <Czechy ~ADJ:ski
akcept|-acja 2 acceptance, approval <akceptować ~INTL:cja
u-|za-|sad|-n|-ić 37 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
lalka 1 doll
Polonia 44 the Polish community abroad
korzyst|-ny 6 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
sił|-ownia 36 gym, weights room <siła ~SFX:place
kompozy|-cja 2 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
bunt 9 rebellion, revolt, mutiny
ideał 48 ideal, perfect example
miód 86 honey; mead
po-|zew 899 lawsuit, writ <pozwać ~NOM:zero
ogon 72 tail
bab|-ka 1 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 10 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 3 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 1 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 7 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 93 apology, apologies <przeprosić #||(noun)
Krystyna 5 a woman’s name
wz-|moc|-n|-ić 37 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
świe|-cki 7 secular, lay <świat ~ADJ:ski
promień 139 ray, beam; radius
dal 267 the distance; (skok w dal) long jump
klawiat|-ura 28 keyboard <klawisz #|-ure
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
przerazić 131 to terrify, to horrify; (się) to be horrified, to take fright =przerażać
kubek 20 mug, cup
ranga 59 rank, status, importance
aleja 192 avenue, tree-lined path
t|-amt|-ejszy 152 local, of that place <tam #||of …
krąż|-yć 140 to circle, circulate, go round <krąg #|(verb)
klasyfik|-acja 2 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 1 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełn|-iać 10 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf #||keep …ing
Władysław 62 a man’s name
ob-|rad|-y 93 debates, proceedings <radzić #about|advise
identyfik|-acja 2 identification <identyfikować ~INTL:cja
szal|-eć 479 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 5 icon
o-|późn|-ienie 3 delay <opóźnić ~NOM:vn
u-|względn|-ić 37 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 46 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 11 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 7 Swedish <Szwed ~ADJ:ski
dramat|-yczny 6 dramatic <dramat ~INTL:yczny
staż 81 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
u-|trudn|-iać 10 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf #||keep …ing
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
spisek 25 conspiracy, plot
strumień 139 stream
lesbijka 1 lesbian
kapłan 49 priest
Afganistan 115 Afghanistan
okrutny 6 cruel
trzydzieści 447 thirty
potomek 82 descendant
guma 5 rubber; chewing gum
z-|różn|-ic|-ować 11 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
z-|likwidować 11 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 2 breakdown, failure, outage
wiary|god|-ny 6 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 177 love affair; romance (novel)
po-|święc|-ać 10 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <poświęcić =poświęcić ~ASP:ipf #||keep …ing
etyka 24 ethics
Wietnam 115 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 5 visa
wóz 223 cart, wagon; car
Włoch 353 Italian (a man)
baz|-ować 47 to be based (on: na), to rely (on: na) <baza ~VRB:ować
refleksja 2 reflection, thought
politechnika 24 technical university
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 16 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 32 lift (in a building)
towarzy|-ski 7 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 29 monastery, convent
wkurzać 16 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) <wkurzyć =wkurzyć
efekt|-ywny 6 effective, efficient <efekt ~ADJ:ny
reportaż 81 feature, report, documentary
sonda 32 probe; quick opinion poll
bandyta 98 bandit, thug
kłót|-nia 36 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 319 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 1 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 51 desk <biuro ~DIM:fn
chata 21 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowa|-nie 3 thanks <podziękować ~NOM:vn
trup 70 corpse, dead body
ciuch 198 (informal) garment; (plural) clothes
za-|sila|-nie 3 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 7 Latin <łacina ~ADJ:ski
kretyn 49 idiot, moron (an insult)
wy-|różn|-ienie 3 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 1 pillow, cushion
cioc|-ia 633 aunt, auntie <ciotka #|(noun)
specjal|-izować 237 (się) to specialise (in: w) <specjalny =wyspecjalizować #special|(verb)
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 220 requirement <wymagać
strasz|-yć 94 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
zgon 4 death (official)
wy-|kląć 408 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
plus 72 plus; advantage
wy-|ruszyć 320 to set off, to set out <ruszyć =wyruszać #out
zazdrośc|-ić 1119 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
wy-|chow|-ywać 84 to bring up, to raise; (się) to grow up, to be brought up <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 265 feather; fountain pen
owca 853 sheep
lord 195 lord
nacjonal|-ista 41 nationalist <nacjonalizm ~INTL:ista
certyfikat 9 certificate
po-|traktować 11 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 1 glass (for drinks), glassful <szklany #||thing
byt 9 existence, being; livelihood <być
po-|jedyn|-ek 25 duel; head-to-head contest <jeden #one by one||thing
przykry 343 unpleasant, upsetting, sad
zakaż|-enie 3 infection <zakazić ~NOM:vn
za-|miesza|-nie 3 confusion, commotion <zamieszać ~NOM:vn
doświadczyć 15 to experience, to undergo =doświadczać
mił|-os|-ny 159 love, romantic <miłość ~ADJ:ny
troll 1024 troll
opiek|-ować 141 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 200 Chile
prze-|wod|-nicz|-yć 140 to chair, to preside over <przewodnik #|||(verb)
tk|-anka 1 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 30 educated <wykształcić ~PART:ny
inwazja 2 invasion
u-|jawn|-iać 10 to reveal, to disclose; (się) to come to light, to show itself <ujawnić =ujawnić ~ASP:ipf #||keep …ing
pod-|wyż|-sz|-yć 512 to raise, to increase; (się) to rise, to go up <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 44 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 57 form (to fill in)
milcz|-enie 3 silence <milczeć ~NOM:vn
jaskinia 212 cave
obsesja 2 obsession
od-|puścić 99 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 387 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 178 banana
ster|-ować 12 to steer, to control <ster ~VRB:ować
za-|graż|-ać 16 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf #||keep …ing
dąb 650 oak
kore|-ański 7 Korean <Korea ~ADJ:ski
wy-|rwać 143 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 28 orchestra, band
psuć 266 to break, to spoil; (się) to break down =zepsuć
manga 59 manga (Japanese comics)
s-|koment|-ować 11 to comment on <komentować =komentować ~ASP:pf
zegar 43 clock
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
o-|świat|-a 21 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 1 number one; the lowest school mark <jeden #|thing
rodzimy 0 native, home-grown, domestic
Chorwacja 44 Croatia
siat|-ka 1 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 179 to feed, to nourish; to harbour (a feeling); (się) to feed, to live (on: INS) <żywy =wyżywić ~VRB:ić
oszus|-two 14 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
cyrk 13 circus
rozsądek 25 common sense, reason
srebro 197 silver (the metal)
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
opad 31 rainfall, snowfall, precipitation <opadać
łam 4 column (na łamach: in the pages of) <łamać
Alan 62 a man’s name
ironia 2 irony
zagłada 32 annihilation, extermination; the Holocaust
o-|skarż|-ać 10 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf #||keep …ing
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
ob-|razić 131 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
kanapa 5 sofa, couch
czwór|-ka 1 four, number four; group of four <cztery #|thing
ustrój 111 (political) system
ulot|-ka 1 leaflet, flyer <ulotny #|thing
nastolat|-ka 1 teenager (a girl) <nastolatek ~SFX:fem
zysk|-iwać 251 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
Praga 376 Prague; also a district of Warsaw
do-|wiad|-ywać 184 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 43 litre
mix 795 mix, mixture
po-|kry|-cie 40 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 3 demand, need <potrzebować ~NOM:vn #in advance
cela 83 cell (of a prison, a monastery)
miesz|-anka 1 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 11 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 245 bath, bathtub
do-|rob|-ek 25 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery); (się) to be charging (of a battery); to be loading (of a page) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 7 Asian <Azja ~ADJ:ski
Pekin 115 Beijing
z-|łama|-nie 3 fracture, break <złamać ~NOM:vn
słodycz 92 sweetness; (in the plural) sweets <słodki
cywil 444 civilian
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
prze-|myśl|-enie 3 reflection, thought <przemyśleć ~NOM:vn
luka 24 gap
Leszek 82 a man’s name
administr|-ator 27 administrator, manager <administrować #|one who
płaszcz 57 coat, overcoat, cloak
ląd|-owa|-nie 3 landing <lądować ~NOM:vn
ran|-ek 20 morning, early morning <rano #|thing
krw|-awy 45 bloody <krew #|full of …
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 103 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 12 to test <test =przetestować ~VRB:ować
dwoje 304 two (children, or a man and a woman)
Miami 200 Miami
pak|-ować 12 to pack, to wrap; (się) to pack one’s things; to get oneself (into: w) <paka =spakować ~VRB:ować
stabilny 6 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 1 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 392 psychiatrist <psychiatria
Sofia 44 Sofia (the capital of Bulgaria)
węzeł 1061 knot; junction
laureat 35 prizewinner, laureate
wykon|-awczy 19 executive <wykonać #|(adjective)
podlas|-ki 7 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 62 a man’s name
set 952 set (in tennis, volleyball)
u-|sił|-ować 141 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 2 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 2 resignation, dismissal (from office)
łagodny 6 gentle, mild, soft
biedronka 1 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 14 management, leadership <kierownik ~SFX:stwo
wes-|przeć 1054 to support, to help <przeć =wspierać #up
rezerwa 5 reserve; reservation (coolness)
szaf|-ka 1 cupboard, cabinet, locker <szafa ~DIM:fn
z-|gub|-ić 42 to lose; (się) to get lost, to lose one’s way <gubić =gubić #done
liberał 191 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 73 mercy, compassion
wymag|-ający 19 demanding <wymagać ~PART:acy
ekonom|-ista 41 economist <ekonomia ~INTL:ista
patrol 66 patrol
małopols|-ki 7 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
farma 5 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 526 scholar, scientist <uczyć ~PART:ny
olimpiada 32 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
mundur 29 uniform (military, police)
śmigł|-owiec 118 helicopter <śmigło
cebula 83 onion
ode-|rwać 143 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <rwać =odrywać #off
wy-|słuchać 34 to listen to, to hear out <słuchać =wysłuchiwać #to the end
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 224 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 3 marking, label <oznaczyć ~NOM:vn
kapelusz 57 hat (with a brim)
śmiesz|-yć 247 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
współ-|czuć 266 to feel sorry for, to sympathise with <czuć #together
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
żołądek 20 stomach
egip|-ski 7 Egyptian <Egipt ~ADJ:ski
za-|plecz|-e 103 back room; facilities; backing, support <plecy #behind
gleba 5 soil
kurier 27 courier
ob-|raż|-enie 3 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 102 foreigner <obcy ~CMP:compound #foreign||country
kola 2 cola
eksploat|-acja 2 use, operation (of machines); exploitation <eksploatować ~INTL:cja
Watykan 115 the Vatican
Kongo 337 Congo
goły 54 naked, bare
z-|gwałcić 69 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 1 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
bydło 120 cattle; (insulting) rabble
z-|jednocz|-enie 3 unification <zjednoczyć ~NOM:vn
kilogram 72 kilogram <gram
błogosławić 179 to bless =pobłogosławić
osłon|-a 5 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
fantazja 2 fantasy, imagination; flair
opera 28 opera; opera house
chrzest 624 baptism, christening
ban 70 ban (from a website) (informal)
cudzy 19 someone else’s, other people’s
taktyka 24 tactics
anim|-acja 2 animation <animować ~INTL:cja
druk 13 print, printing; printed form
ambicja 2 ambition
gdańsk|-i 7 of Gdańsk <Gdańsk
nie-|szczęście 40 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 112 buildings, development; built-in units <zabudować #||(noun)
prognoza 5 forecast, prediction
kabel 163 cable
konsola 83 games console; control panel
Gruzja 44 Georgia (the country)
od-|po-|czyn|-ek 25 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 52 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 11 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 2 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 51 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 41 Nazi <nazizm ~INTL:ista
twór|-czy 19 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
konsult|-acja 2 consultation <konsultować ~INTL:cja
męczen|-nik 17 martyr <męczyć ~SFX:nik
u-|świadom|-ić 42 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
gol|-ić 370 to shave <goły =ogolić ~VRB:ić
dyktat|-ura 28 dictatorship <dyktator #|-ure
gwałt|-owny 6 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 89 to fall ill (with: na) <chorować =chorować #starting
absurd 31 absurdity, nonsense
szacować 12 to estimate, to value =oszacować
prawidłowy 45 correct, proper
od-|mow|-a 112 refusal <odmówić ~NOM:zero
Indianin 150 Native American, Indian
obserw|-ator 27 observer <obserwować #|one who
u-|względn|-iać 10 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf #||keep …ing
Wenezuela 44 Venezuela
beka 24 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 68 fat, grease <tłusty
pułapka 1 trap, snare
wyzwol|-enie 3 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 75 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 98 patriot
po-|zdrow|-ienie 3 greeting, regards <pozdrowić ~NOM:vn
żaba 5 frog
narc|-iar|-ski 7 ski, skiing <narciarz ~ADJ:ski
kawał 48 large piece; joke
Emma 5 a woman’s name
po-|wiad|-om|-ienie 3 notification <powiadomić ~NOM:vn
kier|-ownica 26 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
deputowany 193 deputy, member of parliament (abroad)
rajd 31 rally; group hike, trek; raid
cesarz 33 emperor
komend|-ant 35 commander, chief (of police) <komenda #|one who
disco 52 disco (the music)
zoo 52 zoo
osiedlać 16 (się) to settle <osiedlić =osiedlić
spierdalać 23 (spierdalaj!) fuck off! (vulgar) =spierdolić
holender|-ski 7 Dutch <Holender ~ADJ:ski
s-|króc|-ić 69 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 164 to leave out, to omit, to pass over <minąć =pomijać #over
generować 12 to generate, to produce =wygenerować
rzec 552 to say (literary)
nie-|pokój 809 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
do-|wódz|-two 14 command; headquarters <dowódca ~SFX:stwo
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 2 captivity <wola ~ADJ:neg
kura 28 hen
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
dyspozy|-cja 2 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 1 kidney; bumbag
automat 9 vending machine, automatic machine
taksówka 1 taxi
kora 28 bark (of a tree); cortex
członkow|-ski 7 member (as in member state) <członek ~ADJ:ski
mont|-aż 81 assembly, fitting; (film) editing <montować #|-age
kres 4 end, limit
Palestyna 122 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 1033 Turk <Turcja
piosen|-k|-ar|-ka 1 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 34 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 949 satellite
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 40 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 1154 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 643 to honour, to celebrate <cześć =uczcić #honour|(verb)
motocykl 149 motorcycle, motorbike
android 586 android (robot); Android (phone system)
Helena 5 a woman’s name
przy-|rod|-niczy 19 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 72 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 2 liking, fondness; sweetheart
czoł|-ówka 1 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 24 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
eksport 9 export, exports
motor 29 motorbike; motor, engine
od-|woł|-ywać 84 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetl|-ać 10 to display, to show, to project; (się) to be displayed, to come up (on the screen) <wyświetlić =wyświetlić ~ASP:ipf #||keep …ing
Julian 62 a man’s name
wy-|skoczyć 109 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
za-|przeczać 16 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 57 plate
zwierzyć 109 (się) to confide (in somebody) =zwierzać
kropla 309 drop (of liquid)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 6 noble; precious (of metals, stones) <szlachta ~ADJ:ny #the gentry|of …
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 69 to lose <tracić =tracić #away
skrzynia 212 chest, crate; gearbox
Peru 200 Peru
mysz 803 mouse
Budapeszt 213 Budapest
wy-|różn|-ić 37 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
garść 8 handful; cupped hand
po-|traw|-a 5 dish (food) <trawić #(faded)|digest
naiwny 6 naive
u-|czc|-ić 518 to honour, to celebrate <czcić =czcić ~ASP:pf
przy-|wieźć 317 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
klan 4 clan
od-|rzuc|-enie 3 rejection <odrzucić ~NOM:vn
pech 273 bad luck
specj|-aln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 10 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
miano 14 name, title (formal)
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
pita 21 pitta bread
garaż 81 garage
merytoryczny 0 substantive, concerning the content
za-|gwarantować 11 to guarantee <gwarantować =gwarantować ~ASP:pf
poznań|-ski 7 of Poznań <Poznań ~ADJ:ski
postulat 9 demand, proposal
walizka 1 suitcase
ster|-owa|-nie 3 control <sterować ~NOM:vn
dowcip 4 joke; wit
nie-|zależ|-n|-ość 8 independence <niezależny ~SFX:osc
budow|-la 2 building, structure <budować #|(noun)
sąd|-ownictwo 14 judiciary, the courts <sądowy ~SFX:stwo
tutej|-szy 152 local, from here <tutaj #|of …
nakład 31 print run; (plural) expenditure <nakładać
internauta 98 internet user <internet
wy-|starczać 85 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
partner|-ski 7 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 11 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
stereotyp 4 stereotype
ciekaw|-ić 350 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
za-|prze-|sta|-ć 571 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 6 damn, bloody <cholera ~ADJ:ny
trumna 245 coffin
chór 29 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 62 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 21 a woman’s name
fantasy 366 fantasy (as a genre)
beton 4 concrete
o-|świadcz|-yć 320 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
s-|twarzać 10 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 1039 to see, to catch sight of
sanktuarium 61 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 873 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 63 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 108 to defend <bronić =bronić ~ASP:pf
skoczyć 109 to jump, to leap; to pop out (to a shop) =skakać
gór|-nicz|-y 19 mining-, miners’ <górnik
reputacja 2 reputation
wy-|świetl|-ić 527 to display, to show, to project; (się) to be displayed, to come up (on the screen) <światło =wyświetlać #out||(verb)
śn|-ić 303 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
zapłat|-a 21 payment <zapłacić
prowok|-acja 2 provocation; set-up, sting <prowokować ~INTL:cja
realia 229 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 31 homage, tribute
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 3 setting <ustawić ~NOM:vn
market 9 supermarket, large store
za-|obserwować 11 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 10 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 2 illustration <ilustrować ~INTL:cja
słoń 372 elephant
smartfon 178 smartphone
nominować 60 to nominate
do-|nies|-ienie 3 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
inżynier|-ia 2 engineering <inżynier #|(noun)
innowacja 2 innovation
nudz|-ić 381 to bore; (się) to be bored <nuda =znudzić #|(verb)
czar|-ownic|-a 26 witch <czarownik
tęcza 26 rainbow
brygada 32 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 24 power industry, energy sector <energia ~INTL:yka
prześladowa|-nie 3 persecution <prześladować ~NOM:vn
pilny 6 urgent; diligent, hard-working
ląd 31 land (not sea)
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
na-|woł|-ywać 513 to call (for: do), urge <wołać ~ASP:ipf #onto
Bielsko 337 Bielsko (now part of Bielsko-Biała)
gośc|-ić 698 to host, to entertain; to be a guest <gość =ugościć #|(verb)
szczur 136 rat
przy-|pomn|-ienie 3 reminder <przypomnieć ~NOM:vn
hipokryzja 2 hypocrisy
współ-|czu|-cie 40 compassion, sympathy <współczuć ~NOM:vn
rozległy 155 extensive, vast, wide-ranging
Auschwitz 231 Auschwitz (the Nazi German camp)
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
opol|-ski 7 of Opole (a city and province) <Opole ~ADJ:ski
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
wzorz|-ec 500 model, pattern, standard <wzór #|(noun)
za-|wał 48 heart attack <zawalić ~NOM:zero
po-|sł|-anka 1 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 2 residence, mansion <rezydować ~INTL:cja
kijow|-ski 7 of Kyiv <Kijów ~ADJ:ski
wagon 4 (railway) carriage, wagon
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
po-|gonić 269 to chase off; to hurry (someone) along <gonić =poganiać
nasienie 804 seed; semen
dystrykt 9 district
karet|-ka 1 ambulance <kareta ~DIM:fn
Zakopane 1108 Zakopane (a town in the Tatras)
terror 29 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 15 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 82 little son, sonny <syn ~DIM:m
detektyw 49 detective
oszczędzać 10 to save, to economise; to spare; (się) to take it easy, to spare oneself <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 7 racist <rasista ~ADJ:ski
wy-|start|-ować 89 to start, to take off, to launch <startować =startować ~ASP:pf
semestr 29 semester, term
naz|-ist|-owski 7 Nazi <nazista ~ADJ:ski
pisowski 7 of PiS (the Law and Justice party)
Lwów 280 Lviv
trzęs|-ienie 3 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 3 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 28 hairstyle, haircut
projekt|-ant 35 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
z-|jebać 135 to screw up, to wreck (vulgar); to tell off (vulgar) <jebać #done
wy-|zywać 10 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 127 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 74 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 3 concentration (of a substance)
satysfakcja 2 satisfaction
o-|chron|-iarz 33 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 109 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 1075 grandson, grandchild
Stalin 62 Stalin
przy-|czyn|-iać 16 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf #||keep …ing
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
szy|-dł|-o 120 awl (a pointed tool for making holes) <szyć #sew|tool
posterunek 25 police station; post (of a guard)
ambit|-ny 6 ambitious <ambicja ~ADJ:ny
kontuzja 2 injury (in sport)
za-|inwestować 11 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 6 absurd, ridiculous <absurd ~INTL:alny
petycja 2 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
medium 61 medium (of communication); psychic
piechota 21 infantry
parametr 29 parameter
roz-|walić 50 to wreck, to smash, to knock down (informal); (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 6 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 1 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 2 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) =wkurzać
prze-|bud|-owa 112 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 205 Gliwice (a city)
Petersburg 206 St Petersburg
urzęd|-owy 0 official <urząd ~ADJ:owy
zgadnąć 391 to guess =zgadywać
blizna 117 scar
do-|finans|-owa|-nie 3 subsidy, funding <dofinansować ~NOM:vn
pieprz 81 pepper (the spice)
biografia 2 biography
transform|-acja 2 transformation <transformować ~INTL:cja
saudyjski 7 Saudi, Saudi Arabian
feminist|-ka 1 feminist (a woman) <feminista ~SFX:fem
ewangelia 2 gospel
materia 2 matter, substance
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 4 algorithm
reporter 27 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 69 to encourage <chęć =zachęcać #starting||(verb)
wypierdalać 23 (wypierdalaj!) get the fuck out! (vulgar) =wypierdolić
sarkazm 4 sarcasm
obszerny 6 extensive, spacious
urok 13 charm; spell
czuwać 16 to keep watch (over: nad), to stay awake
gęba 686 (informal) mouth, mug
srać 16 to shit (vulgar)
ciotka 1 aunt
jedn|-o-|lit|-y 67 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 6 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 14 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 28 digit, figure
Islandia 44 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 9 horizon
czaszka 1 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
Arabia 44 Arabia
odrębny 0 separate, distinct
za-|skak|-ujący 19 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 43 helicopter
dekor|-acja 2 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 113 fatty, greasy, fat
nad-|u-|ży|-cie 40 abuse <nadużyć ~NOM:vn #too much|(faded)|use
wrog|-i 242 hostile, enemy <wróg
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 79 pretext, excuse
weteran 49 veteran
ciast|-eczko 51 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
futbol 66 football
seks|-owny 6 sexy <seks ~ADJ:ny
jawić 368 (się) to appear (as)
perfumy 93 perfume
rezygnować 141 to give up, to resign (from: z) =zrezygnować
policzek 885 cheek; slap in the face
melodia 2 melody, tune
prostytutka 1 prostitute
bra|-ctwo 14 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 24 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 28 candidacy, nomination <kandydat #|-ure
bud|-ka 1 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 2 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 21 a woman’s name
pedofil 444 paedophile
wz-|mac|-n|-iać 10 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
Płock 206 Płock (a city in Poland)
król|-ik 55 rabbit <król ~DIM:m #king|little
organ|-iczny 0 organic <organ ~INTL:yczny
wy-|walić 50 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
za-|mieszczać 39 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 7 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 64 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 451 grain, seed, bean
zrozumia|-ły 151 understandable, clear <zrozumieć #|…-ed
do-|kończ|-yć 15 to finish, to complete <kończyć =dokańczać #to the end
Patryk 196 a man’s name
maraton 4 marathon
Nina 5 a woman’s name
epidemia 2 epidemic
pająk 55 spider
duet 9 duet, duo
wy-|musić 114 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 245 fine (penalty)
Hollywood 711 Hollywood
zalec|-enie 3 recommendation <zalecić ~NOM:vn
upał 48 heat, hot weather
o-|płacić 69 to pay, to pay for; (się) to pay off <płacić =opłacać #done
pasmo 858 band, strand; (mountain) range; series
zarazić 131 to infect; (się) to catch (an illness) =zarażać
brąz 4 brown (the colour); bronze
grypa 5 flu, influenza
luź|-ny 6 loose; relaxed, casual <luz ~ADJ:ny
tortura 28 torture
koment|-ator 27 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
Węgier 1059 Hungarian (a man)
praw|-nicz|-y 19 legal, law (studies, firm) <prawnik #law
kostium 4 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
Agata 21 a woman’s name
adapt|-acja 2 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
ołtarz 57 altar
u-|chwalić 50 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 33 volunteer
pis|-ar|-ka 1 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 3 idea, notion <wyobrazić ~NOM:vn
suknia 990 gown, (long) dress
szyszka 1 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 29 charm, spell; (plural) magic
racjonalny 6 rational, reasonable
mgła 298 fog, mist
plastik 13 plastic
rad|-os|-ny 180 joyful, cheerful, happy <radość ~ADJ:ny
klasyk 338 classic author; a classic (film, book)
oszust 419 cheat, fraudster, con man
bluza 5 sweatshirt, hoodie
na-|ruszać 10 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 3 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 3 claim <rościć ~NOM:vn
na-|głów|-ek 20 headline, heading <głowa #on||thing
kutas 70 dick, prick (vulgar)
pysk 18 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 367 insect
chirurg 171 surgeon
pięćdziesiąt 277 fifty
rondo 243 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 5 cabin, cubicle, booth
dzielny 6 brave, courageous
zdradzać 10 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 2 explosion <eksplodować ~INTL:cja
prze-|twarzać 10 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 47 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 48 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszcz|-ać 10 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf #||keep …ing
cegła 298 brick
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 6 fashionable, trendy <moda ~ADJ:ny
umiarkowany 1043 moderate, temperate <umiar
kocioł 740 boiler, cauldron
zdrój 111 spring, spa (in names: Busko-Zdrój)
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
młot 169 sledgehammer
wy-|klucz|-ać 10 to exclude, to rule out; (się) to rule each other out <wykluczyć =wykluczyć ~ASP:ipf #||keep …ing
walentynki 129 Valentine’s Day
uroczysty 113 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 2 migration <migrować ~INTL:cja
mini|-ony 30 past, last, bygone <minąć ~PART:ny
dziewica 26 virgin
wy-|twór|-nia 36 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 27 instructor <instruować #|one who
rebeli|-ant 35 rebel, insurgent <rebelia #|one who
kibel 163 toilet, bog (informal)
pan|-owa|-nie 3 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 7 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 108 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 258 bonus
decyd|-ujący 19 decisive, crucial <decydować ~PART:acy
mnich 353 monk
na-|pędzać 10 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 10 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 3 load, burden <obciążyć ~NOM:vn
Kazachstan 115 Kazakhstan
płyt|-ka 1 tile, small plate <płyta ~DIM:fn #slab
Tarnów 280 Tarnów (a city)
plama 5 stain, spot
gołąb 476 pigeon, dove
benzyna 5 petrol
u-|sytuować 11 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 136 mosquito
brzm|-ienie 3 sound, tone; wording <brzmieć ~NOM:vn
za-|ufać 330 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
car 116 tsar
na-|lot 9 air raid, (police) raid; coating <lot
korekta 21 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
za-|jś|-cie 40 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 575 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 84 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 298 needle
Pakistan 115 Pakistan
zjadać 10 to eat, to eat up <zjeść =zjeść
dozwol|-ony 30 allowed, permitted <dozwolić ~PART:ny
za-|palić 50 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <palić =zapalać #starting|burn
za-|chwyc|-ony 30 delighted, thrilled <zachwycić ~PART:ny
dąż|-enie 3 striving, pursuit <dążyć ~NOM:vn
wampir 1048 vampire
elektronika 24 electronics
rob|-ot|-nicz|-y 19 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 68 rent
do-|gadać 34 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 49 archbishop <biskup
gram 72 gram
sufit 9 ceiling
obojętny 6 indifferent; neutral
kompania 2 company (of soldiers or friends)
witamina 5 vitamin
s-|przeciw|-iać 16 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf #||keep …ing
o-|mijać 10 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 112 extension, expansion, development <rozbudować #||(noun)
bestia 2 beast, monster
szerz|-yć 94 to spread, to propagate; (się) to spread (of a disease, a rumour) <szeroki ~VRB:ić
rozmaity 130 various, all sorts of
dam|-ski 7 women’s, ladies’ <dama ~ADJ:ski
frytka 1 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 3 addiction <uzależnić ~NOM:vn
wódz 1077 chief, leader, commander
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
unikalny 0 unique
Czech 353 a Czech
w-|puścić 99 to let in, to admit <puścić =wpuszczać #in
Sopot 213 Sopot (a seaside resort in Poland)
amator 27 amateur; lover, fan (of something)
frajer 27 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 257 a woman’s name (short for Joanna)
represja 2 repression, reprisal
kul|-ka 1 small ball, bullet <kula ~DIM:fn
po-|chować 34 to bury; to hide away <chować =chować #done
detal 66 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 12 to register, to record; (się) to register, to sign up <rejestr =zarejestrować ~VRB:ować
marihuana 5 marijuana, cannabis
po-|służ|-yć 320 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 3 property, possessions <mieć ~NOM:vn
świec|-a 26 candle <świecić
komplet 9 set, full set; full house
wz-|budzać 10 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
ob-|licz|-enie 3 calculation <obliczyć ~NOM:vn
Floryda 468 Florida
wy-|nalaz|-ek 25 invention <wynaleźć ~NOM:ek
po-|liczyć 15 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 106 a man’s name
ob-|win|-iać 10 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf #||keep …ing
nacjonalizm 4 nationalism
u-|ży|-tk|-owa|-nie 3 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 44 Thailand
z-|definiować 11 to define <definiować =definiować ~ASP:pf
blady 601 pale
bańka 592 bubble; (informal) a million
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
inter-|akcj|-a 2 interaction <akcja #between
len|-iwy 45 lazy <leń #|(adjective)
za-|inspirować 11 to inspire <inspirować =inspirować ~ASP:pf
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
szum 4 noise, hum; hype
podium 61 podium, platform
dyplomacja 2 diplomacy
po-|siad|-acz 33 owner, holder <posiadać ~SFX:agent
rejon|-owy 0 district, local <rejon ~ADJ:owy
granat 9 grenade; navy blue; pomegranate
wy-|druk|-ować 11 to print, to print out <drukować =drukować ~ASP:pf
emeryt 35 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 5 a woman’s name
Teresa 5 a woman’s name
wice-|minister 331 deputy minister <minister #deputy
arka 1 ark (as in Noah’s ark)
argentyń|-ski 7 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 92 clothing (formal) <odziać #|dress|(noun)
pącz|-ek 20 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 127 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 7 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 42 to condemn =potępiać
narząd 31 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 2 faction, group (within a party)
tenis 178 tennis
przysługiwać 924 to be due (to), to be someone’s right
o-|grodz|-enie 3 fence <ogrodzić ~NOM:vn
sałat|-ka 1 salad <sałata ~DIM:fn
bluz|-ka 1 blouse, top <bluza ~DIM:fn
ewaku|-acja 2 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
pęknąć 286 to burst, to crack, to split =pękać
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 1 female cat <kot ~SFX:fem
orzech 198 nut
kompromis 4 compromise
biznesmen 49 businessman <biznes
s-|chron|-ienie 3 shelter, refuge <schronić ~NOM:vn
z-|nudz|-ić 53 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 5 diagnosis
ucz|-en|-nica 26 pupil, student (a girl) <uczeń #||woman
ogród|-ek 20 small garden; beer garden <ogród ~DIM:m
Wiedeń 1066 Vienna
kaplica 26 chapel
ze-|jś|-cie 40 descent, way down <zejść ~NOM:vn
prześladować 12 to persecute, to harass, to haunt
dzwon|-ek 20 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
czepiać 22 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 3 farewell <pożegnać ~NOM:vn
odra 293 measles; (Odra) the river Oder
partner|-ka 1 partner (a woman) <partner ~SFX:fem
resort 9 ministry, government department
komunia 2 communion (in church)
wz-|budzić 53 to arouse, to inspire, to cause <budzić =wzbudzać #up
zapobiegać 16 to prevent <zapobiec =zapobiec
Sydney 200 Sydney
gęsty 113 dense, thick (of soup, fog or hair)
pompa 5 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 10 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
z-|walniać 10 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 70 ram; (informal) idiot
kark 13 back of the neck, nape
wy-|przedz|-ić 53 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 15 to cure, to heal; (się) to get well, to be cured (of: z) <leczyć =leczyć ~ASP:pf
syryj|-ski 7 Syrian <Syria ~ADJ:ski
prorok 17 prophet
emigr|-ant 35 emigrant <emigrować #|one who
demokrat|-a 98 democrat <demokracja
prze-|mieszcz|-ać 10 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf #||keep …ing
modyfik|-acja 2 modification <modyfikować ~INTL:cja
szał 48 frenzy, rage, craze
gonić 260 to chase, to run after
orbita 21 orbit
Mazury 93 Masuria (the lake region)
miedź 377 copper
browar 341 brewery; (slang) beer
katar 29 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 10 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 2 reduction, cut <redukować ~INTL:cja
Krym 115 Crimea
za-|miesz|-ki 129 riots <zamieszać #all over|mix
drink 55 (alcoholic) drink, cocktail
smog 13 smog
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
szmata 21 rag, cloth
Grek 17 Greek (a man) <Grecja
po-|cał|-ować 89 to kiss; (się) to kiss (each other) <całować =całować ~ASP:pf
cząst|-ka 1 particle, small part <część ~DIM:fn
durny 6 (informal) stupid, dumb
saga 59 saga
garnitur 29 suit (for a man)
kiełbasa 5 sausage
płód 86 foetus
prefer|-encja 2 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 115 Amsterdam
pust|-ka 1 emptiness, void <pusty #|thing
rektor 27 rector, vice-chancellor (of a university)
s-|palać 10 to burn, to burn up (fuel, calories); (się) to burn up <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 2 grievance, resentment; claim
bilans 177 balance, balance sheet; overall result
jelito 145 intestine, bowel
kurcz 81 cramp
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 53 to reward, give a prize to =nagradzać
zazdros|-ny 180 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 70 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
prze-|kształc|-ić 69 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <kształt =przekształcać #over again||(verb)
małżonek 82 husband, spouse (formal)
Maroko 337 Morocco
słuch 77 hearing; ear (for music) <słuchać
win|-ić 1068 to blame <wina #|(verb)
wy-|marzyć 134 to dream of, to dream up <marzyć #out
kopa 5 heap, pile; sixty (an old measure)
wy-|głos|-ić 114 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 2 inflation
po-|dar|-ować 11 to give (as a present) <darować
epizod 31 episode, incident; bit part
Igor 116 a man’s name
za-|decydować 254 to decide, to determine <decydować =decydować #done
proporcja 2 proportion, ratio
infekcja 2 infection
fortuna 5 fortune
szef|-owa 160 boss (a woman) <szef ~SFX:fem
grzeczny 6 polite, well-behaved
ham|-ulec 283 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 11 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 5 curtain, screen, cover <zasłonić
pył 48 dust, powder
małżeń|-ski 7 marital, marriage <małżeństwo ~ADJ:ski
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
wałęsać 85 (się) to roam about, to loiter (informal)
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
guzik 18 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 44 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 18 sensor, detector <czuć ~SFX:nik
żon|-aty 67 married (of a man) <żona ~ADJ:aty #wife|having …
fascyn|-ujący 19 fascinating <fascynować ~PART:acy
bagno 295 swamp, marsh; mess
od-|palić 50 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
komuna 5 communist regime (informal); commune
rdzeń 139 core; (spinal) cord; root (of a word)
rejs 4 cruise, voyage; (scheduled) flight
manewr 29 manoeuvre
pirat 35 pirate
wice-|prezes 49 vice-president, deputy chairman <prezes #deputy
osob|-nik 338 individual, specimen <osobny ~SFX:nik
wierzch 77 top, upper side
klauzula 83 clause (in a contract)
pokrój 532 kind, sort, ilk (of person)
lipa 5 lime tree; (slang) fake, dud
retoryka 24 rhetoric
menu 52 menu
po-|gotowi|-e 73 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 5 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 3 influence, interaction <oddziaływać ~NOM:vn
zderz|-enie 3 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 3 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 36 cooperative, housing cooperative
sługa 965 servant
zgad|-ywać 184 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 5 curse <kląć
zapobiega|-nie 3 prevention <zapobiegać ~NOM:vn
lokat|-a 21 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
piosen|-k|-arz 33 singer <piosenka ~SFX:arz
domin|-acja 2 domination, dominance <dominować ~INTL:cja
Walia 44 Wales
pełn|-ia 36 fullness; full moon <pełny #full|(noun)
czterdzieści 447 forty
ryn|-k|-owy 0 market <rynek ~ADJ:owy
z-|marn|-ować 11 to waste, to squander; (się) to go to waste <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 2 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
procesor 43 processor (in a computer)
niniejszy 152 this, the present (in documents)
od-|zywać 22 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
wytyczna 209 guideline
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
irytować 125 to irritate; (się) to get annoyed =zirytować
obiekt|-ywny 6 objective <obiekt ~INTL:alny
za-|walić 50 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 15 to entrust <wierzyć =powierzać #over
przy-|rost 79 increase, growth <przyrosnąć ~NOM:zero
moduł 48 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 9 cabaret, comedy show
beczka 1 barrel, cask
po-|kochać 34 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 2 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
gar 43 big pot; (gary, informal) the washing-up <garnek
szczep|-ienie 3 vaccination <szczepić ~NOM:vn
kanadyj|-ski 7 Canadian <Kanada ~ADJ:ski
fort 9 fort
dziw|-o 14 wonder, marvel; (o dziwo) strangely enough <dziw
deficyt 9 deficit, shortage
strzec 985 to guard, to protect; (się) to beware (of)
ląd|-ować 47 to land <ląd =wylądować ~VRB:ować
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 15 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 3 order, ordinance <zarządzić ~NOM:vn
Indonezja 44 Indonesia
ekologia 2 ecology, environmentalism
ob-|niżać 10 to lower, reduce; (się) to fall, to go down <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 17 predecessor <poprzedni ~SFX:nik
Georgia 44 Georgia (the US state)
koza 262 goat
z-|mieścić 536 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 197 nucleus, core; testicle
u-|przedz|-enie 3 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 40 consumption <spożyć ~NOM:vn
hejt 9 online hate, abuse
słowiań|-ski 7 Slavic, Slavonic <Słowianin ~ADJ:ski
palma 5 palm tree
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
o-|grzewa|-nie 3 heating <ogrzewać ~NOM:vn
jazz 4 jazz
wariat 35 madman, lunatic
po-|stanawiać 75 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 443 Spaniard <Hiszpania
Pacyfik 230 the Pacific
import 9 import, imports
uniwersyte|-cki 7 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 11 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 14 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 2 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 2 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 260 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 7 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 1 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 41 socialist <socjalizm ~INTL:ista #social
ignorancja 2 ignorance
rów 441 ditch
ekstra-|klas|-a 5 top division, premier league (in sport) <klasa #extra
zmaga|-nie 3 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 16 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 32 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 136 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 10 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 6 cool, chilly <chłód ~ADJ:ny
po-|jeb|-any 0 crazy, sick (vulgar) <pojebać ~PART:ny
patron 49 patron, patron saint
przyzwoity 130 decent, respectable
wy-|tworzyć 250 to produce, to make, to generate <tworzyć =wytwarzać #out
burdel 66 brothel (vulgar); a complete mess (vulgar)
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 41 atheist <ateizm ~INTL:ista
nędza 26 poverty, misery
po-|szkod|-owany 0 injured, harmed; (the) victim <szkoda #(faded)|harm|…-ed
od-|now|-ić 174 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
buda 32 shed, kennel; (informal) school
wy-|pad 31 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
jury 52 jury (of a contest)
aukcja 2 auction
błękit|-ny 6 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
Macedonia 44 Macedonia
płomień 139 flame
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 3 explanation <wytłumaczyć ~NOM:vn
koncentrować 141 to focus; (się) to concentrate (on: na) =skoncentrować
rudy 483 ginger, red-haired, reddish-brown
Abraham 62 Abraham (in the Bible); a man’s name
Filipiny 93 the Philippines
wrak 13 wreck
pół|finał 48 semi-final <finał ~CMP:compound #half|final
nie-|podleg|-ły 54 independent, sovereign <podległy ~ADJ:neg
koncert|-owy 0 concert- <koncert ~ADJ:owy
reżyser|-ia 2 directing, direction (of a film) <reżyser #|(noun)
s-|pód 86 bottom, underside <pod #from|under
cover 29 cover (version of a song)
po-|żądać 39 to desire, to lust after, to covet <żądać #(faded)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 450 demo (recording or version)
konsult|-ant 35 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 54 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
w-|cisnąć 172 to press, to push in, to squeeze in <cisnąć =wciskać #in
tępy 45 blunt; dull; dim, stupid
podatny 6 susceptible, prone (to: na)
impon|-ujący 19 impressive <imponować ~PART:acy
z-|u-|ży|-cie 40 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
szczątki 390 remains, wreckage
u-|rządz|-ić 53 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <rządzić =urządzać #into shape|order|(verb)
ochot|-nik 17 volunteer <ochota ~SFX:nik
na-|rysować 11 to draw <rysować =rysować #done
w-|kurw|-ić 569 to piss off, to make furious (vulgar) <kurwa =wkurwiać #into||(verb)
jedenaście 203 eleven
Danka 1 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 174 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 22 to click =kliknąć
pieróg 865 filled dumpling (as in pierogi)
Bartosz 106 a man’s name
grup|-ka 1 small group <grupa ~DIM:fn
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
porcja 2 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 1 bread roll
po-|gard|-a 32 contempt, scorn <pogardzić ~NOM:zero
gładki 199 smooth, even; plain (unpatterned)
patologia 2 pathology; (social) dysfunction
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
skutk|-ować 125 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 5 directive
prosz|-ek 25 powder <proch ~DIM:m
rozproszyć 15 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter =rozpraszać
diecezja 2 diocese
trop 4 trail, track; clue, lead
cesar|-ski 7 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 3 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 93 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 3 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 7 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 203 fifteen
prze-|wóz 223 transport, carriage <przewieźć ~NOM:zero
dzwon 4 bell (big)
Tatry 93 the Tatra Mountains, the Tatras
szkic 68 sketch, draft, outline
po-|sprzątać 34 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 28 invoice; texture
kusić 275 to tempt =skusić
glina 5 clay; cop (slang)
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 11 to concentrate, to focus; (się) to concentrate (on: na) <koncentrować =koncentrować ~ASP:pf
doktryna 5 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 93 visit, visiting <odwiedzić #|(noun)
mocz 81 urine
roz-|czar|-owa|-nie 3 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 41 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 117 plane, surface; level <płaski
białorus|-ki 7 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 42 to marry, to wed <ślub =poślubiać #done||(verb)
baron 593 baron
hall 66 hall, lobby
pielgrzym|-ka 1 pilgrimage <pielgrzym #|(activity)
chudy 348 thin; lean, low-fat
Konrad 195 a man’s name
getto 145 ghetto
sowa 112 owl
Gorzów 280 Gorzów (a city)
lektor 27 voice-over reader; language teacher
po-|malować 11 to paint; (się) to put on make-up <malować =malować #done
żółw 528 tortoise, turtle
piramida 32 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 3 indication <wskazać ~NOM:vn
po-|zwać 143 to sue, to take to court <zwać =pozywać #done
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <długi =przedłużać ~VRB:ić #past
gośc|-in|-ny 6 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 3 supply, provision <zaopatrzyć ~NOM:vn
doświadcz|-ony 458 experienced <doświadczyć ~PART:ny
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 47 to characterise, to mark; (się) to be marked, to be characterised (by: INS) <cecha ~VRB:ować
powol|-ny 6 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 50 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <palić =wypalać #|burn
gór|-ka 1 hill, hump <góra ~DIM:fn
wid|-n|-ieć 499 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
trybuna 5 stand, platform
okrąg 489 circle (the line)
Singapur 351 Singapore
ziomek 274 mate, buddy (informal)
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
deser 29 dessert
wędr|-ówka 1 hike, trek, wandering <wędrować #|(activity)
przy-|witać 34 to welcome, to greet; (się) to say hello (to: z) <witać =witać #arriving
słup 72 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
bon 4 voucher
premia 2 bonus (extra pay)
higiena 5 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
kurczyć 140 to shrink something; (się) to shrink =skurczyć
golf 70 golf
jacht 9 yacht
zastęp|-czy 19 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
po-|żegn|-ać 34 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
sweter 214 jumper, sweater
fajka 1 pipe (for smoking); (informal) cigarette
placek 20 flat cake, pancake
odporny 6 resistant, immune (to: na)
rozpowszechnić 37 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 1 thin pipe, tube; straw <rura ~DIM:fn
statut 9 charter, articles of association
u-|praw|-n|-ić 37 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
pastor 417 pastor, minister (of a church)
kozak 18 boot (high)
spam 4 spam (junk email)
Szkocja 44 Scotland
u-|nie-|moż|-liw|-iać 16 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 2 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 2 consumption <konsumować ~INTL:cja
patriarcha 306 patriarch
Armenia 44 Armenia
s-|kojarz|-enie 3 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 77 dust; gunpowder
ojcz|-ysty 88 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 3 food, nourishment <żywić ~NOM:vn #(faded)
hak 18 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
gówni|-any 0 shitty, crap (vulgar) <gówno #|(adjective)
motyl 279 butterfly
za-|sił|-ek 25 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 385 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 74 shortage, deficiency
za-|gub|-ić 42 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
w-|liczać 39 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 178 drone
dyktator 27 dictator
szachy 80 chess
o-|świetl|-enie 3 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 352 wire; knitting needle
zagłębie 73 coalfield, mining region, basin
mazur|-ski 7 of Masuria (the lake region) <Mazury ~ADJ:ski
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
zbrodn|-iarz 33 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 1 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 329 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 40 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 81 luggage, baggage
rozpacz 92 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 5 hypothesis
interpretować 12 to interpret =zinterpretować
skłonić 108 to induce, to prompt, to persuade; (się) to bow (to: DAT) =skłaniać
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
wuj 100 uncle
tecz|-ka 1 briefcase; folder, file <teka ~DIM:fn
dusić 275 to strangle; to stew; (się) to choke =udusić
skłon|-ny 6 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 29 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 6 expensive, costly <koszt ~ADJ:ny
komp 70 computer (informal) <komputer
sporządzić 53 to draw up, to prepare, to make =sporządzać
pluć 871 to spit =plunąć
legion 4 legion
za-|bez-|piecz|-ać 10 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <zabezpieczyć =zabezpieczyć ~ASP:ipf #|||keep …ing
komin 72 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 250 to recreate, to restore; to play back <tworzyć =odtwarzać #back
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
gigant 688 giant
od-|budować 11 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 234 member (a woman) <członek ~SFX:fem
wice-|prezydent 35 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
gier|-ka 1 (little) game <gra ~DIM:fn
za-|żądać 330 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 68 lunch
spowiedź 221 confession (in church) <spowiadać
wiać 1062 to blow (of the wind) =powiać
polować 141 to hunt (for: na) =upolować
apel|-ować 256 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 45 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 55 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
w-|nios|-k|-ować 141 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
słup|-ek 20 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliw|-iać 10 to justify, to excuse; (się) to make excuses, to justify oneself <usprawiedliwić =usprawiedliwić ~ASP:ipf #||keep …ing
wid|-ownia 36 audience; auditorium <widz ~SFX:place
po-|bór 74 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 2 division (of an army)
guz 167 bump, lump, tumour
roz-|pad 31 break-up, disintegration, decay <rozpaść ~NOM:zero
remis 4 draw, tie (in sport)
Szwed 560 Swede <Szwecja
za-|dłuż|-enie 3 debt <zadłużyć ~NOM:vn
delta 21 delta (river mouth or Greek letter)
rumuń|-ski 7 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 2 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 2 immigration <imigrować ~INTL:cja
s-|krzywdzić 53 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 30 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 4 rubble, debris
komunikować 47 to communicate, to announce; (się) to communicate (with: z) =zakomunikować
za-|not|-ować 11 to note down; to record <notować =notować ~ASP:pf
sms 967 text message
Bośnia 429 Bosnia
gener|-ator 43 generator <generować #|thing that
wulkan 4 volcano
majtki 129 knickers, underpants
banknot 9 banknote
impuls 4 impulse, stimulus
z-|ignorować 11 to ignore <ignorować =ignorować ~ASP:pf
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
supermarket 9 supermarket
zlecić 69 to commission, to assign, to order (work) =zlecać
tweet|-ować 105 to tweet <tweet =zatweetować ~VRB:ować
za-|skak|-iwać 127 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
Rom 62 Rom (one of the Roma)
szkol|-ić 1005 to train, to instruct <szkoła =wyszkolić #|(verb)
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
przysięg|-a 544 oath <przysięgać
dziad 675 (rude) old man; beggar; grandfather
chwil|-ka 1 a moment, a second <chwila ~DIM:fn
hierarchia 2 hierarchy
Teksas 115 Texas
skocz|-ek 82 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 141 to compete (with: z) <rywal ~VRB:ować
machać 16 to wave =machnąć
odsłonić 389 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
atom 4 atom
w-|pływ|-owy 45 influential <wpływ ~ADJ:owy
odzwierciedlać 10 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
tarnow|-ski 7 of Tarnów <Tarnów ~ADJ:ski
minus 4 minus; drawback
krat|-ka 1 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 6 ruthless; absolute <względny ~ADJ:neg
prom 4 ferry; (space) shuttle
błona 5 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 6 open, public, not secret
cera 28 complexion, skin (of the face)
pod-|palić 50 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 142 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 2 trilogy
pszczoła 323 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 21 instalment
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 28 prefecture
sam|-o-|bój|-czy 19 suicidal, suicide <samobójca #|||(adjective)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 11 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 6 risky <ryzyko ~ADJ:ny
star|-ost|-a 978 district governor; class representative <stary #|-ness
swo|-isty 88 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 2 (electoral) law, (tax) code
gorzki 7 bitter
londyń|-ski 7 London, of London <Londyn ~ADJ:ski
sedno 14 heart (of the matter), crux, essence
brew 611 eyebrow
gacie 205 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 3 tiredness <zmęczyć ~NOM:vn
tanc|-erz 33 dancer <taniec ~SFX:arz
hormon 4 hormone
zakon|-nic|-a 26 nun <zakonnik
śród-|mieści|-e 40 city centre <miasto #in the middle of
rzeź 377 slaughter, massacre
szwajcar|-ski 7 Swiss <Szwajcaria ~ADJ:ski
latarnia 36 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 2 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
szambo 14 cesspit, septic tank
pułk 13 regiment
za-|łatw|-iać 10 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <załatwić =załatwić ~ASP:ipf #||keep …ing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 21 steelworks
wykroczenie 3 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 59 a woman’s name
ekscytować 158 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 3 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 11 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 379 to bloom, flower; to flourish =zakwitnąć
Madagaskar 351 Madagascar
roz-|czar|-ować 11 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
obe-|jś|-cie 40 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 7 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 230 the Baltic (Sea)
Oskar 116 a man’s name
kurator 27 guardian, probation officer; curator
przy-|tulić 50 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 41 professional, expert <profesjonalny ~INTL:ista #professional
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
roz-|da|-nie 3 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 7 a certain, one (before a name) <jaki #some
rzetelny 6 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 74 selection, choice <dobrać ~NOM:zero
na-|ciskać 10 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 140 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 182 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 3 extension <przedłużyć ~NOM:vn
radar 29 radar
pod-|po-|rząd|-k|-ować 11 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
koc 202 blanket
u-|zupełn|-ienie 3 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 65 habitat, homestead ~SFX:isko #settle
Oświęcim 321 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
aktyw|-ista 41 activist <aktywny ~INTL:ista
głow|-ica 26 warhead; head (of a machine) <głowa #|thing
na-|rażać 10 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <narazić =narazić ~ASP:ipf #|strike
sztywny 6 stiff, rigid
ob-|raź|-liwy 45 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 971 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
komfort 9 comfort
cofać 16 to move back, to reverse; (się) to step back =cofnąć
kombinować 60 to scheme, to wangle; to combine =skombinować
nadzor|-czy 19 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 10 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 374 zombie
zdobić 1123 to decorate, to adorn =ozdobić
zaraz|-a 5 plague, pestilence, epidemic <zarazić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 2 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 65 tango
krzywy 0 crooked
doświadczać 10 to experience, to undergo <doświadczyć =doświadczyć
biodro 197 hip
sztandar 29 banner, flag
faworyt 35 favourite
parodia 2 parody
s-|kraść 553 to steal <kraść =kraść #off
za-|oszczędzić 53 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 6 dynamic <dynamika ~INTL:yczny
pula 83 pool, pot (of money, prizes)
tablicz|-ka 1 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
los|-owy 0 random, chance <los ~ADJ:owy #chance
opiek|-uń|-czy 19 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 3 taxation <opodatkować ~NOM:vn
Rita 21 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
syf 4 filth, a mess (slang, crude)
kwadrat 9 square
segment 9 segment, section; wall unit
psychika 24 psyche, mind
sekta 21 sect, cult
po-|więk|-sz|-ać 10 to enlarge, to increase; (się) to grow, to get bigger <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 196 sorcerer, wizard
Damian 62 a man’s name
celebryta 98 celebrity
sens|-owny 6 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 782 holder of a master’s degree
po-|ciągać 10 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 50 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 58 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 481 calibre
ryb|-ka 1 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 11 to paint (a picture) <malować =malować ~ASP:pf
wahać 16 (się) to hesitate; to vary, to fluctuate =zawahać
czerń 123 black, blackness <czarny
święc|-ić 282 to bless; to celebrate; (się) to be brewing (co się święci: what is going on) <święty =poświęcić ~VRB:ić
wał 48 embankment; shaft
Borys 62 a man’s name
kończ|-yna 5 limb <koniec #|(noun)
adopc|-ja 2 adoption <adoptować #|(noun)
gryźć 703 to bite, to chew; (się) to clash (colours) =ugryźć
dylemat 9 dilemma
ze-|rwa|-nie 3 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 18 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzen|-iać 10 to spread; (się) to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf #||keep …ing
kilo 52 kilo <kilogram
troje 304 three (children, or a mixed group)
prymitywny 6 primitive, crude
koktajl 66 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 142 to worry, to alarm; (się) to get worried <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
koch|-an|-ek 82 lover (a man) <kochać #love|…-ed|one who
z-|martw|-ienie 3 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 21 punchline, point (of a story)
po-|szanowa|-nie 3 respect <szanować ~NOM:vn #done
Mińsk 206 Minsk
kukurydza 161 maize, sweetcorn
za-|sil|-ać 10 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf #||keep …ing
za-|kłóc|-enie 3 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 11 to modify <modyfikować =modyfikować ~ASP:pf
burak 432 beetroot; (insulting) yokel, lout
kanclerz 33 chancellor
talk 13 talc, talcum powder
równa|-nie 3 equation <równać ~NOM:vn
klasyka 24 the classics
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 27 hairdresser, barber
monopol 66 monopoly
Panama 122 Panama
nadzor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 193 hunter
szyć 222 to sew =uszyć
zachwycać 101 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 3 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 696 to reconcile; (się) to agree (to: na) =pogodzić
ostrz|-e 103 blade <ostry
po-|gar|-sz|-ać 16 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
Murzyn 49 black man (an old word, now felt to be offensive)
wy-|przedz|-ać 10 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf #||keep …ing
wydaw|-niczy 19 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 312 pearl
lubuski 7 of the Lubusz region (in the west)
fanatyk 17 fanatic
czosnek 25 garlic
maść 8 ointment
szczęka 24 jaw
autentyczny 6 authentic, genuine
Kreml 375 the Kremlin
szata 21 robe, garment
operować 12 to operate (on) =zoperować
dojrzeć 182 to ripen, to mature; to catch sight of =dojrzewać
buzia 36 (affectionate) face, mouth; kiss
odsłon|-a 5 new version; page view; scene (of a play) <odsłonić
pseudo 52 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 7 gay <gej ~ADJ:ski
drzeć 462 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 311 Zabrze (a city in Silesia)
subtelny 6 subtle, delicate
rozważa|-nie 3 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 11 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 39 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 1 carrot <marchew ~DIM:fn
wy-|czu|-cie 40 feel, sense, tact <wyczuć ~NOM:vn
turbo 52 turbo, turbocharger
idol 87 idol
po-|patrzyć 71 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
norwe|-ski 7 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 21 cassette, tape
gramatyka 24 grammar
za-|rezerw|-ować 11 to book, to reserve <rezerwować =rezerwować ~ASP:pf
klub|-owy 0 club <klub ~ADJ:owy
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
nie-|let|-ni 58 underage <lato #|year|(adjective)
menadżer 116 manager
blondyn|-ka 1 blonde, fair-haired woman <blondyn ~SFX:fem
po-|leg|-ły 54 fallen, killed in action <polec ~PART:ly #done|lie|that has …
po-|średni 58 indirect; intermediate <średni #(faded)|middle
nuta 21 note (in music); hint, touch
oliwa 5 olive oil
żenujący 19 embarrassing
symbol|-izować 237 to symbolise <symbol ~VRB:ować
studnia 36 well (for water)
biel|-ić 600 to whiten, to whitewash <biały ~VRB:ić
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
pot 9 sweat
nad-|miar 29 excess, surplus <miara #over
koryto 145 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
na-|ucz|-ać 10 to teach (formal) <nauczyć =nauczyć ~ASP:ipf #||keep …ing
pomoc|-nicz|-y 19 auxiliary, ancillary <pomocnik
systemat|-yczny 6 systematic, regular <system ~INTL:yczny
łyżka 1 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 7 victorious, winning <zwycięzca ~ADJ:ski
łąka 24 meadow
szereg|-owy 0 terraced (dom szeregowy); ordinary, rank-and-file; (as a noun) private (soldier) <szereg ~ADJ:owy
nieograniczony 30 unlimited <ograniczyć
żałoba 216 mourning
mis|-ka 1 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 442 a sweet, a piece of candy <cukier ~DIM:m
od-|różn|-iać 16 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf #||keep …ing
blacha 137 sheet metal; baking tray
wy-|chow|-awczy 19 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
Nepal 231 Nepal
pigułka 1 pill
perfekc|-yjny 6 perfect, flawless <perfekcja ~INTL:yjny
ciążyć 439 to weigh (on: na)
fan|-ka 1 fan (a woman) <fan ~SFX:fem
spektrum 61 spectrum
o-|zdob|-ny 6 decorative, ornamental <ozdoba ~ADJ:ny
Liban 115 Lebanon
truć 222 to poison =otruć
przy-|kryw|-ka 1 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 3 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 10 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 2 bond (in finance)
skarpet|-ka 1 sock <skarpeta ~DIM:fn
ob-|rób|-ka 1 processing, treatment <obrobić ~NOM:ek #all around|do
cham 434 boor, lout
alfabet 9 alphabet
elewacja 2 façade
belka 1 beam (of wood)
pospolity 130 common, ordinary
biżuteria 2 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 9 doctorate, PhD <doktor #|(noun)
dynamika 24 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 1121 grain, cereals
wdowa 112 widow
ring 13 boxing ring
kreska 1 line, dash, stroke
autonomia 2 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
pasożyt 215 parasite
brud 31 dirt
zwierz|-ak 55 animal, pet <zwierzę #|(informal)
robak 55 worm, bug
samiec 944 male (of an animal) <sam
pal|-ny 0 flammable, combustible; (broń palna) a firearm <palić ~ADJ:alny
s-|pierdolić 50 to screw up, to wreck (vulgar); to run off (vulgar) <pierdolić =spierdalać #done
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
od-|cień 139 shade, hue <cień #off
za-|braniać 101 to forbid, to ban <zabronić =zabronić ~ASP:ipf
praktyk|-ować 12 to practise <praktyka #practice|(verb)
pancer|-ny 0 armoured <pancerz ~ADJ:ny
upamiętniać 16 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive; rival <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 19 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
wy-|kończ|-yć 15 to finish off; to wear out <kończyć =wykańczać #to the end
o-|pas|-ka 1 band (round the head or the arm); (opaska uciskowa) tourniquet <pas ~NOM:ek #around|belt|thing
prze-|j|-ęty 67 excited, moved, worried <przejąć ~PART:ny #through|take
narta 21 ski
nasto|let|-ni 58 teenage ~CMP:compound #-teen|year
prze-|mow|-a 112 speech, address <przemówić #through|speak
stadium 61 stage (of an illness, a project)
o-|pracow|-ywać 84 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 12 to occupy
menedżer 116 manager
naleśnik 168 pancake, crêpe
pała 119 truncheon; F, the lowest mark (informal)
lawa 5 lava
w-|ciskać 10 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
u-|zupełn|-ić 37 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
mąka 24 flour
elf 365 elf
s-|formuł|-owa|-nie 3 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 47 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
strzała 119 arrow
erotyczny 0 erotic
pod-|sum|-ować 11 to sum up, to summarise <sumować =podsumowywać #under
włókno 295 fibre
s-|późn|-ić 37 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
wilgot|-ny 6 damp, moist <wilgoć ~ADJ:ny
zupełny 6 complete, total
wy-|po-|wiedz|-enie 3 notice (ending a contract) <wypowiedzieć ~NOM:vn
gruz|-iński 7 Georgian <Gruzja ~ADJ:ski
kosz|-yk 18 basket <kosz ~DIM:m
panorama 5 panorama, skyline
za-|sugerować 11 to suggest, to hint <sugerować =sugerować ~ASP:pf
Monachium 200 Munich
cząst|-eczka 1 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 8 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 6 useful <pożytek ~ADJ:ny
gwałc|-iciel 87 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 8 uncertainty <niepewny ~SFX:osc
zmagać 16 (się) to struggle, to grapple (with: z)
kub|-ański 7 Cuban <Kuba ~ADJ:ski #Cuba
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 3 counteraction <przeciwdziałać ~NOM:vn
ława 5 bench; coffee table
na-|po|-ić 510 to give a drink to, to water (animals) <poić =poić #full
milicja 2 militia; police (in communist Poland)
akustyczny 0 acoustic
poprzedzać 10 to precede, to come before <poprzedzić =poprzedzić
pierścion|-ek 20 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 3 surprise, astonishment <zdziwić ~NOM:vn
bas 4 bass (a voice, a guitar)
walnąć 95 to hit, to bang, to whack <walić =walić
mobiliz|-acja 2 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 3 warming; insulation <ocieplić ~NOM:vn
po-|strzel|-ić 50 to shoot and wound <strzelić #(faded)|shoot|(verb)
biuletyn 4 bulletin, newsletter
matma 5 maths (school slang) <matematyka
zainicjować 11 to initiate =inicjować
koordyn|-ator 27 coordinator <koordynować #|one who
łow|-ca 46 hunter <łowić ~SFX:agent
portugal|-ski 7 Portuguese <Portugalia ~ADJ:ski
animować 90 to animate
fach|-owiec 102 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 21 envelope
szpieg 171 spy
s-|tocz|-nia 36 shipyard <toczyć ~SFX:place #down|roll
trening|-owy 0 training <trening ~ADJ:owy
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
prze-|wozić 409 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 59 lip
za-|kwalifikować 11 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
sensacja 2 sensation
prac|-ownicz|-y 19 workers’, staff- <pracownik #|the … one
do-|tyk 13 touch <dotykać #as far as|touch
pluton 4 platoon; Pluto; plutonium
klon 737 maple (klonu); clone (klona)
dzik 55 wild boar <dziki
u-|kształt|-ować 11 to shape, form; (się) to take shape, to form <kształtować =kształtować ~ASP:pf
magister|-ski 7 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 108 to protect (from: przed) <chronić =chronić ~ASP:pf
jeleń 372 stag, red deer; (informal) sucker
terminal 149 terminal
zając 1106 hare
Aleksandra 293 a first name
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 2 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 10 to make fun of, to ridicule; (się) to make fun, to laugh (at: z) <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 28 row, scene
Tunezja 44 Tunisia
krzywdzić 147 to harm, to hurt, to wrong =skrzywdzić
dedykować 60 to dedicate =zadedykować
sierota 21 orphan
błyszczeć 146 to shine, gleam
głup|-iec 472 fool <głupi #stupid|one who
krata 21 bars, grating; check (pattern)
do-|cel|-owy 0 target, final <cel ~ADJ:owy #to|goal
reaktor 43 reactor
centy-|metr 43 centimetre; tape measure <metr #hundredth
z-|lot 9 rally, gathering <zlecieć ~NOM:zero #together|flight
za-|deklarować 11 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 20 nook, quiet corner <kąt ~DIM:m #behind|corner|little
Belgrad 425 Belgrade
nić 488 thread
interfejs 4 interface
kryształ 48 crystal
narzeka|-nie 3 complaining <narzekać ~NOM:vn
osiedlić 173 (się) to settle =osiedlać
u-|biór 74 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 15 to measure out; to aim <mierzyć =wymierzać #out
papie|-ski 7 papal <papież ~ADJ:ski
oszczędzić 53 to save; to spare =oszczędzać
taktycz|-ny 0 tactical <taktyka ~ADJ:ny
s-|płacić 69 to pay off, to repay <płacić =spłacać #down
elegancki 680 elegant, smart
roz-|patrzyć 15 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 223 frost, freezing weather
za-|brzmieć 578 to sound, to ring out <brzmieć =brzmieć #starting
kurz 81 dust
frustr|-acja 2 frustration <frustrować ~INTL:cja
los|-owa|-nie 3 draw (of lots, a lottery) <losować ~NOM:vn #lot
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
mur|-owany 0 brick, stone; dead certain (informal) <murować ~PART:ny #wall
rockowy 0 rock (music)
luksus 4 luxury
selekcja 2 selection
dyplomata 98 diplomat
wygoda 107 comfort, convenience
ob-|rot|-owy 0 revolving <obrót ~ADJ:owy
prze-|sł|-anka 1 premise, indication <przesłać #ahead|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
kulinarny 0 culinary, cookery
ekspoz|-ycja 2 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 14 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 3 reasoning <rozumować ~NOM:vn
anulować 12 to cancel, annul
z-|niż|-ka 1 discount, reduction <zniżyć ~NOM:ek #down|low
specjalizacja 2 specialisation
wróż|-ka 1 fairy; fortune-teller <wróżyć ~SFX:fem #tell fortunes
etycz|-ny 0 ethical <etyka ~ADJ:ny
konwój 111 convoy
zamożny 6 wealthy, well-off
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 234 champion, master (woman) <mistrz ~SFX:fem
w-|draż|-ać 10 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf #||keep …ing
zaćm|-ienie 3 eclipse <zaćmić ~NOM:vn
bałty|-cki 7 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 134 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
po-|sel|-ski 7 parliamentary, of a member of parliament <poseł ~ADJ:ski
są-|siad|-ka 1 neighbour (woman) <sąsiad ~SFX:fem
smród 86 stench <śmierdzieć
dydaktyczny 0 teaching, didactic
prze-|jebać 187 to blow, to lose (vulgar); (mieć przejebane) to be in deep trouble (vulgar) <jebać #through
blisk|-ość 8 closeness <bliski ~SFX:osc
jutrz|-ejszy 152 tomorrow’s <jutro #|of …
gapić 268 (się) to stare, to gape (at: na)
pudło 120 box; (at shooting) a miss
u-|pamięt|-n|-ić 37 to commemorate <pamiętny =upamiętniać ~VRB:ić #make
tablet 352 tablet (the computer)
faszysta 41 fascist
migrant 35 migrant
ołów|-ek 20 pencil <ołów #|thing
kop|-acz 33 digger; (poor) footballer (contemptuous) <kopać ~SFX:agent
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 5 disgrace, shame
patent 9 patent; (informal) clever trick
socjologia 2 sociology
wy-|kopać 135 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 10 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 317 to transport <wieźć =przewozić #across
garnek 20 pot, saucepan
molestować 185 to harass, molest
antybiotyk 13 antibiotic
sztucz|-ka 1 trick <sztuka ~DIM:fn
Wilno 487 Vilnius
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
mal|-eć 499 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
macica 26 womb, uterus
kaloria 2 calorie
w-|kracz|-ać 16 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf #||keep …ing
seks|-ualn|-ość 8 sexuality <seksualny ~SFX:osc
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 354 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
paskudny 6 nasty, ugly
cywiliz|-ować 90 to civilise <cywilizacja ~VRB:ować #civilisation
u-|dokument|-ować 11 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 439 (się) to concern, be about (bookish)
z-|dominować 11 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 1 fight, brawl <bić ~NOM:ek
noweliz|-acja 2 amendment (of a law) <nowelizować ~INTL:cja
maszyn|-owy 0 machine <maszyna ~ADJ:owy
Nigeria 44 Nigeria
u-|sprawiedliw|-ienie 3 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 24 chronicle
partner|-stwo 14 partnership <partner ~SFX:stwo
po-|ciesz|-enie 3 consolation <pocieszyć ~NOM:vn
Wielkopolska 255 Greater Poland (the region around Poznań)
zazdrość 8 envy, jealousy
ws-|trząs 4 shock, tremor <wstrząsnąć
prze-|gapić 42 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 11 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 3 illusion <łudzić ~NOM:vn #done
harmonia 2 harmony; accordion
ssać 976 to suck
u-|spokaj|-ać 16 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf #||keep …ing
kwartał 48 quarter (of a year)
irań|-ski 7 Iranian <Iran ~ADJ:ski
ekspansja 2 expansion
o-|żyw|-ić 42 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
rat|-ownik 17 rescuer, lifeguard <ratować ~SFX:nik
republikanin 211 Republican
głoś|-nik 18 loudspeaker <głośny ~SFX:nik
kolczyk 18 earring
drzew|-ko 51 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
nuda 32 boredom; bore (a person)
prywatyz|-acja 2 privatisation <prywatyzować ~INTL:cja
irlandz|-ki 7 Irish <Irlandia ~ADJ:ski
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
ogniwo 14 link (of a chain); cell (solar)
zbaw|-ienie 3 salvation <zbawić ~NOM:vn
pierwiast|-ek 20 (chemical) element; root (in mathematics) <pierwszy #first|thing
księż|-na 160 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 2 concentration <koncentrować ~INTL:cja
Karaiby 80 the Caribbean
wydoby|-wać 10 to extract, to get out; to mine; (się) to get out, to come out (of: z) <wydobyć =wydobyć ~ASP:ipf #|keep …ing
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
inter-|aktyw|-ny 0 interactive <aktywny ~ADJ:ny #between|active
potom|-stwo 14 offspring <potomek ~SFX:stwo
sponsor|-ować 12 to sponsor <sponsor ~VRB:ować
hrabia 712 count (nobleman)
truc|-izna 117 poison <truć #|(noun)
roz-|mów|-ca 46 the person one is talking to <rozmowa ~SFX:agent
parter 29 ground floor
po-|ży|-tek 25 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 3 lap <okrążyć ~NOM:vn
zieleń 123 green; greenery <zielony
siać 955 to sow, to spread =posiać
widmo 14 spectre, ghost; spectrum
stos|-owny 6 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 5 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 2 stability, stabilisation <stabilizować ~INTL:cja
motto 145 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 874 canvas, linen
karton 4 cardboard; carton
krzew 4 shrub
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
laser 43 laser
prze-|wod|-ni 58 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 161 orange (the fruit)
nie-|jasny 159 unclear <jasny ~ADJ:neg #not|clear
jad 31 venom, poison
piorun 72 thunderbolt, lightning
głuchy 369 deaf; dull (of a sound)
limuzyna 5 limousine
Zofia 2 a first name
żreć 1156 to scoff, to gobble; to eat (of animals) =zeżreć
pornografia 2 pornography
Chopin 62 Chopin
łap|-ówka 1 bribe <łapa
w-|ciel|-ić 50 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
grzbiet 9 back (of an animal); ridge; spine (of a book)
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 5 fabric <tkać #|(noun)
po-|śpiech 77 hurry, haste <pospieszyć #(faded)|hurry
dwieście 673 two hundred
autyzm 4 autism
pod-|karpac|-ki 7 of the Podkarpacie region (in the south-east) ~ADJ:ski #at the foot of|Carpathians
s-|kryt|-yk|-ować 11 to criticise <krytykować =krytykować ~ASP:pf
dżungla 2 jungle
wredny 6 mean, nasty (informal)
po-|wiad|-om|-ić 42 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
wy-|lecieć 183 to fly out, take off; to get fired (informal) <lecieć =wylatywać #out
komandor 27 captain (in the navy)
podły 155 mean, vile; foul, wretched
wy-|równ|-ać 34 to level, to even out; to equalise <równać =wyrównywać #to the end
inger|-encja 2 interference, intervention <ingerować ~INTL:cja
tapeta 21 wallpaper
jarać 38 to smoke (informal); (się) to be thrilled (about: INS) (slang)
truskawka 1 strawberry
kapusta 194 cabbage
egzotyczny 6 exotic
patron|-at 9 patronage, auspices <patron #|(noun)
u-|chylić 50 to open a little; to lift, to repeal; (się) to dodge, to evade (od) <chylić =uchylać #away
pianino 14 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
prze-|liczyć 15 to count (over); to convert (money); (się) to miscalculate <liczyć =przeliczać #over
czarn|-o-|skór|-y 148 Black, dark-skinned <czarny ~CMP:compound #black||skin
kompozytor 27 composer <komponować
figur|-ka 1 figurine <figura ~DIM:fn
azyl 66 asylum
kontrast 79 contrast
bransolet|-ka 1 bracelet <bransoleta ~DIM:fn
wy-|walcz|-yć 15 to win, to gain (by fighting) <walczyć #out
fundament|-alny 0 fundamental <fundament ~INTL:alny
na-|pęd|-owy 0 driving, drive; (olej napędowy) diesel <napęd ~ADJ:owy
sokół 554 falcon
pchać 10 to push; (się) to push one’s way in, to push and shove =pchnąć
pośrednik 17 middleman, agent
czaić 641 (się) to lurk, to lie in wait; to get it, to understand (informal)
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
piana 5 foam
kp|-ina 5 mockery, a joke <kpić #|(noun)
historyj|-ka 1 short story, anecdote <historia ~DIM:fn #story
Mazowsze 311 Mazovia (the region around Warsaw)
dział|-acz|-ka 1 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 15 to lengthen, extend; (się) to get longer <długi =wydłużać ~VRB:ić #out
handl|-arz 33 dealer, trader <handel ~SFX:arz
zachodni|-o-|pomorski 7 West Pomeranian <pomorski ~CMP:compound #west||Pomeranian
nie-|po-|wodz|-enie 3 failure <powodzenie ~ADJ:neg
bibl|-ijny 0 biblical <biblia ~INTL:yjny
sekretar|-ka 1 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
kreacja 2 creation; outfit
za-|wołać 34 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 251 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
pasażer|-ski 7 passenger <pasażer ~ADJ:ski
wy-|ruszać 124 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
dup|-ek 274 arsehole, jerk (vulgar) <dupa #|one who
wywierać 10 to exert (influence, pressure) =wywrzeć
mord 31 murder
oblężenie 3 siege
rekord|-owy 0 record (as in record year) <rekord ~ADJ:owy
Rzymianin 150 Roman
z-|integrować 11 to integrate <integrować =integrować ~ASP:pf
inspekcja 2 inspection
wice-|premier 27 deputy prime minister <premier #deputy
idiot|-yczny 6 idiotic <idiota ~INTL:yczny
instancja 2 level (of a court or office), authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 24 eyelid <wieko #over|lid
Mołdawia 44 Moldova
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 203 thirteen
spryt|-ny 6 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 3 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 20 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 69 to enrich; (się) to get rich <bogacić =wzbogacać #up
cytryna 5 lemon
słów|-ko 51 word (to learn), little word <słowo ~DIM:fn
czcionka 1 font, typeface
skarż|-yć 94 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 11 to reduce <redukować =redukować ~ASP:pf
instynkt 9 instinct
potępiać 10 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować #target|(verb)
folia 2 plastic film, cling film; (metal) foil
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
gum|-owy 0 rubber <guma ~ADJ:owy
baner 297 banner (advertising)
pedagog 171 educator, school counsellor
morał 48 moral (of a story)
beton|-owy 0 concrete <beton ~ADJ:owy
koch|-an|-ka 1 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 41 journalist, commentator
ofensywa 5 offensive
skłaniać 16 to induce, to prompt, to persuade; (się) to be inclined, to lean (towards: do, ku) <skłonić =skłonić
cnota 440 virtue
synonim 4 synonym
adoptować 12 to adopt (a child, an animal) =zaadoptować
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 46 liar <kłamać ~SFX:agent
roz-|patr|-ywać 84 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerz|-ać 10 to widen, to extend, to expand; (się) to widen, to spread <rozszerzyć =rozszerzyć ~ASP:ipf #||keep …ing
rekin 70 shark
prze-|kl|-eństwo 14 swear word, curse <przekląć ~SFX:stwo
lokomotywa 5 locomotive, engine
estetyka 24 aesthetics, look
hokej 710 ice hockey
zer|-owy 0 zero <zero ~ADJ:owy
metafora 28 metaphor
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 282 to rape =zgwałcić
nie-|odpowied|-ni 58 unsuitable, inappropriate <odpowiedni ~ADJ:neg
brednia 36 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
s-|pak|-ować 11 to pack, to wrap; (się) to pack one’s things <pakować =pakować ~ASP:pf
komplement 9 compliment
rezerw|-owy 0 reserve, substitute <rezerwa ~ADJ:owy
parlamentarzysta 41 member of parliament <parlament
s-|chwytać 34 to catch, seize <chwytać =chwytać #done
przestępczy 19 criminal
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
prze-|łom|-owy 0 groundbreaking <przełom ~ADJ:owy
przeklinać 16 to swear, curse =przekląć
wyzwolić 1099 to liberate, to free, to release =wyzwalać
niemy 0 mute; silent (of a film)
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 1 one-zloty coin, a zloty <złoty
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 20 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 16 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 148 gloomy, grim
zioło 486 herb
perski 7 Persian
wiadro 197 bucket
biur|-o-|krac|-ja 2 bureaucracy <biuro ~CMP:compound #||rule
o-|zdobić 855 to decorate, to adorn <zdobić =zdobić ~ASP:pf
nad-|u-|żywać 10 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 20 glass (for wine, vodka) <kielich ~DIM:m
pękać 16 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 1 lens <soczewica ~DIM:fn
bliźni|-ak 338 twin <bliźni #near|the … one
za-|ostrz|-yć 15 to sharpen; to tighten up (rules); (się) to get worse, to intensify <ostry =zaostrzać ~VRB:ić #make
konkurować 47 to compete
s-|kurwy|syn 962 son of a bitch (vulgar) <kurwa #out of|whore|son
uprzejmy 6 polite, kind
wokalista 41 singer, vocalist
szlag 13 (only in curses) szlag by to trafił!: damn it!
apostoł 191 apostle
hasztag 13 hashtag
młyn 72 mill
farmaceut|-yczny 0 pharmaceutical <farmaceuta ~INTL:yczny
skrzypce 960 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 16 to look, to glance (at: na) =spojrzeć #(faded)
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
komunalny 0 municipal, council (as in council flat)
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
larwa 5 larva
wy-|cof|-ywać 84 to withdraw, to pull out; (się) to pull out, to back out (of: z) <wycofać =wycofać ~ASP:ipf
darow|-izna 117 donation <darować #|(noun)
poziom|-y 0 horizontal <poziom
immunitet 9 immunity (from the law)
u-|rosnąć 568 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 708 nail (for a hammer)
Jerozolima 122 Jerusalem
zadowol|-enie 3 satisfaction <zadowolić ~NOM:vn
iskra 308 spark
mnożyć 797 to multiply; (się) to multiply, to breed =pomnożyć
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
wy-|czyn 4 feat, exploit <czyn
Estonia 44 Estonia
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
lecz|-niczy 19 medicinal, therapeutic <leczyć #|(adjective)
narzeczona 160 fiancée
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
przewodnictwo 14 chairmanship, leadership
symulacja 2 simulation
system|-owy 0 systemic, system <system ~ADJ:owy
faszyzm 4 fascism
empatia 2 empathy
wąs 72 moustache (often plural: wąsy); whisker
wiel|-o-|ryb 70 whale <ryba ~CMP:compound #great||fish
fikcja 2 fiction
z-|łoż|-e 529 deposit (of ore, gas) <złożyć #together|lay
majdan 4 belongings, stuff (informal); (Majdan) the central square of Kyiv
grafik 17 graphic designer <grafika
teologia 2 theology
Kosowo 487 Kosovo
o-|słab|-ienie 3 weakness, weakening <osłabić ~NOM:vn
tona 5 tonne, ton
apetyt 9 appetite
Cygan 443 Gypsy (the politer word is Rom)
krzak 491 bush
kapela 83 band (rock, folk)
tłumić 179 to suppress, to stifle, to muffle =stłumić
fraza 5 phrase
jedn|-o-|czes|-ny 159 simultaneous <czas ~CMP:compound #one||time
ster 29 rudder, helm
rys 4 feature, trait; outline
gęst|-ość 8 density <gęsty ~SFX:osc
boj|-ownik 17 fighter (for a cause) <bój ~SFX:nik
humanitarny 6 humanitarian
fabul|-arny 0 with a plot; (film fabularny) feature film <fabuła ~INTL:alny
u-|chronić 225 to protect, to save from <chronić #away
za-|mieszać 34 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
panien|-ka 1 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 46 counsellor (radca prawny: legal adviser) <radzić ~SFX:agent
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
Libia 44 Libya
nie-|zadowol|-ony 30 dissatisfied, displeased <zadowolony ~ADJ:neg
mason 49 Freemason
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
powódź 497 flood
now|-o-|jor|-ski 7 New York ~CMP:compound #New||York
pod-|po-|wiadać 22 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 3 notice, notification <zawiadomić ~NOM:vn
przystań 123 harbour, marina; haven
właśc|-iciel|-ka 1 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 1 player, competitor (a woman) <zawodnik ~SFX:fem
milion|-er 27 millionaire <milion #|one who
prze-|czu|-cie 40 premonition, hunch <przeczuć ~NOM:vn
legalizacja 2 legalisation
burger 433 burger
syrena 5 mermaid; siren
o-|brzeż|-e 103 edge, outskirts <brzeg
prze-|kształc|-enie 3 transformation <przekształcić ~NOM:vn
z-|rywać 10 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <zerwać =zerwać ~ASP:ipf
mistrzowski 7 championship; masterly <mistrz
jezd|-nia 36 roadway, carriageway <jeździć ~SFX:place #drive
Kopenhaga 376 Copenhagen
iryt|-ujący 19 irritating <irytować ~PART:acy
szkielet 9 skeleton
za-|gospodar|-ować 11 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
skandynaw|-ski 7 Scandinavian <Skandynawia ~ADJ:ski
kolegium 61 college; panel, board
szczec|-iński 7 of Szczecin <Szczecin ~ADJ:ski
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 18 student hall of residence <akademia #|(noun)
lew|-ac|-two 14 lefties (contemptuous) <lewak ~SFX:stwo #left|one who|-hood, -dom
wybaczać 16 to forgive, to excuse <wybaczyć =wybaczyć
za-|por|-a 207 dam; barrier ~NOM:zero #shut|push
pub 4 pub
faszystow|-ski 7 fascist <faszysta ~ADJ:ski
żyw|-ot 169 life (literary) <żyć
malina 5 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 11 to tidy, to put in order <porządkować =porządkować ~ASP:pf
alergia 2 allergy
zadowolić 50 to satisfy, to please; (się) to make do, to content oneself (with: INS) =zadowalać
intymny 6 intimate
lakier 29 varnish, lacquer; (do włosów) hairspray
pięta 21 heel
idiot|-ka 1 idiot (a woman) <idiota ~SFX:fem
mazurek 373 mazurka (a dance); flat Easter cake with icing
lig|-owy 0 league <liga ~ADJ:owy
ws-|pomóc 1081 to support, to aid <pomóc =wspomagać #up
z-|mierzch 77 dusk, twilight <zmierzchać #done|dark
u-|walniać 10 to free, to release; (się) to free oneself, to get rid (of: od) <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 118 tower block, high-rise <wieża
wy-|lot 9 departure (by air); outlet, end (of a street) <wylecieć ~NOM:zero
harmonogram 4 timetable, schedule
u-|świadam|-iać 10 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf #||keep …ing
ruch|-ać 97 to screw, to have sex with (vulgar) <ruch =wyruchać #|(verb)
u-|ruch|-am|-iać 10 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
kresk|-ówka 1 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 78 to work for a while; to work on <pracować #a while
myśliw|-iec 118 fighter plane <myśliwy #hunter|the … one
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 3 revelation <objawić ~NOM:vn
dynastia 2 dynasty
kibic|-ować 47 to support, to root for <kibic ~VRB:ować
wy-|przeda|-ż 92 sale, clearance <wyprzedać #to the end|sell|(noun)
wtórny 0 secondary; unoriginal
nie-|u-|nik|-niony 30 inevitable <uniknąć #not|away|vanish
wy-|jś|-ci|-owy 0 starting, initial; output <wyjście ~ADJ:owy
chromy 0 lame (old-fashioned)
sakrament 9 sacrament
dziekan 49 dean
po-|wita|-nie 3 welcome, greeting <powitać ~NOM:vn
bomb|-owy 0 bomb; (informal) terrific <bomba ~ADJ:owy
trofeum 61 trophy
czad 31 carbon monoxide; (informal) something great: ale czad!, how cool!
chwyt 9 grip, hold; trick <chwycić
po-|chwał|-a 119 praise <pochwalić ~NOM:zero #done|praise
u-|tożsam|-iać 10 to identify, to equate (with: z); (się) to identify (with: z) <utożsamić =utożsamić ~ASP:ipf #make|identical|keep …ing
siat|-k|-arz 33 volleyball player <siatka ~SFX:arz #net
rolka 1 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
wy-|liczyć 15 to calculate; to list, to enumerate <liczyć =wyliczać #out
nawias 4 bracket
kulisa 5 (mostly plural, kulisy) the wings of a stage; (za kulisami) behind the scenes
karate 52 karate
wójt 329 head of a rural commune
dwu|tlen|-ek 25 dioxide <tlenek ~CMP:number #two|oxygen|(noun)
po-|dziel|-ać 10 to share (a view) <dzielić ~ASP:ipf #(faded)||keep …ing
wędrować 47 to wander, to hike =powędrować
misjon|-arz 33 missionary <misja ~SFX:arz
kosmita 98 alien, extraterrestrial <kosmos
handl|-ować 141 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 2 surgery (the field) <chirurg #|(noun)
roz-|licz|-enie 3 settlement (of accounts) <rozliczyć ~NOM:vn
dubbing 13 dubbing
dyżur 29 duty (one’s turn on duty)
wiatr|-ak 18 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
rejestrac|-yjny 0 registration <rejestracja ~INTL:yjny
manager 116 manager (also spelt menedżer)
paranoja 192 paranoia
wy-|prób|-ować 11 to try out, test <próbować #out
musical 66 musical (a show)
Malezja 44 Malaysia
Słowianin 150 a Slav
z-|de-|nerw|-ować 11 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
urna 5 urn; ballot box
Etiopia 44 Ethiopia
masaż 81 massage
u-|rządzać 10 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 17 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
klapa 5 flap, hatch; flop, failure
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 11 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
belgij|-ski 7 Belgian <Belgia ~ADJ:ski
z-|wrot|-ny 6 return; returnable (butelka zwrotna); turning (punkt zwrotny: turning point); reflexive <zwrot ~ADJ:ny
sierżant 35 sergeant
traf|-ny 6 apt, accurate <trafić ~ADJ:ny
jagoda 107 bilberry, blueberry; berry
grawitacja 2 gravity
wyłonić 108 to select; (się) to emerge =wyłaniać
u-|honor|-ować 11 to honour, to give an award to <honorować #done
szpital|-ny 0 hospital <szpital ~ADJ:ny
pad 31 gamepad, controller (informal)
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 3 referral <skierować ~NOM:vn
po-|mieścić 99 to hold, to accommodate, to fit <mieścić =mieścić #done
nie-|s-|kończ|-ony 30 infinite, endless <skończyć ~PART:ny #not|done|end
mięs|-ny 159 meat, made of meat <mięso ~ADJ:ny
widel|-ec 283 fork <widły #|little
u-|czyn|-ek 25 deed <uczynić ~NOM:ek
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
przyjaźn|-ić 920 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
kwalifikac|-yjny 0 qualifying; (rozmowa kwalifikacyjna) job interview <kwalifikacja ~INTL:yjny
od-|najd|-ywać 84 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć ~ASP:ipf #back
dziesięcio|leci|-e 73 decade; tenth anniversary <lato ~CMP:number #ten|years|(noun)
homofobia 2 homophobia
drastyczny 6 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 4 lens (of a camera)
manifest 79 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 5 range; scale (in music)
od-|dech|-owy 0 respiratory, breathing <oddech ~ADJ:owy
paka 24 crate; (slang) gang, jail
skazić 131 to contaminate =skażać
po-|witać 34 to welcome, to greet <witać =witać ~ASP:pf
korespondent 35 correspondent
z-|wiast|-un 72 trailer (of a film); herald <zwiastować #(faded)|news|one who
po-|psuć 104 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 4 paradox
raca 26 flare, rocket (a signal, a firework)
przy-|mierz|-e 103 alliance, covenant #to|peace
stok 13 slope
prze-|strasz|-yć 15 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 16 to knock (at a door) =zapukać
flora 28 flora
pary|-ski 7 Paris, Parisian <Paryż ~ADJ:ski
stopni|-owy 0 gradual <stopień ~ADJ:owy
arogancja 2 arrogance
nora 28 burrow; dump, hovel
za-|rząd|-ca 46 administrator, manager (of a building) <zarządzać ~SFX:agent #(faded)|rule|one who
o-|la|-ć 156 to ignore, to not bother with (slang) <lać =olewać #all over
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
monarchia 2 monarchy
Syberia 44 Siberia
róż|-aniec 186 rosary <róża #rose|thing
patelnia 36 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 571 to get out; (się) to get out <dostać =wydostawać #out
przy-|zwol|-enie 3 consent, permission (bookish; often silent) ~NOM:vn #to|allow|…-ing
farmer 27 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 17 singer <śpiewać ~SFX:agent
kwaś|-ny 6 sour <kwas ~ADJ:ny
skór|-ka 1 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 262 birch
prze-|pełn|-ić 37 to overfill <pełny =przepełniać ~VRB:ić #too much
za-|pał 48 enthusiasm, zeal <zapalić ~NOM:zero
ład 31 order, harmony
star|-os|-two 14 district council offices (of a powiat) <starosta ~SFX:stwo
hol 66 hall, lobby; tow
kupon 4 coupon
w-|pierdol 66 a beating (vulgar) <wpierdolić ~NOM:zero
nie-|śmiały 54 shy <śmiały ~ADJ:neg
skandal|-iczny 0 scandalous <skandal ~INTL:yczny
knajpa 5 pub, bar (informal)
za-|chwyt 9 delight, admiration <zachwycić #|grasp
hrab|-stwo 14 county <hrabia ~SFX:stwo
obrzęd 31 rite, ceremony
za-|tru|-cie 40 poisoning <zatruć ~NOM:vn
bat 169 whip
urazić 131 to offend, to hurt =urażać
apokalipsa 5 apocalypse
zwierz|-ęcy 19 animal <zwierzę #beast|of …
wid|-owisko 65 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 3 breathing <oddychać ~NOM:vn
demograf|-iczny 0 demographic <demografia ~INTL:yczny
o-|słab|-ić 42 to weaken <słaby =osłabiać ~VRB:ić #make
alkohol|-ik 17 alcoholic <alkohol #|one who
wy-|szkol|-ić 50 to train, to instruct <szkolić =szkolić ~ASP:pf
amator|-ski 7 amateur <amator ~ADJ:ski
islam|-ista 41 Islamist <islam ~INTL:ista
mundial 66 World Cup (in football)
whisky 366 whisky
prze-|do-|stać 406 (się) to get through <dostać =przedostawać #through
torturować 12 to torture
wywrzeć 285 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
przy-|czep|-a 5 trailer; (przyczepa kempingowa) caravan <przyczepić ~NOM:zero
aktu|-aln|-ość 8 being up to date; (aktualności) the news <aktualny ~SFX:osc
Bieszczady 80 the Bieszczady Mountains (far south-east)
po-|bud|-ka 1 wake-up call; motive <pobudzić ~NOM:ek #(faded)|wake|thing
u-|jś|-cie 40 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 136 drake <kaczka #duck|male
kawaler 116 bachelor
przy-|kaz|-ać 533 to instruct, to enjoin (bookish) <kazać =przykazywać #to
minerał 48 mineral
u-|ży|-tk|-owy 0 functional, utility <użytek ~ADJ:owy
aktor|-ski 7 acting, actor’s <aktor ~ADJ:ski
od-|ruch 77 reflex <ruch #back
łap|-ka 1 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 1 granddaughter <wnuk ~SFX:fem
harcerz 33 scout
pis|-ownia 36 spelling <pisać #|(noun)
za-|kłócać 10 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
okradać 10 to rob =okraść
przy-|chod|-nia 36 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
wykwalifikowany 0 qualified, skilled
popcorn 4 popcorn
u-|ży|-tecz|-ny 6 useful <użytek ~ADJ:ny #(faded)|use
likwidować 12 to close down, to abolish, to get rid of =zlikwidować
Białorusin 49 a Belarusian <Białoruś
za-|pomn|-ienie 3 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 42 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 10 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
Tajwan 115 Taiwan
Kenia 44 Kenya
spójny 6 coherent, consistent
lizać 771 to lick =polizać
o-|żen|-ić 108 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
trząść 1028 to shake; (się) to shiver, to tremble =zatrząść
znicz 57 candle for a grave
aranż|-acja 2 arrangement <aranżować ~INTL:cja
ochot|-nicz|-y 19 volunteer <ochotnik
za-|przyjaźn|-ić 37 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
wy-|chowa|-wca 46 class teacher; educator <wychować ~SFX:agent #to the end|rear|one who
lojalny 6 loyal
kac 264 hangover
u-|rwać 143 to tear off; to break off; (się) to come off <rwać =urywać #off
prezydent|-ura 28 presidency <prezydent #|-ure
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 29 stroke (medical) <uderzyć #(faded)|strike
spekulacja 2 speculation
bog|-ini 234 goddess <bóg ~SFX:fem #god|female
stołecz|-ny 0 of the capital <stolica ~ADJ:ny
garst|-ka 1 a handful <garść ~DIM:fn
precyz|-yjny 6 precise <precyzja ~INTL:yjny
wata 21 cotton wool; (wata cukrowa) candyfloss
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 10 to grab; (się) to clutch, to grab hold (of: GEN, za) <chwycić =chwycić
kolon|-ialny 0 colonial <kolonia ~INTL:alny
wy-|prac|-ować 11 to work out, to develop <pracować =wypracowywać #out
odwet 9 retaliation
zabór 74 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 1 candle (small) <świeca ~DIM:fn #candle
stacjonarny 0 stationary; full-time (of studies); landline (of a phone)
seans 177 showing (at a cinema); séance
pień 318 trunk (of a tree)
hektar 43 hectare
pereł|-ka 1 little pearl, gem <perła ~DIM:fn
samica 26 female (of an animal) <sam
stres|-ować 47 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 1 pin; stiletto heel
episkopat 9 the bishops of a country (as a body)
grob|-owiec 118 tomb <grób
razić 409 to dazzle; to offend, to jar
koncept 9 concept, idea
orientować 60 to orientate; (się) to know about, to find one’s way around =zorientować
z-|u-|ży|-ć 104 to use up, to consume; to wear out; (się) to wear out, to get used up <użyć =zużywać #done|(faded)|use
pochodna 209 derivative <pochodny
wy-|sta|-wać 327 to stick out, to protrude; to stand about <stać #out|stand
u-|piec 405 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 17 leftie (disparaging) <lewy #|the … one
most|-ek 300 small bridge; breastbone <most ~DIM:m
kandyd|-ować 47 to stand, run (for office) <kandydat ~VRB:ować #candidate
pielgrzym 49 pilgrim
za-|pierdalać 38 to work like mad (vulgar); to tear along (vulgar) <pierdolić #(faded)
Trój|miast|-o 1025 the Tricity (Gdańsk, Gdynia and Sopot) <miasto ~CMP:number #three|town
tonąć 470 to drown; to sink (of a ship: zatonąć) =utonąć
cham|-ski 7 boorish, rude <cham ~ADJ:ski
lobby 52 lobby
w-|rodz|-ony 30 inborn, innate <rodzić ~PART:ny #in
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
słynąć 966 to be famous (for: z) =zasłynąć
zastanow|-ienie 3 reflection, thought <zastanowić ~NOM:vn
snajper 27 sniper
blog|-er 27 blogger <blog #|one who
Wenecja 44 Venice
loteria 2 lottery
kaszel 726 cough
z-|garnąć 76 to rake together, to gather up; to bag, to grab (informal) <garnąć =zgarniać #together|gather
Genewa 122 Geneva
pokryw|-a 5 lid, cover <pokrywać
ferie 162 winter holidays (from school)
z-|mieszać 34 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 704 to heat, to warm; (się) to warm up, to get warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 3 convenience, help <ułatwić ~NOM:vn
tusz 68 ink; mascara (tusz do rzęs)
Malta 784 Malta
przyrząd 31 instrument, device
pieczęć 393 seal, stamp
o-|bud|-owa 112 casing, housing (of a device) <obudować #||(noun)
wyć 266 to howl =zawyć
tworz|-ywo 14 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
bór 74 forest (large, mostly pine)
blues 178 blues (the music)
godło 120 emblem, coat of arms
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
nie-|pełn|-o-|sprawn|-ość 8 disability <niepełnosprawny ~SFX:osc
przeciek 13 leak <przeciekać
druk|-arnia 362 printing house <drukować ~SFX:place
trądzik 13 acne
są-|siad|-ować 125 to be next (to), to border (on: z) <sąsiad ~VRB:ować
łacina 5 Latin
potrącić 69 to knock down (with a car); to deduct =potrącać
spadk|-o-|bier|-ca 46 heir <spadek ~CMP:compound #inheritance||take
ciepl|-ny 0 thermal, heat <ciepło ~ADJ:ny
prze-|jawiać 10 to display, to manifest <przejawić =przejawić ~ASP:ipf
płytki 199 shallow
za-|ryzyk|-ować 89 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
spostrzeż|-enie 3 observation <spostrzec ~NOM:vn
u-|chwycić 69 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 1 plug; plug-in <wtykać ~NOM:ek #in|stick
klocek 20 block; (klocki) building bricks (a toy)
dziedziczyć 94 to inherit =odziedziczyć
rap|-er 27 rapper <rap #|one who
plaga 59 plague
gum|-ka 1 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 21 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 1 (little) family <rodzina ~DIM:fn
szesnaście 203 sixteen
kandydat|-ka 1 candidate (a woman) <kandydat ~SFX:fem
jastrząb 476 hawk
o-|rzec 844 to rule, to pronounce (in court) <rzec =orzekać #done
kakao 52 cocoa
o-|strzał 48 shelling, fire <ostrzelać ~NOM:zero #all over|shot
do-|żywoci|-e 73 life sentence <żywot #to the end of|life
protestant 35 Protestant (a man)
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
austria|-cki 7 Austrian <Austria ~ADJ:ski
ob-|wod|-nica 26 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 36 stable (for horses) <stać ~SFX:place #stand
fontanna 5 fountain
głup|-ek 274 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 1 ham
anioł|-ek 418 little angel <anioł ~DIM:m
trauma 5 trauma
tabu 52 taboo
pizda 868 cunt; wimp (vulgar)
azot 9 nitrogen
na-|cisnąć 172 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 2 collision, clash
stodoła 323 barn
gospod|-yni 234 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 3 difficulty, obstruction <utrudnić ~NOM:vn
podważać 10 to call into question, undermine; to prise up =podważyć
kampus 4 campus
now|-o-|rod|-ek 110 newborn baby <nowy ~CMP:compound #new||be born|one who
kanon 4 canon
s-|prost|-ać 96 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 1 little pig; mumps (the illness) <świnia ~DIM:fn
okres|-owy 0 periodic, temporary <okres ~ADJ:owy
ofiar|-ować 12 to offer; to give (as a gift) <ofiara #offering|(verb)
doskonal|-ić 235 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
łono 14 womb, lap (literary)
ustaw|-o-|daw|-czy 19 legislative <ustawodawca #|||(adjective)
bierny 6 passive
lama 5 llama
za-|debiut|-ować 78 to make one’s debut <debiutować =debiutować #done
wy-|naleźć 1087 to invent <znaleźć =wynajdować #out
u-|regul|-ować 11 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 10 to cover, to block (a view) <zasłonić =zasłonić
argument|-ować 60 to argue, to give as a reason <argument ~VRB:ować
z-|bliż|-enie 3 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 180 tight, cramped
od-|cisk 13 print, imprint; corn (on a foot) <odcisnąć ~NOM:zero #off|press
kult|-owy 0 cult, iconic <kult ~ADJ:owy
opiek|-un|-ka 1 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 197 fur, fur coat
odzwierciedlić 173 to reflect, to mirror =odzwierciedlać
metropolia 2 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
twór 74 creation, formation <tworzyć
filia 2 branch (of a library, a firm)
przy-|bliż|-yć 15 to bring closer; to explain, to outline; (się) to come closer <bliski =przybliżać ~VRB:ić #close
statuet|-ka 1 statuette <statua ~DIM:fn
z-|rodz|-ić 53 to give rise to; to give birth to (literary); (się) to arise, to be born (of an idea) <rodzić #done
interweniować 47 to intervene
sejm|-ik 13 regional assembly <sejm ~DIM:m
klawisz 57 key (of a keyboard or piano)
lamp|-ka 1 (small) lamp; glass (of wine) <lampa ~DIM:fn
równoległy 54 parallel
krążek 20 disc; puck; record
szampon 4 shampoo
przy-|by|-sz 382 newcomer, stranger <przybyć #arriving|be|one who
pęd 31 rush, momentum; shoot (of a plant) <pędzić
wy-|muszać 10 to force, to extort <wymusić =wymusić ~ASP:ipf
tytuł|-owy 0 title (as in title role) <tytuł ~ADJ:owy
o-|burz|-ać 63 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf #||keep …ing
maszt 9 mast
gnój 111 dung, manure; (rude, of a man) bastard <gnić
plantacja 2 plantation
smycz 92 lead, leash
prze-|kąs|-ka 1 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 1 purge <czysty #|thing
atut 9 asset, strong point; trump (in cards)
intelekt 9 intellect
cór|-eczka 1 little daughter, dear daughter <córka ~DIM:fn
dżem 4 jam
kowal 87 blacksmith
bikini 52 bikini
now|-ina 5 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 3 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
pasterz 33 shepherd
matur|-alny 0 of the final school exams <matura ~INTL:alny
moc|-ar|-stwo 14 superpower, great power <mocarz ~SFX:stwo
puls 4 pulse
znęcać 101 (się) to bully, to torment (somebody: nad)
j|-eniec 153 prisoner of war <jąć #take|the … one
kier|-ownicz|-y 19 managerial; steering (as in steering system) <kierownik
za-|jebać 135 to nick, to steal (vulgar); to beat up, to kill (vulgar) <jebać #(faded)
wy-|prac|-owa|-nie 3 essay, composition (school) <wypracować ~NOM:vn
przestarzały 54 outdated, obsolete <stary
optycz|-ny 0 optical <optyka ~ADJ:ny
Łotwa 122 Latvia
kamizelka 1 waistcoat, vest
po-|bawić 181 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kumać 97 (slang) to get it, to understand
Hawaje 244 Hawaii
na-|ruszyć 15 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przy-|lecieć 183 to arrive by air, fly in <lecieć =przylatywać #arriving
alimenty 80 child support, alimony
wyniknąć 1088 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 3 supposition, guess <przypuścić ~NOM:vn
chłodz|-ić 147 to cool, to chill <chłodny ~VRB:ić
sentyment 9 fondness, sentiment
za-|mach|-owiec 102 bomber, assassin <zamach ~SFX:agent
życi|-o-|rys 4 CV; life story <życie ~CMP:compound #life||outline
poety|-cki 7 poetic <poeta ~ADJ:ski
slogan 4 slogan
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
palestyń|-ski 7 Palestinian <Palestyna ~ADJ:ski
inform|-ator 27 informer, informant <informować #|one who
zalogować 11 (się) to log in =logować
nie-|z-|licz|-ony 30 countless <zliczyć ~ADJ:neg #not|done|count
uczta 21 feast
u-|bez-|piecz|-eni|-owy 0 insurance <ubezpieczenie ~ADJ:owy
po-|słusz|-eństwo 14 obedience <posłuszny ~SFX:stwo
okruc|-ieństwo 14 cruelty <okrutny ~SFX:stwo
s-|pal|-iny 93 exhaust fumes <spalić #up|burn|(noun)
fantastyka 24 fantasy, science fiction
u-|gryźć 531 to bite (once) <gryźć =gryźć #off
sympat|-yk 17 sympathiser, supporter <sympatia #|one who
z-|grup|-owa|-nie 3 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 2 air conditioning <klimat
stoł|-ek 20 stool <stół ~DIM:m
etykieta 21 label; etiquette
nie-|zadowol|-enie 3 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 11 to estimate, to value <szacować =szacować ~ASP:pf
Podlasie 311 Podlasie (a region in the east)
tropikalny 0 tropical
konwersacja 2 conversation
u-|trudn|-ić 37 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
stron|-ka 1 (little) page, website (informal) <strona ~DIM:fn
łód|-ka 1 (small) boat <łódź ~DIM:fn
roz-|strzelać 34 to execute by firing squad <strzelać #apart
ewakuować 60 to evacuate; (się) to get out, to be evacuated
skórz|-any 0 leather <skóra #|(adjective)
fasola 2 beans
jeźdz|-iec 719 rider <jeździć ~SFX:agent
wy-|szukać 34 to find, to look up <szukać =wyszukiwać #out
egzystencja 2 existence
spoden|-ki 129 shorts <spodnie ~DIM:fn
lok 18 curl, lock of hair
bez-|bron|-ny 6 defenceless <broń ~ADJ:ny #without|weapon
u-|top|-ić 42 to drown, to sink; (się) to drown <topić =topić ~ASP:pf
władać 16 to rule; to have command of (a language)
zd-|ję|-ci|-owy 0 photo; (ekipa zdjęciowa) camera crew <zdjęcie ~ADJ:owy
specyfika 24 specific character
dyskurs 4 discourse
śruba 5 screw, bolt
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
ciota 21 queer, sissy (very offensive)
zespoł|-owy 0 team, collective <zespół ~ADJ:owy
kruk 55 raven
apelacja 2 appeal (in court)
na-|pływ 4 inflow, influx <napłynąć ~NOM:zero
gangster 27 gangster <gang
konsulat 9 consulate <konsul
komornik 17 bailiff
przy-|trafić 181 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 2 illusion
wy-|buchać 16 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
tama 5 dam
o-|późn|-ić 37 to delay, to hold up; (się) to be delayed, to be running late <późny =opóźniać ~VRB:ić #make
roz-|różn|-iać 10 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf #||keep …ing
roz-|liczać 10 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 10 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
susz|-a 161 drought <suchy
teści|-owa 160 mother-in-law <teść #|(noun)
od-|dal|-ać 16 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf #||keep …ing
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 16 to bet on; to surround, line <stawiać #around
Cypr 351 Cyprus
Eurowizja 44 Eurovision (the song contest)
roz-|mnażać 10 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
ostrożny 6 careful
wróbel 378 sparrow
passa 5 run (of luck)
histeria 2 hysteria, hysterics
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
narkotyk|-owy 0 drug, drugs <narkotyk ~ADJ:owy
krucjata 21 crusade
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 165 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 39 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 53 to do, cause (harm, damage) =wyrządzać
autograf 4 autograph
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
szew 1003 seam; stitch <szyć
konkurent 35 competitor, rival
u-|zgodn|-ić 37 to agree on, settle <zgodny =uzgadniać ~VRB:ić #make|in agreement
gmach 77 large building, edifice
delfin 70 dolphin
pajac 106 clown, buffoon
derby 80 derby (a match between local rivals)
do-|wieść 359 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
za-|rys 4 outline <rysować #starting|draw
staruszka 1 old lady <stary
koordyn|-acja 2 coordination <koordynować ~INTL:cja
traf|-ienie 3 hit <trafić ~NOM:vn
determinacja 2 determination
łokieć 494 elbow
kasza 26 groats, buckwheat, barley (cooked grain)
multimed|-ialny 0 multimedia <multimedia ~INTL:alny
rys|-ownik 17 illustrator, cartoonist <rysować ~SFX:nik
czat 352 chat (online)
bęben 597 drum
rzygać 38 to puke (crude)
dziób 677 beak; (of a ship) bow
kiosk 13 kiosk, newsstand
s-|prowokować 11 to provoke <prowokować =prowokować ~ASP:pf
zwarty 67 compact, dense, close-knit
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
firm|-owy 0 company (as in company car) <firma ~ADJ:owy
bezczelny 6 cheeky, insolent
o-|świec|-enie 3 enlightenment; the Enlightenment <oświecić ~NOM:vn
wietnam|-ski 7 Vietnamese <Wietnam ~ADJ:ski
brunatny 6 dark brown
referat 9 paper, presentation
pol|-ny 0 field; wild (of flowers) <pole ~ADJ:ny
licytacja 2 auction, bidding
wstążka 1 ribbon
beneficjent 35 beneficiary
łódź 497 boat
satyra 28 satire
zawór 74 valve
za-|strzec 356 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
sędz|-iow|-ski 7 judge’s, referee’s <sędzia ~ADJ:ski
metodo|-logia 2 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 3 worsening <pogorszyć ~NOM:vn
czarodziej 445 wizard <czar
autokar 29 coach (bus)
po-|czę|-cie 40 conception <począć ~NOM:vn
nocleg 13 a night’s lodging <noc
mrok 13 darkness, dusk
bawełna 5 cotton
bolszewik 17 Bolshevik
skarpeta 21 sock
esej 68 essay
autorytarny 0 authoritarian
stanik 18 bra
taksówk|-arz 33 taxi driver <taksówka ~SFX:arz
muza 5 muse; music (slang)
rat|-ownicz|-y 19 rescue <ratownik
tele-|komunik|-acja 2 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
repertuar 29 repertoire; what is on (at a cinema, a theatre)
kozioł 747 billy goat <koza
popiół 889 ash
obelga 59 insult
Szanghaj 231 Shanghai
o-|zdob|-a 216 decoration <ozdobić ~NOM:zero
od-|żyw|-ia|-nie 3 nutrition, diet <odżywiać ~NOM:vn
stoł|-owy 0 table <stół ~ADJ:owy
kret 215 mole (the animal)
przy-|toczyć 15 to quote, to cite <toczyć =przytaczać #to
po-|głos|-ka 1 rumour <głosić #here and there|voice|thing
otył|-ość 8 obesity <otyły ~SFX:osc
od-|palać 10 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
poczet 517 (na poczet) towards (a payment); (poczet sztandarowy) colour party
perkusja 2 drums, drum kit
abstrakcyjny 0 abstract
test|-owy 0 test, trial <test ~ADJ:owy
zdobyw|-ca 46 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 6 elastic, flexible
przy-|tulać 10 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
metr|-owy 0 one-metre, metre-long <metr ~ADJ:owy
przeczyć 140 to deny, to contradict =zaprzeczyć
wy-|emitować 11 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 40 disappearance <zaginąć ~NOM:vn
po-|głęb|-iać 10 to deepen; (się) to deepen, to get worse <pogłębić =pogłębić ~ASP:ipf #||keep …ing
pacjent|-ka 1 patient (a woman) <pacjent ~SFX:fem
relikwia 2 relic
szeryf 62 sheriff
młot|-ek 20 hammer <młot ~DIM:m
kasta 194 caste
szwagier 1007 brother-in-law
renta 21 pension (for people who cannot work: disability pension)
spaghetti 52 spaghetti
anty-|koncep|-cja 2 contraception <koncepcja ~INTL:cja #against|conceive
na-|gon|-ka 1 witch-hunt, smear campaign <gonić ~NOM:ek #onto|chase
plon 4 crop, yield
po-|stęp|-owy 45 progressive <postęp ~ADJ:owy
Stambuł 977 Istanbul
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
kameralny 6 intimate, small-scale; chamber (of music)
chwycić 349 to grab; (się) to clutch, to grab hold (of: GEN, za) =chwytać
prze-|kl|-ęty 67 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 189 to get in the way, to prevent <szkodzić =przeszkadzać #across
na-|jem|-nik 17 mercenary <nająć ~SFX:nik #(faded)|take
hełm 4 helmet (a soldier’s)
po-|jebać 135 to mix up, to mess up (vulgar) <jebać #(faded)
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
za-|uf|-any 1117 trusted <zaufać ~PART:ny
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 386 sociologist
nawóz 223 fertiliser, manure
kod|-ować 185 to code, to encode; to take in, to remember (informal) <kod =zakodować ~VRB:ować
słoni|-owy 0 elephant’s; (kość słoniowa) ivory <słoń ~ADJ:owy
preparat 9 preparation (a medicine, a chemical)
o-|panow|-any 0 composed, calm <opanować ~PART:ny
montować 12 to install, to fit, to mount =zamontować
fajerwerk 13 firework
pogrążyć 15 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążać
posąg 13 statue
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
abonament 9 subscription; season ticket
procesja 2 procession
rzęsa 5 eyelash
na-|daj|-nik 18 transmitter <nadać ~SFX:nik #(faded)|give
pakt 9 pact
z-|rzesz|-ać 16 to unite, to bring together (in an association) <zrzeszyć =zrzeszyć ~ASP:ipf #together|crowd|(verb)
natężenie 3 intensity
wy-|płacić 69 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
bogac|-ić 340 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
z-|rzut 9 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
wy-|po-|czyn|-ek 25 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 25 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
żebro 197 rib
próżnia 36 vacuum
cisnąć 634 to press, to pinch
upoważnić 37 to authorise =upoważniać
podkład 31 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 3 awakening <przebudzić ~NOM:vn
ciecz 92 liquid
z-|różn|-ic|-owa|-nie 3 diversity <zróżnicować ~NOM:vn
ślimak 55 snail
szampan 167 champagne
grzebać 217 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 103 borderland <granica ~NPFX:place #along|border|(noun)
Atlantyk 230 the Atlantic
szat|-nia 36 cloakroom; changing room <szata ~SFX:place
konfiguracja 2 configuration
s-|korumpować 11 to corrupt <korumpować =korumpować #done
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 80 trouble, a tight spot
maszyn|-ka 1 (maszynka do golenia) razor; small machine <maszyna ~DIM:fn
jelen|-i 58 deer’s <jeleń ~ADJ:animal #stag|of …
kontener 43 container; skip (for rubbish)
koka 24 coca; coke, cocaine (informal)
na-|rast|-ać 63 to grow, to build up <rosnąć #onto|grow|(verb)
doł|-ek 20 small hole; dimple <dół ~DIM:m #hole|little
kotlet 169 cutlet, chop
linij|-ka 1 ruler; line (of text) <linia ~DIM:fn
prze-|nik|-ać 16 to penetrate, to seep through <przeniknąć =przeniknąć ~ASP:ipf #through|pass|(verb)
kurek 20 tap; cock (of a gun)
mutacja 2 mutation; breaking of the voice
not|-ka 1 short note; (notka prasowa) press release <nota ~DIM:fn
siano 14 hay; (informal) money
pacha 137 armpit
pochwa 263 vagina; sheath, scabbard
po-|rywać 10 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
Serb 62 Serb <Serbia
mit|-o-|logia 2 mythology <mit ~CMP:compound #||study
kontrol|-er 27 inspector, controller <kontrola #|one who
cukrz|-yca 26 diabetes <cukier #sugar
parkiet 9 parquet; dance floor
gimnazj|-alny 0 lower-secondary-school <gimnazjum ~INTL:alny
kon|-ina 5 horse meat <koń ~SFX:ina #horse|meat
joga 59 yoga
czerwień 123 red, redness <czerwony
od-|now|-a 831 renewal, restoration <odnowić
akumulator 43 car battery, rechargeable battery
renowacja 2 renovation
imien|-iny 93 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 3 rescue, survival <ocalić ~NOM:vn
barykada 32 barricade
adekwatny 6 appropriate, matching
szuflada 32 drawer
bułgar|-ski 7 Bulgarian <Bułgaria ~ADJ:ski
za-|owoc|-ować 78 to bear fruit, result (in: INS) <owocować =owocować ~VRB:ować #starting|fruit
wy-|kończ|-ony 30 exhausted, worn out (informal); finished <wykończyć ~PART:ny
na-|potk|-ać 34 to come across, encounter =napotykać #onto|bump into (old)|(verb)
narzeczony 30 fiancé; (narzeczona) fiancée
śmietana 5 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 32 (informal) embarrassment, cringe
krewetka 1 prawn, shrimp
talia 2 waist; pack (of cards)
partyzant 35 partisan, guerrilla
wy-|dal|-ić 50 to expel; to excrete =wydalać #out|far|(verb)
asysta 194 assist (in sport); assistance
w-|ciel|-enie 3 incarnation <wcielić ~NOM:vn
balet 9 ballet
przy-|sług|-a 59 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 3 summary <streścić ~NOM:vn
cynk 13 zinc; (informal) a tip-off
kalkulator 43 calculator
noś|-nik 18 medium, carrier (of data, of energy) <nosić ~SFX:nik
borykać 16 (się) to struggle, to contend (with: z)
maleńki 7 tiny <mały
roztwór 74 solution (in chemistry)
Prusy 93 Prussia
pierdel 163 clink, prison (crude)
cham|-stwo 14 boorishness <cham ~SFX:stwo
moderator 27 moderator
zdesperowany 0 desperate
ospa 5 chickenpox (in full: ospa wietrzna); smallpox (ospa prawdziwa)
weterynarz 33 vet
barw|-ny 6 colourful <barwa ~ADJ:ny
terapeuta 98 therapist <terapia
wokal 66 vocals
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
zbroj|-a 192 armour (a suit of) #gear, armour
s-|pód|-nica 26 skirt <spód #||thing
męka 790 torment
nawa 5 nave, aisle (of a church)
maskotka 1 mascot; soft toy
kompleks|-owy 0 comprehensive, all-in <kompleks ~ADJ:owy
iron|-iczny 0 ironic <ironia ~INTL:yczny
problematyka 24 issues, set of problems <problem
Gniezno 695 Gniezno (the first capital of Poland)
orgazm 4 orgasm
sznur 43 rope, string
za-|nie-|dba|-nie 3 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 3 approximation <przybliżyć ~NOM:vn
aktor|-stwo 14 acting <aktor ~SFX:stwo
przy-|spieszać 10 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 60 to edit
pochłonąć 164 to absorb, engross; to swallow up =pochłaniać
po-|żąda|-nie 3 desire, lust <pożądać ~NOM:vn
drużyn|-owy 0 team <drużyna ~ADJ:owy
hodować 12 to breed, to grow =wyhodować
ob-|darz|-yć 15 to bestow (on somebody), endow <darzyć =obdarzać #all over
sekwencja 2 sequence
sushi 52 sushi
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
ćwierć 8 quarter, one fourth
mrówka 1 ant
z-|mrok 13 nightfall <mrok #done
przejrzysty 113 clear, transparent
przebacz|-enie 3 forgiveness <przebaczyć ~NOM:vn
ewidencja 2 register, records
po-|kus|-a 5 temptation <kusić ~NOM:zero #(faded)|tempt
włos|-ek 20 little hair <włos ~DIM:m
subiektywny 6 subjective
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
na-|pierdalać 38 to beat, to bash (vulgar); to hurt like hell (vulgar); (się) to fight (vulgar) <pierdolić #(faded)
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
przeciw-|stawić 42 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 53 to soothe, ease <łagodzić =łagodzić #done
po-|krew|-ny 0 related, akin <krewny #along|blood|of …
szczupły 155 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
ze-|strzelić 50 to shoot down <strzelić #down|shoot
jagielloński 7 Jagiellonian (a royal family; the university in Kraków)
osioł 848 donkey; ass, idiot
szal|-eniec 477 madman <szalony #mad|one who
konkret 9 hard fact, specific detail
bó|-stwo 14 deity <bóg ~SFX:stwo
polec 310 to fall, be killed (in battle)
profil|-owy 0 profile (zdjęcie profilowe: profile picture) <profil ~ADJ:owy
dok 13 dock
Sztokholm 115 Stockholm
hamburger 433 hamburger
diagnostyka 24 diagnostics <diagnoza
herba|t|-ka 1 (cup of) tea <herbata ~DIM:fn
bank|-ier 27 banker <bank #bank|one who
stróż 382 caretaker, watchman; (anioł stróż) guardian angel
dojrzewa|-nie 3 puberty; ripening <dojrzewać ~NOM:vn
prus|-ki 7 Prussian <Prusy ~ADJ:ski
gimnastyka 24 gymnastics, exercise
śnież|-ka 1 snowball <śnieg ~SFX:owka #snow|thing
prze-|kształc|-ać 10 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <przekształcić =przekształcić ~ASP:ipf #||keep …ing
komplikacja 2 complication
profilaktyka 24 prevention (of disease)
ob-|ycz|-aj|-owy 0 of manners, moral; (film obyczajowy) drama of everyday life <obyczaj ~ADJ:owy
szkoc|-ki 7 Scottish <Szkocja ~ADJ:ski
obraz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 1 skirmish
po-|da|-ż 92 supply (in economics) <podać #to||(noun)
po-|krzywdz|-ony 30 wronged; (the) injured party <pokrzywdzić ~PART:ny #done|harm
cerkiew 344 Orthodox church
arkusz 57 sheet (of paper)
rabin 49 rabbi
wiewiórka 1 squirrel
serdecz|-ny 6 warm, hearty <serce ~ADJ:ny
fabr|-ycz|-ny 0 factory <fabryka ~ADJ:ny
prze-|spać 915 to sleep through; (się) to have a sleep; to sleep (with: z; informal) <spać #through
kryminal|-ista 41 criminal <kryminał ~INTL:ista #criminal|-ist
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 101 to permit, to allow <zezwolić =zezwolić
drażnić 303 to irritate; to tease
atmosfer|-yczny 0 atmospheric, weather (as in weather conditions) <atmosfera ~INTL:yczny
Małopolska 255 Lesser Poland (the region around Kraków)
wy-|płacać 10 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 41 racist <rasa ~INTL:ista
argument|-acja 2 reasoning, arguments <argument ~INTL:cja
wokalistka 1 singer, vocalist (a woman)
rewanż 68 return match; return favour
rezydent 35 junior doctor (in specialist training); holiday rep
za-|łapać 226 to catch on (informal) <łapać #(faded)
walut|-owy 0 currency <waluta ~ADJ:owy
kogut 484 cockerel, rooster
rekompensata 21 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ić #active|make
maszerować 47 to march <marsz
poł|-ów|-ka 1 half; half a litre of vodka (informal) <połowa ~DIM:fn
nie-|wydol|-ność 8 failure (of an organ) #not|cope
nałóg 220 addiction, bad habit
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
pingwin 70 penguin
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
przewyższać 124 to exceed, surpass =przewyższyć
w-|skoczyć 109 to jump in, hop on <skoczyć =wskakiwać #in
kwarantanna 5 quarantine
nieustanny 0 incessant
pod-|niec|-ać 16 to excite, to arouse; (się) to get excited <podniecić =podniecić ~ASP:ipf #up|kindle|(verb)
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
walor 29 merit, virtue (of a thing)
czu|-ły 151 tender; sensitive <czuć #|…-ed
o-|mów|-ienie 3 discussion <omówić ~NOM:vn
po-|ciesz|-ać 16 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf #||keep …ing
bystry 343 sharp, quick-witted; swift (of a river)
królewna 245 princess, king’s daughter <król
pedofil|-ia 2 paedophilia <pedofil #|(noun)
armata 21 cannon
skocz|-nia 36 ski jump (the hill) <skok ~SFX:place
wzor|-ować 12 to model, to pattern (on: na); (się) to model oneself (on: na) <wzór ~VRB:ować
mail|-owy 0 email (adres mailowy) <mail ~ADJ:owy
słon|-ko 51 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 15 to dip, immerse; (się) to dive, to go under =zanurzać
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
konsul 100 consul
przy-|słowi|-e 923 proverb <słowo #close by|word
za-|boleć 1102 to hurt, to ache <boleć =boleć #starting
cip|-ka 1 pussy (vulgar) <cipa ~DIM:fn
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
po-|zdrow|-ić 174 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
realist|-yczny 0 realistic <realista ~INTL:yczny
Holender 333 Dutchman
ziom 1136 mate, bro (slang)
uprzywilejowany 0 privileged <przywilej
o-|świat|-owy 0 educational <oświata ~ADJ:owy
felieton 4 column (in a newspaper)
wy-|trwa|-ł|-ość 8 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-cz|-y 19 deadly, killer <zabójca #to death|a beating|one who|(adjective)
medytacja 2 meditation
luster|-ko 51 small mirror <lustro ~DIM:fn
pokora 207 humility
po-|lep|-sz|-yć 15 to improve; (się) to get better, to improve <lepszy =polepszać ~VRB:ić #make
rozpoznaw|-alny 0 recognisable, well known <rozpoznawać ~ADJ:alny
śmiały 1011 bold, daring
s-|chud|-nąć 391 to lose weight <chudnąć =chudnąć ~ASP:pf
praw|-dz|-iw|-ość 8 truth, genuineness <prawdziwy ~SFX:osc
sosna 555 pine, pine tree
tramwaj|-owy 0 tram <tramwaj ~ADJ:owy
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
trój|-ca 26 trinity #three|(noun)
bankru|-ctwo 14 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 84 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <dostosować =dostosować ~ASP:ipf
cesar|-stwo 14 empire <cesarz ~SFX:stwo
psychopata 98 psychopath
recykling 13 recycling
antysemityzm 4 anti-Semitism
od-|śwież|-yć 15 to refresh, freshen up; (się) to freshen up <świeży =odświeżać ~VRB:ić #again
bazylika 24 basilica
od-|pierdalać 23 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <odpierdolić =odpierdolić ~ASP:ipf
drgać 63 to tremble, vibrate =drgnąć
scenarzysta 41 screenwriter <scenariusz
po-|chów|-ek 25 burial <pochować ~NOM:ek
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 2 degradation; demotion
znamię 261 birthmark; mark, stigma (bookish)
laborator|-yjny 0 laboratory <laboratorium ~INTL:yjny
ekspresja 2 expression
szyld 31 shop sign, signboard
ucisk 13 pressure; oppression
wrota 1078 gates (large)
szczelina 5 crack, gap
kelner 27 waiter
po-|szerz|-ać 10 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf #||keep …ing
gardzić 233 to despise =wzgardzić
dziedzic 106 heir; squire
szkod|-nik 55 pest <szkodzić ~SFX:nik
guru 374 guru
pionek 442 pawn
s-|po-|krew|-n|-iony 30 related (by blood) <pokrewny ~PART:ny #together|along|blood|of …|…-ed
elektr|-o-|magnet|-yczny 0 electromagnetic <magnetyczny ~CMP:compound #electric||magnet
spontaniczny 0 spontaneous
prze-|słuchać 34 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
oznajmić 37 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
w-|trącać 22 to throw in (a remark); (się) to interfere <wtrącić =wtrącić ~ASP:ipf
separ|-acja 2 separation (of a couple) <separować ~INTL:cja
hybryda 32 hybrid
z-|wołać 34 to call together, convene <wołać =zwoływać #together
prze-|wid|-ywa|-nie 3 prediction, forecast <przewidywać ~NOM:vn
pod-|wład|-ny 193 subordinate <władza ~NPFX:place #under|power|of …
kolumbij|-ski 7 Colombian <Kolumbia ~ADJ:ski
jeż 201 hedgehog
za-|klę|-cie 40 spell <zakląć ~NOM:vn
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
gęś 469 goose
rękaw|-ica 26 mitten, heavy glove <ręka #sleeve|thing
lok|-ator 27 tenant, resident <lokować #|one who
peron 4 platform (at a station)
z-|nik|-omy 0 negligible, very small (of a chance, an amount) <znikać #||(adjective)
dreszcz 81 shiver
głęb|-ia 36 depth, the deep <głęboki #|(noun)
haker 27 hacker
odbyt 9 anus
labirynt 9 maze, labyrinth
rezolucja 2 resolution (of a body)
inwigilacja 2 surveillance
kombinezon 4 overalls; space suit, wetsuit
nurk|-ować 47 to dive <nurek =zanurkować ~VRB:ować
utknąć 76 to get stuck
tętn|-ica 26 artery <tętno #pulse|thing
fach 77 trade, profession
stek 413 steak
w-|budować 11 to build in <budować =wbudowywać #in
szantaż 81 blackmail
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
wulgarny 6 vulgar
ptasz|-ek 110 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 18 reader (the device) <czytać ~SFX:nik
bak 18 petrol tank
roz-|puścić 99 to dissolve, melt (something); to let down (one’s hair); to spoil (a child); (się) to dissolve, melt <puścić =rozpuszczać #apart
nie-|wiad|-om|-a 160 unknown (quantity) <niewiadomy
prze-|pust|-ka 1 pass, permit <przepuścić ~NOM:ek
chc|-iw|-ość 8 greed <chciwy ~SFX:osc
przejażdż|-ka 1 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
olbrzym 49 giant
s-|przeciw|-ić 176 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
pazur 43 claw
motoryzac|-yjny 0 motor, automotive <motoryzacja ~INTL:yjny
po-|grzebać 135 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
s-|kopi|-ować 11 to copy <kopiować =kopiować ~ASP:pf
burta 21 side (of a ship)
po-|jedna|-nie 3 reconciliation <pojednać ~NOM:vn
roz-|walać 16 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 136 poker (the card game)
w-|płacić 69 to pay in <płacić =wpłacać
kształc|-ić 282 to educate, train <kształt =wykształcić #|(verb)
współ|rzęd|-na 209 coordinate #co-|row|of …
rdzen|-ny 6 native, indigenous <rdzeń ~ADJ:ny
boks|-er 27 boxer <boks #|one who
po-|ślad|-ek 20 buttock <ślad #behind||thing
kryminał 48 crime novel, crime film; prison (informal)
wad|-liwy 0 faulty, defective <wada ~ADJ:liwy
prostytucja 2 prostitution
z-|rujn|-ować 11 to ruin, wreck <rujnować =rujnować #done
wykraczać 16 to go beyond (poza)
garderoba 216 wardrobe, clothes; dressing room
wywiadowczy 19 intelligence (as in intelligence service) <wywiad
upośledzony 30 disabled, handicapped
s-|kład|-owa 209 component (in maths) <składać #together|put|(noun)
prezenter 27 presenter (TV, radio)
fuzja 2 merger, fusion
s-|płat|-a 21 repayment <spłacić ~NOM:zero
kadłub 72 hull, fuselage
aluminium 61 aluminium
czworo 299 four (children, or a mixed group)
molestowanie 384 harassment, molestation
bania 36 round vessel, bulge; (do bani) rubbish, no good (informal)
s-|kurcz 81 cramp; contraction <skurczyć ~NOM:zero #done|shrink
ob-|jawiać 16 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 4 line (of a poem)
nazizm 4 Nazism
wy-|chow|-an|-ek 82 former pupil; child in care <wychować #to the end|rear|…-ed|one who
optym|-ist|-yczny 6 optimistic <optymista ~INTL:yczny
papryka 24 pepper (the vegetable); paprika
bandera 28 flag (of a ship)
wizyt|-ówka 1 business card <wizyta ~SFX:owka #visit|thing
pędzić 147 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 3 bleeding <krwawić ~NOM:vn
skurwiel 87 bastard (vulgar) <kurwa
po-|budzić 53 to stimulate <budzić =pobudzać #(faded)
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
prać 902 to wash (clothes) =wyprać
nie-|toler|-ancja 2 intolerance <tolerancja ~ADJ:neg
od-|zysk|-iwać 127 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
ode-|prze|-ć 519 to repel, to beat back; to retort =odpierać #back|push
tchórz 106 coward
ryb|-a|-cki 7 fishing, fisherman’s <rybak ~ADJ:ski
uczestnicz|-ka 1 participant (a woman) <uczestnik ~SFX:fem
od-|walić 175 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <walić =odwalać #off
od-|lecieć 183 to fly away, to take off <lecieć =odlatywać #away
recepcja 2 reception (desk)
roz-|myślać 22 to ponder <myśleć #in all directions
wiedźm|-in 49 witcher (in the books of Andrzej Sapkowski) <wiedźma #witch|one who
wy-|rywać 10 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 11 to test <testować =testować ~ASP:pf
z-|u-|żywać 10 to use up, to consume; to wear out; (się) to wear out, to get used up <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 840 lead (the metal)
strzał|-ka 1 arrow (the sign); dart <strzała ~DIM:fn
zamierz|-ony 30 intended, deliberate <zamierzać ~PART:ny
ekspres|-owy 0 express <ekspres ~ADJ:owy #express|of …
asfalt 9 asphalt
nie-|wy-|starcz|-ający 19 insufficient <wystarczający ~ADJ:neg
arsenał 48 arsenal
prestiż 81 prestige
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 54 unpleasant <miły ~ADJ:neg
leś|-nictwo 14 forestry <las ~SFX:stwo
cud|-ny 6 lovely, wonderful <cud ~ADJ:ny
dynia 212 pumpkin
przy-|czepić 42 to attach, to fasten; (się) to stick, to cling (to: do); to pick on (do) (informal) <czepić =przyczepiać #onto
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
nękać 10 to plague, harass
bliźn|-i 603 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 12 to qualify, to classify =zakwalifikować
u-|god|-a 107 settlement (out of court) <godzić ~NOM:zero #done|reconcile
enzym 4 enzyme
do-|radz|-ić 457 to advise <radzić =doradzać #to someone
wierzchołek 20 top, peak; vertex <wierzch
sznur|-ek 20 string, cord <sznur ~DIM:m
chips 167 crisp, potato chip
za-|pan|-ować 89 to set in, to begin to reign; to get under control <panować #start
o-|strzec 356 to warn (of: przed) <strzec =ostrzegać #(faded)
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
nie-|wiedz|-a 161 ignorance <wiedza ~ADJ:neg
syndrom 4 syndrome
kwantowy 0 quantum
za-|rządz|-ić 53 to order, to decree <rządzić =zarządzać #done
ulubi|-eniec 153 favourite, pet <ulubiony #be fond of|one who
zanikać 16 to fade away, disappear =zaniknąć
klejnot 9 jewel
drżeć 669 to tremble, to shiver =zadrżeć
estetycz|-ny 6 aesthetic, pleasing to the eye <estetyka ~ADJ:ny
za-|wieźć 317 to take, drive (to a place) <wieźć =zawozić #to a place
bolszewi|-cki 7 Bolshevik <bolszewik ~ADJ:ski
marynarz 33 sailor
Oslo 200 Oslo
bab|-eczka 1 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
głos|-owy 0 voice, vocal <głos ~ADJ:owy
o-|świadcz|-ać 124 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf #||keep …ing
za-|stęp|-stwo 14 substitution; stand-in <zastąpić ~SFX:stwo
optymalny 6 optimal, best
kruch|-y 369 fragile, brittle; crumbly, crisp <kruszyć
folder 29 folder; brochure
dyktować 60 to dictate =podyktować
przy-|leg|-ać 16 to adjoin, to fit closely (to: do) <leżeć #close|lie|(verb)
ceramika 24 pottery, ceramics
pedagogika 24 pedagogy
akwarium 61 aquarium, fish tank
prze-|szczep 4 transplant <przeszczepić #across|graft
komin|-ek 20 fireplace <komin ~DIM:m
indonezyj|-ski 7 Indonesian <Indonezja ~ADJ:ski
bukiet 9 bouquet
buz|-iak 55 kiss (informal) <buzia #|thing
sód 86 sodium
macierzysty 88 home, parent (of a unit, a port); (komórka macierzysta) stem cell
deweloper 27 property developer
kler 29 the clergy (often contemptuous)
prze-|lecieć 401 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 114 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 47 to manage, to run (a farm) <gospodarz ~VRB:ować
bunkier 616 bunker
do-|płat|-a 21 extra charge; subsidy <dopłacić ~NOM:zero
apostol|-ski 7 apostolic <apostoł ~ADJ:ski
tajski 7 Thai
zdechnąć 190 to die (of an animal) =zdychać
kawaleria 2 cavalry
ekspres 4 coffee machine; express (train)
Luksemburg 206 Luxembourg
równ|-ać 22 to level, to equate; (się) to equal <równy =zrównać #|(verb)
rubel 378 rouble
bóbr 608 beaver
zagrywka 1 serve (in volleyball); ploy <zagrać
kanaliz|-acja 2 sewers, plumbing <kanał ~INTL:cja
mas|-eczka 1 face mask <maska ~DIM:fn
istny 0 veritable, real
bocz|-ek 25 bacon <bok ~DIM:m
przy-|wiąza|-nie 3 attachment <przywiązać ~NOM:vn
s-|puścić 99 to lower, drop; to let out; to flush <puścić =spuszczać #down
ram|-ka 1 frame; box (on a page) <rama ~DIM:fn
hipokryta 98 hypocrite
wyśmienity 130 excellent, exquisite
w-|płat|-a 21 payment (into an account) <wpłacić #in
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
skrypt 9 script (in computing); lecture notes
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 3 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 120 customs duty
precedens 4 precedent
zacny 6 worthy, fine
elektr|-yka 24 the electrics, wiring; electrical engineering <elektryk ~INTL:yka #electric
łopata 21 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
wy-|zna|-ni|-owy 0 denominational, religious <wyznanie ~ADJ:owy
urzęd|-ować 170 to be in office; to hold office hours <urząd ~VRB:ować
sztorm 4 storm (at sea)
niebios|-a 292 the heavens <niebo
projekcja 2 screening (of a film); projection
okupant 35 occupier (of a country)
implementacja 2 implementation
za-|top|-ić 42 to sink (a ship); to flood; (się) to lose oneself, to become absorbed (in: w) <topić =zatapiać #over
u-|szanować 11 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 1 olive; baby oil <oliwa #olive|thing
bojkot 9 boycott
intelektualista 41 intellectual
import|-ować 12 to import <import ~VRB:ować
edytor 43 editor (a program for texts or pictures)
drabina 5 ladder
uporać 330 (się) to deal with, to cope with
umorzyć 250 to write off (a debt); to discontinue (proceedings) =umarzać
ryb|-ny 0 fish <ryba ~ADJ:ny
wy-|dźwięk 13 overall message, tone (of a text, an event) <dźwięk #out
patolog|-iczny 0 pathological <patologia ~INTL:yczny
czuj|-ny 6 watchful, vigilant <czuć ~ADJ:ny
chorwac|-ki 7 Croatian <Chorwacja ~ADJ:ski
astronauta 98 astronaut
siarka 1 sulphur
kopuła 119 dome
real|-izm 4 realism <realny ~INTL:ista
kraj|obraz|-owy 0 landscape, scenic <krajobraz ~ADJ:owy
przełęcz 92 mountain pass
kosa 5 scythe; spit of sand
ciężar|-ny 0 pregnant <ciężar ~ADJ:ny
bark 13 shoulder
kort 9 (tennis) court
suweren 49 sovereign (whoever holds the power)
na-|wierzch|-nia 36 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
Hel 231 Hel (a peninsula and town by the Baltic)
problematyczny 0 problematic <problem
styczni|-owy 0 January <styczeń ~ADJ:owy
grom 4 thunderbolt
orzesz|-ek 20 small nut, peanut <orzech ~DIM:m
u-|za-|sad|-n|-iać 10 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
młodzieniec 507 young man, youth (bookish) <młody
ryś 551 lynx
strajk|-ować 170 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 3 simplification <uprościć ~NOM:vn
relaks 4 relaxation
współ-|za-|łoż|-yciel 87 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
względ|-ny 0 relative <wzgląd ~ADJ:ny
wenec|-ki 7 Venetian <Wenecja ~ADJ:ski
gówn|-iarz 33 brat, snotty kid (crude) <gówno ~SFX:arz
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
za-|nik 13 disappearance, loss (zanik pamięci: loss of memory) <zanikać ~NOM:zero #(faded)|fade
ob-|niż|-ka 1 reduction, cut (in prices, in pay) <obniżyć ~NOM:ek
strzel|-ec|-ki 7 shooting, rifle <strzelec ~ADJ:ski
cent 215 cent
z-|jawić 176 (się) to turn up, to appear <jawić =zjawiać #done
wy-|prost|-ować 11 to straighten; (się) to straighten up <prostować =prostować #done|straight|make
odbior|-nik 18 receiver, set (a radio, a TV) <odbierać ~SFX:nik
encyklopedia 2 encyclopaedia
tęskn|-ota 21 longing, yearning (for: za) <tęsknić
korporac|-yjny 0 corporate <korporacja ~INTL:yjny
karzeł 725 dwarf (offensive of a person)
o-|sądz|-ić 53 to judge <sądzić =osądzać #(faded)|judge|(verb)
dech 652 breath
Krzyż|-ak 17 Teutonic Knight <krzyż #cross|one with
ankiet|-owany 193 person polled, respondent <ankietować ~PART:ny #survey|…-ed
za-|palać 10 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <zapalić =zapalić ~ASP:ipf #starting|burn
z-|nie-|chęc|-ić 69 to discourage; (się) to lose heart <niechęć =zniechęcać #make|not|willingness|(verb)
pion 4 vertical; department
pęknię|-cie 40 crack <pęknąć ~NOM:vn
smuc|-ić 968 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
na-|ucz|-yciel|-ski 7 teacher’s, teaching <nauczyciel ~ADJ:ski
kazachski 7 Kazakh <Kazachstan
częstochow|-ski 7 of Częstochowa <Częstochowa ~ADJ:ski
nad-|leś|-nictwo 14 forest district (and its office) <las ~SFX:stwo #over|forest
artyleria 2 artillery
panda 32 panda
szajs 4 rubbish, junk (informal)
bryła 119 lump, solid
rzemiosło 940 craft, trade
nawigacja 2 navigation; satnav
novum 61 novelty
na-|ładować 11 to load; to charge (a battery); (się) to charge up, to be charged <ładować =ładować ~ASP:pf
siekiera 28 axe
ork 843 orc
grad 31 hail
budow|-niczy 614 builder <budować #build|one who
respondent 35 respondent (in a survey)
za-|cytować 11 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 3 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 71 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 3 acceleration <przyspieszyć ~NOM:vn
reflektor 43 headlight; spotlight
wy-|ścig|-owy 0 racing <wyścig ~ADJ:owy
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
za-|świadcz|-enie 3 certificate <zaświadczyć ~NOM:vn
publika 24 audience (informal)
o-|sad|-nik 17 settler <osada ~SFX:nik
odnoś|-nik 18 reference, link <odnosić ~SFX:nik
materac 786 mattress
przywoływać 84 to call, summon; to bring to mind =przywołać
pionier 27 pioneer
ortografia 2 spelling
roz-|biór 74 partition (of a country: rozbiory Polski) <rozebrać ~NOM:zero
żniwo 14 harvest; toll
po-|włok|-a 24 coating, layer #over|drag
łowić 496 to catch, hunt; (ryby) to fish =złowić
obydwoje 304 both (a man and a woman)
par|-ówka 1 frankfurter, thin sausage <para #steam
holokaust 79 (Holokaust) the Holocaust
billboard 31 billboard, hoarding
łazić 776 to traipse about; to climb, clamber
od-|strasz|-ać 16 to scare off, to put off, to deter <odstraszyć =odstraszyć ~ASP:ipf #||keep …ing
analogia 2 analogy
elit|-arny 0 elite, exclusive <elita ~INTL:alny
nostalgia 2 nostalgia
o-|cal|-eć 182 to survive, to be saved <cały #make||become
prze-|wijać 10 to rewind, to scroll; to change (a baby) <wić =przewinąć #over again
now|-o-|czes|-n|-ość 8 modernity <nowoczesny ~SFX:osc
ekolog 679 environmentalist; ecologist <ekologia
po-|więk|-sz|-enie 3 enlargement <powiększyć ~NOM:vn
machina 5 machine, machinery (of war, of the state)
dyrektor|-ka 1 headmistress, director (a woman) <dyrektor ~SFX:fem
szop|-ka 1 nativity scene; farce <szopa ~DIM:fn
pycha 137 pride, conceit; (food) yum!
olej|-ek 25 oil (essential, for the skin) <olej ~DIM:m
o-|lewać 39 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
staż|-ysta 41 trainee, intern <staż ~INTL:ista
z-|bocz|-e 103 slope, hillside <bok #off
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
wrona 5 crow
u-|zbierać 34 to collect, to save up (a certain amount) <zbierać #managing it
zasypiać 22 to fall asleep <zasnąć =zasnąć
mal|-eństwo 14 little one, baby <mały ~SFX:stwo
nieoczekiwany 0 unexpected <oczekiwać
sezon|-owy 0 seasonal <sezon ~ADJ:owy
wiąz|-ka 1 beam (of light); bundle <wiązać ~NOM:ek
za-|dup|-ie 73 the back of beyond, the middle of nowhere (vulgar) <dupa ~NPFX:place #behind|arse|place
za-|pis|-ek 25 note, jotting <zapisać ~NOM:ek
plebiscyt 9 poll, plebiscite
daw|-ca 46 donor <dawać ~SFX:agent
Alaska 255 Alaska
eksperyment|-alny 0 experimental <eksperyment ~INTL:alny
proceder 29 (shady) business, practice
wy-|rzut|-nia 36 launcher (for rockets) <wyrzucić #out|throw|thing for
dziecin|-ny 6 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 46 suicide (the person) <bić ~CMP:compound #self||killing
ekspertyza 5 expert’s report <ekspert
instalować 60 to install =zainstalować
z-|diagnoz|-ować 11 to diagnose <diagnozować =diagnozować #done
s-|finans|-ować 11 to finance, to fund <finansować =finansować ~ASP:pf
sikać 63 to pee (informal)
lotos 4 lotus
pomp|-ować 12 to pump <pompa =napompować ~VRB:ować
fascynować 125 to fascinate; (się) to be fascinated =zafascynować
intryga 59 intrigue, plot
szturm 4 storming, assault
prze-|sz|-ły 54 past <przejść #past|go|…-ed
struna 5 string (of an instrument)
prze-|szkol|-ić 50 to train (staff) <szkolić #done
po-|rząd|-k|-owy 0 ordinal; order-keeping (of stewards) <porządek ~ADJ:owy
ś-|ciskać 10 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
emirat 9 emirate
wy-|miot|-y 80 vomiting <wymiotować #out|throw
liturgia 2 liturgy
na-|grob|-ek 20 gravestone, tomb <grób #on|grave|(noun)
ząb|-ek 20 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 127 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
niszcz|-yciel 149 destroyer <niszczyć ~SFX:agent #destroy|one who
kapitał|-owy 0 capital (in finance) <kapitał ~ADJ:owy
delegat 35 delegate
antologia 2 anthology
szóst|-ka 1 six, number six; top mark (at school) <sześć #|thing
szal 149 shawl, scarf
s-|chron 4 shelter, bunker <schronić ~NOM:zero
kred|-ka 1 crayon, coloured pencil <kreda ~DIM:fn
dyscyplin|-arny 0 disciplinary <dyscyplina ~INTL:alny
rzadk|-ość 8 rarity <rzadki ~SFX:osc
filologia 2 the study of a language and its literature (filologia polska: Polish studies)
szariat 9 sharia
mal|-ar|-ski 7 painter’s, painting <malarz ~ADJ:ski
potas 4 potassium
dialekt 9 dialect
z-|motyw|-ować 11 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 87 saviour
prze-|analiz|-ować 11 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
ufo 52 UFO
karnawał 48 carnival
za-|kwater|-owa|-nie 3 accommodation <zakwaterować ~NOM:vn
banalny 6 trite, commonplace; trivial, very easy
spec 106 expert, ace (informal)
bunt|-ownik 17 rebel <bunt ~SFX:nik
unikatowy 0 unique
pobudzać 10 to stimulate =pobudzić
maksimum 61 maximum
wodza 161 command (pod wodzą: led by); (mostly plural) rein (na wodzy: in check)
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
twitterowy 0 Twitter (as in Twitter post)
z-|wiąz|-k|-owy 0 trade-union <związek ~ADJ:owy
punkt|-owy 0 points; spot <punkt ~ADJ:owy
krokodyl 279 crocodile
u-|prośc|-ić 99 to simplify <prosty =upraszczać ~VRB:ić #make
fauna 5 fauna, animals (of a region)
za-|czekać 96 to wait (for: na) <czekać #done
s-|późni|-ony 30 late, delayed <spóźnić ~PART:ny
szablon 4 template, stencil
symbol|-ika 24 symbolism <symbol ~INTL:yka
za-|pak|-ować 11 to pack, wrap up <pakować =pakować #done
nietoperz 201 bat (the animal)
Bukareszt 213 Bucharest
osiemnaście 203 eighteen
roz-|mieszcz|-enie 3 distribution, layout <rozmieścić ~NOM:vn #around|place
po-|grom 4 pogrom; crushing defeat <pogromić #(faded)|thunder
symptom 4 symptom
tanc|-er|-ka 1 dancer (a woman) <tancerz ~SFX:fem
autentyczn|-ość 8 authenticity <autentyczny ~SFX:osc
admirał 191 admiral
gruźlica 26 tuberculosis
zwiedzić 53 to visit, to tour =zwiedzać
weto 145 veto
tuzin 72 dozen
ewidentny 0 evident, obvious
wy-|głasz|-ać 10 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf #||keep …ing
macedoń|-ski 7 Macedonian <Macedonia ~ADJ:ski
przyzwoit|-ość 8 decency <przyzwoity ~SFX:osc
restrukturyzacja 2 restructuring
piach 77 sand (informal) <piasek
pół|kula 83 hemisphere <kula ~CMP:number #half|sphere
judaizm 4 Judaism
przy-|wołać 34 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
po-|trój|-ny 0 triple <trzy ~ADJ:ny #(faded)|three
szyj|-ka 1 neck (of a bottle) <szyja ~DIM:fn
wy-|zdrow|-ieć 182 to recover, get well <zdrowieć =zdrowieć #to the end
dziur|-ka 1 a little hole <dziura ~DIM:fn
za-|meldować 11 to report; to register (an address); (się) to check in (at a hotel); to report (to somebody) <meldować =meldować ~ASP:pf
za-|orać 414 to plough; to crush (in an argument) (informal) <orać =orać #all over
dyskoteka 24 disco
przed-|dzień 909 the day before, eve <dzień #before|day
dokładn|-ość 8 accuracy, precision <dokładny ~SFX:osc
roz-|liczyć 15 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
ob-|liczyć 15 to calculate, work out <liczyć =obliczać #all around
boj|-ówka 1 gang of thugs (political, or football fans); (bojówki) cargo trousers <bój
wzrok|-owy 0 visual, optic <wzrok ~ADJ:owy
geometria 2 geometry
Azjat|-a 98 Asian (a man) <Azja
aglomeracja 2 conurbation, metropolitan area
nie-|zrozumia|-ły 54 incomprehensible <zrozumiały ~ADJ:neg
s-|chorz|-enie 3 ailment, condition <chory #done||(noun)
więzy 80 bonds, ties
marchew 490 carrot, carrots
po-|mysł|-owy 45 inventive, ingenious <pomysł ~ADJ:owy
za-|mroz|-ić 131 to freeze (something) <mrozić =zamrażać #all over
nad-|wyż|-ka 1 surplus #over|high|thing
wizualizacja 2 visualisation
prze-|wlek|-ły 54 chronic, long-drawn-out <wlec #through|drag|…-ed
chemi|-o-|terapia 2 chemotherapy <terapia ~CMP:compound #chemistry||therapy
myśliw|-ski 7 hunting; (samolot myśliwski) fighter plane <myśliwy ~ADJ:ski
seksizm 4 sexism
śledź 380 herring
tele|nowel|-a 83 soap opera <nowela ~CMP:compound #TV|short story
góral 87 highlander <góra
pomysł|-o-|daw|-ca 46 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 1 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
absolwent|-ka 1 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 8 perfection <doskonały ~SFX:osc
admin 49 admin (of a website, informal)
kompetentny 6 competent
poprzedzić 53 to precede =poprzedzać
po-|gratulować 78 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 40 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 381 to grumble, whine; to dawdle
Indiana 122 Indiana (a US state)
elektr|-yczn|-ość 8 electricity <elektryczny ~SFX:osc
ulicz|-ka 1 lane, small street <ulica ~DIM:fn
brzusz|-ek 20 tummy; (brzuszki) sit-ups <brzuch ~DIM:m
u-|mar|-ły 1042 dead person <umrzeć ~PART:ly #away|die|that has …
pałka 1 club, truncheon
przykr|-ość 8 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 47 to stroll, go for a walk <spacer ~VRB:ować
nalegać 22 to insist, press
mentalny 0 mental
karuzela 83 merry-go-round, roundabout
analog|-iczny 0 analogous, similar <analogia ~INTL:yczny
emerytowany 0 retired <emeryt
wz-|rusz|-ający 19 moving, touching <wzruszać ~PART:acy
kabl|-owy 0 cable <kabel ~ADJ:owy
Bangladesz 231 Bangladesh
wał|-ek 20 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 1 tissue, handkerchief <chustka ~DIM:fn
na-|rod|-owiec 102 nationalist <narodowy ~SFX:agent
przy-|tłacz|-ać 124 to overwhelm, to weigh down <przytłoczyć =przytłoczyć ~ASP:ipf #||keep …ing
kaptur 43 hood
do-|gonić 108 to catch up with <gonić =doganiać #as far as
Bałkany 80 the Balkans
obiec|-ujący 19 promising <obiecywać ~PART:acy
przy-|bliż|-ać 10 to bring closer; to explain, to outline; (się) to come closer <przybliżyć =przybliżyć ~ASP:ipf #||keep …ing
kompromit|-acja 2 disgrace, embarrassment <kompromitować ~INTL:cja
wy-|zw|-isko 65 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
u-|zdrow|-ić 174 to heal, to cure <zdrowy =uzdrawiać ~VRB:ić #make
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
relacjon|-ować 12 to report, to cover (an event) <relacja =zrelacjonować #report|(verb)
kant 9 edge; swindle (informal)
demonstr|-ant 35 demonstrator, protester <demonstrować #|one who
wiecz|-n|-ość 8 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, paving
z-|wari|-ować 89 to go mad, go crazy <wariować =wariować #done|mad|(verb)
neurolog|-iczny 0 neurological <neurolog ~INTL:yczny
tytoń 1036 tobacco
rozstrzygnąć 95 to settle, to decide, to resolve =rozstrzygać
sło|-ny 963 salty <sól ~ADJ:ny #salt
strzel|-nica 26 shooting range <strzelać #|thing
Irland|-czyk 17 Irishman <Irlandia ~SFX:inhab
wróżyć 218 to tell fortunes; to bode =powróżyć
żar 29 glow, heat, embers
wy-|żyw|-ienie 3 board, food <wyżywić ~NOM:vn
poznaw|-czy 19 cognitive <poznawać #|(adjective)
s-|płacać 10 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamk|-owy 0 castle <zamek ~ADJ:owy
zamiłowanie 3 passion, fondness
imigrac|-yjny 0 immigration <imigracja ~INTL:yjny
s-|pal|-in|-owy 0 petrol or diesel (of an engine), internal-combustion <spaliny ~ADJ:owy
hybryd|-owy 0 hybrid <hybryda ~ADJ:owy
Tybet 213 Tibet
sensac|-yjny 0 sensational; (film sensacyjny) thriller <sensacja ~INTL:yjny
muszla 309 shell; toilet bowl
o-|słab|-iać 10 to weaken <osłabić =osłabić ~ASP:ipf #||keep …ing
hodowl|-any 0 farmed, breeding <hodować ~PART:ny
czu|-ł|-ość 8 tenderness; sensitivity <czuły ~SFX:osc
film|-ować 60 to film <film =sfilmować ~VRB:ować
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 838 to rob <kraść =okradać #all over
wielb|-iciel 87 admirer, fan <wielbić ~SFX:agent
szpik 13 (bone) marrow
milion|-owy 0 of a million, worth millions <milion ~ADJ:owy
u-|sprawiedliw|-ić 42 to justify, to excuse; (się) to make excuses, to justify oneself <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
mit|-yczny 0 mythical <mit ~INTL:yczny
znalez|-isko 65 find (by archaeologists) <znaleźć ~SFX:isko
szczekać 16 to bark =zaszczekać
bastion 4 bastion, stronghold
roz-|kwit 9 bloom, heyday <rozkwitnąć ~NOM:zero
wyprzeć 166 to oust; (się) to deny, disown =wypierać
libań|-ski 7 Lebanese <Liban ~ADJ:ski
kotwica 26 anchor
spoiler 43 spoiler
wy-|daj|-ny 6 efficient, productive <wydać ~ADJ:ny
z-|martw|-ić 42 to worry, to upset <martwić =martwić ~ASP:pf
pielęgn|-acja 2 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
niania 514 nanny, childminder
kol|-ec 283 thorn, spike <kłuć
o-|świecić 69 to enlighten; to light up <świecić =oświecać #all around
Litwin 49 Lithuanian (a man) <Litwa
za-|budowa|-nie 3 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
bogacz 33 rich man <bogaty
domniemany 0 alleged, supposed
wokal|-ny 0 vocal <wokal ~ADJ:ny
paluszek 20 small finger (of a child); pretzel stick; (paluszki rybne) fish fingers <palec
teleskop 4 telescope
słow|-ny 6 reliable, true to one’s word; verbal <słowo ~ADJ:ny
łykać 22 to gulp, swallow =łyknąć
o-|bron|-n|-ość 8 defence (of a country) <obronny ~SFX:osc
dziedziniec 186 courtyard
archipelag 13 archipelago
stoł|-ówka 1 canteen <stół
lwow|-ski 7 of Lviv <Lwów ~ADJ:ski
posesja 2 property (house and grounds)
wieniec 186 wreath
trzeźwy 6 sober; clear-headed
tlen|-ek 25 oxide <tlen #oxygen|(noun)
liter|-ka 1 letter (of the alphabet) (affectionate) <litera ~DIM:fn
progresywny 0 progressive
ananas 167 pineapple
skuter 43 scooter (a small motorcycle)
tatrz|-ański 7 Tatra, of the Tatras <Tatry ~ADJ:ski
wir 29 whirl, whirlpool
pol|-sk|-ość 8 Polishness <polski ~SFX:osc
darz|-yć 354 to hold in (trust, affection); literally to gift with <dar #|(verb)
satyr|-yczny 0 satirical <satyra ~INTL:yczny
kryształ|-owy 0 crystal <kryształ ~ADJ:owy
o-|dziedzicz|-yć 15 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 2 precision
zakon|-ny 0 monastic, of a religious order <zakon ~ADJ:ny
konsensus 4 consensus
gazet|-ka 1 leaflet (from a shop); school newspaper <gazeta ~DIM:fn
synteza 5 synthesis
u-|mac|-n|-iać 10 to strengthen; (się) to grow stronger <umocnić =umocnić ~ASP:ipf #|||keep …ing
ewolu|-ować 47 to evolve <ewolucja ~VRB:ować
nacja 2 nation (bookish)
ekskluzywny 6 exclusive, luxury
kontynent|-alny 0 continental <kontynent ~INTL:alny
desperacja 2 desperation
skal|-ny 0 rock, rocky <skała ~ADJ:ny
ceram|-iczny 0 ceramic <ceramika ~INTL:yczny
Albania 44 Albania
pochłaniać 10 to absorb, engross; to swallow up =pochłonąć
dzban 72 jug, pitcher
po-|chód 86 march, procession <chodzić #along|walk
nie-|obecny 0 absent <obecny ~ADJ:neg
świr 1017 nutter, weirdo (slang)
ohydny 6 hideous, disgusting
pod-|kreśl|-enie 3 underlining; emphasis <podkreślić ~NOM:vn
trzy|-dziest|-y 88 thirtieth <trzydzieści
wy-|stroić 1096 to dress (somebody) up; (się) to dress up <stroić #out
bocian 70 stork
nie-|dobry 148 bad, not good <dobry ~ADJ:neg
dziewi|-ctwo 14 virginity <dziewica ~SFX:stwo
dureń 670 fool, idiot
po-|głęb|-ić 37 to deepen; (się) to deepen, to get worse <głęboki =pogłębiać ~VRB:ić #make
o-|krzyk 13 shout, cry <krzyk #(faded)|shout
peruw|-iański 7 Peruvian <Peru ~ADJ:ski
step 4 steppe
konspirac|-yjny 0 underground, clandestine <konspiracja ~INTL:yjny
śmiert|-eln|-ość 8 mortality, death rate <śmiertelny ~SFX:osc
barka 1 barge
kielich 198 goblet, chalice
syrop 4 syrup
uparty 130 stubborn
toksyna 5 toxin
na-|roż|-nik 18 corner; corner sofa <róg ~SFX:nik #on|corner
heroina 5 heroin
dyskryminować 185 to discriminate against
akapit 9 paragraph
s-|tycz|-n|-ość 8 contact <styczny ~SFX:osc
nie-|przyjaciel 810 enemy <przyjaciel ~ADJ:neg
buk 13 beech
nasiono 14 seed
przy-|ląd|-ek 20 cape (of land) <ląd #close by|land|(noun)
z-|bocz|-eniec 153 pervert (informal) <zboczony #off|side
żuć 266 to chew (gum)
profesjonal|-izm 4 professionalism <profesjonalny ~INTL:ista
rozstrzygać 10 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
u-|kierunk|-ować 11 to direct, to orient <kierunek ~VRB:ować #make|direction
Dublin 232 Dublin
roz-|przestrzen|-ić 108 to spread; (się) to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
jazz|-owy 0 jazz <jazz ~ADJ:owy
Alpy 93 the Alps
świateł|-ko 51 (little) light <światło ~DIM:fn
cipa 5 cunt (vulgar)
za-|mysł 210 intention, idea <myśl #(faded)|think
po-|modlić 886 (się) to pray <modlić =modlić ~ASP:pf
multimedia 229 multimedia
jedn|-o-|rodzin|-ny 0 detached (of a house), for one family <rodzina ~CMP:compound #one||family
pokład|-owy 0 on-board <pokład ~ADJ:owy
anty-|pol|-ski 7 anti-Polish <polski ~ADJ:ski #against|Polish
festyn 4 fête, open-air party
tuba 5 tube; tuba
szyfr|-ować 185 to encrypt <szyfr =zaszyfrować ~VRB:ować
klap|-ka 1 small flap; flip-flop <klapa ~DIM:fn #flap|little
fałsz 68 falsehood
uciążliwy 45 burdensome, tiresome
u-|miejsc|-owić 37 to place, to locate <miejsce =umiejscawiać #(faded)|place
łoś 495 elk, moose
lawina 5 avalanche
Skandynawia 44 Scandinavia
doping 13 cheering; doping
hindus|-ki 7 Hindu; Indian <Hindus ~ADJ:ski
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
barw|-nik 18 dye, colouring <barwa ~SFX:nik
za-|kopać 135 to bury <kopać =zakopywać #over
renesans 4 Renaissance; revival
plastyka 24 visual arts
stud|-yjny 0 studio <studio ~INTL:yjny
przy-|łapać 135 to catch (in the act) <łapać #on
z-|łoż|-on|-ość 8 complexity <złożony ~SFX:osc
nagradzać 10 to reward, give a prize to <nagrodzić =nagrodzić
do-|radz|-two 14 consultancy, advice <doradca ~SFX:stwo
kon|-ik 55 little horse, pony <koń ~DIM:m
da|-tek 25 donation, contribution <dać ~NOM:ek
rum 4 rum
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
win|-nica 26 vineyard <wino #|thing
roz-|głoś|-nia 36 radio station <rozgłosić ~SFX:place #to many|voice|place for
form|-aln|-ość 8 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 56 to shock <szokować =szokować #done
widok|-owy 0 scenic, viewing (as in viewing point) <widok ~ADJ:owy
u-|baw 4 a good laugh, great fun (informal) <ubawić ~NOM:zero #done|amuse
przy-|brzeż|-ny 0 coastal, inshore <brzeg ~ADJ:ny #close by|shore
prze-|różny 6 all kinds of <różny #very
numer|-ek 20 ticket with a number (in a queue) <numer ~DIM:m
sperma 5 sperm
baśń 594 fairy tale
segregacja 2 segregation; sorting
o-|być 224 (się) to do, to manage (without: bez) <być =obywać #(faded)
krw|-aw|-ić 268 to bleed <krwawy ~VRB:ić
Hamburg 206 Hamburg
ws-|trząs|-nąć 172 to shake, to shock <trząść =wstrząsać #||(verb)
metabolizm 4 metabolism
obrzydz|-enie 3 disgust <obrzydzić ~NOM:vn
termiczny 0 thermal
agent|-ka 1 agent (a woman) <agent ~SFX:fem
brat|-anek 82 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 252 to come to hate <nienawidzić =nienawidzić ~ASP:pf
s-|formuł|-ować 11 to formulate, to word <formułować =formułować ~ASP:pf
pancerz 57 armour; shell (of an animal)
wy-|strasz|-yć 134 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 18 determinant, measure <wyznaczyć ~SFX:nik
grodz|-isko 65 hill fort (the remains of one) <gród ~SFX:isko
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 11 to forge, falsify <fałszować =fałszować #done
inicj|-ator 27 initiator, originator <inicjować #|one who
projekt|-owy 0 project, design <projekt ~ADJ:owy
z-|nie-|czul|-enie 3 anaesthetic <znieczulić ~NOM:vn
poufny 6 confidential
księ|-stwo 14 duchy, principality <książę ~SFX:stwo
zezwolić 538 to permit, to allow =zezwalać
plasować 125 (się) to rank, be placed
redakc|-yjny 0 editorial <redakcja ~INTL:yjny
buddyzm 4 Buddhism
wz-|nies|-ienie 3 hill, rise <wznieść ~NOM:vn
od-|walać 38 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <odwalić =odwalić ~ASP:ipf
jubileusz 480 jubilee, anniversary
nie-|uf|-n|-ość 8 distrust <nieufny ~SFX:osc
szyna 5 rail; splint
komiks|-owy 0 comic-book <komiks ~ADJ:owy
za-|dziwi|-ający 19 amazing <zadziwiać ~PART:acy #done|surprise
grusz|-ka 1 pear <grusza ~DIM:fn
intuicja 2 intuition
biust 79 bust, breasts
ocet 517 vinegar
neutraln|-ość 8 neutrality <neutralny ~SFX:osc
szczerzyć 545 to bare (one’s teeth); (się) to grin (informal) =wyszczerzyć
sklep|-owy 0 shop <sklep ~ADJ:owy
walij|-ski 7 Welsh <Walia ~ADJ:ski
prze-|dłuż|-ać 10 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <przedłużyć =przedłużyć ~ASP:ipf #||keep …ing
rekreac|-yjny 0 recreational <rekreacja ~INTL:yjny
kart|-eczka 1 slip of paper, note <kartka ~DIM:fn
sześćdziesiąt 277 sixty
jedn|-o-|roż|-ec 716 unicorn ~CMP:compound #one||horn
szosa 5 main road, highway
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 224 to cover (a distance), to go through =przebywać
gad 367 reptile
kłopot|-liwy 45 awkward, troublesome <kłopot ~ADJ:liwy
po-|zbierać 34 to pick up, to gather (one after another); (się) to pull oneself together <zbierać #one by one
osob|-ist|-ość 8 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 3 repetition <powtórzyć ~NOM:vn
ciąg|-nik 18 tractor <ciągnąć ~SFX:nik
ob-|liczać 10 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
tytan 4 titanium; titan
grota 21 grotto, cave
laguna 5 lagoon
obrączka 1 wedding ring
intens|-ywn|-ość 8 intensity <intensywny ~SFX:osc
torpeda 32 torpedo
o-|szal|-eć 128 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować
wagina 5 vagina
marionetka 1 puppet, marionette
krzyż|-yk 18 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
kin|-owy 0 cinema <kino ~ADJ:owy
poniżać 10 to humiliate =poniżyć
komponent 9 component
skan 4 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
rzeź|-b|-ić 942 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
frajda 32 fun, treat (informal)
ob-|ciążać 10 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 96 to watch for a while <oglądać #a while
dziewięć|-dziesiąt|-y 67 ninetieth <dziewięćdziesiąt
s-|kojarzyć 15 to associate, to connect, to link; (się) to be associated, to make one think (of: z) <kojarzyć =kojarzyć ~ASP:pf
przezięb|-ienie 3 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 11 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 92 catch, prey; loot <zdobyć
ściema 5 hoax, a load of rubbish (slang)
ss|-ak 55 mammal <ssać #|thing
innowac|-yjn|-ość 8 innovativeness <innowacyjny ~SFX:osc
kajak 18 kayak
po-|rad|-nia 36 clinic, advice centre <poradzić ~SFX:place
rozprawić 511 (się) to deal, to settle accounts (with: z)
gad|-ka 1 talk, chat (informal) <gadać ~NOM:ek
chłop|-czyk 196 little boy <chłopiec ~DIM:m #boy|little
laser|-owy 0 laser <laser ~ADJ:owy
wół 554 ox
sołectwo 14 village district (the smallest unit of a commune) <sołtys
o-|sądz|-ać 10 to judge <osądzić =osądzić ~ASP:ipf #(faded)|judge|keep …ing
werdykt 9 verdict
za-|czerpnąć 95 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
szkół|-ka 1 nursery (for plants); small school <szkoła ~DIM:fn
front|-owy 0 front; front-line <front ~ADJ:owy
wiking 196 Viking
od-|czuw|-alny 0 noticeable; (temperatura odczuwalna) what the temperature feels like <odczuwać ~ADJ:alny
na-|ziem|-ny 0 ground (as in ground staff), terrestrial <ziemia ~ADJ:ny #on|earth
funkcjon|-alny 0 functional <funkcja ~INTL:alny
lufa 5 barrel (of a gun); a fail mark (school slang)
postul|-ować 12 to call for, to demand <postulat #demand|(verb)
czternaście 203 fourteen
epicki 7 epic
paraf|-ianin 150 parishioner <parafia #|one who
rebelia 2 rebellion
zwierz|-ąt|-ko 51 little animal <zwierzę ~DIM:fn
szach 273 check (in chess)
hitlerowski 7 Nazi, Hitler’s <Hitler
za-|wod|-owiec 102 professional <zawodowy ~SFX:agent
siedemnaście 203 seventeen
western 4 western (the film)
nie-|o-|kreśl|-ony 30 indefinite, vague <określony ~ADJ:neg
cyn|-izm 4 cynicism <cyniczny ~INTL:ista
parowy 0 steam
telefon|-ia 2 telephony <telefon #|(noun)
fascyn|-acja 2 fascination <fascynować ~INTL:cja
wapń 139 calcium
poc|-ić 876 (się) to sweat <pot =spocić #|(verb)
buddyjski 7 Buddhist <buddyzm
lajk 432 like (on social media)
transport|-er 474 troop carrier; pet carrier <transport #|thing that
fasada 32 façade, front
rutyna 5 routine
sekret|-ny 6 secret <sekret ~ADJ:ny
internat 9 boarding house (for pupils)
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
deport|-acja 2 deportation <deportować ~INTL:cja
sołtys 49 village head
sączyć 140 to sip; (się) to ooze
depozyt 9 deposit
ustaw|-o-|daw|-ca 46 legislator <ustawa ~CMP:compound #law||give
tu|byl|-ec 1029 native, local ~CMP:compound #here|be
trzy|-na-|-st|-y 88 thirteenth <trzynaście
szminka 1 lipstick
u-|cisz|-yć 15 to silence, quieten; (się) to quieten down <cisza =uciszać #make||(verb)
rozpraszać 10 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter <rozproszyć =rozproszyć
cykl|-iczny 0 recurring, held at regular intervals <cykl ~INTL:yczny
wiecz|-ysty 88 perpetual; (księga wieczysta) land register <wiek ~ADJ:aty
dziwacz|-ny 6 bizarre, odd <dziwak ~ADJ:ny #odd person
fura 28 cart; car, ride (slang)
fejk 168 a fake (slang)
faraon 62 pharaoh
szczot|-eczka 1 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 127 to search (a place) <przeszukać =przeszukać ~ASP:ipf
reprezentac|-yjny 0 of the national team; stately, for show <reprezentacja ~INTL:yjny
u-|nie-|win|-n|-ić 37 to acquit, to clear <niewinny =uniewinniać ~VRB:ić #make|not|guilt
za-|rod|-ek 20 embryo; germ (of an idea) #(faded)|birth|thing
do-|słow|-ny 6 literal <słowo ~ADJ:ny #as far as
element|-arny 6 elementary, basic <element ~INTL:alny
podcast 79 podcast
za-|sr|-any 0 bloody, lousy (vulgar) <srać ~PART:ny #all over|shit|…-ed
o-|chrzc|-ić 518 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 64 to achieve, accomplish <działać #done
s-|tłumić 42 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
bieg|-owy 0 running; cross-country (of skis) <bieg ~ADJ:owy
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
miesięcz|-nik 18 monthly (magazine) <miesiąc ~SFX:nik
za-|ciekaw|-ić 42 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 156 to warm (something) up; (się) to warm up <grzać =rozgrzewać #starting
masturb|-acja 2 masturbation <masturbować ~INTL:cja
w-|pierdalać 38 to scoff, to eat (vulgar); (się) to butt in, to barge in (vulgar) <wpierdolić =wpierdolić ~ASP:ipf
matryca 26 matrix, mould; sensor (of a camera)
final|-ista 41 finalist <finał ~INTL:ista
przemyt 9 smuggling <przemycić
śliw|-ka 1 plum <śliwa ~DIM:fn
nie-|podleg|-ł|-ości|-owy 0 independence (as in independence movement) <niepodległość ~ADJ:owy
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 45 gracious, kind <łaska ~ADJ:aty #grace|full of …
z-|wiąz|-k|-owiec 472 trade unionist <związek ~SFX:agent
apka 1 app (informal) <aplikacja
siostrz|-eniec 153 nephew (a sister’s son) <siostra #sister|son of
chrobry 148 brave (old-fashioned); (Bolesław Chrobry) Bolesław the Brave
do-|dat|-ni 58 positive, above zero <dodać #||(adjective)
sini|-ak 168 bruise <siny #blue|thing
bezpodstawny 0 groundless <podstawa
u-|bol|-ewać 22 to regret deeply, to deplore (nad) <boleć #(faded)|ache
z-|walić 50 to knock down; to put (the blame) on (informal); (się) to come crashing down, to collapse <walić =zwalać #down|topple
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
płat 394 slice, flake, lobe
tłok 18 crowd, crush; piston
nit|-ka 1 thread <nić ~DIM:fn
po-|dróż|-ny 193 traveller, passenger <podróż ~ADJ:ny
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
jedn|-ost|-k|-owy 0 individual, unit (as in unit price) <jednostka ~ADJ:owy
jebnąć 95 to hit, to whack (vulgar); to chuck (vulgar) <jebać
Grunwald 425 Grunwald (a village; the battle of 1410)
krąż|-enie 3 circulation <krążyć ~NOM:vn
bohater|-ski 7 heroic <bohater ~ADJ:ski
prze-|skoczyć 109 to jump over; to skip <skoczyć =przeskakiwać #over
adres|-ować 60 to address <adres =zaadresować ~VRB:ować
sarkastyczny 0 sarcastic
stoczyć 15 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 214 sticking plaster; slice
chor|-ob|-owy 0 disease; (zwolnienie chorobowe) sick leave <choroba ~ADJ:owy
porter 341 porter (dark beer)
motocykl|-owy 0 motorcycle <motocykl ~ADJ:owy
sutek 20 nipple
pał|-eczka 1 chopstick; drumstick; baton <pałka ~DIM:fn
dystrybutor 43 petrol pump; dispenser; distributor (a company)
prowizja 2 commission (money)
ginekolog 171 gynaecologist
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
Mediolan 115 Milan
ekstremista 41 extremist
kol|-ar|-stwo 14 cycling (as a sport) <kolarz ~SFX:stwo
nie-|aktu|-alny 0 out of date, no longer valid <aktualny ~ADJ:neg
z-|wój 111 scroll, coil #together|wind
za-|płon 4 ignition #starting|burn
ser|-nik 18 cheesecake <ser ~SFX:nik
wy-|gasnąć 415 to expire; to die out <gasnąć =wygasać #to the end
Słowenia 44 Slovenia
polarny 0 polar
ro|-ić 475 (się) to swarm, teem <rój #|(verb)
manna 5 (kasza manna) semolina; manna
toruń|-ski 7 of Toruń <Toruń ~ADJ:ski
po-|ryw|-acz 33 kidnapper, hijacker <porywać ~SFX:agent
kra 308 ice floe
do-|pływ 4 tributary; inflow, supply <dopłynąć ~NOM:zero
s-|chod|-owy 0 of stairs, stair- <schody ~ADJ:owy #down|go
zasłonić 389 to cover, to block (a view) =zasłaniać
za-|cof|-any 0 backward, behind the times <cofać ~PART:ny #behind|move back|…-ed
filharmonia 2 philharmonic, concert hall
proza 262 prose
chód 86 gait; walk; working order (na chodzie) <chodzić
Kaukaz 115 the Caucasus
mniema|-nie 3 opinion, belief (bookish) <mniemać ~NOM:vn
wszech|obec|-ny 0 omnipresent <obecny ~CMP:compound #all|present
stanowczy 19 firm, decisive
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
Egipcj|-anin 150 Egyptian (a man) <Egipt ~SFX:inhab
struktur|-alny 0 structural <struktura ~INTL:alny
soja 192 soya
poważa|-nie 3 respect, esteem; (Z poważaniem) Yours sincerely <poważać ~NOM:vn
szczyt|-owy 0 peak, top <szczyt ~ADJ:owy
warunk|-owy 0 conditional <warunek ~ADJ:owy
szczepić 996 to vaccinate; to graft (a plant); (się) to get vaccinated =zaszczepić
turbina 5 turbine
podważyć 15 to call into question, undermine; to prise up =podważać
groza 262 horror, dread
katecheta 98 religion teacher
s-|prost|-owa|-nie 3 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 131 to paralyse, to shock (electricity) =porażać
przydomek 324 nickname, byname
od-|kup|-ienie 3 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
łopat|-ka 1 shoulder blade; small spade, spatula <łopata ~DIM:fn
jednakowy 0 identical, the same
powikłanie 3 complication
rośl|-in|-n|-ość 8 vegetation <roślina ~SFX:osc #grow|(noun)|of …|-ness
sztafeta 21 relay (race)
bierzmowanie 3 confirmation (in the Catholic Church)
komik 17 comedian
między-|wojen|-ny 0 interwar <wojna ~ADJ:ny #between|war
kluska 1 dumpling, thick noodle
za-|opiek|-ować 254 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
irac|-ki 7 Iraqi <Irak ~ADJ:ski #Iraq
wy-|ciec 301 to leak out <ciec =wyciekać #out
kucyk 168 ponytail; pony
identyfikator 43 name badge, ID badge; identifier
krab 70 crab
łabędź 380 swan
super-|bohater 116 superhero <bohater #super|hero
patyk 18 stick, twig
błyskaw|-ica 26 flash of lightning <błyskać #|thing
mlecz|-ko 51 cleansing milk, lotion; (ptasie mleczko) chocolate-covered marshmallow <mleko ~DIM:fn
chwast 79 weed
siwy 0 grey (of hair)
macać 22 to feel, to touch (with the hands); to grope
miesza|-nina 5 mixture <mieszać #|(noun)
strop 4 ceiling (as part of a building)
refren 4 chorus, refrain
sobór 74 council (of the Church); Orthodox cathedral
u-|zależ|-n|-iać 16 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
za-|niecha|-ć 34 to give up, to abandon (GEN) (formal) #(faded)|leave
po-|śmiać 227 (się) to have a laugh <śmiać #a while
za-|pełn|-ić 37 to fill up <pełny =zapełniać ~VRB:ić #full
cement 9 cement
sekretariat 9 secretary’s office <sekretarz
po-|tocz|-ny 6 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
za-|szczepić 42 to vaccinate; to graft (a plant); (się) to get vaccinated <szczepić =szczepić ~ASP:pf
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
aparat|-ura 28 equipment, apparatus <aparat #apparatus|-ure
od-|twarz|-acz 57 player (for music or films) <odtwarzać ~SFX:tool
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 59 shipping, navigation <żeglować
sierść 8 fur, coat (of an animal)
przed-|wczes|-ny 159 premature <wczesny ~ADJ:ny #before|early
rzeszow|-ski 7 of Rzeszów <Rzeszów ~ADJ:ski
dolegliwość 8 ailment, complaint <dolegać
uran 4 uranium; (Uran) Uranus
komnata 21 chamber (in a castle)
do-|radz|-ać 101 to advise <doradzić =doradzić ~ASP:ipf #||keep …ing
zięć 561 son-in-law
granicz|-yć 302 to border (on: z) <granica #|(verb)
berl|-iński 7 Berlin <Berlin ~ADJ:ski
gałąz|-ka 1 twig <gałąź ~DIM:fn
koordynować 12 to coordinate =skoordynować
od-|blok|-ować 11 to unblock, to unlock <blokować =odblokowywać #un-
chomik 55 hamster
mów|-ca 46 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrować 56 to frustrate <frustrować =frustrować ~ASP:pf
dramaturg 171 playwright <dramat
po-|z-|bywać 284 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 3 humiliation <upokorzyć ~NOM:vn
kałuża 26 puddle
film|-owiec 102 film-maker <film ~SFX:agent
za-|strasz|-yć 15 to intimidate <straszyć =zastraszać #for keeps
mark|-owy 0 designer, brand-name <marka ~ADJ:owy
chorąży 437 warrant officer; standard-bearer
do-|żywot|-ni 58 life (as in life sentence), lifelong #to the end|life|(adjective)
specyfikacja 2 specification
skorpion 70 scorpion
spółdziel|-czy 19 cooperative (of a bank, of housing) <spółdzielnia #|(adjective)
wz-|ruszyć 15 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
kurs|-ować 47 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 3 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 71 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
prost|-ota 21 simplicity <prosty
goty|-cki 7 Gothic <gotyk ~ADJ:ski
wy-|emigrować 78 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 58 previous, prior <przed #(faded)|before|(adjective)
psychiatria 2 psychiatry
wszel|-aki 7 all sorts of <wszelki #all|of … kind
s-|tyk 13 contact, point of contact <stykać #together|touch
granat|-owy 0 navy blue <granat ~ADJ:owy #navy|of …
pawilon 4 pavilion; small shop building
puzzle 162 jigsaw puzzle
czek 13 cheque
rtęć 8 mercury (the metal)
wrog|-ość 8 hostility <wrogi ~SFX:osc
u-|miar 29 moderation <miara #(faded)|measure
cyniczny 0 cynical
pręt 169 rod, bar
nad-|woz|-ie 73 bodywork (of a vehicle) <wóz #over|cart|(noun)
pupa 5 bottom, bum (informal)
u-|fundować 11 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
gruczoł 48 gland
sporządzać 10 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 3 exhaustion <wyczerpać ~NOM:vn
tybet|-ański 7 Tibetan <Tybet ~ADJ:ski
bąk 55 bumblebee (informal); horsefly; spinning top
przerastać 85 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerosnąć
legislacyjny 0 legislative
notariusz 33 notary
spójn|-ość 8 coherence, cohesion <spójny ~SFX:osc
rodzynka 1 raisin
rekolekcje 162 retreat (days of prayer and sermons, mostly before Easter)
orać 842 to plough; to slave away (informal) =zaorać
wy-|cisz|-yć 15 to mute, to quieten; (się) to calm down <cichy =wyciszać ~VRB:ić #make
maj|-owy 0 May <maj ~ADJ:owy
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 59 gown, toga
z-|relaks|-ować 11 to relax somebody; (się) to relax <relaksować =relaksować #done
aprobata 21 approval
raczyć 545 to deign, to be so kind (as to); to treat (somebody to: INS)
żer|-ować 47 to feed (of animals); to prey (on: na) <żer ~VRB:ować
pandemia 2 pandemic
zrzec 1146 (się) to renounce, give up =zrzekać
kraniec 186 far end, edge
o-|gol|-ić 837 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 541 vice-chairman <przewodniczący #vice|chairman
lokacja 2 location; founding (of a medieval town)
ogóln|-o-|kraj|-owy 0 nationwide <kraj ~CMP:compound #general||country
poet|-ka 1 poet (a woman) <poeta ~SFX:fem
list|-ek 20 small leaf <liść ~DIM:m
mił|-ować 47 to love (bookish) <miły ~VRB:ować
bard 195 bard, singer-songwriter
integralny 0 integral
nie-|dozwol|-ony 30 forbidden, prohibited <dozwolony ~ADJ:neg
wy-|mord|-ować 11 to murder, to slaughter (all of them) <mordować #to the end
diler 27 dealer (of drugs, cars)
tik 13 tic
eksplodować 125 to explode
barok|-owy 0 baroque <barok ~ADJ:owy
szal|-ik 18 scarf <szal ~DIM:m
chłop|-ski 7 peasant’s; (na chłopski rozum) using common sense <chłop ~ADJ:ski
kadr|-owy 0 personnel, staff <kadra ~ADJ:owy
nie-|norm|-alny 0 abnormal; mad (informal) <normalny ~ADJ:neg
ballada 32 ballad
uniwersum 61 universe (of a film, of a series of books)
Meksyk|-anin 211 Mexican (a man) <Meksyk ~SFX:inhab
od-|wod|-nić 37 to dehydrate; to drain; (się) to get dehydrated <woda =odwadniać #away|water
u-|ciek|-inier 27 fugitive, runaway <uciekać #away|run|one who
strych 77 attic, loft
dziewi|-czy 19 virgin, untouched <dziewica #|(adjective)
konwent 9 convention
triumf 4 triumph
nisza 26 niche
chemikalia 229 chemicals <chemia
nie-|moż|-n|-ość 8 impossibility, inability <możny ~SFX:osc #not|can
wyluzować 11 to chill out (informal)
klamka 1 door handle
za-|cierać 16 to blur, to cover up (traces); to rub (one’s hands); (się) to become blurred, to fade <zatrzeć =zatrzeć ~ASP:ipf
nie-|zdolny 0 unable, incapable (of: do) <zdolny ~ADJ:neg
za-|budować 11 to build on, to develop; to build in <budować =zabudowywać #over
trawić 179 to digest =strawić
u-|staw|-owy 0 statutory <ustawa ~ADJ:owy
kasować 60 to validate (a ticket); to delete =skasować
podleg|-ły 54 subordinate <podlegać #|…-ed
liturg|-iczny 0 liturgical <liturgia ~INTL:yczny
aktyw|-acja 2 activation <aktywny ~INTL:cja
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
negować 12 to deny, to negate =zanegować
wy-|łącz|-n|-ość 8 exclusive rights, exclusivity <wyłączny ~SFX:osc
do-|pełn|-ić 37 to complete, to top up; to fulfil (GEN) (formal) <pełny =dopełniać ~VRB:ić #to the end
konklawe 52 conclave (to elect a pope)
eksperyment|-ować 141 to experiment <eksperyment ~VRB:ować
bełkot 9 gibberish
pal|-iw|-owy 0 fuel <paliwo ~ADJ:owy
konserwator 27 conservator (of monuments); maintenance man
klif 4 cliff
pchnąć 95 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
nowatorski 7 innovative, pioneering
żarc|-ik 13 little joke <żart ~DIM:m
nie-|pełny 0 incomplete <pełny ~ADJ:neg
za-|nie-|dbać 34 to neglect <dbać =zaniedbywać #(faded)|not
domino 14 dominoes
cenzur|-ować 90 to censor <cenzura =ocenzurować ~VRB:ować
od-|izolować 11 to isolate <izolować =izolować #away
wileń|-ski 7 of Vilnius <Wilno ~ADJ:ski
filipiń|-ski 7 Filipino <Filipiny ~ADJ:ski
orl|-ik 55 spotted eagle; (Orlik) public sports pitch <orzeł ~DIM:m #eagle
nieprzewidywalny 0 unpredictable <przewidywać
umknąć 91 to escape, slip away =umykać
wrzeszczeć 146 to yell, scream =wrzasnąć
jednoczyć 140 to unite, to unify; (się) to unite, to join forces =zjednoczyć
od-|dział|-ywać 315 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
audyt 9 audit
do-|rwać 355 to get hold of, get one’s hands on (informal) <rwać #as far as
s-|kusić 516 to tempt <kusić =kusić ~ASP:pf
astma 5 asthma
wrzeć 1080 to boil; to seethe
po-|walić 50 to knock down, to floor <walić =powalać #down|topple
od-|żyw|-iać 10 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf #||keep …ing
nie-|moralny 0 immoral <moralny ~ADJ:neg
prost|-o-|kąt|-ny 0 rectangular <prostokąt ~ADJ:ny
wesz 1055 louse
za-|ładować 11 to load <ładować =ładować #full
euro|poseł 467 member of the European Parliament <poseł ~CMP:compound #European|member of parliament
od-|puszczać 22 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wy-|wód 86 argument, line of reasoning #out|lead
wilgoć 393 damp, moisture
dręczyć 94 to torment, haunt
esencja 2 essence; strong tea
automatyzacja 2 automation <automat
Lizbona 122 Lisbon
za-|licz|-enie 3 pass, credit (at university) <zaliczyć ~NOM:vn
wiatr|-owy 0 wind (as in wind power) <wiatr ~ADJ:owy
kontr-|wywiad 31 counter-intelligence <wywiad ~NPFX:degree #against|intelligence service
po-|słusz|-ny 6 obedient <słuchać ~ADJ:ny #after|listen
meteoryt 9 meteorite
radi|-o-|wóz 223 police car <radio ~CMP:compound #radio||vehicle
s-|pieprz|-yć 134 to mess up, to botch (crude); to run off (crude) <pieprzyć =spieprzać #done
majonez 4 mayonnaise
konspiracja 2 underground resistance; conspiracy
u-|dogodn|-ienie 3 amenity, convenience <dogodny #make||(noun)
zbroj|-eni|-owy 0 arms (as in arms industry) <zbrojenie ~ADJ:owy
szach|-owy 0 chess <szachy ~ADJ:owy
traktor 43 tractor
nie-|po-|wtarz|-alny 0 unique, one-off <powtarzać ~INTL:alny #not|(faded)|repeat
konwencjon|-alny 0 conventional <konwencja ~INTL:alny
od-|szukać 34 to find, to track down <szukać #(faded)
do-|gad|-ywać 270 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
pryszcz 57 spot, pimple
roz-|mieścić 99 to place, distribute <mieścić =rozmieszczać #around|place
wodór 74 hydrogen <woda
w-|dech 77 breath in <wdychać ~NOM:zero
cylinder 214 cylinder; top hat
karczma 724 inn
okol|-iczn|-ości|-owy 0 commemorative, for a special occasion <okoliczność ~ADJ:owy
namiętn|-ość 8 passion <namiętny ~SFX:osc
promotor 27 supervisor (of a thesis); promoter
katowic|-ki 7 of Katowice <Katowice ~ADJ:ski
po-|top 4 flood, deluge <topić ~NOM:zero
pieniąż|-ek 373 (pieniążki) money (affectionate) <pieniądz ~DIM:m
ciąg|-ł|-ość 8 continuity <ciągły ~SFX:osc
portfolio 52 portfolio
inwentarz 57 inventory; livestock
mesjasz 382 messiah
u-|sług|-owy 0 service (as in service sector) <usługa ~ADJ:owy
s-|puśc|-izna 117 legacy, heritage <spuścić #down|let|(noun)
limit|-ować 90 to limit, to restrict <limit ~VRB:ować
pisowiec 102 supporter of the party PiS (informal)
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 16 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
po-|rozumieć 890 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
parking|-owy 0 parking <parking ~ADJ:owy
schizofrenia 2 schizophrenia
mus 4 mousse; (informal) a must, something you have to do
sabotaż 81 sabotage
ws-|trząsać 10 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
artefakt 9 artefact
loża 773 box (in a theatre); (masonic) lodge
eksponat 9 exhibit
pornograf|-iczny 0 pornographic <pornografia ~INTL:yczny
drapież|-nik 55 predator <drapieżny ~SFX:nik
dom|-ostwo 14 homestead, house <dom ~SFX:stwo
weekend|-owy 0 weekend <weekend ~ADJ:owy
kurtyna 5 curtain (in a theatre)
wyż|-yna 5 upland <wysoki #high|(noun)
na-|byw|-ca 46 buyer <nabywać ~SFX:agent
komuch 100 commie (contemptuous) <komunista
zderz|-ak 18 bumper <zderzyć #|thing
klata 21 chest (informal) <klatka
intryg|-ować 158 to intrigue, to puzzle; to scheme <intryga =zaintrygować ~VRB:ować
anatomia 2 anatomy
gapa 5 scatterbrain, dope (also of a man); (na gapę) without a ticket
roz-|biór|-ka 1 demolition <rozebrać ~NOM:ek
s-|twór|-ca 46 creator; (Stwórca) the Creator <stworzyć ~SFX:agent #(faded)|create
wy-|gnać 34 to banish, drive out <gnać =wyganiać #|drive, chase
mas|-ywny 6 massive, solid <masa ~INTL:alny
zrzeszenie 3 association
po-|wiel|-ać 10 to duplicate, to copy <powielić =powielić ~ASP:ipf #make|many|(verb)
skreślić 50 to cross out =skreślać
u-|stanawiać 10 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 3 delusion
dat|-ować 90 to date (a letter, a find); (się) to date (from a time) <data ~VRB:ować
o-|dzi|-eż|-owy 0 clothing, clothes <odzież ~ADJ:owy
wz-|macni|-acz 57 amplifier <wzmacniać ~SFX:tool
grunt|-owy 0 ground, land; (droga gruntowa) dirt road <grunt ~ADJ:owy
wachlarz 57 fan (held in the hand); range
s-|przymierz|-eniec 153 ally <przymierze #together|covenant
ze-|spol|-ić 1129 to join, to unite =zespalać #together|common|(verb)
namiar 29 (mostly plural, namiary) contact details, where to find somebody (informal)
obojętn|-ość 8 indifference <obojętny ~SFX:osc
Słowak 17 a Slovak
asyst|-ent|-ka 1 assistant (a woman) <asystent ~SFX:fem
na-|tknąć 314 (się) to come across, to run into (na) <tknąć =natykać #onto
na-|dążać 22 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
globaliz|-acja 2 globalisation <globalny ~INTL:cja
od-|wdzięcz|-yć 109 (się) to repay, to return a kindness (to: DAT) <wdzięczny =odwdzięczać #back|thanks|(verb)
barbarzyńca 46 barbarian
komunik|-ator 43 messaging app <komunikować #|thing that
rekreacja 2 recreation
korepetycje 162 private lessons, tutoring
pod-|opiecz|-ny 193 person in one’s care <opieka ~ADJ:ny #under
prymas 49 primate (the head bishop)
latarka 1 torch, flashlight
najeźdźca 46 invader
z-|równ|-ać 34 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
paw 528 peacock
tost 1021 toast, toasted sandwich
plemi|-enny 0 tribal <plemię ~ADJ:ny
niewyobrażalny 0 unimaginable <wyobrażać
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 67 sixtieth <sześćdziesiąt
stacjonować 47 to be stationed
marok|-ański 7 Moroccan <Maroko ~ADJ:ski
u-|podoba|-nie 3 liking, fondness (for: do) <upodobać ~NOM:vn
sejf 4 safe
idiot|-yzm 4 idiocy <idiota ~INTL:ista
kondolencje 162 condolences
po-|miar|-owy 0 measuring <pomiar ~ADJ:owy
malow|-idło 120 painting (on a wall) <malować ~SFX:tool
inaugur|-acja 2 inauguration, opening <inaugurować ~INTL:cja
błysk 13 flash
kleszcz 201 tick (the insect)
na-|rad|-a 32 meeting, conference (to decide something) <naradzić ~NOM:zero #(faded)|advice
wy-|promować 11 to promote <promować =promować ~ASP:pf
dęb|-owy 0 oak <dąb ~ADJ:owy
nowela 83 short story
rezonans 177 resonance; (rezonans magnetyczny) MRI scan
kondygnacja 2 storey
przy-|taczać 39 to quote, to cite <przytoczyć =przytoczyć ~ASP:ipf
nie-|daleki 7 near, not far off <daleki ~ADJ:neg
nieudacznik 17 loser, failure (a person) <udać
po-|w-|sta|-ń|-czy 19 insurgents’, of the uprising <powstaniec #||||(adjective)
respekt|-ować 12 to respect, to abide by <respekt ~VRB:ować
fobia 2 phobia
wesel|-ny 0 wedding <wesele ~ADJ:ny
roz-|baw|-ić 42 to amuse, make laugh <bawić =rozbawiać #starting
rur|-o-|ciąg 13 pipeline <rura ~CMP:compound #pipe||pull
wiedźma 5 witch
adoracja 2 adoration
na-|bór 74 recruitment, intake <nabrać ~NOM:zero
pszenica 26 wheat
rewelac|-yjny 0 brilliant, sensational <rewelacja ~INTL:yjny
nie-|wier|-ny 0 unfaithful <wierny ~ADJ:neg
gałka 1 knob; scoop (of ice cream)
w-|leźć 570 to climb in, get in (informal) <leźć =włazić #in
drob|-iazg 13 trifle, little thing <drobny #small
remont|-owy 0 repair, renovation <remont ~ADJ:owy
pod-|po-|wiedzieć 878 to prompt, to suggest <powiedzieć =podpowiadać #secretly
białowieski 7 (Puszcza Białowieska) Białowieża Forest
koniunktura 28 economic situation, boom
liczeb|-n|-ość 8 numbers, size (of a group) <liczba ~SFX:osc #number|of …|-ness
wy-|rzec 1093 to utter (literary); (się) to renounce, to give up, to disown (GEN) <rzec =wyrzekać #out
wy-|po-|czyn|-k|-owy 0 holiday, leisure <wypoczynek ~ADJ:owy
zadowalać 16 to satisfy, to please; (się) to make do, to content oneself (with: INS) <zadowolić =zadowolić
łagodz|-ić 147 to soothe, ease <łagodny =złagodzić ~VRB:ić
Malbork 206 Malbork (the town with the great castle)
magnes 4 magnet
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 11 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
wy-|mar|-ły 54 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
s-|paraliżować 11 to paralyse <paraliżować =paraliżować #done
o-|strzeg|-awczy 19 warning <ostrzegać #||(adjective)
za-|hamować 11 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
modyfikować 12 to modify =zmodyfikować
Chorwat 35 Croat <Chorwacja
zaokrąglić 173 to round (up, down); to round off <okrągły =zaokrąglać
antyczny 0 ancient; antique
oprawca 46 torturer, tormentor
u-|form|-ować 11 to form, to shape <formować =formować ~ASP:pf
rosół 272 clear chicken soup
o-|chraniać 10 to guard, to protect <ochronić =ochronić ~ASP:ipf
skorupa 5 shell, crust
sen|-ny 6 sleepy <sen ~ADJ:ny
nos|-iciel 87 carrier (of a virus) <nosić ~SFX:agent
feminist|-yczny 0 feminist <feministka ~INTL:yczny
za-|tonąć 165 to sink, to go down <tonąć =tonąć #(faded)|sink
baseball 423 baseball
wyzysk 13 exploitation <wyzyskać
synod 31 synod
trzysta 449 three hundred
słuszn|-ość 8 being right, rightness <słuszny ~SFX:osc
nud|-y 80 boredom, a bore <nuda
kinematografia 2 cinema, film-making
poz|-ować 12 to pose <poza² #pose|(verb)
pakistań|-ski 7 Pakistani <Pakistan ~ADJ:ski
kapłań|-ski 7 priestly <kapłan ~ADJ:ski
zakaźny 0 infectious
akcjonariusz 33 shareholder <akcja
bachor 136 brat (contemptuous)
wy-|bieg 13 catwalk; run, paddock (for animals) <bieg #out|run
noś|-ny 6 load-bearing; catchy <nosić ~ADJ:ny
dyskretny 6 discreet
wybacz|-enie 3 forgiveness <wybaczyć ~NOM:vn
aneks 4 annex (to a contract); (aneks kuchenny) kitchenette
obuwie 73 footwear
usterka 1 fault, defect
s-|pód|-nicz|-ka 1 (short) skirt <spódnica ~DIM:fn
geneza 5 origin, genesis
po-|ćwiczyć 71 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
watykań|-ski 7 Vatican <Watykan ~ADJ:ski
tłumacz|-ka 1 translator, interpreter (woman) <tłumacz ~SFX:fem
pęcherz 57 bladder; blister
szabla 309 sabre
zwinąć 164 to roll up; to pinch, steal (informal); (się) to curl up; to pack up and go (informal) =zwijać
perfekcja 2 perfection
molo 450 pier
adrenalina 5 adrenaline
ob-|służ|-yć 15 to serve (customers); (się) to serve oneself, to help oneself <służyć =obsługiwać #all around
otchłań 123 abyss
prze-|tworzyć 250 to process, to convert <tworzyć =przetwarzać #over again
teść 561 father-in-law
parapet 9 windowsill
kawaler|-ski 7 bachelor’s; (wieczór kawalerski) stag night <kawaler ~ADJ:ski
upowszechniać 10 to spread, to make widely known; (się) to become common <upowszechnić =upowszechnić
grunt|-owny 6 thorough <grunt ~ADJ:ny
aktyw|-a 229 assets <aktywny #active
jen 70 yen
prze-|powied|-nia 36 prophecy, prediction <przepowiadać #beforehand|tell|(noun)
plansza 26 board (for a game); chart
pog|-ański 7 pagan <poganin ~ADJ:ski
barier|-ka 1 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 11 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wosk 13 wax
wibracja 2 vibration
zwierz|-yna 5 game (wild animals) <zwierzę #|(noun)
oaza 5 oasis
bestseller 297 bestseller
ostoja 192 mainstay, refuge
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
karaoke 52 karaoke
reggae 52 reggae
zdezorientowany 0 confused, disoriented
prze-|ciąż|-yć 15 to overload =przeciążać #too much|weight|(verb)
opozycjon|-ista 41 member of the opposition <opozycja ~INTL:ista
pal|-acz 33 smoker <palić ~SFX:agent
testosteron 4 testosterone
wyłaniać 10 to select; (się) to emerge =wyłonić
s-|późn|-iać 16 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf #||keep …ing
zł|-oś|-liw|-ość 8 malice, spite; spiteful remark <złośliwy ~SFX:osc
anarch|-ista 41 anarchist <anarchia ~INTL:ista
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 3 distinction <rozróżnić ~NOM:vn
kuracja 2 course of treatment
wy-|tyk|-ać 39 to point out, to reproach (somebody with: DAT ACC); (wytykać palcami) to point at <wytknąć =wytknąć ~ASP:ipf #out|poke|(verb)
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
edukować 12 to educate
waza 5 soup tureen; large ornamental vase, urn (for flowers: wazon)
ob-|wod|-owy 0 district; peripheral <obwód ~ADJ:owy
papier|-ek 20 piece of paper, sweet wrapper <papier ~DIM:m
pędzel 163 paintbrush
po-|most 79 jetty, landing stage <most #over|bridge
zadość|uczyn|-ienie 3 compensation, redress <zadośćuczynić ~NOM:vn
śpiączka 1 coma <spać
rozbieżn|-ość 8 discrepancy <rozbieżny ~SFX:osc
profesja 2 profession
wy-|świetl|-acz 57 display, screen <wyświetlać ~SFX:tool
dogodny 6 convenient, suitable
krzyż|-ówka 1 crossword; crossroads; cross (between breeds) <krzyż #cross
słupski 7 of Słupsk (a city)
pochylić 50 to bend, tilt; (się) to bend down, lean =pochylać
kłam|-liwy 45 lying, untrue <kłamać ~ADJ:liwy
heteroseksualny 0 heterosexual
ziele 1135 herb
percepcja 2 perception
kłoda 107 log
wod|-o-|ciąg|-owy 0 water supply, water (pipe) <wodociąg ~ADJ:owy
szejk 196 sheikh
nie-|za-|wod|-ny 0 reliable, unfailing <zawieść ~ADJ:alny #not|(faded)|let down
różnoraki 7 various, manifold <różny
atrybut 9 attribute
ustroj|-owy 0 of the political system <ustrój ~ADJ:owy
skarb|-iec 118 vault, treasury <skarb #treasure|place
imperator 27 emperor
u-|mówi|-ony 30 having an appointment; arranged, agreed <umówić ~PART:ny
królicz|-ek 110 bunny, little rabbit <królik ~DIM:m #rabbit|little
obfity 130 abundant, plentiful
archeolog 334 archaeologist
przejrzyst|-ość 8 transparency, clarity <przejrzysty ~SFX:osc
dmuchać 10 to blow =dmuchnąć
życz|-liwy 45 kind, well-meaning <życzyć ~ADJ:liwy
hormon|-alny 0 hormonal <hormon ~INTL:alny
gród 86 stronghold, fortified town (long ago)
legion|-ista 41 legionary <legion ~INTL:ista
krocz|-yć 140 to stride <krok #|(verb)
katyński 7 Katyn (as in the Katyn massacre)
wz-|móc 1100 to intensify, to heighten; (się) to grow stronger (of wind) <móc =wzmagać #up
kometa 21 comet
jurysdykcja 2 jurisdiction
premedytacja 2 premeditation
gwara 28 dialect
geolog|-iczny 0 geological <geologia ~INTL:yczny
bilion 72 trillion (a million million)
mę|-sk|-ość 8 manliness, manhood <męski ~SFX:osc
krypta 21 crypt
pian|-ka 1 foam; marshmallow <piana ~DIM:fn
Wieliczka 255 Wieliczka (the town with the salt mine)
golf|-owy 0 golf <golf ~ADJ:owy
za-|urocz|-yć 15 to enchant, charm <urok #done|charm|(verb)
skromn|-ość 8 modesty <skromny ~SFX:osc
akc|-yjny 0 share; (spółka akcyjna) joint-stock company <akcja ~INTL:yjny #share|of the …
pomp|-ka 1 (bicycle) pump; press-up <pompa ~DIM:fn
talib 62 Taliban fighter
z-|nie-|chęc|-ać 16 to discourage; (się) to lose heart <zniechęcić =zniechęcić ~ASP:ipf #make|not|willingness|keep …ing
wdzięk 13 charm, grace
uplasować 89 to place; (się) to finish, to be placed (first, second)
wy-|odrębn|-ić 37 to separate out, distinguish <odrębny ~VRB:ić #out
list|-o-|pad|-owy 0 November <listopad ~ADJ:owy
tarcz|-yca 26 thyroid <tarcza #shield|thing
komplikować 105 to complicate; (się) to get complicated =skomplikować
głaz 4 boulder
śmietan|-ka 1 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
o-|siedl|-owy 0 local, of the housing estate <osiedle ~ADJ:owy
implant 9 implant
curry 52 curry
gestapo 52 Gestapo
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
brater|-stwo 14 brotherhood <brat ~SFX:stwo
trzon 4 shaft; core
s-|powol|-nieć 182 to slow down, to become slower <powolny ~VRB:eć #make
wielbłąd 367 camel
demonstrować 12 to demonstrate =zademonstrować
boż|-o-|narodzeni|-owy 0 Christmas ~CMP:compound #God’s||birth
styl|-owy 0 stylish <styl ~ADJ:owy
sofa 5 sofa, couch
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
ingerować 47 to interfere, to intervene
po-|sług|-a 59 ministry, service (religious) <sługa #(faded)|serve
bigos 4 hunter’s stew (of cabbage and meat)
konwersja 2 conversion
roz-|pierdolić 188 to smash up, to wreck (vulgar) <pierdolić =rozpierdalać #apart
ind|-iański 7 Native American, Indian <Indianin ~ADJ:ski
szlache|-cki 7 noble, of the gentry <szlachta ~ADJ:ski #the gentry|of …
transport|-ować 12 to transport <transport =przetransportować ~VRB:ować
leś|-nik 17 forester <las ~SFX:nik
kolekcjon|-er 27 collector <kolekcja #|one who
weryfikować 12 to verify =zweryfikować
lekk|-o-|atlet|-yczny 0 athletics, track-and-field <lekkoatleta ~INTL:yczny
życz|-liw|-ość 8 kindness, goodwill <życzliwy ~SFX:osc
elastyczn|-ość 8 flexibility <elastyczny ~SFX:osc
Florencja 44 Florence
erekcja 2 erection
kuna 5 marten; kuna (the old Croatian money)
replika 24 replica; reply (in a debate)
harcer|-ski 7 scout <harcerz ~ADJ:ski
genet|-yka 24 genetics <gen ~INTL:yka
logistyka 24 logistics
szyfr 29 code, cipher
typ|-ek 274 shady character (informal) <typ #|one who
pod-|woz|-ie 73 chassis, undercarriage <wóz #under|cart|(noun)
po-|mieszać 34 to mix up, to muddle; to stir; (się) to get mixed up <mieszać #done
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
za-|kład|-owy 0 company, works (as in works canteen) <zakład ~ADJ:owy
ofiar|-ny 6 self-sacrificing; sacrificial <ofiara ~ADJ:ny #sacrifice
rozkosz 92 delight, bliss
peruka 24 wig
gryf 70 griffin
drzew|-ny 0 wood, tree <drzewo ~ADJ:ny
obe-|rwać 355 to tear off; to get hit (informal) <rwać =obrywać #off
czekolad|-ka 1 chocolate (one of a box) <czekolada ~DIM:fn
pod-|słuch 77 wiretap, bugging <słuchać #secretly|listen
po-|dwo|-ić 142 to double; (się) to double <dwoje =podwajać #make|two|(verb)
politolog 171 political scientist
aluzja 2 allusion, hint
anonim|-ow|-ość 8 anonymity <anonimowy ~SFX:osc
rodzicielski 7 parental <rodzic
swędzieć 992 to itch
kwiat|-owy 0 flower, floral <kwiat ~ADJ:owy
hacz|-yk 18 (small) hook; catch, snag <hak ~DIM:m
u-|chwyt 9 handle, grip <chwytać #(faded)|grasp
funkcjon|-aln|-ość 8 functionality <funkcjonalny ~SFX:osc
transmitować 12 to broadcast, to transmit
debiutancki 7 debut <debiut
automat|-yka 24 automation, control engineering <automat ~INTL:yka #automatic machine|-ics
rycer|-ski 7 knightly; chivalrous <rycerz ~ADJ:ski
plem|-nik 18 sperm cell <plemię ~SFX:nik #offspring|the … one
marszałkowski 7 marshal’s; (urząd marszałkowski) provincial government office <marszałek
biur|-owiec 428 office block <biuro
łaźnia 36 public baths
tyran 49 tyrant
dług|-o-|let|-ni 58 long-standing, of many years <długi ~CMP:compound #long||year
kajdanki 129 handcuffs
filiżanka 1 cup (for tea, coffee)
wypierać 10 to oust; (się) to deny, disown =wyprzeć
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny #without|law
stu|dni|-ówka 1 school ball (100 days before the final exams) <sto ~CMP:compound #hundred|days
inicjał 48 initial (letter)
widły 1064 pitchfork
pasza 26 fodder, animal feed
mobiln|-ość 8 mobility <mobilny ~SFX:osc
graffiti 52 graffiti
kombi 52 estate car
radykał 191 radical, extremist <radykalny
współ-|udział 48 complicity, participation <udział #together|share
stówa 5 a hundred (informal), a hundred-zloty note <sto
spor|-ny 6 disputed, contentious <spór ~ADJ:ny
farmaceuta 98 pharmacist
żył|-ka 1 fishing line; small vein <żyła ~DIM:fn
krzyw|-a 160 curve <krzywy
zaułek 20 back street; (ślepy zaułek) dead end
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
dekorac|-yjny 6 decorative <dekoracja ~INTL:yjny
orędzie 73 address (to the nation), message
nie-|od-|po-|wiedz|-ialny 0 irresponsible <odpowiedzialny ~ADJ:neg
stromy 0 steep
oszczędn|-ości|-owy 0 savings (as in savings account) <oszczędność ~ADJ:owy
kadet 35 cadet
skan|-er 43 scanner <skanować #|thing that
skarb|-nik 17 treasurer <skarb ~SFX:nik
teolog|-iczny 0 theological <teologia ~INTL:yczny
kaszub|-ski 7 Kashubian <Kaszuby ~ADJ:ski
konkurenc|-yjn|-ość 8 competitiveness <konkurencyjny ~SFX:osc
u-|pad|-ł|-ość 8 bankruptcy <upaść ~SFX:osc #down|fall
szczotka 1 brush
bydgo|-ski 7 of Bydgoszcz <Bydgoszcz ~ADJ:ski #Bydgoszcz|of …
bez-|sil|-ny 6 powerless, helpless <siła ~ADJ:ny
wiadukt 9 flyover, viaduct
kwadrans 763 quarter of an hour
kapituła 119 chapter (of a cathedral); jury (of an award)
modem 4 modem
aura 28 aura; weather
farsa 5 farce
inżynier|-ski 7 engineering <inżynier ~ADJ:ski
drzem|-ka 1 nap <drzemać ~NOM:ek
wiśnia 36 (sour) cherry, cherry tree
po-|szukiw|-acz 33 seeker, prospector <poszukiwać ~SFX:agent
konstruktywny 6 constructive
szacunkowy 0 estimated, approximate <szacować
optymaliz|-acja 2 optimisation <optymalny ~INTL:cja
dziw 4 wonder, marvel (nie dziw, że: no wonder that)
broszura 28 brochure
konstruktor 27 designer, engineer (of machines)
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
niezgodność 8 discrepancy, incompatibility <zgodny
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 10 to deprive (of something) <pozbawić =pozbawić
komedi|-owy 0 comedy <komedia ~ADJ:owy
analogowy 0 analogue
akcesorium 61 accessory
praw|-ko 51 driving licence (informal) <prawo ~DIM:fn
wy-|liczać 10 to calculate; to list, to enumerate <wyliczyć =wyliczyć ~ASP:ipf
od-|pierdolić 175 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <pierdolić =odpierdalać #off
kreda 32 chalk
nad-|przyrodz|-ony 30 supernatural <przyroda #beyond|nature|(adjective)
u-|moc|-n|-ienie 3 strengthening; (umocnienia) fortifications <umocnić ~NOM:vn
koncesja 2 licence, concession
analit|-ycz|-ny 0 analytical <analityk ~ADJ:ny
klasyfikować 12 to classify =sklasyfikować
piętr|-owy 0 two-storey, multi-storey; (łóżko piętrowe) bunk bed <piętro ~ADJ:owy
zaległy 54 overdue
sosn|-owy 0 pine <sosna ~ADJ:owy
miedzi|-any 0 copper <miedź #|(adjective)
konstruować 60 to construct =skonstruować
ze-|mścić 1128 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 85 to astonish =zdumieć
wy-|ginię|-cie 40 extinction <wyginąć ~NOM:vn
sęk 18 knot (in wood); snag
link|-ować 60 to link (to: do) <link ~VRB:ować
aromat 9 aroma
odkryw|-ca 46 explorer, discoverer <odkrywać ~SFX:agent
szef|-ostwo 14 the bosses, management <szef ~SFX:stwo
gromada 32 group, bunch
stykać 16 (się) to touch, be in contact =zetknąć
łosoś 495 salmon
z-|wierzch|-nik 17 superior, head <wierzch ~SFX:nik #(faded)|top
przed-|ostatni 58 last but one <ostatni #before|last
medyk 17 medic; medical student
papuga 59 parrot
za-|płod|-n|-ienie 3 fertilisation <zapłodnić ~NOM:vn
koszary 93 barracks
u-|doskonal|-ić 50 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 84 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 579 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
sieroc|-iniec 186 orphanage <sierota #orphan|place
zoologiczny 0 zoological
samuraj 945 samurai
poprzecz|-ka 1 crossbar <poprzeczny #|thing
pod-|dasz|-e 103 attic, loft <dach #under|roof
pasztet 9 pâté
pokuta 21 penance
dobr|-o-|czyn|-ny 0 charitable; beneficial <czynić ~CMP:compound #good||do
fetysz 81 fetish
kuria 2 bishop’s offices, curia
s-|komponować 11 to compose <komponować =komponować ~ASP:pf
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 8 providence
klient|-ka 1 customer (a woman) <klient ~SFX:fem
rozpoznaw|-czy 19 reconnaissance; (znak rozpoznawczy) hallmark <rozpoznawać #|(adjective)
rzeź|-b|-iarz 33 sculptor <rzeźba ~SFX:arz
grodz|-ki 7 town, municipal (as in municipal court) <gród ~ADJ:ski
pojmać 34 to capture, to seize (bookish)
kapsuła 119 capsule, pod
wyjawić 42 to reveal, disclose =wyjawiać
gimnazjalista 41 lower secondary-school pupil <gimnazjum
u-|bez-|piecz|-yć 15 to insure; (się) to take out insurance, to insure oneself <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
lilia 2 lily
za-|park|-ować 11 to park <parkować =parkować ~ASP:pf
na-|tar|-cie 40 attack, charge <natrzeć ~NOM:vn
przeciw-|stawiać 10 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
ogn|-isty 113 fiery <ogień ~ADJ:aty
niepokalany 0 immaculate
gnić 473 to rot =zgnić
thriller 43 thriller
dominikanin 211 Dominican (friar)
astronom 62 astronomer
włócznia 36 spear
mundur|-owy 0 uniformed <mundur ~ADJ:owy
przyrodni 58 half-, step- (of a brother or sister)
licz|-b|-owy 0 numerical <liczba ~ADJ:owy
astronom|-iczny 0 astronomical <astronomia ~INTL:yczny
elektroda 32 electrode
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 45 terrible, dreadful <straszyć ~ADJ:liwy
na-|sil|-ać 16 to intensify; (się) to grow stronger, to get worse <nasilić =nasilić ~ASP:ipf #||keep …ing
roz-|pal|-ić 50 to light (a fire) <palić =rozpalać #starting
inkwizycja 2 the Inquisition
współ-|dział|-ać 16 to work together, to act together <działać #together|act|(verb)
wy-|równ|-ywać 84 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 14 fishing, fishery <ryba ~CMP:compound #fish||catch
walny 6 general (of a meeting)
kurort 9 holiday resort, spa
wyzwalać 10 to liberate, to free, to release <wyzwolić =wyzwolić
kołek 20 peg, stake
piekiel|-ny 6 hellish, infernal <piekło ~ADJ:ny
najem 508 renting, tenancy
za-|baw|-ić 176 to entertain; to stay (for a time); (się) to have fun, to have a good time <bawić =zabawiać #(faded)
po-|lep|-sz|-enie 3 improvement <polepszyć ~NOM:vn
paraliż 68 paralysis
pożyczać 10 to lend; to borrow (from: od) <pożyczyć =pożyczyć
nie-|o-|siąg|-alny 0 unattainable, unreachable <osiągalny ~ADJ:neg
skrzydł|-owy 0 wing; (as a noun) winger <skrzydło ~ADJ:owy
archidiecezja 2 archdiocese <diecezja
po-|boż|-ny 6 pious, devout <bóg ~ADJ:ny #after|God
za-|wstydz|-ić 53 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
fanatyzm 4 fanaticism <fanatyk
konsorcjum 61 consortium
trąb|-ka 1 trumpet <trąba ~DIM:fn
foka 24 seal (animal)
klaun 49 clown
s-|kład|-ować 90 to store, to stockpile <skład ~VRB:ować
zbroj|-enie 3 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
Niem|-ka 1 German (woman) <Niemiec ~SFX:fem
na-|wróc|-enie 3 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 3 condition, conditioning <uwarunkować ~NOM:vn
kapelan 49 chaplain
brzydzić 342 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 11 to place, to invest <lokować =lokować ~ASP:pf
baz|-owy 0 base, basic <baza ~ADJ:owy
w-|ciel|-ać 10 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf #||keep …ing
antysemi|-cki 7 anti-Semitic <antysemita ~ADJ:ski
należ|-ny 0 due, owed <należeć ~ADJ:ny
rewolucjon|-ista 41 revolutionary <rewolucja ~INTL:ista
wrześ|-ni|-owy 0 September <wrzesień ~ADJ:owy
roz-|luź|-n|-ić 37 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
przeciw|-n|-ość 8 (przeciwności) adversity <przeciwny ~SFX:osc
bez-|kar|-n|-ość 8 impunity <bezkarny ~SFX:osc
polaryzacja 2 polarisation
po-|bocz|-ny 0 side, secondary <bok ~ADJ:ny #along|side
leń 459 lazy person
mołdaw|-ski 7 Moldovan <Mołdawia ~ADJ:ski
komandos 49 commando
ekspedycja 2 expedition
targ|-owy 0 market; trade-fair <targ ~ADJ:owy
za-|aranżować 11 to arrange, to set up <aranżować =aranżować #done
gąbka 1 sponge
nigeryj|-ski 7 Nigerian <Nigeria ~ADJ:ski
wy-|stosować 11 to send, to address (a letter, an appeal) (formal) <stosować #out
judo 52 judo
kilkoro 299 a few (children, or a mixed group) <kilka
lotto 52 the lottery
mate 52 mate (South American tea)
tsunami 52 tsunami
kołdra 293 duvet, quilt
prze-|mieśc|-ić 99 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 217 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 3 deviation <odchylić ~NOM:vn
dzicz 92 the wilds, wilderness; savages <dziki
kąc|-ik 18 corner, nook <kąt ~DIM:m
kłódka 1 padlock
obfitować 158 to abound (in: w) <obfity
przed-|staw|-iciel|-ka 1 representative (a woman) <przedstawiciel ~SFX:fem
burz|-liwy 45 stormy, turbulent <burza ~ADJ:liwy
u-|nie-|waż|-n|-ić 37 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
prze-|mierz|-ać 16 to travel across, to roam <przemierzyć =przemierzyć ~ASP:ipf #||keep …ing
s-|krac|-ać 10 to shorten, to cut short <skrócić =skrócić ~ASP:ipf #||keep …ing
do-|jazd|-owy 0 access (as in access road) <dojazd ~ADJ:owy
wyrafinowany 1092 refined, sophisticated
kol|-arz 33 cyclist (in races) <koło ~SFX:arz
nawiedzony 30 haunted; nuts (informal)
wieczor|-ek 25 social evening, soirée <wieczór ~DIM:m
w-|ręcz|-ać 10 to hand over, to present <wręczyć =wręczyć ~ASP:ipf #||keep …ing
dźwig|-nia 36 lever <dźwigać #lift|thing for
puder 481 powder (for the face, the skin)
starczać 23 to be enough, to last <starczyć =starczyć
symul|-ator 43 simulator <symulować #|thing that
folklor 29 folklore
topór 563 axe
trampek 110 canvas shoe, trainer
moc|-ować 12 to fix, to fasten; (się) to wrestle, to grapple (with: z) <moc =zamocować ~VRB:ować
anarchia 2 anarchy
grzesz|-nik 17 sinner <grzeszny ~SFX:nik
mier|-nik 18 meter, gauge; measure <mierzyć ~SFX:nik
przy-|pis 4 footnote, note <przypisać ~NOM:zero #to|write
kanoniczny 0 canonical
na-|bywać 10 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
termin|-arz 57 schedule, diary <termin #date|thing for
zaludnić 37 to populate =zaludniać
jaj|-ecz|-nica 26 scrambled eggs <jajko #||thing
za-|witać 64 to arrive, to call in <witać #to a place
u-|tonąć 165 to drown <tonąć =tonąć #(faded)
stalinowski 7 Stalinist <Stalin
o-|grzać 156 to warm, to heat; (się) to warm up, to get warm <grzać =ogrzewać
geometr|-yczny 0 geometric <geometria ~INTL:yczny
pejzaż 81 landscape
nepotyzm 4 nepotism
kokaina 5 cocaine
piętno 14 stigma, brand
weterynar|-yjny 0 veterinary <weterynaria ~INTL:yjny
socz|-ysty 113 juicy <sok ~ADJ:aty
wy-|twór 74 product, creation <wytworzyć ~NOM:zero
mis|-yjny 0 missionary <misja ~INTL:yjny
branż|-owy 0 trade (as in trade press), industry <branża ~ADJ:owy
od-|zew 4 response #back|call
nonsens 4 nonsense <sens
fizjolog|-iczny 0 physiological <fizjologia ~INTL:yczny
plener 29 open air, outdoor location
dżentelmen 49 gentleman
dwukrotny 0 double, twofold
forsa 5 cash, dough (informal)
chrząszcz 201 beetle
chłód 86 chill, coolness
jur|-or 27 juror, judge (in a contest) <jury #|one who
specjal|-ist|-ka 1 specialist (a woman) <specjalista ~SFX:fem
trwa|-ł|-ość 8 durability <trwały ~SFX:osc
okupac|-yjny 0 of the occupation, occupying <okupacja ~INTL:yjny
furia 2 fury, rage
za-|ręcz|-yny 93 engagement (to be married) <zaręczyć #||(noun)
proces|-owy 0 procedural, trial <proces ~ADJ:owy
alumini|-owy 0 aluminium <aluminium ~ADJ:owy
gniazd|-ko 51 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 59 synagogue
u-|krzyż|-ować 11 to crucify <krzyż ~VRB:ować #(faded)
cieplarniany 0 greenhouse (as in greenhouse effect) <ciepły
o-|kłam|-ywać 126 to lie to somebody <okłamać =okłamać ~ASP:ipf
dez-|inform|-acja 2 disinformation <informacja ~INTL:cja #dis-|inform
opresja 2 a tight spot; oppression
wy-|jazd|-owy 0 away (of a match); travelling <wyjazd ~ADJ:owy
o-|świetl|-ić 527 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
zakazić 131 to infect, to contaminate =zakażać
dogmat 9 dogma
punkt|-ować 12 to score, to award points <punkt ~VRB:ować
astronomia 2 astronomy
kielec|-ki 7 of Kielce <Kielce ~ADJ:ski
tar|-cie 40 friction <trzeć ~NOM:vn
suplement 9 supplement
po-|żał|-ować 89 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 21 lettuce
współ-|twór|-ca 46 co-creator <twórca ~SFX:agent #together|create
konkluzja 2 conclusion
jedn|-o-|stron|-ny 0 one-sided, unilateral <strona ~CMP:compound #one||side
zdeterminowany 0 determined
kiełbas|-ka 1 small sausage <kiełbasa ~DIM:fn
dżuma 5 plague
nos|-ek 20 little nose; toe (of a shoe) <nos ~DIM:m
prze-|głos|-ować 11 to vote through; to outvote <głosować #through
krótk|-o-|metraż|-owy 0 short (of a film) <krótki ~CMP:compound #short||length
godzin|-ka 1 an hour (said lightly) <godzina ~DIM:fn
solidarny 6 loyal to each other, showing solidarity
spirala 83 spiral; coil (contraceptive)
hydraulicz|-ny 0 hydraulic; plumbing <hydraulik ~ADJ:ny
plam|-ka 1 spot, speck <plama ~DIM:fn
homofob 49 homophobe
nie-|mały 54 considerable, no small <mały ~ADJ:neg
hart 9 (hart ducha) fortitude, strength of mind
pod-|grzewać 10 to heat up <podgrzać =podgrzać ~ASP:ipf
kompilacja 2 compilation
skecz 81 sketch (comedy)
przy-|gotow|-awczy 19 preparatory <przygotować #||(adjective)
szarpać 217 to tug, to jerk; (się) to struggle; to splash out (on: na) (informal) =szarpnąć
sprint 9 sprint
barak 13 hut, barracks
kokos|-owy 0 coconut <kokos ~ADJ:owy
przy-|śpieszyć 15 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
blat 9 worktop, table top
świetn|-ość 8 splendour <świetny ~SFX:osc
wy-|miot|-ować 105 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
licencjat 9 bachelor’s degree
zwierz 264 beast, wild animal; game
wy-|ładować 11 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
nakłonić 108 to persuade, induce =nakłaniać
sam|-o-|ocen|-a 5 self-esteem <ocena ~CMP:compound #self||judge
nieuzasadniony 30 unjustified, groundless <uzasadnić
wchłonąć 164 to absorb, soak up =wchłaniać
stylistyka 24 style, stylistics <styl
sweter|-ek 20 (little) jumper, sweater <sweter ~DIM:m
zetknąć 76 to bring together; (się) to come into contact =stykać
wy-|schnąć 1094 to dry up, to get dry <schnąć =schnąć #out
za-|łoż|-yciel|-ka 1 founder (a woman) <założyciel ~SFX:fem
niezwiązany 0 unrelated (to: z) <związać
humanista 41 arts person; humanist
kłaniać 22 (się) to bow; to greet =ukłonić
koszmar|-ny 6 nightmarish, ghastly <koszmar ~ADJ:ny
maczeta 21 machete
z-|wieńcz|-yć 15 to crown, to top #done|wreath|(verb)
ignorant 35 ignoramus
zważać 22 to pay heed (to: na)
spierać 284 (się) to argue
żądz|-a 26 lust, craving <żądać
drób 666 poultry
oponent 35 opponent (in a debate)
banan|-owy 0 banana <banan ~ADJ:owy
Hindus 49 Indian (a man from India)
hindus 49 Hindu
rotacja 2 rotation
piżama 5 pyjamas
nieszczęsny 159 wretched, unfortunate
częst|-ość 8 frequency <częsty ~SFX:osc
hal|-owy 0 indoor <hala ~ADJ:owy
otucha 137 comfort, encouragement
romantyzm 4 Romanticism
o-|pal|-ić 50 (się) to get a tan <palić =opalać #all over
mnogi 242 multiple; plural (liczba mnoga)
za-|spokaj|-ać 10 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf #||keep …ing
kibol 87 football hooligan (contemptuous) <kibic
pod-|po-|wiedź 221 hint, prompt <podpowiedzieć ~NOM:zero
za-|wiad|-om|-ić 42 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
ekraniz|-acja 2 film version (of a book) <ekran ~INTL:cja
prze-|ścier|-adło 120 sheet (on a bed) ~SFX:tool #over|spread
za-|nie-|czyśc|-ić 99 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
sprząt|-aczka 1 cleaner (woman) <sprzątać #|woman
jeansy 80 jeans
symfonia 2 symphony
s-|pustosz|-yć 15 to lay waste, devastate <pustoszyć =pustoszyć #done
oficer|-ski 7 officer’s <oficer ~ADJ:ski
prze-|szuka|-nie 3 search <przeszukać ~NOM:vn
piszczeć 146 to squeak, to squeal =pisnąć
polemika 24 debate, polemic
po-|bocz|-e 103 roadside, hard shoulder <bok #along
bez-|piecz|-nik 18 fuse; safety catch <bezpieczny ~SFX:nik
monarcha 306 monarch
sandał 946 sandal
totalitarny 0 totalitarian
mędrz|-ec 789 wise man, sage <mądry #wise|one who
emigrac|-yjny 0 émigré, emigration <emigracja ~INTL:yjny
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 3 annulment <unieważnić ~NOM:vn
kokpit 9 cockpit
kalifornij|-ski 7 Californian <Kalifornia ~ADJ:ski
pielęgnować 12 to nurse, to tend
męcz|-eństwo 14 martyrdom <męczyć ~SFX:stwo #torment|-hood, -dom
kosmetycz|-ka 1 beautician; make-up bag <kosmetyk #cosmetic|(woman, thing)
sauna 5 sauna
termino|-logia 2 terminology <termin ~INTL:yka #term|-logy
roz-|mach 77 panache; (large) scale; swing <machać #(faded)|wave
jojo 52 yo-yo
przeciw-|ciało 438 antibody <ciało
marksizm 4 Marxism
konkurs|-owy 0 competition <konkurs ~ADJ:owy
kpić 748 to mock =zakpić
błyskotliwy 45 brilliant, witty <błysk
wydłużać 10 to lengthen, extend; (się) to get longer =wydłużyć
prze-|grod|-a 107 partition, divider #through|fence
wy-|śmiać 156 to make fun of, to ridicule <śmiać =wyśmiewać #out
nad-|ciśn|-ienie 3 high blood pressure <ciśnienie #over|press|(noun)
s-|konfiskować 11 to confiscate, to seize <konfiskować =konfiskować #done
naczyni|-owy 0 vascular <naczynie ~ADJ:owy #vessel|of …
lekk|-o-|atleta 98 athlete (in track and field) <lekki ~CMP:compound #light||athlete
marker 43 marker (pen)
bez-|praw|-ie 73 lawlessness <prawo #without|law|(noun)
gorycz 92 bitterness <gorzki
inspektorat 9 inspectorate <inspektor
piotrkowski 7 of Piotrków
hod|-owca 46 breeder, grower <hodować ~SFX:agent
rzeteln|-ość 8 reliability <rzetelny ~SFX:osc
akcyza 5 excise duty
owinąć 164 to wrap =owijać
kol|-cz|-asty 88 spiky; (drut kolczasty) barbed wire <kolec ~ADJ:aty
router 43 router
przezroczysty 113 transparent, see-through
smak|-owy 0 taste; flavoured <smak ~ADJ:owy
prze-|puścić 99 to let through; to miss (a chance) <puścić =przepuszczać #through
brutaln|-ość 8 brutality <brutalny ~SFX:osc
do-|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #(faded)|year
nafta 21 paraffin, kerosene
misa 5 large bowl, basin
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
ob-|jawić 42 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
po-|niedział|-k|-owy 0 Monday <poniedziałek ~ADJ:owy
noż|-yczk|-i 129 scissors <nożyce #knife|little
trik 13 trick
przy-|chyl|-ny 6 favourable, well-disposed <przychylić ~ADJ:alny
pod-|rywać 10 to chat up, to pick up (informal); to undermine; (się) to jump up <poderwać =poderwać ~ASP:ipf
przekon|-ujący 19 convincing <przekonywać ~PART:acy
ranczo 278 ranch
współ-|ży|-cie 40 living together, coexistence; sexual relations (formal) <współżyć ~NOM:vn
dwor|-ek 25 small manor house <dwór ~DIM:m
macierz 92 matrix; motherland (literary)
elektron 4 electron
wy-|mieszać 34 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 128 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
prolog 13 prologue
brnąć 612 to wade, to trudge; to get in deeper (into: w)
musztarda 32 mustard
balans 177 balance
współ-|autor 27 co-author <autor #together|author
drwa 667 firewood
reprodukcja 2 reproduction, print
weterynar|-ia 2 veterinary medicine <weterynarz #|(noun)
za-|sil|-acz 57 power supply unit, charger <zasilać ~SFX:tool
odroczyć 15 to postpone, adjourn (formal) =odraczać
pełn|-o-|let|-ni 58 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 15 to overcome <zwyciężyć =przezwyciężać #through
bibliotecz|-ny 0 library <biblioteka ~ADJ:ny
duch|-ow|-ość 8 spirituality <duchowy ~SFX:osc
sanatorium 61 sanatorium
euforia 2 euphoria
praw|-o-|moc|-ny 0 final, legally binding (of a judgment) <prawo ~CMP:compound #law||power
diagnost|-ycz|-ny 0 diagnostic <diagnostyka ~ADJ:ny
budyń 615 blancmange, custard-like pudding
przy-|kuć 104 to rivet, catch (attention); to chain (to: do) <kuć =przykuwać #to
przybór 74 (przybory) things, tools (for writing, for washing)
do-|prac|-ować 11 to refine, to perfect <pracować =dopracowywać #to the end
skrupuł 48 scruple
wy-|kształc|-ić 69 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
ksenofobia 2 xenophobia
legaln|-ość 8 legality <legalny ~SFX:osc
prze-|badać 34 to examine thoroughly, to test <badać #through
o-|klask|-i 390 applause <klaskać ~NOM:zero
mięśni|-owy 0 muscular, muscle <mięsień ~ADJ:owy
wilkołak 55 werewolf <wilk
po-|czyn|-ić 108 to make (progress, arrangements; formal) <czynić #done
trzustka 1 pancreas
tłuc 1019 to break, to smash (glass); to pound =stłuc
zaszczyc|-ić 290 to honour, to grace (with: INS) <zaszczyt =zaszczycać #|(verb)
dzieciątko 51 little baby; (Dzieciątko) the Infant Jesus <dziecko
zastraszać 10 to intimidate =zastraszyć
roz-|dar|-ty 67 torn <rozedrzeć ~PART:ny
buł|-eczka 1 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 8 antiquity <starożytny ~SFX:osc
trzcina 5 reed, cane
o-|znak|-ować 11 to mark, to signpost <znak ~VRB:ować #all over
notat|-nik 18 notebook <notatka ~SFX:nik #note
za-|czar|-ować 56 to put under a spell, to bewitch <czarować #(faded)
ton|-acja 2 key (in music); shade, tone (of colours) <ton ~INTL:cja
kelner|-ka 1 waitress <kelner ~SFX:fem
za-|pal|-ny 6 inflammatory; (punkt zapalny) flashpoint <zapalić ~ADJ:ny
obserwatorium 61 observatory
blasz|-ka 1 thin metal plate <blacha ~DIM:fn
po-|marzyć 71 to dream for a while <marzyć #a while
głod|-owy 0 hunger (as in hunger strike), starvation <głód ~ADJ:owy
mask|-ować 12 to mask, to hide; (się) to camouflage oneself <maska =zamaskować ~VRB:ować
subskrypcja 2 subscription
pogod|-ny 6 fine, sunny; cheerful <pogoda ~ADJ:ny
kanion 4 canyon
skup|-isko 65 cluster, concentration <skupić ~SFX:isko
wić 222 (się) to wind, writhe
komponować 12 to compose =skomponować
cyfryzacja 2 digitisation <cyfra
socjal|demokrat|-yczny 0 social democratic <socjaldemokrata ~INTL:yczny
ateizm 4 atheism
promil 905 per mille (of alcohol in the blood)
de-|nerw|-ujący 19 annoying <denerwować ~PART:acy
szeptać 1001 to whisper =szepnąć
zawinąć 164 to wrap up; to roll up (one’s sleeves) =zawijać
za-|żal|-enie 3 complaint <żalić #(faded)|complain|…-ing
Neapol 231 Naples
mania 2 mania
baran|-ek 110 lamb <baran ~DIM:m
roz-|siać 156 to scatter, to spread <siać =rozsiewać #in all directions
krater 29 crater
alert 9 alert, warning
czyt|-el|-ni|-ctwo 14 readership, reading <czytelnik ~SFX:stwo
mikroskop 4 microscope
wzbogacać 10 to enrich; (się) to get rich =wzbogacić
wektor 43 vector
karykatura 28 caricature
olsztyń|-ski 7 of Olsztyn <Olsztyn ~ADJ:ski
Brazyl|-ijczyk 17 Brazilian (a man) <Brazylia ~SFX:inhab
mistyczny 0 mystical
młodzień|-czy 19 youthful <młodzieniec #|(adjective)
przygnębi|-ający 19 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
celebrować 12 to celebrate (solemnly), to make a ceremony of
pestka 1 pip, stone (of a fruit)
na-|pal|-ony 30 randy (informal); mad keen (on: na) (informal) <napalić ~PART:ny
szorstki 7 rough, coarse
bandaż 591 bandage
kompromitować 125 to discredit; (się) to disgrace oneself =skompromitować
s-|pad|-k|-owy 0 inheritance; downward (of a trend) <spadek ~ADJ:owy
wenezuel|-ski 7 Venezuelan <Wenezuela ~ADJ:ski
sceno|-grafia 2 set design <scena ~INTL:yka
fach|-owy 0 professional, expert <fach ~ADJ:owy
atrament 9 ink
u-|moc|-n|-ić 37 to strengthen; (się) to grow stronger <mocny =umacniać ~VRB:ić #make
nie-|od-|wrac|-alny 0 irreversible <odwracać ~ADJ:alny #not|back|turn
praw|-nicz|-ka 1 lawyer (a woman) <prawnik ~SFX:fem #law|the … one|female
bliźnię 138 twin
Kanad|-yjczyk 17 Canadian (a man) <Kanada ~SFX:inhab #Canada|one from
piask|-owy 0 sand, sandy <piasek ~ADJ:owy
retoryczny 0 rhetorical
tynk 13 plaster (on a wall)
dbał|-ość 8 care, concern (for: o) <dbać ~SFX:osc
scen|-iczny 0 stage <scena ~INTL:yczny
bujać 10 to rock, to swing; to tell stories, to fib =pobujać
kapsuł|-ka 1 capsule (of a medicine, of coffee) <kapsuła ~DIM:fn
nie-|by|-wa|-ły 54 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 10 to dissolve, melt (something); to let down (one’s hair); (się) to dissolve, melt =rozpuścić
nie-|z-|god|-a 107 discord, disagreement <zgoda ~ADJ:neg
prze-|szukać 34 to search (a place) <szukać =przeszukiwać #through
nie-|kompetencja 2 incompetence <kompetencja ~ADJ:neg
szept 9 whisper
prze-|chwycić 69 to intercept, to seize <chwycić =przechwytywać #over
koloniz|-acja 2 colonisation <kolonia ~INTL:cja
cyrylica 26 the Cyrillic alphabet
u-|trwa|-l|-ić 50 to make permanent, to consolidate; to record <trwały =utrwalać ~VRB:ić #make
od-|wiecz|-ny 6 age-old, eternal <wiek ~ADJ:ny #since|age
potwor|-ny 6 monstrous, horrible <potwór ~ADJ:ny
spuszczać 39 to lower; to let out; to flush =spuścić
na-|chyl|-ić 50 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
lin|-ka 1 thin rope, cable <lina ~DIM:fn
murawa 5 lawn, turf, pitch
kar|-alny 0 punishable <karać ~ADJ:alny
bezczeln|-ość 8 cheek, impudence <bezczelny ~SFX:osc
przy-|dat|-n|-ość 8 usefulness; (data przydatności) use-by date <przydatny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
koc|-yk 18 little blanket <koc ~DIM:m
fasol|-ka 1 beans (small), green beans <fasola ~DIM:fn
pozycjon|-ować 185 to position; to push up the search results (of a website) <pozycja ~VRB:ować
z-|aktual|-izować 11 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 662 to reach <sięgnąć =dosięgać #as far as
przy-|jezd|-ny 0 visiting, from out of town ~ADJ:ny #arriving|ride
zeszł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
szpiegowski 7 spy <szpieg
na-|paw|-ać 22 to fill (with pride, with fear: INS); (się) to delight (in: INS) #full|give to drink|(verb)
rym 4 rhyme
sierp 72 sickle
u-|zdraw|-iać 16 to heal, to cure <uzdrowić =uzdrowić ~ASP:ipf #||keep …ing
wy-|dech 77 breath out; exhaust <wydychać ~NOM:zero
noc|-ka 1 night; night shift (informal) <noc ~DIM:fn
wy-|nalaz|-ca 46 inventor <wynaleźć ~SFX:agent
mozaika 24 mosaic
hejt|-ować 12 to post hateful comments (about) (informal) <hejt ~VRB:ować
za-|rob|-k|-owy 0 paid, for money (of work) <zarobek ~ADJ:owy
plaż|-owy 0 beach <plaża ~ADJ:owy
depres|-yjny 0 depressive <depresja ~INTL:yjny
szaman 49 shaman
nie-|kontrolow|-any 0 uncontrolled <kontrolować ~PART:ny
purpurowy 0 crimson, purple
za-|korzeni|-ony 30 rooted, deep-rooted (in: w) <zakorzenić ~PART:ny
płetwa 5 fin, flipper
kost|-ny 0 bone <kość ~ADJ:ny
siodło 120 saddle
kaplicz|-ka 1 wayside shrine, little chapel <kaplica ~DIM:fn
o-|śmiesz|-ać 10 to ridicule; (się) to make a fool of oneself <ośmieszyć =ośmieszyć ~ASP:ipf #||keep …ing
terapeut|-yczny 0 therapeutic <terapeuta ~INTL:yczny
wandalizm 4 vandalism
Austr|-iak 17 Austrian (a man) <Austria ~SFX:inhab
ps|-iak 55 doggy <pies #|thing
ze-|pchnąć 95 to push off, push down <pchnąć =spychać #off
szpinak 13 spinach
chat|-ka 1 little hut <chata ~DIM:fn
białosto|-cki 7 of Białystok <Białystok ~ADJ:ski
prze-|budować 11 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 54 immature, unripe <dojrzały ~ADJ:neg
eutanazja 2 euthanasia
w-|patr|-ywać 315 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 15 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)|borrow
od-|czuć 104 to feel, to sense <czuć =odczuwać #back
dojrzewać 16 to ripen, to mature <dojrzeć =dojrzeć
prze-|dawk|-ować 89 to overdose <dawkować #too much|dose
zwijać 10 to roll up; (się) to curl up; to pack up and go (informal) =zwinąć
medal|-ista 41 medallist <medal ~INTL:ista
za-|leg|-ać 16 to be in arrears (with: z); to lie thick <leżeć #behind|lie|(verb)
drożdże 461 yeast
deportować 90 to deport
na-|sil|-enie 3 intensity, intensification <siła #(faded)|strength|(noun)
bliźniacz|-ka 1 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 3 disability, impairment
furtka 1 gate, garden gate
nieustający 19 incessant, unceasing <ustać
Norweg 386 Norwegian (a man) <Norwegia
po-|walcz|-yć 71 to put up a fight, to fight (for a while) <walczyć #a while
kujawski 7 of Kujawy (a region north-west of Warsaw)
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
u-|pór 74 stubbornness, obstinacy <uprzeć ~NOM:zero #(faded)|push
popularyzacja 2 popularisation <popularny
salon|-ik 13 small salon, lounge <salon ~DIM:m
pensjonat 9 guest house
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
u-|pokarz|-ać 10 to humiliate <upokorzyć =upokorzyć ~ASP:ipf #||keep …ing
rubryka 24 column, section (of a form, a paper)
kapeć 721 slipper
gwint 9 thread (of a screw)
agenda 32 agency (of an organisation); agenda
faul 66 foul (in sport)
szlachcic 106 nobleman <szlachta
wy-|remont|-ować 11 to renovate, redecorate <remontować =remontować #done
karnet 9 pass, season ticket
po-|rozumiewać 22 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
model|-ować 12 to model, to shape <model ~VRB:ować
po-|pierdol|-ony 30 crazy, sick (vulgar) <popierdolić ~PART:ny
re-|elek|-cja 2 re-election ~INTL:cja #again|elect
fiskalny 0 fiscal, tax
wegański 7 vegan
barman 49 barman, bartender <bar
nieb|-iański 7 heavenly <niebo ~ADJ:ski
przełącz|-nik 18 switch <przełączać ~SFX:nik
mech 788 moss
wkład|-ka 1 insole, insert <wkładać ~NOM:ek
pół|rocz|-e 103 half-year, six months <rok ~CMP:compound #half|year
sympozjum 61 symposium
plebania 2 presbytery, parish priest’s house
prost|-o-|kąt 169 rectangle <kąt ~CMP:compound #straight||angle
genitalia 229 genitals
truskawk|-owy 0 strawberry <truskawka ~ADJ:owy
rozgrzew|-ka 1 warm-up <rozgrzewać ~NOM:ek
para|sol|-ka 1 umbrella <parasol ~DIM:fn
do-|wod|-owy 0 of evidence; (materiał dowodowy) evidence <dowód ~ADJ:owy
diecezj|-alny 0 diocesan <diecezja ~INTL:alny
o-|siąg 13 (osiągi) performance (of a car, an engine) <osiągnąć ~NOM:zero
s-|twór 988 creature, monster #(faded)|create
kieł 731 fang, tusk; canine tooth
jabłoń 123 apple tree
po-|pchnąć 95 to push, give a push <pchnąć =popychać #a little
naiwn|-ość 8 naivety <naiwny ~SFX:osc
choreografia 2 choreography
śpieszyć 302 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
wy-|toczyć 15 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <toczyć =wytaczać #out
na-|syc|-ić 69 to satisfy (one’s hunger); to saturate; (się) to have had one’s fill <syty =nasycać ~VRB:ić #full
koszykarz 33 basketball player <koszykówka
jedwab 717 silk
wy-|reżyser|-ować 11 to direct (a film, a play); to stage-manage <reżyserować =reżyserować #done
pogrążać 22 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążyć
za-|pragnąć 91 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 11 (się) to specialise (in: w) <specjalizować =specjalizować #done|special|(verb)
s-|kład|-anka 1 compilation (of songs) <składać #together|put|thing
o-|błęd 31 madness <błąd #(faded)|err
bredzić 431 to rave, to talk nonsense
rysa 5 scratch, crack
pod-|kow|-a 112 horseshoe <kuć #under|forge
anegdota 21 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
kolekcjon|-er|-ski 7 collector’s <kolekcjoner ~ADJ:ski
ob-|jaśn|-ienie 3 explanation <objaśnić ~NOM:vn #make|clear
uczniowski 7 pupils’, school (as in school council) <uczeń
perkus|-ista 41 drummer <perkusja ~INTL:ista
zwisać 16 to hang down, dangle
ministrant 35 altar boy
kopciuszek 82 (Kopciuszek) Cinderella
prze-|transport|-ować 11 to transport <transportować =transportować #across
anomalia 2 anomaly
upierać 22 (się) to insist (on: przy) =uprzeć
monografia 2 monograph
instytucjon|-alny 0 institutional <instytucja ~INTL:alny
pust|-yn|-ny 0 desert <pustynia ~ADJ:ny
pierw|-o-|rod|-ny 0 firstborn; (grzech pierworodny) original sin ~CMP:compound #first||birth
manuskrypt 9 manuscript
zamęt 9 confusion, turmoil
kosmetycz|-ny 0 cosmetic, beauty <kosmetyk ~ADJ:ny
opalać 10 (się) to sunbathe =opalić
wieśn|-iak 17 yokel, boor (contemptuous); peasant, villager (old-fashioned) <wieś ~SFX:inhab #village
zbyt|-ni 58 excessive <zbyt #|(adjective)
bez-|sen|-n|-ość 8 insomnia <bezsenny ~SFX:osc
brzusz|-ny 0 abdominal <brzuch ~ADJ:ny
jaszczurka 1 lizard
lity 67 solid (of rock, of gold)
o-|tocz|-ka 1 aura; rim, coating <otoczyć ~NOM:ek
pneumatyczny 0 pneumatic
za-|staw|-a 5 tableware, dinner service <zastawić ~NOM:zero #full|make stand|(noun)
przypadłość 8 ailment
zadziwiać 124 to astonish, amaze =zadziwić
ląd|-owisko 65 landing site, helipad <lądować ~SFX:isko
mał|-o-|let|-ni 58 underage <lato ~CMP:compound #few||year|(adjective)
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
detektor 43 detector
obrzęk 13 swelling
panień|-ski 7 maiden (of a name); (wieczór panieński) hen night <panna ~ADJ:ski #maiden|of …
za-|sadz|-ka 1 ambush #behind|set|thing
wy-|rost|-ek 20 appendix; teenage boy <wyrosnąć ~NOM:ek #out|grow|thing
burz|-yć 94 to demolish; to stir up <burza =zburzyć #|(verb)
pielucha 137 nappy
pucz 68 coup, putsch
o-|truć 104 to poison <truć =truć ~ASP:pf
przekora 207 contrariness, defiance
miliard|-er 27 billionaire <miliard #|one who
gips 4 plaster (cast)
youtuber 27 YouTuber
dys-|komfort 9 discomfort <komfort #not|comfort
z-|wlekać 284 to put off, to delay (with: z) <wlec #(faded)
miłosier|-ny 6 merciful <miłosierdzie ~ADJ:ny
sparing 13 practice match
po-|chwal|-ać 97 to approve of <chwalić #(faded)|praise|(verb)
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
podeszły 54 advanced (podeszły wiek: old age)
tornado 243 tornado
zaprzeć 166 to brace; (się) to deny; to dig one’s heels in =zapierać
wy-|równa|-nie 3 levelling; equaliser <wyrównać ~NOM:vn
antyk 13 antique; antiquity
poprzeczny 0 transverse, cross-
u-|staw|-ka 1 arranged fight (between hooligans); set-up (informal) <ustawić ~NOM:ek
neon 4 neon sign; neon
katastrof|-alny 0 disastrous <katastrofa ~INTL:alny
aliant 35 ally; (alianci) the Allies
separatysta 41 separatist
do-|sta|-tek 25 abundance, comfort <dostać ~NOM:ek #enough|stand
nie-|szkod|-liwy 0 harmless <szkodliwy ~ADJ:neg
wiedeń|-ski 7 Viennese <Wiedeń ~ADJ:ski
chromosom 4 chromosome
wy-|czerp|-ujący 19 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 14 espionage <szpieg ~SFX:stwo
quiz 4 quiz
pokoj|-ówka 1 chambermaid <pokój
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
morder|-czy 19 murderous; gruelling <morderca #|(adjective)
eskalacja 2 escalation
prze-|srać 133 to blow, to waste (vulgar); (mieć przesrane) to be in deep trouble (vulgar) <srać #through
debiut|-ować 125 to make one’s debut <debiut =zadebiutować ~VRB:ować
siódem|-ka 1 seven, number seven <siedem #|thing
panik|-ować 132 to panic <panika =spanikować ~VRB:ować
od-|wzor|-ować 11 to reproduce, to copy; to map <wzór =odwzorowywać ~VRB:ować #(faded)
akceptow|-alny 0 acceptable <akceptować ~ADJ:alny
diagram 4 diagram
za-|pał|-ka 1 match (to light a fire) <zapalić ~NOM:ek #starting|burn
na-|znacz|-yć 15 to mark <znaczyć =naznaczać #onto
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
synchroniz|-acja 2 synchronisation <synchronizować ~INTL:cja
pizz|-eria 2 pizzeria <pizza ~SFX:place #pizza|place for
dedyk|-acja 2 dedication (in a book, for a song) <dedykować ~INTL:cja
biał|-aczka 1 leukaemia <biały #white
prze-|marsz 68 march, marching past <marsz #through|march
ojczym 49 stepfather <ojciec
z-|bocz|-enie 3 perversion #off|side|(noun)
za-|tłocz|-ony 30 crowded <zatłoczyć ~PART:ny #full|crowd
nawiedzić 53 to strike (of a disaster); to haunt =nawiedzać
prze-|kaź|-nik 18 relay, transmitter <przekazać ~SFX:nik
galaret|-ka 1 jelly <galareta ~DIM:fn
diabel|-ski 7 devilish, devil’s <diabeł ~ADJ:ski
barszcz 81 beetroot soup, borscht
jezuita 98 Jesuit
doić 657 to milk =wydoić
hurt 9 wholesale (trade in large amounts)
predyspozycja 2 aptitude, predisposition
pływ|-ak 17 swimmer <pływać ~SFX:agent
małp|-ka 1 little monkey; miniature (of vodka) (informal) <małpa ~DIM:fn
do-|rad|-czy 19 advisory <doradca #||(adjective)
republik|-ański 7 republican <republika ~ADJ:ski
jard 427 yard (91 cm)
safari 52 safari
kołnierz 57 collar
do-|pis|-ek 25 note (added), postscript <dopisać ~NOM:ek
maturz|-ysta 41 school-leaver (sitting the final exams) <matura ~INTL:ista
trąba 5 trumpet; trunk (of an elephant)
regul|-ator 43 regulator, control <regulować #|thing that
analny 0 anal
po-|grom|-ca 46 conqueror; tamer (of lions); (Pogromcy duchów) Ghostbusters <pogromić ~SFX:agent #(faded)|thunder|one who
prze-|pysz|-ny 6 delicious <pyszny #very
płod|-n|-ość 8 fertility <płodny ~SFX:osc
doza 5 dose
brunetka 1 brunette
człon 4 part, segment
wieprz 201 hog
Rumun 49 Romanian (a man) <Rumunia
wy-|siedl|-ić 173 to evict, to displace =wysiedlać #out|settle|(verb)
profanacja 2 desecration
chaot|-yczny 6 chaotic <chaos ~INTL:yczny
osłaniać 10 to shield <osłonić =osłonić
roz-|różn|-ić 37 to distinguish, tell apart <różnić =rozróżniać #apart
paleta 21 palette; pallet
wy-|walać 22 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
za-|kłócić 69 to disturb, to disrupt <kłócić =zakłócać #done
Kamil|-a 720 a woman’s name <Kamil
trzy|let|-ni 58 three-year-old, three-year <lato ~CMP:number #three|year
prezydium 61 presidium
sceptyczny 0 sceptical
liter|-ówka 1 typo <litera
roze-|rwać 143 to tear apart; (się) to have some fun <rwać =rozrywać #apart
przynęta 21 bait
sarna 948 roe deer
narrat|-or 27 narrator <narracja #|one who
u-|stabil|-izować 11 to stabilise; (się) to settle, to become stable <stabilizować =stabilizować ~ASP:pf
s-|pust 79 trigger <spuścić ~NOM:zero
opar 29 (opary) fumes, vapour
po-|układać 34 to put in order, to arrange (one after another) <układać #one by one
wchłaniać 10 to absorb, soak up =wchłonąć
czuj|-n|-ość 8 vigilance <czujny ~SFX:osc
maj|-ówka 1 long weekend in May; picnic <maj
potknąć 76 (się) to stumble, to trip (over: o) =potykać
pier|-nik 18 gingerbread <pieprz #pepper|thing
wzor|-owy 0 exemplary, model <wzór ~ADJ:owy
pociecha 137 comfort, joy; kid (informal)
zgrabny 6 shapely; deft
wstecz|-ny 0 reverse, backward <wstecz ~ADJ:ny
orygin|-aln|-ość 8 originality <oryginalny ~SFX:osc
flag|-owy 0 flagship <flaga ~ADJ:owy
szopa 5 shed
napotykać 239 to come across, encounter =napotkać
hanieb|-ny 6 shameful, disgraceful <hańba ~ADJ:ny
ileż 713 how much, how many (with feeling)
stymulować 12 to stimulate
u-|szczęśliw|-ić 42 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
kapitalistyczny 0 capitalist <kapitalizm
od-|wieźć 317 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
między-|ludz|-ki 7 interpersonal <ludzki ~ADJ:ski #between|people
dżinsy 678 jeans
z-|bior|-czy 19 collective, combined <zbiór #||(adjective)
nie-|konwencjon|-alny 0 unconventional <konwencjonalny ~ADJ:neg
roz-|bro|-ić 142 to disarm; to defuse <broń =rozbrajać #un-||(verb)
roz-|ruch 77 start-up (of a machine); (rozruchy) riots <ruch #starting|movement
wy-|palać 39 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 415 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 103 foot (of a mountain) <noga #under|foot
wełna 5 wool
rekrutac|-yjny 0 recruitment, selection <rekrutacja ~INTL:yjny
map|-ka 1 small map <mapa ~DIM:fn
czar|-ować 47 to cast spells, to charm <czar =oczarować ~VRB:ować
walc 264 waltz
puma 5 puma
za-|sad|-n|-ość 8 soundness, legitimacy (of a claim) <zasadny ~SFX:osc
roz-|ładować 11 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
dzierż|-awa 5 lease, tenancy <dzierżyć #|(noun)
park|-owy 0 park <park ~ADJ:owy
mediacja 2 mediation
adwoka|-cki 7 lawyer’s, legal (as in legal practice) <adwokat ~ADJ:ski
za-|grod|-a 107 farmstead; pen (for animals) #(faded)|fence
po-|walać 16 to knock down; to stun, to bowl over (informal) <powalić =powalić ~ASP:ipf #down|topple
eksterminacja 2 extermination
muł 801 mule; silt
miniatura 28 miniature
regent 35 regent
dziewczęcy 19 girlish, girl’s <dziewczyna
konsekwentny 6 consistent
eskorta 21 escort
zaczepić 42 to hook, catch (on); to accost =zaczepiać
wor|-ecz|-ek 20 small bag; (woreczek żółciowy) gall bladder <worek ~DIM:m
nie-|ludz|-ki 7 inhuman <ludzki ~ADJ:neg
miażdżyć 94 to crush =zmiażdżyć
inwalidz|-ki 7 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
nawigac|-yjny 0 navigation <nawigacja ~INTL:yjny
tłuszcz|-owy 0 fat, fatty <tłuszcz ~ADJ:owy
podob|-izna 117 likeness, portrait <podobny #|(noun)
kamer|-ka 1 webcam, small camera <kamera ~DIM:fn
roz-|jebać 187 to smash up, to wreck (vulgar) <jebać #apart
wy-|czek|-iwać 127 to wait eagerly (for: GEN) <czekać ~ASP:ipf #to the end
re-|prywat|-yzacja 2 return of property (seized by the communist state) <prywatny #back|private
ryk 13 roar
po-|wiew 4 breath of wind <powiewać ~NOM:zero
dywizjon 4 squadron, battalion
decyz|-yjny 0 decision-making <decyzja ~INTL:yjny
serc|-owy 0 heart, cardiac <serce ~ADJ:owy
rzecz|-nicz|-ka 1 spokeswoman <rzecznik ~SFX:fem #speech||female
do-|myśl|-ny 6 default <domyślić ~ADJ:ny
abonent 35 subscriber <abonament
mę|-stwo 14 bravery, valour <mąż ~SFX:stwo #man
wskrzesić 114 to bring back to life =wskrzeszać
wirus|-owy 0 viral <wirus ~ADJ:owy
na-|pełn|-ić 37 to fill <pełny =napełniać ~VRB:ić #full
duchow|-ieństwo 14 the clergy <duchowny ~SFX:stwo
milimetr 43 millimetre <metr
rzepa 5 turnip
gaz|-o-|ciąg 13 gas pipeline <gaz ~CMP:compound #gas||pull
o-|skarż|-yciel 87 prosecutor, accuser <oskarżyć ~SFX:agent
cygaro 265 cigar
bibliotek|-arz 33 librarian <biblioteka ~SFX:arz
cewka 1 coil; (cewka moczowa) urethra
animator 27 organiser, entertainer; animator
korelacja 2 correlation
błękit 9 sky blue
weganin 150 vegan
kokos 72 coconut
priorytet|-owy 0 priority <priorytet ~ADJ:owy
monolog 13 monologue
narciarstwo 14 skiing
menel 87 wino, down-and-out (contemptuous)
ze-|mdl|-eć 128 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
kombatant 35 war veteran
z-|buntow|-any 0 rebellious, rebel <zbuntować ~PART:ny
s-|chow|-ek 20 cubbyhole; clipboard (in computing) <schować ~NOM:ek
wentylacja 2 ventilation
gong 13 gong
prze-|rosnąć 326 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerastać #over
ser|-ek 20 soft cheese <ser ~DIM:m
nie-|co|dzien|-ny 0 unusual, out of the ordinary <codzienny ~ADJ:neg
now|-in|-ka 1 piece of news; novelty <nowina ~DIM:fn
należy|-ty 67 proper, due <należeć ~PART:ny
figurować 158 to be listed, to appear (on a list: na)
asteroida 32 asteroid
destrukcja 2 destruction
piksel 149 pixel
w-|targnąć 76 to burst in, to invade (do) <targać #in
z-|mien|-n|-ość 8 variability <zmienny ~SFX:osc
wy-|kreować 11 to create, shape <kreować =kreować ~ASP:pf
humorystyczny 0 humorous <humor
leming 55 lemming
wice-|dyrektor 27 deputy director <dyrektor #deputy|director
sułtan 49 sultan
przymierzać 39 to try on; (się) to be about to =przymierzyć
wymykać 16 (się) to slip out =wymknąć
kuź|-nia 36 forge, smithy <kuć ~SFX:place
nie-|pokon|-any 0 undefeated, invincible <pokonać ~PART:ny
niedokończony 30 unfinished <dokończyć
cielesny 159 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
diament|-owy 0 diamond <diament ~ADJ:owy
wierzba 5 willow
taryfa 5 tariff; (informal) taxi
psalm 4 psalm
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
rad|-ować 105 to gladden; (się) to rejoice <rad =uradować ~VRB:ić #glad|make
z-|interpretować 11 to interpret <interpretować =interpretować ~ASP:pf
marmur 29 marble
lupa 5 magnifying glass
o-|grzewać 10 to heat, to warm; (się) to warm up, to get warm <ogrzać =ogrzać ~ASP:ipf
przełknąć 76 to swallow =przełykać
gryz|-oń 372 rodent <gryźć #bite
porcelana 5 porcelain, china
z-|jawiać 75 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
omen 4 omen
poligon 4 military training ground
sądowniczy 19 judicial <sąd
pikantny 6 spicy, hot
magazyn|-ek 300 magazine (of a gun) <magazyn ~DIM:m
brzytwa 263 (cut-throat) razor
reżyser|-ka 1 director (a woman); control room <reżyser ~SFX:fem
gwizd|-ek 20 whistle <gwizdać ~NOM:ek
jaguar 136 jaguar
sam|-o-|rząd|-owiec 102 local politician <samorząd ~SFX:agent
rój 111 swarm
transfer|-owy 0 transfer <transfer ~ADJ:owy
straż|-a|-cki 7 fire brigade, fireman’s <strażak ~ADJ:ski
kieszonkowe 446 pocket money <kieszonka
port|-owy 0 port, harbour <port ~ADJ:owy
radom|-ski 7 of Radom <Radom ~ADJ:ski
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 29 bazaar, market
covid 635 Covid
tofu 52 tofu
kuchen|-ka 1 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|płakać 525 to burst into tears <płakać #starting
z-|nie-|wol|-ić 50 to enslave, to subdue =zniewalać #make|not|free|(verb)
ketchup 4 ketchup
auto-|biografi|-a 2 autobiography <biografia #self|biography
symetria 2 symmetry
laureat|-ka 1 prizewinner (a woman) <laureat ~SFX:fem
krwinka 1 blood cell <krew
Czarn|-o-|góra 642 Montenegro <góra ~CMP:compound #black||mountain
u-|twierdzać 22 to confirm, to strengthen (in a belief: w) <utwierdzić =utwierdzić ~ASP:ipf #(faded)|make firm
sakralny 0 sacred, religious
za-|program|-ować 11 to program <programować =programować ~ASP:pf
detal|-iczny 0 retail <detal ~INTL:yczny #retail|-ic
wy-|cierać 22 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 21 mint
po-|wierzch|-ni|-owy 0 surface <powierzchnia ~ADJ:owy
siedem|-dziesiąt|-y 67 seventieth <siedemdziesiąt
pulpit 9 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
blog|-er|-ka 1 blogger (a woman) <bloger ~SFX:fem
doniczka 1 flowerpot
klepać 217 to pat, to slap; to rattle off (informal) =klepnąć
pięćset 364 five hundred
roz-|lew 4 (rozlew krwi) bloodshed; bottling <rozlać ~NOM:zero
doświadcz|-alny 0 experimental <doświadczyć ~ADJ:ny #experience
grat 371 piece of junk; old banger (informal)
dziel|-nic|-owy 0 district; (as a noun) neighbourhood policeman <dzielnica ~ADJ:owy
pług 18 plough
zatkać 34 to block, plug =zatykać
stron|-nictwo 14 political party, faction <strona ~SFX:stwo
u-|pokorz|-yć 15 to humiliate <pokora =upokarzać #make||(verb)
grosz|-ek 25 peas; polka dot <groch ~DIM:m
rujn|-ować 47 to ruin <ruina =zrujnować ~VRB:ować
koić 741 to soothe =ukoić
piastować 12 to hold (an office)
na-|karmić 42 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 212 peach
do-|dzwonić 269 (się) to get through (on the phone) <dzwonić #as far as
wybryk 13 prank, excess; (wybryk natury) freak of nature
flak 18 gut; (plural) tripe
czarodziej|-ka 1 sorceress <czarodziej #|thing
forteca 26 fortress
za-|mask|-ować 11 to mask, to hide; (się) to put on a mask <maskować =maskować #done
determinować 237 to determine =zdeterminować
używ|-ka 1 stimulant (coffee, alcohol, tobacco) <używać ~NOM:ek
skansen 4 open-air museum
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
krótk|-o-|trwa|-ły 54 short-lived <krótki ~CMP:compound #short||last
wena 5 inspiration
karnacja 2 complexion
maniera 28 mannerism; (maniery) manners
kopyto 145 hoof
psycha 137 mind, nerves (informal) <psychika
o-|czyszcz|-alnia 36 sewage works <oczyszczać ~SFX:place
pierdolnąć 95 to hit, to whack (vulgar); to go bang (vulgar) <pierdolić
nawiedzać 10 to strike (of a disaster); to haunt =nawiedzić
huśt|-awka 1 swing <huśtać ~SFX:tool #swing|thing for
dym|-ny 0 smoke <dym ~ADJ:ny
tren|-er|-ski 7 coaching <trener ~ADJ:ski
nie-|komplet|-ny 0 incomplete <kompletny ~ADJ:neg
s-|pragni|-ony 30 thirsty <pragnąć ~PART:ny #done|desire
wir|-ować 47 to spin, to whirl <wir ~VRB:ować
u-|rozmaic|-ić 69 to vary, to liven up <rozmaity =urozmaicać ~VRB:ić #make
płatniczy 19 payment <płatność
kolektyw 4 collective, team
hrab|-ina 5 countess <hrabia #|(noun)
wy-|hodować 11 to breed, to grow <hodować =hodować ~ASP:pf
co-|tygodni|-owy 0 weekly <tydzień ~ADJ:owy #every|week
paluch 198 big toe; big finger (informal) <palec
lew|-ic|-owiec 102 left-winger <lewica ~SFX:agent
Ryga 376 Riga
arogan|-cki 7 arrogant <arogant ~ADJ:ski #arrogant
sterylizacja 2 sterilisation
wy-|chwal|-ać 10 to praise, to extol <chwalić ~ASP:ipf #(faded)||keep …ing
tułów 1032 trunk, torso
kolaboracja 2 collaboration (with an occupier)
bez-|litos|-ny 159 merciless, ruthless <litość ~ADJ:ny #without|pity
grawitac|-yjny 0 gravitational <grawitacja ~INTL:yjny
na-|brzeż|-e 103 quay, waterfront <brzeg ~NPFX:place #on|shore|(noun)
wy-|lat|-ywać 241 to fly out, take off <latać =wylecieć ~ASP:ipf #out
w-|płacać 10 to pay in <płacić =wpłacić
pułap 4 ceiling, upper limit
transkrypcja 2 transcription
odżywczy 19 nutritional
arbiter 333 referee; arbiter
prze-|rzut 9 metastasis; transfer, airlift <rzut #over|throw
za-|pach|-owy 0 scented <zapach ~ADJ:owy
płotka 1 roach (a fish); small fry
mocz|-owy 0 urinary <mocz ~ADJ:owy
nie-|duży 807 small, not big <duży ~ADJ:neg
szar|-ość 8 greyness <szary ~SFX:osc
car|-ski 7 tsarist <car ~ADJ:ski
jęczeć 146 to moan, groan =jęknąć
zbawić 42 to save, to redeem =zbawiać
za-|wieszać 10 to hang up; to suspend; (się) to freeze, to hang (of a computer) <zawiesić =zawiesić ~ASP:ipf
stad|-nina 5 stud farm <stado #|(noun)
imprez|-ka 1 little party (informal) <impreza ~DIM:fn
znacz|-nik 18 marker, tag <znaczyć ~SFX:nik
s-|plot 9 weave; tangle, combination (of circumstances) #together|weave
radioaktywny 0 radioactive
wy-|prać 1091 to wash (clothes) <prać =prać ~ASP:pf
walecz|-ny 6 valiant, brave <walka ~ADJ:ny #fight
identyfikac|-yjny 0 identification <identyfikacja ~INTL:yjny
u-|rzeczyw|-istn|-ić 37 to make real, to put into effect <rzeczywisty =urzeczywistniać ~VRB:ić #make
smukły 155 slender, slim
kartografia 2 cartography
trzoda 107 herd; (trzoda chlewna) pigs
petarda 32 firecracker
magazyn|-ować 12 to store <magazyn =zmagazynować ~VRB:ować
ogólnoświatowy 0 worldwide, global <światowy
nad-|ciągać 85 to approach, to draw near <nadciągnąć =nadciągnąć ~ASP:ipf
mop 167 mop
polonez 70 polonaise (a dance); (Polonez) a Polish make of car
arch-|anioł 590 archangel <anioł #chief|angel
nad-|rzęd|-ny 0 overriding, superior ~ADJ:ny #over|rank
hollywoodzki 7 Hollywood
sygnatura 28 reference number; signature (on a work of art)
sil|-nik|-owy 0 engine, motor <silnik ~ADJ:owy
ciekły 54 liquid
mieszk|-an|-ka 1 resident (a woman) <mieszkaniec ~SFX:fem
runąć 165 to collapse, come crashing down
kartel 66 cartel
bez-|sil|-n|-ość 8 helplessness, powerlessness <bezsilny ~SFX:osc
oczywist|-ość 8 something obvious <oczywisty ~SFX:osc
dęty 67 wind (of an instrument), brass (of a band); inflated
wy-|chowa|-wcz|-yni 234 class teacher (a woman) <wychowawca ~SFX:fem
przy-|garnąć 95 to take in, to give a home to; to hug <garnąć =przygarniać #to|gather
meldować 105 to report; to register (an address) =zameldować
furgonetka 1 van
kalifat 9 caliphate
miniatur|-owy 0 miniature <miniatura ~ADJ:owy
entuzjasta 41 enthusiast <entuzjazm
giełd|-owy 0 stock-exchange <giełda ~ADJ:owy
platyna 5 platinum
rzeź|-nik 17 butcher <rzeź ~SFX:nik
mogiła 119 grave (bookish)
łyżwa 263 ice skate
koron|-ka 1 lace; crown (on a tooth) <korona ~DIM:fn
ze-|trzeć 1130 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <trzeć =ścierać #off
konsumpc|-yjny 0 consumer (as in consumer society) <konsumpcja ~INTL:yjny
przeświadczenie 3 conviction, belief
zodiak 13 zodiac
do-|tk|-liwy 45 severe, painful <dotknąć ~ADJ:liwy
mag|-ik 17 magician <magia #|one who
ekshumacja 2 exhumation
rachunk|-ow|-ość 8 accounting <rachunek ~SFX:osc #account
z-|wątpić 176 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
baton|-ik 168 chocolate bar <baton ~DIM:m
mutant 35 mutant <mutacja
z-|gas|-ić 114 to put out, to switch off (a light) <gasić =gasić #done
trapić 1022 to trouble, to worry; (się) to worry (about: INS)
kazn|-o-|dziej|-a 730 preacher <kazanie ~CMP:compound #preach||do
współ-|czes|-n|-ość 8 the present day <współczesny ~SFX:osc
mied|-nica 26 washbowl; pelvis <miedź #|thing
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
re-|wital|-izacja 2 regeneration (of a district) #again|life
kilometr|-owy 0 kilometre-long <kilometr ~ADJ:owy
drapać 460 to scratch =podrapać
molekularny 0 molecular
zupełn|-ość 8 completeness (bookish); (w zupełności) entirely <zupełny ~SFX:osc
wywiesić 114 to hang out, put up (a notice) =wywieszać
do-|ros|-ł|-ość 8 adulthood <dorosły ~SFX:osc
odrażający 19 repulsive, disgusting
nie-|z-|łom|-ny 0 steadfast, unbreakable <łamać ~ADJ:alny #not|(faded)|break
szkol|-eni|-owiec 102 coach, trainer <szkolenie ~SFX:agent
doktor|-ski 7 doctoral <doktor ~ADJ:ski
przystojn|-iak 17 good-looking man (informal) <przystojny ~SFX:trait #handsome|one who
magnez 4 magnesium
hufiec 118 troop (of scouts); regiment (old-fashioned)
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
skrzydeł|-ko 51 little wing; chicken wing <skrzydło ~DIM:fn
Kore|-ańczyk 17 Korean (a man) <Korea ~SFX:inhab
pira|-ctwo 14 piracy <pirat ~SFX:stwo
hierarch|-a 306 church dignitary <hierarchia
len 766 flax; linen
przy-|należeć 146 to belong, to be a member (of: do) <należeć #to
od-|żyw|-ka 1 conditioner (for hair); supplement (for athletes) <żywić ~NOM:ek #(faded)|feed
pył|-ek 25 pollen; speck of dust <pył ~DIM:m
ultimatum 61 ultimatum
przyjaciel|-ski 7 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
kotł|-ownia 36 boiler room <kocioł ~SFX:place #boiler
owalny 0 oval
hołota 21 rabble (contemptuous)
młod|-ociany 0 juvenile, underage <młody #young
pluralizm 4 pluralism
odchody 80 droppings, excrement <odchodzić
strzel|-ba 5 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
hipotet|-yczny 0 hypothetical <hipoteza ~INTL:yczny
autoryz|-acja 2 authorisation <autoryzować ~INTL:cja
jamajski 7 Jamaican
o-|parz|-enie 3 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 139 comb
Szwajcar 27 Swiss (a man) <Szwajcaria
relikt 9 relic, survival (from the past)
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
eksploracja 2 exploration
dolec 454 buck, dollar (informal) <dolar
dźwigać 10 to carry, to lift (something heavy) =dźwignąć
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
ludz|-ik 774 little figure, little man ~DIM:m #people
kiszony 30 sour, pickled in brine
pira|-cki 7 pirate, pirated <pirat ~ADJ:ski
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
u-|zdrow|-isko 65 health resort, spa <zdrowy ~SFX:isko #make|healthy
polon|-ijny 0 of Poles living abroad <Polonia ~INTL:yjny
hydraulik 17 plumber
recenz|-ent 35 reviewer, critic <recenzja #|one who
u-|szczerb|-ek 25 damage, detriment #(faded)|chip|thing
wotum 61 vote (of confidence)
po-|sadz|-ka 1 floor (of tiles, of stone) #(faded)|set|thing
gasnąć 685 to go out (of a light, a fire), to fade =zgasnąć
u-|pragn|-iony 30 longed-for <pragnąć #(faded)|long
flet 9 flute
regeneracja 2 regeneration, recovery
do-|tyk|-owy 0 touch (as in touch screen) <dotyk ~ADJ:owy
za-|licz|-ka 1 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 277 seventy
respekt 9 respect
za-|wias 4 hinge; (zawiasy) suspended sentence (informal) #(faded)|hang
eksploatować 12 to exploit, to run (machines)
za-|gadać 64 to start talking to, chat up (informal); (się) to lose oneself in conversation <gadać #starting
matowy 0 matt, dull
motoryzacja 2 cars and motoring; the motor industry <motor
braknąć 610 to be lacking, to run out =zabraknąć
lśni|-ący 19 gleaming, shiny <lśnić ~PART:acy
tajemny 6 secret, arcane
osiemdziesiąt 277 eighty
rzemieśl|-nik 17 craftsman <rzemiosło ~SFX:nik #craft
s-|fotograf|-ować 11 to photograph <fotografować =fotografować #done
geodez|-yjny 0 surveying <geodezja ~INTL:yjny
z-|rzesz|-yć 15 to unite, to bring together (in an association) =zrzeszać #together|crowd|(verb)
tytoni|-owy 0 tobacco <tytoń ~ADJ:owy
czwart|-k|-owy 0 Thursday <czwartek ~ADJ:owy
wczasy 80 holiday (at a resort)
przy-|wozić 409 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
kofeina 5 caffeine
debil|-ny 0 moronic (offensive) <debil ~ADJ:ny
stol|-arz 33 carpenter, joiner <stół ~SFX:arz
dokuczać 658 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
kompas 4 compass
brat|-ni 58 brotherly, kindred <brat #|(adjective)
ob-|wieszcz|-enie 3 public notice, announcement <obwieścić ~NOM:vn
skwer 29 small square with greenery
po-|pęd 31 drive, urge <pęd #(faded)|rush
przy-|chyl|-n|-ość 8 goodwill, favour <przychylny ~SFX:osc
obcować 105 to be in contact, to commune (with: z)
sobowtór 116 double, lookalike
w-|staw|-ka 1 insert, inserted passage <wstawić ~NOM:ek
kapral 87 corporal
brona 5 harrow
wrzód 86 ulcer, abscess
rewiz|-yjny 0 audit (as in audit committee) <rewizja ~INTL:yjny
templariusz 33 Knight Templar
przepuszczać 10 to let through; to miss (a chance) =przepuścić
udział|-owiec 102 shareholder <udział ~SFX:agent #share|the … one
kuć 757 to forge (iron); to cram (for an exam; informal) =wykuć
od-|pychać 10 to push away, to repel <odepchnąć =odepchnąć ~ASP:ipf
kamion|-ka 1 stoneware <kamień ~DIM:fn
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
pod-|świadom|-ość 8 the subconscious <świadomy ~SFX:osc #under|conscious
psychol 87 psycho, nutter (offensive)
druk|-arz 33 printer (a person) <drukować ~SFX:arz
przy-|smak 13 delicacy, favourite food <smak #extra
wy-|łudz|-ić 189 to wheedle, to swindle (out of: od) =wyłudzać #out|delude|(verb)
prze-|minąć 204 to pass, be over (bookish) <minąć =przemijać #through
statyczny 0 static
pod-|komisj|-a 2 subcommittee <komisja #under|committee
cyc 202 tit, boob (crude)
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
liberal|-izm 4 liberalism <liberalny ~INTL:ista
wentylat|-or 43 fan, ventilator <wentylacja #|thing that
za-|cisz|-e 103 quiet place, retreat <cisza #(faded)|quiet
u-|czu|-ci|-owy 0 emotional <uczucie ~ADJ:owy
kosz|-ycz|-ek 20 little basket <koszyk ~DIM:m
insulina 5 insulin
u-|przedz|-ać 124 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf #||keep …ing
hospicjum 61 hospice
scen|-ka 1 scene, sketch <scena ~DIM:fn
brac|-iszek 82 little brother <brat ~DIM:m #brother|little
katalizator 43 catalyst; catalytic converter
wstyd|-liwy 45 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 11 to bomb, to bombard <bombardować =bombardować ~ASP:pf
lider|-ka 1 leader (a woman) <lider ~SFX:fem
po-|kaź|-ny 6 sizeable <pokazać ~ADJ:alny
koron|-ny 0 crown; (świadek koronny) crown witness <korona ~ADJ:ny
ogni|-owy 0 fire (as in fire door) <ogień ~ADJ:owy
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
drug|-o-|rzęd|-ny 0 secondary, second-rate <drugi ~CMP:compound #second||rank
u-|mow|-ny 0 contractual; symbolic, notional <umowa ~ADJ:ny
luk 13 hatch, hold (of a ship or a plane)
narkoman 49 drug addict
rog|-al 930 croissant, crescent roll <róg #horn|(noun)
herezja 2 heresy
kobiec|-ość 8 femininity <kobiecy ~SFX:osc
kasj|-er|-ka 1 cashier (a woman) <kasjer ~SFX:fem
zwierciadło 120 mirror (literary)
farb|-ować 90 to dye <farba =ufarbować ~VRB:ować
chilij|-ski 7 Chilean <Chile ~ADJ:ski
od-|stawać 833 to stick out; to differ from the rest <stać #off
kwintesencja 2 quintessence
czarn|-o-|księż|-nik 17 sorcerer <czarny ~CMP:compound #black||book
sucz|-ka 1 bitch (female dog) <suka ~DIM:fn
dobytek 25 belongings, worldly goods
nie-|log|-iczny 0 illogical <logiczny ~ADJ:neg
tost|-er 43 toaster <tost #|thing that
pretendent 35 contender, claimant
z-|wierzch|-ni|-ctwo 14 authority, leadership <zwierzchnik ~SFX:stwo
sceptycyzm 4 scepticism
opęt|-any 0 possessed <opętać ~PART:ny
od-|siad|-ka 1 stretch, time in prison (informal) <siadać ~NOM:ek #the full time|sit
wiercić 282 to drill; (się) to fidget =wywiercić
plagiat 9 plagiarism
za-|kwestion|-ować 11 to question, challenge <kwestionować =kwestionować ~ASP:pf
wariacja 2 variation (on a theme)
pantera 28 panther
pode-|rwać 143 to chat up, to pick up (informal); to pull up, to stir into action; (się) to jump up <rwać =podrywać #up
przekładnia 36 gear, transmission
wulgar|-yzm 4 swear word <wulgarny ~INTL:ista
roz-|rachun|-ek 25 reckoning, settling of accounts <rachunek #apart|account|thing
ob-|nos|-ić 824 (się) to flaunt, to parade (something: z) <nosić #all around
dwor|-ski 7 court, courtly <dwór ~ADJ:ski
nie-|korzyść 8 (na niekorzyść) to the disadvantage of <korzyść ~ADJ:neg
ze-|srać 64 (się) to shit oneself (vulgar) <srać #done
po-|równ|-awczy 19 comparative <porównać #||(adjective)
wy-|tycz|-yć 15 to mark out, to set (a route, a goal) =wytyczać #out|pole|(verb)
miel|-ony 30 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 60 to fund; to treat (someone to) =ufundować
zderzyć 109 (się) to collide, to crash (with: z) =zderzać
słom|-ka 1 drinking straw <słoma ~DIM:fn
nie-|natur|-alny 0 unnatural <naturalny ~ADJ:neg
prze-|prac|-ować 11 to work (for a time); to work through; (się) to overwork <pracować #through
mewa 5 seagull
hulaj|nog|-a 246 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
baczność 8 attention (a military posture)
chałupa 5 cottage, hut
integrac|-yjny 0 integration; team-building <integracja ~INTL:yjny
styliz|-acja 2 outfit, styling <stylizować ~INTL:cja
usprawnić 37 to improve, to make more efficient <sprawny =usprawniać
hebrajski 7 Hebrew
fiut 215 dick, prick (vulgar)
błądz|-ić 233 to wander, go astray; to err <błąd =zabłądzić #|(verb)
owcz|-ar|-ek 110 sheepdog; (owczarek niemiecki) German shepherd <owca ~DIM:m #sheep|one who|little
zakon|-nik 17 monk <zakon ~SFX:nik
żubr 136 bison (European)
ogrod|-nicz|-y 19 gardening, garden (as in garden centre) <ogrodnik
ortodoksyjny 0 orthodox
książęc|-y 19 princely, ducal <książę
kulminacyjny 0 culminating; (punkt kulminacyjny) climax
odsłaniać 10 to uncover, to reveal, to unveil <odsłonić =odsłonić
z-|męcz|-yć 15 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
przeciwpożarowy 0 fire-fighting, fire-prevention <pożar
piask|-owiec 118 sandstone <piasek
dywidenda 32 dividend
znamienny 6 significant, telling
krąż|-ownik 18 cruiser <krążyć ~SFX:nik
zdychać 63 to die, be dying (of an animal) =zdechnąć
logować 60 (się) to log in (to: do, na) =zalogować
remiza 5 fire station
odosobniony 30 isolated, solitary
ze-|stres|-ować 56 to stress somebody out; (się) to get stressed <stresować =stresować #done
nieudolny 0 inept, clumsy
cysterna 5 tanker; cistern
zamierz|-enie 3 intention, plan <zamierzać ~NOM:vn
z-|nie-|waż|-yć 15 to insult =znieważać #make|not|weigh|(verb)
raż|-ący 19 glaring, blatant <razić ~PART:acy
mikser 43 mixer, blender
za-|radz|-ić 189 to remedy, to do something about (+ dative) <radzić #(faded)
u-|wieś|-ć 359 to seduce =uwodzić #away|lead
od-|naw|-iać 10 to renew, to renovate <odnowić =odnowić ~ASP:ipf #||keep …ing
abstrakcja 2 abstraction
pytan|-ko 51 little question (informal) <pytanie ~DIM:fn
metropolita 98 metropolitan (archbishop)
antropologia 2 anthropology
stereotyp|-owy 0 stereotypical <stereotyp ~ADJ:owy
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
prewenc|-yjny 0 preventive <prewencja ~INTL:yjny
gimbaza 5 schoolkids (contemptuous slang) <gimnazjum
menda 32 crab louse; creep (offensive)
bujny 6 lush, luxuriant
koral|-owy 0 coral <koral ~ADJ:owy
trąb|-ić 1023 to blow (a trumpet); to hoot <trąba =zatrąbić #|(verb)
świerk 13 spruce
odporn|-ości|-owy 0 immune <odporność ~ADJ:owy
przy-|słowi|-owy 0 proverbial <przysłowie ~ADJ:owy
przy-|łącz|-ać 39 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf #||keep …ing
ogrod|-ni|-ctwo 14 gardening, horticulture <ogrodnik ~SFX:stwo
bury 148 dun, greyish-brown
doktor|-ant 35 PhD student <doktorat
wór 563 sack
kompan 49 companion, pal
miot|-ła 312 broom <mieść #sweep|thing for
kapitalny 6 superb; (remont kapitalny) complete overhaul
nurek 82 diver
bochenek 20 loaf
akredytacja 2 accreditation
tom|-ik 13 slim volume (of poems) <tom ~DIM:m
prost|-ak 17 boor <prosty ~SFX:agent
psych|-o-|terapia 2 psychotherapy <terapia ~CMP:compound #mind||therapy
pochodnia 36 torch (that burns)
dziecię 138 child (old, literary; today dziecko)
prze-|twór|-stwo 14 processing (of food) ~SFX:stwo #over|make
wierz|-yciel 87 creditor <wierzyć ~SFX:agent
z-|miażdżyć 15 to crush <miażdżyć =miażdżyć #done
za-|kod|-ować 11 to encode; to fix in one’s memory <kodować =kodować #done
wy-|po-|czą|-ć 1090 to have a good rest =wypoczywać #to the end|(faded)|rest
ruch|-owy 0 motor, movement <ruch ~ADJ:owy
nik|-ły 155 faint, slight, very small <niknąć ~PART:ly #fade|that has …
grzesz|-ny 6 sinful <grzech ~ADJ:ny
kuch|-ar|-ski 7 cookery <kucharz ~ADJ:ski
buź|-ka 617 little face; smiley (informal) <buzia ~DIM:fn
star|-ówka 1 the old town (informal) <stary
faworyz|-ować 12 to favour (unfairly) <faworyt ~VRB:ować
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
dar|czyń|-ca 46 donor <dar ~CMP:compound #gift|do
punkt|-acja 2 scoring, points <punkt ~INTL:cja
wielbić 422 to adore, to worship
projekt|-ant|-ka 1 designer (a woman) <projektant ~SFX:fem
siat|-k|-owy 0 net; (piłka siatkowa) volleyball <siatka ~ADJ:owy
zniewaga 59 insult
ows|-ian|-ka 1 porridge <owies #oats|of …|thing
chuligan 49 hooligan
dominik|-ański 7 Dominican <dominikanin ~ADJ:ski
za-|twierdzać 10 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
słab|-nąć 379 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
nie-|smacz|-ny 0 not tasty; in bad taste <smaczny ~ADJ:neg
flanka 682 flank
s-|kompromitować 11 to discredit; (się) to disgrace oneself <kompromitować =kompromitować #done
snuć 222 to spin (a yarn, plans); (się) to wander about; to drift (of smoke)
w-|nik|-ać 16 to penetrate; to go into, to ask closely (about: w) <wniknąć =wniknąć ~ASP:ipf #into|pass|(verb)
suwerenny 0 sovereign
liceal|-ista 41 secondary-school pupil <liceum #secondary school
kępa 5 clump, tuft
chrzan 4 horseradish
tajwań|-ski 7 Taiwanese <Tajwan ~ADJ:ski
oficyna 5 publishing house; back building
algierski 7 Algerian
sprzęgło 322 clutch (in a car)
myśl|-owy 0 mental, of thought <myśl ~ADJ:owy
obserwac|-yjny 0 observation <obserwacja ~INTL:yjny
krem|-owy 0 cream, creamy <krem ~ADJ:owy
nożyce 205 shears, large scissors <nóż
równ|-o-|waż|-ny 0 equivalent <równy ~CMP:compound #equal||weigh
u-|lecz|-yć 15 to cure, to heal (bookish) <leczyć #done
na-|ocz|-ny 0 seen with one’s own eyes; (naoczny świadek) eyewitness <oko ~ADJ:ny #on|eye
etiop|-ski 7 Ethiopian <Etiopia ~ADJ:ski
spekulować 256 to speculate
malin|-owy 0 raspberry <malina ~ADJ:owy
lot|-nik 17 airman <lot ~SFX:nik
u-|wiecz|-n|-ić 37 to immortalise, to capture (in a photo: na) <wieczny =uwieczniać ~VRB:ić #make
zainfekować 11 to infect
ubikacja 2 toilet
bałkań|-ski 7 Balkan <Bałkany ~ADJ:ski
kolorystyka 24 colour scheme <kolor
rat|-owni|-ctwo 14 rescue service, rescue work <ratownik ~SFX:stwo
debil|-izm 4 idiocy (offensive) <debil ~INTL:ista
od-|notow|-ywać 830 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 8 passivity <bierny ~SFX:osc
karmel 66 caramel
przy-|walić 188 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <walić =przywalać #onto
slang 13 slang
karaib|-ski 7 Caribbean <Karaiby ~ADJ:ski
malaria 2 malaria
po-|dyktować 56 to dictate <dyktować =dyktować #done
bomb|-owiec 118 bomber (aircraft) <bomba
muze|-alny 0 museum <muzeum ~INTL:alny
re-|socjal|-izacja 2 rehabilitation (of offenders) #again|social
mainstreamowy 0 mainstream (informal)
trzy|-dziest|-ka 1 (number) thirty; thirtieth birthday <trzydzieści #||thing
kur|-ka 1 little hen; chanterelle <kura ~DIM:fn
socjolog|-iczny 0 sociological <socjologia ~INTL:yczny
pelikan 70 pelican
wiel|-o-|funkcyj|-ny 0 multi-purpose, multifunctional <funkcja ~CMP:compound #many||function
ordynator 27 head of a hospital ward
sztylet 9 dagger
bliźni|-acz|-y 19 twin <bliźniak
kaktus 72 cactus
Ruś 426 Rus (the old East Slavic lands)
aniel|-ski 7 angelic <anioł ~ADJ:ski
w-|nieb|-o-|wzię|-cie 40 (Wniebowzięcie) the Assumption <niebo ~CMP:compound #into|heaven||take
przygod|-owy 0 adventure <przygoda ~ADJ:owy
teka 24 briefcase, portfolio
pieczarka 1 button mushroom
gastronom|-iczny 0 catering, restaurant (as in restaurant trade) <gastronomia ~INTL:yczny
zbieżn|-ość 8 coincidence, convergence <zbieżny ~SFX:osc
prze-|rodz|-ić 238 (się) to turn, to develop (into: w) <rodzić =przeradzać #over again
hulać 85 to rage, to blow (of wind); to live it up
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
nie-|godny 0 unworthy (of: GEN) <godny ~ADJ:neg
głóg 220 hawthorn
nie-|pod-|waż|-alny 0 indisputable <podważać ~ADJ:alny #not|under|lever
rewolwer 29 revolver
za-|marz|-nąć 286 to freeze (over) <marznąć =zamarzać #over
bursztyn 4 amber
mdłości 502 nausea
rokowa|-nie 3 prognosis; (rokowania) negotiations <rokować ~NOM:vn
macierzyński 7 maternal; (urlop macierzyński) maternity leave
brzemię 261 burden
reformacja 2 the Reformation
cwany 639 crafty, sly (informal)
błazen 605 clown, fool
rubin 4 ruby
za-|imponować 89 to impress <imponować =imponować ~ASP:pf
efekt|-owny 6 spectacular, striking <efekt ~ADJ:ny
prewencja 2 prevention; riot police
mokr|-adło 120 marsh, wetland <mokry #wet|thing
szczuć 539 to set (a dog on somebody: INS ACC); to stir up hatred (against: na) =poszczuć
musz|-ka 1 bow tie; little fly <mucha ~DIM:fn
zażenowanie 3 embarrassment
nie-|za-|wis|-ł|-ość 8 independence (of judges) ~SFX:osc #not|(faded)|hang
mustang 55 mustang
inwalida 714 disabled person (dated, can offend; today osoba z niepełnosprawnością)
przymocować 11 to fix, fasten (to: do)
koron|-acja 2 coronation <korona ~INTL:cja
o-|sąd 31 judgement <sąd #(faded)|judge
podwalina 5 (podwaliny) foundations
kobra 28 cobra
s-|poc|-ić 290 (się) to get sweaty <pocić =pocić #done
przed-|szkol|-ny 0 nursery-school <przedszkole ~ADJ:ny
roz-|puszcz|-aln|-ik 18 solvent <rozpuszczać #apart|let|-able|thing
pod-|staw|-ka 1 stand, coaster <podstawić ~NOM:ek
kuratorium 61 education office (of a region)
hetman 49 hetman, commander of the old Polish army; queen (in chess)
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 166 to wipe, to dry <trzeć =wycierać #off
eter 29 ether; (w eterze) on the air
usprawn|-ienie 3 improvement (making something work better) <usprawnić ~NOM:vn
groch 77 dried peas
o-|czar|-ować 11 to enchant, to charm <czarować =czarować ~ASP:pf
rzemieśl|-nicz|-y 19 craft, artisan <rzemieślnik
jak|-ości|-owy 0 qualitative, quality <jakość ~ADJ:owy
wydobyć 224 to extract, to get out; to mine; (się) to get out, to come out (of: z) =wydobywać
cynamon 4 cinnamon
s-|cal|-ić 50 to merge, to unite <cały =scalać ~VRB:ić #make
ułan 49 uhlan, lancer
nie-|wy-|klucz|-ony 30 (niewykluczone, że …) it may well be that …, it cannot be ruled out <wykluczyć ~ADJ:neg #not|out|lock|…-ed
zboż|-owy 0 grain, cereal <zboże ~ADJ:owy
żółt|-ko 51 (egg) yolk <żółty #|thing
kompaktowy 0 compact
śwież|-ość 8 freshness <świeży ~SFX:osc
figa 59 fig
kalkulacja 2 calculation
przemyt|-nik 17 smuggler <przemyt ~SFX:nik
po-|kierować 11 to steer; to run for a while; to direct <kierować #done
ob-|alać 10 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
delegat|-ura 28 branch office <delegat #|-ure
oszczerstwo 14 slander
przestroga 246 warning, caution
libij|-ski 7 Libyan <Libia ~ADJ:ski
z-|modernizować 11 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 7 swimming <pływak ~ADJ:ski
zad 31 rump, backside
o-|barcz|-yć 15 to burden, to saddle (with: INS) <bark =obarczać #(faded)|shoulder|(verb)
gnida 32 nit; scumbag (offensive)
wy-|nagrodzić 53 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
charyzmatyczny 0 charismatic
aspiracja 2 aspiration
locha 137 sow
przeciw-|działać 16 to counteract, to prevent <działać #against
wyraz|-isty 113 expressive, distinct <wyraz ~ADJ:aty #expression|full of …
kol|-ar|-ski 7 cycling <kolarz ~ADJ:ski
do-|liczyć 15 to add (to the bill: do); (się) to make it add up <liczyć =doliczać #extra
od-|pust 79 indulgence; parish fair <odpuścić #away|let
zenit 9 zenith
o-|płak|-iwać 251 to mourn, to weep over <opłakać =opłakać ~ASP:ipf
płaz 70 amphibian
receptor 43 receptor
manifest|-ować 47 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
wy-|wóz 223 removal, collection (of rubbish) <wóz #out|carry
meld|-unek 25 report; registration (of address) <meldować ~NOM:ek
nie-|ciekawy 0 uninteresting, dreary <ciekawy ~ADJ:neg
asortyment 9 range (of goods)
proro|-ctwo 14 prophecy <prorok ~SFX:stwo
u-|łask|-aw|-ienie 3 pardon <ułaskawić ~NOM:vn
pępek 20 navel, belly button
z-|marszcz|-ka 1 wrinkle <marszczyć ~NOM:ek #done|wrinkle|thing
żyrafa 5 giraffe
pęcherz|-yk 18 small blister; (pęcherzyk żółciowy) gall bladder <pęcherz ~DIM:m
bieda|-ctwo 14 poor thing <biedny ~SFX:stwo
sadzonka 1 seedling <sadzić
ob-|licz|-eni|-owy 0 computing (as in computing power) <obliczenie ~ADJ:owy
adresat 35 addressee <adres
poganin 150 pagan
spocząć 973 to rest, to sit down =spoczywać
egzorcyzm 4 exorcism
Duń|-czyk 17 Dane <Dania ~SFX:inhab
za-|chci|-anka 1 whim, craving <chcieć ~NOM:ek #(faded)|want|thing
pozorny 0 apparent, seeming
lustrz|-any 0 mirror <lustro #|(adjective)
u-|trwa|-l|-ać 10 to make permanent, to consolidate; to record <utrwalić =utrwalić ~ASP:ipf #|||keep …ing
tętni|-czy 19 arterial <tętnica #|(adjective)
wy-|trwać 96 to hold out, to persevere (in: w) <trwać #to the end
po-|myśl|-n|-ość 8 prosperity, good fortune <pomyślny ~SFX:osc
wy-|cisnąć 172 to squeeze (out) <cisnąć =wyciskać #out
kos|-ić 275 to mow <kosa =skosić #|(verb)
po-|żreć 900 to devour <żreć =pożerać #to the end
drążyć 94 to hollow out; to keep probing =wydrążyć
Ślązak 17 Silesian (a man) <Śląsk
pod-|tekst 79 subtext, hidden meaning <tekst #under|text
przyrządzać 39 to prepare, make (food) =przyrządzić
pod-|zespół 272 component, sub-assembly <zespół #under|team
rzeź|-nia 36 slaughterhouse <rzeź ~SFX:place
strateg 171 strategist <strategia
Bułgar 27 Bulgarian (a man) <Bułgaria
lustracja 2 vetting (for ties to the communist secret police)
w-|pierdolić 175 to beat up (DAT) (vulgar); to scoff, to eat up (vulgar); (się) to butt in, to barge in (vulgar) <pierdolić =wpierdalać #in
warkocz 57 plait, pigtail
od-|jebać 226 to do (something stupid) (vulgar) <jebać #off
karaluch 273 cockroach
sanie 947 sleigh, sledge
botaniczny 0 botanical
ogon|-ek 20 little tail; queue (informal); the tail of ą and ę <ogon ~DIM:m
arbuz 72 watermelon
przy-|rzec 921 to promise solemnly (to: DAT) <rzec =przyrzekać #to
protestan|-cki 7 Protestant <protestant ~ADJ:ski
z-|bocz|-ony 30 perverted (informal) #off|side|(adjective)
po-|gwałcić 69 to violate (rights, the law) <gwałcić #done
wiersz|-yk 18 little poem, rhyme <wiersz ~DIM:m
optyka 24 optics; point of view
ewaluacja 2 evaluation
audiobook 168 audiobook
upal|-ny 6 scorching, sweltering <upał ~ADJ:ny
na-|śmiewać 284 (się) to make fun (of: z) <śmiać #(faded)
husaria 2 hussars (the winged cavalry)
komiczny 6 comical
hejt|-er 27 hater (online) (informal) <hejt #|one who
parter|-owy 0 single-storey <parter ~ADJ:owy
sygnatariusz 33 signatory
tulipan 178 tulip
po-|żegn|-alny 0 farewell <pożegnać ~ADJ:ny #done|bless
orientalny 0 oriental
wysep|-ka 1 islet <wyspa ~DIM:fn
po-|słan|-iec 153 messenger <posłać ~SFX:agent
ojc|-ostwo 14 fatherhood, paternity <ojciec ~SFX:stwo
szczypta 21 a pinch (of salt)
kapitulacja 2 surrender
wymazać 1086 to erase, rub out =wymazywać
wymrzeć 285 to die out =wymierać
sterta 21 pile, heap
myśl|-iciel 87 thinker <myśleć ~SFX:agent
rod|-owy 0 family, ancestral <ród ~ADJ:owy
drąż|-ek 20 bar, lever <drąg ~DIM:m
kasj|-er 27 cashier <kasa #|one who
banał 48 platitude <banalny
wy-|generować 11 to generate, to produce <generować =generować ~ASP:pf
uderz|-eni|-owy 0 strike; (fala uderzeniowa) shock wave <uderzenie ~ADJ:owy
dziur|-awy 0 full of holes, leaky <dziura
stron|-niczy 19 biased, partial <strona #|(adjective)
goić 475 (się) to heal =zagoić
mężatka 1 married woman <mąż
słoma 5 straw
restrykc|-yjny 0 strict, restrictive <restrykcja ~INTL:yjny
spod|-ek 20 saucer <spód ~DIM:m #bottom|little
alarm|-ować 47 to alert, to raise the alarm <alarm =zaalarmować ~VRB:ować
koł|-owy 0 circular; (ruch kołowy) vehicle traffic <koło ~ADJ:owy
trój|wymiar|-owy 0 three-dimensional <wymiar ~CMP:compound #three|dimension
tłum|-ik 18 silencer <tłumić ~NOM:ek
wzajemn|-ość 8 returned feeling, reciprocity <wzajemny ~SFX:osc
pił|-eczka 1 little ball <piłka ~DIM:fn
głaskać 689 to stroke, pat =pogłaskać
z-|mysł|-owy 0 sensual <zmysł ~ADJ:owy
danina 5 levy, tribute
rwać 938 to tear, to pluck =porwać
na-|mierz|-yć 15 to locate, to track down <mierzyć =namierzać #onto
awokado 52 avocado
rugby 52 rugby
siku 52 wee (a child’s word: chcę siku, zrobić siku) <sikać
za-|apel|-ować 577 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
u-|wielbi|-enie 3 adoration, worship <uwielbiać ~NOM:vn
publicyst|-yka 24 opinion journalism <publicysta ~INTL:yka
hawaj|-ski 7 Hawaiian <Hawaje ~ADJ:ski
o-|swo|-ić 142 to tame; (się) to get used (to: z) <swój =oswajać ~VRB:ić #make|one’s own
mniemać 97 to believe, to suppose (bookish)
równ|-ik|-owy 0 equatorial <równik ~ADJ:owy #equal|thing|of …
wy-|cier|-aczka 1 doormat; windscreen wiper <wycierać #off|rub|thing for
kataloński 7 Catalan
do-|szuk|-iwać 663 (się) to look for, to try to see (in: w) <doszukać =doszukać ~ASP:ipf
pod-|por|-a 207 support, prop <podeprzeć ~NOM:zero #under|push
certyfik|-acja 2 certification <certyfikat ~INTL:cja #certify|-tion
instrument|-alny 0 instrumental <instrument ~INTL:alny
ukłon 4 bow (of the head or body); (in the plural) regards
inwaz|-yjny 0 invasive <inwazja ~INTL:yjny
rozterka 1 dilemma, inner conflict
szlaban 4 barrier; grounding (as a punishment)
Belg 196 Belgian (a man) <Belgia
wiesz|-ak 18 hanger, coat rack <wieszać #|thing
prze-|mijać 63 to pass, be fleeting (bookish) <mijać =przeminąć #through
klaps 72 slap, smack
den|-ny 0 bottom; lousy (informal) <dno ~ADJ:ny
policj|-ant|-ka 1 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 67 eightieth <osiemdziesiąt
olej|-ny 0 oil (as in oil paint) <olej ~ADJ:ny
chłod|-n|-ica 26 radiator (of a car) <chłodny #||thing
agitacja 2 agitation, canvassing
embargo 65 embargo
wz-|burz|-yć 15 to agitate, outrage <burzyć =wzburzać #up
s-|tęp|-ić 42 to blunt; (się) to go blunt <tępić #done
za-|chęc|-ający 19 encouraging, inviting <zachęcać ~PART:acy
latynoski 7 Latin American, Latino
dusz|paster|-stwo 14 pastoral care, chaplaincy <duszpasterz ~SFX:stwo
pod-|ryw 4 chatting up, pulling (informal) <podrywać ~NOM:zero
po-|dążyć 109 to follow, to head (for) <dążyć =podążać #off|head for
szorty 80 shorts
sentyment|-alny 6 sentimental <sentyment ~INTL:alny
rajstopy 93 tights
na-|trafić 511 to come across, to hit upon (na) <trafić =natrafiać #onto
wy-|słan|-nik 17 envoy <wysłać ~SFX:nik
za-|truć 104 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <truć =zatruwać #done
bunt|-ować 47 to incite, to stir up; (się) to rebel (against: przeciw) <bunt =zbuntować ~VRB:ować
na-|dążyć 71 to keep up (with: za) <dążyć =nadążać
niedowierzanie 3 disbelief <dowierzać
za-|baw|-iać 16 to entertain <zabawić =zabawić ~ASP:ipf #||keep …ing
towarzysz|-ka 1 companion, comrade (a woman) <towarzysz ~SFX:fem
o-|pancerz|-ony 30 armoured <pancerz #all around|armour|(adjective)
po-|dróż|-nicz|-y 19 travel (as in travel book) <podróżnik
sol|-ny 0 salt <sól ~ADJ:ny
w-|skak|-iwać 328 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
kaprys 4 whim
nie-|akt|-ywny 0 inactive <aktywny ~ADJ:neg
totalitar|-yzm 4 totalitarianism <totalitarny ~INTL:ista
bez-|wartości|-owy 0 worthless <wartość ~ADJ:owy #without|value
z-|reform|-ować 11 to reform <reformować =reformować #done
pusz|-ysty 113 fluffy <puch ~ADJ:aty
spacja 2 space bar, space (in typing)
peleryna 5 cape, cloak
na-|wrót 248 recurrence, relapse #(faded)|turn
palm|-owy 0 palm <palma ~ADJ:owy
róż|-ańc|-owy 0 rosary <różaniec ~ADJ:owy #rose|(noun)|of …
prze-|win|-ienie 3 offence, misconduct <przewinić ~NOM:vn
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
wiśni|-owy 0 cherry <wiśnia ~ADJ:owy
bojkot|-ować 60 to boycott <bojkot =zbojkotować ~VRB:ować
pestycyd 31 pesticide
aneksja 2 annexation
zbrodni|-czy 19 criminal, murderous <zbrodnia #|(adjective)
trefl 149 clubs (in cards)
feniks 70 phoenix
cieś|-nina 5 strait <ciasny #|(noun)
afgań|-ski 7 Afghan <Afganistan ~ADJ:ski
mgnienie 3 (w mgnieniu oka) in the blink of an eye
dłuż|-nik 17 debtor <dług ~SFX:nik
obława 5 manhunt, round-up
po-|gróż|-ka 1 threat <grozić ~NOM:ek #(faded)|threaten
do-|równ|-ywać 241 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 1 (menstrual) period <miesiąc #month|thing
metamorfoza 5 metamorphosis, makeover
zdrów|-ko 51 health (affectionate); (na zdrówko!) cheers! <zdrowie ~DIM:fn
słowik 55 nightingale
goń|-czy 19 (list gończy) wanted notice; (pies gończy) hound <gonić #|(adjective)
enklawa 5 enclave
u-|rywać 39 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
piask|-ownica 26 sandpit <piasek #|thing
obiektyw|-izm 4 objectivity <obiektywny ~INTL:ista #objective|-ism
tabel|-ka 1 small table (of figures), grid <tabela ~DIM:fn
trop|-ić 179 to track, to hunt <trop =wytropić #|(verb)
lombard 31 pawnshop
mieszkan|-ko 51 little flat <mieszkanie ~DIM:fn
eskadra 28 squadron
Helsinki 129 Helsinki
s-|kry|-ty 130 secretive <skryć ~PART:ny #done|cover, hide
za-|trzeć 166 to blur, to cover up (traces); (się) to become blurred, to fade <trzeć =zacierać #over
tętno 14 pulse
po-|jeździć 883 to ride or drive for a while <jeździć #a while
kamuflaż 81 camouflage
apogeum 61 peak, height (of a crisis, of fame)
etui 52 case (for glasses, a phone)
placebo 52 placebo
warmiński 7 of Warmia (a region in the north)
drg|-awka 1 (drgawki) convulsions <drgać #tremble|(noun)
sygnaliz|-acja 2 signalling, signals; traffic lights <sygnalizować ~INTL:cja
o-|trzeć 166 to wipe away; to graze; (się) to rub, to brush (against: o) <trzeć =ocierać #away
dewiza 5 motto; (dewizy) foreign currency
patogen 4 pathogen
steryd 31 steroid
ofensyw|-ny 6 attacking, offensive <ofensywa ~ADJ:ny
roztocze 103 dust mite; (Roztocze) hills in the south-east
gośc|-in|-n|-ość 8 hospitality <gościnny ~SFX:osc
kapać 347 to drip
gołąb|-ek 110 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
socjal|demokrat|-a 98 social democrat <demokrata ~CMP:compound #social|democrat
do-|pal|-acz 57 afterburner; (dopalacze) legal highs ~SFX:tool #extra|burn
ocierać 16 to wipe away; to graze; (się) to rub, to brush (against: o) =otrzeć
otyły 151 obese <tyć
od-|bit|-ka 1 print (of a photo) <odbić ~NOM:ek
od-|czepić 42 to detach, to unhook; (się) to come off; to leave alone (od) (informal) <czepić =odczepiać #off
spacer|-ek 25 stroll <spacer ~DIM:m
pasjon|-ować 158 to fascinate; (się) to be passionate about <pasja ~VRB:ować
poemat 9 long poem
wentylac|-yjny 0 ventilation <wentylacja ~INTL:yjny
premier|-owy 0 premiere, first-run <premiera ~ADJ:owy
s-|klasyfikować 11 to classify <klasyfikować =klasyfikować ~ASP:pf
pode-|przeć 519 to prop up, to support; (się) to lean (on a stick) <przeć =podpierać #under|push
w-|trącić 69 to throw in (a remark); (się) to interfere <trącić =wtrącać #in
o-|pał 48 fuel (for heating) <palić #(faded)|burn
wegetarianin 150 vegetarian
wędka 1 fishing rod
przyrządzić 53 to prepare, make (food) =przyrządzać
powierzchowny 6 superficial
ode-|tch|-nąć 76 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
walec 283 cylinder; steamroller
fenomen|-alny 0 phenomenal <fenomen ~INTL:alny
defilada 32 military parade
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
szantaż|-ować 60 to blackmail <szantaż ~VRB:ować
prowincjon|-alny 0 provincial <prowincja ~INTL:alny
za-|zna|-ć 96 to experience, to know (GEN) <znać =zaznawać #(faded)
motor|-owy 0 motor; (as a noun) tram driver <motor ~ADJ:owy #motor|of …
rytual|-ny 0 ritual <rytuał ~ADJ:ny
symetr|-yczny 0 symmetrical <symetria ~INTL:yczny
ślub|-owa|-nie 3 vow, oath-taking <ślubować ~NOM:vn #vow|(verb)|…-ing
brokuł 48 broccoli
jaj|-nik 18 ovary <jajo ~SFX:nik
charyzma 5 charisma
gospoda 107 inn
archeologia 2 archaeology
we-|pchnąć 95 to push in, stuff in; (się) to push in, to jump the queue <pchnąć =wpychać #in
maryj|-ny 0 of the Virgin Mary <Maryja ~ADJ:ny
fizjologia 2 physiology
zwarcie 40 short circuit; clinch
autopsja 2 autopsy; (z autopsji) from one’s own experience
garnizon 4 garrison
za-|sil|-ić 50 to power, to supply, to feed <siła =zasilać #make||(verb)
pod-|nieb|-ienie 3 palate, roof of the mouth <niebo #under|heaven|(noun)
trampolina 5 trampoline; springboard
reporter|-ka 1 reporter (a woman) <reporter ~SFX:fem
ewoluc|-yjny 0 evolutionary <ewolucja ~INTL:yjny
owi|-eczka 1 little sheep, lamb <owca ~DIM:fn
u-|zdoln|-iony 30 talented, gifted <zdolny #make|able|(adjective)
śliski 7 slippery
wieczerz|-a 161 supper (literary); (Ostatnia Wieczerza) the Last Supper <wieczór
łudzić 233 to delude; (się) to have illusions
przysiąc 922 to swear, to vow =przysięgać
rampa 5 ramp, loading platform
praw|-owity 130 rightful, legitimate <prawo ~ADJ:liwy
Żyd|-ówka 1 Jewish woman <Żyd ~SFX:fem #Jew|female
korekt|-or 43 concealer; correction fluid <korekta #|thing that
orda 32 horde
imponować 125 to impress =zaimponować
klaskać 735 to clap
po-|wierz|-ać 10 to entrust <powierzyć =powierzyć ~ASP:ipf #||keep …ing
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 42 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 65 pasture
miejsc|-ówka 1 seat reservation (on a train); (informal) a good spot, place <miejsce
za-|protest|-ować 78 to protest <protestować =protestować ~ASP:pf
wid|-owisk|-owy 0 spectacular <widowisko ~ADJ:owy
atlanty|-cki 7 Atlantic <Atlantyk ~ADJ:ski
referencja 2 (referencje) references (from an employer)
kier|-unk|-owy 0 directional; (numer kierunkowy) dialling code <kierunek ~ADJ:owy
nie-|publ|-iczny 0 private, non-public <publiczny ~ADJ:neg
nie-|mow|-l|-ak 55 baby (informal) <niemowlę ~SFX:agent
skąpy 45 stingy; scanty
lec 310 to lie down, to fall (literary)
takt 9 tact; beat, bar (in music)
saper 27 sapper, bomb-disposal soldier
rajd|-owy 0 rally <rajd ~ADJ:owy
styl|-izować 60 to style (as: na) <styl ~VRB:ować
liberaliz|-acja 2 liberalisation <liberalny ~INTL:cja
sam|-o-|dziel|-n|-ość 8 independence, self-reliance <samodzielny ~SFX:osc
Kaszuby 93 Kashubia (the lake country near Gdańsk)
zwalać 22 to knock down; to put (the blame) on (informal) =zwalić
z-|minimal|-izować 11 to minimise <minimalizować =minimalizować #done
zawiść 8 envy, spite
partyzan|-cki 7 guerrilla, partisan <partyzant ~ADJ:ski
proteza 5 artificial limb; denture
po-|rab|-iać 23 to be up to (co porabiasz?: what are you up to?) <robić ~ASP:ipf #(faded)||keep …ing
eliksir 29 elixir
krasnal 750 garden gnome, dwarf
czarnuch 100 racist slur for a Black person (very offensive) <czarny
nie-|śmiert|-eln|-ość 8 immortality <nieśmiertelny ~SFX:osc
pań|-stw|-ow|-ość 8 statehood <państwowy ~SFX:osc
szkl|-arnia 36 greenhouse <szkło ~SFX:place
nerw|-ica 26 neurosis <nerw #|thing
prost|-ować 12 to straighten; to put right (an error) <prosty =wyprostować ~VRB:ić #straight|make
filtr|-acja 2 filtration <filtr ~INTL:cja
różdżka 1 wand
konsum|-en|-cki 7 consumer (as in consumer rights) <konsument ~ADJ:ski
wy-|piek 13 (wypieki) baking, cakes; flushed cheeks <piec #done|bake
paramilitarny 0 paramilitary
wy-|los|-ować 11 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 800 (się) to take revenge =zemścić
opat 35 abbot
Karpaty 93 the Carpathians
gwarant 35 guarantor <gwarancja
polsk|-o-|języcz|-ny 0 Polish-language, Polish-speaking <język ~CMP:compound #Polish||language
zbór 74 Protestant church, congregation
fałszer|-stwo 14 forgery <fałsz ~SFX:stwo
bakter|-yjny 0 bacterial <bakteria ~INTL:yjny
roz-|jaśn|-ić 37 to brighten, lighten; (się) to brighten up, to clear <jasny =rozjaśniać ~VRB:ić #make
morela 2 apricot
skór|-ny 0 skin <skóra ~ADJ:ny
star|-o-|pol|-ski 7 Old Polish <polski ~CMP:compound #old||Polish
flaszka 1 bottle (of vodka) (informal)
potęg|-ować 12 to intensify; (się) to grow, to intensify <potęga =spotęgować ~VRB:ować
bież|-nia 36 running track; treadmill <bieg ~SFX:place
do-|równ|-ać 96 to equal, to match up to <równy =dorównywać #up to||(verb)
u-|śmiesz|-ek 25 smirk <uśmiech ~DIM:m
mrugać 16 to blink, to wink =mrugnąć
kichać 38 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
pop|kultur|-a 28 pop culture <kultura ~CMP:compound #pop|culture
bez-|załog|-owy 0 unmanned <załoga ~ADJ:owy #without|crew
u-|publ|-iczn|-ić 37 to make public <publiczny =upubliczniać ~VRB:ić #make
nienaruszony 30 intact, untouched <naruszyć
hojny 6 generous
kontr-|atak 13 counter-attack <atak #against|attack
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
bez-|barw|-ny 0 colourless <barwa ~ADJ:ny #without|colour
hipermarket 9 hypermarket
u-|ogól|-n|-ić 37 to generalise <ogólny =uogólniać ~VRB:ić #make
antropolog 589 anthropologist <antropologia
playlista 194 playlist
ustaw|-o-|daw|-stwo 14 legislation <ustawa ~CMP:compound #law||give
plazma 5 plasma
paździer|-nik|-owy 0 October <październik ~ADJ:owy
s-|kład|-nia 36 syntax <składać #together|put|(noun)
mamut 215 mammoth
wy-|dal|-ać 39 to expel; to excrete <wydalić =wydalić ~ASP:ipf #out|far|(verb)
galicyjski 7 Galician
zaczepiać 10 to hook, catch (on); to accost =zaczepić
butla 2 gas cylinder; large bottle
prze-|winąć 164 to rewind, to scroll; to change (a baby) <wić =przewijać #over again
prze-|łyk 13 gullet, oesophagus <łykać #through|swallow
o-|włos|-iony 30 hairy <włos #all over|hair
szkod|-liw|-ość 8 harmfulness <szkodliwy ~SFX:osc
siostrz|-enica 26 niece (a sister’s daughter) <siostra #sister|daughter of
roz-|rastać 16 (się) to grow, to spread <rozrosnąć =rozrosnąć ~ASP:ipf
układ|-anka 1 jigsaw puzzle <układać ~NOM:ek
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
kompresja 2 compression
aula 2 assembly hall
laik 17 layman
dziedziczny 0 hereditary
refleks 4 reflexes; glint, highlight
tele|turniej 68 quiz show (on TV) <turniej ~CMP:compound #TV|tournament
ciarka 1 (ciarki) shivers, goose pimples
z-|ryw 4 burst, spurt; uprising #off|tear
wy-|strzał 48 shot, bang (of a gun) <strzał #out|shot
hiena 5 hyena
kop|-iec 118 mound <kopać #dig|thing
blondyn 49 blond man
sol|-ista 41 soloist <solo ~INTL:ista
wy-|bran|-iec 153 the chosen one <wybrać ~SFX:agent
rentgenowski 7 X-ray <rentgen
przedsionek 20 vestibule, porch
wrzask 13 scream, yell
rycz|-eć 146 to roar; to bawl <ryk #|(verb)
kościół|-ek 20 little church <kościół ~DIM:m #church|little
motyl|-ek 110 little butterfly; butterfly (a swimming stroke) <motyl ~DIM:m
prze-|śledz|-ić 189 to trace, to follow through <śledzić #through
wy-|druk 13 printout <druk #out|print
wy-|trzyma|-ły 151 tough, durable <wytrzymać #||…-ed
wy-|rocz|-nia 36 oracle <wyrok ~SFX:place #out|pronounce
eucharystia 2 the Eucharist
bufet 9 buffet, snack bar
mal|-usz|-ek 82 little one, tot <maluch ~DIM:m
obroża 161 (dog) collar
plener|-owy 0 open-air <plener ~ADJ:owy
gitar|-owy 0 guitar <gitara ~ADJ:owy
negatyw 4 negative (in photography)
namiot|-owy 0 tent, for tents <namiot ~ADJ:owy
drwić 363 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 1 freezer <zamrażać ~SFX:tool
bicz 599 whip <bić
od-|mien|-n|-ość 8 otherness, difference <odmienny ~SFX:osc
ciał|-ko 51 little body; corpuscle <ciało ~DIM:fn
trunek 25 drink (alcoholic)
satysfakcjon|-ujący 19 satisfying <satysfakcjonować ~PART:acy
prze-|giąć 407 to go too far (informal); to bend <giąć =przeginać #too much
bajzel 421 mess (informal)
pośmiewisko 65 laughing stock <śmiać
salut 9 salute
pierw|-o-|wzór 74 original, prototype <wzór ~CMP:compound #first||pattern
karawana 5 caravan (of camels), convoy
traw|-ka 1 weed, grass (cannabis) (informal) <trawa ~DIM:fn
ster|-ownik 18 driver (software); controller <sterować ~SFX:nik
śmigać 23 to dart, to whizz =śmignąć
czesne 446 tuition fee
ir-|racj|-onalny 0 irrational <racjonalny #not|reason
imbir 29 ginger
drwal 87 woodcutter, lumberjack
siat|-k|-ar|-ski 7 volleyball <siatkarz ~ADJ:ski
sprężyna 5 spring (a coil)
ws-|pin|-aczk|-owy 0 climbing <wspinaczka ~ADJ:owy
nie-|fortun|-ny 0 unfortunate, ill-judged ~ADJ:ny #not|luck
slumsy 80 slums
wy-|kąp|-ać 187 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 19 striking <uderzać ~PART:acy
rachu|-ba 5 calculation, count <rachunek ~SFX:ba #count|(noun)
nie-|długi 242 short, not long <długi ~ADJ:neg
liz|-ak 18 lollipop <lizać #|thing
rabunek 25 robbery
do-|piln|-ować 89 to see to it, to make sure (it gets done) <pilnować #done
sposobn|-ość 8 opportunity <sposób ~SFX:osc
pasywny 6 passive
tunezyj|-ski 7 Tunisian <Tunezja ~ADJ:ski
dietet|-yk 17 dietitian <dieta #|one who
rzecz|-ny 0 river <rzeka ~ADJ:ny
myl|-ny 0 wrong, mistaken <mylić ~ADJ:ny
saski 7 Saxon
płyt|-owy 0 record (as in record company) <płyta ~ADJ:owy
pieter 333 fright (informal; only in: mieć pietra, to be scared stiff)
pod-|niec|-enie 3 excitement, arousal <podniecić ~NOM:vn
oscylować 125 to oscillate, to hover (around: wokół)
Gabriel|-a 2 a woman’s name <Gabriel
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
klin 72 wedge; hair of the dog (a drink against a hangover, informal)
nominalny 0 nominal, face (as in face value)
czas|-o-|chłon|-ny 0 time-consuming <czas ~CMP:compound #time||absorb
za-|ocz|-ny 0 part-time, at weekends (of studies); in absentia (of a judgment) <oko ~ADJ:ny #behind|eye
amin|-o-|kwas 4 amino acid <kwas ~CMP:compound #amine||acid
rozbój 111 robbery
nadzienie 3 filling, stuffing
u-|czu|-l|-enie 3 allergy <uczulić ~NOM:vn
po-|kłócić 290 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
Bratysława 122 Bratislava
mandarynka 1 mandarin, tangerine
leszcz 264 bream; loser (slang)
przed-|termin|-owy 0 early, ahead of schedule <termin ~ADJ:owy #before|deadline
wy-|czerpać 135 to exhaust, to use up; (się) to run out, to be used up <czerpać =wyczerpywać #to the end
zacisnąć 172 to tighten, clench =zaciskać
przed-|staw|-iciel|-stwo 14 agency, representation <przedstawiciel ~SFX:stwo
siostrz|-any 0 sister, sisterly <siostra #|(adjective)
metropolit|-alny 0 metropolitan <metropolia ~INTL:alny
teolog 386 theologian <teologia
doktor|-an|-cki 7 PhD, doctoral <doktorant ~ADJ:ski
in-|scen|-izacja 2 staging; re-enactment <scena #into|stage
po-|szy|-cie 40 covering; undergrowth <szyć ~NOM:vn #over|sew
egzekuc|-yjny 0 debt-recovery, enforcement <egzekucja ~INTL:yjny
wy-|kład|-nia 36 interpretation (of the law) <wykładać #out|lay|(noun)
z-|bankrut|-ować 56 to go bankrupt <bankrutować =bankrutować #done
osobliwy 45 peculiar
grab|-ież 92 plunder, looting <grabić #plunder|(noun)
szyj|-ny 0 neck, cervical <szyja ~ADJ:ny
za-|win|-ić 291 to be at fault, to be to blame <wina #(faded)||(verb)
par|-ka 1 couple (informal); parka (coat) <para ~DIM:fn
rekrut 35 recruit
interpunkcja 2 punctuation
nokaut 9 knockout
dent|-yst|-yczny 0 dental <dentysta ~INTL:yczny
posag 13 dowry
strugać 38 to whittle; to peel
srogi 559 severe, stern
namiestnik 17 governor (of a province)
przypał 48 trouble, embarrassment (slang)
o-|strzelać 34 to fire at, to shell <strzelać #all over
pościelić 188 to make (a bed) =ścielić
gnoj|-ek 82 little shit (offensive) <gnój ~DIM:m
wy-|ją|-t|-k|-ow|-ość 8 uniqueness <wyjątkowy ~SFX:osc
slajd 31 slide (in a presentation)
dyrygent 35 conductor (of an orchestra)
z-|manipulować 11 to manipulate <manipulować =manipulować ~ASP:pf
roz-|pęd 31 momentum, run-up <pęd #starting|rush
s-|pływ 4 canoe trip (down a river); outflow #down|flow
meteor 29 meteor
płyn|-n|-ość 8 fluency; liquidity <płynny ~SFX:osc
niewiasta 812 woman (old-fashioned)
licencja|-cki 7 bachelor’s (of a degree) <licencjat ~ADJ:ski
po-|dłuż|-ny 0 oblong, lengthwise <długi ~ADJ:ny #along|long
bez-|warunk|-owy 0 unconditional <warunek ~ADJ:owy #without|condition
prze-|platać 10 to interweave; (się) to alternate <przepleść =przepleść ~ASP:ipf
stylist|-ycz|-ny 0 stylistic <stylistyka ~ADJ:ny
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
po-|mysł|-ow|-ość 8 inventiveness <pomysłowy ~SFX:osc
od-|śwież|-ać 208 to refresh, freshen up <odświeżyć =odświeżyć ~ASP:ipf #||keep …ing
opium 52 opium
po-|wódz|-two 14 legal action, claim (in court) <powód ~SFX:stwo
mal|-ec 498 little boy, small child <mały ~SFX:agent
niedoskonałość 8 imperfection <doskonały
kartofel 163 potato (regional)
wy-|kop|-alisko 65 (wykopaliska) archaeological dig, finds <kopać #out|dig
z-|rozpacz|-ony 30 desperate, in despair <rozpacz #(faded)|despair|(adjective)
pod-|ręcz|-ny 0 hand (as in hand luggage), handy <ręka ~ADJ:ny #by|hand
urzęd|-nicz|-y 19 clerical, civil-service <urzędnik
raport|-ować 60 to report <raport =zaraportować ~VRB:ować
u-|by|-tek 25 loss; cavity (in a tooth) <być ~NOM:ek #away|be
dowcip|-ny 6 witty <dowcip ~ADJ:ny
franciszk|-anin 211 Franciscan (friar) <Franciszek #Francis|follower of
pustkowie 73 wilderness, wasteland <pusty
za-|piek|-anka 1 casserole; toasted baguette with mushrooms and cheese <piec ~NOM:ek #over|bake
czkawka 1 hiccups
gniew|-ać 23 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
ruch|-liwy 45 busy (of a street); lively <ruch ~ADJ:liwy
wibr|-ator 43 vibrator <wibrować #|thing that
Andersen 62 Andersen (a surname)
s-|kłamać 226 to lie, tell lies <kłamać =kłamać ~ASP:pf
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
wejrzenie 3 look, glance (old word; od pierwszego wejrzenia: at first sight)
po-|niż|-yć 15 to humiliate <niski =poniżać ~VRB:ić #make|low|make
stymul|-acja 2 stimulation <stymulować ~INTL:cja
u-|bez-|piecz|-yciel 87 insurer <ubezpieczyć ~SFX:agent
pod-|palać 39 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
s-|powol|-n|-ić 37 to slow down <powolny =spowalniać ~VRB:ić #make
smuga 59 streak, trail
cywilizac|-yjny 0 of civilisation <cywilizacja ~INTL:yjny
roze-|zna|-nie 3 knowledge (of how things stand) <rozeznać ~NOM:vn
klacz 92 mare
klima 5 air conditioning (informal)
padacz|-ka 1 epilepsy <padać ~NOM:ek
smacz|-ek 25 flavour, piquant detail <smak ~DIM:m
psychiatr|-yk 491 loony bin, psychiatric hospital (informal) <psychiatra #|thing
roz-|pierdalać 23 to smash up, to wreck (vulgar) <rozpierdolić =rozpierdolić ~ASP:ipf
metal|-iczny 0 metallic <metal ~INTL:yczny
stabil|-izować 12 to stabilise; (się) to settle, to become stable <stabilny =ustabilizować ~VRB:ować
na-|zew|-nictwo 14 naming, nomenclature <nazwa ~SFX:stwo
improwiz|-acja 2 improvisation <improwizować ~INTL:cja
akord 31 chord; piecework
żur|-ek 25 sour rye soup <żur ~DIM:m
Austral|-ijczyk 17 Australian (a man) <Australia ~SFX:inhab
u-|praw|-ny 0 arable, cultivated <uprawa ~ADJ:ny
nieudoln|-ość 8 incompetence <nieudolny ~SFX:osc
bośnia|-cki 7 Bosnian <Bośnia ~ADJ:ski
wstręt|-ny 6 disgusting, nasty <wstręt ~ADJ:ny
kartoteka 24 card index, file <karta
skorup|-ka 1 shell (of an egg) <skorupa ~DIM:fn
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
temperament 9 temperament
płukać 875 to rinse =wypłukać
wy-|ssać 143 to suck out <ssać =wysysać
klarowny 6 clear, lucid
internować 90 to intern
ob-|cis|-ły 388 tight-fitting #all around|press|…-ed
nowicjusz 33 beginner; novice
kotl|-ina 5 valley, basin (between mountains) <kocioł #kettle|(noun)
dekolt 9 low neckline; cleavage
soda 107 soda; (soda oczyszczona) baking soda
produkt|-ywn|-ość 8 productivity <produktywny ~SFX:osc
róż|-any 0 rose <róża #|(adjective)
mil|-owy 0 mile-long; (kamień milowy) milestone <mila ~ADJ:owy
płuc|-ny 0 lung, pulmonary <płuco ~ADJ:ny
po-|bieg|-ać 64 to run for a while, go for a run <biegać #for a while||(verb)
Szkot 35 Scot, Scotsman <Szkocja
Himalaje 244 the Himalayas
s-|kraj|-n|-ość 8 extreme <skrajny ~SFX:osc
rower|-ek 324 little bike; exercise bike <rower ~DIM:m #bicycle|little
lot|-ny 6 volatile; quick-witted; mobile (of a patrol) <lot ~ADJ:ny
wz-|rusz|-enie 3 emotion, being moved <wzruszyć ~NOM:vn
nędz|-ny 6 miserable, wretched <nędza ~ADJ:ny
migrena 5 migraine
za-|nie-|db|-ywać 126 to neglect <zaniedbać =zaniedbać ~ASP:ipf
nudności 502 nausea <nudzić
kłos 72 ear (of corn)
do-|żyn|-ki 129 harvest festival #to the end|reap
kuter 214 fishing boat, cutter
regaty 93 regatta
sanepid 31 the public health inspectorate (informal)
praw|-o-|daw|-stwo 14 legislation <prawo ~CMP:compound #law||give
integrować 12 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
obcz|-yzna 117 foreign parts, exile <obcy
z-|wiast|-ować 47 to herald, to announce <wieść #(faded)|news
koncert|-ować 47 to give concerts <koncert ~VRB:ować
manekin 167 dummy, mannequin
u-|dekorować 11 to decorate <dekorować =dekorować ~ASP:pf
binarny 0 binary
hazard|-owy 0 gambling <hazard ~ADJ:owy
agent|-ura 28 network of (foreign) agents <agent #|-ure
za-|tuszować 11 to cover up, to hush up <tuszować =tuszować #over
hut|-niczy 19 steel, metallurgical <huta #|(adjective)
borówka 1 blueberry; lingonberry
prałat 903 monsignor, prelate
przy-|sporz|-yć 925 to bring, to cause (somebody trouble, joy: DAT GEN) =przysparzać #extra|plenty|(verb)
wice-|marszałek 82 deputy speaker (of parliament) <marszałek #deputy|speaker
walkower 341 walkover, win by default
pasjonat 35 enthusiast <pasja
sierp|-ni|-owy 0 August <sierpień ~ADJ:owy
kraj|-o-|znaw|-czy 19 sightseeing, touring <kraj ~CMP:compound #country||know
jasn|-o-|widz 106 clairvoyant <jasny ~CMP:compound #clear||see
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
blog|-ować 47 to blog <blog ~VRB:ować
za-|gęśc|-ić 99 to thicken <gęsty =zagęszczać ~VRB:ić #make
drań 459 scoundrel, rascal
mas|-ować 12 to massage <masaż =wymasować #massage|(verb)
prze-|drz|-eć 285 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głup|-iać 38 (się) to fool around <wygłupić =wygłupić ~ASP:ipf #||keep …ing
mierny 6 mediocre, poor
reklam|-ówka 1 plastic carrier bag; advert <reklama
przy-|podobać 96 (się) to ingratiate oneself (with: DAT) <podobać #to
wy-|ruch|-ać 34 to screw, to have sex with (vulgar); to cheat, to con (vulgar) <ruchać =ruchać #done
wpychać 39 to push in, stuff in; (się) to push in, to jump the queue =wepchnąć
teraź|-n|-iejszy 152 present, current <teraz #||of …
za-|rost 79 facial hair <zarosnąć #over|grow
zadzierać 22 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 19 exciting, thrilling <emocjonować ~PART:acy #emotion
od-|chudz|-anie 3 slimming, losing weight <chudy #away|thin
kryptonim 4 code name
z-|nie-|sław|-ienie 3 defamation, slander <zniesławić ~NOM:vn
u-|mniejsz|-ać 22 to diminish, to belittle #make|smaller|(verb)
aromat|-yczny 0 aromatic <aromat ~INTL:yczny
ide|-owy 0 ideological; principled <idea ~ADJ:owy
oręż 57 arms, weapon (literary)
kooperacja 2 cooperation
motywac|-yjny 0 motivational; (list motywacyjny) cover letter <motywacja ~INTL:yjny
jaskółka 1 swallow (bird)
trzeźw|-ość 8 sobriety <trzeźwy ~SFX:osc
poufn|-ość 8 confidentiality <poufny ~SFX:osc
rzymsk|-o-|katolic|-ki 7 Roman Catholic <katolicki ~CMP:compound #Roman||Catholic|of …
restrykcja 2 restriction
za-|słynąć 204 to become famous (for: INS, z) <słynąć =słynąć #starting
zaciskać 16 to tighten, clench =zacisnąć
riposta 194 retort, comeback
resort|-owy 0 ministerial, departmental <resort ~ADJ:owy
nakłaniać 39 to persuade, induce =nakłonić
wigil|-ijny 0 Christmas Eve <wigilia ~INTL:yjny
za-|puścić 99 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
kwarta 21 quarter (in basketball); quart
forsować 12 to push, to force through; (się) to strain oneself
prasować 60 to iron =wyprasować
we-|drzeć 1053 (się) to force one’s way in <drzeć =wdzierać #into
położna 209 midwife
mumia 2 mummy (embalmed)
prze-|targ|-owy 0 tender; (karta przetargowa) bargaining chip <przetarg ~ADJ:owy
zającz|-ek 110 bunny, little hare <zając ~DIM:m
dworc|-owy 0 station <dworzec ~ADJ:owy
tartak 13 sawmill <trzeć
drabin|-ka 1 small ladder; (tournament) bracket <drabina ~DIM:fn
czap|-eczka 1 little cap <czapka ~DIM:fn
amfiteatr 29 amphitheatre, open-air theatre <teatr
werset 9 verse (of the Bible)
oralny 0 oral (as in oral sex)
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
cyklon 4 cyclone
pożerać 10 to devour =pożreć
asfalt|-owy 0 asphalt <asfalt ~ADJ:owy
za-|barw|-ienie 3 colouring, tint <barwa #over||(noun)
aktyw|-ist|-ka 1 activist (a woman) <aktywista ~SFX:fem
lemoniada 32 lemonade
Gaza 122 Gaza (Strefa Gazy: the Gaza Strip)
po-|myśl|-ny 6 favourable, successful <myśl ~ADJ:ny #according to|thought
o-|podatk|-ować 11 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
za-|tracić 69 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <tracić =zatracać #lost in it
fermentacja 2 fermentation
gofr 474 waffle
ucz|-el|-ni|-any 0 university <uczelnia #|||(adjective)
wy-|kańcz|-ać 10 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf #||keep …ing
mecz|-owy 0 match <mecz ~ADJ:owy
szubienica 26 gallows
roz-|rod|-czy 19 reproductive #(faded)|birth|(adjective)
syren|-ka 1 little mermaid <syrena ~DIM:fn
do-|raź|-ny 0 ad hoc, short-term <raz ~ADJ:ny #to|time
motel 66 motel
blog|-owy 0 blog <blog ~ADJ:owy
fund|-ator 27 founder, donor <fundować #|one who
alpej|-ski 7 Alpine <Alpy ~ADJ:ski
narc|-iarz 33 skier <narta ~SFX:arz
s-|krzyw|-ić 42 to bend, to make crooked; (się) to pull a face, to wince <krzywić =krzywić #done
błot|-ny 0 mud, muddy <błoto ~ADJ:ny
z-|wy-|miot|-ować 89 to vomit <wymiotować =wymiotować ~ASP:pf
aptek|-arz 33 pharmacist <apteka ~SFX:arz
cytadela 83 citadel
rynna 245 gutter (on a roof)
szelki 129 braces (for trousers); harness (for a dog)
cen|-owy 0 price <cena ~ADJ:owy
nie-|wol|-nic|-a 26 slave (a woman) <niewolnik
stempel 163 stamp, rubber stamp
wiata 21 bus shelter, open-sided shelter
birmański 7 Burmese
rejestr|-ator 43 recorder; (rejestrator jazdy) dashcam <rejestrować #|thing that
wędkar|-ski 7 angling, fishing <wędkarz ~ADJ:ski
atelier 52 studio
kiwi 52 kiwi fruit
roz-|wiać 156 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) <wiać =rozwiewać #apart
jawn|-ość 8 openness, transparency <jawny ~SFX:osc
konsultować 12 to consult; (się) to ask the advice, to talk it over (with: z) =skonsultować
cyfer|-ka 1 figure, digit <cyfra ~DIM:fn
wędr|-owiec 1056 wanderer <wędrować ~SFX:agent
za-|szyfr|-ować 11 to encrypt <szyfrować =szyfrować #done
odosobnienie 3 isolation, seclusion
rod|-o-|wód 86 pedigree, origins <ród ~CMP:compound #family||lead
współ-|istni|-eć 562 to coexist <istnieć #together|exist|(verb)
rozkosz|-ować 105 (się) to delight in, to revel in <rozkosz ~VRB:ować
inicjować 12 to initiate, to start =zainicjować
młodz|-ież|-ówka 1 youth team, youth wing (informal) <młodzież
przed-|szkol|-ak 910 nursery-school child <przedszkole ~SFX:agent
skarpa 5 embankment, escarpment
bez-|partyj|-ny 0 non-party, belonging to no party <partia ~ADJ:ny #without|party
literat 35 man of letters, writer
skaut 35 scout
za-|przysięż|-enie 3 swearing-in <przysięga #(faded)|oath|(noun)
wy-|kreślić 50 to cross out; to plot <kreślić =wykreślać #out
cholesterol 66 cholesterol
rodzicielstwo 14 parenthood <rodzic
z-|remis|-ować 56 to draw (a match) <remisować =remisować #done
sedan 296 saloon car
rym|-ować 90 to rhyme; (się) to rhyme (with: z) <rym ~VRB:ować
z-|de-|mask|-ować 11 to unmask, to expose <maska ~VRB:ować #done|un-|mask
popychać 10 to push, jostle =popchnąć
ambona 5 pulpit
ogóln|-o-|dostęp|-ny 0 open to everyone, publicly available <dostępny ~CMP:compound #general||access
wazon 4 vase
zadyma 5 brawl, commotion (informal)
anty-|komunist|-yczny 0 anti-communist <komunistyczny ~INTL:yczny #against|communist
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
krótk|-o-|termin|-owy 0 short-term <termin ~CMP:compound #short||term
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 259 broad beans
tyran|-ia 2 tyranny <tyran #|(noun)
gluten 4 gluten
wy-|biór|-czy 19 selective <wybierać #out|take|(adjective)
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
metod|-yka 24 methodology <metoda ~INTL:yka
feta 21 feta (cheese); celebration
o-|śmiel|-ić 188 to encourage, to make bold; (się) to dare <śmiały =ośmielać ~VRB:ić #make
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
pstrąg 55 trout
po-|świadcz|-yć 15 to certify, to attest <świadczyć =poświadczać #done
zbaw|-ca 46 saviour <zbawić ~SFX:agent
materiał|-owy 0 material; cloth <materiał ~ADJ:owy
za-|demonstrować 11 to demonstrate <demonstrować =demonstrować ~ASP:pf
anty-|koncepc|-yjny 0 contraceptive <antykoncepcja ~INTL:yjny
saksofon 4 saxophone
wice-|szef 62 deputy head <szef #deputy|boss
miotacz 57 (miotacz ognia) flame-thrower
za-|fundować 577 to treat (somebody to: DAT ACC); to fund <fundować =fundować #done
na-|biał 48 dairy products and eggs <biały #(faded)|white
słuch|-owy 0 hearing, auditory <słuch ~ADJ:owy
szwadron 4 squadron (of cavalry); (szwadron śmierci) death squad
po-|pytać 64 to ask around <pytać #one by one
tampon 4 tampon
stryj 100 uncle (father’s brother)
jaj|-eczko 51 little egg <jajko ~DIM:fn
macierzyństwo 14 motherhood
s-|kopać 135 to kick, to give a kicking; to dig over; to botch (informal) <kopać #done
za-|głęb|-iać 22 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <zagłębić =zagłębić ~ASP:ipf #||keep …ing
jałowy 0 sterile, barren; futile
przepustowość 8 capacity, throughput
tor|-owisko 65 track bed, tramway <tor ~SFX:isko
bufor 297 buffer
kataklizm 4 cataclysm, disaster
wy-|tchn|-ienie 3 respite, breather #out|breathe|(noun)
roz-|dziel|-czy 19 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 10 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 15 to demolish, pull down <burzyć =wyburzać #to the end
awangarda 32 the avant-garde
bukmacher 27 bookmaker
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
metka 1 label, tag (on clothes)
parcela 83 plot (of land)
bohater|-stwo 14 heroism <bohater ~SFX:stwo
melon 167 melon
boks|-er|-ki 129 boxer shorts <bokser #boxing|one who|(things)
kongresmen 49 congressman <kongres
partyzant|-ka 1 guerrilla warfare; partisan (a woman) <partyzant ~SFX:fem
do-|staw|-czy 19 delivery (as in delivery van) <dostawa #||(adjective)
nieposłuszeństwo 14 disobedience <posłuszny
s-|precyzować 11 to specify, to state exactly <precyzować =precyzować #done
niezauważony 30 unnoticed <zauważyć
pieprz|-owy 0 pepper <pieprz ~ADJ:owy
chc|-iwy 45 greedy <chcieć #|(adjective)
symulować 12 to simulate; to pretend to be ill
rekrutować 12 to recruit =zrekrutować
mis|-eczka 1 small bowl; cup (of a bra) <miska ~DIM:fn
reprezentatywny 0 representative (of a sample)
badziewie 73 junk, rubbish (informal)
szpak 55 starling
pietruszka 1 parsley; parsley root
katechizm 4 catechism
kundel 378 mongrel
o-|świadcz|-yny 93 proposal (of marriage) <oświadczyć #||(noun)
blender 43 blender
celtycki 7 Celtic
o-|procent|-owanie 3 interest rate <procent #(faded)|per cent
prze-|kierować 11 to redirect <kierować =przekierowywać #over
fiasko 65 fiasco
jede|-na-|-st|-ka 1 eleven; penalty (in football) <jedenaście #|||thing
euro|parlament 9 the European Parliament (informal) <parlament ~CMP:compound #European|parliament
połknąć 95 to swallow =połykać
cel|-nik 17 customs officer <cło ~SFX:nik
nie-|zdoln|-ość 8 inability, incapacity <zdolny ~SFX:osc
wariat|-ka 1 madwoman <wariat ~SFX:fem
manufaktura 28 workshop, manufactory
progresja 2 progression
bajer 29 gimmick; smooth talk (informal)
nie-|zrozum|-ienie 3 lack of understanding <zrozumieć ~NOM:vn
tomografia 2 CT scan, tomography
przy-|wodz|-ić 233 (przywodzić na myśl) to bring to mind #to|lead|(verb)
horda 32 horde
ocz|-ny 0 eye, optic <oko ~ADJ:ny
modła 312 manner, fashion (na … modłę)
boks|-er|-ski 7 boxing <bokser ~ADJ:ski
wy-|giąć 407 to bend (out of shape); (się) to bend, to get bent <giąć =wyginać #out
migdał 48 almond
gąsienica 26 caterpillar
s-|pieprz|-ać 23 to run off, to clear off (crude) <spieprzyć =spieprzyć ~ASP:ipf #||keep …ing
posiąść 404 to acquire, come to possess (bookish)
kalendarium 61 timeline, calendar of events
magazyn|-owy 0 storage, warehouse <magazyn ~ADJ:owy
tęp|-ić 1018 to stamp out, to fight (pests, faults); to blunt <tępy ~VRB:ić
żen|-ić 1155 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 10 to commission, to assign, to order (work) <zlecić =zlecić
prze-|reklam|-owany 0 overhyped, overrated <reklama #too much|advertise
czas|-o-|przestrzeń 123 space-time <przestrzeń ~CMP:compound #time||space
opętać 34 to possess (of a demon, an idea)
okien|-ny 0 window <okno ~ADJ:ny
parz|-yć 94 to burn, to scald; to brew <para =oparzyć #steam|(verb)
geodezja 2 surveying, geodesy
rutyn|-owy 0 routine <rutyna ~ADJ:owy
agonia 2 death throes, the last moments before death
stagnacja 2 stagnation
ikon|-ka 1 icon (small) <ikona ~DIM:fn
patent|-owy 0 patent <patent ~ADJ:owy
ekstradycja 2 extradition
win|-o-|rośl 267 grapevine <wino ~CMP:compound #wine||plant
sortować 12 to sort =posortować
bab|-ski 7 women’s, girly (informal) <baba ~ADJ:ski
przy-|lot 9 arrival (by air) <przylecieć ~NOM:zero
Japon|-ka 1 Japanese (woman) <Japończyk ~SFX:fem
prze-|sil|-enie 3 solstice; turning point, crisis #over|strength|(noun)
platyn|-owy 0 platinum <platyna ~ADJ:owy
wyimaginowany 0 imaginary
defensywa 5 the defensive, defence
milicj|-ant 35 militiaman (policeman in communist Poland) <milicja #|one who
u-|pust 79 discount; (dać upust) to give vent (to: DAT) #away|let
pop|-owy 0 pop (of music) <pop ~ADJ:owy
geo|polit|-yczny 0 geopolitical <polityczny ~CMP:compound #earth|politics
licho 278 evil spirit, devil
licenc|-yjny 0 licence, licensing <licencja ~INTL:yjny
dwu|stron|-ny 0 bilateral; double-sided <strona ~CMP:compound #two|side
prze-|ślicz|-ny 0 gorgeous, lovely <śliczny ~ADJ:ny #very|lovely
bałwan 70 snowman; blockhead
hardy 348 haughty, defiant
kafel 163 tile
na-|sil|-ić 50 to intensify; (się) to grow stronger, to get worse <siła =nasilać #make||(verb)
egzorc|-ysta 41 exorcist <egzorcyzm ~INTL:ista
dekorować 12 to decorate =udekorować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
siedemset 957 seven hundred
chronologia 2 chronology
s-|powal|-n|-iać 16 to slow down <spowolnić =spowolnić ~ASP:ipf #|||keep …ing
od-|stęp|-stwo 14 departure, deviation (from a rule: od) <odstąpić ~SFX:stwo #away|step
pod-|miej|-ski 7 suburban <miasto ~ADJ:ski #by|town
współ-|tworz|-yć 566 to create together, to co-found <tworzyć #together|create|(verb)
biathlon 4 biathlon
przezwisko 65 nickname (mostly unkind)
na-|tchn|-ienie 3 inspiration #into|breathe|(noun)
harcer|-stwo 14 scouting, the Scouts <harcerz ~SFX:stwo
numer|-yczny 0 numerical <numer ~INTL:yczny
ego|-ist|-yczny 0 selfish <egoista ~INTL:yczny
audiowizualny 0 audiovisual
kłuć 222 to prick, to sting; (się) to prick oneself =ukłuć
wy-|pędzić 53 to drive out, to expel <pędzić =wypędzać #out
bluźnierstwo 14 blasphemy
kultywować 12 to cultivate, to keep up (a tradition)
celibat 9 celibacy
bzdet 9 nonsense, trifle (informal)
dach|-owy 0 roof <dach ~ADJ:owy
granit 9 granite
anten|-owy 0 aerial; on-air (of time) <antena ~ADJ:owy
neuron 4 neuron
cebul|-ka 1 bulb; little onion <cebula ~DIM:fn
sporadyczny 0 sporadic, occasional
po-|mniej|-szy 152 minor, lesser <mniejszy #(faded)|less|of …
oś|-ka 852 small axle <oś ~DIM:fn
keczup 4 ketchup
serwetka 1 napkin
now|-o-|żyt|-ny 0 modern (from about 1500 on) <nowy ~CMP:compound #new||live
oboz|-owy 0 camp <obóz ~ADJ:owy
od-|pis 4 copy (of a document); tax write-off <pisać #off|write
krasnolud 195 dwarf (in fantasy)
goryl 279 gorilla
szach|-ownica 26 chessboard <szachy #|thing
obciach 77 embarrassment, cringe (informal)
prze-|chować 34 to store, to keep <chować =przechowywać #through|keep
teatrz|-yk 13 little theatre <teatr ~DIM:m
kunszt 9 artistry, craft
scener|-ia 2 scenery, setting <scena #|(noun)
pisk 13 squeal, squeak
rozpalać 39 to light (a fire) =rozpalić
prze-|brnąć 76 to wade through, to struggle through (przez) <brnąć #through
za-|prac|-ować 56 to earn, work for <pracować #gaining by it
pluszowy 0 plush (as in teddy bear)
ogier 136 stallion
praw|-o-|sław|-ie 73 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
zdumieć 1125 to astonish =zdumiewać
na-|jeb|-any 0 drunk, plastered (vulgar) <najebać ~PART:ny
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
podeszwa 263 sole (of a shoe)
dasz|-ek 300 peak (of a cap); small roof, canopy <dach ~DIM:m
wod|-nik 17 water sprite; (Wodnik) Aquarius <woda ~SFX:nik
kład|-ka 1 footbridge <kłaść ~NOM:ek
kajdany 93 shackles, chains
pod-|sekretarz 33 undersecretary <sekretarz #under|secretary
aptecz|-ka 1 first-aid kit <apteka ~DIM:fn
nadzor|-ca 46 overseer <nadzór ~SFX:agent
we-|jś|-ci|-ówka 1 ticket without a seat (in a theatre) <wejście
pikuś 505 (to mały pikuś) it’s nothing, it’s peanuts (informal)
zalecić 69 to recommend, to advise =zalecać
dysonans 177 dissonance
rygorystyczny 0 strict, rigorous <rygor
na-|praw|-czy 19 repair, recovery (as in recovery plan) <naprawa #||(adjective)
nie-|stabiln|-ość 8 instability <stabilny ~SFX:osc
podkład|-ka 1 pad, mat; washer <podkładać ~NOM:ek
po-|ślub|-ny 0 after the wedding (podróż poślubna: honeymoon) <ślub ~NPFX:time #after|wedding|of …
dyplom|-owy 0 degree (as in degree thesis) <dyplom ~ADJ:owy
omlet 9 omelette
maksyma 5 maxim
chmiel 436 hops
arystokracja 2 aristocracy
mól 799 clothes moth, food moth; (mól książkowy) bookworm
z-|dewastować 11 to vandalise, to wreck <dewastować =dewastować #done
bio|technologia 2 biotechnology <technologia ~CMP:compound #life|technology
krasnoludek 418 dwarf (in fairy tales)
wapien|-ny 0 limestone, lime <wapień ~ADJ:ny
konserwa 5 tin, tinned food
nie-|wierz|-ący 19 non-believing; (as a noun) non-believer <wierzyć ~PART:acy
test|-er 27 tester <test #|one who
królewicz 106 prince (a king’s son) <król
dyżur|-ny 0 on duty <dyżur ~ADJ:ny
z-|werbować 11 to recruit <werbować =werbować #done
nie-|znacz|-ny 0 slight <znaczny ~ADJ:neg
do-|ładować 11 to top up (a phone) <ładować =doładowywać #extra
na-|sad|-a 32 base (of a tail, a nose) #on|set
furora 28 sensation (zrobić furorę: to be a great success)
porażać 16 to paralyse, to shock (electricity) <porazić =porazić
radiofonia 2 (radio) broadcasting <radio
po-|dwórz|-e 103 yard, courtyard <dwór #by
kowboj 445 cowboy
węgl|-o-|wod|-an 4 carbohydrate <węgiel ~CMP:compound #carbon||water
tykać 63 to tick; to touch (GEN)
roz-|pędzić 53 to disperse (a crowd); (się) to pick up speed <pędzić =rozpędzać #apart
tenis|-ista 41 tennis player <tenis ~INTL:ista
marn|-o-|traw|-stwo 14 waste, squandering ~CMP:compound #waste||use up
krów|-ka 1 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 71 to jump up <skoczyć =podskakiwać #up
wy-|pas 4 grazing; (na wypasie) fancy, top of the range (slang) #out|graze
sensor 43 sensor
u-|czu|-l|-ony 30 allergic (to: na); sensitive <uczulić ~PART:ny
defekt 9 defect
implikować 294 to imply
wari|-ować 144 to go crazy, act crazy <wariat =zwariować ~VRB:ować #mad
za-|cisk 13 clamp, clip #shut|press
z-|dys-|kredyt|-ować 11 to discredit <dyskredytować =dyskredytować #done|not|credit
bosy 0 barefoot
paranormalny 0 paranormal
selekcjon|-er 27 coach of the national team <selekcja #|one who
prze-|chwyt|-ywać 84 to intercept, to seize <przechwycić =przechwycić ~ASP:ipf
o-|rzecz|-nictwo 14 case law, judgments <orzec ~SFX:stwo
lice|-alny 0 secondary-school <liceum ~INTL:alny
u-|wodz|-ić 147 to seduce <uwieść =uwieść ~ASP:ipf #away|lead|(verb)
wymknąć 76 (się) to slip out =wymykać
ostr|-ość 8 sharpness <ostry ~SFX:osc
anty-|rząd|-owy 0 anti-government <rządowy ~ADJ:owy #against|government
odgadnąć 286 to guess (rightly) =odgadywać
po-|krew|-ieństwo 14 kinship <pokrewny ~SFX:stwo
podołać 64 to cope (with: DAT), to manage
balsam 4 lotion, balm
przy-|cisnąć 172 to press (down, against) <cisnąć =przyciskać #onto
brzeg|-owy 0 coastal, shore <brzeg ~ADJ:owy
cał|-ości|-owy 0 comprehensive, overall <całość ~ADJ:owy
grzyb|-ek 373 little mushroom <grzyb ~DIM:m
eksmisja 2 eviction
prze-|sądz|-ić 252 to settle, to decide (the outcome) <sądzić =przesądzać #beforehand
noblista 41 Nobel prize winner
rozgrzewać 16 to warm (something) up; (się) to warm up =rozgrzać
miar|-ka 1 measuring cup or tape <miara ~DIM:fn
wy-|kuć 104 to learn by heart, cram (informal); to forge <kuć =kuć #to the end
konsolidacja 2 consolidation
lip|-owy 0 lime, linden <lipa ~ADJ:owy
upierdliwy 45 annoying, a pain (crude)
strzyk|-awka 1 syringe <strzykać ~SFX:tool #squirt|thing for
diaspora 28 diaspora
z-|gnić 154 to rot <gnić =gnić #done
klamra 293 buckle, clasp
manualny 0 manual
medal|-owy 0 medal <medal ~ADJ:owy
wy-|ciskać 39 to squeeze (out) <wycisnąć =wycisnąć ~ASP:ipf
chorągiew 344 banner, standard
przemycić 69 to smuggle =przemycać
ob-|rzuc|-ać 10 to pelt (with: INS) <obrzucić =obrzucić ~ASP:ipf #||keep …ing
przy-|tul|-ny 6 cosy <przytulić ~ADJ:ny
tajfun 4 typhoon
obłuda 32 hypocrisy
bura 28 telling-off (informal)
nacjonalizacja 2 nationalisation
secesyjny 0 Art Nouveau
burda 32 brawl
modli|-tew|-ny 0 prayer <modlitwa ~ADJ:ny
drapieżny 6 predatory
prze-|czekać 96 to wait out <czekać #through
nie-|pamięć 8 oblivion <pamięć ~ADJ:neg
macocha 137 stepmother
męcz|-arnia 36 torment <męczyć #torment|(noun)
bas|-owy 0 bass <bas ~ADJ:owy
decyd|-ent 35 decision-maker <decydować #|one who
rozwaga 59 careful thought, prudence
oszołom 49 crackpot, fanatic (informal)
flirt 9 flirting, flirtation
cappuccino 52 cappuccino
szczyt|-ny 6 noble (of a goal) <szczyt ~ADJ:ny
jaźń 123 self, ego
za-|adaptować 11 to adapt, to convert; (się) to adapt <adaptować =adaptować #done
wehikuł 48 vehicle; (wehikuł czasu) time machine
ewangelicki 7 Lutheran, Protestant
opa|-ctwo 14 abbey <opat ~SFX:stwo
u-|jedn|-o-|lic|-ić 69 to standardise, to unify <jednolity =ujednolicać ~VRB:ić #make
bez-|imien|-ny 0 nameless, anonymous <imię ~ADJ:ny #without|name
bąbelek 20 bubble
olimpij|-czyk 17 Olympic athlete, Olympian <olimpijski #|one who
nie-|tyk|-alny 0 untouchable ~INTL:alny #not|touch
marc|-owy 0 March <marzec ~ADJ:owy
homofob|-iczny 0 homophobic <homofobia ~INTL:yczny
lekc|-yjny 0 lesson, class <lekcja ~INTL:yjny
stożek 20 cone
zł|-o-|czyń|-ca 46 evildoer, criminal <czynić ~CMP:compound #evil||do
za-|legal|-izować 11 to legalise <legalny ~VRB:ować #make|legal
eksport|-owy 0 export <eksport ~ADJ:owy
migaw|-ka 1 shutter (of a camera); snapshot <migać ~NOM:ek
inter-|dyscyplin|-arny 0 interdisciplinary <dyscyplina ~INTL:alny #between|discipline
chrapać 346 to snore
o-|późn|-iać 10 to delay, to hold up; (się) to be delayed, to be running late <opóźnić =opóźnić ~ASP:ipf #||keep …ing
wstawiennictwo 14 intercession
za-|jezd|-nia 36 bus depot, tram depot ~SFX:place #to a place|ride
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
wian|-ek 20 wreath, garland <wieniec ~DIM:m
tkać 97 to weave =utkać
przeciw-|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~NPFX:degree #|sun|(adjective)
u-|nic|-estwić 37 to annihilate <nic =unicestwiać #make|nothing
za-|kłam|-any 0 hypocritical, false <kłamać ~PART:ny #(faded)|lie|…-ed
moderacja 2 moderation (of a forum)
futbol|-owy 0 football <futbol ~ADJ:owy
o-|kalecz|-yć 15 to mutilate, to maim <kaleka =okaleczać #make||(verb)
pediatra 392 paediatrician
broszka 1 brooch
prze-|pych|-anka 1 (przepychanki) scuffle; wrangling <przepychać ~NOM:ek
serwis|-owy 0 service, maintenance <serwis ~ADJ:owy
zawładnąć 95 to take possession (of)
parszywy 45 rotten, lousy
kler|-yk 17 seminarian <kler #|one who
spraw|-o-|zdaw|-ca 46 commentator; rapporteur ~CMP:compound #affair||give
pra|-ski 7 of Prague; of Praga (a part of Warsaw) <Praga ~ADJ:ski
dzban|-ek 20 jug, pot (for tea or coffee) <dzban ~DIM:m
imać 75 (się) to take up, to try one’s hand (at: GEN)
chlew 258 pigsty; (figurative) mess
traumat|-yczny 0 traumatic <trauma ~INTL:yczny
archaiczny 0 archaic
wolontariusz|-ka 1 volunteer (a woman) <wolontariusz ~SFX:fem
zamarzać 16 to freeze (over) =zamarznąć
lot|-nisk|-owiec 118 aircraft carrier <lotnisko
demografia 2 demography
zięba 5 chaffinch
ham|-ulc|-owy 0 brake <hamulec ~ADJ:owy
zmora 207 nightmare, bane
laktoza 5 lactose
korupc|-yjny 0 corruption <korupcja ~INTL:yjny
barbarzyń|-stwo 14 barbarity <barbarzyńca ~SFX:stwo
z|martwych|w-|stać 406 to rise from the dead <wstać #from|the dead|up|stand
renoma 5 renown, good name
obrządek 25 rite (of a church), ritual
zarażać 16 to infect; (się) to catch (an illness) <zarazić =zarazić
romant|-yk 17 romantic; Romantic (poet) <romantyzm #|one who
wulkan|-iczny 0 volcanic <wulkan ~INTL:yczny
ćpać 63 to take drugs (informal)
rod|-owity 67 native, born and bred <rodowy #birth, kin|(adjective)
wyszehradzki 7 Visegrád (as in the Visegrád Group)
dorsz 201 cod
krzyż|-ac|-ki 7 of the Teutonic Knights <Krzyżak ~ADJ:ski #cross|one who|of …
cmentar|-ny 0 cemetery <cmentarz ~ADJ:ny
siostrzyczka 1 little sister <siostra
malow|-niczy 19 picturesque <malować #|(adjective)
antychryst 419 the Antichrist
ponton 4 inflatable boat, dinghy
kolba 5 butt (of a rifle); cob (of maize); flask
śmiertel|-nik 17 mortal (a human being) <śmiertelny ~SFX:nik
agres|-or 27 aggressor <agresja #|one who
osłonić 389 to shield =osłaniać
współ-|właściciel 87 co-owner <właściciel #together|owner
jod 31 iodine
amfetamina 5 amphetamine
po-|kusić 400 (się) to venture (o) <kusić #(faded)
wy-|przedać 523 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 10 to raise, to increase; (się) to rise, to go up <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szaniec 186 rampart, earthwork
hurt|-ownia 36 wholesaler’s, cash and carry <hurt ~SFX:place
kacz|-y 19 duck’s <kaczka
piecza 161 care, custody; (piecza zastępcza) foster care
u-|dręk|-a 24 torment #(faded)|torment
zaraźliwy 45 contagious
mielić 235 to grind, to mince =zmielić
na-|wad|-niać 10 to irrigate; to hydrate; (się) to drink enough <nawodnić =nawodnić ~ASP:ipf #full|water|keep …ing
smerf 70 Smurf
powinn|-ość 8 duty, obligation <powinien ~SFX:osc
wz-|ruszać 16 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
kukurydzi|-any 0 corn, maize <kukurydza #|(adjective)
oznajmiać 124 to announce, declare =oznajmić
wy-|ginąć 165 to die out, become extinct <ginąć #to the end
narcyz 178 daffodil, narcissus; narcissist
rękojeść 8 handle, hilt
maszyn|-ista 41 train driver <maszyna ~INTL:ista
pod-|szy|-wać 16 to line (a garment); (się) to pass oneself off as (somebody: pod) <podszyć =podszyć ~ASP:ipf #under|sew|keep …ing
renesans|-owy 0 Renaissance <renesans ~ADJ:owy
piór|-ko 51 little feather <pióro ~DIM:fn
numer|-acja 2 numbering <numer ~INTL:cja
niuans 177 nuance
szew|-c 1004 shoemaker <szyć #sew|one who
rotmistrz 106 cavalry captain <mistrz
należ|-n|-ość 8 amount due <należny ~SFX:osc
meteorologiczny 0 meteorological
gwiazd|-or 27 star (a man) <gwiazda #|one who
badminton 70 badminton
skrzat 484 elf, goblin; toddler
sklep|-ienie 3 vault, vaulted ceiling #vault|(noun)
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 154 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
facebookowy 0 Facebook (as in Facebook page)
skok|-owy 0 sudden, by leaps; (staw skokowy) ankle joint <skok ~ADJ:owy
glon 4 alga (mostly plural: glony)
odprężyć 15 (się) to relax, unwind =odprężać
mani|-ak 17 maniac, fanatic <mania #mania|one who
płask|-o-|wyż 68 plateau <płaski ~CMP:compound #flat||high
obfit|-ość 8 abundance <obfity ~SFX:osc
kołysać 745 to rock (somebody, something); (się) to rock, sway
światł|-ość 8 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 125 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
robal 279 bug, creepy-crawly (informal) <robak
ameba 5 amoeba
ośmiornica 26 octopus <osiem
mediat|-or 27 mediator <mediacja #|one who
wy-|stęp|-ek 25 offence, vice #out|step|thing
migrac|-yjny 0 migration <migracja ~INTL:yjny
relig|-ijn|-ość 8 religiousness <religijny ~SFX:osc
roleta 21 roller blind
od-|lew 4 cast (of metal, plaster) <odlać ~NOM:zero
star|-sz|-yzna 117 the elders <starszy
imprez|-ować 132 to party <impreza ~VRB:ować
z-|degradować 11 to demote; to degrade <degradować =degradować #done
o-|grodzić 53 to fence, to fence in <grodzić =ogradzać #around
napełniać 10 to fill =napełnić
połysk 13 shine, gloss
skowronek 110 lark
negocj|-ator 27 negotiator <negocjować #|one who
żeber|-ko 51 spare rib; little rib <żebro ~DIM:fn
paraolimpijski 7 Paralympic <olimpijski
krawęż|-nik 18 kerb <krawędź ~SFX:nik #edge
prze-|sąd 31 superstition; prejudice <przesądzić ~NOM:zero #beforehand|judgement
pod-|słuch|-iwać 127 to eavesdrop on <podsłuchać =podsłuchać ~ASP:ipf
samba 5 samba
germański 7 Germanic
perypetie 162 ups and downs, adventures
pamięt|-ny 6 memorable <pamięć ~ADJ:ny
bez-|rad|-n|-ość 8 helplessness <bezradny ~SFX:osc
owcz|-y 19 sheep’s <owca ~ADJ:animal #sheep|of …
od-|dol|-ny 0 grassroots, bottom-up <dolny ~ADJ:ny #from|bottom
deptać 653 to tread, trample =podeptać
nie-|pełn|-o-|let|-ni 58 under age ~CMP:compound #not|full||year
u-|praw|-n|-iać 63 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 11 to consult; (się) to ask the advice, to talk it over (with: z) <konsultować =konsultować ~ASP:pf
formuł|-ować 60 to formulate, to word <formuła =sformułować ~VRB:ować
nie-|tyk|-aln|-ość 8 inviolability <nietykalny ~SFX:osc #not|touch
foto|reporter 27 press photographer <reporter ~CMP:compound #photo|reporter
chlać 38 to booze (crude)
kongres|-owy 0 congress <kongres ~ADJ:owy
lokować 12 to place, to invest =ulokować
mundur|-ek 20 school uniform <mundur ~DIM:m
groteskowy 0 grotesque
psychoza 5 psychosis
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
chłon|-ny 6 absorbent <chłonąć ~ADJ:ny
u-|aktualn|-ić 37 to update <aktualny =uaktualniać #make|current|make
dziewięćdziesiąt 277 ninety
baj|-eczka 1 little fairy tale <bajka ~DIM:fn
ciec 629 to flow, to leak
dekalog 13 the Ten Commandments
majestat 9 majesty
wir|-nik 18 rotor <wirować ~SFX:nik
woźny 193 caretaker (at a school)
neurolog 171 neurologist
owoc|-ny 6 fruitful <owoc ~ADJ:ny
medalion 4 locket, medallion <medal
sol|-ić 969 to salt <sól =posolić #|(verb)
tuńczyk 55 tuna
pół|rocz|-ny 0 half-yearly, six-month <półrocze ~ADJ:ny
ojcowski 7 fatherly, paternal <ojciec
sam|-o-|chodz|-ik 413 toy car, little car <samochód ~DIM:m
magistrat 9 town hall
bibliografia 2 bibliography
zaczep|-ka 1 taunt, provocation <zaczepić ~NOM:ek
heroiczny 0 heroic
nieścisłość 8 inaccuracy <ścisły
cegl|-any 0 brick <cegła #|(adjective)
empiryczny 0 empirical
knuć 222 to plot, scheme =uknuć
debat|-ować 256 to debate <debata ~VRB:ować
gatunk|-owy 0 species; genre <gatunek ~ADJ:owy
alej|-ka 1 path; aisle (in a shop) <aleja ~DIM:fn
rekomendować 12 to recommend =zarekomendować
wizerunk|-owy 0 image (as in public image) <wizerunek ~ADJ:owy
witraż 1071 stained-glass window
roz-|pęt|-ać 34 to unleash, to spark off; (się) to break out (of a storm, a war) #un-|fetter|(verb)
u-|koj|-enie 3 solace, relief <ukoić ~NOM:vn
reasumować 281 to sum up
sześcioro 299 six (children, or a mixed group) <sześć
s-|tward|-n|-ienie 3 hardening; (stwardnienie rozsiane) multiple sclerosis <stwardnieć ~NOM:vn
bambus 296 bamboo
wy-|rzeź|-b|-ić 37 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
cesarz|-owa 160 empress <cesarz #|(noun)
filantrop 49 philanthropist
w-|liczyć 15 to include, to count in <liczyć =wliczać #in
od-|liczyć 15 to count off; to deduct <liczyć =odliczać #away
eksport|-ować 12 to export <eksport ~VRB:ować
doł|-ować 170 to get (somebody) down (informal); (się) to brood (informal) <dół =zdołować ~VRB:ować
prze-|lat|-ywać 241 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
za-|chwycić 69 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
prostata 21 prostate
toast 79 toast (to somebody’s health)
żyrandol 149 chandelier
czyśc|-iec 648 purgatory <czyścić #clean|place
lęk|-ać 75 (się) to fear, dread (bookish) <lęk #|(verb)
palant 35 jerk (offensive)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 7 highlander’s, of the Polish highlands <góral ~ADJ:ski
mięs|-ko 51 meat (affectionate) <mięso ~DIM:fn
namiętny 6 passionate
jerozolim|-ski 7 Jerusalem <Jerozolima ~ADJ:ski
mierzeja 192 spit (of land)
promenada 32 promenade
po-|błogosławić 42 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 456 to help out, to lend a hand <pomóc #up to
za-|wis|-nąć 415 to hang, to hover <wisieć #(faded)|hang|(verb)
ciusz|-ek 20 (ciuszki) clothes (affectionate) <ciuch ~DIM:m
przeciw-|lot|-niczy 19 anti-aircraft <lotnik #against|fly|(adjective)
mongol|-ski 7 Mongolian <Mongolia ~ADJ:ski
beskidzki 7 of the Beskid Mountains
od-|budow|-ywać 84 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
pech|-owy 0 unlucky <pech ~ADJ:owy
radi|-o-|stacj|-a 2 radio station <stacja ~CMP:compound #radio||station
desk|-o-|rol|-ka 1 skateboard <deska ~CMP:compound #board||roll
z-|montować 11 to assemble, to put together; to edit (a film) <montować =montować #together
wy-|łapać 135 to catch, to spot (one by one) <łapać =wyłapywać #out
pszczół|-ka 1 little bee <pszczoła ~DIM:fn
gułag 13 gulag
krtań 123 larynx
maf|-ijny 0 mafia <mafia ~INTL:yjny
czesać 645 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 6 frosty <mróz ~ADJ:ny
klęczeć 146 to be kneeling
kontrast|-ować 125 to contrast (with: z) <kontrast ~VRB:ować
oboz|-owisko 65 encampment <obóz ~SFX:isko
bagnet 9 bayonet
prezenter|-ka 1 presenter (a woman) <prezenter ~SFX:fem
usz|-ko 51 little ear; (uszka) small dumplings (for beetroot soup) <ucho ~DIM:fn
u-|giąć 407 to bend; (się) to give way <giąć =uginać #(faded)
lep|-ki 7 sticky <lepić #stick|(adjective)
penetracja 2 penetration
winiarski 7 wine-making <wino
obor|-nik 18 manure <obora ~SFX:nik
kolej|-arz 33 railway worker <kolej ~SFX:arz #railway|one who
koral 746 coral; (korale) beads
siara 28 embarrassment (slang)
rumak 55 steed (literary)
po-|kłon 4 deep bow #down|bend
wy-|mier|-ać 63 to die out <wymrzeć =wymrzeć ~ASP:ipf #to the end|die|keep …ing
o-|chłodz|-ić 53 to cool; (się) to get colder <chłodzić =ochładzać #done
zakrystia 2 sacristy
po-|za-|miatać 133 to sweep; (pozamiatane) it’s all over (informal) <zamiatać #done
przęsło 276 span (of a bridge)
nut|-ka 1 note (of music); hint (of irony) <nuta ~DIM:fn
kisiel 430 thin fruit jelly, a starch dessert
po-|łykać 39 to swallow <łykać =połknąć #(faded)
zaranie 73 (od zarania) from the very beginning (bookish)
kolaborant 35 collaborator (with an occupier) <kolaboracja
za-|mien|-ny 0 replacement; (część zamienna) spare part <zamienić ~ADJ:ny
chybić 42 to miss (a target) =chybiać
ekscentryczny 6 eccentric
po-|ślizg 13 skid; delay #(faded)|slide
z-|automat|-yzować 11 to automate <automat ~VRB:ować #make|automatic
u-|bocz|-e 103 (na uboczu) out of the way <bok #(faded)|side
klasztor|-ny 0 monastery, monastic <klasztor ~ADJ:ny
wy-|w-|nios|-k|-ować 56 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
oligarcha 306 oligarch
de-|stabil|-izacja 2 destabilisation <stabilny #un-|stable
Wietnam|-czyk 17 Vietnamese (a man) <Wietnam ~SFX:inhab
fartuch 198 apron
immunologiczny 0 immunological
pleść 870 to weave, to braid; to babble =zapleść
kup|-ka 1 little heap; poo (informal) <kupa ~DIM:fn
cegieł|-ka 1 small brick; one’s bit, contribution <cegła ~DIM:fn
chrzc|-iciel 87 (Jan Chrzciciel) John the Baptist <chrzcić ~SFX:agent
inaugurac|-yjny 0 inaugural, opening <inauguracja ~INTL:yjny
wstęga 59 ribbon, sash
honorarium 61 fee
wy-|negocjować 11 to negotiate <negocjować =negocjować ~ASP:pf
nocleg|-owy 0 overnight, with beds for the night <nocleg ~ADJ:owy
przy-|rzekać 75 to promise solemnly (to: DAT) <przyrzec =przyrzec ~ASP:ipf
wy-|łącz|-nik 18 off switch <wyłączyć ~SFX:nik
normaliz|-acja 2 normalisation <normalny ~INTL:cja
puch 77 down, fluff
rydwan 4 chariot
szkalować 185 to slander
kompatybilny 0 compatible
prekursor 27 forerunner, pioneer
przebaczyć 15 to forgive =przebaczać
akronim 4 acronym
satyr|-yk 17 satirist <satyra #|one who
pionier|-ski 7 pioneering <pionier ~ADJ:ski
adres|-owy 0 address <adres ~ADJ:owy
kontyngent 9 contingent; quota
czterysta 449 four hundred
pod-|syc|-ać 39 to fuel, to stir up (a fire, a conflict) <podsycić =podsycić ~ASP:ipf #up|feed|(verb)
sprzęt|-owy 0 hardware, equipment <sprzęt ~ADJ:owy
na-|ćpać 133 (się) to get high (on drugs) (informal) <ćpać #one’s fill
przed-|miot|-owy 0 subject (as in school subject); in question (formal) <przedmiot ~ADJ:owy
lataw|-iec 428 kite (the toy) <latać #fly|thing that
czter|-dziest|-y 88 fortieth <czterdzieści
pauza 5 pause, break
topnieć 562 to melt (of snow or ice) =stopnieć
model|-owy 0 model, exemplary <model ~ADJ:owy
rygor 29 rigour, strict discipline
osobliw|-ość 8 peculiarity, curiosity <osobliwy ~SFX:osc
do-|walić 358 to add (something nasty) (informal); to let have it, to hit (DAT) (informal) <walić #to someone
za-|les|-ić 1110 to afforest <las =zalesiać #full|forest|(verb)
siat|-k|-ar|-ka 1 volleyball player (a woman) <siatkarz ~SFX:fem
z-|bunt|-ować 56 to incite to rebel; (się) to rebel (against: przeciw) <buntować =buntować #done
roz-|czarow|-ywać 934 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
zdradzie|-cki 7 treacherous <zdrada ~ADJ:ski
żebrać 1153 to beg
magnat 35 magnate
wy-|miat|-ać 63 to sweep out; to be brilliant, to rock (slang) #out|sweep|(verb)
kropel|-ka 1 droplet <kropla ~DIM:fn
drzemać 668 to doze =zdrzemnąć
obora 207 cowshed
o-|siąg|-alny 0 attainable, reachable <osiągnąć ~ADJ:alny
sam|-o-|zwań|-czy 19 self-proclaimed <zwać ~CMP:compound #self||call
słodziutki 7 sweet, cute (affectionate) <słodki
Rosjan|-ka 1 Russian (woman) <Rosjanin ~SFX:fem
roz-|praw|-ka 1 essay (at school) <rozprawa ~DIM:fn
arystokrat|-a 98 aristocrat <arystokracja
inicjacja 2 initiation
ulżyć 542 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
wice-|mistrz 100 runner-up, silver medallist <mistrz #deputy|champion
milutki 7 nice, cute (affectionate) <miły
kukła 298 dummy, puppet
statua 979 statue
roz-|kwitać 63 to blossom, flourish <kwitnąć =rozkwitnąć #starting
pałac|-owy 0 palace <pałac ~ADJ:owy
boż|-ek 607 minor god, idol <bóg #|thing
kasztan 72 chestnut
bursztyn|-owy 0 amber <bursztyn ~ADJ:owy
hipoteka 24 mortgage
eleganc|-ja 2 elegance <elegancki #|(noun)
luz|-ik 13 no worries (informal) <luz ~DIM:m
nie-|u-|chron|-ny 0 inevitable ~ADJ:ny #not|(faded)|protect
wy-|mier|-ny 0 measurable, tangible <miara ~ADJ:ny #out|measure
igl|-asty 88 coniferous <igła ~ADJ:aty
kawał|-ecz|-ek 20 little bit <kawałek ~DIM:m
skrzypek 82 violinist <skrzypce
wykrzykiwać 127 to shout out =wykrzyknąć
meduza 5 jellyfish
albań|-ski 7 Albanian <Albania ~ADJ:ski
uwikłać 34 to entangle, to embroil; (się) to get entangled (in: w)
nisz|-owy 0 niche <nisza ~ADJ:owy
o-|samot|-ni|-ony 30 lonely, left alone <samotny #|||(adjective)
u-|szkadz|-ać 10 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf #||keep …ing
migać 63 to flash, to flicker; to use sign language; (się) to dodge (work: od) (informal) <mignąć =mignąć
Zagrzeb 321 Zagreb
eliminac|-yjny 0 qualifying (of a match) <eliminacja ~INTL:yjny
panam|-ski 7 Panamanian <Panama ~ADJ:ski
tankować 12 to fill up with petrol =zatankować
egzystencj|-alny 0 existential <egzystencja ~INTL:alny
atrapa 5 dummy, mock-up
recesja 2 recession
o-|śmiesz|-yć 15 to ridicule; (się) to make a fool of oneself <śmieszny =ośmieszać ~VRB:ić #make
nie-|do-|sta|-tek 25 shortage; poverty <dostatek ~ADJ:neg
zamożn|-ość 8 wealth <zamożny ~SFX:osc
krykiet 371 cricket (the game)
fal|-isty 88 wavy <fala ~ADJ:aty
w-|dych|-ać 39 to breathe in, to inhale #in|breathe|(verb)
cwel 87 bitch, the lowest of the low (prison slang) (vulgar)
dwu|mecz 68 two-legged tie (home and away) <mecz ~CMP:compound #two|match
złodziej|-stwo 14 thieving <złodziej ~SFX:stwo
ślusarz 33 locksmith
piastowski 7 of the Piasts (the first Polish dynasty)
zagorzały 151 ardent, staunch
flirtować 47 to flirt
całus 70 kiss <całować
łydka 1 calf (of the leg)
azbest 79 asbestos
st|-ówka 1 a hundred (zlotys) (informal) <sto
dioda 32 diode
lod|-owc|-owy 0 glacial <lodowiec ~ADJ:owy #ice|the … one|of …
szpon 258 claw, talon
henna 5 henna
za-|sad|-ny 6 justified, well-founded <zasada ~ADJ:ny
egzamin|-ator 27 examiner <egzamin #|one who
higien|-iczny 0 hygienic, sanitary <higiena ~INTL:yczny
bankiet 9 banquet
frustrować 158 to frustrate =sfrustrować
za-|staw|-ka 1 valve (of the heart) #shut|put|thing
horoskop 4 horoscope
planet|-arny 0 planetary <planeta ~INTL:alny
pod-|gląd 31 preview #(faded)|look
granit|-owy 0 granite <granit ~ADJ:owy
po-|rost 79 lichen; growth (of hair) #over|grow
krzew|-ić 465 to spread, to promote (ideas) <krzew #|(verb)
s-|krępować 11 to tie up; to hamper <krępować =krępować #done|tie up
lin|-owy 0 rope; (kolejka linowa) cable car <lina ~ADJ:owy
Kaszub 49 Kashubian (a man) <Kaszuby
pod-|niec|-ić 69 to excite, to arouse; (się) to get excited =podniecać #up|kindle|(verb)
izolatka 1 isolation room
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
prze-|siedl|-enie 3 resettlement <przesiedlić ~NOM:vn
przemycać 10 to smuggle <przemycić =przemycić
z-|groz|-a 262 horror <groza #(faded)|dread
z-|nie-|kształc|-enie 3 distortion, deformity <zniekształcić ~NOM:vn
po-|ron|-ienie 3 miscarriage <poronić ~NOM:vn
boliwijski 7 Bolivian
miąższ 68 flesh, pulp (of a fruit)
sęp 70 vulture
przesiadywać 315 to sit for hours, hang out
jedn|-o-|płci|-owy 0 same-sex <płeć ~CMP:compound #one||sex
wapno 14 lime (the mineral)
po-|kaz|-owy 0 demonstration, for show <pokaz ~ADJ:owy
parować 47 to evaporate, to steam =wyparować
u-|praszcz|-ać 16 to simplify <uprościć =uprościć ~ASP:ipf #||keep …ing
jawor 29 sycamore
szatań|-ski 7 satanic, devilish <szatan ~ADJ:ski
równ|-o-|wart|-ość 8 equivalent (in value) <wartość ~CMP:compound #equal||worth
za-|ład|-unek 25 loading <załadować #full|load|(noun)
nie-|dogodn|-ość 8 inconvenience <niedogodny ~SFX:osc
koalic|-yjny 0 coalition <koalicja ~INTL:yjny
za-|rosnąć 575 to become overgrown <rosnąć =zarastać #over
wstręt 9 disgust
pół|księżyc 202 crescent <księżyc ~CMP:compound #half|moon
u-|chylać 10 to open a little; to lift, to repeal; (się) to dodge, to evade (od) <uchylić =uchylić ~ASP:ipf
kwartal|-nik 18 quarterly (magazine) <kwartał ~SFX:nik
normal|-ka 1 the usual, nothing special (informal) <normalny #|thing
zawiły 151 intricate, convoluted
prze-|ocz|-yć 15 to overlook <oko =przeoczać #past||(verb)
surów|-ka 1 raw vegetable salad <surowy #|thing
malezyj|-ski 7 Malaysian <Malezja ~ADJ:ski
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
s-|top|-ić 42 to melt (something down); (się) to melt <topić =topić #done|melt|(verb)
subwencja 2 subsidy
lansować 60 to promote, to launch; (się) to show off (informal) =wylansować
patron|-ka 1 patron saint (a woman) <patron ~SFX:fem
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
w-|lot 9 inlet, way in <lot #in|fly
tank|-owiec 118 oil tanker <tankować #tank|the … one
pchła 312 flea
syndykat 9 syndicate
do-|kopać 453 to thrash, to give a beating (DAT) (informal); (się) to dig down (to: do) <kopać #as far as
sam|-o-|lub|-ny 0 selfish <lubić ~CMP:compound #oneself||like
bryka 24 car, wheels (slang)
kubecz|-ek 20 little mug, pot (of yoghurt) <kubek ~DIM:m
rośl|-in|-ka 1 little plant <roślina ~DIM:fn
demon|-iczny 0 demonic <demon ~INTL:yczny
reform|-ować 12 to reform <reforma =zreformować ~VRB:ować
kapłań|-stwo 14 priesthood <kapłan ~SFX:stwo
jęk 13 groan, moan
amoniak 13 ammonia
monumentalny 0 monumental
farmacja 2 pharmacy (the science, the trade)
patrol|-ować 12 to patrol <patrol ~VRB:ować
tłocz|-yć 94 (się) to crowd, to throng; to press, to pump <tłok #|(verb)
o-|ględ|-ziny 93 inspection, examination #all around|look
defensyw|-ny 0 defensive <defensywa ~ADJ:ny
wzdychać 22 to sigh =westchnąć
chór|-ek 25 backing vocals; little choir <chór ~DIM:m
u-|warunk|-ować 11 to condition, make dependent <warunek ~VRB:ować #make
lokum 772 place to live, lodgings
cukinia 2 courgette, zucchini
wy-|biel|-ać 63 to whiten, to bleach <wybielić =wybielić ~ASP:ipf #||keep …ing
gdyń|-ski 7 of Gdynia <Gdynia ~ADJ:ski
dach|-ówka 1 roof tile <dach
ziomuś 1137 mate, buddy (slang) <ziom
za-|chwiać 156 to shake, to upset (a balance: INS); (się) to sway, to totter <chwiać #starting
paczkomat 9 parcel locker <paczka
strzęp 4 shred, scrap
wy-|czuć 154 to sense, to feel, to detect <czuć =wyczuwać #out
w-|łazić 1073 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 1132 to bend, fold <giąć =zginać #done
onkologia 2 oncology
zł|-ośc|-ić 1141 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
sutanna 5 cassock
skrobia 36 starch
upowszechn|-ienie 3 spreading, making widely known <upowszechnić ~NOM:vn
il|-ości|-owy 0 quantitative <ilość ~ADJ:owy
u-|przedz|-ić 53 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|pór 74 pressure, thrust #onto|push
ciul 87 dickhead (vulgar)
ciąż|-owy 0 pregnancy, maternity (as in maternity clothes) <ciąża ~ADJ:owy
nie-|parz|-ysty 88 odd (of a number) <parzysty ~ADJ:neg
przebieran|-iec 153 person in disguise <przebierać ~SFX:agent
liryczny 0 lyrical
imperi|-alny 0 imperial <imperium ~INTL:alny
zapuszczać 22 to grow (a beard, one’s hair); to neglect =zapuścić
statut|-owy 0 of the statutes, statutory <statut ~ADJ:owy
raj|-ski 7 heavenly, paradise <raj ~ADJ:ski
barw|-ić 422 to dye, to colour <barwa =zabarwić #|(verb)
o-|ciepl|-ać 208 to warm; to insulate; (się) to get warmer <ocieplić =ocieplić ~ASP:ipf #||keep …ing
smak|-o-|łyk 413 delicacy, treat <smak ~CMP:compound #taste||swallow
polimer 29 polymer
redak|-tor|-ka 1 editor (a woman) <redaktor ~SFX:fem
prze-|dawn|-ienie 3 lapse, limitation (of a legal claim) <przedawnić ~NOM:vn
zginać 10 to bend, fold =zgiąć
zup|-ka 1 soup (affectionate); (zupka chińska) instant noodles <zupa ~DIM:fn
szczeni|-acz|-ek 110 little puppy <szczeniak ~DIM:m
warzyw|-ny 0 vegetable <warzywo ~ADJ:ny
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
dług|-o-|wiecz|-n|-ość 8 longevity <wieczny ~CMP:compound #long||age
arteria 2 thoroughfare; artery
miern|-ota 21 mediocrity <mierny
blasz|-any 0 tin, sheet-metal <blacha #|(adjective)
u-|porcz|-ywy 45 persistent <upór #||(adjective)
konfiskata 21 confiscation <konfiskować
asymilacja 2 assimilation
podatn|-ość 8 susceptibility, vulnerability <podatny ~SFX:osc
balon|-ik 168 little balloon <balon ~DIM:m
bajecz|-ny 6 fabulous, fairy-tale <bajka ~ADJ:ny
wnikliwy 45 penetrating, thorough
gwizdać 707 to whistle =zagwizdać
abdyk|-acja 2 abdication <abdykować ~INTL:cja
żal|-ić 1151 (się) to complain, to pour out one’s grief <żal #|(verb)
na-|ciesz|-yć 71 (się) to enjoy to the full, to get enough (of: INS) <cieszyć #one’s fill
konfederat|-a 98 confederate <konfederacja
szczypce 1000 pliers, tongs; claws (of a crab)
szturm|-owy 0 assault (as in assault rifle) <szturm ~ADJ:owy
administrować 12 to administer, to manage
po-|pieprz|-ony 30 crazy, messed up (crude) <popieprzyć ~PART:ny
na-|mac|-alny 0 tangible <macać ~ADJ:alny #(faded)|feel
za-|siać 156 to sow <siać =siać #done
przeciekać 63 to leak =przeciec
ud|-owy 0 thigh, femoral <udo ~ADJ:owy
holować 12 to tow
trakcja 2 overhead line (for trams, trains); traction
szarlotka 1 apple cake
ob-|leg|-ać 822 to besiege #all around|lie|(verb)
jaskra 308 glaucoma
pust|-elnik 17 hermit <pusty #empty
o-|pamięt|-ać 96 (się) to come to one’s senses <pamiętać #(faded)
dusz|pasterz 33 priest (looking after a community) <dusza ~CMP:compound #soul|shepherd
ekstremizm 4 extremism
kontrahent 35 contractor, business partner
u-|cisk|-ać 10 to press, to pinch; to oppress #(faded)|press|(verb)
tren|-er|-ka 1 coach (a woman) <trener ~SFX:fem
małż 201 mussel, clam
pedofil|-ski 7 paedophile <pedofil ~ADJ:ski
jedn|-o-|kierunk|-owy 0 one-way <kierunek ~CMP:compound #one||direction
rytm|-iczny 6 rhythmic <rytm ~INTL:yczny
namiastka 1 (poor) substitute
spraw|-ka 1 (to twoja sprawka!) it’s your doing! <sprawa ~DIM:fn #affair|little
tlen|-owy 0 oxygen <tlen ~ADJ:owy
nie-|po-|waż|-ny 0 not serious, frivolous <poważny ~ADJ:neg
wy-|malować 11 to paint <malować #done
kumpel|-a 761 mate, pal (a woman) (informal) <kumpel
kamyk 18 pebble <kamień
miesięcz|-nica 26 monthly anniversary <miesiąc #|thing
wtrysk 13 injection (of fuel)
nie-|wol|-nicz|-y 19 slave <niewolnik
haracz 81 protection money; tribute
z-|rekompensować 11 to make up for, to compensate <rekompensować =rekompensować #done
gliwic|-ki 7 of Gliwice <Gliwice ~ADJ:ski
hipnoza 5 hypnosis
matoł 787 dimwit (offensive)
tknąć 319 to touch (at all)
pół|maraton 4 half marathon <maraton ~CMP:compound #half|marathon
papka 1 mush, pulp
względ|-n|-ość 8 relativity <względny ~SFX:osc
opcjon|-alny 0 optional <opcja ~INTL:alny
recept|-ura 28 recipe, formula <recepta #prescription|-ure
morfologia 2 blood count; morphology
dys-|kwalifik|-acja 2 disqualification <kwalifikacja ~INTL:cja #not|qualify
atencja 2 respect, attention
kajak|-owy 0 canoe, kayak <kajak ~ADJ:owy
od-|restaur|-ować 11 to restore (a building) #again|restore
po-|zmieniać 64 to change (many things) <zmieniać #one by one
chwalebny 6 glorious, praiseworthy <chwała
dziewiętnaście 203 nineteen
sędz|-i|-ować 90 to referee, to judge <sędzia ~VRB:ować
u-|satysfakcjon|-ować 11 to satisfy <satysfakcjonować =satysfakcjonować #done
dyskietka 1 floppy disk
ś-|cierać 10 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <zetrzeć =zetrzeć ~ASP:ipf #off
magistrala 83 main line, trunk route
chrup|-ka 1 (chrupki) corn puffs, crisps <chrupać ~NOM:ek
prenumerata 21 subscription (to a paper)
jedz|-on|-ko 51 food (affectionate) <jedzenie ~DIM:fn
dziw|-ak 17 eccentric, odd person <dziwny ~SFX:trait #odd|one who
rupia 2 rupee
mediana 5 median
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
pal|-nik 18 burner <palić ~SFX:nik
gulasz 81 goulash
imitacja 2 imitation
rafineria 2 refinery
stukać 16 to knock, to tap =stuknąć
anatom|-iczny 0 anatomical <anatomia ~INTL:yczny
tupet 9 cheek, nerve
domniemanie 3 presumption
guz|-ek 20 lump, nodule <guz ~DIM:m
de-|montaż 81 dismantling <montaż #un-|assembly
proletariat 9 proletariat
lasso 14 lasso
na-|by|-tek 25 acquisition, purchase <nabyć ~NOM:ek #(faded)|be
za-|pal|-nik 18 detonator, fuse <zapalić ~SFX:nik
plusz|-ak 55 soft toy <plusz #|thing
katecheza 5 religious instruction
ewentu|-aln|-ość 8 eventuality <ewentualny ~SFX:osc
kaszmir 29 cashmere
sylaba 5 syllable
randomowy 0 random (slang)
do-|pasow|-ywać 84 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
now|-o-|żen|-iec 153 (nowożeńcy) newly-weds <nowy ~CMP:compound #new||marry
czarodziej|-ski 7 magic <czarodziej ~ADJ:ski
mikstura 28 mixture, concoction
motyka 24 hoe
wędkarz 33 angler
hangar 29 hangar
stroić 983 to dress (somebody) up; to tune (an instrument); (się) to dress up
pokor|-ny 6 humble <pokora ~ADJ:ny
grzej|-nik 18 radiator, heater <grzać ~SFX:nik
ewidenc|-yjny 0 of records, register <ewidencja ~INTL:yjny
jezior|-ko 51 small lake, pond <jezioro ~DIM:fn
łyknąć 91 to gulp, take a sip =łykać
erupcja 2 eruption
Francuz|-ka 1 Frenchwoman <Francuz ~SFX:fem
stoj|-ak 18 stand, rack <stać #|thing
wy-|skok 13 jump up; escapade <skok #out|jump
prze-|woz|-owy 0 transport, freight <przewóz ~ADJ:owy
neg|-acja 2 denial, negation <negować ~INTL:cja
w-|pasować 11 to fit in; (się) to fit in (with: w) <pasować #into
na-|mieszać 133 to cause confusion, to stir up trouble (informal) <mieszać #a lot
chwil|-eczka 1 (just a) moment <chwilka ~DIM:fn
prze-|siąk|-nąć 914 to soak through, to be steeped (in: INS) =przesiąkać #through|seep|(verb)
szes|-na-|-st|-y 88 sixteenth <szesnaście
parz|-ysty 88 even (of a number) <para ~ADJ:aty #pair|(adjective)
spirytus 4 spirit, pure alcohol
radykal|-izm 4 radicalism <radykalny ~INTL:ista
grzesz|-yć 335 to sin <grzech =zgrzeszyć #|(verb)
węgorz 201 eel
kwitn|-ienie 3 flowering <kwitnąć ~NOM:vn
kamieni|-o-|łom 4 quarry <kamień ~CMP:compound #stone||break
węch 77 sense of smell
łatw|-izna 117 something easy, a doddle <łatwy #|(noun)
pis|-ar|-ski 7 writer’s, writing <pisarz ~ADJ:ski
targać 10 to tug, to pull; to lug (informal)
rdza 161 rust
z-|garniać 16 to rake together, to gather up; to bag, to grab (informal) <zgarnąć =zgarnąć ~ASP:ipf #together|gather
za-|pukać 64 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 405 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
wy-|czerp|-ywać 315 to exhaust, to use up; (się) to run out, to be used up <wyczerpać =wyczerpać ~ASP:ipf
biopsja 2 biopsy
wy-|gadać 34 to blurt out; (się) to let the cat out of the bag <gadać #out
o-|dzi|-ać 313 to clothe, to dress (formal) =odziewać #around|dress|(verb)
gratka 1 treat, rare find
protekcja 2 favouritism, pulling strings
bez-|czyn|-ność 8 inactivity <bezczynny ~SFX:osc #without|act
Portugal|-czyk 17 Portuguese (a man) <Portugalia ~SFX:inhab
na-|gromadz|-ić 53 to accumulate, to amass; (się) to pile up <gromadzić #a lot
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 83 microwave <fala #tiny|wave
wy-|pyt|-ywać 126 to question (about: o) <wypytać =wypytać ~ASP:ipf
ob-|naż|-ać 16 to bare, to expose; (się) to expose oneself <obnażyć =obnażyć ~ASP:ipf #make|naked|(verb)
po-|ży|-ć 154 to live (for some time) <żyć #a while
skandować 141 to chant (slogans)
kręgle 162 ninepins, bowling
pięcioro 299 five (children, or a mixed group) <pięć
wikariusz 33 curate
lśnić 303 to gleam, sparkle
więz|-adło 120 ligament #tie
dzierżyć 94 to hold, to wield (bookish)
kaptur|-ek 20 small hood; (Czerwony Kapturek) Little Red Riding Hood <kaptur ~DIM:m
balast 79 ballast, dead weight
dysza 161 nozzle
brylant 9 cut diamond
chylić 626 to bend, to bow (one’s head)
ewangeliz|-acja 2 evangelisation <ewangelia ~INTL:cja
junta 21 junta
struś 551 ostrich
pomadka 1 lipstick
umykać 75 to escape, slip away =umknąć
plankton 4 plankton
rywal|-ka 1 rival (a woman) <rywal ~SFX:fem
majstersztyk 13 masterpiece
po-|lep|-sz|-ać 16 to improve; (się) to get better, to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 88 fourteenth <czternaście
z-|de-|legal|-izować 56 to ban, to make illegal <legalny ~VRB:ować #done|un-|legal
w-|pak|-ować 254 to stuff in, to cram in; (się) to get oneself (into trouble: w) <pakować #into
litr|-owy 0 one-litre <litr ~ADJ:owy
kolebka 1 cradle
uszczęśliwiać 38 to make happy =uszczęśliwić
pod-|grzać 156 to heat up <grzać =podgrzewać #up
po-|śmiert|-ny 0 posthumous <śmierć ~ADJ:ny #after|death
za-|szyć 104 to sew up; (się) to hide away <szyć =zaszywać #shut
wąs|-ik 18 little moustache <wąs ~DIM:m
spryt 9 cleverness, cunning
wzorc|-owy 0 model, benchmark <wzorzec ~ADJ:owy
lepić 767 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
jęczmień 139 barley; stye
nie-|jasn|-ość 8 unclear point, ambiguity <jasny ~SFX:osc
analfabeta 98 illiterate person
za-|głęb|-ienie 3 hollow, dip <głęboki #(faded)|deep|(noun)
na-|walić 188 to let people down, to break down (informal); (się) to get drunk (informal) <walić =nawalać #(faded)
kolekcjon|-ować 60 to collect (as a hobby) <kolekcja ~VRB:ować
metabol|-iczny 0 metabolic <metabolizm ~INTL:yczny
na-|skór|-ek 20 epidermis, outer skin <skóra #on|skin|(noun)
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
nie-|śmiesz|-ny 0 unfunny <śmieszny ~ADJ:neg
nordycki 7 Nordic
final|-ny 0 final, end (as in end product) <finał ~ADJ:ny
marmur|-owy 0 marble <marmur ~ADJ:owy
jordański 7 Jordanian
ormiań|-ski 7 Armenian <Ormianin ~ADJ:ski
chlor 29 chlorine
ubran|-ko 51 child’s clothes <ubranie ~DIM:fn #clothes|little
prze-|nik|-nąć 95 to penetrate, to seep through =przenikać #through|pass|(verb)
ewenement 9 sensation, rare event
przy-|tłocz|-yć 15 to overwhelm, to weigh down <tłoczyć =przytłaczać #onto
u-|la|-ć 156 to pour off (a little); (jak ulał) like a glove (of a fit) <lać #off
islandz|-ki 7 Icelandic <Islandia ~ADJ:ski
transport|-owiec 118 transport plane, transport ship <transport
tyć 1034 to put on weight =przytyć
kufel 163 beer mug
za-|łoż|-yciel|-ski 7 founding <założyciel ~ADJ:ski
prawidłow|-ość 8 regularity; correctness <prawidłowy ~SFX:osc
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
ode-|chciewać 829 (się) to be put off, to lose the wish (odechciewa mi się: I’m losing the wish) <odechcieć =odechcieć ~ASP:ipf
powiedzonko 51 saying, catchphrase <powiedzieć
krystal|-iczny 0 crystalline; crystal-clear <kryształ ~INTL:yczny
cieśla 632 carpenter
szermierka 1 fencing (the sport)
renomow|-any 0 renowned <renoma #|(adjective)
reparacja 2 (reparacje) reparations
romański 7 Romance; Romanesque
etanol 66 ethanol
w-|tajemn|-icz|-yć 15 to let in on (a secret: w) <tajemnica =wtajemniczać #into|||(verb)
grill|-ować 90 to barbecue <grill ~VRB:ować
ciśn|-ieni|-owy 0 pressure <ciśnienie ~ADJ:owy
za-|kłopot|-ać 1107 to embarrass, to disconcert <kłopot #make|trouble|(verb)
w-|cinać 16 to tuck into, to wolf down (informal); to cut into; (się) to butt in (informal) <wciąć =wciąć ~ASP:ipf
kubeł 756 bucket, bin
mieszan|-iec 153 crossbreed <mieszać ~SFX:agent
użalać 38 (się) to feel sorry (for: nad) <żal =użalić
lamus 72 (do lamusa) on the scrapheap
po-|strach 77 terror, scourge (of a place) <strach #(faded)|fear
za-|świat|-y 80 the beyond, the hereafter <świat #behind|world
u-|lep|-szać 10 to improve <ulepszyć =ulepszyć ~ASP:ipf #||keep …ing
mięcz|-ak 435 weakling, softie; mollusc <miękki ~SFX:trait #soft|one who
spychać 39 to push off, push down =zepchnąć
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
kolektor 43 collector (as in solar collector)
antysemita 98 anti-Semite
z-|ban|-ować 11 to ban (a user) (informal) <banować =banować #done
prze-|cen|-a 5 price cut, sale <przecenić #over again
sześcienny 0 cubic
produc|-ent|-ka 1 producer (a woman) <producent ~SFX:fem
u-|nie-|ruchom|-ić 42 to immobilise <nieruchomy ~VRB:ić #make|not|movable
z-|żer|-ać 23 to eat away, to consume <żreć #done|gobble|(verb)
kuriozalny 0 bizarre, absurd
wy-|poc|-ina 5 (wypociny) scribblings, drivel (contemptuous) <pocić #out|sweat|(noun)
owijać 10 to wrap <owinąć =owinąć
przymykać 22 to half-close =przymknąć
permanentny 0 permanent
peryferie 162 outskirts, periphery
u-|chwalać 39 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
spawać 97 to weld =zespawać
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
ślicznotka 1 pretty girl <śliczny
w-|rzut|-ka 1 cross (in football); late amendment (slipped into a bill) (informal) <wrzucić ~NOM:ek
prze-|gonić 291 to chase away; to outrun <gonić =przeganiać #past
na-|byw|-czy 19 purchasing (as in purchasing power) <nabywca #||(adjective)
dziad|-ostwo 14 junk, shoddiness (informal) <dziad ~SFX:stwo
dyskrecja 2 discretion
za-|pęd 31 (zapędy) ambitions, urges <pęd #(faded)|rush
na-|pręż|-enie 3 tension, stress <naprężyć ~NOM:vn
analfabet|-yzm 4 illiteracy <analfabeta ~INTL:ista
drzwi|-owy 0 door <drzwi ~ADJ:owy
z-|wieść 359 to deceive, mislead <wieść =zwodzić #aside
grzyw|-ka 1 fringe, bangs <grzywa ~DIM:fn
apostazja 2 apostasy
roz-|śmiesz|-ać 38 to make laugh <rozśmieszyć =rozśmieszyć ~ASP:ipf #||keep …ing
nie-|wyraź|-ny 0 unclear, blurred; off-colour <wyraźny ~ADJ:neg
przy-|swo|-ić 142 to absorb, master <swój =przyswajać ~VRB:ić #to
zgładzić 53 to put to death, to slay
roz-|pieszczać 39 to spoil, to pamper <rozpieścić =rozpieścić ~ASP:ipf
z-|nie-|kształc|-ić 69 to distort, to deform <kształt =zniekształcać #make|not|shape|(verb)
gon|-iec 477 messenger; bishop (in chess) <gonić ~SFX:agent
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
wy-|bor|-ny 6 delicious, excellent (old-fashioned) <wybrać ~ADJ:ny
szarża 26 charge (of cavalry); rank
Rom|-ka 1 Roma woman <Rom ~SFX:fem
wypasiony 30 flashy, fancy (informal); fattened
rozum|-ny 6 rational, sensible <rozum ~ADJ:ny
za-|moc|-ować 11 to fix, to mount <mocować =mocować #done
obrywać 38 to tear off; to get hit (informal) =oberwać
od-|ciąż|-yć 15 to relieve, to take a load off =odciążać #off|weight|(verb)
populist|-yczny 0 populist <populista ~INTL:yczny
anonim 4 anonymous letter
o-|krzyk|-nąć 319 to hail, to proclaim (as: INS) <krzyknąć #all around
lukrecja 2 liquorice
z-|mił|-ować 89 (się) to have mercy (on: nad) <miłować #done
w-|łaz 4 hatch, manhole <włazić ~NOM:zero
o-|patent|-ować 11 to patent <patent ~VRB:ować #(faded)
jarzmo 14 yoke
u-|myśl|-ny 6 deliberate, intentional <umysł ~ADJ:ny
kiwać 101 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 47 to paralyse =sparaliżować
triumf|-ować 125 to triumph <triumf =zatriumfować ~VRB:ować
info|lini|-a 2 helpline <linia ~CMP:compound #information|line
u-|pewn|-iać 22 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf #||keep …ing
gęs|-i 58 goose, of a goose <gęś
smoła 323 tar, pitch
od-|rywać 10 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 327 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
nikiel 814 nickel
płod|-ny 6 fertile; prolific <płód ~ADJ:ny
o-|mdl|-eć 182 to faint #(faded)|faint|(verb)
wy-|ryć 104 to engrave, carve <ryć #out
łzaw|-ić 781 to water (of eyes) <łza #|(verb)
bandzior 116 thug (informal) <bandyta
bilard 427 billiards, pool
za-|walcz|-yć 71 to fight (for: o) <walczyć #starting
o-|próżn|-ić 37 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|zazdrośc|-ić 536 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
korozja 2 corrosion
drgnąć 76 to twitch, flinch =drgać
u-|gra|-ć 96 to win, to gain (by playing) <grać #managing it
paradygmat 9 paradigm
wyjawiać 22 to reveal, disclose =wyjawić
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
jedn|-o-|rod|-ny 0 uniform, homogeneous ~CMP:compound #one||kind
konopie 205 hemp, cannabis
w-|szczepić 42 to implant; to instil <szczepić =wszczepiać #into|graft
chlor|-ek 25 chloride <chlor #chlorine|-ide
foli|-owy 0 plastic (of a bag), foil <folia ~ADJ:owy
u-|szczeln|-ić 37 to seal, to make tight <szczelny =uszczelniać ~VRB:ić #make
gin 4 gin
u-|syp|-iać 10 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
przeciw-|wskaza|-nie 3 contraindication, reason against #against|point to|(noun)
biwak 13 camping, camp
od-|chudz|-ać 63 to slim down; (się) to be on a diet, to try to lose weight <odchudzić =odchudzić ~ASP:ipf #||keep …ing
plaster|-ek 20 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 1 cook (a woman) <kucharz ~SFX:fem
Sudety 80 the Sudetes (mountains in the south-west)
zawijać 39 to wrap up; to roll up (one’s sleeves) =zawinąć
za-|rysować 11 to scratch; to outline; (się) to emerge, to take shape <rysować =zarysowywać #over
konserwatyzm 4 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
uprzeć 285 (się) to dig one’s heels in, insist =upierać
dwudziest|-o-|leci|-e 73 twenty years; twentieth anniversary <rok ~CMP:compound #twentieth||year
dymać 97 to screw, to have sex with (vulgar); to hurry, to leg it (informal)
o-|świetl|-ać 10 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf #||keep …ing
prze-|do-|stawać 327 (się) to get through =przedostać #through|as far as|stand
tulić 1031 to cuddle =przytulić
cen|-nik 18 price list <cena ~SFX:nik
s-|chłodz|-ić 53 to chill, cool <chłodzić =schładzać #down
strzyc 986 to cut (hair), to shear, to mow; (się) to have one’s hair cut =ostrzyc
po-|ręcz 92 handrail, banister <ręka #along|hand
wisien|-ka 1 little cherry <wiśnia ~DIM:fn
bez-|trosk|-i 7 carefree <troska #without|care
roz-|rywać 10 to tear apart <rozerwać =rozerwać ~ASP:ipf
diagnoz|-ować 12 to diagnose <diagnoza =zdiagnozować ~VRB:ować
za-|kląć 408 to swear; to cast a spell on <kląć =kląć ~ASP:pf
imitować 12 to imitate
teoret|-yk 17 theorist <teoria #|one who
za-|znaj|-om|-ić 42 to acquaint (with: z); (się) to familiarise oneself (with: z) <znajomy =zaznajamiać ~VRB:ić #make
z-|rekonstruować 11 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 47 to wage war <woj ~VRB:ować
u-|osob|-ienie 3 embodiment, personification <osoba #make|person|(noun)
wędkarstwo 14 fishing, angling
świetl|-ik 55 firefly, glow-worm <światło ~DIM:m #light
nie-|u-|myśl|-ny 0 unintentional <umyślny ~ADJ:neg
wiolonczela 83 cello
dzięk|czyn|-ienie 3 thanksgiving ~CMP:compound #thanks|do
kangur 136 kangaroo
roz-|śmiesz|-yć 71 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
trzask 13 crack, bang
po-|płakać 534 to cry for a while; (się) to burst into tears <płakać
kromka 1 slice (of bread)
osiem|-na-|-st|-y 88 eighteenth <osiemnaście
wy-|pierdolić 188 to throw out, to kick out (vulgar); (się) to fall over (vulgar) <pierdolić =wypierdalać #out
zbieżny 0 convergent, coinciding
z-|lecieć 401 to fall down (informal); to fly by (of time, informal); (się) to come flocking <lecieć #down
wy-|żyw|-ić 176 to feed, to provide food for <żywić =żywić ~ASP:pf
s-|płodz|-ić 530 to father, to beget <płód #done||(verb)
zbyć 224 to brush off; to sell off =zbywać
ropucha 137 toad
amulet 9 amulet, charm
żyzny 543 fertile
ćwiart|-ka 1 quarter <ćwierć ~DIM:fn
za-|śmiać 227 (się) to laugh, to give a laugh <śmiać =śmiać #starting
garb 296 hump
pęcz|-ek 20 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 22 to glance, to peek =zerknąć
ruletka 1 roulette
poza|ziem|-ski 7 extraterrestrial <ziemski ~NPFX:place #beyond|earth|(adjective)
wy-|zwać 143 to challenge; to call names, to insult <zwać =wyzywać #out
z-|głęb|-ić 37 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
u-|życzyć 15 to lend, to let use (somebody something: DAT GEN) <życzyć =użyczać #(faded)
rżnąć 943 to saw, to cut; (vulgar) to screw
po-|gub|-ić 240 to lose (one after another); (się) to lose the thread, to get confused <gubić #one by one
prze-|milczeć 913 to pass over in silence, to keep quiet about <milczeć =przemilczać #over
aspiryna 5 aspirin
za-|płod|-n|-ić 37 to fertilise, to impregnate <płodny =zapładniać ~VRB:ić #make
asystować 47 to assist
markiza 5 awning; marchioness
re-|aktyw|-ować 90 to reactivate, to revive #again|active
wy-|pluć 104 to spit out <pluć =wypluwać #out
mocz|-yć 354 to wet, soak <mokry =zmoczyć ~VRB:ić
sprzężenie 3 coupling; (sprzężenie zwrotne) feedback
nie-|do-|sta|-tecz|-ny 0 insufficient; fail (the lowest school mark) <dostateczny ~ADJ:neg
do-|trwać 96 to last, to hold out (until: do) <trwać #to the end
za-|krzyw|-ić 42 to bend, to curve <krzywy =zakrzywiać ~VRB:ić #make
pony 887 pony
obu|stron|-ny 0 two-sided, on both sides; mutual <strona ~CMP:compound #both|side
za-|inaugurować 56 to inaugurate, to open <inaugurować =inaugurować #done
po-|zywać 39 to sue, to take to court <pozwać =pozwać ~ASP:ipf
fiolet 9 purple, violet
wybredny 6 fussy, picky
po-|drapać 135 to scratch <drapać =drapać ~ASP:pf
u-|króc|-ić 349 to curb, to put a stop to <krótki ~VRB:ić #make
po-|mord|-ować 56 to murder (many people) <mordować #one by one
katolicz|-ka 1 Catholic (a woman) <katolik ~SFX:fem
rom|-ski 7 Roma, of the Roma <Rom ~ADJ:ski
ban|-ować 60 to ban (a user) (informal) <ban =zbanować ~VRB:ować
profil|-ować 90 to profile, to shape <profil ~VRB:ować
u-|moc|-ować 11 to fix, to fasten <mocować #done
po-|rąbać 187 to chop up <rąbać =rąbać #to pieces
produkt|-ywny 6 productive <produkt ~INTL:alny
przeskakiwać 251 to jump over; to skip =przeskoczyć
za-|wyż|-yć 15 to overstate, to set too high =zawyżać #too much|high|(verb)
s-|konfrontować 11 to confront, to compare <konfrontować =konfrontować ~ASP:pf
prze-|chylić 50 to tilt; (się) to lean over, to tilt <chylić =przechylać #over
wy-|nagradzać 10 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 91 (się) to have a nap <drzemać =drzemać
gastronomia 2 catering, the restaurant trade
do-|pełn|-iać 10 to complete, to top up; to fulfil (GEN) (formal) <dopełnić =dopełnić ~ASP:ipf #||keep …ing
pijawka 1 leech <pić
dziąsło 276 gum (in the mouth)
przymknąć 95 to half-close; (się) to shut up (slang) =przymykać
login 4 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 202 block of wood, log
za-|troszcz|-yć 71 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
geologia 2 geology
wz-|magać 16 to intensify, to heighten; (się) to grow stronger (of wind) <wzmóc =wzmóc ~ASP:ipf
kawior 29 caviar
wy-|pchać 34 to stuff, to fill <pchać #(faded)
po-|działać 64 to work, to have an effect (on: na) <działać #done
migowy 0 sign (as in sign language)
bransoleta 21 bracelet (large), bangle
dyplomowany 0 qualified, certified <dyplom
Włosz|-ka 1 Italian (woman) <Włoch ~SFX:fem
prze-|obraz|-ić 131 to transform; (się) to change (into: w) <obraz =przeobrażać #over again||(verb)
wypaczyć 15 to warp, distort =wypaczać
graf 4 graph
obywatel|-ka 1 citizen (a woman) <obywatel ~SFX:fem
przed-|łoż|-yć 403 to submit, to present (formal) =przedkładać #in front|lay|(verb)
zdumi|-ony 30 astonished, amazed <zdumieć ~PART:ny
represjon|-ować 90 to persecute <represja ~VRB:ować
prze-|sad|-ny 0 exaggerated, excessive <przesada ~ADJ:ny #too much|plant|of …
z-|węż|-enie 3 narrowing <zwęzić ~NOM:vn #make
migotać 794 to flicker, twinkle
za-|burz|-ać 16 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf #||keep …ing
sanki 129 sledge, sled
u-|rzec 1045 to enchant, to captivate <rzec =urzekać #(faded)
roz-|budow|-ywać 84 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
na-|baw|-ić 181 (się) to catch, to develop (an illness: GEN) <bawić #(faded)|(faded)|(verb)
kaloryfer 43 radiator
wy-|patr|-ywać 184 to look out (for: GEN) <wypatrzyć =wypatrzyć ~ASP:ipf
wy-|praszać 75 to ask (somebody) to leave; (wypraszam sobie!) I won’t have that! <wyprosić =wyprosić ~ASP:ipf
za-|awans|-ować 11 to advance, to take further <awansować #done
żaluzja 2 blind (on a window)
za-|ręcz|-ony 30 engaged (to be married) <zaręczyć ~PART:ny #for keeps|hand
przyśpieszać 16 to speed up (also przyspieszać) =przyśpieszyć
z-|drobn|-ienie 3 diminutive, pet form <drobny #make|small|(noun)
z-|neutral|-izować 11 to neutralise <neutralny ~VRB:ować #make|neutral
na-|wilż|-ać 208 to moisturise, to humidify <nawilżyć =nawilżyć ~ASP:ipf #full|moist|(verb)
grabić 699 to rake; to plunder
bagatelizować 60 to play down =zbagatelizować
po-|rosnąć 326 to grow over, to become overgrown (with: INS) <rosnąć =porastać #all over
dokład|-ka 1 second helping <dokładać ~NOM:ek
w-|cią|-ć 1052 to cut into; (się) to butt in (informal) <ciąć =wcinać #into
na-|głośn|-ić 37 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
habilitowany 0 (doktor habilitowany) with the habilitation, the degree above a doctorate
przy-|czepiać 10 to attach, to fasten; (się) to stick, to cling (to: do); to pick on (do) (informal) <przyczepić =przyczepić ~ASP:ipf
z-|liczyć 15 to count (up) <liczyć #together
u-|waż|-ny 6 attentive, careful <uwaga ~ADJ:ny
obrzeza|-nie 3 circumcision <obrzezać ~NOM:vn
na-|głaśn|-iać 10 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf #||keep …ing
po-|pierdolić 188 to mix up (vulgar) <pierdolić #(faded)
z-|łowić 174 to catch (a fish) <łowić =łowić #done
za-|łagodz|-ić 189 to ease, to smooth over <łagodzić #over
po-|parz|-enie 3 burn, scald <poparzyć ~NOM:vn
gnębić 692 to oppress, to bully; to trouble
z-|obraz|-ować 11 to illustrate, show <obrazować =obrazować #done
od-|cisnąć 172 to leave (a print, a mark); to press out <cisnąć =odciskać #off
za-|ręcz|-yć 15 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
jamnik 55 dachshund
baczyć 335 to mind, to be careful (of: na) (formal)
bur|-ek 110 mutt, farm dog (informal) <bury #|thing
sztućce 244 cutlery
na-|jem|-ca 46 tenant <nająć ~SFX:agent
drogeria 2 chemist’s (for cosmetics and household goods)
recytować 12 to recite =wyrecytować
nadziewać 39 to stuff, fill =nadziać
pod-|skak|-iwać 251 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wegetar|-iański 7 vegetarian <wegetarianin ~ADJ:ski
zapierać 85 to take (one’s breath) away; to brace =zaprzeć
selektywny 0 selective
wy-|pożyczać 39 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
za-|krw|-aw|-ić 240 to stain with blood <krwawić #all over
zaniknąć 1112 to fade away, disappear =zanikać
gorliwy 45 eager, zealous
wiosło 276 oar, paddle
tratwa 5 raft
rozjaśniać 16 to brighten, lighten; (się) to brighten up, to clear =rozjaśnić
prosperować 170 to prosper, to do well
trzaskać 16 to bang, to slam; to crack =trzasnąć
próchnica 26 tooth decay
klon|-owy 0 maple <klon ~ADJ:owy
z-|mielić 50 to grind, to mince <mielić =mielić ~ASP:pf
wy-|łowić 174 to fish out <łowić =wyławiać #out
o-|lśnić 37 to dazzle; (olśniło mnie) it dawned on me <lśnić =olśniewać #(faded)
u-|tlen|-iać 10 to oxidise; to bleach (hair) <utlenić =utlenić ~ASP:ipf #||keep …ing
stron|-ić 984 to shun, to avoid (od) <strona #|(verb)
ś-|ciemn|-iać 38 to fib, make things up (informal); to darken; (się) to get dark <ściemnić =ściemnić ~ASP:ipf #||keep …ing
Chin|-ka 1 Chinese (woman) <Chińczyk ~SFX:fem
roz-|budzić 53 to wake up fully; to arouse, to stir <budzić =rozbudzać #starting
wyrządzać 10 to do, cause (harm, damage) =wyrządzić
przy-|swaj|-ać 39 to absorb, master <przyswoić =przyswoić ~ASP:ipf #||keep …ing
licencjonowany 0 licensed <licencja
za-|truwać 10 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
włoch|-aty 67 hairy, shaggy <włos ~ADJ:aty
przy-|pal|-ić 50 to burn, singe; (się) to get burnt (of food) <palić =przypalać #a little
czyhać 63 to lurk, to lie in wait (for: na)
u-|twierdzić 53 to confirm, to strengthen (in a belief: w) <twierdzić =utwierdzać #(faded)|make firm
pod-|żeg|-ać 38 to incite (to: do) #under|burn|(verb)
rabować 12 to rob, plunder =obrabować
kij|-ek 20 small stick; ski pole <kij ~DIM:m
za-|drapa|-nie 3 scratch <zadrapać ~NOM:vn
grz|-anka 1 piece of toast; crouton <grzać ~NOM:ek
za-|ta|-ić 574 to conceal, to withhold =zatajać #(faded)|secret|(verb)
uposażenie 3 salary (formal)
po-|łapać 226 to catch (one after another); (się) to get the hang (of: w), to work it out <łapać #one by one
po-|skutk|-ować 78 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 33 bricklayer <mur ~SFX:arz
Azjat|-ka 1 Asian (woman) <Azjata ~SFX:fem
portki 129 trousers (informal)
u-|polować 11 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
balustrada 32 railing, banister
barok 13 the Baroque
obrus 258 tablecloth
konać 16 to be dying (bookish)
nie-|u-|lecz|-alny 0 incurable <uleczyć ~ADJ:neg #not|done|cure|-able
z-|gnieść 556 to crush <gnieść =gnieść #done
ze-|drzeć 547 to tear off; to fleece <drzeć =zdzierać #off
autoryzować 420 to authorise
po-|rzecz|-ka 1 currant (red or black) <rzeka #along|river|thing
konduktor 27 ticket inspector, train guard
o-|lśniewać 85 to dazzle <olśnić =olśnić ~ASP:ipf
próżny 6 vain; empty
do-|lecieć 183 to get there (by air); to reach (of a sound, a ball) <lecieć =dolatywać #as far as
przy-|siąść 404 to sit down (for a moment); (się) to come and sit (with somebody: do) <siąść =przysiadać #close
po-|być 395 to be, to stay (for a while) <być #a while
obiad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
ganiać 22 to run about; to chase <gonić
po-|ży|-cie 40 married life, living together (formal) <żyć ~NOM:vn
czub 72 crest, tuft
po-|smarować 11 to spread, smear <smarować =smarować #all over
zdruzgotać 1124 to shatter, to crush
piecząt|-ka 1 rubber stamp, stamp <pieczęć ~DIM:fn
roz-|siewać 10 to scatter, to spread <rozsiać =rozsiać ~ASP:ipf
pod-|bród|-ek 20 chin <broda ~NPFX:place #under|chin|(noun)
nie-|drogi 242 inexpensive <drogi ~ADJ:neg
syn|-owa 160 daughter-in-law <syn #|(noun)
pieczeń 123 roast, roast meat <piec
zanurzać 10 to dip, immerse; (się) to dive, to go under =zanurzyć
scyzoryk 18 penknife
wąchać 22 to smell, sniff =powąchać
ś-|cisnąć 172 to squeeze <cisnąć =ściskać #together
żelaz|-ko 51 iron (for clothes) <żelazo ~DIM:fn
klękać 22 to kneel down =klęknąć
o-|czern|-iać 10 to slander, to blacken (somebody’s name) <oczernić =oczernić ~ASP:ipf #||keep …ing
dyktando 243 dictation <dyktować
o-|włos|-ienie 3 body hair <włos #all over|hair|(noun)
do-|ręcz|-yć 15 to deliver, hand over <ręka =doręczać #to someone||(verb)
od-|lat|-ywać 241 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
kemping 13 campsite
czterdziest|-ka 1 forty; fortieth birthday <czterdzieści #forty|thing
po-|składać 34 to put together, to fold (one after another) <składać #one by one
bryza 5 breeze
na-|kreślić 50 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 531 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
ode-|chcieć 828 (się) to be put off, to lose the wish (odechciało mi się: I don’t feel like it any more) <chcieć =odechciewać #un-
s-|puchnąć 286 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 56 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
po-|zamykać 133 to close (one after another), lock up <zamykać #one by one
za-|życzyć 71 (zażyczyć sobie) to ask for, to demand (GEN) <życzyć #(faded)
u-|grunt|-ować 11 to consolidate, to put on a firm footing <grunt ~VRB:ować #make
za-|siedl|-ić 173 to populate, to settle =zasiedlać #full|settle|(verb)
nieprzerwany 0 uninterrupted <przerwać
wybawić 42 to save, to deliver (from: od) =wybawiać
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
przy-|mrużyć 15 to half-close, to narrow (one’s eyes) <mrużyć #a little
wabić 179 to lure; (się) to be called (of a dog) =zwabić
telegram 4 telegram
kul|-isty 88 spherical <kula ~ADJ:aty #ball|like a …
na-|cierać 16 to rub (with: INS); to attack (na) <natrzeć =natrzeć ~ASP:ipf
pełzać 16 to crawl, to creep
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 233 to make dirty, soil; (się) to get dirty <brudny =pobrudzić ~VRB:ić
wy-|gad|-ywać 121 to talk (nonsense), to say (all sorts of things) <gadać ~ASP:ipf #out
prze-|pychać 39 to push through; to unblock (a pipe); (się) to push one’s way through, to jostle <przepchnąć =przepchnąć ~ASP:ipf
kontuzjow|-any 0 injured (in sport) <kontuzja #|(adjective)
po-|tłuc 405 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 190 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
po-|mnożyć 403 to multiply <mnożyć =mnożyć #done
nie-|u-|strasz|-ony 30 fearless, undaunted <straszyć ~PART:ny #not|(faded)|frighten
s-|chronić 225 (się) to take shelter, to take refuge <chronić =chronić #done
o-|glądnąć 76 to watch, to have a look at (regional) <oglądać =oglądać
wy-|tatuować 56 to tattoo; (się) to get a tattoo <tatuować =tatuować ~ASP:pf
po-|szczyc|-ić 253 (się) to pride oneself (on: INS) <szczycić #done
prze-|rąbać 187 to chop through; (mieć przerąbane) to be in trouble (informal) <rąbać #through
za-|adoptować 11 to adopt (a child) <adoptować =adoptować #done
akordeon 4 accordion
kuleć 758 to limp
zwoływać 84 to call together, convene =zwołać
owies 854 oats
za-|miatać 22 to sweep <zamieść =zamieść ~ASP:ipf
uniform 4 uniform
osuszać 10 to dry; to drain =osuszyć
technolog 171 technologist <technologia
równ|-o-|czes|-ny 159 simultaneous <czas ~CMP:compound #equal||time
sroka 24 magpie
wychylać 22 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylić
ganek 25 porch
w-|lecieć 183 to fly in <lecieć =wlatywać #in
Mongolia 44 Mongolia
wy-|sychać 16 to dry up, to dry out <wyschnąć =wyschnąć ~ASP:ipf
burka 1 burka
rozprawiać 284 to hold forth, to talk at length (about: o); (się) to deal, to settle accounts (with: z) <rozprawić =rozprawić
wanilia 2 vanilla
za-|lat|-ywać 1109 to whiff, to smell (of: INS) (informal) <lecieć #(faded)|fly
za-|żegn|-ać 34 to avert, to head off (a crisis) <żegnać #(faded)
za-|patrzyć 15 (się) to be lost in looking (at: w); to follow the example (of: na) <patrzyć #lost in it
absorbować 12 to absorb =zaabsorbować
s-|krzyż|-ować 11 to cross <krzyżować =krzyżować #together
regał 48 shelving unit, bookcase
nie-|wiad|-omy 0 unknown <wiadomy ~ADJ:neg
u-|przedz|-ony 30 prejudiced; warned <uprzedzić ~PART:ny
po-|ręcz|-yć 109 to vouch (for: za) <ręczyć =ręczyć #done
za-|aprob|-ować 11 to approve <aprobować =aprobować #done|approval|(verb)
u-|akt|-ywn|-ić 37 to activate; (się) to become active <aktywny =uaktywniać ~VRB:ić #make
s-|kuć 104 to chain, to handcuff; to chip off <kuć =skuwać #together
zbir 116 thug
niedociągnięcie 40 shortcoming, flaw <dociągnąć
wy-|ciekać 63 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 961 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 16 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 1101 to flash, start to shine
winylowy 0 vinyl
handl|-owiec 102 salesman; trader <handel ~SFX:agent
Ormianin 150 Armenian (a man)
w-|czuć 154 (się) to put oneself (in somebody’s place, a role: w) <czuć =wczuwać #into
niepojęty 67 inconceivable <pojąć
na-|świetl|-ać 10 to expose, to irradiate; to shed light on <naświetlić =naświetlić ~ASP:ipf #onto|light|(verb)
manewr|-ować 47 to manoeuvre <manewr ~VRB:ować
s-|prężyć 15 to compress; (się) to make an effort <prężyć =sprężać #together
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
podmuch 77 gust
samot|-nik 17 loner <samotny ~SFX:nik
s-|trawić 42 to digest <trawić =trawić ~ASP:pf
znoś|-ny 6 bearable, tolerable <znosić ~ADJ:alny
oszałami|-ający 19 stunning, staggering <oszałamiać ~PART:acy
s-|koordynować 11 to coordinate <koordynować =koordynować #done
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
staran|-ny 6 careful, neat <starać ~ADJ:ny
po-|złac|-any 0 gilded, gold-plated <złoto #over|gold|(adjective)
po-|chył|-y 54 sloping, slanting <pochylić #down|bend
od-|pier|-ać 22 to repel, to beat back; to refute <odeprzeć =odeprzeć ~ASP:ipf #back|push|(verb)
ważka 1 dragonfly
z-|głęb|-iać 22 to explore, get to the bottom of <zgłębić =zgłębić ~ASP:ipf #||keep …ing
za-|implementować 11 to implement (software) <implementować =implementować #done
za-|wir|-owanie 3 turbulence, upheaval <wirować #starting|whirl
przedsiębiorczy 19 enterprising
od-|s-|prze-|da|-ć 523 to resell, to sell on <sprzedać =odsprzedawać #(faded)
wy-|pchnąć 95 to push out <pchnąć =wypychać #out
woń 123 scent, fragrance; (strong) smell (bookish)
od-|separować 11 to separate <separować =separować #apart
rozbrajać 101 to disarm; to defuse =rozbroić
wz-|naw|-iać 39 to resume, to renew <wznowić =wznowić ~ASP:ipf #||keep …ing
bez-|problem|-owy 0 trouble-free <problem ~ADJ:owy #without|problem
mdły 54 bland, insipid; sickly
ob-|lęż|-ony 30 besieged <oblegać ~PART:ny
przykuwać 124 to rivet, catch (attention); to chain (to: do) =przykuć
ob-|naż|-yć 15 to bare, to expose; (się) to expose oneself <nagi =obnażać ~VRB:ić #make|naked
syty 130 full, not hungry any more
przy-|świecać 85 to guide, to inspire (of a goal, an idea: DAT) <świecić #(faded)
komoda 107 chest of drawers
przy-|lat|-ywać 241 to arrive by air, fly in <latać =przylecieć ~ASP:ipf #arriving
s-|personal|-izować 11 to personalise #make|personal
wiert|-arka 1 drill <wiercić ~SFX:tool
częstować 105 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 30 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 94 to crumble, to crush; (się) to crumble =pokruszyć
nadziać 313 to stuff, to fill (with a filling); (się) to impale oneself (on: na); to run (into: na) =nadziewać
dwudziestka 1 (number) twenty <dwadzieścia
czepek 20 cap (close-fitting, as for swimming), bonnet
z-|litow|-ać 78 (się) to take pity, to have mercy (on: nad) <litować =litować #done
wy-|tk|-nąć 314 to point out, to reproach (somebody with: DAT ACC) =wytykać #out|poke|(verb)
noc|-nik 18 chamber pot, potty <noc ~SFX:nik
pagórek 20 hillock <góra
nienaganny 0 faultless, impeccable
skorup|-iak 55 crustacean <skorupa #|thing
śnież|-yca 26 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 104 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 1 tennis player (a woman) <tenisista ~SFX:fem
z-|irytować 56 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 60 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
ulotny 6 fleeting
dolegać 23 to ail, to trouble (co ci dolega?: what’s wrong with you?)
maczać 97 to dip, to dunk
pochylać 16 to bend, tilt; (się) to bend down, lean =pochylić
jąkać 16 (się) to stammer
wygasać 63 to expire; to die out =wygasnąć
po-|smak|-ować 89 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 291 to value, put a price on <cenić =wyceniać #out
bez-|interes|-owny 0 selfless, disinterested <interes ~ADJ:ny
dusz|-ek 110 little ghost, sprite <duch ~DIM:m
Gruzin 49 Georgian (a man) <Gruzja
u-|kąsz|-enie 3 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 1 vowel <głos ~CMP:compound #by itself||voice
spam|-ować 144 to spam <spam ~VRB:ować
na-|liczyć 15 to count; to charge (interest) <liczyć =naliczać #(faded)
żyt|-ni 58 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 10 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
woj 1076 warrior (long ago)
z-|synchronizować 11 to synchronise <synchronizować =synchronizować #done
za-|intryg|-ować 11 to intrigue, to make curious <intrygować =intrygować #starting
zręczny 6 skilful, deft
kafejka 1 café
przed-|kład|-ać 39 to submit, to present (formal); to put (one thing before another: nad) <przedłożyć =przedłożyć ~ASP:ipf #in front|lay|(verb)
kosmonauta 98 cosmonaut <kosmos
seler 43 celeriac, celery
przy-|właszcz|-yć 15 (przywłaszczyć sobie) to help oneself to, to take unlawfully <własny =przywłaszczać ~VRB:ić #to|own
siedem|-na-|-st|-y 88 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
wełni|-any 0 woollen <wełna #|(adjective)
cwani|-acz|-ek 82 sly one, chancer (informal) <cwaniak ~DIM:m #crafty|one who is|little
ob-|ostrz|-enie 3 restriction, tightening (of rules) <ostry #make|sharp|(noun)
żeglować 47 to sail
los|-ować 185 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
po-|krzyż|-ować 11 to thwart (plans) <krzyżować =krzyżować #all over
u-|bez-|piecz|-ać 10 to insure; (się) to take out insurance, to insure oneself <ubezpieczyć =ubezpieczyć ~ASP:ipf #|||keep …ing
bankrut 35 bankrupt
przy-|mierz|-yć 15 to try on <mierzyć =przymierzać #to
z-|masakr|-ować 11 to massacre, to mangle <masakrować =masakrować #done
owoc|-ować 170 to bear fruit <owoc =zaowocować ~VRB:ować
transfuzja 2 transfusion
roz-|rosnąć 326 (się) to grow, to spread <rosnąć =rozrastać #outwards
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
s-|chod|-ek 20 (single) step, stair <schody ~DIM:m
obojczyk 18 collarbone
konsumować 60 to consume =skonsumować
kujon 49 swot (informal)
jadowity 130 venomous
entuzjastyczny 0 enthusiastic <entuzjazm
spisk|-ować 47 to plot, to conspire <spisek ~VRB:ować
emigrować 125 to emigrate =wyemigrować
szum|-ieć 1006 to hum, to rustle <szum #|(verb)
masturbować 105 (się) to masturbate
ze-|starz|-eć 128 (się) to grow old <starzeć =starzeć #done
warzyć 1049 to brew =uwarzyć
wy-|łap|-ywać 126 to catch, to spot (one by one) <wyłapać =wyłapać ~ASP:ipf
baseballowy 0 baseball
borsuk 55 badger
grabarz 33 gravedigger
świr|-ować 144 to act crazy, to freak out (informal) <świr =ześwirować ~VRB:ować
cudzy|słów 441 quotation marks, inverted commas <słowo ~CMP:compound #someone else’s|word
z-|równoważyć 15 to balance, to offset <równoważyć =równoważyć ~ASP:pf
od-|słuchać 34 to listen to (a recording) <słuchać =odsłuchiwać #(faded)
za-|prac|-owany 0 very busy, overworked <zapracować ~PART:ny #too much|work
za-|szal|-eć 128 to go wild, to splash out <szaleć #(faded)
wy-|łazić 1085 to climb out, crawl out (informal) <łazić =wyleźć #out
osiemset 847 eight hundred
pad|-l|-ina 5 carrion <paść #fall dead|that has …|(noun)
o-|kłamać 187 to lie to somebody <kłamać =okłamywać #(faded)
prze-|jeść 911 to spend on food; (się) to overeat; to be sick (of a food: INS) <jeść =przejadać #too much
u-|cieleś|-n|-ienie 3 embodiment <ciało #make|body||(noun)
nucić 817 to hum (a tune) =zanucić
rozpaczać 85 to despair, grieve <rozpacz
wy-|sysać 10 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 11 to illustrate <ilustrować =ilustrować ~ASP:pf
chromowany 0 chrome-plated
za-|kwitnąć 190 to come into bloom <kwitnąć =zakwitać #starting
wy-|mach|-iwać 251 to wave about, to brandish (INS) <machać ~ASP:ipf #(faded)
zombi 374 zombie
wy-|sil|-ać 75 (się) to make an effort <wysilić =wysilić ~ASP:ipf #||keep …ing
po-|spieszyć 71 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 96 (się) to hesitate <wahać =wahać ~ASP:pf
trzepać 346 to beat (a carpet), to shake (out) =wytrzepać
wy-|po-|czyw|-ać 124 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
błąkać 16 (się) to wander, stray
przeziębić 37 (się) to catch a cold =przeziębiać
saldo 243 balance (of an account)
wy-|pychać 10 to push out; to stuff <wypchnąć =wypchnąć ~ASP:ipf
mobilizować 12 to mobilise, to motivate =zmobilizować
szofer 27 chauffeur; driver (old-fashioned, today kierowca)
o-|cenzur|-ować 11 to censor <cenzurować =cenzurować #done
za-|dziw|-ić 42 to astonish, amaze <dziwić =zadziwiać #done
s-|płukać 557 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
nieprzewidziany 0 unforeseen <przewidzieć
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 88 nineteenth <dziewiętnaście
wy-|parować 89 to evaporate; to vanish (informal) <parować =parować #out
u-|gan|-iać 22 (się) to chase (after: za) <gonić #(faded)|chase
tarzać 39 (się) to roll about, to wallow
u-|mięśni|-ony 30 muscular <mięsień #make|muscle|(adjective)
kieszon|-ka 1 small pocket <kieszeń ~DIM:fn
ryć 222 to dig, to root; to carve
uroj|-ony 30 imaginary, delusional <uroić ~PART:ny
po-|naw|-iać 39 to renew, to repeat <ponowić =ponowić ~ASP:ipf #||keep …ing
oszczędny 6 thrifty, economical
abdykować 144 to abdicate
s-|kontrol|-ować 11 to check, to control <kontrolować =kontrolować ~ASP:pf
od-|strasz|-yć 109 to scare off, to put off, to deter <straszyć =odstraszać #away
o-|puch|-lizna 117 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 5 cobweb, spider’s web <pająk #|(noun)
u-|puścić 99 to drop, let fall <puścić =upuszczać #away
szop 70 raccoon
sypnąć 91 to toss in (a handful); to rat on somebody (informal) <sypać =sypać
hoke|-ista 41 hockey player <hokej ~INTL:ista
geolog 334 geologist <geologia
przy-|pierdolić 175 to hit hard, to whack (DAT) (vulgar); (się) to pick on (do) (vulgar) <pierdolić #to
czop|-ek 20 suppository; little plug <czop ~DIM:m
mętny 6 cloudy, murky
za-|parz|-yć 15 to brew (tea, coffee) <parzyć =parzyć #done
zobligować 56 to oblige
otrząsnąć 288 (się) to shake off, recover (from: z) =otrząsać
od-|czekać 96 to wait for a while <czekać #the full time
bakłażan 167 aubergine, eggplant
plan|-owy 0 planned, scheduled <plan ~ADJ:owy
alibi 52 alibi
na-|srać 64 to shit (on: na) (vulgar) <srać #done
dotować 90 to subsidise
do-|ganiać 75 to catch up with <dogonić =dogonić ~ASP:ipf
masakr|-ować 60 to massacre <masakra =zmasakrować ~VRB:ować
hałaś|-liwy 45 noisy <hałas ~ADJ:liwy
za-|żart|-ować 78 to joke, to be kidding <żartować =żartować ~ASP:pf
prosi|-acz|-ek 110 (little) piglet <prosiak ~DIM:m #piglet|young one|little
wy-|drzeć 166 to tear out, to wrest; (się) to yell (at: na) (informal) <drzeć =wydzierać #out
astrologia 2 astrology
trywialny 6 trivial
akr 43 acre
haftować 90 to embroider =wyhaftować
użerać 38 (się) to battle, to wrangle (with: z) (informal)
jary 148 sown in spring; (stary, ale jary) old but going strong
wy-|mierz|-ać 10 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf #||keep …ing
dopłacać 38 to pay extra =dopłacić
prze-|ludn|-ienie 3 overpopulation <lud #too much|people|(noun)
wy-|słuch|-iwać 1095 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 1 shoelace <sznurować
prze-|grzać 156 to overheat; (się) to overheat, to get too hot <grzać =przegrzewać #too much
s-|koszt|-ować 89 to taste, to try (food) <kosztować #done
odraza 5 disgust, revulsion
hartować 90 to toughen, to harden; (się) to toughen oneself =zahartować
wieńcz|-yć 302 to crown, to top off <wieniec =uwieńczyć #|(verb)
wy-|trwa|-ły 151 persistent, steadfast <wytrwać ~PART:ly #to the end|last|that has …
s-|treśc|-ić 99 to summarise; (się) to be brief, to keep it short <treść =streszczać #down||(verb)
z-|nie-|waż|-ać 10 to insult <znieważyć =znieważyć ~ASP:ipf #make|not|weigh|(verb)
wy-|nurz|-yć 109 to bring to the surface; (się) to surface, to emerge (from: z) =wynurzać #out|dive|(verb)
o-|płak|-any 841 deplorable, sorry (of a state) <opłakać ~PART:ny
słój 964 large jar; ring (in wood)
wy-|zbyć 395 (się) to get rid (of a feeling, a habit: GEN), to shed <zbyć =wyzbywać #out
abstrahować 105 to leave aside (od) (abstrahując od: apart from)
szczelny 6 tight, airtight, watertight
wietrz|-yć 361 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 29 grease, lubricant
chroniczny 0 chronic
od-|dzwon|-ić 225 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 999 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 105 (się) to savour, to relish
na-|darz|-yć 71 (się) to come up, to present itself (of a chance) <darzyć =nadarzać #(faded)
wy-|pijać 22 to drink up <pić =wypić #to the end
uwierać 23 to pinch (of shoes), to chafe
Ukrain|-ka 1 Ukrainian (woman) <Ukrainiec ~SFX:fem
do-|płacić 349 to pay extra <płacić =dopłacać #extra
po-|machać 64 to wave (for a moment) <machać #for a while
sześćset 364 six hundred
po-|zabijać 64 to kill (one after another); (się) to kill each other <zabijać #one by one
chrzc|-iny 93 christening party <chrzcić #|(noun)
za-|kłama|-nie 3 hypocrisy, falsehood <kłamać ~NOM:vn #(faded)|lie|…-ing
wy-|kole|-ić 574 to derail (a train); (się) to go off the rails <kolej =wykolejać #out|track|(verb)
Giewont 213 Giewont (a mountain above Zakopane)
migrować 47 to migrate
kimono 14 kimono
format|-ować 90 to format <format =sformatować ~VRB:ować
prze-|siedl|-ić 173 to resettle, to relocate =przesiedlać #over|settle|(verb)
potykać 22 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
zakrawać 23 to verge (on: na)
o-|barcz|-ać 39 to burden, to saddle (with: INS) <obarczyć =obarczyć ~ASP:ipf #(faded)|shoulder|(verb)
hostel 66 hostel
po-|głaskać 882 to stroke, pat <głaskać =głaskać #a little
tapicerka 1 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 1 trifle, little thing <drobny
gotyk 13 Gothic (style)
roz-|pieścić 412 to spoil, to pamper <pieścić =rozpieszczać #(faded)
minut|-ka 1 a minute, a moment <minuta ~DIM:fn
jedyn|-ak 17 only child (a boy) <jedyny #only|one who
Brytyj|-ka 1 Briton (woman) <Brytyjczyk ~SFX:fem
samoistny 0 spontaneous, arising by itself
prze-|trzeć 166 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) <trzeć =przecierać #through
są-|siedz|-ki 7 neighbourly <sąsiad ~ADJ:ski
usprawniać 16 to improve, to make more efficient <usprawnić =usprawnić
po-|wiewać 85 to flutter; to blow gently <wiać #a little
śmigło 322 propeller
po-|ryw 4 gust; impulse <porywać ~NOM:zero
polem|-izować 281 to argue, to take issue (with: z) <polemika ~VRB:ować
wdow|-iec 102 widower <wdowa #|man
od-|reagować 89 to unwind, to let off (stress) <reagować =odreagowywać #off
gdyb|-ać 38 to speculate, to say “if only” <gdyby #|(verb)
hipopotam 70 hippopotamus
mrow|-isko 65 anthill <mrówka ~SFX:isko
prost|-o-|pad|-ły 54 perpendicular ~CMP:compound #straight||fall
piec|-yk 18 small stove, heater <piec² ~DIM:m #stove|little
łotew|-ski 7 Latvian <Łotwa ~ADJ:ski
u-|chyb|-ienie 3 breach, failing #(faded)|miss|(noun)
zapaśnik 17 wrestler
wz-|lot 9 rise (wzloty i upadki: ups and downs) <wzlecieć ~NOM:zero
podł|-ość 8 meanness, a vile act <podły ~SFX:osc
za-|jad|-ać 22 to eat with relish; (się) to tuck in, to feast (on: INS) <jadać #lost in it
wędz|-ony 30 smoked (of fish, meat) <wędzić ~PART:ny
herba|t|-nik 168 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 11 to display, to emphasise <eksponować =eksponować ~ASP:pf
u-|święc|-ić 69 to sanctify <święty =uświęcać ~VRB:ić #make
przy-|stosow|-ywać 84 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
roz-|top|-ić 42 to melt; (się) to melt away <topić =roztapiać #apart|melt|(verb)
usposobienie 3 disposition, temperament
staczać 22 to fight (a battle); (się) to roll down, go downhill =stoczyć
wy-|krzyk|-nik 18 exclamation mark; interjection <wykrzyknąć ~SFX:nik
u-|gas|-ić 114 to put out (a fire); to quench <gasić =gasić #done
mikrofalowy 0 microwave
od-|pad|-ek 20 scrap, piece of waste <odpaść ~NOM:ek
spostrzec 975 to notice, spot; (się) to realise, to catch on =spostrzegać
żurawina 5 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
głup|-stwo 14 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 59 heartburn
minimal|-izować 12 to minimise <minimalny =zminimalizować ~VRB:ować
sztabka 1 bar (of gold)
usnąć 289 to fall asleep =usypiać
grzywa 5 mane
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
ziścić 1138 (się) to come true (bookish)
żywopłot 9 hedge
po-|drzeć 166 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 3 X-ray <prześwietlić ~NOM:vn
kropl|-ówka 1 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
słoweń|-ski 7 Slovenian <Słowenia ~ADJ:ski
za-|czerwien|-ić 108 to redden; (się) to blush <czerwienić =czerwienić #done
Hiszpan|-ka 1 Spaniard (woman) <Hiszpan ~SFX:fem
zbro|-ić 1122 to arm <zbroja =uzbroić #arms, gear|(verb)
u-|tlen|-ić 108 to oxidise; to bleach (hair) <tlen =utleniać #make||(verb)
zjeżdż|-alnia 36 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 15 to dry; to drain <suszyć =osuszać #all over
nie-|u-|wag|-a 59 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 39 to equip, to fit out (with: w) <wyposażyć =wyposażyć
na-|maszcz|-enie 3 anointing; solemnity <namaścić ~NOM:vn
z-|wodz|-ić 1150 to deceive, lead on <wodzić =zwieść #aside
hurt|-owy 0 wholesale <hurt ~ADJ:owy
z-|wabić 42 to lure <wabić =wabić #done
mruczeć 146 to purr; to mutter
jogging 13 jogging
wod|-o-|rost 79 seaweed <woda ~CMP:compound #water||grow
chrupi|-ący 19 crunchy, crisp <chrupać ~PART:acy
schab 4 pork loin
foto|radar 29 speed camera <radar ~CMP:compound #photo|radar
kram 4 market stall; trouble, bother (informal)
po-|wędrować 78 to wander, to hike <wędrować =wędrować ~ASP:pf
za-|niż|-yć 15 to understate, to set too low <niski =zaniżać ~VRB:ić #too much|low
wibrować 47 to vibrate
populista 41 populist
od-|kurz|-ać 22 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf #||keep …ing
honor|-ować 12 to accept (a card, a ticket); to honour <honor ~VRB:ować
wychylić 50 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylać
westchnąć 76 to sigh =wzdychać
za-|martw|-iać 22 (się) to worry oneself sick <martwić ~ASP:ipf #to death||keep …ing
brat|-anica 26 niece (a brother’s daughter) <brat #|daughter of
wyginać 16 to bend (out of shape); (się) to bend, to get bent =wygiąć
pod-|pier|-ać 16 to prop up, to support; (się) to lean (on a stick) <podeprzeć =podeprzeć ~ASP:ipf #under|push|keep …ing
pierdolni|-ęty 67 crazy, nuts (vulgar) <pierdolnąć ~PART:ny
w-|plątać 396 to entangle; (się) to get mixed up (in: w) <plątać =wplątywać #into
hałas|-ować 47 to make noise, be noisy <hałas ~VRB:ować
równoważyć 94 to balance, to offset =zrównoważyć
u-|miłow|-any 0 beloved (bookish) <miłować ~PART:ny #(faded)|love|…-ed
po-|ron|-ić 108 to miscarry, to have a miscarriage #(faded)|drop|(verb)
oszołomić 42 to stun, to daze =oszałamiać
prze-|cen|-iać 39 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf #||keep …ing
drap|-acz 57 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
promieni|-ować 47 to radiate <promień ~VRB:ować
oślepiać 16 to blind, dazzle =oślepić
nieugięty 67 unyielding <ugiąć
ramiącz|-ko 51 strap (of a dress) <ramię ~DIM:fn
skos 4 slant; (na skos) diagonally
za-|nie-|czyszcz|-ać 10 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf #|||keep …ing
praw|-ak 17 right-winger (contemptuous) <prawy ~SFX:agent
czereśnia 36 sweet cherry
s-|pleść 556 to interlace, to weave together <pleść =splatać #together
kożuch 198 sheepskin coat; skin (on milk)
przy-|tom|-ny 6 conscious, alert ~ADJ:ny #at|that
pod-|szyć 104 to line (a garment); (się) to pass oneself off as (somebody: pod) <szyć =podszywać #under
pieścić 866 to caress, to fondle =popieścić
prze-|cen|-ić 108 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 124 to authorise =upoważnić
o-|pierdolić 175 to tell off (vulgar); to eat up (vulgar) <pierdolić =opierdalać #(faded)
roz-|po-|ścier|-ać 124 to spread out (wings, arms); (się) to stretch, to extend <rozpostrzeć =rozpostrzeć ~ASP:ipf #outwards|(faded)|spread|(verb)
zatykać 16 to block, plug =zatkać
ode-|pchnąć 95 to push away, to repel <pchnąć =odpychać #away
kozi|-o-|roż|-ec 454 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
niderlandzki 7 Dutch
stóg 220 haystack
dawk|-ować 90 to dose <dawka ~VRB:ować #dose
roz-|grzesz|-enie 3 absolution <rozgrzeszyć ~NOM:vn
szczypać 347 to pinch; to sting =uszczypnąć
kredens 4 sideboard, dresser
wędk|-ować 132 to fish (with a rod) <wędka ~VRB:ować
roze-|drzeć 547 to tear (apart), to rip <drzeć =rozdzierać #apart
o-|słab|-nąć 391 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
s-|kłóc|-ony 30 at odds (with: z) <skłócić ~PART:ny
słomi|-any 0 straw <słoma #|(adjective)
od-|wilż 92 thaw <wilgoć #(faded)
wlec 1072 to drag; (się) to drag on; to drag oneself along
po-|parz|-yć 15 to burn, scald <parzyć =parzyć #done
nie-|do-|żyw|-ienie 3 malnutrition <żywić ~NOM:vn #not|to the end|feed
grzmot 9 clap of thunder <grzmieć
w-|głęb|-ienie 3 hollow, dent <głęboki #into|deep|(noun)
roz-|pak|-ować 11 to unpack, unwrap; (się) to unpack (one’s things) <pakować =rozpakowywać #un-
za-|mraż|-ać 10 to freeze (something) <zamrozić =zamrozić ~ASP:ipf #||keep …ing
rokować 170 to bode (well, badly); to negotiate
tchórz|-yć 247 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
gośc|-ina 5 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
prze-|radz|-ać 85 (się) to turn, to develop (into: w) <przerodzić =przerodzić ~ASP:ipf #||keep …ing
ob-|rabować 11 to rob <rabować =rabować #all over
prze-|chylać 22 to tilt; (się) to lean over, to tilt <przechylić =przechylić ~ASP:ipf
od-|ludzi|-e 73 the middle of nowhere #away|people
wy-|kombinować 78 to figure out, come up with (informal) <kombinować =kombinować #out
strumyk 18 brook, little stream <strumień
u-|łask|-aw|-ić 42 to pardon <łaskawy =ułaskawiać ~VRB:ić #make
wegetari|-anka 1 vegetarian (a woman) <wegetarianin ~SFX:fem
ostatek 20 remnant, the last of
po-|spać 520 to sleep for a bit <spać #a while
ożywiać 10 to bring to life, liven up =ożywić
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
o-|klep|-any 0 hackneyed, trite <klepać ~PART:ny #all around|pat
z-|niżać 22 to lower; (się) to come lower; to stoop (to: do) <zniżyć =zniżyć ~ASP:ipf #down|low
z-|nie-|wal|-ać 63 to enslave, to subdue; to captivate <zniewolić =zniewolić ~ASP:ipf #make|not|free|(verb)
mal|-ar|-ka 1 painter (a woman) <malarz ~SFX:fem
pieg 18 freckle
mdl|-eć 471 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
precyzować 47 to specify, to state exactly =sprecyzować
za-|głęb|-ić 569 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <głęboki =zagłębiać ~VRB:ić #(faded)
z-|węż|-ać 10 to make narrower; (się) to get narrower <zwęzić =zwęzić ~ASP:ipf #make|narrow|keep …ing
o-|krąż|-ać 16 to circle, go round <okrążyć =okrążyć ~ASP:ipf #||keep …ing
karmel|-owy 0 caramel <karmel ~ADJ:owy
wiktoriański 7 Victorian
rzodkiew|-ka 1 radish <rzodkiew ~DIM:fn
wy-|stygnąć 190 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
przeginać 23 to go too far (informal); to bend =przegiąć
rumieniec 186 blush
o-|pierdalać 38 to tell off (vulgar); (się) to loaf about (vulgar) <opierdolić =opierdolić ~ASP:ipf
koniczyna 5 clover
grzmieć 705 to thunder =zagrzmieć
prze-|dzier|-ać 16 to tear; (się) to fight one’s way through <przedrzeć =przedrzeć ~ASP:ipf #through|tear|keep …ing
zwięzły 1149 concise
delegować 60 to delegate =oddelegować
Afryk|-anin 211 African (a man) <Afryka ~SFX:inhab
o-|śmiel|-ać 23 to encourage, to make bold; (się) to dare <ośmielić =ośmielić ~ASP:ipf #||keep …ing
drzazga 59 splinter
prze-|męcz|-yć 15 to overtire, to strain; (się) to overdo it, to get overtired <męczyć =przemęczać #too much
firanka 1 net curtain
za-|ślepi|-ony 30 blinded, infatuated <zaślepić ~PART:ny
roz-|gałęz|-ić 935 (się) to branch off, to fork <gałąź =rozgałęziać #apart||(verb)
kapsel 163 bottle cap
po-|świadcz|-ać 63 to certify, to attest <poświadczyć =poświadczyć ~ASP:ipf #||keep …ing
monotonny 6 monotonous
na-|liczać 97 to charge (interest); to count up <naliczyć =naliczyć ~ASP:ipf
s-|film|-ować 11 to film <filmować =filmować #done
bluszcz 81 ivy
ob-|darz|-ać 39 to bestow (on somebody), endow <obdarzyć =obdarzyć ~ASP:ipf #||keep …ing
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 26 fire extinguisher <gasić #put out|thing for
żyto 145 rye
modernizować 294 to modernise =zmodernizować
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 1131 to scoff, to gobble up <żreć =żreć ~ASP:pf
wapień 139 limestone <wapno
reżyser|-ować 60 to direct (a film, a play) <reżyser =wyreżyserować ~VRB:ować
turban 4 turban
yerba 5 yerba (mate tea)
jędza 26 hag, shrew
realista 41 realist
homar 136 lobster
ze-|skan|-ować 11 to scan <skanować =skanować #done
zapełniać 39 to fill up =zapełnić
bez-|granicz|-ny 0 boundless <granica ~ADJ:ny #without|limit
o-|kalecz|-ać 10 to mutilate, to maim; (się) to harm oneself <okaleczyć =okaleczyć ~ASP:ipf #||keep …ing
przy-|puścić 99 to suppose; to launch (an attack) <puścić =przypuszczać #to
harfa 5 harp
puchnąć 927 to swell =spuchnąć
korona|wirus 70 coronavirus <wirus #crown|virus
roz-|pędzać 39 to disperse (a crowd); (się) to pick up speed <rozpędzić =rozpędzić ~ASP:ipf
igrać 22 to toy (with), to trifle <grać
skreślać 22 to cross out =skreślić
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 23 to put (someone) off <obrzydzić =obrzydzić
do-|szukać 357 (się) to find, to discover (after a search) <szukać =doszukiwać #as far as
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
za-|smak|-ować 78 to taste good to (somebody); to get a taste of <smakować #start
prze-|budzić 53 to wake; (się) to wake up <budzić =przebudzać #done
chleb|-ek 20 (little) loaf, bread <chleb ~DIM:m
przebaczać 16 to forgive <przebaczyć =przebaczyć
ostryga 59 oyster
s-|prywat|-yzować 11 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 22 to hear confession; (się) to confess =wyspowiadać
niezdarny 0 clumsy
o-|chło|-nąć 165 to calm down, to recover (from: z); to cool down #(faded)|cool|(verb)
przy-|śn|-ić 228 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 1 liver (as food) <wątroba ~DIM:fn
przeliczać 39 to count (over); to convert (money) =przeliczyć
za-|dasz|-yć 15 to roof over <dach #over|roof|(verb)
tuszować 60 to cover up, to hush up =zatuszować
kowadło 120 anvil
na-|jebać 187 to beat up (DAT) (vulgar); (się) to get drunk (vulgar) <jebać #(faded)
u-|tożsam|-ić 42 to identify, to equate (with: z); (się) to identify (with: z) <tożsamość =utożsamiać #make|identical|(verb)
gnać 239 to race, rush; to drive (cattle)
z-|dusić 114 to stifle, suppress <dusić #done
kiwnąć 76 to nod (once), to beckon <kiwać =kiwać
przy-|sparz|-ać 75 to bring, to cause (somebody trouble, joy: DAT GEN) <przysporzyć =przysporzyć ~ASP:ipf #extra|plenty|(verb)
rumien|-ić 493 (się) to blush <rumiany =zarumienić ~VRB:ić
s-|komplet|-ować 11 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
do-|ust|-ny 0 oral (of a medicine) <usta ~ADJ:ny #into|mouth
włóczyć 140 (się) to roam, wander
prze-|termin|-ować 56 (się) to go past its use-by date <termin ~VRB:ować #past
rozpacz|-liwy 45 desperate <rozpacz ~ADJ:liwy
prze-|chadz|-ać 16 (się) to stroll <chodzić ~ASP:ipf #through||keep …ing
zaciekły 155 fierce, bitter
adaptować 12 to adapt, to convert =zaadaptować
twaróg 220 curd cheese, white cheese
śpiew|-acz|-ka 1 singer (a woman) <śpiewak ~SFX:fem
za-|gotow|-ać 11 to bring to the boil; (się) to come to the boil <gotować =zagotowywać #starting
nieoceniony 30 invaluable <ocenić
śliwa 5 plum tree
pięć|-dziesiąt|-ka 1 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
równ|-ik 18 equator <równy #equal|thing
estoń|-ski 7 Estonian <Estonia ~ADJ:ski
roze-|śmiać 313 (się) to burst out laughing <śmiać #starting
za-|adres|-ować 11 to address (an envelope) <adresować =adresować #done
obses|-yjny 0 obsessive <obsesja ~INTL:yjny
u-|osab|-iać 85 to embody, to personify <osoba #make|person
za-|chmurz|-enie 3 cloud, cloudiness (in a forecast) <zachmurzyć ~NOM:vn
z-|dech|-ły 54 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
wy-|drążyć 15 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 71 (się) to do (someone) a service <służyć #to
wy-|płakać 534 to cry out, to cry (one’s eyes) out; (się) to have a good cry <płakać =wypłakiwać #out
od-|delegować 11 to delegate, to second <delegować =delegować ~ASP:pf
przy-|równ|-ać 96 to compare, to liken (to: do) <równać =przyrównywać #to
sprzątnąć 95 to tidy up, clear away; to snatch away (informal)
koszerny 0 kosher
za-|smuc|-ić 290 to sadden; (się) to become sad <smucić =smucić #done
na-|grzewać 208 to warm up, to heat; (się) to warm up, to get hot <nagrzać =nagrzać ~ASP:ipf
od-|wzajemn|-ić 37 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
wy-|wyższ|-ać 38 to exalt, to put above others; (się) to put on airs <wysoki #make|higher|(verb)
prze-|zyw|-ać 97 to call names <przezwać =przezwać ~ASP:ipf #over again|call|keep …ing
slalom 4 slalom
nie-|fajny 0 not nice, uncool (informal) <fajny ~ADJ:neg
u-|czesać 414 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
wy-|kładz|-ina 5 fitted carpet, floor covering <wykładać #all over|lay|thing
sonet 9 sonnet
pysk|-ować 132 to talk back, to be cheeky (informal) <pysk ~VRB:ować
o-|panow|-ywać 184 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 27 tenor (singer)
sezam 4 sesame
przygnębiony 30 depressed, downcast
segregować 90 to sort (rubbish, papers) =posegregować
na-|walać 38 to break down, to play up (informal); to bang, to pound (informal) <nawalić =nawalić ~ASP:ipf
u-|sam|-o-|dziel|-n|-ić 249 (się) to become independent <samodzielny =usamodzielniać ~VRB:ić #make
stygnąć 379 to cool down, go cold =wystygnąć
dłuto 145 chisel
za-|barw|-ić 37 to dye, to tinge <barwić =barwić #done
profilaktycz|-ny 0 preventive <profilaktyka ~ADJ:ny
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 185 to distribute
błonnik 18 (dietary) fibre
spół|głos|-ka 1 consonant <głos ~NPFX:degree #together|voice|thing
za-|tycz|-ka 1 plug, stopper; (do uszu) earplug <zatkać ~NOM:ek #shut|poke|thing
surfing 13 surfing
zwierzać 22 (się) to confide (in: DAT) <zwierzyć =zwierzyć
rozszczepić 42 to split =rozszczepiać
rekompensować 237 to make up for, to compensate =zrekompensować
rozbieżny 0 divergent
na-|grzać 156 to warm up, to heat; (się) to warm up, to get hot <grzać =nagrzewać #done
s-|kurczyć 15 to shrink something; (się) to shrink <kurczyć =kurczyć #done
sień 123 hallway (in an old house)
cynik 17 cynic
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 5 margarine
po-|śpieszyć 71 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 542 to exceed, surpass =przewyższać
ob-|rzuc|-ić 69 to pelt (with: INS) <rzucić =obrzucać #all over
wagary 80 truancy (iść na wagary: to play truant)
my|-dl|-ić 802 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 247 to vouch (for: za) <ręka =poręczyć #|(verb)
zgraja 564 gang, pack
wy-|prosić 114 to ask (somebody) to leave; to obtain by begging <prosić =wypraszać #out
do-|żyl|-ny 0 intravenous <żyła ~ADJ:ny #into|vein
czop 647 plug, bung
kłębek 20 ball (of wool)
prac|-owit|-ość 8 diligence <pracowity ~SFX:osc
rozważny 6 thoughtful, prudent <rozwaga
plot|-k|-ować 256 to gossip <plotka ~VRB:ować
kląć 736 to swear, to curse =zakląć
kanar|-ek 110 canary #Canary Islands|(noun)
za-|sięgnąć 76 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
o-|krąż|-yć 15 to circle, go round <krążyć =okrążać #around
podwinąć 164 to roll up, tuck up =podwijać
daremny 0 futile, vain
dżdżownica 26 earthworm
wy-|cel|-ować 11 to take aim <celować =celować #out|target|(verb)
zamilknąć 190 to fall silent
przeźroczysty 113 transparent, see-through (another spelling of przezroczysty)
warzywn|-iak 18 greengrocer’s; vegetable garden (informal) <warzywo #|thing
roz-|dwoj|-enie 3 split (rozdwojenie jaźni: split personality) <rozdwoić ~NOM:vn
aligator 136 alligator
rościć 933 to claim, to lay claim (to: do)
u-|nie-|zależn|-ić 37 to make independent; (się) to become independent (of: od) <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 51 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 358 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 52 Esperanto
u-|mundur|-owanie 3 uniforms <mundur #(faded)|uniform
opróżniać 39 to empty =opróżnić
nieobliczalny 0 unpredictable, capable of anything <obliczyć
wyburzać 97 to demolish, pull down =wyburzyć
przy-|trafiać 23 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 47 to correspond
z-|redagować 11 to edit <redagować =redagować ~ASP:pf
palnąć 91 to blurt out; to bang, to hit (informal)
na-|świetl|-ić 173 to expose, to irradiate; to shed light on <światło =naświetlać #onto|light|(verb)
u-|mebl|-ować 11 to furnish <meblować =meblować #done
prze-|sądz|-ać 124 to settle, to decide (the outcome); to prejudge <przesądzić =przesądzić ~ASP:ipf #||keep …ing
sprzeczka 1 quarrel, tiff
wściekać 38 (się) to get furious <wściec =wściec
prze-|chow|-alnia 36 left-luggage office <przechować ~SFX:place #through|keep
s-|cal|-ać 10 to merge, to unite <scalić =scalić ~ASP:ipf #||keep …ing
trolejbus 4 trolleybus
przy-|mroz|-ek 25 ground frost <mróz #a little|frost|thing
chustka 1 headscarf, kerchief
w-|top|-ić 42 to melt into; (się) to blend in <topić =wtapiać #in|melt|(verb)
w-|słuchać 133 (się) to listen intently (to: w) <słuchać =wsłuchiwać #into
ob-|win|-ić 108 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
rozmaryn 4 rosemary
portier 27 porter, doorman
na-|ślad|-owa|-nie 384 imitation <naśladować ~NOM:vn
kieszon|-k|-owy 0 pocket (as in pocket dictionary) <kieszonka ~ADJ:owy
drwina 5 mockery
złodziej|-ka 1 thief (a woman) <złodziej ~SFX:fem
roz-|dzierać 10 to tear (apart), to rip <rozedrzeć =rozedrzeć ~ASP:ipf
nie-|czu|-ły 54 insensitive, unfeeling <czuły ~ADJ:neg
za-|dasz|-enie 3 roof, shelter <dach #over|roof|(noun)
za-|wstydz|-ać 16 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf #||keep …ing
sprośny 6 bawdy, smutty
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 19 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 68 setting off (on a march) <marsz #out
wiąz 4 elm
za-|dłuż|-ać 22 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf #||keep …ing
zakopywać 126 to bury =zakopać
s-|krad|-ać 16 (się) to creep, to sneak up <kraść #(faded)|steal|(verb)
konserwować 12 to preserve, to maintain =zakonserwować
płot|-ek 20 hurdle; little fence <płot ~DIM:m
po-|pływ|-ać 64 to swim for a while <pływać #a while
u-|kłuć 154 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
niezaprzeczalny 0 undeniable <zaprzeczać
dociekać 38 to try to find out, to inquire into (bookish) =dociec
nie-|rób 811 lazybones, layabout (informal) <robić #not|work
pod-|wieczor|-ek 324 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 6 meticulous
prze-|szczepić 42 to transplant, to graft <szczepić =przeszczepiać #across|graft
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 190 to blossom, flourish <kwitnąć =rozkwitać #starting
aktyw 4 activists (of a party) <aktywny
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
szarpnąć 76 to tug, to jerk; (się) to splash out (on: na) (informal) <szarpać =szarpać
pesymista 41 pessimist
za-|alarm|-ować 11 to alert, to raise the alarm <alarmować =alarmować #done
pien|-ić 863 (się) to foam, to froth; to rage (informal) <piana #|(verb)
oplatać 124 to wind round =opleść
reszka 1 tails (orzeł czy reszka: heads or tails)
marz|-nąć 501 to be freezing cold, to freeze =zmarznąć #frost|(verb)
od-|blokow|-ywać 84 to unblock, to unlock <odblokować =odblokować ~ASP:ipf
czołgać 16 (się) to crawl
za-|wierz|-yć 15 to trust, to put one’s trust (in: DAT) <wierzyć =zawierzać #(faded)
w-|kraść 397 (się) to creep in <kraść =wkradać #in
rog|-al|-ik 168 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 1142 to get cold, to freeze <marznąć =marznąć #done
nadęty 67 puffed-up, pompous
prze-|wietrz|-yć 109 to air (a room) <wietrzyć =wietrzyć #through
soczewica 26 lentils
nierozłączny 0 inseparable
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 16 (się) to collide, to crash (with: z) <zderzyć =zderzyć
klas|-ówka 1 class test (at school) <klasa ~SFX:owka #class
na-|mierz|-ać 97 to locate, to track down <namierzyć =namierzyć ~ASP:ipf #||keep …ing
prze-|noc|-ować 89 to stay the night; to put up for the night <nocować =nocować #through|night
u-|podobn|-ić 37 to make similar (to: do); (się) to become like (do) <podobny =upodabniać ~VRB:ić #make
szwagier|-ka 1 sister-in-law <szwagier ~SFX:fem
za-|dom|-ow|-ić 37 (się) to settle in, to feel at home <domowy ~VRB:ić #make
za-|niż|-ać 39 to understate, to set too low <zaniżyć =zaniżyć ~ASP:ipf #too much|low|(verb)
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
markiz 62 marquis
wy-|migać 96 (się) to wriggle out (of: od) (informal) <migać =wymigiwać #out
pochopny 6 hasty, rash
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
od-|wzajemn|-iać 75 to return, reciprocate <odwzajemnić =odwzajemnić ~ASP:ipf #||keep …ing
ofiarow|-ywać 836 to offer; to give (as a gift) <ofiarować #offer|keep …ing
tunika 24 tunic
s-|prost|-ować 11 to correct, put right <prosty ~VRB:ować #done|straight
plątać 869 to tangle; (się) to get tangled =zaplątać
lokalizować 12 to locate, to pinpoint =zlokalizować
wydarzać 23 (się) to happen, to occur <wydarzyć =wydarzyć
poważać 97 to respect, to hold in esteem (bookish)
tyrać 38 to slave away (informal)
pod-|wieźć 879 to give a lift <wieźć =podwozić #up to
ślizgać 16 (się) to slide, slither; to skate
łaskotać 775 to tickle =połaskotać
dławić 268 to choke, to stifle; (się) to choke (on: INS) =zadławić
wy-|cisz|-ać 16 to mute, to quieten; (się) to calm down <wyciszyć =wyciszyć ~ASP:ipf #||keep …ing
za-|tankować 11 to fill up with petrol <tankować =tankować ~ASP:pf
u-|święc|-ać 63 to sanctify (cel uświęca środki: the end justifies the means) <uświęcić =uświęcić ~ASP:ipf #||keep …ing
legitym|-ować 12 to check (somebody’s) papers; (się) to show one’s ID; to hold (a title: INS) <legitymacja =wylegitymować #ID card|(verb)
hiacynt 709 hyacinth
po-|wąchać 96 to smell, take a sniff <wąchać =wąchać #a little
uciszać 22 to silence, quieten =uciszyć
za-|plątać 396 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
wy-|łudz|-ać 39 to wheedle, to swindle (out of: od) <wyłudzić =wyłudzić ~ASP:ipf #out|delude|(verb)
u-|ś-|cisnąć 288 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
pod-|koch|-iwać 219 (się) to have a secret crush (on: w) <kochać ~ASP:ipf #secretly
odchylać 10 to tilt back; (się) to deviate <odchylić =odchylić
na-|maśc|-ić 99 to anoint <maść =namaszczać #onto||(verb)
na-|dep|-nąć 76 to tread (on: na) <deptać ~VRB:once #onto|tread|once
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzaskać 34 to smash to pieces <trzaskać #apart
prze-|pchnąć 76 to push through; (się) to push one’s way through <pchnąć =przepychać #through
roz-|ład|-unek 25 unloading <rozładować #un-|load|(noun)
równ|-o-|mier|-ny 6 even, uniform <równy ~CMP:compound #even||measure
wilcz|-yca 26 she-wolf <wilk ~SFX:fem
piać 861 to crow =zapiać
kaleka 24 cripple (offensive), disabled person
koliber 485 hummingbird
za-|gęszcz|-ać 208 to thicken <zagęścić =zagęścić ~ASP:ipf #||keep …ing
ziarn|-ko 51 grain, small seed <ziarno ~DIM:fn
z-|bliż|-eni|-owy 0 contactless (of a card) <zbliżenie ~ADJ:owy #make|close|…-ing
wy-|patrzyć 15 to spot, to make out <patrzyć =wypatrywać #out
zez 167 squint (of the eyes)
za-|goić 142 (się) to heal <goić =goić #over
zdzierać 22 to tear off; to fleece =zedrzeć
prosi|-ak 55 piglet <prosię #|thing
wy-|brnąć 76 to get out (of a mess: z) <brnąć #out
satysfakcjon|-ować 158 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
do-|chować 34 to keep (a secret, one’s word); (się) to survive <chować #to the end|keep
za-|szok|-ować 56 to shock <szokować =szokować ~ASP:pf
po-|płacać 23 to pay, be worth it (bookish) <płacić #(faded)
penicylina 5 penicillin
po-|rysować 56 to scratch (a surface); to draw for a while <rysować #all over
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
zadrzeć 550 to pull up; to fall foul (of: z) =zadzierać
ostrz|-yć 850 to sharpen <ostry =naostrzyć ~VRB:ić
pod-|po-|rządkow|-ywać 184 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 623 to baptise <chrzest =ochrzcić
nie-|dokładny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 44 Gaul
z-|budzić 53 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 364 nine hundred
plot|-k|-ar|-a 28 gossip (a woman; informal) <plotka #weave|thing|one who
aranżować 60 to arrange, to set up =zaaranżować
szczenię 138 pup, puppy
po-|wiać 227 to blow (of the wind) <wiać =wiać ~ASP:pf
prze-|chlapać 187 to blow it (informal); (mieć przechlapane) to be in trouble (informal) <chlapać #through
za-|spać 1115 to oversleep <spać #too long
odprężać 63 (się) to relax, unwind =odprężyć
o-|swaj|-ać 38 to tame; (się) to get used (to: z) <oswoić =oswoić ~ASP:ipf #make|one’s own|(verb)
szczędzić 998 to spare, stint
flaming 55 flamingo
ślub|-ować 105 to vow, to swear solemnly <ślub #vow|(verb)
metafor|-yczny 0 metaphorical <metafora ~INTL:yczny
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 11 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 1097 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
pod-|liz|-ywać 270 (się) to suck up (to: DAT) <podlizać =podlizać ~ASP:ipf
na-|wod|-nić 37 to irrigate; to hydrate; (się) to drink enough <woda =nawadniać #full|water
za-|ostrz|-ać 16 to sharpen; to tighten up (rules); (się) to get worse, to intensify <zaostrzyć =zaostrzyć ~ASP:ipf #||keep …ing
po-|rast|-ać 63 to grow over, to cover <porosnąć =porosnąć ~ASP:ipf #all over|grow|(verb)
s-|kos|-ić 114 to mow <kosić =kosić #done
marszczyć 94 to wrinkle, crease =zmarszczyć
u-|doskonal|-ać 39 to perfect, to improve <udoskonalić =udoskonalić ~ASP:ipf #||keep …ing
roz-|gorycz|-enie 3 bitterness, resentment <gorycz #(faded)|bitterness|(noun)
od-|wad|-niać 208 to dehydrate; to drain; (się) to get dehydrated <odwodnić =odwodnić ~ASP:ipf #away|water|keep …ing
za-|świecić 253 to switch on (a light); to light up; (się) to light up, to come on <świecić =zaświecać #starting
s-|tycz|-ny 0 tangent, touching at one point <stykać ~ADJ:ny #together|touch|of …
wy-|klu|-ć 104 (się) to hatch =wykluwać #out|peck
s-|kłócić 69 to set against each other, to divide <kłócić #(faded)
z-|gol|-ić 1134 to shave off <golić #off
pieni|-ek 864 stump <pień ~DIM:m
zamieć 393 snowstorm
na-|słonecz|-nienie 3 sunshine, exposure to the sun <słońce #full|sun
z-|bywać 208 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
po-|gard|-liwy 45 contemptuous <pogarda ~ADJ:liwy
popielniczka 1 ashtray <popiół
uf|-ny 6 trusting <ufać ~ADJ:ny
za-|akcent|-ować 11 to stress, emphasise <akcentować =akcentować #done
prze-|czuwać 75 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
bez-|wstyd|-ny 6 shameless <wstyd ~ADJ:ny #without|shame
uginać 16 to bend; (się) to sag, give way =ugiąć
do-|finans|-ować 11 to subsidise <finansować #extra
klimatyzator 43 air conditioner <klimat
pod-|świadom|-y 0 subconscious <świadomy #under|conscious
za-|serwować 56 to serve (food, a ball) <serwować =serwować #done
rozum|-ować 105 to reason <rozum ~VRB:ować
punktualny 6 punctual
wy-|wiesz|-ać 39 to hang out, put up (a notice) <wywiesić =wywiesić ~ASP:ipf #out|hang|keep …ing
roz-|lecieć 183 (się) to fall to pieces; to scatter <lecieć =rozlatywać #apart
z-|nie-|czul|-ać 63 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf #|||keep …ing
wy-|spowiadać 96 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
po-|skarż|-yć 71 (się) to complain <skarżyć =skarżyć #done
puzon 4 trombone
chichotać 620 to giggle =zachichotać
od-|gór|-ny 0 top-down, imposed from above <górny ~ADJ:ny #from|top
bez-|trosk|-a 24 carefree mood <troska #without|care
prze-|chadz|-ka 1 stroll <przechadzać ~NOM:ek #through|go|thing
u-|publ|-iczn|-iać 97 to make public <upublicznić =upublicznić ~ASP:ipf #|||keep …ing
trud|-n|-ić 1026 (się) to do for a living <trudny ~VRB:ić
prze-|pędzić 53 to chase away, to drive off <pędzić =przepędzać #over
prze-|studiować 89 to study closely <studiować =studiować #through
s-|panik|-ować 56 to panic <panikować =panikować #done
galareta 21 aspic, jelly
po-|gardzać 39 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 105 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 228 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 1116 to shake <trząść =trząść ~ASP:pf
punktualn|-ość 8 punctuality <punktualny ~SFX:osc
klepnąć 76 to pat, to slap <klepać =klepać
od-|wrot|-n|-ość 8 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 63 to chirp
za-|komunikować 11 to announce, to communicate <komunikować =komunikować ~ASP:pf
niedopatrzenie 3 oversight
prze-|języcz|-yć 109 (się) to make a slip of the tongue <język #past||(verb)
roz-|ładow|-ywać 411 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 39 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
gryz 70 bite (of food; informal) <gryźć
u-|koić 1041 to soothe <koić =koić #done
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
poślizgnąć 76 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 1 (little) apple tree <jabłoń ~DIM:fn
wieko 65 lid (of a box or coffin)
w-|pędz|-ić 238 to drive somebody (into debt, despair: w) <pędzić =wpędzać #into|drive|(verb)
fantazjować 105 to fantasise
nie-|trzeźwy 0 drunk, not sober <trzeźwy ~ADJ:neg
tenis|-ówka 1 plimsoll, gym shoe <tenis
aprob|-ować 294 to approve <aprobata =zaaprobować #approval|(verb)
wścibski 7 nosy
grabie 205 rake (for leaves) <grabić
kalecz|-yć 335 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
wy-|krw|-aw|-ić 42 (się) to bleed to death <krwawić #to the end
spostrzegać 39 to notice, spot <spostrzec =spostrzec
tytuł|-ować 60 to title, to give a title to <tytuł =zatytułować ~VRB:ować
wy-|dzierać 22 to tear out, to wrest; (się) to yell, to bawl (at: na) (informal) <wydrzeć =wydrzeć ~ASP:ipf
nie-|szczery 148 insincere <szczery ~ADJ:neg
w-|nik|-nąć 76 to penetrate, to get into (w) =wnikać #into|pass|(verb)
drąg 18 pole, bar
wy-|kop|-ywać 126 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
aksamit 9 velvet
odnajdować 47 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć
wy-|trop|-ić 42 to track down <tropić =tropić #out
u-|szczeln|-iać 10 to seal, to make tight <uszczelnić =uszczelnić ~ASP:ipf #||keep …ing
przy-|chylić 175 to tilt towards; (się) to agree, to grant (a request) <chylić =przychylać #towards
błahostka 1 trifle, trivial matter
zarozumiały 151 conceited
pręż|-ny 6 dynamic, thriving; springy <prężyć ~ADJ:ny
cielę 138 calf
warcaby 80 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 893 to fast <post
prze-|mierz|-yć 109 to travel across, to cover (a distance) <mierzyć =przemierzać #across
za-|strzegać 75 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
winieta 21 motorway toll sticker
roz-|budzać 22 to wake up fully; to arouse, to stir <rozbudzić =rozbudzić ~ASP:ipf
wy-|przedawać 524 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 85 to burst out, to billow (of flames, smoke) =buchnąć
wy-|logować 11 to log out; (się) to log out (of: z) <logować =wylogowywać #out
wy-|regul|-ować 11 to adjust <regulować =regulować #to the end
grejpfrut 371 grapefruit
dźgnąć 95 to stab, jab =dźgać
z-|sum|-ować 11 to add up <sumować =sumować ~ASP:pf
rąbać 346 to chop (wood) =porąbać
u-|bó|-stwi|-ać 23 to adore, to worship <bóstwo #make|||(verb)
po-|gardzić 189 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
u-|podabn|-iać 22 to make similar (to: do); (się) to become like (do) <upodobnić =upodobnić ~ASP:ipf #||keep …ing
wy-|cen|-iać 239 to value, put a price on <wycenić =wycenić ~ASP:ipf #||keep …ing
wy-|trenować 11 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 6 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
od-|stres|-ować 89 (się) to unwind, to relax <stres ~VRB:ować #un-
magister|-ka 1 master’s degree; master’s thesis (informal) <magister #|thing
po-|dwaj|-ać 39 to double; (się) to double <podwoić =podwoić ~ASP:ipf #make|two|(verb)
przemknąć 91 to flash by, slip past =przemykać
o-|pustosz|-eć 128 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 174 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
kłam|-czuch|-a 137 liar, fibber (a woman) <kłamczuch #lie|one who|female
wy-|zysk|-iwać 127 to exploit <wyzyskać =wyzyskać ~ASP:ipf
na-|trafiać 75 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
sadzawka 1 small pond
nie-|mądry 148 unwise, silly <mądry ~ADJ:neg
rezydować 47 to reside
od-|cin|-k|-owy 0 in sections, by section <odcinek ~ADJ:owy
liceal|-ist|-ka 1 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
ocknąć 91 (się) to come to, to wake up
statystyk 17 statistician <statystyka
przy-|ciskać 39 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 130 fierce, dogged
po-|lizać 533 to lick <lizać =lizać #a little
niewiniątko 51 (little) innocent <niewinny
kareta 21 carriage, coach
za-|siedl|-ać 10 to populate, to settle <zasiedlić =zasiedlić ~ASP:ipf #full|settle|(verb)
do-|sięgać 23 to reach <sięgać =dosięgnąć #as far as
Holender|-ka 1 Dutchwoman <Holender ~SFX:fem
roz-|mnożyć 403 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 124 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
rabarbar 29 rhubarb
komplet|-ować 60 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
za-|dedykować 56 to dedicate <dedykować =dedykować #done
stewardesa 5 air stewardess
odchylić 50 to tilt back; (się) to deviate =odchylać
włos|-ie 73 bristles, horsehair <włos #a hair|(collective)
grusza 26 pear tree
u-|lat|-n|-iać 63 (się) to evaporate, to escape (of gas); to vanish, to slip away <ulotnić =ulotnić ~ASP:ipf #|||keep …ing
transpłciowy 0 transgender <płeć
język|-o-|znaw|-stwo 14 linguistics <język ~CMP:compound #language||know
w-|tyk|-ać 16 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
w-|dzierać 124 (się) to force one’s way in <wedrzeć =wedrzeć ~ASP:ipf
uzgadniać 39 to agree on, settle =uzgodnić
nie-|dba|-ły 54 careless, sloppy <dbać #||…-ed
z-|szyć 104 to sew up, to stitch; to staple <szyć =zszywać #together
roz-|czu|-l|-ać 63 to move, to touch (somebody’s heart); (się) to go soft, to be moved <rozczulić =rozczulić ~ASP:ipf #|||keep …ing
klepka 1 stave, floorboard
prze-|grzewać 38 to overheat; (się) to overheat, to get too hot <przegrzać =przegrzać ~ASP:ipf
schludny 6 neat, tidy
zdrow|-ieć 410 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
prze-|budow|-ywać 126 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
kaszl|-eć 728 to cough <kaszel #|(verb)
po-|szczęśc|-ić 325 (się) to turn out luckily (poszczęściło mi się: I was lucky) <szczęście #done||(verb)
Łotysz 778 Latvian (a man) <Łotwa
Angiel|-ka 1 Englishwoman <Anglik ~SFX:fem
defibrylator 43 defibrillator
u-|rzekać 85 to enchant, to captivate <urzec =urzec ~ASP:ipf
pojemny 6 capacious, roomy
sprzeczać 23 (się) to bicker
wy-|pluwać 22 to spit out <wypluć =wypluć ~ASP:ipf
kategoryczny 0 categorical, firm
podkradać 22 to pilfer; (się) to sneak up =podkraść
u-|akt|-ywn|-iać 39 to activate; (się) to become active <uaktywnić =uaktywnić ~ASP:ipf #|||keep …ing
humanistyka 24 the humanities
ujm|-ujący 19 charming, winning <ujmować ~PART:acy
przygnębić 37 to depress =przygnębiać
ob-|wieśc|-ić 825 to announce, to proclaim <wieść² =obwieszczać #all around|news|(verb)
więdnąć 1067 to wither, wilt =zwiędnąć
wy-|szeptać 402 to whisper <szeptać =szeptać #out
ziewać 22 to yawn =ziewnąć
przecierać 22 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) =przetrzeć
s-|kalecz|-enie 3 cut, small wound <skaleczyć ~NOM:vn
ciskać 22 to hurl
u-|wieńcz|-yć 15 to crown, to top off <wieńczyć =wieńczyć ~ASP:pf
s-|konsumować 11 to consume <konsumować =konsumować ~ASP:pf
pochyl|-nia 36 ramp (for wheelchairs) <pochylić ~SFX:place
młyn|-arz 33 miller <młyn ~SFX:arz
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #too much|run
warczeć 146 to growl =warknąć
implementować 12 to implement (software) =zaimplementować
tuczyć 1030 to be fattening; to fatten =utuczyć
za-|przyjaźn|-iać 22 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf #||keep …ing
wy-|tycz|-ać 10 to mark out, to set (a route, a goal) <wytyczyć =wytyczyć ~ASP:ipf #out|pole|(verb)
rumianek 25 camomile
roz-|gorycz|-ony 30 embittered, bitter <gorycz #(faded)|bitterness|(adjective)
za-|sygnal|-izować 11 to signal <sygnalizować =sygnalizować ~ASP:pf
galop 4 gallop
schnąć 950 to get dry, to dry =wyschnąć
bagietka 1 baguette
roz-|gośc|-ić 325 (się) to make oneself at home <gościć #outwards
trącić 253 to nudge, to touch lightly =trącać
wy-|legitym|-ować 11 to check (somebody’s) papers; (się) to show one’s ID <legitymować =legitymować #done|ID card|(verb)
zatapiać 39 to sink (a ship); to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 1 trinket <błyskać ~NOM:ek
prze-|liter|-ować 78 to spell (out) <literować =literować #through
po-|pieprz|-yć 134 to mix up (crude) <pieprzyć #(faded)
po-|wiel|-ić 50 to duplicate, to copy <wiele =powielać #make|many|(verb)
chwiać 625 to shake, sway; (się) to wobble
lw|-ica 26 lioness <lew ~SFX:fem
rozluźniać 16 to loosen; (się) to relax =rozluźnić
spójnik 18 conjunction
przed-|się|wziąć 540 to undertake <wziąć #before|self|take
na-|darz|-ać 85 (się) to come up, to present itself (of a chance) <nadarzyć =nadarzyć ~ASP:ipf #||keep …ing
rentgen 72 X-ray
u-|sil|-ny 6 strenuous, insistent <siła ~ADJ:ny #(faded)|strength
s-|kraw|-ać 63 to shave off, to cut off (in thin layers) <krajać #off|cut|(verb)
przy-|darz|-ać 23 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf #||keep …ing
u-|rad|-ować 56 to gladden, delight; (się) to be delighted <radować =radować #done|glad|make
prze-|chwal|-ać 22 (się) to boast, show off <chwalić ~ASP:ipf #too much||keep …ing
o-|puchnąć 286 to swell up <puchnąć =puchnąć #all around
pruć 539 to unpick, to rip (at the seams); to tear along (informal); (się) to come apart at the seams =rozpruć
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 288 to shake (once), to give a shake <trząść =potrząsać
osobn|-ość 8 (na osobności) in private <osobny ~SFX:osc
obgadywać 270 to talk (about somebody) behind their back (informal) =obgadać
inaugurować 125 to inaugurate, to open =zainaugurować
s-|potęg|-ować 11 to intensify; (się) to grow, to intensify <potęgować =potęgować #done
Czesz|-ka 1 Czech (woman) <Czech ~SFX:fem
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 22 to overcome =przezwyciężyć
łakomy 45 greedy (for food)
z-|węz|-ić 131 to make narrower, to take in (clothes); (się) to get narrower <wąski =zwężać ~VRB:ić #make|narrow
ś-|cier|-ka 1 cloth, dishcloth <ścierać ~NOM:ek
nałog|-owy 0 addicted, habitual (as in chain smoker) <nałóg ~ADJ:owy
roz-|gryźć 548 to bite open; to figure out (informal) <gryźć #apart
rąbek 20 hem, edge
wy-|pędzać 39 to drive out, to expel <wypędzić =wypędzić ~ASP:ipf
o-|czern|-ić 37 to slander, to blacken (somebody’s name) <czarny =oczerniać ~VRB:ić #make
przypalać 39 to burn, singe; (się) to get burnt (of food) =przypalić
hucz|-ny 6 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 1 pianist (a woman) <pianista ~SFX:fem
s-|treszcz|-ać 22 to summarise; (się) to be brief, to keep it short <streścić =streścić ~ASP:ipf #||keep …ing
werbować 60 to recruit =zwerbować
po-|jedn|-ać 34 to reconcile; (się) to make peace <jednać =jednać #make
za-|wyż|-ać 22 to overstate, to set too high <zawyżyć =zawyżyć ~ASP:ipf #too much|high|(verb)
prze-|palić 50 to burn through; (się) to burn out, blow (a bulb) <palić =przepalać #through|burn
s-|plat|-ać 10 to interlace, to weave together <spleść =spleść ~ASP:ipf #together|weave|keep …ing
kreślić 370 to draw, to sketch =nakreślić
mignąć 76 to flash; to flash by =migać
u-|praszać 23 to ask, to request (on notices) <prosić #(faded)
droczyć 361 (się) to tease (somebody: z)
wypaczać 22 to warp, distort =wypaczyć
po-|sortować 11 to sort <sortować =sortować #done
abstynent 35 teetotaller
na-|słonecz|-niony 30 sunny, exposed to the sun <słońce #full|sun
kefir 29 kefir (a fermented milk drink)
po-|irytować 11 to irritate <irytować =irytować #done
wy-|korzen|-ić 108 to eradicate <korzeń #out|root|(verb)
roz-|bawi|-ony 30 amused <rozbawić ~PART:ny
chrupać 347 to crunch, to munch =schrupać
za-|ślep|-ić 42 to blind (to the truth) <ślepy =zaślepiać ~VRB:ić #make
u-|wziąć 1047 (się) to have it in (for: na), to be dead set (on: na) <wziąć #(faded)
po-|ganiać 38 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
od-|wlekać 39 to put off, to delay; (się) to be delayed <odwlec =odwlec ~ASP:ipf
ś-|cisz|-yć 15 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 11 to loosen; (się) to come loose
po-|zmywać 133 to do the washing-up <zmywać =zmywać ~ASP:pf
nie-|wy-|kształc|-ony 30 uneducated <wykształcony ~ADJ:neg
ochładzać 22 to cool; (się) to get colder =ochłodzić
jedn|-o-|myśl|-ny 0 unanimous <myśl ~CMP:compound #one||thought
lutnia 36 lute
za-|jąknąć 76 (się) to stammer, to stumble over a word <jąkać #(faded)
do-|praw|-ić 240 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
do-|patr|-ywać 660 (się) to see, to suspect (something in something: GEN w) <dopatrzyć =dopatrzyć ~ASP:ipf
wy-|nurz|-ać 16 to bring to the surface; (się) to surface, to emerge (from: z) <wynurzyć =wynurzyć ~ASP:ipf #out|dive|(verb)
trój|-a 564 a three at school, a C (informal) <trzy #three|(noun)
s-|prężać 63 to compress; (się) to make an effort <sprężyć =sprężyć ~ASP:ipf
przy-|tak|-iwać 219 to nod, to agree <przytaknąć =przytaknąć ~ASP:ipf #to|yes|keep …ing
żonglować 105 to juggle
o-|patr|-ywać 126 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 95 to dislocate (a joint)
wrzeciono 14 spindle
roz-|dwo|-ić 142 to split in two; (się) to split, to fork <dwoje =rozdwajać #apart|two|(verb)
skinąć 165 to nod, beckon
bełkot|-ać 596 to gabble, slur <bełkot #|(verb)
kum 62 godfather of one’s child; crony
jedyn|-acz|-ka 1 only child (a girl) <jedynak ~SFX:fem
na-|prac|-ować 78 (się) to work very hard, to have worked hard <pracować #one’s fill
Island|-czyk 17 Icelander <Islandia ~SFX:inhab
mejl 149 e-mail
za-|rast|-ać 63 to become overgrown <zarosnąć =zarosnąć ~ASP:ipf #over|grow|(verb)
s-|topnieć 182 to melt away <topnieć =topnieć #done
u-|nie-|waż|-n|-iać 22 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
za-|tracać 22 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <zatracić =zatracić ~ASP:ipf
wy-|leźć 570 to climb out, crawl out (informal) <leźć =wyłazić #out
od-|holować 11 to tow away <holować =odholowywać #away
prze-|męcz|-ać 23 to overtire, to strain; (się) to overdo it, to get overtired <przemęczyć =przemęczyć ~ASP:ipf #||keep …ing
ze-|skoczyć 71 to jump down, to jump off <skoczyć =zeskakiwać #down
za-|płonąć 204 to burst into flames; to light up <płonąć #starting
wy-|rzekać 22 to complain bitterly (about: na); (się) to renounce, to give up, to disown (GEN) <wyrzec =wyrzec ~ASP:ipf
nagminny 0 widespread, constant (of something bad)
nie-|łaska 24 disfavour, disgrace <łaska ~ADJ:neg
roz-|propagować 11 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
ob-|jaśn|-ić 37 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
bez-|kryt|-yczny 0 uncritical <krytyczny ~INTL:yczny #without|criticise
ślep|-iec 102 blind man (bookish; the neutral word is niewidomy) <ślepy #blind|one who
za-|kwater|-ować 11 to accommodate, put up <kwatera ~VRB:ować #to a place
po-|spiesz|-ny 0 fast (of a train); hurried <pospieszyć ~ADJ:ny
z-|szy|-wać 39 to sew up, to stitch; to staple <zszyć =zszyć ~ASP:ipf #together|sew|keep …ing
nie-|po-|słusz|-ny 0 disobedient <posłuszny ~ADJ:neg #not|(faded)|listen|(adjective)
fig|-owy 0 fig <figa ~ADJ:owy
kołatać 744 to knock (bookish); to rattle
Szwed|-ka 1 Swede (woman) <Szwed ~SFX:fem
ciemn|-o-|niebieski 7 dark blue <niebieski ~CMP:compound #dark||blue
o-|cal|-ać 22 to save, rescue <ocalić =ocalić ~ASP:ipf #||keep …ing
u-|siedzieć 1046 to sit still <siedzieć #managing it|sit
u-|gośc|-ić 99 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 1098 to derive; (się) to come (from: z) <wieść =wywodzić #out
kopulacja 2 copulation (formal)
szarlatan 49 charlatan, quack
pustoszyć 94 to lay waste <pusty =spustoszyć
pod-|słuchać 34 to overhear, eavesdrop on <słuchać =podsłuchiwać #secretly
za-|kwitać 63 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 832 to reply (literary) <rzec #back
nie-|wybacz|-alny 0 unforgivable <wybaczać ~ADJ:alny
synchronizować 12 to synchronise =zsynchronizować
star|-o-|mod|-ny 6 old-fashioned <moda ~CMP:compound #old||fashion
od-|wzorow|-ywać 84 to reproduce, to copy; to map <odwzorować =odwzorować ~ASP:ipf
roz-|mow|-ny 6 talkative <rozmowa ~ADJ:ny
fotogeniczny 0 photogenic
wy-|płukać 557 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg #not|notice|-able
podejrz|-liwy 45 suspicious, mistrustful <podejrzewać ~ADJ:liwy #suspect
upowszechnić 37 to spread, to make widely known; (się) to become common <powszechny =upowszechniać
pożywny 6 nutritious
konfrontować 60 to confront, to compare =skonfrontować
na-|męcz|-yć 71 (się) to go to a lot of trouble, to toil <męczyć #one’s fill
zadość|uczyn|-ić 225 to make amends; to satisfy, to meet (a request, a demand) (bookish) <uczynić #enough|do
rozwiewać 75 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) =rozwiać
wściec 1082 (się) to get furious =wściekać
siemię 261 seed (flax, hemp)
prze-|kląć 408 to curse <kląć =przeklinać #(faded)
roz-|głasz|-ać 39 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf #||keep …ing
staran|-n|-ość 8 care, diligence <staranny ~SFX:osc
za-|pędz|-ić 252 to drive (somewhere), chase; (się) to go too far, to get carried away <pędzić =zapędzać #to a place|drive|(verb)
przy-|czaić 919 (się) to lie in wait <czaić #close
wymazywać 126 to erase, rub out =wymazać
roz-|wesel|-ić 358 to cheer up; (się) to cheer up <wesoły =rozweselać ~VRB:ić #make
kursor 43 cursor
wy-|pracow|-ywać 126 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|doł|-ować 56 to get (somebody) down (informal) <dołować =dołować #done
z-|niż|-yć 109 to lower; (się) to come lower; to stoop (to: do) <niski =zniżać ~VRB:ić #down|low
koł|-acz 57 round cake for feast days <koło ~SFX:tool
makulatura 28 waste paper
rekonstruować 60 to reconstruct =zrekonstruować
bieg|-acz|-ka 1 runner (woman) <biegacz ~SFX:fem
kłak 18 tuft (of hair, of fur)
kapować 132 to get it, understand; to inform (on) (slang)
dosadny 6 blunt, forceful (of words)
wnuczę 138 grandchild <wnuk
oszałamiać 85 to stun, to daze <oszołomić =oszołomić
bankrut|-ować 158 to go bankrupt <bankrut =zbankrutować ~VRB:ować
wy-|tresować 56 to train (an animal) <tresować =tresować #done
pod-|jadać 38 to nibble, snack <jeść #secretly
przy-|mus|-ić 114 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
u-|sad|-owić 174 (się) to settle down (in a seat) #(faded)|seat
do-|ciskać 39 to press down, to tighten <docisnąć =docisnąć ~ASP:ipf
golf|-ista 41 golfer <golf ~INTL:ista
potrącać 239 to jostle; to deduct =potrącić
przepełniać 23 to overfill =przepełnić
z-|mroz|-ić 1144 to chill, freeze (something) <mrozić =mrozić #done
za-|wozić 1118 to take, drive (to a place) <wozić =zawieźć #to a place
od-|malować 11 to repaint; (się) to show (on somebody’s face: na) <malować #again
mak|-owiec 118 poppy-seed cake <mak #|thing
za-|świadcz|-yć 109 to testify, certify <świadczyć =zaświadczać #done
do-|patrzyć 455 to see to, to make sure (GEN); (się) to notice, to detect (GEN) <patrzyć =dopatrywać #to the end
z-|grzesz|-yć 71 to sin <grzeszyć =grzeszyć #done
o-|ciepl|-ić 173 to warm; to insulate; (się) to get warmer <ciepły =ocieplać ~VRB:ić #make
prze-|wod|-nicz|-ka 1 guide (a woman) <przewodnik ~SFX:fem
litować 105 (się) to take pity (on: nad) <litość =zlitować
roz-|kochać 34 to make (somebody) fall in love; (się) to fall in love (with: w) <kochać #starting
marn|-ość 8 vanity, worthlessness <marny ~SFX:osc
s-|prać 558 to wash out (a stain); to thrash (informal); (się) to come out, to fade (in the wash) <prać #off
w-|szczepiać 39 to implant; to instil <wszczepić =wszczepić ~ASP:ipf #into|graft
na-|krzyczeć 271 to shout (at: na) <krzyczeć #onto
prze-|móc 456 to overcome; (się) to bring oneself (to do something) <móc =przemagać #over
dys-|kredyt|-ować 105 to discredit =zdyskredytować #not|credit
z-|nie-|cierp|-liw|-ić 42 to try (somebody’s) patience; (się) to grow impatient <niecierpliwić =niecierpliwić #done
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
myśl|-nik 18 dash <myśl ~SFX:nik #thought
chłonąć 621 to absorb, to soak up =wchłonąć
u-|tkać 34 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 15 to wrinkle, crease <marszczyć =marszczyć #done
przy-|szyć 104 to sew on <szyć =przyszywać #onto
upuszczać 22 to drop, let fall =upuścić
pasierbica 26 stepdaughter
podziewać 23 (się) to get to, to be (where?) <podziać =podziać
utykać 22 to limp
moc|-arz 33 strongman <moc ~SFX:arz
rdz|-ewieć 410 to rust <rdza =zardzewieć #rust
od-|gryźć 521 to bite off; (się) to hit back, to answer back <gryźć =odgryzać #off
w-|czuwać 38 (się) to put oneself (in somebody’s place, a role: w) <wczuć =wczuć ~ASP:ipf
zaręczać 23 to vouch; (się) to get engaged =zaręczyć
po-|ślub|-iać 75 to marry, to wed <poślubić =poślubić ~ASP:ipf #||keep …ing
bruksel|-ka 1 Brussels sprouts <Bruksela ~SFX:owka #Brussels|thing
szkic|-ownik 18 sketchbook <szkic ~SFX:nik
u-|rozmaic|-ać 1044 to vary, to liven up <urozmaicić =urozmaicić ~ASP:ipf #||keep …ing
pobieżny 6 cursory, superficial
przemykać 124 to flash by, to slip past; (się) to steal through, to slip through <przemknąć =przemknąć
prze-|kierow|-ywać 126 to redirect <przekierować =przekierować ~ASP:ipf
za-|rekomendować 11 to recommend <rekomendować =rekomendować ~ASP:pf
przeciw-|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~NPFX:degree #|rain|(adjective)
błyskać 85 to flash =błysnąć
ścielić 1008 to make (a bed) =pościelić
roz-|mieszczać 39 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
prze-|świetl|-ić 173 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
o-|pak|-ować 11 to wrap up <pakować #all around
do-|liczać 239 to add (to the bill: do); (się) to make it add up <doliczyć =doliczyć ~ASP:ipf
z-|magazyn|-ować 11 to store <magazynować =magazynować #done
kobyła 119 mare
chiń|-szcz|-yzna 117 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 6 eloquent
za-|drżeć 572 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|mrużyć 15 to screw up (one’s eyes) <mrużyć =mrużyć #done
za-|kręt|-ka 1 screw cap <zakręcić ~NOM:ek
z-|równ|-ywać 184 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 38 to be fussy (informal) <brzydzić
za-|korzen|-ić 108 (się) to take root <korzeń =zakorzeniać #make||(verb)
prze-|mocz|-yć 15 to soak through <moczyć #through
zaokrąglać 22 to round (up, down); to round off <zaokrąglić =zaokrąglić
zbawiać 38 to save, to redeem <zbawić =zbawić
u-|rzeczyw|-istn|-iać 16 to make real, to put into effect <urzeczywistnić =urzeczywistnić ~ASP:ipf #|||keep …ing
wiater|-ek 25 light breeze <wiatr ~DIM:m
prze-|ganiać 22 to chase away; to outrun <przegonić =przegonić ~ASP:ipf
u-|życzać 16 to lend, to let use (somebody something: DAT GEN) <użyczyć =użyczyć ~ASP:ipf
przełykać 22 to swallow =przełknąć
do-|noś|-ny 6 loud, resounding <donosić ~ADJ:ny #as far as|carry
trudz|-ić 1027 to trouble (bookish); (się) to take the trouble (bookish) <trud #|(verb)
z-|grup|-ować 11 to group, bring together <grupa ~VRB:ować #together
s-|kulić 188 to hunch; (się) to huddle, to curl up <kulić =kulić #together
po-|szperać 64 to rummage, to dig around <szperać =szperać #a while
za-|grzać 227 to warm up; (się) to get warm <grzać =zagrzewać #done
o-|ciągać 38 (się) to dawdle, to drag one’s feet (over: z) <ciągnąć #(faded)
ob-|gryzać 38 to gnaw, bite (one’s nails) <obgryźć =obgryźć ~ASP:ipf #all around|bite
przy-|chylać 75 to tilt towards; (się) to agree, to be inclined to agree (to: do) <przychylić =przychylić ~ASP:ipf
roz-|pamięt|-ywać 184 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
hydrant 9 fire hydrant
gaz|-ować 90 to carbonate (a drink); to gas <gaz ~VRB:ować
mleć 796 to grind, to mince (in everyday speech often mielić) =zemleć
za-|dręczać 38 to torment, plague <dręczyć #to death
ob-|gadać 96 to talk over; to talk (about somebody) behind their back (both informal) <gadać =obgadywać #all around
wy-|egzekwować 89 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 11 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 121 to fly in <latać =wlecieć ~ASP:ipf #in
skocz|-ny 6 lively (music) <skok ~ADJ:ny
za-|walać 38 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
jedn|-ać 23 to reconcile; to win over <jeden =pojednać #|(verb)
na-|patrz|-eć 271 (się) to look one’s fill (at: na) <patrzeć #one’s fill
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 69 to drill (a hole) <wiercić =wiercić #out
o-|budować 11 to enclose, to build a casing around <budować #around
tokij|-ski 7 Tokyo, of Tokyo <Tokio ~ADJ:ski
po-|brudz|-ić 252 to make dirty, soil; (się) to get dirty <brudzić =brudzić #done
za-|absorbować 11 to absorb <absorbować =absorbować #done
na-|pomp|-ować 11 to pump up, to inflate <pompować =pompować #full
przy-|piln|-ować 89 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
po-|segregować 56 to sort (rubbish, papers) <segregować =segregować ~ASP:pf
Korean|-ka 1 Korean (woman) <Koreańczyk ~SFX:fem
snob 434 snob
pływ|-acz|-ka 1 swimmer (a woman) <pływak ~SFX:fem
semafor 43 railway signal
wkradać 23 (się) to creep in =wkraść
po-|śpiesz|-ny 6 fast (of a train); hurried <pośpiech ~ADJ:ny
s-|policzk|-ować 11 to slap in the face <policzkować =policzkować #done|cheek
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
z-|gryźć 548 to bite through, to crack (a nut) <gryźć #done
mknąć 506 to speed along
s-|po-|żyć 104 to consume, to eat (formal) <żyć =spożywać #done|(faded)
wy-|ławiać 97 to fish out <wyłowić =wyłowić ~ASP:ipf
suseł 991 ground squirrel (spać jak suseł: to sleep like a log)
giąć 687 to bend =zgiąć
Kanadyj|-ka 1 Canadian (woman) <Kanadyjczyk ~SFX:fem
wpędzać 22 to drive somebody (into debt, despair: w) =wpędzić
nie-|cierp|-liw|-ić 350 to try (somebody’s) patience; (się) to grow impatient <niecierpliwy =zniecierpliwić ~VRB:ić
u-|ogól|-n|-iać 16 to generalise <uogólnić =uogólnić ~ASP:ipf #|||keep …ing
prze-|ludn|-iony 30 overpopulated <lud #too much|people
za-|trzas|-nąć 172 to slam shut; (się) to slam shut; to lock oneself in, out <trzasnąć =zatrzaskiwać #shut
komis 4 second-hand shop
wz-|broni|-ony 30 forbidden (on signs) <wzbronić ~PART:ny
chłod|-nik 18 cold beetroot soup <chłodny ~SFX:nik
za-|nurk|-ować 78 to dive <nurkować =nurkować #starting
Węgier|-ka 1 Hungarian (woman) <Węgier ~SFX:fem
wy-|dych|-ać 239 to breathe out, to exhale #out|breathe|(verb)
wskrzeszać 22 to bring back to life =wskrzesić
prze-|milczać 39 to pass over in silence, to keep quiet about <przemilczeć =przemilczeć ~ASP:ipf
roz-|lec 310 (się) to ring out, to be heard (of a sound) =rozlegać #outwards|lie
z-|nie-|kształc|-ać 10 to distort, to deform <zniekształcić =zniekształcić ~ASP:ipf #make|not|shape|(verb)
s-|plunąć 165 to spit <plunąć #(faded)
skunks 70 skunk
od-|ruch|-owy 0 reflex, instinctive <odruch ~ADJ:owy
prząść 907 to spin (thread)
roztropny 6 prudent, sensible
Norweż|-ka 1 Norwegian (woman) <Norweg ~SFX:fem
koledż 68 college
roze-|zna|-ć 34 (się) to get one’s bearings (in: w) <znać #apart
wy-|sikać 64 (się) to have a pee (informal) <sikać #done
wy-|kluw|-ać 85 (się) to hatch <wykluć =wykluć ~ASP:ipf #out|peck|(verb)
za-|rumien|-ić 291 (się) to blush; to brown (of food) <rumienić =rumienić #done
przygnębiać 85 to depress =przygnębić
s-|tęsknić 980 (się) to miss (somebody) badly (za: INS) <tęsknić #done
z-|bocz|-yć 15 to turn off, to stray (from: z) <bok =zbaczać #off|side|(verb)
rozpakowywać 270 to unpack, unwrap; (się) to unpack (one’s things) =rozpakować
powieści|-o-|pisarz 33 novelist <powieść ~CMP:compound #novel||writer
rozpostrzeć 550 to spread out (bookish) =rozpościerać
przy-|musz|-ać 97 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf #||keep …ing
komercja 2 commercialism
po-|instruować 56 to instruct <instruować =instruować ~ASP:pf
na-|trzeć 285 to rub (with: INS); to attack (na) <trzeć =nacierać #onto
szperać 22 to rummage, to dig around =poszperać
spłukiwać 972 to rinse off, flush =spłukać
w-|słuch|-iwać 328 (się) to listen intently (to: w) <wsłuchać =wsłuchać ~ASP:ipf
portmonetka 1 purse (for coins)
u-|malować 56 to make up (a face); (się) to put on make-up <malować #done
wy-|pytać 64 to question (about: o) <pytać =wypytywać #out
po-|macać 64 to feel, to touch (with the hands) <macać #done
sześć|-dziesiąt|-ka 1 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 11 to preserve <konserwować =konserwować ~ASP:pf
do-|cisnąć 172 to press down, to tighten <cisnąć =dociskać #to the end
cich|-nąć 628 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
dewastować 237 to vandalise, to wreck =zdewastować
jagnię 138 lamb (the animal)
z-|bacz|-ać 22 to turn off, to stray (from: z) <zboczyć =zboczyć ~ASP:ipf #off|side|(verb)
od-|dzwan|-iać 23 to call back <dzwonić =oddzwonić #back|ring
kieszon|-k|-owiec 102 pickpocket <kieszonka ~SFX:agent
u-|podobać 96 (upodobać sobie) to take a liking to <podobać #(faded)
u-|miejsc|-awiać 39 to place, to locate <umiejscowić =umiejscowić ~ASP:ipf #(faded)|place|keep …ing
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
duszny 6 stuffy, close
u-|knuć 104 to hatch (a plot) <knuć =knuć #done
po-|spacer|-ować 78 to go for a stroll <spacerować #a while
u-|nie-|win|-n|-iać 85 to acquit, to clear <uniewinnić =uniewinnić ~ASP:ipf #make|not|guilt||keep …ing
na-|słuchać 64 (się) to have heard a lot (of: GEN), to have one’s fill of listening <słuchać #one’s fill
na-|o-|gląd|-ać 64 (się) to have watched, to have seen a lot (of: GEN) <oglądać #one’s fill
gnieść 694 to crumple; to knead =pognieść
żer 29 feeding, food (of wild animals)
roz-|tapi|-ać 38 to melt; (się) to melt away <roztopić =roztopić ~ASP:ipf #apart|melt|(verb)
kursywa 5 italics
na-|wilż|-yć 512 to moisturise, to humidify =nawilżać #full|moist|(verb)
nie-|roze-|rw|-alny 0 inseparable ~INTL:alny #not|apart|tear
obój 111 oboe
degradować 237 to demote; to degrade =zdegradować
nastroić 142 to tune; to put in a mood =nastrajać
pan|-iczny 0 panic, panicky <panika ~INTL:yczny
po-|plam|-ić 240 to stain <plamić =plamić #all over
od-|chudz|-ić 53 to slim down; (się) to slim, to lose weight <chudy =odchudzać ~VRB:ić #make
forem|-ka 1 (biscuit) cutter, little mould <forma ~DIM:fn
za-|prze-|stawać 580 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
nie-|do-|żyw|-iony 30 undernourished <żywić #not|to the end|feed
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
od-|wlec 834 to put off, to delay; (się) to be delayed <wlec =odwlekać #off
prze-|obraż|-ać 22 to transform; (się) to change (into: w) <przeobrazić =przeobrazić ~ASP:ipf #||keep …ing
powidła 897 plum butter, thick plum jam
kąsać 38 to bite =ukąsić
na-|pędzić 189 to drive; to give (someone a fright) <pędzić =napędzać #|drive
licz|-eb|-nik 18 numeral <liczba ~SFX:nik
za-|taj|-ać 22 to conceal, to withhold <zataić =zataić ~ASP:ipf #(faded)|secret|(verb)
roz-|zł|-ośc|-ić 412 to make angry; (się) to get angry <złościć =złościć #starting
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|ostrożny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 104 to pierce <kłuć #through
mżawka 1 drizzle
od-|wozić 835 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
dociec 301 to find out, to get to the bottom of (bookish) =dociekać
cukrz|-yk 17 diabetic <cukier #sugar|one who
u-|żądlić 173 to sting <żądlić =żądlić #done
bacz|-ny 6 watchful, attentive <baczyć ~ADJ:ny
prze-|świetl|-ać 97 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf #||keep …ing
za-|błądz|-ić 189 to lose one’s way <błądzić =błądzić #(faded)
tornister 214 satchel
wy-|leg|-iwać 328 (się) to lie about, to lounge (in bed) <leżeć #to the end|lie|keep …ing
dyszeć 146 to pant
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 128 to go rusty <rdzewieć =rdzewieć #over
po-|fatyg|-ować 78 (się) to take the trouble (to come, to go) <fatygować =fatygować #done
opleść 287 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
wy-|słow|-ić 576 (się) to express oneself, to find the words <słowo #out||(verb)
dźgać 22 to stab, jab =dźgnąć
cykoria 2 chicory
za-|negować 11 to deny, to negate <negować =negować #done
wy-|najd|-ować 281 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
len|-ić 493 (się) to laze about <leń #|(verb)
za-|chmurz|-ony 30 overcast, cloudy <zachmurzyć ~PART:ny
przy-|słuch|-iwać 328 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
fatyga 59 trouble, bother (that somebody goes to)
o-|bywać 23 (się) to do, to manage (without: bez) <obyć =obyć ~ASP:ipf
Laponia 44 Lapland
obrzezać 34 to circumcise
wyjrzeć 572 to look out
akt|-ówka 1 briefcase <akta ~SFX:owka #files|thing
u-|śmiać 227 (się) to have a good laugh <śmiać #done
z-|więd|-ły 54 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
wy-|doić 510 to milk <doić =doić #done
tresować 90 to train (an animal) =wytresować
za-|areszt|-ować 56 to arrest <aresztować =aresztować #done
przy-|równ|-ywać 126 to compare, to liken (to: do) <przyrównać =przyrównać ~ASP:ipf
u-|kąsić 114 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
wyładowywać 126 to unload =wyładować
w-|tapi|-ać 22 to melt into; (się) to blend in <wtopić =wtopić ~ASP:ipf #in|melt|(verb)
ob-|żerać 23 (się) to pig out (on: INS) (crude) <obeżreć =obeżreć ~ASP:ipf
wy-|grzewać 22 (się) to bask, to warm oneself <grzać #to the end
u-|prać 558 to wash (clothes) <prać =prać #done
turlać 38 to roll; (się) to roll about
u-|zbrajać 39 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
umarzać 567 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 56 to prepare, to get ready; (się) to get (oneself) ready <szykować =szykować ~ASP:pf
jęknąć 91 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
roz-|leg|-ać 23 (się) to ring out, to be heard (of a sound) <rozlec =rozlec ~ASP:ipf #outwards|lie|(verb)
u-|skarż|-ać 75 (się) to complain (about: na) <skarżyć ~ASP:ipf #(faded)||keep …ing
u-|lot|-n|-ić 228 (się) to evaporate, to escape (of gas); to vanish, to slip away <lotny =ulatniać ~VRB:ić #away
za-|trąb|-ić 181 to blow (a trumpet); to hoot <trąbić =trąbić #starting
wy-|ganiać 22 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 56 to amend (a law) <nowelizować =nowelizować ~ASP:pf
w-|pląt|-ywać 236 to entangle; (się) to get mixed up (in: w) <wplątać =wplątać ~ASP:ipf
lunąć 204 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
krztusić 752 (się) to choke, to splutter (on: INS) =zakrztusić
schylić 175 to bow (one’s head); (się) to bend down =schylać
garnąć 684 (się) to cling (to), to be drawn (to)
z-|mocz|-yć 15 to wet, soak <moczyć =moczyć #done
Grecz|-ynka 1 Greek (woman) <Grek ~SFX:fem
grodzić 700 to fence =ogrodzić
za-|świadcz|-ać 85 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf #||keep …ing
za-|marz|-ły 54 frozen <zamarznąć ~PART:ly #over|freeze|that has …
w-|drapać 226 (się) to clamber up (onto: na) <drapać =wdrapywać #up
Belgij|-ka 1 Belgian (woman) <Belgia ~SFX:fem
nie-|sta|-ły 54 changeable, inconstant <stały ~ADJ:neg
przestrzec 535 to warn (against: przed) =przestrzegać
feminista 41 feminist (a man)
wy-|gad|-any 0 glib, never lost for words (informal) <gadać ~PART:ny #out
u-|aktualn|-iać 97 to update <uaktualnić =uaktualnić ~ASP:ipf #make|current|keep …ing
schylać 38 to bow (one’s head); (się) to bend down =schylić
we-|tk|-nąć 95 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
wiwatować 125 to cheer
zrzekać 75 (się) to renounce, give up =zrzec
za-|tweet|-ować 78 to tweet <tweetować =tweetować ~ASP:pf
Brazylij|-ka 1 Brazilian (woman) <Brazylijczyk ~SFX:fem
dent|-yst|-ka 1 dentist (a woman) <dentysta ~SFX:fem
kłót|-liwy 45 quarrelsome <kłócić ~ADJ:liwy
po-|gnieść 287 to crumple <gnieść =gnieść #done
sond|-ować 105 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 190 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
instynkt|-owny 0 instinctive <instynkt ~ADJ:ny
za-|kłopot|-any 0 embarrassed, puzzled <zakłopotać ~PART:ny #make|trouble
nie-|ostrożn|-ość 8 carelessness <ostrożność ~ADJ:neg
za-|klin|-ować 11 to jam, to wedge; (się) to jam, to get stuck <klin ~VRB:ować #done
kopul|-ować 158 to copulate (formal) <kopulacja ~VRB:ować #copulate
diabetyk 17 diabetic
za-|pład|-n|-iać 97 to fertilise, to impregnate <zapłodnić =zapłodnić ~ASP:ipf #|||keep …ing
do-|wierz|-ać 75 to trust, to believe (DAT; mostly: nie dowierzać) <wierzyć ~ASP:ipf #(faded)||keep …ing
skorek 110 earwig
z-|dmuch|-nąć 319 to blow out (a candle) <dmuchnąć #off
pn|-iak 18 tree stump <pień #|thing
pod-|kusić 398 to tempt <kusić #(faded)
po-|kruszyć 134 to crumble, to crush; (się) to crumble <kruszyć =kruszyć ~ASP:pf
leźć 769 to trudge, crawl (informal)
prze-|dłuż|-acz 57 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
za-|hartować 11 to toughen, to harden; (się) to toughen oneself <hartować =hartować #done
z-|głodn|-ieć 128 to get hungry <głodnieć =głodnieć ~VRB:eć #done|hungry|become
po-|targać 133 to ruffle (hair); to tear to pieces <targać #all over
falafel 681 falafel
trut|-ka 1 poison (for rats) <truć ~NOM:ek
od-|wdzięcz|-ać 75 (się) to repay, to return a kindness (to: DAT) <odwdzięczyć =odwdzięczyć ~ASP:ipf #back|thanks|keep …ing
obrzydzić 53 to put (someone) off =obrzydzać
na-|ostrz|-yć 134 to sharpen <ostrzyć =ostrzyć #done
za-|ślep|-iać 23 to blind (to the truth) <zaślepić =zaślepić ~ASP:ipf #||keep …ing
strach|-liwy 45 timid, easily scared <strach ~ADJ:liwy
tatuować 90 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 11 to operate (on) <operować =operować ~ASP:pf
za-|triumf|-ować 78 to triumph <triumfować =triumfować #done
Estoń|-czyk 17 Estonian (a man) <Estonia ~SFX:inhab
awantur|-ować 144 (się) to make a scene, to brawl <awantura ~VRB:ować
odgadywać 184 to guess (rightly) =odgadnąć
u-|lepić 240 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 199 quick
Europej|-ka 1 European (woman) <Europejczyk ~SFX:fem
po-|puścić 325 to loosen; to let up <puścić =popuszczać #a little|let go
miauczeć 791 to miaow =zamiauczeć
stękać 38 to groan, to moan =stęknąć
plam|-ić 368 to stain <plama =poplamić #|(verb)
po-|sklejać 133 to stick back together (piece by piece) <sklejać #one by one
schładzać 97 to chill, cool =schłodzić
prze-|jadać 38 to spend on food; (się) to overeat <przejeść =przejeść ~ASP:ipf
bez-|czyn|-ny 0 idle, inactive <czynny ~ADJ:neg #without
po-|dept|-ać 396 to trample <deptać =deptać #all over|tread|(verb)
portier|-nia 36 porter’s lodge <portier ~SFX:place
w-|ślizgnąć 91 (się) to slip in, to sneak in <ślizgać =wślizgiwać #in
wy-|taczać 39 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <wytoczyć =wytoczyć ~ASP:ipf
agrest 79 gooseberry
wy-|lansować 11 to launch, to make popular <lansować =lansować #out
przy-|szy|-wać 97 to sew on <przyszyć =przyszyć ~ASP:ipf #onto|sew|keep …ing
s-|kład|-owy 0 component, constituent <skład ~ADJ:owy
karcić 723 to scold, reprimand =skarcić
pod-|nóż|-ek 20 footstool <noga ~NPFX:place #under|foot|(noun)
sekund|-ka 1 a second, a moment <sekunda ~DIM:fn
krakać 749 to caw
widny 6 bright, well lit
za-|kradać 75 (się) to sneak in, to steal up <zakraść =zakraść ~ASP:ipf
uszczypnąć 76 to pinch <szczypać =szczypać
bez-|ustan|-ny 0 incessant ~ADJ:ny #without|stop
roz-|pruć 104 to unpick, to rip open; (się) to come apart at the seams <pruć =rozpruwać #apart
instruować 90 to instruct =poinstruować
Tallinn 232 Tallinn
akwizytor 27 door-to-door salesman
przy-|właszcz|-ać 22 (przywłaszczać sobie) to help oneself to, to take unlawfully <przywłaszczyć =przywłaszczyć ~ASP:ipf #to|own|(verb)
ode-|spać 520 to catch up on sleep after, to sleep off <spać =odsypiać #back
wz-|gardzić 252 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 39 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
wy-|dąć 1084 to puff out, to fill (a sail) <dąć #out|blow
żur 29 sour rye soup
perfekcjonista 41 perfectionist
s-|tward|-nieć 182 to harden <twardy ~VRB:eć #make|hard
roz-|wesel|-ać 85 to cheer up; (się) to cheer up <rozweselić =rozweselić ~ASP:ipf #||keep …ing
prosię 138 piglet
u-|lecieć 183 to fly off; to slip (one’s mind) <lecieć =ulatywać #away
nad-|u-|ży|-ć 154 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 128 (się) to age, grow older <starzeć =starzeć #done
pisnąć 289 to give a squeak <piszczeć =piszczeć
żółk|-nąć 501 to turn yellow <żółty ~VRB:eć #yellow|become
wy-|prasować 56 to iron <prasować =prasować ~ASP:pf
biwak|-ować 132 to camp <biwak ~VRB:ować
ob-|wieszcz|-ać 16 to announce, to proclaim <obwieścić =obwieścić ~ASP:ipf #all around|news|(verb)
po-|tro|-ić 142 to treble, to triple; (się) to treble, to triple <troje #make|three|(verb)
za-|podziać 227 to mislay; (się) to go missing <podziać #(faded)
ob-|lodz|-ić 53 to cover with ice; (się) to ice over <lód #all over|ice|(verb)
rzodkiew 344 radish, daikon
roz-|gniew|-ać 133 to anger; (się) to get angry <gniewać =gniewać #starting
z-|bojkot|-ować 56 to boycott <bojkotować =bojkotować #done
piknik|-owy 0 picnic <piknik ~ADJ:owy
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
o-|strzyc 849 to cut (somebody’s hair), to shear; (się) to have one’s hair cut <strzyc =strzyc #done
transformować 170 to transform
ustatkować 11 (się) to settle down
dokuczyć 109 to tease, to annoy; to give trouble =dokuczać
pytaj|-nik 18 question mark <pytać ~SFX:nik #ask
remis|-ować 281 to draw (a match) <remis =zremisować ~VRB:ować
Dun|-ka 1 Dane (woman) <Duńczyk ~SFX:fem
chlapać 345 to splash; (się) to splash about
za-|wyć 154 to howl <wyć =wyć #starting
prze-|ciąż|-ać 22 to overload <przeciążyć =przeciążyć ~ASP:ipf #too much|weight|(verb)
warknąć 91 to growl, snarl =warczeć
s-|parz|-yć 134 to scald, to blanch; (się) to burn oneself; to burn one’s fingers (on: na) <parzyć #done
Irland|-ka 1 Irishwoman <Irlandia ~SFX:fem
współ-|ży|-ć 473 to live together, to coexist; to have sex (formal) <żyć #together|live
od-|żyw|-ić 42 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 131 to defrost, to thaw <mrozić =rozmrażać #un-
nad-|ciąg|-nąć 91 to approach, to draw near <ciągnąć =nadciągać #approaching
emocjon|-ować 158 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
nad-|gonić 225 to catch up on <gonić =nadganiać #(faded)
konfiskować 294 to confiscate, to seize =skonfiskować
pod-|lizać 515 (się) to suck up (to: DAT) <lizać =podlizywać #up
dziob|-ać 345 to peck <dziób #|(verb)
za-|mieść 287 to sweep up <mieść =zamiatać #all over
ceber 214 tub, wooden pail (old word)
do-|ładow|-ywać 659 to top up (a phone) <doładować =doładować ~ASP:ipf
za-|les|-iać 38 to afforest <zalesić =zalesić ~ASP:ipf #full|forest|keep …ing
rozszczepiać 38 to split =rozszczepić
szalet 9 public toilet
za-|grzewać 124 to warm up; to spur on (to: do); (się) to get warm <zagrzać =zagrzać ~ASP:ipf
od-|ciskać 22 to leave (a print, a mark); to press out <odcisnąć =odcisnąć ~ASP:ipf
Egipcjan|-ka 1 Egyptian (woman) <Egipcjanin ~SFX:fem
wy-|haftować 56 to embroider <haftować =haftować #done
do-|pracow|-ywać 126 to refine, to perfect <dopracować =dopracować ~ASP:ipf
z-|relacjon|-ować 11 to report, to give an account of <relacjonować =relacjonować #done|report|(verb)
gwar 29 hubbub, hum of voices
prze-|pchać 64 to unblock (a pipe); (się) to push one’s way through <pchać =przepychać #through
na-|tykać 75 (się) to come across, to run into (na) <natknąć =natknąć ~ASP:ipf
ślep|-nąć 1009 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 38 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 91 to kneel down =klękać
przy-|patrzyć 71 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 238 to advise against <radzić =odradzać #against
na-|boż|-ny 6 pious <bóg ~ADJ:ny #on|God
za-|aklimat|-yzować 78 (się) to settle in, to get used to a new place <aklimatyzować =aklimatyzować #done|climate
imperialista 41 imperialist
z-|restartować 89 to restart <restartować =restartować #done
wy-|siedl|-ać 97 to evict, to displace <wysiedlić =wysiedlić ~ASP:ipf #out|settle|(verb)
łaskotki 129 being ticklish; tickling
prze-|szczepiać 97 to transplant, to graft <przeszczepić =przeszczepić ~ASP:ipf #across|graft
bejsbol 424 baseball
od-|skoczyć 71 to jump aside, to jump back; to bounce off <skoczyć =odskakiwać #away
wrzasnąć 289 to yell out =wrzeszczeć
mur|-ować 90 to build in brick or stone <mur ~VRB:ować
wy-|szal|-eć 128 (się) to let off steam, to have one’s fling <szaleć #to the end
alkohol|-icz|-ka 1 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 360 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 20 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:number #two|thousand|(adjective)
paw|-i 58 peacock’s <paw
do-|ręcz|-ać 63 to deliver, hand over <doręczyć =doręczyć ~ASP:ipf #||keep …ing
pod-|kraść 397 to pilfer; (się) to sneak up <kraść =podkradać #secretly
fatyg|-ować 144 to trouble, to bother; (się) to go to the trouble, to bother <fatyga =pofatygować ~VRB:ować
firan|-a 5 net curtain (large) <firanka
s-|chrupać 453 to crunch up, to munch <chrupać =chrupać #done
wz-|braniać 23 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|peszyć 134 to disconcert, to put off; (się) to get flustered <peszyć =peszyć #done
od-|ciąż|-ać 16 to relieve, to take a load off <odciążyć =odciążyć ~ASP:ipf #off|weight|(verb)
od-|s-|prze-|dawać 524 to resell, to sell on <odsprzedać =odsprzedać ~ASP:ipf
ob-|lodz|-enie 3 icing, ice (on a road, on wings) <oblodzić ~NOM:vn #all over
s-|kombinować 78 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
z-|ekran|-izować 56 to film (a book) <ekranizować =ekranizować #done
moskitiera 28 mosquito net
u-|jedn|-o-|lic|-ać 22 to standardise, to unify <ujednolicić =ujednolicić ~ASP:ipf #||||keep …ing
urażać 23 to offend, to hurt <urazić =urazić
nie-|przy-|pad|-k|-owy 0 not accidental, deliberate <przypadkowy ~ADJ:neg
roztargniony 30 absent-minded
przy-|syp|-ać 187 to cover, to bury (with something loose) <sypać =przysypywać #onto
przelewki 129 (to nie przelewki) this is no joke
średn|-ik 18 semicolon <średni #middle|thing
bez-|dyskusyj|-ny 0 indisputable <dyskusja ~ADJ:ny #without|discussion
roz-|gadać 133 to blab, to tell everybody; (się) to get talking, to talk on and on <gadać #outwards
prężyć 247 to tense, to flex (one’s muscles); (się) to arch, to stand stiffly
z-|więdnąć 1148 to wither, wilt <więdnąć =więdnąć #done
ochot|-nicz|-ka 1 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 11 to filter <filtrować =filtrować #through
umartwiać 38 (się) to mortify the flesh, deny oneself; to fret <martwić
wy-|smaż|-ony 30 well-done (of meat) <wysmażyć ~PART:ny #to the end|fry
kulić 759 to hunch; (się) to huddle, to curl up =skulić
za-|dławić 176 (się) to choke (on: INS) <dławić =dławić #starting
przy-|patr|-ywać 236 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 888 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
u-|nic|-estwiać 39 to annihilate <unicestwić =unicestwić ~ASP:ipf #make|nothing|keep …ing
garb|-ić 368 (się) to slouch, to hunch <garb =zgarbić #|(verb)
z-|rekrutować 11 to recruit <rekrutować =rekrutować ~ASP:pf
huśtać 38 to swing, rock (somebody); (się) to swing
prze-|pędzać 22 to chase away, to drive off <przepędzić =przepędzić ~ASP:ipf
śmietn|-isko 65 rubbish tip <śmieć #rubbish|ground
lud|-ny 6 populous, crowded <lud ~ADJ:ny
remanent 9 stocktaking
Szwajcar|-ka 1 Swiss (woman) <Szwajcar ~SFX:fem
za-|telefon|-ować 78 to telephone, to call <telefonować =telefonować #done
rudz|-ik 55 robin (a small bird) <rudy ~DIM:m #ginger
szufla 309 shovel
wy-|krzyk|-nąć 91 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
po-|żyw|-ić 176 (się) to have a bite to eat <żywić #done
na-|pal|-ić 188 to light the stove, to heat (a room: w); (się) to be mad keen (on: na) (informal) <palić #(faded)
do-|igrać 64 (się) to get what one was asking for <grać #as far as
Australij|-ka 1 Australian (woman) <Australijczyk ~SFX:fem
obibok 821 idler, layabout
za-|po-|czątkow|-ywać 236 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
zrzędzić 431 to grumble, nag
po-|kłonić 269 (się) to bow (to: DAT) <kłaniać #done
za-|mach|-nąć 91 (się) to swing (at) <machnąć #behind
kas|-ownik 18 ticket validator <kasować ~SFX:nik
z-|nie-|czul|-ić 50 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
waż|-ki 7 weighty <waga #weight|(adjective)
zawieruszyć 71 to mislay; (się) to go missing, to get lost
na-|chyl|-ać 38 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf #||keep …ing
prze-|ciec 301 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
nastrajać 23 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 400 to have a bite, to snack <kąsać #a little
za-|nucić 253 to hum (a tune) <nucić =nucić #starting
s-|format|-ować 11 to format <formatować =formatować #done
sknera 392 miser (informal)
roz-|siąść 404 (się) to settle down comfortably, to sprawl (in a chair) <siąść #outwards
wz-|lecieć 183 to fly up, to soar <lecieć #up
przy-|garniać 75 to take in, to give a home to; to hug <przygarnąć =przygarnąć ~ASP:ipf #to|gather
rozbawiać 23 to amuse, make laugh =rozbawić
wędzić 1057 to smoke (fish, meat) =uwędzić
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
Serb|-ka 1 Serb (woman) <Serb ~SFX:fem
u-|lat|-ywać 121 to fly off; to slip (one’s mind) <ulecieć =ulecieć ~ASP:ipf
słon|-ica 26 female elephant <słoń ~SFX:fem
ś-|ciekać 85 to drip, to run down <ściec =ściec ~ASP:ipf
roz-|czochrać 133 to ruffle, to mess up (hair) <czochrać #in all directions
zapędzać 23 to drive (somewhere), chase =zapędzić
za-|krzyw|-iać 23 to bend, to curve <zakrzywić =zakrzywić ~ASP:ipf #||keep …ing
prze-|siąk|-ać 38 to soak through, to be steeped (in: INS) <przesiąknąć =przesiąknąć ~ASP:ipf #through|seep|(verb)
roz-|prost|-ować 11 to straighten, stretch (one’s legs) <prostować ~VRB:ić #apart|straight|make
ob-|su|-nąć 165 to let down, to lower; (się) to slip down, to slide down <sunąć =obsuwać #(faded)
za-|kraść 397 (się) to sneak in, to steal up <kraść =zakradać #to a place
rumiany 937 rosy, ruddy
Austr|-iacz|-ka 1 Austrian (woman) <Austriak ~SFX:fem
za-|gospodarow|-ywać 411 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
wyświadczyć 15 to do (somebody a favour) =wyświadczać
nie-|dogodny 0 inconvenient <dogodny ~ADJ:neg
wy-|sług|-iwać 316 (się) to have others do one’s work (somebody: INS) <służyć #(faded)|serve|keep …ing
pod-|wozić 880 to give a lift <wozić =podwieźć #up to
farmaceut|-ka 1 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 22 to seek (advice) <sięgać =zasięgnąć #(faded)
na-|rzecz|-e 103 dialect <rzec #(faded)|speak
trącać 23 to nudge, to touch lightly =trącić
u-|wiecz|-n|-iać 22 to immortalise, to capture (in a photo: na) <uwiecznić =uwiecznić ~ASP:ipf #|||keep …ing
za-|sz|-ywać 23 to sew up; (się) to hide away <zaszyć =zaszyć ~ASP:ipf
po-|gniew|-ać 64 (się) to fall out (with: z); to get cross (with: na) <gniewać #done
daltonista 41 colour-blind person
za-|improwizować 56 to improvise <improwizować =improwizować #done
harc|-e 244 romping about, wild games <harcować
Rumun|-ka 1 Romanian (woman) <Rumun ~SFX:fem
korumpować 132 to corrupt =skorumpować
roz-|chmurz|-yć 71 (się) to clear up (of the sky); to cheer up <chmura #un-||(verb)
prze-|dawn|-ić 37 (się) to lapse, to expire (of a legal claim) <dawny =przedawniać ~VRB:ić #past
merdać 23 to wag (its tail)
pod-|pi|-ty 67 tipsy <podpić ~PART:ny #a little|drink
roz-|gałęz|-iać 38 (się) to branch off, to fork <rozgałęzić =rozgałęzić ~ASP:ipf #||keep …ing
w-|prosić 398 (się) to invite oneself (to: do, na) <prosić =wpraszać #in
roz-|grzesz|-ać 38 to absolve <rozgrzeszyć =rozgrzeszyć ~ASP:ipf #un-|sin|(verb)
z-|dzwonić 269 (się) to talk on the phone, give each other a ring (informal) <dzwonić #together
za-|manifest|-ować 89 to demonstrate, to show <manifestować =manifestować ~ASP:pf
blefować 132 to bluff
wy-|szczerzyć 134 to bare (one’s teeth); (się) to grin (informal) <szczerzyć =szczerzyć #out
ob-|wiesić 516 to hang (something) all round, to deck <wieszać =obwieszać
za-|wierz|-ać 75 to entrust, to confide (to: DAT) <zawierzyć =zawierzyć ~ASP:ipf #||keep …ing
u-|warzyć 15 to brew <warzyć =warzyć ~ASP:pf
przy-|rastać 23 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
wy-|recytować 89 to recite <recytować =recytować #out
sezam|-owy 0 sesame <sezam ~ADJ:owy
przeświadczony 30 convinced (of: o)
przy-|tak|-nąć 91 to nod, to agree <tak =przytakiwać #to|yes|(verb)
wy-|zb|-ywać 75 (się) to get rid (of a feeling, a habit: GEN), to shed <wyzbyć =wyzbyć ~ASP:ipf
od-|cedzić 238 to strain, to drain (pasta) <cedzić =odcedzać #away
pałętać 85 (się) to hang about, to get in the way (informal)
roz-|marzyć 134 (się) to drift off into daydreams <marzyć #starting
za-|pożycz|-ać 22 to borrow (a word, an idea); (się) to run into debt <zapożyczyć =zapożyczyć ~ASP:ipf #(faded)|borrow|keep …ing
roz-|głos|-ić 398 to spread (news), to make public <głosić =rozgłaszać #to many
prze-|jawić 176 to display, to manifest <jawić =przejawiać #through
za-|kpić 228 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 85 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 22 to infect, to contaminate <zakazić =zakazić
po-|siać 313 to sow, to spread <siać =siać ~ASP:pf
za-|ofiar|-ować 78 to offer; (się) to offer, to volunteer (to do something) <ofiarować #done|offering|(verb)
wy-|chow|-an|-ka 1 former pupil (a woman) <wychowanek ~SFX:fem
ob-|liz|-ywać 184 to lick; (się) to lick one’s lips <oblizać =oblizać ~ASP:ipf
po-|bujać 64 to rock for a while <bujać =bujać ~ASP:pf
Meksykan|-ka 1 Mexican (woman) <Meksykanin ~SFX:fem
maszynistka 1 typist <maszyna
bez-|zwłocz|-ny 0 immediate, without delay <zwłoka ~ADJ:ny #without|delay
ob-|jadać 38 to eat (somebody) out of house and home; (się) to stuff oneself (with: INS) <objeść =objeść ~ASP:ipf
wy-|meldować 89 (się) to check out <meldować =wymeldowywać #out
do-|lat|-ywać 121 to get there (by air); to reach (of a sound, a ball) <dolecieć =dolecieć ~ASP:ipf
zdyszany 0 out of breath
w-|praszać 23 (się) to invite oneself (to: do, na) <wprosić =wprosić ~ASP:ipf
w-|drap|-ywać 236 (się) to clamber up (onto: na) <wdrapać =wdrapać ~ASP:ipf
ob-|lizać 515 to lick; (się) to lick one’s lips <lizać =oblizywać #all over
pośliznąć 894 (się) to slip (on: na)
roz-|pychać 22 to push apart, to stretch; (się) to elbow one’s way, to push <pchać #apart
czepić 181 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 28 tempura
na-|znacz|-ać 22 to mark <naznaczyć =naznaczyć ~ASP:ipf #||keep …ing
rzep 941 Velcro; burr
od-|gryzać 22 to bite off; (się) to hit back, to answer back <odgryźć =odgryźć ~ASP:ipf
chybiać 75 to miss (a target) =chybić
dąć 651 to blow hard
prze-|sąd|-ny 6 superstitious <przesąd ~ADJ:ny #beforehand|judgement|of …
za-|pomin|-al|-ski 7 forgetful <zapominać #behind|remember||given to …
na-|syc|-ać 22 to satisfy (one’s hunger); to saturate; (się) to have one’s fill <nasycić =nasycić ~ASP:ipf #||keep …ing
separować 185 to separate =odseparować
nie-|chyb|-ny 0 certain, inevitable (bookish) <chybić ~ADJ:alny #not|miss
synoptyk 17 weather forecaster
z-|garb|-ić 240 (się) to hunch (one’s shoulders) <garbić =garbić #done
zaćmić 37 to eclipse, outshine =zaćmiewać
optyk 17 optician
niknąć 815 to fade, to disappear =zniknąć
za-|chichotać 402 to giggle <chichotać =chichotać #starting
pustoszeć 410 to empty, become deserted <pusty =opustoszeć
prze-|palać 38 to burn through; (się) to burn out, blow (a bulb) <przepalić =przepalić ~ASP:ipf #through|burn
za-|piać 227 to crow <piać =piać #starting
wryty 67 (jak wryty) rooted to the spot
wy-|głup|-ić 181 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
przekomarzać 38 (się) to banter, to tease each other (with: z)
o-|zięb|-ić 249 to chill, to cool; (się) to get colder =oziębiać #make|cold|(verb)
z-|determinować 11 to determine <determinować =determinować #done
po-|sil|-ić 175 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłonić 269 (się) to bow; to greet =kłaniać
pod-|lecieć 183 to fly up (to); to run up (to) (informal) <lecieć =podlatywać #up to
za-|znawać 580 to experience, to know (GEN) <zaznać =zaznać ~ASP:ipf
grom|-ić 701 to rebuke, to thunder at; to crush (an enemy, a team) <grom #|(verb)
ze-|spal|-ać 38 to join, to unite <zespolić =zespolić ~ASP:ipf #together|common|(verb)
Hindus|-ka 1 Indian (woman from India) <Hindus ~SFX:fem
do-|pchać 64 (się) to push one’s way (to: do) <pchać #as far as
roz-|mijać 23 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 1104 to blow (a horn) <dąć #starting|blow
pod-|syc|-ić 253 to fuel, to stir up (a fire, a conflict) =podsycać #up|feed|(verb)
kłapać 345 to snap, to flap
prze-|dawn|-iać 23 (się) to lapse, to expire (of a legal claim) <przedawnić =przedawnić ~ASP:ipf #||keep …ing
za-|krztusić 400 (się) to choke (on: INS) <krztusić =krztusić #starting
za-|meldowa|-nie 384 registration of residence <zameldować ~NOM:vn
pluskać 38 to splash; (się) to splash about
sznur|-ować 90 to lace up <sznur =zasznurować ~VRB:ować
w-|ryć 104 (się) to be engraved (in one’s memory: w); to dig itself in <ryć #into
po-|chorować 78 to be ill for a while; (się) to fall ill, to be sick <chorować #a while
z-|bagatelizować 56 to play down <bagatelizować =bagatelizować #done
zaludniać 38 to populate =zaludnić
w-|budow|-ywać 411 to build in <wbudować =wbudować ~ASP:ipf
z-|nie-|sław|-ić 42 to defame, to slander =zniesławiać #make|not|fame|(verb)
śnież|-yć 361 to snow <śnieg #snow|(verb)
s-|karcić 290 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 23 to sadden; (się) to become sad <zasmucić =zasmucić ~ASP:ipf #done|sadden|keep …ing
po-|kalecz|-yć 134 to cut, to injure; (się) to cut oneself <kaleczyć #all over
szczątek 20 remnant, fragment
krzyw|-ić 350 to bend, to make crooked; (się) to pull a face, to wince <krzywy =skrzywić ~VRB:ić
ob-|suwać 23 to let down, to lower; (się) to slip down, to slide down <obsunąć =obsunąć ~ASP:ipf
w-|gryzać 23 (się) to bite (into: w); to get to know inside out (a subject: w) <wgryźć =wgryźć ~ASP:ipf
roz-|mraż|-ać 38 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf #||keep …ing
gorącz|-k|-ować 144 to run a temperature; (się) to get worked up <gorączka ~VRB:ować
za-|znaj|-am|-iać 22 to acquaint (with: z); (się) to familiarise oneself (with: z) <zaznajomić =zaznajomić ~ASP:ipf #|||keep …ing
restartować 132 to restart =zrestartować
u-|tyć 154 to put on weight <tyć =tyć #done
na-|prężyć 15 to tighten, to tense <prężyć =naprężać #(faded)
wulkanizacja 2 tyre repairs; vulcanisation
do-|budzić 238 to wake up (somebody fast asleep); (się) to wake up properly <budzić #to the end
wy-|ślizgnąć 91 (się) to slip out (of: z) <ślizgać =wyślizgiwać #out
u-|trącić 253 to knock off; (informal) to scupper, to block <trącić =utrącać
buchnąć 91 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 1105 to whistle <gwizdać =gwizdać #starting
czerwien|-ić 644 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
klapek 20 flip-flop, slider
nowelizować 420 to amend (a law) =znowelizować
zelżeć 128 to ease off, let up (bookish)
rehabilitować 332 to rehabilitate =zrehabilitować
za-|grzmieć 578 to thunder (once), to boom <grzmieć =grzmieć #suddenly
w-|gryźć 521 (się) to bite (into: w); to get to know inside out (a subject: w) <gryźć =wgryzać #into
roz-|szal|-eć 128 (się) to break loose, to start raging (of a storm) <szaleć #starting
w-|tajemn|-icz|-ać 38 to let in on (a secret: w) <wtajemniczyć =wtajemniczyć ~ASP:ipf #|||keep …ing
Turcz|-ynka 1 Turk (woman) <Turek ~SFX:fem
za-|drwić 228 to mock, jeer (at: z) <drwić =drwić #done
dom|-o-|krąż|-ca 46 door-to-door salesman, pedlar <dom ~CMP:compound #house||circle
prze-|jaśn|-ić 249 (się) to brighten up, to clear up (of the weather) <jasny =przejaśniać ~VRB:ić #(faded)
przy-|s|-nąć 289 to doze off, to nod off #a little|sleep|(verb)
roz-|grzesz|-yć 15 to absolve <grzech =rozgrzeszać #un-|sin|(verb)
wy-|durni|-ać 23 (się) to fool about, to act the fool (informal) <durny #make||(verb)
za-|ciekaw|-iać 23 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf #||keep …ing
plusz 68 plush
do-|słyszeć 271 to catch, hear properly <słyszeć #as far as
po-|farb|-ować 56 to dye <farbować =farbować #done
przy-|widzieć 926 (się) to be only imagined (przywidziało mi się: I was seeing things) <widzieć #(faded)
odraczać 38 to postpone, adjourn (formal) =odroczyć
po-|chod|-ny 0 derived, derivative <pochodzić ~ADJ:ny
wy-|plątać 1089 to disentangle; (się) to get out (of: z) <plątać =wyplątywać #out
z-|nie-|sław|-iać 63 to defame, to slander <zniesławić =zniesławić ~ASP:ipf #make|not|fame|keep …ing
z-|błaźn|-ić 228 (się) to make a fool of oneself <błazen #make||(verb)
na-|radz|-ać 23 (się) to confer, to talk a matter over <naradzić =naradzić ~ASP:ipf #||keep …ing
od-|reagow|-ywać 121 to unwind, to let off (stress) <odreagować =odreagować ~ASP:ipf
krzątać 23 (się) to bustle about, to potter about
mrużyć 247 to screw up (one’s eyes) =zmrużyć
od-|słuch|-iwać 316 to listen to (a recording) <odsłuchać =odsłuchać ~ASP:ipf
prze-|zwać 917 to call names, to nickname <zwać =przezywać #over again
za-|gapić 181 (się) to be caught napping, to miss one’s chance; to stare (at: na) <gapić #lost in it
haust 79 gulp
do-|kańcz|-ać 75 to finish, to complete <dokończyć =dokończyć ~ASP:ipf #||keep …ing
za-|trzask|-iwać 581 to slam shut; (się) to slam shut; to lock oneself in, out <zatrzasnąć =zatrzasnąć ~ASP:ipf
u-|wij|-ać 23 (się) to bustle about, to be busy <uwinąć =uwinąć ~ASP:ipf #done|wind|(verb)
za-|rysow|-ywać 236 to scratch; to outline; (się) to emerge, to take shape <zarysować =zarysować ~ASP:ipf
prze-|czołgać 64 to put through the mill (informal); (się) to crawl through, to crawl across <czołgać #through
samoobsługa 59 self-service <obsługa
za-|my|-dl|-ić 509 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić #over
przy-|siadać 23 to sit down (for a moment); (się) to come and sit (with somebody: do) <przysiąść =przysiąść ~ASP:ipf
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
Chorwat|-ka 1 Croat (woman) <Chorwat ~SFX:fem
gaza 122 gauze
ze-|skak|-iwać 581 to jump down, to jump off <zeskoczyć =zeskoczyć ~ASP:ipf
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 64 to bark, give a bark <szczekać =szczekać ~ASP:pf
bezsprzeczny 0 indisputable
uniezależniać 75 to make independent =uniezależnić
s-|piec 552 to burn, to scorch; (się) to get sunburnt <piec #done
Białorusin|-ka 1 Belarusian (woman) <Białorusin ~SFX:fem
do-|służ|-yć 71 (się) to rise, by long service (to a rank: GEN) <służyć #as far as
dozwalać 23 to allow, to permit <dozwolić =dozwolić
s-|kuwać 22 to chain, to handcuff; to chip off <skuć =skuć ~ASP:ipf
do-|skoczyć 71 to leap up (to), to reach with a jump <skoczyć =doskakiwać #up to
Litwin|-ka 1 Lithuanian (woman) <Litwin ~SFX:fem
par|-o-|statek 25 steamship <statek ~CMP:compound #steam||ship
po-|sprzeczać 64 (się) to have an argument (with: z) <sprzeczać #done
dźwignąć 91 to lift, to heave <dźwigać =dźwigać
u-|baw|-ić 181 to amuse (greatly); (się) to have a good laugh <bawić #done
kłopot|-ać 738 to trouble; (się) to worry (bookish) <kłopot #|(verb)
ś-|ciemn|-ić 249 to fib (informal); to darken; (się) to get dark <ciemny =ściemniać ~VRB:ić #down
wy-|mas|-ować 78 to massage <masować =masować #done|massage|(verb)
strzykać 23 to squirt; to twinge
wy-|ślizg|-iwać 219 (się) to slip out (of: z) <wyślizgnąć =wyślizgnąć ~ASP:ipf
policzk|-ować 132 to slap in the face <policzek =spoliczkować ~VRB:ować
roz-|lat|-ywać 121 (się) to fall to pieces; to scatter <rozlecieć =rozlecieć ~ASP:ipf #apart|fly|keep …ing
po-|czerwien|-ieć 128 to go red, flush <czerwienieć =czerwienieć #done
za-|czaić 573 (się) to lie in wait; to get it, to understand (informal) <czaić =czaić #done
wagar|-ować 132 to play truant <wagary ~VRB:ować
Arab|-ka 1 Arab (woman) <Arab ~SFX:fem
ze-|złościć 412 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 23 to agitate, outrage =wzburzyć
zachłysnąć 288 (się) to choke (on a drink: INS); to be carried away (by: INS)
plunąć 204 to spit <pluć =pluć
po-|puszczać 23 to loosen; to let up <puszczać =popuścić #a little|let go
do-|praw|-iać 97 to season (food) <doprawić =doprawić ~ASP:ipf #||keep …ing
roz-|gląd|-nąć 91 (się) to look around (in the south, for rozejrzeć się) =rozglądać ~PFX:roz #around|look
aklimat|-yzować 144 (się) to get used to a new climate, a new place <klimat =zaaklimatyzować ~VRB:ować #climate
prze-|siedl|-ać 97 to resettle, to relocate <przesiedlić =przesiedlić ~ASP:ipf #over|settle|(verb)
gwar|-ny 6 noisy, bustling <gwar ~ADJ:ny
w-|ślizg|-iwać 219 (się) to slip in, to sneak in <wślizgnąć =wślizgnąć ~ASP:ipf
po-|tak|-iwać 316 to nod, to say yes <tak #(faded)|yes|keep …ing
wy-|trzepać 226 to beat (a carpet), to shake out <trzepać =trzepać #out
prze-|żegn|-ać 64 (się) to cross oneself <żegnać #(faded)
mam|-iny 0 mum’s <mama #mum|of …
do-|brnąć 91 to struggle through (to: do) <brnąć #as far as
Wietnam|-ka 1 Vietnamese (woman) <Wietnam ~SFX:fem
podbiał 48 coltsfoot
roz-|stąpić 176 (się) to part, to make way <stąpić =rozstępować #apart
ideogram 4 ideogram
s-|tchórz|-yć 71 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 132 to spell <litera =przeliterować ~VRB:ować
wybawiać 23 to save, to deliver (from: od) <wybawić =wybawić
po-|szczuć 154 to set (a dog on somebody: INS ACC) <szczuć =szczuć #done
u-|sam|-o-|dziel|-n|-iać 38 (się) to become independent <usamodzielnić =usamodzielnić ~ASP:ipf #|||||keep …ing
za-|suw|-ka 1 small bolt (on a door) <zasuwa ~DIM:fn
za-|korzen|-iać 23 (się) to take root <zakorzenić =zakorzenić ~ASP:ipf #||keep …ing
wzdrygnąć 91 (się) to flinch, shudder =wzdrygać
zaplatać 38 to braid, to weave =zapleść
za-|tłocz|-yć 15 to crowd, to cram full <tłoczyć #full
wy-|zyskać 96 to exploit; to make good use of <zyskać =wyzyskiwać #out
goł|-o-|ledź 221 black ice <lód ~CMP:compound #bare||ice
szamotać 993 (się) to struggle, to thrash about
za-|budow|-ywać 126 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
u-|czu|-l|-ić 50 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
Słowacz|-ka 1 Slovak (woman) <Słowak ~SFX:fem
po-|pieścić 325 to caress <pieścić =pieścić ~ASP:pf
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
ról|-ka 1 small part, bit part <rola ~DIM:fn
od-|sypiać 38 to catch up on sleep after, to sleep off <odespać =odespać ~ASP:ipf
wy-|mig|-iwać 316 (się) to try to wriggle out (of: od) (informal) <wymigać =wymigać ~ASP:ipf
od-|czepiać 23 to detach, to unhook; (się) to come off; to leave alone (od) (informal) <odczepić =odczepić ~ASP:ipf
na-|maszcz|-ać 38 to anoint <namaścić =namaścić ~ASP:ipf #||keep …ing
ze-|spawać 133 to weld together <spawać =spawać #together
prze-|pleść 287 to interweave; (się) to alternate <pleść =przeplatać #through
czochrać 38 to ruffle, to rumple
za-|pleść 287 to braid, to weave <pleść =pleść ~ASP:pf
po-|krzywdzić 53 to wrong, to treat unfairly (bookish) <krzywdzić #done
podwijać 23 to roll up, tuck up =podwinąć
po-|sil|-ać 23 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf #||keep …ing
wy-|łys|-ieć 182 to go bald <łysieć #done
peszyć 247 to disconcert, to put off; (się) to get flustered =speszyć
esperant|-ysta 41 Esperantist <esperanto ~INTL:ista
za-|brnąć 91 to get (too) deep into, to get stuck (in: w) <brnąć #to a place
za-|strajk|-ować 78 to go on strike <strajkować =strajkować #starting
za-|skarż|-ać 38 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf #||keep …ing
Szkot|-ka 1 Scot (woman) <Szkot ~SFX:fem
arogant 35 arrogant man
od-|skak|-iwać 219 to jump aside, to jump back; to bounce off <odskoczyć =odskoczyć ~ASP:ipf
roz-|dwaj|-ać 23 to split in two; (się) to split, to fork <rozdwoić =rozdwoić ~ASP:ipf #apart|two|(verb)
o-|siw|-ieć 128 to go grey <siwieć #done
prze-|wij|-ak 18 baby-changing table <przewijać #||thing
dojadać 23 to finish eating =dojeść
ekran|-izować 332 to film (a book) <ekran =zekranizować ~VRB:ować
automat|-yk 17 automation engineer <automatyka #automatic machine|one who
za-|raport|-ować 56 to report <raportować =raportować #done
roz-|minąć 204 (się) to miss each other; to diverge <minąć =rozmijać #apart
na-|prężać 23 to tighten, to tense <naprężyć =naprężyć ~ASP:ipf
u-|farb|-ować 56 to dye <farbować =farbować #done
wy-|dobrz|-eć 128 to get better, recover <dobry ~VRB:eć #to the end
za-|drapać 135 to scratch <drapać #(faded)
natto 52 natto (fermented soya beans)
Afrykan|-ka 1 African (woman) <Afrykanin ~SFX:fem
kociątko 51 little kitten <kot
ob-|ruszyć 71 (się) to take offence, to protest (at: na) <ruszyć #(faded)
roz-|czu|-l|-ić 175 to move, to touch (somebody’s heart); (się) to go soft, to be moved <czuły =rozczulać ~VRB:ić #make
pod-|lat|-ywać 121 to fly up (to); to run up (to) (informal) <podlecieć =podlecieć ~ASP:ipf
wzdrygać 23 (się) to flinch, shudder =wzdrygnąć
nie-|solidny 0 unreliable, shoddy <solidny ~ADJ:neg
harcować 144 to romp about, to run wild
od-|cedzać 38 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 56 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 236 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 270 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
w-|toczyć 71 to roll in; (się) to roll in, to stagger in <toczyć =wtaczać #in
o-|zięb|-iać 38 to chill, to cool; (się) to get colder <oziębić =oziębić ~ASP:ipf #make|cold|keep …ing
rachować 132 to count, to reckon (old word)
roz-|stęp|-ować 144 (się) to part, to make way <rozstąpić =rozstąpić ~ASP:ipf #||keep …ing
na-|radz|-ić 238 (się) to confer, to talk a matter over <radzić =naradzać #(faded)
za-|chmurz|-yć 15 (się) to cloud over <chmura #(faded)||(verb)
imigrować 158 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
w-|czołgać 64 (się) to crawl in <czołgać #in
na-|patrzyć 71 (się) to look one’s fill (at: na) <patrzyć #one’s fill
wy-|sond|-ować 78 to probe, to sound out <sondować =sondować ~ASP:pf
za-|galop|-ować 78 (się) to go too far, to get carried away <galop ~VRB:ować #too much
u-|wi|-nąć 204 (się) to be quick (about: z) =uwijać #done|wind|(verb)
o-|sol|-ony 30 salted <sól #||(adjective)
wy-|klin|-ać 23 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
Portugal|-ka 1 Portuguese (woman) <Portugalia ~SFX:fem
przy-|walać 23 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <przywalić =przywalić ~ASP:ipf
za-|wziąć 540 (się) to dig one’s heels in, to be determined; to have it in (for: na) <wziąć #(faded)
zmierzchać 23 (się) to get dark, at dusk
przy-|syp|-ywać 121 to cover, to bury (with something loose) <przysypać =przysypać ~ASP:ipf
wy-|smażyć 134 to fry through; to cook up (a text, informal) <smażyć #to the end
od-|działać 64 to affect, to have an effect (on: na) <działać =oddziaływać #(faded)
Bułgar|-ka 1 Bulgarian (woman) <Bułgar ~SFX:fem
ob-|jeść 452 to eat (somebody) out of house and home; (się) to stuff oneself (with: INS) <jeść =objadać #all around
uroić 142 (uroić sobie) to imagine, to get it into one’s head
o-|siodł|-ać 64 to saddle <siodło #(faded)||(verb)
wymeldowywać 121 (się) to check out =wymeldować
prze-|gapiać 23 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 71 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
śmignąć 91 to dart, to whizz past <śmigać =śmigać
prze-|budzać 23 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
anglicyzm 4 anglicism, an English turn of phrase <angielski
przy-|błąkać 64 (się) to turn up, to stray in (of an animal) <błąkać #to
przy-|rosnąć 326 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
u-|łask|-aw|-iać 23 to pardon <ułaskawić =ułaskawić ~ASP:ipf #|||keep …ing
ob-|gryźć 820 to gnaw, bite (one’s nails) <gryźć =obgryzać #all around|bite
dozwolić 360 to allow, to permit (mostly: dozwolony) =dozwalać
do-|jeść 452 to finish eating <jeść =dojadać #to the end
dąsać 23 (się) to sulk
żądlić 1152 to sting =użądlić
wy-|logow|-ywać 121 to log out; (się) to log out (of: z) <wylogować =wylogować ~ASP:ipf
z-|mord|-ować 56 to wear out, to exhaust; (się) to wear oneself out <mordować #done
wy-|pogodz|-ić 549 (się) to clear up (of the weather) <pogoda =wypogadzać #make||(verb)
wyświadczać 23 to do (somebody a favour) =wyświadczyć
dżonka 1 junk (a Chinese boat)
prze-|sol|-ić 360 to put too much salt in <solić #too much
u-|tuczyć 134 to fatten <tuczyć =tuczyć #done|fatten
wy-|chud|-nąć 190 to grow thin <chudnąć #done
otrząsać 23 (się) to shake off, recover (from: z) =otrząsnąć
prze-|jaśn|-iać 23 (się) to brighten up, to clear up (of the weather) <przejaśnić =przejaśnić ~ASP:ipf #||keep …ing
zmorzyć 1143 to overcome (of sleep)
kopula 83 copula, linking verb (as “to be”)
lapoń|-ski 7 Lappish, of Lapland <Laponia ~ADJ:ski
wy-|płak|-iwać 219 to cry out, to cry (one’s eyes) out; (się) to have a good cry <wypłakać =wypłakać ~ASP:ipf
ze-|mleć 1126 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
roz-|pi|-ć 936 (się) to take to drink <pić #starting
o-|gradzać 38 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
Eston|-ka 1 Estonian (woman) <Estończyk ~SFX:fem
wy-|kolej|-ać 23 to derail (a train); (się) to go off the rails <wykoleić =wykoleić ~ASP:ipf #out|track|keep …ing
po-|łaskotać 402 to tickle <łaskotać =łaskotać #a little
zaszczyc|-ać 23 to honour, to grace (with: INS) <zaszczycić =zaszczycić ~ASP:ipf #|keep …ing
roz-|pogodz|-ić 549 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 23 to turn down (the sound) =ściszyć
po-|grom|-ić 181 to crush, to rout (bookish) <gromić #(faded)
w-|taczać 23 to roll in; (się) to roll in, to stagger in <wtoczyć =wtoczyć ~ASP:ipf
u-|wędzić 252 to smoke (fish, meat) <wędzić =wędzić #done
zaćmiewać 23 to eclipse, outshine <zaćmić =zaćmić
o-|dzie|-wać 23 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 78 to keep an eye on for a while <pilnować #a while
mieść 793 to sweep (rare)
o-|płakać 525 to mourn, to weep over <płakać =opłakiwać #all over
ze-|świr|-ować 78 to go crazy, to freak out (informal) <świrować =świrować #done
wy-|pogadz|-ać 23 (się) to clear up (of the weather) <wypogodzić =wypogodzić ~ASP:ipf #||keep …ing
Gruzin|-ka 1 Georgian (woman) <Gruzin ~SFX:fem
skażać 38 to contaminate =skazić
przy-|kaz|-ywać 121 to instruct, to enjoin (bookish) <przykazać =przykazać ~ASP:ipf
tłum|-ny 6 crowded, attended by crowds <tłum ~ADJ:ny
Łotysz|-ka 1 Latvian (woman) <Łotysz ~SFX:fem
roz-|pruwać 23 to unpick, to rip open; (się) to come apart at the seams <rozpruć =rozpruć ~ASP:ipf
Ormian|-ka 1 Armenian (woman) <Ormianin ~SFX:fem
za-|gotow|-ywać 121 to bring to the boil <zagotować =zagotować ~ASP:ipf
kaszl|-ać 727 to cough (more often kaszleć) <kaszel #|(verb)
dwor|-ka 1 lady-in-waiting <dwór ~SFX:fem #court|female
szczękać 23 to clatter, clank; to chatter (of teeth)
prze-|win|-ić 225 to do wrong <wina #(faded)||(verb)
ankiet|-ować 332 to poll, to survey <ankieta ~VRB:ować
cedzić 342 to strain; to drawl
do-|skak|-iwać 219 to leap up (to), to reach with a jump <doskoczyć =doskoczyć ~ASP:ipf
do-|su|-nąć 204 to push up close; (się) to move closer <sunąć =dosuwać #up to
do-|suwać 23 to push up close; (się) to move closer <dosunąć =dosunąć ~ASP:ipf
esperan|-cki 7 Esperanto <esperanto ~ADJ:ski
głodn|-ieć 471 to get hungry <głodny =zgłodnieć ~VRB:eć #hungry
guzdrać 23 (się) to dawdle (informal)
Island|-ka 1 Icelander (woman) <Islandia ~SFX:fem
mebl|-ować 144 to furnish <mebel =umeblować ~VRB:ować
na-|bieg|-ać 64 (się) to run about a lot <biegać #one’s fill
na-|cierpieć 385 (się) to suffer a great deal <cierpieć #one’s fill
nadganiać 23 to catch up on =nadgonić
na-|my|-dl|-ić 509 to soap, to lather <mydlić =mydlić ~ASP:pf
niejednokrotny 0 repeated
obe-|żreć 819 (się) to pig out (on: INS) (crude) <żreć =obżerać #all around
ob-|wieszać 23 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 342 to lead round, to outline <wodzić #around
od-|holow|-ywać 121 to tow away <odholować =odholować ~ASP:ipf
pod-|pi|-ć 877 (sobie) to have a drop too much <pić #a little
pod-|syp|-ać 226 to sprinkle a little underneath, to add a little more <sypać =podsypywać #under
pod-|syp|-ywać 121 to sprinkle a little underneath, to add a little more <podsypać =podsypać ~ASP:ipf
po-|kraj|-ać 399 to cut up, to slice (less common than pokroić) <krajać #done
postrzec 535 to perceive =postrzegać
prywat|-yzować 144 to privatise <prywatny =sprywatyzować ~VRB:ować
prze-|czuć 154 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|kraj|-ać 399 to cut in two (less common than przekroić) <krajać #through
prze-|magać 23 to overcome; (się) to force oneself <przemóc =przemóc ~ASP:ipf
prze-|ocz|-ać 23 to overlook <przeoczyć =przeoczyć ~ASP:ipf #||keep …ing
prze-|słyszeć 271 (się) to mishear <słyszeć #past
przeważny 0 predominant
przeziębiać 23 (się) to catch a cold <przeziębić =przeziębić
rozpogadzać 23 (się) to clear up (of the weather) =rozpogodzić
rzezać 23 to cut, to carve (old word)
stęk|-nąć 91 to give a groan <stękać =stękać ~VRB:once #groan
ś-|ciec 301 to drip, to run down <ciec =ściekać #down
u-|kraj|-ać 399 to cut off a slice (less common than ukroić) <krajać #away
u-|trącać 23 to knock off; (informal) to scupper, to block <utrącić =utrącić ~ASP:ipf
użalić 175 (się) to take pity (on: nad) <żal =użalać
w-|gapiać 23 (się) to stare, to gape (at: w) (informal) <gapić #into
w-|płat|-o-|mat 9 cash deposit machine <wpłata ~CMP:compound #in|pay||machine
wy-|kle|-ić 573 to line, to paper (with something stuck on) <kleić =wyklejać #done
wy-|klej|-ać 23 to line, to paper (with something stuck on) <wykleić =wykleić ~ASP:ipf #||keep …ing
wy-|pląt|-ywać 121 to disentangle; (się) to get out (of: z) <wyplątać =wyplątać ~ASP:ipf
wz-|bronić 291 to forbid (formal) <bronić =wzbraniać #(faded)
za-|bujać 64 (się) to get a crush (on: w) (informal) <bujać #lost in it
za-|czerp|-ywać 121 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 271 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 64 to blink <mrugać =mrugać #starting
za-|skrzypieć 385 to creak, squeak <skrzypieć =skrzypieć #starting
za-|świecać 23 to switch on (a light); (się) to light up, to come on <zaświecić =zaświecić ~ASP:ipf
za-|zięb|-iać 23 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 228 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 3 a cold <zaziębić ~NOM:vn
ze-|szczupl|-eć 128 to slim down, to grow slimmer <szczupły ~VRB:eć #done
`,
families: `
trzeci 58
czwarty 67
piąty 67
szósty 88
siódmy 0
ósmy 1157
dziewiąty 67
dziesiąty 67
jedenasty 88
dwunasty 88
piętnasty 88
dwudziesty 88
pięćdziesiąty 67
setny 0
tysięczny 0
rezerwacja 2
organizacja 2
propozycja 2
decyzja 2
dyskusja 2
reakcja 2
instrukcja 2
obserwacja 2
operacja 2
kolacja 2
pensja 2
kondycja 2
konkurencja 2
okazja 2
promocja 2
legitymacja 2
restauracja 2
reklamacja 2
frekwencja 2
rewizja 2
audycja 2
kaucja 2
delegacja 2
dyrekcja 2
rewelacja 2
artysta 41
dentysta 41
okulista 41
gitarzysta 41
pianista 41
rowerzysta 41
motocyklista 41
programista 41
specjalista 41
recepcjonista 41
hazardzista 41
służbista 41
optymista 41
egoista 41
optymizm 4
egoizm 4
alkoholizm 4
rasizm 4
organizm 4
patriotyzm 4
komunizm 4
fizyka 24
fizyk 17
polityka 24
polityk 17
muzyk 17
informatyka 24
informatyk 17
historyk 17
elektryk 17
mechanik 17
technika 24
fabryka 24
praktyka 24
krytyka 24
psychologia 2
psycholog 334
biolog 1158
kardiolog 171
geografia 2
fotograf 62
praktyczny 6
polityczny 0
fizyczny 0
muzyczny 0
historyczny 0
klasyczny 6
romantyczny 6
elektryczny 0
chemiczny 0
ekologiczny 0
ekonomiczny 6
telefoniczny 0
kosmiczny 0
alergiczny 0
sympatyczny 6
patetyczny 6
specyficzny 0
energiczny 6
apetyczny 6
publiczny 0
fantastyczny 6
oryginalny 6
specjalny 0
lokalny 0
naturalny 6
nielegalny 0
idealny 6
oficjalny 0
kulturalny 6
genialny 6
aktualny 6
ewentualny 0
fatalny 6
popularny 6
regularny 6
ordynarny 6
legendarny 0
aktywny 6
agresywny 6
negatywny 0
intensywny 6
telewizyjny 0
policyjny 0
tradycyjny 0
rewolucyjny 0
okazyjny 0
informacyjny 0
promocyjny 0
wakacyjny 0
religijny 6
seryjny 0
awaryjny 0
egzaminacyjny 0
operacyjny 0
dyskusyjny 0
konstytucyjny 0
wtorek 25
czwartek 25
luty 1159
kwiecień 1160
czerwiec 118
lipiec 118
sierpień 318
wrzesień 503
październik 18
listopad 504
grudzień 1161
wigilia 2
opłatek 20
kolęda 32
pasterka 1
choinka 1
sylwester 485
żyletka 1
adidasy 80
ksero 1162
król 100
krawat 394
indyk 55
finka 1
japonki 129
węgierka 1
kajzerka 1
sylwetka 1
mecenas 49
judasz 424
pomidor 43
kalafior 43
szlafrok 18
wihajster 214
rynek 25
ratusz 57
burmistrz 100
kantor 29
dywan 4
parasol 149
szlachta 21
żegnać 10
obcas 72
warsztat 9
sztuka 24
ogórek 20
kanapka 1
lunatyk 17
karawan 4
paragon 4
prezerwatywa 5
lektura 28
dres 4
pasta 194
data 21
transparent 9
magazyn 4
recepta 21
angina 5
baton 296
kran 4
hazard 31
konfident 35
kamera 28
smoking 13
fart 565
but 169
post 79
wyjście 40
wejście 40
przejście 40
podejście 40
wschód 86
zachód 86
przychód 86
dochód 86
schody 80
obchody 80
chodnik 18
przechodzień 1163
pochodzenie 3
wyjazd 157
przyjazd 157
odjazd 157
dojazd 157
przejazd 157
zjazd 157
wjazd 157
objazd 157
najazd 157
pojazd 157
jazda 478
zajazd 157
podjazd 157
wniosek 25
donos 4
przenośnia 36
przenośny 0
nosze 461
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 582
pisarz 33
pisemny 0
rękopis 4
czasopismo 582
popis 4
zadanie 3
zdanie 3
wydanie 3
podanie 3
dodatek 25
wydatek 25
sprzedaż 92
dane 1164
sprzedawca 46
nadawca 46
podatek 25
wydawca 46
przydatny 6
układ 31
wykład 31
przekład 31
zakład 31
skład 31
rozkład 31
wkład 31
przykład 31
wykładowca 46
zakładka 1
okładka 1
odpowiedź 221
opowiadanie 3
rozmowa 112
zamówienie 3
wymowa 112
umowa 112
wypowiedź 221
zapowiedź 221
mowa 112
zmowa 112
wymówka 1
wybory 80
zbiór 74
odbiór 74
ubranie 3
przebranie 3
odbiorca 46
zebranie 3
powstanie 3
postój 583
stan 4
stanowisko 65
rozstanie 3
odkrycie 40
pokrywka 1
kryjówka 1
napój 111
picie 40
pijany 0
pijak 17
napiwek 25
przeżycie 40
żywy 45
żywność 8
użytkownik 17
odbicie 40
rozbitek 82
zabójca 46
boisko 65
przebój 111
podbój 111
nabój 583
wybój 111
dowód 86
przewód 86
przewodnik 17
bezprzewodowy 0
rozwód 86
zawód 86
powód 86
powodzenie 3
wprowadzenie 3
przeprowadzka 1
zawody 80
zawodnik 17
wojewoda 584
województwo 14
myśl 1165
pomysł 210
wymysł 210
przemysł 210
domysł 210
namysł 210
zmysł 210
umysł 210
bezmyślny 0
przesyłka 1
wysyłka 1
poseł 467
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 36
płynny 6
wyciąg 13
ciąg 13
przeciąg 13
ściąga 59
czytanie 3
czytelnik 17
czytelnia 36
czytelny 6
nieczytelny 0
robota 440
robotnik 17
zarobki 390
wyrób 259
przeróbka 1
podróbka 1
wygląd 31
przegląd 31
przeglądarka 1
pogląd 31
światopogląd 31
wgląd 31
zakupy 80
wykup 4
kupiec 102
przekupny 0
okup 4
uczeń 1166
nauka 24
naukowiec 102
uczelnia 36
nauczka 1
mydło 120
zmywarka 1
myjnia 36
umywalka 1
mycie 40
przesiadka 1
osiedle 585
posiedzenie 3
siedzenie 3
siedziba 5
posada 32
zasada 32
przesada 32
obsada 32
osada 32
osad 31
sad 31
postawa 5
wystawa 5
przedstawienie 3
przedstawiciel 87
ustawa 5
dostawa 5
nastawienie 3
podstawa 5
podstawowy 0
zestaw 4
przystawka 1
stawka 1
występ 4
następny 0
następca 46
wstęp 4
przystępny 6
zastępca 46
postęp 4
ustępstwo 14
odstęp 4
dostęp 4
dostępny 6
podstęp 4
podstępny 6
przestępca 46
przestępstwo 14
przestępny 0
bieg 13
przebieg 13
zbieg 13
zabieg 13
obieg 13
ubiegły 54
biegacz 33
biegły 155
biegun 72
biegunka 1
rzut 9
rzutnik 18
wyrzut 9
odrzutowiec 118
zarzut 9
narzuta 21
przerzutka 1
rozrzutny 6
zrzutka 1
wypadek 25
przypadek 20
przypadkowy 0
spadek 25
upadek 25
wpadka 1
napad 31
odpady 80
opady 80
spadochron 4
powrót 248
zwrot 9
zwrotka 1
zwrotnik 18
odwrót 248
odwrotny 0
przewrót 248
wywrotka 1
zawrót 248
obrót 248
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 1
nalewka 1
polewa 5
ulewa 5
lejek 20
utrzymanie 3
zajęcie 40
przyjęcie 40
przyjemny 6
przyjemność 8
wyjątek 25
pojęcie 40
pojemnik 18
ujemny 0
wynajem 508
pokaz 4
wskazówka 1
okaz 4
wykaz 4
przekaz 4
zakaz 4
nakaz 4
rozkaz 4
kazanie 3
przykazanie 3
ułamek 20
odłamek 20
przełom 4
załamanie 3
włamanie 3
włamywacz 33
odcinek 20
wycinek 20
przecinek 20
cięcie 40
związek 25
rozwiązanie 3
obowiązek 25
obowiązkowy 0
więzień 1167
więzienie 3
więź 221
wiązanka 1
połączenie 3
włącznik 18
załącznik 18
łącznik 18
łącze 103
podział 48
oddział 48
wydział 48
rozdział 48
przedział 48
przydział 48
udział 48
dział 48
działka 1
dzielnica 26
zmiana 5
zmienny 6
zamiana 5
zamiennik 18
wymiana 5
odmiana 5
przemiana 5
waga 59
uwaga 59
odwaga 59
odważny 6
przewaga 59
powaga 59
poważny 6
równowaga 59
znany 0
nieznany 0
znajomy 0
znajomość 8
uznanie 3
wyznanie 3
zeznanie 3
znawca 46
znak 13
znaczenie 3
przeznaczenie 3
znaczek 20
odznaka 24
oznaka 24
jednoznaczny 0
wspomnienie 3
upominek 25
niezapomniany 0
pomnik 18
pamięć 8
pamiątka 1
pamiętnik 18
prawy 45
prawo 14
prawda 32
prawnik 17
poprawny 6
sprawny 6
poprawka 1
naprawa 5
sprawa 5
sprawca 46
wyprawa 5
przyprawa 5
odprawa 1168
uprawa 5
oprawa 5
przeprawa 5
rozprawa 5
wprawa 5
ród 86
odrodzenie 3
rodzice 1169
rodzina 5
rodzinny 0
rodzeństwo 14
rodzaj 68
naród 86
narodowy 0
przyroda 107
uroda 32
poród 86
rodak 17
gra 308
gracz 33
nagranie 3
wygrana 160
rozgrywka 1
dogrywka 1
początek 25
początkowy 0
początkujący 19
klej 68
naklejka 1
sklejka 1
klejący 19
kleisty 88
napięcie 40
zapięcie 40
spięcie 40
spinacz 57
spinka 1
wspinaczka 1
napięty 67
rozpiętość 8
opona 5
przepona 5
nasyp 4
wysypka 1
wysypisko 65
zsyp 4
posypka 1
zaspa 5
posunięcie 40
przesunięcie 40
zasuwa 5
suwak 18
osuwisko 65
krój 111
przekrój 111
krawiec 102
krawcowa 160
skraj 68
krajowy 0
krajobraz 4
kraina 5
skrawek 20
zakręt 9
skręt 9
wykręt 9
przekręt 9
wkręt 169
nakrętka 1
kręty 67
krętacz 33
kręcony 30
zakręcony 30
nawyk 13
odwyk 13
przyzwyczajenie 3
zwyczaj 68
obyczaj 68
zwyczajny 6
nadzwyczajny 0
zwykły 155
niezwykły 54
domek 25
domowy 0
domownik 17
bezdomny 0
domator 27
rączka 1
ręczny 0
ręcznik 18
rękaw 72
rękawiczka 1
nóżka 1
nożny 0
nogawka 1
głowa 112
główka 1
główny 6
łamigłówka 1
kawiarnia 36
kawka 1
kawowy 0
kawiarka 1
księga 544
książeczka 1
księgarnia 362
księgowy 0
księgowość 8
lód 86
lody 80
lodowisko 65
lodowaty 67
lodowiec 118
lodziarnia 36
wódka 1
wodny 0
wodnisty 88
podwodny 0
wodospad 31
piekarz 33
piekarnia 36
piekarnik 18
pieczywo 14
pieczony 30
lek 13
lekarstwo 14
młodość 8
młodzież 92
młodziutki 7
starość 8
starzec 1170
staruszek 82
czysty 113
czystość 8
nieczysty 88
biel 267
białawy 0
białko 51
ziemia 1171
ziemniak 168
ziemski 7
podziemny 0
cudzoziemiec 102
słońce 73
słoneczko 51
słoneczny 6
słonecznik 18
pracownik 17
pracownia 36
pracowity 130
pracodawca 46
bezrobotny 0
gotowanie 3
gotowany 0
gotówka 1
Polka 1
polszczyzna 117
kwiaciarnia 36
cukiernia 36
sypialnia 36
jadalnia 36
pralnia 36
poczekalnia 36
przebieralnia 36
wypożyczalnia 36
kopalnia 362
lotnisko 65
kąpielisko 65
targowisko 65
ognisko 65
schronisko 65
środowisko 65
psisko 65
kocisko 65
chłopisko 1172
domisko 65
psina 5
pralka 1
drukarka 1
ładowarka 1
koparka 1
suszarka 1
wyszukiwarka 1
odkurzacz 57
otwieracz 57
zapalniczka 1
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
właściciel 87
kierowniczka 1
sprzedawczyni 234
koleżanka 1
przyjaciółka 1
królowa 160
Amerykanin 211
Amerykanka 1
Warszawiak 17
Krakowianin 150
Niemiec 102
mieszkaniec 153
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
kotek 110
piesek 110
stolik 18
kluczyk 18
kwiatek 20
okienko 51
piwko 51
kartka 1
łyżeczka 1
serduszko 51
jabłuszko 51
oczko 51
myszka 1
Janek 82
Gosia 257
Kuba 1173
Bartek 82
Ola 466
Basia 257
Zosia 257
Wojtek 82
Ania 514
mamusia 257
tatuś 1174
pomidorowa 209
ogórkowa 209
grzybowa 209
owocowy 0
zimowy 0
mleczny 0
miejski 7
wiejski 7
morski 7
nadmorski 7
męski 7
ludzki 7
niebieski 7
boski 7
krakowski 7
dzienny 0
nocny 0
roczny 0
miesięczny 0
brodaty 67
skrzydlaty 67
piaszczysty 88
mglisty 113
górzysty 113
gadatliwy 45
cierpliwy 45
płaczliwy 45
troskliwy 45
wątpliwy 45
jadalny 0
pitny 0
słyszalny 0
widoczny 6
niemożliwy 0
bezpieczny 6
niebezpieczny 6
bezpłatny 0
bezsenny 0
bezradny 0
nieznajomy 0
najlepszy 152
malutki 7
cichutki 7
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 19
latający 19
pracujący 19
interesujący 19
męczący 19
niepalący 19
wierzący 19
tonący 19
płaczący 19
zamknięty 67
otwarty 67
smażony 30
zepsuty 67
listonosz 33
śrubokręt 394
korkociąg 13
gwiazdozbiór 74
językoznawca 46
krwiodawca 46
Wielkanoc 92
wszechświat 1175
popołudnie 73
przedpołudnie 73
przedwojenny 0
powojenny 0
przedszkole 585
przedpokój 532
przedmieście 40
podziemie 73
podręcznik 18
zagranica 26
zagraniczny 0
Pomorze 103
współpraca 26
współlokator 27
pradziadek 82
prawnuk 196
arcydzieło 464
nadwaga 59
nadgodziny 93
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
przysłówek 20
zaimek 20
przyimek 20
przedrostek 20
przyrostek 20
podmiot 9
przedmiot 9
taki 7
niektóry 148
nijaki 7
wszelki 7
wszechstronny 6
wszechmogący 19
powszechny 6
powszedni 336
jakość 8
ilość 8
bylejakość 8
nicość 8
tożsamość 8
nikczemny 6
podstawówka 1
komórka 1
ciężarówka 1
mikrofalówka 1
pocztówka 1
żarówka 1
drożdżówka 1
kablówka 1
siatkówka 1
koszykówka 1
pomidorówka 1
osiemnastka 1
parapetówka 1
śpioch 100
leniuch 100
łasuch 1176
maluch 273
kłamczuch 100
pieszczoch 100
grubas 49
brudas 49
mądrala 2
gaduła 119
cwaniak 17
dzieciak 1177
biedak 17
nudziarz 33
szczęściarz 33
pechowiec 102
prośba 1178
groźba 1179
służba 5
liczba 5
wróżba 5
rzeźba 5
modlitwa 5
bitwa 263
gonitwa 5
ratunek 25
kierunek 25
szacunek 25
pakunek 25
podarunek 25
poczęstunek 25
opatrunek 25
wołowina 5
wieprzowina 5
cielęcina 5
baranina 5
jagnięcina 5
dziczyzna 117
angielszczyzna 117
ojczyzna 117
drożyzna 117
starzyzna 117
bielizna 117
równina 5
nizina 5
kocię 138
kociak 55
szczeniak 55
kurczę 138
kurczak 55
kaczątko 51
lwiątko 51
słoniątko 51
niedźwiadek 110
pisklę 138
zwierzę 138
niemowlę 138
psi 58
koci 58
ptasi 58
wilczy 19
lwi 58
krowi 58
kozi 58
kurzy 19
rybi 58
lisi 58
koński 7
żółwi 58
boży 19
żartować 256
nocować 47
planować 12
kopiować 12
telefonować 47
parkować 47
głodować 170
skanować 12
lajkować 132
królować 170
panować 47
całować 12
żałować 105
darować 60
realizować 12
krzyknąć 91
kichnąć 76
mrugnąć 76
machnąć 76
kliknąć 76
kopnąć 95
stuknąć 95
ziewnąć 76
dmuchnąć 76
szepnąć 91
dotknąć 95
trzasnąć 1180
zerknąć 76
błysnąć 289
bywać 22
miewać 23
jadać 97
sypiać 22
pijać 1181
czytywać 121
widywać 126
chadzać 23
siadywać 121
wieszać 10
powiesić 114
sadzać 567
poić 1182
topić 179
gasić 275
mrozić 1183
uśpić 37
gubić 179
dorosły 388
zmarły 54
przyszły 54
zeszły 54
były 54
dojrzały 151
zgniły 54
zardzewiały 54
ocalały 54
trwały 151
upadły 54
doskonały 151
dwuletni 58
pięcioletni 58
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 169
dwukropek 20
półwysep 1184
południe 73
północ 92
stulecie 73
tysiąclecie 73
stokrotka 1
stonoga 246
golibroda 584
dusigrosz 33
wiercipięta 21
włóczykij 106
obieżyświat 329
pędziwiatr 116
pasikonik 55
zawalidroga 246
czyścibut 35
mąciwoda 107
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
zdawać vn=zdawanie pp=zdawany pa=zdający ap=zdając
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
powieść_się vn=powiedzenie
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
piąć vn=pięcie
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
przyklejać pp=przyklejany
sklejać pp=sklejany
naklejać pp=naklejany
wklejać pp=wklejany
zapinać pp=zapinany
rozpinać pp=rozpinany
przypinać pp=przypinany
odpinać pp=odpinany
spinać pp=spinany
podpinać pp=podpinany
wpinać pp=wpinany
dopinać pp=dopinany
napinać pp=napinany
wsypywać imps=wsypywano
zasypywać pp=zasypywany
wkręcać pp=wkręcany
przykręcać pp=przykręcany
odkręcać pp=odkręcany
nakręcać pp=nakręcany
skręcać pp=skręcany
przekręcać pp=przekręcany
`,
alone: `
abdykować apelować awanturować baczyć bankrutować bazować bać biec biegać bieleć biwakować blefować blogować boleć borykać braknąć bredzić brnąć
brzmieć buchać być błyskać błyszczeć błądzić błąkać chichotać chodzić chorować chrapać chudnąć chybiać cichnąć ciec ciemnieć ciążyć czerwienieć
czołgać czuwać czyhać dbać debatować debiutować delektować dobiec dobiegać dobrnąć dodzwonić doigrać dojechać dojeżdżać dojrzewać dojrzeć dojść
dokuczać dokuczyć dolatywać dolecieć dolegać domagać domyślić dopomóc dopłynąć dopływać dorastać dorównywać doskakiwać doskoczyć doszukać doszukiwać
dosłużyć dotrwać dotyczyć dowiadywać dowiedzieć dowierzać dozwalać drgać drgnąć droczyć drwić drzemać drżeć dyszeć działać dziękować dzwonić dąsać
dążyć eksperymentować eksplodować emigrować ewoluować fantazjować figurować flirtować funkcjonować gapić gasnąć gdybać ginąć gnić gorączkować
gospodarować graniczyć gratulować grozić grzeszyć grzmieć guzdrać głodnieć harcować hałasować hulać igrać imać imigrować imponować imprezować
ingerować interweniować intrygować istnieć iść jawić jechać jeździć jąkać jęczeć jęknąć kandydować kapać kaszlać kaszleć kazać kibicować kichać
klaskać klęczeć klękać klęknąć konać koncertować konkurować kopulować korespondować korzystać kpić krakać kroczyć krztusić krzyczeć krzątać krążyć
kuleć kursować kwitnąć kłaniać kłapać latać lec lecieć lenić leźć leżeć lądować lękać maleć manewrować marudzić marznąć maszerować mawiać mdleć merdać
miauczeć mieszkać mignąć migotać migrować milczeć mknąć modlić mrugać musieć myśleć myślić móc młodnieć nabiegać nacierpieć naczekać nadbiec nadbiegać
nadchodzić nadejść nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najść nakrzyczeć nalegać należeć namyślać namyślić naoglądać
napatrzeć napatrzyć napracować napłynąć napływać naradzać naradzić narastać narzekać nasrać nastawać nastać nastąpić następować natrafiać natrafić
nawykać nawyknąć naśmiewać niknąć nurkować obawiać obcować obejść obfitować obywać ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać
oddzwaniać oddzwonić odechciewać odechcieć odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć
odpłynąć odpływać odrzec odskakiwać odskoczyć odwdzięczać odwdzięczyć odwykać odwyknąć odzywać odżywać odżyć omdleć opiekować opustoszeć oscylować
osiadać osiwieć osiąść oszaleć osłabnąć owocować oślepnąć ożywać ożyć pachnieć padać panikować patrzeć patrzyć pałętać paść pełzać piszczeć piąć
plotkować plunąć pluskać pluć pobiec pobiegać pobyć pochodzić pochorować poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać
podjeżdżać podkochiwać podlatywać podlecieć podlegać podlizać podlizywać podobać podołać podpadać podpłynąć podpływać podróżować podskakiwać
podskoczyć podziałać podziękować podążać podążyć pogadać pogratulować pograć pojawiać pojawić pojechać pojeździć pokłonić polec polecieć polegać
polemizować polować pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować popłacać popłakać popłynąć popływać
porastać porozmawiać porozumiewać porozumieć posiedzieć poskarżyć poskutkować pospacerować pospać posprzeczać postarać postarzeć postąpić postępować
poszczycić poszczęścić poszperać posługiwać posłużyć potakiwać potknąć potrwać powalczyć powiać powiewać powracać powrócić powróżyć powstawać powstać
powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić pościć poślizgnąć pośliznąć pośmiać pożyć pracować promieniować prosperować
przechadzać przechodzić przeciekać przeciwdziałać przeczyć przedostawać przedostać przejęzyczyć przejść przekomarzać przemawiać przemijać przeminąć
przemknąć przemykać przemówić przepadać przepaść przesiadać przesiąkać przesiąść przestać przeszkadzać przeszkodzić przewinić przewodniczyć przybiec
przybiegać przybywać przybyć przychodzić przydarzać przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przylatywać przylecieć
przylegać przynależeć przypadać przypatrywać przypatrzyć przypaść przypierdolić przypłynąć przypływać przyrastać przysiadać przysiąść przysnąć
przystanąć przystawać przystać przystąpić przystępować przysłuchiwać przysługiwać przysłużyć przytakiwać przytaknąć przytrafiać przytrafić przytyć
przywidzieć przywykać przywyknąć przyświecać puchnąć pukać pustoszeć pyskować pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować
rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć rozejść rozglądać rozglądnąć rozkazać rozkazywać rozkwitać rozlatywać rozlec rozlecieć
rozlegać rozmawiać rozmijać rozminąć rozmyślać rozpaczać rozpadać rozprawiać rozprawić rozpływać rozrastać rozsiąść rozstawać rozstać rozstępować
rozszaleć rozumować runąć ryczeć rywalizować ryzykować rzygać ręczyć schnąć schodzić schudnąć siadać siedzieć sikać siwieć siąść sięgać sięgnąć skakać
skinąć skoczyć skorzystać skrzypieć skutkować skłamać spacerować spadać spamować spać spaść spekulować spiskować splunąć spoczywać spocząć spodobać
spoglądać spojrzeć spowolnieć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać srać stanąć starać starczać starczyć
startować starzeć stawać stać stchórzyć stopnieć strajkować stronić strzykać stwardnieć stygnąć stąpać stąpić stękać stęknąć swędzieć szaleć szczekać
szczękać szkodzić szperać szumieć sąsiadować słabnąć służyć słynąć tchórzyć tkwić tonąć topnieć towarzyszyć triumfować troszczyć trudnić trwać
tweetować twierdzić tyrać tyć tęsknić ubolewać uchodzić ucichnąć uciec uciekać uczestniczyć ufać uganiać ujść ukłonić ulatniać ulatywać ulec ulecieć
ulegać ulotnić ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać uprzeć upłynąć upływać urzędować usiedzieć usiąść usiłować
uskarżać usnąć ustawać ustać utknąć utonąć utyć uwierać uwierzyć uwijać uwinąć uśmiać uśmiechać użalać użalić wagarować walczyć warczeć wariować
warknąć wałęsać wbiec wbiegać wchodzić wczołgać wczuwać wczuć wdrapać wdrapywać wdzierać wedrzeć wejść westchnąć wgapiać wgryzać wgryźć wiać widnieć
wierzyć wisieć wiwatować więdnąć wjechać wjeżdżać wkraczać wkradać wkraść wkroczyć wkupić wkupywać wlatywać wlecieć wleźć wnikać wniknąć wojować woleć
wpadać wpraszać wprosić wpłynąć wpływać wrzasnąć wrzeszczeć wrzeć wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współdziałać współistnieć
współpracować współżyć wstawać wstać wstąpić wstępować wsłuchiwać wtargnąć wybiec wybiegać wybrnąć wybrzydzać wybuchać wybuchnąć wychodzić wychudnąć
wyciec wyciekać wydarzać wydobrzeć wydurniać wyemigrować wygasać wygasnąć wygłupiać wygłupić wyjechać wyjrzeć wyjść wykluwać wyknąć wykraczać wylecieć
wylegiwać wyleźć wylądować wymachiwać wymierać wymigać wymigiwać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść wypłynąć wypływać wyrastać
wyrzekać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysychać wysypiać wyszaleć wytrwać wyzbywać
wyzdrowieć wyć wyłazić wyłysieć wyślizgnąć wzbierać wzdychać wzejść wzlecieć wzrastać wzrosnąć wątpić wędkować wędrować włazić wślizgiwać wślizgnąć
zaapelować zabiegać zaboleć zabraknąć zabrnąć zabrzmieć zabłysnąć zabłądzić zachichotać zachodzić zachorować zaczekać zadebiutować zadośćuczynić
zadrwić zadrżeć zadziałać zadzwonić zagalopować zaginąć zaglądać zagrażać zagrzmieć zagłosować zaimponować zaistnieć zajrzeć zająknąć zajść zakochiwać
zakpić zakradać zakrawać zakraść zakwitać zalatywać zalegać zależeć zamachnąć zamartwiać zamiauczeć zamilknąć zamrugać zanikać zaniknąć zanurkować
zaopiekować zaowocować zapadać zapanować zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć zaradzić zardzewieć zareagować zaryzykować zasiadać
zasiąść zaskrzypieć zasnąć zastrajkować zasypiać zaszaleć zaszczekać zaszkodzić zasługiwać zasłynąć zatelefonować zatriumfować zatroszczyć zatweetować
zaufać zawahać zawalczyć zawisnąć zawitać zawyć zaśmiać zażartować zażyczyć zbaczać zbiec zbiegać zdechnąć zdołać zdrowieć zdrzemnąć zdychać zdzwonić
zdążać zdążyć zejść zelżeć zemdleć zemrzeć zerkać zeskakiwać zeskoczyć zesrać zestarzeć zeszczupleć zezwalać zezwolić zgadzać zgasnąć zginąć zgnić
zgrzeszyć zgłodnieć ziewać zjawiać zlecieć zlitować zmaleć zmartwychwstać zmierzchać zmiłować znikać zniknąć zostawać zostać zrzec zrzekać zrzędzić
zsiadać zwariować zwisać zwyknąć zżywać ćpać ćwierkać łazić łysieć ściec ściekać ślepnąć ślizgać śmiać śmierdzieć śmigać śmignąć świecić świrować
żalić żebrać żeglować żerować życzyć żyć żółknąć
`,
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
acz albeit, though (literary)
aczkolwiek although, albeit (formal)
adekwatn|-ie appropriately, in proportion (to: do) <adekwatny ~ADV:o
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agres|-ywn|-ie aggressively <agresywny ~ADV:o #|of …
aha aha, I see; oh yes
aktu|-aln|-ie currently, at present <aktualny ~ADV:o
akt|-ywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alfabetycznie alphabetically <alfabet
alleluja hallelujah; (Wesołego Alleluja!) Happy Easter!
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
amator|-sk|-o as an amateur <amatorski ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
amen amen
analogicznie similarly, by analogy
anonim|-ow|-o anonymously <anonimowy ~ADV:o #anonymous person
apsik achoo!
arogan|-ck|-o arrogantly <arogancki ~ADV:o
art|-yst|-yczn|-ie artistically <artystyczny ~ADV:o
atrakc|-yjn|-ie attractively <atrakcyjny ~ADV:o
audio audio
autentyczn|-ie genuinely, really <autentyczny ~ADV:o
automat|-yczn|-ie automatically <automatyczny ~ADV:o #automatic machine
awar|-yjn|-ie in an emergency <awaryjny ~ADV:o
ażeby so that, in order to (literary)
bacz|-n|-ie closely, watchfully <baczny ~ADV:o
bad|-awcz|-o searchingly <badawczy ~ADV:o
bajecz|-n|-ie fabulously <bajeczny ~ADV:o
banaln|-ie in a banal way; childishly (easy) <banalny ~ADV:o
bez-|apelac|-yjn|-ie beyond dispute, hands down <apelacja ~ADV:o #without|appeal|of the …|-ly
bez-|błęd|-n|-ie without a mistake <bezbłędny ~ADV:o
bezczeln|-ie brazenly, cheekily <bezczelny ~ADV:o
bez-|czyn|-n|-ie idly, without doing anything <bezczynny ~ADV:o
bez-|dyskusyj|-n|-ie indisputably <bezdyskusyjny ~ADV:o
bez-|granicz|-n|-ie boundlessly, utterly <bezgraniczny ~ADV:o
bez-|interes|-own|-ie selflessly, expecting nothing in return <bezinteresowny ~ADV:o
bez-|kar|-n|-ie with impunity <bezkarny ~ADV:o
bez-|kryt|-yczn|-ie uncritically <bezkrytyczny ~ADV:o
bez-|litoś|-n|-ie mercilessly <bezlitosny ~ADV:o
bez-|myśl|-n|-ie thoughtlessly <bezmyślny ~ADV:o
bez-|nadziej|-n|-ie hopelessly, awfully <beznadziejny ~ADV:o
bez-|piecz|-n|-ie safely, securely <bezpieczny ~ADV:o
bezpieczniej =com bezpiecznie
bezpodstawn|-ie without grounds <bezpodstawny ~ADV:o
bez-|powrot|-n|-ie irretrievably, for good ~ADV:o #without|return
bezpośredniej =com bezpośrednio
bez-|po-|średni|-o directly, immediately <bezpośredni ~ADV:o #|(faded)|middle
bez-|praw|-n|-ie unlawfully <bezprawny ~ADV:o
bez-|problem|-ow|-o without any problems <bezproblemowy ~ADV:o
bez-|płat|-n|-ie free of charge <bezpłatny ~ADV:o
bez-|sens|-own|-ie pointlessly, senselessly <bezsensowny ~ADV:o
bezskutecznie without success, in vain
bezsprzeczn|-ie indisputably <bezsprzeczny ~ADV:o
bez-|trosk|-o in a carefree way <beztroski ~ADV:o
bez-|ustan|-n|-ie incessantly, non-stop <bezustanny ~ADV:o
bez-|warunk|-ow|-o unconditionally <bezwarunkowy ~ADV:o
bez-|wstyd|-n|-ie shamelessly <bezwstydny ~ADV:o
bez-|względ|-n|-ie ruthlessly; absolutely <bezwzględny ~ADV:o
bez-|zwłocz|-n|-ie immediately, without delay (formal) <bezzwłoczny ~ADV:o
biern|-ie passively <bierny ~ADV:o
bieżąc|-o (na bieżąco) up to date, as things happen <bieżący ~ADV:o
biolog|-iczn|-ie biologically <biologiczny ~ADV:o
blad|-o pale; poorly <blady ~ADV:o
bliżej =com blisko
blond blonde, fair (of hair)
bodaj probably; if only
bodaj|-że if I’m not mistaken, probably #God grant
bohater|-sk|-o heroically <bohaterski ~ADV:o
boleś|-n|-ie painfully <bolesny ~ADV:o
bo|-sk|-o divinely; (colloquially) gorgeously <boski ~ADV:o
boso barefoot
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
cał|-o (wyjść cało) to come out unharmed <cały ~ADV:o
cel|-n|-ie accurately, on target <celny ~ADV:o #target
cel|-ow|-o on purpose, deliberately <celowy ~ADV:o
cen|-ow|-o as far as the price goes <cenowy ~ADV:o
centr|-aln|-ie centrally <centralny ~ADV:o
cham|-sk|-o rudely, like a boor <chamski ~ADV:o
chaot|-yczn|-ie chaotically <chaotyczny ~ADV:o
charytatywn|-ie for charity <charytatywny ~ADV:o
chem|-iczn|-ie chemically <chemiczny ~ADV:o
chociażby even if; at least, for example <chociaż
choler|-n|-ie damn, bloody (as in bloody good) <cholerny ~ADV:o
chronologicznie chronologically <chronologia
chuj|-ow|-o shittily, badly (vulgar) <chujowy ~ADV:o
chwil|-ow|-o for the moment, temporarily <chwilowy ~ADV:o
chętniej =com chętnie
chłodniej =com chłodno
chłod|-n|-o coolly; (it’s) chilly <chłodny ~ADV:o
ciasn|-o tightly; cramped <ciasny ~ADV:o
cich|-utk|-o very quietly <cichutki ~ADV:o
ciekaw|-ie interestingly; with interest <ciekawy ~ADV:o
ciekawiej =com ciekawie
cienk|-o thinly <cienki ~ADV:o
cieplej =com ciepło
cieplutko nice and warm; warmly (affectionate) <ciepło
cierp|-liw|-ie patiently <cierpliwy ~ADV:o
ciszej =com cicho
ciut a tad, a little bit (informal)
ciężej =com ciężko
ciężk|-o hard; heavily; seriously (ill) <ciężki ~ADV:o
co|rocz|-n|-ie every year, annually <coroczny ~ADV:o #every|year
cud|-n|-ie beautifully, wonderfully <cudny ~ADV:o
cud|-own|-ie wonderfully; miraculously <cudowny ~ADV:o
cyfr|-ow|-o digitally <cyfrowy ~ADV:o
cykl|-iczn|-ie at regular intervals <cykliczny ~ADV:o
cyniczn|-ie cynically <cyniczny ~ADV:o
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
dalec|-e (jak dalece?) how far, to what extent <daleki ~ADV:o
dalej =com daleko
darmo (za darmo) for free; (na darmo) in vain
dawniej =com dawno
definitywn|-ie definitively, for good <definitywny ~ADV:o
delikatn|-ie gently, delicately <delikatny ~ADV:o
demokrat|-yczn|-ie democratically <demokratyczny ~ADV:o
desperacko desperately
deszcz|-ow|-o rainy (of the weather) <deszczowy ~ADV:o
diametralnie completely (different)
dobitnie emphatically, forcefully
dobr|-o-|wol|-n|-ie voluntarily, of one’s own free will <dobrowolny ~ADV:o
docelowo ultimately
do-|da|-tk|-ow|-o additionally, in addition <dodatkowy ~ADV:o
do-|głęb|-n|-ie thoroughly, in depth ~ADV:o #as far as|deep
do-|jrza|-l|-e maturely <dojrzały ~ADV:o
dokoła all around
dokładn|-ie exactly, precisely; thoroughly <dokładny ~ADV:o
dokładniej =com dokładnie
domyślnie by default
doprawdy really, truly (literary)
dorośle like a grown-up <dorosły
dosadn|-ie bluntly, forcefully <dosadny ~ADV:o
do-|skon|-al|-e perfectly, very well <doskonały ~ADV:o
do-|sta|-tecz|-n|-ie sufficiently <dostateczny ~ADV:o
do-|szczęt|-n|-ie completely (destroyed) <szczątek #to the end|scraps
do-|słow|-n|-ie literally, word for word <dosłowny ~ADV:o
dotkliwie severely, painfully
do-|tych|czas so far, until now <czas #until|these|times
dotąd so far, until now; up to here
do-|ust|-n|-ie by mouth <doustny ~ADV:o
do-|wol|-n|-ie freely, as one likes <dowolny ~ADV:o
do-|żyl|-n|-ie intravenously <dożylny ~ADV:o
do-|żywot|-ni|-o for life <dożywotni ~ADV:o
dramat|-yczn|-ie dramatically <dramatyczny ~ADV:o
drastyczn|-ie drastically <drastyczny ~ADV:o
drobn|-o finely, into small pieces <drobny ~ADV:o
drożej =com drogo
duch|-ow|-o spiritually <duchowy ~ADV:o
dum|-n|-ie proudly <dumny ~ADV:o
duszn|-o stuffy, close <duszny ~ADV:o
dwukrotn|-ie twice, twofold <dwukrotny ~ADV:o
dynam|-iczn|-ie dynamically <dynamiczny ~ADV:o
dyplomat|-yczn|-ie diplomatically <dyplomatyczny ~ADV:o
dyskretn|-ie discreetly <dyskretny ~ADV:o
dziecin|-n|-ie childishly <dziecinny ~ADV:o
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
energy energy (of drinks)
entuzjast|-yczn|-ie enthusiastically <entuzjastyczny ~ADV:o
estetycz|-n|-ie aesthetically, neatly <estetyczny ~ADV:o
etniczn|-ie ethnically <etniczny ~ADV:o
ewentualnie possibly, if need be, or alternatively <ewentualny
ewidentn|-ie clearly, obviously <ewidentny ~ADV:o
extra great, super; extra (also spelt ekstra)
fajn|-ie nicely, great, cool <fajny ~ADV:o
fajniej =com fajnie
fakt|-yczn|-ie actually, in fact, indeed <faktyczny ~ADV:o
fantast|-yczn|-ie fantastically, wonderfully <fantastyczny ~ADV:o
fat|-aln|-ie terribly, disastrously <fatalny ~ADV:o
fałsz|-yw|-ie falsely; out of tune <fałszywy ~ADV:o
filozof|-iczn|-ie philosophically <filozoficzny ~ADV:o
finalnie in the end, finally
finans|-ow|-o financially <finansowy ~ADV:o
fiolet|-ow|-o in purple; purple <fioletowy ~ADV:o
fiz|-yczn|-ie physically <fizyczny ~ADV:o
form|-aln|-ie formally, officially <formalny ~ADV:o
fuj yuck
funkcjon|-aln|-ie functionally <funkcjonalny ~ADV:o
gdyż because, since, as
gdzie|-kolwiek anywhere, wherever <gdzie
gdzieniegdzie here and there
generaln|-ie generally, in general <generalny ~ADV:o
genet|-ycz|-n|-ie genetically <genetyczny ~ADV:o
geni|-aln|-ie brilliantly <genialny ~ADV:o
geo|-graf|-iczn|-ie geographically <geograficzny ~ADV:o
glob|-aln|-ie globally <globalny ~ADV:o
godn|-ie with dignity <godny ~ADV:o
godzien worthy (of: GEN) <godny
gorliw|-ie eagerly, zealously <gorliwy ~ADV:o
gorzk|-o bitterly <gorzki ~ADV:o
goręcej hotter; more warmly <gorąco
gospodar|-cz|-o economically <gospodarczy ~ADV:o #manager
gotów ready <gotowy
gośc|-in|-n|-ie as a guest; hospitably <gościnny ~ADV:o
graf|-iczn|-ie graphically <graficzny ~ADV:o
gramatycz|-n|-ie grammatically <gramatyczny ~ADV:o
gratis free, for nothing
groź|-n|-ie dangerously, menacingly <groźny ~ADV:o
grub|-o thickly; (grubo ponad) well over <gruby ~ADV:o
grunt|-own|-ie thoroughly <gruntowny ~ADV:o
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
hen far, far away (literary)
hipotet|-yczn|-ie hypothetically <hipotetyczny ~ADV:o
histor|-yczn|-ie historically <historyczny ~ADV:o
hojn|-ie generously <hojny ~ADV:o
honor|-ow|-o honourably; (as a blood donor) voluntarily <honorowy ~ADV:o
hucz|-n|-ie in grand style, with a big party <huczny ~ADV:o
hurt|-ow|-o wholesale, in bulk <hurtowy ~ADV:o
ide|-aln|-ie perfectly, ideally <idealny ~ADV:o
identyczn|-ie identically <identyczny ~ADV:o
ideolog|-iczn|-ie ideologically <ideologiczny ~ADV:o
idiot|-yczn|-ie idiotically <idiotyczny ~ADV:o
ilekroć whenever, every time (literary) <ile
impon|-ując|-o impressively <imponujący ~ADV:o
indywidualn|-ie individually <indywidualny ~ADV:o
indziej else (gdzie indziej: elsewhere)
instynkt|-own|-ie instinctively <instynktowny ~ADV:o
intelekt|-ualn|-ie intellectually <intelektualny ~ADV:o
inteligent|-n|-ie intelligently <inteligentny ~ADV:o
intens|-ywn|-ie intensively, intensely <intensywny ~ADV:o
internet|-ow|-o online <internetowy ~ADV:o
iron|-iczn|-ie ironically <ironiczny ~ADV:o
istot|-n|-ie indeed; significantly <istotny ~ADV:o
iśc|-ie truly, real (iście królewski: fit for a king) (bookish) <istny ~ADV:o
jak|-kolwiek however, no matter how; although <jak
jakoby supposedly, allegedly
jak|-oś somehow <jak
jak|-ości|-ow|-o in quality, qualitatively <jakościowy ~ADV:o
jak|-że how, how very <jak
jasn|-o clearly, brightly <jasny ~ADV:o
jawn|-ie openly, in public <jawny ~ADV:o
jaśn|-ie (jaśnie pan) his lordship (old-fashioned) <jasny ~ADV:o
jaśniej =com jasno
jednakow|-o equally, in the same way <jednakowy ~ADV:o
jednakże however, nevertheless <jednak
jedn|-o-|cześ|-n|-ie at the same time, simultaneously <jednoczesny ~ADV:o
jedn|-o-|głoś|-n|-ie unanimously <jednogłośny ~ADV:o
jedn|-o-|myśl|-n|-ie unanimously <jednomyślny ~ADV:o
jedn|-o-|raz|-ow|-o on a single occasion, in one go <jednorazowy ~ADV:o
jedn|-o-|stron|-n|-ie on one side; unilaterally <jednostronny ~ADV:o
jedn|-o-|znacz|-n|-ie unambiguously, clearly <jednoznaczny ~ADV:o
jedynie only, merely <jedyny
jejku oh my, gosh
język|-ow|-o linguistically <językowy ~ADV:o
kapitaln|-ie superbly <kapitalny ~ADV:o
kar|-n|-ie as a punishment; (odpowiadać karnie) under criminal law <karny ~ADV:o
kategoryczn|-ie categorically, firmly <kategoryczny ~ADV:o
każd|-o-|raz|-owo each time, every single time (formal) <każdy ~CMP:compound #every||time
kiedy|-kolwiek ever, at any time, whenever <kiedy
kiepsk|-o poorly, badly <kiepski ~ADV:o
kilk|-a-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
kilk|-u-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
klas|-yczn|-ie classically <klasyczny ~ADV:o
klin|-iczn|-ie clinically <kliniczny ~ADV:o
kobiec|-o in a feminine way <kobiecy ~ADV:o
kolej|-n|-o in turn, one after another <kolejny ~ADV:o
kolor|-ow|-o colourfully <kolorowy ~ADV:o
kolorystycznie as far as the colours go
komerc|-yjn|-ie commercially <komercyjny ~ADV:o
komfort|-ow|-o comfortably <komfortowy ~ADV:o
komplet|-n|-ie completely, utterly <kompletny ~ADV:o
komputer|-ow|-o by computer <komputerowy ~ADV:o
koncert|-ow|-o in concert; brilliantly <koncertowy ~ADV:o
konieczn|-ie necessarily, by all means <konieczny ~ADV:o
konkret|-n|-ie specifically, to be precise <konkretny ~ADV:o
konkretniej =com konkretnie
konno on horseback
konsekwentn|-ie consistently <konsekwentny ~ADV:o
konstytuc|-yjn|-ie constitutionally <konstytucyjny ~ADV:o
korzyst|-n|-ie favourably <korzystny ~ADV:o
kosm|-iczn|-ie (colloquially) insanely, out of this world <kosmiczny ~ADV:o
koszmar|-n|-ie dreadfully <koszmarny ~ADV:o
kreatyw|-n|-ie creatively <kreatywny ~ADV:o
krw|-aw|-o with bloodshed, bloodily <krwawy ~ADV:o #|full of …
kryt|-ycz|-n|-ie critically <krytyczny ~ADV:o
krzyw|-o crookedly, askew <krzywy ~ADV:o
krócej =com krótko
krótk|-o briefly, for a short time <krótki ~ADV:o
kultur|-aln|-ie politely, in a civilised way; culturally <kulturalny ~ADV:o
kultur|-ow|-o culturally <kulturowy ~ADV:o
kurczowo tightly, for dear life (trzymać się kurczowo) <kurcz
kurde damn, heck (mild swear word)
kurewsko bloody, damn (vulgar) <kurwa
kwita quits, even
ledwie hardly, barely
ledwo barely, hardly, only just
legaln|-ie legally <legalny ~ADV:o
lekk|-o lightly, slightly <lekki ~ADV:o
len|-iw|-ie lazily <leniwy ~ADV:o
leż|-ąc|-o (na leżąco) lying down <leżeć #lie|…-ing|-ly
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
maszyn|-ow|-o by machine <maszynowy ~ADV:o
matematycz|-n|-ie mathematically <matematyczny ~ADV:o
mater|-ialn|-ie materially, financially <materialny ~ADV:o
mechan|-iczn|-ie mechanically <mechaniczny ~ADV:o
med|-ialn|-ie in the media <medialny ~ADV:o
medycz|-n|-ie medically <medyczny ~ADV:o
mega really, super (slang)
mentaln|-ie mentally <mentalny ~ADV:o
merytoryczn|-ie in substance, factually <merytoryczny ~ADV:o
metafor|-yczn|-ie metaphorically <metaforyczny ~ADV:o
mhm mm-hm, yes
mianowicie namely, that is
miejsc|-ow|-o locally, in places <miejscowy ~ADV:o
miesięcz|-n|-ie monthly, per month <miesięczny ~ADV:o
mil|-e pleasantly; (mile widziany) welcome <miły ~ADV:o
milej =com mile
militarn|-ie militarily <militarny ~ADV:o
milutko nice and cosy (affectionate) <miło
mim|-o-|chod|-em in passing ~CMP:compound #past||walk
mimowolnie involuntarily
mini mini
minim|-aln|-ie minimally, very slightly <minimalny ~ADV:o
między-|narod|-ow|-o internationally <międzynarodowy ~ADV:o
miękk|-o softly <miękki ~ADV:o
mił|-o nicely, pleasantly; (it is) nice <miły ~ADV:o
mniam yum
mocniej =com mocno
moc|-n|-o strongly, hard, firmly <mocny ~ADV:o
mod|-n|-ie fashionably <modny ~ADV:o
mokr|-o (it’s) wet; wet <mokry ~ADV:o
momentalnie instantly
moraln|-ie morally <moralny ~ADV:o
moż|-liw|-ie as … as possible; (informal) tolerably <możliwy ~ADV:o #|(adjective)
mroź|-n|-o freezing cold (of the weather) <mroźny ~ADV:o
muz|-yczn|-ie musically <muzyczny ~ADV:o
myl|-n|-ie wrongly, mistakenly <mylny ~ADV:o
młod|-o young (as in to look young) <młody ~ADV:o
nadal still (as before)
nader extremely, most (bookish)
nad-|mier|-n|-ie excessively, too much <nadmierny ~ADV:o
nadto besides, moreover (literary)
nadzwyczaj exceptionally
nad-|z-|wycz|-aj|-n|-ie extraordinarily <nadzwyczajny
nagminn|-ie all the time, routinely (of something bad) <nagminny ~ADV:o
nag|-o naked, in the nude <nagi ~ADV:o
naiwn|-ie naively <naiwny ~ADV:o
najbezpieczniej =sup bezpiecznie
najbezpośredniej =sup bezpośrednio
najbliżej =sup blisko
najchętniej =sup chętnie
najchłodniej =sup chłodno
najciekawiej =sup ciekawie
najcieplej =sup ciepło
najciszej =sup cicho
najciężej =sup ciężko
najczęściej =sup często
najdalej =sup daleko
najdawniej =sup dawno
najdokładniej =sup dokładnie
najdrożej =sup drogo
najdłużej =sup długo
najfajniej =sup fajnie
najgorzej =sup źle
najgłośniej =sup głośno
najgłupiej =sup głupio
najgłębiej =sup głęboko
najjaśniej =sup jasno
najkonkretniej =sup konkretnie
najkrócej =sup krótko
najlepiej =sup dobrze
najlżej =sup lekko
najmilej =sup mile
naj-|mniej the least <mniej
najmocniej =sup mocno
najniżej =sup nisko
najodpowiedniej =sup odpowiednio
najpewniej =sup pewno
najpoważniej =sup poważnie
najprawdopodobniej =sup prawdopodobnie
najprościej =sup prosto
najprzyjemniej =sup przyjemnie
najprędzej =sup prędko
najpóźniej =sup późno
najrzadziej =sup rzadko
najsilniej =sup silnie
najskuteczniej =sup skutecznie
najspokojniej =sup spokojnie
najsprawniej =sup sprawnie
najszerzej =sup szeroko
najszybciej =sup szybko
najsłabiej =sup słabo
najtaniej =sup tanio
najtrudniej =sup trudno
najwcześniej =sup wcześnie
najwidoczniej =sup widocznie
najwięcej =sup dużo
najwolniej =sup wolno
najwygodniej =sup wygodnie
najwyraźniej =sup wyraźnie
najwyżej =sup wysoce
najzdrowiej =sup zdrowo
najzimniej =sup zimno
najzwyczajniej =sup zwyczajnie
najładniej =sup ładnie
najłatwiej =sup łatwo
najściślej =sup ściśle
najśmieszniej =sup śmiesznie
najświeżej =sup świeżo
namiętn|-ie passionately <namiętny ~ADV:o
naokoło all around <około
na-|przeciw opposite, towards <przeciw #on
naprzemiennie alternately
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
nazajutrz the next day (literary)
nazbyt too, overly (literary)
nałog|-ow|-o compulsively <nałogowy ~ADV:o
negat|-ywn|-ie negatively <negatywny ~ADV:o
nerw|-ow|-o nervously <nerwowy ~ADV:o
netto net, after tax
neutraln|-ie neutrally <neutralny ~ADV:o
ni nor, neither (in set phrases)
niby as if, as though; supposedly
niebawem soon, before long
nie-|bez-|piecz|-n|-ie dangerously; (it’s) dangerous <niebezpieczny ~ADV:o
niebie|-sk|-o in blue; blue <niebieski ~ADV:o
nie-|by|-wa|-le exceptionally, unusually <niebywały ~ADV:o #not|be|now and then
nie-|chc|-ący by accident, without meaning to <chcieć ~PART:acy #not|want|…-ing
nie-|chyb|-n|-ie certainly, without fail (bookish) <niechybny ~ADV:o
nie-|chęt|-n|-ie reluctantly <niechętny ~ADV:o
nie-|cierp|-liw|-ie impatiently <niecierpliwy ~ADV:o
nie-|częst|-o not often <często ~ADJ:neg
nie-|dawn|-o recently, not long ago <dawno
nie-|dba|-l|-e carelessly, sloppily <niedbały ~ADV:o
nie-|dobrz|-e badly, not well; (to feel) sick <dobrze ~ADJ:neg
nie-|dokładn|-ie inaccurately <niedokładny ~ADV:o
nie-|do-|sta|-tecz|-n|-ie insufficiently, not enough <niedostateczny ~ADV:o
nie-|duż|-o not much, not many <dużo
nie-|fajn|-ie not nice, not cool (informal) <niefajny ~ADV:o
nie-|fortun|-n|-ie unfortunately, awkwardly <niefortunny ~ADV:o
nie-|gdy|-ś once, formerly <gdy #some|when
nie-|grzeczn|-ie rudely, impolitely <niegrzeczny ~ADV:o
nie-|jak|-o as it were #some|how
nie-|jasn|-o unclearly, vaguely <niejasny ~ADV:o
niejednokrotn|-ie more than once, repeatedly <niejednokrotny ~ADV:o
nie-|kiedy sometimes, at times <kiedy #some
nie-|komfort|-ow|-o uncomfortably, awkwardly <komfortowy ~ADV:o
nie-|konieczn|-ie not necessarily <koniecznie ~ADJ:neg
nie-|korzyst|-n|-ie unfavourably <niekorzystny ~ADV:o
nie-|leg|-aln|-ie illegally <nielegalny ~ADV:o
niemal almost, nearly
niemalże almost, nearly <niemal
nie-|mał|-o quite a lot <mało
nie-|mil|-e unpleasantly <niemiły ~ADV:o #|nice
nie-|mił|-o unpleasantly <niemiły ~ADV:o
nie-|miłosier|-n|-ie mercilessly, terribly <miłosierny ~ADV:o
niemniej nevertheless, even so <mniej
nie-|moż|-liw|-ie impossibly, terribly <niemożliwy ~ADV:o
nie-|natur|-aln|-ie unnaturally <naturalny ~ADV:o
nieoczekiwan|-ie unexpectedly <nieoczekiwany ~ADV:o
nie-|odpowied|-ni|-o inappropriately <nieodpowiedni ~ADV:o
nie-|od-|wrac|-aln|-ie irreversibly <nieodwracalny ~ADV:o
nie-|oficj|-aln|-ie unofficially <nieoficjalny ~ADV:o
nieopodal nearby
nie-|ostrożn|-ie carelessly <nieostrożny ~ADV:o
nie-|pewn|-ie uncertainly, hesitantly <niepewny ~ADV:o
niepokojąco worryingly <niepokoić
nie-|po-|praw|-n|-ie incorrectly <niepoprawny ~ADV:o
niepostrzeżenie unnoticed <postrzec
nie-|po-|trzeb|-n|-ie unnecessarily, needlessly <niepotrzebny ~ADV:o
nieprawdaż isn’t it?, don’t you think? (old-fashioned)
nie-|prawd|-o-|podob|-n|-ie incredibly <nieprawdopodobny ~ADV:o
nieprzerwan|-ie without a break <nieprzerwany ~ADV:o
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|przy-|pad|-k|-ow|-o not by accident <nieprzypadkowy ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
nie-|roze-|rw|-aln|-ie inseparably <nierozerwalny ~ADV:o
nie-|ruch|-om|-o motionlessly, without moving <nieruchomy ~ADV:o
nie-|rzadk|-o quite often, not seldom <rzadko
nie-|równ|-o unevenly <nierówny ~ADV:o
niesamowic|-ie incredibly, amazingly <niesamowity ~ADV:o
nieskończenie infinitely
nie-|specj|-aln|-ie not particularly <specjalnie ~ADJ:neg
niespełna less than, not quite
nie-|spodziew|-an|-ie unexpectedly <niespodziewany ~ADV:o
nie-|spokoj|-n|-ie restlessly, uneasily <niespokojny ~ADV:o
nie-|sprawiedliw|-ie unfairly, unjustly <niesprawiedliwy ~ADV:o
nieswojo ill at ease, uncomfortable
nie-|szczegól|-n|-ie not particularly <szczególnie ~ADJ:neg
nie-|szczęśliw|-ie unhappily; unfortunately <nieszczęśliwy ~ADV:o
nie-|słuszn|-ie wrongly, unjustly <niesłuszny ~ADV:o
niesłychanie incredibly, extremely
nie-|trudn|-o not hard, easy <trudny ~ADV:o
nie-|typ|-ow|-o unusually <nietypowy ~ADV:o
nie-|u-|chron|-n|-ie inevitably <nieuchronny ~ADV:o
nieudoln|-ie ineptly, clumsily <nieudolny ~ADV:o
nie-|u-|myśl|-n|-ie unintentionally <nieumyślny ~ADV:o
nieustann|-ie constantly, continually <nieustanny ~ADV:o
nie-|wart not worth (GEN) ~ADJ:neg #not|worth
nie-|wiary|god|-n|-ie incredibly <wiarygodny ~ADV:o
nie-|win|-n|-ie innocently <niewinny ~ADV:o
nie-|wygod|-n|-ie uncomfortably <niewygodny ~ADV:o
niewyobrażaln|-ie unimaginably <niewyobrażalny ~ADV:o
nie-|wyraź|-n|-ie unclearly, indistinctly <niewyraźny ~ADV:o
niewystarczająco not enough, insufficiently
nie-|wątp|-liw|-ie undoubtedly <niewątpliwy ~ADV:o
nie-|właściw|-ie wrongly, improperly <niewłaściwy ~ADV:o
nie-|zależ|-n|-ie independently; regardless (of: od) <niezależny ~ADV:o
niezaprzeczaln|-ie undeniably <niezaprzeczalny ~ADV:o
nie-|zbyt not very, not too <zbyt #not
nie-|zdrow|-o unhealthily <niezdrowy ~ADV:o
nie-|z-|god|-n|-ie (z) contrary to, not in line with <niezgodny ~ADV:o
nie-|z-|mien|-n|-ie invariably <niezmienny ~ADV:o
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o #|||-able
nieznacznie slightly
nie-|zręczn|-ie awkwardly <niezręczny ~ADV:o
nie-|zupełn|-ie not quite <zupełny ~ADV:o
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|ładn|-ie not nicely; that is not nice <ładny ~ADV:o
nie-|łatw|-o not easy; not easily <niełatwy ~ADV:o
nie-|śmiał|-o shyly <nieśmiały ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nikąd (donikąd) nowhere; (znikąd) from nowhere <nigdzie
nisk|-o low, low down <niski ~ADV:o #low
niżej =com nisko
norm|-aln|-ie normally, as usual <normalny ~ADV:o
notorycznie habitually, persistently
now|-o newly <nowy ~ADV:o
now|-o-|cześ|-n|-ie in a modern way <nowoczesny ~ADV:o
nud|-n|-o boringly; (it’s) boring <nudny ~ADV:o
obc|-o strange, like a stranger <obcy ~ADV:o
obecn|-ie currently, at present <obecny ~ADV:o
obfic|-ie abundantly <obfity ~ADV:o
obiec|-ując|-o promisingly <obiecujący ~ADV:o
obiekt|-ywn|-ie objectively <obiektywny ~ADV:o
obojętn|-ie indifferently; no matter (who, what) <obojętny ~ADV:o
obo-|wiąz|-k|-ow|-o obligatorily, without fail <obowiązkowy ~ADV:o #||thing
ob-|raź|-liw|-ie offensively <obraźliwy ~ADV:o #(faded)|strike
obrzyd|-liw|-ie disgustingly <obrzydliwy ~ADV:o
obses|-yjn|-ie obsessively <obsesyjny ~ADV:o
obszern|-ie at length, extensively <obszerny ~ADV:o
obu|stron|-n|-ie on both sides <obustronny ~ADV:o
och oh
ochocz|-o eagerly, willingly <ochota
od-|dziel|-n|-ie separately <oddzielny ~ADV:o
od-|gór|-n|-ie from above, top-down <odgórny ~ADV:o
odkąd since, ever since, since when
odlegl|-e distantly, far away <odległy ~ADV:o
od-|mien|-n|-ie differently <odmienny ~ADV:o
odpowiedniej =com odpowiednio
odpowied|-ni|-o appropriately, accordingly; respectively <odpowiedni ~ADV:o
od-|po-|wiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
od-|ruch|-ow|-o instinctively, without thinking <odruchowy ~ADV:o
odrębn|-ie separately <odrębny ~ADV:o
od-|ręcz|-n|-ie by hand <odręczny ~ADV:o
od-|tąd from now on, since then #from|here
od-|waż|-n|-ie bravely, boldly <odważny ~ADV:o #|dare
od-|wrot|-n|-ie the other way round, conversely <odwrotny ~ADV:o
offline offline
oficj|-aln|-ie officially <oficjalny ~ADV:o
ogrom|-n|-ie enormously, hugely, immensely <ogromny ~ADV:o
ogól|-n|-ie generally, in general <ogólny ~ADV:o
oho oh, aha
okazjonalnie occasionally
okaz|-yjn|-ie occasionally; at a bargain price <okazyjny ~ADV:o
okej OK, fine
okrakiem astride
okres|-ow|-o periodically, from time to time <okresowy ~ADV:o
okropn|-ie terribly, awfully <okropny ~ADV:o
okrutn|-ie cruelly <okrutny ~ADV:o
o-|krąg|-ł|-o roundly; (na okrągło) round the clock <okrągły ~ADV:o
omal nearly, almost
online online
opacznie wrongly (as in to misunderstand)
opcjon|-aln|-ie optionally <opcjonalny ~ADV:o
operac|-yjn|-ie surgically; operationally <operacyjny ~ADV:o
optycz|-n|-ie optically, visually <optyczny ~ADV:o
optym|-ist|-yczn|-ie optimistically <optymistyczny ~ADV:o
organ|-iczn|-ie organically <organiczny ~ADV:o
organizac|-yjn|-ie in terms of organisation <organizacyjny ~ADV:o
orygin|-aln|-ie in an original way; originally <oryginalny ~ADV:o
osob|-iśc|-ie personally, in person <osobisty ~ADV:o #|of …
ostatecz|-n|-ie finally, in the end, ultimately <ostateczny ~ADV:o #the last
ostatni|-o recently, lately; last time <ostatni ~ADV:o
ostentacyjnie ostentatiously, pointedly
ostr|-o sharply, harshly <ostry ~ADV:o
ostrożn|-ie carefully <ostrożny ~ADV:o
oto here is, here are
otwar|-c|-ie openly, frankly; (noun) opening <otwarty ~ADV:o
otóż well, now, you see <oto
owak (tak czy owak) either way, one way or another
owszem yes, certainly, indeed
pa bye! (informal)
pan|-iczn|-ie in a panic; (panicznie się bać) to be terrified <paniczny ~ADV:o
paradoksalnie paradoxically
paskudn|-ie nastily, horribly <paskudny ~ADV:o
patriot|-yczn|-ie patriotically <patriotyczny ~ADV:o
perfekc|-yjn|-ie perfectly <perfekcyjny ~ADV:o
permanentn|-ie permanently <permanentny ~ADV:o
person|-aln|-ie personally, by name <personalny ~ADV:o
pewniej =com pewno
pewn|-o probably, no doubt; (na pewno) certainly <pewny ~ADV:o
pełn|-o plenty, lots (of); full <pełny ~ADV:o
pieczołowicie with great care
piekiel|-n|-ie hellishly, terribly <piekielny ~ADV:o
pierwot|-n|-ie originally <pierwotny ~ADV:o
piesz|-o on foot <pieszy ~ADV:o
piln|-ie urgently; diligently <pilny ~ADV:o
pion|-ow|-o vertically <pionowy ~ADV:o
pis|-em|-n|-ie in writing <pisemny ~ADV:o
piękn|-ie beautifully <piękny ~ADV:o
plan|-ow|-o as planned, on schedule <planowy ~ADV:o
pobieżn|-ie cursorily, at a glance <pobieżny ~ADV:o
pochmurno cloudy, overcast
pochopn|-ie rashly, hastily <pochopny ~ADV:o
po-|czą|-t|-k|-ow|-o initially, at first <początkowy ~ADV:o
po-|czą|-wszy (od) starting (from) <począć #(faded)|begin|having …-ed
podejrz|-an|-ie suspiciously, oddly <podejrzany ~ADV:o
podejrz|-liw|-ie suspiciously, with mistrust <podejrzliwy ~ADV:o #suspect
podle vilely, badly <podły
podobn|-ie similarly, likewise <podobny ~ADV:o
pod-|stęp|-n|-ie by trickery, slyly <podstępny ~ADV:o
po-|dwój|-n|-ie doubly, twice over <podwójny ~ADV:o
pod-|świadom|-ie subconsciously <podświadomy ~ADV:o
po-|gard|-liw|-ie contemptuously <pogardliwy ~ADV:o
pogod|-n|-ie cheerfully; fine (of the weather) <pogodny ~ADV:o
po-|jedyn|-cz|-o one at a time, singly <pojedynczy ~ADV:o
pokoj|-ow|-o peacefully <pokojowy ~ADV:o #peace
pokor|-n|-ie humbly <pokorny ~ADV:o
pokrótce briefly
polit|-yczn|-ie politically <polityczny ~ADV:o
pomału slowly, bit by bit
po-|myśl|-n|-ie successfully, favourably <pomyślny ~ADV:o
ponadto moreover, furthermore, besides <ponad
poniekąd in a way
po-|now|-n|-ie again, once more <ponowny ~ADV:o
ponoć supposedly, reportedly
ponur|-o gloomily <ponury ~ADV:o
po-|praw|-n|-ie correctly <poprawny ~ADV:o
po-|przed|-ni|-o previously, before <poprzedni ~ADV:o
popul|-arn|-ie popularly, commonly <popularny ~ADV:o
porno porn, pornographic
po-|rząd|-n|-ie properly, thoroughly; tidily <porządny ~ADV:o #along|row
po-|spiesz|-n|-ie hurriedly <pospieszny ~ADV:o
po-|słusz|-n|-ie obediently <posłuszny ~ADV:o
po-|taj|-em|-n|-ie in secret <potajemny ~ADV:o #(faded)|secret
potencjal|-n|-ie potentially <potencjalny ~ADV:o
po-|tocz|-n|-ie colloquially <potoczny ~ADV:o
potwor|-n|-ie terribly, monstrously <potworny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej =com poważnie
powierzchown|-ie superficially <powierzchowny ~ADV:o
powolutku nice and slowly (affectionate) <powoli
po-|wszech|-n|-ie commonly, widely, universally <powszechny ~ADV:o
powtór|-n|-ie again, a second time <powtórny ~ADV:o
poziom|-o horizontally; across (in a crossword) <poziomy ~ADV:o
pozorn|-ie seemingly, apparently <pozorny ~ADV:o
pozytywn|-ie positively <pozytywny ~ADV:o
połu|dni|-ow|-o south- (as in south-eastern) <południowy ~ADV:o
po-|śmiert|-n|-ie posthumously <pośmiertny ~ADV:o
po-|śpiesz|-n|-ie hurriedly <pośpieszny ~ADV:o
po-|średni|-o indirectly <pośredni ~ADV:o #(faded)|middle
po-|środk|-u in the middle <środek #in|middle
prakt|-yczn|-ie practically, virtually; in practice <praktyczny ~ADV:o
prawd|-o-|podob|-n|-ie probably <prawdopodobny ~ADV:o
praw|-dz|-iw|-ie truly, genuinely <prawdziwy ~ADV:o
prawidłow|-o correctly, properly <prawidłowy ~ADV:o
praw|-n|-ie legally <prawny ~ADV:o #law
praw|-o-|moc|-n|-ie with legal force, by a final judgment <prawomocny ~ADV:o
precyz|-yjn|-ie precisely <precyzyjny ~ADV:o
precz away!, be off!; (precz z) down with
procent|-ow|-o in percentage terms <procentowy ~ADV:o
profesjon|-aln|-ie professionally <profesjonalny ~ADV:o
profilaktycz|-n|-ie as a preventive measure <profilaktyczny ~ADV:o
program|-ow|-o as a matter of principle <programowy ~ADV:o
proporcjon|-aln|-ie proportionally <proporcjonalny ~ADV:o
prost|-o-|pad|-l|-e at right angles <prostopadły ~ADV:o
prościej =com prosto
prywatn|-ie privately, in private <prywatny ~ADV:o
przeciw|-n|-ie on the contrary; the opposite way <przeciwny ~ADV:o
przeciętn|-ie on average; in a mediocre way <przeciętny ~ADV:o
przed-|tem before, earlier, previously <przed #before|that
przed-|wcześnie too early, prematurely #before|early
prze-|jś|-ci|-ow|-o temporarily, for a while <przejściowy ~ADV:o
przekonująco convincingly <przekonywać
prze-|mysł|-ow|-o industrially <przemysłowy ~ADV:o
przenigdy never ever
prze-|piękn|-ie gorgeously, very beautifully <przepiękny ~ADV:o
przeraźliwie terribly, piercingly
przeraż|-ając|-o terrifyingly, frighteningly <przerażający ~ADV:o
prze-|sad|-n|-ie excessively, too <przesadny ~ADV:o #too much|plant|of …|-ly
przy-|chyl|-n|-ie favourably <przychylny ~ADV:o
przyjaźn|-ie in a friendly way <przyjazny ~ADV:o
przy-|jem|-n|-ie pleasantly, nicely <przyjemny ~ADV:o
przyjemniej =com przyjemnie
przykr|-o sad, sorry (przykro mi: I’m sorry) <przykry ~ADV:o
przy-|kład|-ow|-o for example, for instance <przykładowy ~ADV:o
przy-|mus|-ow|-o forcibly, under compulsion <przymusowy ~ADV:o #to|have to
przynajmniej at least <najmniej
przy-|pad|-k|-ow|-o by chance, accidentally <przypadkowy ~ADV:o #||thing
przy-|puszcz|-aln|-ie presumably <przypuszczalny ~ADV:o #to|let|-able
przystoi it is fitting (nie przystoi: it isn’t proper)
przyzwoic|-ie decently <przyzwoity ~ADV:o
próżn|-o in vain (literary) <próżny ~ADV:o
prędk|-o quickly, fast, soon <prędki ~ADV:o
prędzej =com prędko
pręż|-n|-ie vigorously, dynamically <prężny ~ADV:o
psych|-iczn|-ie mentally, psychologically <psychiczny ~ADV:o
psycho|-log|-iczn|-ie psychologically <psychologiczny ~ADV:o
publ|-iczn|-ie publicly, in public <publiczny ~ADV:o
punktualn|-ie on time, punctually <punktualny ~ADV:o
pust|-o empty; (it’s) empty <pusty ~ADV:o
pysz|-n|-ie deliciously <pyszny ~ADV:o
póki as long as, while; (nie) until
póty so long, until then (póki … póty)
pół|noc|-n|-o north- (as in north-eastern) <północny ~ADV:o
płask|-o flat <płaski ~ADV:o
płyn|-n|-ie fluently, smoothly <płynny ~ADV:o
płytk|-o not deep, shallow <płytki ~ADV:o
racjonaln|-ie rationally <racjonalny ~ADV:o
rad glad (bookish; a woman is rada, several people radzi)
rad|-oś|-n|-ie joyfully, happily <radosny ~ADV:o
radykaln|-ie radically <radykalny ~ADV:o
raptem all of a sudden; no more than, only
rażąc|-o glaringly, grossly <razić
realist|-yczn|-ie realistically <realistyczny ~ADV:o
realn|-ie realistically; in real terms <realny ~ADV:o
region|-aln|-ie regionally <regionalny ~ADV:o
regul|-arn|-ie regularly <regularny ~ADV:o
rekord|-ow|-o record-breakingly <rekordowy ~ADV:o
relatywn|-ie relatively <relatywny ~ADV:o
relig|-ijn|-ie religiously <religijny ~ADV:o
retro retro
rewelac|-yjn|-ie brilliantly, superbly <rewelacyjny ~ADV:o
rocz|-n|-ie yearly, annually, per year <roczny ~ADV:o
rodz|-in|-n|-ie as a family, with the family <rodzinny ~ADV:o
rok|rocz|-n|-ie year after year <rok ~CMP:compound #year|year|of …|-ly
romant|-yczn|-ie romantically <romantyczny ~ADV:o
rozpacz|-liw|-ie desperately <rozpaczliwy ~ADV:o
rozsąd|-n|-ie sensibly, reasonably <rozsądny ~ADV:o
rychło soon, quickly (old-fashioned)
rzadziej =com rzadko
rzecz|-ow|-o in a matter-of-fact way, to the point <rzeczowy ~ADV:o
rzeczyw|-iśc|-ie really, indeed, actually <rzeczywisty ~ADV:o #|(adjective)
rzek|-om|-o allegedly, supposedly <rzekomy ~ADV:o
rzeteln|-ie reliably, conscientiously <rzetelny ~ADV:o
równ|-ie equally, just as <równy ~ADV:o
równ|-o evenly, exactly <równy ~ADV:o
równ|-o-|cześ|-n|-ie at the same time, simultaneously <równoczesny ~ADV:o
równolegl|-e in parallel, side by side <równoległy ~ADV:o
równ|-o-|mier|-n|-ie evenly <równomierny ~ADV:o
różn|-ie differently, in various ways <różny ~ADV:o
róż|-ow|-o in pink; rosy <różowy ~ADV:o
sam|-o-|dziel|-n|-ie independently, on one’s own <samodzielny ~ADV:o
samoistn|-ie by itself, spontaneously <samoistny ~ADV:o
samot|-n|-ie alone, on one’s own <samotny ~ADV:o
sarkastyczn|-ie sarcastically <sarkastyczny ~ADV:o
sceptyczn|-ie sceptically <sceptyczny ~ADV:o
seks|-own|-ie in a sexy way <seksowny ~ADV:o
seks|-ualn|-ie sexually <seksualny ~ADV:o
selektywn|-ie selectively <selektywny ~ADV:o
sens|-own|-ie sensibly <sensowny ~ADV:o
serdecz|-n|-ie warmly, cordially, heartily <serdeczny ~ADV:o
ser|-yjn|-ie in series, serially <seryjny ~ADV:o
sezon|-ow|-o seasonally <sezonowy ~ADV:o
siak (tak czy siak) either way, anyway
siedz|-ąc|-o (na siedząco) sitting down <siedzieć #sit|…-ing|-ly
siema (slang) hi <mieć
sil|-n|-ie strongly <silny ~ADV:o
silniej =com silnie
skoro since, given that; as soon as
s-|kraj|-n|-ie extremely <skrajny ~ADV:o
skromn|-ie modestly <skromny ~ADV:o
skrupulatn|-ie meticulously <skrupulatny ~ADV:o
skrzętnie busily, carefully
skutecz|-n|-ie effectively, successfully <skuteczny ~ADV:o
skuteczniej =com skutecznie
skądinąd from other sources; otherwise (bookish) <skąd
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
spontaniczn|-ie spontaneously <spontaniczny ~ADV:o
sporadyczn|-ie occasionally, sporadically <sporadyczny ~ADV:o
spor|-o quite a lot, a good deal <spory ~ADV:o
sport|-ow|-o in a sporty way, casually <sportowy ~ADV:o
społeczn|-ie socially <społeczny ~ADV:o
społem together (old-fashioned)
sprawiedliw|-ie justly, fairly <sprawiedliwy ~ADV:o
s-|praw|-n|-ie efficiently, smoothly <sprawny ~ADV:o
sprawniej =com sprawnie
spryt|-n|-ie cleverly <sprytny ~ADV:o
stabiln|-ie stably, steadily <stabilny ~ADV:o
stacjonarn|-ie in person, on site (not online) <stacjonarny ~ADV:o
sta|-l|-e constantly, all the time <stały ~ADV:o
standard|-ow|-o as standard, usually <standardowy ~ADV:o
stanowcz|-o firmly, decidedly <stanowczy ~ADV:o
staran|-n|-ie carefully, neatly <staranny ~ADV:o
star|-o old (as in look old) <stary ~ADV:o
statystycz|-n|-ie statistically, on average <statystyczny ~ADV:o
stoj|-ąc|-o (na stojąco) standing up <stać #stand|…-ing|-ly
stokroć a hundred times (literary) <sto
stopni|-ow|-o gradually <stopniowy ~ADV:o
stos|-own|-ie suitably; in accordance (with: do) <stosowny ~ADV:o
stosunk|-ow|-o relatively, comparatively <stosunek #relation|of …
strasz|-liw|-ie terribly, dreadfully <straszliwy ~ADV:o
strasz|-n|-ie terribly, awfully <straszny ~ADV:o
strateg|-iczn|-ie strategically <strategiczny ~ADV:o
stricte strictly (bookish)
strom|-o steeply <stromy ~ADV:o
styl|-ow|-o stylishly <stylowy ~ADV:o
subiektywn|-ie subjectively <subiektywny ~ADV:o
subteln|-ie subtly <subtelny ~ADV:o
such|-o dryly; (it’s) dry <suchy ~ADV:o
sukcesywnie gradually, bit by bit (bookish)
super super, great (informal)
surow|-o severely, strictly <surowy ~ADV:o #strict
swobod|-n|-ie freely, at ease <swobodny ~ADV:o
symbol|-iczn|-ie symbolically <symboliczny ~ADV:o
sympat|-yczn|-ie pleasantly, nicely <sympatyczny ~ADV:o
systemat|-yczn|-ie systematically, regularly <systematyczny ~ADV:o
szacunk|-ow|-o roughly, by estimate <szacunkowy ~ADV:o #estimate|of …|-ly
szar|-o in grey; grey <szary ~ADV:o
szczegól|-n|-ie especially, particularly <szczególny ~ADV:o
szczegół|-ow|-o in detail <szczegółowy ~ADV:o
szczeln|-ie tightly, hermetically <szczelny ~ADV:o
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
sło|-n|-o (słono płacić) to pay through the nose <słony ~ADV:o
słow|-n|-ie verbally; in words <słowny ~ADV:o
słuszn|-ie rightly, correctly <słuszny ~ADV:o
służ|-b|-ow|-o on business, officially <służbowy ~ADV:o #serve
tajemn|-icz|-o mysteriously <tajemniczy ~ADV:o
taktycz|-n|-ie tactically <taktyczny ~ADV:o
tamtędy that way
tamże in the same place; ibid. <tam
taniej =com tanio
tani|-o cheaply, cheap <tani ~ADV:o
techn|-iczn|-ie technically <techniczny ~ADV:o
technolog|-iczn|-ie technologically <technologiczny ~ADV:o
telefon|-iczn|-ie by phone <telefoniczny ~ADV:o
tematycznie by subject
teoret|-yczn|-ie theoretically, in theory <teoretyczny ~ADV:o
terytori|-aln|-ie territorially <terytorialny ~ADV:o
totaln|-ie totally, completely <totalny ~ADV:o
toteż and so, which is why
towarzy|-sk|-o socially <towarzyski ~ADV:o
tradyc|-yjn|-ie traditionally, as usual <tradycyjny ~ADV:o
traf|-n|-ie aptly, accurately <trafny ~ADV:o
trag|-iczn|-ie tragically <tragiczny ~ADV:o
troszeczkę a tiny bit
trudniej =com trudno
trudn|-o hard, difficult; too bad, never mind <trudny ~ADV:o
trwa|-l|-e permanently, durably <trwały ~ADV:o
trzeźw|-o soberly <trzeźwy ~ADV:o
trzy|krot|-n|-ie three times, threefold <trzy ~CMP:compound #three|times
tudzież as well as (literary)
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
tęsknie longingly
tłoczno (it’s) crowded <tłum
tłum|-n|-ie in crowds <tłumny ~ADV:o
u-|czc|-iw|-ie honestly, fairly <uczciwy ~ADV:o
uff phew
u-|jem|-n|-ie negatively <ujemny ~ADV:o
u-|miarkow|-an|-ie moderately; (as a noun) moderation <umiarkowany ~ADV:o
umiejęt|-n|-ie skilfully <umiejętny ~ADV:o
u-|mysł|-ow|-o mentally, intellectually <umysłowy ~ADV:o
umyślnie on purpose
uparcie stubbornly, persistently <uparty
u-|porcz|-yw|-ie persistently <uporczywy ~ADV:o
u-|przed|-ni|-o previously <uprzedni ~ADV:o
uprzejm|-ie kindly, politely <uprzejmy ~ADV:o
ups oops
urocz|-o charmingly <uroczy ~ADV:o
uroczyśc|-ie solemnly, ceremonially <uroczysty ~ADV:o
urzęd|-ow|-o officially <urzędowy ~ADV:o
u-|sil|-n|-ie hard, insistently <usilny ~ADV:o
u-|staw|-ow|-o by law <ustawowy ~ADV:o
ust|-n|-ie orally, by word of mouth <ustny ~ADV:o
u-|waż|-n|-ie carefully, attentively <uważny ~ADV:o
video video
warunk|-ow|-o conditionally, on probation <warunkowy ~ADV:o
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
wietrz|-n|-ie windy (of the weather) <wietrzny ~ADV:o
wilgot|-n|-o damp, humid <wilgotny ~ADV:o
winien owing (jestem ci winien: I owe you); guilty, to blame
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
wkoło all around, round and round <koło
wnet soon, presently (old-fashioned)
wokoło all around <koło
wolniej =com wolno
won get out! (rude)
wow wow
wpierw first (literary)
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
wszerz across, widthwise; (wzdłuż i wszerz) the length and breadth of <szeroki
wtem suddenly, all at once (literary)
wy-|bit|-n|-ie outstandingly, distinctly <wybitny ~ADV:o
wy-|biór|-cz|-o selectively <wybiórczy ~ADV:o
wy-|bor|-n|-ie splendidly, deliciously <wyborny ~ADV:o
wy-|daj|-n|-ie efficiently, productively <wydajny ~ADV:o
wygod|-n|-ie comfortably, conveniently <wygodny ~ADV:o
wygodniej =com wygodnie
wy-|ją|-t|-k|-ow|-o exceptionally, unusually <wyjątkowy ~ADV:o
wyraź|-n|-ie clearly, distinctly <wyraźny ~ADV:o
wyraźniej =com wyraźnie
wysoc|-e highly <wysoki ~ADV:o #high
wysok|-o high, highly <wysoki ~ADV:o #high
wy-|starcz|-ając|-o enough, sufficiently <wystarczający ~ADV:o
wyśmienic|-ie excellently, superbly <wyśmienity ~ADV:o
wyżej =com wysoce
wzajemn|-ie mutually, each other, one another <wzajemny ~ADV:o
względ|-n|-ie relatively; alternatively, or <względny ~ADV:o
wzwyż upwards; (skok wzwyż) high jump
w-|ów|czas then, at that time <czas #in|that|time
wąsk|-o narrowly <wąski ~ADV:o
własn|-o-|ręcz|-n|-ie with one’s own hands <własnoręczny ~ADV:o
właściw|-ie actually, in fact; properly <właściwy ~ADV:o
w-|łącz|-n|-ie inclusive; including (with: z) <włączyć #||of …
wściek|-l|-e furiously; terribly <wściekły ~ADV:o
za-|baw|-n|-ie in a funny way <zabawny ~ADV:o
zaciekl|-e fiercely <zaciekły ~ADV:o
zadość (zadość uczynić) to satisfy, to meet (a demand) (formal) <dość
za-|dziwi|-ając|-o amazingly, surprisingly <zadziwiający ~ADV:o #make|surprise|…-ing
zaiste indeed, verily (old-fashioned)
zajebiśc|-ie fucking great (vulgar, very common in slang) <zajebisty ~ADV:o
zaledwie only, merely, barely; no sooner <ledwie
zależ|-n|-ie (od) depending on <zależny ~ADV:o
za-|mien|-n|-ie interchangeably <zamienny ~ADV:o
zanadto too much, unduly
zapewne probably, no doubt <pewny
zarazem at the same time, also <razem
zarówno both … and … (with: jak i) <równo
za-|sad|-nicz|-o basically, in principle, generally <zasadniczy ~ADV:o
za-|skak|-ując|-o surprisingly <zaskakujący ~ADV:o
zawczasu in good time, beforehand
za-|wod|-ow|-o professionally, for a living <zawodowy ~ADV:o
za-|wzięc|-ie doggedly, fiercely <zawziąć
zaś whereas, while; and
z-|bior|-ow|-o collectively <zbiorowy ~ADV:o
zbroj|-n|-ie by force of arms <zbrojny ~ADV:o #arms, gear
zbyt|-ni|-o too much, excessively <zbytni ~ADV:o
z-|dal|-n|-ie remotely <zdalny ~ADV:o
zdecydowanie definitely, by far
zdrowiej =com zdrowo
zdrow|-o healthily, soundly <zdrowy ~ADV:o
zewnętrz|-n|-ie externally, outwardly <zewnętrzny ~ADV:o
z-|god|-n|-ie in accordance (with: z); in harmony <zgodny ~ADV:o
zgrabn|-ie neatly, deftly <zgrabny ~ADV:o
zielon|-o in green; green <zielony ~ADV:o
zimniej =com zimno
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o #mean
znaj|-om|-o familiarly <znajomy ~ADV:o
znakomic|-ie superbly, excellently <znakomity ~ADV:o
znienacka out of the blue, all of a sudden
z-|ni-|kąd from nowhere #from|no|where
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zręczn|-ie skilfully, deftly <zręczny ~ADV:o
zwięźle concisely <zwięzły
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
zwyczajowo customarily, by custom <zwyczaj
zwłaszcza especially, particularly
zł|-oś|-liw|-ie maliciously, spitefully <złośliwy ~ADV:o
ów|cześ|-n|-ie at that time <ówczesny ~ADV:o
ładniej =com ładnie
łagodn|-ie gently, mildly <łagodny ~ADV:o
łapczywie greedily
łask|-aw|-ie kindly, graciously <łaskawy ~ADV:o
łatwiej =com łatwo
ś-|ciś|-l|-e strictly, closely, precisely <ścisły ~ADV:o
ściślej =com ściśle
ślep|-o blindly <ślepy ~ADV:o
śliczn|-ie beautifully, prettily <śliczny ~ADV:o
ślisk|-o slippery (underfoot) <śliski ~ADV:o
śmiał|-o boldly; go ahead! <śmiały ~ADV:o
śmiert|-eln|-ie fatally, deadly, mortally <śmiertelny ~ADV:o
śmiesz|-n|-ie comically, ridiculously <śmieszny ~ADV:o
śmieszniej =com śmiesznie
śpiew|-ając|-o with flying colours, easily (informal); singing <śpiewać #sing|…-ing|-ly
średni|-o on average; moderately, so-so <średni ~ADV:o
świadom aware (of: GEN) <świadomy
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
  wedle: { GEN: "according to; by (old-fashioned)" },
  wskutek: { GEN: "as a result of, because of" },
  zewnątrz: { GEN: "outside (in: na zewnątrz, z zewnątrz)" },
},
});

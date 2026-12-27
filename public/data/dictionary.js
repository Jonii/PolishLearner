/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 14564 more common words, and tables for
   the 1666 family words that had none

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
   families   word, pattern number, place in the order of all words, in
              hundreds; the meaning is in the family
   rare       the site's own words that are not common, and their place
   verbs      participles for the site's own verbs
   alone      verbs without a passive participle: nothing is done to anything
   little     words that never change, written the same way
   ═══════════════════════════════════════════════════════════════ */

PL.dictionary({
patterns: `
a|y i
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nf|a|a i i ę ą i o|e i om e ami ach e
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
a|ki cy
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
a|y i iejszy
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
a|y y
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
a|ony eni
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nm1|0|0 a owi a em u u|e y om y ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nf|a|a i i ę ą i o|
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
a|ty ci
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
a|y i szy
a|ły li
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
a|i i
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nn|um|um um um um um um um|a ów om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
nn|o|o a u o iem u o|a 0 om a ami ach a
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm3|0|0 u owi 0 em u u|e i om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
a|sty ści
nn|e|e a u e em u e|a 0 om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em u u|e i om i ami ach e
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
npt|y||y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nf|a|a i i ę ą i o|e 0/i om e ami ach e
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nf|0|0 y y 0 ą y y|e y om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
npt|y||y 0 om y ami ach y
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nn|e|e a u e em u e|a y om a ami ach a
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
nm3|0|0 u owi 0 em ie ie|
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nf|a|a y ie ę ą ie o|
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
a|sty ści stszy
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
a|ły li lszy
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
npt|ki||ki ek kom ki kami kach ki
nn|0|0 0 0 0 0 0 0|
a|zy i
a|ty ci tszy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
a|sny śni
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm1|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ków kami kach ki/kowie
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|ony
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
a|ły li lejszy
nm3|0|0 u owi 0 em u u|
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
a|y zy
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nf|ka|ka ki ce kę ką ce ko|
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
npt|e||e i om e ami ach e
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
nf|a|a y y ę ą y o|e y om e ami ach e
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
a|ki cy szy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
nm3|0|0 a owi 0 iem u u|
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
a|sny śni śniejszy
nm2|0|0 a owi a em u u|e ów om e ami ach e
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
nm3|t|t tu towi t tem cie cie|
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nm1|0|0 a owi a em ie ie|y/i ów om ów ami ach y/i
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ków kami kach ki/cy
nm1|0|0 a owi a em ie ie|
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
q|o|o ga gu o giem gu o
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
a|gi dzy
npt|e||e 0 om e ami ach e
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ić|ę isz i imy icie ą|0/ij my/ijmy cie/ijcie|ił iła iło ili iły|enie|ony
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nm3|0|0 u owi 0 iem u u|
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|ić|ię isz i imy icie ią|0/ij my/ijmy cie/ijcie|ił iła iło ili iły|ienie|iony
npt|a||a ów om a ami ach a
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
nm3|0|0 u owi 0 em ze ze|
nf|sia|sia si si się sią si siu|sie ś siom sie siami siach sie
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
nm3|0|0 a owi 0 em ie ie|
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
nn|o|o a u o em zie o|a 0 om a ami ach a
npt|e||e ów om e ami ach e
nn|o|o a u o em u o|a 0 om a ami ach a
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
nn|no|no na nu no nem nie no|na ien nom na nami nach na
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
a|y zy zejszy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
nf|0|0 i i 0 ą i i|e i om e ami ach e
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
nm2|0|0 a owi a em u u|y ów om y ami ach y
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
nm2|0|0 a owi a em u u|e i om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy/ólmy olcie/ólcie|olił oliła oliło olili oliły|olenie|olony
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
npt|a||a 0 om a ami ach a
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
nf|a|a y ze ę ą ze o|
nm3|0|0 u/a owi 0/a em ie ie|y ów om y ami ach y
nm1|0|0 a owi a em ze ze|y/owie ów om ów ami ach y/owie
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm3|0|0 u owi 0 em zie zie|
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie|odzony|odzący|odząc
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
nn|o|o a u o em ze o|a 0 om a ami ach a
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|edzenie|edziony|-|-|odł
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
q|e|e ga gu e giem gu e
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
a|y zi
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
npt|0||0 0 om 0 ami ach 0
nm2|iec|iec ca cowi ca cem cu cu|ce ców com ce cami cach ce
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
nn|e|e a u e em u e|
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie
nm3|0|0 ia iowi 0 iem iu iu|
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
nm3|0|0 u/a owi 0 iem u u|i ów om i ami ach i
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
a|sły śli ślejszy
nf|a|a y zie ę ą zie o|
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie
a|i i iejszy
nn|o|o a u o iem u o|
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ki/ków kami kach ki/cy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm1|0|0 a owi a em ze ze|
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nm1|j|j ja jowi ja jem ju ju|je jów/i jom jów/i jami jach je
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
nn|no|no na nu no nem nie no|na en nom na nami nach na
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
nm2|ec|ec ca cowi ca cem cu cu|ce ców com ce cami cach ce
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
nf|nia|nia ni ni nię nią ni nio|nie ni/ń niom nie niami niach nie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|chy si chszy
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nm3|ek|ek ka kowi ek/ka kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nm3|0|0 a owi 0 em u u|
nf|ga|ga gi dze gę gą dze go|
nn|o|o a u o em ie o|
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nm2|0|0 a owi a em ie ie|
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nm1|0|0 a owi a em u u|e ów/y om ów/y ami ach e
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nm1|g|g ga gowi ga giem gu gu|gowie/dzy gów gom gów gami gach gowie/dzy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły
vpf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy/óźmy oźcie/óźcie|oził oziła oziło ozili oziły|ożenie|ożony
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
npt|i||i ów om i ami ach i
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|-|kany
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
nm1|ony|ony onego onemu onego onym onym ony|eni onych onym onych onymi onych eni
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|-|ty
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vpf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|-|odzony
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
a|gi dzy ższy
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|ony
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vpf|owić|owię owisz owi owimy owicie owią|ów/owij ówmy/owijmy ówcie/owijcie|owił owiła owiło owili owiły|owienie|owiony
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|-|-|owano
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały
nm3|st|st stu stowi st stem ście ście|
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
nf|ś|ś si si ś sią si si|
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm3|0|0 a/u owi 0 em zie zie|y ów om y ami ach y
nf|a|a 0 0 ę ą 0 o|
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nm1|y|y ego emu ego ym ym y|owie/y ych ym ych ymi ych owie/y
nm2|0|0 a owi a/0 em ze ze|y ów om y ami ach y
nm1|0|0 a owi a iem u u|i/owie ów om ów ami ach i/owie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
a|y zi szy
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
nm1|0|0 a owi a em u u|y/owie ów om ów ami ach y/owie
nn|e|e ego emu e ym ym e|e ych ym e ymi ych e
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
nm2|óg|óg oga ogowi oga ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
nm3|0|0 a owi 0/a em u u|e i om e ami ach e
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując|-|ywano
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|-|-|ono
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
npt|e||e y om e ami ach e
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący
nm2|ł|ł ła łowi ła łem le le|ły łów łom ły łami łach ły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
nf|a|a i i ę ą i u|e 0 om e ami ach e
nm1|seł|seł sła słowi sła słem śle śle|słowie słów słom słów słami słach słowie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc
nf|ś|ś si si ś sią si si|si si siom si siami siach si
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
nm1|iec|iec ca cowi ca cem cu cze|cy ców com ców cami cach cy
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący
nm3|0|0 a owi 0/a em ze ze|y ów om y ami ach y
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|ojący
nm2|ąb|ąb ębia ębiowi ębia ębiem ębiu ębiu|ębie ębi ębiom ębie ębiami ębiach ębie
nm3|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
nf|ta|ta ty cie tę tą cie to|
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nm2|er|er ra rowi ra rem rze rze|ry rów rom ry rami rach ry
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący|ząc
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nn|oże|oże oża ożu oże ożem ożu oże|oża óż ożom oża ożami ożach oża
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm1|t|t ta towi ta tem cie cie|ty/ci tów tom tów tami tach ty/ci
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
nm1|0|0 a owi a em u u|
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
vpf|ić|ę isz i imy icie ą|0/ij my/ijmy cie/ijcie|ił iła iło ili iły
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
nf|nia|nia ni ni nię nią ni niu|nie ń niom nie niami niach nie
a|zny źni
a|sły śli
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie
vpf|ć|m sz 0 my cie dzą|j jmy jcie|ł ła ło li ły|nie|ny
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|wany|-|jąc
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dzenie|dziony
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|czenie|czony
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
npt|ła||ła eł łom ła łami łach ła
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
nm3|ń|ń nia niowi ń niem niu niu|
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|jąc
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy/źnijmy znijcie/źnijcie|zł zła zło zli zły|znięcie|znięty
nm1|y|y ego emu ego ym ym y|y ych ym ych ymi ych y
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any
a|zny źni źniejszy
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
nm1|ś|ś sia siowi sia siem siu siu|sie siów siom siów siami siach sie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie|darty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|-|arty
nm2|ś|ś sia siowi sia siem siu siu|sie si/siów siom sie siami siach sie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|-|iąc
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm1|0|0 a owi a em u u|y/i ów om ów ami ach y/i
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|-|any
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy/źnijmy znijcie/źnijcie|zł zła zło zli zły
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|-|rany
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory orami orach ory
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|-|cący
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze/ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
a|ony eni eńszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc|-|no
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
vpf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|czenie
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nn|e|e a u e em u e|a i om a ami ach a
vpf|eprzeć|eprę eprzesz eprze eprzemy eprzecie eprą|eprzyj eprzyjmy eprzyjcie|parł parła parło parli parły|parcie|party
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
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
nm2|ół|ół oła/ołu ołowi oła/ołu ołem ole ole|oły ołów ołom oły ołami ołach oły
nm3|0|0 a/u owi 0/a em u u|e ów om e ami ach e
nm3|en|en na nowi en nem nie nie|ny nów nom ny nami nach ny
nm1|ł|ł ła łowi ła łem le le|ły łów łom ły łami łach ły
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|
nm3|0|0 a owi 0 em u u|e ów/y om e ami ach e
nm3|iec|iec ca cowi iec/ca cem cu cu|ce ców com ce cami cach ce
a|y zi =bledszy
vipf|ednąć|ednę edniesz ednie edniemy edniecie edną|ednij ednijmy ednijcie|adł adła adło edli adły
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
a|hy zi hszy
nm1|zen|zen zna znowi zna znem źnie źnie|zny/źni znów znom znów znami znach zny/źni
vipf|nić|nię nisz ni nimy nicie nią|ń/nij ńmy/nijmy ńcie/nijcie|nił niła niło nili niły
nm1|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nm2|ciek|ciek ćka ćkowi ćka ćkiem ćku ćku|ćki ćków ćkom ćki ćkami ćkach ćki
nm3|ziec|ziec źca źcowi ziec źcem źcu źcu|źce źców źcom źce źcami źcach źce
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm2|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ki/ków kami kach ki/kowie
nm2|óbr|óbr obra obrowi obra obrem obrze obrze|obry obrów obrom obry obrami obrach obry
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|ąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm1|a|a y zie ę ą zie o|
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
nm3|0|0 u/a owi 0 iem u u|
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm3|ier|ier ra rowi ier rem rze rze|ry rów rom ry rami rach ry
nf|źka|źka źki źce źkę źką źce źko|źki ziek źkom źki źkami źkach źki
nf|0|0 y y 0 ą y y|
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
vipf|ać|eję ejesz eje ejemy ejecie eją/ają|aj ajmy ajcie|ał ała ało ali ały|anie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|-|nąc
nm1|0|0 a u a em ie ie|i/y ów om ów ami ach i/y
vipf|tać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|tał tała tało tali tały
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
nm1|ta|ta ty cie tę tą cie to|ty/ci tów tom tów tami tach ty/ci
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
nm1|a|a i i ę ą i o|e i om i ami ach e
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
nm2|0|0 a/u owi a/0 em zie zie|y ów om y ami ach y
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|-|jący
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący
nn|oło|oło oła ołu oło ołem ele/ole oło|oła ół ołom oła ołami ołach oła
nm3|0|0 a/u owi 0 em ie ie|y ów om y ami ach y
nm3|ciec|ciec ćca ćcowi ciec ćcem ćcu ćcu|ćce ćców ćcom ćce ćcami ćcach ćce
nf|ćma|ćma ćmy ćmie ćmę ćmą ćmie ćmo|ćmy ciem ćmom ćmy ćmami ćmach ćmy
a|ki cy =dalszy
nm3|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vipf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
nm1|eł|eł ła łu ła łem le le|ły/li łów łom ły/łów łami łach ły/li
nm2|el|el la lowi la/el lem lu lu|le li lom le lami lach le
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła/nęła ło/nęło nęli ły/nęły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując|-|iwano
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
nm2|zd|zd zda zdowi zda zdem ździe ździe|zdy zdów zdom zdy zdami zdach zdy
nm3|ób|ób obiu obiowi ób obiem obiu obiu|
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
nm1|0|0 a owi 0/a em ze ze|zy ów om ów ami ach zy
a|ki cy =elegantszy
nm2|0|0 a owi a/0 iem u u|
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
nm3|0|0 u/a owi 0 em ze ze|y ów om y ami ach y
nf|ka|ka ki ce kę ką ce ko|ki k/ek kom ki kami kach ki
nm3|0|0 u/a owi 0 em u u|e i om e ami ach e
nf|ąź|ąź ęzi ęzi ąź ęzią ęzi ęzi|ęzie ęzi ęziom ęzie ęziami ęziach ęzie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie|-|snący
nf|ęba|ęba ęby ębie ębę ębą ębie ębo|ęby ęb/ąb ębom ęby ębami ębach ęby
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
nm1|t|t ta towi ta tem cie cie|ci/ty tów tom tów tami tach ci/ty
vipf|kać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|kał kała kało kali kały|kanie|kany|-|zcząc
nf|ąb|ąb ębi ębi ąb ębią ębi ębi|ębie ębi ębiom ębie ębiami ębiach ębie
a|ki cy =głębszy
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony|-|odząc
vipf|ić|ię isz i imy icie ią|0/ij my/ijmy cie/ijcie|ił iła iło ili iły|ienie|iony|iący
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|-|-|-|otł
nn|zno|zno zna znu zno znem źnie zno|
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc|-|iono
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź ódźmy/odźmy ódźcie/odźcie|odził odziła odziło odzili odziły|odzenie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|-|iąc
vipf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony|zący|ząc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
vipf|ać|am asz a amy acie ają|z/aj zmy/ajmy zcie/ajcie|ał ała ało ali ały
nm3|zd|zd zdu zdowi zd zdem ździe ździe|zdy zdów zdom zdy zdami zdach zdy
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
nm1|s|s sa sowi sa sem sie 0/sie|
nm1|ziec|ziec źca źcowi źca źcem źcu źcu|źcy źców źcom źców źcami źcach źcy
nm2|0|0 a owi a em u u|
nm1|ka|ka ki ce kę ką ce ko|cy ków kom ków kami kach cy
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nf|ma|ma my mie mę mą mie mo|my m/em mom my mami mach my
nm2|zeł|zeł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały|-|-|-|ąc
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
nm1|ja|ja i i ję ją i jo|je jów jom jów jami jach je
nm3|ieł|ieł ła łowi ieł łem le le|ły łów łom ły łami łach ły
q|a|a;x/u;v u u a;x/u;v u/oma u a;x/u;v
q|adziesiąt|adziesiąt;x/udziesięciu;v udziesięciu udziesięciu adziesiąt;x/udziesięciu;v udziesięciu/udziesięcioma udziesięciu adziesiąt;x/udziesięciu;v
q|aset|aset;x/uset;v uset uset aset;x/uset;v uset uset aset;x/uset;v
vipf|kać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|kał kała kało kali kały|kanie|-|-|zcząc
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
nm3|0|0 a/u owi 0/a em ie ie|y ów om y ami ach y
nm2|a|a i i ę ą i o|e i om e ami ach e
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|-|ojący
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|tać|czę czesz cze/ta czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie
nm1|0|0 a owi a iem u u|
nm3|0|0 a/u owi 0 em u u|e i om e ami ach e
nf|a|a iej iej ą ą iej a|ie ich im ie imi ich ie
nm1|ki|ki kiego kiemu kiego kim kim ki|cy kich kim kich kimi kich cy
nm2|zioł|zioł zła złowi zła złem źle źle|zły złów złom zły złami złach zły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc|-|ono
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie
nm2|0|0 a owi a em u u|e i om e/i ami ach e
nm1|0|0 a owi a em zie zie|y/owie ów om ów ami ach y/owie
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący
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
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
vpf|znąć|znę źniesz źnie źniemy źniecie zną|źnij źnijmy źnijcie|znął znęła znęło znęli znęły|źnięcie
nn|um|um um um um um um um|um/a um/ów um um/a um um um/a
nf|oża|oża oży oży ożę ożą oży ożo|oże óż ożom oże ożami ożach oże
nm2|0|0 a owi a iem u u|i ów om i/ów ami ach i
nm3|ier|ier ru rowi ier rem rze rze|ry rów rom ry rami rach ry
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|-|cząc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
vipf|gać|żę żesz że żemy żecie żą|żyj żyjmy żyjcie|gał gała gało gali gały
nm1|0|0 a owi a em u u|e y/ów om y/ów ami ach e
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
nm1|ciek|ciek ćka ćkowi ćka ćkiem ćku ćku|ćkowie ćków ćkom ćków ćkami ćkach ćkowie
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nm1|t|t ta towi ta tem cie cie|
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nf|ja|ja i i ję ją i jo|
vipf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy/źnijmy znijcie/źnijcie|zł zła zło zli zły|znięcie|-|znący
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
nm1|ł|ł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nm2|y|y ego emu ego ym ym y|
nn|o|o a u o em ze o|
nm1|zec|zec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
nm2|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
vipf|tać|czę czesz cze czemy czecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony|ożący|ożąc
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
vipf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|-|-|-|okł
nf|a|a i i ę ą i o|e i/0 om e ami ach e
nm2|ól|ól ola olowi ola olem olu olu|ole oli olom ole olami olach ole
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|ić|ę isz i imy icie ą|0/ij my/ijmy cie/ijcie|ił iła iło ili iły|enie
nf|0|0 y y 0 ą y y|y y om y ami ach y
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie
vpf|ździć|żdżę ździsz ździ ździmy ździcie żdżą|źdź/ździj źdźmy/ździjmy źdźcie/ździjcie|ździł ździła ździło ździli ździły
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
vpf|ec|ekę eczesz ecze eczemy eczecie eką|ecz eczmy eczcie|ókł ekła ekło ekli ekły|-|eczony|-|-|okł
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
nm1|el|el la lowi la lem lu lu|lowie lów lom lów lami lach lowie
nm1|a|a y zie ę ą zie o|zi/owie ów om ów ami ach zi/owie
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|żarł żarła żarło żarli żarły
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|-|ziony
nn|e|e a u e em u e|a 0/y om a ami ach a
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|-|-|sząc|-|szono
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|-|-|owano
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|-|zany
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|-|-|szczono
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły
q|a|a;t/ie;f/u;v/aj;v/óch;v u/óch u/óm/om a;t/ie;f/u;v/óch;v u/oma/iema;f u/óch a;t/ie;f/u;v/aj;v/óch;v
vpf|nić|nię nisz ni nimy nicie nią|ń/nij ńmy/nijmy ńcie/nijcie|nił niła niło nili niły|nienie|niony
vpf|ieć|- - e - - -|- - -|- - iało - -
vipf|ć|- - 0 - - -|- - -|- - ło - -
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vpf|ać|oję oisz oi oimy oicie oją|ój ójmy ójcie|ał ała ało ali ały|anie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|jący
vpf|ec|ekę eczesz ecze eczemy eczecie eką|ecz eczmy eczcie|ókł ekła ekło ekli ekły|-|-|-|-|okł
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie
vpf|olić|olę olisz oli olimy olicie olą|ól/ol ólmy/olmy ólcie/olcie|olił oliła oliło olili oliły|olenie|olony
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
nm1|0|0 a owi a iem u u|i/owie ów om ów/i ami ach i/owie
nm1|ta|ta ty cie tę tą cie to|towie tów tom tów tami tach towie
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
vpf|ić|ię isz i imy icie ią|0/ij my/ijmy cie/ijcie|ił iła iło ili iły|ienie
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
vipf|ać|ę esz e emy ecie ą|aj ajmy ajcie|ał ała ało ali ały|anie
q|ę|ę;x/u;v u u ę;x/u;v u/oma u ę;x/u;v
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy/źnijmy znijcie/źnijcie|zł zła zło zli zły
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|-|niący
nm3|niek|niek ńka ńkowi niek ńkiem ńku ńku|ńki ńków ńkom ńki ńkami ńkach ńki
nm2|óg|óg oga ogowi oga/óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|-|szcząc
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
nm1|er|er ra rowi ra rem rze rze|
nf|zda|zda zdy ździe zdę zdą ździe zdo|zdy zd zdom zdy zdami zdach zdy
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc|-|to
vipf|kać|kam kasz ka kamy kacie kają|kaj/zcz kajmy/zczmy kajcie/zczcie|kał kała kało kali kały|kanie
nf|wa|wa wy wie wę wą wie wo|wy iew wom wy wami wach wy
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc|-|cono
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|kać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|kał kała kało kali kały
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły
vpf|ździć|żdżę ździsz ździ ździmy ździcie żdżą|ździj ździjmy ździjcie|ździł ździła ździło ździli ździły
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nf|a|a y y ę ą y o|e y/0 om e ami ach e
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm2|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|ół|ół ołu ołowi ół ołem ele ele|oły ołów ołom oły ołami ołach oły
vpf|ieć|iem iesz ie iemy iecie ieją|0/iej my/iejmy cie/iejcie|iał iała iało ieli iały|ienie|-|-|-|-|iano
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|szcząc
vpf|znąć|znę źniesz źnie źniemy źniecie zną|źnij źnijmy źnijcie|znął znęła znęło znęli znęły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy/óźmy oźcie/óźcie|oził oziła oziło ozili oziły|ożenie|-|ożący
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|-|-|-|-|yto
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
vpf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty
q|a|a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
nm1|t|t ta towi t/ta tem cie cie|ci tów tom tów tami tach ci
nm3|t|t tu/ta towi t tem cie cie|ty t tom ty tami tach ty
nm3|0|0 a owi 0 em u u|e 0/i om e ami ach e
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł/snął sła/snęła sło/snęło snęli sły
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ąść|ędę ędziesz ędzie ędziemy ędziecie ędą|ędź/ądź ędźmy/ądźmy ędźcie/ądźcie|ądł ędła ędło ędli ędły|ędzenie
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie
nm3|dzień|dzień ednia edniowi dzień edniem edniu edniu|ednie edni edniom ednie edniami edniach ednie
nm1|0|0 a owi a iem u u|i ów om ów/i ami ach i
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|any
vpf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|oknięty|-|-|okł
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła nęło nęli ły|-|nięty
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
vpf|yć|ę ysz y ymy ycie ą|0/yj my/yjmy cie/yjcie|ył yła yło yli yły|enie
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|jony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|nięty
nn|owie|owie owia owiu owie owiem owiu owie|owia ów owiom owia owiami owiach owia
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
vpf|zić|zię zisz zi zimy zicie zią|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony
vpf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła ło li ły
a|iony eni
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nn|sło|sło sła słu sło słem śle sło|sła sł słom sła słami słach sła
vipf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty|-|ąc
nm1|j|j ja jowi ja jem ju ju|je/jowie jów/i jom jów/i jami jach je/jowie
nm3|ł|ł ła łowi ł łem le le|ły łów łom ły łami łach ły
npt|nie||nie ń/ni niom nie niami niach nie
nf|na|na ny nie nę ną nie no|ny en/n nom ny nami nach ny
nm2|ta|ta ty cie tę tą cie to|ty tów tom ty tami tach ty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli nęły|nięcie|-|nący|-|ł
nm1|0|0 a owi a em ze ze|owie/zy ów om ów ami ach owie/zy
nm3|t|t ta/tu towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any|ejący|ejąc
q|em|em;x/miu;v miu miu em;x/miu;v miu/mioma miu em;x/miu;v
q|emset|emset;x/miuset;v miuset miuset emset;x/miuset;v miuset miuset emset;x/miuset;v
nm1|iel|iel la lowi la lem lu lu|le li lom li lami lach le
npt|ce||ce iec com ce cami cach ce
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|-|ący|ąc
nm3|ł|ł łu łowi ł łem le le|
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
nf|a|a y/i i ę ą i o|y i om y ami ach y
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|niący|niąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
nn|o|o a u o em u o|a ów om a ami ach a
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
nf|nia|nia ni ni nię nią ni nio|nie ni/ien niom nie niami niach nie
nm2|seł|seł sła słowi sła słem śle śle|sły słów słom sły słami słach sły
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
nm1|0|0 a owi a em ie ie|i/y ów om ów/y ami ach i/y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc|-|zono
npt|ce||ce iec/ców com ce cami cach ce
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący
vipf|tać|czę czesz cze/ce czemy czecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
a|ki cy =szerszy
nm3|ew|ew wu/wa wowi ew wem wie wie|wy wów wom wy wami wach wy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy/ólmy olcie/ólcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc|-|zono
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|-|-|nąc
a|ły li =śmielszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
nf|a|a ej ej ą ą ej a|e ch m e mi ch e
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vipf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vipf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony|kący|kąc
nf|ola|ola oli oli olę olą oli olo|ole ól/oli olom ole olami olach ole
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm3|st|st stu/sta stowi st/sta stem ście ście|sty stów stom sty stami stach sty
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony|iący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|-|-|iono
nm1|0|0 a owi a em u u|e i om i/e ami ach e
nn|asto|asto asta astu asto astem eście asto|
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|-|niąc
vipf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ęśmy ęście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
nm1|ec|ec ca cowi ca cem cu cze|cy ców com ców cami cach cy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm3|ów|ów owia owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm2|0|0 a owi a/0 em ze ze|
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|-|-|to
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
nm3|ń|ń niu niowi ń niem niu niu|nie ni niom nie niami niach nie
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|ęknąć|ęknę ękniesz ęknie ękniemy ękniecie ękną|ęknij ęknijmy ęknijcie|ęknął/ąkł ękła ęknęło ękli ęknęły|ęknięcie
a|y i =ukochańszy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vpf|yć|ę ysz y ymy ycie ą|yj yjmy yjcie|ył yła yło yli yły|enie
nm1|ły|ły łego łemu łego łym łym ły|li łych łym łych łymi łych li
a|y i =umiarkowańszy
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|orz/órz orzmy/órzmy orzcie/órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący|jąc
vpf|c|knę kniesz knie/cze kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|czenie|czony
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chnęli chły|-|chnięty|-|-|chł
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły
vpf|ić|ę isz i imy icie ą|ij/0 ijmy/my ijcie/cie|ił iła iło ili iły|enie|ony
nm3|el|el la lowi el/la lem lu lu|le li lom le lami lach le
nm1|0|0 a owi a em ze ze|y/zy ów om y/ów ami ach y/zy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|ciąć|etnę etniesz etnie etniemy etniecie etną|etnij etnijmy etnijcie|ciął cięła cięło cięli cięły|cięcie|cięty
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|oż/óż ożmy/óżmy ożcie/óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie
nf|0|0 0 0 0 0 0 0|
nf|esz|esz szy szy esz szą szy szy|szy szy szom szy szami szach szy
vpf|etrzeć|etrę etrzesz etrze etrzemy etrzecie etrą|etrzyj etrzyjmy etrzyjcie|tarł tarła tarło tarli tarły
nm1|iec|iec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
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
nm1|ga|ga gi dze gę gą dze go|dzy gów gom gów gami gach dzy
nm1|0|0 a owi a iem u u|i/owie ów om i/ów ami ach i/owie
nm1|0|0 a owi a em u u|owie/e ów om ów ami ach owie/e
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
npt|ota||ota ót otom ota otami otach ota
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vipf|zeć|zę zesz ze/e zemy zecie zą/ą|zyj zyjmy zyjcie|zał zała zało zeli zały|zenie|-|zący
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły
vpf|ać|ę esz e emy ecie ą|0/aj my/ajmy cie/ajcie|ał ała ało ali ały
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|ęty
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chli chły|chnięcie|chnięty|-|-|chł
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|ojony
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
a|y i =wyszukańszy
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|ożony|-|-|ogł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął sła/snęła sło snęli snęły
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
vpf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|0|0 go mu 0 m m 0|
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący
vpf|sić|się sisz si simy sicie sią|ś śmy ście|sił siła siło sili siły|sienie|siony
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|orać|orzę orzesz orze orzemy orzecie orzą|orz/órz orzmy/órzmy orzcie/órzcie|orał orała orało orali orały|oranie|orany
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij/ąż ęgnijmy/ążmy ęgnijcie/ążcie|ągł ęgła ęgło ęgli ęgły|ężenie|ężony
npt|a||a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła ło nęli nęły|nięcie|nięty|-|-|ł
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|-|any
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|-|ożony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|-|ując
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś/ąś ęśmy/ąśmy ęście/ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
a|y i =zaufańszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
vpf|ić|ię isz i imy icie ią|0/ij my/ijmy cie/ijcie|ił iła iło ili iły
nm3|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vpf|ednąć|ednę edniesz ednie edniemy edniecie edną|ednij ednijmy ednijcie|adł adła adło edli adły|ednięcie
vpf|nić|nię nisz ni nimy nicie nią|ń/nij ńmy/nijmy ńcie/nijcie|nił niła niło nili niły
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|-|tany
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|ony
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł/żarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|giąć|egnę egniesz egnie egniemy egniecie egną|egnij egnijmy egnijcie|giął gięła gięło gięli gięły|gięcie|gięty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy/ólmy olcie/ólcie|olił oliła oliło olili oliły|olenie
nn|ele|ele ela elu ele elem elu ele|oła ół ołom oła ołami ołach oła
nm1|0|0 a owi a em ie ie|y/owie ów om ów ami ach y/owie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść/ścij śćmy/ścijmy śćcie/ścijcie|ścił ściła ściło ścili ściły|szczenie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy/źnijmy znijcie/źnijcie|zł zła zło zli zły|-|znięty
vpf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|-|-|-|okł
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły
vpf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy/óźmy oźcie/óźcie|oził oziła oziło ozili oziły|-|ożony
nf|orza|orza orzy orzy orzę orzą orzy orzo|orze órz orzom orze orzami orzach orze
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|żony
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
vpf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|-|ędnięty
a|zły źli źlejszy
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy/ódźmy odźcie/ódźcie|odził odziła odziło odzili odziły|odzenie|odzony|-|odząc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|-|ąc
vipf|ić|ę isz i imy icie ą|ij/0 ijmy/my ijcie/cie|ił iła iło ili iły
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
nm1|ób|ób oba obowi oba obem obie obie|oby/óby obów obom obów obami obach oby/óby
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
a|smy śmi
nm1|g|g ga gowi g/ga giem gu gu|dzy/gi gów gom gi/gów gami gach dzy/gi
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
nn|o|o o/a o o o o o|o/a o o o/a o o o/a
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm1|zień|zień nia niowi nia niem niu niu|nie niów/ni niom niów/ni niami niach nie
npt|e||e ych ym e ymi ych e
nf|0|0 i i 0 ą i i|i i om i ami ach i
nm1|eń|eń nia niowi nia niem niu niu|niowie niów niom niów niami niach niowie
nm1|zień|zień źnia źniowi źnia źniem źniu źniu|źniowie źniów źniom źniów źniami źniach źniowie
nf|a|a y ie ę ą ie a|y 0 ym y ami ach y
npt|e||e ów om ów ami ach e
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc|-|ano
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli ły|-|-|nący
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął/ł nęła/ła nęło/ło nęli/li nęły/ły|nięcie
nn|cie|cie cia ciu cie ciem ciu -|cia ć ciom cia ciami ciach -
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły|nięcie
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|-|-|-|-|żono
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
nm1|a|a ego emu/0 ego ą 0 o|owie ów om ów ami ach owie
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|-|czący|cząc|-|kano
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
nm1|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc|-|żono
nf|oźba|oźba oźby oźbie oźbę oźbą oźbie oźbo|oźby óźb oźbom oźby oźbami oźbach oźby
nm1|zec|zec ca cowi ca cem cu cze/cu|cy ców com ców cami cach cy
nf|ia|ia i i ię ią i io|ie 0 iom ie iami iach ie
nm1|o|o a u o iem u o|a 0 om a ami ach a
nm1|a|a y ie ę ą ie o|owie ów om ów ami ach owie
nm1|ś|ś sia siowi sia siem siu siu|siowie siów siom siów siami siach siowie
nm3|at|at ata atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm1|0|0 a owi a em u u|y ów om y ami ach y
nm1|0|0 a owi a iem u u|i ów om i ami ach i
nf|ośba|ośba ośby ośbie ośbę ośbą ośbie ośbo|ośby óśb ośbom ośby ośbami ośbach ośby
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął/sł snęła snęło snęli snęły|śnięcie
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy/óźmy oźcie/óźcie|oził oziła oziło ozili oziły|ożenie|ożony|ożący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
osoba 237 person
każdy 343 every, each; everyone
miejsce 79 place; seat; room (space)
cały 50 whole, all; unharmed
strona 5 side; page, website; party (to a deal)
raz 1021 time (as in three times), occasion; once
dwa 742 two
wiele 345 many, much
drugi 223 second; the other
kilka 811 a few, several
część 7 part, piece; some (of)
znaleźć 430 to find; (się) to turn up, to end up =znajdować
sposób 256 way, manner, method
grupa 5 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 74 goal, purpose; target
temat 9 subject, topic, theme
historia 2 story; history
własny 143 own, one’s own
trzy 499 three
inform|-acja 2 information, piece of information <informować ~INTL:cja
system 3 system
ile 345 how much, how many
tyle 345 so much, so many
program 3 programme, schedule; computer program
należeć 144 to belong (to: do); (należy) one should; (się) to be due, to be deserved
sytuacja 2 situation
projekt 9 project, plan, design; draft (of a law)
różny 0 different, various
rząd 35 government; row, line
chwila 87 moment, while
firma 5 firm, company
śmierć 7 death
partia 2 (political) party; game (of chess); batch
nadzieja 204 hope
więk|-sz|-ość 7 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
działać 118 to work, to function; to act =zadziałać
władz|-a 27 power, authority; the authorities <władać
wiek 13 age; century
istnieć 531 to exist =zaistnieć
typ 3 type, kind; guy (informal)
rada 33 advice; council, board
praw|-dz|-iwy 49 true, real, genuine <prawda #||(adjective)
brak 13 lack, shortage; there is no
siła 125 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 4 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 844 whore; as a curse: fuck! (vulgar)
prezydent 34 president; mayor (of a large city)
głos 3 voice; vote
fakt 9 fact
wzgląd 381 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 5 girl; girlfriend
członek 97 member (of a group)
bada|-nie 4 examination, test; (plural) research <badać ~NOM:vn
zespół 297 team, group; band; syndrome
walka 24 fight, struggle, battle
poziom 3 level, standard
dotyczyć 335 to concern, to be about, to apply to
środek 20 middle, centre; means, measure; agent
społeczny 0 social, public, community
klasa 5 class, year (at school); classroom
na-|zw|-a 5 name (of a thing or place) <nazwać ~NOM:zero
lista 179 list
teren 3 area, ground, terrain
akcja 2 action, campaign; share (in a company)
artykuł 48 article; item, product
Europa 105 Europe
policja 2 police
bóg 675 god; God
szukać 11 to look for, to search =poszukać
kultura 28 culture; good manners
maj 217 May
s-|potka|-nie 4 meeting <spotkać ~NOM:vn
plan 3 plan; timetable; map (of a town)
internet 9 internet
europej|-ski 6 European <Europa ~ADJ:ski
moż|-liw|-ość 7 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 27 border, limit
serce 79 heart
źródło 115 source; spring (of water)
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 86 text; lyrics
minuta 21 minute
potrafić 994 to be able to, to know how to
forma 5 form, shape; mould
podobać 66 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
ciało 489 body
centrum 65 centre, town centre
podobny 8 similar (to: do), alike
o-|chron|-a 5 protection; security (guards) <ochronić ~NOM:zero
pewny 8 sure, certain; reliable
na-|zywać 11 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
media 249 the media; utilities (gas, water)
autor 26 author
ogół 48 the whole; (w ogóle) at all; (na ogół) usually
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 1074 chance, opportunity
minister 320 minister (in government)
pełny 8 full; complete
komentarz 56 comment, commentary
cena 5 price
budyn|-ek 29 building <budować ~NOM:ek
obecny 0 present, current
tysiąc 1117 thousand
postać 583 character, figure; form, shape (w postaci: in the form of)
rola 1023 role, part; farmland, soil
cztery 499 four
rosyj|-ski 6 Russian <Rosja ~ADJ:ski
marzec 552 March
walcz|-yć 240 to fight, to struggle <walka #|(verb)
ameryk|-ański 6 American <Ameryka ~ADJ:ski
cieszyć 147 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 64 to be enough, to suffice <starczyć =wystarczać #done
opinia 2 opinion; reputation
materiał 48 material; cloth, fabric
tytuł 48 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 3 process; trial, lawsuit
prosty 130 simple, easy; straight
po-|jawić 176 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 0 possible <móc #|(adjective)
milion 73 million
konto 154 account (at a bank or online)
po-|trzeb|-a 5 need <trzeba #(faded)
wspól|-ny 0 common, shared, joint ~ADJ:ny #together
rama 5 frame
stopień 356 degree; step, stair; mark, grade
Rosja 39 Russia
suma 5 sum, total, amount
nagrod|-a 114 prize, award, reward <nagrodzić
szczęście 43 happiness; luck
dziać 745 (się) to happen, to be going on
warunek 29 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 74 style
oba 914 both
pieniądz 960 money (usually pieniądze), currency
niem|-iec|-ki 6 German <Niemiec ~ADJ:ski
wart|-ość 7 value, worth <wart ~SFX:osc
kwestia 2 question, issue, matter
bliski 663 close, near; (plural) loved ones
jasny 207 bright, light, clear
błąd 381 mistake, error
działal|-n|-ość 7 activity, work; business <działać ~SFX:osc
pozwolić 590 to allow, to let =pozwalać
dziwny 8 strange, odd, weird
studio 1069 studio
sieć 7 network, net, web; chain (of shops)
Twitter 1115 Twitter
racja 2 being right (mieć rację), reason; ration
chor|-oba 237 illness, disease <chory #|(noun)
piosen|-ka 1 song <pieśń ~DIM:fn
z-|jedn|-oczyć 15 to unite, to unify; (się) to unite, to join forces <jednoczyć =jednoczyć #done|one
styczeń 1070 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 117 half; middle <pół #|(noun)
od-|być 245 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 2 production, output <produkować ~INTL:cja
reszta 21 the rest, remainder; change (money)
święty 140 holy, sacred; saint
sezon 3 season (for sport, tourism, TV)
ofiara 432 victim; sacrifice, offering
region 3 region
świet|-ny 8 great, excellent, brilliant <światło ~ADJ:ny #light
gmina 5 commune, municipality (a local district)
seria 2 series, batch
linia 2 line; (transport) route
klub 3 club
atak 13 attack; fit (of illness, rage)
numer 30 number; issue (of a magazine)
za-|wier|-ać 11 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć ~ASP:ipf #shut|close|keep …ing
zależeć 1193 to depend (on: od); to matter (to someone)
starać 118 (się) to try; to apply (for: o) =postarać
bud|-owa 117 construction; building site; structure <budować #|(noun)
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 0 private, personal
Francja 39 France
moc 93 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 68 boss, head, chief
trwać 23 to last, to go on =potrwać
wiedz|-a 27 knowledge <wiedzieć
zdobyć 245 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) =zdobywać
sukces 3 success
sens 3 sense, meaning, point
krew 541 blood
kontrola 2 check, inspection; control
szpital 145 hospital
za-|chod|-ni 58 western, west <zachód #||(adjective)
jedn|-ost|-ka 1 unit; individual <jedność ~DIM:fn
złot|-y 46 gold, golden; zloty (the currency) <złoto
Jezus 795 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 719 far, distant
pięć 340 five
bank 13 bank
o-|bron|-a 5 defence <obronić ~NOM:zero
korzyst|-ać 118 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 8 nice, great, cool
próba 5 attempt, try; test, trial; rehearsal
pozwalać 118 to allow, to let <pozwolić =pozwolić
kontakt 9 contact; electric socket (informal)
sil|-ny 8 strong, powerful <siła ~ADJ:ny
z-|gadzać 118 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
dzisiej|-szy 139 today’s, present-day <dzisiaj #|of …
wspaniały 133 wonderful, magnificent, splendid
ogrom|-ny 8 huge, enormous <ogrom ~ADJ:ny
obszar 30 area, territory
koszt 466 cost, expense
dokument 9 document; documentary
brzmieć 679 to sound; to read, to go (of a text) =zabrzmieć
bronić 288 to defend, to protect (from: przed) =obronić
francu|-ski 6 French <Francuz ~ADJ:ski
po-|z-|o-|sta|-ły 50 remaining, other, the rest of <pozostać #||||…-ed
ws-|chod|-ni 58 eastern, east <wschód #||(adjective)
serial 69 TV series
światło 1093 light
let|-ni 58 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 735 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 5 thesis, claim, argument
wy-|bor|-czy 17 electoral, election <wybory #||(adjective)
na-|zw|-isko 67 surname, last name <nazwa #||(noun)
armia 2 army
żołnierz 31 soldier
konkurs 3 contest, competition
wola 2 will, wish
po-|trzeb|-ny 8 needed, necessary <potrzeba ~ADJ:ny
dupa 5 arse, ass (vulgar)
stacja 2 station
święt|-o 1095 holiday, feast day, celebration <święty
link 13 link (on the web)
facet 34 guy, bloke
treść 7 content, contents
okol|-ica 27 area, neighbourhood, surroundings <około #around|thing
stos|-unek 29 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
para 28 pair, couple; steam
scena 5 stage; scene
pora 226 time (of day); (pora roku) season
dawny 8 former, old, of long ago
witać 11 to welcome, to greet; (się) to say hello (to: z) =powitać
prezes 53 chairman, president (of a company)
eduk|-acja 2 education <edukować ~INTL:cja
twierdzić 601 to claim, to say, to maintain
średni|-a 1092 average, mean <średni #middle
wymagać 11 to require, to demand, to need
element 9 element, part
wyspa 5 island
finans|-owy 0 financial <finanse ~ADJ:owy
włos 73 a hair; hair (in the plural)
różn|-ica 27 difference <różny #|thing
obywatel 82 citizen
s-|tracić 75 to lose; to waste <tracić =tracić ~ASP:pf
wy-|korzyst|-ywać 110 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 820 turn (in a queue or game); railway
bohater 134 hero; main character
drużyna 5 team; (scout) troop
broń 121 weapon, arms
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 86 height (of a person); growth, increase <wzrosnąć ~NOM:zero
kategoria 2 category
kolor 30 colour
parę 954 a couple, a few
pewn|-ość 7 certainty, confidence <pewny ~SFX:osc
metoda 33 method
po-|jawiać 23 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
chłop|-ak 214 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 43 use <użyć ~NOM:vn #(faded)|use
polecać 11 to recommend; to instruct, to order <polecić =polecić
urząd 381 (government) office, authority; post
po-|przed|-ni 58 previous, former <przed #(faded)||(adjective)
pole 984 field; area
drzewo 14 tree; wood
serwis 3 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 7 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 2 union
trafić 40 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) =trafiać
gwiazda 409 star
brak|-ować 157 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
krok 13 step, pace
energia 2 energy, power
sta|-ły 50 constant, permanent, regular; solid <stać #|…-ed
kara 28 punishment, penalty, fine
płyta 21 record, disc, album; slab, panel
Ukraina 105 Ukraine
wywiad 35 interview; intelligence (service)
portal 69 website, web portal
dyrektor 26 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 38 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 8 normal; full-price (ticket) <norma ~INTL:alny
relacja 2 relationship; account, report
gospodar|-czy 17 economic <gospodarka #manager|(adjective)
ból 480 pain, ache <boleć
odpowied|-ni 378 suitable, appropriate, right <odpowiadać #|(adjective)
służ|-yć 240 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 67 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 16 participant
profil 69 profile
dzien|-nik|-arz 31 journalist <dziennik ~SFX:arz
po-|dróż 93 journey, trip, travel <droga #along
za-|praszać 11 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 5 party; event
opozycja 2 opposition
model 69 model
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 29 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 2 function; post, role
baza 5 base, basis
lato 846 summer
ciężki 197 heavy; hard; serious (of an illness)
na-|zwać 153 to call, name <zwać =nazywać #onto
los 3 fate, lot; lottery ticket
kampania 2 campaign
ściana 5 wall
Ameryka 24 America
po-|wietrz|-e 100 air <wiatr #(faded)
klient 34 customer, client
kandydat 34 candidate, applicant
kasa 5 till, checkout, ticket office; money
technologia 2 technology
gospodar|-ka 1 economy; management <gospodarz #manager|(activity)
u-|sług|-a 61 service <służyć ~NOM:zero #done|serve
reklama 5 advertisement, advert; advertising
teoria 2 theory
marka 1 brand, make; mark (old currency)
auto 154 car
trasa 5 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 37 surface; area <wierzch #along||(noun)
telewizja 2 television, TV
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
skutek 29 result, effect, consequence
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
rosnąć 1024 to grow, to rise, to increase =urosnąć
traktować 12 to treat =potraktować
charakter 30 character, personality; nature
tłumacz|-enie 4 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
premier 26 prime minister
test 86 test
słaby 49 weak, poor
z-|organizować 10 to organise, to arrange; (się) to get organised <organizować =organizować ~ASP:pf
da|-ny 0 given, the one in question <dać ~PART:ny
zwać 1235 to call, to name
opieka 24 care; custody, guardianship
z-|ginąć 185 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
wina 5 fault, guilt, blame
o-|cen|-a 5 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 5 play, fun, game; party <zabawić ~NOM:zero
mistrz 116 master, champion
obóz 191 camp
kanał 48 channel, canal; sewer
polegać 23 to rely (on: na); to consist (in: na)
interes 3 business, deal; interest
strefa 5 zone, area
z-|god|-a 114 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange; (się) to get organised =zorganizować
Londyn 103 London
komputer 42 computer
piłka 1 ball; (piłka nożna) football
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
medycz|-ny 0 medical <medycyna
Łódź 865 Łódź (city)
chuj 208 dick (vulgar)
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
kod 35 code
po-|z-|o-|sta|-ć 450 to remain, to stay, to be left <zostać =pozostawać #behind
nieco 901 a little, somewhat, slightly <co
przestrzeń 121 space, expanse
osob|-isty 78 personal, private <osoba #|of …
metr 42 metre
gówno 285 shit, crap (vulgar)
religia 2 religion
có|-ż 705 well, oh well; what (emphatic) <co #what
dolar 128 dollar
narzędzie 79 tool, instrument
s-|prób|-ować 277 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 211 to govern, to rule, to be in charge <rząd #|(verb)
konstytucja 2 constitution
fan 53 fan, admirer
papież 31 pope
obiekt 9 object; building, facility
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
chronić 288 to protect (from: przed); (się) to protect oneself, to take shelter (from: przed) =ochronić
o-|siągnąć 88 to achieve, to reach, to attain <sięgnąć =osiągać #done
żart 9 joke
u-|lubi|-ony 624 favourite <lubić ~PART:ny #done
wy-|korzyst|-ać 38 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
s-|towarzysz|-enie 4 association, society <stowarzyszyć ~NOM:vn
Chiny 95 China
mapa 5 map
obcy 17 foreign, strange; a stranger
dzieło 400 work (of art), creation
mózg 13 brain
instytucja 2 institution
platforma 5 platform
hasło 300 password; slogan; dictionary entry
rzeka 24 river
o-|puścić 106 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <puścić =opuszczać #away
produc|-ent 34 producer, manufacturer <produkować #|one who
ksiądz 836 (Catholic) priest
s-|twierdzić 60 to state; to find, to establish <twierdzić =stwierdzać #done
bawić 653 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 4 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
pełn|-ić 957 to perform (a duty), to hold (an office) <pełny ~VRB:ić
o-|środek 20 centre (a place, an institution); resort <środek
sala 87 hall, large room; (hospital) ward
szczyt 9 peak, summit, top; rush hour
po-|z-|o-|stawać 368 to remain, to stay <pozostać =pozostać ~ASP:ipf
premiera 28 premiere, first night; launch, release
skala 87 scale, extent
Wrocław 360 Wrocław (a city in south-west Poland)
duch 298 spirit, ghost
republika 24 republic
kierować 12 to direct, to send; to manage; to drive; (się) to be guided (by: INS); to head (for: do, na) =skierować
tradycja 2 tradition
blog 665 blog
opcja 2 option
dół 297 bottom; hole; (na dole) downstairs
lud|-n|-ość 7 population <ludny ~SFX:osc
sześć 340 six
festiwal 69 festival
konferencja 2 conference
lewy 0 left; fake, dodgy (informal)
wyrok 13 sentence, verdict, judgement
katoli|-cki 6 Catholic <katolik ~ADJ:ski
palec 268 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
Poznań 589 Poznań (city)
od-|bywać 11 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 4 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
niebo 14 sky, heaven
Paweł 956 a first name
album 3 album
w-|czes|-ny 207 early <czas ~ADJ:ny #in
Facebook 753 Facebook
sprawiedliw|-ość 7 justice, fairness <sprawiedliwy ~SFX:osc
spokój 120 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 8 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
martwić 295 to worry; (się) to be worried =zmartwić
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
kurs 3 course; exchange rate
nie-|wielki 6 small, slight <wielki ~ADJ:neg
po-|równa|-nie 4 comparison <porównać ~NOM:vn
tłumacz|-yć 98 to explain; to translate; (się) to explain oneself, to make excuses <tłumacz =wytłumaczyć #|(verb)
konkret|-ny 8 specific, definite, concrete <konkret ~ADJ:ny
o-|głos|-ić 124 to announce, to declare <głosić =ogłaszać #all around
spół|-ka 1 company, partnership #together|(noun)
wieczór 1152 evening
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
usta 319 mouth, lips
demokracja 2 democracy
ogień 356 fire; a light (for a cigarette)
masa 5 mass; lots, loads (of)
nienawidzić 211 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 1082 wide, broad
Andrzej 104 a first name
skóra 28 skin; leather, hide
odpowiedz|-ialn|-ość 7 responsibility, liability <odpowiedzialny ~SFX:osc #answer
niewiele 345 not much, not many, little <wiele
u-|mieścić 106 to place, to put <mieścić =umieszczać #settled|place
liga 61 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
plac 74 square (in a town); yard, site
marz|-enie 4 dream, wish <marzyć ~NOM:vn
termin 3 deadline, date, appointment; term (word)
palić 259 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
hotel 69 hotel
tło 115 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
wizyta 21 visit; appointment
policj|-ant 34 policeman, police officer <policja #|one who
boleć 672 to hurt, to ache =zaboleć
seks 3 sex (sexual activity)
siedem 1046 seven
Żyd 458 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
cał|-ość 7 the whole, entirety <cały ~SFX:osc
marsz 74 march
euro 54 euro
weekend 35 weekend
wróg 1167 enemy, foe
Afryka 178 Africa
pacjent 34 patient
istot|-ny 8 essential, significant, relevant <istota ~ADJ:ny
gaz 3 gas; accelerator (in a car)
dziedzina 5 field, area (of knowledge)
strach 89 fear, fright
pozytywny 8 positive
u-|wielbiać 227 to adore, to love <wielbić #(faded)
niesamowity 46 incredible, amazing; uncanny
moc|-ny 8 strong, powerful <moc ~ADJ:ny
parlament 9 parliament
skarb 3 treasure; (state) treasury
Hiszpania 39 Spain
sejm 3 the Sejm (lower house of parliament)
transport 9 transport; shipment
dziej|-e 263 history, the past <dziać
stolica 27 capital (city)
lider 26 leader
statek 29 ship
typ|-owy 49 typical <typ ~ADJ:owy
kawał|-ek 20 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 67 risk
maszyna 5 machine
komunik|-acja 2 communication; public transport <komunikować ~INTL:cja
tył 48 back, rear
strasz|-ny 8 terrible, awful; scary <strach ~ADJ:ny
emocja 2 emotion; excitement (in the plural)
przedsiębior|-stwo 14 company, business, enterprise <przedsiębiorca ~SFX:stwo
gatunek 29 species; genre; kind, sort
funkcjon|-ować 45 to function, to work <funkcja ~VRB:ować
tweet 622 tweet
centr|-alny 0 central <centrum ~INTL:alny
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
s-|trat|-a 21 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 4 assumption; foundation <założyć ~NOM:vn
odpowiedz|-ialny 8 responsible (for: za) <odpowiedzieć ~ADJ:alny #answer
widok 13 view, sight <widzieć
profesor 134 professor; secondary-school teacher
kariera 28 career
idea 2 idea, concept
protest 86 protest
współ-|czes|-ny 143 contemporary, modern, present-day <czas ~ADJ:ny #together
powtarzać 11 to repeat; to revise (for a test); (się) to happen again; to repeat oneself <powtórzyć =powtórzyć
właściwy 49 right, proper, appropriate
nie-|podleg|-ł|-ość 7 independence (of a country) <niepodległy ~SFX:osc
natura 28 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 7 town, village, place <miejscowy ~SFX:osc
adres 3 address
symbol 69 symbol
lecz|-enie 4 treatment <leczyć ~NOM:vn
s-|potykać 11 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 5 analysis
istn|-ienie 4 existence <istnieć ~NOM:vn
sil|-nik 18 engine, motor <siła ~SFX:nik
bilet 9 ticket
flaga 61 flag
misja 2 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 7 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 207 modern <nowy ~CMP:compound #new||time
partner 26 partner
patrzyć 240 to look (at: na) =popatrzyć
reforma 5 reform
warszaw|-ski 6 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
stopa 1065 foot; rate (of interest, unemployment)
forum 65 forum
prezent 9 present, gift
dziewczyn|-ka 1 little girl <dziewczyna ~DIM:fn
Jork 234 York (Nowy Jork: New York)
publik|-acja 2 publication <publikować ~INTL:cja
umierać 23 to die <umrzeć =umrzeć
o-|granicz|-enie 4 restriction, limit <ograniczyć ~NOM:vn
tracić 306 to lose; to waste =stracić
dobr|-o 727 good, goodness; (plural) goods <dobry
koszt|-ować 45 to cost; to taste, try <koszt ~VRB:ować
kwiat 544 flower
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
biznes 3 business
ciąża 27 pregnancy
za-|interesowa|-nie 4 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 319 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 2 agency <agent #|(noun)
zbrodnia 37 serious crime, atrocity
etap 3 stage, phase
struktura 28 structure
rak 55 cancer; crayfish
papier 30 paper
ślub 3 wedding, marriage; vow
za-|rząd 35 board, management <zarządzać ~NOM:zero
powiat 544 county, district
szczegół 48 detail
biblioteka 24 library; bookcase
indywidualny 0 individual
dług|-ość 7 length <długi ~SFX:osc
kamień 159 stone, rock
obecn|-ość 7 presence, attendance <obecny ~SFX:osc
pas 73 belt; lane, strip; waist
klimat 9 climate; atmosphere, mood
życzyć 240 to wish (someone something)
o-|siągnię|-cie 43 achievement <osiągnąć ~NOM:vn
standard 35 standard, norm
dusza 27 soul
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cecha 129 feature, trait, characteristic
u-|rządz|-enie 4 device, appliance <urządzić ~NOM:vn #into shape|order
po-|twierdzić 60 to confirm <twierdzić =potwierdzać #done
administr|-acja 2 administration, management <administrować ~INTL:cja
sekunda 33 second (of time)
dum|-ny 8 proud (of: z) <duma ~ADJ:ny
gimnazjum 65 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
konflikt 9 conflict
fundusz 85 fund, funds
ryba 5 fish
japoń|-ski 6 Japanese <Japonia ~ADJ:ski
fund|-acja 2 foundation (an organisation) <fundować ~INTL:cja
galeria 2 gallery; shopping centre
za-|baw|-ny 8 funny, amusing <zabawa ~ADJ:ny
areszt|-ować 12 to arrest <areszt =zaaresztować ~VRB:ować
aplik|-acja 2 app, application; legal training <aplikować ~INTL:cja
Maria 2 a first name
chiń|-ski 6 Chinese <Chiny ~ADJ:ski
tren|-er 26 coach, trainer <trenować #|one who
rana 5 wound, injury
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
za-|pewn|-ić 41 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
Włoch|-y 1161 Italy <Włoch
liceum 65 secondary school (age 15 to 19)
pro-|wadz|-enie 4 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 2 investment; building project <inwestować ~INTL:cja
minąć 163 to pass, go by, be over; (się) to pass each other, to just miss each other =mijać
mięso 14 meat
całk|-owity 46 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 2 consequence; consistency
kolej|-ka 1 queue; round (of games); small railway <kolej ~DIM:fn
edyc|-ja 2 edition, round (of an event); editing <edytować #|(noun)
instytut 9 institute
po-|łoż|-ony 19 situated, located; laid <położyć ~PART:ny
radz|-ić 601 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <rada =poradzić #|(verb)
uczestnicz|-yć 147 to take part, to participate (in: w) <uczestnik #|(verb)
doktor 26 doctor (medical or PhD)
wiosna 610 spring (the season)
po-|kolen|-ie 4 generation <kolano #(faded)|knee|(noun)
katastrofa 5 disaster, catastrophe, crash
płeć 972 sex, gender
wątp|-liw|-ość 7 doubt <wątpliwy ~SFX:osc
uchodź|-ca 44 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 28 damn!; cholera
fala 87 wave
chęć 7 wish, desire, willingness <chcieć
ramię 257 shoulder, arm
społeczn|-ość 7 community <społeczny ~SFX:osc
sesja 2 session; exam period; photo shoot
Japonia 39 Japan
umiejęt|-n|-ość 7 skill, ability <umiejętny ~SFX:osc
zemrzeć 1218 to die, to pass away
lud 35 people, folk
za-|mach 89 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 16 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 2 province; the provinces
organ 3 organ (of the body); authority, body
jebać 792 to fuck (vulgar); (jebać to!) fuck it!
czoło 715 forehead; front, head (of a line)
kryzys 3 crisis
z-|godzić 1222 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 49 thick, fat
następ|-ujący 17 following <następować ~PART:acy
inicjatywa 5 initiative
perspektywa 5 prospect, outlook; perspective
kość 413 bone; (plural) dice
oczy|wist|-y 130 obvious, evident <oko ~CMP:compound #eyes|seen
film|-ik 13 short video, clip <film ~DIM:m
pierdolić 406 to fuck (vulgar); to talk crap (vulgar); (pierdolę to) I don’t give a fuck
krzyczeć 835 to shout, scream =krzyknąć
ekspert 34 expert
słodki 197 sweet; cute
odnaleźć 430 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet =odnajdywać
z-|musić 124 to force, to make (someone do something); (się) to force oneself (to: do) <musieć =zmuszać #make
z-|głos|-ić 124 to report, to submit; (się) to come forward <głosić =zgłaszać #done
prze-|moc 93 violence, force <moc #over
prezentować 12 to present, to show; (się) to look (good, smart) =zaprezentować
po-|bliż|-e 100 vicinity; (w pobliżu) nearby <bliski #by
Adam 68 a first name
dbać 118 to take care (of: o), to care (about: o) =zadbać
hiszpań|-ski 6 Spanish <Hiszpania ~ADJ:ski
handel 471 trade, commerce
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 86 context
zero 334 zero, nil
rejon 3 area, district, region
cierpieć 700 to suffer (from: na); (nie cierpieć) to hate
z-|jaw|-isko 67 phenomenon <zjawić #||(noun)
alkohol 69 alcohol
za-|interesow|-any 0 interested <zainteresować ~PART:ny
region|-alny 0 regional <region ~INTL:alny
oferta 21 offer; range (of goods, services)
start 9 start; take-off, launch
idiota 96 idiot
za-|sług|-iwać 1202 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
dach 89 roof
równy 8 equal; even, level, flat
film|-owy 0 film-, cinematic <film ~ADJ:owy
szkol|-enie 4 training (course) <szkolić ~NOM:vn
ucho 1120 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
niszczyć 98 to destroy, damage, ruin; (się) to get damaged, to wear out =zniszczyć
budżet 9 budget
demokrat|-yczny 8 democratic <demokracja ~INTL:yczny
statystyka 24 statistics
status 3 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
u-|ciec 241 to run away, to escape <ciec =uciekać #away
odwiedzić 60 to visit =odwiedzać
teatr 30 theatre
aktor 26 actor
prędk|-ość 7 speed, velocity <prędki ~SFX:osc
prze-|szkadz|-ać 118 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf #||keep …ing
sto 1064 a hundred
Paula 2 a woman’s name
nienawiść 7 hatred, hate <nienawidzić
osiem 941 eight
temperatura 28 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 19 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|cen|-iać 11 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf #||keep …ing
bok 13 side
rośl|-ina 5 plant <rosnąć #|(noun)
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 410 Israel
procent 1002 per cent, percentage; interest
wspól|-n|-ota 21 community, commonwealth <wspólny
za-|wrzeć 175 to conclude (a deal); to include =zawierać #shut|close
medal 69 medal
ochota 21 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 591 to desire, to wish, to long for
planeta 21 planet
brytyj|-ski 6 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 6 Ukrainian <Ukraina ~ADJ:ski
lekki 847 light (not heavy), slight, mild
cykl 710 cycle; series
spodziewać 11 (się) to expect
pozbawić 40 to deprive (of something) =pozbawiać
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 118 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
dziwić 518 to surprise; (się) to be surprised =zdziwić
literatura 28 literature
decydować 160 to decide; (się) to make up one’s mind =zdecydować
egzamin 3 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 4 management <zarządzać ~NOM:vn
znacz|-ny 8 considerable, substantial <znak ~ADJ:ny
wło|-ski 6 Italian <Włoch ~ADJ:ski
jajo 264 egg; testicle (informal)
cud|-owny 8 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 73 nose
gej 104 gay man
złoto 154 gold
s-|kierować 10 to direct, to refer, to send; (się) to head (for: do, na) <kierować =kierować ~ASP:pf
po-|radz|-ić 507 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <radzić =radzić ~ASP:pf
ślad 35 trace, track, footprint
myśl|-enie 4 thinking <myśleć ~NOM:vn
Brytania 39 Britain (Wielka Brytania: Great Britain)
krzyż 56 cross; lower back
imigr|-ant 34 immigrant <imigrować #|one who
ostry 291 sharp; hot, spicy; severe, acute
po-|siada|-nie 4 possession <posiadać ~NOM:vn
z-|niszczyć 15 to destroy, to ruin; (się) to get damaged, to wear out <niszczyć =niszczyć ~ASP:pf
rezultat 9 result, outcome
Paryż 410 Paris
kontrol|-ować 12 to check, to control; (się) to control oneself <kontrola =skontrolować ~VRB:ować
bez-|po-|średni 378 direct, immediate; straightforward <pośredni ~ADJ:neg
przewodniczący 595 chairman, chairperson
rewolucja 2 revolution
gorący 773 hot; ardent, heartfelt
dłoń 726 hand, palm
kwota 21 amount, sum (of money); quota
przy-|gotowa|-nie 4 preparation <przygotować ~NOM:vn
wstyd 35 shame, embarrassment
stosow|-any 0 applied (science); used <stosować ~PART:ny
wy-|jaśn|-ić 41 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <jasny =wyjaśniać #make|clear|make
przedsiębiorca 44 entrepreneur, business owner
sugerować 12 to suggest, to imply =zasugerować
plecy 84 back (of the body)
szczegól|-ny 8 special, particular <szczegół ~ADJ:ny
obywatel|-ski 6 civic, civil, citizen’s <obywatel ~ADJ:ski
rocz|-n|-ica 27 anniversary <roczny #||thing
Jacek 97 a man’s name
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
spory 170 sizeable, considerable, fairly big
ciemny 8 dark; (informal) dim, ignorant
tajemn|-ica 27 secret, mystery <tajemny #|thing
głęboki 766 deep, profound
dział|-acz 31 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
cud 707 miracle, wonder
dźwięk 13 sound
u-|ciekać 118 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
szereg 13 row, series; a number (of)
wielk|-ość 7 size, magnitude; greatness <wielki ~SFX:osc
humor 30 mood; humour (poczucie humoru: sense of humour)
norma 5 norm, standard
port 9 port, harbour
korzyść 7 benefit, advantage
po-|zdraw|-iać 92 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf #||keep …ing
Moskwa 105 Moscow
mur 30 wall (of brick or stone)
news 287 news item, piece of news
trybunał 48 tribunal, court
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 7 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
z-|łoż|-ony 19 complex; made up (of: z) <złożyć ~PART:ny
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 74 tournament
ząb 1210 tooth
pusty 130 empty, hollow
ekipa 5 team, crew
dziesięć 340 ten
wy-|wołać 38 to cause, to trigger; to call out <wołać =wywoływać #out
wy-|buch 89 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
taniec 190 dance, dancing
populacja 2 population
za-|pewn|-iać 11 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf #||keep …ing
most 86 bridge
ekran 3 screen
przód 1016 front
jezioro 334 lake
wy-|zwa|-nie 4 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 17 air, flight, aviation <lotnik
akta 319 files, records
Ela 519 a woman’s name <Elżbieta
prze-|trwać 123 to survive, to last, to endure <trwać #through
olimpij|-ski 6 Olympic <olimpiada ~ADJ:ski
deszcz 85 rain
fotografia 2 photograph, photography
set|-ka 1 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 4 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 7 story, tale <opowiedzieć
sygnał 48 signal; tone (on the phone)
prąd 35 electricity, current; trend
Michał 203 a first name
Azja 39 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
dno 392 bottom (of the sea, a glass)
zwolennik 16 supporter, follower, advocate
nie-|zły 908 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
kocha|-nie 4 darling, love <kochać ~NOM:vn
mylić 259 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 4 search <poszukiwać ~NOM:vn
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
o-|głosz|-enie 4 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 11 to confirm <potwierdzić =potwierdzić ~ASP:ipf
wy-|brzeż|-e 100 coast, seaside, shore <brzeg #out|shore
atmosfera 28 atmosphere
postępowa|-nie 4 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 74 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 224 Katowice (a city)
zdoln|-ość 7 ability, capacity, talent <zdolny ~SFX:osc
pilot 34 pilot; tour guide
scenariusz 56 script, screenplay; scenario <scena
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
informować 12 to inform =poinformować
mail 472 email
za-|prosić 124 to invite <prosić =zapraszać #to a place
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 7 circumstance <okoliczny ~SFX:osc #around
po-|informować 10 to inform <informować =informować ~ASP:pf
zł|-o 1227 evil, wrong, harm <zły
blok 13 block; block of flats; pad (of paper)
za-|stosowa|-nie 4 application, use <zastosować ~NOM:vn
istota 21 essence; being, creature
drobny 8 small, fine; minor
prze-|bywać 23 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 4 trust <zaufać ~NOM:vn
u-|sta|-l|-ić 52 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 250 a first name
po-|pełn|-ić 41 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 2 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 34 agent; spy, secret agent
obawiać 426 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
po-|święc|-ony 19 devoted, dedicated (to something) <poświęcić ~PART:ny
argument 9 argument, reason (for or against)
współ-|prac|-ować 160 to cooperate, to work together <pracować #together
środk|-owy 0 middle, central <środek ~ADJ:owy
wizja 2 vision
kojarzyć 98 to associate; to know, to recognise; (się) to be associated, to make one think (of: z) =skojarzyć
od-|zyskać 38 to recover, to regain, to get back <zyskać =odzyskiwać #back
śmieć 1090 piece of rubbish; scum (a person)
życz|-enie 4 wish <życzyć ~NOM:vn
towar 30 goods, product, commodity
wiatr 1150 wind
u-|moż|-liw|-iać 23 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 31 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
real|-izacja 2 carrying out, implementation, execution <realizować ~INTL:cja #real
martwy 0 dead, lifeless
o-|granicz|-ony 19 limited; narrow-minded <ograniczyć ~PART:ny
kadra 28 staff, personnel; national team
kilkanaście 514 a dozen or so (11 to 19) <kilka
konstruk|-cja 2 construction, structure <konstruować ~INTL:cja
Janusz 104 a man’s name
koleś 821 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 74 palace
wideo 54 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 7 (w szczególności) in particular <szczególny ~SFX:osc
tłum 3 crowd
kapitan 68 captain
oficer 134 officer (military, police)
spokoj|-ny 8 calm, quiet, peaceful <spokój ~ADJ:ny
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 44 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 1 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 5 the press; (printing) press
skupić 40 to gather, to focus; (się) to concentrate =skupiać
Indie 184 India
towarzysz|-yć 147 to accompany, to go with <towarzysz #|(verb)
koszul|-ka 1 T-shirt, sports shirt <koszula ~DIM:fn
ratować 12 to save, to rescue =uratować
Tomasz 116 a first name
Australia 39 Australia
ścieżka 1 path, track
z-|woln|-ić 41 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <wolny =zwalniać ~VRB:ić #make|free; slow
s-|pełn|-ić 41 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
węgiel 455 coal; carbon
popul|-arn|-ość 7 popularity <popularny ~SFX:osc
przy-|być 441 to arrive, to come; to increase <być =przybywać #arriving
Meksyk 234 Mexico; Mexico City
Krzysztof 68 a first name
matematyka 24 mathematics, maths
późny 8 late
wizerunek 29 image, likeness
Daniel 104 a man’s name
u-|do-|wod|-n|-ić 41 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 4 agreement <porozumieć ~NOM:vn
odległ|-ość 7 distance <odległy ~SFX:osc
kilometr 42 kilometre <metr
wątpić 295 to doubt, to have doubts (about: w) =zwątpić
Wisła 1157 the Vistula (a river)
śląsk|-i 6 Silesian <Śląsk
sektor 42 sector
mieszać 11 to mix, stir; (się) to meddle (in: do) =wymieszać
różn|-ić 399 to make different; (się) to differ (from: od) <różny ~VRB:ić
terytorium 65 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 4 use, exploitation <wykorzystać ~NOM:vn
tablica 27 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
strategia 2 strategy
po-|w-|sta|-ły 50 that has arisen, formed, resulting <powstać #|||…-ed
wy-|cofać 38 to withdraw, to pull out; (się) to pull out, to back out (of: z) <cofać =wycofywać #out
wy-|bor|-ca 44 voter <wybory ~SFX:agent
po-|jedyn|-czy 17 single, individual; singular <jeden #one by one||(adjective)
s-|pełn|-iać 11 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf #||keep …ing
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 26 public prosecutor
po-|wieść 7 novel <powiedzieć
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
księżyc 217 moon
bram|-ka 1 goal (in sport); small gate <brama ~DIM:fn
s-|palić 52 to burn, to burn down; (się) to burn down, to get burnt <palić =spalać #down|burn
po-|wiedz|-enie 4 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
żydow|-ski 6 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 29 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 1032 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 44 winner, victor <zwyciężyć ~SFX:agent
generał 203 general (an army officer)
tor 30 track, lane; path, course
ode-|jś|-cie 43 departure <odejść ~NOM:vn
wy-|pełn|-ić 41 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
tryb 3 mode, way, procedure; mood (in grammar)
finał 48 final (in sport); finale, ending
Chrystus 215 Christ
Węgr|-y 1147 Hungary <Węgier
po-|praw|-a 5 improvement <poprawić ~NOM:zero
cisz|-a 27 silence, quiet <cichy
twardy 488 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 39 England
akt|-ywn|-ość 7 activity, being active <aktywny ~SFX:osc
budzić 211 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 8 effective <skutek ~ADJ:ny
Grecja 39 Greece
reprezent|-acja 2 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
bajka 1 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 30 cup (a trophy), goblet
tragedia 2 tragedy
kłamać 511 to lie, tell lies =skłamać
organiz|-ator 26 organiser <organizować #|one who
narzekać 118 to complain (about: na), moan
Julia 2 a first name
bomba 5 bomb
Rosj|-anin 146 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 372 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 68 a man’s name
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
uderzyć 15 to hit, to strike; (się) to bang oneself, to bump (against: o, w) =uderzać
do-|wol|-ny 0 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
komputer|-owy 0 computer- <komputer ~ADJ:owy
lew|-o 14 left (w lewo: to the left) <lewy
śledz|-ić 211 to follow, to track, to spy on <ślad #|(verb)
sekcja 2 section, department; post-mortem
Lech 116 a man’s name
pieprz|-yć 98 to screw; to talk rubbish (both vulgar); to pepper <pieprz #|(verb)
kodeks 3 code (of laws or rules)
reguła 125 rule, principle
Szwecja 39 Sweden
procedura 28 procedure
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 476 Belarus
o-|płat|-a 21 fee, charge <opłacić ~NOM:zero
zyskać 38 to gain, to win; to profit =zyskiwać
Berlin 254 Berlin
podlegać 23 to be subject to, to come under
ob-|sług|-a 61 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 882 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 4 understanding <zrozumieć ~NOM:vn
przywódca 44 leader
zima 5 winter
z-|niszcz|-enie 4 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 3 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 4 exercise <ćwiczyć ~NOM:vn
żółty 140 yellow
zależ|-n|-ość 7 dependence, relationship <zależny ~SFX:osc
debata 21 debate
skrzydło 115 wing
wy-|ścig 13 race <ścigać ~NOM:zero #out
zasób 256 resource, stock, supply
pacz|-ka 1 packet; parcel; group of friends <paka ~DIM:fn
o-|granicz|-ać 11 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf #||keep …ing
Śląsk 199 Silesia
sięgać 118 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 0 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 14 opposite, contrast <przeciwny ~SFX:stwo
medycyna 5 medicine (the science)
za-|rejestr|-ować 10 to register, to record; (się) to register, to sign up <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 14 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 3 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 254 Szczecin (a port city)
przy-|gotow|-ywać 110 to prepare, to get ready; (się) to get ready, to prepare (for: do, na) <przygotować =przygotować ~ASP:ipf
motyw 3 motive; motif, theme
muzułmanin 233 Muslim
rasa 5 race (of people); breed
wada 33 fault, defect, drawback
na-|ucza|-nie 4 teaching <nauczać ~NOM:vn
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
głup|-ota 21 stupidity, foolishness <głupi
moda 114 fashion
wnętrze 79 interior, inside
izba 5 chamber, house (of parliament); room
ostatecz|-ny 0 final, ultimate <ostatek ~ADJ:ny #the last
obaw|-a 5 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 263 finance, finances
z-|bliż|-ać 23 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf #||keep …ing
realny 8 real, actual; realistic, feasible
spodnie 224 trousers
widz 116 viewer, spectator <widzieć
mucha 129 fly (an insect); bow tie
do-|starcz|-ać 11 to deliver, to supply, to provide <dostarczyć =dostarczyć ~ASP:ipf #to someone|be enough|keep …ing
z-|łapać 131 to catch, to grab; (się) to grab hold (of: za); to get caught <łapać =łapać ~ASP:pf
s-|podobać 51 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 28 pension, retirement <emeryt #|-ure
infra-|struktur|-a 28 infrastructure <struktura #below
fałsz|-ywy 49 false, fake; insincere <fałsz #|(adjective)
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 26 editor, journalist <redagować #|one who
aborcja 2 abortion
stop 3 stop, halt; alloy (of metals)
aspekt 9 aspect
książę 837 prince, duke
Brazylia 39 Brazil
show 1044 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
trening 13 training, practice, workout <trenować
akt 466 act; (birth) certificate; nude (in art)
cień 159 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grafika 24 graphics, graphic art; print
grób 256 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 8 artificial, fake, false <sztuka ~ADJ:ny
z-|niszcz|-ony 19 ruined; worn <zniszczyć ~PART:ny
Holandia 39 the Netherlands, Holland
do-|starczyć 15 to deliver, to supply, to provide <starczyć =dostarczać #to someone|be enough
u-|trat|-a 21 loss <utracić ~NOM:zero
za-|kup 3 purchase; shopping (in the plural) <zakupić ~NOM:zero
powyż|-szy 139 the above, given above <powyżej #|of …
gen 3 gene
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 1 bathroom <łaźnia ~DIM:fn
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
kłopot 9 trouble, problem
słyn|-ny 8 famous, renowned <słynąć ~ADJ:ny
placówka 1 institution, facility; (diplomatic) post
info 54 info <informacja
Grzegorz 116 a man’s name
kontrakt 9 contract
Lublin 254 Lublin (a city in eastern Poland)
wiersz 56 poem, verse; line (of text)
pizza 27 pizza
Korea 2 Korea
publikować 12 to publish =opublikować
filozofia 2 philosophy
dziki 747 wild, savage
po-|roz-|mawi|-ać 123 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 28 letter (of the alphabet)
nóż 912 knife
Turcja 39 Turkey
kieszeń 121 pocket
kula 87 ball (sphere); bullet; crutch
szlak 13 trail, route
ciepł|-o 115 warmth, heat <ciepły
butelka 1 bottle
s-|komplikow|-any 0 complicated <skomplikować ~PART:ny
znacz|-ący 17 significant, meaningful <znaczyć ~PART:acy #mean
wy-|tłumacz|-yć 15 to explain, to account for; (się) to explain oneself, to make excuses <tłumaczyć =tłumaczyć ~ASP:pf
strój 120 outfit, dress, costume
trend 35 trend
jesień 121 autumn
bzdura 28 nonsense, rubbish
anioł 645 angel
branża 27 industry, line of business
faza 5 phase, stage
baba 5 (often rude) woman, old woman
litera|-cki 6 literary <literat ~ADJ:ski
biskup 53 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 888 (się) to pray =pomodlić
uroczyst|-ość 7 ceremony, celebration <uroczysty ~SFX:osc
żal 74 regret, sorrow; grudge
burza 27 storm, thunderstorm
Marcin 68 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 5 gate, gateway
pan|-n|-a 267 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
koło 539 wheel; circle
nota 21 mark, score; (diplomatic) note
potęż|-ny 8 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
księżnicz|-ka 1 princess <książę ~SFX:fem
arab|-ski 6 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
protest|-ować 160 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 50 constant, continuous <ciągnąć #|…-ed
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
Syria 39 Syria
kolekcja 2 collection
cytat 9 quotation, quote <cytować
po-|żar 30 fire, blaze <żar #all over
o-|tocz|-enie 4 surroundings <otoczyć ~NOM:vn
wy-|sił|-ek 29 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 29 meal <posilić ~NOM:ek
ciasto 697 cake; dough, pastry
barwa 5 colour, shade; tone (of a voice)
pasażer 134 passenger
prezyden|-cki 6 presidential <prezydent ~ADJ:ski
kon|-iecz|-n|-ość 7 necessity, need <konieczny ~SFX:osc
szczery 1077 sincere, honest, frank
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
król|-ewski 6 royal, king’s <król ~ADJ:ski #king|of …
nastrój 120 mood, atmosphere <nastroić
autor|-ka 1 author (a woman) <autor ~SFX:fem
departament 9 department (of a ministry)
odwiedzać 11 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
kupa 5 heap, pile; poo
duma 5 pride
przygoda 114 adventure
godny 8 worthy, dignified
kąt 155 corner; angle
wirus 195 virus
propaganda 33 propaganda
szok 13 shock
legenda 33 legend; key (to a map)
tempo 14 pace, speed, tempo
wy-|stąp|-ienie 4 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 4 education (what one has) <wykształcić ~NOM:vn
badać 11 to study, to research; to examine =zbadać
islam 3 Islam
Kanada 374 Canada
piękn|-o 14 beauty <piękny
gwałt 9 rape; violence
autor|-stwo 14 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 4 software <program #put on|(computer) program
s-|twierdz|-enie 4 statement, assertion <stwierdzić ~NOM:vn
maska 1 mask; bonnet (of a car)
wy-|jaśn|-iać 11 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <wyjaśnić =wyjaśnić ~ASP:ipf #||keep …ing
mają|-tek 29 property, estate, fortune <mieć ~NOM:ek
chłop 690 peasant; (informal) guy, bloke
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
po-|święc|-ić 75 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <święcić =poświęcać
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 57 small town <miasto ~DIM:fn
wieża 27 tower; rook (in chess)
za-|mieszkać 38 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 4 employment <zatrudnić ~NOM:vn
szary 170 grey; drab, ordinary
za-|chęc|-ać 11 to encourage <zachęcić =zachęcić ~ASP:ipf #||keep …ing
pokład 35 deck; (na pokładzie) on board; (coal) seam
top 3 top (clothing); top (of a ranking)
pozwol|-enie 4 permission, permit <pozwolić ~NOM:vn
trafiać 23 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) <trafić =trafić
świeży 1094 fresh, recent
defini|-cja 2 definition <definiować ~INTL:cja
ciśn|-ienie 4 pressure, blood pressure <cisnąć ~NOM:vn
okropny 8 terrible, awful, horrible
u-|ciecz|-ka 1 escape, flight <uciec ~NOM:ek
ekonomia 2 economics
u-|jawn|-ić 41 to reveal, to disclose; (się) to come to light, to show itself <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 31 officer (of the police or a similar service) <funkcja
dziewięć 340 nine
grzech 89 sin
Stanisław 68 a first name
laska 1 walking stick, cane; babe (slang)
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
koncepcja 2 concept, idea, plan
ton 3 tone, note
chrześcijań|-ski 6 Christian <chrześcijanin ~ADJ:ski
turysta 36 tourist
dwór 81 manor house; court; (na dworze) outside
prze-|kon|-any 0 convinced, sure (of: o) <przekonać ~PART:ny
as 71 ace
nie-|spodzi|-anka 1 surprise <spodziewać ~NOM:ek #not
załoga 225 crew, staff, workforce
kompleks 3 complex
po-|zbyć 996 (się) to get rid of <zbyć =pozbywać #done
Józef 68 a first name
prokurat|-ura 28 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 184 congratulations <gratulować
rzecznik 16 spokesperson; ombudsman, advocate
podłoga 225 floor
klatka 1 cage; stairwell; frame (of a film)
emi|-sja 2 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 2 coalition
marzyć 147 to dream (of: o), daydream
złodziej 1228 thief
bateria 2 battery; mixer tap
front 9 front, front line
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 431 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
wy-|jaśn|-ienie 4 explanation <wyjaśnić #make|clear|…-ing
po-|średn|-ictwo 14 mediation, agency; (za pośrednictwem) via <pośrednik #(faded)|middle
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
śnieg 13 snow
u-|ruch|-om|-ić 40 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 3 swimming pool; basin (of a river)
wątek 29 thread, plot, strand
toczyć 98 to roll; to wage (war); (się) to go on =potoczyć
róg 242 corner; horn
temat|-yka 24 subject matter, themes <temat ~INTL:yka
terapia 2 therapy, treatment
miliard 555 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 146 a Christian
rekord 35 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 4 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 57 egg <jajo ~DIM:fn
piętro 206 floor, storey
depresja 2 depression
ob-|jaw 3 symptom, sign <objawić ~NOM:zero
grec|-ki 6 Greek <Grecja ~ADJ:ski
Franciszek 97 a man’s name
trudn|-ość 7 difficulty <trudny ~SFX:osc
telewiz|-or 42 television set, TV <telewizja #|thing that
kradz|-ież 93 theft, stealing <kraść #|(noun)
honor 30 honour
autor|-ski 6 author’s, copyright; original <autor ~ADJ:ski
Tom 68 a man’s name
tom 3 volume (a book in a set)
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 522 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
do-|wód|-ca 44 commander <dowodzić ~SFX:agent
ufać 118 to trust =zaufać
lokal|-izacja 2 location, site; locating <lokalizować ~INTL:cja #local
msza 189 mass (in church)
metal 69 metal; heavy-metal fan (slang)
za-|pach 89 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
prezent|-acja 2 presentation <prezentować ~INTL:cja
krąg 415 circle, ring
charakteryst|-yczny 8 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 28 final secondary-school exam
o-|garnąć 88 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <garnąć =ogarniać #all around|gather
od-|nies|-ienie 4 reference <odnieść ~NOM:vn
kibic 104 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 7 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 812 several dozen (20 to 99) <kilka
chemia 2 chemistry; chemicals; (informal) chemo
hala 87 large hall, sports hall; mountain pasture
ocean 3 ocean
targ 13 market; (in the plural) trade fair
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
kongres 3 congress, convention
dziura 28 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 37 power station, power plant <elektryczny ~SFX:place
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
bar 30 bar, snack bar
dol|-ina 5 valley <dół #|(noun)
szkoda 114 a pity, a shame (szkoda, że …); harm, damage
kapitał 48 capital (money)
płac|-a 27 pay, wages, salary <płacić
adwokat 34 lawyer, barrister
rzeczyw|-isty 78 real, actual <rzecz #|(adjective)
inteligent|-ny 8 intelligent, clever <inteligencja ~ADJ:ny
runda 33 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 125 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 1 dress <suknia ~DIM:fn
dekada 33 decade
regul|-acja 2 regulation, adjustment <regulować ~INTL:cja
Jerzy 487 a first name
rejestr 30 register, record
komplet|-ny 8 complete, total <komplet ~ADJ:ny
obiet|-nica 27 promise <obiecać #|thing
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 866 tear, teardrop
po-|mieszcz|-enie 4 room, space <pomieścić ~NOM:vn
cmentarz 56 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 2 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
mila 87 mile
substancja 2 substance
u-|bez-|piecz|-enie 4 insurance <ubezpieczyć ~NOM:vn
skupiać 118 to gather, to focus; (się) to concentrate <skupić =skupić
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
plik 13 (computer) file; bundle, wad
rejestr|-acja 2 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 4 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 4 assurance <zapewnić ~NOM:vn
u-|woln|-ić 41 to free, to release; (się) to free oneself, to get rid (of: od) <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 26 (film, theatre) director
sekretarz 31 secretary (of an organisation, of state)
dialog 13 dialogue
u-|do-|stęp|-n|-ić 41 to make available, to share <dostępny =udostępniać ~VRB:ić #make
powtórzyć 15 to repeat; to revise (for a test); (się) to happen again; to repeat oneself =powtarzać
prze-|kracz|-ać 11 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf #||keep …ing
wy-|bit|-ny 8 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 2 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 103 Rome
dług 13 debt
malować 12 to paint; (się) to put on make-up; to show (on somebody’s face: na) =namalować
willa 87 villa, detached house
z-|więk|-sz|-ać 11 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 5 layer; (social) class
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 2 licence
parafia 2 parish
pas|-ek 20 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 743 twenty
morder|-ca 44 murderer, killer <mordować ~SFX:agent
urocz|-y 17 charming, lovely <urok
suchy 405 dry
piekło 361 hell
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 266 to congratulate =pogratulować
o-|drob|-ina 5 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
z-|god|-ny 8 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 236 pig; swine (a person)
po-|łoż|-enie 4 location, position <położyć ~NOM:vn
kół|-ko 57 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
reagować 45 to react, to respond (to: na) =zareagować
Mateusz 104 a first name
Egipt 210 Egypt
brzuch 209 stomach, belly
zapas 3 supply, stock, reserve; (zapasy) wrestling
walić 259 to bang, to hit; (się) to collapse =walnąć
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
danie 4 dish, course (of a meal)
strzał 48 shot <strzelić
cen|-ny 8 valuable, precious <cena ~ADJ:ny
język|-owy 0 language-, linguistic <język ~ADJ:owy
eksperyment 9 experiment
robot 181 robot; (kitchen) food processor
ulec 350 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
o-|cen|-ić 122 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 40 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <łatwy =załatwiać ~VRB:ić #make
tył|-ek 20 bottom, bum <tył ~DIM:m
mem 3 meme
lada 33 counter (in a shop)
interpret|-acja 2 interpretation <interpretować ~INTL:cja
studium 65 study (of a subject); training college
katolik 16 Catholic (a person)
zdolny 8 able, gifted; capable (of: do)
uderz|-enie 4 blow, hit, stroke <uderzyć ~NOM:vn
zdoby|-wać 11 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) <zdobyć =zdobyć ~ASP:ipf #|keep …ing
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
dramat 9 drama; tragedy
z-|woln|-ienie 4 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 97 uncle <wuj #|little, fondly
głód 91 hunger, famine
zawart|-ość 7 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 1042 senator <senat #|one who
łeb 862 head (of an animal); nut, head (informal)
po-|szuk|-iwać 166 to search for, to seek <poszukać ~ASP:ipf
krzywda 33 harm, wrong, injustice
mniej|-sz|-ość 7 minority <mniejszy ~SFX:osc
dwój|-ka 1 two, number two; pair <dwa #|thing
węgier|-ski 6 Hungarian <Węgier ~ADJ:ski
autostrada 33 motorway
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
frank 55 franc
godn|-ość 7 dignity; surname (formal) <godny ~SFX:osc
od-|wołać 38 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
plot|-ka 1 rumour, piece of gossip <pleść ~NOM:ek
przyjaźń 121 friendship
dama 5 lady; queen (in cards)
urlop 3 holiday, leave (from work)
s-|pytać 38 to ask <pytać =pytać #done
potencjał 48 potential
teledysk 13 music video
u-|koch|-any 1122 beloved, favourite <kochać ~PART:ny #done
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
po-|szukać 123 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 7 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 12 to ignore =zignorować
tęsknić 399 to miss, to long (for: za) =zatęsknić
zegar|-ek 20 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce; (się) to fall, to go down <niski =obniżać ~VRB:ić #make|low
singiel 1048 single person; single (record)
z-|głasz|-ać 11 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf #||keep …ing
dziecięc|-y 17 children’s, child’s; childlike <dziecko
róża 27 rose
wilk 55 wolf
senat 9 senate, upper house of parliament
do-|cen|-iać 11 to appreciate, to value <docenić =docenić ~ASP:ipf #||keep …ing
drewno 285 wood, timber
lis 402 fox; sly person
stres 3 stress
za-|burz|-enie 4 disorder <zaburzyć ~NOM:vn
mazowie|-cki 6 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 60 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 5 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 6 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
cal 145 inch
sumienie 4 conscience
po-|starać 395 (się) to try, to make an effort <starać =starać ~ASP:pf
samot|-ny 8 lonely, solitary, single <sam ~ADJ:ny
salon 3 living room, lounge; salon, showroom
wyposaż|-enie 4 equipment <wyposażyć ~NOM:vn
komiks 3 comic, comic book
kobiec|-y 17 feminine, female, women’s <kobieta
remont 9 renovation, repairs, redecorating
kwalifik|-acja 2 qualification <kwalifikować ~INTL:cja
poeta 96 poet
dystans 186 distance; detachment, reserve
oblicze 917 face (literary); (w obliczu) in the face of
udo 262 thigh
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 4 birth <urodzić ~NOM:vn
obiecać 132 to promise =obiecywać
Wojciech 116 a first name
z-|dążyć 505 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 23 to beg, to implore
do-|jś|-cie 43 access, approach <dojść ~NOM:vn
u-|kry|-cie 43 hiding, concealment <ukryć ~NOM:vn
banda 33 gang, bunch
okręt 9 ship, warship
Mikołaj 534 a man’s name; Santa Claus
federacja 2 federation
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 28 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Francuz 53 Frenchman <Francja
korzeń 159 root
po-|z-|o-|staw|-ić 40 to leave, to leave behind <zostawić =pozostawiać #behind
moralny 8 moral
lokal 69 premises; bar, restaurant
oper|-ator 26 operator (of a machine, a camera, a network) <operować #|one who
za-|rządz|-ać 11 to manage, to run; to order <zarządzić =zarządzić ~ASP:ipf #(faded)|rule|(verb)
terror|-ysta 36 terrorist <terror ~INTL:ista
u-|grup|-owanie 4 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 2 review (of a book, a film)
pasja 2 passion
u-|ży|-tek 29 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 4 requirement <wymagać ~NOM:vn
domagać 118 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
sam|-o-|dziel|-ny 8 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 1185 to run out, to be missing <braknąć =brakować
torba 1100 bag
Gdynia 479 Gdynia (a port city)
obydwa 924 both <dwa
na-|rodz|-enie 4 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 259 to praise; (się) to boast, to show off =pochwalić
korporacja 2 corporation, large company
kolor|-owy 49 colourful, coloured <kolor ~ADJ:owy
echo 264 echo
taśma 5 tape, band; (conveyor) belt
prze-|wid|-ywać 110 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
bad|-awczy 17 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 24 epoch, era, age
róż|-owy 49 pink <róża ~ADJ:owy
prze-|szkod|-a 114 obstacle, hindrance <przeszkodzić ~NOM:zero
piąt|-ka 1 a five (number, school mark); high five <piąty #|thing
kosmos 3 outer space, cosmos
akademi|-cki 6 academic, university <akademia ~ADJ:ski
przeciętny 8 average, ordinary, mediocre
sól 1056 salt
fabuła 125 plot, story (of a film or book)
referendum 65 referendum
inspir|-acja 2 inspiration <inspirować ~INTL:cja
Bydgoszcz 686 Bydgoszcz (a city in Poland)
magia 2 magic
wy-|woł|-ywać 110 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 11 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 395 to manage (to do something)
serwer 42 server (computer)
toler|-ancja 2 tolerance <tolerować ~INTL:cja
Białystok 658 Białystok (a city in eastern Poland)
biblia 2 the Bible
żałos|-ny 207 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 2 closing down, liquidation, removal <likwidować ~INTL:cja
za-|łoż|-yciel 82 founder <założyć ~SFX:agent
za-|prosz|-enie 4 invitation <zaprosić ~NOM:vn
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
równ|-ość 7 equality <równy ~SFX:osc
elita 21 elite
z-|muszać 11 to force, to make (someone do something); (się) to force oneself (to: do) <zmusić =zmusić ~ASP:ipf
Czechy 95 the Czech Republic, Czechia; Bohemia
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 97 marshal; speaker (of parliament)
mata 21 mat
po-|grzeb 3 funeral <pogrzebać ~NOM:zero #done|bury
polec|-enie 4 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
doba 237 24 hours, day and night; era
wy-|różn|-iać 11 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-enie 4 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 2 ideology
dieta 21 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
końc|-owy 0 final, closing <koniec ~ADJ:owy #end|of …
zbior|-nik 18 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 4 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 4 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 7 audience, spectators, the public <publiczny ~SFX:osc
nick 900 username, (online) nickname
olej 935 oil (for cooking, for an engine)
debil 82 (insulting) moron, idiot
start|-ować 45 to start, to take off; to compete <start =wystartować ~VRB:ować
aktual|-izacja 2 update, updating <aktualizować ~INTL:cja #current
szal|-ony 19 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 43 undertaking, venture <przedsięwziąć ~NOM:vn
szyja 204 neck
u-|do-|stęp|-n|-iać 11 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
feder|-alny 0 federal <federacja ~INTL:alny
pra|-nie 4 laundry, washing <prać ~NOM:vn
kiepski 6 lousy, poor, bad
Karol 116 a man’s name
delikatny 8 delicate, gentle
osobny 0 separate
u-|kraść 607 to steal <kraść =kraść ~ASP:pf
częsty 130 frequent, common
świąt|-ynia 236 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 11 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 27 the left (in politics) <lewy #|thing
gala 87 gala, awards ceremony
nud|-ny 8 boring, dull <nuda ~ADJ:ny
masło 300 butter
mit 9 myth
logika 24 logic
rocz|-ek 1022 first birthday; a year old <rok ~DIM:m
miecz 56 sword
rol|-nicz|-y 17 agricultural, farming <rolnik
szkod|-liwy 49 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
przysięgać 25 to swear, to vow <przysiąc =przysiąc
kalendarz 56 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
sam|-o-|rząd 35 local government, self-government <rząd ~CMP:compound #self||government
tyl|-ny 0 back, rear <tył ~ADJ:ny
wstydz|-ić 420 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 21 rocket, missile; (tennis) racket
interwen|-cja 2 intervention <interweniować ~INTL:cja
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
rock 18 rock (music)
nie-|bez-|piecz|-eństwo 14 danger <niebezpieczny ~SFX:stwo
sos 3 sauce, gravy, dressing
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
redak|-cja 2 editorial office, editors; editing <redagować ~INTL:cja
zatoka 24 bay, gulf; sinus
sława 5 fame; celebrity
imperium 65 empire
Donald 235 a man’s name
tajemn|-icz|-y 17 mysterious <tajemnica
radzie|-cki 6 Soviet <rada ~ADJ:ski #council
agresja 2 aggression
po-|mor|-ski 6 of Pomerania, Pomeranian <Pomorze ~ADJ:ski #along|sea
Toruń 589 Toruń (a city)
obchód 91 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 44 adviser, consultant <doradzić ~SFX:agent
o-|kręg 13 district; (electoral) constituency <krąg #around
ginąć 523 to perish, to be killed; to get lost =zginąć
cywilizacja 2 civilisation
transmi|-sja 2 broadcast, transmission <transmitować ~INTL:cja
reprezent|-ant 34 representative; (national) team player <reprezentować #|one who
sław|-ny 8 famous <sława ~ADJ:ny
obiec|-ywać 564 to promise <obiecać =obiecać ~ASP:ipf
prze-|widzieć 1014 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 5 alternative
kumpel 842 mate, pal
za-|baw|-ka 1 toy <zabawa #||thing
zajebisty 78 fucking great (vulgar, very common in slang)
za-|twierdzić 60 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 28 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 31 farmer; host, landlord
minimum 65 minimum, at least
personel 69 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 4 demand <żądać ~NOM:vn
mijać 11 to pass, go by; (się) to pass each other, to just miss each other <minąć =minąć
szafa 5 wardrobe, cupboard
arena 5 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
pań|-ski 6 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 104 a first name
o-|siągać 11 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
morda 33 muzzle, snout; gob (rude)
instrument 9 instrument
nastolatek 148 teenager
spraw|-o-|zda|-nie 4 report, account <sprawa ~CMP:compound #matter||give
po-|wołać 38 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
do-|staw|-ca 44 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 21 a first name
ego 54 ego
kolej|-n|-ość 7 order, sequence <kolejny ~SFX:osc
u-|rodz|-ony 19 born <urodzić ~PART:ny
Hitler 387 Hitler
o-|puszczać 11 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <opuścić =opuścić ~ASP:ipf
era 28 era, age
u-|szkodz|-enie 4 damage <uszkodzić ~NOM:vn
kryterium 65 criterion
we-|zwa|-nie 4 call, summons <wezwać ~NOM:vn
mina 5 expression, face; mine (explosive)
po-|równ|-ywać 110 to compare <porównać =porównać ~ASP:ipf
smak|-ować 45 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 116 a first name
architekt|-ura 28 architecture <architekt #|-ure
kopia 2 copy
papieros 71 cigarette <papier
wesel|-e 79 wedding reception, wedding <wesoły
kwas 3 acid
diabeł 724 devil
Irlandia 39 Ireland
tabletka 1 tablet, pill
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
sowiecki 6 Soviet (often disapproving)
u-|br|-any 0 dressed (in: w) <ubrać ~PART:ny
motyw|-acja 2 motivation <motywować ~INTL:cja
chmura 28 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 69 scandal, outrage
archiwum 65 archive, archives
dominować 45 to dominate, to prevail =zdominować
laptop 195 laptop
rzadki 197 rare; thin, runny, sparse
kraść 832 to steal =ukraść
za-|bronić 122 to forbid, to ban <bronić =zabraniać #shut
zaleta 21 advantage, virtue, good point
prawd|-o-|podob|-ny 8 probable, likely <prawda ~CMP:compound #truth||like
łapać 238 to catch, to grab; (się) to grab hold (of: za); to get caught =złapać
gardło 115 throat
s-|przeciw 3 objection, opposition <sprzeciwić ~NOM:zero
o-|skarż|-ony 437 the accused, defendant <oskarżyć ~PART:ny
pierścień 159 ring
prysznic 1005 shower (in a bathroom)
poezja 2 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
strzel|-ić 52 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 33 a woman’s name
lustro 206 mirror
inteligencja 2 intelligence; intelligentsia
awans 186 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 8 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 33 poverty; trouble
smutek 29 sadness, sorrow
Tadeusz 104 a man’s name
kryt|-yk 16 critic, reviewer <krytyka
mobilny 0 mobile
biologia 2 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
absolwent 34 graduate, former student
wy-|starcz|-ający 17 sufficient <wystarczać ~PART:acy
łaska 24 grace, mercy, favour
sond|-aż 85 opinion poll, survey <sondować #|-age
anime 54 anime (Japanese animation)
sojusz 532 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny #church|of …
pożycz|-ka 1 loan <pożyczyć ~NOM:ek
warzywo 14 vegetable
now|-ość 7 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 184 negotiations, talks <negocjować #|-tion
indyj|-ski 6 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 8 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
pierwot|-ny 8 original, primary; primeval <pierwszy ~ADJ:ny
koszula 87 shirt
przeraż|-ający 17 terrifying <przerażać ~PART:acy
kolumna 5 column; loudspeaker
szkodz|-ić 286 to harm, to be bad for <szkoda =zaszkodzić #harm|(verb)
nie-|wol|-nik 16 slave <niewola ~SFX:nik
rad|-ny 205 councillor <rada ~ADJ:ny #council
szczegół|-owy 49 detailed <szczegół ~ADJ:owy
gang 13 gang
słuszny 8 right, fair, justified
transakcja 2 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
zł|-ość 7 anger, spite <zły ~SFX:osc
Portugalia 39 Portugal
por 42 pore (in the skin); leek
s-|kontakt|-ować 277 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
trój|-ka 1 three, number three; group of three <trzy #|thing
o-|taczać 11 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 4 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 991 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 4 compensation, damages <szkoda #un-|harm
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
żądać 11 to demand =zażądać
atrakc|-yjny 8 attractive <atrakcja ~INTL:yjny
ścigać 11 to chase, to pursue; (się) to race
skarga 61 complaint
dziesiąt|-ka 1 ten, number ten; (plural) dozens <dziesięć #|thing
chuj|-owy 0 shitty, crap (vulgar) <chuj ~ADJ:owy
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 6 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 1 cube; ankle; dice <kość ~DIM:fn
sfera 28 sphere, area
towarzysz 31 companion; comrade
trag|-iczny 8 tragic <tragedia ~INTL:yczny
liść 853 leaf
pieśń 965 song (solemn or traditional), hymn
grosz 56 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 4 study, paper; working out <opracować ~NOM:vn
Edward 235 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
gol 303 goal (in sport)
kompetencja 2 competence, skill; powers (in the plural)
głos|-ić 299 to proclaim, to preach <głos #|(verb)
dyskutować 12 to discuss, to debate =przedyskutować
olbrzym|-i 58 huge, gigantic <olbrzym
Stefan 68 a man’s name
wład|-ca 44 ruler, sovereign <władać ~SFX:agent
zlec|-enie 4 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 4 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 2 integration <integrować ~INTL:cja
Ukrain|-iec 161 Ukrainian (a man) <Ukraina ~SFX:inhab
z-|walcz|-ać 11 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf #||keep …ing
kolonia 2 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
Kinga 61 a woman’s name
u-|praw|-n|-ienie 4 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 40 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 2 orientation; sense of direction <orientować ~INTL:cja
centrala 87 headquarters, head office; switchboard
łańcuch 209 chain
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 2 pressure
Argentyna 105 Argentina
turyst|-yka 24 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 257 tribe
Rafał 203 a man’s name
sprzątać 11 to clean, to tidy up, to clear away =posprzątać
brzydki 197 ugly; nasty, bad
Iran 103 Iran
legia 2 legion (as in the French Foreign Legion)
u-|czc|-iwy 49 honest, fair <uczcić #||(adjective)
konwencja 2 convention
wy-|puścić 106 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 8 hungry <głód ~ADJ:ny
aktor|-ka 1 actress <aktor ~SFX:fem
wielkopols|-ki 6 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
pod-|sum|-owa|-nie 4 summary <podsumować ~NOM:vn
warta 21 guard, guard duty
dążyć 240 to strive (for: do), to aim (at: do)
chwał|-a 125 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 11 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 2 discrimination <dyskryminować ~INTL:cja
z-|badać 38 to examine, to investigate, to test <badać =badać ~ASP:pf
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
roz-|wini|-ęty 46 developed, advanced <rozwinąć ~PART:ny
rozum 3 reason, mind, intellect
próg 242 threshold, doorstep
sport|-owiec 107 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
legalny 8 legal, lawful
Dania 39 Denmark
totalny 0 total, complete
liberal|-ny 8 liberal <liberał ~ADJ:ny
ambasador 467 ambassador
Irak 234 Iraq
obręb 3 area, bounds; (w obrębie) within
korytarz 56 corridor, hallway
grzyb 402 mushroom, fungus
brud|-ny 8 dirty <brud ~ADJ:ny
za-|tytuł|-ować 59 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 2 cola
do-|puścić 106 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
bój 120 battle, combat
przywilej 74 privilege
cen|-ić 687 to value, to think highly of <cena #|(verb)
gór|-ski 6 mountain-, of the mountains <góra ~ADJ:ski
pop 3 pop (music)
za-|wiesić 124 to hang up; to suspend; (się) to freeze, to hang (of a computer) <wieszać =zawieszać #for keeps
po-|pełn|-iać 11 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf #||keep …ing
portret 9 portrait
we-|zwać 153 to summon, to call <zwać =wzywać #up
junior 26 junior (in sport or a firm)
puścić 106 to let go, to release; to play (music) =puszczać
kontynent 9 continent
Mariusz 104 a man’s name
instal|-acja 2 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
szerok|-ość 7 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 16 miner <góra ~SFX:nik
o-|płacać 11 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 1 a first name
paznokieć 545 nail (on a finger or toe)
między-|czas 3 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 8 lovely, pretty
kuzyn 53 cousin
u-|kar|-ać 623 to punish <karać =karać ~ASP:pf
za-|mieścić 106 to publish, to post, to place <mieścić =zamieszczać #to a place
Antoni 646 a man’s name
po-|równ|-ać 38 to compare <równać =porównywać #done
ob-|sług|-iwać 166 to serve (customers); to operate (a machine); (się) to serve oneself, to help oneself <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 20 sack, bag <wór ~DIM:m
na-|rusz|-enie 4 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 65 laboratory, lab
dot|-acja 2 subsidy, grant <dotować ~INTL:cja
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
waluta 21 currency
domena 5 domain, field; (internet) domain
gest 86 gesture
gust 781 taste (what one likes)
ropa 5 crude oil, petroleum; pus
oś 946 axis; axle
po-|dziwiać 11 to admire <dziwić #(faded)|wonder
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
komun|-ista 36 communist <komunizm ~INTL:ista
o-|pan|-ować 10 to bring under control; to master (a skill); (się) to control oneself, to calm down <panować =opanowywać #all over|master
chęt|-ny 8 willing, eager, keen <chęć ~ADJ:ny
przepływ 3 flow <przepływać
za-|głos|-ować 90 to vote <głosować =głosować ~ASP:pf
staw 3 pond; joint (in the body)
ob-|wód 91 circumference; circuit; district <obwodzić ~NOM:zero
współ-|prac|-ownik 16 co-worker, associate, collaborator <pracownik
Beata 21 a woman’s name
kopać 238 to dig; to kick =wykopać
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 43 takeover; excitement <przejąć ~NOM:vn
zdrad|-a 33 betrayal, treason; infidelity <zdradzić
łódz|-ki 6 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 4 arrest <aresztować ~NOM:vn
wisieć 1156 to hang
wz-|górz|-e 79 hill <góra #up
Litwa 105 Lithuania
Wikipedia 39 Wikipedia
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
van 71 van, people carrier
końc|-ówka 1 ending, final part; tip <końcowy ~SFX:owka #end|the … one
sprawiedliwy 49 just, fair
ankieta 21 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 21 fleet
Rzeszów 304 Rzeszów (a city in Poland)
marynar|-ka 1 jacket (of a suit); navy <marynarz #|thing
nerw 3 nerve
pieszy 139 walking, on foot; pedestrian
kult 9 cult, worship
intencja 2 intention
bieżący 17 current; running (water)
wygod|-ny 8 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 139 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 4 pollution <zanieczyścić ~NOM:vn
Katarzyna 5 a first name
piln|-ować 12 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 211 to gather, to collect; (się) to gather; to pile up <gromada =zgromadzić #|(verb)
od-|woła|-nie 4 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 2 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 351 Opole (a city)
czekolada 33 chocolate
u-|sta|-l|-enie 4 finding, arrangement <ustalić ~NOM:vn
makijaż 85 make-up
z-|gromadz|-ić 60 to gather, to collect, to assemble; (się) to gather, to assemble; to pile up <gromadzić =gromadzić ~ASP:pf
filtr 324 filter
s-|kraj|-ny 8 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready; (się) to get (oneself) ready =przyszykować
stal 293 steel
za-|pal|-enie 4 inflammation <zapalić ~NOM:vn #starting|burn
Szwajcaria 39 Switzerland
spektakl 69 performance, show, play
nagły 50 sudden, urgent
tendencja 2 tendency, trend
wy-|buchnąć 1170 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 156 girl (literary); (plural) girls
trawa 5 grass
randka 1 date (a romantic meeting)
wart|-ości|-owy 49 valuable <wartość ~ADJ:owy
orzeł 940 eagle; (orzeł czy reszka) heads
Zbigniew 68 a man’s name
meksyk|-ański 6 Mexican <Meksyk ~ADJ:ski
figura 28 figure, shape; statue; chess piece
ćwiczyć 98 to practise, to exercise, to train =poćwiczyć
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Bruksela 39 Brussels
antena 5 aerial, antenna; (na antenie) on air
po-|z-|o-|staw|-iać 11 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf #||||keep …ing
toaleta 21 toilet
mokry 170 wet
nagi 223 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 49 raw; strict, severe, harsh
gubernator 26 governor
mięsień 554 muscle <mięso
inwest|-or 26 investor <inwestować #|one who
rezygn|-acja 2 resignation, giving up <rezygnować ~INTL:cja
krawędź 414 edge, brink
praw|-ica 27 the right (in politics) <prawy #|thing
kancelaria 2 law firm, office; chancellery
ś-|cis|-ły 373 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 39 Norway
konsum|-ent 34 consumer <konsumować #|one who
gwaranc|-ja 2 guarantee, warranty <gwarantować #|(noun)
deska 1 board, plank
izrael|-ski 6 Israeli <Izrael ~ADJ:ski
stara|-nie 4 effort <starać ~NOM:vn
smok 55 dragon
z-|nies|-ienie 4 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn #off|carry
od-|dych|-ać 23 to breathe <dychać =odetchnąć #(faded)
ambasada 33 embassy
Ryszard 235 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 27 town house, old block of flats <kamień #|thing
generacja 2 generation
tabela 87 table (of data), chart
wy-|płat|-a 21 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 4 link, connection <powiązać ~NOM:vn
prywatn|-ość 7 privacy <prywatny ~SFX:osc
klinika 24 clinic, teaching hospital
Olsztyn 254 Olsztyn (a city in north-east Poland)
za-|trud|-n|-i|-ony 19 employed <zatrudnić ~PART:ny
ulegać 23 to give in, to yield; to undergo <ulec =ulec
Kazimierz 534 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 69 appeal; assembly, roll call
piłk|-ar|-ski 6 football (match, club) <piłkarz ~ADJ:ski
tron 3 throne
pojemn|-ość 7 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 4 treatment <traktować ~NOM:vn
zupa 5 soup
za-|mieszk|-iwać 166 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
duch|-owy 0 spiritual <duch ~ADJ:owy
łapa 5 paw; hand, mitt (informal)
transfer 30 transfer
kilkaset 813 several hundred <kilka
Sara 28 a woman’s name
kij 217 stick, pole
krowa 117 cow
cenzura 28 censorship
radykalny 8 radical, drastic
lek|-ar|-ski 6 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 61 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
zabytek 29 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
lubel|-ski 6 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 68 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dziwka 1 whore (vulgar)
dyscyplina 5 discipline; branch (of sport, science)
prze-|nies|-ienie 4 transfer <przenieść ~NOM:vn
suka 24 female dog; bitch (an insult)
chaos 3 chaos
piw|-nica 27 cellar, basement <piwo #beer|place for
dystrybu|-cja 2 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 49 disgusting, revolting <obrzydzić ~ADJ:liwy
ciekaw|-ost|-ka 1 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
Ida 33 a woman’s name
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
u-|zbroj|-ony 19 armed <uzbroić ~PART:ny
rzesza 27 crowd, throng, masses; (Rzesza) Reich
Joanna 5 a first name
z-|włok|-a 24 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
marketing 13 marketing
komenda 33 command; police headquarters
troska 24 care, concern, worry
okup|-acja 2 occupation (by an army) <okupować ~INTL:cja
polecić 75 to recommend; to instruct, to order =polecać
za-|sad|-niczy 17 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 4 vocation, calling; call-up <powołać ~NOM:vn
ob-|alić 52 to overthrow, topple; to refute <walić =obalać #over|knock down
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
Rumunia 39 Romania
miękki 197 soft
Słowacja 39 Slovakia
śmierdzieć 1091 to stink, to smell bad
skutecz|-n|-ość 7 effectiveness <skuteczny ~SFX:osc
szyba 5 window pane, sheet of glass
Małgorzata 21 a first name
po-|rząd|-ny 8 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 31 genius
płuco 264 lung
pod-|wyż|-ka 1 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
od-|set|-ek 20 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
bad|-acz 31 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 28 cathedral; university department
polowa|-nie 4 hunt, hunting <polować ~NOM:vn
przyjazn|-y 597 friendly <przyjaźń
tarcza 27 shield; target; dial, disc
Roman 68 a man’s name
czapka 1 cap, hat
koszmar 30 nightmare
etniczny 0 ethnic
ture|-cki 6 Turkish <Turek ~ADJ:ski
portfel 145 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 4 suspension <zawiesić ~NOM:vn
płaski 6 flat
marny 8 poor, meagre, miserable
kardynał 203 cardinal
notat|-ka 1 note, memo <notować ~NOM:ek
kształt|-ować 12 to shape, form; (się) to take shape, to form <kształt =ukształtować ~VRB:ować
raj 74 paradise
osa 5 wasp
formuła 125 formula, set form of words
log|-iczny 8 logical <logika ~INTL:yczny
Austria 39 Austria
identyczny 0 identical
znakomity 140 excellent, superb, outstanding
wy-|wodz|-ić 332 to derive; (się) to come (from: z) <wodzić =wywieść #out
Kijów 304 Kyiv
tura 28 round (of voting, talks)
roz-|szerz|-enie 4 extension, widening <rozszerzyć ~NOM:vn
Belgia 39 Belgium
kontynu|-acja 2 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 1 heroine; main character (a woman) <bohater ~SFX:fem
senior 26 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 4 radiation <promieniować ~NOM:vn
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
Serbia 39 Serbia
czerpać 238 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 68 an Arab
Barcelona 105 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 297 minutes, official report; protocol
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 138 Chicago
Smoleńsk 199 Smolensk (a city in Russia)
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 43 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 11 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 2 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 6 Brazilian <Brazylia ~ADJ:ski
team 3 team
studen|-cki 6 student-, students’ <student ~ADJ:ski
pudeł|-ko 57 box, small box <pudło ~DIM:fn
wy-|pełn|-iać 11 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
od-|d|-any 0 devoted <oddać ~PART:ny #away|give
toreb|-ka 1 handbag; small bag, packet <torba ~DIM:fn
za-|ginąć 185 to go missing, to get lost <ginąć =ginąć #away
o-|czyśc|-ić 106 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 48 original
półka 1 shelf
oszczędn|-ość 7 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 210 Madrid
z-|biór|-ka 1 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 4 query, inquiry <zapytać ~NOM:vn
ceremonia 2 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 29 sand
cierp|-liw|-ość 7 patience <cierpliwy ~SFX:osc
ze-|mst|-a 179 revenge <zemścić #|avenge
technikum 65 technical secondary school
pielęgn|-iar|-ka 1 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 2 manipulation <manipulować ~INTL:cja
szkło 361 glass (the material)
od-|czu|-cie 43 feeling, sensation <odczuć ~NOM:vn
kosz 56 basket, bin; basketball (informal)
lew 850 lion
skromny 8 modest, humble
za-|trzyma|-nie 4 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 6 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
twierdza 27 fortress, stronghold
daw|-ka 1 dose <dawać ~NOM:ek
rzym|-ski 6 Roman <Rzym ~ADJ:ski
dochodz|-enie 4 investigation <dochodzić ~NOM:vn
smacz|-ny 8 tasty, delicious <smak ~ADJ:ny
uniwersalny 8 universal; all-purpose
za-|reagować 277 to react, to respond <reagować =reagować ~ASP:pf
robocz|-y 17 working, work; draft <robota
inspirować 12 to inspire =zainspirować
ewolucja 2 evolution
alarm 3 alarm, alert
Dawid 235 a man’s name
przod|-ek 97 ancestor, forefather <przód #|one who
kurtka 1 jacket
parking 13 car park
puszcza 27 primeval forest, wilderness
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
bez-|roboci|-e 79 unemployment <robota
powiat|-owy 0 county, district <powiat ~ADJ:owy
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
boles|-ny 207 painful, sore <ból ~ADJ:ny
tunel 69 tunnel
za-|rob|-ek 29 earnings, pay <zarobić ~NOM:ek
witryna 5 website; shop window, display case
potęga 61 power, might
roz-|szerz|-yć 15 to widen, to extend, to expand; (się) to widen, to spread <szerzyć =rozszerzać #outwards
po-|godzić 580 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 33 advice, consultation <poradzić ~NOM:zero
na-|razić 165 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <razić =narażać #|strike
Maryja 871 the Virgin Mary
na-|rod|-ow|-ość 7 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 4 desire, wish; thirst <pragnąć ~NOM:vn
serb|-ski 6 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 68 guardian, carer, supervisor <opieka #|one who
kłócić 383 (się) to quarrel, argue =pokłócić
meta 21 finishing line, finish
tlen 3 oxygen
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
jama 5 pit, den, burrow; cavity
wąż 1137 snake; hose
prze-|sła|-nie 4 message (of a book, a film) <przesłać ~NOM:vn
moneta 21 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
metro 878 underground, metro
s-|pełn|-ienie 4 fulfilment <spełnić ~NOM:vn
do-|rastać 23 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
prze-|praszać 23 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
tatu|-aż 85 tattoo <tatuować #|-age
lina 5 rope, cable
rywal 82 rival
jedn|-ość 7 unity, oneness <jeden ~SFX:osc
z-|mniej|-sz|-ać 11 to reduce, to decrease; (się) to decrease, to get smaller <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 3 headquarters, (general) staff; team
masakra 28 massacre; disaster (informal)
ryj 217 snout (of a pig); mug, face (rude) <ryć
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 90 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 23 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywal|-izacja 2 rivalry, competition <rywalizować ~INTL:cja #rival
po-|mijać 11 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 1136 narrow, tight
Artur 134 a man’s name
blok|-ada 33 blockade, block; lock <blokować #|(noun)
korek 20 cork, stopper; traffic jam
o-|głasz|-ać 11 to announce, to declare <ogłosić =ogłosić ~ASP:ipf #||keep …ing
skała 125 rock, crag
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 3 anthem, hymn
homo|seksual|-ista 36 homosexual, gay man <homoseksualny
Karol|-ina 5 a woman’s name <Karol #|(noun)
za-|trud|-n|-ić 41 to employ, to hire, to take on; (się) to take a job <trudnić =zatrudniać #done
panel 69 panel; panel discussion; laminate floorboard
po-|mylić 52 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 3 rules, regulations
słab|-ość 7 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 114 freedom, ease
słowa|-cki 6 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
gniew 3 anger, wrath
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniazdo 769 nest; electric socket
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <stosować =dostosowywać #to fit
zdraj|-ca 44 traitor <zdradzić ~SFX:agent
trwa|-nie 4 duration <trwać ~NOM:vn
Adrian 68 a man’s name
ów|czes|-ny 143 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 117 rebuilding, reconstruction <odbudować #||(noun)
u-|kończ|-enie 4 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 139 the following, given below <poniżej #|of …
ław|-ka 1 bench; (school) desk <ława ~DIM:fn
przed|-ni 58 front, at the front <przód #|(adjective)
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 1 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 339 both (a man and a woman)
świecić 383 to shine, to glow; (się) to be on (of a light); to gleam =zaświecić
rodz|-ic 104 parent <rodzić #birth|one who
z-|obo-|wiąza|-nie 4 commitment, obligation <zobowiązać ~NOM:vn
pułk|-ownik 16 colonel <pułk ~SFX:nik
szczebel 162 rung (of a ladder); level, rank
mił|-oś|-nik 16 enthusiast, fan, lover (of something) <miłość ~SFX:nik
Natalia 2 a woman’s name
po-|chwal|-ić 52 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
po-|mył|-ka 1 mistake; wrong number <pomylić ~NOM:ek
stypendium 65 scholarship, grant
błęd|-ny 0 wrong, mistaken <błąd ~ADJ:ny
płacz 74 crying, weeping <płakać
egzemplarz 56 copy (of a book), specimen
rura 28 pipe, tube
obo-|wiąz|-ujący 17 in force, binding <obowiązywać ~PART:acy
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 635 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 18 thumb
Laura 28 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 43 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
konfederacja 2 confederation, confederacy
broda 114 beard; chin
średni 58 average, medium, middle; secondary (school)
muzułmań|-ski 6 Muslim <muzułmanin ~ADJ:ski
Kielce 224 Kielce (a city)
fotel 757 armchair, seat
s-|krzyż|-owa|-nie 4 crossroads, junction <skrzyżować ~NOM:vn
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 33 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 71 yuan (the Chinese currency)
za-|szkodz|-ić 202 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
nie-|poko|-ić 903 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
s-|kład|-ka 1 contribution, premium, membership fee <składać ~NOM:ek #together|put
w-|kurw|-iać 66 to piss off, to make furious (vulgar) <wkurwić =wkurwić ~ASP:ipf #||keep …ing
pysz|-ny 8 delicious; proud, haughty <pycha ~ADJ:ny
stado 262 herd, flock
kar|-ać 801 to punish <kara =ukarać #|(verb)
narracja 2 narration, narrative
pachnieć 952 to smell (of something), to smell nice
śmiert|-elny 8 fatal, deadly, mortal <śmierć ~ADJ:ny
cud|-o 708 a marvel, a beauty <cud
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 4 claim; theorem <twierdzić ~NOM:vn
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 4 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 2 ammunition
za-|działać 123 to work, to take effect; to act <działać =działać ~ASP:pf
Aleksander 320 a man’s name
u-|szkodz|-ony 19 damaged <uszkodzić ~PART:ny
po-|święc|-enie 4 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 88 to move or take back; (się) to step back <cofać =cofać
za-|koch|-any 0 in love (with: w) <zakochać ~PART:ny #lost in it|love
farba 5 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 52 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 4 permit, licence <zezwolić ~NOM:vn
sięgnąć 371 to reach (for: po; up to: do) =sięgać
śled|-czy 17 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
miś 556 teddy bear, bear
penis 187 penis
ulga 61 relief; discount, (tax) allowance
korupcja 2 corruption
Kalifornia 39 California
strzel|-ec 550 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 1 vaccine <szczepić
ze-|staw|-ienie 4 list, comparison <zestawić ~NOM:vn
terror|-yzm 3 terrorism <terror ~INTL:ista
mafia 2 mafia
kreatyw|-ny 0 creative <kreować ~ADJ:ny
za-|dbać 38 to take care (of: o), to see to <dbać =dbać ~ASP:pf
kształc|-enie 4 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 4 packaging, packet, wrapping <opakować ~NOM:vn
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
ślepy 0 blind
Henryk 196 a man’s name
puszczać 11 to let go, to release; to play (music) <puścić =puścić
o-|krąg|-ły 167 round <krąg #all around||…-ed
męcz|-yć 98 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
żeń|-ski 6 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 95 birth <narodzić #||(noun)
program|-ować 63 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste; (się) to go to waste <marny =zmarnować ~VRB:ować
ryż 74 rice
rozporządzenie 4 regulation, decree
seminarium 65 seminar; seminary (for priests)
Monika 24 a first name
zaawansowany 0 advanced
po-|dążać 23 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 2 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 24 panic
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
gorącz|-ka 1 fever, temperature; frenzy <gorący #|thing
pust|-ynia 236 desert <pusty ~SFX:place #empty|place
brutalny 8 brutal, violent
ład|-unek 29 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
dokument|-acja 2 documentation, records <dokumentować ~INTL:cja
ubogi 456 poor
puszka 1 tin, can
solidny 8 solid, sturdy; reliable
u-|sta|-l|-ać 11 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 3 rifle, gun
po-|bliski 6 nearby, neighbouring <bliski #by
mądr|-ość 7 wisdom <mądry ~SFX:osc
funt 181 pound (money or weight)
model|-ka 1 model (a woman) <model ~SFX:fem
o-|cal|-ić 52 to save, rescue <cały =ocalać ~VRB:ić #make
komedia 2 comedy
atrakcja 2 attraction
do-|kona|-nie 4 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy #bicycle|of …
homo|seksual|-izm 3 homosexuality <homoseksualny
Częstochowa 105 Częstochowa (a city in Poland)
wściek|-ły 167 furious, mad; rabid <wściec #|…-ed
asyst|-ent 34 assistant <asystować #|one who
po-|ran|-ek 294 morning <ranek #(faded)
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 138 Tokyo
częstotliw|-ość 7 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 3 diploma, degree certificate
kropka 1 dot, spot; full stop
rytm 3 rhythm
woj|-ownik 16 warrior <wojować ~SFX:nik
Mars 419 Mars
do-|cen|-ić 122 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 2 demonstration, protest <demonstrować ~INTL:cja
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
architekt 34 architect
u-|spoko|-ić 152 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
koncern 3 large corporation, group
namiot 9 tent
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
wątroba 237 liver
horror 30 horror film, horror
traktat 9 treaty; treatise
giełda 33 stock exchange
prze-|prosić 124 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 29 kiss <pocałować ~NOM:ek
płat|-ek 20 petal, flake; (płatki) cereal <płat ~DIM:m
zapobiec 1198 to prevent =zapobiegać
surow|-iec 108 raw material <surowy #|thing
fotka 1 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
uderzać 11 to hit, to strike; (się) to bang oneself, to bump (against: o, w) <uderzyć =uderzyć
gałąź 758 branch, bough
plec|-ak 18 rucksack, backpack <plecy #|thing
Maja 870 a woman’s name
od-|dech 89 breath, breathing <oddychać ~NOM:zero
komisarz 31 commissioner; police inspector
porucznik 16 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
wołać 11 to call, to shout =zawołać
nie-|cały 50 less than, not quite (a whole) <cały ~ADJ:neg
ciężar 30 weight, load, burden <ciężki
o-|minąć 163 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 514 twelve
ode-|zwać 427 (się) to speak up; to get in touch <zwać =odzywać #back
form|-alny 8 formal, official <forma ~INTL:alny
po-|woł|-ywać 110 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 26 sponsor
testament 9 will (the document), testament
australij|-ski 6 Australian <Australia ~ADJ:ski
błoto 154 mud
za-|gini|-ony 19 missing, lost <zaginąć ~PART:ny
Radom 360 Radom (a city in Poland)
Waszyngton 103 Washington
karmić 169 to feed; to breastfeed =nakarmić
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 38 to cheat, to deceive, to trick =oszukiwać
o-|garniać 23 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 1 sample, specimen <próba ~DIM:fn #test
dal 293 the distance; (skok w dal) long jump
na-|past|-nik 16 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 116 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 23 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 166 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 2 breeding, rearing, growing <hodować #|(noun)
sprzecz|-ny 8 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
mrocz|-ny 8 dark, gloomy <mrok ~ADJ:ny
starczyć 64 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 699 thin, fine; weak
pierdoła 362 (rude) useless person; (rude) trifle
charytatywny 0 charity, charitable
mebel 162 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
milczeć 144 to be silent, say nothing
małpa 5 monkey, ape; at sign (@)
po-|w-|sta|-n|-iec 557 insurgent, fighter in an uprising <powstanie ~SFX:agent
Hanna 5 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 58 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 17 food, grocery <spożywać #|||(adjective)
ogóln|-o-|pol|-ski 6 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 7 curiosity <ciekawy ~SFX:osc #curious
śpiew 3 singing, song <śpiewać
oszuk|-iwać 166 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 33 parade
komora 226 chamber
przy-|bywać 23 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 167 distant, remote
sankcja 2 sanction, penalty
pedał 48 pedal; (very offensive) a gay man
u-|pewn|-ić 201 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
podłoże 579 ground, base; substrate; underlying cause
trud 35 effort, toil, hardship
monitor 42 monitor, screen
bariera 28 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 28 a first name
wariant 9 variant, option
incydent 9 incident
pod-|sumow|-ywać 508 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 8 diverse, varied <różny ~CMP:compound #different||kind
karma 5 animal feed, pet food; karma
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 4 reinforcement <wzmocnić ~NOM:vn
średn|-ica 27 diameter <średni #middle|thing
od-|różn|-ić 201 to distinguish, to tell apart <różnić =odróżniać #away
głąb 765 depth, interior
wrocław|-ski 6 of Wrocław <Wrocław ~ADJ:ski
kat 808 executioner, torturer
Nobel 910 Nobel (Nagroda Nobla: the Nobel Prize)
zeszyt 9 exercise book, notebook
krem 3 cream (for the skin or in cakes)
żyła 125 vein
szatan 1075 Satan
inspektor 26 inspector
modern|-izacja 2 modernisation <modernizować ~INTL:cja #modern
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
zdradzić 60 to betray; to cheat on; to reveal =zdradzać
Kolumbia 39 Colombia
ciast|-ko 57 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 5 lamp, light
reżim 3 regime
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
dym 3 smoke
ze-|psuć 101 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 28 lodgings, quarters
otwór 81 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
u-|zależ|-n|-i|-ony 19 addicted; dependent (both on: od) <uzależnić ~PART:ny
bal 74 ball (a formal dance)
rycerz 31 knight
ryzyk|-ować 102 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
pół|tora 999 one and a half <pół ~CMP:compound #half|the second
demon 71 demon
prze-|mów|-ienie 4 speech <przemówić ~NOM:vn
Magdalena 5 a woman’s name
miss 328 beauty queen, Miss (as in Miss World)
klęska 24 defeat, disaster
rud|-a 33 ore; a red-haired woman <rudy
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 5 ruin
są-|sied|-ni 58 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 68 a man’s name
przy-|należ|-n|-ość 7 belonging, membership, affiliation <przynależny ~SFX:osc
smoleńsk|-i 6 of Smolensk (often of the 2010 air crash) <Smoleńsk
weryfik|-acja 2 verification, check <weryfikować ~INTL:cja
filozof 68 philosopher <filozofia
różn|-o-|rod|-n|-ość 7 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 16 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 3 pseudonym, pen name, alias
przystojny 8 handsome, good-looking
właśc|-iw|-ość 7 property, characteristic, feature <właściwy ~SFX:osc #own|(adjective)
kąp|-iel 293 bath, bathing <kąpać #|(noun)
wy-|jebać 131 to throw out, to chuck out (vulgar); (mieć wyjebane) not to give a damn (vulgar) <jebać #out
kryminalny 0 criminal; crime (novel, film)
duń|-ski 6 Danish <Dania ~ADJ:ski
form|-acja 2 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 7 morality, morals <moralny ~SFX:osc
cze|-ski 6 Czech <Czechy ~ADJ:ski
akcept|-acja 2 acceptance, approval <akceptować ~INTL:cja
u-|za-|sad|-n|-ić 41 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
lalka 1 doll
Polonia 39 the Polish community abroad
korzyst|-ny 8 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 3 noise, din
sił|-ownia 37 gym, weights room <siła ~SFX:place
kompozy|-cja 2 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
bunt 9 rebellion, revolt, mutiny
ideał 48 ideal, perfect example
miód 91 honey; mead
po-|zew 997 lawsuit, writ <pozwać ~NOM:zero
bab|-ka 1 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 11 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 4 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 1 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 6 African <Afryka ~ADJ:ski
nie-|chęć 7 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 95 apology, apologies <przeprosić #||(noun)
Krystyna 5 a woman’s name
wz-|moc|-n|-ić 41 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
świe|-cki 6 secular, lay <świat ~ADJ:ski
promień 159 ray, beam; radius
klawiat|-ura 28 keyboard <klawisz #|-ure
kubek 20 mug, cup
ranga 61 rank, status, importance
aleja 204 avenue, tree-lined path
tam|-tejszy 139 local, of that place <tam #there|of …
krąż|-yć 147 to circle, circulate, go round <krąg #|(verb)
klasyfik|-acja 2 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 1 artist, performer (a woman) <artysta ~SFX:fem
uzupełniać 11 to complete, to supplement, to top up <uzupełnić =uzupełnić
Władysław 68 a man’s name
ob-|rad|-y 95 debates, proceedings <radzić #about|advise
identyfik|-acja 2 identification <identyfikować ~INTL:cja
szal|-eć 531 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 5 icon
za-|zdr|-ośc|-ić 1208 to envy, to be jealous of <zazdrość =pozazdrościć #|||(verb)
o-|późn|-ienie 4 delay <opóźnić ~NOM:vn
u-|względn|-ić 41 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 44 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 6 Swedish <Szwed ~ADJ:ski
dramat|-yczny 8 dramatic <dramat ~INTL:yczny
staż 85 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
u-|trudn|-iać 11 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf #||keep …ing
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
spisek 29 conspiracy, plot
strumień 159 stream
lesbijka 1 lesbian
kapłan 53 priest
Afganistan 103 Afghanistan
okrutny 8 cruel
potom|-ek 97 descendant <potem #after that|(noun)
guma 5 rubber; chewing gum
trzydzieści 498 thirty
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 2 breakdown, failure, outage
romans 186 love affair; romance (novel)
po-|święc|-ać 11 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <poświęcić =poświęcić ~ASP:ipf #||keep …ing
etyka 24 ethics
Wietnam 103 Vietnam
z-|różnicow|-any 0 varied, diverse <zróżnicować ~PART:ny
łuk 13 bow (weapon); arch, arc, curve
wiza 5 visa
baz|-ować 45 to be based (on: na), to rely (on: na) <baza ~VRB:ować
refleksja 2 reflection, thought
politechnika 24 technical university
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
winda 33 lift (in a building)
towarzy|-ski 6 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 30 monastery, convent
wkurzać 23 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) <wkurzyć =wkurzyć
efekt|-ywny 8 effective, efficient <efekt ~ADJ:ny
reportaż 85 feature, report, documentary
sonda 33 probe; quick opinion poll
bandyta 96 bandit, thug
kłót|-nia 37 quarrel, argument <kłócić #|(noun)
dzien|-nik|-ar|-ka 1 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 57 desk <biuro ~DIM:fn
chata 21 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowa|-nie 4 thanks <podziękować ~NOM:vn
ciuch 209 (informal) garment; (plural) clothes
za-|sila|-nie 4 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 3 cash, dough (informal)
łaciń|-ski 6 Latin <łacina ~ADJ:ski
kretyn 53 idiot, moron (an insult)
wy-|różn|-ienie 4 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 1 pillow, cushion
specjal|-izować 260 (się) to specialise (in: w) <specjalny =wyspecjalizować #special|(verb)
cioc|-ia 702 aunt, auntie <ciotka #|(noun)
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 242 requirement <wymagać
strasz|-yć 98 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
łam 3 column (na łamach: in the pages of) <łamać
zgon 3 death (official)
wy-|kląć 452 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
plus 73 plus; advantage
trup 71 corpse, dead body
mikrofon 3 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
Kowalski 826 Kowalski (a surname)
pióro 334 feather; fountain pen
owca 948 sheep
lord 235 lord
nacjonal|-ista 36 nationalist <nacjonalizm ~INTL:ista
byt 9 existence, being; livelihood <być
certyfikat 9 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 1 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 29 duel; head-to-head contest <jeden #one by one||thing
przykry 291 unpleasant, upsetting, sad
zakaż|-enie 4 infection <zakazić ~NOM:vn
za-|miesza|-nie 4 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 143 love, romantic <miłość ~ADJ:ny
troll 1104 troll
opiek|-ować 160 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 138 Chile
prze-|wod|-nicz|-yć 147 to chair, to preside over <przewodnik #|||(verb)
tk|-anka 1 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 19 educated <wykształcić ~PART:ny
inwazja 2 invasion
u-|jawn|-iać 11 to reveal, to disclose; (się) to come to light, to show itself <ujawnić =ujawnić ~ASP:ipf #||keep …ing
pod-|wyż|-sz|-yć 15 to raise, to increase; (się) to rise, to go up <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 39 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 56 form (to fill in)
milcz|-enie 4 silence <milczeć ~NOM:vn
jaskinia 236 cave
obsesja 2 obsession
od-|puścić 106 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 426 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 195 banana
ster|-ować 12 to steer, to control <ster ~VRB:ować
kore|-ański 6 Korean <Korea ~ADJ:ski
orkiestra 28 orchestra, band
psuć 317 to break, to spoil; (się) to break down =zepsuć
manga 61 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
zegar 42 clock
rodzimy 0 native, home-grown, domestic
o-|świat|-a 21 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 1 number one; the lowest school mark <jeden #|thing
Chorwacja 39 Croatia
siat|-ka 1 net; carrier bag <sieć ~DIM:fn #net
oszus|-two 14 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
srebro 206 silver (the metal)
cyrk 13 circus
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
Alan 68 a man’s name
ironia 2 irony
zagłada 33 annihilation, extermination; the Holocaust
o-|skarż|-ać 11 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf #||keep …ing
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
kanapa 5 sofa, couch
czwór|-ka 1 four, number four; group of four <cztery #|thing
ustrój 120 (political) system; the body, the organism
nasienie 898 seed; semen
zysk|-iwać 435 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 7 pity, mercy
Praga 411 Prague; also a district of Warsaw
do-|wiad|-ywać 198 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 3 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 42 litre
mix 885 mix, mixture
po-|kry|-cie 43 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 4 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 1 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 267 bath, bathtub
do-|rob|-ek 29 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery); (się) to be charging (of a battery); to be loading (of a page) =naładować
mentaln|-ość 7 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 6 Asian <Azja ~ADJ:ski
Pekin 103 Beijing
z-|łama|-nie 4 fracture, break <złamać ~NOM:vn
słodycz 93 sweetness; (in the plural) sweets <słodki
cywil 495 civilian
nastolat|-ka 1 teenager (a girl) <nastolatek ~SFX:fem
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
prze-|myśl|-enie 4 reflection, thought <przemyśleć ~NOM:vn
Leszek 97 a man’s name
administr|-ator 26 administrator, manager <administrować #|one who
ląd|-owa|-nie 4 landing <lądować ~NOM:vn
luka 24 gap
ran|-ek 20 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 100 the Middle Ages <wiek ~CMP:compound #middle||age
krw|-awy 49 bloody <krew #|full of …
test|-ować 12 to test <test =przetestować ~VRB:ować
dwoje 339 two (children, or a man and a woman)
Miami 138 Miami
pak|-ować 12 to pack, to wrap; (się) to pack one’s things; to get oneself (into: w) =spakować #pack|(verb)
stabilny 8 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 1 mention, reference
płaszcz 56 coat, overcoat, cloak
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 439 psychiatrist <psychiatria
Sofia 39 Sofia (the capital of Bulgaria)
węzeł 1148 knot; junction
laureat 34 prizewinner, laureate
wy-|kon|-awczy 17 executive <wykonać #||(adjective)
podlas|-ki 6 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 68 a man’s name
set 1043 set (in tennis, volleyball)
u-|sił|-ować 160 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 2 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 2 resignation, dismissal (from office)
łagodny 8 gentle, mild, soft
biedronka 1 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 14 management, leadership <kierownik ~SFX:stwo
rezerwa 5 reserve; reservation (coolness)
szaf|-ka 1 cupboard, cabinet, locker <szafa ~DIM:fn
dąb 720 oak
liberał 203 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 79 mercy, compassion
wymag|-ający 17 demanding <wymagać ~PART:acy
ekonom|-ista 36 economist <ekonomia ~INTL:ista
z-|gub|-ić 40 to lose; (się) to get lost, to lose one’s way <gubić =gubić #done
patrol 69 patrol
farma 5 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 437 scholar, scientist <uczyć ~PART:ny
olimpiada 33 Olympics; (school) subject competition
mundur 30 uniform (military, police)
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 108 helicopter <śmigło
cebula 87 onion
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 245 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 4 marking, label <oznaczyć ~NOM:vn
kapelusz 56 hat (with a brim)
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
żołądek 20 stomach
egip|-ski 6 Egyptian <Egipt ~ADJ:ski
cela 87 cell (of a prison, a monastery)
za-|plecz|-e 100 back room; facilities; backing, support <plecy #behind
gleba 5 soil
kurier 26 courier
ob-|raż|-enie 4 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 107 foreigner <obcy ~CMP:compound #foreign||country
gdańsk|-i 6 of Gdańsk <Gdańsk
eksploat|-acja 2 use, operation (of machines); exploitation <eksploatować ~INTL:cja
Watykan 103 the Vatican
Kongo 379 Congo
z-|gwałcić 75 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 1 little star, asterisk; Christmas <gwiazda ~DIM:fn
goły 50 naked, bare
kola 2 cola
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
bydło 115 cattle; (insulting) rabble
z-|jedn|-oczenie 4 unification <zjednoczyć #done|one|…-ing
kilogram 73 kilogram <gram
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
roz-|woj|-owy 0 developmental, development <rozwój ~ADJ:owy
fantazja 2 fantasy, imagination; flair
opera 28 opera; opera house
chrzest 694 baptism, christening
cudzy 17 someone else’s, other people’s
taktyka 24 tactics
anim|-acja 2 animation <animować ~INTL:cja
druk 13 print, printing; printed form
małopols|-ki 6 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
ambicja 2 ambition
nie-|szczęście 43 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 117 buildings, development; built-in units <zabudować #||(noun)
prognoza 5 forecast, prediction
kabel 162 cable
konsola 87 games console; control panel
Gruzja 39 Georgia (the country)
od-|po-|czyn|-ek 29 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 54 hobby
Brytyj|-czyk 16 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 2 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 57 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 36 Nazi <nazizm ~INTL:ista
Włoch 391 Italian (a man)
ban 71 ban (from a website) (informal)
jasn|-ość 7 brightness, clarity <jasny ~SFX:osc
konsult|-acja 2 consultation <konsultować ~INTL:cja
męczen|-nik 16 martyr <męczyć ~SFX:nik
dyktat|-ura 28 dictatorship <dyktator #|-ure
gwałt|-owny 8 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 90 to fall ill (with: na) <chorować =chorować #starting
absurd 35 absurdity, nonsense
od-|mow|-a 117 refusal <odmówić ~NOM:zero
szacować 12 to estimate, to value =oszacować
prawidłowy 49 correct, proper
obserw|-ator 26 observer <obserwować #|one who
u-|względn|-iać 11 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf #||keep …ing
Wenezuela 39 Venezuela
Indianin 146 Native American, American Indian
sojusz|-nik 16 ally <sojusz ~SFX:nik
tłuszcz 74 fat, grease <tłusty
pułapka 1 trap, snare
wyzwol|-enie 4 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 92 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 96 patriot
po-|zdrow|-ienie 4 greeting, regards <pozdrowić ~NOM:vn
żaba 5 frog
narc|-iar|-ski 6 ski, skiing <narciarz ~ADJ:ski
kawał 48 large piece; joke
Emma 5 a woman’s name
po-|wiad|-om|-ienie 4 notification <powiadomić ~NOM:vn
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak <świtać
deputowany 205 deputy, member of parliament (abroad)
rajd 35 rally; group hike, trek; raid
cesarz 31 emperor
komend|-ant 34 commander, chief (of police) <komenda #|one who
disco 54 disco (the music)
zoo 54 zoo
beka 24 (slang) a laugh, something hilarious
gol|-ić 406 to shave <goły =ogolić ~VRB:ić
spierdalać 22 to run off, to clear off (vulgar); (spierdalaj!) fuck off! (vulgar) =spierdolić
holender|-ski 6 Dutch <Holender ~ADJ:ski
s-|króc|-ić 75 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 163 to leave out, to omit, to pass over <minąć =pomijać #over
generować 12 to generate, to produce =wygenerować
do-|wódz|-two 14 command; headquarters <dowódca ~SFX:stwo
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 2 captivity <wola ~ADJ:neg
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
kura 28 hen
dyspozy|-cja 2 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 1 kidney; bumbag
rzec 318 to say (literary)
automat 9 vending machine, automatic machine
taksówka 1 taxi
kora 28 bark (of a tree); cortex
członkow|-ski 6 member (as in member state) <członek ~ADJ:ski
Palestyna 105 Palestine
mont|-aż 85 assembly, fitting; (film) editing <montować #|-age
rosa 5 dew
po-|da|-t|-nik 16 taxpayer <podatek ~SFX:nik
nie-|pokój 904 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
naczel|-nik 16 head, chief (of an office) <naczelny ~SFX:nik
Turek 1114 Turk <Turcja
gram 73 gram
piosen|-k|-ar|-ka 1 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 38 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 1040 satellite
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 43 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 566 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 712 to honour, to celebrate <cześć =uczcić #honour|(verb)
motocykl 145 motorcycle, motorbike
android 644 android (robot); Android (phone system)
Helena 5 a woman’s name
przy-|rod|-nicz|-y 17 nature, natural-science <przyrodnik #at|birth|the … one
kręg|-o-|słup 73 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 2 liking, fondness; sweetheart
czoł|-ówka 1 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 24 description, profile <charakter ~INTL:yka
luz 3 slack, play; relaxed manner
eksport 9 export, exports
motor 30 motorbike; motor, engine
od-|woł|-ywać 110 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetl|-ać 11 to display, to show, to project; (się) to be displayed, to come up (on the screen) <wyświetlić =wyświetlić ~ASP:ipf #||keep …ing
Julian 68 a man’s name
za-|przeczać 23 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 56 plate
kropla 307 drop (of liquid)
łącz|-n|-ość 7 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 8 noble; precious (of metals, stones) <szlachta ~ADJ:ny #the gentry|of …
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 75 to lose <tracić =tracić #away
skrzynia 236 chest, crate; gearbox
Peru 138 Peru
mysz 894 mouse
Budapeszt 210 Budapest
wy-|różn|-ić 41 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
garść 7 handful; cupped hand
po-|traw|-a 5 dish (food) <trawić #(faded)|digest
naiwny 8 naive
u-|czc|-ić 572 to honour, to celebrate <czcić =czcić ~ASP:pf
fundament 9 foundation (of a building), basis
klan 3 clan
od-|rzuc|-enie 4 rejection <odrzucić ~NOM:vn
specj|-aln|-ość 7 speciality, specialism <specjalny ~SFX:osc
pech 298 bad luck
do-|puszczać 11 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
miano 14 name, title (formal)
garaż 85 garage
merytoryczny 0 substantive, concerning the content
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
poznań|-ski 6 of Poznań <Poznań ~ADJ:ski
postulat 9 demand, proposal
walizka 1 suitcase
ster|-owa|-nie 4 control <sterować ~NOM:vn
dowcip 3 joke; wit
nie-|zależ|-n|-ość 7 independence <niezależny ~SFX:osc
budow|-la 2 building, structure <budować #|(noun)
sąd|-ownictwo 14 judiciary, the courts <sąd ~SFX:stwo #court|-hood, -dom
tu|-tejszy 139 local, from here <tutaj #here|of …
nakład 35 print run; (plural) expenditure <nakładać
internauta 96 internet user <internet
wy-|starczać 80 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
partner|-ski 6 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
stereotyp 3 stereotype
za-|prze-|sta|-ć 630 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 0 damn, bloody <cholera ~ADJ:ny
trumna 267 coffin
chór 30 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 68 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 21 a woman’s name
fantasy 328 fantasy (as a genre)
beton 3 concrete
sanktuarium 65 shrine, sanctuary
Angl|-ik 16 an Englishman <Anglia ~SFX:inhab
płonąć 974 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 66 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 122 to defend <bronić =bronić ~ASP:pf
gór|-nicz|-y 17 mining-, miners’ <górnik
reputacja 2 reputation
wy-|świetl|-ić 52 to display, to show, to project; (się) to be displayed, to come up (on the screen) <światło =wyświetlać #out||(verb)
zapłat|-a 21 payment <zapłacić
Lwów 304 Lviv
prowok|-acja 2 provocation; set-up, sting <prowokować ~INTL:cja
realia 249 realities, real conditions
nie-|obecn|-ość 7 absence <nieobecny ~SFX:osc
hołd 35 homage, tribute
Kamil 104 Kamil
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 4 setting <ustawić ~NOM:vn
market 9 supermarket, large store
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 11 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 2 illustration <ilustrować ~INTL:cja
słoń 305 elephant
smartfon 195 smartphone
nominować 63 to nominate
do-|nies|-ienie 4 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
czar|-ownic|-a 27 witch <czarownik
inżynier|-ia 2 engineering <inżynier #|(noun)
innowacja 2 innovation
nudz|-ić 420 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 27 rainbow
brygada 33 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 24 power industry, energy sector <energia ~INTL:yka
prześladowa|-nie 4 persecution <prześladować ~NOM:vn
pilny 8 urgent; diligent, hard-working
ląd 35 land (not sea)
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
na-|woł|-ywać 564 to call (for: do), urge <wołać ~ASP:ipf #onto
Bielsko 379 Bielsko (now part of Bielsko-Biała)
szczur 128 rat
przy-|pomn|-ienie 4 reminder <przypomnieć ~NOM:vn
hipokryzja 2 hypocrisy
rozległy 167 extensive, vast, wide-ranging
Auschwitz 168 Auschwitz (the Nazi German camp)
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
opol|-ski 6 of Opole (a city and province) <Opole ~ADJ:ski
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
w-|zorz|-ec 552 model, pattern, standard <wzór #up|look|(noun)
za-|wał 48 heart attack <zawalić ~NOM:zero
po-|sł|-anka 1 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 2 residence, mansion <rezydować ~INTL:cja
kijow|-ski 6 of Kyiv <Kijów ~ADJ:ski
wagon 3 (railway) carriage, wagon
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
dystrykt 9 district
karet|-ka 1 ambulance <kareta ~DIM:fn
Zakopane 1190 Zakopane (a town in the Tatras)
terror 30 terror
po-|z-|o-|sta|-ł|-ość 7 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 1139 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 97 little son, sonny <syn ~DIM:m
detektyw 53 detective
oszczędzać 11 to save, to economise; to spare; (się) to take it easy, to spare oneself <oszczędzić =oszczędzić
zakon 3 religious order
ras|-ist|-owski 6 racist <rasista ~ADJ:ski
wy-|start|-ować 90 to start, to take off, to launch <startować =startować ~ASP:pf
semestr 30 semester, term
naz|-ist|-owski 6 Nazi <nazista ~ADJ:ski
pisowski 6 of PiS (the Law and Justice party)
trzęs|-ienie 4 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
gośc|-ić 774 to host, to entertain; to be a guest <gość =ugościć #|(verb)
margines 3 margin; fringe (of society)
fryzura 28 hairstyle, haircut
projekt|-ant 34 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
z-|jebać 131 to screw up, to wreck (vulgar); to tell off (vulgar) <jebać #done
wy-|zywać 11 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
Czech 391 a Czech
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 7 payment <płatny ~SFX:osc
u-|zysk|-iwać 166 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 3 pasta
stężenie 4 concentration (of a substance)
satysfakcja 2 satisfaction
o-|chron|-iarz 31 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 109 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 1163 grandson, grandchild
Stalin 215 Stalin
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
szy|-dł|-o 115 awl (a pointed tool for making holes) <szyć #sew|tool
posterunek 29 police station; post (of a guard)
ambit|-ny 8 ambitious <ambicja ~ADJ:ny
kontuzja 2 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 8 absurd, ridiculous <absurd ~INTL:alny
petycja 2 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
Halloween 138 Halloween
medium 65 medium (of communication); psychic
piechota 21 infantry
parametr 30 parameter
roz-|walić 52 to wreck, to smash, to knock down (informal); (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 8 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 1 duck
gotow|-ość 7 readiness, willingness <gotowy ~SFX:osc
bakteria 2 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) =wkurzać
prze-|bud|-owa 117 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 224 Gliwice (a city)
Petersburg 199 St Petersburg
urzęd|-owy 0 official <urząd ~ADJ:owy
blizna 113 scar
do-|finans|-owa|-nie 4 subsidy, funding <dofinansować ~NOM:vn
biografia 2 biography
transform|-acja 2 transformation <transformować ~INTL:cja
saudyjski 6 Saudi, Saudi Arabian
Gabriel 116 Gabriel
feminist|-ka 1 feminist (a woman) <feminista ~SFX:fem
ewangelia 2 gospel
materia 2 matter, substance
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 3 algorithm
reporter 26 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 75 to encourage <chęć =zachęcać #starting||(verb)
wypierdalać 22 (wypierdalaj!) get the fuck out! (vulgar) =wypierdolić
sarkazm 3 sarcasm
prze-|łoż|-ony 437 superior, boss <przełożyć #over|lay
obszerny 8 extensive, spacious
urok 13 charm; spell
wrog|-i 223 hostile, enemy <wróg
gęba 761 (informal) mouth, mug
srać 23 to shit (vulgar)
ciotka 1 aunt
jedn|-o-|lit|-y 46 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 7 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 8 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 14 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 28 digit, figure
Filip 68 a man’s name
Islandia 39 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 9 horizon
czaszka 1 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
Arabia 39 Arabia
odrębny 0 separate, distinct
zrozumia|-ły 133 understandable, clear <zrozumieć #|…-ed
wiar|-y-|god|-n|-ość 7 credibility, reliability <wiarygodny ~SFX:osc
helikopter 42 helicopter
dekor|-acja 2 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 130 fatty, greasy, fat
nad-|u-|ży|-cie 43 abuse <nadużyć ~NOM:vn #too much|(faded)|use
z-|obo-|wiąz|-any 0 obliged <zobowiązać ~PART:ny
pomoc|-nik 16 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 86 pretext, excuse
weteran 53 veteran
ciast|-eczko 57 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
futbol 69 football
seks|-owny 8 sexy <seks ~ADJ:ny
wódz 1165 chief, leader, commander
jawić 404 (się) to appear (as)
perfumy 95 perfume
rezygnować 160 to give up, to resign (from: z) =zrezygnować
policzek 20 cheek; slap in the face
melodia 2 melody, tune
prostytutka 1 prostitute
bra|-ctwo 14 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 24 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 28 candidacy, nomination <kandydat #|-ure
bud|-ka 1 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 2 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 7 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 21 a woman’s name
pedofil 495 paedophile
wz-|mac|-n|-iać 11 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 3 balcony
Płock 199 Płock (a city in Poland)
król|-ik 55 rabbit <król ~DIM:m #king|little
organ|-iczny 0 organic <organ ~INTL:yczny
wy-|walić 52 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
za-|mieszczać 47 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 6 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 51 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 392 grain, seed, bean
z-|bliż|-ony 19 similar, close (to: do) <zbliżyć ~PART:ny
Patryk 196 a man’s name
maraton 3 marathon
Nina 5 a woman’s name
epidemia 2 epidemic
rudy 343 ginger, red-haired, reddish-brown
pająk 55 spider
Węgier 1146 Hungarian (a man)
duet 9 duet, duo
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 3 trunk (of the body); corps; corpus
grzywna 267 fine (penalty)
Hollywood 788 Hollywood
zalec|-enie 4 recommendation <zalecić ~NOM:vn
upał 48 heat, hot weather
o-|płacić 75 to pay, to pay for; (się) to pay off <płacić =opłacać #done
pasmo 955 band, strand; (mountain) range; series
brąz 3 brown (the colour); bronze
grypa 5 flu, influenza
luź|-ny 8 loose; relaxed, casual <luz ~ADJ:ny
tortura 28 torture
koment|-ator 26 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 17 legal, law (studies, firm) <prawnik #law
kostium 3 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
Agata 21 a woman’s name
adapt|-acja 2 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 16 Japanese man <Japonia ~SFX:inhab
Nowak 196 Nowak (a surname)
ołtarz 56 altar
u-|chwalić 52 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 31 volunteer
pis|-ar|-ka 1 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 4 idea, notion <wyobrazić ~NOM:vn
szyszka 1 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 30 charm, spell; (plural) magic
racjonalny 8 rational, reasonable
mgła 330 fog, mist
plastik 13 plastic
rad|-os|-ny 207 joyful, cheerful, happy <radość ~ADJ:ny
oszust 469 cheat, fraudster, con man
bluza 5 sweatshirt, hoodie
o-|burz|-enie 4 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 3 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 4 claim <rościć ~NOM:vn
na-|głów|-ek 20 headline, heading <głowa #on||thing
kutas 71 dick, prick (vulgar)
pysk 18 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 265 insect
chirurg 171 surgeon
pięćdziesiąt 301 fifty
rondo 262 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 5 cabin, cubicle, booth
dzielny 8 brave, courageous
zdradzać 11 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 2 explosion <eksplodować ~INTL:cja
szok|-ować 45 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 48 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszcz|-ać 11 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf #||keep …ing
cegła 330 brick
płyt|-ka 1 tile, small plate <płyta ~DIM:fn #slab
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 8 fashionable, trendy <moda ~ADJ:ny
u-|miark|-owany 1126 moderate, temperate #(faded)|measure|…-ed
kocioł 818 boiler, cauldron
zdrój 120 spring, spa (in names: Busko-Zdrój)
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
suknia 1071 gown, (long) dress
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 155 sledgehammer
wy-|klucz|-ać 11 to exclude, to rule out; (się) to rule each other out <wykluczyć =wykluczyć ~ASP:ipf #||keep …ing
walentynki 137 Valentine’s Day
uroczysty 130 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 2 migration <migrować ~INTL:cja
mini|-ony 19 past, last, bygone <minąć ~PART:ny
dziewica 27 virgin
instruk|-tor 26 instructor <instruować #|one who
rebeli|-ant 34 rebel, insurgent <rebelia #|one who
kibel 162 toilet, bog (informal)
pan|-owa|-nie 4 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 6 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 122 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 287 bonus
Leon 68 a man’s name
decyd|-ujący 17 decisive, crucial <decydować ~PART:acy
mnich 391 monk
pita 21 pitta bread
zalecać 11 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 4 load, burden <obciążyć ~NOM:vn
Kazachstan 103 Kazakhstan
Mickiewicz 553 (Adam) Mickiewicz, the national poet
Tarnów 304 Tarnów (a city)
plama 5 stain, spot
gołąb 528 pigeon, dove
benzyna 5 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 128 mosquito
brzm|-ienie 4 sound, tone; wording <brzmieć ~NOM:vn
klasyk 380 classic author; a classic (film, book)
za-|ufać 372 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
car 134 tsar
korekta 21 correction, adjustment; proofreading
za-|jś|-cie 43 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 463 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
igła 330 needle
Pakistan 103 Pakistan
dozwol|-ony 19 allowed, permitted <dozwolić ~PART:ny
za-|chwyc|-ony 19 delighted, thrilled <zachwycić ~PART:ny
dąż|-enie 4 striving, pursuit <dążyć ~NOM:vn
wampir 1134 vampire
rob|-ot|-nicz|-y 17 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 74 rent
arcy-|biskup 53 archbishop <biskup
sufit 9 ceiling
obojętny 8 indifferent; neutral
kompania 2 company (of soldiers or friends)
witamina 5 vitamin
s-|przeciw|-iać 23 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf #||keep …ing
o-|mijać 11 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 117 extension, expansion, development <rozbudować #||(noun)
bestia 2 beast, monster
szerz|-yć 98 to spread, to propagate; (się) to spread (of a disease, a rumour) <szeroki ~VRB:ić
rozmaity 140 various, all sorts of
dam|-ski 6 women’s, ladies’ <dama ~ADJ:ski
frytka 1 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 4 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
unikalny 0 unique
w-|puścić 106 to let in, to admit <puścić =wpuszczać #in
Sopot 210 Sopot (a seaside resort in Poland)
amator 26 amateur; lover, fan (of something)
elektronika 24 electronics
frajer 26 sucker, mug (someone gullible)
Albert 250 a man’s name
nie-|równ|-ość 7 inequality; unevenness <nierówny ~SFX:osc
represja 2 repression, reprisal
kul|-ka 1 small ball, bullet <kula ~DIM:fn
świec|-a 27 candle <świecić
detal 69 detail; retail
balon 3 balloon, hot-air balloon
rejestr|-ować 12 to register, to record; (się) to register, to sign up <rejestr =zarejestrować ~VRB:ować
marihuana 5 marijuana, cannabis
po-|służ|-yć 367 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 4 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 11 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
Floryda 374 Florida
wy-|nalaz|-ek 29 invention <wynaleźć ~NOM:ek
za-|palić 52 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <palić =zapalać #starting|burn
Dariusz 104 a man’s name
ob-|win|-iać 11 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf #||keep …ing
powódź 549 flood
nacjonalizm 3 nationalism
u-|ży|-tk|-owa|-nie 4 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 3 mess, disorder
Tajlandia 39 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 661 pale
bańka 650 bubble; (informal) a million
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
inter-|akcj|-a 2 interaction <akcja #between
len|-iwy 49 lazy <leń #|(adjective)
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
szum 3 noise, hum; hype
podium 65 podium, platform
dyplomacja 2 diplomacy
po-|siad|-acz 31 owner, holder <posiadać ~SFX:agent
rejon|-owy 0 district, local <rejon ~ADJ:owy
Asia 252 a woman’s name (short for Joanna)
granat 9 grenade; navy blue; pomegranate
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 34 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
mechanika 24 mechanics
Diana 5 a woman’s name
Teresa 5 a woman’s name
wice-|minister 320 deputy minister <minister #deputy
arka 1 ark (as in Noah’s ark)
argentyń|-ski 6 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 93 clothing (formal) <odziać #|dress|(noun)
pącz|-ek 20 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 166 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 6 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 40 to condemn =potępiać
narząd 35 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 2 faction, group (within a party)
tenis 195 tennis
przysługiwać 584 to be due (to), to be someone’s right
o-|grodz|-enie 4 fence <ogrodzić ~NOM:vn
sałat|-ka 1 salad <sałata ~DIM:fn
bluz|-ka 1 blouse, top <bluza ~DIM:fn
ewaku|-acja 2 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
pęknąć 357 to burst, to crack, to split =pękać
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kurcz 85 cramp
orzech 209 nut
kompromis 3 compromise
biznesmen 53 businessman <biznes
s-|chron|-ienie 4 shelter, refuge <schronić ~NOM:vn
diagnoza 5 diagnosis
ucz|-en|-nica 27 pupil, student (a girl) <uczeń #||woman
ogród|-ek 20 small garden; beer garden <ogród ~DIM:m
Wiedeń 1153 Vienna
kaplica 27 chapel
Aleksandra 281 a first name
ze-|jś|-cie 43 descent, way down <zejść ~NOM:vn
prześladować 12 to persecute, to harass, to haunt
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 4 farewell <pożegnać ~NOM:vn
odra 281 measles; (Odra) the river Oder
bi|-ty 46 whipped (cream); full (hours) <bić ~PART:ny
partner|-ka 1 partner (a woman) <partner ~SFX:fem
płot 9 fence
resort 9 ministry, government department
wz-|budzić 60 to arouse, to inspire, to cause <budzić =wzbudzać #up
zapobiegać 23 to prevent <zapobiec =zapobiec
Sydney 138 Sydney
gęsty 130 dense, thick (of soup, fog or hair)
pompa 5 pump; pomp
po-|siadł|-ość 7 estate, property <posiadać
komunia 2 communion (in church)
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
prze-|raż|-ony 19 terrified <przerazić ~PART:ny
z-|walniać 11 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 71 ram; (informal) idiot
kark 13 back of the neck, nape
wy-|przedz|-ić 60 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 15 to cure, to heal; (się) to get well, to be cured (of: z) <leczyć =leczyć ~ASP:pf
syryj|-ski 6 Syrian <Syria ~ADJ:ski
prorok 16 prophet
emigr|-ant 34 emigrant <emigrować #|one who
demokrat|-a 96 democrat <demokracja
prze-|mieszcz|-ać 11 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf #||keep …ing
szał 48 frenzy, rage, craze
modyfik|-acja 2 modification <modyfikować ~INTL:cja
orbita 21 orbit
Mazury 95 Masuria (the lake region)
miedź 414 copper
browar 385 brewery; (slang) beer
katar 30 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 11 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 2 reduction, cut <redukować ~INTL:cja
Krym 103 Crimea
za-|miesz|-ki 137 riots <zamieszać #all over|mix
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
drink 55 (alcoholic) drink, cocktail
smog 13 smog
szmata 21 rag, cloth
po-|cał|-ować 90 to kiss; (się) to kiss (each other) <całować =całować ~ASP:pf
durny 8 (informal) stupid, dumb
cząst|-ka 1 particle, small part <część ~DIM:fn
saga 61 saga
garnitur 30 suit (for a man)
kiełbasa 5 sausage
płód 91 foetus
prefer|-encja 2 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 103 Amsterdam
pust|-ka 1 emptiness, void <pusty #|thing
rektor 26 rector, vice-chancellor (of a university)
s-|palać 11 to burn, to burn up (fuel, calories); (się) to burn up <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 2 grievance, resentment; claim
bilans 186 balance, balance sheet; overall result
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
jelito 154 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
Grek 16 Greek (a man) <Grecja
nagrodzić 246 to reward, give a prize to =nagradzać
łatw|-ość 7 ease, facility <łatwy ~SFX:osc
tygrys 71 tiger
o-|stroż|-n|-ość 7 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
kier|-ownica 27 steering wheel; handlebars <kierować #|thing
prze-|kształc|-ić 75 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <kształt =przekształcać #over again||(verb)
małżonek 97 husband, spouse (formal)
Maroko 379 Morocco
win|-ić 1155 to blame <wina #|(verb)
wy-|głos|-ić 124 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 7 depth <głęboki ~SFX:osc
inflacja 2 inflation
epizod 35 episode, incident; bit part
od-|dal|-ony 19 distant, remote (from: od) <oddalić ~PART:ny
Igor 134 a man’s name
za-|decydować 277 to decide, to determine <decydować =decydować #done
proporcja 2 proportion, ratio
infekcja 2 infection
fortuna 5 fortune
szef|-owa 158 boss (a woman) <szef ~SFX:fem
grzeczny 8 polite, well-behaved
ham|-ulec 268 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
przedsiębiorcz|-ość 7 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
pył 48 dust, powder
małżeń|-ski 6 marital, marriage <małżeństwo ~ADJ:ski
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
wałęsać 80 (się) to roam about, to loiter (informal)
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
guzik 18 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 39 Zealand (Nowa Zelandia: New Zealand)
żon|-aty 46 married (of a man) <żona ~ADJ:aty #wife|having …
fascyn|-ujący 17 fascinating <fascynować ~PART:acy
komuna 5 communist regime (informal); commune
bagno 285 swamp, marsh; mess
od-|palić 52 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 3 socialism
rdzeń 159 core; (spinal) cord; root (of a word)
rejs 3 cruise, voyage; (scheduled) flight
manewr 30 manoeuvre
pirat 34 pirate
pokrój 983 kind, sort, ilk (of person)
kopa 5 heap, pile; sixty (an old measure)
wice-|prezes 53 vice-president, deputy chairman <prezes #deputy
osob|-nik 380 individual, specimen <osobny ~SFX:nik
wierzch 89 top, upper side
klauzula 87 clause (in a contract)
lipa 5 lime tree; (slang) fake, dud
retoryka 24 rhetoric
menu 54 menu
po-|gotowi|-e 79 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 5 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 4 influence, interaction <oddziaływać ~NOM:vn
zderz|-enie 4 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 4 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 37 cooperative, housing cooperative
sługa 1052 servant
klą|-twa 5 curse <kląć
zapobiega|-nie 4 prevention <zapobiegać ~NOM:vn
lokat|-a 21 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
piosen|-k|-arz 31 singer <piosenka ~SFX:arz
domin|-acja 2 domination, dominance <dominować ~INTL:cja
Walia 39 Wales
czterdzieści 498 forty
z-|marn|-ować 10 to waste, to squander; (się) to go to waste <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 2 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 7 effectiveness, efficiency <efektywny ~SFX:osc #|of …
procesor 42 processor (in a computer)
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
pieprz 85 pepper (the spice)
niniejszy 139 this, the present (in documents)
od-|zywać 25 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
wytyczna 230 guideline
irytować 126 to irritate; (się) to get annoyed =zirytować
obiekt|-ywny 8 objective <obiekt ~INTL:alny
za-|walić 52 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
przy-|rost 86 increase, growth <przyrosnąć ~NOM:zero
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
moduł 48 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
beczka 1 barrel, cask
kabaret 9 cabaret, comedy show
po-|kochać 38 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 7 stability <stabilny ~SFX:osc
izol|-acja 2 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
gar 42 big pot; (gary, informal) the washing-up <garnek
szczep|-ienie 4 vaccination <szczepić ~NOM:vn
kanadyj|-ski 6 Canadian <Kanada ~ADJ:ski
fort 9 fort
deficyt 9 deficit, shortage
ląd|-ować 45 to land <ląd =wylądować ~VRB:ować
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 15 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 4 order, ordinance <zarządzić ~NOM:vn
za-|służ|-ony 624 well-deserved; distinguished (for one’s work) <zasłużyć ~PART:ny
Indonezja 39 Indonesia
ekologia 2 ecology, environmentalism
żyw|-ić 169 to feed, to nourish; to harbour (a feeling); (się) to feed, to live (on: INS) <żywy =wyżywić ~VRB:ić
ob-|niżać 11 to lower, reduce; (się) to fall, to go down <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 16 predecessor <poprzedni ~SFX:nik
Georgia 39 Georgia (the US state)
Boston 103 Boston
z-|mieścić 588 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 206 nucleus, core; testicle
u-|przedz|-enie 4 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 43 consumption <spożyć ~NOM:vn
Justyna 5 a woman’s name
hejt 9 online hate, abuse
słowiań|-ski 6 Slavic, Slavonic <Słowianin ~ADJ:ski
palma 5 palm tree
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
o-|grzewa|-nie 4 heating <ogrzewać ~NOM:vn
Wiktoria 2 a woman’s name
jazz 3 jazz
wariat 34 madman, lunatic
Hiszpan 494 Spaniard <Hiszpania
Pacyfik 234 the Pacific
import 9 import, imports
uniwersyte|-cki 6 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 14 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 2 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 2 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 288 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 6 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 1 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 36 socialist <socjalizm ~INTL:ista #social
ignorancja 2 ignorance
rów 492 ditch
ekstra-|klas|-a 5 top division, premier league (in sport) <klasa #extra
zmaga|-nie 4 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 23 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 33 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 128 dinosaur
wdzięcz|-n|-ość 7 gratitude <wdzięczny ~SFX:osc #thanks
roz-|po-|wszech|-niać 11 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić ~ASP:ipf #|||keep …ing
taca 27 tray
chłod|-ny 8 cool, chilly <chłód ~ADJ:ny
po-|jeb|-any 0 crazy, sick (vulgar) <pojebać ~PART:ny
patron 53 patron, patron saint
przyzwoity 140 decent, respectable
burdel 69 brothel (vulgar); a complete mess (vulgar)
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 36 atheist <ateizm ~INTL:ista
nędza 27 poverty, misery
po-|szkod|-owany 0 injured, harmed; (the) victim <szkoda #(faded)|harm|…-ed
buda 33 shed, kennel; (informal) school
od-|now|-ić 194 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
wy-|pad 35 short trip, outing; raid, sortie <wypaść ~NOM:zero
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
ryn|-k|-owy 0 market <rynek ~ADJ:owy
jury 54 jury (of a contest)
aukcja 2 auction
błękit|-ny 8 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 39 Macedonia
płomień 159 flame
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 4 explanation <wytłumaczyć ~NOM:vn
koncentrować 160 to focus; (się) to concentrate (on: na) =skoncentrować
z-|dziwi|-ony 19 surprised <zdziwić ~PART:ny
Abraham 68 Abraham (in the Bible); a man’s name
Filipiny 95 the Philippines
wrak 13 wreck
pół|finał 48 semi-final <finał ~CMP:compound #half|final
nie-|podleg|-ły 50 independent, sovereign <podległy ~ADJ:neg
koncert|-owy 0 concert- <koncert ~ADJ:owy
reżyser|-ia 2 directing, direction (of a film) <reżyser #|(noun)
wy-|marz|-ony 19 ideal, just as dreamt of <wymarzyć ~PART:ny
s-|pód 91 bottom, underside <pod #from|under
cover 30 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 503 demo (recording or version)
tępy 49 blunt; dull; dim, stupid
konsult|-ant 34 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 50 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
w-|cisnąć 188 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 8 susceptible, prone (to: na)
impon|-ujący 17 impressive <imponować ~PART:acy
z-|u-|ży|-cie 43 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
szczątki 433 remains, wreckage
u-|rządz|-ić 60 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <rządzić =urządzać #into shape|order|(verb)
ochot|-nik 16 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
w-|kurw|-ić 40 to piss off, to make furious (vulgar) <kurwa =wkurwiać #into||(verb)
jedenaście 218 eleven
Danka 1 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 194 to resume, to renew <nowy =wznawiać ~VRB:ić #up
pieróg 963 filled dumpling (as in pierogi)
Bartosz 104 a man’s name
grup|-ka 1 small group <grupa ~DIM:fn
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
porcja 2 portion, helping
rap 3 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 1 bread roll
po-|gard|-a 33 contempt, scorn <pogardzić ~NOM:zero
koza 289 goat
gładki 197 smooth, even; plain (unpatterned)
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
patologia 2 pathology; (social) dysfunction
skutk|-ować 126 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 5 directive
prosz|-ek 29 powder <proch ~DIM:m
rozproszyć 15 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter =rozpraszać
trop 3 trail, track; clue, lead
diecezja 2 diocese
cesar|-ski 6 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 4 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 95 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 6 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 218 fifteen
inform|-ator 26 informer, informant <informować #|one who
Tatry 95 the Tatra Mountains, the Tatras
szkic 74 sketch, draft, outline
po-|sprzątać 38 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 28 invoice; texture
glina 5 clay; cop (slang)
do-|stęp|-n|-ość 7 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus; (się) to concentrate (on: na) <koncentrować =koncentrować ~ASP:pf
klikać 25 to click =kliknąć
doktryna 5 doctrine
s-|prawdz|-ian 3 (school) test, check <sprawdzić
odwiedz|-iny 95 visit, visiting <odwiedzić #|(noun)
mocz 85 urine
roz-|czar|-owa|-nie 4 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 36 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 113 plane, surface; level <płaski
białorus|-ki 6 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 40 to marry, to wed <ślub =poślubiać #done||(verb)
baron 651 baron
po-|szukiw|-any 0 wanted (by the police); sought after <poszukiwać ~PART:ny
hall 69 hall, lobby
pielgrzym|-ka 1 pilgrimage <pielgrzym #|(activity)
z-|dziw|-ić 40 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
chudy 488 thin; lean, low-fat
Konrad 235 a man’s name
getto 154 ghetto
sowa 117 owl
Gorzów 304 Gorzów (a city)
kusić 299 to tempt =skusić
lektor 26 voice-over reader; language teacher
po-|malować 10 to paint; (się) to put on make-up <malować =malować #done
piramida 33 pyramid
ws-|kaza|-nie 4 indication <wskazać ~NOM:vn
po-|zwać 153 to sue, to take to court <zwać =pozywać #done
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <długi =przedłużać ~VRB:ić #past
gośc|-in|-ny 8 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 4 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 3 admiration <podziwiać ~NOM:zero
cech|-ować 45 to characterise, to mark; (się) to be marked, to be characterised (by: INS) <cecha ~VRB:ować
powol|-ny 8 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 52 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <palić =wypalać #|burn
gór|-ka 1 hill, hump <góra ~DIM:fn
wid|-n|-ieć 341 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
trybuna 5 stand, platform
okrąg 415 circle (the line)
Singapur 251 Singapore
ziomek 148 mate, buddy (informal)
sprzecz|-n|-ość 7 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 3 coat of arms
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
deser 30 dessert
wędr|-ówka 1 hike, trek, wandering <wędrować #|(activity)
przy-|witać 38 to welcome, to greet; (się) to say hello (to: z) <witać =witać #arriving
słup 73 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
bon 3 voucher
premia 2 bonus (extra pay)
higiena 5 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
golf 71 golf
jacht 9 yacht
zastęp|-czy 17 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 7 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
po-|żegn|-ać 38 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
sweter 212 jumper, sweater
fajka 1 pipe (for smoking); (informal) cigarette
placek 20 flat cake, pancake
rur|-ka 1 thin pipe, tube; straw <rura ~DIM:fn
statut 9 charter, articles of association
pastor 467 pastor, minister (of a church)
kozak 18 boot (high)
spam 3 spam (junk email)
Szkocja 39 Scotland
u-|praw|-n|-i|-ony 19 entitled, authorised (to: do) <uprawnić ~PART:ny
u-|nie-|moż|-liw|-iać 23 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 2 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 2 consumption <konsumować ~INTL:cja
patriarcha 344 patriarch
Armenia 39 Armenia
s-|kojarz|-enie 4 association (of ideas) <skojarzyć ~NOM:vn
proch 89 dust; gunpowder
żółw 347 tortoise, turtle
ojcz|-ysty 78 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 4 food, nourishment <żywić ~NOM:vn #(faded)
zagłębie 79 coalfield, mining region, basin
hak 18 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
gówni|-any 0 shitty, crap (vulgar) <gówno #|(adjective)
motyl 303 butterfly
za-|sił|-ek 29 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 308 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 81 shortage, deficiency
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 7 importance; validity <ważny ~SFX:osc
dusić 299 to strangle; to stew; (się) to choke =udusić
dron 195 drone
dyktator 26 dictator
szachy 84 chess
o-|świetl|-enie 4 lighting <oświetlić ~NOM:vn
indeks 3 index; student’s record book
drut 253 wire; knitting needle
mazur|-ski 6 of Masuria (the lake region) <Mazury ~ADJ:ski
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
zbrodn|-iarz 31 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 1 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 250 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
grafik 16 graphic designer <grafika
rozpacz 93 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 3 pile, heap, stack
hipoteza 5 hypothesis
interpretować 12 to interpret =zinterpretować
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
bagaż 85 luggage, baggage
wuj 116 uncle
tecz|-ka 1 briefcase; folder, file <teka ~DIM:fn
order 30 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 8 expensive, costly <koszt ~ADJ:ny
komp 71 computer (informal) <komputer
sporządzić 60 to draw up, to prepare, to make =sporządzać
pluć 969 to spit =plunąć
legion 3 legion
za-|bez-|piecz|-ać 11 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <zabezpieczyć =zabezpieczyć ~ASP:ipf #|||keep …ing
komin 73 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
gigant 763 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
pełn|-ia 37 fullness; full moon <pełny #full|(noun)
członk|-ini 255 member (a woman) <członek ~SFX:fem
wice-|prezydent 34 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
gier|-ka 1 (little) game <gra ~DIM:fn
za-|żądać 372 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 74 lunch
spowiedź 243 confession (in church) <spowiadać
wiać 1149 to blow (of the wind) =powiać
polować 160 to hunt (for: na) =upolować
apel|-ować 283 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 49 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 55 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
w-|nios|-k|-ować 160 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
słup|-ek 20 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliw|-iać 11 to justify, to excuse; (się) to make excuses, to justify oneself <usprawiedliwić =usprawiedliwić ~ASP:ipf #||keep …ing
wid|-ownia 37 audience; auditorium <widz ~SFX:place
po-|bór 81 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 2 division (of an army)
guz 187 bump, lump, tumour
roz-|pad 35 break-up, disintegration, decay <rozpaść ~NOM:zero
remis 3 draw, tie (in sport)
Szwed 458 Swede <Szwecja
za-|dłuż|-enie 4 debt <zadłużyć ~NOM:vn
delta 21 delta (river mouth or Greek letter)
rumuń|-ski 6 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 2 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 2 immigration <imigrować ~INTL:cja
s-|krzywdzić 60 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 19 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 3 rubble, debris
komunikować 45 to communicate, to announce; (się) to communicate (with: z) =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
sms 1054 text message
Bośnia 479 Bosnia
gener|-ator 42 generator <generować #|thing that
wulkan 3 volcano
majtki 137 knickers, underpants
banknot 9 banknote
zlecić 75 to commission, to assign, to order (work) =zlecać
impuls 3 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
supermarket 9 supermarket
tweet|-ować 102 to tweet <tweet =zatweetować ~VRB:ować
Rom 68 Rom (one of the Roma)
szkol|-ić 1085 to train, to instruct <szkoła =wyszkolić #|(verb)
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 746 (rude) old man; beggar; grandfather
chwil|-ka 1 a moment, a second <chwila ~DIM:fn
hierarchia 2 hierarchy
Teksas 103 Texas
rywal|-izować 160 to compete (with: z) <rywal ~VRB:ować
machać 23 to wave =machnąć
grant 9 grant (money for research)
atom 3 atom
odzwierciedlać 11 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
tarnow|-ski 6 of Tarnów <Tarnów ~ADJ:ski
minus 3 minus; drawback
krat|-ka 1 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
szyć 244 to sew =uszyć
bez-|względ|-ny 8 ruthless; absolute <względny ~ADJ:neg
prom 3 ferry; (space) shuttle
błona 5 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 8 open, public, not secret
cera 28 complexion, skin (of the face)
pod-|palić 52 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 152 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 2 trilogy
pszczoła 362 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 21 instalment
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 28 prefecture
sam|-o-|bój|-czy 17 suicidal, suicide <samobójca #|||(adjective)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 7 thickness <gruby ~SFX:osc
ryzyk|-owny 8 risky <ryzyko ~ADJ:ny
star|-ost|-a 1062 district governor; class representative <stary #|-ness
swo|-isty 78 distinctive, peculiar; a kind of <swój #one’s own|(adjective)
ordynacja 2 (electoral) law, (tax) code
gorzki 6 bitter
przysięg|-a 598 oath <przysięgać
londyń|-ski 6 London, of London <Londyn ~ADJ:ski
zakon|-nic|-a 27 nun <zakonnik
sedno 14 heart (of the matter), crux, essence
brew 677 eyebrow
gacie 224 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 3 clip, music video
z-|męcz|-enie 4 tiredness <zmęczyć ~NOM:vn
tanc|-erz 31 dancer <taniec ~SFX:arz
hormon 3 hormone
śród-|mieści|-e 43 city centre <miasto #in the middle of
rzeź 414 slaughter, massacre
po-|żąd|-any 0 desirable, sought after <pożądać ~PART:ny
szwajcar|-ski 6 Swiss <Szwajcaria ~ADJ:ski
latarnia 37 street lamp, lantern; lighthouse
taras 3 terrace
gwardia 2 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
szambo 14 cesspit, septic tank
pułk 13 regiment
dziw|-o 14 wonder, marvel; (o dziwo) strangely enough <dziw
za-|łatw|-iać 11 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <załatwić =załatwić ~ASP:ipf #||keep …ing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 21 steelworks
wykroczenie 4 minor offence
z-|god|-n|-ość 7 agreement, conformity, compatibility <zgodny ~SFX:osc
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
Jadwiga 61 a woman’s name
ekscytować 135 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 4 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 417 to bloom, flower; to flourish =zakwitnąć
Madagaskar 251 Madagascar
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
obe-|jś|-cie 43 way round, workaround <obejść ~NOM:vn
batalion 3 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 6 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 234 the Baltic (Sea)
Oskar 134 a man’s name
kurator 26 guardian, probation officer; curator
przy-|tulić 52 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <tulić =przytulać #close
fenomen 3 phenomenon, marvel
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
profesjonal|-ista 36 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 4 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 6 a certain, one (before a name) <jaki #some
rzetelny 8 reliable, conscientious, honest
kreatyw|-n|-ość 7 creativity <kreatywny ~SFX:osc
do-|bór 81 selection, choice <dobrać ~NOM:zero
na-|ciskać 11 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 3 design (of objects, interiors)
błogosławi|-ony 19 blessed <błogosławić ~PART:ny
troszcz|-yć 147 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 149 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 4 extension <przedłużyć ~NOM:vn
radar 30 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
uzupełn|-ienie 4 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 67 habitat, homestead ~SFX:isko #settle
Oświęcim 360 Oświęcim (site of the Auschwitz camp)
koc 217 blanket
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 36 activist <aktywny ~INTL:ista #active
głow|-ica 27 warhead; head (of a machine) <głowa #|thing
na-|rażać 11 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <narazić =narazić ~ASP:ipf #|strike
sztywny 8 stiff, rigid
ob-|raź|-liwy 49 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 1057 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
komfort 9 comfort
cofać 23 to move back, to reverse; (się) to step back =cofnąć
kombinować 63 to scheme, to wangle; to combine =skombinować
nad-|zor|-czy 17 supervisory <nadzór #||(adjective)
u-|częszcz|-ać 11 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 408 zombie
zdobić 1214 to decorate, to adorn =ozdobić
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
koch|-an|-ek 97 lover (a man) <kochać #love|…-ed|one who
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 2 recommendation <rekomendować ~INTL:cja
klasyka 24 the classics
w-|raż|-liw|-ość 7 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 67 tango
krzywy 0 crooked
biodro 206 hip
sztandar 30 banner, flag
faworyt 34 favourite
parodia 2 parody
s-|kraść 607 to steal <kraść =kraść #off
za-|oszczędzić 60 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 8 dynamic <dynamika ~INTL:yczny
pula 87 pool, pot (of money, prizes)
los|-owy 0 random, chance <los ~ADJ:owy #chance
tablicz|-ka 1 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 17 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 4 taxation <opodatkować ~NOM:vn
Rita 21 a woman’s name
od-|głos 3 sound, noise <głos #back
po-|karm 3 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
syf 3 filth, a mess (slang, crude)
kwadrat 9 square
segment 9 segment, section; wall unit
psychika 24 psyche, mind
sekta 21 sect, cult
po-|więk|-sz|-ać 11 to enlarge, to increase; (się) to grow, to get bigger <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 196 sorcerer, wizard
Damian 68 a man’s name
celebryta 96 celebrity
sens|-owny 8 sensible, reasonable, meaningful <sens ~ADJ:ny
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 3 boxing; stall, cubicle
magister 868 holder of a master’s degree
po-|ciągać 11 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 52 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 58 Saturday <sobota #|(adjective)
wspól|-nik 16 business partner; accomplice <wspólny ~SFX:nik
kaliber 327 calibre
ryb|-ka 1 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
wahać 23 (się) to hesitate; to vary, to fluctuate =zawahać
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
czerń 121 black, blackness <czarny
wał 48 embankment; shaft
Borys 68 a man’s name
kończ|-yna 5 limb <koniec #end|(noun)
adopc|-ja 2 adoption <adoptować #|(noun)
dylemat 9 dilemma
gryźć 778 to bite, to chew; (się) to clash (colours) =ugryźć
ze-|rwa|-nie 4 breaking off, break-up <zerwać ~NOM:vn
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzen|-iać 11 to spread; (się) to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf #||keep …ing
kilo 54 kilo <kilogram
troje 339 three (children, or a mixed group)
po-|leg|-ły 50 fallen, killed in action <polec ~PART:ly #done|lie|that has …
święc|-ić 306 to bless; to celebrate; (się) to be brewing (co się święci: what is going on) <święty =poświęcić ~VRB:ić
prymitywny 8 primitive, crude
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
koktajl 69 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 152 to worry, to alarm; (się) to get worried <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 4 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 21 punchline, point (of a story)
po-|szanowa|-nie 4 respect <szanować ~NOM:vn #done
Mińsk 199 Minsk
kukurydza 189 maize, sweetcorn
za-|sil|-ać 11 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf #||keep …ing
za-|kłóc|-enie 4 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 329 beetroot; (insulting) yokel, lout
kanclerz 31 chancellor
talk 13 talc, talcum powder
równa|-nie 4 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 26 hairdresser, barber
monopol 69 monopoly
Panama 105 Panama
nad-|zor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 205 hunter
zachwycać 118 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 4 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 772 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 23 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
Murzyn 53 black man (an old word, now felt to be offensive)
wy-|przedz|-ać 11 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf #||keep …ing
wydaw|-niczy 17 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 352 pearl
lubuski 6 of the Lubusz region (in the west)
ostrz|-e 100 blade <ostry
fanatyk 16 fanatic
czosnek 29 garlic
maść 7 ointment
szczęka 24 jaw
Paulina 5 a woman’s name
autentyczny 8 authentic, genuine
Kreml 410 the Kremlin
szata 21 robe, garment
operować 12 to operate (on) =zoperować
buzia 37 (affectionate) face, mouth; kiss
pseudo 54 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 6 gay <gej ~ADJ:ski
drzeć 513 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 16 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 351 Zabrze (a city in Silesia)
subtelny 8 subtle, delicate
rozważa|-nie 4 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|nudz|-ić 60 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
marchew|-ka 1 carrot <marchew ~DIM:fn
gapić 295 (się) to stare, to gape (at: na)
turbo 54 turbo, turbocharger
o-|burz|-ony 19 outraged, indignant (at: na) <oburzyć ~PART:ny
idol 82 idol
po-|patrzyć 64 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
norwe|-ski 6 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 21 cassette, tape
gramatyka 24 grammar
klub|-owy 0 club <klub ~ADJ:owy
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
nie-|let|-ni 58 underage <lato #|year|(adjective)
menadżer 134 manager
blondyn|-ka 1 blonde, fair-haired woman <blondyn ~SFX:fem
po-|średni 58 indirect; intermediate <średni #(faded)|middle
nuta 21 note (in music); hint, touch
oliwa 5 olive oil
żenujący 17 embarrassing
symbol|-izować 260 to symbolise <symbol ~VRB:ować
wy-|musić 124 to force, to extort <musieć =wymuszać #out
studnia 37 well (for water)
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
pot 9 sweat
koryto 154 trough; riverbed
po-|dróż|-nik 16 traveller, explorer <podróż ~SFX:nik
na-|ucz|-ać 11 to teach (formal) <nauczyć =nauczyć ~ASP:ipf #||keep …ing
pomoc|-nicz|-y 17 auxiliary, ancillary <pomocnik
systemat|-yczny 8 systematic, regular <system ~INTL:yczny
łyżka 1 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 6 victorious, winning <zwycięzca ~ADJ:ski
łąka 24 meadow
szereg|-owy 0 terraced (dom szeregowy); ordinary, rank-and-file; (as a noun) private (soldier) <szereg ~ADJ:owy
w-|pływ|-owy 49 influential <wpływ ~ADJ:owy
dog 55 Great Dane
nieograniczony 19 unlimited <ograniczyć
żałoba 237 mourning
mis|-ka 1 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 493 a sweet, a piece of candy <cukier ~DIM:m
od-|różn|-iać 23 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf #||keep …ing
blacha 129 sheet metal; baking tray
wy-|chow|-awczy 17 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
Nepal 168 Nepal
pigułka 1 pill
perfekc|-yjny 0 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 1 fan (a woman) <fan ~SFX:fem
spektrum 65 spectrum
o-|zdob|-ny 8 decorative, ornamental <ozdoba ~ADJ:ny
Liban 103 Lebanon
truć 244 to poison =otruć
przy-|kryw|-ka 1 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 4 hesitation; fluctuation <wahać ~NOM:vn
paragraf 3 section, paragraph (of a law)
po-|praw|-n|-ość 7 correctness <poprawny ~SFX:osc
obligacja 2 bond (in finance)
skarpet|-ka 1 sock <skarpeta ~DIM:fn
ob-|rób|-ka 1 processing, treatment <obrobić ~NOM:ek #all around|do
cham 213 boor, lout
alfabet 9 alphabet
elewacja 2 façade
za-|gubi|-ony 19 lost <zagubić ~PART:ny
belka 1 beam (of wood)
pospolity 140 common, ordinary
biżuteria 2 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 9 doctorate, PhD <doktor #|(noun)
dynamika 24 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 548 grain, cereals
wdowa 117 widow
ring 13 boxing ring
autonomia 2 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
pasożyt 181 parasite
brud 35 dirt
zwierz|-ak 55 animal, pet <zwierzę #|(informal)
robak 55 worm, bug
samiec 349 male (of an animal) <sam
s-|pierdolić 52 to screw up, to wreck (vulgar); to run off (vulgar) <pierdolić =spierdalać #done
pal|-ny 0 flammable, combustible; (broń palna) a firearm <palić ~ADJ:alny
prze-|mow|-a 117 speech, address <przemówić #through|speak
lojaln|-ość 7 loyalty <lojalny ~SFX:osc
przy-|mus 3 compulsion <przymusić ~NOM:zero #to|have to
od-|cień 159 shade, hue <cień #off
praktyk|-ować 12 to practise <praktyka #practice|(verb)
pancer|-ny 0 armoured <pancerz ~ADJ:ny
upamiętniać 23 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive; rival <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 17 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
o-|pas|-ka 1 band (round the head or the arm); (opaska uciskowa) tourniquet <pas ~NOM:ek #around|belt|thing
prze-|j|-ęty 46 excited, moved, worried <przejąć ~PART:ny #through|take
narta 21 ski
nasto|let|-ni 58 teenage ~CMP:compound #-teen|year
stadium 65 stage (of an illness, a project)
o-|pracow|-ywać 110 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 12 to occupy
menedżer 134 manager
naleśnik 180 pancake, crêpe
pała 125 truncheon; F, the lowest mark (informal)
lawa 5 lava
w-|ciskać 11 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
uzupełnić 41 to complete, to supplement, to top up <zupełny =uzupełniać
mąka 24 flour
elf 402 elf
s-|formuł|-owa|-nie 4 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 45 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
do-|rosnąć 732 to grow up, to become an adult <rosnąć =dorastać #as far as
erotyczny 0 erotic
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
włókno 285 fibre
s-|późn|-ić 41 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
wilgot|-ny 8 damp, moist <wilgoć ~ADJ:ny
z-|u-|pełn|-y 8 complete, total <pełny #(faded)|(faded)|full
wy-|po-|wiedz|-enie 4 notice (ending a contract) <wypowiedzieć #out|done|make known|…-ing
gruz|-iński 6 Georgian <Gruzja ~ADJ:ski
kosz|-yk 18 basket <kosz ~DIM:m
panorama 5 panorama, skyline
Kopernik 823 Copernicus
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
Monachium 138 Munich
cząst|-eczka 1 molecule <cząstka ~DIM:fn
entuzjazm 3 enthusiasm
u-|czc|-iw|-ość 7 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 8 useful <pożytek ~ADJ:ny
gwałc|-iciel 82 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 7 uncertainty <niepewny ~SFX:osc
zmagać 23 (się) to struggle, to grapple (with: z)
kub|-ański 6 Cuban <Kuba ~ADJ:ski #Cuba
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 4 counteraction <przeciwdziałać ~NOM:vn
Wielkopolska 178 Greater Poland (the region around Poznań)
ława 5 bench; coffee table
milicja 2 militia; police (in communist Poland)
akustyczny 0 acoustic
poprzedzać 11 to precede, to come before <poprzedzić =poprzedzić
od-|dal|-ić 52 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
pierścion|-ek 20 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 4 surprise, astonishment <zdziwić ~NOM:vn
walnąć 88 to hit, to bang, to whack <walić =walić
mobil|-izacja 2 mobilisation <mobilizować ~INTL:cja #mobile
o-|ciepl|-enie 4 warming; insulation <ocieplić ~NOM:vn
po-|strzel|-ić 52 to shoot and wound <strzelić #(faded)|shoot|(verb)
o-|czekiw|-any 0 expected, awaited <oczekiwać ~PART:ny
biuletyn 3 bulletin, newsletter
matma 5 maths (school slang) <matematyka
zainicjować 10 to initiate =inicjować
koordyn|-ator 26 coordinator <koordynować #|one who
łow|-ca 44 hunter <łowić ~SFX:agent
portugal|-ski 6 Portuguese <Portugalia ~ADJ:ski
animować 70 to animate
fach|-owiec 107 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 21 envelope
szpieg 171 spy
s-|tocz|-nia 37 shipyard <toczyć ~SFX:place #down|roll
Gabriel|-a 2 a woman’s name <Gabriel
trening|-owy 0 training <trening ~ADJ:owy
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
roz-|głos 3 publicity, fame <rozgłosić #outwards
warga 61 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
sensacja 2 sensation
prac|-ownicz|-y 17 workers’, staff- <pracownik #|the … one
pluton 3 platoon; Pluto; plutonium
klon 816 maple (klonu); clone (klona)
u-|kształt|-ować 10 to shape, form; (się) to take shape, to form <kształtować =kształtować ~ASP:pf
magister|-ski 6 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 122 to protect (from: przed) <chronić =chronić ~ASP:pf
terminal 145 terminal
Budda 680 Buddha
zając 1189 hare
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wiel|-o-|krot|-n|-y 0 multiple, repeated <wiele ~CMP:compound #many||times
konserw|-acja 2 maintenance, conservation <konserwować ~INTL:cja
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 28 row, scene
Tunezja 39 Tunisia
Arizona 105 Arizona
krzywdzić 211 to harm, to hurt, to wrong =skrzywdzić
dedykować 63 to dedicate =zadedykować
sierota 21 orphan
błyszczeć 144 to shine, gleam
głup|-iec 524 fool <głupi #stupid|one who
krata 21 bars, grating; check (pattern)
do-|cel|-owy 0 target, final <cel ~ADJ:owy #to|goal
reaktor 42 reactor
centy-|metr 42 centimetre; tape measure <metr #hundredth
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 20 nook, quiet corner <kąt ~DIM:m #behind|corner|little
Belgrad 325 Belgrade
nić 413 thread
interfejs 3 interface
kryształ 48 crystal
narzeka|-nie 4 complaining <narzekać ~NOM:vn
u-|biór 81 dress, clothing <ubrać #(faded)|take
papie|-ski 6 papal <papież ~ADJ:ski
oszczędzić 60 to save; to spare =oszczędzać
taktycz|-ny 0 tactical <taktyka ~ADJ:ny
s-|płacić 75 to pay off, to repay <płacić =spłacać #down
za-|braniać 118 to forbid, to ban <zabronić =zabronić ~ASP:ipf
elegancki 752 elegant, smart
roz-|patrzyć 15 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 191 frost, freezing weather
za-|brzmieć 454 to sound, to ring out <brzmieć =brzmieć #starting
frustr|-acja 2 frustration <frustrować ~INTL:cja
los|-owa|-nie 4 draw (of lots, a lottery) <losować ~NOM:vn #lot
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
mur|-owany 0 brick, stone; dead certain (informal) <murować ~PART:ny #wall
rockowy 0 rock (music)
luksus 3 luxury
mord 35 murder
selekcja 2 selection
dyplomata 96 diplomat
wygoda 114 comfort, convenience
Angola 39 Angola
prze-|sł|-anka 1 premise, indication <przesłać #ahead|send|thing
wy-|cin|-ka 1 felling (of trees) <wycinać ~PFX:wy #out|cut|(noun)
pryzmat 9 prism; (przez pryzmat) in the light of
kulinarny 0 culinary, cookery
ekspoz|-ycja 2 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 14 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 4 reasoning <rozumować ~NOM:vn
anulować 12 to cancel, annul
z-|niż|-ka 1 discount, reduction <zniżyć ~NOM:ek #down|low
specjalizacja 2 specialisation
wróż|-ka 1 fairy; fortune-teller <wróżyć ~SFX:fem #tell fortunes
etycz|-ny 0 ethical <etyka ~ADJ:ny
konwój 120 convoy
zamożny 8 wealthy, well-off
s-|praw|-n|-ość 7 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 255 champion, master (woman) <mistrz ~SFX:fem
dzik 55 wild boar <dziki
ob-|rot|-owy 0 revolving <obrót ~ADJ:owy
w-|draż|-ać 11 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf #||keep …ing
za-|ćm|-ienie 4 eclipse <zaćmić #over|dark|…-ing
bałty|-cki 6 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 111 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 16 person of the same age, peer <równy #equal|the … one
po-|sel|-ski 6 parliamentary, of a member of parliament <poseł ~ADJ:ski
są-|siad|-ka 1 neighbour (woman) <sąsiad ~SFX:fem
smród 91 stench <śmierdzieć
dydaktyczny 0 teaching, didactic
prze-|jebać 200 to blow, to lose (vulgar); (mieć przejebane) to be in deep trouble (vulgar) <jebać #away
blisk|-ość 7 closeness <bliski ~SFX:osc
jutrz|-ejszy 139 tomorrow’s <jutro #|of …
pudło 115 box; (at shooting) a miss
u-|pamięt|-n|-ić 41 to commemorate <pamiętny =upamiętniać ~VRB:ić #make
tablet 253 tablet (the computer)
faszysta 36 fascist
migrant 34 migrant
ołów|-ek 20 pencil <ołów #|thing
kop|-acz 31 digger; (poor) footballer (contemptuous) <kopać ~SFX:agent
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 5 disgrace, shame
patent 9 patent; (informal) clever trick
socjologia 2 sociology
wy-|kopać 131 to dig up, to dig out <kopać =wykopywać #out
nuda 33 boredom; bore (a person)
garnek 20 pot, saucepan
molestować 172 to harass, molest
antybiotyk 13 antibiotic
sztucz|-ka 1 trick <sztuka ~DIM:fn
ciążyć 490 to weigh (on: na)
Wilno 412 Vilnius
do-|jrza|-ł|-ość 7 maturity <dojrzały ~SFX:osc
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
mal|-eć 341 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 27 womb, uterus
kaloria 2 calorie
w-|kracz|-ać 23 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf #||keep …ing
seks|-ualn|-ość 7 sexuality <seksualny ~SFX:osc
pogod|-owy 0 weather- <pogoda ~ADJ:owy
kapital|-izm 3 capitalism <kapitał ~INTL:ista
paskudny 8 nasty, ugly
cywiliz|-ować 70 to civilise <cywilizacja ~VRB:ować #civilisation
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 490 (się) to concern, be about (bookish)
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 1 fight, brawl <bić ~NOM:ek
nowel|-izacja 2 amendment (of a law) <nowelizować ~INTL:cja #amendment
maszyn|-owy 0 machine <maszyna ~ADJ:owy
Nigeria 39 Nigeria
u-|sprawiedliw|-ienie 4 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 24 chronicle
partner|-stwo 14 partnership <partner ~SFX:stwo
po-|ciesz|-enie 4 consolation <pocieszyć ~NOM:vn
ws-|trząs 3 shock, tremor <wstrząsnąć
prze-|gapić 40 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 4 illusion <łudzić ~NOM:vn #done
harmonia 2 harmony; accordion
ssać 1060 to suck
u-|spokaj|-ać 23 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf #||keep …ing
kwartał 48 quarter (of a year)
irań|-ski 6 Iranian <Iran ~ADJ:ski
ekspansja 2 expansion
rat|-ownik 16 rescuer, lifeguard <ratować ~SFX:nik
republikanin 233 Republican
głoś|-nik 18 loudspeaker <głośny ~SFX:nik
kolczyk 18 earring
drzew|-ko 57 small tree <drzewo ~DIM:fn
prywat|-yzacja 2 privatisation <prywatyzować ~INTL:cja #private
irlandz|-ki 6 Irish <Irlandia ~ADJ:ski
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
ogniwo 14 link (of a chain); cell (solar)
zbaw|-ienie 4 salvation <zbawić ~NOM:vn
pierwiast|-ek 20 (chemical) element; root (in mathematics) <pierwszy #first|thing
księż|-na 158 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 2 concentration <koncentrować ~INTL:cja
Karaiby 84 the Caribbean
Toronto 138 Toronto
wydoby|-wać 11 to extract, to get out; to mine; (się) to get out, to come out (of: z) <wydobyć =wydobyć ~ASP:ipf #|keep …ing
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
inter-|aktyw|-ny 0 interactive <aktywny ~ADJ:ny #between|active
potom|-stwo 14 offspring <potomek ~SFX:stwo
sponsor|-ować 12 to sponsor <sponsor ~VRB:ować
hrabia 789 count (nobleman)
truc|-izna 113 poison <truć #|(noun)
roz-|mów|-ca 44 the person one is talking to <rozmowa ~SFX:agent
parter 30 ground floor
po-|ży|-tek 29 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 4 lap <okrążyć ~NOM:vn
widmo 14 spectre, ghost; spectrum
stos|-owny 8 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 5 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 7 sovereignty <suwerenny ~SFX:osc
Algieria 39 Algeria
stabil|-izacja 2 stability, stabilisation <stabilizować ~INTL:cja #stable
motto 154 motto
trans 3 trance
co|dzien|-n|-ość 7 everyday life <codzienny ~SFX:osc #every|day
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
Katalonia 39 Catalonia
krzew 3 shrub
płótno 975 canvas, linen
karton 3 cardboard; carton
szczer|-ość 7 sincerity, honesty <szczery ~SFX:osc
laser 42 laser
żreć 1243 to scoff, to gobble; to eat (of animals) =zeżreć
prze-|wod|-ni 58 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 985 orange (the fruit)
nie-|jasny 143 unclear <jasny ~ADJ:neg #not|clear
jad 35 venom, poison
siać 1045 to sow, to spread =posiać
piorun 73 thunderbolt, lightning
głuchy 405 deaf; dull (of a sound)
Kamil|-a 799 a woman’s name <Kamil
limuzyna 5 limousine
Zofia 2 a first name
pornografia 2 pornography
łap|-ówka 1 bribe <łapa
w-|ciel|-ić 52 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
grzbiet 9 back (of an animal); ridge; spine (of a book)
proto-|typ 3 prototype <typ #first
nie-|win|-n|-ość 7 innocence <niewinny ~SFX:osc
Chopin 215 Chopin
tka|-nina 5 fabric <tkać #|(noun)
po-|śpiech 89 hurry, haste <pospieszyć #(faded)|hurry
dwieście 744 two hundred
autyzm 3 autism
pod-|karpac|-ki 6 of the Podkarpacie region (in the south-east) ~ADJ:ski #at the foot of|Carpathians
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 2 jungle
Elbląg 199 Elbląg (a city in northern Poland)
wredny 8 mean, nasty (informal)
po-|wiad|-om|-ić 40 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
przy-|tom|-n|-ość 7 consciousness <przytomny ~SFX:osc
komandor 26 captain (in the navy)
podły 167 mean, vile; foul, wretched
wy-|równ|-ać 38 to level, to even out; to equalise <równać =wyrównywać #to the end
jarać 32 to smoke (informal); (się) to be thrilled (about: INS) (slang)
inger|-encja 2 interference, intervention <ingerować ~INTL:cja
tapeta 21 wallpaper
truskawka 1 strawberry
kapusta 179 cabbage
egzotyczny 0 exotic
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 14 (upright) piano
zieleń 121 green; greenery <zielony
bas 3 bass (a voice, a guitar)
norm|-aln|-ość 7 normality <normalny ~SFX:osc
czarn|-o-|skór|-y 170 Black, dark-skinned <czarny ~CMP:compound #black||skin
kompozytor 26 composer <komponować
figur|-ka 1 figurine <figura ~DIM:fn
azyl 69 asylum
kontrast 86 contrast
bransolet|-ka 1 bracelet <bransoleta ~DIM:fn
Hongkong 234 Hong Kong
wy-|walcz|-yć 15 to win, to gain (by fighting) <walczyć #out
fundament|-alny 0 fundamental <fundament ~INTL:alny
sokół 609 falcon
pchać 11 to push; (się) to push one’s way in, to push and shove =pchnąć
piana 5 foam
po-|średn|-ik 16 middleman, agent <pośredni #(faded)|middle|one who is
czaić 711 (się) to lurk, to lie in wait; to get it, to understand (informal) =zaczaić
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kurz 85 dust
kp|-ina 5 mockery, a joke <kpić #|(noun)
historyj|-ka 1 short story, anecdote <historia ~DIM:fn #story
na-|pęd|-owy 0 driving, drive; (olej napędowy) diesel <napęd ~ADJ:owy
Mazowsze 351 Mazovia (the region around Warsaw)
dział|-acz|-ka 1 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 15 to lengthen, extend; (się) to get longer <długi =wydłużać ~VRB:ić #out
handl|-arz 31 dealer, trader <handel ~SFX:arz
zachodni|-o-|pomorski 6 West Pomeranian <pomorski ~CMP:compound #west||Pomeranian
nie-|po-|wodz|-enie 4 failure <powodzenie ~ADJ:neg
bibl|-ijny 0 biblical <biblia ~INTL:yjny
sekretar|-ka 1 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
jeleń 305 stag, red deer; (informal) sucker
kreacja 2 creation; outfit
za-|wołać 38 to call, to shout <wołać =wołać ~ASP:pf
pasażer|-ski 6 passenger <pasażer ~ADJ:ski
dup|-ek 148 arsehole, jerk (vulgar) <dupa #|one who
wywierać 11 to exert (influence, pressure) =wywrzeć
oblężenie 4 siege
strzała 125 arrow
rekord|-owy 0 record (as in record year) <rekord ~ADJ:owy
Rzymianin 146 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 2 inspection
wice-|premier 26 deputy prime minister <premier #deputy
idiot|-yczny 8 idiotic <idiota ~INTL:yczny
instancja 2 level (of a court or office), authority
ryb|-ak 16 fisherman <ryba ~SFX:agent
po-|wiek|-a 24 eyelid <wieko #over|lid
Mołdawia 39 Moldova
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 218 thirteen
spryt|-ny 8 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 4 decoration, medal <odznaczyć ~NOM:vn #apart|mark
nad-|garst|-ek 20 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 75 to enrich; (się) to get rich <bogacić =wzbogacać #up
cytryna 5 lemon
słów|-ko 57 word (to learn), little word <słowo ~DIM:fn
czcionka 1 font, typeface
skarż|-yć 98 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
instynkt 9 instinct
potępiać 11 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować #target|(verb)
folia 2 plastic film, cling film; (metal) foil
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
gum|-owy 0 rubber <guma ~ADJ:owy
Harvard 325 Harvard
baner 324 banner (advertising)
pedagog 171 educator, school counsellor
morał 48 moral (of a story)
beton|-owy 0 concrete <beton ~ADJ:owy
katolic|-yzm 3 Catholicism <katolik ~INTL:ista
publicysta 36 journalist, commentator
ofensywa 5 offensive
cnota 491 virtue
synonim 3 synonym
Ludwik 196 a man’s name
adoptować 12 to adopt (a child, an animal) =zaadoptować
Bogdan 68 a man’s name
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 44 liar <kłamać ~SFX:agent
roz-|patr|-ywać 110 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <uścisnąć #(faded)|squeeze
roz-|szerz|-ać 11 to widen, to extend, to expand; (się) to widen, to spread <rozszerzyć =rozszerzyć ~ASP:ipf #||keep …ing
rekin 71 shark
prze-|kl|-eństwo 14 swear word, curse <przekląć ~SFX:stwo
lokomotywa 5 locomotive, engine
estetyka 24 aesthetics, look
zer|-owy 0 zero <zero ~ADJ:owy
metafora 28 metaphor
bank|-ow|-ość 7 banking <bankowy ~SFX:osc
gwałcić 306 to rape; to violate (the law, rights) =zgwałcić
brednia 37 nonsense, rubbish
hokej 787 ice hockey
piękn|-ość 7 beauty (a woman); beauty <piękny ~SFX:osc
s-|pak|-ować 10 to pack, to wrap; (się) to pack one’s things <pakować =pakować ~ASP:pf
komplement 9 compliment
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
rezerw|-owy 0 reserve, substitute <rezerwa ~ADJ:owy
parlamentarzysta 36 member of parliament <parlament
s-|chwytać 38 to catch, seize <chwytać =chwytać #done
przestępczy 17 criminal
Urugwaj 168 Uruguay
przeklinać 23 to swear, curse =przekląć
wyzwolić 1181 to liberate, to free, to release =wyzwalać
niemy 0 mute; silent (of a film)
prze-|łom|-owy 0 groundbreaking <przełom ~ADJ:owy
eko-|system 3 ecosystem <system #eco
złot|-ówka 1 one-zloty coin, a zloty <złoty
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 20 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 23 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 170 gloomy, grim
perski 6 Persian
wiadro 206 bucket
biur|-o-|krac|-ja 2 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 11 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 20 glass (for wine, vodka) <kielich ~DIM:m
pękać 23 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 1 lens <soczewica ~DIM:fn
bliźni|-ak 380 twin <bliźni #near|the … one
za-|ostrz|-yć 15 to sharpen; to tighten up (rules); (się) to get worse, to intensify <ostrzyć =zaostrzać #make
konkurować 45 to compete
s-|kurwy|syn 608 son of a bitch (vulgar) <kurwa #out of|whore|son
poziom|-y 0 horizontal <poziom
uprzejmy 8 polite, kind
wokalista 36 singer, vocalist
szlag 13 (only in curses) szlag by to trafił!: damn it!
apostoł 203 apostle
hasztag 13 hashtag
zioło 539 herb
młyn 73 mill
farmaceut|-yczny 0 pharmaceutical <farmacja ~INTL:yczny #pharmacy
skrzypce 1049 violin
o-|zdobić 950 to decorate, to adorn <zdobić =zdobić ~ASP:pf
glob 3 globe, the Earth
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
komunalny 0 municipal, council (as in council flat)
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
larwa 5 larva
wy-|cof|-ywać 110 to withdraw, to pull out; (się) to pull out, to back out (of: z) <wycofać =wycofać ~ASP:ipf
darow|-izna 113 donation <darować #|(noun)
immunitet 9 immunity (from the law)
u-|rosnąć 431 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 785 nail (for a hammer)
Jerozolima 105 Jerusalem
zadowol|-enie 4 satisfaction <zadowolić ~NOM:vn
iskra 346 spark
profit 9 profit, gain (bookish)
mnożyć 887 to multiply; (się) to multiply, to breed =pomnożyć
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
Estonia 39 Estonia
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
lecz|-niczy 17 medicinal, therapeutic <leczyć #|(adjective)
narzeczona 158 fiancée
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
z-|łoż|-e 579 deposit (of ore, gas) <złożyć #together|lay
Sudan 103 Sudan
przewodnictwo 14 chairmanship, leadership
symulacja 2 simulation
faszyzm 3 fascism
empatia 2 empathy
wąs 73 moustache (often plural: wąsy); whisker
wiel|-o-|ryb 71 whale <ryba ~CMP:compound #great||fish
system|-owy 0 systemic, system <system ~ADJ:owy
fikcja 2 fiction
majdan 3 belongings, stuff (informal); (Majdan) the central square of Kyiv
tłumić 169 to suppress, to stifle, to muffle =stłumić
nie-|odpowied|-ni 58 unsuitable, inappropriate <odpowiedni ~ADJ:neg
teologia 2 theology
Kosowo 412 Kosovo
o-|słab|-ienie 4 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
Cygan 494 Gypsy (the politer word is Rom)
krzak 542 bush
kapela 87 band (rock, folk)
fraza 5 phrase
koch|-an|-ka 1 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
jedn|-o-|czes|-ny 143 simultaneous <czas ~CMP:compound #one||time
ster 30 rudder, helm
gęst|-ość 7 density <gęsty ~SFX:osc
boj|-ownik 16 fighter (for a cause) <bój ~SFX:nik
humanitarny 0 humanitarian
fabul|-arny 0 with a plot; (film fabularny) feature film <fabuła ~INTL:alny
u-|chronić 269 to protect, to save from <chronić #away
za-|mieszać 38 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
panien|-ka 1 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 44 counsellor (radca prawny: legal adviser) <radzić ~SFX:agent #advise|one who
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
Libia 39 Libya
nie-|zadowol|-ony 19 dissatisfied, displeased <zadowolony ~ADJ:neg
mason 53 Freemason
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
now|-o-|jor|-ski 6 New York ~CMP:compound #New||York
pod-|po-|wiadać 25 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 4 notice, notification <zawiadomić ~NOM:vn
przystań 121 harbour, marina; haven
właśc|-iciel|-ka 1 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 1 player, competitor (a woman) <zawodnik ~SFX:fem
milion|-er 26 millionaire <milion #|one who
legalizacja 2 legalisation
burger 485 burger
syrena 5 mermaid; siren
o-|brzeż|-e 100 edge, outskirts <brzeg
prze-|kształc|-enie 4 transformation <przekształcić ~NOM:vn
mistrzowski 6 championship; masterly <mistrz
jezd|-nia 37 roadway, carriageway <jeździć ~SFX:place #drive
Kopenhaga 411 Copenhagen
iryt|-ujący 17 irritating <irytować ~PART:acy
szkielet 9 skeleton
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
skandynaw|-ski 6 Scandinavian <Skandynawia ~ADJ:ski
kolegium 65 college; panel, board
szczeciń|-ski 6 of Szczecin <Szczecin ~ADJ:ski #Szczecin
święt|-ość 7 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 18 student hall of residence <akademia #|(noun)
lew|-ac|-two 14 lefties (contemptuous) <lewak ~SFX:stwo #left|one who|-hood, -dom
tona 5 tonne, ton
pub 3 pub
faszyst|-owski 6 fascist <faszysta #fascist
żyw|-ot 155 life (literary) <żyć
malina 5 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
alergia 2 allergy
zadowolić 316 to satisfy, to please; (się) to make do, to content oneself (with: INS) =zadowalać
intymny 8 intimate
lakier 30 varnish, lacquer; (do włosów) hairspray
pięta 21 heel
idiot|-ka 1 idiot (a woman) <idiota ~SFX:fem
mazurek 407 mazurka (a dance); flat Easter cake with icing
lig|-owy 0 league <liga ~ADJ:owy
ws-|pomóc 1169 to support, to aid <pomóc =wspomagać #up
z-|mierzch 89 dusk, twilight <zmierzchać #done|dark
u-|walniać 11 to free, to release; (się) to free oneself, to get rid (of: od) <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 108 tower block, high-rise <wieża
harmonogram 3 timetable, schedule
ruch|-ać 76 to screw, to have sex with (vulgar) <ruch =wyruchać #|(verb)
u-|ruch|-am|-iać 11 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
kresk|-ówka 1 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 62 to work for a while; to work on <pracować #a while
myśliw|-iec 108 fighter plane <myśliwy #hunter|the … one
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 4 revelation <objawić ~NOM:vn
dynastia 2 dynasty
Ekwador 251 Ecuador
kibic|-ować 45 to support, to root for <kibic ~VRB:ować
mięs|-ny 143 meat, made of meat <mięso ~ADJ:ny
wy-|przeda|-ż 93 sale, clearance <wyprzedać #to the end|sell|(noun)
wtórny 0 secondary; unoriginal
Frankfurt 210 Frankfurt
wy-|jś|-ci|-owy 0 starting, initial; output <wyjście ~ADJ:owy
chromy 0 lame (old-fashioned)
sakrament 9 sacrament
dziekan 53 dean
po-|wita|-nie 4 welcome, greeting <powitać ~NOM:vn
bomb|-owy 0 bomb; (informal) terrific <bomba ~ADJ:owy
trofeum 65 trophy
czad 35 carbon monoxide; (informal) something great: ale czad!, how cool!
chwyt 9 grip, hold; trick <chwytać
po-|chwał|-a 125 praise <pochwalić ~NOM:zero #done|praise
filar 755 pillar
przyjaźn|-ić 453 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
u-|tożsam|-iać 11 to identify, to equate (with: z); (się) to identify (with: z) <utożsamić =utożsamić ~ASP:ipf #make|identical|keep …ing
siat|-k|-arz 31 volleyball player <siatka ~SFX:arz #net
rolka 1 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
ob-|ję|-t|-ość 7 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 3 bracket
kulisa 5 (mostly plural, kulisy) the wings of a stage; (za kulisami) behind the scenes
karate 54 karate
wójt 250 head of a rural commune
dwu|tlen|-ek 29 dioxide <tlenek ~CMP:number #two|oxygen|(noun)
po-|dziel|-ać 11 to share (a view) <dzielić ~ASP:ipf #(faded)||keep …ing
wędrować 45 to wander, to hike =powędrować
misjon|-arz 31 missionary <misja ~SFX:arz
kosmita 96 alien, extraterrestrial <kosmos
handl|-ować 160 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 2 surgery (the field) <chirurg #|(noun)
Jamajka 178 Jamaica
dubbing 13 dubbing
dyżur 30 duty (one’s turn on duty)
wiatr|-ak 18 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 7 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 3 hurricane
rejestrac|-yjny 0 registration <rejestracja ~INTL:yjny
manager 134 manager (also spelt menedżer)
paranoja 204 paranoia
wy-|prób|-ować 10 to try out, test <próbować #out
musical 69 musical (a show)
Malezja 39 Malaysia
Słowianin 146 a Slav
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
urna 5 urn; ballot box
Etiopia 39 Ethiopia
masaż 85 massage
u-|rządzać 11 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 16 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 7 impatience <niecierpliwy ~SFX:osc
klapa 5 flap, hatch; flop, failure
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 7 viewing figures <oglądać ~SFX:osc #all over|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
belgij|-ski 6 Belgian <Belgia ~ADJ:ski
z-|wrot|-ny 8 return; returnable (butelka zwrotna); turning (punkt zwrotny: turning point); reflexive <zwrot ~ADJ:ny
sierżant 34 sergeant
traf|-ny 8 apt, accurate <trafić ~ADJ:ny
jagoda 114 bilberry, blueberry; berry
grawitacja 2 gravity
wyłonić 122 to select; (się) to emerge =wyłaniać
u-|honor|-ować 10 to honour, to give an award to <honorować #done
szpital|-ny 0 hospital <szpital ~ADJ:ny
pad 35 gamepad, controller (informal)
Koran 103 the Koran
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 4 referral <skierować ~NOM:vn
po-|mieścić 106 to hold, to accommodate, to fit <mieścić =mieścić #done
przy-|mierz|-e 100 alliance, covenant #to|peace
widel|-ec 268 fork <widły #|little
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
od-|najd|-ywać 110 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć ~ASP:ipf #back
kwalifikac|-yjny 0 qualifying; (rozmowa kwalifikacyjna) job interview <kwalifikacja ~INTL:yjny
dziesięcio|leci|-e 79 decade; tenth anniversary <lato ~CMP:number #ten|years|(noun)
homofobia 2 homophobia
drastyczny 8 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 3 lens (of a camera)
manifest 86 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 5 range; scale (in music)
od-|dech|-owy 0 respiratory, breathing <oddech ~ADJ:owy
paka 24 crate; (slang) gang, jail
skazić 165 to contaminate =skażać
Napoleon 215 Napoleon
po-|witać 38 to welcome, to greet <witać =witać ~ASP:pf
korespondent 34 correspondent
z-|wiast|-un 73 trailer (of a film); herald <zwiastować #(faded)|news|one who
po-|psuć 101 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 3 paradox
raca 27 flare, rocket (a signal, a firework)
stok 13 slope
prze-|strasz|-yć 15 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 23 to knock (at a door) =zapukać
flora 28 flora
pary|-ski 6 Paris, Parisian <Paryż ~ADJ:ski
arogancja 2 arrogance
nora 28 burrow; dump, hovel
za-|rząd|-ca 44 administrator, manager (of a building) <zarządzać ~SFX:agent #(faded)|rule|one who
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
stopni|-owy 0 gradual <stopień ~ADJ:owy
monarchia 2 monarchy
Syberia 39 Siberia
róż|-aniec 190 rosary <róża #rose|thing
patelnia 37 frying pan
za-|kład|-nik 16 hostage <zakład ~SFX:nik #as a pledge|lay
wy-|do-|sta|-ć 630 to get out; (się) to get out <dostać =wydostawać #out
przy-|zwol|-enie 4 consent, permission (bookish; often silent) ~NOM:vn #to|allow|…-ing
o-|la|-ć 173 to ignore, to not bother with (slang) <lać =olewać #all over
farmer 26 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 16 singer <śpiewać ~SFX:agent
kwaś|-ny 8 sour <kwas ~ADJ:ny
skór|-ka 1 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 289 birch
prze-|pełn|-ić 41 to overfill <pełny =przepełniać ~VRB:ić #too much
za-|pał 48 enthusiasm, zeal <zapalić ~NOM:zero
ład 35 order, harmony
star|-os|-two 14 district council offices (of a powiat) <starosta ~SFX:stwo
hol 69 hall, lobby; tow
kupon 3 coupon
nie-|śmiały 50 shy <śmiały ~ADJ:neg
Emilia 2 a woman’s name
skandal|-iczny 0 scandalous <skandal ~INTL:yczny
knajpa 5 pub, bar (informal)
za-|chwyt 9 delight, admiration <zachwycić #|grasp
hrab|-stwo 14 county <hrabia ~SFX:stwo
obrzęd 35 rite, ceremony
za-|tru|-cie 43 poisoning <zatruć ~NOM:vn
bat 155 whip
apokalipsa 5 apocalypse
zwierz|-ęcy 17 animal <zwierzę #beast|of …
wid|-owisko 67 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 4 breathing <oddychać ~NOM:vn
demograf|-iczny 0 demographic <demografia ~INTL:yczny
o-|słab|-ić 40 to weaken <słaby =osłabiać ~VRB:ić #make
alkohol|-ik 16 alcoholic <alkohol #|one who
wy-|szkol|-ić 316 to train, to instruct <szkolić =szkolić ~ASP:pf
amator|-ski 6 amateur <amator ~ADJ:ski
islam|-ista 36 Islamist <islam ~INTL:ista
mundial 69 World Cup (in football)
whisky 328 whisky
prze-|do-|stać 450 (się) to get through <dostać =przedostawać #through
torturować 12 to torture
wywrzeć 275 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
Cezar 387 Caesar
aktu|-aln|-ość 7 being up to date; (aktualności) the news <aktualny ~SFX:osc
Bieszczady 84 the Bieszczady Mountains (far south-east)
pokryw|-a 5 lid, cover <pokrywać
po-|bud|-ka 1 wake-up call; motive <pobudzić ~NOM:ek #(faded)|wake|thing
u-|jś|-cie 43 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 128 drake <kaczka #duck|male
kawaler 134 bachelor
minerał 48 mineral
u-|ży|-tk|-owy 0 functional, utility <użytek ~ADJ:owy
aktor|-ski 6 acting, actor’s <aktor ~ADJ:ski
łap|-ka 1 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 1 granddaughter <wnuk ~SFX:fem
harcerz 31 scout
pis|-ownia 37 spelling <pisać #|(noun)
za-|kłócać 11 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 7 kindness, goodness <dobry #|-ness
okradać 11 to rob =okraść
przy-|chod|-nia 37 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
wykwalifikowany 0 qualified, skilled
popcorn 3 popcorn
u-|ży|-tecz|-ny 8 useful <użytek ~ADJ:ny #(faded)|use
likwidować 12 to close down, to abolish, to get rid of =zlikwidować
Białorusin 53 a Belarusian <Białoruś
za-|pomn|-ienie 4 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 40 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 11 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
Tajwan 103 Taiwan
Kenia 39 Kenya
spójny 8 coherent, consistent
lizać 854 to lick =polizać
o-|żen|-ić 122 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
trząść 1109 to shake; (się) to shiver, to tremble =zatrząść
znicz 56 candle for a grave
aranż|-acja 2 arrangement <aranżować ~INTL:cja
ochot|-nicz|-y 17 volunteer <ochotnik
lojalny 8 loyal
kac 208 hangover
prezydent|-ura 28 presidency <prezydent #|-ure
zaległ|-ość 7 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 30 stroke (medical) <uderzyć #(faded)|strike
spekulacja 2 speculation
bog|-ini 255 goddess <bóg ~SFX:fem #god|female
stołecz|-ny 0 of the capital <stolica ~ADJ:ny
garst|-ka 1 a handful <garść ~DIM:fn
precyz|-yjny 8 precise <precyzja ~INTL:yjny
wata 21 cotton wool; (wata cukrowa) candyfloss
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 11 to grab; (się) to clutch, to grab hold (of: GEN, za) <chwycić =chwycić
kolon|-ialny 0 colonial <kolonia ~INTL:alny
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
odwet 9 retaliation
zabór 81 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 1 candle (small) <świeca ~DIM:fn #candle
stacjonarny 0 stationary; full-time (of studies); landline (of a phone)
seans 186 showing (at a cinema); séance
hektar 42 hectare
pereł|-ka 1 little pearl, gem <perła ~DIM:fn
samica 27 female (of an animal) <samiec
stres|-ować 45 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 1 pin; stiletto heel
episkopat 9 the bishops of a country (as a body)
grob|-owiec 108 tomb <grób
pień 356 trunk (of a tree)
koncept 9 concept, idea
orientować 63 to orientate; (się) to know about, to find one’s way around =zorientować
z-|u-|ży|-ć 101 to use up, to consume; to wear out; (się) to wear out, to get used up <użyć =zużywać #done|(faded)|use
Iwona 5 a woman’s name
pochodna 230 derivative <pochodny
wy-|sta|-wać 368 to stick out, to protrude; to stand about <stać #out|stand|keep …ing
u-|piec 449 to bake, to roast <piec =piec ~ASP:pf
Bartłomiej 104 a man’s name
lew|-ak 16 leftie (disparaging) <lewy #|the … one
most|-ek 294 small bridge; breastbone <most ~DIM:m
kandyd|-ować 45 to stand, run (for office) <kandydat ~VRB:ować #candidate
pielgrzym 53 pilgrim
za-|pierdalać 32 to work like mad (vulgar); to tear along (vulgar) <pierdolić #(faded)
Trój|miast|-o 1105 the Tricity (Gdańsk, Gdynia and Sopot) <miasto ~CMP:number #three|town|(noun)
cham|-ski 6 boorish, rude <cham ~ADJ:ski
lobby 54 lobby
w-|rodz|-ony 19 inborn, innate <rodzić ~PART:ny #in
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
Irena 5 a woman’s name
słynąć 1053 to be famous (for: z) =zasłynąć
za-|stanow|-ienie 4 reflection, thought <zastanowić ~NOM:vn
kaszel 805 cough
snajper 26 sniper
blog|-er 26 blogger <blog #|one who
Wenecja 39 Venice
loteria 2 lottery
z-|garnąć 72 to rake together, to gather up; to bag, to grab (informal) <garnąć =zgarniać #together|gather
Genewa 105 Geneva
ferie 184 winter holidays (from school)
z-|mieszać 38 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 779 to heat, to warm; (się) to warm up, to get warm =ogrzać
fortepian 3 grand piano
u-|łatw|-ienie 4 convenience, help <ułatwić ~NOM:vn
tusz 74 ink; mascara (tusz do rzęs)
Malta 533 Malta
przyrząd 35 instrument, device
pieczęć 313 seal, stamp
o-|bud|-owa 117 casing, housing (of a device) <obudować #||(noun)
ogrom 3 enormity, vastness
wyć 317 to howl =zawyć
bór 81 forest (large, mostly pine)
blues 195 blues (the music)
godło 115 emblem, coat of arms
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
nie-|pełn|-o-|sprawn|-ość 7 disability <niepełnosprawny ~SFX:osc
przeciek 13 leak <przeciekać
druk|-arnia 398 printing house <drukować ~SFX:place
trądzik 13 acne
są-|siad|-ować 126 to be next (to), to border (on: z) <sąsiad ~VRB:ować
łacina 5 Latin
potrącić 75 to knock down (with a car); to deduct =potrącać
spadk|-o-|bier|-ca 44 heir <spadek ~CMP:compound #inheritance||take
ciepl|-ny 0 thermal, heat <ciepło ~ADJ:ny
prze-|jawiać 11 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 90 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
u-|chwycić 75 to grasp, to capture <chwycić #managing it
klocek 20 block; (klocki) building bricks (a toy)
dziedziczyć 98 to inherit =odziedziczyć
rap|-er 26 rapper <rap #|one who
plaga 61 plague
gum|-ka 1 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 21 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 1 (little) family <rodzina ~DIM:fn
szesnaście 218 sixteen
kandydat|-ka 1 candidate (a woman) <kandydat ~SFX:fem
jastrząb 528 hawk
o-|rzec 578 to rule, to pronounce (in court) <rzec =orzekać #done
kakao 54 cocoa
nie-|spotyk|-any 0 unheard-of, uncommon <spotykać ~ADJ:neg #not|meet|…-ed
o-|strzał 48 shelling, fire <ostrzelać ~NOM:zero #all over|shot
do-|żywoci|-e 79 life sentence <żywot #to the end of|life
roz-|po-|wszech|-ni|-ony 19 widespread, common <rozpowszechnić ~PART:ny
protestant 34 Protestant (a man)
jelen|-i 58 deer’s <jeleń ~ADJ:animal #stag|of …
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
austri|-acki 6 Austrian <Austria #Austria|of …
ob-|wod|-nica 27 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 37 stable (for horses) <stać ~SFX:place #stand
fontanna 5 fountain
głup|-ek 148 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 1 ham
anioł|-ek 468 little angel <anioł ~DIM:m
trauma 5 trauma
tabu 54 taboo
pizda 967 cunt; wimp (vulgar)
azot 9 nitrogen
na-|cisnąć 188 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 2 collision, clash
stodoła 362 barn
gospod|-yni 255 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 4 difficulty, obstruction <utrudnić ~NOM:vn
podważać 11 to call into question, undermine; to prise up =podważyć
kampus 3 campus
now|-o-|rod|-ek 112 newborn baby <nowy ~CMP:compound #new||be born|one who
diesel 725 diesel (car, engine)
kanon 3 canon
s-|prost|-ać 123 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 1 little pig; mumps (the illness) <świnia ~DIM:fn
ofiar|-ować 12 to give (as a gift); to offer (formal) <ofiara #offering|(verb)
łono 14 womb, lap (literary)
ustaw|-o-|daw|-czy 17 legislative <ustawodawca #|||(adjective)
bierny 8 passive
lama 5 llama
za-|debiut|-ować 62 to make one’s debut <debiutować =debiutować #done
wy-|naleźć 430 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
argument|-ować 63 to argue, to give as a reason <argument ~VRB:ować
z-|bliż|-enie 4 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 207 tight, cramped
płytki 197 shallow
od-|cisk 13 print, imprint; corn (on a foot) <odcisnąć ~NOM:zero #off|press
kult|-owy 0 cult, iconic <kult ~ADJ:owy
opiek|-un|-ka 1 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 206 fur, fur coat
odzwierciedlić 229 to reflect, to mirror =odzwierciedlać
metropolia 2 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
filia 2 branch (of a library, a firm)
przy-|bliż|-yć 15 to bring closer; to explain, to outline; (się) to come closer <bliski =przybliżać ~VRB:ić #close
statuet|-ka 1 statuette <statua ~DIM:fn
z-|rodz|-ić 246 to give rise to; to give birth to (literary); (się) to arise, to be born (of an idea) <rodzić #done
interweniować 45 to intervene
sejm|-ik 13 regional assembly <sejm ~DIM:m
klawisz 56 key (of a keyboard or piano)
lamp|-ka 1 (small) lamp; glass (of wine) <lampa ~DIM:fn
równoległy 50 parallel
krążek 20 disc; puck; record
szampon 3 shampoo
przy-|by|-sz 421 newcomer, stranger <przybyć #arriving|be|one who
tytuł|-owy 0 title (as in title role) <tytuł ~ADJ:owy
wy-|muszać 11 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burz|-ać 66 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf #||keep …ing
maszt 9 mast
gnój 120 dung, manure; (rude, of a man) bastard <gnić
plantacja 2 plantation
smycz 93 lead, leash
prze-|kąs|-ka 1 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 1 purge <czysty #|thing
Kacper 320 a man’s name
atut 9 asset, strong point; trump (in cards)
intelekt 9 intellect
cór|-eczka 1 little daughter, dear daughter <córka ~DIM:fn
dżem 3 jam
kowal 82 blacksmith
bikini 54 bikini
now|-ina 5 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 4 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
pasterz 31 shepherd
matur|-alny 0 of the final school exams <matura ~INTL:alny
moc|-ar|-stwo 14 superpower, great power <mocarz ~SFX:stwo
puls 3 pulse
znęcać 118 (się) to bully, to torment (somebody: nad)
j|-eniec 161 prisoner of war <jąć #take|the … one
kier|-ownicz|-y 17 managerial; steering (as in steering system) <kierownik
za-|jebać 131 to nick, to steal (vulgar); to beat up, to kill (vulgar) <jebać #(faded)
wy-|prac|-owa|-nie 4 essay, composition (school) <wypracować ~NOM:vn
sto|-isko 67 stall, stand; counter (in a shop) <stać ~SFX:isko
przestarzały 50 outdated, obsolete <stary
optycz|-ny 0 optical <optyka ~ADJ:ny
Łotwa 105 Latvia
kumać 76 (slang) to get it, to understand
kamizelka 1 waistcoat, vest
po-|bawić 150 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
Hawaje 263 Hawaii
uczta 21 feast
alimenty 84 child support, alimony
przy-|puszcz|-enie 4 supposition, guess <przypuścić ~NOM:vn
chłodz|-ić 332 to cool, to chill <chłodny ~VRB:ić
sentyment 9 fondness, sentiment
za-|mach|-owiec 107 bomber, assassin <zamach ~SFX:agent
życi|-o-|rys 3 CV; life story <życie ~CMP:compound #life||outline
poet|-ycki 6 poetic <poeta #poet|of …
slogan 3 slogan
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
palestyń|-ski 6 Palestinian <Palestyna ~ADJ:ski
doskonal|-ić 259 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
zalogować 10 (się) to log in =logować
u-|bez-|piecz|-eni|-owy 0 insurance <ubezpieczenie ~ADJ:owy
w-|pierdol 69 a beating (vulgar) <wpierdolić ~NOM:zero
okruc|-ieństwo 14 cruelty <okrutny ~SFX:stwo
s-|pal|-iny 95 exhaust fumes <spalić #up|burn|(noun)
fantastyka 24 fantasy, science fiction
u-|gryźć 581 to bite (once) <gryźć =gryźć #off
u-|szkodz|-ić 60 to damage, to injure <szkodzić =uszkadzać #done
sympat|-yk 16 sympathiser, supporter <sympatia #|one who
z-|grup|-owa|-nie 4 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 2 air conditioning <klimat
stoł|-ek 20 stool <stół ~DIM:m
etykieta 21 label; etiquette
nie-|zadowol|-enie 4 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
Podlasie 351 Podlasie (a region in the east)
tropikalny 0 tropical
konwersacja 2 conversation
u-|trudn|-ić 41 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
stron|-ka 1 (little) page, website (informal) <strona ~DIM:fn
łód|-ka 1 (small) boat <łódź ~DIM:fn
roz-|strzelać 38 to execute by firing squad <strzelać #apart
ewakuować 63 to evacuate; (się) to get out, to be evacuated
skórz|-any 0 leather <skóra #|(adjective)
fasola 2 beans
jeźdz|-iec 796 rider <jeździć ~SFX:agent
lok 18 curl, lock of hair
egzystencja 2 existence
spoden|-ki 137 shorts <spodnie ~DIM:fn
bez-|bron|-ny 0 defenceless <broń ~ADJ:ny #without|weapon
u-|top|-ić 40 to drown, to sink; (się) to drown <topić =topić ~ASP:pf
władać 23 to rule; to have command of (a language)
zd-|ję|-ci|-owy 0 photo; (ekipa zdjęciowa) camera crew <zdjęcie ~ADJ:owy
specyfika 24 specific character
dyskurs 3 discourse
śruba 5 screw, bolt
ciota 21 queer, sissy (very offensive)
wy-|trzyma|-ł|-ość 7 endurance, strength <wytrzymały ~SFX:osc
kruk 55 raven
apelacja 2 appeal (in court)
na-|pływ 3 inflow, influx <napłynąć ~NOM:zero
gangster 26 gangster <gang
konsulat 9 consulate <konsul
komornik 16 bailiff
przy-|trafić 150 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 2 illusion
wy-|buchać 23 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
tama 5 dam
o-|późn|-ić 41 to delay, to hold up; (się) to be delayed, to be running late <późny =opóźniać ~VRB:ić #make
roz-|różn|-iać 11 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf #||keep …ing
o-|rzekać 11 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 158 mother-in-law <teść #father-in-law|female
od-|dal|-ać 23 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf #||keep …ing
feminizm 3 feminism
nie-|prawidłow|-ość 7 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 23 to bet on; to surround, line <stawiać #around
Cypr 251 Cyprus
Eurowizja 39 Eurovision (the song contest)
roz-|mnażać 11 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
wróbel 416 sparrow
passa 5 run (of luck)
histeria 2 hysteria, hysterics
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
narkotyk|-owy 0 drug, drugs <narkotyk ~ADJ:owy
krucjata 21 crusade
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 7 infinity <nieskończony ~SFX:osc
s-|płonąć 185 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 47 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 60 to do, cause (harm, damage) =wyrządzać
autograf 3 autograph
teraź|-n|-iejsz|-ość 7 the present <teraźniejszy ~SFX:osc #||of …
szew 1083 seam; stitch <szyć
konkurent 34 competitor, rival
u-|zgodn|-ić 41 to agree on, settle <zgodny =uzgadniać ~VRB:ić #make|in agreement
zespoł|-owy 0 team, collective <zespół ~ADJ:owy
gmach 89 large building, edifice
delfin 71 dolphin
pajac 104 clown, buffoon
derby 84 derby (a match between local rivals)
do-|wieść 336 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
za-|rys 3 outline <zarysować #starting|draw
Radosław 68 a man’s name
koordyn|-acja 2 coordination <koordynować ~INTL:cja
traf|-ienie 4 hit <trafić ~NOM:vn
determinacja 2 determination
łokieć 545 elbow
kasza 27 groats, buckwheat, barley (cooked grain)
multimed|-ialny 0 multimedia <multimedia ~INTL:alny
rys|-ownik 16 illustrator, cartoonist <rysować ~SFX:nik
czat 253 chat (online)
bęben 656 drum
rzygać 32 to puke (crude)
susz|-a 189 drought <suchy
źródł|-owy 0 source <źródło ~ADJ:owy
dziób 748 beak; (of a ship) bow
kiosk 13 kiosk, newsstand
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
zwarty 46 compact, dense, close-knit
wyż|-sz|-ość 7 superiority <wyższy ~SFX:osc #high|-er
firm|-owy 0 company (as in company car) <firma ~ADJ:owy
bezczelny 8 cheeky, insolent
o-|świec|-enie 4 enlightenment; the Enlightenment <oświecić ~NOM:vn
wietnam|-ski 6 Vietnamese <Wietnam ~ADJ:ski
Szekspir 387 Shakespeare
brunatny 0 dark brown
referat 9 paper, presentation
pol|-ny 0 field; wild (of flowers) <pole ~ADJ:ny
licytacja 2 auction, bidding
wstążka 1 ribbon
beneficjent 34 beneficiary
łódź 549 boat
satyra 28 satire
zawór 81 valve
sędz|-iow|-ski 6 judge’s, referee’s <sędzia ~ADJ:ski
metodo|-logia 2 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 4 worsening <pogorszyć ~NOM:vn
czarodziej 390 wizard <czar
autokar 30 coach (bus)
po-|czę|-cie 43 conception <począć ~NOM:vn
o-|żyw|-ić 40 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
noc|leg 13 a night’s lodging <noc ~CMP:compound #night|lie
mrok 13 darkness, dusk
bawełna 5 cotton
o-|zdob|-a 237 decoration <ozdobić ~NOM:zero
bolszewik 16 Bolshevik
skarpeta 21 sock
esej 74 essay
autorytarny 0 authoritarian
stanik 18 bra
taksówk|-arz 31 taxi driver <taksówka ~SFX:arz
muza 5 muse; music (slang)
rat|-ownicz|-y 17 rescue <ratownik
tele-|komunik|-acja 2 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 3 notebook
repertuar 30 repertoire; what is on (at a cinema, a theatre)
kozioł 827 billy goat <koza
popiół 989 ash
obelga 61 insult
Szanghaj 168 Shanghai
od-|żyw|-ia|-nie 4 nutrition, diet <odżywiać ~NOM:vn
stoł|-owy 0 table <stół ~ADJ:owy
kret 181 mole (the animal)
przy-|toczyć 15 to quote, to cite <toczyć =przytaczać #to
po-|głos|-ka 1 rumour <głosić #here and there|voice|thing
otył|-ość 7 obesity <otyły ~SFX:osc
od-|palać 11 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 7 humidity <wilgotny ~SFX:osc
test|-owy 0 test, trial <test ~ADJ:owy
perkusja 2 drums, drum kit
abstrakcyjny 0 abstract
zdobyw|-ca 44 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 8 elastic, flexible
przy-|tulać 11 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
metr|-owy 0 one-metre, metre-long <metr ~ADJ:owy
przeczyć 147 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 43 disappearance <zaginąć ~NOM:vn
po-|głęb|-iać 11 to deepen; (się) to deepen, to get worse <pogłębić =pogłębić ~ASP:ipf #||keep …ing
pacjent|-ka 1 patient (a woman) <pacjent ~SFX:fem
relikwia 2 relic
szeryf 68 sheriff
młot|-ek 20 hammer <młot ~DIM:m
kasta 179 caste
szwagier 1086 brother-in-law
renta 21 pension (for people who cannot work: disability pension)
spaghetti 54 spaghetti
anty-|koncep|-cja 2 contraception <koncepcja ~INTL:cja #against|conceive
plon 3 crop, yield
Stambuł 1061 Istanbul
uprzejm|-ość 7 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
kameralny 0 intimate, small-scale; chamber (of music)
chwycić 389 to grab; (się) to clutch, to grab hold (of: GEN, za) =chwytać
prze-|kl|-ęty 46 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 202 to get in the way, to prevent <szkodzić =przeszkadzać #across
na-|jem|-nik 16 mercenary <nająć ~SFX:nik #(faded)|take
hełm 3 helmet (a soldier’s)
po-|jebać 131 to mix up, to mess up (vulgar); (pojebało cię?) are you out of your mind? (vulgar) <jebać #(faded)
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
za-|uf|-any 1207 trusted <zaufać ~PART:ny
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 425 sociologist
kod|-ować 172 to code, to encode; to take in, to remember (informal) <kod =zakodować ~VRB:ować
słoni|-owy 0 elephant’s; (kość słoniowa) ivory <słoń ~ADJ:owy
preparat 9 preparation (a medicine, a chemical)
o-|panow|-any 0 composed, calm <opanować ~PART:ny
montować 12 to install, to fit, to mount =zamontować
fajerwerk 13 firework
pogrążyć 15 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążać
Małopolska 178 Lesser Poland (the region around Kraków)
posąg 13 statue
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
abonament 9 subscription; season ticket
procesja 2 procession
wy-|dal|-ić 52 to expel; to excrete =wydalać #out|far|(verb)
błogosławić 169 to bless =pobłogosławić
Jolanta 21 a woman’s name
rzęsa 5 eyelash
na-|daj|-nik 18 transmitter <nadać ~SFX:nik #onto|give
poczet 571 (na poczet) towards (a payment); (poczet sztandarowy) colour party
pakt 9 pact
z-|rzesz|-ać 23 to unite, to bring together (in an association) <zrzeszyć =zrzeszyć ~ASP:ipf #together|crowd|(verb)
natężenie 4 intensity
wy-|płacić 75 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
z-|rzut 9 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
wy-|po-|czyn|-ek 29 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 29 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
cisnąć 703 to press, to pinch
upoważnić 41 to authorise =upoważniać
siano 14 hay; (informal) money
podkład 35 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 4 awakening <przebudzić ~NOM:vn
ciecz 93 liquid
z-|różn|-ic|-owa|-nie 4 diversity <zróżnicować ~NOM:vn
ślimak 55 snail
szampan 187 champagne
grzebać 238 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 100 borderland <granica ~NPFX:place #along|border|(noun)
Atlantyk 234 the Atlantic
szat|-nia 37 cloakroom; changing room <szata ~SFX:place
konfiguracja 2 configuration
s-|korumpować 10 to corrupt <korumpować =korumpować #done
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 84 trouble, a tight spot
koka 24 coca; coke, cocaine (informal)
po-|grzebać 131 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
maszyn|-ka 1 (maszynka do golenia) razor; small machine <maszyna ~DIM:fn
kontener 42 container; skip (for rubbish)
próżnia 37 vacuum
na-|rast|-ać 66 to grow, to build up <rosnąć #onto|grow|(verb)
doł|-ek 20 small hole; dimple <dół ~DIM:m #hole|little
kotlet 155 cutlet, chop
linij|-ka 1 ruler; line (of text) <linia ~DIM:fn
mutacja 2 mutation; breaking of the voice
not|-ka 1 short note; (notka prasowa) press release <nota ~DIM:fn
pacha 129 armpit
pochwa 290 vagina; sheath, scabbard
Serb 68 Serb <Serbia
żebro 206 rib
mit|-o-|logia 2 mythology <mit ~CMP:compound #||study
kontrol|-er 26 inspector, controller <kontrola #|one who
cukrz|-yca 27 diabetes <cukier #sugar|(an illness)
parkiet 9 parquet; dance floor
gimnazj|-alny 0 lower-secondary-school <gimnazjum ~INTL:alny
kon|-ina 5 horse meat <koń ~SFX:ina #horse|meat
joga 61 yoga
od-|now|-a 929 renewal, restoration <odnowić
czerwień 121 red, redness <czerwony
akumulator 42 car battery, rechargeable battery
renowacja 2 renovation
imien|-iny 95 name day <imię #|(noun)
widocz|-n|-ość 7 visibility <widoczny ~SFX:osc
o-|cal|-enie 4 rescue, survival <ocalić ~NOM:vn
barykada 33 barricade
adekwatny 8 appropriate, matching
Jugosławia 39 Yugoslavia
szuflada 33 drawer
bułgar|-ski 6 Bulgarian <Bułgaria ~ADJ:ski
za-|owoc|-ować 62 to bear fruit, result (in: INS) <owocować =owocować ~VRB:ować #starting|fruit
kurek 20 tap; cock (of a gun)
na-|potk|-ać 38 to come across, encounter =napotykać #onto|bump into (old)|(verb)
narzeczony 19 fiancé; (narzeczona) fiancée
śmietana 5 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 33 (informal) embarrassment, cringe
krewetka 1 prawn, shrimp
talia 2 waist; pack (of cards)
partyzant 34 partisan, guerrilla
asysta 179 escort (w asyście: accompanied by); assist (in sport); assistance
w-|ciel|-enie 4 incarnation <wcielić ~NOM:vn
przy-|sług|-a 61 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 4 summary <streścić ~NOM:vn
cynk 13 zinc; (informal) a tip-off
włos|-ek 20 little hair <włos ~DIM:m
kalkulator 42 calculator
noś|-nik 18 medium, carrier (of data, of energy) <nosić ~SFX:nik
balet 9 ballet
borykać 23 (się) to struggle, to contend (with: z)
maleńki 6 tiny <mały
roztwór 81 solution (in chemistry)
Prusy 95 Prussia
pierdel 162 clink, prison (crude)
cham|-stwo 14 boorishness <cham ~SFX:stwo
moderator 26 moderator
zdesperowany 0 desperate
ospa 5 chickenpox (in full: ospa wietrzna); smallpox (ospa prawdziwa)
weterynarz 31 vet
barw|-ny 8 colourful <barwa ~ADJ:ny
terapeuta 96 therapist <terapia
wokal 69 vocals
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
s-|pód|-nica 27 skirt <spód #||thing
męka 880 torment
nawa 5 nave, aisle (of a church)
maskotka 1 mascot; soft toy
kompleks|-owy 0 comprehensive, all-in <kompleks ~ADJ:owy
iron|-iczny 0 ironic <ironia ~INTL:yczny
problematyka 24 issues, set of problems <problem
Gniezno 771 Gniezno (the first capital of Poland)
orgazm 3 orgasm
sznur 42 rope, string
za-|nie-|dba|-nie 4 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 4 approximation <przybliżyć ~NOM:vn
aktor|-stwo 14 acting <aktor ~SFX:stwo
przy-|spieszać 11 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 63 to edit
zbroj|-a 204 armour (a suit of) #gear, armour
po-|chłonąć 163 to absorb, engross; to swallow up <chłonąć =pochłaniać #done|absorb
po-|żąda|-nie 4 desire, lust <pożądać ~NOM:vn
drużyn|-owy 0 team <drużyna ~ADJ:owy
hodować 12 to breed, to grow =wyhodować
prac|-ownic|-a 27 employee (a woman) <pracownik
sekwencja 2 sequence
sushi 54 sushi
praw|-o-|rząd|-n|-ość 7 the rule of law <praworządny ~SFX:osc
ćwierć 7 quarter, one fourth
mrówka 1 ant
z-|mrok 13 nightfall <mrok #done
prze-|bacz|-enie 4 forgiveness <przebaczyć ~NOM:vn
ewidencja 2 register, records
po-|kus|-a 5 temptation <pokusić ~NOM:zero #(faded)|tempt
kurczyć 147 to shrink something; (się) to shrink =skurczyć
subiektywny 0 subjective
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
na-|pierdalać 32 to beat, to bash (vulgar); to hurt like hell (vulgar); (się) to fight (vulgar) <pierdolić #(faded)
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
przeciw-|stawić 40 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 246 to soothe, ease <łagodzić =łagodzić #done
Edyta 21 a woman’s name
po-|krew|-ny 0 related, akin <krewny #along|blood|of …
szczupły 167 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
ze-|strzelić 52 to shoot down <strzelić #down|shoot
jagielloński 6 Jagiellonian (a royal family; the university in Kraków)
osioł 943 donkey; ass, idiot
szal|-eniec 618 madman <szalony #mad|one who
konkret 9 hard fact, specific detail
bó|-stwo 14 deity <bóg ~SFX:stwo
profil|-owy 0 profile (zdjęcie profilowe: profile picture) <profil ~ADJ:owy
dok 13 dock
Sztokholm 103 Stockholm
Tatar 26 Tatar
hamburger 485 hamburger
diagnostyka 24 diagnostics <diagnoza
herba|t|-ka 1 (cup of) tea <herbata ~DIM:fn
bank|-ier 26 banker <bank #bank|one who
dojrzewa|-nie 4 puberty; ripening <dojrzewać ~NOM:vn
prus|-ki 6 Prussian <Prusy ~ADJ:ski
śnież|-ka 1 snowball <śnieg ~SFX:owka #snow|thing
prze-|kształc|-ać 11 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <przekształcić =przekształcić ~ASP:ipf #||keep …ing
komplikacja 2 complication
profilaktyka 24 prevention (of disease)
szkoc|-ki 6 Scottish <Szkocja ~ADJ:ski
ob-|raz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 1 skirmish
ob-|ycz|-aj|-owy 0 of manners, moral; (film obyczajowy) drama of everyday life <obyczaj ~ADJ:owy #all around|used to|(noun)
po-|da|-ż 93 supply (in economics) <podać #to||(noun)
po-|krzywdz|-ony 19 wronged; (the) injured party <pokrzywdzić ~PART:ny #done|harm
cerkiew 386 Orthodox church
arkusz 56 sheet (of paper)
rabin 53 rabbi
wiewiórka 1 squirrel
serdecz|-ny 8 warm, hearty <serce ~ADJ:ny
fabr|-ycz|-ny 0 factory <fabryka ~ADJ:ny
kryminal|-ista 36 criminal <kryminał ~INTL:ista #criminal|-ist
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy #after
zezwalać 118 to permit, to allow <zezwolić =zezwolić
drażnić 337 to irritate; to tease
atmosfer|-yczny 0 atmospheric, weather (as in weather conditions) <atmosfera ~INTL:yczny
wy-|płacać 11 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 36 racist <rasa ~INTL:ista
po-|stęp|-owy 0 progressive <postęp ~ADJ:owy
argument|-acja 2 reasoning, arguments <argument ~INTL:cja
wokalistka 1 singer, vocalist (a woman)
rewanż 74 return match; return favour
Einstein 215 Einstein
rezydent 34 junior doctor (in specialist training); holiday rep
za-|łapać 192 to catch on (informal) <łapać #(faded)
walut|-owy 0 currency <waluta ~ADJ:owy
kogut 537 cockerel, rooster
rekompensata 21 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ić #active|make
maszerować 45 to march <marsz
poł|-ów|-ka 1 half; half a litre of vodka (informal) <połowa ~DIM:fn
nie-|wydol|-ność 7 failure (of an organ) #not|cope
nałóg 242 addiction, bad habit
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
pingwin 71 penguin
wściek|-ł|-ość 7 fury <wściekły ~SFX:osc
przewyższać 142 to exceed, surpass =przewyższyć
kwarantanna 5 quarantine
nieustanny 0 incessant
pod-|niec|-ać 23 to excite, to arouse; (się) to get excited <podniecić =podniecić ~ASP:ipf #up|kindle|(verb)
u-|ży|-tecz|-n|-ość 7 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
walor 30 merit, virtue (of a thing)
gimnastyka 24 gymnastics, exercise
o-|mów|-ienie 4 discussion <omówić ~NOM:vn
po-|ciesz|-ać 23 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf #||keep …ing
bystry 291 sharp, quick-witted; swift (of a river)
król|-ewna 267 princess, king’s daughter <król #king|daughter of
pedofil|-ia 2 paedophilia <pedofil #|(noun)
armata 21 cannon
w-|zor|-ować 12 to model, to pattern (on: na); (się) to model oneself (on: na) <wzór ~VRB:ować #up|look|(verb)
mail|-owy 0 email (adres mailowy) <mail ~ADJ:owy
słon|-ko 57 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 15 to dip, immerse; (się) to dive, to go under =zanurzać
atrakc|-yjn|-ość 7 attractiveness <atrakcyjny ~SFX:osc
konsul 116 consul
przy-|słowi|-e 1019 proverb <słowo #close by|word
za-|boleć 1184 to hurt, to ache <boleć =boleć #starting
cip|-ka 1 pussy (vulgar) <cipa ~DIM:fn
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
po-|zdrow|-ić 194 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
realist|-yczny 0 realistic <realista ~INTL:yczny
Holender 470 Dutchman
ziom 1225 mate, bro (slang)
uprzywilejowany 0 privileged <przywilej
o-|świat|-owy 0 educational <oświata ~ADJ:owy
felieton 3 column (in a newspaper)
wy-|trwa|-ł|-ość 7 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-cz|-y 17 deadly, killer <zabójca #to death|a beating|one who|(adjective)
medytacja 2 meditation
luster|-ko 57 small mirror <lustro ~DIM:fn
pokora 226 humility
po-|lep|-sz|-yć 15 to improve; (się) to get better, to improve <lepszy =polepszać ~VRB:ić #make
rozpoznaw|-alny 0 recognisable, well known <rozpoznawać ~ADJ:alny
s-|chud|-nąć 358 to lose weight <chudnąć =chudnąć ~ASP:pf
praw|-dz|-iw|-ość 7 truth, genuineness <prawdziwy ~SFX:osc
sosna 610 pine, pine tree
tramwaj|-owy 0 tram <tramwaj ~ADJ:owy
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
bankru|-ctwo 14 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 110 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <dostosować =dostosować ~ASP:ipf
Somalia 39 Somalia
cesar|-stwo 14 empire <cesarz ~SFX:stwo
psychopata 96 psychopath
recykling 13 recycling
antysemityzm 3 anti-Semitism
od-|śwież|-yć 15 to refresh, freshen up; (się) to freshen up <świeży =odświeżać ~VRB:ić #again
bazylika 24 basilica
od-|pierdalać 22 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <odpierdolić =odpierdolić ~ASP:ipf
drgać 66 to tremble, vibrate =drgnąć
scenarzysta 36 screenwriter <scenariusz
po-|chów|-ek 29 burial <pochować ~NOM:ek #done|hide|thing
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 2 degradation; demotion
trój|-ca 27 trinity #three|(noun)
znamię 257 birthmark; mark, stigma (bookish)
laborator|-yjny 0 laboratory <laboratorium ~INTL:yjny
bania 37 round vessel, bulge; (do bani) rubbish, no good (informal)
ekspresja 2 expression
szyld 35 shop sign, signboard
ucisk 13 pressure; oppression
wrota 1166 gates (large)
szczelina 5 crack, gap
kelner 26 waiter
po-|szerz|-ać 11 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf #||keep …ing
gardzić 286 to despise =wzgardzić
dziedzic 104 heir; squire
szkod|-nik 55 pest <szkodzić ~SFX:nik
guru 408 guru
pionek 493 pawn
s-|po-|krew|-n|-iony 19 related (by blood) <pokrewny ~PART:ny #together|along|blood|of …|…-ed
elektr|-o-|magnet|-yczny 0 electromagnetic <magnetyczny ~CMP:compound #electric||magnet
Bug 682 the Bug (a river, on the eastern border)
spontaniczny 0 spontaneous
oznajmić 41 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
w-|trącać 25 to throw in (a remark); (się) to interfere <wtrącić =wtrącić ~ASP:ipf
separ|-acja 2 separation (of a couple) <separować ~INTL:cja
hybryda 33 hybrid
z-|wołać 38 to call together, convene <wołać =zwoływać #together
odbyt 9 anus
prze-|wid|-ywa|-nie 4 prediction, forecast <przewidywać ~NOM:vn
pod-|wład|-ny 205 subordinate <władza ~NPFX:place #under|power|of …
kolumbij|-ski 6 Colombian <Kolumbia ~ADJ:ski
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
jeż 216 hedgehog
za-|klę|-cie 43 spell <zakląć ~NOM:vn
głęb|-ia 37 depth, the deep <głęboki #|(noun)
rękaw|-ica 27 heavy glove (for work, for boxing); mitten <rękaw #sleeve|thing
lok|-ator 26 tenant, resident <lokować #|one who
peron 3 platform (at a station)
dreszcz 85 shiver
haker 26 hacker
polec 350 to fall, be killed (in battle)
labirynt 9 maze, labyrinth
rezolucja 2 resolution (of a body)
inwigilacja 2 surveillance
kombinezon 3 overalls; space suit, wetsuit
nurk|-ować 45 to dive <nurek =zanurkować ~VRB:ować
Kair 251 Cairo
tętn|-ica 27 artery <tętno #pulse|thing
fach 89 trade, profession
stek 370 steak
w-|budować 10 to build in <budować =wbudowywać #in
szantaż 85 blackmail
olbrzym 53 giant
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
wulgarny 8 vulgar
ptasz|-ek 112 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 18 reader (the device) <czytać ~SFX:nik
żłob|-ek 20 day nursery, crèche <żłób #manger|little
s-|przeciw|-ić 176 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
roz-|puścić 106 to dissolve, melt (something); to let down (one’s hair); to spoil (a child); (się) to dissolve, melt <puścić =rozpuszczać #apart
prze-|pust|-ka 1 pass, permit <przepuścić ~NOM:ek
nie-|wiad|-om|-a 158 unknown (quantity) <niewiadomy
chc|-iw|-ość 7 greed <chciwy ~SFX:osc
przejażdż|-ka 1 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
pazur 42 claw
motoryzac|-yjny 0 motor, automotive <motoryzacja ~INTL:yjny
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
burta 21 side (of a ship)
rys 3 feature, trait; outline
po-|jedna|-nie 4 reconciliation <pojednać ~NOM:vn
roz-|walać 23 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 128 poker (the card game)
w-|płacić 75 to pay in <płacić =wpłacać
bodziec 671 stimulus
kształc|-ić 306 to educate, train <kształt =wykształcić #|(verb)
współ|rzęd|-na 230 coordinate #co-|row|of …
rdzen|-ny 0 native, indigenous <rdzeń ~ADJ:ny
boks|-er 26 boxer <boks #|one who
po-|ślad|-ek 20 buttock <ślad #behind||thing
kryminał 48 crime novel, crime film; prison (informal)
wad|-liwy 0 faulty, defective <wada ~ADJ:liwy
prostytucja 2 prostitution
z-|rujn|-ować 10 to ruin, wreck <rujnować =rujnować #done
wykraczać 23 to go beyond (poza)
garderoba 237 wardrobe, clothes; dressing room
wywiad|-owcz|-y 17 intelligence (as in intelligence service) <wywiadowca #intelligence|one who
upośledz|-ony 19 impaired (hearing, sight); mentally handicapped (now mostly offensive) <upośledzić ~PART:ny
s-|kład|-owa 230 component (in maths) <składowy #together|put|(noun)
prezenter 26 presenter (TV, radio)
s-|kurcz 85 cramp; contraction <skurczyć ~NOM:zero #done|shrink
fuzja 2 merger, fusion
s-|płat|-a 21 repayment <spłacić ~NOM:zero
kadłub 73 hull, fuselage
aluminium 65 aluminium
czworo 219 four (children, or a mixed group)
molestowanie 423 harassment, molestation
ob-|jawiać 23 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 3 line (of a poem)
wy-|chow|-an|-ek 97 former pupil; child in care <wychować #to the end|rear|…-ed|one who
nazizm 3 Nazism
optym|-ist|-yczny 8 optimistic <optymista ~INTL:yczny
papryka 24 pepper (the vegetable); paprika
bandera 28 flag (of a ship)
wizyt|-ówka 1 business card <wizyta ~SFX:owka #visit|thing
krw|-aw|-ienie 4 bleeding <krwawić ~NOM:vn
skurwiel 82 bastard (vulgar) <kurwa
po-|budzić 60 to stimulate <budzić =pobudzać #(faded)
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
prać 1000 to wash (clothes) =wyprać
tchórz 104 coward
nie-|toler|-ancja 2 intolerance <tolerancja ~ADJ:neg
od-|zysk|-iwać 166 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
ryb|-a|-cki 6 fishing, fisherman’s <rybak ~ADJ:ski
uczestnicz|-ka 1 participant (a woman) <uczestnik ~SFX:fem
od-|walić 174 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <walić =odwalać #off
recepcja 2 reception (desk)
roz-|myślać 25 to ponder <myśleć #in all directions
wiedźm|-in 53 witcher (in the books of Andrzej Sapkowski) <wiedźma #witch|one who
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 11 to use up, to consume; to wear out; (się) to wear out, to get used up <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 936 lead (the metal)
strzał|-ka 1 arrow (the sign); dart <strzała ~DIM:fn
za-|mierz|-ony 19 intended, deliberate <zamierzyć ~PART:ny #(faded)|measure|…-ed
ekspres|-owy 0 express <ekspres ~ADJ:owy #express|of …
asfalt 9 asphalt
nie-|wy-|starcz|-ający 17 insufficient <wystarczający ~ADJ:neg
arsenał 48 arsenal
prestiż 85 prestige
nie-|sprawiedliw|-ość 7 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 50 unpleasant <miły ~ADJ:neg
leś|-nictwo 14 forestry <las ~SFX:stwo
cud|-ny 8 lovely, wonderful <cud ~ADJ:ny
dynia 236 pumpkin
otwar|-t|-ość 7 openness <otwarty ~SFX:osc
nękać 11 to plague, harass
bliźn|-i 664 fellow man, neighbour (in the Bible) <bliski #near
u-|god|-a 114 settlement (out of court) <godzić ~NOM:zero #done|reconcile
enzym 3 enzyme
łuska 1 scale (of a fish); husk
do-|radz|-ić 507 to advise <radzić =doradzać #to someone
wierzchołek 20 top, peak; vertex <wierzch
sznur|-ek 20 string, cord <sznur ~DIM:m
chips 187 crisp, potato chip
zdechnąć 141 to die (of an animal) =zdychać
za-|pan|-ować 90 to set in, to begin to reign; to get under control <panować #start
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 3 atlas
nie-|wiedz|-a 189 ignorance <wiedza ~ADJ:neg
syndrom 3 syndrome
kwantowy 0 quantum
za-|rządz|-ić 60 to order, to decree <rządzić =zarządzać #(faded)
ulubi|-eniec 161 favourite, pet <ulubiony #be fond of|one who
sód 91 sodium
klejnot 9 jewel
drżeć 740 to tremble, to shiver =zadrżeć
gęś 522 goose
estetycz|-ny 8 aesthetic, pleasing to the eye <estetyka ~ADJ:ny
ryś 605 lynx
polka 1 polka (the dance)
bolszewi|-cki 6 Bolshevik <bolszewik ~ADJ:ski
marynarz 31 sailor
Haiti 138 Haiti
Oslo 138 Oslo
bab|-eczka 1 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
głos|-owy 0 voice, vocal <głos ~ADJ:owy
Mojżesz 553 Moses
za-|stęp|-stwo 14 substitution; stand-in <zastąpić ~SFX:stwo
optymalny 0 optimal, best
kruch|-y 405 fragile, brittle; crumbly, crisp <kruszyć
folder 30 folder; brochure
dyktować 63 to dictate =podyktować
przy-|leg|-ać 23 to adjoin, to fit closely (to: do) #close|lie|(verb)
ceramika 24 pottery, ceramics
prze-|szczep 3 transplant <przeszczepić #across|graft
pedagogika 24 pedagogy
akwarium 65 aquarium, fish tank
śmiały 1089 bold, daring
komin|-ek 20 fireplace <komin ~DIM:m
indonezyj|-ski 6 Indonesian <Indonezja ~ADJ:ski
bukiet 9 bouquet
buz|-iak 55 kiss (informal) <buzia #|thing
macierzysty 78 home, parent (of a unit, a port); (komórka macierzysta) stem cell
deweloper 26 property developer
kler 30 the clergy (often contemptuous)
u-|dusić 124 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 45 to manage, to run (a farm) <gospodarz ~VRB:ować
bunkier 684 bunker
do-|płat|-a 21 extra charge; subsidy <dopłacić ~NOM:zero
apostol|-ski 6 apostolic <apostoł ~ADJ:ski
tajski 6 Thai
kawaleria 2 cavalry
ekspres 3 coffee machine; express (train)
Luksemburg 199 Luxembourg
rubel 416 rouble
bóbr 674 beaver
za-|gryw|-ka 1 serve (in volleyball); ploy <zagrywać ~NOM:ek #starting|play|(noun)
kanal|-izacja 2 sewers, plumbing <kanał ~INTL:cja #channel
masecz|-ka 1 face mask <maska ~DIM:fn #mask|little
istny 0 veritable, real
bocz|-ek 29 bacon <bok ~DIM:m
przy-|wiąza|-nie 4 attachment <przywiązać ~NOM:vn
s-|puścić 106 to lower, drop; to let out; to flush <puścić =spuszczać #down
ram|-ka 1 frame; box (on a page) <rama ~DIM:fn
hipokryta 96 hypocrite
wyśmienity 140 excellent, exquisite
w-|płat|-a 21 payment (into an account) <wpłacić #in
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
skrypt 9 script (in computing); lecture notes
wy-|gna|-nie 4 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 115 customs duty
precedens 3 precedent
zacny 8 worthy, fine (old-fashioned)
łopata 21 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
wy-|zna|-ni|-owy 0 denominational, religious <wyznanie ~ADJ:owy
urzęd|-ować 157 to be in office; to hold office hours <urząd ~VRB:ować
sztorm 3 storm (at sea)
niebios|-a 319 the heavens <niebo
projekcja 2 screening (of a film); projection
okupant 34 occupier (of a country)
implementacja 2 implementation
za-|top|-ić 40 to sink (a ship); to flood; (się) to lose oneself, to become absorbed (in: w) <topić =zatapiać #over
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 1 olive; baby oil <oliwa #olive|thing
bojkot 9 boycott
intelektualista 36 intellectual
import|-ować 12 to import <import ~VRB:ować
edytor 42 editor (a program for texts or pictures)
drabina 5 ladder
uporać 372 (się) to deal with, to cope with
umorzyć 279 to write off (a debt); to discontinue (proceedings) =umarzać
ryb|-ny 0 fish <ryba ~ADJ:ny
wy-|dźwięk 13 overall message, tone (of a text, an event) <dźwięk #out
patolog|-iczny 0 pathological <patologia ~INTL:yczny
chorwac|-ki 6 Croatian <Chorwacja ~ADJ:ski
bak 13 petrol tank
astronauta 96 astronaut
siarka 1 sulphur
kopuła 125 dome
real|-izm 3 realism <realny ~INTL:ista
przełęcz 93 mountain pass
kosa 5 scythe; spit of sand
ciężar|-ny 0 pregnant <ciężar ~ADJ:ny
kort 9 (tennis) court
suweren 53 sovereign (whoever holds the power)
na-|wierzch|-nia 37 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
Hel 168 Hel (a peninsula and town by the Baltic)
styczni|-owy 0 January <styczeń ~ADJ:owy
problematyczny 0 problematic <problem
orzesz|-ek 20 small nut, peanut <orzech ~DIM:m
kraj|obraz|-owy 0 landscape, scenic <krajobraz ~ADJ:owy
u-|za-|sad|-n|-iać 11 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
dziw 3 wonder, marvel (nie dziw, że: no wonder that)
Eliza 5 a woman’s name
strajk|-ować 157 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 4 simplification <uprościć ~NOM:vn
relaks 3 relaxation
współ-|za-|łoż|-yciel 82 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
młodz|-ieniec 557 young man, youth (bookish) <młody ~SFX:agent #young|one who
względ|-ny 0 relative <wzgląd ~ADJ:ny
wenec|-ki 6 Venetian <Wenecja ~ADJ:ski
gówn|-iarz 31 brat, snotty kid (crude) <gówno ~SFX:arz
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
bark 13 shoulder
ob-|niż|-ka 1 reduction, cut (in prices, in pay) <obniżyć ~NOM:ek
strzel|-ec|-ki 6 shooting, rifle <strzelec ~ADJ:ski
cent 181 cent
wy-|prost|-ować 10 to straighten; (się) to straighten up <prostować =prostować #done|straight|make
odbior|-nik 18 receiver, set (a radio, a TV) <odbierać ~SFX:nik
encyklopedia 2 encyclopaedia
tęskn|-ota 21 longing, yearning (for: za) <tęsknić
korporac|-yjny 0 corporate <korporacja ~INTL:yjny
karzeł 804 dwarf (offensive of a person)
dech 722 breath
Krzyż|-ak 16 Teutonic Knight <krzyż #cross|one with
ankiet|-owany 205 person polled, respondent <ankietować ~PART:ny #survey|…-ed
za-|palać 11 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <zapalić =zapalić ~ASP:ipf #starting|burn
pion 3 vertical; department
pęknię|-cie 43 crack <pęknąć ~NOM:vn
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
smuc|-ić 382 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 3 truce #|take
na-|ucz|-yciel|-ski 6 teacher’s, teaching <nauczyciel ~ADJ:ski
kazach|-ski 6 Kazakh <Kazach ~ADJ:ski
częstochow|-ski 6 of Częstochowa <Częstochowa ~ADJ:ski
nad-|leś|-nictwo 14 forest district (and its office) <leśnictwo ~SFX:stwo #over|forest
artyleria 2 artillery
panda 33 panda
szajs 3 rubbish, junk (informal)
bryła 125 lump, solid
rzemiosło 1033 craft, trade
nawigacja 2 navigation; satnav
novum 65 novelty
na-|ładować 10 to load; to charge (a battery); (się) to charge up, to be charged <ładować =ładować ~ASP:pf
siekiera 28 axe
ork 938 orc
ode-|rw|-any 0 detached, unconnected; torn off <oderwać ~PART:ny
grad 35 hail
budow|-niczy 484 builder <budować #build|one who
respondent 34 respondent (in a survey)
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 4 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 64 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 4 acceleration <przyspieszyć ~NOM:vn
wy-|ścig|-owy 0 racing <wyścig ~ADJ:owy
reflektor 42 headlight; spotlight
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
publika 24 audience (informal)
o-|sad|-nik 16 settler <osada ~SFX:nik
odnoś|-nik 18 reference, link <odnosić ~SFX:nik
materac 873 mattress
przywoływać 110 to call, summon; to bring to mind =przywołać
pionier 26 pioneer
ortografia 2 spelling
roz-|biór 81 partition (of a country: rozbiory Polski) <rozebrać ~NOM:zero
żniwo 14 harvest; toll
po-|włok|-a 24 coating, layer #over|drag
łowić 547 to catch, hunt; (ryby) to fish =złowić
obydwoje 339 both (a man and a woman)
u-|mar|-ły 1125 dead person <umrzeć ~PART:ly #away|die|that has …
par|-ówka 1 frankfurter, thin sausage <para #steam
holokaust 86 (Holokaust) the Holocaust
billboard 35 billboard, hoarding
Jurek 97 a man’s name (short for Jerzy) <Jerzy
łazić 861 to traipse about; to climb, clamber
od-|strasz|-ać 23 to scare off, to put off, to deter <odstraszyć =odstraszyć ~ASP:ipf #||keep …ing
analogia 2 analogy
elit|-arny 0 elite, exclusive <elita ~INTL:alny
nostalgia 2 nostalgia
now|-o-|czes|-n|-ość 7 modernity <nowoczesny ~SFX:osc
ekolog 750 environmentalist; ecologist <ekologia
po-|więk|-sz|-enie 4 enlargement <powiększyć ~NOM:vn
machina 5 machine, machinery (of war, of the state)
dyrektor|-ka 1 headmistress, director (a woman) <dyrektor ~SFX:fem
szop|-ka 1 nativity scene; farce <szopa ~DIM:fn
pycha 129 pride, conceit; (food) yum!
olej|-ek 29 oil (essential, for the skin) <olej ~DIM:m
o-|lewać 47 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
staż|-ysta 36 trainee, intern <staż ~INTL:ista
z-|bocz|-e 100 slope, hillside <bok #off
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
wrona 5 crow
u-|zbierać 38 to collect, to save up (a certain amount) <zbierać #managing it
mal|-eństwo 14 little one, baby <mały ~SFX:stwo
sezon|-owy 0 seasonal <sezon ~ADJ:owy
wiąz|-ka 1 beam (of light); bundle <wiązać ~NOM:ek
za-|dup|-ie 79 the back of beyond, the middle of nowhere (vulgar) <dupa ~NPFX:place #behind|arse|place
za-|pis|-ek 29 note, jotting <zapisać ~NOM:ek
z-|jawić 176 (się) to turn up, to appear <jawić =zjawiać #done
plebiscyt 9 poll, plebiscite
daw|-ca 44 donor <dawać ~SFX:agent
Alaska 178 Alaska
eksperyment|-alny 0 experimental <eksperyment ~INTL:alny
proceder 30 (shady) business, practice
wy-|rzut|-nia 37 launcher (for rockets) <wyrzucić #out|throw|thing for
dziecin|-ny 8 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 44 suicide (the person) <bić ~CMP:compound #self||killing
syntetyczny 0 synthetic
ekspertyza 5 expert’s report <ekspert
instalować 63 to install =zainstalować
z-|diagnoz|-ować 10 to diagnose <diagnozować =diagnozować #done
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
sikać 66 to pee (informal)
lotos 3 lotus
pomp|-ować 12 to pump <pompa =napompować ~VRB:ować
fascynować 126 to fascinate; (się) to be fascinated =zafascynować
intryga 61 intrigue, plot
szturm 3 storming, assault
po-|rząd|-k|-owy 0 (prace porządkowe) tidying up; order-keeping (of stewards); ordinal <porządek ~ADJ:owy
rysa 5 scratch, crack
struna 5 string (of an instrument)
prze-|szkol|-ić 316 to train (staff) <szkolić #done
ś-|ciskać 11 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
emirat 9 emirate
wy-|miot|-y 84 vomiting <wymiotować #out|throw
liturgia 2 liturgy
kapitał|-owy 0 capital (in finance) <kapitał ~ADJ:owy
na-|grob|-ek 20 gravestone, tomb <grób #on|grave|(noun)
ząb|-ek 20 little tooth; clove (of garlic) <ząb ~DIM:m
niszcz|-yciel 145 destroyer <niszczyć ~SFX:agent #destroy|one who
delegat 34 delegate
antologia 2 anthology
szóst|-ka 1 six, number six; top mark (at school) <sześć #|thing
równ|-ać 25 to level, to equate; (się) to equal <równy =zrównać #|(verb)
s-|chron 3 shelter, bunker <schronić ~NOM:zero
kred|-ka 1 crayon, coloured pencil <kreda ~DIM:fn
dyscyplin|-arny 0 disciplinary <dyscyplina ~INTL:alny
rzadk|-ość 7 rarity <rzadki ~SFX:osc
szal 145 shawl, scarf
filologia 2 the study of a language and its literature (filologia polska: Polish studies)
szariat 9 sharia
mal|-ar|-ski 6 painter’s, painting <malarz ~ADJ:ski
potas 3 potassium
dialekt 9 dialect
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 82 saviour
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śród-|ziem|-ny 0 Mediterranean, only in Morze Śródziemne (the sea in the middle of the lands) <ziemia ~ADJ:ny #in the middle of|land|(adjective)
ufo 54 UFO
karnawał 48 carnival
za-|kwater|-owa|-nie 4 accommodation <zakwaterować ~NOM:vn
banal|-ny 8 trite, commonplace; trivial, very easy <banał #platitude|(adjective)
spec 104 expert, ace (informal)
bunt|-ownik 16 rebel <bunt ~SFX:nik
unikatowy 0 unique
pobudzać 11 to stimulate =pobudzić
maksimum 65 maximum
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
punkt|-owy 0 points; spot <punkt ~ADJ:owy
krokodyl 303 crocodile
Uzbekistan 103 Uzbekistan
u-|prośc|-ić 106 to simplify <prosty =upraszczać ~VRB:ić #make
fauna 5 fauna, animals (of a region)
s-|późni|-ony 19 late, delayed <spóźnić ~PART:ny
szablon 3 template, stencil
symbol|-ika 24 symbolism <symbol ~INTL:yka
za-|pak|-ować 10 to pack, wrap up <pakować =pakować #done
nietoperz 216 bat (the animal)
Bukareszt 210 Bucharest
osiemnaście 218 eighteen
roz-|mieszcz|-enie 4 distribution, layout <rozmieścić ~NOM:vn #around|place
po-|grom 3 pogrom; crushing defeat <pogromić #(faded)|thunder
symptom 3 symptom
tanc|-er|-ka 1 dancer (a woman) <tancerz ~SFX:fem
autentyczn|-ość 7 authenticity <autentyczny ~SFX:osc
admirał 203 admiral
gruźlica 27 tuberculosis
weto 154 veto
zwiedzić 60 to visit, to tour =zwiedzać
tuzin 73 dozen
ewidentny 0 evident, obvious
tonąć 523 to drown; to sink (of a ship: zatonąć) =utonąć
wy-|głasz|-ać 11 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf #||keep …ing
macedoń|-ski 6 Macedonian <Macedonia ~ADJ:ski
przyzwoit|-ość 7 decency <przyzwoity ~SFX:osc
restrukturyzacja 2 restructuring
piach 89 sand (informal) <piasek
pół|kula 87 hemisphere <kula ~CMP:number #half|sphere
judaizm 3 Judaism
przy-|wołać 38 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
po-|trój|-ny 0 triple <trzy ~ADJ:ny #(faded)|three
szyj|-ka 1 neck (of a bottle) <szyja ~DIM:fn
karp 347 carp
wy-|zdrow|-ieć 149 to recover, get well <zdrowieć =zdrowieć #to the end
dziur|-ka 1 a little hole <dziura ~DIM:fn
za-|meldować 10 to report; to register (an address); (się) to check in (at a hotel); to report (to somebody) <meldować =meldować ~ASP:pf
za-|orać 1197 to plough; to crush (in an argument) (informal) <orać =orać #all over
dyskoteka 24 disco
przed-|dzień 1008 the day before, eve <dzień #before|day
do-|kład|-n|-ość 7 accuracy, precision <dokładny ~SFX:osc
boj|-ówka 1 gang of thugs (political, or football fans); (bojówki) cargo trousers <bój
geometria 2 geometry
Azjat|-a 96 Asian (a man) <Azja
aglomeracja 2 conurbation, metropolitan area
nie-|zrozumia|-ły 50 incomprehensible <zrozumiały ~ADJ:neg
s-|chorz|-enie 4 ailment, condition <chory #done||(noun)
więzy 84 bonds, ties
marchew 541 carrot, carrots
Syryj|-czyk 16 Syrian <Syria ~SFX:inhab
za-|mroz|-ić 165 to freeze (something) <mrozić =zamrażać #all over
nad-|wyż|-ka 1 surplus #over|high|thing
wizualizacja 2 visualisation
w-|zrok|-owy 0 visual, optic <wzrok ~ADJ:owy
prze-|wlek|-ły 50 chronic, long-drawn-out <wlec #through|drag|…-ed
chemi|-o-|terapia 2 chemotherapy <terapia ~CMP:compound #chemistry||therapy
myśliw|-ski 6 hunting; (samolot myśliwski) fighter plane <myśliwy ~ADJ:ski
seksizm 3 sexism
Cambridge 138 Cambridge
mentor 26 mentor
tele|nowel|-a 87 soap opera ~CMP:compound #TV|novel
góral 82 highlander <góra
pomysł|-o-|daw|-ca 44 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 1 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
Indiana 105 Indiana (a US state)
absolwent|-ka 1 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 7 perfection <doskonały ~SFX:osc
admin 53 admin (of a website, informal)
kompetentny 8 competent
poprzedzić 60 to precede =poprzedzać
po-|gratulować 62 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 43 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 420 to grumble, whine; to dawdle
elektr|-yczn|-ość 7 electricity <elektryczny ~SFX:osc
ulicz|-ka 1 lane, small street <ulica ~DIM:fn
brzusz|-ek 20 tummy; (brzuszki) sit-ups <brzuch ~DIM:m
pałka 1 club, truncheon
przykr|-ość 7 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 45 to stroll, go for a walk <spacer ~VRB:ować
nalegać 25 to insist, press
mentalny 0 mental
karuzela 87 merry-go-round, roundabout
analog|-iczny 0 analogous, similar <analogia ~INTL:yczny
emerytowany 0 retired <emeryt
kabl|-owy 0 cable <kabel ~ADJ:owy
Bangladesz 168 Bangladesh
wał|-ek 20 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 1 tissue, handkerchief <chustka ~DIM:fn
na-|rod|-owiec 107 nationalist <narodowy ~SFX:agent
przy-|tłacz|-ać 142 to overwhelm, to weigh down <przytłoczyć =przytłoczyć ~ASP:ipf #onto|press|keep …ing
kaptur 42 hood
Bałkany 84 the Balkans
obiec|-ujący 17 promising <obiecywać ~PART:acy
przy-|bliż|-ać 11 to bring closer; to explain, to outline; (się) to come closer <przybliżyć =przybliżyć ~ASP:ipf #||keep …ing
kompromit|-acja 2 disgrace, embarrassment <kompromitować ~INTL:cja
wy-|zw|-isko 67 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
u-|zdrow|-ić 194 to heal, to cure <zdrowy =uzdrawiać ~VRB:ić #make
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
żegl|-arz 31 sailor <żeglować ~SFX:arz #sail|one who
relacjon|-ować 12 to report, to cover (an event) <relacja =zrelacjonować #report|(verb)
kant 9 edge; swindle (informal)
demonstr|-ant 34 demonstrator, protester <demonstrować #|one who
wiecz|-n|-ość 7 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, paving
z-|wari|-ować 90 to go mad, go crazy <wariować =wariować #done|mad|(verb)
neurolog|-iczny 0 neurological <neurologia ~INTL:yczny #neurology
tytoń 1118 tobacco
sło|-ny 0 salty <sól ~ADJ:ny #salt
rozstrzygnąć 88 to settle, to decide, to resolve =rozstrzygać
strzel|-nica 27 shooting range <strzelać #shoot|place for
Irland|-czyk 16 Irishman <Irlandia ~SFX:inhab
wróżyć 240 to tell fortunes; to bode =powróżyć
żar 30 glow, heat, embers
wy-|żyw|-ienie 4 board, food <wyżywić ~NOM:vn
poznaw|-czy 17 cognitive <poznawać #|(adjective)
s-|płacać 11 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 4 passion, fondness
imigrac|-yjny 0 immigration <imigracja ~INTL:yjny
s-|pal|-in|-owy 0 petrol or diesel (of an engine), internal-combustion <spaliny ~ADJ:owy
hybryd|-owy 0 hybrid <hybryda ~ADJ:owy
Tybet 210 Tibet
sensac|-yjny 0 sensational; (film sensacyjny) thriller <sensacja ~INTL:yjny
muszla 307 shell; toilet bowl
o-|słab|-iać 11 to weaken <osłabić =osłabić ~ASP:ipf #||keep …ing
hodowl|-any 0 farmed, breeding <hodowla #breeding|(adjective)
film|-ować 63 to film <film =sfilmować ~VRB:ować
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 577 to rob <kraść =okradać #all over
wielb|-iciel 82 admirer, fan <wielbić ~SFX:agent
szpik 13 (bone) marrow
milion|-owy 0 millionth; worth millions <milion ~ADJ:owy
ciekaw|-ić 292 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
u-|sprawiedliw|-ić 40 to justify, to excuse; (się) to make excuses, to justify oneself <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
mit|-yczny 0 mythical <mit ~INTL:yczny
znalez|-isko 67 find (by archaeologists) <znaleźć #find|thing
szczekać 23 to bark =zaszczekać
bastion 3 bastion, stronghold
roz-|kwit 9 bloom, heyday <rozkwitnąć ~NOM:zero
za-|mk|-owy 0 castle <zamek ~ADJ:owy
libań|-ski 6 Lebanese <Liban ~ADJ:ski
kotwica 27 anchor
spoiler 42 spoiler
wy-|daj|-ny 8 efficient, productive <wydać ~ADJ:ny
z-|martw|-ić 40 to worry, to upset <martwić =martwić ~ASP:pf
pielęgn|-acja 2 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
osiedlić 229 (się) to settle =osiedlać
niania 565 nanny, childminder
kol|-ec 268 thorn, spike <kłuć
o-|świecić 75 to enlighten; to light up <świecić =oświecać #all around
Litwin 53 Lithuanian (a man) <Litwa
za-|budowa|-nie 4 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
bogacz 31 rich man <bogaty
domniemany 0 alleged, supposed
wokal|-ny 0 vocal <wokal ~ADJ:ny
paluszek 20 small finger (of a child); pretzel stick; (paluszki rybne) fish fingers <palec
teleskop 3 telescope
słow|-ny 0 reliable, true to one’s word; verbal <słowo ~ADJ:ny
o-|bron|-n|-ość 7 defence (of a country) <obronny ~SFX:osc
dziedziniec 190 courtyard
archipelag 13 archipelago
stoł|-ówka 1 canteen <stół
lwow|-ski 6 of Lviv <Lwów ~ADJ:ski
posesja 2 property (house and grounds)
wieniec 190 wreath
trzeźwy 8 sober; clear-headed
tlen|-ek 29 oxide <tlen #oxygen|(noun)
liter|-ka 1 letter (of the alphabet) (affectionate) <litera ~DIM:fn
progresywny 0 progressive
ananas 187 pineapple
skuter 42 scooter (a small motorcycle)
tatrz|-ański 6 Tatra, of the Tatras <Tatry ~ADJ:ski
barka 1 barge
wir 30 whirl, whirlpool
pol|-sk|-ość 7 Polishness <polski ~SFX:osc
satyr|-yczny 0 satirical <satyra ~INTL:yczny
kryształ|-owy 0 crystal <kryształ ~ADJ:owy
o-|dziedzicz|-yć 15 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 2 precision
zakon|-ny 0 monastic, of a religious order <zakon ~ADJ:ny
konsensus 3 consensus
gazet|-ka 1 leaflet (from a shop); school newspaper <gazeta ~DIM:fn
synteza 5 synthesis
u-|mac|-n|-iać 11 to strengthen; (się) to grow stronger <umocnić =umocnić ~ASP:ipf #|||keep …ing
ewolu|-ować 45 to evolve <ewolucja ~VRB:ować
nacja 2 nation (bookish)
ekskluzywny 8 exclusive, luxury
kontynent|-alny 0 continental <kontynent ~INTL:alny
desperacja 2 desperation
skal|-ny 0 rock, rocky <skała ~ADJ:ny
ceram|-iczny 0 ceramic <ceramika ~INTL:yczny
Albania 39 Albania
po-|chłan|-iać 11 to absorb, engross; to swallow up <pochłonąć =pochłonąć ~ASP:ipf #done|absorb|keep …ing
trzy|-dziest|-y 78 thirtieth <trzydzieści
dzban 73 jug, pitcher
po-|chód 91 march, procession <chodzić #along|walk
nie-|obecny 0 absent <obecny ~ADJ:neg
świr 323 nutter, weirdo (slang)
ohydny 8 hideous, disgusting <ohyda
pod-|kreśl|-enie 4 underlining; emphasis <podkreślić ~NOM:vn
wy-|stroić 1177 to dress (somebody) up; (się) to dress up <stroić #out
bocian 71 stork
nie-|dobry 170 bad, not good <dobry ~ADJ:neg
dziewi|-ctwo 14 virginity <dziewica ~SFX:stwo
z-|nie-|chęc|-ić 75 to discourage; (się) to lose heart <niechęć =zniechęcać #make|not|willingness|(verb)
dureń 741 fool, idiot
po-|głęb|-ić 248 to deepen; (się) to deepen, to get worse <głęboki =pogłębiać ~VRB:ić #make
o-|krzyk 13 shout, cry <krzyk #(faded)|shout
peruw|-iański 6 Peruvian <Peru ~ADJ:ski
step 3 steppe
konspirac|-yjny 0 underground, clandestine <konspiracja ~INTL:yjny
śmiert|-eln|-ość 7 mortality, death rate <śmiertelny ~SFX:osc
kielich 209 goblet, chalice
syrop 3 syrup
toksyna 5 toxin
na-|roż|-nik 18 corner; corner sofa <róg ~SFX:nik #on|corner
heroina 5 heroin
dyskryminować 172 to discriminate against
akapit 9 paragraph
s-|tycz|-n|-ość 7 contact <styczny ~SFX:osc
nie-|przyjaciel 905 enemy <przyjaciel ~ADJ:neg
buk 13 beech
przy-|ląd|-ek 20 cape (of land) <ląd #close by|land|(noun)
z-|bocz|-eniec 161 pervert (offensive) <zboczony #off|side
żuć 317 to chew (gum)
profesjonal|-izm 3 professionalism <profesjonalny ~INTL:ista
rozstrzygać 11 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
u-|kierunk|-ować 10 to direct, to orient <kierunek ~VRB:ować #make|direction
Dublin 254 Dublin
jazz|-owy 0 jazz <jazz ~ADJ:owy
roz-|przestrzen|-ić 122 to spread; (się) to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
Alpy 95 the Alps
świateł|-ko 57 (little) light <światło ~DIM:fn
cipa 5 cunt (vulgar)
za-|mysł 232 intention, idea <myśl #(faded)|think
śledź 418 herring
po-|modlić 986 (się) to pray <modlić =modlić ~ASP:pf
multimedia 249 multimedia
pokład|-owy 0 on-board <pokład ~ADJ:owy
jedn|-o-|rodzin|-ny 0 detached (of a house), for one family <rodzina ~CMP:compound #one||family
anty-|pol|-ski 6 anti-Polish <polski ~ADJ:ski #against|Polish
festyn 3 fête, open-air party
tuba 5 tube; tuba
szyfr|-ować 172 to encrypt <szyfr =zaszyfrować ~VRB:ować
klap|-ka 1 small flap; flip-flop <klapa ~DIM:fn #flap|little
fałsz 74 falsehood
uciążliwy 49 burdensome, tiresome
hindus|-ki 6 Hindu; Indian <Hindus ~ADJ:ski
u-|miejsc|-owić 461 to place, to locate <miejsce =umiejscawiać #(faded)|place
łoś 546 elk, moose
lawina 5 avalanche
Skandynawia 39 Scandinavia
doping 13 cheering; doping
za-|kopać 131 to bury <kopać =zakopywać #over
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
barw|-nik 18 dye, colouring <barwa ~SFX:nik
renesans 3 Renaissance; revival
plastyka 24 visual arts
stud|-yjny 0 studio <studio ~INTL:yjny
przy-|łapać 131 to catch (in the act) <łapać #on
z-|łoż|-on|-ość 7 complexity <złożony ~SFX:osc
nagradzać 11 to reward, give a prize to <nagrodzić =nagrodzić
do-|radz|-two 14 consultancy, advice <doradca ~SFX:stwo
kon|-ik 55 little horse, pony <koń ~DIM:m
kry|-ty 46 covered; indoor (a pool) <kryć ~PART:ny
da|-tek 29 donation, contribution <dać ~NOM:ek
rum 3 rum
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
krw|-aw|-ić 295 to bleed <krwawy ~VRB:ić
win|-nica 27 vineyard <wino #wine|place for
roz-|głoś|-nia 37 radio station <rozgłosić ~SFX:place #to many|voice|place for
form|-aln|-ość 7 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 59 to shock <szokować =szokować #done
widok|-owy 0 scenic, viewing (as in viewing point) <widok ~ADJ:owy
przy-|brzeż|-ny 0 coastal, inshore <brzeg ~ADJ:ny #close by|shore
prze-|różny 0 all kinds of <różny #very
numer|-ek 20 ticket with a number (in a queue) <numer ~DIM:m
sperma 5 semen, sperm
baśń 652 fairy tale
segregacja 2 segregation; sorting
prze-|sz|-ły 50 past <przejść #past|go|…-ed
o-|być 245 (się) to do, to manage (without: bez) <być =obywać #(faded)
Hamburg 199 Hamburg
metabolizm 3 metabolism
obrzydz|-enie 4 disgust <obrzydzić ~NOM:vn
termiczny 0 thermal
agent|-ka 1 agent (a woman) <agent ~SFX:fem
brat|-anek 97 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 274 to come to hate <nienawidzić =nienawidzić ~ASP:pf
projekt|-owy 0 project, design <projekt ~ADJ:owy
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
pancerz 56 armour; shell (of an animal)
wy-|strasz|-yć 111 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 18 determinant, measure <wyznaczyć ~SFX:nik
grodz|-isko 67 hill fort (the remains of one) <gród ~SFX:isko
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 10 to forge, falsify <fałszować =fałszować #done
inicj|-ator 26 initiator, originator <inicjować #|one who
poufny 8 confidential
księ|-stwo 14 duchy, principality <książę ~SFX:stwo
mark|-owy 0 designer, brand-name <marka ~ADJ:owy
zezwolić 590 to permit, to allow =zezwalać
plasować 126 (się) to rank, be placed
redakc|-yjny 0 editorial <redakcja ~INTL:yjny
buddyzm 3 Buddhism
wz-|nies|-ienie 4 hill, rise <wznieść ~NOM:vn
od-|walać 32 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <odwalić =odwalić ~ASP:ipf
jubileusz 532 jubilee, anniversary
nie-|uf|-n|-ość 7 distrust <nieufny ~SFX:osc
szyna 5 rail; splint
komiks|-owy 0 comic-book <komiks ~ADJ:owy
za-|dziwi|-ający 17 amazing <zadziwiać ~PART:acy #done|surprise
grusz|-ka 1 pear <grusza ~DIM:fn
intuicja 2 intuition
biust 86 bust, breasts
ocet 571 vinegar
sklep|-owy 0 shop <sklep ~ADJ:owy
neutraln|-ość 7 neutrality <neutralny ~SFX:osc
walij|-ski 6 Welsh <Walia ~ADJ:ski
prze-|dłuż|-ać 11 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <przedłużyć =przedłużyć ~ASP:ipf #||keep …ing
rekreac|-yjny 0 recreational <rekreacja ~INTL:yjny
kart|-eczka 1 slip of paper, note <kartka ~DIM:fn
sześćdziesiąt 301 sixty
jedn|-o-|roż|-ec 793 unicorn ~CMP:compound #one||horn
szosa 5 main road, highway
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 245 to cover (a distance), to go through =przebywać
kłopot|-liwy 49 awkward, troublesome <kłopot ~ADJ:liwy
po-|zbierać 38 to pick up, to gather (one after another); (się) to pull oneself together <zbierać #one by one
osob|-ist|-ość 7 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 4 repetition <powtórzyć ~NOM:vn
gad 265 reptile
ciąg|-nik 18 tractor <ciągnąć ~SFX:nik
tytan 3 titanium
grota 21 grotto, cave
laguna 5 lagoon
obrączka 1 wedding ring
intens|-ywn|-ość 7 intensity <intensywny ~SFX:osc
torpeda 33 torpedo
o-|szal|-eć 83 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować #current
wagina 5 vagina
marionetka 1 puppet, marionette
krzyż|-yk 18 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
kin|-owy 0 cinema <kino ~ADJ:owy
poniżać 11 to humiliate =poniżyć
komponent 9 component
skan 3 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
frajda 33 fun, treat (informal)
ob-|ciążać 11 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 123 to watch for a while <oglądać #a while
okazały 133 imposing, grand
dziewięć|-dziesiąt|-y 46 ninetieth <dziewięćdziesiąt
s-|kojarzyć 15 to associate, to connect, to link; (się) to be associated, to make one think (of: z) <kojarzyć =kojarzyć ~ASP:pf
Osaka 178 Osaka
prze-|zięb|-ienie 4 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 93 catch, prey; loot <zdobyć
ściema 5 hoax, a load of rubbish (slang)
ss|-ak 55 mammal <ssać #|thing
innowac|-yjn|-ość 7 innovativeness <innowacyjny ~SFX:osc
kajak 18 kayak
po-|rad|-nia 37 clinic, advice centre <poradzić ~SFX:place
wół 609 ox
chłop|-czyk 486 little boy <chłopiec ~DIM:m #boy|little
laser|-owy 0 laser <laser ~ADJ:owy
taić 1096 to conceal
sołectwo 14 village district (the smallest unit of a commune) <sołtys
werdykt 9 verdict
smażyć 422 to fry =usmażyć
za-|czerpnąć 88 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
front|-owy 0 front; front-line <front ~ADJ:owy
szkół|-ka 1 nursery (for plants); small school <szkoła ~DIM:fn
wiking 196 Viking
od-|czuw|-alny 0 noticeable; (temperatura odczuwalna) what the temperature feels like <odczuwać ~ADJ:alny #(faded)|feel|-able
na-|ziem|-ny 0 ground (as in ground staff), terrestrial <ziemia ~ADJ:ny #on|earth
funkcjon|-alny 0 functional <funkcja ~INTL:alny
lufa 5 barrel (of a gun); a fail mark (school slang)
postul|-ować 12 to call for, to demand <postulat #demand|(verb)
czternaście 218 fourteen
epicki 6 epic
paraf|-ianin 146 parishioner <parafia #|one who
rebelia 2 rebellion
zwierz|-ąt|-ko 57 little animal <zwierzę ~DIM:fn
hitlerowski 6 Nazi, Hitler’s <Hitler
szach 298 check (in chess)
za-|wod|-owiec 107 professional <zawodowy ~SFX:agent
siedemnaście 218 seventeen
western 3 western (the film)
cyn|-izm 3 cynicism <cyniczny ~INTL:ista
parowy 0 steam
fascyn|-acja 2 fascination <fascynować ~INTL:cja
wapń 159 calcium
poc|-ić 977 (się) to sweat <pot =spocić #|(verb)
buddyjski 6 Buddhist <buddyzm
lajk 329 like (on social media)
transport|-er 526 troop carrier; pet carrier <transport #|thing that
fasada 33 façade, front
rutyna 5 routine
sekret|-ny 8 secret <sekret ~ADJ:ny
internat 9 boarding house (for pupils)
ostatecz|-n|-ość 7 last resort; extreme <ostateczny ~SFX:osc #the last
deport|-acja 2 deportation <deportować ~INTL:cja
sołtys 53 village head
sączyć 147 to sip; (się) to ooze
depozyt 9 deposit
telefon|-ia 2 telephony <telefon #|(noun)
ustaw|-o-|daw|-ca 44 legislator <ustawa ~CMP:compound #law||give
Mahomet 869 Muhammad
tu|byl|-ec 1110 native, local ~CMP:compound #here|be
trzy|-na-|-st|-y 78 thirteenth <trzynaście
szminka 1 lipstick
u-|cisz|-yć 15 to silence, quieten; (się) to quieten down <cisza =uciszać #make||(verb)
rozpraszać 11 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter <rozproszyć =rozproszyć
cykl|-iczny 0 recurring, held at regular intervals <cykl ~INTL:yczny
wiecz|-ysty 78 perpetual; (księga wieczysta) land register <wiek ~ADJ:aty
dziwacz|-ny 8 bizarre, odd <dziwak ~ADJ:ny #odd person
fura 28 cart; car, ride (slang)
Halina 5 a woman’s name
fejk 180 a fake (slang)
faraon 68 pharaoh
szczot|-eczka 1 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 166 to search (a place) <przeszukać =przeszukać ~ASP:ipf
reprezentac|-yjny 0 of the national team; stately, for show <reprezentacja ~INTL:yjny
żagiel 455 sail
u-|nie-|win|-n|-ić 41 to acquit, to clear <niewinny =uniewinniać ~VRB:ić #make|not|guilt
za-|rod|-ek 20 embryo; germ (of an idea) #(faded)|birth|thing
twitterowy 0 Twitter (as in Twitter post)
do-|słow|-ny 8 literal <słowo ~ADJ:ny #as far as
element|-arny 0 elementary, basic <element ~INTL:alny
podcast 86 podcast
za-|sr|-any 0 bloody, lousy (vulgar) <srać ~PART:ny #all over|shit|…-ed
o-|chrzc|-ić 572 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 51 to achieve, accomplish <działać #done
s-|tłumić 40 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
dojrzeć 149 to ripen, to mature; (dojrzę, dojrzy) to catch sight of =dojrzewać
miesięcz|-nik 18 monthly (magazine) <miesiąc ~SFX:nik
za-|ciekaw|-ić 40 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 173 to warm (something) up; (się) to warm up <grzać =rozgrzewać #starting
przemyt 9 smuggling <przemycić
masturb|-acja 2 masturbation <masturbować ~INTL:cja
w-|pierdalać 32 to scoff, to eat (vulgar); (się) to butt in, to barge in (vulgar) <wpierdolić =wpierdolić ~ASP:ipf
matryca 27 matrix, mould; sensor (of a camera)
final|-ista 36 finalist <finał ~INTL:ista
śliw|-ka 1 plum <śliwa ~DIM:fn
nie-|podleg|-ł|-ości|-owy 0 independence (as in independence movement) <niepodległość ~ADJ:owy
Wenus 1141 Venus
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 49 gracious, kind <łaska ~ADJ:aty #grace|full of …
z-|wiąz|-k|-owiec 524 trade unionist <związek ~SFX:agent
apka 1 app (informal) <aplikacja
siostrz|-eniec 161 nephew (a sister’s son) <siostra #sister|son of
z-|walić 52 to knock down; to put (the blame) on (informal); (się) to come crashing down, to collapse <walić =zwalać #down|topple
chrobry 170 brave (old-fashioned); (Bolesław Chrobry) Bolesław the Brave
do-|dat|-ni 58 positive, above zero <dodać #||(adjective)
sini|-ak 180 bruise <siny #blue|thing
u-|baw 3 a good laugh, great fun (informal) <ubawić ~NOM:zero #done|amuse
bez-|pod-|staw|-ny 0 groundless <podstawa ~ADJ:ny #without|under|make stand|(adjective)
u-|bol|-ewać 25 to regret deeply, to deplore (nad) <boleć #(faded)|ache
łoże 548 bed (literary)
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
płat 440 slice, flake, lobe
tłok 370 crowd, crush (tłoku); piston (tłoka)
nit|-ka 1 thread <nić ~DIM:fn
po-|dróż|-ny 205 traveller, passenger <podróż ~ADJ:ny
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
jedn|-ost|-k|-owy 0 individual, unit (as in unit price) <jednostka ~ADJ:owy
jebnąć 88 to hit, to whack (vulgar); to chuck (vulgar) <jebać
Grunwald 325 Grunwald (a village; the battle of 1410)
krąż|-enie 4 circulation <krążyć ~NOM:vn
bohater|-ski 6 heroic <bohater ~ADJ:ski
adres|-ować 63 to address <adres =zaadresować ~VRB:ować
sarkastyczny 0 sarcastic
stoczyć 15 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 212 sticking plaster; slice
chor|-ob|-owy 0 disease; (zwolnienie chorobowe) sick leave <choroba ~ADJ:owy
motocykl|-owy 0 motorcycle <motocykl ~ADJ:owy
porter 385 porter (dark beer)
sutek 20 nipple
pał|-eczka 1 chopstick; drumstick; baton <pałka ~DIM:fn
dystrybutor 42 petrol pump; dispenser; distributor (a company)
prowizja 2 commission (money)
ro|-ić 527 (się) to swarm, teem <rój #|(verb)
ginekolog 171 gynaecologist
Mediolan 103 Milan
ekstremista 36 extremist
kol|-ar|-stwo 14 cycling (as a sport) <kolarz ~SFX:stwo
bieg|-owy 0 running; cross-country (of skis) <bieg ~ADJ:owy
nie-|aktu|-alny 0 out of date, no longer valid <aktualny #not|act|(adjective)
za-|płon 3 ignition <zapłonąć #starting|burn
ser|-nik 18 cheesecake <ser ~SFX:nik
wy-|gasnąć 462 to expire; to die out <gasnąć =wygasać #to the end
Słowenia 39 Slovenia
polarny 0 polar
manna 5 (kasza manna) semolina; manna
toruń|-ski 6 of Toruń <Toruń ~ADJ:ski
kra 346 ice floe
do-|pływ 3 tributary; inflow, supply <dopłynąć ~NOM:zero
s-|chod|-owy 0 of stairs, stair- <schody ~ADJ:owy #down|go
za-|cof|-any 0 backward, behind the times <cofać ~PART:ny #behind|move back|…-ed
filharmonia 2 philharmonic, concert hall
proza 289 prose
chód 91 gait; walk; working order (na chodzie) <chodzić
Kaukaz 103 the Caucasus
mniema|-nie 4 opinion, belief (bookish) <mniemać ~NOM:vn
wszech|obec|-ny 0 omnipresent <obecny ~CMP:compound #all|present
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
Egipcj|-anin 146 Egyptian (a man) <Egipt ~SFX:inhab
struktur|-alny 0 structural <struktura ~INTL:alny
soja 204 soya
szczyt|-owy 0 peak, top <szczyt ~ADJ:owy
poważa|-nie 4 respect, esteem; (Z poważaniem) Yours sincerely <poważać ~NOM:vn
warunk|-owy 0 conditional <warunek ~ADJ:owy
szczepić 1076 to vaccinate; to graft (a plant); (się) to get vaccinated =zaszczepić
turbina 5 turbine
podważyć 15 to call into question, undermine; to prise up =podważać
katecheta 96 religion teacher
s-|prost|-owa|-nie 4 correction (in print) <sprostować ~NOM:vn #done|straight
przydomek 364 nickname, byname
od-|kup|-ienie 4 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
łopat|-ka 1 shoulder blade; small spade, spatula <łopata ~DIM:fn
jednakowy 0 identical, the same
powikłanie 4 complication
rośl|-in|-n|-ość 7 vegetation <roślinny ~SFX:osc #grow|(noun)|of …|-ness
sztafeta 21 relay (race)
bierzmowanie 4 confirmation (in the Catholic Church)
komik 16 comedian
między-|wojen|-ny 0 interwar <wojna ~ADJ:ny #between|war
kluska 1 dumpling, thick noodle
za-|opiek|-ować 277 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
irac|-ki 6 Iraqi <Irak ~ADJ:ski #Iraq
wy-|ciec 241 to leak out <ciec =wyciekać #out
kucyk 180 ponytail; pony
identyfikator 42 name badge, ID badge; identifier
krab 71 crab
łabędź 418 swan
super-|bohater 134 superhero <bohater #super|hero
patyk 18 stick, twig
błyskaw|-ica 27 flash of lightning <błyskać #|thing
mlecz|-ko 57 cleansing milk, lotion; (ptasie mleczko) chocolate-covered marshmallow <mleko ~DIM:fn
chwast 86 weed
siwy 0 grey (of hair)
macać 25 to feel, to touch (with the hands); to grope
miesza|-nina 5 mixture <mieszać #|(noun)
Maciek 867 a man’s name (short for Maciej) <Maciej
strop 3 ceiling (as part of a building)
refren 3 chorus, refrain
sobór 81 council (of the Church); Orthodox cathedral
u-|zależ|-n|-iać 23 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
za-|niecha|-ć 38 to give up, to abandon (GEN) (formal) #(faded)|leave
za-|pełn|-ić 41 to fill up <pełny =zapełniać ~VRB:ić #full
cement 9 cement
sekretariat 9 secretary’s office <sekretarz
po-|tocz|-ny 8 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
za-|szczepić 40 to vaccinate; to graft (a plant); (się) to get vaccinated <szczepić =szczepić ~ASP:pf
wy-|musz|-ony 19 forced, unnatural (a smile) <wymusić ~PART:ny
aparat|-ura 28 equipment, apparatus <aparat #apparatus|-ure
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 61 shipping, navigation <żeglować
sierść 7 fur, coat (of an animal)
przed-|wczes|-ny 143 premature <wczesny ~ADJ:ny #before|early
rzeszow|-ski 6 of Rzeszów <Rzeszów ~ADJ:ski
dolegliwość 7 ailment, complaint <dolegać
uran 3 uranium
komnata 21 chamber (in a castle)
do-|radz|-ać 118 to advise <doradzić =doradzić ~ASP:ipf #||keep …ing
zięć 620 son-in-law
granicz|-yć 335 to border (on: z) <granica #|(verb)
berliń|-ski 6 Berlin <Berlin ~ADJ:ski #Berlin
gałąz|-ka 1 twig <gałąź ~DIM:fn
koordynować 12 to coordinate =skoordynować
od-|blok|-ować 10 to unblock, to unlock <blokować =odblokowywać #un-
chomik 55 hamster
mów|-ca 44 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrow|-any 0 frustrated <sfrustrować ~PART:ny
dramaturg 171 playwright <dramat
po-|z-|bywać 315 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 4 humiliation <upokorzyć ~NOM:vn
do-|br|-any 0 well matched <dobrać ~PART:ny
kałuża 27 puddle
film|-owiec 107 film-maker <film ~SFX:agent
za-|strasz|-yć 15 to intimidate <straszyć =zastraszać #for keeps
chorąży 487 warrant officer; standard-bearer
do-|żywot|-ni 58 life (as in life sentence), lifelong #to the end|life|(adjective)
specyfikacja 2 specification
skorpion 71 scorpion
spółdziel|-czy 17 cooperative (of a bank, of housing) <spółdzielnia #|(adjective)
kurs|-ować 45 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 4 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 64 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
prost|-ota 21 simplicity <prosty
goty|-cki 6 Gothic <gotyk ~ADJ:ski
wy-|emigrować 62 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 58 previous, prior <przed #(faded)|before|(adjective)
psychiatria 2 psychiatry
wszel|-aki 6 all sorts of #all|of … kind
s-|tyk 13 contact, point of contact <stykać #together|touch
granat|-owy 0 navy blue <granat ~ADJ:owy #navy|of …
pawilon 3 pavilion; small shop building
puzzle 184 jigsaw puzzle
czek 13 cheque
rtęć 7 mercury (the metal)
Martyna 5 a woman’s name
techno 54 techno
wrog|-ość 7 hostility <wrogi ~SFX:osc
cyniczny 0 cynical
pręt 155 rod, bar
nad-|woz|-ie 79 bodywork (of a vehicle) <wóz #over|cart|(noun)
pupa 5 bottom, bum (informal)
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
gruczoł 48 gland
sporządzać 11 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 4 exhaustion <wyczerpać ~NOM:vn
tybet|-ański 6 Tibetan <Tybet ~ADJ:ski
bąk 55 bumblebee (informal); horsefly; spinning top
przerastać 80 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerosnąć
legislacyjny 0 legislative
notariusz 31 notary
spójn|-ość 7 coherence, cohesion <spójny ~SFX:osc
rodzynka 1 raisin
rekolekcje 184 retreat (days of prayer and sermons, mostly before Easter)
orać 937 to plough; to slave away (informal) =zaorać
wy-|cisz|-yć 15 to mute, to quieten; (się) to calm down <cichy =wyciszać ~VRB:ić #make
maj|-owy 0 May <maj ~ADJ:owy
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 61 gown, toga
aprobata 21 approval
raczyć 600 to deign, to be so kind (as to); to treat (somebody to: INS)
żer|-ować 45 to feed (of animals); to prey (on: na) <żer ~VRB:ować
pandemia 2 pandemic
zrzec 633 (się) to renounce, give up =zrzekać
kraniec 190 far end, edge
o-|gol|-ić 934 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 595 vice-chairman <przewodniczący #vice|chairman
lokacja 2 location; founding (of a medieval town)
ogóln|-o-|kraj|-owy 0 nationwide <kraj ~CMP:compound #general||country
poet|-ka 1 poet (a woman) <poeta ~SFX:fem
list|-ek 20 small leaf <liść ~DIM:m
mił|-ować 45 to love (bookish) <miły ~VRB:ować #dear
bard 235 bard, singer-songwriter
integralny 0 integral
nie-|dozwol|-ony 19 forbidden, prohibited <dozwolony ~ADJ:neg
wy-|mord|-ować 10 to murder, to slaughter (all of them) <mordować #to the end
diler 26 dealer (of drugs, cars)
tik 13 tic
eksplodować 126 to explode
barok|-owy 0 baroque <barok ~ADJ:owy
szal|-ik 18 scarf <szal ~DIM:m
chłop|-ski 6 peasant’s; (na chłopski rozum) using common sense <chłop ~ADJ:ski
kadr|-owy 0 personnel, staff <kadra ~ADJ:owy
nie-|norm|-alny 0 abnormal; mad (informal) <normalny ~ADJ:neg
łyk 13 sip, gulp <łykać
ballada 33 ballad
uniwersum 65 universe (of a film, of a series of books)
Meksyk|-anin 233 Mexican (a man) <Meksyk ~SFX:inhab
od-|wod|-nić 41 to dehydrate; to drain; (się) to get dehydrated <woda =odwadniać #away|water
u-|ciek|-inier 26 fugitive, runaway <uciekać #away|run|one who
strych 89 attic, loft
dziewicz|-y 17 virgin, untouched <dziewica #virgin
konwent 9 convention
triumf 3 triumph
nisza 27 niche
chemikalia 249 chemicals <chemia
nie-|moż|-n|-ość 7 impossibility, inability <możność ~SFX:osc #not|can
wyluzować 10 to chill out (informal)
klamka 1 door handle
nie-|zdolny 0 unable, incapable (of: do) <zdolny ~ADJ:neg
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
u-|staw|-owy 0 statutory <ustawa ~ADJ:owy
trawić 169 to digest =strawić
kasować 63 to validate (a ticket); to delete =skasować
podleg|-ły 50 subordinate <podlegać #|…-ed
z-|wiąz|-k|-owy 0 trade-union; (kraj związkowy) federal state (of Germany, Austria) <związek ~ADJ:owy
liturg|-iczny 0 liturgical <liturgia ~INTL:yczny
aktyw|-acja 2 activation <aktywować ~INTL:cja #active
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
negować 12 to deny, to negate =zanegować
wy-|łącz|-n|-ość 7 exclusive rights, exclusivity <wyłączny ~SFX:osc
do-|pełn|-ić 41 to complete, to top up; to fulfil (GEN) (formal) <pełny =dopełniać ~VRB:ić #to the end
konklawe 54 conclave (to elect a pope)
eksperyment|-ować 160 to experiment <eksperyment ~VRB:ować
bełkot 9 gibberish
pal|-iw|-owy 0 fuel <paliwo ~ADJ:owy
wodza 189 command (pod wodzą: led by); (mostly plural) rein (na wodzy: in check)
konserwator 26 conservator (of monuments); maintenance man
klif 3 cliff
pchnąć 88 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
nowatorski 6 innovative, pioneering
żarc|-ik 13 little joke <żart ~DIM:m
nie-|pełny 0 incomplete <pełny ~ADJ:neg
domino 14 dominoes
cenzur|-ować 70 to censor <cenzura =ocenzurować ~VRB:ować
od-|izolować 10 to isolate <izolować =izolować #away
wileń|-ski 6 of Vilnius <Wilno ~ADJ:ski
filipiń|-ski 6 Filipino <Filipiny ~ADJ:ski
orl|-ik 55 spotted eagle; (Orlik) public sports pitch <orzeł ~DIM:m #eagle
nieprzewidywalny 0 unpredictable <przewidywać
wrzeszczeć 144 to yell, scream =wrzasnąć
jedn|-oczyć 147 to unite, to unify; (się) to unite, to join forces =zjednoczyć #one
od-|dział|-ywać 310 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
audyt 9 audit
s-|kusić 570 to tempt <kusić =kusić ~ASP:pf
astma 5 asthma
wrzeć 1168 to boil; to seethe
po-|walić 52 to knock down, to floor <walić =powalać #down|topple
od-|żyw|-iać 11 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf #||keep …ing
nie-|moralny 0 immoral <moralny ~ADJ:neg
prost|-o-|kąt|-ny 0 rectangular; right-angled (of a triangle) <prostokąt ~ADJ:ny
wesz 1142 louse
za-|ładować 10 to load <ładować =ładować #full
euro|poseł 520 member of the European Parliament <poseł ~CMP:compound #European|member of parliament
od-|puszczać 25 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wy-|wód 91 argument, line of reasoning <wywodzić #out|lead
wilgoć 313 damp, moisture
dręczyć 98 to torment, haunt
esencja 2 essence; very strong tea (to be diluted)
automatyzacja 2 automation <automat
Lizbona 105 Lisbon
wiatr|-owy 0 wind (as in wind power) <wiatr ~ADJ:owy
Zeus 215 Zeus
kontr-|wywiad 35 counter-intelligence <wywiad ~NPFX:degree #against|intelligence service
meteoryt 9 meteorite
radi|-o-|wóz 191 police car <radio ~CMP:compound #radio||vehicle
s-|pieprz|-yć 111 to mess up, to botch (crude); to run off (crude) <pieprzyć =spieprzać #done
majonez 3 mayonnaise
konspiracja 2 underground resistance; conspiracy
u-|dogodn|-ienie 4 amenity, convenience <dogodny #make||(noun)
zbroj|-eni|-owy 0 arms (as in arms industry) <zbrojenie ~ADJ:owy
szach|-owy 0 chess <szachy ~ADJ:owy
traktor 42 tractor
nie-|po-|wtarz|-alny 0 unique, one-off <powtarzać #not|(faded)|repeat|-able
konwencjon|-alny 0 conventional <konwencja ~INTL:alny
od-|szukać 38 to find, to track down <szukać #(faded)
prze-|sadz|-ony 19 exaggerated <przesadzić ~PART:ny
pryszcz 56 spot, pimple
roz-|mieścić 106 to place, distribute <mieścić =rozmieszczać #around|place
wod|-ór 81 hydrogen <woda #water|(short for ród, birth)
w-|dech 89 breath in <wdychać ~NOM:zero
cylinder 212 cylinder; top hat
karczma 803 inn
okol|-iczn|-ości|-owy 0 commemorative, for a special occasion <okoliczność ~ADJ:owy
namiętn|-ość 7 passion <namiętny ~SFX:osc
promotor 26 supervisor (of a thesis); promoter
katowic|-ki 6 of Katowice <Katowice ~ADJ:ski
po-|top 3 flood, deluge <topić #(faded)|sink
pieniąż|-ek 407 (pieniążki) money (affectionate) <pieniądz ~DIM:m
ciąg|-ł|-ość 7 continuity <ciągły ~SFX:osc
portfolio 54 portfolio
Kirgistan 103 Kyrgyzstan
inwentarz 56 inventory; livestock
mesjasz 421 messiah
u-|sług|-owy 0 service (as in service sector) <usługa ~ADJ:owy
s-|puśc|-izna 113 legacy, heritage <spuścić #down|let|(noun)
limit|-ować 70 to limit, to restrict <limit ~VRB:ować
pisowiec 107 supporter of the party PiS (informal)
zwyciężać 23 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
po-|rozumieć 990 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
parking|-owy 0 parking <parking ~ADJ:owy
schizofrenia 2 schizophrenia
mus 3 mousse; (informal) a must, something you have to do
sabotaż 85 sabotage
kwalifikować 12 to qualify, to classify =zakwalifikować
artefakt 9 artefact
loża 857 box (in a theatre); (masonic) lodge
eksponat 9 exhibit
pornograf|-iczny 0 pornographic <pornografia ~INTL:yczny
drapież|-nik 55 predator <drapieżny ~SFX:nik
Kolorado 138 Colorado
dom|-ostwo 14 homestead, house <dom ~SFX:stwo
weekend|-owy 0 weekend <weekend ~ADJ:owy
kurtyna 5 curtain (in a theatre)
wyż|-yna 5 upland <wysoki #high|land
na-|byw|-ca 44 buyer <nabywać ~SFX:agent
komuch 496 commie (contemptuous) <komunista
zderz|-ak 18 bumper <zderzyć #|thing
klata 21 chest (informal) <klatka
intryg|-ować 135 to intrigue, to puzzle; to scheme <intryga =zaintrygować ~VRB:ować
anatomia 2 anatomy
roz-|biór|-ka 1 demolition <rozebrać ~NOM:ek
s-|twór|-ca 44 creator; (Stwórca) the Creator <stworzyć ~SFX:agent #(faded)|create
wy-|gnać 38 to banish, drive out <gnać =wyganiać #|drive, chase
mas|-ywny 8 massive, solid <masa ~INTL:alny
zrzeszenie 4 association
po-|wiel|-ać 11 to duplicate, to copy <powielić =powielić ~ASP:ipf #make|many|(verb)
urojenie 4 delusion
dat|-ować 70 to date (a letter, a find); (się) to date (from a time) <data ~VRB:ować
o-|dzi|-eż|-owy 0 clothing, clothes <odzież ~ADJ:owy
wz-|macni|-acz 56 amplifier <wzmacniać ~SFX:tool
grunt|-owy 0 ground, land; (droga gruntowa) dirt road <grunt ~ADJ:owy
wachl|-arz 56 fan (held in the hand); range <wachlować #fan|thing that
s-|przymierz|-eniec 161 ally <przymierze #together|covenant
ze-|spol|-ić 316 to join, to unite =zespalać #together|common|(verb)
namiar 30 (mostly plural, namiary) contact details, where to find somebody (informal)
obojętn|-ość 7 indifference <obojętny ~SFX:osc
Słowak 16 a Slovak
asyst|-ent|-ka 1 assistant (a woman) <asystent ~SFX:fem
na-|dążać 25 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
global|-izacja 2 globalisation <globalny ~INTL:cja #global
od-|wdzięcz|-yć 109 (się) to repay, to return a kindness (to: DAT) <wdzięczny =odwdzięczać #back|thanks|(verb)
barbarzyńca 44 barbarian
komunik|-ator 42 messaging app <komunikować #|thing that
rekreacja 2 recreation
korepetycje 184 private lessons, tutoring
pod-|opiecz|-ny 205 person in one’s care <opieka ~ADJ:ny #under
prymas 53 primate (the head bishop)
latarka 1 torch, flashlight
najeźdźca 44 invader
z-|równ|-ać 38 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
tost 1101 toast, toasted sandwich
plemien|-ny 0 tribal <plemię ~ADJ:ny #tribe
nie-|wy-|ob-|raż|-alny 0 unimaginable <wyobrażać ~ADJ:neg #not|out|all around|strike|-able
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 46 sixtieth <sześćdziesiąt
stacjonować 45 to be stationed
marok|-ański 6 Moroccan <Maroko ~ADJ:ski
u-|podoba|-nie 4 liking, fondness (for: do) <upodobać ~NOM:vn
sejf 3 safe
paw 347 peacock
idiot|-yzm 3 idiocy <idiota ~INTL:ista
kondolencje 184 condolences
po-|w-|sta|-ń|-czy 17 insurgents’, of the uprising <powstaniec #||||(adjective)
malow|-idło 115 painting (on a wall) <malować #paint|thing
inaugur|-acja 2 inauguration, opening <inaugurować ~INTL:cja
błysk 13 flash
kleszcz 216 tick (the insect)
na-|rad|-a 33 meeting, conference (to decide something) <naradzić ~NOM:zero #(faded)|advice
wy-|promować 10 to promote <promować =promować ~ASP:pf
dęb|-owy 0 oak <dąb ~ADJ:owy
nowela 87 short story
rezonans 186 resonance; (rezonans magnetyczny) MRI scan
kondygnacja 2 storey
przy-|taczać 47 to quote, to cite <przytoczyć =przytoczyć ~ASP:ipf
nie-|daleki 6 near, not far off <daleki ~ADJ:neg
nie-|u-|da|-cznik 16 loser, failure (a person) (informal) ~SFX:nik #not|managing it|give|the … one
respekt|-ować 12 to respect, to abide by <respekt ~VRB:ować
fobia 2 phobia
wesel|-ny 0 wedding <wesele ~ADJ:ny
roz-|baw|-ić 40 to amuse, make laugh <bawić =rozbawiać #starting
rur|-o-|ciąg 13 pipeline <rura ~CMP:compound #pipe||pull
wiedź|-ma 5 witch <wiedzieć #know|(noun)
adoracja 2 adoration
na-|bór 81 recruitment, intake <nabrać ~NOM:zero
po-|miar|-owy 0 measuring <pomiar ~ADJ:owy
pszenica 27 wheat
za-|ci|-ęty 140 fierce (a fight); stubborn; jammed (a lock) <zaciąć ~PART:ny
rewelac|-yjny 0 brilliant, sensational <rewelacja ~INTL:yjny #revelation|of the …
gałka 1 knob; scoop (of ice cream)
w-|leźć 627 to climb in, get in (informal) <leźć =włazić #in
remont|-owy 0 repair, renovation <remont ~ADJ:owy
pod-|po-|wiedzieć 978 to prompt, to suggest <powiedzieć =podpowiadać #secretly
białowieski 6 (Puszcza Białowieska) Białowieża Forest
koniunktura 28 economic situation, boom
liczeb|-n|-ość 7 numbers, size (of a group) <liczebny ~SFX:osc #number|of …|-ness
wy-|rzec 633 to utter (literary); (się) to renounce, to give up, to disown (GEN) <rzec =wyrzekać #out
wy-|po-|czyn|-k|-owy 0 holiday, leisure <wypoczynek ~ADJ:owy
zadowalać 23 to satisfy, to please; (się) to make do, to content oneself (with: INS) <zadowolić =zadowolić
łagodz|-ić 332 to soothe, ease <łagodny =złagodzić ~VRB:ić
Malbork 199 Malbork (the town with the great castle)
magnes 3 magnet
żuraw 347 crane (the bird, and the machine)
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
s-|paraliżować 10 to paralyse <paraliżować =paraliżować #done
o-|strzeg|-awczy 17 warning <ostrzegać #(faded)|guard|(adjective)
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
drob|-iazg 13 trifle, little thing <drobny #small
modyfikować 12 to modify =zmodyfikować
Chorwat 34 Croat <Chorwacja
zaokrąglić 1196 to round (up, down); to round off <okrągły =zaokrąglać
antyczny 0 ancient; antique
oprawca 44 torturer, tormentor
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 297 clear chicken soup
o-|chraniać 11 to guard, to protect <ochronić =ochronić ~ASP:ipf
skorupa 5 shell, crust
nos|-iciel 82 carrier (of a virus) <nosić ~SFX:agent
feministyczny 0 feminist <feminizm
za-|tonąć 185 to sink, to go down <tonąć =tonąć #(faded)|sink
po-|mysł|-owy 49 inventive, ingenious <pomysł ~ADJ:owy
baseball 472 baseball
wyzysk 13 exploitation <wyzyskać
synod 35 synod
trzysta 500 three hundred
słuszn|-ość 7 being right, rightness <słuszny ~SFX:osc
za-|przyjaźn|-ić 41 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
kinematografia 2 cinema, film-making
poz|-ować 12 to pose <poza² #pose|(verb)
pakistań|-ski 6 Pakistani <Pakistan ~ADJ:ski
kapłań|-ski 6 priestly <kapłan ~ADJ:ski
zakaźny 0 infectious
akcjonariusz 31 shareholder <akcja
bachor 128 brat (contemptuous)
wy-|bieg 13 catwalk; run, paddock (for animals) <wybiec #out|run
noś|-ny 8 load-bearing; catchy <nosić ~ADJ:ny
chem|-ik 16 chemist <chemia #chemistry|one who
dyskretny 8 discreet
wy-|bacz|-enie 4 forgiveness <wybaczyć ~NOM:vn
aneks 3 annex (to a contract); (aneks kuchenny) kitchenette
obuwie 79 footwear
usterka 1 fault, defect
s-|pód|-nicz|-ka 1 (short) skirt <spódnica ~DIM:fn
roz-|po-|wszech|-nić 41 to spread, to popularise, to distribute <powszechny =rozpowszechniać #to many|over|all|make
geneza 5 origin, genesis
po-|ćwiczyć 64 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
watykań|-ski 6 Vatican <Watykan ~ADJ:ski
tłumacz|-ka 1 translator, interpreter (woman) <tłumacz ~SFX:fem
pęcherz 56 bladder; blister
szabla 307 sabre
gwara 28 dialect
perfekcja 2 perfection
adrenalina 5 adrenaline
ob-|służ|-yć 15 to serve (customers); (się) to serve oneself, to help oneself <służyć =obsługiwać #all around
otchłań 121 abyss
molo 503 pier
teść 620 father-in-law
parapet 9 windowsill
kawaler|-ski 6 bachelor’s; (wieczór kawalerski) stag night <kawaler ~ADJ:ski
u-|po-|wszech|-niać 11 to spread, to make widely known; (się) to become common <upowszechnić =upowszechnić ~ASP:ipf #|||keep …ing
grunt|-owny 8 thorough <grunt ~ADJ:ny
jen 71 yen
prze-|powied|-nia 37 prophecy, prediction <przepowiedzieć #beforehand|tell|(noun)
plansza 27 board (for a game); chart
zwierz 208 beast, wild animal; game
pogań|-ski 6 pagan <poganin ~ADJ:ski #pagan
barier|-ka 1 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wosk 13 wax
wibracja 2 vibration
zwierz|-yna 5 game (wild animals) <zwierzę #|(noun)
aktyw|-a 249 assets <aktywny #active
ziele 1224 herb
oaza 5 oasis
bestseller 324 bestseller
ostoja 204 mainstay, refuge
czel|-n|-ość 7 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
karaoke 54 karaoke
reggae 54 reggae
zdezorientowany 0 confused, disoriented
prze-|ciąż|-yć 15 to overload =przeciążać #too much|weight|(verb)
opozycjon|-ista 36 member of the opposition <opozycja ~INTL:ista
wy-|mar|-ły 50 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
Ren 103 the Rhine
pal|-acz 31 smoker <palić ~SFX:agent
testosteron 3 testosterone
wyłaniać 11 to select; (się) to emerge =wyłonić
s-|późn|-iać 23 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf #||keep …ing
zł|-oś|-liw|-ość 7 malice, spite; spiteful remark <złośliwy ~SFX:osc
anarch|-ista 36 anarchist <anarchia ~INTL:ista
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 4 distinction <rozróżnić ~NOM:vn
kuracja 2 course of treatment
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
edukować 12 to educate
waza 5 soup tureen; large ornamental vase, urn (for flowers: wazon)
ob-|wod|-owy 0 district; peripheral <obwód ~ADJ:owy
żywioł 48 element (fire, water …); someone’s element
papier|-ek 20 piece of paper, sweet wrapper <papier ~DIM:m
pędzel 162 paintbrush
po-|most 86 jetty, landing stage <most #over|bridge
zadość|uczyn|-ienie 4 compensation, redress <zadośćuczynić ~NOM:vn
rozbieżn|-ość 7 discrepancy <rozbieżny ~SFX:osc
profesja 2 profession
wy-|świetl|-acz 56 display, screen <wyświetlać ~SFX:tool
dogodny 8 convenient, suitable
krzyż|-ówka 1 crossword; crossroads; cross (between breeds) <krzyż #cross
słupski 6 of Słupsk (a city)
łykać 25 to gulp, swallow =łyknąć
kłam|-liwy 0 lying, untrue <kłamać ~ADJ:liwy
heteroseksualny 0 heterosexual
percepcja 2 perception
kłoda 114 log
wod|-o-|ciąg|-owy 0 water supply, water (pipe) <wodociąg ~ADJ:owy
szejk 196 sheikh
nie-|za-|wod|-ny 0 reliable, unfailing <zawieść #not|astray|lead|-able
różnoraki 6 various, manifold <różny
ustroj|-owy 0 of the political system; (płyny ustrojowe) bodily fluids <ustrój ~ADJ:owy
atrybut 9 attribute
skarb|-iec 108 vault, treasury <skarb #treasure|place
imperator 26 emperor (of ancient Rome, of Russia)
u-|mówi|-ony 19 having an appointment; arranged, agreed <umówić ~PART:ny
królicz|-ek 112 bunny, little rabbit <królik ~DIM:m #rabbit|little
obfity 140 abundant, plentiful
archeolog 375 archaeologist
prze-|jrz|-yst|-ość 7 transparency, clarity <przejrzysty ~SFX:osc
dmuchać 11 to blow =dmuchnąć
życz|-liwy 49 kind, well-meaning <życzyć ~ADJ:liwy
hormon|-alny 0 hormonal <hormon ~INTL:alny
gród 91 stronghold, fortified town (long ago)
legion|-ista 36 legionary <legion ~INTL:ista
krocz|-yć 147 to stride <krok #|(verb)
żyw|-ienie 4 feeding, nutrition <żywić ~NOM:vn
katyński 6 Katyn (as in the Katyn massacre)
wz-|móc 1182 to intensify, to heighten; (się) to grow stronger (of wind) <móc =wzmagać #up
kometa 21 comet
nud|-y 84 boredom, a bore <nuda
jurysdykcja 2 jurisdiction
premedytacja 2 premeditation
geolog|-iczny 0 geological <geologia ~INTL:yczny
bilion 73 trillion (a million million)
mę|-sk|-ość 7 manliness, manhood <męski ~SFX:osc
krypta 21 crypt
pian|-ka 1 foam; marshmallow <piana ~DIM:fn
golf|-owy 0 golf <golf ~ADJ:owy
Wieliczka 178 Wieliczka (the town with the salt mine)
za-|urocz|-yć 15 to enchant, charm <urok #done|charm|(verb)
skromn|-ość 7 modesty <skromny ~SFX:osc
akc|-yjny 0 share; (spółka akcyjna) joint-stock company <akcja ~INTL:yjny #share|of the …
pomp|-ka 1 (bicycle) pump; press-up <pompa ~DIM:fn
talib 68 Taliban fighter
z-|nie-|chęc|-ać 23 to discourage; (się) to lose heart <zniechęcić =zniechęcić ~ASP:ipf #make|not|willingness|keep …ing
wdzięk 13 charm, grace
uplasować 90 to place; (się) to finish, to be placed (first, second)
wy-|odrębn|-ić 41 to separate out, distinguish <odrębny ~VRB:ić #out
tarcz|-yca 27 thyroid <tarcza #shield|thing
komplikować 102 to complicate; (się) to get complicated =skomplikować
głaz 3 boulder
śmietan|-ka 1 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
wy-|szukać 38 to find, to look up <szukać =wyszukiwać #out
o-|siedl|-owy 0 local, of the housing estate <osiedle ~ADJ:owy
implant 9 implant
curry 54 curry
gestapo 54 Gestapo
Portoryko 138 Puerto Rico
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
styl|-owy 0 stylish <styl ~ADJ:owy
brater|-stwo 14 brotherhood <brat ~SFX:stwo
trzon 3 shaft; core
s-|powoln|-ieć 149 to slow down, to become slower <powolny #done|slow|become
list|-o-|pad|-owy 0 November <listopad ~ADJ:owy
wielbłąd 265 camel
demonstrować 12 to demonstrate =zademonstrować
boż|-o-|narodzeni|-owy 0 Christmas ~CMP:compound #God’s||birth
sofa 5 sofa, couch
podziać 979 to mislay; (się) to get to, to vanish =podziewać
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
Nil 168 the Nile
ingerować 45 to interfere, to intervene
po-|sług|-a 61 service to others, ministry (bookish) <posłużyć #(faded)|serve
bigos 3 hunter’s stew (of cabbage and meat)
konwersja 2 conversion
roz-|pierdolić 164 to smash up, to wreck (vulgar) <pierdolić =rozpierdalać #apart
indiań|-ski 6 Native American, Indian (some find the word offensive now) <Indianin ~ADJ:ski #Native American
szlache|-cki 6 noble, of the gentry <szlachta ~ADJ:ski #the gentry|of …
transport|-ować 12 to transport <transport =przetransportować ~VRB:ować
leś|-nik 16 forester <las ~SFX:nik
kolekcjon|-er 26 collector <kolekcja #|one who
Sycylia 39 Sicily
weryfikować 12 to verify =zweryfikować
lekk|-o-|atlet|-yczny 0 athletics, track-and-field <lekkoatleta ~INTL:yczny
życz|-liw|-ość 7 kindness, goodwill <życzliwy ~SFX:osc
elastyczn|-ość 7 flexibility <elastyczny ~SFX:osc
Florencja 39 Florence
erekcja 2 erection
kuna 5 marten; kuna (the old Croatian money)
replika 24 replica; reply (in a debate)
harcer|-ski 6 scout <harcerz ~ADJ:ski
genet|-yka 24 genetics <gen ~INTL:yka
logistyka 24 logistics
szyfr 30 code, cipher
typ|-ek 148 shady character (informal) <typ #|one who
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
po-|mieszać 38 to mix up, to muddle; to stir; (się) to get mixed up <mieszać #done
ofiar|-ny 8 self-sacrificing; sacrificial <ofiara ~ADJ:ny #sacrifice
Saturn 419 Saturn
pod-|woz|-ie 79 chassis, undercarriage <wóz #under|cart|(noun)
rozkosz 93 delight, bliss
peruka 24 wig
gryf 71 griffin; neck (of a guitar, a violin)
drzew|-ny 0 wood, tree <drzewo ~ADJ:ny
czekolad|-ka 1 chocolate (one of a box) <czekolada ~DIM:fn
po-|dwo|-ić 152 to double; (się) to double <dwoje =podwajać #make|two|(verb)
politolog 171 political scientist
aluzja 2 allusion, hint
anonim|-ow|-ość 7 anonymity <anonimowy ~SFX:osc
rodzi|-ciel|-ski 6 parental <rodziciel ~ADJ:ski #give birth|one who|of …
swędzieć 424 to itch
kwiat|-owy 0 flower, floral <kwiat ~ADJ:owy
hacz|-yk 18 (small) hook; catch, snag <hak ~DIM:m
u-|chwyt 9 handle, grip <uchwycić #(faded)|grasp
funkcjon|-aln|-ość 7 functionality <funkcjonalny ~SFX:osc
Bożena 5 a woman’s name
transmitować 12 to broadcast, to transmit
debiutancki 6 debut <debiut
rycer|-ski 6 knightly; chivalrous <rycerz ~ADJ:ski
plem|-nik 18 sperm cell <plemię ~SFX:nik #offspring|the … one
marszałkowski 6 marshal’s; (urząd marszałkowski) provincial government office <marszałek
biur|-owiec 660 office block <biuro
łaźnia 37 public baths
automat|-yka 24 automation, control engineering <automat ~INTL:yka #automatic machine|-ics
dług|-o-|let|-ni 58 long-standing, of many years <długi ~CMP:compound #long||year
kajdanki 137 handcuffs
filiżanka 1 cup (for tea, coffee)
tyran 53 tyrant
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny #without|law
stu|dni|-ówka 1 school ball (100 days before the final exams) <sto ~CMP:compound #hundred|days
inicjał 48 initial (letter)
widły 1151 pitchfork
pasza 27 fodder, animal feed
mobiln|-ość 7 mobility <mobilny ~SFX:osc
graffiti 54 graffiti
kombi 54 estate car
radykał 203 radical, extremist <radykalny
współ-|udział 48 complicity, participation <udział #together|share
stówa 5 a hundred (informal), a hundred-zloty note <sto
s-|por|-ny 0 disputed, contentious <spór ~ADJ:ny
farmaceuta 96 pharmacist
żył|-ka 1 fishing line; small vein <żyła ~DIM:fn
zaułek 20 back street; (ślepy zaułek) dead end
krzyw|-a 158 curve <krzywy
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
łow|-iec|-ki 6 hunting <łowca ~ADJ:ski #hunt|one who
star|-uszka 1 old lady <stary ~DIM:pet #old|little
dekorac|-yjny 0 decorative <dekoracja ~INTL:yjny
orędzie 79 address (to the nation), message
nie-|odpowiedz|-ialny 0 irresponsible <odpowiedzialny #not|answer|-able
stromy 0 steep
oszczędn|-ości|-owy 0 savings (as in savings account) <oszczędność ~ADJ:owy
kadet 34 cadet
skan|-er 42 scanner <skanować #|thing that
skarb|-nik 16 treasurer <skarb ~SFX:nik
teolog|-iczny 0 theological <teologia ~INTL:yczny
kaszub|-ski 6 Kashubian <Kaszuby ~ADJ:ski
ws-|trząs|-nąć 188 to shake, to shock <trząść =wstrząsać #||(verb)
konkurenc|-yjn|-ość 7 competitiveness <konkurencyjny ~SFX:osc
u-|pad|-ł|-ość 7 bankruptcy <upadły ~SFX:osc #down|fall
szczotka 1 brush
bydgo|-ski 6 of Bydgoszcz <Bydgoszcz ~ADJ:ski #Bydgoszcz|of …
bez-|sil|-ny 8 powerless, helpless <siła ~ADJ:ny
wiadukt 9 flyover, viaduct
kwadrans 845 quarter of an hour
kapituła 125 chapter (of a cathedral); jury (of an award)
modem 3 modem
aura 28 aura; weather
farsa 5 farce
inżynier|-ski 6 engineering <inżynier ~ADJ:ski
drzem|-ka 1 nap <drzemać ~NOM:ek
wiśnia 37 (sour) cherry, cherry tree
po-|szuk|-iw|-acz 31 seeker, prospector <poszukiwać #done|look for|keep …ing|one who
konstruktywny 0 constructive
optymal|-izacja 2 optimisation <optymalny ~INTL:cja #optimal
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
broszura 28 brochure
konstruktor 26 designer, engineer (of machines)
nie-|z-|god|-n|-ość 7 discrepancy, incompatibility <niezgodny ~SFX:osc
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 11 to deprive (of something) <pozbawić =pozbawić
komedi|-owy 0 comedy <komedia ~ADJ:owy
analogowy 0 analogue
akcesorium 65 accessory
praw|-ko 57 driving licence (informal) <prawo ~DIM:fn
od-|pierdolić 174 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <pierdolić =odpierdalać #off
kreda 33 chalk
nad-|przyrodz|-ony 19 supernatural #beyond|nature|(adjective)
u-|moc|-n|-ienie 4 strengthening; (umocnienia) fortifications <umocnić ~NOM:vn
koncesja 2 licence, concession
analit|-yczny 0 analytical <analiza #analysis|-ic
klasyfikować 12 to classify =sklasyfikować
piętr|-owy 0 two-storey, multi-storey; (łóżko piętrowe) bunk bed <piętro ~ADJ:owy
zaległy 50 overdue
sosn|-owy 0 pine <sosna ~ADJ:owy
szac|-unk|-owy 0 estimated, approximate <szacunek ~ADJ:owy
miedzi|-any 0 copper <miedź #|(adjective)
konstruować 63 to construct =skonstruować
ze-|mścić 1219 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 80 to astonish =zdumieć
wy-|ginię|-cie 43 extinction <wyginąć ~NOM:vn
sęk 18 knot (in wood); snag
link|-ować 63 to link (to: do) <link ~VRB:ować
aromat 9 aroma
odkryw|-ca 44 explorer, discoverer <odkrywać ~SFX:agent
szef|-ostwo 14 the bosses, management <szef ~SFX:stwo
podeszły 50 advanced (podeszły wiek: old age)
gromada 33 group, bunch
łosoś 546 salmon
z-|wierzch|-nik 16 superior, head <wierzch ~SFX:nik #(faded)|top
przed-|ostatni 58 last but one <ostatni #before|last
medyk 16 medic; medical student
papuga 61 parrot
za-|płod|-n|-ienie 4 fertilisation <zapłodnić ~NOM:vn
koszary 95 barracks
u-|doskonal|-ić 52 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 110 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 635 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
sieroc|-iniec 190 orphanage (old-fashioned) <sierota #orphan|place
zoologiczny 0 zoological
Kolumb 215 Columbus
samuraj 1036 samurai
poprzecz|-ka 1 crossbar <poprzeczny #|thing
pod-|dasz|-e 100 attic, loft <dach #under|roof
pasztet 9 pâté
pokuta 21 penance
fetysz 85 fetish
kuria 2 bishop’s offices, curia
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 7 providence
klient|-ka 1 customer (a woman) <klient ~SFX:fem
rozpoznaw|-czy 17 reconnaissance; (znak rozpoznawczy) hallmark <rozpoznawać #|(adjective)
rzeź|-b|-iarz 31 sculptor <rzeźba ~SFX:arz
grodz|-ki 6 town, municipal (as in municipal court) <gród ~ADJ:ski
pojmać 38 to capture, to seize (bookish)
kapsuła 125 capsule, pod
wyjawić 40 to reveal, disclose =wyjawiać
gimnazjalista 36 lower secondary-school pupil <gimnazjum
lilia 2 lily
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
na-|tar|-cie 43 attack, charge <natrzeć ~NOM:vn
przeciw-|stawiać 11 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
ogn|-isty 130 fiery <ogień ~ADJ:aty
niepokalany 0 immaculate
gnić 525 to rot =zgnić
thriller 42 thriller
dominikanin 233 Dominican (friar)
włócznia 37 spear
astronom 68 astronomer
przyrodni 58 half-, step- (of a brother or sister)
licz|-b|-owy 0 numerical <liczba ~ADJ:owy
astronom|-iczny 0 astronomical <astronomia ~INTL:yczny
elektroda 33 electrode
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 49 terrible, dreadful <straszyć #frighten|given to …
na-|sil|-ać 23 to intensify; (się) to grow stronger, to get worse <nasilić =nasilić ~ASP:ipf #||keep …ing
roz-|pal|-ić 52 to light (a fire) <palić =rozpalać #starting
inkwizycja 2 the Inquisition
współ-|dział|-ać 23 to work together, to act together <działać #together|act|(verb)
wy-|równ|-ywać 110 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 14 fishing, fishery <ryba ~CMP:compound #fish||catch
kurort 9 holiday resort, spa
walny 0 general (of a meeting)
mundur|-owy 0 uniformed <mundur ~ADJ:owy
najem 559 renting, tenancy
wyzwalać 11 to liberate, to free, to release <wyzwolić =wyzwolić
kołek 20 peg, stake
piekiel|-ny 0 hellish, infernal <piekło ~ADJ:ny
leń 510 lazy person
po-|lep|-sz|-enie 4 improvement <polepszyć ~NOM:vn
paraliż 74 paralysis
pożyczać 11 to lend; to borrow (from: od) <pożyczyć =pożyczyć
nie-|o-|siąg|-alny 0 unattainable, unreachable <osiągalny ~ADJ:neg
skrzydł|-owy 0 wing; (as a noun) winger <skrzydło ~ADJ:owy
archidiecezja 2 archdiocese <diecezja
po-|boż|-ny 8 pious, devout <bóg ~ADJ:ny #after|God
fanatyzm 3 fanaticism <fanatyk
beret 9 beret
konsorcjum 65 consortium
trąb|-ka 1 trumpet <trąba ~DIM:fn
foka 24 seal (animal)
klaun 213 clown
s-|kład|-ować 70 to store, to stockpile <skład ~VRB:ować
zbroj|-enie 4 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
za-|baw|-ić 176 to entertain; to stay (for a time); (się) to have fun, to have a good time <bawić =zabawiać #(faded)
Niem|-ka 1 German (woman) <Niemiec ~SFX:fem
na-|wróc|-enie 4 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 4 condition, conditioning <uwarunkować ~NOM:vn
kapelan 53 chaplain
brzydzić 483 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
baz|-owy 0 base, basic <baza ~ADJ:owy
w-|ciel|-ać 11 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf #||keep …ing
antysemi|-cki 6 anti-Semitic <antysemita ~ADJ:ski
należ|-ny 0 due, owed <należeć ~ADJ:ny
rewolucjon|-ista 36 revolutionary <rewolucja ~INTL:ista
wrześ|-ni|-owy 0 September <wrzesień ~ADJ:owy
roz-|luź|-n|-ić 41 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
przeciw|-n|-ość 7 (przeciwności) adversity <przeciwny ~SFX:osc
bez-|kar|-n|-ość 7 impunity <bezkarny ~SFX:osc
polaryzacja 2 polarisation
po-|bocz|-ny 0 side, secondary <bok ~ADJ:ny #along|side
mołdaw|-ski 6 Moldovan <Mołdawia ~ADJ:ski
komandos 53 commando
ekspedycja 2 expedition
targ|-owy 0 market; trade-fair <targ ~ADJ:owy
za-|aranżować 10 to arrange, to set up <aranżować =aranżować #done
gąbka 1 sponge
nigeryj|-ski 6 Nigerian <Nigeria ~ADJ:ski
wy-|stosować 10 to send, to address (a letter, an appeal) (formal) <stosować #out
judo 54 judo
kilkoro 219 a few (children, or a mixed group) <kilka
lotto 54 the lottery
mate 54 mate (South American tea)
tsunami 54 tsunami
kołdra 281 duvet, quilt
prze-|mieśc|-ić 106 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 238 to bath, to bathe; (się) to have a bath =wykąpać
dzicz 93 the wilds, wilderness; savages <dziki
kąc|-ik 18 corner, nook <kąt ~DIM:m
kłódka 1 padlock
obfitować 135 to abound (in: w) <obfity
przed-|staw|-iciel|-ka 1 representative (a woman) <przedstawiciel ~SFX:fem
burz|-liwy 49 stormy, turbulent <burza ~ADJ:liwy
u-|nie-|waż|-n|-ić 41 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
s-|krac|-ać 11 to shorten, to cut short <skrócić =skrócić ~ASP:ipf #||keep …ing
do-|jazd|-owy 0 access (as in access road) <dojazd ~ADJ:owy
wyrafinowany 0 refined, sophisticated
kol|-arz 31 cyclist (in races) <koło ~SFX:arz
nawiedzony 19 haunted; nuts (informal)
za-|kład|-owy 0 company, works (as in works canteen) <zakład ~ADJ:owy
wieczor|-ek 29 social evening, soirée <wieczór ~DIM:m
w-|ręcz|-ać 11 to hand over, to present <wręczyć =wręczyć ~ASP:ipf #||keep …ing
dźwig|-nia 37 lever <dźwigać #lift|thing for
puder 327 powder (for the face, the skin)
starczać 22 to be enough, to last <starczyć =starczyć
symul|-ator 42 simulator <symulować #|thing that
folklor 30 folklore
topór 459 axe
trampek 112 canvas shoe, trainer
moc|-ować 12 to fix, to fasten; (się) to wrestle, to grapple (with: z) <moc =zamocować ~VRB:ować
anarchia 2 anarchy
grzesz|-nik 16 sinner <grzeszny ~SFX:nik
mier|-nik 18 meter, gauge; measure <mierzyć ~SFX:nik
przy-|pis 3 footnote, note <przypisać ~NOM:zero #to|write
kanoniczny 0 canonical
na-|bywać 11 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
Sahara 321 the Sahara
termin|-arz 56 schedule, diary <termin #date|thing for
zaludnić 41 to populate =zaludniać
jaj|-ecz|-nica 27 scrambled eggs <jajko #||thing
za-|witać 51 to arrive, to call in <witać #to a place
u-|tonąć 185 to drown <tonąć =tonąć #(faded)
stalinowski 6 Stalinist <Stalin
o-|grzać 173 to warm, to heat; (się) to warm up, to get warm <grzać =ogrzewać
geometr|-yczny 0 geometric <geometria ~INTL:yczny
pejzaż 85 landscape
nepotyzm 3 nepotism
kokaina 5 cocaine
piętno 14 stigma, brand
weterynar|-yjny 0 veterinary <weterynaria ~INTL:yjny
socz|-ysty 130 juicy <sok ~ADJ:aty
wy-|twór 81 product, creation <wytworzyć ~NOM:zero
mis|-yjny 0 missionary <misja ~INTL:yjny
branż|-owy 0 trade (as in trade press), industry <branża ~ADJ:owy
od-|zew 3 response #back|call
nonsens 3 nonsense <sens
fizjolog|-iczny 0 physiological <fizjologia ~INTL:yczny
plener 30 open air, outdoor location
dżentelmen 53 gentleman
dwu|krot|-n|-y 0 twofold, two-time; double <dwa ~CMP:compound #two|times|(adjective)
forsa 5 cash, dough (informal)
chrząszcz 216 beetle
chłód 91 chill, coolness
przy-|wiąz|-any 0 attached, devoted (to: do); tied <przywiązać ~PART:ny
jur|-or 26 juror, judge (in a contest) <jury #|one who
specjal|-ist|-ka 1 specialist (a woman) <specjalista ~SFX:fem
trwa|-ł|-ość 7 durability <trwały ~SFX:osc
okupac|-yjny 0 of the occupation, occupying <okupacja ~INTL:yjny
furia 2 fury, rage
za-|ręcz|-yny 95 engagement (to be married) <zaręczyć #||(noun)
alumini|-owy 0 aluminium <aluminium ~ADJ:owy
gniazd|-ko 57 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 61 synagogue
u-|krzyż|-ować 10 to crucify <krzyż ~VRB:ować #(faded)
ciepl|-arni|-any 0 greenhouse (as in greenhouse effect) <cieplarnia #||(adjective)
o-|kłam|-ywać 127 to lie to somebody <okłamać =okłamać ~ASP:ipf
dez-|inform|-acja 2 disinformation <informacja ~INTL:cja #dis-|inform
za-|nie-|db|-any 0 neglected, run-down <zaniedbać ~PART:ny
opresja 2 a tight spot; oppression
o-|świetl|-ić 52 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
zakazić 165 to infect, to contaminate =zakażać
dogmat 9 dogma
punkt|-ować 12 to score, to award points <punkt ~VRB:ować
proces|-owy 0 procedural, trial <proces ~ADJ:owy #trial
astronomia 2 astronomy
kielec|-ki 6 of Kielce <Kielce ~ADJ:ski
suplement 9 supplement
po-|żał|-ować 90 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 21 lettuce
współ-|twór|-ca 44 co-creator <twórca ~SFX:agent #together|create
metan 3 methane
konkluzja 2 conclusion
jedn|-o-|stron|-ny 0 one-sided, unilateral <strona ~CMP:compound #one||side
zdeterminowany 0 determined
kiełbas|-ka 1 small sausage <kiełbasa ~DIM:fn
dżuma 5 plague
nos|-ek 20 little nose; toe (of a shoe) <nos ~DIM:m
prze-|głos|-ować 10 to vote through; to outvote <głosować #through
krótk|-o-|metraż|-owy 0 short (of a film) <krótki ~CMP:compound #short||length
godzin|-ka 1 an hour (said lightly) <godzina ~DIM:fn
solidarny 0 loyal to each other, showing solidarity
spirala 87 spiral; coil (contraceptive)
hydraulicz|-ny 0 hydraulic; plumbing <hydraulika ~ADJ:ny #hydraulics
plam|-ka 1 spot, speck <plama ~DIM:fn
nie-|mały 50 considerable, no small <mały ~ADJ:neg
homofob 53 homophobe
hart 9 (hart ducha) fortitude, strength of mind
pod-|grzewać 11 to heat up <podgrzać =podgrzać ~ASP:ipf
kompilacja 2 compilation
skecz 85 sketch (comedy)
przy-|gotow|-awczy 17 preparatory <przygotować #||(adjective)
szarpać 238 to tug, to jerk; (się) to struggle; to splash out (on: na) (informal) =szarpnąć
koks 3 coke (the fuel); cocaine, steroids (slang)
sprint 9 sprint
barak 13 hut, temporary building
kokos|-owy 0 coconut <kokos ~ADJ:owy
przy-|śpieszyć 15 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
blat 9 worktop, table top
świet|-n|-ość 7 splendour <świetny ~SFX:osc
wy-|miot|-ować 102 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
licencjat 9 bachelor’s degree
wy-|ładować 10 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
sam|-o-|ocen|-a 5 self-esteem; self-assessment <ocena ~CMP:compound #self||judge
nieuzasadniony 19 unjustified, groundless <uzasadnić
wy-|jazd|-owy 0 away (of a match); travelling <wyjazd ~ADJ:owy
w-|chłonąć 163 to absorb, soak up <chłonąć =wchłaniać #in|absorb
stylistyka 24 style, stylistics <styl
sweter|-ek 20 (little) jumper, sweater <sweter ~DIM:m
wy-|schnąć 1176 to dry up, to get dry <schnąć =schnąć #out
za-|łoż|-yciel|-ka 1 founder (a woman) <założyciel ~SFX:fem
nie-|z-|wiąz|-any 0 unrelated (to: z) <związać ~ADJ:neg #not|together|tie|…-ed
humanista 36 arts person; humanist
koszmar|-ny 8 nightmarish, ghastly <koszmar ~ADJ:ny
maczeta 21 machete
z-|wieńcz|-yć 15 to crown, to top <wieńczyć =wieńczyć #done|wreath|(verb)
ignorant 34 ignoramus
zważać 25 to pay heed (to: na)
dudek 112 hoopoe
żądz|-a 27 lust, craving <żądać
drób 737 poultry
oponent 34 opponent (in a debate)
banan|-owy 0 banana <banan ~ADJ:owy
Hindus 53 Indian (a man from India)
hindus 53 Hindu
rotacja 2 rotation
piżama 5 pyjamas
nieszczęsny 143 wretched, unfortunate
częst|-ość 7 frequency <częsty ~SFX:osc
hal|-owy 0 indoor <hala ~ADJ:owy
otucha 129 comfort, encouragement
romantyzm 3 Romanticism
mnogi 223 multiple; plural (liczba mnoga)
za-|spokaj|-ać 11 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf #||keep …ing
kibol 82 football hooligan (contemptuous) <kibic
pod-|po-|wiedź 243 hint, prompt <podpowiedzieć ~NOM:zero
za-|wiad|-om|-ić 40 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
ekran|-izacja 2 film version (of a book) <ekranizować ~INTL:cja #screen
prze-|ścier|-adło 115 sheet (on a bed) ~SFX:tool #over|spread
za-|nie-|czyśc|-ić 106 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
sprząt|-aczka 1 cleaner (woman) <sprzątać #|woman
jeansy 84 jeans
symfonia 2 symphony
Hawana 105 Havana
s-|pustosz|-yć 15 to lay waste, devastate <pustoszyć =pustoszyć #done
oficer|-ski 6 officer’s <oficer ~ADJ:ski
prze-|szuka|-nie 4 search <przeszukać ~NOM:vn
piszczeć 144 to squeak, to squeal =pisnąć
polemika 24 debate, polemic
po-|bocz|-e 100 roadside, hard shoulder <bok #along
bez-|piecz|-nik 18 fuse; safety catch <bezpieczny ~SFX:nik
monarcha 344 monarch
sandał 1037 sandal
totalitarny 0 totalitarian
mędrz|-ec 879 wise man, sage <mądry #wise|one who
emigrac|-yjny 0 émigré, emigration <emigracja ~INTL:yjny
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 4 annulment <unieważnić ~NOM:vn
kokpit 9 cockpit
kalifornij|-ski 6 Californian <Kalifornia ~ADJ:ski
pielęgnować 12 to nurse, to tend
męcz|-eństwo 14 martyrdom <męczyć ~SFX:stwo #torment|-hood, -dom
kosmetycz|-ka 1 beautician; make-up bag <kosmetyk #cosmetic|(woman, thing)
sauna 5 sauna
termino|-logia 2 terminology <termin ~INTL:yka #term|-logy
roz-|mach 89 panache; (large) scale; swing <machać #(faded)|wave
jojo 54 yo-yo
przeciw-|ciało 489 antibody <ciało
marksizm 3 Marxism
konkurs|-owy 0 competition <konkurs ~ADJ:owy
kpić 828 to mock =zakpić
błyskot|-liwy 49 brilliant, witty <błyskać ~ADJ:liwy
klik 13 click
śmiec|-ić 558 to drop litter <śmieć =naśmiecić #|(verb)
wydłużać 11 to lengthen, extend; (się) to get longer =wydłużyć
prze-|grod|-a 114 partition, divider #through|fence
nad-|ciśn|-ienie 4 high blood pressure <ciśnienie #over|press|(noun)
chusta 179 shawl, headscarf
s-|konfiskować 10 to confiscate, to seize <konfiskować =konfiskować #done
naczyni|-owy 0 vascular <naczynie ~ADJ:owy #vessel|of …
lekk|-o-|atleta 96 athlete (in track and field) <lekkoatletyka ~CMP:compound #light||athlete
marker 42 marker (pen)
bez-|praw|-ie 79 lawlessness <prawo #without|law|(noun)
gorycz 93 bitterness <gorzki
inspektorat 9 inspectorate <inspektor
ob-|raż|-ony 19 offended, in a huff (with: na) <obrazić ~PART:ny
piotrkowski 6 of Piotrków
hod|-owca 44 breeder, grower <hodować ~SFX:agent
rzeteln|-ość 7 reliability <rzetelny ~SFX:osc
akcyza 5 excise duty
kol|-cz|-asty 78 spiky; (drut kolczasty) barbed wire <kolec #prick|thing that|full of …
router 42 router
smak|-owy 0 taste; flavoured <smak ~ADJ:owy
prze-|zrocz|-ysty 130 transparent, see-through <wzrok ~ADJ:aty #through|look|(adjective)
prze-|puścić 106 to let through; to miss (a chance) <puścić =przepuszczać #through
brutaln|-ość 7 brutality <brutalny ~SFX:osc
do-|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #(faded)|year
nafta 21 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
po-|niedział|-k|-owy 0 Monday <poniedziałek ~ADJ:owy
noż|-yczk|-i 137 scissors <nożyce #knife|little
trik 13 trick
misa 5 large bowl, basin
rydz 208 saffron milk cap (a mushroom)
ranczo 264 ranch
współ-|ży|-cie 43 living together, coexistence; sexual relations (formal) <współżyć ~NOM:vn
dwor|-ek 29 small manor house <dwór ~DIM:m
macierz 93 matrix; motherland (literary)
elektron 3 electron
burz|-yć 98 to demolish; to stir up <burza =zburzyć #|(verb)
wy-|mieszać 38 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 83 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
prolog 13 prologue
brnąć 678 to wade, to trudge; to get in deeper (into: w)
musztarda 33 mustard
balans 186 balance
współ-|autor 26 co-author <autor #together|author
ob-|jawić 40 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
drwa 738 firewood
reprodukcja 2 reproduction, print
weterynar|-ia 2 veterinary medicine <weterynarz #|(noun)
za-|sil|-acz 56 power supply unit, charger <zasilać ~SFX:tool
odroczyć 15 to postpone, adjourn (formal) =odraczać
pełn|-o-|let|-ni 58 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 15 to overcome <zwyciężyć =przezwyciężać #through
bibliotecz|-ny 0 library <biblioteka ~ADJ:ny
duch|-ow|-ość 7 spirituality <duchowy ~SFX:osc
sanatorium 65 sanatorium
euforia 2 euphoria
praw|-o-|moc|-ny 0 final, legally binding (of a judgment) <prawo ~CMP:compound #law||power
diagnost|-ycz|-ny 0 diagnostic <diagnostyka ~ADJ:ny
budyń 681 blancmange, custard-like pudding
przy-|kuć 101 to rivet, catch (attention); to chain (to: do) <kuć =przykuwać #to
przybór 81 (przybory) things, tools (for writing, for washing)
do-|prac|-ować 10 to refine, to perfect <pracować =dopracowywać #to the end
skrupuł 48 scruple
wy-|kształc|-ić 75 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
ksenofobia 2 xenophobia
legaln|-ość 7 legality <legalny ~SFX:osc
prze-|badać 38 to examine thoroughly, to test <badać #through
o-|klask|-i 433 applause <klaskać ~NOM:zero
mięśni|-owy 0 muscular, muscle <mięsień ~ADJ:owy
wilkołak 55 werewolf <wilk
po-|czyn|-ić 122 to make (progress, arrangements; formal) <czynić #done
trzustka 1 pancreas
tłuc 1098 to break, to smash (glass); to pound =stłuc
zaszczyc|-ić 231 to honour, to grace (with: INS) <zaszczyt =zaszczycać #|(verb)
dzieciąt|-ko 57 little baby; (Dzieciątko) the Infant Jesus <dziecię ~DIM:fn
zastraszać 11 to intimidate =zastraszyć
roz-|dar|-ty 46 torn <rozedrzeć ~PART:ny
buł|-eczka 1 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 7 antiquity <starożytny ~SFX:osc
trzcina 5 reed, cane
o-|znak|-ować 10 to mark, to signpost <znakować =znakować #done
notat|-nik 18 notebook <notatka ~SFX:nik #note
ton|-acja 2 key (in music); shade, tone (of colours) <ton ~INTL:cja
kelner|-ka 1 waitress <kelner ~SFX:fem
za-|pal|-ny 0 inflammatory; (punkt zapalny) flashpoint <zapalić ~ADJ:ny
obserwatorium 65 observatory
blasz|-ka 1 thin metal plate <blacha ~DIM:fn
głod|-owy 0 hunger (as in hunger strike), starvation <głód ~ADJ:owy
po-|marzyć 64 to dream for a while <marzyć #a while
mask|-ować 12 to mask, to hide; (się) to camouflage oneself <maska =zamaskować ~VRB:ować
subskrypcja 2 subscription
pogod|-ny 8 fine, sunny; cheerful <pogoda ~ADJ:ny
kanion 3 canyon
skup|-isko 67 cluster, concentration <skupić #gather|place
komponować 12 to compose =skomponować
cyfryzacja 2 digitisation <cyfra
socjal|demokrat|-yczny 0 social democratic <socjaldemokrata ~INTL:yczny
ateizm 3 atheism
promil 1003 per mille (of alcohol in the blood)
de-|nerw|-ujący 17 annoying <denerwować ~PART:acy
szeptać 1081 to whisper =szepnąć
za-|żal|-enie 4 complaint <żalić #(faded)|complain|…-ing
Neapol 168 Naples
mania 2 mania
młodz|-ień|-czy 17 youthful <młodzieniec #||(adjective)
baran|-ek 112 lamb <baran ~DIM:m
roz-|siać 173 to scatter, to spread <siać =rozsiewać #in all directions
krater 30 crater
alert 9 alert, warning
czyt|-el|-ni|-ctwo 14 readership, reading <czytelnik ~SFX:stwo
mikroskop 3 microscope
wzbogacać 11 to enrich; (się) to get rich =wzbogacić
wektor 42 vector
karykatura 28 caricature
olsztyń|-ski 6 of Olsztyn <Olsztyn ~ADJ:ski
Brazyl|-ijczyk 16 Brazilian (a man) <Brazylia ~SFX:inhab
mistyczny 0 mystical
przygnębi|-ający 17 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
celebrować 12 to celebrate (solemnly), to make a ceremony of
pestka 1 pip, stone (of a fruit)
na-|pal|-ony 19 randy (informal); mad keen (on: na) (informal) <napalić ~PART:ny
szorstki 6 rough, coarse
bandaż 649 bandage
kompromitować 126 to discredit; (się) to disgrace oneself =skompromitować
wenezuel|-ski 6 Venezuelan <Wenezuela ~ADJ:ski
sceno|-grafia 2 set design <scena ~INTL:yka
fach|-owy 0 professional, expert <fach ~ADJ:owy
atrament 9 ink
u-|moc|-n|-ić 41 to strengthen; (się) to grow stronger <mocny =umacniać ~VRB:ić #make
nie-|od-|wrac|-alny 0 irreversible <odwracać ~ADJ:alny #not|back|turn
praw|-nicz|-ka 1 lawyer (a woman) <prawnik ~SFX:fem #law|the … one|female
bliźnię 156 twin
Kanad|-yjczyk 16 Canadian (a man) <Kanada ~SFX:inhab #Canada|one from
ws-|trząs|-ający 17 shocking, harrowing <wstrząsać ~PART:acy
piask|-owy 0 sand, sandy <piasek ~ADJ:owy
retoryczny 0 rhetorical
tynk 13 plaster (on a wall)
dba|-ł|-ość 7 care, concern (for: o) <dbały ~SFX:osc #take care|(adjective)
scen|-iczny 0 stage <scena ~INTL:yczny
bujać 11 to rock, to swing; to tell stories, to fib =pobujać
kapsuł|-ka 1 capsule (of a medicine, of coffee) <kapsuła ~DIM:fn
nie-|by|-wa|-ły 50 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 11 to dissolve, melt (something); to let down (one’s hair); (się) to dissolve, melt =rozpuścić
nie-|z-|god|-a 114 discord, disagreement <zgoda ~ADJ:neg
prze-|szukać 38 to search (a place) <szukać =przeszukiwać #through
nie-|kompetencja 2 incompetence <kompetencja ~ADJ:neg
szept 9 whisper
prze-|chwycić 75 to intercept, to seize <chwycić =przechwytywać #over
kolon|-izacja 2 colonisation <kolonia ~INTL:cja #colony
cyrylica 27 the Cyrillic alphabet
u-|trwa|-l|-ić 52 to make permanent, to consolidate; to record <trwały =utrwalać ~VRB:ić #make
od-|wiecz|-ny 0 age-old, eternal <wiek ~ADJ:ny #since|age
spuszczać 47 to lower; to let out; to flush =spuścić
murawa 5 lawn, turf, pitch
kar|-alny 0 punishable <karać ~ADJ:alny
bezczeln|-ość 7 cheek, impudence <bezczelny ~SFX:osc
przy-|dat|-n|-ość 7 usefulness; (data przydatności) use-by date <przydatny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
koc|-yk 18 little blanket <koc ~DIM:m
fasol|-ka 1 beans (small), green beans <fasola ~DIM:fn
pozycjon|-ować 172 to position; to push up the search results (of a website) <pozycja ~VRB:ować
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 733 to reach <sięgnąć =dosięgać #as far as
przy-|jezd|-ny 0 visiting, from out of town ~ADJ:ny #arriving|ride
zeszł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
szpiegowski 6 spy <szpieg
na-|paw|-ać 25 to fill (with pride, with fear: INS); (się) to delight (in: INS) #full|give to drink|(verb)
rym 3 rhyme
sierp 73 sickle
u-|zdraw|-iać 23 to heal, to cure <uzdrowić =uzdrowić ~ASP:ipf #||keep …ing
wy-|dech 89 breath out; exhaust <wydychać ~NOM:zero
noc|-ka 1 night; night shift (informal) <noc ~DIM:fn
wy-|nalaz|-ca 44 inventor <wynaleźć ~SFX:agent
mozaika 24 mosaic
hejt|-ować 12 to post hateful comments (about) (informal) <hejt ~VRB:ować
za-|rob|-k|-owy 0 paid, for money (of work) <zarobek ~ADJ:owy
plaż|-owy 0 beach <plaża ~ADJ:owy
depres|-yjny 0 depressive <depresja ~INTL:yjny
szaman 53 shaman
hobbit 34 hobbit
nie-|kontrolow|-any 0 uncontrolled <kontrolować ~PART:ny
purpurowy 0 crimson, dark purplish red
za-|korzeni|-ony 19 rooted, deep-rooted (in: w) <zakorzenić ~PART:ny
płetwa 5 fin, flipper
kost|-ny 0 bone <kość ~ADJ:ny
siodło 115 saddle
kaplicz|-ka 1 wayside shrine, little chapel <kaplica ~DIM:fn
terapeut|-yczny 0 therapeutic <terapeuta ~INTL:yczny
wandalizm 3 vandalism
Austr|-iak 16 Austrian (a man) <Austria ~SFX:inhab
ps|-iak 55 puppy, small dog; doggy <pies ~SFX:young #dog|young one
ze-|pchnąć 88 to push off, push down <pchnąć =spychać #off
szpinak 13 spinach
chat|-ka 1 little hut <chata ~DIM:fn
białosto|-cki 6 of Białystok <Białystok ~ADJ:ski
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 50 immature, unripe <dojrzały ~ADJ:neg
eutanazja 2 euthanasia
w-|patr|-ywać 310 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 15 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)|borrow
dojrzewać 23 to ripen, to mature <dojrzeć =dojrzeć
prze-|dawk|-ować 90 to overdose <dawkować #too much|dose
medal|-ista 36 medallist <medal ~INTL:ista
za-|leg|-ać 23 to be in arrears (with: z); to lie thick <leżeć #behind|lie|(verb)
drożdże 512 yeast
deportować 70 to deport
na-|sil|-enie 4 intensity, intensification <nasilić ~NOM:vn #(faded)|strength
bliźniacz|-ka 1 twin (sister) <bliźniak ~SFX:fem #twin
upośledz|-enie 4 impairment; mental handicap (now mostly offensive) <upośledzić ~NOM:vn
furtka 1 gate, garden gate
nie-|ustaj|-ący 17 incessant, unceasing <ustawać ~PART:acy
Norweg 425 Norwegian (a man) <Norwegia
po-|walcz|-yć 64 to put up a fight, to fight (for a while) <walczyć #a while
kujawski 6 of Kujawy (a region north-west of Warsaw)
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
popular|-yzacja 2 popularisation <popularyzować ~INTL:cja #popular
salon|-ik 13 small salon, lounge <salon ~DIM:m
pensjonat 9 guest house
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
za-|przyjaźni|-ony 19 on friendly terms (with: z) <zaprzyjaźnić ~PART:ny
u-|pokarz|-ać 11 to humiliate <upokorzyć =upokorzyć ~ASP:ipf #||keep …ing
rubryka 24 column, section (of a form, a paper)
gwint 9 thread (of a screw)
agenda 33 agency (of an organisation); agenda
faul 69 foul (in sport)
szlachc|-ic 104 nobleman <szlachta #nobility|one of
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
karnet 9 pass, season ticket
po-|rozumiewać 25 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
model|-ować 12 to model, to shape <model ~VRB:ować
po-|pierdol|-ony 19 crazy, sick (vulgar) <popierdolić ~PART:ny
re-|elek|-cja 2 re-election ~INTL:cja #again|elect
fiskalny 0 fiscal, tax
wegański 6 vegan
barman 53 barman, bartender <bar
nieb|-iański 6 heavenly <niebo ~ADJ:ski
przełącz|-nik 18 switch <przełączać ~SFX:nik
gapa 5 scatterbrain, dope (also of a man); (na gapę) without a ticket
mech 876 moss
wkład|-ka 1 insole, insert <wkładać ~NOM:ek
ci|-ęty 46 cut; sharp, biting (a remark) <ciąć ~PART:ny
pół|rocz|-e 100 half-year, six months <rok ~CMP:compound #half|year
sympozjum 65 symposium
plebania 2 presbytery, parish priest’s house
prost|-o-|kąt 155 rectangle <kąt ~CMP:compound #straight||angle
genitalia 249 genitals
truskawk|-owy 0 strawberry <truskawka ~ADJ:owy
rozgrzew|-ka 1 warm-up <rozgrzewać ~NOM:ek
para|sol|-ka 1 umbrella <parasol ~DIM:fn
kapeć 800 slipper
diecezj|-alny 0 diocesan <diecezja ~INTL:alny
o-|siąg 13 (osiągi) performance (of a car, an engine) <osiągnąć ~NOM:zero
s-|twór 616 creature, monster <stworzyć #(faded)|create
kieł 810 fang, tusk; canine tooth
jabłoń 121 apple tree
po-|pchnąć 88 to push, give a push <pchnąć =popychać #a little
naiwn|-ość 7 naivety <naiwny ~SFX:osc
choreografia 2 choreography
śpieszyć 335 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
wy-|toczyć 15 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <toczyć =wytaczać #out
na-|syc|-ić 75 to satisfy (one’s hunger); to saturate; (się) to have had one’s fill <sycić =nasycać #full
koszyk|-arz 31 basketball player <koszykówka ~SFX:arz #basket|one who
jedwab 794 silk
wy-|reżyser|-ować 10 to direct (a film, a play); to stage-manage <reżyserować =reżyserować #done
pogrążać 25 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążyć
za-|pragnąć 77 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować #done|special|(verb)
s-|kład|-anka 1 compilation (of songs) <składać #together|put|thing
o-|błęd 35 madness <błąd #(faded)|err
bredzić 384 to rave, to talk nonsense
pod-|kow|-a 117 horseshoe <kuć #under|forge
anegdota 21 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
kolekcjon|-er|-ski 6 collector’s <kolekcjoner ~ADJ:ski
ob-|jaśn|-ienie 4 explanation <objaśnić ~NOM:vn #make|clear
ucz|-ni|-owski 6 pupils’, school (as in school council) <uczeń ~ADJ:ski #learn|one who|of …
s-|pad|-k|-owy 0 inheritance; downward (of a trend) <spadek ~ADJ:owy
perkus|-ista 36 drummer <perkusja ~INTL:ista
do-|wod|-owy 0 of evidence; (materiał dowodowy) evidence <dowód ~ADJ:owy
zwisać 23 to hang down, dangle
ministrant 34 altar boy
kopciuszek 148 (Kopciuszek) Cinderella
prze-|transport|-ować 10 to transport <transportować =transportować #across
anomalia 2 anomaly
monografia 2 monograph
instytucjon|-alny 0 institutional <instytucja ~INTL:alny
pust|-yn|-ny 0 desert <pustynia ~ADJ:ny
pierw|-o-|rod|-ny 0 firstborn; (grzech pierworodny) original sin ~CMP:compound #first||birth
manuskrypt 9 manuscript
zamęt 9 confusion, turmoil
kosmetycz|-ny 0 cosmetic, beauty <kosmetyk ~ADJ:ny
opalać 11 (się) to sunbathe =opalić
wieśn|-iak 16 yokel, boor (contemptuous); peasant, villager (old-fashioned) <wieś ~SFX:inhab #village
zbyt|-ni 58 excessive <zbyt #|(adjective)
brzusz|-ny 0 abdominal <brzuch ~ADJ:ny
jaszczurka 1 lizard
lity 46 solid (of rock, of gold)
o-|tocz|-ka 1 aura; rim, coating <otoczyć ~NOM:ek
pneumatyczny 0 pneumatic
przypadłość 7 ailment
zadziwiać 142 to astonish, amaze =zadziwić
ląd|-owisko 67 landing site, helipad <lądować ~SFX:isko
mał|-o-|let|-ni 58 underage <lato ~CMP:compound #few||year|(adjective)
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
detektor 42 detector
obrzęk 13 swelling
panień|-ski 6 maiden (of a name); (wieczór panieński) hen night <panna ~ADJ:ski #maiden|of …
w-|pierdolić 174 to beat up (DAT) (vulgar); to scoff, to eat up (vulgar); (się) to butt in, to barge in (vulgar) <pierdolić =wpierdalać #in
za-|sadz|-ka 1 ambush #behind|set|thing
wy-|rost|-ek 20 appendix; teenage boy <wyrosnąć ~NOM:ek #out|grow|thing
pielucha 129 nappy
pucz 74 coup, putsch
o-|truć 101 to poison <truć =truć ~ASP:pf
przekora 226 contrariness, defiance
bogac|-ić 383 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
miliard|-er 26 billionaire <miliard #|one who
gips 3 plaster (cast)
youtuber 26 YouTuber
dys-|komfort 9 discomfort <komfort #not|comfort
z-|wlekać 315 to put off, to delay (with: z) <wlec #(faded)
miłosier|-ny 0 merciful <miłosierdzie ~ADJ:ny
sparing 13 practice match
po-|chwal|-ać 76 to approve of <chwalić #(faded)|praise|(verb)
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
tornado 262 tornado
wy-|równa|-nie 4 levelling; equaliser <wyrównać ~NOM:vn
antyk 13 antique; antiquity
poprzeczny 0 transverse, cross-
u-|staw|-ka 1 arranged fight (between hooligans); set-up (informal) <ustawić ~NOM:ek
neon 3 neon sign; neon
katastrof|-alny 0 disastrous <katastrofa ~INTL:alny
aliant 34 ally; (alianci) the Allies
separatysta 36 separatist
do-|sta|-tek 29 abundance, comfort <dostać ~NOM:ek #enough|stand
nie-|szkod|-liwy 0 harmless <szkodliwy ~ADJ:neg
wiedeń|-ski 6 Viennese <Wiedeń ~ADJ:ski
chromosom 3 chromosome
wy-|czerp|-ujący 17 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 14 espionage <szpieg ~SFX:stwo
quiz 3 quiz
pokoj|-ówka 1 chambermaid <pokój
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
morder|-czy 17 murderous; gruelling <morderca #|(adjective)
eskalacja 2 escalation
prze-|srać 132 to blow, to waste (vulgar); (mieć przesrane) to be in deep trouble (vulgar) <srać #away
debiut|-ować 126 to make one’s debut <debiut =zadebiutować ~VRB:ować
siódem|-ka 1 seven, number seven <siedem #|thing
panik|-ować 99 to panic <panika =spanikować ~VRB:ować
od-|w-|zor|-ować 10 to reproduce, to copy; to map <wzór =odwzorowywać #after a model|up|look|(verb)
akceptow|-alny 0 acceptable <akceptować ~ADJ:alny
Jowisz 797 Jupiter
diagram 3 diagram
za-|pał|-ka 1 match (to light a fire) <zapalić ~NOM:ek #starting|burn
na-|znacz|-yć 15 to mark <znaczyć =naznaczać #onto
z-|nudz|-ony 19 bored <znudzić ~PART:ny
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
synchroniz|-acja 2 synchronisation <synchronizować ~INTL:cja
pizz|-eria 2 pizzeria <pizza ~SFX:place #pizza|place for
dedyk|-acja 2 dedication (in a book, for a song) <dedykować ~INTL:cja
Kowalska 825 Kowalska (a woman’s surname)
biał|-aczka 1 leukaemia <biały #white
prze-|marsz 74 march, marching past <marsz #through|march
ojczym 53 stepfather <ojciec
z-|bocz|-enie 4 perversion <zboczyć ~NOM:vn #off|side
za-|tłocz|-ony 19 crowded <zatłoczyć ~PART:ny #full|crowd
nawiedzić 60 to strike (of a disaster); to haunt =nawiedzać
prze-|kaź|-nik 18 relay, transmitter <przekazać ~SFX:nik
galaret|-ka 1 jelly <galareta ~DIM:fn
diabel|-ski 6 devilish, devil’s <diabeł ~ADJ:ski
barszcz 85 beetroot soup, borscht
jezuita 96 Jesuit
doić 728 to milk =wydoić
hurt 9 wholesale (trade in large amounts)
predyspozycja 2 aptitude, predisposition
pływ|-ak 16 swimmer <pływać ~SFX:agent
małp|-ka 1 little monkey; miniature (of vodka) (informal) <małpa ~DIM:fn
do-|rad|-czy 17 advisory <doradca #||(adjective)
republik|-ański 6 republican <republika ~ADJ:ski
jard 478 yard (91 cm)
safari 54 safari
kołnierz 56 collar
do-|pis|-ek 29 note (added), postscript <dopisać ~NOM:ek
trąba 5 trumpet; trunk (of an elephant)
maturz|-ysta 36 school-leaver (sitting the final exams) <matura ~INTL:ista
regul|-ator 42 regulator, control <regulować #|thing that
analny 0 anal
po-|grom|-ca 44 conqueror; tamer (of lions); (Pogromcy duchów) Ghostbusters <pogromić ~SFX:agent #(faded)|thunder|one who
prze-|pysz|-ny 0 delicious <pyszny #very
płod|-n|-ość 7 fertility <płodny ~SFX:osc
wy-|siedl|-ić 229 to evict, to displace =wysiedlać #out|settle|(verb)
doza 5 dose; a certain amount (of caution, irony …)
brunetka 1 brunette
człon 3 part, segment
wieprz 216 hog
Rumun 53 Romanian (a man) <Rumunia
profanacja 2 desecration
chaot|-yczny 0 chaotic <chaos ~INTL:yczny
roz-|różn|-ić 41 to distinguish, tell apart <różnić =rozróżniać #apart
paleta 21 palette; pallet
wy-|walać 25 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
za-|kłócić 75 to disturb, to disrupt <kłócić =zakłócać #done
trzy|let|-ni 58 three-year-old, three-year <trzy ~CMP:number #three|year
prezydium 65 presidium
sceptyczny 0 sceptical
liter|-ówka 1 typo <litera
przynęta 21 bait
sarna 1039 roe deer
narrat|-or 26 narrator <narracja #|one who
u-|stabil|-izować 10 to stabilise; (się) to settle, to become stable <stabilizować =stabilizować ~ASP:pf
s-|pust 86 trigger <spuścić ~NOM:zero
opar 30 (opary) fumes, vapour
szopa 5 shed
po-|układać 38 to put in order, to arrange (one after another) <układać #one by one
w-|chłan|-iać 11 to absorb, soak up <wchłonąć =wchłonąć ~ASP:ipf #in|absorb|keep …ing
czu|-j|-n|-ość 7 vigilance <czujny ~SFX:osc
maj|-ówka 1 long weekend in May; picnic <maj
walc 208 waltz
pier|-nik 18 gingerbread <pieprz #pepper|thing
pociecha 129 comfort, joy; kid (informal)
zgrabny 8 shapely; deft
wstecz|-ny 0 reverse, backward <wstecz ~ADJ:ny
orygin|-aln|-ość 7 originality <oryginalny ~SFX:osc
flag|-owy 0 flagship <flaga ~ADJ:owy
napotykać 302 to come across, encounter =napotkać
hanieb|-ny 8 shameful, disgraceful <hańba ~ADJ:ny
ileż 790 how much, how many (with feeling)
stymulować 12 to stimulate
u-|szczęśliw|-ić 40 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
kapitalistyczny 0 capitalist <kapitalizm
między-|ludz|-ki 6 interpersonal <ludzki ~ADJ:ski #between|people
dżinsy 749 jeans
z-|bior|-czy 17 collective, combined <zbiór #||(adjective)
nie-|konwencjon|-alny 0 unconventional <konwencjonalny ~ADJ:neg
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
roz-|bro|-ić 152 to disarm; to defuse <broń =rozbrajać #un-||(verb)
łożysko 67 bearing (of a machine); placenta; river bed <łoże
wy-|palać 47 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 462 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 100 foot (of a mountain) <noga #under|foot
wełna 5 wool
rekrutac|-yjny 0 recruitment, selection <rekrutacja ~INTL:yjny
map|-ka 1 small map <mapa ~DIM:fn
czar|-ować 45 to cast spells, to charm <czar =oczarować ~VRB:ować
zebra 28 zebra; zebra crossing
żmija 460 viper, adder
puma 5 puma
grat 529 piece of junk; old banger (informal)
za-|sad|-n|-ość 7 soundness, legitimacy (of a claim) <zasadny ~SFX:osc
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
dzierż|-awa 5 lease, tenancy <dzierżyć #|(noun)
mediacja 2 mediation
adwoka|-cki 6 lawyer’s, legal (as in legal practice) <adwokat ~ADJ:ski
za-|grod|-a 114 farmstead; pen (for animals) <zagrodzić #shut|fence
park|-owy 0 park <park ~ADJ:owy
po-|walać 23 to knock down; to stun, to bowl over (informal) <powalić =powalić ~ASP:ipf #down|topple
eksterminacja 2 extermination
muł 517 mule
miniatura 28 miniature
regent 34 regent
dziewczęc|-y 17 girlish, girl’s <dziewczę
konsekwentny 8 consistent
eskorta 21 escort
wor|-ecz|-ek 20 small bag; (woreczek żółciowy) gall bladder <worek ~DIM:m
nie-|ludz|-ki 6 inhuman <ludzki ~ADJ:neg
miażdżyć 98 to crush =zmiażdżyć
inwalidz|-ki 6 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
wirus|-owy 0 viral <wirus ~ADJ:owy
nawigac|-yjny 0 navigation <nawigacja ~INTL:yjny
tłuszcz|-owy 0 fat, fatty <tłuszcz ~ADJ:owy
Kioto 138 Kyoto
podob|-izna 113 likeness, portrait <podobny #|(noun)
kamer|-ka 1 webcam, small camera <kamera ~DIM:fn
roz-|jebać 200 to smash up, to wreck (vulgar) <jebać #apart
re-|prywat|-yzacja 2 return of property (seized by the communist state) <prywatyzacja ~INTL:cja #back|private
ryk 13 roar
po-|wiew 3 breath of wind <powiewać ~NOM:zero
dywizjon 3 squadron, battalion
decyz|-yjny 0 decision-making <decyzja ~INTL:yjny
serc|-owy 0 heart, cardiac <serce ~ADJ:owy
rzecz|-nicz|-ka 1 spokeswoman <rzecznik ~SFX:fem #speech||female
do-|myśl|-ny 8 default; implied, understood; quick to understand (of a person) <domyślić ~ADJ:ny
abonent 34 subscriber <abonament
mę|-stwo 14 bravery, valour <mąż ~SFX:stwo #man
wskrzesić 124 to bring back to life =wskrzeszać
na-|pełn|-ić 41 to fill <pełny =napełniać ~VRB:ić #full
duch|-ow|-ieństwo 14 the clergy <duchowny ~SFX:stwo #spirit|of …
milimetr 42 millimetre <metr
gaz|-o-|ciąg 13 gas pipeline <gaz ~CMP:compound #gas||pull
ziem|-ianin 146 landowner (in the past); (Ziemianin) earthling <ziemia #|one who
za-|staw|-a 5 tableware, dinner service <zastawić ~NOM:zero #full|make stand|(noun)
o-|skarż|-yciel 82 prosecutor, accuser <oskarżyć ~SFX:agent
cygaro 334 cigar
bibliotek|-arz 31 librarian <biblioteka ~SFX:arz
cewka 1 coil; (cewka moczowa) urethra
animator 26 organiser, entertainer; animator
korelacja 2 correlation
błękit 9 sky blue
weganin 146 vegan
kokos 73 coconut
priorytet|-owy 0 priority <priorytet ~ADJ:owy
monolog 13 monologue
narciarstwo 14 skiing
menel 82 wino, down-and-out (contemptuous)
ze-|mdl|-eć 83 to faint <mdleć =mdleć #done|weak|become
kombatant 34 war veteran
z-|buntow|-any 0 rebellious, rebel <zbuntować ~PART:ny
wentylacja 2 ventilation
gong 13 gong
prze-|rosnąć 366 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerastać #over
ser|-ek 20 soft cheese <ser ~DIM:m
nie-|co|dzien|-ny 0 unusual, out of the ordinary <codzienny ~ADJ:neg
now|-in|-ka 1 piece of news; novelty <nowina ~DIM:fn
należy|-ty 46 proper, due <należeć ~PART:ny
figurować 135 to be listed, to appear (on a list: na)
Lidia 2 a woman’s name
asteroida 33 asteroid
destrukcja 2 destruction
piksel 145 pixel
w-|targnąć 72 to burst in, to invade (do) <targać #in
z-|mien|-n|-ość 7 variability <zmienny ~SFX:osc
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
rzepa 5 turnip
humorystyczny 0 humorous <humor
leming 55 lemming
wice-|dyrektor 26 deputy director <dyrektor #deputy|director
sułtan 53 sultan
kuź|-nia 37 forge, smithy <kuć ~SFX:place
nie-|po-|kon|-any 0 undefeated, invincible <pokonać ~ADJ:neg #not|done|end|…-ed
nie-|do-|kończ|-ony 19 unfinished <dokończyć ~ADJ:neg #not|to the end|end|…-ed
cielesny 143 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
diament|-owy 0 diamond <diament ~ADJ:owy
wierzba 5 willow
taryfa 5 tariff; (informal) taxi
psalm 3 psalm
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
sapać 258 to pant, to puff =sapnąć
rad|-ować 102 to gladden; (się) to rejoice <rad =uradować ~VRB:ić #glad|make
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
marmur 30 marble
lupa 5 magnifying glass
o-|grzewać 11 to heat, to warm; (się) to warm up, to get warm <ogrzać =ogrzać ~ASP:ipf
przełknąć 72 to swallow =przełykać
gryz|-oń 305 rodent <gryźć #bite
porcelana 5 porcelain, china
z-|jawiać 92 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
omen 3 omen
poligon 3 military training ground
sąd|-owniczy 17 judicial <sąd #court|(adjective)
pikantny 8 spicy, hot
magazyn|-ek 294 magazine (of a gun) <magazyn ~DIM:m
brzytwa 290 (cut-throat) razor
reżyser|-ka 1 director (a woman); control room <reżyser ~SFX:fem
gwizd|-ek 20 whistle <gwizdać ~NOM:ek
jaguar 128 jaguar
sam|-o-|rząd|-owiec 107 local politician <samorząd ~SFX:agent
transfer|-owy 0 transfer <transfer ~ADJ:owy
straż|-a|-cki 6 fire brigade, fireman’s <strażak ~ADJ:ski
o-|cal|-eć 149 to survive, to be saved <cały #make||become
port|-owy 0 port, harbour <port ~ADJ:owy
kieszonkowe 497 pocket money <kieszonka
radom|-ski 6 of Radom <Radom ~ADJ:ski
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 30 bazaar, market
covid 704 Covid
tofu 54 tofu
kuchen|-ka 1 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|czarow|-any 0 enchanted, magic <zaczarować ~PART:ny
z-|nie-|wol|-ić 316 to enslave, to subdue =zniewalać #make|not|free|(verb)
ketchup 3 ketchup
auto-|biografi|-a 2 autobiography <biografia #self|biography
symetria 2 symmetry
laureat|-ka 1 prizewinner (a woman) <laureat ~SFX:fem
krwinka 1 blood cell <krew
Czarn|-o-|góra 321 Montenegro <góra ~CMP:compound #black||mountain
u-|twierdzać 25 to confirm, to strengthen (in a belief: w) <utwierdzić =utwierdzić ~ASP:ipf #(faded)|make firm
rój 120 swarm
sakralny 0 sacred, religious
za-|program|-ować 10 to program <programować =programować ~ASP:pf
detal|-iczny 0 retail <detal ~INTL:yczny #retail|-ic
mięta 21 mint
po-|wierzch|-ni|-owy 0 surface <powierzchnia ~ADJ:owy
siedem|-dziesiąt|-y 46 seventieth <siedemdziesiąt
pulpit 9 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
blog|-er|-ka 1 blogger (a woman) <bloger ~SFX:fem
doniczka 1 flowerpot
klepać 238 to pat, to slap; to rattle off (informal) =klepnąć
pięćset 401 five hundred
roz-|lew 3 (rozlew krwi) bloodshed; bottling <rozlewać #apart|pour
doświadcz|-alny 0 experimental <doświadczyć ~ADJ:ny #experience
dziel|-nic|-owy 0 district; (as a noun) neighbourhood policeman <dzielnica ~ADJ:owy
pług 18 plough
zatkać 38 to block, plug; to leave speechless (zatkało mnie) (informal) =zatykać
stron|-nictwo 14 political party, faction <strona ~SFX:stwo
u-|pokorz|-yć 1127 to humiliate <pokora =upokarzać #make||(verb)
grosz|-ek 29 peas; polka dot <groch ~DIM:m
rujn|-ować 45 to ruin <ruina =zrujnować ~VRB:ować
koić 819 to soothe =ukoić
piastować 12 to hold (an office) (formal)
na-|karmić 40 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 236 peach
wybryk 13 prank, excess; (wybryk natury) freak of nature
flak 18 gut; (plural) tripe
czarodziej|-ka 1 sorceress <czarodziej #wizard|female
forteca 27 fortress
za-|mask|-ować 10 to mask, to hide; (się) to put on a mask <maskować =maskować #done
determinować 260 to determine =zdeterminować
używ|-ka 1 stimulant (coffee, alcohol, tobacco) <używać ~NOM:ek
skansen 3 open-air museum
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
krótk|-o-|trwa|-ły 50 short-lived <krótki ~CMP:compound #short||last|…-ing
wena 5 inspiration
karnacja 2 complexion
maniera 28 mannerism; (maniery) manners
kopyto 154 hoof
psycha 129 mind, nerves (informal) <psychika
o-|czyszcz|-alnia 37 sewage works <oczyszczać ~SFX:place
pierdolnąć 88 to hit, to whack (vulgar); to go bang (vulgar) <pierdolić
nawiedzać 11 to strike (of a disaster); to haunt =nawiedzić
huśt|-awka 1 swing <huśtać ~SFX:tool #swing|thing for
dym|-ny 0 smoke <dym ~ADJ:ny
tren|-er|-ski 6 coaching <trener ~ADJ:ski
nie-|komplet|-ny 0 incomplete <kompletny ~ADJ:neg
s-|pragni|-ony 19 thirsty <pragnąć ~PART:ny #done|desire
wir|-ować 45 to spin, to whirl <wir ~VRB:ować
u-|rozmaic|-ić 75 to vary, to liven up <rozmaity =urozmaicać ~VRB:ić #make
płatniczy 17 payment <płatność
kolektyw 3 collective, team
hrab|-ina 5 countess <hrabia #count|female
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
co-|tygodni|-owy 0 weekly <tydzień ~ADJ:owy #every|week
paluch 209 big toe; big finger (informal) <palec
lew|-ic|-owiec 107 left-winger <lewica ~SFX:agent
od-|łam 3 splinter group, faction <odłamać ~NOM:zero
arogan|-cki 6 arrogant <arogant ~ADJ:ski #arrogant
sterylizacja 2 sterilisation
wy-|chwal|-ać 11 to praise, to extol <chwalić ~ASP:ipf #(faded)||keep …ing
tułów 1113 trunk, torso
kolaboracja 2 collaboration (with an occupier)
bez-|litos|-ny 143 merciless, ruthless <litość ~ADJ:ny #without|pity
grawitac|-yjny 0 gravitational <grawitacja ~INTL:yjny
na-|brzeż|-e 100 quay, waterfront <brzeg ~NPFX:place #on|shore|(noun)
w-|płacać 11 to pay in <płacić =wpłacić
pułap 3 ceiling, upper limit
transkrypcja 2 transcription
odżywczy 17 nutritional
arbiter 470 referee; arbiter
za-|pach|-owy 0 scented <zapach ~ADJ:owy
prze-|rzut 9 metastasis; transfer, airlift <przerzucić #over|throw
mocz|-owy 0 urinary <mocz ~ADJ:owy
nie-|duży 902 small, not big <duży ~ADJ:neg
szar|-ość 7 greyness <szary ~SFX:osc
car|-ski 6 tsarist <car ~ADJ:ski
jęczeć 144 to moan, groan =jęknąć
zbawić 40 to save, to redeem =zbawiać
za-|wieszać 11 to hang up; to suspend; (się) to freeze, to hang (of a computer) <zawiesić =zawiesić ~ASP:ipf
płotka 1 roach (a fish); small fry
stad|-nina 5 stud farm <stado #|(noun)
imprez|-ka 1 little party (informal) <impreza ~DIM:fn
znacz|-nik 18 marker, tag <znaczyć ~SFX:nik
s-|plot 9 weave; tangle, combination (of circumstances) <spleść #together|weave
radioaktywny 0 radioactive
wy-|prać 1175 to wash (clothes) <prać =prać ~ASP:pf
walecz|-ny 8 valiant, brave <walka ~ADJ:ny #fight
identyfikac|-yjny 0 identification <identyfikacja ~INTL:yjny
u-|rzecz|-ywistn|-ić 41 to make real, to put into effect <rzeczywisty =urzeczywistniać #make|thing|(adjective)|make
smukły 167 slender, slim
kartografia 2 cartography
trzoda 114 herd; (trzoda chlewna) pigs
petarda 33 firecracker
magazyn|-ować 12 to store <magazyn =zmagazynować ~VRB:ować
ogólnoświatowy 0 worldwide, global <światowy
nad-|ciągać 80 to approach, to draw near <nadciągnąć =nadciągnąć ~ASP:ipf
mop 187 mop
sil|-nik|-owy 0 engine, motor <silnik ~ADJ:owy
polonez 71 polonaise (a dance); (Polonez) a Polish car, built 1978 to 2002
arch-|anioł 648 archangel <anioł #chief|angel
nad-|rzęd|-ny 0 overriding, superior ~ADJ:ny #over|rank
hollywoodzki 6 Hollywood
sygnatura 28 reference number; signature (on a work of art)
ciekły 50 liquid
runąć 185 to collapse, come crashing down
kartel 69 cartel
bez-|sil|-n|-ość 7 helplessness, powerlessness <bezsilny ~SFX:osc
oczy|wist|-ość 7 something obvious <oczywisty ~SFX:osc
dęty 46 wind (of an instrument), brass (of a band); inflated
wy-|chow|-awcz|-yni 255 class teacher (a woman) <wychowawca ~SFX:fem
przy-|garnąć 88 to take in, to give a home to; to hug <garnąć =przygarniać #to|gather
meldować 102 to report; to register (an address) =zameldować
Marysia 252 a woman’s name (short for Maria) <Maria
furgonetka 1 van
kalifat 9 caliphate
miniatur|-owy 0 miniature <miniatura ~ADJ:owy
entuzjasta 36 enthusiast <entuzjazm
giełd|-owy 0 stock-exchange <giełda ~ADJ:owy
salto 154 somersault
platyna 5 platinum
rzeź|-nik 16 butcher <rzeź ~SFX:nik
mogiła 125 grave (bookish)
łyżwa 290 ice skate
koron|-ka 1 lace; crown (on a tooth) <korona ~DIM:fn
konsumpc|-yjny 0 consumer (as in consumer society) <konsumpcja ~INTL:yjny
kop|-alny 0 fossil (as in fossil fuels) <kopać #dig|-able
przeświadczenie 4 conviction, belief
zodiak 13 zodiac
mag|-ik 16 magician <magia #|one who
ekshumacja 2 exhumation
rachunk|-ow|-ość 7 accounting <rachunek ~SFX:osc #account
z-|wątpić 176 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
baton|-ik 180 chocolate bar <baton ~DIM:m
mutant 34 mutant <mutacja
trapić 1102 to trouble, to worry; (się) to worry (about: INS)
kazn|-o-|dziej|-a 809 preacher <kazać ~CMP:compound #preach||do
współ-|czes|-n|-ość 7 the present day <współczesny ~SFX:osc
mied|-nica 27 washbowl; pelvis <miedź #|thing
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
re-|wital|-izacja 2 regeneration (of a district) ~INTL:cja #again|life
kilometr|-owy 0 kilometre-long <kilometr ~ADJ:owy
drapać 511 to scratch =podrapać
molekularny 0 molecular
z-|u-|pełn|-ość 7 completeness (bookish); (w zupełności) entirely <zupełny ~SFX:osc
wywiesić 124 to hang out, put up (a notice) =wywieszać
do-|ros|-ł|-ość 7 adulthood <dorosły ~SFX:osc
odrażający 17 repulsive, disgusting
nie-|z-|łom|-ny 0 steadfast, unbreakable <łamać ~ADJ:alny #not|(faded)|break
szkol|-eni|-owiec 107 coach, trainer <szkolenie ~SFX:agent
Antarktyda 374 Antarctica
doktor|-ski 6 doctoral <doktor ~ADJ:ski
Palestyń|-czyk 16 Palestinian <Palestyna ~SFX:inhab
przystojn|-iak 16 good-looking man (informal) <przystojny ~SFX:trait #handsome|one who
magnez 3 magnesium
hufiec 108 scout district (several troops together); regiment (old-fashioned)
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
skrzydeł|-ko 57 little wing; chicken wing <skrzydło ~DIM:fn
Kore|-ańczyk 16 Korean (a man) <Korea ~SFX:inhab
pira|-ctwo 14 piracy <pirat ~SFX:stwo
hierarch|-a 344 church dignitary <hierarchia
wy-|szuk|-any 1179 refined, elaborate <wyszukać ~PART:ny
len 848 flax; linen
przy-|należeć 144 to belong, to be a member (of: do) <należeć #to
od-|żyw|-ka 1 conditioner (for hair); supplement (for athletes) <odżywić ~NOM:ek #(faded)|feed
pył|-ek 29 pollen; speck of dust <pył ~DIM:m
ultimatum 65 ultimatum
przyjaciel|-ski 6 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
kotł|-ownia 37 boiler room <kocioł ~SFX:place #boiler
owalny 0 oval
hołota 21 rabble (contemptuous)
młod|-ociany 0 juvenile, underage <młody #young
pluralizm 3 pluralism
odchody 84 droppings, excrement <odchodzić
strzel|-ba 5 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
hipotet|-yczny 0 hypothetical <hipoteza ~INTL:yczny
autoryz|-acja 2 authorisation <autoryzować ~INTL:cja #authorise
jamajski 6 Jamaican
o-|parz|-enie 4 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 159 comb
Szwajcar 26 Swiss (a man) <Szwajcaria
relikt 9 relic, survival (from the past)
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
eksploracja 2 exploration
dolec 394 buck, dollar (informal) <dolar
dźwigać 11 to carry, to lift (something heavy) =dźwignąć
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
ludz|-ik 858 little figure, little man ~DIM:m #people
kiszony 19 sour, pickled in brine
pira|-cki 6 pirate, pirated <pirat ~ADJ:ski
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
u-|zdrow|-isko 67 health resort, spa <uzdrowić #make|healthy|place
polon|-ijny 0 of Poles living abroad <Polonia ~INTL:yjny
recenz|-ent 34 reviewer, critic <recenzja #|one who
u-|szczerb|-ek 29 damage, detriment #(faded)|chip|thing
wotum 65 vote (of confidence)
po-|sadz|-ka 1 floor (of tiles, of stone) #(faded)|set|thing
gasnąć 760 to go out (of a light, a fire), to fade =zgasnąć
u-|pragn|-iony 19 longed-for <pragnąć #(faded)|long
lin|-ka 1 thin rope, cable <lina ~DIM:fn
luk 13 hatch, hold (of a ship or a plane)
flet 9 flute
regeneracja 2 regeneration, recovery
siedemdziesiąt 301 seventy
respekt 9 respect
za-|wias 3 hinge; (zawiasy) suspended sentence (informal) <zawiesić #for keeps|hang
eksploatować 12 to exploit, to run (machines)
matowy 0 matt, dull
motoryzacja 2 cars and motoring; the motor industry <motor
braknąć 676 to be lacking, to run out =zabraknąć
lśni|-ący 17 gleaming, shiny <lśnić ~PART:acy
tajemny 8 secret, arcane
zator 30 blockage, jam; embolism
osiemdziesiąt 301 eighty
rzemieśl|-nik 16 craftsman <rzemiosło ~SFX:nik #craft
s-|fotograf|-ować 10 to photograph <fotografować =fotografować #done
geodez|-yjny 0 surveying <geodezja ~INTL:yjny
z-|rzesz|-yć 15 to unite, to bring together (in an association) =zrzeszać #together|crowd|(verb)
tytoni|-owy 0 tobacco <tytoń ~ADJ:owy
u-|bez-|piecz|-ony 19 insured <ubezpieczyć ~PART:ny
czwart|-k|-owy 0 Thursday <czwartek ~ADJ:owy
wczasy 84 holiday (at a resort)
kofeina 5 caffeine
debil|-ny 0 moronic (offensive) <debil ~ADJ:ny
stol|-arz 31 carpenter, joiner <stół ~SFX:arz
dokuczać 729 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
brona 5 harrow
kompas 3 compass
brat|-ni 58 brotherly, kindred <brat #|(adjective)
ob-|wieszcz|-enie 4 public notice, announcement <obwieścić ~NOM:vn
skwer 30 small square with greenery
po-|pęd 35 drive, urge <popędzić #(faded)|rush
przy-|chyl|-n|-ość 7 goodwill, favour <przychylny ~SFX:osc #towards|bend|(adjective)
obcować 102 to be in contact, to commune (with: z); to have sexual relations (with: z) (formal)
sobowtór 323 double, lookalike
w-|staw|-ka 1 insert, inserted passage <wstawić ~NOM:ek
kapral 82 corporal
wrzód 91 ulcer, abscess
rewiz|-yjny 0 audit (as in audit committee) <rewizja ~INTL:yjny
templariusz 31 Knight Templar
przepuszczać 11 to let through; to miss (a chance) =przepuścić
udział|-owiec 107 shareholder <udział ~SFX:agent #share|the … one
kuć 839 to forge (iron); to cram (for an exam; informal) =wykuć
od-|pychać 11 to push away, to repel <odepchnąć =odepchnąć ~ASP:ipf
kamion|-ka 1 stoneware <kamień #stone|thing
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
psychol 82 psycho, nutter (offensive)
przysięg|-ły 50 sworn (translator); (as a noun) juror <przysiąc #|…-ed
druk|-arz 31 printer (a person) <drukować ~SFX:arz
przy-|smak 13 delicacy, favourite food <smak #extra
wy-|łudz|-ić 202 to wheedle, to swindle (out of: od) =wyłudzać #out|delude|(verb)
prze-|minąć 222 to pass, be over (bookish) <minąć =przemijać #through
statyczny 0 static
pod-|komisj|-a 2 subcommittee <komisja #under|committee
cyc 217 tit, boob (crude)
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
liberal|-izm 3 liberalism <liberalny ~INTL:ista
wentyl|-ator 42 fan, ventilator <wentylacja #ventilate|thing that
za-|cisz|-e 100 quiet place, retreat <cisza #(faded)|quiet
mieszk|-anka 1 resident (a woman) <mieszkaniec #live|female
kosz|-ycz|-ek 20 little basket <koszyk ~DIM:m
insulina 5 insulin
u-|przedz|-ać 142 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf #||keep …ing
hospicjum 65 hospice
scen|-ka 1 scene, sketch <scena ~DIM:fn
brac|-iszek 97 little brother <brat ~DIM:m #brother|little
katalizator 42 catalyst; catalytic converter
wstyd|-liwy 49 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
lider|-ka 1 leader (a woman) <lider ~SFX:fem
po-|kaź|-ny 8 sizeable <pokazać ~ADJ:alny
ogni|-owy 0 fire (as in fire door) <ogień ~ADJ:owy
koron|-ny 0 crown; clinching (of an argument); (świadek koronny) criminal who testifies in return for immunity <korona ~ADJ:ny
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
drug|-o-|rzęd|-ny 0 secondary, second-rate <drugi ~CMP:compound #second||rank
u-|mow|-ny 0 contractual; symbolic, notional <umowa ~ADJ:ny
rog|-al 502 croissant, crescent roll <róg #horn|(noun)
herezja 2 heresy
kobiec|-ość 7 femininity <kobiecy ~SFX:osc
kas|-jer|-ka 1 cashier (a woman) <kasjer #till|one who|female
zwierciadło 115 mirror (literary)
farb|-ować 70 to dye <farba =ufarbować ~VRB:ować
chilij|-ski 6 Chilean <Chile ~ADJ:ski
od-|stawać 931 to stick out; to differ from the rest <stać #off
kwintesencja 2 quintessence
wy-|cen|-a 5 valuation, quote <wycenić ~NOM:zero
czarn|-o-|księż|-nik 16 sorcerer <czarny ~CMP:compound #black||book
sucz|-ka 1 bitch (female dog) <suka ~DIM:fn
dobytek 29 belongings, worldly goods
nie-|log|-iczny 0 illogical <logiczny ~ADJ:neg
tost|-er 42 toaster <tost #|thing that
pretendent 34 contender, claimant
z-|wierzch|-ni|-ctwo 14 authority, leadership <zwierzchnik ~SFX:stwo
sceptycyzm 3 scepticism
opęt|-any 0 possessed <opętać ~PART:ny
narkoman 53 drug addict
od-|siad|-ka 1 stretch, time in prison (informal) <odsiadywać ~NOM:ek #the full time|sit
wiercić 306 to drill; (się) to fidget =wywiercić
plagiat 9 plagiarism
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
wariacja 2 variation (on a theme)
pantera 28 panther
przekładnia 37 gear, transmission
wulgar|-yzm 3 swear word <wulgarny ~INTL:ista
roz-|rach|-unek 29 reckoning, settling of accounts <rachunek #apart|reckon|(noun)
ob-|nos|-ić 918 (się) to flaunt, to parade (something: z) <nosić #all around
dwor|-ski 6 court, courtly <dwór ~ADJ:ski #court
nie-|korzyść 7 (na niekorzyść) to the disadvantage of <korzyść ~ADJ:neg
ze-|srać 51 (się) to shit oneself (vulgar) <srać #done
po-|równ|-awczy 17 comparative <porównać #||(adjective)
wy-|tycz|-yć 15 to mark out, to set (a route, a goal) =wytyczać #out|pole|(verb)
miel|-ony 19 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 63 to fund; to treat (someone to) =ufundować
spodziew|-any 0 expected <spodziewać ~PART:ny
zderzyć 109 (się) to collide, to crash (with: z) =zderzać
słom|-ka 1 drinking straw <słoma ~DIM:fn
nie-|natur|-alny 0 unnatural <naturalny ~ADJ:neg
mewa 5 seagull
hulaj|nog|-a 225 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
chałupa 5 cottage, hut
integrac|-yjny 0 integration; team-building <integracja ~INTL:yjny
styl|-izacja 2 outfit, styling <stylizować ~INTL:cja #style
u-|s-|praw|-nić 41 to improve, to make more efficient <sprawny =usprawniać #make|done|right|make
hebrajski 6 Hebrew
za-|wstydz|-ony 19 ashamed, embarrassed <zawstydzić ~PART:ny
fiut 181 dick, prick (vulgar)
błądz|-ić 286 to wander, go astray; to err <błąd =zabłądzić #|(verb)
owcz|-ar|-ek 112 sheepdog; (owczarek niemiecki) German shepherd <owca ~DIM:m #sheep|one who|little
żubr 128 bison (European)
ogrod|-nicz|-y 17 gardening, garden (as in garden centre) <ogrodnik
ortodoksyjny 0 orthodox
książęc|-y 17 princely, ducal <książę
kulminacyjny 0 culminating; (punkt kulminacyjny) climax
z-|męcz|-yć 15 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
przeciwpożarowy 0 fire-fighting, fire-prevention <pożar
piask|-owiec 108 sandstone <piasek
dywidenda 33 dividend
znamienny 0 significant, telling
krąż|-ownik 18 cruiser <krążyć ~SFX:nik
zdychać 66 to die, be dying (of an animal) =zdechnąć
logować 63 (się) to log in (to: do, na) =zalogować
remiza 5 fire station
odosobniony 19 isolated, solitary
ze-|stres|-ować 59 to stress somebody out; (się) to get stressed <stresować =stresować #done
nieudolny 0 inept, clumsy
cysterna 5 tanker; cistern
za-|mierz|-enie 4 intention, plan <zamierzać ~NOM:vn
z-|nie-|waż|-yć 15 to insult =znieważać #make|not|weigh|(verb)
mikser 42 mixer, blender
za-|radz|-ić 202 to remedy, to do something about (+ dative) <radzić #(faded)
u-|wieś|-ć 336 to seduce =uwodzić #away|lead
od-|naw|-iać 11 to renew, to renovate <odnowić =odnowić ~ASP:ipf #||keep …ing
abstrakcja 2 abstraction
pytan|-ko 57 little question (informal) <pytanie ~DIM:fn
stereotyp|-owy 0 stereotypical <stereotyp ~ADJ:owy
metropolita 96 metropolitan (archbishop)
antropologia 2 anthropology
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
prewenc|-yjny 0 preventive <prewencja ~INTL:yjny
zakon|-nik 16 monk <zakon ~SFX:nik
kur|-ka 1 little hen; chanterelle <kura ~DIM:fn
gimbaza 5 schoolkids (contemptuous slang) <gimnazjum
menda 33 crab louse; creep (offensive)
bujny 8 lush, luxuriant
koral|-owy 0 coral <koral ~ADJ:owy
świerk 13 spruce
trąb|-ić 1103 to blow (a trumpet); to hoot <trąba =zatrąbić #|(verb)
od-|por|-n|-ości|-owy 0 immune <odporność ~ADJ:owy
przy-|słowi|-owy 0 proverbial <przysłowie ~ADJ:owy
przy-|łącz|-ać 47 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf #||keep …ing
ogrod|-ni|-ctwo 14 gardening, horticulture <ogrodnik ~SFX:stwo
doktor|-ant 34 PhD student <doktorat #doctor|one who
wór 459 sack
miot|-ła 352 broom <mieść #sweep|thing for
kapitalny 0 superb; (remont kapitalny) complete overhaul
nurek 97 diver
kompan 53 companion, pal
bochenek 20 loaf
akredytacja 2 accreditation
tom|-ik 13 slim volume (of poems) <tom ~DIM:m
prost|-ak 214 boor <prosty ~SFX:agent
psych|-o-|terapia 2 psychotherapy <terapia ~CMP:compound #mind||therapy
pochodnia 37 torch (that burns)
dziecię 156 child (old, literary; today dziecko)
prze-|twór|-stwo 14 processing (of food) <przetworzyć ~SFX:stwo #over|make
z-|miażdżyć 15 to crush <miażdżyć =miażdżyć #done
za-|kod|-ować 10 to encode; to fix in one’s memory <kodować =kodować #done
grzesz|-ny 8 sinful <grzech ~ADJ:ny
żywioł|-owy 0 exuberant, spontaneous; (klęska żywiołowa) natural disaster <żywioł ~ADJ:owy
kuch|-ar|-ski 6 cookery <kucharz ~ADJ:ski
buź|-ka 685 little face; smiley (informal) <buzia ~DIM:fn
star|-ówka 1 the old town (informal) <stary
fawor|-yzować 12 to favour (unfairly) #favour
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
dar|czyń|-ca 44 donor <dar ~CMP:compound #gift|do
punkt|-acja 2 scoring, points <punkt ~INTL:cja
wielbić 169 to adore, to worship
projekt|-ant|-ka 1 designer (a woman) <projektant ~SFX:fem
siat|-k|-owy 0 net; (piłka siatkowa) volleyball <siatka ~ADJ:owy
zniewaga 61 insult
ows|-ian|-ka 1 porridge <owies #oats|of …|thing
chuligan 53 hooligan
dominikań|-ski 6 Dominican <dominikanin ~ADJ:ski #Dominican
za-|twierdzać 11 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
słab|-nąć 417 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
nie-|smacz|-ny 0 not tasty; in bad taste <smaczny ~ADJ:neg
flanka 756 flank
s-|kompromitować 10 to discredit; (się) to disgrace oneself <kompromitować =kompromitować #done
snuć 244 to spin (a yarn, plans); (się) to wander about; to drift (of smoke)
suwerenny 0 sovereign
liceal|-ista 36 secondary-school pupil <liceum #secondary school
kępa 5 clump, tuft
chrzan 3 horseradish
tajwań|-ski 6 Taiwanese <Tajwan ~ADJ:ski
oficyna 5 publishing house; back building
algierski 6 Algerian
sprzęgło 361 clutch (in a car)
myśl|-owy 0 mental, of thought <myśl ~ADJ:owy
krem|-owy 0 cream, creamy <krem ~ADJ:owy
obserwac|-yjny 0 observation <obserwacja ~INTL:yjny
nożyce 224 shears, large scissors <nóż
Zuzanna 5 a woman’s name
równ|-o-|waż|-ny 0 equivalent <równy ~CMP:compound #equal||weigh
u-|lecz|-yć 15 to cure, to heal (bookish) <leczyć #done
na-|ocz|-ny 0 seen with one’s own eyes; (naoczny świadek) eyewitness <oko ~ADJ:ny #on|eye
etiop|-ski 6 Ethiopian <Etiopia ~ADJ:ski
spekulować 283 to speculate
malin|-owy 0 raspberry <malina ~ADJ:owy
lot|-nik 16 airman <lot ~SFX:nik
u-|wiecz|-n|-ić 41 to immortalise, to capture (in a photo: na) <wieczny =uwieczniać ~VRB:ić #make
zainfekować 10 to infect
ubikacja 2 toilet
bałkań|-ski 6 Balkan <Bałkany ~ADJ:ski
kolorystyka 24 colour scheme <kolor
rat|-owni|-ctwo 14 rescue service, rescue work <ratownik ~SFX:stwo
debil|-izm 3 idiocy (offensive) <debil ~INTL:ista
od-|notow|-ywać 928 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 7 passivity <bierny ~SFX:osc
karmel 69 caramel
przy-|walić 164 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <walić =przywalać #onto
slang 13 slang
karaib|-ski 6 Caribbean <Karaiby ~ADJ:ski
malaria 2 malaria
po-|dyktować 59 to dictate <dyktować =dyktować #done
bomb|-owiec 108 bomber (aircraft) <bomba
muze|-alny 0 museum <muzeum ~INTL:alny
re-|socjal|-izacja 2 rehabilitation (of offenders) ~INTL:cja #again|social
mainstreamowy 0 mainstream (informal)
trzy|-dziest|-ka 1 (number) thirty; thirtieth birthday <trzydzieści #||thing
socjolog|-iczny 0 sociological <socjologia ~INTL:yczny
pelikan 71 pelican
wiel|-o-|funkcyj|-ny 0 multi-purpose, multifunctional <funkcja ~CMP:compound #many||function
ordynator 26 head of a hospital ward
sztylet 9 dagger
bliźni|-acz|-y 17 twin <bliźniak
kaktus 73 cactus
Ruś 476 Rus (the old East Slavic lands)
aniel|-ski 6 angelic <anioł ~ADJ:ski
w-|niebo|wzię|-cie 43 (Wniebowzięcie) the Assumption <niebo ~CMP:compound #into|heaven|take|…-ing
przygod|-owy 0 adventure <przygoda ~ADJ:owy
teka 24 briefcase, portfolio
pieczarka 1 button mushroom
gastronom|-iczny 0 catering, restaurant (as in restaurant trade) <gastronomia ~INTL:yczny
zbieżn|-ość 7 coincidence, convergence <zbieżny ~SFX:osc
prze-|rodz|-ić 1012 (się) to turn, to develop (into: w) <rodzić =przeradzać #over again
hulać 80 to rage, to blow (of wind); to live it up
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
nie-|godny 0 unworthy (of: GEN) <godny ~ADJ:neg
głóg 242 hawthorn
nie-|pod-|waż|-alny 0 indisputable <podważać ~ADJ:alny #not|under|lever
rewolwer 30 revolver
za-|marz|-nąć 594 to freeze (over) <marznąć =zamarzać #over
bursztyn 3 amber
mdłości 348 nausea
wymrzeć 275 to die out =wymierać
rokowa|-nie 4 prognosis; (rokowania) negotiations <rokować ~NOM:vn
macierzyński 6 maternal; (urlop macierzyński) maternity leave
brzemię 257 burden
reformacja 2 the Reformation
cwany 709 crafty, sly (informal)
rubin 3 ruby
błazen 667 clown, fool
za-|imponować 90 to impress <imponować =imponować ~ASP:pf
efekt|-owny 8 spectacular, striking <efekt ~ADJ:ny
prewencja 2 prevention; riot police
mokr|-adło 115 marsh, wetland <mokry #wet|thing
szczuć 592 to set (a dog on somebody: INS ACC); to stir up hatred (against: na) =poszczuć
musz|-ka 1 bow tie; little fly <mucha ~DIM:fn
zażenowanie 4 embarrassment
nie-|za-|wis|-ł|-ość 7 independence (of judges) <niezawisły ~SFX:osc #not|(faded)|hang
mustang 55 mustang
inwalida 791 disabled person (dated, can offend; today osoba z niepełnosprawnością)
przymocować 10 to fix, fasten (to: do)
koron|-acja 2 coronation <korona ~INTL:cja
o-|sąd 35 judgement <osądzić #(faded)|judge
podwalina 5 (podwaliny) foundations
kobra 28 cobra
s-|poc|-ić 231 (się) to get sweaty <pocić =pocić #done
przed-|szkol|-ny 0 nursery-school <przedszkole ~ADJ:ny
roz-|puszcz|-aln|-ik 18 solvent <rozpuszczać #apart|let|(adjective)|thing
pod-|staw|-ka 1 stand, coaster <podstawić ~NOM:ek
kuratorium 65 education office (of a region)
hetman 53 hetman, commander of the old Polish army; queen (in chess)
woł|-owy 0 beef (made of) <wół ~ADJ:owy
eter 30 ether; (w eterze) on the air
u-|s-|praw|-n|-ienie 4 improvement (making something work better) <usprawnić ~NOM:vn
groch 89 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
rzemieśl|-nicz|-y 17 craft, artisan <rzemieślnik
jak|-ości|-owy 0 qualitative, quality <jakość ~ADJ:owy
wydobyć 245 to extract, to get out; to mine; (się) to get out, to come out (of: z) =wydobywać
cynamon 3 cinnamon
s-|cal|-ić 52 to merge, to unite <cały =scalać ~VRB:ić #make
ułan 53 uhlan, lancer
nie-|wy-|klucz|-ony 19 (niewykluczone, że …) it may well be that …, it cannot be ruled out <wykluczyć ~ADJ:neg #not|out|lock|…-ed
zboż|-owy 0 grain, cereal <zboże ~ADJ:owy
żółt|-ko 57 (egg) yolk <żółty #|thing
kompaktowy 0 compact
śwież|-ość 7 freshness <świeży ~SFX:osc
figa 61 fig
kalkulacja 2 calculation
przemyt|-nik 16 smuggler <przemyt ~SFX:nik
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 11 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
delegat|-ura 28 branch office <delegat #|-ure
oszczerstwo 14 slander
libij|-ski 6 Libyan <Libia ~ADJ:ski
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 6 swimming <pływak ~ADJ:ski
zad 35 rump (of an animal); backside (crude)
o-|barcz|-yć 15 to burden, to saddle (with: INS) <bark =obarczać #(faded)|shoulder|(verb)
gnida 33 nit; scumbag (offensive)
wy-|nagrodzić 246 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
charyzmatyczny 0 charismatic
aspiracja 2 aspiration
locha 129 sow
przeciw-|działać 23 to counteract, to prevent <działać #against
wyraz|-isty 130 expressive, distinct <wyraz ~ADJ:aty #expression|full of …
kol|-ar|-ski 6 cycling <kolarz ~ADJ:ski
od-|pust 86 indulgence; parish fair <odpuścić #away|let
zenit 9 zenith
o-|płak|-iwać 435 to mourn, to weep over <opłakać =opłakać ~ASP:ipf
płaz 71 amphibian
Amazonka 178 the Amazon (the river)
receptor 42 receptor
manifest|-ować 45 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
wy-|trwać 123 to hold out, to persevere (in: w) <trwać #to the end
meld|-unek 29 report; registration (of address) <meldować ~NOM:ek
nie-|ciekawy 0 uninteresting, dull; bad, dodgy (of a situation, a district) (informal) <ciekawy ~ADJ:neg
asortyment 9 range (of goods)
proro|-ctwo 14 prophecy <prorok ~SFX:stwo
u-|łask|-aw|-ienie 4 pardon <ułaskawić ~NOM:vn
pępek 20 navel, belly button
bury 170 dun, greyish-brown
mieszkan|-ko 57 little flat <mieszkanie ~DIM:fn
z-|marszcz|-ka 1 wrinkle <zmarszczyć ~NOM:ek #done|wrinkle|thing
żyrafa 5 giraffe
pęcherz|-yk 18 bubble; small blister; (pęcherzyk żółciowy) gall bladder <pęcherz ~DIM:m
bieda|-ctwo 14 poor thing <biedak ~SFX:stwo #poor
sadz|-onka 1 seedling <sadzić ~NOM:ek #plant|(noun)
ob-|licz|-eni|-owy 0 computing (as in computing power) <obliczenie ~ADJ:owy
adresat 34 addressee <adres
poganin 146 pagan
spocząć 1059 to rest, to sit down =spoczywać
egzorcyzm 3 exorcism
Duń|-czyk 16 Dane <Dania ~SFX:inhab
za-|chci|-anka 1 whim, craving <zachcieć ~NOM:ek #starting|want|thing
lustrz|-any 0 mirror <lustro #|(adjective)
śród-|ziemn|-o-|mor|-ski 6 Mediterranean <morski ~CMP:compound #middle|land||sea
u-|trwa|-l|-ać 11 to make permanent, to consolidate; to record <utrwalić =utrwalić ~ASP:ipf #|||keep …ing
tętn|-icz|-y 17 arterial <tętnica #pulse
font 253 font
po-|myśl|-n|-ość 7 prosperity, good fortune <pomyślny ~SFX:osc
wy-|cisnąć 188 to squeeze (out) <cisnąć =wyciskać #out
kos|-ić 299 to mow <kosa =skosić #|(verb)
po-|żreć 998 to devour <żreć =pożerać #to the end
drążyć 98 to hollow out; to keep probing =wydrążyć
Ślązak 16 Silesian (a man) <Śląsk
pod-|tekst 86 subtext, hidden meaning <tekst #under|text
przyrządzać 47 to prepare, make (food) =przyrządzić
pod-|zespół 297 component, sub-assembly <zespół #under|assembly
rzeź|-nia 37 slaughterhouse <rzeź ~SFX:place
strateg 171 strategist <strategia
walec 268 cylinder; steamroller
Bułgar 26 Bulgarian (a man) <Bułgaria
lustracja 2 vetting (for ties to the communist secret police)
warkocz 56 plait, pigtail
od-|jebać 192 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <jebać #off
karaluch 298 cockroach
sanie 1038 sleigh, sledge
botaniczny 0 botanical
arbuz 73 watermelon
przy-|rzec 578 to promise solemnly (to: DAT) <rzec =przyrzekać #to
protestan|-cki 6 Protestant <protestant ~ADJ:ski
z-|bocz|-ony 19 perverted (informal) <zboczyć ~PART:ny #off|side
po-|gwałcić 75 to violate (rights, the law) <gwałcić #done|violate
wiersz|-yk 18 little poem, rhyme <wiersz ~DIM:m
ewaluacja 2 evaluation
audiobook 180 audiobook
upal|-ny 8 scorching, sweltering <upał ~ADJ:ny
premier|-owy 0 premiere, first-run <premiera ~ADJ:owy
husaria 2 hussars (the winged cavalry)
komiczny 8 comical
hejt|-er 26 hater (online) (informal) <hejt #|one who
parter|-owy 0 single-storey <parter ~ADJ:owy
sygnatariusz 31 signatory
tulipan 195 tulip
po-|żegn|-alny 0 farewell <pożegnać ~ADJ:ny #done|bless
orientalny 0 oriental
wysep|-ka 1 islet <wyspa ~DIM:fn
po-|słan|-iec 161 messenger <posłać #done|send|one who
ojc|-ostwo 14 fatherhood, paternity <ojciec ~SFX:stwo
szczypta 21 a pinch (of salt)
kapitulacja 2 surrender
wymazać 626 to erase, rub out =wymazywać
sterta 21 pile, heap
myśl|-iciel 82 thinker <myśleć ~SFX:agent
drąż|-ek 20 bar, lever <drąg ~DIM:m
optyka 24 optics; point of view
kas|-jer 26 cashier <kasa #till|one who
banał 48 platitude
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
uderz|-eni|-owy 0 strike; (fala uderzeniowa) shock wave <uderzenie ~ADJ:owy
dziur|-awy 0 full of holes, leaky <dziura #hole|full of …
stron|-nicz|-y 17 biased, partial <stronnik #side|the … one
goić 527 (się) to heal =zagoić
mężatka 1 married woman <mąż
słoma 5 straw
restrykc|-yjny 0 strict, restrictive <restrykcja ~INTL:yjny
spod|-ek 20 saucer <spód ~DIM:m #bottom|little
alarm|-ować 45 to alert, to raise the alarm <alarm =zaalarmować ~VRB:ować
koł|-owy 0 circular; (ruch kołowy) vehicle traffic <koło ~ADJ:owy
trój|wymiar|-owy 0 three-dimensional <wymiar ~CMP:compound #three|dimension
tłum|-ik 18 silencer <tłumić ~NOM:ek
wzajemn|-ość 7 returned feeling, reciprocity <wzajemny ~SFX:osc
pił|-eczka 1 little ball <piłka ~DIM:fn
głaskać 764 to stroke, pat =pogłaskać
świń|-ski 6 pig’s; dirty (informal) <świnia ~ADJ:ski
danina 5 levy, tribute
awokado 54 avocado
rugby 54 rugby
siku 54 wee (a child’s word: chcę siku, zrobić siku) <sikać
za-|apel|-ować 464 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
ruch|-owy 0 motor, movement <ruch ~ADJ:owy
u-|wielb|-ienie 4 adoration, worship <wielbić ~NOM:vn
publicyst|-yka 24 opinion journalism <publicysta ~INTL:yka
hawaj|-ski 6 Hawaiian <Hawaje ~ADJ:ski
o-|swo|-ić 152 to tame; (się) to get used (to: z) <swój =oswajać ~VRB:ić #make|one’s own
mniemać 76 to believe, to suppose (bookish)
równ|-ik|-owy 0 equatorial <równik ~ADJ:owy #equal|thing|of …
kataloński 6 Catalan
do-|szuk|-iwać 734 (się) to look for, to try to see (in: w) <doszukać =doszukać ~ASP:ipf
certyfik|-acja 2 certification <certyfikat ~INTL:cja #certify|-tion
instrument|-alny 0 instrumental <instrument ~INTL:alny
inwaz|-yjny 0 invasive <inwazja ~INTL:yjny
rozterka 1 dilemma, inner conflict
szlaban 3 barrier; grounding (as a punishment)
Belg 196 Belgian (a man) <Belgia
wiesz|-ak 18 hanger, coat rack <wieszać #|thing
prze-|mijać 66 to pass, be fleeting (bookish) <mijać =przeminąć #through
klaps 71 slap, smack
den|-ny 0 bottom; lousy (informal) <dno ~ADJ:ny
policj|-ant|-ka 1 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 46 eightieth <osiemdziesiąt
olej|-ny 0 oil (as in oil paint) <olej ~ADJ:ny
chłod|-nica 27 radiator (of a car) <chłodzić #chill|thing
agitacja 2 agitation, canvassing
embargo 67 embargo
wz-|burz|-yć 15 to agitate, outrage <burzyć =wzburzać #up
szczęści|-ar|-a 28 lucky woman (informal) <szczęściarz
s-|tęp|-ić 40 to blunt; (się) to go blunt <tępić #done
za-|chęc|-ający 17 encouraging, inviting <zachęcać ~PART:acy
latynoski 6 Latin American, Latino
dusz|paster|-stwo 14 pastoral care, chaplaincy <duszpasterz ~SFX:stwo
z-|mysł|-owy 0 sensual; sensory, of the senses <zmysł ~ADJ:owy
po-|dążyć 109 to follow, to head (for) <dążyć =podążać #off|head for
szorty 84 shorts
sentyment|-alny 0 sentimental <sentyment ~INTL:alny
rajstopy 95 tights
na-|trafić 563 to come across, to hit upon (na) <trafić =natrafiać #onto
wy-|słan|-nik 16 envoy <wysłać ~SFX:nik
za-|truć 101 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <truć =zatruwać #done
bunt|-ować 45 to incite, to stir up; (się) to rebel (against: przeciw) <bunt =zbuntować ~VRB:ować
na-|dążyć 64 to keep up (with: za) <dążyć =nadążać
za-|baw|-iać 23 to entertain <zabawić =zabawić ~ASP:ipf #||keep …ing
towarzysz|-ka 1 companion, comrade (a woman) <towarzysz ~SFX:fem
ćma 718 moth
o-|pancerz|-ony 19 armoured <pancerz #all around|armour|(adjective)
po-|dróż|-nicz|-y 17 travel (as in travel book) <podróżnik
sol|-ny 0 salt <sól ~ADJ:ny
kaprys 3 whim
nie-|akt|-ywny 0 inactive <aktywny ~ADJ:neg
totalitar|-yzm 3 totalitarianism <totalitarny ~INTL:ista
bez-|wartości|-owy 0 worthless <wartość ~ADJ:owy #without|value
z-|reform|-ować 10 to reform <reformować =reformować #done
pusz|-ysty 130 fluffy; plump (of people, a euphemism) <puch ~ADJ:aty
spacja 2 space bar, space (in typing)
peleryna 5 cape, cloak
na-|wrót 271 recurrence, relapse <nawrócić #(faded)|turn
palm|-owy 0 palm <palma ~ADJ:owy
róż|-ańc|-owy 0 rosary <różaniec ~ADJ:owy #rose|(noun)|of …
prze-|win|-ienie 4 offence, misconduct <przewinić ~NOM:vn
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
wiśni|-owy 0 cherry <wiśnia ~ADJ:owy
bojkot|-ować 63 to boycott <bojkot =zbojkotować ~VRB:ować
pestycyd 35 pesticide
aneksja 2 annexation
pościelić 164 to make (a bed) =ścielić
zbrodni|-czy 17 criminal, murderous <zbrodnia #|(adjective)
trefl 145 clubs (in cards)
feniks 71 phoenix
cieśn|-ina 5 strait <ciasny #tight|(noun)
dietet|-yczny 0 diet, low-calorie <dieta ~INTL:yczny
afgań|-ski 6 Afghan <Afganistan ~ADJ:ski
mgnienie 4 (w mgnieniu oka) in the blink of an eye
dłuż|-nik 16 debtor <dług ~SFX:nik
obława 5 manhunt, round-up
do-|równ|-ywać 508 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 1 (menstrual) period <miesiąc #month|thing
metamorfoza 5 metamorphosis, makeover
zdrów|-ko 57 health (affectionate); (na zdrówko!) cheers! <zdrowie ~DIM:fn
kapać 388 to drip
słowik 55 nightingale
dźwig 13 crane (a machine) <dźwigać
enklawa 5 enclave
piask|-ownica 27 sandpit <piasek #|thing
goń|-czy 17 (list gończy) wanted notice; (pies gończy) hound <gonić #|(adjective)
obiektyw|-izm 3 objectivity <obiektywny ~INTL:ista #objective|-ism
tabel|-ka 1 small table (of figures), grid <tabela ~DIM:fn
lombard 35 pawnshop
s-|kry|-ty 140 secretive <skryć ~PART:ny #done|cover, hide
eskadra 28 squadron
Helsinki 137 Helsinki
wy-|rozumia|-ły 133 understanding, forbearing <rozumieć #to the end|understand|…-ed
trop|-ić 169 to track, to hunt <trop =wytropić #|(verb)
tętno 14 pulse
za-|zna|-ć 123 to experience, to know (GEN) <znać =zaznawać #(faded)
po-|jeździć 982 to ride or drive for a while <jeździć #a while
kamuflaż 85 camouflage
apogeum 65 peak, height (of a crisis, of fame)
etui 54 case (for glasses, a phone)
placebo 54 placebo
warmiński 6 of Warmia (a region in the north)
drg|-awka 1 (drgawki) convulsions <drgać #tremble|(noun)
sygnal|-izacja 2 signalling, signals; traffic lights <sygnalizować ~INTL:cja #signal
dewiza 5 motto; (dewizy) foreign currency
patogen 3 pathogen
steryd 35 steroid
ofensyw|-ny 8 attacking, offensive <ofensywa ~ADJ:ny
gośc|-in|-n|-ość 7 hospitality <gościnny ~SFX:osc
gołąb|-ek 112 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
socjal|demokrat|-a 96 social democrat <demokrata ~CMP:compound #social|democrat
do-|pal|-acz 56 (dopalacze) legal highs; afterburner ~SFX:tool #extra|burn
otyły 50 obese <tyć
folk 13 folk (music)
od-|bit|-ka 1 print (of a photo) <odbić ~NOM:ek
spacer|-ek 29 stroll <spacer ~DIM:m
pasjon|-ować 135 to fascinate; (się) to be passionate about <pasja ~VRB:ować
poemat 9 long poem
wentylac|-yjny 0 ventilation <wentylacja ~INTL:yjny
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
w-|trącić 75 to throw in (a remark); (się) to interfere <trącić =wtrącać #in
o-|pał 48 fuel (for heating) <palić #(faded)|burn
wegetarianin 146 vegetarian
wędka 1 fishing rod
przyrządzić 60 to prepare, make (food) =przyrządzać
powierzchowny 8 superficial
ode-|tch|-nąć 72 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
fenomen|-alny 0 phenomenal <fenomen ~INTL:alny
rzeź|-b|-ić 606 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
defilada 33 military parade
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
szantaż|-ować 63 to blackmail <szantaż =zaszantażować ~VRB:ować
prowincjon|-alny 0 provincial <prowincja ~INTL:alny
motor|-owy 0 motor; (as a noun) tram driver <motor ~ADJ:owy #motor|of …
rytual|-ny 0 ritual <rytuał ~ADJ:ny
symetr|-yczny 0 symmetrical <symetria ~INTL:yczny
ślub|-owa|-nie 4 vow, oath-taking <ślubować ~NOM:vn #vow|(verb)|…-ing
brokuł 48 broccoli
jaj|-nik 18 ovary <jajo ~SFX:nik
charyzma 5 charisma
gospoda 114 inn
archeologia 2 archaeology
we-|pchnąć 88 to push in, stuff in; (się) to push in, to jump the queue <pchnąć =wpychać #in
maryj|-ny 0 of the Virgin Mary <Maryja ~ADJ:ny
fizjologia 2 physiology
zwarcie 43 short circuit; clinch
autopsja 2 autopsy; (z autopsji) from one’s own experience
garnizon 3 garrison
za-|sil|-ić 52 to power, to supply, to feed <siła =zasilać #make||(verb)
pod-|nieb|-ienie 4 palate, roof of the mouth <niebo #under|heaven|(noun)
trampolina 5 trampoline; springboard
reporter|-ka 1 reporter (a woman) <reporter ~SFX:fem
ewoluc|-yjny 0 evolutionary <ewolucja ~INTL:yjny
owiecz|-ka 1 little sheep, lamb <owca ~DIM:fn #sheep|little
u-|zdoln|-iony 19 talented, gifted <zdolny #make|able|(adjective)
śliski 6 slippery
wieczerz|-a 189 supper (literary); (Ostatnia Wieczerza) the Last Supper <wieczór
łudzić 286 to delude; (się) to have illusions
roztocze 100 dust mite (also roztocz); (Roztocze) hills in the south-east
rampa 5 ramp, loading platform
praw|-owity 46 rightful, legitimate <prawo #right|(adjective)
Żyd|-ówka 1 Jewish woman <Żyd ~SFX:fem #Jew|female
korekt|-or 42 concealer; correction fluid <korekta #|thing that
orda 33 horde
imponować 126 to impress =zaimponować
klaskać 814 to clap
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 40 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 67 pasture
miejsc|-ówka 1 seat reservation (on a train); (informal) a good spot, place <miejsce
za-|protest|-ować 62 to protest <protestować =protestować ~ASP:pf
wid|-owisk|-owy 0 spectacular <widowisko ~ADJ:owy
atlanty|-cki 6 Atlantic <Atlantyk ~ADJ:ski
referencja 2 (referencje) references (from an employer)
nie-|publ|-iczny 0 private, non-public <publiczny ~ADJ:neg
nie-|mow|-l|-ak 55 baby (informal) <niemowlę ~SFX:agent
skąpy 49 stingy; scanty
lec 350 to lie down, to fall (literary)
takt 9 tact; beat, bar (in music)
saper 26 sapper, bomb-disposal soldier
rajd|-owy 0 rally <rajd ~ADJ:owy
styl|-izować 63 to style (as: na) <styl ~VRB:ować
liberal|-izacja 2 liberalisation <liberalny ~INTL:cja #liberal
sam|-o-|dziel|-n|-ość 7 independence, self-reliance <samodzielny ~SFX:osc
zwalać 25 to knock down; to put (the blame) on (informal) =zwalić
z-|minimal|-izować 10 to minimise <minimalizować =minimalizować #done
wydra 28 otter
zawiść 7 envy, spite
partyzan|-cki 6 guerrilla, partisan <partyzant ~ADJ:ski
proteza 5 artificial limb; denture
po-|rab|-iać 22 to be up to (co porabiasz?: what are you up to?) (informal) <robić ~ASP:ipf #(faded)||keep …ing
eliksir 30 elixir
krasnal 830 garden gnome, dwarf
czarnuch 496 racist slur for a Black person (very offensive) <czarny
nie-|śmiert|-eln|-ość 7 immortality <nieśmiertelny ~SFX:osc
pań|-stw|-ow|-ość 7 statehood <państwowy ~SFX:osc
szkl|-arnia 37 greenhouse <szkło ~SFX:place
nerw|-ica 27 neurosis <nerw #|thing
prost|-ować 12 to straighten; to put right (an error) <prosty =wyprostować ~VRB:ić #straight|make
filtr|-acja 2 filtration <filtrować ~INTL:cja
różdżka 1 wand
konsum|-en|-cki 6 consumer (as in consumer rights) <konsument ~ADJ:ski
wy-|piek 13 (wypieki) baking, cakes; flushed cheeks <wypiec #done|bake
paramilitarny 0 paramilitary
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 892 (się) to take revenge =zemścić
opat 34 abbot
Karpaty 95 the Carpathians
gwarant 34 guarantor <gwarancja
polsk|-o-|języcz|-ny 0 Polish-language, Polish-speaking <język ~CMP:compound #Polish||language
zbór 81 Protestant church, congregation
fałszer|-stwo 14 forgery <fałszerz ~SFX:stwo #forger
po-|działać 51 to work, to have an effect (on: na) <działać #done
bakter|-yjny 0 bacterial <bakteria ~INTL:yjny
roz-|jaśn|-ić 41 to brighten, lighten; (się) to brighten up, to clear <jasny =rozjaśniać ~VRB:ić #make
morela 890 apricot
skór|-ny 0 skin <skóra ~ADJ:ny
star|-o-|pol|-ski 6 Old Polish <polski ~CMP:compound #old||Polish
flaszka 1 bottle (of vodka) (informal)
potęg|-ować 12 to intensify; (się) to grow, to intensify <potęga =spotęgować ~VRB:ować
bież|-nia 37 running track; treadmill <bieg ~SFX:place
do-|równ|-ać 123 to equal, to match up to <równy =dorównywać #up to||(verb)
u-|śmiesz|-ek 29 smirk <uśmiech ~DIM:m
mrugać 23 to blink, to wink =mrugnąć
kichać 32 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
pop|kultur|-a 28 pop culture <kultura ~CMP:compound #pop|culture
bez-|załog|-owy 0 unmanned <załoga ~ADJ:owy #without|crew
u-|publ|-iczn|-ić 41 to make public <publiczny =upubliczniać ~VRB:ić #make
nie-|na-|rusz|-ony 19 intact, untouched <naruszyć ~ADJ:neg #not|(faded)|move|…-ed
hojny 8 generous
kontr-|atak 13 counter-attack <atak #against|attack
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
bez-|barw|-ny 0 colourless <barwa ~ADJ:ny #without|colour
hipermarket 9 hypermarket
u-|ogól|-n|-ić 41 to generalise <ogólny =uogólniać ~VRB:ić #make
antropolog 647 anthropologist <antropologia
playlista 179 playlist
ustaw|-o-|daw|-stwo 14 legislation <ustawa ~CMP:compound #law||give
Bombaj 168 Mumbai, Bombay
plazma 5 plasma
paździer|-nik|-owy 0 October <październik ~ADJ:owy
s-|kład|-nia 37 syntax <składać #together|put|(noun)
mamut 181 mammoth
wy-|dal|-ać 47 to expel; to excrete <wydalić =wydalić ~ASP:ipf #out|far|(verb)
galicyjski 6 Galician
butla 2 gas cylinder; large bottle
prze-|łyk 13 gullet, oesophagus <przełykać #through|swallow
o-|włos|-iony 19 hairy <włos #all over|hair
szkod|-liw|-ość 7 harmfulness <szkodliwy ~SFX:osc
siostrz|-enica 27 niece (a sister’s daughter) <siostra #sister|daughter of
roz-|rastać 23 (się) to grow, to spread <rozrosnąć =rozrosnąć ~ASP:ipf
układ|-anka 1 jigsaw puzzle <układać ~NOM:ek
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
kompresja 2 compression
aula 2 assembly hall
laik 16 layman
dziedziczny 0 hereditary
refleks 3 reflexes; glint, highlight
tele|turniej 74 quiz show (on TV) <turniej ~CMP:compound #TV|tournament
ciarka 1 (ciarki) shivers, goose pimples
par|-ka 1 couple (informal); parka (coat) <para ~DIM:fn
wy-|strzał 48 shot, bang (of a gun) <wystrzelić #out|shot
hiena 5 hyena
kop|-iec 108 mound <kopać #dig|thing
blondyn 53 blond man
sol|-ista 36 soloist <solo ~INTL:ista
wy-|bran|-iec 161 the chosen one <wybrać ~SFX:agent
rentgenowski 6 X-ray <rentgen
przedsionek 20 vestibule, porch
wrzask 13 scream, yell
rycz|-eć 144 to roar; to bawl <ryk #|(verb)
kościół|-ek 20 little church <kościół ~DIM:m #church|little
motyl|-ek 112 little butterfly; butterfly (a swimming stroke) <motyl ~DIM:m
prze-|śledz|-ić 202 to trace, to follow through <śledzić #through
ryza 5 ream (of paper)
wy-|druk 13 printout <wydrukować #out|print
rod|-owy 0 family, ancestral <ród ~ADJ:owy
wy-|rocz|-nia 37 oracle <wyrok ~SFX:place #out|pronounce
eucharystia 2 the Eucharist
bufet 9 buffet, snack bar
mal|-usz|-ek 148 little one, tot <maluch ~DIM:m
obroża 189 (dog) collar
plener|-owy 0 open-air <plener ~ADJ:owy
gitar|-owy 0 guitar <gitara ~ADJ:owy
negatyw 3 negative (in photography)
namiot|-owy 0 tent, for tents <namiot ~ADJ:owy
drwić 399 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 1 freezer <zamrażać ~SFX:tool
bicz 659 whip <bić
od-|mien|-n|-ość 7 otherness, difference <odmienny ~SFX:osc
ciał|-ko 57 little body; corpuscle <ciało ~DIM:fn
trunek 29 drink (alcoholic)
satysfakcjon|-ujący 17 satisfying <satysfakcjonować ~PART:acy
prze-|giąć 369 to go too far (informal); to bend <giąć =przeginać #too much
bajzel 471 mess (informal)
salut 9 salute
kier|-unk|-owy 0 directional; (numer kierunkowy) dialling code <kierunek ~ADJ:owy
pierw|-o-|wzór 81 original, prototype <wzór ~CMP:compound #first||pattern
traw|-ka 1 weed, grass (cannabis) (informal) <trawa ~DIM:fn
ster|-ownik 18 driver (software); controller <sterować ~SFX:nik
Everest 474 (Mount) Everest
śmigać 22 to dart, to whizz =śmignąć
czesne 497 tuition fee
ir-|racjon|-alny 0 irrational <racjonalny #not|reason|(adjective)
imbir 30 ginger
drwal 82 woodcutter, lumberjack
siat|-k|-ar|-ski 6 volleyball <siatkarz ~ADJ:ski
sprężyna 5 spring (a coil)
ws-|pin|-aczk|-owy 0 climbing <wspinaczka ~ADJ:owy
nie-|fortun|-ny 0 unfortunate, ill-judged ~ADJ:ny #not|luck
slumsy 84 slums
wy-|kąp|-ać 200 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 17 striking <uderzać ~PART:acy
rachu|-ba 5 calculation, count <rachunek ~SFX:ba #count|(noun)
nie-|długi 223 short, not long <długi ~ADJ:neg
liz|-ak 18 lollipop <lizać #|thing
rabunek 29 robbery
do-|piln|-ować 90 to see to it, to make sure (it gets done) <pilnować #done
sposob|-n|-ość 7 opportunity <sposób ~SFX:osc #way|(adjective)
pasywny 0 passive
tunezyj|-ski 6 Tunisian <Tunezja ~ADJ:ski
dietet|-yk 16 dietitian <dieta #|one who
rzecz|-ny 0 river <rzeka ~ADJ:ny
myl|-ny 0 wrong, mistaken <mylić ~ADJ:ny
saski 6 Saxon
płyt|-owy 0 record (as in record company) <płyta ~ADJ:owy
pod-|niec|-enie 4 excitement, arousal <podniecić ~NOM:vn
oscylować 126 to oscillate, to hover (around: wokół)
bez-|sens 3 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
klin 73 wedge; hair of the dog (a drink against a hangover, informal)
nominalny 0 nominal, face (as in face value)
czas|-o-|chłon|-ny 0 time-consuming <czas ~CMP:compound #time||absorb
za-|ocz|-ny 0 part-time, at weekends (of studies); in absentia (of a judgment) <oko ~ADJ:ny #behind|eye
amin|-o-|kwas 3 amino acid <kwas ~CMP:compound #amine||acid
rozbój 120 robbery
nadzienie 4 filling, stuffing
broker 26 broker
po-|kłócić 231 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
Bratysława 105 Bratislava
mandarynka 1 mandarin, tangerine
leszcz 208 bream; loser (slang)
przed-|termin|-owy 0 early, ahead of schedule <termin ~ADJ:owy #before|deadline
wy-|czerpać 131 to exhaust, to use up; (się) to run out, to be used up <czerpać =wyczerpywać #to the end
zacisnąć 188 to tighten, clench =zaciskać
przed-|staw|-iciel|-stwo 14 agency, representation <przedstawiciel ~SFX:stwo
siostrz|-any 0 sister, sisterly <siostra #|(adjective)
metropolit|-alny 0 metropolitan <metropolia ~INTL:alny
teolog 425 theologian <teologia
doktor|-an|-cki 6 PhD, doctoral <doktorant ~ADJ:ski
in-|scen|-izacja 2 staging; re-enactment <scena ~INTL:cja #into|stage
po-|szy|-cie 43 covering; undergrowth <szyć ~NOM:vn #over|sew
egzekuc|-yjny 0 debt-recovery, enforcement; (pluton egzekucyjny) firing squad <egzekucja ~INTL:yjny
wy-|kład|-nia 37 interpretation (of the law) <wykładać #out|lay|(noun)
z-|bankrut|-ować 59 to go bankrupt <bankrutować =bankrutować #done
osobliwy 49 peculiar
grab|-ież 93 plunder, looting <grabić #plunder|(noun)
szyj|-ny 0 neck, cervical <szyja ~ADJ:ny
rekrut 34 recruit
interpunkcja 2 punctuation
nokaut 9 knockout
dent|-yst|-yczny 0 dental <dentysta ~INTL:yczny
posag 13 dowry
strugać 32 to whittle; to peel
pieter 966 fright (informal; only in: mieć pietra, to be scared stiff)
srogi 456 severe, stern
namiestnik 16 governor (of a province)
przypał 48 trouble, embarrassment (slang)
o-|strzelać 38 to fire at, to shell <strzelać #all over
gnoj|-ek 148 little shit (offensive) <gnój ~DIM:m
Kaszuby 95 Kashubia (the lake country near Gdańsk)
wy-|ją|-t|-k|-ow|-ość 7 uniqueness <wyjątkowy ~SFX:osc
slajd 35 slide (in a presentation)
dyrygent 34 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
s-|pływ 3 canoe trip (down a river); outflow <spłynąć #down|flow
meteor 30 meteor
s-|komplikować 10 to complicate; (się) to get complicated <komplikować =komplikować ~ASP:pf
płyn|-n|-ość 7 fluency; liquidity <płynny ~SFX:osc
niewiasta 907 woman (old-fashioned)
licencja|-cki 6 bachelor’s (of a degree) <licencjat ~ADJ:ski
po-|dłuż|-ny 0 oblong, lengthwise <długi ~ADJ:ny #along|long
bez-|warunk|-owy 0 unconditional <warunek ~ADJ:owy #without|condition
prze-|platać 11 to interweave; (się) to alternate <przepleść =przepleść ~ASP:ipf
stylist|-ycz|-ny 0 stylistic <stylistyka ~ADJ:ny
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
po-|mysł|-ow|-ość 7 inventiveness <pomysłowy ~SFX:osc
od-|śwież|-ać 227 to refresh, freshen up <odświeżyć =odświeżyć ~ASP:ipf #||keep …ing
opium 54 opium
za-|win|-ić 280 to be at fault, to be to blame <wina #(faded)||(verb)
po-|wódz|-two 14 legal action, claim (in court) <powód ~SFX:stwo
mal|-ec 550 little boy, small child <mały ~SFX:agent
nie-|do-|skon|-ał|-ość 7 imperfection <niedoskonały ~SFX:osc
kartofel 162 potato (the usual word is ziemniak)
wy-|kop|-alisko 67 (wykopaliska) archaeological dig, finds <wykopać #out|dig
z-|rozpacz|-ony 19 desperate, in despair <rozpacz #(faded)|despair|(adjective)
pod-|ręcz|-ny 0 hand (as in hand luggage), handy <ręka ~ADJ:ny #by|hand
urzęd|-nicz|-y 17 clerical, civil-service <urzędnik
raport|-ować 63 to report <raport =zaraportować ~VRB:ować
u-|by|-tek 29 loss; cavity (in a tooth) <ubyć ~NOM:ek #away|be
dowcip|-ny 8 witty <dowcip ~ADJ:ny
franciszk|-anin 233 Franciscan (friar) <Franciszek #Francis|follower of
pustkowie 79 wilderness, wasteland <pustka
za-|piek|-anka 1 casserole; toasted baguette with mushrooms and cheese <zapiekać ~NOM:ek #over|bake
czkawka 1 hiccups
gniew|-ać 22 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
wibr|-ator 42 vibrator <wibrować #|thing that
Andersen 68 Andersen (a surname)
s-|kłamać 192 to lie, tell lies <kłamać =kłamać ~ASP:pf
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
po-|niż|-yć 15 to humiliate <niski =poniżać ~VRB:ić #make|low|make
las|-ek 29 little wood, grove <las ~DIM:m
stymul|-acja 2 stimulation <stymulować ~INTL:cja
u-|bez-|piecz|-yciel 82 insurer <ubezpieczyć ~SFX:agent
pod-|palać 47 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
s-|powoln|-ić 41 to slow (something) down <powolny =spowalniać #make|slow|make
smuga 61 streak, trail
cywilizac|-yjny 0 of civilisation <cywilizacja ~INTL:yjny
roze-|zna|-nie 4 knowledge (of how things stand) <rozeznać ~NOM:vn
klacz 93 mare
klima 5 air conditioning (informal)
pad|-aczka 1 epilepsy <padać #fall|(an illness)
smacz|-ek 29 flavour, piquant detail <smak ~DIM:m
psychiatr|-yk 542 loony bin, psychiatric hospital (informal) <psychiatra #|thing
roz-|pierdalać 22 to smash up, to wreck (vulgar) <rozpierdolić =rozpierdolić ~ASP:ipf
metal|-iczny 0 metallic <metal ~INTL:yczny
stabil|-izować 12 to stabilise; (się) to settle, to become stable <stabilny =ustabilizować ~VRB:ować
na-|zew|-nictwo 14 naming, nomenclature <nazwa ~SFX:stwo
improwiz|-acja 2 improvisation <improwizować ~INTL:cja
akord 35 chord; piecework
żur|-ek 29 sour rye soup <żur ~DIM:m
Austral|-ijczyk 16 Australian (a man) <Australia ~SFX:inhab
u-|praw|-ny 0 arable, cultivated <uprawa ~ADJ:ny
nieudoln|-ość 7 incompetence <nieudolny ~SFX:osc
bośni|-acki 6 Bosnian <Bośnia #Bosnia|of …
wstręt|-ny 8 disgusting, nasty <wstręt ~ADJ:ny
kartoteka 24 card index, file <karta
skorup|-ka 1 shell (of an egg) <skorupa ~DIM:fn
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
temperament 9 temperament
s-|top|-ić 40 to melt (something down); (się) to melt <topić =topić #done|melt|(verb)
płukać 976 to rinse =wypłukać
wy-|ssać 153 to suck out <ssać =wysysać
klarowny 8 clear, lucid
internować 70 to intern
ob-|cis|-ły 567 tight-fitting #all around|press|…-ed
nowicjusz 31 beginner; novice
kotl|-ina 5 valley, basin (between mountains) <kocioł #kettle|(noun)
dekolt 9 low neckline; cleavage
produkt|-ywn|-ość 7 productivity <produktywny ~SFX:osc
róż|-any 0 rose <róża #|(adjective)
mil|-owy 0 mile-long; (kamień milowy) milestone <mila ~ADJ:owy
płuc|-ny 0 lung, pulmonary <płuco ~ADJ:ny
po-|bieg|-ać 51 to run for a while, go for a run <biegać #for a while||(verb)
Szkot 34 Scot, Scotsman <Szkocja
Himalaje 263 the Himalayas
s-|kraj|-n|-ość 7 extreme <skrajny ~SFX:osc
rower|-ek 364 little bike; exercise bike <rower ~DIM:m #bicycle|little
lot|-ny 0 volatile; quick-witted; mobile (of a patrol) <lot ~ADJ:ny
nędz|-ny 8 miserable, wretched <nędza ~ADJ:ny
migrena 5 migraine
za-|nie-|db|-ywać 127 to neglect <zaniedbać =zaniedbać ~ASP:ipf
łucz|-nik 16 archer <łuk ~SFX:nik #bow|one who
nudności 348 nausea <nudzić
kłos 73 ear (of corn)
do-|żyn|-ki 137 harvest festival #to the end|reap|(noun)
kuter 212 fishing boat, cutter
regaty 95 regatta
sanepid 35 the public health inspectorate (informal)
praw|-o-|daw|-stwo 14 legislation <prawo ~CMP:compound #law||give
integrować 12 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
obcz|-yzna 113 foreign parts, exile <obcy
z-|wiast|-ować 45 to herald, to announce <wieść #(faded)|news
koncert|-ować 45 to give concerts <koncert ~VRB:ować
manekin 187 dummy, mannequin
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
szczerzyć 600 to bare (one’s teeth); (się) to grin (informal) =wyszczerzyć
binarny 0 binary
agent|-ura 28 network of (foreign) agents <agent #|-ure
nie-|wol|-nic|-a 27 slave (a woman) <niewolnik
za-|tuszować 10 to cover up, to hush up <tuszować =tuszować #over
hut|-nicz|-y 17 steel, metallurgical <hutnik #steelworks|the … one
borówka 1 blueberry; lingonberry
prałat 1001 monsignor, prelate
wy-|trzyma|-ły 133 tough, durable <wytrzymać #||…-ed
przy-|sporz|-yć 1020 to bring, to cause (somebody trouble, joy: DAT GEN) =przysparzać #extra|plenty|(verb)
wice-|marszałek 97 deputy speaker (of parliament) <marszałek #deputy|speaker
walkower 385 walkover, win by default
pasjonat 34 enthusiast <pasja
sierp|-ni|-owy 0 August <sierpień ~ADJ:owy
kraj|-o-|znaw|-czy 17 sightseeing, touring ~CMP:compound #country||know|(adjective)
jasn|-o-|widz 104 clairvoyant <jasny ~CMP:compound #clear||see
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
blog|-ować 45 to blog <blog ~VRB:ować
za-|gęśc|-ić 106 to thicken <gęsty =zagęszczać ~VRB:ić #make
drań 510 scoundrel, rascal
mas|-ować 12 to massage =wymasować #massage|(verb)
prze-|drz|-eć 275 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głup|-iać 32 (się) to fool around <wygłupić =wygłupić ~ASP:ipf #||keep …ing
mierny 8 mediocre, poor
reklam|-ówka 1 plastic carrier bag; advert <reklama
przy-|podobać 123 (się) to ingratiate oneself (with: DAT) <podobać #to
wy-|ruch|-ać 38 to screw, to have sex with (vulgar); to cheat, to con (vulgar) <ruchać =ruchać #done
wpychać 47 to push in, stuff in; (się) to push in, to jump the queue =wepchnąć
teraź|-n|-iejszy 139 present, current <teraz #||of …
za-|rost 86 facial hair <zarosnąć #over|grow
zadzierać 25 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 17 exciting, thrilling <emocjonować ~PART:acy #emotion
od-|chudz|-anie 4 slimming, losing weight <odchudzać #make|thin
kot|-ka 1 female cat <kot ~SFX:fem
kryptonim 3 code name
z-|nie-|sław|-ienie 4 defamation, slander <zniesławić ~NOM:vn
u-|mniejsz|-ać 25 to diminish, to belittle #make|smaller|(verb)
aromat|-yczny 0 aromatic <aromat ~INTL:yczny
ide|-owy 0 ideological; committed to a cause <idea ~ADJ:owy
oręż 56 arms, weapon (literary)
karawana 5 caravan (of camels), convoy
kooperacja 2 cooperation
hazard|-owy 0 gambling <hazard ~ADJ:owy
motywac|-yjny 0 motivational; (list motywacyjny) covering letter <motywacja ~INTL:yjny
jaskółka 1 swallow (bird)
trzeźw|-ość 7 sobriety <trzeźwy ~SFX:osc
poufn|-ość 7 confidentiality <poufny ~SFX:osc
rzymsk|-o-|katolic|-ki 6 Roman Catholic <katolicki ~CMP:compound #Roman||Catholic|of …
restrykcja 2 restriction
za-|słynąć 222 to become famous (for: INS, z) <słynąć =słynąć #starting
resort|-owy 0 ministerial, departmental <resort ~ADJ:owy
zaciskać 23 to tighten, clench =zacisnąć
riposta 179 retort, comeback
wigil|-ijny 0 Christmas Eve <wigilia ~INTL:yjny
za-|puścić 106 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
kwarta 21 quarter (in basketball); quart
forsować 12 to push, to force through; (się) to strain oneself =przeforsować
prasować 63 to iron =wyprasować
we-|drzeć 1140 (się) to force one’s way in <drzeć =wdzierać #into
położna 230 midwife
mumia 2 mummy (embalmed)
prze-|targ|-owy 0 tender; (karta przetargowa) bargaining chip <przetarg ~ADJ:owy
zającz|-ek 112 bunny, little hare <zając ~DIM:m
dworc|-owy 0 station <dworzec ~ADJ:owy
drabin|-ka 1 small ladder; (tournament) bracket <drabina ~DIM:fn
czap|-eczka 1 little cap <czapka ~DIM:fn
amfiteatr 30 amphitheatre, open-air theatre <teatr
werset 9 verse (of the Bible)
oralny 0 oral (as in oral sex)
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
cyklon 3 cyclone
pożerać 11 to devour =pożreć
asfalt|-owy 0 asphalt <asfalt ~ADJ:owy
za-|barw|-ienie 4 colouring, tint <zabarwić #done|colour|…-ing
aktyw|-ist|-ka 1 activist (a woman) <aktywista #active||female
lemoniada 33 lemonade
po-|myśl|-ny 8 favourable, successful <myśl ~ADJ:ny #according to|thought
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
za-|tracić 75 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <tracić =zatracać #lost in it
fermentacja 2 fermentation
gofr 526 waffle
soda 114 soda; (soda oczyszczona) baking soda
ucz|-el|-ni|-any 0 university <uczelnia #|||(adjective)
mecz|-owy 0 match <mecz ~ADJ:owy
szubienica 27 gallows
roz-|rod|-czy 17 reproductive #(faded)|birth|(adjective)
syren|-ka 1 little mermaid <syrena ~DIM:fn
do-|raź|-ny 0 ad hoc, short-term <raz ~ADJ:ny #to|time
motel 69 motel
blog|-owy 0 blog <blog ~ADJ:owy
fund|-ator 26 founder, donor <fundować #|one who
alpej|-ski 6 Alpine <Alpy ~ADJ:ski
narc|-iarz 31 skier <narta ~SFX:arz
błot|-ny 0 mud, muddy <błoto ~ADJ:ny
z-|wy-|miot|-ować 90 to vomit <wymiotować =wymiotować ~ASP:pf
aptek|-arz 31 pharmacist <apteka ~SFX:arz
cytadela 87 citadel
rynna 267 gutter (on a roof)
szelki 137 braces (for trousers); harness (for a dog)
cen|-owy 0 price <cena ~ADJ:owy
stempel 162 stamp, rubber stamp
wiata 21 bus shelter, open-sided shelter
birmański 6 Burmese
rejestr|-ator 42 recorder; (rejestrator jazdy) dashcam <rejestrować #|thing that
wędkar|-ski 6 angling, fishing <wędkarz ~ADJ:ski
atelier 54 studio
kiwi 54 kiwi fruit
roz-|wiać 173 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) <wiać =rozwiewać #apart
jawn|-ość 7 openness, transparency <jawny ~SFX:osc
konsultować 12 to consult; (się) to ask the advice, to talk it over (with: z) =skonsultować
cyfer|-ka 1 figure, digit <cyfra ~DIM:fn
wędr|-owiec 1144 wanderer <wędrować ~SFX:agent
za-|szyfr|-ować 10 to encrypt <szyfrować =szyfrować #done
odosobnienie 4 isolation, seclusion
wz-|rusz|-ony 19 moved, touched <wzruszyć ~PART:ny
tyran|-ia 2 tyranny <tyran #|(noun)
rod|-o-|wód 91 pedigree, origins <ród ~CMP:compound #family||lead
współ-|istn|-ieć 621 to coexist <istnieć #together|exist|(verb)
rozkosz|-ować 102 (się) to delight in, to revel in <rozkosz ~VRB:ować
inicjować 12 to initiate, to start =zainicjować
młodz|-ież|-ówka 1 youth team, youth wing (informal) <młodzież
przed-|szkol|-ak 1009 nursery-school child <przedszkole ~SFX:agent
skarpa 5 embankment, escarpment
bez-|part|-yjny 0 non-party, belonging to no party <partia #without|party|(adjective)
literat 34 man of letters, writer
skaut 34 scout
za-|przysięż|-enie 4 swearing-in <zaprzysiąc #done|oath|…-ing
cholesterol 69 cholesterol
rodzicielstwo 14 parenthood <rodzic
z-|remis|-ować 59 to draw (a match) <remisować =remisować #done
sedan 322 saloon car
rym|-ować 70 to rhyme; (się) to rhyme (with: z) <rym ~VRB:ować
z-|de-|mask|-ować 10 to unmask, to expose <demaskować =demaskować #done|un-|mask
popychać 11 to push, jostle =popchnąć
ambona 5 pulpit
ogóln|-o-|dostęp|-ny 0 open to everyone, publicly available <dostępny ~CMP:compound #general||access
wazon 3 vase
zadyma 5 brawl, commotion (informal)
anty-|komunist|-yczny 0 anti-communist <komunistyczny ~INTL:yczny #against|communist
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
krótk|-o-|termin|-owy 0 short-term <termin ~CMP:compound #short||term
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 256 broad beans
za-|przysiąc 1199 to swear in <przysiąc #done
gluten 3 gluten
wy-|biór|-czy 17 selective <wybierać #out|take|(adjective)
bura 28 telling-off (informal)
metod|-yka 24 methodology <metoda ~INTL:yka
feta 21 feta (cheese); celebration
nasiono 14 seed
o-|śmiel|-ić 164 to encourage, to make bold; (się) to dare <śmiały =ośmielać ~VRB:ić #make
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
pstrąg 55 trout
zbaw|-ca 44 saviour <zbawić ~SFX:agent
materiał|-owy 0 material; cloth <materiał ~ADJ:owy
nadziać 309 to stuff, to fill (with a filling); (się) to impale oneself (on: na); to run (into: na) =nadziewać
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
anty-|koncepc|-yjny 0 contraceptive <antykoncepcja ~INTL:yjny
saksofon 3 saxophone
wice-|szef 68 deputy head <szef #deputy|boss
miotacz 56 (miotacz ognia) flame-thrower
za-|fundować 464 to treat (somebody to: DAT ACC); to fund <fundować =fundować #done
na-|biał 48 dairy products and eggs <biały #(faded)|white
szwadron 3 squadron (of cavalry); (szwadron śmierci) death squad
po-|pytać 51 to ask around <pytać #one by one
tampon 3 tampon
stryj 116 uncle (father’s brother)
śmieci|-owy 0 junk (food); rubbish <śmieć ~ADJ:owy
jaj|-eczko 57 little egg <jajko ~DIM:fn
macierzyństwo 14 motherhood
s-|kopać 131 to kick, to give a kicking; to dig over; to botch (informal) <kopać #done|kick, dig
jałowy 0 sterile, barren; futile
przepustowość 7 capacity, throughput
tor|-owisko 67 track bed, tramway <tor ~SFX:isko
bufor 324 buffer
kataklizm 3 cataclysm, disaster
wy-|tchn|-ienie 4 respite, breather #out|breathe|(noun)
roz-|dziel|-czy 17 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 11 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 15 to demolish, pull down <burzyć =wyburzać #to the end
awangarda 33 the avant-garde
bukmacher 26 bookmaker
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
metka 1 label, tag (on clothes)
parcela 87 plot (of land)
bohater|-stwo 14 heroism <bohater ~SFX:stwo
melon 187 melon
słuch|-owy 0 hearing, auditory <słuch ~ADJ:owy
boks|-er|-ki 137 boxer shorts <bokser #boxing|one who|(things)
kongresmen 53 congressman <kongres
partyzant|-ka 1 guerrilla warfare; partisan (a woman) <partyzant #partisan|(noun)
do-|staw|-czy 17 delivery (as in delivery van) <dostawa #||(adjective)
nie-|po-|słusz|-eństwo 14 disobedience <nieposłuszny ~SFX:stwo
s-|precyzować 10 to specify, to state exactly <precyzować =precyzować #done
nie-|za-|u-|waż|-ony 19 unnoticed <zauważyć ~ADJ:neg #not|done|(faded)|weigh|…-ed
pieprz|-owy 0 pepper <pieprz ~ADJ:owy
chc|-iwy 49 greedy <chcieć #|(adjective)
symulować 12 to simulate; to pretend to be ill
rekrutować 12 to recruit =zrekrutować
mis|-eczka 1 small bowl; cup (of a bra) <miska ~DIM:fn
reprezentatywny 0 representative (of a sample)
badziewie 79 junk, rubbish (informal)
szpak 55 starling
o-|żywi|-ony 19 lively, animated <ożywić ~PART:ny
pietruszka 1 parsley; parsley root
katechizm 3 catechism
kundel 416 mongrel
o-|świadcz|-yny 95 proposal (of marriage) <oświadczyć #||(noun)
blender 42 blender
celtycki 6 Celtic
o-|procent|-owanie 4 interest rate <procent #(faded)|per cent
prze-|kierować 10 to redirect <kierować =przekierowywać #over
fiasko 67 fiasco
jede|-na-|-st|-ka 1 eleven; penalty (in football) <jedenaście #|||thing
euro|parlament 9 the European Parliament (informal) <parlament ~CMP:compound #European|parliament
połknąć 88 to swallow =połykać
cel|-nik 16 customs officer <cło ~SFX:nik
nie-|zdoln|-ość 7 inability, incapacity <niezdolny ~SFX:osc
wariat|-ka 1 madwoman <wariat ~SFX:fem
manufaktura 28 workshop, manufactory
progresja 2 progression
bajer 30 gimmick; smooth talk (informal)
nie-|zrozum|-ienie 4 lack of understanding <zrozumieć ~NOM:vn
tomografia 2 CT scan, tomography
przy-|wodz|-ić 481 (przywodzić na myśl) to bring to mind #to|lead|(verb)
horda 33 horde
ocz|-ny 0 eye, ocular <oko ~ADJ:ny
modła 352 manner, fashion (na … modłę)
boks|-er|-ski 6 boxing <bokser ~ADJ:ski
wy-|giąć 369 to bend (out of shape); (się) to bend, to get bent <giąć =wyginać #out
migdał 48 almond
z-|gas|-ić 124 to put out, to switch off (a light) <gasić =gasić #done
gąsienica 27 caterpillar
s-|pieprz|-ać 22 to run off, to clear off (crude) <spieprzyć =spieprzyć ~ASP:ipf #off|pepper|keep …ing
posiąść 447 to acquire, come to possess (bookish)
kalendarium 65 timeline, calendar of events
żen|-ić 453 (się) to get married (of a man) <żona =ożenić #|(verb)
upiór 616 phantom, ghost
zlecać 11 to commission, to assign, to order (work) <zlecić =zlecić
prze-|reklam|-owany 0 overhyped, overrated <reklama #too much|advertise
czas|-o-|przestrzeń 121 space-time <przestrzeń ~CMP:compound #time||space
opętać 38 to possess (of a demon, an idea)
okien|-ny 0 window <okno ~ADJ:ny
parz|-yć 98 to burn, to scald; to brew <para =oparzyć #steam|(verb)
geodezja 2 surveying, geodesy
rutyn|-owy 0 routine <rutyna ~ADJ:owy
agonia 2 death throes, the last moments before death
stagnacja 2 stagnation
tęp|-ić 606 to stamp out, to fight (pests, faults); to blunt <tępy ~VRB:ić
patent|-owy 0 patent <patent ~ADJ:owy
ikon|-ka 1 icon (small) <ikona ~DIM:fn
ekstradycja 2 extradition
win|-o-|rośl 293 grapevine <wino ~CMP:compound #wine||plant
sortować 12 to sort =posortować
bab|-ski 6 women’s, girly (informal) <baba ~ADJ:ski
Neptun 419 Neptune
Japon|-ka 1 Japanese (woman) <Japończyk ~SFX:fem
prze-|sil|-enie 4 solstice; turning point, crisis #over|strength|(noun)
platyn|-owy 0 platinum <platyna ~ADJ:owy
wyimaginowany 0 imaginary
defensywa 5 the defensive, defence
milicj|-ant 34 militiaman (policeman in communist Poland) <milicja #|one who
pop|-owy 0 pop (of music) <pop ~ADJ:owy
u-|pust 86 discount; (dać upust) to give vent (to: DAT) <upuścić #away|let
Gaza 105 Gaza (Strefa Gazy: the Gaza Strip)
geo|polit|-yczny 0 geopolitical ~CMP:compound #earth|politics
licho 264 evil spirit, devil
licenc|-yjny 0 licence, licensing <licencja ~INTL:yjny
dwu|stron|-ny 0 bilateral; double-sided <strona ~CMP:compound #two|side
prze-|ślicz|-ny 0 gorgeous, lovely <śliczny ~ADJ:ny #very|lovely
bałwan 71 snowman; blockhead
hardy 343 haughty, defiant
kafel 162 tile
na-|sil|-ić 52 to intensify; (się) to grow stronger, to get worse <siła =nasilać #make||(verb)
egzorc|-ysta 36 exorcist <egzorcyzm ~INTL:ista
dekorować 12 to decorate =udekorować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
siedemset 1047 seven hundred
chronologia 2 chronology
s-|powaln|-iać 23 to slow (something) down <spowolnić =spowolnić ~ASP:ipf #make|slow|keep …ing
od-|stęp|-stwo 14 departure, deviation (from a rule: od) <odstąpić ~SFX:stwo #away|step
pod-|miej|-ski 6 suburban <miasto ~ADJ:ski #by|town
współ-|tworz|-yć 628 to create together, to co-found <tworzyć #together|create|(verb)
żegl|-ar|-stwo 14 sailing <żeglarz ~SFX:stwo
biathlon 3 biathlon
przezwisko 67 nickname (mostly unkind)
na-|tchn|-ienie 4 inspiration #into|breathe|(noun)
harcer|-stwo 14 scouting, the Scouts <harcerz ~SFX:stwo
numer|-yczny 0 numerical <numer ~INTL:yczny
ego|-ist|-yczny 0 selfish <egoista ~INTL:yczny
audiowizualny 0 audiovisual
kłuć 244 to prick, to sting; (się) to prick oneself =ukłuć
bluźnierstwo 14 blasphemy
kultywować 12 to cultivate, to keep up (a tradition)
celibat 9 celibacy
dach|-owy 0 roof <dach ~ADJ:owy
bzdet 9 nonsense, trifle (informal)
granit 9 granite
anten|-owy 0 aerial; on-air (of time) <antena ~ADJ:owy
neuron 3 neuron
cebul|-ka 1 bulb; little onion <cebula ~DIM:fn
faks 3 fax
łodyga 61 stem, stalk
sporadyczny 0 sporadic, occasional
oś|-ka 947 small axle <oś ~DIM:fn #axle|little
keczup 3 ketchup
serwetka 1 napkin
now|-o-|żyt|-ny 0 modern (from about 1500 on) <nowy ~CMP:compound #new||live
oboz|-owy 0 camp <obóz ~ADJ:owy
za-|głęb|-iać 25 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <zagłębić =zagłębić ~ASP:ipf #||keep …ing
od-|pis 3 copy (of a document); tax write-off <odpisać #off|write
krasnolud 831 dwarf (in fantasy)
goryl 303 gorilla
szach|-ownica 27 chessboard <szachy #|thing
obciach 89 embarrassment, cringe (informal)
teatrz|-yk 13 little theatre <teatr ~DIM:m
kunszt 9 artistry, craft
scener|-ia 2 scenery, setting <scena #|(noun)
pisk 13 squeal, squeak
rozpalać 47 to light (a fire) =rozpalić
prze-|brnąć 72 to wade through, to struggle through (przez) <brnąć #through
za-|prac|-ować 59 to earn, work for <pracować #gaining by it
pluszowy 0 plush (as in teddy bear)
ogier 128 stallion
praw|-o-|sław|-ie 79 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
zdumieć 1216 to astonish =zdumiewać
na-|jeb|-any 0 drunk, plastered (vulgar) <najebać ~PART:ny
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
podeszwa 290 sole (of a shoe)
dasz|-ek 294 peak (of a cap); small roof, canopy <dach ~DIM:m
mól 891 clothes moth, food moth; (mól książkowy) bookworm
wod|-nik 214 water sprite; (Wodnik) Aquarius <woda ~SFX:nik
kład|-ka 1 footbridge <kłaść ~NOM:ek
kajdany 95 shackles, chains
pod-|sekretarz 31 undersecretary <sekretarz #under|secretary
aptecz|-ka 1 first-aid kit <apteka ~DIM:fn
nad-|zor|-ca 44 overseer <nadzór ~SFX:agent
we-|jś|-ci|-ówka 1 ticket without a seat (in a theatre) <wejście
pikuś 556 (to mały pikuś) it’s nothing, it’s peanuts (informal)
zalecić 75 to recommend, to advise =zalecać
dysonans 186 dissonance
rygorystyczny 0 strict, rigorous <rygor
na-|praw|-czy 17 repair, recovery (as in recovery plan) <naprawa #||(adjective)
nie-|stabiln|-ość 7 instability <niestabilny ~SFX:osc
podkład|-ka 1 pad, mat; washer <podkładać ~NOM:ek
po-|ślub|-ny 0 after the wedding (podróż poślubna: honeymoon) <ślub ~NPFX:time #after|wedding|of …
dyplom|-owy 0 degree (as in degree thesis) <dyplom ~ADJ:owy
omlet 9 omelette
maksyma 5 maxim
arystokracja 2 aristocracy
z-|dewastować 10 to vandalise, to wreck <dewastować =dewastować #done
bio|technologia 2 biotechnology <technologia ~CMP:compound #life|technology
krasnoludek 468 dwarf (in fairy tales)
wapien|-ny 0 limestone, lime <wapień ~ADJ:ny
konserwa 5 tin, tinned food
nie-|wierz|-ący 17 non-believing; (as a noun) non-believer <wierzyć ~PART:acy
test|-er 26 tester <test #|one who
król|-ewicz 104 prince (a king’s son) <król #king|son of
dyżur|-ny 0 on duty <dyżur ~ADJ:ny
z-|werbować 10 to recruit <werbować =werbować #done
nie-|znacz|-ny 0 slight <znaczny ~ADJ:neg
do-|ładować 10 to top up (a phone) <ładować =doładowywać #extra
na-|sad|-a 33 root, base (of a nose, a tail) #on|set
furora 28 sensation (zrobić furorę: to be a great success)
radiofonia 2 (radio) broadcasting <radio
po-|dwórz|-e 100 yard, courtyard <dwór #by
kowboj 390 cowboy
węgl|-o-|wod|-an 3 carbohydrate <węgiel ~CMP:compound #carbon||water|-ate
tykać 66 to tick; to touch (GEN)
tenis|-ista 36 tennis player <tenis ~INTL:ista
marn|-o-|traw|-stwo 14 waste, squandering ~CMP:compound #waste||use up
Bawaria 39 Bavaria
krów|-ka 1 little cow; a soft fudge <krowa ~DIM:fn
wy-|pas 3 grazing; (na wypasie) fancy, top of the range (slang) #out|graze
sensor 42 sensor
słodk|-ość 7 sweetness; something sweet, (słodkości) sweets and cakes <słodki ~SFX:osc
defekt 9 defect
implikować 284 to imply
wari|-ować 94 to go crazy, act crazy <wariat =zwariować ~VRB:ować #mad
za-|cisk 13 clamp, clip #shut|press
z-|dys-|kredyt|-ować 10 to discredit <dyskredytować =dyskredytować #done|not|credit
bosy 0 barefoot
paranormalny 0 paranormal
selekcjon|-er 26 coach of the national team <selekcja #|one who
prze-|chwyt|-ywać 110 to intercept, to seize <przechwycić =przechwycić ~ASP:ipf
o-|rzecz|-nictwo 14 case law, judgments <orzec ~SFX:stwo
lice|-alny 0 secondary-school <liceum ~INTL:alny
u-|wodz|-ić 332 to seduce <uwieść =uwieść ~ASP:ipf #away|lead|(verb)
ostr|-ość 7 sharpness <ostry ~SFX:osc
anty-|rząd|-owy 0 anti-government <rządowy ~ADJ:owy #against|government
przemycić 75 to smuggle =przemycać
po-|krew|-ieństwo 14 kinship <pokrewny ~SFX:stwo
podołać 51 to cope (with: DAT), to manage
brzeg|-owy 0 coastal, shore <brzeg ~ADJ:owy
balsam 3 lotion, balm
przy-|cisnąć 188 to press (down, against) <cisnąć =przyciskać #onto
cał|-ości|-owy 0 comprehensive, overall <całość ~ADJ:owy
grzyb|-ek 407 little mushroom <grzyb ~DIM:m
eksmisja 2 eviction
grom 3 thunderbolt
noblista 36 Nobel prize winner
rozgrzewać 23 to warm (something) up; (się) to warm up =rozgrzać
miar|-ka 1 measuring cup or tape <miara ~DIM:fn
wy-|kuć 101 to learn by heart, cram (informal); to forge <kuć =kuć #to the end
konsolidacja 2 consolidation
lip|-owy 0 lime, linden <lipa ~ADJ:owy
upierdliwy 0 annoying, a pain (crude)
strzyk|-awka 1 syringe <strzykać ~SFX:tool #squirt|thing for
diaspora 28 diaspora
klamra 281 buckle, clasp
oszołom 213 crackpot, fanatic (informal, offensive)
manualny 0 manual
medal|-owy 0 medal <medal ~ADJ:owy
wy-|ciskać 47 to squeeze (out) <wycisnąć =wycisnąć ~ASP:ipf
chorągiew 386 banner, standard
ob-|rzuc|-ać 11 to pelt (with: INS) <obrzucić =obrzucić ~ASP:ipf #||keep …ing
zwyknąć 141 to be in the habit (zwykł mawiać: he would often say; bookish)
przy-|tul|-ny 8 cosy <przytulić ~ADJ:ny
tajfun 3 typhoon
obłuda 33 hypocrisy
nacjonalizacja 2 nationalisation
secesyjny 0 Art Nouveau; (wojna secesyjna) the American Civil War
o-|pal|-ić 52 (się) to get a tan <palić =opalać #all over
burda 33 brawl
modli|-tew|-ny 0 prayer <modlitwa ~ADJ:ny
drapieżny 8 predatory
nie-|pamięć 7 oblivion <pamięć ~ADJ:neg
macocha 129 stepmother
męcz|-arnia 37 torment <męczyć #torment|(noun)
bas|-owy 0 bass <bas ~ADJ:owy
decyd|-ent 34 decision-maker <decydować #|one who
rozwaga 61 careful thought, prudence
flirt 9 flirting, flirtation
cappuccino 54 cappuccino
szczyt|-ny 8 noble (of a goal) <szczyt ~ADJ:ny
jaźń 121 self, ego
za-|adaptować 10 to adapt, to convert; (się) to adapt <adaptować =adaptować #done
wehikuł 48 strange or old-fashioned vehicle; (wehikuł czasu) time machine
ewangelicki 6 Lutheran, Protestant
opa|-ctwo 14 abbey <opat ~SFX:stwo
u-|jedn|-o-|lic|-ić 75 to standardise, to unify <jednolity =ujednolicać ~VRB:ić #make
bez-|imien|-ny 0 nameless, anonymous <imię ~ADJ:ny #without|name
bąbelek 20 bubble
olimpij|-czyk 16 Olympic athlete, Olympian <olimpijski #|one who
marc|-owy 0 March <marzec ~ADJ:owy
homofob|-iczny 0 homophobic <homofobia ~INTL:yczny
lekc|-yjny 0 lesson, class <lekcja ~INTL:yjny
stożek 20 cone
eksport|-owy 0 export <eksport ~ADJ:owy
za-|legal|-izować 10 to legalise <legalizować =legalizować #done|legal
migaw|-ka 1 shutter (of a camera); snapshot <migać ~NOM:ek
inter-|dyscyplin|-arny 0 interdisciplinary <dyscyplina ~INTL:alny #between|discipline
chrapać 258 to snore
o-|późn|-iać 11 to delay, to hold up; (się) to be delayed, to be running late <opóźnić =opóźnić ~ASP:ipf #||keep …ing
wstawiennictwo 14 intercession
za-|jezd|-nia 37 bus depot, tram depot ~SFX:place #to a place|ride
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
tkać 76 to weave =utkać
przeciw-|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~NPFX:degree #|sun|(adjective)
u-|nic|-estwić 41 to annihilate <nic =unicestwiać #make|nothing
za-|kłam|-any 0 hypocritical, false <kłamać ~PART:ny #(faded)|lie|…-ed
pinta 21 pint
futbol|-owy 0 football <futbol ~ADJ:owy
moderacja 2 moderation (of a forum)
o-|kalecz|-yć 15 to mutilate, to maim <kaleczyć =okaleczać #done
pediatra 439 paediatrician
serwis|-owy 0 service, maintenance <serwis ~ADJ:owy
broszka 1 brooch
prze-|pych|-anka 1 (przepychanki) scuffle; wrangling <przepychać ~NOM:ek
zawładnąć 88 to take possession (of)
parszywy 49 rotten, lousy
kler|-yk 16 seminarian <kler #|one who
spraw|-o-|zdaw|-ca 44 commentator; rapporteur ~CMP:compound #affair||give
pra|-ski 6 of Prague; of Praga (a part of Warsaw) <Praga ~ADJ:ski
dzban|-ek 20 jug, pot (for tea or coffee) <dzban ~DIM:m
imać 92 (się) to take up, to try one’s hand (at: GEN) (bookish)
chlew 287 pigsty; (figurative) mess
traumat|-yczny 0 traumatic <trauma ~INTL:yczny
archaiczny 0 archaic
wolontariusz|-ka 1 volunteer (a woman) <wolontariusz ~SFX:fem
zamarzać 23 to freeze (over) =zamarznąć
lot|-nisk|-owiec 108 aircraft carrier <lotnisko
demografia 2 demography
magazyn|-owy 0 storage, warehouse <magazyn ~ADJ:owy
zięba 5 chaffinch
ham|-ulc|-owy 0 brake <hamulec ~ADJ:owy
zmora 226 nightmare, bane
laktoza 5 lactose
korupc|-yjny 0 corruption <korupcja ~INTL:yjny
barbarzyń|-stwo 14 barbarity <barbarzyńca ~SFX:stwo
z|martwych|w-|stać 450 to rise from the dead <wstać #from|the dead|up|stand
renoma 5 renown, good name
obrządek 29 rite (of a church), ritual
z-|gr|-any 0 working well together (a team) <zgrać ~PART:ny
romant|-yk 16 romantic; Romantic (poet) <romantyzm #|one who
wulkan|-iczny 0 volcanic <wulkan ~INTL:yczny
ćpać 66 to take drugs (informal)
rod|-owity 46 native, born and bred <rodowy #birth, kin|(adjective)
wyszehradzki 6 Visegrád (as in the Visegrád Group)
dorsz 216 cod
krzyż|-ac|-ki 6 of the Teutonic Knights <Krzyżak ~ADJ:ski #cross|one who|of …
cmentar|-ny 0 cemetery <cmentarz ~ADJ:ny
siostrzyczka 1 little sister <siostra
malow|-niczy 17 picturesque <malować #|(adjective)
antychryst 469 the Antichrist
ponton 3 inflatable boat, dinghy
kolba 5 butt (of a rifle); cob (of maize); flask
śmiertel|-nik 16 mortal (a human being) <śmiertelny ~SFX:nik
agres|-or 26 aggressor <agresja #|one who
współ-|właściciel 82 co-owner <właściciel #together|owner
jod 35 iodine
amfetamina 5 amphetamine
po-|kusić 445 (się) to venture (o) <kusić #(faded)
wy-|przedać 575 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 11 to raise, to increase; (się) to rise, to go up <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szaniec 190 rampart, earthwork
hurt|-ownia 37 wholesaler’s, cash and carry <hurt ~SFX:place
kacz|-y 17 duck’s <kaczka
u-|dręk|-a 24 torment #(faded)|torment
na-|wad|-niać 11 to irrigate; to hydrate; (się) to drink enough <nawodnić =nawodnić ~ASP:ipf #full|water|keep …ing
smerf 71 Smurf
powinn|-ość 7 duty, obligation (bookish) <powinien ~SFX:osc
kukurydzi|-any 0 corn, maize <kukurydza #|(adjective)
oznajmiać 142 to announce, declare =oznajmić
wy-|ginąć 185 to die out, become extinct <ginąć #to the end
narcyz 195 daffodil, narcissus; narcissist
rękojeść 7 handle, hilt
maszyn|-ista 36 train driver <maszyna ~INTL:ista
pod-|szy|-wać 23 to line (a garment); (się) to pass oneself off as (somebody: pod) <podszyć =podszyć ~ASP:ipf #under|sew|keep …ing
renesans|-owy 0 Renaissance <renesans ~ADJ:owy
piór|-ko 57 little feather <pióro ~DIM:fn
numer|-acja 2 numbering <numerować ~INTL:cja
niuans 186 nuance
szew|-c 1084 shoemaker <szyć #sew|one who
rotmistrz 104 cavalry captain <mistrz
należ|-n|-ość 7 amount due <należny ~SFX:osc
meteorologiczny 0 meteorological
gwiazd|-or 26 star (a man) <gwiazda #|one who
badminton 71 badminton
skrzat 537 gnome, elf; toddler
sklep|-ienie 4 vault, vaulted ceiling #vault|(noun)
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 151 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
glon 3 alga (mostly plural: glony)
odprężyć 15 (się) to relax, unwind =odprężać
mani|-ak 16 maniac, fanatic <mania #mania|one who
płask|-o-|wyż 74 plateau <płaski ~CMP:compound #flat||high
obfit|-ość 7 abundance <obfity ~SFX:osc
kołysać 540 to rock (somebody, something); (się) to rock, sway
światł|-ość 7 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 126 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
robal 303 bug, creepy-crawly (informal) <robak
ameba 5 amoeba
ośmiornica 27 octopus <osiem
mediat|-or 26 mediator <mediacja #|one who
wy-|stęp|-ek 29 offence, vice #out|step|thing
migrac|-yjny 0 migration <migracja ~INTL:yjny
mielić 259 to grind, to mince =zmielić
relig|-ijn|-ość 7 religiousness <religijny ~SFX:osc
roleta 21 roller blind
skok|-owy 0 sudden, by leaps; (staw skokowy) ankle joint <skok ~ADJ:owy
od-|lew 3 cast (of metal, plaster) <odlać #after a model|pour
star|-sz|-yzna 113 the elders <starszy
imprez|-ować 99 to party <impreza ~VRB:ować
z-|degradować 10 to demote; to degrade <degradować =degradować #done
o-|grodzić 246 to fence, to fence in <grodzić =ogradzać #around
napełniać 11 to fill =napełnić
połysk 13 shine, gloss
skowronek 112 lark
negocj|-ator 26 negotiator <negocjować #|one who
żeber|-ko 57 spare rib; little rib <żebro ~DIM:fn
paraolimpijski 6 Paralympic <olimpijski
krawęż|-nik 18 kerb <krawędź ~SFX:nik #edge
samba 5 samba
germański 6 Germanic
perypetie 184 ups and downs, adventures
ob-|raz|-k|-owy 0 picture (historyjka obrazkowa: picture story) <obrazek ~ADJ:owy
pamięt|-ny 8 memorable <pamięć ~ADJ:ny
chmiel 69 hops
bez-|rad|-n|-ość 7 helplessness <bezradny ~SFX:osc
mac|-ka 1 tentacle, feeler <macać ~NOM:ek
owcz|-y 17 sheep’s <owca ~ADJ:animal #sheep|of …
od-|dol|-ny 0 grassroots, bottom-up <dół ~ADJ:ny #from|bottom
deptać 723 to tread, trample =podeptać
kongres|-owy 0 congress <kongres ~ADJ:owy
nie-|pełn|-o-|let|-ni 58 under age ~CMP:compound #not|full||year
u-|praw|-n|-iać 66 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult; (się) to ask the advice, to talk it over (with: z) <konsultować =konsultować ~ASP:pf
formuł|-ować 63 to formulate, to word <formuła =sformułować ~VRB:ować
nie-|tyk|-aln|-ość 7 inviolability <nietykalny ~SFX:osc #not|touch
foto|reporter 26 press photographer <reporter ~CMP:compound #photo|reporter
chlać 688 to booze (crude)
lokować 12 to place, to invest =ulokować
mundur|-ek 20 school uniform <mundur ~DIM:m
groteskowy 0 grotesque
psychoza 5 psychosis
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
chłon|-ny 8 absorbent <chłonąć ~ADJ:ny #absorb|(adjective)
ciec 698 to flow, to leak
u-|aktualn|-ić 41 to update <aktualny =uaktualniać #make|current|make
dziewięćdziesiąt 301 ninety
baj|-eczka 1 little fairy tale <bajka ~DIM:fn
dekalog 13 the Ten Commandments
majestat 9 majesty
wir|-nik 18 rotor <wirować ~SFX:nik
woźny 205 caretaker (at a school)
neurolog 171 neurologist <neurologia
owoc|-ny 8 fruitful <owoc ~ADJ:ny
medalion 3 locket, medallion <medal
tuńczyk 55 tuna
pół|rocz|-ny 0 half-yearly, six-month <półrocze ~ADJ:ny
ojcowski 6 fatherly, paternal <ojciec
sam|-o-|chodz|-ik 370 toy car, little car <samochód ~DIM:m
magistrat 9 town hall
żebrać 540 to beg
bibliografia 2 bibliography
u-|zbro|-ić 152 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
heroiczny 0 heroic
gatunk|-owy 0 species; genre <gatunek ~ADJ:owy
nieścisłość 7 inaccuracy <ścisły
cegl|-any 0 brick <cegła #|(adjective)
Kaszub 53 Kashubian (a man) <Kaszuby
empiryczny 0 empirical
knuć 244 to plot, scheme =uknuć
debat|-ować 283 to debate <debata ~VRB:ować
alej|-ka 1 path; aisle (in a shop) <aleja ~DIM:fn
rekomendować 12 to recommend =zarekomendować
witraż 1158 stained-glass window
roz-|pęt|-ać 38 to unleash, to spark off; (się) to break out (of a storm, a war) <pętać #un-|fetter|(verb)
u-|koj|-enie 4 solace, relief <ukoić ~NOM:vn
reasumować 266 to sum up
sześcioro 219 six (children, or a mixed group) <sześć
s-|tward|-n|-ienie 4 hardening; (stwardnienie rozsiane) multiple sclerosis <stwardnieć #done|hard|become|…-ing
wizerunk|-owy 0 image (as in public image) <wizerunek ~ADJ:owy
bambus 322 bamboo
wy-|rzeź|-b|-ić 248 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
cesarz|-owa 158 empress <cesarz #emperor|female
filantrop 53 philanthropist
eksport|-ować 12 to export <eksport ~VRB:ować
doł|-ować 157 to get (somebody) down (informal); (się) to let things get one down (informal) <dół =zdołować ~VRB:ować
za-|chwycić 75 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
prostata 21 prostate
toast 86 toast (to somebody’s health)
żyrandol 145 chandelier
czyśc|-iec 717 purgatory <czyścić #clean|place
lęk|-ać 92 (się) to fear, dread (bookish) <lęk #|(verb)
palant 551 jerk (offensive)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 6 highlander’s, of the Polish highlands <góral ~ADJ:ski
mięs|-ko 57 meat (affectionate) <mięso ~DIM:fn
namiętny 8 passionate
jerozolim|-ski 6 Jerusalem <Jerozolima ~ADJ:ski
bez-|trosk|-i 6 carefree <troska #without|care
mierzeja 204 spit (of land)
promenada 33 promenade
po-|błogosławić 40 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 506 to help out, to lend a hand <pomóc #up to
za-|wis|-nąć 462 to hang, to hover <wisieć #(faded)|hang|(verb)
ciusz|-ek 20 (ciuszki) clothes (affectionate) <ciuch ~DIM:m
przeciw-|lot|-niczy 17 anti-aircraft <lotniczy #against|fly|(adjective)
pech|-owy 0 unlucky <pech ~ADJ:owy
mongol|-ski 6 Mongolian <Mongolia ~ADJ:ski
beskidzki 6 of the Beskid Mountains
od-|budow|-ywać 110 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
radi|-o-|stacj|-a 2 radio station <stacja ~CMP:compound #radio||station
desk|-o-|rol|-ka 1 skateboard <deska ~CMP:compound #board||roll
z-|montować 10 to assemble, to put together; to edit (a film) <montować =montować #together
wy-|łapać 131 to catch, to spot (one by one) <łapać =wyłapywać #out
pszczół|-ka 1 little bee <pszczoła ~DIM:fn
gułag 13 gulag
krtań 121 larynx
maf|-ijny 0 mafia <mafia ~INTL:yjny
czesać 714 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 8 frosty <mróz ~ADJ:ny
elektr|-yka 24 the electrics, wiring; electrical engineering <elektryk ~INTL:yka #electric
klęczeć 144 to be kneeling
kontrast|-ować 126 to contrast (with: z) <kontrast ~VRB:ować
oboz|-owisko 67 encampment <obóz ~SFX:isko
bagnet 9 bayonet
spacer|-owy 0 walking <spacer ~ADJ:owy
prezenter|-ka 1 presenter (a woman) <prezenter ~SFX:fem
usz|-ko 57 little ear; (uszka) small dumplings (for beetroot soup) <ucho ~DIM:fn
u-|giąć 369 to bend; (się) to give way <giąć =uginać #(faded)
lep|-ki 6 sticky <lepić #stick|(adjective)
penetracja 2 penetration
winiarski 6 wine-making <wino
kwartet 9 quartet
obor|-nik 18 manure <obora ~SFX:nik
kolej|-arz 31 railway worker <kolej ~SFX:arz #railway|one who
koral 824 coral; (korale) beads
siara 28 embarrassment (slang)
rumak 55 steed (literary)
wy-|mier|-ać 66 to die out <wymrzeć =wymrzeć ~ASP:ipf #to the end|die|keep …ing
o-|chłodz|-ić 246 to cool; (się) to get colder <chłodzić =ochładzać #done
zakrystia 2 sacristy
po-|za-|miatać 132 to sweep; (pozamiatane) it’s all over (informal) <zamiatać #done
przęsło 300 span (of a bridge)
nut|-ka 1 note (of music); hint (of irony) <nuta ~DIM:fn
kisiel 480 thin fruit jelly, a starch dessert
po-|łykać 47 to swallow <łykać =połknąć #(faded)
zaranie 79 (od zarania) from the very beginning (bookish)
kolaborant 34 collaborator (with an occupier) <kolaboracja
piecza 189 care, custody (formal); (piecza zastępcza) foster care
nie-|zniszcz|-alny 0 indestructible <zniszczyć ~ADJ:neg #not|destroy|-able
za-|mien|-ny 0 replacement; (część zamienna) spare part <zamienić ~ADJ:ny
chybić 40 to miss (a target) =chybiać
ekscentryczny 8 eccentric
nie-|znaj|-om|-ość 7 ignorance, not knowing (a subject) <znajomość ~SFX:osc #not|know|(adjective)
po-|ślizg 13 skid; delay (informal) #(faded)|slide
żyw|-ieni|-owy 0 dietary, nutritional <żywienie ~ADJ:owy
Kabul 168 Kabul
z-|automat|-yzować 10 to automate <automatyzować =automatyzować #done|automatic
u-|bocz|-e 100 (na uboczu) out of the way <bok #(faded)|side
klasztor|-ny 0 monastery, monastic <klasztor ~ADJ:ny
wy-|w-|nios|-k|-ować 59 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
oligarcha 344 oligarch
de-|stabil|-izacja 2 destabilisation <stabilizacja ~INTL:cja #un-|stable
Wietnam|-czyk 16 Vietnamese (a man) <Wietnam ~SFX:inhab
fartuch 209 apron
immunologiczny 0 immunological
pleść 968 to weave, to braid; to babble =zapleść
kup|-ka 1 little heap; poo (informal) <kupa ~DIM:fn
cegieł|-ka 1 small brick; one’s bit, contribution <cegła ~DIM:fn
chrzc|-iciel 82 (Jan Chrzciciel) John the Baptist <chrzcić ~SFX:agent
czter|-dziest|-y 78 fortieth <czterdzieści
inaugurac|-yjny 0 inaugural, opening <inauguracja ~INTL:yjny
wstęga 61 ribbon, sash
honorarium 65 fee
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
noc|leg|-owy 0 overnight, with beds for the night <nocleg ~ADJ:owy
przy-|rzekać 92 to promise solemnly (to: DAT) <przyrzec =przyrzec ~ASP:ipf
po-|mniej|-szy 139 minor, lesser <mniejszy #(faded)|less|-er
wy-|łącz|-nik 18 switch (for a light, a machine) <wyłączyć ~SFX:nik
normal|-izacja 2 normalisation <normalny ~INTL:cja #normal
puch 89 down, fluff
rydwan 3 chariot
szkalować 172 to slander
kompatybilny 0 compatible
prekursor 26 forerunner, pioneer
akronim 3 acronym
satyr|-yk 16 satirist <satyra #|one who
hydraulik 16 plumber <hydraulika
adres|-owy 0 address <adres ~ADJ:owy
pionier|-ski 6 pioneering <pionier ~ADJ:ski
kontyngent 9 contingent; quota
sprzęt|-owy 0 hardware, equipment <sprzęt ~ADJ:owy
czterysta 500 four hundred
pod-|syc|-ać 47 to fuel, to stir up (a fire, a conflict) <podsycić =podsycić ~ASP:ipf #up|feed|(verb)
model|-owy 0 model, exemplary <model ~ADJ:owy
na-|ćpać 132 (się) to get high (on drugs) (informal) <ćpać #one’s fill
pauza 5 pause, break
topnieć 621 to melt (of snow or ice) =stopnieć
rygor 30 rigour, strict discipline
osobliw|-ość 7 peculiarity, curiosity <osobliwy ~SFX:osc
inżynier|-yjny 0 engineering <inżynieria ~INTL:yjny
do-|walić 396 to add (something nasty) (informal); to let (somebody) have it, to hit (DAT) (informal) <walić #extra
zł|-ośc|-ić 619 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
siat|-k|-ar|-ka 1 volleyball player (a woman) <siatkarz ~SFX:fem
z-|bunt|-ować 59 to incite to rebel; (się) to rebel (against: przeciw) <buntować =buntować #done
roz-|czarow|-ywać 1026 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
zdradz|-iec|-ki 6 treacherous <zdrajca ~ADJ:ski #betray|one who|of …
magnat 34 magnate
wy-|miat|-ać 66 to sweep out; to be brilliant, to rock (slang) #out|sweep|(verb)
kropel|-ka 1 droplet <kropla ~DIM:fn
drzemać 739 to doze =zdrzemnąć
obora 226 cowshed
o-|siąg|-alny 0 attainable, reachable <osiągać ~ADJ:alny
sam|-o-|zwań|-cz|-y 17 self-proclaimed <samozwaniec ~CMP:compound #self||call|one who
słodziutki 6 sweet, cute (affectionate) <słodki
Rosjan|-ka 1 Russian (woman) <Rosjanin ~SFX:fem
roz-|praw|-ka 1 essay (at school) <rozprawa ~DIM:fn
arystokrat|-a 96 aristocrat <arystokracja #aristocrat
inicjacja 2 initiation
ulżyć 1124 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
wice-|mistrz 116 runner-up, silver medallist <mistrz #deputy|champion
mieszan|-iec 881 crossbreed, mongrel <mieszać
milutki 6 nice, cute (affectionate) <miły
kukła 330 dummy, puppet
pałac|-owy 0 palace <pałac ~ADJ:owy
statua 1063 statue
roz-|kwitać 66 to blossom, flourish <kwitnąć =rozkwitnąć #starting
boż|-ek 673 minor god, idol <bóg ~DIM:m #god|little
kasztan 73 chestnut
bursztyn|-owy 0 amber <bursztyn ~ADJ:owy
gęs|-i 58 goose, of a goose <gęś
hipoteka 24 mortgage
eleganc|-ja 2 elegance <elegancki #|(noun)
luz|-ik 13 no worries (informal) <luz ~DIM:m
nie-|u-|chron|-ny 0 inevitable #not|(faded)|protect|-able
wy-|mier|-ny 0 measurable, tangible <wymierzyć ~ADJ:alny #out|measure
igl|-asty 78 coniferous <igła ~ADJ:aty
kawał|-ecz|-ek 20 little bit <kawałek ~DIM:m
skrzypek 97 violinist <skrzypce
wykrzykiwać 166 to shout out =wykrzyknąć
meduza 5 jellyfish
albań|-ski 6 Albanian <Albania ~ADJ:ski
uwikłać 38 to entangle, to embroil; (się) to get entangled (in: w)
nisz|-owy 0 niche <nisza ~ADJ:owy
o-|samot|-n|-iony 19 lonely, left alone <samotny #make|alone|(adjective)|…-ed
u-|szkadz|-ać 11 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf #||keep …ing
migać 66 to flash, to flicker; to use sign language; (się) to dodge (work: od) (informal) =mignąć
Zagrzeb 360 Zagreb
Hiroszima 105 Hiroshima
eliminac|-yjny 0 qualifying (of a match) <eliminacja ~INTL:yjny
panam|-ski 6 Panamanian <Panama ~ADJ:ski
żal|-ić 1239 (się) to complain, to pour out one’s grief <żal #|(verb)
tankować 12 to fill up with petrol =zatankować
egzystencj|-alny 0 existential <egzystencja ~INTL:alny
atrapa 5 dummy, mock-up
recesja 2 recession
nie-|do-|sta|-tek 29 shortage; poverty <dostatek ~ADJ:neg
zamożn|-ość 7 wealth <zamożny ~SFX:osc
krykiet 181 cricket (the game)
fal|-isty 78 wavy <fala ~ADJ:aty
w-|dych|-ać 47 to breathe in, to inhale <dychać #in|breathe|(verb)
cwel 82 bitch, the lowest of the low (prison slang) (vulgar)
dwu|mecz 74 two-legged tie (home and away) <mecz ~CMP:compound #two|match
złodziej|-stwo 14 thieving <złodziej ~SFX:stwo
konfederat 34 confederate <konfederacja
ślusarz 31 locksmith
nie-|przyzwoity 46 indecent <przyzwoity ~ADJ:neg
piastowski 6 of the Piasts (the first Polish dynasty)
zagorzały 133 ardent, staunch
flirtować 45 to flirt
cał|-us 71 kiss (informal) <całować #kiss|(noun)
łydka 1 calf (of the leg)
azbest 86 asbestos
st|-ówka 1 a hundred (zlotys) (informal) <sto
dioda 33 diode
lod|-owc|-owy 0 glacial <lodowiec ~ADJ:owy #ice|the … one|of …
szpon 287 claw, talon
henna 5 henna
za-|sad|-ny 0 justified, well-founded <zasada ~ADJ:ny
egzamin|-ator 26 examiner <egzaminować #|one who
higien|-iczny 0 hygienic, sanitary <higiena ~INTL:yczny
bankiet 9 banquet
frustrować 135 to frustrate =sfrustrować
za-|staw|-ka 1 valve (of the heart) <zastawić ~NOM:ek #shut|put
horoskop 3 horoscope
planet|-arny 0 planetary <planeta ~INTL:alny
pod-|gląd 35 preview #(faded)|look
granit|-owy 0 granite <granit ~ADJ:owy
po-|rost 86 lichen; growth (of hair) <porosnąć #over|grow
lin|-owy 0 rope; (kolejka linowa) cable car <lina ~ADJ:owy
pod-|niec|-ić 75 to excite, to arouse; (się) to get excited =podniecać #up|kindle|(verb)
izolatka 1 isolation room
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
prze-|siedl|-enie 4 resettlement <przesiedlić ~NOM:vn
przemycać 11 to smuggle <przemycić =przemycić
krzew|-ić 518 to spread, to promote (ideas) <krzew #|(verb)
z-|groz|-a 289 horror <groza #(faded)|dread
z-|nie-|kształc|-enie 4 distortion, deformity <zniekształcić ~NOM:vn
po-|ron|-ienie 4 miscarriage <poronić ~NOM:vn
boliwijski 6 Bolivian
miąższ 74 flesh, pulp (of a fruit)
sęp 71 vulture
przesiadywać 310 to sit for hours, hang out
jedn|-o-|płci|-owy 0 same-sex <płeć ~CMP:compound #one||sex
Kalkuta 533 Kolkata, Calcutta
wapno 14 lime (the mineral)
parować 45 to evaporate, to steam =wyparować
u-|praszcz|-ać 23 to simplify <uprościć =uprościć ~ASP:ipf #||keep …ing
jawor 30 sycamore
szatań|-ski 6 satanic, devilish <szatan ~ADJ:ski
równ|-o-|wart|-ość 7 equivalent (in value) <wartość ~CMP:compound #equal||worth
za-|ład|-unek 29 loading <załadować #full|load|(noun)
nie-|dogodn|-ość 7 inconvenience <niedogodny ~SFX:osc
Ankara 321 Ankara
koalic|-yjny 0 coalition <koalicja ~INTL:yjny
wstręt 9 disgust
pół|księżyc 217 crescent <księżyc ~CMP:compound #half|moon
kwartal|-nik 18 quarterly (magazine) <kwartał ~SFX:nik
normal|-ka 1 the usual, nothing special (informal) <normalny #|thing
z-|jaw|-a 5 apparition <zjawić ~NOM:zero
prze-|prac|-ować 10 to work (for a time); to work through; (się) to overwork <pracować #through
prze-|ocz|-yć 15 to overlook <oko =przeoczać #past||(verb)
surów|-ka 1 raw vegetable salad <surowy #|thing
malezyj|-ski 6 Malaysian <Malezja ~ADJ:ski
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
subwencja 2 subsidy
lansować 63 to promote, to launch; (się) to show off (informal) =wylansować
patron|-ka 1 patron saint (a woman) <patron ~SFX:fem
rozprawić 563 (się) to deal, to settle accounts (with: z) =rozprawiać
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
w-|lot 9 inlet, way in <wlecieć #in|fly
tank|-owiec 108 oil tanker #tank|the … one
jaskrawy 49 garish, bright, glaring
syndykat 9 syndicate
do-|kopać 393 to thrash, to give a beating (DAT) (informal); (się) to dig down (to: do) <kopać #as far as|kick, dig
sam|-o-|lub|-ny 0 selfish <lubić ~CMP:compound #oneself||like
po-|kaz|-owy 0 demonstration, for show <pokaz ~ADJ:owy
bryka 24 car, wheels (slang)
kubecz|-ek 20 little mug, pot (of yoghurt) <kubek ~DIM:m
rośl|-in|-ka 1 little plant <roślina ~DIM:fn
demon|-iczny 0 demonic <demon ~INTL:yczny
reform|-ować 12 to reform <reforma =zreformować ~VRB:ować
kapłań|-stwo 14 priesthood <kapłan ~SFX:stwo
jęk 13 groan, moan
amoniak 13 ammonia
monumentalny 0 monumental
człek 214 man, fellow (old-fashioned) <człowiek
farmacja 2 pharmacy (the science, the trade)
patrol|-ować 12 to patrol <patrol ~VRB:ować
tłocz|-yć 98 (się) to crowd, to throng; to press, to pump <tłok #|(verb)
o-|ględz|-iny 95 inspection, examination #all around|look|(noun)
defensyw|-ny 0 defensive <defensywa ~ADJ:ny
wzdychać 25 to sigh =westchnąć
u-|zależ|-n|-ić 41 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
chór|-ek 29 backing vocals; little choir <chór ~DIM:m
u-|warunk|-ować 10 to condition, make dependent <warunkować =warunkować #done
cukinia 2 courgette, zucchini
wy-|biel|-ać 66 to whiten, to bleach <wybielić =wybielić ~ASP:ipf #||keep …ing
gdyń|-ski 6 of Gdynia <Gdynia ~ADJ:ski
dach|-ówka 1 roof tile <dach
ziomuś 599 mate, buddy (slang) <ziom
barbarzyń|-ski 6 barbaric, barbarian <barbarzyńca ~ADJ:ski
za-|chwiać 173 to shake, to upset (a balance: INS); (się) to sway, to totter <chwiać #starting
lokum 856 place to live, lodgings
paczkomat 9 parcel locker <paczka
strzęp 3 shred, scrap
pchła 352 flea
w-|łazić 1160 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 1221 to bend, fold <giąć =zginać #done
onkologia 2 oncology
sutanna 5 cassock
u-|powszechn|-ienie 4 spreading, making widely known <upowszechnić #make|widespread|…-ing
il|-ości|-owy 0 quantitative <ilość ~ADJ:owy
u-|przedz|-ić 60 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|pór 81 pressure, thrust #onto|push
ciul 82 dickhead (vulgar)
barw|-ić 169 to dye, to colour <barwa =zabarwić #|(verb)
ciąż|-owy 0 pregnancy, maternity (as in maternity clothes) <ciąża ~ADJ:owy
nie-|parz|-ysty 78 odd (of a number) <parzysty ~ADJ:neg
przebieran|-iec 161 person in disguise <przebierać ~SFX:agent
markiza 5 awning; marchioness
liryczny 0 lyrical
imperi|-alny 0 imperial <imperium ~INTL:alny
statut|-owy 0 of the statutes, of the charter (of an organisation) <statut ~ADJ:owy
zapuszczać 25 to grow (a beard, one’s hair); to neglect =zapuścić
raj|-ski 6 heavenly, paradise <raj ~ADJ:ski
o-|ciepl|-ać 227 to warm; to insulate; (się) to get warmer <ocieplić =ocieplić ~ASP:ipf #||keep …ing
smak|-o-|łyk 370 delicacy, treat <smak ~CMP:compound #taste||swallow
pończocha 129 stocking
polimer 30 polymer
redak|-tor|-ka 1 editor (a woman) <redaktor ~SFX:fem
prze-|dawn|-ienie 4 lapse, limitation (of a legal claim) <przedawnić ~NOM:vn
zginać 11 to bend, fold =zgiąć
zup|-ka 1 soup (affectionate); (zupka chińska) instant noodles <zupa ~DIM:fn
szczeni|-acz|-ek 112 little puppy <szczeniak ~DIM:m
warzyw|-ny 0 vegetable <warzywo ~ADJ:ny
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
dług|-o-|wiecz|-n|-ość 7 longevity <długowieczny ~CMP:compound #long||age
nie-|groź|-ny 0 harmless, not serious <groźny ~ADJ:neg
arteria 2 thoroughfare; artery
miern|-ota 21 mediocrity <mierny
blasz|-any 0 tin, sheet-metal <blacha #|(adjective)
u-|por|-czywy 49 persistent <upór #(faded)|push|(adjective)
konfiskata 21 confiscation <konfiskować
asymilacja 2 assimilation
podatn|-ość 7 susceptibility, vulnerability <podatny ~SFX:osc
balon|-ik 180 little balloon <balon ~DIM:m
bajecz|-ny 8 fabulous, fairy-tale <bajka ~ADJ:ny
gwizdać 784 to whistle =zagwizdać
abdyk|-acja 2 abdication <abdykować ~INTL:cja
na-|ciesz|-yć 64 (się) to enjoy to the full, to get enough (of: INS) <cieszyć #one’s fill
szczypce 1079 pliers, tongs; claws (of a crab)
szturm|-owy 0 assault (as in assault rifle) <szturm ~ADJ:owy
administrować 12 to administer, to manage
po-|pieprz|-ony 19 crazy, messed up (crude) <popieprzyć ~PART:ny
na-|mac|-alny 0 tangible <macać ~ADJ:alny #(faded)|feel
za-|siać 173 to sow <siać =siać #done
przeciekać 66 to leak =przeciec
ud|-owy 0 thigh, femoral <udo ~ADJ:owy
holować 12 to tow
trakcja 2 overhead line (for trams, trains); traction
szarlotka 1 apple cake
ob-|leg|-ać 568 to besiege #all around|lie|(verb)
jaskra 346 glaucoma
pust|-elnik 16 hermit <pusty #empty
o-|pamięt|-ać 123 (się) to come to one’s senses <pamiętać #(faded)
dusz|pasterz 31 priest (looking after a community) <dusza ~CMP:compound #soul|shepherd
ekstremizm 3 extremism
kontrahent 34 business partner, the other party to a contract
u-|cisk|-ać 11 to press, to pinch; to oppress #(faded)|press|(verb)
tren|-er|-ka 1 coach (a woman) <trener ~SFX:fem
małż 216 mussel, clam
pedofil|-ski 6 paedophile <pedofil ~ADJ:ski
jedn|-o-|kierunk|-owy 0 one-way <kierunek ~CMP:compound #one||direction
rytm|-iczny 0 rhythmic <rytm ~INTL:yczny
namiastka 1 (poor) substitute
spraw|-ka 1 (to twoja sprawka!) it’s your doing! <sprawa ~DIM:fn #affair|little
tlen|-owy 0 oxygen <tlen ~ADJ:owy
nie-|po-|waż|-ny 0 not serious, frivolous <poważny ~ADJ:neg
wy-|malować 10 to paint <malować #done
kamyk 18 pebble <kamień
miesięcz|-nica 27 monthly anniversary <miesiąc #|thing
wtrysk 13 injection (of fuel)
nie-|wol|-nicz|-y 17 slave <niewolnik
haracz 85 protection money; tribute
z-|rekompensować 10 to make up for, to compensate <rekompensować =rekompensować #done
gliwic|-ki 6 of Gliwice <Gliwice ~ADJ:ski
hipnoza 5 hypnosis
matoł 874 dimwit (offensive)
pół|maraton 3 half marathon <maraton ~CMP:compound #half|marathon
papka 1 mush, pulp
względ|-n|-ość 7 relativity <względny ~SFX:osc
opcjon|-alny 0 optional <opcja ~INTL:alny
z-|gub|-a 5 lost item; ruin <zgubić ~NOM:zero
przed-|miot|-owy 0 subject (as in school subject); in question (formal); treating people as things <przedmiot ~ADJ:owy
recept|-ura 28 recipe, formula <recepta #prescription|-ure
morfologia 2 blood count; morphology
dys-|kwalifik|-acja 2 disqualification <dyskwalifikować ~INTL:cja #not|qualify
atencja 2 respect, attention
kumpel|-a 843 mate, pal (a woman) (informal) <kumpel
kajak|-owy 0 canoe, kayak <kajak ~ADJ:owy
od-|restaur|-ować 10 to restore (a building) #again|restore
po-|zmieniać 51 to change (many things) <zmieniać #one by one
chwaleb|-ny 8 glorious, praiseworthy <chwalić ~ADJ:ny
dziewiętnaście 218 nineteen
sędz|-i|-ować 70 to referee, to judge <sędzia ~VRB:ować
u-|satysfakcjon|-ować 10 to satisfy <satysfakcjonować =satysfakcjonować #done
dyskietka 1 floppy disk
magistrala 87 main line, trunk route
chrup|-ka 1 (chrupki) corn puffs, crisps <chrupać ~NOM:ek
prenumerata 21 subscription (to a paper)
wich|-ura 28 gale, strong wind <wicher #gale|big
jedz|-on|-ko 57 food (affectionate) <jedzenie ~DIM:fn
dziw|-ak 16 eccentric, odd person <dziwny ~SFX:trait #odd|one who
rupia 2 rupee
mediana 5 median
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
pal|-nik 18 burner <palić ~SFX:nik
gulasz 85 goulash
imitacja 2 imitation
rafineria 2 refinery
stukać 23 to knock, to tap =stuknąć
anatom|-iczny 0 anatomical <anatomia ~INTL:yczny
tupet 9 cheek, nerve
domniemanie 4 presumption
guz|-ek 20 lump, nodule <guz ~DIM:m
de-|montaż 85 dismantling <montaż #un-|assembly
proletariat 9 proletariat
lasso 14 lasso
na-|by|-tek 29 acquisition, purchase <nabyć ~NOM:ek #(faded)|be
ciekaw|-ski 6 nosy <ciekawy #curious|(adjective)
za-|pal|-nik 18 detonator, fuse <zapalić ~SFX:nik
plusz|-ak 55 soft toy <plusz #|thing
katecheza 5 religious instruction
skal|-isty 78 rocky <skała ~ADJ:aty
ewentu|-aln|-ość 7 eventuality <ewentualny ~SFX:osc
fryzjer|-ka 1 hairdresser (a woman) <fryzjer ~SFX:fem
ponad-|gimnazj|-alny 0 upper-secondary (of schools, until 2019) <gimnazjalny ~ADJ:alny #above|lower secondary school|of …
żebr|-ak 16 beggar <żebrać ~SFX:agent
kaszmir 30 cashmere
roz-|puszcz|-alny 0 soluble, instant (coffee) <rozpuszczać ~ADJ:alny #apart|let go|-able
sylaba 5 syllable
randomowy 0 random (slang)
do-|pasow|-ywać 110 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
sol|-ówka 1 solo; one-to-one fight (informal) <solo
now|-o-|żen|-iec 161 (nowożeńcy) newly-weds <nowy ~CMP:compound #new||marry
czarodziej|-ski 6 magic <czarodziej ~ADJ:ski
mikstura 28 mixture, concoction
motyka 24 hoe
wędkarz 31 angler
hangar 30 hangar
pokor|-ny 8 humble <pokora ~ADJ:ny
Grenlandia 39 Greenland
grzej|-nik 18 radiator, heater <grzać ~SFX:nik
ewidenc|-yjny 0 of records, register <ewidencja ~INTL:yjny
jezior|-ko 57 small lake, pond <jezioro ~DIM:fn
łyknąć 77 to gulp, take a sip =łykać
erupcja 2 eruption
stroić 1066 to dress (somebody) up; to tune (an instrument); (się) to dress up
Francuz|-ka 1 Frenchwoman <Francuz ~SFX:fem
batalia 2 battle, campaign
stoj|-ak 18 stand, rack <stać #|thing
wy-|skok 13 jump up; escapade <wyskoczyć #out|jump
prze-|woz|-owy 0 transport, freight <przewóz ~ADJ:owy
neg|-acja 2 denial, negation <negować ~INTL:cja
w-|pasować 10 to fit in; (się) to fit in (with: w) <pasować #into
na-|mieszać 132 to cause confusion, to stir up trouble (informal) <mieszać #a lot
chwil|-eczka 1 (just a) moment <chwilka ~DIM:fn
randk|-owy 0 dating <randka ~ADJ:owy
prze-|siąk|-nąć 1013 to soak through, to be steeped (in: INS) =przesiąkać #through|seep|(verb)
szes|-na-|-st|-y 78 sixteenth <szesnaście
parz|-ysty 78 even (of a number) <para ~ADJ:aty #pair|(adjective)
spirytus 3 spirit, pure alcohol
radykal|-izm 3 radicalism <radykalny ~INTL:ista
grzesz|-yć 342 to sin <grzech =zgrzeszyć #|(verb)
węgorz 216 eel
kwitn|-ienie 4 flowering <kwitnąć ~NOM:vn
kamieni|-o-|łom 3 quarry <kamień ~CMP:compound #stone||break
renifer 128 reindeer
węch 89 sense of smell
łatw|-izna 113 something easy, a doddle <łatwy #|(noun)
pis|-ar|-ski 6 writer’s, writing <pisarz ~ADJ:ski
targać 11 to tug, to pull; to lug (informal)
rdza 189 rust
ślep|-ota 21 blindness <ślepy #blind|-ness
z-|garniać 23 to rake together, to gather up; to bag, to grab (informal) <zgarnąć =zgarnąć ~ASP:ipf #together|gather
za-|pukać 51 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 449 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
wy-|czerp|-ywać 310 to exhaust, to use up; (się) to run out, to be used up <wyczerpać =wyczerpać ~ASP:ipf
biopsja 2 biopsy
o-|dzi|-ać 309 to clothe, to dress (formal) =odziewać #around|dress|(verb)
gratka 1 treat, rare find
protekcja 2 favouritism, pulling strings
bez-|czyn|-ność 7 inactivity <bezczynny ~SFX:osc #without|act
Portugal|-czyk 16 Portuguese (a man) <Portugalia ~SFX:inhab
na-|gromadz|-ić 60 to accumulate, to amass; (się) to pile up <gromadzić #a lot
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 87 microwave <fala #tiny|wave
wy-|pyt|-ywać 127 to question (about: o) <wypytać =wypytać ~ASP:ipf
ob-|naż|-ać 23 to bare, to expose; (się) to expose oneself <obnażyć =obnażyć ~ASP:ipf #make|naked|(verb)
po-|ży|-ć 151 to live (for some time) <żyć #a while
skandować 160 to chant (slogans)
kręgle 184 ninepins, bowling
pięcioro 219 five (children, or a mixed group) <pięć
wikariusz 31 curate
liści|-asty 78 deciduous, leafy <liść ~ADJ:aty
opad 35 rainfall, snowfall, precipitation <opadać
lśnić 337 to gleam, sparkle
więz|-adło 115 ligament <wiązać #tie
dzierżyć 98 to hold, to wield (bookish)
kaptur|-ek 20 small hood; (Czerwony Kapturek) Little Red Riding Hood <kaptur ~DIM:m
balast 86 ballast, dead weight
brylant 9 cut diamond
ewangel|-izacja 2 evangelisation <ewangelia ~INTL:cja #gospel
junta 21 junta
struś 605 ostrich
pomadka 1 lipstick
plankton 3 plankton
rywal|-ka 1 rival (a woman) <rywal ~SFX:fem
majstersztyk 13 masterpiece
proteina 5 protein
termo-|metr 30 thermometer #heat|measure
po-|lep|-sz|-ać 23 to improve; (się) to get better, to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 78 fourteenth <czternaście
z-|de-|legal|-izować 59 to ban, to make illegal <delegalizować =delegalizować #done|un-|legal
kanalia 2 scoundrel, swine (offensive)
prawiczek 148 virgin (male) (informal)
w-|pak|-ować 277 to stuff in, to cram in; (się) to get oneself (into trouble: w) <pakować #into
litr|-owy 0 one-litre <litr ~ADJ:owy
kolebka 1 cradle
uszczęśliwiać 32 to make happy =uszczęśliwić
pod-|grzać 173 to heat up <grzać =podgrzewać #up
po-|śmiert|-ny 0 posthumous <śmierć ~ADJ:ny #after|death
za-|szyć 101 to sew up; (się) to hide away <szyć =zaszywać #shut
wąs|-ik 18 little moustache <wąs ~DIM:m
wy-|nios|-ły 373 haughty; lofty, towering <wynieść ~PART:ly #up|carry|having …ed
w-|zor|-c|-owy 0 model, benchmark <wzorzec ~ADJ:owy #up|look|(noun)|of …
spryt 9 cleverness, cunning
lepić 849 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
bij|-atyka 24 brawl <bić #beat|thing
jęczmień 159 barley; stye
bawełni|-any 0 cotton <bawełna #|(adjective)
nie-|jasn|-ość 7 unclear point, ambiguity <niejasny ~SFX:osc #not|clear
kurdyjski 6 Kurdish
analfabeta 96 illiterate person
za-|głęb|-ienie 4 hollow, dip <zagłębić ~NOM:vn #(faded)|deep
na-|walić 164 to let people down, to break down (informal); (się) to get drunk (informal) <walić =nawalać #(faded)
kolekcjon|-ować 63 to collect (as a hobby) <kolekcja ~VRB:ować
metabol|-iczny 0 metabolic <metabolizm ~INTL:yczny
na-|skór|-ek 20 epidermis, outer skin <skóra #on|skin|(noun)
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
nie-|śmiesz|-ny 0 unfunny <śmieszny ~ADJ:neg
nordycki 6 Nordic
final|-ny 0 final, end (as in end product) <finał ~ADJ:ny
dysza 189 nozzle
wy-|mow|-ny 8 eloquent, telling <wymowa ~ADJ:ny
marmur|-owy 0 marble <marmur ~ADJ:owy
jordański 6 Jordanian
ormiań|-ski 6 Armenian <Ormianin ~ADJ:ski
chlor 30 chlorine
ubran|-ko 57 child’s clothes <ubranie ~DIM:fn #clothes|little
ewenement 9 sensation, rare event
przy-|tłoczyć 15 to overwhelm, to weigh down <tłoczyć =przytłaczać #onto|press
u-|la|-ć 173 to pour off (a little); (jak ulał) like a glove (of a fit) <lać #off
islandz|-ki 6 Icelandic <Islandia ~ADJ:ski
transport|-owiec 108 transport plane, transport ship <transport
s-|kazan|-iec 161 convict <skazać ~SFX:agent
kufel 162 beer mug
kanaryjski 6 Canary (Wyspy Kanaryjskie: the Canary Islands)
za-|łoż|-yciel|-ski 6 founding <założyciel ~ADJ:ski
pew|-nik 18 certainty, axiom <pewny ~SFX:nik
prawidłow|-ość 7 regularity; correctness <prawidłowy ~SFX:osc
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
ode-|chciewać 927 (się) to be put off, to lose the wish (odechciewa mi się: I’m losing the wish) <odechcieć =odechcieć ~ASP:ipf
po-|wiedz|-on|-ko 57 saying, catchphrase (informal) <powiedzenie #done|make known|(noun)|little
krystal|-iczny 0 crystalline; crystal-clear <kryształ ~INTL:yczny
cieśla 701 carpenter
szermierka 1 fencing (the sport)
renom|-owany 0 renowned <renoma #repute|…-ed
reparacja 2 (reparacje) reparations
projektor 42 projector
romański 6 Romance; Romanesque
etanol 69 ethanol
grill|-ować 70 to barbecue <grill ~VRB:ować
ciśn|-ieni|-owy 0 pressure <ciśnienie ~ADJ:owy
za-|kłopot|-ać 363 to embarrass, to disconcert <kłopot #make|trouble|(verb)
w-|cinać 23 to tuck into, to wolf down (informal); to cut into; (się) to butt in (informal) <wciąć =wciąć ~ASP:ipf
kubeł 838 bucket, bin
użalać 32 (się) to feel sorry (for: nad) <użalić =użalić
lamus 73 (do lamusa) on the scrapheap
po-|strach 89 terror, scourge (of a place) <postraszyć #(faded)|fear
grzew|-czy 17 heating <grzać #|(adjective)
za-|świat|-y 84 the beyond, the hereafter <świat #behind|world
Merkury 877 Mercury
u-|lepsz|-ać 11 to improve <ulepszyć =ulepszyć ~ASP:ipf #make|better|keep …ing
mięcz|-ak 214 weakling, softie; mollusc <miękki ~SFX:trait #soft|one who
spychać 47 to push off, push down =zepchnąć
halucynacja 2 hallucination
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
kolektor 42 collector (as in solar collector)
antysemita 96 anti-Semite
winyl 69 vinyl; vinyl record
tyć 1116 to put on weight =przytyć
z-|ban|-ować 10 to ban (a user) (informal) <banować =banować #done
prze-|cen|-a 5 price cut, sale <przecenić #over again
heretyk 16 heretic
goździk 18 carnation; clove (a spice)
sześcienny 0 cubic
za-|płak|-any 0 in tears, tear-stained <zapłakać ~PART:ny #lost in it|cry
sol|-ić 1055 to salt <sól =posolić #|(verb)
produc|-ent|-ka 1 producer (a woman) <producent ~SFX:fem
u-|nie-|ruchom|-ić 40 to immobilise <nieruchomy ~VRB:ić #make|not|movable
makabryczny 8 macabre, gruesome
z-|żer|-ać 22 to eat away, to consume <zeżreć =zeżreć ~ASP:ipf #done|gobble|(verb)
kuriozalny 0 bizarre, absurd
wy-|poc|-ina 5 (wypociny) scribblings, drivel (contemptuous) <pocić #out|sweat|(noun)
lament 9 lament, wailing
permanentny 0 permanent
peryferie 184 outskirts, periphery
u-|chwalać 47 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
spawać 76 to weld =zespawać
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
gin 3 gin
nie-|mater|-ialny 0 intangible <materialny ~ADJ:neg
ślicznotka 1 pretty girl <śliczny
w-|rzut|-ka 1 cross (in football); late amendment (slipped into a bill) (informal) <wrzucić ~NOM:ek
demencja 2 dementia
na-|byw|-czy 17 purchasing (as in purchasing power) <nabywca #||(adjective)
dziad|-ostwo 14 junk, shoddiness (informal) <dziad ~SFX:stwo #beggar
pasaż 85 arcade, passage
dyskrecja 2 discretion
za-|pęd 35 (zapędy) ambitions, urges <zapędzić #(faded)|rush
krypto-|walut|-a 21 cryptocurrency <waluta #hidden|currency
na-|pręż|-enie 4 tension, stress <naprężyć ~NOM:vn
z-|wieść 336 to deceive, mislead <wieść =zwodzić #aside
salwa 5 salvo; burst (of laughter)
mikroskop|-ijny 0 microscopic <mikroskop ~INTL:yjny
analfabet|-yzm 3 illiteracy <analfabeta ~INTL:ista
drzwi|-owy 0 door <drzwi ~ADJ:owy
grzyw|-ka 1 fringe, bangs <grzywa ~DIM:fn
kołys|-anka 1 lullaby <kołysać ~NOM:ek
kusza 27 crossbow
apostazja 2 apostasy
nie-|wy-|raź|-ny 0 unclear, blurred; off-colour <wyraźny ~ADJ:neg
przy-|swo|-ić 152 to absorb, master <swój =przyswajać ~VRB:ić #to
zgładzić 60 to put to death, to slay
roz-|pieszczać 47 to spoil, to pamper <rozpieścić =rozpieścić ~ASP:ipf
z-|nie-|kształc|-ić 75 to distort, to deform <kształt =zniekształcać #make|not|shape|(verb)
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
wy-|bor|-ny 8 delicious, excellent (old-fashioned) <wybrać ~ADJ:ny
bez-|precedens|-owy 0 unprecedented <precedens ~ADJ:owy #without|precedent
szarża 27 charge (of cavalry); rank
Rom|-ka 1 Roma woman <Rom ~SFX:fem
wypasiony 19 flashy, fancy (informal); fattened
rozum|-ny 8 rational, sensible <rozum ~ADJ:ny
za-|moc|-ować 10 to fix, to mount <mocować =mocować #done
od-|ciąż|-yć 15 to relieve, to take a load off =odciążać #off|weight|(verb)
populist|-yczny 0 populist <populista ~INTL:yczny
nie-|wy-|pał 48 unexploded shell; flop, dud <wypalić #not|off|fire
anonim 3 anonymous letter
progres 3 progress
o-|krzyk|-nąć 272 to hail, to proclaim (as: INS) <krzyknąć #all around
mont|-er 26 fitter, installer <montować #|one who
lukrecja 2 liquorice
z-|mił|-ować 90 (się) to have mercy (on: nad) <miłować #done|dear
koszyk|-ar|-ski 6 basketball <koszykarz ~ADJ:ski
twardz|-iel 82 tough guy (informal) <twardy #hard|one who is …
w-|łaz 3 hatch, manhole <włazić ~NOM:zero
pleśń 121 mould, mildew
o-|patent|-ować 10 to patent <patentować =patentować #done
jarzmo 14 yoke
hut|-nik 16 steelworker <huta ~SFX:nik
u-|myśl|-ny 0 deliberate, intentional <umysł ~ADJ:ny
kiwać 118 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 45 to paralyse =sparaliżować
triumf|-ować 126 to triumph <triumf =zatriumfować ~VRB:ować
such|-ar 42 rusk; corny joke (informal) <suchy #dry|thing
szpara 28 crack, gap, slot
kamerz|-ysta 36 cameraman <kamera ~INTL:ista
info|lini|-a 2 helpline <linia ~CMP:compound #information|line
u-|pewn|-iać 25 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf #||keep …ing
smoła 362 tar, pitch
wy-|do-|stawać 368 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
audiencja 2 audience (with the Pope, a king)
nikiel 909 nickel
płod|-ny 8 fertile; prolific <płód ~ADJ:ny
o-|mdl|-eć 149 to faint #(faded)|faint|(verb)
wy-|ryć 101 to engrave, carve <ryć #out
łzaw|-ić 516 to water (of eyes) <łza #|(verb)
bandzior 323 thug (informal) <bandyta
bilard 478 billiards, pool
za-|walcz|-yć 64 to fight (for: o) <walczyć #starting
o-|próżn|-ić 41 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|za-|zdr|-ośc|-ić 588 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
korozja 2 corrosion
drgnąć 72 to twitch, flinch =drgać
za-|ręcz|-yn|-owy 0 engagement <zaręczyny ~ADJ:owy
u-|gra|-ć 123 to win, to gain (by playing) <grać #managing it
paradygmat 9 paradigm
wyjawiać 25 to reveal, disclose =wyjawić
wafel 1133 wafer; (ice-cream) cone
chmur|-ka 1 little cloud <chmura ~DIM:fn
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
jedn|-o-|rod|-ny 0 uniform, homogeneous ~CMP:compound #one||kind
konopie 224 hemp, cannabis
w-|szczepić 40 to implant; to instil <szczepić =wszczepiać #into|graft
anty-|terror|-yst|-yczny 0 anti-terrorist <terrorystyczny ~INTL:yczny #against|terror|-ist|-ic
stolec 268 stool, faeces (medical)
szabat 9 Sabbath
chlor|-ek 29 chloride <chlor #chlorine|-ide
foli|-owy 0 plastic (of a bag), foil <folia ~ADJ:owy
u-|szczeln|-ić 41 to seal, to make tight <szczelny =uszczelniać ~VRB:ić #make
u-|syp|-iać 11 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
przeciw-|wskaza|-nie 4 contraindication, reason against #against|point to|(noun)
biwak 13 camping, camp
od-|chudz|-ać 66 to slim down; (się) to be on a diet, to try to lose weight <odchudzić =odchudzić ~ASP:ipf #||keep …ing
nawigat|-or 26 navigator <nawigacja #|one who
plaster|-ek 20 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 1 cook (a woman) <kucharz ~SFX:fem
Sudety 84 the Sudetes (mountains in the south-west)
za-|rysować 10 to scratch; to outline; (się) to emerge, to take shape <rysować =zarysowywać #over
konserwatyzm 3 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
dwudziest|-o-|leci|-e 79 twenty years; twentieth anniversary <rok ~CMP:compound #twenty||year
kenij|-ski 6 Kenyan <Kenia ~ADJ:ski
nie-|wdzięcz|-ny 0 ungrateful; thankless <wdzięczny ~ADJ:neg
łgać 863 to lie, to tell lies
dymać 76 to screw, to have sex with (vulgar); to hurry, to leg it (informal)
nachalny 8 pushy
o-|świetl|-ać 11 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf #||keep …ing
prze-|do-|stawać 368 (się) to get through =przedostać #through|as far as|stand
tulić 1112 to cuddle =przytulić
cen|-nik 18 price list <cena ~SFX:nik
s-|chłodz|-ić 60 to chill, cool <chłodzić =schładzać #down
strzyc 1068 to cut (hair), to shear, to mow; (się) to have one’s hair cut =ostrzyc
przed-|ramię 257 forearm <ramię #before|arm
wisien|-ka 1 little cherry <wiśnia ~DIM:fn
nekrolog 13 death notice, obituary
diagnoz|-ować 12 to diagnose <diagnoza =zdiagnozować ~VRB:ować
perkus|-yjny 0 percussion, drum <perkusja ~INTL:yjny
po-|ręcz 93 handrail, banister <ręka #along|hand
imitować 12 to imitate
genealogiczny 0 genealogical (drzewo genealogiczne: family tree)
teoret|-yk 16 theorist <teoria #|one who
za-|znaj|-om|-ić 40 to acquaint (with: z); (się) to familiarise oneself (with: z) <znajomy =zaznajamiać ~VRB:ić #make
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
okoń 305 perch (a fish)
tafla 307 sheet (of glass, water, ice)
woj|-ować 45 to wage war <woj ~VRB:ować
u-|osob|-ienie 4 embodiment, personification <osoba #make|person|(noun)
nie-|ziem|-ski 6 out of this world, unearthly <ziemski ~ADJ:neg
wędkarstwo 14 fishing, angling
świetl|-ik 55 firefly, glow-worm <światło ~DIM:m #light
nie-|u-|myśl|-ny 0 unintentional <umyślny ~ADJ:neg
wiolonczela 87 cello
dzięk|czyn|-ienie 4 thanksgiving ~CMP:compound #thanks|do
gorset 9 corset
cygań|-ski 6 Gypsy (the politer word is romski) <Cygan ~ADJ:ski
kangur 128 kangaroo
trzask 13 crack, bang
wtor|-k|-owy 0 Tuesday <wtorek ~ADJ:owy
po-|płakać 353 to cry for a while; (się) to burst into tears <płakać
depesza 27 dispatch, telegram
kromka 1 slice (of bread)
monetarny 0 monetary
osiem|-na-|-st|-y 78 eighteenth <osiemnaście
let|-n|-isk|-owy 0 holiday, summer (house) <letnisko ~ADJ:owy #summer|(adjective)|place
wy-|pierdolić 164 to throw out, to kick out (vulgar); (się) to fall over (vulgar) <pierdolić =wypierdalać #out
przy-|siad 35 squat (an exercise) <przysiąść ~NOM:zero #a little|sit down
zbieżny 0 convergent, coinciding
wy-|żyw|-ić 176 to feed, to provide food for <żywić =żywić ~ASP:pf
pra-|dawny 0 ancient, primeval <dawny
dezodorant 9 deodorant
buddysta 36 Buddhist
hydraulika 24 plumbing; hydraulics
s-|płodz|-ić 580 to father, to beget <płodzić =płodzić #done
zbyć 245 to brush off; to sell off =zbywać
ropucha 129 toad
wy-|rozumia|-ł|-ość 7 understanding, forbearance <wyrozumiały ~SFX:osc
amulet 9 amulet, charm
il|-o-|raz 3 quotient (iloraz inteligencji: IQ) <ile ~CMP:compound #how many||times
żyzny 597 fertile
ćwiart|-ka 1 quarter <ćwierć ~DIM:fn
uf|-n|-ość 7 trust, confidence <ufny ~SFX:osc
garb 322 hump
pęcz|-ek 20 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 25 to glance, to peek =zerknąć
trój|kąt|-ny 0 triangular <trójkąt ~ADJ:ny
ruletka 1 roulette
Irań|-czyk 16 Iranian <Iran ~SFX:inhab
amnestia 2 amnesty
prze-|milczeć 1010 to pass over in silence, to keep quiet about <milczeć =przemilczać #over
moździerz 56 mortar
nagana 5 reprimand
poza|ziem|-ski 6 extraterrestrial <ziemski ~NPFX:place #beyond|earth|(adjective)
zegar|-owy 0 clock (tower); (bomba zegarowa) time bomb <zegar ~ADJ:owy
wy-|zwać 153 to challenge; to call names, to insult <zwać =wyzywać #out
z-|głęb|-ić 248 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
zorza 1233 (zorza polarna) northern lights; glow of dawn
użycz|-yć 15 to lend, to let use (somebody something: DAT GEN) <użytek =użyczać #use|(verb)
rżnąć 1035 to saw, to cut; (vulgar) to screw
symfon|-iczny 0 symphony, symphonic <symfonia ~INTL:yczny
detektyw|-istyczny 0 detective (novel, agency) <detektyw ~INTL:yczny #detective|-istic
zalążek 20 germ, beginnings (of an idea)
po-|gub|-ić 183 to lose (one after another); (się) to lose the thread, to get confused <gubić #one by one
syberyj|-ski 6 Siberian <Syberia ~ADJ:ski
aspiryna 5 aspirin
finisz 85 finish (of a race)
za-|płod|-n|-ić 41 to fertilise, to impregnate <płodny =zapładniać ~VRB:ić #make
współ-|zawodni|-ctwo 14 rivalry, competition <zawodnik ~SFX:stwo #together|competitor
wosk|-owy 0 wax <wosk ~ADJ:owy
asystować 45 to assist
sylwestr|-owy 0 New Year’s Eve <sylwester ~ADJ:owy #New Year’s Eve
przy-|droż|-ny 0 roadside <droga ~ADJ:ny #close by
wy-|niszczyć 15 to devastate, to ravage; to exhaust (the body) <niszczyć =wyniszczać
lekko-|atlet|-yka 24 athletics <atletyka ~INTL:yka #light|athlete
knajp|-ka 1 little pub, bistro <knajpa ~DIM:fn
re-|aktyw|-ować 70 to reactivate, to revive #again|active
pazur|-ek 20 (little) claw <pazur ~DIM:m
wy-|pluć 101 to spit out <pluć =wypluwać #out
lal|-eczka 1 little doll <lalka ~DIM:fn
sprzężenie 4 coupling; (sprzężenie zwrotne) feedback
nie-|do-|sta|-tecz|-ny 0 insufficient; fail (the lowest school mark) <dostateczny ~ADJ:neg
dermato|-log 171 dermatologist ~INTL:yka #skin|-logist
mors 71 walrus; winter bather
mocz|-yć 422 to wet, soak <mokry =zmoczyć ~VRB:ić
rent|-own|-ość 7 profitability <rentowny ~SFX:osc #yield|of …
zabor|-ca 44 occupying power, invader <zabór ~SFX:agent
do-|trwać 123 to last, to hold out (until: do) <trwać #to the end
za-|krzyw|-ić 40 to bend, to curve <krzywić =zakrzywiać #make
pony 988 pony
obu|stron|-ny 0 two-sided, on both sides; mutual <strona ~CMP:compound #both|side
za-|inaugurować 59 to inaugurate, to open <inaugurować =inaugurować #done
po-|zywać 47 to sue, to take to court <pozwać =pozwać ~ASP:ipf
wytrawny 8 dry (of wine); seasoned, expert
fiolet 9 purple, violet
wybredny 8 fussy, picky
po-|drapać 131 to scratch <drapać =drapać ~ASP:pf
u-|króc|-ić 389 to curb, to put a stop to <krótki ~VRB:ić #make
kołys|-ka 1 cradle <kołysać ~NOM:ek
skrobia 37 starch
po-|mord|-ować 59 to murder (many people) <mordować #one by one
katolicz|-ka 1 Catholic (a woman) <katolik ~SFX:fem
rom|-ski 6 Roma, of the Roma <Rom ~ADJ:ski
ban|-ować 63 to ban (a user) (informal) <ban =zbanować ~VRB:ować
nor|-ka 1 mink; (small) burrow <nora ~DIM:fn
profil|-ować 70 to profile, to shape <profil ~VRB:ować
u-|moc|-ować 10 to fix, to fasten <mocować #done
biust|-o-|nosz 56 bra <nosić ~CMP:compound #bust||carry
praktyk|-ant 34 trainee, intern <praktyka #practice|one who
dzwon|-ecz|-ek 20 little bell <dzwonek ~DIM:m
po-|rąbać 200 to chop up <rąbać =rąbać #to pieces
kost|-nica 27 mortuary <kość #bone|place for
produkt|-ywny 8 productive <produkt ~INTL:alny
kierunk|-o-|wskaz 3 indicator (on a car); signpost <wskazać ~CMP:compound #direction||point
trojański 6 Trojan
estrada 33 stage, platform
facebookowy 0 Facebook (as in Facebook page)
za-|wyż|-yć 15 to overstate, to set too high =zawyżać #too much|high|(verb)
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
za-|kl|-ęty 46 enchanted, under a spell <zakląć ~PART:ny
wy-|nagradzać 11 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 77 (się) to have a nap <drzemać =drzemać
sanitariusz|-ka 1 army nurse, medical orderly (a woman) <sanitariusz ~SFX:fem
burz|-owy 0 storm, stormy <burza ~ADJ:owy
gastronomia 2 catering, the restaurant trade
do-|pełn|-iać 11 to complete, to top up; to fulfil (GEN) (formal) <dopełnić =dopełnić ~ASP:ipf #||keep …ing
delikatn|-ość 7 delicacy, gentleness <delikatny ~SFX:osc
pij|-awka 1 leech <pić #drink|one that …s
dziąsło 300 gum (in the mouth)
login 3 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 217 block of wood, log
przysiąc 586 to swear, to vow =przysięgać
za-|troszcz|-yć 64 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
z-|bieg|-ły 50 runaway, escaped <zbiec #off|run|…-ed
geologia 2 geology
wz-|magać 23 to intensify, to heighten; (się) to grow stronger (of wind) <wzmóc =wzmóc ~ASP:ipf
kawior 30 caviar
wy-|pchać 38 to stuff, to fill <pchać =wypychać #(faded)
migowy 0 sign (as in sign language)
bransoleta 21 bracelet (large), bangle
dyplomowany 0 qualified, certified <dyplom
Włosz|-ka 1 Italian (woman) <Włoch ~SFX:fem
nie-|zastąp|-iony 19 irreplaceable <zastąpić ~ADJ:neg #not|replace|…-ed
rak|-owy 0 cancer; crayfish <rak ~ADJ:owy
z-|wycz|-aj|-owy 0 customary <zwyczaj ~ADJ:owy #done|used to|(noun)
prze-|obraz|-ić 165 to transform; (się) to change (into: w) <obraz =przeobrażać #over again|shape|(verb)
wypaczyć 15 to warp, distort =wypaczać
graf 3 graph (in mathematics: points joined by lines)
obywatel|-ka 1 citizen (a woman) <obywatel ~SFX:fem
prze-|dziwny 0 very strange, wondrous <dziwny #very
kustosz 31 curator
przed-|łoż|-yć 446 to submit, to present (formal) =przedkładać #in front|lay|(verb)
kopn|-iak 329 kick <kopnąć #|thing
zdumi|-ony 19 astonished, amazed <zdumieć ~PART:ny
sam|-o-|lot|-owy 0 plane, air <samolot ~ADJ:owy
represjon|-ować 70 to persecute <represja ~VRB:ować
busz 74 the bush
ekstaza 5 ecstasy
prze-|sad|-ny 0 exaggerated, excessive <przesada ~ADJ:ny #too much|plant|of …
z-|węż|-enie 4 narrowing <zwęzić ~NOM:vn #make
błahy 666 trivial
migotać 884 to flicker, twinkle
za-|burz|-ać 23 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf #||keep …ing
sanki 137 sledge, sled
nie-|dola 2 misery, hard lot (literary) #not|lot
u-|rzec 1129 to enchant, to captivate <rzec =urzekać #(faded)
neurologia 2 neurology
roz-|budow|-ywać 110 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
fucha 129 job on the side (informal)
na-|baw|-ić 150 (się) to catch, to develop (an illness: GEN) <bawić #(faded)|(faded)|(verb)
kaloryfer 42 radiator
kwit 9 receipt, slip
wy-|patr|-ywać 198 to look out (for: GEN) <wypatrzyć =wypatrzyć ~ASP:ipf
wy-|praszać 92 to ask (somebody) to leave; (wypraszam sobie!) I won’t have that! <wyprosić =wyprosić ~ASP:ipf
pod-|koszul|-ek 20 vest, T-shirt <koszula #under|shirt|(noun)
połać 583 stretch (of land)
szympans 71 chimpanzee
za-|awans|-ować 10 to advance, to take further <awansować #done
żaluzja 2 blind (on a window)
za-|ręcz|-ony 19 engaged (to be married) <zaręczyć ~PART:ny #for keeps|hand
grabić 775 to rake; to plunder
przyśpieszać 23 to speed up (also przyspieszać) =przyśpieszyć
z-|drobn|-ienie 4 diminutive, pet form <drobny #make|small|(noun)
z-|neutral|-izować 10 to neutralise <neutralizować =neutralizować #done|neutral
na-|wilż|-ać 227 to moisturise, to humidify <nawilżyć =nawilżyć ~ASP:ipf #full|moist|(verb)
bagatelizować 63 to play down =zbagatelizować
po-|rosnąć 366 to grow over, to become overgrown (with: INS) <rosnąć =porastać #all over
ekstrakt 9 extract
przed-|mow|-a 117 preface <mowa #before|speech
dywan|-ik 18 rug, mat; carpet (where one is told off) <dywan #carpet|little
kur|-nik 18 henhouse <kura ~SFX:nik
dokład|-ka 1 second helping <dokładać ~NOM:ek
kondensator 42 capacitor
pegaz 71 winged horse
w-|cią|-ć 1138 to cut into; (się) to butt in (informal) <ciąć =wcinać #into
na-|głośn|-ić 41 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
habilitowany 0 (doktor habilitowany) with the habilitation, the degree above a doctorate
abstynencja 2 abstinence (from alcohol)
z-|licz|-yć 15 to count (up) <liczyć #together
rab|-uś 599 robber <rabować #rob|one who
u-|waż|-ny 8 attentive, careful <uwaga ~ADJ:ny
obrzeza|-nie 4 circumcision <obrzezać ~NOM:vn
na-|głaśn|-iać 11 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf #||keep …ing
po-|pierdolić 164 to mix up (vulgar); (popierdoliło cię?) are you out of your mind? (vulgar) <pierdolić #(faded)
tele-|widz 116 viewer (of television) <widz #television|viewer
z-|łowić 194 to catch (a fish) <łowić =łowić #done
za-|łagodz|-ić 1194 to ease, to smooth over <łagodzić #over
żuchwa 5 lower jaw
po-|parz|-enie 4 burn, scald <poparzyć ~NOM:vn
melancholia 2 melancholy
bur|-ek 112 mutt, farm dog (informal) <bury #dun|the … one
gnębić 768 to oppress, to bully; to trouble
z-|ob-|raz|-ować 10 to illustrate, show <obrazować =obrazować #done
od-|cisnąć 188 to leave (a print, a mark); to press out <cisnąć =odciskać #off
za-|pchać 38 to clog, to stuff <pchać =zapychać #full
ekscyt|-acja 2 excitement <ekscytować ~INTL:cja
za-|ręcz|-yć 15 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
jamnik 55 dachshund
paster|-ski 6 shepherd’s; pastoral <pasterz ~ADJ:ski
karton|-owy 0 cardboard <karton ~ADJ:owy
sztućce 263 cutlery
na-|jem|-ca 44 tenant <nająć ~SFX:agent
drogeria 2 chemist’s (for cosmetics and household goods)
recytować 12 to recite =wyrecytować
nadziewać 47 to stuff, fill =nadziać
minister|-ialny 0 ministerial <minister ~INTL:alny
wnętrz|-n|-ości 348 entrails, guts <wnętrze #inside
reinkarnacja 2 reincarnation
wegetar|-iański 6 vegetarian <wegetarianin ~ADJ:ski
sze|ścian 3 cube <ściana ~CMP:number #six|wall
par|-o-|wóz 191 steam engine <wóz ~CMP:compound #steam||carriage
nie-|moż|-liw|-ość 7 impossibility <niemożliwy ~SFX:osc
próżny 8 vain; empty
selektywny 0 selective
haft 9 embroidery
wy-|pożyczać 47 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
za-|krw|-aw|-ić 183 to stain with blood <krwawić #all over
gorliwy 49 eager, zealous
kalina 5 guelder rose
od-|wiert 9 borehole <wiercić #(faded)|drill
urbanizacja 2 urbanisation
wiosło 300 oar, paddle
tratwa 5 raft
stoper 42 stopwatch
rozjaśniać 23 to brighten, lighten; (się) to brighten up, to clear =rozjaśnić
prosperować 157 to prosper, to do well
owsi|-any 0 oat <owies #|(adjective)
trzaskać 23 to bang, to slam; to crack =trzasnąć
ilustr|-ator 26 illustrator <ilustrować #|one who
hokej|-owy 0 ice-hockey <hokej ~ADJ:owy
pra-|wybor|-y 84 primaries, primary election <wybory #first|election
zęb|-aty 46 toothed; cog (wheel) <ząb #tooth|with …
próchnica 27 tooth decay
klon|-owy 0 maple <klon ~ADJ:owy
z-|mielić 52 to grind, to mince <mielić =mielić ~ASP:pf
wy-|łowić 194 to fish out <łowić =wyławiać #out
o-|lśnić 41 to dazzle; (olśniło mnie) it dawned on me <lśnić =olśniewać #(faded)
u-|tlen|-iać 11 to oxidise; to bleach (hair) <utlenić =utlenić ~ASP:ipf #||keep …ing
stron|-ić 1067 to shun, to avoid (od) <strona #|(verb)
ś-|ciemn|-iać 32 to fib, make things up (informal); to darken; (się) to get dark <ściemnić =ściemnić ~ASP:ipf #||keep …ing
Chin|-ka 1 Chinese (woman) <Chińczyk ~SFX:fem
roz-|budzić 60 to wake (somebody) up fully; to arouse, to stir; (się) to wake up fully <budzić =rozbudzać #getting going
wyrządzać 11 to do, cause (harm, damage) =wyrządzić
seks|-istow|-ski 6 sexist <seksista ~ADJ:ski
przy-|swaj|-ać 47 to absorb, master <przyswoić =przyswoić ~ASP:ipf #||keep …ing
licencjonowany 0 licensed <licencja
za-|truwać 11 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
pod-|wy-|kon|-awca 44 subcontractor <wykonawca #under
włoch|-aty 46 hairy, shaggy <włos ~ADJ:aty
po-|stron|-ny 0 outside (osoba postronna: outsider) <strona ~ADJ:ny #(faded)
przy-|pal|-ić 52 to burn, singe; (się) to get burnt (of food) <palić =przypalać #a little
czyhać 66 to lurk, to lie in wait (for: na)
u-|twierdzić 60 to confirm, to strengthen (in a belief: w) <twierdzić =utwierdzać #(faded)|make firm
jeźdz|-iec|-ki 6 riding, equestrian <jeździec ~ADJ:ski
pod-|żeg|-ać 32 to incite (to: do) #under|burn|(verb)
cudz|-o-|łó|-stwo 14 adultery <łoże ~SFX:stwo #another’s||bed
młyn|-ek 20 grinder (for coffee, pepper) <młyn ~DIM:m
rabować 12 to rob, plunder =obrabować
kij|-ek 20 small stick; ski pole <kij ~DIM:m
za-|drapa|-nie 4 scratch <zadrapać ~NOM:vn
tro|-ić 515 (dwoić się i troić) to be everywhere at once, to do the work of three <troje #three|(verb)
grz|-anka 1 piece of toast; crouton <grzać ~NOM:ek
za-|ta|-ić 632 to conceal, to withhold =zatajać #(faded)|secret|(verb)
uposażenie 4 salary (formal)
po-|szlak|-a 24 piece of circumstantial evidence <szlak #(faded)|trail
secesja 2 Art Nouveau; secession
po-|łapać 192 to catch (one after another); (się) to get the hang (of: w), to work it out (informal) <łapać #one by one
po-|skutk|-ować 62 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 31 bricklayer <mur ~SFX:arz
maśl|-any 0 butter <masło #|(adjective)
brodawka 1 wart; nipple
Azjat|-ka 1 Asian (woman) <Azjata ~SFX:fem
portki 137 trousers (informal)
biel|-ik 55 white-tailed eagle <biały #white|the … one
glini|-any 0 clay, earthenware <glina #|(adjective)
s-|krzyw|-ić 40 to bend, to make crooked; (się) to pull a face, to wince <krzywić =krzywić #done
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
brydż 208 bridge (the card game)
balustrada 33 railing, banister
stalker 26 stalker
barok 13 the Baroque
salsa 5 salsa
obrus 287 tablecloth
nie-|u-|lecz|-alny 0 incurable <uleczyć ~ADJ:neg #not|done|cure|-able
z-|gnieść 613 to crush <gnieść =gnieść #done
ze-|drzeć 602 to tear off; to fleece <drzeć =zdzierać #off
autoryzować 376 to approve (one’s own interview, before it is printed); to authorise
po-|rzecz|-ka 1 currant (red or black) <rzeka #along|river|thing
kwalifikow|-any 0 qualified, skilled <kwalifikować ~PART:ny
konduktor 26 ticket inspector, train guard
o-|lśniewać 80 to dazzle <olśnić =olśnić ~ASP:ipf
przy-|siąść 447 to sit down (for a moment); (się) to come and sit (with somebody: do) <siąść =przysiadać #close
mauzoleum 65 mausoleum
ob-|iad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
po-|ży|-cie 43 married life, living together (formal) <żyć ~NOM:vn #(faded)|live
kipieć 535 to boil over; to seethe =wykipieć
czub 73 crest, tuft
korespondenc|-yjny 0 correspondence, postal <korespondencja ~INTL:yjny
po-|smarować 10 to spread, smear <smarować =smarować #all over
po-|być 441 to be, to stay (for a while) <być #a while
zdruzgotać 1215 to shatter, to crush
piecząt|-ka 1 rubber stamp, stamp <pieczęć ~DIM:fn
roz-|siewać 11 to scatter, to spread <rozsiać =rozsiać ~ASP:ipf
amnezja 2 amnesia
pod-|bród|-ek 20 chin <broda ~NPFX:place #under|chin|(noun)
nie-|drogi 223 inexpensive <drogi ~ADJ:neg
syn|-owa 158 daughter-in-law <syn #son|female
leś|-niczy 484 forester <las #|(adjective)
grzeczn|-ość 7 politeness; favour <grzeczny ~SFX:osc
zanurzać 11 to dip, immerse; (się) to dive, to go under =zanurzyć
za-|lesi|-ony 19 wooded <zalesić ~PART:ny
osiedlać 23 (się) to settle <osiedlić =osiedlić
skarb|-onka 1 piggy bank, money box <skarb #treasure|thing
likier 30 liqueur
ryć 244 to dig, to root; to carve
scyzoryk 18 penknife
wąchać 25 to smell, sniff =powąchać
puenta 21 punchline
Majorka 178 Majorca
akwarela 87 watercolour
ś-|cisnąć 188 to squeeze <cisnąć =ściskać #together
żelaz|-ko 57 iron (for clothes) <żelazo ~DIM:fn
klękać 25 to kneel down =klęknąć
bimber 327 moonshine
po-|wit|-alny 0 welcoming, welcome <powitać ~INTL:alny
wy-|staw|-owy 0 exhibition, display <wystawa ~ADJ:owy
robot|-yka 24 robotics <robot ~INTL:yka
o-|czern|-iać 11 to slander, to blacken (somebody’s name) <oczernić =oczernić ~ASP:ipf #||keep …ing
dyktando 262 dictation
o-|włos|-ienie 4 body hair <włos #all over|hair|(noun)
do-|ręcz|-yć 15 to deliver, hand over <ręka =doręczać #to someone||(verb)
kemping 13 campsite
czterdziest|-ka 1 forty; fortieth birthday <czterdzieści #forty|thing
po-|składać 38 to put together, to fold (one after another) <składać #one by one
jałmużna 5 alms
bryza 5 breeze
na-|kreśl|-ić 52 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 581 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
ode-|chcieć 926 (się) to be put off, to lose the wish (odechciało mi się: I don’t feel like it any more) <chcieć =odechciewać #un-
cał|-o-|rocz|-ny 0 all-year, open all year <rok ~CMP:compound #whole||year
s-|puchnąć 357 to swell up <puchnąć =puchnąć ~ASP:pf
szparag 18 asparagus (mostly plural)
instruk|-tor|-ka 1 instructor (a woman) <instruktor ~SFX:fem
po-|częstować 59 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
felieton|-ista 36 columnist <felieton ~INTL:ista
lukier 859 icing
karci|-any 0 card (games) <karta #|(adjective)
implikacja 2 implication
po-|zamykać 132 to close (one after another), lock up <zamykać #one by one
za-|gub|-ić 40 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
za-|życzyć 64 (zażyczyć sobie) to ask for, to demand (GEN) <życzyć #(faded)
chytry 291 sly, cunning; greedy (informal)
za-|siedl|-ić 229 to populate, to settle =zasiedlać #full|settle|(verb)
u-|grunt|-ować 10 to consolidate, to put on a firm footing <gruntować #make
popularn|-o-|nauk|-owy 0 popular science <naukowy ~CMP:compound #popular||science
mim 68 mime artist
nikotyna 5 nicotine
kardiologia 2 cardiology
wybawić 40 to save, to deliver (from: od) =wybawiać
s-|koryg|-ować 10 to correct <korygować =korygować ~ASP:pf
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
przy-|mrużyć 15 to half-close, to narrow (one’s eyes) <mrużyć #a little|narrow
głęb|-in|-owy 0 deep-sea <głębina ~ADJ:owy
zioł|-owy 0 herbal <zioło ~ADJ:owy
socjal 69 welfare, benefits (informal) <socjalny
wabić 169 to lure; (się) to be called (of a dog) =zwabić
kontur 30 outline
telegram 3 telegram
kul|-isty 78 spherical <kula ~ADJ:aty #ball|like a …
pre-|histor|-yczny 0 prehistoric <historyczny ~INTL:yczny #before|history
roz-|rost 86 growth, expansion <rozrosnąć #outwards|grow
szyb|-owiec 108 glider <szybować
sod|-owy 0 soda (woda sodowa: soda water); sodium <soda ~ADJ:owy
bez-|dziet|-ny 0 childless <dziecko ~ADJ:ny #without|child
pełzać 23 to crawl, to creep
odkryw|-czy 17 revealing, innovative <odkrywca #|(adjective)
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 286 to make dirty, soil; (się) to get dirty <brudny =pobrudzić ~VRB:ić
wy-|gad|-ywać 119 to talk (nonsense), to say (all sorts of things) (informal) <gadać ~ASP:ipf #out
prze-|pychać 47 to push through; to unblock (a pipe); (się) to push one’s way through, to jostle <przepchnąć =przepchnąć ~ASP:ipf
backup 3 backup
kontuzj|-owany 0 injured (in sport) <kontuzja #injury|…-ed
po-|tłuc 449 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 141 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
prelegent 34 speaker (who gives a talk)
konstelacja 2 constellation
po-|mnożyć 446 to multiply <mnożyć =mnożyć #done
pragmatyczny 0 pragmatic
nie-|u-|strasz|-ony 19 fearless, undaunted <straszyć ~PART:ny #not|(faded)|frighten
dworz|-anin 146 courtier <dwór ~SFX:inhab #court|one from
włócz|-ęga 1162 tramp, vagabond <włóczyć #roam|one who
s-|chronić 269 (się) to take shelter, to take refuge <chronić =chronić #done
o-|glądnąć 72 to watch, to have a look at (regional) <oglądać =oglądać
wy-|tatuować 59 to tattoo; (się) to get a tattoo <tatuować =tatuować ~ASP:pf
po-|szczyc|-ić 228 (się) to pride oneself (on: INS) <szczycić #done|pride|(verb)
prze-|rąbać 200 to chop through; (mieć przerąbane) to be in trouble (informal) <rąbać #through
krzem|-owy 0 silicon (Dolina Krzemowa: Silicon Valley) <krzem ~ADJ:owy
licz|-eb|-ny 8 numerical; numerous (bookish) <liczba ~ADJ:ny
u-|śmierc|-ić 75 to kill, to put to death <śmierć =uśmiercać #make||(verb)
za-|adoptować 10 to adopt (a child) <adoptować =adoptować #done
do-|głęb|-ny 8 thorough, in-depth ~ADJ:ny #as far as|deep|of …
akordeon 3 accordion
kuleć 840 to limp
zwoływać 110 to call together, convene =zwołać
owies 949 oats
za-|miatać 25 to sweep <zamieść =zamieść ~ASP:ipf
uniform 3 uniform
osuszać 11 to dry; to drain =osuszyć
kabaret|-owy 0 cabaret, comedy <kabaret ~ADJ:owy
technolog 171 technologist <technologia
roz-|rusz|-nik 18 pacemaker; starter (of an engine) <rozruszać ~SFX:nik
po-|średn|-icz|-yć 147 to mediate, to act as a go-between <pośrednik #|||(verb)
równ|-o-|czes|-ny 143 simultaneous <czas ~CMP:compound #equal||time
sroka 24 magpie
wazelina 5 petroleum jelly, Vaseline
położn|-ictwo 14 obstetrics <położna #midwife
ganek 29 porch
newsletter 42 newsletter
w-|lecieć 443 to fly in <lecieć =wlatywać #in|fly
Mongolia 39 Mongolia
balansować 45 to balance
wy-|sychać 23 to dry up, to dry out <wyschnąć =wyschnąć ~ASP:ipf
reform|-ator 26 reformer <reforma #|one who
nie-|smak 13 distaste, bad taste <smak ~ADJ:neg
w-|top|-a 5 blunder, flop (slang) <wtopić #in|sink
wy-|sport|-ow|-any 0 athletic, fit <sport #(faded)|sport||…-ed
rozprawiać 315 to hold forth, to talk at length (about: o); (się) to deal, to settle accounts (with: z) <rozprawić =rozprawić
burka 1 burka
nie-|wiad|-omy 0 unknown <wiadomy ~ADJ:neg
wanilia 2 vanilla
za-|lat|-ywać 1191 to whiff, to smell (of: INS) (informal) <lecieć #(faded)|fly
za-|żegn|-ać 38 to avert, to head off (a crisis) <żegnać #(faded)
za-|patrzyć 15 (się) to be lost in looking (at: w); to follow the example (of: na) <patrzyć #lost in it
absorbować 12 to absorb =zaabsorbować
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
regał 48 shelving unit, bookcase
gąs|-ka 1 little goose; silly girl <gęś ~DIM:fn
po-|ręcz|-yć 109 to vouch (for: za) <ręczyć =ręczyć #done
bagaż|-owy 0 luggage; (as a noun) porter <bagaż ~ADJ:owy
dydaktyka 24 teaching methods, didactics
sracz|-ka 1 the runs (vulgar) <srać ~NOM:ek
u-|przedz|-ony 19 prejudiced; warned <uprzedzić ~PART:ny
za-|aprob|-ować 10 to approve <aprobować =aprobować #done|approval|(verb)
obelisk 13 obelisk
s-|kuć 101 to chain, to handcuff; to chip off <kuć =skuwać #together
wspin|-acz 31 climber <wspinać ~SFX:agent
ekwipunek 29 gear, equipment
u-|akt|-ywn|-ić 41 to activate; (się) to become active <aktywny =uaktywniać ~VRB:ić #make
Zurych 168 Zurich
recital 69 recital
gniew|-ny 8 angry <gniew ~ADJ:ny
dzięcioł 517 woodpecker
auto-|stop 3 hitchhiking #car|stop
rychły 167 speedy, early
zbir 323 thug
nie-|do-|ciąg|-nięcie 43 shortcoming, flaw <dociągnąć ~NOM:vn #not|as far as|pull|…-ing
o-|drob|-in|-ka 1 tiny bit <odrobina ~DIM:fn
typ|-ować 63 to predict, to bet on; to pick <typ =wytypować ~VRB:ować
przełajowy 0 cross-country
balon|-owy 0 balloon <balon ~ADJ:owy
wisi|-or|-ek 20 pendant <wisieć ~DIM:m #hang|thing|little
ośmio|let|-ni 58 eight-year-old, eight-year <osiem ~CMP:number #eight|year
wy-|ciekać 66 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 1050 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 23 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 1183 to flash, start to shine
winylowy 0 vinyl
handl|-owiec 107 salesman; trader <handel ~SFX:agent
prelekcja 2 talk, lecture
Ormianin 146 Armenian (a man)
wściek|-l|-izna 113 rabies <wściekły #||(noun)
ośmioro 219 eight (children, or a mixed group) <osiem
w-|czu|-ć 151 (się) to put oneself (in somebody’s place, a role: w) <czuć =wczuwać #into
nie-|po-|ję|-ty 46 inconceivable <pojąć ~ADJ:neg #not|done|take|…-ed
wy-|po-|cz|-ęty 46 rested, refreshed <wypocząć ~PART:ny
na-|świetl|-ać 11 to expose, to irradiate; to shed light on <naświetlić =naświetlić ~ASP:ipf #onto|light|(verb)
za-|giąć 369 to bend, to fold <giąć =zaginać #over
manewr|-ować 45 to manoeuvre <manewr ~VRB:ować
szerszeń 305 hornet
s-|prężyć 15 to compress; (się) to make an effort (informal) <prężyć =sprężać #together
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
oliw|-ny 0 olive <oliwa ~ADJ:ny
o-|pal|-ony 19 tanned <opalić ~PART:ny
nektar 30 nectar
paprycz|-ka 1 (hot) little pepper <papryka ~DIM:fn
insynuacja 2 insinuation
podmuch 89 gust
rozpusta 179 debauchery
samot|-nik 16 loner <samotny ~SFX:nik
s-|trawić 40 to digest <trawić =trawić ~ASP:pf
drozd 736 thrush (a bird)
izotop 3 isotope
tchórz|-liwy 49 cowardly <tchórz ~ADJ:liwy
znoś|-ny 8 bearable, tolerable <znosić ~ADJ:alny
skalpel 145 scalpel
nos|-o-|roż|-ec 394 rhinoceros <róg ~CMP:compound #nose||horn
oszałami|-ający 17 stunning, staggering <oszałamiać ~PART:acy
wy-|kraść 577 to steal, to abduct; (się) to slip out <kraść =wykradać
s-|koordynować 10 to coordinate <koordynować =koordynować #done
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
snowboard 35 snowboard; snowboarding
niższ|-ość 7 inferiority <niższy ~SFX:osc #lower
staran|-ny 8 careful, neat <starać ~ADJ:ny
koryg|-ować 12 to correct =skorygować ~VRB:ować #correct|(verb)
po-|złac|-any 0 gilded, gold-plated <złoto #over|gold|(adjective)
ob-|dar|-ować 10 to give presents to <darować =obdarowywać #(faded)
kawaler|-ka 1 studio flat <kawaler #|thing
korzen|-ny 0 spiced (with cloves, cinnamon …) <korzeń ~ADJ:ny
paszcza 27 jaws, maw (of a beast)
z-|głęb|-iać 25 to explore, get to the bottom of <zgłębić =zgłębić ~ASP:ipf #||keep …ing
wicher 327 gale, strong wind
kos|-iarka 1 lawnmower <kosić ~SFX:tool #mow
a-|symetr|-yczny 0 asymmetrical <symetryczny ~INTL:yczny #not|symmetry
za-|implementować 10 to implement (software) <implementować =implementować #done
czar|-ownik 16 wizard, sorcerer <czar ~SFX:nik
za-|wir|-owanie 4 turbulence, upheaval <wirować #starting|whirl
cyrk|-owy 0 circus <cyrk ~ADJ:owy
star|-oć 313 old thing (mostly plural: starocie) <stary #old|(noun)
przedsiębiorczy 17 enterprising
od-|s-|prze-|da|-ć 575 to resell, to sell on <sprzedać =odsprzedawać #again
prze-|błysk 13 glimmer, flash (of genius) <błysk #through
nie-|do-|świadcz|-ony 19 inexperienced <doświadczyć ~ADJ:neg #not|(faded)|bear witness|…-ed
wy-|pchnąć 88 to push out <pchnąć =wypychać #out
woń 121 scent, fragrance; (strong) smell (bookish)
info-|grafik|-a 24 infographic <grafika #information|graphics
od-|separować 10 to separate <separować =separować #apart
Arktyka 178 the Arctic
wok 18 wok
grzyb|-ica 27 fungal infection <grzyb #fungus|illness
rozbrajać 118 to disarm; to defuse =rozbroić
wz-|naw|-iać 47 to resume, to renew <wznowić =wznowić ~ASP:ipf #||keep …ing
politologia 2 political science
bez-|problem|-owy 0 trouble-free <problem ~ADJ:owy #without|problem
ginekologia 2 gynaecology
mdły 50 bland, insipid; sickly
do-|czes|-ny 143 earthly, temporal <czas ~ADJ:ny #up to|time
ob-|lęż|-ony 19 besieged <oblegać ~PART:ny
puls|-ować 157 to throb, to pulsate <puls ~VRB:ować
przykuwać 142 to rivet, catch (attention); to chain (to: do) =przykuć
Belfast 474 Belfast
ob-|naż|-yć 15 to bare, to expose; (się) to expose oneself <nagi =obnażać ~VRB:ić #make|naked
przy-|świecać 80 to guide, to inspire (of a goal, an idea: DAT) <świecić #(faded)
indywidualn|-ość 7 individuality; personality <indywidualny ~SFX:osc
komoda 114 chest of drawers
nie-|wier|-n|-ość 7 infidelity <niewierny ~SFX:osc
kręg 13 vertebra
prognoz|-ować 63 to forecast <prognoza ~VRB:ować
aspir|-ować 135 to aspire (to: do) #aspire
nie-|popul|-arny 0 unpopular <popularny ~ADJ:neg
ser|-owy 0 cheese <ser ~ADJ:owy
s-|personal|-izować 10 to personalise <personalizować =personalizować #done|personal
zbier|-acz 31 gatherer, collector <zbierać ~SFX:agent
wiert|-arka 1 drill <wiercić ~SFX:tool
częstować 102 to offer (food, a drink) to; (się) to help oneself =poczęstować
terror|-yzować 12 to terrorise <terror ~VRB:ować
szydzić 1087 to mock, to scoff (at: z)
adiunkt 34 assistant professor
rodz|-ony 19 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 98 to crumble, to crush; (się) to crumble =pokruszyć
osocze 100 (blood) plasma
prze-|miły 50 most kind, charming <miły #very
dwu|-dziest|-ka 1 (number) twenty <dwadzieścia ~NOM:ek #two|tens|thing
czepek 20 cap (close-fitting, as for swimming), bonnet
sterczeć 144 to stick out; to hang around
z-|gub|-ny 8 ruinous, fatal <zguba ~ADJ:ny
z-|lit|-ować 62 (się) to take pity, to have mercy (on: nad) <litować =litować #done|pity|(verb)
przeciw-|wag|-a 61 counterweight, counterbalance <waga #against|weight
roz-|drobn|-ić 41 to break up into small pieces <drobny =rozdrabniać ~VRB:ić
noc|-nik 18 chamber pot, potty <noc ~SFX:nik
pagórek 20 hillock <góra
nienaganny 0 faultless, impeccable
skorup|-iak 55 crustacean <skorupa #|thing
śnież|-yca 27 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 101 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 1 tennis player (a woman) <tenisista ~SFX:fem
ważka 1 dragonfly
rezerw|-ować 63 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
biceps 73 biceps
dolegać 22 to ail, to trouble (co ci dolega?: what’s wrong with you?)
bez-|dusz|-ny 0 heartless, soulless <dusza ~ADJ:ny
wątły 167 frail, slight
maczać 76 to dip, to dunk
jąkać 23 (się) to stammer
u-|mił|-ować 10 to come to love (literary) <miłować #done|dear
wygasać 66 to expire; to die out =wygasnąć
po-|smak|-ować 90 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 280 to value, put a price on <cenić =wyceniać #out
arktycz|-ny 0 Arctic <Arktyka ~ADJ:ny
cuchnąć 706 to stink
bez-|interes|-owny 0 selfless, disinterested <interes #without|self-interest|(adjective)
dusz|-ek 112 little ghost, sprite <duch ~DIM:m
Gruzin 53 Georgian (a man) <Gruzja
tyczka 1 pole
od-|bior|-czy 17 receiving <odbiorca #||(adjective)
u-|kąsz|-enie 4 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 1 vowel <głos ~CMP:compound #by itself||voice
ksyw|-ka 1 nickname (slang) <ksywa ~DIM:fn
spam|-ować 94 to spam <spam ~VRB:ować
z-|dyskwalifikować 59 to disqualify <dyskwalifikować =dyskwalifikować ~ASP:pf
werbalny 0 verbal
robacz|-ek 112 little worm, little bug <robak ~DIM:m
żyt|-ni 58 rye (chleb żytni: rye bread) <żyto #|(adjective)
sceptyk 16 sceptic
spiker 26 announcer; Speaker (of a parliament)
ob-|jaśniać 11 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
syty 46 full, not hungry any more
przeciw-|staw|-ny 0 opposing, contrary <przeciwstawić ~ADJ:ny
woj 1164 warrior (long ago)
alfabet|-yczny 0 alphabetical <alfabet ~INTL:yczny
z-|synchronizować 10 to synchronise <synchronizować =synchronizować #done
za-|intryg|-ować 10 to intrigue, to make curious <intrygować =intrygować #starting
zręczny 8 skilful, deft
kafejka 1 café
przed-|kład|-ać 47 to submit, to present (formal); to put (one thing before another: nad) <przedłożyć =przedłożyć ~ASP:ipf #in front|lay|(verb)
trzy-|krot|-ny 0 threefold, three-time ~ADJ:ny #three|times
biał|-k|-owy 0 protein <białko ~ADJ:owy
kosmonauta 96 cosmonaut <kosmos
ambulans 186 ambulance
seler 42 celeriac, celery
wy-|dech|-owy 0 exhaust (rura wydechowa: exhaust pipe) <wydech ~ADJ:owy
przy-|właszcz|-yć 15 (przywłaszczyć sobie) to help oneself to, to take unlawfully <własny =przywłaszczać ~VRB:ić #to|own
siedem|-na-|-st|-y 78 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
prze-|kąt|-n|-a 158 diagonal <kąt #across|corner|of …
wełni|-any 0 woollen <wełna #|(adjective)
cwani|-acz|-ek 148 sly one, chancer (informal) <cwaniak ~DIM:m #crafty|one who is|little
ob-|ostrz|-enie 4 restriction, tightening (of rules) <ostry #make|sharp|(noun)
żeglować 45 to sail
los|-ować 172 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
po-|krzyż|-ować 10 to thwart (plans) <krzyżować =krzyżować #all over
o-|zdabiać 11 to decorate <ozdobić =ozdobić ~ASP:ipf
u-|bez-|piecz|-ać 11 to insure; (się) to take out insurance, to insure oneself <ubezpieczyć =ubezpieczyć ~ASP:ipf #|||keep …ing
roz-|wiedzi|-ony 1030 divorced <rozwieść ~PART:ny
bankrut 34 bankrupt
angielsk|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
z-|masakr|-ować 10 to massacre, to mangle <masakrować =masakrować #done
owoc|-ować 157 to bear fruit <owoc =zaowocować ~VRB:ować
transfuzja 2 transfusion
marz|-yciel 82 dreamer <marzyć ~SFX:agent
roz-|rosnąć 366 (się) to grow, to spread <rosnąć =rozrastać #outwards
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
szum|-ieć 535 to hum, to rustle <szum #|(verb)
weranda 33 veranda
s-|chod|-ek 20 (single) step, stair <schody ~DIM:m
obojczyk 18 collarbone
muzułman|-ka 1 Muslim (woman) <muzułmanin #Muslim|female
po-|kład|-ać 11 (nadzieję) to place (one’s hopes) #(faded)|lay
konsumować 63 to consume =skonsumować
bzdur|-ny 8 nonsensical <bzdura ~ADJ:ny
kulawy 0 lame
wy-|typ|-ować 10 to pick, to select <typować =typować ~ASP:pf
świetl|-any 0 bright (future) <światło #|(adjective)
kujon 213 swot (informal)
jadowity 140 venomous
algebra 28 algebra
entuzjast|-yczny 0 enthusiastic <entuzjazm ~INTL:yczny #enthusiast|-ic
s-|pad|-o-|chron|-iarz 31 parachutist <spadochron ~SFX:arz
spisk|-ować 45 to plot, to conspire <spisek ~VRB:ować
emigrować 126 to emigrate =wyemigrować
okręt|-owy 0 ship’s, naval <okręt ~ADJ:owy
masturbować 102 (się) to masturbate
za-|gar|-nąć 88 to grab, to seize; to sweep up <garnąć =zagarniać #to a place|gather|(verb)
ze-|starz|-eć 83 (się) to grow old <starzeć =starzeć #done
imperializm 3 imperialism
doping|-ować 45 to cheer on <doping ~VRB:ować
warzyć 1135 to brew =uwarzyć
wy-|łap|-ywać 127 to catch, to spot (one by one) <wyłapać =wyłapać ~ASP:ipf
baseballowy 0 baseball
tatar|-ski 6 Tatar; tartare (sauce) <Tatar ~ADJ:ski
pesymizm 3 pessimism
borsuk 55 badger
grabarz 31 gravedigger
świr|-ować 94 to act crazy, to freak out (informal) <świr =ześwirować ~VRB:ować
cudzy|słów 492 quotation marks, inverted commas <słowo ~CMP:compound #someone else’s|word
wykryw|-acz 56 detector <wykrywać ~SFX:tool
z-|mylić 52 to mislead <mylić #done
z-|równoważyć 15 to balance, to offset <równoważyć =równoważyć ~ASP:pf
za-|prac|-owany 0 very busy, overworked <zapracować ~PART:ny #too much|work
kanalizac|-yjny 0 sewage, drainage <kanalizacja ~INTL:yjny #sewage system
kwestionariusz 56 questionnaire
za-|szal|-eć 83 to go wild, to splash out <szaleć #(faded)
wy-|po-|czą|-ć 1174 to have a good rest =wypoczywać #to the end|(faded)|rest
przepuklina 5 hernia
fiołek 20 violet (a flower)
po-|drażnić 41 to irritate (skin, eyes) <drażnić =podrażniać #a little
koc|-ur 128 tomcat <kot #cat|male
prze-|ładować 10 to overload; to reload <ładować =przeładowywać #over
wy-|łazić 1172 to climb out, crawl out (informal) <łazić =wyleźć #out
u-|ziem|-ić 40 to ground; to earth (electricity) <ziemia #make||(verb)
licyt|-ować 172 to bid; to auction #bid
trwoga 225 dread, alarm (literary)
osiemset 942 eight hundred
pad|-l|-ina 5 carrion <paść #fall dead|that has …|(noun)
azot|-owy 0 nitrogen, nitric <azot ~ADJ:owy
o-|kłamać 200 to lie to somebody <kłamać =okłamywać #(faded)
u-|cieleś|-n|-ienie 4 embodiment <ciało #make|body||(noun)
nucić 913 to hum (a tune) =zanucić
kartk|-ówka 1 short written test (at school) <kartka #sheet of paper|the … one
rozpaczać 80 to despair, grieve <rozpacz
wy-|sysać 11 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
magneto-|fon 3 tape recorder #magnet|sound
koron|-ować 12 to crown <korona =ukoronować ~VRB:ować
z-|motoryz|-owany 0 motorised, having a car <motoryzacja ~PART:ny #done|motor
chromowany 0 chrome-plated
waha|-dło 115 pendulum <wahać ~SFX:tool #swing
mont|-aż|-owy 0 assembly, editing (of film) <montaż ~ADJ:owy
za-|kwitnąć 141 to come into bloom <kwitnąć =zakwitać #starting
głodz|-ić 767 to starve (somebody); (się) to starve oneself <głód =zagłodzić #|(verb)
wy-|mach|-iwać 435 to wave about, to brandish (INS) <machać ~ASP:ipf #(faded)
zombi 408 zombie
eksporter 751 exporter
wy-|sil|-ać 92 (się) to make an effort <wysilić =wysilić ~ASP:ipf #||keep …ing
po-|spieszyć 64 (się) to hurry <spieszyć =spieszyć ~ASP:pf
warunk|-ować 172 to condition, to determine <warunek =uwarunkować ~VRB:ować
u-|tk|-wić 457 to get stuck; to fix (one’s eyes on) <tkwić #done
wstrzemięźliw|-ość 7 abstinence, moderation <wstrzemięźliwy ~SFX:osc
za-|wahać 123 (się) to hesitate <wahać =wahać ~ASP:pf
pij|-ań|-stwo 14 drunkenness <pijany ~SFX:stwo
trzepać 258 to beat (a carpet), to shake (out) =wytrzepać
wy-|po-|czyw|-ać 142 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
nie-|jedn|-o-|znacz|-ny 0 ambiguous <jednoznaczny ~ADJ:neg
szach|-ista 36 chess player <szachy ~INTL:ista
błąkać 23 (się) to wander, stray
o-|pał|-owy 0 fuel, heating <opał ~ADJ:owy
bawar|-ski 6 Bavarian <Bawaria ~ADJ:ski
uzbec|-ki 6 Uzbek <Uzbek ~ADJ:ski #Uzbek|of …
saldo 262 balance (of an account)
wy-|pychać 11 to push out; to stuff <wypchnąć =wypchnąć ~ASP:ipf
mobilizować 12 to mobilise, to motivate =zmobilizować
akompaniament 9 accompaniment
za-|praw|-a 5 mortar; training, workout <zaprawić ~NOM:zero #(faded)|right
ekwiwalent 9 equivalent
potomny 0 (dla potomnych) for posterity; (komórka potomna) daughter cell <potem
wiert|-ło 115 drill bit <wiercić #drill|thing for
szofer 26 chauffeur; driver (old-fashioned, today kierowca)
o-|cenzur|-ować 10 to censor <cenzurować =cenzurować #done
za-|dziw|-ić 40 to astonish, amaze <dziwić =zadziwiać #done
tonik 13 tonic water; toner (for the skin)
prom|-yk 18 little ray <promień ~DIM:m #ray|little
mariacki 6 of the Virgin Mary
s-|płukać 614 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
antidotum 65 antidote
za-|płakać 434 to burst into tears <płakać #starting
bajk|-owy 0 fairy-tale <bajka ~ADJ:owy
nieprzewidziany 0 unforeseen <przewidzieć
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 78 nineteenth <dziewiętnaście
wy-|parować 90 to evaporate; to vanish (informal) <parować =parować #out
u-|gan|-iać 25 (się) to chase (after: za) <ganiać #(faded)|chase
znak|-ować 70 to mark, to signpost <znak =oznakować ~VRB:ować
dez-|aprobat|-a 21 disapproval <aprobata #dis-|approval
tarzać 47 (się) to roll about, to wallow
u-|mięśni|-ony 19 muscular <mięsień #make|muscle|(adjective)
kieszon|-ka 1 small pocket <kieszeń ~DIM:fn
tors 3 torso
lingwist|-yka 24 linguistics <lingwista ~INTL:yka
za-|gośc|-ić 247 to make an appearance, to settle in <gościć #to a place
uroj|-ony 19 imaginary, delusional <uroić ~PART:ny
bengalski 6 Bengali, Bengal
wrząt|-ek 29 boiling water <wrzeć #boiling|thing
po-|naw|-iać 47 to renew, to repeat <ponowić =ponowić ~ASP:ipf #||keep …ing
oszczędny 8 thrifty, economical
abdykować 94 to abdicate
poko|-ik 13 little room <pokój ~DIM:m
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
od-|rzut 9 recoil; reject <odrzucić ~NOM:zero
od-|strasz|-yć 109 to scare off, to put off, to deter <straszyć =odstraszać #away
niszcz|-yciel|-ski 6 destructive <niszczyciel ~ADJ:ski #destroy|one who
spaw|-acz 31 welder <spawać ~SFX:agent
o-|puch|-lizna 113 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 5 cobweb, spider’s web <pająk #|(noun)
intymn|-ość 7 intimacy, privacy <intymny ~SFX:osc
u-|puścić 106 to drop, let fall <puścić =upuszczać #away
po-|jeś|-ć 981 to have something to eat; to eat one’s fill <jeść #a little
współ-|dziel|-ić 477 to share <dzielić #together|divide|(verb)
syp|-nąć 77 to toss in (a handful); to rat on somebody (informal) <sypać =sypać ~VRB:once #pour|once
ziół|-ko 57 herb (mostly plural: herbal tea); a handful (a person) <zioło ~DIM:fn
hoke|-ista 36 hockey player <hokej ~INTL:ista
geolog 375 geologist <geologia
przy-|pierdolić 174 to hit hard, to whack (DAT) (vulgar); (się) to pick on (do) (vulgar) <pierdolić #to
tortilla 87 tortilla
głęb|-ina 5 depths, deep water <głęboki #|(noun)
czop|-ek 20 suppository; little plug <czop ~DIM:m
mętny 8 cloudy, murky
fal|-ować 12 to ripple, to undulate <fala ~VRB:ować
za-|parz|-yć 15 to brew (tea, coffee) <parzyć =parzyć #done
zobligować 59 to oblige
otrząsnąć 312 (się) to shake off, recover (from: z) =otrząsać
łomot 9 din, thud; a beating (slang)
stron|-nik 16 supporter, follower <strona ~SFX:nik
plan|-owy 0 planned, scheduled <plan ~ADJ:owy
bakłażan 187 aubergine, eggplant
alibi 54 alibi
brandy 328 brandy
szop 71 raccoon
bażant 181 pheasant
na-|srać 51 to shit (on: na) (vulgar) <srać #done
dotować 70 to subsidise
chłost|-a 179 flogging <chłostać
masakr|-ować 63 to massacre <masakra =zmasakrować ~VRB:ować
gafa 5 gaffe, faux pas
hałaś|-liwy 49 noisy <hałas ~ADJ:liwy
rekonwalescencja 2 convalescence
anemia 2 anaemia
metafizyczny 0 metaphysical
dżihadysta 36 jihadist
za-|żart|-ować 62 to joke, to be kidding <żartować =żartować ~ASP:pf
po-|szukiw|-awczy 17 search <poszukiwać #||(adjective)
prosi|-acz|-ek 112 (little) piglet <prosiak ~DIM:m #piglet|young one|little
astrologia 2 astrology
trywialny 8 trivial
ponad-|czas|-owy 0 timeless <czas ~ADJ:owy #above|time
akr 42 acre
haftować 70 to embroider =wyhaftować
użerać 32 (się) to battle, to wrangle (with: z) (informal)
u-|twardz|-ić 60 to harden, to make hard <twardy =utwardzać ~VRB:ić #make
anoreksja 2 anorexia
dopłacać 32 to pay extra =dopłacić
prze-|lud|-n|-ienie 4 overpopulation <lud #too much|people|of …|(noun)
jary 170 sown in spring; (stary, ale jary) old but going strong
urzęd|-nicz|-ka 1 clerk, official (a woman) <urzędnik ~SFX:fem
sznur|-ówka 1 shoelace <sznurować
za-|rad|-ny 8 resourceful <zaradzić ~ADJ:ny
prze-|grzać 173 to overheat; (się) to overheat, to get too hot <grzać =przegrzewać #too much
trzy|-na-|-st|-ka 1 (a) thirteen; thirteenth month’s pay <trzynaście #|||thing
pis|-anka 1 (painted) Easter egg <pisać ~NOM:ek
s-|koszt|-ować 90 to taste, to try (food) <kosztować #done
kafel|-ek 20 tile (on a wall, floor) <kafel ~DIM:m
po-|cierać 25 to rub <potrzeć =potrzeć ~ASP:ipf
nie-|roz-|sąd|-ny 0 unwise <rozsądny ~ADJ:neg
hartować 70 to toughen, to harden; (się) to toughen oneself =zahartować
o-|pad|-ły 50 fallen (leaves) <opaść #||…-ed
kwietni|-owy 0 April <kwiecień ~ADJ:owy #April
wieńcz|-yć 335 to crown, to top off <wieniec =zwieńczyć #|(verb)
tryskać 80 to spurt; to be bursting (with energy) =trysnąć
s-|treśc|-ić 106 to summarise; (się) to be brief, to keep it short <treść =streszczać #down||(verb)
z-|nie-|waż|-ać 11 to insult <znieważyć =znieważyć ~ASP:ipf #make|not|weigh|(verb)
stu-|procent|-owy 0 one hundred per cent <procent ~ADJ:owy #hundred|per cent
nie-|tk|-nięty 46 untouched, intact <tknąć #not|touch|…-ed
kolonial|-izm 3 colonialism <kolonialny ~INTL:ista #colonial
u-|koron|-ować 10 to crown <koronować =koronować ~ASP:pf
wy-|nurz|-yć 109 to bring to the surface; (się) to surface, to emerge (from: z) =wynurzać #out|dive|(verb)
gięt|-ki 197 flexible, supple <giąć #bend|(adjective)
o-|płak|-any 0 deplorable, sorry (of a state) <opłakać ~PART:ny
nie-|efekt|-ywny 0 inefficient <efektywny ~ADJ:neg
słój 1051 large jar; ring (in wood)
nieodzowny 0 indispensable
wy-|zbyć 441 (się) to get rid (of a feeling, a habit: GEN), to shed <zbyć =wyzbywać #out
abstrahować 102 to leave aside (od) (abstrahując od: apart from)
szczelny 8 tight, airtight, watertight
wietrz|-yć 338 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 30 grease, lubricant
chroniczny 0 chronic
dzik|-us 213 savage (offensive); shy, unsociable person <dziki #wild|one who is …
pigment 9 pigment
po-|mścić 987 to avenge <mścić #done
wy-|trwa|-ły 133 persistent, steadfast <wytrwać ~PART:ly #to the end|last|that has …
świtać 32 to dawn
szczyc|-ić 617 (się) to pride oneself on, to boast #pride|(verb)
z-|rabować 10 to steal (by force), to loot <rabować =rabować ~ASP:pf
delektować 102 (się) to savour, to relish
drog|-o-|wskaz 3 signpost <droga ~CMP:compound #way||point
na-|darz|-yć 64 (się) to come up, to present itself (of a chance) <darzyć =nadarzać #(faded)
wy-|pijać 25 to drink up <pić =wypić #to the end
bomb|-ka 1 Christmas bauble; little bomb <bomba ~DIM:fn
uwierać 22 to pinch (of shoes), to chafe
bal|-owy 0 ball (gown) <bal ~ADJ:owy
Ukrain|-ka 1 Ukrainian (woman) <Ukrainiec ~SFX:fem
na-|lep|-ka 1 sticker <nalepić ~NOM:ek #onto|stick
do-|płacić 389 to pay extra <płacić =dopłacać #extra
z-|relaksow|-any 0 relaxed <zrelaksować ~PART:ny
po-|machać 51 to wave (for a moment) <machać #for a while
sześćset 401 six hundred
gips|-owy 0 plaster, (made of) plaster <gips ~ADJ:owy
po-|zabijać 51 to kill (one after another); (się) to kill each other <zabijać #one by one
pielęgn|-iarz 31 (male) nurse <pielęgnować ~SFX:arz
chrzc|-iny 95 christening party <chrzcić #|(noun)
za-|kłama|-nie 4 hypocrisy, falsehood <kłamać ~NOM:vn #(faded)|lie|…-ing
altana 5 summerhouse, arbour
wy-|kole|-ić 632 to derail (a train); (się) to go off the rails <kolej =wykolejać #out|track|(verb)
Giewont 210 Giewont (a mountain above Zakopane)
za-|hacz|-yć 109 to catch (on: o); to drop in (at: o) <haczyć =zahaczać #(faded)
migrować 45 to migrate
kimono 14 kimono
bambus|-owy 0 bamboo <bambus ~ADJ:owy
prze-|siedl|-ić 229 to resettle, to relocate =przesiedlać #over|settle|(verb)
format|-ować 70 to format <format =sformatować ~VRB:ować
balet|-owy 0 ballet <balet ~ADJ:owy
żagl|-owiec 108 sailing ship <żagiel #sail|the … one
s-|kruch|-a 129 remorse, contrition <skruszyć ~NOM:zero
ocean|-iczny 0 ocean, oceanic <ocean ~INTL:yczny
nie-|rdz|-ewny 0 stainless (steel) <rdzewieć ~ADJ:neg #not|rust|of …
lament|-ować 102 to lament <lament ~VRB:ować
krzem 3 silicon
momenc|-ik 13 (just a) moment <moment ~DIM:m
zakrawać 22 to verge (on: na)
nie-|byt 9 non-existence, oblivion <byt ~ADJ:neg
kufer 212 chest, trunk
winowajca 44 culprit <wina
o-|barcz|-ać 47 to burden, to saddle (with: INS) <obarczyć =obarczyć ~ASP:ipf #(faded)|shoulder|(verb)
roba|-ctwo 14 vermin, bugs <robak ~SFX:stwo
hostel 69 hostel
po-|głaskać 980 to stroke, pat <głaskać =głaskać #a little
tapicerka 1 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 1 trifle, little thing <drobny
gloryfikować 12 to glorify
przeciw-|leg|-ły 50 opposite, facing <leżeć #against|lie|…-ed
gotyk 13 Gothic (style)
po-|mniej|-sz|-yć 15 to reduce, to make smaller <mniejszy =pomniejszać ~VRB:ić #make
nie-|do-|skon|-ały 50 imperfect <doskonały ~ADJ:neg
roz-|taczać 25 to spread, to give off (charm, a scent) <roztoczyć =roztoczyć ~ASP:ipf
po-|strzał|-owy 0 gunshot (wound) <postrzał ~ADJ:owy
roz-|pieścić 355 to spoil, to pamper <pieścić =rozpieszczać #(faded)
minut|-ka 1 a minute, a moment <minuta ~DIM:fn
popular|-yzować 12 to popularise, make popular <popularny =spopularyzować ~VRB:ować #popular
jedyn|-ak 16 only child (a boy) <jedyny #only|one who
kolor|-ować 70 to colour in <kolor =pokolorować ~VRB:ować
orgia 2 orgy
widł|-owy 0 (wózek widłowy) forklift truck <widły ~ADJ:owy
Brytyj|-ka 1 Briton (woman) <Brytyjczyk ~SFX:fem
samoistny 0 spontaneous, arising by itself
są-|siedz|-ki 6 neighbourly <sąsiad ~ADJ:ski
u-|s-|praw|-niać 23 to improve, to make more efficient <usprawnić =usprawnić ~ASP:ipf #|||keep …ing
gablota 21 display case
po-|wiewać 80 to flutter; to blow gently <wiać #a little
sanitariusz 31 medical orderly
w-|paj|-ać 47 to instil <wpoić =wpoić ~ASP:ipf #||keep …ing
niedźw|iedz|-i 58 bear’s <niedźwiedź
za-|par|-cie 43 constipation <zaprzeć ~NOM:vn #shut|push
po-|wóz 191 (horse-drawn) carriage <powozić ~NOM:zero
nie-|za-|wis|-ły 567 independent (of a judge, a court) #not|(faded)|hang|…-ed
dobr|-o-|czyn|-n|-ość 7 charity, philanthropy <dobroczynny ~SFX:osc
księg|-o-|zbiór 81 book collection <zbiór ~CMP:compound #book||collection
wy-|gór|-ow|-any 0 exorbitant, excessive <góra #(faded)|top||…-ed
odurzać 66 to intoxicate, to drug <odurzyć =odurzyć
szwankować 94 to play up, to be faulty
śmigło 361 propeller
po-|ryw 3 gust; impulse <porywać ~NOM:zero #off|tear
polem|-izować 266 to argue, to take issue (with: z) <polemika ~VRB:ować
wdow|-iec 107 widower <wdowa #|man
westchn|-ienie 4 sigh <westchnąć ~NOM:vn
wy-|niszczać 66 to devastate, to ravage; to exhaust (the body) <wyniszczyć =wyniszczyć ~ASP:ipf
od-|reagować 90 to unwind, to work off (stress) <reagować =odreagowywać #off
gdyb|-ać 32 to speculate, to say “if only” <gdyby #|(verb)
hipopotam 71 hippopotamus
Ryga 411 Riga
turkus|-owy 0 turquoise <turkus ~ADJ:owy
za-|rośni|-ęty 46 overgrown; unshaven <zarosnąć ~PART:ny
mrow|-isko 67 anthill <mrówka ~SFX:isko
prost|-o-|pad|-ły 50 perpendicular ~CMP:compound #straight||fall
piec|-yk 18 small stove, heater <piec² ~DIM:m #stove|little
łotew|-ski 6 Latvian <Łotwa ~ADJ:ski
u-|chyb|-ienie 4 breach, failing #(faded)|miss|(noun)
nie-|zwycięż|-ony 19 invincible <zwyciężyć ~PART:ny
lewatywa 5 enema
zapaśnik 16 wrestler
księg|-arz 31 bookseller <księga ~SFX:arz
wycieczk|-owy 0 excursion, cruise <wycieczka ~ADJ:owy
pluskwa 971 bedbug; (hidden) bug
wz-|lot 9 rise (wzloty i upadki: ups and downs) <wzlecieć ~NOM:zero
podł|-ość 7 meanness, a vile act <podły ~SFX:osc
dym|-ić 516 to give off smoke <dym #|(verb)
dryfować 45 to drift
wędz|-ony 19 smoked (of fish, meat) <wędzić ~PART:ny
zbro|-ić 1213 to arm <zbroja =uzbroić #arms, gear|(verb)
bobas 669 baby, tot (informal)
herba|t|-nik 180 plain biscuit (eaten with tea) <herbata ~SFX:nik
nie-|przyjazn|-y 566 unfriendly, hostile <przyjazny ~ADJ:neg
osmański 6 Ottoman
woj|-ownicz|-y 17 warlike, belligerent <wojownik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
periodyk 13 periodical
u-|święc|-ić 75 to sanctify <święty =uświęcać ~VRB:ić #make
o-|błąk|-any 0 insane, mad <błąkać ~PART:ny
przy-|stosow|-ywać 110 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
po-|żądać 47 to desire, to lust after, to covet <żądać #(faded)
wierzch|-ni 58 outer <wierzch #|(adjective)
roz-|top|-ić 40 to melt; (się) to melt away <topić =roztapiać #apart|melt|(verb)
klonować 99 to clone
usposobienie 4 disposition, temperament
staczać 25 to fight (a battle); (się) to roll down, go downhill =stoczyć
wy-|krzyk|-nik 18 exclamation mark; interjection <wykrzyknąć ~SFX:nik
z-|wiać 193 to clear off, to do a runner (informal); to blow away <wiać =zwiewać #off
u-|gas|-ić 124 to put out (a fire); to quench <gasić =gasić #done
flesz 56 flash (of a camera)
mikrofalowy 0 microwave
hidżab 3 hijab
okalać 142 to surround, to encircle
od-|pad|-ek 20 scrap, piece of waste <odpaść ~NOM:ek
muszel|-ka 1 little shell <muszla ~DIM:fn
subskrybować 172 to subscribe to (online) =zasubskrybować
pta|-ctwo 14 birds, fowl <ptak ~SFX:stwo
żółw|-ik 55 little tortoise; fist bump (informal) <żółw ~DIM:m
Niagara 321 the Niagara
żurawina 5 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
hipster 26 hipster
głup|-stwo 14 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 61 heartburn
minimal|-izować 12 to minimise <minimalny =zminimalizować ~VRB:ować
sztabka 1 bar (of gold)
pis|-ar|-stwo 14 writing (as an art) <pisarz ~SFX:stwo
grzywa 5 mane
parad|-ować 157 to parade <parada ~VRB:ować
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
z-|stąpić 176 to descend (literary) <stąpić =zstępować #down
spiżarnia 37 larder, pantry
ziścić 1226 (się) to come true (bookish)
żywopłot 9 hedge
po-|drzeć 175 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 4 X-ray <prześwietlić ~NOM:vn
za-|roś|-la 1200 bushes, thicket <zarosnąć #||(noun)
kropl|-ówka 1 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
słoweń|-ski 6 Slovenian <Słowenia ~ADJ:ski
za-|czerwien|-ić 122 to redden; (się) to blush <czerwienić =czerwienić #done
Hiszpan|-ka 1 Spaniard (woman) <Hiszpan ~SFX:fem
wac|-ik 18 cotton pad <wata ~DIM:m
jaszczur 128 prehistoric reptile, dinosaur; (large) lizard
now|-iutki 6 brand new <nowy ~ADJ:dim #new|very
u-|tlen|-ić 122 to oxidise; to bleach (hair) <tlen =utleniać #make||(verb)
lira 28 lyre; lira (money)
łom 3 crowbar <łamać
aplik|-ant 34 trainee lawyer <aplikować #|one who
zjeżdż|-alnia 37 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 15 to dry; to drain <suszyć =osuszać #all over
upior|-ny 8 ghostly, ghastly <upiór ~ADJ:ny
biszkopt 253 sponge cake; sponge finger
Celt 250 Celt
despera|-cki 6 desperate <desperat #desperate person|of …
nie-|u-|wag|-a 61 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 47 to equip, to fit out (with: w) <wyposażyć =wyposażyć
za-|kuć 101 to put in chains <kuć #shut
dział|-k|-owy 0 allotment <działka ~ADJ:owy
na-|maszcz|-enie 4 anointing; solemnity <namaścić ~NOM:vn
z-|wodz|-ić 1238 to deceive, lead on <wodzić =zwieść #aside
polerować 63 to polish =wypolerować
hurt|-owy 0 wholesale <hurt ~ADJ:owy
kalosz 56 wellington (boot)
piecz|-eń 121 roast, roast meat <piec #roast|(noun)
z-|wabić 40 to lure <wabić =wabić #done
mruczeć 144 to purr; to mutter
sidła 587 snares, trap
jogging 13 jogging
żółt|-aczka 1 jaundice <żółty #yellow|(an illness)
wod|-o-|rost 86 seaweed <woda ~CMP:compound #water||grow
chrupi|-ący 17 crunchy, crisp <chrupać ~PART:acy
schab 3 pork loin
foto|radar 30 speed camera <radar ~CMP:compound #photo|radar
alchemia 2 alchemy
kram 3 market stall; trouble, bother (informal)
po-|wędrować 62 to wander, to hike <wędrować =wędrować ~ASP:pf
głos|-ka 1 speech sound <głos ~NOM:ek #voice|thing
za-|niż|-yć 15 to understate, to set too low <niski =zaniżać ~VRB:ić #too much|low
wibrować 45 to vibrate
populista 36 populist
o-|ścien|-ny 0 neighbouring (of countries) (formal) <ściana ~ADJ:ny #against|wall
za-|głusz|-ać 11 to drown out, to jam <zagłuszyć =zagłuszyć ~ASP:ipf #||keep …ing
rozwikłać 38 to unravel, to solve
od-|kurz|-ać 25 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf #||keep …ing
w-|tajemn|-icz|-ony 19 in the know, initiated <wtajemniczyć ~PART:ny
honor|-ować 12 to accept (a card, a ticket); to honour <honor ~VRB:ować
u-|now|-o-|cześ|-n|-ić 41 to modernise <nowoczesny =unowocześniać ~VRB:ić #make
żyto 154 rye
westchnąć 72 to sigh =wzdychać
na-|ginać 47 to bend (the rules) <nagiąć =nagiąć ~ASP:ipf
lokaj 390 footman; lackey
za-|martw|-iać 25 (się) to worry oneself sick <martwić ~ASP:ipf #to death||keep …ing
brat|-anica 27 niece (a brother’s daughter) <brat #|daughter of
brzyd|-ota 21 ugliness <brzydki
wyginać 23 to bend (out of shape); (się) to bend, to get bent =wygiąć
dwu|tygodni|-owy 0 two-week, fortnightly <tydzień ~CMP:number #two|week
pierdol|-nięty 46 crazy, nuts (vulgar) <pierdolnąć #hit|…-ed
w-|plątać 363 to entangle; (się) to get mixed up (in: w) <plątać =wplątywać #into
hałas|-ować 45 to make noise, be noisy <hałas ~VRB:ować
równoważyć 98 to balance, to offset =zrównoważyć
u-|miłow|-any 0 beloved (bookish) <umiłować ~PART:ny #done|love|…-ed
brunet 34 dark-haired man
Sekwana 105 the Seine
folk|-owy 0 folk (music) <folk ~ADJ:owy
prze-|cen|-iać 47 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf #||keep …ing
orientac|-yjny 0 approximate; (punkt orientacyjny) landmark <orientacja ~INTL:yjny
wizjer 42 viewfinder; peephole
drap|-acz 56 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
promieni|-ować 45 to radiate <promień ~VRB:ować
foton 3 photon
nieugięty 46 unyielding <ugiąć
ramiącz|-ko 57 strap (of a dress) <ramię ~DIM:fn
daktyl 502 date (the fruit)
prze-|sył 48 transmission (of data, power) <przesyłać #across|send
nie-|s-|praw|-ny 0 out of order <sprawny ~ADJ:neg
skos 3 slant; (na skos) diagonally
habit 9 habit (of a monk, a nun)
iskier|-ka 1 little spark <iskra ~DIM:fn
za-|nie-|czyszcz|-ać 11 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf #|||keep …ing
praw|-ak 214 right-winger (contemptuous) <prawy ~SFX:agent
nie-|przy-|jem|-n|-ość 7 unpleasantness, trouble <nieprzyjemny ~SFX:osc
czereśnia 37 sweet cherry
do-|karmiać 76 to feed (birds in winter), to give extra food <dokarmić =dokarmić ~ASP:ipf
pudding 13 pudding
s-|pleść 613 to interlace, to weave together <pleść =splatać #together
kożuch 209 sheepskin coat; skin (on milk)
przy-|tom|-ny 8 conscious, alert ~ADJ:ny #at|that
pod-|szyć 101 to line (a garment); (się) to pass oneself off as (somebody: pod) <szyć =podszywać #under
pieścić 964 to caress, to fondle =popieścić
dwu|znacz|-ny 0 ambiguous, suggestive <znaczyć ~CMP:number #two|mean
prze-|cen|-ić 122 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 142 to authorise =upoważnić
wy-|pro-|wadz|-ka 1 moving out (informal) <wyprowadzić ~NOM:ek
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
o-|pierdolić 174 to tell off (vulgar); to eat up (vulgar) <pierdolić =opierdalać #(faded)
roz-|po-|ścier|-ać 142 to spread out (wings, arms); (się) to stretch, to extend <rozpostrzeć =rozpostrzeć ~ASP:ipf #outwards|(faded)|spread|(verb)
u-|pomn|-ienie 4 reprimand, warning; reminder (to pay) <upomnieć ~NOM:vn
zatykać 23 to block, plug =zatkać
bio-|chemi|-a 2 biochemistry <chemia #life|chemistry
ode-|pchnąć 88 to push away, to repel <pchnąć =odpychać #away
oszołomić 40 to stun, to daze =oszałamiać
w-|strzyk|-nąć 88 to inject <strzykać =wstrzykiwać #into|squirt|(verb)
obrzyd|-liw|-ość 7 something disgusting <obrzydliwy ~SFX:osc
kozi|-o-|roż|-ec 394 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
krzepnąć 543 to clot, to set; to grow strong =zakrzepnąć
niderlandzki 6 Dutch
stóg 242 haystack
jubiler 26 jeweller
dawk|-ować 70 to dose <dawka ~VRB:ować #dose
roz-|grzesz|-enie 4 absolution <rozgrzeszyć ~NOM:vn
szczypać 388 to pinch; to sting =uszczypnąć
eskort|-ować 12 to escort <eskorta ~VRB:ować
kredens 3 sideboard, dresser
wędk|-ować 99 to fish (with a rod) <wędka ~VRB:ować
samo-|wystarcz|-alny 0 self-sufficient <wystarczyć ~ADJ:alny #self|be enough|-able
triathlon 3 triathlon
nie-|profesjon|-alny 0 unprofessional <profesjonalny ~ADJ:neg
roze-|drzeć 602 to tear (apart), to rip <drzeć =rozdzierać #apart
szmat|-ka 1 cloth, rag <szmata ~DIM:fn
u-|patr|-ywać 504 to see (a cause in: w); to look out for, to try to pick out <upatrzyć =upatrzyć ~ASP:ipf
olej|-owy 0 oil <olej ~ADJ:owy
o-|słab|-nąć 358 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
cukier|-nik 16 confectioner, pastry cook <cukier ~SFX:nik
kuweta 21 litter tray
grup|-ować 12 to group <grupa =zgrupować ~VRB:ować
po-|lot 9 flair, imagination <polecieć ~NOM:zero #(faded)|flight
wszech-|moc|-ny 0 almighty <moc ~ADJ:ny #all|power
od-|siad|-ywać 310 to serve (a sentence) <odsiedzieć =odsiedzieć ~ASP:ipf
smyczk|-owy 0 string (quartet) <smyczek ~ADJ:owy
s-|kłóc|-ony 19 at odds (with: z) <skłócić ~PART:ny
nie-|ład 35 disorder, mess <ład ~ADJ:neg
słomi|-any 0 straw <słoma #|(adjective)
po-|pękać 132 to crack (all over) <pękać #all over
za-|głusz|-yć 15 to drown out, to jam <głuszyć =zagłuszać #over
s-|płaszcz|-yć 15 to flatten <płaszczyć =spłaszczać
od-|wilż 93 thaw <wilgoć #(faded)
bol|-eść 7 pain, grief (literary) <boleć #hurt|(noun)
kosztown|-ości 348 valuables, jewellery <kosztowny ~SFX:osc #costly|things that are …
za-|pomog|-a 225 benefit, financial aid <pomóc #(faded)|help|(noun)
wlec 1159 to drag; (się) to drag on; to drag oneself along
przy-|czół|-ek 294 bridgehead, foothold <czoło #close|forehead|thing
jałowiec 108 juniper
po-|parz|-yć 15 to burn, scald <parzyć =parzyć #done
nie-|do-|żyw|-ienie 4 malnutrition <żywić ~NOM:vn #not|to the end|feed
grzmot 9 clap of thunder <grzmieć
lipc|-owy 0 July <lipiec ~ADJ:owy #July
w-|głęb|-ienie 4 hollow, dent <głęboki #into|deep|(noun)
kolorow|-anka 1 colouring book <kolorować ~NOM:ek
roz-|pak|-ować 10 to unpack, unwrap; (się) to unpack (one’s things) <pakować =rozpakowywać #un-
pierdzieć 424 to fart (vulgar) <pierdnąć =pierdnąć
star|-o-|świec|-ki 6 old-fashioned <świat ~CMP:compound #old||world|of …
bekon 3 bacon
za-|mraż|-ać 11 to freeze (something) <zamrozić =zamrozić ~ASP:ipf #||keep …ing
rokować 157 to bode (well, badly); to negotiate
gośc|-ina 5 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
tchórz|-yć 182 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
prze-|radz|-ać 80 (się) to turn, to develop (into: w) <przerodzić =przerodzić ~ASP:ipf #||keep …ing
ob-|rabować 10 to rob <rabować =rabować #all over
stypend|-ysta 36 scholarship holder <stypendium ~INTL:ista
głośn|-ość 7 volume, loudness <głośny ~SFX:osc
od-|ludzi|-e 79 the middle of nowhere #away|people
dzion|-ek 20 day (affectionate) <dzień ~DIM:m
wy-|kombinować 62 to figure out, come up with (informal) <kombinować =kombinować #out
po-|dyskutować 62 to have a discussion <dyskutować #a while
prze-|mien|-ny 0 alternating <przemiana ~ADJ:ny #(faded)|change
strumyk 18 brook, little stream <strumień
u-|dźwignąć 72 to manage to lift, to bear <dźwignąć #managing it
za-|sad|-owy 0 alkaline <zasada ~ADJ:owy
u-|łask|-aw|-ić 40 to pardon <łaskawy =ułaskawiać ~VRB:ić #make
s-|pad|-o-|chron|-owy 0 parachute <spadochron ~ADJ:owy
wegetarian|-ka 1 vegetarian (a woman) <wegetarianin #vegetarian|female
pn|-ącze 100 climbing plant <piąć #climb
gwizd 783 whistle (the sound) <gwizdać
ostatek 20 remnant, the last of
bi|seksual|-ny 0 bisexual <seksualny ~CMP:compound #two|sexual
kwiczeć 482 to squeal
feudalny 0 feudal
ożywiać 11 to bring to life, liven up =ożywić
wzwód 91 erection
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
o-|klep|-any 0 hackneyed, trite <klepać ~PART:ny #all around|pat
z-|niżać 25 to lower; (się) to come lower; to stoop (to: do) <zniżyć =zniżyć ~ASP:ipf #down|low
fagot 9 bassoon
pięśc|-iarz 31 boxer <pięść ~SFX:arz
s-|plądrować 10 to plunder <plądrować =plądrować ~ASP:pf
z-|nie-|wal|-ać 66 to enslave, to subdue; to captivate <zniewolić =zniewolić ~ASP:ipf #make|not|free|(verb)
latyno-|amerykań|-ski 6 Latin American <amerykański ~ADJ:ski #Latin|America
mal|-ar|-ka 1 painter (a woman) <malarz ~SFX:fem
przy-|budów|-ka 1 annexe, lean-to <budować ~NOM:ek #to|build
pieg 18 freckle
mdl|-eć 136 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
precyzować 45 to specify, to state exactly =sprecyzować
z-|węż|-ać 11 to make narrower; (się) to get narrower <zwęzić =zwęzić ~ASP:ipf #make|narrow|keep …ing
za-|głęb|-ić 40 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <głęboki =zagłębiać ~VRB:ić #(faded)
kaganiec 190 muzzle (for a dog)
o-|krąż|-ać 23 to circle, go round <okrążyć =okrążyć ~ASP:ipf #||keep …ing
karmel|-owy 0 caramel <karmel ~ADJ:owy
wiktoriański 6 Victorian
rzodkiew|-ka 1 radish <rzodkiew ~DIM:fn
dyskwalifikować 135 to disqualify =zdyskwalifikować
drog|-o-|cen|-ny 8 precious <cena ~CMP:compound #dear||price
wy-|stygnąć 141 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
tranzyt 9 transit
przeginać 22 to go too far (informal); to bend =przegiąć
zamrzeć 1195 to stop dead; to die away =zamierać
Dunaj 168 the Danube
rumieniec 190 blush
o-|pierdalać 32 to tell off (vulgar); (się) to loaf about (vulgar) <opierdolić =opierdolić ~ASP:ipf
koniczyna 5 clover
grzmieć 780 to thunder =zagrzmieć
prze-|dzier|-ać 23 to tear; (się) to fight one’s way through <przedrzeć =przedrzeć ~ASP:ipf #through|tear|keep …ing
opiewać 568 (na kwotę) to amount to (formal); to sing the praises of (literary)
ręk|-o-|dzieł|-o 400 handicraft <dzieło ~CMP:compound #hand||work
zwięzły 1237 concise
delegować 63 to delegate =oddelegować
Algier 251 Algiers
bujda 33 tall story, fib (informal)
idiom 3 idiom
Afryk|-anin 233 African (a man) <Afryka ~SFX:inhab
ob-|rad|-ować 919 to sit in session, to debate <obrady ~VRB:ować
o-|śmiel|-ać 22 to encourage, to make bold; (się) to dare <ośmielić =ośmielić ~ASP:ipf #||keep …ing
nie-|na-|syc|-ony 19 insatiable <nasycić ~ADJ:neg #not|full|sated|…-ed
nie-|od-|par|-ty 46 irresistible, compelling <odeprzeć ~ADJ:neg #not|back|push|…-ed
drzazga 61 splinter
po-|krow|-iec 108 cover (for furniture, a suit) <pokryć #all over|cover, hide|thing
prze-|męcz|-yć 15 to overtire, to strain; (się) to overdo it, to get overtired <męczyć =przemęczać #too much
firanka 1 net curtain
sukinsyn 608 son of a bitch (vulgar) <syn
za-|ślepi|-ony 19 blinded, infatuated <zaślepić ~PART:ny
w-|strzyk|-iwać 629 to inject <wstrzyknąć =wstrzyknąć ~ASP:ipf #into|squirt|keep …ing
zł|-o-|wrog|-i 223 sinister, ominous <wróg ~CMP:compound #evil||enemy
śrub|-ka 1 (little) screw <śruba ~DIM:fn
roz-|gałęz|-ić 1027 (się) to branch off, to fork <gałąź =rozgałęziać #apart||(verb)
rozporek 20 flies (of trousers)
kapsel 162 bottle cap
monotonny 0 monotonous
bajt 253 byte
wy-|wi|-nąć 163 to turn (inside out); (numer) to play (a trick) <winąć =wywijać #out|wind|(verb)
patrol|-owy 0 patrol <patrol ~ADJ:owy
ws-|trząśni|-ęty 46 shaken, shocked <wstrząsnąć ~PART:ny
s-|film|-ować 10 to film <filmować =filmować #done
bluszcz 85 ivy
za-|dum|-a 5 reverie, deep thought <zadumać ~NOM:zero
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 27 fire extinguisher <gasić #put out|thing for
modernizować 284 to modernise =zmodernizować
maltretować 70 to abuse, to maltreat
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 1220 to scoff, to gobble up <żreć =zżerać
ideal|-ista 36 idealist <ideał ~INTL:ista
wapień 159 limestone <wapno
przestronny 8 spacious, roomy
reżyser|-ować 63 to direct (a film, a play) <reżyser =wyreżyserować ~VRB:ować
turban 3 turban
yerba 5 yerba (mate tea)
jędza 27 hag, shrew
realista 36 realist
trema 5 stage fright, nerves
homar 128 lobster
zabor|-czy 17 possessive; partitioning (powers) <zaborca #|(adjective)
nie-|z-|równoważ|-ony 19 unbalanced (a person) <zrównoważony ~ADJ:neg
aerobik 13 aerobics
ze-|skan|-ować 10 to scan <skanować =skanować #done
u-|dom|-ow|-ić 461 to domesticate <domowy ~VRB:ić #make
zapełniać 47 to fill up =zapełnić
bez-|granicz|-ny 0 boundless <granica ~ADJ:ny #without|limit
nawałnica 27 violent storm
o-|kalecz|-ać 11 to mutilate, to maim; (się) to harm oneself <okaleczyć =okaleczyć ~ASP:ipf #||keep …ing
zgrzytać 32 to grate, to grind
za-|dasz|-yć 15 to roof over <dach #over|roof|(verb)
noś|-n|-ość 7 load capacity <nośny ~SFX:osc
kęs 73 bite, mouthful
przy-|puścić 106 to suppose; to launch (an attack) <puścić =przypuszczać #to
harfa 5 harp
puchnąć 543 to swell =spuchnąć
z-|raz|-ić 1234 to put off, to alienate; (się) to be put off, to get discouraged <razić =zrażać #off|offend|(verb)
korona|wirus 71 coronavirus <wirus #crown|virus
czapla 2 heron
igrać 25 to toy (with), to trifle <grać
o-|bola|-ły 50 aching, sore <boleć #all over||…-ed
bulion 3 broth, stock
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 22 to put (someone) off <obrzydzić =obrzydzić
do-|szukać 395 (się) to find, to discover (after a search) <szukać =doszukiwać #as far as
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
klika 24 clique
za-|smak|-ować 62 to taste good to (somebody); to get a taste of <smakować #start
prze-|budzić 60 to wake; (się) to wake up <budzić =przebudzać #done
chleb|-ek 20 (little) loaf, bread <chleb ~DIM:m
pod-|skór|-ny 0 under the skin, subcutaneous <skóra ~NPFX:place #under|skin
ostryga 61 oyster
sam|-o-|rząd|-n|-ość 7 self-government <samorząd ~CMP:compound #self||government
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 25 to hear confession; (się) to confess =wyspowiadać
niezdar|-ny 0 clumsy <niezdara #clumsy person|(adjective)
kanibal 82 cannibal
o-|chło|-nąć 185 to calm down, to recover (from: z); to cool down #(faded)|cool|(verb)
wątrób|-ka 1 liver (as food) <wątroba ~DIM:fn
z-|gni|-l|-izna 113 rot, decay <zgniły #|||(noun)
tuszować 63 to cover up, to hush up =zatuszować
kontr-|atak|-ować 94 to counter-attack <kontratak ~VRB:ować #against|attack|(verb)
kowadło 115 anvil
na-|jebać 200 to beat up (DAT) (vulgar); (się) to get drunk (vulgar) <jebać #(faded)
rob|-ót|-ka 1 needlework, knitting (mostly robótki); little job <robota ~DIM:fn
u-|tożsam|-ić 40 to identify, to equate (with: z); (się) to identify (with: z) <tożsamy =utożsamiać ~VRB:ić #make|identical
gnać 302 to race, rush; to drive (cattle)
z-|dusić 124 to stifle, suppress <dusić #done
brzęczeć 482 to buzz; to clink
jesion 3 ash (a tree)
kiwnąć 72 to nod (once), to beckon <kiwać =kiwać
słuch|-owisko 67 radio play <słuchać #listen|thing
szwank 13 harm (bez szwanku: unharmed) <szwankować
smak|-owity 140 tasty, appetising <smak #taste|full of …
przy-|sparz|-ać 92 to bring, to cause (somebody trouble, joy: DAT GEN) <przysporzyć =przysporzyć ~ASP:ipf #extra|plenty|(verb)
rumien|-ić 403 (się) to blush <rumiany =zarumienić ~VRB:ić
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
do-|ust|-ny 0 oral (of a medicine) <usta ~ADJ:ny #into|mouth
włóczyć 147 (się) to roam, wander
prze-|termin|-ować 59 (się) to go past its use-by date <termin ~VRB:ować #past
weneryczny 0 venereal
rozpacz|-liwy 49 desperate <rozpacz ~ADJ:liwy
prze-|chadz|-ać 23 (się) to stroll <chodzić ~ASP:ipf #through||keep …ing
Oksford 325 Oxford
zaciekły 167 fierce, bitter
adaptować 12 to adapt, to convert =zaadaptować
twaróg 242 curd cheese, white cheese
śpiew|-acz|-ka 1 singer (a woman) <śpiewak ~SFX:fem
sam|-o-|uk 16 self-taught person <uczyć ~CMP:compound #self||teach
wystawny 8 lavish, sumptuous
przy-|rod|-nik 16 naturalist, natural scientist <przyroda #at|birth|the … one
za-|gotow|-ać 10 to bring to the boil; (się) to come to the boil <gotować =zagotowywać #starting
o-|snow|-a 117 warp (in weaving); foundation <osnuć #around|spin
nieoceniony 19 invaluable <ocenić
śliwa 5 plum tree
pięć|-dziesiąt|-ka 1 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
równ|-ik 18 equator <równy #equal|thing
za-|trważ|-ający 17 alarming <zatrważać ~PART:acy #(faded)|dread
estoń|-ski 6 Estonian <Estonia ~ADJ:ski
medytować 45 to meditate
za-|adres|-ować 10 to address (an envelope) <adresować =adresować #done
solarny 0 solar
obses|-yjny 0 obsessive <obsesja ~INTL:yjny
u-|daremn|-ić 41 to thwart, to foil <daremny =udaremniać ~VRB:ić #make
nie-|wz-|rusz|-ony 19 unmoved, unshaken <wzruszony ~ADJ:neg
u-|osab|-iać 80 to embody, to personify <osoba #make|person
za-|chmurz|-enie 4 cloud, cloudiness (in a forecast) <zachmurzyć ~NOM:vn
wy-|drążyć 15 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 64 (się) to do (someone) a service <służyć #to
wy-|płakać 353 to sob out (one’s troubles), to cry (one’s eyes) out; (się) to have a good cry <płakać =wypłakiwać #out
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
molekuła 125 molecule
przy-|równ|-ać 123 to compare, to liken (to: do) <równać =przyrównywać #to
sprzątnąć 88 to tidy up, clear away; to snatch away (informal)
koszerny 0 kosher
za-|smuc|-ić 231 to sadden; (się) to become sad <smucić =smucić #done
na-|grzewać 227 to warm up, to heat; (się) to warm up, to get hot <nagrzać =nagrzać ~ASP:ipf
kolidować 135 to clash (with: z)
od-|wzajemn|-ić 41 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
wy-|wyższ|-ać 32 to exalt, to put above others; (się) to put on airs <wysoki #make|higher|(verb)
prze-|zyw|-ać 76 to call names <przezwać =przezwać ~ASP:ipf #over again|call|keep …ing
slalom 3 slalom
brat|-owa 158 sister-in-law (a brother’s wife) <brat ~SFX:fem
nie-|fajny 0 not nice, uncool (informal) <fajny ~ADJ:neg
u-|czesać 623 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
kasz|-anka 1 black pudding (made with groats) <kasza #groats|thing
wy-|kładz|-ina 5 fitted carpet, floor covering <wykładać #all over|lay|thing
malt|-ański 6 Maltese <Malta ~ADJ:ski
sonet 9 sonnet
pysk|-ować 99 to talk back, to be cheeky (informal) <pysk ~VRB:ować
o-|panow|-ywać 198 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
pryskać 76 to splash, to spray =prysnąć
tenor 26 tenor (singer)
sezam 3 sesame
przygnębiony 19 depressed, downcast
s-|krępow|-any 0 ill at ease, embarrassed; tied up <skrępować ~PART:ny
segregować 70 to sort (rubbish, papers) =posegregować
tęgi 456 stout, portly
na-|walać 32 to break down, to play up (informal); to bang, to pound (informal) <nawalić =nawalić ~ASP:ipf
lingwista 36 linguist
harmonij|-ka 1 mouth organ, harmonica <harmonia #accordion|little
u-|sam|-o-|dziel|-n|-ić 201 (się) to become independent <samodzielny =usamodzielniać ~VRB:ić #make
stygnąć 417 to cool down, go cold =wystygnąć
dłuto 154 chisel
za-|barw|-ić 248 to dye, to tinge <barwić =barwić #done
profilaktycz|-ny 0 preventive <profilaktyka ~ADJ:ny
s-|krępować 10 to tie up; to hamper <krępować =krępować #done|tie up
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 172 to distribute
po-|chmur|-ny 8 cloudy, overcast; gloomy <chmura ~ADJ:ny #(faded)
błonnik 18 (dietary) fibre
zgraja 460 gang, pack
segreg|-ator 42 ring binder <segregować #|thing that
ozon 3 ozone
spół|głos|-ka 1 consonant <głos ~NPFX:degree #together|voice|thing
za-|tycz|-ka 1 plug, stopper; (do uszu) earplug <zatykać ~NOM:ek #shut|poke|thing
surfing 13 surfing
za-|gmatw|-any 0 tangled, confusing ~PART:ny #done|tangle
insekt 181 insect pest, bug (a flea, a cockroach)
z-|łud|-ny 0 deceptive, illusory <łudzić #(faded)|delude|(adjective)
rozszczepić 40 to split =rozszczepiać
dziesięcioro 219 ten (children, or a mixed group) <dziesięć
rekompensować 260 to make up for, to compensate =zrekompensować
nostalg|-iczny 0 nostalgic <nostalgia ~INTL:yczny
rozbieżny 0 divergent
na-|grzać 173 to warm up, to heat; (się) to warm up, to get hot <grzać =nagrzewać #done
prze-|lot|-ny 0 fleeting, passing <przelecieć ~ADJ:ny #past|fly
zuchwały 133 bold, impudent
bawół 654 buffalo
bazylia 2 basil
sień 121 hallway (in an old house)
lico 264 face, cheek (old, literary)
cynik 16 cynic
dom|-o-|fon 3 entryphone, intercom <dom ~CMP:compound #||sound
wz-|nios|-ły 373 lofty, sublime <wznieść #||…-ed
margaryna 5 margarine
sonata 21 sonata
przed-|sprzedaż 93 advance sale <sprzedaż #before|sale
po-|śpieszyć 64 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 1015 to exceed, surpass =przewyższać
ob-|rzuc|-ić 75 to pelt (with: INS) <rzucić =obrzucać #all over
kemping|-owy 0 camping <kemping ~ADJ:owy
roz-|brzmiewać 80 to ring out, to resound <rozbrzmieć =rozbrzmieć ~ASP:ipf
szybować 45 to glide, to soar
wagary 84 truancy (iść na wagary: to play truant)
wz-|niec|-ić 75 to start (a fire), to stir up =wzniecać #up|kindle|(verb)
powściągliw|-ość 7 restraint, reserve <powściągliwy ~SFX:osc
my|-dl|-ić 893 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 182 to vouch (for: za) <ręka =poręczyć #|(verb)
wy-|prosić 124 to ask (somebody) to leave; to obtain by begging <prosić =wypraszać #out
melod|-yjny 8 melodious <melodia ~INTL:yjny
sien|-ny 0 hay (katar sienny: hay fever) <siano ~ADJ:ny
baskijski 6 Basque
galon 73 gallon
s-|chorow|-any 0 in poor health, ailing <chorować ~PART:ny
do-|żyl|-ny 0 intravenous <żyła ~ADJ:ny #into|vein
zapobieg|-awczy 17 preventive <zapobiegać #|(adjective)
nad-|ludz|-ki 6 superhuman <ludzki ~ADJ:ski #beyond|people
czop 716 plug, bung
kłębek 20 ball (of wool)
prac|-owit|-ość 7 diligence <pracowity ~SFX:osc
s-|kurczyć 15 to shrink something; (się) to shrink <kurczyć =kurczyć #done
rozważny 8 thoughtful, prudent <rozwaga
plot|-k|-ować 283 to gossip <plotka ~VRB:ować
kląć 815 to swear, to curse =zakląć
kanar|-ek 112 canary #Canary Islands|(noun)
za-|sięgnąć 72 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
o-|krąż|-yć 15 to circle, go round <krążyć =okrążać #around
trawi|-enny 0 digestive <trawić ~ADJ:ny #digest|of …
daremny 0 futile, vain
dżdżownica 27 earthworm
za-|kurz|-ony 19 dusty, covered in dust <zakurzyć ~PART:ny
prze-|pracow|-any 0 overworked <przepracować ~PART:ny #too much|work|…-ed
wy-|cel|-ować 10 to take aim <celować =celować #out|target|(verb)
zamilknąć 141 to fall silent
prze-|źrocz|-ysty 130 transparent, see-through (another spelling of przezroczysty) <wzrok ~ADJ:aty #through|look|(adjective)
warzywn|-iak 18 greengrocer’s; vegetable garden (informal) <warzywo #|thing
imbecyl 82 imbecile (offensive)
roz-|dwoj|-enie 4 split (rozdwojenie jaźni: split personality) <rozdwoić ~NOM:vn
aligator 128 alligator
rościć 1025 to claim, to lay claim (to: do)
u-|nie-|zależn|-ić 41 to make independent; (się) to become independent (of: od) <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 57 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 396 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 54 Esperanto
u-|mundur|-owanie 4 uniforms <mundur #(faded)|uniform
opróżniać 47 to empty =opróżnić
nie-|ob-|licz|-alny 0 unpredictable, capable of anything <obliczyć ~ADJ:neg #not|all around|count|-able
wyburzać 76 to demolish, pull down =wyburzyć
przy-|trafiać 22 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
palnąć 77 to blurt out; to bang, to hit (informal)
za-|wstydz|-ić 60 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
z-|gnić 151 to rot <gnić =gnić #done
korespondować 45 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
po-|my|-ć 585 to wash (the dishes) (informal) <myć #done
nie-|atrakc|-yjny 0 unattractive <atrakcyjny ~ADJ:neg
na-|świetl|-ić 229 to expose, to irradiate; to shed light on <światło =naświetlać #onto|light|(verb)
u-|mebl|-ować 10 to furnish <meblować =meblować #done
sprzeczka 1 quarrel, tiff
nie-|s-|krępow|-any 0 unrestrained, free <skrępowany ~ADJ:neg
wściekać 32 (się) to get furious <wściec =wściec
s-|cal|-ać 11 to merge, to unite <scalić =scalić ~ASP:ipf #||keep …ing
wy-|marzyć 111 to dream of, to dream up <marzyć #out
w-|mieszać 38 to mix in; (się) to mingle (with a crowd: w), to butt in <mieszać #in
grek|-a 24 (ancient) Greek, the language <Grek
trolejbus 3 trolleybus
przy-|mroz|-ek 29 ground frost <mróz #a little|frost|thing
od-|mroz|-ić 429 to defrost; to get frostbite in <mrozić =odmrażać #un-
chustka 1 headscarf, kerchief
ob-|win|-ić 122 to blame, to accuse (of: o) <winić =obwiniać #(faded)
rozmaryn 3 rosemary
portier 26 porter, doorman
haiku 54 haiku
na-|ślad|-owa|-nie 423 imitation <naśladować ~NOM:vn
przy-|pin|-ka 1 badge, pin <przypinać ~NOM:ek #onto|pin
od-|rosnąć 431 to grow back <rosnąć =odrastać #again
kieszon|-k|-owy 0 pocket (as in pocket dictionary) <kieszonka ~ADJ:owy
u-|bywać 32 to become fewer or less, to decrease <ubyć =ubyć ~ASP:ipf
drwina 5 mockery
złodziej|-ka 1 thief (a woman) <złodziej ~SFX:fem
roz-|dzierać 11 to tear (apart), to rip <rozedrzeć =rozedrzeć ~ASP:ipf
za-|dasz|-enie 4 roof, shelter <zadaszyć ~NOM:vn #over|roof
za-|wstydz|-ać 23 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf #||keep …ing
sprośny 8 bawdy, smutty
z-|dech|-ły 50 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
drob|-iazg|-owy 0 meticulous, detailed <drobiazg ~ADJ:owy
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 17 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 74 setting off (on a march) <marsz #out
wiąz 3 elm
płot|-ek 20 hurdle; little fence <płot ~DIM:m
biadolić 475 to moan, to whine (informal)
za-|dłuż|-ać 25 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf #||keep …ing
zakopywać 127 to bury =zakopać
aktyw 3 activists (of a party) <aktywny
s-|krad|-ać 23 (się) to creep, to sneak up <kraść #(faded)|steal|(verb)
konserwować 12 to preserve, to maintain =zakonserwować
po-|pływ|-ać 51 to swim for a while <pływać #a while
u-|kłuć 151 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
niezaprzeczalny 0 undeniable <zaprzeczać
dociekać 32 to try to find out, to inquire into (bookish) =dociec
nie-|rób 906 lazybones, layabout (informal) <robić #not|work
pod-|wieczor|-ek 364 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 8 meticulous
karł|-owaty 46 dwarf, stunted <karzeł ~ADJ:aty #dwarf|like a …
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 141 to blossom, flourish <kwitnąć =rozkwitać #starting
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
szarpnąć 72 to tug, to jerk; (się) to splash out (on: na) (informal) <szarpać =szarpać
pesymista 36 pessimist
za-|alarm|-ować 10 to alert, to raise the alarm <alarmować =alarmować #done
za-|słysz|-eć 1203 to pick up, to hear somewhere <słyszeć #(faded)
prze-|szczepić 40 to transplant, to graft <szczepić =przeszczepiać #across|graft
oplatać 142 to wind round =opleść
pod-|chwycić 231 to take up (a tune, an idea), seize on <chwycić =podchwytywać
ruszt 9 grill, grate
pien|-ić 961 (się) to foam, to froth; to rage (informal) <piana #|(verb)
u-|bez-|piecz|-yć 15 to insure; (się) to take out insurance, to insure oneself <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
reszka 1 tails (orzeł czy reszka: heads or tails)
marz|-nąć 872 to be freezing cold, to freeze =zmarznąć #frost|(verb)
od-|blokow|-ywać 110 to unblock, to unlock <odblokować =odblokować ~ASP:ipf
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
czołgać 23 (się) to crawl
nad-|natur|-alny 0 supernatural <naturalny ~INTL:alny #beyond|nature
prze-|boleć 83 to get over (a loss) <boleć #past
za-|wierz|-yć 15 to trust, to put one’s trust (in: DAT) (literary); to entrust (to: DAT) (literary) <wierzyć =zawierzać #(faded)
w-|kraść 442 (się) to creep in <kraść =wkradać #in
nie-|zamierz|-ony 19 unintended <zamierzyć ~ADJ:neg #not|intend|…-ed
rog|-al|-ik 180 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 1229 to get cold, to freeze <marznąć =marznąć #done
nadęty 46 puffed-up, pompous
prze-|wietrz|-yć 109 to air (a room) <wietrzyć =wietrzyć #through
soczewica 27 lentils
nierozłączny 0 inseparable
u-|być 1119 to become fewer or less, to decrease <być =ubywać
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 23 (się) to collide, to crash (with: z) <zderzyć =zderzyć
mało-|lat|-a 21 underage girl (informal) <małolat
klas|-ówka 1 class test (at school) <klasa ~SFX:owka #class
prze-|wrażliw|-iony 19 oversensitive <wrażliwy #too much|sensitive
prze-|noc|-ować 90 to stay the night; to put up for the night <nocować =nocować #through|night
zmutowany 0 mutated
u-|podobn|-ić 41 to make similar (to: do); (się) to become like (do) <podobny =upodabniać ~VRB:ić #make
szwagier|-ka 1 sister-in-law <szwagier ~SFX:fem
za-|dom|-ow|-ić 461 (się) to settle in, to feel at home <domowy ~VRB:ić #make
za-|niż|-ać 47 to understate, to set too low <zaniżyć =zaniżyć ~ASP:ipf #too much|low|(verb)
pekiń|-ski 6 Beijing (kapusta pekińska: Chinese cabbage) <Pekin ~ADJ:ski #Beijing
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
wy-|migać 123 (się) to wriggle out (of: od) (informal) <migać =wymigiwać #out
ksywa 5 nickname (slang)
pochopny 0 hasty, rash
nie-|u-|chwyt|-ny 0 elusive <uchwycić ~ADJ:neg #not|managing it|grasp|-able
od-|wzajemn|-iać 92 to return, reciprocate <odwzajemnić =odwzajemnić ~ASP:ipf #||keep …ing
ofiarow|-ywać 127 to give (as a gift); to offer (formal) <ofiarować #offer|keep …ing
let|-n|-isko 67 holiday resort (in the country) <letni ~SFX:isko
nie-|prosz|-ony 19 uninvited <prosić ~PART:ny
wy-|drzeć 175 to tear out, to wrest; (się) to yell (at: na) (informal) <drzeć =wydzierać #out
tunika 24 tunic
s-|prost|-ować 10 to correct, put right <prostować #done|straight
plątać 536 to tangle; (się) to get tangled =zaplątać
śmiec|-iarka 1 dustcart, bin lorry <śmieć
lokalizować 12 to locate, to pinpoint =zlokalizować
siedmioro 219 seven (children, or a mixed group) <siedem
wy-|darz|-ać 22 (się) to happen, to occur <wydarzyć =wydarzyć ~ASP:ipf #||keep …ing
poważać 76 to respect, to hold in esteem (bookish)
prze-|forsować 90 to push through <forsować =forsować #through
ślizgać 23 (się) to slide, slither; to skate
tub|-ka 1 tube (of toothpaste) <tuba ~DIM:fn
Tamiza 105 the Thames
łaskotać 860 to tickle =połaskotać
dławić 295 to choke, to stifle; (się) to choke (on: INS) =zadławić
wy-|cisz|-ać 23 to mute, to quieten; (się) to calm down <wyciszyć =wyciszyć ~ASP:ipf #||keep …ing
połysk|-iwać 584 to gleam, to shimmer <połysk #shine|keep …ing
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
u-|święc|-ać 66 to sanctify (cel uświęca środki: the end justifies the means) <uświęcić =uświęcić ~ASP:ipf #||keep …ing
z-|irytow|-any 0 irritated, annoyed <zirytować ~PART:ny
legitym|-ować 12 to check (somebody’s) papers; (się) to show one’s ID; to hold (a title: INS) =wylegitymować #legitimate|(verb)
kucać 25 to squat, to crouch =kucnąć
hiacynt 786 hyacinth
majestat|-yczny 0 majestic <majestat ~INTL:yczny
po-|wąchać 123 to smell, take a sniff <wąchać =wąchać #a little
uciszać 25 to silence, quieten =uciszyć
pod-|grup|-a 5 subgroup <grupa #under|group
za-|plątać 363 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
wy-|łudz|-ać 47 to wheedle, to swindle (out of: od) <wyłudzić =wyłudzić ~ASP:ipf #out|delude|(verb)
tyrać 32 to slave away (informal)
zegar|mistrz 104 watchmaker <mistrz ~CMP:compound #clock|master
kacz|-uszka 1 duckling, little duck <kaczka ~DIM:fn #duck|little
nie-|prze-|sp|-any 0 sleepless (a night) <przespać ~ADJ:neg #not|through|sleep|…-ed
u-|ś-|cisnąć 312 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
pod-|chwyt|-liwy 0 tricky (of a question) <podchwycić ~ADJ:liwy #on the sly|catch
za-|dźgać 38 to stab to death <dźgać #to death
pod-|koch|-iwać 221 (się) to have a secret crush (on: w) <kochać ~ASP:ipf #secretly
ws-|trząsać 11 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
na-|maśc|-ić 106 to anoint <maść =namaszczać #onto||(verb)
na-|dep|-nąć 72 to tread (on: na) <deptać ~VRB:once #onto|tread|once
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzaskać 38 to smash to pieces <trzaskać #apart
surfer 26 surfer
wróżb|-ita 96 fortune-teller <wróżba #fortune-telling|one who
ostrz|-yć 945 to sharpen <ostry =naostrzyć ~VRB:ić
prze-|pchnąć 72 to push through; (się) to push one’s way through <pchnąć =przepychać #through
prze-|kuć 101 to forge into; to turn into (something better); to knock a hole through (a wall) <kuć #over
roz-|ład|-unek 29 unloading <rozładować #un-|load|(noun)
włos|-ie 79 bristles, horsehair <włos #a hair|(collective)
równ|-o-|mier|-ny 0 even, uniform <równy ~CMP:compound #even||measure
wilcz|-yca 27 she-wolf <wilk ~SFX:fem
słodk|-o-|wod|-ny 0 freshwater <woda ~CMP:compound #sweet||water
w-|top|-ić 40 to melt into; (się) to blend in <topić =wtapiać #in|melt|(verb)
kaleka 24 cripple (offensive), disabled person
koliber 538 hummingbird
za-|gęszcz|-ać 227 to thicken <zagęścić =zagęścić ~ASP:ipf #||keep …ing
trup|-i 58 corpse’s, deathly <trup
ziarn|-ko 57 grain, small seed <ziarno ~DIM:fn
po-|kręt|-ło 115 knob, dial <pokręcić #(faded)|turn|thing for
z-|bliż|-eni|-owy 0 contactless (of a card) <zbliżenie ~ADJ:owy #make|close|…-ing
ość 413 fishbone
wy-|patrzyć 15 to spot, to make out <patrzyć =wypatrywać #out
zez 187 squint (of the eyes)
za-|goić 152 (się) to heal <goić =goić #over
za-|trosk|-any 0 worried, concerned <troska ~PART:ny #lost in it|worry
za-|cieśn|-iać 25 to tighten, to strengthen (ties) <zacieśnić =zacieśnić ~ASP:ipf #||keep …ing
piać 959 to crow =zapiać
zdzierać 25 to tear off; to fleece =zedrzeć
od-|wieść 336 to dissuade (from: od) =odwodzić ~PFX:od #away|lead
prosi|-ak 55 piglet <prosię ~SFX:young #pig|young one
wy-|brnąć 72 to get out (of a mess: z) <brnąć #out
satysfakcjon|-ować 135 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
atlet|-yka 24 athletics (mostly lekka atletyka) <atleta ~INTL:yka #athlete
do-|chować 38 to keep (a secret, one’s word); (się) to survive <chować #to the end|keep
małp|-i 58 monkey <małpa
po-|gr|-ywać 22 to play now and then; to play games (with someone: z kimś) (informal) <grać ~ASP:ipf #a little
lgnąć 852 to cling (to: do), to be drawn (to)
inhalator 42 inhaler
za-|szok|-ować 59 to shock <szokować =szokować ~ASP:pf
samot|-nia 37 retreat, hermitage <samotny ~SFX:place
ozon|-owy 0 ozone <ozon ~ADJ:owy
po-|płacać 22 to pay, be worth it (bookish) <płacić #(faded)
penicylina 5 penicillin
po-|rysować 59 to scratch (a surface); to draw for a while <rysować #all over
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
zadrzeć 604 to pull up; to fall foul (of: z) =zadzierać
do-|pytać 51 to ask about (what is not clear yet); (się) to find out by asking (GEN) <pytać =dopytywać #to the end
z-|gotow|-ać 464 to give, to prepare (a welcome, a surprise) (literary); to cook (old-fashioned) <gotować =gotować ~ASP:pf
kalkul|-ować 284 to calculate; (się) to pay off #calculate
koala 817 koala
narkoman|-ia 2 drug addiction <narkoman #|(noun)
pod-|po-|rządkow|-ywać 198 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 693 to baptise <chrzest =ochrzcić
harować 266 to slave away (informal)
nie-|do-|kład|-ny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 39 Gaul
z-|budzić 60 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 401 nine hundred
plot|-k|-ar|-a 28 gossip (a woman; informal) <plotka #weave|thing|one who
nie-|zbad|-any 0 unexplored; unfathomable <zbadać ~ADJ:neg #not|explore|…-ed
zamierać 66 to stop dead; to die away <zamrzeć =zamrzeć
aranżować 63 to arrange, to set up =zaaranżować
topola 1099 poplar
de-|mask|-ować 45 to unmask, to expose <maska =zdemaskować ~VRB:ować #un-|mask
szczenię 156 pup, puppy
po-|wiać 193 to blow (of the wind) <wiać =wiać ~ASP:pf
pantofel 162 slipper; shoe
prze-|chlapać 200 to blow it (informal); (mieć przechlapane) to be in trouble (informal) <chlapać #away
arytmetycz|-ny 0 arithmetical <arytmetyka ~ADJ:ny
pacz|-uszka 1 little packet <paczka ~DIM:fn #packet|little
odprężać 66 (się) to relax, unwind =odprężyć
dobr|-o-|czyń|-ca 44 benefactor <czynić ~CMP:compound #good||do|one who
roz-|świetl|-ać 142 to light up <rozświetlić =rozświetlić ~ASP:ipf #||keep …ing
o-|swaj|-ać 32 to tame; (się) to get used (to: z) <oswoić =oswoić ~ASP:ipf #make|one’s own|(verb)
szczędzić 1078 to spare, stint
smyczek 20 bow (of a violin)
z-|nie-|smacz|-ony 19 disgusted <niesmak ~PART:ny #make|not|taste|…-ed
balet|-nica 27 ballet dancer <balet #ballet|woman
dyskont 9 discount store
oślepiać 23 to blind, dazzle =oślepić
flaming 55 flamingo
ślub|-ować 102 to vow, to swear solemnly <ślub #vow|(verb)
metafor|-yczny 0 metaphorical <metafora ~INTL:yczny
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
nie-|do-|ucz|-ony 19 ill-educated <uczony ~ADJ:neg #not|to the end|learn
wy-|strzel|-iwać 1178 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
gepard 265 cheetah
tacz|-ka 1 wheelbarrow (mostly plural) <toczyć ~NOM:ek
pod-|liz|-ywać 436 (się) to suck up (to: DAT) <podlizać =podlizać ~ASP:ipf
dłuż|-ny 0 (być komuś coś dłużnym) to owe somebody something <dług ~ADJ:ny
na-|wod|-nić 41 to irrigate; to hydrate; (się) to drink enough <woda =nawadniać #full|water
gawęd|-a 33 tale, chat (told aloud) <gawędzić
współ-|lokator|-ka 1 flatmate (a woman) <współlokator ~SFX:fem
za-|ostrz|-ać 23 to sharpen; to tighten up (rules); (się) to get worse, to intensify <zaostrzyć =zaostrzyć ~ASP:ipf #||keep …ing
lot|-nisk|-owy 0 airport <lotnisko ~ADJ:owy
po-|rast|-ać 66 to grow over, to cover <porosnąć =porosnąć ~ASP:ipf #all over|grow|(verb)
s-|kos|-ić 124 to mow <kosić =kosić #done
marszczyć 98 to wrinkle, crease =zmarszczyć
u-|doskonal|-ać 47 to perfect, to improve <udoskonalić =udoskonalić ~ASP:ipf #||keep …ing
roz-|gorycz|-enie 4 bitterness, resentment <gorycz #(faded)|bitterness|(noun)
od-|wad|-niać 227 to dehydrate; to drain; (się) to get dehydrated <odwodnić =odwodnić ~ASP:ipf #away|water|keep …ing
po-|zor|-ować 12 to feign, to fake <pozór ~VRB:ować
za-|świecić 228 to switch on (a light); to light up; (się) to light up, to come on <świecić =zaświecać #starting
s-|tycz|-ny 0 tangent, touching at one point <stykać ~ADJ:ny #together|touch|of …
do-|pyt|-ywać 731 to ask for more details; (się) to keep asking (about: o) <dopytać =dopytać ~ASP:ipf #to the end|ask
wy-|klu|-ć 101 (się) to hatch =wykluwać #out|peck
s-|kłócić 75 to set against each other, to divide <kłócić #(faded)
z-|gol|-ić 1223 to shave off <golić #off
pieni|-ek 962 stump <pień ~DIM:m
samo-|za-|par|-cie 43 perseverance, self-denial ~NOM:vn #self|(faded)|push
na-|słonecz|-n|-ienie 4 sunshine, exposure to the sun <słońce #full|sun|(adjective)|(noun)
z-|bywać 227 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
po-|gard|-liwy 0 contemptuous <pogarda ~ADJ:liwy
pierdnąć 72 to fart (vulgar) =pierdzieć
popielniczka 1 ashtray <popiół
trud|-n|-ić 1106 (się) to do for a living <trudny ~VRB:ić
uf|-ny 8 trusting <ufać ~ADJ:ny
za-|akcent|-ować 10 to stress, emphasise <akcentować =akcentować #done
na-|bi|-ty 46 loaded (a gun); packed, crammed <nabić ~PART:ny #full|beat
bez-|wstyd|-ny 8 shameless <wstyd ~ADJ:ny #without|shame
uginać 23 to bend; (się) to sag, give way =ugiąć
Marok|-ańczyk 16 Moroccan <Maroko ~SFX:inhab
do-|finans|-ować 10 to subsidise <finansować #extra
serdecz|-n|-ość 7 warmth, cordiality <serdeczny ~SFX:osc
klimatyzator 42 air conditioner <klimat
pod-|świadom|-y 0 subconscious <świadomy #under|conscious
przed-|premier|-owy 0 preview, before the opening <premiera ~ADJ:owy #before|premiere
za-|serwować 59 to serve (food, a ball) <serwować =serwować #done
rozum|-ować 102 to reason <rozum ~VRB:ować
punktualny 8 punctual
wy-|wiesz|-ać 47 to hang out, put up (a notice) <wywiesić =wywiesić ~ASP:ipf #out|hang|keep …ing
zamieć 313 snowstorm
wy-|spowiadać 123 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
sumien|-ny 8 conscientious <sumienie ~ADJ:ny
po-|skarż|-yć 64 (się) to complain <skarżyć =skarżyć #done
botanik 16 botanist
o-|bez-|wład|-n|-iać 23 to overpower <obezwładnić =obezwładnić ~ASP:ipf #make|without|power|of …|keep …ing
puzon 3 trombone
s-|krzywi|-ony 19 crooked, bent; wry (a face) <skrzywić ~PART:ny
powściągliwy 49 reserved, restrained
jeżyna 5 blackberry
roz-|wściecz|-ony 19 furious, enraged <wściekły ~PART:ny #getting going|furious
chichotać 326 to giggle =zachichotać
od-|gór|-ny 0 top-down, imposed from above <góra ~ADJ:ny #from|top
krwi|-o-|bieg 13 circulation (of the blood), bloodstream <krew ~CMP:compound #blood||run
prze-|chadz|-ka 1 stroll <przechadzać ~NOM:ek #through|go|thing
u-|publ|-iczn|-iać 76 to make public <upublicznić =upublicznić ~ASP:ipf #|||keep …ing
garb|-aty 46 hunchbacked <garb #hump|with a …
prze-|studiować 90 to study closely <studiować =studiować #through
model|-ar|-stwo 14 model making <modelarz ~SFX:stwo
s-|panik|-ować 59 to panic <panikować =panikować #done
galareta 21 aspic, jelly
o-|bez-|wład|-n|-ić 41 to overpower <bezwładny =obezwładniać #make|without|power|of …|make
po-|gardzać 47 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 102 (się) to haggle, to bargain <targ ~VRB:ować
chwiej|-ny 0 wobbly, unsteady <chwiać ~ADJ:ny
za-|tęsknić 278 to start to miss (someone) <tęsknić =tęsknić #starting
mało-|lat 551 underage kid, minor (informal) <lato #few|years
za-|trząść 1206 to shake <trząść =trząść ~ASP:pf
moż|-n|-ość 7 being able, a chance (to: GEN) (formal) <móc ~SFX:osc #can|(adjective)
sen|-n|-ość 7 sleepiness <senny ~SFX:osc
arytmetyka 24 arithmetic
punktualn|-ość 7 punctuality <punktualny ~SFX:osc
ś-|cisk 13 crush, crowd <ściskać ~NOM:zero
klepnąć 72 to pat, to slap <klepać =klepać
od-|wrot|-n|-ość 7 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 66 to chirp
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
z-|rosnąć 463 (się) to grow together, to knit (of bones) <rosnąć =zrastać #together
wod|-o-|szczeln|-y 0 watertight, waterproof <szczelny ~CMP:compound #water||tight
po-|siekać 132 to chop up <siekać =siekać ~ASP:pf
niedopatrzenie 4 oversight
gryz 71 bite (of food; informal) <gryźć
prze-|języcz|-yć 109 (się) to make a slip of the tongue <język #wrongly|tongue|(verb)
szpadel 162 spade
roz-|ładow|-ywać 276 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 47 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
lekk|-o-|myśl|-ny 8 reckless, thoughtless <myśleć ~CMP:compound #light||think
nie-|do-|roz-|wi|-nięty 46 underdeveloped; mentally deficient (offensive) <rozwinąć ~ADJ:neg #not|to the end|apart|wind|…-ed
z-|gasz|-ony 19 put out, switched off; subdued <zgasić ~PART:ny
u-|koić 1123 to soothe <koić =koić #done
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
poślizgnąć 72 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 1 (little) apple tree <jabłoń ~DIM:fn
w-|pędz|-ić 220 to drive somebody (into debt, despair: w) <pędzić =wpędzać #into|drive|(verb)
fantazjować 102 to fantasise
nie-|mod|-ny 0 unfashionable <modny ~ADJ:neg
nie-|trzeźwy 0 drunk, not sober <trzeźwy ~ADJ:neg
roz-|świetl|-ić 164 to light up <światło =rozświetlać #in all directions||(verb)
tenis|-ówka 1 plimsoll, gym shoe <tenis
aprob|-ować 284 to approve =zaaprobować #approve|(verb)
niechlujny 0 slovenly, sloppy
nie-|toleranc|-yjny 0 intolerant <tolerancyjny ~ADJ:neg
wściec 241 (się) to get furious =wściekać
farsz 74 stuffing, filling
tres|-ura 28 training (of animals) <tresować #|-ure
wścibski 6 nosy
kalecz|-yć 342 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
wy-|krw|-aw|-ić 40 (się) to bleed to death <krwawić #to the end
tytuł|-ować 63 to title, to give a title to <tytuł =zatytułować ~VRB:ować
wy-|dzierać 25 to tear out, to wrest; (się) to yell, to bawl (at: na) (informal) <wydrzeć =wydrzeć ~ASP:ipf
protagonista 36 protagonist
zadufany 0 (w sobie) full of oneself
wszech-|wiedz|-ący 17 all-knowing, omniscient <wiedzieć ~PART:acy #all|know
nie-|szczery 170 insincere <szczery ~ADJ:neg
ronić 453 (łzy) to shed (tears); to miscarry
wieko 67 lid (of a box or coffin)
grabie 224 rake (for leaves) <grabić
skrobać 331 to scrape, to scratch
łys|-ina 5 bald patch <łysy ~SFX:ina #bald|thing
drąg 18 pole, bar
poduch|-a 129 big pillow, cushion <poduszka
nomada 911 nomad
wy-|kop|-ywać 127 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
numer|-ować 70 to number <numer ~VRB:ować
aksamit 9 velvet
wy-|trop|-ić 40 to track down <tropić =tropić #out
u-|szczeln|-iać 11 to seal, to make tight <uszczelnić =uszczelnić ~ASP:ipf #||keep …ing
przy-|chyl|-ić 174 to tilt towards; (się) to agree, to grant (a request) <chylić =przychylać #towards
błahostka 1 trifle, trivial matter
zarozumiały 133 conceited
sum|-ka 1 tidy sum; small sum <suma ~DIM:fn
pręż|-ny 8 dynamic, thriving; springy <prężyć ~ADJ:ny
sukno 285 cloth (woollen), baize
cielę 156 calf
nie-|wy-|powiedzi|-any 0 unspoken; unspeakable <wypowiedzieć ~ADJ:neg #not|out|say|…-ed
pstryk|-nąć 72 to click, to snap, to flick <pstrykać =pstrykać ~VRB:once #click|once
iryt|-acja 2 irritation <irytować ~INTL:cja
warcaby 84 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 992 to fast <post
ob-|sta|-wać 920 to insist (on: przy) <stawać #around|stand|keep …ing
za-|nie-|dbać 38 to neglect <dbać =zaniedbywać #(faded)|not
pogań|-stwo 412 paganism <poganin ~SFX:stwo
odnajdować 45 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć
plądrować 63 to plunder =splądrować
winieta 21 motorway toll sticker
roz-|budzać 25 to wake (somebody) up fully; to arouse, to stir; (się) to wake up fully <rozbudzić =rozbudzić ~ASP:ipf
wy-|przedawać 576 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 80 to burst out, to billow (of flames, smoke) =buchnąć
s-|popular|-yzować 10 to popularise, make popular <popularyzować =popularyzować ~ASP:pf
wy-|logować 10 to log out; (się) to log out (of: z) <logować =wylogowywać #out
wy-|regul|-ować 10 to adjust <regulować =regulować #to the end
grejpfrut 529 grapefruit
neutral|-izować 12 to neutralise <neutralny =zneutralizować ~VRB:ować
s-|kamienia|-ły 50 petrified, fossilised <skamienieć #||…-ed
dźgnąć 88 to stab, jab =dźgać
dłubać 258 to pick (at: w); to tinker
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
rygiel 455 bolt (on a door)
rąbać 258 to chop (wood) =porąbać
a-|społecz|-ny 0 antisocial <społeczny ~ADJ:ny #not|society
bzik 55 craze, obsession (informal)
u-|bó|-stwi|-ać 22 to adore, to worship <bóstwo #make|||(verb)
szczodry 291 generous
pod-|tytuł 48 subtitle, subheading <tytuł #under|title
po-|gardzić 202 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
dorywczy 17 casual, odd (jobs)
o-|wiać 309 to blow round; (tajemnicą) to shroud (in mystery) <wiać =owiewać #all around
u-|podabn|-iać 25 to make similar (to: do); (się) to become like (do) <upodobnić =upodobnić ~ASP:ipf #||keep …ing
wy-|rachow|-any 0 calculating, cold <rachować ~PART:ny
wy-|cen|-iać 302 to value, put a price on <wycenić =wycenić ~ASP:ipf #||keep …ing
po-|tańczyć 64 to dance for a while <tańczyć #a while
s-|kruszyć 15 to crush; to make repent <kruszyć
brzask 13 daybreak
wy-|czyn|-iać 22 to be up to, get up to (co ty wyczyniasz?) #(faded)|do|(verb)
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
mazać 875 to smear, to scrawl; to rub out
mroż|-on|-ka 1 frozen food <mrozić ~NOM:ek #freeze|…-ed
siekać 76 to chop =posiekać
umiejęt|-ny 0 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
od-|stres|-ować 90 (się) to unwind, to relax <stresować #un-
magister|-ka 1 master’s degree; master’s thesis (informal) <magister #|thing
po-|dwaj|-ać 47 to double; (się) to double <podwoić =podwoić ~ASP:ipf #make|two|(verb)
koni|-uszek 20 tip (of a finger, the tongue) <koniec ~DIM:m #end|little
pokut|-ować 135 to do penance (for: za) <pokuta =odpokutować ~VRB:ować
u-|schnąć 1130 to wither <schnąć =usychać
od-|rastać 66 to grow back <odrosnąć =odrosnąć ~ASP:ipf
o-|pustosz|-eć 83 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 194 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
wy-|zysk|-iwać 166 to exploit <wyzyskać =wyzyskać ~ASP:ipf
nie-|odpowiedz|-ialn|-ość 7 irresponsibility <nieodpowiedzialny ~SFX:osc
na-|trafiać 92 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
melanchol|-ijny 0 melancholy <melancholia ~INTL:yjny
sadzawka 1 small pond
nie-|mądry 170 unwise, silly <mądry ~ADJ:neg
rezydować 45 to reside
sędziwy 49 aged, venerable
liceal|-ist|-ka 1 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
ocknąć 77 (się) to come to, to wake up
salamandra 281 salamander
zęb|-at|-ka 1 cogwheel, sprocket <zębaty #||thing
przy-|ciskać 47 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 140 fierce, dogged
po-|lizać 582 to lick <lizać =lizać #a little
niewiniątko 57 (little) innocent <niewinny
kareta 21 carriage, coach
za-|siedl|-ać 11 to populate, to settle <zasiedlić =zasiedlić ~ASP:ipf #full|settle|(verb)
sypi|-alny 0 sleeping (wagon sypialny: sleeping car) <sypiać ~ADJ:alny #sleep|for …ing
do-|sięgać 22 to reach <sięgać =dosięgnąć #as far as
atleta 96 strongman, athlete
Holender|-ka 1 Dutchwoman <Holender ~SFX:fem
roz-|mnożyć 446 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 142 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
prze-|ziębi|-ony 19 having a cold <przeziębić ~PART:ny
po-|strasz|-yć 64 to give (somebody) a fright, to threaten (with: INS) <straszyć #a little
rabarbar 30 rhubarb
komplet|-ować 63 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
za-|dedykować 59 to dedicate <dedykować =dedykować #done
stewardesa 5 air stewardess
nie-|skomplikow|-any 0 simple, uncomplicated <skomplikować ~ADJ:neg #not|complicate|…-ed
prze-|zięb|-ić 248 (się) to catch a cold =przeziębiać #through|cold|(verb)
Korsyka 178 Corsica
grusza 27 pear tree
za-|myśl|-ony 19 lost in thought, pensive <zamyślić ~PART:ny
u-|lat|-n|-iać 66 (się) to evaporate, to escape (of gas); to vanish, to slip away <ulotnić =ulotnić ~ASP:ipf #|||keep …ing
transpłciowy 0 transgender <płeć
roz-|gar|-nięty 46 bright, quick-witted (informal) <garnąć ~PART:ny #apart|gather
język|-o-|znaw|-stwo 14 linguistics <język ~CMP:compound #language||know
w-|dzierać 142 (się) to force one’s way in <wedrzeć =wedrzeć ~ASP:ipf
uzgadniać 47 to agree on, settle =uzgodnić
drętwieć 261 to go numb =zdrętwieć
nie-|dba|-ły 50 careless, sloppy <dbać #||…-ed
z-|szyć 101 to sew up, to stitch; to staple <szyć =zszywać #together
roz-|czu|-l|-ać 66 to move, to touch (somebody’s heart); (się) to go soft, to be moved <rozczulić =rozczulić ~ASP:ipf #|||keep …ing
leniw|-iec 349 sloth <leniwy #lazy|one who
klepka 1 stave, floorboard
po-|ron|-ić 122 to miscarry, to have a miscarriage #(faded)|drop|(verb)
windsurfing 13 windsurfing
prze-|grzewać 32 to overheat; (się) to overheat, to get too hot <przegrzać =przegrzać ~ASP:ipf
schludny 8 neat, tidy
z-|deponować 10 to deposit <deponować =deponować ~ASP:pf
Kazach 116 Kazakh (a man)
zdrow|-ieć 261 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
prze-|budow|-ywać 127 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
po-|szczęśc|-ić 247 (się) to turn out luckily (poszczęściło mi się: I was lucky) <szczęścić =szczęścić #done|luck|(verb)
Łotysz 864 Latvian (a man) <Łotwa
Angiel|-ka 1 Englishwoman <Anglik ~SFX:fem
defibrylator 42 defibrillator
u-|rzekać 80 to enchant, to captivate <urzec =urzec ~ASP:ipf
pojemny 8 capacious, roomy
z-|raż|-ać 92 to put off, to alienate; (się) to get discouraged <zrazić =zrazić ~ASP:ipf #off|offend|keep …ing
zręczn|-ość 7 skill, dexterity <zręczny ~SFX:osc
sprzeczać 22 (się) to bicker
kaszl|-eć 807 to cough <kaszel #|(verb)
markiz 68 marquis
o-|tulić 164 to wrap up, to tuck in <tulić =otulać
nie-|za-|chwi|-any 0 unshakeable <zachwiać ~ADJ:neg #not|starting|shake, rock|…-ed
wy-|pluwać 25 to spit out <wypluć =wypluć ~ASP:ipf
kategoryczny 0 categorical, firm
wiecz|-ko 57 (little) lid <wieko ~DIM:fn
dramat|-yzm 3 dramatic tension <dramat ~INTL:ista
podkradać 25 to pilfer; (się) to sneak up =podkraść
u-|akt|-ywn|-iać 47 to activate; (się) to become active <uaktywnić =uaktywnić ~ASP:ipf #|||keep …ing
humanistyka 24 the humanities
opieszał|-ość 7 tardiness, sluggishness <opieszały ~SFX:osc
tupać 258 to stamp one’s feet =tupnąć
w-|tajemn|-icz|-yć 15 to let in on (a secret: w) <tajemnica =wtajemniczać #into|||(verb)
strąk 18 pod
ujm|-ujący 17 charming, winning <ujmować ~PART:acy
przygnębić 248 to depress =przygnębiać
ob-|wieśc|-ić 922 to announce, to proclaim <wieść² =obwieszczać #all around|news|(verb)
czerstwy 8 stale (bread); hale, robust
więdnąć 1154 to wither, wilt =zwiędnąć
prze-|syc|-ony 19 saturated, permeated (with: INS) <sycić #through|full, fed|…-ed
praw|-ość 7 integrity, uprightness <prawy ~SFX:osc
wy-|szeptać 314 to whisper <szeptać =szeptać #out
ziewać 25 to yawn =ziewnąć
roz-|szarpać 131 to tear to pieces <szarpać =rozszarpywać
wysp|-iar|-ski 6 island, insular <wyspiarz ~ADJ:ski #island|one who|of …
s-|kalecz|-enie 4 cut, small wound <skaleczyć ~NOM:vn
cierpki 6 tart, acerbic
czwor|-o-|nóg 501 four-legged friend (a dog, a cat); quadruped <noga ~CMP:number #four||leg
wy-|bruk|-ować 59 to pave <brukować =brukować ~ASP:pf
prze-|rysować 10 to copy (a drawing); to exaggerate <rysować #over
od-|cin|-k|-owy 0 in sections, by section <odcinek ~ADJ:owy
ciskać 25 to hurl
strącz|-k|-owy 0 (rośliny strączkowe) pulses <strączek ~ADJ:owy
uwłaczać 80 to be an insult to (formal)
karm|-nik 18 bird table <karmić #feed|thing for
rzut|-ka 1 dart (rzutki: darts) <rzut ~NOM:ek #throw|thing
po-|śpiewać 51 to sing for a while <śpiewać #a while
wy-|trzeźw|-ieć 149 to sober up <trzeźwieć =trzeźwieć ~VRB:eć #done|sober|become
dwudziesto|let|-ni 58 twenty-year-old; lasting twenty years <dwadzieścia ~CMP:number #twenty|year
wy-|polerować 10 to polish <polerować =polerować ~ASP:pf
za-|brudz|-ić 60 to make dirty; (się) to get dirty <brudzić =brudzić ~ASP:pf
u-|wieńcz|-yć 15 to crown, to top off <wieńczyć =wieńczyć ~ASP:pf
jarzyna 5 vegetable
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
dłuż|-yć 182 (się) to drag, to seem long (of time) <długi ~VRB:ić
po-|chyl|-nia 37 ramp (for wheelchairs) <pochylić ~SFX:place
trącić 228 to nudge, to touch lightly =trącać
nie-|o-|żywi|-ony 19 inanimate, lifeless <ożywiony ~ADJ:neg
młyn|-arz 31 miller <młyn ~SFX:arz
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
katalog|-ować 63 to catalogue <katalog ~VRB:ować
mamrotać 326 to mumble =wymamrotać
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #too much|run
krótk|-o-|wzrocz|-ny 0 short-sighted <wzrok ~CMP:compound #short||sight
przy-|kaz|-ać 582 to instruct, to enjoin (bookish) <kazać =przykazywać #to
wy-|cisk 13 hammering, hard time (informal) <wycisnąć ~NOM:zero
warczeć 144 to growl =warknąć
kolendra 28 coriander
implementować 12 to implement (software) =zaimplementować
tuczyć 1111 to be fattening; to fatten =utuczyć
za-|przyjaźn|-iać 25 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf #||keep …ing
wy-|tycz|-ać 11 to mark out, to set (a route, a goal) <wytyczyć =wytyczyć ~ASP:ipf #out|pole|(verb)
rumianek 29 camomile
wy-|czul|-ony 19 sensitive (to: na) <wyczulić ~PART:ny #(faded)|sensitive|…-ed
roz-|gorycz|-ony 19 embittered, bitter <rozgoryczyć ~PART:ny #(faded)|bitterness|…-ed
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
galop 3 gallop
schnąć 1041 to get dry, to dry =wyschnąć
bagietka 1 baguette
roz-|gośc|-ić 247 (się) to make oneself at home <gościć #outwards
wy-|legitym|-ować 10 to check (somebody’s) papers; (się) to show one’s ID <legitymować =legitymować #done|ID card|(verb)
zatapiać 47 to sink (a ship); to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 1 trinket <błyskać ~NOM:ek
prze-|liter|-ować 62 to spell (out) <literować =literować #through
po-|pieprz|-yć 111 to mix up (crude) <pieprzyć #(faded)
po-|wiel|-ić 52 to duplicate, to copy <wiele =powielać #make|many|(verb)
chwiać 696 to shake, sway; (się) to wobble
lw|-ica 27 lioness <lew ~SFX:fem
rozluźniać 23 to loosen; (się) to relax =rozluźnić
nary 95 bunk (of planks)
spójnik 18 conjunction
przed-|się|wziąć 593 to undertake <wziąć #before|self|take
na-|darz|-ać 80 (się) to come up, to present itself (of a chance) <nadarzyć =nadarzyć ~ASP:ipf #||keep …ing
rentgen 73 X-ray
u-|sil|-ny 8 strenuous, insistent <siła ~ADJ:ny #(faded)|strength
notebook 180 laptop
s-|kraw|-ać 66 to shave off, to cut off (in thin layers) <krajać #off|cut|(verb)
bez-|kres|-ny 143 boundless, endless <kres ~ADJ:ny #without|limit
przy-|darz|-ać 22 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf #||keep …ing
u-|rad|-ować 59 to gladden, delight; (się) to be delighted <radować =radować #done|glad|make
prze-|chwal|-ać 25 (się) to boast, show off <chwalić ~ASP:ipf #too much||keep …ing
o-|puchnąć 357 to swell up <puchnąć =puchnąć #all around
pruć 592 to unpick, to rip (at the seams); to tear along (informal); (się) to come apart at the seams =rozpruć
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
Etna 105 Etna
dumać 25 to muse, to ponder (literary)
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząs|-nąć 312 to shake (once), to give a shake <trząść =potrząsać #done|shake|once
osobn|-ość 7 (na osobności) in private <osobny ~SFX:osc
wykałaczka 1 toothpick
orzeźwi|-ający 17 refreshing <orzeźwiać ~PART:acy
inaugurować 126 to inaugurate, to open =zainaugurować
za-|cieśn|-ić 201 to tighten, to strengthen (ties) <ciasny =zacieśniać ~VRB:ić #make
po-|tańc|-ówka 1 dance (a party) <potańczyć
slipy 84 briefs
s-|potęg|-ować 10 to intensify; (się) to grow, to intensify <potęgować =potęgować #done
syczeć 144 to hiss
koc|-ica 27 she-cat <kot #cat|female
Czesz|-ka 1 Czech (woman) <Czech ~SFX:fem
zapaśnicz|-y 17 wrestling <zapaśnik
roz-|drabn|-iać 76 to break up into small pieces <rozdrobnić =rozdrobnić ~ASP:ipf #||keep …ing
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 25 to overcome =przezwyciężyć
łakomy 49 greedy (for food)
mięs|-o-|żer|-ca 44 meat-eater, carnivore <mięso ~CMP:compound #meat||devour
mięk|-nąć 333 to soften, to go soft <miękki =zmięknąć #soft|become
z-|węz|-ić 165 to make narrower, to take in (clothes); (się) to get narrower <wąski =zwężać ~VRB:ić #make|narrow
od-|pukać 51 to touch wood (for luck) <pukać #away
lew|-o-|stron|-ny 0 left-hand, on the left <strona ~CMP:compound #left||side
seks|-ista 36 sexist <seks ~INTL:ista
nałog|-owy 0 addicted, habitual (as in chain smoker) <nałóg ~ADJ:owy
roz-|gryźć 451 to bite open; to figure out (informal) <gryźć #apart
bek|-nąć 72 to burp (informal) <bekać =bekać ~VRB:once #burp|once
rąbek 20 hem, edge
od-|grzewać 76 to heat up again <odgrzać =odgrzać ~ASP:ipf
kłam|-czuch|-a 129 liar, fibber (a woman) <kłamczuch #lie|one who|female
stewardessa 5 flight attendant, stewardess
pełn|-o-|wartości|-owy 0 of full value; wholesome (food) <wartość ~CMP:compound #full||value
kołatać 822 to knock (bookish); to rattle
o-|czern|-ić 925 to slander, to blacken (somebody’s name) <czarny =oczerniać ~VRB:ić #make
przypalać 47 to burn, singe; (się) to get burnt (of food) =przypalić
koniczyn|-ka 1 (little) clover <koniczyna ~DIM:fn
roze-|śmi|-any 0 laughing, cheerful <roześmiać ~PART:ny
u-|śmierc|-ać 47 to kill, to put to death <uśmiercić =uśmiercić ~ASP:ipf #||keep …ing
hucz|-ny 8 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 1 pianist (a woman) <pianista ~SFX:fem
s-|treszcz|-ać 25 to summarise; (się) to be brief, to keep it short <streścić =streścić ~ASP:ipf #||keep …ing
po-|strzał 48 gunshot wound <postrzelić ~NOM:zero
werbować 63 to recruit =zwerbować
po-|jedn|-ać 38 to reconcile; (się) to make peace <jednać =jednać #make
dych|-ać 22 (ledwo dychać) to be barely breathing (informal); to breathe (old-fashioned) <dech #breath|(verb)
wycieńczony 19 exhausted, emaciated <wycieńczyć
za-|wyż|-ać 25 to overstate, to set too high <zawyżyć =zawyżyć ~ASP:ipf #too much|high|(verb)
prze-|palić 52 to burn through; (się) to burn out, blow (a bulb) <palić =przepalać #through|burn
roz-|wies|-ić 124 to hang up, to put up (washing, posters) <wieszać =rozwieszać #outwards|hang|(verb)
s-|plat|-ać 11 to interlace, to weave together <spleść =spleść ~ASP:ipf #together|weave|keep …ing
po-|kolor|-ować 10 to colour in <kolorować =kolorować ~ASP:pf
mignąć 72 to flash; to flash by <migać =migać
u-|praszać 22 to ask, to request (on notices) <prosić #(faded)
wy-|kradać 25 to steal, to abduct; (się) to slip out <wykraść =wykraść ~ASP:ipf
klakson 3 horn (of a car)
droczyć 338 (się) to tease (somebody: z)
wypaczać 25 to warp, distort =wypaczyć
po-|sortować 10 to sort <sortować =sortować #done
abstynent 34 teetotaller
na-|słonecz|-niony 19 sunny, exposed to the sun <słońce #full|sun
amazonka 1 horsewoman; Amazon
ob-|darow|-ywać 127 to give presents to <obdarować =obdarować ~ASP:ipf
kefir 30 kefir (a fermented milk drink)
po-|irytować 10 to irritate <irytować =irytować #done
wy-|korzen|-ić 122 to eradicate <korzeń #out|root|(verb)
wysławiać 76 to praise; (się) to express oneself =wysłowić
roz-|bawi|-ony 19 amused <rozbawić ~PART:ny
chrupać 388 to crunch, to munch =schrupać
za-|ślep|-ić 40 to blind (to the truth) <ślepy =zaślepiać ~VRB:ić #make
u-|wziąć 1131 (się) to have it in (for: na), to be dead set (on: na) <wziąć #(faded)
o-|głup|-iać 66 to make stupid, to dull <ogłupić =ogłupić ~ASP:ipf #||keep …ing
fałsz|-erz 31 forger <fałszować #false|one who
z-|stęp|-ować 45 to descend (literary) <zstąpić =zstąpić ~ASP:ipf #||keep …ing
od-|wlekać 47 to put off, to delay; (się) to be delayed <odwlec =odwlec ~ASP:ipf
ś-|cisz|-yć 15 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 10 to loosen; (się) to come loose
po-|zmywać 132 to do the washing-up <zmywać =zmywać ~ASP:pf
dług|-o-|wiecz|-ny 0 long-lived <wiek ~CMP:compound #long||age|(adjective)
kuskus 3 couscous
śmiec|-iarz 31 dustman <śmieć ~SFX:arz
nie-|wy-|kształc|-ony 19 uneducated <wykształcony ~ADJ:neg
magneto-|wid 35 video recorder #magnet|see
ochładzać 25 to cool; (się) to get colder =ochłodzić
jedn|-o-|myśl|-ny 0 unanimous <myśl ~CMP:compound #one||thought
nie-|u-|czc|-iw|-ość 7 dishonesty <nieuczciwy ~SFX:osc
lutnia 37 lute
remedium 65 remedy (for: na) (bookish)
z-|mądrz|-eć 83 to grow wiser, to see sense <mądrzeć =mądrzeć ~VRB:eć #done|wise|become
za-|jąknąć 72 (się) to stammer, to stumble over a word <jąkać #(faded)
do-|praw|-ić 183 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
do-|patr|-ywać 504 (się) to see, to suspect (something in something: GEN w) <dopatrzyć =dopatrzyć ~ASP:ipf
wy-|nurz|-ać 23 to bring to the surface; (się) to surface, to emerge (from: z) <wynurzyć =wynurzyć ~ASP:ipf #out|dive|(verb)
s-|prężać 66 to compress; (się) to make an effort (informal) <sprężyć =sprężyć ~ASP:ipf
przy-|tak|-iwać 221 to nod, to agree <przytaknąć =przytaknąć ~ASP:ipf #to|yes|keep …ing
żonglować 102 to juggle
o-|patr|-ywać 127 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 88 to dislocate (a joint)
o-|czyt|-any 0 well-read <czytać ~PART:ny #thoroughly|read
wrzeciono 14 spindle
roz-|dwo|-ić 152 to split in two; (się) to split, to fork <dwoje =rozdwajać #apart|two|(verb)
szelest 86 rustle
skinąć 185 to nod, beckon
z-|irytować 59 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
po-|klepać 393 to pat <klepać =klepać ~ASP:pf
bełkot|-ać 326 to gabble, slur <bełkot #|(verb)
sław|-ić 169 to praise, to glorify <sława #|(verb)
jedyn|-acz|-ka 1 only child (a girl) <jedynak ~SFX:fem
prys|-nąć 1004 to splash; to vanish, to burst; to scarper (informal) <pryskać =pryskać ~VRB:once #splash|once
na-|prac|-ować 62 (się) to work very hard, to have worked hard <pracować #one’s fill
Island|-czyk 16 Icelander <Islandia ~SFX:inhab
mejl 145 e-mail
za-|rywać 32 (noc) to stay up (all night); (do kogoś) to chat up (informal) <zarwać =zarwać ~ASP:ipf
zachłanny 8 greedy, grasping
za-|rast|-ać 66 to become overgrown <zarosnąć =zarosnąć ~ASP:ipf #over|grow|(verb)
s-|topnieć 149 to melt away <topnieć =topnieć #done
u-|nie-|waż|-n|-iać 25 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
za-|tracać 25 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <zatracić =zatracić ~ASP:ipf
wy-|leźć 627 to climb out, crawl out (informal) <leźć =wyłazić #out
wz-|niec|-ać 25 to start (a fire), to stir up <wzniecić =wzniecić ~ASP:ipf #up|kindle|keep …ing
od-|holować 10 to tow away <holować =odholowywać #away
prze-|męcz|-ać 22 to overtire, to strain; (się) to overdo it, to get overtired <przemęczyć =przemęczyć ~ASP:ipf #||keep …ing
za-|płonąć 222 to burst into flames; to light up <płonąć #starting
kum 68 godfather of one’s child; crony
nie-|realist|-yczny 0 unrealistic <realistyczny ~ADJ:neg
wy-|rzekać 25 to complain bitterly (about: na); (się) to renounce, to give up, to disown (GEN) <wyrzec =wyrzec ~ASP:ipf
płodz|-ić 973 to father, to beget <płód =spłodzić #|(verb)
pływ 3 tide (mostly plural) <płynąć
nagminny 0 widespread, constant (of something bad)
nie-|łaska 24 disfavour, disgrace <łaska ~ADJ:neg
randk|-ować 99 to date, to go on dates <randka ~VRB:ować
bled|-nąć 662 to turn pale; to fade <blady =zblednąć #pale|become
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
odurzyć 15 to intoxicate, to drug =odurzać
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
tward|-nieć 261 to harden, to become hard <twardy =stwardnieć ~VRB:eć #hard|become
ob-|jaśn|-ić 41 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
bez-|kryt|-yczny 0 uncritical <krytyczny ~INTL:yczny #without|criticise
od-|śnież|-ać 32 to clear of snow <odśnieżyć =odśnieżyć ~ASP:ipf #||keep …ing
ślep|-iec 107 blind man (bookish; the neutral word is niewidomy) <ślepy #blind|one who
poskromić 40 to tame =poskramiać
za-|kwater|-ować 10 to accommodate, put up <kwaterować =kwaterować #to a place
burczeć 377 to rumble; to grumble =burknąć
po-|spiesz|-ny 0 fast (of a train); hurried <pospieszyć ~ADJ:ny #(faded)|hurry
w-|po|-ić 152 to instil <poić =wpajać
gust|-ować 94 to have a liking (for: w) <gust ~VRB:ować
z-|szy|-wać 47 to sew up, to stitch; to staple <zszyć =zszyć ~ASP:ipf #together|sew|keep …ing
roz-|trząsać 76 to go over and over (a question) <trząść
u-|prząt|-nąć 88 to clear away, to tidy up =uprzątać #away|tidy|(verb)
nie-|po-|woł|-any 0 unauthorised <powołać ~ADJ:neg #not|done|call|…-ed
zażarty 46 fierce
fig|-owy 0 fig <figa ~ADJ:owy
nie-|rzetelny 0 unreliable <rzetelny ~ADJ:neg
Szwed|-ka 1 Swede (woman) <Szwed ~SFX:fem
ciemn|-o-|niebieski 6 dark blue <niebieski ~CMP:compound #dark||blue
u-|siedzieć 562 to sit still <siedzieć #managing it|sit
u-|brudz|-ić 60 to make dirty; (się) to get dirty <brudzić =brudzić ~ASP:pf
galop|-ować 126 to gallop <galop ~VRB:ować
u-|gośc|-ić 106 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 1180 to derive; (się) to come (from: z) <wieść =wywodzić #out
kopulacja 2 copulation (formal)
ohyda 33 something disgusting, abomination
oszust|-ka 1 cheat, swindler (a woman) <oszust ~SFX:fem
prze-|czes|-ywać 198 to comb; to search thoroughly <przeczesać =przeczesać ~ASP:ipf
grzęda 33 perch (for hens); vegetable bed
zoologia 2 zoology
szarlatan 53 charlatan, quack
pustoszyć 98 to lay waste <pusty =spustoszyć
skąp|-iec 107 miser <skąpy ~SFX:agent
za-|kwitać 66 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 241 to reply (literary) <rzec #back
nie-|za-|męż|-ny 0 unmarried (of a woman) <zamężny ~ADJ:neg
druzgocący 17 crushing, devastating
pięcio-|lat|-ek 148 five-year-old <lato #five|year|one who
synchronizować 12 to synchronise =zsynchronizować
pstrykać 25 to click, to snap, to flick =pstryknąć
po-|dziel|-ny 0 divisible <podzielić ~ADJ:alny
star|-o-|mod|-ny 0 old-fashioned <moda ~CMP:compound #old||fashion
od-|w-|zor|-owywać 110 to reproduce, to copy; to map <odwzorować =odwzorować ~ASP:ipf #after a model|up|look|keep …ing
roz-|mow|-ny 8 talkative <rozmowa ~ADJ:ny
psota 21 prank, mischief
beczeć 377 to bleat; to blubber (informal)
szurnięty 46 nuts, crazy (informal)
poli-|gam|-ia 2 polygamy #many|marriage|(noun)
fotogeniczny 0 photogenic
u-|po-|zor|-ować 10 to stage, to fake <pozorować #done
wy-|płukać 614 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg #not|notice|-able
u-|po-|wszech|-nić 41 to spread, to make widely known; (się) to become common <powszechny =upowszechniać #make|over|all|make
pięcio-|osob|-owy 0 for five, of five (people) <osoba ~ADJ:owy #five|person
pożywny 8 nutritious
nie-|zadowal|-ający 17 unsatisfactory <zadowalać ~PART:acy
wielo-|branż|-owy 0 multi-trade; general (store) <branża ~ADJ:owy #many|trade
konfrontować 63 to confront, to compare =skonfrontować
na-|męcz|-yć 64 (się) to go to a lot of trouble, to toil <męczyć #one’s fill
ortodonta 939 orthodontist
poza-|grob|-owy 0 beyond the grave (życie pozagrobowe: life after death) <grób ~ADJ:owy #beyond|grave
zadość|uczyn|-ić 269 to make amends; to satisfy, to meet (a request, a demand) (bookish) <uczynić #enough|do
rozwiewać 92 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) =rozwiać
siemię 257 seed (flax, hemp)
prze-|kląć 452 to curse <kląć =przeklinać #(faded)
od-|siedz|-ieć 574 to serve (a sentence) <siedzieć =odsiadywać #the full time|sit|(verb)
nad-|stawić 150 to hold out; (uszu) to prick up (one’s ears) <stawić =nadstawiać #(faded)
kijanka 1 tadpole
roz-|głasz|-ać 47 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf #||keep …ing
staran|-n|-ość 7 care, diligence <staranny ~SFX:osc
wy-|dłubać 131 to pick out, to gouge out <dłubać =wydłubywać
samo-|zachow|-awczy 17 self-preservation (instinct) <zachować #self|keep|(adjective)
z-|nie-|chęc|-ony 19 discouraged <zniechęcić ~PART:ny
nie-|w-|raż|-liwy 0 insensitive (to: na) <wrażliwy ~ADJ:neg
u-|klęknąć 1121 to kneel down <klęknąć =klękać #done
przy-|czaić 1017 (się) to lie in wait <czaić #close
wymazywać 127 to erase, rub out =wymazać
roz-|wesel|-ić 396 to cheer up; (się) to cheer up <weselić =rozweselać #make
kursor 42 cursor
wy-|pracow|-ywać 127 to work out, to develop <wypracować =wypracować ~ASP:ipf
za-|barykad|-ować 59 to barricade <barykadować =barykadować #shut
z-|doł|-ować 59 to get (somebody) down (informal) <dołować =dołować #done
z-|niż|-yć 109 to lower; (się) to come lower; to stoop (to: do) <niski =zniżać ~VRB:ić #down|low
prze-|ścigać 92 to outstrip, to outrun <prześcignąć =prześcignąć ~ASP:ipf
za-|mgl|-ony 19 misty, hazy <mgła ~PART:ny #over|fog
statystyk 16 statistician <statystyka
makulatura 28 waste paper
serw 3 serve (in tennis) <serwować
dwunasto|let|-ni 58 twelve-year-old, twelve-year <dwanaście ~CMP:number #twelve|year
za-|hacz|-ać 23 to catch (on: o); to drop in (at: o) <zahaczyć =zahaczyć ~ASP:ipf #||keep …ing
prze-|żuwać 25 to chew; to ruminate <przeżuć =przeżuć ~ASP:ipf
rekonstruować 63 to reconstruct =zrekonstruować
po-|roni|-ony 19 hopeless, absurd (an idea) (informal) <poronić ~PART:ny
bejsbol|-owy 0 baseball <bejsbol ~ADJ:owy
bieg|-acz|-ka 1 runner (woman) <biegacz ~SFX:fem
akupunktura 28 acupuncture
nie-|zamieszk|-any 0 uninhabited <zamieszkać ~ADJ:neg #not|inhabit|…-ed
kłak 18 tuft (of hair, of fur)
kapować 99 to get it, understand; to inform (on) (slang)
dosadny 8 blunt, forceful (of words)
wnuczę 156 grandchild <wnuk
żłób 256 manger, crib (for feeding cattle)
nie-|przyjaciel|-ski 6 enemy <nieprzyjaciel ~ADJ:ski
bankrut|-ować 135 to go bankrupt <bankrut =zbankrutować ~VRB:ować
u-|wiąz|-ać 626 to tie up, to tether <wiązać =uwiązywać #done
wy-|tresować 59 to train (an animal) <tresować =tresować #done
przy-|mus|-ić 124 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
nie-|wskaz|-any 0 not advisable <wskazać ~ADJ:neg #not|recommend, point|…-ed
s-|kompresować 59 to compress <kompresować =kompresować ~ASP:pf
jaśn|-ieć 341 to shine; to grow light <jasny ~VRB:eć #bright|become
ponad-|przeciętn|-y 0 above average <przeciętny #above|average
intonacja 2 intonation
u-|sad|-owić 194 (się) to settle down (in a seat) #(faded)|seat
u-|lecz|-alny 0 curable <uleczyć ~ADJ:alny
do-|ciskać 47 to press down, to tighten <docisnąć =docisnąć ~ASP:ipf
golf|-ista 36 golfer <golf ~INTL:ista
za-|piekać 636 to bake (a casserole); to brown in the oven <zapiec =zapiec ~ASP:ipf
potrącać 302 to jostle; to deduct =potrącić
przepełniać 22 to overfill =przepełnić
prze-|twór|-nia 37 processing plant (przetwórnia owoców) <przetworzyć ~SFX:place #over again|create|place for
salmonella 2 salmonella
robacz|-k|-owy 0 (wyrostek robaczkowy) appendix <robaczek ~ADJ:owy
z-|mroz|-ić 1232 to chill, freeze (something) <mrozić =mrozić #done
prze-|gryźć 451 to bite through; to have a bite to eat <gryźć =przegryzać #through
nie-|szczęś|-nik 16 poor wretch <nieszczęście ~SFX:nik
od-|malować 10 to repaint; (się) to show (on somebody’s face: na) <malować #again
mak|-owiec 108 poppy-seed cake <mak #|thing
za-|świadcz|-yć 109 to testify, certify <świadczyć =zaświadczać #done
do-|patrzyć 505 to see to, to make sure (GEN); (się) to notice, to detect (GEN) <patrzyć =dopatrywać #to the end
z-|grzesz|-yć 64 to sin <grzeszyć =grzeszyć #done
o-|ciepl|-ić 229 to warm; to insulate; (się) to get warmer <ciepły =ocieplać ~VRB:ić #make
kompensować 12 to make up for, to compensate =skompensować
żagl|-ówka 1 sailing boat <żagiel ~SFX:owka #sail|the … one
za-|praw|-ić 183 to season; to train, to harden =zaprawiać #(faded)|right|(verb)
prze-|wod|-nicz|-ka 1 guide (a woman) <przewodnik ~SFX:fem
lit|-ować 102 (się) to take pity (on: nad) =zlitować #pity|(verb)
roz-|kochać 38 to make (somebody) fall in love; (się) to fall in love (with: w) <kochać #starting
kalmar 128 squid
marn|-ość 7 vanity, worthlessness <marny ~SFX:osc
s-|prać 615 to wash out (a stain); to thrash (informal); (się) to come out, to fade (in the wash) <prać #off
w-|szczepiać 47 to implant; to instil <wszczepić =wszczepić ~ASP:ipf #into|graft
na-|krzyczeć 270 to shout (at: na) <krzyczeć #onto
prze-|móc 506 to overcome; (się) to bring oneself (to do something) <móc =przemagać #over
nie-|dba|-l|-stwo 14 negligence, carelessness <niedbały ~SFX:stwo #not|take care|(adjective)
w-|nerw|-iać 22 to get on (someone’s) nerves (informal) <wnerwić =wnerwić ~ASP:ipf #||keep …ing
dys-|kredyt|-ować 102 to discredit =zdyskredytować #not|credit
z-|nie-|cierp|-liw|-ić 40 to try (somebody’s) patience; (się) to grow impatient <niecierpliwić =niecierpliwić #done
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
myśl|-nik 18 dash <myśl ~SFX:nik #thought
chłonąć 689 to absorb, to soak up =wchłonąć
u-|tkać 38 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 15 to wrinkle, crease <marszczyć =marszczyć #done
u-|syp|-ać 131 to heap up (a mound); to pour a little off (something dry) <sypać =usypywać #into shape
przy-|szyć 101 to sew on <szyć =przyszywać #onto
upuszczać 25 to drop, let fall =upuścić
bruk|-ować 70 to pave <bruk =wybrukować ~VRB:ować
pasierbica 27 stepdaughter
za-|rosnąć 463 to become overgrown <rosnąć =zarastać #over
alpaka 24 alpaca
podziewać 22 (się) to get to, to be (where?) <podziać =podziać
utykać 25 to limp
z-|mięk|-nąć 141 to soften, to go soft <mięknąć =mięknąć ~ASP:pf
moc|-arz 31 strongman <moc ~SFX:arz
rdz|-ewieć 261 to rust <rdza =zardzewieć #rust|(verb)
od-|gryźć 428 to bite off; (się) to hit back, to answer back <gryźć =odgryzać #off
osteoporoza 5 osteoporosis
w-|czuwać 32 (się) to put oneself (in somebody’s place, a role: w) <wczuć =wczuć ~ASP:ipf
biel|-ić 477 to whiten, to whitewash <biały ~VRB:ić
skocz|-ny 8 lively (music) <skok ~ADJ:ny
zaręczać 22 to vouch; (się) to get engaged =zaręczyć
po-|ślub|-iać 92 to marry, to wed <poślubić =poślubić ~ASP:ipf #||keep …ing
bruksel|-ka 1 Brussels sprouts <Bruksela ~SFX:owka #Brussels|thing
cał|-o-|dzien|-ny 0 all-day <dzień ~CMP:compound #whole||day
szkic|-ownik 18 sketchbook <szkic ~SFX:nik
u-|rozmaic|-ać 1128 to vary, to liven up <urozmaicić =urozmaicić ~ASP:ipf #||keep …ing
desperat 34 desperate person
pobieżny 8 cursory, superficial
jarzyn|-owy 0 vegetable <jarzyna ~ADJ:owy
pysk|-aty 46 lippy, cheeky (informal) <pysk #muzzle|with a …
prze-|kierow|-ywać 127 to redirect <przekierować =przekierować ~ASP:ipf
wyboisty 78 bumpy, potholed
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
trzynasto|let|-ni 58 thirteen-year-old <trzynaście ~CMP:number #thirteen|year
przeciw-|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~NPFX:degree #|rain|(adjective)
futrz|-ak 55 furry animal (informal) <futro #fur|one with …
porzekadło 115 saying
błyskać 80 to flash =błysnąć
ścielić 475 to make (a bed) =pościelić
bociek 670 stork (informal) <bocian
za-|les|-ić 1192 to afforest <las =zalesiać #full|forest|(verb)
roz-|mieszczać 47 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
prze-|świetl|-ić 229 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
z-|drętwia|-ły 50 numb <zdrętwieć #||…-ed
o-|pak|-ować 10 to wrap up <pakować #all around
pagoda 114 pagoda
z-|magazyn|-ować 10 to store <magazynować =magazynować #done
kobyła 125 mare
chiń|-szcz|-yzna 113 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 0 eloquent
za-|drżeć 1187 to tremble, to shudder <drżeć =drżeć ~ASP:pf
roz-|łoż|-ysty 130 spreading (of a tree) <rozłożyć #apart|lay|(adjective)
z-|mrużyć 15 to screw up (one’s eyes) <mrużyć =mrużyć #done
koł|-acz 56 round cake for feast days <koło ~SFX:tool
za-|kręt|-ka 1 screw cap <zakręcić ~NOM:ek
z-|równ|-ywać 198 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 32 to be fussy (informal) <brzydzić
semestr|-alny 0 term, semester <semestr ~INTL:alny
za-|korzen|-ić 122 (się) to take root <korzeń =zakorzeniać #make||(verb)
dziob|-ak 55 platypus <dziób #beak|one with …
prze-|mocz|-yć 15 to soak through <moczyć #through
zaokrąglać 25 to round (up, down); to round off <zaokrąglić =zaokrąglić
s-|po-|żyw|-cz|-ak 18 corner shop, grocer’s (informal) <spożywczy #||||thing
werwa 5 verve
zbawiać 32 to save, to redeem <zbawić =zbawić
chojrak 214 tough guy, show-off (informal)
u-|rzecz|-ywistn|-iać 23 to make real, to put into effect <urzeczywistnić =urzeczywistnić ~ASP:ipf #make|thing|(adjective)|keep …ing
szczotk|-ować 99 to brush <szczotka =wyszczotkować ~VRB:ować
wiater|-ek 29 light breeze <wiatr ~DIM:m
użycz|-ać 23 to lend, to let use (somebody something: DAT GEN) <użyczyć =użyczyć ~ASP:ipf #use|keep …ing
przełykać 25 to swallow =przełknąć
nie-|zapomin|-aj|-ka 1 forget-me-not (a flower) <zapominać ~NOM:ek #not|forget
mleć 886 to grind, to mince (in everyday speech often mielić) =zemleć
do-|noś|-ny 8 loud, resounding <donosić ~ADJ:ny #as far as|carry
schizofren|-ik 16 schizophrenic <schizofrenia #|one who
trudz|-ić 521 to trouble (bookish); (się) to take the trouble (bookish) <trud #|(verb)
z-|grup|-ować 10 to group, bring together <grupować =grupować #together
śniady 343 swarthy
s-|kulić 164 to hunch; (się) to huddle, to curl up <kulić =kulić #together
po-|szperać 51 to rummage, to dig around <szperać #a while
za-|grzać 193 to warm up; (się) to get warm <grzać =zagrzewać #done
bez-|trosk|-a 24 carefree mood <troska #without|care
o-|ciągać 32 (się) to dawdle, to drag one’s feet (over: z) <ciągnąć #(faded)
czuj|-ka 1 detector (of smoke, gas, movement) <czujny #alert|thing
ob-|gryzać 32 to gnaw, bite (one’s nails) <obgryźć =obgryźć ~ASP:ipf #all around|bite
przy-|chyl|-ać 92 to tilt towards; (się) to agree, to be inclined to agree (to: do) <przychylić =przychylić ~ASP:ipf #||keep …ing
roz-|pamięt|-ywać 198 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
hydrant 9 fire hydrant
na-|słuch|-iwać 354 to listen out (for: GEN) <słuchać #(faded)|listen
s-|tulić 174 (pysk) to shut (one’s trap) (rude) <tulić #together
u-|męcz|-yć 111 to wear out, to torment; (się) to wear oneself out <męczyć #done
dach|-ować 99 to overturn (of a car) <dach ~VRB:ować
gaz|-ować 70 to carbonate (a drink); to gas <gaz ~VRB:ować
turkus 3 turquoise
płaszcz|-yć 338 to flatten; (się) to grovel, to suck up (to: przed) <płaski =spłaszczyć ~VRB:ić
kręg|-owiec 349 vertebrate <kręg #vertebra|the … one
za-|dręczać 32 to torment, plague <dręczyć #to death
Szopen 215 Chopin (an older Polish spelling; most people write Chopin)
wy-|egzekwować 90 to enforce <egzekwować =egzekwować ~ASP:pf
po-|różn|-ić 41 to set at odds; (się) to fall out <różnić #make
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 119 to fly in <latać =wlecieć ~ASP:ipf #in
kseno-|fob 53 xenophobe <ksenofobia #foreign|fear
stukni|-ęty 46 crazy, nuts (informal) <stuknąć ~PART:ny
za-|walać 32 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
Algier|-czyk 16 Algerian <Algieria ~SFX:inhab #Algeria
gekon 71 gecko
po-|mniej|-sz|-ać 47 to reduce, to make smaller; to belittle <pomniejszyć =pomniejszyć ~ASP:ipf #|||keep …ing
na-|patrz|-eć 270 (się) to look one’s fill (at: na) <patrzeć #one’s fill
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
pobłażać 32 to indulge, to be lenient with
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 75 to drill (a hole) <wiercić =wiercić #out
czworo-|noż|-ny 0 four-legged <noga ~ADJ:ny #four|leg
agitator 26 agitator
o-|budować 10 to enclose, to build a casing around <budować #around
tokij|-ski 6 Tokyo, of Tokyo <Tokio ~ADJ:ski
po-|brudz|-ić 274 to make dirty, soil; (się) to get dirty <brudzić =brudzić #done
za-|absorbować 10 to absorb <absorbować =absorbować #done
na-|pomp|-ować 10 to pump up, to inflate <pompować =pompować #full
przy-|piln|-ować 90 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
po-|segregować 59 to sort (rubbish, papers) <segregować =segregować ~ASP:pf
Korean|-ka 1 Korean (woman) <Koreańczyk ~SFX:fem
jedn|-ać 22 to reconcile; to win over <jeden =pojednać #|(verb)
snob 213 snob
natarczywy 49 pushy, insistent
trwonić 1107 to squander =roztrwonić
poturbować 59 to rough up
pływ|-acz|-ka 1 swimmer (a woman) <pływak ~SFX:fem
pajęcz|-ak 55 arachnid <pająk #|thing
wiosł|-ować 102 to row, to paddle <wiosło ~VRB:ować
semafor 42 railway signal
ospały 50 drowsy, sluggish
wycieńczyć 15 to exhaust, to emaciate
wkradać 22 (się) to creep in =wkraść
po-|śpiesz|-ny 0 fast (of a train); hurried <pośpiech ~ADJ:ny
falsyfikat 9 forgery, fake
z-|szyw|-acz 56 stapler <zszywać ~SFX:tool
s-|policzk|-ować 10 to slap in the face <policzkować =policzkować #done|cheek
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
roz-|drażni|-ony 19 irritated <rozdrażnić ~PART:ny
pseudo-|nauk|-a 24 pseudoscience <nauka #sham|science
z-|gryźć 451 to bite through, to crack (a nut) <gryźć #done
s-|po-|żyć 101 to consume, to eat (formal) <żyć =spożywać #done|(faded)
wy-|ławiać 76 to fish out <wyłowić =wyłowić ~ASP:ipf
giąć 762 to bend =zgiąć
suseł 1072 ground squirrel (spać jak suseł: to sleep like a log)
Kanadyj|-ka 1 Canadian (woman) <Kanadyjczyk ~SFX:fem
wpędzać 25 to drive somebody (into debt, despair: w) =wpędzić
u-|ogól|-n|-iać 23 to generalise <uogólnić =uogólnić ~ASP:ipf #|||keep …ing
za-|głodz|-ić 246 to starve (to death) <głodzić =głodzić #to death
prze-|ludn|-iony 19 overpopulated <lud #too much|people
za-|trzas|-nąć 188 to slam shut; (się) to slam shut; to lock oneself in, out <trzasnąć =zatrzaskiwać #shut
nad-|stawiać 32 to hold out; (uszu) to prick up (one’s ears) <nadstawić =nadstawić ~ASP:ipf
komis 3 second-hand shop
wz-|broni|-ony 19 forbidden (on signs) <wzbronić ~PART:ny
chłod|-nik 18 cold soup (often with beetroot) <chłodny ~SFX:nik
za-|nurk|-ować 62 to dive <nurkować =nurkować #starting
konwertować 12 to convert (a file) =przekonwertować
spowić 438 to shroud, to swathe (literary) =spowijać
wy-|dych|-ać 302 to breathe out, to exhale <dychać #out|breathe|(verb)
wskrzeszać 25 to bring back to life =wskrzesić
serwis|-ant 34 service technician <serwis #|one who
z-|nie-|kształc|-ać 11 to distort, to deform <zniekształcić =zniekształcić ~ASP:ipf #make|not|shape|(verb)
s-|plunąć 185 to spit <plunąć #(faded)
skunks 71 skunk
od-|ruch|-owy 0 reflex, instinctive <odruch ~ADJ:owy
prząść 1006 to spin (thread)
roztropny 8 prudent, sensible
Norweż|-ka 1 Norwegian (woman) <Norweg ~SFX:fem
koledż 74 college
roz-|lec 350 (się) to ring out, to be heard (of a sound) =rozlegać #outwards|lie
roze-|zna|-ć 38 (się) to get one’s bearings (in: w) <znać #apart
dziewięcioro 219 nine (children, or a mixed group) <dziewięć
wy-|sikać 51 (się) to have a pee (informal) <sikać #done
gawędzić 521 to chat
wy-|klu|-wać 80 (się) to hatch <wykluć =wykluć ~ASP:ipf #out|peck|keep …ing
prze-|milczać 47 to pass over in silence, to keep quiet about <przemilczeć =przemilczeć ~ASP:ipf
za-|rumien|-ić 280 (się) to blush; to brown (of food) <rumienić =rumienić #done
praw|-o-|stron|-ny 0 right-hand, on the right <strona ~CMP:compound #right||side
apodyktyczny 0 domineering
z-|bocz|-yć 15 to turn off, to stray (from: z) <bok =zbaczać #off|side|(verb)
przygnębiać 80 to depress =przygnębić
s-|tęsknić 457 (się) to miss (somebody) badly (za: INS) <tęsknić #done
trój|-a 460 a three at school, a C (informal) <trzy #three|(noun)
papuż|-ka 1 budgie, little parrot <papuga ~DIM:fn
rozpakowywać 436 to unpack, unwrap; (się) to unpack (one’s things) =rozpakować
roz-|gwiazd|-a 409 starfish <gwiazda #outwards|star
wy-|piekać 76 to bake (bread, cakes) <wypiec =wypiec ~ASP:ipf
powieści|-o-|pisarz 31 novelist <powieść ~CMP:compound #novel||writer
obskurny 8 shabby, squalid
rozpostrzeć 604 to spread out (bookish) =rozpościerać
lod|-o-|łam|-acz 56 icebreaker (a ship) <lód ~CMP:compound #ice||break|thing that
głupi|-eć 136 to grow stupid, to lose one’s wits <głupi =zgłupieć ~VRB:eć #stupid|become
roz-|rzedz|-ić 60 to dilute, to thin <rzadki =rozrzedzać ~VRB:ić #apart|thin
przy-|musz|-ać 76 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf #||keep …ing
komercja 2 commercialism
po-|instruować 59 to instruct <instruować =instruować ~ASP:pf
szperać 25 to rummage, to dig around
spłukiwać 1058 to rinse off, flush =spłukać
nie-|cierp|-liw|-ić 292 to try (somebody’s) patience; (się) to grow impatient <niecierpliwy =zniecierpliwić ~VRB:ić
portmonetka 1 purse (for coins)
za-|czar|-ować 59 to put under a spell, to bewitch <czarować #(faded)
u-|malować 59 to make up (a face); (się) to put on make-up <malować #done
za-|gr|-ywać 25 to serve (in volleyball); to play (a card) <zagrać #starting|play
wy-|pytać 51 to question (about: o) <pytać =wypytywać #out
po-|macać 51 to feel, to touch (with the hands) <macać #done
rentow|-ny 8 profitable ~ADJ:ny #yield a profit
sześć|-dziesiąt|-ka 1 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
do-|cisnąć 188 to press down, to tighten <cisnąć =dociskać #to the end
cich|-nąć 333 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
dewastować 260 to vandalise, to wreck =zdewastować
ujadać 32 to yap, to bark
jagnię 156 lamb (the animal)
tłocz|-ny 8 crowded <tłok ~ADJ:ny
z-|bacz|-ać 25 to turn off, to stray (from: z) <zboczyć =zboczyć ~ASP:ipf #off|side|(verb)
mandaryński 6 Mandarin
kieszon|-k|-owiec 107 pickpocket <kieszonka ~SFX:agent
przy-|gan|-iać 22 (komuś) to find fault with (old-fashioned) #(faded)|rebuke|keep …ing
u-|podobać 123 (upodobać sobie) to take a liking to <podobać #(faded)
u-|miejsc|-awiać 47 to place, to locate <umiejscowić =umiejscowić ~ASP:ipf #(faded)|place|keep …ing
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
w-|tulić 164 to nestle (one’s face into: w); (się) to nestle, to snuggle (into: w) <tulić =wtulać #into
duszny 8 stuffy, close
nad-|gorliw|-y 0 overzealous <gorliwy #over|zealous
u-|knuć 101 to hatch (a plot) <knuć =knuć #done
u-|baw|-ić 150 to amuse (greatly); (się) to have a good laugh <bawić #done
po-|spacer|-ować 62 to go for a stroll <spacerować #a while
u-|nie-|win|-n|-iać 80 to acquit, to clear <uniewinnić =uniewinnić ~ASP:ipf #make|not|guilt||keep …ing
o-|słup|-ieć 149 to be dumbfounded <słup #done||(verb)
u-|twardz|-ać 76 to harden, to make hard <utwardzić =utwardzić ~ASP:ipf #||keep …ing
niedo-|wag|-a 61 underweight, being too light <waga ~NPFX:degree #not enough|weight|(noun)
na-|o-|gląd|-ać 51 (się) to have watched, to have seen a lot (of: GEN) <oglądać #one’s fill
gnieść 770 to crumple; to knead =pognieść
żer 30 feeding, food (of wild animals)
roz-|tapi|-ać 32 to melt; (się) to melt away <roztopić =roztopić ~ASP:ipf #apart|melt|(verb)
kursywa 5 italics
na-|wilż|-yć 15 to moisturise, to humidify =nawilżać #full|moist|(verb)
wielo|stron|-ny 0 many-sided; multilateral <strona ~CMP:compound #many|side
nie-|roze-|rw|-alny 0 inseparable #not|apart|tear|-able
obój 120 oboe
piwonia 2 peony
degradować 260 to demote; to degrade =zdegradować
panicz|-ny 0 panic, panicky <panika ~ADJ:ny #panic
za-|ginać 25 to bend, to fold <zagiąć =zagiąć ~ASP:ipf
materialist|-yczny 0 materialistic <materialista ~INTL:yczny
po-|plam|-ić 183 to stain <plamić =plamić #all over
asertywny 0 assertive
na-|giąć 896 to bend (the rules) <giąć =naginać #(faded)
dyszeć 144 to pant
od-|chudz|-ić 60 to slim down; (się) to slim, to lose weight <chudy =odchudzać ~VRB:ić #make
nastroić 152 to tune; to put in a mood =nastrajać
u-|sychać 66 to wither <uschnąć =uschnąć ~ASP:ipf
forem|-ka 1 (biscuit) cutter, little mould <forma ~DIM:fn
za-|prze-|stawać 637 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
niedo-|żyw|-iony 19 undernourished <żywić #not enough|feed|…-ed
żałość 7 sorrow, grief
łasy 0 greedy, partial (to: na)
od-|wlec 932 to put off, to delay; (się) to be delayed <wlec =odwlekać #off
prze-|obraż|-ać 25 to transform; (się) to change (into: w) <przeobrazić =przeobrazić ~ASP:ipf #over again|shape|keep …ing
powidła 587 plum butter, thick plum jam
kąsać 32 to bite =ukąsić
dobr|-o-|dusz|-ny 0 good-natured <dusza ~CMP:compound #good||soul
z-|głupi|-eć 83 to lose one’s wits, to be baffled <głupieć =głupieć ~VRB:eć #done|stupid|become
wy-|wi|-jać 25 (czymś) to wave about, to swing; to turn (inside out) <wywinąć =wywinąć ~ASP:ipf #out|wind|keep …ing
nadwyrężyć 15 to strain, to overtax =nadwyrężać
po-|ręcz|-ny 8 handy <ręka ~ADJ:ny #(faded)|hand
wy-|męcz|-yć 111 to tire out <męczyć
grząd|-ka 1 flower bed, vegetable bed <grzęda #bed|little
za-|taj|-ać 25 to conceal, to withhold <zataić =zataić ~ASP:ipf #(faded)|secret|(verb)
roz-|zł|-ośc|-ić 355 to make angry; (się) to get angry <złościć =złościć #starting
oferma 5 loser, clumsy person (informal)
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|o-|stroż|-ny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 101 to pierce <kłuć #through
oślepi|-ający 17 blinding, dazzling <oślepiać ~PART:acy
mżawka 1 drizzle
niebiesk|-o-|ok|-i 6 blue-eyed <oko ~CMP:compound #blue||eye
dociec 241 to find out, to get to the bottom of (bookish) =dociekać
u-|żądlić 1132 to sting <żądlić =żądlić #done
niezdara 28 clumsy person
prze-|świetl|-ać 76 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf #||keep …ing
za-|błądz|-ić 202 to lose one’s way <błądzić =błądzić #(faded)
cukrz|-yk 16 diabetic <cukrzyca #sugar|one who
ganić 403 to scold, to rebuke =zganić
poduszk|-owiec 108 hovercraft <poduszka #cushion|the … one
tornister 212 satchel
czaszk|-owy 0 cranial, of the skull <czaszka ~ADJ:owy
u-|patrzyć 111 (sobie) to set one’s sights on <patrzyć =upatrywać #(faded)
wy-|leg|-iwać 354 (się) to lie about, to lounge (in bed) <leżeć #to the end|lie|keep …ing
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
elektronik 16 electronics engineer
po-|fatygować 62 (się) to take the trouble (to come, to go) <fatygować =fatygować #done
wielgachny 0 whopping (informal) <wielki
uśmierzyć 109 to relieve (pain), to quell =uśmierzać
po-|szybować 62 to soar <szybować #off
opleść 311 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
wy-|słow|-ić 634 (się) to express oneself, to find the words <słowo =wysławiać #out||(verb)
przy-|słon|-ić 1018 to cover partly, to obscure =przysłaniać #a little|cover|(verb)
dźgać 25 to stab, jab =dźgnąć
winszować 94 to congratulate (old-fashioned)
cykoria 2 chicory
za-|negować 10 to deny, to negate <negować =negować #done
łkać 25 to sob
wy-|najd|-ować 266 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
Londyń|-czyk 16 Londoner <Londyn ~SFX:inhab
za-|chmurz|-ony 19 overcast, cloudy <zachmurzyć ~PART:ny
prze-|czesać 1007 to comb; to search thoroughly <czesać =przeczesywać #through
ortodont|-yczny 0 orthodontic <ortodonta ~INTL:yczny
poderżnąć 88 (gardło) to slit =podrzynać
fatyga 61 trouble, bother (that somebody goes to)
z-|szyw|-ka 1 staple <zszywać ~NOM:ek
o-|bywać 22 (się) to do, to manage (without: bez) <obyć =obyć ~ASP:ipf
Laponia 39 Lapland
obrzezać 38 to circumcise
akt|-ówka 1 briefcase <akta ~SFX:owka #files|thing
płask|-o-|stop|-ie 79 flat feet <stopa ~CMP:compound #flat||foot|(noun)
beletrystyka 24 fiction (books)
szurać 32 to shuffle, to scrape =szurnąć
wysp|-iarz 31 islander <wyspa #island|one who
lokomocja 2 locomotion (środek lokomocji: means of transport)
indo-|europej|-ski 6 Indo-European <europejski ~CMP:compound #Indian|Europe|of …
wy-|doić 561 to milk <doić =doić #done
trzy-|lat|-ek 148 three-year-old <lato #three|year|one who
gimnast|-ycz|-ka 1 gymnast (a woman) <gimnastyk ~SFX:fem
wywiad|-owca 44 intelligence agent <wywiad #intelligence|one who
parano|-ik 16 paranoiac <paranoja #|one who
żwawy 49 brisk, spry
tresować 70 to train (an animal) =wytresować
osika 24 aspen
za-|areszt|-ować 59 to arrest <aresztować =aresztować #done
przy-|równ|-ywać 127 to compare, to liken (to: do) <przyrównać =przyrównać ~ASP:ipf
u-|kąsić 124 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
wyładowywać 127 to unload =wyładować
win|-iarz 31 wine-maker <wino #wine|one who
o-|cal|-ać 25 to save, rescue <ocalić =ocalić ~ASP:ipf #||keep …ing
w-|tapi|-ać 25 to melt into; (się) to blend in <wtopić =wtopić ~ASP:ipf #in|melt|(verb)
wy-|siad|-ywać 276 to sit on (eggs); to sit about <siedzieć ~ASP:ipf #to the end
ob-|żerać 22 (się) to pig out (on: INS) (crude) <obeżreć =obeżreć ~ASP:ipf
wy-|grzewać 25 (się) to bask, to warm oneself <grzać =wygrzać #to the end
u-|prać 615 to wash (clothes) <prać =prać #done
turlać 32 to roll; (się) to roll about
u-|zbrajać 47 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
z-|więd|-ły 50 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
prze-|słodz|-ić 448 to put too much sugar in <słodzić #too much
sinus 73 sine
umarzać 625 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 59 to prepare, to get ready; (się) to get (oneself) ready <szykować =szykować ~ASP:pf
jabłecz|-nik 18 apple cake <jabłko ~SFX:nik
jęknąć 77 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
roz-|leg|-ać 22 (się) to ring out, to be heard (of a sound) <rozlec =rozlec ~ASP:ipf #outwards|lie|(verb)
u-|skarż|-ać 92 (się) to complain (about: na) <skarżyć ~ASP:ipf #(faded)||keep …ing
ideal|-izować 70 to idealise <ideał ~VRB:ować
u-|lot|-n|-ić 278 (się) to evaporate, to escape (of gas); to vanish, to slip away <lotny =ulatniać ~VRB:ić #away
za-|sztylet|-ować 10 to stab to death (with a dagger) <sztylet ~VRB:ować #to death
za-|trąb|-ić 150 to blow (a trumpet); to hoot <trąbić =trąbić #starting
nie-|do-|widz|-ieć 424 to have poor eyesight <widzieć #not|to the end|see|(verb)
paplać 953 to prattle, to blab (informal)
z-|nowelizować 59 to amend (a law) <nowelizować =nowelizować ~ASP:pf
w-|pląt|-ywać 239 to entangle; (się) to get mixed up (in: w) <wplątać =wplątać ~ASP:ipf
równ|-o-|noc 93 equinox <noc ~CMP:compound #equal||night
lunąć 222 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
krztusić 834 (się) to choke, to splutter (on: INS) =zakrztusić
węszyć 342 to sniff about, to nose around =zwęszyć
roz-|żarz|-yć 111 to make glow <żar =rozżarzać #getting going||(verb)
garnąć 759 (się) to cling (to), to be drawn (to)
koci-|mięt|-ka 1 catnip <mięta #cat’s|mint|thing
s-|kalibrować 10 to calibrate <kalibrować =kalibrować ~ASP:pf
z-|mocz|-yć 15 to wet, soak <moczyć =moczyć #done
o-|głup|-ić 40 to make stupid, to dull <głupi =ogłupiać ~VRB:ić #make
szturchać 32 to poke, to nudge =szturchnąć
sójka 1 jay
roz-|tańczyć 111 (się) to get into the dancing <tańczyć #starting
Grecz|-ynka 1 Greek (woman) <Grek ~SFX:fem
grodzić 776 to fence =ogrodzić
za-|świadcz|-ać 80 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf #||keep …ing
za-|marz|-ły 50 frozen <zamarznąć ~PART:ly #over|freeze|that has …
w-|drapać 192 (się) to clamber up (onto: na) <drapać =wdrapywać #up
Belgij|-ka 1 Belgian (woman) <Belgia ~SFX:fem
nie-|sta|-ły 50 changeable, inconstant <stały ~ADJ:neg
brodzić 481 to wade
bekać 32 to burp (informal) =beknąć
pchl|-i 58 flea (pchli targ: flea market) <pchła
feminista 36 feminist (a man)
u-|aktualn|-iać 76 to update <uaktualnić =uaktualnić ~ASP:ipf #make|current|keep …ing
model|-arz 31 model maker <model ~SFX:arz
pod-|puszczać 22 to egg on, to trick (informal) <podpuścić =podpuścić ~ASP:ipf
wiwatować 126 to cheer
zrzekać 92 (się) to renounce, give up =zrzec
igloo 54 igloo
za-|tweet|-ować 62 to tweet <tweetować =tweetować ~ASP:pf
Brazylij|-ka 1 Brazilian (woman) <Brazylijczyk ~SFX:fem
za-|pal|-ony 19 keen, avid (a fan); lit, switched on <zapalić ~PART:ny
dent|-yst|-ka 1 dentist (a woman) <dentysta ~SFX:fem
o-|prysk|-iwać 354 to spray (plants) <opryskać =opryskać ~ASP:ipf
u-|lit|-ować 62 (się) to take pity (on: nad) <litować #(faded)|pity|(verb)
trącać 22 to nudge, to touch lightly =trącić
prze-|chwał|-ka 1 boast <przechwalać ~NOM:ek
kłót|-liwy 0 quarrelsome <kłócić ~ADJ:liwy
od-|pokut|-ować 90 to atone for <pokutować =pokutować ~ASP:pf
len|-ić 403 (się) to laze about <leń #|(verb)
prze-|ścignąć 77 to outstrip, to outrun <ścigać =prześcigać #past
po-|gnieść 311 to crumple <gnieść =gnieść #done
uśmierzać 66 to relieve (pain), to quell <uśmierzyć =uśmierzyć
sond|-ować 102 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 141 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
za-|gar|-niać 25 to grab, to seize; to sweep up <zagarnąć =zagarnąć ~ASP:ipf #to a place|gather|keep …ing
wosk|-ować 70 to wax <wosk =nawoskować ~VRB:ować
instynkt|-owny 0 instinctive <instynkt ~ADJ:ny
bulgotać 683 to bubble, to gurgle
za-|kłopot|-any 0 embarrassed, puzzled <zakłopotać ~PART:ny #make|trouble
baseballista 36 baseball player
nie-|o-|stroż|-n|-ość 7 carelessness <ostrożność ~ADJ:neg
za-|klin|-ować 10 to jam, to wedge; (się) to jam, to get stuck <klinować =klinować #done
waria|-cki 6 crazy, madcap <wariat ~ADJ:ski
bez-|spor|-ny 0 indisputable <sporny ~ADJ:ny #without|dispute
smykałka 1 knack (informal)
żółt|-o-|dziób 1242 greenhorn <dziób ~CMP:compound #yellow||beak
kopul|-ować 135 to copulate (formal) #copulate
za-|rw|-ać 596 (noc) to stay up (all night); (się) to collapse <rwać =zarywać #(faded)
diabetyk 16 diabetic
za-|pład|-n|-iać 76 to fertilise, to impregnate <zapłodnić =zapłodnić ~ASP:ipf #|||keep …ing
do-|wierz|-ać 92 to trust, to believe (DAT; mostly: nie dowierzać) <wierzyć ~ASP:ipf #(faded)||keep …ing
skorek 112 earwig
z-|dmuch|-nąć 272 to blow out (a candle) <dmuchnąć #off
za-|schnąć 1201 to dry up <schnąć =zasychać #done
u-|now|-o-|cześ|-n|-iać 47 to modernise <unowocześnić =unowocześnić ~ASP:ipf #|||||keep …ing
po-|krzepiać 80 to refresh, to cheer up (literary) <pokrzepić =pokrzepić ~ASP:ipf
nad-|wrażliw|-y 0 oversensitive, hypersensitive <wrażliwy #over|sensitive
pn|-iak 18 tree stump <pień #|thing
taboret 9 stool (without a back)
pod-|kusić 296 to tempt <kusić #(faded)
po-|kruszyć 111 to crumble, to crush; (się) to crumble <kruszyć =kruszyć ~ASP:pf
leźć 851 to trudge, crawl (informal)
prze-|dłuż|-acz 56 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
za-|hartować 10 to toughen, to harden; (się) to toughen oneself <hartować =hartować #done
u-|kochać 38 to love dearly (literary); to give a hug (informal) <kochać #(faded)
nie-|pociesz|-ony 19 disconsolate <pocieszyć ~ADJ:neg #not|comfort|…-ed
o-|snuć 438 to base (a story on); to shroud <snuć
kopi|-arka 1 photocopier <kopiować ~SFX:tool
we-|trz|-eć 1143 to rub in <trzeć =wcierać
pół-|wiecz|-e 100 half a century <wiek #half|century
z-|głodn|-ieć 83 to get hungry <głodnieć =głodnieć ~VRB:eć #done|hungry|become
szydeł|-ko 57 crochet hook <szydło #awl|little
przy-|długi 223 rather too long <długi #a little
po-|targać 132 to ruffle (hair); to tear to pieces <targać #all over
falafel 754 falafel
za-|śnież|-ony 19 snow-covered <zaśnieżyć ~PART:ny #over|snow|…-ed
trut|-ka 1 poison (for rats) <truć ~NOM:ek
w-|depnąć 77 to step in (something nasty) <deptać
od-|wdzięcz|-ać 92 (się) to repay, to return a kindness (to: DAT) <odwdzięczyć =odwdzięczyć ~ASP:ipf #back|thanks|keep …ing
po-|przysiąc 586 to vow, to swear <przysiąc #done
obrzydzić 60 to put (someone) off =obrzydzać
na-|ostrz|-yć 111 to sharpen <ostrzyć =ostrzyć #done
po-|trz|-eć 275 to rub <trzeć =pocierać #a little
za-|ślep|-iać 22 to blind (to the truth) <zaślepić =zaślepić ~ASP:ipf #||keep …ing
strach|-liwy 49 timid, easily scared <strach ~ADJ:liwy
tatuować 70 to tattoo =wytatuować
droż|-eć 136 to go up in price <drogi =zdrożeć ~VRB:eć
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
za-|wędrować 62 to wander, to end up (somewhere) <wędrować #to a place
roz-|drażnić 41 to irritate, to annoy <drażnić #(faded)
o-|nie-|śmiel|-ić 164 to intimidate, to make shy <nieśmiały =onieśmielać #make|not|bold
za-|męcz|-yć 111 to torment to death; to wear out <męczyć =zamęczać #to death
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
za-|triumf|-ować 62 to triumph <triumfować =triumfować #done
za-|gon 3 bed, patch (in a field) <zagonić ~NOM:zero #to a place|chase
Estoń|-czyk 16 Estonian (a man) <Estonia ~SFX:inhab
awantur|-ować 94 (się) to make a scene, to brawl <awantura ~VRB:ować
u-|lepić 183 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 197 quick
Europej|-ka 1 European (woman) <Europejczyk ~SFX:fem
po-|puścić 247 to loosen; to let up <puścić =popuszczać #a little|let go
plam|-ić 404 to stain <plama =poplamić #|(verb)
miauczeć 377 to miaow =zamiauczeć
dziergać 76 to knit, to crochet
stękać 32 to groan, to moan =stęknąć
po-|sklejać 132 to stick back together (piece by piece) <sklejać #one by one
schładzać 76 to chill, cool =schłodzić
protekcjonalny 0 patronising
bez-|czyn|-ny 0 idle, inactive <czynny ~ADJ:neg #without
po-|dept|-ać 363 to trample <deptać =deptać #all over|tread|(verb)
koł|-ować 99 to circle; to taxi (of a plane) <koło ~VRB:ować #circle, wheel
portier|-nia 37 porter’s lodge <portier ~SFX:place
traszka 1 newt
w-|ślizgnąć 77 (się) to slip in, to sneak in <ślizgać =wślizgiwać #in
wy-|taczać 47 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <wytoczyć =wytoczyć ~ASP:ipf
agrest 86 gooseberry
schlebiać 32 to flatter
wy-|lansować 10 to launch, to make popular <lansować =lansować #out
płoć 313 roach (a fish)
przy-|szy|-wać 76 to sew on <przyszyć =przyszyć ~ASP:ipf #onto|sew|keep …ing
zimn|-o-|krw|-isty 78 cold-blooded <krew ~CMP:compound #cold||blood
karcić 802 to scold, reprimand =skarcić
pod-|nóż|-ek 20 footstool <noga ~NPFX:place #under|foot|(noun)
rżeć 1034 to neigh
z-|droż|-eć 83 to go up in price <drożeć =drożeć ~ASP:pf
od-|sta|-ć 930 to stand (one’s time in a queue); (się) to settle (of a liquid) <stać #the full time
od-|tłuszcz|-ony 19 skimmed, low-fat <odtłuścić ~PART:ny #off|fat
w-|cierać 32 to rub in <wetrzeć =wetrzeć ~ASP:ipf
sekund|-ka 1 a second, a moment <sekunda ~DIM:fn
krakać 829 to caw
skin|-ienie 4 nod, beck <skinąć ~NOM:vn
widny 8 bright, well lit
za-|kradać 92 (się) to sneak in, to steal up <zakraść =zakraść ~ASP:ipf
legal|-izować 126 to legalise <legalny =zalegalizować ~VRB:ować #legal
uszczypnąć 72 to pinch <szczypać =szczypać
za-|ży|-ły 133 close, intimate (of a friendship) <zażyć ~PART:ly #(faded)|live|having …ed
liz|-nąć 855 to lick (once) <lizać =lizać ~VRB:once #lick|once
bez-|ustan|-ny 0 incessant ~ADJ:ny #without|stop
szron 3 (hoar) frost
roz-|pruć 101 to unpick, to rip open; (się) to come apart at the seams <pruć =rozpruwać #apart
instruować 70 to instruct =poinstruować
Tallinn 254 Tallinn
za-|mieść 311 to sweep up <mieść =zamiatać #all over
sam|-o-|zwan|-iec 161 impostor, pretender <zwać ~CMP:compound #self||call|one who
akwizytor 26 door-to-door salesman
przy-|właszcz|-ać 25 (przywłaszczać sobie) to help oneself to, to take unlawfully <przywłaszczyć =przywłaszczyć ~ASP:ipf #to|own|(verb)
szemrać 1080 to murmur; to grumble
wz-|gardzić 274 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|dąć 1171 to puff out, to fill (a sail) <dąć #out|blow
fajrant 9 knocking-off time (informal)
czatować 102 to lie in wait (for: na); to chat online
żur 30 sour rye soup
egzamin|-ować 70 to examine, to test (somebody) <egzamin ~VRB:ować
perfekcjonista 36 perfectionist
s-|tward|-nieć 149 to harden, to become hard <twardnieć =twardnieć #done|hard|become
roz-|wesel|-ać 80 to cheer up; (się) to cheer up <rozweselić =rozweselić ~ASP:ipf #||keep …ing
muzyk|-ować 157 to make music <muzyka ~VRB:ować
prosię 156 piglet
nad-|u-|ży|-ć 151 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
głusz|-yć 182 to muffle, to deafen <głuchy ~VRB:ić
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 83 (się) to age, grow older <starzeć =starzeć #done
pisnąć 273 to give a squeak <piszczeć =piszczeć
żółk|-nąć 1241 to turn yellow <żółty =pożółknąć ~VRB:eć #yellow|become
wy-|prasować 59 to iron <prasować =prasować ~ASP:pf
biwak|-ować 99 to camp <biwak ~VRB:ować
na-|po|-ić 561 to give a drink to, to water (animals) <poić =poić #full
Lublana 105 Ljubljana
ob-|wieszcz|-ać 23 to announce, to proclaim <obwieścić =obwieścić ~ASP:ipf #all around|news|(verb)
po-|tro|-ić 152 to treble, to triple; (się) to treble, to triple <troje #make|three|(verb)
plusk 13 splash <pluskać
tan|-ieć 136 to come down in price <tani =potanieć ~VRB:eć #cheap|become
mandolina 5 mandolin
s-|pełznąć 612 (na niczym) to come to nothing; to crawl down <pełznąć #down
za-|podziać 193 to mislay; (się) to go missing <podziać #(faded)
u-|ś-|cisk|-ać 51 to hug <ściskać #done|together|press|(verb)
wiel|-o-|znacz|-ny 0 ambiguous, with several meanings <znaczyć ~CMP:compound #many||mean
po-|woz|-ić 995 to drive (a horse-drawn carriage: INS) <wozić #(faded)
ob-|lodz|-ić 60 to cover with ice; (się) to ice over <lód #all over|ice|(verb)
rzodkiew 386 radish, daikon
włóczka 1 knitting yarn
reper|-acja 2 repair (old-fashioned) <reperować ~INTL:cja
prze-|ładow|-ywać 276 to overload; to reload <przeładować =przeładować ~ASP:ipf
roz-|gniew|-ać 132 to anger; (się) to get angry <gniewać =gniewać #starting
z-|bojkot|-ować 59 to boycott <bojkotować =bojkotować #done
prze-|konwertować 59 to convert (a file) <konwertować =konwertować #over
piknik|-owy 0 picnic <piknik ~ADJ:owy
oporządzić 202 to see to, to clean (animals, a flat)
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
o-|strzyc 944 to cut (somebody’s hair), to shear; (się) to have one’s hair cut <strzyc =strzyc #done
za-|stygnąć 358 to set (of jelly); to freeze (not move) <stygnąć =zastygać #done
roz-|trwonić 122 to squander <trwonić =trwonić ~ASP:pf
z-|bilansow|-any 0 balanced <zbilansować ~PART:ny
bez-|wład|-ny 0 limp, inert <władza ~ADJ:ny #without|power
od-|grzać 573 to heat up again <grzać =odgrzewać #again
za-|stygać 32 to set (of jelly); to freeze (not move) <zastygnąć =zastygnąć ~ASP:ipf
transformować 157 to transform
ustatkować 10 (się) to settle down
o-|władnąć 272 (kimś) to take hold of <władać #(faded)
dokuczyć 109 to tease, to annoy; to give trouble =dokuczać
anty-|materia 2 antimatter <materia #against|matter
pedant 34 pedant, stickler
pytaj|-nik 18 question mark <pytać ~SFX:nik #ask
prze-|rzedz|-ić 60 to thin out <rzadki =przerzedzać ~VRB:ić #(faded)|thin
remis|-ować 266 to draw (a match) <remis =zremisować ~VRB:ować
Dun|-ka 1 Dane (woman) <Duńczyk ~SFX:fem
prac|-oholik 16 workaholic <praca #work|-aholic
kurz|-yć 182 to raise dust; to smoke (informal); (się) to be dusty, to raise dust <kurz #|(verb)
chlapać 331 to splash; (się) to splash about
za-|wyć 151 to howl <wyć =wyć #starting
prze-|ciąż|-ać 25 to overload <przeciążyć =przeciążyć ~ASP:ipf #too much|weight|(verb)
łg|-arz 31 liar <łgać ~SFX:arz
lemiesz 56 ploughshare
oszałamiać 80 to stun, to daze <oszołomić =oszołomić
warknąć 77 to growl, snarl =warczeć
kulić 841 to hunch; (się) to huddle, to curl up =skulić
nie-|takt 9 tactlessness, faux pas <takt ~ADJ:neg
wielk|-o-|dusz|-ny 8 magnanimous, generous <dusza ~CMP:compound #great||soul
cykada 33 cicada
s-|parz|-yć 111 to scald, to blanch; (się) to burn oneself; to burn one’s fingers (on: na) <parzyć #done
staw|-o-|nóg 501 arthropod <staw ~CMP:compound #joint||leg
Irland|-ka 1 Irishwoman <Irlandia ~SFX:fem
współ-|ży|-ć 525 to live together, to coexist; to have sex (formal) <żyć #together|live
od-|żyw|-ić 40 to nourish <żywić =odżywiać #back
po-|krzepić 40 to refresh, to cheer up (literary) <krzepić =pokrzepiać
roz-|mroz|-ić 429 to defrost, to thaw <mrozić =rozmrażać #un-
nad-|ciąg|-nąć 77 to approach, to draw near <ciągnąć =nadciągać #approaching|pull|(verb)
s-|pudł|-ować 62 to miss (a shot) <pudłować =pudłować ~ASP:pf #done|a miss
dziob|-ać 331 to peck <dziób #|(verb)
emocjon|-ować 135 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
nad-|gon|-ić 269 to catch up on <gonić =nadganiać #(faded)
konfiskować 284 to confiscate, to seize =skonfiskować
pod-|lizać 569 (się) to suck up (to: DAT) <lizać =podlizywać #up
prze-|pyt|-ywać 276 to question, to test (a pupil) <przepytać =przepytać ~ASP:ipf
ceber 212 tub, wooden pail (old word)
parsk|-nąć 72 to snort; (śmiechem) to burst out laughing <parskać =parskać ~VRB:once #snort|once
do-|ładow|-ywać 730 to top up (a phone) <doładować =doładować ~ASP:ipf
za-|les|-iać 32 to afforest <zalesić =zalesić ~ASP:ipf #full|forest|keep …ing
roz-|wiesz|-ać 47 to hang up, to put up (washing, posters) <rozwiesić =rozwiesić ~ASP:ipf #outwards|hang|keep …ing
rozszczepiać 32 to split =rozszczepić
szalet 9 public toilet
nad-|produk|-cja 2 overproduction <produkcja ~INTL:cja #over|produce
ciepl|-arnia 37 (heated) greenhouse, hothouse <ciepły #warm|place for
rupieć 1031 piece of junk (mostly plural)
za-|grzewać 142 to warm up; to spur on (to: do); (się) to get warm <zagrzać =zagrzać ~ASP:ipf
za-|pychać 32 to clog, to stuff <zapchać =zapchać ~ASP:ipf
wy-|próżn|-iać 32 to empty; (się) to empty one’s bowels <wypróżnić =wypróżnić ~ASP:ipf #out|empty
od-|ciskać 25 to leave (a print, a mark); to press out <odcisnąć =odcisnąć ~ASP:ipf
Egipcjan|-ka 1 Egyptian (woman) <Egipcjanin ~SFX:fem
wy-|haftować 59 to embroider <haftować =haftować #done
do-|pracow|-ywać 127 to refine, to perfect <dopracować =dopracować ~ASP:ipf
z-|relacjon|-ować 10 to report, to give an account of <relacjonować =relacjonować #done|report|(verb)
paw|-i 58 peacock’s <paw
jedn|-o-|komórk|-owy 0 single-celled <komórka ~CMP:compound #one||cell
prze-|pchać 51 to unblock (a pipe); (się) to push one’s way through <pchać =przepychać #through
ślep|-nąć 1088 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 32 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 77 to kneel down =klękać
przy-|patrzyć 64 (się) to take a close look at <patrzeć =przypatrywać #close by
pętać 22 to fetter, to hobble; (się) to hang about (informal)
od-|radz|-ić 220 to advise against <radzić =odradzać #against
na-|boż|-ny 0 pious <bóg ~ADJ:ny #on|God
łajba 5 (old) boat, tub (informal)
za-|a-|klimat|-yzować 62 (się) to settle in, to get used to a new place <aklimatyzować =aklimatyzować #done|to|climate
prze-|pytać 38 to question, to test (a pupil) <pytać =przepytywać #through
imperialista 36 imperialist
z-|restartować 90 to restart <restartować =restartować #done
wy-|siedl|-ać 76 to evict, to displace <wysiedlić =wysiedlić ~ASP:ipf #out|settle|(verb)
łaskotki 137 being ticklish; tickling
kłus 73 trot
prze-|szczepiać 76 to transplant, to graft <przeszczepić =przeszczepić ~ASP:ipf #across|graft
pochleb|-stwo 14 flattery <pochlebiać ~SFX:stwo #flatter|(noun)
bejsbol 655 baseball
wrzasnąć 273 to yell out =wrzeszczeć
mur|-ować 70 to build in brick or stone <mur ~VRB:ować
wy-|szal|-eć 83 (się) to let off steam, to have one’s fling <szaleć #to the end
rozpust|-ny 8 debauched <rozpusta ~ADJ:ny
wy-|piec 318 to bake (bread, cakes) <piec #done
alkohol|-icz|-ka 1 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 397 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 20 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:number #two|thousand|(adjective)
do-|ręcz|-ać 66 to deliver, hand over <doręczyć =doręczyć ~ASP:ipf #||keep …ing
krzepić 833 to refresh, to give strength =pokrzepić
trzep|-otać 326 to flutter, to flap <trzepać #beat|(verb)
szydeł|-k|-ować 99 to crochet <szydełko ~VRB:ować #awl|little
pod-|kraść 442 to pilfer; (się) to sneak up <kraść =podkradać #secretly
fatygować 94 to trouble, to bother; (się) to go to the trouble, to bother =pofatygować
waż|-ki 6 weighty <waga #weight|(adjective)
firan|-a 5 net curtain (large) <firanka
s-|chrupać 393 to crunch up, to munch <chrupać =chrupać #done
igiel|-ny 0 needle’s (ucho igielne: the eye of a needle) <igła ~ADJ:ny
z-|rastać 32 (się) to grow together, to knit (of bones) <zrosnąć =zrosnąć ~ASP:ipf
wz-|braniać 22 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
krzep|-a 5 strength, vigour (informal) <krzepić
s-|peszyć 111 to disconcert, to put off; (się) to get flustered <peszyć =peszyć #done
za-|tłuc 318 to beat to death (informal) <tłuc #to death|beat
z-|bled|-nąć 1211 to turn pale; to fade <blednąć =blednąć ~ASP:pf
pod-|de-|nerwow|-any 0 on edge (informal; the standard spelling is podenerwowany) <denerwować ~PART:ny #a little|out of|nerve
postradać 51 to lose (one’s mind, one’s life) (formal)
nadwyrężać 22 to strain, to overtax <nadwyrężyć =nadwyrężyć
o-|nie-|śmiel|-ać 80 to intimidate, to make shy <onieśmielić =onieśmielić ~ASP:ipf #make|not|bold
strącz|-ek 20 pod (a small one); (plural) pulses <strąk ~DIM:m
kran|-ówka 1 tap water (informal) <kran
z-|więdnąć 1236 to wither, wilt <więdnąć =więdnąć #done
od-|ciąż|-ać 23 to relieve, to take a load off <odciążyć =odciążyć ~ASP:ipf #off|weight|(verb)
od-|s-|prze-|dawać 576 to resell, to sell on <odsprzedać =odsprzedać ~ASP:ipf
ob-|lodz|-enie 4 icing, ice (on a road, on wings) <oblodzić ~NOM:vn #all over
s-|kombinować 62 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
gronostaj 208 stoat; ermine
czworo-|kąt|-ny 0 four-cornered <kąt ~ADJ:ny #four|corner
z-|ekran|-izować 59 to film (a book) <ekranizować =ekranizować #done
moskitiera 28 mosquito net
sam|-o-|dyscyplin|-a 5 self-discipline <dyscyplina ~CMP:compound #self||discipline
u-|jedn|-o-|lic|-ać 25 to standardise, to unify <ujednolicić =ujednolicić ~ASP:ipf #||||keep …ing
woln|-o-|cł|-owy 0 duty-free <cło ~CMP:compound #free||duty
nie-|przy-|pad|-k|-owy 0 not accidental, deliberate <przypadkowy ~ADJ:neg
za-|grodzić 448 to bar (the way), to fence off <grodzić =zagradzać #shut
roztargniony 19 absent-minded
oliw|-ić 292 to oil <oliwa =naoliwić #oil|(verb)
przy-|syp|-ać 200 to cover, to bury (with something loose) <sypać =przysypywać #onto
między-|ląd|-owanie 4 stopover <lądowanie #between|land
przelewki 137 (to nie przelewki) this is no joke
z-|rąbać 192 to chop down; to mess up (informal) <rąbać =rąbać #down
średn|-ik 18 semicolon <średni #middle|thing
nie-|pospolity 46 uncommon, remarkable <pospolity ~ADJ:neg
rzewny 8 wistful, mournful
wy-|próżn|-ić 201 to empty; (się) to empty one’s bowels <próżny =wypróżniać ~VRB:ić #out|empty
u-|słuch|-ać 51 to obey, to take (advice: GEN) <słuchać #done
bez-|dyskus|-yjny 0 indisputable <dyskusja #without|discussion|(adjective)
prężyć 182 to tense, to flex (one’s muscles); (się) to arch, to stand stiffly
sum 71 catfish
ochot|-nicz|-ka 1 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 10 to filter <filtrować =filtrować #through
młócić 558 to thresh
cudz|-o-|ziem|-ka 1 foreigner (a woman) <cudzoziemiec ~CMP:compound #another’s||land|female
pochlebiać 22 (komuś) to flatter
umartwiać 32 (się) to mortify the flesh, deny oneself; to fret <martwić
muzyko|-log 171 musicologist <muzyka ~INTL:yka
wy-|smaż|-ony 19 well-done (of meat) <wysmażyć ~PART:ny #to the end|fry
wszystk|-o-|żer|-ny 0 omnivorous ~CMP:compound #everything||devour
rund|-ka 1 quick round <runda ~DIM:fn
za-|dławić 176 (się) to choke (on: INS) <dławić =dławić #done
obwoluta 21 dust jacket
przy-|patr|-ywać 239 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
gimnast|-yk 16 gymnast <gimnastyka #gymnastics|one who
garb|-ić 404 (się) to slouch, to hunch <garb =zgarbić #|(verb)
lud|-o-|żer|-ca 44 cannibal, man-eater ~CMP:compound #people||devour|one who
u-|nic|-estwiać 47 to annihilate <unicestwić =unicestwić ~ASP:ipf #make|nothing|keep …ing
motek 20 ball (of wool), skein
hobbyst|-yczny 0 done as a hobby <hobby ~INTL:yczny #hobbyist|-ic
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
u-|tulić 174 to comfort, to lull (to sleep) <tulić #done
huśtać 32 to swing, rock (somebody); (się) to swing
piorun|-o-|chron 3 lightning conductor <piorun ~CMP:compound #lightning||protect
śmietn|-isko 67 rubbish tip <śmieć #rubbish|ground
bez-|ołowi|-owy 0 unleaded <ołów ~ADJ:owy #without|lead
lud|-ny 8 populous, crowded <lud ~ADJ:ny
wy-|zięb|-ić 248 to let (a room, one’s body) get cold <ziąb #||(verb)
remanent 9 stocktaking
sztywn|-ieć 261 to stiffen, to go stiff <sztywny =zesztywnieć ~VRB:eć #stiff|become
o-|prysk|-liwy 49 gruff, surly <opryskać ~ADJ:liwy #all over|splash|given to …
Szwajcar|-ka 1 Swiss (woman) <Szwajcar ~SFX:fem
za-|telefon|-ować 62 to telephone, to call <telefonować =telefonować #done
s-|kon|-ać 51 to die, to breathe one’s last <konać =konać ~ASP:pf
nudysta 36 nudist
rudz|-ik 55 robin (a small bird) <rudy ~DIM:m #ginger
szufla 307 shovel
u-|daremn|-iać 92 to thwart, to foil <udaremnić =udaremnić ~ASP:ipf #||keep …ing
piln|-ość 7 diligence <pilny ~SFX:osc #diligent
wy-|krzyk|-nąć 77 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
po-|żyw|-ić 176 (się) to have something to eat (literary) <żywić #done
na-|pal|-ić 164 to light the stove, to heat (a room: w); (się) to get mad keen (on: na) (informal) <palić #(faded)
do-|igrać 51 (się) to get what one was asking for <igrać #as far as
Australij|-ka 1 Australian (woman) <Australijczyk ~SFX:fem
nie-|po-|ręcz|-ny 0 unwieldy, awkward <poręczny ~ADJ:neg #not|(faded)|hand
obibok 486 idler, layabout
za-|po-|czątkow|-ywać 239 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
syc|-ić 617 to satisfy, to sate (literary) <syty =nasycić ~VRB:ić #full, fed|make
nie-|u-|ży|-tecz|-ny 0 of no use <użyteczny ~ADJ:neg
roz-|toczyć 109 to spread, to unfold <toczyć =roztaczać #outwards
zrzędzić 384 to grumble, nag
po-|kłon|-ić 365 (się) to bow (to: DAT) (literary) <kłaniać #done
za-|mach|-nąć 77 (się) to swing (at) <machnąć #behind
materialista 36 materialist
arras 3 tapestry
ś-|cier|-eczka 1 (kitchen) cloth, tea towel <ścierka ~DIM:fn
s-|kład|-owy 0 component, constituent <skład ~ADJ:owy
kas|-ownik 18 ticket validator <kasować ~SFX:nik
spowijać 22 to shroud, to swathe (literary) <spowić =spowić
zawieruszyć 64 to mislay; (się) to go missing, to get lost
licencjon|-ować 70 to license <licencja ~VRB:ować
ob-|wiąz|-ać 921 to tie (something) round (with a string, a scarf: INS) <wiązać =obwiązywać
prze-|ciec 241 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
ględzić 384 to waffle, to drone on (informal)
s-|kompensować 10 to make up for, to compensate <kompensować =kompensować ~ASP:pf
kapelus|-ik 18 little hat <kapelusz ~DIM:m
nastrajać 22 to tune; to put in a mood <nastroić =nastroić
na-|oliw|-ić 183 to oil <oliwić =oliwić ~ASP:pf
prze-|kąsić 445 to have a bite, to snack <kąsać #a little
o-|wdow|-ieć 83 to be widowed <wdowa ~VRB:eć #done|widow|become
za-|nucić 228 to hum (a tune) <nucić =nucić #starting
s-|format|-ować 10 to format <formatować =formatować #done
niebinarny 0 non-binary
sknera 439 miser (informal)
z-|moknąć 1230 to get wet (in the rain) <moknąć =moknąć ~ASP:pf
takt|-owny 8 tactful <takt ~ADJ:ny
roz-|siąść 447 (się) to settle down comfortably, to sprawl (in a chair) <siąść #outwards
wz-|lecieć 443 to fly up, to soar <lecieć =wzlatywać #up|fly
przy-|garniać 92 to take in, to give a home to; to hug <przygarnąć =przygarnąć ~ASP:ipf #to|gather
rozbawiać 22 to amuse, make laugh =rozbawić
wędzić 1145 to smoke (fish, meat) =uwędzić
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
Serb|-ka 1 Serb (woman) <Serb ~SFX:fem
szczęśc|-ić 619 (Szczęść Boże!) God bless! (a Catholic greeting); (się) to go well (szczęści mu się: he is in luck) <szczęście =poszczęścić #|(verb)
słon|-ica 27 female elephant <słoń ~SFX:fem
rygl|-ować 70 to bolt (a door) <rygiel =zaryglować ~VRB:ować
w-|tłacz|-ać 76 to force in, to cram in <wtłoczyć =wtłoczyć ~ASP:ipf #in|press|keep …ing
ś-|ciekać 80 to drip, to run down <ściec =ściec ~ASP:ipf
roz-|czochrać 132 to ruffle, to mess up (hair) <czochrać #in all directions
szpatułka 1 spatula
za-|krzyw|-iać 22 to bend, to curve <zakrzywić =zakrzywić ~ASP:ipf #||keep …ing
prze-|siąk|-ać 32 to soak through, to be steeped (in: INS) <przesiąknąć =przesiąknąć ~ASP:ipf #through|seep|(verb)
roz-|prost|-ować 10 to straighten, stretch (one’s legs) <prostować ~VRB:ić #apart|straight|make
s-|palen|-izna 113 smell of burning <spalić #done|burn|(noun)
pies|-ki 6 dog’s; miserable (informal) <pies ~ADJ:ski
ob-|su|-nąć 185 to let down, to lower; (się) to slip down, to slide down <sunąć =obsuwać #(faded)
za-|kraść 442 (się) to sneak in, to steal up <kraść =zakradać #to a place
rumiany 0 rosy, ruddy
widn|-o-|krąg 415 (literary) horizon <krąg ~CMP:compound #visible||circle
Austr|-iacz|-ka 1 Austrian (woman) <Austriak ~SFX:fem
od-|wodzić 933 to dissuade (from: od) <odwieść =odwieść ~PFX:od #away|lead
prze-|gryzać 92 to bite through; to nibble <przegryźć =przegryźć ~ASP:ipf
za-|gospodarow|-ywać 276 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
ze-|sztywn|-ieć 149 to stiffen, to go stiff <sztywnieć =sztywnieć ~VRB:eć #done|stiff|become
nie-|dogodny 0 inconvenient <dogodny ~ADJ:neg
wy-|sług|-iwać 359 (się) to have others do one’s work (somebody: INS) <służyć #(faded)|serve|keep …ing
farmaceut|-ka 1 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 25 to seek (advice) <sięgać =zasięgnąć #(faded)
na-|rzecz|-e 100 dialect <rzec #(faded)|speak
kapibara 28 capybara
u-|wiecz|-n|-iać 25 to immortalise, to capture (in a photo: na) <uwiecznić =uwiecznić ~ASP:ipf #|||keep …ing
tajać 1097 to thaw
rzep 73 Velcro; burr
konewka 1 watering can
za-|szy|-wać 22 to sew up; (się) to hide away <zaszyć =zaszyć ~ASP:ipf #shut|sew|keep …ing
po-|gniew|-ać 51 (się) to fall out (with: z); to get cross (with: na) <gniewać #done
daltonista 36 colour-blind person
za-|improwizować 59 to improvise <improwizować =improwizować #done
harce 263 romping about, wild games
Rumun|-ka 1 Romanian (woman) <Rumun ~SFX:fem
korumpować 99 to corrupt =skorumpować
za-|rdz|-ewieć 83 to go rusty <rdzewieć =rdzewieć #over
roz-|chmurz|-yć 64 (się) to clear up (of the sky); to cheer up <chmurzyć #un-
prze-|dawn|-ić 41 (się) to lapse, to expire (of a legal claim) <dawny =przedawniać ~VRB:ić #past
merdać 22 to wag (its tail)
roz-|rzewn|-ić 201 to move to tears <rzewny ~VRB:ić #make
pod-|pi|-ty 46 tipsy <podpić ~PART:ny #a little|drink
poli-|glot|-a 96 polyglot #many|tongue
z-|siad|-ły 50 soured, curdled (zsiadłe mleko: soured milk) <zsiąść ~PART:ly #together|sit|having …ed
roz-|gałęz|-iać 32 (się) to branch off, to fork <rozgałęzić =rozgałęzić ~ASP:ipf #||keep …ing
w-|prosić 296 (się) to invite oneself (to: do, na) <prosić =wpraszać #in
gigabajt 155 gigabyte <bajt
rekurencja 2 recursion
roz-|grzesz|-ać 32 to absolve <rozgrzeszyć =rozgrzeszyć ~ASP:ipf #un-|sin|(verb)
za-|manifest|-ować 90 to demonstrate, to show <manifestować =manifestować ~ASP:pf
list|-owie 79 foliage <liść #leaf|all the …
blefować 99 to bluff
wy-|szczerzyć 111 to bare (one’s teeth); (się) to grin (informal) <szczerzyć =szczerzyć #out
ob-|wiesić 570 to hang (something) all round, to deck <wieszać =obwieszać
za-|wierz|-ać 92 to trust, to put one’s trust (in: DAT) (literary); to entrust (to: DAT) (literary) <zawierzyć =zawierzyć ~ASP:ipf #||keep …ing
u-|warzyć 15 to brew <warzyć =warzyć ~ASP:pf
przy-|rastać 22 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
wy-|recytować 90 to recite <recytować =recytować #out
sezam|-owy 0 sesame <sezam ~ADJ:owy
przeświadczony 19 convinced (of: o)
przy-|tak|-nąć 77 to nod, to agree <tak =przytakiwać #to|yes|(verb)
wy-|zby|-wać 92 (się) to get rid (of a feeling, a habit: GEN), to shed <wyzbyć =wyzbyć ~ASP:ipf #out|brush off|keep …ing
za-|męcz|-ać 22 to torment, to pester <zamęczyć =zamęczyć ~ASP:ipf #||keep …ing
od-|cedzić 220 to strain, to drain (pasta) <cedzić =odcedzać #away
pałętać 80 (się) to hang about, to get in the way (informal)
roz-|marzyć 111 (się) to drift off into daydreams <marzyć #starting
za-|pożycz|-ać 25 to borrow (a word, an idea); (się) to run into debt <zapożyczyć =zapożyczyć ~ASP:ipf #(faded)|borrow|keep …ing
roz-|głos|-ić 296 to spread (news), to make public <głosić =rozgłaszać #to many
roz-|chód 91 (in accounts, mostly rozchody) expenditure, outgoings #apart|go
za-|kpić 278 to mock <kpić =kpić ~ASP:pf
wz-|gard|-a 33 scorn (literary) <wzgardzić ~NOM:zero
optyk 16 optician
mrówk|-o-|jad 265 anteater <mrówka ~CMP:compound #ant||eat
klacz|-ka 1 little mare <klacz ~DIM:fn
prze-|jawić 176 to display, to manifest <jawić =przejawiać #through
u-|czu|-l|-ać 80 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 25 to infect, to contaminate <zakazić =zakazić
świat|-owiec 107 man of the world <świat #world|one who
prze-|marz|-nąć 594 to freeze through, to get chilled <marznąć =przemarzać #through
za-|piec 318 to bake (a casserole); to brown in the oven <piec #over
za-|rygl|-ować 10 to bolt (a door) <ryglować =ryglować #shut
wy-|mamrotać 314 to mumble <mamrotać =mamrotać ~ASP:pf
po-|siać 309 to sow, to spread <siać =siać ~ASP:pf
za-|ofiar|-ować 62 to offer; (się) to offer, to volunteer (to do something) <ofiarować #done|offering|(verb)
w-|nerw|-ić 457 to get on (someone’s) nerves (informal) <nerw =wnerwiać #||(verb)
ob-|liz|-ywać 198 to lick; (się) to lick one’s lips <oblizać =oblizać ~ASP:ipf
lud|-o-|jad 265 man-eater (a shark, a tiger) ~CMP:compound #people||eat
po-|bujać 51 to rock for a while <bujać =bujać ~ASP:pf
Meksykan|-ka 1 Mexican (woman) <Meksykanin ~SFX:fem
maszynistka 1 typist <maszyna
Uzbek 16 Uzbek (a man)
bez-|zwłocz|-ny 0 immediate, without delay <zwłoka ~ADJ:ny #without|delay
mięt|-ówka 1 mint (a sweet) <mięta
prze-|marzać 32 to freeze through, to get chilled <przemarznąć =przemarznąć ~ASP:ipf #through|freeze
wy-|chow|-an|-ka 1 former pupil (a woman) <wychowanek ~SFX:fem
wy-|meldować 90 (się) to check out <meldować =wymeldowywać #out
szturch|-nąć 72 to poke, to nudge <szturchać =szturchać ~VRB:once #poke|once
zdyszany 0 out of breath
kapuśn|-iak 13 cabbage soup <kapusta #|thing
nie-|z-|wycz|-aj|-ny 0 unusual, uncommon <zwyczajny ~ADJ:neg
w-|praszać 22 (się) to invite oneself (to: do, na) <wprosić =wprosić ~ASP:ipf
ob-|lep|-ić 183 to cover (with something sticky) <lepić =oblepiać #all over|stick|(verb)
w-|drap|-ywać 239 (się) to clamber up (onto: na) <wdrapać =wdrapać ~ASP:ipf
ob-|lizać 569 to lick; (się) to lick one’s lips <lizać =oblizywać #all over
pośliznąć 993 (się) to slip (on: na)
roz-|pychać 25 to push apart, to stretch; (się) to elbow one’s way, to push <pchać #apart
żar|-ł|-ok 214 glutton (informal) <żreć #gobble|…-ed|one who
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 28 tempura
na-|znacz|-ać 25 to mark <naznaczyć =naznaczyć ~ASP:ipf #||keep …ing
za-|sychać 32 to dry up <zaschnąć =zaschnąć ~ASP:ipf
przy-|mil|-ać 22 (się) to make up to, to wheedle (to: do) <miły #to|nice|(verb)
od-|gryzać 25 to bite off; (się) to hit back, to answer back <odgryźć =odgryźć ~ASP:ipf
smut|-as 213 misery guts (informal) <smutny #sad|one who is …
chybiać 92 to miss (a target) =chybić
dąć 721 to blow hard
za-|pomin|-al|-ski 6 forgetful <zapominać #behind|remember||given to …
na-|syc|-ać 25 to satisfy (one’s hunger); to saturate; (się) to have one’s fill <nasycić =nasycić ~ASP:ipf #||keep …ing
separować 172 to separate =odseparować
orzeźwiać 80 to refresh <orzeźwić =orzeźwić
nie-|chyb|-ny 0 certain, inevitable (bookish) <chybić ~ADJ:alny #not|miss
o-|płukać 434 to rinse <płukać =płukać ~ASP:pf
synoptyk 16 weather forecaster
z-|garb|-ić 183 (się) to hunch (one’s shoulders) <garbić =garbić #done
prze-|żuć 101 to chew <żuć =przeżuwać #through
ziąb 3 cold, chill
wesel|-ić 530 to gladden (literary); (się) to make merry, to be glad <wesoły =rozweselić ~VRB:ić
zaćmić 41 to eclipse, outshine =zaćmiewać
pod-|puścić 247 to egg on, to trick (informal) <puścić =podpuszczać #on the sly
Berber 134 Berber
orzeźwić 201 to refresh =orzeźwiać
kilobajt 155 kilobyte <bajt
kwater|-ować 99 to be quartered, to lodge; to quarter (soldiers) <kwatera =zakwaterować ~VRB:ować #lodgings
próchno 392 rotten wood
futryna 5 door frame
za-|chichotać 314 to giggle <chichotać =chichotać #starting
poskramiać 32 to tame <poskromić =poskromić
pustoszeć 261 to empty, become deserted <pusty =opustoszeć
prze-|palać 32 to burn through; (się) to burn out, blow (a bulb) <przepalić =przepalić ~ASP:ipf #through|burn
za-|subskrybować 62 to subscribe to (online) <subskrybować =subskrybować ~ASP:pf
za-|piać 193 to crow <piać =piać #starting
wryty 46 (jak wryty) rooted to the spot
wy-|głup|-ić 150 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
megabajt 155 megabyte <bajt
prokrastynacja 2 procrastination
przekomarzać 32 (się) to banter, to tease each other (with: z)
s-|paprać 611 to botch (informal) <paprać =paprać ~ASP:pf
o-|zięb|-ić 951 to chill, to cool; (się) to get colder =oziębiać #make|cold|(verb)
z-|determinować 10 to determine <determinować =determinować #done
po-|sil|-ić 174 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
błazen|-ada 33 tomfoolery <błazen #clown|(noun)
o-|chryp|-ły 50 hoarse <ochrypnąć #||…-ed
pod-|lecieć 443 to fly up (to); to run up (to) (informal) <lecieć =podlatywać #up to|fly
prenumer|-ować 70 to subscribe to (a newspaper) <prenumerata ~VRB:ować #subscribe
nie-|kultur|-alny 0 ill-mannered <kulturalny ~ADJ:neg
prze-|moknąć 1011 to get soaked, to let the wet in <moknąć =przemakać #through
za-|trważ|-ać 80 to alarm, to dismay <zatrwożyć =zatrwożyć ~ASP:ipf #||keep …ing
dydaktyk 16 teacher, educator (formal) <dydaktyka
grom|-ić 777 to rebuke, to thunder at; to crush (an enemy, a team) <grom #|(verb)
za-|praw|-iać 76 to season; to train, to harden <zaprawić =zaprawić ~ASP:ipf #(faded)|right|keep …ing
ze-|spal|-ać 32 to join, to unite <zespolić =zespolić ~ASP:ipf #together|common|(verb)
roz-|pierzch|-nąć 1029 (się) to scatter, to disperse #in all directions|flee|(verb)
gwar 30 hubbub, hum of voices
kompresować 70 to compress =skompresować
połysk|-liwy 0 glossy, shiny <połysk ~ADJ:liwy
przed-|płat|-a 21 prepayment, deposit <płacić #before|pay
do-|pchać 51 (się) to push one’s way (to: do) <pchać #as far as
liczi 54 lychee
roz-|mijać 22 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 1186 to blow (a horn) <dąć #starting|blow
pod-|syc|-ić 228 to fuel, to stir up (a fire, a conflict) <sycić =podsycać #up|feed|(verb)
kłapać 331 to snap, to flap
roz-|brzmieć 454 to ring out <brzmieć =rozbrzmiewać #in all directions
kalibrować 70 to calibrate =skalibrować
s-|pleśn|-ieć 83 to go mouldy <pleśnieć =pleśnieć ~ASP:pf
głów|-k|-ować 99 to rack one’s brains (informal) <główka ~VRB:ować
prze-|dawn|-iać 22 (się) to lapse, to expire (of a legal claim) <przedawnić =przedawnić ~ASP:ipf #||keep …ing
wombat 181 wombat
za-|krztusić 445 (się) to choke (on: INS) <krztusić =krztusić #starting
do-|prosić 296 (się) to get (what one asks for: GEN) after asking again and again <prosić #as far as
szczupl|-eć 136 to slim down, to grow slimmer <szczupły =zeszczupleć ~VRB:eć #slim|become
za-|meldowa|-nie 423 registration of residence <zameldować ~NOM:vn
gęst|-nieć 341 to thicken <gęsty =zgęstnieć ~VRB:eć
o-|tulać 80 to wrap up, to tuck in <otulić =otulić ~ASP:ipf
pluskać 970 to splash; (się) to splash about
sznur|-ować 70 to lace up <sznur =zasznurować ~VRB:ować
w-|ryć 101 (się) to be engraved (in one’s memory: w); to dig itself in <ryć #into
po-|chorować 62 to be ill for a while; (się) to fall ill, to be sick <chorować #a while
Hindus|-ka 1 Indian (woman from India) <Hindus ~SFX:fem
krzyw|-ić 292 to bend, to make crooked; (się) to pull a face, to wince <krzywy =skrzywić ~VRB:ić
zlew|-o-|zmyw|-ak 18 kitchen sink <zlew ~CMP:compound #sink||wash up|thing
roz-|rzedz|-ać 66 to dilute, to thin <rozrzedzić =rozrzedzić ~ASP:ipf #apart|thin
z-|bagatelizować 59 to play down <bagatelizować =bagatelizować #done
przy-|słan|-iać 92 to cover partly, to obscure <przysłonić =przysłonić ~ASP:ipf #a little|cover|keep …ing
w-|tul|-ać 92 to nestle (one’s face into: w); (się) to nestle, to snuggle (into: w) <wtulić =wtulić ~ASP:ipf #into|cuddle|(verb)
zaludniać 32 to populate =zaludnić
w-|budow|-ywać 276 to build in <wbudować =wbudować ~ASP:ipf
z-|nie-|sław|-ić 40 to defame, to slander =zniesławiać #make|not|fame|(verb)
śnież|-yć 338 to snow <śnieg #snow|(verb)
rozgardiasz 85 mess, bustle
s-|karcić 231 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 22 to sadden; (się) to become sad <zasmucić =zasmucić ~ASP:ipf #done|sadden|keep …ing
po-|kalecz|-yć 111 to cut, to injure; (się) to cut oneself <kaleczyć #all over
na-|płakać 353 (się) to cry a great deal <płakać #a lot
szczątek 20 remnant, fragment
ob-|suwać 22 to let down, to lower; (się) to slip down, to slide down <obsunąć =obsunąć ~ASP:ipf
po-|drażniać 22 to irritate (skin, eyes) <podrażnić =podrażnić ~ASP:ipf
w-|gryzać 22 (się) to bite (into: w); to get to know inside out (a subject: w) <wgryźć =wgryźć ~ASP:ipf
roz-|mraż|-ać 32 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf #||keep …ing
gorącz|-k|-ować 94 to run a temperature; (się) to get worked up <gorączka ~VRB:ować
za-|znaj|-am|-iać 25 to acquaint (with: z); (się) to familiarise oneself (with: z) <zaznajomić =zaznajomić ~ASP:ipf #|||keep …ing
restartować 99 to restart =zrestartować
u-|tyć 151 to put on weight <tyć =tyć #done
na-|prężyć 15 to tighten, to tense <prężyć =naprężać #(faded)
judoka 798 judoka
mlecz|-ak 18 (informal) milk tooth <mleko #milk|thing
wulkanizacja 2 tyre repairs; vulcanisation
na-|parst|-ek 20 thimble #on|finger|thing
do-|budzić 220 to wake up (somebody fast asleep); (się) to wake up properly <budzić #to the end
wy-|ślizgnąć 77 (się) to slip out (of: z) <ślizgać =wyślizgiwać #out
u-|trącić 228 to knock off; (informal) to scupper, to block <trącić =utrącać
buchnąć 77 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 1188 to whistle <gwizdać =gwizdać #starting
czerwien|-ić 713 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
klapek 20 flip-flop, slider
za-|znawać 637 to experience, to know (GEN) <zaznać =zaznać ~ASP:ipf
nowelizować 376 to amend (a law) =znowelizować
zelżeć 83 to ease off, let up (bookish)
rehabilitować 282 to rehabilitate =zrehabilitować
za-|grzmieć 454 to thunder (once), to boom <grzmieć =grzmieć #suddenly
prze-|kon|-ywający 17 convincing (another form of przekonujący) <przekonywać ~PART:acy #through|end|…-ing
w-|gryźć 428 (się) to bite (into: w); to get to know inside out (a subject: w) <gryźć =wgryzać #into
wy-|dmuch|-iwać 629 to blow (one’s nose), to blow out <wydmuchać =wydmuchać ~ASP:ipf
roz-|szal|-eć 83 (się) to break loose, to start raging (of a storm) <szaleć #starting
w-|tajemn|-icz|-ać 32 to let in on (a secret: w) <wtajemniczyć =wtajemniczyć ~ASP:ipf #|||keep …ing
z-|wiewać 22 to clear off (informal); to blow away <zwiać =zwiać ~ASP:ipf
Turcz|-ynka 1 Turk (woman) <Turek ~SFX:fem
za-|drwić 278 to mock, jeer (at: z) <drwić =drwić #done
dom|-o-|krąż|-ca 44 door-to-door salesman, pedlar <dom ~CMP:compound #house||circle
prze-|jaśn|-ić 201 (się) to brighten up, to clear up (of the weather) <jasny =przejaśniać ~VRB:ić #(faded)
mrucz|-ek 112 puss, a cat that purrs <mruczeć #purr|one that
trys|-nąć 273 to spurt <tryskać =tryskać ~VRB:once #spurt|once
prze-|organizować 10 to reorganise <organizować #over again
gaza 105 gauze
automat|-yzować 376 to automate <automat =zautomatyzować ~VRB:ować #automatic
bazgrać 473 to scrawl, to scribble =nabazgrać
od-|mraż|-ać 32 to defrost <odmrozić =odmrozić ~ASP:ipf #||keep …ing
za-|szantaż|-ować 62 to blackmail <szantażować =szantażować ~ASP:pf
marn|-ieć 136 to waste away <marny =zmarnieć ~VRB:eć #poor|become
roz-|grzesz|-yć 15 to absolve <grzech =rozgrzeszać #un-|sin|(verb)
za-|dumać 132 (się) to fall into a reverie <dumać #lost in it
na-|puszczać 22 to run (water for a bath), to let in <napuścić =napuścić ~ASP:ipf
chłostać 691 to flog, to lash
chałtura 28 hack work, gig on the side (informal)
wy-|durn|-iać 22 (się) to fool about, to act the fool (informal) <durny #make|fool|(verb)
za-|ciekaw|-iać 22 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf #||keep …ing
nie-|takt|-owny 0 tactless <taktowny ~ADJ:neg
wy-|krztusić 296 to choke out, to manage to say <krztusić
plusz 74 plush
po-|farb|-ować 59 to dye <farbować =farbować #done
przy-|widzieć 574 (się) to be only imagined (przywidziało mi się: I was seeing things) <widzieć #(faded)
z-|wietrz|-yć 64 to scent, to sniff out <wietrzyć #done
odraczać 32 to postpone, adjourn (formal) =odroczyć
reperować 94 to mend =zreperować
wy-|plątać 314 to disentangle; (się) to get out (of: z) <plątać =wyplątywać #out
strofować 99 to scold
z-|nie-|sław|-iać 66 to defame, to slander <zniesławić =zniesławić ~ASP:ipf #make|not|fame|keep …ing
z-|błaźn|-ić 1212 (się) to make a fool of oneself <błaźnić =błaźnić #done
za-|krzyk|-nąć 77 to cry out <krzyknąć #starting
po-|chod|-ny 0 derived, derivative <pochodzić ~ADJ:ny
na-|radz|-ać 22 (się) to confer, to talk a matter over <naradzić =naradzić ~ASP:ipf #||keep …ing
od-|reagow|-ywać 119 to unwind, to work off (stress) <odreagować =odreagować ~ASP:ipf
krzątać 22 (się) to bustle about, to potter about
mrużyć 182 to screw up (one’s eyes) =zmrużyć
prze-|zwać 596 to call names, to nickname <zwać =przezywać #over again
dwo|-ić 515 (się) to double (dwoi mi się w oczach: I see double) <dwoje #two|(verb)
stenografia 2 shorthand
za-|gapić 150 (się) to be caught napping, to miss one’s chance; to stare (at: na) <gapić #lost in it
haust 86 gulp
za-|trzask|-iwać 1205 to slam shut; (się) to slam shut; to lock oneself in, out <zatrzasnąć =zatrzasnąć ~ASP:ipf
roz-|smarować 62 to spread (butter), to smear <smarować =rozsmarowywać #outwards
par|-ny 0 muggy, close <para ~ADJ:ny #steam
oszczerczy 17 slanderous <oszczerstwo
podrzynać 25 (gardło) to slit <poderżnąć =poderżnąć
prze-|rzedz|-ać 32 to thin out <przerzedzić =przerzedzić ~ASP:ipf #(faded)|thin
za-|rysow|-ywać 239 to scratch; to outline; (się) to emerge, to take shape <zarysować =zarysować ~ASP:ipf
na-|puścić 247 to run (water for a bath), to let in <puścić =napuszczać #full
prze-|czołgać 51 to put through the mill (informal); (się) to crawl through, to crawl across <czołgać #through
sam|-o-|obsług|-a 61 self-service <obsługa ~CMP:compound #self||service
za-|my|-dl|-ić 560 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić #over
przy-|siadać 22 to sit down (for a moment); (się) to come and sit (with somebody: do) <przysiąść =przysiąść ~ASP:ipf
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
nie-|żon|-aty 46 unmarried (of a man) <żonaty ~ADJ:neg
Chorwat|-ka 1 Croat (woman) <Chorwat ~SFX:fem
trzeźw|-ieć 136 to sober up <trzeźwy =wytrzeźwieć ~VRB:eć #sober|become
wy-|kurz|-yć 64 to smoke out, to drive out; to smoke (a cigarette) (informal) <kurzyć #out
po-|ciemn|-ieć 149 to grow dark <ciemnieć =ciemnieć ~ASP:pf
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 51 to bark, give a bark <szczekać =szczekać ~ASP:pf
po-|tan|-ieć 83 to come down in price <tanieć =tanieć #done|cheap|become
bezsprzeczny 0 indisputable
uniezależniać 92 to make independent =uniezależnić
s-|piec 318 to burn, to scorch; (się) to get sunburnt <piec #done
Białorusin|-ka 1 Belarusian (woman) <Białorusin ~SFX:fem
do-|służ|-yć 64 (się) to rise, by long service (to a rank: GEN) <służyć #as far as
dozwalać 22 to allow, to permit <dozwolić =dozwolić
o-|słuch|-ać 51 to listen to (somebody’s chest, with a stethoscope); (się) to get used to the sound of <słuchać =osłuchiwać #all over
s-|kuwać 25 to chain, to handcuff; to chip off <skuć =skuć ~ASP:ipf
do-|skocz|-yć 64 to leap up (to), to reach with a jump <skoczyć =doskakiwać #up to
o-|gryz|-ek 20 apple core <ogryźć ~NOM:ek
pełznąć 958 to crawl, to creep
kuc|-nąć 77 to squat down, to crouch <kucać =kucać ~VRB:once #squat|once
wy-|dłub|-ywać 198 to pick out, to gouge out <wydłubać =wydłubać ~ASP:ipf
Litwin|-ka 1 Lithuanian (woman) <Litwin ~SFX:fem
za-|czesać 611 to comb (back, over) <czesać #over
par|-o-|statek 29 steamship <statek ~CMP:compound #steam||ship
po-|sprzeczać 51 (się) to have an argument (with: z) <sprzeczać #done
wszystko|wiedz|-ący 17 all-knowing; know-all <wiedzieć ~CMP:compound #everything|know
s-|płaszcz|-ać 32 to flatten <spłaszczyć =spłaszczyć ~ASP:ipf #||keep …ing
grunt|-ować 99 to prime (a wall, before painting) <grunt ~VRB:ować
dźwignąć 77 to lift, to heave <dźwigać =dźwigać
po-|de-|nerwow|-any 0 on edge, a little nervous <denerwować ~PART:ny #a little|out of|nerve
gestykul|-ować 94 to gesticulate <gest ~VRB:ować #gesture
biedn|-ieć 136 to become poor <biedny =zbiednieć ~VRB:eć #poor|become
z-|ganić 365 to scold, to rebuke <ganić =ganić ~ASP:pf
z-|drętwieć 149 to go numb <drętwieć =drętwieć ~ASP:pf
moknąć 889 to get wet (in the rain) =zmoknąć
w-|tłoczyć 15 to force in, to cram in <tłoczyć =wtłaczać #in|press
kłopot|-ać 536 to trouble; (się) to worry (bookish) <kłopot #|(verb)
ś-|ciemn|-ić 201 to fib (informal); to darken; (się) to get dark <ciemny =ściemniać ~VRB:ić #down
wy-|mas|-ować 62 to massage <masować =masować #done|massage|(verb)
strzykać 22 to squirt; to twinge
wy-|ślizg|-iwać 221 (się) to slip out (of: z) <wyślizgnąć =wyślizgnąć ~ASP:ipf
policzk|-ować 99 to slap in the face <policzek =spoliczkować ~VRB:ować
s-|poważn|-ieć 83 to become serious <poważnieć =poważnieć ~VRB:eć #done|serious|become
po-|czerwien|-ieć 83 to go red, flush <czerwienieć =czerwienieć #done
za-|czaić 631 (się) to lie in wait; to get it, to understand (informal) <czaić =czaić #done
wagar|-ować 99 to play truant <wagary ~VRB:ować
Arab|-ka 1 Arab (woman) <Arab ~SFX:fem
ze-|złościć 355 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 22 to agitate, outrage =wzburzyć
zachłysnąć 312 (się) to choke (on a drink: INS); to be carried away (by: INS)
s-|tan|-ieć 83 to come down in price <tanieć =tanieć #done|cheap|become
plunąć 222 to spit <pluć =pluć
o-|głuch|-nąć 141 to go deaf <głuchnąć =głuchnąć ~VRB:eć #done|deaf|become
po-|puszczać 22 to loosen; to let up <puszczać =popuścić #a little|let go
do-|praw|-iać 76 to season (food) <doprawić =doprawić ~ASP:ipf #||keep …ing
na-|trudz|-ić 220 (się) to go to a lot of trouble <trudzić #a lot
roz-|gląd|-nąć 77 (się) to look around (in the south, for rozejrzeć się) =rozglądać ~PFX:roz #around|look
o-|chlapać 192 to splash <chlapać #all over
wy-|dmuchać 51 to blow (one’s nose), to blow out <dmuchać =wydmuchiwać
a-|klimat|-yzować 94 (się) to get used to a new climate, a new place <klimat =zaaklimatyzować ~VRB:ować #to|climate
za-|piszczeć 270 to squeak, to squeal <piszczeć =piszczeć #starting
prze-|siedl|-ać 76 to resettle, to relocate <przesiedlić =przesiedlić ~ASP:ipf #over|settle|(verb)
gwar|-ny 8 noisy, bustling <gwar ~ADJ:ny
w-|ślizg|-iwać 221 (się) to slip in, to sneak in <wślizgnąć =wślizgnąć ~ASP:ipf
od-|śnież|-yć 111 to clear of snow <śnieg =odśnieżać #off||(verb)
po-|tak|-iwać 359 to nod, to say yes <tak #(faded)|yes|keep …ing
wy-|trzepać 192 to beat (a carpet), to shake out <trzepać =trzepać #out
prze-|żegn|-ać 51 (się) to cross oneself <żegnać #(faded)
za-|kląć 452 to swear; to cast a spell on <kląć =kląć ~ASP:pf
mam|-iny 0 mum’s <mama #mum|of …
patent|-ować 70 to patent <patent =opatentować ~VRB:ować
do-|brnąć 77 to struggle through (to: do) <brnąć #as far as
bilans|-ować 99 to balance (a diet, a budget) <bilans =zbilansować ~VRB:ować
trzy-|lat|-ka 1 three-year-old (a girl) <trzylatek ~SFX:fem #three|year
Wietnam|-ka 1 Vietnamese (woman) <Wietnam ~SFX:fem
prze-|szacować 10 to overestimate; to revalue (a property) <szacować #too much|estimate
podbiał 48 coltsfoot
roz-|szarp|-ywać 239 to tear to pieces <rozszarpać =rozszarpać ~ASP:ipf
roz-|stąpić 176 (się) to part, to make way <stąpić =rozstępować #apart
podwędzić 220 to pinch, to nick (informal)
ideogram 3 ideogram
s-|tchórz|-yć 64 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 99 to spell <litera =przeliterować ~VRB:ować
wybawiać 22 to save, to deliver (from: od) <wybawić =wybawić
po-|szczuć 151 to set (a dog on somebody: INS ACC) <szczuć =szczuć #done
bez-|apelac|-yjny 0 beyond dispute <apelacja #without|appeal|of the …
z-|bilans|-ować 10 to balance (a diet, a budget) <bilansować =bilansować ~ASP:pf
za-|nie-|mów|-ić 150 to be lost for words <mówić #starting|not|speak
wod|-o-|lot 9 hydrofoil (a boat) <woda ~CMP:compound #water||flight
prze-|tańczyć 64 to dance (the time) away <tańczyć #through
u-|sam|-o-|dziel|-n|-iać 32 (się) to become independent <usamodzielnić =usamodzielnić ~ASP:ipf #|||||keep …ing
za-|suw|-ka 1 small bolt (on a door) <zasuwa ~DIM:fn
z-|węszyć 64 to sniff out <węszyć =węszyć ~ASP:pf
osiem|-dziesiąt|-ka 1 (an) eighty <osiemdziesiąt #||thing
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
za-|korzen|-iać 22 (się) to take root <zakorzenić =zakorzenić ~ASP:ipf #||keep …ing
pudł|-ować 94 to miss (a shot) (informal) <pudło =spudłować ~VRB:ować #a miss
na-|szukać 51 (się) to search and search (for: GEN) <szukać #one’s fill
welur 30 velour
mono-|cykl 69 unicycle #one|wheel
wzdrygnąć 77 (się) to flinch, shudder =wzdrygać
zaplatać 32 to braid, to weave =zapleść
za-|tłocz|-yć 15 to crowd, to cram full <tłoczyć #full
od-|szczekać 51 to take back (what one said) (informal) <szczekać #back
wy-|zyskać 123 to exploit; to make good use of <zyskać =wyzyskiwać #out
tup|-nąć 72 to stamp one’s foot <tupać =tupać ~VRB:once #stamp|once
goł|-o-|ledź 243 black ice <lód ~CMP:compound #bare||ice
szamotać 1073 (się) to struggle, to thrash about
za-|jęczeć 270 to groan <jęczeć =jęczeć #starting
za-|budow|-ywać 127 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
jad|-aczka 1 trap, mouth (slang) <jadać #eat|thing
u-|czu|-l|-ić 52 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
Słowacz|-ka 1 Slovak (woman) <Słowak ~SFX:fem
po-|pieścić 247 to caress <pieścić =pieścić ~ASP:pf
za-|błoc|-ić 231 to get (something) muddy <błocić =błocić ~ASP:pf
roz-|entuzjazm|-ow|-any 0 enthusiastic <entuzjazm #(faded)|enthusiasm||…-ed
wy-|pruwać 22 to rip out <wypruć =wypruć ~ASP:ipf
na-|wlec 899 to thread (a needle) <wlec =nawlekać
o-|pryskać 51 to spray (plants); to splash <pryskać =opryskiwać #all over
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
ról|-ka 1 small part, bit part <rola ~DIM:fn
wy-|mig|-iwać 359 (się) to try to wriggle out (of: od) (informal) <wymigać =wymigać ~ASP:ipf
za-|gradzać 22 to bar (the way), to fence off <zagrodzić =zagrodzić ~ASP:ipf
z-|reperować 62 to mend <reperować =reperować ~ASP:pf
na-|maszcz|-ać 32 to anoint <namaścić =namaścić ~ASP:ipf #||keep …ing
trwoż|-yć 1108 to alarm (literary) <trwoga #|(verb)
ze-|spawać 132 to weld together <spawać =spawać #together
prze-|pleść 311 to interweave; (się) to alternate <pleść =przeplatać #through
czochrać 32 to ruffle, to rumple
za-|pleść 311 to braid, to weave <pleść =pleść ~ASP:pf
po-|krzywdzić 60 to wrong, to treat unfairly (bookish) <krzywdzić #done
po-|sil|-ać 22 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf #||keep …ing
roz-|leniw|-iać 22 to make lazy; (się) to grow lazy <rozleniwić =rozleniwić ~ASP:ipf #make|lazy|keep …ing
wy-|łys|-ieć 149 to go bald <łysieć =łysieć #done
peszyć 182 to disconcert, to put off; (się) to get flustered =speszyć
na-|bazgrać 895 to scrawl, to scribble <bazgrać =bazgrać ~ASP:pf
esperant|-ysta 36 Esperantist <esperanto ~INTL:ista
za-|brnąć 77 to get (too) deep into, to get stuck (in: w) <brnąć #to a place
wy-|grzać 573 to warm through; (się) to get warm through and through <grzać =wygrzewać #to the end
po-|słodz|-ić 448 to sweeten, to put sugar in <słodzić =słodzić ~ASP:pf
za-|strajk|-ować 62 to go on strike <strajkować =strajkować #starting
za-|skarż|-ać 32 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf #||keep …ing
wy-|pruć 151 to rip out <pruć =wypruwać
s-|prac|-ować 59 (się) to tire oneself out with work <pracować #done
automat|-yk 16 automation engineer <automatyka #automatic machine|one who
deponować 282 to deposit =zdeponować
Szkot|-ka 1 Scot (woman) <Szkot ~SFX:fem
arogant 34 arrogant man
anglista 36 English teacher; specialist in English, student of English <angielski
roz-|dwaj|-ać 22 to split in two; (się) to split, to fork <rozdwoić =rozdwoić ~ASP:ipf #apart|two|(verb)
cukier|-nica 27 sugar bowl <cukier #|thing
u-|błoc|-ić 231 to cover in mud <błocić #done
o-|siw|-ieć 83 to go grey <siwieć #done
prze-|wij|-ak 18 baby-changing table <przewijać ~SFX:tool #over again|wrap|thing for
po-|jad|-ać 22 to nibble, to snack <jeść #a little|eat|(verb)
ekran|-izować 282 to film (a book) <ekran =zekranizować ~VRB:ować
Węgier|-ka 1 Hungarian (woman) <Węgier ~SFX:fem
zrugać 51 to tell off
za-|raport|-ować 59 to report <raportować =raportować #done
roz-|śpiewać 132 (się) to get into singing <śpiewać #starting
od-|kochać 51 (się) to fall out of love <kochać #un-
wstrzemięźliwy 49 moderate, abstemious
roz-|minąć 222 (się) to miss each other; to diverge <minąć =rozmijać #apart
wz-|lat|-ywać 119 to fly up, to soar <wzlecieć =wzlecieć ~ASP:ipf
na-|prężać 22 to tighten, to tense <naprężyć =naprężyć ~ASP:ipf
u-|farb|-ować 59 to dye <farbować =farbować #done
wy-|dobrz|-eć 83 to get better, recover <dobry ~VRB:eć #to the end
chrząkać 32 to clear one’s throat; to grunt =chrząknąć
za-|drapać 131 to scratch <drapać #(faded)
natto 54 natto (fermented soya beans)
o-|wiewać 22 to blow round; to shroud <owiać =owiać ~ASP:ipf
parskać 32 to snort =parsknąć
Afrykan|-ka 1 African (woman) <Afrykanin ~SFX:fem
speluna 5 dive (a bad pub) (informal)
kociątko 57 little kitten <kot
ob-|ruszyć 64 (się) to take offence, to protest (at: na) <ruszyć #(faded)|stir
roz-|czu|-l|-ić 174 to move, to touch (somebody’s heart); (się) to go soft, to be moved <czuły =rozczulać ~VRB:ić #make
pod-|lat|-ywać 119 to fly up (to); to run up (to) (informal) <podlecieć =podlecieć ~ASP:ipf
wzdrygać 22 (się) to flinch, shudder =wzdrygnąć
nie-|solidny 0 unreliable, shoddy <solidny ~ADJ:neg
harc|-ować 94 to romp about, to run wild <harce ~VRB:ować
z-|gęst|-nieć 83 to thicken <gęstnieć =gęstnieć ~ASP:pf
od-|cedzać 32 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
dżudo 54 judo
od-|chorować 62 to be ill after, to pay for (something) by falling ill <chorować #back
za-|sznur|-ować 59 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 239 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 436 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
w-|toczyć 64 to roll in; (się) to roll in, to stagger in <toczyć =wtaczać #in
o-|zięb|-iać 32 to chill, to cool; (się) to get colder <oziębić =oziębić ~ASP:ipf #make|cold|keep …ing
nie-|uprzejm|-ość 7 rudeness <nieuprzejmy ~SFX:osc
rachować 99 to count, to reckon (old word)
przed-|im|-ek 20 article (as “the” and “a”) <imię #before|name|thing
roz-|stęp|-ować 94 (się) to part, to make way <rozstąpić =rozstąpić ~ASP:ipf #||keep …ing
na-|radz|-ić 220 (się) to confer, to talk a matter over <radzić =naradzać #(faded)
wy-|kipieć 308 to boil over <kipieć =kipieć #out
o-|słuch|-iwać 359 to listen to (somebody’s chest, with a stethoscope); (się) to get used to the sound of <osłuchać =osłuchać ~ASP:ipf #all over|listen
chmurz|-yć 182 (się) to cloud over; to frown <chmura =zachmurzyć #|(verb)
za-|chmurz|-yć 15 (się) to cloud over <chmurzyć =chmurzyć #(faded)
imigrować 135 to immigrate
opieszały 133 tardy, sluggish
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|szum|-ieć 308 (się) to let off steam, to sow one’s wild oats <szumieć #to the end
w-|czołgać 51 (się) to crawl in <czołgać #in
mądrz|-eć 136 to grow wiser <mądry =zmądrzeć ~VRB:eć #wise|become
na-|patrzyć 64 (się) to look one’s fill (at: na) <patrzyć #one’s fill
wy-|sond|-ować 62 to probe, to sound out <sondować =sondować ~ASP:pf
za-|galop|-ować 62 (się) to go too far, to get carried away <galopować #too much
wy-|mięk|-nąć 141 to chicken out (slang) <mięknąć #out
o-|sol|-ony 19 salted <sól #||(adjective)
wy-|klin|-ać 22 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
Portugal|-ka 1 Portuguese (woman) <Portugalia ~SFX:fem
przy-|tęp|-ić 183 to dull, to blunt <tępić =przytępiać #a little
przy-|walać 22 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <przywalić =przywalić ~ASP:ipf
za-|wziąć 593 (się) to dig one’s heels in, to be determined; to have it in (for: na) <wziąć #(faded)
zmierzchać 22 (się) to get dark, at dusk
nie-|przyjaźń 121 enmity, hostility <przyjaźń ~ADJ:neg
przy-|syp|-ywać 119 to cover, to bury (with something loose) <przysypać =przysypać ~ASP:ipf
bez-|szelest|-ny 0 noiseless <szelest ~ADJ:ny
wy-|smażyć 111 to fry through; to cook up (a text, informal) <smażyć #to the end
od-|działać 51 to affect, to have an effect (on: na) <działać =oddziaływać #(faded)
nie-|dyskretny 0 indiscreet <dyskretny ~ADJ:neg
w-|ży|-ć 151 (się) to get right inside (a role, a place: w) <żyć #into
Bułgar|-ka 1 Bulgarian (woman) <Bułgar ~SFX:fem
uroić 152 (uroić sobie) to imagine, to get it into one’s head
o-|siodł|-ać 51 to saddle <siodłać =siodłać #done
wymeldowywać 119 (się) to check out =wymeldować
wy-|szczotk|-ować 62 to brush <szczotkować =szczotkować ~ASP:pf
wy-|tańczyć 64 (się) to dance to one’s heart’s content <tańczyć #to the end
prze-|gapiać 22 to miss, to overlook <przegapić =przegapić ~ASP:ipf
kłus|-ować 94 to trot; to poach (game) <kłus ~VRB:ować
po-|wróżyć 64 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
śmignąć 77 to dart, to whizz past <śmigać =śmigać
ob-|lep|-iać 22 to cover (with something sticky) <oblepić =oblepić ~ASP:ipf #all over|stick
prze-|budzać 22 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
anglicyzm 3 anglicism, an English turn of phrase <angielski
przy-|błąkać 51 (się) to turn up, to stray in (of an animal) <błąkać #to
po-|żółk|-nąć 141 to turn yellow <żółknąć =żółknąć ~ASP:pf
przy-|rosnąć 366 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
wy-|nudz|-ić 220 (się) to be bored to death <nudzić #to the end
u-|łask|-aw|-iać 22 to pardon <ułaskawić =ułaskawić ~ASP:ipf #|||keep …ing
po-|siw|-ieć 83 to go grey <siwieć =siwieć ~ASP:pf
s-|kamien|-ieć 83 to turn to stone <kamienieć =kamienieć #done|stone|become
dalek|-o-|wzrocz|-ny 0 long-sighted; far-sighted <wzrok ~CMP:compound #far||sight
chrząk|-nąć 72 to clear one’s throat; to grunt <chrząkać =chrząkać ~VRB:once #clear one’s throat|once
ob-|gryźć 916 to gnaw, bite (one’s nails) <gryźć =obgryzać #all around|bite
dozwolić 397 to allow, to permit (mostly: dozwolony) =dozwalać
ob-|wiąz|-ywać 119 to tie (something) round (with a string, a scarf: INS) <obwiązać =obwiązać ~ASP:ipf
wachl|-ować 94 to fan #fan
dąsać 22 (się) to sulk
żądlić 1240 to sting =użądlić
od-|tłuszcz|-ać 32 to degrease; to remove the fat from (food), to skim (milk) <odtłuścić =odtłuścić ~ASP:ipf #||keep …ing
wy-|logow|-ywać 119 to log out; (się) to log out (of: z) <wylogować =wylogować ~ASP:ipf
z-|mord|-ować 59 to wear out, to exhaust; (się) to wear oneself out <mordować #done
pleśn|-ieć 136 to go mouldy <pleśń =spleśnieć #|(verb)
rodzi|-ciel 82 parent (old-fashioned) <rodzić #give birth|one who
wy-|pogodz|-ić 603 (się) to clear up (of the weather) <pogoda =wypogadzać #make||(verb)
grub|-o-|skór|-ny 0 thick-skinned, insensitive <skóra ~CMP:compound #thick||skin
kufel|-ek 20 (little) beer mug <kufel ~DIM:m
dżonka 1 junk (a Chinese boat)
prze-|sol|-ić 397 to put too much salt in <solić #too much
kruczo-|czarn|-y 0 raven-black <czarny #raven|black
u-|tuczyć 111 to fatten <tuczyć =tuczyć #done|fatten
barykad|-ować 94 to barricade <barykada =zabarykadować ~VRB:ować
wy-|chud|-nąć 141 to grow thin <chudnąć #done
otrząsać 22 (się) to shake off, recover (from: z) =otrząsnąć
z-|wymyślać 51 to call names, to tell off <wymyślać #done|call names
w-|pełznąć 612 to crawl in <pełznąć
s-|knocić 228 to botch, to mess up (informal) <knocić =knocić ~ASP:pf
chwali|pięt|-a 695 show-off, braggart (informal) <chwalić ~CMP:compound #praise|heel
de-|legal|-izować 94 to ban, to make illegal <legalny =zdelegalizować ~VRB:ować #un-|legal
prze-|jaśn|-iać 22 (się) to brighten up, to clear up (of the weather) <przejaśnić =przejaśnić ~ASP:ipf #||keep …ing
na-|wlekać 32 to thread (a needle, beads) <nawlec =nawlec ~ASP:ipf
u-|prasować 62 to iron <prasować =prasować ~ASP:pf
zmorzyć 1231 to overcome (of sleep)
kopula 87 copula, linking verb (as “to be”)
za-|krzepnąć 141 to clot <krzepnąć =krzepnąć ~ASP:pf
wy-|czul|-ić 52 to make sensitive; (się) to become sensitive <czuły ~VRB:ić #(faded)|sensitive
lapoń|-ski 6 Lappish, of Lapland <Laponia ~ADJ:ski
po-|smutn|-ieć 83 to grow sad <smutnieć =smutnieć #done|sad|become
dziewięć|-dziesiąt|-ka 1 (a) ninety <dziewięćdziesiąt #||thing
ob-|śmia|-ć 193 to make fun of, to ridicule; (się) to laugh a lot (informal) <śmiać #(faded)|laugh
przy-|cisz|-yć 64 to turn down (the sound) <cisza =przyciszać #a little||(verb)
z-|marn|-ieć 83 to waste away <marnieć =marnieć #done|poor|become
głuch|-nąć 333 to go deaf <głuchy =ogłuchnąć ~VRB:eć #deaf|become
wy-|płak|-iwać 221 to sob out (one’s troubles), to cry (one’s eyes) out; (się) to have a good cry <wypłakać =wypłakać ~ASP:ipf
ze-|mleć 1217 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
błaźn|-ić 668 (się) to make a fool of oneself <błazen =zbłaźnić #|(verb)
roz-|pi|-ć 585 (się) to take to drink <pić #starting
roz-|smarow|-ywać 119 to spread (butter), to smear <rozsmarować =rozsmarować ~ASP:ipf
o-|gradzać 32 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
za-|trwoż|-yć 1204 to alarm, to dismay <trwożyć =zatrważać #(faded)
dba|-ły 50 careful, caring (about: o) <dbać #take care|(adjective)
Eston|-ka 1 Estonian (woman) <Estończyk ~SFX:fem
wy-|kolej|-ać 22 to derail (a train); (się) to go off the rails <wykoleić =wykoleić ~ASP:ipf #out|track|keep …ing
po-|łaskotać 314 to tickle <łaskotać =łaskotać #a little
zaszczyc|-ać 22 to honour, to grace (with: INS) <zaszczycić =zaszczycić ~ASP:ipf #|keep …ing
chrypa 5 hoarseness
roz-|pogodz|-ić 603 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 22 to turn down (the sound) =ściszyć
upośledzić 60 to impair
po-|grom|-ić 150 to crush, to rout (bookish) <gromić #(faded)
o-|gryzać 22 to gnaw, to nibble round <ogryźć =ogryźć ~ASP:ipf
w-|taczać 22 to roll in; (się) to roll in, to stagger in <wtoczyć =wtoczyć ~ASP:ipf
za-|kurz|-yć 111 to cover with dust; (się) to get dusty <kurzyć #all over
prze-|chorować 90 to go through (an illness) <chorować #through
u-|wędzić 274 to smoke (fish, meat) <wędzić =wędzić #done
na-|rąbać 192 to chop (a pile of wood) <rąbać #a lot
u-|syp|-ywać 119 to heap up (a mound); to pour a little off (something dry) <usypać =usypać ~ASP:ipf #into shape|pour
nie-|towarzy|-ski 6 unsociable <towarzyski ~ADJ:neg
pod-|chwyt|-ywać 119 to take up (a tune, an idea), seize on <podchwycić =podchwycić ~ASP:ipf
zaćmiewać 22 to eclipse, outshine <zaćmić =zaćmić
błękitn|-o-|ok|-i 6 blue-eyed <oko ~CMP:compound #blue||eye
o-|dzie|-wać 22 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 62 to keep an eye on for a while <pilnować #a while
mieść 883 to sweep (rare)
o-|płakać 434 to mourn, to weep over <płakać =opłakiwać #over
u-|prząt|-ać 32 to clear away, to tidy up <uprzątnąć =uprzątnąć ~ASP:ipf #away|tidy|keep …ing
ze-|świr|-ować 62 to go crazy, to freak out (informal) <świrować =świrować #done
personal|-izować 282 to personalise <personalny =spersonalizować ~VRB:ować #personal
na-|wosk|-ować 59 to wax <woskować =woskować #onto
roz-|leniw|-ić 176 to make lazy; (się) to grow lazy <leniwy =rozleniwiać ~VRB:ić #make|lazy
u-|praw|-n|-ić 41 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
wy-|pogadz|-ać 22 (się) to clear up (of the weather) <wypogodzić =wypogodzić ~ASP:ipf #||keep …ing
Gruzin|-ka 1 Georgian (woman) <Gruzin ~SFX:fem
skażać 32 to contaminate =skazić
przy-|kaz|-ywać 119 to instruct, to enjoin (bookish) <przykazać =przykazać ~ASP:ipf
tłum|-ny 8 crowded, attended by crowds <tłum ~ADJ:ny
Łotysz|-ka 1 Latvian (woman) <Łotysz ~SFX:fem
paprać 473 to make a mess of (informal) =spaprać
roz-|pruwać 22 to unpick, to rip open; (się) to come apart at the seams <rozpruć =rozpruć ~ASP:ipf
francu|-szcz|-yzna 113 (the) French (language); French ways <francuski #French
Ormian|-ka 1 Armenian (woman) <Ormianin ~SFX:fem
za-|gotow|-ywać 119 to bring to the boil <zagotować =zagotować ~ASP:ipf
kaszl|-ać 806 to cough (more often kaszleć) <kaszel #|(verb)
śniadać 32 to have breakfast (old-fashioned)
rzut|-ki 6 enterprising, go-ahead <rzucić #throw|(adjective)
dwor|-ka 1 lady-in-waiting <dwór ~SFX:fem #court|female
o-|sikać 51 to pee on (informal) <sikać #all over
siodł|-ać 22 to saddle <siodło =osiodłać #|(verb)
szczękać 22 to clatter, clank; to chatter (of teeth)
naj-|różn|-iejszy 139 all sorts of, the most varied <różny #the most|different|-er
prze-|win|-ić 269 to do wrong <wina #(faded)||(verb)
o-|chrypnąć 141 to go hoarse <chrypnąć =chrypnąć ~ASP:pf
ankiet|-ować 282 to poll, to survey <ankieta ~VRB:ować
bęcwał 657 blockhead (offensive)
błoc|-ić 382 to get (something) muddy <błoto =zabłocić #|(verb)
burk|-nąć 77 to grunt, to mutter <burczeć =burczeć ~VRB:once #grumble|once
cedzić 483 to strain; to drawl
chryp|-ieć 692 to be hoarse, to speak in a hoarse voice <chrypa #hoarseness|(verb)
chrypnąć 333 to grow hoarse =ochrypnąć
do-|karmić 150 to feed up, to give extra food <karmić =dokarmiać #extra
do-|pukać 51 (się) to knock until somebody opens <pukać #as far as
do-|skak|-iwać 221 to leap up (to), to reach with a jump <doskoczyć =doskoczyć ~ASP:ipf
do-|słuch|-ać 51 to listen to the end; (się) to make out, to detect (GEN) <słuchać =dosłuchiwać #to the end
do-|słuch|-iwać 221 (się) to listen for, to make out (GEN) <dosłuchać =dosłuchać ~ASP:ipf #to the end|listen
do-|sp|-ać 509 to sleep on a little longer; to get enough sleep (mostly with nie) <spać =dosypiać #to the end
do-|su|-nąć 222 to push up close; (się) to move closer <sunąć =dosuwać #up to
do-|suwać 22 to push up close; (się) to move closer <dosunąć =dosunąć ~ASP:ipf
do-|sypi|-ać 22 to sleep on a little longer; to get enough sleep (mostly with nie) <dospać =dospać ~ASP:ipf #to the end|sleep|(verb)
dowcip|-k|-ować 94 to crack jokes <dowcip ~VRB:ować #joke|little|(verb)
e-book 55 e-book
e-mail 145 email
esperan|-cki 6 Esperanto <esperanto ~ADJ:ski
głodn|-ieć 136 to get hungry <głodny =zgłodnieć ~VRB:eć #hungry
gryzmolić 530 to scrawl
guzdrać 782 (się) to dawdle (informal)
hacz|-yć 182 to catch, to snag (on: o) (informal) <hak #|(verb)
hip-hop 3 hip hop
hot-dog 329 hot dog
Island|-ka 1 Icelander (woman) <Islandia ~SFX:fem
jedn|-o-|języcz|-ny 0 monolingual <język ~CMP:compound #one||language
kamien|-ieć 136 to turn to stone <kamień =skamienieć ~VRB:eć #stone|become
kart|-k|-ować 94 to leaf through <kartka =przekartkować ~VRB:ować #page|(noun)
klin|-ować 94 to wedge <klin =zaklinować ~VRB:ować
knocić 382 to botch, to mess up (informal) =sknocić
kwaśn|-ieć 136 to go sour <kwaśny =skwaśnieć ~VRB:eć #sour|become
machinalny 0 mechanical (done without thinking)
mał|-o-|dusz|-ny 0 petty, small-minded <dusza ~CMP:compound #small||soul
mebl|-ować 94 to furnish <mebel =umeblować ~VRB:ować
na-|bieg|-ać 51 (się) to run about a lot <biegać #one’s fill
na-|chmurz|-yć 64 (się) to scowl, to frown <chmura #(faded)|cloud|(verb)
na-|cierpieć 308 (się) to suffer a great deal <cierpieć #one’s fill
nadganiać 22 to catch up on =nadgonić
na-|jeździć 897 (się) to drive or travel about a lot, until one has had enough of it <jeździć #one’s fill
naj-|kochań|-szy 139 dearest <kochany #the most|love|-er
naj-|prze-|różn|-iejszy 139 all sorts of, every kind of <przeróżny #the most|very|different|-er
na-|lep|-ić 150 to stick on <lepić #onto|stick|(verb)
na-|łykać 51 (się) to swallow a lot (of: GEN) <łykać #one’s fill
na-|my|-dl|-ić 560 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|siedz|-ieć 562 (się) to sit for ages, until one has had enough of it <siedzieć #one’s fill|sit|(verb)
na-|sp|-ać 509 (się) to sleep one’s fill (informal) <spać #one’s fill
na-|śmia|-ć 193 (się) to laugh a great deal <śmiać #one’s fill
na-|śmiec|-ić 228 to drop litter <śmiecić =śmiecić #a lot
na-|tańczyć 64 (się) to dance to one’s heart’s content <tańczyć #one’s fill
niejednokrotny 0 repeated
obe-|żreć 915 (się) to pig out (on: INS) (crude) <żreć =obżerać #too much
ob-|wieszać 22 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 923 to lead round, to outline <wodzić #around
od-|chrząk|-nąć 77 to clear one’s throat <chrząknąć #away
od-|holow|-ywać 119 to tow away <odholować =odholować ~ASP:ipf
od-|tłuśc|-ić 355 to degrease; to remove the fat from (food), to skim (milk) <tłusty =odtłuszczać ~VRB:ić #off
o-|gryźć 428 to gnaw, to nibble round <gryźć =ogryzać #all around
oszwabić 150 to swindle (informal, offensive to Germans)
ping-pong 55 table tennis
pod-|pi|-ć 438 (sobie) to have a drop too much <pić #a little
pod-|syp|-ać 192 to sprinkle a little underneath, to add a little more <sypać =podsypywać #under
pod-|syp|-ywać 119 to sprinkle a little underneath, to add a little more <podsypać =podsypać ~ASP:ipf
po-|kraj|-ać 444 to cut up, to slice (less common than pokroić) <krajać #done
po-|pamięt|-ać 51 to remember (as a threat: popamiętasz!) <pamiętać #done
po-|płak|-iwać 221 to cry a little, now and then <płakać ~ASP:ipf #a little
poważn|-ieć 136 to become serious <poważny =spoważnieć ~VRB:eć #serious|become
prywat|-yzować 94 to privatise <prywatny =sprywatyzować ~VRB:ować
przeciw-|ciężar 30 counterweight <ciężar #against|weight
prze-|kart|-k|-ować 62 to leaf through <kartkować =kartkować #through|page|(noun)
prze-|kraj|-ać 444 to cut in two (less common than przekroić) <krajać #through
prze-|magać 22 to overcome; (się) to force oneself <przemóc =przemóc ~ASP:ipf
prze-|mak|-ać 22 to get soaked, to let the wet in <przemoknąć =przemoknąć ~ASP:ipf #through|wet|keep …ing
prze-|ocz|-ać 22 to overlook <przeoczyć =przeoczyć ~ASP:ipf #||keep …ing
prze-|płakać 353 to cry (the time) away <płakać #through
przeważny 0 predominant
prze-|zięb|-iać 22 (się) to catch a cold <przeziębić =przeziębić ~ASP:ipf #||keep …ing
przy-|cisz|-ać 22 to turn down (the sound) <przyciszyć =przyciszyć ~ASP:ipf #||keep …ing
przy-|mów|-ić 150 to make a cutting remark (to: DAT); (się) to drop a hint (that one would like: o) <mówić #to somebody
przy-|tęp|-iać 22 to dull, to blunt <przytępić =przytępić ~ASP:ipf #||keep …ing
roze-|sp|-any 0 sleepy, still half asleep <spać ~PART:ny #getting going|sleep|…-ed
roz-|gorycz|-yć 15 to embitter; (się) to become bitter <gorycz #(faded)|bitterness|(verb)
roz-|kaszl|-eć 1028 (się) to start coughing and not be able to stop <kaszleć #starting
rozpogadzać 22 (się) to clear up (of the weather) =rozpogodzić
roz-|żarz|-ać 22 to make glow <rozżarzyć =rozżarzyć ~ASP:ipf #||keep …ing
rzezać 22 to cut, to carve (old word)
sap|-nąć 77 to gasp, to puff <sapać =sapać ~VRB:once #puff|once
s-|frustrować 59 to frustrate <frustrować =frustrować ~ASP:pf
s-|kwaśn|-ieć 83 to go sour <kwaśnieć =kwaśnieć #done|sour|become
smutn|-ieć 136 to grow sad <smutny =posmutnieć ~VRB:eć #sad|become
stęk|-nąć 77 to give a groan <stękać =stękać ~VRB:once #groan
szur|-nąć 272 to scrape, to shuffle (once); to shove, to fling (informal) <szurać =szurać ~VRB:once #shuffle|once
ś-|ciec 241 to drip, to run down <ciec =ściekać #down
T-shirt 9 T-shirt
temperować 94 to sharpen (a pencil) =zatemperować
u-|kraj|-ać 444 to cut off a slice (less common than ukroić) <krajać #away
u-|prac|-ować 62 (się) to tire oneself out with work (informal) <pracować #done
u-|trącać 22 to knock off; (informal) to scupper, to block <utrącić =utrącić ~ASP:ipf
u-|wiąz|-ywać 119 to tie up, to tether <uwiązać =uwiązać ~ASP:ipf
użalić 174 (się) to take pity (on: nad) <żal =użalać
w-|gapiać 22 (się) to stare, to gape (at: w) (informal) <gapić #into
w-|płat|-o-|mat 9 cash deposit machine <wpłata ~CMP:compound #in|pay||machine
wszystk|-o-|żer|-ca 44 omnivore ~CMP:compound #everything||devour
wy-|kle|-ić 631 to line, to paper (with something stuck on) <kleić =wyklejać #done
wy-|klej|-ać 22 to line, to paper (with something stuck on) <wykleić =wykleić ~ASP:ipf #||keep …ing
wy-|leżeć 270 to stay in bed with (an illness, until it is over); (się) to lie in bed for as long as one likes <leżeć #to the end
wy-|paplać 1173 to blab out (informal) <paplać #out
wy-|pląt|-ywać 119 to disentangle; (się) to get out (of: z) <wyplątać =wyplątać ~ASP:ipf
wy-|szczupl|-eć 83 to get slimmer <szczupleć #done
wz-|bronić 280 to forbid (formal) <bronić =wzbraniać #(faded)
za-|bujać 51 (się) to get a crush (on: w) (informal) <bujać #lost in it
za-|czerp|-ywać 119 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 270 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 51 to blink <mrugać =mrugać #starting
za-|skrzypieć 308 to creak, squeak <skrzypieć =skrzypieć #starting
za-|śnież|-yć 111 to cover with snow <śnieg #all over||(verb)
za-|świecać 22 to switch on (a light); (się) to light up, to come on <zaświecić =zaświecić ~ASP:ipf
zatarasować 62 to block (the way)
za-|temperować 62 to sharpen (a pencil) <temperować =temperować #done
za-|zięb|-iać 22 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 1209 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 4 a cold <zaziębić ~NOM:vn
z-|biedn|-ieć 83 to become poor <biednieć =biednieć ~VRB:eć #done|poor|become
ze-|szczupl|-eć 83 to slim down, to grow slimmer <szczupleć =szczupleć #done
z-|głośn|-ić 278 to turn up (the sound) <głośny ~VRB:ić #make
`,
families: `
trzeci 58 2
czwarty 46 9
piąty 46 15
szósty 78 24
siódmy 0 30
ósmy 1244 30
dziewiąty 46 42
dziesiąty 46 37
jedenasty 78 83
dwunasty 78 75
piętnasty 78 100
dwudziesty 78 47
pięćdziesiąty 46 120
setny 0 78
tysięczny 0 103
rezerwacja 2 65
organizacja 2 1
propozycja 2 7
decyzja 2 1
dyskusja 2 3
reakcja 2 5
instrukcja 2 26
obserwacja 2 16
operacja 2 5
kolacja 2 21
pensja 2 22
kondycja 2 51
konkurencja 2 13
okazja 2 2
promocja 2 11
legitymacja 2 60
restauracja 2 10
reklamacja 2 97
frekwencja 2 33
rewizja 2 82
audycja 2 34
kaucja 2 59
delegacja 2 40
dyrekcja 2 45
rewelacja 2 66
artysta 36 5
dentysta 36 42
okulista 36 103
gitarzysta 36 80
pianista 36 92
rowerzysta 36 58
motocyklista 36 76
programista 36 32
specjalista 36 12
recepcjonista 36 139
hazardzista 36 140
służbista 36 159
optymista 36 86
egoista 36 119
optymizm 3 48
egoizm 3 88
alkoholizm 3 69
rasizm 3 21
organizm 3 19
patriotyzm 3 35
komunizm 3 35
fizyka 24 14
fizyk 16 85
polityka 24 1
polityk 16 2
muzyk 16 15
informatyka 24 25
informatyk 16 58
historyk 16 22
elektryk 16 69
mechanik 16 42
technika 24 11
fabryka 24 11
praktyka 24 6
krytyka 24 12
psychologia 2 30
psycholog 375 24
biolog 1245 112
kardiolog 171 124
geografia 2 29
fotograf 68 20
praktyczny 8 26
polityczny 0 1
fizyczny 0 7
muzyczny 0 8
historyczny 0 5
klasyczny 8 12
romantyczny 8 26
elektryczny 0 10
chemiczny 0 15
ekologiczny 0 18
ekonomiczny 8 6
telefoniczny 0 26
kosmiczny 0 18
alergiczny 0 114
sympatyczny 8 48
patetyczny 8 142
specyficzny 0 27
energiczny 8 97
apetyczny 8 148
publiczny 0 1
fantastyczny 8 22
oryginalny 8 9
specjalny 0 2
lokalny 0 3
naturalny 8 4
nielegalny 0 14
idealny 8 4
oficjalny 0 5
kulturalny 8 15
genialny 8 19
aktualny 8 12
ewentualny 0 29
fatalny 8 44
popularny 8 4
regularny 8 24
ordynarny 8 125
legendarny 0 42
aktywny 8 8
agresywny 8 24
negatywny 0 12
intensywny 8 26
telewizyjny 0 9
policyjny 0 24
tradycyjny 0 8
rewolucyjny 0 39
okazyjny 0 151
informacyjny 0 12
promocyjny 0 47
wakacyjny 0 55
religijny 0 6
seryjny 0 42
awaryjny 0 45
egzaminacyjny 0 110
operacyjny 0 19
dyskusyjny 0 51
konstytucyjny 0 18
wtorek 29 15
czwartek 29 14
luty 1246 2
kwiecień 1247 3
czerwiec 108 2
lipiec 108 3
sierpień 356 3
wrzesień 554 2
październik 18 2
listopad 555 3
grudzień 1248 2
wigilia 2 42
opłatek 20 118
kolęda 33 68
pasterka 1 140
choinka 1 38
sylwester 538 41
żyletka 1 107
adidasy 84 161
ksero 1249 126
król 116 3
krawat 440 72
indyk 55 82
finka 1 160
japonki 137 161
węgierka 1 149
kajzerka 1 154
sylwetka 1 38
mecenas 53 72
judasz 1250 92
pomidor 42 38
kalafior 42 110
szlafrok 18 114
wihajster 212 158
rynek 29 2
ratusz 56 37
burmistrz 116 15
kantor 30 105
dywan 3 29
parasol 145 55
szlachta 21 49
żegnać 11 37
obcas 73 66
warsztat 9 14
sztuka 24 2
ogórek 20 38
kanapka 1 26
lunatyk 16 150
karawan 3 153
paragon 3 78
prezerwatywa 5 53
lektura 28 18
dres 3 58
pasta 179 35
data 21 5
transparent 9 57
magazyn 3 8
recepta 21 38
angina 5 136
baton 322 86
kran 3 82
hazard 35 67
konfident 34 133
kamera 28 9
smoking 13 118
fart 622 74
but 155 4
post 86 2
schować 38 31
obrazić 165 39
skończyć 15 2
wyjście 43 3
wejście 43 4
przejście 43 5
podejście 43 7
wschód 91 5
zachód 91 4
przychód 91 34
dochód 91 11
schody 84 20
obchody 84 161
chodnik 18 29
przechodzień 1251 64
pochodzenie 4 9
wyjazd 177 12
przyjazd 177 38
odjazd 177 97
dojazd 177 46
przejazd 177 28
zjazd 177 27
wjazd 177 41
objazd 177 107
najazd 177 69
pojazd 177 9
jazda 409 7
zajazd 177 96
podjazd 177 89
wniosek 29 4
donos 3 104
przenośnia 37 105
przenośny 0 56
nosze 512 89
podpis 3 17
opis 3 5
przepis 3 4
zapis 3 13
napis 3 7
wpis 3 7
spis 3 23
pismo 638 10
pisarz 31 10
pisemny 0 47
rękopis 3 82
czasopismo 638 20
popis 3 62
zadanie 4 2
zdanie 4 1
wydanie 4 5
podanie 4 20
dodatek 29 7
wydatek 29 17
sprzedaż 93 6
dane 1252 0
sprzedawca 44 22
nadawca 44 55
podatek 29 5
wydawca 44 26
przydatny 8 28
układ 35 4
wykład 35 20
przekład 35 57
zakład 35 6
skład 35 5
rozkład 35 26
wkład 35 23
przykład 35 1
wykładowca 44 34
zakładka 1 69
dokładny 8 17
okładka 1 17
odpowiedź 243 2
opowiadanie 4 16
rozmowa 117 2
zamówienie 4 20
wymowa 117 47
umowa 117 3
wypowiedź 243 5
zapowiedź 243 32
mowa 117 5
zmowa 117 94
wymówka 1 35
wybory 84 1
zbiór 81 11
odbiór 81 21
ubranie 4 9
przebranie 4 63
odbiorca 44 22
zebranie 4 22
powstanie 4 4
postój 639 62
stan 3 0
stanowisko 67 2
rozstanie 4 54
odkrycie 43 15
pokrywka 1 141
kryjówka 1 72
napój 120 25
picie 43 12
pijany 0 23
pijak 16 58
napiwek 29 100
przeżycie 43 14
żywy 49 9
żywność 7 15
użytkownik 16 2
odbicie 43 31
rozbitek 97 112
zabójca 44 36
boisko 67 19
przebój 120 47
podbój 120 68
nabój 639 62
wybój 120 153
dowód 91 3
przewód 91 35
przewodnik 16 22
bezprzewodowy 0 82
rozwód 91 32
zawód 91 13
powód 91 0
powodzenie 4 7
wprowadzenie 4 7
przeprowadzka 1 45
zawody 84 9
zawodnik 16 8
wojewoda 640 37
województwo 14 8
myśl 1253 7
pomysł 232 1
wymysł 232 72
przemysł 232 8
domysł 232 68
namysł 232 101
zmysł 232 39
umysł 232 12
bezmyślny 0 88
przesyłka 1 35
wysyłka 1 64
poseł 520 5
płyn 3 27
wpływ 3 2
przypływ 3 83
odpływ 3 77
upływ 3 44
pływalnia 37 125
płynny 8 53
wyciąg 13 61
ciąg 13 2
przeciąg 13 40
ściąga 61 140
czytanie 4 10
czytelnik 16 14
czytelnia 37 106
czytelny 8 74
nieczytelny 0 123
robota 491 6
robotnik 16 22
zarobki 433 161
wyrób 256 31
przeróbka 1 60
podróbka 1 105
wygląd 35 9
przegląd 35 20
przeglądarka 1 43
pogląd 35 6
światopogląd 35 67
wgląd 35 63
zakupy 84 11
wykup 3 98
kupiec 107 42
przekupny 0 155
okup 3 91
uczeń 1254 3
nauka 24 1
naukowiec 107 11
uczelnia 37 8
nauczka 1 111
mydło 115 49
zmywarka 1 98
myjnia 37 116
umywalka 1 130
mycie 43 37
przesiadka 1 105
osiedle 641 16
posiedzenie 4 27
siedzenie 4 25
siedziba 5 6
posada 33 38
zasada 33 1
przesada 33 26
obsada 33 38
osada 33 42
osad 35 64
sad 35 34
postawa 5 12
wystawa 5 9
przedstawienie 4 13
przedstawiciel 82 5
ustawa 5 1
dostawa 5 18
nastawienie 4 32
podstawa 5 1
podstawowy 0 2
zestaw 3 13
przystawka 1 82
stawka 1 17
występ 3 10
następny 0 2
następca 44 32
wstęp 3 21
przystępny 8 79
zastępca 44 21
postęp 3 17
ustępstwo 14 103
odstęp 3 70
dostęp 3 3
dostępny 8 4
podstęp 3 84
podstępny 8 113
przestępca 44 23
przestępstwo 14 10
przestępny 0 148
bieg 13 9
przebieg 13 15
zbieg 13 47
zabieg 13 18
obieg 13 38
ubiegły 50 23
biegacz 31 61
biegły 167 63
biegun 73 65
biegunka 1 77
rzut 9 17
rzutnik 18 144
wyrzut 9 58
odrzutowiec 108 101
zarzut 9 11
narzuta 21 140
przerzutka 1 138
rozrzutny 8 149
zrzutka 1 129
wypadek 29 2
przypadek 20 0
przypadkowy 0 27
spadek 29 12
upadek 29 11
wpadka 1 49
napad 35 34
odpady 84 17
opady 84 36
spadochron 3 79
powrót 271 3
zwrot 9 13
zwrotka 1 93
zwrotnik 18 157
odwrót 271 30
odwrotny 0 43
przewrót 271 73
wywrotka 1 144
zawrót 271 75
obrót 271 23
przelew 3 43
wylew 3 80
zalew 3 61
zlew 3 71
dolewka 1 157
nalewka 1 123
polewa 5 128
ulewa 5 111
lejek 20 139
utrzymanie 4 11
zajęcie 43 6
przyjęcie 43 7
przyjemny 8 20
przyjemność 7 11
wyjątek 29 9
pojęcie 43 4
pojemnik 18 50
ujemny 0 53
wynajem 559 46
pokaz 3 14
wskazówka 1 23
okaz 3 58
wykaz 3 39
przekaz 3 15
zakaz 3 7
nakaz 3 29
rozkaz 3 14
kazanie 4 39
przykazanie 4 62
ułamek 20 66
odłamek 20 112
przełom 3 28
załamanie 4 50
włamanie 4 64
włamywacz 31 134
odcinek 20 3
wycinek 20 109
przecinek 20 73
cięcie 43 27
związek 29 0
rozwiązanie 4 2
obowiązek 29 5
obowiązkowy 0 21
więzień 1255 14
więzienie 4 4
więź 243 31
wiązanka 1 137
połączenie 4 5
włącznik 18 131
załącznik 18 93
łącznik 18 64
łącze 100 54
podział 48 8
oddział 48 4
wydział 48 7
rozdział 48 12
przedział 48 33
przydział 48 69
udział 48 1
dział 48 13
działka 1 18
dzielnica 27 7
zmiana 5 0
zmienny 0 30
zamiana 5 14
zamiennik 18 96
wymiana 5 9
odmiana 5 17
przemiana 5 23
waga 61 9
uwaga 61 0
odwaga 61 15
odważny 8 25
przewaga 61 16
powaga 61 57
poważny 8 4
równowaga 61 25
znany 0 1
nieznany 0 13
znajomy 0 4
znajomość 7 16
uznanie 4 15
wyznanie 4 22
zeznanie 4 24
znawca 44 59
znak 13 3
znaczenie 4 2
przeznaczenie 4 21
znaczek 20 44
odznaka 24 41
oznaka 24 33
jednoznaczny 0 46
wspomnienie 4 8
upominek 29 126
niezapomniany 0 90
pomnik 18 10
pamięć 7 4
pamiątka 1 36
pamiętnik 18 30
prawy 0 6
prawo 14 0
prawda 33 0
prawnik 16 8
poprawny 8 30
sprawny 8 37
poprawka 1 24
naprawa 5 24
sprawa 5 0
sprawca 44 20
wyprawa 5 17
przyprawa 5 51
odprawa 1256 58
uprawa 5 22
oprawa 5 49
przeprawa 5 93
rozprawa 5 23
wprawa 5 93
ród 91 26
odrodzenie 4 50
rodzice 1257 1
rodzina 5 0
rodzinny 0 6
rodzeństwo 14 34
rodzaj 74 1
naród 91 3
narodowy 0 1
przyroda 114 17
uroda 33 35
poród 91 28
rodak 16 31
gra 346 0
gracz 31 11
nagranie 4 7
wygrana 158 14
rozgrywka 1 18
dogrywka 1 94
początek 29 1
początkowy 0 30
początkujący 17 50
klej 74 73
naklejka 1 43
sklejka 1 133
klejący 17 121
kleisty 78 148
napięcie 43 17
zapięcie 43 139
spięcie 43 118
spinacz 56 135
spinka 1 109
wspinaczka 1 66
napięty 46 67
rozpiętość 7 117
opona 5 28
przepona 5 136
nasyp 3 129
wysypka 1 88
wysypisko 67 88
zsyp 3 150
posypka 1 142
zaspa 5 130
posunięcie 43 58
przesunięcie 43 64
zasuwa 5 145
suwak 18 124
osuwisko 67 138
krój 120 92
przekrój 120 57
krawiec 107 86
krawcowa 158 142
skraj 74 43
krajowy 0 4
krajobraz 3 28
kraina 5 24
skrawek 20 79
zakręt 9 62
skręt 9 71
wykręt 9 156
przekręt 9 56
wkręt 155 138
nakrętka 1 133
kręty 46 114
krętacz 31 141
kręcony 19 58
zakręcony 19 101
nawyk 13 51
odwyk 13 106
przyzwyczajenie 4 59
zwyczaj 74 20
obyczaj 74 49
zwyczajny 8 21
nadzwyczajny 0 28
zwykły 167 4
niezwykły 50 15
sypiać 25 94
wyspany 0 149
niewyspany 0 149
zaspany 0 147
zasnąć 312 31
usnąć 273 131
przysnąć 273 157
uśpić 41 85
śpiący 17 56
senny 8 81
bezsenny 0 142
bezsenność 7 90
nasenny 0 128
śnić 337 37
przyśnić 278 134
śpiwór 459 127
sypialnia 37 29
śpioch 116 140
śpiączka 1 82
słuch 89 43
podsłuch 89 83
przesłuchanie 4 22
przysłuchiwać 354 149
słuchacz 31 41
słuchawka 1 29
posłuszny 8 79
nieposłuszny 0 144
posłuszeństwo 14 62
niesłychany 0 127
zagadnąć 77 159
zagadnienie 4 23
zgadnąć 358 39
odgadnąć 357 109
zagadka 1 31
zagadkowy 0 121
gadanie 4 35
gadka 1 75
wygadany 0 150
gaduła 125 148
gadatliwy 49 140
jadać 76 67
najedzony 19 148
podjadać 32 145
zajadać 25 130
jedzenie 4 3
niejadek 148 156
jadłospis 3 146
jadalnia 37 82
jadalny 0 81
niedźwiedź 418 29
śmiać 1258 9
śmiech 89 16
roześmiać 309 147
zaśmiać 193 120
uśmiać 193 149
pośmiać 193 77
wyśmiać 173 87
naśmiewać 315 100
śmieszny 8 7
śmieszyć 182 34
rozśmieszyć 64 120
ośmieszyć 15 114
pośmiewisko 67 103
uśmiechnąć 272 44
uśmiech 89 14
uśmiechnięty 46 63
wyczekiwać 166 92
oczekiwać 166 8
oczekiwanie 4 13
nieoczekiwany 0 70
poczekalnia 37 76
dzwon 3 45
dzwonek 20 42
wydzwaniać 32 136
dzwonnik 16 148
dzwonnica 27 135
liczyć 98 2
liczba 5 1
policzyć 15 41
obliczyć 15 72
przeliczyć 15 54
wyliczyć 15 57
zaliczyć 15 26
rozliczyć 15 71
doliczyć 15 99
odliczyć 15 112
naliczyć 15 126
podliczyć 15 145
wliczyć 15 112
liczny 8 6
nieliczny 0 27
niezliczony 19 62
licznik 18 50
liczebnik 18 148
obliczenie 4 41
rozliczenie 4 58
zaliczenie 4 79
zaliczka 1 95
razić 1259 60
wyrazić 165 15
wyraz 3 13
wyraźny 8 23
wyrażenie 4 24
wrażenie 4 4
wrażliwy 49 29
zarazić 165 40
zaraźliwy 49 111
zaraza 5 49
porazić 165 77
porażka 1 13
przerazić 165 119
przerażenie 4 77
obraza 5 23
obraz 3 2
obrazek 20 12
wyobrazić 165 10
wyobraźnia 37 21
urazić 165 59
uraz 3 32
uraza 5 137
odraza 5 129
rażący 17 97
mierzyć 98 27
miara 432 7
zmierzyć 15 27
przymierzyć 15 127
przymierzalnia 37 145
wymierzyć 15 52
wymiar 30 10
odmierzyć 15 154
namierzyć 15 100
przemierzyć 109 140
zamierzyć 15 159
zamierzać 426 10
zamiar 30 9
zmierzać 23 21
rozmiar 30 13
pomiar 30 32
nadmiar 30 51
nadmierny 0 41
umiar 30 78
spojrzeć 1260 8
spojrzenie 4 18
wejrzenie 4 105
podejrzewać 11 21
podejrzenie 4 30
podejrzany 0 17
podejrzliwy 49 144
przejrzysty 130 65
wzór 81 10
wzorowy 0 92
pozór 81 30
pozorny 0 99
niepozorny 0 117
nadzór 81 18
dozorca 44 123
przezorny 8 148
wzrok 13 17
zazdrość 7 55
zazdrosny 207 43
konać 23 123
koniec 190 0
kończyć 98 4
dokonać 38 6
wykonać 38 3
wykonanie 4 9
wykonawca 44 24
wykonalny 0 127
pokonać 38 10
przekonać 38 9
przekonanie 4 11
przekonujący 17 87
skonany 0 161
konieczny 0 12
dokończyć 15 40
zakończyć 15 5
zakończenie 4 7
ukończyć 15 22
wykończyć 15 51
wykończony 19 64
nieskończony 19 58
baczyć 342 122
przebaczyć 15 113
wybaczyć 15 14
niewybaczalny 0 144
baczny 8 149
baczność 7 97
dar 30 20
darzyć 422 73
zdarzyć 109 13
zdarzenie 4 11
wydarzyć 109 15
wydarzenie 4 3
obdarzyć 15 65
darować 63 55
podarować 10 43
darmowy 0 9
darmozjad 458 149
świadek 97 8
świadczyć 98 13
świadectwo 14 25
świadczenie 4 27
doświadczyć 15 36
doświadczenie 4 3
doświadczony 19 42
oświadczyć 367 37
oświadczenie 4 13
zaświadczenie 4 70
poświadczyć 15 107
wyświadczyć 15 154
świadomy 0 17
nieświadomy 0 69
świadomość 7 9
podświadomość 7 96
uświadomić 40 36
przeć 1261 18
oprzeć 175 7
oparcie 43 21
opór 81 14
poprzeć 175 22
poparcie 43 6
podeprzeć 642 102
podpora 226 100
wesprzeć 1262 35
wsparcie 43 4
uprzeć 275 120
uparty 140 73
upór 81 89
zaprzeć 175 112
zapora 226 57
wyprzeć 175 73
odeprzeć 642 68
odpór 81 147
odporny 8 46
odporność 7 42
spierać 315 87
spór 81 18
mknąć 591 147
zamknięcie 43 22
zamek 364 10
domknąć 88 140
przymknąć 88 121
przemknąć 77 141
wymknąć 72 109
umknąć 77 79
tknąć 272 116
dotknąć 88 17
dotyk 13 52
dotykowy 0 96
dotkliwy 49 95
potknąć 72 92
utknąć 72 67
zetknąć 72 86
natknąć 371 80
wetknąć 88 150
wtyczka 1 60
wytknąć 371 126
nietykalny 0 110
tkwić 337 29
niknąć 1263 156
zniknąć 1264 10
zniknięcie 1265 161
znikomy 0 67
uniknąć 371 14
nieunikniony 19 57
wyniknąć 1266 61
wynik 13 0
przeniknąć 88 118
przenikliwy 49 135
wniknąć 72 140
wnikliwy 49 116
zaniknąć 1267 122
zanik 13 69
nikły 167 98
chylić 1268 117
pochylić 52 82
pochyły 50 125
schylić 174 150
nachylić 52 89
przechylić 52 121
wychylić 52 131
odchylić 52 141
odchylenie 4 85
uchylić 52 54
przychylny 8 87
ukłon 3 100
skłonny 8 47
skłonność 7 42
pokłon 3 113
zasłona 5 43
odsłona 5 50
osłona 5 35
strzec 1269 44
dostrzec 465 29
postrzec 643 161
spostrzec 1270 131
spostrzeżenie 4 60
spostrzegawczy 17 140
postrzegać 11 20
przestrzec 643 150
przestrzegać 11 18
przestroga 225 99
ostrzec 465 68
ostrzeżenie 4 27
zastrzec 465 129
zastrzeżony 19 70
zastrzeżenie 4 45
straż 93 12
strażak 16 34
strażnik 16 23
stróż 421 65
ostrożny 8 62
kreślić 406 143
kreska 1 51
kres 3 36
określić 52 18
określony 19 10
określenie 4 10
nieokreślony 19 75
okres 3 1
okresowy 0 61
podkreślić 52 21
skreślić 52 80
wykreślić 52 107
wykres 3 38
przekreślić 52 135
zakreślić 52 145
zakres 3 5
czepić 292 155
czepiać 25 42
zaczepić 40 92
zaczepka 1 112
przyczepić 40 68
przyczepa 5 59
odczepić 40 101
uczepić 183 144
doczepić 40 139
stanowić 547 1
postanowić 194 11
postanowienie 4 28
zastanowić 634 17
zastanawiający 17 117
ustanowić 194 21
stanowczy 17 77
rwać 1271 100
przerwać 153 18
przerwa 5 8
nieprzerwany 0 124
zerwać 153 28
zryw 3 103
oderwać 153 45
urwać 153 59
urwisko 67 123
urwis 213 145
wyrwać 153 34
wyrwa 5 134
porwać 153 27
porwanie 4 38
porywacz 31 76
porywający 17 130
porywczy 17 138
rozerwać 153 91
rozrywka 1 21
rozrywkowy 0 45
poderwać 153 97
podryw 3 101
naderwać 153 154
oberwać 427 83
dorwać 427 79
wiara 432 5
wierzyć 240 1
uwierzyć 367 7
wierny 8 15
wierność 7 54
niewierny 0 80
powierzyć 15 44
zwierzyć 109 120
wierzyciel 82 97
niedowierzanie 4 101
niedowiarek 148 141
wiarygodny 8 33
niewiarygodny 0 56
chować 11 29
schowek 20 93
zachować 38 7
zachowanie 4 3
wychować 38 28
wychowanie 4 19
wychowawca 44 59
przechować 38 109
przechowalnia 37 136
pochować 38 41
ruch 89 1
ruszyć 15 10
poruszyć 15 32
wyruszyć 367 33
wzruszyć 15 109
wzruszenie 4 105
wzruszający 17 72
naruszyć 15 61
rozruch 89 92
odruch 89 59
ruchliwy 49 105
ruchomy 0 46
nieruchomy 0 107
nieruchomość 7 20
sąd 35 1
sądzić 211 5
osądzić 60 70
przesądzić 274 110
przesąd 35 111
przesądny 8 155
rozsądek 29 34
rozsądny 8 28
posądzić 60 137
sędzia 1272 4
sądowy 0 15
lot 9 7
wylot 9 57
odlot 9 79
przylot 9 108
zlot 9 52
nalot 9 41
ulotka 1 34
ulotny 8 126
latawiec 349 113
skoczyć 109 37
skakać 1273 29
skok 13 12
zaskoczyć 15 13
zaskoczenie 4 29
zaskakujący 17 39
podskoczyć 64 109
przeskoczyć 109 76
wyskoczyć 109 37
odskoczyć 64 153
wskoczyć 109 66
zeskoczyć 64 144
naskoczyć 64 142
skoczek 97 48
skocznia 37 66
skakanka 1 139
pędzić 211 68
pęd 35 61
spędzić 60 9
wypędzić 60 108
przepędzić 60 139
napędzić 202 148
napęd 35 31
rozpędzić 60 109
rozpęd 35 104
popędzić 1274 153
zapędzić 274 145
wić 244 88
winąć 1275 161
rozwinąć 163 21
rozwój 120 1
zawinąć 163 88
zawiły 133 115
owinąć 163 87
zwinąć 163 81
zwinny 8 130
zwój 120 76
nawinąć 163 143
podwinąć 163 136
przewinąć 163 103
uwinąć 222 159
wianek 20 110
czuć 317 1
czuwać 23 39
poczuć 151 21
poczucie 43 5
samopoczucie 43 47
uczucie 43 4
uczuciowy 0 96
odczuć 101 89
wyczuć 151 115
wyczucie 43 50
przeczuć 151 161
przeczucie 43 57
współczuć 317 35
współczucie 43 38
czuły 133 66
czułość 7 72
nieczuły 50 136
znieczulić 52 154
znieczulenie 4 74
uczulenie 4 104
uczulony 19 109
czujny 8 69
czujnik 18 43
czyn 3 16
czynić 288 6
uczynić 122 17
uczynek 29 58
uczynny 8 144
przyczynić 269 20
przyczyna 5 5
naczynie 4 25
czynnik 18 10
czynny 0 27
nieczynny 0 76
czynność 7 19
wyczyn 3 56
dobroczynny 0 84
złoczyńca 44 110
wóz 191 33
wózek 20 25
przewóz 191 45
przewoźnik 16 46
dowóz 191 129
wywóz 191 99
podwózka 1 156
nawóz 191 64
gonić 288 42
ganiać 25 123
dogonić 122 72
przegonić 280 119
wygonić 365 139
zagonić 280 151
pogonić 365 124
pogoń 121 41
goniec 618 119
nagonka 1 63
ogon 73 32
ogonek 20 100
trzeć 513 93
wytrzeć 175 99
wycieraczka 1 100
zetrzeć 1276 95
ścierka 1 143
starcie 43 23
przetrzeć 175 130
otrzeć 175 101
natrzeć 275 148
utrzeć 175 133
zatrzeć 175 101
dotrzeć 1277 6
tarcie 43 86
tarka 1 128
tartak 13 106
tworzyć 628 1
twór 81 61
stworzyć 279 3
stworzenie 4 9
utworzyć 279 8
utwór 81 10
wytworzyć 279 45
wytwórnia 37 40
odtworzyć 279 47
odtwarzacz 56 77
przetworzyć 279 81
przetwory 84 161
twórca 44 9
twórczy 17 36
twórczość 7 19
tworzywo 14 60
potwór 1278 25
potworny 8 89
nowotwór 81 38
twarz 93 2
groza 289 77
grozić 1279 12
groźba 1280 29
groźny 8 30
zagrozić 429 17
zagrożenie 4 6
odgrażać 22 155
pogróżka 1 101
domek 29 20
domowy 0 4
domownik 16 115
bezdomny 0 27
domator 26 152
rączka 1 41
ręczny 0 26
ręcznik 18 45
rękaw 73 49
rękawiczka 1 52
nóżka 1 57
nożny 0 16
nogawka 1 133
głowa 117 1
główka 1 51
główny 8 0
łamigłówka 1 133
kawiarnia 37 31
kawka 1 97
kawowy 0 131
kawiarka 1 149
księga 598 14
książeczka 1 69
księgarnia 398 43
księgowy 0 51
księgowość 7 77
lód 91 22
lody 84 26
lodowisko 67 84
lodowaty 46 114
lodowiec 108 77
lodziarnia 37 137
wódka 1 26
wodny 0 9
wodnisty 78 145
podwodny 0 45
wodospad 35 55
piekarz 31 93
piekarnia 37 65
piekarnik 18 69
pieczywo 14 84
pieczony 19 77
lek 13 6
lekarstwo 14 32
młodość 7 29
młodzież 93 5
młodziutki 6 138
starość 7 44
starzec 1281 50
staruszek 97 78
czysty 130 5
czystość 7 38
nieczysty 78 92
biel 293 52
białawy 0 152
białko 57 27
ziemia 1282 1
ziemniak 180 21
ziemski 6 34
podziemny 0 30
cudzoziemiec 107 47
słońce 79 5
słoneczko 57 68
słoneczny 8 16
słonecznik 18 98
pracownik 16 1
pracownia 37 31
pracowity 140 77
pracodawca 44 16
bezrobotny 0 35
gotowanie 4 40
gotowany 0 106
gotówka 1 29
Polka 1 31
polszczyzna 113 89
kwiaciarnia 37 129
cukiernia 37 96
pralnia 37 82
przebieralnia 37 145
wypożyczalnia 37 82
kopalnia 398 18
lotnisko 67 8
kąpielisko 67 112
targowisko 67 91
ognisko 67 39
schronisko 67 29
środowisko 67 2
psisko 67 154
kocisko 67 160
chłopisko 1283 160
domisko 67 161
psina 5 144
pralka 1 69
drukarka 1 60
ładowarka 1 68
koparka 1 123
suszarka 1 90
wyszukiwarka 1 36
odkurzacz 56 73
otwieracz 56 140
zapalniczka 1 107
budzik 18 75
czajnik 18 88
kucharz 31 54
malarz 31 42
bramkarz 31 40
ogrodnik 16 72
kierownik 16 17
urzędnik 16 12
rolnik 16 17
rolnictwo 14 17
tłumacz 31 25
właściciel 82 4
kierowniczka 1 104
sprzedawczyni 255 131
koleżanka 1 15
przyjaciółka 1 10
królowa 158 14
Amerykanin 233 11
Amerykanka 1 66
Warszawiak 16 78
Krakowianin 146 144
Niemiec 107 11
mieszkaniec 161 1
Europejczyk 16 46
radość 7 8
wolność 7 2
szybkość 7 36
wysokość 7 3
ciemność 7 27
samotność 7 32
przeszłość 7 9
wiadomość 7 1
bogactwo 14 25
dzieciństwo 14 15
królestwo 14 13
małżeństwo 14 7
sąsiedztwo 14 37
lenistwo 14 60
kotek 112 35
piesek 112 37
stolik 18 41
kluczyk 18 81
kwiatek 20 36
okienko 57 48
piwko 57 61
kartka 1 16
łyżeczka 1 73
serduszko 57 57
jabłuszko 57 127
oczko 57 45
myszka 1 45
Janek 97 65
Gosia 252 97
Kuba 1284 20
Bartek 97 65
Ola 519 42
Basia 252 67
Zosia 252 86
Wojtek 97 47
Ania 565 44
mamusia 252 48
tatuś 1285 46
pomidorowa 230 106
ogórkowa 230 143
grzybowa 230 117
owocowy 0 55
zimowy 0 17
mleczny 0 49
miejski 6 3
wiejski 6 14
morski 6 13
nadmorski 6 68
męski 6 10
ludzki 6 4
niebieski 6 10
boski 6 17
krakowski 6 21
dzienny 0 23
nocny 0 14
roczny 0 25
miesięczny 0 33
brodaty 46 130
skrzydlaty 46 128
piaszczysty 78 90
mglisty 130 118
górzysty 78 119
cierpliwy 49 72
płaczliwy 0 144
troskliwy 49 114
wątpliwy 49 55
pitny 0 80
słyszalny 0 125
widoczny 8 11
niemożliwy 0 12
bezpieczny 8 6
niebezpieczny 8 9
bezpłatny 0 36
bezradny 0 83
nieznajomy 0 51
najlepszy 139 161
malutki 6 31
cichutki 6 155
zielonkawy 0 144
słodkawy 0 155
szarawy 0 150
latający 17 41
pracujący 17 13
interesujący 17 12
męczący 17 59
niepalący 17 145
wierzący 17 39
tonący 17 112
płaczący 17 92
zamknięty 46 7
otwarty 46 3
smażony 19 80
zepsuty 46 53
listonosz 31 72
śrubokręt 440 135
korkociąg 13 137
gwiazdozbiór 81 133
językoznawca 44 117
krwiodawca 44 153
Wielkanoc 93 53
wszechświat 1286 28
popołudnie 79 29
przedpołudnie 79 148
przedwojenny 0 64
powojenny 0 72
przedszkole 641 20
przedpokój 120 118
przedmieście 43 38
podziemie 79 42
podręcznik 18 15
zagranica 27 25
zagraniczny 0 5
Pomorze 100 40
współpraca 27 3
współlokator 26 108
pradziadek 97 85
prawnuk 196 142
arcydzieło 400 65
nadwaga 61 77
nadgodziny 95 161
przeciwbólowy 0 82
mianownik 18 106
dopełniacz 56 138
celownik 18 60
biernik 18 146
narzędnik 18 149
miejscownik 18 157
wołacz 56 154
rzeczownik 18 86
czasownik 18 65
przymiotnik 18 85
przysłówek 20 150
zaimek 20 93
przyimek 20 143
przedrostek 20 146
przyrostek 20 154
podmiot 9 25
przedmiot 9 6
taki 6 0
niektóry 170 1
nijaki 6 92
wszelki 6 4
wszechstronny 8 84
wszechmogący 17 94
powszechny 8 8
powszedni 378 97
jakość 7 5
ilość 7 2
bylejakość 7 147
nicość 7 129
tożsamość 7 15
nikczemny 8 131
podstawówka 1 33
komórka 1 9
ciężarówka 1 29
mikrofalówka 1 99
pocztówka 1 72
żarówka 1 65
drożdżówka 1 135
kablówka 1 130
siatkówka 1 36
koszykówka 1 48
pomidorówka 1 160
osiemnastka 1 137
parapetówka 1 155
leniuch 116 149
łasuch 1287 157
maluch 298 58
kłamczuch 116 156
pieszczoch 116 157
grubas 53 78
brudas 53 140
mądrala 2 138
cwaniak 16 83
dzieciak 1288 10
biedak 16 70
nudziarz 31 158
szczęściarz 31 101
pechowiec 107 143
prośba 1289 13
służba 5 2
wróżba 5 122
rzeźba 5 33
modlitwa 5 13
bitwa 290 13
gonitwa 5 116
ratunek 29 39
kierunek 29 2
szacunek 29 5
pakunek 29 142
podarunek 29 113
poczęstunek 29 120
opatrunek 29 107
wołowina 5 80
wieprzowina 5 75
cielęcina 5 142
baranina 5 140
jagnięcina 5 142
dziczyzna 113 141
angielszczyzna 113 151
ojczyzna 113 12
drożyzna 113 156
starzyzna 113 159
bielizna 113 35
równina 5 75
nizina 5 92
kocię 156 143
kociak 55 105
szczeniak 55 77
kurczę 156 73
kurczak 55 22
kaczątko 57 146
lwiątko 57 153
słoniątko 57 159
niedźwiadek 112 129
pisklę 156 123
zwierzę 156 3
niemowlę 156 53
psi 58 42
koci 58 67
ptasi 58 71
wilczy 17 77
lwi 58 112
krowi 58 126
kozi 58 79
kurzy 17 121
rybi 58 124
lisi 58 122
koński 6 71
żółwi 58 148
boży 17 2
żartować 283 23
nocować 45 90
planować 12 5
kopiować 12 46
telefonować 45 148
parkować 45 60
głodować 157 94
skanować 12 80
lajkować 99 154
królować 157 89
panować 45 13
całować 12 29
żałować 102 15
realizować 12 18
krzyknąć 77 70
kichnąć 72 138
mrugnąć 72 109
machnąć 72 125
kliknąć 72 20
kopnąć 88 57
stuknąć 88 121
ziewnąć 72 158
dmuchnąć 72 155
szepnąć 77 136
trzasnąć 1290 144
zerknąć 72 58
błysnąć 273 137
bywać 25 11
miewać 22 67
pijać 636 120
czytywać 119 143
widywać 127 56
chadzać 22 149
siadywać 119 160
wieszać 11 63
powiesić 124 34
sadzać 625 133
poić 1291 140
topić 169 65
gasić 299 78
mrozić 1292 75
gubić 169 58
dorosły 373 7
zmarły 50 12
przyszły 50 6
zeszły 50 10
były 50 3
dojrzały 133 37
zgniły 50 85
zardzewiały 50 143
ocalały 50 55
trwały 133 17
upadły 50 70
doskonały 133 16
dwuletni 58 76
pięcioletni 58 83
jednorazowy 0 50
dwujęzyczny 0 98
dwupokojowy 0 154
pięciogwiazdkowy 0 145
pierwszorzędny 0 114
trójkąt 155 37
dwukropek 20 147
półwysep 1293 47
południe 79 6
północ 93 8
stulecie 79 25
tysiąclecie 79 60
stokrotka 1 121
stonoga 225 101
golibroda 640 154
dusigrosz 31 161
wiercipięta 21 161
włóczykij 104 151
obieżyświat 250 150
pędziwiatr 134 152
pasikonik 55 154
zawalidroga 225 160
czyścibut 34 161
mąciwoda 114 159
`,
rare: `
klucz 11
mleko 11
obiad 11
otrzymywać 11
pogoda 11
poruszać 11
powstawać 11
przenieść 11
przyznawać 11
rozwiązać 11
rzucać 11
stół 11
utrzymać 11
wiązać 11
wyjechać 11
zapisać 11
środa 11
któryś 12
objąć 12
oddawać 12
odkryć 12
opowiedzieć 12
poddać 12
powstrzymać 12
ptak 12
spadać 12
woleć 12
wpływać 12
wystąpić 12
zabierać 12
zarabiać 12
łamać 12
ciepły 13
dzwonić 13
herbata 13
kręcić 13
latać 13
nadać 13
odbierać 13
ogród 13
opierać 13
poczekać 13
przejąć 13
przekazywać 13
spędzać 13
ukazać 13
ukrywać 13
uprawiać 13
wpisać 13
wycieczka 13
wymyślić 13
wyrażać 13
wyłączyć 13
zadzwonić 13
zamykać 13
zastąpić 13
zimny 13
zmniejszyć 13
odnieść 14
padać 14
plaża 14
przynosić 14
rachunek 14
ruszać 14
udzielać 14
ustawić 14
wspomnieć 14
wyciągnąć 14
wygrywać 14
zapominać 14
śniadanie 14
biegać 15
doczekać 15
logo 15
nadejść 15
nagrać 15
paść 15
podnosić 15
powrócić 15
rozpoczynać 15
ukryć 15
chleb 16
obrażać 16
odmówić 16
pobić 16
podkreślać 16
przeprowadzać 16
przeżyć 16
płynąć 16
rodzić 16
udzielić 16
wykazać 16
wyobrażać 16
wyrzucić 16
wystawić 16
zadawać 16
złamać 16
dowodzić 17
posłuchać 17
przydać 17
przystanek 17
przywrócić 17
spacer 17
unikać 17
wskazać 17
wymieniać 17
zadać 17
zostawiać 17
dokonywać 18
leczyć 18
nieść 18
poczta 18
podróżować 18
powiązać 18
przenosić 18
tańczyć 18
usuwać 18
wesoły 18
wpłynąć 18
wynieść 18
wypowiadać 18
zakazać 18
zarobić 18
zdać 18
zmęczony 18
biec 19
ciągnąć 19
inżynier 19
nadchodzić 19
nagrywać 19
naprawić 19
nawiązać 19
nawiązywać 19
obowiązywać 19
odchodzić 19
odrzucić 19
odwrócić 19
wrzucić 19
wstać 19
wytrzymać 19
wyznaczyć 19
zajęty 19
zamienić 19
zaznaczyć 19
dotykać 20
krzesło 20
okulary 20
podziękować 20
ponieść 20
położyć 20
studiować 20
wstawać 20
zamówić 20
zapowiadać 20
cukier 21
pobrać 21
podchodzić 21
poddawać 21
przestawać 21
rozbić 21
ser 21
tramwaj 21
wypowiedzieć 21
czyjś 22
pobierać 22
popatrzeć 22
ukazywać 22
wyciągać 22
znieść 22
dworzec 23
gotować 23
kryć 23
lodówka 23
nauczycielka 23
pogadać 23
pokryć 23
poznawać 23
przechowywać 23
przyjeżdżać 23
pływać 23
upaść 23
wpadać 23
wyjeżdżać 23
wypadać 23
włączać 23
zawieść 23
znikać 23
znosić 23
ściągnąć 23
cichy 24
następować 24
odczuwać 24
poprawiać 24
wykazywać 24
włożyć 24
zaliczać 24
zapamiętać 24
docierać 25
lać 25
odciąć 25
odmawiać 25
pełen 25
polecieć 25
porzucić 25
przemyśleć 25
rozwiązywać 25
sprowadzać 25
sprowadzić 25
ułożyć 25
zachodzić 25
zapoznać 25
zauważać 25
denerwować 26
piec 26
rozgrywać 26
wytwarzać 26
jabłko 27
nastawić 27
przebić 27
przeglądać 27
przesyłać 27
przyciągać 27
układać 27
uwięzić 27
zatrzymywać 27
czyj 28
nabrać 28
odgrywać 28
oznaczyć 28
poczytać 28
ponosić 28
postępować 28
przyjrzeć 28
ubierać 28
usiąść 28
wrzucać 28
wyciąć 28
wypaść 28
wystawiać 28
zdjąć 28
głośny 29
kłaść 29
odkrywać 29
przebiegać 29
przekonywać 29
przeżywać 29
rozegrać 29
rysować 29
ważyć 29
zajrzeć 29
ściągać 29
dostrzegać 30
nałożyć 30
podpisywać 30
przejechać 30
przemawiać 30
rozpoznać 30
wnieść 30
wstawić 30
wypić 30
wyprowadzić 30
zapowiedzieć 30
ostrzegać 31
przerażać 31
przyzwyczaić 31
rozdawać 31
schodzić 31
wstrzymać 31
wykryć 31
apteka 32
odrzucać 32
pokrywać 32
poprowadzić 32
powracać 32
ująć 32
wyrzucać 32
zajść 32
doprowadzać 33
podejść 33
przełożyć 33
ubrać 33
uśmiechać 33
wpisywać 33
wsadzić 33
wychowywać 33
zapaść 33
zapisywać 33
długopis 34
nakładać 34
odpocząć 34
przystąpić 34
umyć 34
wybić 34
wynająć 34
zagrażać 34
zakupić 34
przesłać 35
przypadać 35
ubiegać 35
ułatwiać 35
wysłuchać 35
zalać 35
zejść 35
odbijać 36
omawiać 36
podłączyć 36
pojąć 36
polubić 36
przegrywać 36
przesadzać 36
rozpoznawać 36
rozważać 36
ułatwić 36
wkładać 36
wyjąć 36
zakochać 36
zamawiać 36
domyślać 37
donosić 37
nabierać 37
nakręcić 37
przywieźć 37
stwarzać 37
ujrzeć 37
ustawiać 37
wnosić 37
wyznaczać 37
zrzucić 37
czyścić 38
dojechać 38
narzucać 38
odczytać 38
przyczyniać 38
spisać 38
wbić 38
doznać 39
nakazać 39
osadzić 39
pociągnąć 39
przyciągnąć 39
przyglądać 39
wykupić 39
zamieniać 39
napić 40
naruszać 40
odegrać 40
powieść 40
przetwarzać 40
przypisać 40
wstąpić 40
zastępować 40
dogadać 41
napędzać 41
odbić 41
odłożyć 41
podbić 41
pokonywać 41
przepadać 41
przypaść 41
rozważyć 41
ustąpić 41
wymyślać 41
zaśpiewać 41
zjadać 41
napaść 42
odwracać 42
opadać 42
powstrzymywać 42
przerywać 42
przypisywać 42
siadać 42
wyłączać 42
obracać 43
powiększyć 43
przebrać 43
wciągnąć 43
wjechać 43
zaglądać 43
dołączać 44
grill 44
podtrzymywać 44
postanawiać 44
przejrzeć 44
przełamać 44
rozciągać 44
sadzić 44
wypisać 44
wyznawać 44
zgadywać 44
oddzielić 45
odkładać 45
odsunąć 45
umówić 45
wszcząć 45
zarzucać 45
chorować 46
myć 46
odpaść 46
pogorszyć 46
przekładać 46
przesunąć 46
suszyć 46
uchodzić 46
unosić 46
zaznaczać 46
naprawiać 47
odpoczywać 47
poczynać 47
przerobić 47
przybrać 47
rozdzielić 47
skłonić 47
ugotować 47
wliczać 47
wznosić 47
odpadać 48
odsłonić 48
wciągać 48
wycinać 48
zaskakiwać 48
dobrać 49
doświadczać 49
narodzić 49
posłać 49
przydzielić 49
rozpaść 49
ciąć 50
dopisać 50
nakazywać 50
przeważać 50
rozejść 50
ulepszyć 50
wyczuwać 50
wyrobić 50
wznieść 50
zarzucić 50
ściąć 50
namawiać 51
odliczać 51
odmienić 51
popaść 51
przepaść 51
przykryć 51
upadać 51
wynajmować 51
wyprowadzać 51
nadrobić 52
narzucić 52
niejeden 52
polać 52
przebiec 52
przewozić 52
rozłożyć 52
studentka 52
wyśmiewać 52
zakazywać 52
zważyć 52
odesłać 53
odtwarzać 53
przesuwać 53
przewieźć 53
wymawiać 53
zaprowadzić 53
dołożyć 54
kebab 54
starzeć 54
umawiać 54
unieść 54
wylecieć 54
związać 54
odcinać 55
skręcać 55
skłaniać 55
wmawiać 55
wypływać 55
wyruszać 55
wyskakiwać 55
zbić 55
odstawić 56
odłączyć 56
omówić 56
przetrzymywać 56
przybierać 56
spoglądać 56
wsiadać 56
wstawiać 56
wysadzić 56
wyznać 56
zasiadać 56
dorzucić 57
dożyć 57
nabijać 57
nastać 57
uświadamiać 57
wbijać 57
wsiąść 57
wybaczać 57
zalewać 57
zrywać 57
obciąć 58
pograć 58
wmówić 58
wykrywać 58
zjechać 58
zrzucać 58
namówić 59
przyłożyć 59
rozkładać 59
wieźć 59
wspinać 59
dobiec 60
lekceważyć 60
przebijać 60
przepisać 60
przewodzić 60
przysłać 60
przywracać 60
rozebrać 60
spływać 60
ujmować 60
wydzielać 60
wypłynąć 60
wysunąć 60
zawodzić 60
zawracać 60
zdejmować 60
dopaść 61
obrócić 61
posadzić 61
posunąć 61
przeciąć 61
przylecieć 61
sypać 61
wylać 61
wylewać 61
wyrabiać 61
wywieźć 61
zasłaniać 61
dobierać 62
domyślić 62
którykolwiek 62
nasuwać 62
odpisać 62
pojmować 62
przejeżdżać 62
przywiązywać 62
rozbijać 62
rozliczać 62
rozpadać 62
skręcić 62
wypisywać 62
obrać 63
odznaczyć 63
posuwać 63
przemówić 63
wyłożyć 63
zapadać 63
dokładać 64
narobić 64
oddzielać 64
podrzucić 64
posiedzieć 64
przebierać 64
przelać 64
przenikać 64
przewrócić 64
rozchodzić 64
skazywać 64
uprowadzić 64
ustępować 64
więzić 64
wydzielić 64
dojeżdżać 65
popadać 65
postąpić 65
rozdzielać 65
ujść 65
wyprawiać 65
dobić 66
odbiegać 66
przespać 66
rozstawić 66
zakochiwać 66
dobijać 67
donieść 67
obsadzić 67
odważyć 67
podbijać 67
pouczać 67
przesłuchać 67
uciąć 67
wykładać 67
zobowiązywać 67
odlecieć 68
oświadczać 68
przykleić 68
przystać 68
wozić 68
wyczyścić 68
wyrywać 68
zanikać 68
zawieźć 68
zbiec 68
zmywać 68
zmyć 68
bis 69
dorobić 69
odczytywać 69
odsyłać 69
przelecieć 69
wysiąść 69
zaciągnąć 69
zakryć 69
opaść 70
począć 70
przecinać 70
przestawić 70
przewijać 70
zasypiać 70
lekarka 71
odznaczać 71
pobiec 71
porywać 71
przesłuchiwać 71
wkleić 71
zabiegać 71
zaczekać 71
załamać 71
dotrzymać 72
odradzać 72
przykładać 72
nakryć 73
niczyj 73
połamać 73
przydawać 73
rozglądać 73
rozkazać 73
wysiadać 73
zesłać 73
nakręcać 74
odrobić 74
podtrzymać 74
przepływać 74
przerabiać 74
wytrzymywać 74
zanieść 74
dobiegać 75
obliczać 75
odjeżdżać 75
odprowadzać 75
odstąpić 75
osądzać 75
pociąć 75
porzucać 75
posypać 75
przeznaczać 75
rozstać 75
spisywać 75
upłynąć 75
wybijać 75
włamać 75
zawiązać 75
kroić 76
nawrócić 76
odprawiać 76
przemienić 76
przewracać 76
przypiąć 76
trio 76
wsadzać 76
zastać 76
zasłonić 76
oblać 77
wjeżdżać 77
zawrócić 77
fitness 78
popłynąć 78
przerzucić 78
wyspać 78
zacierać 78
zmyślić 78
dogadywać 79
rozdać 79
wstrzymywać 79
odjechać 80
rozbierać 80
rozciągnąć 80
ustanawiać 80
ustać 80
zasiąść 80
zażywać 80
zjeżdżać 80
napływać 81
odprawić 81
przyzwyczajać 81
wysuwać 81
załączyć 81
wytykać 82
fiński 83
obejść 83
podłożyć 83
rozejrzeć 83
rozprowadzać 83
wypierać 83
porobić 84
rozkręcić 84
stykać 84
wyliczać 84
wysypać 84
odpisywać 85
przemierzać 85
skrywać 85
wyjmować 85
zaciąć 85
zakrywać 85
kłaniać 86
nadrabiać 86
nakłonić 86
zatańczyć 86
zobowiązać 86
naciągać 87
podrywać 87
wkręcić 87
zanosić 87
zeznawać 87
odrabiać 88
pomówić 88
przybić 88
przyprowadzić 88
siąść 88
spinać 88
obić 89
ośmieszać 89
przeciągać 89
przepisywać 89
rozkazywać 89
zwijać 89
złączyć 89
napadać 90
przesadzić 90
upierać 90
wschodzić 90
zasypać 90
najść 91
obcinać 91
odprowadzić 91
okryć 91
osłaniać 91
podesłać 91
podjechać 91
podstawić 91
popisać 91
pouczyć 91
upływać 91
dorabiać 92
odkręcić 92
odwieźć 92
przeciągnąć 92
roznosić 92
wdawać 92
wyważyć 92
odsuwać 93
przywiązać 93
rozkręcać 93
wycierać 93
wymykać 93
załamywać 93
dodzwonić 94
najechać 94
odciągnąć 94
przelewać 94
przerzucać 94
przymierzać 94
wrobić 94
wylatywać 94
zapamiętywać 94
zbiegać 94
nadesłać 95
podpiąć 95
rozlać 95
wstępować 95
podkładać 96
popijać 96
posyłać 96
potrzymać 96
przywozić 96
zagadać 96
odsłaniać 97
rozpisać 97
wdać 97
zapiąć 97
zestawić 97
kleić 98
odjąć 98
pokręcić 98
przepłynąć 98
przełączyć 98
przyprawiać 98
przystępować 98
wnikać 98
wspiąć 98
wywiązać 98
zastawić 98
zeznać 98
zgrywać 99
przytrzymać 100
spiąć 100
ścinać 100
nawracać 101
ocierać 101
odrodzić 101
ograć 101
pokroić 101
rozwieść 101
ubić 101
upić 101
urywać 101
wskakiwać 101
zgrać 101
nastawiać 102
odmieniać 102
powierzać 102
wykręcić 102
zakręcić 102
doznawać 103
odkupić 103
przekręcić 103
wyczytać 103
wywrócić 103
zaczepiać 103
odpływać 104
podciągnąć 104
wlać 104
wysadzać 104
zlać 104
dopisywać 105
dotrzymywać 105
naciąć 105
obierać 105
podglądać 105
skryć 105
wypominać 105
zasadzić 105
nakłaniać 106
przekupić 106
rozpłakać 106
wklejać 106
wykańczać 106
przełączać 107
wymówić 107
przykrywać 108
rozciąć 108
odstawiać 109
podlewać 109
porażać 109
przydzielać 109
rozstawać 109
rozwodzić 109
wprawiać 109
zaciągać 109
osiąść 110
przeczekać 110
rozpisywać 110
rozrzucić 110
rozłączyć 110
osłonić 111
podsłuchiwać 111
ustawać 111
wywozić 111
wzruszać 111
zarażać 111
podrobić 112
przelatywać 112
nachodzić 113
nalać 113
odpłynąć 113
wybiegać 113
obłożyć 114
podciąć 115
przyklejać 115
rozjechać 115
rozmyć 115
spłynąć 115
uchylać 115
zażyć 115
zlewać 115
piąć 116
podłączać 116
rozesłać 116
zbijać 116
ścierać 116
umykać 117
wygadać 117
wywracać 117
dokupić 118
dopiąć 118
owijać 118
przemieniać 118
przymykać 118
upomnieć 118
zacinać 118
nabić 119
obrywać 119
odrywać 119
roznieść 119
rozśmieszać 119
słodzić 119
dorzucać 120
obrabiać 120
podkręcić 120
podrzucać 120
rozrywać 120
rozłamać 120
wodzić 120
wyżyć 120
zapinać 120
zawijać 120
załączać 120
dolać 121
obijać 121
przeskakiwać 121
przestawiać 121
wykupywać 121
zlecieć 121
najeść 122
podskakiwać 122
przyciąć 122
przyczepiać 122
wlewać 122
zapierać 122
dolecieć 123
naprowadzać 123
podsunąć 123
podsuwać 123
popisywać 123
przystawać 123
słać 123
wybiec 123
zajechać 123
dopadać 124
nacierać 124
odlatywać 124
osadzać 124
ożyć 124
rozpiąć 124
rozsypać 124
wprawić 124
wychylać 124
wykręcać 124
dopłynąć 125
grywać 125
nanieść 125
odpierać 125
podmienić 125
przekręcać 125
przyprawić 125
skleić 125
złączać 125
dowieźć 126
oblewać 126
obsadzać 126
odejmować 126
pochylać 126
przepowiadać 126
przylatywać 126
przysyłać 126
wzejść 126
zasuwać 126
zmyślać 126
naciągnąć 127
odsłuchać 127
oprawić 127
przejeść 127
ucinać 127
upominać 127
wkręcać 127
wyuczyć 127
zestawiać 127
doganiać 128
odczekać 128
przywyknąć 128
stąpać 128
odciągać 129
oddzwonić 129
polewać 129
potykać 129
przesiąść 129
przełamywać 129
przypłynąć 129
wszczynać 129
wymierzać 129
wysłuchiwać 129
chudnąć 130
rozlewać 130
rozpływać 130
sklejać 130
zlekceważyć 130
doczytać 131
podpierać 131
przepowiedzieć 131
wbiec 131
wyłamać 131
zasypywać 131
przechylać 132
upijać 132
wsypać 132
wywiązywać 132
naliczać 133
obdarzać 133
odłączać 133
odżyć 133
oprowadzać 133
podpaść 133
pospać 133
poświadczać 133
przycinać 133
przytrzymywać 133
wsunąć 133
doglądać 134
nawijać 134
obrobić 134
okrywać 134
ożywać 134
podcinać 134
posądzać 134
przebaczać 134
przeliczać 134
rozpędzać 134
rozsyłać 134
skreślać 134
wyprawić 134
dowozić 135
najeżdżać 135
napinać 135
obiec 135
przetrzymać 135
rozchorować 135
dostąpić 136
nalewać 136
odlać 136
podkręcać 136
popić 136
przekreślać 136
przesądzać 136
przybijać 136
rozprowadzić 136
sunąć 136
ubijać 136
wsłuchać 136
zawiązywać 136
zwierzać 136
nadjeżdżać 137
namierzać 137
odchylać 137
odlewać 137
osiadać 137
podjeżdżać 137
podpadać 137
podwieźć 137
przybiec 137
przypinać 137
zastawiać 137
łysieć 137
dolewać 138
nadsyłać 138
oprowadzić 138
rozłączać 138
wbiegać 138
odpiąć 139
podbiec 139
podpinać 139
przeczuwać 139
przeprawić 139
przeważyć 139
przyprowadzać 139
rozlecieć 139
zapoznawać 139
znieczulać 139
nagadać 140
napłynąć 140
niewart 140
odstępować 140
rozruszać 140
spostrzegać 140
wsuwać 140
wyjadać 140
wzbić 140
włamywać 140
zagadywać 140
zastrzegać 140
zsunąć 140
dosiadać 141
nakleić 141
nanosić 141
odkręcać 141
ogrywać 141
osunąć 141
podciągać 141
podrabiać 141
podstawiać 141
wtykać 141
zsyłać 141
naprowadzić 142
obgadywać 142
obmyć 142
oduczyć 142
przecierać 142
przesiadać 142
rozmyślić 142
wczytać 142
zakleić 142
zasiedzieć 142
zgadać 142
nakrywać 143
objechać 143
poganiać 143
rozpinać 143
rozrabiać 143
wczytywać 143
wypędzać 143
dopływać 144
gorąco 144
opływać 144
podsłuchać 144
zakręcać 144
ciemnieć 145
dostawić 145
douczyć 145
naklejać 145
obsypać 145
odkleić 145
okupić 145
przekupywać 145
przesłonić 145
rozcinać 145
rozpłynąć 145
zastawać 145
zawozić 145
zsuwać 145
doliczać 146
nastawać 146
obmyślać 146
podbierać 146
przeganiać 146
przemykać 146
rozjeżdżać 146
rozmywać 146
zżyć 146
obgadać 147
odmierzać 147
odmłodzić 147
podbiegać 147
podlać 147
przesypiać 147
przykręcić 147
przypływać 147
rozrzucać 147
rozstawiać 147
dograć 148
dożywać 148
nasunąć 148
nasłuchać 148
oddzwaniać 148
powodzić 148
przystawiać 148
przystawić 148
rozwozić 148
wezbrać 148
wsłuchiwać 148
wybielić 148
wymyć 148
wysypiać 148
wyłamywać 148
zaspać 148
nadjechać 149
obmyślić 149
odwozić 149
odżywać 149
przedzielić 149
przegadać 149
przesłaniać 149
rozklejać 149
rozsypywać 149
ubiec 149
wyganiać 149
wyjrzeć 149
zaprowadzać 149
czyjkolwiek 150
dociągnąć 150
nacinać 150
nająć 150
namyślić 150
obiegać 150
podsyłać 150
posypywać 150
przystanąć 150
rozczytać 150
rozsuwać 150
schylać 150
wykroić 150
związywać 150
dokręcić 151
dosiąść 151
nadpisać 151
objeżdżać 151
odespać 151
odgadywać 151
przejadać 151
ulecieć 151
wsypywać 151
wykreślać 151
wzbijać 151
zmówić 151
natykać 152
odklejać 152
odkupywać 152
opłynąć 152
osuwać 152
przysunąć 152
przyuczyć 152
rozmienić 152
wyważać 152
wzbierać 152
zamyślić 152
krajać 153
naczytać 153
obmywać 153
podejrzeć 153
podmieniać 153
podpłynąć 153
przepić 153
przepędzać 153
rozgadać 153
urażać 153
wypomnieć 153
wysypywać 153
zajeżdżać 153
dosypać 154
nachylać 154
napiąć 154
odzwyczaić 154
okleić 154
oprawiać 154
podebrać 154
podjeść 154
podwozić 154
przekroić 154
przemyć 154
przeprawiać 154
przykręcać 154
ulatywać 154
wrabiać 154
zapędzać 154
dolatywać 155
objadać 155
odpinać 155
odłamać 155
opić 155
podpływać 155
przemywać 155
rozsunąć 155
uprowadzać 155
wpiąć 155
wymywać 155
zakreślać 155
zasunąć 155
zdzwonić 155
bieleć 156
doczepiać 156
domykać 156
dosłać 156
najmować 156
niewychowany 156
obsypywać 156
przybiegać 156
przysypiać 156
suwać 156
ucierać 156
ukłonić 156
zaganiać 156
zakupywać 156
czerwienieć 157
dokańczać 157
dosypywać 157
dosłyszeć 157
nadpisywać 157
odsłuchiwać 157
odważać 157
podprowadzić 157
przysuwać 157
rozbiec 157
siwieć 157
uwijać 157
wkupić 157
zeskakiwać 157
docinać 158
dokręcać 158
dopinać 158
dostawiać 158
nasypać 158
odbiec 158
podmywać 158
przedzwonić 158
przepijać 158
przyuczać 158
rozbiegać 158
rozkleić 158
rozlatywać 158
ułamać 158
wpinać 158
wyjeść 158
zamyślać 158
zsiadać 158
zsiąść 158
dojadać 159
dostępować 159
młodnieć 159
nadbiegać 159
najadać 159
namyślać 159
nawyknąć 159
odczepiać 159
odskakiwać 159
odsypiać 159
odwiązać 159
podkupić 159
podliczać 159
podwijać 159
przesypać 159
przesypywać 159
rozmieniać 159
wyczytywać 159
wykrawać 159
zaczytywać 159
zaklejać 159
dociąć 160
dogrywać 160
dojeść 160
domyć 160
dopijać 160
dopić 160
nadłożyć 160
niepalenie 160
objeść 160
obmawiać 160
oduczać 160
odwiązywać 160
odłamywać 160
oklejać 160
opijać 160
podmyć 160
podprowadzać 160
przedzielać 160
przestąpić 160
przestępować 160
przysłuchać 160
rozrobić 160
rozwieźć 160
ukroić 160
wyświadczać 160
zmawiać 160
dociągać 161
doczytywać 161
dodzwaniać 161
dokupywać 161
domawiać 161
domywać 161
domówić 161
dosyłać 161
douczać 161
naczekać 161
nadbiec 161
nadkładać 161
nadpłynąć 161
nadpływać 161
nakupić 161
nasypywać 161
nawykać 161
nieupoważniony 161
obkładać 161
obmówić 161
odczekiwać 161
odwykać 161
odwyknąć 161
odzwyczajać 161
okupywać 161
podkupywać 161
przeczekiwać 161
przesłyszeć 161
przeuczać 161
przeuczyć 161
przywykać 161
rozczytywać 161
rozdzwonić 161
rozgadywać 161
rozłamywać 161
ujechać 161
ułamywać 161
wi-fi 161
wkupywać 161
zaczytać 161
zasłuchać 161
zdzwaniać 161
zsypać 161
zsypywać 161
zżywać 161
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
dochodzić vn=dochodzenie pp=dochodzony ap=dochodząc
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
przespać vn=przespanie pp=przespany
zaspać pp=zaspany
wysłuchać pp=wysłuchany
wysłuchiwać pp=wysłuchiwany
podsłuchać pp=podsłuchany
podsłuchiwać pp=podsłuchiwany
przesłuchać pp=przesłuchany
przesłuchiwać pp=przesłuchiwany
odsłuchać pp=odsłuchany
zasłuchać pp=zasłuchany
wsłuchać pp=wsłuchany
pogadać vn=pogadanie
rozgadać pp=rozgadany
wygadać vn=wygadanie pp=wygadany
dogadać vn=dogadanie pp=dogadany
przegadać pp=przegadany
obgadać vn=obgadanie
zjadać pp=zjadany
przejeść pp=przejedzony
wyśmiewać pp=wyśmiewany
ośmieszać pp=ośmieszany
oddzwonić vn=oddzwonienie
obliczać pp=obliczany
przeliczać pp=przeliczany
wyliczać pp=wyliczany
zaliczać pp=zaliczany
rozliczać pp=rozliczany
doliczać pp=doliczany
odliczać pp=odliczany
naliczać pp=naliczany
wliczać pp=wliczany
wyrażać pp=wyrażany
obrażać pp=obrażany
wyobrażać pp=wyobrażany
przymierzać pp=przymierzany
wymierzać pp=wymierzany
odmierzać pp=odmierzany
namierzać pp=namierzany
ujrzeć vn=ujrzenie imps=ujrzano
podejrzeć vn=podejrzenie pp=podejrzany
dokonywać pp=dokonywany
wykonywać pp=wykonywany
pokonywać pp=pokonywany
przekonywać pp=przekonywany
wykańczać pp=wykańczany
obdarzać pp=obdarzany
doświadczać pp=doświadczany
uświadamiać pp=uświadamiany
opierać pp=opierany
popierać pp=popierany
wspierać pp=wspierany
wypierać pp=wypierany
dotykać pp=dotykany
wytykać pp=wytykany
unikać pp=unikany
odchylać pp=odchylany
uchylać pp=uchylany
nakłaniać pp=nakłaniany
zasłaniać pp=zasłaniany
odsłaniać pp=odsłaniany
osłaniać pp=osłaniany
dostrzegać pp=dostrzegany
spostrzegać pp=spostrzegany
ostrzegać pp=ostrzegany
określać pp=określany
podkreślać pp=podkreślany
wykreślać pp=wykreślany
zaczepiać pp=zaczepiany
przyczepiać pp=przyczepiany
doczepiać pp=doczepiany
zastanawiać imps=zastanawiano
ustanawiać pp=ustanawiany
przerywać pp=przerywany
zrywać pp=zrywany
odrywać pp=odrywany
urywać pp=urywany
wyrywać pp=wyrywany
porywać pp=porywany
rozrywać pp=rozrywany
podrywać pp=podrywany
powierzać pp=powierzany
zachowywać pp=zachowywany
wychowywać pp=wychowywany
przechowywać pp=przechowywany
ruszać pp=ruszany
poruszać pp=poruszany
naruszać pp=naruszany
osądzać pp=osądzany
posądzać pp=posądzany
polecieć vn=polecenie
zlecieć vn=zlecenie
przelecieć vn=przelecenie
zaskakiwać pp=zaskakiwany
spędzać pp=spędzany
wypędzać pp=wypędzany
napędzać pp=napędzany
rozpędzać pp=rozpędzany
rozwijać pp=rozwijany
zawijać pp=zawijany
owijać pp=owijany
zwijać pp=zwijany
nawijać pp=nawijany
przewijać pp=przewijany
odczuwać pp=odczuwany
wyczuwać pp=wyczuwany
przywieźć vn=przywiezienie pp=przywieziony
przywozić vn=przywożenie pp=przywożony pa=przywożący ap=przywożąc
odwieźć vn=odwiezienie pp=odwieziony
odwozić vn=odwożenie pp=odwożony ap=odwożąc
zawieźć vn=zawiezienie pp=zawieziony
zawozić ap=zawożąc
przewieźć vn=przewiezienie pp=przewieziony
przewozić vn=przewożenie pp=przewożony pa=przewożący ap=przewożąc
dowieźć vn=dowiezienie pp=dowieziony
dowozić vn=dowożenie pp=dowożony pa=dowożący ap=dowożąc
wywieźć vn=wywiezienie pp=wywieziony
wywozić vn=wywożenie pp=wywożony pa=wywożący ap=wywożąc
podwieźć vn=podwiezienie
podwozić vn=podwożenie
rozwieźć vn=rozwiezienie
rozwozić vn=rozwożenie ap=rozwożąc
ścierać pp=ścierany
stwarzać pp=stwarzany
wytwarzać pp=wytwarzany
odtwarzać pp=odtwarzany
przetwarzać pp=przetwarzany
`,
alone: `
abdykować apelować aspirować awanturować baczyć balansować bankrutować bazować bać beczeć bekać beknąć biadolić biec biednieć biegać bieleć biwakować
blednąć blefować blogować boleć borykać braknąć bredzić brnąć brodzić brzmieć brzęczeć buchać bulgotać bywać być błaźnić błyskać błysnąć błyszczeć
błądzić błąkać chadzać chichotać chmurzyć chodzić chorować chrapać chrypieć chrypnąć chrząkać chrząknąć chudnąć chybiać cichnąć ciec ciemnieć ciążyć
cuchnąć czatować czerwienieć czołgać czuwać czyhać dachować dbać debatować debiutować delektować dobiec dobiegać dobrnąć dodzwaniać dodzwonić doigrać
dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolatywać dolecieć dolegać domagać domyślić dopomóc dopukać dopłynąć dopływać dorastać
dorównywać doskakiwać doskoczyć doszukać doszukiwać dosłużyć dotrwać dotyczyć dowcipkować dowiadywać dowiedzieć dowierzać dozwalać drgać drgnąć
droczyć drożeć drwić dryfować drzemać drętwieć drżeć dumać dychać dymić dyszeć działać dziękować dzwonić dąsać dążyć eksperymentować eksplodować
emigrować ewoluować fantazjować figurować flirtować funkcjonować galopować gapić gasnąć gawędzić gdybać gestykulować ginąć ględzić gnić gorączkować
gospodarować graniczyć gratulować grozić grzeszyć grzmieć gustować guzdrać gęstnieć głodnieć głodować głuchnąć głupieć główkować harcować harować
hałasować hulać igrać imać imigrować imponować imprezować ingerować interweniować intrygować istnieć iść jawić jaśnieć jechać jeździć jąkać jęczeć
jęknąć kamienieć kandydować kapać kaszlać kaszleć kazać kibicować kichać kichnąć kipieć klaskać klęczeć klękać klęknąć kolidować konać koncertować
konkurować kontratakować kopulować korespondować korzystać kpić krakać kroczyć krzepnąć krztusić krzyczeć krzyknąć krzątać królować krążyć kucać
kucnąć kuleć kursować kwaśnieć kwiczeć kwitnąć kłaniać kłapać kłusować lamentować latać lec lecieć lenić leźć leżeć lgnąć lądować lękać maleć
manewrować marnieć marudzić marznąć maszerować mawiać mdleć medytować merdać miauczeć mieszkać mignąć migotać migrować milczeć mięknąć mknąć modlić
moknąć mrugać mrugnąć musieć muzykować myśleć myślić móc mądrzeć młodnieć nabiegać nacierpieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać
nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najeździć najść nakrzyczeć nalegać należeć namyślać namyślić naoglądać napatrzeć napatrzyć
napracować napłakać napłynąć napływać naradzać naradzić narastać narzekać nasiedzieć naskoczyć naspać nasrać nastawać nastać nastąpić następować
naszukać natańczyć natrafiać natrafić nawykać nawyknąć naśmiać naśmiewać niedowidzieć niknąć nurkować obawiać obcować obejść obfitować obradować
obstawać obywać ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać oddzwaniać oddzwonić odechciewać odechcieć odejść odetchnąć odezwać
odgrażać odjechać odjeżdżać odkochać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć odpukać odpłynąć odpływać odrastać odrzec
odskakiwać odskoczyć odwdzięczać odwdzięczyć odwykać odwyknąć odzywać odżywać odżyć ogłuchnąć omdleć opiekować opustoszeć oscylować osiadać osiwieć
osiąść oszaleć osłabnąć osłupieć owdowieć owocować oślepnąć ożywać ożyć pachnieć padać panikować panować paradować parskać parsknąć patrzeć patrzyć
pałętać paść pełzać pełznąć pierdnąć pierdzieć piszczeć piąć pleśnieć plotkować plunąć pluskać pluć pobiec pobiegać pobyć pobłażać pochlebiać
pochodzić pochorować pociemnieć poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać podjeżdżać podkochiwać podlatywać podlecieć
podlegać podlizać podlizywać podobać podołać podpadać podpłynąć podpływać podróżować podskakiwać podskoczyć podyskutować podziałać podziękować podążać
podążyć pogadać pogratulować pograć pogrywać pojawiać pojawić pojechać pojeździć pokutować pokłonić polec polecieć polegać polemizować polować
pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować popłacać popłakać popłakiwać popłynąć popływać porastać
porozmawiać porozumiewać porozumieć posiedzieć posiwieć poskarżyć poskutkować posmutnieć pospacerować pospać posprzeczać postarać postarzeć postąpić
postępować poszczycić poszczęścić poszperać poszybować posługiwać posłużyć potakiwać potanieć potknąć potrwać powalczyć poważnieć powiać powiewać
powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić połyskiwać pościć poślizgnąć pośliznąć
pośmiać pośredniczyć pożyć pożółknąć pracować promieniować prosperować przechadzać przechodzić przeciekać przeciwdziałać przeczyć przedostawać
przedostać przejęzyczyć przejść przekomarzać przemakać przemawiać przemijać przeminąć przemknąć przemykać przemówić przepadać przepaść przesiadać
przesiąkać przesiąść przestać przeszkadzać przeszkodzić przewinić przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przydarzać
przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przylatywać przylecieć przylegać przymilać przymówić przynależeć przypadać
przypatrywać przypatrzyć przypaść przypierdolić przypłynąć przypływać przyrastać przysiadać przysiąść przysnąć przystanąć przystawać przystać
przystąpić przystępować przysypiać przysłuchać przysłuchiwać przysługiwać przysłużyć przytakiwać przytaknąć przytrafiać przytrafić przytyć przywidzieć
przywykać przywyknąć przyświecać puchnąć pukać pulsować pustoszeć pyskować pójść pękać płakać płonąć płynąć pływać randkować rdzewieć reagować
rezydować rezygnować rosnąć rozbiec rozbiegać rozbrzmiewać rozbrzmieć rozchodzić rozejrzeć rozejść rozglądać rozglądnąć rozkazać rozkazywać rozkwitać
rozlatywać rozlec rozlecieć rozlegać rozmawiać rozmijać rozminąć rozmyślać rozpaczać rozpadać rozprawiać rozprawić rozpływać rozrastać rozsiąść
rozstawać rozstać rozstępować rozszaleć rozumować runąć ryczeć rywalizować ryzykować rzygać ręczyć rżeć sapać sapnąć schlebiać schnąć schodzić
schudnąć siadać siadywać siedzieć sikać siwieć siąść sięgać sięgnąć skakać skamienieć skinąć skoczyć skorzystać skrzypieć skutkować skwaśnieć skłamać
smutnieć spacerować spadać spamować spać spaść spekulować spiskować spleśnieć splunąć spoczywać spocząć spodobać spoglądać spojrzeć spoważnieć
spowolnieć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać spudłować spóźniać spłonąć spłynąć spływać srać stanieć stanąć starać starczać starczyć
startować starzeć stawać stać stchórzyć sterczeć stopnieć strajkować stronić strzykać stwardnieć stygnąć stąpać stąpić stękać stęknąć swędzieć syczeć
sypiać szaleć szczekać szczupleć szczękać szczęścić szemrać szkodzić szperać sztywnieć szumieć szurać szwankować szydzić sąsiadować słabnąć służyć
słynąć tajać tanieć tchórzyć telefonować tkwić tonąć topnieć towarzyszyć triumfować troszczyć trudnić trwać tryskać trysnąć trzepotać trzeźwieć tupać
tupnąć twardnieć tweetować twierdzić tyrać tyć tęsknić ubolewać ubywać ubyć uchodzić ucichnąć uciec uciekać uczestniczyć ufać uganiać ujść uklęknąć
ukłonić ulatniać ulatywać ulec ulecieć ulegać ulitować ulotnić ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać uprzeć upłynąć
upływać urzędować usiedzieć usiąść usiłować uskarżać usnąć ustawać ustać usychać utknąć utonąć utyć uwierać uwierzyć uwijać uwinąć uwłaczać uśmiać
uśmiechać użalać użalić wagarować walczyć warczeć wariować warknąć wałęsać wbiec wbiegać wchodzić wczołgać wczuwać wczuć wdrapać wdrapywać wdzierać
wedrzeć wejść westchnąć wgapiać wgryzać wgryźć wiać widnieć wierzyć winszować wiosłować wisieć wiwatować więdnąć wjechać wjeżdżać wkraczać wkradać
wkraść wkroczyć wkupić wkupywać wlatywać wlecieć wleźć wnikać wniknąć wojować woleć wpadać wpraszać wprosić wpłynąć wpływać wrzasnąć wrzeszczeć wrzeć
wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współdziałać współistnieć współpracować współżyć wstawać wstać wstąpić wstępować wsłuchiwać
wtargnąć wybiec wybiegać wybrnąć wybrzydzać wybuchać wybuchnąć wychodzić wychudnąć wyciec wyciekać wydarzać wydobrzeć wydurniać wyemigrować wygasać
wygasnąć wygłupiać wygłupić wyjechać wyjrzeć wyjść wykipieć wykluwać wyknąć wykraczać wylecieć wylegiwać wyleźć wylądować wymachiwać wymierać wymigać
wymigiwać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść wypłynąć wypływać wyrastać wyrzekać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać
wystarczyć wystartować wystąpić występować wysychać wysypiać wyszaleć wyszczupleć wyszumieć wytrwać wytrzeźwieć wyzbywać wyzdrowieć wyć wyłazić
wyłysieć wyślizgnąć wzbierać wzdychać wzejść wzlatywać wzlecieć wzrastać wzrosnąć wątpić wędkować wędrować włazić wślizgiwać wślizgnąć wżyć zaapelować
zabiegać zaboleć zabraknąć zabrnąć zabrzmieć zabłysnąć zabłądzić zachichotać zachodzić zachorować zaczekać zadebiutować zadośćuczynić zadrwić zadrżeć
zadziałać zadzwonić zagalopować zaginąć zaglądać zagościć zagrażać zagrzmieć zagłosować zaimponować zaistnieć zajrzeć zająknąć zajęczeć zajść
zakochiwać zakpić zakradać zakrawać zakraść zakrzyknąć zakwitać zalatywać zalegać zależeć zamachnąć zamartwiać zamiauczeć zamierać zamilknąć zamrugać
zamrzeć zaniemówić zanikać zaniknąć zanurkować zaopiekować zaowocować zapadać zapanować zapiszczeć zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć
zaradzić zardzewieć zareagować zaryzykować zasiadać zasiąść zaskrzypieć zasnąć zastrajkować zastygać zasychać zasypiać zaszaleć zaszczekać zaszkodzić
zasługiwać zasłynąć zatelefonować zatriumfować zatroszczyć zatweetować zaufać zawahać zawalczyć zawisnąć zawitać zawyć zawędrować zaśmiać zażartować
zażyczyć zbaczać zbiec zbiednieć zbiegać zblednąć zdechnąć zdołać zdrowieć zdrożeć zdrzemnąć zdrętwieć zdychać zdzwaniać zdzwonić zdążać zdążyć zejść
zelżeć zemdleć zemrzeć zerkać zerknąć zeskakiwać zeskoczyć zesrać zestarzeć zeszczupleć zesztywnieć zezwalać zezwolić zgadzać zgasnąć zginąć zgnić
zgrzeszyć zgrzytać zgęstnieć zgłodnieć zgłupieć ziewać ziewnąć zjawiać zlecieć zlitować zmaleć zmarnieć zmartwychwstać zmierzchać zmiłować zmądrzeć
znikać zniknąć zostawać zostać zrastać zrzec zrzekać zrzędzić zsiadać zstąpić zstępować zwariować zwisać zwyknąć zżywać ćpać ćwierkać łazić łgać łkać
łysieć ściec ściekać ślepnąć ślizgać śmiać śmiecić śmierdzieć śmigać śmignąć śniadać świecić świrować świtać żalić żartować żebrać żeglować żerować
życzyć żyć żółknąć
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
aktywniej =com aktywnie
albowiem for, because (formal)
alfa alpha (samiec alfa: alpha male)
alfabet|-yczn|-ie alphabetically <alfabetyczny ~ADV:o
alleluja hallelujah; (Wesołego Alleluja!) Happy Easter!
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
amator|-sk|-o as an amateur <amatorski ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
amen amen
analog|-iczn|-ie similarly, by analogy <analogiczny ~ADV:o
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
bach bang!
bacz|-n|-ie closely, watchfully <baczny ~ADV:o
baczniej =com bacznie
bad|-awcz|-o searchingly <badawczy ~ADV:o
bajecz|-n|-ie fabulously <bajeczny ~ADV:o
banal|-n|-ie in a banal way; childishly (easy) <banalny ~ADV:o
bez-|apelac|-yjn|-ie beyond dispute, hands down <bezapelacyjny ~ADV:o #without|appeal|of the …|-ly
bez-|błęd|-n|-ie without a mistake <bezbłędny ~ADV:o
bezczeln|-ie brazenly, cheekily <bezczelny ~ADV:o
bez-|czyn|-n|-ie idly, without doing anything <bezczynny ~ADV:o
bez-|dyskus|-yjn|-ie indisputably <bezdyskusyjny ~ADV:o
bez-|granicz|-n|-ie boundlessly, utterly <bezgraniczny ~ADV:o
bez-|interes|-own|-ie selflessly, expecting nothing in return <bezinteresowny ~ADV:o
bez-|kar|-n|-ie with impunity <bezkarny ~ADV:o
bez-|kryt|-yczn|-ie uncritically <bezkrytyczny ~ADV:o
bez-|litoś|-n|-ie mercilessly <bezlitosny ~ADV:o
bez-|myśl|-n|-ie thoughtlessly <bezmyślny ~ADV:o
bez-|nadziej|-n|-ie hopelessly, awfully <beznadziejny ~ADV:o
bez-|piecz|-n|-ie safely, securely <bezpieczny ~ADV:o
bezpieczniej =com bezpiecznie
bez-|pod-|staw|-n|-ie without grounds <bezpodstawny ~ADV:o
bez-|powrot|-n|-ie irretrievably, for good ~ADV:o #without|return
bezpośredniej =com bezpośrednio
bez-|po-|średni|-o directly, immediately <bezpośredni ~ADV:o #|(faded)|middle
bez-|praw|-n|-ie unlawfully <bezprawny ~ADV:o
bez-|problem|-ow|-o without any problems <bezproblemowy ~ADV:o
bez-|płat|-n|-ie free of charge <bezpłatny ~ADV:o
bez-|sens|-own|-ie pointlessly, senselessly <bezsensowny ~ADV:o
bezskutecznie without success, in vain
bezsprzeczn|-ie indisputably <bezsprzeczny ~ADV:o
bez-|stron|-n|-ie impartially <bezstronny ~ADV:o
bez-|szelest|-n|-ie noiselessly <bezszelestny ~ADV:o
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
ble yuck!
bliżej =com blisko
blond blonde, fair (of hair)
bodaj probably; if only
bodaj|-że if I’m not mistaken, probably #God grant
bohater|-sk|-o heroically <bohaterski ~ADV:o
boleś|-n|-ie painfully <bolesny ~ADV:o
bo|-sk|-o divinely; (colloquially) gorgeously <boski ~ADV:o
bos|-o barefoot <bosy ~ADV:o
bowiem for, because (formal)
brud|-n|-o (it’s) dirty <brudny ~ADV:o
brutaln|-ie brutally <brutalny ~ADV:o
brutalniej =com brutalnie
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
ciaśniej =com ciasno
cich|-utk|-o very quietly <cichutki ~ADV:o
ciekaw|-ie interestingly; with interest <ciekawy ~ADV:o
ciekawiej =com ciekawie
ciemniej =com ciemno
cienk|-o thinly <cienki ~ADV:o
cieplej =com ciepło
cieplutko nice and warm; warmly (affectionate) <ciepło
cierp|-liw|-ie patiently <cierpliwy ~ADV:o
ciszej =com cicho
ciut a tad, a little bit (informal)
ciężej =com ciężko
ciężk|-o hard; heavily; seriously (ill) <ciężki ~ADV:o
co|rocz|-n|-ie every year, annually <coroczny ~ADV:o #every|year
country country (music)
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
czyściej =com czysto
czy|-ż (emphatic) is it really so that …? <czy #whether
czyżby could it be that, really? <czy
częściej =com często
części|-ow|-o partly, partially <częściowy ~ADV:o
dalec|-e far, greatly (dalece niedoskonały: far from perfect); (jak dalece?) to what extent (bookish) <daleki ~ADV:o
dalej =com daleko
daremn|-ie in vain <daremny ~ADV:o
definitywn|-ie definitively, for good <definitywny ~ADV:o
delikatn|-ie gently, delicately <delikatny ~ADV:o
delikatniej =com delikatnie
demokrat|-yczn|-ie democratically <demokratyczny ~ADV:o
despera|-ck|-o desperately <desperacki ~ADV:o
deszcz|-ow|-o rainy (of the weather) <deszczowy ~ADV:o
diametralnie completely (different)
dlań for him, for it (short for dla niego) (literary)
dobitnie emphatically, forcefully
dobitniej =com dobitnie
dobr|-o-|wol|-n|-ie voluntarily, of one’s own free will <dobrowolny ~ADV:o
do-|cel|-ow|-o ultimately <docelowy ~ADV:o
do-|da|-tk|-ow|-o additionally, in addition <dodatkowy ~ADV:o
do-|głęb|-n|-ie thoroughly, in depth <dogłębny ~ADV:o #as far as|deep|of …|-ly
dogłębniej =com dogłębnie
do-|jrza|-l|-e maturely <dojrzały ~ADV:o
dokoła all around
do-|kład|-n|-ie exactly, precisely; thoroughly <dokładny ~ADV:o
dokładniej =com dokładnie
do-|myśl|-n|-ie by default <domyślny ~ADV:o
doprawdy really, truly (literary)
dopóty so long (dopóty … dopóki: as long as)
dorośle like a grown-up <dorosły
dorywcz|-o on and off, as a casual job <dorywczy ~ADV:o
dosadn|-ie bluntly, forcefully <dosadny ~ADV:o
dosadniej =com dosadnie
do-|skon|-al|-e perfectly, very well <doskonały ~ADV:o
do-|sta|-tecz|-n|-ie sufficiently <dostateczny ~ADV:o
do-|szczęt|-n|-ie completely (destroyed) <szczątek #to the end|scraps
do-|słow|-n|-ie literally, word for word <dosłowny ~ADV:o
do-|tk|-liw|-ie severely, painfully <dotkliwy ~ADV:o
do-|tych|czas so far, until now <czas #until|these|times
dotąd so far, until now; up to here
do-|ust|-n|-ie by mouth <doustny ~ADV:o
do-|wol|-n|-ie freely, as one likes <dowolny ~ADV:o
doń to him, to it (short for do niego) (literary)
do-|żyl|-n|-ie intravenously <dożylny ~ADV:o
do-|żywot|-ni|-o for life <dożywotni ~ADV:o
dramat|-yczn|-ie dramatically <dramatyczny ~ADV:o
drastyczn|-ie drastically <drastyczny ~ADV:o
drobniej =com drobno
drobn|-o finely, into small pieces <drobny ~ADV:o
drożej =com drogo
duch|-ow|-o spiritually <duchowy ~ADV:o
dum|-n|-ie proudly <dumny ~ADV:o
duszn|-o stuffy, close <duszny ~ADV:o
dwu|krot|-n|-ie twice, twofold <dwukrotny ~ADV:o
dynam|-iczn|-ie dynamically <dynamiczny ~ADV:o
dyplomat|-yczn|-ie diplomatically <dyplomatyczny ~ADV:o
dyskretn|-ie discreetly <dyskretny ~ADV:o
dziecin|-n|-ie childishly <dziecinny ~ADV:o
dzieln|-ie bravely <dzielny ~ADV:o
dzien|-n|-ie a day, per day, daily <dzienny ~ADV:o
dzik|-o wildly <dziki ~ADV:o
dziwn|-ie strangely, oddly <dziwny ~ADV:o
dziwniej =com dziwnie
dęba (stanąć dęba) on end (of hair), up on its hind legs
dług|-o-|trwal|-e for a long time, lastingly <długotrwały ~ADV:o
dłużej =com długo
efekt|-ywn|-ie effectively, efficiently <efektywny ~ADV:o #|of …
efektywniej =com efektywnie
eh ah well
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
eureka eureka!
ewentualnie possibly, if need be, or alternatively <ewentualny
ewidentn|-ie clearly, obviously <ewidentny ~ADV:o
extra great, super; extra (also spelt ekstra)
fair fair
fajn|-ie nicely, great, cool <fajny ~ADV:o
fajniej =com fajnie
fakt|-yczn|-ie actually, in fact, indeed <faktyczny ~ADV:o
fantast|-yczn|-ie fantastically, wonderfully <fantastyczny ~ADV:o
fat|-aln|-ie terribly, disastrously <fatalny ~ADV:o
fałsz|-yw|-ie falsely; out of tune <fałszywy ~ADV:o
filozof|-iczn|-ie philosophically <filozoficzny ~ADV:o
final|-n|-ie in the end, finally <finalny ~ADV:o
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
gorliw|-ie eagerly, zealously <gorliwy ~ADV:o
gorzk|-o bitterly <gorzki ~ADV:o
goręcej hotter; more warmly <gorąco
gospodar|-cz|-o economically <gospodarczy ~ADV:o #manager
gośc|-in|-n|-ie as a guest; hospitably <gościnny ~ADV:o
graf|-iczn|-ie graphically <graficzny ~ADV:o
gramatycz|-n|-ie grammatically <gramatyczny ~ADV:o
gratis free, for nothing
groź|-n|-ie dangerously, menacingly <groźny ~ADV:o
groźniej =com groźnie
grubiej =com grubo
grub|-o thickly; (grubo ponad) well over <gruby ~ADV:o
grunt|-own|-ie thoroughly <gruntowny ~ADV:o
grup|-ow|-o in a group <grupowy ~ADV:o
grzeczn|-ie politely, nicely <grzeczny ~ADV:o
grzeczniej =com grzecznie
gwałt|-own|-ie violently, suddenly, sharply <gwałtowny ~ADV:o #violence
gęst|-o densely, thickly <gęsty ~ADV:o
gęściej =com gęsto
gładk|-o smoothly <gładki ~ADV:o
głośniej =com głośno
głupiej =com głupio
głupi|-o stupidly; awkwardly <głupi ~ADV:o
głębiej =com głęboko
głębok|-o deeply, deep <głęboki ~ADV:o
handl|-ow|-o commercially <handlowy ~ADV:o
hen far, far away (literary)
hetero straight, heterosexual (informal)
hipotet|-yczn|-ie hypothetically <hipotetyczny ~ADV:o
histor|-yczn|-ie historically <historyczny ~ADV:o
hobbyst|-yczn|-ie as a hobby <hobbystyczny ~ADV:o #hobbyist|-ic|-ly
hojn|-ie generously <hojny ~ADV:o
homo gay, homosexual (informal)
honor|-ow|-o honourably; (as a blood donor) voluntarily <honorowy ~ADV:o
hucz|-n|-ie in grand style, with a big party <huczny ~ADV:o
hura hooray!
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
intensywniej =com intensywnie
internet|-ow|-o online <internetowy ~ADV:o
iron|-iczn|-ie ironically <ironiczny ~ADV:o
istot|-n|-ie indeed; significantly <istotny ~ADV:o
iśc|-ie truly, real (iście królewski: fit for a king) (bookish) ~ADV:o #true|-ly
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
jeno only (old-fashioned)
język|-ow|-o linguistically <językowy ~ADV:o
kapitaln|-ie superbly <kapitalny ~ADV:o
kar|-n|-ie as a punishment; (odpowiadać karnie) under criminal law <karny ~ADV:o
kategoryczn|-ie categorically, firmly <kategoryczny ~ADV:o
każd|-o-|raz|-ow|-o each time, every single time (formal) <każdy ~CMP:compound #every||time|of …|-ly
kiedy|-kolwiek ever, at any time, whenever <kiedy
kiepsk|-o poorly, badly <kiepski ~ADV:o
kilk|-a-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
kilk|-u-|krot|-n|-ie several times <kilka ~CMP:compound #several||times
klas|-yczn|-ie classically <klasyczny ~ADV:o
klin|-iczn|-ie clinically <kliniczny ~ADV:o
kobiec|-o in a feminine way <kobiecy ~ADV:o
kolej|-n|-o in turn, one after another <kolejny ~ADV:o
kolor|-ow|-o colourfully <kolorowy ~ADV:o
koloryst|-yczn|-ie as far as the colours go <kolorystyka
komerc|-yjn|-ie commercially <komercyjny ~ADV:o
komfort|-ow|-o comfortably <komfortowy ~ADV:o
komplet|-n|-ie completely, utterly <kompletny ~ADV:o
komputer|-ow|-o by computer <komputerowy ~ADV:o
koncert|-ow|-o in concert; brilliantly <koncertowy ~ADV:o
kon|-iecz|-n|-ie necessarily, by all means <konieczny ~ADV:o
konkret|-n|-ie specifically, to be precise <konkretny ~ADV:o
konkretniej =com konkretnie
kon|-n|-o on horseback <konny ~ADV:o
konsekwentn|-ie consistently <konsekwentny ~ADV:o
konserwatywn|-ie conservatively <konserwatywny ~ADV:o
konstytuc|-yjn|-ie constitutionally <konstytucyjny ~ADV:o
korzyst|-n|-ie favourably <korzystny ~ADV:o
korzystniej =com korzystnie
kosm|-iczn|-ie (colloquially) insanely, out of this world <kosmiczny ~ADV:o
koszmar|-n|-ie dreadfully <koszmarny ~ADV:o
kreatyw|-n|-ie creatively <kreatywny ~ADV:o
krw|-aw|-o with bloodshed, bloodily <krwawy ~ADV:o #|full of …
kryt|-ycz|-n|-ie critically <krytyczny ~ADV:o
krzyw|-o crookedly, askew <krzywy ~ADV:o
krótk|-o briefly, for a short time <krótki ~ADV:o
krótk|-o-|trwa|-l|-e for a short time, briefly <krótkotrwały ~ADV:o
kultur|-aln|-ie politely, in a civilised way; culturally <kulturalny ~ADV:o
kultur|-ow|-o culturally <kulturowy ~ADV:o
kurczowo tightly, for dear life (trzymać się kurczowo) <kurcz
kurde damn, heck (mild swear word)
kurewsko fucking (kurewsko zimno: fucking cold) (vulgar) <kurwa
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
luźniej =com luźno
luź|-n|-o loosely; casually <luźny ~ADV:o
lżej =com lekko
machinaln|-ie mechanically, without thinking <machinalny ~ADV:o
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
mgl|-iśc|-ie vaguely <mglisty ~ADV:o
mhm mm-hm, yes
mianowicie namely, that is
miau miaow
miejsc|-ow|-o locally, in places <miejscowy ~ADV:o
miesięcz|-n|-ie monthly, per month <miesięczny ~ADV:o
mil|-e pleasantly; (mile widziany) welcome <miły ~ADV:o
milej =com mile
militarn|-ie militarily <militarny ~ADV:o
milutko nice and cosy (affectionate) <miło
mimo-|chod|-em in passing #past|walk|(adverb)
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
mądrzej =com mądrze
młod|-o young (as in to look young) <młody ~ADV:o
młodziej =com młodo
nadal still (as before)
nader extremely, most (bookish)
nad-|mier|-n|-ie excessively, too much <nadmierny ~ADV:o
nadto besides, moreover (literary)
nadzwyczaj exceptionally
nad-|z-|wycz|-aj|-n|-ie extraordinarily <nadzwyczajny ~ADV:o
nagminn|-ie all the time, routinely (of something bad) <nagminny ~ADV:o
nag|-o naked, in the nude <nagi ~ADV:o
naiwn|-ie naively <naiwny ~ADV:o
najaktywniej =sup aktywnie
najbaczniej =sup bacznie
najbezpieczniej =sup bezpiecznie
najbezpośredniej =sup bezpośrednio
najbliżej =sup blisko
najbrutalniej =sup brutalnie
najchętniej =sup chętnie
najchłodniej =sup chłodno
najciaśniej =sup ciasno
najciekawiej =sup ciekawie
najciemniej =sup ciemno
najcieplej =sup ciepło
najciszej =sup cicho
najciężej =sup ciężko
najczyściej =sup czysto
najczęściej =sup często
najdalej =sup daleko
najdawniej =sup dawno
najdelikatniej =sup delikatnie
najdobitniej =sup dobitnie
najdogłębniej =sup dogłębnie
najdokładniej =sup dokładnie
najdosadniej =sup dosadnie
najdrobniej =sup drobno
najdrożej =sup drogo
najdynamiczniej =sup dynamicznie
najdziwniej =sup dziwnie
najdłużej =sup długo
najefektywniej =sup efektywnie
najfajniej =sup fajnie
najgorzej =sup źle
najgoręcej =sup gorąco
najgroźniej =sup groźnie
najgrubiej =sup grubo
najgrzeczniej =sup grzecznie
najgęściej =sup gęsto
najgłośniej =sup głośno
najgłupiej =sup głupio
najgłębiej =sup głęboko
najintensywniej =sup intensywnie
najjaśniej =sup jasno
najkonkretniej =sup konkretnie
najkorzystniej =sup korzystnie
najkrócej =sup krótko
najlepiej =sup dobrze
najluźniej =sup luźno
najlżej =sup lekko
najmilej =sup mile
naj-|mniej the least <mniej
najmocniej =sup mocno
najmądrzej =sup mądrze
najmłodziej =sup młodo
najnaturalniej =sup naturalnie
najniebezpieczniej =sup niebezpiecznie
najniżej =sup nisko
najnormalniej =sup normalnie
najodpowiedniej =sup odpowiednio
najodważniej =sup odważnie
najogólniej =sup ogólnie
najostrożniej =sup ostrożnie
najostrzej =sup ostro
najpełniej =sup pełno
najpilniej =sup pilnie
najpiękniej =sup pięknie
najpoprawniej =sup poprawnie
najpoważniej =sup poważnie
najpowszechniej =sup powszechnie
najprawdopodobniej =sup prawdopodobnie
najprecyzyjniej =sup precyzyjnie
najprościej =sup prosto
najprzedniej =sup przednio
najprzychylniej =sup przychylnie
najprzyjemniej =sup przyjemnie
najprężniej =sup prężnie
najrozsądniej =sup rozsądnie
najrzadziej =sup rzadko
najsensowniej =sup sensownie
najsilniej =sup silnie
najskromniej =sup skromnie
najskuteczniej =sup skutecznie
najsmutniej =sup smutno
najsolidniej =sup solidnie
najspokojniej =sup spokojnie
najsprawniej =sup sprawnie
najstalej =sup stale
najstaranniej =sup starannie
najstarzej =sup staro
najstraszniej =sup strasznie
najsubtelniej =sup subtelnie
najsurowiej =sup surowo
najswobodniej =sup swobodnie
najszczelniej =sup szczelnie
najszerzej =sup szeroko
najszybciej =sup szybko
najtaniej =sup tanio
najtrudniej =sup trudno
najuczciwiej =sup uczciwie
najuważniej =sup uważnie
najweselej =sup wesoło
najwierniej =sup wiernie
najwięcej =sup dużo
najwolniej =sup wolno
najwspanialej =sup wspaniale
najwydajniej =sup wydajnie
najwygodniej =sup wygodnie
najzdrowiej =sup zdrowo
najzimniej =sup zimno
najznaczniej =sup znacznie
najzwyklej =sup zwykle
najładniej =sup ładnie
najłagodniej =sup łagodnie
najłatwiej =sup łatwo
najściślej =sup ściśle
najśmielej =sup śmiało
najśmieszniej =sup śmiesznie
najświeżej =sup świeżo
najżywiej =sup żywo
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
naturalniej =com naturalnie
natychmiast|-ow|-o instantly <natychmiastowy ~ADV:o
na-|uk|-ow|-o scientifically, academically <naukowy ~ADV:o
nawzajem the same to you; each other, mutually
nazajutrz the next day (literary)
nazbyt too, overly (literary)
nałog|-ow|-o compulsively <nałogowy ~ADV:o
nań for it, on him, on it (short for na niego) (literary)
negat|-ywn|-ie negatively <negatywny ~ADV:o
nerw|-ow|-o nervously <nerwowy ~ADV:o
netto net, after tax
neutraln|-ie neutrally <neutralny ~ADV:o
ni nor, neither (in set phrases)
niby as if, as though; supposedly
niebawem soon, before long
nie-|bez-|piecz|-n|-ie dangerously; (it’s) dangerous <niebezpieczny ~ADV:o
niebezpieczniej =com niebezpiecznie
niebie|-sk|-o in blue; blue <niebieski ~ADV:o
nie-|by|-wa|-le exceptionally, unusually <niebywały ~ADV:o #not|be|now and then
nie-|chc|-ący by accident, without meaning to <chcieć ~PART:acy #not|want|…-ing
niechlujn|-ie sloppily <niechlujny ~ADV:o
nie-|chyb|-n|-ie certainly, without fail (bookish) <niechybny ~ADV:o
nie-|chęt|-n|-ie reluctantly <niechętny ~ADV:o
nie-|ciekaw|-ie uninterestingly; not too good (of how things look) <nieciekawy ~ADV:o
nie-|cierp|-liw|-ie impatiently <niecierpliwy ~ADV:o
nie-|czyt|-eln|-ie illegibly <nieczytelny ~ADV:o #not|read|-able|-ly
nie-|częst|-o not often <często ~ADJ:neg
nie-|dawn|-o recently, not long ago <dawno
nie-|dba|-l|-e carelessly, sloppily <niedbały ~ADV:o
nie-|dobrz|-e badly, not well; (to feel) sick <dobrze ~ADJ:neg
nie-|do-|jrza|-l|-e immaturely <niedojrzały ~ADV:o
nie-|do-|kład|-n|-ie inaccurately <niedokładny ~ADV:o
nie-|do-|sta|-tecz|-n|-ie insufficiently, not enough <niedostateczny ~ADV:o
nie-|duż|-o not much, not many <dużo
nie-|fajn|-ie not nice, not cool (informal) <niefajny ~ADV:o
nie-|fortun|-n|-ie unfortunately, awkwardly <niefortunny ~ADV:o
nie-|gdy|-ś once, formerly <gdy #some|when
nie-|grzeczn|-ie rudely, impolitely <niegrzeczny ~ADV:o
nie-|jak|-o as it were <niejaki ~ADV:o #some|how
nie-|jasn|-o unclearly, vaguely <niejasny ~ADV:o
niejednokrotn|-ie more than once, repeatedly <niejednokrotny ~ADV:o
nie-|kiedy sometimes, at times <kiedy #some
nie-|komfort|-ow|-o uncomfortably, awkwardly <komfortowo ~ADJ:neg
nie-|kon|-iecz|-n|-ie not necessarily <koniecznie ~ADJ:neg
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
nie-|natur|-aln|-ie unnaturally <nienaturalny ~ADV:o
nieodpowiedniej =com nieodpowiednio
nie-|odpowied|-ni|-o inappropriately <nieodpowiedni ~ADV:o
nie-|od-|wrac|-aln|-ie irreversibly <nieodwracalny ~ADV:o
nie-|oficj|-aln|-ie unofficially <nieoficjalny ~ADV:o
nieopodal nearby
nie-|o-|stroż|-n|-ie carelessly <nieostrożny ~ADV:o
nie-|pewn|-ie uncertainly, hesitantly <niepewny ~ADV:o
niepokojąco worryingly <niepokoić
nie-|po-|praw|-n|-ie incorrectly <niepoprawny ~ADV:o
niepostrzeżenie unnoticed <postrzec
nie-|po-|trzeb|-n|-ie unnecessarily, needlessly <niepotrzebny ~ADV:o
nieprawdaż isn’t it?, don’t you think? (old-fashioned)
nie-|prawd|-o-|podob|-n|-ie incredibly <nieprawdopodobny ~ADV:o
nie-|prze-|rw|-an|-ie without a break <nieprzerwany ~ADV:o
nie-|przyjaź|-n|-ie in an unfriendly way <nieprzyjazny ~ADV:o #not|friend|(adjective)|-ly
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|przy-|pad|-k|-ow|-o not by accident <nieprzypadkowy ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
nie-|roze-|rw|-aln|-ie inseparably <nierozerwalny ~ADV:o
nie-|roz-|sąd|-n|-ie unwisely <nierozsądny ~ADV:o
nie-|rozważn|-ie rashly <nierozważny ~ADV:o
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
nie-|trudn|-o not hard, easy <trudny ~ADV:o
nie-|typ|-ow|-o unusually <nietypowy ~ADV:o
nie-|u-|chron|-n|-ie inevitably <nieuchronny ~ADV:o
nie-|u-|czc|-iw|-ie dishonestly <nieuczciwy ~ADV:o
nieudoln|-ie ineptly, clumsily <nieudolny ~ADV:o
nie-|u-|myśl|-n|-ie unintentionally <nieumyślny ~ADV:o
nie-|uprzejm|-ie rudely <nieuprzejmy ~ADV:o
nieustann|-ie constantly, continually <nieustanny ~ADV:o
nie-|wiar|-y-|god|-n|-ie incredibly <niewiarygodny ~ADV:o
nie-|win|-n|-ie innocently <niewinny ~ADV:o
nie-|wygod|-n|-ie uncomfortably <niewygodny ~ADV:o
nie-|wy-|ob-|raż|-aln|-ie unimaginably <niewyobrażalny ~ADV:o
nie-|wy-|raź|-n|-ie unclearly, indistinctly <niewyraźny ~ADV:o
nie-|wy-|starcz|-ając|-o not enough, insufficiently <niewystarczający ~ADV:o
nie-|wątp|-liw|-ie undoubtedly <niewątpliwy ~ADV:o
nie-|właściw|-ie wrongly, improperly <niewłaściwy ~ADV:o
nie-|zależ|-n|-ie independently; regardless (of: od) <niezależny ~ADV:o
niezaprzeczaln|-ie undeniably <niezaprzeczalny ~ADV:o
nie-|zbyt not very, not too <zbyt #not
nie-|zdrow|-o unhealthily <niezdrowy ~ADV:o
nie-|z-|god|-n|-ie (z) contrary to, not in line with <niezgodny ~ADV:o
nie-|ziem|-sk|-o incredibly, out of this world <nieziemski ~ADV:o
nie-|z-|mien|-n|-ie invariably <niezmienny ~ADV:o
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o #|||-able
nie-|znacz|-n|-ie slightly <nieznaczny ~ADV:o
nie-|znoś|-n|-ie unbearably <nieznośny ~ADV:o
nie-|zrozumia|-l|-e incomprehensibly, unintelligibly <niezrozumiały ~ADV:o
nie-|zręczn|-ie awkwardly <niezręczny ~ADV:o
niezupełnie not quite <zupełny
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|ładn|-ie not nicely; (it’s) not nice <ładnie ~ADJ:neg
nie-|łatw|-o not easy; not easily <niełatwy ~ADV:o
nie-|śmiał|-o shyly <nieśmiały ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nikąd (donikąd) nowhere; (znikąd) from nowhere
nisk|-o low, low down <niski ~ADV:o #low
niźli than (old-fashioned) <niż
niżej =com nisko
norm|-aln|-ie normally, as usual <normalny ~ADV:o
normalniej =com normalnie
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
o-|chryp|-l|-e hoarsely <ochrypły ~ADV:o
od-|dziel|-n|-ie separately <oddzielny ~ADV:o
od-|gór|-n|-ie from above, top-down <odgórny ~ADV:o
odkąd since, ever since, since when
odlegl|-e distantly, far away <odległy ~ADV:o
od-|mien|-n|-ie differently <odmienny ~ADV:o
odpowiedniej =com odpowiednio
odpowied|-ni|-o appropriately, accordingly; respectively <odpowiedni ~ADV:o
odpowiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
od-|ruch|-ow|-o instinctively, without thinking <odruchowy ~ADV:o
odrębn|-ie separately <odrębny ~ADV:o
od-|ręcz|-n|-ie by hand <odręczny ~ADV:o
od-|tąd from now on, since then #from|here
od-|waż|-n|-ie bravely, boldly <odważny ~ADV:o #|dare
odważniej =com odważnie
od-|wrot|-n|-ie the other way round, conversely <odwrotny ~ADV:o
offline offline
oficj|-aln|-ie officially <oficjalny ~ADV:o
ogrom|-n|-ie enormously, hugely, immensely <ogromny ~ADV:o
ogól|-n|-ie generally, in general <ogólny ~ADV:o
ogólniej =com ogólnie
oho oh, aha
okazal|-e imposingly, grandly <okazały ~ADV:o
okazjonalnie occasionally
okaz|-yjn|-ie occasionally; at a bargain price <okazyjny ~ADV:o #occasion|of the …|-ly
okej OK, fine
okrakiem astride
o-|kres|-ow|-o periodically, from time to time <okresowy ~ADV:o
okropn|-ie terribly, awfully <okropny ~ADV:o
okrutn|-ie cruelly <okrutny ~ADV:o
o-|krąg|-ł|-o roundly; (na okrągło) round the clock <okrągły ~ADV:o
omal nearly, almost
online online
opacznie wrongly (as in to misunderstand)
opcjon|-aln|-ie optionally <opcjonalny ~ADV:o
operac|-yjn|-ie surgically; operationally <operacyjny ~ADV:o
opieszal|-e tardily, sluggishly <opieszały ~ADV:o
o-|prysk|-liw|-ie gruffly <opryskliwy ~ADV:o
optycz|-n|-ie optically, visually <optyczny ~ADV:o
optym|-ist|-yczn|-ie optimistically <optymistyczny ~ADV:o
organ|-iczn|-ie organically <organiczny ~ADV:o
organizac|-yjn|-ie in terms of organisation <organizacyjny ~ADV:o
orygin|-aln|-ie in an original way; originally <oryginalny ~ADV:o
osob|-iśc|-ie personally, in person <osobisty ~ADV:o #|of …
ospal|-e sluggishly, drowsily <ospały ~ADV:o
ostatecz|-n|-ie finally, in the end, ultimately <ostateczny ~ADV:o #the last
ostatni|-o recently, lately; last time <ostatni ~ADV:o
ostentacyjnie ostentatiously, pointedly
ostr|-o sharply, harshly <ostry ~ADV:o
o-|stroż|-n|-ie carefully <ostrożny ~ADV:o
ostrożniej =com ostrożnie
ostrzej =com ostro
oszałami|-ając|-o stunningly <oszałamiający ~ADV:o
oto here is, here are
otwar|-c|-ie openly, frankly; (noun) opening <otwarty ~ADV:o
otóż well, now, you see <oto
owak (tak czy owak) either way, one way or another
owszem yes, certainly, indeed
pa bye! (informal)
panicz|-n|-ie in a panic; (panicznie się bać) to be terrified <paniczny ~ADV:o
paradoksalnie paradoxically
par|-n|-o muggy (of the weather) <parny ~ADV:o #steam|of …
paskudn|-ie nastily, horribly <paskudny ~ADV:o
patriot|-yczn|-ie patriotically <patriotyczny ~ADV:o
perfekc|-yjn|-ie perfectly <perfekcyjny ~ADV:o
permanentn|-ie permanently <permanentny ~ADV:o
person|-aln|-ie personally, by name <personalny ~ADV:o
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
piękniej =com pięknie
plan|-ow|-o as planned, on schedule <planowy ~ADV:o
pobieżn|-ie cursorily, superficially <pobieżny ~ADV:o
po-|chmur|-n|-o cloudy, overcast <pochmurny ~ADV:o
pochopn|-ie rashly, hastily <pochopny ~ADV:o
po-|czą|-t|-k|-ow|-o initially, at first <początkowy ~ADV:o
po-|czą|-wszy (od) starting (from) <począć #(faded)|begin|having …-ed
pode-|jrz|-an|-ie suspiciously, oddly <podejrzany ~ADV:o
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
poprawniej =com poprawnie
po-|przed|-ni|-o previously, before <poprzedni ~ADV:o
popul|-arn|-ie popularly, commonly <popularny ~ADV:o
porno porn, pornographic
po-|rząd|-n|-ie properly, thoroughly; tidily <porządny ~ADV:o #along|row
po-|spiesz|-n|-ie hurriedly <pospieszny ~ADV:o
po-|słusz|-n|-ie obediently <posłuszny ~ADV:o
po-|taj|-em|-n|-ie in secret <potajemny ~ADV:o #(faded)|secret
potencjal|-n|-ie potentially <potencjalny ~ADV:o
po-|tocz|-n|-ie colloquially <potoczny ~ADV:o
po-|twor|-n|-ie terribly, monstrously <potworny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej =com poważnie
powierzchown|-ie superficially <powierzchowny ~ADV:o
powolutku nice and slowly (affectionate) <powoli
po-|wszech|-n|-ie commonly, widely, universally <powszechny ~ADV:o
powszechniej =com powszechnie
powtór|-n|-ie again, a second time <powtórny ~ADV:o
poziom|-o horizontally; across (in a crossword) <poziomy ~ADV:o
po-|zor|-n|-ie seemingly, apparently <pozorny ~ADV:o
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
precyzyjniej =com precyzyjnie
precz away!, be off!; (precz z) down with
procent|-ow|-o in percentage terms <procentowy ~ADV:o
profesjon|-aln|-ie professionally <profesjonalny ~ADV:o
profilaktycz|-n|-ie as a preventive measure <profilaktyczny ~ADV:o
program|-ow|-o as a matter of principle <programowy ~ADV:o
proporcjon|-aln|-ie proportionally <proporcjonalny ~ADV:o
prost|-o-|pad|-l|-e at right angles <prostopadły ~ADV:o
prywatn|-ie privately, in private <prywatny ~ADV:o
przeciw|-n|-ie on the contrary; the opposite way <przeciwny ~ADV:o
przeciętn|-ie on average; in a mediocre way <przeciętny ~ADV:o
przedniej =com przednio
przed|-ni|-o splendidly (old-fashioned) <przedni ~ADV:o
przed-|tem before, earlier, previously <przed #before|that
przed-|wcześnie too early, prematurely #before|early
prze-|jś|-ci|-ow|-o temporarily, for a while <przejściowy ~ADV:o
prze-|kon|-ując|-o convincingly <przekonujący ~ADV:o
prze-|mysł|-ow|-o industrially <przemysłowy ~ADV:o
przenigdy never ever
prze-|piękn|-ie gorgeously, very beautifully <przepiękny ~ADV:o
przeraźliwie terribly, piercingly
przeraż|-ając|-o terrifyingly, frighteningly <przerażający ~ADV:o
prze-|sad|-n|-ie excessively, too <przesadny ~ADV:o #too much|plant|of …|-ly
prze-|wlek|-l|-e chronically (przewlekle chory) <przewlekły ~ADV:o
przy-|chyl|-n|-ie favourably <przychylny ~ADV:o
przychylniej =com przychylnie
przyjaźn|-ie in a friendly way <przyjazny ~ADV:o
przy-|jem|-n|-ie pleasantly, nicely <przyjemny ~ADV:o
przyjemniej =com przyjemnie
przykr|-o sad, sorry (przykro mi: I’m sorry) <przykry ~ADV:o
przy-|kład|-ow|-o for example, for instance <przykładowy ~ADV:o
przy-|mus|-ow|-o forcibly, under compulsion <przymusowy ~ADV:o #to|have to
przynajmniej at least <najmniej
przy-|pad|-k|-ow|-o by chance, accidentally <przypadkowy ~ADV:o #||thing
przy-|puszcz|-aln|-ie presumably <przypuszczalny ~ADV:o #to|let|-able
przystoi it is fitting (nie przystoi: it isn’t proper); (jak przystało na …) as befits … (bookish)
przy-|tul|-n|-ie cosily <przytulny ~ADV:o
przyzwoic|-ie decently <przyzwoity ~ADV:o
próżn|-o in vain (literary) <próżny ~ADV:o
prędk|-o quickly, fast, soon <prędki ~ADV:o
pręż|-n|-ie vigorously, dynamically <prężny ~ADV:o
psiakrew damn! (old-fashioned)
psych|-iczn|-ie mentally, psychologically <psychiczny ~ADV:o
psycho|-log|-iczn|-ie psychologically <psychologiczny ~ADV:o
publ|-iczn|-ie publicly, in public <publiczny ~ADV:o
punktualn|-ie on time, punctually <punktualny ~ADV:o
pust|-o empty; (it’s) empty <pusty ~ADV:o
pysz|-n|-ie deliciously <pyszny ~ADV:o
póki as long as, while; (nie) until
póty so long, until then (póki … póty)
pół-|głos|-em in an undertone <głos #half|voice|(as an adverb)
pół|noc|-n|-o north- (as in north-eastern) <północny ~ADV:o
płask|-o flat <płaski ~ADV:o
płyn|-n|-ie fluently, smoothly <płynny ~ADV:o
płytk|-o not deep, shallow <płytki ~ADV:o
racjonaln|-ie rationally <racjonalny ~ADV:o
rad glad (bookish; a woman is rada, several people radzi)
rad|-oś|-n|-ie joyfully, happily <radosny ~ADV:o
radykaln|-ie radically <radykalny ~ADV:o
raptem all of a sudden; no more than, only
raż|-ąc|-o glaringly, grossly <rażący ~ADV:o #dazzle|…-ing|-ly
realist|-yczn|-ie realistically <realistyczny ~ADV:o
realn|-ie realistically; in real terms <realny ~ADV:o
region|-aln|-ie regionally <regionalny ~ADV:o
regul|-arn|-ie regularly <regularny ~ADV:o
rekord|-ow|-o record-breakingly <rekordowy ~ADV:o
relatywn|-ie relatively <relatywny ~ADV:o
relig|-ijn|-ie religiously <religijny ~ADV:o
retro retro
rety oh dear!, goodness!
rewelac|-yjn|-ie brilliantly, superbly <rewelacyjny ~ADV:o
rocz|-n|-ie yearly, annually, per year <roczny ~ADV:o
rodz|-in|-n|-ie as a family, with the family <rodzinny ~ADV:o
rok|rocz|-n|-ie every year (bookish) <rok ~CMP:compound #year|year|of …|-ly
romant|-yczn|-ie romantically <romantyczny ~ADV:o
rozlegl|-e extensively, over a wide area <rozległy ~ADV:o
rozpacz|-liw|-ie desperately <rozpaczliwy ~ADV:o
roz-|sąd|-n|-ie sensibly, reasonably <rozsądny ~ADV:o
rozsądniej =com rozsądnie
rychł|-o soon, quickly (old-fashioned) <rychły ~ADV:o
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
schludn|-ie neatly <schludny ~ADV:o
seks|-own|-ie in a sexy way <seksowny ~ADV:o
seks|-ualn|-ie sexually <seksualny ~ADV:o
selektywn|-ie selectively <selektywny ~ADV:o
sens|-own|-ie sensibly <sensowny ~ADV:o
sensowniej =com sensownie
serdecz|-n|-ie warmly, cordially, heartily <serdeczny ~ADV:o
ser|-yjn|-ie in series, serially <seryjny ~ADV:o
sexy sexy
sezon|-ow|-o seasonally <sezonowy ~ADV:o
siak (tak czy siak) either way, anyway
siedz|-ąc|-o (na siedząco) sitting down <siedzieć #sit|…-ing|-ly
siema (slang) hi <mieć
sil|-n|-ie strongly <silny ~ADV:o
silniej =com silnie
skoro since, given that; as soon as
s-|kraj|-n|-ie extremely <skrajny ~ADV:o
skromn|-ie modestly <skromny ~ADV:o
skromniej =com skromnie
skrupulatn|-ie meticulously <skrupulatny ~ADV:o
skrzętnie busily, carefully
skutecz|-n|-ie effectively, successfully <skuteczny ~ADV:o
skuteczniej =com skutecznie
skądinąd from other sources; otherwise (bookish) <skąd
s-|kąd|-ś from somewhere <skąd #from|where
smacz|-n|-ie deliciously; (smacznie spać) soundly <smaczny ~ADV:o
smak|-owic|-ie appetisingly <smakowity ~ADV:o
smutniej =com smutno
smutn|-o sad, sadly (smutno mi: I’m sad) <smutny ~ADV:o
solidarn|-ie in solidarity, all together <solidarny ~ADV:o
solidn|-ie solidly, soundly <solidny ~ADV:o
solidniej =com solidnie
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
stacjonarn|-ie in person, on site (not online); full-time (of studying) <stacjonarny ~ADV:o
sta|-l|-e constantly, all the time <stały ~ADV:o
stalej =com stale
standard|-ow|-o as standard, usually <standardowy ~ADV:o
stanow|-cz|-o firmly, decidedly <stanowczy ~ADV:o
staran|-n|-ie carefully, neatly <staranny ~ADV:o
staranniej =com starannie
star|-o old (as in look old) <stary ~ADV:o
starzej =com staro
statystycz|-n|-ie statistically, on average <statystyczny ~ADV:o
stoj|-ąc|-o (na stojąco) standing up <stać #stand|…-ing|-ly
stokroć a hundred times (literary) <sto
stopni|-ow|-o gradually <stopniowy ~ADV:o
stos|-own|-ie suitably; in accordance (with: do) <stosowny ~ADV:o
stosunk|-ow|-o relatively, comparatively <stosunek #relation|of …
strasz|-liw|-ie terribly, dreadfully <straszliwy ~ADV:o
strasz|-n|-ie terribly, awfully <straszny ~ADV:o
straszniej =com strasznie
strateg|-iczn|-ie strategically <strategiczny ~ADV:o
stricte strictly (bookish)
strom|-o steeply <stromy ~ADV:o
stu-|procent|-ow|-o one hundred per cent <stuprocentowy ~ADV:o
styl|-ow|-o stylishly <stylowy ~ADV:o
subiektywn|-ie subjectively <subiektywny ~ADV:o
subteln|-ie subtly <subtelny ~ADV:o
subtelniej =com subtelnie
such|-o dryly; (it’s) dry <suchy ~ADV:o
sukcesywnie gradually, bit by bit (bookish)
super super, great (informal)
surowiej =com surowo
surow|-o severely, strictly <surowy ~ADV:o #strict
swobod|-n|-ie freely, at ease <swobodny ~ADV:o
swobodniej =com swobodnie
symbol|-iczn|-ie symbolically <symboliczny ~ADV:o
sympat|-yczn|-ie pleasantly, nicely <sympatyczny ~ADV:o
systemat|-yczn|-ie systematically, regularly <systematyczny ~ADV:o
szacunk|-ow|-o roughly, by estimate <szacunkowy ~ADV:o #estimate|of …|-ly
szar|-o in grey; grey <szary ~ADV:o
szczegól|-n|-ie especially, particularly <szczególny ~ADV:o
szczegół|-ow|-o in detail <szczegółowy ~ADV:o
szczeln|-ie tightly, hermetically <szczelny ~ADV:o
szczelniej =com szczelnie
szczerz|-e sincerely, honestly, frankly <szczery ~ADV:o
szczęśliw|-ie happily; luckily, safely <szczęśliwy ~ADV:o
szerok|-o wide, widely <szeroki ~ADV:o
szerzej =com szeroko
szlachet|-n|-ie nobly <szlachetny ~ADV:o
sztucz|-n|-ie artificially <sztuczny ~ADV:o
sztywn|-o stiffly <sztywny ~ADV:o
szybciej =com szybko
słab|-o poorly, not well; weakly (słabo mi: I feel faint) <słaby ~ADV:o
słodk|-o sweetly <słodki ~ADV:o
słonecz|-n|-ie (it’s) sunny <słoneczny ~ADV:o
sło|-n|-o salty (za słono: too salty); (słono płacić) to pay through the nose <słony ~ADV:o
słow|-n|-ie verbally; in words <słowny ~ADV:o
słuszn|-ie rightly, correctly <słuszny ~ADV:o
służ|-b|-ow|-o on business, officially <służbowy ~ADV:o #serve
słychać can be heard; (co słychać?) how are things? <słyszeć
tajemn|-icz|-o mysteriously <tajemniczy ~ADV:o
taktycz|-n|-ie tactically <taktyczny ~ADV:o
tamtędy that way
tamże in the same place; ibid. <tam
taniej =com tanio
tani|-o cheaply, cheap <tani ~ADV:o
techn|-iczn|-ie technically <techniczny ~ADV:o
technolog|-iczn|-ie technologically <technologiczny ~ADV:o
telefon|-iczn|-ie by phone <telefoniczny ~ADV:o
temat|-yczn|-ie by subject <tematyczny ~ADV:o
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
trzy|krot|-n|-ie three times, threefold <trzykrotny ~CMP:compound #three|times
tudzież as well as (literary)
tup (tup, tup) tramp, tramp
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
tłocz|-n|-o (it’s) crowded <tłoczny ~ADV:o
tłum|-n|-ie in crowds <tłumny ~ADV:o
u-|czc|-iw|-ie honestly, fairly <uczciwy ~ADV:o
uczciwiej =com uczciwie
uf phew!
uff phew
u-|jem|-n|-ie negatively <ujemny ~ADV:o
u-|krad|-kiem furtively, on the sly <kraść #(faded)|steal|(adverb)
u-|miark|-owan|-ie moderately; (as a noun) moderation <umiarkowany ~ADV:o
umiejęt|-n|-ie skilfully <umiejętny ~ADV:o
u-|mysł|-ow|-o mentally, intellectually <umysłowy ~ADV:o
u-|myśl|-n|-ie on purpose <umyślny ~ADV:o
uparcie stubbornly, persistently <uparty
u-|por|-czyw|-ie persistently <uporczywy ~ADV:o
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
uważniej =com uważnie
video video
warunk|-ow|-o conditionally; (zwolniony warunkowo) released on parole <warunkowy ~ADV:o
wcale (not) at all
weselej =com wesoło
wewnętrz|-n|-ie internally, inwardly <wewnętrzny ~ADV:o
weń into him, into it (short for w niego) (literary)
wiadomo it is known (that), of course <wiadomy
wiar|-y-|god|-n|-ie credibly <wiarygodny ~ADV:o
widać can be seen; evidently <widzieć
widocz|-n|-ie apparently, evidently; visibly <widoczny ~ADV:o
widowisk|-ow|-o spectacularly <widowiskowy ~ADV:o #show|of …|-ly
wiecz|-n|-ie forever, eternally; constantly <wieczny ~ADV:o
wielc|-e greatly, highly <wielki ~ADV:o
wiele-|kroć many times (literary) <wiele ~CMP:compound #many|times
wiel|-o-|krot|-n|-ie repeatedly, many times <wielokrotny ~ADV:o
wier|-n|-ie faithfully, loyally <wierny ~ADV:o
wietrz|-n|-ie windy (of the weather) <wietrzny ~ADV:o
wilgot|-n|-o damp, humid <wilgotny ~ADV:o
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
wkoło all around, round and round <koło
wnet soon, presently (old-fashioned)
w-|nik|-liw|-ie thoroughly, closely <wnikliwy ~ADV:o
wokoło all around <około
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
wspanialej =com wspaniale
wspól|-n|-ie together, jointly <wspólny ~ADV:o
współ-|cześ|-n|-ie nowadays, in modern times <współczesny ~ADV:o
wstecz back, backwards
w-|stęp|-n|-ie provisionally, initially <wstępny ~ADV:o
wszak after all (formal)
wszerz across, widthwise; (wzdłuż i wszerz) the length and breadth of <szeroki
wtem suddenly, all at once (literary)
wy-|bit|-n|-ie outstandingly, distinctly <wybitny ~ADV:o
wy-|biór|-cz|-o selectively <wybiórczy ~ADV:o
wy-|bor|-n|-ie splendidly, deliciously (bookish) <wyborny ~ADV:o
wy-|daj|-n|-ie efficiently, productively <wydajny ~ADV:o
wydajniej =com wydajnie
wygod|-n|-ie comfortably, conveniently <wygodny ~ADV:o
wygodniej =com wygodnie
wy-|ją|-t|-k|-ow|-o exceptionally, unusually <wyjątkowy ~ADV:o
wy-|nioś|-l|-e haughtily <wyniosły ~ADV:o
wynocha get out! (rude)
wy-|raź|-n|-ie clearly, distinctly <wyraźny ~ADV:o
wyraźniej =com wyraźnie
wysoc|-e highly <wysoki ~ADV:o #high
wysok|-o high, highly <wysoki ~ADV:o #high
wy-|starcz|-ając|-o enough, sufficiently <wystarczający ~ADV:o
wy-|trwa|-l|-e persistently, steadfastly <wytrwały ~ADV:o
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
za-|ocz|-n|-ie part-time, at weekends (of studying); in one’s absence, in absentia <zaoczny ~ADV:o
zapewne probably, no doubt <pewny
zarazem at the same time, also <razem
zarozumial|-e conceitedly <zarozumiały ~ADV:o
zarówno both … and … (with: jak i) <równo
za-|sad|-nicz|-o basically, in principle, generally <zasadniczy ~ADV:o
za-|skak|-ując|-o surprisingly <zaskakujący ~ADV:o
zawczasu in good time, beforehand
za-|wi|-l|-e in a complicated way, intricately <zawiły ~ADV:o
za-|wod|-ow|-o professionally, for a living <zawodowy ~ADV:o
zawzięc|-ie doggedly, fiercely <zawzięty ~ADV:o
zaś whereas, while; and
zażarc|-ie fiercely <zażarty ~ADV:o
z-|bior|-ow|-o collectively <zbiorowy ~ADV:o
zbroj|-n|-ie by force of arms <zbrojny ~ADV:o #arms, gear
zbyt|-ni|-o too much, excessively <zbytni ~ADV:o
z-|dal|-n|-ie remotely <zdalny ~ADV:o
z-|decydow|-an|-ie definitely, by far <zdecydowany ~ADV:o
zdrowiej =com zdrowo
zdrow|-o healthily, soundly <zdrowy ~ADV:o
zewnętrz|-n|-ie externally, outwardly <zewnętrzny ~ADV:o
zeń from him, out of it (short for z niego) (literary)
z-|god|-n|-ie in accordance (with: z); in harmony <zgodny ~ADV:o
zgrabn|-ie neatly, deftly <zgrabny ~ADV:o
zielon|-o in green; green <zielony ~ADV:o
zimniej =com zimno
znaczniej =com znacznie
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o #mean
znaj|-om|-o familiarly <znajomy ~ADV:o
znakomic|-ie superbly, excellently <znakomity ~ADV:o
znienacka out of the blue, all of a sudden
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zręczn|-ie skilfully, deftly <zręczny ~ADV:o
zuchwal|-e boldly, impudently <zuchwały ~ADV:o
zwięźle concisely <zwięzły
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
z-|wycz|-aj|-ow|-o customarily, by custom <zwyczajowy ~ADV:o
zwyklej =com zwykle
zwłaszcza especially, particularly
zł|-oś|-liw|-ie maliciously, spitefully <złośliwy ~ADV:o
ów|cześ|-n|-ie at that time <ówczesny ~ADV:o
ładniej =com ładnie
łagodn|-ie gently, mildly <łagodny ~ADV:o
łagodniej =com łagodnie
łapczywie greedily
łask|-aw|-ie kindly, graciously <łaskawy ~ADV:o
łatwiej =com łatwo
ś-|ciś|-l|-e strictly, closely, precisely <ścisły ~ADV:o
ściślej =com ściśle
ślep|-o blindly <ślepy ~ADV:o
śliczn|-ie beautifully, prettily <śliczny ~ADV:o
ślisk|-o slippery (underfoot) <śliski ~ADV:o
śmiał|-o boldly; go ahead! <śmiały ~ADV:o
śmielej =com śmiało
śmiert|-eln|-ie fatally, deadly, mortally <śmiertelny ~ADV:o
śmiesz|-n|-ie comically, ridiculously <śmieszny ~ADV:o
śmieszniej =com śmiesznie
śpiew|-ając|-o with flying colours, easily (informal); singing <śpiewać #sing|…-ing|-ly
średni|-o on average; moderately, so-so <średni ~ADV:o
świad|-om|-ie consciously, deliberately, knowingly <świadomy ~ADV:o
świet|-n|-ie excellently, very well; great <świetny ~ADV:o
świeżej =com świeżo
śwież|-o freshly, newly <świeży ~ADV:o
świątecz|-n|-ie festively <świąteczny ~ADV:o #holiday
święc|-ie firmly (as in firmly convinced) <święty ~ADV:o
żałoś|-n|-ie pitifully, pathetically <żałosny ~ADV:o
żwaw|-o briskly <żwawy ~ADV:o
ży|-ci|-ow|-o in life, in practical matters <życiowy ~ADV:o
żyw|-cem alive (buried, burnt …) <żywy #alive|(adverb)
żywiej =com żywo
żyw|-o briskly, vividly; live (in: na żywo) <żywy ~ADV:o
żółt|-o in yellow; yellow <żółty ~ADV:o
`,
prepositions: {
  odnośnie: { GEN: "regarding, with regard (to: do)" },
  per: { NOM: "per; (być z kimś per ty) to be on first-name terms; (mówić per pan) to address as pan" },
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

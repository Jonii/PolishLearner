/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 14961 more common words, and tables for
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
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
a|y i iejszy
a|ki cy
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
nn|o|o a u o em ie o|a 0 om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
a|y y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nf|a|a y y ę ą y o|e 0 om e ami ach e
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
a|ony eni
nm1|0|0 a owi a em u u|e y om y ami ach e
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
nf|a|a i i ę ą i o|
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
a|y i szy
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
nm1|a|a y y ę ą y o|y ów om ów ami ach y
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
a|ły li
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nm3|0|0 a owi 0 em u u|e y om e ami ach e
a|i i
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
a|ty ci
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
nn|um|um um um um um um um|a ów om a ami ach a
nn|o|o a u o iem u o|a 0 om a ami ach a
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e i om e ami ach e
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nn|e|e a u e em u e|a 0 om a ami ach a
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
nm3|0|0 u owi 0 em u u|e y om e ami ach e
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em u u|e i om i ami ach e
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
nf|a|a i i ę ą i o|e 0/i om e ami ach e
npt|y||y ów om y ami ach y
a|sty ści
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
npt|y||y 0 om y ami ach y
nf|0|0 y y 0 ą y y|e y om e ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm1|0|0 a owi a em u u|e ów om ów ami ach e
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
nn|e|e a u e em u e|a y om a ami ach a
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
nm3|0|0 u owi 0 em ie ie|
nf|a|a y ie ę ą ie o|
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
a|sty ści stszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
a|ty ci tszy
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
npt|ki||ki ek kom ki kami kach ki
nn|0|0 0 0 0 0 0 0|
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
nm3|0|0 a owi 0 em u u|e i om e ami ach e
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
a|ły li lszy
a|ły li lejszy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
nm3|0|0 u owi 0 em u u|
a|sny śni
a|y zy
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
a|zy i
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nf|ka|ka ki ce kę ką ce ko|
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
npt|e||e i om e ami ach e
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|ony
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
nf|a|a y y ę ą y o|e y om e ami ach e
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
a|sny śni śniejszy
a|ki cy szy
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nm3|0|0 a owi 0 iem u u|
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
nm2|0|0 a owi a em u u|e ów om e ami ach e
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
nm3|t|t tu towi t tem cie cie|
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nm2|0|0 a owi a em u u|e y om e ami ach e
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
q|o|o ga gu o giem gu o
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
a|gi dzy
npt|e||e 0 om e ami ach e
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|ić|ę isz i imy icie ą|0/ij ijmy ijcie|ił iła iło ili iły|enie|ony
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nm3|0|0 u owi 0 iem u u|
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|ić|ię isz i imy icie ią|0/ij ijmy ijcie|ił iła iło ili iły|ienie|iony
npt|a||a ów om a ami ach a
nm3|0|0 u owi 0 em ze ze|
nf|sia|sia si si się sią si siu|sie ś siom sie siami siach sie
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
nm3|0|0 a owi 0 em ie ie|
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nn|o|o a u o em zie o|a 0 om a ami ach a
npt|e||e ów om e ami ach e
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
nn|no|no na nu no nem nie no|na ien nom na nami nach na
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
a|y zy zejszy
nn|o|o a u o em ze o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
nf|0|0 i i 0 ą i i|e i om e ami ach e
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
nm2|0|0 a owi a em u u|y ów om y ami ach y
nm1|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ków kami kach ki/kowie
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
nn|o|o a u o em u o|a 0 om a ami ach a
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
nm2|0|0 a owi a em u u|e i om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony
npt|a||a 0 om a ami ach a
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
nf|a|a y ze ę ą ze o|
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
nm3|0|0 u/a owi 0/a em ie ie|y ów om y ami ach y
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm3|0|0 u owi 0 em zie zie|
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie|odzony|odzący|odząc
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|edzenie|edziony|-|-|odł
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
q|e|e ga gu e giem gu e
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
nn|e|e a u e em u e|
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
a|sły śli ślejszy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
nm3|0|0 ia iowi 0 iem iu iu|
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
nf|a|a y zie ę ą zie o|
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie
a|i i iejszy
nn|o|o a u o iem u o|
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ki/ków kami kach ki/cy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nm2|0|0 a owi a/0 em ze ze|y ów om y ami ach y
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
a|y zi szy
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
nm1|j|j ja jowi ja jem ju ju|je jów/i jom jów/i jami jach je
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
nn|no|no na nu no nem nie no|na en nom na nami nach na
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
nm2|ec|ec ca cowi ca cem cu cu|ce ców com ce cami cach ce
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nf|nia|nia ni ni nię nią ni nio|nie ni/ń niom nie niami niach nie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
a|chy si chszy
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nm3|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm3|ek|ek ka kowi ek/ka kiem ku ku|ki ków kom ki kami kach ki
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|0|0 a owi 0 em u u|
a|y zi
nf|ga|ga gi dze gę gą dze go|
npt|0||0 0 om 0 ami ach 0
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nm2|iec|iec ca cowi ca cem cu cu|ce ców com ce cami cach ce
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm1|y|y ego emu ego ym ym y|y ych ym ych ymi ych y
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nm1|0|0 a owi a em u u|e ów/y om ów/y ami ach e
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nm1|g|g ga gowi ga giem gu gu|gowie/dzy gów gom gów gami gach gowie/dzy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły
vpf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|ożenie|ożony
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
npt|i||i ów om i ami ach i
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|-|kany
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|-|ty
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły
vpf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|-|odzony
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
nm3|iel|iel la lowi iel lem lu lu|le li lom le lami lach le
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nm3|0|0 u/a owi 0 iem u u|i ów om i ami ach i
a|gi dzy ższy
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|ony
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vpf|owić|owię owisz owi owimy owicie owią|ów/owij owijmy owijcie|owił owiła owiło owili owiły|owienie|owiony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|-|ując
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|ośnięty|-|-|osł
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|-|-|owano
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
vipf|ić|ię isz i imy icie ią|0 - -|ił iła iło ili iły|ienie|iony|iący|iąc
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm3|st|st stu stowi st stem ście ście|
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie
nf|ś|ś si si ś sią si si|
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm3|0|0 a/u owi 0 em zie zie|y ów om y ami ach y
nm3|iec|iec ca cowi iec/ca cem cu cu|ce ców com ce cami cach ce
nf|a|a 0 0 ę ą 0 o|
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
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
nn|e|e ego emu e ym ym e|e ych ym e ymi ych e
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
nm3|0|0 a owi 0/a em u u|e i om e ami ach e
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując|-|ywano
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|-|-|ono
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
a|ony eni eńszy
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
npt|e||e y om e ami ach e
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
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
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze/ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
nf|ta|ta ty cie tę tą cie to|
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|-|-|iący
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nm2|er|er ra rowi ra rem rze rze|ry rów rom ry rami rach ry
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nn|o|o a u o em ie o|
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nn|oże|oże oża ożu oże ożem ożu oże|oża óż ożom oża ożami ożach oża
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
vpf|ić|ę isz i imy icie ą|0/ij ijmy ijcie|ił iła iło ili iły
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
vpf|yć|ę ysz y ymy ycie ą|0 - -|ył yła yło yli yły|enie|ony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
nf|nia|nia ni ni nię nią ni niu|nie ń niom nie niami niach nie
a|zny źni
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|eprzeć|eprę eprzesz eprze eprzemy eprzecie eprą|eprzyj eprzyjmy eprzyjcie|parł parła parło parli parły|parcie|party
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie
vpf|ć|m sz 0 my cie dzą|j jmy jcie|ł ła ło li ły|nie|ny
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|wany|-|jąc
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dzenie|dziony
nm1|ony|ony onego onemu onego onym onym ony|eni onych onym onych onymi onych eni
vpf|ić|ę isz i imy icie ą|0 - -|ił iła iło ili iły|enie|ony
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
npt|ła||ła eł łom ła łami łach ła
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
nm3|ń|ń nia niowi ń niem niu niu|
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|jąc
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy znijcie|zł zła zło zli zły|znięcie|znięty
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|ożenie|ożony|ożący|ożąc
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any
a|zny źni źniejszy
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
nm1|ś|ś sia siowi sia siem siu siu|sie siów siom siów siami siach sie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie|darty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|-|arty
nm2|ś|ś sia siowi sia siem siu siu|sie si/siów siom sie siami siach sie
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|-|any
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy znijcie|zł zła zło zli zły
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|-|rany
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory orami orach ory
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc|-|no
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
vpf|ić|ię isz i imy icie ią|0 - -|ił iła iło ili iły|ienie|iony
vpf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|-|ując
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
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
nm2|ół|ół oła/ołu ołowi oła/ołu ołem ole ole|oły ołów ołom oły ołami ołach oły
vipf|tać|czę czesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm3|en|en na nowi en nem nie nie|ny nów nom ny nami nach ny
nm1|ł|ł ła łowi ła łem le le|ły łów łom ły łami łach ły
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|
nm3|0|0 a owi 0 em u u|e ów/y om e ami ach e
a|y zi =bledszy
vipf|ednąć|ednę edniesz ednie edniemy edniecie edną|ednij ednijmy ednijcie|adł adła adło edli adły
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
a|hy zi hszy
nm1|zen|zen zna znowi zna znem źnie źnie|zny/źni znów znom znów znami znach zny/źni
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
nm1|y|y ego emu ego ym ym y|y/owie ych ym ych ymi ych y/owie
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
nm3|0|0 u/a owi 0 iem u u|
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm3|ier|ier ra rowi ier rem rze rze|ry rów rom ry rami rach ry
nf|źka|źka źki źce źkę źką źce źko|źki ziek źkom źki źkami źkach źki
nf|0|0 y y 0 ą y y|
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|-|nąc
nm1|0|0 a u a em ie ie|i/y ów om ów ami ach i/y
vipf|tać|zczę zczesz zcze zczemy zczecie zczą|zcz zczmy zczcie|tał tała tało tali tały
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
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
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła/nęła ło/nęło nęli ły/nęły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując|-|iwano
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
nm2|zd|zd zda zdowi zda zdem ździe ździe|zdy zdów zdom zdy zdami zdach zdy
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
nm1|0|0 a owi 0/a em ze ze|zy ów om ów ami ach zy
a|ki cy =elegantszy
nm3|0|0 a owi 0/a iem u u|
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
nm3|0|0 u/a owi 0 em ze ze|y ów om y ami ach y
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
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź - -|odził odziła odziło odzili odziły|odzenie|odzony|-|odząc
vipf|ić|ię isz i imy icie ią|0/ij ijmy ijcie|ił iła iło ili iły|ienie|iony|iący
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
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vipf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony|zący|ząc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
vipf|ać|am asz a amy acie ają|z/aj ajmy ajcie|ał ała ało ali ały
nm3|zd|zd zdu zdowi zd zdem ździe ździe|zdy zdów zdom zdy zdami zdach zdy
vipf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały|zdanie|-|żdżący|żdżąc
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|t|t tu/ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi a/0 em u u|e ów om e ami ach e
nm3|0|0 0 0 0 0 0 0|
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
q|eż|eż;x/uż;v uż uż eż;x/uż;v uż uż eż;x/uż;v
nm3|0|0 u owi 0 em ie ie|y y/ów om y ami ach y
nm1|a|a y zie ę ą zie o|zi ów om ów ami ach zi
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm2|ec|ec ca cowi ca/ec cem cu cu|ce ców com ce cami cach ce
nm3|0|0 iu iowi 0 iem iu iu|ie i iom ie iami iach ie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm1|ziec|ziec źca źcowi źca źcem źcu źcu|źcy źców źcom źców źcami źcach źcy
nm1|0|0 a owi a em u u|owie y om y ami ach owie
nm1|ka|ka ki ce kę ką ce ko|cy ków kom ków kami kach cy
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nf|ma|ma my mie mę mą mie mo|my m/em mom my mami mach my
nm2|zeł|zeł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|ać|ę esz e emy ecie ą|0 - -|ał ała ało ali ały|-|-|-|ąc
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
nm1|ja|ja i i ję ją i jo|je jów jom jów jami jach je
nm3|ieł|ieł ła łowi ieł łem le le|ły łów łom ły łami łach ły
q|a|a;x/u;v u u a;x/u;v u/oma u a;x/u;v
q|adziesiąt|adziesiąt;x/udziesięciu;v udziesięciu udziesięciu adziesiąt;x/udziesięciu;v udziesięciu/udziesięcioma udziesięciu adziesiąt;x/udziesięciu;v
q|aset|aset;x/uset;v uset uset aset;x/uset;v uset uset aset;x/uset;v
vipf|kać|zczę zczesz zcze zczemy kacie zczą|zcz - zczcie|kał kała kało kali kały|kanie|-|-|zcząc
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
nm3|0|0 a/u owi 0/a em ie ie|y ów om y ami ach y
vipf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
nm2|a|a i i ę ą i o|e i om e ami ach e
a|y i =kochańszy
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|-|ojący
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|tać|czę tasz cze/ta tamy tacie tają|cz - czcie|tał tała tało tali tały|tanie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący|ząc
nm3|0|0 a/u owi 0 em u u|e i om e ami ach e
nm2|zioł|zioł zła złowi zła złem źle źle|zły złów złom zły złami złach zły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc|-|ono
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie
nm2|0|0 a owi a em u u|e i om e/i ami ach e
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
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|-|cząc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
vipf|gać|żę żesz że żemy żecie żą|żyj żyjmy żyjcie|gał gała gało gali gały
nm1|0|0 a owi a em u u|e y/ów om y/ów ami ach e
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
nm1|ciek|ciek ćka ćkowi ćka ćkiem ćku ćku|ćkowie ćków ćkom ćków ćkami ćkach ćkowie
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nf|ja|ja i i ję ją i jo|
vipf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy znijcie|zł zła zło zli zły|znięcie|-|znący
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
nm1|ł|ł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nm2|y|y ego emu ego ym ym y|e ych ym e ymi ych e
nm1|zec|zec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
vipf|tać|czę cesz cze cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony|ożący|ożąc
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
vipf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|-|-|-|okł
nf|a|a i i ę ą i o|e i/0 om e ami ach e
nm2|ól|ól ola olowi ola olem olu olu|ole oli olom ole olami olach ole
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|ić|ę isz i imy icie ą|0/ij ijmy ijcie|ił iła iło ili iły|enie
nf|0|0 y y 0 ą y y|y y om y ami ach y
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
vpf|ec|ekę eczesz ecze eczemy eczecie eką|ecz eczmy eczcie|ókł ekła ekło ekli ekły|-|eczony|-|-|okł
nm3|0|0 u/a owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
nf|ola|ola oli oli olę olą oli olo|ole ol/ól olom ole olami olach ole
a|ży zi
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
nm1|el|el ela elowi ela elem elu elu|ele ół ołom ół ółmi ołach ele
nm1|ób|ób oba obowi oba obem obie obie|oby/obi obów obom obów obami obach oby/obi
nf|asta|asta asty eście astę astą eście asto|asty ast astom asty astami astach asty
a|zły źli
nm3|iel|iel lu lowi iel lem lu lu|le li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli ły|-|-|nący
nm1|el|el la lowi la lem lu lu|lowie lów lom lów lami lach lowie
nm1|a|a y zie ę ą zie o|zi/owie ów om ów ami ach zi/owie
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|żarł żarła żarło żarli żarły
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|-|ziony
nm1|0|0 a owi a iem u u|i/owie ów om ów ami ach i/owie
nn|e|e a u e em u e|a 0/y om a ami ach a
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|-|-|sząc|-|szono
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|-|-|owano
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|-|zany
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|-|-|szczono
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły
q|a|a;t/ie;f/u;v/aj;v/óch;v u/óch u/óm/om a;t/ie;f/u;v/óch;v u/oma/iema;f u/óch a;t/ie;f/u;v/aj;v/óch;v
vpf|nić|nię nisz ni nimy nicie nią|ń/nij nijmy nijcie|nił niła niło nili niły|nienie|niony
vpf|ieć|- - e - - -|- - -|- - iało - -
vipf|ć|- - 0 - - -|- - -|- - ło - -
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vpf|c|knę czesz cze czemy czecie kną|knij - -|kł kła kło kli kły
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|jący
vpf|ec|ekę eczesz ecze eczemy eczecie eką|ecz eczmy eczcie|ókł ekła ekło ekli ekły|-|-|-|-|okł
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|ożenie|ożony|-|ożąc
vipf|ywać|uję ywasz uje ujemy ywacie ują|ywaj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
a|y i =opłakańszy
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
nm1|0|0 a owi a iem u u|i/owie ów om ów/i ami ach i/owie
nm1|ta|ta ty cie tę tą cie to|towie tów tom tów tami tach towie
vpf|c|knę czesz knie czemy czecie kną|knij - -|kł kła kło kli kły|czenie|czony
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
vpf|ić|ię isz i imy icie ią|0/ij ijmy ijcie|ił iła iło ili iły|ienie
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
vipf|ać|ę esz e emy ecie ą|aj ajmy ajcie|ał ała ało ali ały|anie
q|ę|ę;x/u;v u u ę;x/u;v u/oma u ę;x/u;v
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy znijcie|zł zła zło zli zły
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
vipf|kać|kam kasz ka kamy kacie kają|kaj/zcz kajmy kajcie|kał kała kało kali kały|kanie
nf|wa|wa wy wie wę wą wie wo|wy iew wom wy wami wach wy
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc|-|cono
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|-|-|-|ozł
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|ożenie
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|kać|kam kasz zcze kamy kacie kają|zcz - -|kał kała kało kali kały
vpf|ździć|żdżę ździsz ździ ździmy ździcie żdżą|ździj ździjmy ździjcie|ździł ździła ździło ździli ździły
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nf|a|a y y ę ą y o|e y/0 om e ami ach e
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie|szczony
nm2|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
nm3|ół|ół ołu ołowi ół ołem ele ele|oły ołów ołom oły ołami ołach oły
vpf|ieć|iem iesz ie iemy iecie ieją|0/iej iejmy iejcie|iał iała iało ieli iały|ienie|-|-|-|-|iano
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|szcząc
vpf|znąć|znę źniesz źnie źniemy źniecie zną|źnij źnijmy źnijcie|znął znęła znęło znęli znęły
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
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
vipf|ąść|ędę ędziesz ędzie ędziemy ędziecie ędą|ędź/ądź ądźmy ądźcie|ądł ędła ędło ędli ędły|ędzenie
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
nm3|dzień|dzień ednia edniowi dzień edniem edniu edniu|ednie edni edniom ednie edniami edniach ednie
nm1|0|0 a owi a iem u u|i ów om ów/i ami ach i
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły|edzenie|edzony
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj - -|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|any
vpf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|oknięty|-|-|okł
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła nęło nęli ły|-|nięty
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|spanie|spany
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
vpf|yć|ę ysz y ymy ycie ą|0/yj yjmy yjcie|ył yła yło yli yły|enie
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|jony
vipf|nić|nię nisz ni nimy nicie nią|ń - -|nił niła niło nili niły|-|-|-|niąc
vpf|c|knę czesz cze czemy czecie kną|knij - -|kł kła kło kli kły|czenie|czony
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|nięty
nn|owie|owie owia owiu owie owiem owiu owie|owia ów owiom owia owiami owiach owia
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
vpf|zić|zię zisz zi zimy zicie zią|ź źmy źcie|ził ziła ziło zili ziły|zienie|ziony
vpf|ić|ę isz i imy icie ą|0 - -|ił iła iło ili iły|-|ony
a|y i =rumieńszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nn|sło|sło sła słu sło słem śle sło|sła sł słom sła słami słach sła
nm3|0|0 ia/a iowi/owi 0/a iem/em iu/ie iu/ie|ie/y iów/ów iom/om ie/y iami/ami iach/ach ie/y
vipf|ić|ię isz i imy icie ią|0 - -|ił iła iło ili iły|ienie|iony|-|iąc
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
nm2|óg|óg oga ogowi oga ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|niący|niąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
nn|o|o a u o em u o|a ów om a ami ach a
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
nm1|0|0 a owi a em u u|i ów om ów ami ach i
nf|nia|nia ni ni nię nią ni nio|nie ni/ien niom nie niami niach nie
nm2|seł|seł sła słowi sła słem śle śle|sły słów słom sły słami słach sły
vipf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
nm1|0|0 a owi a em ie ie|i/y ów om ów/y ami ach i/y
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|y zy szy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc|-|zono
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|-|cący
npt|ce||ce iec/ców com ce cami cach ce
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący
vipf|tać|czę czesz cze/ce cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
a|ki cy =szerszy
nm3|ew|ew wu/wa wowi ew wem wie wie|wy wów wom wy wami wach wy
nm1|0|0 a owi a em u u|y ów om ów ami ach y
vipf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie|olony|olący|oląc
nm1|ier|ier ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc|-|zono
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|-|-|nąc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|-|ejący|ejąc|-|ano
a|ły li =śmielszy
nm3|ć|ć cia ciowi ć ciem ciu ciu|ci ci ciom ci ciami ciach ci
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|-|-|zący
nn|atło|atło atła atłu atło atłem etle atło|atła ateł atłom atła atłami atłach atła
a|y y szy
nn|ęto|ęto ęta ętu ęto ętem ęcie ęto|ęta ąt ętom ęta ętami ętach ęta
nm1|0|0 a owi a em ze ze|y/owie ów om ów ami ach y/owie
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vipf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|-|iąc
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
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś - -|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
nm1|ec|ec ca cowi ca cem cu cze|cy ców com ców cami cach cy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm3|ów|ów owia owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|-|-|to
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
nm3|ń|ń niu niowi ń niem niu niu|nie ni niom nie niami niach nie
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy -|kł kła kło kli kły
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|-|-|-|ano
vpf|ęknąć|ęknę ękniesz ęknie ękniemy ękniecie ękną|ęknij ęknijmy ęknijcie|ęknął/ąkł ękła ęknęło ękli ęknęły|ęknięcie
a|y i =ukochańszy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vpf|yć|ę ysz y ymy ycie ą|yj yjmy yjcie|ył yła yło yli yły|enie
nm1|ły|ły łego łemu łego łym łym ły|li łych łym łych łymi łych li
a|y i =umiarkowańszy
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|orz/órz orzmy orzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|jący|jąc
vpf|c|knę czesz cze/knie czemy czecie kną|knij - -|kł kła kło kli kły|czenie|czony
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chnęli chły|-|chnięty|-|-|chł
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły
vpf|ić|ę isz i imy icie ą|ij/0 ijmy ijcie|ił iła iło ili iły|enie|ony
nm3|el|el la lowi el/la lem lu lu|le li lom le lami lach le
nm1|0|0 a owi a em ze ze|y/zy ów om y/ów ami ach y/zy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|ciąć|etnę etniesz etnie etniemy etniecie etną|etnij etnijmy etnijcie|ciął cięła cięło cięli cięły|cięcie|cięty
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|oż/óż ożmy ożcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie
nf|0|0 0 0 0 0 0 0|
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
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
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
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
vipf|zeć|zę zesz ze/e zemy zecie ą|zyj zyjmy zyjcie|zał zała zało zeli zały|zenie|-|zący
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|c|knę czesz knie czemy czecie kną|knij - -|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź - -|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły
vpf|ać|ę esz e emy ecie ą|0/aj ajmy ajcie|ał ała ało ali ały
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|ęty
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany
a|y i =wyrafinowańszy
vpf|c|knę kniesz knie czemy czecie kną|knij - knijcie|kł kła kło kli kły|czenie
vpf|chnąć|chnę chniesz chnie chniemy chniecie chną|chnij chnijmy chnijcie|echł chła chło chli chły|chnięcie|chnięty|-|-|chł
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
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły|nięcie
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|orać|orzę orzesz orze orzemy orzecie orzą|orz/órz orzmy orzcie|orał orała orało orali orały|oranie|orany
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij/ąż ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły|ężenie|ężony
npt|a||a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła ło nęli nęły|nięcie|nięty|-|-|ł
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|-|spany
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|-|ożony
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś/ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
a|y i =zaufańszy
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|-|-|-|ożąc
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
vpf|ić|ię isz i imy icie ią|0/ij ijmy ijcie|ił iła iło ili iły
nm3|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vpf|ednąć|ednę edniesz ednie edniemy edniecie edną|ednij ednijmy ednijcie|adł adła adło edli adły|ednięcie
vpf|nić|nię nisz ni nimy nicie nią|ń/nij nijmy nijcie|nił niła niło nili niły
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|-|tany
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|ony
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł/żarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|giąć|egnę egniesz egnie egniemy egniecie egną|egnij egnijmy egnijcie|giął gięła gięło gięli gięły|gięcie|gięty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie
nn|ele|ele ela elu ele elem elu ele|oła ół ołom oła ołami ołach oła
nm1|0|0 a owi a em ie ie|y/owie ów om ów ami ach y/owie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść/ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|znąć|znę zniesz znie zniemy zniecie zną|znij/źnij znijmy znijcie|zł zła zło zli zły|-|znięty
vpf|oknąć|oknę okniesz oknie okniemy okniecie okną|oknij oknijmy oknijcie|ókł okła okło okli okły|-|-|-|-|okł
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły
vpf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|-|ożony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął/ł nęła/ła nęło/ło nęli/li nęły/ły|nięcie
nf|orza|orza orzy orzy orzę orzą orzy orzo|orze órz orzom orze orzami orzach orze
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|żony
vpf|c|knę czesz knie czemy czecie kną|knij - -|kł kła kło kli kły|czenie
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
vpf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|-|ędnięty
a|zły źli źlejszy
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|odź/ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie|odzony|-|odząc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|-|ąc
vipf|ić|ę isz i imy icie ą|ij/0 ijmy ijcie|ił iła iło ili iły
vipf|ać|am asz a amy acie zą|z - -|ał ała ało ali ały|anie|-|zący|ząc
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
nm1|ób|ób oba obowi oba obem obie obie|obi obów obom obów obami obach obi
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
vipf|ozić|ożę ozisz ozi ozimy ozicie ożą|oź/óź oźmy oźcie|oził oziła oziło ozili oziły|ożenie|ożony|ożący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
osoba 232 person
każdy 409 every, each; everyone
miejsce 79 place; seat; room (space)
cały 50 whole, all; unharmed
strona 5 side; page, website; party (to a deal)
raz 1019 time (as in three times), occasion; once
dwa 728 two
wiele 337 many, much
drugi 220 second; the other
koniec 196 end
kilka 799 a few, several
część 8 part, piece; some (of)
znaleźć 568 to find; (się) to turn up, to end up =znajdować
sposób 283 way, manner, method
grupa 5 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 72 goal, purpose; target
temat 9 subject, topic, theme
historia 2 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
własny 162 own, one’s own
trzy 493 three
inform|-acja 2 information, piece of information <informować ~INTL:cja
system 3 system
ile 337 how much, how many
tyle 337 so much, so many
bóg 663 god; God
program 3 programme, schedule; computer program
należeć 140 to belong (to: do); (należy) one should; (się) to be due, to be deserved
sytuacja 2 situation
projekt 9 project, plan, design; draft (of a law)
różny 0 different, various
rząd 35 government; row, line
chwila 86 moment, while
firma 5 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 2 (political) party; game (of chess); batch
nadzieja 205 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
władz|-a 26 power, authority; the authorities <władać
działać 116 to work, to function; to act =zadziałać
wiek 13 age; century
czuć 289 to feel; to smell; (się) to feel (well, ill) =poczuć
istnieć 524 to exist =zaistnieć
typ 3 type, kind; guy (informal)
rada 33 advice; council, board
praw|-dz|-iwy 43 true, real, genuine <prawda #||(adjective)
brak 13 lack, shortage; there is no
siła 126 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 4 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 831 whore; as a curse: fuck! (vulgar)
prezydent 34 president; mayor (of a large city)
głos 3 voice; vote
fakt 9 fact
wzgląd 373 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 5 girl; girlfriend
członek 81 member (of a group)
bada|-nie 4 examination, test; (plural) research <badać ~NOM:vn
stanowić 542 to be, to make up, to constitute
zespół 294 team, group; band; syndrome
walka 24 fight, struggle, battle
poziom 3 level, standard
dotyczyć 329 to concern, to be about, to apply to
wierz|-yć 235 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
środek 20 middle, centre; means, measure; agent
społeczny 0 social, public, community
klasa 5 class, year (at school); classroom
na-|zw|-a 5 name (of a thing or place) <nazwać ~NOM:zero
lista 172 list
teren 3 area, ground, terrain
rodzic 99 parent <rodzić
akcja 2 action, campaign; share (in a company)
artykuł 48 article; item, product
Europa 106 Europe
tworzyć 617 to create, to form =stworzyć
policja 2 police
ruch 89 movement, motion; traffic; exercise <ruszać
szukać 11 to look for, to search =poszukać
kultura 27 culture; good manners
maj 215 May
s-|potka|-nie 4 meeting <spotkać ~NOM:vn
plan 3 plan; timetable; map (of a town)
internet 9 internet
europej|-ski 7 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 26 border, limit
serce 79 heart
źródło 115 source; spring (of water)
okres 3 period, time; (menstrual) period
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 85 text; lyrics
minuta 21 minute
rozwój 122 development, growth <rozwijać
potrafić 986 to be able to, to know how to
forma 5 form, shape; mould
podobać 62 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
ciało 484 body
centrum 65 centre, town centre
podobny 6 similar (to: do), alike
sąd 35 court (of law); judgement, opinion
o-|chron|-a 5 protection; security (guards) <ochronić ~NOM:zero
na-|zywać 11 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
pewny 6 sure, certain; reliable
media 246 the media; utilities (gas, water)
autor 25 author
ogół 48 the whole; (w ogóle) at all; (na ogół) usually
liczyć 100 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 1084 chance, opportunity
dziać 731 (się) to happen, to be going on
minister 315 minister (in government)
pełny 6 full; complete
komentarz 54 comment, commentary
cena 5 price
budyn|-ek 29 building <budować ~NOM:ek
twarz 96 face
obecny 0 present, current
tysiąc 1129 thousand
postać 579 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 15 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 1022 role, part; farmland, soil
cztery 493 four
rosyj|-ski 7 Russian <Rosja ~ADJ:ski
marzec 546 March
walcz|-yć 235 to fight, to struggle <walka #|(verb)
ameryk|-ański 7 American <Ameryka ~ADJ:ski
cieszyć 142 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 73 to be enough, to suffice <starczyć =wystarczać #done
opinia 2 opinion; reputation
materiał 48 material; cloth, fabric
tytuł 48 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 3 process; trial, lawsuit
prosty 127 simple, easy; straight
po-|jawić 180 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 43 possible <móc #|(adjective)
milion 71 million
konto 148 account (at a bank or online)
po-|trzeb|-a 5 need <trzeba #(faded)
wspólny 0 common, shared, joint
rama 5 frame
stopień 352 degree; step, stair; mark, grade
Rosja 40 Russia
suma 5 sum, total, amount
nagrod|-a 114 prize, award, reward <nagrodzić
szczęście 45 happiness; luck
warunek 29 condition
społecz|-eństwo 14 society <społeczny ~SFX:stwo
styl 72 style
oba 899 both
pieniądz 951 money (usually pieniądze), currency
niem|-iec|-ki 7 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
kwestia 2 question, issue, matter
bliski 652 close, near; (plural) loved ones
jasny 192 bright, light, clear
trwać 19 to last, to go on =potrwać
błąd 373 mistake, error
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
pozwolić 588 to allow, to let =pozwalać
dziwny 6 strange, odd, weird
studio 1078 studio
sieć 8 network, net, web; chain (of shops)
Twitter 378 Twitter
racja 2 being right (mieć rację), reason; ration
chor|-oba 232 illness, disease <chory #|(noun)
piosen|-ka 1 song <pieśń ~DIM:fn
z-|jednoczyć 15 to unite, to unify; (się) to unite, to join forces <jednoczyć =jednoczyć ~ASP:pf
styczeń 1079 January
bez-|piecz|-eństwo 14 safety, security <bezpieczny ~SFX:stwo
poł|-owa 120 half; middle <pół #|(noun)
od-|być 241 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
obraz 3 picture, painting, image
produk|-cja 2 production, output <produkować ~INTL:cja
reszta 21 the rest, remainder; change (money)
święty 134 holy, sacred; saint
sezon 3 season (for sport, tourism, TV)
ofiara 421 victim; sacrifice, offering
region 3 region
świetny 6 great, excellent, brilliant
gmina 5 commune, municipality (a local district)
seria 2 series, batch
linia 2 line; (transport) route
klub 3 club
atak 13 attack; fit (of illness, rage)
numer 30 number; issue (of a magazine)
za-|wier|-ać 11 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć ~ASP:ipf #shut|close|keep …ing
zależeć 1215 to depend (on: od); to matter (to someone)
starać 116 (się) to try; to apply (for: o) =postarać
bud|-owa 120 construction; building site; structure <budować #|(noun)
wydarz|-enie 4 event <wydarzyć ~NOM:vn
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 6 private, personal
Francja 40 France
moc 96 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 58 boss, head, chief
s-|tworzyć 268 to create, to make <tworzyć =tworzyć ~ASP:pf
wiedz|-a 26 knowledge <wiedzieć
zdobyć 241 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) =zdobywać
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
sukces 3 success
sens 3 sense, meaning, point
krew 535 blood
kontrola 2 check, inspection; control
szpital 141 hospital
za-|chod|-ni 55 western, west <zachód #||(adjective)
jedn|-ost|-ka 1 unit; individual <jedność ~DIM:fn
Jezus 783 Jesus
złot|-y 59 gold, golden; zloty (the currency) <złoto
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 705 far, distant
średni 55 average, medium, middle; secondary (school)
pięć 334 five
bank 13 bank
o-|bron|-a 5 defence <obronić ~NOM:zero
doświadcz|-enie 4 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 116 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 6 nice, great, cool
próba 5 attempt, try; test, trial; rehearsal
pozwalać 116 to allow, to let <pozwolić =pozwolić
wykonać 37 to carry out, to perform, to make =wykonywać
jedz|-enie 4 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
sil|-ny 6 strong, powerful <siła ~ADJ:ny
z-|gadzać 116 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
dzisiej|-szy 166 today’s, present-day <dzisiaj #|of …
wspaniały 144 wonderful, magnificent, splendid
ogrom|-ny 6 huge, enormous <ogrom ~ADJ:ny
obszar 30 area, territory
koszt 459 cost, expense
dokument 9 document; documentary
za-|chowa|-nie 4 behaviour <zachować ~NOM:vn #for keeps|keep
brzmieć 667 to sound; to read, to go (of a text) =zabrzmieć
po-|z-|o-|sta|-ły 50 remaining, other, the rest of <pozostać #||||…-ed
francu|-ski 7 French <Francuz ~ADJ:ski
ws-|chod|-ni 55 eastern, east <wschód #||(adjective)
serial 69 TV series
bronić 284 to defend, to protect (from: przed) =obronić
światło 1104 light
let|-ni 55 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 721 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 5 thesis, claim, argument
wy-|bor|-czy 18 electoral, election <wybory #||(adjective)
na-|zw|-isko 66 surname, last name <nazwa #||(noun)
armia 2 army
żołnierz 32 soldier
konkurs 3 contest, competition
wola 2 will, wish
po-|trzeb|-ny 6 needed, necessary <potrzeba ~ADJ:ny
dupa 5 arse, ass (vulgar)
stacja 2 station
święt|-o 1106 holiday, feast day, celebration <święty
link 13 link (on the web)
facet 34 guy, bloke
treść 8 content, contents
okol|-ica 26 area, neighbourhood, surroundings <około #around|thing
wrażenie 4 impression, sensation
stos|-unek 29 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
para 27 pair, couple; steam
scena 5 stage; scene
pora 223 time (of day); (pora roku) season
dawny 6 former, old, of long ago
witać 11 to welcome, to greet; (się) to say hello (to: z) =powitać
prezes 49 chairman, president (of a company)
kończ|-yć 100 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 2 education <edukować ~INTL:cja
twierdzić 598 to claim, to say, to maintain
wymagać 11 to require, to demand, to need
element 9 element, part
wyspa 5 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 11 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 71 a hair; hair (in the plural)
różn|-ica 26 difference <różny #|thing
obywatel 84 citizen
broń 125 weapon, arms
u-|czu|-cie 45 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 74 to lose; to waste <tracić =tracić ~ASP:pf
wy-|korzyst|-ywać 94 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 810 turn (in a queue or game); railway
bohater 118 hero; main character
drużyna 5 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 85 height (of a person); growth, increase <wzrosnąć ~NOM:zero
kategoria 2 category
kolor 30 colour
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
parę 945 a couple, a few
metoda 33 method
po-|jawiać 19 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 1045 judge; referee <sądzić #judge|one who
chłop|-ak 481 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 45 use <użyć ~NOM:vn #(faded)|use
polecać 11 to recommend; to instruct, to order <polecić =polecić
urząd 373 (government) office, authority; post
po-|przed|-ni 55 previous, former <przed #(faded)||(adjective)
zastanawiać 116 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 975 field; area
drzewo 14 tree; wood
serwis 3 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 2 union
trafić 44 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) =trafiać
gwiazda 523 star
brak|-ować 151 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
krok 13 step, pace
energia 2 energy, power
kara 27 punishment, penalty, fine
płyta 21 record, disc, album; slab, panel
Ukraina 106 Ukraine
wywiad 35 interview; intelligence (service)
portal 69 website, web portal
dyrektor 25 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 37 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 6 normal; full-price (ticket) <norma ~INTL:alny
relacja 2 relationship; account, report
gospodar|-czy 18 economic <gospodarka #manager|(adjective)
sta|-ły 50 constant, permanent, regular; solid <stać #|…-ed
ws-|par|-cie 45 support <wesprzeć ~NOM:vn #up
ból 476 pain, ache <boleć
odpowied|-ni 370 suitable, appropriate, right <odpowiadać #|(adjective)
służ|-yć 235 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 66 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 16 participant
profil 69 profile
dzien|-nik|-arz 32 journalist <dziennik ~SFX:arz
po-|dróż 96 journey, trip, travel <droga #along
za-|praszać 11 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 5 party; event
opozycja 2 opposition
model 69 model
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 29 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
lato 833 summer
funkcja 2 function; post, role
sądz|-ić 212 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 421 faith, belief
baza 5 base, basis
ciężki 193 heavy; hard; serious (of an illness)
za-|kończ|-yć 15 to finish, to end, to complete <kończyć =kończyć #done
na-|zwać 160 to call, name <zwać =nazywać #onto
los 3 fate, lot; lottery ticket
kampania 2 campaign
ściana 5 wall
Ameryka 24 America
przyczyna 5 cause, reason
po-|wietrz|-e 101 air <wiatr #(faded)
klient 34 customer, client
kandydat 34 candidate, applicant
kasa 5 till, checkout, ticket office; money
technologia 2 technology
gospodar|-ka 1 economy; management <gospodarz #manager|(activity)
wykon|-ywać 94 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 64 service <służyć ~NOM:zero #done|serve
zakres 3 range, scope, extent
reklama 5 advertisement, advert; advertising
teoria 2 theory
marka 1 brand, make; mark (old currency)
auto 148 car
trasa 5 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 39 surface; area <wierzch #along||(noun)
telewizja 2 television, TV
wynikać 62 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 29 result, effect, consequence
premier 25 prime minister
rosnąć 1023 to grow, to rise, to increase =urosnąć
traktować 12 to treat =potraktować
charakter 30 character, personality; nature
tłumacz|-enie 4 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
test 85 test
słaby 43 weak, poor
po-|czu|-cie 45 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange; (się) to get organised <organizować =organizować ~ASP:pf
zwać 1262 to call, to name
opieka 24 care; custody, guardianship
z-|ginąć 178 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
wina 5 fault, guilt, blame
o-|cen|-a 5 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 5 play, fun, game; party <zabawić ~NOM:zero
mistrz 111 master, champion
obóz 198 camp
kanał 48 channel, canal; sewer
polegać 19 to rely (on: na); to consist (in: na)
przekonać 37 to convince, to persuade; (się) to find out =przekonywać
interes 3 business, deal; interest
strefa 5 zone, area
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 114 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange; (się) to get organised =zorganizować
Londyn 105 London
komputer 42 computer
piłka 1 ball; (piłka nożna) football
medycz|-ny 0 medical <medycyna
Łódź 852 Łódź (city)
robot 183 robot; (kitchen) food processor
chuj 209 dick (vulgar)
kod 35 code
po-|z-|o-|sta|-ć 349 to remain, to stay, to be left <zostać =pozostawać #behind
nieco 884 a little, somewhat, slightly <co
przestrzeń 125 space, expanse
osob|-isty 127 personal, private <osoba #|of …
z-|niszczyć 15 to destroy, to ruin; (się) to get damaged, to wear out <niszczyć =niszczyć ~ASP:pf
gówno 280 shit, crap (vulgar)
religia 2 religion
có|-ż 691 well, oh well; what (emphatic) <co #what
dolar 130 dollar
za-|kup 3 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 79 tool, instrument
za-|groż|-enie 4 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 276 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 212 to govern, to rule, to be in charge <rząd #|(verb)
konstytucja 2 constitution
fan 49 fan, admirer
papież 32 pope
obiekt 9 object; building, facility
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
chronić 284 to protect (from: przed); (się) to protect oneself, to take shelter (from: przed) =ochronić
o-|siągnąć 90 to achieve, to reach, to attain <sięgnąć =osiągać #done
u-|lubi|-ony 502 favourite <lubić ~PART:ny #done
żart 9 joke
tłumacz|-yć 100 to explain; to translate; (się) to explain oneself, to make excuses <tłumacz =wytłumaczyć #|(verb)
wy-|korzyst|-ać 37 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
s-|towarzysz|-enie 4 association, society <stowarzyszyć ~NOM:vn
Chiny 95 China
mapa 5 map
po-|par|-cie 45 support, backing <poprzeć ~NOM:vn
obcy 18 foreign, strange; a stranger
dzieło 509 work (of art), creation
mózg 13 brain
instytucja 2 institution
platforma 5 platform
hasło 298 password; slogan; dictionary entry
rzeka 24 river
o-|puścić 107 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <puścić =opuszczać #away
produc|-ent 34 producer, manufacturer <produkować #|one who
ksiądz 823 (Catholic) priest
s-|twierdzić 61 to state; to find, to establish <twierdzić =stwierdzać #done
bawić 643 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 4 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
pełn|-ić 948 to perform (a duty), to hold (an office) <pełny ~VRB:ić
o-|środek 20 centre (a place, an institution); resort <środek
sala 86 hall, large room; (hospital) ward
szczyt 9 peak, summit, top; rush hour
po-|z-|o-|stawać 362 to remain, to stay <pozostać =pozostać ~ASP:ipf
dokonać 37 to carry out, to make; to accomplish; (się) to take place, to come about =dokonywać
dotrzeć 720 to reach, to get (to: do) =docierać
skala 86 scale, extent
licz|-ny 6 numerous <liczyć ~ADJ:ny
Wrocław 355 Wrocław (a city in south-west Poland)
duch 295 spirit, ghost
republika 24 republic
kierować 12 to direct, to send; to manage; to drive; (się) to be guided (by: INS); to head (for: do, na) =skierować
metr 42 metre
tradycja 2 tradition
blog 654 blog
premiera 27 premiere, first night; launch, release
opcja 2 option
dół 294 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
sześć 334 six
festiwal 69 festival
konferencja 2 conference
lewy 0 left; fake, dodgy (informal)
taca 26 tray
wyrok 13 sentence, verdict, judgement
czyn|-ić 284 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 7 Catholic <katolik ~ADJ:ski
palec 265 finger; toe
minister|-stwo 14 ministry <minister ~SFX:stwo
od-|bywać 11 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 4 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
niebo 14 sky, heaven
po-|święc|-ić 74 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <święcić =poświęcać
Paweł 947 a first name
album 3 album
w-|czes|-ny 192 early <czas ~ADJ:ny #in
Facebook 739 Facebook
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 122 peace, calm, quiet
mistrz|-ostwo 14 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 6 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
martwić 292 to worry; (się) to be worried =zmartwić
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
Poznań 587 Poznań (city)
po-|pierać 11 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 3 course; exchange rate
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
nie-|wielki 7 small, slight <wielki ~ADJ:neg
po-|równa|-nie 4 comparison <porównać ~NOM:vn
konkret|-ny 6 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
o-|głos|-ić 124 to announce, to declare <głosić =ogłaszać #all around
o-|przeć 169 to lean, to base (on: na); (się) to lean (on, against); to resist <przeć =opierać #against
spółka 1 company, partnership
wieczór 1168 evening
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
usta 314 mouth, lips
demokracja 2 democracy
ogień 352 fire; a light (for a cigarette)
masa 5 mass; lots, loads (of)
nienawidzić 212 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 1093 wide, broad
Andrzej 99 a first name
za-|kończ|-enie 4 ending, conclusion <zakończyć ~NOM:vn
skóra 27 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 337 not much, not many, little <wiele
u-|mieścić 107 to place, to put <mieścić =umieszczać #settled|place
liga 64 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
plac 72 square (in a town); yard, site
marz|-enie 4 dream, wish <marzyć ~NOM:vn
termin 3 deadline, date, appointment; term (word)
zemrzeć 1241 to die, to pass away
u-|wierz|-yć 354 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
palić 254 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
z-|więk|-sz|-yć 15 to increase <większy =zwiększać ~VRB:ić #make
za-|chować 37 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
hotel 69 hotel
tło 115 background
zwycię|-stwo 14 victory, win <zwyciężyć ~SFX:stwo
boleć 660 to hurt, to ache =zaboleć
wizyta 21 visit; appointment
policj|-ant 34 policeman, police officer <policja #|one who
o-|czek|-iwać 135 to expect, to await <czekać ~ASP:ipf #(faded)
seks 3 sex (sexual activity)
miara 421 measure, measurement; extent
siedem 1048 seven
Żyd 613 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
cał|-ość 8 the whole, entirety <cały ~SFX:osc
rozwijać 11 to develop; to unroll, to unfold; (się) to develop, to grow <rozwinąć =rozwinąć
marsz 72 march
euro 51 euro
weekend 35 weekend
wróg 1184 enemy, foe
Afryka 171 Africa
pacjent 34 patient
istot|-ny 6 essential, significant, relevant <istota ~ADJ:ny
gaz 3 gas; accelerator (in a car)
dziedzina 5 field, area (of knowledge)
strach 89 fear, fright
pozytywny 6 positive
u-|wielbiać 199 to adore, to love <wielbić #(faded)
niesamowity 59 incredible, amazing; uncanny
moc|-ny 6 strong, powerful <moc ~ADJ:ny
hala 86 large hall, sports hall; mountain pasture
śmiesz|-ny 6 funny, ridiculous <śmiech ~ADJ:ny
parlament 9 parliament
skarb 3 treasure; (state) treasury
Hiszpania 40 Spain
sejm 3 the Sejm (lower house of parliament)
transport 9 transport; shipment
stolica 26 capital (city)
lider 25 leader
statek 29 ship
typ|-owy 43 typical <typ ~ADJ:owy
kawał|-ek 20 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 66 risk
maszyna 5 machine
komunik|-acja 2 communication; public transport <komunikować ~INTL:cja
tył 48 back, rear
strasz|-ny 6 terrible, awful; scary <strach ~ADJ:ny
emocja 2 emotion; excitement (in the plural)
przedsiębior|-stwo 14 company, business, enterprise <przedsiębiorca ~SFX:stwo
gatunek 29 species; genre; kind, sort
funkcjon|-ować 46 to function, to work <funkcja ~VRB:ować
tweet 616 tweet
centr|-alny 0 central <centrum ~INTL:alny
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
s-|trat|-a 21 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 4 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 6 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 118 professor; secondary-school teacher
kariera 27 career
idea 2 idea, concept
protest 85 protest
współ-|czes|-ny 192 contemporary, modern, present-day <czas ~ADJ:ny #together
powtarzać 11 to repeat; to revise (for a test); (się) to happen again; to repeat oneself <powtórzyć =powtórzyć
właściwy 43 right, proper, appropriate
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 27 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 3 address
symbol 69 symbol
lecz|-enie 4 treatment <leczyć ~NOM:vn
s-|potykać 11 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 5 analysis
u-|tworzyć 268 to form, to create, to set up <tworzyć =tworzyć #into shape
istn|-ienie 4 existence <istnieć ~NOM:vn
sil|-nik 17 engine, motor <siła ~SFX:nik
bilet 9 ticket
flaga 64 flag
misja 2 mission
w-|ręcz|-yć 15 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 192 modern <nowy ~CMP:compound #new||time
partner 25 partner
patrzyć 235 to look (at: na) =popatrzyć
reforma 5 reform
warszaw|-ski 7 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
stopa 1073 foot; rate (of interest, unemployment)
forum 65 forum
prezent 9 present, gift
dziewczyn|-ka 1 little girl <dziewczyna ~DIM:fn
Jork 230 York (Nowy Jork: New York)
publik|-acja 2 publication <publikować ~INTL:cja
umierać 19 to die <umrzeć =umrzeć
dobr|-o 713 good, goodness; (plural) goods <dobry
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 4 restriction, limit <ograniczyć ~NOM:vn
tracić 305 to lose; to waste =stracić
koszt|-ować 46 to cost; to taste, try <koszt ~VRB:ować
spojrzeć 1065 to look, to glance (at: na) =spoglądać
kwiat 538 flower
prze-|rw|-a 5 break, pause, interval; gap <przerwać ~NOM:zero
ciąża 26 pregnancy
biznes 3 business
za-|interesowa|-nie 4 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 314 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 2 agency <agent #|(noun)
zbrodnia 39 serious crime, atrocity
etap 3 stage, phase
świadek 81 witness
struktura 27 structure
rak 52 cancer; crayfish
papier 30 paper
ślub 3 wedding, marriage; vow
za-|rząd 35 board, management <zarządzać ~NOM:zero
powiat 538 county, district
szczegół 48 detail
biblioteka 24 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
kamień 154 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
pas 71 belt; lane, strip; waist
klimat 9 climate; atmosphere, mood
o-|granicz|-yć 15 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
życzyć 235 to wish (someone something)
o-|siągnię|-cie 45 achievement <osiągnąć ~NOM:vn
standard 35 standard, norm
dusza 26 soul
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cecha 131 feature, trait, characteristic
u-|rządz|-enie 4 device, appliance <urządzić ~NOM:vn #into shape|order
po-|twierdzić 61 to confirm <twierdzić =potwierdzać #done
administr|-acja 2 administration, management <administrować ~INTL:cja
sekunda 33 second (of time)
dum|-ny 6 proud (of: z) <duma ~ADJ:ny
gimnazjum 65 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
konflikt 9 conflict
ryba 5 fish
fundusz 82 fund, funds
japoń|-ski 7 Japanese <Japonia ~ADJ:ski
fund|-acja 2 foundation (an organisation) <fundować ~INTL:cja
galeria 2 gallery; shopping centre
za-|baw|-ny 6 funny, amusing <zabawa ~ADJ:ny
areszt|-ować 12 to arrest <areszt =zaaresztować ~VRB:ować
aplik|-acja 2 app, application; legal training <aplikować ~INTL:cja
Maria 2 a first name
chiń|-ski 7 Chinese <Chiny ~ADJ:ski
tren|-er 25 coach, trainer <trenować #|one who
rana 5 wound, injury
towarzy|-stwo 14 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
za-|pewn|-ić 41 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
Włoch|-y 1178 Italy <Włoch
liceum 65 secondary school (age 15 to 19)
twór|-ca 47 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 4 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 2 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 94 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
mięso 14 meat
minąć 167 to pass, go by, be over; (się) to pass each other, to just miss each other =mijać
całk|-owity 59 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 2 consequence; consistency
kolej|-ka 1 queue; round (of games); small railway <kolej ~DIM:fn
edyc|-ja 2 edition, round (of an event); editing <edytować #|(noun)
instytut 9 institute
s-|pędzić 61 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 598 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <rada =poradzić #|(verb)
uczestnicz|-yć 142 to take part, to participate (in: w) <uczestnik #|(verb)
doktor 25 doctor (medical or PhD)
wiosna 606 spring (the season)
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 4 generation
katastrofa 5 disaster, catastrophe, crash
dziej|-e 262 history, the past <dziać
płeć 963 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
uchodź|-ca 47 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 27 damn!; cholera
fala 86 wave
chęć 8 wish, desire, willingness <chcieć
ramię 252 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 78 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
sesja 2 session; exam period; photo shoot
Japonia 40 Japan
zamiar 30 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
lud 35 people, folk
za-|mach 89 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 16 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 2 province; the provinces
organ 3 organ (of the body); authority, body
jebać 780 to fuck (vulgar); (jebać to!) fuck it!
czoło 701 forehead; front, head (of a line)
kryzys 3 crisis
z-|godzić 1246 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 43 thick, fat
następ|-ujący 18 following <następować ~PART:acy
inicjatywa 5 initiative
perspektywa 5 prospect, outlook; perspective
kość 412 bone; (plural) dice
oczywisty 127 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
pierdolić 404 to fuck (vulgar); to talk crap (vulgar); (pierdolę to) I don’t give a fuck
wykona|-nie 4 performance, execution <wykonać ~NOM:vn
krzyczeć 822 to shout, scream =krzyknąć
s-|tworz|-enie 4 creature; creation <stworzyć ~NOM:vn
ekspert 34 expert
słodki 193 sweet; cute
odnaleźć 568 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet =odnajdywać
z-|musić 124 to force, to make (someone do something); (się) to force oneself (to: do) <musieć =zmuszać #make
z-|głos|-ić 124 to report, to submit; (się) to come forward <głosić =zgłaszać #done
prze-|moc 96 violence, force <moc #over
prezentować 12 to present, to show; (się) to look (good, smart) =zaprezentować
po-|bliż|-e 101 vicinity; (w pobliżu) nearby <bliski #by
Adam 58 a first name
dbać 116 to take care (of: o), to care (about: o) =zadbać
wy-|miar 30 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 7 Spanish <Hiszpania ~ADJ:ski
handel 464 trade, commerce
kontekst 85 context
zero 288 zero, nil
rejon 3 area, district, region
cierpieć 686 to suffer (from: na); (nie cierpieć) to hate
zamek 359 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 66 phenomenon <zjawić #||(noun)
u-|twór 83 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 11 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 69 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 21 offer; range (of goods, services)
idiota 92 idiot
start 9 start; take-off, launch
śmiać 1100 (się) to laugh (at: z) =zaśmiać
o-|kreśl|-ony 31 specific, certain, definite <określić ~PART:ny
za-|sług|-iwać 1225 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 1258 to disappear, to vanish <niknąć =znikać
ruszyć 15 to set off, to start; to move, to touch; (się) to move, to stir =ruszać
dach 89 roof
zamierzać 425 to intend, to be going to
równy 6 equal; even, level, flat
spodziewać 11 (się) to expect
szkol|-enie 4 training (course) <szkolić ~NOM:vn
film|-owy 0 film-, cinematic <film ~ADJ:owy
ucho 1132 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
pokonać 37 to defeat, to beat, to overcome =pokonywać
wzór 83 pattern, design; model; formula
niszczyć 100 to destroy, damage, ruin; (się) to get damaged, to wear out =zniszczyć
budżet 9 budget
demokrat|-yczny 6 democratic <demokracja ~INTL:yczny
statystyka 24 statistics
status 3 status
kłam|-stwo 14 lie, falsehood <kłamać ~SFX:stwo
u-|ciec 1133 to run away, to escape <ciec =uciekać #away
odwiedzić 61 to visit =odwiedzać
teatr 30 theatre
aktor 25 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadz|-ać 116 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf #||keep …ing
sto 1072 a hundred
Paula 2 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
osiem 932 eight
temperatura 27 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 31 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|cen|-iać 11 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf #||keep …ing
bok 13 side
rośl|-ina 5 plant <rosnąć #|(noun)
wy-|obraz|-ić 159 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
dzien|-nik 17 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 408 Israel
procent 994 per cent, percentage; interest
wspóln|-ota 21 community, commonwealth <wspólny
za-|wrzeć 169 to conclude (a deal); to include =zawierać #shut|close
medal 69 medal
o-|kreśl|-enie 4 term, expression <określić ~NOM:vn
czyn|-nik 17 factor; (chemical) agent <czynny ~SFX:nik
ochota 21 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 550 to desire, to wish, to long for
planeta 21 planet
brytyj|-ski 7 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 7 Ukrainian <Ukraina ~ADJ:ski
lekki 834 light (not heavy), slight, mild
cykl 696 cycle; series
pozbawić 44 to deprive (of something) =pozbawiać
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 116 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
dziwić 511 to surprise; (się) to be surprised =zdziwić
literatura 27 literature
decydować 155 to decide; (się) to make up one’s mind =zdecydować
egzamin 3 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
spory 163 sizeable, considerable, fairly big
za-|rządza|-nie 4 management <zarządzać ~NOM:vn
znacz|-ny 6 considerable, substantial <znak ~ADJ:ny
wło|-ski 7 Italian <Włoch ~ADJ:ski
jajo 300 egg; testicle (informal)
cud|-owny 6 wonderful, marvellous; miraculous <cud ~ADJ:ny
złoto 148 gold
nos 71 nose
gej 99 gay man
s-|kierować 10 to direct, to refer, to send; (się) to head (for: do, na) <kierować =kierować ~ASP:pf
po-|radz|-ić 501 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <radzić =radzić ~ASP:pf
ślad 35 trace, track, footprint
myśl|-enie 4 thinking <myśleć ~NOM:vn
Brytania 40 Britain (Wielka Brytania: Great Britain)
krzyż 54 cross; lower back
imigr|-ant 34 immigrant <imigrować #|one who
ostry 287 sharp; hot, spicy; severe, acute
po-|siada|-nie 4 possession <posiadać ~NOM:vn
rezultat 9 result, outcome
po-|ruszać 11 to move; to raise (a subject); (się) to move, to move about <poruszyć =poruszyć ~ASP:ipf #done|move
Paryż 408 Paris
kontrol|-ować 12 to check, to control; (się) to control oneself <kontrola =skontrolować ~VRB:ować
bez-|po-|średni 370 direct, immediate; straightforward <pośredni ~ADJ:neg
przewodniczący 417 chairman, chairperson
rewolucja 2 revolution
gorący 758 hot; ardent, heartfelt
dłoń 712 hand, palm
kwota 21 amount, sum (of money); quota
przy-|gotowa|-nie 4 preparation <przygotować ~NOM:vn
wstyd 35 shame, embarrassment
wy-|jaśn|-ić 41 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <jasny =wyjaśniać ~VRB:ić #make
przedsiębiorca 47 entrepreneur, business owner
sugerować 12 to suggest, to imply =zasugerować
plecy 87 back (of the body)
szczegól|-ny 6 special, particular <szczegół ~ADJ:ny
obywatel|-ski 7 civic, civil, citizen’s <obywatel ~ADJ:ski
rocz|-n|-ica 26 anniversary <roczny #||thing
Jacek 81 a man’s name
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
po-|stanowić 190 to decide, to resolve <stanowić =postanawiać #done|decide
ciemny 6 dark; (informal) dim, ignorant
tajemn|-ica 26 secret, mystery <tajemny #|thing
głęboki 751 deep, profound
dział|-acz 32 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
cud 693 miracle, wonder
dźwięk 13 sound
u-|ciekać 116 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
szereg 13 row, series; a number (of)
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
humor 30 mood; humour (poczucie humoru: sense of humour)
norma 5 norm, standard
port 9 port, harbour
przekona|-nie 4 conviction, belief <przekonać ~NOM:vn
fotografia 2 photograph, photography
korzyść 8 benefit, advantage
po-|zdraw|-iać 77 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf #||keep …ing
Moskwa 106 Moscow
mur 30 wall (of brick or stone)
news 282 news item, piece of news
trybunał 48 tribunal, court
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
z-|łoż|-ony 31 complex; made up (of: z) <złożyć ~PART:ny
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 72 tournament
ząb 1233 tooth
pusty 127 empty, hollow
ekipa 5 team, crew
dziesięć 334 ten
wy-|wołać 37 to cause, to trigger; to call out <wołać =wywoływać #out
wy-|buch 89 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
taniec 196 dance, dancing
populacja 2 population
za-|pewn|-iać 11 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf #||keep …ing
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
most 85 bridge
ekran 3 screen
przód 1012 front
zdarz|-enie 4 incident, occurrence <zdarzyć ~NOM:vn
jezioro 288 lake
wy-|zwa|-nie 4 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 18 air, flight, aviation <lotnik
akta 314 files, records
Ela 512 a woman’s name <Elżbieta
prze-|trwać 97 to survive, to last, to endure <trwać #through
olimpij|-ski 7 Olympic <olimpiada ~ADJ:ski
deszcz 82 rain
set|-ka 1 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 4 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 48 signal; tone (on the phone)
prąd 35 electricity, current; trend
Michał 203 a first name
Azja 40 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
dno 389 bottom (of the sea, a glass)
zwolennik 16 supporter, follower, advocate
nie-|zły 892 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
kocha|-nie 4 darling, love <kochać ~NOM:vn
mylić 254 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 4 search <poszukiwać ~NOM:vn
obraz|-ek 20 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 6 necessary, essential
o-|głosz|-enie 4 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 11 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 96 guard, watch; (fire) brigade
wy-|brzeż|-e 101 coast, seaside, shore <brzeg #out
atmosfera 27 atmosphere
postępowa|-nie 4 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 72 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 221 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
scenariusz 54 script, screenplay; scenario <scena
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
informować 12 to inform =poinformować
mail 466 email
za-|prosić 124 to invite <prosić =zapraszać #to a place
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
zł|-o 1251 evil, wrong, harm <zły
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 167 to develop; to unroll, to unfold; (się) to develop, to grow =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
blok 13 block; block of flats; pad (of paper)
za-|stosowa|-nie 4 application, use <zastosować ~NOM:vn
istota 21 essence; being, creature
pilot 34 pilot; tour guide
groz|-ić 763 to threaten <groza =zagrozić #|(verb)
drobny 6 small, fine; minor
prze-|bywać 19 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 4 trust <zaufać ~NOM:vn
u-|sta|-l|-ić 56 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
pal|-iwo 14 fuel <palić #burn|(noun)
Robert 204 a first name
po-|pełn|-ić 41 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 2 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 34 agent; spy, secret agent
obawiać 425 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
argument 9 argument, reason (for or against)
współ-|prac|-ować 155 to cooperate, to work together <pracować #together
środk|-owy 0 middle, central <środek ~ADJ:owy
wizja 2 vision
kojarzyć 100 to associate; to know, to recognise; (się) to be associated, to make one think (of: z) =skojarzyć
od-|zyskać 37 to recover, to regain, to get back <zyskać =odzyskiwać #back
życz|-enie 4 wish <życzyć ~NOM:vn
towar 30 goods, product, commodity
wiatr 1166 wind
u-|moż|-liw|-iać 19 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 32 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
realiz|-acja 2 carrying out, implementation, execution <realizować ~INTL:cja
martwy 0 dead, lifeless
kadra 27 staff, personnel; national team
kilkanaście 507 a dozen or so (11 to 19) <kilka
śmieć 1102 piece of rubbish; scum (a person)
konstruk|-cja 2 construction, structure <konstruować ~INTL:cja
Janusz 99 a man’s name
koleś 811 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 72 palace
wideo 51 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
tłum 3 crowd
kapitan 58 captain
oficer 118 officer (military, police)
spokoj|-ny 6 calm, quiet, peaceful <spokój ~ADJ:ny
wyraz 3 word; expression <wyrazić
morder|-stwo 14 murder <morderca ~SFX:stwo
o-|broń|-ca 47 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 1 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 5 the press; (printing) press
skupić 44 to gather, to focus; (się) to concentrate =skupiać
towarzysz|-yć 142 to accompany, to go with <towarzysz #|(verb)
Indie 176 India
poraż|-ka 1 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 1 T-shirt, sports shirt <koszula ~DIM:fn
zwyknąć 147 to be in the habit (zwykł mawiać: he would often say; bookish)
ratować 12 to save, to rescue =uratować
Tomasz 111 a first name
Australia 40 Australia
ścieżka 1 path, track
z-|woln|-ić 41 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <wolny =zwalniać ~VRB:ić #make|free; slow
s-|pełn|-ić 41 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
s-|pędzać 11 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 447 coal; carbon
za-|skoczyć 15 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
popul|-arn|-ość 8 popularity <popularny ~SFX:osc
przy-|być 434 to arrive, to come; to increase <być =przybywać #arriving
Meksyk 230 Mexico; Mexico City
wyrażać 11 to express; (się) to express oneself, to put it (well, badly) <wyrazić =wyrazić
Krzysztof 58 a first name
matematyka 24 mathematics, maths
późny 6 late
wizerunek 29 image, likeness
Daniel 99 a man’s name
u-|do-|wod|-n|-ić 41 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 4 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
o-|pierać 11 to lean, to base (on: na); (się) to lean (on, against); to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 4 expectation <oczekiwać ~NOM:vn
zdarzyć 112 (się) to happen, to occur =zdarzać
kilometr 42 kilometre <metr
wątpić 292 to doubt, to have doubts (about: w) =zwątpić
Wisła 1174 the Vistula (a river)
śląsk|-i 7 Silesian <Śląsk
sektor 42 sector
mieszać 11 to mix, stir; (się) to meddle (in: do) =wymieszać
terytorium 65 territory
różn|-ić 399 to make different; (się) to differ (from: od) <różny ~VRB:ić
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 4 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 4 statement <oświadczyć ~NOM:vn
tablica 26 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
świadcz|-yć 100 to testify; to be a sign (of: o); to provide <świadek #|(verb)
strategia 2 strategy
roz-|miar 30 size, dimension, extent <miara #(faded)
prac|-ownic|-a 26 employee (a woman) <pracownik
wy-|cofać 37 to withdraw, to pull out; (się) to pull out, to back out (of: z) <cofać =wycofywać #out
wy-|bor|-ca 47 voter <wybory ~SFX:agent
po-|jedyn|-czy 18 single, individual; singular <jeden #one by one||(adjective)
po-|wieść 8 novel <powiedzieć
s-|pełn|-iać 11 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf #||keep …ing
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 25 public prosecutor
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
księżyc 215 moon
bram|-ka 1 goal (in sport); small gate <brama ~DIM:fn
po-|wiedz|-enie 4 saying <powiedzieć ~NOM:vn
s-|palić 56 to burn, to burn down; (się) to burn down, to get burnt <palić =spalać #down|burn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
żydow|-ski 7 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 29 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 1031 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 47 winner, victor <zwyciężyć ~SFX:agent
generał 203 general (an army officer)
Chrystus 58 Christ
tor 30 track, lane; path, course
ode-|jś|-cie 45 departure <odejść ~NOM:vn
wy-|pełn|-ić 41 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
tryb 3 mode, way, procedure; mood (in grammar)
finał 48 final (in sport); finale, ending
Węgr|-y 1163 Hungary <Węgier
po-|praw|-a 5 improvement <poprawić ~NOM:zero
cisz|-a 26 silence, quiet <cichy
twardy 383 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 40 England
akt|-ywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 212 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 6 effective <skutek ~ADJ:ny
Grecja 40 Greece
reprezent|-acja 2 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
bajka 1 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 30 cup (a trophy), goblet
tragedia 2 tragedy
kłamać 504 to lie, tell lies =skłamać
organiz|-ator 25 organiser <organizować #|one who
narzekać 116 to complain (about: na), moan
Julia 2 a first name
bomba 5 bomb
Rosj|-anin 153 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 365 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 58 a man’s name
lew|-o 14 left (w lewo: to the left) <lewy
śledz|-two 14 investigation, inquiry <śledzić ~SFX:stwo
kolano 14 knee
pieprz|-yć 100 to screw; to talk rubbish (both vulgar); to pepper <pieprz #|(verb)
śledz|-ić 212 to follow, to track, to spy on <ślad #|(verb)
uderzyć 15 to hit, to strike; (się) to bang oneself, to bump (against: o, w) =uderzać
do-|wol|-ny 6 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
komputer|-owy 0 computer- <komputer ~ADJ:owy
sekcja 2 section, department; post-mortem
Lech 111 a man’s name
kodeks 3 code (of laws or rules)
reguła 126 rule, principle
Szwecja 40 Sweden
wybaczyć 15 to forgive, to excuse =wybaczać
procedura 27 procedure
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 14 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 471 Belarus
o-|płat|-a 21 fee, charge <opłacić ~NOM:zero
u-|śmiech 89 smile <uśmiechnąć ~NOM:zero
zyskać 37 to gain, to win; to profit =zyskiwać
Berlin 250 Berlin
o-|pór 83 resistance, opposition <oprzeć ~NOM:zero
podlegać 19 to be subject to, to come under
ob-|sług|-a 64 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 866 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 4 understanding <zrozumieć ~NOM:vn
przywódca 47 leader
zima 5 winter
z-|niszcz|-enie 4 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 3 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 4 exercise <ćwiczyć ~NOM:vn
żółty 134 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
debata 21 debate
skrzydło 115 wing
wy-|ścig 13 race <ścigać ~NOM:zero #out
zasób 283 resource, stock, supply
pacz|-ka 1 packet; parcel; group of friends <paka ~DIM:fn
Śląsk 197 Silesia
o-|granicz|-ać 11 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf #||keep …ing
sięgać 116 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 807 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 14 opposite, contrast <przeciwny ~SFX:stwo
medycyna 5 medicine (the science)
za-|rejestr|-ować 10 to register, to record; (się) to register, to sign up <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 14 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 3 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 250 Szczecin (a port city)
przy-|gotow|-ywać 94 to prepare, to get ready; (się) to get ready, to prepare (for: do, na) <przygotować =przygotować ~ASP:ipf
motyw 3 motive; motif, theme
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
muzułmanin 229 Muslim
rasa 5 race (of people); breed
wada 33 fault, defect, drawback
ruszać 11 to set off, to start; to move, to touch; (się) to move, to stir <ruszyć =ruszyć
na-|ucza|-nie 4 teaching <nauczać ~NOM:vn
uniknąć 344 to avoid, to escape =unikać
sam|-o-|bój|-stwo 14 suicide <samobójca ~SFX:stwo
głup|-ota 21 stupidity, foolishness <głupi
moda 114 fashion
wnętrze 79 interior, inside
izba 5 chamber, house (of parliament); room
wier|-ny 6 faithful, loyal <wiara ~ADJ:ny
ostatecz|-ny 6 final, ultimate <ostatek ~ADJ:ny #the last
obaw|-a 5 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 262 finance, finances
z-|bliż|-ać 19 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf #||keep …ing
realny 6 real, actual; realistic, feasible
spodnie 221 trousers
widz 111 viewer, spectator <widzieć
mucha 131 fly (an insect); bow tie
dostarczać 11 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 136 to catch, to grab; (się) to grab hold (of: za); to get caught <łapać =łapać ~ASP:pf
s-|podobać 60 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 27 pension, retirement <emeryt #|-ure
infra-|struktur|-a 27 infrastructure <struktura #below
fałsz|-ywy 43 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate; (się) to get complicated <komplikować =komplikować ~ASP:pf
wydarzyć 112 (się) to happen, to occur =wydarzać
prze-|krocz|-yć 15 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
podziać 971 to mislay; (się) to get to, to vanish =podziewać
redak|-tor 25 editor, journalist <redagować #|one who
aborcja 2 abortion
aspekt 9 aspect
książę 824 prince, duke
Brazylia 40 Brazil
stop 3 stop, halt; alloy (of metals)
show 1046 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
wyrazić 159 to express; (się) to express oneself, to put it (well, badly) =wyrażać
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
trening 13 training, practice, workout <trenować
akt 459 act; (birth) certificate; nude (in art)
cień 154 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 283 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 6 artificial, fake, false <sztuka ~ADJ:ny
po-|szuk|-iwać 135 to search for, to seek <poszukać ~ASP:ipf
do-|czekać 97 to live to see; (się) to wait and finally get <czekać #as far as
Holandia 40 the Netherlands, Holland
za-|trud|-n|-ić 41 to employ, to hire, to take on; (się) to take a job <trudnić =zatrudniać #done
dostarczyć 15 to deliver, to supply, to provide =dostarczać
u-|trat|-a 21 loss <utracić ~NOM:zero
powyż|-szy 166 the above, given above <powyżej #|of …
gen 3 gene
grafika 24 graphics, graphic art; print
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 1 bathroom <łaźnia ~DIM:fn
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
kłopot 9 trouble, problem
słyn|-ny 6 famous, renowned <słynąć ~ADJ:ny
placówka 1 institution, facility; (diplomatic) post
info 51 info <informacja
Grzegorz 111 a man’s name
kontrakt 9 contract
Lublin 250 Lublin (a city in eastern Poland)
wiersz 54 poem, verse; line (of text)
pizza 26 pizza
Korea 2 Korea
publikować 12 to publish =opublikować
filozofia 2 philosophy
po-|roz-|mawi|-ać 97 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
dziki 733 wild, savage
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 27 letter (of the alphabet)
nóż 897 knife
Turcja 40 Turkey
kryt|-yk 16 critic, reviewer <krytyka
kieszeń 125 pocket
kula 86 ball (sphere); bullet; crutch
szlak 13 trail, route
ciepł|-o 115 warmth, heat <ciepły
butelka 1 bottle
znacz|-ący 18 significant, meaningful <znaczyć ~PART:acy #mean
wy-|tłumacz|-yć 15 to explain, to account for; (się) to explain oneself, to make excuses <tłumaczyć =tłumaczyć ~ASP:pf
strój 122 outfit, dress, costume
trend 35 trend
jesień 125 autumn
bzdura 27 nonsense, rubbish
anioł 635 angel
branża 26 industry, line of business
faza 5 phase, stage
czyn 3 act, deed, action
baba 5 (often rude) woman, old woman
litera|-cki 7 literary <literat ~ADJ:ski
biskup 49 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 872 (się) to pray =pomodlić
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
żal 72 regret, sorrow; grudge
burza 26 storm, thunderstorm
Marcin 58 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 5 gate, gateway
pan|-n|-a 264 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 21 mark, score; (diplomatic) note
koło 532 wheel; circle
potęż|-ny 6 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 11 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 1 princess <książę ~SFX:fem
arab|-ski 7 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
ob-|rażać 11 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 155 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 50 constant, continuous <ciągnąć #|…-ed
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
Syria 40 Syria
kolekcja 2 collection
cytat 9 quotation, quote <cytować
po-|żar 30 fire, blaze <żar #all over
o-|tocz|-enie 4 surroundings <otoczyć ~NOM:vn
top 3 top (clothing); top (of a ranking)
wy-|sił|-ek 29 effort, exertion <wysilić ~NOM:ek
po-|w-|sta|-ły 50 that has arisen, formed, resulting <powstać #|||…-ed
po-|sił|-ek 29 meal <posilić ~NOM:ek
ciasto 683 cake; dough, pastry
barwa 5 colour, shade; tone (of a voice)
pasażer 118 passenger
prezyden|-cki 7 presidential <prezydent ~ADJ:ski
szczery 1087 sincere, honest, frank
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
gospodar|-stwo 14 farm; household <gospodarz ~SFX:stwo
królew|-ski 7 royal, king’s <król ~ADJ:ski #king|of …
nastrój 122 mood, atmosphere <nastroić
autor|-ka 1 author (a woman) <autor ~SFX:fem
departament 9 department (of a ministry)
odwiedzać 11 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
duma 5 pride
śmiech 89 laughter, laugh <śmiać
przygoda 114 adventure
kąt 149 corner; angle
wirus 191 virus
propaganda 33 propaganda
szok 13 shock
legenda 33 legend; key (to a map)
tempo 14 pace, speed, tempo
wy-|stąp|-ienie 4 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 4 education (what one has) <wykształcić ~NOM:vn
badać 11 to study, to research; to examine =zbadać
islam 3 Islam
piękn|-o 14 beauty <piękny
Kanada 366 Canada
gwałt 9 rape; violence
autor|-stwo 14 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 4 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 4 statement, assertion <stwierdzić ~NOM:vn
kupa 5 heap, pile; poo
maska 1 mask; bonnet (of a car)
wy-|obraż|-ać 11 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf #||keep …ing
wy-|jaśn|-iać 11 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <wyjaśnić =wyjaśnić ~ASP:ipf #||keep …ing
mają|-tek 29 property, estate, fortune <mieć ~NOM:ek
chłop 677 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 53 small town <miasto ~DIM:fn
wieża 26 tower; rook (in chess)
za-|mieszkać 37 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 4 employment <zatrudnić ~NOM:vn
szary 163 grey; drab, ordinary
za-|chęc|-ać 11 to encourage <zachęcić =zachęcić ~ASP:ipf #||keep …ing
pokład 35 deck; (na pokładzie) on board; (coal) seam
pozwol|-enie 4 permission, permit <pozwolić ~NOM:vn
trafiać 19 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) <trafić =trafić
świeży 1105 fresh, recent
godny 6 worthy, dignified
defini|-cja 2 definition <definiować ~INTL:cja
ciśn|-ienie 4 pressure, blood pressure <cisnąć ~NOM:vn
okropny 6 terrible, awful, horrible
u-|ciecz|-ka 1 escape, flight <uciec ~NOM:ek
ekonomia 2 economics
u-|jawn|-ić 41 to reveal, to disclose; (się) to come to light, to show itself <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 32 officer (of the police or a similar service) <funkcja
dziewięć 334 nine
grzech 89 sin
Stanisław 58 a first name
laska 1 walking stick, cane; babe (slang)
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 6 exact, precise; thorough
koncepcja 2 concept, idea, plan
za-|groz|-ić 427 to threaten, to endanger <grozić =zagrażać
unikać 11 to avoid <uniknąć =uniknąć
do-|rosnąć 717 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 7 Christian <chrześcijanin ~ADJ:ski
turysta 36 tourist
dwór 83 manor house; court; (na dworze) outside
as 68 ace
zastanowić 627 to make (someone) think; (się) to think over =zastanawiać
nie-|spodzi|-anka 1 surprise <spodziewać ~NOM:ek #not
załoga 222 crew, staff, workforce
kompleks 3 complex
po-|zbyć 988 (się) to get rid of <zbyć =pozbywać #done
Józef 58 a first name
prokurat|-ura 27 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 176 congratulations <gratulować
rzecznik 16 spokesperson; ombudsman, advocate
podłoga 222 floor
klatka 1 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
emi|-sja 2 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 2 coalition
marzyć 142 to dream (of: o), daydream
złodziej 1252 thief
bateria 2 battery; mixer tap
wzrok 13 eyesight, sight; gaze
front 9 front, front line
u-|czyn|-ić 117 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 428 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
wy-|jaśn|-ienie 4 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 14 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
ton 3 tone, note
u-|ruch|-om|-ić 44 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 3 swimming pool; basin (of a river)
wątek 29 thread, plot, strand
toczyć 100 to roll; to wage (war); (się) to go on =potoczyć
róg 237 corner; horn
temat|-yka 24 subject matter, themes <temat ~INTL:yka
terapia 2 therapy, treatment
miliard 548 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 153 a Christian
podejrz|-any 0 suspicious, suspect <podejrzewać ~PART:ny
rekord 35 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 4 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 53 egg <jajo ~DIM:fn
piętro 208 floor, storey
tom 3 volume (a book in a set)
depresja 2 depression
ob-|jaw 3 symptom, sign <objawić ~NOM:zero
grec|-ki 7 Greek <Grecja ~ADJ:ski
Franciszek 81 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 42 television set, TV <telewizja #|thing that
kradz|-ież 96 theft, stealing <kraść #|(noun)
honor 30 honour
autor|-ski 7 author’s, copyright; original <autor ~ADJ:ski
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 515 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
do-|wód|-ca 47 commander <dowodzić ~SFX:agent
ufać 116 to trust =zaufać
lokaliz|-acja 2 location, site; locating <lokalizować ~INTL:cja
msza 188 mass (in church)
metal 69 metal; heavy-metal fan (slang)
Tom 58 a man’s name
nadzór 83 supervision, oversight
przeć 1000 to push, to press (for: do)
za-|pach 89 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
prezent|-acja 2 presentation <prezentować ~INTL:cja
krąg 534 circle, ring
charakteryst|-yczny 6 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 27 final secondary-school exam
o-|garnąć 90 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <garnąć =ogarniać #all around|gather
od-|nies|-ienie 4 reference <odnieść ~NOM:vn
kibic 99 fan, supporter (of a team)
gabinet 9 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 800 several dozen (20 to 99) <kilka
trzeć 506 to rub, to grate =zetrzeć
chemia 2 chemistry; chemicals; (informal) chemo
ocean 3 ocean
targ 13 market; (in the plural) trade fair
o-|kreślić 56 to define, to describe, to determine <kreślić =określać #around
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
kongres 3 congress, convention
dziura 27 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 39 power station, power plant <elektryczny ~SFX:place
wyposażyć 15 to equip, to fit out (with: w) =wyposażać
bar 30 bar, snack bar
dol|-ina 5 valley <dół #|(noun)
szkoda 114 a pity, a shame (szkoda, że …); harm, damage
kapitał 48 capital (money)
płac|-a 26 pay, wages, salary <płacić
adwokat 34 lawyer, barrister
rzeczyw|-isty 127 real, actual <rzecz #|(adjective)
inteligent|-ny 6 intelligent, clever <inteligencja ~ADJ:ny
runda 33 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 126 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 1 dress <suknia ~DIM:fn
dekada 33 decade
regul|-acja 2 regulation, adjustment <regulować ~INTL:cja
Jerzy 483 a first name
rejestr 30 register, record
komplet|-ny 6 complete, total <komplet ~ADJ:ny
obiet|-nica 26 promise <obiecać #|thing
ws-|kaź|-nik 17 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 853 tear, teardrop
po-|mieszcz|-enie 4 room, space <pomieścić ~NOM:vn
cmentarz 54 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 2 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 14 heritage, legacy, inheritance <dziedzic ~SFX:stwo
mila 86 mile
substancja 2 substance
u-|bez-|piecz|-enie 4 insurance <ubezpieczyć ~NOM:vn
skupiać 116 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 94 to carry out, to make; to accomplish; (się) to take place, to come about <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
plik 13 (computer) file; bundle, wad
rejestr|-acja 2 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 4 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 4 assurance <zapewnić ~NOM:vn
u-|woln|-ić 41 to free, to release; (się) to free oneself, to get rid (of: od) <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 25 (film, theatre) director
sekretarz 32 secretary (of an organisation, of state)
dług 13 debt
dialog 13 dialogue
przestrzegać 11 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 41 to make available, to share <dostępny =udostępniać ~VRB:ić #make
powtórzyć 15 to repeat; to revise (for a test); (się) to happen again; to repeat oneself =powtarzać
prze-|kracz|-ać 11 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf #||keep …ing
wy-|bit|-ny 6 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 2 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 105 Rome
malować 12 to paint; (się) to put on make-up; to show (on somebody’s face: na) =namalować
willa 86 villa, detached house
z-|więk|-sz|-ać 11 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
piekło 356 hell
warstwa 5 layer; (social) class
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 2 licence
spojrz|-enie 4 look, glance <spojrzeć ~NOM:vn
parafia 2 parish
pas|-ek 20 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 729 twenty
morder|-ca 47 murderer, killer <mordować ~SFX:agent
urocz|-y 18 charming, lovely <urok
suchy 403 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 263 to congratulate =pogratulować
świadomy 0 aware, conscious; deliberate
o-|drob|-ina 5 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
z-|god|-ny 6 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 231 pig; swine (a person)
po-|łoż|-enie 4 location, position <położyć ~NOM:vn
kół|-ko 53 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
reagować 46 to react, to respond (to: na) =zareagować
Mateusz 99 a first name
Egipt 211 Egypt
brzuch 210 stomach, belly
zapas 3 supply, stock, reserve
walić 254 to bang, to hit; (się) to collapse =walnąć
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
danie 4 dish, course (of a meal)
studium 65 study (of a subject); training college
cen|-ny 6 valuable, precious <cena ~ADJ:ny
strzał 48 shot <strzelić
język|-owy 0 language-, linguistic <język ~ADJ:owy
technikum 65 technical secondary school
eksperyment 9 experiment
ulec 340 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
o-|cen|-ić 117 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 44 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <łatwy =załatwiać ~VRB:ić #make
mem 3 meme
tył|-ek 20 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 33 counter (in a shop)
interpret|-acja 2 interpretation <interpretować ~INTL:cja
katolik 16 Catholic (a person)
zdolny 6 able, gifted; capable (of: do)
uderz|-enie 4 blow, hit, stroke <uderzyć ~NOM:vn
zdoby|-wać 11 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) <zdobyć =zdobyć ~ASP:ipf #|keep …ing
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
dramat 9 drama; tragedy
z-|woln|-ienie 4 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 14 bravo, well done; applause
wuj|-ek 81 uncle <wuj #|little, fondly
głód 93 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 1043 senator <senat #|one who
łeb 849 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
spór 83 dispute, argument <spierać
prze-|rwać 160 to interrupt, to break off, to stop <rwać =przerywać #through
krzywda 33 harm, wrong, injustice
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 1 two, number two; pair <dwa #|thing
węgier|-ski 7 Hungarian <Węgier ~ADJ:ski
autostrada 33 motorway
dama 5 lady; queen (in cards)
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
frank 52 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
od-|wołać 37 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
przyjaźń 125 friendship
plot|-ka 1 rumour, piece of gossip <pleść ~NOM:ek
urlop 3 holiday, leave (from work)
u-|koch|-any 1136 beloved, favourite <kochać ~PART:ny #done
s-|pytać 37 to ask <pytać =pytać #done
potencjał 48 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 4 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 97 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 12 to ignore =zignorować
tęsknić 399 to miss, to long (for: za) =zatęsknić
zegar|-ek 20 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 15 to lower, reduce; (się) to fall, to go down <niski =obniżać ~VRB:ić #make|low
singiel 1050 single person; single (record)
lis 401 fox; sly person
z-|głasz|-ać 11 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf #||keep …ing
słychać 22 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 18 children’s, child’s; childlike <dziecko
róża 26 rose
wilk 52 wolf
senat 9 senate, upper house of parliament
do-|cen|-iać 11 to appreciate, to value <docenić =docenić ~ASP:ipf #||keep …ing
drewno 280 wood, timber
stres 3 stress
za-|burz|-enie 4 disorder <zaburzyć ~NOM:vn
mazowie|-cki 7 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 61 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 5 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 7 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
udo 261 thigh
cal 141 inch
sumienie 4 conscience
po-|starać 394 (się) to try, to make an effort <starać =starać ~ASP:pf
samot|-ny 6 lonely, solitary, single <sam ~ADJ:ny
salon 3 living room, lounge; salon, showroom
wyposaż|-enie 4 equipment <wyposażyć ~NOM:vn
komiks 3 comic, comic book
kobiec|-y 18 feminine, female, women’s <kobieta
remont 9 renovation, repairs, redecorating
kwalifik|-acja 2 qualification <kwalifikować ~INTL:cja
poeta 92 poet
oblicze 903 face (literary); (w obliczu) in the face of
dystans 181 distance; detachment, reserve
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 4 birth <urodzić ~NOM:vn
obiecać 129 to promise =obiecywać
Wojciech 111 a first name
z-|dążyć 499 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 19 to beg, to implore
do-|jś|-cie 45 access, approach <dojść ~NOM:vn
u-|kry|-cie 45 hiding, concealment <ukryć ~NOM:vn
banda 33 gang, bunch
okręt 9 ship, warship
Mikołaj 527 a man’s name; Santa Claus
federacja 2 federation
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 27 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Francuz 49 Frenchman <Francja
korzeń 154 root
po-|z-|o-|staw|-ić 44 to leave, to leave behind <zostawić =pozostawiać #behind
moralny 6 moral
lokal 69 premises; bar, restaurant
oper|-ator 25 operator (of a machine, a camera, a network) <operować #|one who
za-|rządz|-ać 11 to manage, to run; to order <zarządzić ~ASP:ipf #||keep …ing
postrzegać 11 to perceive, to see (as: jako) <postrzec =postrzec
terror|-ysta 36 terrorist <terror ~INTL:ista
u-|grup|-owanie 4 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 2 review (of a book, a film)
pasja 2 passion
u-|ży|-tek 29 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 4 requirement <wymagać ~NOM:vn
domagać 116 (się) to demand, to insist on
grono 14 group, circle (of people); bunch of grapes
sam|-o-|dziel|-ny 6 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 1207 to run out, to be missing <braknąć =brakować
dar 30 gift; talent
przy-|czyn|-ić 242 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 1113 bag
Gdynia 475 Gdynia (a port city)
obydwa 910 both <dwa
do-|tykać 11 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 4 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 254 to praise; (się) to boast, to show off =pochwalić
korporacja 2 corporation, large company
echo 300 echo
kolor|-owy 43 colourful, coloured <kolor ~ADJ:owy
taśma 5 tape, band; (conveyor) belt
prze-|wid|-ywać 94 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
piąt|-ka 1 a five (number, school mark); high five <piąty #|thing
bad|-awczy 18 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 24 epoch, era, age
róż|-owy 43 pink <róża ~ADJ:owy
prze-|szkod|-a 114 obstacle, hindrance <przeszkodzić ~NOM:zero
kosmos 3 outer space, cosmos
sól 1061 salt
akademi|-cki 7 academic, university <akademia ~ADJ:ski
przeciętny 6 average, ordinary, mediocre
fabuła 126 plot, story (of a film or book)
referendum 65 referendum
inspir|-acja 2 inspiration <inspirować ~INTL:cja
Bydgoszcz 674 Bydgoszcz (a city in Poland)
magia 2 magic
wy-|woł|-ywać 94 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 11 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 394 to manage (to do something)
serwer 42 server (computer)
toler|-ancja 2 tolerance <tolerować ~INTL:cja
Białystok 648 Białystok (a city in eastern Poland)
biblia 2 the Bible
żałos|-ny 192 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 2 closing down, liquidation, removal <likwidować ~INTL:cja
końc|-owy 0 final, closing <koniec ~ADJ:owy
za-|łoż|-yciel 84 founder <założyć ~SFX:agent
za-|prosz|-enie 4 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
równ|-ość 8 equality <równy ~SFX:osc
elita 21 elite
z-|muszać 11 to force, to make (someone do something); (się) to force oneself (to: do) <zmusić =zmusić ~ASP:ipf
Czechy 95 the Czech Republic, Czechia; Bohemia
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 81 marshal; speaker (of parliament)
polec|-enie 4 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
doba 232 24 hours, day and night; era
po-|czuć 158 to feel, to sense; to smell; (się) to feel, to start to feel (well, tired) <czuć =czuć ~ASP:pf
wy-|różn|-iać 11 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf #||keep …ing
po-|grzeb 3 funeral <pogrzebać ~NOM:zero #done|bury
za-|bez-|piecz|-enie 4 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 2 ideology
dieta 21 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
zbior|-nik 17 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 4 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 4 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 883 username, (online) nickname
debil 84 (insulting) moron, idiot
start|-ować 46 to start, to take off; to compete <start =wystartować ~VRB:ować
olej 924 oil (for cooking, for an engine)
aktualiz|-acja 2 update, updating <aktualizować ~INTL:cja
za-|służ|-yć 15 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 31 mad, crazy, wild <szaleć ~PART:ny
szyja 205 neck
przed-|się|wzię|-cie 45 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 11 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 19 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
pra|-nie 4 laundry, washing <prać ~NOM:vn
kiepski 7 lousy, poor, bad
Karol 111 a man’s name
delikatny 6 delicate, gentle
osobny 0 separate
u-|kraść 604 to steal <kraść =kraść ~ASP:pf
częsty 127 frequent, common
świąt|-ynia 231 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 11 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 26 the left (in politics) <lewy #|thing
gala 86 gala, awards ceremony
nud|-ny 6 boring, dull <nuda ~ADJ:ny
masło 298 butter
mit 9 myth
u-|stanowić 190 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
logika 24 logic
rocz|-ek 1021 first birthday; a year old <rok ~DIM:m
miecz 54 sword
rol|-nicz|-y 18 agricultural, farming <rolnik
szkod|-liwy 43 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
przysięgać 23 to swear, to vow <przysiąc =przysiąc
kalendarz 54 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
sam|-o-|rząd 35 local government, self-government <rząd ~CMP:compound #self||government
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 39 imagination <wyobrazić #||(noun)
wstydz|-ić 419 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 21 rocket, missile; (tennis) racket
interwen|-cja 2 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 1 entertainment, fun, pastime <rozrywać ~NOM:ek
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
rock 17 rock (music)
nie-|bez-|piecz|-eństwo 14 danger <niebezpieczny ~SFX:stwo
sos 3 sauce, gravy, dressing
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 11 to suspect
redak|-cja 2 editorial office, editors; editing <redagować ~INTL:cja
zatoka 24 bay, gulf; sinus
sława 5 fame; celebrity
imperium 65 empire
Donald 207 a man’s name
pod-|kreślić 56 to emphasise, to stress; to underline <kreślić =podkreślać #under
tajemn|-icz|-y 18 mysterious <tajemnica
radzie|-cki 7 Soviet <rada ~ADJ:ski #council
agresja 2 aggression
mata 21 mat
po-|mor|-ski 7 of Pomerania, Pomeranian <Pomorze ~ADJ:ski #along|sea
Toruń 587 Toruń (a city)
obchód 93 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 47 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 45 back (of a chair); support <oprzeć ~NOM:vn
o-|kręg 13 district; (electoral) constituency <krąg #around
ginąć 516 to perish, to be killed; to get lost =zginąć
cywilizacja 2 civilisation
transmi|-sja 2 broadcast, transmission <transmitować ~INTL:cja
reprezent|-ant 34 representative; (national) team player <reprezentować #|one who
sław|-ny 6 famous <sława ~ADJ:ny
obiec|-ywać 558 to promise <obiecać =obiecać ~ASP:ipf
prze-|widzieć 1010 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 5 alternative
za-|baw|-ka 1 toy <zabawa #||thing
kumpel 829 mate, pal
zajebisty 88 fucking great (vulgar, very common in slang)
za-|twierdzić 61 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 27 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 32 farmer; host, landlord
minimum 65 minimum, at least
personel 69 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 4 demand <żądać ~NOM:vn
mijać 11 to pass, go by; (się) to pass each other, to just miss each other <minąć =minąć
szafa 5 wardrobe, cupboard
nastolatek 296 teenager
arena 5 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
pań|-ski 7 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 99 a first name
o-|siągać 11 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
morda 33 muzzle, snout; gob (rude)
mina 5 expression, face; mine (explosive)
instrument 9 instrument
spraw|-o-|zda|-nie 4 report, account <sprawa ~CMP:compound #matter||give
metro 288 underground, metro
po-|wołać 37 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
do-|staw|-ca 47 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 21 a first name
ego 51 ego
Hitler 118 Hitler
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
po-|przeć 169 to support, to back <przeć =popierać #along
prze-|słucha|-nie 4 interrogation, hearing; audition <przesłuchać ~NOM:vn
o-|puszczać 11 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <opuścić =opuścić ~ASP:ipf
era 27 era, age
kopia 2 copy
u-|szkodz|-enie 4 damage <uszkodzić ~NOM:vn
kryterium 65 criterion
we-|zwa|-nie 4 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 94 to compare <porównać =porównać ~ASP:ipf
smak|-ować 46 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 111 a first name
architekt|-ura 27 architecture <architekt #|-ure
papieros 68 cigarette <papier
wesel|-e 79 wedding reception, wedding <wesoły
kwas 3 acid
diabeł 710 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 40 Ireland
tabletka 1 tablet, pill
sowiecki 7 Soviet (often disapproving)
motyw|-acja 2 motivation <motywować ~INTL:cja
chmura 27 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 69 scandal, outrage
zamknię|-cie 45 closing, closure <zamknąć ~NOM:vn
archiwum 65 archive, archives
ob-|raz|-a 5 insult, offence <obrazić ~NOM:zero
dominować 46 to dominate, to prevail =zdominować
laptop 191 laptop
rzadki 193 rare; thin, runny, sparse
kraść 819 to steal =ukraść
za-|bronić 117 to forbid, to ban <bronić =zabraniać #shut
zaleta 21 advantage, virtue, good point
łapać 233 to catch, to grab; (się) to grab hold (of: za); to get caught =złapać
prawd|-o-|podob|-ny 6 probable, likely <prawda ~CMP:compound #truth||like
gardło 115 throat
o-|skarż|-ony 573 the accused, defendant <oskarżyć ~PART:ny
pierścień 154 ring
prysznic 997 shower (in a bathroom)
s-|przeciw 3 objection, opposition <sprzeciwić ~NOM:zero
poezja 2 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
strzel|-ić 56 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 33 a woman’s name
lustro 208 mirror
inteligencja 2 intelligence; intelligentsia
awans 181 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 6 critical <krytyka ~ADJ:ny
u-|kończ|-yć 15 to finish, to complete <kończyć =kończyć #done
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 33 poverty; trouble
smutek 29 sadness, sorrow
Tadeusz 99 a man’s name
mobilny 6 mobile
biologia 2 biology
konserwatywny 0 conservative
przy-|łącz|-yć 15 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
absolwent 34 graduate, former student
wy-|starcz|-ający 18 sufficient <wystarczać ~PART:acy
łaska 24 grace, mercy, favour
sond|-aż 82 opinion poll, survey <sondować #|-age
z-|nikać 19 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 51 anime (Japanese animation)
sojusz 525 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny #church|of …
pożycz|-ka 1 loan <pożyczyć ~NOM:ek
warzywo 14 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 176 negotiations, talks <negocjować #|-tion
indyj|-ski 7 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 6 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
pierwot|-ny 6 original, primary; primeval <pierwszy ~ADJ:ny
koszula 86 shirt
przeraż|-ający 18 terrifying <przerażać ~PART:acy
kolumna 5 column; loudspeaker
szkodz|-ić 281 to harm, to be bad for <szkoda =zaszkodzić #harm|(verb)
nie-|wol|-nik 16 slave <niewola ~SFX:nik
rad|-ny 206 councillor <rada ~ADJ:ny #council
po-|gadać 97 to have a chat <gadać =gadać #a while
szczegół|-owy 43 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 4 issue, question, problem
słuszny 6 right, fair, justified
transakcja 2 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
zł|-ość 8 anger, spite <zły ~SFX:osc
por 42 pore (in the skin); leek
Portugalia 40 Portugal
wyraź|-ny 6 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 276 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
trój|-ka 1 three, number three; group of three <trzy #|thing
o-|taczać 11 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 4 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 983 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 94 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 4 compensation, damages <szkoda #un-|harm
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
żądać 11 to demand =zażądać
atrakc|-yjny 6 attractive <atrakcja ~INTL:yjny
ścigać 11 to chase, to pursue; (się) to race
skarga 64 complaint
dziesiąt|-ka 1 ten, number ten; (plural) dozens <dziesięć #|thing
chuj|-owy 0 shitty, crap (vulgar) <chuj ~ADJ:owy
s-|tar|-cie 45 clash <zetrzeć ~NOM:vn #together
słow|-nik 17 dictionary <słowo ~SFX:nik
liść 840 leaf
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 7 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 1 cube; ankle; dice <kość ~DIM:fn
sfera 27 sphere, area
trag|-iczny 6 tragic <tragedia ~INTL:yczny
pieśń 956 song (solemn or traditional), hymn
grosz 54 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 4 study, paper; working out <opracować ~NOM:vn
towarzysz 32 companion; comrade
Edward 207 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
gol 302 goal (in sport)
kompetencja 2 competence, skill; powers (in the plural)
głos|-ić 297 to proclaim, to preach <głos #|(verb)
warta 21 guard, guard duty
dyskutować 12 to discuss, to debate =przedyskutować
olbrzym|-i 55 huge, gigantic <olbrzym
Stefan 58 a man’s name
wład|-ca 47 ruler, sovereign <władać ~SFX:agent
zlec|-enie 4 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 4 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 2 integration <integrować ~INTL:cja
Ukrain|-iec 156 Ukrainian (a man) <Ukraina ~SFX:inhab
z-|walcz|-ać 11 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf #||keep …ing
kolonia 2 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 16 guard, warden <straż ~SFX:nik
Kinga 64 a woman’s name
męcz|-yć 100 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 4 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 44 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 2 orientation; sense of direction <orientować ~INTL:cja
centrala 86 headquarters, head office; switchboard
łańcuch 210 chain
wy-|klucz|-yć 15 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 2 pressure
Argentyna 106 Argentina
turyst|-yka 24 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 252 tribe
Rafał 203 a man’s name
sprzątać 11 to clean, to tidy up, to clear away =posprzątać
brzydki 193 ugly; nasty, bad
Iran 105 Iran
legia 2 legion (as in the French Foreign Legion)
u-|czc|-iwy 43 honest, fair <uczcić #||(adjective)
konwencja 2 convention
wy-|puścić 107 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 6 hungry <głód ~ADJ:ny
aktor|-ka 1 actress <aktor ~SFX:fem
u-|szkodz|-ić 61 to damage, to injure <szkodzić =uszkadzać #done
ze-|psuć 102 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
pod-|sum|-owa|-nie 4 summary <podsumować ~NOM:vn
wielkopols|-ki 7 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
dążyć 235 to strive (for: do), to aim (at: do)
chwał|-a 126 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 17 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 11 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 2 discrimination <dyskryminować ~INTL:cja
z-|badać 37 to examine, to investigate, to test <badać =badać ~ASP:pf
o-|toczyć 15 to surround, to encircle <toczyć =otaczać #around
rozum 3 reason, mind, intellect
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 237 threshold, doorstep
sport|-owiec 108 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
Dania 40 Denmark
legalny 6 legal, lawful
totalny 0 total, complete
liberal|-ny 6 liberal <liberał ~ADJ:ny
ambasador 460 ambassador
Irak 230 Iraq
obręb 3 area, bounds; (w obrębie) within
korytarz 54 corridor, hallway
grzyb 401 mushroom, fungus
od-|czuwać 11 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 4 expression <wyrazić ~NOM:vn
brud|-ny 6 dirty <brud ~ADJ:ny
za-|tytuł|-ować 57 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 2 cola
do-|puścić 107 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 72 privilege
cen|-ić 675 to value, to think highly of <cena #|(verb)
gór|-ski 7 mountain-, of the mountains <góra ~ADJ:ski
pop 3 pop (music)
za-|wiesić 124 to hang up; to suspend; (się) to freeze, to hang (of a computer) <wieszać =zawieszać #for keeps
po-|pełn|-iać 11 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf #||keep …ing
portret 9 portrait
we-|zwać 160 to summon, to call <zwać =wzywać #up
junior 25 junior (in sport or a firm)
kontynent 9 continent
Mariusz 99 a man’s name
instal|-acja 2 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 17 ingredient, component <skład ~SFX:nik
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 16 miner <góra ~SFX:nik
puścić 107 to let go, to release; to play (music) =puszczać
bój 122 battle, combat
o-|płacać 11 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 1 a first name
paznokieć 540 nail (on a finger or toe)
między-|czas 3 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 6 lovely, pretty
kuzyn 49 cousin
za-|mieścić 107 to publish, to post, to place <mieścić =zamieszczać #to a place
za-|liczać 11 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 618 to punish <karać =karać ~ASP:pf
wykonaw|-ca 47 performer; contractor <wykonać ~SFX:agent
Antoni 636 a man’s name
po-|równ|-ać 37 to compare <równać =porównywać #done
ob-|sług|-iwać 135 to serve (customers); to operate (a machine); (się) to serve oneself, to help oneself <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 20 sack, bag <wór ~DIM:m
na-|rusz|-enie 4 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 65 laboratory, lab
dot|-acja 2 subsidy, grant <dotować ~INTL:cja
rocz|-nik 17 year group, vintage; yearbook <roczny ~SFX:nik
waluta 21 currency
domena 5 domain, field; (internet) domain
gest 85 gesture
oś 937 axis; axle
gust 768 taste (what one likes)
ropa 5 crude oil, petroleum; pus
po-|dziwiać 11 to admire <dziwić #(faded)|wonder
wóz|-ek 20 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 14 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
komun|-ista 36 communist <komunizm ~INTL:ista
o-|pan|-ować 10 to bring under control; to master (a skill); (się) to control oneself, to calm down <panować =opanowywać #all over|master
chęt|-ny 6 willing, eager, keen <chęć ~ADJ:ny
przepływ 3 flow <przepływać
za-|głos|-ować 91 to vote <głosować =głosować ~ASP:pf
staw 3 pond; joint (in the body)
potwór 987 monster
ob-|wód 93 circumference; circuit; district <obwodzić ~NOM:zero
współ-|prac|-ownik 16 co-worker, associate, collaborator <pracownik
Beata 21 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 45 takeover; excitement <przejąć ~NOM:vn
zdrad|-a 33 betrayal, treason; infidelity <zdradzić
łódz|-ki 7 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 4 arrest <aresztować ~NOM:vn
kopać 233 to dig; to kick =wykopać
wisieć 1173 to hang
wz-|górz|-e 79 hill <góra #up
Litwa 106 Lithuania
u-|zbro|-ić 146 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
Wikipedia 40 Wikipedia
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
van 68 van, people carrier
końc|-ówka 1 ending, final part; tip <końcowy
sprawiedliwy 43 just, fair
ankieta 21 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 21 fleet
docierać 19 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 303 Rzeszów (a city in Poland)
marynar|-ka 1 jacket (of a suit); navy <marynarz #|thing
nerw 3 nerve
pieszy 166 walking, on foot; pedestrian
kult 9 cult, worship
intencja 2 intention
bieżący 18 current; running (water)
wygod|-ny 6 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 166 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 4 pollution <zanieczyścić ~NOM:vn
Katarzyna 5 a first name
piln|-ować 12 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 212 to gather, to collect; (się) to gather; to pile up <gromada =zgromadzić #|(verb)
od-|woła|-nie 4 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 2 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 341 Opole (a city)
czekolada 33 chocolate
naczynie 4 dish, vessel, container
u-|sta|-l|-enie 4 finding, arrangement <ustalić ~NOM:vn
makijaż 82 make-up
z-|gromadz|-ić 61 to gather, to collect, to assemble; (się) to gather, to assemble; to pile up <gromadzić =gromadzić ~ASP:pf
filtr 320 filter
s-|kraj|-ny 6 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready; (się) to get (oneself) ready =przyszykować
za-|pal|-enie 4 inflammation <zapalić ~NOM:vn #starting|burn
Szwajcaria 40 Switzerland
po-|lecieć 439 to fly, to go by plane; to rush off <lecieć =lecieć #off
spektakl 69 performance, show, play
nagły 145 sudden, urgent
tendencja 2 tendency, trend
wy-|buchnąć 1188 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 150 girl (literary); (plural) girls
trawa 5 grass
randka 1 date (a romantic meeting)
wart|-ości|-owy 43 valuable <wartość ~ADJ:owy
orzeł 931 eagle; (orzeł czy reszka) heads
Zbigniew 58 a man’s name
świade|-ctwo 14 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 7 Mexican <Meksyk ~ADJ:ski
figura 27 figure, shape; statue; chess piece
ćwiczyć 100 to practise, to exercise, to train =poćwiczyć
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Bruksela 40 Brussels
antena 5 aerial, antenna; (na antenie) on air
po-|z-|o-|staw|-iać 11 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf #||||keep …ing
toaleta 21 toilet
mokry 163 wet
nagi 220 naked, bare
obywatel|-stwo 14 citizenship <obywatel ~SFX:stwo
surowy 43 raw; strict, severe, harsh
gubernator 25 governor
mięsień 547 muscle <mięso
inwest|-or 25 investor <inwestować #|one who
rezygn|-acja 2 resignation, giving up <rezygnować ~INTL:cja
krawędź 413 edge, brink
praw|-ica 26 the right (in politics) <prawy #|thing
kancelaria 2 law firm, office; chancellery
za-|liczyć 15 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
ś-|cis|-ły 345 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 40 Norway
konsum|-ent 34 consumer <konsumować #|one who
gwaranc|-ja 2 guarantee, warranty <gwarantować #|(noun)
deska 1 board, plank
izrael|-ski 7 Israeli <Izrael ~ADJ:ski
stara|-nie 4 effort <starać ~NOM:vn
smok 52 dragon
z-|nies|-ienie 4 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
od-|dych|-ać 19 to breathe <dech =odetchnąć #(faded)||(verb)
ambasada 33 embassy
Ryszard 207 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 26 town house, old block of flats <kamień #|thing
generacja 2 generation
polka 1 polka (the dance)
tabela 86 table (of data), chart
stal 290 steel
wy-|płat|-a 21 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 4 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
klinika 24 clinic, teaching hospital
Olsztyn 250 Olsztyn (a city in north-east Poland)
ulegać 19 to give in, to yield; to undergo <ulec =ulec
Kazimierz 527 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 69 appeal; assembly, roll call
piłk|-ar|-ski 7 football (match, club) <piłkarz ~ADJ:ski
tron 3 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 4 treatment <traktować ~NOM:vn
zupa 5 soup
za-|mieszk|-iwać 135 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 120 cow
duch|-owy 0 spiritual <duch ~ADJ:owy
transfer 30 transfer
łapa 5 paw; hand, mitt (informal)
kilkaset 801 several hundred <kilka
Sara 27 a woman’s name
kij 215 stick, pole
cenzura 27 censorship
radykalny 6 radical, drastic
lek|-ar|-ski 7 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 64 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 17 weekly (magazine) <tydzień ~SFX:nik
zabytek 29 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
lubel|-ski 7 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 58 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dziwka 1 whore (vulgar)
dyscyplina 5 discipline; branch (of sport, science)
prze-|nies|-ienie 4 transfer <przenieść ~NOM:vn
wy-|twarzać 11 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
suka 24 female dog; bitch (an insult)
chaos 3 chaos
piw|-nica 26 cellar, basement <piwo #|thing
dystrybu|-cja 2 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 43 disgusting, revolting <obrzydzić ~ADJ:liwy
ciekaw|-ost|-ka 1 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 15 to translate <tłumaczyć =tłumaczyć #across
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
Ida 33 a woman’s name
rzesza 26 crowd, throng, masses; (Rzesza) Reich
Joanna 5 a first name
z-|włok|-a 24 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
marketing 13 marketing
komenda 33 command; police headquarters
troska 24 care, concern, worry
okup|-acja 2 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 18 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 4 vocation, calling; call-up <powołać ~NOM:vn
ob-|alić 56 to overthrow, topple; to refute <walić =obalać #over|knock down
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
Rumunia 40 Romania
miękki 193 soft
Słowacja 40 Slovakia
śmierdzieć 1103 to stink, to smell bad
polecić 74 to recommend; to instruct, to order =polecać
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 5 window pane, sheet of glass
Małgorzata 21 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 6 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 32 genius
płuco 300 lung
pod-|wyż|-ka 1 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
po-|rwać 160 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
od-|set|-ek 20 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
bad|-acz 32 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 27 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 4 hunt, hunting <polować ~NOM:vn
przyjazn|-y 594 friendly <przyjaźń
tarcza 26 shield; target; dial, disc
Roman 58 a man’s name
czapka 1 cap, hat
koszmar 30 nightmare
etniczny 0 ethnic
ture|-cki 7 Turkish <Turek ~ADJ:ski
portfel 141 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 4 suspension <zawiesić ~NOM:vn
płaski 7 flat
marny 6 poor, meagre, miserable
kardynał 203 cardinal
notat|-ka 1 note, memo <notować ~NOM:ek
o-|strzeż|-enie 4 warning <ostrzec ~NOM:vn
kształt|-ować 12 to shape, form; (się) to take shape, to form <kształt =ukształtować ~VRB:ować
raj 72 paradise
formuła 126 formula, set form of words
osa 5 wasp
log|-iczny 6 logical <logika ~INTL:yczny
Austria 40 Austria
identyczny 0 identical
z-|mierz|-yć 15 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 134 excellent, superb, outstanding
wy-|wodz|-ić 327 to derive; (się) to come (from: z) <wodzić =wywieść #out
Kijów 303 Kyiv
z-|bliż|-yć 15 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
tura 27 round (of voting, talks)
roz-|szerz|-enie 4 extension, widening <rozszerzyć ~NOM:vn
świadcz|-enie 4 benefit (payment), service <świadczyć ~NOM:vn #provide
Belgia 40 Belgium
kontynu|-acja 2 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 1 heroine; main character (a woman) <bohater ~SFX:fem
senior 25 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 4 radiation <promieniować ~NOM:vn
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
Serbia 40 Serbia
czerpać 233 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 58 an Arab
Barcelona 106 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 294 minutes, official report; protocol
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 139 Chicago
Smoleńsk 197 Smolensk (a city in Russia)
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 45 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 11 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 2 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 7 Brazilian <Brazylia ~ADJ:ski
team 3 team
studen|-cki 7 student-, students’ <student ~ADJ:ski
pudeł|-ko 53 box, small box <pudło ~DIM:fn
wy-|pełn|-iać 11 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-yć 15 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
od-|d|-any 0 devoted <oddać ~PART:ny #away|give
toreb|-ka 1 handbag; small bag, packet <torba ~DIM:fn
za-|ginąć 178 to go missing, to get lost <ginąć =ginąć #away
o-|czyśc|-ić 107 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 48 original
półka 1 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 211 Madrid
mierz|-yć 100 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 1 collection, fundraiser; assembly <zbierać ~NOM:ek #together
lew 837 lion
zapyta|-nie 4 query, inquiry <zapytać ~NOM:vn
ceremonia 2 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 29 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 172 revenge <zemścić #|avenge
pielęgn|-iar|-ka 1 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 2 manipulation <manipulować ~INTL:cja
szkło 356 glass (the material)
od-|czu|-cie 45 feeling, sensation <odczuć ~NOM:vn
kosz 54 basket, bin; basketball (informal)
skromny 6 modest, humble
za-|trzyma|-nie 4 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 7 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 4 decision, resolution <postanowić ~NOM:vn #done|decide
twierdza 26 fortress, stronghold
daw|-ka 1 dose <dawać ~NOM:ek
rzym|-ski 7 Roman <Rzym ~ADJ:ski
dochodz|-enie 4 investigation <dochodzić ~NOM:vn
smacz|-ny 6 tasty, delicious <smak ~ADJ:ny
uniwersalny 6 universal; all-purpose
za-|reagować 276 to react, to respond <reagować =reagować ~ASP:pf
puszcza 26 primeval forest, wilderness
robocz|-y 18 working, work; draft <robota
inspirować 12 to inspire =zainspirować
ewolucja 2 evolution
alarm 3 alarm, alert
Dawid 207 a man’s name
przod|-ek 81 ancestor, forefather <przód #|one who
kurtka 1 jacket
parking 13 car park
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
bez-|roboci|-e 79 unemployment <robota
powiat|-owy 0 county, district <powiat ~ADJ:owy
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
boles|-ny 192 painful, sore <ból ~ADJ:ny
tunel 69 tunnel
za-|rob|-ek 29 earnings, pay <zarobić ~NOM:ek
witryna 5 website; shop window, display case
potęga 64 power, might
roz-|szerz|-yć 15 to widen, to extend, to expand; (się) to widen, to spread <szerzyć =rozszerzać #outwards
po-|godzić 576 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 33 advice, consultation <poradzić ~NOM:zero
na-|razić 159 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <razić =narażać #|strike
Maryja 857 the Virgin Mary
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 4 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 6 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 7 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 58 guardian, carer, supervisor <opieka #|one who
kłócić 374 (się) to quarrel, argue =pokłócić
meta 21 finishing line, finish
tlen 3 oxygen
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
jama 5 pit, den, burrow; cavity
wąż 1152 snake; hose
ze-|rwać 160 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <rwać =zrywać #off
z-|dziw|-ić 44 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
prze-|sła|-nie 4 message (of a book, a film) <przesłać ~NOM:vn
moneta 21 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
s-|pełn|-ienie 4 fulfilment <spełnić ~NOM:vn
do-|rastać 19 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
prze-|praszać 19 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
tatu|-aż 82 tattoo <tatuować #|-age
rywal 84 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
z-|mniej|-sz|-ać 11 to reduce, to decrease; (się) to decrease, to get smaller <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
lina 5 rope, cable
sztab 3 headquarters, (general) staff; team
masakra 27 massacre; disaster (informal)
ryj 215 snout (of a pig); mug, face (rude) <ryć
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 91 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 19 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 2 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 11 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 1151 narrow, tight
wy-|chować 37 to bring up, to raise; (się) to grow up, to be brought up <chować =wychowywać #to the end|rear
Artur 118 a man’s name
od-|dal|-ić 56 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
blok|-ada 33 blockade, block; lock <blokować #|(noun)
korek 20 cork, stopper; traffic jam
o-|głasz|-ać 11 to announce, to declare <ogłosić =ogłosić ~ASP:ipf #||keep …ing
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
skała 126 rock, crag
hymn 3 anthem, hymn
homo|seksual|-ista 36 homosexual, gay man <homoseksualny
Karol|-ina 5 a woman’s name <Karol #|(noun)
panel 69 panel; panel discussion; laminate floorboard
za-|skocz|-enie 4 surprise <zaskoczyć ~NOM:vn
po-|mylić 56 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 14 participation <uczestnik ~SFX:stwo
regulamin 3 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 114 freedom, ease
słowa|-cki 7 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
gniew 3 anger, wrath
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniazdo 754 nest; electric socket
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <stosować =dostosowywać #to fit
zdraj|-ca 47 traitor <zdradzić ~SFX:agent
trwa|-nie 4 duration <trwać ~NOM:vn
Adrian 58 a man’s name
ów|czes|-ny 162 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 120 rebuilding, reconstruction <odbudować #||(noun)
słuch|-awka 1 (phone) receiver, earphone, headphone <słuchać ~SFX:tool #hear|thing for
niedźwiedź 418 bear
u-|kończ|-enie 4 completion <ukończyć ~NOM:vn
szkol|-nictwo 14 education system, schools <szkolny ~SFX:stwo
poniż|-szy 166 the following, given below <poniżej #|of …
ław|-ka 1 bench; (school) desk <ława ~DIM:fn
wrażliwy 43 sensitive (to: na)
przed|-ni 55 front, at the front <przód #|(adjective)
chrześcijań|-stwo 14 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 1 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 333 both (a man and a woman)
świecić 374 to shine, to glow; (się) to be on (of a light); to gleam =zaświecić
z-|obo-|wiąza|-nie 4 commitment, obligation <zobowiązać ~NOM:vn
pułk|-ownik 16 colonel <pułk ~SFX:nik
szczebel 157 rung (of a ladder); level, rank
mił|-oś|-nik 16 enthusiast, fan, lover (of something) <miłość ~SFX:nik
płacz 72 crying, weeping <płakać
Natalia 2 a woman’s name
po-|chwal|-ić 56 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
po-|mył|-ka 1 mistake; wrong number <pomylić ~NOM:ek
stypendium 65 scholarship, grant
tkwić 331 to be stuck, to stay; to lie (in: w)
błęd|-ny 6 wrong, mistaken <błąd ~ADJ:ny
skakać 1051 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 54 copy (of a book), specimen
rura 27 pipe, tube
obo-|wiąz|-ujący 18 in force, binding <obowiązywać ~PART:acy
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 628 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 17 thumb
Laura 27 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 45 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 11 to hide, to put away; to bury; (się) to hide =schować
konfederacja 2 confederation, confederacy
broda 114 beard; chin
muzułmań|-ski 7 Muslim <muzułmanin ~ADJ:ski
Kielce 221 Kielce (a city)
przekon|-ywać 1004 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
fotel 482 armchair, seat
s-|krzyż|-owa|-nie 4 crossroads, junction <skrzyżować ~NOM:vn
Aleksander 315 a man’s name
mechanika 24 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 33 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 68 yuan (the Chinese currency)
nie-|poko|-ić 887 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
za-|szkodz|-ić 201 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 1 contribution, premium, membership fee <składać ~NOM:ek #together|put
w-|kurw|-iać 62 to piss off, to make furious (vulgar) <wkurwić =wkurwić ~ASP:ipf #||keep …ing
pysz|-ny 6 delicious; proud, haughty <pycha ~ADJ:ny
stado 261 herd, flock
dostrzec 393 to notice, to spot =dostrzegać
narracja 2 narration, narrative
pachnieć 943 to smell (of something), to smell nice
śmiert|-elny 6 fatal, deadly, mortal <śmierć ~ADJ:ny
kar|-ać 789 to punish <kara =ukarać #|(verb)
cud|-o 694 a marvel, a beauty <cud
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 4 claim; theorem <twierdzić ~NOM:vn
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 4 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 2 ammunition
za-|działać 97 to work, to take effect; to act <działać =działać ~ASP:pf
po-|święc|-enie 4 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 90 to move or take back; (się) to step back <cofać =cofać
za-|koch|-any 0 in love (with: w) <zakochać ~PART:ny #lost in it|love
farba 5 paint, dye
prawd|-o-|podob|-ieństwo 14 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 56 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 4 permit, licence <zezwolić ~NOM:vn
sięgnąć 344 to reach (for: po; up to: do) =sięgać
miś 549 teddy bear, bear
śled|-czy 18 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 182 penis
ulga 64 relief; discount, (tax) allowance
korupcja 2 corruption
u-|zależ|-n|-ić 41 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
Kalifornia 40 California
strzel|-ec 545 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 1 vaccine <szczepić
ze-|staw|-ienie 4 list, comparison <zestawić ~NOM:vn
terror|-yzm 3 terrorism <terror ~INTL:ista
mafia 2 mafia
kreatyw|-ny 6 creative <kreować ~ADJ:ny
kop|-alny 0 fossil (as in fossil fuels) <kopać ~INTL:alny
za-|dbać 37 to take care (of: o), to see to <dbać =dbać ~ASP:pf
kształc|-enie 4 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 4 packaging, packet, wrapping <opakować ~NOM:vn
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
ślepy 0 blind
Henryk 184 a man’s name
o-|krąg|-ły 145 round <krąg #all around||…-ed
żeń|-ski 7 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 95 birth <narodzić #||(noun)
puszczać 11 to let go, to release; to play (music) <puścić =puścić
program|-ować 63 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste; (się) to go to waste <marny =zmarnować ~VRB:ować
ryż 72 rice
rozporządzenie 4 regulation, decree
seminarium 65 seminar; seminary (for priests)
Monika 24 a first name
zaawansowany 0 advanced
po-|dążać 19 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 2 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 24 panic
gorącz|-ka 1 fever, temperature; frenzy <gorący #|thing
pust|-ynia 231 desert <pusty ~SFX:place #empty|place
brutalny 6 brutal, violent
ład|-unek 29 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
groź|-ny 6 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 2 documentation, records <dokumentować ~INTL:cja
ubogi 450 poor
puszka 1 tin, can
solidny 6 solid, sturdy; reliable
u-|sta|-l|-ać 11 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 3 rifle, gun
po-|bliski 7 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 183 pound (money or weight)
model|-ka 1 model (a woman) <model ~SFX:fem
o-|cal|-ić 56 to save, rescue <cały =ocalać ~VRB:ić #make
komedia 2 comedy
atrakcja 2 attraction
dokona|-nie 4 accomplishment <dokonać ~NOM:vn
wściek|-ły 145 furious, mad; rabid <wściec #|…-ed
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy #bicycle|of …
homo|seksual|-izm 3 homosexuality <homoseksualny
Częstochowa 106 Częstochowa (a city in Poland)
asyst|-ent 34 assistant <asystować #|one who
Mars 68 Mars
po-|ran|-ek 291 morning <ranek #(faded)
podejrz|-enie 4 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 139 Tokyo
pozór 83 (false) appearance; (na pozór) seemingly
dostrzegać 11 to notice, to see <dostrzec =dostrzec
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 3 diploma, degree certificate
kropka 1 dot, spot; full stop
rytm 3 rhythm
woj|-ownik 16 warrior <wojować ~SFX:nik
do-|cen|-ić 117 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 2 demonstration, protest <demonstrować ~INTL:cja
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
architekt 34 architect
u-|spoko|-ić 146 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
koncern 3 large corporation, group
namiot 9 tent
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
wątroba 232 liver
horror 30 horror film, horror
traktat 9 treaty; treatise
giełda 33 stock exchange
o-|strzegać 11 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
prze-|prosić 124 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 29 kiss <pocałować ~NOM:ek
płat|-ek 20 petal, flake; (płatki) cereal <płat ~DIM:m
zapobiec 1221 to prevent =zapobiegać
surow|-iec 110 raw material <surowy #|thing
fotka 1 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
uderzać 11 to hit, to strike; (się) to bang oneself, to bump (against: o, w) <uderzyć =uderzyć
gałąź 743 branch, bough
plec|-ak 17 rucksack, backpack <plecy #|thing
Maja 856 a woman’s name
od-|dech 89 breath, breathing <oddychać ~NOM:zero
komisarz 32 commissioner; police inspector
porucznik 16 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
wołać 11 to call, to shout =zawołać
nie-|cały 50 less than, not quite (a whole) <cały ~ADJ:neg
ciężar 30 weight, load, burden <ciężki
o-|minąć 167 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 507 twelve
ode-|zwać 392 (się) to speak up; to get in touch <zwać =odzywać #back
form|-alny 6 formal, official <forma ~INTL:alny
po-|woł|-ywać 94 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 25 sponsor
testament 9 will (the document), testament
australij|-ski 7 Australian <Australia ~ADJ:ski
s-|chować 37 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 148 mud
za-|gini|-ony 31 missing, lost <zaginąć ~PART:ny
Radom 355 Radom (a city in Poland)
Waszyngton 105 Washington
przerażać 78 to terrify, to scare, to horrify; (się) to be terrified <przerazić =przerazić
karmić 185 to feed; to breastfeed =nakarmić
dal 290 the distance; (skok w dal) long jump
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 37 to cheat, to deceive, to trick =oszukiwać
o-|garniać 19 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 1 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 16 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 111 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 19 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 135 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 2 breeding, rearing, growing <hodować #|(noun)
sprzecz|-ny 6 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
mrocz|-ny 6 dark, gloomy <mrok ~ADJ:ny
starczyć 73 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 14 journalism <dziennikarz ~SFX:stwo
cienki 685 thin, fine; weak
pierdoła 357 (rude) useless person; (rude) trifle
charytatywny 0 charity, charitable
mebel 157 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
na-|pęd 35 drive, propulsion <napędzać ~NOM:zero
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
milczeć 140 to be silent, say nothing
po-|w-|sta|-n|-iec 551 insurgent, fighter in an uprising <powstanie ~SFX:agent
małpa 5 monkey, ape; at sign (@)
zasnąć 310 to fall asleep =zasypiać
Hanna 5 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 55 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 18 food, grocery <spożywać #|||(adjective)
ogóln|-o-|pol|-ski 7 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 1 riddle, puzzle, mystery
śpiew 3 singing, song <śpiewać
oszuk|-iwać 135 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 33 parade
komora 223 chamber
przy-|bywać 19 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 145 distant, remote
uraz 3 injury, trauma <urazić
sankcja 2 sanction, penalty
pedał 48 pedal; (very offensive) a gay man
u-|pewn|-ić 202 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
podłoże 575 ground, base; substrate; underlying cause
trud 35 effort, toil, hardship
monitor 42 monitor, screen
bariera 27 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 27 a first name
wariant 9 variant, option
incydent 9 incident
pod-|sumow|-ywać 260 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 6 diverse, varied <różny ~CMP:compound #different||kind
karma 5 animal feed, pet food; karma
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 4 reinforcement <wzmocnić ~NOM:vn
średn|-ica 26 diameter <średni #middle|thing
od-|różn|-ić 202 to distinguish, to tell apart <różnić =odróżniać #away
głąb 750 depth, interior
wrocław|-ski 7 of Wrocław <Wrocław ~ADJ:ski
kat 796 executioner, torturer
Nobel 895 Nobel (Nagroda Nobla: the Nobel Prize)
zeszyt 9 exercise book, notebook
krem 3 cream (for the skin or in cakes)
po-|ruszyć 15 to move; to raise (a subject); (się) to move, to move about <ruszyć =poruszać #done|move
szatan 1085 Satan
inspektor 25 inspector
moderniz|-acja 2 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
zdradzić 61 to betray; to cheat on; to reveal =zdradzać
Kolumbia 40 Colombia
ciast|-ko 53 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 5 lamp, light
reżim 3 regime
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
dym 3 smoke
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 27 lodgings, quarters
rud|-a 33 ore; a red-haired woman <rudy
otwór 83 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 72 ball (a formal dance)
żyła 126 vein
rycerz 32 knight
ryzyk|-ować 104 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
półtora 991 one and a half <pół
demon 68 demon
prze-|mów|-ienie 4 speech <przemówić ~NOM:vn
Magdalena 5 a woman’s name
miss 323 beauty queen, Miss (as in Miss World)
po-|miar 30 measurement <mierzyć ~NOM:zero #done
klęska 24 defeat, disaster
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 5 ruin
są-|sied|-ni 55 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 58 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 2 verification, check <weryfikować ~INTL:cja
smoleńsk|-i 7 of Smolensk (often of the 2010 air crash) <Smoleńsk
filozof 58 philosopher <filozofia
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 16 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 3 pseudonym, pen name, alias
przystojny 6 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 290 bath, bathing <kąpać #|(noun)
wy-|jebać 136 to throw out, to chuck out (vulgar); (mieć wyjebane) not to give a damn (vulgar) <jebać #out
kryminalny 0 criminal; crime (novel, film)
duń|-ski 7 Danish <Dania ~ADJ:ski
form|-acja 2 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 7 Czech <Czechy ~ADJ:ski
akcept|-acja 2 acceptance, approval <akceptować ~INTL:cja
u-|za-|sad|-n|-ić 41 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
lalka 1 doll
Polonia 40 the Polish community abroad
korzyst|-ny 6 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 3 noise, din
sił|-ownia 39 gym, weights room <siła ~SFX:place
kompozy|-cja 2 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
po-|zew 989 lawsuit, writ <pozwać ~NOM:zero
bunt 9 rebellion, revolt, mutiny
ideał 48 ideal, perfect example
miód 93 honey; mead
ogon 71 tail
bab|-ka 1 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 11 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 4 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 1 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 7 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 95 apology, apologies <przeprosić #||(noun)
Krystyna 5 a woman’s name
wz-|moc|-n|-ić 41 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
świe|-cki 7 secular, lay <świat ~ADJ:ski
promień 154 ray, beam; radius
klawiat|-ura 27 keyboard <klawisz #|-ure
przerazić 159 to terrify, to horrify; (się) to be horrified, to take fright =przerażać
kubek 20 mug, cup
ranga 64 rank, status, importance
aleja 205 avenue, tree-lined path
t|-amt|-ejszy 166 local, of that place <tam #||of …
krąż|-yć 142 to circle, circulate, go round <krąg #|(verb)
klasyfik|-acja 2 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 1 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełn|-iać 11 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf #||keep …ing
Władysław 58 a man’s name
ob-|rad|-y 95 debates, proceedings <radzić #about|advise
identyfik|-acja 2 identification <identyfikować ~INTL:cja
szal|-eć 524 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 5 icon
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
o-|późn|-ienie 4 delay <opóźnić ~NOM:vn
u-|względn|-ić 41 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 47 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
zazdrośc|-ić 1231 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
szwedz|-ki 7 Swedish <Szwed ~ADJ:ski
dramat|-yczny 6 dramatic <dramat ~INTL:yczny
staż 82 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
u-|trudn|-iać 11 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf #||keep …ing
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
spisek 29 conspiracy, plot
strumień 154 stream
lesbijka 1 lesbian
kapłan 49 priest
Afganistan 105 Afghanistan
okrutny 6 cruel
potomek 81 descendant
guma 5 rubber; chewing gum
trzydzieści 492 thirty
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 2 breakdown, failure, outage
wiary|god|-ny 6 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 181 love affair; romance (novel)
po-|święc|-ać 11 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <poświęcić =poświęcić ~ASP:ipf #||keep …ing
etyka 24 ethics
Wietnam 105 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 5 visa
wóz 198 cart, wagon; car
baz|-ować 46 to be based (on: na), to rely (on: na) <baza ~VRB:ować
refleksja 2 reflection, thought
politechnika 24 technical university
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 19 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 33 lift (in a building)
towarzy|-ski 7 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 30 monastery, convent
wkurzać 19 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) <wkurzyć =wkurzyć
efekt|-ywny 6 effective, efficient <efekt ~ADJ:ny
reportaż 82 feature, report, documentary
sonda 33 probe; quick opinion poll
bandyta 92 bandit, thug
kłót|-nia 39 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 269 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 1 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 53 desk <biuro ~DIM:fn
chata 21 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowa|-nie 4 thanks <podziękować ~NOM:vn
ciuch 210 (informal) garment; (plural) clothes
za-|sila|-nie 4 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 3 cash, dough (informal)
łaciń|-ski 7 Latin <łacina ~ADJ:ski
kretyn 49 idiot, moron (an insult)
wy-|różn|-ienie 4 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 1 pillow, cushion
specjal|-izować 256 (się) to specialise (in: w) <specjalny =wyspecjalizować #special|(verb)
cioc|-ia 688 aunt, auntie <ciotka #|(noun)
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 237 requirement <wymagać
łam 3 column (na łamach: in the pages of) <łamać
strasz|-yć 100 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
zgon 3 death (official)
wy-|kląć 445 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
plus 71 plus; advantage
wy-|ruszyć 354 to set off, to set out <ruszyć =wyruszać #out
trup 68 corpse, dead body
wy-|chow|-ywać 94 to bring up, to raise; (się) to grow up, to be brought up <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 3 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 288 feather; fountain pen
owca 939 sheep
lord 207 lord
nacjonal|-ista 36 nationalist <nacjonalizm ~INTL:ista
certyfikat 9 certificate
byt 9 existence, being; livelihood <być
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 1 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 29 duel; head-to-head contest <jeden #one by one||thing
przykry 287 unpleasant, upsetting, sad
zakaż|-enie 4 infection <zakazić ~NOM:vn
za-|miesza|-nie 4 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 162 love, romantic <miłość ~ADJ:ny
troll 1117 troll
opiek|-ować 155 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 139 Chile
prze-|wod|-nicz|-yć 142 to chair, to preside over <przewodnik #|||(verb)
tk|-anka 1 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 31 educated <wykształcić ~PART:ny
inwazja 2 invasion
u-|jawn|-iać 11 to reveal, to disclose; (się) to come to light, to show itself <ujawnić =ujawnić ~ASP:ipf #||keep …ing
pod-|wyż|-sz|-yć 557 to raise, to increase; (się) to rise, to go up <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 40 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 54 form (to fill in)
milcz|-enie 4 silence <milczeć ~NOM:vn
jaskinia 231 cave
obsesja 2 obsession
od-|puścić 107 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 425 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
doświadczyć 15 to experience, to undergo =doświadczać
banan 191 banana
ster|-ować 12 to steer, to control <ster ~VRB:ować
za-|graż|-ać 19 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf #||keep …ing
kore|-ański 7 Korean <Korea ~ADJ:ski
wy-|rwać 160 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 27 orchestra, band
psuć 289 to break, to spoil; (się) to break down =zepsuć
manga 64 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
zegar 42 clock
rodzimy 0 native, home-grown, domestic
o-|świat|-a 21 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 1 number one; the lowest school mark <jeden #|thing
Chorwacja 40 Croatia
siat|-ka 1 net; carrier bag <sieć ~DIM:fn #net
oszus|-two 14 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
rozsądek 29 common sense, reason
srebro 208 silver (the metal)
cyrk 13 circus
straż|-ak 16 firefighter <straż ~SFX:agent
zwyciężyć 15 to win, to triumph, to defeat =zwyciężać
opad 35 rainfall, snowfall, precipitation <opadać
Alan 58 a man’s name
ironia 2 irony
zagłada 33 annihilation, extermination; the Holocaust
o-|skarż|-ać 11 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf #||keep …ing
bud|-ownictwo 14 construction (the industry), building <budować ~SFX:stwo
ob-|razić 159 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
kanapa 5 sofa, couch
czwór|-ka 1 four, number four; group of four <cztery #|thing
nasienie 881 seed; semen
ustrój 122 (political) system
ulot|-ka 1 leaflet, flyer <ulotny #|thing
zysk|-iwać 270 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
Praga 410 Prague; also a district of Warsaw
do-|wiad|-ywać 174 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 3 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 42 litre
mix 869 mix, mixture
po-|kry|-cie 45 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 4 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 1 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 17 guide, handbook <porada ~SFX:nik
wanna 264 bath, bathtub
do-|rob|-ek 29 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery); (się) to be charging (of a battery); to be loading (of a page) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 7 Asian <Azja ~ADJ:ski
Pekin 105 Beijing
z-|łama|-nie 4 fracture, break <złamać ~NOM:vn
słodycz 96 sweetness; (in the plural) sweets <słodki
cywil 490 civilian
kup|-no 14 purchase <kupić #|(noun)
podob|-ieństwo 14 similarity, resemblance <podobny ~SFX:stwo
o-|skarż|-yć 15 to accuse (of: o), to charge <skarżyć =oskarżać #against
prze-|myśl|-enie 4 reflection, thought <przemyśleć ~NOM:vn
Leszek 81 a man’s name
administr|-ator 25 administrator, manager <administrować #|one who
płaszcz 54 coat, overcoat, cloak
ląd|-owa|-nie 4 landing <lądować ~NOM:vn
luka 24 gap
ran|-ek 20 morning, early morning <rano #|thing
nastolat|-ka 1 teenager (a girl) <nastolatek ~SFX:fem
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 101 the Middle Ages <wiek ~CMP:compound #middle||age
krw|-awy 43 bloody <krew #|full of …
test|-ować 12 to test <test =przetestować ~VRB:ować
dwoje 333 two (children, or a man and a woman)
Miami 139 Miami
pak|-ować 12 to pack, to wrap; (się) to pack one’s things; to get oneself (into: w) <paka =spakować ~VRB:ować
stabilny 6 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 1 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 432 psychiatrist <psychiatria
Sofia 40 Sofia (the capital of Bulgaria)
węzeł 1164 knot; junction
laureat 34 prizewinner, laureate
wykon|-awczy 18 executive <wykonać #|(adjective)
podlas|-ki 7 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 58 a man’s name
set 1044 set (in tennis, volleyball)
u-|sił|-ować 155 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 2 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 2 resignation, dismissal (from office)
łagodny 6 gentle, mild, soft
biedronka 1 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 14 management, leadership <kierownik ~SFX:stwo
wes-|przeć 1157 to support, to help <przeć =wspierać #up
rezerwa 5 reserve; reservation (coolness)
szaf|-ka 1 cupboard, cabinet, locker <szafa ~DIM:fn
dąb 706 oak
liberał 203 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 79 mercy, compassion
wymag|-ający 18 demanding <wymagać ~PART:acy
ekonom|-ista 36 economist <ekonomia ~INTL:ista
z-|gub|-ić 44 to lose; (się) to get lost, to lose one’s way <gubić =gubić #done
patrol 69 patrol
farma 5 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 573 scholar, scientist <uczyć ~PART:ny
mundur 30 uniform (military, police)
olimpiada 33 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 110 helicopter <śmigło
cebula 86 onion
ode-|rwać 160 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <rwać =odrywać #off
wy-|słuchać 37 to listen to, to hear out <słuchać =wysłuchiwać #to the end
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
śmiesz|-yć 238 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 241 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 4 marking, label <oznaczyć ~NOM:vn
kapelusz 54 hat (with a brim)
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
współ-|czuć 289 to feel sorry for, to sympathise with <czuć #together
żołądek 20 stomach
egip|-ski 7 Egyptian <Egipt ~ADJ:ski
za-|plecz|-e 101 back room; facilities; backing, support <plecy #behind
gleba 5 soil
kurier 25 courier
cela 86 cell (of a prison, a monastery)
ob-|raż|-enie 4 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 108 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 2 use, operation (of machines); exploitation <eksploatować ~INTL:cja
kola 2 cola
gdańsk|-i 7 of Gdańsk <Gdańsk
Watykan 105 the Vatican
Kongo 371 Congo
z-|gwałcić 74 to rape <gwałcić =gwałcić ~ASP:pf
goły 50 naked, bare
gwiazd|-ka 1 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
bydło 115 cattle; (insulting) rabble
z-|jednocz|-enie 4 unification <zjednoczyć ~NOM:vn
kilogram 71 kilogram <gram
błogosławić 185 to bless =pobłogosławić
osłon|-a 5 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
fantazja 2 fantasy, imagination; flair
opera 27 opera; opera house
chrzest 680 baptism, christening
cudzy 18 someone else’s, other people’s
taktyka 24 tactics
anim|-acja 2 animation <animować ~INTL:cja
ban 68 ban (from a website) (informal)
druk 13 print, printing; printed form
ambicja 2 ambition
nie-|szczęście 45 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 120 buildings, development; built-in units <zabudować #||(noun)
prognoza 5 forecast, prediction
kabel 157 cable
konsola 86 games console; control panel
Gruzja 40 Georgia (the country)
od-|po-|czyn|-ek 29 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
małopols|-ki 7 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
hobby 51 hobby
Brytyj|-czyk 16 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 2 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 53 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 36 Nazi <nazizm ~INTL:ista
twór|-czy 18 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
konsult|-acja 2 consultation <konsultować ~INTL:cja
męczen|-nik 16 martyr <męczyć ~SFX:nik
u-|świadom|-ić 44 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
Włoch 387 Italian (a man)
dyktat|-ura 27 dictatorship <dyktator #|-ure
gwałt|-owny 6 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 91 to fall ill (with: na) <chorować =chorować #starting
absurd 35 absurdity, nonsense
szacować 12 to estimate, to value =oszacować
od-|mow|-a 120 refusal <odmówić ~NOM:zero
prawidłowy 43 correct, proper
obserw|-ator 25 observer <obserwować #|one who
u-|względn|-iać 11 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf #||keep …ing
Wenezuela 40 Venezuela
Indianin 153 Native American, Indian
sojusz|-nik 16 ally <sojusz ~SFX:nik
tłuszcz 72 fat, grease <tłusty
pułapka 1 trap, snare
wyzwol|-enie 4 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 77 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 92 patriot
po-|zdrow|-ienie 4 greeting, regards <pozdrowić ~NOM:vn
żaba 5 frog
narc|-iar|-ski 7 ski, skiing <narciarz ~ADJ:ski
kawał 48 large piece; joke
Emma 5 a woman’s name
po-|wiad|-om|-ienie 4 notification <powiadomić ~NOM:vn
kier|-ownica 26 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
deputowany 206 deputy, member of parliament (abroad)
rajd 35 rally; group hike, trek; raid
cesarz 32 emperor
komend|-ant 34 commander, chief (of police) <komenda #|one who
disco 51 disco (the music)
zoo 51 zoo
osiedlać 19 (się) to settle <osiedlić =osiedlić
beka 24 (slang) a laugh, something hilarious
spierdalać 22 (spierdalaj!) fuck off! (vulgar) =spierdolić
holender|-ski 7 Dutch <Holender ~ADJ:ski
s-|króc|-ić 74 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 167 to leave out, to omit, to pass over <minąć =pomijać #over
gol|-ić 404 to shave <goły =ogolić ~VRB:ić
generować 12 to generate, to produce =wygenerować
do-|wódz|-two 14 command; headquarters <dowódca ~SFX:stwo
kura 27 hen
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 2 captivity <wola ~ADJ:neg
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
rzec 448 to say (literary)
dyspozy|-cja 2 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 1 kidney; bumbag
automat 9 vending machine, automatic machine
taksówka 1 taxi
kora 27 bark (of a tree); cortex
członkow|-ski 7 member (as in member state) <członek ~ADJ:ski
kres 3 end, limit
Palestyna 106 Palestine
mont|-aż 82 assembly, fitting; (film) editing <montować #|-age
rosa 5 dew
po-|da|-t|-nik 16 taxpayer <podatek ~SFX:nik
naczel|-nik 16 head, chief (of an office) <naczelny ~SFX:nik
Turek 1127 Turk <Turcja
nie-|pokój 888 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
piosen|-k|-ar|-ka 1 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 37 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 1041 satellite
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 45 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 560 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 698 to honour, to celebrate <cześć =uczcić #honour|(verb)
motocykl 141 motorcycle, motorbike
android 634 android (robot); Android (phone system)
Helena 5 a woman’s name
przy-|rod|-niczy 18 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 71 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 2 liking, fondness; sweetheart
czoł|-ówka 1 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 24 description, profile <charakter ~INTL:yka
luz 3 slack, play; relaxed manner
eksport 9 export, exports
motor 30 motorbike; motor, engine
od-|woł|-ywać 94 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetl|-ać 11 to display, to show, to project; (się) to be displayed, to come up (on the screen) <wyświetlić =wyświetlić ~ASP:ipf #||keep …ing
Julian 58 a man’s name
wy-|skoczyć 112 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
za-|przeczać 19 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 54 plate
kropla 255 drop (of liquid)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 6 noble; precious (of metals, stones) <szlachta ~ADJ:ny #the gentry|of …
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 74 to lose <tracić =tracić #away
skrzynia 231 chest, crate; gearbox
Peru 139 Peru
mysz 878 mouse
Budapeszt 211 Budapest
wy-|różn|-ić 41 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
garść 8 handful; cupped hand
po-|traw|-a 5 dish (food) <trawić #(faded)|digest
naiwny 6 naive
zwierzyć 112 (się) to confide (in somebody) =zwierzać
u-|czc|-ić 565 to honour, to celebrate <czcić =czcić ~ASP:pf
przy-|wieźć 351 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
klan 3 clan
od-|rzuc|-enie 4 rejection <odrzucić ~NOM:vn
pech 295 bad luck
specj|-aln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 11 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
pita 21 pitta bread
sypi|-alny 0 sleeping (wagon sypialny: sleeping car) <sypiać ~ADJ:alny #sleep|for …ing
garaż 82 garage
merytoryczny 0 substantive, concerning the content
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
poznań|-ski 7 of Poznań <Poznań ~ADJ:ski
miano 14 name, title (formal)
postulat 9 demand, proposal
walizka 1 suitcase
ster|-owa|-nie 4 control <sterować ~NOM:vn
dowcip 3 joke; wit
nie-|zależ|-n|-ość 8 independence <niezależny ~SFX:osc
budow|-la 2 building, structure <budować #|(noun)
sąd|-ownictwo 14 judiciary, the courts <sądowy ~SFX:stwo
tutej|-szy 166 local, from here <tutaj #|of …
nakład 35 print run; (plural) expenditure <nakładać
internauta 92 internet user <internet
wy-|starczać 78 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
partner|-ski 7 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
stereotyp 3 stereotype
za-|prze-|sta|-ć 623 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 6 damn, bloody <cholera ~ADJ:ny
trumna 264 coffin
chór 30 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 58 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 21 a woman’s name
Kamil 99 Kamil
fantasy 323 fantasy (as a genre)
beton 3 concrete
o-|świadcz|-yć 354 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
s-|twarzać 11 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 1134 to see, to catch sight of
sanktuarium 65 shrine, sanctuary
Angl|-ik 16 an Englishman <Anglia ~SFX:inhab
płonąć 964 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 62 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 117 to defend <bronić =bronić ~ASP:pf
skoczyć 112 to jump, to leap; to pop out (to a shop) =skakać
gór|-nicz|-y 18 mining-, miners’ <górnik
reputacja 2 reputation
wy-|świetl|-ić 574 to display, to show, to project; (się) to be displayed, to come up (on the screen) <światło =wyświetlać #out||(verb)
śn|-ić 331 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
zapłat|-a 21 payment <zapłacić
Lwów 303 Lviv
prowok|-acja 2 provocation; set-up, sting <prowokować ~INTL:cja
realia 246 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 35 homage, tribute
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 4 setting <ustawić ~NOM:vn
market 9 supermarket, large store
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 11 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 2 illustration <ilustrować ~INTL:cja
słoń 304 elephant
smartfon 191 smartphone
nominować 63 to nominate
do-|nies|-ienie 4 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
czar|-ownic|-a 26 witch <czarownik
inżynier|-ia 2 engineering <inżynier #|(noun)
innowacja 2 innovation
nudz|-ić 419 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 26 rainbow
brygada 33 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 24 power industry, energy sector <energia ~INTL:yka
prześladowa|-nie 4 persecution <prześladować ~NOM:vn
pilny 6 urgent; diligent, hard-working
ląd 35 land (not sea)
wy-|kres 3 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
na-|woł|-ywać 558 to call (for: do), urge <wołać ~ASP:ipf #onto
Bielsko 371 Bielsko (now part of Bielsko-Biała)
szczur 130 rat
przy-|pomn|-ienie 4 reminder <przypomnieć ~NOM:vn
hipokryzja 2 hypocrisy
współ-|czu|-cie 45 compassion, sympathy <współczuć ~NOM:vn
rozległy 145 extensive, vast, wide-ranging
Auschwitz 161 Auschwitz (the Nazi German camp)
za-|przeczyć 15 to deny; to contradict <przeczyć =zaprzeczać
opol|-ski 7 of Opole (a city and province) <Opole ~ADJ:ski
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
wzorz|-ec 546 model, pattern, standard <wzór #|(noun)
za-|wał 48 heart attack <zawalić ~NOM:zero
po-|sł|-anka 1 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 2 residence, mansion <rezydować ~INTL:cja
kijow|-ski 7 of Kyiv <Kijów ~ADJ:ski
wagon 3 (railway) carriage, wagon
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
po-|gonić 258 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 9 district
karet|-ka 1 ambulance <kareta ~DIM:fn
Zakopane 1212 Zakopane (a town in the Tatras)
terror 30 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 1154 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
gośc|-ić 759 to host, to entertain; to be a guest <gość =ugościć #|(verb)
syn|-ek 81 little son, sonny <syn ~DIM:m
detektyw 49 detective
oszczędzać 11 to save, to economise; to spare; (się) to take it easy, to spare oneself <oszczędzić =oszczędzić
zakon 3 religious order
ras|-ist|-owski 7 racist <rasista ~ADJ:ski
wy-|start|-ować 91 to start, to take off, to launch <startować =startować ~ASP:pf
semestr 30 semester, term
naz|-ist|-owski 7 Nazi <nazista ~ADJ:ski
pisowski 7 of PiS (the Law and Justice party)
trzęs|-ienie 4 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 4 kidnapping <porwać ~NOM:vn
margines 3 margin; fringe (of society)
fryzura 27 hairstyle, haircut
projekt|-ant 34 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
z-|jebać 136 to screw up, to wreck (vulgar); to tell off (vulgar) <jebać #done
wy-|zywać 11 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 135 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 3 pasta
now|-o-|twór 83 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 4 concentration (of a substance)
satysfakcja 2 satisfaction
Czech 387 a Czech
o-|chron|-iarz 32 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 112 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 1180 grandson, grandchild
Stalin 58 Stalin
przy-|czyn|-iać 19 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf #||keep …ing
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
szy|-dł|-o 115 awl (a pointed tool for making holes) <szyć #sew|tool
posterunek 29 police station; post (of a guard)
ambit|-ny 6 ambitious <ambicja ~ADJ:ny
kontuzja 2 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 6 absurd, ridiculous <absurd ~INTL:alny
petycja 2 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
Halloween 139 Halloween
medium 65 medium (of communication); psychic
Gabriel 111 Gabriel
piechota 21 infantry
parametr 30 parameter
roz-|walić 56 to wreck, to smash, to knock down (informal); (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 6 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 1 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 2 bacterium, (plural) bacteria
wkurzyć 15 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) =wkurzać
prze-|bud|-owa 120 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 221 Gliwice (a city)
Petersburg 197 St Petersburg
urzęd|-owy 0 official <urząd ~ADJ:owy
zgadnąć 353 to guess =zgadywać
blizna 113 scar
do-|finans|-owa|-nie 4 subsidy, funding <dofinansować ~NOM:vn
biografia 2 biography
transform|-acja 2 transformation <transformować ~INTL:cja
saudyjski 7 Saudi, Saudi Arabian
feminist|-ka 1 feminist (a woman) <feminista ~SFX:fem
ewangelia 2 gospel
materia 2 matter, substance
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 3 algorithm
reporter 25 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 74 to encourage <chęć =zachęcać #starting||(verb)
wypierdalać 22 (wypierdalaj!) get the fuck out! (vulgar) =wypierdolić
sarkazm 3 sarcasm
obszerny 6 extensive, spacious
urok 13 charm; spell
czuwać 19 to keep watch (over: nad), to stay awake
gęba 746 (informal) mouth, mug
srać 19 to shit (vulgar)
ciotka 1 aunt
jedn|-o-|lit|-y 59 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 6 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 14 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 27 digit, figure
Filip 58 a man’s name
Islandia 40 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 9 horizon
czaszka 1 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
Arabia 40 Arabia
odrębny 0 separate, distinct
za-|skak|-ujący 18 surprising <zaskakiwać ~PART:acy
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
wrog|-i 220 hostile, enemy <wróg
helikopter 42 helicopter
dekor|-acja 2 decoration; (stage) scenery <dekorować ~INTL:cja
zrozumia|-ły 144 understandable, clear <zrozumieć #|…-ed
wódz 1182 chief, leader, commander
tłusty 127 fatty, greasy, fat
nad-|u-|ży|-cie 45 abuse <nadużyć ~NOM:vn #too much|(faded)|use
pomoc|-nik 16 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 85 pretext, excuse
weteran 49 veteran
ciast|-eczko 53 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
futbol 69 football
seks|-owny 6 sexy <seks ~ADJ:ny
jawić 402 (się) to appear (as)
perfumy 95 perfume
rezygnować 155 to give up, to resign (from: z) =zrezygnować
policzek 20 cheek; slap in the face
melodia 2 melody, tune
prostytutka 1 prostitute
bra|-ctwo 14 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 24 galaxy
gram 71 gram
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 27 candidacy, nomination <kandydat #|-ure
bud|-ka 1 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 2 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 21 a woman’s name
pedofil 490 paedophile
wz-|mac|-n|-iać 11 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 3 balcony
Płock 197 Płock (a city in Poland)
król|-ik 52 rabbit <król ~DIM:m #king|little
organ|-iczny 0 organic <organ ~INTL:yczny
wy-|walić 56 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
za-|mieszczać 38 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 7 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 60 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 389 grain, seed, bean
do-|kończ|-yć 15 to finish, to complete <kończyć =dokańczać #to the end
Patryk 184 a man’s name
maraton 3 marathon
Nina 5 a woman’s name
epidemia 2 epidemic
pająk 52 spider
duet 9 duet, duo
wy-|musić 124 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 3 trunk (of the body); corps; corpus
grzywna 264 fine (penalty)
Hollywood 775 Hollywood
Węgier 1162 Hungarian (a man)
zalec|-enie 4 recommendation <zalecić ~NOM:vn
upał 48 heat, hot weather
pasmo 946 band, strand; (mountain) range; series
o-|płacić 74 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 159 to infect; (się) to catch (an illness) =zarażać
brąz 3 brown (the colour); bronze
grypa 5 flu, influenza
luź|-ny 6 loose; relaxed, casual <luz ~ADJ:ny
tortura 27 torture
koment|-ator 25 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 18 legal, law (studies, firm) <prawnik #law
rudy 409 ginger, red-haired, reddish-brown
kostium 3 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
Agata 21 a woman’s name
adapt|-acja 2 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 16 Japanese man <Japonia ~SFX:inhab
ołtarz 54 altar
u-|chwalić 56 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 32 volunteer
pis|-ar|-ka 1 writer (a woman) <pisarz ~SFX:fem
żyw|-ić 185 to feed, to nourish; to harbour (a feeling); (się) to feed, to live (on: INS) <żywy =wyżywić ~VRB:ić
wy-|obraż|-enie 4 idea, notion <wyobrazić ~NOM:vn
szyszka 1 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 30 charm, spell; (plural) magic
racjonalny 6 rational, reasonable
mgła 325 fog, mist
plastik 13 plastic
rad|-os|-ny 192 joyful, cheerful, happy <radość ~ADJ:ny
oszust 462 cheat, fraudster, con man
bluza 5 sweatshirt, hoodie
na-|ruszać 11 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 4 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 3 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 4 claim <rościć ~NOM:vn
na-|głów|-ek 20 headline, heading <głowa #on||thing
kutas 68 dick, prick (vulgar)
pysk 17 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 17 coefficient, factor, rate <czynnik
owad 301 insect
chirurg 164 surgeon
płyt|-ka 1 tile, small plate <płyta ~DIM:fn #slab
pięćdziesiąt 299 fifty
rondo 261 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 5 cabin, cubicle, booth
dzielny 6 brave, courageous
zdradzać 11 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 2 explosion <eksplodować ~INTL:cja
prze-|twarzać 11 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 46 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 14 blessing <błogosławić ~SFX:stwo
rytuał 48 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszcz|-ać 11 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf #||keep …ing
cegła 325 brick
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 6 fashionable, trendy <moda ~ADJ:ny
umiarkowany 1140 moderate, temperate <umiar
kocioł 808 boiler, cauldron
zdrój 122 spring, spa (in names: Busko-Zdrój)
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
suknia 1081 gown, (long) dress
śmiet|-nik 17 rubbish bin, dustbin; dump <śmieć ~SFX:nik
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
młot 149 sledgehammer
wy-|klucz|-ać 11 to exclude, to rule out; (się) to rule each other out <wykluczyć =wykluczyć ~ASP:ipf #||keep …ing
walentynki 138 Valentine’s Day
uroczysty 127 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 2 migration <migrować ~INTL:cja
mini|-ony 31 past, last, bygone <minąć ~PART:ny
dziewica 26 virgin
wy-|twór|-nia 39 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 25 instructor <instruować #|one who
rebeli|-ant 34 rebel, insurgent <rebelia #|one who
klasyk 372 classic author; a classic (film, book)
kibel 157 toilet, bog (informal)
pan|-owa|-nie 4 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 7 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 117 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 282 bonus
Leon 58 a man’s name
decyd|-ujący 18 decisive, crucial <decydować ~PART:acy
mnich 387 monk
na-|pędzać 11 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 11 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 4 load, burden <obciążyć ~NOM:vn
Kazachstan 105 Kazakhstan
Mickiewicz 99 (Adam) Mickiewicz, the national poet
Tarnów 303 Tarnów (a city)
plama 5 stain, spot
gołąb 521 pigeon, dove
benzyna 5 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 130 mosquito
brzm|-ienie 4 sound, tone; wording <brzmieć ~NOM:vn
za-|ufać 365 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
car 118 tsar
na-|lot 9 air raid, (police) raid; coating <lot
korekta 21 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
za-|jś|-cie 45 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 457 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 94 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 325 needle
Pakistan 105 Pakistan
zjadać 11 to eat, to eat up <zjeść =zjeść
dozwol|-ony 31 allowed, permitted <dozwolić ~PART:ny
za-|palić 56 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <palić =zapalać #starting|burn
za-|chwyc|-ony 31 delighted, thrilled <zachwycić ~PART:ny
dąż|-enie 4 striving, pursuit <dążyć ~NOM:vn
wampir 1149 vampire
rob|-ot|-nicz|-y 18 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 72 rent
do-|gadać 37 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 49 archbishop <biskup
sufit 9 ceiling
obojętny 6 indifferent; neutral
kompania 2 company (of soldiers or friends)
witamina 5 vitamin
s-|przeciw|-iać 19 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf #||keep …ing
o-|mijać 11 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 120 extension, expansion, development <rozbudować #||(noun)
bestia 2 beast, monster
szerz|-yć 100 to spread, to propagate; (się) to spread (of a disease, a rumour) <szeroki ~VRB:ić
rozmaity 134 various, all sorts of
dam|-ski 7 women’s, ladies’ <dama ~ADJ:ski
frytka 1 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 4 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
unikalny 0 unique
w-|puścić 107 to let in, to admit <puścić =wpuszczać #in
Sopot 211 Sopot (a seaside resort in Poland)
amator 25 amateur; lover, fan (of something)
elektronika 24 electronics
frajer 25 sucker, mug (someone gullible)
Albert 204 a man’s name
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
represja 2 repression, reprisal
kul|-ka 1 small ball, bullet <kula ~DIM:fn
po-|chować 37 to bury; to hide away <chować =chować #done
świec|-a 26 candle <świecić
detal 69 detail; retail
balon 3 balloon, hot-air balloon
rejestr|-ować 12 to register, to record; (się) to register, to sign up <rejestr =zarejestrować ~VRB:ować
marihuana 5 marijuana, cannabis
po-|służ|-yć 354 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 4 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 11 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
ob-|licz|-enie 4 calculation <obliczyć ~NOM:vn
Floryda 366 Florida
wy-|nalaz|-ek 29 invention <wynaleźć ~NOM:ek
po-|liczyć 15 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 99 a man’s name
ob-|win|-iać 11 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf #||keep …ing
nacjonalizm 3 nationalism
u-|ży|-tk|-owa|-nie 4 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 3 mess, disorder
Tajlandia 40 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 650 pale
bańka 640 bubble; (informal) a million
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
inter-|akcj|-a 2 interaction <akcja #between
len|-iwy 43 lazy <leń #|(adjective)
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 65 podium, platform
szum 3 noise, hum; hype
dyplomacja 2 diplomacy
po-|siad|-acz 32 owner, holder <posiadać ~SFX:agent
rejon|-owy 0 district, local <rejon ~ADJ:owy
Asia 248 a woman’s name (short for Joanna)
granat 9 grenade; navy blue; pomegranate
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 34 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 5 a woman’s name
Teresa 5 a woman’s name
wice-|minister 315 deputy minister <minister #deputy
arka 1 ark (as in Noah’s ark)
argentyń|-ski 7 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 96 clothing (formal) <odziać #|dress|(noun)
pącz|-ek 20 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 135 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 7 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 44 to condemn =potępiać
narząd 35 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 2 faction, group (within a party)
tenis 191 tennis
przysługiwać 580 to be due (to), to be someone’s right
o-|grodz|-enie 4 fence <ogrodzić ~NOM:vn
sałat|-ka 1 salad <sałata ~DIM:fn
bluz|-ka 1 blouse, top <bluza ~DIM:fn
ewaku|-acja 2 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
pęknąć 346 to burst, to crack, to split =pękać
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 1 female cat <kot ~SFX:fem
orzech 210 nut
kompromis 3 compromise
biznesmen 49 businessman <biznes
s-|chron|-ienie 4 shelter, refuge <schronić ~NOM:vn
z-|nudz|-ić 61 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 5 diagnosis
ucz|-en|-nica 26 pupil, student (a girl) <uczeń #||woman
ogród|-ek 20 small garden; beer garden <ogród ~DIM:m
Wiedeń 1169 Vienna
kaplica 26 chapel
ze-|jś|-cie 45 descent, way down <zejść ~NOM:vn
prześladować 12 to persecute, to harass, to haunt
dzwon|-ek 20 bell, doorbell; ring <dzwon ~DIM:m
czepiać 23 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 4 farewell <pożegnać ~NOM:vn
odra 277 measles; (Odra) the river Oder
bi|-ty 59 whipped (cream); full (hours) <bić ~PART:ny
partner|-ka 1 partner (a woman) <partner ~SFX:fem
płot 9 fence
resort 9 ministry, government department
wz-|budzić 61 to arouse, to inspire, to cause <budzić =wzbudzać #up
zapobiegać 19 to prevent <zapobiec =zapobiec
Sydney 139 Sydney
gęsty 127 dense, thick (of soup, fog or hair)
pompa 5 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 11 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
komunia 2 communion (in church)
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
z-|walniać 11 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 68 ram; (informal) idiot
kark 13 back of the neck, nape
wy-|przedz|-ić 61 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 15 to cure, to heal; (się) to get well, to be cured (of: z) <leczyć =leczyć ~ASP:pf
syryj|-ski 7 Syrian <Syria ~ADJ:ski
prorok 16 prophet
emigr|-ant 34 emigrant <emigrować #|one who
demokrat|-a 92 democrat <demokracja
prze-|mieszcz|-ać 11 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf #||keep …ing
szał 48 frenzy, rage, craze
modyfik|-acja 2 modification <modyfikować ~INTL:cja
gonić 284 to chase, to run after
orbita 21 orbit
Mazury 95 Masuria (the lake region)
miedź 413 copper
browar 376 brewery; (slang) beer
katar 30 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 11 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 2 reduction, cut <redukować ~INTL:cja
Krym 105 Crimea
za-|miesz|-ki 138 riots <zamieszać #all over|mix
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
drink 52 (alcoholic) drink, cocktail
smog 13 smog
szmata 21 rag, cloth
Aleksandra 277 a first name
po-|cał|-ować 91 to kiss; (się) to kiss (each other) <całować =całować ~ASP:pf
durny 6 (informal) stupid, dumb
cząst|-ka 1 particle, small part <część ~DIM:fn
saga 64 saga
garnitur 30 suit (for a man)
kiełbasa 5 sausage
płód 93 foetus
kurcz 82 cramp
prefer|-encja 2 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 105 Amsterdam
pust|-ka 1 emptiness, void <pusty #|thing
rektor 25 rector, vice-chancellor (of a university)
s-|palać 11 to burn, to burn up (fuel, calories); (się) to burn up <spalić =spalić ~ASP:ipf #down|burn
kasyno 14 casino
pretensja 2 grievance, resentment; claim
bilans 181 balance, balance sheet; overall result
jelito 148 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
Grek 16 Greek (a man) <Grecja
nagrodzić 243 to reward, give a prize to =nagradzać
zazdros|-ny 192 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 68 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
prze-|kształc|-ić 74 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <kształt =przekształcać #over again||(verb)
małżonek 81 husband, spouse (formal)
Maroko 371 Morocco
słuch 89 hearing; ear (for music) <słuchać
win|-ić 1172 to blame <wina #|(verb)
wy-|marzyć 123 to dream of, to dream up <marzyć #out
wy-|głos|-ić 124 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 2 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 35 episode, incident; bit part
Igor 118 a man’s name
za-|decydować 276 to decide, to determine <decydować =decydować #done
proporcja 2 proportion, ratio
infekcja 2 infection
fortuna 5 fortune
szef|-owa 152 boss (a woman) <szef ~SFX:fem
grzeczny 6 polite, well-behaved
ham|-ulec 265 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 5 curtain, screen, cover <zasłonić
pył 48 dust, powder
małżeń|-ski 7 marital, marriage <małżeństwo ~ADJ:ski
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
wałęsać 78 (się) to roam about, to loiter (informal)
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
guzik 17 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 40 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 17 sensor, detector <czuć ~SFX:nik
żon|-aty 59 married (of a man) <żona ~ADJ:aty #wife|having …
fascyn|-ujący 18 fascinating <fascynować ~PART:acy
bagno 280 swamp, marsh; mess
od-|palić 56 to start (an engine); to fire, to launch <palić =odpalać #off|fire
komuna 5 communist regime (informal); commune
socjalizm 3 socialism
rdzeń 154 core; (spinal) cord; root (of a word)
rejs 3 cruise, voyage; (scheduled) flight
manewr 30 manoeuvre
pirat 34 pirate
wice-|prezes 49 vice-president, deputy chairman <prezes #deputy
osob|-nik 372 individual, specimen <osobny ~SFX:nik
pokrój 974 kind, sort, ilk (of person)
wierzch 89 top, upper side
klauzula 86 clause (in a contract)
lipa 5 lime tree; (slang) fake, dud
retoryka 24 rhetoric
menu 51 menu
kopa 5 heap, pile; sixty (an old measure)
po-|gotowi|-e 79 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 5 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 4 influence, interaction <oddziaływać ~NOM:vn
zderz|-enie 4 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 4 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 39 cooperative, housing cooperative
sługa 1057 servant
zgad|-ywać 174 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 5 curse <kląć
zapobiega|-nie 4 prevention <zapobiegać ~NOM:vn
lokat|-a 21 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 14 painting (the art) <malarz ~SFX:stwo
piosen|-k|-arz 32 singer <piosenka ~SFX:arz
domin|-acja 2 domination, dominance <dominować ~INTL:cja
Walia 40 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
czterdzieści 492 forty
z-|marn|-ować 10 to waste, to squander; (się) to go to waste <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 2 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
procesor 42 processor (in a computer)
niniejszy 166 this, the present (in documents)
od-|zywać 23 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
wytyczna 226 guideline
irytować 133 to irritate; (się) to get annoyed =zirytować
obiekt|-ywny 6 objective <obiekt ~INTL:alny
za-|walić 56 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 15 to entrust <wierzyć =powierzać #over
przy-|rost 85 increase, growth <przyrosnąć ~NOM:zero
moduł 48 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
beczka 1 barrel, cask
kabaret 9 cabaret, comedy show
po-|kochać 37 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 2 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
gar 42 big pot; (gary, informal) the washing-up <garnek
szczep|-ienie 4 vaccination <szczepić ~NOM:vn
kanadyj|-ski 7 Canadian <Kanada ~ADJ:ski
fort 9 fort
deficyt 9 deficit, shortage
strzec 1076 to guard, to protect; (się) to beware (of)
ląd|-ować 46 to land <ląd =wylądować ~VRB:ować
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 15 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 4 order, ordinance <zarządzić ~NOM:vn
Indonezja 40 Indonesia
pieprz 82 pepper (the spice)
ekologia 2 ecology, environmentalism
ob-|niżać 11 to lower, reduce; (się) to fall, to go down <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 16 predecessor <poprzedni ~SFX:nik
Georgia 40 Georgia (the US state)
koza 285 goat
Boston 105 Boston
z-|mieścić 586 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 208 nucleus, core; testicle
u-|przedz|-enie 4 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 45 consumption <spożyć ~NOM:vn
Justyna 5 a woman’s name
hejt 9 online hate, abuse
palma 5 palm tree
słowiań|-ski 7 Slavic, Slavonic <Słowianin ~ADJ:ski
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
o-|grzewa|-nie 4 heating <ogrzewać ~NOM:vn
Wiktoria 2 a woman’s name
jazz 3 jazz
wariat 34 madman, lunatic
po-|stanawiać 77 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 489 Spaniard <Hiszpania
Pacyfik 230 the Pacific
import 9 import, imports
uniwersyte|-cki 7 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 14 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 2 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 2 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 284 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 7 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 1 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 36 socialist <socjalizm ~INTL:ista #social
ignorancja 2 ignorance
rów 487 ditch
ekstra-|klas|-a 5 top division, premier league (in sport) <klasa #extra
zmaga|-nie 4 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 19 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 33 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 130 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 11 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 6 cool, chilly <chłód ~ADJ:ny
po-|jeb|-any 0 crazy, sick (vulgar) <pojebać ~PART:ny
patron 49 patron, patron saint
przyzwoity 134 decent, respectable
wy-|tworzyć 268 to produce, to make, to generate <tworzyć =wytwarzać #out
burdel 69 brothel (vulgar); a complete mess (vulgar)
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 36 atheist <ateizm ~INTL:ista
nędza 26 poverty, misery
po-|szkod|-owany 0 injured, harmed; (the) victim <szkoda #(faded)|harm|…-ed
od-|now|-ić 190 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
buda 33 shed, kennel; (informal) school
wy-|pad 35 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
jury 51 jury (of a contest)
aukcja 2 auction
błękit|-ny 6 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 40 Macedonia
płomień 154 flame
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 4 explanation <wytłumaczyć ~NOM:vn
koncentrować 155 to focus; (się) to concentrate (on: na) =skoncentrować
Abraham 58 Abraham (in the Bible); a man’s name
Filipiny 95 the Philippines
wrak 13 wreck
pół|finał 48 semi-final <finał ~CMP:compound #half|final
nie-|podleg|-ły 50 independent, sovereign <podległy ~ADJ:neg
koncert|-owy 0 concert- <koncert ~ADJ:owy
reżyser|-ia 2 directing, direction (of a film) <reżyser #|(noun)
s-|pód 93 bottom, underside <pod #from|under
cover 30 cover (version of a song)
po-|żądać 38 to desire, to lust after, to covet <żądać #(faded)
tępy 43 blunt; dull; dim, stupid
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 496 demo (recording or version)
konsult|-ant 34 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 50 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
w-|cisnąć 186 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 6 susceptible, prone (to: na)
impon|-ujący 18 impressive <imponować ~PART:acy
z-|u-|ży|-cie 45 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
szczątki 429 remains, wreckage
u-|rządz|-ić 61 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <rządzić =urządzać #into shape|order|(verb)
ochot|-nik 16 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
w-|kurw|-ić 621 to piss off, to make furious (vulgar) <kurwa =wkurwiać #into||(verb)
jedenaście 216 eleven
Danka 1 a woman’s name (short for Danuta)
na-|stęp|-stwo 14 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 190 to resume, to renew <nowy =wznawiać ~VRB:ić #up
pieróg 954 filled dumpling (as in pierogi)
Bartosz 99 a man’s name
grup|-ka 1 small group <grupa ~DIM:fn
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
porcja 2 portion, helping
rap 3 rap (music)
lot|-ni|-ctwo 14 aviation; air force <lotnik ~SFX:stwo
bułka 1 bread roll
po-|gard|-a 33 contempt, scorn <pogardzić ~NOM:zero
gładki 193 smooth, even; plain (unpatterned)
patologia 2 pathology; (social) dysfunction
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
skutk|-ować 133 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 5 directive
prosz|-ek 29 powder <proch ~DIM:m
rozproszyć 15 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter =rozpraszać
trop 3 trail, track; clue, lead
diecezja 2 diocese
cesar|-ski 7 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 4 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 95 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 4 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 7 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 216 fifteen
prze-|wóz 198 transport, carriage <przewieźć ~NOM:zero
dzwon 3 bell (big)
doświadcz|-ony 502 experienced <doświadczyć ~PART:ny
Tatry 95 the Tatra Mountains, the Tatras
szkic 72 sketch, draft, outline
po-|sprzątać 37 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 27 invoice; texture
glina 5 clay; cop (slang)
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus; (się) to concentrate (on: na) <koncentrować =koncentrować ~ASP:pf
doktryna 5 doctrine
s-|prawdz|-ian 3 (school) test, check <sprawdzić
odwiedz|-iny 95 visit, visiting <odwiedzić #|(noun)
klikać 23 to click =kliknąć
mocz 82 urine
roz-|czar|-owa|-nie 4 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 36 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 113 plane, surface; level <płaski
białorus|-ki 7 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 44 to marry, to wed <ślub =poślubiać #done||(verb)
baron 641 baron
hall 69 hall, lobby
pielgrzym|-ka 1 pilgrimage <pielgrzym #|(activity)
chudy 383 thin; lean, low-fat
Konrad 207 a man’s name
getto 148 ghetto
sowa 120 owl
Gorzów 303 Gorzów (a city)
kusić 297 to tempt =skusić
lektor 25 voice-over reader; language teacher
po-|malować 10 to paint; (się) to put on make-up <malować =malować #done
żółw 339 tortoise, turtle
piramida 33 pyramid
prze-|woź|-nik 16 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 4 indication <wskazać ~NOM:vn
prze-|dłuż|-yć 15 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <długi =przedłużać ~VRB:ić #past
gośc|-in|-ny 6 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
po-|zwać 160 to sue, to take to court <zwać =pozywać #done
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 4 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 3 admiration <podziwiać ~NOM:zero
cech|-ować 46 to characterise, to mark; (się) to be marked, to be characterised (by: INS) <cecha ~VRB:ować
powol|-ny 6 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 56 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <palić =wypalać #|burn
gór|-ka 1 hill, hump <góra ~DIM:fn
wid|-n|-ieć 335 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 14 vocabulary <słowo ~SFX:stwo
trybuna 5 stand, platform
okrąg 534 circle (the line)
Singapur 247 Singapore
ziomek 296 mate, buddy (informal)
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 3 coat of arms
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
deser 30 dessert
wędr|-ówka 1 hike, trek, wandering <wędrować #|(activity)
przy-|witać 37 to welcome, to greet; (się) to say hello (to: z) <witać =witać #arriving
słup 71 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
bon 3 voucher
premia 2 bonus (extra pay)
higiena 5 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
golf 68 golf
jacht 9 yacht
zastęp|-czy 18 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 14 membership <członek ~SFX:stwo
po-|żegn|-ać 37 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
sweter 213 jumper, sweater
fajka 1 pipe (for smoking); (informal) cigarette
placek 20 flat cake, pancake
odporny 6 resistant, immune (to: na)
rozpowszechnić 41 to spread, to popularise, to distribute <powszechny =rozpowszechniać
kurczyć 142 to shrink something; (się) to shrink =skurczyć
rur|-ka 1 thin pipe, tube; straw <rura ~DIM:fn
statut 9 charter, articles of association
u-|praw|-n|-ić 41 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
pastor 460 pastor, minister (of a church)
kozak 17 boot (high)
spam 3 spam (junk email)
Szkocja 40 Scotland
u-|nie-|moż|-liw|-iać 19 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 2 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 2 consumption <konsumować ~INTL:cja
patriarcha 336 patriarch
Armenia 40 Armenia
s-|kojarz|-enie 4 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 89 dust; gunpowder
zagłębie 79 coalfield, mining region, basin
ojcz|-ysty 88 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 4 food, nourishment <żywić ~NOM:vn #(faded)
hak 17 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
gówni|-any 0 shitty, crap (vulgar) <gówno #|(adjective)
motyl 302 butterfly
za-|sił|-ek 29 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 343 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 83 shortage, deficiency
za-|gub|-ić 44 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
w-|liczać 38 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 191 drone
dyktator 25 dictator
szachy 87 chess
dusić 297 to strangle; to stew; (się) to choke =udusić
o-|świetl|-enie 4 lighting <oświetlić ~NOM:vn
indeks 3 index; student’s record book
drut 249 wire; knitting needle
pełn|-ia 39 fullness; full moon <pełny #full|(noun)
mazur|-ski 7 of Masuria (the lake region) <Mazury ~ADJ:ski
przy-|spieszyć 15 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
zbrodn|-iarz 32 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 1 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 204 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 45 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
rozpacz 96 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 3 pile, heap, stack
hipoteza 5 hypothesis
interpretować 12 to interpret =zinterpretować
skłonić 117 to induce, to prompt, to persuade; (się) to bow (to: DAT) =skłaniać
bagaż 82 luggage, baggage
nie-|wol|-ni|-ctwo 14 slavery <niewolnik ~SFX:stwo
wuj 111 uncle
tecz|-ka 1 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 6 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 30 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 6 expensive, costly <koszt ~ADJ:ny
komp 68 computer (informal) <komputer
sporządzić 61 to draw up, to prepare, to make =sporządzać
pluć 960 to spit =plunąć
legion 3 legion
za-|bez-|piecz|-ać 11 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <zabezpieczyć =zabezpieczyć ~ASP:ipf #|||keep …ing
komin 71 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 268 to recreate, to restore; to play back <tworzyć =odtwarzać #back
o-|burz|-yć 15 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
gigant 748 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 251 member (a woman) <członek ~SFX:fem
wice-|prezydent 34 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
gier|-ka 1 (little) game <gra ~DIM:fn
za-|żądać 365 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 15 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 72 lunch
spowiedź 239 confession (in church) <spowiadać
wiać 1165 to blow (of the wind) =powiać
polować 155 to hunt (for: na) =upolować
apel|-ować 278 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 43 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 52 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
w-|nios|-k|-ować 155 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
słup|-ek 20 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliw|-iać 11 to justify, to excuse; (się) to make excuses, to justify oneself <usprawiedliwić =usprawiedliwić ~ASP:ipf #||keep …ing
wid|-ownia 39 audience; auditorium <widz ~SFX:place
po-|bór 83 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 2 division (of an army)
guz 182 bump, lump, tumour
roz-|pad 35 break-up, disintegration, decay <rozpaść ~NOM:zero
remis 3 draw, tie (in sport)
Szwed 613 Swede <Szwecja
za-|dłuż|-enie 4 debt <zadłużyć ~NOM:vn
delta 21 delta (river mouth or Greek letter)
rumuń|-ski 7 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 2 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 2 immigration <imigrować ~INTL:cja
s-|krzywdzić 61 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 31 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 3 rubble, debris
komunikować 46 to communicate, to announce; (się) to communicate (with: z) =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
sms 1059 text message
Bośnia 475 Bosnia
gener|-ator 42 generator <generować #|thing that
wulkan 3 volcano
majtki 138 knickers, underpants
banknot 9 banknote
impuls 3 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
zlecić 74 to commission, to assign, to order (work) =zlecać
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
supermarket 9 supermarket
tweet|-ować 104 to tweet <tweet =zatweetować ~VRB:ować
za-|skak|-iwać 135 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
Rom 58 Rom (one of the Roma)
szkol|-ić 1096 to train, to instruct <szkoła =wyszkolić #|(verb)
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 732 (rude) old man; beggar; grandfather
chwil|-ka 1 a moment, a second <chwila ~DIM:fn
hierarchia 2 hierarchy
Teksas 105 Texas
skocz|-ek 81 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 155 to compete (with: z) <rywal ~VRB:ować
machać 19 to wave =machnąć
odsłonić 347 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
atom 3 atom
w-|pływ|-owy 43 influential <wpływ ~ADJ:owy
odzwierciedlać 11 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
tarnow|-ski 7 of Tarnów <Tarnów ~ADJ:ski
minus 3 minus; drawback
krat|-ka 1 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 6 ruthless; absolute <względny ~ADJ:neg
prom 3 ferry; (space) shuttle
błona 5 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 6 open, public, not secret
wy-|cin|-ka 1 felling (of trees) <wyciąć ~PFX:wy #out|cut|(noun)
cera 27 complexion, skin (of the face)
pod-|palić 56 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 146 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 2 trilogy
pszczoła 357 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 21 instalment
szyć 240 to sew =uszyć
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 27 prefecture
sam|-o-|bój|-czy 18 suicidal, suicide <samobójca #|||(adjective)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 6 risky <ryzyko ~ADJ:ny
star|-ost|-a 1069 district governor; class representative <stary #|-ness
swo|-isty 88 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 2 (electoral) law, (tax) code
przysięg|-a 595 oath <przysięgać
gorzki 7 bitter
londyń|-ski 7 London, of London <Londyn ~ADJ:ski
zakon|-nic|-a 26 nun <zakonnik
sedno 14 heart (of the matter), crux, essence
brew 665 eyebrow
gacie 221 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 3 clip, music video
z-|męcz|-enie 4 tiredness <zmęczyć ~NOM:vn
tanc|-erz 32 dancer <taniec ~SFX:arz
hormon 3 hormone
śród-|mieści|-e 45 city centre <miasto #in the middle of
rzeź 413 slaughter, massacre
szwajcar|-ski 7 Swiss <Szwajcaria ~ADJ:ski
latarnia 39 street lamp, lantern; lighthouse
taras 3 terrace
gwardia 2 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
szambo 14 cesspit, septic tank
pułk 13 regiment
za-|łatw|-iać 11 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <załatwić =załatwić ~ASP:ipf #||keep …ing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 21 steelworks
wykroczenie 4 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 64 a woman’s name
ekscytować 137 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 4 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 416 to bloom, flower; to flourish =zakwitnąć
dziw|-o 14 wonder, marvel; (o dziwo) strangely enough <dziw
Madagaskar 247 Madagascar
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
obe-|jś|-cie 45 way round, workaround <obejść ~NOM:vn
batalion 3 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 7 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 230 the Baltic (Sea)
Oskar 118 a man’s name
kurator 25 guardian, probation officer; curator
przy-|tulić 56 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <tulić =przytulać #close
fenomen 3 phenomenon, marvel
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
profesjonal|-ista 36 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 4 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 7 a certain, one (before a name) <jaki #some
rzetelny 6 reliable, conscientious, honest
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 83 selection, choice <dobrać ~NOM:zero
na-|ciskać 11 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 3 design (of objects, interiors)
troszcz|-yć 142 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 165 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 4 extension <przedłużyć ~NOM:vn
radar 30 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
koch|-an|-ek 81 lover (a man) <kochać #love|…-ed|one who
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 4 supplement, addition <uzupełnić ~NOM:vn
koc 215 blanket
siedl|-isko 66 habitat, homestead ~SFX:isko #settle
Oświęcim 355 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 36 activist <aktywny ~INTL:ista
głow|-ica 26 warhead; head (of a machine) <głowa #|thing
na-|rażać 11 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <narazić =narazić ~ASP:ipf #|strike
sztywny 6 stiff, rigid
ob-|raź|-liwy 43 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 1062 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
komfort 9 comfort
cofać 19 to move back, to reverse; (się) to step back =cofnąć
kombinować 63 to scheme, to wangle; to combine =skombinować
nadzor|-czy 18 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 11 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 407 zombie
zdobić 1237 to decorate, to adorn =ozdobić
zaraz|-a 5 plague, pestilence, epidemic <zarazić
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 15 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 2 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 14 mining <górnik ~SFX:stwo
tango 66 tango
krzywy 0 crooked
doświadczać 11 to experience, to undergo <doświadczyć =doświadczyć
biodro 208 hip
sztandar 30 banner, flag
faworyt 34 favourite
parodia 2 parody
s-|kraść 604 to steal <kraść =kraść #off
za-|oszczędzić 61 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 6 dynamic <dynamika ~INTL:yczny
pula 86 pool, pot (of money, prizes)
los|-owy 0 random, chance <los ~ADJ:owy #chance
tablicz|-ka 1 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 18 caring, protective; welfare (state) <opiekun #|one who|(adjective)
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
mag 184 sorcerer, wizard
Damian 58 a man’s name
celebryta 92 celebrity
sens|-owny 6 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
klasyka 24 the classics
boks 3 boxing; stall, cubicle
magister 855 holder of a master’s degree
po-|ciągać 11 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 56 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 55 Saturday <sobota #|(adjective)
wspól|-nik 16 business partner; accomplice <wspólny ~SFX:nik
kaliber 322 calibre
ryb|-ka 1 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
wahać 19 (się) to hesitate; to vary, to fluctuate =zawahać
czerń 125 black, blackness <czarny
wał 48 embankment; shaft
Borys 58 a man’s name
kończ|-yna 5 limb <koniec #|(noun)
adopc|-ja 2 adoption <adoptować #|(noun)
dylemat 9 dilemma
gryźć 765 to bite, to chew; (się) to clash (colours) =ugryźć
ze-|rwa|-nie 4 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 17 meter, counter; numerator <liczyć ~SFX:nik
po-|leg|-ły 50 fallen, killed in action <polec ~PART:ly #done|lie|that has …
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzen|-iać 11 to spread; (się) to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf #||keep …ing
kilo 51 kilo <kilogram
troje 333 three (children, or a mixed group)
prymitywny 6 primitive, crude
koktajl 69 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 146 to worry, to alarm; (się) to get worried <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 4 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 21 punchline, point (of a story)
po-|szanowa|-nie 4 respect <szanować ~NOM:vn #done
Mińsk 197 Minsk
święc|-ić 305 to bless; to celebrate; (się) to be brewing (co się święci: what is going on) <święty =poświęcić ~VRB:ić
kukurydza 188 maize, sweetcorn
za-|sil|-ać 11 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf #||keep …ing
za-|kłóc|-enie 4 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 324 beetroot; (insulting) yokel, lout
kanclerz 32 chancellor
talk 13 talc, talcum powder
równa|-nie 4 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 25 hairdresser, barber
monopol 69 monopoly
Panama 106 Panama
nadzor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 206 hunter
zachwycać 116 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 4 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 757 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 19 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 14 poverty <ubogi ~SFX:stwo
ostrz|-e 101 blade <ostry
Murzyn 49 black man (an old word, now felt to be offensive)
wy-|przedz|-ać 11 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf #||keep …ing
wydaw|-niczy 18 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 342 pearl
lubuski 7 of the Lubusz region (in the west)
fanatyk 16 fanatic
czosnek 29 garlic
maść 8 ointment
szczęka 24 jaw
Paulina 5 a woman’s name
autentyczny 6 authentic, genuine
Kreml 408 the Kremlin
szata 21 robe, garment
operować 12 to operate (on) =zoperować
dojrzeć 165 to ripen, to mature; to catch sight of =dojrzewać
gapić 292 (się) to stare, to gape (at: na)
buzia 39 (affectionate) face, mouth; kiss
odsłon|-a 5 new version; page view; scene (of a play) <odsłonić
pseudo 51 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 7 gay <gej ~ADJ:ski
drzeć 506 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 16 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 341 Zabrze (a city in Silesia)
subtelny 6 subtle, delicate
rozważa|-nie 4 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 38 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 1 carrot <marchew ~DIM:fn
wy-|czu|-cie 45 feel, sense, tact <wyczuć ~NOM:vn
turbo 51 turbo, turbocharger
idol 84 idol
po-|patrzyć 73 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
norwe|-ski 7 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 21 cassette, tape
gramatyka 24 grammar
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
klub|-owy 0 club <klub ~ADJ:owy
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
nie-|let|-ni 55 underage <lato #|year|(adjective)
menadżer 118 manager
blondyn|-ka 1 blonde, fair-haired woman <blondyn ~SFX:fem
po-|średni 55 indirect; intermediate <średni #(faded)|middle
nuta 21 note (in music); hint, touch
oliwa 5 olive oil
żenujący 18 embarrassing
symbol|-izować 256 to symbolise <symbol ~VRB:ować
studnia 39 well (for water)
biel|-ić 472 to whiten, to whitewash <biały ~VRB:ić
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
pot 9 sweat
nad-|miar 30 excess, surplus <miara #over
koryto 148 trough; riverbed
po-|dróż|-nik 16 traveller, explorer <podróż ~SFX:nik
na-|ucz|-ać 11 to teach (formal) <nauczyć =nauczyć ~ASP:ipf #||keep …ing
pomoc|-nicz|-y 18 auxiliary, ancillary <pomocnik
systemat|-yczny 6 systematic, regular <system ~INTL:yczny
łyżka 1 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 7 victorious, winning <zwycięzca ~ADJ:ski
łąka 24 meadow
szereg|-owy 0 terraced (dom szeregowy); ordinary, rank-and-file; (as a noun) private (soldier) <szereg ~ADJ:owy
dog 52 Great Dane
nieograniczony 31 unlimited <ograniczyć
żałoba 232 mourning
mis|-ka 1 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 488 a sweet, a piece of candy <cukier ~DIM:m
od-|różn|-iać 19 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf #||keep …ing
blacha 131 sheet metal; baking tray
wy-|chow|-awczy 18 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
Nepal 161 Nepal
pigułka 1 pill
perfekc|-yjny 6 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 1 fan (a woman) <fan ~SFX:fem
spektrum 65 spectrum
o-|zdob|-ny 6 decorative, ornamental <ozdoba ~ADJ:ny
Liban 105 Lebanon
truć 240 to poison =otruć
przy-|kryw|-ka 1 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 4 hesitation; fluctuation <wahać ~NOM:vn
paragraf 3 section, paragraph (of a law)
od-|liczać 11 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 2 bond (in finance)
skarpet|-ka 1 sock <skarpeta ~DIM:fn
ob-|rób|-ka 1 processing, treatment <obrobić ~NOM:ek #all around|do
cham 480 boor, lout
alfabet 9 alphabet
elewacja 2 façade
belka 1 beam (of wood)
pospolity 134 common, ordinary
biżuteria 2 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 9 doctorate, PhD <doktor #|(noun)
dynamika 24 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 543 grain, cereals
wdowa 120 widow
ring 13 boxing ring
kreska 1 line, dash, stroke
autonomia 2 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
pasożyt 183 parasite
brud 35 dirt
zwierz|-ak 52 animal, pet <zwierzę #|(informal)
robak 52 worm, bug
samiec 414 male (of an animal) <sam
pal|-ny 0 flammable, combustible; (broń palna) a firearm <palić ~ADJ:alny
s-|pierdolić 56 to screw up, to wreck (vulgar); to run off (vulgar) <pierdolić =spierdalać #done
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
przy-|mus 3 compulsion <przymusić ~NOM:zero #to|have to
od-|cień 154 shade, hue <cień #off
praktyk|-ować 12 to practise <praktyka #practice|(verb)
tonąć 516 to drown; to sink (of a ship: zatonąć) =utonąć
pancer|-ny 0 armoured <pancerz ~ADJ:ny
upamiętniać 19 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive; rival <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 18 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
wy-|kończ|-yć 15 to finish off; to wear out <kończyć =wykańczać #to the end
o-|pas|-ka 1 band (round the head or the arm); (opaska uciskowa) tourniquet <pas ~NOM:ek #around|belt|thing
prze-|j|-ęty 59 excited, moved, worried <przejąć ~PART:ny #through|take
narta 21 ski
nasto|let|-ni 55 teenage ~CMP:compound #-teen|year
stadium 65 stage (of an illness, a project)
o-|pracow|-ywać 94 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
prze-|mow|-a 120 speech, address <przemówić #through|speak
okupować 12 to occupy
menedżer 118 manager
naleśnik 173 pancake, crêpe
pała 126 truncheon; F, the lowest mark (informal)
lawa 5 lava
w-|ciskać 11 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
u-|zupełn|-ić 41 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
mąka 24 flour
elf 401 elf
s-|formuł|-owa|-nie 4 wording, phrase <sformułować ~NOM:vn
Wielkopolska 171 Greater Poland (the region around Poznań)
kontakt|-ować 46 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
erotyczny 0 erotic
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
włókno 280 fibre
s-|późn|-ić 41 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
wilgot|-ny 6 damp, moist <wilgoć ~ADJ:ny
zupełny 6 complete, total
wy-|po-|wiedz|-enie 4 notice (ending a contract) <wypowiedzieć ~NOM:vn
gruz|-iński 7 Georgian <Gruzja ~ADJ:ski
kosz|-yk 17 basket <kosz ~DIM:m
panorama 5 panorama, skyline
Kopernik 184 Copernicus
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
Monachium 139 Munich
cząst|-eczka 1 molecule <cząstka ~DIM:fn
entuzjazm 3 enthusiasm
u-|czc|-iw|-ość 8 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 6 useful <pożytek ~ADJ:ny
gwałc|-iciel 84 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 8 uncertainty <niepewny ~SFX:osc
zmagać 19 (się) to struggle, to grapple (with: z)
kub|-ański 7 Cuban <Kuba ~ADJ:ski #Cuba
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 4 counteraction <przeciwdziałać ~NOM:vn
ława 5 bench; coffee table
na-|po|-ić 555 to give a drink to, to water (animals) <poić =poić #full
milicja 2 militia; police (in communist Poland)
akustyczny 0 acoustic
poprzedzać 11 to precede, to come before <poprzedzić =poprzedzić
pierścion|-ek 20 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 4 surprise, astonishment <zdziwić ~NOM:vn
Budda 377 Buddha
bas 3 bass (a voice, a guitar)
mobiliz|-acja 2 mobilisation <mobilizować ~INTL:cja
walnąć 90 to hit, to bang, to whack <walić =walić
o-|ciepl|-enie 4 warming; insulation <ocieplić ~NOM:vn
po-|strzel|-ić 56 to shoot and wound <strzelić #(faded)|shoot|(verb)
biuletyn 3 bulletin, newsletter
matma 5 maths (school slang) <matematyka
zainicjować 10 to initiate =inicjować
koordyn|-ator 25 coordinator <koordynować #|one who
łow|-ca 47 hunter <łowić ~SFX:agent
portugal|-ski 7 Portuguese <Portugalia ~ADJ:ski
animować 75 to animate
fach|-owiec 108 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 21 envelope
szpieg 164 spy
s-|tocz|-nia 39 shipyard <toczyć ~SFX:place #down|roll
trening|-owy 0 training <trening ~ADJ:owy
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
prze-|wozić 592 to transport <wozić =przewieźć #across
roz-|głos 3 publicity, fame <rozgłosić #outwards
warga 64 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
sensacja 2 sensation
prac|-ownicz|-y 18 workers’, staff- <pracownik #|the … one
do-|tyk 13 touch <dotykać #as far as|touch
pluton 3 platoon; Pluto; plutonium
klon 804 maple (klonu); clone (klona)
u-|kształt|-ować 10 to shape, form; (się) to take shape, to form <kształtować =kształtować ~ASP:pf
magister|-ski 7 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 117 to protect (from: przed) <chronić =chronić ~ASP:pf
terminal 141 terminal
zając 1210 hare
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 2 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 11 to make fun of, to ridicule; (się) to make fun, to laugh (at: z) <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 27 row, scene
Tunezja 40 Tunisia
Arizona 106 Arizona
krzywdzić 212 to harm, to hurt, to wrong =skrzywdzić
dedykować 63 to dedicate =zadedykować
sierota 21 orphan
błyszczeć 140 to shine, gleam
głup|-iec 517 fool <głupi #stupid|one who
krata 21 bars, grating; check (pattern)
do-|cel|-owy 0 target, final <cel ~ADJ:owy #to|goal
reaktor 42 reactor
Gabriel|-a 2 a woman’s name <Gabriel
centy-|metr 42 centimetre; tape measure <metr #hundredth
z-|lot 9 rally, gathering <zlecieć ~NOM:zero #together|flight
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 20 nook, quiet corner <kąt ~DIM:m #behind|corner|little
Belgrad 321 Belgrade
nić 412 thread
dzik 52 wild boar <dziki
interfejs 3 interface
kryształ 48 crystal
narzeka|-nie 4 complaining <narzekać ~NOM:vn
u-|biór 83 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 15 to measure out; to aim <mierzyć =wymierzać #out
papie|-ski 7 papal <papież ~ADJ:ski
oszczędzić 61 to save; to spare =oszczędzać
taktycz|-ny 0 tactical <taktyka ~ADJ:ny
s-|płacić 74 to pay off, to repay <płacić =spłacać #down
elegancki 738 elegant, smart
roz-|patrzyć 15 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 198 frost, freezing weather
za-|brzmieć 446 to sound, to ring out <brzmieć =brzmieć #starting
frustr|-acja 2 frustration <frustrować ~INTL:cja
los|-owa|-nie 4 draw (of lots, a lottery) <losować ~NOM:vn #lot
kurz 82 dust
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
mur|-owany 0 brick, stone; dead certain (informal) <murować ~PART:ny #wall
rockowy 0 rock (music)
luksus 3 luxury
selekcja 2 selection
dyplomata 92 diplomat
wygoda 114 comfort, convenience
Angola 40 Angola
mord 35 murder
ob-|rot|-owy 0 revolving <obrót ~ADJ:owy
prze-|sł|-anka 1 premise, indication <przesłać #ahead|send|thing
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
konwój 122 convoy
zamożny 6 wealthy, well-off
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 251 champion, master (woman) <mistrz ~SFX:fem
w-|draż|-ać 11 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf #||keep …ing
zaćm|-ienie 4 eclipse <zaćmić ~NOM:vn
bałty|-cki 7 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 123 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 16 person of the same age, peer <równy #equal|the … one
po-|sel|-ski 7 parliamentary, of a member of parliament <poseł ~ADJ:ski
są-|siad|-ka 1 neighbour (woman) <sąsiad ~SFX:fem
smród 93 stench <śmierdzieć
dydaktyczny 0 teaching, didactic
prze-|jebać 200 to blow, to lose (vulgar); (mieć przejebane) to be in deep trouble (vulgar) <jebać #through
blisk|-ość 8 closeness <bliski ~SFX:osc
jutrz|-ejszy 166 tomorrow’s <jutro #|of …
pudło 115 box; (at shooting) a miss
u-|pamięt|-n|-ić 41 to commemorate <pamiętny =upamiętniać ~VRB:ić #make
tablet 249 tablet (the computer)
faszysta 36 fascist
migrant 34 migrant
ołów|-ek 20 pencil <ołów #|thing
kop|-acz 32 digger; (poor) footballer (contemptuous) <kopać ~SFX:agent
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 5 disgrace, shame
patent 9 patent; (informal) clever trick
socjologia 2 sociology
wy-|kopać 136 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 11 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
nuda 33 boredom; bore (a person)
prze-|wieźć 351 to transport <wieźć =przewozić #across
osiedlić 225 (się) to settle =osiedlać
garnek 20 pot, saucepan
molestować 175 to harass, molest
antybiotyk 13 antibiotic
sztucz|-ka 1 trick <sztuka ~DIM:fn
Wilno 533 Vilnius
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
mal|-eć 335 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 26 womb, uterus
kaloria 2 calorie
w-|kracz|-ać 19 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf #||keep …ing
seks|-ualn|-ość 8 sexuality <seksualny ~SFX:osc
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 388 to fry =usmażyć
kapital|-izm 3 capitalism <kapitał ~INTL:ista
paskudny 6 nasty, ugly
cywiliz|-ować 75 to civilise <cywilizacja ~VRB:ować #civilisation
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 485 (się) to concern, be about (bookish)
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 1 fight, brawl <bić ~NOM:ek
noweliz|-acja 2 amendment (of a law) <nowelizować ~INTL:cja
maszyn|-owy 0 machine <maszyna ~ADJ:owy
ciążyć 485 to weigh (on: na)
Nigeria 40 Nigeria
u-|sprawiedliw|-ienie 4 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 24 chronicle
partner|-stwo 14 partnership <partner ~SFX:stwo
po-|ciesz|-enie 4 consolation <pocieszyć ~NOM:vn
ws-|trząs 3 shock, tremor <wstrząsnąć
prze-|gapić 44 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 4 illusion <łudzić ~NOM:vn #done
harmonia 2 harmony; accordion
ssać 1067 to suck
u-|spokaj|-ać 19 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf #||keep …ing
kwartał 48 quarter (of a year)
irań|-ski 7 Iranian <Iran ~ADJ:ski
ekspansja 2 expansion
o-|żyw|-ić 44 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
rat|-ownik 16 rescuer, lifeguard <ratować ~SFX:nik
republikanin 229 Republican
głoś|-nik 17 loudspeaker <głośny ~SFX:nik
kolczyk 17 earring
drzew|-ko 53 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
za-|braniać 116 to forbid, to ban <zabronić =zabronić ~ASP:ipf
prywatyz|-acja 2 privatisation <prywatyzować ~INTL:cja
irlandz|-ki 7 Irish <Irlandia ~ADJ:ski
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
ogniwo 14 link (of a chain); cell (solar)
zbaw|-ienie 4 salvation <zbawić ~NOM:vn
pierwiast|-ek 20 (chemical) element; root (in mathematics) <pierwszy #first|thing
księż|-na 152 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 2 concentration <koncentrować ~INTL:cja
Karaiby 87 the Caribbean
Toronto 139 Toronto
wydoby|-wać 11 to extract, to get out; to mine; (się) to get out, to come out (of: z) <wydobyć =wydobyć ~ASP:ipf #|keep …ing
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
inter-|aktyw|-ny 0 interactive <aktywny ~ADJ:ny #between|active
potom|-stwo 14 offspring <potomek ~SFX:stwo
sponsor|-ować 12 to sponsor <sponsor ~VRB:ować
hrabia 776 count (nobleman)
truc|-izna 113 poison <truć #|(noun)
roz-|mów|-ca 47 the person one is talking to <rozmowa ~SFX:agent
parter 30 ground floor
po-|ży|-tek 29 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 4 lap <okrążyć ~NOM:vn
widmo 14 spectre, ghost; spectrum
stos|-owny 6 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 5 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
Algieria 40 Algeria
stabiliz|-acja 2 stability, stabilisation <stabilizować ~INTL:cja
motto 148 motto
trans 3 trance
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
żreć 1271 to scoff, to gobble; to eat (of animals) =zeżreć
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
Katalonia 40 Catalonia
siać 1047 to sow, to spread =posiać
płótno 965 canvas, linen
krzew 3 shrub
karton 3 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
laser 42 laser
prze-|wod|-ni 55 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 976 orange (the fruit)
nie-|jasny 162 unclear <jasny ~ADJ:neg #not|clear
jad 35 venom, poison
piorun 71 thunderbolt, lightning
głuchy 403 deaf; dull (of a sound)
limuzyna 5 limousine
Zofia 2 a first name
pornografia 2 pornography
Chopin 58 Chopin
łap|-ówka 1 bribe <łapa
w-|ciel|-ić 56 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
grzbiet 9 back (of an animal); ridge; spine (of a book)
proto-|typ 3 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 5 fabric <tkać #|(noun)
po-|śpiech 89 hurry, haste <pospieszyć #(faded)|hurry
dwieście 730 two hundred
autyzm 3 autism
pod-|karpac|-ki 7 of the Podkarpacie region (in the south-east) ~ADJ:ski #at the foot of|Carpathians
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 2 jungle
Elbląg 197 Elbląg (a city in northern Poland)
wredny 6 mean, nasty (informal)
po-|wiad|-om|-ić 44 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
wy-|lecieć 194 to fly out, take off; to get fired (informal) <lecieć =wylatywać #out
komandor 25 captain (in the navy)
podły 145 mean, vile; foul, wretched
wy-|równ|-ać 37 to level, to even out; to equalise <równać =wyrównywać #to the end
inger|-encja 2 interference, intervention <ingerować ~INTL:cja
tapeta 21 wallpaper
jarać 28 to smoke (informal); (się) to be thrilled (about: INS) (slang)
truskawka 1 strawberry
kapusta 172 cabbage
egzotyczny 6 exotic
patron|-at 9 patronage, auspices <patron #|(noun)
u-|chylić 56 to open a little; to lift, to repeal; (się) to dodge, to evade (od) <chylić =uchylać #away
pianino 14 (upright) piano
zieleń 125 green; greenery <zielony
norm|-aln|-ość 8 normality <normalny ~SFX:osc
prze-|liczyć 15 to count (over); to convert (money); (się) to miscalculate <liczyć =przeliczać #over
czarn|-o-|skór|-y 163 Black, dark-skinned <czarny ~CMP:compound #black||skin
kompozytor 25 composer <komponować
figur|-ka 1 figurine <figura ~DIM:fn
azyl 69 asylum
kontrast 85 contrast
bransolet|-ka 1 bracelet <bransoleta ~DIM:fn
Hongkong 230 Hong Kong
wy-|walcz|-yć 15 to win, to gain (by fighting) <walczyć #out
fundament|-alny 0 fundamental <fundament ~INTL:alny
Kamil|-a 787 a woman’s name <Kamil
na-|pęd|-owy 0 driving, drive; (olej napędowy) diesel <napęd ~ADJ:owy
sokół 605 falcon
pchać 11 to push; (się) to push one’s way in, to push and shove =pchnąć
piana 5 foam
pośrednik 16 middleman, agent
czaić 697 (się) to lurk, to lie in wait; to get it, to understand (informal)
z-|burz|-yć 15 to demolish, to destroy <burzyć =burzyć ~ASP:pf
jeleń 304 stag, red deer; (informal) sucker
kp|-ina 5 mockery, a joke <kpić #|(noun)
historyj|-ka 1 short story, anecdote <historia ~DIM:fn #story
Mazowsze 341 Mazovia (the region around Warsaw)
dział|-acz|-ka 1 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 15 to lengthen, extend; (się) to get longer <długi =wydłużać ~VRB:ić #out
handl|-arz 32 dealer, trader <handel ~SFX:arz
zachodni|-o-|pomorski 7 West Pomeranian <pomorski ~CMP:compound #west||Pomeranian
nie-|po-|wodz|-enie 4 failure <powodzenie ~ADJ:neg
bibl|-ijny 0 biblical <biblia ~INTL:yjny
sekretar|-ka 1 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
kreacja 2 creation; outfit
za-|wołać 37 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 270 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
pasażer|-ski 7 passenger <pasażer ~ADJ:ski
wy-|ruszać 128 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
dup|-ek 296 arsehole, jerk (vulgar) <dupa #|one who
wywierać 11 to exert (influence, pressure) =wywrzeć
strzała 126 arrow
oblężenie 4 siege
grafik 16 graphic designer <grafika
rekord|-owy 0 record (as in record year) <rekord ~ADJ:owy
Rzymianin 153 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 2 inspection
wice-|premier 25 deputy prime minister <premier #deputy
idiot|-yczny 6 idiotic <idiota ~INTL:yczny
instancja 2 level (of a court or office), authority
ryb|-ak 16 fisherman <ryba ~SFX:agent
po-|wiek|-a 24 eyelid <wieko #over|lid
Mołdawia 40 Moldova
traw|-nik 17 lawn <trawa ~SFX:nik
trzynaście 216 thirteen
spryt|-ny 6 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 4 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 20 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 74 to enrich; (się) to get rich <bogacić =wzbogacać #up
cytryna 5 lemon
słów|-ko 53 word (to learn), little word <słowo ~DIM:fn
czcionka 1 font, typeface
skarż|-yć 100 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
zazdrość 8 envy, jealousy
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
instynkt 9 instinct
potępiać 11 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować #target|(verb)
folia 2 plastic film, cling film; (metal) foil
na-|boż|-eństwo 14 church service <nabożny ~SFX:stwo #on|God
gum|-owy 0 rubber <guma ~ADJ:owy
Harvard 321 Harvard
baner 320 banner (advertising)
pedagog 164 educator, school counsellor
morał 48 moral (of a story)
beton|-owy 0 concrete <beton ~ADJ:owy
katolic|-yzm 3 Catholicism <katolik ~INTL:ista
publicysta 36 journalist, commentator
ofensywa 5 offensive
skłaniać 19 to induce, to prompt, to persuade; (się) to be inclined, to lean (towards: do, ku) <skłonić =skłonić
cnota 486 virtue
synonim 3 synonym
Ludwik 184 a man’s name
adoptować 12 to adopt (a child, an animal) =zaadoptować
Bogdan 58 a man’s name
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 47 liar <kłamać ~SFX:agent
roz-|patr|-ywać 94 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerz|-ać 11 to widen, to extend, to expand; (się) to widen, to spread <rozszerzyć =rozszerzyć ~ASP:ipf #||keep …ing
rekin 68 shark
prze-|kl|-eństwo 14 swear word, curse <przekląć ~SFX:stwo
lokomotywa 5 locomotive, engine
estetyka 24 aesthetics, look
zer|-owy 0 zero <zero ~ADJ:owy
metafora 27 metaphor
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 305 to rape =zgwałcić
brednia 39 nonsense, rubbish
hokej 774 ice hockey
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
s-|pak|-ować 10 to pack, to wrap; (się) to pack one’s things <pakować =pakować ~ASP:pf
komplement 9 compliment
rezerw|-owy 0 reserve, substitute <rezerwa ~ADJ:owy
parlamentarzysta 36 member of parliament <parlament
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
s-|chwytać 37 to catch, seize <chwytać =chwytać #done
przestępczy 18 criminal
prze-|łom|-owy 0 groundbreaking <przełom ~ADJ:owy
Urugwaj 161 Uruguay
przeklinać 19 to swear, curse =przekląć
wyzwolić 1203 to liberate, to free, to release =wyzwalać
niemy 0 mute; silent (of a film)
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 3 ecosystem <system #eco
złot|-ówka 1 one-zloty coin, a zloty <złoty
bagaż|-nik 17 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 20 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 19 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 163 gloomy, grim
perski 7 Persian
wiadro 208 bucket
o-|zdobić 941 to decorate, to adorn <zdobić =zdobić ~ASP:pf
biur|-o-|krac|-ja 2 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 11 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 20 glass (for wine, vodka) <kielich ~DIM:m
pękać 19 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 1 lens <soczewica ~DIM:fn
bliźni|-ak 372 twin <bliźni #near|the … one
za-|ostrz|-yć 15 to sharpen; to tighten up (rules); (się) to get worse, to intensify <ostry =zaostrzać ~VRB:ić #make
konkurować 46 to compete
s-|kurwy|syn 1054 son of a bitch (vulgar) <kurwa #out of|whore|son
uprzejmy 6 polite, kind
wokalista 36 singer, vocalist
szlag 13 (only in curses) szlag by to trafił!: damn it!
apostoł 203 apostle
hasztag 13 hashtag
poziom|-y 0 horizontal <poziom
młyn 71 mill
farmaceut|-yczny 0 pharmaceutical <farmaceuta ~INTL:yczny
skrzypce 1052 violin
glob 3 globe, the Earth
s-|po-|gląda|-ć 19 to look, to glance (at: na) =spojrzeć #(faded)
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
komunalny 0 municipal, council (as in council flat)
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
larwa 5 larva
wy-|cof|-ywać 94 to withdraw, to pull out; (się) to pull out, to back out (of: z) <wycofać =wycofać ~ASP:ipf
zioło 532 herb
darow|-izna 113 donation <darować #|(noun)
immunitet 9 immunity (from the law)
u-|rosnąć 428 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 772 nail (for a hammer)
Jerozolima 106 Jerusalem
ciekaw|-ić 385 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
zadowol|-enie 4 satisfaction <zadowolić ~NOM:vn
iskra 338 spark
profit 9 profit (informal)
mnożyć 871 to multiply; (się) to multiply, to breed =pomnożyć
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
wy-|czyn 3 feat, exploit <czyn
Estonia 40 Estonia
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
lecz|-niczy 18 medicinal, therapeutic <leczyć #|(adjective)
narzeczona 152 fiancée
na-|szyj|-nik 17 necklace <szyja ~SFX:nik #on|neck
Sudan 105 Sudan
przewodnictwo 14 chairmanship, leadership
symulacja 2 simulation
faszyzm 3 fascism
tłumić 185 to suppress, to stifle, to muffle =stłumić
empatia 2 empathy
wąs 71 moustache (often plural: wąsy); whisker
wiel|-o-|ryb 68 whale <ryba ~CMP:compound #great||fish
fikcja 2 fiction
majdan 3 belongings, stuff (informal); (Majdan) the central square of Kyiv
nie-|odpowied|-ni 55 unsuitable, inappropriate <odpowiedni ~ADJ:neg
teologia 2 theology
z-|łoż|-e 575 deposit (of ore, gas) <złożyć #together|lay
system|-owy 0 systemic, system <system ~ADJ:owy
Kosowo 533 Kosovo
o-|słab|-ienie 4 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
Cygan 489 Gypsy (the politer word is Rom)
krzak 536 bush
kapela 86 band (rock, folk)
fraza 5 phrase
jedn|-o-|czes|-ny 162 simultaneous <czas ~CMP:compound #one||time
ster 30 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
boj|-ownik 16 fighter (for a cause) <bój ~SFX:nik
humanitarny 6 humanitarian
fabul|-arny 0 with a plot; (film fabularny) feature film <fabuła ~INTL:alny
u-|chronić 242 to protect, to save from <chronić #away
za-|mieszać 37 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
panien|-ka 1 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 47 counsellor (radca prawny: legal adviser) <radzić ~SFX:agent
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
Libia 40 Libya
nie-|zadowol|-ony 31 dissatisfied, displeased <zadowolony ~ADJ:neg
mason 49 Freemason
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
now|-o-|jor|-ski 7 New York ~CMP:compound #New||York
pod-|po-|wiadać 23 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 4 notice, notification <zawiadomić ~NOM:vn
przystań 125 harbour, marina; haven
właśc|-iciel|-ka 1 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 1 player, competitor (a woman) <zawodnik ~SFX:fem
koch|-an|-ka 1 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
milion|-er 25 millionaire <milion #|one who
prze-|czu|-cie 45 premonition, hunch <przeczuć ~NOM:vn
legalizacja 2 legalisation
burger 378 burger
syrena 5 mermaid; siren
o-|brzeż|-e 101 edge, outskirts <brzeg
prze-|kształc|-enie 4 transformation <przekształcić ~NOM:vn
z-|rywać 11 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <zerwać =zerwać ~ASP:ipf
mistrzowski 7 championship; masterly <mistrz
jezd|-nia 39 roadway, carriageway <jeździć ~SFX:place #drive
Kopenhaga 410 Copenhagen
iryt|-ujący 18 irritating <irytować ~PART:acy
szkielet 9 skeleton
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
skandynaw|-ski 7 Scandinavian <Skandynawia ~ADJ:ski
kolegium 65 college; panel, board
szczec|-iński 7 of Szczecin <Szczecin ~ADJ:ski
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 17 student hall of residence <akademia #|(noun)
lew|-ac|-two 14 lefties (contemptuous) <lewak ~SFX:stwo #left|one who|-hood, -dom
wybaczać 19 to forgive, to excuse <wybaczyć =wybaczyć
za-|por|-a 223 dam; barrier ~NOM:zero #shut|push
pub 3 pub
faszystow|-ski 7 fascist <faszysta ~ADJ:ski
żyw|-ot 149 life (literary) <żyć
malina 5 raspberry
sło|-ik 17 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
alergia 2 allergy
zadowolić 313 to satisfy, to please; (się) to make do, to content oneself (with: INS) =zadowalać
intymny 6 intimate
lakier 30 varnish, lacquer; (do włosów) hairspray
pięta 21 heel
idiot|-ka 1 idiot (a woman) <idiota ~SFX:fem
mazurek 406 mazurka (a dance); flat Easter cake with icing
lig|-owy 0 league <liga ~ADJ:owy
ws-|pomóc 1186 to support, to aid <pomóc =wspomagać #up
z-|mierzch 89 dusk, twilight <zmierzchać #done|dark
u-|walniać 11 to free, to release; (się) to free oneself, to get rid (of: od) <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 110 tower block, high-rise <wieża
wy-|lot 9 departure (by air); outlet, end (of a street) <wylecieć ~NOM:zero
harmonogram 3 timetable, schedule
u-|świadam|-iać 11 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf #||keep …ing
ruch|-ać 76 to screw, to have sex with (vulgar) <ruch =wyruchać #|(verb)
u-|ruch|-am|-iać 11 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
kresk|-ówka 1 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 67 to work for a while; to work on <pracować #a while
myśliw|-iec 110 fighter plane <myśliwy #hunter|the … one
przy-|wódz|-two 14 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 4 revelation <objawić ~NOM:vn
dynastia 2 dynasty
Ekwador 247 Ecuador
kibic|-ować 46 to support, to root for <kibic ~VRB:ować
mięs|-ny 162 meat, made of meat <mięso ~ADJ:ny
wy-|przeda|-ż 96 sale, clearance <wyprzedać #to the end|sell|(noun)
wtórny 0 secondary; unoriginal
nie-|u-|nik|-niony 31 inevitable <uniknąć #not|away|vanish
Frankfurt 211 Frankfurt
wy-|jś|-ci|-owy 0 starting, initial; output <wyjście ~ADJ:owy
chromy 0 lame (old-fashioned)
sakrament 9 sacrament
dziekan 49 dean
po-|wita|-nie 4 welcome, greeting <powitać ~NOM:vn
bomb|-owy 0 bomb; (informal) terrific <bomba ~ADJ:owy
trofeum 65 trophy
czad 35 carbon monoxide; (informal) something great: ale czad!, how cool!
chwyt 9 grip, hold; trick <chwycić
po-|chwał|-a 126 praise <pochwalić ~NOM:zero #done|praise
filar 741 pillar
u-|tożsam|-iać 11 to identify, to equate (with: z); (się) to identify (with: z) <utożsamić =utożsamić ~ASP:ipf #make|identical|keep …ing
siat|-k|-arz 32 volleyball player <siatka ~SFX:arz #net
rolka 1 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
wy-|liczyć 15 to calculate; to list, to enumerate <liczyć =wyliczać #out
nawias 3 bracket
kulisa 5 (mostly plural, kulisy) the wings of a stage; (za kulisami) behind the scenes
karate 51 karate
wójt 204 head of a rural commune
dwu|tlen|-ek 29 dioxide <tlenek ~CMP:number #two|oxygen|(noun)
po-|dziel|-ać 11 to share (a view) <dzielić ~ASP:ipf #(faded)||keep …ing
wędrować 46 to wander, to hike =powędrować
misjon|-arz 32 missionary <misja ~SFX:arz
kosmita 92 alien, extraterrestrial <kosmos
handl|-ować 155 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 2 surgery (the field) <chirurg #|(noun)
Jamajka 171 Jamaica
przyjaźn|-ić 1014 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
roz-|licz|-enie 4 settlement (of accounts) <rozliczyć ~NOM:vn
dubbing 13 dubbing
dyżur 30 duty (one’s turn on duty)
wiatr|-ak 17 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 3 hurricane
rejestrac|-yjny 0 registration <rejestracja ~INTL:yjny
manager 118 manager (also spelt menedżer)
paranoja 205 paranoia
wy-|prób|-ować 10 to try out, test <próbować #out
musical 69 musical (a show)
Malezja 40 Malaysia
Słowianin 153 a Slav
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
urna 5 urn; ballot box
Etiopia 40 Ethiopia
masaż 82 massage
u-|rządzać 11 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 16 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
klapa 5 flap, hatch; flop, failure
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
belgij|-ski 7 Belgian <Belgia ~ADJ:ski
z-|wrot|-ny 6 return; returnable (butelka zwrotna); turning (punkt zwrotny: turning point); reflexive <zwrot ~ADJ:ny
sierżant 34 sergeant
traf|-ny 6 apt, accurate <trafić ~ADJ:ny
jagoda 114 bilberry, blueberry; berry
grawitacja 2 gravity
wyłonić 117 to select; (się) to emerge =wyłaniać
u-|honor|-ować 10 to honour, to give an award to <honorować #done
szpital|-ny 0 hospital <szpital ~ADJ:ny
pad 35 gamepad, controller (informal)
Koran 105 the Koran
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 4 referral <skierować ~NOM:vn
przy-|mierz|-e 101 alliance, covenant #to|peace
po-|mieścić 107 to hold, to accommodate, to fit <mieścić =mieścić #done
nie-|s-|kończ|-ony 31 infinite, endless <skończyć ~PART:ny #not|done|end
widel|-ec 265 fork <widły #|little
u-|czyn|-ek 29 deed <uczynić ~NOM:ek
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
od-|najd|-ywać 94 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć ~ASP:ipf #back
Napoleon 58 Napoleon
kwalifikac|-yjny 0 qualifying; (rozmowa kwalifikacyjna) job interview <kwalifikacja ~INTL:yjny
dziesięcio|leci|-e 79 decade; tenth anniversary <lato ~CMP:number #ten|years|(noun)
homofobia 2 homophobia
drastyczny 6 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 3 lens (of a camera)
manifest 85 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 5 range; scale (in music)
od-|dech|-owy 0 respiratory, breathing <oddech ~ADJ:owy
paka 24 crate; (slang) gang, jail
skazić 159 to contaminate =skażać
po-|witać 37 to welcome, to greet <witać =witać ~ASP:pf
korespondent 34 correspondent
z-|wiast|-un 71 trailer (of a film); herald <zwiastować #(faded)|news|one who
o-|la|-ć 168 to ignore, to not bother with (slang) <lać =olewać #all over
po-|psuć 102 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 3 paradox
raca 26 flare, rocket (a signal, a firework)
stok 13 slope
prze-|strasz|-yć 15 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 19 to knock (at a door) =zapukać
flora 27 flora
pary|-ski 7 Paris, Parisian <Paryż ~ADJ:ski
arogancja 2 arrogance
nora 27 burrow; dump, hovel
za-|rząd|-ca 47 administrator, manager (of a building) <zarządzać ~SFX:agent #(faded)|rule|one who
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
stopni|-owy 0 gradual <stopień ~ADJ:owy
monarchia 2 monarchy
Syberia 40 Siberia
róż|-aniec 196 rosary <róża #rose|thing
patelnia 39 frying pan
za-|kład|-nik 16 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 623 to get out; (się) to get out <dostać =wydostawać #out
przy-|zwol|-enie 4 consent, permission (bookish; often silent) ~NOM:vn #to|allow|…-ing
farmer 25 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 16 singer <śpiewać ~SFX:agent
kwaś|-ny 6 sour <kwas ~ADJ:ny
skór|-ka 1 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 285 birch
Cezar 118 Caesar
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
za-|tru|-cie 45 poisoning <zatruć ~NOM:vn
bat 149 whip
urazić 159 to offend, to hurt =urażać
pokryw|-a 5 lid, cover <pokrywać
apokalipsa 5 apocalypse
zwierz|-ęcy 18 animal <zwierzę #beast|of …
wid|-owisko 66 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 4 breathing <oddychać ~NOM:vn
demograf|-iczny 0 demographic <demografia ~INTL:yczny
o-|słab|-ić 44 to weaken <słaby =osłabiać ~VRB:ić #make
alkohol|-ik 16 alcoholic <alkohol #|one who
wy-|szkol|-ić 313 to train, to instruct <szkolić =szkolić ~ASP:pf
powódź 544 flood
amator|-ski 7 amateur <amator ~ADJ:ski
islam|-ista 36 Islamist <islam ~INTL:ista
mundial 69 World Cup (in football)
whisky 323 whisky
prze-|do-|stać 349 (się) to get through <dostać =przedostawać #through
torturować 12 to torture
wywrzeć 266 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
aktu|-aln|-ość 8 being up to date; (aktualności) the news <aktualny ~SFX:osc
Bieszczady 87 the Bieszczady Mountains (far south-east)
przy-|czep|-a 5 trailer; (przyczepa kempingowa) caravan <przyczepić ~NOM:zero
po-|bud|-ka 1 wake-up call; motive <pobudzić ~NOM:ek #(faded)|wake|thing
u-|jś|-cie 45 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 130 drake <kaczka #duck|male
kawaler 118 bachelor
przy-|kaz|-ać 578 to instruct, to enjoin (bookish) <kazać =przykazywać #to
minerał 48 mineral
u-|ży|-tk|-owy 0 functional, utility <użytek ~ADJ:owy
aktor|-ski 7 acting, actor’s <aktor ~ADJ:ski
od-|ruch 89 reflex <ruch #back
łap|-ka 1 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 1 granddaughter <wnuk ~SFX:fem
harcerz 32 scout
pis|-ownia 39 spelling <pisać #|(noun)
za-|kłócać 11 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
okradać 11 to rob =okraść
przy-|chod|-nia 39 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
wykwalifikowany 0 qualified, skilled
popcorn 3 popcorn
u-|ży|-tecz|-ny 6 useful <użytek ~ADJ:ny #(faded)|use
likwidować 12 to close down, to abolish, to get rid of =zlikwidować
Białorusin 49 a Belarusian <Białoruś
za-|pomn|-ienie 4 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 44 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 11 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
Tajwan 105 Taiwan
Kenia 40 Kenya
spójny 6 coherent, consistent
lizać 841 to lick =polizać
o-|żen|-ić 117 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
trząść 1122 to shake; (się) to shiver, to tremble =zatrząść
znicz 54 candle for a grave
aranż|-acja 2 arrangement <aranżować ~INTL:cja
ochot|-nicz|-y 18 volunteer <ochotnik
za-|przyjaźn|-ić 41 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
wy-|chowa|-wca 47 class teacher; educator <wychować ~SFX:agent #to the end|rear|one who
lojalny 6 loyal
kac 209 hangover
u-|rwać 160 to tear off; to break off; (się) to come off <rwać =urywać #off
prezydent|-ura 27 presidency <prezydent #|-ure
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 30 stroke (medical) <uderzyć #(faded)|strike
spekulacja 2 speculation
bog|-ini 251 goddess <bóg ~SFX:fem #god|female
stołecz|-ny 0 of the capital <stolica ~ADJ:ny
garst|-ka 1 a handful <garść ~DIM:fn
precyz|-yjny 6 precise <precyzja ~INTL:yjny
wata 21 cotton wool; (wata cukrowa) candyfloss
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 11 to grab; (się) to clutch, to grab hold (of: GEN, za) <chwycić =chwycić
kolon|-ialny 0 colonial <kolonia ~INTL:alny
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
odwet 9 retaliation
zabór 83 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 1 candle (small) <świeca ~DIM:fn #candle
stacjonarny 0 stationary; full-time (of studies); landline (of a phone)
seans 181 showing (at a cinema); séance
hektar 42 hectare
pereł|-ka 1 little pearl, gem <perła ~DIM:fn
samica 26 female (of an animal) <sam
stres|-ować 46 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 1 pin; stiletto heel
episkopat 9 the bishops of a country (as a body)
grob|-owiec 110 tomb <grób
pień 352 trunk (of a tree)
razić 1020 to dazzle; to offend, to jar
koncept 9 concept, idea
orientować 63 to orientate; (się) to know about, to find one’s way around =zorientować
z-|u-|ży|-ć 102 to use up, to consume; to wear out; (się) to wear out, to get used up <użyć =zużywać #done|(faded)|use
Iwona 5 a woman’s name
pochodna 226 derivative <pochodny
wy-|sta|-wać 362 to stick out, to protrude; to stand about <stać #out|stand
u-|piec 443 to bake, to roast <piec =piec ~ASP:pf
Bartłomiej 99 a man’s name
lew|-ak 16 leftie (disparaging) <lewy #|the … one
most|-ek 291 small bridge; breastbone <most ~DIM:m
kandyd|-ować 46 to stand, run (for office) <kandydat ~VRB:ować #candidate
pielgrzym 49 pilgrim
za-|pierdalać 28 to work like mad (vulgar); to tear along (vulgar) <pierdolić #(faded)
Trój|miast|-o 1118 the Tricity (Gdańsk, Gdynia and Sopot) <miasto ~CMP:number #three|town
cham|-ski 7 boorish, rude <cham ~ADJ:ski
lobby 51 lobby
w-|rodz|-ony 31 inborn, innate <rodzić ~PART:ny #in
inform|-ator 25 informer, informant <informować #|one who
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
Irena 5 a woman’s name
słynąć 1058 to be famous (for: z) =zasłynąć
kaszel 793 cough
zastanow|-ienie 4 reflection, thought <zastanowić ~NOM:vn
snajper 25 sniper
blog|-er 25 blogger <blog #|one who
Wenecja 40 Venice
loteria 2 lottery
z-|garnąć 70 to rake together, to gather up; to bag, to grab (informal) <garnąć =zgarniać #together|gather
Genewa 106 Geneva
ferie 176 winter holidays (from school)
z-|mieszać 37 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 766 to heat, to warm; (się) to warm up, to get warm =ogrzać
fortepian 3 grand piano
u-|łatw|-ienie 4 convenience, help <ułatwić ~NOM:vn
tusz 72 ink; mascara (tusz do rzęs)
Malta 526 Malta
przyrząd 35 instrument, device
pieczęć 311 seal, stamp
o-|bud|-owa 120 casing, housing (of a device) <obudować #||(noun)
wyć 289 to howl =zawyć
tworz|-ywo 14 material; (sztuczne) plastic <tworzyć #create
ogrom 3 enormity, vastness
bór 83 forest (large, mostly pine)
blues 191 blues (the music)
godło 115 emblem, coat of arms
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
nie-|pełn|-o-|sprawn|-ość 8 disability <niepełnosprawny ~SFX:osc
przeciek 13 leak <przeciekać
druk|-arnia 398 printing house <drukować ~SFX:place
trądzik 13 acne
są-|siad|-ować 133 to be next (to), to border (on: z) <sąsiad ~VRB:ować
łacina 5 Latin
potrącić 74 to knock down (with a car); to deduct =potrącać
spadk|-o-|bier|-ca 47 heir <spadek ~CMP:compound #inheritance||take
ciepl|-ny 0 thermal, heat <ciepło ~ADJ:ny
prze-|jawiać 11 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 91 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
spostrzeż|-enie 4 observation <spostrzec ~NOM:vn
u-|chwycić 74 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 1 plug; plug-in <wtykać ~NOM:ek #in|stick
klocek 20 block; (klocki) building bricks (a toy)
dziedziczyć 100 to inherit =odziedziczyć
rap|-er 25 rapper <rap #|one who
plaga 64 plague
gum|-ka 1 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 21 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 1 (little) family <rodzina ~DIM:fn
szesnaście 216 sixteen
kandydat|-ka 1 candidate (a woman) <kandydat ~SFX:fem
jastrząb 521 hawk
o-|rzec 930 to rule, to pronounce (in court) <rzec =orzekać #done
kakao 51 cocoa
nie-|spotyk|-any 0 unheard-of, uncommon <spotykać ~ADJ:neg #not|meet|…-ed
o-|strzał 48 shelling, fire <ostrzelać ~NOM:zero #all over|shot
do-|żywoci|-e 79 life sentence <żywot #to the end of|life
protestant 34 Protestant (a man)
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
austria|-cki 7 Austrian <Austria ~ADJ:ski
ob-|wod|-nica 26 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 39 stable (for horses) <stać ~SFX:place #stand
fontanna 5 fountain
głup|-ek 296 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 1 ham
anioł|-ek 461 little angel <anioł ~DIM:m
trauma 5 trauma
tabu 51 taboo
pizda 957 cunt; wimp (vulgar)
azot 9 nitrogen
na-|cisnąć 186 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 2 collision, clash
stodoła 357 barn
gospod|-yni 251 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 4 difficulty, obstruction <utrudnić ~NOM:vn
podważać 11 to call into question, undermine; to prise up =podważyć
jelen|-i 55 deer’s <jeleń ~ADJ:animal #stag|of …
kampus 3 campus
now|-o-|rod|-ek 119 newborn baby <nowy ~CMP:compound #new||be born|one who
diesel 711 diesel (car, engine)
kanon 3 canon
s-|prost|-ać 97 to live up to, to cope with <prosty #(faded)|straight|(verb)
okres|-owy 0 periodic, temporary <okres ~ADJ:owy
świn|-ka 1 little pig; mumps (the illness) <świnia ~DIM:fn
ofiar|-ować 12 to offer; to give (as a gift) <ofiara #offering|(verb)
doskonal|-ić 254 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
łono 14 womb, lap (literary)
ustaw|-o-|daw|-czy 18 legislative <ustawodawca #|||(adjective)
bierny 6 passive
lama 5 llama
za-|debiut|-ować 67 to make one’s debut <debiutować =debiutować #done
wy-|naleźć 1191 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 11 to cover, to block (a view) <zasłonić =zasłonić
argument|-ować 63 to argue, to give as a reason <argument ~VRB:ować
z-|bliż|-enie 4 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 192 tight, cramped
od-|cisk 13 print, imprint; corn (on a foot) <odcisnąć ~NOM:zero #off|press
kult|-owy 0 cult, iconic <kult ~ADJ:owy
opiek|-un|-ka 1 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 208 fur, fur coat
odzwierciedlić 225 to reflect, to mirror =odzwierciedlać
metropolia 2 metropolis
człowiecz|-eństwo 14 humanity, being human <człowiek ~SFX:stwo
twór 83 creation, formation <tworzyć
filia 2 branch (of a library, a firm)
przy-|bliż|-yć 15 to bring closer; to explain, to outline; (się) to come closer <bliski =przybliżać ~VRB:ić #close
statuet|-ka 1 statuette <statua ~DIM:fn
z-|rodz|-ić 243 to give rise to; to give birth to (literary); (się) to arise, to be born (of an idea) <rodzić #done
interweniować 46 to intervene
sejm|-ik 13 regional assembly <sejm ~DIM:m
klawisz 54 key (of a keyboard or piano)
lamp|-ka 1 (small) lamp; glass (of wine) <lampa ~DIM:fn
płytki 193 shallow
równoległy 50 parallel
krążek 20 disc; puck; record
szampon 3 shampoo
przy-|by|-sz 420 newcomer, stranger <przybyć #arriving|be|one who
pęd 35 rush, momentum; shoot (of a plant) <pędzić
tytuł|-owy 0 title (as in title role) <tytuł ~ADJ:owy
wy-|muszać 11 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burz|-ać 62 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf #||keep …ing
maszt 9 mast
gnój 122 dung, manure; (rude, of a man) bastard <gnić
plantacja 2 plantation
smycz 96 lead, leash
prze-|kąs|-ka 1 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 1 purge <czysty #|thing
Kacper 315 a man’s name
atut 9 asset, strong point; trump (in cards)
intelekt 9 intellect
cór|-eczka 1 little daughter, dear daughter <córka ~DIM:fn
dżem 3 jam
kowal 84 blacksmith
bikini 51 bikini
now|-ina 5 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 4 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
pasterz 32 shepherd
matur|-alny 0 of the final school exams <matura ~INTL:alny
moc|-ar|-stwo 14 superpower, great power <mocarz ~SFX:stwo
puls 3 pulse
znęcać 116 (się) to bully, to torment (somebody: nad)
j|-eniec 156 prisoner of war <jąć #take|the … one
kier|-ownicz|-y 18 managerial; steering (as in steering system) <kierownik
za-|jebać 136 to nick, to steal (vulgar); to beat up, to kill (vulgar) <jebać #(faded)
wy-|prac|-owa|-nie 4 essay, composition (school) <wypracować ~NOM:vn
sto|-isko 66 stall, stand; counter (in a shop) <stać ~SFX:isko
przestarzały 50 outdated, obsolete <stary
optycz|-ny 0 optical <optyka ~ADJ:ny
Łotwa 106 Latvia
kamizelka 1 waistcoat, vest
kumać 76 (slang) to get it, to understand
po-|bawić 143 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
Hawaje 262 Hawaii
na-|ruszyć 15 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przy-|lecieć 194 to arrive by air, fly in <lecieć =przylatywać #arriving
alimenty 87 child support, alimony
wyniknąć 1192 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 4 supposition, guess <przypuścić ~NOM:vn
chłodz|-ić 327 to cool, to chill <chłodny ~VRB:ić
sentyment 9 fondness, sentiment
za-|mach|-owiec 108 bomber, assassin <zamach ~SFX:agent
życi|-o-|rys 3 CV; life story <życie ~CMP:compound #life||outline
poety|-cki 7 poetic <poeta ~ADJ:ski
slogan 3 slogan
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
palestyń|-ski 7 Palestinian <Palestyna ~ADJ:ski
zalogować 10 (się) to log in =logować
nie-|z-|licz|-ony 31 countless <zliczyć ~ADJ:neg #not|done|count
u-|bez-|piecz|-eni|-owy 0 insurance <ubezpieczenie ~ADJ:owy
po-|słusz|-eństwo 14 obedience <posłuszny ~SFX:stwo
tona 5 tonne, ton
okruc|-ieństwo 14 cruelty <okrutny ~SFX:stwo
s-|pal|-iny 95 exhaust fumes <spalić #up|burn|(noun)
fantastyka 24 fantasy, science fiction
u-|gryźć 577 to bite (once) <gryźć =gryźć #off
uczta 21 feast
sympat|-yk 16 sympathiser, supporter <sympatia #|one who
z-|grup|-owa|-nie 4 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 2 air conditioning <klimat
stoł|-ek 20 stool <stół ~DIM:m
etykieta 21 label; etiquette
nie-|zadowol|-enie 4 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
Podlasie 341 Podlasie (a region in the east)
tropikalny 0 tropical
konwersacja 2 conversation
u-|trudn|-ić 41 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
stron|-ka 1 (little) page, website (informal) <strona ~DIM:fn
łód|-ka 1 (small) boat <łódź ~DIM:fn
roz-|strzelać 37 to execute by firing squad <strzelać #apart
ewakuować 63 to evacuate; (się) to get out, to be evacuated
skórz|-any 0 leather <skóra #|(adjective)
fasola 2 beans
jeźdz|-iec 784 rider <jeździć ~SFX:agent
wy-|szukać 37 to find, to look up <szukać =wyszukiwać #out
egzystencja 2 existence
spoden|-ki 138 shorts <spodnie ~DIM:fn
lok 17 curl, lock of hair
bez-|bron|-ny 6 defenceless <broń ~ADJ:ny #without|weapon
u-|top|-ić 44 to drown, to sink; (się) to drown <topić =topić ~ASP:pf
władać 19 to rule; to have command of (a language)
zd-|ję|-ci|-owy 0 photo; (ekipa zdjęciowa) camera crew <zdjęcie ~ADJ:owy
specyfika 24 specific character
dyskurs 3 discourse
śruba 5 screw, bolt
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
ciota 21 queer, sissy (very offensive)
kruk 52 raven
apelacja 2 appeal (in court)
na-|pływ 3 inflow, influx <napłynąć ~NOM:zero
gangster 25 gangster <gang
w-|pierdol 69 a beating (vulgar) <wpierdolić ~NOM:zero
konsulat 9 consulate <konsul
komornik 16 bailiff
przy-|trafić 143 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 2 illusion
wy-|buchać 19 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
tama 5 dam
o-|późn|-ić 41 to delay, to hold up; (się) to be delayed, to be running late <późny =opóźniać ~VRB:ić #make
roz-|różn|-iać 11 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf #||keep …ing
roz-|liczać 11 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 11 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 152 mother-in-law <teść #|(noun)
od-|dal|-ać 19 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf #||keep …ing
feminizm 3 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 19 to bet on; to surround, line <stawiać #around
Cypr 247 Cyprus
Eurowizja 40 Eurovision (the song contest)
roz-|mnażać 11 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
ostrożny 6 careful
wróbel 415 sparrow
passa 5 run (of luck)
histeria 2 hysteria, hysterics
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
narkotyk|-owy 0 drug, drugs <narkotyk ~ADJ:owy
krucjata 21 crusade
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 178 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 38 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 61 to do, cause (harm, damage) =wyrządzać
autograf 3 autograph
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
szew 1094 seam; stitch <szyć
konkurent 34 competitor, rival
u-|zgodn|-ić 41 to agree on, settle <zgodny =uzgadniać ~VRB:ić #make|in agreement
gmach 89 large building, edifice
delfin 68 dolphin
pajac 99 clown, buffoon
derby 87 derby (a match between local rivals)
do-|wieść 330 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
za-|rys 3 outline <rysować #starting|draw
staruszka 1 old lady <stary
Radosław 58 a man’s name
koordyn|-acja 2 coordination <koordynować ~INTL:cja
traf|-ienie 4 hit <trafić ~NOM:vn
zespoł|-owy 0 team, collective <zespół ~ADJ:owy
determinacja 2 determination
susz|-a 188 drought <suchy
łokieć 540 elbow
kasza 26 groats, buckwheat, barley (cooked grain)
multimed|-ialny 0 multimedia <multimedia ~INTL:alny
rys|-ownik 16 illustrator, cartoonist <rysować ~SFX:nik
czat 249 chat (online)
bęben 646 drum
rzygać 28 to puke (crude)
źródł|-owy 0 source <źródło ~ADJ:owy
dziób 734 beak; (of a ship) bow
kiosk 13 kiosk, newsstand
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
zwarty 59 compact, dense, close-knit
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
firm|-owy 0 company (as in company car) <firma ~ADJ:owy
bezczelny 6 cheeky, insolent
o-|świec|-enie 4 enlightenment; the Enlightenment <oświecić ~NOM:vn
wietnam|-ski 7 Vietnamese <Wietnam ~ADJ:ski
Szekspir 118 Shakespeare
brunatny 6 dark brown
referat 9 paper, presentation
pol|-ny 0 field; wild (of flowers) <pole ~ADJ:ny
licytacja 2 auction, bidding
wstążka 1 ribbon
beneficjent 34 beneficiary
łódź 544 boat
satyra 27 satire
zawór 83 valve
za-|strzec 393 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
sędz|-iow|-ski 7 judge’s, referee’s <sędzia ~ADJ:ski
metodo|-logia 2 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 4 worsening <pogorszyć ~NOM:vn
czarodziej 386 wizard <czar
autokar 30 coach (bus)
po-|czę|-cie 45 conception <począć ~NOM:vn
nocleg 13 a night’s lodging <noc
mrok 13 darkness, dusk
bawełna 5 cotton
bolszewik 16 Bolshevik
skarpeta 21 sock
esej 72 essay
autorytarny 0 authoritarian
stanik 17 bra
taksówk|-arz 32 taxi driver <taksówka ~SFX:arz
muza 5 muse; music (slang)
rat|-ownicz|-y 18 rescue <ratownik
tele-|komunik|-acja 2 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 3 notebook
repertuar 30 repertoire; what is on (at a cinema, a theatre)
kozioł 815 billy goat <koza
popiół 981 ash
obelga 64 insult
Szanghaj 161 Shanghai
od-|żyw|-ia|-nie 4 nutrition, diet <odżywiać ~NOM:vn
o-|zdob|-a 232 decoration <ozdobić ~NOM:zero
stoł|-owy 0 table <stół ~ADJ:owy
kret 183 mole (the animal)
przy-|toczyć 15 to quote, to cite <toczyć =przytaczać #to
po-|głos|-ka 1 rumour <głosić #here and there|voice|thing
otył|-ość 8 obesity <otyły ~SFX:osc
od-|palać 11 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
test|-owy 0 test, trial <test ~ADJ:owy
perkusja 2 drums, drum kit
abstrakcyjny 0 abstract
zdobyw|-ca 47 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 6 elastic, flexible
przy-|tulać 11 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
metr|-owy 0 one-metre, metre-long <metr ~ADJ:owy
przeczyć 142 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 45 disappearance <zaginąć ~NOM:vn
po-|głęb|-iać 11 to deepen; (się) to deepen, to get worse <pogłębić =pogłębić ~ASP:ipf #||keep …ing
pacjent|-ka 1 patient (a woman) <pacjent ~SFX:fem
relikwia 2 relic
szeryf 58 sheriff
młot|-ek 20 hammer <młot ~DIM:m
kasta 172 caste
Małopolska 171 Lesser Poland (the region around Kraków)
szwagier 1097 brother-in-law
renta 21 pension (for people who cannot work: disability pension)
spaghetti 51 spaghetti
anty-|koncep|-cja 2 contraception <koncepcja ~INTL:cja #against|conceive
na-|gon|-ka 1 witch-hunt, smear campaign <gonić ~NOM:ek #onto|chase
plon 3 crop, yield
po-|stęp|-owy 43 progressive <postęp ~ADJ:owy
Stambuł 1068 Istanbul
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
kameralny 6 intimate, small-scale; chamber (of music)
chwycić 384 to grab; (się) to clutch, to grab hold (of: GEN, za) =chwytać
prze-|kl|-ęty 59 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 201 to get in the way, to prevent <szkodzić =przeszkadzać #across
na-|jem|-nik 16 mercenary <nająć ~SFX:nik #(faded)|take
hełm 3 helmet (a soldier’s)
po-|jebać 136 to mix up, to mess up (vulgar) <jebać #(faded)
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
za-|uf|-any 1229 trusted <zaufać ~PART:ny
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 424 sociologist
nawóz 198 fertiliser, manure
kod|-ować 175 to code, to encode; to take in, to remember (informal) <kod =zakodować ~VRB:ować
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
poczet 564 (na poczet) towards (a payment); (poczet sztandarowy) colour party
Jolanta 21 a woman’s name
rzęsa 5 eyelash
na-|daj|-nik 17 transmitter <nadać ~SFX:nik #(faded)|give
pakt 9 pact
z-|rzesz|-ać 19 to unite, to bring together (in an association) <zrzeszyć =zrzeszyć ~ASP:ipf #together|crowd|(verb)
natężenie 4 intensity
wy-|płacić 74 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
z-|rzut 9 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
wy-|po-|czyn|-ek 29 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 29 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
po-|grzebać 136 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
cisnąć 689 to press, to pinch
upoważnić 41 to authorise =upoważniać
podkład 35 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 4 awakening <przebudzić ~NOM:vn
ciecz 96 liquid
z-|różn|-ic|-owa|-nie 4 diversity <zróżnicować ~NOM:vn
ślimak 52 snail
szampan 182 champagne
grzebać 233 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 101 borderland <granica ~NPFX:place #along|border|(noun)
Atlantyk 230 the Atlantic
szat|-nia 39 cloakroom; changing room <szata ~SFX:place
konfiguracja 2 configuration
s-|korumpować 10 to corrupt <korumpować =korumpować #done
siano 14 hay; (informal) money
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 87 trouble, a tight spot
maszyn|-ka 1 (maszynka do golenia) razor; small machine <maszyna ~DIM:fn
kontener 42 container; skip (for rubbish)
koka 24 coca; coke, cocaine (informal)
próżnia 39 vacuum
na-|rast|-ać 62 to grow, to build up <rosnąć #onto|grow|(verb)
doł|-ek 20 small hole; dimple <dół ~DIM:m #hole|little
kotlet 149 cutlet, chop
linij|-ka 1 ruler; line (of text) <linia ~DIM:fn
prze-|nik|-ać 19 to penetrate, to seep through <przeniknąć =przeniknąć ~ASP:ipf #through|pass|(verb)
mutacja 2 mutation; breaking of the voice
not|-ka 1 short note; (notka prasowa) press release <nota ~DIM:fn
pacha 131 armpit
pochwa 286 vagina; sheath, scabbard
żebro 208 rib
po-|rywać 11 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
Serb 58 Serb <Serbia
mit|-o-|logia 2 mythology <mit ~CMP:compound #||study
cukrz|-yca 26 diabetes <cukier #sugar
kontrol|-er 25 inspector, controller <kontrola #|one who
parkiet 9 parquet; dance floor
gimnazj|-alny 0 lower-secondary-school <gimnazjum ~INTL:alny
kon|-ina 5 horse meat <koń ~SFX:ina #horse|meat
joga 64 yoga
czerwień 125 red, redness <czerwony
od-|now|-a 916 renewal, restoration <odnowić
akumulator 42 car battery, rechargeable battery
renowacja 2 renovation
imien|-iny 95 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 4 rescue, survival <ocalić ~NOM:vn
barykada 33 barricade
adekwatny 6 appropriate, matching
Jugosławia 40 Yugoslavia
szuflada 33 drawer
kurek 20 tap; cock (of a gun)
bułgar|-ski 7 Bulgarian <Bułgaria ~ADJ:ski
za-|owoc|-ować 67 to bear fruit, result (in: INS) <owocować =owocować ~VRB:ować #starting|fruit
wy-|kończ|-ony 31 exhausted, worn out (informal); finished <wykończyć ~PART:ny
na-|potk|-ać 37 to come across, encounter =napotykać #onto|bump into (old)|(verb)
włos|-ek 20 little hair <włos ~DIM:m
narzeczony 31 fiancé; (narzeczona) fiancée
śmietana 5 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 33 (informal) embarrassment, cringe
krewetka 1 prawn, shrimp
wy-|dal|-ić 56 to expel; to excrete =wydalać #out|far|(verb)
talia 2 waist; pack (of cards)
partyzant 34 partisan, guerrilla
asysta 172 assist (in sport); assistance
w-|ciel|-enie 4 incarnation <wcielić ~NOM:vn
przy-|sług|-a 64 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 4 summary <streścić ~NOM:vn
cynk 13 zinc; (informal) a tip-off
kalkulator 42 calculator
noś|-nik 17 medium, carrier (of data, of energy) <nosić ~SFX:nik
balet 9 ballet
borykać 19 (się) to struggle, to contend (with: z)
maleńki 7 tiny <mały
roztwór 83 solution (in chemistry)
Prusy 95 Prussia
pierdel 157 clink, prison (crude)
cham|-stwo 14 boorishness <cham ~SFX:stwo
moderator 25 moderator
zdesperowany 0 desperate
ospa 5 chickenpox (in full: ospa wietrzna); smallpox (ospa prawdziwa)
weterynarz 32 vet
barw|-ny 6 colourful <barwa ~ADJ:ny
terapeuta 92 therapist <terapia
wokal 69 vocals
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
s-|pód|-nica 26 skirt <spód #||thing
męka 865 torment
nawa 5 nave, aisle (of a church)
maskotka 1 mascot; soft toy
kompleks|-owy 0 comprehensive, all-in <kompleks ~ADJ:owy
iron|-iczny 0 ironic <ironia ~INTL:yczny
problematyka 24 issues, set of problems <problem
Gniezno 756 Gniezno (the first capital of Poland)
orgazm 3 orgasm
sznur 42 rope, string
za-|nie-|dba|-nie 4 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 4 approximation <przybliżyć ~NOM:vn
aktor|-stwo 14 acting <aktor ~SFX:stwo
zbroj|-a 205 armour (a suit of) #gear, armour
przy-|spieszać 11 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 63 to edit
pochłonąć 167 to absorb, engross; to swallow up =pochłaniać
po-|żąda|-nie 4 desire, lust <pożądać ~NOM:vn
drużyn|-owy 0 team <drużyna ~ADJ:owy
hodować 12 to breed, to grow =wyhodować
ob-|darz|-yć 15 to bestow (on somebody), endow <darzyć =obdarzać #all over
sekwencja 2 sequence
sushi 51 sushi
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
ćwierć 8 quarter, one fourth
mrówka 1 ant
z-|mrok 13 nightfall <mrok #done
przejrzysty 127 clear, transparent
przebacz|-enie 4 forgiveness <przebaczyć ~NOM:vn
ewidencja 2 register, records
po-|kus|-a 5 temptation <kusić ~NOM:zero #(faded)|tempt
subiektywny 6 subjective
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
na-|pierdalać 28 to beat, to bash (vulgar); to hurt like hell (vulgar); (się) to fight (vulgar) <pierdolić #(faded)
za-|o-|patrzyć 15 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
przeciw-|stawić 44 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 243 to soothe, ease <łagodzić =łagodzić #done
Edyta 21 a woman’s name
po-|krew|-ny 0 related, akin <krewny #along|blood|of …
szczupły 145 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
ze-|strzelić 56 to shoot down <strzelić #down|shoot
jagielloński 7 Jagiellonian (a royal family; the university in Kraków)
osioł 934 donkey; ass, idiot
szal|-eniec 522 madman <szalony #mad|one who
konkret 9 hard fact, specific detail
bó|-stwo 14 deity <bóg ~SFX:stwo
profil|-owy 0 profile (zdjęcie profilowe: profile picture) <profil ~ADJ:owy
dok 13 dock
Sztokholm 105 Stockholm
Tatar 25 Tatar
hamburger 378 hamburger
diagnostyka 24 diagnostics <diagnoza
herba|t|-ka 1 (cup of) tea <herbata ~DIM:fn
bank|-ier 25 banker <bank #bank|one who
stróż 420 caretaker, watchman; (anioł stróż) guardian angel
dojrzewa|-nie 4 puberty; ripening <dojrzewać ~NOM:vn
prus|-ki 7 Prussian <Prusy ~ADJ:ski
śnież|-ka 1 snowball <śnieg ~SFX:owka #snow|thing
prze-|kształc|-ać 11 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <przekształcić =przekształcić ~ASP:ipf #||keep …ing
komplikacja 2 complication
profilaktyka 24 prevention (of disease)
ob-|ycz|-aj|-owy 0 of manners, moral; (film obyczajowy) drama of everyday life <obyczaj ~ADJ:owy
szkoc|-ki 7 Scottish <Szkocja ~ADJ:ski
obraz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 1 skirmish
po-|da|-ż 96 supply (in economics) <podać #to||(noun)
po-|krzywdz|-ony 31 wronged; (the) injured party <pokrzywdzić ~PART:ny #done|harm
cerkiew 379 Orthodox church
arkusz 54 sheet (of paper)
rabin 49 rabbi
wiewiórka 1 squirrel
serdecz|-ny 6 warm, hearty <serce ~ADJ:ny
fabr|-ycz|-ny 0 factory <fabryka ~ADJ:ny
prze-|spać 1009 to sleep through; (się) to have a sleep; to sleep (with: z; informal) <spać #through
Einstein 58 Einstein
kryminal|-ista 36 criminal <kryminał ~INTL:ista #criminal|-ist
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 116 to permit, to allow <zezwolić =zezwolić
drażnić 331 to irritate; to tease
atmosfer|-yczny 0 atmospheric, weather (as in weather conditions) <atmosfera ~INTL:yczny
wy-|płacać 11 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 36 racist <rasa ~INTL:ista
argument|-acja 2 reasoning, arguments <argument ~INTL:cja
wokalistka 1 singer, vocalist (a woman)
rewanż 72 return match; return favour
rezydent 34 junior doctor (in specialist training); holiday rep
za-|łapać 189 to catch on (informal) <łapać #(faded)
walut|-owy 0 currency <waluta ~ADJ:owy
kogut 530 cockerel, rooster
rekompensata 21 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ić #active|make
maszerować 46 to march <marsz
poł|-ów|-ka 1 half; half a litre of vodka (informal) <połowa ~DIM:fn
nałóg 237 addiction, bad habit
nie-|wydol|-ność 8 failure (of an organ) #not|cope
ob-|ciążyć 15 to load, burden; to charge <ciążyć =obciążać #all over
pingwin 68 penguin
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
przewyższać 128 to exceed, surpass =przewyższyć
w-|skoczyć 112 to jump in, hop on <skoczyć =wskakiwać #in
kwarantanna 5 quarantine
nieustanny 0 incessant
pod-|niec|-ać 19 to excite, to arouse; (się) to get excited <podniecić =podniecić ~ASP:ipf #up|kindle|(verb)
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
walor 30 merit, virtue (of a thing)
o-|mów|-ienie 4 discussion <omówić ~NOM:vn
gimnastyka 24 gymnastics, exercise
po-|ciesz|-ać 19 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf #||keep …ing
bystry 287 sharp, quick-witted; swift (of a river)
królewna 264 princess, king’s daughter <król
pedofil|-ia 2 paedophilia <pedofil #|(noun)
pies|-ki 7 dog’s; miserable (informal) <pies ~ADJ:ski
armata 21 cannon
wzor|-ować 12 to model, to pattern (on: na); (się) to model oneself (on: na) <wzór ~VRB:ować
mail|-owy 0 email (adres mailowy) <mail ~ADJ:owy
słon|-ko 53 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 15 to dip, immerse; (się) to dive, to go under =zanurzać
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
konsul 111 consul
przy-|słowi|-e 1017 proverb <słowo #close by|word
za-|boleć 1206 to hurt, to ache <boleć =boleć #starting
cip|-ka 1 pussy (vulgar) <cipa ~DIM:fn
skocz|-nia 39 ski jump (the hill) <skok ~SFX:place
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
po-|zdrow|-ić 190 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
realist|-yczny 0 realistic <realista ~INTL:yczny
Holender 367 Dutchman
ziom 1249 mate, bro (slang)
uprzywilejowany 0 privileged <przywilej
o-|świat|-owy 0 educational <oświata ~ADJ:owy
felieton 3 column (in a newspaper)
wy-|trwa|-ł|-ość 8 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-cz|-y 18 deadly, killer <zabójca #to death|a beating|one who|(adjective)
medytacja 2 meditation
luster|-ko 53 small mirror <lustro ~DIM:fn
pokora 223 humility
po-|lep|-sz|-yć 15 to improve; (się) to get better, to improve <lepszy =polepszać ~VRB:ić #make
rozpoznaw|-alny 0 recognisable, well known <rozpoznawać ~ADJ:alny
s-|chud|-nąć 353 to lose weight <chudnąć =chudnąć ~ASP:pf
praw|-dz|-iw|-ość 8 truth, genuineness <prawdziwy ~SFX:osc
sosna 606 pine, pine tree
tramwaj|-owy 0 tram <tramwaj ~ADJ:owy
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
bankru|-ctwo 14 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 94 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <dostosować =dostosować ~ASP:ipf
Somalia 40 Somalia
cesar|-stwo 14 empire <cesarz ~SFX:stwo
psychopata 92 psychopath
recykling 13 recycling
antysemityzm 3 anti-Semitism
od-|śwież|-yć 15 to refresh, freshen up; (się) to freshen up <świeży =odświeżać ~VRB:ić #again
bazylika 24 basilica
od-|pierdalać 22 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <odpierdolić =odpierdolić ~ASP:ipf
trój|-ca 26 trinity #three|(noun)
drgać 62 to tremble, vibrate =drgnąć
scenarzysta 36 screenwriter <scenariusz
po-|chów|-ek 29 burial <pochować ~NOM:ek
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 2 degradation; demotion
znamię 252 birthmark; mark, stigma (bookish)
laborator|-yjny 0 laboratory <laboratorium ~INTL:yjny
s-|przeciw|-ić 180 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
ekspresja 2 expression
szyld 35 shop sign, signboard
ucisk 13 pressure; oppression
wrota 1183 gates (large)
szczelina 5 crack, gap
kelner 25 waiter
po-|szerz|-ać 11 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf #||keep …ing
gardzić 281 to despise =wzgardzić
dziedzic 99 heir; squire
szkod|-nik 52 pest <szkodzić ~SFX:nik
guru 407 guru
pionek 488 pawn
s-|po-|krew|-n|-iony 31 related (by blood) <pokrewny ~PART:ny #together|along|blood|of …|…-ed
elektr|-o-|magnet|-yczny 0 electromagnetic <magnetyczny ~CMP:compound #electric||magnet
Bug 670 the Bug (a river, on the eastern border)
spontaniczny 0 spontaneous
prze-|słuchać 37 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
oznajmić 41 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
bania 39 round vessel, bulge; (do bani) rubbish, no good (informal)
w-|trącać 23 to throw in (a remark); (się) to interfere <wtrącić =wtrącić ~ASP:ipf
separ|-acja 2 separation (of a couple) <separować ~INTL:cja
hybryda 33 hybrid
z-|wołać 37 to call together, convene <wołać =zwoływać #together
prze-|wid|-ywa|-nie 4 prediction, forecast <przewidywać ~NOM:vn
pod-|wład|-ny 206 subordinate <władza ~NPFX:place #under|power|of …
kolumbij|-ski 7 Colombian <Kolumbia ~ADJ:ski
jeż 214 hedgehog
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
za-|klę|-cie 45 spell <zakląć ~NOM:vn
odbyt 9 anus
głęb|-ia 39 depth, the deep <głęboki #|(noun)
rękaw|-ica 26 mitten, heavy glove <ręka #sleeve|thing
lok|-ator 25 tenant, resident <lokować #|one who
peron 3 platform (at a station)
z-|nik|-omy 0 negligible, very small (of a chance, an amount) <znikać #||(adjective)
dreszcz 82 shiver
haker 25 hacker
olbrzym 49 giant
labirynt 9 maze, labyrinth
rezolucja 2 resolution (of a body)
inwigilacja 2 surveillance
kombinezon 3 overalls; space suit, wetsuit
nurk|-ować 46 to dive <nurek =zanurkować ~VRB:ować
Kair 247 Cairo
utknąć 70 to get stuck
tętn|-ica 26 artery <tętno #pulse|thing
fach 89 trade, profession
stek 449 steak
polec 340 to fall, be killed (in battle)
w-|budować 10 to build in <budować =wbudowywać #in
szantaż 82 blackmail
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
wulgarny 6 vulgar
ptasz|-ek 119 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 17 reader (the device) <czytać ~SFX:nik
bak 17 petrol tank
roz-|puścić 107 to dissolve, melt (something); to let down (one’s hair); to spoil (a child); (się) to dissolve, melt <puścić =rozpuszczać #apart
prze-|pust|-ka 1 pass, permit <przepuścić ~NOM:ek
chc|-iw|-ość 8 greed <chciwy ~SFX:osc
przejażdż|-ka 1 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
nie-|wiad|-om|-a 152 unknown (quantity) <niewiadomy
pazur 42 claw
motoryzac|-yjny 0 motor, automotive <motoryzacja ~INTL:yjny
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
burta 21 side (of a ship)
po-|jedna|-nie 4 reconciliation <pojednać ~NOM:vn
roz-|walać 19 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 130 poker (the card game)
w-|płacić 74 to pay in <płacić =wpłacać
bodziec 659 stimulus
kształc|-ić 305 to educate, train <kształt =wykształcić #|(verb)
współ|rzęd|-na 226 coordinate #co-|row|of …
rdzen|-ny 6 native, indigenous <rdzeń ~ADJ:ny
boks|-er 25 boxer <boks #|one who
po-|ślad|-ek 20 buttock <ślad #behind||thing
kryminał 48 crime novel, crime film; prison (informal)
rys 3 feature, trait; outline
wad|-liwy 0 faulty, defective <wada ~ADJ:liwy
prostytucja 2 prostitution
z-|rujn|-ować 10 to ruin, wreck <rujnować =rujnować #done
wykraczać 19 to go beyond (poza)
garderoba 232 wardrobe, clothes; dressing room
wywiadowczy 18 intelligence (as in intelligence service) <wywiad
upośledzony 31 disabled, handicapped
s-|kład|-owa 226 component (in maths) <składać #together|put|(noun)
prezenter 25 presenter (TV, radio)
s-|kurcz 82 cramp; contraction <skurczyć ~NOM:zero #done|shrink
fuzja 2 merger, fusion
s-|płat|-a 21 repayment <spłacić ~NOM:zero
kadłub 71 hull, fuselage
aluminium 65 aluminium
czworo 217 four (children, or a mixed group)
molestowanie 422 harassment, molestation
wy-|chow|-an|-ek 81 former pupil; child in care <wychować #to the end|rear|…-ed|one who
ob-|jawiać 19 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 3 line (of a poem)
nazizm 3 Nazism
optym|-ist|-yczny 6 optimistic <optymista ~INTL:yczny
papryka 24 pepper (the vegetable); paprika
bandera 27 flag (of a ship)
wizyt|-ówka 1 business card <wizyta ~SFX:owka #visit|thing
pędzić 212 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 4 bleeding <krwawić ~NOM:vn
skurwiel 84 bastard (vulgar) <kurwa
po-|budzić 61 to stimulate <budzić =pobudzać #(faded)
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
prać 992 to wash (clothes) =wyprać
nie-|toler|-ancja 2 intolerance <tolerancja ~ADJ:neg
tchórz 99 coward
od-|zysk|-iwać 135 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
ode-|prze|-ć 566 to repel, to beat back; to retort =odpierać #back|push
ryb|-a|-cki 7 fishing, fisherman’s <rybak ~ADJ:ski
uczestnicz|-ka 1 participant (a woman) <uczestnik ~SFX:fem
od-|walić 179 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <walić =odwalać #off
od-|lecieć 194 to fly away, to take off <lecieć =odlatywać #away
recepcja 2 reception (desk)
roz-|myślać 23 to ponder <myśleć #in all directions
wiedźm|-in 49 witcher (in the books of Andrzej Sapkowski) <wiedźma #witch|one who
wy-|rywać 11 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 11 to use up, to consume; to wear out; (się) to wear out, to get used up <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 925 lead (the metal)
strzał|-ka 1 arrow (the sign); dart <strzała ~DIM:fn
zamierz|-ony 31 intended, deliberate <zamierzać ~PART:ny
ekspres|-owy 0 express <ekspres ~ADJ:owy #express|of …
asfalt 9 asphalt
nie-|wy-|starcz|-ający 18 insufficient <wystarczający ~ADJ:neg
arsenał 48 arsenal
prestiż 82 prestige
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 50 unpleasant <miły ~ADJ:neg
leś|-nictwo 14 forestry <las ~SFX:stwo
czu|-ły 144 tender; sensitive <czuć #|…-ed
przy-|czepić 44 to attach, to fasten; (się) to stick, to cling (to: do); to pick on (do) (informal) <czepić =przyczepiać #onto
cud|-ny 6 lovely, wonderful <cud ~ADJ:ny
dynia 231 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
nękać 11 to plague, harass
bliźn|-i 653 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 12 to qualify, to classify =zakwalifikować
u-|god|-a 114 settlement (out of court) <godzić ~NOM:zero #done|reconcile
enzym 3 enzyme
łuska 1 scale (of a fish); husk
do-|radz|-ić 501 to advise <radzić =doradzać #to someone
wierzchołek 20 top, peak; vertex <wierzch
sznur|-ek 20 string, cord <sznur ~DIM:m
zdechnąć 147 to die (of an animal) =zdychać
chips 182 crisp, potato chip
za-|pan|-ować 91 to set in, to begin to reign; to get under control <panować #start
o-|strzec 393 to warn (of: przed) <strzec =ostrzegać #(faded)
toalet|-owy 0 toilet <toaleta ~ADJ:owy
gęś 515 goose
za-|strzyk 13 injection <strzykać #in
atlas 3 atlas
nie-|wiedz|-a 188 ignorance <wiedza ~ADJ:neg
syndrom 3 syndrome
kwantowy 0 quantum
sód 93 sodium
za-|rządz|-ić 61 to order, to decree <rządzić =zarządzać #done
ulubi|-eniec 156 favourite, pet <ulubiony #be fond of|one who
zanikać 19 to fade away, disappear =zaniknąć
klejnot 9 jewel
drżeć 726 to tremble, to shiver =zadrżeć
ryś 603 lynx
estetycz|-ny 6 aesthetic, pleasing to the eye <estetyka ~ADJ:ny
za-|wieźć 351 to take, drive (to a place) <wieźć =zawozić #to a place
bolszewi|-cki 7 Bolshevik <bolszewik ~ADJ:ski
marynarz 32 sailor
Haiti 139 Haiti
Oslo 139 Oslo
bab|-eczka 1 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
śmiały 1101 bold, daring
głos|-owy 0 voice, vocal <głos ~ADJ:owy
Mojżesz 99 Moses
o-|świadcz|-ać 128 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf #||keep …ing
za-|stęp|-stwo 14 substitution; stand-in <zastąpić ~SFX:stwo
optymalny 6 optimal, best
kruch|-y 403 fragile, brittle; crumbly, crisp <kruszyć
folder 30 folder; brochure
dyktować 63 to dictate =podyktować
przy-|leg|-ać 19 to adjoin, to fit closely (to: do) <leżeć #close|lie|(verb)
ceramika 24 pottery, ceramics
pedagogika 24 pedagogy
akwarium 65 aquarium, fish tank
prze-|szczep 3 transplant <przeszczepić #across|graft
komin|-ek 20 fireplace <komin ~DIM:m
indonezyj|-ski 7 Indonesian <Indonezja ~ADJ:ski
bukiet 9 bouquet
buz|-iak 52 kiss (informal) <buzia #|thing
macierzysty 88 home, parent (of a unit, a port); (komórka macierzysta) stem cell
deweloper 25 property developer
kler 30 the clergy (often contemptuous)
prze-|lecieć 439 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 124 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 46 to manage, to run (a farm) <gospodarz ~VRB:ować
bunkier 672 bunker
do-|płat|-a 21 extra charge; subsidy <dopłacić ~NOM:zero
apostol|-ski 7 apostolic <apostoł ~ADJ:ski
tajski 7 Thai
kawaleria 2 cavalry
ekspres 3 coffee machine; express (train)
Luksemburg 197 Luxembourg
rubel 415 rouble
bóbr 662 beaver
zagrywka 1 serve (in volleyball); ploy <zagrać
kanaliz|-acja 2 sewers, plumbing <kanał ~INTL:cja
mas|-eczka 1 face mask <maska ~DIM:fn
istny 0 veritable, real
bocz|-ek 29 bacon <bok ~DIM:m
przy-|wiąza|-nie 4 attachment <przywiązać ~NOM:vn
s-|puścić 107 to lower, drop; to let out; to flush <puścić =spuszczać #down
ram|-ka 1 frame; box (on a page) <rama ~DIM:fn
hipokryta 92 hypocrite
wyśmienity 134 excellent, exquisite
w-|płat|-a 21 payment (into an account) <wpłacić #in
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
skrypt 9 script (in computing); lecture notes
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 4 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 115 customs duty
precedens 3 precedent
zacny 6 worthy, fine
elektr|-yka 24 the electrics, wiring; electrical engineering <elektryk ~INTL:yka #electric
łopata 21 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
wy-|zna|-ni|-owy 0 denominational, religious <wyznanie ~ADJ:owy
urzęd|-ować 151 to be in office; to hold office hours <urząd ~VRB:ować
sztorm 3 storm (at sea)
niebios|-a 314 the heavens <niebo
projekcja 2 screening (of a film); projection
okupant 34 occupier (of a country)
implementacja 2 implementation
za-|top|-ić 44 to sink (a ship); to flood; (się) to lose oneself, to become absorbed (in: w) <topić =zatapiać #over
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 1 olive; baby oil <oliwa #olive|thing
bojkot 9 boycott
intelektualista 36 intellectual
import|-ować 12 to import <import ~VRB:ować
edytor 42 editor (a program for texts or pictures)
drabina 5 ladder
uporać 365 (się) to deal with, to cope with
umorzyć 268 to write off (a debt); to discontinue (proceedings) =umarzać
ryb|-ny 0 fish <ryba ~ADJ:ny
wy-|dźwięk 13 overall message, tone (of a text, an event) <dźwięk #out
patolog|-iczny 0 pathological <patologia ~INTL:yczny
czuj|-ny 6 watchful, vigilant <czuć ~ADJ:ny
chorwac|-ki 7 Croatian <Chorwacja ~ADJ:ski
astronauta 92 astronaut
siarka 1 sulphur
kopuła 126 dome
real|-izm 3 realism <realny ~INTL:ista
kraj|obraz|-owy 0 landscape, scenic <krajobraz ~ADJ:owy
przełęcz 96 mountain pass
kosa 5 scythe; spit of sand
ciężar|-ny 0 pregnant <ciężar ~ADJ:ny
kort 9 (tennis) court
suweren 49 sovereign (whoever holds the power)
na-|wierzch|-nia 39 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
Hel 161 Hel (a peninsula and town by the Baltic)
styczni|-owy 0 January <styczeń ~ADJ:owy
problematyczny 0 problematic <problem
orzesz|-ek 20 small nut, peanut <orzech ~DIM:m
u-|za-|sad|-n|-iać 11 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
grom 3 thunderbolt
młodzieniec 551 young man, youth (bookish) <młody
Eliza 5 a woman’s name
dziw 3 wonder, marvel (nie dziw, że: no wonder that)
strajk|-ować 151 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 4 simplification <uprościć ~NOM:vn
relaks 3 relaxation
współ-|za-|łoż|-yciel 84 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
względ|-ny 0 relative <wzgląd ~ADJ:ny
bark 13 shoulder
wenec|-ki 7 Venetian <Wenecja ~ADJ:ski
gówn|-iarz 32 brat, snotty kid (crude) <gówno ~SFX:arz
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
za-|nik 13 disappearance, loss (zanik pamięci: loss of memory) <zanikać ~NOM:zero #(faded)|fade
ob-|niż|-ka 1 reduction, cut (in prices, in pay) <obniżyć ~NOM:ek
strzel|-ec|-ki 7 shooting, rifle <strzelec ~ADJ:ski
cent 183 cent
wy-|prost|-ować 10 to straighten; (się) to straighten up <prostować =prostować #done|straight|make
odbior|-nik 17 receiver, set (a radio, a TV) <odbierać ~SFX:nik
encyklopedia 2 encyclopaedia
tęskn|-ota 21 longing, yearning (for: za) <tęsknić
korporac|-yjny 0 corporate <korporacja ~INTL:yjny
karzeł 792 dwarf (offensive of a person)
o-|sądz|-ić 61 to judge <sądzić =osądzać #(faded)|judge|(verb)
dech 708 breath
Krzyż|-ak 16 Teutonic Knight <krzyż #cross|one with
ankiet|-owany 206 person polled, respondent <ankietować ~PART:ny #survey|…-ed
za-|palać 11 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <zapalić =zapalić ~ASP:ipf #starting|burn
z-|nie-|chęc|-ić 74 to discourage; (się) to lose heart <niechęć =zniechęcać #make|not|willingness|(verb)
pion 3 vertical; department
pęknię|-cie 45 crack <pęknąć ~NOM:vn
smuc|-ić 529 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 3 truce #|take
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
na-|ucz|-yciel|-ski 7 teacher’s, teaching <nauczyciel ~ADJ:ski
kazachski 7 Kazakh <Kazachstan
częstochow|-ski 7 of Częstochowa <Częstochowa ~ADJ:ski
nad-|leś|-nictwo 14 forest district (and its office) <las ~SFX:stwo #over|forest
artyleria 2 artillery
panda 33 panda
szajs 3 rubbish, junk (informal)
bryła 126 lump, solid
rzemiosło 1032 craft, trade
nawigacja 2 navigation; satnav
novum 65 novelty
na-|ładować 10 to load; to charge (a battery); (się) to charge up, to be charged <ładować =ładować ~ASP:pf
siekiera 27 axe
ork 928 orc
grad 35 hail
budow|-niczy 668 builder <budować #build|one who
respondent 34 respondent (in a survey)
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 4 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 73 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 4 acceleration <przyspieszyć ~NOM:vn
wy-|ścig|-owy 0 racing <wyścig ~ADJ:owy
reflektor 42 headlight; spotlight
po-|ciesz|-yć 15 to comfort, to console, to cheer up <cieszyć =pocieszać #done
za-|świadcz|-enie 4 certificate <zaświadczyć ~NOM:vn
publika 24 audience (informal)
o-|sad|-nik 16 settler <osada ~SFX:nik
odnoś|-nik 17 reference, link <odnosić ~SFX:nik
materac 859 mattress
przywoływać 94 to call, summon; to bring to mind =przywołać
pionier 25 pioneer
ortografia 2 spelling
roz-|biór 83 partition (of a country: rozbiory Polski) <rozebrać ~NOM:zero
żniwo 14 harvest; toll
po-|włok|-a 24 coating, layer #over|drag
łowić 542 to catch, hunt; (ryby) to fish =złowić
obydwoje 333 both (a man and a woman)
u-|mar|-ły 1139 dead person <umrzeć ~PART:ly #away|die|that has …
par|-ówka 1 frankfurter, thin sausage <para #steam
holokaust 85 (Holokaust) the Holocaust
billboard 35 billboard, hoarding
łazić 848 to traipse about; to climb, clamber
od-|strasz|-ać 19 to scare off, to put off, to deter <odstraszyć =odstraszyć ~ASP:ipf #||keep …ing
analogia 2 analogy
elit|-arny 0 elite, exclusive <elita ~INTL:alny
nostalgia 2 nostalgia
prze-|wijać 11 to rewind, to scroll; to change (a baby) <wić =przewinąć #over again
now|-o-|czes|-n|-ość 8 modernity <nowoczesny ~SFX:osc
ekolog 736 environmentalist; ecologist <ekologia
po-|więk|-sz|-enie 4 enlargement <powiększyć ~NOM:vn
machina 5 machine, machinery (of war, of the state)
dyrektor|-ka 1 headmistress, director (a woman) <dyrektor ~SFX:fem
szop|-ka 1 nativity scene; farce <szopa ~DIM:fn
pycha 131 pride, conceit; (food) yum!
olej|-ek 29 oil (essential, for the skin) <olej ~DIM:m
o-|lewać 38 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
staż|-ysta 36 trainee, intern <staż ~INTL:ista
z-|bocz|-e 101 slope, hillside <bok #off
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
wrona 5 crow
u-|zbierać 37 to collect, to save up (a certain amount) <zbierać #managing it
zasypiać 23 to fall asleep <zasnąć =zasnąć
mal|-eństwo 14 little one, baby <mały ~SFX:stwo
nieoczekiwany 0 unexpected <oczekiwać
sezon|-owy 0 seasonal <sezon ~ADJ:owy
z-|jawić 180 (się) to turn up, to appear <jawić =zjawiać #done
wiąz|-ka 1 beam (of light); bundle <wiązać ~NOM:ek
za-|dup|-ie 79 the back of beyond, the middle of nowhere (vulgar) <dupa ~NPFX:place #behind|arse|place
za-|pis|-ek 29 note, jotting <zapisać ~NOM:ek
plebiscyt 9 poll, plebiscite
daw|-ca 47 donor <dawać ~SFX:agent
Alaska 171 Alaska
eksperyment|-alny 0 experimental <eksperyment ~INTL:alny
proceder 30 (shady) business, practice
wy-|rzut|-nia 39 launcher (for rockets) <wyrzucić #out|throw|thing for
dziecin|-ny 6 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 47 suicide (the person) <bić ~CMP:compound #self||killing
syntetyczny 0 synthetic
rysa 5 scratch, crack
ekspertyza 5 expert’s report <ekspert
instalować 63 to install =zainstalować
z-|diagnoz|-ować 10 to diagnose <diagnozować =diagnozować #done
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
sikać 62 to pee (informal)
lotos 3 lotus
pomp|-ować 12 to pump <pompa =napompować ~VRB:ować
fascynować 133 to fascinate; (się) to be fascinated =zafascynować
intryga 64 intrigue, plot
szturm 3 storming, assault
po-|rząd|-k|-owy 0 ordinal; order-keeping (of stewards) <porządek ~ADJ:owy
struna 5 string (of an instrument)
prze-|szkol|-ić 313 to train (staff) <szkolić #done
ś-|ciskać 11 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
emirat 9 emirate
wy-|miot|-y 87 vomiting <wymiotować #out|throw
liturgia 2 liturgy
na-|grob|-ek 20 gravestone, tomb <grób #on|grave|(noun)
kapitał|-owy 0 capital (in finance) <kapitał ~ADJ:owy
ząb|-ek 20 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 135 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
niszcz|-yciel 141 destroyer <niszczyć ~SFX:agent #destroy|one who
delegat 34 delegate
antologia 2 anthology
szóst|-ka 1 six, number six; top mark (at school) <sześć #|thing
s-|chron 3 shelter, bunker <schronić ~NOM:zero
kred|-ka 1 crayon, coloured pencil <kreda ~DIM:fn
dyscyplin|-arny 0 disciplinary <dyscyplina ~INTL:alny
rzadk|-ość 8 rarity <rzadki ~SFX:osc
szal 141 shawl, scarf
filologia 2 the study of a language and its literature (filologia polska: Polish studies)
szariat 9 sharia
mal|-ar|-ski 7 painter’s, painting <malarz ~ADJ:ski
potas 3 potassium
równ|-ać 23 to level, to equate; (się) to equal <równy =zrównać #|(verb)
dialekt 9 dialect
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 84 saviour
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
ufo 51 UFO
karnawał 48 carnival
za-|kwater|-owa|-nie 4 accommodation <zakwaterować ~NOM:vn
banalny 6 trite, commonplace; trivial, very easy
spec 99 expert, ace (informal)
bunt|-ownik 16 rebel <bunt ~SFX:nik
unikatowy 0 unique
pobudzać 11 to stimulate =pobudzić
maksimum 65 maximum
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
punkt|-owy 0 points; spot <punkt ~ADJ:owy
z-|wiąz|-k|-owy 0 trade-union <związek ~ADJ:owy
krokodyl 302 crocodile
Uzbekistan 105 Uzbekistan
u-|prośc|-ić 107 to simplify <prosty =upraszczać ~VRB:ić #make
fauna 5 fauna, animals (of a region)
za-|czekać 97 to wait (for: na) <czekać #done
s-|późni|-ony 31 late, delayed <spóźnić ~PART:ny
szablon 3 template, stencil
symbol|-ika 24 symbolism <symbol ~INTL:yka
za-|pak|-ować 10 to pack, wrap up <pakować =pakować #done
nietoperz 214 bat (the animal)
Bukareszt 211 Bucharest
osiemnaście 216 eighteen
roz-|mieszcz|-enie 4 distribution, layout <rozmieścić ~NOM:vn #around|place
po-|grom 3 pogrom; crushing defeat <pogromić #(faded)|thunder
symptom 3 symptom
tanc|-er|-ka 1 dancer (a woman) <tancerz ~SFX:fem
autentyczn|-ość 8 authenticity <autentyczny ~SFX:osc
admirał 203 admiral
gruźlica 26 tuberculosis
weto 148 veto
zwiedzić 61 to visit, to tour =zwiedzać
tuzin 71 dozen
ewidentny 0 evident, obvious
wy-|głasz|-ać 11 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf #||keep …ing
macedoń|-ski 7 Macedonian <Macedonia ~ADJ:ski
przyzwoit|-ość 8 decency <przyzwoity ~SFX:osc
restrukturyzacja 2 restructuring
piach 89 sand (informal) <piasek
pół|kula 86 hemisphere <kula ~CMP:number #half|sphere
judaizm 3 Judaism
przy-|wołać 37 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 15 to dress (a wound) <patrzeć =opatrywać #all around
po-|trój|-ny 0 triple <trzy ~ADJ:ny #(faded)|three
szyj|-ka 1 neck (of a bottle) <szyja ~DIM:fn
karp 339 carp
wy-|zdrow|-ieć 165 to recover, get well <zdrowieć =zdrowieć #to the end
dziur|-ka 1 a little hole <dziura ~DIM:fn
za-|meldować 10 to report; to register (an address); (się) to check in (at a hotel); to report (to somebody) <meldować =meldować ~ASP:pf
za-|orać 1220 to plough; to crush (in an argument) (informal) <orać =orać #all over
dyskoteka 24 disco
przed-|dzień 1001 the day before, eve <dzień #before|day
dokładn|-ość 8 accuracy, precision <dokładny ~SFX:osc
roz-|liczyć 15 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
boj|-ówka 1 gang of thugs (political, or football fans); (bojówki) cargo trousers <bój
wzrok|-owy 0 visual, optic <wzrok ~ADJ:owy
geometria 2 geometry
Azjat|-a 92 Asian (a man) <Azja
aglomeracja 2 conurbation, metropolitan area
nie-|zrozumia|-ły 50 incomprehensible <zrozumiały ~ADJ:neg
s-|chorz|-enie 4 ailment, condition <chory #done||(noun)
więzy 87 bonds, ties
marchew 535 carrot, carrots
po-|mysł|-owy 43 inventive, ingenious <pomysł ~ADJ:owy
Syryj|-czyk 16 Syrian <Syria ~SFX:inhab
za-|mroz|-ić 159 to freeze (something) <mrozić =zamrażać #all over
nad-|wyż|-ka 1 surplus #over|high|thing
wizualizacja 2 visualisation
prze-|wlek|-ły 50 chronic, long-drawn-out <wlec #through|drag|…-ed
chemi|-o-|terapia 2 chemotherapy <terapia ~CMP:compound #chemistry||therapy
myśliw|-ski 7 hunting; (samolot myśliwski) fighter plane <myśliwy ~ADJ:ski
seksizm 3 sexism
Cambridge 139 Cambridge
mentor 25 mentor
Indiana 106 Indiana (a US state)
tele|nowel|-a 86 soap opera <nowela ~CMP:compound #TV|short story
góral 84 highlander <góra
pomysł|-o-|daw|-ca 47 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 1 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
absolwent|-ka 1 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 8 perfection <doskonały ~SFX:osc
admin 49 admin (of a website, informal)
kompetentny 6 competent
poprzedzić 61 to precede =poprzedzać
po-|gratulować 67 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 45 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 419 to grumble, whine; to dawdle
elektr|-yczn|-ość 8 electricity <elektryczny ~SFX:osc
ulicz|-ka 1 lane, small street <ulica ~DIM:fn
brzusz|-ek 20 tummy; (brzuszki) sit-ups <brzuch ~DIM:m
pałka 1 club, truncheon
przykr|-ość 8 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 46 to stroll, go for a walk <spacer ~VRB:ować
nalegać 23 to insist, press
mentalny 0 mental
karuzela 86 merry-go-round, roundabout
analog|-iczny 0 analogous, similar <analogia ~INTL:yczny
emerytowany 0 retired <emeryt
kabl|-owy 0 cable <kabel ~ADJ:owy
wz-|rusz|-ający 18 moving, touching <wzruszać ~PART:acy
Bangladesz 161 Bangladesh
wał|-ek 20 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 1 tissue, handkerchief <chustka ~DIM:fn
na-|rod|-owiec 108 nationalist <narodowy ~SFX:agent
przy-|tłacz|-ać 128 to overwhelm, to weigh down <przytłoczyć =przytłoczyć ~ASP:ipf #||keep …ing
kaptur 42 hood
do-|gonić 117 to catch up with <gonić =doganiać #as far as
Bałkany 87 the Balkans
obiec|-ujący 18 promising <obiecywać ~PART:acy
przy-|bliż|-ać 11 to bring closer; to explain, to outline; (się) to come closer <przybliżyć =przybliżyć ~ASP:ipf #||keep …ing
kompromit|-acja 2 disgrace, embarrassment <kompromitować ~INTL:cja
ob-|liczyć 15 to calculate, work out <liczyć =obliczać #all around
wy-|zw|-isko 66 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
u-|zdrow|-ić 190 to heal, to cure <zdrowy =uzdrawiać ~VRB:ić #make
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
żegl|-arz 32 sailor <żagiel ~SFX:arz #sail|one who
relacjon|-ować 12 to report, to cover (an event) <relacja =zrelacjonować #report|(verb)
kant 9 edge; swindle (informal)
demonstr|-ant 34 demonstrator, protester <demonstrować #|one who
wiecz|-n|-ość 8 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, paving
z-|wari|-ować 91 to go mad, go crazy <wariować =wariować #done|mad|(verb)
neurolog|-iczny 0 neurological <neurolog ~INTL:yczny
tytoń 1130 tobacco
sło|-ny 1055 salty <sól ~ADJ:ny #salt
rozstrzygnąć 90 to settle, to decide, to resolve =rozstrzygać
o-|cal|-eć 165 to survive, to be saved <cały #make||become
strzel|-nica 26 shooting range <strzelać #|thing
Irland|-czyk 16 Irishman <Irlandia ~SFX:inhab
wróżyć 235 to tell fortunes; to bode =powróżyć
żar 30 glow, heat, embers
wy-|żyw|-ienie 4 board, food <wyżywić ~NOM:vn
poznaw|-czy 18 cognitive <poznawać #|(adjective)
s-|płacać 11 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamk|-owy 0 castle <zamek ~ADJ:owy
zamiłowanie 4 passion, fondness
imigrac|-yjny 0 immigration <imigracja ~INTL:yjny
s-|pal|-in|-owy 0 petrol or diesel (of an engine), internal-combustion <spaliny ~ADJ:owy
hybryd|-owy 0 hybrid <hybryda ~ADJ:owy
Tybet 211 Tibet
sensac|-yjny 0 sensational; (film sensacyjny) thriller <sensacja ~INTL:yjny
muszla 255 shell; toilet bowl
o-|słab|-iać 11 to weaken <osłabić =osłabić ~ASP:ipf #||keep …ing
hodowl|-any 0 farmed, breeding <hodować ~PART:ny
czu|-ł|-ość 8 tenderness; sensitivity <czuły ~SFX:osc
film|-ować 63 to film <film =sfilmować ~VRB:ować
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 572 to rob <kraść =okradać #all over
wielb|-iciel 84 admirer, fan <wielbić ~SFX:agent
szpik 13 (bone) marrow
milion|-owy 0 of a million, worth millions <milion ~ADJ:owy
u-|sprawiedliw|-ić 44 to justify, to excuse; (się) to make excuses, to justify oneself <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
mit|-yczny 0 mythical <mit ~INTL:yczny
znalez|-isko 66 find (by archaeologists) <znaleźć ~SFX:isko
szczekać 19 to bark =zaszczekać
bastion 3 bastion, stronghold
roz-|kwit 9 bloom, heyday <rozkwitnąć ~NOM:zero
wyprzeć 169 to oust; (się) to deny, disown =wypierać
libań|-ski 7 Lebanese <Liban ~ADJ:ski
kotwica 26 anchor
spoiler 42 spoiler
wy-|daj|-ny 6 efficient, productive <wydać ~ADJ:ny
z-|martw|-ić 44 to worry, to upset <martwić =martwić ~ASP:pf
pielęgn|-acja 2 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
niania 559 nanny, childminder
kol|-ec 265 thorn, spike <kłuć
o-|świecić 74 to enlighten; to light up <świecić =oświecać #all around
Litwin 49 Lithuanian (a man) <Litwa
za-|budowa|-nie 4 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
bogacz 32 rich man <bogaty
domniemany 0 alleged, supposed
wokal|-ny 0 vocal <wokal ~ADJ:ny
paluszek 20 small finger (of a child); pretzel stick; (paluszki rybne) fish fingers <palec
teleskop 3 telescope
słow|-ny 6 reliable, true to one’s word; verbal <słowo ~ADJ:ny
o-|bron|-n|-ość 8 defence (of a country) <obronny ~SFX:osc
dziedziniec 196 courtyard
archipelag 13 archipelago
stoł|-ówka 1 canteen <stół
lwow|-ski 7 of Lviv <Lwów ~ADJ:ski
posesja 2 property (house and grounds)
wieniec 196 wreath
trzeźwy 6 sober; clear-headed
tlen|-ek 29 oxide <tlen #oxygen|(noun)
liter|-ka 1 letter (of the alphabet) (affectionate) <litera ~DIM:fn
progresywny 0 progressive
ananas 182 pineapple
skuter 42 scooter (a small motorcycle)
tatrz|-ański 7 Tatra, of the Tatras <Tatry ~ADJ:ski
wir 30 whirl, whirlpool
pol|-sk|-ość 8 Polishness <polski ~SFX:osc
darz|-yć 388 to hold in (trust, affection); literally to gift with <dar #|(verb)
satyr|-yczny 0 satirical <satyra ~INTL:yczny
kryształ|-owy 0 crystal <kryształ ~ADJ:owy
o-|dziedzicz|-yć 15 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 2 precision
zakon|-ny 0 monastic, of a religious order <zakon ~ADJ:ny
konsensus 3 consensus
gazet|-ka 1 leaflet (from a shop); school newspaper <gazeta ~DIM:fn
barka 1 barge
synteza 5 synthesis
u-|mac|-n|-iać 11 to strengthen; (się) to grow stronger <umocnić =umocnić ~ASP:ipf #|||keep …ing
ewolu|-ować 46 to evolve <ewolucja ~VRB:ować
nacja 2 nation (bookish)
ekskluzywny 6 exclusive, luxury
kontynent|-alny 0 continental <kontynent ~INTL:alny
desperacja 2 desperation
skal|-ny 0 rock, rocky <skała ~ADJ:ny
ceram|-iczny 0 ceramic <ceramika ~INTL:yczny
Albania 40 Albania
pochłaniać 11 to absorb, engross; to swallow up =pochłonąć
trzy|-dziest|-y 88 thirtieth <trzydzieści
dzban 71 jug, pitcher
po-|chód 93 march, procession <chodzić #along|walk
nie-|obecny 0 absent <obecny ~ADJ:neg
świr 1107 nutter, weirdo (slang)
ohydny 6 hideous, disgusting
pod-|kreśl|-enie 4 underlining; emphasis <podkreślić ~NOM:vn
wy-|stroić 1200 to dress (somebody) up; (się) to dress up <stroić #out
bocian 68 stork
nie-|dobry 163 bad, not good <dobry ~ADJ:neg
dziewi|-ctwo 14 virginity <dziewica ~SFX:stwo
po-|głęb|-ić 245 to deepen; (się) to deepen, to get worse <głęboki =pogłębiać ~VRB:ić #make
o-|krzyk 13 shout, cry <krzyk #(faded)|shout
dureń 727 fool, idiot
peruw|-iański 7 Peruvian <Peru ~ADJ:ski
step 3 steppe
konspirac|-yjny 0 underground, clandestine <konspiracja ~INTL:yjny
śmiert|-eln|-ość 8 mortality, death rate <śmiertelny ~SFX:osc
kielich 210 goblet, chalice
syrop 3 syrup
uparty 134 stubborn
toksyna 5 toxin
na-|roż|-nik 17 corner; corner sofa <róg ~SFX:nik #on|corner
heroina 5 heroin
dyskryminować 175 to discriminate against
akapit 9 paragraph
s-|tycz|-n|-ość 8 contact <styczny ~SFX:osc
nie-|przyjaciel 889 enemy <przyjaciel ~ADJ:neg
buk 13 beech
przy-|ląd|-ek 20 cape (of land) <ląd #close by|land|(noun)
z-|bocz|-eniec 156 pervert (informal) <zboczony #off|side
żuć 289 to chew (gum)
profesjonal|-izm 3 professionalism <profesjonalny ~INTL:ista
rozstrzygać 11 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
u-|kierunk|-ować 10 to direct, to orient <kierunek ~VRB:ować #make|direction
Dublin 250 Dublin
roz-|przestrzen|-ić 117 to spread; (się) to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
jazz|-owy 0 jazz <jazz ~ADJ:owy
Alpy 95 the Alps
świateł|-ko 53 (little) light <światło ~DIM:fn
cipa 5 cunt (vulgar)
za-|mysł 228 intention, idea <myśl #(faded)|think
po-|modlić 977 (się) to pray <modlić =modlić ~ASP:pf
multimedia 246 multimedia
pokład|-owy 0 on-board <pokład ~ADJ:owy
jedn|-o-|rodzin|-ny 0 detached (of a house), for one family <rodzina ~CMP:compound #one||family
anty-|pol|-ski 7 anti-Polish <polski ~ADJ:ski #against|Polish
festyn 3 fête, open-air party
tuba 5 tube; tuba
szyfr|-ować 175 to encrypt <szyfr =zaszyfrować ~VRB:ować
klap|-ka 1 small flap; flip-flop <klapa ~DIM:fn #flap|little
fałsz 72 falsehood
uciążliwy 43 burdensome, tiresome
u-|miejsc|-owić 454 to place, to locate <miejsce =umiejscawiać #(faded)|place
łoś 541 elk, moose
hindus|-ki 7 Hindu; Indian <Hindus ~ADJ:ski
lawina 5 avalanche
Skandynawia 40 Scandinavia
za-|kopać 136 to bury <kopać =zakopywać #over
doping 13 cheering; doping
win|-o-|gron|-o 14 grape <wino ~CMP:compound #wine||cluster
barw|-nik 17 dye, colouring <barwa ~SFX:nik
renesans 3 Renaissance; revival
plastyka 24 visual arts
stud|-yjny 0 studio <studio ~INTL:yjny
przy-|łapać 136 to catch (in the act) <łapać #on
z-|łoż|-on|-ość 8 complexity <złożony ~SFX:osc
nagradzać 11 to reward, give a prize to <nagrodzić =nagrodzić
do-|radz|-two 14 consultancy, advice <doradca ~SFX:stwo
kon|-ik 52 little horse, pony <koń ~DIM:m
da|-tek 29 donation, contribution <dać ~NOM:ek
rum 3 rum
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
win|-nica 26 vineyard <wino #|thing
roz-|głoś|-nia 39 radio station <rozgłosić ~SFX:place #to many|voice|place for
krw|-aw|-ić 292 to bleed <krwawy ~VRB:ić
form|-aln|-ość 8 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 57 to shock <szokować =szokować #done
widok|-owy 0 scenic, viewing (as in viewing point) <widok ~ADJ:owy
przy-|brzeż|-ny 0 coastal, inshore <brzeg ~ADJ:ny #close by|shore
śledź 418 herring
prze-|różny 6 all kinds of <różny #very
numer|-ek 20 ticket with a number (in a queue) <numer ~DIM:m
sperma 5 sperm
baśń 642 fairy tale
segregacja 2 segregation; sorting
o-|być 241 (się) to do, to manage (without: bez) <być =obywać #(faded)
Hamburg 197 Hamburg
ws-|trząs|-nąć 186 to shake, to shock <trząść =wstrząsać #||(verb)
metabolizm 3 metabolism
obrzydz|-enie 4 disgust <obrzydzić ~NOM:vn
termiczny 0 thermal
agent|-ka 1 agent (a woman) <agent ~SFX:fem
brat|-anek 81 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 272 to come to hate <nienawidzić =nienawidzić ~ASP:pf
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
pancerz 54 armour; shell (of an animal)
wy-|strasz|-yć 123 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 17 determinant, measure <wyznaczyć ~SFX:nik
grodz|-isko 66 hill fort (the remains of one) <gród ~SFX:isko
projekt|-owy 0 project, design <projekt ~ADJ:owy
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 10 to forge, falsify <fałszować =fałszować #done
inicj|-ator 25 initiator, originator <inicjować #|one who
z-|nie-|czul|-enie 4 anaesthetic <znieczulić ~NOM:vn
poufny 6 confidential
księ|-stwo 14 duchy, principality <książę ~SFX:stwo
zezwolić 588 to permit, to allow =zezwalać
plasować 133 (się) to rank, be placed
redakc|-yjny 0 editorial <redakcja ~INTL:yjny
buddyzm 3 Buddhism
wz-|nies|-ienie 4 hill, rise <wznieść ~NOM:vn
od-|walać 28 to do (carelessly, or a great deal of it) (informal); to roll away; (się) to get lost, to leave alone (od) (rude) <odwalić =odwalić ~ASP:ipf
jubileusz 525 jubilee, anniversary
nie-|uf|-n|-ość 8 distrust <nieufny ~SFX:osc
szyna 5 rail; splint
mark|-owy 0 designer, brand-name <marka ~ADJ:owy
komiks|-owy 0 comic-book <komiks ~ADJ:owy
za-|dziwi|-ający 18 amazing <zadziwiać ~PART:acy #done|surprise
grusz|-ka 1 pear <grusza ~DIM:fn
intuicja 2 intuition
biust 85 bust, breasts
ocet 564 vinegar
neutraln|-ość 8 neutrality <neutralny ~SFX:osc
sklep|-owy 0 shop <sklep ~ADJ:owy
walij|-ski 7 Welsh <Walia ~ADJ:ski
prze-|dłuż|-ać 11 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <przedłużyć =przedłużyć ~ASP:ipf #||keep …ing
rekreac|-yjny 0 recreational <rekreacja ~INTL:yjny
kart|-eczka 1 slip of paper, note <kartka ~DIM:fn
sześćdziesiąt 299 sixty
prze-|sz|-ły 50 past <przejść #past|go|…-ed
jedn|-o-|roż|-ec 781 unicorn ~CMP:compound #one||horn
szosa 5 main road, highway
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 241 to cover (a distance), to go through =przebywać
kłopot|-liwy 43 awkward, troublesome <kłopot ~ADJ:liwy
po-|zbierać 37 to pick up, to gather (one after another); (się) to pull oneself together <zbierać #one by one
osob|-ist|-ość 8 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 4 repetition <powtórzyć ~NOM:vn
ciąg|-nik 17 tractor <ciągnąć ~SFX:nik
tytan 3 titanium; titan
grota 21 grotto, cave
laguna 5 lagoon
obrączka 1 wedding ring
intens|-ywn|-ość 8 intensity <intensywny ~SFX:osc
torpeda 33 torpedo
o-|szal|-eć 98 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować
wagina 5 vagina
marionetka 1 puppet, marionette
gad 301 reptile
krzyż|-yk 17 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
kin|-owy 0 cinema <kino ~ADJ:owy
poniżać 11 to humiliate =poniżyć
komponent 9 component
skan 3 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
rzeź|-b|-ić 1034 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
frajda 33 fun, treat (informal)
ob-|ciążać 11 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 97 to watch for a while <oglądać #a while
dziewięć|-dziesiąt|-y 59 ninetieth <dziewięćdziesiąt
s-|kojarzyć 15 to associate, to connect, to link; (się) to be associated, to make one think (of: z) <kojarzyć =kojarzyć ~ASP:pf
Osaka 171 Osaka
przezięb|-ienie 4 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 96 catch, prey; loot <zdobyć
ściema 5 hoax, a load of rubbish (slang)
ss|-ak 52 mammal <ssać #|thing
innowac|-yjn|-ość 8 innovativeness <innowacyjny ~SFX:osc
kajak 17 kayak
ob-|liczać 11 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
po-|rad|-nia 39 clinic, advice centre <poradzić ~SFX:place
wół 605 ox
rozprawić 556 (się) to deal, to settle accounts (with: z)
gad|-ka 1 talk, chat (informal) <gadać ~NOM:ek
chłop|-czyk 184 little boy <chłopiec ~DIM:m #boy|little
laser|-owy 0 laser <laser ~ADJ:owy
taić 1108 to conceal
sołectwo 14 village district (the smallest unit of a commune) <sołtys
o-|sądz|-ać 11 to judge <osądzić =osądzić ~ASP:ipf #(faded)|judge|keep …ing
werdykt 9 verdict
za-|czerpnąć 90 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
front|-owy 0 front; front-line <front ~ADJ:owy
szkół|-ka 1 nursery (for plants); small school <szkoła ~DIM:fn
wiking 184 Viking
od-|czuw|-alny 0 noticeable; (temperatura odczuwalna) what the temperature feels like <odczuwać ~ADJ:alny
na-|ziem|-ny 0 ground (as in ground staff), terrestrial <ziemia ~ADJ:ny #on|earth
funkcjon|-alny 0 functional <funkcja ~INTL:alny
lufa 5 barrel (of a gun); a fail mark (school slang)
postul|-ować 12 to call for, to demand <postulat #demand|(verb)
czternaście 216 fourteen
epicki 7 epic
paraf|-ianin 153 parishioner <parafia #|one who
rebelia 2 rebellion
zwierz|-ąt|-ko 53 little animal <zwierzę ~DIM:fn
hitlerowski 7 Nazi, Hitler’s <Hitler
szach 295 check (in chess)
za-|wod|-owiec 108 professional <zawodowy ~SFX:agent
siedemnaście 216 seventeen
western 3 western (the film)
nie-|o-|kreśl|-ony 31 indefinite, vague <określony ~ADJ:neg
cyn|-izm 3 cynicism <cyniczny ~INTL:ista
parowy 0 steam
fascyn|-acja 2 fascination <fascynować ~INTL:cja
wapń 154 calcium
poc|-ić 967 (się) to sweat <pot =spocić #|(verb)
twitterowy 0 Twitter (as in Twitter post)
buddyjski 7 Buddhist <buddyzm
lajk 324 like (on social media)
transport|-er 519 troop carrier; pet carrier <transport #|thing that
fasada 33 façade, front
rutyna 5 routine
sekret|-ny 6 secret <sekret ~ADJ:ny
internat 9 boarding house (for pupils)
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
deport|-acja 2 deportation <deportować ~INTL:cja
sołtys 49 village head
telefon|-ia 2 telephony <telefon #|(noun)
sączyć 142 to sip; (się) to ooze
depozyt 9 deposit
ustaw|-o-|daw|-ca 47 legislator <ustawa ~CMP:compound #law||give
Mahomet 204 Muhammad
tu|byl|-ec 1123 native, local ~CMP:compound #here|be
trzy|-na-|-st|-y 88 thirteenth <trzynaście
szminka 1 lipstick
u-|cisz|-yć 15 to silence, quieten; (się) to quieten down <cisza =uciszać #make||(verb)
rozpraszać 11 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter <rozproszyć =rozproszyć
cykl|-iczny 0 recurring, held at regular intervals <cykl ~INTL:yczny
wiecz|-ysty 88 perpetual; (księga wieczysta) land register <wiek ~ADJ:aty
dziwacz|-ny 6 bizarre, odd <dziwak ~ADJ:ny #odd person
fura 27 cart; car, ride (slang)
fejk 173 a fake (slang)
faraon 58 pharaoh
szczot|-eczka 1 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 135 to search (a place) <przeszukać =przeszukać ~ASP:ipf
reprezentac|-yjny 0 of the national team; stately, for show <reprezentacja ~INTL:yjny
żagiel 447 sail
u-|nie-|win|-n|-ić 41 to acquit, to clear <niewinny =uniewinniać ~VRB:ić #make|not|guilt
za-|rod|-ek 20 embryo; germ (of an idea) #(faded)|birth|thing
do-|słow|-ny 6 literal <słowo ~ADJ:ny #as far as
element|-arny 6 elementary, basic <element ~INTL:alny
podcast 85 podcast
za-|sr|-any 0 bloody, lousy (vulgar) <srać ~PART:ny #all over|shit|…-ed
o-|chrzc|-ić 565 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 60 to achieve, accomplish <działać #done
s-|tłumić 44 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
bieg|-owy 0 running; cross-country (of skis) <bieg ~ADJ:owy
z-|walcz|-yć 15 to overcome, to beat <walczyć =zwalczać #done
miesięcz|-nik 17 monthly (magazine) <miesiąc ~SFX:nik
za-|ciekaw|-ić 44 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 168 to warm (something) up; (się) to warm up <grzać =rozgrzewać #starting
masturb|-acja 2 masturbation <masturbować ~INTL:cja
przemyt 9 smuggling <przemycić
w-|pierdalać 28 to scoff, to eat (vulgar); (się) to butt in, to barge in (vulgar) <wpierdolić =wpierdolić ~ASP:ipf
matryca 26 matrix, mould; sensor (of a camera)
final|-ista 36 finalist <finał ~INTL:ista
śliw|-ka 1 plum <śliwa ~DIM:fn
nie-|podleg|-ł|-ości|-owy 0 independence (as in independence movement) <niepodległość ~ADJ:owy
Wenus 1156 Venus
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 43 gracious, kind <łaska ~ADJ:aty #grace|full of …
z-|wiąz|-k|-owiec 517 trade unionist <związek ~SFX:agent
apka 1 app (informal) <aplikacja
siostrz|-eniec 156 nephew (a sister’s son) <siostra #sister|son of
chrobry 163 brave (old-fashioned); (Bolesław Chrobry) Bolesław the Brave
do-|dat|-ni 55 positive, above zero <dodać #||(adjective)
sini|-ak 173 bruise <siny #blue|thing
z-|walić 56 to knock down; to put (the blame) on (informal); (się) to come crashing down, to collapse <walić =zwalać #down|topple
bezpodstawny 0 groundless <podstawa
u-|bol|-ewać 23 to regret deeply, to deplore (nad) <boleć #(faded)|ache
łoże 543 bed (literary)
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
płat 433 slice, flake, lobe
tłok 17 crowd, crush; piston
nit|-ka 1 thread <nić ~DIM:fn
po-|dróż|-ny 206 traveller, passenger <podróż ~ADJ:ny
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
jedn|-ost|-k|-owy 0 individual, unit (as in unit price) <jednostka ~ADJ:owy
jebnąć 90 to hit, to whack (vulgar); to chuck (vulgar) <jebać
Grunwald 321 Grunwald (a village; the battle of 1410)
krąż|-enie 4 circulation <krążyć ~NOM:vn
bohater|-ski 7 heroic <bohater ~ADJ:ski
prze-|skoczyć 112 to jump over; to skip <skoczyć =przeskakiwać #over
adres|-ować 63 to address <adres =zaadresować ~VRB:ować
sarkastyczny 0 sarcastic
stoczyć 15 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 213 sticking plaster; slice
chor|-ob|-owy 0 disease; (zwolnienie chorobowe) sick leave <choroba ~ADJ:owy
ro|-ić 520 (się) to swarm, teem <rój #|(verb)
motocykl|-owy 0 motorcycle <motocykl ~ADJ:owy
porter 376 porter (dark beer)
sutek 20 nipple
pał|-eczka 1 chopstick; drumstick; baton <pałka ~DIM:fn
dystrybutor 42 petrol pump; dispenser; distributor (a company)
prowizja 2 commission (money)
ginekolog 164 gynaecologist
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
Mediolan 105 Milan
ekstremista 36 extremist
kol|-ar|-stwo 14 cycling (as a sport) <kolarz ~SFX:stwo
nie-|aktu|-alny 0 out of date, no longer valid <aktualny ~ADJ:neg
z-|wój 122 scroll, coil #together|wind
za-|płon 3 ignition #starting|burn
ser|-nik 17 cheesecake <ser ~SFX:nik
wy-|gasnąć 456 to expire; to die out <gasnąć =wygasać #to the end
Słowenia 40 Slovenia
polarny 0 polar
u-|baw 3 a good laugh, great fun (informal) <ubawić ~NOM:zero #done|amuse
manna 5 (kasza manna) semolina; manna
toruń|-ski 7 of Toruń <Toruń ~ADJ:ski
po-|ryw|-acz 32 kidnapper, hijacker <porywać ~SFX:agent
kra 338 ice floe
do-|pływ 3 tributary; inflow, supply <dopłynąć ~NOM:zero
s-|chod|-owy 0 of stairs, stair- <schody ~ADJ:owy #down|go
zasłonić 347 to cover, to block (a view) =zasłaniać
za-|cof|-any 0 backward, behind the times <cofać ~PART:ny #behind|move back|…-ed
filharmonia 2 philharmonic, concert hall
proza 285 prose
chód 93 gait; walk; working order (na chodzie) <chodzić
Kaukaz 105 the Caucasus
mniema|-nie 4 opinion, belief (bookish) <mniemać ~NOM:vn
wszech|obec|-ny 0 omnipresent <obecny ~CMP:compound #all|present
stanowczy 18 firm, decisive
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
Egipcj|-anin 153 Egyptian (a man) <Egipt ~SFX:inhab
struktur|-alny 0 structural <struktura ~INTL:alny
soja 205 soya
szczyt|-owy 0 peak, top <szczyt ~ADJ:owy
poważa|-nie 4 respect, esteem; (Z poważaniem) Yours sincerely <poważać ~NOM:vn
warunk|-owy 0 conditional <warunek ~ADJ:owy
szczepić 1086 to vaccinate; to graft (a plant); (się) to get vaccinated =zaszczepić
turbina 5 turbine
podważyć 15 to call into question, undermine; to prise up =podważać
groza 285 horror, dread
katecheta 92 religion teacher
s-|prost|-owa|-nie 4 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 159 to paralyse, to shock (electricity) =porażać
przydomek 359 nickname, byname
od-|kup|-ienie 4 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
łopat|-ka 1 shoulder blade; small spade, spatula <łopata ~DIM:fn
jednakowy 0 identical, the same
powikłanie 4 complication
rośl|-in|-n|-ość 8 vegetation <roślina ~SFX:osc #grow|(noun)|of …|-ness
sztafeta 21 relay (race)
bierzmowanie 4 confirmation (in the Catholic Church)
komik 16 comedian
między-|wojen|-ny 0 interwar <wojna ~ADJ:ny #between|war
kluska 1 dumpling, thick noodle
za-|opiek|-ować 276 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
irac|-ki 7 Iraqi <Irak ~ADJ:ski #Iraq
wy-|ciec 328 to leak out <ciec =wyciekać #out
kucyk 173 ponytail; pony
identyfikator 42 name badge, ID badge; identifier
krab 68 crab
łabędź 418 swan
super-|bohater 118 superhero <bohater #super|hero
patyk 17 stick, twig
błyskaw|-ica 26 flash of lightning <błyskać #|thing
mlecz|-ko 53 cleansing milk, lotion; (ptasie mleczko) chocolate-covered marshmallow <mleko ~DIM:fn
chwast 85 weed
siwy 0 grey (of hair)
macać 23 to feel, to touch (with the hands); to grope
miesza|-nina 5 mixture <mieszać #|(noun)
Maciek 854 a man’s name (short for Maciej) <Maciej
strop 3 ceiling (as part of a building)
refren 3 chorus, refrain
sobór 83 council (of the Church); Orthodox cathedral
u-|zależ|-n|-iać 19 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
za-|niecha|-ć 37 to give up, to abandon (GEN) (formal) #(faded)|leave
po-|śmiać 227 (się) to have a laugh <śmiać #a while
za-|pełn|-ić 41 to fill up <pełny =zapełniać ~VRB:ić #full
cement 9 cement
sekretariat 9 secretary’s office <sekretarz
po-|tocz|-ny 6 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
za-|szczepić 44 to vaccinate; to graft (a plant); (się) to get vaccinated <szczepić =szczepić ~ASP:pf
aparat|-ura 27 equipment, apparatus <aparat #apparatus|-ure
od-|twarz|-acz 54 player (for music or films) <odtwarzać ~SFX:tool
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 64 shipping, navigation <żeglować
sierść 8 fur, coat (of an animal)
przed-|wczes|-ny 162 premature <wczesny ~ADJ:ny #before|early
rzeszow|-ski 7 of Rzeszów <Rzeszów ~ADJ:ski
dolegliwość 8 ailment, complaint <dolegać
uran 3 uranium; (Uran) Uranus
komnata 21 chamber (in a castle)
do-|radz|-ać 116 to advise <doradzić =doradzić ~ASP:ipf #||keep …ing
zięć 614 son-in-law
granicz|-yć 329 to border (on: z) <granica #|(verb)
berl|-iński 7 Berlin <Berlin ~ADJ:ski
gałąz|-ka 1 twig <gałąź ~DIM:fn
koordynować 12 to coordinate =skoordynować
od-|blok|-ować 10 to unblock, to unlock <blokować =odblokowywać #un-
chomik 52 hamster
mów|-ca 47 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrować 57 to frustrate <frustrować =frustrować ~ASP:pf
dramaturg 164 playwright <dramat
po-|z-|bywać 307 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 4 humiliation <upokorzyć ~NOM:vn
kałuża 26 puddle
film|-owiec 108 film-maker <film ~SFX:agent
za-|strasz|-yć 15 to intimidate <straszyć =zastraszać #for keeps
chorąży 483 warrant officer; standard-bearer
do-|żywot|-ni 55 life (as in life sentence), lifelong #to the end|life|(adjective)
specyfikacja 2 specification
skorpion 68 scorpion
spółdziel|-czy 18 cooperative (of a bank, of housing) <spółdzielnia #|(adjective)
wz-|ruszyć 15 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
kurs|-ować 46 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 4 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 73 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
prost|-ota 21 simplicity <prosty
goty|-cki 7 Gothic <gotyk ~ADJ:ski
wy-|emigrować 67 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 55 previous, prior <przed #(faded)|before|(adjective)
psychiatria 2 psychiatry
wszel|-aki 7 all sorts of <wszelki #all|of … kind
s-|tyk 13 contact, point of contact <stykać #together|touch
granat|-owy 0 navy blue <granat ~ADJ:owy #navy|of …
pawilon 3 pavilion; small shop building
puzzle 176 jigsaw puzzle
czek 13 cheque
rtęć 8 mercury (the metal)
Martyna 5 a woman’s name
techno 51 techno
wrog|-ość 8 hostility <wrogi ~SFX:osc
u-|miar 30 moderation <miara #(faded)|measure
cyniczny 0 cynical
pręt 149 rod, bar
nad-|woz|-ie 79 bodywork (of a vehicle) <wóz #over|cart|(noun)
pupa 5 bottom, bum (informal)
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
gruczoł 48 gland
sporządzać 11 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 4 exhaustion <wyczerpać ~NOM:vn
tybet|-ański 7 Tibetan <Tybet ~ADJ:ski
bąk 52 bumblebee (informal); horsefly; spinning top
przerastać 78 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerosnąć
legislacyjny 0 legislative
notariusz 32 notary
spójn|-ość 8 coherence, cohesion <spójny ~SFX:osc
rodzynka 1 raisin
rekolekcje 176 retreat (days of prayer and sermons, mostly before Easter)
orać 927 to plough; to slave away (informal) =zaorać
wy-|cisz|-yć 15 to mute, to quieten; (się) to calm down <cichy =wyciszać ~VRB:ić #make
maj|-owy 0 May <maj ~ADJ:owy
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 64 gown, toga
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
aprobata 21 approval
raczyć 597 to deign, to be so kind (as to); to treat (somebody to: INS)
żer|-ować 46 to feed (of animals); to prey (on: na) <żer ~VRB:ować
pandemia 2 pandemic
zrzec 1261 (się) to renounce, give up =zrzekać
kraniec 196 far end, edge
o-|gol|-ić 923 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 417 vice-chairman <przewodniczący #vice|chairman
lokacja 2 location; founding (of a medieval town)
ogóln|-o-|kraj|-owy 0 nationwide <kraj ~CMP:compound #general||country
poet|-ka 1 poet (a woman) <poeta ~SFX:fem
list|-ek 20 small leaf <liść ~DIM:m
mił|-ować 46 to love (bookish) <miły ~VRB:ować
bard 207 bard, singer-songwriter
integralny 0 integral
nie-|dozwol|-ony 31 forbidden, prohibited <dozwolony ~ADJ:neg
wy-|mord|-ować 10 to murder, to slaughter (all of them) <mordować #to the end
diler 25 dealer (of drugs, cars)
tik 13 tic
eksplodować 133 to explode
barok|-owy 0 baroque <barok ~ADJ:owy
łyk 13 sip, gulp <łykać
szal|-ik 17 scarf <szal ~DIM:m
chłop|-ski 7 peasant’s; (na chłopski rozum) using common sense <chłop ~ADJ:ski
kadr|-owy 0 personnel, staff <kadra ~ADJ:owy
nie-|norm|-alny 0 abnormal; mad (informal) <normalny ~ADJ:neg
ballada 33 ballad
uniwersum 65 universe (of a film, of a series of books)
Meksyk|-anin 229 Mexican (a man) <Meksyk ~SFX:inhab
od-|wod|-nić 41 to dehydrate; to drain; (się) to get dehydrated <woda =odwadniać #away|water
u-|ciek|-inier 25 fugitive, runaway <uciekać #away|run|one who
strych 89 attic, loft
dziewi|-czy 18 virgin, untouched <dziewica #|(adjective)
konwent 9 convention
triumf 3 triumph
nisza 26 niche
chemikalia 246 chemicals <chemia
nie-|moż|-n|-ość 8 impossibility, inability <możny ~SFX:osc #not|can
wyluzować 10 to chill out (informal)
klamka 1 door handle
trawić 185 to digest =strawić
za-|cierać 19 to blur, to cover up (traces); to rub (one’s hands); (się) to become blurred, to fade <zatrzeć =zatrzeć ~ASP:ipf
nie-|zdolny 0 unable, incapable (of: do) <zdolny ~ADJ:neg
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
u-|staw|-owy 0 statutory <ustawa ~ADJ:owy
kasować 63 to validate (a ticket); to delete =skasować
podleg|-ły 50 subordinate <podlegać #|…-ed
liturg|-iczny 0 liturgical <liturgia ~INTL:yczny
aktyw|-acja 2 activation <aktywny ~INTL:cja
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
negować 12 to deny, to negate =zanegować
wy-|łącz|-n|-ość 8 exclusive rights, exclusivity <wyłączny ~SFX:osc
do-|pełn|-ić 41 to complete, to top up; to fulfil (GEN) (formal) <pełny =dopełniać ~VRB:ić #to the end
konklawe 51 conclave (to elect a pope)
eksperyment|-ować 155 to experiment <eksperyment ~VRB:ować
bełkot 9 gibberish
pal|-iw|-owy 0 fuel <paliwo ~ADJ:owy
konserwator 25 conservator (of monuments); maintenance man
klif 3 cliff
pchnąć 90 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
nowatorski 7 innovative, pioneering
żarc|-ik 13 little joke <żart ~DIM:m
nie-|pełny 0 incomplete <pełny ~ADJ:neg
za-|nie-|dbać 37 to neglect <dbać =zaniedbywać #(faded)|not
domino 14 dominoes
cenzur|-ować 75 to censor <cenzura =ocenzurować ~VRB:ować
od-|izolować 10 to isolate <izolować =izolować #away
wileń|-ski 7 of Vilnius <Wilno ~ADJ:ski
filipiń|-ski 7 Filipino <Filipiny ~ADJ:ski
orl|-ik 52 spotted eagle; (Orlik) public sports pitch <orzeł ~DIM:m #eagle
nieprzewidywalny 0 unpredictable <przewidywać
umknąć 80 to escape, slip away =umykać
wrzeszczeć 140 to yell, scream =wrzasnąć
jednoczyć 142 to unite, to unify; (się) to unite, to join forces =zjednoczyć
od-|dział|-ywać 308 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
audyt 9 audit
do-|rwać 392 to get hold of, get one’s hands on (informal) <rwać #as far as
s-|kusić 563 to tempt <kusić =kusić ~ASP:pf
astma 5 asthma
wrzeć 1185 to boil; to seethe
po-|walić 56 to knock down, to floor <walić =powalać #down|topple
od-|żyw|-iać 11 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf #||keep …ing
nie-|moralny 0 immoral <moralny ~ADJ:neg
prost|-o-|kąt|-ny 0 rectangular <prostokąt ~ADJ:ny
wesz 1158 louse
za-|ładować 10 to load <ładować =ładować #full
euro|poseł 513 member of the European Parliament <poseł ~CMP:compound #European|member of parliament
od-|puszczać 23 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wy-|wód 93 argument, line of reasoning #out|lead
wilgoć 311 damp, moisture
dręczyć 100 to torment, haunt
esencja 2 essence; strong tea
automatyzacja 2 automation <automat
Lizbona 106 Lisbon
za-|licz|-enie 4 pass, credit (at university) <zaliczyć ~NOM:vn
Zeus 49 Zeus
wiatr|-owy 0 wind (as in wind power) <wiatr ~ADJ:owy
kontr-|wywiad 35 counter-intelligence <wywiad ~NPFX:degree #against|intelligence service
po-|słusz|-ny 6 obedient <słuchać ~ADJ:ny #after|listen
meteoryt 9 meteorite
radi|-o-|wóz 198 police car <radio ~CMP:compound #radio||vehicle
s-|pieprz|-yć 123 to mess up, to botch (crude); to run off (crude) <pieprzyć =spieprzać #done
majonez 3 mayonnaise
wodza 188 command (pod wodzą: led by); (mostly plural) rein (na wodzy: in check)
konspiracja 2 underground resistance; conspiracy
u-|dogodn|-ienie 4 amenity, convenience <dogodny #make||(noun)
zbroj|-eni|-owy 0 arms (as in arms industry) <zbrojenie ~ADJ:owy
szach|-owy 0 chess <szachy ~ADJ:owy
traktor 42 tractor
nie-|po-|wtarz|-alny 0 unique, one-off <powtarzać ~INTL:alny #not|(faded)|repeat
konwencjon|-alny 0 conventional <konwencja ~INTL:alny
od-|szukać 37 to find, to track down <szukać #(faded)
do-|gad|-ywać 293 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
pryszcz 54 spot, pimple
roz-|mieścić 107 to place, distribute <mieścić =rozmieszczać #around|place
wodór 83 hydrogen <woda
w-|dech 89 breath in <wdychać ~NOM:zero
cylinder 213 cylinder; top hat
karczma 791 inn
okol|-iczn|-ości|-owy 0 commemorative, for a special occasion <okoliczność ~ADJ:owy
namiętn|-ość 8 passion <namiętny ~SFX:osc
promotor 25 supervisor (of a thesis); promoter
katowic|-ki 7 of Katowice <Katowice ~ADJ:ski
po-|top 3 flood, deluge <topić ~NOM:zero
pieniąż|-ek 406 (pieniążki) money (affectionate) <pieniądz ~DIM:m
ciąg|-ł|-ość 8 continuity <ciągły ~SFX:osc
portfolio 51 portfolio
Kirgistan 105 Kyrgyzstan
inwentarz 54 inventory; livestock
mesjasz 420 messiah
u-|sług|-owy 0 service (as in service sector) <usługa ~ADJ:owy
s-|puśc|-izna 113 legacy, heritage <spuścić #down|let|(noun)
limit|-ować 75 to limit, to restrict <limit ~VRB:ować
pisowiec 108 supporter of the party PiS (informal)
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 19 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
po-|rozumieć 982 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
parking|-owy 0 parking <parking ~ADJ:owy
schizofrenia 2 schizophrenia
mus 3 mousse; (informal) a must, something you have to do
sabotaż 82 sabotage
ws-|trząsać 11 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
artefakt 9 artefact
loża 844 box (in a theatre); (masonic) lodge
eksponat 9 exhibit
pornograf|-iczny 0 pornographic <pornografia ~INTL:yczny
drapież|-nik 52 predator <drapieżny ~SFX:nik
Kolorado 139 Colorado
dom|-ostwo 14 homestead, house <dom ~SFX:stwo
weekend|-owy 0 weekend <weekend ~ADJ:owy
kurtyna 5 curtain (in a theatre)
wyż|-yna 5 upland <wysoki #high|(noun)
na-|byw|-ca 47 buyer <nabywać ~SFX:agent
komuch 111 commie (contemptuous) <komunista
zderz|-ak 17 bumper <zderzyć #|thing
klata 21 chest (informal) <klatka
intryg|-ować 137 to intrigue, to puzzle; to scheme <intryga =zaintrygować ~VRB:ować
anatomia 2 anatomy
roz-|biór|-ka 1 demolition <rozebrać ~NOM:ek
s-|twór|-ca 47 creator; (Stwórca) the Creator <stworzyć ~SFX:agent #(faded)|create
wy-|gnać 37 to banish, drive out <gnać =wyganiać #|drive, chase
mas|-ywny 6 massive, solid <masa ~INTL:alny
zrzeszenie 4 association
po-|wiel|-ać 11 to duplicate, to copy <powielić =powielić ~ASP:ipf #make|many|(verb)
skreślić 56 to cross out =skreślać
u-|stanawiać 11 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 4 delusion
dat|-ować 75 to date (a letter, a find); (się) to date (from a time) <data ~VRB:ować
o-|dzi|-eż|-owy 0 clothing, clothes <odzież ~ADJ:owy
wz-|macni|-acz 54 amplifier <wzmacniać ~SFX:tool
grunt|-owy 0 ground, land; (droga gruntowa) dirt road <grunt ~ADJ:owy
wachlarz 54 fan (held in the hand); range
s-|przymierz|-eniec 156 ally <przymierze #together|covenant
ze-|spol|-ić 313 to join, to unite =zespalać #together|common|(verb)
namiar 30 (mostly plural, namiary) contact details, where to find somebody (informal)
obojętn|-ość 8 indifference <obojętny ~SFX:osc
Słowak 16 a Slovak
asyst|-ent|-ka 1 assistant (a woman) <asystent ~SFX:fem
na-|tknąć 344 (się) to come across, to run into (na) <tknąć =natykać #onto
na-|dążać 23 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
globaliz|-acja 2 globalisation <globalny ~INTL:cja
od-|wdzięcz|-yć 112 (się) to repay, to return a kindness (to: DAT) <wdzięczny =odwdzięczać #back|thanks|(verb)
barbarzyńca 47 barbarian
komunik|-ator 42 messaging app <komunikować #|thing that
rekreacja 2 recreation
korepetycje 176 private lessons, tutoring
pod-|opiecz|-ny 206 person in one’s care <opieka ~ADJ:ny #under
prymas 49 primate (the head bishop)
latarka 1 torch, flashlight
najeźdźca 47 invader
z-|równ|-ać 37 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
tost 1114 toast, toasted sandwich
plemi|-enny 0 tribal <plemię ~ADJ:ny
niewyobrażalny 0 unimaginable <wyobrażać
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 59 sixtieth <sześćdziesiąt
stacjonować 46 to be stationed
marok|-ański 7 Moroccan <Maroko ~ADJ:ski
u-|podoba|-nie 4 liking, fondness (for: do) <upodobać ~NOM:vn
paw 339 peacock
sejf 3 safe
idiot|-yzm 3 idiocy <idiota ~INTL:ista
kondolencje 176 condolences
po-|miar|-owy 0 measuring <pomiar ~ADJ:owy
malow|-idło 115 painting (on a wall) <malować ~SFX:tool
inaugur|-acja 2 inauguration, opening <inaugurować ~INTL:cja
błysk 13 flash
kleszcz 214 tick (the insect)
na-|rad|-a 33 meeting, conference (to decide something) <naradzić ~NOM:zero #(faded)|advice
wy-|promować 10 to promote <promować =promować ~ASP:pf
dęb|-owy 0 oak <dąb ~ADJ:owy
nowela 86 short story
rezonans 181 resonance; (rezonans magnetyczny) MRI scan
kondygnacja 2 storey
po-|w-|sta|-ń|-czy 18 insurgents’, of the uprising <powstaniec #||||(adjective)
przy-|taczać 38 to quote, to cite <przytoczyć =przytoczyć ~ASP:ipf
nie-|daleki 7 near, not far off <daleki ~ADJ:neg
nieudacznik 16 loser, failure (a person) <udać
respekt|-ować 12 to respect, to abide by <respekt ~VRB:ować
fobia 2 phobia
wesel|-ny 0 wedding <wesele ~ADJ:ny
roz-|baw|-ić 44 to amuse, make laugh <bawić =rozbawiać #starting
rur|-o-|ciąg 13 pipeline <rura ~CMP:compound #pipe||pull
wiedźma 5 witch
adoracja 2 adoration
na-|bór 83 recruitment, intake <nabrać ~NOM:zero
pszenica 26 wheat
rewelac|-yjny 0 brilliant, sensational <rewelacja ~INTL:yjny
nie-|wier|-ny 0 unfaithful <wierny ~ADJ:neg
gałka 1 knob; scoop (of ice cream)
w-|leźć 622 to climb in, get in (informal) <leźć =włazić #in
remont|-owy 0 repair, renovation <remont ~ADJ:owy
pod-|po-|wiedzieć 968 to prompt, to suggest <powiedzieć =podpowiadać #secretly
białowieski 7 (Puszcza Białowieska) Białowieża Forest
koniunktura 27 economic situation, boom
liczeb|-n|-ość 8 numbers, size (of a group) <liczba ~SFX:osc #number|of …|-ness
wy-|rzec 1198 to utter (literary); (się) to renounce, to give up, to disown (GEN) <rzec =wyrzekać #out
wy-|po-|czyn|-k|-owy 0 holiday, leisure <wypoczynek ~ADJ:owy
zadowalać 19 to satisfy, to please; (się) to make do, to content oneself (with: INS) <zadowolić =zadowolić
łagodz|-ić 327 to soothe, ease <łagodny =złagodzić ~VRB:ić
Malbork 197 Malbork (the town with the great castle)
magnes 3 magnet
żuraw 339 crane (the bird, and the machine)
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
s-|paraliżować 10 to paralyse <paraliżować =paraliżować #done
o-|strzeg|-awczy 18 warning <ostrzegać #||(adjective)
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
drob|-iazg 13 trifle, little thing <drobny #small
modyfikować 12 to modify =zmodyfikować
Chorwat 34 Croat <Chorwacja
zaokrąglić 1219 to round (up, down); to round off <okrągły =zaokrąglać
antyczny 0 ancient; antique
oprawca 47 torturer, tormentor
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 294 clear chicken soup
o-|chraniać 11 to guard, to protect <ochronić =ochronić ~ASP:ipf
skorupa 5 shell, crust
sen|-ny 6 sleepy <sen ~ADJ:ny
nos|-iciel 84 carrier (of a virus) <nosić ~SFX:agent
feminist|-yczny 0 feminist <feministka ~INTL:yczny
za-|tonąć 178 to sink, to go down <tonąć =tonąć #(faded)|sink
baseball 466 baseball
wyzysk 13 exploitation <wyzyskać
synod 35 synod
trzysta 494 three hundred
słuszn|-ość 8 being right, rightness <słuszny ~SFX:osc
kinematografia 2 cinema, film-making
poz|-ować 12 to pose <poza² #pose|(verb)
pakistań|-ski 7 Pakistani <Pakistan ~ADJ:ski
kapłań|-ski 7 priestly <kapłan ~ADJ:ski
zakaźny 0 infectious
akcjonariusz 32 shareholder <akcja
bachor 130 brat (contemptuous)
wy-|bieg 13 catwalk; run, paddock (for animals) <bieg #out|run
noś|-ny 6 load-bearing; catchy <nosić ~ADJ:ny
chem|-ik 16 chemist <chemia #chemistry|one who
dyskretny 6 discreet
wybacz|-enie 4 forgiveness <wybaczyć ~NOM:vn
aneks 3 annex (to a contract); (aneks kuchenny) kitchenette
obuwie 79 footwear
usterka 1 fault, defect
s-|pód|-nicz|-ka 1 (short) skirt <spódnica ~DIM:fn
geneza 5 origin, genesis
po-|ćwiczyć 73 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
watykań|-ski 7 Vatican <Watykan ~ADJ:ski
tłumacz|-ka 1 translator, interpreter (woman) <tłumacz ~SFX:fem
pęcherz 54 bladder; blister
szabla 255 sabre
gwara 27 dialect
zwinąć 167 to roll up; to pinch, steal (informal); (się) to curl up; to pack up and go (informal) =zwijać
perfekcja 2 perfection
adrenalina 5 adrenaline
molo 496 pier
ob-|służ|-yć 15 to serve (customers); (się) to serve oneself, to help oneself <służyć =obsługiwać #all around
otchłań 125 abyss
prze-|tworzyć 268 to process, to convert <tworzyć =przetwarzać #over again
teść 614 father-in-law
parapet 9 windowsill
ziele 1248 herb
kawaler|-ski 7 bachelor’s; (wieczór kawalerski) stag night <kawaler ~ADJ:ski
upowszechniać 11 to spread, to make widely known; (się) to become common <upowszechnić =upowszechnić
grunt|-owny 6 thorough <grunt ~ADJ:ny
jen 68 yen
prze-|powied|-nia 39 prophecy, prediction <przepowiadać #beforehand|tell|(noun)
plansza 26 board (for a game); chart
pog|-ański 7 pagan <poganin ~ADJ:ski
barier|-ka 1 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wosk 13 wax
wibracja 2 vibration
zwierz|-yna 5 game (wild animals) <zwierzę #|(noun)
aktyw|-a 246 assets <aktywny #active
oaza 5 oasis
bestseller 320 bestseller
ostoja 205 mainstay, refuge
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
karaoke 51 karaoke
reggae 51 reggae
zdezorientowany 0 confused, disoriented
prze-|ciąż|-yć 15 to overload =przeciążać #too much|weight|(verb)
opozycjon|-ista 36 member of the opposition <opozycja ~INTL:ista
Ren 105 the Rhine
pal|-acz 32 smoker <palić ~SFX:agent
testosteron 3 testosterone
wyłaniać 11 to select; (się) to emerge =wyłonić
s-|późn|-iać 19 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf #||keep …ing
zł|-oś|-liw|-ość 8 malice, spite; spiteful remark <złośliwy ~SFX:osc
wy-|mar|-ły 50 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
anarch|-ista 36 anarchist <anarchia ~INTL:ista
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 4 distinction <rozróżnić ~NOM:vn
kuracja 2 course of treatment
wy-|tyk|-ać 38 to point out, to reproach (somebody with: DAT ACC); (wytykać palcami) to point at <wytknąć =wytknąć ~ASP:ipf #out|poke|(verb)
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
edukować 12 to educate
waza 5 soup tureen; large ornamental vase, urn (for flowers: wazon)
ob-|wod|-owy 0 district; peripheral <obwód ~ADJ:owy
żywioł 48 element (fire, water …); someone’s element
papier|-ek 20 piece of paper, sweet wrapper <papier ~DIM:m
pędzel 157 paintbrush
po-|most 85 jetty, landing stage <most #over|bridge
zadość|uczyn|-ienie 4 compensation, redress <zadośćuczynić ~NOM:vn
śpiączka 1 coma <spać
rozbieżn|-ość 8 discrepancy <rozbieżny ~SFX:osc
profesja 2 profession
wy-|świetl|-acz 54 display, screen <wyświetlać ~SFX:tool
dogodny 6 convenient, suitable
krzyż|-ówka 1 crossword; crossroads; cross (between breeds) <krzyż #cross
słupski 7 of Słupsk (a city)
pochylić 56 to bend, tilt; (się) to bend down, lean =pochylać
kłam|-liwy 43 lying, untrue <kłamać ~ADJ:liwy
heteroseksualny 0 heterosexual
percepcja 2 perception
kłoda 114 log
wod|-o-|ciąg|-owy 0 water supply, water (pipe) <wodociąg ~ADJ:owy
szejk 184 sheikh
nie-|za-|wod|-ny 0 reliable, unfailing <zawieść ~ADJ:alny #not|(faded)|let down
różnoraki 7 various, manifold <różny
ustroj|-owy 0 of the political system <ustrój ~ADJ:owy
atrybut 9 attribute
skarb|-iec 110 vault, treasury <skarb #treasure|place
imperator 25 emperor
u-|mówi|-ony 31 having an appointment; arranged, agreed <umówić ~PART:ny
łykać 23 to gulp, swallow =łyknąć
królicz|-ek 119 bunny, little rabbit <królik ~DIM:m #rabbit|little
obfity 134 abundant, plentiful
archeolog 368 archaeologist
przejrzyst|-ość 8 transparency, clarity <przejrzysty ~SFX:osc
dmuchać 11 to blow =dmuchnąć
życz|-liwy 43 kind, well-meaning <życzyć ~ADJ:liwy
hormon|-alny 0 hormonal <hormon ~INTL:alny
gród 93 stronghold, fortified town (long ago)
legion|-ista 36 legionary <legion ~INTL:ista
krocz|-yć 142 to stride <krok #|(verb)
żyw|-ienie 4 feeding, nutrition <żywić ~NOM:vn
katyński 7 Katyn (as in the Katyn massacre)
wz-|móc 1204 to intensify, to heighten; (się) to grow stronger (of wind) <móc =wzmagać #up
kometa 21 comet
nud|-y 87 boredom, a bore <nuda
jurysdykcja 2 jurisdiction
premedytacja 2 premeditation
geolog|-iczny 0 geological <geologia ~INTL:yczny
bilion 71 trillion (a million million)
mę|-sk|-ość 8 manliness, manhood <męski ~SFX:osc
krypta 21 crypt
pian|-ka 1 foam; marshmallow <piana ~DIM:fn
Wieliczka 171 Wieliczka (the town with the salt mine)
golf|-owy 0 golf <golf ~ADJ:owy
za-|urocz|-yć 15 to enchant, charm <urok #done|charm|(verb)
skromn|-ość 8 modesty <skromny ~SFX:osc
Kolumb 58 Columbus
akc|-yjny 0 share; (spółka akcyjna) joint-stock company <akcja ~INTL:yjny #share|of the …
pomp|-ka 1 (bicycle) pump; press-up <pompa ~DIM:fn
talib 58 Taliban fighter
z-|nie-|chęc|-ać 19 to discourage; (się) to lose heart <zniechęcić =zniechęcić ~ASP:ipf #make|not|willingness|keep …ing
wdzięk 13 charm, grace
uplasować 91 to place; (się) to finish, to be placed (first, second)
wy-|odrębn|-ić 41 to separate out, distinguish <odrębny ~VRB:ić #out
list|-o-|pad|-owy 0 November <listopad ~ADJ:owy
tarcz|-yca 26 thyroid <tarcza #shield|thing
komplikować 104 to complicate; (się) to get complicated =skomplikować
głaz 3 boulder
śmietan|-ka 1 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
o-|siedl|-owy 0 local, of the housing estate <osiedle ~ADJ:owy
implant 9 implant
curry 51 curry
gestapo 51 Gestapo
Portoryko 139 Puerto Rico
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
brater|-stwo 14 brotherhood <brat ~SFX:stwo
trzon 3 shaft; core
s-|powol|-nieć 165 to slow down, to become slower <powolny ~VRB:eć #make
styl|-owy 0 stylish <styl ~ADJ:owy
wielbłąd 301 camel
demonstrować 12 to demonstrate =zademonstrować
boż|-o-|narodzeni|-owy 0 Christmas ~CMP:compound #God’s||birth
sofa 5 sofa, couch
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
Nil 161 the Nile
ingerować 46 to interfere, to intervene
po-|sług|-a 64 ministry, service (religious) <sługa #(faded)|serve
bigos 3 hunter’s stew (of cabbage and meat)
konwersja 2 conversion
roz-|pierdolić 177 to smash up, to wreck (vulgar) <pierdolić =rozpierdalać #apart
ind|-iański 7 Native American, Indian <Indianin ~ADJ:ski
szlache|-cki 7 noble, of the gentry <szlachta ~ADJ:ski #the gentry|of …
transport|-ować 12 to transport <transport =przetransportować ~VRB:ować
leś|-nik 16 forester <las ~SFX:nik
kolekcjon|-er 25 collector <kolekcja #|one who
Sycylia 40 Sicily
weryfikować 12 to verify =zweryfikować
lekk|-o-|atlet|-yczny 0 athletics, track-and-field <lekkoatleta ~INTL:yczny
życz|-liw|-ość 8 kindness, goodwill <życzliwy ~SFX:osc
elastyczn|-ość 8 flexibility <elastyczny ~SFX:osc
Florencja 40 Florence
erekcja 2 erection
kuna 5 marten; kuna (the old Croatian money)
replika 24 replica; reply (in a debate)
harcer|-ski 7 scout <harcerz ~ADJ:ski
genet|-yka 24 genetics <gen ~INTL:yka
logistyka 24 logistics
szyfr 30 code, cipher
typ|-ek 296 shady character (informal) <typ #|one who
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
po-|mieszać 37 to mix up, to muddle; to stir; (się) to get mixed up <mieszać #done
za-|kład|-owy 0 company, works (as in works canteen) <zakład ~ADJ:owy
pod-|woz|-ie 79 chassis, undercarriage <wóz #under|cart|(noun)
ofiar|-ny 6 self-sacrificing; sacrificial <ofiara ~ADJ:ny #sacrifice
Saturn 58 Saturn
rozkosz 96 delight, bliss
peruka 24 wig
gryf 68 griffin
drzew|-ny 0 wood, tree <drzewo ~ADJ:ny
obe-|rwać 392 to tear off; to get hit (informal) <rwać =obrywać #off
czekolad|-ka 1 chocolate (one of a box) <czekolada ~DIM:fn
pod-|słuch 89 wiretap, bugging <słuchać #secretly|listen
po-|dwo|-ić 146 to double; (się) to double <dwoje =podwajać #make|two|(verb)
politolog 164 political scientist
aluzja 2 allusion, hint
anonim|-ow|-ość 8 anonymity <anonimowy ~SFX:osc
rodzicielski 7 parental <rodzic
swędzieć 423 to itch
kwiat|-owy 0 flower, floral <kwiat ~ADJ:owy
hacz|-yk 17 (small) hook; catch, snag <hak ~DIM:m
u-|chwyt 9 handle, grip <chwytać #(faded)|grasp
funkcjon|-aln|-ość 8 functionality <funkcjonalny ~SFX:osc
Bożena 5 a woman’s name
transmitować 12 to broadcast, to transmit
debiutancki 7 debut <debiut
rycer|-ski 7 knightly; chivalrous <rycerz ~ADJ:ski
plem|-nik 17 sperm cell <plemię ~SFX:nik #offspring|the … one
marszałkowski 7 marshal’s; (urząd marszałkowski) provincial government office <marszałek
biur|-owiec 474 office block <biuro
łaźnia 39 public baths
dług|-o-|let|-ni 55 long-standing, of many years <długi ~CMP:compound #long||year
automat|-yka 24 automation, control engineering <automat ~INTL:yka #automatic machine|-ics
kajdanki 138 handcuffs
filiżanka 1 cup (for tea, coffee)
wypierać 11 to oust; (się) to deny, disown =wyprzeć
tyran 49 tyrant
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny #without|law
stu|dni|-ówka 1 school ball (100 days before the final exams) <sto ~CMP:compound #hundred|days
inicjał 48 initial (letter)
widły 1167 pitchfork
pasza 26 fodder, animal feed
mobiln|-ość 8 mobility <mobilny ~SFX:osc
graffiti 51 graffiti
kombi 51 estate car
radykał 203 radical, extremist <radykalny
współ-|udział 48 complicity, participation <udział #together|share
stówa 5 a hundred (informal), a hundred-zloty note <sto
spor|-ny 6 disputed, contentious <spór ~ADJ:ny
farmaceuta 92 pharmacist
żył|-ka 1 fishing line; small vein <żyła ~DIM:fn
zaułek 20 back street; (ślepy zaułek) dead end
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
łow|-iec|-ki 7 hunting <łowca ~ADJ:ski #hunt|one who
dekorac|-yjny 6 decorative <dekoracja ~INTL:yjny
orędzie 79 address (to the nation), message
nie-|od-|po-|wiedz|-ialny 0 irresponsible <odpowiedzialny ~ADJ:neg
krzyw|-a 152 curve <krzywy
stromy 0 steep
oszczędn|-ości|-owy 0 savings (as in savings account) <oszczędność ~ADJ:owy
kadet 34 cadet
skan|-er 42 scanner <skanować #|thing that
skarb|-nik 16 treasurer <skarb ~SFX:nik
teolog|-iczny 0 theological <teologia ~INTL:yczny
kaszub|-ski 7 Kashubian <Kaszuby ~ADJ:ski
konkurenc|-yjn|-ość 8 competitiveness <konkurencyjny ~SFX:osc
u-|pad|-ł|-ość 8 bankruptcy <upaść ~SFX:osc #down|fall
szczotka 1 brush
bydgo|-ski 7 of Bydgoszcz <Bydgoszcz ~ADJ:ski #Bydgoszcz|of …
bez-|sil|-ny 6 powerless, helpless <siła ~ADJ:ny
wiadukt 9 flyover, viaduct
kwadrans 832 quarter of an hour
kapituła 126 chapter (of a cathedral); jury (of an award)
modem 3 modem
aura 27 aura; weather
farsa 5 farce
inżynier|-ski 7 engineering <inżynier ~ADJ:ski
drzem|-ka 1 nap <drzemać ~NOM:ek
wiśnia 39 (sour) cherry, cherry tree
po-|szukiw|-acz 32 seeker, prospector <poszukiwać ~SFX:agent
konstruktywny 6 constructive
szacunkowy 0 estimated, approximate <szacować
optymaliz|-acja 2 optimisation <optymalny ~INTL:cja
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
broszura 27 brochure
konstruktor 25 designer, engineer (of machines)
niezgodność 8 discrepancy, incompatibility <zgodny
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 11 to deprive (of something) <pozbawić =pozbawić
komedi|-owy 0 comedy <komedia ~ADJ:owy
analogowy 0 analogue
akcesorium 65 accessory
praw|-ko 53 driving licence (informal) <prawo ~DIM:fn
wy-|liczać 11 to calculate; to list, to enumerate <wyliczyć =wyliczyć ~ASP:ipf
od-|pierdolić 179 to do (something stupid) (vulgar); (się) to piss off, to leave alone (od) (vulgar) <pierdolić =odpierdalać #off
kreda 33 chalk
nad-|przyrodz|-ony 31 supernatural <przyroda #beyond|nature|(adjective)
u-|moc|-n|-ienie 4 strengthening; (umocnienia) fortifications <umocnić ~NOM:vn
koncesja 2 licence, concession
analit|-ycz|-ny 0 analytical <analityk ~ADJ:ny
klasyfikować 12 to classify =sklasyfikować
piętr|-owy 0 two-storey, multi-storey; (łóżko piętrowe) bunk bed <piętro ~ADJ:owy
zaległy 50 overdue
sosn|-owy 0 pine <sosna ~ADJ:owy
miedzi|-any 0 copper <miedź #|(adjective)
konstruować 63 to construct =skonstruować
ze-|mścić 1242 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 78 to astonish =zdumieć
wy-|ginię|-cie 45 extinction <wyginąć ~NOM:vn
sęk 17 knot (in wood); snag
link|-ować 63 to link (to: do) <link ~VRB:ować
aromat 9 aroma
odkryw|-ca 47 explorer, discoverer <odkrywać ~SFX:agent
szef|-ostwo 14 the bosses, management <szef ~SFX:stwo
gromada 33 group, bunch
stykać 19 (się) to touch, be in contact =zetknąć
łosoś 541 salmon
z-|wierzch|-nik 16 superior, head <wierzch ~SFX:nik #(faded)|top
przed-|ostatni 55 last but one <ostatni #before|last
medyk 16 medic; medical student
papuga 64 parrot
za-|płod|-n|-ienie 4 fertilisation <zapłodnić ~NOM:vn
koszary 95 barracks
u-|doskonal|-ić 56 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 94 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 628 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
sieroc|-iniec 196 orphanage <sierota #orphan|place
zoologiczny 0 zoological
samuraj 1037 samurai
poprzecz|-ka 1 crossbar <poprzeczny #|thing
pod-|dasz|-e 101 attic, loft <dach #under|roof
pasztet 9 pâté
pokuta 21 penance
dobr|-o-|czyn|-ny 0 charitable; beneficial <czynić ~CMP:compound #good||do
fetysz 82 fetish
kuria 2 bishop’s offices, curia
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 8 providence
klient|-ka 1 customer (a woman) <klient ~SFX:fem
rozpoznaw|-czy 18 reconnaissance; (znak rozpoznawczy) hallmark <rozpoznawać #|(adjective)
rzeź|-b|-iarz 32 sculptor <rzeźba ~SFX:arz
grodz|-ki 7 town, municipal (as in municipal court) <gród ~ADJ:ski
pojmać 37 to capture, to seize (bookish)
kapsuła 126 capsule, pod
wyjawić 44 to reveal, disclose =wyjawiać
gimnazjalista 36 lower secondary-school pupil <gimnazjum
u-|bez-|piecz|-yć 15 to insure; (się) to take out insurance, to insure oneself <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
lilia 2 lily
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
na-|tar|-cie 45 attack, charge <natrzeć ~NOM:vn
przeciw-|stawiać 11 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
ogn|-isty 127 fiery <ogień ~ADJ:aty
niepokalany 0 immaculate
gnić 518 to rot =zgnić
thriller 42 thriller
dominikanin 229 Dominican (friar)
włócznia 39 spear
astronom 58 astronomer
przyrodni 55 half-, step- (of a brother or sister)
licz|-b|-owy 0 numerical <liczba ~ADJ:owy
astronom|-iczny 0 astronomical <astronomia ~INTL:yczny
elektroda 33 electrode
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 43 terrible, dreadful <straszyć ~ADJ:liwy
na-|sil|-ać 19 to intensify; (się) to grow stronger, to get worse <nasilić =nasilić ~ASP:ipf #||keep …ing
roz-|pal|-ić 56 to light (a fire) <palić =rozpalać #starting
inkwizycja 2 the Inquisition
walny 6 general (of a meeting)
współ-|dział|-ać 19 to work together, to act together <działać #together|act|(verb)
wy-|równ|-ywać 94 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 14 fishing, fishery <ryba ~CMP:compound #fish||catch
kurort 9 holiday resort, spa
najem 553 renting, tenancy
wyzwalać 11 to liberate, to free, to release <wyzwolić =wyzwolić
mundur|-owy 0 uniformed <mundur ~ADJ:owy
kołek 20 peg, stake
piekiel|-ny 6 hellish, infernal <piekło ~ADJ:ny
za-|baw|-ić 180 to entertain; to stay (for a time); (się) to have fun, to have a good time <bawić =zabawiać #(faded)
po-|lep|-sz|-enie 4 improvement <polepszyć ~NOM:vn
leń 503 lazy person
zwierz 209 beast, wild animal; game
paraliż 72 paralysis
pożyczać 11 to lend; to borrow (from: od) <pożyczyć =pożyczyć
nie-|o-|siąg|-alny 0 unattainable, unreachable <osiągalny ~ADJ:neg
skrzydł|-owy 0 wing; (as a noun) winger <skrzydło ~ADJ:owy
archidiecezja 2 archdiocese <diecezja
po-|boż|-ny 6 pious, devout <bóg ~ADJ:ny #after|God
za-|wstydz|-ić 61 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
fanatyzm 3 fanaticism <fanatyk
beret 9 beret
konsorcjum 65 consortium
trąb|-ka 1 trumpet <trąba ~DIM:fn
foka 24 seal (animal)
klaun 49 clown
s-|kład|-ować 75 to store, to stockpile <skład ~VRB:ować
zbroj|-enie 4 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
Niem|-ka 1 German (woman) <Niemiec ~SFX:fem
na-|wróc|-enie 4 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 4 condition, conditioning <uwarunkować ~NOM:vn
kapelan 49 chaplain
brzydzić 479 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
baz|-owy 0 base, basic <baza ~ADJ:owy
w-|ciel|-ać 11 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf #||keep …ing
antysemi|-cki 7 anti-Semitic <antysemita ~ADJ:ski
należ|-ny 0 due, owed <należeć ~ADJ:ny
rewolucjon|-ista 36 revolutionary <rewolucja ~INTL:ista
wrześ|-ni|-owy 0 September <wrzesień ~ADJ:owy
roz-|luź|-n|-ić 41 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
przeciw|-n|-ość 8 (przeciwności) adversity <przeciwny ~SFX:osc
bez-|kar|-n|-ość 8 impunity <bezkarny ~SFX:osc
polaryzacja 2 polarisation
po-|bocz|-ny 0 side, secondary <bok ~ADJ:ny #along|side
mołdaw|-ski 7 Moldovan <Mołdawia ~ADJ:ski
komandos 49 commando
ekspedycja 2 expedition
targ|-owy 0 market; trade-fair <targ ~ADJ:owy
za-|aranżować 10 to arrange, to set up <aranżować =aranżować #done
gąbka 1 sponge
nigeryj|-ski 7 Nigerian <Nigeria ~ADJ:ski
wy-|stosować 10 to send, to address (a letter, an appeal) (formal) <stosować #out
judo 51 judo
kilkoro 217 a few (children, or a mixed group) <kilka
lotto 51 the lottery
mate 51 mate (South American tea)
tsunami 51 tsunami
kołdra 277 duvet, quilt
prze-|mieśc|-ić 107 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 233 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 4 deviation <odchylić ~NOM:vn
dzicz 96 the wilds, wilderness; savages <dziki
kąc|-ik 17 corner, nook <kąt ~DIM:m
kłódka 1 padlock
obfitować 137 to abound (in: w) <obfity
przed-|staw|-iciel|-ka 1 representative (a woman) <przedstawiciel ~SFX:fem
burz|-liwy 43 stormy, turbulent <burza ~ADJ:liwy
u-|nie-|waż|-n|-ić 41 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
prze-|mierz|-ać 19 to travel across, to roam <przemierzyć =przemierzyć ~ASP:ipf #||keep …ing
s-|krac|-ać 11 to shorten, to cut short <skrócić =skrócić ~ASP:ipf #||keep …ing
do-|jazd|-owy 0 access (as in access road) <dojazd ~ADJ:owy
wyrafinowany 1197 refined, sophisticated
kol|-arz 32 cyclist (in races) <koło ~SFX:arz
nawiedzony 31 haunted; nuts (informal)
wieczor|-ek 29 social evening, soirée <wieczór ~DIM:m
dźwig|-nia 39 lever <dźwigać #lift|thing for
w-|ręcz|-ać 11 to hand over, to present <wręczyć =wręczyć ~ASP:ipf #||keep …ing
puder 322 powder (for the face, the skin)
starczać 22 to be enough, to last <starczyć =starczyć
symul|-ator 42 simulator <symulować #|thing that
folklor 30 folklore
topór 452 axe
trampek 119 canvas shoe, trainer
moc|-ować 12 to fix, to fasten; (się) to wrestle, to grapple (with: z) <moc =zamocować ~VRB:ować
anarchia 2 anarchy
grzesz|-nik 16 sinner <grzeszny ~SFX:nik
mier|-nik 17 meter, gauge; measure <mierzyć ~SFX:nik
przy-|pis 3 footnote, note <przypisać ~NOM:zero #to|write
kanoniczny 0 canonical
na-|bywać 11 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
Sahara 316 the Sahara
termin|-arz 54 schedule, diary <termin #date|thing for
zaludnić 41 to populate =zaludniać
jaj|-ecz|-nica 26 scrambled eggs <jajko #||thing
za-|witać 60 to arrive, to call in <witać #to a place
u-|tonąć 178 to drown <tonąć =tonąć #(faded)
stalinowski 7 Stalinist <Stalin
o-|grzać 168 to warm, to heat; (się) to warm up, to get warm <grzać =ogrzewać
geometr|-yczny 0 geometric <geometria ~INTL:yczny
pejzaż 82 landscape
nepotyzm 3 nepotism
kokaina 5 cocaine
piętno 14 stigma, brand
weterynar|-yjny 0 veterinary <weterynaria ~INTL:yjny
socz|-ysty 127 juicy <sok ~ADJ:aty
wy-|twór 83 product, creation <wytworzyć ~NOM:zero
mis|-yjny 0 missionary <misja ~INTL:yjny
branż|-owy 0 trade (as in trade press), industry <branża ~ADJ:owy
od-|zew 3 response #back|call
nonsens 3 nonsense <sens
fizjolog|-iczny 0 physiological <fizjologia ~INTL:yczny
plener 30 open air, outdoor location
dżentelmen 49 gentleman
dwukrotny 0 double, twofold
forsa 5 cash, dough (informal)
chrząszcz 214 beetle
chłód 93 chill, coolness
jur|-or 25 juror, judge (in a contest) <jury #|one who
specjal|-ist|-ka 1 specialist (a woman) <specjalista ~SFX:fem
trwa|-ł|-ość 8 durability <trwały ~SFX:osc
okupac|-yjny 0 of the occupation, occupying <okupacja ~INTL:yjny
furia 2 fury, rage
za-|ręcz|-yny 95 engagement (to be married) <zaręczyć #||(noun)
alumini|-owy 0 aluminium <aluminium ~ADJ:owy
gniazd|-ko 53 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 64 synagogue
u-|krzyż|-ować 10 to crucify <krzyż ~VRB:ować #(faded)
cieplarniany 0 greenhouse (as in greenhouse effect) <ciepły
o-|kłam|-ywać 132 to lie to somebody <okłamać =okłamać ~ASP:ipf
dez-|inform|-acja 2 disinformation <informacja ~INTL:cja #dis-|inform
opresja 2 a tight spot; oppression
wy-|jazd|-owy 0 away (of a match); travelling <wyjazd ~ADJ:owy
zakazić 159 to infect, to contaminate =zakażać
o-|świetl|-ić 574 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
dogmat 9 dogma
punkt|-ować 12 to score, to award points <punkt ~VRB:ować
astronomia 2 astronomy
kielec|-ki 7 of Kielce <Kielce ~ADJ:ski
tar|-cie 45 friction <trzeć ~NOM:vn
suplement 9 supplement
po-|żał|-ować 91 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 21 lettuce
współ-|twór|-ca 47 co-creator <twórca ~SFX:agent #together|create
metan 3 methane
konkluzja 2 conclusion
jedn|-o-|stron|-ny 0 one-sided, unilateral <strona ~CMP:compound #one||side
proces|-owy 0 procedural, trial <proces ~ADJ:owy
zdeterminowany 0 determined
kiełbas|-ka 1 small sausage <kiełbasa ~DIM:fn
dżuma 5 plague
nos|-ek 20 little nose; toe (of a shoe) <nos ~DIM:m
prze-|głos|-ować 10 to vote through; to outvote <głosować #through
krótk|-o-|metraż|-owy 0 short (of a film) <krótki ~CMP:compound #short||length
godzin|-ka 1 an hour (said lightly) <godzina ~DIM:fn
solidarny 6 loyal to each other, showing solidarity
spirala 86 spiral; coil (contraceptive)
hydraulicz|-ny 0 hydraulic; plumbing <hydraulik ~ADJ:ny
plam|-ka 1 spot, speck <plama ~DIM:fn
homofob 49 homophobe
nie-|mały 50 considerable, no small <mały ~ADJ:neg
hart 9 (hart ducha) fortitude, strength of mind
pod-|grzewać 11 to heat up <podgrzać =podgrzać ~ASP:ipf
kompilacja 2 compilation
skecz 82 sketch (comedy)
przy-|gotow|-awczy 18 preparatory <przygotować #||(adjective)
szarpać 233 to tug, to jerk; (się) to struggle; to splash out (on: na) (informal) =szarpnąć
koks 3 coke (the fuel); cocaine, steroids (slang)
sprint 9 sprint
barak 13 hut, barracks
kokos|-owy 0 coconut <kokos ~ADJ:owy
przy-|śpieszyć 15 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
blat 9 worktop, table top
świetn|-ość 8 splendour <świetny ~SFX:osc
wy-|miot|-ować 104 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
licencjat 9 bachelor’s degree
wy-|ładować 10 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
nakłonić 117 to persuade, induce =nakłaniać
sam|-o-|ocen|-a 5 self-esteem <ocena ~CMP:compound #self||judge
nieuzasadniony 31 unjustified, groundless <uzasadnić
wchłonąć 167 to absorb, soak up =wchłaniać
stylistyka 24 style, stylistics <styl
sweter|-ek 20 (little) jumper, sweater <sweter ~DIM:m
zetknąć 70 to bring together; (się) to come into contact =stykać
wy-|schnąć 1199 to dry up, to get dry <schnąć =schnąć #out
za-|łoż|-yciel|-ka 1 founder (a woman) <założyciel ~SFX:fem
niezwiązany 0 unrelated (to: z) <związać
humanista 36 arts person; humanist
kłaniać 23 (się) to bow; to greet =ukłonić
koszmar|-ny 6 nightmarish, ghastly <koszmar ~ADJ:ny
maczeta 21 machete
z-|wieńcz|-yć 15 to crown, to top #done|wreath|(verb)
ignorant 34 ignoramus
zważać 23 to pay heed (to: na)
dudek 119 hoopoe
spierać 307 (się) to argue
żądz|-a 26 lust, craving <żądać
drób 723 poultry
oponent 34 opponent (in a debate)
banan|-owy 0 banana <banan ~ADJ:owy
Hindus 49 Indian (a man from India)
hindus 49 Hindu
rotacja 2 rotation
piżama 5 pyjamas
nieszczęsny 162 wretched, unfortunate
częst|-ość 8 frequency <częsty ~SFX:osc
hal|-owy 0 indoor <hala ~ADJ:owy
otucha 131 comfort, encouragement
romantyzm 3 Romanticism
o-|pal|-ić 56 (się) to get a tan <palić =opalać #all over
mnogi 220 multiple; plural (liczba mnoga)
za-|spokaj|-ać 11 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf #||keep …ing
śmiec|-ić 552 to drop litter <śmieć =naśmiecić #|(verb)
kibol 84 football hooligan (contemptuous) <kibic
pod-|po-|wiedź 239 hint, prompt <podpowiedzieć ~NOM:zero
za-|wiad|-om|-ić 44 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
ekraniz|-acja 2 film version (of a book) <ekran ~INTL:cja
prze-|ścier|-adło 115 sheet (on a bed) ~SFX:tool #over|spread
za-|nie-|czyśc|-ić 107 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
sprząt|-aczka 1 cleaner (woman) <sprzątać #|woman
jeansy 87 jeans
symfonia 2 symphony
Hawana 106 Havana
s-|pustosz|-yć 15 to lay waste, devastate <pustoszyć =pustoszyć #done
oficer|-ski 7 officer’s <oficer ~ADJ:ski
prze-|szuka|-nie 4 search <przeszukać ~NOM:vn
piszczeć 140 to squeak, to squeal =pisnąć
polemika 24 debate, polemic
po-|bocz|-e 101 roadside, hard shoulder <bok #along
bez-|piecz|-nik 17 fuse; safety catch <bezpieczny ~SFX:nik
monarcha 336 monarch
sandał 1038 sandal
totalitarny 0 totalitarian
mędrz|-ec 864 wise man, sage <mądry #wise|one who
emigrac|-yjny 0 émigré, emigration <emigracja ~INTL:yjny
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 4 annulment <unieważnić ~NOM:vn
kokpit 9 cockpit
kalifornij|-ski 7 Californian <Kalifornia ~ADJ:ski
pielęgnować 12 to nurse, to tend
męcz|-eństwo 14 martyrdom <męczyć ~SFX:stwo #torment|-hood, -dom
kosmetycz|-ka 1 beautician; make-up bag <kosmetyk #cosmetic|(woman, thing)
sauna 5 sauna
termino|-logia 2 terminology <termin ~INTL:yka #term|-logy
roz-|mach 89 panache; (large) scale; swing <machać #(faded)|wave
jojo 51 yo-yo
przeciw-|ciało 484 antibody <ciało
marksizm 3 Marxism
konkurs|-owy 0 competition <konkurs ~ADJ:owy
kpić 816 to mock =zakpić
błyskotliwy 43 brilliant, witty <błysk
wydłużać 11 to lengthen, extend; (się) to get longer =wydłużyć
prze-|grod|-a 114 partition, divider #through|fence
wy-|śmiać 168 to make fun of, to ridicule <śmiać =wyśmiewać #out
nad-|ciśn|-ienie 4 high blood pressure <ciśnienie #over|press|(noun)
chusta 172 shawl, headscarf
s-|konfiskować 10 to confiscate, to seize <konfiskować =konfiskować #done
naczyni|-owy 0 vascular <naczynie ~ADJ:owy #vessel|of …
lekk|-o-|atleta 92 athlete (in track and field) <lekki ~CMP:compound #light||athlete
klik 13 click
marker 42 marker (pen)
bez-|praw|-ie 79 lawlessness <prawo #without|law|(noun)
gorycz 96 bitterness <gorzki
inspektorat 9 inspectorate <inspektor
piotrkowski 7 of Piotrków
hod|-owca 47 breeder, grower <hodować ~SFX:agent
rzeteln|-ość 8 reliability <rzetelny ~SFX:osc
akcyza 5 excise duty
rydz 209 saffron milk cap (a mushroom)
owinąć 167 to wrap =owijać
kol|-cz|-asty 88 spiky; (drut kolczasty) barbed wire <kolec ~ADJ:aty
router 42 router
smak|-owy 0 taste; flavoured <smak ~ADJ:owy
przezroczysty 127 transparent, see-through
prze-|puścić 107 to let through; to miss (a chance) <puścić =przepuszczać #through
brutaln|-ość 8 brutality <brutalny ~SFX:osc
do-|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #(faded)|year
nafta 21 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
po-|niedział|-k|-owy 0 Monday <poniedziałek ~ADJ:owy
noż|-yczk|-i 138 scissors <nożyce #knife|little
trik 13 trick
przy-|chyl|-ny 6 favourable, well-disposed <przychylić ~ADJ:alny
pod-|rywać 11 to chat up, to pick up (informal); to undermine; (się) to jump up <poderwać =poderwać ~ASP:ipf
przekon|-ujący 18 convincing <przekonywać ~PART:acy
ranczo 300 ranch
misa 5 large bowl, basin
współ-|ży|-cie 45 living together, coexistence; sexual relations (formal) <współżyć ~NOM:vn
dwor|-ek 29 small manor house <dwór ~DIM:m
macierz 96 matrix; motherland (literary)
elektron 3 electron
wy-|mieszać 37 to mix, to stir <mieszać =mieszać ~ASP:pf
ob-|jawić 44 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
z-|mal|-eć 98 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
prolog 13 prologue
brnąć 666 to wade, to trudge; to get in deeper (into: w)
musztarda 33 mustard
balans 181 balance
współ-|autor 25 co-author <autor #together|author
drwa 724 firewood
reprodukcja 2 reproduction, print
weterynar|-ia 2 veterinary medicine <weterynarz #|(noun)
za-|sil|-acz 54 power supply unit, charger <zasilać ~SFX:tool
odroczyć 15 to postpone, adjourn (formal) =odraczać
pełn|-o-|let|-ni 55 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 15 to overcome <zwyciężyć =przezwyciężać #through
bibliotecz|-ny 0 library <biblioteka ~ADJ:ny
duch|-ow|-ość 8 spirituality <duchowy ~SFX:osc
sanatorium 65 sanatorium
burz|-yć 100 to demolish; to stir up <burza =zburzyć #|(verb)
euforia 2 euphoria
praw|-o-|moc|-ny 0 final, legally binding (of a judgment) <prawo ~CMP:compound #law||power
diagnost|-ycz|-ny 0 diagnostic <diagnostyka ~ADJ:ny
budyń 669 blancmange, custard-like pudding
przy-|kuć 102 to rivet, catch (attention); to chain (to: do) <kuć =przykuwać #to
przybór 83 (przybory) things, tools (for writing, for washing)
do-|prac|-ować 10 to refine, to perfect <pracować =dopracowywać #to the end
skrupuł 48 scruple
wy-|kształc|-ić 74 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
ksenofobia 2 xenophobia
legaln|-ość 8 legality <legalny ~SFX:osc
prze-|badać 37 to examine thoroughly, to test <badać #through
o-|klask|-i 429 applause <klaskać ~NOM:zero
mięśni|-owy 0 muscular, muscle <mięsień ~ADJ:owy
wilkołak 52 werewolf <wilk
po-|czyn|-ić 117 to make (progress, arrangements; formal) <czynić #done
trzustka 1 pancreas
tłuc 1111 to break, to smash (glass); to pound =stłuc
zaszczyc|-ić 273 to honour, to grace (with: INS) <zaszczyt =zaszczycać #|(verb)
dzieciątko 53 little baby; (Dzieciątko) the Infant Jesus <dziecko
zastraszać 11 to intimidate =zastraszyć
roz-|dar|-ty 59 torn <rozedrzeć ~PART:ny
buł|-eczka 1 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 8 antiquity <starożytny ~SFX:osc
trzcina 5 reed, cane
o-|znak|-ować 10 to mark, to signpost <znak ~VRB:ować #all over
notat|-nik 17 notebook <notatka ~SFX:nik #note
za-|czar|-ować 57 to put under a spell, to bewitch <czarować #(faded)
ton|-acja 2 key (in music); shade, tone (of colours) <ton ~INTL:cja
kelner|-ka 1 waitress <kelner ~SFX:fem
za-|pal|-ny 6 inflammatory; (punkt zapalny) flashpoint <zapalić ~ADJ:ny
obserwatorium 65 observatory
blasz|-ka 1 thin metal plate <blacha ~DIM:fn
głod|-owy 0 hunger (as in hunger strike), starvation <głód ~ADJ:owy
po-|marzyć 73 to dream for a while <marzyć #a while
mask|-ować 12 to mask, to hide; (się) to camouflage oneself <maska =zamaskować ~VRB:ować
subskrypcja 2 subscription
pogod|-ny 6 fine, sunny; cheerful <pogoda ~ADJ:ny
kanion 3 canyon
skup|-isko 66 cluster, concentration <skupić ~SFX:isko
komponować 12 to compose =skomponować
cyfryzacja 2 digitisation <cyfra
wić 240 (się) to wind, writhe
socjal|demokrat|-yczny 0 social democratic <socjaldemokrata ~INTL:yczny
ateizm 3 atheism
promil 995 per mille (of alcohol in the blood)
de-|nerw|-ujący 18 annoying <denerwować ~PART:acy
szeptać 1092 to whisper =szepnąć
zawinąć 167 to wrap up; to roll up (one’s sleeves) =zawijać
za-|żal|-enie 4 complaint <żalić #(faded)|complain|…-ing
Neapol 161 Naples
mania 2 mania
baran|-ek 119 lamb <baran ~DIM:m
roz-|siać 168 to scatter, to spread <siać =rozsiewać #in all directions
krater 30 crater
alert 9 alert, warning
czyt|-el|-ni|-ctwo 14 readership, reading <czytelnik ~SFX:stwo
mikroskop 3 microscope
wzbogacać 11 to enrich; (się) to get rich =wzbogacić
wektor 42 vector
karykatura 27 caricature
olsztyń|-ski 7 of Olsztyn <Olsztyn ~ADJ:ski
Brazyl|-ijczyk 16 Brazilian (a man) <Brazylia ~SFX:inhab
mistyczny 0 mystical
przygnębi|-ający 18 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
celebrować 12 to celebrate (solemnly), to make a ceremony of
pestka 1 pip, stone (of a fruit)
młodzień|-czy 18 youthful <młodzieniec #|(adjective)
na-|pal|-ony 31 randy (informal); mad keen (on: na) (informal) <napalić ~PART:ny
szorstki 7 rough, coarse
bandaż 639 bandage
kompromitować 133 to discredit; (się) to disgrace oneself =skompromitować
s-|pad|-k|-owy 0 inheritance; downward (of a trend) <spadek ~ADJ:owy
wenezuel|-ski 7 Venezuelan <Wenezuela ~ADJ:ski
sceno|-grafia 2 set design <scena ~INTL:yka
fach|-owy 0 professional, expert <fach ~ADJ:owy
atrament 9 ink
u-|moc|-n|-ić 41 to strengthen; (się) to grow stronger <mocny =umacniać ~VRB:ić #make
nie-|od-|wrac|-alny 0 irreversible <odwracać ~ADJ:alny #not|back|turn
praw|-nicz|-ka 1 lawyer (a woman) <prawnik ~SFX:fem #law|the … one|female
bliźnię 150 twin
Kanad|-yjczyk 16 Canadian (a man) <Kanada ~SFX:inhab #Canada|one from
piask|-owy 0 sand, sandy <piasek ~ADJ:owy
retoryczny 0 rhetorical
tynk 13 plaster (on a wall)
dbał|-ość 8 care, concern (for: o) <dbać ~SFX:osc
scen|-iczny 0 stage <scena ~INTL:yczny
bujać 11 to rock, to swing; to tell stories, to fib =pobujać
kapsuł|-ka 1 capsule (of a medicine, of coffee) <kapsuła ~DIM:fn
nie-|by|-wa|-ły 50 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 11 to dissolve, melt (something); to let down (one’s hair); (się) to dissolve, melt =rozpuścić
nie-|z-|god|-a 114 discord, disagreement <zgoda ~ADJ:neg
prze-|szukać 37 to search (a place) <szukać =przeszukiwać #through
nie-|kompetencja 2 incompetence <kompetencja ~ADJ:neg
szept 9 whisper
prze-|chwycić 74 to intercept, to seize <chwycić =przechwytywać #over
koloniz|-acja 2 colonisation <kolonia ~INTL:cja
cyrylica 26 the Cyrillic alphabet
u-|trwa|-l|-ić 56 to make permanent, to consolidate; to record <trwały =utrwalać ~VRB:ić #make
od-|wiecz|-ny 6 age-old, eternal <wiek ~ADJ:ny #since|age
potwor|-ny 6 monstrous, horrible <potwór ~ADJ:ny
spuszczać 38 to lower; to let out; to flush =spuścić
na-|chyl|-ić 56 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
murawa 5 lawn, turf, pitch
kar|-alny 0 punishable <karać ~ADJ:alny
bezczeln|-ość 8 cheek, impudence <bezczelny ~SFX:osc
przy-|dat|-n|-ość 8 usefulness; (data przydatności) use-by date <przydatny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
koc|-yk 17 little blanket <koc ~DIM:m
fasol|-ka 1 beans (small), green beans <fasola ~DIM:fn
pozycjon|-ować 175 to position; to push up the search results (of a website) <pozycja ~VRB:ować
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 718 to reach <sięgnąć =dosięgać #as far as
przy-|jezd|-ny 0 visiting, from out of town ~ADJ:ny #arriving|ride
zeszł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
szpiegowski 7 spy <szpieg
na-|paw|-ać 23 to fill (with pride, with fear: INS); (się) to delight (in: INS) #full|give to drink|(verb)
rym 3 rhyme
sierp 71 sickle
u-|zdraw|-iać 19 to heal, to cure <uzdrowić =uzdrowić ~ASP:ipf #||keep …ing
wy-|dech 89 breath out; exhaust <wydychać ~NOM:zero
noc|-ka 1 night; night shift (informal) <noc ~DIM:fn
wy-|nalaz|-ca 47 inventor <wynaleźć ~SFX:agent
mozaika 24 mosaic
hejt|-ować 12 to post hateful comments (about) (informal) <hejt ~VRB:ować
za-|rob|-k|-owy 0 paid, for money (of work) <zarobek ~ADJ:owy
plaż|-owy 0 beach <plaża ~ADJ:owy
depres|-yjny 0 depressive <depresja ~INTL:yjny
w-|pierdolić 179 to beat up (DAT) (vulgar); to scoff, to eat up (vulgar); (się) to butt in, to barge in (vulgar) <pierdolić =wpierdalać #in
szaman 49 shaman
hobbit 34 hobbit
nie-|kontrolow|-any 0 uncontrolled <kontrolować ~PART:ny
purpurowy 0 crimson, purple
za-|korzeni|-ony 31 rooted, deep-rooted (in: w) <zakorzenić ~PART:ny
płetwa 5 fin, flipper
kost|-ny 0 bone <kość ~ADJ:ny
siodło 115 saddle
kaplicz|-ka 1 wayside shrine, little chapel <kaplica ~DIM:fn
o-|śmiesz|-ać 11 to ridicule; (się) to make a fool of oneself <ośmieszyć =ośmieszyć ~ASP:ipf #||keep …ing
terapeut|-yczny 0 therapeutic <terapeuta ~INTL:yczny
wandalizm 3 vandalism
Austr|-iak 16 Austrian (a man) <Austria ~SFX:inhab
ps|-iak 52 doggy <pies #|thing
ze-|pchnąć 90 to push off, push down <pchnąć =spychać #off
szpinak 13 spinach
chat|-ka 1 little hut <chata ~DIM:fn
białosto|-cki 7 of Białystok <Białystok ~ADJ:ski
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 50 immature, unripe <dojrzały ~ADJ:neg
eutanazja 2 euthanasia
w-|patr|-ywać 308 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 15 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)|borrow
od-|czuć 102 to feel, to sense <czuć =odczuwać #back
dojrzewać 19 to ripen, to mature <dojrzeć =dojrzeć
prze-|dawk|-ować 91 to overdose <dawkować #too much|dose
zwijać 11 to roll up; (się) to curl up; to pack up and go (informal) =zwinąć
medal|-ista 36 medallist <medal ~INTL:ista
za-|leg|-ać 19 to be in arrears (with: z); to lie thick <leżeć #behind|lie|(verb)
drożdże 505 yeast
deportować 75 to deport
na-|sil|-enie 4 intensity, intensification <siła #(faded)|strength|(noun)
bliźniacz|-ka 1 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 4 disability, impairment
furtka 1 gate, garden gate
nieustający 18 incessant, unceasing <ustać
Norweg 424 Norwegian (a man) <Norwegia
po-|walcz|-yć 73 to put up a fight, to fight (for a while) <walczyć #a while
kujawski 7 of Kujawy (a region north-west of Warsaw)
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
u-|pór 83 stubbornness, obstinacy <uprzeć ~NOM:zero #(faded)|push
popularyzacja 2 popularisation <popularny
salon|-ik 13 small salon, lounge <salon ~DIM:m
pensjonat 9 guest house
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
u-|pokarz|-ać 11 to humiliate <upokorzyć =upokorzyć ~ASP:ipf #||keep …ing
rubryka 24 column, section (of a form, a paper)
gwint 9 thread (of a screw)
agenda 33 agency (of an organisation); agenda
faul 69 foul (in sport)
szlachcic 99 nobleman <szlachta
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
karnet 9 pass, season ticket
po-|rozumiewać 23 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
model|-ować 12 to model, to shape <model ~VRB:ować
po-|pierdol|-ony 31 crazy, sick (vulgar) <popierdolić ~PART:ny
re-|elek|-cja 2 re-election ~INTL:cja #again|elect
fiskalny 0 fiscal, tax
wegański 7 vegan
barman 49 barman, bartender <bar
nieb|-iański 7 heavenly <niebo ~ADJ:ski
przełącz|-nik 17 switch <przełączać ~SFX:nik
mech 862 moss
wkład|-ka 1 insole, insert <wkładać ~NOM:ek
pół|rocz|-e 101 half-year, six months <rok ~CMP:compound #half|year
sympozjum 65 symposium
plebania 2 presbytery, parish priest’s house
prost|-o-|kąt 149 rectangle <kąt ~CMP:compound #straight||angle
genitalia 246 genitals
truskawk|-owy 0 strawberry <truskawka ~ADJ:owy
rozgrzew|-ka 1 warm-up <rozgrzewać ~NOM:ek
para|sol|-ka 1 umbrella <parasol ~DIM:fn
do-|wod|-owy 0 of evidence; (materiał dowodowy) evidence <dowód ~ADJ:owy
kapeć 788 slipper
diecezj|-alny 0 diocesan <diecezja ~INTL:alny
o-|siąg 13 (osiągi) performance (of a car, an engine) <osiągnąć ~NOM:zero
s-|twór 612 creature, monster #(faded)|create
kieł 798 fang, tusk; canine tooth
jabłoń 125 apple tree
po-|pchnąć 90 to push, give a push <pchnąć =popychać #a little
naiwn|-ość 8 naivety <naiwny ~SFX:osc
choreografia 2 choreography
podeszły 50 advanced (podeszły wiek: old age)
śpieszyć 329 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
wy-|toczyć 15 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <toczyć =wytaczać #out
na-|syc|-ić 74 to satisfy (one’s hunger); to saturate; (się) to have had one’s fill <syty =nasycać ~VRB:ić #full
koszykarz 32 basketball player <koszykówka
jedwab 782 silk
wy-|reżyser|-ować 10 to direct (a film, a play); to stage-manage <reżyserować =reżyserować #done
pogrążać 23 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążyć
za-|pragnąć 80 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować #done|special|(verb)
s-|kład|-anka 1 compilation (of songs) <składać #together|put|thing
o-|błęd 35 madness <błąd #(faded)|err
bredzić 375 to rave, to talk nonsense
pod-|kow|-a 120 horseshoe <kuć #under|forge
anegdota 21 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
kolekcjon|-er|-ski 7 collector’s <kolekcjoner ~ADJ:ski
ob-|jaśn|-ienie 4 explanation <objaśnić ~NOM:vn #make|clear
uczniowski 7 pupils’, school (as in school council) <uczeń
perkus|-ista 36 drummer <perkusja ~INTL:ista
zwisać 19 to hang down, dangle
ministrant 34 altar boy
kopciuszek 81 (Kopciuszek) Cinderella
prze-|transport|-ować 10 to transport <transportować =transportować #across
anomalia 2 anomaly
upierać 23 (się) to insist (on: przy) =uprzeć
monografia 2 monograph
instytucjon|-alny 0 institutional <instytucja ~INTL:alny
pust|-yn|-ny 0 desert <pustynia ~ADJ:ny
pierw|-o-|rod|-ny 0 firstborn; (grzech pierworodny) original sin ~CMP:compound #first||birth
manuskrypt 9 manuscript
zamęt 9 confusion, turmoil
kosmetycz|-ny 0 cosmetic, beauty <kosmetyk ~ADJ:ny
opalać 11 (się) to sunbathe =opalić
wieśn|-iak 16 yokel, boor (contemptuous); peasant, villager (old-fashioned) <wieś ~SFX:inhab #village
zbyt|-ni 55 excessive <zbyt #|(adjective)
bez-|sen|-n|-ość 8 insomnia <bezsenny ~SFX:osc
brzusz|-ny 0 abdominal <brzuch ~ADJ:ny
jaszczurka 1 lizard
lity 59 solid (of rock, of gold)
o-|tocz|-ka 1 aura; rim, coating <otoczyć ~NOM:ek
pneumatyczny 0 pneumatic
gapa 5 scatterbrain, dope (also of a man); (na gapę) without a ticket
przypadłość 8 ailment
zadziwiać 128 to astonish, amaze =zadziwić
ląd|-owisko 66 landing site, helipad <lądować ~SFX:isko
mał|-o-|let|-ni 55 underage <lato ~CMP:compound #few||year|(adjective)
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
detektor 42 detector
obrzęk 13 swelling
panień|-ski 7 maiden (of a name); (wieczór panieński) hen night <panna ~ADJ:ski #maiden|of …
za-|sadz|-ka 1 ambush #behind|set|thing
wy-|rost|-ek 20 appendix; teenage boy <wyrosnąć ~NOM:ek #out|grow|thing
pielucha 131 nappy
pucz 72 coup, putsch
o-|truć 102 to poison <truć =truć ~ASP:pf
przekora 223 contrariness, defiance
miliard|-er 25 billionaire <miliard #|one who
gips 3 plaster (cast)
youtuber 25 YouTuber
dys-|komfort 9 discomfort <komfort #not|comfort
z-|wlekać 307 to put off, to delay (with: z) <wlec #(faded)
miłosier|-ny 6 merciful <miłosierdzie ~ADJ:ny
sparing 13 practice match
po-|chwal|-ać 76 to approve of <chwalić #(faded)|praise|(verb)
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
tornado 261 tornado
zaprzeć 169 to brace; (się) to deny; to dig one’s heels in =zapierać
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
wiedeń|-ski 7 Viennese <Wiedeń ~ADJ:ski
chromosom 3 chromosome
wy-|czerp|-ujący 18 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 14 espionage <szpieg ~SFX:stwo
quiz 3 quiz
pokoj|-ówka 1 chambermaid <pokój
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
morder|-czy 18 murderous; gruelling <morderca #|(adjective)
eskalacja 2 escalation
prze-|srać 129 to blow, to waste (vulgar); (mieć przesrane) to be in deep trouble (vulgar) <srać #through
debiut|-ować 133 to make one’s debut <debiut =zadebiutować ~VRB:ować
siódem|-ka 1 seven, number seven <siedem #|thing
panik|-ować 109 to panic <panika =spanikować ~VRB:ować
od-|wzor|-ować 10 to reproduce, to copy; to map <wzór =odwzorowywać ~VRB:ować #(faded)
akceptow|-alny 0 acceptable <akceptować ~ADJ:alny
Jowisz 785 Jupiter
diagram 3 diagram
za-|pał|-ka 1 match (to light a fire) <zapalić ~NOM:ek #starting|burn
na-|znacz|-yć 15 to mark <znaczyć =naznaczać #onto
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
walc 209 waltz
synchroniz|-acja 2 synchronisation <synchronizować ~INTL:cja
pizz|-eria 2 pizzeria <pizza ~SFX:place #pizza|place for
dedyk|-acja 2 dedication (in a book, for a song) <dedykować ~INTL:cja
biał|-aczka 1 leukaemia <biały #white
prze-|marsz 72 march, marching past <marsz #through|march
ojczym 49 stepfather <ojciec
z-|bocz|-enie 4 perversion #off|side|(noun)
bogac|-ić 374 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
za-|tłocz|-ony 31 crowded <zatłoczyć ~PART:ny #full|crowd
nawiedzić 61 to strike (of a disaster); to haunt =nawiedzać
prze-|kaź|-nik 17 relay, transmitter <przekazać ~SFX:nik
galaret|-ka 1 jelly <galareta ~DIM:fn
diabel|-ski 7 devilish, devil’s <diabeł ~ADJ:ski
barszcz 82 beetroot soup, borscht
jezuita 92 Jesuit
doić 714 to milk =wydoić
hurt 9 wholesale (trade in large amounts)
predyspozycja 2 aptitude, predisposition
pływ|-ak 16 swimmer <pływać ~SFX:agent
małp|-ka 1 little monkey; miniature (of vodka) (informal) <małpa ~DIM:fn
do-|rad|-czy 18 advisory <doradca #||(adjective)
republik|-ański 7 republican <republika ~ADJ:ski
jard 473 yard (91 cm)
safari 51 safari
kołnierz 54 collar
do-|pis|-ek 29 note (added), postscript <dopisać ~NOM:ek
maturz|-ysta 36 school-leaver (sitting the final exams) <matura ~INTL:ista
regul|-ator 42 regulator, control <regulować #|thing that
trąba 5 trumpet; trunk (of an elephant)
analny 0 anal
po-|grom|-ca 47 conqueror; tamer (of lions); (Pogromcy duchów) Ghostbusters <pogromić ~SFX:agent #(faded)|thunder|one who
prze-|pysz|-ny 6 delicious <pyszny #very
płod|-n|-ość 8 fertility <płodny ~SFX:osc
doza 5 dose
brunetka 1 brunette
wy-|siedl|-ić 225 to evict, to displace =wysiedlać #out|settle|(verb)
człon 3 part, segment
wieprz 214 hog
Rumun 49 Romanian (a man) <Rumunia
profanacja 2 desecration
chaot|-yczny 6 chaotic <chaos ~INTL:yczny
osłaniać 11 to shield <osłonić =osłonić
roz-|różn|-ić 41 to distinguish, tell apart <różnić =rozróżniać #apart
paleta 21 palette; pallet
wy-|walać 23 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
za-|kłócić 74 to disturb, to disrupt <kłócić =zakłócać #done
trzy|let|-ni 55 three-year-old, three-year <lato ~CMP:number #three|year
prezydium 65 presidium
sceptyczny 0 sceptical
liter|-ówka 1 typo <litera
roze-|rwać 160 to tear apart; (się) to have some fun <rwać =rozrywać #apart
szopa 5 shed
przynęta 21 bait
sarna 1040 roe deer
narrat|-or 25 narrator <narracja #|one who
u-|stabil|-izować 10 to stabilise; (się) to settle, to become stable <stabilizować =stabilizować ~ASP:pf
s-|pust 85 trigger <spuścić ~NOM:zero
opar 30 (opary) fumes, vapour
po-|układać 37 to put in order, to arrange (one after another) <układać #one by one
wchłaniać 11 to absorb, soak up =wchłonąć
czuj|-n|-ość 8 vigilance <czujny ~SFX:osc
maj|-ówka 1 long weekend in May; picnic <maj
potknąć 70 (się) to stumble, to trip (over: o) =potykać
wzor|-owy 0 exemplary, model <wzór ~ADJ:owy
pier|-nik 17 gingerbread <pieprz #pepper|thing
pociecha 131 comfort, joy; kid (informal)
zgrabny 6 shapely; deft
wstecz|-ny 0 reverse, backward <wstecz ~ADJ:ny
orygin|-aln|-ość 8 originality <oryginalny ~SFX:osc
flag|-owy 0 flagship <flaga ~ADJ:owy
napotykać 259 to come across, encounter =napotkać
hanieb|-ny 6 shameful, disgraceful <hańba ~ADJ:ny
ileż 777 how much, how many (with feeling)
stymulować 12 to stimulate
u-|szczęśliw|-ić 44 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
kapitalistyczny 0 capitalist <kapitalizm
od-|wieźć 351 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
między-|ludz|-ki 7 interpersonal <ludzki ~ADJ:ski #between|people
dżinsy 735 jeans
z-|bior|-czy 18 collective, combined <zbiór #||(adjective)
nie-|konwencjon|-alny 0 unconventional <konwencjonalny ~ADJ:neg
roz-|bro|-ić 146 to disarm; to defuse <broń =rozbrajać #un-||(verb)
roz-|ruch 89 start-up (of a machine); (rozruchy) riots <ruch #starting|movement
łożysko 66 bearing (of a machine); placenta; river bed <łoże
wy-|palać 38 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 456 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 101 foot (of a mountain) <noga #under|foot
wełna 5 wool
rekrutac|-yjny 0 recruitment, selection <rekrutacja ~INTL:yjny
map|-ka 1 small map <mapa ~DIM:fn
czar|-ować 46 to cast spells, to charm <czar =oczarować ~VRB:ować
zebra 27 zebra; zebra crossing
żmija 453 viper, adder
puma 5 puma
za-|sad|-n|-ość 8 soundness, legitimacy (of a claim) <zasadny ~SFX:osc
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
dzierż|-awa 5 lease, tenancy <dzierżyć #|(noun)
mediacja 2 mediation
adwoka|-cki 7 lawyer’s, legal (as in legal practice) <adwokat ~ADJ:ski
za-|grod|-a 114 farmstead; pen (for animals) #(faded)|fence
po-|walać 19 to knock down; to stun, to bowl over (informal) <powalić =powalić ~ASP:ipf #down|topple
park|-owy 0 park <park ~ADJ:owy
eksterminacja 2 extermination
muł 510 mule; silt
miniatura 27 miniature
regent 34 regent
dziewczęcy 18 girlish, girl’s <dziewczyna
konsekwentny 6 consistent
eskorta 21 escort
zaczepić 44 to hook, catch (on); to accost =zaczepiać
wor|-ecz|-ek 20 small bag; (woreczek żółciowy) gall bladder <worek ~DIM:m
nie-|ludz|-ki 7 inhuman <ludzki ~ADJ:neg
miażdżyć 100 to crush =zmiażdżyć
inwalidz|-ki 7 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
nawigac|-yjny 0 navigation <nawigacja ~INTL:yjny
tłuszcz|-owy 0 fat, fatty <tłuszcz ~ADJ:owy
Kioto 139 Kyoto
podob|-izna 113 likeness, portrait <podobny #|(noun)
kamer|-ka 1 webcam, small camera <kamera ~DIM:fn
roz-|jebać 200 to smash up, to wreck (vulgar) <jebać #apart
wy-|czek|-iwać 135 to wait eagerly (for: GEN) <czekać ~ASP:ipf #to the end
re-|prywat|-yzacja 2 return of property (seized by the communist state) <prywatny #back|private
ryk 13 roar
po-|wiew 3 breath of wind <powiewać ~NOM:zero
dywizjon 3 squadron, battalion
decyz|-yjny 0 decision-making <decyzja ~INTL:yjny
serc|-owy 0 heart, cardiac <serce ~ADJ:owy
rzecz|-nicz|-ka 1 spokeswoman <rzecznik ~SFX:fem #speech||female
do-|myśl|-ny 6 default <domyślić ~ADJ:ny
abonent 34 subscriber <abonament
mę|-stwo 14 bravery, valour <mąż ~SFX:stwo #man
wirus|-owy 0 viral <wirus ~ADJ:owy
rzepa 5 turnip
wskrzesić 124 to bring back to life =wskrzeszać
na-|pełn|-ić 41 to fill <pełny =napełniać ~VRB:ić #full
duchow|-ieństwo 14 the clergy <duchowny ~SFX:stwo
milimetr 42 millimetre <metr
gaz|-o-|ciąg 13 gas pipeline <gaz ~CMP:compound #gas||pull
ziem|-ianin 153 landowner; earthling <ziemia #|one who
o-|skarż|-yciel 84 prosecutor, accuser <oskarżyć ~SFX:agent
cygaro 288 cigar
bibliotek|-arz 32 librarian <biblioteka ~SFX:arz
cewka 1 coil; (cewka moczowa) urethra
animator 25 organiser, entertainer; animator
korelacja 2 correlation
błękit 9 sky blue
weganin 153 vegan
kokos 71 coconut
priorytet|-owy 0 priority <priorytet ~ADJ:owy
monolog 13 monologue
narciarstwo 14 skiing
menel 84 wino, down-and-out (contemptuous)
ze-|mdl|-eć 98 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
kombatant 34 war veteran
z-|buntow|-any 0 rebellious, rebel <zbuntować ~PART:ny
s-|chow|-ek 20 cubbyhole; clipboard (in computing) <schować ~NOM:ek
wentylacja 2 ventilation
gong 13 gong
prze-|rosnąć 361 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerastać #over
ser|-ek 20 soft cheese <ser ~DIM:m
nie-|co|dzien|-ny 0 unusual, out of the ordinary <codzienny ~ADJ:neg
now|-in|-ka 1 piece of news; novelty <nowina ~DIM:fn
należy|-ty 59 proper, due <należeć ~PART:ny
figurować 137 to be listed, to appear (on a list: na)
Lidia 2 a woman’s name
asteroida 33 asteroid
destrukcja 2 destruction
piksel 141 pixel
w-|targnąć 70 to burst in, to invade (do) <targać #in
z-|mien|-n|-ość 8 variability <zmienny ~SFX:osc
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
humorystyczny 0 humorous <humor
leming 52 lemming
wice-|dyrektor 25 deputy director <dyrektor #deputy|director
sułtan 49 sultan
wymykać 19 (się) to slip out =wymknąć
kuź|-nia 39 forge, smithy <kuć ~SFX:place
nie-|pokon|-any 0 undefeated, invincible <pokonać ~PART:ny
niedokończony 31 unfinished <dokończyć
cielesny 162 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
diament|-owy 0 diamond <diament ~ADJ:owy
wierzba 5 willow
taryfa 5 tariff; (informal) taxi
psalm 3 psalm
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
sapać 253 to pant, to puff
rad|-ować 104 to gladden; (się) to rejoice <rad =uradować ~VRB:ić #glad|make
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
marmur 30 marble
lupa 5 magnifying glass
o-|grzewać 11 to heat, to warm; (się) to warm up, to get warm <ogrzać =ogrzać ~ASP:ipf
przełknąć 70 to swallow =przełykać
gryz|-oń 304 rodent <gryźć #bite
porcelana 5 porcelain, china
z-|jawiać 77 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
omen 3 omen
poligon 3 military training ground
sądowniczy 18 judicial <sąd
pikantny 6 spicy, hot
magazyn|-ek 291 magazine (of a gun) <magazyn ~DIM:m
brzytwa 286 (cut-throat) razor
reżyser|-ka 1 director (a woman); control room <reżyser ~SFX:fem
gwizd|-ek 20 whistle <gwizdać ~NOM:ek
jaguar 130 jaguar
sam|-o-|rząd|-owiec 108 local politician <samorząd ~SFX:agent
transfer|-owy 0 transfer <transfer ~ADJ:owy
straż|-a|-cki 7 fire brigade, fireman’s <strażak ~ADJ:ski
port|-owy 0 port, harbour <port ~ADJ:owy
kieszonkowe 491 pocket money <kieszonka
radom|-ski 7 of Radom <Radom ~ADJ:ski
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 30 bazaar, market
covid 690 Covid
tofu 51 tofu
kuchen|-ka 1 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|płakać 430 to burst into tears <płakać #starting
z-|nie-|wol|-ić 313 to enslave, to subdue =zniewalać #make|not|free|(verb)
ketchup 3 ketchup
auto-|biografi|-a 2 autobiography <biografia #self|biography
symetria 2 symmetry
laureat|-ka 1 prizewinner (a woman) <laureat ~SFX:fem
krwinka 1 blood cell <krew
Czarn|-o-|góra 316 Montenegro <góra ~CMP:compound #black||mountain
u-|twierdzać 23 to confirm, to strengthen (in a belief: w) <utwierdzić =utwierdzić ~ASP:ipf #(faded)|make firm
sakralny 0 sacred, religious
za-|program|-ować 10 to program <programować =programować ~ASP:pf
detal|-iczny 0 retail <detal ~INTL:yczny #retail|-ic
wy-|cierać 23 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 21 mint
po-|wierzch|-ni|-owy 0 surface <powierzchnia ~ADJ:owy
siedem|-dziesiąt|-y 59 seventieth <siedemdziesiąt
pulpit 9 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
blog|-er|-ka 1 blogger (a woman) <bloger ~SFX:fem
rój 122 swarm
doniczka 1 flowerpot
klepać 233 to pat, to slap; to rattle off (informal) =klepnąć
pięćset 400 five hundred
roz-|lew 3 (rozlew krwi) bloodshed; bottling <rozlać ~NOM:zero
doświadcz|-alny 0 experimental <doświadczyć ~ADJ:ny #experience
dziel|-nic|-owy 0 district; (as a noun) neighbourhood policeman <dzielnica ~ADJ:owy
pług 17 plough
zatkać 37 to block, plug =zatykać
stron|-nictwo 14 political party, faction <strona ~SFX:stwo
u-|pokorz|-yć 1141 to humiliate <pokora =upokarzać #make||(verb)
grosz|-ek 29 peas; polka dot <groch ~DIM:m
rujn|-ować 46 to ruin <ruina =zrujnować ~VRB:ować
koić 809 to soothe =ukoić
piastować 12 to hold (an office)
na-|karmić 44 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 231 peach
do-|dzwonić 258 (się) to get through (on the phone) <dzwonić #as far as
wybryk 13 prank, excess; (wybryk natury) freak of nature
flak 17 gut; (plural) tripe
czarodziej|-ka 1 sorceress <czarodziej #|thing
forteca 26 fortress
za-|staw|-a 5 tableware, dinner service <zastawić ~NOM:zero #full|make stand|(noun)
za-|mask|-ować 10 to mask, to hide; (się) to put on a mask <maskować =maskować #done
determinować 256 to determine =zdeterminować
używ|-ka 1 stimulant (coffee, alcohol, tobacco) <używać ~NOM:ek
skansen 3 open-air museum
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
grat 405 piece of junk; old banger (informal)
krótk|-o-|trwa|-ły 50 short-lived <krótki ~CMP:compound #short||last
wena 5 inspiration
karnacja 2 complexion
maniera 27 mannerism; (maniery) manners
kopyto 148 hoof
psycha 131 mind, nerves (informal) <psychika
o-|czyszcz|-alnia 39 sewage works <oczyszczać ~SFX:place
pierdolnąć 90 to hit, to whack (vulgar); to go bang (vulgar) <pierdolić
nawiedzać 11 to strike (of a disaster); to haunt =nawiedzić
huśt|-awka 1 swing <huśtać ~SFX:tool #swing|thing for
dym|-ny 0 smoke <dym ~ADJ:ny
tren|-er|-ski 7 coaching <trener ~ADJ:ski
nie-|komplet|-ny 0 incomplete <kompletny ~ADJ:neg
s-|pragni|-ony 31 thirsty <pragnąć ~PART:ny #done|desire
wir|-ować 46 to spin, to whirl <wir ~VRB:ować
u-|rozmaic|-ić 74 to vary, to liven up <rozmaity =urozmaicać ~VRB:ić #make
płatniczy 18 payment <płatność
kolektyw 3 collective, team
hrab|-ina 5 countess <hrabia #|(noun)
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
co-|tygodni|-owy 0 weekly <tydzień ~ADJ:owy #every|week
paluch 210 big toe; big finger (informal) <palec
lew|-ic|-owiec 108 left-winger <lewica ~SFX:agent
przymierzać 38 to try on; (się) to be about to =przymierzyć
arogan|-cki 7 arrogant <arogant ~ADJ:ski #arrogant
od-|łam 3 splinter group, faction <odłamać ~NOM:zero
sterylizacja 2 sterilisation
wy-|chwal|-ać 11 to praise, to extol <chwalić ~ASP:ipf #(faded)||keep …ing
tułów 1126 trunk, torso
kolaboracja 2 collaboration (with an occupier)
bez-|litos|-ny 162 merciless, ruthless <litość ~ADJ:ny #without|pity
grawitac|-yjny 0 gravitational <grawitacja ~INTL:yjny
na-|brzeż|-e 101 quay, waterfront <brzeg ~NPFX:place #on|shore|(noun)
wy-|lat|-ywać 260 to fly out, take off <latać =wylecieć ~ASP:ipf #out
w-|płacać 11 to pay in <płacić =wpłacić
pułap 3 ceiling, upper limit
transkrypcja 2 transcription
odżywczy 18 nutritional
arbiter 367 referee; arbiter
za-|pach|-owy 0 scented <zapach ~ADJ:owy
prze-|rzut 9 metastasis; transfer, airlift <rzut #over|throw
mocz|-owy 0 urinary <mocz ~ADJ:owy
nie-|duży 886 small, not big <duży ~ADJ:neg
płotka 1 roach (a fish); small fry
szar|-ość 8 greyness <szary ~SFX:osc
car|-ski 7 tsarist <car ~ADJ:ski
jęczeć 140 to moan, groan =jęknąć
zbawić 44 to save, to redeem =zbawiać
za-|wieszać 11 to hang up; to suspend; (się) to freeze, to hang (of a computer) <zawiesić =zawiesić ~ASP:ipf
stad|-nina 5 stud farm <stado #|(noun)
imprez|-ka 1 little party (informal) <impreza ~DIM:fn
znacz|-nik 17 marker, tag <znaczyć ~SFX:nik
s-|plot 9 weave; tangle, combination (of circumstances) #together|weave
radioaktywny 0 radioactive
wy-|prać 1196 to wash (clothes) <prać =prać ~ASP:pf
walecz|-ny 6 valiant, brave <walka ~ADJ:ny #fight
identyfikac|-yjny 0 identification <identyfikacja ~INTL:yjny
u-|rzeczyw|-istn|-ić 41 to make real, to put into effect <rzeczywisty =urzeczywistniać ~VRB:ić #make
smukły 145 slender, slim
kartografia 2 cartography
trzoda 114 herd; (trzoda chlewna) pigs
petarda 33 firecracker
magazyn|-ować 12 to store <magazyn =zmagazynować ~VRB:ować
ogólnoświatowy 0 worldwide, global <światowy
nad-|ciągać 78 to approach, to draw near <nadciągnąć =nadciągnąć ~ASP:ipf
mop 182 mop
polonez 68 polonaise (a dance); (Polonez) a Polish make of car
arch-|anioł 638 archangel <anioł #chief|angel
sil|-nik|-owy 0 engine, motor <silnik ~ADJ:owy
nad-|rzęd|-ny 0 overriding, superior ~ADJ:ny #over|rank
hollywoodzki 7 Hollywood
sygnatura 27 reference number; signature (on a work of art)
runąć 178 to collapse, come crashing down
kartel 69 cartel
bez-|sil|-n|-ość 8 helplessness, powerlessness <bezsilny ~SFX:osc
oczywist|-ość 8 something obvious <oczywisty ~SFX:osc
ciekły 50 liquid
dęty 59 wind (of an instrument), brass (of a band); inflated
wy-|chowa|-wcz|-yni 251 class teacher (a woman) <wychowawca ~SFX:fem
przy-|garnąć 90 to take in, to give a home to; to hug <garnąć =przygarniać #to|gather
meldować 104 to report; to register (an address) =zameldować
Marysia 248 a woman’s name (short for Maria) <Maria
furgonetka 1 van
kalifat 9 caliphate
miniatur|-owy 0 miniature <miniatura ~ADJ:owy
entuzjasta 36 enthusiast <entuzjazm
giełd|-owy 0 stock-exchange <giełda ~ADJ:owy
salto 148 somersault
platyna 5 platinum
rzeź|-nik 16 butcher <rzeź ~SFX:nik
mogiła 126 grave (bookish)
łyżwa 286 ice skate
koron|-ka 1 lace; crown (on a tooth) <korona ~DIM:fn
konsumpc|-yjny 0 consumer (as in consumer society) <konsumpcja ~INTL:yjny
ze-|trzeć 1243 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <trzeć =ścierać #off
przeświadczenie 4 conviction, belief
zodiak 13 zodiac
do-|tk|-liwy 43 severe, painful <dotknąć ~ADJ:liwy
mag|-ik 16 magician <magia #|one who
ekshumacja 2 exhumation
rachunk|-ow|-ość 8 accounting <rachunek ~SFX:osc #account
z-|wątpić 180 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
baton|-ik 173 chocolate bar <baton ~DIM:m
mutant 34 mutant <mutacja
z-|gas|-ić 124 to put out, to switch off (a light) <gasić =gasić #done
trapić 1115 to trouble, to worry; (się) to worry (about: INS)
kazn|-o-|dziej|-a 797 preacher <kazanie ~CMP:compound #preach||do
współ-|czes|-n|-ość 8 the present day <współczesny ~SFX:osc
mied|-nica 26 washbowl; pelvis <miedź #|thing
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
re-|wital|-izacja 2 regeneration (of a district) #again|life
kilometr|-owy 0 kilometre-long <kilometr ~ADJ:owy
drapać 504 to scratch =podrapać
molekularny 0 molecular
zupełn|-ość 8 completeness (bookish); (w zupełności) entirely <zupełny ~SFX:osc
wywiesić 124 to hang out, put up (a notice) =wywieszać
do-|ros|-ł|-ość 8 adulthood <dorosły ~SFX:osc
odrażający 18 repulsive, disgusting
nie-|z-|łom|-ny 0 steadfast, unbreakable <łamać ~ADJ:alny #not|(faded)|break
szkol|-eni|-owiec 108 coach, trainer <szkolenie ~SFX:agent
Antarktyda 366 Antarctica
doktor|-ski 7 doctoral <doktor ~ADJ:ski
Palestyń|-czyk 16 Palestinian <Palestyna ~SFX:inhab
przystojn|-iak 16 good-looking man (informal) <przystojny ~SFX:trait #handsome|one who
magnez 3 magnesium
hufiec 110 troop (of scouts); regiment (old-fashioned)
wy-|susz|-yć 15 to dry <suszyć =suszyć ~ASP:pf
skrzydeł|-ko 53 little wing; chicken wing <skrzydło ~DIM:fn
Kore|-ańczyk 16 Korean (a man) <Korea ~SFX:inhab
pira|-ctwo 14 piracy <pirat ~SFX:stwo
hierarch|-a 336 church dignitary <hierarchia
len 835 flax; linen
przy-|należeć 140 to belong, to be a member (of: do) <należeć #to
od-|żyw|-ka 1 conditioner (for hair); supplement (for athletes) <żywić ~NOM:ek #(faded)|feed
pył|-ek 29 pollen; speck of dust <pył ~DIM:m
ultimatum 65 ultimatum
przyjaciel|-ski 7 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
kotł|-ownia 39 boiler room <kocioł ~SFX:place #boiler
owalny 0 oval
hołota 21 rabble (contemptuous)
młod|-ociany 0 juvenile, underage <młody #young
pluralizm 3 pluralism
odchody 87 droppings, excrement <odchodzić
strzel|-ba 5 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
hipotet|-yczny 0 hypothetical <hipoteza ~INTL:yczny
autoryz|-acja 2 authorisation <autoryzować ~INTL:cja
jamajski 7 Jamaican
o-|parz|-enie 4 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 154 comb
Szwajcar 25 Swiss (a man) <Szwajcaria
relikt 9 relic, survival (from the past)
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
eksploracja 2 exploration
dolec 391 buck, dollar (informal) <dolar
dźwigać 11 to carry, to lift (something heavy) =dźwignąć
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
ludz|-ik 845 little figure, little man ~DIM:m #people
kiszony 31 sour, pickled in brine
pira|-cki 7 pirate, pirated <pirat ~ADJ:ski
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
u-|zdrow|-isko 66 health resort, spa <zdrowy ~SFX:isko #make|healthy
polon|-ijny 0 of Poles living abroad <Polonia ~INTL:yjny
hydraulik 16 plumber
recenz|-ent 34 reviewer, critic <recenzja #|one who
u-|szczerb|-ek 29 damage, detriment #(faded)|chip|thing
wotum 65 vote (of confidence)
po-|sadz|-ka 1 floor (of tiles, of stone) #(faded)|set|thing
gasnąć 745 to go out (of a light, a fire), to fade =zgasnąć
u-|pragn|-iony 31 longed-for <pragnąć #(faded)|long
flet 9 flute
do-|tyk|-owy 0 touch (as in touch screen) <dotyk ~ADJ:owy
regeneracja 2 regeneration, recovery
lin|-ka 1 thin rope, cable <lina ~DIM:fn
za-|licz|-ka 1 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 299 seventy
respekt 9 respect
za-|wias 3 hinge; (zawiasy) suspended sentence (informal) #(faded)|hang
eksploatować 12 to exploit, to run (machines)
za-|gadać 60 to start talking to, chat up (informal); (się) to lose oneself in conversation <gadać #starting
matowy 0 matt, dull
luk 13 hatch, hold (of a ship or a plane)
motoryzacja 2 cars and motoring; the motor industry <motor
braknąć 664 to be lacking, to run out =zabraknąć
lśni|-ący 18 gleaming, shiny <lśnić ~PART:acy
tajemny 6 secret, arcane
zator 30 blockage, jam; embolism
osiemdziesiąt 299 eighty
rzemieśl|-nik 16 craftsman <rzemiosło ~SFX:nik #craft
s-|fotograf|-ować 10 to photograph <fotografować =fotografować #done
geodez|-yjny 0 surveying <geodezja ~INTL:yjny
z-|rzesz|-yć 15 to unite, to bring together (in an association) =zrzeszać #together|crowd|(verb)
tytoni|-owy 0 tobacco <tytoń ~ADJ:owy
czwart|-k|-owy 0 Thursday <czwartek ~ADJ:owy
wczasy 87 holiday (at a resort)
przy-|wozić 592 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
kofeina 5 caffeine
debil|-ny 0 moronic (offensive) <debil ~ADJ:ny
stol|-arz 32 carpenter, joiner <stół ~SFX:arz
dokuczać 715 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
kompas 3 compass
brat|-ni 55 brotherly, kindred <brat #|(adjective)
ob-|wieszcz|-enie 4 public notice, announcement <obwieścić ~NOM:vn
skwer 30 small square with greenery
brona 5 harrow
po-|pęd 35 drive, urge <pęd #(faded)|rush
przy-|chyl|-n|-ość 8 goodwill, favour <przychylny ~SFX:osc
szczęści|-ar|-a 27 lucky woman (informal) <szczęściarz
obcować 104 to be in contact, to commune (with: z)
sobowtór 118 double, lookalike
w-|staw|-ka 1 insert, inserted passage <wstawić ~NOM:ek
kapral 84 corporal
wrzód 93 ulcer, abscess
rewiz|-yjny 0 audit (as in audit committee) <rewizja ~INTL:yjny
templariusz 32 Knight Templar
przepuszczać 11 to let through; to miss (a chance) =przepuścić
kuć 826 to forge (iron); to cram (for an exam; informal) =wykuć
udział|-owiec 108 shareholder <udział ~SFX:agent #share|the … one
przysięg|-ły 50 sworn (translator); (as a noun) juror <przysiąc #|…-ed
od-|pychać 11 to push away, to repel <odepchnąć =odepchnąć ~ASP:ipf
kamion|-ka 1 stoneware <kamień ~DIM:fn
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
pod-|świadom|-ość 8 the subconscious <świadomy ~SFX:osc #under|conscious
psychol 84 psycho, nutter (offensive)
druk|-arz 32 printer (a person) <drukować ~SFX:arz
przy-|smak 13 delicacy, favourite food <smak #extra
wy-|łudz|-ić 201 to wheedle, to swindle (out of: od) =wyłudzać #out|delude|(verb)
prze-|minąć 219 to pass, be over (bookish) <minąć =przemijać #through
statyczny 0 static
pod-|komisj|-a 2 subcommittee <komisja #under|committee
cyc 215 tit, boob (crude)
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
liberal|-izm 3 liberalism <liberalny ~INTL:ista
wentylat|-or 42 fan, ventilator <wentylacja #|thing that
za-|cisz|-e 101 quiet place, retreat <cisza #(faded)|quiet
u-|czu|-ci|-owy 0 emotional <uczucie ~ADJ:owy
kosz|-ycz|-ek 20 little basket <koszyk ~DIM:m
insulina 5 insulin
u-|przedz|-ać 128 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf #||keep …ing
hospicjum 65 hospice
mieszk|-an|-ka 1 resident (a woman) <mieszkaniec ~SFX:fem
scen|-ka 1 scene, sketch <scena ~DIM:fn
brac|-iszek 81 little brother <brat ~DIM:m #brother|little
katalizator 42 catalyst; catalytic converter
wstyd|-liwy 43 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
lider|-ka 1 leader (a woman) <lider ~SFX:fem
po-|kaź|-ny 6 sizeable <pokazać ~ADJ:alny
koron|-ny 0 crown; (świadek koronny) crown witness <korona ~ADJ:ny
ogni|-owy 0 fire (as in fire door) <ogień ~ADJ:owy
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
drug|-o-|rzęd|-ny 0 secondary, second-rate <drugi ~CMP:compound #second||rank
u-|mow|-ny 0 contractual; symbolic, notional <umowa ~ADJ:ny
rog|-al 495 croissant, crescent roll <róg #horn|(noun)
herezja 2 heresy
kobiec|-ość 8 femininity <kobiecy ~SFX:osc
kasj|-er|-ka 1 cashier (a woman) <kasjer ~SFX:fem
zwierciadło 115 mirror (literary)
farb|-ować 75 to dye <farba =ufarbować ~VRB:ować
chilij|-ski 7 Chilean <Chile ~ADJ:ski
od-|stawać 918 to stick out; to differ from the rest <stać #off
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
narkoman 49 drug addict
od-|siad|-ka 1 stretch, time in prison (informal) <siadać ~NOM:ek #the full time|sit
wiercić 305 to drill; (się) to fidget =wywiercić
plagiat 9 plagiarism
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
wariacja 2 variation (on a theme)
pantera 27 panther
pode-|rwać 160 to chat up, to pick up (informal); to pull up, to stir into action; (się) to jump up <rwać =podrywać #up
przekładnia 39 gear, transmission
wulgar|-yzm 3 swear word <wulgarny ~INTL:ista
roz-|rachun|-ek 29 reckoning, settling of accounts <rachunek #apart|account|thing
ob-|nos|-ić 904 (się) to flaunt, to parade (something: z) <nosić #all around
dwor|-ski 7 court, courtly <dwór ~ADJ:ski
nie-|korzyść 8 (na niekorzyść) to the disadvantage of <korzyść ~ADJ:neg
ze-|srać 60 (się) to shit oneself (vulgar) <srać #done
po-|równ|-awczy 18 comparative <porównać #||(adjective)
wy-|tycz|-yć 15 to mark out, to set (a route, a goal) =wytyczać #out|pole|(verb)
miel|-ony 31 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 63 to fund; to treat (someone to) =ufundować
zderzyć 112 (się) to collide, to crash (with: z) =zderzać
słom|-ka 1 drinking straw <słoma ~DIM:fn
nie-|natur|-alny 0 unnatural <naturalny ~ADJ:neg
mewa 5 seagull
hulaj|nog|-a 222 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
baczność 8 attention (a military posture)
chałupa 5 cottage, hut
integrac|-yjny 0 integration; team-building <integracja ~INTL:yjny
styliz|-acja 2 outfit, styling <stylizować ~INTL:cja
usprawnić 41 to improve, to make more efficient <sprawny =usprawniać
hebrajski 7 Hebrew
fiut 183 dick, prick (vulgar)
błądz|-ić 281 to wander, go astray; to err <błąd =zabłądzić #|(verb)
owcz|-ar|-ek 119 sheepdog; (owczarek niemiecki) German shepherd <owca ~DIM:m #sheep|one who|little
żubr 130 bison (European)
ogrod|-nicz|-y 18 gardening, garden (as in garden centre) <ogrodnik
ortodoksyjny 0 orthodox
książęc|-y 18 princely, ducal <książę
kulminacyjny 0 culminating; (punkt kulminacyjny) climax
odsłaniać 11 to uncover, to reveal, to unveil <odsłonić =odsłonić
z-|męcz|-yć 15 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
przeciwpożarowy 0 fire-fighting, fire-prevention <pożar
piask|-owiec 110 sandstone <piasek
dywidenda 33 dividend
znamienny 6 significant, telling
krąż|-ownik 17 cruiser <krążyć ~SFX:nik
zdychać 62 to die, be dying (of an animal) =zdechnąć
logować 63 (się) to log in (to: do, na) =zalogować
remiza 5 fire station
odosobniony 31 isolated, solitary
ze-|stres|-ować 57 to stress somebody out; (się) to get stressed <stresować =stresować #done
nieudolny 0 inept, clumsy
cysterna 5 tanker; cistern
zamierz|-enie 4 intention, plan <zamierzać ~NOM:vn
z-|nie-|waż|-yć 15 to insult =znieważać #make|not|weigh|(verb)
raż|-ący 18 glaring, blatant <razić ~PART:acy
mikser 42 mixer, blender
za-|radz|-ić 201 to remedy, to do something about (+ dative) <radzić #(faded)
u-|wieś|-ć 330 to seduce =uwodzić #away|lead
od-|naw|-iać 11 to renew, to renovate <odnowić =odnowić ~ASP:ipf #||keep …ing
abstrakcja 2 abstraction
pytan|-ko 53 little question (informal) <pytanie ~DIM:fn
metropolita 92 metropolitan (archbishop)
stereotyp|-owy 0 stereotypical <stereotyp ~ADJ:owy
antropologia 2 anthropology
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
prewenc|-yjny 0 preventive <prewencja ~INTL:yjny
gimbaza 5 schoolkids (contemptuous slang) <gimnazjum
menda 33 crab louse; creep (offensive)
bujny 6 lush, luxuriant
zakon|-nik 16 monk <zakon ~SFX:nik
koral|-owy 0 coral <koral ~ADJ:owy
trąb|-ić 1116 to blow (a trumpet); to hoot <trąba =zatrąbić #|(verb)
świerk 13 spruce
kur|-ka 1 little hen; chanterelle <kura ~DIM:fn
odporn|-ości|-owy 0 immune <odporność ~ADJ:owy
przy-|słowi|-owy 0 proverbial <przysłowie ~ADJ:owy
przy-|łącz|-ać 38 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf #||keep …ing
ogrod|-ni|-ctwo 14 gardening, horticulture <ogrodnik ~SFX:stwo
doktor|-ant 34 PhD student <doktorat
wór 452 sack
miot|-ła 342 broom <mieść #sweep|thing for
kompan 49 companion, pal
kapitalny 6 superb; (remont kapitalny) complete overhaul
nurek 81 diver
bochenek 20 loaf
akredytacja 2 accreditation
tom|-ik 13 slim volume (of poems) <tom ~DIM:m
prost|-ak 16 boor <prosty ~SFX:agent
psych|-o-|terapia 2 psychotherapy <terapia ~CMP:compound #mind||therapy
pochodnia 39 torch (that burns)
dziecię 150 child (old, literary; today dziecko)
prze-|twór|-stwo 14 processing (of food) ~SFX:stwo #over|make
wierz|-yciel 84 creditor <wierzyć ~SFX:agent
z-|miażdżyć 15 to crush <miażdżyć =miażdżyć #done
za-|kod|-ować 10 to encode; to fix in one’s memory <kodować =kodować #done
wy-|po-|czą|-ć 1195 to have a good rest =wypoczywać #to the end|(faded)|rest
nik|-ły 145 faint, slight, very small <niknąć ~PART:ly #fade|that has …
grzesz|-ny 6 sinful <grzech ~ADJ:ny
żywioł|-owy 43 exuberant, spontaneous <żywioł ~ADJ:owy
ruch|-owy 0 motor, movement <ruch ~ADJ:owy
kuch|-ar|-ski 7 cookery <kucharz ~ADJ:ski
buź|-ka 673 little face; smiley (informal) <buzia ~DIM:fn
star|-ówka 1 the old town (informal) <stary
faworyz|-ować 12 to favour (unfairly) <faworyt ~VRB:ować
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
dar|czyń|-ca 47 donor <dar ~CMP:compound #gift|do
punkt|-acja 2 scoring, points <punkt ~INTL:cja
wielbić 465 to adore, to worship
projekt|-ant|-ka 1 designer (a woman) <projektant ~SFX:fem
siat|-k|-owy 0 net; (piłka siatkowa) volleyball <siatka ~ADJ:owy
zniewaga 64 insult
ows|-ian|-ka 1 porridge <owies #oats|of …|thing
chuligan 49 hooligan
dominik|-ański 7 Dominican <dominikanin ~ADJ:ski
za-|twierdzać 11 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
słab|-nąć 416 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
nie-|smacz|-ny 0 not tasty; in bad taste <smaczny ~ADJ:neg
flanka 742 flank
s-|kompromitować 10 to discredit; (się) to disgrace oneself <kompromitować =kompromitować #done
snuć 240 to spin (a yarn, plans); (się) to wander about; to drift (of smoke)
w-|nik|-ać 19 to penetrate; to go into, to ask closely (about: w) <wniknąć =wniknąć ~ASP:ipf #into|pass|(verb)
suwerenny 0 sovereign
liceal|-ista 36 secondary-school pupil <liceum #secondary school
kępa 5 clump, tuft
chrzan 3 horseradish
tajwań|-ski 7 Taiwanese <Tajwan ~ADJ:ski
oficyna 5 publishing house; back building
algierski 7 Algerian
sprzęgło 356 clutch (in a car)
myśl|-owy 0 mental, of thought <myśl ~ADJ:owy
krem|-owy 0 cream, creamy <krem ~ADJ:owy
obserwac|-yjny 0 observation <obserwacja ~INTL:yjny
nożyce 221 shears, large scissors <nóż
Zuzanna 5 a woman’s name
równ|-o-|waż|-ny 0 equivalent <równy ~CMP:compound #equal||weigh
u-|lecz|-yć 15 to cure, to heal (bookish) <leczyć #done
na-|ocz|-ny 0 seen with one’s own eyes; (naoczny świadek) eyewitness <oko ~ADJ:ny #on|eye
etiop|-ski 7 Ethiopian <Etiopia ~ADJ:ski
spekulować 278 to speculate
malin|-owy 0 raspberry <malina ~ADJ:owy
lot|-nik 16 airman <lot ~SFX:nik
u-|wiecz|-n|-ić 41 to immortalise, to capture (in a photo: na) <wieczny =uwieczniać ~VRB:ić #make
zainfekować 10 to infect
ubikacja 2 toilet
bałkań|-ski 7 Balkan <Bałkany ~ADJ:ski
kolorystyka 24 colour scheme <kolor
rat|-owni|-ctwo 14 rescue service, rescue work <ratownik ~SFX:stwo
debil|-izm 3 idiocy (offensive) <debil ~INTL:ista
od-|notow|-ywać 915 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 8 passivity <bierny ~SFX:osc
karmel 69 caramel
przy-|walić 177 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <walić =przywalać #onto
slang 13 slang
karaib|-ski 7 Caribbean <Karaiby ~ADJ:ski
malaria 2 malaria
po-|dyktować 57 to dictate <dyktować =dyktować #done
bomb|-owiec 110 bomber (aircraft) <bomba
muze|-alny 0 museum <muzeum ~INTL:alny
re-|socjal|-izacja 2 rehabilitation (of offenders) #again|social
mainstreamowy 0 mainstream (informal)
trzy|-dziest|-ka 1 (number) thirty; thirtieth birthday <trzydzieści #||thing
socjolog|-iczny 0 sociological <socjologia ~INTL:yczny
pelikan 68 pelican
wiel|-o-|funkcyj|-ny 0 multi-purpose, multifunctional <funkcja ~CMP:compound #many||function
ordynator 25 head of a hospital ward
sztylet 9 dagger
bliźni|-acz|-y 18 twin <bliźniak
kaktus 71 cactus
Ruś 471 Rus (the old East Slavic lands)
aniel|-ski 7 angelic <anioł ~ADJ:ski
w-|nieb|-o-|wzię|-cie 45 (Wniebowzięcie) the Assumption <niebo ~CMP:compound #into|heaven||take
przygod|-owy 0 adventure <przygoda ~ADJ:owy
teka 24 briefcase, portfolio
pieczarka 1 button mushroom
gastronom|-iczny 0 catering, restaurant (as in restaurant trade) <gastronomia ~INTL:yczny
zbieżn|-ość 8 coincidence, convergence <zbieżny ~SFX:osc
prze-|rodz|-ić 1007 (się) to turn, to develop (into: w) <rodzić =przeradzać #over again
wymrzeć 266 to die out =wymierać
hulać 78 to rage, to blow (of wind); to live it up
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
nie-|godny 0 unworthy (of: GEN) <godny ~ADJ:neg
głóg 237 hawthorn
nie-|pod-|waż|-alny 0 indisputable <podważać ~ADJ:alny #not|under|lever
rewolwer 30 revolver
za-|marz|-nąć 591 to freeze (over) <marznąć =zamarzać #over
bursztyn 3 amber
mdłości 411 nausea
rokowa|-nie 4 prognosis; (rokowania) negotiations <rokować ~NOM:vn
macierzyński 7 maternal; (urlop macierzyński) maternity leave
brzemię 252 burden
reformacja 2 the Reformation
cwany 695 crafty, sly (informal)
błazen 656 clown, fool
rubin 3 ruby
za-|imponować 91 to impress <imponować =imponować ~ASP:pf
efekt|-owny 6 spectacular, striking <efekt ~ADJ:ny
prewencja 2 prevention; riot police
mokr|-adło 115 marsh, wetland <mokry #wet|thing
szczuć 589 to set (a dog on somebody: INS ACC); to stir up hatred (against: na) =poszczuć
musz|-ka 1 bow tie; little fly <mucha ~DIM:fn
zażenowanie 4 embarrassment
nie-|za-|wis|-ł|-ość 8 independence (of judges) ~SFX:osc #not|(faded)|hang
mustang 52 mustang
inwalida 779 disabled person (dated, can offend; today osoba z niepełnosprawnością)
przymocować 10 to fix, fasten (to: do)
koron|-acja 2 coronation <korona ~INTL:cja
o-|sąd 35 judgement <sąd #(faded)|judge
podwalina 5 (podwaliny) foundations
kobra 27 cobra
s-|poc|-ić 273 (się) to get sweaty <pocić =pocić #done
przed-|szkol|-ny 0 nursery-school <przedszkole ~ADJ:ny
roz-|puszcz|-aln|-ik 17 solvent <rozpuszczać #apart|let|-able|thing
pod-|staw|-ka 1 stand, coaster <podstawić ~NOM:ek
kuratorium 65 education office (of a region)
hetman 49 hetman, commander of the old Polish army; queen (in chess)
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 169 to wipe, to dry <trzeć =wycierać #off
eter 30 ether; (w eterze) on the air
usprawn|-ienie 4 improvement (making something work better) <usprawnić ~NOM:vn
groch 89 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
rzemieśl|-nicz|-y 18 craft, artisan <rzemieślnik
jak|-ości|-owy 0 qualitative, quality <jakość ~ADJ:owy
wydobyć 241 to extract, to get out; to mine; (się) to get out, to come out (of: z) =wydobywać
cynamon 3 cinnamon
s-|cal|-ić 56 to merge, to unite <cały =scalać ~VRB:ić #make
ułan 49 uhlan, lancer
nie-|wy-|klucz|-ony 31 (niewykluczone, że …) it may well be that …, it cannot be ruled out <wykluczyć ~ADJ:neg #not|out|lock|…-ed
zboż|-owy 0 grain, cereal <zboże ~ADJ:owy
żółt|-ko 53 (egg) yolk <żółty #|thing
kompaktowy 0 compact
śwież|-ość 8 freshness <świeży ~SFX:osc
figa 64 fig
kalkulacja 2 calculation
przemyt|-nik 16 smuggler <przemyt ~SFX:nik
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 11 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
delegat|-ura 27 branch office <delegat #|-ure
oszczerstwo 14 slander
przestroga 222 warning, caution
libij|-ski 7 Libyan <Libia ~ADJ:ski
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 7 swimming <pływak ~ADJ:ski
zad 35 rump, backside
o-|barcz|-yć 15 to burden, to saddle (with: INS) <bark =obarczać #(faded)|shoulder|(verb)
gnida 33 nit; scumbag (offensive)
wy-|nagrodzić 243 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
charyzmatyczny 0 charismatic
aspiracja 2 aspiration
locha 131 sow
przeciw-|działać 19 to counteract, to prevent <działać #against
wyraz|-isty 127 expressive, distinct <wyraz ~ADJ:aty #expression|full of …
kol|-ar|-ski 7 cycling <kolarz ~ADJ:ski
do-|liczyć 15 to add (to the bill: do); (się) to make it add up <liczyć =doliczać #extra
od-|pust 85 indulgence; parish fair <odpuścić #away|let
zenit 9 zenith
o-|płak|-iwać 270 to mourn, to weep over <opłakać =opłakać ~ASP:ipf
płaz 68 amphibian
Amazonka 171 the Amazon (the river)
receptor 42 receptor
manifest|-ować 46 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
mieszkan|-ko 53 little flat <mieszkanie ~DIM:fn
wy-|trwać 97 to hold out, to persevere (in: w) <trwać #to the end
wy-|wóz 198 removal, collection (of rubbish) <wóz #out|carry
meld|-unek 29 report; registration (of address) <meldować ~NOM:ek
nie-|ciekawy 0 uninteresting, dreary <ciekawy ~ADJ:neg
asortyment 9 range (of goods)
proro|-ctwo 14 prophecy <prorok ~SFX:stwo
u-|łask|-aw|-ienie 4 pardon <ułaskawić ~NOM:vn
pępek 20 navel, belly button
z-|marszcz|-ka 1 wrinkle <marszczyć ~NOM:ek #done|wrinkle|thing
żyrafa 5 giraffe
pęcherz|-yk 17 small blister; (pęcherzyk żółciowy) gall bladder <pęcherz ~DIM:m
bieda|-ctwo 14 poor thing <biedny ~SFX:stwo
sadzonka 1 seedling <sadzić
ob-|licz|-eni|-owy 0 computing (as in computing power) <obliczenie ~ADJ:owy
adresat 34 addressee <adres
poganin 153 pagan
spocząć 1064 to rest, to sit down =spoczywać
egzorcyzm 3 exorcism
Duń|-czyk 16 Dane <Dania ~SFX:inhab
za-|chci|-anka 1 whim, craving <chcieć ~NOM:ek #(faded)|want|thing
pozorny 0 apparent, seeming
lustrz|-any 0 mirror <lustro #|(adjective)
śród-|ziemn|-o-|mor|-ski 7 Mediterranean <morski ~CMP:compound #middle|land||sea
u-|trwa|-l|-ać 11 to make permanent, to consolidate; to record <utrwalić =utrwalić ~ASP:ipf #|||keep …ing
tętni|-czy 18 arterial <tętnica #|(adjective)
font 249 font
po-|myśl|-n|-ość 8 prosperity, good fortune <pomyślny ~SFX:osc
wy-|cisnąć 186 to squeeze (out) <cisnąć =wyciskać #out
walec 265 cylinder; steamroller
kos|-ić 297 to mow <kosa =skosić #|(verb)
po-|żreć 990 to devour <żreć =pożerać #to the end
drążyć 100 to hollow out; to keep probing =wydrążyć
Ślązak 16 Silesian (a man) <Śląsk
pod-|tekst 85 subtext, hidden meaning <tekst #under|text
przyrządzać 38 to prepare, make (food) =przyrządzić
pod-|zespół 294 component, sub-assembly <zespół #under|team
rzeź|-nia 39 slaughterhouse <rzeź ~SFX:place
strateg 164 strategist <strategia
Bułgar 25 Bulgarian (a man) <Bułgaria
lustracja 2 vetting (for ties to the communist secret police)
warkocz 54 plait, pigtail
od-|jebać 189 to do (something stupid) (vulgar) <jebać #off
karaluch 295 cockroach
sanie 1039 sleigh, sledge
botaniczny 0 botanical
ogon|-ek 20 little tail; queue (informal); the tail of ą and ę <ogon ~DIM:m
arbuz 71 watermelon
przy-|rzec 1015 to promise solemnly (to: DAT) <rzec =przyrzekać #to
protestan|-cki 7 Protestant <protestant ~ADJ:ski
z-|bocz|-ony 31 perverted (informal) #off|side|(adjective)
po-|gwałcić 74 to violate (rights, the law) <gwałcić #done
wiersz|-yk 17 little poem, rhyme <wiersz ~DIM:m
ewaluacja 2 evaluation
audiobook 173 audiobook
upal|-ny 6 scorching, sweltering <upał ~ADJ:ny
na-|śmiewać 307 (się) to make fun (of: z) <śmiać #(faded)
bury 163 dun, greyish-brown
husaria 2 hussars (the winged cavalry)
komiczny 6 comical
hejt|-er 25 hater (online) (informal) <hejt #|one who
parter|-owy 0 single-storey <parter ~ADJ:owy
sygnatariusz 32 signatory
premier|-owy 0 premiere, first-run <premiera ~ADJ:owy
tulipan 191 tulip
po-|żegn|-alny 0 farewell <pożegnać ~ADJ:ny #done|bless
orientalny 0 oriental
wysep|-ka 1 islet <wyspa ~DIM:fn
po-|słan|-iec 156 messenger <posłać ~SFX:agent
ojc|-ostwo 14 fatherhood, paternity <ojciec ~SFX:stwo
szczypta 21 a pinch (of salt)
kapitulacja 2 surrender
wymazać 620 to erase, rub out =wymazywać
sterta 21 pile, heap
myśl|-iciel 84 thinker <myśleć ~SFX:agent
rod|-owy 0 family, ancestral <ród ~ADJ:owy
drąż|-ek 20 bar, lever <drąg ~DIM:m
kasj|-er 25 cashier <kasa #|one who
banał 48 platitude <banalny
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
optyka 24 optics; point of view
uderz|-eni|-owy 0 strike; (fala uderzeniowa) shock wave <uderzenie ~ADJ:owy
dziur|-awy 0 full of holes, leaky <dziura
stron|-niczy 18 biased, partial <strona #|(adjective)
goić 520 (się) to heal =zagoić
mężatka 1 married woman <mąż
słoma 5 straw
restrykc|-yjny 0 strict, restrictive <restrykcja ~INTL:yjny
spod|-ek 20 saucer <spód ~DIM:m #bottom|little
alarm|-ować 46 to alert, to raise the alarm <alarm =zaalarmować ~VRB:ować
koł|-owy 0 circular; (ruch kołowy) vehicle traffic <koło ~ADJ:owy
trój|wymiar|-owy 0 three-dimensional <wymiar ~CMP:compound #three|dimension
tłum|-ik 17 silencer <tłumić ~NOM:ek
wzajemn|-ość 8 returned feeling, reciprocity <wzajemny ~SFX:osc
pił|-eczka 1 little ball <piłka ~DIM:fn
głaskać 749 to stroke, pat =pogłaskać
z-|mysł|-owy 0 sensual <zmysł ~ADJ:owy
świń|-ski 7 pig’s; dirty (informal) <świnia ~ADJ:ski
danina 5 levy, tribute
rwać 1030 to tear, to pluck =porwać
na-|mierz|-yć 15 to locate, to track down <mierzyć =namierzać #onto
awokado 51 avocado
rugby 51 rugby
siku 51 wee (a child’s word: chcę siku, zrobić siku) <sikać
za-|apel|-ować 458 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
u-|wielbi|-enie 4 adoration, worship <uwielbiać ~NOM:vn
publicyst|-yka 24 opinion journalism <publicysta ~INTL:yka
hawaj|-ski 7 Hawaiian <Hawaje ~ADJ:ski
o-|swo|-ić 146 to tame; (się) to get used (to: z) <swój =oswajać ~VRB:ić #make|one’s own
mniemać 76 to believe, to suppose (bookish)
równ|-ik|-owy 0 equatorial <równik ~ADJ:owy #equal|thing|of …
wy-|cier|-aczka 1 doormat; windscreen wiper <wycierać #off|rub|thing for
kataloński 7 Catalan
do-|szuk|-iwać 719 (się) to look for, to try to see (in: w) <doszukać =doszukać ~ASP:ipf
pod-|por|-a 223 support, prop <podeprzeć ~NOM:zero #under|push
certyfik|-acja 2 certification <certyfikat ~INTL:cja #certify|-tion
instrument|-alny 0 instrumental <instrument ~INTL:alny
ukłon 3 bow (of the head or body); (in the plural) regards
inwaz|-yjny 0 invasive <inwazja ~INTL:yjny
rozterka 1 dilemma, inner conflict
szlaban 3 barrier; grounding (as a punishment)
Belg 184 Belgian (a man) <Belgia
wiesz|-ak 17 hanger, coat rack <wieszać #|thing
prze-|mijać 62 to pass, be fleeting (bookish) <mijać =przeminąć #through
klaps 71 slap, smack
den|-ny 0 bottom; lousy (informal) <dno ~ADJ:ny
pościelić 177 to make (a bed) =ścielić
policj|-ant|-ka 1 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 59 eightieth <osiemdziesiąt
olej|-ny 0 oil (as in oil paint) <olej ~ADJ:ny
chłod|-n|-ica 26 radiator (of a car) <chłodny #||thing
agitacja 2 agitation, canvassing
embargo 66 embargo
wz-|burz|-yć 15 to agitate, outrage <burzyć =wzburzać #up
s-|tęp|-ić 44 to blunt; (się) to go blunt <tępić #done
za-|chęc|-ający 18 encouraging, inviting <zachęcać ~PART:acy
latynoski 7 Latin American, Latino
dusz|paster|-stwo 14 pastoral care, chaplaincy <duszpasterz ~SFX:stwo
pod-|ryw 3 chatting up, pulling (informal) <podrywać ~NOM:zero
po-|dążyć 112 to follow, to head (for) <dążyć =podążać #off|head for
szorty 87 shorts
sentyment|-alny 6 sentimental <sentyment ~INTL:alny
rajstopy 95 tights
na-|trafić 556 to come across, to hit upon (na) <trafić =natrafiać #onto
wy-|słan|-nik 16 envoy <wysłać ~SFX:nik
za-|truć 102 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <truć =zatruwać #done
bunt|-ować 46 to incite, to stir up; (się) to rebel (against: przeciw) <bunt =zbuntować ~VRB:ować
na-|dążyć 73 to keep up (with: za) <dążyć =nadążać
niedowierzanie 4 disbelief <dowierzać
za-|baw|-iać 19 to entertain <zabawić =zabawić ~ASP:ipf #||keep …ing
towarzysz|-ka 1 companion, comrade (a woman) <towarzysz ~SFX:fem
ćma 704 moth
o-|pancerz|-ony 31 armoured <pancerz #all around|armour|(adjective)
po-|dróż|-nicz|-y 18 travel (as in travel book) <podróżnik
sol|-ny 0 salt <sól ~ADJ:ny
w-|skak|-iwać 364 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
kaprys 3 whim
nie-|akt|-ywny 0 inactive <aktywny ~ADJ:neg
totalitar|-yzm 3 totalitarianism <totalitarny ~INTL:ista
bez-|wartości|-owy 0 worthless <wartość ~ADJ:owy #without|value
z-|reform|-ować 10 to reform <reformować =reformować #done
pusz|-ysty 127 fluffy <puch ~ADJ:aty
spacja 2 space bar, space (in typing)
peleryna 5 cape, cloak
na-|wrót 267 recurrence, relapse #(faded)|turn
palm|-owy 0 palm <palma ~ADJ:owy
róż|-ańc|-owy 0 rosary <różaniec ~ADJ:owy #rose|(noun)|of …
prze-|win|-ienie 4 offence, misconduct <przewinić ~NOM:vn
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
wiśni|-owy 0 cherry <wiśnia ~ADJ:owy
bojkot|-ować 63 to boycott <bojkot =zbojkotować ~VRB:ować
pestycyd 35 pesticide
aneksja 2 annexation
zbrodni|-czy 18 criminal, murderous <zbrodnia #|(adjective)
trefl 141 clubs (in cards)
feniks 68 phoenix
cieś|-nina 5 strait <ciasny #|(noun)
dietet|-yczny 0 diet, low-calorie <dieta ~INTL:yczny
afgań|-ski 7 Afghan <Afganistan ~ADJ:ski
mgnienie 4 (w mgnieniu oka) in the blink of an eye
dłuż|-nik 16 debtor <dług ~SFX:nik
obława 5 manhunt, round-up
po-|gróż|-ka 1 threat <grozić ~NOM:ek #(faded)|threaten
do-|równ|-ywać 260 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 1 (menstrual) period <miesiąc #month|thing
kapać 381 to drip
metamorfoza 5 metamorphosis, makeover
zdrów|-ko 53 health (affectionate); (na zdrówko!) cheers! <zdrowie ~DIM:fn
słowik 52 nightingale
goń|-czy 18 (list gończy) wanted notice; (pies gończy) hound <gonić #|(adjective)
dźwig 13 crane (a machine) <dźwigać
enklawa 5 enclave
u-|rywać 38 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
piask|-ownica 26 sandpit <piasek #|thing
obiektyw|-izm 3 objectivity <obiektywny ~INTL:ista #objective|-ism
tabel|-ka 1 small table (of figures), grid <tabela ~DIM:fn
lombard 35 pawnshop
eskadra 27 squadron
Helsinki 138 Helsinki
wy-|rozumia|-ły 144 understanding, forbearing <rozumieć #||…-ed
trop|-ić 185 to track, to hunt <trop =wytropić #|(verb)
za-|trzeć 169 to blur, to cover up (traces); (się) to become blurred, to fade <trzeć =zacierać #over
tętno 14 pulse
po-|jeździć 973 to ride or drive for a while <jeździć #a while
za-|zna|-ć 97 to experience, to know (GEN) <znać =zaznawać #(faded)
kamuflaż 82 camouflage
apogeum 65 peak, height (of a crisis, of fame)
etui 51 case (for glasses, a phone)
placebo 51 placebo
warmiński 7 of Warmia (a region in the north)
drg|-awka 1 (drgawki) convulsions <drgać #tremble|(noun)
sygnaliz|-acja 2 signalling, signals; traffic lights <sygnalizować ~INTL:cja
o-|trzeć 169 to wipe away; to graze; (się) to rub, to brush (against: o) <trzeć =ocierać #away
dewiza 5 motto; (dewizy) foreign currency
patogen 3 pathogen
steryd 35 steroid
ofensyw|-ny 6 attacking, offensive <ofensywa ~ADJ:ny
gośc|-in|-n|-ość 8 hospitality <gościnny ~SFX:osc
gołąb|-ek 119 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
socjal|demokrat|-a 92 social democrat <demokrata ~CMP:compound #social|democrat
do-|pal|-acz 54 afterburner; (dopalacze) legal highs ~SFX:tool #extra|burn
ocierać 19 to wipe away; to graze; (się) to rub, to brush (against: o) =otrzeć
otyły 144 obese <tyć
folk 13 folk (music)
od-|bit|-ka 1 print (of a photo) <odbić ~NOM:ek
od-|czepić 44 to detach, to unhook; (się) to come off; to leave alone (od) (informal) <czepić =odczepiać #off
spacer|-ek 29 stroll <spacer ~DIM:m
pasjon|-ować 137 to fascinate; (się) to be passionate about <pasja ~VRB:ować
poemat 9 long poem
wentylac|-yjny 0 ventilation <wentylacja ~INTL:yjny
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
pode-|przeć 566 to prop up, to support; (się) to lean (on a stick) <przeć =podpierać #under|push
w-|trącić 74 to throw in (a remark); (się) to interfere <trącić =wtrącać #in
o-|pał 48 fuel (for heating) <palić #(faded)|burn
wegetarianin 153 vegetarian
wędka 1 fishing rod
przyrządzić 61 to prepare, make (food) =przyrządzać
powierzchowny 6 superficial
ode-|tch|-nąć 70 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
fenomen|-alny 0 phenomenal <fenomen ~INTL:alny
defilada 33 military parade
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
szantaż|-ować 63 to blackmail <szantaż =zaszantażować ~VRB:ować
prowincjon|-alny 0 provincial <prowincja ~INTL:alny
s-|kry|-ty 134 secretive <skryć ~PART:ny #done|cover, hide
motor|-owy 0 motor; (as a noun) tram driver <motor ~ADJ:owy #motor|of …
rytual|-ny 0 ritual <rytuał ~ADJ:ny
symetr|-yczny 0 symmetrical <symetria ~INTL:yczny
ślub|-owa|-nie 4 vow, oath-taking <ślubować ~NOM:vn #vow|(verb)|…-ing
brokuł 48 broccoli
jaj|-nik 17 ovary <jajo ~SFX:nik
charyzma 5 charisma
gospoda 114 inn
archeologia 2 archaeology
we-|pchnąć 90 to push in, stuff in; (się) to push in, to jump the queue <pchnąć =wpychać #in
maryj|-ny 0 of the Virgin Mary <Maryja ~ADJ:ny
fizjologia 2 physiology
zwarcie 45 short circuit; clinch
autopsja 2 autopsy; (z autopsji) from one’s own experience
garnizon 3 garrison
za-|sil|-ić 56 to power, to supply, to feed <siła =zasilać #make||(verb)
pod-|nieb|-ienie 4 palate, roof of the mouth <niebo #under|heaven|(noun)
trampolina 5 trampoline; springboard
reporter|-ka 1 reporter (a woman) <reporter ~SFX:fem
ewoluc|-yjny 0 evolutionary <ewolucja ~INTL:yjny
owi|-eczka 1 little sheep, lamb <owca ~DIM:fn
roztocze 101 dust mite; (Roztocze) hills in the south-east
u-|zdoln|-iony 31 talented, gifted <zdolny #make|able|(adjective)
śliski 7 slippery
wieczerz|-a 188 supper (literary); (Ostatnia Wieczerza) the Last Supper <wieczór
łudzić 281 to delude; (się) to have illusions
rampa 5 ramp, loading platform
praw|-owity 134 rightful, legitimate <prawo ~ADJ:liwy
Żyd|-ówka 1 Jewish woman <Żyd ~SFX:fem #Jew|female
korekt|-or 42 concealer; correction fluid <korekta #|thing that
orda 33 horde
imponować 133 to impress =zaimponować
klaskać 802 to clap
po-|wierz|-ać 11 to entrust <powierzyć =powierzyć ~ASP:ipf #||keep …ing
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 44 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 66 pasture
miejsc|-ówka 1 seat reservation (on a train); (informal) a good spot, place <miejsce
za-|protest|-ować 67 to protest <protestować =protestować ~ASP:pf
wid|-owisk|-owy 0 spectacular <widowisko ~ADJ:owy
atlanty|-cki 7 Atlantic <Atlantyk ~ADJ:ski
referencja 2 (referencje) references (from an employer)
kier|-unk|-owy 0 directional; (numer kierunkowy) dialling code <kierunek ~ADJ:owy
nie-|publ|-iczny 0 private, non-public <publiczny ~ADJ:neg
nie-|mow|-l|-ak 52 baby (informal) <niemowlę ~SFX:agent
skąpy 43 stingy; scanty
lec 340 to lie down, to fall (literary)
takt 9 tact; beat, bar (in music)
saper 25 sapper, bomb-disposal soldier
rajd|-owy 0 rally <rajd ~ADJ:owy
styl|-izować 63 to style (as: na) <styl ~VRB:ować
liberaliz|-acja 2 liberalisation <liberalny ~INTL:cja
wydra 27 otter
sam|-o-|dziel|-n|-ość 8 independence, self-reliance <samodzielny ~SFX:osc
zwalać 23 to knock down; to put (the blame) on (informal) =zwalić
z-|minimal|-izować 10 to minimise <minimalizować =minimalizować #done
zawiść 8 envy, spite
partyzan|-cki 7 guerrilla, partisan <partyzant ~ADJ:ski
proteza 5 artificial limb; denture
po-|rab|-iać 22 to be up to (co porabiasz?: what are you up to?) <robić ~ASP:ipf #(faded)||keep …ing
eliksir 30 elixir
krasnal 818 garden gnome, dwarf
czarnuch 111 racist slur for a Black person (very offensive) <czarny
nie-|śmiert|-eln|-ość 8 immortality <nieśmiertelny ~SFX:osc
pań|-stw|-ow|-ość 8 statehood <państwowy ~SFX:osc
szkl|-arnia 39 greenhouse <szkło ~SFX:place
nerw|-ica 26 neurosis <nerw #|thing
prost|-ować 12 to straighten; to put right (an error) <prosty =wyprostować ~VRB:ić #straight|make
filtr|-acja 2 filtration <filtr ~INTL:cja
różdżka 1 wand
konsum|-en|-cki 7 consumer (as in consumer rights) <konsument ~ADJ:ski
wy-|piek 13 (wypieki) baking, cakes; flushed cheeks <piec #done|bake
paramilitarny 0 paramilitary
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 876 (się) to take revenge =zemścić
opat 34 abbot
Karpaty 95 the Carpathians
gwarant 34 guarantor <gwarancja
polsk|-o-|języcz|-ny 0 Polish-language, Polish-speaking <język ~CMP:compound #Polish||language
zbór 83 Protestant church, congregation
fałszer|-stwo 14 forgery <fałsz ~SFX:stwo
bakter|-yjny 0 bacterial <bakteria ~INTL:yjny
roz-|jaśn|-ić 41 to brighten, lighten; (się) to brighten up, to clear <jasny =rozjaśniać ~VRB:ić #make
morela 874 apricot
skór|-ny 0 skin <skóra ~ADJ:ny
star|-o-|pol|-ski 7 Old Polish <polski ~CMP:compound #old||Polish
flaszka 1 bottle (of vodka) (informal)
potęg|-ować 12 to intensify; (się) to grow, to intensify <potęga =spotęgować ~VRB:ować
bież|-nia 39 running track; treadmill <bieg ~SFX:place
do-|równ|-ać 97 to equal, to match up to <równy =dorównywać #up to||(verb)
u-|śmiesz|-ek 29 smirk <uśmiech ~DIM:m
mrugać 19 to blink, to wink =mrugnąć
kichać 28 to sneeze =kichnąć
za-|skarż|-yć 15 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
pop|kultur|-a 27 pop culture <kultura ~CMP:compound #pop|culture
bez-|załog|-owy 0 unmanned <załoga ~ADJ:owy #without|crew
u-|publ|-iczn|-ić 41 to make public <publiczny =upubliczniać ~VRB:ić #make
nienaruszony 31 intact, untouched <naruszyć
hojny 6 generous
kontr-|atak 13 counter-attack <atak #against|attack
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
bez-|barw|-ny 0 colourless <barwa ~ADJ:ny #without|colour
hipermarket 9 hypermarket
u-|ogól|-n|-ić 41 to generalise <ogólny =uogólniać ~VRB:ić #make
antropolog 637 anthropologist <antropologia
playlista 172 playlist
ustaw|-o-|daw|-stwo 14 legislation <ustawa ~CMP:compound #law||give
Bombaj 161 Mumbai, Bombay
plazma 5 plasma
paździer|-nik|-owy 0 October <październik ~ADJ:owy
s-|kład|-nia 39 syntax <składać #together|put|(noun)
mamut 183 mammoth
wy-|dal|-ać 38 to expel; to excrete <wydalić =wydalić ~ASP:ipf #out|far|(verb)
galicyjski 7 Galician
zaczepiać 11 to hook, catch (on); to accost =zaczepić
butla 2 gas cylinder; large bottle
prze-|winąć 167 to rewind, to scroll; to change (a baby) <wić =przewijać #over again
prze-|łyk 13 gullet, oesophagus <łykać #through|swallow
o-|włos|-iony 31 hairy <włos #all over|hair
szkod|-liw|-ość 8 harmfulness <szkodliwy ~SFX:osc
siostrz|-enica 26 niece (a sister’s daughter) <siostra #sister|daughter of
roz-|rastać 19 (się) to grow, to spread <rozrosnąć =rozrosnąć ~ASP:ipf
układ|-anka 1 jigsaw puzzle <układać ~NOM:ek
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
kompresja 2 compression
aula 2 assembly hall
laik 16 layman
dziedziczny 0 hereditary
refleks 3 reflexes; glint, highlight
tele|turniej 72 quiz show (on TV) <turniej ~CMP:compound #TV|tournament
ciarka 1 (ciarki) shivers, goose pimples
z-|ryw 3 burst, spurt; uprising #off|tear
wy-|strzał 48 shot, bang (of a gun) <strzał #out|shot
hiena 5 hyena
kop|-iec 110 mound <kopać #dig|thing
par|-ka 1 couple (informal); parka (coat) <para ~DIM:fn
blondyn 49 blond man
sol|-ista 36 soloist <solo ~INTL:ista
wy-|bran|-iec 156 the chosen one <wybrać ~SFX:agent
rentgenowski 7 X-ray <rentgen
przedsionek 20 vestibule, porch
wrzask 13 scream, yell
s-|top|-ić 44 to melt (something down); (się) to melt <topić =topić #done|melt|(verb)
rycz|-eć 140 to roar; to bawl <ryk #|(verb)
kościół|-ek 20 little church <kościół ~DIM:m #church|little
motyl|-ek 119 little butterfly; butterfly (a swimming stroke) <motyl ~DIM:m
prze-|śledz|-ić 201 to trace, to follow through <śledzić #through
ryza 5 ream (of paper)
wy-|druk 13 printout <druk #out|print
wy-|rocz|-nia 39 oracle <wyrok ~SFX:place #out|pronounce
eucharystia 2 the Eucharist
bufet 9 buffet, snack bar
mal|-usz|-ek 81 little one, tot <maluch ~DIM:m
obroża 188 (dog) collar
plener|-owy 0 open-air <plener ~ADJ:owy
gitar|-owy 0 guitar <gitara ~ADJ:owy
negatyw 3 negative (in photography)
namiot|-owy 0 tent, for tents <namiot ~ADJ:owy
drwić 399 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 1 freezer <zamrażać ~SFX:tool
bicz 649 whip <bić
od-|mien|-n|-ość 8 otherness, difference <odmienny ~SFX:osc
ciał|-ko 53 little body; corpuscle <ciało ~DIM:fn
trunek 29 drink (alcoholic)
satysfakcjon|-ujący 18 satisfying <satysfakcjonować ~PART:acy
prze-|giąć 363 to go too far (informal); to bend <giąć =przeginać #too much
bajzel 464 mess (informal)
pośmiewisko 66 laughing stock <śmiać
salut 9 salute
pierw|-o-|wzór 83 original, prototype <wzór ~CMP:compound #first||pattern
karawana 5 caravan (of camels), convoy
traw|-ka 1 weed, grass (cannabis) (informal) <trawa ~DIM:fn
ster|-ownik 17 driver (software); controller <sterować ~SFX:nik
Everest 469 (Mount) Everest
śmigać 22 to dart, to whizz =śmignąć
czesne 491 tuition fee
ir-|racj|-onalny 0 irrational <racjonalny #not|reason
imbir 30 ginger
drwal 84 woodcutter, lumberjack
siat|-k|-ar|-ski 7 volleyball <siatkarz ~ADJ:ski
sprężyna 5 spring (a coil)
ws-|pin|-aczk|-owy 0 climbing <wspinaczka ~ADJ:owy
nie-|fortun|-ny 0 unfortunate, ill-judged ~ADJ:ny #not|luck
slumsy 87 slums
wy-|kąp|-ać 200 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 18 striking <uderzać ~PART:acy
rachu|-ba 5 calculation, count <rachunek ~SFX:ba #count|(noun)
nie-|długi 220 short, not long <długi ~ADJ:neg
liz|-ak 17 lollipop <lizać #|thing
rabunek 29 robbery
do-|piln|-ować 91 to see to it, to make sure (it gets done) <pilnować #done
sposobn|-ość 8 opportunity <sposób ~SFX:osc
pasywny 6 passive
tunezyj|-ski 7 Tunisian <Tunezja ~ADJ:ski
dietet|-yk 16 dietitian <dieta #|one who
rzecz|-ny 0 river <rzeka ~ADJ:ny
myl|-ny 0 wrong, mistaken <mylić ~ADJ:ny
saski 7 Saxon
płyt|-owy 0 record (as in record company) <płyta ~ADJ:owy
pieter 367 fright (informal; only in: mieć pietra, to be scared stiff)
pod-|niec|-enie 4 excitement, arousal <podniecić ~NOM:vn
oscylować 133 to oscillate, to hover (around: wokół)
bez-|sens 3 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
klin 71 wedge; hair of the dog (a drink against a hangover, informal)
nominalny 0 nominal, face (as in face value)
czas|-o-|chłon|-ny 0 time-consuming <czas ~CMP:compound #time||absorb
za-|ocz|-ny 0 part-time, at weekends (of studies); in absentia (of a judgment) <oko ~ADJ:ny #behind|eye
amin|-o-|kwas 3 amino acid <kwas ~CMP:compound #amine||acid
rozbój 122 robbery
nadzienie 4 filling, stuffing
broker 25 broker
u-|czu|-l|-enie 4 allergy <uczulić ~NOM:vn
po-|kłócić 273 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
Bratysława 106 Bratislava
mandarynka 1 mandarin, tangerine
leszcz 209 bream; loser (slang)
przed-|termin|-owy 0 early, ahead of schedule <termin ~ADJ:owy #before|deadline
wy-|czerpać 136 to exhaust, to use up; (się) to run out, to be used up <czerpać =wyczerpywać #to the end
zacisnąć 186 to tighten, clench =zaciskać
przed-|staw|-iciel|-stwo 14 agency, representation <przedstawiciel ~SFX:stwo
siostrz|-any 0 sister, sisterly <siostra #|(adjective)
metropolit|-alny 0 metropolitan <metropolia ~INTL:alny
teolog 424 theologian <teologia
doktor|-an|-cki 7 PhD, doctoral <doktorant ~ADJ:ski
in-|scen|-izacja 2 staging; re-enactment <scena #into|stage
po-|szy|-cie 45 covering; undergrowth <szyć ~NOM:vn #over|sew
egzekuc|-yjny 0 debt-recovery, enforcement <egzekucja ~INTL:yjny
wy-|kład|-nia 39 interpretation (of the law) <wykładać #out|lay|(noun)
z-|bankrut|-ować 57 to go bankrupt <bankrutować =bankrutować #done
osobliwy 43 peculiar
grab|-ież 96 plunder, looting <grabić #plunder|(noun)
szyj|-ny 0 neck, cervical <szyja ~ADJ:ny
za-|win|-ić 312 to be at fault, to be to blame <wina #(faded)||(verb)
Kaszuby 95 Kashubia (the lake country near Gdańsk)
rekrut 34 recruit
interpunkcja 2 punctuation
nokaut 9 knockout
dent|-yst|-yczny 0 dental <dentysta ~INTL:yczny
posag 13 dowry
strugać 28 to whittle; to peel
srogi 450 severe, stern
namiestnik 16 governor (of a province)
przypał 48 trouble, embarrassment (slang)
o-|strzelać 37 to fire at, to shell <strzelać #all over
gnoj|-ek 81 little shit (offensive) <gnój ~DIM:m
wy-|ją|-t|-k|-ow|-ość 8 uniqueness <wyjątkowy ~SFX:osc
slajd 35 slide (in a presentation)
dyrygent 34 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
roz-|pęd 35 momentum, run-up <pęd #starting|rush
s-|pływ 3 canoe trip (down a river); outflow #down|flow
meteor 30 meteor
płyn|-n|-ość 8 fluency; liquidity <płynny ~SFX:osc
niewiasta 891 woman (old-fashioned)
licencja|-cki 7 bachelor’s (of a degree) <licencjat ~ADJ:ski
po-|dłuż|-ny 0 oblong, lengthwise <długi ~ADJ:ny #along|long
bez-|warunk|-owy 0 unconditional <warunek ~ADJ:owy #without|condition
prze-|platać 11 to interweave; (się) to alternate <przepleść =przepleść ~ASP:ipf
stylist|-ycz|-ny 0 stylistic <stylistyka ~ADJ:ny
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
po-|mysł|-ow|-ość 8 inventiveness <pomysłowy ~SFX:osc
od-|śwież|-ać 199 to refresh, freshen up <odświeżyć =odświeżyć ~ASP:ipf #||keep …ing
opium 51 opium
po-|wódz|-two 14 legal action, claim (in court) <powód ~SFX:stwo
mal|-ec 545 little boy, small child <mały ~SFX:agent
niedoskonałość 8 imperfection <doskonały
kartofel 157 potato (regional)
wy-|kop|-alisko 66 (wykopaliska) archaeological dig, finds <kopać #out|dig
z-|rozpacz|-ony 31 desperate, in despair <rozpacz #(faded)|despair|(adjective)
pod-|ręcz|-ny 0 hand (as in hand luggage), handy <ręka ~ADJ:ny #by|hand
urzęd|-nicz|-y 18 clerical, civil-service <urzędnik
raport|-ować 63 to report <raport =zaraportować ~VRB:ować
u-|by|-tek 29 loss; cavity (in a tooth) <być ~NOM:ek #away|be
dowcip|-ny 6 witty <dowcip ~ADJ:ny
franciszk|-anin 229 Franciscan (friar) <Franciszek #Francis|follower of
pustkowie 79 wilderness, wasteland <pusty
za-|piek|-anka 1 casserole; toasted baguette with mushrooms and cheese <piec ~NOM:ek #over|bake
czkawka 1 hiccups
gniew|-ać 22 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
ruch|-liwy 43 busy (of a street); lively <ruch ~ADJ:liwy
wibr|-ator 42 vibrator <wibrować #|thing that
Andersen 58 Andersen (a surname)
s-|kłamać 189 to lie, tell lies <kłamać =kłamać ~ASP:pf
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
wejrzenie 4 look, glance (old word; od pierwszego wejrzenia: at first sight)
po-|niż|-yć 15 to humiliate <niski =poniżać ~VRB:ić #make|low|make
stymul|-acja 2 stimulation <stymulować ~INTL:cja
u-|bez-|piecz|-yciel 84 insurer <ubezpieczyć ~SFX:agent
pod-|palać 38 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
s-|powol|-n|-ić 41 to slow down <powolny =spowalniać ~VRB:ić #make
smuga 64 streak, trail
cywilizac|-yjny 0 of civilisation <cywilizacja ~INTL:yjny
roze-|zna|-nie 4 knowledge (of how things stand) <rozeznać ~NOM:vn
klacz 96 mare
klima 5 air conditioning (informal)
padacz|-ka 1 epilepsy <padać ~NOM:ek
smacz|-ek 29 flavour, piquant detail <smak ~DIM:m
psychiatr|-yk 536 loony bin, psychiatric hospital (informal) <psychiatra #|thing
roz-|pierdalać 22 to smash up, to wreck (vulgar) <rozpierdolić =rozpierdolić ~ASP:ipf
las|-ek 29 little wood, grove <las ~DIM:m
metal|-iczny 0 metallic <metal ~INTL:yczny
stabil|-izować 12 to stabilise; (się) to settle, to become stable <stabilny =ustabilizować ~VRB:ować
na-|zew|-nictwo 14 naming, nomenclature <nazwa ~SFX:stwo
improwiz|-acja 2 improvisation <improwizować ~INTL:cja
akord 35 chord; piecework
żur|-ek 29 sour rye soup <żur ~DIM:m
Austral|-ijczyk 16 Australian (a man) <Australia ~SFX:inhab
u-|praw|-ny 0 arable, cultivated <uprawa ~ADJ:ny
nieudoln|-ość 8 incompetence <nieudolny ~SFX:osc
bośnia|-cki 7 Bosnian <Bośnia ~ADJ:ski
wstręt|-ny 6 disgusting, nasty <wstręt ~ADJ:ny
kartoteka 24 card index, file <karta
skorup|-ka 1 shell (of an egg) <skorupa ~DIM:fn
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
temperament 9 temperament
płukać 966 to rinse =wypłukać
wy-|ssać 160 to suck out <ssać =wysysać
klarowny 6 clear, lucid
internować 75 to intern
ob-|cis|-ły 345 tight-fitting #all around|press|…-ed
nowicjusz 32 beginner; novice
kotl|-ina 5 valley, basin (between mountains) <kocioł #kettle|(noun)
dekolt 9 low neckline; cleavage
produkt|-ywn|-ość 8 productivity <produktywny ~SFX:osc
róż|-any 0 rose <róża #|(adjective)
mil|-owy 0 mile-long; (kamień milowy) milestone <mila ~ADJ:owy
płuc|-ny 0 lung, pulmonary <płuco ~ADJ:ny
po-|bieg|-ać 60 to run for a while, go for a run <biegać #for a while||(verb)
Szkot 34 Scot, Scotsman <Szkocja
Himalaje 262 the Himalayas
s-|kraj|-n|-ość 8 extreme <skrajny ~SFX:osc
rower|-ek 359 little bike; exercise bike <rower ~DIM:m #bicycle|little
lot|-ny 6 volatile; quick-witted; mobile (of a patrol) <lot ~ADJ:ny
wz-|rusz|-enie 4 emotion, being moved <wzruszyć ~NOM:vn
nędz|-ny 6 miserable, wretched <nędza ~ADJ:ny
migrena 5 migraine
za-|nie-|db|-ywać 132 to neglect <zaniedbać =zaniedbać ~ASP:ipf
łucz|-nik 16 archer <łuk ~SFX:nik #bow|one who
nudności 411 nausea <nudzić
kłos 71 ear (of corn)
do-|żyn|-ki 138 harvest festival #to the end|reap
kuter 213 fishing boat, cutter
regaty 95 regatta
sanepid 35 the public health inspectorate (informal)
praw|-o-|daw|-stwo 14 legislation <prawo ~CMP:compound #law||give
integrować 12 to integrate =zintegrować
nie-|wol|-nic|-a 26 slave (a woman) <niewolnik
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
obcz|-yzna 113 foreign parts, exile <obcy
z-|wiast|-ować 46 to herald, to announce <wieść #(faded)|news
koncert|-ować 46 to give concerts <koncert ~VRB:ować
manekin 182 dummy, mannequin
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
binarny 0 binary
hazard|-owy 0 gambling <hazard ~ADJ:owy
agent|-ura 27 network of (foreign) agents <agent #|-ure
za-|tuszować 10 to cover up, to hush up <tuszować =tuszować #over
hut|-niczy 18 steel, metallurgical <huta #|(adjective)
borówka 1 blueberry; lingonberry
prałat 993 monsignor, prelate
przy-|sporz|-yć 1018 to bring, to cause (somebody trouble, joy: DAT GEN) =przysparzać #extra|plenty|(verb)
wice-|marszałek 81 deputy speaker (of parliament) <marszałek #deputy|speaker
wy-|trzyma|-ły 144 tough, durable <wytrzymać #||…-ed
walkower 376 walkover, win by default
pasjonat 34 enthusiast <pasja
sierp|-ni|-owy 0 August <sierpień ~ADJ:owy
kraj|-o-|znaw|-czy 18 sightseeing, touring <kraj ~CMP:compound #country||know
jasn|-o-|widz 99 clairvoyant <jasny ~CMP:compound #clear||see
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
blog|-ować 46 to blog <blog ~VRB:ować
za-|gęśc|-ić 107 to thicken <gęsty =zagęszczać ~VRB:ić #make
drań 503 scoundrel, rascal
mas|-ować 12 to massage <masaż =wymasować #massage|(verb)
prze-|drz|-eć 266 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głup|-iać 28 (się) to fool around <wygłupić =wygłupić ~ASP:ipf #||keep …ing
mierny 6 mediocre, poor
reklam|-ówka 1 plastic carrier bag; advert <reklama
przy-|podobać 97 (się) to ingratiate oneself (with: DAT) <podobać #to
wy-|ruch|-ać 37 to screw, to have sex with (vulgar); to cheat, to con (vulgar) <ruchać =ruchać #done
wpychać 38 to push in, stuff in; (się) to push in, to jump the queue =wepchnąć
teraź|-n|-iejszy 166 present, current <teraz #||of …
za-|rost 85 facial hair <zarosnąć #over|grow
zadzierać 23 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 18 exciting, thrilling <emocjonować ~PART:acy #emotion
od-|chudz|-anie 4 slimming, losing weight <chudy #away|thin
kryptonim 3 code name
z-|nie-|sław|-ienie 4 defamation, slander <zniesławić ~NOM:vn
u-|mniejsz|-ać 23 to diminish, to belittle #make|smaller|(verb)
aromat|-yczny 0 aromatic <aromat ~INTL:yczny
ide|-owy 0 ideological; principled <idea ~ADJ:owy
oręż 54 arms, weapon (literary)
kooperacja 2 cooperation
motywac|-yjny 0 motivational; (list motywacyjny) cover letter <motywacja ~INTL:yjny
jaskółka 1 swallow (bird)
trzeźw|-ość 8 sobriety <trzeźwy ~SFX:osc
poufn|-ość 8 confidentiality <poufny ~SFX:osc
rzymsk|-o-|katolic|-ki 7 Roman Catholic <katolicki ~CMP:compound #Roman||Catholic|of …
restrykcja 2 restriction
za-|słynąć 219 to become famous (for: INS, z) <słynąć =słynąć #starting
resort|-owy 0 ministerial, departmental <resort ~ADJ:owy
zaciskać 19 to tighten, clench =zacisnąć
riposta 172 retort, comeback
nakłaniać 38 to persuade, induce =nakłonić
szczerzyć 597 to bare (one’s teeth); (się) to grin (informal) =wyszczerzyć
wigil|-ijny 0 Christmas Eve <wigilia ~INTL:yjny
za-|puścić 107 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
kwarta 21 quarter (in basketball); quart
forsować 12 to push, to force through; (się) to strain oneself =przeforsować
prasować 63 to iron =wyprasować
we-|drzeć 1155 (się) to force one’s way in <drzeć =wdzierać #into
położna 226 midwife
mumia 2 mummy (embalmed)
prze-|targ|-owy 0 tender; (karta przetargowa) bargaining chip <przetarg ~ADJ:owy
zającz|-ek 119 bunny, little hare <zając ~DIM:m
dworc|-owy 0 station <dworzec ~ADJ:owy
tartak 13 sawmill <trzeć
drabin|-ka 1 small ladder; (tournament) bracket <drabina ~DIM:fn
czap|-eczka 1 little cap <czapka ~DIM:fn
amfiteatr 30 amphitheatre, open-air theatre <teatr
werset 9 verse (of the Bible)
oralny 0 oral (as in oral sex)
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
cyklon 3 cyclone
pożerać 11 to devour =pożreć
asfalt|-owy 0 asphalt <asfalt ~ADJ:owy
za-|barw|-ienie 4 colouring, tint <barwa #over||(noun)
aktyw|-ist|-ka 1 activist (a woman) <aktywista ~SFX:fem
lemoniada 33 lemonade
bura 27 telling-off (informal)
po-|myśl|-ny 6 favourable, successful <myśl ~ADJ:ny #according to|thought
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
za-|tracić 74 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <tracić =zatracać #lost in it
fermentacja 2 fermentation
gofr 519 waffle
ucz|-el|-ni|-any 0 university <uczelnia #|||(adjective)
wy-|kańcz|-ać 11 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf #||keep …ing
mecz|-owy 0 match <mecz ~ADJ:owy
soda 114 soda; (soda oczyszczona) baking soda
szubienica 26 gallows
roz-|rod|-czy 18 reproductive #(faded)|birth|(adjective)
syren|-ka 1 little mermaid <syrena ~DIM:fn
do-|raź|-ny 0 ad hoc, short-term <raz ~ADJ:ny #to|time
motel 69 motel
blog|-owy 0 blog <blog ~ADJ:owy
fund|-ator 25 founder, donor <fundować #|one who
alpej|-ski 7 Alpine <Alpy ~ADJ:ski
narc|-iarz 32 skier <narta ~SFX:arz
s-|krzyw|-ić 44 to bend, to make crooked; (się) to pull a face, to wince <krzywić =krzywić #done
błot|-ny 0 mud, muddy <błoto ~ADJ:ny
z-|wy-|miot|-ować 91 to vomit <wymiotować =wymiotować ~ASP:pf
aptek|-arz 32 pharmacist <apteka ~SFX:arz
cytadela 86 citadel
rynna 264 gutter (on a roof)
szelki 138 braces (for trousers); harness (for a dog)
cen|-owy 0 price <cena ~ADJ:owy
stempel 157 stamp, rubber stamp
wiata 21 bus shelter, open-sided shelter
birmański 7 Burmese
rejestr|-ator 42 recorder; (rejestrator jazdy) dashcam <rejestrować #|thing that
wędkar|-ski 7 angling, fishing <wędkarz ~ADJ:ski
atelier 51 studio
kiwi 51 kiwi fruit
roz-|wiać 168 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) <wiać =rozwiewać #apart
jawn|-ość 8 openness, transparency <jawny ~SFX:osc
konsultować 12 to consult; (się) to ask the advice, to talk it over (with: z) =skonsultować
cyfer|-ka 1 figure, digit <cyfra ~DIM:fn
wędr|-owiec 1160 wanderer <wędrować ~SFX:agent
za-|szyfr|-ować 10 to encrypt <szyfrować =szyfrować #done
odosobnienie 4 isolation, seclusion
rod|-o-|wód 93 pedigree, origins <ród ~CMP:compound #family||lead
współ-|istni|-eć 615 to coexist <istnieć #together|exist|(verb)
tyran|-ia 2 tyranny <tyran #|(noun)
rozkosz|-ować 104 (się) to delight in, to revel in <rozkosz ~VRB:ować
inicjować 12 to initiate, to start =zainicjować
młodz|-ież|-ówka 1 youth team, youth wing (informal) <młodzież
przed-|szkol|-ak 1002 nursery-school child <przedszkole ~SFX:agent
skarpa 5 embankment, escarpment
bez-|partyj|-ny 0 non-party, belonging to no party <partia ~ADJ:ny #without|party
literat 34 man of letters, writer
skaut 34 scout
za-|przysięż|-enie 4 swearing-in <przysięga #(faded)|oath|(noun)
wy-|kreślić 56 to cross out; to plot <kreślić =wykreślać #out
cholesterol 69 cholesterol
rodzicielstwo 14 parenthood <rodzic
z-|remis|-ować 57 to draw (a match) <remisować =remisować #done
sedan 319 saloon car
rym|-ować 75 to rhyme; (się) to rhyme (with: z) <rym ~VRB:ować
z-|de-|mask|-ować 10 to unmask, to expose <maska ~VRB:ować #done|un-|mask
popychać 11 to push, jostle =popchnąć
ambona 5 pulpit
ogóln|-o-|dostęp|-ny 0 open to everyone, publicly available <dostępny ~CMP:compound #general||access
wazon 3 vase
zadyma 5 brawl, commotion (informal)
anty-|komunist|-yczny 0 anti-communist <komunistyczny ~INTL:yczny #against|communist
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
krótk|-o-|termin|-owy 0 short-term <termin ~CMP:compound #short||term
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 283 broad beans
za-|przysiąc 1222 to swear in <przysiąc #done
gluten 3 gluten
wy-|biór|-czy 18 selective <wybierać #out|take|(adjective)
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
metod|-yka 24 methodology <metoda ~INTL:yka
feta 21 feta (cheese); celebration
o-|śmiel|-ić 177 to encourage, to make bold; (się) to dare <śmiały =ośmielać ~VRB:ić #make
u-|smażyć 15 to fry <smażyć =smażyć ~ASP:pf
pstrąg 52 trout
po-|świadcz|-yć 15 to certify, to attest <świadczyć =poświadczać #done
zbaw|-ca 47 saviour <zbawić ~SFX:agent
materiał|-owy 0 material; cloth <materiał ~ADJ:owy
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
anty-|koncepc|-yjny 0 contraceptive <antykoncepcja ~INTL:yjny
saksofon 3 saxophone
wice-|szef 58 deputy head <szef #deputy|boss
miotacz 54 (miotacz ognia) flame-thrower
za-|fundować 458 to treat (somebody to: DAT ACC); to fund <fundować =fundować #done
słuch|-owy 0 hearing, auditory <słuch ~ADJ:owy
na-|biał 48 dairy products and eggs <biały #(faded)|white
szwadron 3 squadron (of cavalry); (szwadron śmierci) death squad
po-|pytać 60 to ask around <pytać #one by one
tampon 3 tampon
stryj 111 uncle (father’s brother)
śmieci|-owy 0 junk (food); rubbish <śmieć ~ADJ:owy
jaj|-eczko 53 little egg <jajko ~DIM:fn
macierzyństwo 14 motherhood
s-|kopać 136 to kick, to give a kicking; to dig over; to botch (informal) <kopać #done
jałowy 0 sterile, barren; futile
przepustowość 8 capacity, throughput
tor|-owisko 66 track bed, tramway <tor ~SFX:isko
bufor 320 buffer
kataklizm 3 cataclysm, disaster
wy-|tchn|-ienie 4 respite, breather #out|breathe|(noun)
roz-|dziel|-czy 18 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 11 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 15 to demolish, pull down <burzyć =wyburzać #to the end
awangarda 33 the avant-garde
bukmacher 25 bookmaker
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
metka 1 label, tag (on clothes)
parcela 86 plot (of land)
bohater|-stwo 14 heroism <bohater ~SFX:stwo
melon 182 melon
boks|-er|-ki 138 boxer shorts <bokser #boxing|one who|(things)
kongresmen 49 congressman <kongres
partyzant|-ka 1 guerrilla warfare; partisan (a woman) <partyzant ~SFX:fem
do-|staw|-czy 18 delivery (as in delivery van) <dostawa #||(adjective)
nieposłuszeństwo 14 disobedience <posłuszny
s-|precyzować 10 to specify, to state exactly <precyzować =precyzować #done
niezauważony 31 unnoticed <zauważyć
pieprz|-owy 0 pepper <pieprz ~ADJ:owy
chc|-iwy 43 greedy <chcieć #|(adjective)
symulować 12 to simulate; to pretend to be ill
rekrutować 12 to recruit =zrekrutować
mis|-eczka 1 small bowl; cup (of a bra) <miska ~DIM:fn
nasiono 14 seed
reprezentatywny 0 representative (of a sample)
badziewie 79 junk, rubbish (informal)
szpak 52 starling
pietruszka 1 parsley; parsley root
katechizm 3 catechism
kundel 415 mongrel
o-|świadcz|-yny 95 proposal (of marriage) <oświadczyć #||(noun)
blender 42 blender
celtycki 7 Celtic
o-|procent|-owanie 4 interest rate <procent #(faded)|per cent
prze-|kierować 10 to redirect <kierować =przekierowywać #over
fiasko 66 fiasco
jede|-na-|-st|-ka 1 eleven; penalty (in football) <jedenaście #|||thing
euro|parlament 9 the European Parliament (informal) <parlament ~CMP:compound #European|parliament
połknąć 90 to swallow =połykać
cel|-nik 16 customs officer <cło ~SFX:nik
nie-|zdoln|-ość 8 inability, incapacity <zdolny ~SFX:osc
wariat|-ka 1 madwoman <wariat ~SFX:fem
manufaktura 27 workshop, manufactory
progresja 2 progression
bajer 30 gimmick; smooth talk (informal)
nie-|zrozum|-ienie 4 lack of understanding <zrozumieć ~NOM:vn
tomografia 2 CT scan, tomography
przy-|wodz|-ić 477 (przywodzić na myśl) to bring to mind #to|lead|(verb)
horda 33 horde
ocz|-ny 0 eye, optic <oko ~ADJ:ny
modła 342 manner, fashion (na … modłę)
boks|-er|-ski 7 boxing <bokser ~ADJ:ski
wy-|giąć 363 to bend (out of shape); (się) to bend, to get bent <giąć =wyginać #out
migdał 48 almond
gąsienica 26 caterpillar
s-|pieprz|-ać 22 to run off, to clear off (crude) <spieprzyć =spieprzyć ~ASP:ipf #||keep …ing
posiąść 441 to acquire, come to possess (bookish)
kalendarium 65 timeline, calendar of events
magazyn|-owy 0 storage, warehouse <magazyn ~ADJ:owy
żen|-ić 599 (się) to get married (of a man) <żona =ożenić #|(verb)
upiór 612 phantom, ghost
zlecać 11 to commission, to assign, to order (work) <zlecić =zlecić
prze-|reklam|-owany 0 overhyped, overrated <reklama #too much|advertise
czas|-o-|przestrzeń 125 space-time <przestrzeń ~CMP:compound #time||space
opętać 37 to possess (of a demon, an idea)
okien|-ny 0 window <okno ~ADJ:ny
parz|-yć 100 to burn, to scald; to brew <para =oparzyć #steam|(verb)
geodezja 2 surveying, geodesy
rutyn|-owy 0 routine <rutyna ~ADJ:owy
agonia 2 death throes, the last moments before death
stagnacja 2 stagnation
patent|-owy 0 patent <patent ~ADJ:owy
ikon|-ka 1 icon (small) <ikona ~DIM:fn
ekstradycja 2 extradition
Gaza 106 Gaza (Strefa Gazy: the Gaza Strip)
win|-o-|rośl 290 grapevine <wino ~CMP:compound #wine||plant
sortować 12 to sort =posortować
bab|-ski 7 women’s, girly (informal) <baba ~ADJ:ski
Neptun 68 Neptune
tęp|-ić 1110 to stamp out, to fight (pests, faults); to blunt <tępy ~VRB:ić
przy-|lot 9 arrival (by air) <przylecieć ~NOM:zero
Japon|-ka 1 Japanese (woman) <Japończyk ~SFX:fem
prze-|sil|-enie 4 solstice; turning point, crisis #over|strength|(noun)
platyn|-owy 0 platinum <platyna ~ADJ:owy
wyimaginowany 0 imaginary
defensywa 5 the defensive, defence
milicj|-ant 34 militiaman (policeman in communist Poland) <milicja #|one who
pop|-owy 0 pop (of music) <pop ~ADJ:owy
u-|pust 85 discount; (dać upust) to give vent (to: DAT) #away|let
geo|polit|-yczny 0 geopolitical <polityczny ~CMP:compound #earth|politics
licho 300 evil spirit, devil
licenc|-yjny 0 licence, licensing <licencja ~INTL:yjny
dwu|stron|-ny 0 bilateral; double-sided <strona ~CMP:compound #two|side
prze-|ślicz|-ny 0 gorgeous, lovely <śliczny ~ADJ:ny #very|lovely
bałwan 68 snowman; blockhead
hardy 383 haughty, defiant
kafel 157 tile
na-|sil|-ić 56 to intensify; (się) to grow stronger, to get worse <siła =nasilać #make||(verb)
egzorc|-ysta 36 exorcist <egzorcyzm ~INTL:ista
dekorować 12 to decorate =udekorować
za-|burz|-yć 15 to disturb, upset <burzyć =zaburzać #done
siedemset 1049 seven hundred
chronologia 2 chronology
s-|powal|-n|-iać 19 to slow down <spowolnić =spowolnić ~ASP:ipf #|||keep …ing
od-|stęp|-stwo 14 departure, deviation (from a rule: od) <odstąpić ~SFX:stwo #away|step
pod-|miej|-ski 7 suburban <miasto ~ADJ:ski #by|town
współ-|tworz|-yć 617 to create together, to co-found <tworzyć #together|create|(verb)
żegl|-ar|-stwo 14 sailing <żeglarz ~SFX:stwo
biathlon 3 biathlon
przezwisko 66 nickname (mostly unkind)
na-|tchn|-ienie 4 inspiration #into|breathe|(noun)
harcer|-stwo 14 scouting, the Scouts <harcerz ~SFX:stwo
numer|-yczny 0 numerical <numer ~INTL:yczny
ego|-ist|-yczny 0 selfish <egoista ~INTL:yczny
audiowizualny 0 audiovisual
kłuć 240 to prick, to sting; (się) to prick oneself =ukłuć
wy-|pędzić 61 to drive out, to expel <pędzić =wypędzać #out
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
łodyga 64 stem, stalk
sporadyczny 0 sporadic, occasional
oś|-ka 938 small axle <oś ~DIM:fn
keczup 3 ketchup
serwetka 1 napkin
now|-o-|żyt|-ny 0 modern (from about 1500 on) <nowy ~CMP:compound #new||live
oboz|-owy 0 camp <obóz ~ADJ:owy
od-|pis 3 copy (of a document); tax write-off <pisać #off|write
krasnolud 207 dwarf (in fantasy)
goryl 302 gorilla
szach|-ownica 26 chessboard <szachy #|thing
obciach 89 embarrassment, cringe (informal)
prze-|chować 37 to store, to keep <chować =przechowywać #through|keep
teatrz|-yk 13 little theatre <teatr ~DIM:m
nadziać 306 to stuff, to fill (with a filling); (się) to impale oneself (on: na); to run (into: na) =nadziewać
kunszt 9 artistry, craft
scener|-ia 2 scenery, setting <scena #|(noun)
pisk 13 squeal, squeak
rozpalać 38 to light (a fire) =rozpalić
prze-|brnąć 70 to wade through, to struggle through (przez) <brnąć #through
za-|prac|-ować 57 to earn, work for <pracować #gaining by it
pluszowy 0 plush (as in teddy bear)
ogier 130 stallion
za-|głęb|-iać 23 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <zagłębić =zagłębić ~ASP:ipf #||keep …ing
praw|-o-|sław|-ie 79 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
zdumieć 1239 to astonish =zdumiewać
na-|jeb|-any 0 drunk, plastered (vulgar) <najebać ~PART:ny
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
podeszwa 286 sole (of a shoe)
dasz|-ek 291 peak (of a cap); small roof, canopy <dach ~DIM:m
wod|-nik 16 water sprite; (Wodnik) Aquarius <woda ~SFX:nik
kład|-ka 1 footbridge <kłaść ~NOM:ek
kajdany 95 shackles, chains
pod-|sekretarz 32 undersecretary <sekretarz #under|secretary
aptecz|-ka 1 first-aid kit <apteka ~DIM:fn
nadzor|-ca 47 overseer <nadzór ~SFX:agent
we-|jś|-ci|-ówka 1 ticket without a seat (in a theatre) <wejście
pikuś 549 (to mały pikuś) it’s nothing, it’s peanuts (informal)
zalecić 74 to recommend, to advise =zalecać
dysonans 181 dissonance
rygorystyczny 0 strict, rigorous <rygor
mól 875 clothes moth, food moth; (mól książkowy) bookworm
na-|praw|-czy 18 repair, recovery (as in recovery plan) <naprawa #||(adjective)
nie-|stabiln|-ość 8 instability <stabilny ~SFX:osc
podkład|-ka 1 pad, mat; washer <podkładać ~NOM:ek
po-|ślub|-ny 0 after the wedding (podróż poślubna: honeymoon) <ślub ~NPFX:time #after|wedding|of …
dyplom|-owy 0 degree (as in degree thesis) <dyplom ~ADJ:owy
omlet 9 omelette
maksyma 5 maxim
chmiel 482 hops
arystokracja 2 aristocracy
z-|dewastować 10 to vandalise, to wreck <dewastować =dewastować #done
bio|technologia 2 biotechnology <technologia ~CMP:compound #life|technology
krasnoludek 461 dwarf (in fairy tales)
wapien|-ny 0 limestone, lime <wapień ~ADJ:ny
konserwa 5 tin, tinned food
nie-|wierz|-ący 18 non-believing; (as a noun) non-believer <wierzyć ~PART:acy
test|-er 25 tester <test #|one who
królewicz 99 prince (a king’s son) <król
dyżur|-ny 0 on duty <dyżur ~ADJ:ny
z-|werbować 10 to recruit <werbować =werbować #done
nie-|znacz|-ny 0 slight <znaczny ~ADJ:neg
do-|ładować 10 to top up (a phone) <ładować =doładowywać #extra
na-|sad|-a 33 base (of a tail, a nose) #on|set
furora 27 sensation (zrobić furorę: to be a great success)
porażać 19 to paralyse, to shock (electricity) <porazić =porazić
radiofonia 2 (radio) broadcasting <radio
po-|dwórz|-e 101 yard, courtyard <dwór #by
kowboj 386 cowboy
węgl|-o-|wod|-an 3 carbohydrate <węgiel ~CMP:compound #carbon||water
tykać 62 to tick; to touch (GEN)
roz-|pędzić 61 to disperse (a crowd); (się) to pick up speed <pędzić =rozpędzać #apart
tenis|-ista 36 tennis player <tenis ~INTL:ista
marn|-o-|traw|-stwo 14 waste, squandering ~CMP:compound #waste||use up
Bawaria 40 Bavaria
przemycić 74 to smuggle =przemycać
krów|-ka 1 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 73 to jump up <skoczyć =podskakiwać #up
wy-|pas 3 grazing; (na wypasie) fancy, top of the range (slang) #out|graze
sensor 42 sensor
słodk|-ość 8 sweetness; a sweet <słodki ~SFX:osc
u-|czu|-l|-ony 31 allergic (to: na); sensitive <uczulić ~PART:ny
defekt 9 defect
implikować 279 to imply
wari|-ować 103 to go crazy, act crazy <wariat =zwariować ~VRB:ować #mad
za-|cisk 13 clamp, clip #shut|press
z-|dys-|kredyt|-ować 10 to discredit <dyskredytować =dyskredytować #done|not|credit
bosy 0 barefoot
paranormalny 0 paranormal
selekcjon|-er 25 coach of the national team <selekcja #|one who
prze-|chwyt|-ywać 94 to intercept, to seize <przechwycić =przechwycić ~ASP:ipf
o-|rzecz|-nictwo 14 case law, judgments <orzec ~SFX:stwo
lice|-alny 0 secondary-school <liceum ~INTL:alny
u-|wodz|-ić 327 to seduce <uwieść =uwieść ~ASP:ipf #away|lead|(verb)
wymknąć 70 (się) to slip out =wymykać
ostr|-ość 8 sharpness <ostry ~SFX:osc
anty-|rząd|-owy 0 anti-government <rządowy ~ADJ:owy #against|government
odgadnąć 346 to guess (rightly) =odgadywać
po-|krew|-ieństwo 14 kinship <pokrewny ~SFX:stwo
podołać 60 to cope (with: DAT), to manage
balsam 3 lotion, balm
przy-|cisnąć 186 to press (down, against) <cisnąć =przyciskać #onto
brzeg|-owy 0 coastal, shore <brzeg ~ADJ:owy
cał|-ości|-owy 0 comprehensive, overall <całość ~ADJ:owy
grzyb|-ek 406 little mushroom <grzyb ~DIM:m
eksmisja 2 eviction
prze-|sądz|-ić 272 to settle, to decide (the outcome) <sądzić =przesądzać #beforehand
noblista 36 Nobel prize winner
rozgrzewać 19 to warm (something) up; (się) to warm up =rozgrzać
miar|-ka 1 measuring cup or tape <miara ~DIM:fn
wy-|kuć 102 to learn by heart, cram (informal); to forge <kuć =kuć #to the end
konsolidacja 2 consolidation
lip|-owy 0 lime, linden <lipa ~ADJ:owy
upierdliwy 43 annoying, a pain (crude)
strzyk|-awka 1 syringe <strzykać ~SFX:tool #squirt|thing for
diaspora 27 diaspora
z-|gnić 158 to rot <gnić =gnić #done
klamra 277 buckle, clasp
manualny 0 manual
medal|-owy 0 medal <medal ~ADJ:owy
wy-|ciskać 38 to squeeze (out) <wycisnąć =wycisnąć ~ASP:ipf
chorągiew 379 banner, standard
ob-|rzuc|-ać 11 to pelt (with: INS) <obrzucić =obrzucić ~ASP:ipf #||keep …ing
przy-|tul|-ny 6 cosy <przytulić ~ADJ:ny
tajfun 3 typhoon
obłuda 33 hypocrisy
oszołom 49 crackpot, fanatic (informal)
nacjonalizacja 2 nationalisation
secesyjny 0 Art Nouveau
burda 33 brawl
modli|-tew|-ny 0 prayer <modlitwa ~ADJ:ny
drapieżny 6 predatory
prze-|czekać 97 to wait out <czekać #through
nie-|pamięć 8 oblivion <pamięć ~ADJ:neg
macocha 131 stepmother
męcz|-arnia 39 torment <męczyć #torment|(noun)
bas|-owy 0 bass <bas ~ADJ:owy
decyd|-ent 34 decision-maker <decydować #|one who
rozwaga 64 careful thought, prudence
flirt 9 flirting, flirtation
cappuccino 51 cappuccino
szczyt|-ny 6 noble (of a goal) <szczyt ~ADJ:ny
jaźń 125 self, ego
za-|adaptować 10 to adapt, to convert; (się) to adapt <adaptować =adaptować #done
wehikuł 48 vehicle; (wehikuł czasu) time machine
ewangelicki 7 Lutheran, Protestant
opa|-ctwo 14 abbey <opat ~SFX:stwo
u-|jedn|-o-|lic|-ić 74 to standardise, to unify <jednolity =ujednolicać ~VRB:ić #make
bez-|imien|-ny 0 nameless, anonymous <imię ~ADJ:ny #without|name
bąbelek 20 bubble
olimpij|-czyk 16 Olympic athlete, Olympian <olimpijski #|one who
nie-|tyk|-alny 0 untouchable ~INTL:alny #not|touch
homofob|-iczny 0 homophobic <homofobia ~INTL:yczny
marc|-owy 0 March <marzec ~ADJ:owy
lekc|-yjny 0 lesson, class <lekcja ~INTL:yjny
stożek 20 cone
zł|-o-|czyń|-ca 47 evildoer, criminal <czynić ~CMP:compound #evil||do
eksport|-owy 0 export <eksport ~ADJ:owy
za-|legal|-izować 10 to legalise <legalny ~VRB:ować #make|legal
migaw|-ka 1 shutter (of a camera); snapshot <migać ~NOM:ek
inter-|dyscyplin|-arny 0 interdisciplinary <dyscyplina ~INTL:alny #between|discipline
chrapać 253 to snore
o-|późn|-iać 11 to delay, to hold up; (się) to be delayed, to be running late <opóźnić =opóźnić ~ASP:ipf #||keep …ing
wstawiennictwo 14 intercession
za-|jezd|-nia 39 bus depot, tram depot ~SFX:place #to a place|ride
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
wian|-ek 20 wreath, garland <wieniec ~DIM:m
tkać 76 to weave =utkać
przeciw-|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~NPFX:degree #|sun|(adjective)
u-|nic|-estwić 41 to annihilate <nic =unicestwiać #make|nothing
za-|kłam|-any 0 hypocritical, false <kłamać ~PART:ny #(faded)|lie|…-ed
pinta 21 pint
moderacja 2 moderation (of a forum)
futbol|-owy 0 football <futbol ~ADJ:owy
o-|kalecz|-yć 15 to mutilate, to maim <kaleka =okaleczać #make||(verb)
pediatra 432 paediatrician
serwis|-owy 0 service, maintenance <serwis ~ADJ:owy
broszka 1 brooch
prze-|pych|-anka 1 (przepychanki) scuffle; wrangling <przepychać ~NOM:ek
zawładnąć 90 to take possession (of)
parszywy 43 rotten, lousy
kler|-yk 16 seminarian <kler #|one who
spraw|-o-|zdaw|-ca 47 commentator; rapporteur ~CMP:compound #affair||give
pra|-ski 7 of Prague; of Praga (a part of Warsaw) <Praga ~ADJ:ski
dzban|-ek 20 jug, pot (for tea or coffee) <dzban ~DIM:m
imać 77 (się) to take up, to try one’s hand (at: GEN)
chlew 282 pigsty; (figurative) mess
traumat|-yczny 0 traumatic <trauma ~INTL:yczny
archaiczny 0 archaic
wolontariusz|-ka 1 volunteer (a woman) <wolontariusz ~SFX:fem
zamarzać 19 to freeze (over) =zamarznąć
lot|-nisk|-owiec 110 aircraft carrier <lotnisko
demografia 2 demography
zięba 5 chaffinch
ham|-ulc|-owy 0 brake <hamulec ~ADJ:owy
zmora 223 nightmare, bane
laktoza 5 lactose
korupc|-yjny 0 corruption <korupcja ~INTL:yjny
barbarzyń|-stwo 14 barbarity <barbarzyńca ~SFX:stwo
z|martwych|w-|stać 349 to rise from the dead <wstać #from|the dead|up|stand
renoma 5 renown, good name
obrządek 29 rite (of a church), ritual
zarażać 19 to infect; (się) to catch (an illness) <zarazić =zarazić
romant|-yk 16 romantic; Romantic (poet) <romantyzm #|one who
wulkan|-iczny 0 volcanic <wulkan ~INTL:yczny
ćpać 62 to take drugs (informal)
rod|-owity 59 native, born and bred <rodowy #birth, kin|(adjective)
wyszehradzki 7 Visegrád (as in the Visegrád Group)
dorsz 214 cod
krzyż|-ac|-ki 7 of the Teutonic Knights <Krzyżak ~ADJ:ski #cross|one who|of …
cmentar|-ny 0 cemetery <cmentarz ~ADJ:ny
siostrzyczka 1 little sister <siostra
malow|-niczy 18 picturesque <malować #|(adjective)
antychryst 462 the Antichrist
ponton 3 inflatable boat, dinghy
kolba 5 butt (of a rifle); cob (of maize); flask
śmiertel|-nik 16 mortal (a human being) <śmiertelny ~SFX:nik
agres|-or 25 aggressor <agresja #|one who
osłonić 347 to shield =osłaniać
współ-|właściciel 84 co-owner <właściciel #together|owner
jod 35 iodine
amfetamina 5 amphetamine
po-|kusić 438 (się) to venture (o) <kusić #(faded)
wy-|przedać 570 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 11 to raise, to increase; (się) to rise, to go up <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
szaniec 196 rampart, earthwork
hurt|-ownia 39 wholesaler’s, cash and carry <hurt ~SFX:place
kacz|-y 18 duck’s <kaczka
u-|dręk|-a 24 torment #(faded)|torment
zaraźliwy 43 contagious
na-|wad|-niać 11 to irrigate; to hydrate; (się) to drink enough <nawodnić =nawodnić ~ASP:ipf #full|water|keep …ing
smerf 68 Smurf
powinn|-ość 8 duty, obligation <powinien ~SFX:osc
wz-|ruszać 19 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
kukurydzi|-any 0 corn, maize <kukurydza #|(adjective)
oznajmiać 128 to announce, declare =oznajmić
wy-|ginąć 178 to die out, become extinct <ginąć #to the end
narcyz 191 daffodil, narcissus; narcissist
rękojeść 8 handle, hilt
maszyn|-ista 36 train driver <maszyna ~INTL:ista
pod-|szy|-wać 19 to line (a garment); (się) to pass oneself off as (somebody: pod) <podszyć =podszyć ~ASP:ipf #under|sew|keep …ing
renesans|-owy 0 Renaissance <renesans ~ADJ:owy
piór|-ko 53 little feather <pióro ~DIM:fn
numer|-acja 2 numbering <numer ~INTL:cja
piecza 188 care, custody; (piecza zastępcza) foster care
niuans 181 nuance
szew|-c 1095 shoemaker <szyć #sew|one who
rotmistrz 99 cavalry captain <mistrz
należ|-n|-ość 8 amount due <należny ~SFX:osc
meteorologiczny 0 meteorological
gwiazd|-or 25 star (a man) <gwiazda #|one who
badminton 68 badminton
skrzat 530 elf, goblin; toddler
sklep|-ienie 4 vault, vaulted ceiling #vault|(noun)
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 158 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
skok|-owy 0 sudden, by leaps; (staw skokowy) ankle joint <skok ~ADJ:owy
glon 3 alga (mostly plural: glony)
odprężyć 15 (się) to relax, unwind =odprężać
mani|-ak 16 maniac, fanatic <mania #mania|one who
płask|-o-|wyż 72 plateau <płaski ~CMP:compound #flat||high
obfit|-ość 8 abundance <obfity ~SFX:osc
kołysać 813 to rock (somebody, something); (się) to rock, sway
światł|-ość 8 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 133 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
robal 302 bug, creepy-crawly (informal) <robak
ameba 5 amoeba
ośmiornica 26 octopus <osiem
mediat|-or 25 mediator <mediacja #|one who
wy-|stęp|-ek 29 offence, vice #out|step|thing
migrac|-yjny 0 migration <migracja ~INTL:yjny
relig|-ijn|-ość 8 religiousness <religijny ~SFX:osc
roleta 21 roller blind
od-|lew 3 cast (of metal, plaster) <odlać ~NOM:zero
star|-sz|-yzna 113 the elders <starszy
imprez|-ować 109 to party <impreza ~VRB:ować
z-|degradować 10 to demote; to degrade <degradować =degradować #done
o-|grodzić 243 to fence, to fence in <grodzić =ogradzać #around
napełniać 11 to fill =napełnić
połysk 13 shine, gloss
skowronek 119 lark
negocj|-ator 25 negotiator <negocjować #|one who
żeber|-ko 53 spare rib; little rib <żebro ~DIM:fn
paraolimpijski 7 Paralympic <olimpijski
krawęż|-nik 17 kerb <krawędź ~SFX:nik #edge
prze-|sąd 35 superstition; prejudice <przesądzić ~NOM:zero #beforehand|judgement
pod-|słuch|-iwać 135 to eavesdrop on <podsłuchać =podsłuchać ~ASP:ipf
samba 5 samba
germański 7 Germanic
perypetie 176 ups and downs, adventures
obraz|-k|-owy 0 picture (historyjka obrazkowa: picture story) <obrazek ~ADJ:owy
pamięt|-ny 6 memorable <pamięć ~ADJ:ny
bez-|rad|-n|-ość 8 helplessness <bezradny ~SFX:osc
mac|-ka 1 tentacle, feeler <macać ~NOM:ek
owcz|-y 18 sheep’s <owca ~ADJ:animal #sheep|of …
od-|dol|-ny 0 grassroots, bottom-up <dolny ~ADJ:ny #from|bottom
deptać 709 to tread, trample =podeptać
nie-|pełn|-o-|let|-ni 55 under age ~CMP:compound #not|full||year
u-|praw|-n|-iać 62 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult; (się) to ask the advice, to talk it over (with: z) <konsultować =konsultować ~ASP:pf
formuł|-ować 63 to formulate, to word <formuła =sformułować ~VRB:ować
kongres|-owy 0 congress <kongres ~ADJ:owy
nie-|tyk|-aln|-ość 8 inviolability <nietykalny ~SFX:osc #not|touch
foto|reporter 25 press photographer <reporter ~CMP:compound #photo|reporter
chlać 28 to booze (crude)
lokować 12 to place, to invest =ulokować
mundur|-ek 20 school uniform <mundur ~DIM:m
groteskowy 0 grotesque
psychoza 5 psychosis
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
ciec 684 to flow, to leak
chłon|-ny 6 absorbent <chłonąć ~ADJ:ny
u-|aktualn|-ić 41 to update <aktualny =uaktualniać #make|current|make
dziewięćdziesiąt 299 ninety
baj|-eczka 1 little fairy tale <bajka ~DIM:fn
dekalog 13 the Ten Commandments
majestat 9 majesty
wir|-nik 17 rotor <wirować ~SFX:nik
woźny 206 caretaker (at a school)
neurolog 164 neurologist
owoc|-ny 6 fruitful <owoc ~ADJ:ny
medalion 3 locket, medallion <medal
tuńczyk 52 tuna
pół|rocz|-ny 0 half-yearly, six-month <półrocze ~ADJ:ny
ojcowski 7 fatherly, paternal <ojciec
sam|-o-|chodz|-ik 449 toy car, little car <samochód ~DIM:m
magistrat 9 town hall
bibliografia 2 bibliography
zaczep|-ka 1 taunt, provocation <zaczepić ~NOM:ek
żebrać 1268 to beg
heroiczny 0 heroic
nieścisłość 8 inaccuracy <ścisły
cegl|-any 0 brick <cegła #|(adjective)
gatunk|-owy 0 species; genre <gatunek ~ADJ:owy
empiryczny 0 empirical
knuć 240 to plot, scheme =uknuć
debat|-ować 278 to debate <debata ~VRB:ować
alej|-ka 1 path; aisle (in a shop) <aleja ~DIM:fn
rekomendować 12 to recommend =zarekomendować
witraż 1175 stained-glass window
roz-|pęt|-ać 37 to unleash, to spark off; (się) to break out (of a storm, a war) #un-|fetter|(verb)
u-|koj|-enie 4 solace, relief <ukoić ~NOM:vn
mielić 254 to grind, to mince =zmielić
reasumować 263 to sum up
sześcioro 217 six (children, or a mixed group) <sześć
s-|tward|-n|-ienie 4 hardening; (stwardnienie rozsiane) multiple sclerosis <stwardnieć ~NOM:vn
bambus 319 bamboo
wy-|rzeź|-b|-ić 245 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
cesarz|-owa 152 empress <cesarz #|(noun)
filantrop 49 philanthropist
wizerunk|-owy 0 image (as in public image) <wizerunek ~ADJ:owy
Kaszub 49 Kashubian (a man) <Kaszuby
w-|liczyć 15 to include, to count in <liczyć =wliczać #in
od-|liczyć 15 to count off; to deduct <liczyć =odliczać #away
eksport|-ować 12 to export <eksport ~VRB:ować
doł|-ować 151 to get (somebody) down (informal); (się) to brood (informal) <dół =zdołować ~VRB:ować
prze-|lat|-ywać 260 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
za-|chwycić 74 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
prostata 21 prostate
toast 85 toast (to somebody’s health)
żyrandol 141 chandelier
czyśc|-iec 703 purgatory <czyścić #clean|place
lęk|-ać 77 (się) to fear, dread (bookish) <lęk #|(verb)
palant 34 jerk (offensive)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 7 highlander’s, of the Polish highlands <góral ~ADJ:ski
mięs|-ko 53 meat (affectionate) <mięso ~DIM:fn
namiętny 6 passionate
jerozolim|-ski 7 Jerusalem <Jerozolima ~ADJ:ski
mierzeja 205 spit (of land)
promenada 33 promenade
po-|błogosławić 44 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 500 to help out, to lend a hand <pomóc #up to
za-|wis|-nąć 456 to hang, to hover <wisieć #(faded)|hang|(verb)
ciusz|-ek 20 (ciuszki) clothes (affectionate) <ciuch ~DIM:m
przeciw-|lot|-niczy 18 anti-aircraft <lotnik #against|fly|(adjective)
mongol|-ski 7 Mongolian <Mongolia ~ADJ:ski
pech|-owy 0 unlucky <pech ~ADJ:owy
beskidzki 7 of the Beskid Mountains
od-|budow|-ywać 94 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
radi|-o-|stacj|-a 2 radio station <stacja ~CMP:compound #radio||station
desk|-o-|rol|-ka 1 skateboard <deska ~CMP:compound #board||roll
z-|montować 10 to assemble, to put together; to edit (a film) <montować =montować #together
wy-|łapać 136 to catch, to spot (one by one) <łapać =wyłapywać #out
pszczół|-ka 1 little bee <pszczoła ~DIM:fn
gułag 13 gulag
krtań 125 larynx
bez-|trosk|-i 7 carefree <troska #without|care
maf|-ijny 0 mafia <mafia ~INTL:yjny
czesać 700 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 6 frosty <mróz ~ADJ:ny
klęczeć 140 to be kneeling
kontrast|-ować 133 to contrast (with: z) <kontrast ~VRB:ować
oboz|-owisko 66 encampment <obóz ~SFX:isko
bagnet 9 bayonet
spacer|-owy 0 walking <spacer ~ADJ:owy
prezenter|-ka 1 presenter (a woman) <prezenter ~SFX:fem
usz|-ko 53 little ear; (uszka) small dumplings (for beetroot soup) <ucho ~DIM:fn
u-|giąć 363 to bend; (się) to give way <giąć =uginać #(faded)
lep|-ki 7 sticky <lepić #stick|(adjective)
penetracja 2 penetration
winiarski 7 wine-making <wino
kwartet 9 quartet
obor|-nik 17 manure <obora ~SFX:nik
kolej|-arz 32 railway worker <kolej ~SFX:arz #railway|one who
koral 814 coral; (korale) beads
siara 27 embarrassment (slang)
rumak 52 steed (literary)
po-|kłon 3 deep bow #down|bend
wy-|mier|-ać 62 to die out <wymrzeć =wymrzeć ~ASP:ipf #to the end|die|keep …ing
o-|chłodz|-ić 243 to cool; (się) to get colder <chłodzić =ochładzać #done
zakrystia 2 sacristy
po-|za-|miatać 129 to sweep; (pozamiatane) it’s all over (informal) <zamiatać #done
przęsło 298 span (of a bridge)
nut|-ka 1 note (of music); hint (of irony) <nuta ~DIM:fn
kisiel 476 thin fruit jelly, a starch dessert
po-|łykać 38 to swallow <łykać =połknąć #(faded)
zaranie 79 (od zarania) from the very beginning (bookish)
kolaborant 34 collaborator (with an occupier) <kolaboracja
nie-|zniszcz|-alny 0 indestructible <zniszczyć ~ADJ:neg #not|destroy|-able
za-|mien|-ny 0 replacement; (część zamienna) spare part <zamienić ~ADJ:ny
chybić 44 to miss (a target) =chybiać
ekscentryczny 6 eccentric
nie-|znaj|-om|-ość 8 ignorance, not knowing (a subject) <znajomość ~ADJ:neg
po-|ślizg 13 skid; delay #(faded)|slide
żyw|-ieni|-owy 0 dietary, nutritional <żywienie ~ADJ:owy
Kabul 161 Kabul
z-|automat|-yzować 10 to automate <automat ~VRB:ować #make|automatic
u-|bocz|-e 101 (na uboczu) out of the way <bok #(faded)|side
klasztor|-ny 0 monastery, monastic <klasztor ~ADJ:ny
wy-|w-|nios|-k|-ować 57 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
oligarcha 336 oligarch
de-|stabil|-izacja 2 destabilisation <stabilny #un-|stable
Wietnam|-czyk 16 Vietnamese (a man) <Wietnam ~SFX:inhab
fartuch 210 apron
immunologiczny 0 immunological
pleść 959 to weave, to braid; to babble =zapleść
kup|-ka 1 little heap; poo (informal) <kupa ~DIM:fn
cegieł|-ka 1 small brick; one’s bit, contribution <cegła ~DIM:fn
chrzc|-iciel 84 (Jan Chrzciciel) John the Baptist <chrzcić ~SFX:agent
czter|-dziest|-y 88 fortieth <czterdzieści
inaugurac|-yjny 0 inaugural, opening <inauguracja ~INTL:yjny
wstęga 64 ribbon, sash
honorarium 65 fee
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
nocleg|-owy 0 overnight, with beds for the night <nocleg ~ADJ:owy
po-|mniej|-szy 166 minor, lesser <mniejszy #(faded)|less|of …
przy-|rzekać 77 to promise solemnly (to: DAT) <przyrzec =przyrzec ~ASP:ipf
wy-|łącz|-nik 17 off switch <wyłączyć ~SFX:nik
normaliz|-acja 2 normalisation <normalny ~INTL:cja
puch 89 down, fluff
rydwan 3 chariot
szkalować 175 to slander
kompatybilny 0 compatible
prekursor 25 forerunner, pioneer
przebaczyć 15 to forgive =przebaczać
akronim 3 acronym
satyr|-yk 16 satirist <satyra #|one who
pionier|-ski 7 pioneering <pionier ~ADJ:ski
adres|-owy 0 address <adres ~ADJ:owy
kontyngent 9 contingent; quota
sprzęt|-owy 0 hardware, equipment <sprzęt ~ADJ:owy
czterysta 494 four hundred
pod-|syc|-ać 38 to fuel, to stir up (a fire, a conflict) <podsycić =podsycić ~ASP:ipf #up|feed|(verb)
na-|ćpać 129 (się) to get high (on drugs) (informal) <ćpać #one’s fill
przed-|miot|-owy 0 subject (as in school subject); in question (formal) <przedmiot ~ADJ:owy
lataw|-iec 474 kite (the toy) <latać #fly|thing that
model|-owy 0 model, exemplary <model ~ADJ:owy
pauza 5 pause, break
topnieć 615 to melt (of snow or ice) =stopnieć
rygor 30 rigour, strict discipline
osobliw|-ość 8 peculiarity, curiosity <osobliwy ~SFX:osc
inżynier|-yjny 0 engineering <inżynieria ~INTL:yjny
do-|walić 395 to add (something nasty) (informal); to let have it, to hit (DAT) (informal) <walić #to someone
za-|les|-ić 1214 to afforest <las =zalesiać #full|forest|(verb)
siat|-k|-ar|-ka 1 volleyball player (a woman) <siatkarz ~SFX:fem
z-|bunt|-ować 57 to incite to rebel; (się) to rebel (against: przeciw) <buntować =buntować #done
roz-|czarow|-ywać 1025 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
zdradzie|-cki 7 treacherous <zdrada ~ADJ:ski
magnat 34 magnate
wy-|miat|-ać 62 to sweep out; to be brilliant, to rock (slang) #out|sweep|(verb)
kropel|-ka 1 droplet <kropla ~DIM:fn
zł|-ośc|-ić 1253 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
drzemać 725 to doze =zdrzemnąć
obora 223 cowshed
o-|siąg|-alny 0 attainable, reachable <osiągnąć ~ADJ:alny
sam|-o-|zwań|-czy 18 self-proclaimed <zwać ~CMP:compound #self||call
słodziutki 7 sweet, cute (affectionate) <słodki
Rosjan|-ka 1 Russian (woman) <Rosjanin ~SFX:fem
roz-|praw|-ka 1 essay (at school) <rozprawa ~DIM:fn
arystokrat|-a 92 aristocrat <arystokracja
inicjacja 2 initiation
ulżyć 1138 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
wice-|mistrz 111 runner-up, silver medallist <mistrz #deputy|champion
milutki 7 nice, cute (affectionate) <miły
kukła 325 dummy, puppet
statua 1070 statue
pałac|-owy 0 palace <pałac ~ADJ:owy
roz-|kwitać 62 to blossom, flourish <kwitnąć =rozkwitnąć #starting
boż|-ek 661 minor god, idol <bóg #|thing
kasztan 71 chestnut
bursztyn|-owy 0 amber <bursztyn ~ADJ:owy
hipoteka 24 mortgage
eleganc|-ja 2 elegance <elegancki #|(noun)
luz|-ik 13 no worries (informal) <luz ~DIM:m
nie-|u-|chron|-ny 0 inevitable ~ADJ:ny #not|(faded)|protect
wy-|mier|-ny 0 measurable, tangible <miara ~ADJ:ny #out|measure
igl|-asty 88 coniferous <igła ~ADJ:aty
żal|-ić 1266 (się) to complain, to pour out one’s grief <żal #|(verb)
kawał|-ecz|-ek 20 little bit <kawałek ~DIM:m
skrzypek 81 violinist <skrzypce
wykrzykiwać 135 to shout out =wykrzyknąć
meduza 5 jellyfish
albań|-ski 7 Albanian <Albania ~ADJ:ski
uwikłać 37 to entangle, to embroil; (się) to get entangled (in: w)
nisz|-owy 0 niche <nisza ~ADJ:owy
o-|samot|-ni|-ony 31 lonely, left alone <samotny #|||(adjective)
u-|szkadz|-ać 11 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf #||keep …ing
migać 62 to flash, to flicker; to use sign language; (się) to dodge (work: od) (informal) <mignąć =mignąć
Zagrzeb 355 Zagreb
Hiroszima 106 Hiroshima
eliminac|-yjny 0 qualifying (of a match) <eliminacja ~INTL:yjny
panam|-ski 7 Panamanian <Panama ~ADJ:ski
tankować 12 to fill up with petrol =zatankować
egzystencj|-alny 0 existential <egzystencja ~INTL:alny
atrapa 5 dummy, mock-up
recesja 2 recession
o-|śmiesz|-yć 15 to ridicule; (się) to make a fool of oneself <śmieszny =ośmieszać ~VRB:ić #make
gęs|-i 55 goose, of a goose <gęś
nie-|do-|sta|-tek 29 shortage; poverty <dostatek ~ADJ:neg
zamożn|-ość 8 wealth <zamożny ~SFX:osc
krykiet 405 cricket (the game)
fal|-isty 88 wavy <fala ~ADJ:aty
w-|dych|-ać 38 to breathe in, to inhale #in|breathe|(verb)
cwel 84 bitch, the lowest of the low (prison slang) (vulgar)
dwu|mecz 72 two-legged tie (home and away) <mecz ~CMP:compound #two|match
złodziej|-stwo 14 thieving <złodziej ~SFX:stwo
ślusarz 32 locksmith
nie-|przyzwoity 59 indecent <przyzwoity ~ADJ:neg
piastowski 7 of the Piasts (the first Polish dynasty)
zagorzały 144 ardent, staunch
flirtować 46 to flirt
całus 68 kiss <całować
łydka 1 calf (of the leg)
azbest 85 asbestos
st|-ówka 1 a hundred (zlotys) (informal) <sto
dioda 33 diode
lod|-owc|-owy 0 glacial <lodowiec ~ADJ:owy #ice|the … one|of …
szpon 282 claw, talon
henna 5 henna
za-|sad|-ny 6 justified, well-founded <zasada ~ADJ:ny
egzamin|-ator 25 examiner <egzamin #|one who
higien|-iczny 0 hygienic, sanitary <higiena ~INTL:yczny
bankiet 9 banquet
frustrować 137 to frustrate =sfrustrować
za-|staw|-ka 1 valve (of the heart) #shut|put|thing
horoskop 3 horoscope
planet|-arny 0 planetary <planeta ~INTL:alny
pod-|gląd 35 preview #(faded)|look
granit|-owy 0 granite <granit ~ADJ:owy
po-|rost 85 lichen; growth (of hair) #over|grow
s-|krępować 10 to tie up; to hamper <krępować =krępować #done|tie up
lin|-owy 0 rope; (kolejka linowa) cable car <lina ~ADJ:owy
pod-|niec|-ić 74 to excite, to arouse; (się) to get excited =podniecać #up|kindle|(verb)
izolatka 1 isolation room
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
prze-|siedl|-enie 4 resettlement <przesiedlić ~NOM:vn
krzew|-ić 511 to spread, to promote (ideas) <krzew #|(verb)
przemycać 11 to smuggle <przemycić =przemycić
z-|groz|-a 285 horror <groza #(faded)|dread
z-|nie-|kształc|-enie 4 distortion, deformity <zniekształcić ~NOM:vn
po-|ron|-ienie 4 miscarriage <poronić ~NOM:vn
boliwijski 7 Bolivian
miąższ 72 flesh, pulp (of a fruit)
sęp 68 vulture
przesiadywać 308 to sit for hours, hang out
jedn|-o-|płci|-owy 0 same-sex <płeć ~CMP:compound #one||sex
Kalkuta 526 Kolkata, Calcutta
wapno 14 lime (the mineral)
po-|kaz|-owy 0 demonstration, for show <pokaz ~ADJ:owy
parować 46 to evaporate, to steam =wyparować
u-|praszcz|-ać 19 to simplify <uprościć =uprościć ~ASP:ipf #||keep …ing
jawor 30 sycamore
szatań|-ski 7 satanic, devilish <szatan ~ADJ:ski
równ|-o-|wart|-ość 8 equivalent (in value) <wartość ~CMP:compound #equal||worth
za-|ład|-unek 29 loading <załadować #full|load|(noun)
nie-|dogodn|-ość 8 inconvenience <niedogodny ~SFX:osc
Ankara 316 Ankara
koalic|-yjny 0 coalition <koalicja ~INTL:yjny
wstręt 9 disgust
pół|księżyc 215 crescent <księżyc ~CMP:compound #half|moon
u-|chylać 11 to open a little; to lift, to repeal; (się) to dodge, to evade (od) <uchylić =uchylić ~ASP:ipf
kwartal|-nik 17 quarterly (magazine) <kwartał ~SFX:nik
normal|-ka 1 the usual, nothing special (informal) <normalny #|thing
prze-|prac|-ować 10 to work (for a time); to work through; (się) to overwork <pracować #through
zawiły 144 intricate, convoluted
prze-|ocz|-yć 15 to overlook <oko =przeoczać #past||(verb)
surów|-ka 1 raw vegetable salad <surowy #|thing
malezyj|-ski 7 Malaysian <Malezja ~ADJ:ski
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
subwencja 2 subsidy
lansować 63 to promote, to launch; (się) to show off (informal) =wylansować
patron|-ka 1 patron saint (a woman) <patron ~SFX:fem
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
w-|lot 9 inlet, way in <lot #in|fly
tank|-owiec 110 oil tanker <tankować #tank|the … one
jaskrawy 43 garish, bright, glaring
syndykat 9 syndicate
do-|kopać 390 to thrash, to give a beating (DAT) (informal); (się) to dig down (to: do) <kopać #as far as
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
z-|jaw|-a 5 apparition <zjawić ~NOM:zero
człek 16 man, fellow (old-fashioned) <człowiek
farmacja 2 pharmacy (the science, the trade)
patrol|-ować 12 to patrol <patrol ~VRB:ować
tłocz|-yć 100 (się) to crowd, to throng; to press, to pump <tłok #|(verb)
o-|ględ|-ziny 95 inspection, examination #all around|look
defensyw|-ny 0 defensive <defensywa ~ADJ:ny
wzdychać 23 to sigh =westchnąć
chór|-ek 29 backing vocals; little choir <chór ~DIM:m
u-|warunk|-ować 10 to condition, make dependent <warunek ~VRB:ować #make
cukinia 2 courgette, zucchini
lokum 843 place to live, lodgings
wy-|biel|-ać 62 to whiten, to bleach <wybielić =wybielić ~ASP:ipf #||keep …ing
gdyń|-ski 7 of Gdynia <Gdynia ~ADJ:ski
dach|-ówka 1 roof tile <dach
ziomuś 596 mate, buddy (slang) <ziom
barbarzyń|-ski 7 barbaric, barbarian <barbarzyńca ~ADJ:ski
za-|chwiać 168 to shake, to upset (a balance: INS); (się) to sway, to totter <chwiać #starting
paczkomat 9 parcel locker <paczka
strzęp 3 shred, scrap
pchła 342 flea
wy-|czuć 158 to sense, to feel, to detect <czuć =wyczuwać #out
w-|łazić 1177 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 1245 to bend, fold <giąć =zginać #done
onkologia 2 oncology
sutanna 5 cassock
upowszechn|-ienie 4 spreading, making widely known <upowszechnić ~NOM:vn
il|-ości|-owy 0 quantitative <ilość ~ADJ:owy
u-|przedz|-ić 61 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
barw|-ić 465 to dye, to colour <barwa =zabarwić #|(verb)
na-|pór 83 pressure, thrust #onto|push
ciul 84 dickhead (vulgar)
ciąż|-owy 0 pregnancy, maternity (as in maternity clothes) <ciąża ~ADJ:owy
nie-|parz|-ysty 88 odd (of a number) <parzysty ~ADJ:neg
przebieran|-iec 156 person in disguise <przebierać ~SFX:agent
liryczny 0 lyrical
imperi|-alny 0 imperial <imperium ~INTL:alny
statut|-owy 0 of the statutes, statutory <statut ~ADJ:owy
zapuszczać 23 to grow (a beard, one’s hair); to neglect =zapuścić
raj|-ski 7 heavenly, paradise <raj ~ADJ:ski
o-|ciepl|-ać 199 to warm; to insulate; (się) to get warmer <ocieplić =ocieplić ~ASP:ipf #||keep …ing
smak|-o-|łyk 449 delicacy, treat <smak ~CMP:compound #taste||swallow
pończocha 131 stocking
polimer 30 polymer
redak|-tor|-ka 1 editor (a woman) <redaktor ~SFX:fem
prze-|dawn|-ienie 4 lapse, limitation (of a legal claim) <przedawnić ~NOM:vn
zginać 11 to bend, fold =zgiąć
zup|-ka 1 soup (affectionate); (zupka chińska) instant noodles <zupa ~DIM:fn
szczeni|-acz|-ek 119 little puppy <szczeniak ~DIM:m
warzyw|-ny 0 vegetable <warzywo ~ADJ:ny
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
dług|-o-|wiecz|-n|-ość 8 longevity <wieczny ~CMP:compound #long||age
markiza 5 awning; marchioness
nie-|groź|-ny 0 harmless, not serious <groźny ~ADJ:neg
arteria 2 thoroughfare; artery
miern|-ota 21 mediocrity <mierny
blasz|-any 0 tin, sheet-metal <blacha #|(adjective)
u-|porcz|-ywy 43 persistent <upór #||(adjective)
konfiskata 21 confiscation <konfiskować
asymilacja 2 assimilation
podatn|-ość 8 susceptibility, vulnerability <podatny ~SFX:osc
balon|-ik 173 little balloon <balon ~DIM:m
bajecz|-ny 6 fabulous, fairy-tale <bajka ~ADJ:ny
wnikliwy 43 penetrating, thorough
gwizdać 771 to whistle =zagwizdać
abdyk|-acja 2 abdication <abdykować ~INTL:cja
na-|ciesz|-yć 73 (się) to enjoy to the full, to get enough (of: INS) <cieszyć #one’s fill
konfederat|-a 92 confederate <konfederacja
szczypce 1090 pliers, tongs; claws (of a crab)
szturm|-owy 0 assault (as in assault rifle) <szturm ~ADJ:owy
administrować 12 to administer, to manage
po-|pieprz|-ony 31 crazy, messed up (crude) <popieprzyć ~PART:ny
na-|mac|-alny 0 tangible <macać ~ADJ:alny #(faded)|feel
za-|siać 168 to sow <siać =siać #done
przeciekać 62 to leak =przeciec
ud|-owy 0 thigh, femoral <udo ~ADJ:owy
holować 12 to tow
trakcja 2 overhead line (for trams, trains); traction
szarlotka 1 apple cake
ob-|leg|-ać 561 to besiege #all around|lie|(verb)
jaskra 338 glaucoma
pust|-elnik 16 hermit <pusty #empty
o-|pamięt|-ać 97 (się) to come to one’s senses <pamiętać #(faded)
dusz|pasterz 32 priest (looking after a community) <dusza ~CMP:compound #soul|shepherd
ekstremizm 3 extremism
kontrahent 34 contractor, business partner
u-|cisk|-ać 11 to press, to pinch; to oppress #(faded)|press|(verb)
tren|-er|-ka 1 coach (a woman) <trener ~SFX:fem
małż 214 mussel, clam
pedofil|-ski 7 paedophile <pedofil ~ADJ:ski
jedn|-o-|kierunk|-owy 0 one-way <kierunek ~CMP:compound #one||direction
rytm|-iczny 6 rhythmic <rytm ~INTL:yczny
namiastka 1 (poor) substitute
spraw|-ka 1 (to twoja sprawka!) it’s your doing! <sprawa ~DIM:fn #affair|little
tlen|-owy 0 oxygen <tlen ~ADJ:owy
nie-|po-|waż|-ny 0 not serious, frivolous <poważny ~ADJ:neg
wy-|malować 10 to paint <malować #done
kamyk 17 pebble <kamień
miesięcz|-nica 26 monthly anniversary <miesiąc #|thing
wtrysk 13 injection (of fuel)
nie-|wol|-nicz|-y 18 slave <niewolnik
haracz 82 protection money; tribute
z-|rekompensować 10 to make up for, to compensate <rekompensować =rekompensować #done
gliwic|-ki 7 of Gliwice <Gliwice ~ADJ:ski
hipnoza 5 hypnosis
matoł 860 dimwit (offensive)
tknąć 269 to touch (at all)
pół|maraton 3 half marathon <maraton ~CMP:compound #half|marathon
papka 1 mush, pulp
względ|-n|-ość 8 relativity <względny ~SFX:osc
opcjon|-alny 0 optional <opcja ~INTL:alny
kumpel|-a 830 mate, pal (a woman) (informal) <kumpel
recept|-ura 27 recipe, formula <recepta #prescription|-ure
morfologia 2 blood count; morphology
dys-|kwalifik|-acja 2 disqualification <kwalifikacja ~INTL:cja #not|qualify
atencja 2 respect, attention
kajak|-owy 0 canoe, kayak <kajak ~ADJ:owy
od-|restaur|-ować 10 to restore (a building) #again|restore
po-|zmieniać 60 to change (many things) <zmieniać #one by one
chwalebny 6 glorious, praiseworthy <chwała
dziewiętnaście 216 nineteen
sędz|-i|-ować 75 to referee, to judge <sędzia ~VRB:ować
u-|satysfakcjon|-ować 10 to satisfy <satysfakcjonować =satysfakcjonować #done
dyskietka 1 floppy disk
ś-|cierać 11 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <zetrzeć =zetrzeć ~ASP:ipf #off
magistrala 86 main line, trunk route
chrup|-ka 1 (chrupki) corn puffs, crisps <chrupać ~NOM:ek
prenumerata 21 subscription (to a paper)
wichur|-a 27 gale, strong wind <wicher
jedz|-on|-ko 53 food (affectionate) <jedzenie ~DIM:fn
dziw|-ak 16 eccentric, odd person <dziwny ~SFX:trait #odd|one who
z-|gub|-a 5 lost item; ruin <zgubić ~NOM:zero
rupia 2 rupee
mediana 5 median
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
pal|-nik 17 burner <palić ~SFX:nik
gulasz 82 goulash
imitacja 2 imitation
rafineria 2 refinery
stukać 19 to knock, to tap =stuknąć
anatom|-iczny 0 anatomical <anatomia ~INTL:yczny
tupet 9 cheek, nerve
domniemanie 4 presumption
guz|-ek 20 lump, nodule <guz ~DIM:m
de-|montaż 82 dismantling <montaż #un-|assembly
proletariat 9 proletariat
lasso 14 lasso
na-|by|-tek 29 acquisition, purchase <nabyć ~NOM:ek #(faded)|be
ciekaw|-ski 7 nosy <ciekawy ~ADJ:ski
za-|pal|-nik 17 detonator, fuse <zapalić ~SFX:nik
plusz|-ak 52 soft toy <plusz #|thing
katecheza 5 religious instruction
skal|-isty 88 rocky <skała ~ADJ:aty
ewentu|-aln|-ość 8 eventuality <ewentualny ~SFX:osc
fryzjer|-ka 1 hairdresser (a woman) <fryzjer ~SFX:fem
ponad-|gimnazj|-alny 0 upper-secondary (of schools) <gimnazjalny ~ADJ:alny #above|lower secondary school|of …
żebr|-ak 16 beggar <żebrać ~SFX:agent
kaszmir 30 cashmere
roz-|puszcz|-alny 0 soluble, instant (coffee) <rozpuścić ~ADJ:alny #apart|let go|-able
sylaba 5 syllable
randomowy 0 random (slang)
do-|pasow|-ywać 94 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
sol|-ówka 1 solo; one-to-one fight (informal) <solo
now|-o-|żen|-iec 156 (nowożeńcy) newly-weds <nowy ~CMP:compound #new||marry
czarodziej|-ski 7 magic <czarodziej ~ADJ:ski
mikstura 27 mixture, concoction
motyka 24 hoe
wędkarz 32 angler
hangar 30 hangar
pokor|-ny 6 humble <pokora ~ADJ:ny
stroić 1074 to dress (somebody) up; to tune (an instrument); (się) to dress up
Grenlandia 40 Greenland
grzej|-nik 17 radiator, heater <grzać ~SFX:nik
ewidenc|-yjny 0 of records, register <ewidencja ~INTL:yjny
jezior|-ko 53 small lake, pond <jezioro ~DIM:fn
łyknąć 80 to gulp, take a sip =łykać
erupcja 2 eruption
Francuz|-ka 1 Frenchwoman <Francuz ~SFX:fem
batalia 2 battle, campaign
stoj|-ak 17 stand, rack <stać #|thing
wy-|skok 13 jump up; escapade <skok #out|jump
prze-|woz|-owy 0 transport, freight <przewóz ~ADJ:owy
neg|-acja 2 denial, negation <negować ~INTL:cja
w-|pasować 10 to fit in; (się) to fit in (with: w) <pasować #into
na-|mieszać 129 to cause confusion, to stir up trouble (informal) <mieszać #a lot
chwil|-eczka 1 (just a) moment <chwilka ~DIM:fn
randk|-owy 0 dating <randka ~ADJ:owy
prze-|siąk|-nąć 1008 to soak through, to be steeped (in: INS) =przesiąkać #through|seep|(verb)
szes|-na-|-st|-y 88 sixteenth <szesnaście
parz|-ysty 88 even (of a number) <para ~ADJ:aty #pair|(adjective)
spirytus 3 spirit, pure alcohol
radykal|-izm 3 radicalism <radykalny ~INTL:ista
grzesz|-yć 318 to sin <grzech =zgrzeszyć #|(verb)
węgorz 214 eel
kwitn|-ienie 4 flowering <kwitnąć ~NOM:vn
kamieni|-o-|łom 3 quarry <kamień ~CMP:compound #stone||break
renifer 130 reindeer
węch 89 sense of smell
łatw|-izna 113 something easy, a doddle <łatwy #|(noun)
pis|-ar|-ski 7 writer’s, writing <pisarz ~ADJ:ski
targać 11 to tug, to pull; to lug (informal)
rdza 188 rust
ślep|-ota 21 blindness <ślepy #blind|-ness
z-|garniać 19 to rake together, to gather up; to bag, to grab (informal) <zgarnąć =zgarnąć ~ASP:ipf #together|gather
za-|pukać 60 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 443 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
wy-|czerp|-ywać 308 to exhaust, to use up; (się) to run out, to be used up <wyczerpać =wyczerpać ~ASP:ipf
biopsja 2 biopsy
wy-|gadać 37 to blurt out; (się) to let the cat out of the bag <gadać #out
o-|dzi|-ać 306 to clothe, to dress (formal) =odziewać #around|dress|(verb)
gratka 1 treat, rare find
protekcja 2 favouritism, pulling strings
bez-|czyn|-ność 8 inactivity <bezczynny ~SFX:osc #without|act
Portugal|-czyk 16 Portuguese (a man) <Portugalia ~SFX:inhab
na-|gromadz|-ić 61 to accumulate, to amass; (się) to pile up <gromadzić #a lot
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 86 microwave <fala #tiny|wave
wy-|pyt|-ywać 132 to question (about: o) <wypytać =wypytać ~ASP:ipf
ob-|naż|-ać 19 to bare, to expose; (się) to expose oneself <obnażyć =obnażyć ~ASP:ipf #make|naked|(verb)
po-|ży|-ć 158 to live (for some time) <żyć #a while
skandować 155 to chant (slogans)
kręgle 176 ninepins, bowling
pięcioro 217 five (children, or a mixed group) <pięć
wikariusz 32 curate
liści|-asty 88 deciduous, leafy <liść ~ADJ:aty
lśnić 331 to gleam, sparkle
więz|-adło 115 ligament #tie
dzierżyć 100 to hold, to wield (bookish)
kaptur|-ek 20 small hood; (Czerwony Kapturek) Little Red Riding Hood <kaptur ~DIM:m
balast 85 ballast, dead weight
brylant 9 cut diamond
chylić 682 to bend, to bow (one’s head)
ewangeliz|-acja 2 evangelisation <ewangelia ~INTL:cja
junta 21 junta
struś 603 ostrich
pomadka 1 lipstick
umykać 77 to escape, slip away =umknąć
plankton 3 plankton
rywal|-ka 1 rival (a woman) <rywal ~SFX:fem
majstersztyk 13 masterpiece
proteina 5 protein
termo-|metr 30 thermometer #heat|measure
po-|lep|-sz|-ać 19 to improve; (się) to get better, to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 88 fourteenth <czternaście
z-|de-|legal|-izować 57 to ban, to make illegal <legalny ~VRB:ować #done|un-|legal
kanalia 2 scoundrel
prawiczek 81 virgin (male) (informal)
w-|pak|-ować 276 to stuff in, to cram in; (się) to get oneself (into trouble: w) <pakować #into
litr|-owy 0 one-litre <litr ~ADJ:owy
kolebka 1 cradle
uszczęśliwiać 28 to make happy =uszczęśliwić
pod-|grzać 168 to heat up <grzać =podgrzewać #up
po-|śmiert|-ny 0 posthumous <śmierć ~ADJ:ny #after|death
za-|szyć 102 to sew up; (się) to hide away <szyć =zaszywać #shut
wąs|-ik 17 little moustache <wąs ~DIM:m
spryt 9 cleverness, cunning
wzorc|-owy 0 model, benchmark <wzorzec ~ADJ:owy
lepić 836 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
bij|-atyka 24 brawl <bić #beat|thing
jęczmień 154 barley; stye
bawełni|-any 0 cotton <bawełna #|(adjective)
nie-|jasn|-ość 8 unclear point, ambiguity <jasny ~SFX:osc
kurdyjski 7 Kurdish
analfabeta 92 illiterate person
za-|głęb|-ienie 4 hollow, dip <głęboki #(faded)|deep|(noun)
na-|walić 177 to let people down, to break down (informal); (się) to get drunk (informal) <walić =nawalać #(faded)
kolekcjon|-ować 63 to collect (as a hobby) <kolekcja ~VRB:ować
metabol|-iczny 0 metabolic <metabolizm ~INTL:yczny
na-|skór|-ek 20 epidermis, outer skin <skóra #on|skin|(noun)
dysza 188 nozzle
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
nie-|śmiesz|-ny 0 unfunny <śmieszny ~ADJ:neg
nordycki 7 Nordic
final|-ny 0 final, end (as in end product) <finał ~ADJ:ny
wy-|mow|-ny 6 eloquent, telling <wymowa ~ADJ:ny
marmur|-owy 0 marble <marmur ~ADJ:owy
jordański 7 Jordanian
ormiań|-ski 7 Armenian <Ormianin ~ADJ:ski
chlor 30 chlorine
ubran|-ko 53 child’s clothes <ubranie ~DIM:fn #clothes|little
prze-|nik|-nąć 90 to penetrate, to seep through =przenikać #through|pass|(verb)
ewenement 9 sensation, rare event
przy-|tłocz|-yć 15 to overwhelm, to weigh down <tłoczyć =przytłaczać #onto
u-|la|-ć 168 to pour off (a little); (jak ulał) like a glove (of a fit) <lać #off
islandz|-ki 7 Icelandic <Islandia ~ADJ:ski
transport|-owiec 110 transport plane, transport ship <transport
s-|kazan|-iec 156 convict <skazać ~SFX:agent
kufel 157 beer mug
kanaryjski 7 Canary (Wyspy Kanaryjskie: the Canary Islands)
za-|łoż|-yciel|-ski 7 founding <założyciel ~ADJ:ski
pew|-nik 17 certainty, axiom <pewny ~SFX:nik
prawidłow|-ość 8 regularity; correctness <prawidłowy ~SFX:osc
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
ode-|chciewać 913 (się) to be put off, to lose the wish (odechciewa mi się: I’m losing the wish) <odechcieć =odechcieć ~ASP:ipf
powiedzonko 53 saying, catchphrase <powiedzieć
krystal|-iczny 0 crystalline; crystal-clear <kryształ ~INTL:yczny
cieśla 687 carpenter
szermierka 1 fencing (the sport)
renomow|-any 0 renowned <renoma #|(adjective)
reparacja 2 (reparacje) reparations
projektor 42 projector
romański 7 Romance; Romanesque
etanol 69 ethanol
w-|tajemn|-icz|-yć 15 to let in on (a secret: w) <tajemnica =wtajemniczać #into|||(verb)
grill|-ować 75 to barbecue <grill ~VRB:ować
ciśn|-ieni|-owy 0 pressure <ciśnienie ~ADJ:owy
za-|kłopot|-ać 1211 to embarrass, to disconcert <kłopot #make|trouble|(verb)
w-|cinać 19 to tuck into, to wolf down (informal); to cut into; (się) to butt in (informal) <wciąć =wciąć ~ASP:ipf
kubeł 825 bucket, bin
mieszan|-iec 156 crossbreed <mieszać ~SFX:agent
użalać 28 (się) to feel sorry (for: nad) <żal =użalić
lamus 71 (do lamusa) on the scrapheap
po-|strach 89 terror, scourge (of a place) <strach #(faded)|fear
grzew|-czy 18 heating <grzać #|(adjective)
za-|świat|-y 87 the beyond, the hereafter <świat #behind|world
Merkury 863 Mercury
u-|lep|-szać 11 to improve <ulepszyć =ulepszyć ~ASP:ipf #||keep …ing
mięcz|-ak 481 weakling, softie; mollusc <miękki ~SFX:trait #soft|one who
spychać 38 to push off, push down =zepchnąć
halucynacja 2 hallucination
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
kolektor 42 collector (as in solar collector)
antysemita 92 anti-Semite
winyl 69 vinyl; vinyl record
tyć 1128 to put on weight =przytyć
z-|ban|-ować 10 to ban (a user) (informal) <banować =banować #done
prze-|cen|-a 5 price cut, sale <przecenić #over again
heretyk 16 heretic
goździk 17 carnation; clove (a spice)
sześcienny 0 cubic
produc|-ent|-ka 1 producer (a woman) <producent ~SFX:fem
gin 3 gin
u-|nie-|ruchom|-ić 44 to immobilise <nieruchomy ~VRB:ić #make|not|movable
makabryczny 6 macabre, gruesome
z-|żer|-ać 22 to eat away, to consume <żreć #done|gobble|(verb)
kuriozalny 0 bizarre, absurd
wy-|poc|-ina 5 (wypociny) scribblings, drivel (contemptuous) <pocić #out|sweat|(noun)
owijać 11 to wrap <owinąć =owinąć
lament 9 lament, wailing
przymykać 23 to half-close =przymknąć
permanentny 0 permanent
peryferie 176 outskirts, periphery
u-|chwalać 38 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
spawać 76 to weld =zespawać
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
nie-|mater|-ialny 0 intangible <materialny ~ADJ:neg
ślicznotka 1 pretty girl <śliczny
w-|rzut|-ka 1 cross (in football); late amendment (slipped into a bill) (informal) <wrzucić ~NOM:ek
prze-|gonić 312 to chase away; to outrun <gonić =przeganiać #past
demencja 2 dementia
na-|byw|-czy 18 purchasing (as in purchasing power) <nabywca #||(adjective)
dziad|-ostwo 14 junk, shoddiness (informal) <dziad ~SFX:stwo
pasaż 82 arcade, passage
dyskrecja 2 discretion
za-|pęd 35 (zapędy) ambitions, urges <pęd #(faded)|rush
krypto-|walut|-a 21 cryptocurrency <waluta #hidden|currency
na-|pręż|-enie 4 tension, stress <naprężyć ~NOM:vn
z-|wieść 330 to deceive, mislead <wieść =zwodzić #aside
salwa 5 salvo; burst (of laughter)
mikroskop|-ijny 0 microscopic <mikroskop ~INTL:yjny
analfabet|-yzm 3 illiteracy <analfabeta ~INTL:ista
drzwi|-owy 0 door <drzwi ~ADJ:owy
grzyw|-ka 1 fringe, bangs <grzywa ~DIM:fn
kusza 26 crossbow
kołys|-anka 1 lullaby <kołysać ~NOM:ek
apostazja 2 apostasy
roz-|śmiesz|-ać 28 to make laugh <rozśmieszyć =rozśmieszyć ~ASP:ipf #||keep …ing
nie-|wyraź|-ny 0 unclear, blurred; off-colour <wyraźny ~ADJ:neg
przy-|swo|-ić 146 to absorb, master <swój =przyswajać ~VRB:ić #to
zgładzić 61 to put to death, to slay
roz-|pieszczać 38 to spoil, to pamper <rozpieścić =rozpieścić ~ASP:ipf
z-|nie-|kształc|-ić 74 to distort, to deform <kształt =zniekształcać #make|not|shape|(verb)
gon|-iec 522 messenger; bishop (in chess) <gonić ~SFX:agent
za-|dłuż|-yć 15 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
wy-|bor|-ny 6 delicious, excellent (old-fashioned) <wybrać ~ADJ:ny
bez-|precedens|-owy 0 unprecedented <precedens ~ADJ:owy #without|precedent
szarża 26 charge (of cavalry); rank
Rom|-ka 1 Roma woman <Rom ~SFX:fem
wypasiony 31 flashy, fancy (informal); fattened
rozum|-ny 6 rational, sensible <rozum ~ADJ:ny
za-|moc|-ować 10 to fix, to mount <mocować =mocować #done
obrywać 28 to tear off; to get hit (informal) =oberwać
od-|ciąż|-yć 15 to relieve, to take a load off =odciążać #off|weight|(verb)
populist|-yczny 0 populist <populista ~INTL:yczny
nie-|wy-|pał 48 unexploded shell; flop, dud <wypalić #not|off|fire
anonim 3 anonymous letter
progres 3 progress
o-|krzyk|-nąć 269 to hail, to proclaim (as: INS) <krzyknąć #all around
mont|-er 25 fitter, installer <montować #|one who
lukrecja 2 liquorice
sol|-ić 1060 to salt <sól =posolić #|(verb)
z-|mił|-ować 91 (się) to have mercy (on: nad) <miłować #done
koszykar|-ski 7 basketball <koszykarz ~ADJ:ski
twardz|-iel 84 tough guy <twardy #hard|one who is …
w-|łaz 3 hatch, manhole <włazić ~NOM:zero
pleśń 125 mould, mildew
o-|patent|-ować 10 to patent <patent ~VRB:ować #(faded)
jarzmo 14 yoke
hut|-nik 16 steelworker <huta ~SFX:nik
u-|myśl|-ny 6 deliberate, intentional <umysł ~ADJ:ny
kiwać 116 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 46 to paralyse =sparaliżować
triumf|-ować 133 to triumph <triumf =zatriumfować ~VRB:ować
such|-ar 42 rusk; corny joke (informal) <suchy #dry|thing
szpara 27 crack, gap, slot
kamerz|-ysta 36 cameraman <kamera ~INTL:ista
info|lini|-a 2 helpline <linia ~CMP:compound #information|line
u-|pewn|-iać 23 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf #||keep …ing
smoła 357 tar, pitch
od-|rywać 11 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 362 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
audiencja 2 audience (with the Pope, a king)
nikiel 893 nickel
płod|-ny 6 fertile; prolific <płód ~ADJ:ny
o-|mdl|-eć 165 to faint #(faded)|faint|(verb)
wy-|ryć 102 to engrave, carve <ryć #out
łzaw|-ić 508 to water (of eyes) <łza #|(verb)
bandzior 118 thug (informal) <bandyta
bilard 473 billiards, pool
za-|walcz|-yć 73 to fight (for: o) <walczyć #starting
o-|próżn|-ić 41 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|zazdrośc|-ić 586 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
korozja 2 corrosion
drgnąć 70 to twitch, flinch =drgać
za-|ręcz|-yn|-owy 0 engagement <zaręczyny ~ADJ:owy
u-|gra|-ć 97 to win, to gain (by playing) <grać #managing it
paradygmat 9 paradigm
wyjawiać 23 to reveal, disclose =wyjawić
wafel 1148 wafer, waffle
chmur|-ka 1 little cloud <chmura ~DIM:fn
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
jedn|-o-|rod|-ny 0 uniform, homogeneous ~CMP:compound #one||kind
konopie 221 hemp, cannabis
w-|szczepić 44 to implant; to instil <szczepić =wszczepiać #into|graft
anty-|terror|-yst|-yczny 0 anti-terrorist <terrorystyczny ~INTL:yczny #against|terror|-ist|-ic
stolec 265 stool, faeces (medical)
szabat 9 Sabbath
chlor|-ek 29 chloride <chlor #chlorine|-ide
foli|-owy 0 plastic (of a bag), foil <folia ~ADJ:owy
u-|szczeln|-ić 41 to seal, to make tight <szczelny =uszczelniać ~VRB:ić #make
u-|syp|-iać 11 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
sylwestr|-owy 0 New Year’s Eve <sylwester ~ADJ:owy #New Year’s Eve
przeciw-|wskaza|-nie 4 contraindication, reason against #against|point to|(noun)
biwak 13 camping, camp
od-|chudz|-ać 62 to slim down; (się) to be on a diet, to try to lose weight <odchudzić =odchudzić ~ASP:ipf #||keep …ing
nawigat|-or 25 navigator <nawigacja #|one who
plaster|-ek 20 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 1 cook (a woman) <kucharz ~SFX:fem
Sudety 87 the Sudetes (mountains in the south-west)
zawijać 38 to wrap up; to roll up (one’s sleeves) =zawinąć
za-|rysować 10 to scratch; to outline; (się) to emerge, to take shape <rysować =zarysowywać #over
konserwatyzm 3 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
uprzeć 266 (się) to dig one’s heels in, insist =upierać
dwudziest|-o-|leci|-e 79 twenty years; twentieth anniversary <rok ~CMP:compound #twentieth||year
kenij|-ski 7 Kenyan <Kenia ~ADJ:ski
nie-|wdzięcz|-ny 0 ungrateful; thankless <wdzięczny ~ADJ:neg
łgać 850 to lie, to tell lies
dymać 76 to screw, to have sex with (vulgar); to hurry, to leg it (informal)
nachalny 6 pushy
o-|świetl|-ać 11 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf #||keep …ing
prze-|do-|stawać 362 (się) to get through =przedostać #through|as far as|stand
tulić 1125 to cuddle =przytulić
cen|-nik 17 price list <cena ~SFX:nik
s-|chłodz|-ić 61 to chill, cool <chłodzić =schładzać #down
strzyc 1077 to cut (hair), to shear, to mow; (się) to have one’s hair cut =ostrzyc
przed-|rami|-ę 252 forearm <ramię #before|arm
wisien|-ka 1 little cherry <wiśnia ~DIM:fn
roz-|rywać 11 to tear apart <rozerwać =rozerwać ~ASP:ipf
nekrolog 13 death notice, obituary
diagnoz|-ować 12 to diagnose <diagnoza =zdiagnozować ~VRB:ować
perkus|-yjny 0 percussion, drum <perkusja ~INTL:yjny
za-|kląć 445 to swear; to cast a spell on <kląć =kląć ~ASP:pf
imitować 12 to imitate
po-|ręcz 96 handrail, banister <ręka #along|hand
genealogiczny 0 genealogical (drzewo genealogiczne: family tree)
teoret|-yk 16 theorist <teoria #|one who
za-|znaj|-om|-ić 44 to acquaint (with: z); (się) to familiarise oneself (with: z) <znajomy =zaznajamiać ~VRB:ić #make
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
okoń 304 perch (a fish)
tafla 255 sheet (of glass, water, ice)
woj|-ować 46 to wage war <woj ~VRB:ować
u-|osob|-ienie 4 embodiment, personification <osoba #make|person|(noun)
nie-|ziem|-ski 7 out of this world, unearthly <ziemski ~ADJ:neg
wędkarstwo 14 fishing, angling
świetl|-ik 52 firefly, glow-worm <światło ~DIM:m #light
nie-|u-|myśl|-ny 0 unintentional <umyślny ~ADJ:neg
wiolonczela 86 cello
dzięk|czyn|-ienie 4 thanksgiving ~CMP:compound #thanks|do
gorset 9 corset
cygań|-ski 7 Gypsy <Cygan ~ADJ:ski
kangur 130 kangaroo
roz-|śmiesz|-yć 73 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
trzask 13 crack, bang
wtor|-k|-owy 0 Tuesday <wtorek ~ADJ:owy
po-|płakać 582 to cry for a while; (się) to burst into tears <płakać
depesza 26 dispatch, telegram
kromka 1 slice (of bread)
monetarny 0 monetary
osiem|-na-|-st|-y 88 eighteenth <osiemnaście
let|-n|-isk|-owy 0 holiday, summer (house) <letnisko ~ADJ:owy
wy-|pierdolić 177 to throw out, to kick out (vulgar); (się) to fall over (vulgar) <pierdolić =wypierdalać #out
przy-|siad 35 squat (an exercise) <przysiąść ~NOM:zero #a little|sit down
zbieżny 0 convergent, coinciding
wy-|żyw|-ić 180 to feed, to provide food for <żywić =żywić ~ASP:pf
pra-|dawny 0 ancient, primeval <dawny
dezodorant 9 deodorant
buddysta 36 Buddhist
s-|płodz|-ić 576 to father, to beget <płód #done||(verb)
za-|rosnąć 457 to become overgrown <rosnąć =zarastać #over
zbyć 241 to brush off; to sell off =zbywać
ropucha 131 toad
wy-|rozumia|-ł|-ość 8 understanding, forbearance <wyrozumiały ~SFX:osc
amulet 9 amulet, charm
il|-o-|raz 778 quotient (iloraz inteligencji: IQ) <ile ~CMP:compound #how many||times
żyzny 594 fertile
ćwiart|-ka 1 quarter <ćwierć ~DIM:fn
za-|śmiać 227 (się) to laugh, to give a laugh <śmiać =śmiać #starting
uf|-n|-ość 8 trust, confidence <ufny ~SFX:osc
garb 319 hump
pęcz|-ek 20 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 23 to glance, to peek =zerknąć
trój|kąt|-ny 0 triangular <trójkąt ~ADJ:ny
ruletka 1 roulette
Irań|-czyk 16 Iranian <Iran ~SFX:inhab
amnestia 2 amnesty
moździerz 54 mortar
prze-|milczeć 1005 to pass over in silence, to keep quiet about <milczeć =przemilczać #over
nagana 5 reprimand
poza|ziem|-ski 7 extraterrestrial <ziemski ~NPFX:place #beyond|earth|(adjective)
wy-|zwać 160 to challenge; to call names, to insult <zwać =wyzywać #out
z-|głęb|-ić 245 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
zegar|-owy 0 clock (tower) <zegar ~ADJ:owy
zorza 1259 (zorza polarna) northern lights; glow of dawn
z-|lecieć 439 to fall down (informal); to fly by (of time, informal); (się) to come flocking <lecieć #down
u-|życzyć 15 to lend, to let use (somebody something: DAT GEN) <życzyć =użyczać #(faded)
rżnąć 1036 to saw, to cut; (vulgar) to screw
symfon|-iczny 0 symphony, symphonic <symfonia ~INTL:yczny
detektyw|-istyczny 0 detective (novel, agency) <detektyw ~INTL:yczny #detective|-istic
zalążek 20 germ, beginnings (of an idea)
po-|gub|-ić 187 to lose (one after another); (się) to lose the thread, to get confused <gubić #one by one
syberyj|-ski 7 Siberian <Syberia ~ADJ:ski
aspiryna 5 aspirin
finisz 82 finish (of a race)
za-|płod|-n|-ić 41 to fertilise, to impregnate <płodny =zapładniać ~VRB:ić #make
współ-|zawodni|-ctwo 14 rivalry, competition <zawodnik ~SFX:stwo #together|competitor
wosk|-owy 0 wax <wosk ~ADJ:owy
asystować 46 to assist
przy-|droż|-ny 0 roadside <droga ~ADJ:ny #close by
wy-|niszczyć 15 to devastate, to waste <niszczyć =wyniszczać
lekko-|atlet|-yka 24 athletics <atletyka ~INTL:yka #light|athlete
knajp|-ka 1 little pub, bistro <knajpa ~DIM:fn
re-|aktyw|-ować 75 to reactivate, to revive #again|active
pazur|-ek 20 (little) claw <pazur ~DIM:m
wy-|pluć 102 to spit out <pluć =wypluwać #out
lal|-eczka 1 little doll <lalka ~DIM:fn
sprzężenie 4 coupling; (sprzężenie zwrotne) feedback
z-|wycz|-aj|-owy 0 customary <zwyczaj ~ADJ:owy
nie-|do-|sta|-tecz|-ny 0 insufficient; fail (the lowest school mark) <dostateczny ~ADJ:neg
dermato|-log 164 dermatologist ~INTL:yka #skin|-logist
mors 68 walrus; winter bather
rent|-own|-ość 8 profitability <rentowny ~SFX:osc #yield|of …
mocz|-yć 388 to wet, soak <mokry =zmoczyć ~VRB:ić
do-|trwać 97 to last, to hold out (until: do) <trwać #to the end
za-|krzyw|-ić 44 to bend, to curve <krzywy =zakrzywiać ~VRB:ić #make
pony 979 pony
facebookowy 0 Facebook (as in Facebook page)
obu|stron|-ny 0 two-sided, on both sides; mutual <strona ~CMP:compound #both|side
za-|inaugurować 57 to inaugurate, to open <inaugurować =inaugurować #done
po-|zywać 38 to sue, to take to court <pozwać =pozwać ~ASP:ipf
wytrawny 6 dry (of wine); seasoned, expert
fiolet 9 purple, violet
skrobia 39 starch
wybredny 6 fussy, picky
po-|drapać 136 to scratch <drapać =drapać ~ASP:pf
u-|króc|-ić 384 to curb, to put a stop to <krótki ~VRB:ić #make
kołys|-ka 1 cradle <kołysać ~NOM:ek
zagadk|-owy 0 puzzling, enigmatic <zagadka ~ADJ:owy
po-|mord|-ować 57 to murder (many people) <mordować #one by one
katolicz|-ka 1 Catholic (a woman) <katolik ~SFX:fem
rom|-ski 7 Roma, of the Roma <Rom ~ADJ:ski
ban|-ować 63 to ban (a user) (informal) <ban =zbanować ~VRB:ować
nor|-ka 1 burrow; mink <nora ~DIM:fn
profil|-ować 75 to profile, to shape <profil ~VRB:ować
u-|moc|-ować 10 to fix, to fasten <mocować #done
biust|-o-|nosz 54 bra <nosić ~CMP:compound #bust||carry
praktyk|-ant 34 trainee, intern <praktyka #practice|one who
dzwon|-ecz|-ek 20 little bell <dzwonek ~DIM:m
po-|rąbać 200 to chop up <rąbać =rąbać #to pieces
kost|-nica 26 mortuary <kość #|thing
produkt|-ywny 6 productive <produkt ~INTL:alny
kierunk|-o-|wskaz 3 indicator (on a car); signpost <wskazać ~CMP:compound #direction||point
trojański 7 Trojan
estrada 33 stage, platform
przeskakiwać 270 to jump over; to skip =przeskoczyć
za-|wyż|-yć 15 to overstate, to set too high =zawyżać #too much|high|(verb)
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
prze-|chylić 56 to tilt; (się) to lean over, to tilt <chylić =przechylać #over
wy-|nagradzać 11 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 80 (się) to have a nap <drzemać =drzemać
sanitariusz|-ka 1 nurse, medical orderly (a woman) <sanitariusz ~SFX:fem
burz|-owy 0 storm, stormy <burza ~ADJ:owy
gastronomia 2 catering, the restaurant trade
do-|pełn|-iać 11 to complete, to top up; to fulfil (GEN) (formal) <dopełnić =dopełnić ~ASP:ipf #||keep …ing
delikatn|-ość 8 delicacy, gentleness <delikatny ~SFX:osc
pijawka 1 leech <pić
dziąsło 298 gum (in the mouth)
przymknąć 90 to half-close; (się) to shut up (slang) =przymykać
login 3 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 215 block of wood, log
za-|troszcz|-yć 73 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
geologia 2 geology
wz-|magać 19 to intensify, to heighten; (się) to grow stronger (of wind) <wzmóc =wzmóc ~ASP:ipf
kawior 30 caviar
po-|działać 60 to work, to have an effect (on: na) <działać #done
wy-|pchać 37 to stuff, to fill <pchać #(faded)
z-|bieg|-ły 50 runaway, escaped <zbiec #off|run|…-ed
migowy 0 sign (as in sign language)
bransoleta 21 bracelet (large), bangle
dyplomowany 0 qualified, certified <dyplom
Włosz|-ka 1 Italian (woman) <Włoch ~SFX:fem
nie-|zastąpi|-ony 31 irreplaceable <zastąpić ~ADJ:neg #not|replace|…-ed
prze-|obraz|-ić 159 to transform; (się) to change (into: w) <obraz =przeobrażać #over again||(verb)
przysiąc 583 to swear, to vow =przysięgać
wypaczyć 15 to warp, distort =wypaczać
graf 3 graph
obywatel|-ka 1 citizen (a woman) <obywatel ~SFX:fem
prze-|dziwny 6 most strange <dziwny #very
kustosz 32 curator
przed-|łoż|-yć 440 to submit, to present (formal) =przedkładać #in front|lay|(verb)
kopn|-iak 324 kick <kopnąć #|thing
zdumi|-ony 31 astonished, amazed <zdumieć ~PART:ny
sam|-o-|lot|-owy 0 plane, air <samolot ~ADJ:owy
rak|-owy 0 cancer; crayfish <rak ~ADJ:owy
represjon|-ować 75 to persecute <represja ~VRB:ować
busz 72 the bush
ekstaza 5 ecstasy
prze-|sad|-ny 0 exaggerated, excessive <przesada ~ADJ:ny #too much|plant|of …
z-|węż|-enie 4 narrowing <zwęzić ~NOM:vn #make
błahy 655 trivial
migotać 868 to flicker, twinkle
za-|burz|-ać 19 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf #||keep …ing
sanki 138 sledge, sled
nie-|dola 885 misery, hard lot (literary) #not|lot
u-|rzec 1143 to enchant, to captivate <rzec =urzekać #(faded)
roz-|budow|-ywać 94 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
fucha 131 job on the side (informal)
na-|baw|-ić 143 (się) to catch, to develop (an illness: GEN) <bawić #(faded)|(faded)|(verb)
kaloryfer 42 radiator
kwit 9 receipt, slip
wy-|patr|-ywać 174 to look out (for: GEN) <wypatrzyć =wypatrzyć ~ASP:ipf
wy-|praszać 77 to ask (somebody) to leave; (wypraszam sobie!) I won’t have that! <wyprosić =wyprosić ~ASP:ipf
pod-|koszul|-ek 20 vest, T-shirt <koszula ~DIM:m #under|shirt
połać 579 stretch (of land)
szympans 68 chimpanzee
za-|awans|-ować 10 to advance, to take further <awansować #done
żaluzja 2 blind (on a window)
za-|ręcz|-ony 31 engaged (to be married) <zaręczyć ~PART:ny #for keeps|hand
przyśpieszać 19 to speed up (also przyspieszać) =przyśpieszyć
z-|drobn|-ienie 4 diminutive, pet form <drobny #make|small|(noun)
z-|neutral|-izować 10 to neutralise <neutralny ~VRB:ować #make|neutral
grabić 760 to rake; to plunder
na-|wilż|-ać 199 to moisturise, to humidify <nawilżyć =nawilżyć ~ASP:ipf #full|moist|(verb)
bagatelizować 63 to play down =zbagatelizować
po-|rosnąć 361 to grow over, to become overgrown (with: INS) <rosnąć =porastać #all over
ekstrakt 9 extract
przed-|mow|-a 120 preface <mowa #before|speech
dywan|-ik 17 rug, mat; carpet (where one is told off) <dywan #carpet|little
kur|-nik 17 henhouse <kura ~SFX:nik
dokład|-ka 1 second helping <dokładać ~NOM:ek
kondensator 42 capacitor
pegaz 68 winged horse
w-|cią|-ć 1153 to cut into; (się) to butt in (informal) <ciąć =wcinać #into
na-|głośn|-ić 41 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
habilitowany 0 (doktor habilitowany) with the habilitation, the degree above a doctorate
abstynencja 2 abstinence (from alcohol)
przy-|czepiać 11 to attach, to fasten; (się) to stick, to cling (to: do); to pick on (do) (informal) <przyczepić =przyczepić ~ASP:ipf
bur|-ek 119 mutt, farm dog (informal) <bury #|thing
z-|liczyć 15 to count (up) <liczyć #together
rab|-uś 596 robber <rabować #rob|one who
u-|waż|-ny 6 attentive, careful <uwaga ~ADJ:ny
obrzeza|-nie 4 circumcision <obrzezać ~NOM:vn
na-|głaśn|-iać 11 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf #||keep …ing
po-|pierdolić 177 to mix up (vulgar) <pierdolić #(faded)
tele-|widz 111 viewer (of television) <widz #television|viewer
z-|łowić 190 to catch (a fish) <łowić =łowić #done
za-|łagodz|-ić 1216 to ease, to smooth over <łagodzić #over
żuchwa 5 lower jaw
po-|parz|-enie 4 burn, scald <poparzyć ~NOM:vn
melancholia 2 melancholy
gnębić 753 to oppress, to bully; to trouble
z-|obraz|-ować 10 to illustrate, show <obrazować =obrazować #done
od-|cisnąć 186 to leave (a print, a mark); to press out <cisnąć =odciskać #off
za-|pchać 37 to clog, to stuff <pchać =zapychać #full
ekscyt|-acja 2 excitement <ekscytować ~INTL:cja
za-|ręcz|-yć 15 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
jamnik 52 dachshund
baczyć 318 to mind, to be careful (of: na) (formal)
paster|-ski 7 shepherd’s; pastoral <pasterz ~ADJ:ski
karton|-owy 0 cardboard <karton ~ADJ:owy
sztućce 262 cutlery
na-|jem|-ca 47 tenant <nająć ~SFX:agent
drogeria 2 chemist’s (for cosmetics and household goods)
recytować 12 to recite =wyrecytować
nadziewać 38 to stuff, fill =nadziać
minister|-ialny 0 ministerial <minister ~INTL:alny
reinkarnacja 2 reincarnation
pod-|skak|-iwać 270 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wegetar|-iański 7 vegetarian <wegetarianin ~ADJ:ski
sześci|-an 3 cube <sześć #six|thing
par|-o-|wóz 198 steam engine <wóz ~CMP:compound #steam||carriage
zapierać 78 to take (one’s breath) away; to brace =zaprzeć
nie-|moż|-liw|-ość 8 impossibility <niemożliwy ~SFX:osc
próżny 6 vain; empty
selektywny 0 selective
haft 9 embroidery
wy-|pożyczać 38 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
za-|krw|-aw|-ić 187 to stain with blood <krwawić #all over
zaniknąć 1218 to fade away, disappear =zanikać
gorliwy 43 eager, zealous
kalina 5 guelder rose
od-|wiert 9 borehole <wiercić #(faded)|drill
urbanizacja 2 urbanisation
wiosło 298 oar, paddle
tratwa 5 raft
stoper 42 stopwatch
rozjaśniać 19 to brighten, lighten; (się) to brighten up, to clear =rozjaśnić
prosperować 151 to prosper, to do well
owsi|-any 0 oat <owies #|(adjective)
trzaskać 19 to bang, to slam; to crack =trzasnąć
ilustr|-ator 25 illustrator <ilustrować #|one who
hokej|-owy 0 ice-hockey <hokej ~ADJ:owy
pra-|wybor|-y 87 primaries, primary election <wybory #first|election
zęb|-aty 59 toothed; cog (wheel) <ząb ~ADJ:aty
próchnica 26 tooth decay
klon|-owy 0 maple <klon ~ADJ:owy
z-|mielić 56 to grind, to mince <mielić =mielić ~ASP:pf
wy-|łowić 190 to fish out <łowić =wyławiać #out
o-|lśnić 41 to dazzle; (olśniło mnie) it dawned on me <lśnić =olśniewać #(faded)
u-|tlen|-iać 11 to oxidise; to bleach (hair) <utlenić =utlenić ~ASP:ipf #||keep …ing
stron|-ić 1075 to shun, to avoid (od) <strona #|(verb)
ś-|ciemn|-iać 28 to fib, make things up (informal); to darken; (się) to get dark <ściemnić =ściemnić ~ASP:ipf #||keep …ing
Chin|-ka 1 Chinese (woman) <Chińczyk ~SFX:fem
roz-|budzić 61 to wake up fully; to arouse, to stir <budzić =rozbudzać #starting
wyrządzać 11 to do, cause (harm, damage) =wyrządzić
seks|-istow|-ski 7 sexist <seksista ~ADJ:ski
przy-|swaj|-ać 38 to absorb, master <przyswoić =przyswoić ~ASP:ipf #||keep …ing
licencjonowany 0 licensed <licencja
za-|truwać 11 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
pod-|wykonaw|-ca 47 subcontractor <wykonawca #under
włoch|-aty 59 hairy, shaggy <włos ~ADJ:aty
po-|stron|-ny 0 outside (osoba postronna: outsider) <strona ~ADJ:ny #(faded)
przy-|pal|-ić 56 to burn, singe; (się) to get burnt (of food) <palić =przypalać #a little
czyhać 62 to lurk, to lie in wait (for: na)
u-|twierdzić 61 to confirm, to strengthen (in a belief: w) <twierdzić =utwierdzać #(faded)|make firm
jeźdz|-iec|-ki 7 riding, equestrian <jeździec ~ADJ:ski
pod-|żeg|-ać 28 to incite (to: do) #under|burn|(verb)
cudz|-o-|łó|-stwo 14 adultery <łoże ~SFX:stwo #another’s||bed
młyn|-ek 20 grinder (for coffee, pepper) <młyn ~DIM:m
rabować 12 to rob, plunder =obrabować
kij|-ek 20 small stick; ski pole <kij ~DIM:m
za-|drapa|-nie 4 scratch <zadrapać ~NOM:vn
grz|-anka 1 piece of toast; crouton <grzać ~NOM:ek
za-|ta|-ić 626 to conceal, to withhold =zatajać #(faded)|secret|(verb)
uposażenie 4 salary (formal)
po-|szlak|-a 24 piece of circumstantial evidence <szlak #(faded)|trail
secesja 2 Art Nouveau; secession
po-|łapać 189 to catch (one after another); (się) to get the hang (of: w), to work it out <łapać #one by one
po-|skutk|-ować 67 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 32 bricklayer <mur ~SFX:arz
maśl|-any 0 butter <masło #|(adjective)
brodawka 1 wart; nipple
Azjat|-ka 1 Asian (woman) <Azjata ~SFX:fem
portki 138 trousers (informal)
biel|-ik 52 white-tailed eagle <biały #|thing
glini|-any 0 clay, earthenware <glina #|(adjective)
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
brydż 209 bridge (the card game)
balustrada 33 railing, banister
stalker 25 stalker
barok 13 the Baroque
salsa 5 salsa
obrus 282 tablecloth
konać 19 to be dying (bookish) =skonać
nie-|u-|lecz|-alny 0 incurable <uleczyć ~ADJ:neg #not|done|cure|-able
z-|gnieść 609 to crush <gnieść =gnieść #done
ze-|drzeć 600 to tear off; to fleece <drzeć =zdzierać #off
autoryzować 463 to authorise
po-|rzecz|-ka 1 currant (red or black) <rzeka #along|river|thing
konduktor 25 ticket inspector, train guard
o-|lśniewać 78 to dazzle <olśnić =olśnić ~ASP:ipf
u-|rw|-isko 66 cliff, precipice <urwać ~SFX:isko
do-|lecieć 194 to get there (by air); to reach (of a sound, a ball) <lecieć =dolatywać #as far as
przy-|siąść 441 to sit down (for a moment); (się) to come and sit (with somebody: do) <siąść =przysiadać #close
mauzoleum 65 mausoleum
obiad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
ganiać 23 to run about; to chase <gonić
po-|ży|-cie 45 married life, living together (formal) <żyć ~NOM:vn
po-|być 434 to be, to stay (for a while) <być #a while
kipieć 528 to boil over; to seethe =wykipieć
czub 71 crest, tuft
korespondenc|-yjny 0 correspondence, postal <korespondencja ~INTL:yjny
po-|smarować 10 to spread, smear <smarować =smarować #all over
zdruzgotać 1238 to shatter, to crush
piecząt|-ka 1 rubber stamp, stamp <pieczęć ~DIM:fn
roz-|siewać 11 to scatter, to spread <rozsiać =rozsiać ~ASP:ipf
amnezja 2 amnesia
pod-|bród|-ek 20 chin <broda ~NPFX:place #under|chin|(noun)
nie-|drogi 220 inexpensive <drogi ~ADJ:neg
syn|-owa 152 daughter-in-law <syn #|(noun)
leś|-niczy 417 forester <las #|(adjective)
grzeczn|-ość 8 politeness; favour <grzeczny ~SFX:osc
zanurzać 11 to dip, immerse; (się) to dive, to go under =zanurzyć
skarb|-onka 1 piggy bank, money box <skarb #treasure|thing
likier 30 liqueur
scyzoryk 17 penknife
wąchać 23 to smell, sniff =powąchać
ryć 240 to dig, to root; to carve
puenta 21 punchline
Majorka 171 Majorca
akwarela 86 watercolour
ś-|cisnąć 186 to squeeze <cisnąć =ściskać #together
żelaz|-ko 53 iron (for clothes) <żelazo ~DIM:fn
klękać 23 to kneel down =klęknąć
bimber 322 moonshine
po-|wit|-alny 0 welcoming, welcome <powitać ~INTL:alny
wy-|staw|-owy 0 exhibition, display <wystawa ~ADJ:owy
robot|-yka 24 robotics <robot ~INTL:yka
o-|czern|-iać 11 to slander, to blacken (somebody’s name) <oczernić =oczernić ~ASP:ipf #||keep …ing
dyktando 261 dictation <dyktować
o-|włos|-ienie 4 body hair <włos #all over|hair|(noun)
do-|ręcz|-yć 15 to deliver, hand over <ręka =doręczać #to someone||(verb)
od-|lat|-ywać 260 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
kemping 13 campsite
czterdziest|-ka 1 forty; fortieth birthday <czterdzieści #forty|thing
po-|składać 37 to put together, to fold (one after another) <składać #one by one
jałmużna 5 alms
bryza 5 breeze
na-|kreślić 56 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 577 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
ode-|chcieć 912 (się) to be put off, to lose the wish (odechciało mi się: I don’t feel like it any more) <chcieć =odechciewać #un-
s-|puchnąć 346 to swell up <puchnąć =puchnąć ~ASP:pf
szparag 17 asparagus (mostly plural)
instruk|-tor|-ka 1 instructor (a woman) <instruktor ~SFX:fem
po-|częstować 57 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
felieton|-ista 36 columnist <felieton ~INTL:ista
lukier 846 icing
karci|-any 0 card (games) <karta #|(adjective)
implikacja 2 implication
po-|zamykać 129 to close (one after another), lock up <zamykać #one by one
za-|życzyć 73 (zażyczyć sobie) to ask for, to demand (GEN) <życzyć #(faded)
chytry 287 sly, cunning; greedy (informal)
u-|grunt|-ować 10 to consolidate, to put on a firm footing <grunt ~VRB:ować #make
popularn|-o-|nauk|-owy 0 popular science <naukowy ~CMP:compound #popular||science
mim 58 mime artist
za-|siedl|-ić 225 to populate, to settle =zasiedlać #full|settle|(verb)
nikotyna 5 nicotine
kardiologia 2 cardiology
nieprzerwany 0 uninterrupted <przerwać
wybawić 44 to save, to deliver (from: od) =wybawiać
s-|koryg|-ować 10 to correct <korygować =korygować ~ASP:pf
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
przy-|mrużyć 15 to half-close, to narrow (one’s eyes) <mrużyć #a little
głęb|-in|-owy 0 deep-sea <głębina ~ADJ:owy
zioł|-owy 0 herbal <zioło ~ADJ:owy
socjal 69 welfare, benefits (informal) <socjalny
wabić 185 to lure; (się) to be called (of a dog) =zwabić
kontur 30 outline
telegram 3 telegram
kul|-isty 88 spherical <kula ~ADJ:aty #ball|like a …
pre-|histor|-yczny 0 prehistoric <historyczny ~INTL:yczny #before|history
roz-|rost 85 growth, expansion <rosnąć ~NOM:zero
szyb|-owiec 110 glider <szybować
sod|-owy 0 soda (woda sodowa: soda water) <soda ~ADJ:owy
na-|cierać 19 to rub (with: INS); to attack (na) <natrzeć =natrzeć ~ASP:ipf
bez-|dziet|-ny 0 childless <dziecko ~ADJ:ny #without|child
pełzać 19 to crawl, to creep
od-|kryw|-czy 18 revealing, innovative <odkryć #||(adjective)
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 281 to make dirty, soil; (się) to get dirty <brudny =pobrudzić ~VRB:ić
wy-|gad|-ywać 121 to talk (nonsense), to say (all sorts of things) <gadać ~ASP:ipf #out
prze-|pychać 38 to push through; to unblock (a pipe); (się) to push one’s way through, to jostle <przepchnąć =przepchnąć ~ASP:ipf
backup 3 backup
kontuzjow|-any 0 injured (in sport) <kontuzja #|(adjective)
po-|tłuc 443 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 147 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
prelegent 34 speaker (who gives a talk)
konstelacja 2 constellation
po-|mnożyć 440 to multiply <mnożyć =mnożyć #done
pragmatyczny 0 pragmatic
nie-|u-|strasz|-ony 31 fearless, undaunted <straszyć ~PART:ny #not|(faded)|frighten
włócz|-ęga 1179 tramp, vagabond <włóczyć #roam|one who
s-|chronić 242 (się) to take shelter, to take refuge <chronić =chronić #done
o-|glądnąć 70 to watch, to have a look at (regional) <oglądać =oglądać
wy-|tatuować 57 to tattoo; (się) to get a tattoo <tatuować =tatuować ~ASP:pf
po-|szczyc|-ić 224 (się) to pride oneself (on: INS) <szczycić #done
prze-|rąbać 200 to chop through; (mieć przerąbane) to be in trouble (informal) <rąbać #through
krzem|-owy 0 silicon (Dolina Krzemowa: Silicon Valley) <krzem ~ADJ:owy
licz|-eb|-ny 6 numerical <liczba ~ADJ:ny
u-|śmierc|-ić 74 to kill, to put to death <śmierć =uśmiercać #make||(verb)
za-|adoptować 10 to adopt (a child) <adoptować =adoptować #done
do-|głęb|-ny 6 thorough, in-depth ~ADJ:ny #as far as|deep|of …
akordeon 3 accordion
kuleć 827 to limp
zwoływać 94 to call together, convene =zwołać
owies 940 oats
za-|miatać 23 to sweep <zamieść =zamieść ~ASP:ipf
uniform 3 uniform
osuszać 11 to dry; to drain =osuszyć
kabaret|-owy 0 cabaret, comedy <kabaret ~ADJ:owy
technolog 164 technologist <technologia
roz-|rusz|-nik 17 pacemaker; starter (of an engine) <rozruszać ~SFX:nik
pośrednicz|-yć 142 to mediate, to act as a go-between <pośrednik #|(verb)
równ|-o-|czes|-ny 162 simultaneous <czas ~CMP:compound #equal||time
sroka 24 magpie
wychylać 23 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylić
wazelina 5 petroleum jelly, Vaseline
położni|-ctwo 14 obstetrics <położna ~SFX:stwo
ganek 29 porch
nie-|wiad|-omy 0 unknown <wiadomy ~ADJ:neg
newsletter 42 newsletter
w-|lecieć 194 to fly in <lecieć =wlatywać #in
Mongolia 40 Mongolia
balansować 46 to balance
wy-|sychać 19 to dry up, to dry out <wyschnąć =wyschnąć ~ASP:ipf
reform|-ator 25 reformer <reforma #|one who
nie-|smak 13 distaste, bad taste <smak ~ADJ:neg
wy-|sport|-ow|-any 0 athletic, fit <sport #(faded)|sport||…-ed
rozprawiać 307 to hold forth, to talk at length (about: o); (się) to deal, to settle accounts (with: z) <rozprawić =rozprawić
wanilia 2 vanilla
w-|top|-a 5 blunder, flop (slang) <wtopić ~NOM:zero
za-|lat|-ywać 1213 to whiff, to smell (of: INS) (informal) <lecieć #(faded)|fly
za-|żegn|-ać 37 to avert, to head off (a crisis) <żegnać #(faded)
za-|patrzyć 15 (się) to be lost in looking (at: w); to follow the example (of: na) <patrzyć #lost in it
po-|ręcz|-yć 112 to vouch (for: za) <ręczyć =ręczyć #done
pieczeń 125 roast, roast meat <piec
absorbować 12 to absorb =zaabsorbować
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
regał 48 shelving unit, bookcase
gąs|-ka 1 little goose; silly girl <gęś ~DIM:fn
bagaż|-owy 0 luggage; (as a noun) porter <bagaż ~ADJ:owy
sracz|-ka 1 the runs (vulgar) <srać ~NOM:ek
u-|przedz|-ony 31 prejudiced; warned <uprzedzić ~PART:ny
dydaktyka 24 teaching methods, didactics
za-|aprob|-ować 10 to approve <aprobować =aprobować #done|approval|(verb)
obelisk 13 obelisk
wspin|-acz 32 climber <wspinać ~SFX:agent
s-|kuć 102 to chain, to handcuff; to chip off <kuć =skuwać #together
ekwipunek 29 gear, equipment
u-|akt|-ywn|-ić 41 to activate; (się) to become active <aktywny =uaktywniać ~VRB:ić #make
Zurych 161 Zurich
recital 69 recital
gniew|-ny 6 angry <gniew ~ADJ:ny
dzięcioł 510 woodpecker
burka 1 burka
auto-|stop 3 hitchhiking #car|stop
rychły 145 speedy, early
zbir 118 thug
niedociągnięcie 45 shortcoming, flaw <dociągnąć
o-|drob|-in|-ka 1 tiny bit <odrobina ~DIM:fn
typ|-ować 63 to predict, to bet on; to pick <typ ~VRB:ować
przełajowy 0 cross-country
balon|-owy 0 balloon <balon ~ADJ:owy
wisior|-ek 20 pendant <wisieć ~NOM:ek
ośmio-|let|-ni 55 eight-year-old <letni #eight|year|(adjective)
wy-|ciekać 62 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 1053 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 19 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 1205 to flash, start to shine
winylowy 0 vinyl
handl|-owiec 108 salesman; trader <handel ~SFX:agent
prelekcja 2 talk, lecture
Ormianin 153 Armenian (a man)
wściek|-l|-izna 113 rabies <wściekły #||(noun)
ośmioro 217 eight (children, or a mixed group) <osiem
w-|czuć 158 (się) to put oneself (in somebody’s place, a role: w) <czuć =wczuwać #into
niepojęty 59 inconceivable <pojąć
na-|świetl|-ać 11 to expose, to irradiate; to shed light on <naświetlić =naświetlić ~ASP:ipf #onto|light|(verb)
za-|giąć 363 to bend, to fold <giąć =zaginać #over
manewr|-ować 46 to manoeuvre <manewr ~VRB:ować
szerszeń 304 hornet
s-|prężyć 15 to compress; (się) to make an effort <prężyć =sprężać #together
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
oliw|-ny 0 olive <oliwa ~ADJ:ny
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
nektar 30 nectar
paprycz|-ka 1 (hot) little pepper <papryka ~DIM:fn
insynuacja 2 insinuation
podmuch 89 gust
rozpusta 172 debauchery
samot|-nik 16 loner <samotny ~SFX:nik
s-|trawić 44 to digest <trawić =trawić ~ASP:pf
drozd 722 thrush (a bird)
izotop 3 isotope
tchórz|-liwy 43 cowardly <tchórz ~ADJ:liwy
znoś|-ny 6 bearable, tolerable <znosić ~ADJ:alny
skalpel 141 scalpel
nos|-o-|roż|-ec 391 rhinoceros <róg ~CMP:compound #nose||horn
oszałami|-ający 18 stunning, staggering <oszałamiać ~PART:acy
wy-|kraść 572 to steal, to abduct; (się) to slip out <kraść =wykradać
s-|koordynować 10 to coordinate <koordynować =koordynować #done
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
snowboard 35 snowboard; snowboarding
niższ|-ość 8 inferiority <niższy ~SFX:osc
staran|-ny 6 careful, neat <starać ~ADJ:ny
koryg|-ować 12 to correct <korekta =skorygować ~VRB:ować #correct|(verb)
po-|złac|-any 0 gilded, gold-plated <złoto #over|gold|(adjective)
po-|chył|-y 50 sloping, slanting <pochylić #down|bend
ob-|dar|-ować 10 to give presents to <darować =obdarowywać #(faded)
kawaler|-ka 1 studio flat <kawaler #|thing
od-|pier|-ać 23 to repel, to beat back; to refute <odeprzeć =odeprzeć ~ASP:ipf #back|push|(verb)
korzen|-ny 0 spiced (with cloves, cinnamon …) <korzeń ~ADJ:ny
paszcza 26 jaws, maw (of a beast)
z-|głęb|-iać 23 to explore, get to the bottom of <zgłębić =zgłębić ~ASP:ipf #||keep …ing
wicher 322 gale, strong wind
kos|-iarka 1 lawnmower <kosić ~SFX:tool #mow
a-|symetr|-yczny 0 asymmetrical <symetryczny ~INTL:yczny #not|symmetry
za-|implementować 10 to implement (software) <implementować =implementować #done
czar|-ownik 16 wizard, sorcerer <czar ~SFX:nik
za-|wir|-owanie 4 turbulence, upheaval <wirować #starting|whirl
star|-oć 311 old thing (mostly plural: starocie) <stary #old|(noun)
przedsiębiorczy 18 enterprising
cyrk|-owy 0 circus <cyrk ~ADJ:owy
od-|s-|prze-|da|-ć 570 to resell, to sell on <sprzedać =odsprzedawać #(faded)
prze-|błysk 13 glimmer, flash (of genius) <błysk #through
nie-|doświadcz|-ony 31 inexperienced <doświadczyć ~PART:ny
wy-|pchnąć 90 to push out <pchnąć =wypychać #out
woń 125 scent, fragrance; (strong) smell (bookish)
info-|grafik|-a 24 infographic <grafika #information|graphics
od-|separować 10 to separate <separować =separować #apart
Arktyka 171 the Arctic
wok 17 wok
grzyb|-ica 26 fungal infection <grzyb #fungus|illness
rozbrajać 116 to disarm; to defuse =rozbroić
wz-|naw|-iać 38 to resume, to renew <wznowić =wznowić ~ASP:ipf #||keep …ing
politologia 2 political science
bez-|problem|-owy 0 trouble-free <problem ~ADJ:owy #without|problem
ginekologia 2 gynaecology
mdły 50 bland, insipid; sickly
do-|czes|-ny 162 earthly, temporal <czas ~ADJ:ny #up to|time
ob-|lęż|-ony 31 besieged <oblegać ~PART:ny
puls|-ować 151 to throb, to pulsate <puls ~VRB:ować
przykuwać 128 to rivet, catch (attention); to chain (to: do) =przykuć
Belfast 469 Belfast
ob-|naż|-yć 15 to bare, to expose; (się) to expose oneself <nagi =obnażać ~VRB:ić #make|naked
syty 134 full, not hungry any more
przy-|świecać 78 to guide, to inspire (of a goal, an idea: DAT) <świecić #(faded)
indywidualn|-ość 8 individuality; personality <indywidualny ~SFX:osc
komoda 114 chest of drawers
nie-|wier|-n|-ość 8 infidelity <niewierny ~SFX:osc
kręg 13 circle; vertebra
prognoz|-ować 63 to forecast <prognoza ~VRB:ować
aspir|-ować 137 to aspire (to: do) <aspiracja ~VRB:ować #aspire
przy-|lat|-ywać 260 to arrive by air, fly in <latać =przylecieć ~ASP:ipf #arriving
nie-|popul|-arny 0 unpopular <popularny ~ADJ:neg
ser|-owy 0 cheese <ser ~ADJ:owy
s-|personal|-izować 10 to personalise #make|personal
zbier|-acz 32 gatherer, collector <zbierać ~SFX:agent
wiert|-arka 1 drill <wiercić ~SFX:tool
częstować 104 to offer (food, a drink) to; (się) to help oneself =poczęstować
terror|-yzować 12 to terrorise <terror ~VRB:ować
szydzić 1098 to mock, to scoff (at: z)
adiunkt 34 assistant professor
rodz|-ony 31 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 100 to crumble, to crush; (się) to crumble =pokruszyć
osocze 101 (blood) plasma
prze-|miły 50 most kind, charming <miły #very
dwudziestka 1 (number) twenty <dwadzieścia
czepek 20 cap (close-fitting, as for swimming), bonnet
sterczeć 140 to stick out; to hang around
z-|gub|-ny 6 ruinous, fatal <zguba ~ADJ:ny
z-|litow|-ać 67 (się) to take pity, to have mercy (on: nad) <litować =litować #done
wy-|tk|-nąć 344 to point out, to reproach (somebody with: DAT ACC) =wytykać #out|poke|(verb)
roz-|drobn|-ić 41 to break up into small pieces <drobny =rozdrabniać ~VRB:ić
noc|-nik 17 chamber pot, potty <noc ~SFX:nik
pagórek 20 hillock <góra
ważka 1 dragonfly
nienaganny 0 faultless, impeccable
skorup|-iak 52 crustacean <skorupa #|thing
śnież|-yca 26 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 102 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 1 tennis player (a woman) <tenisista ~SFX:fem
ulotny 6 fleeting
z-|irytować 57 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 63 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
biceps 71 biceps
dolegać 22 to ail, to trouble (co ci dolega?: what’s wrong with you?)
bez-|dusz|-ny 0 heartless, soulless <dusza ~ADJ:ny
wątły 145 frail, slight
maczać 76 to dip, to dunk
pochylać 19 to bend, tilt; (się) to bend down, lean =pochylić
jąkać 19 (się) to stammer
u-|mił|-ować 10 to come to love (literary) <miłować #done
wygasać 62 to expire; to die out =wygasnąć
po-|smak|-ować 91 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 312 to value, put a price on <cenić =wyceniać #out
arktycz|-ny 0 Arctic <Arktyka ~ADJ:ny
cuchnąć 692 to stink
bez-|interes|-owny 0 selfless, disinterested <interes ~ADJ:ny
dusz|-ek 119 little ghost, sprite <duch ~DIM:m
Gruzin 49 Georgian (a man) <Gruzja
tyczka 1 pole
od-|bior|-czy 18 receiving <odbiorca #||(adjective)
u-|kąsz|-enie 4 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 1 vowel <głos ~CMP:compound #by itself||voice
ksyw|-ka 1 nickname (slang) <ksywa ~DIM:fn
spam|-ować 103 to spam <spam ~VRB:ować
z-|dyskwalifikować 57 to disqualify <dyskwalifikować =dyskwalifikować ~ASP:pf
werbalny 0 verbal
robacz|-ek 119 little worm, little bug <robak ~DIM:m
na-|liczyć 15 to count; to charge (interest) <liczyć =naliczać #(faded)
żyt|-ni 55 rye (chleb żytni: rye bread) <żyto #|(adjective)
sceptyk 16 sceptic
spiker 25 announcer; Speaker (of a parliament)
ob-|jaśniać 11 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
przeciw-|staw|-ny 0 opposing, contrary <przeciwstawić ~ADJ:ny
woj 1181 warrior (long ago)
alfabet|-yczny 0 alphabetical <alfabet ~INTL:yczny
z-|synchronizować 10 to synchronise <synchronizować =synchronizować #done
za-|intryg|-ować 10 to intrigue, to make curious <intrygować =intrygować #starting
zręczny 6 skilful, deft
kafejka 1 café
przed-|kład|-ać 38 to submit, to present (formal); to put (one thing before another: nad) <przedłożyć =przedłożyć ~ASP:ipf #in front|lay|(verb)
trzy-|krot|-ny 0 threefold, three-time ~ADJ:ny #three|times
biał|-k|-owy 0 protein <białko ~ADJ:owy
kosmonauta 92 cosmonaut <kosmos
ambulans 181 ambulance
seler 42 celeriac, celery
wy-|dech|-owy 0 exhaust (rura wydechowa: exhaust pipe) <wydech ~ADJ:owy
przy-|właszcz|-yć 15 (przywłaszczyć sobie) to help oneself to, to take unlawfully <własny =przywłaszczać ~VRB:ić #to|own
siedem|-na-|-st|-y 88 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
prze-|kątn|-a 152 diagonal <kąt #across
wełni|-any 0 woollen <wełna #|(adjective)
śpi|wór 452 sleeping bag <wór ~CMP:compound #sleep|sack
cwani|-acz|-ek 81 sly one, chancer (informal) <cwaniak ~DIM:m #crafty|one who is|little
ob-|ostrz|-enie 4 restriction, tightening (of rules) <ostry #make|sharp|(noun)
żeglować 46 to sail
nie-|słych|-any 0 unheard-of, incredible <słychać ~PART:ny
los|-ować 175 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
po-|krzyż|-ować 10 to thwart (plans) <krzyżować =krzyżować #all over
o-|zdabiać 11 to decorate <ozdobić =ozdobić ~ASP:ipf
u-|bez-|piecz|-ać 11 to insure; (się) to take out insurance, to insure oneself <ubezpieczyć =ubezpieczyć ~ASP:ipf #|||keep …ing
bankrut 34 bankrupt
angielsk|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
z-|masakr|-ować 10 to massacre, to mangle <masakrować =masakrować #done
owoc|-ować 151 to bear fruit <owoc =zaowocować ~VRB:ować
przy-|mierz|-yć 15 to try on <mierzyć =przymierzać #to
transfuzja 2 transfusion
marz|-yciel 84 dreamer <marzyć ~SFX:agent
szum|-ieć 528 to hum, to rustle <szum #|(verb)
roz-|rosnąć 361 (się) to grow, to spread <rosnąć =rozrastać #outwards
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
weranda 33 veranda
s-|chod|-ek 20 (single) step, stair <schody ~DIM:m
obojczyk 17 collarbone
muzułm|-anka 1 Muslim (woman) <muzułmanin ~SFX:fem
po-|kład|-ać 11 (nadzieję) to place (one’s hopes) #(faded)|lay
konsumować 63 to consume =skonsumować
bzdur|-ny 6 nonsensical <bzdura ~ADJ:ny
kulawy 0 lame
wy-|typ|-ować 10 to pick, to select <typować =typować ~ASP:pf
świetl|-any 0 bright (future) <światło #|(adjective)
kujon 49 swot (informal)
jadowity 134 venomous
algebra 27 algebra
entuzjastyczny 0 enthusiastic <entuzjazm
s-|pad|-o-|chron|-iarz 32 parachutist <spadochron ~SFX:arz
spisk|-ować 46 to plot, to conspire <spisek ~VRB:ować
emigrować 133 to emigrate =wyemigrować
masturbować 104 (się) to masturbate
za-|gar|-nąć 90 to grab, to seize; to sweep up <ogarnąć =zagarniać #to a place|gather|(verb)
okręt|-owy 0 ship’s, naval <okręt ~ADJ:owy
ze-|starz|-eć 98 (się) to grow old <starzeć =starzeć #done
imperializm 3 imperialism
doping|-ować 46 to cheer on <doping ~VRB:ować
warzyć 1150 to brew =uwarzyć
wy-|łap|-ywać 132 to catch, to spot (one by one) <wyłapać =wyłapać ~ASP:ipf
baseballowy 0 baseball
tatar|-ski 7 Tatar; tartare (sauce) <Tatar ~ADJ:ski
pesymizm 3 pessimism <pesymista
borsuk 52 badger
grabarz 32 gravedigger
świr|-ować 103 to act crazy, to freak out (informal) <świr =ześwirować ~VRB:ować
cudzy|słów 487 quotation marks, inverted commas <słowo ~CMP:compound #someone else’s|word
wy-|kryw|-acz 54 detector <wykryć ~SFX:tool
z-|mylić 56 to mislead <mylić #done
wykon|-alny 0 feasible <wykonać ~ADJ:alny
z-|równoważyć 15 to balance, to offset <równoważyć =równoważyć ~ASP:pf
od-|słuchać 37 to listen to (a recording) <słuchać =odsłuchiwać #(faded)
za-|prac|-owany 0 very busy, overworked <zapracować ~PART:ny #too much|work
kanalizac|-yjny 0 sewage, drainage <kanalizacja ~INTL:yjny #sewage system
kwestionariusz 54 questionnaire
za-|szal|-eć 98 to go wild, to splash out <szaleć #(faded)
przepuklina 5 hernia
fiołek 20 violet
po-|drażnić 41 to irritate (skin, eyes) <drażnić =podrażniać #a little
koc|-ur 130 tomcat <kot ~DIM:aug #cat|big
prze-|ładować 10 to overload; to reload <ładować =przeładowywać #over
wy-|łazić 1190 to climb out, crawl out (informal) <łazić =wyleźć #out
u-|ziem|-ić 44 to ground; to earth (electricity) <ziemia #make||(verb)
licyt|-ować 175 to bid; to auction <licytacja ~VRB:ować #bid
trwoga 222 dread, alarm (literary)
osiemset 933 eight hundred
pad|-l|-ina 5 carrion <paść #fall dead|that has …|(noun)
azot|-owy 0 nitrogen, nitric <azot ~ADJ:owy
o-|kłamać 200 to lie to somebody <kłamać =okłamywać #(faded)
prze-|jeść 1003 to spend on food; (się) to overeat; to be sick (of a food: INS) <jeść =przejadać #too much
u-|cieleś|-n|-ienie 4 embodiment <ciało #make|body||(noun)
nucić 898 to hum (a tune) =zanucić
kartk|-ówka 1 short written test (at school) <kartka #sheet of paper|the … one
rozpaczać 78 to despair, grieve <rozpacz
wy-|sysać 11 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
magneto-|fon 3 tape recorder #magnet|sound
koron|-ować 12 to crown <korona =ukoronować ~VRB:ować
chromowany 0 chrome-plated
waha|-dło 115 pendulum <wahać ~SFX:tool #swing
mont|-aż|-owy 0 assembly, editing (of film) <montaż ~ADJ:owy
za-|kwitnąć 147 to come into bloom <kwitnąć =zakwitać #starting
głodz|-ić 752 to starve <głód #|(verb)
wy-|mach|-iwać 270 to wave about, to brandish (INS) <machać ~ASP:ipf #(faded)
zombi 407 zombie
eksporter 737 exporter
wy-|sil|-ać 77 (się) to make an effort <wysilić =wysilić ~ASP:ipf #||keep …ing
po-|spieszyć 73 (się) to hurry <spieszyć =spieszyć ~ASP:pf
u-|tkwić 451 to get stuck; to fix (one’s eyes on) <tkwić #done
wstrzemięźliw|-ość 8 abstinence, moderation <wstrzemięźliwy ~SFX:osc
za-|wahać 97 (się) to hesitate <wahać =wahać ~ASP:pf
pij|-ań|-stwo 14 drunkenness <pijany ~SFX:stwo
trzepać 253 to beat (a carpet), to shake (out) =wytrzepać
wy-|po-|czyw|-ać 128 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
na-|sen|-ny 0 sleeping (tabletka nasenna: sleeping pill) <sen ~ADJ:ny #for|sleep
nie-|jedn|-o-|znacz|-ny 0 ambiguous <jednoznaczny ~ADJ:neg
szach|-ista 36 chess player <szachy ~INTL:ista
błąkać 19 (się) to wander, stray
o-|pał|-owy 0 fuel, heating <opał ~ADJ:owy
przeziębić 245 (się) to catch a cold =przeziębiać
bawar|-ski 7 Bavarian <Bawaria ~ADJ:ski
uzbec|-ki 7 Uzbek <Uzbekistan ~ADJ:ski #Uzbekistan|of …
saldo 261 balance (of an account)
wy-|pychać 11 to push out; to stuff <wypchnąć =wypchnąć ~ASP:ipf
mobilizować 12 to mobilise, to motivate =zmobilizować
akompaniament 9 accompaniment
ekwiwalent 9 equivalent
potomny 0 (dla potomnych) later generations <potomek
wiert|-ło 115 drill bit <wiercić #drill|thing for
za-|praw|-a 5 mortar; training, workout <zaprawić ~NOM:zero #(faded)|right
szofer 25 chauffeur; driver (old-fashioned, today kierowca)
o-|cenzur|-ować 10 to censor <cenzurować =cenzurować #done
za-|dziw|-ić 44 to astonish, amaze <dziwić =zadziwiać #done
tonik 13 tonic water; toner
prom|-yk 17 little ray <promień ~DIM:m #ray|little
mariacki 7 of the Virgin Mary
s-|płukać 610 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
antidotum 65 antidote
bajk|-owy 0 fairy-tale <bajka ~ADJ:owy
nieprzewidziany 0 unforeseen <przewidzieć
pąk 17 bud (of a flower)
dziewięt|-na-|-st|-y 88 nineteenth <dziewiętnaście
wy-|parować 91 to evaporate; to vanish (informal) <parować =parować #out
u-|gan|-iać 23 (się) to chase (after: za) <gonić #(faded)|chase
dez-|aprobat|-a 21 disapproval <aprobata #dis-|approval
tarzać 38 (się) to roll about, to wallow
u-|mięśni|-ony 31 muscular <mięsień #make|muscle|(adjective)
kieszon|-ka 1 small pocket <kieszeń ~DIM:fn
tors 3 torso
lingwist|-yka 24 linguistics <lingwista ~INTL:yka
za-|gośc|-ić 244 to make an appearance, to settle in <gościć #to a place
uroj|-ony 31 imaginary, delusional <uroić ~PART:ny
bengalski 7 Bengali, Bengal
wrzą|-tek 29 boiling water <wrzeć ~NOM:ek
po-|naw|-iać 38 to renew, to repeat <ponowić =ponowić ~ASP:ipf #||keep …ing
oszczędny 6 thrifty, economical
abdykować 103 to abdicate
poko|-ik 13 little room <pokój ~DIM:m
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
od-|rzut 9 recoil; reject <odrzucić ~NOM:zero
od-|strasz|-yć 112 to scare off, to put off, to deter <straszyć =odstraszać #away
niszcz|-yciel|-ski 7 destructive <niszczyć ~ADJ:ski #destroy|one who
spaw|-acz 32 welder <spawać ~SFX:agent
o-|puch|-lizna 113 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 5 cobweb, spider’s web <pająk #|(noun)
intymn|-ość 8 intimacy, privacy <intymny ~SFX:osc
u-|puścić 107 to drop, let fall <puścić =upuszczać #away
współ-|dziel|-ić 472 to share <dzielić #together|divide|(verb)
sypnąć 80 to toss in (a handful); to rat on somebody (informal) <sypać =sypać
ziół|-ko 53 herb (mostly plural: herbal tea); a handful (a person) <zioło ~DIM:fn
hoke|-ista 36 hockey player <hokej ~INTL:ista
geolog 368 geologist <geologia
przy-|pierdolić 179 to hit hard, to whack (DAT) (vulgar); (się) to pick on (do) (vulgar) <pierdolić #to
tar|-ka 1 grater <trzeć ~NOM:ek #rub
tortilla 86 tortilla
głęb|-ina 5 depths, deep water <głęboki #|(noun)
czop|-ek 20 suppository; little plug <czop ~DIM:m
mętny 6 cloudy, murky
fal|-ować 12 to wave, to ripple <fala ~VRB:ować
za-|parz|-yć 15 to brew (tea, coffee) <parzyć =parzyć #done
zobligować 57 to oblige
otrząsnąć 310 (się) to shake off, recover (from: z) =otrząsać
łomot 9 din, thud; a beating (slang)
plan|-owy 0 planned, scheduled <plan ~ADJ:owy
od-|czekać 97 to wait for a while <czekać #the full time
bakłażan 182 aubergine, eggplant
alibi 51 alibi
brandy 323 brandy
bażant 183 pheasant
na-|srać 60 to shit (on: na) (vulgar) <srać #done
dotować 75 to subsidise
do-|ganiać 77 to catch up with <dogonić =dogonić ~ASP:ipf
chłost|-a 172 flogging <chłostać
masakr|-ować 63 to massacre <masakra =zmasakrować ~VRB:ować
gafa 5 gaffe, faux pas
hałaś|-liwy 43 noisy <hałas ~ADJ:liwy
szop 68 raccoon
rekonwalescencja 2 convalescence
anemia 2 anaemia
metafizyczny 0 metaphysical
dżihadysta 36 jihadist
za-|żart|-ować 67 to joke, to be kidding <żartować =żartować ~ASP:pf
po-|szukiw|-awczy 18 search <poszukiwać #||(adjective)
prosi|-acz|-ek 119 (little) piglet <prosiak ~DIM:m #piglet|young one|little
astrologia 2 astrology
trywialny 6 trivial
ponad-|czas|-owy 0 timeless <czas ~ADJ:owy #above|time
akr 42 acre
haftować 75 to embroider =wyhaftować
użerać 28 (się) to battle, to wrangle (with: z) (informal)
u-|twardz|-ić 61 to harden <twardy =utwardzać ~VRB:ić #make
jary 163 sown in spring; (stary, ale jary) old but going strong
wy-|mierz|-ać 11 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf #||keep …ing
anoreksja 2 anorexia
dopłacać 28 to pay extra =dopłacić
prze-|ludn|-ienie 4 overpopulation <lud #too much|people|(noun)
urzęd|-nicz|-ka 1 clerk, official (a woman) <urzędnik ~SFX:fem
wy-|słuch|-iwać 455 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 1 shoelace <sznurować
za-|rad|-ny 6 resourceful <zaradzić ~ADJ:ny
prze-|grzać 168 to overheat; (się) to overheat, to get too hot <grzać =przegrzewać #too much
trzy|-na-|-st|-ka 1 (a) thirteen; thirteenth month’s pay <trzynaście #|||thing
pis|-anka 1 (painted) Easter egg <pisać ~NOM:ek
s-|koszt|-ować 91 to taste, to try (food) <kosztować #done
kafel|-ek 20 tile (on a wall, floor) <kafel ~DIM:m
odraza 5 disgust, revulsion
po-|cierać 23 to rub <potrzeć =potrzeć ~ASP:ipf
nie-|rozsąd|-ny 0 unwise <rozsądny ~ADJ:neg
hartować 75 to toughen, to harden; (się) to toughen oneself =zahartować
kwietni|-owy 0 April <kwiecień ~ADJ:owy #April
wieńcz|-yć 329 to crown, to top off <wieniec =uwieńczyć #|(verb)
tryskać 78 to spurt; to be bursting (with energy) =trysnąć
s-|treśc|-ić 107 to summarise; (się) to be brief, to keep it short <treść =streszczać #down||(verb)
z-|nie-|waż|-ać 11 to insult <znieważyć =znieważyć ~ASP:ipf #make|not|weigh|(verb)
stu-|procent|-owy 0 one hundred per cent <procent ~ADJ:owy #hundred|per cent
nie-|tkni|-ęty 59 untouched, intact <tknąć ~PART:ny
kolonial|-izm 3 colonialism <kolonialny ~INTL:ista #colonial
u-|koron|-ować 10 to crown <koronować =koronować ~ASP:pf
wy-|nurz|-yć 112 to bring to the surface; (się) to surface, to emerge (from: z) =wynurzać #out|dive|(verb)
gięt|-ki 193 flexible, supple <giąć #bend|(adjective)
o-|pad|-ły 50 fallen (leaves) <opaść #||…-ed
o-|płak|-any 926 deplorable, sorry (of a state) <opłakać ~PART:ny
nie-|efekt|-ywny 0 inefficient <efektywny ~ADJ:neg
słój 1056 large jar; ring (in wood)
nieodzowny 0 indispensable
wy-|zbyć 434 (się) to get rid (of a feeling, a habit: GEN), to shed <zbyć =wyzbywać #out
abstrahować 104 to leave aside (od) (abstrahując od: apart from)
szczelny 6 tight, airtight, watertight
wietrz|-yć 397 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 30 grease, lubricant
chroniczny 0 chronic
dzik|-us 49 savage; shy, unsociable person <dziki #wild|one who is …
pigment 9 pigment
po-|mścić 978 to avenge <mścić #done
wy-|trwa|-ły 144 persistent, steadfast <wytrwać ~PART:ly #to the end|last|that has …
świt|-ać 28 to dawn <świt #|(verb)
od-|dzwon|-ić 242 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 1089 (się) to pride oneself on, to boast <szczyt #|(verb)
z-|rabować 10 to rob, to loot <rabować =rabować ~ASP:pf
delektować 104 (się) to savour, to relish
na-|darz|-yć 73 (się) to come up, to present itself (of a chance) <darzyć =nadarzać #(faded)
wy-|pijać 23 to drink up <pić =wypić #to the end
bomb|-ka 1 Christmas bauble; little bomb <bomba ~DIM:fn
uwierać 22 to pinch (of shoes), to chafe
bal|-owy 0 ball (gown) <bal ~ADJ:owy
Ukrain|-ka 1 Ukrainian (woman) <Ukrainiec ~SFX:fem
na-|lep|-ka 1 sticker <nalepić ~NOM:ek #onto|stick
do-|płacić 384 to pay extra <płacić =dopłacać #extra
po-|machać 60 to wave (for a moment) <machać #for a while
sześćset 400 six hundred
po-|zabijać 60 to kill (one after another); (się) to kill each other <zabijać #one by one
pielęgn|-iarz 32 (male) nurse <pielęgnować ~SFX:arz
chrzc|-iny 95 christening party <chrzcić #|(noun)
za-|kłama|-nie 4 hypocrisy, falsehood <kłamać ~NOM:vn #(faded)|lie|…-ing
altana 5 summerhouse, arbour
wy-|kole|-ić 626 to derail (a train); (się) to go off the rails <kolej =wykolejać #out|track|(verb)
Giewont 211 Giewont (a mountain above Zakopane)
za-|hacz|-yć 112 to catch (on: o); to drop in (at: o) <hak =zahaczać #(faded)||(verb)
migrować 46 to migrate
kimono 14 kimono
bambus|-owy 0 bamboo <bambus ~ADJ:owy
prze-|siedl|-ić 225 to resettle, to relocate =przesiedlać #over|settle|(verb)
format|-ować 75 to format <format =sformatować ~VRB:ować
potykać 23 (się) to stumble, to trip (over: o) <potknąć =potknąć
balet|-owy 0 ballet <balet ~ADJ:owy
żagl|-owiec 110 sailing ship <żagiel #sail|the … one
s-|kruch|-a 131 remorse, contrition <skruszyć ~NOM:zero
ocean|-iczny 0 ocean, oceanic <ocean ~INTL:yczny
nie-|rdz|-ewny 0 stainless (steel) <rdza ~ADJ:neg #not|rust|of …
lament|-ować 104 to lament <lament ~VRB:ować
krzem 3 silicon
momenc|-ik 13 (just a) moment <moment ~DIM:m
zakrawać 22 to verge (on: na)
nie-|byt 9 non-existence, oblivion <byt ~ADJ:neg
kufer 213 chest, trunk
winowajca 47 culprit <wina
o-|barcz|-ać 38 to burden, to saddle (with: INS) <obarczyć =obarczyć ~ASP:ipf #(faded)|shoulder|(verb)
roba|-ctwo 14 vermin, bugs <robak ~SFX:stwo
hostel 69 hostel
po-|głaskać 972 to stroke, pat <głaskać =głaskać #a little
tapicerka 1 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 1 trifle, little thing <drobny
gloryfikować 12 to glorify
przeciw-|leg|-ły 50 opposite, facing <leżeć #against|lie|…-ed
gotyk 13 Gothic (style)
nie-|do-|skon|-ały 50 imperfect <doskonały ~ADJ:neg
po-|mniej|-sz|-yć 15 to reduce, to make smaller <mniejszy =pomniejszać ~VRB:ić #make
roz-|taczać 23 to spread, to give off (charm, a scent) <roztoczyć =roztoczyć ~ASP:ipf
po-|strzał|-owy 0 gunshot (wound) <postrzał ~ADJ:owy
roz-|pieścić 350 to spoil, to pamper <pieścić =rozpieszczać #(faded)
minut|-ka 1 a minute, a moment <minuta ~DIM:fn
jedyn|-ak 16 only child (a boy) <jedyny #only|one who
kolor|-ować 75 to colour in <kolor ~VRB:ować
orgia 2 orgy
widł|-owy 0 (wózek widłowy) forklift truck <widły ~ADJ:owy
Brytyj|-ka 1 Briton (woman) <Brytyjczyk ~SFX:fem
zwinny 6 nimble, agile
samoistny 0 spontaneous, arising by itself
prze-|trzeć 169 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) <trzeć =przecierać #through
są-|siedz|-ki 7 neighbourly <sąsiad ~ADJ:ski
usprawniać 19 to improve, to make more efficient <usprawnić =usprawnić
gablota 21 display case
po-|wiewać 78 to flutter; to blow gently <wiać #a little
sanitariusz 32 medical orderly
w-|paj|-ać 38 to instil <wpoić =wpoić ~ASP:ipf #||keep …ing
po-|wóz 198 (horse-drawn) carriage <wozić ~NOM:zero #(faded)
dobr|-o-|czyn|-n|-ość 8 charity, philanthropy <dobroczynny ~SFX:osc
księg|-o-|zbiór 83 book collection <zbiór ~CMP:compound #book||collection
wy-|gór|-ow|-any 0 exorbitant, excessive <góra #(faded)|top||…-ed
odurzać 62 to intoxicate, to drug <odurzyć =odurzyć
szwank|-ować 103 to play up, to be faulty <szwank ~VRB:ować
śmigło 356 propeller
po-|ryw 3 gust; impulse <porywać ~NOM:zero
polem|-izować 263 to argue, to take issue (with: z) <polemika ~VRB:ować
wdow|-iec 108 widower <wdowa #|man
westchn|-ienie 4 sigh <westchnąć ~NOM:vn
wy-|niszczać 62 to devastate, to waste <wyniszczyć =wyniszczyć ~ASP:ipf
od-|reagować 91 to unwind, to let off (stress) <reagować =odreagowywać #off
gdyb|-ać 28 to speculate, to say “if only” <gdyby #|(verb)
hipopotam 68 hippopotamus
turkus|-owy 0 turquoise <turkus ~ADJ:owy
mrow|-isko 66 anthill <mrówka ~SFX:isko
prost|-o-|pad|-ły 50 perpendicular ~CMP:compound #straight||fall
piec|-yk 17 small stove, heater <piec² ~DIM:m #stove|little
łotew|-ski 7 Latvian <Łotwa ~ADJ:ski
u-|chyb|-ienie 4 breach, failing #(faded)|miss|(noun)
lewatywa 5 enema
zapaśnik 16 wrestler
księg|-arz 32 bookseller <księga ~SFX:arz
wycieczk|-owy 0 excursion, cruise <wycieczka ~ADJ:owy
dym|-ić 508 to give off smoke <dym #|(verb)
pluskwa 962 bedbug; (hidden) bug
wz-|lot 9 rise (wzloty i upadki: ups and downs) <wzlecieć ~NOM:zero
podł|-ość 8 meanness, a vile act <podły ~SFX:osc
za-|jad|-ać 23 to eat with relish; (się) to tuck in, to feast (on: INS) <jadać #lost in it
dryfować 46 to drift
wędz|-ony 31 smoked (of fish, meat) <wędzić ~PART:ny
bobas 657 baby, tot (informal)
herba|t|-nik 173 plain biscuit (eaten with tea) <herbata ~SFX:nik
nie-|przyjazn|-y 560 unfriendly, hostile <przyjazny ~ADJ:neg
osmański 7 Ottoman
woj|-ownicz|-y 18 warlike, belligerent <wojownik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
periodyk 13 periodical
u-|święc|-ić 74 to sanctify <święty =uświęcać ~VRB:ić #make
o-|błąk|-any 0 insane, mad <błąkać ~PART:ny
przy-|stosow|-ywać 94 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
wierzch|-ni 55 outer <wierzch #|(adjective)
roz-|top|-ić 44 to melt; (się) to melt away <topić =roztapiać #apart|melt|(verb)
Ryga 410 Riga
klonować 109 to clone
usposobienie 4 disposition, temperament
staczać 23 to fight (a battle); (się) to roll down, go downhill =stoczyć
zbro|-ić 1236 to arm <zbroja =uzbroić #arms, gear|(verb)
wy-|krzyk|-nik 17 exclamation mark; interjection <wykrzyknąć ~SFX:nik
z-|wiać 227 to clear off, to do a runner (informal); to blow away <wiać =zwiewać #off
u-|gas|-ić 124 to put out (a fire); to quench <gasić =gasić #done
flesz 54 flash (of a camera)
mikrofalowy 0 microwave
hidżab 3 hijab
okalać 128 to surround, to encircle
od-|pad|-ek 20 scrap, piece of waste <odpaść ~NOM:ek
muszel|-ka 1 little shell <muszla ~DIM:fn
spostrzec 1066 to notice, spot; (się) to realise, to catch on =spostrzegać
subskrybować 175 to subscribe to (online)
pta|-ctwo 14 birds, fowl <ptak ~SFX:stwo
żółw|-ik 52 little tortoise; fist bump (informal) <żółw ~DIM:m
Niagara 316 the Niagara
żurawina 5 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
hipster 25 hipster
głup|-stwo 14 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 64 heartburn
minimal|-izować 12 to minimise <minimalny =zminimalizować ~VRB:ować
sztabka 1 bar (of gold)
pis|-ar|-stwo 14 writing (as an art) <pisarz ~SFX:stwo
usnąć 271 to fall asleep =usypiać
grzywa 5 mane
parad|-ować 151 to parade <parada ~VRB:ować
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
z-|stąpić 180 to descend (literary) <stąpić =zstępować #down
spiżarnia 39 larder, pantry
ziścić 1250 (się) to come true (bookish)
żywopłot 9 hedge
po-|drzeć 169 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 4 X-ray <prześwietlić ~NOM:vn
kropl|-ówka 1 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
niedźwiedz|-i 55 bear’s <niedźwiedź
słoweń|-ski 7 Slovenian <Słowenia ~ADJ:ski
za-|czerwien|-ić 117 to redden; (się) to blush <czerwienić =czerwienić #done
Hiszpan|-ka 1 Spaniard (woman) <Hiszpan ~SFX:fem
wac|-ik 17 cotton pad <wata ~DIM:m
jaszczur 130 (large) lizard, saurian
now|-iutki 7 brand new <nowy ~ADJ:dim #new|very
u-|tlen|-ić 117 to oxidise; to bleach (hair) <tlen =utleniać #make||(verb)
lira 27 lyre; lira (money)
łom 3 crowbar <łamać
aplik|-ant 34 trainee lawyer <aplikować #|one who
zjeżdż|-alnia 39 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 15 to dry; to drain <suszyć =osuszać #all over
upior|-ny 6 ghostly, ghastly <upiór ~ADJ:ny
biszkopt 249 sponge cake; sponge finger
Celt 204 Celt
desperac|-ki 7 desperate <desperacja ~ADJ:ski
nie-|u-|wag|-a 64 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 38 to equip, to fit out (with: w) <wyposażyć =wyposażyć
za-|kuć 102 to put in chains <kuć #shut
dział|-k|-owy 0 allotment <działka ~ADJ:owy
na-|maszcz|-enie 4 anointing; solemnity <namaścić ~NOM:vn
z-|wodz|-ić 1265 to deceive, lead on <wodzić =zwieść #aside
polerować 63 to polish
hurt|-owy 0 wholesale <hurt ~ADJ:owy
kalosz 54 wellington (boot)
z-|wabić 44 to lure <wabić =wabić #done
mruczeć 140 to purr; to mutter
sidła 585 snares, trap
jogging 13 jogging
wod|-o-|rost 85 seaweed <woda ~CMP:compound #water||grow
chrupi|-ący 18 crunchy, crisp <chrupać ~PART:acy
schab 3 pork loin
za-|roś|-la 1223 bushes, thicket <zarosnąć #||(noun)
foto|radar 30 speed camera <radar ~CMP:compound #photo|radar
alchemia 2 alchemy
kram 3 market stall; trouble, bother (informal)
po-|wędrować 67 to wander, to hike <wędrować =wędrować ~ASP:pf
głos|-ka 1 speech sound <głos ~NOM:ek #voice|thing
za-|niż|-yć 15 to understate, to set too low <niski =zaniżać ~VRB:ić #too much|low
wibrować 46 to vibrate
populista 36 populist
o-|ścien|-ny 0 neighbouring (of countries) (formal) <ściana ~ADJ:ny
za-|głusz|-ać 11 to drown out, to jam <zagłuszyć =zagłuszyć ~ASP:ipf #||keep …ing
rozwikłać 37 to unravel, to solve
od-|kurz|-ać 23 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf #||keep …ing
honor|-ować 12 to accept (a card, a ticket); to honour <honor ~VRB:ować
u-|now|-o-|cześ|-n|-ić 41 to modernise <nowoczesny =unowocześniać ~VRB:ić #make
wychylić 56 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylać
westchnąć 70 to sigh =wzdychać
na-|ginać 38 to bend (the rules) <nagiąć =nagiąć ~ASP:ipf
lokaj 386 footman; lackey
za-|martw|-iać 23 (się) to worry oneself sick <martwić ~ASP:ipf #to death||keep …ing
brat|-anica 26 niece (a brother’s daughter) <brat #|daughter of
brzyd|-ota 21 ugliness <brzydki
wyginać 19 to bend (out of shape); (się) to bend, to get bent =wygiąć
dwu-|tygodni|-owy 0 two-week, fortnightly <tydzień ~ADJ:owy #two|week
pod-|pier|-ać 19 to prop up, to support; (się) to lean (on a stick) <podeprzeć =podeprzeć ~ASP:ipf #under|push|keep …ing
pierdolni|-ęty 59 crazy, nuts (vulgar) <pierdolnąć ~PART:ny
w-|plątać 435 to entangle; (się) to get mixed up (in: w) <plątać =wplątywać #into
hałas|-ować 46 to make noise, be noisy <hałas ~VRB:ować
równoważyć 100 to balance, to offset =zrównoważyć
u-|miłow|-any 0 beloved (bookish) <miłować ~PART:ny #(faded)|love|…-ed
brunet 34 dark-haired man
Sekwana 106 the Seine
folk|-owy 0 folk (music) <folk ~ADJ:owy
po-|ron|-ić 117 to miscarry, to have a miscarriage #(faded)|drop|(verb)
prze-|cen|-iać 38 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf #||keep …ing
orientac|-yjny 0 approximate; (punkt orientacyjny) landmark <orientacja ~INTL:yjny
wizjer 42 viewfinder; peephole
drap|-acz 54 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
promieni|-ować 46 to radiate <promień ~VRB:ować
foton 3 photon
nieugięty 59 unyielding <ugiąć
żyto 148 rye
ramiącz|-ko 53 strap (of a dress) <ramię ~DIM:fn
daktyl 495 date (the fruit)
prze-|sył 48 transmission (of data, power) <przesłać ~NOM:zero
nie-|s-|praw|-ny 0 out of order <sprawny ~ADJ:neg
skos 3 slant; (na skos) diagonally
habit 9 habit (of a monk, a nun)
iskier|-ka 1 little spark <iskra ~DIM:fn
za-|nie-|czyszcz|-ać 11 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf #|||keep …ing
praw|-ak 16 right-winger (contemptuous) <prawy ~SFX:agent
nie-|przy-|jem|-n|-ość 8 unpleasantness, trouble <nieprzyjemny ~SFX:osc
czereśnia 39 sweet cherry
do-|karmiać 76 to feed (birds in winter), to give extra food <dokarmić =dokarmić ~ASP:ipf
pudding 13 pudding
s-|pleść 609 to interlace, to weave together <pleść =splatać #together
kożuch 210 sheepskin coat; skin (on milk)
przy-|tom|-ny 6 conscious, alert ~ADJ:ny #at|that
pod-|szyć 102 to line (a garment); (się) to pass oneself off as (somebody: pod) <szyć =podszywać #under
pieścić 955 to caress, to fondle =popieścić
oszołomić 44 to stun, to daze =oszałamiać
dwu-|znacz|-ny 0 ambiguous, suggestive <znaczyć ~ADJ:ny #two|mean
prze-|cen|-ić 117 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 128 to authorise =upoważnić
wy-|pro-|wadz|-ka 1 moving out <wyprowadzić ~NOM:ek
o-|pierdolić 179 to tell off (vulgar); to eat up (vulgar) <pierdolić =opierdalać #(faded)
roz-|po-|ścier|-ać 128 to spread out (wings, arms); (się) to stretch, to extend <rozpostrzeć =rozpostrzeć ~ASP:ipf #outwards|(faded)|spread|(verb)
zatykać 19 to block, plug =zatkać
bio-|chemi|-a 2 biochemistry <chemia #life|chemistry
ode-|pchnąć 90 to push away, to repel <pchnąć =odpychać #away
wstrzyknąć 90 to inject =wstrzykiwać
obrzyd|-liw|-ość 8 something disgusting <obrzydliwy ~SFX:osc
kozi|-o-|roż|-ec 391 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
krzepnąć 537 to clot, to set; to grow strong =zakrzepnąć
niderlandzki 7 Dutch
stóg 237 haystack
jubiler 25 jeweller
dawk|-ować 75 to dose <dawka ~VRB:ować #dose
roz-|grzesz|-enie 4 absolution <rozgrzeszyć ~NOM:vn
szczypać 381 to pinch; to sting =uszczypnąć
eskort|-ować 12 to escort <eskorta ~VRB:ować
kredens 3 sideboard, dresser
wędk|-ować 109 to fish (with a rod) <wędka ~VRB:ować
samo-|wystarcz|-alny 0 self-sufficient <wystarczyć ~INTL:alny #self|be enough
triathlon 3 triathlon
nie-|profesjon|-alny 0 unprofessional <profesjonalny ~ADJ:neg
roze-|drzeć 600 to tear (apart), to rip <drzeć =rozdzierać #apart
szmat|-ka 1 cloth, rag <szmata ~DIM:fn
u-|patr|-ywać 498 to see (a cause in: w) <upatrzyć =upatrzyć ~ASP:ipf
o-|słab|-nąć 353 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
olej|-owy 0 oil <olej ~ADJ:owy
cukier|-nik 16 confectioner, pastry cook <cukier ~SFX:nik
kuweta 21 litter tray
grup|-ować 12 to group <grupa ~VRB:ować
po-|lot 9 flair, imagination <lot ~NOM:zero #(faded)|flight
wszech-|moc|-ny 0 almighty <moc ~ADJ:ny #all|power
od-|siad|-ywać 308 to serve (a sentence) <odsiedzieć =odsiedzieć ~ASP:ipf
smyczk|-owy 0 string (quartet) <smyczek ~ADJ:owy
s-|kłóc|-ony 31 at odds (with: z) <skłócić ~PART:ny
nie-|ład 35 disorder, mess <ład ~ADJ:neg
słomi|-any 0 straw <słoma #|(adjective)
po-|pękać 129 to crack (all over) <pękać #all over
za-|głusz|-yć 15 to drown out, to jam <głuszyć =zagłuszać #over
s-|płaszcz|-yć 15 to flatten <płaski =spłaszczać ~VRB:ić
od-|wilż 96 thaw <wilgoć #(faded)
bol|-eść 8 pain, grief (literary) <boleć #hurt|(noun)
kosztown|-ości 411 valuables, jewellery <kosztowny ~SFX:osc #costly|things that are …
za-|pomog|-a 222 benefit, financial aid <pomóc #(faded)|help|(noun)
wlec 1176 to drag; (się) to drag on; to drag oneself along
przy-|czół|-ek 291 bridgehead, foothold <czoło ~DIM:m #close
jałowiec 110 juniper
po-|parz|-yć 15 to burn, scald <parzyć =parzyć #done
nie-|do-|żyw|-ienie 4 malnutrition <żywić ~NOM:vn #not|to the end|feed
grzmot 9 clap of thunder <grzmieć
lipc|-owy 0 July <lipiec ~ADJ:owy #July
w-|głęb|-ienie 4 hollow, dent <głęboki #into|deep|(noun)
kolorow|-anka 1 colouring book <kolorować ~NOM:ek
roz-|pak|-ować 10 to unpack, unwrap; (się) to unpack (one’s things) <pakować =rozpakowywać #un-
pierdzieć 423 to fart (vulgar) <pierdnąć =pierdnąć
bekon 3 bacon
za-|mraż|-ać 11 to freeze (something) <zamrozić =zamrozić ~ASP:ipf #||keep …ing
rokować 151 to bode (well, badly); to negotiate
gośc|-ina 5 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
tchórz|-yć 238 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
prze-|radz|-ać 78 (się) to turn, to develop (into: w) <przerodzić =przerodzić ~ASP:ipf #||keep …ing
ob-|rabować 10 to rob <rabować =rabować #all over
prze-|chylać 23 to tilt; (się) to lean over, to tilt <przechylić =przechylić ~ASP:ipf
stypend|-ysta 36 scholarship holder <stypendium ~INTL:ista
głośn|-ość 8 volume, loudness <głośny ~SFX:osc
od-|ludzi|-e 79 the middle of nowhere #away|people
dzion|-ek 20 day (affectionate) <dzień ~DIM:m
wy-|kombinować 67 to figure out, come up with (informal) <kombinować =kombinować #out
po-|dyskutować 67 to have a discussion <dyskutować #a while
prze-|mien|-ny 0 alternating <zmienny ~ADJ:ny #(faded)|change
strumyk 17 brook, little stream <strumień
u-|dźwignąć 70 to manage to lift, to bear <dźwignąć #managing it
za-|sad|-owy 0 alkaline <zasada ~ADJ:owy
u-|łask|-aw|-ić 44 to pardon <łaskawy =ułaskawiać ~VRB:ić #make
s-|pad|-o-|chron|-owy 0 parachute <spadochron ~ADJ:owy
wegetari|-anka 1 vegetarian (a woman) <wegetarianin ~SFX:fem
pn|-ącze 101 climbing plant <piąć #climb
gwizd 770 whistle (the sound) <gwizdać
ostatek 20 remnant, the last of
biseksual|-ny 0 bisexual <seksualny ~ADJ:ny
kwiczeć 478 to squeal
feudalny 0 feudal
po-|spać 567 to sleep for a bit <spać #a while
ożywiać 11 to bring to life, liven up =ożywić
wzwód 93 erection
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
o-|klep|-any 0 hackneyed, trite <klepać ~PART:ny #all around|pat
z-|niżać 23 to lower; (się) to come lower; to stoop (to: do) <zniżyć =zniżyć ~ASP:ipf #down|low
fagot 9 bassoon
pięśc|-iarz 32 boxer <pięść ~SFX:arz
s-|plądrować 10 to plunder <plądrować =plądrować ~ASP:pf
z-|nie-|wal|-ać 62 to enslave, to subdue; to captivate <zniewolić =zniewolić ~ASP:ipf #make|not|free|(verb)
latyno-|amerykań|-ski 7 Latin American <amerykański ~ADJ:ski #Latin|America
mal|-ar|-ka 1 painter (a woman) <malarz ~SFX:fem
przy-|budów|-ka 1 annexe, lean-to <budować ~NOM:ek #to|build
pieg 17 freckle
mdl|-eć 195 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
precyzować 46 to specify, to state exactly =sprecyzować
z-|węż|-ać 11 to make narrower; (się) to get narrower <zwęzić =zwęzić ~ASP:ipf #make|narrow|keep …ing
za-|głęb|-ić 621 to sink, to plunge; (się) to go deep, to become absorbed (in: w) <głęboki =zagłębiać ~VRB:ić #(faded)
o-|krąż|-ać 19 to circle, go round <okrążyć =okrążyć ~ASP:ipf #||keep …ing
u-|trzeć 169 to grate; to rub <trzeć =ucierać #done
karmel|-owy 0 caramel <karmel ~ADJ:owy
wiktoriański 7 Victorian
rzodkiew|-ka 1 radish <rzodkiew ~DIM:fn
dyskwalifikować 137 to disqualify
drog|-o-|cen|-ny 6 precious <cena ~CMP:compound #dear||price
wy-|stygnąć 147 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
tranzyt 9 transit
przeginać 22 to go too far (informal); to bend =przegiąć
zamrzeć 1217 to stop dead; to die away =zamierać
Dunaj 161 the Danube
rumieniec 196 blush
o-|pierdalać 28 to tell off (vulgar); (się) to loaf about (vulgar) <opierdolić =opierdolić ~ASP:ipf
koniczyna 5 clover
ruszt 9 grill, grate
grzmieć 767 to thunder =zagrzmieć
prze-|dzier|-ać 19 to tear; (się) to fight one’s way through <przedrzeć =przedrzeć ~ASP:ipf #through|tear|keep …ing
opiewać 561 to sing the praises of; (na kwotę) to amount to
zwięzły 1264 concise
delegować 63 to delegate =oddelegować
Algier 247 Algiers
bujda 33 tall story, fib (informal)
idiom 3 idiom
Afryk|-anin 229 African (a man) <Afryka ~SFX:inhab
ob-|rad|-ować 905 to sit in session, to debate <obrady ~VRB:ować
o-|śmiel|-ać 22 to encourage, to make bold; (się) to dare <ośmielić =ośmielić ~ASP:ipf #||keep …ing
drzazga 64 splinter
po-|kr|-owiec 110 cover (for furniture, a suit) <pokryć
prze-|męcz|-yć 15 to overtire, to strain; (się) to overdo it, to get overtired <męczyć =przemęczać #too much
firanka 1 net curtain
sukinsyn 1080 son of a bitch (vulgar) <syn
za-|ślepi|-ony 31 blinded, infatuated <zaślepić ~PART:ny
wstrzyk|-iwać 455 to inject <wstrzyknąć =wstrzyknąć ~ASP:ipf
zł|-o-|wrog|-i 220 sinister, ominous <wróg ~CMP:compound #evil||enemy
śrub|-ka 1 (little) screw <śruba ~DIM:fn
roz-|gałęz|-ić 1026 (się) to branch off, to fork <gałąź =rozgałęziać #apart||(verb)
rozporek 20 flies (of trousers)
kapsel 157 bottle cap
po-|świadcz|-ać 62 to certify, to attest <poświadczyć =poświadczyć ~ASP:ipf #||keep …ing
monotonny 6 monotonous
bajt 249 byte
wy-|win|-ąć 167 to turn (inside out); (numer) to play (a trick) <zawinąć =wywijać #out|wind|(verb)
patrol|-owy 0 patrol <patrol ~ADJ:owy
na-|liczać 76 to charge (interest); to count up <naliczyć =naliczyć ~ASP:ipf
s-|film|-ować 10 to film <filmować =filmować #done
bluszcz 82 ivy
za-|dum|-a 5 reverie, deep thought <zadumać ~NOM:zero
ob-|darz|-ać 38 to bestow (on somebody), endow <obdarzyć =obdarzyć ~ASP:ipf #||keep …ing
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 26 fire extinguisher <gasić #put out|thing for
modernizować 279 to modernise =zmodernizować
maltretować 75 to abuse, to maltreat
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 1244 to scoff, to gobble up <żreć =żreć ~ASP:pf
ideal|-ista 36 idealist <ideał ~INTL:ista
wapień 154 limestone <wapno
przestronny 6 spacious, roomy
reżyser|-ować 63 to direct (a film, a play) <reżyser =wyreżyserować ~VRB:ować
turban 3 turban
yerba 5 yerba (mate tea)
jędza 26 hag, shrew
realista 36 realist
trema 5 stage fright, nerves
homar 130 lobster
zabor|-czy 18 possessive; partitioning (powers) <zabór #|(adjective)
aerobik 13 aerobics
ze-|skan|-ować 10 to scan <skanować =skanować #done
u-|dom|-ow|-ić 454 to domesticate <domowy ~VRB:ić #make
zapełniać 38 to fill up =zapełnić
klika 24 clique
bez-|granicz|-ny 0 boundless <granica ~ADJ:ny #without|limit
nawałnica 26 violent storm
dzwon|-nica 26 belfry <dzwon #|thing
o-|kalecz|-ać 11 to mutilate, to maim; (się) to harm oneself <okaleczyć =okaleczyć ~ASP:ipf #||keep …ing
zgrzytać 28 to grate, to grind
noś|-n|-ość 8 load capacity <nośny ~SFX:osc
kęs 71 bite, mouthful
przy-|puścić 107 to suppose; to launch (an attack) <puścić =przypuszczać #to
harfa 5 harp
puchnąć 537 to swell =spuchnąć
z-|raz|-ić 1260 to put off, to alienate <razić =zrażać #off|offend|(verb)
korona|wirus 68 coronavirus <wirus #crown|virus
roz-|pędzać 38 to disperse (a crowd); (się) to pick up speed <rozpędzić =rozpędzić ~ASP:ipf
czapla 255 heron
igrać 23 to toy (with), to trifle <grać
o-|bola|-ły 50 aching, sore <boleć #all over||…-ed
skreślać 23 to cross out =skreślić
bulion 3 broth, stock
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 22 to put (someone) off <obrzydzić =obrzydzić
do-|szukać 394 (się) to find, to discover (after a search) <szukać =doszukiwać #as far as
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
za-|smak|-ować 67 to taste good to (somebody); to get a taste of <smakować #start
prze-|budzić 61 to wake; (się) to wake up <budzić =przebudzać #done
chleb|-ek 20 (little) loaf, bread <chleb ~DIM:m
przebaczać 19 to forgive <przebaczyć =przebaczyć
ostryga 64 oyster
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 23 to hear confession; (się) to confess =wyspowiadać
niezdarny 0 clumsy
kanibal 84 cannibal
o-|chło|-nąć 178 to calm down, to recover (from: z); to cool down #(faded)|cool|(verb)
przy-|śn|-ić 275 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 1 liver (as food) <wątroba ~DIM:fn
przeliczać 38 to count (over); to convert (money) =przeliczyć
z-|gni|-l|-izna 113 rot, decay <zgniły #|||(noun)
za-|dasz|-yć 15 to roof over <dach #over|roof|(verb)
tuszować 63 to cover up, to hush up =zatuszować
kontr-|atak|-ować 103 to counter-attack <kontratak ~VRB:ować #against|attack|(verb)
kowadło 115 anvil
na-|jebać 200 to beat up (DAT) (vulgar); (się) to get drunk (vulgar) <jebać #(faded)
rob|-ót|-ka 1 needlework, knitting (mostly robótki); little job <robota ~DIM:fn
u-|tożsam|-ić 44 to identify, to equate (with: z); (się) to identify (with: z) <tożsamość =utożsamiać #make|identical|(verb)
gnać 259 to race, rush; to drive (cattle)
z-|dusić 124 to stifle, suppress <dusić #done
brzęczeć 478 to buzz; to clink
jesion 3 ash (a tree)
kiwnąć 70 to nod (once), to beckon <kiwać =kiwać
słuch|-owisko 66 radio play <słuchać #listen|thing
szwank 13 harm (bez szwanku: unharmed)
smak|-owity 134 tasty, appetising <smak ~ADJ:liwy
przy-|sparz|-ać 77 to bring, to cause (somebody trouble, joy: DAT GEN) <przysporzyć =przysporzyć ~ASP:ipf #extra|plenty|(verb)
rumien|-ić 539 (się) to blush <rumiany =zarumienić ~VRB:ić
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
do-|ust|-ny 0 oral (of a medicine) <usta ~ADJ:ny #into|mouth
włóczyć 142 (się) to roam, wander
prze-|termin|-ować 57 (się) to go past its use-by date <termin ~VRB:ować #past
weneryczny 0 venereal
rozpacz|-liwy 43 desperate <rozpacz ~ADJ:liwy
prze-|chadz|-ać 19 (się) to stroll <chodzić ~ASP:ipf #through||keep …ing
Oksford 321 Oxford
zaciekły 145 fierce, bitter
adaptować 12 to adapt, to convert =zaadaptować
twaróg 237 curd cheese, white cheese
śpiew|-acz|-ka 1 singer (a woman) <śpiewak ~SFX:fem
wystawny 6 lavish, sumptuous
za-|gotow|-ać 10 to bring to the boil; (się) to come to the boil <gotować =zagotowywać #starting
o-|sn|-owa 120 warp (in weaving); foundation <osnuć #||(noun)
nieoceniony 31 invaluable <ocenić
śliwa 5 plum tree
pięć|-dziesiąt|-ka 1 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
równ|-ik 17 equator <równy #equal|thing
za-|trważ|-ający 18 alarming <trwoga ~PART:acy #(faded)|dread
estoń|-ski 7 Estonian <Estonia ~ADJ:ski
roze-|śmiać 306 (się) to burst out laughing <śmiać #starting
medytować 46 to meditate
za-|adres|-ować 10 to address (an envelope) <adresować =adresować #done
solarny 0 solar
obses|-yjny 0 obsessive <obsesja ~INTL:yjny
u-|daremn|-ić 41 to thwart, to foil <daremny =udaremniać ~VRB:ić #make
u-|osab|-iać 78 to embody, to personify <osoba #make|person
za-|chmurz|-enie 4 cloud, cloudiness (in a forecast) <zachmurzyć ~NOM:vn
wy-|drążyć 15 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 73 (się) to do (someone) a service <służyć #to
wy-|płakać 582 to cry out, to cry (one’s eyes) out; (się) to have a good cry <płakać =wypłakiwać #out
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
molekuła 126 molecule
przy-|równ|-ać 97 to compare, to liken (to: do) <równać =przyrównywać #to
sprzątnąć 90 to tidy up, clear away; to snatch away (informal)
koszerny 0 kosher
za-|smuc|-ić 273 to sadden; (się) to become sad <smucić =smucić #done
na-|grzewać 199 to warm up, to heat; (się) to warm up, to get hot <nagrzać =nagrzać ~ASP:ipf
kolid|-ować 137 to clash (with: z) <kolizja ~VRB:ować
od-|wzajemn|-ić 41 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
prze-|nik|-liwy 43 piercing, shrill; perceptive <przeniknąć ~ADJ:liwy
wy-|wyższ|-ać 28 to exalt, to put above others; (się) to put on airs <wysoki #make|higher|(verb)
prze-|zyw|-ać 76 to call names <przezwać =przezwać ~ASP:ipf #over again|call|keep …ing
slalom 3 slalom
brat|-owa 152 sister-in-law (a brother’s wife) <brat ~SFX:fem
nie-|fajny 0 not nice, uncool (informal) <fajny ~ADJ:neg
u-|czesać 618 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
wy-|kładz|-ina 5 fitted carpet, floor covering <wykładać #all over|lay|thing
malt|-ański 7 Maltese <Malta ~ADJ:ski
sonet 9 sonnet
pysk|-ować 109 to talk back, to be cheeky (informal) <pysk ~VRB:ować
o-|panow|-ywać 174 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
pryskać 76 to splash, to spray =prysnąć
tenor 25 tenor (singer)
sezam 3 sesame
przygnębiony 31 depressed, downcast
segregować 75 to sort (rubbish, papers) =posegregować
tęgi 450 stout, portly
na-|walać 28 to break down, to play up (informal); to bang, to pound (informal) <nawalić =nawalić ~ASP:ipf
lingwista 36 linguist
harmonij|-ka 1 mouth organ, harmonica <harmonia #accordion|little
u-|sam|-o-|dziel|-n|-ić 202 (się) to become independent <samodzielny =usamodzielniać ~VRB:ić #make
stygnąć 416 to cool down, go cold =wystygnąć
dłuto 148 chisel
za-|barw|-ić 245 to dye, to tinge <barwić =barwić #done
profilaktycz|-ny 0 preventive <profilaktyka ~ADJ:ny
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 175 to distribute
po-|chmur|-ny 6 cloudy, overcast; gloomy <chmura ~ADJ:ny #(faded)
błonnik 17 (dietary) fibre
segreg|-ator 42 ring binder <segregować #|thing that
ozon 3 ozone
spół|głos|-ka 1 consonant <głos ~NPFX:degree #together|voice|thing
za-|tycz|-ka 1 plug, stopper; (do uszu) earplug <zatkać ~NOM:ek #shut|poke|thing
surfing 13 surfing
insekt 183 insect, bug
z-|łudn|-y 6 deceptive, illusory <złudzenie
rozszczepić 44 to split =rozszczepiać
dziesięcioro 217 ten (children, or a mixed group) <dziesięć
rekompensować 256 to make up for, to compensate =zrekompensować
nostalg|-iczny 0 nostalgic <nostalgia ~INTL:yczny
rozbieżny 0 divergent
na-|grzać 168 to warm up, to heat; (się) to warm up, to get hot <grzać =nagrzewać #done
prze-|lot|-ny 0 fleeting, passing <przelecieć ~ADJ:ny
bawół 644 buffalo
bazylia 2 basil
sień 125 hallway (in an old house)
cynik 16 cynic
dom|-o-|fon 3 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 5 margarine
wz-|nios|-ły 345 lofty, sublime <wznieść #||…-ed
sonata 21 sonata
po-|śpieszyć 73 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 1011 to exceed, surpass =przewyższać
ob-|rzuc|-ić 74 to pelt (with: INS) <rzucić =obrzucać #all over
kemping|-owy 0 camping <kemping ~ADJ:owy
roz-|brzmiewać 78 to ring out, to resound <rozbrzmieć =rozbrzmieć ~ASP:ipf
zgraja 453 gang, pack
szybować 46 to glide, to soar
wagary 87 truancy (iść na wagary: to play truant)
wz-|niec|-ić 74 to start (a fire), to stir up =wzniecać #up|kindle|(verb)
powściągliw|-ość 8 restraint, reserve <powściągliwy ~SFX:osc
my|-dl|-ić 877 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 238 to vouch (for: za) <ręka =poręczyć #|(verb)
wy-|prosić 124 to ask (somebody) to leave; to obtain by begging <prosić =wypraszać #out
melod|-yjny 6 melodious <melodia ~INTL:yjny
sien|-ny 0 hay (katar sienny: hay fever) <siano ~ADJ:ny
baskijski 7 Basque
galon 71 gallon
do-|żyl|-ny 0 intravenous <żyła ~ADJ:ny #into|vein
zapobieg|-awczy 18 preventive <zapobiec #|(adjective)
s-|kurczyć 15 to shrink something; (się) to shrink <kurczyć =kurczyć #done
czop 702 plug, bung
kłębek 20 ball (of wool)
prac|-owit|-ość 8 diligence <pracowity ~SFX:osc
rozważny 6 thoughtful, prudent <rozwaga
plot|-k|-ować 278 to gossip <plotka ~VRB:ować
kląć 803 to swear, to curse =zakląć
kanar|-ek 119 canary #Canary Islands|(noun)
za-|sięgnąć 70 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
o-|krąż|-yć 15 to circle, go round <krążyć =okrążać #around
podwinąć 167 to roll up, tuck up =podwijać
daremny 0 futile, vain
dżdżownica 26 earthworm
prze-|pracow|-any 0 overworked <przepracować ~PART:ny #too much|work|…-ed
wy-|cel|-ować 10 to take aim <celować =celować #out|target|(verb)
zamilknąć 147 to fall silent
przeźroczysty 127 transparent, see-through (another spelling of przezroczysty)
warzywn|-iak 17 greengrocer’s; vegetable garden (informal) <warzywo #|thing
imbecyl 84 imbecile (offensive)
roz-|dwoj|-enie 4 split (rozdwojenie jaźni: split personality) <rozdwoić ~NOM:vn
aligator 130 alligator
rościć 1024 to claim, to lay claim (to: do)
u-|nie-|zależn|-ić 41 to make independent; (się) to become independent (of: od) <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 53 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 395 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 51 Esperanto
u-|mundur|-owanie 4 uniforms <mundur #(faded)|uniform
opróżniać 38 to empty =opróżnić
nieobliczalny 0 unpredictable, capable of anything <obliczyć
wyburzać 76 to demolish, pull down =wyburzyć
przy-|trafiać 22 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 46 to correspond
palnąć 80 to blurt out; to bang, to hit (informal)
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
po-|my|-ć 581 to wash (the dishes) <myć #done
nie-|atrakc|-yjny 0 unattractive <atrakcyjny ~ADJ:neg
na-|świetl|-ić 225 to expose, to irradiate; to shed light on <światło =naświetlać #onto|light|(verb)
u-|mebl|-ować 10 to furnish <meblować =meblować #done
prze-|sądz|-ać 128 to settle, to decide (the outcome); to prejudge <przesądzić =przesądzić ~ASP:ipf #||keep …ing
sprzeczka 1 quarrel, tiff
wściekać 28 (się) to get furious <wściec =wściec
prze-|chow|-alnia 39 left-luggage office <przechować ~SFX:place #through|keep
s-|cal|-ać 11 to merge, to unite <scalić =scalić ~ASP:ipf #||keep …ing
trolejbus 3 trolleybus
przy-|mroz|-ek 29 ground frost <mróz #a little|frost|thing
od-|mroz|-ić 427 to defrost; to get frostbite in <mrozić =odmrażać #un-
chustka 1 headscarf, kerchief
w-|słuchać 129 (się) to listen intently (to: w) <słuchać =wsłuchiwać #into
ob-|win|-ić 117 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
rozmaryn 3 rosemary
portier 25 porter, doorman
haiku 51 haiku
na-|ślad|-owa|-nie 422 imitation <naśladować ~NOM:vn
przy-|pin|-ka 1 badge, pin <przypiąć ~NOM:ek #onto|pin
grek|-a 24 (ancient) Greek, the language <Grek
od-|rosnąć 428 to grow back <rosnąć =odrastać #again
kieszon|-k|-owy 0 pocket (as in pocket dictionary) <kieszonka ~ADJ:owy
u-|bywać 28 to become fewer or less, to decrease <ubyć =ubyć ~ASP:ipf
drwina 5 mockery
złodziej|-ka 1 thief (a woman) <złodziej ~SFX:fem
roz-|dzierać 11 to tear (apart), to rip <rozedrzeć =rozedrzeć ~ASP:ipf
nie-|czu|-ły 50 insensitive, unfeeling <czuły ~ADJ:neg
za-|dasz|-enie 4 roof, shelter <dach #over|roof|(noun)
za-|wstydz|-ać 19 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf #||keep …ing
sprośny 6 bawdy, smutty
zwierzać 23 (się) to confide (in: DAT) <zwierzyć =zwierzyć
drob|-iazg|-owy 0 meticulous, detailed <drobiazg ~ADJ:owy
wy-|dzwaniać 28 to keep ringing (someone: do) <dzwonić
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 18 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 72 setting off (on a march) <marsz #out
wiąz 3 elm
biadolić 470 to moan, to whine (informal)
z-|dech|-ły 50 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
za-|dłuż|-ać 23 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf #||keep …ing
aktyw 3 activists (of a party) <aktywny
zakopywać 132 to bury =zakopać
płot|-ek 20 hurdle; little fence <płot ~DIM:m
s-|krad|-ać 19 (się) to creep, to sneak up <kraść #(faded)|steal|(verb)
konserwować 12 to preserve, to maintain =zakonserwować
po-|pływ|-ać 60 to swim for a while <pływać #a while
u-|kłuć 158 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
niezaprzeczalny 0 undeniable <zaprzeczać
dociekać 28 to try to find out, to inquire into (bookish) =dociec
nie-|rób 890 lazybones, layabout (informal) <robić #not|work
pod-|wieczor|-ek 359 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 6 meticulous
prze-|szczepić 44 to transplant, to graft <szczepić =przeszczepiać #across|graft
karł|-owaty 59 dwarf, stunted <karzeł ~ADJ:aty #dwarf|like a …
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 147 to blossom, flourish <kwitnąć =rozkwitać #starting
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
szarpnąć 70 to tug, to jerk; (się) to splash out (on: na) (informal) <szarpać =szarpać
pesymista 36 pessimist
za-|alarm|-ować 10 to alert, to raise the alarm <alarmować =alarmować #done
oplatać 128 to wind round =opleść
pien|-ić 952 (się) to foam, to froth; to rage (informal) <piana #|(verb)
reszka 1 tails (orzeł czy reszka: heads or tails)
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
marz|-nąć 858 to be freezing cold, to freeze =zmarznąć #frost|(verb)
od-|blokow|-ywać 94 to unblock, to unlock <odblokować =odblokować ~ASP:ipf
czołgać 19 (się) to crawl
prze-|boleć 98 to get over (a loss) <boleć #past
za-|wierz|-yć 15 to trust, to put one’s trust (in: DAT) <wierzyć =zawierzać #(faded)
w-|kraść 436 (się) to creep in <kraść =wkradać #in
rog|-al|-ik 173 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 1254 to get cold, to freeze <marznąć =marznąć #done
nadęty 59 puffed-up, pompous
prze-|wietrz|-yć 112 to air (a room) <wietrzyć =wietrzyć #through
soczewica 26 lentils
nierozłączny 0 inseparable
u-|być 1131 to become fewer or less, to decrease <być =ubywać
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 19 (się) to collide, to crash (with: z) <zderzyć =zderzyć
klas|-ówka 1 class test (at school) <klasa ~SFX:owka #class
na-|mierz|-ać 76 to locate, to track down <namierzyć =namierzyć ~ASP:ipf #||keep …ing
prze-|wrażliw|-iony 31 oversensitive <wrażliwy #too much|sensitive
prze-|noc|-ować 91 to stay the night; to put up for the night <nocować =nocować #through|night
zmutowany 0 mutated
u-|podobn|-ić 41 to make similar (to: do); (się) to become like (do) <podobny =upodabniać ~VRB:ić #make
szwagier|-ka 1 sister-in-law <szwagier ~SFX:fem
za-|dom|-ow|-ić 454 (się) to settle in, to feel at home <domowy ~VRB:ić #make
za-|niż|-ać 38 to understate, to set too low <zaniżyć =zaniżyć ~ASP:ipf #too much|low|(verb)
pek|-iński 7 Beijing (kapusta pekińska: Chinese cabbage) <Pekin ~ADJ:ski
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
mało-|lat|-a 21 underage girl (informal) <małolat
wy-|migać 97 (się) to wriggle out (of: od) (informal) <migać =wymigiwać #out
ksywa 5 nickname (slang)
pochopny 6 hasty, rash
nie-|u-|chwyt|-ny 0 elusive <uchwycić ~ADJ:neg #not|managing it|grasp|-able
od-|wzajemn|-iać 77 to return, reciprocate <odwzajemnić =odwzajemnić ~ASP:ipf #||keep …ing
ofiarow|-ywać 922 to offer; to give (as a gift) <ofiarować #offer|keep …ing
let|-n|-isko 66 holiday resort (in the country) <letni ~SFX:isko
tunika 24 tunic
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
wy-|drzeć 169 to tear out, to wrest; (się) to yell (at: na) (informal) <drzeć =wydzierać #out
plątać 958 to tangle; (się) to get tangled =zaplątać
śmiec|-iarka 1 dustcart, bin lorry <śmieć
lokalizować 12 to locate, to pinpoint =zlokalizować
siedmioro 217 seven (children, or a mixed group) <siedem
wydarzać 22 (się) to happen, to occur <wydarzyć =wydarzyć
poważać 76 to respect, to hold in esteem (bookish)
prze-|forsować 91 to push through <forsować =forsować #through
pod-|wieźć 969 to give a lift <wieźć =podwozić #up to
ślizgać 19 (się) to slide, slither; to skate
tub|-ka 1 tube (of toothpaste) <tuba ~DIM:fn
Tamiza 106 the Thames
łaskotać 847 to tickle =połaskotać
dławić 292 to choke, to stifle; (się) to choke (on: INS) =zadławić
wy-|cisz|-ać 19 to mute, to quieten; (się) to calm down <wyciszyć =wyciszyć ~ASP:ipf #||keep …ing
połyskiw|-ać 580 to gleam, to shimmer <połysk #|(verb)
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
włos|-ie 79 bristles, horsehair <włos #a hair|(collective)
u-|święc|-ać 62 to sanctify (cel uświęca środki: the end justifies the means) <uświęcić =uświęcić ~ASP:ipf #||keep …ing
legitym|-ować 12 to check (somebody’s) papers; (się) to show one’s ID; to hold (a title: INS) <legitymacja =wylegitymować #ID card|(verb)
kucać 23 to squat, to crouch =kucnąć
hiacynt 773 hyacinth
majestat|-yczny 0 majestic <majestat ~INTL:yczny
po-|wąchać 97 to smell, take a sniff <wąchać =wąchać #a little
uciszać 23 to silence, quieten =uciszyć
za-|plątać 435 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
wy-|łudz|-ać 38 to wheedle, to swindle (out of: od) <wyłudzić =wyłudzić ~ASP:ipf #out|delude|(verb)
tyrać 28 to slave away (informal)
zegar|mistrz 99 watchmaker <mistrz ~CMP:compound #clock|master
kacz|-uszka 1 duckling, little duck <kaczka ~DIM:fn #duck|little
u-|ś-|cisnąć 310 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
za-|dźgać 37 to stab to death <dźgać #to death
pod-|koch|-iwać 218 (się) to have a secret crush (on: w) <kochać ~ASP:ipf #secretly
odchylać 11 to tilt back; (się) to deviate <odchylić =odchylić
na-|maśc|-ić 107 to anoint <maść =namaszczać #onto||(verb)
na-|dep|-nąć 70 to tread (on: na) <deptać ~VRB:once #onto|tread|once
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzaskać 37 to smash to pieces <trzaskać #apart
surfer 25 surfer
wróżb|-ita 92 fortune-teller <wróżba #fortune-telling|one who
prze-|pchnąć 70 to push through; (się) to push one’s way through <pchnąć =przepychać #through
prze-|kuć 102 to forge into; to turn into (something better); to pierce <kuć #over
w-|top|-ić 44 to melt into; (się) to blend in <topić =wtapiać #in|melt|(verb)
roz-|ład|-unek 29 unloading <rozładować #un-|load|(noun)
ostrz|-yć 936 to sharpen <ostry =naostrzyć ~VRB:ić
równ|-o-|mier|-ny 6 even, uniform <równy ~CMP:compound #even||measure
wilcz|-yca 26 she-wolf <wilk ~SFX:fem
słodk|-o-|wod|-ny 0 freshwater <woda ~CMP:compound #sweet||water
kaleka 24 cripple (offensive), disabled person
koliber 531 hummingbird
za-|gęszcz|-ać 199 to thicken <zagęścić =zagęścić ~ASP:ipf #||keep …ing
ziarn|-ko 53 grain, small seed <ziarno ~DIM:fn
o-|cal|-ać 23 to save, rescue <ocalić =ocalić ~ASP:ipf #||keep …ing
trup|-i 55 corpse’s, deathly <trup
po-|kręt|-ło 115 knob, dial <kręcić #(faded)|turn|thing for
z-|bliż|-eni|-owy 0 contactless (of a card) <zbliżenie ~ADJ:owy #make|close|…-ing
ość 412 fishbone
wy-|patrzyć 15 to spot, to make out <patrzyć =wypatrywać #out
zez 182 squint (of the eyes)
za-|goić 146 (się) to heal <goić =goić #over
za-|cieśn|-iać 23 to tighten, to strengthen (ties) <zacieśnić =zacieśnić ~ASP:ipf #||keep …ing
zdzierać 23 to tear off; to fleece =zedrzeć
od-|wieść 330 to dissuade (from: od) =odwodzić ~PFX:od #away|lead
prosi|-ak 52 piglet <prosię #|thing
piać 950 to crow =zapiać
wy-|brnąć 70 to get out (of a mess: z) <brnąć #out
satysfakcjon|-ować 137 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
atlet|-yka 24 athletics (mostly lekka atletyka) <atleta ~INTL:yka #athlete
do-|chować 37 to keep (a secret, one’s word); (się) to survive <chować #to the end|keep
małp|-i 55 monkey <małpa
po-|gr|-ywać 22 to play now and then; to play games (with someone: z kimś) (informal) <grać ~ASP:ipf #a little
lgnąć 839 to cling (to: do), to be drawn (to)
inhalator 42 inhaler
za-|szok|-ować 57 to shock <szokować =szokować ~ASP:pf
ozon|-owy 0 ozone <ozon ~ADJ:owy
po-|płacać 22 to pay, be worth it (bookish) <płacić #(faded)
samot|-nia 39 retreat, hermitage <samotny ~SFX:place
penicylina 5 penicillin
po-|rysować 57 to scratch (a surface); to draw for a while <rysować #all over
s-|towarzysz|-yć 15 (się) to form an association <towarzysz #together||(verb)
zadrzeć 602 to pull up; to fall foul (of: z) =zadzierać
z-|gotow|-ać 458 to cook; to give, to prepare (a welcome, a surprise) <gotować =gotować ~ASP:pf
kalkul|-ować 279 to calculate; (się) to pay off <kalkulacja ~VRB:ować #calculate
koala 806 koala
narkoman|-ia 2 drug addiction <narkoman #|(noun)
pod-|po-|rządkow|-ywać 174 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 679 to baptise <chrzest =ochrzcić
harować 263 to slave away (informal)
nie-|dokładny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 40 Gaul
z-|budzić 61 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 400 nine hundred
plot|-k|-ar|-a 27 gossip (a woman; informal) <plotka #weave|thing|one who
nie-|zbad|-any 0 unexplored; unfathomable <zbadać ~ADJ:neg #not|explore|…-ed
zamierać 62 to stop dead; to die away <zamrzeć =zamrzeć
aranżować 63 to arrange, to set up =zaaranżować
topola 1112 poplar
szczenię 150 pup, puppy
po-|wiać 227 to blow (of the wind) <wiać =wiać ~ASP:pf
pantofel 157 slipper; shoe
prze-|chlapać 200 to blow it (informal); (mieć przechlapane) to be in trouble (informal) <chlapać #through
za-|spać 1226 to oversleep <spać #too long
arytmetycz|-ny 0 arithmetical <arytmetyka ~ADJ:ny
pacz|-uszka 1 little packet <paczka ~DIM:fn #packet|little
odprężać 62 (się) to relax, unwind =odprężyć
roz-|świetl|-ać 128 to light up <rozświetlić =rozświetlić ~ASP:ipf #||keep …ing
o-|swaj|-ać 28 to tame; (się) to get used (to: z) <oswoić =oswoić ~ASP:ipf #make|one’s own|(verb)
szczędzić 1088 to spare, stint
smyczek 20 bow (of a violin)
z-|nie-|smacz|-ony 31 disgusted <niesmak ~PART:ny #make|not|taste|…-ed
balet|-nica 26 ballet dancer <balet #ballet|woman
dyskont 9 discount store
oślepiać 19 to blind, dazzle =oślepić
flaming 52 flamingo
ślub|-ować 104 to vow, to swear solemnly <ślub #vow|(verb)
metafor|-yczny 0 metaphorical <metafora ~INTL:yczny
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
nie-|do-|ucz|-ony 31 ill-educated <uczony ~ADJ:neg #not|to the end|learn
wy-|strzel|-iwać 1201 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
gepard 301 cheetah
tacz|-ka 1 wheelbarrow (mostly plural) <toczyć ~NOM:ek
pod-|liz|-ywać 293 (się) to suck up (to: DAT) <podlizać =podlizać ~ASP:ipf
dłuż|-ny 0 (być komuś dłużnym) owing <dług ~ADJ:ny
na-|wod|-nić 41 to irrigate; to hydrate; (się) to drink enough <woda =nawadniać #full|water
gawęda 33 tale, chat (told aloud)
współ-|lokator|-ka 1 flatmate (a woman) <współlokator ~SFX:fem
za-|ostrz|-ać 19 to sharpen; to tighten up (rules); (się) to get worse, to intensify <zaostrzyć =zaostrzyć ~ASP:ipf #||keep …ing
lot|-nisk|-owy 0 airport <lotnisko ~ADJ:owy
po-|rast|-ać 62 to grow over, to cover <porosnąć =porosnąć ~ASP:ipf #all over|grow|(verb)
s-|kos|-ić 124 to mow <kosić =kosić #done
marszczyć 100 to wrinkle, crease =zmarszczyć
u-|doskonal|-ać 38 to perfect, to improve <udoskonalić =udoskonalić ~ASP:ipf #||keep …ing
roz-|gorycz|-enie 4 bitterness, resentment <gorycz #(faded)|bitterness|(noun)
od-|wad|-niać 199 to dehydrate; to drain; (się) to get dehydrated <odwodnić =odwodnić ~ASP:ipf #away|water|keep …ing
pozor|-ować 12 to feign, to fake <pozór ~VRB:ować
za-|świecić 224 to switch on (a light); to light up; (się) to light up, to come on <świecić =zaświecać #starting
s-|tycz|-ny 0 tangent, touching at one point <stykać ~ADJ:ny #together|touch|of …
wy-|klu|-ć 102 (się) to hatch =wykluwać #out|peck
s-|kłócić 74 to set against each other, to divide <kłócić #(faded)
z-|gol|-ić 1247 to shave off <golić #off
pieni|-ek 953 stump <pień ~DIM:m
na-|słonecz|-nienie 4 sunshine, exposure to the sun <słońce #full|sun
z-|bywać 199 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
po-|gard|-liwy 43 contemptuous <pogarda ~ADJ:liwy
pierdnąć 70 to fart (vulgar)
popielniczka 1 ashtray <popiół
uf|-ny 6 trusting <ufać ~ADJ:ny
za-|akcent|-ować 10 to stress, emphasise <akcentować =akcentować #done
prze-|czuwać 77 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
bez-|wstyd|-ny 6 shameless <wstyd ~ADJ:ny #without|shame
uginać 19 to bend; (się) to sag, give way =ugiąć
trud|-n|-ić 1119 (się) to do for a living <trudny ~VRB:ić
Marok|-ańczyk 16 Moroccan <Maroko ~SFX:inhab
do-|finans|-ować 10 to subsidise <finansować #extra
serdecz|-n|-ość 8 warmth, cordiality <serdeczny ~SFX:osc
klimatyzator 42 air conditioner <klimat
pod-|świadom|-y 0 subconscious <świadomy #under|conscious
przed-|premier|-owy 0 preview, before the opening <premiera ~ADJ:owy #before|premiere
za-|serwować 57 to serve (food, a ball) <serwować =serwować #done
rozum|-ować 104 to reason <rozum ~VRB:ować
punktualny 6 punctual
wy-|wiesz|-ać 38 to hang out, put up (a notice) <wywiesić =wywiesić ~ASP:ipf #out|hang|keep …ing
roz-|lecieć 194 (się) to fall to pieces; to scatter <lecieć =rozlatywać #apart
z-|nie-|czul|-ać 62 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf #|||keep …ing
wy-|spowiadać 97 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
zamieć 311 snowstorm
sumien|-ny 6 conscientious <sumienie ~ADJ:ny
po-|skarż|-yć 73 (się) to complain <skarżyć =skarżyć #done
botanik 16 botanist
o-|bez-|wład|-niać 19 to overpower <obezwładnić =obezwładnić ~ASP:ipf #make|without|power|keep …ing
puzon 3 trombone
powściągliwy 43 reserved, restrained
jeżyna 5 blackberry
chichotać 380 to giggle =zachichotać
od-|gór|-ny 0 top-down, imposed from above <górny ~ADJ:ny #from|top
prze-|chadz|-ka 1 stroll <przechadzać ~NOM:ek #through|go|thing
u-|publ|-iczn|-iać 76 to make public <upublicznić =upublicznić ~ASP:ipf #|||keep …ing
prze-|pędzić 61 to chase away, to drive off <pędzić =przepędzać #over
garb|-aty 59 hunchbacked <garb ~ADJ:aty
mało-|lat 204 underage kid, minor (informal) <lato #few|years
prze-|studiować 91 to study closely <studiować =studiować #through
model|-ar|-stwo 14 model making <modelarz ~SFX:stwo
s-|panik|-ować 57 to panic <panikować =panikować #done
galareta 21 aspic, jelly
o-|bez-|wład|-nić 41 to overpower <bezwładny =obezwładniać #make|without|power
po-|gardzać 38 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 104 (się) to haggle, to bargain <targ ~VRB:ować
chwiej|-ny 6 wobbly, unsteady <chwiać ~ADJ:ny
za-|tęsknić 275 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 1228 to shake <trząść =trząść ~ASP:pf
sen|-n|-ość 8 sleepiness <senny ~SFX:osc
arytmetyka 24 arithmetic
punktualn|-ość 8 punctuality <punktualny ~SFX:osc
ś-|cisk 13 crush, crowd <ściskać ~NOM:zero
klepnąć 70 to pat, to slap <klepać =klepać
od-|wrot|-n|-ość 8 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 62 to chirp
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
z-|rosnąć 457 (się) to grow together, to knit (of bones) <rosnąć =zrastać #together
gryz 68 bite (of food; informal) <gryźć
po-|siekać 129 to chop up <siekać =siekać ~ASP:pf
niedopatrzenie 4 oversight
prze-|języcz|-yć 112 (się) to make a slip of the tongue <język #past||(verb)
szpadel 157 spade
roz-|ładow|-ywać 274 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 38 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
lekk|-o-|myśl|-ny 6 reckless, thoughtless <myśleć ~CMP:compound #light||think
nie-|do-|roz-|win|-ięty 59 underdeveloped; mentally deficient (offensive) <rozwinąć ~ADJ:neg #not|to the end|apart|wind
u-|koić 1137 to soothe <koić =koić #done
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
poślizgnąć 70 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 1 (little) apple tree <jabłoń ~DIM:fn
w-|pędz|-ić 257 to drive somebody (into debt, despair: w) <pędzić =wpędzać #into|drive|(verb)
fantazjować 104 to fantasise
nie-|mod|-ny 0 unfashionable <modny ~ADJ:neg
nie-|trzeźwy 0 drunk, not sober <trzeźwy ~ADJ:neg
roz-|świetl|-ić 1027 to light up <światło =rozświetlać #in all directions||(verb)
tenis|-ówka 1 plimsoll, gym shoe <tenis
aprob|-ować 279 to approve <aprobata =zaaprobować #approval|(verb)
roz-|ruszać 97 to get moving, to loosen up <ruszać #getting going
niechlujny 0 slovenly, sloppy
nie-|toleranc|-yjny 0 intolerant <tolerancyjny ~ADJ:neg
farsz 72 stuffing, filling
tres|-ura 27 training (of animals) <tresować #|-ure
wścibski 7 nosy
kalecz|-yć 318 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
wy-|krw|-aw|-ić 44 (się) to bleed to death <krwawić #to the end
spostrzegać 38 to notice, spot <spostrzec =spostrzec
tytuł|-ować 63 to title, to give a title to <tytuł =zatytułować ~VRB:ować
wy-|dzierać 23 to tear out, to wrest; (się) to yell, to bawl (at: na) (informal) <wydrzeć =wydrzeć ~ASP:ipf
protagonista 36 protagonist
grabie 221 rake (for leaves) <grabić
zadufany 0 (w sobie) full of oneself
nie-|szczery 163 insincere <szczery ~ADJ:neg
ronić 599 (łzy) to shed (tears); to miscarry
łys|-ina 5 bald patch <łysy ~SFX:ina #bald|thing
w-|nik|-nąć 70 to penetrate, to get into (w) =wnikać #into|pass|(verb)
wieko 66 lid (of a box or coffin)
drąg 17 pole, bar
poduch|-a 131 big pillow, cushion <poduszka
nomada 896 nomad
wy-|kop|-ywać 132 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
numer|-ować 75 to number <numer ~VRB:ować
aksamit 9 velvet
skrobać 326 to scrape, to scratch
wy-|trop|-ić 44 to track down <tropić =tropić #out
u-|szczeln|-iać 11 to seal, to make tight <uszczelnić =uszczelnić ~ASP:ipf #||keep …ing
przy-|chylić 179 to tilt towards; (się) to agree, to grant (a request) <chylić =przychylać #towards
błahostka 1 trifle, trivial matter
zarozumiały 144 conceited
sum|-ka 1 tidy sum; small sum <suma ~DIM:fn
pręż|-ny 6 dynamic, thriving; springy <prężyć ~ADJ:ny
wściec 1187 (się) to get furious =wściekać
cielę 150 calf
sukno 280 cloth (woollen), baize
pstryk|-nąć 70 to click, to snap, to flick <pstrykać =pstrykać ~VRB:once #click|once
iryt|-acja 2 irritation <irytować ~INTL:cja
warcaby 87 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 984 to fast <post
ob-|sta|-wać 906 to insist (on: przy) <stawać #around|stand|keep …ing
prze-|mierz|-yć 112 to travel across, to cover (a distance) <mierzyć =przemierzać #across
za-|strzegać 77 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
odnajdować 46 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć
plądrować 63 to plunder
winieta 21 motorway toll sticker
roz-|budzać 23 to wake up fully; to arouse, to stir <rozbudzić =rozbudzić ~ASP:ipf
wy-|przedawać 571 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 78 to burst out, to billow (of flames, smoke) =buchnąć
wy-|logować 10 to log out; (się) to log out (of: z) <logować =wylogowywać #out
wy-|regul|-ować 10 to adjust <regulować =regulować #to the end
grejpfrut 405 grapefruit
neutral|-izować 12 to neutralise <neutralny ~VRB:ować
spostrzeg|-awczy 18 observant <spostrzec #|(adjective)
s-|kamienia|-ły 50 petrified, fossilised <skamienieć #||…-ed
dźgnąć 90 to stab, jab =dźgać
dłubać 253 to pick (at: w); to tinker
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
rygiel 447 bolt (on a door)
rąbać 253 to chop (wood) =porąbać
a-|społecz|-ny 0 antisocial <społeczny ~ADJ:ny #not|society
bzik 52 craze, obsession (informal)
u-|bó|-stwi|-ać 22 to adore, to worship <bóstwo #make|||(verb)
szczodry 287 generous
po-|gardzić 201 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
dorywczy 18 casual, odd (jobs)
o-|wiać 306 to blow round; (tajemnicą) to shroud (in mystery) <wiać =owiewać #all around
u-|podabn|-iać 23 to make similar (to: do); (się) to become like (do) <upodobnić =upodobnić ~ASP:ipf #||keep …ing
wy-|rachow|-any 0 calculating, cold <rachować ~PART:ny
wy-|cen|-iać 259 to value, put a price on <wycenić =wycenić ~ASP:ipf #||keep …ing
po-|tańczyć 73 to dance for a while <tańczyć #a while
s-|kruszyć 15 to crush; to make repent <kruszyć
brzask 13 daybreak
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
mazać 861 to smear, to scrawl; to rub out
siekać 76 to chop
umiejęt|-ny 6 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
od-|stres|-ować 91 (się) to unwind, to relax <stres ~VRB:ować #un-
magister|-ka 1 master’s degree; master’s thesis (informal) <magister #|thing
po-|dwaj|-ać 38 to double; (się) to double <podwoić =podwoić ~ASP:ipf #make|two|(verb)
koni|-uszek 20 tip (of a finger, the tongue) <koniec ~DIM:m #end|little
pokut|-ować 137 to do penance (for: za) <pokuta ~VRB:ować
u-|schnąć 1144 to wither <schnąć =usychać
od-|rastać 62 to grow back <odrosnąć =odrosnąć ~ASP:ipf
przemknąć 80 to flash by, slip past =przemykać
o-|pustosz|-eć 98 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 190 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
kłam|-czuch|-a 131 liar, fibber (a woman) <kłamczuch #lie|one who|female
wy-|zysk|-iwać 135 to exploit <wyzyskać =wyzyskać ~ASP:ipf
nie-|od-|po-|wiedz|-ialn|-ość 8 irresponsibility <nieodpowiedzialny ~SFX:osc
na-|trafiać 77 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
melanchol|-ijny 0 melancholy <melancholia ~INTL:yjny
sadzawka 1 small pond
nie-|mądry 163 unwise, silly <mądry ~ADJ:neg
rezydować 46 to reside
od-|cin|-k|-owy 0 in sections, by section <odcinek ~ADJ:owy
sędziwy 43 aged, venerable
liceal|-ist|-ka 1 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
ocknąć 80 (się) to come to, to wake up
salamandra 277 salamander
zęb|-at|-ka 1 cogwheel, sprocket <zębaty #||thing
przy-|ciskać 38 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 134 fierce, dogged
po-|lizać 578 to lick <lizać =lizać #a little
niewiniątko 53 (little) innocent <niewinny
kareta 21 carriage, coach
za-|siedl|-ać 11 to populate, to settle <zasiedlić =zasiedlić ~ASP:ipf #full|settle|(verb)
do-|sięgać 22 to reach <sięgać =dosięgnąć #as far as
atleta 92 strongman, athlete
Holender|-ka 1 Dutchwoman <Holender ~SFX:fem
roz-|mnożyć 440 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 128 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
rabarbar 30 rhubarb
komplet|-ować 63 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
za-|dedykować 57 to dedicate <dedykować =dedykować #done
stewardesa 5 air stewardess
odchylić 56 to tilt back; (się) to deviate =odchylać
nie-|skomplikow|-any 0 simple, uncomplicated <skomplikować ~ADJ:neg #not|complicate|…-ed
Korsyka 171 Corsica
grusza 26 pear tree
u-|lat|-n|-iać 62 (się) to evaporate, to escape (of gas); to vanish, to slip away <ulotnić =ulotnić ~ASP:ipf #|||keep …ing
transpłciowy 0 transgender <płeć
język|-o-|znaw|-stwo 14 linguistics <język ~CMP:compound #language||know
w-|tyk|-ać 19 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
w-|dzierać 128 (się) to force one’s way in <wedrzeć =wedrzeć ~ASP:ipf
uzgadniać 38 to agree on, settle =uzgodnić
drętwieć 332 to go numb
nie-|dba|-ły 50 careless, sloppy <dbać #||…-ed
markiz 58 marquis
z-|szyć 102 to sew up, to stitch; to staple <szyć =zszywać #together
roz-|czu|-l|-ać 62 to move, to touch (somebody’s heart); (się) to go soft, to be moved <rozczulić =rozczulić ~ASP:ipf #|||keep …ing
leniw|-iec 414 sloth <leniwy #lazy|one who
klepka 1 stave, floorboard
windsurfing 13 windsurfing
prze-|grzewać 28 to overheat; (się) to overheat, to get too hot <przegrzać =przegrzać ~ASP:ipf
schludny 6 neat, tidy
z-|deponować 10 to deposit <deponować =deponować ~ASP:pf
zdrow|-ieć 332 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
prze-|budow|-ywać 132 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
po-|szczęśc|-ić 244 (się) to turn out luckily (poszczęściło mi się: I was lucky) <szczęście #done||(verb)
Łotysz 851 Latvian (a man) <Łotwa
Angiel|-ka 1 Englishwoman <Anglik ~SFX:fem
defibrylator 42 defibrillator
u-|rzekać 78 to enchant, to captivate <urzec =urzec ~ASP:ipf
pojemny 6 capacious, roomy
z-|raż|-ać 77 to put off, to alienate; (się) to get discouraged <zrazić =zrazić ~ASP:ipf #off|offend|keep …ing
zręczn|-ość 8 skill, dexterity <zręczny ~SFX:osc
sprzeczać 22 (się) to bicker
o-|tulić 177 to wrap up, to tuck in <tulić =otulać
wy-|pluwać 23 to spit out <wypluć =wypluć ~ASP:ipf
kaszl|-eć 795 to cough <kaszel #|(verb)
kategoryczny 0 categorical, firm
wiecz|-ko 53 (little) lid <wieko ~DIM:fn
dramat|-yzm 3 dramatic tension <dramat ~INTL:ista
podkradać 23 to pilfer; (się) to sneak up =podkraść
u-|akt|-ywn|-iać 38 to activate; (się) to become active <uaktywnić =uaktywnić ~ASP:ipf #|||keep …ing
humanistyka 24 the humanities
opieszał|-ość 8 tardiness, sluggishness <opieszały ~SFX:osc
tupać 253 to stamp one’s feet
strąk 17 pod
ujm|-ujący 18 charming, winning <ujmować ~PART:acy
przygnębić 245 to depress =przygnębiać
ob-|wieśc|-ić 908 to announce, to proclaim <wieść² =obwieszczać #all around|news|(verb)
czerstwy 6 stale (bread); hale, robust
więdnąć 1170 to wither, wilt =zwiędnąć
praw|-ość 8 integrity, uprightness <prawy ~SFX:osc
wy-|szeptać 360 to whisper <szeptać =szeptać #out
ziewać 23 to yawn =ziewnąć
przecierać 23 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) =przetrzeć
roz-|szarpać 136 to tear to pieces <szarpać =rozszarpywać
wyspiar|-ski 7 island, insular <wyspa ~ADJ:ski
s-|kalecz|-enie 4 cut, small wound <skaleczyć ~NOM:vn
cierpki 7 tart, acerbic
wy-|bruk|-ować 57 to pave <brukować =brukować ~ASP:pf
prze-|rysować 10 to copy (a drawing); to exaggerate <rysować #over
ciskać 23 to hurl
strączk|-owy 0 (rośliny strączkowe) pulses <strąk ~ADJ:owy
uwłaczać 78 to be an insult to (formal)
karm|-nik 17 bird table <karmić ~SFX:nik
rzut|-ka 1 dart (rzutki: darts) <rzut ~NOM:ek #throw|thing
po-|śpiewać 60 to sing for a while <śpiewać #a while
wy-|polerować 10 to polish <polerować =polerować ~ASP:pf
za-|brudz|-ić 61 to make dirty; (się) to get dirty <brudzić =brudzić ~ASP:pf
u-|wieńcz|-yć 15 to crown, to top off <wieńczyć =wieńczyć ~ASP:pf
jarzyna 5 vegetable
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
pochyl|-nia 39 ramp (for wheelchairs) <pochylić ~SFX:place
młyn|-arz 32 miller <młyn ~SFX:arz
od-|kurz|-yć 15 to vacuum, to dust <kurz =odkurzać #away||(verb)
katalog|-ować 63 to catalogue <katalog ~VRB:ować
mamrotać 380 to mumble
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #too much|run
wy-|cisk 13 hammering, hard time (informal) <wycisnąć ~NOM:zero
warczeć 140 to growl =warknąć
kolendra 27 coriander
implementować 12 to implement (software) =zaimplementować
tuczyć 1124 to be fattening; to fatten =utuczyć
za-|przyjaźn|-iać 23 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf #||keep …ing
wy-|tycz|-ać 11 to mark out, to set (a route, a goal) <wytyczyć =wytyczyć ~ASP:ipf #out|pole|(verb)
rumianek 29 camomile
wy-|czu|-l|-ony 31 sensitive (to: na) <czuły #|||(adjective)
roz-|gorycz|-ony 31 embittered, bitter <gorycz #(faded)|bitterness|(adjective)
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
galop 3 gallop
schnąć 1042 to get dry, to dry =wyschnąć
bagietka 1 baguette
roz-|gośc|-ić 244 (się) to make oneself at home <gościć #outwards
trącić 224 to nudge, to touch lightly =trącać
wy-|legitym|-ować 10 to check (somebody’s) papers; (się) to show one’s ID <legitymować =legitymować #done|ID card|(verb)
zatapiać 38 to sink (a ship); to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 1 trinket <błyskać ~NOM:ek
prze-|liter|-ować 67 to spell (out) <literować =literować #through
po-|pieprz|-yć 123 to mix up (crude) <pieprzyć #(faded)
po-|wiel|-ić 56 to duplicate, to copy <wiele =powielać #make|many|(verb)
chwiać 681 to shake, sway; (się) to wobble
lw|-ica 26 lioness <lew ~SFX:fem
rozluźniać 19 to loosen; (się) to relax =rozluźnić
nary 95 bunk (of planks)
spójnik 17 conjunction
przed-|się|wziąć 590 to undertake <wziąć #before|self|take
na-|darz|-ać 78 (się) to come up, to present itself (of a chance) <nadarzyć =nadarzyć ~ASP:ipf #||keep …ing
rentgen 71 X-ray
u-|sil|-ny 6 strenuous, insistent <siła ~ADJ:ny #(faded)|strength
notebook 173 laptop
s-|kraw|-ać 62 to shave off, to cut off (in thin layers) <krajać #off|cut|(verb)
przy-|darz|-ać 22 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf #||keep …ing
u-|rad|-ować 57 to gladden, delight; (się) to be delighted <radować =radować #done|glad|make
prze-|chwal|-ać 23 (się) to boast, show off <chwalić ~ASP:ipf #too much||keep …ing
o-|puchnąć 346 to swell up <puchnąć =puchnąć #all around
pruć 589 to unpick, to rip (at the seams); to tear along (informal); (się) to come apart at the seams =rozpruć
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
Etna 106 Etna
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 310 to shake (once), to give a shake <trząść =potrząsać
osobn|-ość 8 (na osobności) in private <osobny ~SFX:osc
wykałaczka 1 toothpick
orzeźwi|-ający 18 refreshing <orzeźwić ~PART:acy
obgadywać 293 to talk (about somebody) behind their back (informal) =obgadać
inaugurować 133 to inaugurate, to open =zainaugurować
za-|cieśn|-ić 202 to tighten, to strengthen (ties) <ciasny =zacieśniać ~VRB:ić #make
dumać 23 to muse, to ponder (literary)
po-|tańc|-ówka 1 dance (a party) (informal) <potańczyć
slipy 87 briefs
s-|potęg|-ować 10 to intensify; (się) to grow, to intensify <potęgować =potęgować #done
syczeć 140 to hiss
koc|-ica 26 she-cat <kot #|thing
Czesz|-ka 1 Czech (woman) <Czech ~SFX:fem
roz-|drabn|-iać 76 to break up into small pieces <rozdrobnić =rozdrobnić ~ASP:ipf #||keep …ing
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 23 to overcome =przezwyciężyć
łakomy 43 greedy (for food)
mięs|-o-|żer|-ca 47 meat-eater, carnivore <mięso ~CMP:compound #meat||devour
mięk|-nąć 382 to soften, to go soft <miękki =zmięknąć #|(verb)
z-|węz|-ić 159 to make narrower, to take in (clothes); (się) to get narrower <wąski =zwężać ~VRB:ić #make|narrow
od-|pukać 60 to touch wood (for luck) <pukać #away
ś-|cier|-ka 1 cloth, dishcloth <ścierać ~NOM:ek
lew|-o-|stron|-ny 0 left-hand, on the left <strona ~CMP:compound #left||side
seks|-ista 36 sexist <seks ~INTL:ista
nałog|-owy 0 addicted, habitual (as in chain smoker) <nałóg ~ADJ:owy
roz-|gryźć 444 to bite open; to figure out (informal) <gryźć #apart
bek|-nąć 70 to burp (informal) <bekać =bekać ~VRB:once #burp|once
rąbek 20 hem, edge
od-|grzewać 76 to heat up again <odgrzać =odgrzać ~ASP:ipf
wy-|pędzać 38 to drive out, to expel <wypędzić =wypędzić ~ASP:ipf
kołatać 812 to knock (bookish); to rattle
stewardessa 5 flight attendant, stewardess
o-|czern|-ić 911 to slander, to blacken (somebody’s name) <czarny =oczerniać ~VRB:ić #make
przypalać 38 to burn, singe; (się) to get burnt (of food) =przypalić
koniczyn|-ka 1 (little) clover <koniczyna ~DIM:fn
u-|śmierc|-ać 38 to kill, to put to death <uśmiercić =uśmiercić ~ASP:ipf #||keep …ing
hucz|-ny 6 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 1 pianist (a woman) <pianista ~SFX:fem
s-|treszcz|-ać 23 to summarise; (się) to be brief, to keep it short <streścić =streścić ~ASP:ipf #||keep …ing
po-|strzał 48 gunshot wound <postrzelić ~NOM:zero
werbować 63 to recruit =zwerbować
po-|jedn|-ać 37 to reconcile; (się) to make peace <jednać =jednać #make
wycieńczony 31 exhausted, emaciated <wycieńczyć
za-|wyż|-ać 23 to overstate, to set too high <zawyżyć =zawyżyć ~ASP:ipf #too much|high|(verb)
prze-|palić 56 to burn through; (się) to burn out, blow (a bulb) <palić =przepalać #through|burn
roz-|wies|-ić 124 to hang up, to put up (washing, posters) <powiesić =rozwieszać #outwards|hang|(verb)
s-|plat|-ać 11 to interlace, to weave together <spleść =spleść ~ASP:ipf #together|weave|keep …ing
po-|kolor|-ować 10 to colour in <kolorować =kolorować ~ASP:pf
kreślić 404 to draw, to sketch =nakreślić
mignąć 70 to flash; to flash by =migać
u-|praszać 22 to ask, to request (on notices) <prosić #(faded)
wy-|kradać 23 to steal, to abduct; (się) to slip out <wykraść =wykraść ~ASP:ipf
klakson 3 horn (of a car)
droczyć 397 (się) to tease (somebody: z)
wypaczać 23 to warp, distort =wypaczyć
po-|sortować 10 to sort <sortować =sortować #done
abstynent 34 teetotaller
na-|słonecz|-niony 31 sunny, exposed to the sun <słońce #full|sun
amazonka 1 horsewoman; Amazon
ob-|darow|-ywać 132 to give presents to <obdarować =obdarować ~ASP:ipf
kefir 30 kefir (a fermented milk drink)
po-|irytować 10 to irritate <irytować =irytować #done
wy-|korzen|-ić 117 to eradicate <korzeń #out|root|(verb)
wysławiać 76 to praise; (się) to express oneself
roz-|bawi|-ony 31 amused <rozbawić ~PART:ny
chrupać 381 to crunch, to munch =schrupać
za-|ślep|-ić 44 to blind (to the truth) <ślepy =zaślepiać ~VRB:ić #make
u-|wziąć 1146 (się) to have it in (for: na), to be dead set (on: na) <wziąć #(faded)
o-|głup|-iać 62 to make stupid, to dull <ogłupić =ogłupić ~ASP:ipf #||keep …ing
po-|ganiać 28 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
z-|stęp|-ować 46 to descend (literary) <zstąpić =zstąpić ~ASP:ipf #||keep …ing
od-|wlekać 38 to put off, to delay; (się) to be delayed <odwlec =odwlec ~ASP:ipf
ś-|cisz|-yć 15 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 10 to loosen; (się) to come loose
po-|zmywać 129 to do the washing-up <zmywać =zmywać ~ASP:pf
kuskus 3 couscous
śmiec|-iarz 32 dustman <śmieć ~SFX:arz
nie-|wy-|kształc|-ony 31 uneducated <wykształcony ~ADJ:neg
magneto-|wid 35 video recorder #magnet|see
ochładzać 23 to cool; (się) to get colder =ochłodzić
jedn|-o-|myśl|-ny 0 unanimous <myśl ~CMP:compound #one||thought
nie-|u-|czc|-iw|-ość 8 dishonesty <nieuczciwy ~SFX:osc
lutnia 39 lute
remedium 65 remedy (for: na)
za-|jąknąć 70 (się) to stammer, to stumble over a word <jąkać #(faded)
do-|praw|-ić 187 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
do-|patr|-ywać 498 (się) to see, to suspect (something in something: GEN w) <dopatrzyć =dopatrzyć ~ASP:ipf
wy-|nurz|-ać 19 to bring to the surface; (się) to surface, to emerge (from: z) <wynurzyć =wynurzyć ~ASP:ipf #out|dive|(verb)
trój|-a 453 a three at school, a C (informal) <trzy #three|(noun)
s-|prężać 62 to compress; (się) to make an effort <sprężyć =sprężyć ~ASP:ipf
przy-|tak|-iwać 218 to nod, to agree <przytaknąć =przytaknąć ~ASP:ipf #to|yes|keep …ing
żonglować 104 to juggle
o-|patr|-ywać 132 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 90 to dislocate (a joint)
wrzeciono 14 spindle
roz-|dwo|-ić 146 to split in two; (się) to split, to fork <dwoje =rozdwajać #apart|two|(verb)
szelest 85 rustle
skinąć 178 to nod, beckon
po-|klepać 390 to pat <klepać =klepać ~ASP:pf
bełkot|-ać 645 to gabble, slur <bełkot #|(verb)
sław|-ić 185 to praise, to glorify <sława #|(verb)
jedyn|-acz|-ka 1 only child (a girl) <jedynak ~SFX:fem
prys|-nąć 996 to splash; to vanish, to burst; to scarper (informal) <pryskać =pryskać ~VRB:once #splash|once
na-|prac|-ować 67 (się) to work very hard, to have worked hard <pracować #one’s fill
Island|-czyk 16 Icelander <Islandia ~SFX:inhab
mejl 141 e-mail
za-|rywać 28 (noc) to stay up (all night); (do kogoś) to chat up (informal) <zarwać =zarwać ~ASP:ipf
zachłanny 6 greedy, grasping
za-|rast|-ać 62 to become overgrown <zarosnąć =zarosnąć ~ASP:ipf #over|grow|(verb)
s-|topnieć 165 to melt away <topnieć =topnieć #done
kum 58 godfather of one’s child; crony
u-|nie-|waż|-n|-iać 23 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
za-|tracać 23 to lose (one’s identity, a skill); (się) to lose oneself (in: w) <zatracić =zatracić ~ASP:ipf
wy-|leźć 622 to climb out, crawl out (informal) <leźć =wyłazić #out
wz-|niec|-ać 23 to start (a fire), to stir up <wzniecić =wzniecić ~ASP:ipf #up|kindle|keep …ing
od-|holować 10 to tow away <holować =odholowywać #away
prze-|męcz|-ać 22 to overtire, to strain; (się) to overdo it, to get overtired <przemęczyć =przemęczyć ~ASP:ipf #||keep …ing
ze-|skoczyć 73 to jump down, to jump off <skoczyć =zeskakiwać #down
nie-|realist|-yczny 0 unrealistic <realistyczny ~ADJ:neg
wy-|rzekać 23 to complain bitterly (about: na); (się) to renounce, to give up, to disown (GEN) <wyrzec =wyrzec ~ASP:ipf
za-|płonąć 219 to burst into flames; to light up <płonąć #starting
pływ 3 tide (mostly plural) <płynąć
nagminny 0 widespread, constant (of something bad)
nie-|łaska 24 disfavour, disgrace <łaska ~ADJ:neg
randk|-ować 109 to date, to go on dates <randka ~VRB:ować
bled|-nąć 651 to turn pale; to fade <blady #|(verb)
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
odurzyć 15 to intoxicate, to drug =odurzać
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
ob-|jaśn|-ić 41 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
bez-|kryt|-yczny 0 uncritical <krytyczny ~INTL:yczny #without|criticise
od-|śnież|-ać 28 to clear of snow <odśnieżyć =odśnieżyć ~ASP:ipf #||keep …ing
ślep|-iec 108 blind man (bookish; the neutral word is niewidomy) <ślepy #blind|one who
poskromić 44 to tame =poskramiać
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
burczeć 369 to rumble; to grumble
po-|spiesz|-ny 0 fast (of a train); hurried <pospieszyć ~ADJ:ny
w-|po|-ić 146 to instil <poić =wpajać
gust|-ować 103 to have a liking (for: w) <gust ~VRB:ować
z-|szy|-wać 38 to sew up, to stitch; to staple <zszyć =zszyć ~ASP:ipf #together|sew|keep …ing
roz-|trząsać 76 to go over and over (a question) <trząść
u-|prząt|-nąć 90 to clear away, to tidy up <sprzątnąć =uprzątać #(faded)|tidy|(verb)
nie-|po-|słusz|-ny 0 disobedient <posłuszny ~ADJ:neg #not|(faded)|listen|(adjective)
zażarty 59 fierce
fig|-owy 0 fig <figa ~ADJ:owy
nie-|rzetelny 0 unreliable <rzetelny ~ADJ:neg
Szwed|-ka 1 Swede (woman) <Szwed ~SFX:fem
ciemn|-o-|niebieski 7 dark blue <niebieski ~CMP:compound #dark||blue
u-|siedzieć 1145 to sit still <siedzieć #managing it|sit
u-|brudz|-ić 61 to make dirty; (się) to get dirty <brudzić =brudzić ~ASP:pf
u-|gośc|-ić 107 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 1202 to derive; (się) to come (from: z) <wieść =wywodzić #out
kopulacja 2 copulation (formal)
ohyd|-a 33 something disgusting, abomination <ohydny
oszust|-ka 1 cheat, swindler (a woman) <oszust ~SFX:fem
prze-|czes|-ywać 174 to comb; to search thoroughly <przeczesać =przeczesać ~ASP:ipf
grzęda 33 perch (for hens); vegetable bed
zoologia 2 zoology
szarlatan 49 charlatan, quack
pustoszyć 100 to lay waste <pusty =spustoszyć
skąp|-iec 108 miser <skąpy ~SFX:agent
pod-|słuchać 37 to overhear, eavesdrop on <słuchać =podsłuchiwać #secretly
za-|kwitać 62 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 917 to reply (literary) <rzec #back
nie-|wybacz|-alny 0 unforgivable <wybaczać ~ADJ:alny
nie-|za-|męż|-ny 0 unmarried (of a woman) <zamężny ~ADJ:neg
druzgocący 18 crushing, devastating
pięcio-|lat|-ek 81 five-year-old <lato #five|year|one who
synchronizować 12 to synchronise =zsynchronizować
pstrykać 23 to click, to snap, to flick
po-|dziel|-ny 0 divisible <podzielić ~ADJ:alny
star|-o-|mod|-ny 6 old-fashioned <moda ~CMP:compound #old||fashion
od-|wzorow|-ywać 94 to reproduce, to copy; to map <odwzorować =odwzorować ~ASP:ipf
roz-|mow|-ny 6 talkative <rozmowa ~ADJ:ny
psota 21 prank, mischief
beczeć 369 to bleat; to blubber (informal)
szurnięty 59 nuts, crazy (informal)
poli-|gam|-ia 2 polygamy #many|marriage|(noun)
fotogeniczny 0 photogenic
u-|pozor|-ować 10 to stage, to fake <pozorować #done
wy-|płukać 610 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg #not|notice|-able
podejrz|-liwy 43 suspicious, mistrustful <podejrzewać ~ADJ:liwy #suspect
upowszechnić 41 to spread, to make widely known; (się) to become common <powszechny =upowszechniać
pięcio-|osob|-owy 0 for five, of five (people) <osoba ~ADJ:owy #five|person
pożywny 6 nutritious
nie-|zadowal|-ający 18 unsatisfactory <zadowalać ~PART:acy
wielo-|branż|-owy 0 multi-trade; general (store) <branża ~ADJ:owy #many|trade
konfrontować 63 to confront, to compare =skonfrontować
na-|męcz|-yć 73 (się) to go to a lot of trouble, to toil <męczyć #one’s fill
ortodonta 929 orthodontist
poza-|grob|-owy 0 beyond the grave (życie pozagrobowe: life after death) <grób ~ADJ:owy #beyond|grave
zadość|uczyn|-ić 242 to make amends; to satisfy, to meet (a request, a demand) (bookish) <uczynić #enough|do
rozwiewać 77 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) =rozwiać
siemię 252 seed (flax, hemp)
prze-|kląć 445 to curse <kląć =przeklinać #(faded)
od-|siedz|-ieć 569 to serve (a sentence) <siedzieć =odsiadywać #the full time|sit|(verb)
nad-|staw|-ić 143 to hold out; (uszu) to prick up (one’s ears) <stawiać =nadstawiać
kijanka 1 tadpole
roz-|głasz|-ać 38 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf #||keep …ing
staran|-n|-ość 8 care, diligence <staranny ~SFX:osc
za-|pędz|-ić 272 to drive (somewhere), chase; (się) to go too far, to get carried away <pędzić =zapędzać #to a place|drive|(verb)
wy-|dłubać 136 to pick out, to gouge out <dłubać =wydłubywać
samo-|zachow|-awczy 18 self-preservation (instinct) <zachować #self|keep|(adjective)
u-|klęknąć 1135 to kneel down <klęknąć =klękać #done
przy-|czaić 1013 (się) to lie in wait <czaić #close
wymazywać 132 to erase, rub out =wymazać
roz-|wesel|-ić 395 to cheer up; (się) to cheer up <wesoły =rozweselać ~VRB:ić #make
kursor 42 cursor
wy-|pracow|-ywać 132 to work out, to develop <wypracować =wypracować ~ASP:ipf
za-|barykad|-ować 57 to barricade <barykada ~VRB:ować #shut
z-|doł|-ować 57 to get (somebody) down (informal) <dołować =dołować #done
z-|niż|-yć 112 to lower; (się) to come lower; to stoop (to: do) <niski =zniżać ~VRB:ić #down|low
prze-|ścigać 77 to outstrip, to outrun <prześcignąć =prześcignąć ~ASP:ipf
statystyk 16 statistician <statystyka
makulatura 27 waste paper
serw 3 serve (in tennis) <serwować
dwunasto-|let|-ni 55 twelve-year-old <letni #twelve|year|(adjective)
za-|hacz|-ać 19 to catch (on: o); to drop in (at: o) <zahaczyć =zahaczyć ~ASP:ipf #||keep …ing
prze-|żuwać 23 to chew; to ruminate <przeżuć =przeżuć ~ASP:ipf
rekonstruować 63 to reconstruct =zrekonstruować
bejsbol|-owy 0 baseball <bejsbol ~ADJ:owy
bieg|-acz|-ka 1 runner (woman) <biegacz ~SFX:fem
akupunktura 27 acupuncture
nie-|zamieszk|-any 0 uninhabited <zamieszkać ~ADJ:neg #not|inhabit|…-ed
kłak 17 tuft (of hair, of fur)
kapować 109 to get it, understand; to inform (on) (slang)
pod-|liczyć 15 to add up, to tot up <liczyć =podliczać #up
dosadny 6 blunt, forceful (of words)
wnuczę 150 grandchild <wnuk
nie-|przyjaciel|-ski 7 enemy <nieprzyjaciel ~ADJ:ski
bankrut|-ować 137 to go bankrupt <bankrut =zbankrutować ~VRB:ować
u-|wiąz|-ać 620 to tie up, to tether <wiązać =uwiązywać #done
wy-|tresować 57 to train (an animal) <tresować =tresować #done
pod-|jadać 28 to nibble, snack <jeść #secretly
przy-|mus|-ić 124 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
s-|kompresować 57 to compress <kompresować =kompresować ~ASP:pf
jaś|-nieć 335 to shine; to grow light <jasny ~VRB:eć
ponad-|przeciętn|-y 0 above average <przeciętny #above|average
intonacja 2 intonation
u-|sad|-owić 190 (się) to settle down (in a seat) #(faded)|seat
u-|lecz|-alny 0 curable <uleczyć ~ADJ:alny
do-|ciskać 38 to press down, to tighten <docisnąć =docisnąć ~ASP:ipf
golf|-ista 36 golfer <golf ~INTL:ista
potrącać 259 to jostle; to deduct =potrącić
przepełniać 22 to overfill =przepełnić
salmonella 2 salmonella
robacz|-k|-owy 0 (wyrostek robaczkowy) appendix <robaczek ~ADJ:owy
z-|mroz|-ić 1257 to chill, freeze (something) <mrozić =mrozić #done
za-|wozić 1230 to take, drive (to a place) <wozić =zawieźć #to a place
prze-|gryźć 444 to bite through; to have a bite to eat <gryźć =przegryzać #through
nie-|szczęś|-nik 16 poor wretch <nieszczęście ~SFX:nik
od-|malować 10 to repaint; (się) to show (on somebody’s face: na) <malować #again
mak|-owiec 110 poppy-seed cake <mak #|thing
za-|świadcz|-yć 112 to testify, certify <świadczyć =zaświadczać #done
do-|patrzyć 499 to see to, to make sure (GEN); (się) to notice, to detect (GEN) <patrzyć =dopatrywać #to the end
z-|grzesz|-yć 73 to sin <grzeszyć =grzeszyć #done
o-|ciepl|-ić 225 to warm; to insulate; (się) to get warmer <ciepły =ocieplać ~VRB:ić #make
za-|praw|-ić 187 to season; to train, to harden =zaprawiać #(faded)|right|(verb)
kompensować 12 to make up for, to compensate =skompensować
żagl|-ówka 1 sailing boat <żagiel ~SFX:owka #sail|the … one
prze-|słon|-ić 347 to obscure, to cover <zasłonić =przesłaniać #across|cover|(verb)
prze-|wod|-nicz|-ka 1 guide (a woman) <przewodnik ~SFX:fem
litować 104 (się) to take pity (on: nad) <litość =zlitować
roz-|kochać 37 to make (somebody) fall in love; (się) to fall in love (with: w) <kochać #starting
kalmar 130 squid
marn|-ość 8 vanity, worthlessness <marny ~SFX:osc
s-|prać 611 to wash out (a stain); to thrash (informal); (się) to come out, to fade (in the wash) <prać #off
w-|szczepiać 38 to implant; to instil <wszczepić =wszczepić ~ASP:ipf #into|graft
na-|krzyczeć 236 to shout (at: na) <krzyczeć #onto
prze-|móc 500 to overcome; (się) to bring oneself (to do something) <móc =przemagać #over
nie-|dba|-l|-stwo 14 negligence, carelessness <niedbały ~SFX:stwo
w-|nerw|-iać 22 to get on (someone’s) nerves (informal) <wnerwić =wnerwić ~ASP:ipf #||keep …ing
dys-|kredyt|-ować 104 to discredit =zdyskredytować #not|credit
z-|nie-|cierp|-liw|-ić 44 to try (somebody’s) patience; (się) to grow impatient <niecierpliwić =niecierpliwić #done
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
myśl|-nik 17 dash <myśl ~SFX:nik #thought
chłonąć 676 to absorb, to soak up =wchłonąć
u-|tkać 37 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 15 to wrinkle, crease <marszczyć =marszczyć #done
przy-|szyć 102 to sew on <szyć =przyszywać #onto
upuszczać 23 to drop, let fall =upuścić
bruk|-ować 75 to pave <bruk =wybrukować ~VRB:ować
pasierbica 26 stepdaughter
alpaka 24 alpaca
podziewać 22 (się) to get to, to be (where?) <podziać =podziać
utykać 23 to limp
z-|mięk|-nąć 147 to soften, to go soft <mięknąć =mięknąć ~ASP:pf
moc|-arz 32 strongman <moc ~SFX:arz
rdz|-ewieć 332 to rust <rdza =zardzewieć #rust
od-|gryźć 426 to bite off; (się) to hit back, to answer back <gryźć =odgryzać #off
osteoporoza 5 osteoporosis
w-|czuwać 28 (się) to put oneself (in somebody’s place, a role: w) <wczuć =wczuć ~ASP:ipf
zaręczać 22 to vouch; (się) to get engaged =zaręczyć
po-|ślub|-iać 77 to marry, to wed <poślubić =poślubić ~ASP:ipf #||keep …ing
bruksel|-ka 1 Brussels sprouts <Bruksela ~SFX:owka #Brussels|thing
cał|-o-|dzien|-ny 0 all-day <dzień ~CMP:compound #whole||day
szkic|-ownik 17 sketchbook <szkic ~SFX:nik
u-|rozmaic|-ać 1142 to vary, to liven up <urozmaicić =urozmaicić ~ASP:ipf #||keep …ing
pobieżny 6 cursory, superficial
jarzyn|-owy 0 vegetable <jarzyna ~ADJ:owy
przemykać 128 to flash by, to slip past; (się) to steal through, to slip through <przemknąć =przemknąć
pysk|-aty 59 lippy, cheeky (informal) <pysk ~ADJ:aty
prze-|kierow|-ywać 132 to redirect <przekierować =przekierować ~ASP:ipf
wyboisty 88 bumpy, potholed
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
trzynasto-|let|-ni 55 thirteen-year-old <letni #thirteen|year|(adjective)
przeciw-|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~NPFX:degree #|rain|(adjective)
futrz|-ak 52 furry animal (informal) <futro #|thing
porzekadło 115 saying
błyskać 78 to flash =błysnąć
ścielić 470 to make (a bed) =pościelić
bociek 658 stork (informal) <bocian
roz-|mieszczać 38 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
prze-|świetl|-ić 225 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
z-|drętwia|-ły 50 numb <zdrętwieć #||…-ed
o-|pak|-ować 10 to wrap up <pakować #all around
skocz|-ny 6 lively (music) <skok ~ADJ:ny
do-|liczać 259 to add (to the bill: do); (się) to make it add up <doliczyć =doliczyć ~ASP:ipf
pagoda 114 pagoda
z-|magazyn|-ować 10 to store <magazynować =magazynować #done
kobyła 126 mare
chiń|-szcz|-yzna 113 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 6 eloquent
za-|drżeć 624 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|mrużyć 15 to screw up (one’s eyes) <mrużyć =mrużyć #done
za-|kręt|-ka 1 screw cap <zakręcić ~NOM:ek
koł|-acz 54 round cake for feast days <koło ~SFX:tool
z-|równ|-ywać 174 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 28 to be fussy (informal) <brzydzić
semestr|-alny 0 term, semester <semestr ~INTL:alny
za-|korzen|-ić 117 (się) to take root <korzeń =zakorzeniać #make||(verb)
bez-|trosk|-a 24 carefree mood <troska #without|care
dziob|-ak 52 platypus <dziób #|thing
prze-|mocz|-yć 15 to soak through <moczyć #through
zaokrąglać 23 to round (up, down); to round off <zaokrąglić =zaokrąglić
s-|po-|żyw|-cz|-ak 17 corner shop, grocer’s (informal) <spożywczy #||||thing
werwa 5 verve
zbawiać 28 to save, to redeem <zbawić =zbawić
chojrak 16 tough guy, show-off (informal)
u-|rzeczyw|-istn|-iać 19 to make real, to put into effect <urzeczywistnić =urzeczywistnić ~ASP:ipf #|||keep …ing
szczotk|-ować 109 to brush <szczotka ~VRB:ować
wiater|-ek 29 light breeze <wiatr ~DIM:m
prze-|ganiać 23 to chase away; to outrun <przegonić =przegonić ~ASP:ipf
u-|życzać 19 to lend, to let use (somebody something: DAT GEN) <użyczyć =użyczyć ~ASP:ipf
przełykać 23 to swallow =przełknąć
mleć 870 to grind, to mince (in everyday speech often mielić) =zemleć
do-|noś|-ny 6 loud, resounding <donosić ~ADJ:ny #as far as|carry
schizofren|-ik 16 schizophrenic <schizofrenia #|one who
trudz|-ić 514 to trouble (bookish); (się) to take the trouble (bookish) <trud #|(verb)
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
śniady 409 swarthy
s-|kulić 177 to hunch; (się) to huddle, to curl up <kulić =kulić #together
po-|szperać 60 to rummage, to dig around <szperać =szperać #a while
za-|grzać 227 to warm up; (się) to get warm <grzać =zagrzewać #done
o-|ciągać 28 (się) to dawdle, to drag one’s feet (over: z) <ciągnąć #(faded)
ob-|gryzać 28 to gnaw, bite (one’s nails) <obgryźć =obgryźć ~ASP:ipf #all around|bite
przy-|chylać 77 to tilt towards; (się) to agree, to be inclined to agree (to: do) <przychylić =przychylić ~ASP:ipf
roz-|pamięt|-ywać 174 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
hydrant 9 fire hydrant
s-|tulić 179 (pysk) to shut (one’s trap) (rude) <tulić #together
dach|-ować 109 to overturn (of a car) <dach ~VRB:ować
gaz|-ować 75 to carbonate (a drink); to gas <gaz ~VRB:ować
turkus 3 turquoise
kręg|-owiec 414 vertebrate <kręg #vertebra|the … one
za-|dręczać 28 to torment, plague <dręczyć #to death
ob-|gadać 97 to talk over; to talk (about somebody) behind their back (both informal) <gadać =obgadywać #all around
Szopen 58 Chopin (the Polish spelling)
u-|baw|-ić 143 to amuse (greatly); (się) to have a good laugh <bawić #done
wy-|egzekwować 91 to enforce <egzekwować =egzekwować ~ASP:pf
po-|różn|-ić 41 to set at odds; (się) to fall out <różnić #make
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 121 to fly in <latać =wlecieć ~ASP:ipf #in
kseno-|fob 49 xenophobe <ksenofobia #foreign|fear
za-|walać 28 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
Algier|-czyk 16 Algerian <Algier ~SFX:inhab
gekon 68 gecko
na-|patrz|-eć 236 (się) to look one’s fill (at: na) <patrzeć #one’s fill
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
pobłażać 28 to indulge, to be lenient with
po-|mniej|-sz|-ać 38 to reduce, to make smaller; to belittle <pomniejszyć =pomniejszyć ~ASP:ipf #|||keep …ing
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 74 to drill (a hole) <wiercić =wiercić #out
czworo-|noż|-ny 0 four-legged <noga ~ADJ:ny #four|leg
agitator 25 agitator
o-|budować 10 to enclose, to build a casing around <budować #around
tokij|-ski 7 Tokyo, of Tokyo <Tokio ~ADJ:ski
po-|brudz|-ić 272 to make dirty, soil; (się) to get dirty <brudzić =brudzić #done
za-|absorbować 10 to absorb <absorbować =absorbować #done
na-|pomp|-ować 10 to pump up, to inflate <pompować =pompować #full
przy-|piln|-ować 91 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
po-|segregować 57 to sort (rubbish, papers) <segregować =segregować ~ASP:pf
Korean|-ka 1 Korean (woman) <Koreańczyk ~SFX:fem
snob 480 snob
natarczywy 43 pushy, insistent
trwonić 1120 to squander
poturbować 57 to rough up
jedn|-ać 22 to reconcile; to win over <jeden =pojednać #|(verb)
pływ|-acz|-ka 1 swimmer (a woman) <pływak ~SFX:fem
pajęcz|-ak 52 arachnid <pająk #|thing
wiosł|-ować 104 to row, to paddle <wiosło ~VRB:ować
semafor 42 railway signal
wycieńczyć 15 to exhaust, to emaciate
wkradać 22 (się) to creep in =wkraść
po-|śpiesz|-ny 6 fast (of a train); hurried <pośpiech ~ADJ:ny
falsyfikat 9 forgery, fake
z-|szyw|-acz 54 stapler <zszywać ~SFX:tool
s-|policzk|-ować 10 to slap in the face <policzkować =policzkować #done|cheek
s-|kalecz|-yć 15 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
roz-|drażni|-ony 31 irritated <rozdrażnić ~PART:ny
pseudo-|nauk|-a 24 pseudoscience <nauka #sham|science
z-|gryźć 444 to bite through, to crack (a nut) <gryźć #done
mknąć 550 to speed along
giąć 747 to bend =zgiąć
s-|po-|żyć 102 to consume, to eat (formal) <żyć =spożywać #done|(faded)
wy-|ławiać 76 to fish out <wyłowić =wyłowić ~ASP:ipf
suseł 1082 ground squirrel (spać jak suseł: to sleep like a log)
Kanadyj|-ka 1 Canadian (woman) <Kanadyjczyk ~SFX:fem
wpędzać 23 to drive somebody (into debt, despair: w) =wpędzić
u-|ogól|-n|-iać 19 to generalise <uogólnić =uogólnić ~ASP:ipf #|||keep …ing
za-|głodz|-ić 243 to starve (to death) <głodzić =głodzić #to death
prze-|ludn|-iony 31 overpopulated <lud #too much|people
za-|trzas|-nąć 186 to slam shut; (się) to slam shut; to lock oneself in, out <trzasnąć =zatrzaskiwać #shut
nad-|staw|-iać 28 to hold out; (uszu) to prick up (one’s ears) <nadstawić =nadstawić ~ASP:ipf #||keep …ing
komis 3 second-hand shop
wz-|broni|-ony 31 forbidden (on signs) <wzbronić ~PART:ny
chłod|-nik 17 cold beetroot soup <chłodny ~SFX:nik
za-|nurk|-ować 67 to dive <nurkować =nurkować #starting
konwertować 12 to convert (a file) =przekonwertować
spowić 431 to shroud, to swathe =spowijać
Węgier|-ka 1 Hungarian (woman) <Węgier ~SFX:fem
wy-|dych|-ać 259 to breathe out, to exhale #out|breathe|(verb)
wskrzeszać 23 to bring back to life =wskrzesić
serwis|-ant 34 service technician <serwis #|one who
z-|nie-|kształc|-ać 11 to distort, to deform <zniekształcić =zniekształcić ~ASP:ipf #make|not|shape|(verb)
s-|plunąć 178 to spit <plunąć #(faded)
skunks 68 skunk
od-|ruch|-owy 0 reflex, instinctive <odruch ~ADJ:owy
prząść 998 to spin (thread)
roztropny 6 prudent, sensible
Norweż|-ka 1 Norwegian (woman) <Norweg ~SFX:fem
koledż 72 college
roz-|lec 340 (się) to ring out, to be heard (of a sound) =rozlegać #outwards|lie
roze-|zna|-ć 37 (się) to get one’s bearings (in: w) <znać #apart
od-|mierz|-ać 199 to measure out <odmierzyć =odmierzyć ~ASP:ipf #||keep …ing
dziewięcioro 217 nine (children, or a mixed group) <dziewięć
wy-|sikać 60 (się) to have a pee (informal) <sikać #done
gawędz|-ić 514 to chat <gawęda #|(verb)
prze-|milczać 38 to pass over in silence, to keep quiet about <przemilczeć =przemilczeć ~ASP:ipf
wy-|kluw|-ać 78 (się) to hatch <wykluć =wykluć ~ASP:ipf #out|peck|(verb)
za-|rumien|-ić 312 (się) to blush; to brown (of food) <rumienić =rumienić #done
praw|-o-|stron|-ny 0 right-hand, on the right <strona ~CMP:compound #right||side
apodyktyczny 0 domineering
przygnębiać 78 to depress =przygnębić
s-|tęsknić 451 (się) to miss (somebody) badly (za: INS) <tęsknić #done
z-|bocz|-yć 15 to turn off, to stray (from: z) <bok =zbaczać #off|side|(verb)
papuż|-ka 1 budgie, little parrot <papuga ~DIM:fn
rozpakowywać 293 to unpack, unwrap; (się) to unpack (one’s things) =rozpakować
powieści|-o-|pisarz 32 novelist <powieść ~CMP:compound #novel||writer
obskurny 6 shabby, squalid
rozpostrzeć 602 to spread out (bookish) =rozpościerać
roz-|rzedz|-ić 61 to dilute, to thin <rzadki =rozrzedzać ~VRB:ić #apart|thin
przy-|musz|-ać 76 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf #||keep …ing
komercja 2 commercialism
po-|instruować 57 to instruct <instruować =instruować ~ASP:pf
na-|trzeć 266 to rub (with: INS); to attack (na) <trzeć =nacierać #onto
szperać 23 to rummage, to dig around =poszperać
spłukiwać 1063 to rinse off, flush =spłukać
w-|słuch|-iwać 364 (się) to listen intently (to: w) <wsłuchać =wsłuchać ~ASP:ipf
nie-|cierp|-liw|-ić 385 to try (somebody’s) patience; (się) to grow impatient <niecierpliwy =zniecierpliwić ~VRB:ić
portmonetka 1 purse (for coins)
u-|malować 57 to make up (a face); (się) to put on make-up <malować #done
wy-|pytać 60 to question (about: o) <pytać =wypytywać #out
po-|macać 60 to feel, to touch (with the hands) <macać #done
rent|-owny 6 profitable <renta ~ADJ:ny #yield
sześć|-dziesiąt|-ka 1 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
do-|cisnąć 186 to press down, to tighten <cisnąć =dociskać #to the end
cich|-nąć 382 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
dewastować 256 to vandalise, to wreck =zdewastować
ujadać 28 to yap, to bark
jagnię 150 lamb (the animal)
tłocz|-ny 6 crowded <tłok ~ADJ:ny
z-|bacz|-ać 23 to turn off, to stray (from: z) <zboczyć =zboczyć ~ASP:ipf #off|side|(verb)
mandaryński 7 Mandarin
od-|dzwan|-iać 22 to call back <dzwonić =oddzwonić #back|ring
kieszon|-k|-owiec 108 pickpocket <kieszonka ~SFX:agent
przyganiać 22 (komuś) to find fault with (old-fashioned) <nagana
u-|podobać 97 (upodobać sobie) to take a liking to <podobać #(faded)
u-|miejsc|-awiać 38 to place, to locate <umiejscowić =umiejscowić ~ASP:ipf #(faded)|place|keep …ing
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
duszny 6 stuffy, close
u-|knuć 102 to hatch (a plot) <knuć =knuć #done
po-|spacer|-ować 67 to go for a stroll <spacerować #a while
u-|nie-|win|-n|-iać 78 to acquit, to clear <uniewinnić =uniewinnić ~ASP:ipf #make|not|guilt||keep …ing
o-|słup|-ieć 165 to be dumbfounded <słup #done||(verb)
na-|słuchać 60 (się) to have heard a lot (of: GEN), to have one’s fill of listening <słuchać #one’s fill
u-|twardz|-ać 76 to harden <utwardzić =utwardzić ~ASP:ipf #||keep …ing
na-|o-|gląd|-ać 60 (się) to have watched, to have seen a lot (of: GEN) <oglądać #one’s fill
żer 30 feeding, food (of wild animals)
gnieść 755 to crumple; to knead =pognieść
roz-|tapi|-ać 28 to melt; (się) to melt away <roztopić =roztopić ~ASP:ipf #apart|melt|(verb)
kursywa 5 italics
na-|wilż|-yć 557 to moisturise, to humidify =nawilżać #full|moist|(verb)
nie-|roze-|rw|-alny 0 inseparable ~INTL:alny #not|apart|tear
obój 122 oboe
piwonia 2 peony
degradować 256 to demote; to degrade =zdegradować
nastroić 146 to tune; to put in a mood =nastrajać
pan|-iczny 0 panic, panicky <panika ~INTL:yczny
za-|ginać 23 to bend, to fold <zagiąć =zagiąć ~ASP:ipf
materialist|-yczny 0 materialistic <materialista ~INTL:yczny
po-|plam|-ić 187 to stain <plamić =plamić #all over
asertywny 0 assertive
na-|giąć 880 to bend (the rules) <giąć =naginać #(faded)
od-|chudz|-ić 61 to slim down; (się) to slim, to lose weight <chudy =odchudzać ~VRB:ić #make
u-|sychać 62 to wither <uschnąć =uschnąć ~ASP:ipf
forem|-ka 1 (biscuit) cutter, little mould <forma ~DIM:fn
za-|prze-|stawać 629 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
nie-|do-|żyw|-iony 31 undernourished <żywić #not|to the end|feed
dyszeć 140 to pant
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
od-|wlec 919 to put off, to delay; (się) to be delayed <wlec =odwlekać #off
prze-|obraż|-ać 23 to transform; (się) to change (into: w) <przeobrazić =przeobrazić ~ASP:ipf #||keep …ing
powidła 585 plum butter, thick plum jam
kąsać 28 to bite =ukąsić
wy-|wi|-jać 23 (czymś) to wave about, to swing; to turn (inside out) <wywinąć =wywinąć ~ASP:ipf #out|wind|keep …ing
nadwyrężyć 15 to strain, to overtax =nadwyrężać
po-|ręcz|-ny 6 handy <ręka ~ADJ:ny #(faded)|hand
wy-|męcz|-yć 123 to tire out <męczyć
na-|pędzić 201 to drive; to give (someone a fright) <pędzić =napędzać #|drive
licz|-eb|-nik 17 numeral <liczba ~SFX:nik
grząd|-ka 1 flower bed, vegetable bed <grzęda #bed|little
za-|taj|-ać 23 to conceal, to withhold <zataić =zataić ~ASP:ipf #(faded)|secret|(verb)
roz-|zł|-ośc|-ić 350 to make angry; (się) to get angry <złościć =złościć #starting
oferma 5 loser, clumsy person (informal)
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|ostrożny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 102 to pierce <kłuć #through
o-|ślepi|-ający 18 blinding, dazzling <oślepić ~PART:acy
mżawka 1 drizzle
od-|wozić 921 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
prze-|słan|-iać 28 to obscure, to cover <przesłonić =przesłonić ~ASP:ipf #across|cover|keep …ing
dociec 328 to find out, to get to the bottom of (bookish) =dociekać
u-|żądlić 1147 to sting <żądlić =żądlić #done
elektronik 16 electronics engineer
niezdar|-a 27 clumsy person <niezdarny
bacz|-ny 6 watchful, attentive <baczyć ~ADJ:ny
prze-|świetl|-ać 76 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf #||keep …ing
za-|błądz|-ić 201 to lose one’s way <błądzić =błądzić #(faded)
cukrz|-yk 16 diabetic <cukier #sugar|one who
poduszk|-owiec 110 hovercraft <poduszka #cushion|the … one
tornister 213 satchel
czaszk|-owy 0 cranial, of the skull <czaszka ~ADJ:owy
u-|patrzyć 123 (sobie) to set one’s sights on <patrzyć =upatrywać #(faded)
wy-|leg|-iwać 364 (się) to lie about, to lounge (in bed) <leżeć #to the end|lie|keep …ing
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 98 to go rusty <rdzewieć =rdzewieć #over
po-|fatyg|-ować 67 (się) to take the trouble (to come, to go) <fatygować =fatygować #done
wielgachny 0 whopping (informal) <wielki
uśmierzyć 112 to relieve (pain), to quell =uśmierzać
po-|szybować 67 to soar <szybować =szybować ~ASP:pf
opleść 309 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
wy-|słow|-ić 627 (się) to express oneself, to find the words <słowo #out||(verb)
przy-|słon|-ić 1016 to cover partly, to obscure <zasłonić =przysłaniać #a little|cover|(verb)
dźgać 23 to stab, jab =dźgnąć
winszować 103 to congratulate (old-fashioned)
cykoria 2 chicory
za-|negować 10 to deny, to negate <negować =negować #done
łkać 23 to sob
wy-|najd|-ować 263 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
londyń|-czyk 16 Londoner <Londyn ~SFX:inhab
za-|chmurz|-ony 31 overcast, cloudy <zachmurzyć ~PART:ny
prze-|czesać 999 to comb; to search thoroughly <czesać =przeczesywać #through
ortodont|-yczny 0 orthodontic <ortodonta ~INTL:yczny
przy-|słuch|-iwać 364 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
poderżnąć 90 (gardło) to slit =podrzynać
fatyga 64 trouble, bother (that somebody goes to)
z-|szyw|-ka 1 staple <zszyć ~NOM:ek
o-|bywać 22 (się) to do, to manage (without: bez) <obyć =obyć ~ASP:ipf
Laponia 40 Lapland
obrzezać 37 to circumcise
wyjrzeć 624 to look out
akt|-ówka 1 briefcase <akta ~SFX:owka #files|thing
płask|-o-|stop|-ie 79 flat feet <stopa ~CMP:compound #flat||foot
beletrystyka 24 fiction (books)
szurać 28 to shuffle, to scrape
lokomocja 2 locomotion (środek lokomocji: means of transport)
u-|śmiać 227 (się) to have a good laugh <śmiać #done
trzy-|lat|-ek 81 three-year-old <lato #three|year|one who
indo-|europej|-ski 7 Indo-European <europejski ~CMP:compound #Indian|Europe|of …
wy-|doić 555 to milk <doić =doić #done
gimnast|-ycz|-ka 1 gymnast (a woman) <gimnastyk ~SFX:fem
parano|-ik 16 paranoiac <paranoja #|one who
żwawy 43 brisk, spry
tresować 75 to train (an animal) =wytresować
osika 24 aspen
za-|areszt|-ować 57 to arrest <aresztować =aresztować #done
przy-|równ|-ywać 132 to compare, to liken (to: do) <przyrównać =przyrównać ~ASP:ipf
u-|kąsić 124 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
wyładowywać 132 to unload =wyładować
w-|tapi|-ać 23 to melt into; (się) to blend in <wtopić =wtopić ~ASP:ipf #in|melt|(verb)
wy-|siad|-ywać 274 to sit on (eggs); to sit about <siedzieć ~ASP:ipf #to the end
ob-|żerać 22 (się) to pig out (on: INS) (crude) <obeżreć =obeżreć ~ASP:ipf
wy-|grzewać 23 (się) to bask, to warm oneself <grzać #to the end
u-|prać 611 to wash (clothes) <prać =prać #done
turlać 28 to roll; (się) to roll about
u-|zbrajać 38 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
z-|więd|-ły 50 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
prze-|słodz|-ić 442 to put too much sugar in <słodzić #too much
prze-|gadać 129 to talk (the night) away; to out-talk <gadać #through
sinus 71 sine
umarzać 619 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 57 to prepare, to get ready; (się) to get (oneself) ready <szykować =szykować ~ASP:pf
jabłecz|-nik 17 apple cake <jabłko ~SFX:nik
jęknąć 80 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
roz-|leg|-ać 22 (się) to ring out, to be heard (of a sound) <rozlec =rozlec ~ASP:ipf #outwards|lie|(verb)
u-|skarż|-ać 77 (się) to complain (about: na) <skarżyć ~ASP:ipf #(faded)||keep …ing
ideal|-izować 75 to idealise <ideał ~VRB:ować
u-|lot|-n|-ić 275 (się) to evaporate, to escape (of gas); to vanish, to slip away <lotny =ulatniać ~VRB:ić #away
za-|sztylet|-ować 10 to stab to death (with a dagger) <sztylet ~VRB:ować #to death
za-|trąb|-ić 143 to blow (a trumpet); to hoot <trąbić =trąbić #starting
nie-|do-|widz|-ieć 423 to have poor eyesight <widzieć #not|to the end|see|(verb)
paplać 944 to prattle, to blab (informal)
wy-|ganiać 23 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 57 to amend (a law) <nowelizować =nowelizować ~ASP:pf
w-|pląt|-ywać 234 to entangle; (się) to get mixed up (in: w) <wplątać =wplątać ~ASP:ipf
lunąć 219 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
krztusić 821 (się) to choke, to splutter (on: INS) =zakrztusić
schylić 179 to bow (one’s head); (się) to bend down =schylać
węszyć 318 to sniff about, to nose around
roz-|żarz|-yć 123 to make glow <żar =rozżarzać #getting going||(verb)
garnąć 744 (się) to cling (to), to be drawn (to)
koci-|mięt|-ka 1 catnip <mięta ~DIM:fn #cat’s|mint
s-|kalibrować 10 to calibrate <kalibrować =kalibrować ~ASP:pf
z-|mocz|-yć 15 to wet, soak <moczyć =moczyć #done
o-|głup|-ić 44 to make stupid, to dull <głupi =ogłupiać ~VRB:ić #make
szturchać 28 to poke, to nudge
sójka 1 jay
Grecz|-ynka 1 Greek (woman) <Grek ~SFX:fem
grodzić 761 to fence =ogrodzić
za-|świadcz|-ać 78 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf #||keep …ing
za-|marz|-ły 50 frozen <zamarznąć ~PART:ly #over|freeze|that has …
w-|drapać 189 (się) to clamber up (onto: na) <drapać =wdrapywać #up
Belgij|-ka 1 Belgian (woman) <Belgia ~SFX:fem
nie-|sta|-ły 50 changeable, inconstant <stały ~ADJ:neg
brodzić 477 to wade
przestrzec 584 to warn (against: przed) =przestrzegać
pchl|-i 55 flea (pchli targ: flea market) <pchła
feminista 36 feminist (a man)
wy-|gad|-any 0 glib, never lost for words (informal) <gadać ~PART:ny #out
u-|aktualn|-iać 76 to update <uaktualnić =uaktualnić ~ASP:ipf #make|current|keep …ing
bekać 28 to burp (informal)
model|-arz 32 model maker <model ~SFX:arz
schylać 28 to bow (one’s head); (się) to bend down =schylić
we-|tk|-nąć 90 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
pod-|puszczać 22 to egg on, to trick (informal) <podpuścić =podpuścić ~ASP:ipf
wiwatować 133 to cheer
zrzekać 77 (się) to renounce, give up =zrzec
igloo 51 igloo
za-|tweet|-ować 67 to tweet <tweetować =tweetować ~ASP:pf
Brazylij|-ka 1 Brazilian (woman) <Brazylijczyk ~SFX:fem
dent|-yst|-ka 1 dentist (a woman) <dentysta ~SFX:fem
prze-|chwał|-ka 1 boast <przechwalać ~NOM:ek
len|-ić 539 (się) to laze about <leń #|(verb)
kłót|-liwy 43 quarrelsome <kłócić ~ADJ:liwy
od-|pokut|-ować 91 to atone for <pokutować =pokutować ~ASP:pf
prze-|ścignąć 80 to outstrip, to outrun <ścigać =prześcigać #past
po-|gnieść 309 to crumple <gnieść =gnieść #done
uśmierzać 62 to relieve (pain), to quell <uśmierzyć =uśmierzyć
sond|-ować 104 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 147 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
za-|gar|-niać 23 to grab, to seize; to sweep up <zagarnąć =zagarnąć ~ASP:ipf #to a place|gather|keep …ing
wosk|-ować 75 to wax <wosk =nawoskować ~VRB:ować
instynkt|-owny 0 instinctive <instynkt ~ADJ:ny
bulgotać 671 to bubble, to gurgle
za-|kłopot|-any 0 embarrassed, puzzled <zakłopotać ~PART:ny #make|trouble
baseballista 36 baseball player
nie-|ostrożn|-ość 8 carelessness <ostrożność ~ADJ:neg
za-|klin|-ować 10 to jam, to wedge; (się) to jam, to get stuck <klin ~VRB:ować #done
waria|-cki 7 crazy, madcap <wariat ~ADJ:ski
smykałka 1 knack (informal)
żółt|-o-|dziób 1270 greenhorn <dziób ~CMP:compound #yellow||beak
kopul|-ować 137 to copulate (formal) <kopulacja ~VRB:ować #copulate
za-|rwać 593 (noc) to stay up (all night); (się) to collapse <rwać =zarywać #(faded)
diabetyk 16 diabetic
za-|pład|-n|-iać 76 to fertilise, to impregnate <zapłodnić =zapłodnić ~ASP:ipf #|||keep …ing
do-|wierz|-ać 77 to trust, to believe (DAT; mostly: nie dowierzać) <wierzyć ~ASP:ipf #(faded)||keep …ing
skorek 119 earwig
z-|dmuch|-nąć 269 to blow out (a candle) <dmuchnąć #off
za-|schnąć 1224 to dry up <schnąć =zasychać #done
u-|now|-o-|cześ|-n|-iać 38 to modernise <unowocześnić =unowocześnić ~ASP:ipf #|||||keep …ing
pn|-iak 17 tree stump <pień #|thing
pod-|kusić 358 to tempt <kusić #(faded)
po-|kruszyć 123 to crumble, to crush; (się) to crumble <kruszyć =kruszyć ~ASP:pf
leźć 838 to trudge, crawl (informal)
prze-|dłuż|-acz 54 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
za-|hartować 10 to toughen, to harden; (się) to toughen oneself <hartować =hartować #done
nie-|pociesz|-ony 31 disconsolate <pocieszyć ~ADJ:neg #not|comfort|…-ed
o-|snuć 431 to base (a story on); to shroud <snuć
kopi|-arka 1 photocopier <kopiować ~SFX:tool
we-|trzeć 1159 to rub in <trzeć =wcierać
pół-|wiecz|-e 101 half a century <wiek #half|century
z-|głodn|-ieć 98 to get hungry <głodnieć =głodnieć ~VRB:eć #done|hungry|become
szydeł|-ko 53 crochet hook <szydło #awl|little
przy-|długi 220 rather too long <długi #a little
po-|targać 129 to ruffle (hair); to tear to pieces <targać #all over
falafel 740 falafel
za-|śnież|-ony 31 snow-covered <śnieg #over|snow|(adjective)
trut|-ka 1 poison (for rats) <truć ~NOM:ek
w-|depnąć 80 to step in (something nasty) <deptać
od-|wdzięcz|-ać 77 (się) to repay, to return a kindness (to: DAT) <odwdzięczyć =odwdzięczyć ~ASP:ipf #back|thanks|keep …ing
po-|przysiąc 583 to vow, to swear <przysiąc #done
obrzydzić 61 to put (someone) off =obrzydzać
na-|ostrz|-yć 123 to sharpen <ostrzyć =ostrzyć #done
po-|trzeć 266 to rub <trzeć =pocierać #a little
za-|ślep|-iać 22 to blind (to the truth) <zaślepić =zaślepić ~ASP:ipf #||keep …ing
strach|-liwy 43 timid, easily scared <strach ~ADJ:liwy
tatuować 75 to tattoo =wytatuować
droż|-eć 195 to go up in price <drogi ~VRB:eć
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
za-|wędrować 67 to wander, to end up (somewhere) <wędrować #to a place
roz-|drażnić 41 to irritate, to annoy <drażnić #(faded)
o-|nie-|śmiel|-ić 177 to intimidate, to make shy <śmiały =onieśmielać #make|not|bold
za-|męcz|-yć 123 to torment to death; to wear out <męczyć =zamęczać #to death
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
za-|triumf|-ować 67 to triumph <triumfować =triumfować #done
Estoń|-czyk 16 Estonian (a man) <Estonia ~SFX:inhab
awantur|-ować 103 (się) to make a scene, to brawl <awantura ~VRB:ować
odgadywać 174 to guess (rightly) =odgadnąć
u-|lepić 187 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 193 quick
Europej|-ka 1 European (woman) <Europejczyk ~SFX:fem
po-|puścić 244 to loosen; to let up <puścić =popuszczać #a little|let go
plam|-ić 402 to stain <plama =poplamić #|(verb)
miauczeć 369 to miaow =zamiauczeć
dziergać 76 to knit, to crochet
stękać 28 to groan, to moan =stęknąć
po-|sklejać 129 to stick back together (piece by piece) <sklejać #one by one
schładzać 76 to chill, cool =schłodzić
protekcjonalny 0 patronising
prze-|jadać 28 to spend on food; (się) to overeat <przejeść =przejeść ~ASP:ipf
bez-|czyn|-ny 0 idle, inactive <czynny ~ADJ:neg #without
po-|dept|-ać 435 to trample <deptać =deptać #all over|tread|(verb)
koł|-ować 109 to circle; to taxi (of a plane) <koło ~VRB:ować
portier|-nia 39 porter’s lodge <portier ~SFX:place
traszka 1 newt
w-|ślizgnąć 80 (się) to slip in, to sneak in <ślizgać =wślizgiwać #in
wy-|taczać 38 to roll out; to bring (a case against: DAT); (się) to roll out, to stagger out <wytoczyć =wytoczyć ~ASP:ipf
agrest 85 gooseberry
schlebiać 28 to flatter
wy-|lansować 10 to launch, to make popular <lansować =lansować #out
płoć 311 roach (a fish)
przy-|szy|-wać 76 to sew on <przyszyć =przyszyć ~ASP:ipf #onto|sew|keep …ing
s-|kład|-owy 0 component, constituent <skład ~ADJ:owy
karcić 790 to scold, reprimand =skarcić
pod-|nóż|-ek 20 footstool <noga ~NPFX:place #under|foot|(noun)
rżeć 1035 to neigh
z-|droż|-eć 98 to go up in price <drożeć =drożeć ~ASP:pf
od-|sta|-ć 349 to stand (one’s time in a queue); to settle (of a liquid) <stać #the full time
od-|tłuszcz|-ony 31 skimmed, low-fat <odtłuścić ~PART:ny #off|fat
w-|cierać 28 to rub in <wetrzeć =wetrzeć ~ASP:ipf
sekund|-ka 1 a second, a moment <sekunda ~DIM:fn
krakać 817 to caw
skin|-ienie 4 nod, beck <skinąć ~NOM:vn
widny 6 bright, well lit
za-|kradać 77 (się) to sneak in, to steal up <zakraść =zakraść ~ASP:ipf
uszczypnąć 70 to pinch <szczypać =szczypać
liz|-nąć 842 to lick (once) <lizać =lizać ~VRB:once #lick|once
bez-|ustan|-ny 0 incessant ~ADJ:ny #without|stop
szron 3 (hoar) frost
roz-|pruć 102 to unpick, to rip open; (się) to come apart at the seams <pruć =rozpruwać #apart
instruować 75 to instruct =poinstruować
Tallinn 250 Tallinn
akwizytor 25 door-to-door salesman
przy-|właszcz|-ać 23 (przywłaszczać sobie) to help oneself to, to take unlawfully <przywłaszczyć =przywłaszczyć ~ASP:ipf #to|own|(verb)
szemrać 1091 to murmur; to grumble
ode-|spać 567 to catch up on sleep after, to sleep off <spać =odsypiać #back
wz-|gardzić 272 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 38 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
wy-|dąć 1189 to puff out, to fill (a sail) <dąć #out|blow
fajrant 9 knocking-off time (informal)
czatować 104 to lie in wait (for: na); to chat online
żur 30 sour rye soup
perfekcjonista 36 perfectionist
s-|tward|-nieć 165 to harden <twardy ~VRB:eć #make|hard
roz-|wesel|-ać 78 to cheer up; (się) to cheer up <rozweselić =rozweselić ~ASP:ipf #||keep …ing
muzyk|-ować 151 to make music <muzyka ~VRB:ować
prosię 150 piglet
u-|lecieć 194 to fly off; to slip (one’s mind) <lecieć =ulatywać #away
nad-|u-|ży|-ć 158 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
głusz|-yć 238 to muffle, to deafen <głuchy ~VRB:ić
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 98 (się) to age, grow older <starzeć =starzeć #done
pisnąć 271 to give a squeak <piszczeć =piszczeć
żółk|-nąć 1269 to turn yellow <żółty =pożółknąć ~VRB:eć #yellow|become
wy-|prasować 57 to iron <prasować =prasować ~ASP:pf
biwak|-ować 109 to camp <biwak ~VRB:ować
Lublana 106 Ljubljana
ob-|wieszcz|-ać 19 to announce, to proclaim <obwieścić =obwieścić ~ASP:ipf #all around|news|(verb)
po-|tro|-ić 146 to treble, to triple; (się) to treble, to triple <troje #make|three|(verb)
plusk 13 splash <pluskać
ta|-nieć 195 to come down in price <tani ~VRB:eć
mandolina 5 mandolin
s-|pełznąć 608 (na niczym) to come to nothing; to crawl down <pełznąć #down
za-|podziać 227 to mislay; (się) to go missing <podziać #(faded)
u-|ś-|cisk|-ać 60 to hug <ściskać #done|together|press|(verb)
ob-|lodz|-ić 61 to cover with ice; (się) to ice over <lód #all over|ice|(verb)
rzodkiew 379 radish, daikon
za-|mieść 309 to sweep up <mieść =zamiatać #all over
włóczka 1 knitting yarn
reper|-acja 2 repair (old-fashioned) <reperować ~INTL:cja
prze-|ładow|-ywać 274 to overload; to reload <przeładować =przeładować ~ASP:ipf
roz-|gniew|-ać 129 to anger; (się) to get angry <gniewać =gniewać #starting
z-|bojkot|-ować 57 to boycott <bojkotować =bojkotować #done
prze-|konwertować 57 to convert (a file) <konwertować =konwertować #(faded)
piknik|-owy 0 picnic <piknik ~ADJ:owy
oporządzić 201 to see to, to clean (animals, a flat)
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
o-|strzyc 935 to cut (somebody’s hair), to shear; (się) to have one’s hair cut <strzyc =strzyc #done
za-|stygnąć 353 to set (of jelly); to freeze (not move) <stygnąć =zastygać #done
roz-|trwonić 117 to squander <trwonić =trwonić ~ASP:pf
z-|bilansow|-any 0 balanced <zbilansować ~PART:ny
bez-|wład|-ny 0 limp, inert <władza ~ADJ:ny #without|power
od-|grzać 914 to heat up again <grzać =odgrzewać #again
za-|stygać 28 to set (of jelly); to freeze (not move) <zastygnąć =zastygnąć ~ASP:ipf
transformować 151 to transform
ustatkować 10 (się) to settle down
o-|władnąć 269 (kimś) to take hold of <władać #(faded)
dokuczyć 112 to tease, to annoy; to give trouble =dokuczać
anty-|materia 2 antimatter <materia #against|matter
pedant 34 pedant, stickler
pytaj|-nik 17 question mark <pytać ~SFX:nik #ask
prze-|rzedz|-ić 61 to thin out <rzadki =przerzedzać ~VRB:ić #(faded)|thin
remis|-ować 263 to draw (a match) <remis =zremisować ~VRB:ować
Dun|-ka 1 Dane (woman) <Duńczyk ~SFX:fem
prac|-oholik 16 workaholic <praca #work|-aholic
chlapać 326 to splash; (się) to splash about
za-|wyć 158 to howl <wyć =wyć #starting
prze-|ciąż|-ać 23 to overload <przeciążyć =przeciążyć ~ASP:ipf #too much|weight|(verb)
łg|-arz 32 liar <łgać ~SFX:arz
lemiesz 54 ploughshare
oszałamiać 78 to stun, to daze <oszołomić =oszołomić
warknąć 80 to growl, snarl =warczeć
nie-|takt 9 tactlessness, faux pas <takt ~ADJ:neg
cykada 33 cicada
s-|parz|-yć 123 to scald, to blanch; (się) to burn oneself; to burn one’s fingers (on: na) <parzyć #done
staw|-o-|nóg 1071 arthropod <staw ~CMP:compound #joint||leg
Irland|-ka 1 Irishwoman <Irlandia ~SFX:fem
współ-|ży|-ć 518 to live together, to coexist; to have sex (formal) <żyć #together|live
od-|żyw|-ić 44 to nourish <żywić =odżywiać #back
po-|krzep|-ić 44 to refresh, to cheer up <krzepić =krzepić ~ASP:pf
kulić 828 to hunch; (się) to huddle, to curl up =skulić
roz-|mroz|-ić 427 to defrost, to thaw <mrozić =rozmrażać #un-
nad-|ciąg|-nąć 80 to approach, to draw near <ciągnąć =nadciągać #approaching
s-|pudł|-ować 67 to miss (a shot) <pudłować =pudłować ~ASP:pf #done|a miss
emocjon|-ować 137 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
nad-|gonić 242 to catch up on <gonić =nadganiać #(faded)
dziob|-ać 326 to peck <dziób #|(verb)
konfiskować 279 to confiscate, to seize =skonfiskować
pod-|lizać 562 (się) to suck up (to: DAT) <lizać =podlizywać #up
prze-|pyt|-ywać 274 to question, to test (a pupil) <przepytać =przepytać ~ASP:ipf
ceber 213 tub, wooden pail (old word)
parsk|-nąć 70 to snort; (śmiechem) to burst out laughing <parskać =parskać ~VRB:once #snort|once
do-|ładow|-ywać 716 to top up (a phone) <doładować =doładować ~ASP:ipf
za-|les|-iać 28 to afforest <zalesić =zalesić ~ASP:ipf #full|forest|keep …ing
roz-|wiesz|-ać 38 to hang up, to put up (washing, posters) <rozwiesić =rozwiesić ~ASP:ipf #outwards|hang|keep …ing
rozszczepiać 28 to split =rozszczepić
szalet 9 public toilet
rupieć 1029 piece of junk (mostly plural)
za-|grzewać 128 to warm up; to spur on (to: do); (się) to get warm <zagrzać =zagrzać ~ASP:ipf
za-|pychać 28 to clog, to stuff <zapchać =zapchać ~ASP:ipf
wy-|próżn|-iać 28 to empty; (się) to empty one’s bowels <wypróżnić =wypróżnić ~ASP:ipf #out|empty
od-|ciskać 23 to leave (a print, a mark); to press out <odcisnąć =odcisnąć ~ASP:ipf
Egipcjan|-ka 1 Egyptian (woman) <Egipcjanin ~SFX:fem
wy-|haftować 57 to embroider <haftować =haftować #done
do-|pracow|-ywać 132 to refine, to perfect <dopracować =dopracować ~ASP:ipf
z-|relacjon|-ować 10 to report, to give an account of <relacjonować =relacjonować #done|report|(verb)
jedn|-o-|komórk|-owy 0 single-celled <komórka ~CMP:compound #one||cell
prze-|pchać 60 to unblock (a pipe); (się) to push one’s way through <pchać =przepychać #through
na-|tykać 77 (się) to come across, to run into (na) <natknąć =natknąć ~ASP:ipf
paw|-i 55 peacock’s <paw
ślep|-nąć 1099 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 28 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 80 to kneel down =klękać
przy-|patrzyć 73 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 257 to advise against <radzić =odradzać #against
na-|boż|-ny 6 pious <bóg ~ADJ:ny #on|God
łajba 5 (old) boat, tub (informal)
za-|aklimat|-yzować 67 (się) to settle in, to get used to a new place <aklimatyzować =aklimatyzować #done|climate
prze-|pytać 37 to question, to test (a pupil) <pytać =przepytywać #through
imperialista 36 imperialist
z-|restartować 91 to restart <restartować =restartować #done
wy-|siedl|-ać 76 to evict, to displace <wysiedlić =wysiedlić ~ASP:ipf #out|settle|(verb)
łaskotki 138 being ticklish; tickling
kłus 71 trot
prze-|szczepiać 76 to transplant, to graft <przeszczepić =przeszczepić ~ASP:ipf #across|graft
pochleb|-stwo 14 flattery <pochlebiać ~SFX:stwo #flatter|(noun)
bejsbol 468 baseball
od-|skoczyć 73 to jump aside, to jump back; to bounce off <skoczyć =odskakiwać #away
wrzasnąć 271 to yell out =wrzeszczeć
mur|-ować 75 to build in brick or stone <mur ~VRB:ować
wy-|szal|-eć 98 (się) to let off steam, to have one’s fling <szaleć #to the end
rozpust|-ny 6 debauched <rozpusta ~ADJ:ny
alkohol|-icz|-ka 1 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 396 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 20 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:number #two|thousand|(adjective)
do-|ręcz|-ać 62 to deliver, hand over <doręczyć =doręczyć ~ASP:ipf #||keep …ing
krzep|-ić 820 to refresh, to give strength <krzepa =pokrzepić #|(verb)
trzep|-otać 380 to flutter, to flap <trzepać #beat|(verb)
szydeł|-k|-ować 109 to crochet <szydełko ~VRB:ować #awl|little
pod-|kraść 436 to pilfer; (się) to sneak up <kraść =podkradać #secretly
fatyg|-ować 103 to trouble, to bother; (się) to go to the trouble, to bother <fatyga =pofatygować ~VRB:ować
firan|-a 5 net curtain (large) <firanka
s-|chrupać 390 to crunch up, to munch <chrupać =chrupać #done
igiel|-ny 0 needle’s (ucho igielne: the eye of a needle) <igła ~ADJ:ny
z-|rastać 28 (się) to grow together, to knit (of bones) <zrosnąć =zrosnąć ~ASP:ipf
wz-|braniać 22 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
waż|-ki 7 weighty <waga #weight|(adjective)
krzepa 5 strength, vigour (informal)
s-|peszyć 123 to disconcert, to put off; (się) to get flustered <peszyć =peszyć #done
za-|tłuc 448 to beat to death <tłuc #to death
z-|bled|-nąć 1234 to turn pale; to fade <blednąć =blednąć ~ASP:pf
pod-|de-|nerw|-ow|-any 0 on edge, a little nervous <zdenerwowany #a little||nerve||(adjective)
postradać 60 to lose (one’s mind, one’s life) (formal)
nadwyrężać 22 to strain, to overtax <nadwyrężyć =nadwyrężyć
o-|nie-|śmiel|-ać 78 to intimidate, to make shy <onieśmielić =onieśmielić ~ASP:ipf #make|not|bold
kran|-ówka 1 tap water (informal) <kran
z-|więdnąć 1263 to wither, wilt <więdnąć =więdnąć #done
od-|ciąż|-ać 19 to relieve, to take a load off <odciążyć =odciążyć ~ASP:ipf #off|weight|(verb)
od-|s-|prze-|dawać 571 to resell, to sell on <odsprzedać =odsprzedać ~ASP:ipf
ob-|lodz|-enie 4 icing, ice (on a road, on wings) <oblodzić ~NOM:vn #all over
s-|kombinować 67 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
gronostaj 209 stoat; ermine
czworo-|kąt|-ny 0 four-cornered <kąt ~ADJ:ny #four|corner
z-|ekran|-izować 57 to film (a book) <ekranizować =ekranizować #done
moskitiera 27 mosquito net
u-|jedn|-o-|lic|-ać 23 to standardise, to unify <ujednolicić =ujednolicić ~ASP:ipf #||||keep …ing
woln|-o-|cł|-owy 0 duty-free <cło ~CMP:compound #free||duty
urażać 22 to offend, to hurt <urazić =urazić
nie-|przy-|pad|-k|-owy 0 not accidental, deliberate <przypadkowy ~ADJ:neg
za-|grodzić 442 to bar (the way), to fence off <grodzić =zagradzać #shut
roztargniony 31 absent-minded
przy-|syp|-ać 200 to cover, to bury (with something loose) <sypać =przysypywać #onto
przelewki 138 (to nie przelewki) this is no joke
z-|rąbać 189 to chop down; to mess up (informal) <rąbać =rąbać ~ASP:pf
średn|-ik 17 semicolon <średni #middle|thing
nie-|pospolity 59 uncommon, remarkable <pospolity ~ADJ:neg
rzewny 6 wistful, mournful
wy-|próżn|-ić 202 to empty; (się) to empty one’s bowels <próżny =wypróżniać ~VRB:ić #out|empty
bez-|dyskusyj|-ny 0 indisputable <dyskusja ~ADJ:ny #without|discussion
roz-|gadać 129 to blab, to tell everybody; (się) to get talking, to talk on and on <gadać #outwards
sum 68 catfish
prężyć 238 to tense, to flex (one’s muscles); (się) to arch, to stand stiffly
ochot|-nicz|-ka 1 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 10 to filter <filtrować =filtrować #through
młócić 552 to thresh
cudz|-o-|ziem|-ka 1 foreigner (a woman) <cudzoziemiec ~SFX:fem
pochlebiać 22 (komuś) to flatter
gimnast|-yk 16 gymnast <gimnastyka #gymnastics|one who
umartwiać 28 (się) to mortify the flesh, deny oneself; to fret <martwić
muzyko|-log 164 musicologist <muzyka ~INTL:yka
wy-|smaż|-ony 31 well-done (of meat) <wysmażyć ~PART:ny #to the end|fry
wszystk|-o-|żer|-ny 0 omnivorous ~CMP:compound #everything||devour
rund|-ka 1 quick round <runda ~DIM:fn
za-|dławić 180 (się) to choke (on: INS) <dławić =dławić #starting
obwoluta 21 dust jacket
przy-|patr|-ywać 234 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
garb|-ić 402 (się) to slouch, to hunch <garb =zgarbić #|(verb)
po-|pędzić 980 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
u-|nic|-estwiać 38 to annihilate <unicestwić =unicestwić ~ASP:ipf #make|nothing|keep …ing
motek 20 ball (of wool), skein
hobbyst|-yczny 0 done as a hobby <hobby ~INTL:yczny #hobby|-ic
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
huśtać 28 to swing, rock (somebody); (się) to swing
prze-|pędzać 23 to chase away, to drive off <przepędzić =przepędzić ~ASP:ipf
śmietn|-isko 66 rubbish tip <śmieć #rubbish|ground
bez-|ołowi|-owy 0 unleaded <ołów ~ADJ:owy #without|lead
lud|-ny 6 populous, crowded <lud ~ADJ:ny
wy-|zięb|-ić 245 to let (a room, one’s body) get cold <ziąb #||(verb)
remanent 9 stocktaking
Szwajcar|-ka 1 Swiss (woman) <Szwajcar ~SFX:fem
za-|telefon|-ować 67 to telephone, to call <telefonować =telefonować #done
s-|konać 60 to die, to breathe one’s last <konać =konać ~ASP:pf
nudysta 36 nudist
rudz|-ik 52 robin (a small bird) <rudy ~DIM:m #ginger
szufla 255 shovel
u-|daremn|-iać 77 to thwart, to foil <udaremnić =udaremnić ~ASP:ipf #||keep …ing
piln|-ość 8 diligence <pilny ~SFX:osc #diligent
wy-|krzyk|-nąć 80 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
po-|żyw|-ić 180 (się) to have a bite to eat <żywić #done
na-|pal|-ić 177 to light the stove, to heat (a room: w); (się) to be mad keen (on: na) (informal) <palić #(faded)
do-|igrać 60 (się) to get what one was asking for <grać #as far as
Australij|-ka 1 Australian (woman) <Australijczyk ~SFX:fem
nie-|po-|ręcz|-ny 0 unwieldy, awkward <poręczny ~ADJ:neg #not|(faded)|hand
obibok 902 idler, layabout
za-|po-|czątkow|-ywać 234 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
zrzędzić 375 to grumble, nag
po-|kłonić 258 (się) to bow (to: DAT) <kłaniać #done
za-|mach|-nąć 80 (się) to swing (at) <machnąć #behind
materialista 36 materialist
arras 3 tapestry
roz-|toczyć 112 to spread, to unfold <toczyć =roztaczać #outwards
kas|-ownik 17 ticket validator <kasować ~SFX:nik
spowijać 22 to shroud, to swathe <spowić =spowić
z-|nie-|czul|-ić 56 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
zawieruszyć 73 to mislay; (się) to go missing, to get lost
licencjon|-ować 75 to license <licencja ~VRB:ować
na-|chyl|-ać 28 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf #||keep …ing
ob-|wiąz|-ać 907 to tie round <wiązać =obwiązywać
prze-|ciec 328 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
ględzić 375 to waffle, to drone on (informal)
s-|kompensować 10 to make up for, to compensate <kompensować =kompensować ~ASP:pf
kapelus|-ik 17 little hat <kapelusz ~DIM:m
nastrajać 22 to tune; to put in a mood <nastroić =nastroić
na-|oliw|-ić 187 to oil <oliwa #||(verb)
prze-|kąsić 438 to have a bite, to snack <kąsać #a little
za-|nucić 224 to hum (a tune) <nucić =nucić #starting
s-|format|-ować 10 to format <formatować =formatować #done
niebinarny 0 non-binary
sknera 432 miser (informal)
z-|moknąć 1255 to get wet (in the rain) <moknąć =moknąć ~ASP:pf
takt|-owny 6 tactful <takt ~ADJ:ny
roz-|siąść 441 (się) to settle down comfortably, to sprawl (in a chair) <siąść #outwards
wz-|lecieć 194 to fly up, to soar <lecieć #up
przy-|garniać 77 to take in, to give a home to; to hug <przygarnąć =przygarnąć ~ASP:ipf #to|gather
rozbawiać 22 to amuse, make laugh =rozbawić
wędzić 1161 to smoke (fish, meat) =uwędzić
o-|parz|-yć 15 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
Serb|-ka 1 Serb (woman) <Serb ~SFX:fem
u-|lat|-ywać 121 to fly off; to slip (one’s mind) <ulecieć =ulecieć ~ASP:ipf
słon|-ica 26 female elephant <słoń ~SFX:fem
w-|tłacz|-ać 76 to force in, to cram in <wtłoczyć =wtłoczyć ~ASP:ipf #||keep …ing
ś-|ciekać 78 to drip, to run down <ściec =ściec ~ASP:ipf
roz-|czochrać 129 to ruffle, to mess up (hair) <czochrać #in all directions
zapędzać 22 to drive (somewhere), chase =zapędzić
szpatułka 1 spatula
za-|krzyw|-iać 22 to bend, to curve <zakrzywić =zakrzywić ~ASP:ipf #||keep …ing
prze-|siąk|-ać 28 to soak through, to be steeped (in: INS) <przesiąknąć =przesiąknąć ~ASP:ipf #through|seep|(verb)
roz-|prost|-ować 10 to straighten, stretch (one’s legs) <prostować ~VRB:ić #apart|straight|make
s-|palen|-izna 113 smell of burning <spalić #||(noun)
ob-|su|-nąć 178 to let down, to lower; (się) to slip down, to slide down <sunąć =obsuwać #(faded)
za-|kraść 436 (się) to sneak in, to steal up <kraść =zakradać #to a place
trącać 22 to nudge, to touch lightly =trącić
rumiany 1028 rosy, ruddy
Austr|-iacz|-ka 1 Austrian (woman) <Austriak ~SFX:fem
od-|wodzić 920 to dissuade (from: od) <odwieść =odwieść ~PFX:od #away|lead
pod-|wozić 970 to give a lift <wozić =podwieźć #up to
prze-|gryzać 77 to bite through; to nibble <przegryźć =przegryźć ~ASP:ipf
za-|gospodarow|-ywać 274 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
wyświadczyć 15 to do (somebody a favour) =wyświadczać
nie-|dogodny 0 inconvenient <dogodny ~ADJ:neg
wy-|sług|-iwać 348 (się) to have others do one’s work (somebody: INS) <służyć #(faded)|serve|keep …ing
farmaceut|-ka 1 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 23 to seek (advice) <sięgać =zasięgnąć #(faded)
na-|rzecz|-e 101 dialect <rzec #(faded)|speak
od-|mierz|-yć 15 to measure out <mierzyć =odmierzać #off
kapibara 27 capybara
u-|wiecz|-n|-iać 23 to immortalise, to capture (in a photo: na) <uwiecznić =uwiecznić ~ASP:ipf #|||keep …ing
tajać 1109 to thaw
konewka 1 watering can
za-|sz|-ywać 22 to sew up; (się) to hide away <zaszyć =zaszyć ~ASP:ipf
po-|gniew|-ać 60 (się) to fall out (with: z); to get cross (with: na) <gniewać #done
daltonista 36 colour-blind person
za-|improwizować 57 to improvise <improwizować =improwizować #done
harc|-e 262 romping about, wild games <harcować
Rumun|-ka 1 Romanian (woman) <Rumun ~SFX:fem
korumpować 109 to corrupt =skorumpować
roz-|chmurz|-yć 73 (się) to clear up (of the sky); to cheer up <chmura #un-||(verb)
prze-|dawn|-ić 41 (się) to lapse, to expire (of a legal claim) <dawny =przedawniać ~VRB:ić #past
merdać 22 to wag (its tail)
roz-|rzewn|-ić 202 to move to tears <rzewny ~VRB:ić #make
pod-|pi|-ty 59 tipsy <podpić ~PART:ny #a little|drink
poli-|glot|-a 92 polyglot #many|tongue
roz-|gałęz|-iać 28 (się) to branch off, to fork <rozgałęzić =rozgałęzić ~ASP:ipf #||keep …ing
w-|prosić 358 (się) to invite oneself (to: do, na) <prosić =wpraszać #in
gigabajt 149 gigabyte <bajt
rekurencja 2 recursion
roz-|grzesz|-ać 28 to absolve <rozgrzeszyć =rozgrzeszyć ~ASP:ipf #un-|sin|(verb)
z-|dzwonić 258 (się) to talk on the phone, give each other a ring (informal) <dzwonić #together
list|-owie 79 foliage <liść #leaf|all the …
za-|manifest|-ować 91 to demonstrate, to show <manifestować =manifestować ~ASP:pf
blefować 109 to bluff
wy-|szczerzyć 123 to bare (one’s teeth); (się) to grin (informal) <szczerzyć =szczerzyć #out
ob-|wiesić 563 to hang (something) all round, to deck <wieszać =obwieszać
za-|wierz|-ać 77 to entrust, to confide (to: DAT) <zawierzyć =zawierzyć ~ASP:ipf #||keep …ing
u-|warzyć 15 to brew <warzyć =warzyć ~ASP:pf
przy-|rastać 22 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
wy-|recytować 91 to recite <recytować =recytować #out
sezam|-owy 0 sesame <sezam ~ADJ:owy
przeświadczony 31 convinced (of: o)
przy-|tak|-nąć 80 to nod, to agree <tak =przytakiwać #to|yes|(verb)
optyk 16 optician
wy-|zb|-ywać 77 (się) to get rid (of a feeling, a habit: GEN), to shed <wyzbyć =wyzbyć ~ASP:ipf
za-|męcz|-ać 22 to torment, to pester <zamęczyć =zamęczyć ~ASP:ipf #||keep …ing
od-|cedzić 257 to strain, to drain (pasta) <cedzić =odcedzać #away
pałętać 78 (się) to hang about, to get in the way (informal)
roz-|marzyć 123 (się) to drift off into daydreams <marzyć #starting
za-|pożycz|-ać 23 to borrow (a word, an idea); (się) to run into debt <zapożyczyć =zapożyczyć ~ASP:ipf #(faded)|borrow|keep …ing
roz-|głos|-ić 358 to spread (news), to make public <głosić =rozgłaszać #to many
za-|kpić 275 to mock <kpić =kpić ~ASP:pf
wz-|gard|-a 33 scorn (literary) <wzgardzić ~NOM:zero
prze-|jawić 180 to display, to manifest <jawić =przejawiać #through
mrówk|-o-|jad 301 anteater <mrówka ~CMP:compound #ant||eat
klacz|-ka 1 little mare <klacz ~DIM:fn
u-|czu|-l|-ać 78 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 23 to infect, to contaminate <zakazić =zakazić
świat|-owiec 108 man of the world <świat #world|one who
prze-|marz|-nąć 591 to freeze through, to get chilled <marznąć =przemarzać #through
za-|rygl|-ować 10 to bolt (a door) <rygiel ~VRB:ować #shut
wy-|mamrotać 360 to mumble <mamrotać =mamrotać ~ASP:pf
po-|siać 306 to sow, to spread <siać =siać ~ASP:pf
za-|ofiar|-ować 67 to offer; (się) to offer, to volunteer (to do something) <ofiarować #done|offering|(verb)
w-|nerw|-ić 451 to get on (someone’s) nerves (informal) <nerw =wnerwiać #||(verb)
ob-|liz|-ywać 174 to lick; (się) to lick one’s lips <oblizać =oblizać ~ASP:ipf
po-|bujać 60 to rock for a while <bujać =bujać ~ASP:pf
Meksykan|-ka 1 Mexican (woman) <Meksykanin ~SFX:fem
maszynistka 1 typist <maszyna
bez-|zwłocz|-ny 0 immediate, without delay <zwłoka ~ADJ:ny #without|delay
mięt|-ówka 1 mint (a sweet) <mięta
ob-|jadać 28 to eat (somebody) out of house and home; (się) to stuff oneself (with: INS) <objeść =objeść ~ASP:ipf
prze-|marzać 28 to freeze through, to get chilled <przemarznąć =przemarznąć ~ASP:ipf
wy-|meldować 91 (się) to check out <meldować =wymeldowywać #out
do-|lat|-ywać 121 to get there (by air); to reach (of a sound, a ball) <dolecieć =dolecieć ~ASP:ipf
szturch|-nąć 70 to poke, to nudge <szturchać =szturchać ~VRB:once #poke|once
zdyszany 0 out of breath
kapuśn|-iak 17 cabbage soup <kapusta #|thing
wy-|chow|-an|-ka 1 former pupil (a woman) <wychowanek ~SFX:fem
w-|praszać 22 (się) to invite oneself (to: do, na) <wprosić =wprosić ~ASP:ipf
ob-|lep|-ić 187 to cover (with something sticky) <lepić =oblepiać #all over|stick|(verb)
w-|drap|-ywać 234 (się) to clamber up (onto: na) <wdrapać =wdrapać ~ASP:ipf
ob-|lizać 562 to lick; (się) to lick one’s lips <lizać =oblizywać #all over
pośliznąć 985 (się) to slip (on: na)
roz-|pychać 23 to push apart, to stretch; (się) to elbow one’s way, to push <pchać #apart
czepić 143 (się) to latch on to, to cling (to) =czepiać
żar|-łok 16 glutton <żreć #gobble|one who
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 27 tempura
na-|znacz|-ać 23 to mark <naznaczyć =naznaczyć ~ASP:ipf #||keep …ing
za-|sychać 28 to dry up <zaschnąć =zaschnąć ~ASP:ipf
od-|gryzać 23 to bite off; (się) to hit back, to answer back <odgryźć =odgryźć ~ASP:ipf
smut|-as 49 misery guts (informal) <smutny #sad|one who is …
grom|-ić 762 to rebuke, to thunder at; to crush (an enemy, a team) <grom #|(verb)
chybiać 77 to miss (a target) =chybić
dąć 707 to blow hard
prze-|sąd|-ny 6 superstitious <przesąd ~ADJ:ny #beforehand|judgement|of …
za-|pomin|-al|-ski 7 forgetful <zapominać #behind|remember||given to …
na-|syc|-ać 23 to satisfy (one’s hunger); to saturate; (się) to have one’s fill <nasycić =nasycić ~ASP:ipf #||keep …ing
separować 175 to separate =odseparować
orzeźwiać 78 to refresh <orzeźwić =orzeźwić
nie-|chyb|-ny 0 certain, inevitable (bookish) <chybić ~ADJ:alny #not|miss
o-|płukać 430 to rinse <płukać =płukać ~ASP:pf
synoptyk 16 weather forecaster
z-|garb|-ić 187 (się) to hunch (one’s shoulders) <garbić =garbić #done
prze-|żuć 102 to chew <żuć =przeżuwać #through
ziąb 3 cold, chill
zaćmić 41 to eclipse, outshine =zaćmiewać
pod-|puścić 244 to egg on, to trick (informal) <puścić =podpuszczać #on the sly
Berber 118 Berber
rzep 1033 Velcro; burr
orzeźwić 202 to refresh =orzeźwiać
kilobajt 149 kilobyte <bajt
niknąć 894 to fade, to disappear =zniknąć
próchno 389 rotten wood
futryna 5 door frame
za-|chichotać 360 to giggle <chichotać =chichotać #starting
poskramiać 28 to tame <poskromić =poskromić
pustoszeć 332 to empty, become deserted <pusty =opustoszeć
prze-|palać 28 to burn through; (się) to burn out, blow (a bulb) <przepalić =przepalić ~ASP:ipf #through|burn
za-|subskrybować 67 to subscribe to (online) <subskrybować =subskrybować ~ASP:pf
za-|piać 227 to crow <piać =piać #starting
wryty 59 (jak wryty) rooted to the spot
wy-|głup|-ić 143 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
megabajt 149 megabyte <bajt
prokrastynacja 2 procrastination
przekomarzać 28 (się) to banter, to tease each other (with: z)
s-|paprać 607 to botch (informal) <paprać =paprać ~ASP:pf
o-|zięb|-ić 942 to chill, to cool; (się) to get colder =oziębiać #make|cold|(verb)
pod-|wóz|-ka 1 lift (in a car) (informal) <podwieźć ~NOM:ek
nie-|jad|-ek 81 fussy eater (a child) <jeść #not|eat|one who
z-|determinować 10 to determine <determinować =determinować #done
po-|sil|-ić 179 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
błazen|-ada 33 tomfoolery <błazen #clown|(noun)
ukłonić 258 (się) to bow; to greet =kłaniać
o-|chryp|-ły 50 hoarse <ochrypnąć #||…-ed
pod-|lecieć 194 to fly up (to); to run up (to) (informal) <lecieć =podlatywać #up to
prenumer|-ować 75 to subscribe to (a newspaper) <prenumerata ~VRB:ować #subscribe
dydaktyk 16 teacher, educator (formal) <dydaktyka
nie-|kultur|-alny 0 ill-mannered <kulturalny ~ADJ:neg
prze-|moknąć 1006 to get soaked <moknąć =moknąć #through
za-|trważ|-ać 78 to alarm, to dismay <zatrwożyć =zatrwożyć ~ASP:ipf #||keep …ing
za-|praw|-iać 76 to season; to train, to harden <zaprawić =zaprawić ~ASP:ipf #(faded)|right|keep …ing
ze-|spal|-ać 28 to join, to unite <zespolić =zespolić ~ASP:ipf #together|common|(verb)
kompresować 75 to compress
gwar 30 hubbub, hum of voices
połysk|-liwy 0 glossy, shiny <połysk ~ADJ:liwy
przed-|płat|-a 21 prepayment, deposit <płacić #before|pay
do-|pchać 60 (się) to push one’s way (to: do) <pchać #as far as
liczi 51 lychee
roz-|mijać 22 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 1208 to blow (a horn) <dąć #starting|blow
pod-|syc|-ić 224 to fuel, to stir up (a fire, a conflict) =podsycać #up|feed|(verb)
kłapać 326 to snap, to flap
roz-|brzmieć 446 to ring out <brzmieć =rozbrzmiewać #in all directions
kalibrować 75 to calibrate =skalibrować
s-|pleśn|-ieć 98 to go mouldy <pleśnieć =pleśnieć ~ASP:pf
głów|-k|-ować 109 to rack one’s brains (informal) <główka ~VRB:ować
prze-|dawn|-iać 22 (się) to lapse, to expire (of a legal claim) <przedawnić =przedawnić ~ASP:ipf #||keep …ing
wombat 183 wombat
za-|krztusić 438 (się) to choke (on: INS) <krztusić =krztusić #starting
za-|meldowa|-nie 422 registration of residence <zameldować ~NOM:vn
Hindus|-ka 1 Indian (woman from India) <Hindus ~SFX:fem
gęst|-nieć 335 to thicken <gęsty ~VRB:eć
o-|tulać 78 to wrap up, to tuck in <otulić =otulić ~ASP:ipf
pluskać 961 to splash; (się) to splash about
sznur|-ować 75 to lace up <sznur =zasznurować ~VRB:ować
w-|ryć 102 (się) to be engraved (in one’s memory: w); to dig itself in <ryć #into
po-|chorować 67 to be ill for a while; (się) to fall ill, to be sick <chorować #a while
krzyw|-ić 385 to bend, to make crooked; (się) to pull a face, to wince <krzywy =skrzywić ~VRB:ić
roz-|rzedz|-ać 62 to dilute, to thin <rozrzedzić =rozrzedzić ~ASP:ipf #apart|thin
z-|bagatelizować 57 to play down <bagatelizować =bagatelizować #done
zaludniać 28 to populate =zaludnić
w-|budow|-ywać 274 to build in <wbudować =wbudować ~ASP:ipf
z-|nie-|sław|-ić 44 to defame, to slander =zniesławiać #make|not|fame|(verb)
śnież|-yć 397 to snow <śnieg #snow|(verb)
rozgardiasz 82 mess, bustle
s-|karcić 273 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 22 to sadden; (się) to become sad <zasmucić =zasmucić ~ASP:ipf #done|sadden|keep …ing
po-|kalecz|-yć 123 to cut, to injure; (się) to cut oneself <kaleczyć #all over
szczątek 20 remnant, fragment
przy-|słan|-iać 77 to cover partly, to obscure <przysłonić =przysłonić ~ASP:ipf #a little|cover|keep …ing
ob-|suwać 22 to let down, to lower; (się) to slip down, to slide down <obsunąć =obsunąć ~ASP:ipf
po-|drażniać 22 to irritate (skin, eyes) <podrażnić =podrażnić ~ASP:ipf
w-|gryzać 22 (się) to bite (into: w); to get to know inside out (a subject: w) <wgryźć =wgryźć ~ASP:ipf
roz-|mraż|-ać 28 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf #||keep …ing
gorącz|-k|-ować 103 to run a temperature; (się) to get worked up <gorączka ~VRB:ować
za-|znaj|-am|-iać 23 to acquaint (with: z); (się) to familiarise oneself (with: z) <zaznajomić =zaznajomić ~ASP:ipf #|||keep …ing
restartować 109 to restart =zrestartować
u-|tyć 158 to put on weight <tyć =tyć #done
na-|prężyć 15 to tighten, to tense <prężyć =naprężać #(faded)
judoka 786 judoka
wulkanizacja 2 tyre repairs; vulcanisation
u-|cierać 28 to grate; to rub <utrzeć =utrzeć ~ASP:ipf
do-|budzić 257 to wake up (somebody fast asleep); (się) to wake up properly <budzić #to the end
wy-|ślizgnąć 80 (się) to slip out (of: z) <ślizgać =wyślizgiwać #out
u-|trącić 224 to knock off; (informal) to scupper, to block <trącić =utrącać
buchnąć 80 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 1209 to whistle <gwizdać =gwizdać #starting
za-|znawać 629 to experience, to know (GEN) <zaznać =zaznać ~ASP:ipf
klapek 20 flip-flop, slider
nowelizować 463 to amend (a law) =znowelizować
zelżeć 98 to ease off, let up (bookish)
rehabilitować 317 to rehabilitate =zrehabilitować
czerwien|-ić 699 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
za-|grzmieć 446 to thunder (once), to boom <grzmieć =grzmieć #suddenly
w-|gryźć 426 (się) to bite (into: w); to get to know inside out (a subject: w) <gryźć =wgryzać #into
wy-|dmuch|-iwać 455 to blow (one’s nose), to blow out <wydmuchać =wydmuchać ~ASP:ipf
roz-|szal|-eć 98 (się) to break loose, to start raging (of a storm) <szaleć #starting
w-|tajemn|-icz|-ać 28 to let in on (a secret: w) <wtajemniczyć =wtajemniczyć ~ASP:ipf #|||keep …ing
z-|wiewać 22 to clear off (informal); to blow away <zwiać =zwiać ~ASP:ipf
Turcz|-ynka 1 Turk (woman) <Turek ~SFX:fem
za-|drwić 275 to mock, jeer (at: z) <drwić =drwić #done
dom|-o-|krąż|-ca 47 door-to-door salesman, pedlar <dom ~CMP:compound #house||circle
prze-|jaśn|-ić 202 (się) to brighten up, to clear up (of the weather) <jasny =przejaśniać ~VRB:ić #(faded)
trys|-nąć 271 to spurt <tryskać =tryskać ~VRB:once #spurt|once
prze-|organizować 10 to reorganise <organizować #over again
przy-|s|-nąć 271 to doze off, to nod off #a little|sleep|(verb)
bazgrać 467 to scrawl, to scribble
od-|mraż|-ać 28 to defrost <odmrozić =odmrozić ~ASP:ipf #||keep …ing
za-|szantaż|-ować 67 to blackmail <szantażować =szantażować ~ASP:pf
mar|-nieć 195 to waste away <marny ~VRB:eć
roz-|grzesz|-yć 15 to absolve <grzech =rozgrzeszać #un-|sin|(verb)
za-|dumać 129 (się) to fall into a reverie <dumać #lost in it
na-|puszczać 22 to run (water for a bath), to let in <napuścić =napuścić ~ASP:ipf
chałtura 27 hack work, gig on the side (informal)
wy-|durni|-ać 22 (się) to fool about, to act the fool (informal) <durny #make||(verb)
za-|ciekaw|-iać 22 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf #||keep …ing
chłostać 678 to flog, to lash
nie-|takt|-owny 0 tactless <taktowny ~ADJ:neg
wy-|krztusić 358 to choke out, to manage to say <krztusić
plusz 72 plush
do-|słyszeć 236 to catch, hear properly <słyszeć #as far as
po-|farb|-ować 57 to dye <farbować =farbować #done
przy-|widzieć 569 (się) to be only imagined (przywidziało mi się: I was seeing things) <widzieć #(faded)
z-|wietrz|-yć 73 to scent, to sniff out <wietrzyć #(faded)
odraczać 28 to postpone, adjourn (formal) =odroczyć
reperować 103 to mend
wy-|plątać 1194 to disentangle; (się) to get out (of: z) <plątać =wyplątywać #out
strofować 109 to scold
z-|nie-|sław|-iać 62 to defame, to slander <zniesławić =zniesławić ~ASP:ipf #make|not|fame|keep …ing
z-|błaźn|-ić 1235 (się) to make a fool of oneself <błazen #make||(verb)
za-|krzyk|-nąć 80 to cry out <krzyknąć #starting
po-|chod|-ny 0 derived, derivative <pochodzić ~ADJ:ny
na-|radz|-ać 22 (się) to confer, to talk a matter over <naradzić =naradzić ~ASP:ipf #||keep …ing
od-|reagow|-ywać 121 to unwind, to let off (stress) <odreagować =odreagować ~ASP:ipf
krzątać 22 (się) to bustle about, to potter about
mrużyć 238 to screw up (one’s eyes) =zmrużyć
od-|słuch|-iwać 348 to listen to (a recording) <odsłuchać =odsłuchać ~ASP:ipf
prze-|zwać 593 to call names, to nickname <zwać =przezywać #over again
stenografia 2 shorthand
za-|gapić 143 (się) to be caught napping, to miss one’s chance; to stare (at: na) <gapić #lost in it
haust 85 gulp
do-|kańcz|-ać 77 to finish, to complete <dokończyć =dokończyć ~ASP:ipf #||keep …ing
za-|trzask|-iwać 630 to slam shut; (się) to slam shut; to lock oneself in, out <zatrzasnąć =zatrzasnąć ~ASP:ipf
roz-|smarować 67 to spread (butter), to smear <smarować =rozsmarowywać #outwards
u-|wij|-ać 22 (się) to bustle about, to be busy <uwinąć =uwinąć ~ASP:ipf #done|wind|(verb)
par|-ny 0 muggy, close <para ~ADJ:ny #steam
oszczerczy 18 slanderous <oszczerstwo
podrzynać 23 (gardło) to slit <poderżnąć =poderżnąć
prze-|rzedz|-ać 28 to thin out <przerzedzić =przerzedzić ~ASP:ipf #(faded)|thin
za-|rysow|-ywać 234 to scratch; to outline; (się) to emerge, to take shape <zarysować =zarysować ~ASP:ipf
na-|puścić 244 to run (water for a bath), to let in <puścić =napuszczać #full
gaza 106 gauze
prze-|czołgać 60 to put through the mill (informal); (się) to crawl through, to crawl across <czołgać #through
samoobsługa 64 self-service <obsługa
za-|my|-dl|-ić 554 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić #over
przy-|siadać 22 to sit down (for a moment); (się) to come and sit (with somebody: do) <przysiąść =przysiąść ~ASP:ipf
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
nie-|żon|-aty 59 unmarried (of a man) <żonaty ~ADJ:neg
Chorwat|-ka 1 Croat (woman) <Chorwat ~SFX:fem
ze-|skak|-iwać 630 to jump down, to jump off <zeskoczyć =zeskoczyć ~ASP:ipf
po-|ciemn|-ieć 165 to grow dark <ciemnieć =ciemnieć ~ASP:pf
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 60 to bark, give a bark <szczekać =szczekać ~ASP:pf
po-|ta|-nieć 98 to come down in price <tanieć =tanieć ~ASP:pf
bezsprzeczny 0 indisputable
uniezależniać 77 to make independent =uniezależnić
s-|piec 448 to burn, to scorch; (się) to get sunburnt <piec #done
Białorusin|-ka 1 Belarusian (woman) <Białorusin ~SFX:fem
do-|służ|-yć 73 (się) to rise, by long service (to a rank: GEN) <służyć #as far as
dozwalać 22 to allow, to permit <dozwolić =dozwolić
s-|kuwać 23 to chain, to handcuff; to chip off <skuć =skuć ~ASP:ipf
do-|skoczyć 73 to leap up (to), to reach with a jump <skoczyć =doskakiwać #up to
o-|gryz|-ek 20 apple core <ogryźć ~NOM:ek
pełznąć 949 to crawl, to creep
kuc|-nąć 80 to squat down, to crouch <kucać =kucać ~VRB:once #squat|once
wy-|dłub|-ywać 174 to pick out, to gouge out <wydłubać =wydłubać ~ASP:ipf
Litwin|-ka 1 Lithuanian (woman) <Litwin ~SFX:fem
za-|czesać 607 to comb (back, over) <czesać #over
par|-o-|statek 29 steamship <statek ~CMP:compound #steam||ship
po-|sprzeczać 60 (się) to have an argument (with: z) <sprzeczać #done
s-|płaszcz|-ać 28 to flatten <spłaszczyć =spłaszczyć ~ASP:ipf #||keep …ing
dźwignąć 80 to lift, to heave <dźwigać =dźwigać
gestykul|-ować 103 to gesticulate <gest ~VRB:ować #gesture
z-|drętwieć 165 to go numb <drętwieć =drętwieć ~ASP:pf
moknąć 873 to get wet (in the rain)
w-|tłocz|-yć 15 to force in, to cram in <tłoczyć =wtłaczać
kłopot|-ać 805 to trouble; (się) to worry (bookish) <kłopot #|(verb)
ś-|ciemn|-ić 202 to fib (informal); to darken; (się) to get dark <ciemny =ściemniać ~VRB:ić #down
wy-|mas|-ować 67 to massage <masować =masować #done|massage|(verb)
strzykać 22 to squirt; to twinge
wy-|ślizg|-iwać 218 (się) to slip out (of: z) <wyślizgnąć =wyślizgnąć ~ASP:ipf
policzk|-ować 109 to slap in the face <policzek =spoliczkować ~VRB:ować
roz-|lat|-ywać 121 (się) to fall to pieces; to scatter <rozlecieć =rozlecieć ~ASP:ipf #apart|fly|keep …ing
po-|czerwien|-ieć 98 to go red, flush <czerwienieć =czerwienieć #done
za-|czaić 625 (się) to lie in wait; to get it, to understand (informal) <czaić =czaić #done
wagar|-ować 109 to play truant <wagary ~VRB:ować
Arab|-ka 1 Arab (woman) <Arab ~SFX:fem
ze-|złościć 350 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 22 to agitate, outrage =wzburzyć
prze-|dzwonić 258 (do kogoś) to give (someone) a ring (informal) <dzwonić #(faded)
zachłysnąć 310 (się) to choke (on a drink: INS); to be carried away (by: INS)
s-|ta|-nieć 98 to come down in price <tanieć =tanieć ~ASP:pf
plunąć 219 to spit <pluć =pluć
po-|puszczać 22 to loosen; to let up <puszczać =popuścić #a little|let go
do-|praw|-iać 76 to season (food) <doprawić =doprawić ~ASP:ipf #||keep …ing
roz-|gląd|-nąć 80 (się) to look around (in the south, for rozejrzeć się) =rozglądać ~PFX:roz #around|look
o-|chlapać 189 to splash <chlapać #all over
wy-|dmuchać 60 to blow (one’s nose), to blow out <dmuchać =wydmuchiwać
aklimat|-yzować 103 (się) to get used to a new climate, a new place <klimat =zaaklimatyzować ~VRB:ować #climate
za-|piszczeć 236 to squeak, to squeal <piszczeć =piszczeć #starting
prze-|siedl|-ać 76 to resettle, to relocate <przesiedlić =przesiedlić ~ASP:ipf #over|settle|(verb)
gwar|-ny 6 noisy, bustling <gwar ~ADJ:ny
w-|ślizg|-iwać 218 (się) to slip in, to sneak in <wślizgnąć =wślizgnąć ~ASP:ipf
od-|śnież|-yć 123 to clear of snow <śnieg =odśnieżać #off||(verb)
po-|tak|-iwać 348 to nod, to say yes <tak #(faded)|yes|keep …ing
wy-|trzepać 189 to beat (a carpet), to shake out <trzepać =trzepać #out
prze-|żegn|-ać 60 (się) to cross oneself <żegnać #(faded)
mam|-iny 0 mum’s <mama #mum|of …
do-|brnąć 80 to struggle through (to: do) <brnąć #as far as
bilans|-ować 109 to balance (a diet, a budget) <bilans ~VRB:ować
Wietnam|-ka 1 Vietnamese (woman) <Wietnam ~SFX:fem
podbiał 48 coltsfoot
roz-|szarp|-ywać 234 to tear to pieces <rozszarpać =rozszarpać ~ASP:ipf
trzy-|lat|-ka 1 three-year-old (a girl) <trzylatek ~SFX:fem #three|year
roz-|stąpić 180 (się) to part, to make way <stąpić =rozstępować #apart
podwędzić 257 to pinch, to nick (informal)
ideogram 3 ideogram
s-|tchórz|-yć 73 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 109 to spell <litera =przeliterować ~VRB:ować
wybawiać 22 to save, to deliver (from: od) <wybawić =wybawić
po-|szczuć 158 to set (a dog on somebody: INS ACC) <szczuć =szczuć #done
z-|bilans|-ować 10 to balance (a diet, a budget) <bilansować =bilansować ~ASP:pf
za-|nie-|mów|-ić 143 to be lost for words <mówić #starting|not|speak
u-|sam|-o-|dziel|-n|-iać 28 (się) to become independent <usamodzielnić =usamodzielnić ~ASP:ipf #|||||keep …ing
za-|suw|-ka 1 small bolt (on a door) <zasuwa ~DIM:fn
z-|węszyć 73 to sniff out <węszyć =węszyć ~ASP:pf
osiem|-dziesiąt|-ka 1 (an) eighty <osiemdziesiąt #||thing
za-|korzen|-iać 22 (się) to take root <zakorzenić =zakorzenić ~ASP:ipf #||keep …ing
pudł|-ować 103 to miss (a shot) <pudło ~VRB:ować #a miss
welur 30 velour
mono-|cykl 69 unicycle #one|wheel
wzdrygnąć 80 (się) to flinch, shudder =wzdrygać
zaplatać 28 to braid, to weave =zapleść
za-|tłocz|-yć 15 to crowd, to cram full <tłoczyć #full
od-|szczekać 60 to take back (what one said) (informal) <szczekać #back
wy-|zyskać 97 to exploit; to make good use of <zyskać =wyzyskiwać #out
tup|-nąć 70 to stamp one’s foot <tupać =tupać ~VRB:once #stamp|once
goł|-o-|ledź 239 black ice <lód ~CMP:compound #bare||ice
szamotać 1083 (się) to struggle, to thrash about
za-|jęczeć 236 to groan <jęczeć =jęczeć #starting
za-|budow|-ywać 132 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
jad|-aczka 1 trap, mouth (slang) <jadać #eat|thing
u-|czu|-l|-ić 56 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
Słowacz|-ka 1 Slovak (woman) <Słowak ~SFX:fem
po-|pieścić 244 to caress <pieścić =pieścić ~ASP:pf
roz-|entuzjazm|-ow|-any 0 enthusiastic <entuzjazm #(faded)|enthusiasm||…-ed
wy-|pruwać 22 to rip out <wypruć =wypruć ~ASP:ipf
na-|wlec 882 to thread (a needle) <wlec =nawlekać
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
ról|-ka 1 small part, bit part <rola ~DIM:fn
od-|sypiać 28 to catch up on sleep after, to sleep off <odespać =odespać ~ASP:ipf
wy-|mig|-iwać 348 (się) to try to wriggle out (of: od) (informal) <wymigać =wymigać ~ASP:ipf
za-|gradzać 22 to bar (the way), to fence off <zagrodzić =zagrodzić ~ASP:ipf
od-|czepiać 22 to detach, to unhook; (się) to come off; to leave alone (od) (informal) <odczepić =odczepić ~ASP:ipf
z-|reperować 67 to mend <reperować =reperować ~ASP:pf
na-|maszcz|-ać 28 to anoint <namaścić =namaścić ~ASP:ipf #||keep …ing
trwoż|-yć 1121 to alarm (literary) <trwoga #|(verb)
ze-|spawać 129 to weld together <spawać =spawać #together
prze-|pleść 309 to interweave; (się) to alternate <pleść =przeplatać #through
czochrać 28 to ruffle, to rumple
za-|pleść 309 to braid, to weave <pleść =pleść ~ASP:pf
pod-|liczać 28 to add up, to tot up <podliczyć =podliczyć ~ASP:ipf
po-|krzywdzić 61 to wrong, to treat unfairly (bookish) <krzywdzić #done
podwijać 22 to roll up, tuck up =podwinąć
po-|sil|-ać 22 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf #||keep …ing
wy-|łys|-ieć 165 to go bald <łysieć #done
peszyć 238 to disconcert, to put off; (się) to get flustered =speszyć
na-|bazgrać 879 to scrawl, to scribble <bazgrać =bazgrać ~ASP:pf
esperant|-ysta 36 Esperantist <esperanto ~INTL:ista
za-|brnąć 80 to get (too) deep into, to get stuck (in: w) <brnąć #to a place
po-|słodz|-ić 442 to sweeten, to put sugar in <słodzić =słodzić ~ASP:pf
za-|strajk|-ować 67 to go on strike <strajkować =strajkować #starting
za-|skarż|-ać 28 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf #||keep …ing
wy-|pruć 158 to rip out <pruć =wypruwać
automat|-yk 16 automation engineer <automatyka #automatic machine|one who
deponować 317 to deposit
Szkot|-ka 1 Scot (woman) <Szkot ~SFX:fem
arogant 34 arrogant man
anglista 36 English specialist, student of English <angielski
od-|skak|-iwać 218 to jump aside, to jump back; to bounce off <odskoczyć =odskoczyć ~ASP:ipf
roz-|dwaj|-ać 22 to split in two; (się) to split, to fork <rozdwoić =rozdwoić ~ASP:ipf #apart|two|(verb)
cukier|-nica 26 sugar bowl <cukier #|thing
u-|błoc|-ić 273 to cover in mud <błoto #done||(verb)
o-|siw|-ieć 98 to go grey <siwieć #done
prze-|wij|-ak 17 baby-changing table <przewijać #||thing
dojadać 22 to finish eating =dojeść
ekran|-izować 317 to film (a book) <ekran =zekranizować ~VRB:ować
zrugać 60 to tell off
za-|raport|-ować 57 to report <raportować =raportować #done
wstrzemięźliwy 43 moderate, abstemious
roz-|minąć 219 (się) to miss each other; to diverge <minąć =rozmijać #apart
na-|prężać 22 to tighten, to tense <naprężyć =naprężyć ~ASP:ipf
u-|farb|-ować 57 to dye <farbować =farbować #done
wy-|dobrz|-eć 98 to get better, recover <dobry ~VRB:eć #to the end
chrząkać 28 to clear one’s throat; to grunt
za-|drapać 136 to scratch <drapać #(faded)
natto 51 natto (fermented soya beans)
o-|wiewać 22 to blow round; to shroud <owiać =owiać ~ASP:ipf
parskać 28 to snort
Afrykan|-ka 1 African (woman) <Afrykanin ~SFX:fem
speluna 5 dive (a bad pub) (informal)
kociątko 53 little kitten <kot
ob-|ruszyć 73 (się) to take offence, to protest (at: na) <ruszyć #(faded)
roz-|czu|-l|-ić 179 to move, to touch (somebody’s heart); (się) to go soft, to be moved <czuły =rozczulać ~VRB:ić #make
pod-|lat|-ywać 121 to fly up (to); to run up (to) (informal) <podlecieć =podlecieć ~ASP:ipf
wzdrygać 22 (się) to flinch, shudder =wzdrygnąć
nie-|solidny 0 unreliable, shoddy <solidny ~ADJ:neg
harcować 103 to romp about, to run wild
z-|gęst|-nieć 98 to thicken <gęstnieć =gęstnieć ~ASP:pf
od-|cedzać 28 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
dżudo 51 judo
za-|sznur|-ować 57 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 234 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 293 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
w-|toczyć 73 to roll in; (się) to roll in, to stagger in <toczyć =wtaczać #in
o-|zięb|-iać 28 to chill, to cool; (się) to get colder <oziębić =oziębić ~ASP:ipf #make|cold|keep …ing
nie-|uprzejm|-ość 8 rudeness <nieuprzejmy ~SFX:osc
rachować 109 to count, to reckon (old word)
przed-|im|-ek 20 article (as “the” and “a”) <imię ~DIM:m #before|name
roz-|stęp|-ować 103 (się) to part, to make way <rozstąpić =rozstąpić ~ASP:ipf #||keep …ing
na-|radz|-ić 257 (się) to confer, to talk a matter over <radzić =naradzać #(faded)
wy-|kipieć 343 to boil over <kipieć =kipieć #out
za-|chmurz|-yć 15 (się) to cloud over <chmura #(faded)||(verb)
imigrować 137 to immigrate
opieszały 144 tardy, sluggish
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
w-|czołgać 60 (się) to crawl in <czołgać #in
na-|patrzyć 73 (się) to look one’s fill (at: na) <patrzyć #one’s fill
wy-|sond|-ować 67 to probe, to sound out <sondować =sondować ~ASP:pf
za-|galop|-ować 67 (się) to go too far, to get carried away <galop ~VRB:ować #too much
u-|wi|-nąć 219 (się) to be quick (about: z) =uwijać #done|wind|(verb)
wy-|mięk|-nąć 147 to chicken out (slang) <mięknąć #out
o-|sol|-ony 31 salted <sól #||(adjective)
wy-|klin|-ać 22 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
Portugal|-ka 1 Portuguese (woman) <Portugalia ~SFX:fem
przy-|tęp|-ić 187 to dull, to blunt <tępy =przytępiać ~VRB:ić #a little
przy-|walać 22 to hit, to punch (DAT) (informal); to crush, to bury (under: INS) <przywalić =przywalić ~ASP:ipf
za-|wziąć 590 (się) to dig one’s heels in, to be determined; to have it in (for: na) <wziąć #(faded)
zmierzchać 22 (się) to get dark, at dusk
nie-|przyjaźń 125 enmity, hostility <przyjaźń ~ADJ:neg
przy-|syp|-ywać 121 to cover, to bury (with something loose) <przysypać =przysypać ~ASP:ipf
bez-|szelest|-ny 0 noiseless <szelest ~ADJ:ny
wy-|smażyć 123 to fry through; to cook up (a text, informal) <smażyć #to the end
od-|działać 60 to affect, to have an effect (on: na) <działać =oddziaływać #(faded)
nie-|dyskretny 0 indiscreet <dyskretny ~ADJ:neg
Bułgar|-ka 1 Bulgarian (woman) <Bułgar ~SFX:fem
ob-|jeść 497 to eat (somebody) out of house and home; (się) to stuff oneself (with: INS) <jeść =objadać #all around
uroić 146 (uroić sobie) to imagine, to get it into one’s head
o-|siodł|-ać 60 to saddle <siodło #(faded)||(verb)
wymeldowywać 121 (się) to check out =wymeldować
wy-|szczotk|-ować 67 to brush <szczotkować =szczotkować ~ASP:pf
prze-|gapiać 22 to miss, to overlook <przegapić =przegapić ~ASP:ipf
kłus|-ować 103 to trot; to poach (game) <kłus ~VRB:ować
po-|wróżyć 73 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
śmignąć 80 to dart, to whizz past <śmigać =śmigać
ob-|lep|-iać 22 to cover (with something sticky) <oblepić =oblepić ~ASP:ipf #all over|stick
prze-|budzać 22 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
anglicyzm 3 anglicism, an English turn of phrase <angielski
przy-|błąkać 60 (się) to turn up, to stray in (of an animal) <błąkać #to
po-|żółk|-nąć 147 to turn yellow <żółknąć =żółknąć ~ASP:pf
przy-|rosnąć 361 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
u-|łask|-aw|-iać 22 to pardon <ułaskawić =ułaskawić ~ASP:ipf #|||keep …ing
po-|siw|-ieć 98 to go grey <siwieć =siwieć ~ASP:pf
s-|kamien|-ieć 98 to turn to stone <kamień =kamienieć #||(verb)
chrząk|-nąć 70 to clear one’s throat; to grunt <chrząkać =chrząkać ~VRB:once #clear one’s throat|once
ob-|gryźć 901 to gnaw, bite (one’s nails) <gryźć =obgryzać #all around|bite
dozwolić 396 to allow, to permit (mostly: dozwolony) =dozwalać
ob-|wiąz|-ywać 121 to tie round <obwiązać =obwiązać ~ASP:ipf
do-|jeść 497 to finish eating <jeść =dojadać #to the end
wachl|-ować 103 to fan <wachlarz ~VRB:ować #fan
dąsać 22 (się) to sulk
żądlić 1267 to sting =użądlić
od-|tłuszcz|-ać 28 to remove the fat from, to skim <odtłuścić =odtłuścić ~ASP:ipf #||keep …ing
wy-|logow|-ywać 121 to log out; (się) to log out (of: z) <wylogować =wylogować ~ASP:ipf
z-|mord|-ować 57 to wear out, to exhaust; (się) to wear oneself out <mordować #done
pleśn|-ieć 195 to go mouldy <pleśń #|(verb)
wy-|pogodz|-ić 601 (się) to clear up (of the weather) <pogoda =wypogadzać #make||(verb)
kufel|-ek 20 (little) beer mug <kufel ~DIM:m
wyświadczać 22 to do (somebody a favour) =wyświadczyć
dżonka 1 junk (a Chinese boat)
prze-|sol|-ić 396 to put too much salt in <solić #too much
kruczo-|czarn|-y 0 raven-black <czarny #raven|black
u-|tuczyć 123 to fatten <tuczyć =tuczyć #done|fatten
wy-|chud|-nąć 147 to grow thin <chudnąć #done
otrząsać 22 (się) to shake off, recover (from: z) =otrząsnąć
z-|wymyślać 60 to call names, to tell off <wymyślać #down
w-|pełznąć 608 to crawl in <pełznąć
s-|knocić 224 to botch, to mess up (informal) <knocić =knocić ~ASP:pf
chwali|pięt|-a 92 show-off, braggart (informal) <chwalić ~CMP:compound #praise|heel
prze-|jaśn|-iać 22 (się) to brighten up, to clear up (of the weather) <przejaśnić =przejaśnić ~ASP:ipf #||keep …ing
na-|wlekać 28 to thread (a needle, beads) <nawlec =nawlec ~ASP:ipf
u-|prasować 67 to iron <prasować =prasować ~ASP:pf
zmorzyć 1256 to overcome (of sleep)
kopula 86 copula, linking verb (as “to be”)
za-|krzepnąć 147 to clot <krzepnąć =krzepnąć ~ASP:pf
lapoń|-ski 7 Lappish, of Lapland <Laponia ~ADJ:ski
po-|smut|-nieć 98 to grow sad <smutnieć =smutnieć ~ASP:pf
dziewięć|-dziesiąt|-ka 1 (a) ninety <dziewięćdziesiąt #||thing
przy-|cisz|-yć 73 to turn down (the sound) <cisza =przyciszać #a little||(verb)
z-|mar|-nieć 98 to waste away <marnieć =marnieć ~ASP:pf
wy-|płak|-iwać 218 to cry out, to cry (one’s eyes) out; (się) to have a good cry <wypłakać =wypłakać ~ASP:ipf
ze-|mleć 1240 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
roz-|pi|-ć 581 (się) to take to drink <pić #starting
roz-|smarow|-ywać 121 to spread (butter), to smear <rozsmarować =rozsmarować ~ASP:ipf
o-|gradzać 28 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
za-|trwoż|-yć 1227 to alarm, to dismay <trwożyć =zatrważać #(faded)
Eston|-ka 1 Estonian (woman) <Estończyk ~SFX:fem
wy-|kolej|-ać 22 to derail (a train); (się) to go off the rails <wykoleić =wykoleić ~ASP:ipf #out|track|keep …ing
po-|łaskotać 360 to tickle <łaskotać =łaskotać #a little
zaszczyc|-ać 22 to honour, to grace (with: INS) <zaszczycić =zaszczycić ~ASP:ipf #|keep …ing
chrypa 5 hoarseness
roz-|pogodz|-ić 601 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 22 to turn down (the sound) =ściszyć
upośledzić 61 to impair
po-|grom|-ić 143 to crush, to rout (bookish) <gromić #(faded)
o-|gryzać 22 to gnaw, to nibble round <ogryźć =ogryźć ~ASP:ipf
w-|taczać 22 to roll in; (się) to roll in, to stagger in <wtoczyć =wtoczyć ~ASP:ipf
u-|wędzić 272 to smoke (fish, meat) <wędzić =wędzić #done
na-|rąbać 189 to chop (a pile of wood) <rąbać #a lot
nie-|towarzy|-ski 7 unsociable <towarzyski ~ADJ:neg
zaćmiewać 22 to eclipse, outshine <zaćmić =zaćmić
o-|dzie|-wać 22 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 67 to keep an eye on for a while <pilnować #a while
mieść 867 to sweep (rare)
o-|płakać 430 to mourn, to weep over <płakać =opłakiwać #all over
u-|prząt|-ać 28 to clear away, to tidy up <uprzątnąć =uprzątnąć ~ASP:ipf #(faded)|tidy|keep …ing
ze-|świr|-ować 67 to go crazy, to freak out (informal) <świrować =świrować #done
na-|wosk|-ować 57 to wax <woskować =woskować #onto
wy-|pogadz|-ać 22 (się) to clear up (of the weather) <wypogodzić =wypogodzić ~ASP:ipf #||keep …ing
Gruzin|-ka 1 Georgian (woman) <Gruzin ~SFX:fem
skażać 28 to contaminate =skazić
przy-|kaz|-ywać 121 to instruct, to enjoin (bookish) <przykazać =przykazać ~ASP:ipf
tłum|-ny 6 crowded, attended by crowds <tłum ~ADJ:ny
Łotysz|-ka 1 Latvian (woman) <Łotysz ~SFX:fem
paprać 467 to make a mess of (informal)
roz-|pruwać 22 to unpick, to rip open; (się) to come apart at the seams <rozpruć =rozpruć ~ASP:ipf
francu|-szcz|-yzna 113 (the) French (language); French ways <francuski #French
Ormian|-ka 1 Armenian (woman) <Ormianin ~SFX:fem
za-|gotow|-ywać 121 to bring to the boil <zagotować =zagotować ~ASP:ipf
kaszl|-ać 794 to cough (more often kaszleć) <kaszel #|(verb)
rzut|-ki 7 enterprising, go-ahead <rzucić #throw|(adjective)
dwor|-ka 1 lady-in-waiting <dwór ~SFX:fem #court|female
o-|sikać 60 to pee on (informal) <sikać #all over
szczękać 22 to clatter, clank; to chatter (of teeth)
prze-|win|-ić 242 to do wrong <wina #(faded)||(verb)
o-|chryp|-nąć 147 to go hoarse <chrypnąć =chrypnąć ~ASP:pf
winąć 1171 to wind, to wrap (once)
ankiet|-ować 317 to poll, to survey <ankieta ~VRB:ować
bęcwał 647 blockhead (offensive)
burk|-nąć 80 to grunt, to mutter <burczeć ~VRB:once #grumble|once
cedzić 479 to strain; to drawl
chryp|-nąć 382 to grow hoarse <chrypa #|(verb)
do-|karmić 143 to feed up, to give extra food <karmić =dokarmiać #extra
do-|skak|-iwać 218 to leap up (to), to reach with a jump <doskoczyć =doskoczyć ~ASP:ipf
do-|su|-nąć 219 to push up close; (się) to move closer <sunąć =dosuwać #up to
do-|suwać 22 to push up close; (się) to move closer <dosunąć =dosunąć ~ASP:ipf
dowcip|-k|-ować 103 to crack jokes <dowcip ~VRB:ować #joke|little|(verb)
e-book 52 e-book
e-mail 141 email
esperan|-cki 7 Esperanto <esperanto ~ADJ:ski
głodn|-ieć 195 to get hungry <głodny =zgłodnieć ~VRB:eć #hungry
gryzmolić 764 to scrawl
guzdrać 769 (się) to dawdle (informal)
hip-hop 3 hip hop
hot-dog 324 hot dog
Island|-ka 1 Icelander (woman) <Islandia ~SFX:fem
jedn|-o-|języcz|-ny 0 monolingual <język ~CMP:compound #one||language
kamien|-ieć 195 to turn to stone <kamień =skamienieć #|(verb)
kart|-k|-ować 103 to leaf through <kartka =przekartkować ~VRB:ować
knocić 529 to botch, to mess up (informal)
kwaś|-nieć 195 to go sour <kwaśny ~VRB:eć
machinalny 0 mechanical (done without thinking)
mebl|-ować 103 to furnish <mebel =umeblować ~VRB:ować
na-|bieg|-ać 60 (się) to run about a lot <biegać #one’s fill
na-|cierpieć 343 (się) to suffer a great deal <cierpieć #one’s fill
nadganiać 22 to catch up on =nadgonić
na-|lep|-ić 143 to stick on <lepić #onto|stick|(verb)
na-|my|-dl|-ić 554 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|śmiec|-ić 224 to drop litter <śmiecić =śmiecić #a lot
niejednokrotny 0 repeated
obe-|żreć 900 (się) to pig out (on: INS) (crude) <żreć =obżerać #all around
ob-|wieszać 22 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 909 to lead round, to outline <wodzić #around
od-|chrząk|-nąć 80 to clear one’s throat <chrząknąć #away
od-|holow|-ywać 121 to tow away <odholować =odholować ~ASP:ipf
od-|tłuśc|-ić 350 to remove the fat from, to skim <tłusty =odtłuszczać ~VRB:ić #off
o-|gryźć 426 to gnaw, to nibble round <gryźć =ogryzać #all around
oszwabić 143 to swindle (informal, offensive to Germans)
ping-pong 52 table tennis
pod-|pi|-ć 431 (sobie) to have a drop too much <pić #a little
pod-|syp|-ać 189 to sprinkle a little underneath, to add a little more <sypać =podsypywać #under
pod-|syp|-ywać 121 to sprinkle a little underneath, to add a little more <podsypać =podsypać ~ASP:ipf
po-|kraj|-ać 437 to cut up, to slice (less common than pokroić) <krajać #done
po-|pamięt|-ać 60 to remember (as a threat: popamiętasz!) <pamiętać #done
po-|płak|-iwać 218 to cry a little, now and then <płakać ~ASP:ipf #a little
postrzec 584 to perceive =postrzegać
prywat|-yzować 103 to privatise <prywatny =sprywatyzować ~VRB:ować
prze-|czuć 158 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|kart|-k|-ować 67 to leaf through <kartkować =kartkować #through
prze-|kraj|-ać 437 to cut in two (less common than przekroić) <krajać #through
prze-|magać 22 to overcome; (się) to force oneself <przemóc =przemóc ~ASP:ipf
prze-|ocz|-ać 22 to overlook <przeoczyć =przeoczyć ~ASP:ipf #||keep …ing
prze-|słyszeć 236 (się) to mishear <słyszeć #past
przeważny 0 predominant
przeziębiać 22 (się) to catch a cold <przeziębić =przeziębić
przy-|cisz|-ać 22 to turn down (the sound) <przyciszyć =przyciszyć ~ASP:ipf #||keep …ing
przy-|tęp|-iać 22 to dull, to blunt <przytępić =przytępić ~ASP:ipf #||keep …ing
rozpogadzać 22 (się) to clear up (of the weather) =rozpogodzić
roz-|żarz|-ać 22 to make glow <rozżarzyć =rozżarzyć ~ASP:ipf #||keep …ing
rzezać 22 to cut, to carve (old word)
sap|-nąć 80 to gasp, to puff <sapać =sapać ~VRB:once #puff|once
s-|kwaś|-nieć 98 to go sour <kwaśnieć =kwaśnieć ~ASP:pf
smut|-nieć 195 to grow sad <smutny ~VRB:eć
stęk|-nąć 80 to give a groan <stękać =stękać ~VRB:once #groan
szur|-nąć 269 to shove (informal) <szurać =szurać ~VRB:once #shuffle|once
ś-|ciec 328 to drip, to run down <ciec =ściekać #down
T-shirt 9 T-shirt
temperować 103 to sharpen (a pencil) =zatemperować
u-|kraj|-ać 437 to cut off a slice (less common than ukroić) <krajać #away
u-|trącać 22 to knock off; (informal) to scupper, to block <utrącić =utrącić ~ASP:ipf
u-|wiąz|-ywać 121 to tie up, to tether <uwiązać =uwiązać ~ASP:ipf
użalić 179 (się) to take pity (on: nad) <żal =użalać
w-|gapiać 22 (się) to stare, to gape (at: w) (informal) <gapić #into
w-|płat|-o-|mat 9 cash deposit machine <wpłata ~CMP:compound #in|pay||machine
wszystk|-o-|żer|-ca 47 omnivore ~CMP:compound #everything||devour
wy-|kle|-ić 625 to line, to paper (with something stuck on) <kleić =wyklejać #done
wy-|klej|-ać 22 to line, to paper (with something stuck on) <wykleić =wykleić ~ASP:ipf #||keep …ing
wy-|paplać 1193 to blab out (informal) <paplać =paplać ~ASP:pf
wy-|pląt|-ywać 121 to disentangle; (się) to get out (of: z) <wyplątać =wyplątać ~ASP:ipf
wz-|bronić 312 to forbid (formal) <bronić =wzbraniać #(faded)
za-|bujać 60 (się) to get a crush (on: w) (informal) <bujać #lost in it
za-|czerp|-ywać 121 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 236 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 60 to blink <mrugać =mrugać #starting
za-|skrzypieć 343 to creak, squeak <skrzypieć =skrzypieć #starting
za-|śnież|-yć 123 to cover with snow <śnieg #all over||(verb)
za-|świecać 22 to switch on (a light); (się) to light up, to come on <zaświecić =zaświecić ~ASP:ipf
zatarasować 67 to block (the way)
za-|temperować 67 to sharpen (a pencil) <temperować =temperować #done
za-|zięb|-iać 22 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 1232 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 4 a cold <zaziębić ~NOM:vn
ze-|szczupl|-eć 98 to slim down, to grow slimmer <szczupły ~VRB:eć #done
z-|głośn|-ić 275 to turn up (the sound) <głośny ~VRB:ić #make
`,
families: `
trzeci 55
czwarty 59
piąty 59
szósty 88
siódmy 0
ósmy 1272
dziewiąty 59
dziesiąty 59
jedenasty 88
dwunasty 88
piętnasty 88
dwudziesty 88
pięćdziesiąty 59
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
artysta 36
dentysta 36
okulista 36
gitarzysta 36
pianista 36
rowerzysta 36
motocyklista 36
programista 36
specjalista 36
recepcjonista 36
hazardzista 36
służbista 36
optymista 36
egoista 36
optymizm 3
egoizm 3
alkoholizm 3
rasizm 3
organizm 3
patriotyzm 3
komunizm 3
fizyka 24
fizyk 16
polityka 24
polityk 16
muzyk 16
informatyka 24
informatyk 16
historyk 16
elektryk 16
mechanik 16
technika 24
fabryka 24
praktyka 24
krytyka 24
psychologia 2
psycholog 368
biolog 1273
kardiolog 164
geografia 2
fotograf 58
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
wtorek 29
czwartek 29
luty 1274
kwiecień 1275
czerwiec 110
lipiec 110
sierpień 352
wrzesień 547
październik 17
listopad 548
grudzień 1276
wigilia 2
opłatek 20
kolęda 33
pasterka 1
choinka 1
sylwester 531
żyletka 1
adidasy 87
ksero 1277
król 111
krawat 433
indyk 52
finka 1
japonki 138
węgierka 1
kajzerka 1
sylwetka 1
mecenas 49
judasz 468
pomidor 42
kalafior 42
szlafrok 17
wihajster 213
rynek 29
ratusz 54
burmistrz 111
kantor 30
dywan 3
parasol 141
szlachta 21
żegnać 11
obcas 71
warsztat 9
sztuka 24
ogórek 20
kanapka 1
lunatyk 16
karawan 3
paragon 3
prezerwatywa 5
lektura 27
dres 3
pasta 172
data 21
transparent 9
magazyn 3
recepta 21
angina 5
baton 319
kran 3
hazard 35
konfident 34
kamera 27
smoking 13
fart 616
but 149
post 85
wyjście 45
wejście 45
przejście 45
podejście 45
wschód 93
zachód 93
przychód 93
dochód 93
schody 87
obchody 87
chodnik 17
przechodzień 1278
pochodzenie 4
wyjazd 170
przyjazd 170
odjazd 170
dojazd 170
przejazd 170
zjazd 170
wjazd 170
objazd 170
najazd 170
pojazd 170
jazda 523
zajazd 170
podjazd 170
wniosek 29
donos 3
przenośnia 39
przenośny 0
nosze 505
podpis 3
opis 3
przepis 3
zapis 3
napis 3
wpis 3
spis 3
pismo 631
pisarz 32
pisemny 0
rękopis 3
czasopismo 631
popis 3
zadanie 4
zdanie 4
wydanie 4
podanie 4
dodatek 29
wydatek 29
sprzedaż 96
dane 1279
sprzedawca 47
nadawca 47
podatek 29
wydawca 47
przydatny 6
układ 35
wykład 35
przekład 35
zakład 35
skład 35
rozkład 35
wkład 35
przykład 35
wykładowca 47
zakładka 1
okładka 1
odpowiedź 239
opowiadanie 4
rozmowa 120
zamówienie 4
wymowa 120
umowa 120
wypowiedź 239
zapowiedź 239
mowa 120
zmowa 120
wymówka 1
wybory 87
zbiór 83
odbiór 83
ubranie 4
przebranie 4
odbiorca 47
zebranie 4
powstanie 4
postój 632
stan 3
stanowisko 66
rozstanie 4
odkrycie 45
pokrywka 1
kryjówka 1
napój 122
picie 45
pijany 0
pijak 16
napiwek 29
przeżycie 45
żywy 43
żywność 8
użytkownik 16
odbicie 45
rozbitek 81
zabójca 47
boisko 66
przebój 122
podbój 122
nabój 632
wybój 122
dowód 93
przewód 93
przewodnik 16
bezprzewodowy 0
rozwód 93
zawód 93
powód 93
powodzenie 4
wprowadzenie 4
przeprowadzka 1
zawody 87
zawodnik 16
wojewoda 377
województwo 14
myśl 1280
pomysł 228
wymysł 228
przemysł 228
domysł 228
namysł 228
zmysł 228
umysł 228
bezmyślny 0
przesyłka 1
wysyłka 1
poseł 513
płyn 3
wpływ 3
przypływ 3
odpływ 3
upływ 3
pływalnia 39
płynny 6
wyciąg 13
ciąg 13
przeciąg 13
ściąga 64
czytanie 4
czytelnik 16
czytelnia 39
czytelny 6
nieczytelny 0
robota 486
robotnik 16
zarobki 429
wyrób 283
przeróbka 1
podróbka 1
wygląd 35
przegląd 35
przeglądarka 1
pogląd 35
światopogląd 35
wgląd 35
zakupy 87
wykup 3
kupiec 108
przekupny 0
okup 3
uczeń 1281
nauka 24
naukowiec 108
uczelnia 39
nauczka 1
mydło 115
zmywarka 1
myjnia 39
umywalka 1
mycie 45
przesiadka 1
osiedle 633
posiedzenie 4
siedzenie 4
siedziba 5
posada 33
zasada 33
przesada 33
obsada 33
osada 33
osad 35
sad 35
postawa 5
wystawa 5
przedstawienie 4
przedstawiciel 84
ustawa 5
dostawa 5
nastawienie 4
podstawa 5
podstawowy 0
zestaw 3
przystawka 1
stawka 1
występ 3
następny 0
następca 47
wstęp 3
przystępny 6
zastępca 47
postęp 3
ustępstwo 14
odstęp 3
dostęp 3
dostępny 6
podstęp 3
podstępny 6
przestępca 47
przestępstwo 14
przestępny 0
bieg 13
przebieg 13
zbieg 13
zabieg 13
obieg 13
ubiegły 50
biegacz 32
biegły 145
biegun 71
biegunka 1
rzut 9
rzutnik 17
wyrzut 9
odrzutowiec 110
zarzut 9
narzuta 21
przerzutka 1
rozrzutny 6
zrzutka 1
wypadek 29
przypadek 20
przypadkowy 0
spadek 29
upadek 29
wpadka 1
napad 35
odpady 87
opady 87
spadochron 3
powrót 267
zwrot 9
zwrotka 1
zwrotnik 17
odwrót 267
odwrotny 0
przewrót 267
wywrotka 1
zawrót 267
obrót 267
przelew 3
wylew 3
zalew 3
zlew 3
dolewka 1
nalewka 1
polewa 5
ulewa 5
lejek 20
utrzymanie 4
zajęcie 45
przyjęcie 45
przyjemny 6
przyjemność 8
wyjątek 29
pojęcie 45
pojemnik 17
ujemny 0
wynajem 553
pokaz 3
wskazówka 1
okaz 3
wykaz 3
przekaz 3
zakaz 3
nakaz 3
rozkaz 3
kazanie 4
przykazanie 4
ułamek 20
odłamek 20
przełom 3
załamanie 4
włamanie 4
włamywacz 32
odcinek 20
wycinek 20
przecinek 20
cięcie 45
związek 29
rozwiązanie 4
obowiązek 29
obowiązkowy 0
więzień 1282
więzienie 4
więź 239
wiązanka 1
połączenie 4
włącznik 17
załącznik 17
łącznik 17
łącze 101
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
zamiennik 17
wymiana 5
odmiana 5
przemiana 5
waga 64
uwaga 64
odwaga 64
odważny 6
przewaga 64
powaga 64
poważny 6
równowaga 64
znany 0
nieznany 0
znajomy 0
znajomość 8
uznanie 4
wyznanie 4
zeznanie 4
znawca 47
znak 13
znaczenie 4
przeznaczenie 4
znaczek 20
odznaka 24
oznaka 24
jednoznaczny 0
wspomnienie 4
upominek 29
niezapomniany 0
pomnik 17
pamięć 8
pamiątka 1
pamiętnik 17
prawy 43
prawo 14
prawda 33
prawnik 16
poprawny 6
sprawny 6
poprawka 1
naprawa 5
sprawa 5
sprawca 47
wyprawa 5
przyprawa 5
odprawa 1283
uprawa 5
oprawa 5
przeprawa 5
rozprawa 5
wprawa 5
ród 93
odrodzenie 4
rodzice 1284
rodzina 5
rodzinny 0
rodzeństwo 14
rodzaj 72
naród 93
narodowy 0
przyroda 114
uroda 33
poród 93
rodak 16
gra 338
gracz 32
nagranie 4
wygrana 152
rozgrywka 1
dogrywka 1
początek 29
początkowy 0
początkujący 18
klej 72
naklejka 1
sklejka 1
klejący 18
kleisty 88
napięcie 45
zapięcie 45
spięcie 45
spinacz 54
spinka 1
wspinaczka 1
napięty 59
rozpiętość 8
opona 5
przepona 5
nasyp 3
wysypka 1
wysypisko 66
zsyp 3
posypka 1
zaspa 5
posunięcie 45
przesunięcie 45
zasuwa 5
suwak 17
osuwisko 66
krój 122
przekrój 122
krawiec 108
krawcowa 152
skraj 72
krajowy 0
krajobraz 3
kraina 5
skrawek 20
zakręt 9
skręt 9
wykręt 9
przekręt 9
wkręt 149
nakrętka 1
kręty 59
krętacz 32
kręcony 31
zakręcony 31
nawyk 13
odwyk 13
przyzwyczajenie 4
zwyczaj 72
obyczaj 72
zwyczajny 6
nadzwyczajny 0
zwykły 145
niezwykły 50
domek 29
domowy 0
domownik 16
bezdomny 0
domator 25
rączka 1
ręczny 0
ręcznik 17
rękaw 71
rękawiczka 1
nóżka 1
nożny 0
nogawka 1
głowa 120
główka 1
główny 6
łamigłówka 1
kawiarnia 39
kawka 1
kawowy 0
kawiarka 1
księga 595
książeczka 1
księgarnia 398
księgowy 0
księgowość 8
lód 93
lody 87
lodowisko 66
lodowaty 59
lodowiec 110
lodziarnia 39
wódka 1
wodny 0
wodnisty 88
podwodny 0
wodospad 35
piekarz 32
piekarnia 39
piekarnik 17
pieczywo 14
pieczony 31
lek 13
lekarstwo 14
młodość 8
młodzież 96
młodziutki 7
starość 8
starzec 1285
staruszek 81
czysty 127
czystość 8
nieczysty 88
biel 290
białawy 0
białko 53
ziemia 1286
ziemniak 173
ziemski 7
podziemny 0
cudzoziemiec 108
słońce 79
słoneczko 53
słoneczny 6
słonecznik 17
pracownik 16
pracownia 39
pracowity 134
pracodawca 47
bezrobotny 0
gotowanie 4
gotowany 0
gotówka 1
Polka 1
polszczyzna 113
kwiaciarnia 39
cukiernia 39
sypialnia 39
jadalnia 39
pralnia 39
poczekalnia 39
przebieralnia 39
wypożyczalnia 39
kopalnia 398
lotnisko 66
kąpielisko 66
targowisko 66
ognisko 66
schronisko 66
środowisko 66
psisko 66
kocisko 66
chłopisko 1287
domisko 66
psina 5
pralka 1
drukarka 1
ładowarka 1
koparka 1
suszarka 1
wyszukiwarka 1
odkurzacz 54
otwieracz 54
zapalniczka 1
budzik 17
czajnik 17
kucharz 32
malarz 32
bramkarz 32
ogrodnik 16
kierownik 16
urzędnik 16
rolnik 16
rolnictwo 14
słuchacz 32
tłumacz 32
właściciel 84
kierowniczka 1
sprzedawczyni 251
koleżanka 1
przyjaciółka 1
królowa 152
Amerykanin 229
Amerykanka 1
Warszawiak 16
Krakowianin 153
Niemiec 108
mieszkaniec 156
Europejczyk 16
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
kotek 119
piesek 119
stolik 17
kluczyk 17
kwiatek 20
okienko 53
piwko 53
kartka 1
łyżeczka 1
serduszko 53
jabłuszko 53
oczko 53
myszka 1
Janek 81
Gosia 248
Kuba 1288
Bartek 81
Ola 512
Basia 248
Zosia 248
Wojtek 81
Ania 559
mamusia 248
tatuś 1289
pomidorowa 226
ogórkowa 226
grzybowa 226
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
brodaty 59
skrzydlaty 59
piaszczysty 88
mglisty 127
górzysty 127
gadatliwy 43
cierpliwy 43
płaczliwy 43
troskliwy 43
wątpliwy 43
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
najlepszy 166
malutki 7
cichutki 7
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 18
latający 18
pracujący 18
interesujący 18
męczący 18
niepalący 18
wierzący 18
tonący 18
płaczący 18
zamknięty 59
otwarty 59
smażony 31
zepsuty 59
listonosz 32
śrubokręt 433
korkociąg 13
gwiazdozbiór 83
językoznawca 47
krwiodawca 47
Wielkanoc 96
wszechświat 1290
popołudnie 79
przedpołudnie 79
przedwojenny 0
powojenny 0
przedszkole 633
przedpokój 122
przedmieście 45
podziemie 79
podręcznik 17
zagranica 26
zagraniczny 0
Pomorze 101
współpraca 26
współlokator 25
pradziadek 81
prawnuk 184
arcydzieło 509
nadwaga 64
nadgodziny 95
przeciwbólowy 0
mianownik 17
dopełniacz 54
celownik 17
biernik 17
narzędnik 17
miejscownik 17
wołacz 54
rzeczownik 17
czasownik 17
przymiotnik 17
przysłówek 20
zaimek 20
przyimek 20
przedrostek 20
przyrostek 20
podmiot 9
przedmiot 9
taki 7
niektóry 163
nijaki 7
wszelki 7
wszechstronny 6
wszechmogący 18
powszechny 6
powszedni 370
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
śpioch 111
leniuch 111
łasuch 1291
maluch 295
kłamczuch 111
pieszczoch 111
grubas 49
brudas 49
mądrala 2
gaduła 126
cwaniak 16
dzieciak 1292
biedak 16
nudziarz 32
szczęściarz 32
pechowiec 108
prośba 1293
groźba 1294
służba 5
liczba 5
wróżba 5
rzeźba 5
modlitwa 5
bitwa 286
gonitwa 5
ratunek 29
kierunek 29
szacunek 29
pakunek 29
podarunek 29
poczęstunek 29
opatrunek 29
wołowina 5
wieprzowina 5
cielęcina 5
baranina 5
jagnięcina 5
dziczyzna 113
angielszczyzna 113
ojczyzna 113
drożyzna 113
starzyzna 113
bielizna 113
równina 5
nizina 5
kocię 150
kociak 52
szczeniak 52
kurczę 150
kurczak 52
kaczątko 53
lwiątko 53
słoniątko 53
niedźwiadek 119
pisklę 150
zwierzę 150
niemowlę 150
psi 55
koci 55
ptasi 55
wilczy 18
lwi 55
krowi 55
kozi 55
kurzy 18
rybi 55
lisi 55
koński 7
żółwi 55
boży 18
żartować 278
nocować 46
planować 12
kopiować 12
telefonować 46
parkować 46
głodować 151
skanować 12
lajkować 109
królować 151
panować 46
całować 12
żałować 104
darować 63
realizować 12
krzyknąć 80
kichnąć 70
mrugnąć 70
machnąć 70
kliknąć 70
kopnąć 90
stuknąć 90
ziewnąć 70
dmuchnąć 70
szepnąć 80
dotknąć 90
trzasnąć 1295
zerknąć 70
błysnąć 271
bywać 23
miewać 22
jadać 76
sypiać 23
pijać 1296
czytywać 121
widywać 132
chadzać 22
siadywać 121
wieszać 11
powiesić 124
sadzać 619
poić 1297
topić 185
gasić 297
mrozić 1298
uśpić 41
gubić 185
dorosły 345
zmarły 50
przyszły 50
zeszły 50
były 50
dojrzały 144
zgniły 50
zardzewiały 50
ocalały 50
trwały 144
upadły 50
doskonały 144
dwuletni 55
pięcioletni 55
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 149
dwukropek 20
półwysep 1299
południe 79
północ 96
stulecie 79
tysiąclecie 79
stokrotka 1
stonoga 222
golibroda 377
dusigrosz 32
wiercipięta 21
włóczykij 99
obieżyświat 204
pędziwiatr 118
pasikonik 52
zawalidroga 222
czyścibut 34
mąciwoda 114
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
abdykować apelować aspirować awanturować baczyć balansować bankrutować bazować bać beczeć bekać beknąć biadolić biec biegać bieleć biwakować blednąć
blefować blogować boleć borykać braknąć bredzić brnąć brodzić brzmieć brzęczeć buchać bulgotać być błyskać błyszczeć błądzić błąkać chichotać chodzić
chorować chrapać chrypnąć chrząkać chrząknąć chudnąć chybiać cichnąć ciec ciemnieć ciążyć cuchnąć czatować czerwienieć czołgać czuwać czyhać dachować
dbać debatować debiutować delektować dobiec dobiegać dobrnąć dodzwonić doigrać dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolatywać
dolecieć dolegać domagać domyślić dopomóc dopłynąć dopływać dorastać dorównywać doskakiwać doskoczyć doszukać doszukiwać dosłużyć dotrwać dotyczyć
dowcipkować dowiadywać dowiedzieć dowierzać dozwalać drgać drgnąć droczyć drożeć drwić dryfować drzemać drętwieć drżeć dumać dymić dyszeć działać
dziękować dzwonić dąsać dążyć eksperymentować eksplodować emigrować ewoluować fantazjować figurować flirtować funkcjonować gapić gasnąć gawędzić
gdybać gestykulować ginąć ględzić gnić gorączkować gospodarować graniczyć gratulować grozić grzeszyć grzmieć gustować guzdrać gęstnieć głodnieć
główkować harcować harować hałasować hulać igrać imać imigrować imponować imprezować ingerować interweniować intrygować istnieć iść jawić jaśnieć
jechać jeździć jąkać jęczeć jęknąć kamienieć kandydować kapać kaszlać kaszleć kazać kibicować kichać kipieć klaskać klęczeć klękać klęknąć kolidować
konać koncertować konkurować kontratakować kopulować korespondować korzystać kpić krakać kroczyć krzepnąć krztusić krzyczeć krzątać krążyć kucać
kucnąć kuleć kursować kwaśnieć kwiczeć kwitnąć kłaniać kłapać kłusować lamentować latać lec lecieć lenić leźć leżeć lgnąć lądować lękać maleć
manewrować marnieć marudzić marznąć maszerować mawiać mdleć medytować merdać miauczeć mieszkać mignąć migotać migrować milczeć mięknąć mknąć modlić
moknąć mrugać musieć muzykować myśleć myślić móc młodnieć nabiegać nacierpieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać nadjeżdżać
nadpłynąć nadpływać nadążać nadążyć najadać najść nakrzyczeć nalegać należeć namyślać namyślić naoglądać napatrzeć napatrzyć napracować napłynąć
napływać naradzać naradzić narastać narzekać nasrać nastawać nastać nastąpić następować natrafiać natrafić nawykać nawyknąć naśmiewać niedowidzieć
niknąć nurkować obawiać obcować obejść obfitować obradować obstawać obywać ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać oddzwaniać
oddzwonić odechciewać odechcieć odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć odpukać
odpłynąć odpływać odrastać odrzec odskakiwać odskoczyć odstać odwdzięczać odwdzięczyć odwykać odwyknąć odzywać odżywać odżyć omdleć opiekować
opustoszeć oscylować osiadać osiwieć osiąść oszaleć osłabnąć osłupieć owocować oślepnąć ożywać ożyć pachnieć padać panikować paradować parskać
parsknąć patrzeć patrzyć pałętać paść pełzać pełznąć pierdnąć pierdzieć piszczeć piąć pleśnieć plotkować plunąć pluskać pluć pobiec pobiegać pobyć
pobłażać pochlebiać pochodzić pochorować pociemnieć poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać podjeżdżać podkochiwać
podlatywać podlecieć podlegać podlizać podlizywać podobać podołać podpadać podpłynąć podpływać podróżować podskakiwać podskoczyć podyskutować
podziałać podziękować podążać podążyć pogadać pogratulować pograć pogrywać pojawiać pojawić pojechać pojeździć pokutować pokłonić polec polecieć
polegać polemizować polować pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować popłacać popłakać popłakiwać
popłynąć popływać porastać porozmawiać porozumiewać porozumieć posiedzieć posiwieć poskarżyć poskutkować posmutnieć pospacerować pospać posprzeczać
postarać postarzeć postąpić postępować poszczycić poszczęścić poszperać poszybować posługiwać posłużyć potakiwać potanieć potknąć potrwać powalczyć
powiać powiewać powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić połyskiwać pościć
poślizgnąć pośliznąć pośmiać pośredniczyć pożyć pożółknąć pracować promieniować prosperować przechadzać przechodzić przeciekać przeciwdziałać przeczyć
przedostawać przedostać przejęzyczyć przejść przekomarzać przemawiać przemijać przeminąć przemknąć przemykać przemówić przepadać przepaść przesiadać
przesiąkać przesiąść przestać przeszkadzać przeszkodzić przewinić przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przydarzać
przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przylatywać przylecieć przylegać przynależeć przypadać przypatrywać
przypatrzyć przypaść przypierdolić przypłynąć przypływać przyrastać przysiadać przysiąść przysnąć przystanąć przystawać przystać przystąpić
przystępować przysłuchiwać przysługiwać przysłużyć przytakiwać przytaknąć przytrafiać przytrafić przytyć przywidzieć przywykać przywyknąć przyświecać
puchnąć pukać pulsować pustoszeć pyskować pójść pękać płakać płonąć płynąć pływać randkować rdzewieć reagować rezydować rezygnować rosnąć rozbiec
rozbiegać rozbrzmiewać rozbrzmieć rozchodzić rozejrzeć rozejść rozglądać rozglądnąć rozkazać rozkazywać rozkwitać rozlatywać rozlec rozlecieć rozlegać
rozmawiać rozmijać rozminąć rozmyślać rozpaczać rozpadać rozprawiać rozprawić rozpływać rozrastać rozsiąść rozstawać rozstać rozstępować rozszaleć
rozumować runąć ryczeć rywalizować ryzykować rzygać ręczyć rżeć sapać sapnąć schlebiać schnąć schodzić schudnąć siadać siedzieć sikać siwieć siąść
sięgać sięgnąć skakać skamienieć skinąć skoczyć skorzystać skrzypieć skutkować skwaśnieć skłamać smutnieć spacerować spadać spamować spać spaść
spekulować spiskować spleśnieć splunąć spoczywać spocząć spodobać spoglądać spojrzeć spowolnieć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać
spudłować spóźniać spłonąć spłynąć spływać srać stanieć stanąć starać starczać starczyć startować starzeć stawać stać stchórzyć sterczeć stopnieć
strajkować stronić strzykać stwardnieć stygnąć stąpać stąpić stękać stęknąć swędzieć syczeć szaleć szczekać szczękać szemrać szkodzić szperać szumieć
szurać szwankować szydzić sąsiadować słabnąć służyć słynąć tajać tanieć tchórzyć tkwić tonąć topnieć towarzyszyć triumfować troszczyć trudnić trwać
tryskać trysnąć trzepotać tupać tupnąć tweetować twierdzić tyrać tyć tęsknić ubolewać ubywać ubyć uchodzić ucichnąć uciec uciekać uczestniczyć ufać
uganiać ujść uklęknąć ukłonić ulatniać ulatywać ulec ulecieć ulegać ulotnić ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać
uprzeć upłynąć upływać urzędować usiedzieć usiąść usiłować uskarżać usnąć ustawać ustać usychać utknąć utonąć utyć uwierać uwierzyć uwijać uwinąć
uwłaczać uśmiać uśmiechać użalać użalić wagarować walczyć warczeć wariować warknąć wałęsać wbiec wbiegać wchodzić wczołgać wczuwać wczuć wdrapać
wdrapywać wdzierać wedrzeć wejść westchnąć wgapiać wgryzać wgryźć wiać widnieć wierzyć winszować wiosłować wisieć wiwatować więdnąć wjechać wjeżdżać
wkraczać wkradać wkraść wkroczyć wkupić wkupywać wlatywać wlecieć wleźć wnikać wniknąć wojować woleć wpadać wpraszać wprosić wpłynąć wpływać wrzasnąć
wrzeszczeć wrzeć wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współdziałać współistnieć współpracować współżyć wstawać wstać wstąpić
wstępować wsłuchiwać wtargnąć wybiec wybiegać wybrnąć wybrzydzać wybuchać wybuchnąć wychodzić wychudnąć wyciec wyciekać wydarzać wydobrzeć wydurniać
wyemigrować wygasać wygasnąć wygłupiać wygłupić wyjechać wyjrzeć wyjść wykipieć wykluwać wyknąć wykraczać wylecieć wylegiwać wyleźć wylądować
wymachiwać wymierać wymigać wymigiwać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść wypłynąć wypływać wyrastać wyrzekać wysiadać wysiąść
wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysychać wysypiać wyszaleć wytrwać wyzbywać wyzdrowieć wyć wyłazić wyłysieć
wyślizgnąć wzbierać wzdychać wzejść wzlecieć wzrastać wzrosnąć wątpić wędkować wędrować włazić wślizgiwać wślizgnąć zaapelować zabiegać zaboleć
zabraknąć zabrnąć zabrzmieć zabłysnąć zabłądzić zachichotać zachodzić zachorować zaczekać zadebiutować zadośćuczynić zadrwić zadrżeć zadziałać
zadzwonić zagalopować zaginąć zaglądać zagościć zagrażać zagrzmieć zagłosować zaimponować zaistnieć zajrzeć zająknąć zajęczeć zajść zakochiwać zakpić
zakradać zakrawać zakraść zakrzyknąć zakwitać zalatywać zalegać zależeć zamachnąć zamartwiać zamiauczeć zamierać zamilknąć zamrugać zamrzeć zaniemówić
zanikać zaniknąć zanurkować zaopiekować zaowocować zapadać zapanować zapiszczeć zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć zaradzić zardzewieć
zareagować zaryzykować zasiadać zasiąść zaskrzypieć zasnąć zastrajkować zastygać zasychać zasypiać zaszaleć zaszczekać zaszkodzić zasługiwać zasłynąć
zatelefonować zatriumfować zatroszczyć zatweetować zaufać zawahać zawalczyć zawisnąć zawitać zawyć zawędrować zaśmiać zażartować zażyczyć zbaczać
zbiec zbiegać zblednąć zdechnąć zdołać zdrowieć zdrożeć zdrzemnąć zdrętwieć zdychać zdzwonić zdążać zdążyć zejść zelżeć zemdleć zemrzeć zerkać
zeskakiwać zeskoczyć zesrać zestarzeć zeszczupleć zezwalać zezwolić zgadzać zgasnąć zginąć zgnić zgrzeszyć zgrzytać zgęstnieć zgłodnieć ziewać zjawiać
zlecieć zlitować zmaleć zmarnieć zmartwychwstać zmierzchać zmiłować znikać zniknąć zostawać zostać zrastać zrzec zrzekać zrzędzić zsiadać zstąpić
zstępować zwariować zwisać zwyknąć zżywać ćpać ćwierkać łazić łgać łkać łysieć ściec ściekać ślepnąć ślizgać śmiać śmiecić śmierdzieć śmigać śmignąć
świecić świrować świtać żalić żebrać żeglować żerować życzyć żyć żółknąć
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
bach bang!
bacz|-n|-ie closely, watchfully <baczny ~ADV:o
baczniej =com bacznie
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
boso barefoot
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
dalec|-e (jak dalece?) how far, to what extent <daleki ~ADV:o
dalej =com daleko
daremn|-ie in vain <daremny ~ADV:o
darmo (za darmo) for free; (na darmo) in vain
definitywn|-ie definitively, for good <definitywny ~ADV:o
delikatn|-ie gently, delicately <delikatny ~ADV:o
delikatniej =com delikatnie
demokrat|-yczn|-ie democratically <demokratyczny ~ADV:o
desperacko desperately
deszcz|-ow|-o rainy (of the weather) <deszczowy ~ADV:o
diametralnie completely (different)
dlań for him, for it (short for dla niego) (literary)
dobitnie emphatically, forcefully
dobitniej =com dobitnie
dobr|-o-|wol|-n|-ie voluntarily, of one’s own free will <dobrowolny ~ADV:o
docelowo ultimately
do-|da|-tk|-ow|-o additionally, in addition <dodatkowy ~ADV:o
do-|głęb|-n|-ie thoroughly, in depth ~ADV:o #as far as|deep|of …|-ly
dogłębniej =com dogłębnie
do-|jrza|-l|-e maturely <dojrzały ~ADV:o
dokoła all around
dokładn|-ie exactly, precisely; thoroughly <dokładny ~ADV:o
dokładniej =com dokładnie
domyślnie by default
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
dotkliwie severely, painfully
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
dwukrotn|-ie twice, twofold <dwukrotny ~ADV:o
dynam|-iczn|-ie dynamically <dynamiczny ~ADV:o
dyplomat|-yczn|-ie diplomatically <dyplomatyczny ~ADV:o
dyskretn|-ie discreetly <dyskretny ~ADV:o
dziecin|-n|-ie childishly <dziecinny ~ADV:o
dzieln|-ie bravely <dzielny ~ADV:o
dzien|-n|-ie a day, per day, daily <dzienny ~ADV:o
dzik|-o wildly <dziki ~ADV:o
dziwn|-ie strangely, oddly <dziwny ~ADV:o
dziwniej =com dziwnie
dęba (stanąć dęba) on end (of hair), up on its hind legs <dąb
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
hobbyst|-yczn|-ie as a hobby <hobbystyczny ~ADV:o #hobby|-ic|-ly
hojn|-ie generously <hojny ~ADV:o
homo gay, homosexual (informal, often offensive)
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
jeno only (old-fashioned)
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
mądrzej =com mądrze
młod|-o young (as in to look young) <młody ~ADV:o
młodziej =com młodo
nadal still (as before)
nader extremely, most (bookish)
nad-|mier|-n|-ie excessively, too much <nadmierny ~ADV:o
nadto besides, moreover (literary)
nadzwyczaj exceptionally
nad-|z-|wycz|-aj|-n|-ie extraordinarily <nadzwyczajny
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
nie-|czyt|-el|-n|-ie illegibly <nieczytelny ~ADV:o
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
nieodpowiedniej =com nieodpowiednio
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
nie-|przyjaź|-n|-ie in an unfriendly way <nieprzyjazny ~ADV:o #not|friend|(adjective)|-ly
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|przy-|pad|-k|-ow|-o not by accident <nieprzypadkowy ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
nie-|roze-|rw|-aln|-ie inseparably <nierozerwalny ~ADV:o
nie-|rozsąd|-n|-ie unwisely <nierozsądny ~ADV:o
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
niesłychanie incredibly, extremely
nie-|trudn|-o not hard, easy <trudny ~ADV:o
nie-|typ|-ow|-o unusually <nietypowy ~ADV:o
nie-|u-|chron|-n|-ie inevitably <nieuchronny ~ADV:o
nie-|u-|czc|-iw|-ie dishonestly <nieuczciwy ~ADV:o
nieudoln|-ie ineptly, clumsily <nieudolny ~ADV:o
nie-|u-|myśl|-n|-ie unintentionally <nieumyślny ~ADV:o
nie-|uprzejm|-ie rudely <nieuprzejmy ~ADV:o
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
nie-|ziem|-sk|-o incredibly, out of this world <nieziemski ~ADV:o
nie-|z-|mien|-n|-ie invariably <niezmienny ~ADV:o
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o #|||-able
nieznacznie slightly
nie-|znoś|-n|-ie unbearably <nieznośny ~ADV:o
nie-|zręczn|-ie awkwardly <niezręczny ~ADV:o
nie-|zupełn|-ie not quite <zupełny ~ADV:o
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|ładn|-ie not nicely; (it’s) not nice <ładny ~ADV:o
nie-|łatw|-o not easy; not easily <niełatwy ~ADV:o
nie-|śmiał|-o shyly <nieśmiały ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nikąd (donikąd) nowhere; (znikąd) from nowhere <nigdzie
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
od-|po-|wiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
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
ostrożniej =com ostrożnie
ostrzej =com ostro
oszałami|-ając|-o stunningly <oszałamiający ~ADV:o
oto here is, here are
otwar|-c|-ie openly, frankly; (noun) opening <otwarty ~ADV:o
otóż well, now, you see <oto
owak (tak czy owak) either way, one way or another
owszem yes, certainly, indeed
pa bye! (informal)
pan|-iczn|-ie in a panic; (panicznie się bać) to be terrified <paniczny ~ADV:o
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
potwor|-n|-ie terribly, monstrously <potworny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej =com poważnie
powierzchown|-ie superficially <powierzchowny ~ADV:o
powolutku nice and slowly (affectionate) <powoli
po-|wszech|-n|-ie commonly, widely, universally <powszechny ~ADV:o
powszechniej =com powszechnie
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
przekonująco convincingly <przekonywać
prze-|mysł|-ow|-o industrially <przemysłowy ~ADV:o
przenigdy never ever
prze-|piękn|-ie gorgeously, very beautifully <przepiękny ~ADV:o
przeraźliwie terribly, piercingly
przeraż|-ając|-o terrifyingly, frighteningly <przerażający ~ADV:o
prze-|sad|-n|-ie excessively, too <przesadny ~ADV:o #too much|plant|of …|-ly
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
przystoi it is fitting (nie przystoi: it isn’t proper)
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
rety oh dear!, goodness!
rewelac|-yjn|-ie brilliantly, superbly <rewelacyjny ~ADV:o
rocz|-n|-ie yearly, annually, per year <roczny ~ADV:o
rodz|-in|-n|-ie as a family, with the family <rodzinny ~ADV:o
rok|rocz|-n|-ie year after year <rok ~CMP:compound #year|year|of …|-ly
romant|-yczn|-ie romantically <romantyczny ~ADV:o
rozpacz|-liw|-ie desperately <rozpaczliwy ~ADV:o
rozsąd|-n|-ie sensibly, reasonably <rozsądny ~ADV:o
rozsądniej =com rozsądnie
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
stacjonarn|-ie in person, on site (not online) <stacjonarny ~ADV:o
sta|-l|-e constantly, all the time <stały ~ADV:o
stalej =com stale
standard|-ow|-o as standard, usually <standardowy ~ADV:o
stanowcz|-o firmly, decidedly <stanowczy ~ADV:o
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
tłoczno (it’s) crowded <tłum
tłum|-n|-ie in crowds <tłumny ~ADV:o
u-|czc|-iw|-ie honestly, fairly <uczciwy ~ADV:o
uczciwiej =com uczciwie
uf phew!
uff phew
u-|jem|-n|-ie negatively <ujemny ~ADV:o
u-|krad|-kiem furtively, on the sly <kraść #(faded)|steal|(adverb)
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
uważniej =com uważnie
video video
warunk|-ow|-o conditionally, on probation <warunkowy ~ADV:o
wcale (not) at all
weselej =com wesoło
wewnętrz|-n|-ie internally, inwardly <wewnętrzny ~ADV:o
weń into him, into it (short for w niego) (literary)
wiadomo it is known (that), of course <wiadomy
wiary|god|-n|-ie credibly <wiarygodny ~ADV:o
widać can be seen; evidently <widzieć
widocz|-n|-ie apparently, evidently; visibly <widoczny ~ADV:o
widowisk|-ow|-o spectacularly <widowiskowy ~ADV:o #show|of …|-ly
wiecz|-n|-ie forever, eternally; constantly <wieczny ~ADV:o
wielc|-e greatly, highly <wielki ~ADV:o
wiele-|kroć many times (literary) <wiele ~CMP:compound #many|times
wielokrotn|-ie repeatedly, many times <wielokrotny ~ADV:o
wier|-n|-ie faithfully, loyally <wierny ~ADV:o
wietrz|-n|-ie windy (of the weather) <wietrzny ~ADV:o
wilgot|-n|-o damp, humid <wilgotny ~ADV:o
winien owing (jestem ci winien: I owe you); guilty, to blame
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
wkoło all around, round and round <koło
wnet soon, presently (old-fashioned)
wnikliw|-ie thoroughly, closely <wnikliwy ~ADV:o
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
wspanialej =com wspaniale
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
wydajniej =com wydajnie
wygod|-n|-ie comfortably, conveniently <wygodny ~ADV:o
wygodniej =com wygodnie
wy-|ją|-t|-k|-ow|-o exceptionally, unusually <wyjątkowy ~ADV:o
wynocha get out! (rude)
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
za-|ocz|-n|-ie by correspondence; in one’s absence <zaoczny ~ADV:o
zapewne probably, no doubt <pewny
zarazem at the same time, also <razem
zarówno both … and … (with: jak i) <równo
za-|sad|-nicz|-o basically, in principle, generally <zasadniczy ~ADV:o
za-|skak|-ując|-o surprisingly <zaskakujący ~ADV:o
zawczasu in good time, beforehand
za-|wod|-ow|-o professionally, for a living <zawodowy ~ADV:o
za-|wzięc|-ie doggedly, fiercely <zawziąć
zaś whereas, while; and
zażarc|-ie fiercely <zażarty ~ADV:o
z-|bior|-ow|-o collectively <zbiorowy ~ADV:o
zbroj|-n|-ie by force of arms <zbrojny ~ADV:o #arms, gear
zbyt|-ni|-o too much, excessively <zbytni ~ADV:o
z-|dal|-n|-ie remotely <zdalny ~ADV:o
zdecydowanie definitely, by far
zdrowiej =com zdrowo
zdrow|-o healthily, soundly <zdrowy ~ADV:o
zdrów well, healthy (short for zdrowy) <zdrowy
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
z-|ni-|kąd from nowhere #from|no|where
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zręczn|-ie skilfully, deftly <zręczny ~ADV:o
zwięźle concisely <zwięzły
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
zwyczajowo customarily, by custom <zwyczaj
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
świadom aware (of: GEN) <świadomy
świadom|-ie consciously, deliberately, knowingly <świadomy ~ADV:o
świetn|-ie excellently, very well; great <świetny ~ADV:o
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
  per: { NOM: "per; (być per ty) on … terms" },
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

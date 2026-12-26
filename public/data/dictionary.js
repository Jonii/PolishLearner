/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 9053 more common words, and tables for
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
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
a|y i iejszy
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
a|ki cy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nn|o|o a u o em ie o|a 0 om a ami ach a
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
a|y y
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nf|a|a y y ę ą y o|e 0 om e ami ach e
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nm1|0|0 a owi a em u u|e y om y ami ach e
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
a|y i szy
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
nm1|a|a y y ę ą y o|y ów om ów ami ach y
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
a|ony eni
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
a|ły li
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
a|i i
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nn|um|um um um um um um um|a ów om a ami ach a
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e i om e ami ach e
nm2|0|0 a owi a iem u u|i ów om i ami ach i
a|ty ci
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nn|o|o a u o iem u o|a 0 om a ami ach a
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nn|e|e a u e em u e|a 0 om a ami ach a
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
nf|0|0 y y 0 ą y y|e y om e ami ach e
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
nf|a|a i i ę ą i o|e 0/i om e ami ach e
a|sty ści
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
nm3|0|0 u owi 0 em u u|e y om e ami ach e
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
npt|y||y ów om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
npt|y||y 0 om y ami ach y
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
nn|e|e a u e em u e|a y om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nm1|0|0 a owi a em u u|e ów om ów ami ach e
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
a|sty ści stszy
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
a|ty ci tszy
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm1|0|0 a owi a em u u|e i om i ami ach e
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
a|ły li lszy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
npt|ki||ki ek kom ki kami kach ki
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
a|zy i
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|0|0 a owi 0 em u u|e i om e ami ach e
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
a|sny śni śniejszy
a|sny śni
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
a|ły li lejszy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
nm2|0|0 a owi a em u u|e y om e ami ach e
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
a|ki cy szy
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
nf|a|a y y ę ą y o|e y om e ami ach e
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
a|y zy
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
npt|e||e 0 om e ami ach e
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
nn|o|o a u o em ze o|a 0 om a ami ach a
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
a|gi dzy
nm2|0|0 a owi a em u u|y ów om y ami ach y
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
npt|e||e i om e ami ach e
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
npt|a||a 0 om a ami ach a
nn|no|no na nu no nem nie no|na ien nom na nami nach na
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ki/ków kami kach ki/cy
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nm2|0|0 a owi a em u u|e ów om e ami ach e
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
q|o|o ga gu o giem gu o
nf|0|0 i i 0 ą i i|e i om e ami ach e
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
q|e|e ga gu e giem gu e
npt|e||e ów om e ami ach e
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
nm2|0|0 a owi a em u u|e i om e ami ach e
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
nn|o|o a u o em zie o|a 0 om a ami ach a
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
a|i i iejszy
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
a|y zy zejszy
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nn|o|o a u o em u o|a 0 om a ami ach a
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
a|chy si chszy
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
npt|a||a ów om a ami ach a
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nf|0|0 y y 0 ą y y|y y om y ami ach y
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ków kami kach ki/cy
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
a|y zi szy
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm1|0|0 a owi a em u u|e ów/i om ów/i ami ach e
nm1|j|j ja jowi ja jem ju ju|je jów/i jom jów/i jami jach je
nn|e|e ego emu e ym ym e|e ych ym e ymi ych e
q|ści|ści;x/stu;v stu stu ści;x/stu;v stu/stoma stu ści;x/stu;v
q|y|y;x/ech;v/ej;v ech em y;x/ech;v ema ech y;x/ech;v/ej;v
q|a|a;x/u;v u u a;x/u;v u u a;x/u;v
nn|o|o o/a o o o o o|o/a o/0 o o/a o o o/a
nn|no|no na nu no nem nie no|na en nom na nami nach na
nm2|ec|ec ca cowi ca cem cu cu|ce ców com ce cami cach ce
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|-|-|zono
a|ony eni eńszy
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|edzenie|edziony|-|-|odł
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący|iąc
nm3|t|t tu/ta towi t tem cie cie|ty tów tom ty tami tach ty
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|rący|rąc
q|anaście|anaście;x/unastu;v unastu unastu anaście;x/unastu;v unastu/unastoma unastu anaście;x/unastu;v
nn|ło|ło ła łu ło łem le ło|ła ł łom ła łami łach ła
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nf|a|a i i ę ą i u|e 0 om e ami ach e
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
nf|ś|ś si si ś sią si si|si si siom si siami siach si
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
nm1|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ków kami kach ki/kowie
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|ojący
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze/ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nn|o|o a u o em u o|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący|ejąc
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm2|ń|ń nia niowi nia niem niu niu|nie ni niom nie niami niach nie
nm3|er|er ru rowi er rem rze rze|ry rów rom ry rami rach ry
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|iący
nm1|0|0 a owi a em u u|e/owie ów om ów ami ach e/owie
a|y zi
nm2|er|er ra rowi ra rem rze rze|ry rów rom ry rami rach ry
nn|oło|oło oła ołu oło ołem ole oło|oła ół ołom oła ołami ołach oła
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ćmi ciach ci
nm3|ąg|ąg ęgu ęgowi ąg ęgiem ęgu ęgu|ęgi ęgów ęgom ęgi ęgami ęgach ęgi
nf|ew|ew wi wi ew wią wi wi|wie wi wiom wie wiami wiach wie
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
npt|0||0 0 om 0 ami ach 0
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|-|szony
vpf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|jdź jdźmy jdźcie|lazł lazła lazło leźli lazły|lezienie|leziony
nm1|ony|ony onego onemu onego onym onym ony|eni onych onym onych onymi onych eni
vpf|ić|ę isz i imy icie ą|0 ijmy ijcie|ił iła iło ili iły|enie|ony
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie
vpf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły
nn|oże|oże oża ożu oże ożem ożu oże|oża oży/óż ożom oża ożami ożach oża
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi ojom oje ojami ojach oje
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|-|-|no
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|-|-|-|-|olono
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|ośnięty|-|-|osł
nm1|y|y ego emu ego ym ym y|y ych ym ych ymi ych y
vpf|yć|ę ysz y ymy ycie ą|yj yjmy yjcie|ył yła yło yli yły|enie
a|zny źni źniejszy
nf|ęga|ęga ęgi ędze ęgę ęgą ędze ęgo|ęgi ąg ęgom ęgi ęgami ęgach ęgi
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|-|ując
nm1|a|a y ze ę ą ze o|zy ów om ów ami ach zy
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|-|arty
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
a|gi dzy ższy
npt|i||i ów om i ami ach i
nm1|0|0 a owi a em zie zie|zi ów om ów ami ach zi
a|sły śli ślejszy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
nm1|ć|ć cia ciowi cia ciem ciu ciu|ciowie ciów ciom ciów ciami ciach ciowie
nm3|ór|ór ora orowi ór orem orze orze|ory orów orom ory orami orach ory
nm2|t|t ta towi ta/t tem cie cie|ty tów tom ty tami tach ty
vpf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały
vpf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc|-|no
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|-|-|-|-|osł
vpf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie|ny
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|sł sła sło śli sły|śnięcie
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nf|sia|sia si si się sią si siu|sie ś/si siom sie siami siach sie
nm3|0|0 a/u owi 0 em u u|e y om e ami ach e
nf|ńka|ńka ńki ńce ńkę ńką ńce ńko|ńki niek ńkom ńki ńkami ńkach ńki
nf|ń|ń ni ni ń nią ni ni|ni/nie ni niom ni/nie niami niach ni/nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc|-|iono
vipf|tać|czę czesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm3|en|en na nowi en nem nie nie|ny nów nom ny nami nach ny
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|estoki ychstoków ymstokom estoki ymistokami ychstokach estoki
nm3|0|0 a/u owi 0 em zie zie|y ów om y ami ach y
a|y zi =bledszy
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
nm1|zen|zen zna znowi zna znem źnie źnie|zny/źni znów znom znów znami znach zny/źni
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
nm1|0|0 a owi a em ie ie|y/i ów om ów ami ach y/i
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm1|0|0 a u a em ie ie|i/y ów om ów ami ach i/y
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
nm1|a|a i i ę ą i o|e i om i ami ach e
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|zący|ząc
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący
nn|oło|oło oła ołu oło ołem ele/ole oło|oła ół ołom oła ołami ołach oła
nm3|0|0 a/u owi 0 em ie ie|y ów om y ami ach y
a|ki cy =dalszy
nm3|ąb|ąb ębu ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
vipf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
nm3|dech|dech tchu tchowi dech tchem tchu tchu|tchy tchów tchom tchy tchami tchach tchy
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany|czący|cząc
nm1|eł|eł ła łu ła łem le le|ły/li łów łom ły/łów łami łach ły/li
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie ńmi niach nie
nn|obro|obro obra obru obro obrem obru obro|obra óbr obrom obra obrami obrach obra
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vpf|eść|em esz e emy ecie edzą|edz edzmy edzcie|adł adła adło edli adły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|-|-|-|-|arto
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy|dzenie|-|-|-|-|dziano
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
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|iąc
npt|y||y ów/0 om y ami ach y
a|ki cy =elegantszy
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
nm1|iec|iec ca cowi ca cem cu cze|cy ców com ców cami cach cy
nn|azdo|azdo azda azdu azdo azdem eździe azdo|azda azd azdom azda azdami azdach azda
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|-|-|-|otł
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
vipf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały|zdanie|-|żdżący|żdżąc
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|0|0 a owi 0/a em ze ze|y ów om y ami ach y
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
nm3|t|t tu/ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
nm2|0|0 a owi a/0 em u u|e ów om e ami ach e
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
q|eż|eż;x/uż;v uż uż eż;x/uż;v uż uż eż;x/uż;v
nm1|a|a y zie ę ą zie o|zi ów om ów ami ach zi
nm2|ec|ec ca cowi ca/ec cem cu cu|ce ców com ce cami cach ce
nm3|0|0 iu iowi 0 iem iu iu|ie i iom ie iami iach ie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm1|ziec|ziec źca źcowi źca źcem źcu źcu|źcy źców źcom źców źcami źcach źcy
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nm3|el|el lu lowi el lem lu lu|le lów lom le lami lach le
vipf|ać|ę esz e emy ecie ą|0 ajmy ajcie|ał ała ało ali ały|-|-|-|ąc
vipf|eć|ę esz e emy ecie ą|0 my cie|ał ała ało eli ały|-|-|-|ąc
nm1|t|t ta tu/towi ta tem cie cie|ci tów tom tów tami tach ci
q|a|a;x/u;v u u a;x/u;v u/oma u a;x/u;v
q|adziesiąt|adziesiąt;x/udziesięciu;v udziesięciu udziesięciu adziesiąt;x/udziesięciu;v udziesięciu/udziesięcioma udziesięciu adziesiąt;x/udziesięciu;v
q|aset|aset;x/uset;v uset uset aset;x/uset;v uset uset aset;x/uset;v
vipf|kać|zczę zczesz zcze zczemy kacie zczą|zcz kajmy zczcie|kał kała kało kali kały|kanie|-|-|zcząc
vipf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|-|-|-|nąc
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony|jący
nm3|0|0 a/u owi 0/a em ie ie|y ów om y ami ach y
a|y i =kochańszy
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący|ząc
nm2|zioł|zioł zła złowi zła złem źle źle|zły złów złom zły złami złach zły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc|-|ono
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie
vipf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony|dnący|dnąc
nm3|0|0 a/u owi 0 iem u u|i ów om i ami ach i
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc|-|ano
nm1|ądz|ądz ędza ędzu ędza ędzem ędzu ęże|ęża ęży ężom ęży ężmi ężach ęża
nm1|ążę|ążę ęcia ęciu ęcia ęciem ęciu ążę|ążęta ążąt ążętom ążąt ążętami ążętach ążęta
nm3|eł|eł ła łowi eł łem le le|ły łów łom ły łami łach ły
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący|ejąc
nm1|el|el la lowi la lem lu lu|le li lom li lami lach le
nf|wa|wa wy wie wę wą wie wo|wy ew/w wom wy wami wach wy
nm3|0|0 a owi 0 em ie ie|e ów om e ami ach e
nm3|iec|iec ca cowi iec/ca cem cu cu|ce ców com ce cami cach ce
nn|ato|ato ata atu ato atem ecie ato|ata at atom ata atami atach ata
a|ki cy =lżejszy
nm3|en|en nu nowi en nem nie nie|ny nów nom ny nami nach ny
nm1|ń|ń nia niowi nia niem niu niu|nie ni niom ni niami niach nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący
nm2|ew|ew wa wu wa wem wie wie|wy wów wom wy wami wach wy
vipf|eźć|ezę eziesz ezie eziemy eziecie ezą|eź eźmy eźcie|azł azła azło eźli azły
nm3|ć|ć cia ciowi ć ciem ciu ciu|cie ci ciom cie ćmi ciach cie
vipf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany|żący|żąc
nn|um|um um um um um um um|um/a um/ów um um/a um um um/a
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|-|cząc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc
nm3|eb|eb ba bu eb bem bie bie|by bów bom by bami bach by
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm3|ech|ech chu chowi ech chem chu chu|chy chów chom chy chami chach chy
nm1|zec|zec ca cowi ca cem cu cu|cy ców com ców cami cach cy
nf|ęka|ęka ęki ęce ękę ęką ęce ęko|ęki ąk ękom ęki ękami ękach ęki
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|-|-|-|otł
vipf|tać|czę cesz cze cemy cecie czą/cą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący
nm2|ś|ś sia siowi sia siem siu siu|sie siów siom sie siami siach sie
nm3|x|x ksu ksowi x ksem ksie ksie|ksy ksów ksom ksy ksami ksach ksy
vipf|leć|ielę ielesz iele ielemy ielecie ielą|iel ielmy ielcie|ełł ełła ełło ełli ełły|-|-|ielący|ieląc
vipf|ożyć|ożę ożysz oży ożymy ożycie ożą|óż óżmy óżcie|ożył ożyła ożyło ożyli ożyły|ożenie|ożony|ożący|ożąc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|-|ując
vipf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły|odlenie|-|odlący|odląc|-|odlono
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie
nm2|iec|iec ca cowi ca/iec cem cu cu|ce ców com ce cami cach ce
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
nm3|0|0 u/a owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
nm1|el|el ela elowi ela elem elu elu|ele ół ołom ół ółmi ołach ele
a|zły źli
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
nn|e|e a u e em u e|a 0/y om a ami ach a
q|a|a;t/ie;f/u;v/aj;v/óch;v u/óch u/óm/om a;t/ie;f/u;v/óch;v u/oma/iema;f u/óch a;t/ie;f/u;v/aj;v/óch;v
nm3|et|et tu towi et tem cie cie|ty tów tom ty tami tach ty
nm3|dech|dech dechu dechowi dech dechem dechu dechu|dechy dechów tchom dechy tchami dechach dechy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|ywany|-|ując
nf|owa|owa owy owie owę/ową ową owie owa|owy ów owym owy owymi owych owy
vpf|c|knę czesz cze czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|jący
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|-|żąc
vpf|olić|olę olisz oli olimy olicie olą|ól/ol olmy olcie|olił oliła oliło olili oliły|olenie|olony
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|dzenie|dziony
nm3|j|j ju jowi j jem ju ju|je jów/i jom je jami jach je
nm3|ów|ów owiu owiowi ów owiem owiu owiu|owie owi owiom owie owiami owiach owie
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie|czony
nm2|zeł|zeł ła łowi/łu ła łem le le|ły łów łom ły łami łach ły
q|siem|siem;x/śmiu;v śmiu śmiu siem;x/śmiu;v śmiu/śmioma śmiu siem;x/śmiu;v
q|siemset|siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v śmiuset śmiuset siemset;x/śmiuset;v
nm2|sioł|sioł sła słu sła słem śle śle|sły słów słom sły/słów słami słach sły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący
nm1|st|st sta stowi sta stem ście ście|ści stów stom stów stami stach ści
nf|ca|ca cy cy cę cą cy co|ce iec com ce cami cach ce
vpf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony
vipf|ieć|ę iesz ie iemy iecie ą|ij ijmy ijcie|iał iała iało ieli iały|-|-|ący|ąc
q|ę|ę;x/u;v u u ę;x/u;v u/oma u ę;x/u;v
nn|smo|smo sma smu smo smem śmie/smie smo|sma sem/sm smom sma smami smach sma
nm1|cha|cha chy sze chę chą sze cho|chowie chów chom chów chami chach chowie
nm1|eł|eł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony|ący|ąc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|anie|any
vipf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|-|nący|nąc
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
nm3|niek|niek ńka ńkowi niek ńkiem ńku ńku|ńki ńków ńkom ńki ńkami ńkach ńki
nm2|óg|óg oga ogowi oga/óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|-|szcząc
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc|-|to
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc|-|cono
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały
vpf|dzieć|m sz 0 my cie dzą|dz dzmy dzcie|dział działa działo dzieli działy
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|-|-|-|ozł
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie
vpf|yć|ę ysz y ymy ycie ą|0 yjmy yjcie|ył yła yło yli yły|enie|ony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli/ali ały
vpf|kać|kam kasz zcze kamy kacie kają|zcz kajmy kajcie|kał kała kało kali kały
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|odzony
vpf|ździć|żdżę ździsz ździ ździmy ździcie żdżą|ździj ździjmy ździjcie|ździł ździła ździło ździli ździły
nn|ole|ole ola olu ole olem olu ole|ola ól olom ola olami olach ola
nm3|ek|ek ka ekowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
vpf|odlić|odlę odlisz odli odlimy odlicie odlą|ódl ódlmy ódlcie|odlił odliła odliło odlili odliły
nm2|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|-|-|zono
nm3|ół|ół ołu ołowi ół ołem ele ele|oły ołów ołom oły ołami ołach oły
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały
vpf|eć|em esz e emy ecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|-|-|-|ano
vpf|ąść|ądę ądziesz ądzie ądziemy ądziecie ądą|ądź ądźmy ądźcie|adł adła adło edli adły
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując|-|iwano
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały
nf|ć|ć ci ci ć cią ci ci|ci/cie ci ciom ci/cie ciami ciach ci/cie
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|-|szcząc
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|ony
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|iący|iąc|-|iono
nm2|ór|ór ora orowi ora orem orze orze|ory orów orom ory/orów orami orach ory
npt|ła||ła eł łom ła łami łach ła
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|-|-|-|-|yto
nm3|ew|ew wu wowi ew wem wie wie|wy wów wom wy wami wach wy
vpf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty
q|a|a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f a/ej;f
vipf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|ranie|rany|iorący|iorąc
nm3|t|t tu/ta towi t tem cie cie|ty t tom ty tami tach ty
nm3|0|0 a/u owi 0 em u u|e ów om e ami ach e
vipf|ąść|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ądł ędła ędło ędli ędły|ędzenie
vipf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty|-|rąc
nm3|dzień|dzień ednia edniowi dzień edniem edniu edniu|ednie edni edniom ednie edniami edniach ednie
vpf|ziąć|ezmę eźmiesz eźmie eźmiemy eźmiecie ezmą|eźmij eźmijmy eźmijcie|ziął zięła zięło zięli zięły|zięcie|zięty
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie
vipf|ywać|uję ujesz uje ujemy ywacie ują|uj ywajmy ywajcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|spanie|spany
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|ziany
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any
nm3|ód|ód odu odowi ód odem edzie/odzie edzie/odzie|ody odów odom ody odami odach ody
nm1|0|0 a owi a em u u|e ów/y om ów/y ami ach e
vipf|nić|nię nisz ni nimy nicie nią|ń nijmy nijcie|nił niła niło nili niły|-|-|-|niąc
vpf|ąc|ęgnę ęgniesz ęgnie ęgniemy ęgniecie ęgną|ęgnij ęgnijmy ęgnijcie|ągł ęgła ęgło ęgli ęgły
nn|owie|owie owia owiu owie owiem owiu owie|owia ów owiom owia owiami owiach owia
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nm3|0|0 u owi 0 em ie ie|y y om y ami ach y
nm3|roczek|roczek roczku roczkowi roczek roczkiem roczku roczku|latka latek latkom latka latkami latkach latka
nm3|0|0 a owi 0/a em u u|e i om e ami ach e
nf|ola|ola oli oli olę olą oli olo|ole ól olom ole olami olach ole
vipf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|osnący|osnąc|osł
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|-|szczący|szcząc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący
vpf|piąć|epnę epniesz epnie epniemy epniecie epną|epnij epnijmy epnijcie|piął pięła pięło pięli pięły|pięcie|pięty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any|ący|ąc
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|-|czony
nf|pospolita|pospolita ypospolitej/pospolitej ypospolitej/pospolitej pospolitą pospolitą ypospolitej/pospolitej pospolita|ypospolite pospolitych pospolitym ypospolite pospolitymi pospolitych ypospolite
nn|sło|sło sła słu sło słem śle sło|sła sł słom sła słami słach sła
vipf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony|-|iąc
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty|-|ąc
nm2|iec|iec ca cowi ca cem cu cu|ce ców com ce cami cach ce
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
npt|ce||ce iec com ce cami cach ce
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący
a|y i =słońszy
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
nm1|g|g ga gowi ga giem gu gu|gowie/dzy gów gom gów gami gach gowie/dzy
nm3|0|0 u owi 0 em u u|e y/ów om e ami ach e
vipf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
nf|ól|ól oli oli ól olą oli oli|ole oli olom ole olami olach ole
vpf|spiąć|zepnę zepniesz zepnie zepniemy zepniecie zepną|zepnij zepnijmy zepnijcie|spiął spięła spięło spięli spięły|spięcie|spięty
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący|ąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły
vpf|ojrzeć|ojrzę ojrzysz ojrzy ojrzymy ojrzycie ojrzą|ójrz ójrzmy ójrzcie|ojrzał ojrzała ojrzało ojrzeli ojrzały|ojrzenie
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|-|-|-|-|żono
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|-|ący|ąc
nm1|sta|sta sty ście stę stą ście sto|stowie stów stom stów stami stach stowie
nf|a|a y/i i ę ą i o|y i om y ami ach y
nm3|0|0 u/a owi 0 iem u u|i ów om i ami ach i
q|o|o;x/u;v u u o;x/u;v u u o;x/u;v
nf|opa|opa opy opie opę opą opie opo|opy óp opom opy opami opach opy
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nm3|eń|eń nia niowi eń niem niu niu|nie ni niom nie niami niach nie
nm2|seł|seł sła słowi sła słem śle śle|sły słów słom sły słami słach sły
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
nf|a|a y ie ę ą ie o|e 0 om e ami ach e
nm2|0|0 a owi a em ie ie|y/i ów om y/ów ami ach y/i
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
vipf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony|kący|kąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|-|ejący
nf|ba|ba by bie bę bą bie bo|by eb bom by bami bach by
nm3|st|st stu/sta stowi st/sta stem ście ście|sty stów stom sty stami stach sty
nm1|0|0 a owi a em u u|e i om i/e ami ach e
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|ząc
vipf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ęś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie|-|ęsący|ęsąc
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony|ący
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|-|-|ąc
nm1|ek|ek ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony|orzący|orząc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|-|-|-|to
nm3|ąc|ąc ąca ącowi ąc ącem ącu ącu|ące ęcy ącom ące ącami ącach ące
nm3|ń|ń niu niowi ń niem niu niu|nie ni niom nie niami niach nie
nn|cho|cho cha chu cho chem chu cho|szy szu szom szy szami szach szy
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy czcie|kł kła kło kli kły
vpf|eć|ę ysz y ymy ycie ą|yj yjmy yjcie|ał ała ało eli ały|enie|-|-|-|-|ano
a|y i =ukochańszy
a|y i =umiarkowańszy
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|-|rany
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały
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
vipf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|ędnięcie|-|ędnący
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc|-|niono
vipf|sieć|szę sisz si simy sicie szą|ś śmy ście|siał siała siało sieli siały|szenie|-|szący|sząc
nf|sła|sła sły śle słę słą śle sło|sły seł słom sły słami słach sły
vipf|ec|okę eczesz ecze eczemy eczecie oką|ecz eczmy eczcie|ókł okła ekło ekli ekły|eczenie|eczony|ekący|okąc|okł
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|-|żąc
npt|chy||chy ch chom chy chami szech chy
nm1|0|0 a owi a iem u u|i/owie ów om i/ów ami ach i/owie
nm1|0|0 a owi a em u u|owie/e ów om ów ami ach owie/e
nm1|ódz|ódz odza odzowi odza odzem odzu odzu|odzowie odzów odzom odzów odzami odzach odzowie
npt|ota||ota ót otom ota otami otach ota
nm1|óg|óg oga ogowi oga ogiem ogu ogu|ogowie ogów ogom ogów ogami ogach ogowie
vipf|zeć|zę zesz ze/e zemy zecie ą|zyj zyjmy zyjcie|zał zała zało zeli zały|zenie|-|zący
vpf|spiąć|espnę espniesz espnie espniemy espniecie espną|espnij espnijmy espnijcie|spiął spięła spięło spięli spięły|spięcie
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|-|-|ywano
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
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
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|-|ojony
vipf|ać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ał ała ało ali ały|anie|any|ujący|ując
vpf|eść|odę edziesz edzie edziemy edziecie odą|edź edźmy edźcie|ódł odła odło edli odły|-|edziony|-|-|odł
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|olenie|olony
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|-|-|owano
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie
vpf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|-|kany
vpf|c|gnę gniesz gnie gniemy gniecie gną|gnij gnijmy gnijcie|gł gła gło gli gły|żenie/gnięcie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|-|-|-|jąc
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|ujący|ując
vpf|spać|śpię śpisz śpi śpimy śpicie śpią|śpij śpijmy śpijcie|spał spała spało spali spały|-|spany
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie
vpf|ąść|ęsę ęsiesz ęsie ęsiemy ęsiecie ęsą|ąś ąśmy ąście|ąsł ęsła ęsło ęśli ęsły|ęsienie
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|-|-|żąc
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|-|-|szcząc
nm3|ąb|ąb ęba ębowi ąb ębem ębie ębie|ęby ębów ębom ęby ębami ębach ęby
nn|oże|oże oża ożu oże ożem ożu oże|oża óż ożom oża ożami ożach oża
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|-|-|-|ono
vipf|obić|obię obisz obi obimy obicie obią|ób óbmy óbcie|obił obiła obiło obili obiły|obienie|obiony|obiący|obiąc
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie|ony
vpf|edrzeć|edrę edrzesz edrze edrzemy edrzecie edrą|edrzyj edrzyjmy edrzyjcie|darł darła darło darli darły|darcie|darty
vpf|emleć|mielę mielesz miele mielemy mielecie mielą|miel mielmy mielcie|mełł mełła mełło mełli mełły
vpf|emrzeć|emrę emrzesz emrze emrzemy emrzecie emrą|emrzyj emrzyjmy emrzyjcie|marł marła marło marli marły
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły
vpf|zetrzeć|zetrę zetrzesz zetrze zetrzemy zetrzecie zetrą|zetrzyj zetrzyjmy zetrzyjcie|starł starła starło starli starły|starcie|starty
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|giąć|egnę egniesz egnie egniemy egniecie egną|egnij egnijmy egnijcie|giął gięła gięło gięli gięły|gięcie|gięty
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|nięty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|żony
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły|czenie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vipf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|-|any|ący|ąc
vpf|ędnąć|ędnę ędniesz ędnie ędniemy ędniecie ędną|ędnij ędnijmy ędnijcie|ądł ędła ędło ędli ędły|-|ędnięty
a|zły źli źlejszy
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|-|ząc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|-|ąc
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vipf|ać|am asz a amy acie zą|aj ajmy ajcie|ał ała ało ali ały|anie|-|zący|ząc
a|zny źni
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|-|-|niąc
nm2|0|0 ia iowi ia iem iu iu|ie i iom ie iami iach ie
vipf|reć|rę resz re remy recie rą|ryj ryjmy ryjcie|arł arła arło arli arły|arcie|arty|rący
a|smy śmi
nm1|g|g ga gowi g/ga giem gu gu|dzy/gi gów gom gi/gów gami gach dzy/gi
nm3|y|y ego emu y ym ym y|e ych ym e ymi ych e
nm3|cień|cień tnia tniowi cień tniem tniu tniu|tnie tni tniom tnie tniami tniach tnie
nm3|zień|zień nia niowi zień niem niu niu|nie ni niom nie niami niach nie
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
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
raz 787 time (as in three times), occasion; once
lato 645 summer
osoba 182 person
każdy 399 every, each; everyone
miejsce 69 place; seat; room (space)
cały 48 whole, all; unharmed
strona 6 side; page, website; party (to a deal)
dwa 559 two
tama 6 dam
lud 30 people, folk
wiele 257 many, much
Maja 661 a woman’s name
drugi 211 second; the other
kilka 617 a few, several
koniec 215 end
część 8 part, piece; some (of)
działać 81 to work, to function; to act =zadziałać
znaleźć 426 to find; (się) to turn up, to end up =znajdować
sposób 204 way, manner, method
grupa 6 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
żyto 132 rye
cel 64 goal, purpose; target
temat 9 subject, topic, theme
historia 1 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
trzy 363 three
mieść 669 to sweep (rare)
własny 146 own, one’s own
pewny 5 sure, certain; reliable
dziać 562 (się) to happen, to be going on
tył 40 back, rear
inform|-acja 1 information, piece of information <informować ~INTL:cja
tyle 257 so much, so many
system 4 system
ile 257 how much, how many
pot 9 sweat
różny 0 different, various
bóg 507 god; God
istnieć 393 to exist =zaistnieć
program 4 programme, schedule; computer program
należeć 135 to belong (to: do); (należy) one should
rząd 30 government; row, line
sytuacja 1 situation
projekt 9 project, plan, design; draft (of a law)
pieniądz 723 money (usually pieniądze), currency
chwila 78 moment, while
firma 6 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 8 death
partia 1 (political) party; game (of chess); batch
nadzieja 178 hope
więk|-sz|-ość 8 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
rada 33 advice; council, board
władz|-a 23 power, authority; the authorities <władać
czuć 243 to feel; to smell; (się) to feel (well, ill) =poczuć
wiek 13 age; century
lista 221 list
typ 4 type, kind; guy (informal)
praw|-dz|-iwy 38 true, real, genuine <prawda #||(adjective)
badać 7 to study, to research; to examine =zbadać
brak 13 lack, shortage; there is no
siła 115 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 3 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 642 whore; as a curse: fuck! (vulgar)
wieko 62 lid (of a box or coffin)
dobr|-o 547 good, goodness; (plural) goods <dobry
prezydent 45 president; mayor (of a large city)
głos 4 voice; vote
fakt 9 fact
częsty 104 frequent, common
pełny 5 full; complete
wzgląd 278 consideration, regard, respect
moment 9 moment
punkt 9 point, spot; item (on a list)
dziewczyna 6 girl; girlfriend
na-|zw|-a 6 name (of a thing or place) <nazwać ~NOM:zero
członek 70 member (of a group)
bada|-nie 3 examination, test; (plural) research <badać ~NOM:vn
stanowić 410 to be, to make up, to constitute
walka 22 fight, struggle, battle
zespół 248 team, group; band; syndrome
seria 1 series, batch
poziom 4 level, standard
dotyczyć 291 to concern, to be about, to apply to
środek 19 middle, centre; means, measure; agent
wierz|-yć 171 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
społeczny 0 social, public, community
Ida 33 a woman’s name
klasa 6 class, year (at school); classroom
teren 4 area, ground, terrain
rodzic 101 parent <rodzić
akcja 1 action, campaign; share (in a company)
maj 174 May
artykuł 40 article; item, product
Europa 6 Europe
tworzyć 880 to create, to form =stworzyć
ruch 73 movement, motion; traffic; exercise <ruszać
policja 1 police
szukać 7 to look for, to search =poszukać
kultura 26 culture; good manners
bronić 206 to defend, to protect (from: przed) =obronić
s-|potka|-nie 3 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 9 internet
wiedz|-a 23 knowledge <wiedzieć
europej|-ski 11 European <Europa ~ADJ:ski
moż|-liw|-ość 8 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 23 border, limit
serce 69 heart
źródło 114 source; spring (of water)
okres 4 period, time; (menstrual) period
jedn|-ać 28 to reconcile; to win over <jeden =pojednać #|(verb)
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 86 text; lyrics
minuta 21 minute
rozwój 98 development, growth <rozwijać
potrafić 759 to be able to, to know how to
rzec 799 to say (literary)
forma 6 form, shape; mould
podobać 80 (się) to appeal to (podoba mi się: I like it) =spodobać
patrzyć 171 to look (at: na) =popatrzyć
wersja 1 version
medium 56 medium (of communication); psychic
ciało 356 body
centrum 56 centre, town centre
sąd 30 court (of law); judgement, opinion
podobny 5 similar (to: do), alike
święty 111 holy, sacred; saint
o-|chron|-a 6 protection; security (guards) <ochronić ~NOM:zero
para 26 pair, couple; steam
na-|zwać 127 to call, name <zwać =nazywać #onto
zaraz|-a 6 plague, pestilence, epidemic <zarazić
na-|zywać 7 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
oba 692 both
media 309 the media; utilities (gas, water)
autor 31 author
ogół 40 the whole; (w ogóle) at all; (na ogół) usually
sta|-ły 48 constant, permanent, regular; solid <stać #|…-ed
liczyć 75 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 846 chance, opportunity
minister 274 minister (in government)
za-|chować 32 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
komentarz 57 comment, commentary
warta 21 guard, guard duty
s-|tworzyć 198 to create, to make <tworzyć =tworzyć ~ASP:pf
cztery 363 four
cena 6 price
budyn|-ek 24 building <budować ~NOM:ek
twarz 72 face
obecny 0 present, current
tysiąc 882 thousand
postać 756 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 14 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 790 role, part; farmland, soil
starać 81 (się) to try; to apply (for: o) =postarać
pozwolić 444 to allow, to let =pozwalać
dziej|-e 251 history, the past <dziać
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
rana 6 wound, injury
rosyj|-ski 11 Russian <Rosja ~ADJ:ski
wykonać 32 to carry out, to perform, to make =wykonywać
marzec 413 March
walcz|-yć 171 to fight, to struggle <walka #|(verb)
ameryk|-ański 11 American <Ameryka ~ADJ:ski
cieszyć 116 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 89 to be enough, to suffice <starczyć =wystarczać #done
opinia 1 opinion; reputation
materiał 40 material; cloth, fabric
tytuł 40 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
wydarzyć 106 (się) to happen, to occur =wydarzać
prosty 104 simple, easy; straight
po-|jawić 176 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 38 possible <móc #|(adjective)
tłumacz|-yć 75 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
milion 65 million
konto 132 account (at a bank or online)
po-|trzeb|-a 6 need <trzeba #(faded)
studio 386 studio
broń 123 weapon, arms
wspólny 0 common, shared, joint
trwać 16 to last, to go on =potrwać
rama 6 frame
stopień 264 degree; step, stair; mark, grade
za-|kończ|-yć 14 to finish, to end, to complete <kończyć =kończyć #done
Rosja 1 Russia
suma 6 sum, total, amount
nagrod|-a 102 prize, award, reward <nagrodzić
szczęście 29 happiness; luck
warunek 24 condition
społecz|-eństwo 15 society <społeczny ~SFX:stwo
styl 64 style
z-|jednoczyć 14 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
niem|-iec|-ki 11 German <Niemiec ~ADJ:ski
wart|-ość 8 value, worth <wart ~SFX:osc
obraz 4 picture, painting, image
kwestia 1 question, issue, matter
bliski 502 close, near; (plural) loved ones
jasny 145 bright, light, clear
błąd 278 mistake, error
działal|-n|-ość 8 activity, work; business <działać ~SFX:osc
premiera 26 premiere, first night; launch, release
wina 6 fault, guilt, blame
dziwny 5 strange, odd, weird
wymagać 7 to require, to demand, to need
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
sieć 8 network, net, web; chain (of shops)
doświadczyć 14 to experience, to undergo =doświadczać
racja 1 being right (mieć rację), reason; ration
premier 31 prime minister
studium 56 study (of a subject); training college
chor|-oba 182 illness, disease <chory #|(noun)
piosen|-ka 2 song <pieśń ~DIM:fn
styczeń 843 January
bez-|piecz|-eństwo 15 safety, security <bezpieczny ~SFX:stwo
poł|-owa 95 half; middle <pół #|(noun)
złot|-y 60 gold, golden; zloty (the currency) <złoto
od-|być 194 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 1 production, output <produkować ~INTL:cja
reszta 21 the rest, remainder; change (money)
linia 1 line; (transport) route
sezon 4 season (for sport, tourism, TV)
wola 1 will, wish
ofiara 310 victim; sacrifice, offering
region 4 region
o-|siągnąć 85 to achieve, to reach, to attain <sięgnąć =osiągać #done
świetny 5 great, excellent, brilliant
gmina 6 commune, municipality (a local district)
szkoda 102 a pity, a shame (szkoda, że …); harm, damage
klub 4 club
atak 13 attack; fit (of illness, rage)
numer 27 number; issue (of a magazine)
zawierać 7 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 947 to depend (on: od); to matter (to someone)
bud|-owa 95 construction; building site; structure <budować #|(noun)
wydarz|-enie 3 event <wydarzyć ~NOM:vn
święt|-o 868 holiday, feast day, celebration <święty
komisja 1 commission, committee, board
pozycja 1 position; item (on a list)
prywatny 5 private, personal
Francja 1 France
mielić 183 to grind, to mince =zmielić
moc 72 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 53 boss, head, chief
cela 78 cell (of a prison, a monastery)
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
po-|z-|o-|sta|-ły 48 remaining, other, the rest of <pozostać #||||…-ed
przekonać 32 to convince, to persuade; (się) to find out =przekonywać
zdobyć 194 to win, to gain, to get; to conquer =zdobywać
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
wieczór 901 evening
sukces 4 success
prze-|praszać 16 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
twierdzić 453 to claim, to say, to maintain
o-|kreślić 44 to define, to describe, to determine <kreślić =określać #around
sens 4 sense, meaning, point
krew 404 blood
kontrola 1 check, inspection; control
brzmieć 511 to sound; to read, to go (of a text) =zabrzmieć
szpital 141 hospital
za-|chod|-ni 52 western, west <zachód #||(adjective)
pięć 252 five
jedn|-ost|-ka 2 unit; individual <jedność ~DIM:fn
Jezus 607 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 540 far, distant
por 61 pore (in the skin); leek
średni 52 average, medium, middle; secondary (school)
piąć 722 (się) to climb (of plants, paths)
bank 13 bank
o-|bron|-a 6 defence <obronić ~NOM:zero
doświadcz|-enie 3 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 81 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 9 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 5 nice, great, cool
próba 6 attempt, try; test, trial; rehearsal
pozwalać 81 to allow, to let <pozwolić =pozwolić
jedz|-enie 3 food; eating <jeść ~NOM:vn
kontakt 9 contact; electric socket (informal)
boleć 506 to hurt, to ache =zaboleć
sil|-ny 5 strong, powerful <siła ~ADJ:ny
z-|gadzać 81 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
pora 301 time (of day); (pora roku) season
dzisiej|-szy 137 today’s, present-day <dzisiaj #|of …
ob-|raz|-a 6 insult, offence <obrazić ~NOM:zero
wspaniały 124 wonderful, magnificent, splendid
parę 716 a couple, a few
o-|granicz|-yć 14 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
ogrom|-ny 5 huge, enormous <ogrom ~ADJ:ny
obszar 27 area, territory
koszt 340 cost, expense
dokument 9 document; documentary
wy-|korzyst|-ać 32 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
za-|chowa|-nie 3 behaviour <zachować ~NOM:vn #for keeps|keep
francu|-ski 11 French <Francuz ~ADJ:ski
ws-|chod|-ni 52 eastern, east <wschód #||(adjective)
z-|niszczyć 14 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
serial 58 TV series
światło 866 light
let|-ni 52 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 554 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 6 thesis, claim, argument
wy-|bor|-czy 20 electoral, election <wybory #||(adjective)
na-|zw|-isko 62 surname, last name <nazwa #||(noun)
armia 1 army
link 13 link (on the web)
żołnierz 34 soldier
konkurs 4 contest, competition
piękn|-o 15 beauty <piękny
po-|trzeb|-ny 5 needed, necessary <potrzeba ~ADJ:ny
dupa 6 arse, ass (vulgar)
stacja 1 station
o-|głos|-ić 93 to announce, to declare <głosić =ogłaszać #all around
facet 45 guy, bloke
treść 8 content, contents
zwykły 151 ordinary, usual, plain
okol|-ica 23 area, neighbourhood, surroundings <około #around|thing
wrażenie 3 impression, sensation
stos|-unek 24 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
scena 6 stage; scene
dawny 5 former, old, of long ago
witać 7 to welcome, to greet =powitać
prezes 63 chairman, president (of a company)
odpowied|-ni 276 suitable, appropriate, right <odpowiadać #|(adjective)
kończ|-yć 75 to finish; (się) to end, run out <koniec =skończyć #|(verb)
eduk|-acja 1 education <edukować ~INTL:cja
wes-|przeć 893 to support, to help <przeć =wspierać #up
za-|groz|-ić 119 to threaten, to endanger <grozić =zagrażać
po-|czuć 150 to feel, to sense; to smell <czuć =czuć ~ASP:pf
element 9 element, part
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
wyspa 6 island
finans|-owy 0 financial <finanse ~ADJ:owy
ws-|pierać 7 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 65 a hair; hair (in the plural)
różn|-ica 23 difference <różny #|thing
obywatel 117 citizen
po-|z-|o-|sta|-ć 332 to remain, to stay, to be left <zostać =pozostawać #behind
u-|czu|-cie 29 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 55 to lose; to waste <tracić =tracić ~ASP:pf
s-|twierdzić 50 to state; to find, to establish <twierdzić =stwierdzać #done
wy-|korzyst|-ywać 68 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 627 turn (in a queue or game); railway
bohater 131 hero; main character
drużyna 6 team; (scout) troop
produkt 9 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 86 height (of a person); growth, increase <wzrosnąć ~NOM:zero
trafić 42 to hit (a target); to get to, to end up =trafiać
kategoria 1 category
kolor 27 colour
o-|czek|-iwać 112 to expect, to await <czekać ~ASP:ipf #(faded)
pewn|-ość 8 certainty, confidence <pewny ~SFX:osc
metoda 33 method
traktować 12 to treat =potraktować
po-|jawiać 16 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 812 judge; referee <sądzić #judge|one who
chłop|-ak 352 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 29 use <użyć ~NOM:vn #(faded)|use
urząd 278 (government) office, authority; post
polecać 7 to recommend; to instruct, to order <polecić =polecić
koło 401 wheel; circle
po-|przed|-ni 52 previous, former <przed #(faded)||(adjective)
zastanawiać 81 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 744 field; area
kara 26 punishment, penalty, fine
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 8 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 1 union
gwiazda 389 star
brak|-ować 205 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
marka 2 brand, make; mark (old currency)
krok 13 step, pace
energia 1 energy, power
płyta 21 record, disc, album; slab, panel
po-|przeć 153 to support, to back <przeć =popierać #along
Ukraina 6 Ukraine
wywiad 30 interview; intelligence (service)
życzyć 171 to wish (someone something)
portal 58 website, web portal
ból 348 pain, ache <boleć
dyrektor 31 director, manager; head (of a school)
trakt 9 (w trakcie) during; route, highway
u-|zyskać 32 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 5 normal; full-price (ticket) <norma ~INTL:alny
relacja 1 relationship; account, report
gospodar|-czy 20 economic <gospodarka #manager|(adjective)
ws-|par|-cie 29 support <wesprzeć ~NOM:vn #up
marzyć 116 to dream (of: o), daydream
służ|-yć 171 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 62 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 18 participant
profil 58 profile
dzien|-nik|-arz 34 journalist <dziennik ~SFX:arz
po-|dróż 72 journey, trip, travel <droga #along
za-|praszać 7 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 6 party; event
opozycja 1 opposition
model 58 model
u-|sunąć 97 to remove, to delete <sunąć =usuwać #away
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 24 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 1 function; post, role
sądz|-ić 140 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 310 faith, belief
baza 6 base, basis
ciężki 161 heavy; hard; serious (of an illness)
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
pełn|-ić 720 to perform (a duty), to hold (an office) <pełny ~VRB:ić
los 4 fate, lot; lottery ticket
kampania 1 campaign
ściana 6 wall
Ameryka 22 America
kasa 6 till, checkout, ticket office; money
przyczyna 6 cause, reason
o-|przeć 153 to lean, to base (on: na); (się) to resist <przeć =opierać #against
po-|wietrz|-e 96 air <wiatr #(faded)
klient 45 customer, client
kandydat 45 candidate, applicant
technologia 1 technology
gospodar|-ka 2 economy; management <gospodarz #manager|(activity)
wykon|-ywać 68 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 49 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 6 advertisement, advert; advertising
dokonać 32 to carry out, to make; to accomplish =dokonywać
teoria 1 theory
po-|równ|-ać 32 to compare <równać =porównywać #done
auto 132 car
trasa 6 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 35 surface; area <wierzch #along||(noun)
telewizja 1 television, TV
wynikać 80 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 24 result, effect, consequence
rosnąć 791 to grow, to rise, to increase =urosnąć
charakter 27 character, personality; nature
po-|święc|-ić 55 to devote, to sacrifice; to consecrate <święcić =poświęcać
dama 6 lady; queen (in cards)
tłumacz|-enie 3 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
Łódź 305 Łódź (city)
łódź 305 boat
test 86 test
spojrzeć 834 to look, to glance (at: na) =spoglądać
słaby 38 weak, poor
po-|czu|-cie 29 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
zwać 982 to call, to name
metr 61 metre
Poznań 109 Poznań (city)
opieka 22 care; custody, guardianship
z-|ginąć 154 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 6 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 6 play, fun, game; party <zabawić ~NOM:zero
mistrz 92 master, champion
obóz 193 camp
kanał 40 channel, canal; sewer
polegać 16 to rely (on: na); to consist (in: na)
liść 652 leaf
zdarzyć 106 (się) to happen, to occur =zdarzać
udo 272 thigh
mina 6 expression, face; mine (explosive)
interes 4 business, deal; interest
strefa 6 zone, area
za-|pewn|-ić 37 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 102 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange =zorganizować
Londyn 4 London
komputer 61 computer
piłka 2 ball; (piłka nożna) football
chuj 241 dick (vulgar)
medycz|-ny 0 medical <medycyna
robot 207 robot; (kitchen) food processor
kod 30 code
nieco 683 a little, somewhat, slightly <co
przestrzeń 123 space, expanse
osob|-isty 104 personal, private <osoba #|of …
gówno 237 shit, crap (vulgar)
religia 1 religion
có|-ż 529 well, oh well; what (emphatic) <co #what
dolar 130 dollar
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
narzędzie 69 tool, instrument
za-|groż|-enie 3 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 234 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 140 to govern, to rule, to be in charge <rząd #|(verb)
lewy 0 left; fake, dodgy (informal)
konstytucja 1 constitution
fan 63 fan, admirer
papież 34 pope
zł|-o 974 evil, wrong, harm <zły
obiekt 9 object; building, facility
żart 9 joke
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
s-|towarzysz|-yć 14 (się) to form an association <towarzysz #together||(verb)
chronić 206 to protect (from: przed) =ochronić
u-|lubi|-ony 369 favourite <lubić ~PART:ny #done
s-|towarzysz|-enie 3 association, society <stowarzyszyć ~NOM:vn
Chiny 94 China
mapa 6 map
po-|par|-cie 29 support, backing <poprzeć ~NOM:vn
obcy 20 foreign, strange; a stranger
dzieło 375 work (of art), creation
mózg 13 brain
po-|twierdzić 50 to confirm <twierdzić =potwierdzać #done
cierpieć 526 to suffer (from: na); (nie cierpieć) to hate
instytucja 1 institution
platforma 6 platform
hasło 294 password; slogan; dictionary entry
akt 340 act; (birth) certificate; nude (in art)
rzeka 22 river
o-|puścić 74 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
produc|-ent 45 producer, manufacturer <produkować #|one who
ksiądz 636 (Catholic) priest
po-|szuk|-iwać 112 to search for, to seek <poszukać ~ASP:ipf
bawić 496 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 3 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 9 report
o-|środek 19 centre (a place, an institution); resort <środek
skala 78 scale, extent
szczyt 9 peak, summit, top; rush hour
sala 78 hall, large room; (hospital) ward
wy-|jaśn|-ić 37 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
po-|z-|o-|stawać 333 to remain, to stay <pozostać =pozostać ~ASP:ipf
duch 212 spirit, ghost
dotrzeć 553 to reach, to get (to: do) =docierać
licz|-ny 5 numerous <liczyć ~ADJ:ny
Wrocław 323 Wrocław (a city in south-west Poland)
republika 22 republic
areszt|-ować 12 to arrest <areszt =zaaresztować ~VRB:ować
kierować 12 to direct, to send; to manage; to drive =skierować
tradycja 1 tradition
blog 504 blog
sześć 252 six
piąt|-ka 2 a five (number, school mark); high five <piąty #|thing
powodzić 762 (się) to do well, to get on (in life)
opcja 1 option
dół 248 bottom; hole; (na dole) downstairs
lud|-n|-ość 8 population <ludny ~SFX:osc
festiwal 58 festival
konferencja 1 conference
taca 23 tray
wyrok 13 sentence, verdict, judgement
gośc|-ić 586 to host, to entertain; to be a guest <gość =ugościć #|(verb)
z-|głos|-ić 93 to report, to submit; (się) to come forward <głosić =zgłaszać #done
czyn|-ić 206 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 11 Catholic <katolik ~ADJ:ski
palec 218 finger; toe
minister|-stwo 15 ministry <minister ~SFX:stwo
za-|rządzać 7 to manage, to run; to order <zarządzić
od-|bywać 7 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 3 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
martwić 253 to worry; (się) to be worried =zmartwić
niebo 15 sky, heaven
Paweł 719 a first name
album 4 album
w-|czes|-ny 145 early <czas ~ADJ:ny #in
sprawiedliw|-ość 8 justice, fairness <sprawiedliwy ~SFX:osc
spokój 98 peace, calm, quiet
mistrz|-ostwo 15 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 5 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
peł|-nia 35 fullness; full moon <pełny ~SFX:place
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
po-|pierać 7 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
nie-|wielki 11 small, slight <wielki ~ADJ:neg
po-|równa|-nie 3 comparison <porównać ~NOM:vn
konkret|-ny 5 specific, definite, concrete <konkret ~ADJ:ny
lot 9 flight <lecieć
śmiać 862 (się) to laugh (at: z) =zaśmiać
palić 183 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
spółka 2 company, partnership
usta 236 mouth, lips
demokracja 1 democracy
ogień 264 fire; a light (for a cigarette)
masa 6 mass; lots, loads (of)
nienawidzić 140 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 854 wide, broad
Andrzej 101 a first name
za-|kończ|-enie 3 ending, conclusion <zakończyć ~NOM:vn
skóra 26 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 8 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 257 not much, not many, little <wiele
po-|w-|sta|-ły 48 that has arisen, formed, resulting <powstać #|||…-ed
u-|mieścić 74 to place, to put <mieścić =umieszczać #settled|place
liga 49 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
plac 64 square (in a town); yard, site
wy-|starczać 108 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
marz|-enie 3 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 965 to die, to pass away
plus 65 plus; advantage
u-|wierz|-yć 265 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
Hiszpania 1 Spain
wróg 915 enemy, foe
hotel 58 hotel
z-|więk|-sz|-yć 14 to increase <większy =zwiększać ~VRB:ić #make
tło 114 background
zwycię|-stwo 15 victory, win <zwyciężyć ~SFX:stwo
wizyta 21 visit; appointment
siedem 814 seven
policj|-ant 45 policeman, police officer <policja #|one who
seks 4 sex (sexual activity)
miara 310 measure, measurement; extent
Żyd 468 Jew (a member of the Jewish people)
fragment 9 part, fragment; excerpt
byt 9 existence, being; livelihood <być
cał|-ość 8 the whole, entirety <cały ~SFX:osc
za-|prosić 93 to invite <prosić =zapraszać #to a place
rozwijać 7 to develop; to unroll, to unfold <rozwinąć =rozwinąć
marsz 64 march
euro 47 euro
powodz|-enie 3 success; good luck! <powodzić ~NOM:vn
u-|rządz|-ić 50 to furnish, to arrange, to organise <rządzić =urządzać #into shape|order|(verb)
weekend 30 weekend
gaz 4 gas; accelerator (in a car)
Afryka 22 Africa
pacjent 45 patient
z-|woln|-ić 37 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make|free; slow
istot|-ny 5 essential, significant, relevant <istota ~ADJ:ny
dziedzina 6 field, area (of knowledge)
strach 73 fear, fright
pozytywny 5 positive
u-|wielbiać 226 to adore, to love <wielbić #(faded)
minąć 97 to pass, go by, be over =mijać
niesamowity 60 incredible, amazing; uncanny
moc|-ny 5 strong, powerful <moc ~ADJ:ny
skarb 4 treasure; (state) treasury
hala 78 large hall, sports hall; mountain pasture
śmiesz|-ny 5 funny, ridiculous <śmiech ~ADJ:ny
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
sejm 4 the Sejm (lower house of parliament)
parlament 9 parliament
transport 9 transport; shipment
typ|-owy 38 typical <typ ~ADJ:owy
stolica 23 capital (city)
ciąża 23 pregnancy
lider 31 leader
statek 24 ship
kawał|-ek 19 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 62 risk
maszyna 6 machine
komunik|-acja 1 communication; public transport <komunikować ~INTL:cja
Maria 1 a first name
strasz|-ny 5 terrible, awful; scary <strach ~ADJ:ny
gatunek 24 species; genre; kind, sort
emocja 1 emotion; excitement (in the plural)
przedsiębior|-stwo 15 company, business, enterprise <przedsiębiorca ~SFX:stwo
za-|trud|-n|-ić 37 to employ, to hire, to take on <trudnić =zatrudniać #done
funkcjon|-ować 43 to function, to work <funkcja ~VRB:ować
tweet 473 tweet
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
centr|-alny 0 central <centrum ~INTL:alny
s-|trat|-a 21 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 3 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 5 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 131 professor; secondary-school teacher
kariera 26 career
po-|stanowić 175 to decide, to resolve <stanowić =postanawiać #done|decide
prze-|rw|-a 6 break, pause, interval; gap <przerwać ~NOM:zero
idea 1 idea, concept
protest 86 protest
współ-|czes|-ny 145 contemporary, modern, present-day <czas ~ADJ:ny #together
dług 13 debt
powtarzać 7 to repeat; to revise (for a test) <powtórzyć =powtórzyć
właściwy 38 right, proper, appropriate
stopa 841 foot; rate (of interest, unemployment)
nie-|podleg|-ł|-ość 8 independence (of a country) <niepodległy ~SFX:osc
natura 26 nature
sprzęt 9 equipment, gear
miejsc|-ow|-ość 8 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 58 symbol
uderzyć 14 to hit, to strike =uderzać
z-|gromadz|-ić 50 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
lecz|-enie 3 treatment <leczyć ~NOM:vn
s-|potykać 7 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 6 analysis
u-|tworzyć 198 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 17 engine, motor <siła ~SFX:nik
istn|-ienie 3 existence <istnieć ~NOM:vn
powiat 407 county, district
bilet 9 ticket
flaga 49 flag
misja 1 mission
w-|ręcz|-yć 14 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 8 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 145 modern <nowy ~CMP:compound #new||time
partner 31 partner
reforma 6 reform
warszaw|-ski 11 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
martwy 0 dead, lifeless
forum 56 forum
zadowolić 44 to satisfy, to please =zadowalać
prezent 9 present, gift
dziewczyn|-ka 2 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 1 publication <publikować ~INTL:cja
umierać 16 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 3 restriction, limit <ograniczyć ~NOM:vn
tracić 189 to lose; to waste =stracić
u-|sta|-l|-ić 44 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
koszt|-ować 43 to cost; to taste, try <koszt ~VRB:ować
biznes 4 business
prze-|wod|-nicz|-yć 116 to chair, to preside over <przewodnik #|||(verb)
kwiat 407 flower
dusza 23 soul
stop 4 stop, halt; alloy (of metals)
za-|interesowa|-nie 3 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 236 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 1 agency <agent #|(noun)
zbrodnia 35 serious crime, atrocity
etap 4 stage, phase
rak 59 cancer; crayfish
świadek 70 witness
struktura 26 structure
stal 245 steel
papier 27 paper
ślub 4 wedding, marriage; vow
za-|rząd 30 board, management <zarządzać ~NOM:zero
szczegół 40 detail
wy-|obraz|-ić 119 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
pas 65 belt; lane, strip; waist
biblioteka 22 library; bookcase
indywidualny 0 individual
dług|-ość 8 length <długi ~SFX:osc
kamień 109 stone, rock
obecn|-ość 8 presence, attendance <obecny ~SFX:osc
start 9 start; take-off, launch
Włoch|-y 910 Italy <Włoch
złoto 132 gold
klimat 9 climate; atmosphere, mood
o-|siągnię|-cie 29 achievement <osiągnąć ~NOM:vn
standard 30 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
cud 530 miracle, wonder
cecha 133 feature, trait, characteristic
szkol|-ić 857 to train, to instruct <szkoła =wyszkolić #|(verb)
u-|rządz|-enie 3 device, appliance <urządzić ~NOM:vn #into shape|order
rozum 4 reason, mind, intellect
decydować 125 to decide; (się) to make up one’s mind =zdecydować
administr|-acja 1 administration, management <administrować ~INTL:cja
sekunda 33 second (of time)
dum|-ny 5 proud (of: z) <duma ~ADJ:ny
gimnazjum 56 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
ciążyć 357 to weigh (on: na)
konflikt 9 conflict
ryba 6 fish
fundusz 84 fund, funds
japoń|-ski 11 Japanese <Japonia ~ADJ:ski
fund|-acja 1 foundation (an organisation) <fundować ~INTL:cja
o-|skarż|-yć 14 to accuse (of: o), to charge <skarżyć =oskarżać #against
galeria 1 gallery; shopping centre
za-|baw|-ny 5 funny, amusing <zabawa ~ADJ:ny
aplik|-acja 1 app, application; legal training <aplikować ~INTL:cja
chiń|-ski 11 Chinese <Chiny ~ADJ:ski
tren|-er 31 coach, trainer <trenować #|one who
towarzy|-stwo 15 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
liceum 56 secondary school (age 15 to 19)
twór|-ca 41 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 3 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 1 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 68 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
s-|pełn|-ić 37 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
mięso 15 meat
całk|-owity 60 complete, total <cały #|(adjective)
komitet 9 committee
konsekwencja 1 consequence; consistency
kolej|-ka 2 queue; round (of games); small railway <kolej ~DIM:fn
dno 366 bottom (of the sea, a glass)
edyc|-ja 1 edition, round (of an event); editing <edytować #|(noun)
za-|skoczyć 14 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
instytut 9 institute
s-|pędzić 50 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 453 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
uczestnicz|-yć 116 to take part, to participate (in: w) <uczestnik #|(verb)
świadcz|-yć 75 to testify; to be a sign (of: o); to provide <świadek #|(verb)
doktor 31 doctor (medical or PhD)
przy-|być 430 to arrive, to come; to increase <być =przybywać #arriving
wiosna 463 spring (the season)
świadom|-ość 8 awareness, consciousness <świadomy ~SFX:osc
pokolenie 3 generation
katastrofa 6 disaster, catastrophe, crash
płeć 731 sex, gender
wątp|-liw|-ość 8 doubt <wątpliwy ~SFX:osc
ton 4 tone, note
uchodź|-ca 41 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 26 damn!; cholera
fala 78 wave
chęć 8 wish, desire, willingness <chcieć
ramię 326 shoulder, arm
społeczn|-ość 8 community <społeczny ~SFX:osc
zdarzać 108 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 1 Japan
sesja 1 session; exam period; photo shoot
zamiar 27 intention, plan <zamierzać
umiejęt|-n|-ość 8 skill, ability <umiejętny ~SFX:osc
ćwiczyć 75 to practise, to exercise, to train =poćwiczyć
za-|mach 73 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 18 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 1 province; the provinces
organ 4 organ (of the body); authority, body
tona 6 tonne, ton
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
wyrazić 119 to express =wyrażać
kryzys 4 crisis
czoło 538 forehead; front, head (of a line)
z-|godzić 971 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 38 thick, fat
następ|-ujący 20 following <następować ~PART:acy
inicjatywa 6 initiative
perspektywa 6 prospect, outlook; perspective
kość 402 bone; (plural) dice
oczywisty 104 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
wykona|-nie 3 performance, execution <wykonać ~NOM:vn
krzyczeć 635 to shout, scream =krzyknąć
s-|tworz|-enie 3 creature; creation <stworzyć ~NOM:vn
ekspert 45 expert
słodki 161 sweet; cute
odnaleźć 426 to find, to track down, to recover =odnajdywać
z-|musić 93 to force, to make (someone do something) <musieć =zmuszać #make
wyposażyć 14 to equip, to fit out (with: w) =wyposażać
prze-|moc 72 violence, force <moc #over
równy 5 equal; even, level, flat
prezentować 12 to present, to show =zaprezentować
handel 597 trade, commerce
bez-|po-|średni 276 direct, immediate; straightforward <pośredni ~ADJ:neg
Tom 53 a man’s name
po-|bliż|-e 96 vicinity; (w pobliżu) nearby <bliski #by
spory 165 sizeable, considerable, fairly big
Adam 53 a first name
dbać 81 to take care (of: o), to care (about: o) =zadbać
wy-|miar 27 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 11 Spanish <Hiszpania ~ADJ:ski
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
kontekst 86 context
zero 209 zero, nil
rejon 4 area, district, region
film|-owy 0 film-, cinematic <film ~ADJ:owy
za-|ufać 273 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
zamek 328 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 62 phenomenon <zjawić #||(noun)
u-|twór 83 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 7 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 58 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 21 offer; range (of goods, services)
o-|toczyć 14 to surround, to encircle <toczyć =otaczać #around
tom 4 volume (a book in a set)
idiota 100 idiot
ruszyć 14 to set off, to start; to move, to touch =ruszać
o-|kreśl|-ony 46 specific, certain, definite <określić ~PART:ny
za-|sług|-iwać 951 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 77 to disappear, to vanish <niknąć =znikać
osiem 708 eight
dach 73 roof
zamierzać 314 to intend, to be going to
spodziewać 7 (się) to expect
szkol|-enie 3 training (course) <szkolić ~NOM:vn
ucho 884 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
pokonać 32 to defeat, to beat, to overcome =pokonywać
wzór 83 pattern, design; model; formula
statystyka 22 statistics
niszczyć 75 to destroy, damage, ruin =zniszczyć
budżet 9 budget
demokrat|-yczny 5 democratic <demokracja ~INTL:yczny
status 4 status
kłam|-stwo 15 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 50 to visit =odwiedzać
u-|ciec 885 to run away, to escape <ciec =uciekać #away
teatr 27 theatre
aktor 31 actor
prędk|-ość 8 speed, velocity <prędki ~SFX:osc
prze-|szkadzać 81 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf
sto 840 a hundred
dziwić 566 to surprise; (się) to be surprised =zdziwić
Paula 1 a woman’s name
nienawiść 8 hatred, hate <nienawidzić
temperatura 26 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 46 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|ceniać 7 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf
bok 13 side
rośl|-ina 6 plant <rosnąć #|(noun)
procent 768 per cent, percentage; interest
dzien|-nik 17 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 141 Israel
wspóln|-ota 21 community, commonwealth <wspólny
zawrzeć 153 to conclude (a deal); to include =zawierać
wło|-ski 11 Italian <Włoch ~ADJ:ski
medal 58 medal
o-|kreśl|-enie 3 term, expression <określić ~NOM:vn
czyn|-nik 17 factor; (chemical) agent <czynny ~SFX:nik
ochota 21 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 418 to desire, to wish, to long for
planeta 21 planet
o-|świadcz|-yć 265 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
brytyj|-ski 11 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 11 Ukrainian <Ukraina ~ADJ:ski
lekki 646 light (not heavy), slight, mild
cykl 534 cycle; series
pozbawić 42 to deprive (of something) =pozbawiać
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
śląsk|-i 11 Silesian <Śląsk
mila 78 mile
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 81 to shoot, to fire <strzelić =strzelić
kształt 9 shape, form
literatura 26 literature
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 3 management <zarządzać ~NOM:vn
znacz|-ny 5 considerable, substantial <znak ~ADJ:ny
ostry 282 sharp; hot, spicy; severe, acute
jajo 296 egg; testicle (informal)
cud|-owny 5 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 65 nose
gej 101 gay man
krzyż 57 cross; lower back
po-|radz|-ić 368 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
ślad 30 trace, track, footprint
Brytania 1 Britain (Wielka Brytania: Great Britain)
myśl|-enie 3 thinking <myśleć ~NOM:vn
imigr|-ant 45 immigrant <imigrować #|one who
po-|siada|-nie 3 possession <posiadać ~NOM:vn
gorący 585 hot; ardent, heartfelt
zima 6 winter
rezultat 9 result, outcome
po-|ruszać 7 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf #done|move
skupić 42 to gather, to focus; (się) to concentrate =skupiać
Paryż 174 Paris
kontrol|-ować 12 to check, to control <kontrola =skontrolować ~VRB:ować
przewodniczący 446 chairman, chairperson
rewolucja 1 revolution
dłoń 546 hand, palm
kwota 21 amount, sum (of money); quota
przy-|gotowa|-nie 3 preparation <przygotować ~NOM:vn
wstyd 30 shame, embarrassment
przedsiębiorca 41 entrepreneur, business owner
sugerować 12 to suggest, to imply =zasugerować
plecy 87 back (of the body)
szczegól|-ny 5 special, particular <szczegół ~ADJ:ny
obywatel|-ski 11 civic, civil, citizen’s <obywatel ~ADJ:ski
prze-|rwać 127 to interrupt, to break off, to stop <rwać =przerywać #through
rocz|-n|-ica 23 anniversary <roczny #||thing
Jacek 70 a man’s name
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
ciemny 5 dark; (informal) dim, ignorant
tajemn|-ica 23 secret, mystery <tajemny #|thing
głęboki 578 deep, profound
różn|-ić 293 to make different; (się) to differ (from: od) <różny ~VRB:ić
pusty 104 empty, hollow
szereg 13 row, series; a number (of)
dział|-acz 34 activist; (party, sports) official <działać ~SFX:agent
polecić 55 to recommend; to instruct, to order =polecać
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 81 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
cud|-o 531 a marvel, a beauty <cud
wielk|-ość 8 size, magnitude; greatness <wielki ~SFX:osc
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
humor 27 mood; humour (poczucie humoru: sense of humour)
wy-|kształc|-ić 55 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
norma 6 norm, standard
po-|lecieć 438 to fly, to go by plane; to rush off <lecieć =lecieć #off
port 9 port, harbour
towarzysz|-yć 116 to accompany, to go with <towarzysz #|(verb)
przekona|-nie 3 conviction, belief <przekonać ~NOM:vn
fotografia 1 photograph, photography
dziesięć 252 ten
korzyść 8 benefit, advantage
po-|zdrawiać 88 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf
Moskwa 6 Moscow
mur 27 wall (of brick or stone)
news 239 news item, piece of news
trybunał 40 tribunal, court
wy-|zwać 127 to challenge; to call names, to insult <zwać =wyzywać #out
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 8 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 64 tournament
ząb 957 tooth
płac|-a 23 pay, wages, salary <płacić
wy-|buch 73 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
ekipa 6 team, crew
wy-|wołać 32 to cause, to trigger; to call out <wołać =wywoływać #out
taniec 215 dance, dancing
populacja 1 population
za-|pewniać 7 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf
lew|-o 15 left (w lewo: to the left) <lewy
most 86 bridge
ekran 4 screen
przód 780 front
zdarz|-enie 3 incident, occurrence <zdarzyć ~NOM:vn
jezioro 209 lake
Śląsk 17 Silesia
wy-|zwa|-nie 3 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 20 air, flight, aviation <lotnik
akta 236 files, records
metro 209 underground, metro
Ela 378 a woman’s name <Elżbieta
prze-|trwać 105 to survive, to last, to endure <trwać #through
olimpij|-ski 11 Olympic <olimpiada ~ADJ:ski
deszcz 84 rain
set|-ka 2 hundred, group of a hundred <sto #|thing
od-|wołać 32 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
z-|gromadz|-enie 3 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 8 story, tale <opowiedzieć
sygnał 40 signal; tone (on the phone)
prąd 30 electricity, current; trend
Michał 166 a first name
Azja 1 Asia
po-|byt 9 stay, visit <pobyć ~NOM:zero
śmieć 864 piece of rubbish; scum (a person)
zwolennik 18 supporter, follower, advocate
nie-|zły 687 not bad, pretty good <zły ~ADJ:neg
kredyt 9 loan, credit
mylić 183 to confuse, mix up; (się) to be wrong =pomylić
kocha|-nie 3 darling, love <kochać ~NOM:vn
po-|szuk|-iwa|-nie 3 search <poszukiwać ~NOM:vn
obraz|-ek 19 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 5 necessary, essential
o-|głosz|-enie 3 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 7 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 72 guard, watch; (fire) brigade
wy-|brzeż|-e 96 coast, seaside, shore <brzeg #out
atmosfera 26 atmosphere
postępowa|-nie 3 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 64 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 173 Katowice (a city)
zdoln|-ość 8 ability, capacity, talent <zdolny ~SFX:osc
pilot 45 pilot; tour guide; remote control
scenariusz 57 script, screenplay; scenario <scena
informować 12 to inform =poinformować
mail 346 email
kręcić 189 to turn, spin; to shoot (a film); (się) to spin, go round =zakręcić
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 8 circumstance <okoliczny ~SFX:osc #around
rozwinąć 97 to develop; to unroll, to unfold =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
narzekać 81 to complain (about: na), moan
blok 13 block; block of flats; pad (of paper)
żądać 7 to demand =zażądać
za-|stosowa|-nie 3 application, use <zastosować ~NOM:vn
istota 21 essence; being, creature
groz|-ić 589 to threaten <groza =zagrozić #|(verb)
drobny 5 small, fine; minor
po-|rozumieć 752 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
prze-|bywać 16 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 3 trust <zaufać ~NOM:vn
pal|-iwo 15 fuel <palić #burn|(noun)
Robert 271 a first name
po-|pełn|-ić 37 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 1 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 45 agent; spy, secret agent
obawiać 314 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
środk|-owy 0 middle, central <środek ~ADJ:owy
argument 9 argument, reason (for or against)
współ-|prac|-ować 125 to cooperate, to work together <pracować #together
Dania 1 Denmark
u-|szkodz|-ić 50 to damage, to injure <szkodzić =uszkadzać #done
twierdza 23 fortress, stronghold
wizja 1 vision
kupa 6 heap, pile; poo
kojarzyć 75 to associate; to know, to recognise =skojarzyć
od-|zyskać 32 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 899 wind
życz|-enie 3 wish <życzyć ~NOM:vn
towar 27 goods, product, commodity
na-|uczać 7 to teach (formal) <nauczyć =nauczyć ~ASP:ipf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
u-|moż|-liw|-iać 16 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
piłk|-arz 34 footballer <piłka ~SFX:arz
walec 218 cylinder; steamroller
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
realiz|-acja 1 carrying out, implementation, execution <realizować ~INTL:cja
walc 241 waltz
kadra 26 staff, personnel; national team
kilkanaście 374 a dozen or so (11 to 19) <kilka
wy-|chować 32 to bring up, to raise <chować =wychowywać #to the end|rear
żyła 115 vein
we-|zwać 127 to summon, to call <zwać =wzywać #up
po-|wieść 8 novel <powiedzieć
konstruk|-cja 1 construction, structure <konstruować ~INTL:cja
Janusz 101 a man’s name
koleś 628 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 64 palace
tłum 4 crowd
wideo 47 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 8 (w szczególności) in particular <szczególny ~SFX:osc
kapitan 53 captain
oficer 131 officer (military, police)
spokoj|-ny 5 calm, quiet, peaceful <spokój ~ADJ:ny
wy-|tłumacz|-yć 14 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
wyraz 4 word; expression <wyrazić
morder|-stwo 15 murder <morderca ~SFX:stwo
o-|broń|-ca 41 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 2 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 6 the press; (printing) press
Indie 217 India
poraż|-ka 2 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 2 T-shirt, sports shirt <koszula ~DIM:fn
zwyknąć 142 to be in the habit (zwykł mawiać: he would often say)
Węgr|-y 896 Hungary <Węgier
ratować 12 to save, to rescue =uratować
Tomasz 92 a first name
Australia 1 Australia
ścieżka 2 path, track
za-|bez-|piecz|-yć 14 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
s-|pędzać 7 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 894 coal; carbon
popul|-arn|-ość 8 popularity <popularny ~SFX:osc
Meksyk 13 Mexico; Mexico City
wyrażać 7 to express <wyrazić =wyrazić
wizerunek 24 image, likeness
Krzysztof 53 a first name
matematyka 22 mathematics, maths
późny 5 late
u-|do-|wod|-n|-ić 37 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 3 agreement <porozumieć ~NOM:vn
odległ|-ość 8 distance <odległy ~SFX:osc
po-|wołać 32 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
o-|pierać 7 to lean, to base (on: na); (się) to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 3 expectation <oczekiwać ~NOM:vn
kilometr 61 kilometre <metr
wątpić 253 to doubt, to have doubts (about: w) =zwątpić
Wisła 907 the Vistula (a river)
s-|palić 44 to burn, to burn down <palić =spalać #down|burn
wybaczyć 14 to forgive, to excuse =wybaczać
sektor 61 sector
mieszać 7 to mix, stir; (się) to meddle (in: do) =wymieszać
grafika 22 graphics, graphic art; print
terytorium 56 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 3 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 3 statement <oświadczyć ~NOM:vn
tablica 23 board, blackboard; number plate
akademia 1 academy, university; (school) ceremony
strategia 1 strategy
roz-|miar 27 size, dimension, extent <miara #(faded)
wy-|cofać 32 to withdraw, to pull out <cofać =wycofywać #out
wy-|bor|-ca 41 voter <wybory ~SFX:agent
po-|jedyn|-czy 20 single, individual; singular <jeden #one by one||(adjective)
s-|pełniać 7 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 31 public prosecutor
księżyc 174 moon
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
bram|-ka 2 goal (in sport); small gate <brama ~DIM:fn
po-|praw|-a 6 improvement <poprawić ~NOM:zero
po-|wiedz|-enie 3 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
śledz|-ić 140 to follow, to track, to spy on <ślad #|(verb)
żydow|-ski 11 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 24 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 800 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 41 winner, victor <zwyciężyć ~SFX:agent
generał 166 general (an army officer)
tor 27 track, lane; path, course
ode-|jś|-cie 29 departure <odejść ~NOM:vn
wy-|pełn|-ić 37 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 9 poster
finał 40 final (in sport); finale, ending
tryb 4 mode, way, procedure; mood (in grammar)
cisz|-a 23 silence, quiet <cichy
twardy 354 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 1 England
akt|-ywn|-ość 8 activity, being active <aktywny ~SFX:osc
budzić 140 to wake, to arouse; (się) to wake up =obudzić
u-|kończ|-yć 14 to finish, to complete <kończyć =kończyć #done
skutecz|-ny 5 effective <skutek ~ADJ:ny
Grecja 1 Greece
reprezent|-acja 1 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
z-|męcz|-yć 14 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
lin|-ka 2 thin rope, cable <lina ~DIM:fn
bajka 2 fairy tale, fable; (children’s) cartoon
aparat 9 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 9 talent, gift
puchar 27 cup (a trophy), goblet
tragedia 1 tragedy
podziać 740 to mislay; (się) to get to, to vanish =podziewać
kłamać 371 to lie, tell lies =skłamać
organiz|-ator 31 organiser <organizować #|one who
Julia 1 a first name
bomba 6 bomb
Rosj|-anin 170 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 273 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 53 a man’s name
przerażać 108 to terrify, to scare, to horrify <przerazić =przerazić
śledz|-two 15 investigation, inquiry <śledzić ~SFX:stwo
kolano 15 knee
za-|wiesić 93 to hang up; to suspend <wieszać =zawieszać #for keeps
komputer|-owy 0 computer- <komputer ~ADJ:owy
do-|wol|-ny 5 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
sekcja 1 section, department; post-mortem
spór 83 dispute, argument <spierać
Lech 92 a man’s name
kodeks 4 code (of laws or rules)
reguła 115 rule, principle
Szwecja 1 Sweden
procedura 26 procedure
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 15 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 277 Belarus
o-|płat|-a 21 fee, charge <opłacić ~NOM:zero
u-|śmiech 73 smile <uśmiechnąć ~NOM:zero
dziki 564 wild, savage
zyskać 32 to gain, to win; to profit =zyskiwać
Berlin 65 Berlin
o-|pór 83 resistance, opposition <oprzeć ~NOM:zero
podlegać 16 to be subject to, to come under
lina 6 rope, cable
ob-|sług|-a 49 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 668 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 3 understanding <zrozumieć ~NOM:vn
przywódca 41 leader
z-|niszcz|-enie 3 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 3 exercise <ćwiczyć ~NOM:vn
żółty 111 yellow
zależ|-n|-ość 8 dependence, relationship <zależny ~SFX:osc
ciepł|-o 114 warmth, heat <ciepły
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 21 debate
skrzydło 114 wing
zasób 204 resource, stock, supply
pacz|-ka 2 packet; parcel; group of friends <paka ~DIM:fn
o-|graniczać 7 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
sięgać 81 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 624 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 15 opposite, contrast <przeciwny ~SFX:stwo
medycyna 6 medicine (the science)
za-|rejestr|-ować 10 to register, to record <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 15 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 65 Szczecin (a port city)
przy-|gotow|-ywać 68 to prepare, to get ready <przygotować =przygotować ~ASP:ipf
motyw 4 motive; motif, theme
muzułmanin 312 Muslim
rasa 6 race (of people); breed
wada 33 fault, defect, drawback
ruszać 7 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 3 teaching <nauczać ~NOM:vn
uniknąć 459 to avoid, to escape =unikać
sam|-o-|bój|-stwo 15 suicide <samobójca ~SFX:stwo
głup|-ota 21 stupidity, foolishness <głupi
moda 102 fashion
wnętrze 69 interior, inside
izba 6 chamber, house (of parliament); room
wier|-ny 5 faithful, loyal <wiara ~ADJ:ny
zastanowić 953 to make (someone) think; (się) to think over =zastanawiać
ostatecz|-ny 5 final, ultimate <ostatek ~ADJ:ny #the last
na-|piąć 225 to tighten, tense <piąć =napinać #|stretch
obaw|-a 6 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 251 finance, finances
z-|bliżać 16 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf
realny 5 real, actual; realistic, feasible
spodnie 173 trousers
widz 92 viewer, spectator <widzieć
mucha 133 fly (an insect); bow tie
dostarczać 7 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 143 to catch, to grab <łapać =łapać ~ASP:pf
s-|podobać 121 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 26 pension, retirement <emeryt #|-ure
infra-|struktur|-a 26 infrastructure <struktura #below
fałsz|-ywy 38 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
prze-|krocz|-yć 14 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 31 editor, journalist <redagować #|one who
aborcja 1 abortion
aspekt 9 aspect
książę 637 prince, duke
Brazylia 1 Brazil
show 391 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
trening 13 training, practice, workout <trenować
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 9 fine, (parking) ticket; seat in parliament
cień 109 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 204 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 5 artificial, fake, false <sztuka ~ADJ:ny
do-|czekać 105 to live to see; (się) to wait and finally get <czekać #as far as
logo 47 logo
Holandia 1 the Netherlands, Holland
gorąc|-o 386 heat; hot (of weather), warmly <gorący
dostarczyć 14 to deliver, to supply, to provide =dostarczać
u-|trat|-a 21 loss <utracić ~NOM:zero
powyż|-szy 137 the above, given above <powyżej #|of …
gen 4 gene
burza 23 storm, thunderstorm
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 2 bathroom <łaźnia ~DIM:fn
kłopot 9 trouble, problem
słyn|-ny 5 famous, renowned <słynąć ~ADJ:ny
placówka 2 institution, facility; (diplomatic) post
info 47 info <informacja
Grzegorz 92 a man’s name
kontrakt 9 contract
Lublin 65 Lublin (a city in eastern Poland)
wiersz 57 poem, verse; line (of text)
pizza 23 pizza
Korea 1 Korea
filozofia 1 philosophy
publikować 12 to publish =opublikować
po-|roz-|mawi|-ać 105 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 9 ground, land, soil
roz-|szerz|-yć 14 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
Turcja 1 Turkey
danie 3 dish, course (of a meal)
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 26 letter (of the alphabet)
nie-|zwykły 48 unusual, extraordinary <zwykły ~ADJ:neg
kula 78 ball (sphere); bullet; crutch
nóż 690 knife
kryt|-yk 18 critic, reviewer <krytyka
kieszeń 123 pocket
szlak 13 trail, route
butelka 2 bottle
po-|mieścić 74 to hold, to accommodate, to fit <mieścić =mieścić #done
szczery 849 sincere, honest, frank
znacz|-ący 20 significant, meaningful <znaczyć ~PART:acy #mean
strój 98 outfit, dress, costume
trend 30 trend
jesień 123 autumn
dal 245 the distance; (skok w dal) long jump
bzdura 26 nonsense, rubbish
anioł 490 angel
branża 23 industry, line of business
faza 6 phase, stage
czyn 4 act, deed, action
baba 6 (often rude) woman, old woman
litera|-cki 11 literary <literat ~ADJ:ski
żal 64 regret, sorrow; grudge
biskup 63 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 676 (się) to pray =pomodlić
za-|chęcać 7 to encourage <zachęcić =zachęcić ~ASP:ipf
uroczyst|-ość 8 ceremony, celebration <uroczysty ~SFX:osc
przyjazn|-y 448 friendly <przyjaźń
Marcin 53 a first name
s-|krót 9 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 6 gate, gateway
pan|-n|-a 188 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 21 mark, score; (diplomatic) note
potęż|-ny 5 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 7 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
księżnicz|-ka 2 princess <książę ~SFX:fem
arab|-ski 11 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
przyjaźń 123 friendship
ob-|rażać 7 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 125 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 48 constant, continuous <ciągnąć #|…-ed
Syria 1 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 1 collection
cytat 9 quotation, quote <cytować
po-|żar 27 fire, blaze <żar #all over
o-|tocz|-enie 3 surroundings <otoczyć ~NOM:vn
świeży 867 fresh, recent
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 24 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 24 meal <posilić ~NOM:ek
barwa 6 colour, shade; tone (of a voice)
ciasto 521 cake; dough, pastry
pasażer 131 passenger
prezyden|-cki 11 presidential <prezydent ~ADJ:ski
duma 6 pride
konieczn|-ość 8 necessity, need <konieczny ~SFX:osc
wirus 156 virus
gospodar|-stwo 15 farm; household <gospodarz ~SFX:stwo
nastrój 98 mood, atmosphere <nastroić
królew|-ski 11 royal, king’s <król ~ADJ:ski
autor|-ka 2 author (a woman) <autor ~SFX:fem
gram 65 gram
departament 9 department (of a ministry)
odwiedzać 7 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 73 laughter, laugh <śmiać
przygoda 102 adventure
godny 5 worthy, dignified
kąt 144 corner; angle
propaganda 33 propaganda
szok 13 shock
legenda 33 legend; key (to a map)
przyjaźn|-ić 782 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
tempo 15 pace, speed, tempo
cal 141 inch
laska 2 walking stick, cane; babe (slang)
wy-|stąp|-ienie 3 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 3 education (what one has) <wykształcić ~NOM:vn
islam 4 Islam
Kanada 33 Canada
towarzysz 34 companion; comrade
gwałt 9 rape; violence
autor|-stwo 15 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 3 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 3 statement, assertion <stwierdzić ~NOM:vn
maska 2 mask; bonnet (of a car)
wy-|obrażać 7 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf
mają|-tek 24 property, estate, fortune <mieć ~NOM:ek
wy-|jaśniać 7 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić ~ASP:ipf
wy-|nagrodzić 50 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
kopia 1 copy
chłop 516 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 54 small town <miasto ~DIM:fn
wieża 23 tower; rook (in chess)
za-|mieszkać 32 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 3 employment <zatrudnić ~NOM:vn
trzeć 373 to rub, to grate =zetrzeć
szary 165 grey; drab, ordinary
pokład 30 deck; (na pokładzie) on board; (coal) seam
dziewięć 252 nine
sms 824 text message
pozwol|-enie 3 permission, permit <pozwolić ~NOM:vn
trafiać 16 to hit (a target); to get to, to end up <trafić =trafić
na-|pię|-cie 29 tension; voltage <napiąć ~NOM:vn #|stretch
defini|-cja 1 definition <definiować ~INTL:cja
ciśn|-ienie 3 pressure, blood pressure <cisnąć ~NOM:vn
okropny 5 terrible, awful, horrible
u-|ciecz|-ka 2 escape, flight <uciec ~NOM:ek
ekonomia 1 economics
u-|jawn|-ić 37 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 34 officer (of the police or a similar service) <funkcja
grzech 73 sin
Stanisław 53 a first name
powtórzyć 14 to repeat; to revise (for a test) =powtarzać
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 5 exact, precise; thorough
koncepcja 1 concept, idea, plan
unikać 7 to avoid <uniknąć =uniknąć
do-|rosnąć 552 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 11 Christian <chrześcijanin ~ADJ:ski
turysta 39 tourist
u-|bez-|piecz|-yć 14 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
dwór 83 manor house; court; (na dworze) outside
kompleks 4 complex
nie-|spodzi|-anka 2 surprise <spodziewać ~NOM:ek #not
strzał 40 shot <strzelić
załoga 219 crew, staff, workforce
po-|zbyć 763 (się) to get rid of <zbyć =pozbywać #done
Józef 53 a first name
prokurat|-ura 26 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 217 congratulations <gratulować
rzecznik 18 spokesperson; ombudsman, advocate
podłoga 219 floor
klatka 2 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
ze-|trzeć 967 to wipe off, to rub out; to grate <trzeć =ścierać #off
emi|-sja 1 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 1 coalition
złodziej 975 thief
bateria 1 battery; mixer tap
wrog|-i 211 hostile, enemy <wróg
front 9 front, front line
wzrok 13 eyesight, sight; gaze
świadomy 0 aware, conscious; deliberate
u-|czyn|-ić 91 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 477 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
Włoch 284 Italian (a man)
dążyć 171 to strive (for: do), to aim (at: do)
żreć 992 to scoff, to gobble; to eat (of animals) =zeżreć
wy-|jaśn|-ienie 3 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 15 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
honor 27 honour
u-|ruch|-om|-ić 42 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 24 thread, plot, strand
toczyć 75 to roll; to wage (war); (się) to go on =potoczyć
róg 196 corner; horn
krąg 403 circle, ring
temat|-yka 22 subject matter, themes <temat ~INTL:yka
terapia 1 therapy, treatment
miliard 417 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 170 a Christian
podejrz|-any 0 suspicious, suspect <podejrzewać ~PART:ny
rekord 30 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 3 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 54 egg <jajo ~DIM:fn
piętro 158 floor, storey
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
depresja 1 depression
o-|kręg 13 district; (electoral) constituency <krąg #around
grec|-ki 11 Greek <Grecja ~ADJ:ski
Franciszek 70 a man’s name
trudn|-ość 8 difficulty <trudny ~SFX:osc
telewiz|-or 61 television set, TV <telewizja #|thing that
kradz|-ież 72 theft, stealing <kraść #|(noun)
autor|-ski 11 author’s, copyright; original <autor ~ADJ:ski
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 380 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
metal 58 metal; heavy-metal fan (slang)
do-|wód|-ca 41 commander <dowodzić ~SFX:agent
ufać 81 to trust =zaufać
lokaliz|-acja 1 location, site; locating <lokalizować ~INTL:cja
msza 163 mass (in church)
nadzór 83 supervision, oversight
za-|pach 73 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
przeć 771 to push, to press (for: do)
prezent|-acja 1 presentation <prezentować ~INTL:cja
charakteryst|-yczny 5 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 26 final secondary-school exam
o-|garnąć 85 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around|gather
od-|nies|-ienie 3 reference <odnieść ~NOM:vn
kibic 101 fan, supporter (of a team)
prze-|wid|-ywać 68 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
gabinet 9 office, study; doctor’s surgery; cabinet
kopać 184 to dig; to kick =wykopać
ludz|-k|-ość 8 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 618 several dozen (20 to 99) <kilka
chemia 1 chemistry; chemicals; (informal) chemo
Czechy 94 the Czech Republic, Czechia; Bohemia
ocean 4 ocean
zlecić 55 to commission, to assign, to order (work) =zlecać
targ 13 market; (in the plural) trade fair
kongres 4 congress, convention
obydwa 694 both <dwa
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 26 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 35 power station, power plant <elektryczny ~SFX:place
u-|praw|-n|-ić 37 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
bar 27 bar, snack bar
kapitał 40 capital (money)
za-|palić 44 to light, to switch on; to have a smoke <palić =zapalać #starting|burn
dol|-ina 6 valley <dół #|(noun)
adwokat 45 lawyer, barrister
rzeczyw|-isty 104 real, actual <rzecz #|(adjective)
inteligent|-ny 5 intelligent, clever <inteligencja ~ADJ:ny
runda 33 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 115 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 2 dress <suknia ~DIM:fn
dekada 33 decade
regul|-acja 1 regulation, adjustment <regulować ~INTL:cja
Jerzy 606 a first name
rejestr 27 register, record
komplet|-ny 5 complete, total <komplet ~ADJ:ny
obiet|-nica 23 promise <obiecać #|thing
po-|rwać 127 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
ws-|kaź|-nik 17 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 658 tear, teardrop
po-|mieszcz|-enie 3 room, space <pomieścić ~NOM:vn
cmentarz 57 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 1 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 15 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 1 substance
u-|bez-|piecz|-enie 3 insurance <ubezpieczyć ~NOM:vn
skupiać 81 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 68 to carry out, to make; to accomplish <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
piekło 325 hell
plik 13 (computer) file; bundle, wad
u-|suwać 7 to remove, to delete <usunąć =usunąć ~ASP:ipf
prać 767 to wash (clothes) =wyprać
rejestr|-acja 1 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 3 suffering <cierpieć ~NOM:vn
wz-|moc|-n|-ić 37 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
za-|pewn|-ienie 3 assurance <zapewnić ~NOM:vn
gdańsk|-i 11 of Gdańsk <Gdańsk
u-|woln|-ić 37 to free, to release <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 31 (film, theatre) director
sekretarz 34 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 7 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 37 to make available, to share <dostępny =udostępniać ~VRB:ić #make
prze-|kraczać 7 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf
wy-|bit|-ny 5 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 1 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 4 Rome
malować 12 to paint; (się) to put on make-up =namalować
willa 78 villa, detached house
z-|więk|-sz|-ać 7 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
warstwa 6 layer; (social) class
łapać 184 to catch, to grab =złapać
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 1 licence
spojrz|-enie 3 look, glance <spojrzeć ~NOM:vn
parafia 1 parish
pas|-ek 19 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 560 twenty
morder|-ca 41 murderer, killer <mordować ~SFX:agent
u-|za-|sad|-n|-ić 37 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
obiec|-ywać 423 to promise <obiecać =obiecać ~ASP:ipf
urocz|-y 20 charming, lovely <urok
suchy 300 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 387 to congratulate =pogratulować
za-|burz|-yć 14 to disturb, upset <burzyć =zaburzać #done
o-|drob|-ina 6 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
z-|god|-ny 5 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 167 pig; swine (a person)
po-|łoż|-enie 3 location, position <położyć ~NOM:vn
kół|-ko 54 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
milczeć 135 to be silent, say nothing
reagować 43 to react, to respond (to: na) =zareagować
Mateusz 101 a first name
język|-owy 0 language-, linguistic <język ~ADJ:owy
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
mem 4 meme
Egipt 9 Egypt
brzuch 168 stomach, belly
zapas 4 supply, stock, reserve
walić 183 to bang, to hit; (się) to collapse =walnąć
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
cen|-ny 5 valuable, precious <cena ~ADJ:ny
technikum 56 technical secondary school
eksperyment 9 experiment
ulec 437 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
o-|cen|-ić 91 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 42 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
tył|-ek 19 bottom, bum <tył ~DIM:m
czyn|-n|-ość 8 activity, action, task <czynny ~SFX:osc
lada 33 counter (in a shop)
interpret|-acja 1 interpretation <interpretować ~INTL:cja
katolik 18 Catholic (a person)
zdolny 5 able, gifted; capable (of: do)
uderz|-enie 3 blow, hit, stroke <uderzyć ~NOM:vn
pod-|kreślić 44 to emphasise, to stress; to underline <kreślić =podkreślać #under
zdoby|-wać 7 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf #|keep …ing
prze-|słuchać 32 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
s-|tar|-cie 29 clash <zetrzeć ~NOM:vn #together
nastolatek 70 teenager
dramat 9 drama; tragedy
z-|woln|-ienie 3 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 15 bravo, well done; applause
wuj|-ek 70 uncle <wuj #|little, fondly
okrąg 403 circle (the line)
głód 71 hunger, famine
zawart|-ość 8 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 810 senator <senat #|one who
łeb 657 head (of an animal); nut, head (informal)
twór|-cz|-ość 8 creative work, output <twórczy ~SFX:osc
płacz 64 crying, weeping <płakać
krzywda 33 harm, wrong, injustice
szyja 178 neck
mniej|-sz|-ość 8 minority <mniejszy ~SFX:osc
dwój|-ka 2 two, number two; pair <dwa #|thing
węgier|-ski 11 Hungarian <Węgier ~ADJ:ski
u-|zbro|-ić 152 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
autostrada 33 motorway
frank 59 franc
godn|-ość 8 dignity; surname (formal) <godny ~SFX:osc
tłumić 160 to suppress, to stifle, to muffle =stłumić
plot|-ka 2 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 887 beloved, favourite <kochać ~PART:ny #done
s-|pytać 32 to ask <pytać =pytać #done
potencjał 40 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 3 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 105 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 8 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
żal|-ić 986 (się) to complain, to pour out one’s grief <żal #|(verb)
samot|-ny 5 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 12 to ignore =zignorować
tęsknić 293 to miss, to long (for: za) =zatęsknić
Czech 284 a Czech
zegar|-ek 19 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 14 to lower, reduce <niski =obniżać ~VRB:ić #make|low
singiel 816 single person; single (record)
lis 297 fox; sly person
z-|głaszać 7 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf
oblicze 693 face (literary); (w obliczu) in the face of
słychać 28 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 20 children’s, child’s; childlike <dziecko
róża 23 rose
wilk 59 wolf
senat 9 senate, upper house of parliament
do-|ceniać 7 to appreciate, to value <docenić =docenić ~ASP:ipf
drewno 237 wood, timber
stres 4 stress
za-|burz|-enie 3 disorder <zaburzyć ~NOM:vn
mazowie|-cki 11 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 50 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 6 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 11 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 3 conscience
po-|starać 441 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 3 equipment <wyposażyć ~NOM:vn
remont 9 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 20 feminine, female, women’s <kobieta
kwalifik|-acja 1 qualification <kwalifikować ~INTL:cja
poeta 100 poet
dystans 179 distance; detachment, reserve
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 3 birth <urodzić ~NOM:vn
obiecać 261 to promise =obiecywać
Wojciech 92 a first name
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
z-|dążyć 960 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 16 to beg, to implore
do-|jś|-cie 29 access, approach <dojść ~NOM:vn
u-|kry|-cie 29 hiding, concealment <ukryć ~NOM:vn
okręt 9 ship, warship
morda 33 muzzle, snout; gob (rude)
banda 33 gang, bunch
Mikołaj 398 a man’s name; Santa Claus
polować 125 to hunt (for: na) =upolować
federacja 1 federation
łapa 6 paw; hand, mitt (informal)
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 26 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Francuz 63 Frenchman <Francja
korzeń 109 root
po-|z-|o-|staw|-ić 42 to leave, to leave behind <zostawić =pozostawiać #behind
sól 829 salt
moralny 5 moral
lokal 58 premises; bar, restaurant
końc|-owy 0 final, closing <koniec ~ADJ:owy
oper|-ator 31 operator (of a machine, a camera, a network) <operować #|one who
postrzegać 7 to perceive, to see (as: jako) <postrzec =postrzec
u-|zależ|-n|-ić 37 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
terror|-ysta 39 terrorist <terror ~INTL:ista
u-|grup|-owanie 3 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 1 review (of a book, a film)
pasja 1 passion
u-|ży|-tek 24 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 3 requirement <wymagać ~NOM:vn
domagać 81 (się) to demand, to insist on
grono 15 group, circle (of people); bunch of grapes
zwyczaj 64 habit, custom
sam|-o-|dziel|-ny 5 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 942 to run out, to be missing <braknąć =brakować
kolor|-owy 38 colourful, coloured <kolor ~ADJ:owy
dar 27 gift; talent
puścić 74 to let go, to release; to play (music) =puszczać
przy-|czyn|-ić 222 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 871 bag
Gdynia 35 Gdynia (a port city)
do-|tykać 7 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 3 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 183 to praise; (się) to boast, to show off =pochwalić
korporacja 1 corporation, large company
gol 255 goal (in sport)
ob-|razić 119 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
echo 296 echo
taśma 6 tape, band; (conveyor) belt
bad|-awczy 20 research (as in team); searching (look) <badać #|(adjective)
format 9 format, size
epoka 22 epoch, era, age
róż|-owy 38 pink <róża ~ADJ:owy
prze-|szkod|-a 102 obstacle, hindrance <przeszkodzić ~NOM:zero
wielkopols|-ki 11 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
kosmos 4 outer space, cosmos
akademi|-cki 11 academic, university <akademia ~ADJ:ski
na-|ruszyć 14 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przeciętny 5 average, ordinary, mediocre
wy-|różn|-ić 37 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
fabuła 115 plot, story (of a film or book)
referendum 56 referendum
inspir|-acja 1 inspiration <inspirować ~INTL:cja
Bydgoszcz 350 Bydgoszcz (a city in Poland)
magia 1 magic
wy-|woł|-ywać 68 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 7 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 441 to manage (to do something)
serwer 61 server (computer)
toler|-ancja 1 tolerance <tolerować ~INTL:cja
Białystok 499 Białystok (a city in eastern Poland)
biblia 1 the Bible
żałos|-ny 145 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 1 closing down, liquidation, removal <likwidować ~INTL:cja
lew 650 lion
za-|łoż|-yciel 117 founder <założyć ~SFX:agent
za-|prosz|-enie 3 invitation <zaprosić ~NOM:vn
nie-|ruch|-om|-ość 8 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
olej 704 oil (for cooking, for an engine)
równ|-ość 8 equality <równy ~SFX:osc
elita 21 elite
z-|muszać 7 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
przed-|się|wziąć 773 to undertake <wziąć #before|self|take
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 70 marshal; speaker (of parliament)
ster|-ować 12 to steer, to control <ster ~VRB:ować
polec|-enie 3 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over|master
doba 182 24 hours, day and night; era
wy-|różniać 7 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf
za-|bez-|piecz|-enie 3 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 1 ideology
dieta 21 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 9 limit
zbior|-nik 17 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 3 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 3 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 8 audience, spectators, the public <publiczny ~SFX:osc
nick 682 username, (online) nickname
grafik 238 graphic designer; rota, schedule (a thing) <grafika
debil 117 (insulting) moron, idiot
start|-ować 43 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 1 update, updating <aktualizować ~INTL:cja
nastolat|-ka 2 teenager (a girl) <nastolatek ~SFX:fem
za-|służ|-yć 14 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 46 mad, crazy, wild <szaleć ~PART:ny
przed-|się|wzię|-cie 29 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 7 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 16 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
od-|dych|-ać 16 to breathe <dech =odetchnąć #(faded)||(verb)
pra|-nie 3 laundry, washing <prać ~NOM:vn
zwyczaj|-ny 5 ordinary, usual, common <zwyczaj ~ADJ:ny
kiepski 11 lousy, poor, bad
Karol 92 a man’s name
przysięgać 25 to swear, to vow <przysiąc =przysiąc
delikatny 5 delicate, gentle
osobny 0 separate
u-|kraść 461 to steal <kraść =kraść ~ASP:pf
ze-|rwać 127 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
świąt|-ynia 167 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 7 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 23 the left (in politics) <lewy #|thing
gala 78 gala, awards ceremony
nud|-ny 5 boring, dull <nuda ~ADJ:ny
masło 294 butter
mit 9 myth
u-|stanowić 175 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
sam|-o-|rząd 30 local government, self-government <rząd ~CMP:compound #self||government
logika 22 logic
rocz|-ek 788 first birthday; a year old <rok ~DIM:m
miecz 57 sword
rol|-nicz|-y 20 agricultural, farming <rolnik
szkod|-liwy 38 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 9 announcement, message <komunikować
kalendarz 57 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 35 imagination <wyobrazić #||(noun)
wstydz|-ić 306 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 21 rocket, missile; (tennis) racket
Aleksander 274 a man’s name
rock 17 rock (music)
interwen|-cja 1 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 2 entertainment, fun, pastime <rozrywać ~NOM:ek
nie-|bez-|piecz|-eństwo 15 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 7 to suspect
redak|-cja 1 editorial office, editors; editing <redagować ~INTL:cja
zatoka 22 bay, gulf; sinus
sława 6 fame; celebrity
imperium 56 empire
Donald 185 a man’s name
tajemn|-icz|-y 20 mysterious <tajemnica
ginąć 381 to perish, to be killed; to get lost =zginąć
radzie|-cki 11 Soviet <rada ~ADJ:ski #council
agresja 1 aggression
po-|mor|-ski 11 Pomeranian, of Pomerania <Pomorze ~ADJ:ski #along|sea
Toruń 109 Toruń (a city)
obchód 71 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 41 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 29 back (of a chair); support <oprzeć ~NOM:vn
z-|dziw|-ić 42 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
sol|-ić 828 to salt <sól =posolić #|(verb)
Aleksandra 341 a first name
cywilizacja 1 civilisation
transmi|-sja 1 broadcast, transmission <transmitować ~INTL:cja
kumpel 641 mate, pal
reprezent|-ant 45 representative; (national) team player <reprezentować #|one who
sław|-ny 5 famous <sława ~ADJ:ny
prze-|widzieć 778 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 6 alternative
współ-|czuć 243 to feel sorry for, to sympathise with <czuć #together
za-|baw|-ka 2 toy <zabawa #||thing
za-|twierdzić 50 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 26 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 34 farmer; host, landlord
minimum 56 minimum, at least
strzała 115 arrow
personel 58 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 3 demand <żądać ~NOM:vn
mijać 7 to pass, go by <minąć =minąć
szafa 6 wardrobe, cupboard
arena 6 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
od-|dal|-ić 44 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
pań|-ski 11 your (polite, to a man); lordly <pan ~ADJ:ski
Łukasz 101 a first name
o-|siągać 7 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 9 instrument
spraw|-o-|zda|-nie 3 report, account <sprawa ~CMP:compound #matter||give
do-|staw|-ca 41 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 21 a first name
ego 47 ego
kolej|-n|-ość 8 order, sequence <kolejny ~SFX:osc
prze-|słucha|-nie 3 interrogation, hearing; audition <przesłuchać ~NOM:vn
za-|skak|-iwać 112 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
o-|puszczać 7 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
era 26 era, age
u-|szkodz|-enie 3 damage <uszkodzić ~NOM:vn
kryterium 56 criterion
we-|zwa|-nie 3 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 68 to compare <porównać =porównać ~ASP:ipf
dusić 213 to strangle; to stew; (się) to choke =udusić
smak|-ować 43 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 92 a first name
architekt|-ura 26 architecture <architekt #|-ure
bój 98 battle, combat
papieros 67 cigarette <papier
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
wesel|-e 69 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 545 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 1 Ireland
tabletka 2 tablet, pill
kij 174 stick, pole
z-|bliż|-yć 14 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
sowiecki 11 Soviet (often disapproving)
motyw|-acja 1 motivation <motywować ~INTL:cja
chmura 26 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 58 scandal, outrage
zamknię|-cie 29 closing, closure <zamknąć ~NOM:vn
po-|patrzyć 89 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
archiwum 56 archive, archives
dominować 43 to dominate, to prevail =zdominować
laptop 156 laptop
rzadki 161 rare; thin, runny, sparse
kraść 633 to steal =ukraść
za-|bronić 91 to forbid, to ban <bronić =zabraniać #shut
zaleta 21 advantage, virtue, good point
prawd|-o-|podob|-ny 5 probable, likely <prawda ~CMP:compound #truth||like
gardło 114 throat
o-|skarż|-ony 427 the accused, defendant <oskarżyć ~PART:ny
pierścień 109 ring
prysznic 769 shower (in a bathroom)
poezja 1 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
nie-|poko|-ić 684 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
strzel|-ić 44 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 33 a woman’s name
lustro 158 mirror
po-|grzebać 143 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
inteligencja 1 intelligence; intelligentsia
awans 179 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 5 critical <krytyka ~ADJ:ny
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 33 poverty; trouble
smutek 24 sadness, sorrow
kar|-ać 611 to punish <kara =ukarać #|(verb)
zł|-ośc|-ić 976 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
nie-|wol|-nik 18 slave <niewola ~SFX:nik
Tadeusz 101 a man’s name
trój|-ka 2 three, number three; group of three <trzy #|thing
mobilny 5 mobile
biologia 1 biology
konserwatywny 0 conservative
przy-|łącz|-yć 14 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
za-|ginąć 154 to go missing, to get lost <ginąć =ginąć #away
absolwent 45 graduate, former student
wy-|starcz|-ający 20 sufficient <wystarczać ~PART:acy
łaska 22 grace, mercy, favour
łam 4 column (na łamach: in the pages of) <łamać
sond|-aż 84 opinion poll, survey <sondować #|-age
zł|-ość 8 anger, spite <zły ~SFX:osc
za-|nie-|czyśc|-ić 74 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
z-|nikać 16 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 47 anime (Japanese animation)
sojusz 827 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 2 loan <pożyczyć ~NOM:ek
puszcza 23 primeval forest, wilderness
warzywo 15 vegetable
now|-ość 8 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 217 negotiations, talks <negocjować #|-tion
indyj|-ski 11 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 5 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
za-|liczyć 14 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
pierwot|-ny 5 original, primary; primeval <pierwszy ~ADJ:ny
koszula 78 shirt
olbrzym|-i 52 huge, gigantic <olbrzym
przeraż|-ający 20 terrifying <przerażać ~PART:acy
kolumna 6 column; loudspeaker
szkodz|-ić 202 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 313 councillor <rada ~ADJ:ny #council
o-|strzec 290 to warn (of: przed) <strzec =ostrzegać #(faded)
po-|gadać 105 to have a chat <gadać =gadać #a while
szczegół|-owy 38 detailed <szczegół ~ADJ:owy
gang 13 gang
zagadnienie 3 issue, question, problem
słuszny 5 right, fair, justified
transakcja 1 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
Portugalia 1 Portugal
wyraź|-ny 5 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 234 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 7 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 9 custody, arrest; detention centre
po-|twierdz|-enie 3 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 754 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 68 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 3 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
ląd|-ować 43 to land <ląd =wylądować ~VRB:ować
rudy 399 ginger, red-haired, reddish-brown
atrakc|-yjny 5 attractive <atrakcja ~INTL:yjny
ścigać 7 to chase, to pursue; (się) to race
skarga 49 complaint
dziesiąt|-ka 2 ten, number ten; (plural) dozens <dziesięć #|thing
słow|-nik 17 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 11 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 2 cube; ankle; dice <kość ~DIM:fn
sfera 26 sphere, area
trag|-iczny 5 tragic <tragedia ~INTL:yczny
pieśń 727 song (solemn or traditional), hymn
grosz 57 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 3 study, paper; working out <opracować ~NOM:vn
Edward 185 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
kompetencja 1 competence, skill; powers (in the plural)
głos|-ić 213 to proclaim, to preach <głos #|(verb)
Smoleńsk 17 Smolensk (a city in Russia)
dyskutować 12 to discuss, to debate =przedyskutować
Stefan 53 a man’s name
wład|-ca 41 ruler, sovereign <władać ~SFX:agent
zlec|-enie 3 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 3 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 1 integration <integrować ~INTL:cja
Ukrain|-iec 220 Ukrainian (a man) <Ukraina ~SFX:inhab
o-|rzec 706 to rule, to pronounce (in court) <rzec =orzekać #done
z-|walczać 7 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf
kolonia 1 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
straż|-nik 18 guard, warden <straż ~SFX:nik
Kinga 49 a woman’s name
męcz|-yć 75 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 3 entitlement, right <uprawnić ~NOM:vn
pakiet 9 package, packet, bundle
u-|moż|-liw|-ić 42 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 1 orientation; sense of direction <orientować ~INTL:cja
centrala 78 headquarters, head office; switchboard
łańcuch 168 chain
wy-|klucz|-yć 14 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 1 pressure
Argentyna 6 Argentina
turyst|-yka 22 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 326 tribe
Rafał 166 a man’s name
sprzątać 7 to clean, to tidy up, to clear away =posprzątać
brzydki 161 ugly; nasty, bad
Iran 4 Iran
legia 1 legion (as in the French Foreign Legion)
u-|czc|-iwy 38 honest, fair <uczcić #||(adjective)
konwencja 1 convention
wy-|puścić 74 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 5 hungry <głód ~ADJ:ny
aktor|-ka 2 actress <aktor ~SFX:fem
ze-|psuć 120 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
kra|-ina 6 land, region <kraj #|(noun)
za-|silać 7 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf
pod-|sum|-owa|-nie 3 summary <podsumować ~NOM:vn
chwał|-a 115 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 17 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 7 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 1 discrimination <dyskryminować ~INTL:cja
z-|badać 32 to examine, to investigate, to test <badać =badać ~ASP:pf
prześladować 12 to persecute, to harass, to haunt
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 196 threshold, doorstep
Węgier 895 Hungarian (a man)
telefon|-ia 1 telephony <telefon #|(noun)
sport|-owiec 118 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
legalny 5 legal, lawful
totalny 0 total, complete
liberal|-ny 5 liberal <liberał ~ADJ:ny
ambasador 342 ambassador
oś 277 axis; axle
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 57 corridor, hallway
skała 115 rock, crag
grzyb 297 mushroom, fungus
od-|czuwać 7 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 3 expression <wyrazić ~NOM:vn
brud|-ny 5 dirty <brud ~ADJ:ny
za-|tytuł|-ować 66 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 1 cola
do-|puścić 74 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 64 privilege
cen|-ić 513 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
gór|-ski 11 mountain-, of the mountains <góra ~ADJ:ski
po-|pełniać 7 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf
portret 9 portrait
junior 31 junior (in sport or a firm)
przy-|zwycza|-ić 223 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
kontynent 9 continent
Mariusz 101 a man’s name
instal|-acja 1 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 17 ingredient, component <skład ~SFX:nik
szerok|-ość 8 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 18 miner <góra ~SFX:nik
o-|płacać 7 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 2 a first name
za-|mieścić 74 to publish, to post, to place <mieścić =zamieszczać #to a place
paznokieć 408 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 9 priority
śliczny 5 lovely, pretty
kuzyn 63 cousin
za-|liczać 7 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 475 to punish <karać =karać ~ASP:pf
wykonaw|-ca 41 performer; contractor <wykonać ~SFX:agent
Antoni 491 a man’s name
ob-|sług|-iwać 112 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 19 sack, bag <wór ~DIM:m
na-|rusz|-enie 3 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 56 laboratory, lab
dot|-acja 1 subsidy, grant <dotować ~INTL:cja
rocz|-nik 17 year group, vintage; yearbook <roczny ~SFX:nik
waluta 21 currency
domena 6 domain, field; (internet) domain
gest 86 gesture
gust 593 taste (what one likes)
ropa 6 crude oil, petroleum; pus
po-|dziwiać 7 to admire <dziwić #(faded)|wonder
wóz|-ek 19 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 15 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
o-|cal|-ić 44 to save, rescue <cały =ocalać ~VRB:ić #make
komun|-ista 39 communist <komunizm ~INTL:ista
chęt|-ny 5 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 76 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 71 circumference; circuit; district <obwodzić ~NOM:zero
potwór 760 monster
kształc|-ić 189 to educate, train <kształt =wykształcić #|(verb)
współ-|prac|-ownik 18 co-worker, associate, collaborator <pracownik
Beata 21 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 29 takeover; excitement <przejąć ~NOM:vn
przed|-ni 52 front, at the front <przód #|(adjective)
zdrad|-a 33 betrayal, treason; infidelity <zdradzić
łódz|-ki 11 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 3 arrest <aresztować ~NOM:vn
wisieć 906 to hang
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
wz-|górz|-e 69 hill <góra #up
Litwa 6 Lithuania
od-|czuć 120 to feel, to sense <czuć =odczuwać #back
nerw 4 nerve
rud|-a 33 ore; a red-haired woman <rudy
kult 9 cult, worship
van 67 van, people carrier
końc|-ówka 2 ending, final part; tip <końcowy
sprawiedliwy 38 just, fair
ankieta 21 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 21 fleet
docierać 16 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 256 Rzeszów (a city in Poland)
marynar|-ka 2 jacket (of a suit); navy <marynarz #|thing
pieszy 137 walking, on foot; pedestrian
intencja 1 intention
bieżący 20 current; running (water)
wygod|-ny 5 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 137 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 3 pollution <zanieczyścić ~NOM:vn
Katarzyna 6 a first name
mięsień 416 muscle <mięso
piln|-ować 12 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
gromadz|-ić 140 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 3 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 1 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 321 Opole (a city)
czekolada 33 chocolate
naczynie 3 dish, vessel, container
u-|sta|-l|-enie 3 finding, arrangement <ustalić ~NOM:vn
makijaż 84 make-up
filtr 345 filter
zezwolić 444 to permit, to allow =zezwalać
skraj|-ny 5 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready =przyszykować
za-|pal|-enie 3 inflammation <zapalić ~NOM:vn #starting|burn
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Szwajcaria 1 Switzerland
spektakl 58 performance, show, play
nagły 151 sudden, urgent
za-|mieszać 32 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
trawa 6 grass
tendencja 1 tendency, trend
wy-|buchnąć 922 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 136 girl (literary); (plural) girls
przekon|-ywać 775 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
randka 2 date (a romantic meeting)
zazdrośc|-ić 956 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
wart|-ości|-owy 38 valuable <wartość ~ADJ:owy
orzeł 707 eagle; (orzeł czy reszka) heads
Zbigniew 53 a man’s name
świade|-ctwo 15 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 11 Mexican <Meksyk ~ADJ:ski
figura 26 figure, shape; statue; chess piece
Bruksela 1 Brussels
antena 6 aerial, antenna; (na antenie) on air
po-|z-|o-|stawiać 7 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf
toaleta 21 toilet
mokry 165 wet
nagi 211 naked, bare
obywatel|-stwo 15 citizenship <obywatel ~SFX:stwo
surowy 38 raw; strict, severe, harsh
gubernator 31 governor
inwest|-or 31 investor <inwestować #|one who
rezygn|-acja 1 resignation, giving up <rezygnować ~INTL:cja
krawędź 302 edge, brink
puszczać 7 to let go, to release; to play (music) <puścić =puścić
praw|-ica 23 the right (in politics) <prawy #|thing
kancelaria 1 law firm, office; chancellery
ś-|cis|-ły 469 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 1 Norway
konsum|-ent 45 consumer <konsumować #|one who
pita 21 pitta bread
gwaranc|-ja 1 guarantee, warranty <gwarantować #|(noun)
równ|-ać 25 to level, to equate; (się) to equal <równy =zrównać #|(verb)
deska 2 board, plank
izrael|-ski 11 Israeli <Izrael ~ADJ:ski
stara|-nie 3 effort <starać ~NOM:vn
smok 59 dragon
z-|nies|-ienie 3 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
ambasada 33 embassy
Ryszard 185 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 23 town house, old block of flats <kamień #|thing
generacja 1 generation
polka 2 polka (the dance)
tabela 78 table (of data), chart
wy-|płat|-a 21 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 3 link, connection <powiązać ~NOM:vn
prywatn|-ość 8 privacy <prywatny ~SFX:osc
duch|-owy 0 spiritual <duch ~ADJ:owy
klinika 22 clinic, teaching hospital
Olsztyn 65 Olsztyn (a city in north-east Poland)
ulegać 16 to give in, to yield; to undergo <ulec =ulec
Kazimierz 398 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 58 appeal; assembly, roll call
o-|późn|-ić 37 to delay, to hold up <późny =opóźniać ~VRB:ić #make
piłk|-ar|-ski 11 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 8 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 3 treatment <traktować ~NOM:vn
miano 15 name, title (formal)
burz|-yć 75 to demolish; to stir up <burza =zburzyć #|(verb)
zupa 6 soup
o-|la|-ć 199 to ignore, to not bother with (slang) <lać =olewać #all over
za-|mieszk|-iwać 112 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 95 cow
transfer 27 transfer
kilkaset 619 several hundred <kilka
czu|-ły 124 tender; sensitive <czuć #|…-ed
Sara 26 a woman’s name
cenzura 26 censorship
radykalny 5 radical, drastic
lek|-ar|-ski 11 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 49 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 17 weekly (magazine) <tydzień ~SFX:nik
zabytek 24 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
promieni|-ować 43 to radiate <promień ~VRB:ować
lubel|-ski 11 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 53 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dyscyplina 6 discipline; branch (of sport, science)
prze-|nies|-ienie 3 transfer <przenieść ~NOM:vn
wy-|twarzać 7 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
zapobiegać 16 to prevent <zapobiec =zapobiec
wieści 415 news, tidings (plural of wieść, a piece of news)
suka 22 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 23 cellar, basement <piwo #|thing
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
dystrybu|-cja 1 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 38 disgusting, revolting <obrzydzić ~ADJ:liwy
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
ciekaw|-ost|-ka 2 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 14 to translate <tłumaczyć =tłumaczyć #across
osa 6 wasp
smoleńsk|-i 11 of Smolensk (often of the 2010 air crash) <Smoleńsk
Rumunia 1 Romania
rzesza 23 crowd, throng, masses; (Rzesza) Reich
Joanna 6 a first name
marketing 13 marketing
z-|włok|-a 22 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
komenda 33 command; police headquarters
Kijów 256 Kyiv
troska 22 care, concern, worry
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
po-|wiad|-om|-ić 42 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
okup|-acja 1 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 20 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 3 vocation, calling; call-up <powołać ~NOM:vn
o-|burz|-yć 14 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
ob-|alić 44 to overthrow, topple; to refute <walić =obalać #over|knock down
miękki 161 soft
Słowacja 1 Slovakia
śmierdzieć 865 to stink, to smell bad
skutecz|-n|-ość 8 effectiveness <skuteczny ~SFX:osc
szyba 6 window pane, sheet of glass
Małgorzata 21 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 5 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 34 genius
płuco 296 lung
pod-|wyż|-ka 2 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
od-|set|-ek 19 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
wyzwolić 939 to liberate, to free, to release =wyzwalać
bad|-acz 34 researcher, scholar <badać ~SFX:agent
hit 9 hit, big success
katedra 26 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 3 hunt, hunting <polować ~NOM:vn
tarcza 23 shield; target; dial, disc
Roman 53 a man’s name
czapka 2 cap, hat
koszmar 27 nightmare
etniczny 0 ethnic
ture|-cki 11 Turkish <Turek ~ADJ:ski
portfel 141 wallet; portfolio
pistolet 9 pistol, gun
za-|wiesz|-enie 3 suspension <zawiesić ~NOM:vn
płaski 11 flat
marny 5 poor, meagre, miserable
kardynał 166 cardinal
notat|-ka 2 note, memo <notować ~NOM:ek
o-|strzeż|-enie 3 warning <ostrzec ~NOM:vn
kształt|-ować 12 to shape, form <kształt =ukształtować ~VRB:ować
raj 64 paradise
formuła 115 formula, set form of words
log|-iczny 5 logical <logika ~INTL:yczny
Austria 1 Austria
identyczny 0 identical
z-|mierz|-yć 14 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 111 excellent, superb, outstanding
wy-|wodz|-ić 140 to derive; (się) to come (from: z) <wodzić =wywieść #out
goły 48 naked, bare
tura 26 round (of voting, talks)
roz-|szerz|-enie 3 extension, widening <rozszerzyć ~NOM:vn
Belgia 1 Belgium
świadcz|-enie 3 benefit (payment), service <świadczyć ~NOM:vn #provide
kontynu|-acja 1 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 2 heroine; main character (a woman) <bohater ~SFX:fem
senior 31 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 3 radiation <promieniować ~NOM:vn
Serbia 1 Serbia
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
po-|żegn|-ać 32 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
czerpać 184 to draw, to get, to derive (from: z) =zaczerpnąć
Arab 53 an Arab
Barcelona 6 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 9 passport
protokół 248 minutes, official report; protocol
gol|-ić 384 to shave <goły =ogolić ~VRB:ić
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 9 accent; stress, emphasis
Chicago 47 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 29 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 7 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 1 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 11 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 11 student-, students’ <student ~ADJ:ski
pudeł|-ko 54 box, small box <pudło ~DIM:fn
wy-|pełniać 7 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf
od-|d|-any 0 devoted <oddać ~PART:ny
toreb|-ka 2 handbag; small bag, packet <torba ~DIM:fn
o-|czyśc|-ić 74 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 40 original
półka 2 shelf
oszczędn|-ość 8 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 9 Madrid
mierz|-yć 75 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 2 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 3 query, inquiry <zapytać ~NOM:vn
ceremonia 1 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 24 sand
cierp|-liw|-ość 8 patience <cierpliwy ~SFX:osc
ze-|mst|-a 221 revenge <zemścić #|avenge
pielęgn|-iar|-ka 2 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 1 manipulation <manipulować ~INTL:cja
szkło 325 glass (the material)
opona 6 tyre
od-|czu|-cie 29 feeling, sensation <odczuć ~NOM:vn
kosz 57 basket, bin; basketball (informal)
ciekaw|-ić 524 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
świecić 279 to shine, to glow =zaświecić
skromny 5 modest, humble
za-|trzyma|-nie 3 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 11 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 3 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 2 dose <dawać ~NOM:ek
rzym|-ski 11 Roman <Rzym ~ADJ:ski
krąż|-yć 116 to circle, circulate, go round <krąg #|(verb)
dochodz|-enie 3 investigation <dochodzić ~NOM:vn
smacz|-ny 5 tasty, delicious <smak ~ADJ:ny
uniwersalny 5 universal; all-purpose
za-|reagować 234 to react, to respond <reagować =reagować ~ASP:pf
Gabriel|-a 1 a woman’s name <Gabriel
robocz|-y 20 working, work; draft <robota
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
inspirować 12 to inspire =zainspirować
ewolucja 1 evolution
alarm 4 alarm, alert
Dawid 185 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 70 ancestor, forefather <przód #|one who
kurtka 2 jacket
parking 13 car park
powiat|-owy 0 county, district <powiat ~ADJ:owy
Maryja 307 the Virgin Mary
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
za-|dbać 32 to take care (of: o), to see to <dbać =dbać ~ASP:pf
bez-|roboci|-e 69 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
ryj 174 snout (of a pig); mug, face (rude) <ryć
boles|-ny 145 painful, sore <ból ~ADJ:ny
tunel 58 tunnel
kręt|-y 60 winding; devious <kręcić #turn
dzik 59 wild boar <dziki
za-|rob|-ek 24 earnings, pay <zarobić ~NOM:ek
witryna 6 website; shop window, display case
potęga 49 power, might
po-|godzić 742 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 33 advice, consultation <poradzić ~NOM:zero
na-|razić 119 to expose (to: na), put at risk <razić =narażać #|strike
na-|rod|-ow|-ość 8 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 3 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 5 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 11 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 53 guardian, carer, supervisor <opieka #|one who
Kamil|-a 609 a woman’s name <Kamil
kłócić 279 (się) to quarrel, argue =pokłócić
meta 21 finishing line, finish
tlen 4 oxygen
statystyk 18 statistician <statystyka
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 3 message (of a book, a film) <przesłać ~NOM:vn
jama 6 pit, den, burrow; cavity
wąż 892 snake; hose
głąb 577 depth, interior
moneta 21 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 304 bear
uderzać 7 to hit, to strike <uderzyć =uderzyć
s-|pełn|-ienie 3 fulfilment <spełnić ~NOM:vn
Gabriel 92 Gabriel
do-|rastać 16 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
nie-|pokój 685 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
tatu|-aż 84 tattoo <tatuować #|-age
rywal 117 rival
jedn|-ość 8 unity, oneness <jeden ~SFX:osc
za-|awans|-ować 10 to advance, to take further <awansować #done
z-|mniej|-sz|-ać 7 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 26 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 9 current, stream; trend
wy-|ląd|-ować 76 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 16 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 1 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 7 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
wąski 891 narrow, tight
obój 98 oboe
Artur 131 a man’s name
blok|-ada 33 blockade, block; lock <blokować #|(noun)
korek 19 cork, stopper; traffic jam
o-|głaszać 7 to announce, to declare <ogłosić =ogłosić ~ASP:ipf
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 39 homosexual, gay man <homoseksualny
Karol|-ina 6 a woman’s name <Karol #|(noun)
panel 58 panel; panel discussion; laminate floorboard
za-|skocz|-enie 3 surprise <zaskoczyć ~NOM:vn
po-|mylić 44 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
uczestni|-ctwo 15 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 8 weakness <słaby ~SFX:osc
etat 9 permanent post, full-time job
swoboda 102 freedom, ease
słowa|-cki 11 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniew 4 anger, wrath
gniazdo 580 nest; electric socket
Kamil 101 Kamil
autorytet 9 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
zdraj|-ca 41 traitor <zdradzić ~SFX:agent
trwa|-nie 3 duration <trwać ~NOM:vn
Adrian 53 a man’s name
ów|czes|-ny 146 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 95 rebuilding, reconstruction <odbudować #||(noun)
słuchaw|-ka 2 (phone) receiver, earphone, headphone <słuchać ~NOM:ek
u-|kończ|-enie 3 completion <ukończyć ~NOM:vn
szkol|-nictwo 15 education system, schools <szkolny ~SFX:stwo
poniż|-szy 137 the following, given below <poniżej #|of …
ław|-ka 2 bench; (school) desk <ława ~DIM:fn
wrażliwy 38 sensitive (to: na)
s-|przeciw|-ić 176 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
chrześcijań|-stwo 15 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 2 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 250 both (a man and a woman)
minus 4 minus; drawback
z-|obo-|wiąza|-nie 3 commitment, obligation <zobowiązać ~NOM:vn
trząść 876 to shake; (się) to shiver, to tremble =zatrząść
pułk|-ownik 18 colonel <pułk ~SFX:nik
szczebel 191 rung (of a ladder); level, rank
mił|-oś|-nik 18 enthusiast, fan, lover (of something) <miłość ~SFX:nik
po-|zdrow|-ić 175 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
Natalia 1 a woman’s name
po-|chwal|-ić 44 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 62 Congo
po-|mył|-ka 2 mistake; wrong number <pomylić ~NOM:ek
stypendium 56 scholarship, grant
tkwić 249 to be stuck, to stay; to lie (in: w)
błęd|-ny 5 wrong, mistaken <błąd ~ADJ:ny
skakać 817 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 57 copy (of a book), specimen
rura 26 pipe, tube
obo-|wiąz|-ujący 20 in force, binding <obowiązywać ~PART:acy
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 483 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 17 thumb
Laura 26 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 29 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 7 to hide, to put away; to bury; (się) to hide =schować
konfederacja 1 confederation, confederacy
broda 102 beard; chin
muzułmań|-ski 11 Muslim <muzułmanin ~ADJ:ski
Kielce 173 Kielce (a city)
fotel 569 armchair, seat
zakazić 119 to infect, to contaminate =zakażać
s-|krzyż|-owa|-nie 3 crossroads, junction <skrzyżować ~NOM:vn
mechanika 22 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 33 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 67 yuan (the Chinese currency)
za-|szkodz|-ić 224 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 2 contribution, premium, membership fee <składać ~NOM:ek #together|put
pysz|-ny 5 delicious; proud, haughty <pycha ~ADJ:ny
stado 272 herd, flock
dostrzec 290 to notice, to spot =dostrzegać
narracja 1 narration, narrative
pachnieć 715 to smell (of something), to smell nice
śmiert|-elny 5 fatal, deadly, mortal <śmierć ~ADJ:ny
o-|pak|-ować 10 to wrap up <pakować #all around
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 3 claim; theorem <twierdzić ~NOM:vn
zrozumia|-ły 124 understandable, clear <zrozumieć #|…-ed
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 3 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 1 ammunition
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
za-|działać 105 to work, to take effect; to act <działać =działać ~ASP:pf
miś 671 teddy bear, bear
po-|święc|-enie 3 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 85 to move or take back; (się) to step back <cofać =cofać
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
zakoch|-any 0 in love (with: w) <zakochać ~PART:ny
farba 6 paint, dye
prawd|-o-|podob|-ieństwo 15 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 44 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 3 permit, licence <zezwolić ~NOM:vn
prze-|dłuż|-yć 14 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
sięgnąć 459 to reach (for: po; up to: do) =sięgać
śled|-czy 20 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 155 penis
ulga 49 relief; discount, (tax) allowance
korupcja 1 corruption
Kalifornia 1 California
strzel|-ec 411 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 2 vaccine <szczepić
ze-|staw|-ienie 3 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 1 mafia
kreatyw|-ny 5 creative <kreować ~ADJ:ny
szyć 192 to sew =uszyć
kształc|-enie 3 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 3 packaging, packet, wrapping <opakować ~NOM:vn
ślepy 0 blind
Henryk 169 a man’s name
wściek|-ły 151 furious, mad; rabid <wściec #|…-ed
o-|krąg|-ły 151 round <krąg #all around||…-ed
żeń|-ski 11 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 94 birth <narodzić #||(noun)
program|-ować 82 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste <marny =zmarnować ~VRB:ować
ryż 64 rice
kola 1 cola
rozporządzenie 3 regulation, decree
seminarium 56 seminar; seminary (for priests)
Monika 22 a first name
zaawansowany 0 advanced
po-|dążać 16 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 1 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 22 panic
gorącz|-ka 2 fever, temperature; frenzy <gorący #|thing
pust|-ynia 167 desert <pusty ~SFX:place #empty|place
brutalny 5 brutal, violent
ład|-unek 24 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
zmagać 16 (się) to struggle, to grapple (with: z)
groź|-ny 5 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 1 documentation, records <dokumentować ~INTL:cja
ubogi 466 poor
wołać 7 to call, to shout =zawołać
puszka 2 tin, can
solidny 5 solid, sturdy; reliable
u-|sta|-l|-ać 7 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 11 nearby, neighbouring <bliski #by
mądr|-ość 8 wisdom <mądry ~SFX:osc
funt 207 pound (money or weight)
model|-ka 2 model (a woman) <model ~SFX:fem
komedia 1 comedy
atrakcja 1 attraction
dokona|-nie 3 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 6 Częstochowa (a city in Poland)
asyst|-ent 45 assistant <asystować #|one who
po-|ran|-ek 420 morning <ranek #(faded)
podejrz|-enie 3 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 9 secret
Tokio 47 Tokyo
pozór 83 (false) appearance; (na pozór) seemingly
dostrzegać 7 to notice, to see <dostrzec =dostrzec
Mars 53 Mars
częstotliw|-ość 8 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 2 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 18 warrior <wojować ~SFX:nik
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
do-|cen|-ić 91 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 1 demonstration, protest <demonstrować ~INTL:cja
architekt 45 architect
u-|spoko|-ić 152 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
koncern 4 large corporation, group
namiot 9 tent
wątroba 182 liver
horror 27 horror film, horror
traktat 9 treaty; treatise
giełda 33 stock exchange
o-|strzegać 7 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
Radom 323 Radom (a city in Poland)
prze-|prosić 93 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 24 kiss <pocałować ~NOM:ek
płat|-ek 19 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 419 insurgent, fighter in an uprising <powstanie ~SFX:agent
mord 30 murder
zapobiec 949 to prevent =zapobiegać
surow|-iec 148 raw material <surowy #|thing
karmić 160 to feed; to breastfeed =nakarmić
fotka 2 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
gałąź 570 branch, bough
od-|dech 696 breath, breathing <oddychać ~NOM:zero
plec|-ak 17 rucksack, backpack <plecy #|thing
komisarz 34 commissioner; police inspector
ciężar 27 weight, load, burden <ciężki
porucznik 18 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 48 less than, not quite (a whole) <cały ~ADJ:neg
o-|minąć 97 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 374 twelve
ode-|zwać 288 (się) to speak up; to get in touch <zwać =odzywać #back
prze-|kształc|-ić 55 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
form|-alny 5 formal, official <forma ~INTL:alny
po-|woł|-ywać 68 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 31 sponsor
testament 9 will (the document), testament
australij|-ski 11 Australian <Australia ~ADJ:ski
s-|chować 32 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 132 mud
za-|gini|-ony 46 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
małopols|-ki 11 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
ob-|liczyć 14 to calculate, work out <liczyć =obliczać #all around
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 32 to cheat, to deceive, to trick =oszukiwać
o-|garniać 16 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 2 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 18 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 92 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 16 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 112 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 1 breeding, rearing, growing <hodować #|(noun)
Indiana 6 Indiana (a US state)
sprzecz|-ny 5 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 30 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 5 dark, gloomy <mrok ~ADJ:ny
starczyć 89 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 15 journalism <dziennikarz ~SFX:stwo
cienki 525 thin, fine; weak
charytatywny 0 charity, charitable
mebel 191 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
małpa 6 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
zasnąć 230 to fall asleep =zasypiać
irytować 147 to irritate; (się) to get annoyed =zirytować
Hanna 6 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 52 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 20 food, grocery <spożywać #|||(adjective)
podłoże 434 ground, base; substrate; underlying cause
ogóln|-o-|pol|-ski 11 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 8 curiosity <ciekawy ~SFX:osc #curious
zagadka 2 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 112 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 33 parade
komora 301 chamber
przy-|bywać 16 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 151 distant, remote
uraz 4 injury, trauma <urazić
sankcja 1 sanction, penalty
pedał 40 pedal
u-|pewn|-ić 316 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
trud 30 effort, toil, hardship
monitor 61 monitor, screen
bariera 26 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 26 a first name
karma 6 animal feed, pet food; karma
wariant 9 variant, option
incydent 9 incident
olbrzym 63 giant
pod-|sumow|-ywać 187 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 5 diverse, varied <różny ~CMP:compound #different||kind
filozof 53 philosopher <filozofia
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 3 reinforcement <wzmocnić ~NOM:vn
średn|-ica 23 diameter <średni #middle|thing
od-|różn|-ić 316 to distinguish, to tell apart <różnić =odróżniać #away
za-|braniać 81 to forbid, to ban <zabronić =zabronić ~ASP:ipf
wrocław|-ski 11 of Wrocław <Wrocław ~ADJ:ski
ob-|ciążyć 14 to load, burden; to charge <ciążyć =obciążać #all over
kat 616 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 9 exercise book, notebook
Kolumbia 1 Colombia
po-|ruszyć 14 to move; to raise (a subject) <ruszyć =poruszać #done|move
szatan 847 Satan
inspektor 31 inspector
z-|łoż|-e 434 deposit (of ore, gas) <złożyć #together|lay
u-|zupełn|-ić 37 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
moderniz|-acja 1 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
po-|zew 764 lawsuit, writ <pozwać ~NOM:zero
zdradzić 50 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 54 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 6 lamp, light
reżim 4 regime
wahać 16 (się) to hesitate; to vary, to fluctuate =zawahać
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
nasienie 680 seed; semen
schemat 9 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 26 lodgings, quarters
otwór 83 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 64 ball (a formal dance)
rycerz 34 knight
ryzyk|-ować 103 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
pieprz 84 pepper (the spice)
stroić 405 to dress up; to tune (an instrument)
woj 912 warrior (long ago)
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 27 measurement <mierzyć ~NOM:zero #done
półtora 766 one and a half <pół
demon 67 demon
prze-|mów|-ienie 3 speech <przemówić ~NOM:vn
Magdalena 6 a woman’s name
miss 298 beauty queen, Miss (as in Miss World)
klęska 22 defeat, disaster
klasyka 22 the classics
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
wół 462 ox
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 6 ruin
są-|sied|-ni 52 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 53 a man’s name
przy-|należ|-n|-ość 8 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 1 verification, check <weryfikować ~INTL:cja
nastroić 152 to tune; to put in a mood =nastrajać
różn|-o-|rod|-n|-ość 8 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 18 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 5 handsome, good-looking
właściw|-ość 8 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 245 bath, bathing <kąpać #|(noun)
kryminalny 0 criminal; crime (novel, film)
duń|-ski 11 Danish <Dania ~ADJ:ski
form|-acja 1 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 8 morality, morals <moralny ~SFX:osc
cze|-ski 11 Czech <Czechy ~ADJ:ski
akcept|-acja 1 acceptance, approval <akceptować ~INTL:cja
lalka 2 doll
korzyst|-ny 5 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
sił|-ownia 35 gym, weights room <siła ~SFX:place
kompozy|-cja 1 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
bunt 9 rebellion, revolt, mutiny
ideał 40 ideal, perfect example
miód 71 honey; mead
ogon 65 tail
klasyk 238 classic author; a classic (film, book)
pasmo 717 band, strand; (mountain) range; series
bab|-ka 2 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 7 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 3 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 2 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 11 African <Afryka ~ADJ:ski
nie-|chęć 8 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 94 apology, apologies <przeprosić #||(noun)
Krystyna 6 a woman’s name
świe|-cki 11 secular, lay <świat ~ADJ:ski
Sofia 1 Sofia (the capital of Bulgaria)
promień 109 ray, beam; radius
luka 22 gap
klawiat|-ura 26 keyboard <klawisz #|-ure
przerazić 119 to terrify, to horrify =przerażać
kubek 19 mug, cup
ranga 49 rank, status, importance
aleja 178 avenue, tree-lined path
t|-amt|-ejszy 137 local, of that place <tam #||of …
klasyfik|-acja 1 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 2 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełniać 7 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf
Władysław 53 a man’s name
ob-|rad|-y 94 debates, proceedings <radzić #about|advise
identyfik|-acja 1 identification <identyfikować ~INTL:cja
szal|-eć 393 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
z-|u-|ży|-ć 120 to use up, to consume; to wear out <użyć =zużywać #done|(faded)|use
ikona 6 icon
trzydzieści 362 thirty
o-|późn|-ienie 3 delay <opóźnić ~NOM:vn
u-|względn|-ić 37 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 41 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 11 Swedish <Szwed ~ADJ:ski
dramat|-yczny 5 dramatic <dramat ~INTL:yczny
staż 84 internship, placement; length of service
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
spisek 24 conspiracy, plot
u-|trudniać 7 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
strumień 109 stream
kapłan 63 priest
Afganistan 4 Afghanistan
okrutny 5 cruel
potomek 70 descendant
guma 6 rubber; chewing gum
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 1 breakdown, failure, outage
wiary|god|-ny 5 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 179 love affair; romance (novel)
po-|święcać 7 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf
etyka 22 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 6 visa
wóz 193 cart, wagon; car
baz|-ować 43 to be based (on: na), to rely (on: na) <baza ~VRB:ować
tyć 881 to put on weight =przytyć
refleksja 1 reflection, thought
politechnika 22 technical university
wydobyć 194 to extract, to get out; to mine =wydobywać
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 16 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 33 lift (in a building)
towarzy|-ski 11 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 27 monastery, convent
wkurzać 16 to annoy, to wind up (informal) <wkurzyć =wkurzyć
Wielkopolska 22 Greater Poland (the region around Poznań)
cioc|-ia 208 aunt, auntie <ciotka #|(noun)
efekt|-ywny 5 effective, efficient <efekt ~ADJ:ny
reportaż 84 feature, report, documentary
sonda 33 probe; quick opinion poll
bandyta 100 bandit, thug
kłót|-nia 35 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 337 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 2 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 54 desk <biuro ~DIM:fn
chata 21 cottage, hut; (slang) home
kontrowersja 1 controversy
podziękowa|-nie 3 thanks <podziękować ~NOM:vn
krw|-awy 38 bloody <krew #|full of …
trup 67 corpse, dead body
ciuch 168 (informal) garment; (plural) clothes
za-|sila|-nie 3 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 11 Latin <łacina ~ADJ:ski
kretyn 63 idiot, moron (an insult)
wy-|różn|-ienie 3 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 2 pillow, cushion
pęknąć 229 to burst, to crack, to split =pękać
specjal|-izować 464 (się) to specialise (in: w) <specjalny =wyspecjalizować ~VRB:ować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 196 requirement <wymagać
gad 299 reptile
strasz|-yć 75 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
rodzimy 0 native, home-grown, domestic
zgon 4 death (official)
wy-|kląć 334 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
wy-|ruszyć 265 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 68 to bring up, to raise <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 209 feather; fountain pen
owca 713 sheep
lord 185 lord
nacjonal|-ista 39 nationalist <nacjonalizm ~INTL:ista
certyfikat 9 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 2 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 24 duel; head-to-head contest <jeden #one by one||thing
przykry 282 unpleasant, upsetting, sad
zakaż|-enie 3 infection <zakazić ~NOM:vn
za-|miesza|-nie 3 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 146 love, romantic <miłość ~ADJ:ny
troll 873 troll
opiek|-ować 125 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 47 Chile
tk|-anka 2 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 46 educated <wykształcić ~PART:ny
inwazja 1 invasion
u-|jawniać 7 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf
pod-|wyż|-sz|-yć 739 to raise, to increase <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 1 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 57 form (to fill in)
milcz|-enie 3 silence <milczeć ~NOM:vn
jaskinia 167 cave
obsesja 1 obsession
od-|puścić 74 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 314 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 156 banana
za-|grażać 16 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf
dąb 541 oak
kore|-ański 11 Korean <Korea ~ADJ:ski
wy-|rwać 127 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 26 orchestra, band
za-|strzec 290 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
śmiesz|-yć 259 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
psuć 243 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
zegar 61 clock
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
o-|świat|-a 21 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 2 number one; the lowest school mark <jeden #|thing
Chorwacja 1 Croatia
siat|-ka 2 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 160 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić ~VRB:ić
oszus|-two 15 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
cyrk 13 circus
rozsądek 24 common sense, reason
srebro 158 silver (the metal)
prze-|sunąć 97 to move, to shift; to postpone <sunąć =przesuwać #across
straż|-ak 18 firefighter <straż ~SFX:agent
zwyciężyć 14 to win, to triumph, to defeat =zwyciężać
opad 30 rainfall, snowfall, precipitation <opadać
piechota 21 infantry
Alan 53 a man’s name
po-|żądać 36 to desire, to lust after, to covet <żądać #(faded)
ustrój 98 (political) system
ironia 1 irony
zagłada 33 annihilation, extermination; the Holocaust
o-|skarżać 7 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf
bud|-ownictwo 15 construction (the industry), building <budować ~SFX:stwo
kanapa 6 sofa, couch
czwór|-ka 2 four, number four; group of four <cztery #|thing
ulot|-ka 2 leaflet, flyer <ulotny #|thing
Praga 49 Prague; also a district of Warsaw
zysk|-iwać 267 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 8 pity, mercy
fascynować 147 to fascinate; (się) to be fascinated =zafascynować
do-|wiad|-ywać 172 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 61 litre
mix 672 mix, mixture
za-|rządz|-ić 50 to order, to decree <rządzić =zarządzać #done
po-|kry|-cie 29 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 3 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 2 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 17 guide, handbook <porada ~SFX:nik
wanna 188 bath, bathtub
do-|rob|-ek 24 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery) =naładować
mentaln|-ość 8 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 11 Asian <Azja ~ADJ:ski
z-|łama|-nie 3 fracture, break <złamać ~NOM:vn
słodycz 72 sweetness; (in the plural) sweets <słodki
cywil 359 civilian
mundur 27 uniform (military, police)
kup|-no 15 purchase <kupić #|(noun)
podob|-ieństwo 15 similarity, resemblance <podobny ~SFX:stwo
prze-|myśl|-enie 3 reflection, thought <przemyśleć ~NOM:vn
Leszek 70 a man’s name
administr|-ator 31 administrator, manager <administrować #|one who
płaszcz 57 coat, overcoat, cloak
ląd|-owa|-nie 3 landing <lądować ~NOM:vn
ran|-ek 19 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 96 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 12 to test <test =przetestować ~VRB:ować
za-|o-|patrzyć 14 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
dwoje 250 two (children, or a man and a woman)
Miami 47 Miami
pak|-ować 12 to pack, to wrap <paka =spakować ~VRB:ować
stabilny 5 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 2 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 451 psychiatrist <psychiatria
węzeł 897 knot; junction
laureat 45 prizewinner, laureate
wykon|-awczy 20 executive <wykonać #|(adjective)
podlas|-ki 11 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 53 a man’s name
set 811 set (in tennis, volleyball)
u-|sił|-ować 125 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 1 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 1 resignation, dismissal (from office)
płyt|-ka 2 tile, small plate <płyta ~DIM:fn #slab
łagodny 5 gentle, mild, soft
biedronka 2 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 15 management, leadership <kierownik ~SFX:stwo
rezerwa 6 reserve; reservation (coolness)
szaf|-ka 2 cupboard, cabinet, locker <szafa ~DIM:fn
głęb|-ia 35 depth, the deep <głęboki #|(noun)
z-|gub|-ić 42 to lose; (się) to get lost <gubić =gubić #done
liberał 166 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 69 mercy, compassion
wymag|-ający 20 demanding <wymagać ~PART:acy
ekonom|-ista 39 economist <ekonomia ~INTL:ista
patrol 58 patrol
farma 6 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 427 scholar, scientist <uczyć ~PART:ny
olimpiada 33 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 148 helicopter <śmigło
cebula 78 onion
wściec 921 (się) to get furious =wściekać
ode-|rwać 127 to tear off, to tear away <rwać =odrywać #off
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
wy-|słuchać 32 to listen to, to hear out <słuchać =wysłuchiwać #to the end
żołądek 19 stomach
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 194 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 3 marking, label <oznaczyć ~NOM:vn
kapelusz 57 hat (with a brim)
egip|-ski 11 Egyptian <Egipt ~ADJ:ski
tonąć 381 to drown; to sink (of a ship: zatonąć) =utonąć
za-|plecz|-e 96 back room; facilities; backing, support <plecy #behind
gleba 6 soil
trzy|-dziest|-y 79 thirtieth <trzydzieści
kurier 31 courier
ob-|raż|-enie 3 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 118 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 1 use, operation (of machines); exploitation <eksploatować ~INTL:cja
Watykan 4 the Vatican
kura 26 hen
z-|gwałcić 55 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 2 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
pokryw|-a 6 lid, cover <pokrywać
bydło 114 cattle; (insulting) rabble
od-|mow|-a 95 refusal <odmówić ~NOM:zero
z-|jednocz|-enie 3 unification <zjednoczyć ~NOM:vn
kilogram 65 kilogram <gram
błogosławić 160 to bless =pobłogosławić
osłon|-a 6 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
ob-|jawić 42 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
fantazja 1 fantasy, imagination; flair
opera 26 opera; opera house
chrzest 518 baptism, christening
cudzy 20 someone else’s, other people’s
taktyka 22 tactics
anim|-acja 1 animation <animować ~INTL:cja
druk 13 print, printing; printed form
ryć 192 to dig, to root; to carve
kabel 191 cable
ambicja 1 ambition
zwierzyć 106 (się) to confide (in somebody) =zwierzać
nie-|szczęście 29 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 95 buildings, development; built-in units <zabudować #||(noun)
prognoza 6 forecast, prediction
konsola 78 games console; control panel
Gruzja 1 Georgia (the country)
od-|po-|czyn|-ek 24 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 47 hobby
Brytyj|-czyk 18 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 1 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 54 yard, courtyard <podwórze ~DIM:fn
tort 9 layer cake, birthday cake
naz|-ista 39 Nazi <nazizm ~INTL:ista
od-|dział|-ywać 228 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
szczepić 848 to vaccinate; to graft (a plant) =zaszczepić
mięs|-ny 146 meat, made of meat <mięso ~ADJ:ny
twór|-czy 20 creative <twórca #|(adjective)
jasn|-ość 8 brightness, clarity <jasny ~SFX:osc
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
konsult|-acja 1 consultation <konsultować ~INTL:cja
męczen|-nik 18 martyr <męczyć ~SFX:nik
u-|świadom|-ić 42 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 26 dictatorship <dyktator #|-ure
gwałt|-owny 5 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 76 to fall ill (with: na) <chorować =chorować #starting
absurd 30 absurdity, nonsense
szacować 12 to estimate, to value =oszacować
prawidłowy 38 correct, proper
obserw|-ator 31 observer <obserwować #|one who
u-|względniać 7 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf
Wenezuela 1 Venezuela
beka 22 (slang) a laugh, something hilarious
sojusz|-nik 18 ally <sojusz ~SFX:nik
tłuszcz 64 fat, grease <tłusty
przy-|spieszyć 14 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
pułapka 2 trap, snare
wyzwol|-enie 3 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 88 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 100 patriot
po-|zdrow|-ienie 3 greeting, regards <pozdrowić ~NOM:vn
żaba 6 frog
narc|-iar|-ski 11 ski, skiing <narciarz ~ADJ:ski
kawał 40 large piece; joke
Emma 6 a woman’s name
rajd 30 rally; group hike, trek; raid
po-|wiad|-om|-ienie 3 notification <powiadomić ~NOM:vn
kier|-ownica 23 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 9 dawn, daybreak
zalecić 55 to recommend, to advise =zalecać
cesarz 34 emperor
komend|-ant 45 commander, chief (of police) <komenda #|one who
disco 47 disco (the music)
zoo 47 zoo
osiedlać 16 (się) to settle <osiedlić =osiedlić
nasiono 15 seed
holender|-ski 11 Dutch <Holender ~ADJ:ski
s-|króc|-ić 55 to shorten, to cut short <krótki =skracać ~VRB:ić #make
po-|minąć 97 to leave out, to omit, to pass over <minąć =pomijać #over
generować 12 to generate, to produce =wygenerować
do-|wódz|-two 15 command; headquarters <dowódca ~SFX:stwo
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 1 captivity <wola ~ADJ:neg
dyspozy|-cja 1 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 2 kidney; bumbag
doświadcz|-ony 369 experienced <doświadczyć ~PART:ny
automat 9 vending machine, automatic machine
taksówka 2 taxi
kora 26 bark (of a tree); cortex
członkow|-ski 11 member (as in member state) <członek ~ADJ:ski
mont|-aż 84 assembly, fitting; (film) editing <montować #|-age
świec|-a 23 candle <świecić
kres 4 end, limit
Palestyna 6 Palestine
po-|da|-t|-nik 18 taxpayer <podatek ~SFX:nik
naczel|-nik 18 head, chief (of an office) <naczelny ~SFX:nik
Turek 879 Turk <Turcja
piosen|-k|-ar|-ka 2 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 32 to win over, to gain, to obtain <zyskać =pozyskiwać #done
poziom|-y 0 horizontal <poziom
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 808 satellite
motocykl 141 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 29 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 989 iron <żelazo ~ADJ:ny
debiut 9 debut
czc|-ić 535 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 9 export, exports
android 489 android (robot); Android (phone system)
Helena 6 a woman’s name
przy-|rod|-niczy 20 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 65 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 1 liking, fondness; sweetheart
motor 27 motorbike; motor, engine
czoł|-ówka 2 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
charakteryst|-yka 22 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
od-|woł|-ywać 68 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetlać 7 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf
Julian 53 a man’s name
wy-|skoczyć 106 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
powódź 305 flood
za-|przeczać 16 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 57 plate
kropla 406 drop (of liquid)
Bielsko 62 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 8 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 5 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 55 to lose <tracić =tracić #away
skrzynia 167 chest, crate; gearbox
Peru 47 Peru
mysz 350 mouse
Budapeszt 9 Budapest
rezerwat 9 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
u-|czc|-ić 425 to honour, to celebrate <czcić =czcić ~ASP:pf
garść 8 handful; cupped hand
po-|traw|-a 6 dish (food) <trawić #(faded)|digest
naiwny 5 naive
przy-|wieźć 263 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 9 foundation (of a building), basis
s-|kojarzyć 14 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
pech 212 bad luck
klan 4 clan
od-|rzuc|-enie 3 rejection <odrzucić ~NOM:vn
na-|kręcić 55 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
specj|-aln|-ość 8 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 7 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
garaż 84 garage
wy-|kończ|-yć 14 to finish off; to wear out <kończyć =wykańczać #to the end
wódz 913 chief, leader, commander
merytoryczny 0 substantive, concerning the content
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
szach 212 check (in chess)
poznań|-ski 11 of Poznań <Poznań ~ADJ:ski
postulat 9 demand, proposal
walizka 2 suitcase
ster|-owa|-nie 3 control <sterować ~NOM:vn
dowcip 4 joke; wit
stereotyp 4 stereotype
nie-|zależ|-n|-ość 8 independence <niezależny ~SFX:osc
budow|-la 1 building, structure <budować #|(noun)
sąd|-ownictwo 15 judiciary, the courts <sądowy ~SFX:stwo
tutej|-szy 137 local, from here <tutaj #|of …
nakład 30 print run; (plural) expenditure <nakładać
internauta 100 internet user <internet
partner|-ski 11 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
Zakopane 946 Zakopane (a town in the Tatras)
wampir 130 vampire
za-|chwycić 55 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
za-|baw|-ić 176 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
za-|prze-|sta|-ć 479 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 5 damn, bloody <cholera ~ADJ:ny
trumna 188 coffin
chór 27 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 53 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 21 a woman’s name
fantasy 298 fantasy (as a genre)
beton 4 concrete
o-|słab|-ić 42 to weaken <słaby =osłabiać ~VRB:ić #make
s-|twarzać 7 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 886 to see, to catch sight of
sanktuarium 56 shrine, sanctuary
Angl|-ik 18 an Englishman <Anglia ~SFX:inhab
płonąć 429 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 80 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 91 to defend <bronić =bronić ~ASP:pf
skoczyć 106 to jump, to leap; to pop out (to a shop) =skakać
słoń 395 elephant
do-|finans|-ować 10 to subsidise <finansować #extra
gór|-nicz|-y 20 mining-, miners’ <górnik
reputacja 1 reputation
wy-|świetl|-ić 428 to display, to show, to project <światło =wyświetlać #out||(verb)
śn|-ić 249 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
zapłat|-a 21 payment <zapłacić
czar|-ownic|-a 23 witch <czarownik
prowok|-acja 1 provocation; set-up, sting <prowokować ~INTL:cja
realia 309 realities, real conditions
nie-|obecn|-ość 8 absence <nieobecny ~SFX:osc
hołd 30 homage, tribute
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 3 setting <ustawić ~NOM:vn
market 9 supermarket, large store
po-|witać 32 to welcome, to greet <witać =witać ~ASP:pf
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 7 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
ilustr|-acja 1 illustration <ilustrować ~INTL:cja
smartfon 156 smartphone
nominować 82 to nominate
do-|nies|-ienie 3 report <donieść ~NOM:vn
kit 9 putty; rubbish, lies (informal)
inżynier|-ia 1 engineering <inżynier #|(noun)
innowacja 1 innovation
nudz|-ić 306 to bore; (się) to be bored <nuda =znudzić #|(verb)
tęcza 23 rainbow
brygada 33 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 22 power industry, energy sector <energia ~INTL:yka
ląd 30 land (not sea)
prześladowa|-nie 3 persecution <prześladować ~NOM:vn
pilny 5 urgent; diligent, hard-working
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
u-|przedz|-ić 50 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
na-|woł|-ywać 423 to call (for: do), urge <wołać ~ASP:ipf #onto
szczur 130 rat
przy-|pomn|-ienie 3 reminder <przypomnieć ~NOM:vn
hipokryzja 1 hypocrisy
współ-|czu|-cie 29 compassion, sympathy <współczuć ~NOM:vn
imponować 147 to impress =zaimponować
rozległy 151 extensive, vast, wide-ranging
Auschwitz 64 Auschwitz (the Nazi German camp)
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|przeczyć 14 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 413 model, pattern, standard <wzór #|(noun)
opol|-ski 11 of Opole (a city and province) <Opole ~ADJ:ski
za-|wał 40 heart attack <zawalić ~NOM:zero
po-|sł|-anka 2 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 1 residence, mansion <rezydować ~INTL:cja
kijow|-ski 11 of Kyiv <Kijów ~ADJ:ski
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
wagon 4 (railway) carriage, wagon
po-|gonić 247 to chase off; to hurry (someone) along <gonić =poganiać
o-|grodzić 50 to fence, to fence in <grodzić =ogradzać #around
dystrykt 9 district
zderzyć 106 (się) to collide, to crash (with: z) =zderzać
karet|-ka 2 ambulance <kareta ~DIM:fn
płytki 161 shallow
terror 27 terror
po-|z-|o-|sta|-ł|-ość 8 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 14 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 70 little son, sonny <syn ~DIM:m
detektyw 63 detective
oszczędzać 7 to save, to economise; to spare <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 11 racist <rasista ~ADJ:ski
wy-|start|-ować 76 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 17 Płock (a city in Poland)
semestr 27 semester, term
naz|-ist|-owski 11 Nazi <nazista ~ADJ:ski
z-|martw|-ić 42 to worry, to upset <martwić =martwić ~ASP:pf
pisowski 11 of PiS (the Law and Justice party)
o-|grzewać 7 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
trzęs|-ienie 3 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 3 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 26 hairstyle, haircut
projekt|-ant 45 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 7 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
urzęd|-owy 0 official <urząd ~ADJ:owy
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 8 payment <płatny ~SFX:osc
u-|zysk|-iwać 112 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 83 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 3 concentration (of a substance)
satysfakcja 1 satisfaction
o-|chron|-iarz 34 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 106 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 911 grandson, grandchild
przy-|czyniać 16 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
posterunek 24 police station; post (of a guard)
ambit|-ny 5 ambitious <ambicja ~ADJ:ny
kontuzja 1 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 5 absurd, ridiculous <absurd ~INTL:alny
w-|ciel|-ić 44 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
rościć 792 to claim, to lay claim (to: do)
petycja 1 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
parametr 27 parameter
roz-|walić 44 to wreck, to smash, to knock down; (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 5 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 2 duck
gotow|-ość 8 readiness, willingness <gotowy ~SFX:osc
bakteria 1 bacterium, (plural) bacteria
wkurzyć 14 to annoy, to wind up (informal) =wkurzać
prze-|bud|-owa 95 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 173 Gliwice (a city)
Petersburg 17 St Petersburg
zgadnąć 322 to guess =zgadywać
blizna 107 scar
do-|finans|-owa|-nie 3 subsidy, funding <dofinansować ~NOM:vn
biografia 1 biography
transform|-acja 1 transformation <transformować ~INTL:cja
saudyjski 11 Saudi, Saudi Arabian
feminist|-ka 2 feminist (a woman) <feminista ~SFX:fem
po-|sunąć 97 to move, to push along; (się) to advance <sunąć =posuwać #along
ewangelia 1 gospel
materia 1 matter, substance
nad-|u-|ży|-ć 150 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 4 algorithm
reporter 31 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 55 to encourage <chęć =zachęcać #starting||(verb)
molestować 214 to harass, molest
sarkazm 4 sarcasm
s-|późn|-ić 37 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
obszerny 5 extensive, spacious
Arabia 1 Arabia
o-|świetl|-ić 428 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
urok 13 charm; spell
czuwać 16 to keep watch (over: nad), to stay awake
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
gęba 573 (informal) mouth, mug
siać 813 to sow, to spread =posiać
ciotka 2 aunt
jedn|-o-|lit|-y 60 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 8 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 5 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 15 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 26 digit, figure
Islandia 1 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 9 horizon
czaszka 2 skull
Alicja 1 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
s-|chronić 222 (się) to take shelter, to take refuge <chronić =chronić #done
za-|skak|-ujący 20 surprising <zaskakiwać ~PART:acy
za-|kopać 143 to bury <kopać =zakopywać #over
wiary|god|-n|-ość 8 credibility, reliability <wiarygodny ~SFX:osc
helikopter 61 helicopter
dekor|-acja 1 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 104 fatty, greasy, fat
nad-|u-|ży|-cie 29 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 58 football
pomoc|-nik 18 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 86 pretext, excuse
weteran 63 veteran
narzeczony 46 fiancé; (narzeczona) fiancée
ciast|-eczko 54 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
brąz 4 brown (the colour); bronze
seks|-owny 5 sexy <seks ~ADJ:ny
jawić 394 (się) to appear (as)
perfumy 94 perfume
rezygnować 125 to give up, to resign (from: z) =zrezygnować
policzek 745 cheek; slap in the face
melodia 1 melody, tune
prostytutka 2 prostitute
bra|-ctwo 15 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 22 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 26 candidacy, nomination <kandydat #|-ure
bud|-ka 2 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 1 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 8 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 21 a woman’s name
pedofil 359 paedophile
wz-|mac|-n|-iać 7 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 59 rabbit <król #|little
organ|-iczny 0 organic <organ ~INTL:yczny
święc|-ić 189 to bless; to celebrate <święty =poświęcić ~VRB:ić
wy-|walić 44 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
za-|mieszczać 36 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 11 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 121 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 366 grain, seed, bean
do-|kończ|-yć 14 to finish, to complete <kończyć =dokańczać #to the end
Patryk 169 a man’s name
maraton 4 marathon
po-|ciesz|-yć 14 to comfort, to console, to cheer up <cieszyć =pocieszać #done
Nina 6 a woman’s name
epidemia 1 epidemic
pająk 59 spider
duet 9 duet, duo
wy-|musić 93 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 188 fine (penalty)
Hollywood 391 Hollywood
zalec|-enie 3 recommendation <zalecić ~NOM:vn
upał 40 heat, hot weather
o-|płacić 55 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 119 to infect; (się) to catch (an illness) =zarażać
grypa 6 flu, influenza
luź|-ny 5 loose; relaxed, casual <luz ~ADJ:ny
tortura 26 torture
koment|-ator 31 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 20 legal, law (studies, firm) <prawnik #law
komunia 1 communion (in church)
kostium 4 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
krzyw|-a 149 curve <krzywy
Agata 21 a woman’s name
adapt|-acja 1 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 18 Japanese man <Japonia ~SFX:inhab
krzywy 0 crooked
ołtarz 57 altar
u-|chwalić 44 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 34 volunteer
pis|-ar|-ka 2 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 3 idea, notion <wyobrazić ~NOM:vn
suknia 35 gown, (long) dress
szyszka 2 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 27 charm, spell; (plural) magic
plastik 13 plastic
racjonalny 5 rational, reasonable
mgła 283 fog, mist
rad|-os|-ny 145 joyful, cheerful, happy <radość ~ADJ:ny
oszust 712 cheat, fraudster, con man
bluza 6 sweatshirt, hoodie
na-|ruszać 7 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 3 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 3 claim <rościć ~NOM:vn
na-|głów|-ek 19 headline, heading <głowa #on||thing
pysk 17 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 17 coefficient, factor, rate <czynnik
owad 299 insect
chirurg 181 surgeon
pięćdziesiąt 216 fifty
rondo 272 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 6 cabin, cubicle, booth
dzielny 5 brave, courageous
zdradzać 7 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 1 explosion <eksplodować ~INTL:cja
u-|trudn|-ić 37 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
prze-|twarzać 7 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 43 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 15 blessing <błogosławić ~SFX:stwo
rytuał 40 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszczać 7 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf
cegła 283 brick
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 5 fashionable, trendy <moda ~ADJ:ny
umiarkowany 888 moderate, temperate <umiar
kocioł 625 boiler, cauldron
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
śledź 304 herring
u-|sprawiedliw|-ić 42 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 17 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 144 sledgehammer
wy-|kluczać 7 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf
walentynki 126 Valentine’s Day
uroczysty 104 solemn, ceremonial, festive
apartament 9 luxury flat; (hotel) suite
migr|-acja 1 migration <migrować ~INTL:cja
mini|-ony 46 past, last, bygone <minąć ~PART:ny
dziewica 23 virgin
wy-|twór|-nia 35 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 31 instructor <instruować #|one who
rebeli|-ant 45 rebel, insurgent <rebelia #|one who
kibel 191 toilet, bog (informal)
pan|-owa|-nie 3 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 11 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 91 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 239 bonus
decyd|-ujący 20 decisive, crucial <decydować ~PART:acy
mnich 284 monk
komuna 6 communist regime (informal); commune
na-|pędzać 7 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 7 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 3 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
plama 6 stain, spot
Tarnów 256 Tarnów (a city)
gołąb 584 pigeon, dove
benzyna 6 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 130 mosquito
brzm|-ienie 3 sound, tone; wording <brzmieć ~NOM:vn
na-|lot 9 air raid, (police) raid; coating <lot
korekta 21 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 292 to allow, to permit (mostly: dozwolony) =dozwalać
za-|jś|-cie 29 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 932 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 68 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 283 needle
Pakistan 4 Pakistan
zjadać 7 to eat, to eat up <zjeść =zjeść
dąż|-enie 3 striving, pursuit <dążyć ~NOM:vn
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
elektronika 22 electronics
rob|-ot|-nicz|-y 20 workers’, working-class, labour <robotnik
spot 9 advert, (TV or radio) spot
czynsz 64 rent
do-|gadać 32 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 63 archbishop <biskup
kompania 1 company (of soldiers or friends)
sufit 9 ceiling
obojętny 5 indifferent; neutral
witamina 6 vitamin
s-|przeciwiać 16 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf
o-|mijać 7 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 95 extension, expansion, development <rozbudować #||(noun)
bestia 1 beast, monster
szerz|-yć 75 to spread, to propagate <szeroki ~VRB:ić
rozmaity 111 various, all sorts of
dam|-ski 11 women’s, ladies’ <dama ~ADJ:ski
frytka 2 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 3 addiction <uzależnić ~NOM:vn
po-|pyt 9 demand (for: na) <popytać ~NOM:zero
Sopot 9 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 74 to let in, to admit <puścić =wpuszczać #in
amator 31 amateur; lover, fan (of something)
frajer 31 sucker, mug (someone gullible)
nie-|równ|-ość 8 inequality; unevenness <nierówny ~SFX:osc
Asia 492 a woman’s name (short for Joanna)
represja 1 repression, reprisal
kul|-ka 2 small ball, bullet <kula ~DIM:fn
po-|chować 32 to bury; to hide away <chować =chować #done
detal 58 detail; retail
koch|-an|-ek 70 lover (a man) <kochać #love|…-ed|one who
balon 4 balloon, hot-air balloon
rejestr|-ować 12 to register, to record <rejestr =zarejestrować ~VRB:ować
marihuana 6 marijuana, cannabis
po-|służ|-yć 265 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 3 property, possessions <mieć ~NOM:vn
komplet 9 set, full set; full house
wz-|budzać 7 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
ob-|licz|-enie 3 calculation <obliczyć ~NOM:vn
Floryda 33 Florida
wy-|nalaz|-ek 24 invention <wynaleźć ~NOM:ek
po-|liczyć 14 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 101 a man’s name
koch|-an|-ka 2 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
ob-|winiać 7 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf
nacjonalizm 4 nationalism
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
u-|ży|-tk|-owa|-nie 3 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 1 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 501 pale
szum 4 noise, hum; hype
bańka 494 bubble; (informal) a million
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
inter-|akcj|-a 1 interaction <akcja #between
len|-iwy 38 lazy <leń #|(adjective)
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
podium 56 podium, platform
granat 9 grenade; navy blue; pomegranate
dyplomacja 1 diplomacy
rejon|-owy 0 district, local <rejon ~ADJ:owy
po-|siad|-acz 34 owner, holder <posiadać ~SFX:agent
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 45 pensioner, retired person
przy-|bliż|-yć 14 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 6 a woman’s name
Teresa 6 a woman’s name
wice-|minister 274 deputy minister <minister #deputy
arka 2 ark (as in Noah’s ark)
argentyń|-ski 11 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 72 clothing (formal) <odziać #|dress|(noun)
za-|kłócić 55 to disturb, to disrupt <kłócić =zakłócać #done
pącz|-ek 19 doughnut; bud (of a flower) <pąk ~DIM:m
diament 9 diamond
po-|zysk|-iwać 112 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 11 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 42 to condemn =potępiać
szał 40 frenzy, rage, craze
tenis 156 tennis
narząd 30 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 1 faction, group (within a party)
przysługiwać 785 to be due (to), to be someone’s right
o-|grodz|-enie 3 fence <ogrodzić ~NOM:vn
durny 5 (informal) stupid, dumb
sałat|-ka 2 salad <sałata ~DIM:fn
bluz|-ka 2 blouse, top <bluza ~DIM:fn
ewaku|-acja 1 evacuation <ewakuować ~INTL:cja
elektorat 9 electorate, voters
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 2 female cat <kot ~SFX:fem
orzech 168 nut
kompromis 4 compromise
biznesmen 63 businessman <biznes
s-|chron|-ienie 3 shelter, refuge <schronić ~NOM:vn
resort 9 ministry, government department
z-|nudz|-ić 50 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 6 diagnosis
ucz|-en|-nica 23 pupil, student (a girl) <uczeń #||woman
ogród|-ek 19 small garden; beer garden <ogród ~DIM:m
Wiedeń 902 Vienna
kaplica 23 chapel
ze-|jś|-cie 29 descent, way down <zejść ~NOM:vn
dzwon|-ek 19 bell, doorbell; ring <dzwon ~DIM:m
płot 9 fence
czepiać 25 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 3 farewell <pożegnać ~NOM:vn
partner|-ka 2 partner (a woman) <partner ~SFX:fem
wz-|budzić 50 to arouse, to inspire, to cause <budzić =wzbudzać #up
Sydney 47 Sydney
gęsty 104 dense, thick (of soup, fog or hair)
pompa 6 pump; pomp
skłon|-n|-ość 8 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 7 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 8 estate, property <posiadać
roz-|liczyć 14 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 8 resistance, immunity <odporny ~SFX:osc
z-|walniać 7 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 67 ram; (informal) idiot
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
kark 13 back of the neck, nape
wy-|przedz|-ić 50 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 14 to cure, to heal <leczyć =leczyć ~ASP:pf
syryj|-ski 11 Syrian <Syria ~ADJ:ski
prorok 18 prophet
emigr|-ant 45 emigrant <emigrować #|one who
demokrat|-a 100 democrat <demokracja
prze-|mieszczać 7 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf
modyfik|-acja 1 modification <modyfikować ~INTL:cja
gonić 206 to chase, to run after
orbita 21 orbit
Mazury 94 Masuria (the lake region)
miedź 302 copper
browar 510 brewery; (slang) beer
skraj 64 edge, brink, verge
katar 27 runny nose, head cold
komisariat 9 police station <komisarz
s-|po-|żywać 7 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 1 reduction, cut <redukować ~INTL:cja
Krym 4 Crimea
za-|miesz|-ki 126 riots <zamieszać #all over|mix
po-|zwać 127 to sue, to take to court <zwać =pozywać #done
drink 59 (alcoholic) drink, cocktail
smog 13 smog
szmata 21 rag, cloth
po-|cał|-ować 76 to kiss <całować =całować ~ASP:pf
cząst|-ka 2 particle, small part <część ~DIM:fn
saga 49 saga
garnitur 27 suit (for a man)
zazdrość 8 envy, jealousy
kiełbasa 6 sausage
płód 71 foetus
prefer|-encja 1 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 2 emptiness, void <pusty #|thing
rektor 31 rector, vice-chancellor (of a university)
s-|palać 7 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf #down|burn
bogac|-ić 279 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
kasyno 15 casino
pretensja 1 grievance, resentment; claim
bilans 179 balance, balance sheet; overall result
jelito 132 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 50 to reward, give a prize to =nagradzać
zazdros|-ny 145 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 8 ease, facility <łatwy ~SFX:osc
tygrys 67 tiger
ostrożn|-ość 8 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 73 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
małżonek 70 husband, spouse (formal)
Maroko 62 Morocco
win|-ić 905 to blame <wina #|(verb)
wy-|marzyć 197 to dream of, to dream up <marzyć #out
wy-|głos|-ić 93 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 8 depth <głęboki ~SFX:osc
inflacja 1 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 30 episode, incident; bit part
Igor 131 a man’s name
za-|decydować 234 to decide, to determine <decydować =decydować #done
proporcja 1 proportion, ratio
infekcja 1 infection
fortuna 6 fortune
szef|-owa 149 boss (a woman) <szef ~SFX:fem
grzeczny 5 polite, well-behaved
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
za-|dłuż|-yć 14 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Georgia 1 Georgia (the US state)
ham|-ulec 218 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
naklej|-ka 2 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 8 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 6 curtain, screen, cover <zasłonić
pył 40 dust, powder
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
małżeń|-ski 11 marital, marriage <małżeństwo ~ADJ:ski
guzik 17 button
pętla 1 loop, noose; (tram, bus) terminus
Zelandia 1 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 17 sensor, detector <czuć ~SFX:nik
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
żon|-aty 60 married (of a man) <żona ~ADJ:aty #wife|having …
przysięg|-a 449 oath <przysięgać
fascyn|-ujący 20 fascinating <fascynować ~PART:acy
pokrój 436 kind, sort, ilk (of person)
bagno 237 swamp, marsh; mess
od-|palić 44 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 109 core; (spinal) cord; root (of a word)
s-|po-|żyć 120 to consume, to eat (formal) <żyć =spożywać #done|(faded)
rejs 4 cruise, voyage; (scheduled) flight
tępy 38 blunt; dull; dim, stupid
manewr 27 manoeuvre
pirat 45 pirate
jelen|-i 52 deer’s <jeleń ~ADJ:animal #stag|of …
wice-|prezes 63 vice-president, deputy chairman <prezes #deputy
osob|-nik 238 individual, specimen <osobny ~SFX:nik
wierzch 73 top, upper side
klauzula 78 clause (in a contract)
lipa 6 lime tree; (slang) fake, dud
retoryka 22 rhetoric
menu 47 menu
po-|gotowi|-e 69 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 6 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 3 influence, interaction <oddziaływać ~NOM:vn
grill 379 barbecue, grill
zderz|-enie 3 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 3 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 35 cooperative, housing cooperative
sługa 822 servant
zgad|-ywać 172 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 6 curse <kląć
zapobiega|-nie 3 prevention <zapobiegać ~NOM:vn
lokat|-a 21 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 15 painting (the art) <malarz ~SFX:stwo
czterdzieści 362 forty
piosen|-k|-arz 34 singer <piosenka ~SFX:arz
domin|-acja 1 domination, dominance <dominować ~INTL:cja
Walia 1 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 1 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 8 effectiveness, efficiency <efektywny ~SFX:osc #|of …
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
procesor 61 processor (in a computer)
niniejszy 137 this, the present (in documents)
od-|zywać 25 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
wytyczna 232 guideline
obiekt|-ywny 5 objective <obiekt ~INTL:alny
za-|walić 44 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 14 to entrust <wierzyć =powierzać #over
przy-|rost 86 increase, growth <przyrosnąć ~NOM:zero
moduł 40 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 9 cabaret, comedy show
beczka 2 barrel, cask
po-|kochać 32 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 8 stability <stabilny ~SFX:osc
izol|-acja 1 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
szczep|-ienie 3 vaccination <szczepić ~NOM:vn
kanadyj|-ski 11 Canadian <Kanada ~ADJ:ski
z-|równoważyć 14 to balance, to offset <równoważyć =równoważyć ~ASP:pf
fort 9 fort
deficyt 9 deficit, shortage
strzec 842 to guard, to protect; (się) to beware (of)
palma 6 palm tree
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 14 to lend; to borrow (from: od) =pożyczać
zaszczyt 9 honour, privilege
za-|rządz|-enie 3 order, ordinance <zarządzić ~NOM:vn
Indonezja 1 Indonesia
jazz 4 jazz
ekologia 1 ecology, environmentalism
ob-|niżać 7 to lower, reduce <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 18 predecessor <poprzedni ~SFX:nik
koza 240 goat
z-|mieścić 443 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 158 nucleus, core; testicle
jeleń 395 stag, red deer; (informal) sucker
u-|przedz|-enie 3 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 9 mosque
s-|po-|ży|-cie 29 consumption <spożyć ~NOM:vn
przeciw-|działać 16 to counteract, to prevent <działać #against
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
hejt 9 online hate, abuse
słowiań|-ski 11 Slavic, Slavonic <Słowianin ~ADJ:ski
o-|grzewa|-nie 3 heating <ogrzewać ~NOM:vn
wariat 45 madman, lunatic
po-|stanawiać 88 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
Hiszpan 599 Spaniard <Hiszpania
Pacyfik 13 the Pacific
import 9 import, imports
uniwersyte|-cki 11 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 15 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 1 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 1 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 206 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 11 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 2 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 39 socialist <socjalizm ~INTL:ista #social
ignorancja 1 ignorance
rów 796 ditch
ekstra-|klas|-a 6 top division, premier league (in sport) <klasa #extra
zmaga|-nie 3 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 16 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 33 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 130 dinosaur
wdzięcz|-n|-ość 8 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 7 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 5 cool, chilly <chłód ~ADJ:ny
od-|now|-ić 175 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
patron 63 patron, patron saint
przyzwoity 111 decent, respectable
wy-|tworzyć 198 to produce, to make, to generate <tworzyć =wytwarzać #out
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 39 atheist <ateizm ~INTL:ista
nędza 23 poverty, misery
poszkodowany 0 injured, harmed; (the) victim <szkoda
buda 33 shed, kennel; (informal) school
gapić 253 (się) to stare, to gape (at: na)
koncert|-owy 0 concert- <koncert ~ADJ:owy
wy-|pad 30 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
jury 47 jury (of a contest)
od-|sunąć 97 to move away, to push aside <sunąć =odsuwać #away
o-|cal|-eć 210 to survive, to be saved <cały #make||become
aukcja 1 auction
błękit|-ny 5 sky-blue, light blue <błękit ~ADJ:ny
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 1 Macedonia
płomień 109 flame
wy-|równ|-ać 32 to level, to even out; to equalise <równać =wyrównywać #to the end
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 3 explanation <wytłumaczyć ~NOM:vn
koncentrować 125 to focus; (się) to concentrate (on: na) =skoncentrować
szczątek 19 remnant, fragment
Abraham 53 Abraham (in the Bible); a man’s name
wrak 13 wreck
zbawić 42 to save, to redeem =zbawiać
pół|finał 40 semi-final <finał ~CMP:compound #half|final
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
nie-|podleg|-ły 48 independent, sovereign <podległy ~ADJ:neg
wy-|czuć 150 to sense, to feel, to detect <czuć =wyczuwać #out
razić 335 to dazzle; to offend, to jar
reżyser|-ia 1 directing, direction (of a film) <reżyser #|(noun)
s-|pód 71 bottom, underside <pod #from|under
cover 27 cover (version of a song)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 365 demo (recording or version)
konsult|-ant 45 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 48 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 69 coalfield, mining region, basin
w-|cisnąć 195 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 5 susceptible, prone (to: na)
z-|u-|ży|-cie 29 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
o-|świecić 55 to enlighten; to light up <świecić =oświecać #all around
szczątki 467 remains, wreckage
ochot|-nik 18 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
jedenaście 162 eleven
Danka 2 a woman’s name (short for Danuta)
na-|stęp|-stwo 15 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 175 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 25 to click =kliknąć
pieróg 725 filled dumpling (as in pierogi)
Bartosz 101 a man’s name
grup|-ka 2 small group <grupa ~DIM:fn
mocz 84 urine
porcja 1 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 15 aviation; air force <lotnik ~SFX:stwo
bułka 2 bread roll
po-|gard|-a 33 contempt, scorn <pogardzić ~NOM:zero
gładki 161 smooth, even; plain (unpatterned)
śmiały 863 bold, daring
patologia 1 pathology; (social) dysfunction
skutk|-ować 147 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 6 directive
trop 4 trail, track; clue, lead
prosz|-ek 24 powder <proch ~DIM:m
rozproszyć 14 to scatter, to disperse; to distract =rozpraszać
diecezja 1 diocese
za-|wiad|-om|-ić 42 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
cesar|-ski 11 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 3 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 94 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 3 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 11 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 162 fifteen
prze-|wóz 193 transport, carriage <przewieźć ~NOM:zero
inform|-ator 31 informer, informant; guide (a booklet) <informować #|one who
dzwon 4 bell (big)
kurczyć 116 to shrink something; (się) to shrink =skurczyć
Tatry 94 the Tatra Mountains, the Tatras
szkic 64 sketch, draft, outline
po-|sprzątać 32 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 26 invoice; texture
kusić 213 to tempt =skusić
glina 6 clay; cop (slang)
do-|stęp|-n|-ość 8 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
po-|leg|-ły 48 fallen, killed in action <polec ~PART:ly #done|lie|that has …
doktryna 6 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 94 visit, visiting <odwiedzić #|(noun)
roz-|czar|-owa|-nie 3 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 39 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 107 plane, surface; level <płaski
białorus|-ki 11 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 42 to marry, to wed <ślub =poślubiać #done||(verb)
hall 58 hall, lobby
pielgrzym|-ka 2 pilgrimage <pielgrzym #|(activity)
chudy 354 thin; lean, low-fat
Konrad 185 a man’s name
getto 132 ghetto
sowa 95 owl
Gorzów 256 Gorzów (a city)
lektor 31 voice-over reader; language teacher
po-|malować 10 to paint <malować =malować #done
żółw 991 tortoise, turtle
piramida 33 pyramid
prze-|woź|-nik 18 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 3 indication <wskazać ~NOM:vn
gośc|-in|-ny 5 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 3 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
cech|-ować 43 to characterise, to mark <cecha ~VRB:ować
powol|-ny 5 slow <powoli ~ADJ:ny
gadżet 9 gadget
wy-|palić 44 to burn out; to smoke; to fire (a gun) <palić =wypalać #|burn
gór|-ka 2 hill, hump <góra ~DIM:fn
wid|-n|-ieć 412 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 15 vocabulary <słowo ~SFX:stwo
trybuna 6 stand, platform
Singapur 27 Singapore
ziomek 382 mate, buddy (informal)
sprzecz|-n|-ość 8 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
deser 27 dessert
wędr|-ówka 2 hike, trek, wandering <wędrować #|(activity)
przy-|witać 32 to welcome, to greet; (się) to say hello <witać =witać #arriving
słup 65 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
premia 1 bonus (extra pay)
golf 67 golf; polo neck
higiena 6 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
jacht 9 yacht
zastęp|-czy 20 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 8 fist
członk|-ostwo 15 membership <członek ~SFX:stwo
statut 9 charter, articles of association
sweter 180 jumper, sweater
fajka 2 pipe (for smoking); (informal) cigarette
placek 19 flat cake, pancake
odporny 5 resistant, immune (to: na)
rozpowszechnić 37 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 2 thin pipe, tube; straw <rura ~DIM:fn
pastor 342 pastor, minister (of a church)
rysa 6 scratch, crack
kozak 17 boot (high)
spam 4 spam (junk email)
Szkocja 1 Scotland
u-|nie-|moż|-liw|-iać 16 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 1 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 1 consumption <konsumować ~INTL:cja
patriarcha 718 patriarch
Armenia 1 Armenia
s-|kojarz|-enie 3 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 73 dust; gunpowder
ojcz|-ysty 79 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 3 food, nourishment <żywić ~NOM:vn #(faded)
hak 17 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
motyl 255 butterfly
za-|sił|-ek 24 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 474 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 83 shortage, deficiency
za-|gub|-ić 42 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 8 importance; validity <ważny ~SFX:osc
w-|liczać 36 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 156 drone
dyktator 31 dictator
szachy 87 chess
o-|świetl|-enie 3 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 372 wire; knitting needle
mazur|-ski 11 of Masuria (the lake region) <Mazury ~ADJ:ski
zbrodn|-iarz 34 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 2 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 271 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 29 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 84 luggage, baggage
rozpacz 72 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 6 hypothesis
interpretować 12 to interpret =zinterpretować
skłonić 91 to induce, to prompt, to persuade =skłaniać
nie-|wol|-ni|-ctwo 15 slavery <niewolnik ~SFX:stwo
wuj 92 uncle
koc 174 blanket
tecz|-ka 2 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 5 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 27 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 5 expensive, costly <koszt ~ADJ:ny
komp 67 computer (informal) <komputer
sporządzić 50 to draw up, to prepare, to make =sporządzać
pluć 730 to spit =plunąć
legion 4 legion
za-|bez-|pieczać 7 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf
komin 65 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 198 to recreate, to restore; to play back <tworzyć =odtwarzać #back
gigant 575 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 203 member (a woman) <członek ~SFX:fem
wice-|prezydent 45 vice-president; deputy mayor <prezydent #deputy
dekret 9 decree
gier|-ka 2 (little) game <gra ~DIM:fn
za-|żądać 273 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 14 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 64 lunch
spowiedź 200 confession (in church) <spowiadać
wiać 898 to blow (of the wind) =powiać
apel|-ować 275 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 38 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 59 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
w-|nios|-k|-ować 125 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
Małopolska 22 Lesser Poland (the region around Kraków)
słup|-ek 19 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliwiać 7 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf
wid|-ownia 35 audience; auditorium <widz ~SFX:place
po-|bór 83 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
dywizja 1 division (of an army)
susz|-a 163 drought <suchy
guz 155 bump, lump, tumour
kuć 639 to forge (iron); to cram (for an exam) =wykuć
krw|-aw|-ić 253 to bleed <krwawy ~VRB:ić
roz-|pad 30 break-up, disintegration, decay <rozpaść ~NOM:zero
od-|żywiać 7 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf
remis 4 draw, tie (in sport)
Szwed 468 Swede <Szwecja
za-|dłuż|-enie 3 debt <zadłużyć ~NOM:vn
delta 21 delta (river mouth or Greek letter)
rumuń|-ski 11 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 1 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 1 immigration <imigrować ~INTL:cja
s-|krzywdzić 50 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 46 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 4 rubble, debris
komunikować 43 to communicate, to announce =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
Bośnia 35 Bosnia
gener|-ator 61 generator <generować #|thing that
wulkan 4 volcano
majtki 126 knickers, underpants
banknot 9 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|prośc|-ić 74 to simplify <prosty =upraszczać ~VRB:ić #make
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
wy-|czerpać 143 to exhaust, to use up <czerpać =wyczerpywać #to the end
supermarket 9 supermarket
tweet|-ować 103 to tweet <tweet =zatweetować ~VRB:ować
zakon|-nic|-a 23 nun <zakonnik
atom 4 atom
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 563 (rude) old man; beggar; grandfather
chwil|-ka 2 a moment, a second <chwila ~DIM:fn
wić 192 (się) to wind, writhe
hierarchia 1 hierarchy
skocz|-ek 70 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 125 to compete (with: z) <rywal ~VRB:ować
machać 16 to wave =machnąć
odsłonić 317 to uncover, to reveal, to unveil =odsłaniać
grant 9 grant (money for research)
w-|pływ|-owy 38 influential <wpływ ~ADJ:owy
odzwierciedlać 7 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
rys 4 feature, trait; outline
tarnow|-ski 11 of Tarnów <Tarnów ~ADJ:ski
krat|-ka 2 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 5 ruthless; absolute <względny ~ADJ:neg
prom 4 ferry; (space) shuttle
błona 6 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 5 open, public, not secret
cera 26 complexion, skin (of the face)
pod-|palić 44 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 152 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 1 trilogy
ostrz|-e 96 blade <ostry
pszczoła 452 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 21 instalment
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 26 prefecture
sam|-o-|bój|-czy 20 suicidal, suicide <samobójca #|||(adjective)
nuda 33 boredom; bore (a person)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 8 thickness <gruby ~SFX:osc
ryzyk|-owny 5 risky <ryzyko ~ADJ:ny
star|-ost|-a 837 district governor; class representative <stary #|-ness
swo|-isty 79 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 1 (electoral) law, (tax) code
gorzki 11 bitter
londyń|-ski 11 London, of London <Londyn ~ADJ:ski
sedno 15 heart (of the matter), crux, essence
brew 509 eyebrow
gacie 173 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 3 tiredness <zmęczyć ~NOM:vn
tanc|-erz 34 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 29 city centre <miasto #in the middle of
los|-owy 0 random, chance <los ~ADJ:owy #chance
rzeź 302 slaughter, massacre
szwajcar|-ski 11 Swiss <Szwajcaria ~ADJ:ski
latarnia 35 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 1 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
za-|nie-|dbać 32 to neglect <dbać =zaniedbywać #(faded)|not
szambo 15 cesspit, septic tank
pułk 13 regiment
za-|łatwiać 7 to arrange, to deal with, to sort out <załatwić =załatwić ~ASP:ipf
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 21 steelworks
wykroczenie 3 minor offence
z-|god|-n|-ość 8 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 49 a woman’s name
ekscytować 157 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 3 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 303 to bloom, flower; to flourish =zakwitnąć
Madagaskar 27 Madagascar
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
obe-|jś|-cie 29 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 11 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
los|-ować 214 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
Oskar 131 a man’s name
kurator 31 guardian, probation officer; curator
przy-|tulić 44 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
profesjonal|-ista 39 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 3 deal (of cards); award ceremony <rozdać ~NOM:vn
zieleń 123 green; greenery <zielony
nie-|jaki 11 a certain, one (before a name) <jaki #some
rzetelny 5 reliable, conscientious, honest
wodza 163 rein (mostly plural)
kreatyw|-n|-ość 8 creativity <kreatywny ~SFX:osc
do-|bór 83 selection, choice <dobrać ~NOM:zero
na-|ciskać 7 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 116 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 210 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 3 extension <przedłużyć ~NOM:vn
radar 27 radar
luk 13 hatch, hold (of a ship or a plane)
zadziwiać 138 to astonish, amaze =zadziwić
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
u-|zupełn|-ienie 3 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 62 habitat, homestead ~SFX:isko #settle
Oświęcim 323 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 39 activist <aktywny ~INTL:ista
głow|-ica 23 warhead; head (of a machine) <głowa #|thing
na-|rażać 7 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf #|strike
sztywny 5 stiff, rigid
komfort 9 comfort
ob-|raź|-liwy 38 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 831 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
cofać 16 to move back, to reverse; (się) to step back =cofnąć
kombinować 82 to scheme, to wangle; to combine =skombinować
nadzor|-czy 20 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 7 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 485 zombie
zdobić 961 to decorate, to adorn =ozdobić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 14 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 1 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 8 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 15 mining <górnik ~SFX:stwo
tango 62 tango
doświadczać 7 to experience, to undergo <doświadczyć =doświadczyć
biodro 158 hip
rozstrzygnąć 85 to settle, to decide, to resolve =rozstrzygać
sztandar 27 banner, flag
parodia 1 parody
s-|kraść 461 to steal <kraść =kraść #off
za-|oszczędzić 50 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 5 dynamic <dynamika ~INTL:yczny
pula 78 pool, pot (of money, prizes)
kwadrat 9 square
tablicz|-ka 2 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 20 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 3 taxation <opodatkować ~NOM:vn
Rita 21 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
obyczaj 64 custom, tradition; (plural) morals
segment 9 segment, section; wall unit
psychika 22 psyche, mind
sekta 21 sect, cult
po-|więk|-sz|-ać 7 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 169 sorcerer, wizard
Damian 53 a man’s name
celebryta 100 celebrity
kurz 84 dust
sens|-owny 5 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 9 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 660 holder of a master’s degree
po-|ciągać 7 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 44 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 52 Saturday <sobota #|(adjective)
wspól|-nik 18 business partner; accomplice <wspólny ~SFX:nik
kaliber 396 calibre
ryb|-ka 2 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
gryźć 590 to bite, to chew; (się) to clash (colours) =ugryźć
czerń 123 black, blackness <czarny
wał 40 embankment; shaft
Borys 53 a man’s name
kończ|-yna 6 limb <koniec #|(noun)
adopc|-ja 1 adoption <adoptować #|(noun)
dylemat 9 dilemma
czter|-dziest|-y 79 fortieth <czterdzieści
ze-|rwa|-nie 3 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 17 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzeniać 7 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf
kilo 47 kilo <kilogram
troje 250 three (children, or a mixed group)
za-|truć 120 to poison, to contaminate <truć =zatruwać #done
prymitywny 5 primitive, crude
koktajl 58 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 152 to worry, to alarm <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 3 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 21 punchline, point (of a story)
po-|szanowa|-nie 3 respect <szanować ~NOM:vn #done
kukurydza 163 maize, sweetcorn
za-|kłóc|-enie 3 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 349 beetroot; (insulting) yokel, lout
kanclerz 34 chancellor
talk 13 talc, talcum powder
równa|-nie 3 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 31 hairdresser, barber
monopol 58 monopoly
nadzor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 313 hunter
zachwycać 81 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 3 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 583 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 16 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 15 poverty <ubogi ~SFX:stwo
wy-|przedzać 7 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf
wydaw|-niczy 20 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
perła 258 pearl
fanatyk 18 fanatic
czosnek 24 garlic
maść 8 ointment
zioło 401 herb
osiedlić 227 (się) to settle =osiedlać
szczęka 22 jaw
autentyczny 5 authentic, genuine
szata 21 robe, garment
operować 12 to operate (on) =zoperować
dojrzeć 210 to ripen, to mature; to catch sight of =dojrzewać
buzia 35 (affectionate) face, mouth; kiss
odsłon|-a 6 new version; page view; scene (of a play) <odsłonić
pseudo 47 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 11 gay <gej ~ADJ:ski
drzeć 373 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 18 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 96 Zabrze (a city in Silesia)
subtelny 5 subtle, delicate
rozważa|-nie 3 consideration <rozważać ~NOM:vn
od-|czyt 9 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 36 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 2 carrot <marchew ~DIM:fn
wy-|czu|-cie 29 feel, sense, tact <wyczuć ~NOM:vn
turbo 47 turbo, turbocharger
norwe|-ski 11 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 21 cassette, tape
gramatyka 22 grammar
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
o-|ciepl|-ić 227 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
menadżer 131 manager
blondyn|-ka 2 blonde, fair-haired woman <blondyn ~SFX:fem
rozum|-ować 103 to reason <rozum ~VRB:ować
po-|średni 52 indirect; intermediate <średni #(faded)|middle
nuta 21 note (in music); hint, touch
prze-|mow|-a 95 speech, address <przemówić #through|speak
oliwa 6 olive oil
żenujący 20 embarrassing
symbol|-izować 464 to symbolise <symbol ~VRB:ować
studnia 35 well (for water)
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
nad-|miar 27 excess, surplus <miara #over
wy-|gnać 32 to banish, drive out <gnać =wyganiać #|drive, chase
koryto 132 trough; riverbed
po-|dróż|-nik 18 traveller, explorer <podróż ~SFX:nik
pomoc|-nicz|-y 20 auxiliary, ancillary <pomocnik
systemat|-yczny 5 systematic, regular <system ~INTL:yczny
łyżka 2 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 11 victorious, winning <zwycięzca ~ADJ:ski
Nepal 58 Nepal
łąka 22 meadow
nieograniczony 46 unlimited <ograniczyć
żałoba 182 mourning
mis|-ka 2 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 532 a sweet, a piece of candy <cukier ~DIM:m
od-|różniać 16 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf
po-|lep|-sz|-yć 14 to improve <lepszy =polepszać ~VRB:ić #make
blacha 133 sheet metal; baking tray
wy-|chow|-awczy 20 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 2 pill
perfekc|-yjny 5 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 2 fan (a woman) <fan ~SFX:fem
spektrum 56 spectrum
o-|zdob|-ny 5 decorative, ornamental <ozdoba ~ADJ:ny
truć 192 to poison =otruć
przy-|kryw|-ka 2 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 3 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 7 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 8 correctness <poprawny ~SFX:osc
obligacja 1 bond (in finance)
skarpet|-ka 2 sock <skarpeta ~DIM:fn
ob-|rób|-ka 2 processing, treatment <obrobić ~NOM:ek #all around|do
cham 514 boor, lout
alfabet 9 alphabet
o-|krąż|-yć 14 to circle, go round <krążyć =okrążać #around
elewacja 1 façade
ob-|liczać 7 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
belka 2 beam (of wood)
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
pospolity 111 common, ordinary
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
biżuteria 1 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 9 doctorate, PhD <doktor #|(noun)
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
dynamika 22 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 958 grain, cereals
wdowa 95 widow
kreska 2 line, dash, stroke
autonomia 1 autonomy
dobr|-o-|byt 9 prosperity <byt ~CMP:compound #good||being
pasożyt 207 parasite
brud 30 dirt
zwierz|-ak 59 animal, pet <zwierzę #|(informal)
robak 59 worm, bug
samiec 804 male (of an animal) <sam
lojaln|-ość 8 loyalty <lojalny ~SFX:osc
od-|cień 109 shade, hue <cień
upamiętniać 16 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 20 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
walnąć 85 to hit, to bang, to whack <walić =walić
mąka 22 flour
prze-|j|-ęty 60 excited, moved, worried <przejąć ~PART:ny
narta 21 ski
stadium 56 stage (of an illness, a project)
o-|pracow|-ywać 68 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 12 to occupy
menedżer 131 manager
naleśnik 190 pancake, crêpe
pała 115 truncheon; F, the lowest mark (informal)
na-|wyk 13 habit <nawyknąć #into the habit|used to
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
lawa 6 lava
roz-|mieścić 74 to place, distribute <mieścić =rozmieszczać #around|place
w-|ciskać 7 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
trój|-ca 23 trinity #three|(noun)
elf 297 elf
dojrzewać 16 to ripen, to mature <dojrzeć =dojrzeć
s-|formuł|-owa|-nie 3 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 43 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
erotyczny 0 erotic
włókno 237 fibre
wilgot|-ny 5 damp, moist <wilgoć ~ADJ:ny
zupełny 5 complete, total
wy-|po-|wiedz|-enie 3 notice (ending a contract) <wypowiedzieć ~NOM:vn
gruz|-iński 11 Georgian <Gruzja ~ADJ:ski
kosz|-yk 17 basket <kosz ~DIM:m
panorama 6 panorama, skyline
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
cząst|-eczka 2 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 8 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 5 useful <pożytek ~ADJ:ny
gwałc|-iciel 117 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 8 uncertainty <niepewny ~SFX:osc
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 3 counteraction <przeciwdziałać ~NOM:vn
ława 6 bench; coffee table
na-|po|-ić 422 to give a drink to, to water (animals) <poić =poić #full
milicja 1 militia; police (in communist Poland)
pierścion|-ek 19 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 3 surprise, astonishment <zdziwić ~NOM:vn
mobiliz|-acja 1 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 3 warming; insulation <ocieplić ~NOM:vn
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
po-|strzel|-ić 44 to shoot and wound <strzelić #(faded)|shoot|(verb)
biuletyn 4 bulletin, newsletter
matma 6 maths (school slang) <matematyka
trening|-owy 0 training <trening ~ADJ:owy
zainicjować 10 to initiate
koordyn|-ator 31 coordinator <koordynować #|one who
łow|-ca 41 hunter <łowić ~SFX:agent
portugal|-ski 11 Portuguese <Portugalia ~ADJ:ski
animować 122 to animate
fach|-owiec 118 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 21 envelope
szpieg 181 spy
s-|tocz|-nia 35 shipyard <toczyć ~SFX:place #down|roll
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
prze-|wozić 335 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 49 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 20 workers’, staff- <pracownik #|the … one
klon 623 maple (klonu); clone (klona)
pluton 4 platoon; Pluto; plutonium
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
magister|-ski 11 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 9 voluntary work <wolontariusz #|(noun)
o-|chronić 91 to protect (from: przed) <chronić =chronić ~ASP:pf
terminal 141 terminal
zając 945 hare
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 1 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 7 to make fun of, to ridicule <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 26 row, scene
krzywdzić 140 to harm, to hurt, to wrong =skrzywdzić
sierota 21 orphan
błyszczeć 135 to shine, gleam
głup|-iec 579 fool <głupi ~SFX:agent
krata 21 bars, grating; check (pattern)
reaktor 61 reactor
centy-|metr 61 centimetre; tape measure <metr #hundredth
z-|lot 9 rally, gathering <lot ~NOM:zero #together|flight
kryształ 40 crystal
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 19 nook, quiet corner <kąt ~DIM:m #behind|corner|little
nić 402 thread
zaćmić 37 to eclipse, outshine =zaćmiewać
interfejs 4 interface
narzeka|-nie 3 complaining <narzekać ~NOM:vn
u-|biór 83 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 14 to measure out; to aim <mierzyć =wymierzać #out
papie|-ski 11 papal <papież ~ADJ:ski
oszczędzić 50 to save; to spare =oszczędzać
s-|płacić 55 to pay off, to repay <płacić =spłacać #down
elegancki 568 elegant, smart
roz-|patrzyć 14 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 193 frost, freezing weather
za-|brzmieć 482 to sound, to ring out <brzmieć =brzmieć #starting
luksus 4 luxury
rockowy 0 rock (music)
frustr|-acja 1 frustration <frustrować ~INTL:cja
los|-owa|-nie 3 draw (of lots, a lottery) <losować ~NOM:vn #lot
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
murowany 0 brick, stone; dead certain (informal) <mur
selekcja 1 selection
dyplomata 100 diplomat
wygoda 102 comfort, convenience
prze-|sł|-anka 2 premise, indication <przesłać #ahead|send|thing
pryzmat 9 prism; (przez pryzmat) in the light of
prze-|suwać 7 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
kulinarny 0 culinary, cookery
ekspoz|-ycja 1 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 15 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 3 reasoning <rozumować ~NOM:vn
z|martwych|w-|stać 332 to rise from the dead <wstać #from|the dead|up|stand
anulować 12 to cancel, annul
z-|niż|-ka 2 discount, reduction <zniżyć ~NOM:ek #down|low
specjalizacja 1 specialisation
wróż|-ka 2 fairy; fortune-teller <wróżyć ~NOM:ek
etycz|-ny 0 ethical <etyka ~ADJ:ny
konwój 98 convoy
zamożny 5 wealthy, well-off
s-|praw|-n|-ość 8 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 203 champion, master (woman) <mistrz ~SFX:fem
w-|drażać 7 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf
zaćm|-ienie 3 eclipse <zaćmić ~NOM:vn
bałty|-cki 11 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 197 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 18 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 2 neighbour (woman) <sąsiad ~SFX:fem
smród 71 stench <śmierdzieć
blisk|-ość 8 closeness <bliski ~SFX:osc
jutrz|-ejszy 137 tomorrow’s <jutro #|of …
kurek 19 tap; cock (of a gun)
patent 9 patent; (informal) clever trick
pudło 114 box; (at shooting) a miss
u-|pamiętn|-ić 37 to commemorate <pamięć =upamiętniać #make||(verb)
tablet 372 tablet (the computer)
faszysta 39 fascist
migrant 45 migrant
ołów|-ek 19 pencil <ołów #|thing
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 6 disgrace, shame
socjologia 1 sociology
wy-|kopać 143 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 7 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 263 to transport <wieźć =przewozić #across
garnek 19 pot, saucepan
antybiotyk 13 antibiotic
sztucz|-ka 2 trick <sztuka ~DIM:fn
do-|jrza|-ł|-ość 8 maturity <dojrzały ~SFX:osc
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
mal|-eć 412 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
macica 23 womb, uterus
kaloria 1 calorie
w-|kraczać 16 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 286 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
o-|zdobić 714 to decorate, to adorn <zdobić =zdobić ~ASP:pf
paskudny 5 nasty, ugly
cywilizow|-ać 122 to civilise <cywilizacja #|(verb)
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 357 (się) to concern, be about <dotyczyć
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 2 fight, brawl <bić ~NOM:ek
noweliz|-acja 1 amendment (of a law) <nowelizować ~INTL:cja
maszyn|-owy 0 machine <maszyna ~ADJ:owy
u-|sprawiedliw|-ienie 3 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 22 chronicle
partner|-stwo 15 partnership <partner ~SFX:stwo
po-|ciesz|-enie 3 consolation <pocieszyć ~NOM:vn
ws-|trząs 4 shock, tremor <wstrząsnąć
prze-|gapić 42 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 3 illusion <łudzić ~NOM:vn #done
harmonia 1 harmony; accordion
ssać 836 to suck
u-|spokajać 16 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf
kwartał 40 quarter (of a year)
ekspansja 1 expansion
o-|żyw|-ić 42 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
rat|-ownik 18 rescuer, lifeguard <ratować ~SFX:nik
republikanin 312 Republican
głoś|-nik 17 loudspeaker <głośny ~SFX:nik
kolczyk 17 earring
drzew|-ko 54 small tree <drzewo ~DIM:fn
wier|-n|-ość 8 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 1 privatisation <prywatyzować ~INTL:cja
irlandz|-ki 11 Irish <Irlandia ~ADJ:ski
ogniwo 15 link (of a chain); cell (solar)
zbaw|-ienie 3 salvation <zbawić ~NOM:vn
pierwias|-tek 19 (chemical) element; root (in mathematics) <pierwszy #|thing
księż|-na 149 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 1 concentration <koncentrować ~INTL:cja
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
wydoby|-wać 7 to extract, to get out; to mine <wydobyć =wydobyć ~ASP:ipf #|keep …ing
potom|-stwo 15 offspring <potomek ~SFX:stwo
hrabia 601 count (nobleman)
truc|-izna 107 poison <truć #|(noun)
roz-|mów|-ca 41 the person one is talking to <rozmowa ~SFX:agent
parter 27 ground floor
po-|ży|-tek 24 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 3 lap <okrążyć ~NOM:vn
kur|-ka 2 little hen; chanterelle <kura ~DIM:fn
widmo 15 spectre, ghost; spectrum
stos|-owny 5 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 6 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 8 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 1 stability, stabilisation <stabilizować ~INTL:cja
motto 132 motto
co|dzien|-n|-ość 8 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 732 canvas, linen
karton 4 cardboard; carton
szczer|-ość 8 sincerity, honesty <szczery ~SFX:osc
laser 61 laser
prze-|wod|-ni 52 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 163 orange (the fruit)
nie-|jasny 146 unclear <jasny ~ADJ:neg #not|clear
jad 30 venom, poison
piorun 65 thunderbolt, lightning
głuchy 300 deaf; dull (of a sound)
limuzyna 6 limousine
Zofia 1 a first name
pornografia 1 pornography
Chopin 53 Chopin
łap|-ówka 2 bribe <łapa
grzbiet 9 back (of an animal); ridge; spine (of a book)
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 8 innocence <niewinny ~SFX:osc
tka|-nina 6 fabric <tkać #|(noun)
po-|śpiech 73 hurry, haste <pospieszyć #(faded)|hurry
przy-|mierz|-e 96 alliance, covenant #to|peace
dwieście 561 two hundred
piana 6 foam
autyzm 4 autism
zbro|-ić 959 to arm <zbroja =uzbroić #arms, gear|(verb)
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 1 jungle
wredny 5 mean, nasty (informal)
przy-|tom|-n|-ość 8 consciousness <przytomny ~SFX:osc
wy-|lecieć 262 to fly out, take off; to get fired (informal) <lecieć =wylatywać #out
podły 151 mean, vile; foul, wretched
kebab 4 kebab
inger|-encja 1 interference, intervention <ingerować ~INTL:cja
truskawka 2 strawberry
kapusta 221 cabbage
egzotyczny 5 exotic
patron|-at 9 patronage, auspices <patron #|(noun)
pianino 15 (upright) piano
norm|-aln|-ość 8 normality <normalny ~SFX:osc
prze-|liczyć 14 to count (over); to convert (money); (się) to miscalculate <liczyć =przeliczać #over
kompozytor 31 composer <komponować
figur|-ka 2 figurine <figura ~DIM:fn
azyl 58 asylum
kontrast 86 contrast
bransolet|-ka 2 bracelet <bransoleta ~DIM:fn
fundament|-alny 0 fundamental <fundament ~INTL:alny
sokół 462 falcon
pchać 7 to push =pchnąć
pośrednik 18 middleman, agent
z-|burz|-yć 14 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 6 mockery, a joke <kpić #|(noun)
historyj|-ka 2 short story, anecdote <historia ~DIM:fn #story
Mazowsze 96 Mazovia (the region around Warsaw)
dział|-acz|-ka 2 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 14 to lengthen, extend <długi =wydłużać ~VRB:ić #out
handl|-arz 34 dealer, trader <handel ~SFX:arz
nie-|powodz|-enie 3 failure <powodzenie ~ADJ:neg
sekretar|-ka 2 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
kreacja 1 creation; outfit
za-|wołać 32 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 267 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
pasażer|-ski 11 passenger <pasażer ~ADJ:ski
wy-|ruszać 138 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
wywierać 7 to exert (influence, pressure) =wywrzeć
oblężenie 3 siege
Rzymianin 170 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 1 inspection
wice-|premier 31 deputy prime minister <premier #deputy
idiot|-yczny 5 idiotic <idiota ~INTL:yczny
instancja 1 level (of a court or office), authority
ryb|-ak 18 fisherman <ryba ~SFX:agent
po-|wiek|-a 22 eyelid <wieko #over|lid
traw|-nik 17 lawn <trawa ~SFX:nik
trzynaście 162 thirteen
spryt|-ny 5 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 3 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 19 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 55 to enrich; (się) to get rich <bogaty =wzbogacać ~VRB:ić #up
cytryna 6 lemon
słów|-ko 54 word (to learn), little word <słowo ~DIM:fn
czcionka 2 font, typeface
skarż|-yć 75 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
s-|kręcać 7 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 9 instinct
potępiać 7 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować ~VRB:ować
folia 1 foil, plastic wrap
na-|boż|-eństwo 15 church service <nabożny ~SFX:stwo #on|God
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
spostrzec 835 to notice, spot =spostrzegać
gum|-owy 0 rubber <guma ~ADJ:owy
baner 345 banner (advertising)
pedagog 181 educator, school counsellor
morał 40 moral (of a story)
beton|-owy 0 concrete <beton ~ADJ:owy
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 39 journalist, commentator
ofensywa 6 offensive
skłaniać 16 to induce, to prompt, to persuade <skłonić =skłonić
cnota 358 virtue
synonim 4 synonym
adoptować 12 to adopt (a child, an animal) =zaadoptować
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 41 liar <kłamać ~SFX:agent
roz-|patr|-ywać 68 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerzać 7 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf
rekin 67 shark
prze-|kl|-eństwo 15 swear word, curse <przekląć ~SFX:stwo
lokomotywa 6 locomotive, engine
hokej 600 ice hockey
metafora 26 metaphor
bank|-ow|-ość 8 banking <bankowy ~SFX:osc
gwałcić 189 to rape =zgwałcić
nie-|odpowied|-ni 52 unsuitable, inappropriate <odpowiedni ~ADJ:neg
brednia 35 nonsense, rubbish
piękn|-ość 8 beauty (a woman); beauty <piękny ~SFX:osc
szum|-ieć 858 to hum, to rustle <szum #|(verb)
s-|pak|-ować 10 to pack, to wrap <pakować =pakować ~ASP:pf
komplement 9 compliment
parlamentarzysta 39 member of parliament <parlament
s-|chwytać 32 to catch, seize <chwytać =chwytać #done
przestępczy 20 criminal
przeklinać 16 to swear, curse =przekląć
niemy 0 mute; silent (of a film)
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 2 one-zloty coin, a zloty <złoty
od-|najd|-ywać 68 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 17 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 19 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 16 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 165 gloomy, grim
perski 11 Persian
wiadro 158 bucket
biur|-o-|krac|-ja 1 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 7 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 19 glass (for wine, vodka) <kielich ~DIM:m
pękać 16 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 2 lens <soczewica ~DIM:fn
bliźni|-ak 238 twin <bliźni #near|the … one
konkurować 43 to compete
uprzejmy 5 polite, kind
wokalista 39 singer, vocalist
apostoł 166 apostle
młyn 65 mill
skrzypce 818 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 16 to look, to glance (at: na) =spojrzeć #(faded)
prze-|kręt 9 (informal) scam, swindle <przekręcić #past|turn
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
larwa 6 larva
wy-|cof|-ywać 68 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
darow|-izna 107 donation <darować #|(noun)
u-|rosnąć 477 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 595 nail (for a hammer)
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
zadowol|-enie 3 satisfaction <zadowolić ~NOM:vn
iskra 392 spark
mnożyć 674 to multiply =pomnożyć
przebaczyć 14 to forgive =przebaczać
wy-|czyn 4 feat, exploit <czyn
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
narzeczona 149 fiancée
na-|szyj|-nik 17 necklace <szyja ~SFX:nik #on|neck
przewodnictwo 15 chairmanship, leadership
symulacja 1 simulation
faszyzm 4 fascism
empatia 1 empathy
wąs 65 moustache (often plural: wąsy); whisker
polec 437 to fall, be killed (in battle)
wiel|-o-|ryb 67 whale <ryba ~CMP:compound #great||fish
fikcja 1 fiction
teologia 1 theology
o-|słab|-ienie 3 weakness, weakening <osłabić ~NOM:vn
apetyt 9 appetite
krzak 634 bush
fraza 6 phrase
jedn|-o-|czes|-ny 146 simultaneous <czas ~CMP:compound #one||time
ster 27 rudder, helm
gęst|-ość 8 density <gęsty ~SFX:osc
boj|-ownik 18 fighter (for a cause) <bój ~SFX:nik
humanitarny 5 humanitarian
u-|chronić 222 to protect, to save from <chronić #away
panien|-ka 2 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 41 counsellor (radca prawny: legal adviser) <rada ~SFX:agent
przystań 123 harbour, marina; haven
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
nie-|zadowol|-ony 46 dissatisfied, displeased <zadowolony ~ADJ:neg
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
now|-o-|jor|-ski 11 New York ~CMP:compound #New||York
pod-|po-|wiadać 25 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 3 notice, notification <zawiadomić ~NOM:vn
właśc|-iciel|-ka 2 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 2 player, competitor (a woman) <zawodnik ~SFX:fem
milion|-er 31 millionaire <milion #|one who
prze-|czu|-cie 29 premonition, hunch <przeczuć ~NOM:vn
prze-|czuć 150 to sense, have a hunch <czuć =przeczuwać #beforehand
legalizacja 1 legalisation
prze-|krój 98 cross-section <przekroić #through|cut
syrena 6 mermaid; siren
o-|brzeż|-e 96 edge, outskirts <brzeg
prze-|kształc|-enie 3 transformation <przekształcić ~NOM:vn
z-|rywać 7 to tear off; to pick; to break up (with: z) <zerwać =zerwać ~ASP:ipf
jezd|-nia 35 roadway, carriageway <jeździć ~SFX:place #drive
iryt|-ujący 20 irritating <irytować ~PART:acy
szkielet 9 skeleton
pięta 21 heel
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
kolegium 56 college; panel, board
święt|-ość 8 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 17 student hall of residence <akademia #|(noun)
wybaczać 16 to forgive, to excuse <wybaczyć =wybaczyć
przysiąc 783 to swear, to vow =przysięgać
żyw|-ot 144 life (literary) <żyć
malina 6 raspberry
sło|-ik 17 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
przy-|puścić 74 to suppose; to launch (an attack) <puścić =przypuszczać #to
alergia 1 allergy
intymny 5 intimate
lakier 27 varnish, lacquer; (do włosów) hairspray
idiot|-ka 2 idiot (a woman) <idiota ~SFX:fem
ws-|pomóc 918 to support, to aid <pomóc =wspomagać #up
z-|mierzch 73 dusk, twilight <zmierzchać #done|dark
u-|walniać 7 to free, to release <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 148 tower block, high-rise <wieża
wy-|lot 9 departure (by air); outlet, end (of a street) <wylecieć ~NOM:zero
harmonogram 4 timetable, schedule
u-|świadamiać 7 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf
u-|ruch|-am|-iać 7 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
pień 264 trunk (of a tree)
kresk|-ówka 2 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 90 to work for a while; to work on <pracować #a while
myśliw|-iec 679 fighter plane <myśliwy
przy-|wódz|-two 15 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 3 revelation <objawić ~NOM:vn
dynastia 1 dynasty
kibic|-ować 43 to support, to root for <kibic ~VRB:ować
wy-|przeda|-ż 72 sale, clearance <wyprzedać #to the end|sell|(noun)
nie-|u-|nik|-niony 46 inevitable <uniknąć #not|away|vanish
dziekan 63 dean
po-|wita|-nie 3 welcome, greeting <powitać ~NOM:vn
trofeum 56 trophy
chwyt 9 grip, hold; trick <chwycić
po-|chwał|-a 115 praise <chwalić ~NOM:zero #done|praise
siat|-k|-arz 34 volleyball player <siatka ~SFX:arz #net
rolka 2 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
ob-|ję|-t|-ość 8 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
karate 47 karate
wójt 271 head of a rural commune
dwu|tlen|-ek 24 dioxide <tlen ~CMP:number #two|oxygen|(noun)
po-|dzielać 7 to share (a view) <dzielić #(faded)
wędrować 43 to wander, to hike =powędrować
misjon|-arz 34 missionary <misja ~SFX:arz
kosmita 100 alien, extraterrestrial <kosmos
handl|-ować 125 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 1 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 29 move <posunąć ~NOM:vn
roz-|licz|-enie 3 settlement (of accounts) <rozliczyć ~NOM:vn
dyżur 27 duty (one’s turn on duty)
wiatr|-ak 17 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 8 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
paranoja 178 paranoia
wy-|prób|-ować 10 to try out, test <próbować #out
Słowianin 170 a Slav
bark 13 shoulder
masaż 84 massage
u-|rządzać 7 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 18 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 8 impatience <niecierpliwy ~SFX:osc
klapa 6 flap, hatch; flop, failure
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 8 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
sierżant 45 sergeant
traf|-ny 5 apt, accurate <trafić ~ADJ:ny
jagoda 102 bilberry, blueberry; berry
grawitacja 1 gravity
wyłonić 91 to select; (się) to emerge =wyłaniać
skazić 119 to contaminate =skażać
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 3 referral <skierować ~NOM:vn
nie-|s-|kończ|-ony 46 infinite, endless <skończyć ~PART:ny #not|done|end
stopni|-owy 0 gradual <stopień ~ADJ:owy
widel|-ec 218 fork <widły #|little
u-|czyn|-ek 24 deed <uczynić ~NOM:ek
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
homofobia 1 homophobia
podeszły 48 advanced (podeszły wiek: old age)
dziesięcio|leci|-e 69 decade; tenth anniversary <lato ~CMP:compound #ten|years
drastyczny 5 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 4 lens (of a camera)
manifest 86 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 6 range; scale (in music)
paka 22 crate; (slang) gang, jail
korespondent 45 correspondent
z-|wiast|-un 65 trailer (of a film); herald <zwiastować #(faded)|news|one who
po-|psuć 120 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 4 paradox
za-|kląć 334 to swear; to cast a spell on <kląć =kląć ~ASP:pf
stok 13 slope
prze-|strasz|-yć 14 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 16 to knock (at a door) =zapukać
flora 26 flora
arogancja 1 arrogance
uczta 21 feast
nora 26 burrow; dump, hovel
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
monarchia 1 monarchy
róż|-aniec 215 rosary <róża #rose|thing
patelnia 35 frying pan
za-|kład|-nik 18 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 479 to get out; (się) to get out <dostać =wydostawać #out
farmer 31 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 18 singer <śpiewać ~SFX:agent
kwaś|-ny 5 sour <kwas ~ADJ:ny
skór|-ka 2 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 240 birch
prze-|pełn|-ić 37 to overfill <pełny =przepełniać ~VRB:ić #too much
za-|pał 40 enthusiasm, zeal <zapalić ~NOM:zero
s-|treśc|-ić 74 to summarise <treść =streszczać #down||(verb)
ład 30 order, harmony
hol 58 hall, lobby; tow
kupon 4 coupon
nie-|śmiały 48 shy <śmiały ~ADJ:neg
skandal|-iczny 0 scandalous <skandal ~INTL:yczny
knajpa 6 pub, bar (informal)
za-|chwyt 9 delight, admiration <zachwycić #|grasp
hrab|-stwo 15 county <hrabia ~SFX:stwo
za-|tru|-cie 29 poisoning <zatruć ~NOM:vn
bat 144 whip
urazić 119 to offend, to hurt =urażać
przy-|zwyczaj|-enie 3 habit <przyzwyczaić ~NOM:vn
apokalipsa 6 apocalypse
zwierz|-ęcy 20 animal <zwierzę #beast|of …
wid|-owisko 62 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 3 breathing <oddychać ~NOM:vn
alkohol|-ik 18 alcoholic <alkohol #|one who
wy-|szkol|-ić 44 to train, to instruct <szkolić =szkolić ~ASP:pf
piać 721 to crow =zapiać
whisky 298 whisky
prze-|do-|stać 332 (się) to get through <dostać =przedostawać #through
wspinać 16 (się) to climb =wspiąć
torturować 12 to torture
wywrzeć 270 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
aktu|-aln|-ość 8 being up to date; (aktualności) the news <aktualny ~SFX:osc
po-|bud|-ka 2 wake-up call; motive <budzić ~NOM:ek #make|wake|thing
u-|jś|-cie 29 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 130 drake <kaczka #duck|male
kawaler 131 bachelor
u-|pokorz|-yć 14 to humiliate <pokora =upokarzać #make||(verb)
minerał 40 mineral
aktor|-ski 11 acting, actor’s <aktor ~ADJ:ski
od-|ruch 73 reflex <ruch
do-|wieść 370 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
łap|-ka 2 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 2 granddaughter <wnuk ~SFX:fem
harcerz 34 scout
pis|-ownia 35 spelling <pisać #|(noun)
prze-|budzić 50 to wake; (się) to wake up <budzić =przebudzać #done
za-|kłócać 7 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 8 kindness, goodness <dobry #|-ness
okradać 7 to rob =okraść
przy-|chod|-nia 35 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
popcorn 4 popcorn
u-|ży|-tecz|-ny 5 useful <użytek ~ADJ:ny #(faded)|use
likwidować 12 to close down, to abolish, to get rid of =zlikwidować
Białorusin 63 a Belarusian <Białoruś
za-|pomn|-ienie 3 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 42 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 7 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
spójny 5 coherent, consistent
lizać 653 to lick =polizać
o-|żen|-ić 91 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
znicz 57 candle for a grave
kaszel 613 cough
ochot|-nicz|-y 20 volunteer <ochotnik
za-|przyjaźn|-ić 37 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
wy-|chowaw|-ca 41 class teacher; educator <wychować ~SFX:agent
lojalny 5 loyal
kac 241 hangover
u-|rwać 127 to tear off; to break off; (się) to come off <rwać =urywać #off
prezydent|-ura 26 presidency <prezydent #|-ure
zaległ|-ość 8 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 27 stroke (medical) <uderzyć #(faded)|strike
spekulacja 1 speculation
bog|-ini 203 goddess <bóg ~SFX:fem #god|female
garst|-ka 2 a handful <garść ~DIM:fn
precyz|-yjny 5 precise <precyzja ~INTL:yjny
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 7 to grab <chwycić =chwycić
odwet 9 retaliation
zabór 83 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 2 candle (small) <świeca ~DIM:fn #candle
seans 179 showing (at a cinema); séance
hektar 61 hectare
pereł|-ka 2 little pearl, gem <perła ~DIM:fn
stres|-ować 43 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 2 pin; stiletto heel
grob|-owiec 148 tomb <grób
orientować 82 to orientate; (się) to know about, to find one’s way around =zorientować
siano 15 hay; (informal) money
u-|piec 331 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 18 leftie (disparaging) <lewy #|the … one
most|-ek 420 small bridge; breastbone <most ~DIM:m
kandydow|-ać 43 to stand, run (for office) <kandydat #|(verb)
pielgrzym 63 pilgrim
cham|-ski 11 boorish, rude <cham ~ADJ:ski
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
lobby 47 lobby
w-|rodz|-ony 46 inborn, innate <rodzić ~PART:ny #in
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
słynąć 823 to be famous (for: z)
zastanow|-ienie 3 reflection, thought <zastanowić ~NOM:vn
loteria 1 lottery
ferie 217 winter holidays (from school)
z-|mieszać 32 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 591 to heat, to warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 3 convenience, help <ułatwić ~NOM:vn
przyrząd 30 instrument, device
pieczęć 324 seal, stamp
wyć 243 to howl =zawyć
tworz|-ywo 15 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
godło 114 emblem, coat of arms
wysunąć 97 to pull out; to put forward =wysuwać
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
przeciek 13 leak <przeciekać
druk|-arnia 35 printing house <drukować ~SFX:place
trądzik 13 acne
łacina 6 Latin
potrącić 55 to knock down (with a car); to deduct =potrącać
prze-|jawiać 7 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 76 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 9 yoghurt
wz-|ruszać 16 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
spostrzeż|-enie 3 observation <spostrzec ~NOM:vn
u-|chwycić 55 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 2 plug; plug-in <wtykać ~NOM:ek #in|stick
dziedziczyć 75 to inherit =odziedziczyć
rap|-er 31 rapper <rap #|one who
plaga 49 plague
gum|-ka 2 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 21 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 2 (little) family <rodzina ~DIM:fn
szesnaście 162 sixteen
roz-|różn|-ić 37 to distinguish, tell apart <różnić =rozróżniać #apart
kakao 47 cocoa
o-|strzał 40 shelling, fire <strzał
u-|nie-|waż|-n|-ić 37 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
do-|żywoci|-e 69 life sentence <żywot #to the end of|life
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
ob-|wod|-nica 23 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 35 stable (for horses) <stać ~SFX:place #stand
fontanna 6 fountain
głup|-ek 382 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 2 ham
anioł|-ek 343 little angel <anioł ~DIM:m
tabu 47 taboo
azot 9 nitrogen
na-|cisnąć 195 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 1 collision, clash
stodoła 452 barn
gospod|-yni 203 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 3 difficulty, obstruction <utrudnić ~NOM:vn
podważać 7 to prise up; to call into question =podważyć
kampus 4 campus
now|-o-|rod|-ek 113 newborn baby <nowy ~CMP:compound #new||be born
kanon 4 canon
s-|prost|-ać 105 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 2 little pig; mumps (the illness) <świnia ~DIM:fn
doskonal|-ić 183 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
łono 15 womb, lap (literary)
bierny 5 passive
lama 6 llama
hindus 63 Hindu
wy-|naleźć 926 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 7 to cover, to block (a view) <zasłonić =zasłonić
sł|-ony 820 salty <sól #|(adjective)
z-|bliż|-enie 3 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 145 tight, cramped
od-|cisk 13 print, imprint; corn (on a foot) <cisnąć #off|press
opiek|-un|-ka 2 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 158 fur, fur coat
odzwierciedlić 227 to reflect, to mirror =odzwierciedlać
metropolia 1 metropolis
człowiecz|-eństwo 15 humanity, being human <człowiek ~SFX:stwo
twór 83 creation, formation <tworzyć
statuet|-ka 2 statuette <statua ~DIM:fn
interweniować 43 to intervene
klawisz 57 key (of a keyboard or piano)
lamp|-ka 2 (small) lamp; glass (of wine) <lampa ~DIM:fn
równoległy 48 parallel
krążek 19 disc; puck; record
szampon 4 shampoo
przy-|bysz 781 newcomer, stranger <przybyć ~NOM:zero
wy-|muszać 7 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burzać 80 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf
sypać 184 to pour (dry things); to snow hard
prze-|kląć 334 to curse <kląć =przeklinać #(faded)
gnój 98 dung, manure; (rude, of a man) bastard <gnić
plantacja 1 plantation
lok 17 curl, lock of hair
smycz 72 lead, leash
prze-|kąs|-ka 2 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 2 purge <czysty #|thing
atut 9 trump; asset
intelekt 9 intellect
cór|-eczka 2 little daughter, dear daughter <córka ~DIM:fn
dżem 4 jam
kowal 117 blacksmith
kumać 110 (slang) to get it, to understand
now|-ina 6 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 3 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
moc|-ar|-stwo 15 superpower, great power <mocarz ~SFX:stwo
puls 4 pulse
j|-eniec 220 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 3 essay, composition (school) <wypracować ~NOM:vn
przestarzały 48 outdated, obsolete <stary
kamizelka 2 waistcoat, vest
po-|bawić 242 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kle|-ić 622 to glue, to stick <klej =skleić #|(verb)
Hawaje 251 Hawaii
przy-|lecieć 262 to arrive by air, fly in <lecieć =przylatywać #arriving
alimenty 87 child support, alimony
wyniknąć 927 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 3 supposition, guess <przypuścić ~NOM:vn
sentyment 9 fondness, sentiment
życi|-o-|rys 4 CV; life story <życie ~CMP:compound #life||outline
slogan 4 slogan
zalogować 10 (się) to log in
nie-|z-|licz|-ony 46 countless <zliczyć ~ADJ:neg #not|done|count
po-|słusz|-eństwo 15 obedience <posłuszny ~SFX:stwo
okruc|-ieństwo 15 cruelty <okrutny ~SFX:stwo
prze-|szukać 32 to search (a place) <szukać =przeszukiwać #through
s-|pal|-iny 94 exhaust fumes <spalić #up|burn|(noun)
zbroj|-a 178 armour (a suit of) #gear, armour
fantastyka 22 fantasy, science fiction
u-|gryźć 435 to bite (once) <gryźć =gryźć #off
sympat|-yk 18 sympathiser, supporter <sympatia #|one who
o-|zdob|-a 182 decoration <ozdobić ~NOM:zero
z-|grup|-owa|-nie 3 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 1 air conditioning <klimat
stoł|-ek 19 stool <stół ~DIM:m
etykieta 21 label; etiquette
żebro 158 rib
nie-|zadowol|-enie 3 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
wy-|trzyma|-ły 124 tough, durable <wytrzymać #||…-ed
Podlasie 69 Podlasie (a region in the east)
tropikalny 0 tropical
za-|kręt 9 bend, turn (in a road) <zakręcić ~NOM:zero #behind|turn
konwersacja 1 conversation
łód|-ka 2 (small) boat <łódź ~DIM:fn
roz-|strzelać 32 to execute by firing squad <strzelać #apart
ewakuować 82 to evacuate
skórz|-any 0 leather <skóra #|(adjective)
nawiedzić 50 to haunt; to strike (of a disaster) =nawiedzać
s-|kręcić 55 to turn (left, right); to twist <kręcić =skręcać #aside
fasola 1 beans
jeźdz|-iec 608 rider <jeździć ~SFX:agent
wy-|szukać 32 to find, to look up <szukać =wyszukiwać #out
egzystencja 1 existence
spoden|-ki 126 shorts <spodnie ~DIM:fn
u-|top|-ić 42 to drown, to sink <topić =topić ~ASP:pf
władać 16 to rule; to have command of (a language)
specyfika 22 specific character
dyskurs 4 discourse
śruba 6 screw, bolt
wy-|trzyma|-ł|-ość 8 endurance, strength <wytrzymały ~SFX:osc
kruk 59 raven
apelacja 1 appeal (in court)
na-|pływ 4 inflow, influx <napłynąć ~NOM:zero
konsulat 9 consulate <konsul
komornik 18 bailiff
przy-|trafić 242 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 1 illusion
wy-|buchać 16 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
roz-|różniać 7 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf
roz-|liczać 7 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 7 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 149 mother-in-law <teść #|(noun)
od-|dalać 16 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf
wy-|żyw|-ić 176 to feed, to provide food for <żywić =żywić ~ASP:pf
feminizm 4 feminism
nie-|prawidłow|-ość 8 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 16 to bet on; to surround, line <stawiać #around
na-|suwać 80 (się) to come to mind; to slide on, to pull (a cap) down <nasunąć =nasunąć ~ASP:ipf
roz-|mnażać 7 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
ostrożny 5 careful
wróbel 458 sparrow
passa 6 run (of luck)
histeria 1 hysteria, hysterics
dziób 565 beak; (of a ship) bow
wz-|ruszyć 14 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 8 infinity <nieskończony ~SFX:osc
s-|płonąć 154 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 36 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 50 to do, cause (harm, damage) =wyrządzać
autograf 4 autograph
teraź|-n|-iejsz|-ość 8 the present <teraźniejszy ~SFX:osc #||of …
szew 855 seam; stitch <szyć
konkurent 45 competitor, rival
uzgodnić 37 to agree on, settle <zgoda =uzgadniać
gmach 73 large building, edifice
delfin 67 dolphin
za-|rys 4 outline <rysować #starting|draw
staruszka 2 old lady <stary
koordyn|-acja 1 coordination <koordynować ~INTL:cja
traf|-ienie 3 hit <trafić ~NOM:vn
determinacja 1 determination
łokieć 408 elbow
kasza 23 groats, buckwheat, barley (cooked grain)
rys|-ownik 18 illustrator, cartoonist <rysować ~SFX:nik
bęben 498 drum
kiosk 13 kiosk, newsstand
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
wyż|-sz|-ość 8 superiority <wyższy ~SFX:osc #high|-er
firm|-owy 0 company (as in company car) <firma ~ADJ:owy
bezczelny 5 cheeky, insolent
o-|świec|-enie 3 enlightenment; the Enlightenment <oświecić ~NOM:vn
brunatny 5 dark brown
referat 9 paper, presentation
licytacja 1 auction, bidding
wstążka 2 ribbon
metodo|-logia 1 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 3 worsening <pogorszyć ~NOM:vn
czarodziej 360 wizard <czar
po-|czę|-cie 29 conception <począć ~NOM:vn
nocleg 13 a night’s lodging <noc
nie-|wiad|-om|-a 149 unknown (quantity) <wiadomy
mrok 13 darkness, dusk
bawełna 6 cotton
skarpeta 21 sock
esej 64 essay
autorytarny 0 authoritarian
stanik 17 bra
taksówk|-arz 34 taxi driver <taksówka ~SFX:arz
muza 6 muse; music (slang)
rat|-ownicz|-y 20 rescue <ratownik
tele-|komunik|-acja 1 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
kozioł 630 billy goat <koza
popiół 750 ash
obelga 49 insult
ciecz 72 liquid
od-|żywia|-nie 3 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 16 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
nud|-y 87 boredom, a bore <nudny
kret 207 mole (the animal)
po-|głos|-ka 2 rumour <głosić #here and there|voice|thing
otył|-ość 8 obesity <otyły ~SFX:osc
od-|palać 7 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 8 humidity <wilgotny ~SFX:osc
perkusja 1 drums, drum kit
abstrakcyjny 0 abstract
zdobyw|-ca 41 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 5 elastic, flexible
przy-|tulać 7 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
przeczyć 116 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 29 disappearance <zaginąć ~NOM:vn
relikwia 1 relic
szeryf 53 sheriff
młot|-ek 19 hammer <młot ~DIM:m
kasta 221 caste
szwagier 859 brother-in-law
spaghetti 47 spaghetti
anty-|koncep|-cja 1 contraception <koncepcja ~INTL:cja #against|conceive
plon 4 crop, yield
uprzejm|-ość 8 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
chwycić 355 to grab =chwytać
prze-|kl|-ęty 60 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 224 to get in the way, to prevent <szkodzić =przeszkadzać #across
hełm 4 helmet (a soldier’s)
gęś 380 goose
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 826 sociologist
wy-|po-|czyn|-ek 24 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 29 shift <przesunąć ~NOM:vn
nawóz 193 fertiliser, manure
o-|panow|-any 0 composed, calm <opanować ~PART:ny
montować 12 to install, to fit, to mount =zamontować
fajerwerk 13 firework
pogrążyć 14 to plunge (into: w) =pogrążać
posąg 13 statue
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
abonament 9 subscription; season ticket
procesja 1 procession
rzęsa 6 eyelash
pakt 9 pact
natężenie 3 intensity
wy-|płacić 55 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
z-|rzut 9 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 24 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
pacha 133 armpit
cisnąć 528 to press, to pinch
upoważnić 37 to authorise =upoważniać
podkład 30 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 3 awakening <przebudzić ~NOM:vn
z-|różn|-ic|-owa|-nie 3 diversity <zróżnicować ~NOM:vn
ślimak 59 snail
szampan 155 champagne
grzebać 184 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 96 borderland <granica ~NPFX:place #along|border
konfiguracja 1 configuration
s-|korumpować 10 to corrupt <korumpować =korumpować #done
uprzeć 270 (się) to dig one’s heels in, insist =upierać
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 87 trouble, a tight spot
po-|jedn|-ać 32 to reconcile; (się) to make peace <jednać =jednać #make
czerwień 123 red, redness <czerwony
doł|-ek 19 small hole; dimple <dół ~DIM:m
od-|now|-a 698 renewal, restoration <odnowić
kotlet 144 cutlet, chop
linij|-ka 2 ruler; line (of text) <linia ~DIM:fn
po-|rywać 7 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
mit|-o-|logia 1 mythology <mit ~CMP:compound #||study
kontrol|-er 31 inspector, controller <kontrola #|one who
kon|-ina 6 horse meat <koń ~SFX:ina #horse|meat
renowacja 1 renovation
imien|-iny 94 name day <imię #|(noun)
widocz|-n|-ość 8 visibility <widoczny ~SFX:osc
o-|cal|-enie 3 rescue, survival <ocalić ~NOM:vn
barykada 33 barricade
adekwatny 5 adequate, appropriate
młodzieniec 419 young man, youth <młody
szuflada 33 drawer
za-|owoc|-ować 90 to bear fruit, result (in: INS) <owoc ~VRB:ować #starting|fruit
wy-|kończ|-ony 46 exhausted, worn out (informal); finished <wykończyć ~PART:ny
napotkać 32 to come across, encounter <spotkać =napotykać
czerwien|-ić 536 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
śmietana 6 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 33 (informal) embarrassment, cringe
męka 666 torment
krewetka 2 prawn, shrimp
talia 1 waist; pack (of cards)
partyzant 45 partisan, guerrilla
w-|ciel|-enie 3 incarnation <wcielić ~NOM:vn
balet 9 ballet
przy-|sług|-a 49 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 3 summary <streścić ~NOM:vn
pościelić 758 to make (a bed) =ścielić
kalkulator 61 calculator
trawić 160 to digest =strawić
maleńki 11 tiny <mały
cham|-stwo 15 boorishness <cham ~SFX:stwo
zdesperowany 0 desperate
ospa 6 smallpox (ospa wietrzna: chickenpox)
weterynarz 34 vet
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
s-|pód|-nica 23 skirt <spód #||thing
iron|-iczny 0 ironic <ironia ~INTL:yczny
sznur 61 rope, string
za-|nie-|dba|-nie 3 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 3 approximation <przybliżyć ~NOM:vn
aktor|-stwo 15 acting <aktor ~SFX:stwo
przy-|spieszać 7 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 82 to edit
pochłonąć 97 to absorb, engross; to swallow up =pochłaniać
po-|żąda|-nie 3 desire, lust <pożądać ~NOM:vn
hodować 12 to breed, to grow =wyhodować
ob-|darz|-yć 14 to bestow (on somebody), endow <dar =obdarzać #all over||(verb)
sushi 47 sushi
praw|-o-|rząd|-n|-ość 8 the rule of law <praworządny ~SFX:osc
ćwierć 8 quarter, one fourth
mrówka 2 ant
z-|mrok 13 nightfall <mrok #done
przejrzysty 104 clear, transparent
przebacz|-enie 3 forgiveness <przebaczyć ~NOM:vn
ewidencja 1 register, records
po-|kus|-a 6 temptation <kusić ~NOM:zero #(faded)|tempt
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
przeciw-|stawić 42 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 50 to soothe, ease <łagodzić =łagodzić #done
szczupły 151 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
osioł 710 donkey; ass, idiot
szal|-en|-iec 385 madman <szalony ~SFX:agent
konkret 9 hard fact, specific detail
bó|-stwo 15 deity <bóg ~SFX:stwo
dok 13 dock
gęs|-i 52 goose, of a goose <gęś
hamburger 596 hamburger
herba|t|-ka 2 (cup of) tea <herbata ~DIM:fn
bank|-ier 31 banker <bank #bank|one who
dojrzewa|-nie 3 puberty; ripening <dojrzewać ~NOM:vn
po-|kroić 152 to cut up, to slice <kroić =kroić ~ASP:pf
gimnastyka 22 gymnastics, exercise
śnież|-ka 2 snowball <śnieg ~DIM:fn
prze-|kształcać 7 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf
nałóg 196 addiction, bad habit
komplikacja 1 complication
profilaktyka 22 prevention (of disease)
szkoc|-ki 11 Scottish <Szkocja ~ADJ:ski
zdechnąć 142 to die (of an animal) =zdychać
obraz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 2 skirmish
po-|da|-ż 72 supply (in economics) <podać #to||(noun)
po-|krzywdz|-ony 46 wronged; (the) injured party <krzywda ~PART:ny #done|harm
cerkiew 351 Orthodox church
ro|-ić 383 (się) to swarm, teem <rój #|(verb)
arkusz 57 sheet (of paper)
rabin 63 rabbi
wiewiórka 2 squirrel
serdecz|-ny 5 warm, hearty <serce ~ADJ:ny
prze-|spać 777 to sleep through; (się) to have a sleep <spać #through
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 81 to permit, to allow <zezwolić =zezwolić
drażnić 249 to irritate; to tease
wy-|płacać 7 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 39 racist <rasa ~INTL:ista
argument|-acja 1 reasoning, arguments <argument ~INTL:cja
wokalistka 2 singer, vocalist (a woman)
rewanż 64 return match; return favour
za-|łapać 460 to catch on (informal) <łapać #(faded)
kogut 626 cockerel, rooster
rekompensata 21 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ować
nie-|wydol|-ność 8 failure (of an organ) #not|cope
pingwin 67 penguin
wściek|-ł|-ość 8 fury <wściekły ~SFX:osc
przewyższać 138 to exceed, surpass =przewyższyć
w-|skoczyć 106 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 8 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
o-|mów|-ienie 3 discussion <omówić ~NOM:vn
po-|cieszać 16 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf
bystry 282 sharp, quick-witted; swift (of a river)
królewna 188 princess, king’s daughter <król
przeziębić 37 (się) to catch a cold =przeziębiać
misa 6 large bowl, basin
słon|-ko 54 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 14 to dip, immerse =zanurzać
atrakc|-yjn|-ość 8 attractiveness <atrakcyjny ~SFX:osc
konsul 92 consul
przy-|słowi|-e 784 proverb <słowo #close by|word
za-|boleć 941 to hurt, to ache <boleć =boleć #starting
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
Holender 390 Dutchman
sód 71 sodium
wy-|trwa|-ł|-ość 8 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-czy 20 deadly, killer <zabójca #||(adjective)
medytacja 1 meditation
luster|-ko 54 small mirror <lustro ~DIM:fn
pokora 301 humility
wspinacz|-ka 2 climbing <wspinać ~NOM:ek
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
na-|głośn|-ić 37 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
s-|chud|-nąć 322 to lose weight <chudnąć =chudnąć ~ASP:pf
sosna 463 pine, pine tree
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
bankru|-ctwo 15 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 68 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
przymierzać 36 to try on; (się) to be about to =przymierzyć
cesar|-stwo 15 empire <cesarz ~SFX:stwo
psychopata 100 psychopath
recykling 13 recycling
antysemityzm 4 anti-Semitism
od-|śwież|-yć 14 to refresh, freshen up <świeży =odświeżać ~VRB:ić #make
drgać 80 to tremble, vibrate =drgnąć
scenarzysta 39 screenwriter <scenariusz
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 1 degradation; demotion
ekspresja 1 expression
szyld 30 shop sign, signboard
ucisk 13 pressure; oppression
wrota 914 gates (large)
kelner 31 waiter
po-|szerzać 7 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf
gardzić 202 to despise =wzgardzić
dziedzic 101 heir; squire
spontaniczny 0 spontaneous
oznajmić 37 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
wtrącać 25 to throw in (a remark); (się) to interfere =wtrącić
separ|-acja 1 separation (of a couple) <separować ~INTL:cja
z-|wołać 32 to call together, convene <wołać =zwoływać #together
fach 73 trade, profession
prze-|wid|-ywa|-nie 3 prediction, forecast <przewidywać ~NOM:vn
jeż 159 hedgehog
za-|klę|-cie 29 spell <zakląć ~NOM:vn
lok|-ator 31 tenant, resident <lokować #|one who
peron 4 platform (at a station)
dreszcz 84 shiver
haker 31 hacker
za-|świadcz|-yć 106 to testify, certify <świadczyć =zaświadczać #done
labirynt 9 maze, labyrinth
inwigilacja 1 surveillance
kombinezon 4 overalls; space suit, wetsuit
nurk|-ować 43 to dive <nurek =zanurkować ~VRB:ować
utknąć 77 to get stuck
stek 839 steak
szantaż 84 blackmail
s-|kurcz 84 cramp; contraction <kurczyć ~NOM:zero
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
szal 141 shawl, scarf
ptasz|-ek 113 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 17 reader (the device) <czytać ~SFX:nik
roz-|puścić 74 to dissolve; to let down (one’s hair); to spoil (a child) <puścić =rozpuszczać #apart
prze-|pust|-ka 2 pass, permit <przepuścić ~NOM:ek
chc|-iw|-ość 8 greed <chciwy ~SFX:osc
przejażdż|-ka 2 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
pazur 61 claw
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
burta 21 side (of a ship)
po-|jedna|-nie 3 reconciliation <pojednać ~NOM:vn
roz-|walać 16 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 130 poker (the card game)
rdzen|-ny 5 native, indigenous <rdzeń ~ADJ:ny
boks|-er 31 boxer <boks #|one who
po-|ślad|-ek 19 buttock <ślad #behind||thing
kryminał 40 crime novel, crime film; prison (informal)
wy-|ginąć 154 to die out, become extinct <ginąć #to the end
z-|rujn|-ować 10 to ruin, wreck <rujnować =rujnować #done
kroić 405 to cut, to slice =pokroić
wykraczać 16 to go beyond (poza)
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
prezenter 31 presenter (TV, radio)
fuzja 1 merger, fusion
aluminium 56 aluminium
czworo 244 four (children, or a mixed group)
molestowanie 311 harassment, molestation
ob-|jawiać 16 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 4 line (of a poem)
Hel 58 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
tchórz 101 coward
optym|-ist|-yczny 5 optimistic <optymista ~INTL:yczny
papryka 22 pepper (the vegetable); paprika
wizyt|-ówka 2 business card <wizyta ~SFX:owka #visit|thing
pędzić 140 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 3 bleeding <krwawić ~NOM:vn
próżny 5 vain; empty
po-|budzić 50 to stimulate <budzić =pobudzać #make
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
nie-|toler|-ancja 1 intolerance <tolerancja ~ADJ:neg
od-|zysk|-iwać 112 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
ryb|-a|-cki 11 fishing, fisherman’s <rybak ~ADJ:ski
prestiż 84 prestige
od-|lecieć 262 to fly away, to take off <lecieć =odlatywać
recepcja 1 reception (desk)
roz-|myślać 25 to ponder <myśleć #in all directions
wy-|rywać 7 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 7 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 705 lead (the metal)
strzał|-ka 2 arrow (the sign); dart <strzała ~DIM:fn
asfalt 9 asphalt
nie-|wy-|starcz|-ający 20 insufficient <wystarczający ~ADJ:neg
nie-|sprawiedliw|-ość 8 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 48 unpleasant <miły ~ADJ:neg
leś|-nictwo 15 forestry <las ~SFX:stwo
dynia 167 pumpkin
otwar|-t|-ość 8 openness <otwarty ~SFX:osc
nękać 7 to plague, harass
bliźn|-i 503 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 12 to qualify, to classify =zakwalifikować
ugoda 102 settlement (out of court) <zgoda
do-|radz|-ić 368 to advise <radzić =doradzać #to someone
wierzchołek 19 top, peak; vertex <wierzch
sznur|-ek 19 string, cord <sznur ~DIM:m
chips 155 crisp, potato chip
za-|pan|-ować 76 to set in, to begin to reign; to get under control <panować #start
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
nie-|wiedz|-a 163 ignorance <wiedza ~ADJ:neg
syndrom 4 syndrome
u-|lubi|-en|-iec 220 favourite, pet <ulubiony ~SFX:agent
zanikać 16 to fade away, disappear =zaniknąć
drżeć 557 to tremble, to shiver =zadrżeć
za-|wieźć 263 to take, drive (to a place) <wieźć =zawozić #to a place
marynarz 34 sailor
bab|-eczka 2 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
o-|świadczać 138 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf
za-|stęp|-stwo 15 substitution; stand-in <zastąpić ~SFX:stwo
kruch|-y 300 fragile, brittle; crumbly, crisp <kruszyć
folder 27 folder; brochure
pedagogika 22 pedagogy
akwarium 56 aquarium, fish tank
komin|-ek 19 fireplace <komin ~DIM:m
bukiet 9 bouquet
buz|-iak 59 kiss (informal) <buzia #|thing
nie-|wol|-nic|-a 23 slave (a woman) <niewolnik
prze-|lecieć 438 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 93 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 43 to manage, to run (a farm) <gospodarz ~VRB:ować
do-|płat|-a 21 extra charge; subsidy <dopłacić ~NOM:zero
tajski 11 Thai
kawaleria 1 cavalry
ekspres 4 express (train); coffee machine
rubel 458 rouble
kanaliz|-acja 1 sewers, plumbing <kanał ~INTL:cja
bocz|-ek 24 bacon <bok ~DIM:m
przy-|wiąza|-nie 3 attachment <przywiązać ~NOM:vn
s-|puścić 74 to lower, drop; to let out; to flush <puścić =spuszczać #down
hipokryta 100 hypocrite
wyśmienity 111 excellent, exquisite
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 3 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 114 customs duty
precedens 4 precedent
łopata 21 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
sztorm 4 storm (at sea)
niebios|-a 236 the heavens <niebo
za-|top|-ić 42 to sink; to flood <topić =zatapiać #over
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 2 olive; baby oil <oliwa #olive|thing
bojkot 9 boycott
import|-ować 12 to import <import ~VRB:ować
u-|warunk|-ować 10 to condition, make dependent <warunek ~VRB:ować #make
drabina 6 ladder
uporać 273 (się) to deal with, to cope with
umorzyć 198 to write off (a debt); to discontinue (proceedings) =umarzać
czuj|-ny 5 watchful, vigilant <czuć ~ADJ:ny
astronauta 100 astronaut
siarka 2 sulphur
real|-izm 4 realism <realny ~INTL:ista
przełęcz 72 mountain pass
kosa 6 scythe; spit of sand
kort 9 (tennis) court
na-|wierzch|-nia 35 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
grom 4 thunderbolt
problematyczny 0 problematic <problem
orzesz|-ek 19 small nut, peanut <orzech ~DIM:m
u-|za-|sad|-n|-iać 7 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
strajk|-ować 205 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 3 simplification <uprościć ~NOM:vn
relaks 4 relaxation
współ-|za-|łoż|-yciel 117 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
cent 207 cent
z-|jawić 176 (się) to turn up, to appear <jawić =zjawiać #done
usprawnić 37 to improve, to make more efficient <sprawny =usprawniać
encyklopedia 1 encyclopaedia
tęskn|-ota 21 longing, yearning (for: za) <tęsknić
o-|sądz|-ić 50 to judge <sądzić =osądzać #(faded)|judge|(verb)
dech 543 breath
ciec 523 to flow, to leak
za-|palać 7 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf #starting|burn
z-|nie-|chęc|-ić 55 to discourage; (się) to lose heart <chęć =zniechęcać #make|not|willingness|(verb)
pion 4 vertical; department
pęknię|-cie 29 crack <pęknąć ~NOM:vn
smuc|-ić 825 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
artyleria 1 artillery
panda 33 panda
rzemiosło 801 craft, trade
nawigacja 1 navigation; satnav
novum 56 novelty
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
grad 30 hail
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 3 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 89 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 3 acceleration <przyspieszyć ~NOM:vn
za-|świadcz|-enie 3 certificate <zaświadczyć ~NOM:vn
o-|sad|-nik 18 settler <osada ~SFX:nik
odnoś|-nik 17 reference, link <odnosić ~SFX:nik
materac 662 mattress
przywoływać 68 to call, summon; to bring to mind =przywołać
pionier 31 pioneer
ortografia 1 spelling
żniwo 15 harvest; toll
łowić 410 to catch, hunt; (ryby) to fish =złowić
obydwoje 250 both (a man and a woman)
par|-ówka 2 frankfurter, thin sausage <para #steam
zwiedzić 50 to visit, to tour =zwiedzać
z-|bocz|-e 96 slope, hillside <bok
łazić 656 to traipse about; to climb, clamber
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
now|-o-|czes|-n|-ość 8 modernity <nowoczesny ~SFX:osc
po-|więk|-sz|-enie 3 enlargement <powiększyć ~NOM:vn
szop|-ka 2 nativity scene; farce <szopa ~DIM:fn
pycha 133 pride, conceit; (food) yum!
o-|lewać 36 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
wrona 6 crow
zasypiać 25 to fall asleep <zasnąć =zasnąć
mal|-eństwo 15 little one, baby <mały ~SFX:stwo
nieoczekiwany 0 unexpected <oczekiwać
za-|pis|-ek 24 note, jotting <zapisać ~NOM:ek
proceder 27 (shady) business, practice
dziecin|-ny 5 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 41 suicide (the person) <bić ~CMP:compound #self||killing
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
ekspertyza 6 expert’s report <ekspert
instalować 82 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
sikać 80 to pee (informal)
lotos 4 lotus
szturm 4 storming, assault
struna 6 string (of an instrument)
ś-|ciskać 7 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
wy-|miot|-y 87 vomiting <wymiotować #out|throw
liturgia 1 liturgy
ząb|-ek 19 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 112 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
delegat 45 delegate
antologia 1 anthology
prze-|jawić 176 to display, to manifest <jawić =przejawiać #through
s-|chron 4 shelter, bunker <chronić ~NOM:zero #(faded)
kred|-ka 2 crayon, coloured pencil <kreda ~DIM:fn
rzadk|-ość 8 rarity <rzadki ~SFX:osc
potas 4 potassium
dialekt 9 dialect
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 117 saviour
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
karnawał 40 carnival
za-|kwater|-owa|-nie 3 accommodation <zakwaterować ~NOM:vn
banalny 5 trite, commonplace
bunt|-ownik 18 rebel <bunt ~SFX:nik
pobudzać 7 to stimulate =pobudzić
maksimum 56 maximum
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
krokodyl 255 crocodile
za-|czekać 105 to wait (for: na) <czekać #done
s-|późni|-ony 46 late, delayed <spóźnić ~PART:ny
za-|pak|-ować 10 to pack, wrap up <pakować =pakować #done
w-|kle|-ić 223 to paste in <kleić =wklejać #in
nietoperz 159 bat (the animal)
osiemnaście 162 eighteen
roz-|mieszcz|-enie 3 distribution, layout <rozmieścić ~NOM:vn #around|place
symptom 4 symptom
tanc|-er|-ka 2 dancer (a woman) <tancerz ~SFX:fem
admirał 166 admiral
gruźlica 23 tuberculosis
tuzin 65 dozen
ewidentny 0 evident, obvious
wy-|głaszać 7 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf
przyzwoit|-ość 8 decency <przyzwoity ~SFX:osc
restrukturyzacja 1 restructuring
pół|kula 78 hemisphere <kula ~CMP:compound #half|sphere
przy-|wołać 32 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 14 to dress (a wound) <patrzeć =opatrywać #all around
szyj|-ka 2 neck (of a bottle) <szyja ~DIM:fn
wy-|zdrow|-ieć 210 to recover, get well <zdrowieć =zdrowieć #to the end
z-|walić 44 to knock down; to put (the blame) on <walić =zwalać #down
dziur|-ka 2 a little hole <dziura ~DIM:fn
dyskoteka 22 disco
przed-|dzień 772 the day before, eve <dzień #before|day
dokładn|-ość 8 accuracy, precision <dokładny ~SFX:osc
geometria 1 geometry
aglomeracja 1 conurbation, metropolitan area
nie-|zrozumia|-ły 48 incomprehensible <zrozumiały ~ADJ:neg
s-|chorz|-enie 3 ailment, condition <chory #done||(noun)
więzy 87 bonds, ties
marchew 404 carrot, carrots
za-|mroz|-ić 119 to freeze (something) <mrozić =zamrażać #all over
o-|calać 25 to save, rescue <ocalić =ocalić ~ASP:ipf
seksizm 4 sexism
góral 117 highlander <góra
pomysł|-o-|daw|-ca 41 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 2 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
absolwent|-ka 2 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 8 perfection <doskonały ~SFX:osc
kompetentny 5 competent
po-|gratulować 90 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 29 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 306 to grumble, whine; to dawdle
elektr|-yczn|-ość 8 electricity <elektryczny ~SFX:osc
ulicz|-ka 2 lane, small street <ulica ~DIM:fn
pałka 2 club, truncheon
dureń 558 fool, idiot
przykr|-ość 8 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 43 to stroll, go for a walk <spacer ~VRB:ować
nalegać 25 to insist, press
mentalny 0 mental
obrzydzić 50 to put (someone) off =obrzydzać
wz-|rusz|-ający 20 moving, touching <wzruszać ~PART:acy
wał|-ek 19 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 2 tissue, handkerchief <chustka ~DIM:fn
do-|gonić 91 to catch up with <gonić =doganiać #as far as
obiec|-ujący 20 promising <obiecywać ~PART:acy
przy-|bliżać 7 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf
wy-|zw|-isko 62 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
kant 9 edge; swindle (informal)
demonstrant 45 demonstrator, protester <demonstracja
wiecz|-n|-ość 8 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, pavement
z-|wariow|-ać 76 to go mad, go crazy <wariować =wariować #done
tytoń 883 tobacco
wróżyć 171 to tell fortunes; to bode =powróżyć
żar 27 glow, heat, embers
wy-|żyw|-ienie 3 board, food <wyżywić ~NOM:vn
s-|płacać 7 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 3 passion, fondness
klej 64 glue
muszla 406 shell; toilet bowl
o-|słabiać 7 to weaken <osłabić =osłabić ~ASP:ipf
cał|-o-|kształt 9 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 703 to rob <kraść =okradać #all over
szpik 13 (bone) marrow
szczekać 16 to bark =zaszczekać
bastion 4 bastion, stronghold
roz-|kwit 9 bloom, heyday <rozkwitnąć ~NOM:zero
wyprzeć 153 to oust; (się) to deny, disown =wypierać
wy-|daj|-ny 5 efficient, productive <wydać ~ADJ:ny
pielęgn|-acja 1 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
kol|-ec 218 thorn, spike <kłuć
za-|budowa|-nie 3 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
bogacz 34 rich man <bogaty
za-|kręcić 55 to turn, to spin; to turn off (a tap) <kręcić =zakręcać #shut
paluszek 19 little finger; breadstick <palec
opętać 32 to possess (of a demon, an idea)
teleskop 4 telescope
słow|-ny 5 reliable, true to one’s word; verbal <słowo ~ADJ:ny
łykać 25 to gulp, swallow =łyknąć
z-|nie-|czul|-ić 44 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
dziedziniec 215 courtyard
archipelag 13 archipelago
wy-|czerp|-ywać 228 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
posesja 1 property (house and grounds)
trzeźwy 5 sober; clear-headed
ananas 155 pineapple
wir 27 whirl, whirlpool
pol|-sk|-ość 8 Polishness <polski ~SFX:osc
darz|-yć 286 to hold in (trust, affection); literally to gift with <dar #|(verb)
o-|dziedzicz|-yć 14 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 1 precision
ewolu|-ować 43 to evolve <ewolucja ~VRB:ować
nacja 1 nation
klap|-ka 2 small flap; flip-flop <klapa ~DIM:fn #flap|little
desperacja 1 desperation
pochłaniać 7 to absorb, engross; to swallow up =pochłonąć
gryz 67 bite (of food; informal) <gryźć
dzban 65 jug, pitcher
nie-|obecny 0 absent <obecny ~ADJ:neg
ohydny 5 hideous, disgusting
pod-|kreśl|-enie 3 underlining; emphasis <podkreślić ~NOM:vn
wy-|stroić 936 to dress up <stroić #out
bocian 67 stork
nie-|dobry 165 bad, not good <dobry ~ADJ:neg
step 4 steppe
śmiert|-eln|-ość 8 mortality, death rate <śmiertelny ~SFX:osc
kielich 168 goblet, chalice
syrop 4 syrup
uparty 111 stubborn
toksyna 6 toxin
heroina 6 heroin
dyskryminować 214 to discriminate against
akapit 9 paragraph
styczn|-ość 8 contact <stykać ~SFX:osc
nie-|przyjaciel 686 enemy <przyjaciel ~ADJ:neg
przy-|ląd|-ek 19 cape (of land) <ląd #close by|land|(noun)
rozstrzygać 7 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
roz-|przestrzen|-ić 91 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
świateł|-ko 54 (little) light <światło ~DIM:fn
pokład|-owy 0 on-board <pokład ~ADJ:owy
po-|modlić 747 (się) to pray <modlić =modlić ~ASP:pf
multimedia 309 multimedia
festyn 4 fête, open-air party
fałsz 64 falsehood
uciążliwy 38 burdensome, tiresome
łoś 409 elk, moose
doping 13 cheering; doping
na-|kręcać 36 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 15 grape <wino ~CMP:compound #wine||cluster
plastyka 22 visual arts
przy-|łapać 143 to catch (in the act) <łapać #on
nagradzać 7 to reward, give a prize to <nagrodzić =nagrodzić
kon|-ik 59 little horse, pony <koń ~DIM:m
da|-tek 24 donation, contribution <dać ~NOM:ek
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
win|-nica 23 vineyard <wino #|thing
form|-aln|-ość 8 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 66 to shock <szokować =szokować #done
prze-|różny 5 all kinds of <różny #very
numer|-ek 19 ticket with a number (in a queue) <numer ~DIM:m
baśń 495 fairy tale
segregacja 1 segregation; sorting
ws-|trząs|-nąć 195 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 3 disgust <obrzydzić ~NOM:vn
brat|-anek 70 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 266 to come to hate <nienawidzić =nienawidzić ~ASP:pf
wy-|strasz|-yć 197 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 17 determinant, measure <wyznaczyć ~SFX:nik
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 10 to forge, falsify <fałszować =fałszować #done
z-|nie-|czul|-enie 3 anaesthetic <znieczulić ~NOM:vn
poufny 5 confidential
plasować 147 (się) to rank, be placed
wz-|nies|-ienie 3 hill, rise <wznieść ~NOM:vn
nie-|uf|-n|-ość 8 distrust <nieufny ~SFX:osc
za-|dziwi|-ający 20 amazing <dziwić ~PART:acy #make|surprise
grusz|-ka 2 pear <grusza ~DIM:fn
biust 86 bust, breasts
ocet 695 vinegar
żebrać 988 to beg
prze-|dłużać 7 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf
sześćdziesiąt 216 sixty
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
jedn|-o-|roż|-ec 604 unicorn ~CMP:compound #one||horn
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 194 to cover (a distance), to go through =przebywać
kłopot|-liwy 38 awkward, troublesome <kłopot ~ADJ:liwy
osob|-ist|-ość 8 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 3 repetition <powtórzyć ~NOM:vn
laguna 6 lagoon
obrączka 2 wedding ring
intens|-ywn|-ość 8 intensity <intensywny ~SFX:osc
o-|szal|-eć 139 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować
wymrzeć 270 to die out =wymierać
krzyż|-yk 17 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
poniżać 7 to humiliate =poniżyć
skan 4 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
rzeź|-b|-ić 802 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
ob-|ciążać 7 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 105 to watch for a while <oglądać #a while
dziewięć|-dziesiąt|-y 60 ninetieth <dziewięćdziesiąt
przezięb|-ienie 3 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 72 catch, prey; loot <zdobyć
ściema 6 hoax, a load of rubbish (slang)
ss|-ak 59 mammal <ssać #|thing
kajak 17 kayak
gad|-ka 2 talk, chat (informal) <gadać ~NOM:ek
chłop|-czyk 169 little boy <chłopiec ~DIM:m #boy|little
o-|sądz|-ać 7 to judge <sądzić =osądzić #(faded)|judge|(verb)
werdykt 9 verdict
za-|czerpnąć 85 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
funkcjon|-alny 0 functional <funkcja ~INTL:alny
czternaście 162 fourteen
po-|sypać 143 to sprinkle <sypać =posypywać #all over
paraf|-ianin 170 parishioner <parafia #|one who
rebelia 1 rebellion
zwierz|-ąt|-ko 54 little animal <zwierzę ~DIM:fn
siedemnaście 162 seventeen
western 4 western (the film)
wapń 109 calcium
cyn|-izm 4 cynicism <cyniczny ~INTL:ista
roz-|baw|-ić 42 to amuse, make laugh <bawić =rozbawiać #starting
poc|-ić 734 (się) to sweat <pot =spocić #|(verb)
lajk 349 like (on social media)
sekret|-ny 5 secret <sekret ~ADJ:ny
ostatecz|-n|-ość 8 last resort; extreme <ostateczny ~SFX:osc #the last
lśnić 249 to gleam, sparkle
sączyć 116 to sip; (się) to ooze
ustaw|-o-|daw|-ca 41 legislator <ustawa ~CMP:compound #law||give
trzy|-na-|-st|-y 79 thirteenth <trzynaście
szminka 2 lipstick
u-|cisz|-yć 14 to silence, quieten <cisza =uciszać #make||(verb)
rozpraszać 7 to scatter, to disperse; to distract <rozproszyć =rozproszyć
dziwaczny 5 bizarre, odd <dziwny
szczot|-eczka 2 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 112 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 5 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 425 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 121 to achieve, accomplish <działać #done
s-|tłumić 42 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 14 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 42 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 199 to warm up <grzać =rozgrzewać #starting
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
śliw|-ka 2 plum <śliwa ~DIM:fn
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 38 gracious, kind <łaska
apka 2 app (informal) <aplikacja
siostrz|-eniec 220 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 190 bruise <siny #blue|thing
bezpodstawny 0 groundless <podstawa
u-|czu|-l|-ić 44 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
płat 327 slice, flake, lobe
tłok 17 crowd, crush; piston
nit|-ka 2 thread <nić ~DIM:fn
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 30 Grunwald (a village; the battle of 1410)
krąż|-enie 3 circulation <krążyć ~NOM:vn
prze-|skoczyć 106 to jump over; to skip <skoczyć =przeskakiwać #over
sarkastyczny 0 sarcastic
stoczyć 14 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 180 sticking plaster; slice
pał|-eczka 2 chopstick; drumstick; baton <pałka ~DIM:fn
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
ekstremista 39 extremist
nie-|aktu|-alny 0 out of date, no longer valid <aktualny ~ADJ:neg
ser|-nik 17 cheesecake <ser ~SFX:nik
wy-|gasnąć 480 to expire; to die out <gasnąć =wygasać #to the end
polarny 0 polar
do-|pływ 4 tributary; inflow, supply <dopłynąć ~NOM:zero
zasłonić 317 to cover, to block (a view) =zasłaniać
filharmonia 1 philharmonic, concert hall
proza 240 prose
chód 71 gait; walk; working order (na chodzie) <chodzić
stanowczy 20 firm, decisive
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
soja 178 soya
podważyć 14 to prise up; to call into question =podważać
groza 240 horror, dread
s-|prost|-owa|-nie 3 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 119 to paralyse, to shock (electricity) =porażać
przydomek 328 nickname, byname
od-|kup|-ienie 3 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
jednakowy 0 identical, the same
powikłanie 3 complication
mocz|-yć 286 to wet, soak <mokry =zmoczyć ~VRB:ić
za-|chwyc|-ony 46 delighted, thrilled <zachwycić ~PART:ny
za-|opiek|-ować 234 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
wy-|ciec 246 to leak out <ciec =wyciekać #out
kucyk 190 ponytail; pony
krab 67 crab
łabędź 304 swan
patyk 17 stick, twig
błyskaw|-ica 23 flash of lightning <błyskać #|thing
molo 365 pier
chwast 86 weed
siwy 0 grey (of hair)
miesza|-nina 6 mixture <mieszać #|(noun)
refren 4 chorus, refrain
u-|zależ|-n|-iać 16 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|śmiać 269 (się) to have a laugh <śmiać #a while
za-|pełn|-ić 37 to fill up <pełny =zapełniać ~VRB:ić #full
cement 9 cement
sekretariat 9 secretary’s office <sekretarz
po-|tocz|-ny 5 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
za-|szczepić 42 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
od-|twarz|-acz 57 player (for music or films) <odtwarzać ~SFX:tool
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 49 shipping, navigation <żeglować
sierść 8 fur, coat (of an animal)
dolegliwość 8 ailment, complaint <dolegać
do-|radzać 81 to advise <doradzić =doradzić ~ASP:ipf
zięć 471 son-in-law
granicz|-yć 291 to border (on: z) <granica #|(verb)
koordynować 12 to coordinate
chomik 59 hamster
mów|-ca 41 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrować 66 to frustrate <frustrować =frustrować ~ASP:pf
dramaturg 181 playwright <dramat
po-|z-|bywać 260 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 3 humiliation <upokorzyć ~NOM:vn
kałuża 23 puddle
za-|strasz|-yć 14 to intimidate <straszyć =zastraszać #for keeps
kapać 397 to drip
wy-|mar|-ły 48 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
skorpion 67 scorpion
kurs|-ować 43 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 3 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 89 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 90 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 52 previous, prior <przed #(faded)|before|(adjective)
psychiatria 1 psychiatry
czek 13 cheque
wrog|-ość 8 hostility <wrogi ~SFX:osc
cyniczny 0 cynical
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 7 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 3 exhaustion <wyczerpać ~NOM:vn
przerastać 108 to outgrow; to be too much (for somebody) <rosnąć =przerosnąć
spójn|-ość 8 coherence, cohesion <spójny ~SFX:osc
rodzynka 2 raisin
spiąć 830 to pin or clip together =spinać
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 49 gown, toga
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
aprobata 21 approval
pandemia 1 pandemic
zrzec 980 (się) to renounce, give up =zrzekać
o-|gol|-ić 702 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 446 vice-chairman <przewodniczący #vice|chairman
poet|-ka 2 poet (a woman) <poeta ~SFX:fem
integralny 0 integral
zakon|-nik 18 monk <zakon ~SFX:nik
eksplodować 147 to explode
szal|-ik 17 scarf <szal ~DIM:m
czar|-ownik 18 wizard, sorcerer <czar ~SFX:nik
strych 73 attic, loft
wyluzować 10 to chill out (informal)
klamka 2 door handle
kasować 82 to validate (a ticket); to delete =skasować
podleg|-ły 48 subordinate <podlegać #|…-ed
odchylić 44 to tilt back; (się) to deviate =odchylać
klapek 19 flip-flop, slider
bank|-o-|mat 9 cash machine, ATM <bank ~CMP:compound #||machine
wy-|łącz|-n|-ość 8 exclusive rights, exclusivity <wyłączny ~SFX:osc
eksperyment|-ować 125 to experiment <eksperyment ~VRB:ować
bełkot 9 gibberish
klif 4 cliff
pchnąć 85 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
nie-|pełny 0 incomplete <pełny ~ADJ:neg
od-|izolować 10 to isolate <izolować =izolować #away
nieprzewidywalny 0 unpredictable <przewidywać
umknąć 99 to escape, slip away =umykać
wrzeszczeć 135 to yell, scream =wrzasnąć
jednoczyć 116 to unite, to unify =zjednoczyć
zwierz 241 beast, wild animal; game
do-|rwać 288 to get hold of, get one’s hands on (informal) <rwać #as far as
s-|kusić 424 to tempt <kusić =kusić ~ASP:pf
astma 6 asthma
wrzeć 916 to boil; to seethe
nie-|moralny 0 immoral <moralny ~ADJ:neg
za-|ładować 10 to load <ładować =ładować #full
od-|puszczać 25 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 324 damp, moisture
dręczyć 75 to torment, haunt
za-|licz|-enie 3 pass, credit (at university) <zaliczyć ~NOM:vn
po-|słusz|-ny 5 obedient <słuchać ~ADJ:ny #after|listen
meteoryt 9 meteorite
radi|-o-|wóz 193 police car <radio ~CMP:compound #radio||vehicle
majonez 4 mayonnaise
u-|dogodn|-ienie 3 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 186 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
pryszcz 57 spot, pimple
wodór 83 hydrogen <woda
wdech 73 breath in <oddech
cylinder 180 cylinder; top hat
namiętn|-ość 8 passion <namiętny ~SFX:osc
szopa 6 shed
od-|lot 9 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 16 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
ws-|trząsać 7 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
eksponat 9 exhibit
kurtyna 6 curtain (in a theatre)
anatomia 1 anatomy
po-|być 430 to be, to stay (for a while) <być #a while
zrzeszenie 3 association
skreślić 44 to cross out =skreślać
u-|stanawiać 7 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 3 delusion
dat|-ować 122 to date (from a time) <data ~VRB:ować
wachlarz 57 fan (held in the hand); range
Słowak 18 a Slovak
na-|dążać 25 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
barbarzyńca 41 barbarian
rekreacja 1 recreation
pod-|opiecz|-ny 313 person in one’s care <opieka ~ADJ:ny
latarka 2 torch, flashlight
najeźdźca 41 invader
z-|równ|-ać 32 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
tost 872 toast, toasted sandwich
niewyobrażalny 0 unimaginable <wyobrażać
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 60 sixtieth <sześćdziesiąt
sejf 4 safe
idiot|-yzm 4 idiocy <idiota ~INTL:ista
kleszcz 159 tick (the insect)
wy-|promować 10 to promote <promować =promować ~ASP:pf
nowela 78 short story
nieudacznik 18 loser, failure (a person) <udać
szop 67 raccoon
wesel|-ny 0 wedding <wesele ~ADJ:ny
wiedźma 6 witch
adoracja 1 adoration
na-|bór 83 recruitment, intake <nabrać ~NOM:zero
pszenica 23 wheat
gałka 2 knob; scoop (of ice cream)
w-|leźć 478 to climb in, get in (informal) <leźć =włazić #in
pod-|po-|wiedzieć 736 to prompt, to suggest <powiedzieć =podpowiadać #secretly
koniunktura 26 economic situation, boom
zadowalać 16 to satisfy, to please <zadowolić =zadowolić
łagodz|-ić 140 to soothe, ease <łagodny =złagodzić ~VRB:ić
magnes 4 magnet
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
s-|paraliżować 10 to paralyse <paraliżować =paraliżować #done
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
modyfikować 12 to modify =zmodyfikować
antyczny 0 ancient; antique
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 248 clear chicken soup
skorupa 6 shell, crust
sen|-ny 5 sleepy <sen ~ADJ:ny
za-|tonąć 154 to sink, to go down <tonąć =tonąć #(faded)
baseball 346 baseball
wyzysk 13 exploitation <zysk
trzysta 364 three hundred
kinematografia 1 cinema, film-making
zakaźny 0 infectious
dyskretny 5 discreet
wysuwać 7 to pull out; to put forward =wysunąć
wybacz|-enie 3 forgiveness <wybaczyć ~NOM:vn
obuwie 69 footwear
s-|pód|-nicz|-ka 2 (short) skirt <spódnica ~DIM:fn
po-|ćwiczyć 89 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
tłumacz|-ka 2 translator, interpreter (woman) <tłumacz ~SFX:fem
przy-|zwyczajać 51 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf
zwinąć 97 to roll up; to pinch, steal (informal) =zwijać
perfekcja 1 perfection
ob-|służ|-yć 14 to serve (customers) <służyć =obsługiwać #all around
prze-|tworzyć 198 to process, to convert <tworzyć =przetwarzać #over again
teść 471 father-in-law
parapet 9 windowsill
grunt|-owny 5 thorough <grunt ~ADJ:ny
jen 67 yen
plansza 23 board (for a game); chart
barier|-ka 2 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wibracja 1 vibration
czel|-n|-ość 8 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
reggae 47 reggae
pal|-acz 34 smoker <palić ~SFX:agent
wyłaniać 7 to select; (się) to emerge =wyłonić
s-|późniać 16 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 3 distinction <rozróżnić ~NOM:vn
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
prze-|kroić 776 to cut through, to cut in two <kroić #through
pochylić 44 to bend, tilt; (się) to bend down, lean =pochylać
edukować 12 to educate
waza 6 vase; soup tureen
pędzel 191 paintbrush
śpiączka 2 coma <spać
rozbieżn|-ość 8 discrepancy <rozbieżny ~SFX:osc
profesja 1 profession
dogodny 5 convenient, suitable
krzyż|-ówka 2 crossword; crossroads; cross (between breeds) <krzyż #cross
kłoda 102 log
król|-icz|-ek 113 bunny, little rabbit <królik ~DIM:m
obfity 111 abundant, plentiful
archeolog 344 archaeologist
dmuchać 7 to blow =dmuchnąć
życz|-liwy 38 kind, well-meaning <życzyć ~ADJ:liwy
krocz|-yć 116 to stride <krok #|(verb)
premedytacja 1 premeditation
golf|-owy 0 golf <golf ~ADJ:owy
kieszon|-k|-owy 0 pocket (as in pocket money) <kieszonka ~ADJ:owy
za-|urocz|-yć 14 to enchant, charm <urok #for keeps|charm|(verb)
skromn|-ość 8 modesty <skromny ~SFX:osc
pomp|-ka 2 (bicycle) pump; press-up <pompa ~DIM:fn
z-|nie-|chęc|-ać 16 to discourage; (się) to lose heart <chęć =zniechęcić #make|not|willingness|(verb)
wdzięk 13 charm, grace
wy-|odrębn|-ić 37 to separate out, distinguish <odrębny ~VRB:ić #out
tarcz|-yca 23 thyroid <tarcza #shield|thing
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
komplikować 103 to complicate =skomplikować
głaz 4 boulder
śmietan|-ka 2 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
curry 47 curry
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
trzon 4 shaft; core
wielbłąd 299 camel
demonstrować 12 to demonstrate =zademonstrować
boż|-o-|narodzeni|-owy 0 Christmas ~CMP:compound #God’s||birth
sofa 6 sofa, couch
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
ingerować 43 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
kolekcjon|-er 31 collector <kolekcja #|one who
weryfikować 12 to verify =zweryfikować
życz|-liw|-ość 8 kindness, goodwill <życzliwy ~SFX:osc
genet|-yka 22 genetics <gen ~INTL:yka
ofiar|-ny 5 self-sacrificing; sacrificial <ofiara ~ADJ:ny
rozkosz 72 delight, bliss
peruka 22 wig
obe-|rwać 288 to tear off; to get hit (informal) <rwać =obrywać #(faded)
politolog 181 political scientist
swędzieć 845 to itch
hacz|-yk 17 (small) hook; catch, snag <hak ~DIM:m
funkcjon|-aln|-ość 8 functionality <funkcjonalny ~SFX:osc
transmitować 12 to broadcast, to transmit
łaźnia 35 public baths
kajdanki 126 handcuffs
filiżanka 2 cup (for tea, coffee)
wypierać 7 to oust; (się) to deny, disown =wyprzeć
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny
widły 900 pitchfork
leń 648 lazy person
graffiti 47 graffiti
stówa 6 a hundred (informal), a hundred-zloty note <sto
farmaceuta 100 pharmacist
żył|-ka 2 fishing line; small vein <żyła ~DIM:fn
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
orędzie 69 address (to the nation), message
nie-|od-|po-|wiedz|-ialny 0 irresponsible <odpowiedzialny ~ADJ:neg
stromy 0 steep
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
konkurenc|-yjn|-ość 8 competitiveness <konkurencyjny ~SFX:osc
szczotka 2 brush
bez-|sil|-ny 5 powerless, helpless <siła ~ADJ:ny
kwadrans 643 quarter of an hour
ob-|jaśn|-ić 37 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
drzem|-ka 2 nap <drzemać ~NOM:ek
wiśnia 35 (sour) cherry, cherry tree
broszura 26 brochure
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 7 to deprive (of something) <pozbawić =pozbawić
kreda 33 chalk
przygnębiać 108 to depress =przygnębić
klasyfikować 12 to classify =sklasyfikować
zaległy 48 overdue
konstruować 82 to construct =skonstruować
ze-|mścić 966 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 108 to astonish =zdumieć
wy-|ginię|-cie 29 extinction <wyginąć ~NOM:vn
sęk 17 knot (in wood); snag
aromat 9 aroma
gromada 33 group, bunch
stykać 16 (się) to touch, be in contact =zetknąć
łosoś 409 salmon
przed-|ostatni 52 last but one <ostatni #before|last
papuga 49 parrot
u-|doskonal|-ić 44 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 68 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 483 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
zdumieć 962 to astonish =zdumiewać
zoologiczny 0 zoological
astronom 53 astronomer
dobr|-o-|czyn|-ny 0 charitable; beneficial <czynić ~CMP:compound #good||do
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
gnić 581 to rot =zgnić
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 8 providence
rzeź|-b|-iarz 34 sculptor <rzeźba ~SFX:arz
wyjawić 42 to reveal, disclose =wyjawiać
lilia 1 lily
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
przeciw-|stawiać 7 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
wy-|sypać 143 to spill, to tip out <sypać =wysypywać #out
włócznia 35 spear
przyrodni 52 half-, step- (of a brother or sister)
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 38 terrible, dreadful <straszny ~ADJ:liwy
roz-|pal|-ić 44 to light (a fire) <palić =rozpalać #starting
wy-|równ|-ywać 68 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 15 fishing, fishery <ryba ~CMP:compound #fish||catch
kurort 9 holiday resort, spa
wyzwalać 7 to liberate, to free, to release <wyzwolić =wyzwolić
kołek 19 peg, stake
po-|lep|-sz|-enie 3 improvement <polepszyć ~NOM:vn
pożyczać 7 to lend; to borrow (from: od) <pożyczyć =pożyczyć
archidiecezja 1 archdiocese <diecezja
za-|wstydz|-ić 50 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
konsorcjum 56 consortium
zbroj|-enie 3 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
na-|wróc|-enie 3 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 3 condition, conditioning <uwarunkować ~NOM:vn
brzydzić 280 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|cielać 7 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf
roz-|luź|-n|-ić 37 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
ekspedycja 1 expedition
gąbka 2 sponge
judo 47 judo
kilkoro 244 a few (children, or a mixed group) <kilka
tsunami 47 tsunami
kołdra 341 duvet, quilt
prze-|mieśc|-ić 74 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 184 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 3 deviation <odchylić ~NOM:vn
kłódka 2 padlock
obfitować 157 to abound (in: w) <obfity
s-|kracać 7 to shorten, to cut short <skrócić =skrócić ~ASP:ipf
nawiedzony 46 haunted; nuts (informal)
w-|ręczać 7 to hand over, to present <wręczyć =wręczyć ~ASP:ipf
puder 396 powder (for the face, the skin)
starczać 28 to be enough, to last <starczyć =starczyć
topór 472 axe
trampek 113 canvas shoe, trainer
na-|bywać 7 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
termin|-arz 57 schedule, diary <termin #date|thing for
zaludnić 37 to populate =zaludniać
jaj|-ecz|-nica 23 scrambled eggs <jajko #||thing
u-|tonąć 154 to drown <tonąć =tonąć #(faded)
o-|grzać 199 to warm, to heat <grzać =ogrzewać
piętno 15 stigma, brand
wy-|twór 83 product, creation <tworzyć ~NOM:zero
nonsens 4 nonsense <sens
plener 27 open air, outdoor location
dżentelmen 63 gentleman
dwukrotny 0 double, twofold
forsa 6 cash, dough (informal)
chłód 71 chill, coolness
furia 1 fury, rage
za-|ręcz|-yny 94 engagement (to be married) <zaręczyć #||(noun)
gniazd|-ko 54 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 49 synagogue
o-|kłam|-ywać 128 to lie to somebody <okłamać =okłamać ~ASP:ipf
opresja 1 a tight spot; oppression
astronomia 1 astronomy
tar|-cie 29 friction <trzeć ~NOM:vn
po-|żał|-ować 76 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 21 lettuce
zdeterminowany 0 determined
godzin|-ka 2 an hour (said lightly) <godzina ~DIM:fn
solidarny 5 loyal to each other, showing solidarity
nie-|mały 48 considerable, no small <mały ~ADJ:neg
krawiec 118 tailor
pod-|grzewać 7 to heat up <podgrzać =podgrzać ~ASP:ipf
przy-|śpieszyć 14 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
świetn|-ość 8 splendour <świetny ~SFX:osc
wy-|miot|-ować 103 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
zapiąć 225 to fasten, do up =zapinać
pieczeń 123 roast, roast meat <piec
licencjat 9 bachelor’s degree
wy-|ładować 10 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
nakłonić 91 to persuade, induce =nakłaniać
wchłonąć 97 to absorb, soak up =wchłaniać
zetknąć 77 to bring together; (się) to come into contact =stykać
wy-|schnąć 933 to dry up, to get dry <schnąć =schnąć #out
kłaniać 25 (się) to bow; to greet =ukłonić
koszmar|-ny 5 nightmarish, ghastly <koszmar ~ADJ:ny
zważać 25 to pay heed (to: na)
spierać 260 (się) to argue
żądz|-a 23 lust, craving <żądać
banan|-owy 0 banana <banan ~ADJ:owy
piżama 6 pyjamas
nieszczęsny 146 wretched, unfortunate
otucha 133 comfort, encouragement
o-|pal|-ić 44 (się) to get a tan <palić =opalać #all over
mnogi 211 multiple; plural (liczba mnoga)
za-|spokajać 7 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf
podpowiedź 200 hint, prompt <powiedzieć
prze-|ścier|-adło 114 sheet (on a bed) ~SFX:tool #over|spread
sprząt|-aczka 2 cleaner (woman) <sprzątać #|woman
symfonia 1 symphony
s-|pustosz|-yć 14 to lay waste, devastate <pustoszyć =pustoszyć #done
prze-|szuka|-nie 3 search <przeszukać ~NOM:vn
piszczeć 135 to squeak, to squeal =pisnąć
sandał 805 sandal
mędrz|-ec 665 wise man, sage <mądry ~SFX:agent
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 3 annulment <unieważnić ~NOM:vn
zawinąć 97 to wrap up; to roll up (one’s sleeves) =zawijać
pielęgnować 12 to nurse, to tend
sauna 6 sauna
przeciw-|ciało 356 antibody <ciało
kpić 631 to mock =zakpić
wydłużać 7 to lengthen, extend =wydłużyć
wy-|śmiać 199 to make fun of, to ridicule <śmiać =wyśmiewać #out
gorycz 72 bitterness <gorzki
za-|prac|-ować 66 to earn, work for <pracować #in advance
owinąć 97 to wrap =owijać
przezroczysty 104 transparent, see-through
mol 141 moth
prze-|puścić 74 to let through; to miss (a chance) <puścić =przepuszczać #through
nafta 21 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 126 scissors <nożyce #knife|little
przy-|chyl|-ny 5 favourable, well-disposed <przychylić ~ADJ:alny
w-|kręcić 55 to screw in; (informal) to wind up <kręcić =wkręcać #in
przekon|-ujący 20 convincing <przekonywać ~PART:acy
wy-|mieszać 32 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 139 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
musztarda 33 mustard
balans 179 balance
drwa 555 firewood
reprodukcja 1 reproduction, print
weterynar|-ia 1 veterinary medicine <weterynarz #|(noun)
odroczyć 14 to postpone, adjourn =odraczać
pełn|-o-|let|-ni 52 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 14 to overcome <zwyciężyć =przezwyciężać #through
sanatorium 56 sanatorium
budyń 512 blancmange, custard-like pudding
przy-|kuć 120 to chain (to: do); to rivet (attention) <kuć =przykuwać #to
wilkołak 59 werewolf <wilk
po-|czyn|-ić 91 to make (progress, arrangements) <czynić #done
tłuc 869 to break, to smash (glass); to pound =stłuc
zastraszać 7 to intimidate =zastraszyć
buł|-eczka 2 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 8 antiquity <starożytny ~SFX:osc
notat|-nik 17 notebook <notatka ~SFX:nik #note
kelner|-ka 2 waitress <kelner ~SFX:fem
obserwatorium 56 observatory
po-|marzyć 89 to dream for a while <marzyć #a while
pogod|-ny 5 fine, sunny; cheerful <pogoda ~ADJ:ny
komponować 12 to compose =skomponować
cyfryzacja 1 digitisation <cyfra
wy-|syp|-ka 2 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
de-|nerw|-ujący 20 annoying <denerwować ~PART:acy
szeptać 853 to whisper =szepnąć
za-|żal|-enie 3 complaint <żalić #(faded)|complain|…-ing
mania 1 mania
baran|-ek 113 lamb <baran ~DIM:m
mikroskop 4 microscope
wzbogacać 7 to enrich; (się) to get rich =wzbogacić
fach|-owy 0 professional, expert <fach ~ADJ:owy
przygnębi|-ający 20 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
pestka 2 pip, stone (of a fruit)
szorstki 11 rough, coarse
bandaż 493 bandage
spinać 7 to pin or clip together =spiąć
atrament 9 ink
bujać 7 to rock, to swing; to tell stories, to fib =pobujać
nie-|by|-wa|-ły 48 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 7 to dissolve; to let down (one’s hair) =rozpuścić
szept 9 whisper
od-|wiecz|-ny 5 age-old, eternal <wiek ~ADJ:ny #since|age
potwor|-ny 5 monstrous, horrible <potwór ~ADJ:ny
spuszczać 36 to lower; to let out; to flush =spuścić
na-|chyl|-ić 44 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
murawa 6 lawn, turf, pitch
bezczeln|-ość 8 cheek, impudence <bezczelny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
fasol|-ka 2 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 99 to reach <sięgnąć =dosięgać #as far as
gaz|-ować 122 to carbonate (a drink); to gas <gaz ~VRB:ować
sierp 65 sickle
wydech 73 breath out; exhaust <oddech
wy-|nalaz|-ca 41 inventor <wynaleźć ~SFX:agent
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
ze-|pchnąć 85 to push off, push down <pchnąć =spychać #off
kapeć 610 slipper
szpinak 13 spinach
chat|-ka 2 little hut <chata ~DIM:fn
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 48 immature, unripe <dojrzały ~ADJ:neg
w-|patr|-ywać 228 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 14 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)
prze-|dawk|-ować 76 to overdose <dawka ~VRB:ować #too much|dose
zwijać 7 to roll up =zwinąć
bliźniacz|-ka 2 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 3 disability, impairment
furtka 2 gate, garden gate
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
u-|pokarzać 7 to humiliate <upokorzyć =upokorzyć ~ASP:ipf
gwint 9 thread (of a screw)
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
po-|rozumiewać 25 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
wegański 11 vegan
przełącz|-nik 17 switch <przełączać ~SFX:nik
mech 664 moss
prost|-o-|kąt 144 rectangle <kąt ~CMP:compound #straight||angle
para|sol|-ka 2 umbrella <parasol ~DIM:fn
jabłoń 123 apple tree
po-|pchnąć 85 to push, give a push <pchnąć =popychać #a little
śpieszyć 291 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
jedwab 605 silk
pogrążać 25 to plunge (into: w) =pogrążyć
za-|pragnąć 99 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
anegdota 21 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 3 explanation <objaśnić ~NOM:vn #make|clear
zwisać 16 to hang down, dangle
upierać 25 (się) to insist (on: przy) =uprzeć
manuskrypt 9 manuscript
opalać 7 (się) to sunbathe =opalić
wieśn|-iak 18 villager, peasant; yokel <wieś ~SFX:agent
zbyt|-ni 52 excessive <zbyt #|(adjective)
jaszczurka 2 lizard
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
wy-|ros|-tek 19 appendix; teenage boy <wyrosnąć ~NOM:ek
o-|truć 120 to poison <truć =truć ~ASP:pf
za-|sypać 143 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
miliard|-er 31 billionaire <miliard #|one who
gips 4 plaster (cast)
z-|wlekać 260 to put off, to delay (with: z) <wlec #(faded)
po-|chwal|-ać 110 to approve of <chwalić #(faded)|praise|(verb)
zaprzeć 153 to brace; (się) to deny; to dig one’s heels in =zapierać
wy-|równa|-nie 3 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 24 abundance, comfort <dostać ~NOM:ek #enough|stand
wy-|czerp|-ujący 20 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 15 espionage <szpieg ~SFX:stwo
satysfakcjon|-ować 157 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
trąba 6 trumpet; trunk (of an elephant)
panik|-ować 134 to panic <panika =spanikować ~VRB:ować
za-|pał|-ka 2 match (to light a fire) <zapalić ~NOM:ek #starting|burn
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
pizzer|-ia 1 pizzeria <pizza #|(noun)
ojczym 63 stepfather <ojciec
galaret|-ka 2 jelly <galareta ~DIM:fn
barszcz 84 beetroot soup, borscht
doić 548 to milk =wydoić
pływ|-ak 18 swimmer <pływać ~SFX:agent
safari 47 safari
kołnierz 57 collar
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
prze-|pysz|-ny 5 delicious <pyszny #very
brunetka 2 brunette
wieprz 159 hog
chaot|-yczny 5 chaotic <chaos ~INTL:yczny
osłaniać 7 to shield <osłonić =osłonić
wy-|walać 25 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
trzy|let|-ni 52 three-year-old, three-year <lato ~CMP:number #three|year
prezydium 56 presidium
sceptyczny 0 sceptical
roze-|rwać 127 to tear apart; (się) to have some fun <rwać =rozrywać #apart
przynęta 21 bait
sarna 807 roe deer
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
s-|pust 86 trigger <spuścić ~NOM:zero
wchłaniać 7 to absorb, soak up =wchłonąć
czuj|-n|-ość 8 vigilance <czujny ~SFX:osc
potknąć 77 (się) to stumble, to trip (over: o) =potykać
pier|-nik 17 gingerbread <pieprz #pepper|thing
pociecha 133 comfort, joy; kid (informal)
zgrabny 5 shapely; deft
napotykać 254 to come across, encounter =napotkać
ileż 602 how much, how many (with feeling)
rój 98 swarm
u-|szczęśliw|-ić 42 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
od-|wieźć 263 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 567 jeans
za-|ręcz|-yć 14 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
roz-|bro|-ić 152 to disarm; to defuse <broń =rozbrajać #un-||(verb)
wy-|palać 36 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 480 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 96 foot (of a mountain) <noga #under|foot
wełna 6 wool
czar|-ować 43 to cast spells, to charm <czar =oczarować ~VRB:ować
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
konsekwentny 5 consistent
zaczepić 42 to hook, catch (on); to accost =zaczepiać
inwalidz|-ki 11 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
ryk 13 roar
powiew 4 breath of wind <wiać
rzecz|-nicz|-ka 2 spokeswoman <rzecznik ~SFX:fem #speech||female
wskrzesić 93 to bring back to life =wskrzeszać
na-|pełn|-ić 37 to fill <pełny =napełniać ~VRB:ić #full
milimetr 61 millimetre <metr
o-|skarż|-yciel 117 prosecutor, accuser <oskarżyć ~SFX:agent
dąć 542 to blow hard
cygaro 209 cigar
błękit 9 sky blue
od-|kręcić 55 to unscrew; to turn on (a tap) <kręcić =odkręcać #un-
narciarstwo 15 skiing
ze-|mdl|-eć 139 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
prze-|rosnąć 445 to outgrow; to be too much (for somebody) <rosnąć =przerastać #over
ser|-ek 19 soft cheese <ser ~DIM:m
o-|parz|-yć 14 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
sułtan 63 sultan
wymykać 16 (się) to slip out =wymknąć
cielesny 146 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
wierzba 6 willow
taryfa 6 tariff; (informal) taxi
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
radować 103 to gladden; (się) to rejoice <radość =uradować
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
marmur 27 marble
przełknąć 77 to swallow =przełykać
porcelana 6 porcelain, china
z-|jawiać 88 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
pikantny 5 spicy, hot
od-|suwać 36 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
brzytwa 281 (cut-throat) razor
gwizd|-ek 19 whistle <gwizdać ~NOM:ek
straż|-a|-cki 11 fire brigade, fireman’s <strażak ~ADJ:ski
kieszonkowe 361 pocket money <kieszonka
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 27 bazaar, market
tofu 47 tofu
kuchen|-ka 2 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|płakać 948 to burst into tears <płakać #starting
ketchup 4 ketchup
krwinka 2 blood cell <krew
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 25 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 21 mint
siedem|-dziesiąt|-y 60 seventieth <siedemdziesiąt
pulpit 9 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
pięćset 295 five hundred
doświadcz|-alny 0 experimental <doświadczyć ~INTL:alny
anonim 4 anonymous letter
zatkać 32 to block, plug =zatykać
grosz|-ek 24 peas; polka dot <groch ~DIM:m
rujn|-ować 43 to ruin <ruina =zrujnować ~VRB:ować
na-|karmić 42 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 167 peach
do-|dzwonić 247 (się) to get through (on the phone) <dzwonić #as far as
flak 17 gut; (plural) tripe
za-|marz|-nąć 229 to freeze (over) <marznąć =zamarzać #over
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
Ryga 49 Riga
za-|pach|-owy 0 scented <zapach ~ADJ:owy
karnacja 1 complexion
maniera 26 mannerism; (maniery) manners
kopyto 132 hoof
nawiedzać 7 to haunt; to strike (of a disaster) =nawiedzić
huśtaw|-ka 2 swing <huśtać ~NOM:ek
s-|pragni|-ony 46 thirsty <pragnąć ~PART:ny #done|desire
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
aroganc|-ki 11 arrogant <arogancja ~ADJ:ski
ciekły 48 liquid
na-|brzeż|-e 96 quay, waterfront <brzeg ~NPFX:place #on|shore
wy-|lat|-ywać 187 to fly out, take off <latać =wylecieć ~ASP:ipf #out
odżywczy 20 nutritional
jęczeć 135 to moan, groan =jęknąć
za-|wieszać 7 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
radioaktywny 0 radioactive
wy-|prać 929 to wash (clothes) <prać =prać ~ASP:pf
ogólnoświatowy 0 worldwide, global <światowy
mop 155 mop
runąć 154 to collapse, come crashing down
oczywist|-ość 8 something obvious <oczywisty ~SFX:osc
meldować 103 to report; to register (an address) =zameldować
furgonetka 2 van
rzeź|-nik 18 butcher <rzeź ~SFX:nik
łyżwa 281 ice skate
zodiak 13 zodiac
mag|-ik 18 magician <magia #|one who
z-|wątpić 176 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 93 to put out, to switch off (a light) <gasić =gasić #done
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
drapać 371 to scratch =podrapać
wywiesić 93 to hang out, put up (a notice) =wywieszać
przystojn|-iak 18 good-looking man (informal) <przystojny ~SFX:agent
wy-|susz|-yć 14 to dry <suszyć =suszyć ~ASP:pf
len 647 flax; linen
przy-|należeć 135 to belong, to be a member (of: do) <należeć
pył|-ek 24 pollen; speck of dust <pył ~DIM:m
ultimatum 56 ultimatum
przyjaciel|-ski 11 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
strzel|-ba 6 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
s-|kry|-ty 111 secretive <skryć ~PART:ny
o-|parz|-enie 3 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 109 comb
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
dolec 367 buck, dollar (informal) <dolar
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
hydraulik 18 plumber
wotum 56 vote (of confidence)
gasnąć 572 to go out (of a light, a fire), to fade =zgasnąć
flet 9 flute
za-|licz|-ka 2 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 216 seventy
eksploatować 12 to exploit, to run (machines)
za-|gadać 121 to start talking to, chat up; (się) to lose oneself in conversation <gadać #starting
braknąć 508 to be lacking, to run out =zabraknąć
lśni|-ący 20 gleaming, shiny <lśnić ~PART:acy
tajemny 5 secret, arcane
osiemdziesiąt 216 eighty
s-|fotograf|-ować 10 to photograph <fotografować =fotografować #done
przy-|wozić 335 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 34 carpenter, joiner <stół ~SFX:arz
dokuczać 550 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
kompas 4 compass
wrzód 71 ulcer, abscess
przepuszczać 7 to let through; to miss (a chance) =przepuścić
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
przy-|smak 13 delicacy, favourite food <smak
prze-|minąć 164 to pass, be over <minąć =przemijać #through
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
u-|przedzać 138 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf
bracisz|-ek 70 little brother <brat ~DIM:m
wstyd|-liwy 38 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
po-|kaź|-ny 5 sizeable <pokazać ~ADJ:alny
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
rog|-al 789 croissant, crescent roll <róg #|(noun)
zwierciadło 114 mirror (literary)
farb|-ować 122 to dye <farba =ufarbować ~VRB:ować
od-|stawać 700 to stick out; to differ from the rest <stać #off
dobytek 24 belongings, worldly goods
nie-|log|-iczny 0 illogical <logiczny ~ADJ:neg
tost|-er 61 toaster <tost #|thing that
opęt|-any 0 possessed <opętać ~PART:ny
wiercić 189 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
przekładnia 35 gear, transmission
miel|-ony 46 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 82 to fund; to treat (someone to) =ufundować
prze-|prac|-ować 10 to work (for a time); to work through; (się) to overwork <pracować #through
mewa 6 seagull
hulaj|nog|-a 219 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
hebrajski 11 Hebrew
błądz|-ić 202 to wander, go astray; to err <błąd =zabłądzić #|(verb)
żubr 130 bison (European)
odsłaniać 7 to uncover, to reveal, to unveil <odsłonić =odsłonić
zdychać 80 to die, be dying (of an animal) =zdechnąć
ze-|stres|-ować 66 to stress somebody out; (się) to get stressed <stresować =stresować #done
raż|-ący 20 glaring, blatant <razić ~PART:acy
od-|nawiać 7 to renew, to renovate <odnowić =odnowić ~ASP:ipf
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
świerk 13 spruce
przy-|łączać 36 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf
ogrod|-ni|-ctwo 15 gardening, horticulture <ogrodnik ~SFX:stwo
wór 472 sack
miot|-ła 258 broom <mieść #sweep|thing for
nurek 70 diver
bochenek 19 loaf
lokum 654 place to live (informal)
wy-|po-|czą|-ć 928 to have a good rest =wypoczywać #to the end|(faded)|rest
kuch|-ar|-ski 11 cookery <kucharz ~ADJ:ski
po-|kręcić 55 to turn, twist; to shake (one’s head) <kręcić =kręcić #a little
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
wielbić 903 to adore, to worship
zniewaga 49 insult
za-|twierdzać 7 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 277 Rus (the old East Slavic lands)
słab|-nąć 303 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
suwerenny 0 sovereign
liceal|-ista 39 secondary-school pupil <liceum #secondary school
nożyce 173 shears, large scissors <nóż
lot|-nik 18 airman <lot ~SFX:nik
zainfekować 10 to infect
ubikacja 1 toilet
od-|notow|-ywać 697 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 8 passivity <bierny ~SFX:osc
trzy|-dziest|-ka 2 (number) thirty; thirtieth birthday <trzydzieści #||thing
bliźni|-acz|-y 20 twin <bliźniak
wspiąć 917 (się) to climb up =wspinać
teka 22 briefcase, portfolio
pieczarka 2 button mushroom
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
mdłości 415 nausea
cwany 533 crafty, sly (informal)
błazen 505 clown, fool
za-|imponować 76 to impress <imponować =imponować ~ASP:pf
inwalida 603 disabled person
przymocować 10 to fix, fasten (to: do)
s-|poc|-ić 268 (się) to get sweaty <pocić =pocić #done
s-|kurczyć 14 to shrink something; (się) to shrink <kurczyć =kurczyć #done
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 153 to wipe, to dry <trzeć =wycierać #off
usprawn|-ienie 3 improvement (making something work better) <usprawnić ~NOM:vn
groch 73 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
żółt|-ko 54 (egg) yolk <żółty #|thing
śwież|-ość 8 freshness <świeży ~SFX:osc
figa 49 fig
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 7 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
po-|parz|-yć 14 to burn, scald <parzyć =parzyć #done
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 11 swimming <pływak ~ADJ:ski
charyzmatyczny 0 charismatic
locha 133 sow
zenit 9 zenith
płaz 67 amphibian
manifest|-ować 43 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
meld|-unek 24 report; registration (of address) <meldować ~NOM:ek
pępek 19 navel, belly button
żyrafa 6 giraffe
spocząć 833 to rest, to sit down =spoczywać
pozorny 0 apparent, seeming
kos|-ić 213 to mow <kosa =skosić #|(verb)
po-|żreć 765 to devour <żreć =pożerać #to the end
drążyć 75 to hollow out; to keep probing =wydrążyć
przyrządzać 36 to prepare, make (food) =przyrządzić
karaluch 212 cockroach
sanie 806 sleigh, sledge
botaniczny 0 botanical
arbuz 65 watermelon
na-|śmiewać 260 (się) to make fun (of: z) <śmiać #(faded)
tulipan 156 tulip
po-|żegn|-alny 0 farewell <pożegnać ~INTL:alny
szczypta 21 a pinch (of salt)
wymazać 925 to erase, rub out =wymazywać
rod|-owy 0 family, ancestral <ród ~ADJ:owy
kasj|-er 31 cashier <kasa #|one who
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
goić 383 (się) to heal =zagoić
mężatka 2 married woman <mąż
słoma 6 straw
pił|-eczka 2 little ball <piłka ~DIM:fn
głaskać 576 to stroke, pat =pogłaskać
rwać 798 to tear, to pluck =porwać
awokado 47 avocado
rugby 47 rugby
za-|apel|-ować 940 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
wy-|cier|-aczka 2 doormat; windscreen wiper <wycierać #off|rub|thing for
ukłon 4 bow (of the head or body); (in the plural) regards
szlaban 4 barrier; grounding (as a punishment)
wiesz|-ak 17 hanger, coat rack <wieszać #|thing
prze-|mijać 80 to pass, be fleeting <mijać =przeminąć #through
policj|-ant|-ka 2 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 60 eightieth <osiemdziesiąt
wz-|burz|-yć 14 to agitate, outrage <burzyć =wzburzać #up
s-|tęp|-ić 42 to blunt <tępy ~VRB:ić #make
za-|chęc|-ający 20 encouraging, inviting <zachęcać ~PART:acy
po-|dążyć 106 to follow, to head (for) <dążyć =podążać #off|head for
szorty 87 shorts
rajstopy 94 tights
na-|trafić 681 to come across, to hit upon (na) <trafić =natrafiać #onto
na-|dążyć 89 to keep up (with: za) <dążyć =nadążać
za-|bawiać 16 to entertain <zabawić =zabawić ~ASP:ipf
w-|skak|-iwać 450 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
mgnienie 3 (w mgnieniu oka) in the blink of an eye
do-|równ|-ywać 187 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 2 (menstrual) period <miesiąc #month|thing
u-|rywać 36 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
piask|-ownica 23 sandpit <piasek #|thing
Helsinki 126 Helsinki
po-|jeździć 743 to ride or drive for a while <jeździć #a while
sygnaliz|-acja 1 signalling, signals; traffic lights <sygnalizować ~INTL:cja
o-|trzeć 153 to wipe away; to graze <trzeć =ocierać #away
emocjon|-ować 157 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
gośc|-in|-n|-ość 8 hospitality <gościnny ~SFX:osc
gołąb|-ek 113 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
ocierać 16 to wipe away; to graze =otrzeć
otyły 124 obese <tyć
pasjon|-ować 157 to fascinate; (się) to be passionate about <pasja ~VRB:ować
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
wtrącić 55 to throw in (a remark); (się) to interfere =wtrącać
wegetarianin 170 vegetarian
wędka 2 fishing rod
przyrządzić 50 to prepare, make (food) =przyrządzać
powierzchowny 5 superficial
ode-|tch|-nąć 77 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
brokuł 40 broccoli
archeologia 1 archaeology
we-|pchnąć 85 to push in, stuff in <pchnąć =wpychać #in
za-|sil|-ić 44 to power, to supply, to feed <siła =zasilać #make||(verb)
śliski 11 slippery
łudzić 202 to delude; (się) to have illusions
po-|ręcz|-yć 106 to vouch (for: za) <ręczyć =ręczyć #done
klaskać 620 to clap
po-|wierzać 7 to entrust <powierzyć =powierzyć ~ASP:ipf
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 42 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 62 pasture
za-|protest|-ować 90 to protest <protestować =protestować ~ASP:pf
skąpy 38 stingy; scanty
takt 9 tact; beat, bar (in music)
zwalać 25 to knock down; to put (the blame) on =zwalić
szkl|-arnia 35 greenhouse <szkło ~SFX:place
wy-|kręcić 55 to unscrew, take out; to wring (out) <kręcić =wykręcać #out
różdżka 2 wand
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 677 (się) to take revenge =zemścić
roz-|jaśn|-ić 37 to brighten, lighten <jasny =rozjaśniać ~VRB:ić #make
morela 1 apricot
do-|równ|-ać 105 to equal, to match up to <równy =dorównywać #up to||(verb)
mrugać 16 to blink, to wink =mrugnąć
kichać 51 to sneeze =kichnąć
za-|skarż|-yć 14 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
hojny 5 generous
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
zaczepiać 7 to hook, catch (on); to accost =zaczepić
siostrz|-enica 23 niece (a sister’s daughter) <siostra #sister|daughter of
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
aula 1 assembly hall
dziedziczny 0 hereditary
blondyn 63 blond man
rycz|-eć 135 to roar; to bawl <ryk #|(verb)
bufet 9 buffet, snack bar
obroża 163 (dog) collar
drwić 293 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 2 freezer <zamrażać ~SFX:tool
satysfakcjon|-ujący 20 satisfying <satysfakcjonować ~PART:acy
prze-|kręcić 55 to turn; to twist (words) <kręcić =przekręcać #past
prze-|giąć 225 to bend; to go too far (informal) <giąć =przeginać #too much
pośmiewisko 62 laughing stock <śmiać
czesne 361 tuition fee
imbir 27 ginger
drwal 117 woodcutter, lumberjack
wy-|kąp|-ać 319 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 20 striking <uderzać ~PART:acy
rachu|-ba 6 calculation, count <rachunek ~SFX:ba #count|(noun)
liz|-ak 17 lollipop <lizać #|thing
do-|piln|-ować 76 to see to it, to make sure (it gets done) <pilnować #done
pasywny 5 passive
pieter 390 fright (only in: mieć pietra, to be scared)
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
rozbój 98 robbery
u-|czu|-l|-enie 3 allergy <uczulić ~NOM:vn
po-|kłócić 268 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
mandarynka 2 mandarin, tangerine
zacisnąć 195 to tighten, clench =zaciskać
z-|bankrut|-ować 66 to go bankrupt <bankrutować =bankrutować #done
osobliwy 38 peculiar
tchórz|-yć 259 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
interpunkcja 1 punctuation
plam|-ić 394 to stain <plama =poplamić #|(verb)
posag 13 dowry
strugać 51 to whittle; to peel
srogi 466 severe, stern
dyrygent 45 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
meteor 27 meteor
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
odświeżać 226 to refresh, freshen up =odświeżyć
mal|-ec 411 little boy, small child <mały ~SFX:agent
czkawka 2 hiccups
gniew|-ać 28 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
Andersen 53 Andersen (a surname)
s-|kłamać 460 to lie, tell lies <kłamać =kłamać ~ASP:pf
zdrow|-ieć 336 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
wejrzenie 3 look, glance (old word; od pierwszego wejrzenia: at first sight)
gwar 27 hubbub, hum of voices
po-|niż|-yć 14 to humiliate <niski =poniżać ~VRB:ić #make|low|make
pod-|palać 36 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
klacz 72 mare
stabil|-izować 12 to stabilise <stabilny =ustabilizować ~VRB:ować
żur|-ek 24 sour rye soup <żur ~DIM:m
wstręt|-ny 5 disgusting, nasty <wstręt ~ADJ:ny
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
płukać 733 to rinse =wypłukać
wy-|ssać 127 to suck out <ssać =wysysać
po-|bieg|-ać 121 to run for a while, go for a run <biegać #for a while||(verb)
Himalaje 251 the Himalayas
wz-|rusz|-enie 3 emotion, being moved <wzruszyć ~NOM:vn
migrena 6 migraine
za-|nie-|db|-ywać 128 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 12 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 43 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 2 blueberry; lingonberry
za-|gęśc|-ić 74 to thicken <gęsty =zagęszczać ~VRB:ić #make
prze-|drz|-eć 270 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głupi|-ać 51 (się) to fool around <głupi =wygłupić #(faded)||(verb)
reklam|-ówka 2 plastic carrier bag; advert <reklama
wpychać 36 to push in, stuff in =wepchnąć
teraź|-n|-iejszy 137 present, current <teraz #||of …
zadzierać 25 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 20 exciting, thrilling <emocja
jaskółka 2 swallow (bird)
zaciskać 16 to tighten, clench =zacisnąć
nakłaniać 36 to persuade, induce =nakłonić
za-|puścić 74 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
prasować 82 to iron =wyprasować
położna 232 midwife
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
pożerać 7 to devour =pożreć
za-|barw|-ienie 3 colouring, tint <barwa #slightly, over||(noun)
lemoniada 33 lemonade
po-|myśl|-ny 5 favourable, successful <myśl ~ADJ:ny #according to|thought
wy-|kańczać 7 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf
syren|-ka 2 little mermaid <syrena ~DIM:fn
motel 58 motel
narc|-iarz 34 skier <narta ~SFX:arz
wklejać 36 to paste in =wkleić
z-|wy-|miot|-ować 76 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 188 gutter (on a roof)
kiwi 47 kiwi fruit
roz-|wiać 199 to scatter; to dispel (doubts) <wiać =rozwiewać #apart
konsultować 12 to consult =skonsultować
rozkosz|-ować 103 (się) to delight in, to revel in <rozkosz ~VRB:ować
literat 45 man of letters, writer
wy-|kreślić 44 to cross out; to plot <kreślić =wykreślać #out
cholesterol 58 cholesterol
popychać 7 to push, jostle =popchnąć
wazon 4 vase
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 204 broad beans
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 14 to fry <smażyć =smażyć ~ASP:pf
pstrąg 59 trout
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
po-|pytać 121 to ask around <pytać #one by one
roz-|dziel|-czy 20 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 7 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 14 to demolish, pull down <burzyć =wyburzać #to the end
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
melon 155 melon
niezauważony 46 unnoticed <zauważyć
chc|-iwy 38 greedy <chcieć #|(adjective)
rekrutować 12 to recruit =zrekrutować
pietruszka 2 parsley; parsley root
o-|świadcz|-yny 94 proposal (of marriage) <oświadczyć #||(noun)
fiasko 62 fiasco
połknąć 85 to swallow =połykać
modła 258 manner, fashion (na … modłę)
wy-|giąć 225 to bend (out of shape) <giąć =wyginać #out
migdał 40 almond
gąsienica 23 caterpillar
posiąść 753 to acquire, come to possess
żen|-ić 990 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 7 to commission, to assign, to order (work) <zlecić =zlecić
parz|-yć 75 to burn, to scald; to brew <para =oparzyć #steam|(verb)
agonia 1 agony, death throes
przy-|lot 9 arrival (by air) <przylecieć ~NOM:zero
bałwan 67 snowman; blockhead
dekorować 12 to decorate =udekorować
siedemset 815 seven hundred
z-|wieść 370 to deceive, mislead <wieść =zwodzić #aside
przezwisko 62 nickname (mostly unkind)
kłuć 192 to prick, to sting; (się) to prick oneself =ukłuć
sporadyczny 0 sporadic, occasional
keczup 4 ketchup
serwetka 2 napkin
goryl 255 gorilla
szach|-ownica 23 chessboard <szachy #|thing
prze-|chować 32 to store, to keep <chować =przechowywać #through|keep
pisk 13 squeal, squeak
rozpalać 36 to light (a fire) =rozpalić
pluszowy 0 plush (as in teddy bear)
praw|-o-|sław|-ie 69 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
aptecz|-ka 2 first-aid kit <apteka ~DIM:fn
omlet 9 omelette
krasnoludek 343 dwarf (in fairy tales)
porażać 16 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 96 yard, courtyard <dwór #by
kowboj 360 cowboy
węgl|-o-|wod|-an 4 carbohydrate <węgiel ~CMP:compound #carbon||water
tenis|-ista 39 tennis player <tenis ~INTL:ista
krów|-ka 2 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 89 to jump up <skoczyć =podskakiwać
wariow|-ać 308 to go crazy, act crazy <wariat =zwariować #|(verb)
bosy 0 barefoot
paranormalny 0 paranormal
wymknąć 77 (się) to slip out =wymykać
odgadnąć 229 to guess (rightly) =odgadywać
przy-|cisnąć 195 to press (down, against) <cisnąć =przyciskać #onto
rozgrzewać 16 to warm up =rozgrzać
miar|-ka 2 measuring cup or tape <miara ~DIM:fn
wy-|kuć 120 to learn by heart, cram; to forge <kuć =kuć #to the end
strzykaw|-ka 2 syringe <strzykać ~NOM:ek
z-|gnić 150 to rot <gnić =gnić #done
manualny 0 manual
przy-|tul|-ny 5 cosy <przytulić ~ADJ:ny
tajfun 4 typhoon
macocha 133 stepmother
rozwaga 49 careful thought, prudence
cappuccino 47 cappuccino
wy-|gadać 32 to blurt out; (się) to let the cat out of the bag <gadać #out
zł|-o-|czyń|-ca 41 evildoer, criminal <czynić ~CMP:compound #evil||do
chrapać 353 to snore
o-|późniać 7 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
tkać 110 to weave =utkać
przeciw|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~CMP:compound #against|sun
broszka 2 brooch
zawładnąć 85 to take possession (of)
dzban|-ek 19 jug, pot (for tea or coffee) <dzban ~DIM:m
chlew 239 pigsty; (figurative) mess
zamarzać 16 to freeze (over) =zamarznąć
barbarzyń|-stwo 15 barbarity <barbarzyńca ~SFX:stwo
zarażać 16 to infect; (się) to catch (an illness) <zarazić =zarazić
rod|-owity 60 native, born and bred <rodowy #birth, kin|(adjective)
dorsz 159 cod
śmiertel|-nik 18 mortal (a human being) <śmiertelny ~SFX:nik
osłonić 317 to shield =osłaniać
gon|-iec 385 messenger; bishop (in chess) <gonić ~SFX:agent
wy-|przedać 930 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 7 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
zaraźliwy 38 contagious
oznajmiać 138 to announce, declare =oznajmić
narcyz 156 daffodil, narcissus; narcissist
szew|-c 856 shoemaker <szyć #sew|one who
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 150 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
odprężyć 14 (się) to relax, unwind =odprężać
man|-iak 18 maniac, fanatic <mania ~SFX:agent
kołysać 629 to rock, sway
światł|-ość 8 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 147 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
ośmiornica 23 octopus <osiem
imprez|-ować 134 to party <impreza ~VRB:ować
napełniać 7 to fill =napełnić
skowronek 113 lark
żeber|-ko 54 spare rib; little rib <żebro ~DIM:fn
prze-|sąd 30 superstition; prejudice <sądzić ~NOM:zero #beforehand|judgement
pod-|słuch|-iwać 112 to eavesdrop on <słuchać =podsłuchać ~ASP:ipf #secretly
ow|-czy 20 sheep’s <owca ~ADJ:animal #sheep|of …
deptać 544 to tread, trample =podeptać
u-|praw|-n|-iać 80 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formuł|-ować 82 to formulate, to word <formuła =sformułować ~VRB:ować
lokować 12 to place, to invest =ulokować
mundur|-ek 19 school uniform <mundur ~DIM:m
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
dziewięćdziesiąt 216 ninety
majestat 9 majesty
tuńczyk 59 tuna
knuć 192 to plot, scheme =uknuć
rekomendować 12 to recommend =zarekomendować
sześcioro 244 six (children, or a mixed group) <sześć
wy-|rzeź|-b|-ić 37 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
w-|liczyć 14 to include, to count in <liczyć =wliczać #in
od-|liczyć 14 to count off; to deduct <liczyć =odliczać #away
eksport|-ować 12 to export <eksport ~VRB:ować
prze-|lat|-ywać 187 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
pech|-owy 0 unlucky <pech ~ADJ:owy
toast 86 toast (to somebody’s health)
lęk|-ać 88 (się) to fear, dread <lęk #|(verb)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 11 highlander’s, of the Polish highlands <góral ~ADJ:ski
namiętny 5 passionate
po-|błogosławić 42 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 551 to help out, to lend a hand <pomóc #up to
od-|budow|-ywać 68 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
desk|-o-|rol|-ka 2 skateboard <deska ~CMP:compound #board||roll
czesać 537 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 5 frosty <mróz ~ADJ:ny
klęczeć 135 to be kneeling
u-|giąć 225 to bend; (się) to give way <giąć =uginać #(faded)
kolej|-arz 34 railway worker <kolej ~SFX:arz
wy-|mierać 80 to die out <umierać =wymrzeć #to the end
o-|chłodz|-ić 50 to cool; (się) to get colder <chłodny =ochładzać ~VRB:ić #make
kisiel 348 thin fruit jelly, a starch dessert
po-|łykać 36 to swallow <łykać =połknąć #done
chybić 42 to miss (a target) =chybiać
wy-|w-|nios|-k|-ować 66 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
fartuch 168 apron
pleść 729 to weave, to braid; to babble =zapleść
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
czterysta 364 four hundred
lataw|-iec 644 kite (the toy) <latać #fly|thing that
topnieć 870 to melt (of snow or ice) =stopnieć
roz-|czarow|-ywać 793 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 556 to doze =zdrzemnąć
roz-|praw|-ka 2 essay (at school) <rozprawa ~DIM:fn
ulżyć 447 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
statua 838 statue
roz-|kwitać 80 to blossom, flourish <kwitnąć =rozkwitnąć #starting
wapno 15 lime (the mineral)
hipoteka 22 mortgage
kawał|-ecz|-ek 19 little bit <kawałek ~DIM:m
skrzypek 70 violinist <skrzypce
wykrzykiwać 112 to shout out =wykrzyknąć
meduza 6 jellyfish
u-|szkadzać 7 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf
tankować 12 to fill up with petrol =zatankować
recesja 1 recession
z-|dech|-ły 48 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
szczękać 28 to clatter, clank; to chatter (of teeth)
ślusarz 34 locksmith
zagorzały 124 ardent, staunch
flirtować 43 to flirt
całus 67 kiss <całować
łydka 2 calf (of the leg)
frustrować 157 to frustrate =sfrustrować
s-|krępować 10 to tie up; to hamper <krępować =krępować #done
izolatka 2 isolation room
sęp 67 vulture
przesiadywać 228 to sit for hours, hang out
u-|praszczać 16 to simplify <uprościć =uprościć ~ASP:ipf
nie-|dogodn|-ość 8 inconvenience <dogodny ~SFX:osc
wstręt 9 disgust
zawiły 124 intricate, convoluted
prze-|ocz|-yć 14 to overlook <oko =przeoczać #past||(verb)
surów|-ka 2 raw vegetable salad <surowy #|thing
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
pchła 258 flea
sam|-o-|lub|-ny 0 selfish <lubić ~CMP:compound #oneself||like
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
wzdychać 25 to sigh =westchnąć
cukinia 1 courgette, zucchini
strzęp 4 shred, scrap
w-|łazić 909 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 969 to bend, fold <giąć =zginać #done
nie-|parz|-ysty 79 odd (of a number) <parzysty ~ADJ:neg
zapuszczać 25 to grow (a beard, one’s hair); to neglect =zapuścić
o-|cieplać 226 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf
zginać 7 to bend, fold =zgiąć
wy-|trwa|-ły 124 persistent, steadfast <trwać ~PART:ly #to the end|last|that has …
wnikliwy 38 penetrating, thorough
gwizdać 594 to whistle =zagwizdać
szczypce 852 pliers, tongs; claws (of a crab)
administrować 12 to administer, to manage
przeciekać 80 to leak =przeciec
szarlotka 2 apple cake
małż 159 mussel, clam
kamyk 17 pebble <kamień
tknąć 337 to touch (at all)
dziewiętnaście 162 nineteen
u-|satysfakcjon|-ować 10 to satisfy <satysfakcjonować =satysfakcjonować #done
ś-|cierać 7 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
gulasz 84 goulash
imitacja 1 imitation
stukać 16 to knock, to tap =stuknąć
po-|ręcz 72 handrail, banister <ręka #along|hand
sylaba 6 syllable
do-|pasow|-ywać 68 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
wędkarz 34 angler
grzej|-nik 17 radiator, heater <grzać ~SFX:nik
łyknąć 99 to gulp, take a sip =łykać
chwil|-eczka 2 (just a) moment <chwilka ~DIM:fn
szes|-na-|-st|-y 79 sixteenth <szesnaście
parz|-ysty 79 even (of a number) <para ~ADJ:aty
grzesz|-yć 388 to sin <grzech =zgrzeszyć #|(verb)
węgorz 159 eel
węch 73 sense of smell
łatw|-izna 107 something easy, a doddle <łatwy #|(noun)
rdza 163 rust
za-|pukać 121 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 331 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
o-|dzi|-ać 318 to clothe, to dress (formal) =odziewać #around|dress|(verb)
roz-|pięt|-ość 8 span, range <rozpiąć ~SFX:osc #apart|stretch
bez-|czyn|-ność 8 inactivity <czynny #without|act
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 78 microwave <fala #tiny|wave
kręgle 217 ninepins, bowling
pięcioro 244 five (children, or a mixed group) <pięć
chylić 520 to bend, to bow (one’s head)
umykać 88 to escape, slip away =umknąć
po-|lep|-sz|-ać 16 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 79 fourteenth <czternaście
kolebka 2 cradle
uszczęśliwiać 51 to make happy =uszczęśliwić
pod-|grzać 199 to heat up <grzać =podgrzewać #up
spryt 9 cleverness, cunning
lepić 649 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
jęczmień 109 barley; stye
analfabeta 100 illiterate person
kolekcjon|-ować 82 to collect (as a hobby) <kolekcja ~VRB:ować
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
kufel 191 beer mug
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
cieśla 527 carpenter
romański 11 Romance; Romanesque
grill|-ować 122 to barbecue <grill ~VRB:ować
kubeł 638 bucket, bin
użalać 51 (się) to feel sorry (for: nad) <żal
mięcz|-ak 352 weakling, softie; mollusc <miękki ~SFX:agent
spychać 36 to push off, push down =zepchnąć
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
prze-|cen|-a 6 price cut, sale <przecenić #over again
sześcienny 0 cubic
u-|nie-|ruch|-omić 42 to immobilise <ruch #make|not|motion
owijać 7 to wrap <owinąć =owinąć
przymykać 25 to half-close =przymknąć
u-|chwalać 36 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
ślicznotka 2 pretty girl <śliczny
dyskrecja 1 discretion
grzyw|-ka 2 fringe, bangs <grzywa ~DIM:fn
roz-|śmiesz|-ać 51 to make laugh <śmiech =rozśmieszyć #starting||(verb)
przy-|swo|-ić 152 to absorb, master <swój =przyswajać ~VRB:ić #to
obrywać 51 to tear off; to get hit (informal) =oberwać
w-|łaz 4 hatch, manhole <włazić ~NOM:zero
kiwać 81 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 43 to paralyse =sparaliżować
ostrz|-yć 711 to sharpen <ostry =naostrzyć ~VRB:ić
u-|pewniać 25 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf
od-|rywać 7 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 333 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
wy-|ryć 120 to engrave, carve <ryć #out
łzaw|-ić 659 to water (of eyes) <łza #|(verb)
bilard 500 billiards, pool
o-|próżn|-ić 37 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|zazdrośc|-ić 443 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
drgnąć 77 to twitch, flinch =drgać
wyjawiać 25 to reveal, disclose =wyjawić
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
konopie 173 hemp, cannabis
u-|syp|-iać 7 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
biwak 13 camping, camp
plaster|-ek 19 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 2 cook (a woman) <kucharz ~SFX:fem
zawijać 36 to wrap up; to roll up (one’s sleeves) =zawinąć
konserwatyzm 4 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
u-|kąsić 93 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
o-|świetlać 7 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf
prze-|do-|stawać 333 (się) to get through =przedostać #through|as far as|stand
tulić 878 to cuddle =przytulić
cen|-nik 17 price list <cena ~SFX:nik
s-|chłodz|-ić 50 to chill, cool <chłodny =schładzać ~VRB:ić #down
wisien|-ka 2 little cherry <wiśnia ~DIM:fn
roz-|rywać 7 to tear apart <rozerwać =rozerwać ~ASP:ipf
teoret|-yk 18 theorist <teoria #|one who
fiolet 9 purple, violet
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 43 to wage war <woj ~VRB:ować
wędkarstwo 15 fishing, angling
wiolonczela 78 cello
kangur 130 kangaroo
roz-|śmiesz|-yć 89 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
trzask 13 crack, bang
po-|płakać 751 to cry for a while; (się) to burst into tears <płakać
kromka 2 slice (of bread)
osiem|-na-|-st|-y 79 eighteenth <osiemnaście
zbieżny 0 convergent, coinciding
zbyć 194 to brush off; to sell off =zbywać
ropucha 133 toad
amulet 9 amulet, charm
żyzny 448 fertile
ćwiart|-ka 2 quarter <ćwierć ~DIM:fn
za-|śmiać 269 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 19 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 25 to glance, to peek =zerknąć
ruletka 2 roulette
poza|ziem|-ski 11 extraterrestrial <ziemski ~CMP:compound #beyond|earth
z-|głęb|-ić 37 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
rżnąć 803 to saw, to cut; (vulgar) to screw
zapinać 36 to fasten, do up =zapiąć
aspiryna 6 aspirin
asystować 43 to assist
pony 748 pony
zwierzać 25 (się) to confide (in: DAT) <zwierzyć =zwierzyć
po-|zywać 36 to sue, to take to court <pozwać =pozwać ~ASP:ipf
wybredny 5 fussy, picky
po-|drapać 143 to scratch <drapać =drapać ~ASP:pf
katolicz|-ka 2 Catholic (a woman) <katolik ~SFX:fem
po-|rąbać 319 to chop up <rąbać =rąbać #to pieces
produkt|-ywny 5 productive <produkt ~INTL:alny
przeskakiwać 267 to jump over; to skip =przeskoczyć
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 7 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 99 (się) to have a nap <drzemać =drzemać
pijawka 2 leech <pić
dziąsło 294 gum (in the mouth)
przymknąć 85 to half-close =przymykać
login 4 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 174 block of wood, log
za-|troszcz|-yć 89 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
prze-|świetl|-ić 227 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
kawior 27 caviar
migowy 0 sign (as in sign language)
bransoleta 21 bracelet (large), bangle
wypaczyć 14 to warp, distort =wypaczać
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
obywatel|-ka 2 citizen (a woman) <obywatel ~SFX:fem
zdumi|-ony 46 astonished, amazed <zdumieć ~PART:ny
migotać 670 to flicker, twinkle
za-|burzać 16 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf
sanki 126 sledge, sled
roz-|budow|-ywać 68 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
kaloryfer 61 radiator
żaluzja 1 blind (on a window)
przygnębić 37 to depress =przygnębiać
przyśpieszać 16 to speed up (also przyspieszać) =przyśpieszyć
dokład|-ka 2 second helping <dokładać ~NOM:ek
z-|liczyć 14 to count (up) <liczyć #together
u-|waż|-ny 5 attentive, careful <uwaga ~ADJ:ny
na-|głaśniać 7 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf
z-|łowić 175 to catch (a fish) <łowić =łowić #done
po-|parz|-enie 3 burn, scald <poparzyć ~NOM:vn
z-|obraz|-ować 10 to illustrate, show <obrazować =obrazować #done
jamnik 59 dachshund
na-|jem|-ca 41 tenant <nająć ~SFX:agent
drogeria 1 chemist’s (for cosmetics and household goods)
nadziewać 36 to stuff, fill
pod-|skak|-iwać 267 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wegetar|-iański 11 vegetarian <wegetarianin ~ADJ:ski
zapierać 108 to brace; to take (one’s breath) away =zaprzeć
wy-|pożyczać 36 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
zaniknąć 77 to fade away, disappear =zanikać
tratwa 6 raft
klon|-owy 0 maple <klon ~ADJ:owy
rozjaśniać 16 to brighten, lighten =rozjaśnić
trzaskać 16 to bang, to slam; to crack =trzasnąć
z-|mielić 44 to grind, to mince <mielić =mielić ~ASP:pf
próchnica 23 tooth decay
ś-|ciemni|-ać 51 to darken; to fib, make things up (informal); (się) to get dark <ciemny =ściemnić #||(verb)
wyrządzać 7 to do, cause (harm, damage) =wyrządzić
przy-|swaj|-ać 36 to absorb, master <swój =przyswoić #to||(verb)
za-|truwać 7 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
włoch|-aty 60 hairy, shaggy <włos ~ADJ:aty
przy-|pal|-ić 44 to burn, singe <palić =przypalać #a little
rabować 12 to rob, plunder =obrabować
kij|-ek 19 small stick; ski pole <kij ~DIM:m
grz|-anka 2 piece of toast; crouton <grzać ~NOM:ek
po-|skutk|-ować 90 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 34 bricklayer <mur ~SFX:arz
portki 126 trousers (informal)
zasuwać 484 to draw, close (curtains, a bolt); to slave away (informal) =zasunąć
za-|mieść 320 to sweep up <mieść =zamiatać #all over
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
obrus 239 tablecloth
nie-|u-|lecz|-alny 0 incurable <leczyć ~ADJ:neg #not|make|cure|-able
z-|gnieść 970 to crush <gnieść =gnieść #done
ze-|drzeć 963 to tear off; to fleece <drzeć =zdzierać #off
po-|rzecz|-ka 2 currant (red or black) <rzeka #along|river|thing
konduktor 31 ticket inspector, train guard
obiad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
czub 65 crest, tuft
po-|smarować 10 to spread, smear <smarować =smarować #all over
piecząt|-ka 2 rubber stamp, stamp <pieczęć ~DIM:fn
pod-|bród|-ek 19 chin <broda ~DIM:m
nie-|drogi 211 inexpensive <drogi ~ADJ:neg
syn|-owa 149 daughter-in-law <syn #|(noun)
zanurzać 7 to dip, immerse =zanurzyć
scyzoryk 17 penknife
wąchać 25 to smell, sniff =powąchać
ś-|cisnąć 195 to squeeze <cisnąć =ściskać #together
żelaz|-ko 54 iron (for clothes) <żelazo ~DIM:fn
klękać 25 to kneel down =klęknąć
do-|ręcz|-yć 14 to deliver, hand over <ręka =doręczać #to someone||(verb)
od-|lat|-ywać 187 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
czterdziest|-ka 2 forty; fortieth birthday <czterdzieści #forty|thing
bryza 6 breeze
na-|kreślić 44 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 435 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
s-|puchnąć 229 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 66 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
po-|zamykać 261 to close (one after another), lock up <zamykać #one by one
ważka 2 dragonfly
po-|chył|-y 48 sloping, slanting <pochylić #down|bend
nieprzerwany 0 uninterrupted <przerwać
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
wabić 160 to lure; (się) to be called (of a dog) =zwabić
telegram 4 telegram
kul|-isty 79 spherical <kula ~ADJ:aty
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 202 to make dirty, soil <brudny =pobrudzić ~VRB:ić
po-|tłuc 331 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 142 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
po-|mnożyć 439 to multiply <mnożyć =mnożyć #done
wy-|tatuować 66 to tattoo <tatuować =tatuować ~ASP:pf
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
za-|adoptować 10 to adopt (a child) <adoptować =adoptować #done
akordeon 4 accordion
kuleć 640 to limp
zwoływać 68 to call together, convene =zwołać
przy-|mierz|-yć 14 to try on <mierzyć =przymierzać #to
za-|miatać 25 to sweep <zamieść =zamieść ~ASP:ipf
wykręcać 25 to unscrew, take out; to wring (out); (się) to wriggle out =wykręcić
uniform 4 uniform
osuszać 7 to dry; to drain =osuszyć
równ|-o-|czes|-ny 146 simultaneous <czas ~CMP:compound #equal||time
sroka 22 magpie
wychylać 25 to drain (a glass); (się) to lean out =wychylić
rozpiąć 794 to undo, unbutton =rozpinać
ganek 24 porch
w-|lecieć 262 to fly in <lecieć =wlatywać #in
wanilia 1 vanilla
s-|kle|-ić 223 to glue together <kleić =kleić #together
absorbować 12 to absorb =zaabsorbować
regał 40 shelving unit, bookcase
u-|przedz|-ony 46 prejudiced; warned <uprzedzić ~PART:ny
wy-|ciekać 80 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 819 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 16 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 231 to flash, start to shine
handl|-owiec 118 salesman; trader <handel ~SFX:agent
niepojęty 60 inconceivable <pojąć
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
podmuch 73 gust
samot|-nik 18 loner <samotny ~SFX:nik
s-|trawić 42 to digest <trawić =trawić ~ASP:pf
znoś|-ny 5 bearable, tolerable <znosić ~ADJ:alny
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
staran|-ny 5 careful, neat <starać ~ADJ:ny
prze-|kręcać 36 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
z-|głębi|-ać 25 to explore, get to the bottom of <głęboki =zgłębić #down||(verb)
przedsiębiorczy 20 enterprising
kum 53 godfather of one’s child; crony
od-|separować 10 to separate <separować =separować #apart
rozbrajać 81 to disarm; to defuse =rozbroić
wz-|nawiać 36 to resume, to renew <wznowić =wznowić ~ASP:ipf
ulotny 5 fleeting
mdły 48 bland, insipid; sickly
przykuwać 138 to chain (to: do); to rivet (attention) =przykuć
syty 111 full, not hungry any more
komoda 102 chest of drawers
przy-|lat|-ywać 187 to arrive by air, fly in <latać =przylecieć ~ASP:ipf #arriving
wiert|-arka 2 drill <wiercić ~SFX:tool
częstować 103 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 46 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 75 to crumble, to crush =pokruszyć
dwudziestka 2 (number) twenty <dwadzieścia
czepek 19 cap (close-fitting, as for swimming), bonnet
noc|-nik 17 chamber pot, potty <noc ~SFX:nik
pagórek 19 hillock <góra
nienaganny 0 faultless, impeccable
skorup|-iak 59 crustacean <skorupa #|thing
śnież|-yca 23 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 120 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 2 tennis player (a woman) <tenisista ~SFX:fem
z-|irytować 66 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 82 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
dolegać 28 to ail, to trouble (co ci dolega?: what’s wrong with you?)
pochylać 16 to bend, tilt; (się) to bend down, lean =pochylić
jąkać 16 (się) to stammer
wygasać 80 to expire; to die out =wygasnąć
po-|smak|-ować 76 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 339 to value, put a price on <cena =wyceniać #out||(verb)
dusz|-ek 113 little ghost, sprite <duch ~DIM:m
u-|kąsz|-enie 3 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 2 vowel <głos ~CMP:compound #by itself||voice
żyt|-ni 52 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 7 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
zręczny 5 skilful, deft
kafejka 2 café
kosmonauta 100 cosmonaut <kosmos
seler 61 celeriac, celery
siedem|-na-|-st|-y 79 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
wełni|-any 0 woollen <wełna #|(adjective)
żeglować 43 to sail
po-|krzyż|-ować 10 to thwart (plans) <krzyżować =krzyżować #all over
u-|bez-|pieczać 7 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf
bankrut 45 bankrupt
transfuzja 1 transfusion
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
s-|chod|-ek 19 (single) step, stair <schody ~DIM:m
konsumować 82 to consume =skonsumować
jadowity 111 venomous
emigrować 147 to emigrate =wyemigrować
ze-|starz|-eć 139 (się) to grow old <starzeć =starzeć #done
borsuk 59 badger
za-|prac|-owany 0 very busy, overworked <pracować #(faded)|work
wy-|łazić 924 to climb out, crawl out (informal) <łazić =wyleźć #out
osiemset 709 eight hundred
pad|-l|-ina 6 carrion <paść #fall dead|that has …|(noun)
o-|kłamać 319 to lie to somebody <kłamać =okłamywać #(faded)
nucić 691 to hum (a tune) =zanucić
rozpaczać 108 to despair, grieve <rozpacz
wy-|sysać 7 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
w-|kręcać 110 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 142 to come into bloom <kwitnąć =zakwitać #starting
zombi 485 zombie
wy-|silać 88 (się) to make an effort <wysilić =wysilić ~ASP:ipf
po-|spieszyć 89 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 105 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 138 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
trud|-n|-ić 874 (się) to do for a living <trudny ~VRB:ić
błąkać 16 (się) to wander, stray
saldo 272 balance (of an account)
mobilizować 12 to mobilise, to motivate =zmobilizować
szofer 31 chauffeur, driver
za-|dziw|-ić 42 to astonish, amaze <dziwić =zadziwiać #make
przy-|wyk|-nąć 142 to get used to #to|used to|(verb)
s-|płukać 465 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
nieprzewidziany 0 unforeseen <przewidzieć
pąk 17 bud (of a flower)
dziewięt|-na-|-st|-y 79 nineteenth <dziewiętnaście
kieszon|-ka 2 small pocket <kieszeń ~DIM:fn
po-|nawiać 36 to renew, to repeat <ponowić =ponowić ~ASP:ipf
oszczędny 5 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 107 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 6 cobweb, spider’s web <pająk #|(noun)
u-|puścić 74 to drop, let fall <puścić =upuszczać #away
hoke|-ista 39 hockey player <hokej ~INTL:ista
waż|-ki 11 weighty <waga #weight|(adjective)
czop|-ek 19 suppository; little plug <czop ~DIM:m
mętny 5 cloudy, murky
otrząsnąć 230 (się) to shake off, recover (from: z) =otrząsać
od-|czekać 105 to wait for a while <czekać #(faded)
bakłażan 155 aubergine, eggplant
alibi 47 alibi
dotować 122 to subsidise
do-|ganiać 88 to catch up with <dogonić =dogonić ~ASP:ipf
hałaś|-liwy 38 noisy <hałas ~ADJ:liwy
za-|żart|-ować 90 to joke, to be kidding <żartować =żartować ~ASP:pf
prosi|-acz|-ek 113 (little) piglet <prosiak ~DIM:m
astrologia 1 astrology
trywialny 5 trivial
akr 61 acre
haftować 122 to embroider =wyhaftować
wy-|mierzać 7 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf
dopłacać 51 to pay extra =dopłacić
wy-|słuch|-iwać 935 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 2 shoelace <sznurować
s-|koszt|-ować 76 to taste, to try (food) <kosztować #done
za-|płonąć 164 to burst into flames; to light up <płonąć #starting
słój 821 large jar; ring (in wood)
wietrz|-yć 470 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 27 grease, lubricant <smarować
chroniczny 0 chronic
od-|dzwon|-ić 222 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 851 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 103 (się) to savour, to relish
wy-|pijać 25 to drink up <pić =wypić #to the end
do-|płacić 355 to pay extra <płacić =dopłacać #extra
po-|machać 121 to wave (for a moment) <machać #for a while
sześćset 295 six hundred
chrzc|-iny 94 christening party <chrzcić #|(noun)
wy-|kole|-ić 223 to derail <kolej =wykolejać #out|track|(verb)
migrować 43 to migrate
kimono 15 kimono
potykać 25 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
zdezorientowany 0 confused, disoriented
hostel 58 hostel
po-|głaskać 741 to stroke, pat <głaskać =głaskać #a little
tapicerka 2 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 2 trifle, little thing <drobny
minut|-ka 2 a minute, a moment <minuta ~DIM:fn
jedyn|-ak 18 only child (a boy) <jedyny ~SFX:agent
prze-|trzeć 153 to wipe; to wear through <trzeć =przecierać #through
są-|siedz|-ki 11 neighbourly <sąsiad ~ADJ:ski
usprawniać 16 to improve, to make more efficient <usprawnić =usprawnić
po-|wiewać 108 to flutter; to blow gently <wiać #a little
śmigło 325 propeller
po-|ryw 4 gust; impulse <porywać ~NOM:zero
wdow|-iec 118 widower <wdowa #|man
hipopotam 67 hippopotamus
mrow|-isko 62 anthill <mrówka ~SFX:isko
piec|-yk 17 small stove, heater <piec² ~DIM:m #stove|little
sklejać 36 to glue together, to build (a model) =skleić
zapaśnik 18 wrestler
wz-|lot 9 rise (wzloty i upadki: ups and downs) <lot #up
podł|-ość 8 meanness, a vile act <podły ~SFX:osc
herba|t|-nik 190 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
u-|święc|-ić 55 to sanctify <święty =uświęcać ~VRB:ić #make
przy-|stosow|-ywać 68 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
staczać 25 to fight (a battle); (się) to roll down, go downhill =stoczyć
wy-|krzyk|-nik 17 exclamation mark; interjection <wykrzyknąć ~SFX:nik
u-|gas|-ić 93 to put out (a fire); to quench <gasić =gasić #done
mikrofalowy 0 microwave
od-|pad|-ek 19 scrap, piece of waste <odpaść ~NOM:ek
żurawina 6 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
głup|-stwo 15 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 49 heartburn
sztabka 2 bar (of gold)
usnąć 231 to fall asleep =usypiać
grzywa 6 mane
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
ziścić 973 (się) to come true
żywopłot 9 hedge
po-|drzeć 153 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 3 X-ray <prześwietlić ~NOM:vn
kropl|-ówka 2 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
za-|czerwien|-ić 91 to redden; (się) to blush <czerwienić =czerwienić #done
zjeżdż|-alnia 35 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 14 to dry; to drain <suszyć =osuszać #all over
nie-|u-|wag|-a 49 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 36 to equip, to fit out (with: w) <wyposażyć =wyposażyć
z-|wodz|-ić 985 to deceive, lead on <wodzić =zwieść #aside
z-|wabić 42 to lure <wabić =wabić #done
mruczeć 135 to purr; to mutter
za-|syp|-ywać 128 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
jogging 13 jogging
wod|-o-|rost 86 seaweed <woda ~CMP:compound #water||grow
schab 4 pork loin
kaszl|-eć 615 to cough <kaszel #|(verb)
po-|wędrować 90 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurzać 25 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf
wychylić 44 to drain (a glass); (się) to lean out =wychylać
westchnąć 77 to sigh =wzdychać
brat|-anica 23 niece (a brother’s daughter) <brat #|daughter of
wyginać 16 to bend (out of shape) =wygiąć
hałas|-ować 43 to make noise, be noisy <hałas ~VRB:ować
szczypać 397 to pinch; to sting =uszczypnąć
równoważyć 75 to balance, to offset =zrównoważyć
prze-|ceniać 36 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf
drap|-acz 57 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
oślepiać 16 to blind, dazzle =oślepić
nieugięty 60 unyielding <ugiąć
ramiącz|-ko 54 strap (of a dress) <ramię ~DIM:fn
skos 4 slant; (na skos) diagonally
za-|nie-|czyszczać 7 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf
czereśnia 35 sweet cherry
kożuch 168 sheepskin coat; skin (on milk)
przy-|tom|-ny 5 conscious, alert ~ADJ:ny #at|that
pieścić 726 to caress, to fondle =popieścić
prze-|cen|-ić 91 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 138 to authorise =upoważnić
zatykać 16 to block, plug =zatkać
w-|sypać 919 to pour in (flour, sugar) <sypać =wsypywać #in
kozi|-o-|roż|-ec 367 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
niderlandzki 11 Dutch
stóg 196 haystack
kredens 4 sideboard, dresser
wędk|-ować 134 to fish (with a rod) <wędka ~VRB:ować
o-|słab|-nąć 322 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
słomi|-any 0 straw <słoma #|(adjective)
od-|wilż 72 thaw <wilgoć #(faded)
wlec 908 to drag
roz-|pak|-ować 10 to unpack, unwrap <pakować =rozpakowywać #un-
za-|mrażać 7 to freeze (something) <zamrozić =zamrozić ~ASP:ipf
gośc|-ina 6 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
ob-|rabować 10 to rob <rabować =rabować #all over
od-|ludzi|-e 69 the middle of nowhere #away|people
nakrętka 2 nut (for a bolt); screw cap
wy-|kombinować 90 to figure out, come up with <kombinować =kombinować #out
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
strumyk 17 brook, little stream <strumień
wegetari|-anka 2 vegetarian (a woman) <wegetarianin ~SFX:fem
ostatek 19 remnant, the last of
po-|spać 755 to sleep for a bit <spać #a while
ożywiać 7 to bring to life, liven up =ożywić
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 25 to lower <zniżyć =zniżyć ~ASP:ipf #down|low
mal|-ar|-ka 2 painter (a woman) <malarz ~SFX:fem
pieg 17 freckle
mdl|-eć 663 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
o-|krążać 16 to circle, go round <okrążyć =okrążyć ~ASP:ipf
wiktoriański 11 Victorian
rzodkiew|-ka 2 radish <rzodkiew ~DIM:fn
wy-|stygnąć 142 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
przeginać 28 to bend; to go too far (informal) =przegiąć
rumieniec 215 blush
bluszcz 159 ivy
grzmieć 592 to thunder =zagrzmieć
prze-|dzier|-ać 16 to tear; (się) to fight one’s way through =przedrzeć #through|tear|(verb)
zwięzły 984 concise
delegować 82 to delegate =oddelegować
drzazga 49 splinter
firanka 2 net curtain
monotonny 5 monotonous
ob-|darz|-ać 36 to bestow (on somebody), endow <dar =obdarzyć #all over||(verb)
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 23 fire extinguisher <gasić #put out|thing for
modernizować 675 to modernise =zmodernizować
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 968 to scoff, to gobble up <żreć =żreć ~ASP:pf
wsunąć 97 to slide in, slip in =wsuwać
turban 4 turban
jędza 23 hag, shrew
realista 39 realist
s-|kalecz|-yć 14 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
homar 130 lobster
ze-|skan|-ować 10 to scan <skanować =skanować #done
zapełniać 36 to fill up =zapełnić
zgraja 307 gang, pack
harfa 6 harp
puchnąć 786 to swell =spuchnąć
korona|wirus 67 coronavirus <wirus ~CMP:compound #crown|virus
igrać 25 to toy (with), to trifle <grać
skreślać 25 to cross out =skreślić
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 28 to put (someone) off <obrzydzić =obrzydzić
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
za-|smak|-ować 90 to taste good to (somebody); to get a taste of <smakować #start
chleb|-ek 19 (little) loaf, bread <chleb ~DIM:m
przebaczać 16 to forgive <przebaczyć =przebaczyć
ostryga 49 oyster
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 25 to hear confession; (się) to confess =wyspowiadać
niezdarny 0 clumsy
przy-|śn|-ić 233 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 2 liver (as food) <wątroba ~DIM:fn
przeliczać 36 to count (over); to convert (money) =przeliczyć
kowadło 114 anvil
gnać 254 to race, rush; to drive (cattle)
z-|dusić 93 to stifle, suppress <dusić #together
kiwnąć 77 to nod (once), to beckon <kiwać =kiwać
rumien|-ić 797 (się) to blush <rumieniec =zarumienić #|(verb)
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
włóczyć 116 (się) to roam, wander
prze-|chadzać 16 (się) to stroll <chodzić #through
adaptować 12 to adapt, to convert
twaróg 196 curd cheese, white cheese
śpiew|-acz|-ka 2 singer (a woman) <śpiewak ~SFX:fem
za-|gotow|-ać 10 to bring to the boil <gotować =zagotowywać #starting
nieoceniony 46 invaluable <ocenić
śliwa 6 plum tree
pięć|-dziesiąt|-ka 2 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
roze-|śmiać 318 (się) to burst out laughing <śmiać #starting
wy-|drążyć 14 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 89 (się) to do (someone) a service <służyć #to
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
sprzątnąć 85 to clear away; to snatch away
koszerny 0 kosher
za-|smuc|-ić 268 to sadden; (się) to become sad <smucić =smucić #done
od-|wzajemn|-ić 37 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
prze-|zyw|-ać 110 to call names <nazywać =przezwać #against|call|(verb)
u-|czesać 475 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
wy-|kładz|-ina 6 fitted carpet, floor covering <wykładać #all over|lay|thing
sonet 9 sonnet
o-|panow|-ywać 172 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 31 tenor (singer)
przygnębiony 46 depressed, downcast
stygnąć 303 to cool down, go cold =wystygnąć
dłuto 132 chisel
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 214 to distribute
błonnik 17 (dietary) fibre
spół|głos|-ka 2 consonant <głos ~CMP:compound #together|voice
na-|pinać 7 to tighten, tense <napiąć =napiąć ~ASP:ipf #|stretch
rozszczepić 42 to split =rozszczepiać
rozbieżny 0 divergent
sień 123 hallway (in an old house)
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 6 margarine
po-|śpieszyć 89 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 447 to exceed, surpass =przewyższać
wagary 87 truancy (iść na wagary: to play truant)
my|-dl|-ić 678 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 259 to vouch (for: za) <ręka =poręczyć #|(verb)
czop 539 plug, bung
kłębek 19 ball (of wool)
prac|-owit|-ość 8 diligence <pracowity ~SFX:osc
rozważny 5 thoughtful, prudent <rozwaga
plot|-k|-ować 275 to gossip <plotka ~VRB:ować
kląć 621 to swear, to curse =zakląć
za-|sięgnąć 77 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
podwinąć 97 to roll up, tuck up =podwijać
daremny 0 futile, vain
dżdżownica 23 earthworm
wy-|cel|-ować 10 to take aim <celować =celować #out
zamilknąć 142 to fall silent
przeźroczysty 104 transparent, see-through (another spelling of przezroczysty)
aligator 130 alligator
u-|nie-|zależn|-ić 37 to make independent <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 54 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 934 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 47 Esperanto
opróżniać 36 to empty =opróżnić
nieobliczalny 0 unpredictable, capable of anything <obliczyć
wyburzać 110 to demolish, pull down =wyburzyć
przy-|trafiać 28 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 43 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
u-|mebl|-ować 10 to furnish <meblować =meblować #done
sprzeczka 2 quarrel, tiff
wściekać 51 (się) to get furious <wściec =wściec
prze-|chow|-alnia 35 left-luggage office <przechować ~SFX:place #through|keep
trolejbus 4 trolleybus
przy-|mroz|-ek 24 ground frost <mróz #a little|frost|thing
chustka 2 headscarf, kerchief
ob-|win|-ić 91 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
rozmaryn 4 rosemary
na-|ślad|-owa|-nie 311 imitation <naśladować ~NOM:vn
drwina 6 mockery
złodziej|-ka 2 thief (a woman) <złodziej ~SFX:fem
nie-|czu|-ły 48 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydzać 16 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf
sprośny 5 bawdy, smutty
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 20 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 64 setting off (on a march) <marsz #out
za-|dłużać 25 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf
zakopywać 128 to bury =zakopać
sunąć 429 to glide, to slide
konserwować 12 to preserve, to maintain =zakonserwować
kaszl|-ać 614 to cough <kaszel #|(verb)
po-|pływ|-ać 121 to swim for a while <pływać #a while
u-|kłuć 150 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
dociekać 51 to try to find out, to inquire into =dociec
pod-|wieczor|-ek 328 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 5 meticulous
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 142 to blossom, flourish <kwitnąć =rozkwitać #starting
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
pesymista 39 pessimist
oplatać 138 to wind round =opleść
reszka 2 tails (orzeł czy reszka: heads or tails)
marz|-nąć 414 to be freezing cold, to freeze =zmarznąć #frost|(verb)
czołgać 16 (się) to crawl
w-|kraść 432 (się) to creep in <kraść =wkradać #in
rog|-al|-ik 190 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 977 to get cold, to freeze <marznąć =marznąć #done
nadęty 60 puffed-up, pompous
prze-|wietrz|-yć 106 to air (a room) <wietrzyć =wietrzyć #through
soczewica 23 lentils
nierozłączny 0 inseparable
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 16 (się) to collide, to crash (with: z) <zderzyć =zderzyć
prze-|noc|-ować 76 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 2 sister-in-law <szwagier ~SFX:fem
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
pochopny 5 hasty, rash
od-|wzajemni|-ać 88 to return, reciprocate <wzajemny =odwzajemnić #back||(verb)
tunika 22 tunic
plątać 728 to tangle; (się) to get tangled =zaplątać
lokalizować 12 to locate, to pinpoint =zlokalizować
u-|czu|-l|-ony 46 allergic (to: na); sensitive <uczulić ~PART:ny
wydarzać 28 (się) to happen, to occur <wydarzyć =wydarzyć
pod-|wieźć 737 to give a lift <wieźć =podwozić #up to
ślizgać 16 (się) to slide, slither; to skate
łaskotać 655 to tickle =połaskotać
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
u-|święc|-ać 80 to sanctify (cel uświęca środki: the end justifies the means) <święty =uświęcić #make||(verb)
hiacynt 598 hyacinth
po-|wąchać 105 to smell, take a sniff <wąchać =wąchać #a little
uciszać 25 to silence, quieten =uciszyć
za-|plątać 431 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
u-|ś-|cisnąć 230 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
odchylać 7 to tilt back; (się) to deviate <odchylić =odchylić
na-|dep|-nąć 77 to tread (on: na) <deptać #onto|tread|(verb)
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzask|-ać 32 to smash to pieces <trzask #apart||(verb)
wilcz|-yca 23 she-wolf <wilk ~SFX:fem
kaleka 22 cripple (offensive), disabled person
koliber 400 hummingbird
za-|gęszcz|-ać 226 to thicken <gęsty =zagęścić #make||(verb)
ziarn|-ko 54 grain, small seed <ziarno ~DIM:fn
za-|goić 152 (się) to heal <goić =goić #over
zdzierać 25 to tear off; to fleece =zedrzeć
prosi|-ak 59 piglet <prosię #|thing
do-|chować 32 to keep (a secret, one’s word); (się) to survive <chować #to the end
za-|szok|-ować 66 to shock <szokować =szokować ~ASP:pf
po-|płacać 28 to pay, be worth it <płacić #(faded)
penicylina 6 penicillin
po-|rysować 66 to scratch (a surface); to draw for a while <rysować #all over
zadrzeć 456 to pull up; to fall foul (of: z) =zadzierać
pod-|po-|rządkow|-ywać 172 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
dziob|-ać 376 to peck <dziób #|(verb)
chrzcić 517 to baptise <chrzest =ochrzcić
nie-|dokładny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 1 Gaul
z-|budzić 50 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 295 nine hundred
plot|-k|-ar|-a 26 gossip (a woman; informal) <plotka #weave|thing|one who
szczenię 136 pup, puppy
zamieć 324 snowstorm
po-|wiać 269 to blow (of the wind) <wiać =wiać ~ASP:pf
za-|spać 952 to oversleep <spać #too long
w-|kręt 144 screw (for wood) <wkręcić #in|turn
odprężać 80 (się) to relax, unwind =odprężyć
szczędzić 850 to spare, stint
flaming 59 flamingo
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 937 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
pod-|liz|-ywać 186 (się) to suck up (to: DAT) <lizać =podlizać ~ASP:ipf #up
s-|kos|-ić 93 to mow <kosić =kosić #done
marszczyć 75 to wrinkle, crease =zmarszczyć
za-|świecić 338 to switch on (a light); to light up <świecić =zaświecać #starting
z-|gol|-ić 972 to shave off <golić #off
pieni|-ek 724 stump <pień ~DIM:m
z-|bywać 226 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
popielniczka 2 ashtray <popiół
uf|-ny 5 trusting <ufać ~ADJ:ny
za-|akcent|-ować 10 to stress, emphasise <akcentować =akcentować #done
niknąć 688 to fade, to disappear =zniknąć
prze-|czuwać 88 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
uginać 16 to bend; (się) to sag, give way =ugiąć
klimatyzator 61 air conditioner <klimat
za-|serwować 66 to serve (food, a ball) <serwować =serwować #done
punktualny 5 punctual
wy-|wiesz|-ać 36 to hang out, put up (a notice) <wieszać =wywiesić #out
z-|nie-|czulać 80 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf
wy-|spowiadać 105 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
po-|skarż|-yć 89 (się) to complain <skarżyć =skarżyć #done
puzon 4 trombone
chichotać 515 to giggle =zachichotać
prze-|chadz|-ka 2 stroll <chodzić ~NOM:ek #through|go|thing
giąć 574 to bend =zgiąć
prze-|studiować 76 to study closely <studiować =studiować #through
s-|panik|-ować 66 to panic <panikować =panikować #done
galareta 21 aspic, jelly
po-|gardzać 36 to scorn <pogardzić =pogardzić ~ASP:ipf
targ|-ować 103 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 233 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 954 to shake <trząść =trząść ~ASP:pf
punktualn|-ość 8 punctuality <punktualny ~SFX:osc
od-|wrot|-n|-ość 8 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 80 to chirp
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
niedopatrzenie 3 oversight
roz-|ładow|-ywać 455 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 36 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
poślizgnąć 77 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 2 (little) apple tree <jabłoń ~DIM:fn
w-|pędzić 315 to drive (into: w) <pędzić =wpędzać #in
fantazjować 103 to fantasise
tenis|-ówka 2 plimsoll, gym shoe <tenis
wścibski 11 nosy
kalecz|-yć 388 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 36 to notice, spot <spostrzec =spostrzec
tytuł|-ować 82 to title, to give a title to <tytuł =zatytułować ~VRB:ować
nie-|szczery 165 insincere <szczery ~ADJ:neg
wy-|kop|-ywać 128 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
aksamit 9 velvet
wsuwać 36 to slide in, slip in =wsunąć
przy-|chylić 330 to tilt towards; (się) to agree, to grant (a request) <chylić #towards
błahostka 2 trifle, trivial matter
zarozumiały 124 conceited
cielę 136 calf
roz-|gniew|-ać 261 to anger; (się) to get angry <gniewać =gniewać #starting
warcaby 87 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 757 to fast <post
za-|strzegać 88 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
wy-|przedawać 931 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 108 to burst out, to billow (of flames, smoke) =buchnąć
wy-|regul|-ować 10 to adjust <regulować =regulować #to the end
grejpfrut 587 grapefruit
dźgnąć 85 to stab, jab =dźgać
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
rąbać 353 to chop (wood) =porąbać
u-|bó|-stwi|-ać 28 to adore, to worship <bóstwo #|||(verb)
po-|gardzić 224 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
wy-|ceni|-ać 254 to value, put a price on <cena =wycenić #out||(verb)
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 5 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
magister|-ka 2 master’s degree (informal) <magister #|thing
przemknąć 99 to flash by, slip past
o-|pustosz|-eć 139 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 175 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
kłam|-czuch|-a 133 liar, fibber (a woman) <kłamczuch #lie|one who|female
na-|trafiać 88 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
sadzawka 2 small pond
nie-|mądry 165 unwise, silly <mądry ~ADJ:neg
rezydować 43 to reside
liceal|-ist|-ka 2 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
nakleić 223 to stick on =naklejać
przy-|ciskać 36 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 111 fierce, dogged
po-|lizać 746 to lick <lizać =lizać #a little
niewiniątko 54 (little) innocent <niewinny
kareta 21 carriage, coach
do-|sięgać 28 to reach <sięgać =dosięgnąć #as far as
roz-|mnożyć 439 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 138 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
rabarbar 27 rhubarb
komplet|-ować 82 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
odkręcać 36 to unscrew; to turn on (a tap) =odkręcić
stewardesa 6 air stewardess
grusza 23 pear tree
transpłciowy 0 transgender <płeć
język|-o-|znaw|-stwo 15 linguistics <język ~CMP:compound #language||know
w-|tyk|-ać 16 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
uzgadniać 36 to agree on, settle =uzgodnić
klepka 2 stave, floorboard
mleć 673 to grind, to mince (in everyday speech often mielić) =zemleć
schludny 5 neat, tidy
prze-|budow|-ywać 128 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
pojemny 5 capacious, roomy
sprzeczać 28 (się) to bicker
podkradać 25 to pilfer; (się) to sneak up =podkraść
humanistyka 22 the humanities
ujm|-ujący 20 charming, winning <ujmować ~PART:acy
więdnąć 904 to wither, wilt =zwiędnąć
trącić 338 to nudge, to touch lightly =trącać
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
wy-|szeptać 329 to whisper <szeptać =szeptać #out
ziewać 25 to yawn =ziewnąć
przecierać 25 to wipe; to wear through =przetrzeć
s-|kalecz|-enie 3 cut, small wound <skaleczyć ~NOM:vn
ciskać 25 to hurl
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
młyn|-arz 34 miller <młyn ~SFX:arz
od-|kurz|-yć 14 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #(faded)|run
warczeć 135 to growl =warknąć
tuczyć 877 to be fattening; to fatten =utuczyć
za-|przyjaźniać 25 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 809 to get dry, to dry =wyschnąć
bagietka 2 baguette
zatapiać 36 to sink; to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 2 trinket <błyskać ~NOM:ek
prze-|liter|-ować 90 to spell (out) <literować =literować #through
chwiać 519 to shake, sway; (się) to wobble
lw|-ica 23 lioness <lew ~SFX:fem
koł|-acz 57 round cake for feast days <koło ~SFX:tool
rozluźniać 16 to loosen; (się) to relax =rozluźnić
spójnik 17 conjunction
przy-|darzać 28 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf
u-|radow|-ać 66 to gladden, delight <radować =radować #make
prze-|chwalać 25 (się) to boast, show off <chwalić #too much
o-|puchnąć 229 to swell up <puchnąć =puchnąć #all around
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 230 to shake (once), to give a shake <trząść =potrząsać
osobn|-ość 8 (na osobności) in private <osobny ~SFX:osc
obgadywać 186 to talk (about somebody) behind their back =obgadać
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 25 to overcome =przezwyciężyć
łakomy 38 greedy (for food)
ś-|cier|-ka 2 cloth, dishcloth <ścierać ~NOM:ek
roz-|gryźć 454 to bite open; to figure out <gryźć #apart
rąbek 19 hem, edge
przypalać 36 to burn, singe =przypalić
hucz|-ny 5 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 2 pianist (a woman) <pianista ~SFX:fem
s-|treszczać 25 to summarise <streścić =streścić ~ASP:ipf
rozpinać 7 to undo, unbutton =rozpiąć
kreślić 384 to draw, to sketch =nakreślić
wypaczać 25 to warp, distort =wypaczyć
abstynent 45 teetotaller
kefir 27 kefir (a fermented milk drink)
po-|irytować 10 to irritate <irytować =irytować #done
wy-|korzen|-ić 91 to eradicate <korzeń #out|root|(verb)
roz-|bawi|-ony 46 amused <rozbawić ~PART:ny
po-|ganiać 51 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
ś-|cisz|-yć 14 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 10 to loosen
po-|zmywać 261 to do the washing-up <zmywać =zmywać ~ASP:pf
nie-|wy-|kształc|-ony 46 uneducated <wykształcony ~ADJ:neg
ochładzać 25 to cool; (się) to get colder =ochłodzić
lutnia 35 lute
do-|praw|-ić 287 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
tró|-ja 307 a three at school, a C (informal) <trzy #|(noun)
żonglować 103 to juggle
o-|patr|-ywać 128 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 85 to sprain, dislocate
wrzeciono 15 spindle
skinąć 154 to nod, beckon
przyimek 19 preposition
bełkot|-ać 497 to gabble, slur <bełkot #|(verb)
jedyn|-acz|-ka 2 only child (a girl) <jedynak ~SFX:fem
mejl 141 e-mail
s-|topnieć 210 to melt away <topnieć =topnieć #done
u-|nie-|waż|-n|-iać 25 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
wy-|leźć 478 to climb out, crawl out (informal) <leźć =wyłazić #out
nie-|łaska 22 disfavour, disgrace <łaska ~ADJ:neg
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
ślep|-iec 118 blind man <ślepy ~SFX:agent
nie-|po-|słusz|-ny 0 disobedient <posłuszny ~ADJ:neg
fig|-owy 0 fig <figa ~ADJ:owy
ciemn|-o-|niebieski 11 dark blue <niebieski ~CMP:compound #dark||blue
u-|siedzieć 890 to sit still <siedzieć #managing it|sit
pustoszyć 75 to lay waste <pusty =spustoszyć
u-|gośc|-ić 74 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 938 to derive; (się) to come (from: z) <wieść =wywodzić #out
szarlatan 63 charlatan, quack
pod-|słuchać 32 to overhear, eavesdrop on <słuchać =podsłuchiwać #secretly
za-|kwitać 80 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 699 to reply (literary) <rzec #back
nie-|wybacz|-alny 0 unforgivable <wybaczać ~ADJ:alny
star|-o-|mod|-ny 5 old-fashioned <moda ~CMP:compound #old||fashion
roz-|mow|-ny 5 talkative <rozmowa ~ADJ:ny
za-|kręcać 25 to turn off (a tap), to screw shut; to turn, to bend <zakręcić =zakręcić ~ASP:ipf
fotogeniczny 0 photogenic
wy-|płukać 465 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg
podejrz|-liwy 38 suspicious, mistrustful <podejrzewać ~ADJ:liwy #suspect
pożywny 5 nutritious
konfrontować 82 to confront, to compare =skonfrontować
rozwiewać 88 to scatter; to dispel (doubts) =rozwiać
siemię 326 seed (flax, hemp)
roz-|głaszać 36 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf
staran|-n|-ość 8 care, diligence <staranny ~SFX:osc
za-|pędzić 266 to drive (somewhere), chase <pędzić =zapędzać #to a place
wymazywać 128 to erase, rub out =wymazać
kursor 61 cursor
wy-|pracow|-ywać 128 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 106 to lower <niski =zniżać ~VRB:ić #down|low
rekonstruować 82 to reconstruct =zrekonstruować
bieg|-acz|-ka 2 runner (woman) <biegacz ~SFX:fem
kłak 17 tuft (of hair, of fur)
kapować 134 to get it, understand; to inform (on) (slang)
wnuczę 136 grandchild <wnuk
za-|ręcz|-ony 46 engaged (to be married) <zaręczyć ~PART:ny
bankrut|-ować 157 to go bankrupt <bankrut =zbankrutować ~VRB:ować
wy-|tresować 66 to train (an animal) <tresować =tresować #done
pod-|jadać 51 to nibble, snack <jeść #secretly
przy-|mus|-ić 93 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
golf|-ista 39 golfer <golf ~INTL:ista
potrącać 254 to jostle; to deduct =potrącić
przepełniać 28 to overfill =przepełnić
naklejać 110 to stick on <nakleić =nakleić
z-|mroz|-ić 979 to chill, freeze <mrozić =mrozić #done
za-|wozić 955 to take, drive (to a place) <wozić =zawieźć #to a place
mak|-owiec 148 poppy-seed cake <mak #|thing
z-|grzesz|-yć 89 to sin <grzeszyć =grzeszyć #done
prze-|wod|-nicz|-ka 2 guide (a woman) <przewodnik ~SFX:fem
marn|-ość 8 vanity, worthlessness <marny ~SFX:osc
na-|krzyczeć 289 to shout (at: na) <krzyczeć #onto
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
u-|tkać 32 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 14 to wrinkle, crease <marszczyć =marszczyć #done
upuszczać 25 to drop, let fall =upuścić
pasierbica 23 stepdaughter
podziewać 28 (się) to get to, to be (where?) <podziać =podziać
utykać 25 to limp
moc|-arz 34 strongman <moc ~SFX:arz
rdz|-ewieć 336 to rust <rdza =zardzewieć #rust
zaręczać 28 to vouch; (się) to get engaged =zaręczyć
po-|ślubiać 88 to marry, to wed <poślubić =poślubić ~ASP:ipf
bruksel|-ka 2 Brussels sprouts <Bruksela ~DIM:fn
szkic|-ownik 17 sketchbook <szkic ~SFX:nik
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
u-|mówi|-ony 46 having an appointment; arranged, agreed <umówić ~PART:ny
przeciw|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~CMP:compound #against|rain
pod-|wozić 738 to give a lift <wozić =podwieźć #up to
błyskać 108 to flash =błysnąć
ścielić 860 to make (a bed) =pościelić
roz-|mieszczać 36 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
kobyła 115 mare
chiń|-szcz|-yzna 107 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 5 eloquent
za-|drżeć 481 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|mrużyć 14 to screw up (one’s eyes) <mrużyć =mrużyć #done
z-|równ|-ywać 172 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 51 to be fussy <brzydki
prze-|mocz|-yć 14 to soak through <moczyć #through
zbawiać 51 to save, to redeem <zbawić =zbawić
wiater|-ek 24 light breeze <wiatr ~DIM:m
przełykać 25 to swallow =przełknąć
do-|noś|-ny 5 loud, resounding <donosić ~ADJ:ny #as far as|carry
trudz|-ić 875 to trouble; (się) to take the trouble <trud #|(verb)
roz-|pamięt|-ywać 172 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
za-|dręczać 51 to torment, plague <dręczyć #(faded)
ob-|gadać 105 to talk over; to talk (about somebody) behind their back <gadać =obgadywać #all around
wy-|egzekwować 76 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 201 to fly in <latać =wlecieć ~ASP:ipf #in
za-|walać 51 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 55 to drill (a hole) <wiercić =wiercić #out
po-|brudz|-ić 266 to make dirty, soil <brudzić =brudzić #done
za-|absorbować 10 to absorb <absorbować =absorbować #for keeps
przy-|piln|-ować 76 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
snob 63 snob
z-|więdnąć 983 to wither, wilt <więdnąć =więdnąć #done
pływ|-acz|-ka 2 swimmer (a woman) <pływak ~SFX:fem
wykwalifikowany 0 qualified, skilled
wkradać 28 (się) to creep in =wkraść
s-|policzk|-ować 10 to slap in the face <policzek ~VRB:ować #done|cheek
z-|gryźć 454 to bite through, to crack (a nut) <gryźć
mknąć 418 to speed along
suseł 844 ground squirrel (spać jak suseł: to sleep like a log)
wpędzać 25 to drive (into: w) =wpędzić
przy-|kręcić 55 to screw on <kręcić =przykręcać #onto
wz-|bronić 339 to forbid (formal) <bronić =wzbraniać #(faded)
za-|nurk|-ować 90 to dive <nurkować =nurkować #starting
wskrzeszać 25 to bring back to life =wskrzesić
splunąć 154 to spit <pluć
skunks 67 skunk
prząść 770 to spin (thread)
roztropny 5 prudent, sensible
koledż 64 college
za-|rumien|-ić 339 (się) to blush; to brown (of food) <rumienić =rumienić #done
rozpakowywać 186 to unpack, unwrap =rozpakować
powieści|-o-|pisarz 34 novelist <powieść ~CMP:compound #novel||writer
rozpostrzeć 456 to spread out
przy-|muszać 110 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf
komercja 1 commercialism
po-|instruować 66 to instruct <instruować =instruować ~ASP:pf
spłukiwać 832 to rinse off, flush =spłukać
portmonetka 2 purse (for coins)
sześć|-dziesiąt|-ka 2 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
cich|-nąć 522 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
jagnię 136 lamb (the animal)
od-|dzwan|-iać 28 to call back <dzwonić =oddzwonić #back|ring
kieszon|-k|-owiec 118 pickpocket <kieszonka ~SFX:agent
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
duszny 5 stuffy, close
u-|knuć 120 to hatch (a plot) <knuć =knuć #done
po-|spacer|-ować 90 to go for a stroll <spacerować #a while
gnieść 582 to crumple; to knead =zgnieść
kursywa 6 italics
po-|plam|-ić 287 to stain <plamić =plamić #all over
na-|sunąć 164 (się) to come to mind; to slide on, to pull (a cap) down <sunąć =nasuwać #onto
za-|prze-|stawać 950 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 8 sorrow, grief
łasy 0 greedy, partial (to: na)
powidła 761 plum butter, thick plum jam
kąsać 51 to bite =ukąsić
na-|pędzić 224 to drive; to give (someone a fright) <pędzić =napędzać #|drive
licz|-eb|-nik 17 numeral <liczba ~SFX:nik
roz-|zł|-ośc|-ić 457 to make angry; (się) to get angry <złościć =złościć #starting
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|ostrożny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 120 to pierce <kłuć #through
mżawka 2 drizzle
od-|wozić 701 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
dociec 246 to find out, to get to the bottom of =dociekać
u-|żądlić 227 to sting <żądlić =żądlić #done
prze-|świetlać 110 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf
za-|błądz|-ić 224 to lose one’s way <błądzić =błądzić #(faded)
tornister 180 satchel
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 139 to go rusty <rdzewieć =rdzewieć #over
z-|więd|-ły 48 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
opleść 320 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
dźgać 25 to stab, jab =dźgnąć
cykoria 1 chicory
kiszony 46 sour, pickled in brine
wy-|najd|-ować 387 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
przy-|słuch|-iwać 450 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
wyjrzeć 481 to look out
akt|-ówka 2 briefcase <akta ~SFX:owka #files|thing
wy-|doić 422 to milk <doić =doić #done
tresować 122 to train (an animal) =wytresować
za-|areszt|-ować 66 to arrest <aresztować =aresztować #done
wyładowywać 128 to unload =wyładować
u-|prać 889 to wash (clothes) <prać =prać #done
u-|zbrajać 36 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
umarzać 476 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 66 to prepare, to get ready <szykować =szykować ~ASP:pf
trącać 28 to nudge, to touch lightly =trącić
jęknąć 99 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 25 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 66 to amend (a law) <nowelizować =nowelizować ~ASP:pf
lunąć 164 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
schylić 330 to bow (one’s head); (się) to bend down =schylać
garnąć 571 (się) to cling (to), to be drawn (to)
z-|mocz|-yć 14 to wet, soak <moczyć =moczyć #done
grodzić 588 to fence =ogrodzić
za-|świadczać 108 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf
za-|marz|-ły 48 frozen <zamarznąć ~PART:ly #over|freeze|that has …
przestrzec 442 to warn (against: przed) =przestrzegać
feminista 39 feminist (a man)
wy-|gad|-any 0 glib, never lost for words <gadać ~PART:ny #out
schylać 51 to bow (one’s head); (się) to bend down =schylić
we-|tk|-nąć 85 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
wiwatować 147 to cheer
zrzekać 88 (się) to renounce, give up =zrzec
za-|tweet|-ować 90 to tweet <tweetować =tweetować ~ASP:pf
kłót|-liwy 38 quarrelsome <kłócić ~ADJ:liwy
sond|-ować 103 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 142 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
za-|kłopot|-any 0 embarrassed, puzzled <kłopot ~PART:ny #make|trouble
nie-|ostrożn|-ość 8 carelessness <ostrożność ~ADJ:neg
diabetyk 18 diabetic
skorek 113 earwig
z-|dmuchnąć 337 to blow out (a candle) <dmuchać #off
pn|-iak 17 tree stump <pień #|thing
pod-|kusić 433 to tempt <kusić #(faded)
po-|kruszyć 197 to crumble, to crush <kruszyć =kruszyć ~ASP:pf
leźć 651 to trudge, crawl (informal)
prze-|dłuż|-acz 57 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
z-|głod|-nieć 139 to get hungry <głodny ~VRB:eć #make
po-|syp|-ywać 186 to sprinkle <posypać =posypać ~ASP:ipf
falafel 379 falafel
rozsuwać 110 to draw apart, open (curtains) =rozsunąć
trut|-ka 2 poison (for rats) <truć ~NOM:ek
na-|ostrz|-yć 197 to sharpen <ostrzyć =ostrzyć #done
strach|-liwy 38 timid, easily scared <strach ~ADJ:liwy
tatuować 122 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
odgadywać 172 to guess (rightly) =odgadnąć
u-|lepić 287 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 161 quick
po-|puścić 440 to loosen; to let up <puścić =popuszczać #a little|let go
miauczeć 667 to miaow =zamiauczeć
stękać 51 to groan, to moan =stęknąć
schładzać 110 to chill, cool =schłodzić
po-|dept|-ać 431 to trample <deptać =deptać #all over|tread|(verb)
agrest 86 gooseberry
karcić 612 to scold, reprimand =skarcić
wz-|broni|-ony 46 forbidden (on signs) <wzbronić ~PART:ny
pod-|nóż|-ek 19 footstool <noga ~DIM:m #under|foot
sekund|-ka 2 a second, a moment <sekunda ~DIM:fn
krakać 632 to caw
widny 5 bright, well lit
uszczypnąć 77 to pinch <szczypać =szczypać
instruować 122 to instruct =poinstruować
wz-|gardzić 266 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 36 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
wy-|dąć 923 to puff out, to fill (a sail) <dąć #out|blow
żur 27 sour rye soup
perfekcjonista 39 perfectionist
w-|syp|-ywać 920 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
prosię 136 piglet
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 139 (się) to age, grow older <starzeć =starzeć #done
pisnąć 231 to give a squeak <piszczeć =piszczeć
żółk|-nąć 414 to turn yellow <żółty ~VRB:eć #yellow|become
wy-|prasować 66 to iron <prasować =prasować ~ASP:pf
rzodkiew 351 radish, daikon
piknik|-owy 0 picnic <piknik ~ADJ:owy
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
transformować 205 to transform
ustatkować 10 (się) to settle down
dokuczyć 106 to tease, to annoy; to give trouble =dokuczać
za-|wyć 150 to howl <wyć =wyć #starting
warknąć 99 to growl, snarl =warczeć
od-|żyw|-ić 42 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 119 to defrost, to thaw <mrozić =rozmrażać #un-
nad-|gonić 222 to catch up on <gonić =nadganiać #(faded)
pod-|lizać 735 (się) to suck up (to: DAT) <lizać =podlizywać #up
ceber 180 tub, wooden pail (old word)
przysunąć 164 to move closer =przysuwać
rozszczepiać 51 to split =rozszczepić
wy-|haftować 66 to embroider <haftować =haftować #done
ślep|-nąć 861 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 51 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 99 to kneel down =klękać
przy-|patrzyć 89 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 315 to advise against <radzić =odradzać #against
na-|boż|-ny 5 pious <bóg ~ADJ:ny #on|God
imperialista 39 imperialist
z-|restartować 76 to restart <restartować =restartować #done
łaskotki 126 being ticklish; tickling
bejsbol 347 baseball
wrzasnąć 231 to yell out =wrzeszczeć
alkohol|-icz|-ka 2 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 292 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 19 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:compound #two|thousand
do-|ręcz|-ać 80 to deliver, hand over <ręka =doręczyć #to someone||(verb)
pod-|kraść 432 to pilfer; (się) to sneak up <kraść =podkradać #secretly
firan|-a 6 net curtain (large) <firanka
wy-|syp|-ywać 228 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 28 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
s-|kombinować 90 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
z-|ekran|-izować 66 to film (a book) <ekranizować =ekranizować #done
moskitiera 26 mosquito net
urażać 28 to offend, to hurt <urazić =urazić
roztargniony 46 absent-minded
przelewki 126 (to nie przelewki) this is no joke
ochot|-nicz|-ka 2 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 10 to filter <filtrować =filtrować #through
umartwiać 51 to mortify; (się) to fret <martwić
przy-|patr|-ywać 285 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 749 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
huśtać 51 to swing, rock
lud|-ny 5 populous, crowded <lud ~ADJ:ny
za-|telefon|-ować 90 to telephone, to call <telefonować =telefonować #done
przykręcać 110 to screw on =przykręcić
wy-|krzyk|-nąć 99 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
obibok 169 idler, layabout
za-|po-|czątkow|-ywać 285 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
zrzędzić 981 to grumble, nag
za-|mach|-nąć 99 (się) to swing (at) <machnąć #behind
kas|-ownik 17 ticket validator <kasować ~SFX:nik
na-|chylać 51 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf
prze-|ciec 246 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
nastrajać 28 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 774 to have a bite, to snack <kąsać #a little
za-|nucić 338 to hum (a tune) <nucić =nucić #starting
sknera 451 miser (informal)
rozbawiać 28 to amuse, make laugh =rozbawić
słon|-ica 23 female elephant <słoń ~SFX:fem
ś-|ciekać 108 to drip, to run down <ściec =ściec ~ASP:ipf
zapędzać 28 to drive (somewhere), chase =zapędzić
roz-|prost|-ować 10 to straighten, stretch (one’s legs) <prosty ~VRB:ić #apart|straight|make
za-|gospodarow|-ywać 455 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
wyświadczyć 14 to do (somebody a favour) =wyświadczać
farmaceut|-ka 2 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 25 to seek (advice) <sięgać =zasięgnąć #(faded)
daltonista 39 colour-blind person
za-|improwizować 66 to improvise <improwizować =improwizować #done
korumpować 134 to corrupt =skorumpować
merdać 28 to wag (its tail)
za-|tłocz|-ony 46 crowded <tłok ~PART:ny #full|crowd
pod-|pi|-ty 60 tipsy <pić ~PART:ny #a little|drink
z-|dzwonić 247 (się) to talk on the phone, give each other a ring <dzwonić #together
zasunąć 164 to draw, close (curtains, a bolt) =zasuwać
za-|manifest|-ować 76 to demonstrate, to show <manifestować =manifestować ~ASP:pf
blefować 134 to bluff
ob-|wiesić 424 to hang (something) all round, to deck <wieszać =obwieszać
przy-|rastać 28 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
od-|cedzić 315 to strain, to drain (pasta) <cedzić =odcedzać #away
za-|pożyczać 25 to borrow (a word, an idea); (się) to run into debt <pożyczać =zapożyczyć #(faded)
roz-|głos|-ić 433 to spread (news), to make public <głosić =rozgłaszać #to many
za-|kpić 233 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 108 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 25 to infect, to contaminate <zakazić =zakazić
rozsunąć 97 to draw apart, open (curtains) =rozsuwać
po-|siać 318 to sow, to spread <siać =siać ~ASP:pf
po-|bujać 121 to rock for a while <bujać =bujać ~ASP:pf
maszynistka 2 typist <maszyna
wy-|meldować 76 (się) to check out <meldować =wymeldowywać #out
pustoszeć 336 to empty, become deserted <pusty =opustoszeć
zdyszany 0 out of breath
czepić 242 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 26 tempura
chybiać 88 to miss (a target) =chybić
za-|pomin|-al|-ski 11 forgetful <zapominać #behind|remember||given to …
separować 214 to separate =odseparować
synoptyk 18 weather forecaster
ze-|mleć 964 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
za-|chichotać 329 to giggle <chichotać =chichotać #starting
za-|piać 269 to crow <piać =piać #starting
wy-|głup|-ić 242 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
po-|sil|-ić 330 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłonić 247 (się) to bow; to greet =kłaniać
roz-|mijać 28 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 943 to blow (a horn) <dąć #starting|blow
kłapać 376 to snap, to flap
za-|meldowa|-nie 311 registration of residence <zameldować ~NOM:vn
suwać 28 to slide, to shuffle
sznur|-ować 122 to lace up <sznur =zasznurować ~VRB:ować
zaludniać 51 to populate =zaludnić
śnież|-yć 470 to snow <śnieg ~VRB:ić #snow
s-|karcić 268 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 28 to sadden; (się) to become sad <smucić =zasmucić #done|sadden|(verb)
roz-|mrażać 51 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf
restartować 134 to restart =zrestartować
u-|tyć 150 to put on weight <tyć =tyć #make
buchnąć 99 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 944 to whistle <gwizdać =gwizdać #starting
nowelizować 689 to amend (a law) =znowelizować
zelżeć 139 to ease off, let up
rehabilitować 377 to rehabilitate =zrehabilitować
za-|grzmieć 482 to thunder (once), to boom <grzmieć =grzmieć #suddenly
za-|drwić 233 to mock, jeer (at: z) <drwić =drwić #done
za-|ciekawiać 28 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf
do-|słyszeć 289 to catch, hear properly <słyszeć #as far as
po-|farb|-ować 66 to dye <farbować =farbować #done
odraczać 51 to postpone, adjourn =odroczyć
mrużyć 259 to screw up (one’s eyes) =zmrużyć
prze-|zwać 779 to call names, to nickname <zwać =przezywać #against
haust 86 gulp
do-|kańczać 88 to finish, to complete <dokończyć =dokończyć ~ASP:ipf
samoobsługa 49 self-service <obsługa
za-|my|-dl|-ić 421 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
przysuwać 88 to move closer =przysunąć
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 121 to bark, give a bark <szczekać =szczekać ~ASP:pf
uniezależniać 88 to make independent =uniezależnić
dozwalać 28 to allow, to permit <dozwolić =dozwolić
par|-o-|statek 24 steamship <statek ~CMP:compound #steam||ship
ś-|ciemn|-ić 316 to darken; to fib (informal); (się) to get dark <ciemny =ściemniać ~VRB:ić
strzykać 28 to squirt; to twinge
po-|czerwien|-ieć 139 to go red, flush <czerwienieć =czerwienieć #done
wagar|-ować 134 to play truant <wagary ~VRB:ować
ze-|złościć 457 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 28 to agitate, outrage =wzburzyć
plunąć 164 to spit <pluć =pluć
po-|puszczać 28 to loosen; to let up <puszczać =popuścić #a little|let go
do-|prawiać 110 to season (food) <doprawić =doprawić ~ASP:ipf
gwar|-ny 5 noisy, bustling <gwar ~ADJ:ny
mam|-iny 0 mum’s <mama #mum|of …
ideogram 4 ideogram
s-|tchórz|-yć 89 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 134 to spell <litera =przeliterować ~VRB:ować
wy-|smaż|-ony 46 well-done (of meat) <smażyć ~PART:ny #done
wzdrygnąć 99 (się) to flinch, shudder =wzdrygać
zaplatać 51 to braid, to weave =zapleść
za-|budow|-ywać 128 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
po-|pieścić 440 to caress <pieścić =pieścić ~ASP:pf
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
wryty 60 (jak wryty) rooted to the spot
za-|pleść 320 to braid, to weave <pleść =pleść ~ASP:pf
podwijać 28 to roll up, tuck up =podwinąć
po-|silać 28 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf
esperant|-ysta 39 Esperantist <esperanto ~INTL:ista
za-|strajk|-ować 90 to go on strike <strajkować =strajkować #starting
za-|skarżać 51 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf
na-|wyk|-nąć 142 to get used to =nawykać #into the habit|used to|(verb)
dojadać 28 to finish eating =dojeść
ekran|-izować 377 to film (a book) <ekran =zekranizować ~VRB:ować
roz-|minąć 164 (się) to miss each other; to diverge <minąć =rozmijać #apart
u-|farb|-ować 66 to dye <farbować =farbować #done
wy-|dobrz|-eć 139 to get better, recover <dobry ~VRB:eć #to the end
kociątko 54 little kitten <kot
wzdrygać 28 (się) to flinch, shudder =wzdrygnąć
od-|cedzać 51 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 66 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 285 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 186 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 134 to count, to reckon (old word)
imigrować 157 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sond|-ować 90 to probe, to sound out <sondować =sondować ~ASP:pf
wy-|klin|-ać 28 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
zmierzchać 28 (się) to get dark, at dusk
od-|działać 121 to affect, to have an effect (on: na) <działać =oddziaływać
wymeldowywać 201 (się) to check out =wymeldować
prze-|gapiać 28 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 89 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 28 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 445 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
do-|jeść 549 to finish eating <jeść =dojadać #to the end
żądlić 987 to sting =użądlić
wyświadczać 28 to do (somebody a favour) =wyświadczyć
dżonka 2 junk (a Chinese boat)
prze-|sol|-ić 292 to put too much salt in <solić #too much
u-|tuczyć 197 to fatten <tuczyć =tuczyć #done
otrząsać 28 (się) to shake off, recover (from: z) =otrząsnąć
zmorzyć 978 to overcome (of sleep)
o-|gradzać 51 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
wy-|kolej|-ać 28 to derail <kolej =wykoleić #out|track|(verb)
po-|łaskotać 329 to tickle <łaskotać =łaskotać #a little
roz-|pogodz|-ić 795 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 28 to turn down (the sound) =ściszyć
zaćmiewać 28 to eclipse, outshine <zaćmić =zaćmić
o-|dzi|-ewać 28 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 90 to keep an eye on for a while <pilnować #a while
skażać 51 to contaminate =skazić
za-|gotow|-ywać 201 to bring to the boil <zagotować =zagotować ~ASP:ipf
cedzić 280 to strain; to drawl
esperan|-cki 11 Esperanto <esperanto ~ADJ:ski
guzdrać 28 (się) to dawdle
mebl|-ować 308 to furnish <mebel =umeblować ~VRB:ować
nadganiać 28 to catch up on =nadgonić
na-|my|-dl|-ić 421 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|wykać 28 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wieszać 28 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 280 to lead round, to outline <wodzić #around
o-|sol|-ony 46 salted <sól #||(adjective)
postrzec 442 to perceive =postrzegać
prywat|-yzować 308 to privatise <prywatny =sprywatyzować ~VRB:ować
prze-|ocz|-ać 28 to overlook <oko =przeoczyć #past||(verb)
przeważny 0 predominant
przeziębiać 28 (się) to catch a cold <przeziębić =przeziębić
rozpogadzać 28 (się) to clear up (of the weather) =rozpogodzić
rzezać 28 to cut, to carve (old word)
stęk|-nąć 99 to give a groan <stękać =stękać ~VRB:once #groan
ś-|ciec 246 to drip, to run down <ciec =ściekać
za-|czerp|-ywać 201 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 289 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 121 to blink <mrugać =mrugać #starting
za-|skrzypieć 474 to creak, squeak <skrzypieć =skrzypieć #starting
za-|świecać 28 to switch on (a light) <zaświecić =zaświecić ~ASP:ipf
za-|zięb|-iać 28 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 233 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 3 a cold <zaziębić ~NOM:vn
`,
families: `
trzeci 52
czwarty 60
piąty 60
szósty 79
siódmy 0
ósmy 993
dziewiąty 60
dziesiąty 60
jedenasty 79
dwunasty 79
piętnasty 79
dwudziesty 79
pięćdziesiąty 60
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
artysta 39
dentysta 39
okulista 39
gitarzysta 39
pianista 39
rowerzysta 39
motocyklista 39
programista 39
specjalista 39
recepcjonista 39
hazardzista 39
służbista 39
optymista 39
egoista 39
optymizm 4
egoizm 4
alkoholizm 4
rasizm 4
organizm 4
patriotyzm 4
komunizm 4
fizyka 22
fizyk 18
polityka 22
polityk 18
muzyk 18
informatyka 22
informatyk 18
historyk 18
elektryk 18
mechanik 18
technika 22
fabryka 22
praktyka 22
krytyka 22
psychologia 1
psycholog 344
biolog 994
kardiolog 181
geografia 1
fotograf 53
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
wtorek 24
czwartek 24
luty 995
kwiecień 996
czerwiec 148
lipiec 148
sierpień 264
wrzesień 416
październik 17
listopad 417
grudzień 997
wigilia 1
opłatek 19
kolęda 33
pasterka 2
choinka 2
sylwester 400
żyletka 2
adidasy 87
ksero 998
król 92
krawat 327
indyk 59
finka 2
japonki 126
węgierka 2
kajzerka 2
sylwetka 2
mecenas 63
judasz 347
pomidor 61
kalafior 61
szlafrok 17
wihajster 180
rynek 24
ratusz 57
burmistrz 92
kantor 27
dywan 4
parasol 141
szlachta 21
żegnać 7
obcas 65
warsztat 9
sztuka 22
ogórek 19
kanapka 2
lunatyk 18
karawan 4
paragon 4
prezerwatywa 6
lektura 26
dres 4
pasta 221
data 21
transparent 9
magazyn 4
recepta 21
angina 6
baton 999
kran 4
hazard 30
konfident 45
kamera 26
smoking 13
fart 473
but 144
post 86
wyjście 29
wejście 29
przejście 29
podejście 29
wschód 71
zachód 71
przychód 71
dochód 71
schody 87
obchody 87
chodnik 17
przechodzień 1000
pochodzenie 3
wyjazd 129
przyjazd 129
odjazd 129
dojazd 129
przejazd 129
zjazd 129
wjazd 129
objazd 129
najazd 129
pojazd 129
jazda 389
zajazd 129
podjazd 129
wniosek 24
donos 4
przenośnia 35
przenośny 0
nosze 1001
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 486
pisarz 34
pisemny 0
rękopis 4
czasopismo 486
popis 4
zadanie 3
zdanie 3
wydanie 3
podanie 3
dodatek 24
wydatek 24
sprzedaż 72
dane 1002
sprzedawca 41
nadawca 41
podatek 24
wydawca 41
przydatny 5
układ 30
wykład 30
przekład 30
zakład 30
skład 30
rozkład 30
wkład 30
przykład 30
wykładowca 41
zakładka 2
okładka 2
odpowiedź 200
opowiadanie 3
rozmowa 95
zamówienie 3
wymowa 95
umowa 95
wypowiedź 200
zapowiedź 200
mowa 95
zmowa 95
wymówka 2
wybory 87
zbiór 83
odbiór 83
ubranie 3
przebranie 3
odbiorca 41
zebranie 3
powstanie 3
postój 487
stan 4
stanowisko 62
rozstanie 3
odkrycie 29
pokrywka 2
kryjówka 2
napój 98
picie 29
pijany 0
pijak 18
napiwek 24
przeżycie 29
żywy 38
żywność 8
użytkownik 18
odbicie 29
rozbitek 70
zabójca 41
boisko 62
przebój 98
podbój 98
nabój 487
wybój 98
dowód 71
przewód 71
przewodnik 18
bezprzewodowy 0
rozwód 71
zawód 71
powód 71
wprowadzenie 3
przeprowadzka 2
zawody 87
zawodnik 18
wojewoda 488
województwo 15
myśl 1003
pomysł 177
wymysł 177
przemysł 177
domysł 177
namysł 177
zmysł 177
umysł 177
bezmyślny 0
przesyłka 2
wysyłka 2
poseł 1004
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 35
płynny 5
wyciąg 13
ciąg 13
przeciąg 13
ściąga 49
czytanie 3
czytelnik 18
czytelnia 35
czytelny 5
nieczytelny 0
robota 358
robotnik 18
zarobki 467
wyrób 204
przeróbka 2
podróbka 2
wygląd 30
przegląd 30
przeglądarka 2
pogląd 30
światopogląd 30
wgląd 30
zakupy 87
wykup 4
kupiec 118
przekupny 0
okup 4
uczeń 1005
nauka 22
naukowiec 118
uczelnia 35
nauczka 2
mydło 114
zmywarka 2
myjnia 35
umywalka 2
mycie 29
przesiadka 2
osiedle 321
posiedzenie 3
siedzenie 3
siedziba 6
posada 33
zasada 33
przesada 33
obsada 33
osada 33
osad 30
sad 30
postawa 6
wystawa 6
przedstawienie 3
przedstawiciel 117
ustawa 6
dostawa 6
nastawienie 3
podstawa 6
podstawowy 0
zestaw 4
przystawka 2
stawka 2
występ 4
następny 0
następca 41
wstęp 4
przystępny 5
zastępca 41
postęp 4
ustępstwo 15
odstęp 4
dostęp 4
dostępny 5
podstęp 4
podstępny 5
przestępca 41
przestępstwo 15
przestępny 0
bieg 13
przebieg 13
zbieg 169
zabieg 13
obieg 13
ubiegły 48
biegacz 34
biegły 151
biegun 65
biegunka 2
rzut 9
rzutnik 17
wyrzut 9
odrzutowiec 148
zarzut 9
narzuta 21
przerzutka 2
rozrzutny 5
zrzutka 2
wypadek 24
przypadek 19
przypadkowy 0
spadek 24
upadek 24
wpadka 2
napad 30
odpady 87
opady 87
spadochron 4
powrót 235
zwrot 9
zwrotka 2
zwrotnik 17
odwrót 235
odwrotny 0
przewrót 235
wywrotka 2
zawrót 235
obrót 235
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 2
nalewka 2
polewa 6
ulewa 6
lejek 19
utrzymanie 3
zajęcie 29
przyjęcie 29
przyjemny 5
przyjemność 8
wyjątek 24
pojęcie 29
pojemnik 17
ujemny 0
wynajem 1006
pokaz 4
wskazówka 2
okaz 4
wykaz 4
przekaz 4
zakaz 4
nakaz 4
rozkaz 4
kazanie 3
przykazanie 3
ułamek 19
odłamek 19
przełom 4
załamanie 3
włamanie 3
włamywacz 34
odcinek 19
wycinek 19
przecinek 19
cięcie 29
związek 24
rozwiązanie 3
obowiązek 24
obowiązkowy 0
więzień 1007
więzienie 3
więź 200
wiązanka 2
połączenie 3
włącznik 17
załącznik 17
łącznik 17
łącze 96
podział 40
oddział 40
wydział 40
rozdział 40
przedział 40
przydział 40
udział 40
dział 40
działka 2
dzielnica 23
zmiana 6
zmienny 5
zamiana 6
zamiennik 17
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
uznanie 3
wyznanie 3
zeznanie 3
znawca 41
znak 13
znaczenie 3
przeznaczenie 3
znaczek 19
odznaka 22
oznaka 22
jednoznaczny 0
wspomnienie 3
upominek 24
niezapomniany 0
pomnik 17
pamięć 8
pamiątka 2
pamiętnik 17
prawy 38
prawo 15
prawda 33
prawnik 18
poprawny 5
sprawny 5
poprawka 2
naprawa 6
sprawa 6
sprawca 41
wyprawa 6
przyprawa 6
odprawa 1008
uprawa 6
oprawa 6
przeprawa 6
rozprawa 6
wprawa 6
ród 71
odrodzenie 3
rodzice 1009
rodzina 6
rodzinny 0
rodzeństwo 15
rodzaj 64
naród 71
narodowy 0
przyroda 102
uroda 33
poród 71
rodak 18
gra 392
gracz 34
nagranie 3
wygrana 149
rozgrywka 2
dogrywka 2
początek 24
początkowy 0
początkujący 20
domek 24
domowy 0
domownik 18
bezdomny 0
domator 31
rączka 2
ręczny 0
ręcznik 17
rękaw 65
rękawiczka 2
nóżka 2
nożny 0
nogawka 2
głowa 95
główka 2
główny 5
łamigłówka 2
kawiarnia 35
kawka 2
kawowy 0
kawiarka 2
księga 449
książeczka 2
księgarnia 35
księgowy 0
księgowość 8
lód 71
lody 87
lodowisko 62
lodowaty 60
lodowiec 148
lodziarnia 35
wódka 2
wodny 0
wodnisty 79
podwodny 0
wodospad 30
piekarz 34
piekarnia 35
piekarnik 17
pieczywo 15
pieczony 46
lek 13
lekarstwo 15
młodość 8
młodzież 72
młodziutki 11
starość 8
starzec 1010
staruszek 70
czysty 104
czystość 8
nieczysty 79
biel 245
białawy 0
białko 54
ziemia 1011
ziemniak 190
ziemski 11
podziemny 0
cudzoziemiec 118
słońce 69
słoneczko 54
słoneczny 5
słonecznik 17
pracownik 18
pracownia 35
pracowity 111
pracodawca 41
bezrobotny 0
gotowanie 3
gotowany 0
gotówka 2
Polka 2
polszczyzna 107
kwiaciarnia 35
cukiernia 35
sypialnia 35
jadalnia 35
pralnia 35
poczekalnia 35
przebieralnia 35
wypożyczalnia 35
kopalnia 35
lotnisko 62
kąpielisko 62
targowisko 62
ognisko 62
schronisko 62
środowisko 62
psisko 62
kocisko 62
chłopisko 1012
domisko 62
psina 6
pralka 2
drukarka 2
ładowarka 2
koparka 2
suszarka 2
wyszukiwarka 2
odkurzacz 57
otwieracz 57
zapalniczka 2
budzik 17
czajnik 17
kucharz 34
malarz 34
bramkarz 34
ogrodnik 18
kierownik 18
urzędnik 18
rolnik 18
rolnictwo 15
słuchacz 34
tłumacz 34
właściciel 117
kierowniczka 2
sprzedawczyni 203
koleżanka 2
przyjaciółka 2
królowa 149
Amerykanin 312
Amerykanka 2
Warszawiak 18
Krakowianin 170
Niemiec 118
mieszkaniec 220
Europejczyk 18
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
małżeństwo 15
sąsiedztwo 15
lenistwo 15
kotek 113
piesek 113
stolik 17
kluczyk 17
kwiatek 19
okienko 54
piwko 54
kartka 2
łyżeczka 2
serduszko 54
jabłuszko 54
oczko 54
myszka 2
Janek 70
Gosia 208
Kuba 1013
Bartek 70
Ola 378
Basia 208
Zosia 208
Wojtek 70
Ania 208
mamusia 1014
tatuś 1015
pomidorowa 232
ogórkowa 232
grzybowa 232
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
brodaty 60
skrzydlaty 60
piaszczysty 79
mglisty 104
górzysty 104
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
najlepszy 137
malutki 11
cichutki 11
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 20
latający 20
pracujący 20
interesujący 20
męczący 20
niepalący 20
wierzący 20
tonący 20
płaczący 20
zamknięty 60
otwarty 60
smażony 46
zepsuty 60
listonosz 34
śrubokręt 327
korkociąg 13
gwiazdozbiór 83
językoznawca 41
krwiodawca 41
Wielkanoc 72
wszechświat 1016
popołudnie 69
przedpołudnie 69
przedwojenny 0
powojenny 0
przedszkole 321
przedpokój 436
przedmieście 29
podziemie 69
podręcznik 17
zagranica 23
zagraniczny 0
Pomorze 96
współpraca 23
współlokator 31
pradziadek 70
prawnuk 169
arcydzieło 375
nadwaga 49
nadgodziny 94
przeciwbólowy 0
mianownik 17
dopełniacz 57
celownik 17
biernik 17
narzędnik 17
miejscownik 17
wołacz 57
rzeczownik 17
czasownik 17
przymiotnik 17
przysłówek 19
zaimek 19
podmiot 9
przedmiot 9
taki 11
niektóry 165
nijaki 11
wszelki 11
wszechstronny 5
wszechmogący 20
powszechny 5
powszedni 276
jakość 8
ilość 8
bylejakość 8
nicość 8
tożsamość 8
nikczemny 5
podstawówka 2
komórka 2
ciężarówka 2
mikrofalówka 2
pocztówka 2
żarówka 2
drożdżówka 2
kablówka 2
siatkówka 2
koszykówka 2
pomidorówka 2
osiemnastka 2
parapetówka 2
śpioch 92
leniuch 92
łasuch 1017
maluch 212
kłamczuch 92
pieszczoch 92
grubas 63
brudas 63
mądrala 1
gaduła 115
cwaniak 18
dzieciak 1018
biedak 18
nudziarz 34
szczęściarz 34
pechowiec 118
prośba 1019
groźba 1020
służba 6
liczba 6
wróżba 6
rzeźba 6
modlitwa 6
bitwa 281
gonitwa 6
ratunek 24
kierunek 24
szacunek 24
pakunek 24
podarunek 24
poczęstunek 24
opatrunek 24
wołowina 6
wieprzowina 6
cielęcina 6
baranina 6
jagnięcina 6
dziczyzna 107
angielszczyzna 107
ojczyzna 107
drożyzna 107
starzyzna 107
bielizna 107
równina 6
nizina 6
kocię 136
kociak 59
szczeniak 59
kurczę 136
kurczak 59
kaczątko 54
lwiątko 54
słoniątko 54
niedźwiadek 113
pisklę 136
zwierzę 136
niemowlę 136
psi 52
koci 52
ptasi 52
wilczy 20
lwi 52
krowi 52
kozi 52
kurzy 20
rybi 52
lisi 52
koński 11
żółwi 52
boży 20
żartować 275
nocować 43
planować 12
kopiować 12
telefonować 43
parkować 43
głodować 205
skanować 12
lajkować 134
królować 205
panować 43
całować 12
żałować 103
darować 82
realizować 12
krzyknąć 99
kichnąć 77
mrugnąć 77
machnąć 77
kliknąć 77
kopnąć 85
stuknąć 85
ziewnąć 77
dmuchnąć 77
szepnąć 99
dotknąć 85
trzasnąć 230
zerknąć 77
błysnąć 231
bywać 25
miewać 28
jadać 110
sypiać 25
pijać 484
czytywać 201
widywać 128
chadzać 28
siadywać 201
wieszać 7
powiesić 93
sadzać 476
poić 1021
topić 160
gasić 213
mrozić 1022
uśpić 37
gubić 160
dorosły 469
zmarły 48
przyszły 48
zeszły 48
były 48
dojrzały 124
zgniły 48
zardzewiały 48
ocalały 48
trwały 124
upadły 48
doskonały 124
dwuletni 52
pięcioletni 52
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 144
dwukropek 19
półwysep 1023
południe 69
północ 72
stulecie 69
tysiąclecie 69
stokrotka 2
stonoga 219
golibroda 488
dusigrosz 34
wiercipięta 21
włóczykij 101
obieżyświat 271
pędziwiatr 131
pasikonik 59
zawalidroga 219
czyścibut 45
mąciwoda 102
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
apelować bankrutować bazować bać biec biegać bieleć blefować boleć braknąć brzmieć buchać być błyskać błyszczeć błądzić błąkać chichotać chodzić
chorować chrapać chudnąć chybiać cichnąć ciec ciemnieć ciążyć czerwienieć czołgać czuwać dbać delektować dobiec dobiegać dodzwonić dojechać dojeżdżać
dojrzewać dojrzeć dojść dokuczać dokuczyć dolegać domagać domyślić dopomóc dopłynąć dopływać dorastać dorównywać dotyczyć dowiadywać dowiedzieć
dozwalać drgać drgnąć drwić drzemać drżeć działać dziękować dzwonić dążyć eksperymentować eksplodować emigrować ewoluować fantazjować flirtować
funkcjonować gapić gasnąć ginąć gnić gospodarować graniczyć gratulować grozić grzeszyć grzmieć guzdrać hałasować igrać imigrować imponować imprezować
ingerować interweniować istnieć iść jawić jechać jeździć jąkać jęczeć jęknąć kandydować kapać kaszlać kaszleć kazać kibicować kichać klaskać klęczeć
klękać klęknąć konkurować korespondować korzystać kpić krakać kroczyć krzyczeć krążyć kuleć kursować kwitnąć kłaniać kłapać latać lecieć leźć leżeć
lądować lękać maleć marudzić marznąć mawiać mdleć merdać miauczeć mieszkać migotać migrować milczeć mknąć modlić mrugać musieć myśleć myślić móc
młodnieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najść nakrzyczeć nalegać
należeć namyślać namyślić napłynąć napływać narzekać nastawać nastać nastąpić następować natrafiać natrafić nawykać nawyknąć naśmiewać niknąć nurkować
obawiać obejść obfitować ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać
odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć odpłynąć odpływać odrzec odzywać odżywać odżyć opiekować opustoszeć osiadać
osiąść oszaleć osłabnąć oślepnąć ożywać ożyć pachnieć padać panikować patrzeć patrzyć paść piszczeć piąć plotkować plunąć pluć pobiec pobiegać pobyć
pochodzić poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać podjeżdżać podlegać podlizać podlizywać podobać podpadać podpłynąć
podpływać podróżować podskakiwać podskoczyć podziękować podążać podążyć pogadać pogratulować pograć pojawiać pojawić pojechać pojeździć polec polecieć
polegać polować pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować popłacać popłakać popłynąć popływać
porozmawiać porozumiewać porozumieć posiedzieć poskarżyć poskutkować pospacerować pospać postarać postarzeć postąpić postępować posługiwać posłużyć
potknąć potrwać powiać powiewać powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić pościć
poślizgnąć pośmiać pracować promieniować przechadzać przechodzić przeciekać przeciwdziałać przeczyć przedostawać przedostać przejść przemawiać
przemijać przeminąć przemknąć przemówić przepadać przepaść przesiadać przesiąść przestać przeszkadzać przeszkodzić przewodniczyć przybiec przybiegać
przybywać przybyć przychodzić przydarzać przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać przyjrzeć przyjść przylatywać przylecieć przynależeć
przypadać przypatrywać przypatrzyć przypaść przypłynąć przypływać przyrastać przystanąć przystawać przystać przystąpić przystępować przysłuchiwać
przysługiwać przysłużyć przytrafiać przytrafić przytyć przywyknąć puchnąć pukać pustoszeć pójść pękać płakać płonąć płynąć pływać rdzewieć reagować
rezydować rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć rozejść rozglądać rozkazać rozkazywać rozkwitać rozmawiać rozmijać rozminąć
rozmyślać rozpaczać rozpadać rozpływać rozstawać rozstać rozumować runąć ryczeć rywalizować ryzykować ręczyć schnąć schodzić schudnąć siadać siedzieć
sikać siwieć siąść sięgać sięgnąć skakać skinąć skoczyć skorzystać skrzypieć skutkować skłamać spacerować spadać spać spaść splunąć spoczywać spocząć
spodobać spoglądać spojrzeć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać stanąć starać starczać starczyć
startować starzeć stawać stać stchórzyć stopnieć strajkować strzykać stygnąć stąpać stąpić stękać stęknąć swędzieć szaleć szczekać szczękać szkodzić
szumieć słabnąć służyć słynąć tchórzyć tkwić tonąć topnieć towarzyszyć troszczyć trudnić trwać tweetować twierdzić tyć tęsknić uchodzić ucichnąć uciec
uciekać uczestniczyć ufać ujść ukłonić ulec ulegać ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać uprzeć upłynąć upływać
usiedzieć usiąść usiłować usnąć ustawać ustać utknąć utonąć utyć uwierzyć uśmiechać użalać wagarować walczyć warczeć wariować warknąć wbiec wbiegać
wchodzić wejść westchnąć wiać widnieć wierzyć wisieć wiwatować więdnąć wjechać wjeżdżać wkraczać wkradać wkraść wkroczyć wkupić wkupywać wlatywać
wlecieć wleźć wojować woleć wpadać wpłynąć wpływać wrzasnąć wrzeszczeć wrzeć wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować
wstawać wstać wstąpić wstępować wybiec wybiegać wybrzydzać wybuchać wybuchnąć wychodzić wyciec wyciekać wydarzać wydobrzeć wyemigrować wygasać
wygasnąć wygłupiać wygłupić wyjechać wyjrzeć wyjść wykraczać wylecieć wyleźć wylądować wymierać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść
wypłynąć wypływać wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysypiać wyzdrowieć wyć wyłazić
wzbierać wzdychać wzejść wzrastać wzrosnąć wątpić wędkować wędrować włazić zaapelować zabiegać zaboleć zabraknąć zabrzmieć zabłysnąć zabłądzić
zachichotać zachodzić zachorować zaczekać zadrwić zadrżeć zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć zagłosować zaimponować zaistnieć
zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć zamiauczeć zamilknąć zamrugać zanikać zaniknąć zanurkować zaopiekować zaowocować zapadać
zapanować zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć zardzewieć zareagować zaryzykować zasiadać zasiąść zaskrzypieć zasnąć zastrajkować
zasypiać zaszczekać zaszkodzić zasługiwać zatelefonować zatroszczyć zatweetować zaufać zawahać zawyć zaśmiać zażartować zbiec zbiegać zdechnąć zdołać
zdrowieć zdrzemnąć zdychać zdzwonić zdążać zdążyć zejść zelżeć zemdleć zemrzeć zerkać zestarzeć zezwalać zezwolić zgadzać zgasnąć zginąć zgnić
zgrzeszyć zgłodnieć ziewać zjawiać zmaleć zmartwychwstać zmierzchać znikać zniknąć zostawać zostać zrzec zrzekać zrzędzić zsiadać zwariować zwisać
zwyknąć zżywać ćwierkać łazić łysieć ściec ściekać ślepnąć ślizgać śmiać śmierdzieć świecić żalić żebrać żeglować życzyć żyć żółknąć
`,
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
acz albeit, though
aczkolwiek although, albeit (formal)
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agres|-ywn|-ie aggressively <agresywny ~ADV:o #|of …
aha aha, I see; oh yes
aktu|-aln|-ie currently, at present <aktualny ~ADV:o
akt|-ywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
ambit|-n|-ie ambitiously <ambitny ~ADV:o
amen amen
analogicznie similarly, by analogy
anonim|-ow|-o anonymously <anonimowy ~ADV:o #anonymous person
apsik achoo!
aroganc|-k|-o arrogantly <arogancki ~ADV:o
art|-yst|-yczn|-ie artistically <artystyczny ~ADV:o
atrakc|-yjn|-ie attractively <atrakcyjny ~ADV:o
audio audio
autentyczn|-ie genuinely, really <autentyczny ~ADV:o
automat|-yczn|-ie automatically <automatyczny ~ADV:o #automatic machine
awar|-yjn|-ie in an emergency <awaryjny ~ADV:o
ażeby so that, in order to
bad|-awcz|-o searchingly <badawczy ~ADV:o
bez-|błęd|-n|-ie without a mistake <bezbłędny ~ADV:o
bez-|kar|-n|-ie with impunity <bezkarny ~ADV:o
bez-|myśl|-n|-ie thoughtlessly <bezmyślny ~ADV:o
bez-|nadziej|-n|-ie hopelessly, awfully <beznadziejny ~ADV:o
bez-|piecz|-n|-ie safely, securely <bezpieczny ~ADV:o
bezpieczniej =com bezpiecznie
bez-|powrot|-n|-ie irretrievably, for good ~ADV:o #without|return
bezpośredniej =com bezpośrednio
bez-|po-|średni|-o directly, immediately <bezpośredni ~ADV:o #|(faded)|middle
bez-|praw|-n|-ie unlawfully <bezprawny ~ADV:o
bez-|płat|-n|-ie free of charge <bezpłatny ~ADV:o
bez-|sens|-own|-ie pointlessly, senselessly <bezsensowny ~ADV:o
bezskutecznie without success, in vain
bez-|względ|-n|-ie ruthlessly; absolutely <bezwzględny ~ADV:o
bieżąc|-o (na bieżąco) up to date, as things happen <bieżący ~ADV:o
biolog|-iczn|-ie biologically <biologiczny ~ADV:o
blad|-o pale; poorly <blady ~ADV:o
bliżej =com blisko
blond blonde, fair (of hair)
bodaj probably; if only
bodaj|-że if I’m not mistaken, probably #God grant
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
ciasn|-o tightly; cramped <ciasny ~ADV:o
cich|-utk|-o very quietly <cichutki ~ADV:o
ciekaw|-ie interestingly; with interest <ciekawy ~ADV:o
ciekawiej =com ciekawie
cienk|-o thinly <cienki ~ADV:o
cieplej =com ciepło
cierp|-liw|-ie patiently <cierpliwy ~ADV:o
ciszej =com cicho
ciut a tad, a little bit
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
doprawdy really, truly
dorośle like a grown-up <dorosły
do-|skon|-al|-e perfectly, very well <doskonały ~ADV:o
do-|sta|-tecz|-n|-ie sufficiently <dostateczny ~ADV:o
do-|szczęt|-n|-ie completely (destroyed) <szczątek #to the end|scraps
do-|słow|-n|-ie literally, word for word <dosłowny ~ADV:o
dotkliwie severely, painfully
do-|tych|czas so far, until now <czas #until|these|times
dotąd so far, until now; up to here
do-|wol|-n|-ie freely, as one likes <dowolny ~ADV:o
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
finalnie in the end, finally
finans|-ow|-o financially <finansowy ~ADV:o
fiolet|-ow|-o in purple; purple <fioletowy ~ADV:o
fiz|-yczn|-ie physically <fizyczny ~ADV:o
form|-aln|-ie formally, officially <formalny ~ADV:o
fuj yuck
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
goręcej hotter; more warmly <gorąco
gospodar|-cz|-o economically <gospodarczy ~ADV:o #manager
gotów ready <gotowy
gośc|-in|-n|-ie as a guest; hospitably <gościnny ~ADV:o
graf|-iczn|-ie graphically <graficzny ~ADV:o
gramatycz|-n|-ie grammatically <gramatyczny ~ADV:o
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
jednakow|-o equally, in the same way <jednakowy ~ADV:o
jednakże however, nevertheless <jednak
jedn|-o-|cześ|-n|-ie at the same time, simultaneously <jednoczesny ~ADV:o
jedn|-o-|głoś|-n|-ie unanimously <jednogłośny ~ADV:o
jedn|-o-|raz|-ow|-o on a single occasion, in one go <jednorazowy ~ADV:o
jedn|-o-|znacz|-n|-ie unambiguously, clearly <jednoznaczny ~ADV:o
jedynie only, merely <jedyny
jejku oh my, gosh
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
krócej =com krótko
krótk|-o briefly, for a short time <krótki ~ADV:o
kultur|-aln|-ie politely, in a civilised way; culturally <kulturalny ~ADV:o
kultur|-ow|-o culturally <kulturowy ~ADV:o
kurcze darn (informal)
kurde damn, heck (mild swear word)
kwita quits, even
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
mhm mm-hm, yes
mianowicie namely, that is
miejsc|-ow|-o locally, in places <miejscowy ~ADV:o
miesięcz|-n|-ie monthly, per month <miesięczny ~ADV:o
mil|-e pleasantly; (mile widziany) welcome <miły ~ADV:o
milej =com mile
militarn|-ie militarily <militarny ~ADV:o
mimowolnie involuntarily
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
młod|-o young (as in to look young) <młody ~ADV:o
nadal still (as before)
nad-|mier|-n|-ie excessively, too much <nadmierny ~ADV:o
nadto besides, moreover (literary)
nadzwyczaj exceptionally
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
nazajutrz the next day
nazbyt too, overly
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
nie-|chęt|-n|-ie reluctantly <niechętny ~ADV:o
nie-|dawn|-o recently, not long ago <dawno
nie-|dobrz|-e badly, not well; (to feel) sick <dobrze ~ADJ:neg
nie-|dokładn|-ie inaccurately <niedokładny ~ADV:o
nie-|gdy|-ś once, formerly <gdy #some|when
nie-|grzeczn|-ie rudely, impolitely <niegrzeczny ~ADV:o
nie-|jak|-o as it were #some|how
niejednokrotn|-ie more than once, repeatedly <niejednokrotny ~ADV:o
nie-|kiedy sometimes, at times <kiedy #some
nie-|konieczn|-ie not necessarily <koniecznie ~ADJ:neg
nie-|leg|-aln|-ie illegally <nielegalny ~ADV:o
niemal almost, nearly
niemalże almost, nearly <niemal
nie-|mil|-e unpleasantly <niemiły ~ADV:o #|nice
niemniej nevertheless, even so <mniej
nie-|moż|-liw|-ie impossibly, terribly <niemożliwy ~ADV:o
nie-|natur|-aln|-ie unnaturally <naturalny ~ADV:o
nieoczekiwan|-ie unexpectedly <nieoczekiwany ~ADV:o
nie-|oficj|-aln|-ie unofficially <nieoficjalny ~ADV:o
nieopodal nearby
nie-|ostrożn|-ie carelessly <nieostrożny ~ADV:o
nie-|pewn|-ie uncertainly, hesitantly <niepewny ~ADV:o
nie-|po-|trzeb|-n|-ie unnecessarily, needlessly <niepotrzebny ~ADV:o
nieprawdaż isn’t it?, don’t you think?
nieprzerwan|-ie without a break <nieprzerwany ~ADV:o
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
nie-|ruch|-om|-o motionlessly, without moving <nieruchomy ~ADV:o
nie-|rzadk|-o quite often, not seldom <rzadko
nie-|równ|-o unevenly <nierówny ~ADV:o
niesamowic|-ie incredibly, amazingly <niesamowity ~ADV:o
nieskończenie infinitely
niespełna less than, not quite
nie-|spodziew|-an|-ie unexpectedly <niespodziewany ~ADV:o
nie-|spokoj|-n|-ie restlessly, uneasily <niespokojny ~ADV:o
nie-|sprawiedliw|-ie unfairly, unjustly <niesprawiedliwy ~ADV:o
nieswojo ill at ease, uncomfortable
nie-|słuszn|-ie wrongly, unjustly <niesłuszny ~ADV:o
niesłychanie incredibly, extremely
nie-|trudn|-o not hard, easy <trudny ~ADV:o
nie-|typ|-ow|-o unusually <nietypowy ~ADV:o
nieustann|-ie constantly, continually <nieustanny ~ADV:o
nie-|wart not worth (GEN) ~ADJ:neg #not|worth
nie-|wiary|god|-n|-ie incredibly <wiarygodny ~ADV:o
nie-|win|-n|-ie innocently <niewinny ~ADV:o
nie-|wygod|-n|-ie uncomfortably <niewygodny ~ADV:o
niewystarczająco not enough, insufficiently
nie-|wątp|-liw|-ie undoubtedly <niewątpliwy ~ADV:o
nie-|właściw|-ie wrongly, improperly <niewłaściwy ~ADV:o
nie-|zależ|-n|-ie independently; regardless (of: od) <niezależny ~ADV:o
nie-|zbyt not very, not too <zbyt #not
nie-|z-|god|-n|-ie (z) contrary to, not in line with <niezgodny ~ADV:o
nie-|z-|mien|-n|-ie invariably <niezmienny ~ADV:o
nie-|z-|mier|-n|-ie extremely <niezmierny ~ADV:o #|||-able
nieznacznie slightly
nie-|zręczn|-ie awkwardly <niezręczny ~ADV:o
nie-|zupełn|-ie not quite <zupełny ~ADV:o
nie-|zwykl|-e extremely, unusually <niezwykły ~ADV:o
nie-|z-|włocz|-n|-ie without delay <niezwłoczny ~ADV:o
nie-|ładn|-ie not nicely; that is not nice <ładny ~ADV:o
nie-|łatw|-o not easy; not easily <niełatwy ~ADV:o
nie-|śmiał|-o shyly <nieśmiały ~ADV:o
nie-|świadom|-ie unknowingly, unconsciously <nieświadomy ~ADV:o
nie-|źl|-e not badly, quite well <niezły ~ADV:o
nisk|-o low, low down <niski ~ADV:o #low
niżej =com nisko
norm|-aln|-ie normally, as usual <normalny ~ADV:o
notorycznie habitually, persistently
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
och oh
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
oho oh, aha
okazjonalnie occasionally
okej OK, fine
okropn|-ie terribly, awfully <okropny ~ADV:o
okrutn|-ie cruelly <okrutny ~ADV:o
o-|krąg|-ł|-o roundly; (na okrągło) round the clock <okrągły ~ADV:o
omal nearly, almost
online online
opacznie wrongly (as in to misunderstand)
operac|-yjn|-ie surgically; operationally <operacyjny ~ADV:o
optym|-ist|-yczn|-ie optimistically <optymistyczny ~ADV:o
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
paradoksalnie paradoxically
paskudn|-ie nastily, horribly <paskudny ~ADV:o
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
piękn|-ie beautifully <piękny ~ADV:o
pochmurno cloudy, overcast
po-|czą|-t|-k|-ow|-o initially, at first <początkowy ~ADV:o
po-|czą|-wszy (od) starting (from) <począć #(faded)|begin|having …-ed
podejrz|-an|-ie suspiciously, oddly <podejrzany ~ADV:o
podejrz|-liw|-ie suspiciously, with mistrust <podejrzliwy ~ADV:o #suspect
podle vilely, badly <podły
podobn|-ie similarly, likewise <podobny ~ADV:o
pod-|stęp|-n|-ie by trickery, slyly <podstępny ~ADV:o
po-|dwój|-n|-ie doubly, twice over <podwójny ~ADV:o
pogod|-n|-ie cheerfully; fine (of the weather) <pogodny ~ADV:o
po-|jedyn|-cz|-o one at a time, singly <pojedynczy ~ADV:o
pokoj|-ow|-o peacefully <pokojowy ~ADV:o #peace
pokrótce briefly
polit|-yczn|-ie politically <polityczny ~ADV:o
pomału slowly, bit by bit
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
potwor|-n|-ie terribly, monstrously <potworny ~ADV:o
potęż|-n|-ie powerfully, massively <potężny ~ADV:o
po-|waż|-n|-ie seriously <poważny ~ADV:o
poważniej =com poważnie
po-|wszech|-n|-ie commonly, widely, universally <powszechny ~ADV:o
powtór|-n|-ie again, a second time <powtórny ~ADV:o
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
proporcjon|-aln|-ie proportionally <proporcjonalny ~ADV:o
prościej =com prosto
prywatn|-ie privately, in private <prywatny ~ADV:o
przeciw|-n|-ie on the contrary; the opposite way <przeciwny ~ADV:o
przeciętn|-ie on average; in a mediocre way <przeciętny ~ADV:o
przed-|tem before, earlier, previously <przed #before|that
przed-|wcześnie too early, prematurely #before|early
prze-|jś|-ci|-ow|-o temporarily, for a while <przejściowy ~ADV:o
prze-|mysł|-ow|-o industrially <przemysłowy ~ADV:o
przenigdy never ever
prze-|piękn|-ie gorgeously, very beautifully <przepiękny ~ADV:o
przeraźliwie terribly, piercingly
przeraż|-ając|-o terrifyingly, frighteningly <przerażający ~ADV:o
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
próżn|-o in vain <próżny ~ADV:o
prędk|-o quickly, fast, soon <prędki ~ADV:o
prędzej =com prędko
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
rychło soon, quickly (old-fashioned)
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
sceptyczn|-ie sceptically <sceptyczny ~ADV:o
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
spontaniczn|-ie spontaneously <spontaniczny ~ADV:o
sporadyczn|-ie occasionally, sporadically <sporadyczny ~ADV:o
spor|-o quite a lot, a good deal <spory ~ADV:o
sport|-ow|-o in a sporty way, casually <sportowy ~ADV:o
społeczn|-ie socially <społeczny ~ADV:o
sprawiedliw|-ie justly, fairly <sprawiedliwy ~ADV:o
s-|praw|-n|-ie efficiently, smoothly <sprawny ~ADV:o
spryt|-n|-ie cleverly <sprytny ~ADV:o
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
słow|-n|-ie verbally; in words <słowny ~ADV:o
słuszn|-ie rightly, correctly <słuszny ~ADV:o
służ|-b|-ow|-o on business, officially <służbowy ~ADV:o #serve
tajemn|-icz|-o mysteriously <tajemniczy ~ADV:o
tamtędy that way
taniej =com tanio
tani|-o cheaply, cheap <tani ~ADV:o
techn|-iczn|-ie technically <techniczny ~ADV:o
technolog|-iczn|-ie technologically <technologiczny ~ADV:o
telefon|-iczn|-ie by phone <telefoniczny ~ADV:o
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
u-|czc|-iw|-ie honestly, fairly <uczciwy ~ADV:o
uff phew
u-|jem|-n|-ie negatively <ujemny ~ADV:o
umiarkow|-an|-ie moderately; (as a noun) moderation <umiarkowany ~ADV:o
umiejęt|-n|-ie skilfully <umiejętny ~ADV:o
u-|mysł|-ow|-o mentally, intellectually <umysłowy ~ADV:o
umyślnie on purpose
uparcie stubbornly, persistently <uparty
u-|przed|-ni|-o previously <uprzedni ~ADV:o
uprzejm|-ie kindly, politely <uprzejmy ~ADV:o
ups oops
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
wietrz|-n|-ie windy (of the weather) <wietrzny ~ADV:o
wilgot|-n|-o damp, humid <wilgotny ~ADV:o
winien owing (jestem ci winien: I owe you)
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
wolniej =com wolno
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
wtem suddenly, all at once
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
wyśmienic|-ie excellently, superbly <wyśmienity ~ADV:o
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
za-|dziwi|-ając|-o amazingly, surprisingly <zadziwiający ~ADV:o #make|surprise|…-ing
zaiste indeed, verily (old-fashioned)
zaledwie only, merely, barely; no sooner <ledwie
zależ|-n|-ie (od) depending on <zależny ~ADV:o
zanadto too much, unduly
zapewne probably, no doubt <pewny
zarazem at the same time, also <razem
zarówno both … and … (with: jak i) <równo
za-|sad|-nicz|-o basically, in principle, generally <zasadniczy ~ADV:o
za-|skak|-ując|-o surprisingly <zaskakujący ~ADV:o
zawczasu in good time, beforehand
za-|wod|-ow|-o professionally, for a living <zawodowy ~ADV:o
za-|zwyczaj usually, generally <zwyczaj #(faded)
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
zielon|-o in green; green <zielony ~ADV:o
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o #mean
znaj|-om|-o familiarly <znajomy ~ADV:o
znakomic|-ie superbly, excellently <znakomity ~ADV:o
z-|ni-|kąd from nowhere #from|no|where
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zwięźle concisely <zwięzły
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
zwyczaj|-n|-ie simply, ordinarily <zwyczajny ~ADV:o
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
